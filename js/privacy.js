// The privacy page: what's counted, and a switch to stop it in this browser.
import { registerServiceWorker } from './shared/pwa.js';
import { isOptedOut, setOptedOut, browserSaysNo, trackVisit } from './shared/telemetry.js';

const box = document.getElementById('count-me');
if (browserSaysNo()) {
  box.checked = false;
  box.disabled = true;
  document.getElementById('browser-no').hidden = false;
} else {
  box.checked = !isOptedOut();
  box.onchange = () => setOptedOut(!box.checked);
}

registerServiceWorker();
trackVisit();
