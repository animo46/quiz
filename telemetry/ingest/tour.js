// Visit counts for Le Tour 2027 (tour.triv-ia.app, the animo46/le-tour repo), served by kg-ingest at POST /tour.
// They go in their own table, so they never mix with the quiz numbers. worker.js has already checked the origin
// and the rate limit. What the site sends is in js/telemetry.js in that repo.

import { ensureSchema } from '../schema.js';

const MAX_BODY = 1024;
const TYPES = new Set(['visit', 'reach', 'use']);
const DEVICES = new Set(['phone', 'tablet', 'desktop']);
const STAGES = new Set([2, 3]);
const ID = /^[A-Za-z0-9-]{8,64}$/;
const NAME = /^[a-z0-9-]{1,40}$/;

/** The event as stored, or null if it isn't one the site sends. */
export function cleanTour(e) {
  if (!e || typeof e !== 'object' || e.v !== 1) return null;
  if (!TYPES.has(e.type) || !STAGES.has(e.stage) || typeof e.uid !== 'string' || !ID.test(e.uid)) return null;
  if (e.type !== 'visit' && (typeof e.name !== 'string' || !NAME.test(e.name))) return null;
  return {
    type: e.type,
    stage: e.stage,
    name: e.type === 'visit' ? null : e.name,
    uid: e.uid,
    sid: typeof e.sid === 'string' && ID.test(e.sid) ? e.sid : null,
    device: DEVICES.has(e.device) ? e.device : null,
  };
}

/** Handles a POST to /tour. Returns the status to answer with. */
export async function tourEvent(request, env, ctx) {
  if (Number(request.headers.get('Content-Length') || 0) > MAX_BODY) return 413;
  const text = await request.text();
  if (text.length > MAX_BODY) return 413;
  let row;
  try { row = cleanTour(JSON.parse(text)); } catch { row = null; }
  if (!row) return 400;
  const now = Date.now();
  const country = typeof request.cf?.country === 'string' && /^[A-Z]{2}$/.test(request.cf.country) ? request.cf.country : null;
  ctx.waitUntil((async () => {
    await ensureSchema(env.DB);
    await env.DB.prepare(
      'INSERT INTO tour_events (ts, day, uid, sid, type, stage, name, device, country) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)'
    ).bind(now, new Date(now).toISOString().slice(0, 10), row.uid, row.sid, row.type, row.stage, row.name, row.device, country).run();
  })().catch(err => console.error('tour insert failed', err.message)));
  return 204;
}
