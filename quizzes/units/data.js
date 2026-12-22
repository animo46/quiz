// Units of measurement: the seven base units of the SI, the ones named after scientists, other everyday and
// scientific units, and the old British ones. British and American spellings and plurals are accepted.
//
// An entry: unit(name, what it measures, a second fact, other accepted answers).
import { item } from '../../js/shared/clues.js';

// Adds the plural (metres), except for a unit that has none (hertz) or gives its own
// (miles and moles are a letter apart, so those must be typed exactly)
const unit = (name, clue, sub, forms = []) => item(name, clue, sub, [...forms, ...(/[zsx]$/.test(name) || forms.some(f => f.startsWith('=')) ? [] : [name, ...forms.filter(f => /re?$|er$/.test(f))].map(f => `${f}s`))]);

export const PAGES = [
  {
    id: 'base', title: 'The seven base units', years: '7 units', colour: 'blue',
    about: 'Every other scientific unit is built from these.',
    entries: [
      unit('Metre', 'Length; how far light travels in about a 300-millionth of a second', 'Symbol m', ['Meter']),
      unit('Kilogram', 'Mass; until 2019 it was a lump of metal in a vault near Paris', 'Symbol kg', ['Kilo', 'Kilogramme', 'Kilos', 'Kilogrammes']),
      unit('Second', 'Time; counted by caesium atoms', 'Symbol s', ['sec']),
      unit('Ampere', 'Electric current; a fuse in a British plug is rated at 3 or 13', 'Symbol A', ['Amp', 'Ampère', 'Amps']),
      unit('Kelvin', 'Temperature, counted from absolute zero', 'Symbol K; named after a lord'),
      unit('Mole', 'Amount of a substance; about 602 thousand billion billion particles', 'Its name comes from the word molecule', ['=Moles']),
      unit('Candela', 'Brightness of a light', 'Symbol cd; Latin for candle'),
    ],
  },
  {
    id: 'people', title: 'Named after people', years: '16 units', colour: 'yellow',
    entries: [
      unit('Newton', 'Force; about the weight of an apple', 'Symbol N'),
      unit('Pascal', 'Pressure', 'Symbol Pa; named after a French mathematician'),
      unit('Joule', 'Energy; about 4.2 of them make a calorie', 'Symbol J; named after a Salford brewer'),
      unit('Watt', 'Power; light bulbs are sold by it', 'Symbol W; named after a Scottish engineer'),
      unit('Hertz', 'Frequency; how many times a second', 'Symbol Hz'),
      unit('Volt', 'What pushes electricity round; 230 of them in a British socket', 'Symbol V; named after the inventor of the battery'),
      unit('Ohm', 'Electrical resistance', 'Symbol Ω'),
      unit('Coulomb', 'Electric charge', 'Symbol C'),
      unit('Farad', 'How much charge something can store', 'Symbol F; named after the discoverer of induction'),
      unit('Tesla', 'Strength of a magnetic field', 'Symbol T; shares its name with a car'),
      unit('Weber', 'Magnetic flux', 'Symbol Wb; shares its name with a barbecue'),
      unit('Henry', 'Inductance, in coils', 'Symbol H; sounds like a king'),
      unit('Siemens', 'Electrical conductance, the opposite of resistance', 'Symbol S; shares its name with a German company', ['Mho']),
      unit('Becquerel', 'Radioactivity; one atom decaying a second', 'Symbol Bq'),
      unit('Sievert', 'Harm done to the body by radiation', 'Symbol Sv; named after a Swedish physicist'),
      unit('Degree Celsius', 'Temperature; water boils at 100 of them', 'Once called centigrade', ['Celsius', 'Degrees Celsius', '°C']),
    ],
  },
  {
    id: 'science', title: 'Sky, sea and laboratory', years: '12 units', colour: 'lilac',
    entries: [
      unit('Light-year', 'About 9.5 million million kilometres', 'A distance, though it sounds like a time', ['Light year', 'Lightyear', 'Light years']),
      unit('Astronomical unit', 'From the Earth to the Sun', 'About 150 million kilometres', ['AU']),
      unit('Parsec', 'About 3.26 light-years', 'Used wrongly by Han Solo'),
      unit('Knot', 'Speed of ships and aircraft', 'One nautical mile an hour'),
      unit('Nautical mile', 'Distance at sea; 1,852 metres', 'One minute of latitude'),
      unit('Fathom', 'Depth of the sea; six feet', 'Two outstretched arms'),
      unit('Decibel', 'Loudness', 'Partly named after Alexander Graham Bell'),
      unit('Hectare', 'Area; 100 metres by 100 metres', 'About the size of a rugby pitch'),
      unit('Litre', 'Volume; a cube 10 centimetres each way', 'How petrol is sold in Britain', ['Liter']),
      unit('Tonne', 'A thousand kilograms', 'About the weight of a small car', ['Metric ton', 'Metric tonne', 'Metric tons', 'Ton', 'Tons']),
      unit('Calorie', 'Energy in food', 'About 2,500 a day for a man, 2,000 for a woman', ['Kilocalorie', 'kcal', 'Calories', 'Kilocalories']),
      unit('Byte', 'Computer memory; eight bits', 'A thousand of them make the next size up'),
    ],
  },
  {
    id: 'old', title: 'Old British units', years: '14 units', colour: 'red',
    about: 'Some are still on road signs, in pubs and at the races.',
    entries: [
      unit('Inch', 'The length of a thumb’s end; 2.54 centimetres', 'Television screens are measured in them', ['Inches']),
      unit('Foot', 'Twelve of the one above', 'How Britons say how tall they are', ['Feet']),
      unit('Yard', 'Three feet', 'About a long stride'),
      unit('Chain', '22 yards; the length of a cricket pitch', 'Still used on Britain’s railways'),
      unit('Furlong', 'An eighth of a mile', 'Used in horse racing'),
      unit('Mile', '1,760 yards', 'Roger Bannister ran it in under four minutes', ['=Miles']),
      unit('Hand', 'Four inches; how tall horses are', 'To the top of the shoulder'),
      unit('Acre', 'Area; what an ox team could plough in a day', '4,840 square yards'),
      unit('Pint', '568 millilitres', 'How beer and milk are sold'),
      unit('Gallon', 'Eight of the one above; about 4.5 litres', 'Cars’ fuel economy is still given by it'),
      unit('Ounce', 'About 28 grams', 'Symbol oz'),
      unit('Pound', 'Sixteen of the one above', 'Symbol lb', ['Pound weight']),
      unit('Stone', 'Fourteen of the one above', 'How many Britons weigh themselves'),
      unit('Hundredweight', 'Eight of the one above, so not quite what it says', 'The American one is 100 pounds', ['cwt']),
    ],
  },
];
