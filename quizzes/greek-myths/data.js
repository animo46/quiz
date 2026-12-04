// Greek mythology: heroes, monsters, mortals and the Trojan War. The gods have their own quiz.
// The clue is what each is best known for.
//
// An entry: item(name, clue, '', other accepted spellings). Groups of creatures (Sirens, Harpies)
// accept the singular too.
import { item } from '../../js/shared/clues.js';

export const PAGES = [
  {
    id: 'heroes', title: 'Heroes', years: 'Labours and quests', colour: 'blue',
    about: 'Demigods and adventurers, and their great deeds.',
    entries: [
      item('Heracles', 'Performed twelve labours', '', ['Hercules', 'Herakles']),
      item('Perseus', 'Cut off Medusa’s head'),
      item('Theseus', 'Killed the Minotaur in the labyrinth'),
      item('Jason', 'Led the Argonauts to the Golden Fleece'),
      item('Bellerophon', 'Rode Pegasus to kill the Chimera', '', ['Bellerophontes']),
      item('Orpheus', 'Musician who went to the underworld for Eurydice'),
      item('Atalanta', 'Huntress who lost a race by chasing golden apples', '', ['Atalante']),
      item('Cadmus', 'Founded Thebes, sowing a dragon’s teeth', '', ['Kadmos']),
    ],
  },
  {
    id: 'monsters', title: 'Monsters and creatures', years: 'Beasts of legend', colour: 'red',
    about: 'The beasts the heroes faced.',
    entries: [
      item('Medusa', 'A Gorgon whose gaze turned people to stone', '', ['Medousa']),
      item('Minotaur', 'Half man, half bull, kept in the labyrinth', '', ['The Minotaur', 'Minotauros']),
      item('Cerberus', 'Three-headed dog guarding the underworld', '', ['Kerberos']),
      item('Hydra', 'Serpent that grew two heads for every one cut off', '', ['Lernaean Hydra']),
      item('Chimera', 'Fire-breathing mix of lion, goat and serpent', '', ['Chimaera', 'Khimaira']),
      item('Pegasus', 'Winged horse, sprung from Medusa’s neck', '', ['Pegasos']),
      item('Polyphemus', 'Cyclops blinded by Odysseus', '', ['Cyclops', 'Polyphemos']),
      item('Sphinx', 'Set riddles outside Thebes until Oedipus answered'),
      item('Scylla', 'Six-headed sea monster opposite the whirlpool', '', ['Skylla']),
      item('Charybdis', 'Whirlpool that swallowed ships whole', '', ['Kharybdis']),
      item('Sirens', 'Lured sailors to their deaths with their song', '', ['Siren', 'Seirenes']),
      item('Harpies', 'Winged snatchers who tormented King Phineus', '', ['Harpy', 'Harpies']),
      item('Centaurs', 'Half man, half horse', '', ['Centaur', 'Kentauroi']),
    ],
  },
  {
    id: 'mortals', title: 'Mortals and their fates', years: 'Warnings and punishments', colour: 'teal',
    about: 'Cautionary tales of pride, curiosity and the anger of the gods.',
    entries: [
      item('Pandora', 'Opened the jar that let evil into the world'),
      item('Daedalus', 'Master craftsman who built the labyrinth', '', ['Daidalos']),
      item('Icarus', 'Flew too close to the sun on wings of wax', '', ['Ikaros']),
      item('Narcissus', 'Fell in love with his own reflection', '', ['Narkissos']),
      item('Echo', 'Nymph who could only repeat the words of others'),
      item('Midas', 'Everything he touched turned to gold', '', ['King Midas']),
      item('Sisyphus', 'Doomed to roll a boulder uphill for ever', '', ['Sisyphos']),
      item('Tantalus', 'Food and water for ever just out of reach', '', ['Tantalos']),
      item('Oedipus', 'Unknowingly killed his father and married his mother', '', ['Oidipous']),
      item('Arachne', 'Weaver turned into a spider by Athena'),
    ],
  },
  {
    id: 'troy', title: 'Troy and the Odyssey', years: 'The Iliad and the Odyssey', colour: 'yellow',
    about: 'The ten-year war for Helen, and the long voyage home.',
    entries: [
      item('Helen', 'Her abduction launched a thousand ships', '', ['Helen of Troy', 'Helen of Sparta']),
      item('Paris', 'Trojan prince who judged the goddesses’ beauty contest', '', ['Alexander', 'Alexandros']),
      item('Menelaus', 'King of Sparta; Helen’s husband', '', ['Menelaos']),
      item('Agamemnon', 'King of Mycenae, commander of the Greeks'),
      item('Achilles', 'Greatest of the Greeks, vulnerable only at the heel', '', ['Achilleus']),
      item('Patroclus', 'Killed wearing Achilles’ armour', '', ['Patroklos']),
      item('Hector', 'Trojan champion, killed by Achilles', '', ['Hektor']),
      item('Priam', 'King of Troy', '', ['Priamos']),
      item('Cassandra', 'Prophetess cursed never to be believed', '', ['Kassandra']),
      item('Aeneas', 'Fled burning Troy; ancestor of the Romans', '', ['Aineias']),
      item('Odysseus', 'Took ten years to sail home to Ithaca', '', ['Ulysses']),
      item('Circe', 'Sorceress who turned sailors into pigs', '', ['Kirke']),
      item('Penelope', 'Wove and unwove a shroud to keep suitors waiting'),
    ],
  },
];
