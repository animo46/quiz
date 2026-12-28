// The form on the Contact Us page. What's typed stays in the boxes until it has been sent (telemetry/ingest/feedback.js saves it).
import { registerServiceWorker } from './shared/pwa.js';
import { INGEST, trackVisit } from './shared/telemetry.js';

const $ = id => document.getElementById(id);
const OFFLINE = 'That didn’t send. Check you’re online and try again.';
const PROBLEMS = {
  400: 'That didn’t send. Check your message and email address.',
  429: 'Too many messages just now. Try again later.',
};

function problem(text, box) {
  $('problem').textContent = text;
  box?.focus();
}

$('form').onsubmit = async e => {
  e.preventDefault();
  const message = $('message').value.trim();
  if (!message) { problem('Type a message first.', $('message')); return; }
  if (!$('email').checkValidity()) { problem('That email address doesn’t look right.', $('email')); return; }
  problem('');
  $('send').disabled = true;
  let status = 0;
  try {
    // text/plain needs no CORS preflight; the Worker reads it as JSON
    const res = await fetch(`${INGEST}/feedback`, {
      method: 'POST', headers: { 'Content-Type': 'text/plain' }, credentials: 'omit',
      body: JSON.stringify({ message, email: $('email').value.trim() }),
    });
    status = res.ok ? 200 : res.status;
  } catch { /* offline */ }
  $('send').disabled = false;
  if (status !== 200) { problem(PROBLEMS[status] || OFFLINE); return; }
  $('form').reset();
  $('intro').hidden = true;
  $('form').hidden = true;
  $('sent').hidden = false;
  $('sent').focus();
};

registerServiceWorker();
trackVisit();
