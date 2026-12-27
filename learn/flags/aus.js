// What to say about the flag of each Australian state and territory in the Flags quiz (quizzes/flags/data.js), by its code.
//
//   text      what’s on it, in our own words
//   adopted   the year it was adopted, left out if nobody chose it
//   stories   [title, text], each about the flag or its people: name people and places afresh, and say who they are
//   fits      the flags it’s like or comes from, and what it has meant since
//   know      something that the stories leave out (optional)
//   remember  a way to remember it, if there’s a good one
//   like      flags in the same set that it’s easily confused with, by code, and how each of those is different
//   wiki      its Wikipedia article, if that isn’t “Flag of” and its name
//
// After a change: npm run check-learn

export const FLAGS = {
  'australia-new-south-wales': {
    text: 'The flag of New South Wales is blue, with the Union Jack in the top corner. On the right is a white circle with a red cross, a gold lion in the middle of the cross and a gold star on each arm.',
    stories: [
      ['Why the first flag was replaced', 'In 1865 Britain told its colonies to put a badge on their flags, so that ships from different colonies could be told apart. New South Wales simply used the letters NSW. James Barnet, an architect, and Captain Francis Hixson, a naval officer, later designed a proper badge with a cross, a lion and stars. It became official in 1876 and has been on the flag ever since.'],
    ],
    fits: 'New South Wales, in the south-east, is the state that includes Sydney. It was the first British colony in Australia, founded in 1788 as a place to send convicts. Each of Australia’s six states has a flag of the same type: blue, with the Union Jack in the corner and the state’s own badge on the right.',
    adopted: '1876',
    know: ['The red cross is Saint George’s Cross, which is also the flag of England. The lion comes from England’s coat of arms. The four stars stand for the Southern Cross, a group of stars that sailors used to find their way.'],
    remember: 'New South Wales has England’s red cross with a gold English lion on it.',
    like: { 'australia-queensland': 'a light blue cross, with a crown in the middle', 'australia-tasmania': 'a red lion on its own, with no cross' },
  },
  'australia-victoria': {
    text: 'The flag of Victoria is blue, with the Union Jack in the top corner. On the right is a gold and red crown above five white stars.',
    stories: [
      ['A flag for a warship', 'In 1870 the colony of Victoria needed a flag to fly on its warship, HMVS Nelson, which protected the port of Melbourne. It chose a blue flag with the Union Jack and five white stars in the shape of the Southern Cross, a group of stars seen in the southern sky. A crown was added above the stars in 1877.'],
    ],
    fits: 'Victoria is in the south-east of Australia, and its capital is Melbourne. The state is named after Queen Victoria. When Australia chose a national flag in 1901, it also used the Union Jack and the Southern Cross on blue, about 30 years after Victoria had done so.',
    adopted: '1870',
    know: ['Victoria is the only Australian state whose badge is not inside a circle.'],
    remember: 'The crown is for Queen Victoria, and the state is named after her.',
    wiki: 'Flag of Victoria (state)',
  },
  'australia-queensland': {
    text: 'The flag of Queensland is blue, with the Union Jack in the top corner. On the right is a white circle with a light blue cross, and a crown in the middle of the cross.',
    stories: [
      ['Why the queen’s face isn’t on the flag', 'Queensland planned to put a picture of Queen Victoria’s head on its flag. The portrait was too difficult to draw clearly at a small size, so a new badge was needed. In 1876 William Hemmant, the minister in charge of the colony’s money, designed one with a crown on a light blue Maltese cross. He didn’t record why he chose that cross.'],
    ],
    fits: 'Queensland is the large, warm state in the north-east of Australia. It was part of New South Wales until 1859, when it became a separate colony named in honour of Queen Victoria. Its capital is Brisbane.',
    adopted: '1876',
    know: ['A Maltese cross has four arms that get wider towards the ends. The Victoria Cross, Britain’s highest medal for bravery, has a similar shape.'],
    remember: 'The crown is for the queen in the name Queensland.',
    like: { 'australia-new-south-wales': 'a red cross, with a gold lion in the middle', 'australia-tasmania': 'a red lion, with no cross' },
  },
  'australia-south-australia': {
    text: 'The flag of South Australia is blue, with the Union Jack in the top corner. On the right is a yellow circle with a black and white bird spreading its wings.',
    stories: [
      ['The bird on the badge', 'The bird is called the piping shrike, and is a kind of Australian magpie. South Australia put it on its flag in 1904. The drawing is thought to be by Robert Craig, who taught at an art school in Adelaide, the state’s capital. The earlier flag had shown a woman representing Britain meeting an Aboriginal man.'],
    ],
    fits: 'South Australia is in the middle of the country’s southern coast. Unlike most of the other colonies in Australia, it was founded for free settlers and never took convicts directly from Britain. In 1894 it passed a law that gave women both the right to vote and the right to stand for parliament, which was the first of its kind in the world.',
    adopted: '1904',
    know: ['The yellow circle stands for the rising sun. The bird is standing on the branch of a gum tree.'],
    remember: 'South Australia’s bird is a magpie with its wings spread wide in front of the sun.',
    like: { 'australia-western-australia': 'a black swan, with its wings folded' },
  },
  'australia-western-australia': {
    text: 'The flag of Western Australia is blue, with the Union Jack in the top corner. On the right is a yellow circle with a black swan facing left.',
    stories: [
      ['The birds that Europeans didn’t expect', 'Every swan that people in Europe had ever seen was white, and “a black swan” was a saying for something impossible. In 1697 a Dutch captain, Willem de Vlamingh, found black swans on a river near where the city of Perth is today. He named it the Swan River. People now use the words “black swan” for an important event that nobody expected.'],
    ],
    fits: 'Western Australia covers about a third of the country. A British colony was founded on the Swan River in 1829, and the black swan became its symbol. The colony was so far from the others that it was the last to agree to join Australia, in 1900. In 1933 its people voted to leave Australia, but the vote had no effect because the British parliament refused to act on it.',
    adopted: '1953',
    know: ['The swan used to face the other way. It was turned round in 1953, so that it faces the flagpole.'],
    remember: 'Perth, the capital of Western Australia, is on the Swan River.',
    like: { 'australia-south-australia': 'a black and white magpie, with its wings spread' },
  },
  'australia-tasmania': {
    text: 'The flag of Tasmania is blue, with the Union Jack in the top corner. On the right is a white circle with a red lion.',
    stories: [
      ['A new flag after two weeks', 'In November 1875 Tasmania introduced a flag with a white cross and the stars of the Southern Cross. It was dropped about two weeks later, because the British government insisted that a colony could add only a single badge to the blue flag. A round badge with a red lion was chosen instead. A century later the government thought that the lion flag had never been made official, so it adopted it again in 1975. In fact it had been official since 1876.'],
    ],
    fits: 'Tasmania is a large island south of the Australian mainland, and the country’s only island state. Its name used to be Van Diemen’s Land, and Britain sent tens of thousands of convicts there. The name was changed in 1856 to leave that history behind. The new name honours Abel Tasman, a Dutch explorer who reached the island in 1642.',
    adopted: '1876',
    know: ['No official reason was recorded for choosing the lion, but it is thought to stand for the link with Britain.'],
    remember: 'Tasmania has a red lion alone on a white circle.',
    like: { 'australia-new-south-wales': 'a gold lion, in the middle of a red cross' },
  },
  'australia-australian-capital-territory': {
    text: 'The flag of the Australian Capital Territory has a narrow blue part on the left with five white stars. The wider part is yellow, with a blue and white shield held up by a black swan and a white swan.',
    stories: [
      ['A late flag for the capital', 'The Australian Capital Territory is the area around Canberra, Australia’s capital city. Although Canberra became the home of parliament in 1927, the territory had no flag of its own for another 66 years. A competition was held in 1992, and Ivo Ostyn’s design was adopted on 25 March 1993.'],
    ],
    fits: 'Sydney and Melbourne both wanted to be Australia’s capital, so the government built a new city between them. An American couple, the architects Walter Burley Griffin and Marion Mahony Griffin, won the competition to plan it. The Capital Territory is not a state, but it has its own elected government.',
    adopted: '1993',
    know: ['The black swan and the white swan stand for Aboriginal Australians and for people of European descent. The five stars are the Southern Cross, which is also on Australia’s national flag. Blue and gold are Canberra’s official colours.'],
    remember: 'Two swans, one black and one white, hold up the capital’s shield.',
    like: { 'australia-northern-territory': 'black and orange-brown, with a white flower' },
  },
  'australia-northern-territory': {
    text: 'The flag of the Northern Territory has a black part on the left with five white stars. The wider part is orange-brown, with a white flower that has seven petals and a black centre.',
    stories: [
      ['A flag for a new government', 'The Northern Territory was run by Australia’s national government until 1 July 1978, when it gained a government of its own. The flag was raised in the capital, Darwin, on the same day. It was designed by Robert Ingpen, an artist best known for illustrating children’s books. Darwin was still recovering from Cyclone Tracy, which had destroyed most of the city at Christmas in 1974.'],
    ],
    fits: 'The Northern Territory is a huge area in the north and centre of Australia, with only about 250,000 people. About a third of them are Aboriginal. It is not a state, and its flag doesn’t have the Union Jack that all six state flags have.',
    adopted: '1978',
    know: ['The flower is Sturt’s desert rose, which grows in dry parts of the territory. The real flower has five petals, and the flag shows seven: one for each of the six states and one for the territory. Black, white and orange-brown, or ochre, are traditional colours in Aboriginal art.'],
    remember: 'Think of a white desert flower on dry orange earth.',
    like: { 'australia-australian-capital-territory': 'blue and yellow, with two swans' },
  },
};
