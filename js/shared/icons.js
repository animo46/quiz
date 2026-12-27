// The site's icons: one 24 × 24 grid, a 3-unit stroke, square ends and sharp corners, drawn in the
// current text colour and sized to the font (1em). Static pages paste the same markup.

const svg = body =>
  `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" ` +
  `stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true" focusable="false">${body}</svg>`;

export const ICONS = {
  arrow: svg('<path d="M4 12h14M12.5 5.5 19 12l-6.5 6.5"/>'),
  back: svg('<path d="M15 4.5 7.5 12l7.5 7.5"/>'),
  next: svg('<path d="M9 4.5 16.5 12 9 19.5"/>'),
  close: svg('<path d="M6 6l12 12M18 6 6 18"/>'),
  down: svg('<path d="M12 4v15M5.5 12.5 12 19l6.5-6.5"/>'),
  check: svg('<path d="M4.5 12.5 9.5 17.5 19.5 6.5"/>'),
  dash: svg('<path d="M6 12h12"/>'),
  external: svg('<path d="M7 17 17 7M8.5 7H17v8.5"/>'),
  copy: svg('<path d="M8.5 8.5h11v11h-11zM15.5 4.5h-11v11"/>'),
  search: svg('<circle cx="10" cy="10" r="6"/><path d="M14.7 14.7 20.5 20.5"/>'),
  person: svg('<circle cx="12" cy="7.5" r="4.25"/><path d="M3.5 21c0-4.4 3.2-6.8 8.5-6.8s8.5 2.4 8.5 6.8"/>'),
  trophy: svg('<path d="M7 3.5h10v6.5a5 5 0 0 1-10 0zM12 15.5v4M7.5 20.5h9M7 5.5H3.5V7A3.5 3.5 0 0 0 7 10.5M17 5.5h3.5V7a3.5 3.5 0 0 1-3.5 3.5"/>'),
  bars: svg('<path d="M4.5 20v-7M12 20V4M19.5 20V9.5"/>'),
  sliders: svg('<path d="M3 7h6M17 7h4M3 17h4M15 17h6"/><path d="M10.5 4.5h5v5h-5zM8.5 14.5h5v5h-5z"/>'),
  share: svg('<path d="M12 15V3.5M7 8.5l5-5 5 5M5 11.5v9h14v-9"/>'),
};

// The achievements' badges (js/shared/achievements.js), on the same grid with a finer line as they're drawn larger
const drawing = body => svg(body).replace('class="icon"', 'class="badge-icon"').replace('stroke-width="3"', 'stroke-width="2.2"');

export const BADGES = {
  globe: drawing('<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3.5 12h17"/>'),
  flag: drawing('<path d="M5 21V3.5h14.5L15.5 8l4 4.5H5"/>'),
  crown: drawing('<path d="M3.5 19V6.5L8 11l4-6.5 4 6.5 4.5-4.5V19z"/>'),
  star: drawing('<path d="M12 2.8l2.8 6.2 6.7.7-5 4.5 1.4 6.6-5.9-3.4-5.9 3.4 1.4-6.6-5-4.5 6.7-.7z"/>'),
  shield: drawing('<path d="M4.5 3.5h15v9c0 4-3.5 6.5-7.5 8.5-4-2-7.5-4.5-7.5-8.5zM12 3.5V21M4.5 11h15"/>'),
  outline: drawing('<path d="M4.5 7l6-3.5 3.5 3 5.5-.5.5 6-3.5 2.5.5 6-6 .5-2.5-4.5-4-1.5z"/>'),
  waves: drawing('<path d="M3 6.5c3-3 6 3 9 0s6 3 9 0M3 12.5c3-3 6 3 9 0s6 3 9 0M3 18.5c3-3 6 3 9 0s6 3 9 0"/>'),
  mountain: drawing('<path d="M2.5 19.5 9 6.5l4 7 2.5-4 6 10z"/>'),
  card: drawing('<path d="M5 2.5h14v19H5zM12 8l3 4-3 4-3-4z"/>'),
  jewels: drawing('<path d="M3 20.5h18M4 15.5h16M4.5 11 3.5 4.5 8 7.5l4-5 4 5 4.5-3-1 6.5z"/>'),
  column: drawing('<path d="M4.5 4h15M4.5 20h15M7.5 8v8M12 8v8M16.5 8v8"/>'),
  trophy: drawing('<path d="M7 3.5h10v6.5a5 5 0 0 1-10 0zM12 15.5v4M7.5 20.5h9M7 5.5H3.5V7A3.5 3.5 0 0 0 7 10.5M17 5.5h3.5V7a3.5 3.5 0 0 1-3.5 3.5"/>'),
  bolt: drawing('<path d="M13.5 2.8 5 13.5h6l-1 7.7 8.5-11h-6z"/>'),
  flask: drawing('<path d="M8.5 3.5h7M10 4v5.5L4.5 20h15L14 9.5V4M7.5 15h9"/>'),
  spine: drawing('<path d="M12 3v18M6 6.5h12M4.5 11.5h15M6 16.5h12"/>'),
  planet: drawing('<circle cx="12" cy="12" r="5.5"/><ellipse cx="12" cy="12" rx="10.5" ry="3" transform="rotate(-24 12 12)"/>'),
  bird: drawing('<path d="M2.5 9.5 6 6c5-2 8 1 8.5 4l7 1.5-6 3c-2 3.5-8 3.5-9.5-1.5V10zM10 18v3"/>'),
  fish: drawing('<path d="M2.5 12c4-6.5 10-6.5 14 0l5-4.5v9l-5-4.5c-4 6.5-10 6.5-14 0zM7 11v.5"/>'),
  leaf: drawing('<path d="M4 20 14.5 9.5M6.5 17.5C2.5 9 9 3.5 20.5 3.5c0 11.5-5.5 18-14 14z"/>'),
  frame: drawing('<path d="M3.5 3.5h17v17h-17zM8.5 8.5h7v7h-7z"/>'),
  squares: drawing('<path d="M3.5 3.5h6v6h-6zM14.5 3.5h6v6h-6zM3.5 14.5h6v6h-6zM14.5 14.5h6v6h-6z"/>'),
  calendar: drawing('<path d="M3.5 5h17v15.5h-17zM3.5 10.5h17M8 2.5V5M16 2.5V5"/>'),
};

/** The solid Play button at the end of a row or button that starts a quiz (the whole row can be tapped). */
export const playTag = () => Object.assign(document.createElement('span'), { className: 'play-tag', textContent: 'Play' });

/** An icon as an element, e.g. icon('arrow', 'arrow') for a span.arrow holding the arrow. */
export function icon(name, className) {
  const span = document.createElement('span');
  if (className) span.className = className;
  span.setAttribute('aria-hidden', 'true');
  span.innerHTML = ICONS[name];
  return span;
}
