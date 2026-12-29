// Every game on the site, for the pages about all of them: { quiz, game, title, category, href }. `game` is the id its
// results are saved under. News quizzes are left out: they come and go, and each month's is a game of its own.

import { QUIZZES } from '../registry.js';
import { CATEGORIES } from '../../quizzes/flags/data.js';
import { SECTIONS as MAP_SECTIONS, gamesIn } from '../../quizzes/map/games.js';
import { MAPS as OVERLAND } from '../../quizzes/overland/routes.js';
import { GAMES as BATTLES } from '../../quizzes/battles/games.js';
import { GAMES as BONES } from '../../quizzes/bones/games.js';

// Quizzes with more than the full game (and Hard Mode): [game id, title, its page if not the quiz's own]
const GAMES = {
  flags: CATEGORIES.flatMap(c => (c.id === 'sov' ? [['sov-all', c.label], ['sov-quick', 'Quick 30']] : [[c.id, c.label]])),
  map: MAP_SECTIONS.flatMap(s => gamesIn(s).map(g => [g.id, g.name || g.title, `quizzes/map/?s=${s.id}`])),
  battles: BATTLES.map(g => [g.id, `Famous Battles · ${g.title}`]),
  bones: BONES.map(g => [g.id, g.name]),
  overland: OVERLAND.map(m => [m.id, m.title]),
  'five-clues': [['questions', 'The Daily Five']],
  shakespeare: [['questions', 'Shakespeare’s Plays']],
  'best-pictures': [['questions', 'Best Picture Winners']],
  novels: [['questions', 'Classic Novels']],
  films: [['questions', 'Name the Film']],
  'tv-shows': [['questions', 'Name the TV Show']],
  operas: [['questions', 'Operas']],
  tunes: [['round-10', 'Name the Tune']],
  artworks: [['round-10', 'Famous Artworks']],
  birds: [['round-10', 'Name the Bird']],
  fish: [['round-10', 'Name the Fish']],
  plants: [['round-10', 'Name the Plant']],
  discoveries: [['round-10', 'Great Discoveries']],
  'first-lines': [['round-10', 'First Lines']],
  'wiki-guesser': [['round-10', 'Hard'], ['science-10', 'Science'], ['sport-10', 'Sport'], ['news-10', 'In the News']],
};

const gamesOf = quiz => GAMES[quiz.id]
  || [['all', quiz.title], ...(quiz.hard ? [['hard', `${quiz.title} · Hard Mode`]] : []),
    ...(quiz.veryHard ? [['very-hard', `${quiz.title} · Very Hard Mode`]] : [])];

/** The home page's quizzes and categories, each with its games. */
export const SECTIONS = QUIZZES.filter(q => !q.banner).map(entry => ({
  id: entry.id,
  title: entry.title,
  colour: entry.colour,
  games: (entry.quizzes || [entry]).flatMap(quiz => gamesOf(quiz)
    .map(([game, title, href = quiz.href]) => ({ quiz: quiz.id, game, title, category: entry.id, href }))),
}));
