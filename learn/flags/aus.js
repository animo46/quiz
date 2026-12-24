// What to say about the flag of each Australian state and territory in the Flags quiz (quizzes/flags/data.js), by its code.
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
  'australia-new-south-wales': {
    text: 'A red cross on a white circle, with a gold lion and four gold stars.',
    adopted: '1876',
    know: ['The stars are for the Southern Cross, which sailors steered by.'],
    remember: 'England’s cross with an English lion.',
    like: { 'australia-queensland': 'a blue cross, with a crown', 'australia-tasmania': 'a red lion alone' },
  },
  'australia-victoria': {
    text: 'A crown over the Southern Cross, on a Blue Ensign.',
    adopted: '1870',
    know: ['It’s the only state flag without a circle on it. Its five stars came before the ones on Australia’s flag.'],
    remember: 'Queen Victoria’s crown.',
    wiki: 'Flag of Victoria (state)',
  },
  'australia-queensland': {
    text: 'A light blue cross with a crown, on a white circle.',
    adopted: '1876',
    know: ['It’s a Maltese cross. The state is named after Queen Victoria, who made it a colony of its own in 1859.'],
    remember: 'A crown for the Queen’s land.',
    like: { 'australia-new-south-wales': 'a red cross, with a lion', 'australia-tasmania': 'a red lion' },
  },
  'australia-south-australia': {
    text: 'A black and white bird with its wings out, on a yellow circle.',
    adopted: '1904',
    know: ['It’s called a piping shrike, and is really a kind of magpie. The circle is the sun.'],
    remember: 'A magpie against the sun.',
    like: { 'australia-western-australia': 'a swan' },
  },
  'australia-western-australia': {
    text: 'A black swan on a yellow circle.',
    adopted: '1953',
    know: ['Dutch sailors were amazed to see black swans here in 1697, and named the Swan River after them. The bird was turned round in 1953 to face the pole.'],
    remember: 'The black swan of Perth.',
    like: { 'australia-south-australia': 'a magpie' },
  },
  'australia-tasmania': {
    text: 'A red lion on a white circle.',
    adopted: '1876',
    know: ['Nobody wrote down why it’s a lion, but it’s thought to be for Britain.'],
    remember: 'The red lion.',
    like: { 'australia-new-south-wales': 'a gold lion, on a red cross' },
  },
  'australia-australian-capital-territory': {
    text: 'The Southern Cross on blue, beside a coat of arms on yellow.',
    adopted: '1993',
    know: ['The two swans on Canberra’s arms are one black and one white, for the first Australians and those who came from Europe.'],
    remember: 'A castle and two swans, for the capital.',
    like: { 'australia-northern-territory': 'black and orange' },
  },
  'australia-northern-territory': {
    text: 'The Southern Cross on black, beside a white flower on ochre.',
    adopted: '1978',
    know: ['It’s Sturt’s desert rose. The seven petals are for the six states and the territory.'],
    remember: 'A desert rose on red earth.',
    like: { 'australia-australian-capital-territory': 'blue and yellow' },
  },
};
