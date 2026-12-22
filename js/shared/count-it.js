// "Count it?" beside a wrong answer on a results screen: the player thinks what they typed should have been
// accepted. It sends the answer and what was typed to the play counts, where the admin page lists them. It never
// changes the score. Not offered when nothing may be sent (see telemetry.js).

import { canSend, trackClaim } from './telemetry.js';
import { ICONS } from './icons.js';

/** A button for one wrong answer, or null when it can't be sent. */
export function countItButton({ game, name, typed }) {
  if (!typed || !canSend()) return null;
  const btn = Object.assign(document.createElement('button'), { type: 'button', className: 'count-it', textContent: 'Count it?' });
  btn.setAttribute('aria-label', `Count it? Say that “${typed}” should be accepted for ${name}`);
  btn.onclick = () => {
    trackClaim(game, name, typed);
    btn.disabled = true;
    btn.innerHTML = `${ICONS.check} Sent`;
    btn.setAttribute('aria-label', `Sent: “${typed}” for ${name}`);
  };
  return btn;
}
