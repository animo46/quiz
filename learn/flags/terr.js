// What to say about the flag of each territory in the Flags quiz (quizzes/flags/data.js), by its code.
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
  ai: {
    text: 'The flag of Anguilla has three orange dolphins in a ring, on a Blue Ensign.',
    stories: [
      ['The invasion that wasn’t', 'In 1967 Britain joined Anguilla to Saint Kitts and Nevis, and the Anguillians put the police on a plane and sent them away. They flew the three dolphins and said that they were a republic. On 19 March 1969 over 300 British paratroopers and 40 London policemen landed. Nobody fired a shot. The islanders asked them in, as going back to Britain was just what they wanted.'],
    ],
    fits: 'Anguilla is the furthest north of Britain’s Leeward Islands, long and flat, and named after an eel. The dolphins came from the flag of 1967. The Blue Ensign, with the Union Jack in the corner, is what most of Britain’s territories have, such as Montserrat and the British Virgin Islands.',
    adopted: '1990',
    know: ['The dolphins stand for unity, strength and endurance. They were on the flag that Anguilla flew in 1967, when it refused to be joined to Saint Kitts.'],
    remember: 'Three dolphins going round.',
  },
  bm: {
    text: 'The flag of Bermuda has a lion holding a picture of a shipwreck, on a red flag with the Union Jack.',
    stories: [
      ['The wreck that Shakespeare heard about', 'In July 1609 the Sea Venture, on her way to feed the starving settlers in Virginia, was caught in a hurricane and ran on to the rocks of Bermuda. All 150 people got ashore, and the dog. They lived on wild pigs and turtles, built two boats and sailed on. A letter about it reached London, and Shakespeare’s The Tempest came out of it.'],
    ],
    fits: 'Bermuda is Britain’s oldest colony that’s still one, in the Atlantic, 650 miles from America. Its flag is red and not blue, as merchant ships’ are, and as Canada’s was. The motto under the shield, “Quo fata ferunt”, means wherever the fates take us.',
    adopted: '1910',
    know: ['It’s the wreck of the Sea Venture in 1609, whose crew were the first people to settle the island.'],
    remember: 'Bermuda’s is red, when nearly all the others are blue.',
  },
  io: {
    text: 'The flag of the British Indian Ocean Territory has blue and white waves, with the Union Jack, a palm tree and a crown.',
    stories: [
      ['The people who were told to pack', 'Between 1968 and 1973 Britain put about 1,500 Chagossians on ships to Mauritius and the Seychelles, so that America could have Diego Garcia, the largest island, for a base. An official called them “a few Man Fridays”. Their dogs were gassed. Olivier Bancoult, who was four, has spent his life in the courts trying to get them home.'],
    ],
    fits: 'The flag came in 1990 for the territory’s 25th birthday, and hardly anyone’s there to see it. Mauritius says that the islands are its own, and in 2019 the top court of the United Nations agreed. In 2025 Britain signed a treaty to give them back and rent the base. The palm and crown are the only land on the flag.',
    adopted: '1990',
    know: ['The waves are the Indian Ocean. Nobody but the military lives there now: the islanders were sent away by 1973 to make room for an American base.'],
    remember: 'The wavy one.',
    wiki: 'Flag of the British Indian Ocean Territory',
  },
  vg: {
    text: 'The flag of the British Virgin Islands has a woman in white among gold lamps, on a Blue Ensign.',
    stories: [
      ['Eleven thousand virgins', 'Saint Ursula, a princess from Britain, is said to have gone to Rome with 11,000 maidens, and the Huns killed them all at Cologne on the way home. The number’s probably a mistake for 11. In November 1493 Columbus saw so many small islands here that he thought of them. Each lamp on the flag stands for one thousand, and she holds the 12th.'],
    ],
    fits: 'The British islands, with Tortola the biggest, are next to the American ones, which have an eagle and no saint. Pirates hid among them, and Norman Island may be the one in Treasure Island. They’re now full of yachts, and of companies that exist on paper. The motto is “Vigilate”, be watchful, from the Bible story of the lamps.',
    adopted: '1960',
    know: ['She’s Saint Ursula, and the 12 lamps stand for her 11,000 virgin followers. Columbus named the islands after them.'],
    remember: 'A saint for the Virgin Islands.',
    like: { ms: 'a woman in green, with a harp' },
    wiki: 'Flag of the British Virgin Islands',
  },
  ky: {
    text: 'The flag of the Cayman Islands has a shield with a lion and three green stars, under a turtle and a pineapple.',
    stories: [
      ['The wreck of the ten sail', 'On a February night in 1794 ten ships ran on to the reef at Grand Cayman, one behind the other, as the first had fired a gun to warn the rest and they thought that it meant follow. The people of the East End rowed out and saved nearly everyone. The story goes that King George III said that they’d never have to pay tax or go to war for it. It isn’t true, but they still pay no income tax.'],
    ],
    fits: 'The pineapple’s for Jamaica, which used to rule them, and the motto’s from the Psalms: “He hath founded it upon the seas”. The islands lie south of Cuba and are one of the biggest places for banks in the world. The other British islands of the Caribbean, such as the Turks and Caicos, have like flags.',
    adopted: '1959',
    know: ['The stars are the three islands. Columbus called them Las Tortugas, for their turtles.'],
    remember: 'The turtle on top.',
    wiki: 'Flag of the Cayman Islands',
  },
  fk: {
    text: 'The flag of the Falkland Islands has a ram over a sailing ship, on a Blue Ensign.',
    stories: [
      ['The day the flags changed', 'On 2 April 1982 Argentine soldiers landed in the Falklands and put up their own flag at Government House in Stanley. Britain sent a fleet 8,000 miles. Over 900 people died, most of them from Argentina. On 14 June the general gave in, and the signal said, “The Falkland Islands are once more under the government desired by their inhabitants. God save the queen.”'],
    ],
    fits: 'Argentina calls the islands the Malvinas, and still says that they’re its own. In 2013 the islanders voted on staying British, and only three said no. The motto is “Desire the right”, after John Davis’s ship of 1592. There are about 3,500 people, half a million sheep and a million penguins. South Georgia’s flag has a penguin on it.',
    adopted: '1999',
    know: ['The ram stands on tussock grass, and wool was the main business for a century. The ship is the Desire, which is said to have found the islands in 1592.'],
    remember: 'A sheep, on islands full of sheep.',
    wiki: 'Flag of the Falkland Islands',
  },
  gi: {
    text: 'The flag of Gibraltar has a red castle with a gold key hanging from its gate, on white and red.',
    stories: [
      ['The keys at the gate', 'In the Great Siege, from 1779 to 1783, Spain and France tried for over three years to starve Gibraltar out. The governor, General Eliott, wore the keys of the gates on his belt and is said to have slept with them. Soldiers still march through the town with four big keys and say, “Halt! Who comes there?” “The keys.” “Whose keys?” “King Charles’s keys.”'],
    ],
    fits: 'Gibraltar was taken from Spain in 1704, and Spain would like it back. In 1967 12,138 people voted to stay British and 44 to join Spain. Unlike most British territories, it has a flag with no Union Jack on it. The castle isn’t the real one on the Rock, which the Moors built.',
    adopted: '1982',
    know: ['Gibraltar was the key to the Mediterranean. Its arms were granted by Queen Isabella of Castile in 1502.'],
    remember: 'The only British territory overseas without the Union Jack on its flag.',
  },
  ms: {
    text: 'The flag of Montserrat has a woman in green with a harp and a cross, on a Blue Ensign.',
    stories: [
      ['The Irish of the Caribbean', 'In the 1630s Irish Catholics who weren’t welcome on Saint Kitts went over to Montserrat. They grew tobacco and then sugar, and kept slaves. On 17 March 1768 the slaves planned to rise while their masters were drunk for Saint Patrick’s Day. They were found out and nine were hanged. The day’s a holiday there now, for both things.'],
    ],
    fits: 'Your passport gets a green shamrock there. In 1995 the volcano woke up, and it buried Plymouth, the capital, in ash up to the roofs. Two thirds of the people left, many of them for Britain. George Martin, who produced the Beatles, had had a studio on the island. The British Virgin Islands have the other flag with a woman.',
    adopted: '1960',
    know: ['She’s Erin, who stands for Ireland, as many of the first settlers were Irish.'],
    remember: 'The Emerald Isle of the Caribbean.',
    like: { vg: 'a woman in white, with lamps' },
  },
  pn: {
    text: 'The flag of the Pitcairn Islands has an anchor and a Bible on a green and blue shield, under a wheelbarrow.',
    stories: [
      ['The end of the Bounty', 'Fletcher Christian and eight other mutineers from HMS Bounty, with some men and women from Tahiti, found Pitcairn in January 1790. It was in the wrong place on the maps. They burned the ship so that nobody would see it. Within ten years nearly all the men had killed each other. One, John Adams, was left, with a Bible, nine women and 19 children.'],
    ],
    fits: 'Pitcairn is Britain’s last territory in the Pacific, and has about 40 people, many of them called Christian. The wheelbarrow’s for the work of the first settlers, and the plant is miro, which is carved to sell to ships. In 1856 the whole island moved to Norfolk Island, and a few went home. Norfolk has a tree on its flag.',
    adopted: '1984',
    know: ['They’re from HMS Bounty: most islanders are descended from its mutineers, who hid here in 1790.'],
    remember: 'The Bounty’s anchor.',
    wiki: 'Flag of the Pitcairn Islands',
  },
  sh: {
    text: 'The flag of Saint Helena has a plover above a sailing ship, on a Blue Ensign.',
    stories: [
      ['The emperor in the damp house', 'In October 1815 the British put Napoleon on Saint Helena, 1,200 miles from Africa, where he couldn’t get away again. He grumbled about the food and the rats, dug a sunk garden so that his guards couldn’t see him, and told his life story. He died on 5 May 1821. Some think that he was poisoned by the green wallpaper. His tomb has no name, as they couldn’t agree on one.'],
    ],
    fits: 'The East India Company’s ships stopped there on the way home, and that’s the ship on the shield, with the cross of Saint George. Ascension and Tristan da Cunha are ruled with it, and have flags of their own. Until 2017 the only way in was five days on a boat. The wirebird has legs like wires.',
    adopted: '1984',
    know: ['The plover, called the wirebird, lives nowhere else.'],
    remember: 'A small plain shield with a ship.',
    like: { ac: 'turtles beside its shield', ta: 'lobsters beside its shield' },
  },
  gs: {
    text: 'The flag of South Georgia and the South Sandwich Islands has a lion with a torch, held up by a seal and a penguin, with a reindeer on top.',
    stories: [
      ['Shackleton’s walk', 'In May 1916 Ernest Shackleton, whose ship the Endurance had been crushed in the ice, landed on South Georgia in an open boat. With two others he walked for 36 hours over mountains that nobody had crossed. At the whaling station the manager asked who they were. “My name is Shackleton.” He saved all his 28 men. He’s buried there, since he died on the way south again in 1922.'],
    ],
    fits: 'Nobody lives there now but a few scientists and officials, five million seals, and king penguins by the hundred thousand. The whalers left in 1965, and rats and reindeer were cleared out by 2018. Argentina landed scrap-metal men in March 1982, and that began the Falklands War. The lion with a torch is for exploring.',
    adopted: '1985',
    know: ['The reindeer were brought by Norwegian whalers. They have since been removed, to save the plants.'],
    remember: 'A seal and a penguin: the far south.',
  },
  tc: {
    text: 'The flag of the Turks and Caicos Islands has a conch shell, a lobster and a cactus on a yellow shield.',
    stories: [
      ['The igloo mistake', 'On an old flag of the Turks and Caicos there was a picture of men raking heaps of salt. Somebody in London in the 1800s thought that they were igloos, and drew in a door. It stayed like that for nearly 100 years, on a tropical island. In 1968 the shield was made again with a conch, a lobster and a cactus.'],
    ],
    fits: 'Bermudians came down each summer to rake the salt, and slaves worked at it till it blinded them. The islands are at the end of the Bahamas, and were ruled with them, and later with Jamaica. More than once a Canadian politician has said that they could join Canada, for the winter sun. Conch is still the main thing to eat.',
    adopted: '1968',
    know: ['The cactus is a Turk’s cap, whose red top looks like a fez. It gave the Turks Islands their name.'],
    remember: 'Yellow shield, seafood and a cactus.',
    wiki: 'Flag of the Turks and Caicos Islands',
  },
  ac: {
    text: 'On the flag of Ascension Island, two green turtles hold up a shield with a green mountain.',
    stories: [
      ['The stone frigate', 'When Napoleon was on Saint Helena the British put soldiers on Ascension, 800 miles away, so that nobody could use it to save him. The navy wrote it down as a ship, HMS Ascension. It was bare lava. From 1850, on the advice of the botanist Joseph Hooker, they planted trees on top of the mountain, and now it has a cloud forest that’s all made by people.'],
    ],
    fits: 'That’s the green mountain on the shield. Nobody’s from Ascension: everyone there has a job, and has to leave when it’s over. American rockets are tracked from it, and planes to the Falklands stopped there. The turtles swim over 1,400 miles to lay their eggs where they were hatched. Saint Helena and Tristan da Cunha share its governor.',
    adopted: '2013',
    know: ['Ascension used the Union Jack until it had a flag of its own. Turtles swim here from Brazil to lay their eggs.'],
    remember: 'Turtles.',
    like: { ta: 'lobsters, not turtles', sh: 'a plain shield' },
  },
  ta: {
    text: 'On the flag of Tristan da Cunha, two lobsters hold up a shield with four albatrosses.',
    stories: [
      ['The whole island in the boats', 'On 10 October 1961 the volcano on Tristan da Cunha split open right behind the only village, and all 264 people went off in boats. They were taken to England, near Southampton, and got jobs, televisions and colds. In 1963 they voted by 148 to five to go home, and did. They’re still growing potatoes there.'],
    ],
    fits: 'It’s the most cut-off place in the world that people live in: the nearest neighbours are on Saint Helena, 1,500 miles away. It began with a Scottish corporal, William Glass, in 1816. There are about 240 people and seven surnames or so. The motto is “Our faith is our strength”, and the village is called Edinburgh of the Seven Seas.',
    adopted: '2002',
    know: ['The lobsters are caught and sold abroad, and are the island’s main business. A longboat is on top.'],
    remember: 'Lobsters.',
    like: { ac: 'turtles, not lobsters', sh: 'a plain shield' },
  },
  im: {
    text: 'The flag of the Isle of Man has three legs in armour, joined at the thigh, on red.',
    stories: [
      ['The god who rolled down the hill', 'Manannán, a sea god who gave the island its name, hid it from its enemies in his cloak of mist, and set his legs on fire and rolled down the hill like a wheel. That’s one tale of the three legs. The real ones are from the kings who ruled Mann in the 1200s, and are on a great sword. Sicily has three legs as well, without the armour.'],
    ],
    fits: 'The Isle of Man isn’t in the United Kingdom, but belongs to the crown, as do Jersey and Guernsey. It was the Vikings’, then Scotland’s. Tynwald, its parliament, is over 1,000 years old, and gave women who owned houses the vote in 1881. The motorbikes of the TT race round it each summer. The flag flies in the wind from any side, like the motto.',
    adopted: '1932',
    know: ['The motto that goes with them means “whichever way you throw it, it will stand”.'],
    remember: 'Three legs.',
    wiki: 'Flag of the Isle of Man',
  },
  je: {
    text: 'The flag of Jersey has a red diagonal cross on white, with three gold lions under a crown.',
    stories: [
      ['The toad on the boat', 'Charles II hid on Jersey as a boy when his father, Charles I, had lost the war, and it was the first place to call him king, in 1649. He gave Sir George Carteret, its governor, some land in America, and that’s New Jersey. The old flag was a plain red cross like this, and nobody knows why. In 1981 the three lions were put on top.'],
    ],
    fits: 'The Channel Islands are what’s left to the crown of William the Conqueror’s Normandy. The plain cross was the same as Saint Patrick’s, which is Ireland’s, so it had to be changed. The Germans held them from 1940 until 9 May 1945, Liberation Day. The crown’s that of the Plantagenets. People from there are called toads by those of Guernsey.',
    adopted: '1981',
    know: ['The lions are from the seal that Edward I gave the island in 1279.'],
    remember: 'A red diagonal cross, with a crown on top.',
  },
  gg: {
    text: 'The flag of Guernsey has a red cross on white, with a gold cross inside it.',
    stories: [
      ['The Conqueror’s cross', 'William the Conqueror’s banner, a gift from the pope, is seen on the Bayeux Tapestry with a gold cross. Guernsey people say that they conquered England in 1066, and not the other way about. In 1985 they put the cross on Saint George’s red one. The French writer Victor Hugo lived there from 1855, thrown out by his own emperor, and wrote Les Misérables standing up, looking at the sea.'],
    ],
    fits: 'Guernsey rules itself, under the crown, and has its own money, with a one-pound note. Alderney and Sark belong to it, and have flags of their own. No cars are let on to Sark. Donkeys are the badge of the people, for being stubborn. Jersey, the bigger island, has a red cross that goes corner to corner.',
    adopted: '1985',
    know: ['The gold cross is from the banner of William the Conqueror. It was added because Guernsey and England had the same flag at the Commonwealth Games.'],
    remember: 'England’s flag, with a gold cross from Normandy.',
  },
  mq: {
    text: 'The flag of Martinique has green over black, with a red triangle.',
    stories: [
      ['The snake flag', 'Until 2023 Martinique was often shown with a flag of blue with a white cross and four snakes, which was from 1766 and flew on ships that carried slaves. Many people there couldn’t stand it. President Macron had it taken off police uniforms in 2018. In 2023 the island’s council chose the red, green and black of those who’d fought for freedom since the 1960s.'],
    ],
    fits: 'Martinique is as much a part of France as Paris, and uses the euro. In 1902 the volcano Mont Pelée killed 28,000 people in Saint-Pierre in two minutes, and one of the few who lived was in the prison. The poet Aimé Césaire was the mayor of its capital for 56 years. New Caledonia and French Polynesia are French too.',
    adopted: '2023',
  },
  nc: {
    text: 'The flag of New Caledonia has blue, red and green stripes, with a black spire on a yellow circle.',
    stories: [
      ['Two flags on one pole', 'On 18 November 1984, election day, Éloi Machoro, a Kanak, broke open a ballot box with an axe. The next months were almost a war with the French settlers. In 1988 the leaders, Jean-Marie Tjibaou and Jacques Lafleur, shook hands. Tjibaou was shot by one of his own a year later. Since 2010 the Kanak flag has flown next to France’s.'],
    ],
    fits: 'The spire’s wound with shells, through which ancestors speak. The blue’s for the sky, the red for blood and the green for the land. New Caledonia has a quarter of the world’s nickel, or so, and was a prison colony. In three votes, from 2018 to 2021, it said no to leaving, and the last was boycotted. There were riots in 2024. Vanuatu, just north, is free.',
    adopted: '2010',
    know: ['The spire goes on the roof of a Kanak chief’s house. It’s flown beside the French flag.'],
    remember: 'A carved spire against the sun.',
  },
  pf: {
    text: 'The flag of French Polynesia has red, white and red stripes, with a canoe between the sun and the sea.',
    stories: [
      ['Queen Pōmare', 'In 1843 a French admiral pulled down the flag of Queen Pōmare IV of Tahiti, because she’d put a crown on it. She fled to a British ship and wrote to Queen Victoria for help. None came. Her son gave the islands up to France in 1880. Red and white were the colours of her flag, and this one’s been allowed since 1984, beside the French one.'],
    ],
    fits: 'The canoe’s a double one, like those in which people found every island in the Pacific, by the stars. French Polynesia has 118 islands over an area as big as Europe. Between 1966 and 1996 France set off 193 nuclear bombs there. The painter Gauguin is buried in the Marquesas. The Cook Islands and Hawaii are its cousins.',
    adopted: '1984',
    know: ['The five figures in the canoe are the five groups of islands.'],
    remember: 'A canoe under the sun.',
  },
  pr: {
    text: 'The flag of Puerto Rico has red and white stripes, with a white star in a blue triangle.',
    stories: [
      ['The flag that could get you ten years', 'In June 1948 a law in Puerto Rico made it a crime to own its own flag, even at home, or to sing about being free. You could get ten years. In 1950 nationalists shot at President Truman’s house. In 1952 the flag was made official, but with a darker blue, like the American one, and the law went in 1957. Which blue you fly still says what you think.'],
    ],
    fits: 'Puerto Rico went from Spain to the United States in 1898. Its people are Americans, but can’t vote for the president unless they move. It was drawn in New York in 1895 by people who were working with the Cubans, whose flag it turns inside out. After Hurricane Maria in 2017, which killed nearly 3,000, black ones went up.',
    adopted: '1895',
    know: ['It’s Cuba’s flag with the colours swapped. It was designed when both were fighting to be free of Spain.'],
    remember: 'Puerto Rico has red stripes and a blue triangle. Cuba has blue stripes and a red triangle.',
  },
  gu: {
    text: 'The flag of Guam has a beach with a palm tree and a sailing canoe, on blue with a red border.',
    stories: [
      ['The lovers of Two Lovers Point', 'A Chamorro girl on Guam was to marry a Spanish captain, in the story, but loved a poor young man. They tied their long black hair together and jumped off a cliff. That cliff’s behind the palm on the flag. Helen Paul, the wife of a navy officer, drew it in 1917. In 2 years and 7 months under Japan, from December 1941, people were beaten and beheaded, and the red edge is said to be for them.'],
    ],
    fits: 'Guam was Spanish for over 200 years, and has been American since 1898, when its governor thought that the guns of a ship were a salute, and said sorry that he’d no powder to answer. It says “Where America’s day begins”. The Northern Marianas, next to it, have the same Chamorro people, and a stone pillar on theirs.',
    adopted: '1948',
    know: ['The picture is in the shape of the stones that the Chamorro people threw with slings.'],
    remember: 'It has its name on it.',
  },
  vi: {
    text: 'The flag of the US Virgin Islands has a yellow eagle between the letters V and I.',
    stories: [
      ['Percival’s cartoon', 'In 1921 Admiral Kittelle, the governor, wanted a flag for the islands that America had just bought. He asked Percival Sparks, who drew cartoons, and Sparks put the American eagle on paper. His wife, Grace, and her sister, Blanche, sewed it on heavy cotton. The three arrows are for the three main islands, Saint Thomas, Saint John and Saint Croix.'],
    ],
    fits: 'The United States paid Denmark 25 million dollars in gold in 1917, for fear that the Germans would get them. Denmark had freed its slaves there in 1848, after General Buddhoe led a march. They still drive on the left, the only place under the American flag that does. The British Virgin Islands, a short sail away, have Saint Ursula.',
    adopted: '1921',
    remember: 'V and I for Virgin Islands.',
    wiki: 'Flag of the US Virgin Islands',
  },
  as: {
    text: 'On the flag of American Samoa, an eagle flies along a white triangle with a red edge, on blue.',
    stories: [
      ['The chiefs who signed', 'In 1900 the chiefs of Tutuila signed their island over to the American navy, which wanted its deep harbour, Pago Pago. Tui Manuʻa, the king of the eastern islands, held out until 1904. The flag was first raised on 17 April 1960, the same day as in 1900. The eagle’s bringing the signs of the chiefs along, and isn’t taking them off, people there like to say.'],
    ],
    fits: 'The other half of Samoa went to Germany, then New Zealand, and has been independent since 1962 with a red and blue flag. American Samoans are the only people born on American soil who aren’t citizens straight away. More of its young men play in the NFL, for its size, than from anywhere. Red, white and blue are used by both.',
    adopted: '1960',
    know: ['It carries a war club and a fly whisk, which are signs of a Samoan chief’s power.'],
    remember: 'An American eagle with Samoan things in its claws.',
  },
  mp: {
    text: 'The flag of the Northern Mariana Islands has a white star over a grey stone pillar, inside a ring of flowers.',
    stories: [
      ['The house of Taga', 'On Tinian there are stones 4.5 metres high, that a giant chief called Taga is said to have cut and carried for his house. From the same small island, on 6 August 1945, the Enola Gay took off with the bomb for Hiroshima. In June 1944, on Saipan, hundreds of Japanese families had jumped off the cliffs rather than be caught.'],
    ],
    fits: 'The blue’s for the Pacific, with the Mariana Trench, the deepest place in the sea, just by. The flowers are the mwar, a wreath that the Carolinian people give, who are the other people of the islands. They voted in 1975 to join the United States. Guam, which is the same chain, has been apart since 1898.',
    adopted: '1976',
    know: ['It’s a latte stone: the old Chamorro houses stood on pillars like that.'],
    remember: 'A garland on the sea.',
    wiki: 'Flag of the Northern Mariana Islands',
  },
  aw: {
    text: 'The flag of Aruba has a red star with four points on light blue, over two thin yellow stripes.',
    stories: [
      ['Betico’s day', 'Aruba belonged to the same Dutch colony as Curaçao, and felt pushed about by it. Gilberto “Betico” Croes went from door to door for years to get it a place of its own. On 18 March 1976 it had a flag, picked from 700 by Whitney Smith, who’d also done Guyana’s. Croes was in a car crash on the night before the island got what he’d wanted, 1 January 1986, and never woke up.'],
    ],
    fits: 'The two yellow stripes are for tourists and for the gold, aloe and oil that came before. The star’s red for the old brazilwood and for blood. Aruba is still in the Kingdom of the Netherlands, as Curaçao and Sint Maarten are, and people speak Papiamento. It’s dry and windy, and out of the way of the hurricanes.',
    adopted: '1976',
    know: ['The star’s points are the four corners of the world, from which the people came.'],
    remember: 'A red star with four points.',
    like: { cw: 'two white stars, and one yellow stripe' },
  },
  cw: {
    text: 'The flag of Curaçao has two white stars and a yellow stripe on dark blue.',
    stories: [
      ['Tula', 'On 17 August 1795 Tula, a slave on Curaçao, told his master that he and the others weren’t going to work any more. He’d heard that the French had freed their slaves, and the French now held Holland. “We want nothing but our freedom,” he told a priest. A thousand joined him. After a month he was caught and broken on a wheel. In 2023 the Dutch government made him a hero.'],
    ],
    fits: 'Martin den Dulk’s design was chosen from 1,781, and the stars’ five points are for the continents. Curaçao was the biggest slave market of the Dutch, and is now known for a blue drink and painted houses. It went its own way in the kingdom in 2010. In 2025 it became the smallest country ever to get to a football World Cup.',
    adopted: '1984',
    know: ['The stars are Curaçao and its small neighbour, Klein Curaçao. The stripe is the sun between the sea and the sky.'],
    remember: 'One star big, one star small, for one island big and one small.',
    like: { aw: 'one red star, and two yellow stripes' },
  },
  sx: {
    text: 'The flag of Sint Maarten has red over blue, with a coat of arms on a white triangle.',
    stories: [
      ['The walk that split an island', 'In 1648 a Frenchman and a Dutchman are said to have walked round the island from the same spot, one each way, to settle the border. The Frenchman had wine and the Dutchman gin, so France got more. Roselle Richardson, a young woman, designed the flag, and it went up on 13 June 1985. Planes come in to land just over people’s heads on the beach.'],
    ],
    fits: 'On the arms are the courthouse, a yellow flower and a memorial to the friendship of the two halves. The French side, Saint-Martin, uses France’s flag. You can walk between them without a passport. In 2017 Hurricane Irma broke nearly every roof. The Philippines has a like shape, with yellow suns on it.',
    adopted: '1985',
    know: ['The arms have the old courthouse in Philipsburg, and a pelican on top.'],
    remember: 'The Dutch colours, with the white pushed to one side.',
  },
  gl: {
    text: 'The flag of Greenland has white over red, with a circle that has the colours the other way round.',
    stories: [
      ['The sun on the ice', 'Thue Christiansen, a teacher and artist who was in the government, drew Greenland’s flag and won the vote in parliament by 14 to 11. Others had wanted a cross, as in all of the other Nordic countries. It was put up on 21 June 1985, the longest day, when there’s no night at all. It has Denmark’s colours, though he said that it had nothing to do with them.'],
    ],
    fits: 'Greenland has ruled itself in most things since 1979, but is part of the kingdom of Denmark. About 57,000 people live round the edge of an ice sheet two miles thick. Its flag’s called Erfalasorput, our flag. In 2025 and 2026 President Trump said that America should have it, and people came out in the snow with this flag to say no.',
    adopted: '1985',
    know: ['The large white part is the ice, and the red part of the circle the sun setting over the sea. It narrowly won the vote against a green and white cross.'],
    remember: 'The sun going down into the sea.',
  },
  fo: {
    text: 'The flag of the Faroe Islands has a red cross edged with blue, on white.',
    stories: [
      ['The student in the church', 'On 22 June 1919 Jens Oliver Lisberg, a student from the village of Fámjin, went home from Copenhagen for a wedding, and the flag that he and his friends had drawn hung in the churchyard. He died of the flu the next year. The first one’s still in the church. In 1930, at a feast in Iceland, it was first flown abroad.'],
    ],
    fits: 'Red and blue were in old Faroese hats, and white’s for the foam of the sea and the sky. When the Germans took Denmark in 1940 the British held the islands, and asked their boats, which brought fish to Britain, not to fly the Danish flag. There are more sheep than people. Iceland and Norway have the same three colours, in other orders.',
    adopted: '1940',
    know: ['Students made it in 1919. Britain recognised it on 25 April 1940, while Denmark was occupied by Germany, and that’s now Flag Day.'],
    remember: 'Norway’s colours, but with a white field.',
    wiki: 'Flag of the Faroe Islands',
  },
  ck: {
    text: 'The flag of the Cook Islands has a ring of 15 white stars, with the Union Jack on blue.',
    stories: [
      ['The navy of stars', 'In 1973 the Cook Islands took a green flag with 15 gold stars, for the government of Albert Henry, the first prime minister. In 1978 he lost his place, since he’d flown his voters in from New Zealand and paid with public money. The new government didn’t want his flag. On 4 August 1979 it went blue, with the Union Jack.'],
    ],
    fits: 'The islands rule themselves, but the people are citizens of New Zealand, and more of them live there than at home. James Cook called them something else, and never saw the biggest, Rarotonga. The canoes that took the first Māori to New Zealand are said to have left from it. Niue has the same bargain. The stars are all one size so that no island’s better.',
    adopted: '1979',
    know: ['There’s a star for each of the 15 islands.'],
    remember: 'Fifteen islands in a ring.',
    wiki: 'Flag of the Cook Islands',
  },
  nu: {
    text: 'The flag of Niue has yellow, with stars on the Union Jack.',
    stories: [
      ['The premier’s wife', 'Patricia Rex, the wife of the first premier, Robert Rex, thought of Niue’s flag, and it went up on 15 October 1975. The yellow’s for the warm feeling between Niue and New Zealand. Four small stars on the Union Jack are the Southern Cross. In 1774 Captain Cook had been met by men with red teeth and spears, and called it Savage Island. It was only the juice of a banana.'],
    ],
    fits: 'Niue’s a single lump of coral, with cliffs and no river, and has about 1,700 people. Many times more live in Auckland. It rules itself, tied to New Zealand like the Cook Islands. In 2003 it was the first place in the world with free wireless internet for all. No other flag has the Union Jack on yellow.',
    adopted: '1975',
    know: ['The large star in the middle is Niue, standing alone in the ocean. It’s very unusual to add anything to the Union Jack itself.'],
    remember: 'Nearly all yellow.',
  },
  tk: {
    text: 'On the flag of Tokelau, a yellow canoe sails towards the Southern Cross, on blue.',
    stories: [
      ['The vote that failed twice', 'New Zealand would have been glad to let Tokelau go. In 2006 and 2007 the people, about 1,500 of them on three rings of coral, voted on it. Two thirds had to say yes, and the second time it was short by 16 votes. The flag had been drawn by then. It was handed to the leaders by New Zealand’s governor-general in 2009.'],
    ],
    fits: 'The stars are the Southern Cross, four of them, for the three islands and a fourth, Swains, which America has. There’s no airport, no town, and hardly any land above three metres. It’s a day by boat from Samoa. In 2012 it became the first place to get nearly all its power from the Sun. The canoe’s moving, as the voting may again.',
    adopted: '2009',
    know: ['The canoe is for the search for the best way to govern the islands.'],
    remember: 'A sail like a shark’s fin.',
  },
  nf: {
    text: 'The flag of Norfolk Island has a green pine tree on white, between two green stripes.',
    stories: [
      ['The prison in paradise', 'Norfolk Island was twice a prison for the worst convicts from Australia, so cruel that when a priest came to tell some that they’d been let off the death penalty, those who were still to hang thanked God, and the others wept. In 1856 it was empty. The queen gave it to the people of Pitcairn, 194 of them, the children of the Bounty’s mutineers.'],
    ],
    fits: 'They still speak a mix of old English and Tahitian there. The pine was meant for masts, and turned out to snap. Now it’s a pot plant everywhere. Australia took away the island’s own parliament in 2015, and many are still cross. Christmas Island and Cocos are Australian too. Lebanon has the other flag that’s all about a tree.',
    adopted: '1979',
    know: ['It’s the Norfolk pine, which grows wild only here. Captain Cook thought that it would make good masts for ships.'],
    remember: 'The Norfolk pine on Norfolk Island.',
  },
  cx: {
    text: 'The flag of Christmas Island has green and blue halves, with a golden bird, a map and the Southern Cross.',
    stories: [
      ['The march of the crabs', 'When the rains start, at the end of the year, about 100 million red crabs walk from the forest of Christmas Island down to the sea to breed. They go over roads, through houses and up walls. People have built them bridges. The eggs have to be let go before dawn at one turn of the tide. In 1986 Tony Couch won 100 dollars for the flag.'],
    ],
    fits: 'Captain William Mynors named it on Christmas Day in 1643. It’s near Java, and Britain dug phosphate there with workers from China and Malaya, so their families are most of the people. Singapore gave it up to Australia in 1958. The stars are Australia’s. The bird, with a long gold tail, nests nowhere else in that colour.',
    adopted: '2002',
    know: ['The bird is the golden bosun, which nests here. Green and blue are the land and the sea.'],
    remember: 'A golden bird, by the island.',
  },
  cc: {
    text: 'The flag of the Cocos (Keeling) Islands has a palm tree, a crescent and the Southern Cross, all gold on green.',
    stories: [
      ['The king of the Cocos', 'In 1827 John Clunies-Ross, a sea captain from Shetland, settled on the Cocos Islands. His family ran them like kings for 150 years, brought Malays to pick coconuts and paid them in plastic or ivory coins that you could spend only in the family’s shop. In 1984 the people voted on their own future under the eyes of the United Nations, and joined Australia.'],
    ],
    fits: 'In 1914 the German raider Emden was sunk there by the Australian ship Sydney, the navy’s first win. Mohammed Minkom, a schoolboy, drew the flag in 2003. Green and gold are Australia’s sporting colours. Only two of the 27 islands are lived on, one mostly by Malays and one by Australians. Charles Darwin worked out there how coral rings are made.',
    adopted: '2004',
    know: ['The crescent is for Islam, the faith of the Cocos Malays, who are most of the people.'],
    remember: 'A coconut palm for the Cocos.',
    wiki: 'Flag of the Cocos (Keeling) Islands',
  },
  hk: {
    text: 'The flag of Hong Kong has a white flower with five petals on red.',
    stories: [
      ['The rain on the handover', 'On the night of 30 June 1997 it poured in Hong Kong. The last British governor, Chris Patten, was given the folded flag, and wept, and Prince Charles sailed off with him in the Britannia. At midnight China’s went up, and beside it the new one, which Tao Ho, an architect, had drawn. He’d cut a flower from his garden and thrown it to see it turn.'],
    ],
    fits: 'Britain had held it since the opium war of 1841. China promised that it could go on living its own way for 50 years. In 2019 up to two million marched, and some had a black flag with a wilting flower. Since then it’s been a crime to insult it. Macau, over the water, was Portugal’s and has a lotus.',
    adopted: '1997',
    know: ['It’s the Hong Kong orchid tree, a bauhinia first found in the territory. Each petal has a red star, like those on China’s flag.'],
    remember: 'A white flower on China’s red.',
    like: { mo: 'a lotus on green' },
  },
  mo: {
    text: 'The flag of Macau has a white lotus over a bridge and water, under five stars, on green.',
    stories: [
      ['The last colony in Asia', 'Portuguese traders had lived at Macau since 1557, when, it’s said, they’d helped to get rid of some pirates. At midnight on 19 December 1999 their flag came down, after 442 years, and this one, with a lotus, went up. A lotus grows clean out of the mud. The last governor, Rocha Vieira, held the folded flag to his heart.'],
    ],
    fits: 'The five stars are China’s, and red’s not used, so as not to look like Hong Kong’s. The bridge joins the old town to Taipa. Macau’s the only place in China where gambling’s allowed, and takes in several times as much as Las Vegas. The front of the burned church of Saint Paul stands by itself on the hill. It keeps its own laws until 2049.',
    adopted: '1999',
    know: ['The bridge is the Governor Nobre de Carvalho Bridge. The three petals are for the peninsula and its two islands.'],
    remember: 'A lotus on green.',
    like: { hk: 'a five-petalled flower on red' },
  },
};
