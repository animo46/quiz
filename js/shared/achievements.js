// The achievements, worked out from the saved scores (js/shared/scores.js), so rounds played before there were any
// count too. Once earned they stay earned: when, and whether the player has seen it yet, is kept in this browser under
// quiz:achievements, { [id]: { at, seen } }. "Clear all saved scores" in Settings clears them with everything else.
//
// An achievement is one of:
//   games: [[quiz id, game id, name?]]       100% in every one. The names come from all-games.js unless given here
//                                            text: how to earn it, where the names don't say enough
//   ticks: { quiz, game, need, text, run? }  different things got right, over as many rounds as it takes: the record's
//                                            `ticks` (results.js). run: true wants that many days in a row
//   categories: [ids]                        a perfect round in any game of each of these home page categories
// npm run check-achievements makes sure they all lead to a real game.

import { QUIZZES, ALL_QUIZZES } from '../registry.js';
import { allResults } from './scores.js';

const colour = id => QUIZZES.find(q => q.id === id).colour;

export const ACHIEVEMENTS = [
  { id: 'world-leader', title: 'World Leader', icon: 'globe', colour: colour('map'), games: [['map', 'world-countries'], ['map', 'world-capitals']] },
  { id: 'vexillologist', title: 'Vexillologist', icon: 'flag', colour: colour('flags'), games: [['flags', 'sov-all'], ['flags', 'terr']] },
  { id: 'english-history-buff', title: 'English History Buff', icon: 'crown', colour: colour('history'), games: [['monarchs', 'all'], ['pms', 'all']] },
  { id: 'usa-usa', title: 'USA! USA!', icon: 'star', colour: colour('history'), games: [['us-presidents', 'all'], ['map', 'us-states']] },
  { id: 'county-champion', title: 'County Champion', icon: 'shield', colour: colour('map'), games: [['map', 'england-counties', 'English Counties on the map'], ['flags', 'eng', 'Flags of English Counties']] },
  { id: 'shape-shifter', title: 'Shape Shifter', icon: 'outline', colour: colour('map'), games: [['map', 'world-shapes']] },
  { id: 'old-man-river', title: 'Old Man River', icon: 'waves', colour: colour('map'), games: [['map', 'world-every-rivers'], ['map', 'uk-rivers']] },
  { id: 'peak-performer', title: 'Peak Performer', icon: 'mountain', colour: colour('map'), games: [['map', 'world-every-ranges']] },
  { id: 'royal-flush', title: 'Royal Flush', icon: 'card', colour: colour('history'), games: [['monarchs', 'all'], ['scottish-monarchs', 'all'], ['french-monarchs', 'all']] },
  { id: 'crowning-glory', title: 'Crowning Glory', icon: 'jewels', colour: colour('history'), games: [['monarchs', 'all', 'Normal'], ['monarchs', 'hard', 'Hard'], ['monarchs', 'very-hard', 'Very Hard']], text: 'Get 100% in every mode of Kings and Queens of England' },
  { id: 'hail-caesar', title: 'Hail, Caesar', icon: 'column', colour: colour('history'), games: [['roman-emperors', 'all'], ['roman-gods', 'all']] },
  { id: 'big-league', title: 'Big League', icon: 'trophy', colour: colour('sport'), games: [['nfl', 'all'], ['nba', 'all'], ['nhl', 'all'], ['mlb', 'all']] },
  { id: 'olympian', title: 'Olympian', icon: 'bolt', colour: colour('religion'), games: [['greek-gods', 'all'], ['greek-myths', 'all']] },
  { id: 'in-your-element', title: 'In Your Element', icon: 'flask', colour: colour('science'), games: [['periodic-table', 'all']] },
  { id: 'bare-bones', title: 'Bare Bones', icon: 'spine', colour: colour('science'), games: [['bones', 'skeleton', 'The Skeleton'], ['bones', 'skull', 'The Skull and Neck'], ['bones', 'hand', 'The Hand and Wrist'], ['bones', 'foot', 'The Foot and Ankle']] },
  { id: 'stargazer', title: 'Stargazer', icon: 'planet', colour: colour('science'), games: [['planets-and-moons', 'all'], ['space-missions', 'all']] },
  { id: 'twitcher', title: 'Twitcher', icon: 'bird', colour: colour('science'), ticks: { quiz: 'birds', game: 'round-10', need: 100, text: 'Name 100 different birds from their close-ups, over as many rounds as you like' } },
  { id: 'hooked', title: 'Hooked', icon: 'fish', colour: colour('science'), ticks: { quiz: 'fish', game: 'round-10', need: 75, text: 'Name 75 different fish from their close-ups, over as many rounds as you like' } },
  { id: 'green-fingers', title: 'Green Fingers', icon: 'leaf', colour: colour('science'), ticks: { quiz: 'plants', game: 'round-10', need: 90, text: 'Name 90 different plants from their close-ups, over as many rounds as you like' } },
  { id: 'old-master', title: 'Old Master', icon: 'frame', colour: colour('arts'), ticks: { quiz: 'artworks', game: 'round-10', need: 100, text: 'Name 100 different artworks from one small detail, over as many rounds as you like' } },
  { id: 'all-rounder', title: 'All-Rounder', icon: 'squares', colour: colour('wiki-guesser'), categories: ['flags', 'map', 'history', 'sport', 'religion', 'science', 'entertainment', 'arts'] },
  { id: 'daily-habit', title: 'Daily Habit', icon: 'calendar', colour: colour('five-clues'), ticks: { quiz: 'five-clues', game: 'questions', need: 7, run: true, text: 'Play The Daily Five on the day, seven days in a row' } },
];

/** Quizzes with no perfect round: these add up points, or count the shortest routes. */
export const COUNTED = new Set(['five-clues', 'shakespeare', 'best-pictures', 'novels', 'operas', 'films', 'tv-shows', 'overland']);

const DAY_MS = 86400000;
/** The most days in a row among ['2026-12-26', …]. */
export function longestRun(days) {
  let best = 0;
  let run = 0;
  let before = NaN;
  for (const day of [...new Set(days)].map(d => Date.parse(d)).sort((a, b) => a - b)) {
    run = day - before === DAY_MS ? run + 1 : 1;
    best = Math.max(best, run);
    before = day;
  }
  return best;
}

// Rounded down, so only a perfect round is 100%
const percent = (n, of) => (of ? Math.min(100, Math.floor((100 * n) / of)) : 0);
const bestPercent = record => (record?.best ? percent(record.best.found, record.best.total) : 0);

/**
 * How far along one is: { pct, parts }. Each part is { pct, quiz, game, title }, plus `count` ("37 of 100") for ticks
 * or `category` for a category. A part's title is undefined where all-games.js has it.
 */
export function progress(a, results) {
  if (a.ticks) {
    const { quiz, game, need, run } = a.ticks;
    const ticks = results[quiz]?.[game]?.ticks || [];
    const n = Math.min(need, run ? longestRun(ticks) : ticks.length);
    const pct = percent(n, need);
    return { pct, parts: [{ quiz, game, pct, count: `${n} of ${need}` }] };
  }
  if (a.categories) {
    const parts = a.categories.map(category => ({
      category,
      pct: Math.max(0, ...ALL_QUIZZES.filter(q => (q.category || q.id) === category && !COUNTED.has(q.id))
        .flatMap(q => Object.values(results[q.id] || {}).map(bestPercent))),
    }));
    return { pct: percent(parts.filter(p => p.pct === 100).length, parts.length), parts };
  }
  const parts = a.games.map(([quiz, game, title]) => ({ quiz, game, title, pct: bestPercent(results[quiz]?.[game]) }));
  return { pct: Math.floor(parts.reduce((sum, p) => sum + p.pct, 0) / parts.length), parts };
}

const KEY = 'quiz:achievements';
function load() {
  try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; }
}
function save(earned) {
  try { localStorage.setItem(KEY, JSON.stringify(earned)); } catch { /* storage blocked: worked out again next time */ }
}

/** Every achievement: [{ …achievement, pct, parts, earned: { at, seen } or undefined }]. Keeps any that are newly earned. */
export function checkAchievements() {
  const results = allResults();
  const earned = load();
  let isNew = false;
  const list = ACHIEVEMENTS.map(a => {
    const now = progress(a, results);
    if (now.pct === 100 && !earned[a.id]) {
      earned[a.id] = { at: Date.now(), seen: false };
      isNew = true;
    }
    return { ...a, ...now, earned: earned[a.id] };
  });
  if (isNew) save(earned);
  return list;
}

/** The player has seen the ones they've earned: nothing is new any more. */
export function markSeen() {
  save(Object.fromEntries(Object.entries(load()).map(([id, e]) => [id, { ...e, seen: true }])));
}
