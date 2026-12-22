// The periodic table: all 118 elements in order, each with its symbol and a line shown once it's named.
//
// The table follows IUPAC's layout with lanthanum to ytterbium and actinium to nobelium in the two rows at
// the bottom, so that every row of groups 3 to 12 is full. Pages (for the results and the colours) are the
// parts of the table: groups 1 and 2, 3 to 12, 13 to 18, and the bottom two rows.
//
// An entry: [name, symbol, fact, other accepted spellings]. A form starting with "=" must be typed exactly
// (Erbium is one letter from Terbium; Cerium one from Curium and Cesium).

const ELEMENTS = [
  ['Hydrogen', 'H', 'The lightest element, and the most common in the universe'],
  ['Helium', 'He', 'Found in the Sun’s light before it was found on Earth'],
  ['Lithium', 'Li', 'The lightest metal, used in rechargeable batteries'],
  ['Beryllium', 'Be', 'Part of emeralds, and of the James Webb telescope’s mirrors'],
  ['Boron', 'B', 'Makes glass that can go from fridge to oven'],
  ['Carbon', 'C', 'Diamond and graphite are both made of it'],
  ['Nitrogen', 'N', 'About 78% of the air'],
  ['Oxygen', 'O', 'About 21% of the air, and what fires need to burn'],
  ['Fluorine', 'F', 'The most reactive element of all'],
  ['Neon', 'Ne', 'Glows orange-red in signs'],
  ['Sodium', 'Na', 'Its symbol comes from its Latin name, natrium'],
  ['Magnesium', 'Mg', 'Burns with a brilliant white light'],
  ['Aluminium', 'Al', 'The most common metal in the Earth’s crust', ['Aluminum']],
  ['Silicon', 'Si', 'What computer chips are made from'],
  ['Phosphorus', 'P', 'Discovered in 1669 by boiling down urine', ['Phosphorous']],
  ['Sulfur', 'S', 'Brimstone, in the Bible', ['Sulphur']],
  ['Chlorine', 'Cl', 'Keeps swimming pools clean'],
  ['Argon', 'Ar', 'Its name is Greek for lazy: it hardly reacts with anything'],
  ['Potassium', 'K', 'Bananas are known for it; its symbol comes from kalium'],
  ['Calcium', 'Ca', 'In bones, teeth, chalk and limestone'],
  ['Scandium', 'Sc', 'Named after Scandinavia'],
  ['Titanium', 'Ti', 'As strong as many steels but much lighter; used in hip joints'],
  ['Vanadium', 'V', 'Named after Vanadís, another name for the goddess Freyja'],
  ['Chromium', 'Cr', 'Makes steel stainless, and rubies red'],
  ['Manganese', 'Mn', 'Added to nearly all steel to make it tougher'],
  ['Iron', 'Fe', 'Most of the Earth’s core; its symbol comes from ferrum'],
  ['Cobalt', 'Co', 'Known for its blue, and named after goblins in German mines'],
  ['Nickel', 'Ni', 'The US five-cent coin is named after it'],
  ['Copper', 'Cu', 'Turns green with age, as on the Statue of Liberty'],
  ['Zinc', 'Zn', 'Coats iron to stop it rusting'],
  ['Gallium', 'Ga', 'A metal that melts in your hand'],
  ['Germanium', 'Ge', 'Named after its discoverer’s country; made the first transistor'],
  ['Arsenic', 'As', 'A poisoner’s favourite in detective stories'],
  ['Selenium', 'Se', 'Named after the Moon; Brazil nuts are full of it'],
  ['Bromine', 'Br', 'One of two elements that are liquid at room temperature'],
  ['Krypton', 'Kr', 'Shares its name with Superman’s home planet'],
  ['Rubidium', 'Rb', 'Its name is from the Latin for deep red'],
  ['Strontium', 'Sr', 'Named after a Scottish village; makes fireworks red'],
  ['Yttrium', 'Y', 'One of four elements named after Ytterby, a village in Sweden'],
  ['Zirconium', 'Zr', 'Its compound makes fake diamonds'],
  ['Niobium', 'Nb', 'Named after Niobe of Greek myth; used in the magnets of MRI scanners'],
  ['Molybdenum', 'Mo', 'Its name comes from the Greek for lead, which its ore was mistaken for'],
  ['Technetium', 'Tc', 'The first element to be made artificially'],
  ['Ruthenium', 'Ru', 'Named from a Latin name for Russia and its neighbours'],
  ['Rhodium', 'Rh', 'Rarer than gold, and used in catalytic converters'],
  ['Palladium', 'Pd', 'Named after the asteroid Pallas'],
  ['Silver', 'Ag', 'The best conductor of electricity of any element'],
  ['Cadmium', 'Cd', 'Gives artists their bright yellows and reds'],
  ['Indium', 'In', 'In the see-through layer that makes touchscreens work'],
  ['Tin', 'Sn', 'Mixed with copper to make bronze'],
  ['Antimony', 'Sb', 'Its symbol comes from stibium, ground up for eye make-up in ancient Egypt'],
  ['Tellurium', 'Te', 'Named after the Earth; gives people who handle it garlic breath'],
  ['Iodine', 'I', 'Turns straight to a purple vapour when heated gently'],
  ['Xenon', 'Xe', 'Used in bright car headlights; its name is Greek for stranger'],
  ['Caesium', 'Cs', 'Its vibrations define the second', ['=Caesium', '=Cesium', '=Ceasium']],
  ['Barium', 'Ba', 'Swallowed as a meal before some X-rays'],
  ['Lanthanum', 'La', 'The element that gives the lanthanides their name'],
  ['Cerium', 'Ce', 'The most common rare earth; makes the sparks in a lighter flint', ['=Cerium']],
  ['Praseodymium', 'Pr', 'Its name means green twin'],
  ['Neodymium', 'Nd', 'Makes the strongest permanent magnets'],
  ['Promethium', 'Pm', 'Named after the Titan who stole fire'],
  ['Samarium', 'Sm', 'Named after a mineral, which was named after a Russian mine official'],
  ['Europium', 'Eu', 'Named after a continent, and glows on its banknotes'],
  ['Gadolinium', 'Gd', 'Injected to make MRI scans clearer'],
  ['Terbium', 'Tb', 'One of the Ytterby four; makes the green in some screens', ['=Terbium']],
  ['Dysprosium', 'Dy', 'Its name is Greek for hard to get at'],
  ['Holmium', 'Ho', 'Named after Stockholm'],
  ['Erbium', 'Er', 'One of the Ytterby four; boosts signals in fibre-optic cables', ['=Erbium']],
  ['Thulium', 'Tm', 'Named after Thule, the far north of ancient maps'],
  ['Ytterbium', 'Yb', 'One of the Ytterby four; used in some of the best atomic clocks'],
  ['Lutetium', 'Lu', 'Named after the Roman name for Paris', ['Lutecium']],
  ['Hafnium', 'Hf', 'Named after the Latin for Copenhagen'],
  ['Tantalum', 'Ta', 'Named after Tantalus of Greek myth; inside most phones'],
  ['Tungsten', 'W', 'The highest melting point of any metal; its symbol comes from wolfram', ['Wolfram']],
  ['Rhenium', 'Re', 'Named after the Rhine; used in jet engines'],
  ['Osmium', 'Os', 'The densest element'],
  ['Iridium', 'Ir', 'A thin layer of it marks the asteroid that ended the dinosaurs'],
  ['Platinum', 'Pt', 'Its name is Spanish for little silver'],
  ['Gold', 'Au', 'Its symbol comes from aurum'],
  ['Mercury', 'Hg', 'The only metal that is liquid at room temperature'],
  ['Thallium', 'Tl', 'The poison in Agatha Christie’s The Pale Horse'],
  ['Lead', 'Pb', 'Its symbol, from plumbum, also gave us the word plumber'],
  ['Bismuth', 'Bi', 'Grows stepped crystals in rainbow colours'],
  ['Polonium', 'Po', 'Named by Marie Curie after the country of her birth'],
  ['Astatine', 'At', 'The rarest element found naturally in the Earth’s crust'],
  ['Radon', 'Rn', 'A radioactive gas that seeps from granite'],
  ['Francium', 'Fr', 'Named after the country where it was found, by Marguerite Perey in 1939'],
  ['Radium', 'Ra', 'Once painted on watch dials to make them glow'],
  ['Actinium', 'Ac', 'So radioactive that it glows blue in the dark'],
  ['Thorium', 'Th', 'Named after the Norse god of thunder'],
  ['Protactinium', 'Pa', 'Turns into actinium as it decays'],
  ['Uranium', 'U', 'Named after a planet discovered eight years before it'],
  ['Neptunium', 'Np', 'Named after the next planet out from uranium’s'],
  ['Plutonium', 'Pu', 'Powers the Voyager spacecraft'],
  ['Americium', 'Am', 'A speck of it is in most smoke detectors'],
  ['Curium', 'Cm', 'Named after Marie and Pierre', ['=Curium']],
  ['Berkelium', 'Bk', 'Named after the Californian city where it was made'],
  ['Californium', 'Cf', 'Named after a US state and its university'],
  ['Einsteinium', 'Es', 'Found in the fallout of the first hydrogen bomb'],
  ['Fermium', 'Fm', 'Named after the builder of the first nuclear reactor'],
  ['Mendelevium', 'Md', 'Named after the Russian who drew up the periodic table'],
  ['Nobelium', 'No', 'Named after the inventor of dynamite'],
  ['Lawrencium', 'Lr', 'Named after the inventor of the cyclotron'],
  ['Rutherfordium', 'Rf', 'Named after the New Zealander who found the atomic nucleus'],
  ['Dubnium', 'Db', 'Named after a Russian town with a nuclear research institute'],
  ['Seaborgium', 'Sg', 'Named after a chemist who was still alive at the time'],
  ['Bohrium', 'Bh', 'Named after a Danish physicist'],
  ['Hassium', 'Hs', 'Named after the German state of Hesse'],
  ['Meitnerium', 'Mt', 'Named after a physicist who helped discover nuclear fission'],
  ['Darmstadtium', 'Ds', 'Named after the German city where it was made'],
  ['Roentgenium', 'Rg', 'Named after the discoverer of X-rays', ['Röntgenium']],
  ['Copernicium', 'Cn', 'Named after the astronomer who put the Sun at the centre'],
  ['Nihonium', 'Nh', 'Named after the Japanese word for Japan'],
  ['Flerovium', 'Fl', 'Named after a Russian nuclear laboratory'],
  ['Moscovium', 'Mc', 'Named after the region around the Russian capital'],
  ['Livermorium', 'Lv', 'Named after a Californian laboratory'],
  ['Tennessine', 'Ts', 'Named after the US state that’s home to Oak Ridge'],
  ['Oganesson', 'Og', 'Named after Yuri Oganessian; the heaviest element so far'],
];

/** Where element z sits: [row, column], from 1. Rows 8 and 9 are the two at the bottom. */
export function placeOf(z) {
  if (z === 1) return [1, 1];
  if (z === 2) return [1, 18];
  for (const [row, first] of [[2, 3], [3, 11]]) if (z < first + 8) return [row, z - first < 2 ? z - first + 1 : z - first + 11];
  if (z <= 36) return [4, z - 18];
  if (z <= 54) return [5, z - 36];
  if (z <= 86) return z <= 56 ? [6, z - 54] : z <= 70 ? [8, z - 57 + 3] : [6, z - 71 + 3];
  return z <= 88 ? [7, z - 86] : z <= 102 ? [9, z - 89 + 3] : [7, z - 103 + 3];
}

const partOf = z => {
  const [row, column] = placeOf(z);
  return row > 7 ? 3 : column <= 2 ? 0 : column <= 12 ? 1 : 2;
};
const PARTS = [
  { id: 'groups-1-2', title: 'Groups 1 and 2', colour: 'red' },
  { id: 'groups-3-12', title: 'Groups 3 to 12', colour: 'yellow' },
  { id: 'groups-13-18', title: 'Groups 13 to 18', colour: 'blue' },
  { id: 'bottom-rows', title: 'Bottom two rows', colour: 'pink' },
];

const ENTRIES = ELEMENTS.map(([name, symbol, fact, forms = []], i) => ({
  id: name.toLowerCase(), z: i + 1, name, symbol, fact, forms: forms.some(f => f === `=${name}`) ? forms : [name, ...forms],
}));

export const PAGES = PARTS.map((part, k) => {
  const entries = ENTRIES.filter(e => partOf(e.z) === k);
  return { ...part, years: `${entries.length} elements`, entries };
});
