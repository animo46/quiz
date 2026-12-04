// The gods of ancient Rome: the Dii Consentes (the twelve great gods, matched with the Olympians), and
// the many other gods of Roman religion. The Greek counterpart, where there is one, is shown as a clue.
//
// An entry: item(name, clue, 'Greek: …', other accepted spellings).
import { item } from '../../js/shared/clues.js';

export const PAGES = [
  {
    id: 'dii-consentes', title: 'The Dii Consentes', years: 'The twelve great gods', colour: 'red',
    about: 'Six gods and six goddesses, honoured with gilded statues in the Forum.',
    entries: [
      item('Jupiter', 'King of the gods; the sky and thunder', 'Greek: Zeus', ['Jove', 'Iuppiter', 'Jupiter Optimus Maximus']),
      item('Juno', 'Queen of the gods; marriage and women', 'Greek: Hera', ['Iuno']),
      item('Neptune', 'The sea and horses', 'Greek: Poseidon', ['Neptunus']),
      item('Ceres', 'Grain, agriculture and fertility', 'Greek: Demeter'),
      item('Minerva', 'Wisdom, crafts and strategy', 'Greek: Athena'),
      item('Apollo', 'Music, healing and prophecy', 'Greek: Apollo'),
      item('Diana', 'The hunt, the moon and childbirth', 'Greek: Artemis'),
      item('Mars', 'War; father of Romulus and Remus', 'Greek: Ares'),
      item('Venus', 'Love and beauty', 'Greek: Aphrodite'),
      item('Vulcan', 'Fire and the forge', 'Greek: Hephaestus', ['Vulcanus', 'Volcanus']),
      item('Mercury', 'Messenger of the gods; trade and travel', 'Greek: Hermes', ['Mercurius']),
      item('Vesta', 'The hearth, tended by her Virgins', 'Greek: Hestia'),
    ],
  },
  {
    id: 'other-gods', title: 'The other gods', years: 'Rome’s wider pantheon', colour: 'blue',
    about: 'Gods of the underworld, the heavens, the fields and the home.',
    entries: [
      item('Pluto', 'King of the underworld', 'Greek: Hades', ['Dis', 'Dis Pater', 'Orcus']),
      item('Bacchus', 'Wine and revelry', 'Greek: Dionysus', ['Liber', 'Liber Pater']),
      item('Cupid', 'Desire; son of Venus', 'Greek: Eros', ['Amor']),
      item('Saturn', 'Agriculture and time; his festival is in December', 'Greek: Cronus', ['Saturnus']),
      item('Janus', 'Beginnings, doorways and endings; two faces', 'No Greek equivalent', ['Ianus']),
      item('Proserpina', 'Queen of the underworld', 'Greek: Persephone', ['Proserpine']),
      item('Aurora', 'The dawn', 'Greek: Eos'),
      item('Sol', 'The sun', 'Greek: Helios', ['Sol Invictus']),
      item('Luna', 'The moon', 'Greek: Selene'),
      item('Faunus', 'The forest, fields and flocks', 'Greek: Pan'),
      item('Fortuna', 'Luck and fortune', 'Greek: Tyche'),
      item('Victoria', 'Victory', 'Greek: Nike'),
      item('Terra', 'The earth', 'Greek: Gaia', ['Tellus', 'Terra Mater']),
      item('Caelus', 'The sky', 'Greek: Uranus', ['Coelus']),
      item('Somnus', 'Sleep', 'Greek: Hypnos'),
      item('Bellona', 'War; sister or wife of Mars', 'Greek: Enyo'),
      item('Flora', 'Flowers and spring', 'Greek: Chloris'),
      item('Quirinus', 'The deified Romulus, founder of Rome', 'No Greek equivalent'),
      item('Lares', 'Guardian spirits of the household', 'No Greek equivalent', ['Lar', 'Lares Familiares']),
    ],
  },
];
