// Feedback on the admin page: the messages sent from feedback.html, newest first, and deleting one.

import { ensureSchema } from '../schema.js';

export async function listFeedback(db) {
  await ensureSchema(db);
  const { results } = await db.prepare('SELECT id, ts, message, email FROM feedback ORDER BY ts DESC, id DESC LIMIT 500').all();
  return { messages: results };
}

export async function countFeedback(db) {
  await ensureSchema(db);
  return (await db.prepare('SELECT COUNT(*) AS n FROM feedback').first()).n;
}

/** Deletes a message for good: { id }. Returns {} or { problems }. */
export async function deleteFeedback(db, { id } = {}) {
  if (!Number.isSafeInteger(id) || id < 1) return { problems: ['That isn’t a message.'] };
  await ensureSchema(db);
  await db.prepare('DELETE FROM feedback WHERE id = ?').bind(id).run();
  return {};
}
