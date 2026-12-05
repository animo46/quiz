// Category colours. Each home card has its category's colour bar; each quiz in a category gets a shade
// of that colour, light to dark down the list. Quiz pages carry their colour in a strip along the top
// and in the main-game block.

import { QUIZZES } from '../registry.js';

// Seven steps, from a tint (mixed with white) to a deep shade (mixed with black); null is the colour itself
const STEPS = [[55, '#fff'], [78, '#fff'], null, [82, '#000'], [66, '#000'], [50, '#000'], [36, '#000']];

/** The colour for the quiz at `index` in its category's list. */
export function shade(colour, index) {
  const step = STEPS[index % STEPS.length];
  return step ? `color-mix(in srgb, ${colour} ${step[0]}%, ${step[1]})` : colour;
}

/** { colour, strip } for a quiz or category id: the category colour, and the quiz's own shade. */
export function themeFor(id) {
  for (const entry of QUIZZES) {
    if (entry.id === id) return { colour: entry.colour, strip: entry.colour };
    const i = entry.quizzes ? entry.quizzes.findIndex(q => q.id === id) : -1;
    if (i >= 0) return { colour: entry.colour, strip: shade(entry.colour, i) };
  }
  return null;
}

/** Colours the page for a quiz or category and puts the strip at the top of each of its screens. */
export function applyTheme(id, screens = ['setup', 'quiz', 'results']) {
  const theme = themeFor(id);
  if (!theme) return;
  const root = document.documentElement;
  root.style.setProperty('--cat', theme.colour);
  root.style.setProperty('--strip', theme.strip);
  for (const screenId of screens) {
    const screen = document.getElementById(screenId);
    if (!screen || screen.querySelector(':scope > .page-strip')) continue;
    const strip = document.createElement('span');
    strip.className = 'page-strip';
    strip.setAttribute('aria-hidden', 'true');
    screen.prepend(strip);
  }
}

/** The id of the quiz whose page this is, from its folder: quizzes/<id>/. */
export const pageQuizId = () => location.pathname.match(/quizzes\/([^/]+)/)?.[1];
