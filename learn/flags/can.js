// What to say about the flag of each Canadian province and territory in the Flags quiz (quizzes/flags/data.js), by its code.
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
  'canada-alberta': {
    text: 'The flag of Alberta has a shield of mountains, prairie and wheat, on bright blue.',
    stories: [
      ['A shield for a queen’s daughter', 'Alberta’s named after Princess Louise Caroline Alberta, Queen Victoria’s daughter, whose husband was in charge of Canada. She was a sculptor and hated being bored. The flag was made for Canada’s 100th birthday in 1967, when a women’s group wrote to the premier that the province ought to have one. The blue’s called Alberta blue.'],
    ],
    fits: 'Before 1905 it was part of the Northwest Territories, and before that belonged to the Hudson’s Bay Company, which bought furs. Oil came in at Leduc in 1947, and it’s not on the shield. Saskatchewan, next door, was made on the same day and has a shield with a lion and three sheaves. British Columbia, over the Rockies, has a sun.',
    adopted: '1968',
    know: ['It’s a picture of the province from west to east: the Rockies, their foothills, the grass and the fields. The red cross is from the arms of the Hudson’s Bay Company.'],
    remember: 'Wheat below the Rockies.',
  },
  'canada-british-columbia': {
    text: 'The flag of British Columbia has the Union Jack with a crown, over a sun setting on the sea.',
    stories: [
      ['The sun that got moved', 'Arthur Beanlands, a clergyman in Victoria, drew the arms in 1895 with the sun at the top. Heralds in London said that the sun couldn’t be over the Union Jack, as the sun never sets on the British Empire, and that it looked as though it did. It was turned round in 1906. The flag came in 1960, on a new ferry.'],
    ],
    fits: 'British Columbia joined Canada in 1871, because it was promised a railway to the Pacific within ten years. It took 14. It was a colony of gold miners and fur traders, between America in the south and Alaska. More than 200 First Nations live there, most without ever having signed a treaty. Kiribati has a very like flag.',
    adopted: '1960',
    know: ['It’s where Canada ends in the Pacific, as the sun goes down. The motto of the province means “splendour without diminishment”.'],
    remember: 'The sun sets in the far west.',
  },
  'canada-manitoba': {
    text: 'The flag of Manitoba has a bison on a green shield, on a red flag with the Union Jack.',
    stories: [
      ['The Métis and the buffalo', 'In 1869 Louis Riel led the Métis, whose fathers were French traders and mothers Cree or Ojibwe, when Canada came to measure out their land. They hunted bison with hundreds of carts, and had a flag of their own, with a sign like an eight. He got them a province, Manitoba, in 1870. In 1885 he led another rising, and was hanged.'],
    ],
    fits: 'Manitoba and Ontario both took the Red Ensign in 1965, cross at losing Canada’s old one. A bison’s on the badge of the Mounted Police too. By 1889 there were hardly 1,000 bison left of 30 million or more. Many in Winnipeg would like a new flag, since people mix it up with Ontario’s, which has maple leaves.',
    adopted: '1965',
    know: ['It kept the look of Canada’s old flag, the Red Ensign, when the maple leaf took over.'],
    remember: 'A bison for the prairies.',
    like: { 'canada-ontario': 'three maple leaves, and no bison' },
  },
  'canada-new-brunswick': {
    text: 'The flag of New Brunswick has a gold lion on red, over a ship on the waves.',
    stories: [
      ['The people of the river', 'The ship isn’t a Viking one, but a galley with oars, which heralds use for the sea. New Brunswick built real ones by the hundred. The Marco Polo, from Saint John, was launched sideways into the mud in 1851, and then was the fastest in the world, to Australia and back in under six months. The flag’s from 24 February 1965, nine days after Canada’s.'],
    ],
    fits: 'In 1784 it was cut from Nova Scotia for people who’d been loyal to Britain in the American war, and had lost everything. The French who were there before, the Acadians, had been driven off in 1755, and many came back. They’ve a French flag with a gold star, which you see all along the coast. It’s officially in two languages.',
    adopted: '1965',
    know: ['The lion is for Brunswick in Germany, which belonged to King George III. The ship is for shipbuilding.'],
    remember: 'A lion over a galley.',
    like: { 'canada-prince-edward-island': 'trees, not a ship' },
  },
  'canada-newfoundland-and-labrador': {
    text: 'The flag of Newfoundland and Labrador has blue and red triangles on white, with a gold arrow.',
    stories: [
      ['The artist by the sea', 'Christopher Pratt was a painter of clean, empty rooms and shores. He was asked for a flag that would do for everyone, and it went up on Discovery Day, 24 June 1980. The blue’s for the sea, the white for snow and ice, the red for effort and the gold for faith in the future. The Beothuk, the first people of the island, had painted themselves red. The last, Shanawdithit, died in 1829.'],
    ],
    fits: 'Until 1949 Newfoundland was a country of its own, and joined Canada by 78,000 votes to 71,000. Many still fly a pink, white and green one. On 1 July 1916 its regiment went over the top on the Somme, 800 men, and 68 answered the roll next day. Before 1980 it had the Union Jack, as it had been Britain’s oldest colony.',
    adopted: '1980',
    know: ['The two red triangles are the island and the mainland. The arrow points to the future, and hung upright it looks like a sword, for those who died in war.'],
    remember: 'A piece of the Union Jack, with an arrow.',
  },
  'canada-northwest-territories': {
    text: 'The flag of the Northwest Territories has a shield between two blue panels, with a white fox and gold bars.',
    stories: [
      ['The boy who won a thousand dollars', 'Robert Bessant, a young man from Margaret, in Manitoba, won the competition in 1968, against over 3,000, and got 1,000 dollars. The blue’s for the lakes and the white in the middle for the ice and snow. Green is for the trees and red for the tundra, and the line between them on the shield is where the trees stop.'],
    ],
    fits: 'The Territories were once most of Canada. Alberta, Saskatchewan, the Yukon and in 1999 Nunavut were cut out of them. Franklin’s two ships were lost in 1846 looking for the passage at the top of the shield, and were found under the water in 2014 and 2016. Gold was replaced by diamonds in the 1990s. The arms have two narwhals on them.',
    adopted: '1969',
    know: ['The gold is for the mines and the fox for the fur trade. The wavy line at the top is the Northwest Passage through the ice.'],
    remember: 'Blue lakes, white snow and a fox.',
    like: { 'canada-yukon': 'green on one side' },
  },
  'canada-nova-scotia': {
    text: 'The flag of Nova Scotia has a blue diagonal cross on white, with a red lion on a gold shield.',
    stories: [
      ['The baronets of New Scotland', 'Sir William Alexander, a Scottish poet, was given the land by King James VI in 1621. To pay for it, he sold titles. For 3,000 marks you were a baronet, and since the law said that you had to take your land in person, a bit of Edinburgh Castle was called Nova Scotia for the day. The arms are from 1625. That’s why it’s the oldest flag of any British colony abroad.'],
    ],
    fits: 'The French had it, as Acadia, and took it back more than once. After 1773 Highlanders came by the shipload, and Gaelic’s still sung on Cape Breton. The flag had been used for ages, and in 2013 an 11-year-old girl, Regan Parker, found out for a school project that it had never been made law. So it was.',
    adopted: '1929',
    know: ['Nova Scotia means New Scotland. It’s Scotland’s flag with the colours the other way round, and the arms of Scotland’s kings on top.'],
    remember: 'Scotland inside out.',
  },
  'canada-nunavut': {
    text: 'The flag of Nunavut has a red stone figure between yellow and white, with a blue star.',
    stories: [
      ['Our land', 'On 1 April 1999, at midnight, in Iqaluit, it was 20 below, and there were fireworks and drums for Nunavut. It had taken the Inuit over 20 years of talking. John Amagoalik, called the father of Nunavut, had written to Canadians in 1977, “Will the Inuit disappear from the face of this earth?” Andrew Qappik, an artist from Pangnirtung, worked on the flag.'],
    ],
    fits: 'An inuksuk means like a person. Some say where to fish, and some that somebody was here. The blue and gold are for the riches of the land, sea and sky. The star never moves, and is for the wisdom of the old. It’s a fifth of Canada, with about 40,000 people. It was part of the Northwest Territories, whose flag has a fox.',
    adopted: '1999',
    know: ['It’s an inuksuk, a pile of stones that the Inuit build to guide travellers. The star is the North Star.'],
    remember: 'A stone figure in the snow.',
  },
  'canada-ontario': {
    text: 'The flag of Ontario has three gold maple leaves under a red cross on a shield, on a red flag with the Union Jack.',
    stories: [
      ['The premier who’d lost the fight', 'In 1964 John Robarts, the premier of Ontario, had been told that Canada would have a maple leaf, and thought that his province could at least keep the old Red Ensign. The queen had to say yes, for the Union Jack. It went up on 21 May 1965. Soldiers had carried one like it to Vimy, Dieppe and Normandy.'],
    ],
    fits: 'The three maple leaves on the shield, from 1868, came a century before the one on Canada’s. The cross is England’s. Ontario began in 1791 as Upper Canada, for people who’d fled from the American Revolution. Quebec, next door, has French lilies. Manitoba’s flag is the same but for its bison.',
    adopted: '1965',
    know: ['It was adopted in the same year as Canada’s new flag, by people who liked the old one.'],
    remember: 'Three maple leaves.',
    like: { 'canada-manitoba': 'a bison' },
  },
  'canada-prince-edward-island': {
    text: 'The flag of Prince Edward Island has a gold lion over a large oak and three small ones, with a red and white border.',
    stories: [
      ['The small under the great', 'The island’s motto, “Parva sub ingenti”, is from the Roman poet Virgil, and means the small under the protection of the great. In 1769 it became a colony of its own with hardly any people in it. In September 1864 men came from the mainland to talk of joining up into one Canada, and there was a circus in town, so nobody met them at the harbour.'],
    ],
    fits: 'The flag is a shield stretched out, and is from the arms of 1905. The lion’s on that of King Edward VII and of Prince Edward, Queen Victoria’s father, whom the island’s called after. It joined Canada only in 1873, after it had run out of money on a railway. Anne of Green Gables lives there. New Brunswick has a lion on top as well.',
    adopted: '1964',
    know: ['The large oak is England or Britain, and the three saplings are the three counties of the island.'],
    remember: 'Three little trees by a big one.',
    like: { 'canada-new-brunswick': 'a ship, not trees' },
  },
  'canada-quebec': {
    text: 'The flag of Quebec has a white cross and four white lilies on blue.',
    stories: [
      ['The flag that went up at three o’clock', 'On 21 January 1948 the premier of Quebec, Maurice Duplessis, had a new flag put on the tower of parliament at three in the afternoon, before anybody could argue. The Union Jack was taken down. A priest, Elphège Filiatrault, had made one very like it in 1902. Then the lilies had leaned in to the middle, and they were stood upright.'],
    ],
    fits: 'Montcalm’s soldiers are said to have had such a banner when they beat the British at Carillon in 1758. The next year Quebec fell. Quebec has twice voted on leaving Canada, in 1980 and 1995, and the second time 50.6 in 100 said no. Its day is 24 June, for Saint John the Baptist. Nova Scotia’s is as old in spirit, from the other side.',
    adopted: '1948',
    know: ['The fleur-de-lis was the sign of the kings of France. The flag is called the Fleurdelisé.'],
    remember: 'French lilies.',
  },
  'canada-saskatchewan': {
    text: 'The flag of Saskatchewan has green over yellow, with a red lily and a shield.',
    stories: [
      ['The man who got a call', 'Anthony Drake was a teacher at Hodgeville, from England, who sent in 13 designs for Saskatchewan’s flag. He’d gone home when it was picked from over 4,000, in 1969, and had to be found and told. He’d never seen it fly in its own place until he was brought back in 2016 at last. The lily used to be all over the prairie, and you aren’t allowed to pick it.'],
    ],
    fits: 'The colours were made for a province of two halves, woods and wheat. The green’s at the top, as on the map. The shield, from 1906, has a lion and three sheaves. It was cut from the Northwest Territories in 1905, as Alberta was. In 1962 it was the first with free doctors for all. The straight lines of its borders are nobody’s river.',
    adopted: '1969',
    know: ['Green is for the forests of the north, and yellow for the grain of the south. The prairie lily is the province’s flower.'],
    remember: 'Forest, wheat and a lily.',
  },
  'canada-yukon': {
    text: 'The flag of the Yukon has green, white and blue stripes, with a shield over a wreath of pink flowers.',
    stories: [
      ['The gold rush', 'On 16 August 1896 Keish, also called Skookum Jim, his sister Kate and her husband, George Carmack, found gold in a creek by the Klondike river. 100,000 people set out from Seattle and San Francisco, and 30,000 or so got there, over a pass with a ton of food each. Jack London came and got scurvy and stories. Lynn Lambert, a student, won 100 dollars for the flag.'],
    ],
    fits: 'Fireweed’s the first thing to grow after a forest has burned. Green’s for the woods, white for the snow and blue for the rivers. On the arms are two red hills with gold in them, and a cross for England. The Yukon was taken out of the Northwest Territories in 1898, to keep order among the miners. Alaska’s next to it.',
    adopted: '1968',
    know: ['The flowers are fireweed. The dog on top of the shield is a malamute, which pulled sleds in the gold rush.'],
    remember: 'A husky over the flowers.',
    like: { 'canada-northwest-territories': 'blue on both sides' },
  },
};
