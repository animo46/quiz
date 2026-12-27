// The quizzes that name something from a photo (Name the Bird, Name the Fish, Name the Plant): ten a round, each shown as
// a close-up first (rounds.js). The whole photo can be shown before guessing, for half the point.
//
// startPhotoRounds({
//   id, title        the quiz's folder, which its photos in images/ share, and its name
//   featureTitle     the heading over the Play button: not the title again
//   word, words      'bird', 'birds'
//   entries          from its data.js (photo-list.js says what's in one)
//   photos           who took each one, from its photos.js
// })
import { createResults } from './results.js';
import { startRounds } from './rounds.js';
import { simplify } from './names.js';

const el = (tag, className, text) => Object.assign(document.createElement(tag), { className: className || '', textContent: text ?? '' });
const link = (href, text) => Object.assign(el('a', '', text), { href, target: '_blank', rel: 'noopener' });

export function startPhotoRounds({ id, title, featureTitle, word, words, entries, photos }) {
  const src = (e, whole) => `../../images/${id}/${e.id}${whole ? '' : '-detail'}.webp`;

  function photo(e, whole, alt) {
    const frame = el('div', 'photo-frame');
    const img = Object.assign(new Image(), { className: 'photo', alt });
    img.onerror = () => frame.replaceChildren(el('p', 'photo-missing', 'This photo couldn’t be loaded. Check your connection.'));
    img.src = src(e, whole);
    frame.append(img);
    return frame;
  }

  // The licences ask for the photographer, the licence and a note that the photo was changed
  function credit(e) {
    const { by, licence, link: terms, source } = photos[e.id];
    const p = el('p', 'photo-credit muted');
    p.append('Photo: ', link(source, by), ', ', terms ? link(terms, licence) : licence, '. Resized and cropped.');
    return p;
  }

  /** "Owl" for a barn owl: the right sort of bird, so ask which one. "Sparrow" for a dunnock isn't, as that's another bird. */
  function whichKind(e, typed) {
    const kind = simplify(typed);
    const another = entries.some(o => o.forms.some(f => simplify(f) === kind));
    const found = (another ? [e.title] : e.forms).map(f => f.split(/[ -]/)).filter(w => w.length > 1).map(w => w.at(-1)).find(w => simplify(w) === kind);
    return found ? `Which kind of ${found.toLowerCase()}?` : '';
  }

  startRounds({
    title,
    intro: `Each one starts as a close-up, with one guess to name it. If you’re stuck, see the whole ${word} for half a point. There are ten in a round.`,
    back: '../../?c=science', backLabel: 'Science and Nature quizzes',
    featureTitle,
    credit: 'Photos from <a href="https://commons.wikimedia.org/" target="_blank" rel="noopener">Wikimedia Commons</a>. Who took each one is shown with its answer.',
    game: 'round-10', gameName: title, round: 10,
    entries,
    word, words,
    results: createResults(`quiz:${id}:results`),
    wiki: e => e.wiki,
    stages: 2,
    worth: stage => (stage ? 0.5 : 1),
    heading: stage => (stage ? `Name the ${word}` : `Name the ${word} from this close-up`),
    question(box, e, stage) {
      box.replaceChildren(photo(e, stage > 0, stage ? `The whole ${word}` : `A close-up of the ${word}`), el('p', 'photo-where', e.where));
    },
    more: stage => (stage ? null : `See the whole ${word} for ½ point`),
    ask: whichKind,
    close: true,
    skip: true,
    tick: q => q.points === 1, // named from the close-up: they can count towards an achievement
    answer(box, e) {
      box.replaceChildren(photo(e, true, `${e.title}, the whole photo`), el('p', 'photo-look', e.look), el('p', 'muted', `${e.where}.`), credit(e));
    },
    preload(e) { for (const whole of [false, true]) new Image().src = src(e, whole); },
  });
}
