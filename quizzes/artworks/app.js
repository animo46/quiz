// Famous Artworks: ten a round, each shown as a detail first (js/shared/rounds.js). The whole picture can be shown
// before guessing, for half the point.
import { ARTWORKS } from './data.js';
import { createResults } from '../../js/shared/results.js';
import { startRounds } from '../../js/shared/rounds.js';

const el = (tag, className, text) => Object.assign(document.createElement(tag), { className: className || '', textContent: text ?? '' });
const src = (e, whole) => `../../images/art/${e.id}${whole ? '' : '-detail'}.webp`;

function picture(e, whole, alt) {
  const frame = el('div', 'art-frame');
  const img = Object.assign(new Image(), { className: 'art', alt });
  img.onerror = () => frame.replaceChildren(el('p', 'art-missing', 'This picture couldn’t be loaded. Check your connection.'));
  img.src = src(e, whole);
  frame.append(img);
  return frame;
}

startRounds({
  title: 'Famous Artworks',
  intro: 'Each one starts as a small detail, with one guess to name it. It’s the title you need, not the artist. If you’re stuck, see the whole picture for half a point. There are ten in a round.',
  back: '../../?c=arts', backLabel: 'Arts and Culture quizzes',
  featureTitle: 'The Finer Details',
  learn: { href: '../../learn/artworks/', text: 'Learn the artworks' },
  credit: 'Pictures from <a href="https://commons.wikimedia.org/" target="_blank" rel="noopener">Wikimedia Commons</a>, all in the public domain. <a href="../../images/art/CREDITS.txt">Sources</a>.',
  game: 'round-10', gameName: 'Famous Artworks', round: 10,
  entries: ARTWORKS,
  word: 'artwork', words: 'artworks',
  results: createResults('quiz:artworks:results'),
  wiki: e => e.wiki,
  stages: 2,
  worth: stage => (stage ? 0.5 : 1),
  heading: stage => (stage ? 'Name the artwork' : 'Name the artwork from this detail'),
  question(box, e, stage) {
    box.replaceChildren(
      picture(e, stage > 0, stage ? 'The whole artwork' : 'A detail of the artwork'),
      el('p', 'art-about', `${e.medium}, ${e.date.replace(/^(About|From) /, m => m.toLowerCase())}`),
    );
  },
  more: stage => (stage ? null : 'See the whole picture for ½ point'),
  close: true,
  skip: true,
  tick: q => q.points === 1, // named from the detail: they count towards an achievement
  answer(box, e) {
    box.replaceChildren(
      el('p', 'art-artist', `${e.artist}, ${e.date.replace(/^(About|From) /, m => m.toLowerCase())}`),
      picture(e, true, `${e.title}, the whole picture`),
      el('p', 'muted', `${e.medium}. ${e.place}.`),
    );
  },
  preload(e) { for (const whole of [false, true]) new Image().src = src(e, whole); },
});
