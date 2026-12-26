// One small advert (Google AdSense) on the results screen, under the buttons and above the answers. Nowhere else:
// not on the home page, the start screens or the Learn pages, and never during a quiz.
//
// It's off until CLIENT and SLOT are both filled in: nothing shows, and nothing is loaded from Google.
// README.md ("Adverts") lists what has to be ready first. Don't fill these in before the consent message is on.
//
// Google's script loads the first time a results screen opens, and brings Google's own consent message where the
// law asks for one (the UK, the EEA and Switzerland). Browsers that ask sites not to track them get no advert.

import { browserSaysNo } from './telemetry.js';

const CLIENT = ''; // the publisher ID: 'ca-pub-' and 16 digits
const SLOT = '';   // the ad unit's number (data-ad-slot in the code AdSense gives)
const HOST = 'triv-ia.app'; // only on the real site, so testing never counts as views

/** True once the adverts are set up. The privacy page's wording follows this. */
export const advertsOn = Boolean(CLIENT && SLOT);

const allowed = () => advertsOn && location.hostname === HOST && !browserSaysNo();

let loading;
function loadScript() {
  loading ||= new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.async = true;
    script.crossOrigin = 'anonymous';
    script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${CLIENT}`;
    script.onload = resolve;
    script.onerror = reject;
    document.head.append(script);
  });
  return loading;
}

// The height is held from the start, so the answers don't move when the advert arrives. The wide gaps keep it clear
// of the buttons and links: Google's rules don't allow adverts where they're tapped by mistake.
const STYLES = `
.advert { margin: 24px 0; padding: 12px 0 16px; border: solid var(--line-soft); border-width: 1px 0; }
.advert-label { margin: 0 0 8px; font-size: 0.75rem; text-align: center; color: var(--muted); }
.advert .adsbygoogle { display: block; width: 100%; height: 100px; }
.advert:has([data-ad-status="unfilled"]) { display: none; }
`;

function placeAdvert(results) {
  document.head.append(Object.assign(document.createElement('style'), { textContent: STYLES }));
  const box = document.createElement('aside');
  box.className = 'advert';
  box.setAttribute('aria-label', 'Advertisements');
  // "Advertisements" is one of the two labels Google allows
  box.innerHTML = '<p class="advert-label">Advertisements</p>' +
    `<ins class="adsbygoogle" style="display:block;width:100%;height:100px" data-ad-client="${CLIENT}" data-ad-slot="${SLOT}"></ins>`;
  results.querySelector('.startbar').after(box);
  (window.adsbygoogle = window.adsbygoogle || []).push({});
  loadScript().catch(() => box.remove()); // offline, or an ad blocker
}

/**
 * Shows the advert when this quiz's results screen first opens. Playing again on the same page keeps the same one:
 * Google doesn't allow swapping it for a new one.
 */
export function addAdvert() {
  const results = document.getElementById('results');
  if (!results || !allowed()) return;
  const start = () => {
    if (results.hidden) return;
    watcher.disconnect();
    placeAdvert(results);
  };
  const watcher = new MutationObserver(start);
  watcher.observe(results, { attributes: true, attributeFilter: ['hidden'] });
  start();
}

/** Opens Google's consent message again, so the player can change their mind (the privacy page's button). */
export function changeAdvertChoices() {
  window.googlefc = window.googlefc || {};
  window.googlefc.callbackQueue = window.googlefc.callbackQueue || [];
  window.googlefc.callbackQueue.push({ CONSENT_API_READY: () => window.googlefc.showRevocationMessage() });
  return loadScript();
}
