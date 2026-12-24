// Learn the bones: each marked on the quiz's drawing, and what to know about it. ?of= is the drawing: skeleton, skull, hand
// or foot, as in quizzes/bones/games.js.
import { GAMES } from '../../quizzes/bones/games.js';
import { el } from '../../js/shared/learn.js';
import { startTopic } from '../../js/shared/learn-topic.js';
import { startMap } from '../../js/shared/learn-map.js';
import { BONES } from './data.js';

const link = (href, text) => Object.assign(el('a', '', text), { href, target: '_blank', rel: 'noopener' });
const of = new URLSearchParams(location.search).get('of');
const game = GAMES.find(g => g.id === of) || GAMES[0];
const { MAP } = await import(`../../quizzes/bones/maps/${game.map}.js`);
const group = { title: game.title };
const items = game.items.map(b => ({ ...b, ...BONES[b.code], id: b.code, group }));

startTopic({
  quiz: 'bones', title: game.title, label: 'Where the bone is', items, ends: false,
  draw(picture, all, go) {
    picture.classList.add('map-box', 'bones-box');
    const drawn = startMap(picture, { go });
    drawn.use(MAP, { areas: true });
    return b => drawn.show({ id: b.code, label: b.name, about: `Drawing with the ${b.name} marked` });
  },
  under: b => b.forms.find(f => / |bone|blade|cap/i.test(f) && !f.startsWith(b.name.split(' ')[0])), side: () => '',
  facts: b => [['How many', b.count], ['Meets', b.meets], ['The name', b.means]],
  wiki: b => b.wiki,
  note: ['Drawn from ', link('https://dbarchive.biosciencedbc.jp/en/bodyparts3d/desc.html', 'BodyParts3D'), ', © The Database Center for Life Science, ', link('https://creativecommons.org/licenses/by-sa/2.1/jp/deed.en', 'CC BY-SA 2.1 Japan'), '.'],
});
