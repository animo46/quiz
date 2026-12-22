// The settings page: how the quizzes look and behave in this browser, and the saved scores.
import { registerServiceWorker } from './shared/pwa.js';
import { getSettings, setSetting, canVibrate } from './shared/settings.js';
import { clearScores } from './shared/scores.js';
import { isOptedOut, setOptedOut, browserSaysNo, trackVisit } from './shared/telemetry.js';
import { canAdd, whenCanAdd, showHomeScreenSheet } from './shared/home-screen.js';

const $ = id => document.getElementById(id);
const settings = getSettings();

/* ---------- Switches ---------- */

$('show-clock').checked = settings.clock !== false;
$('show-clock').onchange = e => setSetting('clock', e.target.checked ? undefined : false);

$('vibrate-row').hidden = !canVibrate;
$('vibrate').checked = settings.vibrate !== false;
$('vibrate').onchange = e => {
  setSetting('vibrate', e.target.checked ? undefined : false);
  if (e.target.checked) navigator.vibrate?.(25); // what it feels like
};

if (browserSaysNo()) {
  $('count-me').disabled = true;
  $('count-note').textContent = 'Your browser asks sites not to track you, so they aren’t counted';
} else {
  $('count-me').checked = !isOptedOut();
  $('count-me').onchange = e => setOptedOut(!e.target.checked);
}

/* ---------- Choices ---------- */

for (const name of ['theme', 'text']) {
  for (const radio of document.querySelectorAll(`input[name="${name}"]`)) {
    radio.checked = radio.value === (settings[name] || '');
    radio.onchange = () => setSetting(name, radio.value || undefined);
  }
}

/* ---------- Add to Home Screen ---------- */

const showRow = () => { $('home-screen-row').hidden = !canAdd(); };
showRow();
whenCanAdd(showRow);
$('home-screen-row').onclick = () => { showHomeScreenSheet(); };

/* ---------- Clear all saved scores ---------- */

$('clear').onclick = () => $('clear-dialog').showModal();
$('clear-dialog').onclose = () => {
  if ($('clear-dialog').returnValue !== 'clear') return;
  $('clear-dialog').returnValue = '';
  clearScores();
  $('clear').disabled = true;
  $('clear-note').textContent = 'Cleared';
};

registerServiceWorker();
trackVisit();
