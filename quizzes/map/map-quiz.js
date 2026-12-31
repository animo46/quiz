// World Geography: find each place on the map and name it. Countries, capitals, states and counties,
// rivers, mountain ranges, lakes and World Heritage sites, for each region (see games.js).
//
// The page opens on a card for each section (Countries and Capitals, Mountain Ranges…); a section's own list of games
// is the same page at ?s=<id>, and each game has a page of its own at ?g=<id>, with Play.
//
// Tap a place (a country, a river, a lake…) or its dot to select it; the answer box underneath is for
// that place. A right answer is accepted as soon as it's typed (Enter also accepts a near miss), the
// place turns green and the quiz moves on to the nearest place still to answer, keeping the keyboard open.
// A tap on the map picks any other place instead. Previous/next buttons, swipes on the answer bar and the arrow keys move between places. The map pans with one finger, zooms with two, the mouse wheel
// or the + − buttons.
//
// Country Outlines shows one outline at a time instead of the map, as the flag quiz does: it starts on the first
// one, and moves on to the next in its shuffled order.
//
// Famous Battles (quizzes/battles/) is this same page with games of its own: dots, each with a clue under the map. So is
// Bones of the Body (quizzes/bones/), on drawings of the skeleton instead of maps.
//
// At the end, the same map moves to the results screen, with the places you missed in red and named.

import { REGIONS, WORLD } from './data.js';
import { WIKI } from './topics/wiki.js';
import { wikiUrl as wikiUrlOf } from '../../js/shared/wiki.js';
import { countItButton } from '../../js/shared/count-it.js';
import { showComparison } from '../../js/shared/compare.js';
import { createCarryOn, progressText, fillDialog, LEAVE } from '../../js/shared/carry-on.js';
import { placeUrl } from '../../js/shared/place-titles.js';
import { MATCH, matchAnswer, acceptedForms, isExact, maybeUnfinished, PAUSE_MS, rivalForms } from '../../js/shared/text.js';
import { formatDuration } from '../../js/shared/time.js';
import { registerServiceWorker } from '../../js/shared/pwa.js';
import { addShare } from '../../js/shared/share.js';
import { addAdvert } from '../../js/shared/advert.js';
import { trackVisit, trackStart } from '../../js/shared/telemetry.js';
import { icon } from '../../js/shared/icons.js';
import { modePicker, labelPlay } from '../../js/shared/mode-picker.js';
import { addTopBar } from '../../js/shared/account.js';
import { applyTheme, pageQuizId, shade, themeFor } from '../../js/shared/theme.js';
import { describePage } from '../../js/shared/describe.js';
import { createResults } from '../../js/shared/results.js';
import { fitAboveKeyboard, focusWithKeyboard, reopenOnTap, watchViewport, holdPageStill } from '../../js/shared/keyboard.js';
import { buzz } from '../../js/shared/settings.js';
import { offerHomeScreen } from '../../js/shared/home-screen.js';

// Whose page this is, 'map', 'battles' or 'bones', and its games (openMapQuiz, at the end). Its app.js hands them over,
// rather than this file waiting for them to load, so that the page is complete when it first appears.
const PAGE = pageQuizId();
let GAMES, SECTIONS;

const $ = id => document.getElementById(id);
const el = (tag, className, text) => Object.assign(document.createElement(tag), { className, textContent: text ?? '' });
const SVG = 'http://www.w3.org/2000/svg';
const svgEl = (tag, attrs) => {
  const node = document.createElementNS(SVG, tag);
  for (const [k, v] of Object.entries(attrs || {})) node.setAttribute(k, v);
  return node;
};

const { getRecord, saveResult } = createResults(`quiz:${PAGE}:results`);

/* ---------- Map files, loaded on first use ---------- */

const mapFiles = new Map(); // file name → promise of its MAP or FEATURES
const loadFile = (name, key, folder = 'map') => {
  if (!mapFiles.has(name)) {
    const file = import(`../${folder}/maps/${name}.js`).then(m => m[key]);
    file.catch(() => mapFiles.delete(name)); // so another tap tries again
    mapFiles.set(name, file);
  }
  return mapFiles.get(name);
};
const regionOf = g => [WORLD, ...REGIONS].find(r => r.id === g.region);

let game = null;

/* ---------- Screens and history (as in the other quizzes) ---------- */

let current = 'setup';
let pushed = false;
let pendingScreen = null;

function show(screen) {
  current = screen;
  document.body.dataset.screen = screen;
  placeMap(screen);
  for (const id of ['setup', 'quiz', 'results']) $(id).hidden = id !== screen;
  if (screen === 'setup') renderSetup();
  window.scrollTo(0, 0);
  if (screen === 'quiz') fitToVisibleArea();
}

// The one map moves between the quiz and the results screen, where it shows what you missed.
function placeMap(screen) {
  const mapWrap = $('map-wrap');
  if (screen === 'results') $('results-map').prepend(mapWrap);
  else if (mapWrap.parentNode !== $('quiz')) $('quiz').insertBefore(mapWrap, $('clue') || $('ask-bar'));
  mapWrap.classList.toggle('is-results', screen === 'results');
  const outline = screen === 'quiz' && Boolean(game?.outline);
  mapWrap.classList.toggle('is-outline', outline);
  $('outline').toggleAttribute('hidden', !outline);
  $('results-map').hidden = screen !== 'results';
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
  if (current === 'quiz') { history.pushState({ quiz: true }, ''); openDialog(kept() ? 'leave' : 'quit'); return; }
  pushed = false;
  show('setup');
});

/* ---------- Setup ---------- */

function bestText(record) {
  if (!record || !record.best) return '';
  const { found, total, ms } = record.best;
  return found === total ? `Best ${formatDuration(ms)}` : `Best ${found}/${total} · ${formatDuration(ms)}`;
}

// The setup screen, laid out as the History category is: the list of sections (World Geography), a section's list of
// games at ?s=<id>, and a game's own page at ?g=<id>, with Play and its learning page. Famous Battles and Bones of the
// Body have a single section, so they open on its list of games.
let section;
let chosenGame = null; // the game whose page this is (?g=)
const nameOf = g => g.name || g.title;

// Which side of the section's switch is chosen (Countries, Capitals or Outlines), remembered for next time
const subjectKey = () => `quiz:${PAGE}:subject:${section.id}`;
let subject = null;
function chooseSection() {
  const params = new URLSearchParams(location.search);
  chosenGame = GAMES.find(g => g.id === params.get('g')) || null;
  const id = chosenGame ? chosenGame.section : params.get('s');
  section = SECTIONS.length === 1 ? SECTIONS[0] : SECTIONS.find(s => s.id === id);
  if (!section?.subjects) return;
  if (chosenGame) { subject = section.subjects.find(s => s.id === chosenGame.subject); return; }
  let last = null;
  try { last = localStorage.getItem(subjectKey()); } catch { /* private mode: not remembered */ }
  const asked = params.get('t'); // from the search: ?s=water&t=lakes
  subject = section.subjects.find(s => s.id === asked) || section.subjects.find(s => s.id === last) || section.subjects[0];
}

function card(href, title, index) {
  const a = Object.assign(el('a', 'card'), { href });
  a.style.setProperty('--edge', shade(themeFor(PAGE).colour, index));
  a.append(el('span', 'card-title', title), icon('arrow', 'card-arrow'));
  const li = el('li');
  li.append(a);
  return li;
}

// "Name the Country", "Name the Ocean or Sea": the heading over Play
const LITTLE = new Set(['or', 'and', 'of', 'the']);
const titleCase = s => s.split(' ').map(w => (LITTLE.has(w) ? w : w.charAt(0).toUpperCase() + w.slice(1))).join(' ');
const HEADING_NOUN = { 'country outline': 'country', 'World Heritage site': 'site' };
const headingOf = g => `Name the ${titleCase(HEADING_NOUN[g.noun] || g.noun)}`;

// The page's title, back arrow and colour, for a game, a section or the list of them
function setUpPage() {
  const several = SECTIONS.length > 1;
  const h1 = document.querySelector('#setup h1');
  const back = document.querySelector('#setup .icon-btn');
  $('feature').hidden = !chosenGame;
  $('intro').hidden = !chosenGame && !(several && section);
  if ($('sections')) $('sections').hidden = Boolean(section);
  if (several && !section) { $('sections').replaceChildren(...SECTIONS.map((s, i) => card(`?s=${s.id}`, s.title, i))); return; }
  if (several) document.documentElement.style.setProperty('--strip', shade(themeFor(PAGE).colour, SECTIONS.indexOf(section)));
  if (chosenGame) {
    describePage(nameOf(chosenGame), `Can you name all ${chosenGame.items.length} ${chosenGame.nouns}? A timed quiz on the map.`);
    h1.dataset.share = h1.textContent; // the results add the game: "World Geography · Countries of Europe"
    h1.textContent = section.byRegion ? regionOf(chosenGame).title : chosenGame.title;
    h1.classList.add('section-title');
    back.href = several ? `?s=${section.id}` : './';
    back.setAttribute('aria-label', several ? section.title : SECTIONS[0].title);
    $('learn').hidden = !chosenGame.learn;
    if (chosenGame.learn) {
      $('learn').href = chosenGame.learn;
      $('learn').textContent = section.byRegion ? 'Learn the countries' : `Learn the ${chosenGame.nouns.replace('World Heritage', 'heritage')}`;
    }
    return;
  }
  if (!several) return;
  const lists = GAMES.filter(g => g.section === section.id).map(g => g.title);
  describePage(section.title, `${section.title} quizzes on a map: ${lists.slice(0, 3).join(', ')} and ${lists.length - 3} more.`);
  h1.dataset.share = h1.textContent; // the share text says "World Geography · Countries and Capitals"
  h1.textContent = section.title;
  h1.classList.add('section-title');
  back.href = './';
  back.setAttribute('aria-label', 'World Geography');
}

function gameButton(g, className, label, detail) {
  const btn = el('button', className);
  btn.type = 'button';
  const text = el('span', 'game-text');
  text.append(el('span', 'game-title', label));
  if (detail) text.append(el('span', 'game-detail', detail));
  const best = bestText(getRecord(g.id));
  if (best) text.append(el('span', 'game-best', best));
  btn.append(text, icon('arrow', 'arrow'));
  btn.onclick = () => startGame(g);
  return btn;
}

// Play, or for a game that's been started, "Carry on" where it was with "Start again" under it.
function modeButtons(g) {
  const saved = savedGame(g);
  if (!saved) return [gameButton(g, 'mode mode-main', 'Play')];
  const carry = gameButton(g, 'mode mode-main', 'Carry on', progressText(saved));
  carry.onclick = () => startGame(g, savedGame(g));
  const again = gameButton(g, 'mode', 'Start again');
  again.querySelector('.game-best')?.remove(); // on the button above
  return [carry, again];
}

// A list of games, as cards, under a small label when the section is in parts
function gameList(games, title, from) {
  const box = el('section', 'game-group');
  const list = el('ul', 'cards');
  list.append(...games.map((g, i) => card(`?g=${g.id}`, g.title, from + i)));
  if (title) box.append(el('h2', 'game-group-title', title));
  box.append(list);
  return box;
}

// A region's games in a byRegion section (Countries, Capitals and Outlines of Europe), as the modes of its page
const regionModes = g => section.subjects
  .map(sub => ({ id: sub.id, title: sub.title, detail: sub.intro, game: GAMES.find(x => x.section === section.id && x.region === g.region && x.subject === sub.id) }))
  .filter(m => m.game);

// The game's heading, count and Play, which change with the subject in a byRegion section
function showGame(g) {
  $('feature-title').textContent = headingOf(g);
  $('feature-count').textContent = `${g.items.length} ${g.nouns}`;
  $('feature-modes').querySelectorAll('.mode').forEach(btn => btn.remove());
  $('feature-modes').append(...modeButtons(g));
  labelPlay($('feature-modes'));
}

function renderSetup() {
  $('tabs').hidden = !subject || Boolean(chosenGame) || Boolean(section?.byRegion);
  if (chosenGame) {
    const intro = section.byRegion ? '' : (subject || section).intro;
    $('intro').textContent = `${intro ? `${intro} ` : ''}The timer runs until you get them all or you give up.`;
    const modes = section.byRegion ? regionModes(chosenGame) : [];
    $('feature-modes').replaceChildren(...(modes.length > 1 ? [modePicker({
      label: 'What to name', modes, chosen: modes.find(m => m.game === chosenGame),
      onChoose: m => {
        chosenGame = m.game;
        subject = section.subjects.find(sub => sub.id === m.id);
        try { localStorage.setItem(subjectKey(), m.id); } catch { /* private mode: not remembered */ }
        history.replaceState(history.state, '', `?g=${m.game.id}`);
        describePage(nameOf(m.game), `Can you name all ${m.game.items.length} ${m.game.nouns}? A timed quiz on the map.`);
        showGame(m.game);
      },
    })] : []));
    showGame(chosenGame);
    $('games').replaceChildren();
    return;
  }
  if (!section) return;
  if (section.byRegion) {
    // One card per region, opening on the subject last chosen
    const regions = [...new Set(GAMES.filter(g => g.section === section.id).map(g => g.region))];
    const list = el('ul', 'cards');
    list.append(...regions.map((r, i) => {
      const games = GAMES.filter(g => g.section === section.id && g.region === r);
      const g = games.find(x => x.subject === subject?.id) || games[0];
      return card(`?g=${g.id}`, regionOf(g).title, i);
    }));
    const box = el('section', 'game-group');
    box.append(list);
    $('intro').hidden = true; // as on a category's list
    $('games').replaceChildren(box);
    return;
  }
  let games = GAMES.filter(g => g.section === section.id);
  if (subject) {
    $('tabs').replaceChildren(...section.subjects.map(s => {
      const btn = el('button', 'tab', s.title);
      btn.type = 'button';
      btn.id = `tab-${s.id}`;
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', String(s === subject));
      btn.setAttribute('aria-controls', 'games');
      btn.tabIndex = s === subject ? 0 : -1;
      btn.onclick = () => chooseSubject(s);
      return btn;
    }));
    $('games').setAttribute('role', 'tabpanel');
    $('games').setAttribute('aria-labelledby', `tab-${subject.id}`);
    games = games.filter(g => g.subject === subject.id);
  }
  // One line on how to play, above the switch; the rest is on each game's page
  const intro = (subject || section).intro;
  if (intro) $('intro').textContent = intro;
  let from = 0;
  $('games').replaceChildren(...(section.parts
    ? section.parts.map(part => {
      const inPart = games.filter(g => g.part === part.id);
      from += inPart.length;
      return gameList(inPart, part.title, from - inPart.length);
    })
    : [gameList(games, '', 0)]));
}

function chooseSubject(s) {
  subject = s;
  try { localStorage.setItem(subjectKey(), s.id); } catch { /* private mode: not remembered */ }
  renderSetup();
  $(`tab-${s.id}`).focus({ preventScroll: true });
}

// Arrow keys move along the switch, as in other tab bars.
$('tabs').addEventListener('keydown', e => {
  const { subjects } = section;
  const i = subjects.indexOf(subject);
  const to = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: subjects.length - 1 }[e.key];
  if (to === undefined) return;
  e.preventDefault();
  chooseSubject(subjects[(to + subjects.length) % subjects.length]);
});

/* Unfinished games (js/shared/carry-on.js) */

const carryOn = createCarryOn(PAGE);

// The game as it was left, or null. Not if its places have changed since.
function savedGame(g) {
  const saved = carryOn.get(g.id);
  return saved?.total === g.items.length && saved.state.right.every(code => g.items.some(item => item.code === code)) ? saved : null;
}

// Kept after every answer, and as the player leaves the page (for the clock). Not practice rounds.
function saveProgress() {
  if (current !== 'quiz' || !game || game.practice) return;
  const right = [...status].filter(([, s]) => s === 'right').map(([code]) => code);
  if (!right.length) return;
  carryOn.save(game.id, {
    ms: elapsed(), done: right.length, total: status.size, state: { right, tried: [...tried], said: [...said] },
  });
}

// True once this game is being kept (not before the first answer, or if the browser won't store it)
const kept = () => !game.practice && Boolean(carryOn.get(game.id));

/* ---------- Map drawing ---------- */

const svg = $('map');
const wrap = $('map-wrap');
let MAP = null;          // the loaded map file
let OUTLINES = null;     // each country's outline on its own, for Country Outlines
let FEATURES = null;     // the region's rivers, lakes and ranges, for those games
let order = [];          // codes in the order "next" visits them
let byCode = new Map();  // code → { item, shape, hit, dot, x, y, callout }

const RAD = Math.PI / 180;
/** Same projections as tools/mapkit.mjs, to place capitals and heritage sites. */
function project([lat, lon]) {
  const { type, centre: [lon0, lat0], scale, minX, minY } = MAP.projection;
  if (type === 'equal-earth') {
    // Equal Earth, for the world map
    const t = Math.asin((Math.sqrt(3) / 2) * Math.sin(lat * RAD));
    const t2 = t * t, t6 = t2 * t2 * t2;
    const x = (2 * Math.sqrt(3) * lon * RAD * Math.cos(t)) / (3 * (9 * 0.003796 * t6 * t2 + 7 * 0.000893 * t6 + 3 * -0.081106 * t2 + 1.340264));
    const y = -t * (1.340264 + -0.081106 * t2 + t6 * (0.000893 + 0.003796 * t2));
    return [(x - minX) * scale, (y - minY) * scale];
  }
  let d = lon - lon0;
  if (d > 180) d -= 360; else if (d < -180) d += 360;
  const l = d * RAD;
  const p = lat * RAD;
  const s0 = Math.sin(lat0 * RAD), c0 = Math.cos(lat0 * RAD);
  const k = Math.sqrt(2 / (1 + s0 * Math.sin(p) + c0 * Math.cos(p) * Math.cos(l)));
  const x = k * Math.cos(p) * Math.sin(l);
  const y = -k * (c0 * Math.sin(p) - s0 * Math.cos(p) * Math.cos(l));
  return [(x - minX) * scale, (y - minY) * scale];
}

// "Next" visits the places in a random order, shuffled afresh for every game (Fisher–Yates).
function shuffledOrder(codes) {
  const out = [...codes];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

const LAYER_CLASS = { country: 'country', lakes: 'lake', ranges: 'range', rivers: 'river', seas: 'sea-zone' };

// A shape: one path, or a group of paths for a lake or range made of several pieces.
function areaShape(className, d, code) {
  const attrs = code ? { class: className, 'data-code': code } : { class: className };
  if (!Array.isArray(d)) return svgEl('path', { ...attrs, d });
  const group = svgEl('g', attrs);
  group.append(...d.map(piece => svgEl('path', { d: piece })));
  return group;
}

function drawMap(g) {
  $('sea').setAttribute('x', -MAP.width);
  $('sea').setAttribute('y', -MAP.height);
  $('sea').setAttribute('width', MAP.width * 3);
  $('sea').setAttribute('height', MAP.height * 3);
  $('land-other').setAttribute('d', MAP.other);
  // Insets (Alaska, Hawaii): a box of sea over whatever is underneath
  $('insets').replaceChildren(...(MAP.insets || []).map(([x, y, width, height]) => svgEl('rect', { class: 'inset', x, y, width, height })));
  const quizAreas = g.layer === 'country';
  // In the other games the countries are just the background; so are, in a practice round, the countries
  // (or states) that aren't being practised.
  const inPlay = new Set(g.items.map(item => item.code));
  const background = quizAreas ? Object.entries(MAP.areas).filter(([code]) => !inPlay.has(code)) : Object.entries(MAP.areas);
  // A UK nation's game greys out the other nations, like any other land outside the quiz
  const ownPlaces = new Set((g.full || g).items.map(item => item.code));
  $('base').replaceChildren(...background.map(([code, d]) =>
    svgEl('path', { class: g.frame && quizAreas && !ownPlaces.has(code) ? 'land-other' : 'land', d })));
  // Rivers are easier to follow with the lakes they run through.
  const context = g.layer === 'rivers' ? Object.values(FEATURES.lakes).map(({ d }) => areaShape('lake is-context', d)) : [];

  byCode = new Map();
  const shapes = [], dots = [], callouts = [];
  for (const item of g.items) {
    const code = item.code;
    let shape = null, hit = null, dot = null, x, y;
    if (g.kind !== 'point') {
      const source = quizAreas ? MAP.areas[code] : FEATURES[g.layer][code]?.d;
      if (!source) throw new Error(`No outline for ${code} in ${g.map}`);
      shape = areaShape(LAYER_CLASS[g.layer], source, code);
      if (g.kind === 'line') {
        // A wide, invisible line on top of the river, so it's easy to tap
        hit = svgEl('path', { class: 'river-hit', d: source, 'data-code': code });
      }
    }
    if (item.at) [x, y] = project(item.at);
    else [x, y] = quizAreas ? MAP.labels[code] : FEATURES[g.layer][code].at;
    // A dot on a capital or a heritage site is solid; one that's only there to make a shape easier to
    // tap (states, lakes, ranges) is a ring, so the shape shows through it.
    if (g.kind !== 'line' && !g.noDots) dot = svgEl('circle', { class: item.at ? 'dot' : 'dot target', 'data-code': code });
    let callout = null;
    if (item.callout) {
      const line = svgEl('line', { class: 'callout' });
      callouts.push(line);
      callout = { line, dir: item.callout };
    }
    if (shape) shapes.push(shape);
    if (hit) shapes.push(hit);
    if (dot) dots.push(dot);
    byCode.set(code, { item, shape, hit, dot, x, y, callout });
  }
  // Oceans and seas go under the land: their edges run roughly along the coasts, and the land hides that.
  const under = g.layer === 'seas';
  $('under').replaceChildren(...(under ? shapes : []));
  $('shapes').replaceChildren(...context, ...(under ? [] : shapes));
  $('callouts').replaceChildren(...callouts);
  $('dots').replaceChildren(...dots);
  $('labels').replaceChildren();
  svg.dataset.kind = g.kind;
  order = shuffledOrder([...byCode.keys()]);
}

/* ---------- Pan and zoom ---------- */

// The view is the part of the map on screen: its top-left corner (x, y) in map units and its zoom.
// `fit` is the screen pixels per map unit that shows the whole map.
const DEFAULT_MAX_ZOOM = 40;
let maxZoom = DEFAULT_MAX_ZOOM; // per region: the Pacific atolls need more
const DOT_PX = 5;         // dot radius on screen (heritage sites, which are only dots: 7)
const DOT_HIT_PX = 22;    // how close a tap must be to a dot to pick it
const CALLOUT_PX = 22;    // how far a moved dot sits from its capital
let view = { x: 0, y: 0, zoom: 1 };
let box = { w: 1, h: 1 }; // size of the map on screen, in px
let fit = 1;
// The part of the map the game is played on, in map units: the whole map, or for a game with `frame`
// (a UK nation) its own places with a margin. Zoom 1 shows all of it, and panning stays near it.
let extent = { x: 0, y: 0, w: 1, h: 1 };

function setExtent(g) {
  extent = { x: 0, y: 0, w: MAP.width, h: MAP.height };
  if (!g.frame) return;
  // Measure the outlines of every place in the game (all of them, even in a practice round of a few)
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  for (const item of (g.full || g).items) {
    const path = svgEl('path', { d: g.features ? FEATURES[g.layer][item.code].d : MAP.areas[item.code] });
    svg.append(path);
    const b = path.getBBox();
    path.remove();
    x0 = Math.min(x0, b.x); y0 = Math.min(y0, b.y);
    x1 = Math.max(x1, b.x + b.width); y1 = Math.max(y1, b.y + b.height);
  }
  if (!Number.isFinite(x0)) return;
  const m = 0.06 * Math.max(x1 - x0, y1 - y0);
  extent = { x: x0 - m, y: y0 - m, w: x1 - x0 + 2 * m, h: y1 - y0 + 2 * m };
}

const pxPerUnit = () => fit * view.zoom;

function measure() {
  const r = wrap.getBoundingClientRect();
  box = { w: Math.max(1, r.width), h: Math.max(1, r.height) };
  fit = Math.min(box.w / extent.w, box.h / extent.h);
}

// Keep some of the map on screen: no panning off into empty sea.
function clampView() {
  const k = pxPerUnit();
  const w = box.w / k, h = box.h / k;
  const clampAxis = (pos, size, start, total) =>
    start + (size >= total ? (total - size) / 2 : Math.min(Math.max(pos - start, 0), total - size));
  view.x = clampAxis(view.x, w, extent.x, extent.w);
  view.y = clampAxis(view.y, h, extent.y, extent.h);
}

let frame = 0;
function render() {
  if (frame) return;
  frame = requestAnimationFrame(() => {
    frame = 0;
    if (!MAP) return;
    clampView();
    const k = pxPerUnit();
    svg.setAttribute('viewBox', `${view.x} ${view.y} ${box.w / k} ${box.h / k}`);
    const r = (game?.kind === 'point' || current === 'results' ? 7 : DOT_PX) / k;
    if (current === 'results') markResults(k);
    for (const item of byCode.values()) {
      if (!item.dot) continue;
      const [cx, cy] = dotPosition(item, k);
      item.dot.setAttribute('cx', cx);
      item.dot.setAttribute('cy', cy);
      item.dot.setAttribute('r', item.dot.classList.contains('is-selected') ? r * 1.5 : r);
      if (item.callout) {
        const { line } = item.callout;
        line.setAttribute('x1', item.x); line.setAttribute('y1', item.y);
        line.setAttribute('x2', cx); line.setAttribute('y2', cy);
      }
    }
    if (current === 'results') placeLabels(k);
    if (pulse) {
      const item = byCode.get(selected);
      const [cx, cy] = dotPosition(item, k);
      pulse.setAttribute('cx', cx); pulse.setAttribute('cy', cy); pulse.setAttribute('r', item.dot ? r * 1.5 : r * 2.5);
    }
    $('zoom-in').disabled = view.zoom >= maxZoom;
    $('zoom-out').disabled = $('zoom-fit').disabled = view.zoom <= 1;
  });
}

// A dot with a callout sits a fixed distance away on screen, whatever the zoom.
function dotPosition(item, k = pxPerUnit()) {
  if (!item.callout) return [item.x, item.y];
  const [dx, dy] = item.callout.dir;
  const len = Math.hypot(dx, dy) || 1;
  return [item.x + (dx / len) * CALLOUT_PX / k, item.y + (dy / len) * CALLOUT_PX / k];
}

/** Zoom by `factor`, keeping the map point under screen point (sx, sy) where it is. */
function zoomAt(factor, sx = box.w / 2, sy = box.h / 2) {
  const before = pxPerUnit();
  const zoom = Math.min(maxZoom, Math.max(1, view.zoom * factor));
  const after = fit * zoom;
  view.x += sx / before - sx / after;
  view.y += sy / before - sy / after;
  view.zoom = zoom;
  render();
}

const toScreen = (x, y) => [(x - view.x) * pxPerUnit(), (y - view.y) * pxPerUnit()];

// Glide the view so map point (x, y) is centred, if it's near or past the edge of the screen.
let glide = 0;
function bringIntoView(x, y) {
  if (view.zoom <= 1.01) return;
  const [sx, sy] = toScreen(x, y);
  const m = 0.18;
  if (sx > box.w * m && sx < box.w * (1 - m) && sy > box.h * m && sy < box.h * (1 - m)) return;
  const k = pxPerUnit();
  const to = { x: x - box.w / 2 / k, y: y - box.h / 2 / k };
  const from = { x: view.x, y: view.y };
  cancelAnimationFrame(glide);
  if (prefersReducedMotion()) { view.x = to.x; view.y = to.y; render(); return; }
  const start = performance.now();
  const step = now => {
    const t = Math.min(1, (now - start) / 300);
    const e = 1 - (1 - t) ** 3;
    view.x = from.x + (to.x - from.x) * e;
    view.y = from.y + (to.y - from.y) * e;
    render();
    if (t < 1) glide = requestAnimationFrame(step);
  };
  glide = requestAnimationFrame(step);
}

function resetView() {
  view = { x: extent.x, y: extent.y, zoom: 1 };
  render();
}

// The opening view: on a tall phone screen the whole map leaves bands of empty sea above and below,
// so start zoomed in enough to fill the height (at most 1.6×, or 3× for the wide world map), centred on
// the given point.
function startView(x, y) {
  const fill = game.whole ? 1 : Math.max(box.w / extent.w, box.h / extent.h) / fit;
  view.zoom = Math.min(extent.w / extent.h > 1.5 ? 3 : 1.6, Math.max(1, fill));
  const k = pxPerUnit();
  view.x = x - box.w / 2 / k;
  view.y = y - box.h / 2 / k;
  render();
}

$('zoom-in').onclick = () => zoomAt(2);
$('zoom-out').onclick = () => zoomAt(0.5);
$('zoom-fit').onclick = resetView;
for (const id of ['zoom-in', 'zoom-out', 'zoom-fit', 'prev', 'next', 'giveup']) {
  $(id).addEventListener('mousedown', e => e.preventDefault()); // keep the focus (and keyboard) in the answer box
}

new ResizeObserver(() => {
  if (!MAP || (current !== 'quiz' && current !== 'results')) return;
  // When the area changes (the keyboard or the browser's toolbar coming and going), keep the same middle
  // of the map in the middle and the same scale: the window onto the map gets bigger or smaller, but the
  // map itself doesn't jump in or out.
  const k = pxPerUnit();
  const cx = view.x + box.w / 2 / k, cy = view.y + box.h / 2 / k;
  measure();
  view.zoom = Math.min(maxZoom, Math.max(1, k / fit));
  const k2 = pxPerUnit();
  view.x = cx - box.w / 2 / k2;
  view.y = cy - box.h / 2 / k2;
  render();
  if (selected && current === 'quiz') requestAnimationFrame(() => { const it = byCode.get(selected); bringIntoView(...dotPosition(it)); });
}).observe(wrap);

/* Gestures: one finger pans (or taps), two fingers pinch. */
const pointers = new Map(); // pointerId → { x, y } in px relative to the map
let gesture = null;         // { moved, startX, startY, pinch: { dist, mid } }
let lastTap = { t: 0, x: 0, y: 0 };

const local = e => { const r = svg.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };

svg.addEventListener('pointerdown', e => {
  e.preventDefault(); // no text selection, and the answer box keeps the focus
  // A primary pointer is the first finger down, so no other finger is on the map. Forget any pointer
  // whose end never arrived (iPhone can drop it when a thumb runs off the edge of the screen):
  // otherwise the next one-finger drag would count as a pinch against it, zooming in and out.
  if (e.isPrimary) pointers.clear();
  try { svg.setPointerCapture(e.pointerId); } catch { /* the pointer has already gone */ }
  pointers.set(e.pointerId, local(e));
  cancelAnimationFrame(glide);
  if (pointers.size === 1) {
    const p = local(e);
    gesture = { moved: false, startX: p.x, startY: p.y, pinch: null };
  } else if (pointers.size === 2) {
    const [a, b] = [...pointers.values()];
    gesture = { moved: true, pinch: { dist: Math.hypot(a.x - b.x, a.y - b.y), mid: { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 } } };
  }
});

svg.addEventListener('pointermove', e => {
  if (!pointers.has(e.pointerId) || !gesture) return;
  const prev = pointers.get(e.pointerId);
  const p = local(e);
  pointers.set(e.pointerId, p);
  if (pointers.size >= 2 && gesture.pinch) {
    const [a, b] = [...pointers.values()];
    const dist = Math.hypot(a.x - b.x, a.y - b.y);
    const mid = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
    const k = pxPerUnit();
    view.x -= (mid.x - gesture.pinch.mid.x) / k;
    view.y -= (mid.y - gesture.pinch.mid.y) / k;
    if (gesture.pinch.dist > 0) zoomAt(dist / gesture.pinch.dist, mid.x, mid.y);
    gesture.pinch = { dist, mid };
    render();
    return;
  }
  if (!gesture.moved && Math.hypot(p.x - gesture.startX, p.y - gesture.startY) < 8) return;
  if (!gesture.moved) svg.classList.add('panning');
  gesture.moved = true;
  const k = pxPerUnit();
  view.x -= (p.x - prev.x) / k;
  view.y -= (p.y - prev.y) / k;
  render();
});

function endPointer(e) {
  if (!pointers.has(e.pointerId)) return;
  const p = local(e);
  pointers.delete(e.pointerId);
  if (pointers.size === 1 && gesture && gesture.pinch) {
    // One finger lifted from a pinch: carry on panning with the other, without jumping.
    gesture = { moved: true, pinch: null };
    return;
  }
  if (pointers.size) return;
  svg.classList.remove('panning');
  const g = gesture;
  gesture = null;
  if (!g || g.moved || e.type !== 'pointerup') return;
  // A tap. Two quick taps in the same place zoom in there, as on other maps.
  const now = performance.now();
  if (now - lastTap.t < 300 && Math.hypot(p.x - lastTap.x, p.y - lastTap.y) < 30) {
    zoomAt(2, p.x, p.y);
    lastTap = { t: 0, x: 0, y: 0 };
  } else {
    lastTap = { t: now, x: p.x, y: p.y };
  }
  tapAt(p.x, p.y, e.clientX, e.clientY);
}
svg.addEventListener('pointerup', endPointer);
svg.addEventListener('pointercancel', endPointer);
// Losing the pointer without an up or cancel (the browser took the touch over) ends it too.
svg.addEventListener('lostpointercapture', endPointer);

svg.addEventListener('wheel', e => {
  e.preventDefault();
  const p = local(e);
  // Trackpad pinches arrive as wheel events with ctrlKey and small deltas.
  const delta = e.deltaMode === 1 ? e.deltaY * 16 : e.deltaY;
  zoomAt(Math.exp(-delta * (e.ctrlKey ? 0.01 : 0.002)), p.x, p.y);
}, { passive: false });

// How big a place's shape is on screen, in px (its longer side), to tell small places from big ones.
function shapeSizePx(item) {
  if (!item.shape) return 0;
  if (item.size === undefined) {
    try { const b = item.shape.getBBox(); item.size = Math.max(b.width, b.height); } catch { item.size = 0; }
  }
  return item.size * pxPerUnit();
}
const SMALL_SHAPE_PX = 16; // too small to tap (Luxembourg, Andorra at full view): its dot is the way in
const DOT_DIRECT_PX = 10;  // a tap this close is on the dot itself

// A tap on a place's shape picks that place. A dot within reach wins when the tap isn't on a shape
// (in the sea, between countries), when it's the dot of the shape tapped, when the tap is right on the
// dot, or when the dot belongs to a place too small to tap (Luxembourg, a small lake). Otherwise a big
// neighbour's ring dot would steal taps from the shape under the finger: tapping the western Alps
// used to pick the Jura.
function tapAt(x, y, clientX, clientY) {
  let best = null, bestDist = DOT_HIT_PX;
  for (const item of byCode.values()) {
    if (!item.dot || item.dot.style.display === 'none') continue;
    const [sx, sy] = toScreen(...dotPosition(item));
    const d = Math.hypot(sx - x, sy - y);
    if (d < bestDist) { best = item; bestDist = d; }
  }
  const codeAt = (dx, dy) => document.elementFromPoint(clientX + dx, clientY + dy)?.closest?.('#shapes [data-code], #under [data-code]')?.dataset.code;
  let under = codeAt(0, 0);
  // Without dots to aim for, a tap just beside a small shape (a toe, a rib) picks the nearest one
  if (!under && game.noDots) {
    for (const r of [5, 10, 15, 20]) {
      for (let i = 0; i < 12 && !under; i++) under = codeAt(r * Math.cos(i * Math.PI / 6), r * Math.sin(i * Math.PI / 6));
    }
  }
  const dotWins = best && (!under || under === best.item.code || bestDist <= DOT_DIRECT_PX
    || !best.shape || shapeSizePx(best) < SMALL_SHAPE_PX);
  const code = dotWins ? best.item.code : under;
  // On the results map a tap names the place (or, tapped again, stops naming it).
  if (current === 'results') { pinned = code && code !== pinned ? code : null; render(); return; }
  if (!code) return;
  // During the pause after a right answer, remember the tap: that's where to go next.
  if (locked) { pendingCode = code; return; }
  select(code, { pan: false });
  focusAnswer();
}

/* ---------- Quiz ---------- */

let status = new Map(); // code → 'open' | 'right'
let tried = new Set();  // codes with at least one wrong guess, for the results list
let said = new Map();   // code → wrong and near-miss answers typed, for play counts
let selected = null;
let accepted = null;    // accepted forms of the selected place's answer, for the quick exact check
let locked = false;     // true while a right answer is showing
let hintShown = false;
let advanceTimer = 0;
let pauseTimer = 0;     // a short answer waiting to see if more is typed
let gaveUp = false;
let pulse = null;
let pendingCode = null; // a place tapped during the pause after a right answer
let rivals = [];        // every answer in the game, for telling near misses apart

const ADVANCE_MS = 650;
const ADVANCE_CLOSE_MS = 1100; // a little longer after a near miss, so the right spelling can be read
const SWIPE_PX = 48;

const prefersReducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const openCodes = () => order.filter(code => status.get(code) === 'open');
// The question over the answer box: "Capital of France?", otherwise "Which one is this?". Never
// "Which country/county/state is this?": Safari reads words like those next to a box as an address
// form and offers to fill it in from your contacts.
const question = item => (item.ask ? `${item.ask}?` : 'Which one is this?');

/* Clock (as in the other quizzes) */
let elapsedBefore = 0, runningSince = 0, tick = 0;
const elapsed = () => elapsedBefore + (runningSince ? performance.now() - runningSince : 0);
function renderClock() {
  const text = formatDuration(elapsed());
  if ($('clock').textContent !== text) $('clock').textContent = text;
}
function resumeClock() {
  if (runningSince) return;
  runningSince = performance.now();
  clearInterval(tick);
  tick = setInterval(renderClock, 500);
  renderClock();
}
function pauseClock() {
  if (!runningSince) return;
  elapsedBefore += performance.now() - runningSince;
  runningSince = 0;
  clearInterval(tick);
  tick = 0;
  renderClock();
}
function startClock(from = 0) { pauseClock(); elapsedBefore = from; resumeClock(); }

let starting = false;
async function startGame(g, saved) {
  if (starting) return;
  starting = true;
  $('load-error').hidden = true;
  let files;
  try {
    files = await Promise.all([
      loadFile(g.map, 'MAP', g.folder),
      g.features ? loadFile(g.features, 'FEATURES') : null,
      g.outline ? loadFile('outlines', 'OUTLINES') : null,
    ]);
  } catch (err) {
    console.warn('The map failed to load', err);
    $('load-error').hidden = false;
    $('load-error').scrollIntoView({ block: 'nearest' });
    return;
  } finally {
    starting = false;
  }
  [MAP, FEATURES, OUTLINES] = files;
  game = g;
  if (!g.practice && !saved) { carryOn.clear(g.id); trackStart(g.id); }
  const region = regionOf(g);
  maxZoom = (g.map === region?.map && region.maxZoom) || DEFAULT_MAX_ZOOM;
  drawMap(g);
  const label = nameOf(g);
  $('game-label').textContent = g.practice ? `${label} · practice` : label;
  status = new Map(g.items.map(item => [item.code, 'open']));
  tried = new Set();
  said = new Map();
  if (saved) {
    for (const code of saved.state.right) {
      status.set(code, 'right');
      byCode.get(code).shape?.classList.add('is-right');
      byCode.get(code).dot?.classList.add('is-right');
    }
    tried = new Set(saved.state.tried);
    said = new Map(saved.state.said);
  }
  locked = false;
  gaveUp = false;
  selected = null;
  pendingCode = null;
  rivals = (g.full || g).items;
  clearTimeout(advanceTimer);
  enterQuiz();
  setExtent(g); // after enterQuiz: outlines can only be measured on screen
  measure();
  startClock(saved?.ms);
  if (saved && !openCodes().length) { finish(); return; } // left in the moment after the last answer
  // Nothing selected to start with: the player picks where to begin.
  startView(extent.x + extent.w / 2, extent.y + extent.h / 2);
  deselect();
  // Country Outlines has nothing to choose from, so it opens on the first outline still to answer
  if (g.outline) { select(order.find(code => status.get(code) === 'open'), { pan: false }); focusAnswer(); }
}

function updateStatus() {
  const left = openCodes().length;
  $('remaining').textContent = `${left} left`;
  const canMove = left > 1 || (left === 1 && status.get(selected) !== 'open');
  $('prev').disabled = $('next').disabled = locked || !canMove;
  saveProgress();
}

function unhighlight() {
  const prev = byCode.get(selected);
  if (prev) {
    prev.shape?.classList.remove('is-selected');
    prev.dot?.classList.remove('is-selected');
  }
  pulse?.remove();
  pulse = null;
}

// Nothing selected (at the start): the answer box waits for a tap on the map, and the keyboard stays
// closed so there's more map to choose from.
function deselect() {
  unhighlight();
  selected = null;
  const input = $('answer');
  input.classList.remove('is-wrong', 'is-correct');
  input.value = '';
  input.readOnly = true;
  hintShown = false;
  $('ask').textContent = game.choose || 'Tap the map to choose one';
  showClue(null);
  $('ask').classList.remove('is-wrong');
  if (document.activeElement === input) input.blur();
  updateStatus();
  render();
}

// Select a place: highlight it and its dot, and point the answer box at it.
function select(code, { pan = true } = {}) {
  unhighlight();
  selected = code;
  const item = byCode.get(code);
  item.shape?.classList.add('is-selected');
  item.dot?.classList.add('is-selected');
  // Drawn last, so the selected place's outline and dot sit on top of their neighbours.
  // (Not oceans and seas: a sea drawn inside part of an ocean must stay on top of it.)
  if (item.shape && item.shape.parentNode.id !== 'under') item.shape.parentNode.append(item.shape);
  if (item.hit) $('shapes').append(item.hit);
  if (item.dot) $('dots').append(item.dot);
  if (status.get(code) === 'open') {
    pulse = svgEl('circle', { class: 'dot-pulse' });
    $('dots').append(pulse);
  }
  if (game.outline) showOutline(code);
  showClue(item.item);
  hintShown = false;
  const input = $('answer');
  input.classList.remove('is-wrong', 'is-correct');
  const answer = item.item;
  if (status.get(code) === 'right') {
    // Already answered: show the answer, nothing to type.
    input.value = answer.name;
    input.readOnly = true;
    input.classList.add('is-correct');
    $('ask').textContent = answer.ask ? `${answer.ask} ✓` : 'Answered ✓';
  } else {
    input.value = '';
    input.readOnly = false;
    accepted = acceptedForms(answer.forms);
    $('ask').textContent = question(answer);
  }
  $('ask').classList.remove('is-wrong');
  $('feedback').textContent = '';
  updateStatus();
  render();
  if (pan) bringIntoView(...dotPosition(item));
}

// Famous Battles: when it was and what happened, between the map and the answer box. The space is always there, so
// the map doesn't jump.
function showClue(item) {
  if (!$('clue')) return;
  $('clue').replaceChildren(...(item ? [el('strong', '', item.year), el('span', '', item.clue)] : [el('span', '', 'Each dot has a year and a clue.')]));
}

// Country Outlines: the outline on screen, with a little room around it.
function showOutline(code) {
  const { w, h, d } = OUTLINES[code];
  $('outline').setAttribute('viewBox', `0 0 ${w} ${h}`);
  $('outline').classList.remove('is-right');
  $('outline-path').setAttribute('d', d);
}

function focusAnswer() {
  if (current === 'quiz' && !dialog.open && selected) focusWithKeyboard($('answer'));
}

reopenOnTap($('answer'));

// Previous and next: the place before or after still to answer, in this game’s shuffled order.
function go(dir) {
  if (locked) return;
  const code = nextOpen(selected, dir);
  if (!code || code === selected) return;
  select(code);
  focusAnswer();
}
function nextOpen(from, dir) {
  let i = order.indexOf(from);
  for (let n = 0; n < order.length; n++) {
    i = (i + dir + order.length) % order.length;
    if (status.get(order[i]) === 'open' && order[i] !== from) return order[i];
  }
  return null;
}

// The place still to answer that's closest to `from` (by its dot, or the middle of its shape).
function nearestOpen(from) {
  const a = byCode.get(from);
  let best = null, bestDist = Infinity;
  for (const code of openCodes()) {
    const b = byCode.get(code);
    const d = Math.hypot(b.x - a.x, b.y - a.y);
    if (d < bestDist) { best = code; bestDist = d; }
  }
  return best;
}

function solve(wasClose) {
  locked = true;
  const item = byCode.get(selected);
  status.set(selected, 'right');
  const finished = openCodes().length === 0;
  if (finished) pauseClock(); // the clock stops on the final answer, not after the pause
  const answer = item.item;
  $('answer').value = answer.name; // the proper spelling, e.g. after typing "uk" or a near miss
  $('answer').readOnly = true;     // not disabled, so the keyboard stays open
  $('answer').classList.remove('is-wrong');
  $('answer').classList.add('is-correct');
  $('feedback').textContent = `Correct: ${answer.name}`;
  item.shape?.classList.add('is-right', 'just');
  if (game.outline) $('outline').classList.add('is-right');
  item.dot?.classList.add('is-right', 'just');
  pulse?.remove();
  pulse = null;
  setTimeout(() => { item.shape?.classList.remove('just'); item.dot?.classList.remove('just'); }, 700);
  buzz(25);
  updateStatus();
  const from = selected;
  const move = () => {
    advanceTimer = 0;
    if (current !== 'quiz') return;
    if (dialog.open) { advanceTimer = setTimeout(move, 250); return; }
    locked = false;
    if (finished) return finish();
    // A place tapped during the pause: go there.
    const tapped = pendingCode;
    pendingCode = null;
    if (tapped && tapped !== from) { select(tapped, { pan: false }); focusAnswer(); return; }
    // If the player has already picked another place, stay with it.
    if (selected !== from && status.get(selected) === 'open') return updateStatus();
    // Otherwise on to the nearest place still to answer, with the keyboard still open.
    select(game.outline ? nextOpen(from, 1) : nearestOpen(from));
    focusAnswer();
  };
  clearTimeout(advanceTimer);
  advanceTimer = setTimeout(move, wasClose ? ADVANCE_CLOSE_MS : ADVANCE_MS);
}

// Auto-submit: as soon as what's typed is an accepted answer, it's right.
// Exact matches only, otherwise a half-typed "Austri" would be accepted as Austria.
$('answer').addEventListener('input', e => {
  clearTimeout(pauseTimer);
  if (locked || !selected || status.get(selected) !== 'open') return;
  if (hintShown) {
    hintShown = false;
    $('answer').classList.remove('is-wrong');
    $('ask').classList.remove('is-wrong');
    $('ask').textContent = question(byCode.get(selected).item);
  }
  const { value } = e.target;
  if (!isExact(accepted, value)) return;
  if (!maybeUnfinished(accepted, value, byCode.get(selected).item.name)) return solve(false);
  const code = selected;
  pauseTimer = setTimeout(() => {
    if (current === 'quiz' && !locked && !dialog.open && selected === code && status.get(code) === 'open' && $('answer').value === value) solve(false);
  }, PAUSE_MS);
});

// Enter: also accepts near-miss spellings; otherwise a shake and keep trying.
$('form').addEventListener('submit', e => {
  e.preventDefault();
  if (locked || !selected || status.get(selected) !== 'open') return;
  const value = $('answer').value;
  if (!value.trim()) return;
  const { item } = byCode.get(selected);
  const result = matchAnswer(item.forms, value, rivalForms(rivals, rivals.find(r => r.code === item.code)));
  if (result !== MATCH.EXACT) said.set(item.code, [...(said.get(item.code) || []), value]);
  if (result !== MATCH.NONE) return solve(result === MATCH.CLOSE);
  tried.add(item.code);
  hintShown = true;
  $('answer').classList.add('is-wrong');
  // Said in words as well as red, in the question line (a live region, so screen readers hear it). The
  // question comes back as soon as you type again.
  $('ask').classList.add('is-wrong');
  $('ask').textContent = 'Not quite. Keep trying or skip.';
  buzz([20, 40, 20]);
  if (!prefersReducedMotion()) {
    $('answer').animate(
      [{ transform: 'translateX(0)' }, { transform: 'translateX(-7px)' }, { transform: 'translateX(7px)' }, { transform: 'translateX(0)' }],
      { duration: 220 },
    );
  }
});

// Arrow keys move between places while the answer box is empty (or answered); + and − zoom.
document.addEventListener('keydown', e => {
  if (current !== 'quiz' || dialog.open || e.altKey || e.ctrlKey || e.metaKey) return;
  const input = $('answer');
  const typing = document.activeElement === input && input.value && !input.readOnly;
  if ((e.key === 'ArrowLeft' || e.key === 'ArrowRight') && !typing) {
    e.preventDefault();
    go(e.key === 'ArrowRight' ? 1 : -1);
  } else if ((e.key === 'ArrowUp' || e.key === 'ArrowDown') && document.activeElement === input) {
    e.preventDefault();
    go(e.key === 'ArrowDown' ? 1 : -1);
  } else if ((e.key === '+' || e.key === '=') && !typing && document.activeElement !== input) {
    zoomAt(2);
  } else if (e.key === '-' && !typing && document.activeElement !== input) {
    zoomAt(0.5);
  }
});

$('prev').onclick = () => go(-1);
$('next').onclick = () => go(1);

// Swipe the answer bar (or an outline) left/right to move between places.
let swipe = null;
for (const node of [$('ask-bar'), $('outline')]) {
  node.addEventListener('pointerdown', e => { swipe = { x: e.clientX, y: e.clientY }; });
  node.addEventListener('pointercancel', () => { swipe = null; });
  node.addEventListener('pointerup', e => {
    if (!swipe) return;
    const dx = e.clientX - swipe.x, dy = e.clientY - swipe.y;
    swipe = null;
    if (Math.abs(dx) >= SWIPE_PX && Math.abs(dx) > Math.abs(dy) * 1.5) go(dx < 0 ? 1 : -1);
  });
}
$('outline').addEventListener('mousedown', e => e.preventDefault()); // keep the focus (and keyboard) in the answer box

/* ---------- Keep the quiz above the on-screen keyboard (as in the other quizzes) ---------- */

function fitToVisibleArea() { fitAboveKeyboard($('quiz')); }
watchViewport(fitToVisibleArea);

// The quiz fills the screen, so the page itself should never scroll. On iPhone a drag on the bars
// (or past the edge of the map) would otherwise scroll the page behind the keyboard, shrinking the
// quiz, and a drag down could pull-to-refresh and lose the game. Map pans and pinches still work:
// they come through pointer events, which this doesn't stop.
holdPageStill($('quiz'));

/* ---------- Quit and give-up dialog ---------- */

const dialog = $('quit-dialog');
const DIALOGS = {
  quit: { title: 'Quit this quiz?', text: 'Your progress will be lost.', confirm: 'Quit' },
  leave: LEAVE,
  giveup: { title: 'Give up?', text: 'You’ll see your results now, and the ones you missed.', confirm: 'Give up' },
};
let dialogMode = 'quit';

function openDialog(mode) {
  if (dialog.open) return;
  dialogMode = mode;
  fillDialog(dialog, DIALOGS[mode]);
  pauseClock();
  saveProgress();
  dialog.showModal();
}
$('giveup').onclick = () => openDialog(kept() ? 'leave' : 'giveup');

dialog.addEventListener('close', () => {
  const { returnValue } = dialog;
  const confirmed = returnValue === 'confirm';
  dialog.returnValue = '';
  if (confirmed) {
    if (dialogMode === 'giveup' || dialogMode === 'leave') { gaveUp = true; finish(); }
    else { clearTimeout(advanceTimer); leaveTo('setup'); }
    return;
  }
  if (returnValue === 'save') { clearTimeout(advanceTimer); leaveTo('setup'); return; }
  if (current !== 'quiz') return;
  if (openCodes().length) resumeClock();
  focusAnswer();
});

/* ---------- Results ---------- */

function finish() {
  clearTimeout(advanceTimer);
  pauseClock();
  document.activeElement?.blur();
  locked = false;
  if (!game.practice) carryOn.clear(game.id);
  show('results');
  showResultsMap();
  const name = SECTIONS.length === 1 ? game.title : nameOf(game);
  $('game-name').textContent = game.practice ? `${name} · practice` : name;
  const total = order.length;
  const found = order.filter(code => status.get(code) === 'right').length;
  renderRecord(found, total);
  $('time').textContent = formatDuration(elapsed());
  $('score').textContent = `${found}/${total}`;
  const missed = game.items.filter(item => status.get(item.code) !== 'right');
  if (!['countries', 'states'].includes(game.section)) renderAllAnswers(found, total);
  else renderMissed(missed, found, total);
  $('retry').hidden = !missed.length;
}

const capitalised = s => s.charAt(0).toUpperCase() + s.slice(1);

/* ---------- Results map: the places you missed in red, with their names ---------- */

const LABEL_PX = 13;      // label size on screen, whatever the zoom
const LABEL_GAP_PX = 8;   // a label over a dot sits this far above it
const MARK_SMALL_PX = 20; // a missed place smaller than this on screen also gets a red dot, so it can be seen
let pinned = null;        // a place tapped on the results map: always named

// Where a place's name goes, and whether it sits over a dot (capitals, heritage sites) or on the shape.
function labelAnchor(it, k) {
  if (it.dot && it.dot.style.display !== 'none' && (it.item.at || !it.shape || it.markDot)) {
    const [x, y] = dotPosition(it, k);
    return [x, y, true];
  }
  if (game.layer === 'country') return [...(it.namePoint ||= namePoint(it)), false];
  return [it.x, it.y, false];
}

// Where a country's (or state's) name goes: the map's own label point if it has one, otherwise the middle
// of its biggest piece, or the point nearest that middle that's inside it (Croatia, Norway). Not the
// capital: Moscow is nowhere near the middle of Russia.
function namePoint(it) {
  const code = it.item.code;
  if (MAP.labels?.[code]) return MAP.labels[code];
  const d = MAP.areas[code];
  if (!d) return [it.x, it.y];
  const pieces = (Array.isArray(d) ? d : [d]).flatMap(p => p.split(/(?=M)/)).filter(p => p.trim());
  const probe = svgEl('path', { class: 'probe' });
  svg.append(probe);
  try {
    let best = null;
    for (const piece of pieces) {
      probe.setAttribute('d', piece);
      const b = probe.getBBox();
      if (!best || b.width * b.height > best.b.width * best.b.height) best = { piece, b };
    }
    probe.setAttribute('d', best.piece);
    const { x, y, width, height } = best.b;
    const cx = x + width / 2, cy = y + height / 2;
    const inside = (px, py) => probe.isPointInFill(Object.assign(svg.createSVGPoint(), { x: px, y: py }));
    if (inside(cx, cy)) return [cx, cy];
    let pick = null, pickDist = Infinity;
    const N = 12;
    for (let i = 1; i < N; i++) {
      for (let j = 1; j < N; j++) {
        const px = x + (width * i) / N, py = y + (height * j) / N;
        const dist = Math.hypot(px - cx, py - cy);
        if (dist < pickDist && inside(px, py)) { pick = [px, py]; pickDist = dist; }
      }
    }
    return pick || [it.x, it.y];
  } catch {
    return [it.x, it.y];
  } finally {
    probe.remove();
  }
}

function showResultsMap() {
  pulse?.remove();
  pulse = null;
  for (const it of byCode.values()) {
    it.shape?.classList.remove('is-selected');
    it.dot?.classList.remove('is-selected');
    it.missed = status.get(it.item.code) !== 'right';
    // In the capitals game it's the capital you missed, so the countries go plain and the dots show it.
    it.shape?.classList.toggle('is-missed', it.missed && game.noun !== 'capital');
    it.shape?.classList.toggle('is-quiet', game.noun === 'capital');
    it.dot?.classList.toggle('is-missed', it.missed);
    it.callout?.line.classList.toggle('is-missed', it.missed);
    // Missed places drawn last, on top of their neighbours
    if (it.missed && it.shape && it.shape.parentNode.id !== 'under') it.shape.parentNode.append(it.shape);
  }
  selected = null;
  pinned = null;
  const missed = [...byCode.values()].filter(it => it.missed);
  $('map-key').textContent = missed.length
    ? `${capitalised(game.nouns)} you missed are in red. Zoom in to see more names, or tap any ${game.place || 'place'} to name it.`
    : `Every ${game.noun} found. Tap any ${game.place || 'place'} to name it.`;
  svg.setAttribute('aria-label', missed.length
    ? `Your results: ${missed.length} missed, in red.`
    : 'Your results: every one found.');
  measure();
  // A name for every place, measured once at the size it's shown
  const k0 = pxPerUnit();
  const labels = [];
  for (const it of byCode.values()) {
    it.label = svgEl('text', { class: it.missed ? 'map-label is-missed' : 'map-label', 'font-size': LABEL_PX / k0 });
    it.label.textContent = it.item.name;
    labels.push(it.label);
    try { const b = it.shape?.getBBox(); it.size = b ? Math.max(b.width, b.height) : 0; } catch { it.size = 0; }
  }
  $('labels').replaceChildren(...labels);
  for (const it of byCode.values()) {
    it.labelWidth = (it.label.getComputedTextLength() || it.item.name.length * LABEL_PX * 0.6 / k0) * k0;
  }
  fitResultsView(missed);
}

// Open on the places you missed: zoomed in on them if they're close together, otherwise the whole map.
function fitResultsView(missed) {
  if (!missed.length) { resetView(); return; }
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  for (const it of missed) {
    let b = { x: it.x, y: it.y, width: 0, height: 0 };
    try { if (it.shape) b = it.shape.getBBox(); } catch { /* keep the point */ }
    x0 = Math.min(x0, b.x); y0 = Math.min(y0, b.y);
    x1 = Math.max(x1, b.x + b.width); y1 = Math.max(y1, b.y + b.height);
  }
  const m = 0.12 * Math.max(x1 - x0, y1 - y0, extent.w / 20);
  const w = x1 - x0 + 2 * m, h = y1 - y0 + 2 * m;
  view.zoom = Math.min(4, maxZoom, Math.max(1, Math.min(box.w / w, box.h / h) / fit));
  const k = pxPerUnit();
  view.x = (x0 + x1) / 2 - box.w / 2 / k;
  view.y = (y0 + y1) / 2 - box.h / 2 / k;
  render();
}

// Which dots show on the results map: missed heritage sites and capitals, and a red dot on a missed place
// too small to see; right heritage sites and capitals stay as green dots. The rest go.
function markResults(k) {
  const capitals = game.noun === 'capital';
  for (const it of byCode.values()) {
    if (!it.dot) continue;
    const solid = game.kind === 'point' || capitals;
    it.markDot = it.missed && !solid && !!it.shape && it.size * k < MARK_SMALL_PX;
    const showDot = solid || it.markDot;
    it.dot.style.display = showDot ? '' : 'none';
    if (it.callout) it.callout.line.style.display = showDot ? '' : 'none';
  }
}

// Name the missed places (and a tapped one), biggest first, leaving out any name that would overlap one
// already placed or that's off screen. Zooming in makes room for more.
function placeLabels(k) {
  // Nothing under the zoom buttons
  const zoom = $('map-wrap').querySelector('.zoom').getBoundingClientRect(), map = svg.getBoundingClientRect();
  const placed = [{ x0: zoom.left - map.left - 4, x1: box.w, y0: 0, y1: zoom.bottom - map.top + 4 }];
  const isCandidate = it => it.missed || it.item.code === pinned;
  const queue = [...byCode.values()].filter(it => it.label).sort((a, b) =>
    (b.item.code === pinned) - (a.item.code === pinned) || isCandidate(b) - isCandidate(a) || b.size - a.size);
  for (const it of queue) {
    let show = false;
    if (isCandidate(it)) {
      const [ax, ay, above] = labelAnchor(it, k);
      const [sx, sy] = toScreen(ax, ay);
      const w = it.labelWidth + 6, h = LABEL_PX + 4;
      const cy = above ? sy - LABEL_GAP_PX - h / 2 : sy;
      const r = { x0: sx - w / 2, x1: sx + w / 2, y0: cy - h / 2, y1: cy + h / 2 };
      const onScreen = r.x0 >= 0 && r.x1 <= box.w && r.y0 >= 0 && r.y1 <= box.h;
      const clear = !placed.some(p => r.x0 < p.x1 && r.x1 > p.x0 && r.y0 < p.y1 && r.y1 > p.y0);
      show = it.item.code === pinned || (onScreen && clear);
      if (show) {
        placed.push(r);
        it.label.setAttribute('x', ax);
        it.label.setAttribute('y', ay - (above ? (LABEL_GAP_PX + h / 2) / k : 0));
        it.label.setAttribute('font-size', LABEL_PX / k);
        it.label.classList.toggle('is-pinned', it.item.code === pinned);
      }
    }
    it.label.style.display = show ? '' : 'none';
  }
}

// Which list of article titles a game uses (js/shared/place-titles.js)
const placeKind = g => ({ countries: 'country', shapes: 'country', capitals: 'capital' }[kindOf(g)] || g.id);

// The last wrong guess at a missed place, and a button to say it should have counted
function addSaid(body, li, item) {
  const typed = status.get(item.code) === 'right' ? null : said.get(item.code)?.at(-1);
  if (!typed) return;
  const small = el('small', 'missed-said', 'You said ');
  small.append(el('s', '', typed));
  body.append(small);
  const count = countItButton({ game: game.id, name: item.name, typed });
  if (count) li.append(count);
}

// Country, capital and region games list just the places you missed, each with a link to its Wikipedia article.
function renderMissed(missed, found, total) {
  $('note').textContent = found === total ? `Every ${game.noun} found.` : `${capitalised(game.nouns)} you missed. Tap one to read more on Wikipedia.`;
  $('missed').className = 'missed';
  $('missed').replaceChildren(...[...missed].sort((a, b) => a.name.localeCompare(b.name)).map(item => {
    const li = el('li', '');
    const body = el('span', 'missed-name');
    body.append(el('strong', '', item.name));
    if (item.detail) body.append(el('small', '', item.detail));
    const link = Object.assign(el('a', 'wiki-link'), { href: placeUrl(placeKind(game), item.name), target: '_blank', rel: 'noopener' });
    link.append(body, el('span', 'sr-only', '. Read more on Wikipedia'), icon('external', 'wiki-icon'));
    li.append(link);
    addSaid(body, li, item);
    return li;
  }));
}

// The other games (rivers, ranges, heritage sites, battles…) list every answer, marked right, wrong (guessed but never got) or not
// answered, each with a link to its Wikipedia article to read more.
const STATES = {
  right: { icon: 'check', label: 'Right' },
  wrong: { icon: 'close', label: 'Wrong guess' },
  open: { icon: 'dash', label: 'Not answered' },
};
const kindOf = g => g.topic || g.id.slice(g.region.length + 1); // 'europe-rivers' → 'rivers'
function wikiUrl(item) {
  if (item.wiki) return wikiUrlOf(item.wiki);
  const key = `${kindOf(game)}:${item.code}`;
  const title = WIKI[`${game.region}/${key}`] ?? WIKI[key];
  return wikiUrlOf(title);
}
function renderAllAnswers(found, total) {
  $('note').textContent = found === total
    ? `Every ${game.noun} found. Tap one to read more on Wikipedia.`
    : `All ${total} ${game.nouns}. Tap one to read more on Wikipedia.`;
  $('missed').className = 'missed all-answers';
  $('missed').replaceChildren(...[...game.items].sort((a, b) => a.name.localeCompare(b.name)).map(item => {
    const state = status.get(item.code) === 'right' ? 'right' : tried.has(item.code) ? 'wrong' : 'open';
    const li = el('li', `is-${state}`);
    const mark = icon(STATES[state].icon, 'answer-mark');
    const label = el('span', 'sr-only', `${STATES[state].label}: `);
    const body = el('span', 'missed-name');
    body.append(label, el('strong', '', item.name));
    if (item.detail) body.append(el('small', '', item.detail));
    const url = wikiUrl(item);
    if (url) {
      const link = Object.assign(el('a', 'wiki-link'), { href: url, target: '_blank', rel: 'noopener' });
      link.append(mark, body, el('span', 'sr-only', '. Read more on Wikipedia'), icon('external', 'wiki-icon'));
      li.append(link);
    } else {
      li.append(mark, body);
    }
    addSaid(body, li, item);
    return li;
  }));
}

function renderRecord(found, total) {
  const box = $('record');
  box.className = 'record';
  if (game.practice) { showComparison(); box.textContent = 'Practice rounds aren’t saved.'; return; }
  // How each went, for play counts: right, tried but not found, or not answered
  const items = game.items.map(item => [item.name, status.get(item.code) === 'right' ? 'r' : tried.has(item.code) ? 'w' : 'm', said.get(item.code)]);
  const { record, isBest, previousBest, saved } = saveResult(game.id, { found, total, ms: elapsed(), gaveUp, items });
  showComparison({ game: game.id, found, total, items });
  offerHomeScreen();
  if (!saved) { box.textContent = 'Results can’t be saved in this browser (it may be in private mode).'; return; }
  const plays = `Played ${record.plays} time${record.plays === 1 ? '' : 's'}`;
  if (isBest && previousBest) {
    box.classList.add('is-best');
    box.textContent = `New personal best. Previous: ${bestText({ best: previousBest }).replace('Best ', '')}. ${plays}.`;
  } else if (isBest) {
    box.textContent = `First result saved for this game. ${plays}.`;
  } else if (record.best) {
    box.textContent = `Your best: ${bestText(record).replace('Best ', '')}. ${plays}.`;
  } else {
    box.textContent = `No score saved this time. ${plays}.`;
  }
}

// "Practise missed answers" plays just the ones you missed, on the same map (not saved); "Play again"
// always replays the whole game.
$('retry').onclick = () => {
  const missed = game.items.filter(item => status.get(item.code) !== 'right');
  startGame({ ...(game.full || game), items: missed, practice: true, full: game.full || game });
};
$('again').onclick = () => startGame(game.full || game);
// More World Geography: back to the game's list, its section (or the page's list when there's only the one)
if ($('choose')) $('choose').onclick = () => { location.href = SECTIONS.length > 1 && game ? `?s=${game.section}` : './'; };

// The clock stops while the quiz is out of sight (another app, a call, a locked phone), so an
// interruption doesn't count against your time. It starts again when you come back.
let pausedWhileHidden = false;
document.addEventListener('visibilitychange', () => {
  if (current !== 'quiz') return;
  if (document.hidden) {
    if (runningSince) { pauseClock(); pausedWhileHidden = true; }
    saveProgress();
  } else if (pausedWhileHidden) {
    pausedWhileHidden = false;
    if (!dialog.open && openCodes().length) resumeClock();
  }
});

// Escape during a quiz offers to give up (in the dialog, Escape closes it as usual).
document.addEventListener('keydown', e => {
  if (e.key !== 'Escape' || current !== 'quiz' || dialog.open) return;
  e.preventDefault();
  openDialog(kept() ? 'leave' : 'giveup');
});

/** Opens the page with its games: the GAMES and SECTIONS of a games.js. */
export function openMapQuiz(games) {
  ({ GAMES, SECTIONS } = games);
  chooseSection();
  applyTheme(PAGE);
  addTopBar();
  setUpPage();
  renderSetup();
  addAdvert();
  addShare();
  registerServiceWorker();
  // One visit, not one for the list of sections and another for each one opened from it
  if (!document.referrer.startsWith(location.origin + location.pathname)) trackVisit();
}
