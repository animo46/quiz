// Saved results for a quiz, kept in this browser's localStorage under its own key.
// Shape: { version: 1, games: { [gameId]: { plays, best, last, history: [result, ...newest first], sum } } }
// sum = { found, total } over every play, for an average that outlasts the 20-result history.
// A result is { found, wrong, total, ms, gaveUp, at }: found = right answers, wrong = wrong guesses
// (0 in quizzes that don't count them), `at` = timestamp in ms.
// ticks = ids of the different things ever got right, where a quiz sends them, for the achievements that count them
// (achievements.js).
// `items` (how each question went) and `misses` (wrong guesses not tied to one question) are for play counts
// only (see telemetry.js): sent, not saved.

import { trackFinish } from './telemetry.js';

const HISTORY_LENGTH = 20;

/** True if result `a` beats `b`: more right, then fewer wrong guesses, then a faster time. */
export function isBetter(a, b) {
  if (!b) return true;
  const diff = a.found * b.total - b.found * a.total; // compares found/total without rounding
  if (diff) return diff > 0;
  if ((a.wrong || 0) !== (b.wrong || 0)) return (a.wrong || 0) < (b.wrong || 0);
  return a.ms < b.ms;
}

/** A results store for one quiz, e.g. createResults('quiz:monarchs:results'). */
export function createResults(key) {
  function load() {
    try {
      const data = JSON.parse(localStorage.getItem(key));
      if (data && data.version === 1 && data.games && typeof data.games === 'object') return data;
    } catch { /* storage unavailable or corrupt */ }
    return { version: 1, games: {} };
  }

  function save(data) {
    try { localStorage.setItem(key, JSON.stringify(data)); return true; } catch { return false; }
  }

  return {
    /** The saved record for a game, or null if it has never been played. */
    getRecord: gameId => load().games[gameId] || null,

    hasResults: () => Object.keys(load().games).length > 0,

    /**
     * Save a finished round. Returns { record, isBest, previousBest, saved }.
     * `saved` is false if the browser wouldn't store it (private mode, storage full).
     */
    saveResult(gameId, { found, wrong = 0, total, ms, gaveUp, items, misses, ticks }) {
      const data = load();
      const result = { found, wrong, total, ms: Math.round(ms), gaveUp: Boolean(gaveUp), at: Date.now() };
      const record = data.games[gameId] || { plays: 0, best: null, last: null, history: [] };
      const previousBest = record.best;
      const isBest = found > 0 && isBetter(result, previousBest); // a round with nothing found never counts as a best
      // Running totals for the average; a record saved before these existed starts from its history
      if (!record.sum) record.sum = (record.history || []).reduce((t, r) => ({ found: t.found + r.found, total: t.total + r.total }), { found: 0, total: 0 });
      record.sum = { found: record.sum.found + found, total: record.sum.total + total };
      if (ticks?.length) record.ticks = [...new Set([...(record.ticks || []), ...ticks])];
      record.plays += 1;
      record.last = result;
      if (isBest) record.best = result;
      record.history = [result, ...(record.history || [])].slice(0, HISTORY_LENGTH);
      data.games[gameId] = record;
      trackFinish(gameId, result, items, misses);
      return { record, isBest, previousBest, saved: save(data) };
    },

    clearResults() {
      try { localStorage.removeItem(key); } catch { /* ignore */ }
    },
  };
}
