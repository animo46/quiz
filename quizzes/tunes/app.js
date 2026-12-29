// Name the Tune: ten a round (js/shared/rounds.js), each a 30-second clip of a famous piece. Who wrote it can be shown
// before guessing, for half the point. The clips are cut by tools/build-tunes.mjs.
import { TUNES } from './data.js';
import { RECORDINGS } from './recordings.js';
import { createResults } from '../../js/shared/results.js';
import { startRounds } from '../../js/shared/rounds.js';
import { simplify } from '../../js/shared/names.js';

const el = (tag, className, text) => Object.assign(document.createElement(tag), { className: className || '', textContent: text ?? '' });
const link = (href, text) => Object.assign(el('a', '', text), { href, target: '_blank', rel: 'noopener' });
const src = e => `../../audio/tunes/${e.id}.mp3`;
const mmss = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

const SVG = 'viewBox="0 0 24 24" aria-hidden="true" focusable="false"';
const PLAY = `<svg class="icon" ${SVG}><path d="M7 4.5v15l12-7.5z" fill="currentColor"/></svg>`;
const PAUSE = `<svg class="icon" ${SVG}><path d="M6.5 4.5h4v15h-4zM13.5 4.5h4v15h-4z" fill="currentColor"/></svg>`;

// One clip plays at a time, and none once the quiz is left
let playing = null;
function stop() {
  if (playing) playing.pause();
  playing = null;
}
new MutationObserver(() => { if (document.body.dataset.screen !== 'quiz') stop(); })
  .observe(document.body, { attributes: true, attributeFilter: ['data-screen'] });
document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); });

/** A Play button for the clip, with how far it has got. */
function player(e, again) {
  stop();
  const audio = new Audio();
  audio.preload = 'auto';
  audio.src = src(e);
  const box = el('div', 'tune-player');
  box.dataset.tune = e.id;
  const button = el('button', 'tune-play');
  button.type = 'button';
  const label = el('span', 'tune-label');
  const bar = el('span', 'tune-bar');
  const fill = el('span', 'tune-fill');
  const time = el('span', 'tune-time', '0:00');
  bar.append(fill);
  bar.setAttribute('aria-hidden', 'true');
  button.append(label);
  box.append(button, bar, time);

  const idle = again;
  const show = () => {
    const on = !audio.paused && !audio.ended;
    button.querySelector('svg')?.remove();
    button.insertAdjacentHTML('afterbegin', on ? PAUSE : PLAY);
    label.textContent = on ? 'Pause' : audio.currentTime > 0 && !audio.ended ? 'Carry on' : audio.ended || idle ? 'Play again' : 'Play the clip';
    box.classList.toggle('is-playing', on);
  };
  const progress = () => {
    const d = audio.duration || 30;
    fill.style.width = `${Math.min(100, (audio.currentTime / d) * 100)}%`;
    time.textContent = mmss(audio.currentTime);
  };
  button.onclick = () => {
    if (!audio.paused) { audio.pause(); return; }
    if (playing && playing !== audio) playing.pause();
    playing = audio;
    if (audio.ended) audio.currentTime = 0;
    audio.play().catch(() => { box.replaceChildren(el('p', 'tune-missing', 'This clip couldn’t be played. Check your connection.')); });
  };
  for (const type of ['play', 'pause', 'ended']) audio.addEventListener(type, show);
  audio.addEventListener('timeupdate', progress);
  audio.addEventListener('error', () => box.replaceChildren(el('p', 'tune-missing', 'This clip couldn’t be loaded. Check your connection.')));
  show();
  return box;
}

/** The licences ask for who made the recording and the licence. */
function credit(e) {
  const r = RECORDINGS[e.id];
  const p = el('p', 'tune-credit muted');
  if (!r) return p;
  p.append('Recording: ', link(r.source, r.by), ', ', r.link ? link(r.link, r.licence) : r.licence, '. Cut to 30 seconds.');
  return p;
}

// The player already on screen for this tune, so the clip carries on when more is shown
const kept = e => document.querySelector(`#question .tune-player[data-tune="${e.id}"]`);

function note(e) {
  const p = el('p', 'tune-note');
  p.append(el('span', 'tune-note-label muted', 'Where you may have heard it'), el('span', '', `${e.note}.`));
  return p;
}

const composerLine = e => el('p', 'tune-by', `By ${e.composer}`);

startRounds({
  title: 'Name the Tune',
  intro: 'Play each clip, then name the piece, with one guess. If you’re stuck, see who wrote it for half a point. There are ten in a round.',
  back: '../../?c=music', backLabel: 'Music quizzes',
  featureTitle: 'Overture and Beginners',
  credit: 'Recordings from <a href="https://commons.wikimedia.org/" target="_blank" rel="noopener">Wikimedia Commons</a>, each in the public domain or shared under a Creative Commons licence. Who made each one is shown with its answer.',
  game: 'round-10', gameName: 'Name the Tune', round: 10,
  entries: TUNES,
  word: 'tune', words: 'tunes',
  results: createResults('quiz:tunes:results'),
  wiki: e => e.wiki,
  stages: 2,
  worth: stage => (stage ? 0.5 : 1),
  heading: stage => (stage ? 'Name the tune' : 'Name the tune from this clip'),
  question(box, e, stage) {
    box.replaceChildren((stage && kept(e)) || player(e), ...(stage ? [composerLine(e)] : []));
  },
  more: stage => (stage ? null : 'Show who wrote it for ½ point'),
  ask(e, typed) {
    const [vague, question] = e.vague || [];
    return vague?.some(v => simplify(v) === simplify(typed)) ? question : '';
  },
  close: true,
  skip: true,
  answer(box, e) {
    box.replaceChildren(composerLine(e), el('p', 'tune-what', e.what), note(e), kept(e) || player(e, true), credit(e));
  },
  preload(e) {
    const audio = new Audio();
    audio.preload = 'auto';
    audio.src = src(e);
  },
});
