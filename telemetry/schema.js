// The D1 tables both Workers use. Created on first use, so there's no separate migration step.
// events: one row per event. No IP address and no user agent: uid is a random id from the player's browser.
export const SCHEMA = [
  `CREATE TABLE IF NOT EXISTS events (
    id INTEGER PRIMARY KEY,
    ts INTEGER NOT NULL,          -- ms since 1970, set by the Worker
    day TEXT NOT NULL,            -- YYYY-MM-DD (UTC)
    uid TEXT NOT NULL,            -- random id kept in the player's browser
    sid TEXT,                     -- random id for one browser tab session
    type TEXT NOT NULL,           -- visit | start | finish
    quiz TEXT NOT NULL,           -- folder under quizzes/, or home / privacy
    game TEXT,                    -- game id within the quiz
    found INTEGER, wrong INTEGER, total INTEGER, ms INTEGER, gave_up INTEGER,
    device TEXT,                  -- phone | tablet | desktop
    standalone INTEGER,           -- 1 if played from the home-screen app
    country TEXT                  -- two-letter code from Cloudflare, never the IP
  )`,
  'CREATE INDEX IF NOT EXISTS events_day ON events (day)',
  'CREATE INDEX IF NOT EXISTS events_quiz ON events (quiz, type, day)',
  'CREATE INDEX IF NOT EXISTS events_uid ON events (uid, day)',
  // Where visits came from: one row per 'visit' event that began on another site, from a link or in the app
  // (moving between our own pages isn't an arrival).
  `CREATE TABLE IF NOT EXISTS arrivals (
    event_id INTEGER PRIMARY KEY, -- events.id of the visit event
    ts INTEGER NOT NULL,          -- the same as the event's
    day TEXT NOT NULL,
    uid TEXT NOT NULL,
    sid TEXT,
    quiz TEXT NOT NULL,           -- the page they landed on
    ref TEXT NOT NULL,            -- the other site's host name, or direct / app
    tag TEXT                      -- the label on a link we posted (?from=webgames)
  )`,
  'CREATE INDEX IF NOT EXISTS arrivals_day ON arrivals (day)',
  // How each question went in a finished round: one row per 'finish' event that sent its questions.
  // items is JSON, [[name, outcome, typed?], ...] in the quiz's order; outcome is r right, c close enough,
  // w wrong, s skipped, t out of time, m not answered; typed is what the player typed for it that wasn't exactly
  // right (wrong guesses and accepted near-miss spellings, up to 5, 40 characters each). misses is JSON, the
  // wrong guesses in a list quiz, where a guess isn't tied to one question.
  `CREATE TABLE IF NOT EXISTS rounds (
    event_id INTEGER PRIMARY KEY, -- events.id of the finish event
    day TEXT NOT NULL,
    quiz TEXT NOT NULL,
    game TEXT NOT NULL,
    items TEXT NOT NULL,
    misses TEXT
  )`,
  'CREATE INDEX IF NOT EXISTS rounds_game ON rounds (quiz, game, day)',
  // Count it?: wrong answers that players say should have been accepted, once per player for the same answer
  `CREATE TABLE IF NOT EXISTS claims (
    day TEXT NOT NULL,            -- YYYY-MM-DD (UTC)
    uid TEXT NOT NULL,            -- random id kept in the player's browser
    quiz TEXT NOT NULL,
    game TEXT NOT NULL,
    name TEXT NOT NULL,           -- the right answer
    typed TEXT NOT NULL,          -- what the player typed, in lower case
    PRIMARY KEY (quiz, name, typed, uid)
  )`,
  'CREATE INDEX IF NOT EXISTS claims_day ON claims (day)',
  // How everyone did in each game (ingest/compare.js), kept for an hour so it isn't worked out for every round
  `CREATE TABLE IF NOT EXISTS comparisons (
    quiz TEXT NOT NULL,
    game TEXT NOT NULL,
    ts INTEGER NOT NULL,          -- when it was worked out, ms since 1970
    body TEXT NOT NULL,           -- the JSON sent to players: totals only
    PRIMARY KEY (quiz, game)
  )`,
  // Scores on their way to another phone or browser (ingest/move.js), for 24 hours. Not tied to a player's id.
  `CREATE TABLE IF NOT EXISTS moves (
    code TEXT PRIMARY KEY,        -- the code the player types on the other one
    ts INTEGER NOT NULL,          -- ms since 1970
    body TEXT NOT NULL            -- JSON { scores }
  )`,
  'CREATE INDEX IF NOT EXISTS moves_ts ON moves (ts)',
  // Messages from the feedback form (ingest/feedback.js). Not tied to a player's id.
  `CREATE TABLE IF NOT EXISTS feedback (
    id INTEGER PRIMARY KEY,
    ts INTEGER NOT NULL,          -- ms since 1970
    message TEXT NOT NULL,
    email TEXT                    -- only if they asked for a reply
  )`,
  'CREATE INDEX IF NOT EXISTS feedback_ts ON feedback (ts)',
  // The Daily Five: daily games changed or added on the admin page, one row per day. A day with no row is played as it's
  // written in quizzes/five-clues/data.js.
  `CREATE TABLE IF NOT EXISTS five_clues (
    day TEXT PRIMARY KEY,         -- YYYY-MM-DD, the day it's the game (UK time)
    ts INTEGER NOT NULL,          -- when it was changed, ms since 1970
    body TEXT NOT NULL            -- JSON { kind, title, clues, forms, wiki }
  )`,
  // Le Tour 2027 (tour.triv-ia.app): visits to that site, kept apart from the quiz events (ingest/tour.js)
  `CREATE TABLE IF NOT EXISTS tour_events (
    id INTEGER PRIMARY KEY,
    ts INTEGER NOT NULL,          -- ms since 1970, set by the Worker
    day TEXT NOT NULL,            -- YYYY-MM-DD (UTC)
    uid TEXT NOT NULL,            -- random id kept in the reader's browser (not the quiz one)
    sid TEXT,                     -- random id for one browser tab session
    type TEXT NOT NULL,           -- visit | reach | use
    stage INTEGER NOT NULL,       -- 2 | 3
    name TEXT,                    -- the part of the story reached, or the thing used
    device TEXT,                  -- phone | tablet | desktop
    country TEXT                  -- two-letter code from Cloudflare, never the IP
  )`,
  'CREATE INDEX IF NOT EXISTS tour_events_day ON tour_events (day)',
  // Leaderboards (Quiz of the Year): one row per player per board. The player chose to send their score and the
  // name to show; uid is a random id from their browser (kg:lb-id), so each browser has one entry per board.
  `CREATE TABLE IF NOT EXISTS leaderboard (
    board TEXT NOT NULL,          -- e.g. year-2026
    uid TEXT NOT NULL,            -- random id kept in the player's browser
    name TEXT,                    -- what the player chose to show; null until they submit
    halves INTEGER NOT NULL,      -- score in half points (Close enough gives ½)
    total INTEGER NOT NULL,       -- questions in the quiz
    ms INTEGER NOT NULL,          -- time taken
    ts INTEGER NOT NULL,          -- when the score was sent, ms since 1970
    hidden INTEGER NOT NULL DEFAULT 0,  -- 1 takes the entry off the board (admin dashboard)
    PRIMARY KEY (board, uid)
  )`,
  'CREATE INDEX IF NOT EXISTS leaderboard_rank ON leaderboard (board, hidden, halves DESC, ms)',
];

let ready = null;
/** Make sure the table exists (once per Worker instance). */
export function ensureSchema(db) {
  ready ||= db.batch(SCHEMA.map(sql => db.prepare(sql))).catch(err => { ready = null; throw err; });
  return ready;
}
