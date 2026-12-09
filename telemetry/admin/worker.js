// KnowledgeGen admin: a read-only dashboard of the play events. This Worker must sit behind Cloudflare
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
const deny = () => respond('Not allowed', 'text/plain; charset=utf-8', 403);

/* ---------- Who is asking ---------- */

const b64url = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((s.length + 3) % 4)), c => c.charCodeAt(0));
const decodePart = s => JSON.parse(new TextDecoder().decode(b64url(s)));

// Fallback for a hostname-based Access application: check the signed token Access adds to each request.
let certs = null; // { keys, at }
async function verifyAccessJwt(token, env) {
  const team = `https://${env.ACCESS_TEAM_DOMAIN.replace(/^https?:\/\//, '').replace(/\/$/, '')}`;
  const [h, p, s] = token.split('.');
  if (!h || !p || !s) return null;
  const header = decodePart(h);
  const payload = decodePart(p);
  if (header.alg !== 'RS256') return null;
  if (!certs || Date.now() - certs.at > 3600000) {
    const res = await fetch(`${team}/cdn-cgi/access/certs`);
    certs = { keys: (await res.json()).keys, at: Date.now() };
  }
  const jwk = certs.keys.find(k => k.kid === header.kid);
  if (!jwk) return null;
  const key = await crypto.subtle.importKey('jwk', jwk, { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['verify']);
  const ok = await crypto.subtle.verify('RSASSA-PKCS1-v1_5', key, b64url(s), new TextEncoder().encode(`${h}.${p}`));
  if (!ok) return null;
  const now = Date.now() / 1000;
  const aud = Array.isArray(payload.aud) ? payload.aud : [payload.aud];
  if (payload.iss !== team || !aud.includes(env.ACCESS_AUD) || !(payload.exp > now) || (payload.nbf && payload.nbf > now + 60)) return null;
  return payload.email || null;
}

async function signedInEmail(request, env, ctx) {
  // Worker-level Access ("Protect this Worker behind Access"): Cloudflare has already checked the token
  if (ctx.access) {
    try { return (await ctx.access.getIdentity())?.email || null; } catch { return null; }
  }
  const token = request.headers.get('Cf-Access-Jwt-Assertion');
  if (token && env.ACCESS_TEAM_DOMAIN && env.ACCESS_AUD) {
    try { return await verifyAccessJwt(token, env); } catch { return null; }
  }
  return null;
}

async function isAdmin(request, env, ctx) {
  const allowed = (env.ADMIN_EMAIL || '').split(',').map(s => s.trim().toLowerCase()).filter(Boolean);
  if (!allowed.length) return false;
  const email = await signedInEmail(request, env, ctx);
  return Boolean(email) && allowed.includes(email.toLowerCase());
}

/* ---------- Stats ---------- */

// Quiz titles from the site's own list, so the dashboard uses the same names
const TITLES = Object.fromEntries([
  ...QUIZZES.flatMap(q => (q.quizzes ? q.quizzes : [q])).map(q => [q.id, q.title]),
  ['home', 'Home'], ['privacy', 'Privacy'],
]);

const PERIODS = new Set([1, 7, 30, 90, 365]);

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
    q(`SELECT ts, type, quiz, game, found, total, ms, gave_up, device, country, substr(uid, 1, 6) AS player
       FROM events WHERE type != 'visit' ORDER BY ts DESC LIMIT 50`),
  ]);
  return {
    days, since,
    overview: { ...overview.results[0], new_users: newUsers.results[0].n, returning: returning.results[0].n },
    titles: TITLES,
    daily: daily.results, quizzes: quizzes.results, games: games.results,
    devices: devices.results, countries: countries.results, recent: recent.results,
  };
}

/* ---------- Routes ---------- */

export default {
  async fetch(request, env, ctx) {
    if (request.method !== 'GET') return respond('Method not allowed', 'text/plain; charset=utf-8', 405);
    if (!(await isAdmin(request, env, ctx))) return deny();
    const { pathname, searchParams } = new URL(request.url);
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
      default: return respond('Not found', 'text/plain; charset=utf-8', 404);
    }
  },
};
