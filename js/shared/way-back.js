// The way back from a results screen: a link to the quiz's category page (History quizzes, Music quizzes...) and
// one to the home page. Every results screen has these under its Play again button. A quiz that is a card of its
// own on the home page (Flags, Overland, Wiki Guesser...) has no category, so it gets only Home.
import { QUIZZES } from '../registry.js';
import { pageQuizId } from './theme.js';

const HOME = new URL('../../', import.meta.url).pathname;
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/** The category entry (from js/registry.js) that holds this quiz, or null for a quiz with its own home card. */
export function categoryOf(id = pageQuizId()) {
  return QUIZZES.find(entry => entry.quizzes?.some(q => q.id === id)) || null;
}

/** The links row, as HTML: "<Category> quizzes" (where there is one) and "Home". */
export function wayBackHtml(id = pageQuizId()) {
  const category = categoryOf(id);
  return `<nav class="way-back" aria-label="Leave this quiz">${category
    ? `<a class="link-btn" href="${esc(`${HOME}?c=${category.id}`)}">${esc(category.title)} quizzes</a>` : ''}<a class="link-btn" href="${esc(HOME)}">Home</a></nav>`;
}

/** True when `href` (a quiz's own back link) goes to the home page or a category page, which the links row already covers. */
export const coveredByWayBack = href => new URL(href || HOME, location.href).pathname === HOME;
