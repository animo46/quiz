// Overland: get from one country to another by naming the countries on the way, each bordering the last. The route
// fills in on the map as it goes. Any route counts, and the aim is the shortest. Routes are picked at random.

import { MAPS, journeys, shortest } from './routes.js';
import { WORLD } from '../map/data.js';
import { MATCH, matchAnswer, acceptedForms, isExact, maybeUnfinished, PAUSE_MS, rivalForms } from '../../js/shared/text.js';
import { createResults } from '../../js/shared/results.js';
import { registerServiceWorker } from '../../js/shared/pwa.js';
import { addShare, quizLink } from '../../js/shared/share.js';
import { addAdvert } from '../../js/shared/advert.js';
import { trackVisit, trackStart } from '../../js/shared/telemetry.js';
import { icon } from '../../js/shared/icons.js';
import { modePicker, labelPlay, rememberedMode, rememberMode } from '../../js/shared/mode-picker.js';
import { applyTheme } from '../../js/shared/theme.js';
import { addTopBar } from '../../js/shared/account.js';
import { fitAboveKeyboard, focusWithKeyboard, reopenOnTap, watchViewport, holdPageStill } from '../../js/shared/keyboard.js';
import { offerHomeScreen } from '../../js/shared/home-screen.js';
import { buzz } from '../../js/shared/settings.js';

const $ = id => document.getElementById(id);
const el = (tag, className, text) => Object.assign(document.createElement(tag), { className: className || '', textContent: text ?? '' });
const svgEl = (tag, attrs) => {
  const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
  return node;
};
const TOUCH = matchMedia('(pointer: coarse)').matches;

const results = createResults('quiz:overland:results');

let map = null;      // the map being played (routes.js)
let MAP = null;      // its shapes (quizzes/map/maps/)
let from = '', to = ''; // where the route starts and finishes
let least = 0;       // the fewest countries between them
let route = [];      // the countries named so far
let startedAt = 0;
let over = false;

const nameOf = code => map.countries.get(code).name;
const THE = new Set(['nl', 'gb', 'cd', 'cg', 'cf', 'gm', 'km', 'sc', 'ae', 'ph', 'mv']);
const inSentence = code => (THE.has(code) ? `the ${nameOf(code)}` : nameOf(code));
const capitalised = s => s.charAt(0).toUpperCase() + s.slice(1);
const here = () => route.at(-1) || from;
const countries = n => `${n} ${n === 1 ? 'country' : 'countries'}`;

/* ---------- Screens and history (as in the other quizzes) ---------- */

let current = 'setup';
let pushed = false;
let pendingScreen = null;

function show(screen) {
  current = screen;
  document.body.dataset.screen = screen;
  // The one map moves to the results screen, with the finished route on it
  if (screen === 'results') $('results-map').append($('map-wrap'));
  else if ($('map-wrap').parentNode !== $('quiz')) $('quiz').insertBefore($('map-wrap'), $('chips'));
  for (const id of ['setup', 'quiz', 'results']) $(id).hidden = id !== screen;
  if (screen === 'setup') renderSetup();
  window.scrollTo(0, 0);
  if (screen === 'quiz') fit();
}
function enterQuiz() {
  if (!pushed) { history.pushState({ quiz: true }, ''); pushed = true; }
  show('quiz');
}
function leaveTo(screen) {
  if (pushed) { pushed = false; pendingScreen = screen; history.back(); }
  else show(screen);
}
window.addEventListener('popstate', () => {
  if (pendingScreen) { const s = pendingScreen; pendingScreen = null; show(s); return; }
  if (!pushed) return;
  if (current === 'quiz') { history.pushState({ quiz: true }, ''); openDialog('quit'); return; }
  pushed = false;
  show('setup');
});

/* ---------- Setup ---------- */

// Each route is saved as 1 out of 1 if it was the shortest and 0 out of 1 if not, so the totals count them
const shortestText = record => (record?.plays ? `${record.sum.found} of ${record.sum.total} shortest` : '');

// One map out of three, chosen above Play as a quiz's difficulty is (js/shared/mode-picker.js), and kept for next time
const MODES = MAPS.map(m => ({ id: m.id, title: m.title, detail: `Routes between its ${m.countries.size} countries`, map: m }));
const MAP_KEY = 'quiz:overland:map';
let chosen = rememberedMode(MAP_KEY, MODES);

function playButton() {
  const btn = el('button', 'mode mode-main');
  btn.type = 'button';
  const text = el('span', 'game-text');
  text.append(el('span', 'game-title', 'Play'));
  const best = shortestText(results.getRecord(chosen.id));
  if (best) text.append(el('span', 'game-best', best));
  btn.append(text, icon('arrow', 'arrow'));
  btn.onclick = () => start(chosen.map);
  return btn;
}

// The picker is left alone when the map changes, so it keeps its focus
function renderSetup() {
  $('feature-modes').replaceChildren(modePicker({
    label: 'Map', modes: MODES, chosen,
    onChoose: m => { chosen = m; rememberMode(MAP_KEY, m); $('feature-modes').querySelector('.mode').replaceWith(playButton()); },
  }), playButton());
  labelPlay($('feature-modes'));
}

/* ---------- The map ---------- */

const RAD = Math.PI / 180;
/** Lambert azimuthal equal-area, as the region maps are drawn (tools/mapkit.mjs). */
function project([lat, lon]) {
  const { centre: [lon0, lat0], scale, minX, minY } = MAP.projection;
  const l = (((lon - lon0 + 540) % 360) - 180) * RAD, p = lat * RAD;
  const s0 = Math.sin(lat0 * RAD), c0 = Math.cos(lat0 * RAD);
  const k = Math.sqrt(2 / (1 + s0 * Math.sin(p) + c0 * Math.cos(p) * Math.cos(l)));
  return [(k * Math.cos(p) * Math.sin(l) - minX) * scale, (-k * (c0 * Math.sin(p) - s0 * Math.cos(p) * Math.cos(l)) - minY) * scale];
}

const shapes = new Map(); // code → its path
let frame = [];           // the countries the view has to take in

function drawMap() {
  $('land-other').setAttribute('d', MAP.other);
  shapes.clear();
  for (const [code, d] of Object.entries(MAP.areas)) shapes.set(code, svgEl('path', { class: 'country', d }));
  $('shapes').replaceChildren(...shapes.values());
}

function paintMap() {
  const on = new Map([[from, 'is-end'], [to, 'is-end'], ...route.map(c => [c, 'is-route'])]);
  for (const [code, path] of shapes) path.setAttribute('class', `country ${on.get(code) || ''}${!over && code === here() ? ' is-here' : ''}`);
  // Last in the drawing, so its thicker outline is on top
  if (!over) $('shapes').append(shapes.get(here()));
  placeView();
}

// The view: the two ends and everything on the way, with a margin. A dot marks any of them too small to see.
function placeView() {
  const box = $('map').getBoundingClientRect();
  if (!MAP || !from || !box.width) return;
  const points = [...new Set([...frame, ...route])].map(c => project(map.countries.get(c).at));
  const xs = points.map(p => p[0]), ys = points.map(p => p[1]);
  const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
  const margin = 0.16 * Math.max(x1 - x0, y1 - y0) + 25;
  let w = x1 - x0 + 2 * margin, h = y1 - y0 + 2 * margin;
  // Widened to the shape of the space it's in
  if (w / h < box.width / box.height) w = h * box.width / box.height; else h = w * box.height / box.width;
  const x = (x0 + x1 - w) / 2, y = (y0 + y1 - h) / 2;
  $('map').setAttribute('viewBox', `${x} ${y} ${w} ${h}`);
  const unit = w / box.width; // map units to a pixel
  $('dots').replaceChildren(...[from, ...route, to].filter(code => {
    const b = shapes.get(code).getBBox();
    return Math.max(b.width, b.height) / unit < 14;
  }).map(code => {
    const [cx, cy] = project(map.countries.get(code).at);
    return svgEl('circle', { class: route.includes(code) ? 'dot is-route' : 'dot is-end', cx, cy, r: 6 * unit });
  }));
}
new ResizeObserver(placeView).observe($('map-wrap'));

/* ---------- Playing ---------- */

let starting = false;
async function start(m) {
  if (starting) return;
  starting = true;
  $('load-error').hidden = true;
  try {
    ({ MAP } = await import(`../map/maps/${m.map}.js`));
  } catch (err) {
    console.warn('The map failed to load', err);
    $('load-error').hidden = false;
    if (current !== 'setup') show('setup');
    return;
  } finally { starting = false; }
  map = m;
  const all = journeys(m);
  let pick;
  do pick = all[Math.floor(Math.random() * all.length)]; while (pick[0] === from && pick[1] === to);
  begin(pick);
}

function begin([a, b]) {
  [from, to] = [a, b];
  const way = shortest(map, from, to);
  least = way.length - 2;
  frame = way;
  route = [];
  over = false;
  startedAt = performance.now();
  trackStart(map.id);
  $('journey').textContent = `${nameOf(from)} to ${nameOf(to)}`;
  $('least').textContent = `Shortest: ${least}`;
  $('answer').value = '';
  drawMap();
  enterQuiz();
  render();
  if (!TOUCH) $('answer').focus();
}

function chip(code, className) {
  return el('li', `chip ${className}`, code ? nameOf(code) : '?');
}

function say(text, bad = false) {
  $('ask').textContent = text || `What borders ${inSentence(here())}?`;
  $('ask').classList.toggle('is-wrong', bad);
  if (!bad) return;
  buzz([20, 40, 20]);
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    $('answer').animate([{ transform: 'translateX(0)' }, { transform: 'translateX(-7px)' }, { transform: 'translateX(7px)' }, { transform: 'translateX(0)' }], { duration: 220 });
  }
}

function render() {
  $('chips').replaceChildren(chip(from, 'is-end'), ...route.map(c => chip(c, 'is-route')), ...(over ? [] : [chip('', 'is-next')]), chip(to, 'is-end'));
  $('chips').scrollTop = $('chips').scrollHeight;
  $('undo').disabled = !route.length;
  say('');
  paintMap();
}

// Any country in the world is recognised, so a wrong turn can be told from a spelling mistake
const everywhere = WORLD.countries.map(c => ({ code: c.code, name: c.name, forms: c.forms, accepted: acceptedForms(c.forms) }));
const exactly = typed => everywhere.find(c => isExact(c.accepted, typed));
const nearly = typed => everywhere.find(c => matchAnswer(c.forms, typed, rivalForms(everywhere, c)) === MATCH.CLOSE);

const canGo = code => code !== from && code !== to && !route.includes(code) && Boolean(map.next.get(here())?.has(code));

function go({ code, name }) {
  if (code === from || route.includes(code)) { say(`${name} is already on your route.`, true); return; }
  if (!map.next.has(code)) { say(`${name} isn’t part of this map.`, true); return; }
  if (!canGo(code)) { say(`${capitalised(inSentence(code))} doesn’t border ${inSentence(here())}.`, true); return; }
  route.push(code);
  $('answer').value = '';
  buzz(25);
  $('feedback').textContent = `Correct: ${name}`;
  if (!map.next.get(code).has(to)) { render(); return; }
  // Next door to where they're going: that's the route done
  over = true;
  render();
  $('ask').textContent = `You’ve reached ${inSentence(to)}.`;
  setTimeout(finish, 900);
}

// A right answer goes in as soon as it's typed. One that isn't next door waits for Enter, as does a name that a
// longer one starts with (Niger and Nigeria), for a moment.
let pauseTimer = 0;
$('answer').addEventListener('input', () => {
  clearTimeout(pauseTimer);
  if (over) return;
  if ($('ask').classList.contains('is-wrong')) say('');
  const { value } = $('answer');
  const found = exactly(value);
  if (!found || !canGo(found.code)) return;
  const typed = value.trim().toLowerCase();
  const longer = maybeUnfinished(found.accepted, value, found.name)
    || everywhere.some(c => c !== found && c.forms.some(f => f.toLowerCase().startsWith(typed)));
  if (!longer) { go(found); return; }
  pauseTimer = setTimeout(() => { if (current === 'quiz' && !over && !dialog.open && $('answer').value === value) go(found); }, PAUSE_MS);
});
$('form').addEventListener('submit', e => {
  e.preventDefault();
  clearTimeout(pauseTimer);
  const { value } = $('answer');
  if (over || !value.trim()) return;
  const found = exactly(value) || nearly(value);
  if (found) go(found); else say('Not quite. Keep trying or go back.', true);
});

$('undo').onclick = () => {
  if (over || !route.length) return;
  route.pop();
  $('answer').value = '';
  render();
};
for (const id of ['undo', 'enter', 'giveup']) $(id).addEventListener('mousedown', e => e.preventDefault()); // keep the keyboard open

const fit = () => fitAboveKeyboard($('quiz'));
watchViewport(fit);
holdPageStill($('quiz'), { scrollers: '.chips', active: () => current === 'quiz' });
reopenOnTap($('answer'));

/* ---------- Leaving ---------- */

const dialog = $('quit-dialog');
const DIALOGS = {
  quit: { title: 'Quit this route?', text: 'It won’t be saved.', confirm: 'Quit' },
  giveup: { title: 'Give up?', text: 'You’ll see the shortest way.', confirm: 'Give up' },
};
let dialogMode = 'quit';
function openDialog(mode) {
  if (dialog.open) return;
  dialogMode = mode;
  $('dialog-title').textContent = DIALOGS[mode].title;
  $('dialog-text').textContent = DIALOGS[mode].text;
  $('dialog-confirm').textContent = DIALOGS[mode].confirm;
  dialog.showModal();
}
$('giveup').onclick = () => { if (!over) openDialog('giveup'); };
dialog.addEventListener('close', () => {
  const confirmed = dialog.returnValue === 'confirm';
  dialog.returnValue = '';
  if (!confirmed) { if (current === 'quiz') focusWithKeyboard($('answer')); return; }
  if (dialogMode === 'giveup') { over = true; finish(true); }
  else leaveTo('setup');
});
document.addEventListener('keydown', e => {
  if (e.key !== 'Escape' || current !== 'quiz' || dialog.open || over) return;
  e.preventDefault();
  openDialog('giveup');
});

/* ---------- Results ---------- */

const list = codes => {
  const names = codes.map(inSentence);
  return names.length < 2 ? names.join('') : `${names.slice(0, -1).join(', ')} and ${names.at(-1)}`;
};

function finish(gaveUp = false) {
  if (current !== 'quiz') return;
  document.activeElement?.blur();
  const steps = route.length;
  const isShortest = !gaveUp && steps === least;
  const best = isShortest ? null : shortest(map, from, to).slice(1, -1);
  if (gaveUp) route = best; // the map shows the way
  show('results');
  $('results-title').textContent = gaveUp ? 'The shortest way' : 'You made it';
  $('game-name').textContent = $('journey').textContent;
  $('steps').textContent = gaveUp ? '–' : steps;
  $('steps-least').textContent = least;
  $('note').textContent = isShortest ? 'That’s the shortest way there.'
    : gaveUp ? `Through ${list(best)}.`
    : `The shortest way is through ${list(best)}.`;
  $('note').className = isShortest ? 'record is-best' : 'record';
  paintMap();
  const { record, saved } = results.saveResult(map.id, { found: isShortest ? 1 : 0, total: 1, wrong: 0, ms: performance.now() - startedAt, gaveUp });
  offerHomeScreen();
  $('total').textContent = saved ? `${map.title} so far: ${countRoutes(record.sum.total)}, ${record.sum.found} of them the shortest.` : 'Results can’t be saved in this browser (it may be in private mode).';
  share.refresh();
}
const countRoutes = n => `${n} ${n === 1 ? 'route' : 'routes'}`;

$('again').onclick = () => start(map);
if ($('choose')) $('choose').onclick = () => leaveTo('setup'); // a quiz in a category has More <category> instead

renderSetup();
applyTheme('overland');
addTopBar();
addAdvert();
const share = addShare({
  text: () => {
    const steps = $('steps').textContent;
    return ['Triv-ia: Overland', $('game-name').textContent,
      steps === '–' ? 'I couldn’t get there' : steps === $('steps-least').textContent ? `I got there in ${countries(Number(steps))}, the shortest way` : `I got there in ${countries(Number(steps))}. The shortest is ${$('steps-least').textContent}`,
      'Can you beat me?', quizLink()].join('\n');
  },
});
registerServiceWorker();
trackVisit();
