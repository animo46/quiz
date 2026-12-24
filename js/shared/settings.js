// The player's settings, kept in this browser: { theme: 'light' | 'dark', text: 'large', clock: false, vibrate: false,
// hard: [ids of the quizzes with Hard Mode switched on], veryHard: [the same for Very Hard Mode] }.
// Only what differs from the defaults is kept. js/shared/apply-settings.js puts them on the page.

const KEY = 'quiz:settings';

export function getSettings() {
  try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; }
}

/** Changes one setting; undefined goes back to the default. */
export function setSetting(name, value) {
  const settings = { ...getSettings(), [name]: value };
  try { localStorage.setItem(KEY, JSON.stringify(settings)); } catch { /* private mode: not kept */ }
  window.applySettings?.();
}

/** Phones and browsers that can vibrate (iPhones can't, from a web page). */
export const canVibrate = 'vibrate' in navigator && matchMedia('(pointer: coarse)').matches;

/** A short buzz for an answer, unless the player has turned it off. */
export function buzz(pattern) {
  if (getSettings().vibrate !== false) navigator.vibrate?.(pattern);
}
