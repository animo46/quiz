// The units learning page: what to say about each unit in the quiz (quizzes/units/data.js), by its id.
//
//   text      a short summary, in our own words
//   about     something about that size
//   equals    what it’s the same as
//   know      a fact or two worth knowing
//   remember  a way to remember it, if there’s a good one
//
// After a change: npm run check-learn

export const UNITS = {
  metre: {
    text: 'France brought it in during the Revolution, as a ten-millionth of the way from the North Pole to the Equator. Now it’s set by the speed of light.',
    about: 'A bit more than a yard; a long step', equals: '1 metre = 3.28 feet',
    know: ['The two men who measured the Earth for it took seven years, and got it wrong by a fifth of a millimetre.'],
    remember: 'The first of all metric units.',
  },
  kilogram: {
    text: 'It was the last unit to depend on an object, a cylinder of platinum and iridium in a vault outside Paris. Since 2019 it’s been worked out from a constant of nature.',
    about: 'A litre of water, or a bag of sugar', equals: '1 kilogram = 2.2 pounds',
    know: ['The cylinder seemed to have changed by about 50 millionths of a gram next to its copies.', 'It’s the only base unit with a prefix in its name.'],
  },
  second: {
    text: 'It used to be a slice of a day. Since 1967 it’s been 9,192,631,770 ticks of a caesium atom.',
    about: 'About one heartbeat', equals: '86,400 seconds = 1 day',
    know: ['Days get longer very slowly, so a leap second is sometimes added to clocks.', 'Counting in 60s comes from Babylon.'],
    remember: 'It’s the second division of the hour. The minute is the first.',
  },
  ampere: {
    text: 'How much electricity is flowing past.',
    about: 'A phone charger uses 1 to 3 amps', equals: '1 ampere = 1 coulomb a second',
    know: ['It’s named after André-Marie Ampère, whose name is on the Eiffel Tower.', 'As little as a tenth of an amp can kill.'],
  },
  kelvin: {
    text: 'It starts from absolute zero, the coldest anything can be. One kelvin is the same step as one degree Celsius.',
    about: 'Water freezes at 273.15', equals: '0 kelvin = −273.15 °C',
    know: ['It’s “kelvins”, never “degrees Kelvin”.', 'Lord Kelvin took his title from a river in Glasgow.'],
  },
  mole: {
    text: 'A way of counting atoms, which are too small and too many to count one by one.',
    about: '18 grams of water', equals: '1 mole = 602,214,076 thousand million million particles',
    know: ['Chemists celebrate Mole Day on 23 October, or 10/23, because the number is 6.02 × 10²³.'],
  },
  candela: {
    text: 'How bright a light looks to us from one direction.',
    about: 'About one candle', equals: '1 candela = 1/683 of a watt of green light, in one direction',
    know: ['It’s the only base unit that depends on the human eye.', 'Before it each country had its own standard candle.'],
    remember: 'Candela, candle.',
  },
  newton: {
    text: 'The force that speeds one kilogram up by a metre a second, every second.',
    about: 'The weight of a small apple', equals: '1 newton = the weight of about 102 grams',
    know: ['It’s named after Isaac Newton, who did see an apple fall, but it probably didn’t hit him.', 'You weigh about ten newtons for every kilogram.'],
    remember: 'Newton’s apple weighs about a newton.',
  },
  pascal: {
    text: 'Pressure is force spread over an area, and a pascal is very little of it.',
    about: 'A banknote lying flat on a table', equals: '101,325 pascals = the normal air pressure at sea level',
    know: ['Blaise Pascal had his brother-in-law carry a barometer up a mountain, to show that air gets thinner.', 'Weather maps use hectopascals, which are the same as millibars.'],
  },
  joule: {
    text: 'The energy you use to lift an apple a metre.',
    about: 'One heartbeat', equals: '4,184 joules = 1 food calorie',
    know: ['James Joule is said to have measured the water at the top and bottom of a waterfall on his honeymoon.', 'A person at rest gives out about 100 joules a second.'],
  },
  watt: {
    text: 'How fast energy is used. A 60-watt bulb uses 60 joules every second.',
    about: 'An LED bulb is about 10 watts', equals: '746 watts = 1 horsepower',
    know: ['James Watt invented horsepower, to sell steam engines to people who used horses.'],
  },
  hertz: {
    text: 'How many times something happens each second. Sound, light, radio and computers are all measured in it.',
    about: 'A heart beats at about 1 hertz', equals: '440 hertz = the A that orchestras tune to',
    know: ['Heinrich Hertz proved that radio waves exist, and said they were of no use.', 'Most people can hear from 20 to 20,000 hertz.'],
  },
  volt: {
    text: 'The push behind electricity, like the pressure in a pipe.',
    about: 'An AA battery is 1.5 volts', equals: '230 volts = a British socket',
    know: ['Alessandro Volta made the first battery in 1800, from discs of zinc and copper.', 'Lightning is hundreds of millions of volts.'],
    remember: 'Volta, volt.',
  },
  ohm: {
    text: 'How hard it is for electricity to get through.',
    about: 'An old kettle’s element is about 20 ohms', equals: '1 ohm = 1 volt for each ampere',
    know: ['Georg Ohm was a schoolteacher, and other scientists ignored his law for years.', 'Its symbol is a Greek letter because an O looks like a nought.'],
    remember: 'Volts divided by amps gives ohms.',
  },
  coulomb: {
    text: 'An amount of electricity: what one ampere carries in one second.',
    about: 'A lightning bolt carries about 15', equals: '1 coulomb = about 6.24 million million million electrons',
    know: ['Charles-Augustin de Coulomb found out how charges pull and push with a twisted thread.'],
  },
  farad: {
    text: 'It measures capacitors, which hold electricity for a moment.',
    about: 'Most capacitors are a millionth of a farad or less', equals: '1 farad = 1 coulomb for each volt',
    know: ['Michael Faraday left school at 13 and learned science from the books he was given to bind.'],
    remember: 'Faraday with the end cut off.',
  },
  tesla: {
    text: 'How strong a magnet is.',
    about: 'A fridge magnet is about 0.005', equals: '1 tesla = 10,000 gauss',
    know: ['A hospital scanner is 1.5 or 3 teslas.', 'The Earth’s own field is about 0.00005.', 'Nikola Tesla, a Serb born in what is now Croatia, worked on the electricity we use at home.'],
  },
  weber: {
    text: 'The total amount of magnetism passing through something.',
    equals: '1 weber = 1 tesla over 1 square metre',
    know: ['Wilhelm Weber and his friend Gauss set up one of the first telegraphs, over the roofs of Göttingen, in 1833.'],
  },
  henry: {
    text: 'How strongly a coil fights a change in the current through it.',
    about: 'Most coils are thousandths of a henry', equals: '1 henry = 1 volt when the current changes by 1 ampere a second',
    know: ['Joseph Henry, an American, found the effect at about the same time as Faraday.'],
    remember: 'Henrys, not Henries.',
  },
  siemens: {
    text: 'How easily electricity gets through: the ohm turned upside down.',
    equals: '1 siemens = 1 divided by 1 ohm',
    know: ['It used to be called the mho, which is ohm backwards.', 'Werner von Siemens founded the company as well.'],
    remember: 'It keeps its s, even when there’s only one.',
  },
  becquerel: {
    text: 'One atom breaking up each second, which is hardly anything.',
    about: 'A banana is about 15', equals: '37,000 million becquerels = 1 curie, the old unit',
    know: ['Henri Becquerel found radioactivity by accident in 1896, when uranium fogged a plate in a drawer.', 'Your own body is about 7,000 becquerels.'],
  },
  sievert: {
    text: 'How much harm radiation could do to someone.',
    about: 'A chest X-ray is about 0.00002', equals: '1 sievert = 1,000 millisieverts',
    know: ['We each get about 2 or 3 thousandths of one a year from nature.', 'Four or five at once would kill half the people who got it.'],
  },
  'degree-celsius': {
    text: 'Water freezes at 0 and boils at 100.',
    about: 'A warm room is 20', equals: '°C × 1.8 + 32 = °F',
    know: ['Anders Celsius had it the other way up, with boiling at 0. It was turned round just after he died.', 'Minus 40 is the same in Celsius and Fahrenheit.'],
  },
  'light-year': {
    text: 'How far light goes in a year. It’s for the distances to the stars.',
    about: 'The nearest star beyond the Sun is 4.2 away', equals: '1 light-year = 9.46 million million kilometres',
    know: ['When you look at a star 100 light-years away you see it as it was 100 years ago.'],
    remember: 'A distance, not a time.',
  },
  'astronomical-unit': {
    text: 'The distance from the Earth to the Sun, for measuring the solar system.',
    about: 'Neptune is 30 away', equals: '1 astronomical unit = 149,597,870.7 kilometres',
    know: ['Light takes just over eight minutes to cross it.', 'Voyager 1, the furthest thing people have sent, is about 170 away.'],
  },
  parsec: {
    text: 'It comes from the way near stars seem to shift as the Earth goes round the Sun. Astronomers like it better than the light-year.',
    about: 'The nearest star is 1.3 away', equals: '1 parsec = 3.26 light-years',
    know: ['In Star Wars, Han Solo says his ship did the Kessel Run in less than 12 parsecs, as if it were a time.'],
    remember: 'Parallax and second of arc: par-sec.',
  },
  knot: {
    text: 'Sailors let out a rope with knots in it behind the ship, and counted how many went by while a sandglass ran.',
    about: 'A fast walk is 3 or 4 knots', equals: '1 knot = 1.15 miles an hour',
    know: ['“Knots an hour” is wrong, as the hour’s already in it.', 'The rope was tied to a piece of wood, the log, so the record of it was kept in a log book.'],
  },
  'nautical-mile': {
    text: 'One minute of latitude, so it’s easy to measure off on a chart.',
    about: 'From pole to Equator is 5,400', equals: '1 nautical mile = 1.15 miles',
    know: ['Countries’ own waters go out to 12 nautical miles.'],
    remember: 'It’s longer than a mile on land.',
  },
  fathom: {
    text: 'It was how sailors measured the depth, with a lead weight on a line.',
    about: 'As wide as your arms can stretch', equals: '1 fathom = 6 feet',
    know: ['“Full fathom five thy father lies” is from The Tempest.', 'Mark Twain’s name was a riverboat call for two fathoms, which was safe water.'],
    remember: 'To fathom something is to get to the bottom of it.',
  },
  decibel: {
    text: 'It goes up by multiplying: 10 more decibels is ten times the power, and sounds about twice as loud.',
    about: 'Talking is about 60, and a jet taking off about 140', equals: '1 decibel = a tenth of a bel',
    know: ['Nought isn’t silence, just the quietest thing most people can hear.', 'Noise above 85 can harm your hearing over time.'],
    remember: 'Bel is from Alexander Graham Bell.',
  },
  hectare: {
    text: 'It’s for land: farms, forests and parks.',
    about: 'A rugby pitch, more or less', equals: '1 hectare = 2.47 acres',
    know: ['There are 100 in a square kilometre.', 'Hyde Park is about 140.'],
  },
  litre: {
    text: 'A cube 10 centimetres each way.',
    about: 'A carton of juice', equals: '1 litre = 1.76 pints',
    know: ['A litre of water weighs a kilogram.', 'Its symbol can be a capital L, so that it isn’t taken for a 1.'],
    remember: '“A litre of water’s a pint and three-quarters.”',
  },
  tonne: {
    text: 'A thousand kilograms, or a cubic metre of water.',
    about: 'A small car', equals: '1 tonne = 0.98 of an old British ton',
    know: ['The old ton was 2,240 pounds. The American one is 2,000.'],
    remember: 'The French spelling is the metric one.',
  },
  calorie: {
    text: 'The one on food packets warms a kilogram of water by a degree. In science that’s a kilocalorie, a thousand small ones.',
    about: 'A banana is about 100', equals: '1 food calorie = 4,184 joules',
    know: ['A kilogram of body fat holds about 7,700.'],
    remember: 'Calor is Latin for heat.',
  },
  byte: {
    text: 'Eight bits, each a 1 or a 0. It’s enough to store one letter.',
    about: 'One letter of the alphabet', equals: '1 byte = 8 bits',
    know: ['It was spelled with a y so that nobody would mistake it for bit.', 'Half a byte is called a nibble.'],
    remember: 'Bits make a bite.',
  },
  inch: {
    text: 'One twelfth of a foot. An English law of about 1300 made it three grains of barley, end to end.',
    about: 'The top joint of a thumb', equals: '1 inch = 2.54 centimetres',
    know: ['It’s been exactly 2.54 centimetres since 1959.', 'The word comes from the Latin for a twelfth, as does ounce.'],
    remember: 'In French, inch and thumb are the same word.',
  },
  foot: {
    text: 'Twelve inches. The Romans used it, and it’s been a bit different nearly everywhere.',
    about: 'A man’s shoe, size 11 or so', equals: '1 foot = 30.48 centimetres',
    know: ['Aircraft all over the world still fly at heights in feet.'],
  },
  yard: {
    text: 'Henry I is said to have made it the distance from his nose to his thumb.',
    about: 'A long stride', equals: '1 yard = 0.9144 metres',
    know: ['British motorway exits have signs with bars at 300, 200 and 100 yards.'],
    remember: 'Three feet make a yard.',
  },
  chain: {
    text: 'Edmund Gunter made a real chain of 100 links in 1620, to measure land.',
    about: 'A cricket pitch', equals: '1 chain = 22 yards',
    know: ['Ten chains by one is an acre.', 'Britain’s railway bridges have plates with their distance in miles and chains.'],
  },
  furlong: {
    text: 'The length of a furrow that oxen could plough before they needed a rest.',
    about: 'About 200 metres', equals: '1 furlong = 220 yards',
    know: ['The Derby is run over 12 furlongs, and the Grand National about 34.'],
    remember: 'Furrow-long.',
  },
  mile: {
    text: 'A thousand paces of a Roman soldier. Parliament changed it to eight furlongs in 1593, which is why it’s such an odd number.',
    about: '20 minutes’ walk', equals: '1 mile = 1.61 kilometres',
    know: ['Bannister’s time in 1954 was 3 minutes 59.4 seconds.', 'Britain, the United States and Liberia are among the few countries with miles on their road signs.'],
    remember: 'Mille is Latin for a thousand.',
  },
  hand: {
    text: 'The width of a hand, thumb and all, and only used for horses.',
    about: 'A Shetland pony is 9 or 10', equals: '1 hand = 4 inches',
    know: ['15.2 means 15 hands and 2 inches, not fifteen and a fifth.', 'A horse under 14.2 is a pony.'],
  },
  acre: {
    text: 'One chain by one furlong.',
    about: 'A bit over half a football pitch', equals: '1 acre = 0.4 hectares',
    know: ['A long, thin acre was easier to plough, as the oxen didn’t have to turn so often.'],
  },
  pint: {
    text: 'An eighth of a gallon. Pubs can sell beer only by the pint, or a third, a half or two thirds of one.',
    about: 'A glass of beer', equals: '1 pint = 568 millilitres',
    know: ['An American pint is smaller, at 473.', '“Mind your Ps and Qs” may or may not be about pints and quarts.'],
  },
  gallon: {
    text: 'Eight pints. It was fixed in 1824 as ten pounds of water.',
    about: 'A big bottle for a water cooler is about four', equals: '1 gallon = 4.55 litres',
    know: ['An American gallon is a sixth smaller, so their cars seem to do fewer miles on one.'],
  },
  ounce: {
    text: 'A sixteenth of a pound.',
    about: 'A slice of bread', equals: '1 ounce = 28.35 grams',
    know: ['Gold is sold by the troy ounce, which is about a tenth heavier.'],
    remember: 'Oz is from the old Italian onza.',
  },
  pound: {
    text: 'Sixteen ounces. The money was once a pound of silver.',
    about: 'A loaf is nearly two', equals: '1 pound = 453.6 grams',
    know: ['£ and lb both stand for the Latin libra, a pair of scales.'],
  },
  stone: {
    text: 'Fourteen pounds, and hardly used outside Britain and Ireland.',
    about: 'A big dog is five', equals: '1 stone = 6.35 kilograms',
    know: ['It varied with what was weighed: a stone of glass was 5 pounds, and one of meat 8.'],
    remember: 'A fortnight of pounds: fourteen.',
  },
  hundredweight: {
    text: 'Eight stone, or 112 pounds.',
    about: 'A big sack of coal', equals: '1 hundredweight = 50.8 kilograms',
    know: ['Twenty of them make a ton.', 'The C in cwt is the Roman hundred.'],
  },
};
