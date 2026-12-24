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
  share: svg('<path d="M12 15V3.5M7 8.5l5-5 5 5M5 11.5v9h14v-9"/>'),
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
