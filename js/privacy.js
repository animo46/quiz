// The privacy page: what's counted, and a switch to stop it in this browser.
import { registerServiceWorker } from './shared/pwa.js';
import { isOptedOut, setOptedOut, browserSaysNo, trackVisit } from './shared/telemetry.js';
import { advertsOn, changeAdvertChoices } from './shared/advert.js';

// The wording about adverts changes by itself on the day they're switched on
if (advertsOn) {
  document.getElementById('no-adverts').hidden = true;
  for (const id of ['own-counts', 'adverts']) document.getElementById(id).hidden = false;
  document.getElementById('advert-choices').onclick = () => changeAdvertChoices().catch(() => {});
}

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
