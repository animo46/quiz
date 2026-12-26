// Anonymous play counts, sent to the KnowledgeGen telemetry Worker (telemetry/ingest).
// No cookies. A random id in localStorage tells a returning browser from a new one; it is not linked to
// anything about the person. Nothing is sent when ENDPOINT is empty, when the browser asks not to be tracked
// (Global Privacy Control or Do Not Track), or when the player has opted out on the privacy page.
//
// Events: 'visit' (a page opened), 'start' (a game started) and 'finish' (a round saved, with its score and how
// each question went: right, close enough, wrong, skipped, out of time or not answered), and 'claim' (the player
// tapped Count it? on a wrong answer they think should have been accepted: count-it.js).
// A visit that starts here, not on another of our pages, also says where it came from (see arrival below).

/** The ingest Worker (telemetry/ingest). It also serves things that aren't counts, such as changes to The Daily Five. */
export const INGEST = 'https://kg-ingest.andymoss461.workers.dev';
const ENDPOINT = `${INGEST}/e`;
const UID_KEY = 'kg:uid';
const OPT_OUT_KEY = 'kg:no-stats';
const SID_KEY = 'kg:sid';

const store = (storage, key, make) => {
  try {
    let value = storage.getItem(key);
    if (!value) { value = make(); storage.setItem(key, value); }
    return value;
  } catch { return null; } // storage blocked (some private modes): don't send
};
const newId = () => (crypto.randomUUID ? crypto.randomUUID() : String(Math.random()).slice(2) + Date.now());

export function isOptedOut() {
  try { return localStorage.getItem(OPT_OUT_KEY) === '1'; } catch { return true; }
}

export function setOptedOut(out) {
  try {
    if (out) { localStorage.setItem(OPT_OUT_KEY, '1'); localStorage.removeItem(UID_KEY); }
    else localStorage.removeItem(OPT_OUT_KEY);
  } catch { /* ignore */ }
}

/** True if the browser's own privacy setting says not to track. */
export const browserSaysNo = () => navigator.globalPrivacyControl === true || navigator.doNotTrack === '1';

const enabled = () => Boolean(ENDPOINT) && /^https?:$/.test(location.protocol) && !browserSaysNo() && !isOptedOut();

/** True if play counts may be sent from this browser. */
export const canSend = enabled;

// The quiz is the folder under quizzes/ (the map's games share "map"); anything else is "home".
function quizId() {
  const m = location.pathname.match(/\/quizzes\/([a-z0-9-]+)\//);
  if (m) return m[1];
  const learning = location.pathname.match(/\/learn\/([a-z0-9-]+)\//);
  if (learning) return `learn-${learning[1]}`;
  return location.pathname.match(/\/(about|privacy|settings|your-scores|achievements|move-scores|feedback)\.html$/)?.[1] || 'home';
}

function device() {
  const coarse = matchMedia('(pointer: coarse)').matches;
  const narrow = Math.min(screen.width, screen.height) < 600;
  return coarse ? (narrow ? 'phone' : 'tablet') : 'desktop';
}

function send(type, data = {}) {
  if (!enabled()) return;
  const uid = store(localStorage, UID_KEY, newId);
  if (!uid) return;
  const body = JSON.stringify({
    v: 1,
    type,
    uid,
    sid: store(sessionStorage, SID_KEY, newId),
    quiz: quizId(),
    device: device(),
    standalone: matchMedia('(display-mode: standalone)').matches || navigator.standalone === true,
    ...data,
  });
  try {
    // text/plain needs no CORS preflight; the Worker parses it as JSON
    const blob = new Blob([body], { type: 'text/plain' });
    if (navigator.sendBeacon && navigator.sendBeacon(ENDPOINT, blob)) return;
    fetch(ENDPOINT, { method: 'POST', body: blob, mode: 'no-cors', keepalive: true, credentials: 'omit' }).catch(() => {});
  } catch { /* never get in the way of the game */ }
}

// Where a visit came from: { ref, tag }, or nothing when the player only moved between our own pages, reloaded or
// went back. ref is the other site's host name, never the full address: 'reddit.com', 'app' when opened from the
// home screen, or 'direct' when the browser doesn't say (typed in, a bookmark, and most messaging apps).
// tag is the label on a link we posted ourselves: triv-ia.app/quizzes/flags/?from=webgames gives 'webgames'.
// (utm_source works too, as some newsletters add it.)
function arrival() {
  const url = new URL(location.href);
  const label = url.searchParams.get('from') || url.searchParams.get('utm_source') || '';
  const tag = label.trim().toLowerCase().replace(/[^a-z0-9._-]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40) || undefined;
  if (tag) {
    // Take the label off the address, so it isn't passed on when the player shares the page
    url.searchParams.delete('from');
    url.searchParams.delete('utm_source');
    try { history.replaceState(history.state, '', url); } catch { /* leave it */ }
  }
  const nav = performance.getEntriesByType?.('navigation')[0]?.type;
  if (nav === 'reload' || nav === 'back_forward') return {};
  if (matchMedia('(display-mode: standalone)').matches || navigator.standalone === true) {
    return document.referrer ? {} : { ref: 'app' };
  }
  let host = '';
  try { host = new URL(document.referrer).hostname.toLowerCase(); } catch { /* no referrer */ }
  const bare = h => h.replace(/^www\./, '');
  if (!tag && host && bare(host) === bare(location.hostname)) return {};
  return { ref: bare(host).slice(0, 80) || 'direct', tag };
}

/** A page was opened. Call once per page load. */
export const trackVisit = () => send('visit', arrival());

/** A game started. `game` is the game id used for saved results. */
export const trackStart = game => send('start', { game: String(game) });

/** How everyone did in a game (compare.js), or null. Sends only which game it is: no id. */
export async function fetchComparison(game) {
  if (!enabled()) return null;
  try {
    const url = new URL('compare', ENDPOINT);
    url.search = new URLSearchParams({ quiz: quizId(), game });
    const res = await fetch(url, { credentials: 'omit' });
    return res.ok ? await res.json() : null;
  } catch { return null; } // offline
}

/** The player says a wrong answer should have counted: the answer's name, and what they typed. */
export const trackClaim = (game, name, typed) =>
  send('claim', { game: String(game), name: String(name).slice(0, 80), typed: String(typed).trim().slice(0, 40) });

// How each question went, sent with a finished round: [name, outcome, typed] in the order the quiz asks them.
// r right, c close enough (half a point), w wrong, s skipped, t out of time, m not answered (the round ended first).
// typed: what the player typed for it that wasn't exactly right (wrong guesses, and near-miss spellings that
// were accepted), so near misses can be seen. `misses` is wrong guesses in list quizzes, where a guess isn't
// tied to one question.
export const OUTCOMES = new Set(['r', 'c', 'w', 's', 't', 'm']);
const MAX_ITEMS = 500;
const MAX_TYPED = 5;     // per question
const MAX_MISSES = 100;  // per round
const typedList = (list, max) => (Array.isArray(list) ? list : [])
  .map(t => String(t).trim().slice(0, 40)).filter(Boolean).slice(-max);
const cleanItems = items => (Array.isArray(items)
  ? items.slice(0, MAX_ITEMS)
    .filter(i => Array.isArray(i) && typeof i[0] === 'string' && OUTCOMES.has(i[1]))
    .map(([name, outcome, typed]) => {
      const said = typedList(typed, MAX_TYPED);
      return said.length ? [name.slice(0, 80), outcome, said] : [name.slice(0, 80), outcome];
    })
  : undefined);

/** A round was saved (called by the results stores). `items` is how each question went, `misses` wrong guesses
 * not tied to a question (see above). */
export function trackFinish(game, { found, wrong = 0, total, ms, gaveUp }, items, misses) {
  const typed = typedList(misses, MAX_MISSES);
  send('finish', {
    game: String(game), found, wrong, total, ms: Math.round(ms), gaveUp: Boolean(gaveUp),
    items: cleanItems(items), misses: typed.length ? typed : undefined,
  });
}
