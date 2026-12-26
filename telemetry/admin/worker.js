// Triv-ia admin: a dashboard of the play events, the page for The Daily Five's daily games (five-clues.js) and
// the feedback players send (feedback.js). Changing a game and deleting a message are all that can be done from here.
// This Worker must sit behind Cloudflare
// Access ("Protect this Worker behind Access", All traffic). It also checks for itself, and refuses every
// request unless Access has signed the person in AND their email is ADMIN_EMAIL (a secret, set in the
// Cloudflare dashboard, not in this repo). If either is missing it fails closed.

import { ensureSchema } from '../schema.js';
import { QUIZZES } from '../../js/registry.js';
import PAGE from './admin.html';
import SCRIPT from './admin.js.txt';
import STYLE from './admin.css.txt';
import CLUES_PAGE from './five-clues.html';
import CLUES_SCRIPT from './five-clues.js.txt';
import { listGames, changeGame } from './five-clues.js';
import FEEDBACK_PAGE from './feedback.html';
import FEEDBACK_SCRIPT from './feedback.js.txt';
import { listFeedback, countFeedback, deleteFeedback } from './feedback.js';

// What can be changed from the admin pages, by POST
const CHANGES = { '/api/five-clues': changeGame, '/api/feedback': deleteFeedback };

const SECURITY_HEADERS = {
  'Content-Security-Policy': "default-src 'none'; script-src 'self'; style-src 'self'; connect-src 'self'; img-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'",
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Referrer-Policy': 'no-referrer',
  'Cache-Control': 'no-store',
  'X-Robots-Tag': 'noindex, nofollow',
  'Cross-Origin-Opener-Policy': 'same-origin',
  'Cross-Origin-Resource-Policy': 'same-origin',
};

const respond = (body, type, status = 200) =>
  new Response(body, { status, headers: { 'Content-Type': type, ...SECURITY_HEADERS } });
const json = (data, status = 200) => respond(JSON.stringify(data), 'application/json; charset=utf-8', status);
const deny = why => respond(`Not allowed. ${why}`, 'text/plain; charset=utf-8', 403);

/* ---------- Who is asking ---------- */

const b64url = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((s.length + 3) % 4)), c => c.charCodeAt(0));
const decodePart = s => JSON.parse(new TextDecoder().decode(b64url(s)));

// Check the signed token Access adds to each request (Cf-Access-Jwt-Assertion): signed by the team's keys,
// for the expected application (aud), and not expired.
const certs = new Map(); // team URL → { keys, at }
async function verifyAccessJwt(token, team, audience) {
  const [h, p, s] = token.split('.');
  if (!h || !p || !s) return null;
  const header = decodePart(h);
  const payload = decodePart(p);
  if (header.alg !== 'RS256') return null;
  let cached = certs.get(team);
  if (!cached || Date.now() - cached.at > 3600000) {
    const res = await fetch(`${team}/cdn-cgi/access/certs`);
    cached = { keys: (await res.json()).keys, at: Date.now() };
    certs.set(team, cached);
  }
  const jwk = cached.keys.find(k => k.kid === header.kid);
  if (!jwk) return null;
  const key = await crypto.subtle.importKey('jwk', jwk, { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['verify']);
  const ok = await crypto.subtle.verify('RSASSA-PKCS1-v1_5', key, b64url(s), new TextEncoder().encode(`${h}.${p}`));
  if (!ok) return null;
  const now = Date.now() / 1000;
  const aud = Array.isArray(payload.aud) ? payload.aud : [payload.aud];
  if (payload.iss !== team || !aud.includes(audience) || !(payload.exp > now) || (payload.nbf && payload.nbf > now + 60)) return null;
  return payload.email || null;
}

const TEAM_URL = /^https:\/\/[a-z0-9-]+\.cloudflareaccess\.com$/;
const issuerOf = token => {
  try { return decodePart(token.split('.')[1]).iss; } catch { return null; }
};

/** { email } for the person Access signed in, or { reason } if there is none. */
async function signedIn(request, env, ctx) {
  const token = request.headers.get('Cf-Access-Jwt-Assertion');
  // Worker-level Access ("Protect this Worker behind Access"): Cloudflare has already checked the sign-in
  // and tells the Worker which Access application (aud) it was for.
  if (ctx.access) {
    try {
      const email = (await ctx.access.getIdentity())?.email;
      if (email) return { email };
    } catch { /* fall back to the token */ }
    // No identity from the runtime: check the token against this Worker's own Access application
    const team = issuerOf(token || '');
    if (token && ctx.access.aud && TEAM_URL.test(team || '')) {
      try {
        const email = await verifyAccessJwt(token, team, ctx.access.aud);
        if (email) return { email };
      } catch { /* refused below */ }
    }
    return { reason: 'no-identity' };
  }
  // A hostname-based Access application, configured with ACCESS_TEAM_DOMAIN and ACCESS_AUD
  if (token && env.ACCESS_TEAM_DOMAIN && env.ACCESS_AUD) {
    const team = `https://${env.ACCESS_TEAM_DOMAIN.replace(/^https?:\/\//, '').replace(/\/$/, '')}`;
    try {
      const email = await verifyAccessJwt(token, team, env.ACCESS_AUD);
      if (email) return { email };
    } catch { /* refused below */ }
  }
  return { reason: 'no-access' };
}

const REASONS = {
  'no-access': 'Cloudflare Access didn’t sign you in for this page. Check that kg-admin is protected by Access for All traffic, not Previews only.',
  'no-identity': 'Access let you through but didn’t say who you are, so the page can’t check your email.',
  'no-admin-email': 'There’s no ADMIN_EMAIL secret on kg-admin. Add it under Settings, Variables and secrets, as a Secret (a plain Text variable is removed by the next deploy).',
};

/** null if this is the admin, otherwise why not (shown on the refusal page). */
async function refusal(request, env, ctx) {
  const who = await signedIn(request, env, ctx);
  if (!who.email) return REASONS[who.reason];
  const allowed = (env.ADMIN_EMAIL || '').split(',').map(s => s.trim().toLowerCase()).filter(Boolean);
  if (!allowed.length) return REASONS['no-admin-email'];
  if (!allowed.includes(who.email.toLowerCase())) return `You’re signed in as ${who.email}, which isn’t the ADMIN_EMAIL on kg-admin.`;
  return null;
}

/* ---------- Stats ---------- */

// Quiz titles from the site's own list, so the dashboard uses the same names
const TITLES = Object.fromEntries([
  ...QUIZZES.flatMap(q => (q.quizzes ? q.quizzes : [q])).flatMap(q => [[q.id, q.title], [`learn-${q.id}`, `Learn: ${q.title}`]]),
  ['home', 'Home'], ['about', 'About'], ['privacy', 'Privacy'], ['settings', 'Settings'], ['your-scores', 'Your Scores'], ['achievements', 'Achievements'], ['move-scores', 'Move Your Scores'], ['feedback', 'Feedback'],
  ['learn-uk-rivers', 'Learn: Rivers of the UK'], ['learn-countries', 'Learn: Countries'],
]);

const PERIODS = new Set([1, 7, 30, 90, 365]);
const SLUG = /^[a-z0-9-]{1,40}$/;
const GAME = /^[A-Za-z0-9:_.\-]{1,64}$/;

async function stats(db, days) {
  await ensureSchema(db);
  const since = new Date(Date.now() - (days - 1) * 86400000).toISOString().slice(0, 10);
  const q = (sql, ...args) => db.prepare(sql).bind(...args);
  const [overview, newUsers, returning, daily, quizzes, games, devices, countries, sources, landings, recent, claims] = await db.batch([
    q(`SELECT
         (SELECT COUNT(DISTINCT uid) FROM events) AS users_all,
         COUNT(DISTINCT uid) AS users,
         COUNT(DISTINCT sid) AS sessions,
         SUM(type = 'visit') AS visits,
         SUM(type = 'start') AS starts,
         SUM(type = 'finish') AS finishes,
         COUNT(DISTINCT CASE WHEN standalone = 1 THEN uid END) AS app_users
       FROM events WHERE day >= ?`, since),
    q(`SELECT COUNT(*) AS n FROM (SELECT MIN(day) AS first FROM events GROUP BY uid) WHERE first >= ?`, since),
    // Returning: active in the period, and seen on more than one day in all
    q(`SELECT COUNT(*) AS n FROM (SELECT uid FROM events GROUP BY uid HAVING COUNT(DISTINCT day) > 1 AND MAX(day) >= ?)`, since),
    q(`SELECT day, COUNT(DISTINCT uid) AS users, SUM(type = 'start') AS starts, SUM(type = 'finish') AS finishes
       FROM events WHERE day >= ? GROUP BY day ORDER BY day DESC`, since),
    q(`SELECT quiz,
         SUM(type = 'visit') AS visits, SUM(type = 'start') AS starts, SUM(type = 'finish') AS finishes,
         COUNT(DISTINCT CASE WHEN type != 'visit' THEN uid END) AS players,
         ROUND(AVG(CASE WHEN type = 'finish' AND total > 0 THEN 100.0 * found / total END)) AS avg_pct,
         ROUND(100.0 * AVG(CASE WHEN type = 'finish' THEN gave_up END)) AS gave_up_pct,
         ROUND(AVG(CASE WHEN type = 'finish' THEN ms END)) AS avg_ms
       FROM events WHERE day >= ? GROUP BY quiz ORDER BY starts DESC, visits DESC`, since),
    q(`SELECT quiz, game,
         SUM(type = 'start') AS starts, SUM(type = 'finish') AS finishes, COUNT(DISTINCT uid) AS players,
         ROUND(AVG(CASE WHEN type = 'finish' AND total > 0 THEN 100.0 * found / total END)) AS avg_pct,
         ROUND(100.0 * AVG(CASE WHEN type = 'finish' THEN gave_up END)) AS gave_up_pct,
         ROUND(AVG(CASE WHEN type = 'finish' THEN ms END)) AS avg_ms
       FROM events WHERE day >= ? AND type != 'visit' GROUP BY quiz, game ORDER BY starts DESC`, since),
    q(`SELECT COALESCE(device, 'unknown') AS device, COUNT(DISTINCT uid) AS users FROM events WHERE day >= ? GROUP BY 1 ORDER BY 2 DESC`, since),
    q(`SELECT COALESCE(country, '??') AS country, COUNT(DISTINCT uid) AS users FROM events WHERE day >= ? GROUP BY 1 ORDER BY 2 DESC LIMIT 15`, since),
    // Where people came from. A link's own label (tag) wins over the site it was on. New: this was the first time
    // they were ever seen. Played: they started a game in the same tab session.
    q(`SELECT COALESCE(a.tag, a.ref) AS source, a.tag IS NOT NULL AS tagged,
         COUNT(*) AS visits, COUNT(DISTINCT a.uid) AS users,
         COUNT(DISTINCT CASE WHEN a.ts = (SELECT MIN(ts) FROM events f WHERE f.uid = a.uid) THEN a.uid END) AS new_users,
         COUNT(DISTINCT CASE WHEN EXISTS (SELECT 1 FROM events s WHERE s.uid = a.uid AND s.sid = a.sid AND s.type = 'start') THEN a.uid END) AS played
       FROM arrivals a WHERE a.day >= ? GROUP BY 1, 2 ORDER BY users DESC, visits DESC LIMIT 50`, since),
    q(`SELECT COALESCE(tag, ref) AS source, tag IS NOT NULL AS tagged, quiz, COUNT(DISTINCT uid) AS users
       FROM arrivals WHERE day >= ? GROUP BY 1, 2, 3 ORDER BY users DESC LIMIT 500`, since),
    q(`SELECT e.id, ts, type, e.quiz, e.game, found, total, ms, gave_up, device, country, substr(uid, 1, 6) AS player,
         r.event_id IS NOT NULL AS has_items
       FROM events e LEFT JOIN rounds r ON r.event_id = e.id
       WHERE type != 'visit' ORDER BY ts DESC LIMIT 50`),
    // Count it?: wrong answers players say should be accepted, most asked for first
    q(`SELECT quiz, name, typed, COUNT(DISTINCT uid) AS players, MAX(day) AS last
       FROM claims WHERE day >= ? GROUP BY quiz, name, typed ORDER BY players DESC, last DESC LIMIT 100`, since),
  ]);
  return {
    days, since,
    overview: { ...overview.results[0], new_users: newUsers.results[0].n, returning: returning.results[0].n },
    titles: TITLES,
    daily: daily.results, quizzes: quizzes.results, games: games.results,
    devices: devices.results, countries: countries.results,
    sources: sources.results.map(s => ({
      ...s, landed: landings.results.filter(l => l.source === s.source && l.tagged === s.tagged).slice(0, 3).map(l => l.quiz),
    })),
    recent: recent.results, claims: claims.results,
  };
}

/* ---------- Le Tour 2027 ---------- */

/** Visits to tour.triv-ia.app: by stage, how far people read, what they used, and by day. Counts people, not taps. */
async function tour(db, days) {
  await ensureSchema(db);
  const since = new Date(Date.now() - (days - 1) * 86400000).toISOString().slice(0, 10);
  const q = sql => db.prepare(sql).bind(since);
  const [overview, returning, both, stages, names, daily] = await db.batch([
    q(`SELECT COUNT(DISTINCT uid) AS users, COALESCE(SUM(type = 'visit'), 0) AS visits,
         COUNT(DISTINCT CASE WHEN device = 'phone' THEN uid END) AS phone_users FROM tour_events WHERE day >= ?`),
    // Returning: active in the period, and seen on more than one day in all
    q(`SELECT COUNT(*) AS n FROM (SELECT uid FROM tour_events GROUP BY uid HAVING COUNT(DISTINCT day) > 1 AND MAX(day) >= ?)`),
    q(`SELECT COUNT(*) AS n FROM (SELECT uid FROM tour_events WHERE day >= ? GROUP BY uid HAVING COUNT(DISTINCT stage) > 1)`),
    q(`SELECT stage, COUNT(DISTINCT uid) AS users FROM tour_events WHERE day >= ? GROUP BY stage`),
    q(`SELECT type, name, stage, COUNT(DISTINCT uid) AS users FROM tour_events
       WHERE day >= ? AND type != 'visit' GROUP BY type, name, stage LIMIT 200`),
    q(`SELECT day, COUNT(DISTINCT uid) AS users, SUM(type = 'visit') AS visits
       FROM tour_events WHERE day >= ? GROUP BY day ORDER BY day DESC`),
  ]);
  return {
    overview: { ...overview.results[0], returning: returning.results[0].n, both: both.results[0].n },
    stages: stages.results, names: names.results, daily: daily.results,
  };
}

/* ---------- Questions ---------- */

/** One finished round: its score and how each question went. */
async function round(db, id) {
  await ensureSchema(db);
  const row = await db.prepare(
    `SELECT e.id, ts, e.quiz, e.game, found, wrong, total, ms, gave_up, device, country, substr(uid, 1, 6) AS player, r.items
            , r.misses
     FROM events e JOIN rounds r ON r.event_id = e.id WHERE e.id = ?`
  ).bind(id).first();
  if (!row) return null;
  return { ...row, items: JSON.parse(row.items), misses: row.misses ? JSON.parse(row.misses) : [], titles: TITLES };
}

/** For one game: how often each question was got right, close, wrong, skipped, out of time or not answered. */
async function questions(db, quiz, game, days) {
  await ensureSchema(db);
  const since = new Date(Date.now() - (days - 1) * 86400000).toISOString().slice(0, 10);
  const [rounds, items, typed, misses] = await db.batch([
    db.prepare('SELECT COUNT(*) AS n FROM rounds WHERE quiz = ? AND game = ? AND day >= ?').bind(quiz, game, since),
    db.prepare(
      `SELECT json_extract(j.value, '$[0]') AS name, MIN(CAST(j.key AS INTEGER)) AS pos, COUNT(*) AS seen,
         SUM(json_extract(j.value, '$[1]') = 'r') AS r, SUM(json_extract(j.value, '$[1]') = 'c') AS c, SUM(json_extract(j.value, '$[1]') = 'w') AS w,
         SUM(json_extract(j.value, '$[1]') = 's') AS s, SUM(json_extract(j.value, '$[1]') = 't') AS t, SUM(json_extract(j.value, '$[1]') = 'm') AS m
       FROM rounds, json_each(rounds.items) AS j
       WHERE quiz = ? AND game = ? AND day >= ?
       GROUP BY name ORDER BY pos LIMIT 1000`
    ).bind(quiz, game, since),
    // What was typed for each question that wasn't exactly right, most common first (case ignored)
    db.prepare(
      `SELECT json_extract(j.value, '$[0]') AS name, lower(t.value) AS typed, COUNT(*) AS n
       FROM rounds, json_each(rounds.items) AS j, json_each(j.value, '$[2]') AS t
       WHERE quiz = ? AND game = ? AND day >= ? AND json_array_length(j.value) = 3
       GROUP BY name, typed ORDER BY n DESC, typed LIMIT 3000`
    ).bind(quiz, game, since),
    // List quizzes: wrong guesses not tied to a question
    db.prepare(
      `SELECT lower(m.value) AS typed, COUNT(*) AS n FROM rounds, json_each(rounds.misses) AS m
       WHERE quiz = ? AND game = ? AND day >= ? AND misses IS NOT NULL
       GROUP BY typed ORDER BY n DESC, typed LIMIT 50`
    ).bind(quiz, game, since),
  ]);
  const byName = new Map();
  for (const t of typed.results) {
    if (!byName.has(t.name)) byName.set(t.name, []);
    byName.get(t.name).push([t.typed, t.n]);
  }
  return {
    quiz, game, days, since, rounds: rounds.results[0].n,
    items: items.results.map(it => ({ ...it, typed: (byName.get(it.name) || []).slice(0, 5) })),
    misses: misses.results.map(m => [m.typed, m.n]),
  };
}

/* ---------- Routes ---------- */

export default {
  async fetch(request, env, ctx) {
    const { pathname, searchParams, origin } = new URL(request.url);
    const changing = request.method === 'POST' && Object.hasOwn(CHANGES, pathname);
    if (request.method !== 'GET' && !changing) return respond('Method not allowed', 'text/plain; charset=utf-8', 405);
    const why = await refusal(request, env, ctx);
    if (why) return deny(why);
    if (changing) {
      // Only from this page: another site can't send JSON here with the sign-in, but check where it came from too
      if (request.headers.get('Origin') !== origin || !/^application\/json\b/.test(request.headers.get('Content-Type') || '')) {
        return json({ problems: ['Not allowed from here.'] }, 403);
      }
      const text = await request.text();
      if (text.length > 16 * 1024) return json({ problems: ['That’s too long.'] }, 413);
      let sent;
      try { sent = JSON.parse(text); } catch { return json({ problems: ['That couldn’t be read.'] }, 400); }
      try {
        const result = await CHANGES[pathname](env.DB, sent);
        return json(result, result.problems ? 400 : 200);
      } catch (err) {
        console.error(err);
        return json({ problems: ['It couldn’t be saved. Try again.'] }, 500);
      }
    }
    switch (pathname) {
      case '/five-clues': return respond(CLUES_PAGE, 'text/html; charset=utf-8');
      case '/five-clues.js': return respond(CLUES_SCRIPT, 'text/javascript; charset=utf-8');
      case '/api/five-clues': {
        try { return json(await listGames(env.DB)); } catch (err) {
          console.error(err);
          return json({ error: 'query failed' }, 500);
        }
      }
      case '/feedback': return respond(FEEDBACK_PAGE, 'text/html; charset=utf-8');
      case '/feedback.js': return respond(FEEDBACK_SCRIPT, 'text/javascript; charset=utf-8');
      case '/api/feedback': {
        try { return json(await listFeedback(env.DB)); } catch (err) {
          console.error(err);
          return json({ error: 'query failed' }, 500);
        }
      }
      case '/': return respond(PAGE, 'text/html; charset=utf-8');
      case '/admin.js': return respond(SCRIPT, 'text/javascript; charset=utf-8');
      case '/admin.css': return respond(STYLE, 'text/css; charset=utf-8');
      case '/api/stats': {
        const days = Number(searchParams.get('days') || 30);
        if (!PERIODS.has(days)) return json({ error: 'bad period' }, 400);
        try { return json({ ...await stats(env.DB, days), tour: await tour(env.DB, days), feedback: await countFeedback(env.DB) }); } catch (err) {
          console.error(err);
          return json({ error: 'query failed' }, 500);
        }
      }
      case '/api/round': {
        const id = Number(searchParams.get('id'));
        if (!Number.isSafeInteger(id) || id < 1) return json({ error: 'bad id' }, 400);
        try {
          const data = await round(env.DB, id);
          return data ? json(data) : json({ error: 'no questions for that round' }, 404);
        } catch (err) {
          console.error(err);
          return json({ error: 'query failed' }, 500);
        }
      }
      case '/api/questions': {
        const days = Number(searchParams.get('days') || 30);
        const quiz = searchParams.get('quiz') || '';
        const game = searchParams.get('game') || '';
        if (!PERIODS.has(days) || !SLUG.test(quiz) || !GAME.test(game)) return json({ error: 'bad request' }, 400);
        try { return json(await questions(env.DB, quiz, game, days)); } catch (err) {
          console.error(err);
          return json({ error: 'query failed' }, 500);
        }
      }
      default: return respond('Not found', 'text/plain; charset=utf-8', 404);
    }
  },
};
