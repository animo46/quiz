// Every game on the site, for the pages about all of them: { quiz, game, title, category, href }. `game` is the id its
// results are saved under. News quizzes are left out: they come and go, and each month's is a game of its own.

import { QUIZZES } from '../registry.js';
import { CATEGORIES } from '../../quizzes/flags/data.js';
import { GAMES as MAP_GAMES, TABS } from '../../quizzes/map/games.js';
import { MAPS as OVERLAND } from '../../quizzes/overland/routes.js';
import { GAMES as BATTLES } from '../../quizzes/battles/games.js';

// Quizzes with more than the full game (and Hard Mode): [game id, title]
const GAMES = {
  flags: CATEGORIES.flatMap(c => (c.id === 'sov' ? [['sov-all', c.label], ['sov-quick', 'Quick 30']] : [[c.id, c.label]])),
  map: TABS.flatMap(tab => MAP_GAMES.filter(g => g.region === tab.id)
    .map(g => [g.id, g.group === 'regions' ? g.title : `${tab.title} · ${g.title}`])),
  battles: BATTLES.map(g => [g.id, `Famous Battles · ${g.title}`]),
  overland: OVERLAND.map(m => [m.id, m.title]),
  'five-clues': [['questions', 'Five Clues']],
  artworks: [['round-10', 'Famous Artworks']],
  'wiki-guesser': [['round-10', 'Hard'], ['science-10', 'Science'], ['sport-10', 'Sport'], ['news-10', 'In the News']],
};

const gamesOf = quiz => GAMES[quiz.id]
  || [['all', quiz.title], ...(quiz.hard ? [['hard', `${quiz.title} · Hard Mode`]] : [])];

/** The home page's quizzes and categories, each with its games. */
export const SECTIONS = QUIZZES.filter(q => !q.banner).map(entry => ({
  id: entry.id,
  title: entry.title,
  colour: entry.colour,
  games: (entry.quizzes || [entry]).flatMap(quiz => gamesOf(quiz)
    .map(([game, title]) => ({ quiz: quiz.id, game, title, category: entry.id, href: quiz.href }))),
}));
