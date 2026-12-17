// KnowledgeGen admin: a dashboard of the play events, read-only apart from hiding leaderboard entries. This Worker must sit behind Cloudflare
// Access ("Protect this Worker behind Access", All traffic). It also checks for itself, and refuses every
// request unless Access has signed the person in AND their email is ADMIN_EMAIL (a secret, set in the
// Cloudflare dashboard, not in this repo). If either is missing it fails closed.

import { ensureSchema } from '../schema.js';
import { QUIZZES } from '../../js/registry.js';
import PAGE from './admin.html';
import SCRIPT from './admin.js.txt';
import STYLE from './admin.css.txt';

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
  ...QUIZZES.flatMap(q => (q.quizzes ? q.quizzes : [q])).map(q => [q.id, q.title]),
  ['home', 'Home'], ['privacy', 'Privacy'],
]);

const PERIODS = new Set([1, 7, 30, 90, 365]);
const SLUG = /^[a-z0-9-]{1,40}$/;
const GAME = /^[A-Za-z0-9:_.\-]{1,64}$/;

async function stats(db, days) {
  await ensureSchema(db);
  const since = new Date(Date.now() - (days - 1) * 86400000).toISOString().slice(0, 10);
  const q = (sql, ...args) => db.prepare(sql).bind(...args);
  const [overview, newUsers, returning, daily, quizzes, games, devices, countries, recent] = await db.batch([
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
    q(`SELECT e.id, ts, type, e.quiz, e.game, found, total, ms, gave_up, device, country, substr(uid, 1, 6) AS player,
         r.event_id IS NOT NULL AS has_items
       FROM events e LEFT JOIN rounds r ON r.event_id = e.id
       WHERE type != 'visit' ORDER BY ts DESC LIMIT 50`),
  ]);
  return {
    days, since,
    overview: { ...overview.results[0], new_users: newUsers.results[0].n, returning: returning.results[0].n },
    titles: TITLES,
    daily: daily.results, quizzes: quizzes.results, games: games.results,
    devices: devices.results, countries: countries.results, recent: recent.results,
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

/* ---------- Leaderboards ---------- */

// The latest entries on each board, hidden ones included, so the admin can take a name off (or put it back)
async function boards(db) {
  await ensureSchema(db);
  const { results } = await db.prepare(
    `SELECT board, uid, name, halves, total, ms, ts, hidden FROM leaderboard WHERE name IS NOT NULL ORDER BY ts DESC LIMIT 300`
  ).all();
  return { entries: results };
}

const BOARD = /^[a-z0-9-]{1,40}$/;
const ID = /^[A-Za-z0-9-]{8,64}$/;

async function setHidden(request, db) {
  // Only from this dashboard's own page: a form on another site can't send JSON with this Origin
  const self = new URL(request.url).origin;
  if (request.headers.get('Origin') !== self || !(request.headers.get('Content-Type') || '').startsWith('application/json')) {
    return json({ error: 'not from the dashboard' }, 403);
  }
  let body;
  try { body = JSON.parse(await request.text()); } catch { return json({ error: 'bad request' }, 400); }
  if (!BOARD.test(body?.board ?? '') || !ID.test(body?.uid ?? '') || typeof body.hidden !== 'boolean') return json({ error: 'bad request' }, 400);
  await ensureSchema(db);
  const done = await db.prepare('UPDATE leaderboard SET hidden = ? WHERE board = ? AND uid = ?')
    .bind(body.hidden ? 1 : 0, body.board, body.uid).run();
  if (!done.meta.changes) return json({ error: 'no such entry' }, 404);
  return json({ ok: true });
}

/* ---------- Routes ---------- */

export default {
  async fetch(request, env, ctx) {
    const { pathname, searchParams } = new URL(request.url);
    const hiding = request.method === 'POST' && pathname === '/api/leaderboard/hidden';
    if (request.method !== 'GET' && !hiding) return respond('Method not allowed', 'text/plain; charset=utf-8', 405);
    const why = await refusal(request, env, ctx);
    if (why) return deny(why);
    if (hiding) {
      try { return await setHidden(request, env.DB); } catch (err) {
        console.error(err);
        return json({ error: 'update failed' }, 500);
      }
    }
    switch (pathname) {
      case '/': return respond(PAGE, 'text/html; charset=utf-8');
      case '/admin.js': return respond(SCRIPT, 'text/javascript; charset=utf-8');
      case '/admin.css': return respond(STYLE, 'text/css; charset=utf-8');
      case '/api/stats': {
        const days = Number(searchParams.get('days') || 30);
        if (!PERIODS.has(days)) return json({ error: 'bad period' }, 400);
        try { return json(await stats(env.DB, days)); } catch (err) {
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
      case '/api/leaderboard': {
        try { return json(await boards(env.DB)); } catch (err) {
          console.error(err);
          return json({ error: 'query failed' }, 500);
        }
      }
      default: return respond('Not found', 'text/plain; charset=utf-8', 404);
    }
  },
};
