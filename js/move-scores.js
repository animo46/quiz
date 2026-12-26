// Move Your Scores: a code to take this browser's scores elsewhere, and a box for a code from somewhere else.
import { getCode, useCode, spaced, tidy } from './shared/move.js';
import { allResults } from './shared/scores.js';
import { registerServiceWorker } from './shared/pwa.js';
import { trackVisit } from './shared/telemetry.js';

const $ = id => document.getElementById(id);
const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;
let code = null;

function noScores() {
  const none = !Object.values(allResults()).some(games => Object.keys(games).length);
  $('get').hidden = none;
  $('take-text').textContent = none
    ? 'There are no scores saved here yet.'
    : 'Get a code, then type it on the other one within 24 hours.';
}
noScores();

// First tap: get the code. After that the button copies it.
$('get').onclick = async () => {
  if (code) {
    try {
      await navigator.clipboard.writeText(code);
      $('take-note').textContent = 'Copied.';
    } catch { $('take-note').textContent = 'It couldn’t be copied. Write it down instead.'; }
    return;
  }
  $('get').disabled = true;
  $('take-note').textContent = '';
  code = await getCode();
  $('get').disabled = false;
  if (!code) { $('take-note').textContent = 'That didn’t work. Check you’re online and try again.'; return; }
  $('take-text').textContent = 'Type this on the other one within 24 hours: tap the person at the top of the home page, then Move to another phone.';
  $('code').textContent = spaced(code);
  $('code').setAttribute('aria-label', [...code].join(' '));
  $('code').hidden = false;
  $('get').textContent = 'Copy the code';
};

const ERRORS = {
  code: 'That code isn’t right, or it’s more than 24 hours old.',
  busy: 'Too many tries. Wait a minute, then try again.',
  offline: 'That didn’t work. Check you’re online and try again.',
};

$('form').onsubmit = async e => {
  e.preventDefault();
  if (!tidy($('transfer').value)) { $('transfer').focus(); return; }
  $('add').disabled = true;
  const result = await useCode($('transfer').value);
  $('add').disabled = false;
  const note = $('bring-note');
  note.className = result.error ? 'is-bad' : 'is-good';
  if (result.error) { note.textContent = ERRORS[result.error]; return; }
  note.textContent = result.better
    ? `Done. Scores for ${plural(result.games, 'game', 'games')} came over, ${result.better} of them better than the ones here.`
    : 'Done. The scores here were already as good or better.';
  $('transfer').value = '';
  $('transfer').blur();
  noScores();
};

registerServiceWorker();
trackVisit();
