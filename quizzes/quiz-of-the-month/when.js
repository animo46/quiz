// When Quiz of the Month is on: the home-page banner shows for the last 3 days of a month and the first 3 days of
// the next, in UK time (Europe/London), for that month's quiz. December is left out, as Quiz of the Year covers it.
// Used by the home page, the quiz page and tools/build-month.mjs, which writes each quiz REVIEW_DAYS before it goes
// live, so Andrew can check and edit it first. Until then the page doesn't offer it (except with ?preview).

export const BANNER_DAYS = 3;
export const REVIEW_DAYS = 2;
export const SKIP = new Set(['12']); // months with no quiz of their own

const pad = n => String(n).padStart(2, '0');
const daysIn = (y, m) => new Date(Date.UTC(y, m, 0)).getUTCDate();

/** Today in the UK: { y, m, d } (m is 1 to 12). */
export function londonDate(now = new Date()) {
  const parts = Object.fromEntries(new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/London', year: 'numeric', month: 'numeric', day: 'numeric' })
    .formatToParts(now).map(p => [p.type, Number(p.value)]));
  return { y: parts.year, m: parts.month, d: parts.day };
}

/** The month before "2026-01" is "2025-12". */
export function previousMonth(month) {
  const [y, m] = month.split('-').map(Number);
  return m === 1 ? `${y - 1}-12` : `${y}-${pad(m - 1)}`;
}

/** "2026-11" → "November 2026"; with short: "November". */
export function monthLabel(month, { short = false } = {}) {
  const date = new Date(`${month}-15T12:00:00Z`);
  return date.toLocaleDateString('en-GB', short ? { month: 'long', timeZone: 'UTC' } : { month: 'long', year: 'numeric', timeZone: 'UTC' });
}

/** The month whose banner is showing today ("2026-11" from 28 November to 3 December), or null. */
export function bannerMonth(now = new Date()) {
  const { y, m, d } = londonDate(now);
  let month = null;
  if (d > daysIn(y, m) - BANNER_DAYS) month = `${y}-${pad(m)}`;
  else if (d <= BANNER_DAYS) month = previousMonth(`${y}-${pad(m)}`);
  return month && !SKIP.has(month.slice(5)) ? month : null;
}

/** The UK date a month's quiz goes live, at midnight: "2026-11-28", the first day of its banner. */
export function liveFrom(month) {
  const [y, m] = month.split('-').map(Number);
  return `${month}-${pad(daysIn(y, m) - BANNER_DAYS + 1)}`;
}

/** True once a month's quiz has gone live (its banner has come up), in UK time. */
export function isLive(month, now = new Date()) {
  const { y, m, d } = londonDate(now);
  return `${y}-${pad(m)}-${pad(d)}` >= liveFrom(month);
}

/**
 * The month whose quiz should be written today, or null: from REVIEW_DAYS before it goes live until its banner
 * comes down (later days are retries, should the first try fail).
 */
export function buildMonth(now = new Date()) {
  for (let ahead = 0; ahead <= REVIEW_DAYS; ahead++) {
    const month = bannerMonth(new Date(now.getTime() + ahead * 24 * 3600e3));
    if (month) return month;
  }
  return null;
}
