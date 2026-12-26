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
    text: 'The flag of New South Wales has a red cross on a white circle, with a gold lion and four gold stars.',
    stories: [
      ['The admiral’s complaint', 'In 1865 Britain told its colonies to put a badge on their flags, so that ships could be told apart. New South Wales had simply put NSW. James Barnet, an architect, and Captain Francis Hixson of the navy made this one, and it was printed in the law on 15 February 1876. They didn’t say why there was a lion.'],
    ],
    fits: 'The cross is that of Saint George, for England, and the stars are for the way south. It was the first Australian colony, begun with 11 ships of convicts in 1788, and all the rest except Western and South Australia were cut from it. Queensland has a cross as well, and Tasmania just a lion.',
    adopted: '1876',
    know: ['The stars are for the Southern Cross, which sailors steered by.'],
    remember: 'England’s cross with an English lion.',
    like: { 'australia-queensland': 'a blue cross, with a crown', 'australia-tasmania': 'a red lion alone' },
  },
  'australia-victoria': {
    text: 'The flag of Victoria has a crown over the Southern Cross, on a Blue Ensign.',
    stories: [
      ['The ship with the first flag', 'In 1870 HMVS Nelson, an old wooden warship, came to Melbourne to guard the gold, and she needed a flag of her own. So Victoria put five white stars on blue. A crown was added in 1877. She was the first to fly the Southern Cross on an official flag.'],
    ],
    fits: 'At Ballarat in 1854 gold miners had flown another one, the Eureka flag, white stars on a cross, and 22 or more were shot by soldiers. When Australia chose its own, in 1901, it took Victoria’s and put a big star in place of the crown. Victoria’s named after the queen, and so is Queensland.',
    adopted: '1870',
    know: ['It’s the only state flag without a circle on it. Its five stars came before the ones on Australia’s flag.'],
    remember: 'Queen Victoria’s crown.',
    wiki: 'Flag of Victoria (state)',
  },
  'australia-queensland': {
    text: 'The flag of Queensland has a light blue cross with a crown, on a white circle.',
    stories: [
      ['Whose cross is it?', 'William Hemmant, who looked after Queensland’s money, drew the badge in 1876. The first try was a head of Queen Victoria, but it was too hard to draw so that anybody knew her. So he took the crown and a blue Maltese cross. He never said why. Some think that it was for the Victoria Cross, a medal of the same shape.'],
    ],
    fits: 'Queensland broke away from New South Wales in 1859, with sevenpence halfpenny in its safe, which was stolen. It’s the big, sunny state of the north-east. The other states have a bird, a lion, or stars. In 1883 it tried to take New Guinea all by itself, and put up a flag there, and London made it give it back.',
    adopted: '1876',
    remember: 'A crown for the Queen’s land.',
    like: { 'australia-new-south-wales': 'a red cross, with a lion', 'australia-tasmania': 'a red lion' },
  },
  'australia-south-australia': {
    text: 'The flag of South Australia has a black and white bird with its wings out, on a yellow circle.',
    stories: [
      ['The bird on the wall', 'The bird on the badge is thought to have been drawn by Robert Craig, of Adelaide’s School of Arts. It stands on the branch of a gum tree. There are over a million magpies in the state, and in spring they swoop at people on bicycles. Before 1904 the flag had Britannia meeting an Aboriginal man.'],
    ],
    fits: 'South Australia never took convicts, and was planned by people who believed in fair wages. In 1894 it gave women the right to vote and to sit in parliament, before anywhere else had both. Its football team, the Adelaide Crows, isn’t a magpie. Western Australia has a black bird on yellow as well: look for the long neck.',
    adopted: '1904',
    know: ['It’s called a piping shrike, and is really a kind of magpie. The circle is the sun.'],
    remember: 'A magpie against the sun.',
    like: { 'australia-western-australia': 'a swan' },
  },
  'australia-western-australia': {
    text: 'The flag of Western Australia has a black swan on a yellow circle.',
    stories: [
      ['The bird that couldn’t exist', 'Romans said “a black swan” when they meant something impossible. In January 1697 Willem de Vlamingh, a Dutch captain, rowed up a river near where Perth is now, and there they were. He took three back to Batavia. People in Europe thought at first that he’d made it up. Now “black swan” is used for a thing that nobody saw coming.'],
    ],
    fits: 'The colony on the Swan River began in 1829. It was so far away that it joined Australia only at the last moment, in 1900, and in 1933 voted to leave, which London took no notice of. The swan’s been its badge since the start. South Australia’s bird is a magpie with its wings spread.',
    adopted: '1953',
    know: ['Dutch sailors were amazed to see black swans here in 1697, and named the Swan River after them. The bird was turned round in 1953 to face the pole.'],
    remember: 'The black swan of Perth.',
    like: { 'australia-south-australia': 'a magpie' },
  },
  'australia-tasmania': {
    text: 'The flag of Tasmania has a red lion on a white circle.',
    stories: [
      ['The flag that lasted two weeks', 'In November 1875 Tasmania got a flag with a white cross and the Southern Cross on it, and gave it up two weeks later because it cost too much. The red lion took its place. When Australia redid its flags in 1975 it turned out that nobody had ever properly made it law, for 100 years, so they did it then.'],
    ],
    fits: 'The island was called Van Diemen’s Land by Abel Tasman, a Dutchman, in 1642, and the name was so tied up with convicts that it was changed in 1856. The Tasmanian tiger’s on its arms, and the last died in Hobart Zoo in 1936. New South Wales has a gold lion with a cross. It’s the only island state.',
    adopted: '1876',
    know: ['Nobody wrote down why it’s a lion, but it’s thought to be for Britain.'],
    remember: 'The red lion.',
    like: { 'australia-new-south-wales': 'a gold lion, on a red cross' },
  },
  'australia-australian-capital-territory': {
    text: 'The flag of the Australian Capital Territory has the Southern Cross on blue, beside a coat of arms on yellow.',
    stories: [
      ['A flag for the capital at last', 'Ivo Ostyn drew the flag of the Capital Territory for a contest in 1992, and it was taken up on 25 March 1993. The stars are the same as on Australia’s, but bright on a blue half. On the shield is a castle, and the sword and mace that the king gave to parliament. Canberra had been doing without a flag since 1927.'],
    ],
    fits: 'Sydney and Melbourne each wanted to be the capital, so a new one was made between them, on sheep land. Walter Burley Griffin and his wife, Marion Mahony, who drew the plans, won the job from Chicago. The blue and gold are the city’s colours. The Northern Territory, the other territory, has the stars on black.',
    adopted: '1993',
    know: ['The two swans on Canberra’s arms are one black and one white, for the first Australians and those who came from Europe.'],
    remember: 'A castle and two swans, for the capital.',
    like: { 'australia-northern-territory': 'black and orange' },
  },
  'australia-northern-territory': {
    text: 'The flag of the Northern Territory has the Southern Cross on black, beside a white flower on ochre.',
    stories: [
      ['The artist and the desert rose', 'Robert Ingpen, who draws for children’s books, was asked for a flag when the Territory began to rule itself, and it went up in Darwin on 1 July 1978. The town was still being built again after Cyclone Tracy, which had flattened it at Christmas in 1974. The flower has seven petals here, though the real one has five.'],
    ],
    fits: 'Black and ochre are what Aboriginal people paint with, and they’re about a third of those who live there. The Aboriginal flag, of 1971, by Harold Thomas, is black and red with a yellow sun, and he was from the Territory. No Union Jack is on it, and the Capital Territory’s hasn’t one either. The six states all have.',
    adopted: '1978',
    remember: 'A desert rose on red earth.',
    like: { 'australia-australian-capital-territory': 'blue and yellow' },
  },
};
