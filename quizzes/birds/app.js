// Name the Bird: ten a round, each shown as a close-up first (js/shared/rounds.js). The whole photo can be shown before
// guessing, for half the point.
import { BIRDS } from './data.js';
import { PHOTOS } from './photos.js';
import { createResults } from '../../js/shared/results.js';
import { startRounds } from '../../js/shared/rounds.js';
import { simplify } from '../../js/shared/names.js';

const el = (tag, className, text) => Object.assign(document.createElement(tag), { className: className || '', textContent: text ?? '' });
const link = (href, text) => Object.assign(el('a', '', text), { href, target: '_blank', rel: 'noopener' });
const src = (b, whole) => `../../images/birds/${b.id}${whole ? '' : '-detail'}.jpg`;

function photo(b, whole, alt) {
  const frame = el('div', 'photo-frame');
  const img = Object.assign(new Image(), { className: 'photo', alt });
  img.onerror = () => frame.replaceChildren(el('p', 'photo-missing', 'This photo couldn’t be loaded. Check your connection.'));
  img.src = src(b, whole);
  frame.append(img);
  return frame;
}

// The licences ask for the photographer, the licence and a note that the photo was changed
function credit(b) {
  const { by, licence, link: terms, source } = PHOTOS[b.id];
  const p = el('p', 'photo-credit muted');
  p.append('Photo: ', link(source, by), ', ', terms ? link(terms, licence) : licence, '. Resized and cropped.');
  return p;
}

/** "Owl" for a barn owl: the right sort of bird, so ask which one. "Sparrow" for a dunnock isn't, as that's another bird. */
function whichKind(b, typed) {
  const kind = simplify(typed);
  const another = BIRDS.some(o => o.forms.some(f => simplify(f) === kind));
  const word = (another ? [b.title] : b.forms).map(f => f.split(/[ -]/)).filter(w => w.length > 1).map(w => w.at(-1)).find(w => simplify(w) === kind);
  return word ? `Which kind of ${word.toLowerCase()}?` : '';
}

startRounds({
  title: 'Name the Bird',
  intro: 'Ten birds, each shown as a close-up. Name the bird. One guess each. Stuck? See the whole bird for half a point.',
  back: '../../?c=science', backLabel: 'Science and Nature quizzes',
  featureTitle: 'Ten Birds',
  credit: 'Photos from <a href="https://commons.wikimedia.org/" target="_blank" rel="noopener">Wikimedia Commons</a>. Who took each one is shown with its answer.',
  game: 'round-10', gameName: 'Ten Birds', round: 10,
  entries: BIRDS,
  word: 'bird', words: 'birds',
  results: createResults('quiz:birds:results'),
  wiki: b => b.wiki,
  stages: 2,
  worth: stage => (stage ? 0.5 : 1),
  heading: stage => (stage ? 'Name the bird' : 'Name the bird from this close-up'),
  question(box, b, stage) {
    box.replaceChildren(photo(b, stage > 0, stage ? 'The whole bird' : 'A close-up of the bird'), el('p', 'bird-where', b.where));
  },
  more: stage => (stage ? null : 'See the whole bird for ½ point'),
  ask: whichKind,
  close: true,
  skip: true,
  tick: q => q.points === 1, // named from the close-up: they count towards an achievement
  answer(box, b) {
    box.replaceChildren(photo(b, true, `${b.title}, the whole photo`), el('p', 'bird-look', b.look), el('p', 'muted', `${b.where}.`), credit(b));
  },
  preload(b) { for (const whole of [false, true]) new Image().src = src(b, whole); },
});
