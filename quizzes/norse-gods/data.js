// Norse mythology: the gods of the Æsir and Vanir, the creatures of the myths, and the nine worlds
// and the things in them. Old Norse spellings are accepted alongside the usual English ones.
//
// An entry: item(name, clue, more, other accepted spellings). Names close enough to be confused
// (Freyr and Freyja) are written with "=" so they must be typed exactly.
import { item } from '../../js/shared/clues.js';

export const PAGES = [
  {
    id: 'gods', title: 'The gods', years: 'Æsir and Vanir', colour: 'blue',
    about: 'The two tribes of gods, at war and then at peace.',
    entries: [
      item('Odin', 'The All-father: wisdom, war and poetry; one-eyed', 'Spear Gungnir', ['Woden', 'Wotan', 'Odinn', 'Othin']),
      item('Frigg', 'Queen of Asgard, wife of Odin; foresight', 'Spindle', ['Frigga']),
      item('Thor', 'Thunder, storms and strength', 'Hammer, goats', ['Thunor', 'Donar']),
      item('Loki', 'Shape-shifting trickster', 'Bound until Ragnarök'),
      item('Baldr', 'Beloved god killed by a dart of mistletoe', 'Son of Odin and Frigg', ['Balder', 'Baldur']),
      item('Tyr', 'War and justice; lost a hand to a wolf', 'One-handed', ['Tiw', 'Tiwaz']),
      item('Heimdall', 'Watchman of the gods, guarding the bridge', 'Horn Gjallarhorn', ['Heimdallr', 'Heimdal']),
      item('Freyja', 'Love, beauty, gold and magic', 'Chariot drawn by cats', ['=Freyja', '=Freya', '=Frejya', '=Freja']),
      item('Freyr', 'Fertility, sunshine and rain; Freyja’s brother', 'Golden boar', ['=Freyr', '=Frey', '=Frei']),
      item('Njord', 'The sea, wind and wealth; father of Freyr and Freyja', 'Ships', ['Njordr', 'Njorth']),
      item('Bragi', 'Poetry and eloquence', 'Runes on his tongue'),
      item('Idun', 'Keeper of the apples of youth', 'Apples', ['Idunn', 'Iduna', 'Ithun']),
      item('Sif', 'Thor’s wife, famous for her golden hair', 'Golden hair'),
      item('Hel', 'Ruler of the realm of the dead', 'Half living, half dead', ['Hela']),
      item('Hodr', 'Blind god tricked into killing his brother', 'Blind', ['Hod', 'Hoder', 'Hodur', 'Hoth']),
      item('Vidar', 'Silent god who avenges Odin at the end', 'Thick shoe', ['Vidarr', 'Vithar']),
      item('Skadi', 'Giantess of winter, skiing and the hunt', 'Skis, bow', ['Skathi', 'Skade']),
    ],
  },
  {
    id: 'creatures', title: 'Creatures and beings', years: 'Giants, monsters, beasts', colour: 'red',
    about: 'The monsters, beasts and spirits of the myths.',
    entries: [
      item('Fenrir', 'Monstrous wolf, chained by the gods', 'Son of Loki', ['Fenris', 'Fenris Wolf', 'Fenrisulfr']),
      item('Jörmungandr', 'Serpent that encircles the world of men', 'Son of Loki', ['Jormungandr', 'Jormungand', 'Midgard Serpent', 'World Serpent', 'Midgard Snake']),
      item('Sleipnir', 'Odin’s eight-legged horse', 'Child of Loki'),
      item('Huginn and Muninn', 'Odin’s two ravens, Thought and Memory', 'Fly the world each day', ['Hugin and Munin', 'Huginn', 'Muninn', 'Hugin', 'Munin']),
      item('Valkyries', 'Choose who dies in battle, and carry them to Odin', 'Shield-maidens', ['Valkyrie', 'Valkyrjur']),
      item('Ymir', 'First giant, whose body became the world', 'Slain by Odin and his brothers'),
      item('Níðhöggr', 'Dragon gnawing at the roots of the world tree', 'The corpse-tearer', ['Nidhogg', 'Nidhoggr', 'Nidhug']),
      item('Ratatoskr', 'Squirrel carrying insults up and down the tree', 'Runs between eagle and dragon', ['Ratatosk']),
      item('Surtr', 'Fire giant who will set the world alight', 'Flaming sword', ['Surt', 'Surtur']),
      item('Norns', 'Three women who weave the fate of all', 'At the well of Urd', ['Norn', 'Nornir']),
    ],
  },
  {
    id: 'worlds', title: 'Worlds and wonders', years: 'The nine worlds', colour: 'teal',
    about: 'The cosmos round the world tree, and the end of all things.',
    entries: [
      item('Yggdrasil', 'The great ash tree joining the nine worlds', 'World tree', ['Yggdrasill']),
      item('Asgard', 'Home of the Æsir', 'Realm of the gods', ['Asgardr', 'Asgarth']),
      item('Midgard', 'The world of humans', 'Middle earth', ['Midgardr', 'Midgarth']),
      item('Jotunheim', 'Land of the giants', 'Home of the jötnar', ['Jotunheimr', 'Jötunheim']),
      item('Muspelheim', 'Realm of fire', 'Home of the fire giants', ['Muspell', 'Muspelheimr', 'Muspellsheimr']),
      item('Niflheim', 'Realm of ice and mist', 'The primordial cold', ['Niflheimr']),
      item('Valhalla', 'Odin’s hall of warriors slain in battle', 'Roofed with shields', ['Valhöll', 'Valholl']),
      item('Bifröst', 'Burning rainbow bridge to the gods', 'Guarded by Heimdall', ['Bifrost', 'Bilröst', 'Bilrost']),
      item('Mjölnir', 'Thor’s hammer', 'Always returns to his hand', ['Mjolnir', 'Mjollnir']),
      item('Ragnarök', 'The final battle and the death of the gods', 'Twilight of the gods', ['Ragnarok', 'Ragnarøk', 'Gotterdammerung']),
    ],
  },
];
