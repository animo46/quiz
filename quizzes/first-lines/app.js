// First Lines: name the novel or poem from how it begins. Ten a round (js/shared/rounds.js). The first line is worth
// three points; what it's about and who wrote it cost a point each. A wrong guess shows the next clue.
import { WORKS } from './data.js';
import { drawClues } from '../../js/shared/three-clues.js';
import { createResults } from '../../js/shared/results.js';
import { startRounds } from '../../js/shared/rounds.js';

const LABELS = ['The first line', 'What it’s about', 'Who wrote it, and when'];
const draw = (box, e, stage) => drawClues(box, e, stage, LABELS);

startRounds({
  title: 'First Lines',
  intro: 'Each one starts with its opening line. Name the novel or poem. There are ten in a round.',
  back: '../../?c=arts', backLabel: 'Arts and Culture quizzes',
  featureTitle: 'Name the Novel or Poem',
  featureText: 'Three points from the first line alone. Each extra clue, or a wrong guess, costs a point.',
  game: 'round-10', gameName: 'First Lines', round: 10,
  entries: WORKS,
  word: 'line', words: 'lines',
  results: createResults('quiz:first-lines:results'),
  wiki: e => e.wiki,
  stages: 3,
  worth: stage => 3 - stage,
  heading: stage => `Which book or poem? For ${3 - stage} ${stage === 2 ? 'point' : 'points'}`,
  question: draw,
  more: stage => ['Show what it’s about', 'Show who wrote it', 'Show the answer'][stage],
  keepGuessing: true,
  answer(box, e) { draw(box, e, 2); },
});
