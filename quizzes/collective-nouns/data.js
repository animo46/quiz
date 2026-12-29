// Collective nouns: the word for a group of animals. The clue is the animal, the answer the group's name. Many of
// these began as the "terms of venery" in 15th-century books on hunting and manners, such as the Book of St Albans
// (1486); some are still in everyday use, others were half a joke even then.
//
// An entry: group(collective noun, the animals, a line underneath, other accepted answers). "A murder of crows" is
// accepted as well as "murder". Where an animal has two well-known names, both are accepted, as long as neither is
// the answer for another animal in the quiz.
import { item } from '../../js/shared/clues.js';

const group = (noun, animals, sub = '', forms = []) =>
  item(noun, `A … of ${animals}`, sub, [noun, ...forms, ...[noun, ...forms].map(f => `${f} of ${animals.replace(/ \(.*\)$/, '')}`)]);

export const PAGES = [
  {
    id: 'birds', title: 'Birds', years: '18 groups', colour: 'blue',
    entries: [
      group('Murder', 'crows', 'Crows were long thought to be birds of ill omen'),
      group('Parliament', 'owls', 'Owls have stood for wisdom since ancient Athens'),
      group('Murmuration', 'starlings', 'Thousands of them swooping as one at dusk'),
      group('Exaltation', 'larks', 'Larks sing as they climb high into the sky'),
      group('Flamboyance', 'flamingos', 'A modern name, for a very pink bird', ['Stand']),
      group('Unkindness', 'ravens', 'From an old belief that ravens abandon their young'),
      group('Skein', 'geese (in flight)', 'The same word as a loose coil of wool'),
      group('Gaggle', 'geese (on the ground)', 'From the noise they make'),
      group('Charm', 'finches', 'From an Old English word for the chatter of birds'),
      group('Waddle', 'penguins (on land)', 'At sea they’re a raft', ['Parcel', 'Colony', 'Rookery', 'Huddle']),
      group('Covey', 'partridges', 'From the Old French for a brood'),
      group('Paddling', 'ducks (on the water)', 'In the air they’re a team'),
      group('Muster', 'peacocks', 'A peacock fans out its tail to show off', ['Ostentation']),
      group('Siege', 'herons', 'They stand still at the water’s edge, waiting', ['Sedge']),
      group('Convocation', 'eagles', 'A word for a gathering of the clergy'),
      group('Rafter', 'turkeys', 'Turkeys were kept in barns'),
      group('Descent', 'woodpeckers', 'They drum on trees to find food and call to a mate'),
      group('Deceit', 'lapwings', 'A lapwing pretends to have a broken wing to lure enemies from its nest', ['Desert']),
    ],
  },
  {
    id: 'mammals', title: 'Mammals', years: '20 groups', colour: 'yellow',
    entries: [
      group('Pride', 'lions', 'Usually a few males with many females and their cubs'),
      group('Pack', 'wolves', 'Usually a family: a breeding pair and their young'),
      group('Cackle', 'hyenas', 'From the laughing call of the spotted hyena'),
      group('Leap', 'leopards', 'Leopards are rarely seen together', ['Leep']),
      group('Shrewdness', 'apes', 'Apes were once thought to be cunning copycats'),
      group('Sleuth', 'bears', 'An old word for a track or trail', ['Sloth']),
      group('Cete', 'badgers', 'Possibly from the Latin for a meeting'),
      group('Business', 'ferrets', 'Ferrets were once kept for catching rabbits', ['Busyness']),
      group('Skulk', 'foxes', 'Foxes slink about at night', ['Leash']),
      group('Tower', 'giraffes', 'Some stand over five metres tall'),
      group('Crash', 'rhinoceroses', 'They can charge at about 50 km an hour'),
      group('Dazzle', 'zebras', 'The stripes make it hard to pick one out', ['Zeal']),
      group('Mob', 'kangaroos', 'The Australian word for a crowd'),
      group('Bloat', 'hippopotamuses', 'They spend their days wallowing in rivers and lakes'),
      group('Clowder', 'cats', 'An old form of clutter', ['Glaring']),
      group('Kindle', 'kittens', 'From an old word for giving birth', ['Litter']),
      group('Romp', 'otters (on land)', 'In the water they’re a raft'),
      group('Labour', 'moles', 'They dig tunnels for most of their lives', ['Labor']),
      group('Prickle', 'porcupines', 'Each has thousands of sharp quills'),
      group('Conspiracy', 'lemurs', 'Lemurs come only from Madagascar'),
    ],
  },
  {
    id: 'others', title: 'Fish, insects and reptiles', years: '12 groups', colour: 'red',
    entries: [
      group('Shiver', 'sharks', 'Not, as you might think, a school'),
      group('Smack', 'jellyfish', 'Most jellyfish are almost entirely water', ['Bloom']),
      group('Shoal', 'fish', 'Swimming together keeps them safer from predators', ['School']),
      group('Pod', 'dolphins', 'Usually a few to a dozen; many pods together are a superpod'),
      group('Swarm', 'bees', 'When the queen leaves home with half the colony', ['Hive']),
      group('Plague', 'locusts', 'One of the ten plagues of Egypt in the Book of Exodus'),
      group('Kaleidoscope', 'butterflies', 'A modern name, for their bright wings', ['Flutter', 'Rabble']),
      group('Knot', 'toads', 'Males cling on to females in tangled balls'),
      group('Army', 'frogs', 'A different word from the one for toads'),
      group('Bask', 'crocodiles', 'They lie in the sun to warm up'),
      group('Quiver', 'cobras', 'The same word as a case for arrows'),
      group('Rhumba', 'rattlesnakes', 'The name of a Cuban dance', ['Rumba']),
    ],
  },
];
