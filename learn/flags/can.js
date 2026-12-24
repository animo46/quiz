// What to say about the flag of each Canadian province and territory in the Flags quiz (quizzes/flags/data.js), by its code.
//
//   text      what’s on it, in our own words
//   adopted   the year it was adopted, left out if nobody chose it
//   know      something worth knowing
//   remember  a way to remember it, if there’s a good one
//   like      flags in the same set that it’s easily confused with, by code, and how each of those is different
//   wiki      its Wikipedia article, if that isn’t “Flag of” and its name
//
// After a change: npm run check-learn

export const FLAGS = {
  'canada-alberta': {
    text: 'A shield of mountains, prairie and wheat, on bright blue.',
    adopted: '1968',
    know: ['It’s a picture of the province from west to east: the Rockies, their foothills, the grass and the fields. The red cross is from the arms of the Hudson’s Bay Company.'],
    remember: 'Wheat below the Rockies.',
  },
  'canada-british-columbia': {
    text: 'The Union Jack with a crown, over a sun setting on the sea.',
    adopted: '1960',
    know: ['It’s where Canada ends in the Pacific, as the sun goes down. The motto of the province means “splendour without diminishment”.'],
    remember: 'The sun sets in the far west.',
  },
  'canada-manitoba': {
    text: 'A bison on a green shield, on a red flag with the Union Jack.',
    adopted: '1965',
    know: ['It kept the look of Canada’s old flag, the Red Ensign, when the maple leaf took over.'],
    remember: 'A bison for the prairies.',
    like: { 'canada-ontario': 'three maple leaves, and no bison' },
  },
  'canada-new-brunswick': {
    text: 'A gold lion on red, over a ship on the waves.',
    adopted: '1965',
    know: ['The lion is for Brunswick in Germany, which belonged to King George III. The ship is for shipbuilding.'],
    remember: 'A lion over a galley.',
    like: { 'canada-prince-edward-island': 'trees, not a ship' },
  },
  'canada-newfoundland-and-labrador': {
    text: 'Blue and red triangles on white, with a gold arrow.',
    adopted: '1980',
    know: ['The two red triangles are the island and the mainland. The arrow points to the future, and hung upright it looks like a sword, for those who died in war.'],
    remember: 'A piece of the Union Jack, with an arrow.',
  },
  'canada-northwest-territories': {
    text: 'A shield between two blue panels, with a white fox and gold bars.',
    adopted: '1969',
    know: ['The gold is for the mines and the fox for the fur trade. The wavy line at the top is the Northwest Passage through the ice.'],
    remember: 'Blue lakes, white snow and a fox.',
    like: { 'canada-yukon': 'green on one side' },
  },
  'canada-nova-scotia': {
    text: 'A blue diagonal cross on white, with a red lion on a gold shield.',
    adopted: '1929',
    know: ['Nova Scotia means New Scotland. It’s Scotland’s flag with the colours the other way round, and the arms of Scotland’s kings on top.'],
    remember: 'Scotland inside out.',
  },
  'canada-nunavut': {
    text: 'A red stone figure between yellow and white, with a blue star.',
    adopted: '1999',
    know: ['It’s an inuksuk, a pile of stones that the Inuit build to guide travellers. The star is the North Star.'],
    remember: 'A stone figure in the snow.',
  },
  'canada-ontario': {
    text: 'Three gold maple leaves under a red cross on a shield, on a red flag with the Union Jack.',
    adopted: '1965',
    know: ['It was adopted in the same year as Canada’s new flag, by people who liked the old one.'],
    remember: 'Three maple leaves.',
    like: { 'canada-manitoba': 'a bison' },
  },
  'canada-prince-edward-island': {
    text: 'A gold lion over a large oak and three small ones, with a red and white border.',
    adopted: '1964',
    know: ['The large oak is England or Britain, and the three saplings are the three counties of the island.'],
    remember: 'Three little trees by a big one.',
    like: { 'canada-new-brunswick': 'a ship, not trees' },
  },
  'canada-quebec': {
    text: 'A white cross and four white lilies on blue.',
    adopted: '1948',
    know: ['The fleur-de-lis was the sign of the kings of France. The flag is called the Fleurdelisé.'],
    remember: 'French lilies.',
  },
  'canada-saskatchewan': {
    text: 'Green over yellow, with a red lily and a shield.',
    adopted: '1969',
    know: ['Green is for the forests of the north, and yellow for the grain of the south. The prairie lily is the province’s flower.'],
    remember: 'Forest, wheat and a lily.',
  },
  'canada-yukon': {
    text: 'Green, white and blue stripes, with a shield over a wreath of pink flowers.',
    adopted: '1968',
    know: ['The flowers are fireweed. The dog on top of the shield is a malamute, which pulled sleds in the gold rush.'],
    remember: 'A husky over the flowers.',
    like: { 'canada-northwest-territories': 'blue on both sides' },
  },
};
