// The gods of ancient Greece: the Twelve Olympians (in the usual list, with Dionysus rather than Hestia),
// the other gods, and the Titans and primordial beings who came before them.
//
// An entry: item(name, clue, symbols, other accepted spellings). The clue is what the god ruled; the
// symbols are shown under it.
import { item } from '../../js/shared/clues.js';

export const PAGES = [
  {
    id: 'olympians', title: 'The Twelve Olympians', years: 'Mount Olympus', colour: 'blue',
    about: 'The great gods who ruled from Mount Olympus.',
    entries: [
      item('Zeus', 'King of the gods; the sky and thunder', 'Thunderbolt, eagle'),
      item('Hera', 'Queen of the gods; marriage and family', 'Peacock, cow'),
      item('Poseidon', 'The sea, earthquakes and horses', 'Trident'),
      item('Demeter', 'The harvest, grain and fertile earth', 'Wheat sheaf, torch'),
      item('Athena', 'Wisdom, crafts and strategy in war', 'Owl, olive tree', ['Athene', 'Pallas Athena']),
      item('Apollo', 'Music, poetry, healing and prophecy', 'Lyre, laurel', ['Apollon']),
      item('Artemis', 'The hunt, the wild and the moon', 'Bow, deer'),
      item('Ares', 'War, violence and bloodshed', 'Spear, helmet'),
      item('Aphrodite', 'Love and beauty', 'Dove, scallop shell'),
      item('Hephaestus', 'Fire, the forge and metalwork', 'Hammer, anvil', ['Hephaistos']),
      item('Hermes', 'Messenger of the gods; travellers and thieves', 'Winged sandals, caduceus'),
      item('Dionysus', 'Wine, revelry and the theatre', 'Grapevine, thyrsus', ['Dionysos']),
    ],
  },
  {
    id: 'other-gods', title: 'The other gods', years: 'Underworld, sky and earth', colour: 'red',
    about: 'Gods of the underworld, the heavens and everyday life.',
    entries: [
      item('Hades', 'King of the underworld', 'Helm of invisibility, Cerberus', ['Haides']),
      item('Hestia', 'The hearth and the home', 'The hearth fire'),
      item('Persephone', 'Queen of the underworld; returns each spring', 'Pomegranate', ['Kore', 'Proserpina']),
      item('Eros', 'Desire; the son of Aphrodite', 'Bow and arrows'),
      item('Nike', 'Victory', 'Wings, laurel wreath'),
      item('Hecate', 'Magic, witchcraft and crossroads', 'Twin torches, keys', ['Hekate']),
      item('Helios', 'The sun, driven across the sky in a chariot', 'Chariot of the sun', ['Helius']),
      item('Selene', 'The moon', 'Crescent moon'),
      item('Eos', 'The dawn', 'Rosy fingers, saffron robe'),
      item('Pan', 'Shepherds, flocks and the wild; half goat', 'Pan pipes'),
      item('Iris', 'The rainbow; messenger of Hera', 'Rainbow, wings'),
      item('Hebe', 'Youth; cupbearer to the gods', 'Cup'),
      item('Asclepius', 'Medicine and healing', 'Staff with a serpent', ['Asklepios', 'Aesculapius']),
      item('Nemesis', 'Retribution for arrogance', 'Sword, scales'),
      item('Tyche', 'Fortune and luck', 'Wheel, cornucopia'),
      item('Hypnos', 'Sleep; twin brother of Death', 'Poppies', ['Hypnus']),
      item('Thanatos', 'Death; twin brother of Sleep', 'Sword, inverted torch'),
      item('Morpheus', 'Dreams', 'Wings'),
    ],
  },
  {
    id: 'titans', title: 'Titans and primordials', years: 'Before the Olympians', colour: 'teal',
    about: 'The first beings, and the Titans the Olympians overthrew.',
    entries: [
      item('Chaos', 'The void before creation', 'The gap'),
      item('Gaia', 'Mother Earth', 'Fruit, earth', ['Gaea', 'Ge']),
      item('Uranus', 'The sky; first ruler of the cosmos', 'Starry sky', ['Ouranos']),
      item('Tartarus', 'The abyss beneath the underworld', 'The pit', ['Tartaros']),
      item('Nyx', 'Night', 'Dark wings', ['Nux']),
      item('Cronus', 'Leader of the Titans, who swallowed his children', 'Sickle', ['Kronos', 'Cronos']),
      item('Rhea', 'Mother of the Olympians', 'Lions', ['Rheia']),
      item('Oceanus', 'The great river encircling the world', 'Serpent tail', ['Okeanos']),
      item('Hyperion', 'Light; father of the sun, moon and dawn', 'Sun'),
      item('Themis', 'Divine law and order', 'Scales'),
      item('Mnemosyne', 'Memory; mother of the Muses', ''),
      item('Prometheus', 'Stole fire from the gods for mankind', 'Fire, an eagle at his liver'),
      item('Atlas', 'Condemned to hold up the sky', 'The heavens on his shoulders'),
    ],
  },
];
