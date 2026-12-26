// The feedback form (feedback.html), served by kg-ingest:
//
//   POST /feedback  { message, email? }   204 once it's saved
//
// The message and, if the player wants a reply, their email address. Nothing else is kept: no player id, no country and
// no IP address. Read and deleted on the admin page (admin/feedback.js). Worker.js limits how fast one address can
// send; MAX_A_DAY stops the table being filled from many.

import { ensureSchema } from '../schema.js';

const MAX_MESSAGE = 2000; // the same as the form's
const MAX_EMAIL = 254;
const MAX_BODY = 16 * 1024;
const MAX_A_DAY = 200;
const EMAIL = /^[^\s@<>"',;:()[\]\\]+@[^\s@<>"',;:()[\]\\]+\.[^\s@<>"',;:()[\]\\.]{2,}$/;

/** { message, email } ready to save, or null if it isn't what the form sends. */
export function cleanFeedback(sent) {
  if (!sent || typeof sent.message !== 'string') return null;
  const message = sent.message.replace(/\r\n?/g, '\n')
    // No control characters (but new lines and tabs), and none that reorder the text around them
    .replace(/[\u0000-\u0008\u000b-\u001f\u007f-\u009f\u202a-\u202e\u2066-\u2069]/g, '').trim();
  if (!message || message.length > MAX_MESSAGE) return null;
  const email = sent.email ?? '';
  if (typeof email !== 'string') return null;
  const address = email.trim();
  if (address && (address.length > MAX_EMAIL || !EMAIL.test(address))) return null;
  return { message, email: address || null };
}

/** Saves a message. Returns the HTTP status to answer with. */
export async function saveFeedback(request, env) {
  if (request.method !== 'POST') return 405;
  const text = await request.text();
  if (text.length > MAX_BODY) return 413;
  let row;
  try { row = cleanFeedback(JSON.parse(text)); } catch { row = null; }
  if (!row) return 400;
  await ensureSchema(env.DB);
  const now = Date.now();
  const { n } = await env.DB.prepare('SELECT COUNT(*) AS n FROM feedback WHERE ts > ?').bind(now - 86400000).first();
  if (n >= MAX_A_DAY) return 429;
  await env.DB.prepare('INSERT INTO feedback (ts, message, email) VALUES (?, ?, ?)').bind(now, row.message, row.email).run();
  return 204;
}
