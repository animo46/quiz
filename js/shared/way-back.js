// The way on from a results screen, under Play again: "More History", "More Music" and so on, to the quiz's category
// page. A quiz with its own card on the home page (Flags, World Geography, Overland...) has no category: its own
// button goes back to its list of games instead. The top bar, with the wordmark that goes home, is on every results
// screen too (js/shared/account.js).
import { QUIZZES } from '../registry.js';
import { pageQuizId } from './theme.js';

const HOME = new URL('../../', import.meta.url).pathname;
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/** The category entry (from js/registry.js) that holds this quiz, or null for a quiz with its own home card. */
export function categoryOf(id = pageQuizId()) {
  return QUIZZES.find(entry => entry.quizzes?.some(q => q.id === id)) || null;
}

/** The "More <category>" button, as HTML, or '' for a quiz with no category. */
export function moreHtml(id = pageQuizId()) {
  const category = categoryOf(id);
  return category ? `<a class="btn btn-block" href="${esc(`${HOME}?c=${category.id}`)}">More ${esc(category.title)}</a>` : '';
}
