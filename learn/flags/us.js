// What to say about the flag of each US state in the Flags quiz (quizzes/flags/data.js), by its code.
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
  'us-alabama': {
    text: 'The flag of Alabama has a red diagonal cross on white.',
    stories: [
      ['The cross on the chest', 'Alabama’s flag came in on 16 February 1895, and the law says only that it’s to be a crimson cross of Saint Andrew on white. Nobody says how big. It was put forward by John Sanford, whose family had been in the Confederate army, and it’s thought to look back to a battle flag. Some made it square for that reason.'],
    ],
    fits: 'Florida put a red cross on its own flag five years later. Montgomery, Alabama, was the first capital of the Confederate states, in 1861, and it’s where Rosa Parks wouldn’t give up her seat on a bus in 1955. From 1961 a Confederate flag flew on the capitol, against the civil rights marchers. It was taken down in 1993. Mississippi dropped its old flag in 2020.',
    adopted: '1895',
    remember: 'Florida’s flag, without the seal.',
    like: { 'us-florida': 'a seal in the middle' },
  },
  'us-alaska': {
    text: 'The flag of Alaska has eight gold stars on dark blue: the Plough, or Big Dipper, and the North Star.',
    stories: [
      ['Benny’s stars', 'Benny Benson was 13, and lived in an orphanage, as his mother had died, and his mother’s people were Alutiiq. In 1927 he looked for the Plough each night before bed. He wrote with his drawing, “The North Star is for the future state of Alaska, the most northerly of the Union. The Dipper is for the Great Bear, symbolizing strength.” He won 1,000 dollars and a watch.'],
    ],
    fits: 'Alaska became a state only in 1959, 32 years after it had its flag. The blue is for the sky and for the forget-me-not. America had bought it from Russia in 1867 for about two cents an acre, and people had called it Seward’s Folly. Benny grew up to mend planes. Australia has stars you can steer by too.',
    adopted: '1927',
    remember: 'The North Star for the furthest north.',
  },
  'us-arizona': {
    text: 'The flag of Arizona has red and yellow rays over blue, with a copper star.',
    stories: [
      ['The shooting team’s flag', 'In 1910 the rifle team from Arizona was the only one at a match in Ohio without a flag. Its captain, Charles Harris, drew one, and Nan Hayden, the wife of a congressman, sewed it. In 1917 it was put to a vote. The governor, Thomas Campbell, didn’t like it and wouldn’t sign, so it became law without his name.'],
    ],
    fits: 'Red and yellow were the colours of the Spanish, such as Coronado, who came in 1540 to look for seven cities of gold. The blue is the same as on America’s flag. The star’s for copper. People who judge flags think that it’s one of the best of all the states’, with New Mexico’s, next door. It became a state in 1912, the last of the 48.',
    adopted: '1917',
    know: ['The 13 rays are for the first 13 states, and for the setting sun. Arizona digs more copper than any other state.'],
    remember: 'A desert sunset.',
  },
  'us-arkansas': {
    text: 'The flag of Arkansas has a white diamond edged with blue, on red, with the state’s name.',
    stories: [
      ['The battleship and the bother', 'In 1912 a new battleship was to be called the Arkansas, and some women in Pine Bluff wanted to send her a flag. The state hadn’t one. Willie Hocker, a teacher, won with the diamond. She hadn’t wanted the word Arkansas on it at all, and the judges put it in. In 2019 people asked for the star over the name, for the Confederacy, to be changed, and lost.'],
    ],
    fits: 'The other three stars near the name are for Spain, France and the United States, which have each owned it. The diamond mine’s at Murfreesboro, and in 1924 a stone of 40 carats, Uncle Sam, was found there, the biggest in America. It has the look of a Confederate flag to some. Arkansas has had 25 stars since the state joined in 1836, 25th.',
    adopted: '1913',
    know: ['The diamond is there because Arkansas has a diamond mine, where visitors can keep what they find. The 25 stars mean that it was the 25th state.'],
    remember: 'Diamonds in Arkansas.',
  },
  'us-california': {
    text: 'The flag of California has a brown bear and a red star, over the words California Republic.',
    stories: [
      ['The bear that looked like a pig', 'On 14 June 1846 about 30 American settlers took the town of Sonoma from General Vallejo, who asked them in for a drink. William Todd, a cousin of Abraham Lincoln’s wife, painted a flag on some cotton with a star, a bear and the words California Republic. Mexicans thought that the bear was a pig. After 25 days the American navy came, and it was over.'],
    ],
    fits: 'The first flag burned in San Francisco’s earthquake of 1906. The bear on it now is said to be Monarch, a grizzly caught in 1889 for a newspaper owner, who lived in a cage for 22 years. The last wild one in the state was seen in about 1924. The star’s for the lone star of Texas, which had done the same. Hawaii’s flag goes back to a kingdom.',
    adopted: '1911',
    know: ['In 1846 settlers rose against Mexico and flew a flag with a bear. Their republic lasted less than a month.'],
    remember: 'The Bear Flag.',
  },
  'us-colorado': {
    text: 'The flag of Colorado has a red C with a gold centre, on blue, white and blue stripes.',
    stories: [
      ['The C that kept changing size', 'Andrew Carlisle Carson drew Colorado’s flag in 1911, and the law didn’t say how large the C should be, or which red and blue. So for over 50 years every one was different. The Daughters of the American Revolution and others wrote in to complain. In 1964 it was settled that the C goes past the edges of the white. The gold’s also for gold, found in 1858.'],
    ],
    fits: 'You see it on hats, socks and bikes there more than any other state’s flag. The state joined in 1876, 100 years after independence, so it’s called the Centennial State. New Mexico, to the south, and Arizona have simple flags too. In 2012 Colorado was among the first to let people buy cannabis, and the C turned up on that as well.',
    adopted: '1911',
    know: ['Colorado means coloured red. The gold is for the sun, the white for the snow and the blue for the sky.'],
    remember: 'C for Colorado.',
  },
  'us-connecticut': {
    text: 'The flag of Connecticut has three grapevines on a white shield, on blue.',
    stories: [
      ['The oak that hid the law', 'In 1662 King Charles II gave Connecticut a charter that let it run itself. In 1687 the next king’s man, Andros, came to Hartford to take it back. As they sat round the table the candles went out, and when they were lit again it had gone. Captain Joseph Wadsworth had hidden it in a hollow oak. The tree stood until 1856, and it’s on the state’s coin.'],
    ],
    fits: 'The vines were on its seal from 1639, a present from George Fenwick, and there were 15 of them then. The three may be for the first three towns, Hartford, Windsor and Wethersfield. The flag’s thanks to the Daughters of the American Revolution in 1897. Blue flags with a badge on are so common in America that experts call them seals on a bedsheet.',
    adopted: '1897',
    know: ['The vines are for the settlers, planted in new ground. The motto means “He who transplanted sustains”.'],
    remember: 'Three vines.',
  },
  'us-delaware': {
    text: 'The flag of Delaware has a coat of arms on a pale diamond, over the date December 7, 1787.',
    stories: [
      ['Caesar Rodney’s ride', 'On 1 July 1776 two of Delaware’s three men in Philadelphia couldn’t agree on independence. The third, Caesar Rodney, was at home, ill with cancer of the face, which he hid with a green scarf. He got on his horse and rode 70 miles through a storm all night. He walked in with his boots and spurs on, and voted yes.'],
    ],
    fits: 'The diamond’s buff and the rest colonial blue, for the uniform of General Washington. On the arms are a farmer and a soldier, with wheat, maize, an ox and a ship. The state’s called the First, for being the first of the 13 to say yes to the constitution. Du Pont made gunpowder and nylon there. New Jersey, over the river, is all buff.',
    adopted: '1913',
    know: ['That’s the day when Delaware became the first state to accept the American constitution.'],
    remember: 'The First State has the date on it.',
  },
  'us-florida': {
    text: 'The flag of Florida has a red diagonal cross on white, with the state seal in the middle.',
    stories: [
      ['The governor’s cross', 'In 1868 Florida’s flag was white with a seal on it, and from far off, with no wind, it looked like giving up. Governor Francis Fleming, who’d fought for the Confederacy, said that a red cross should be put on it. People voted for it in 1900. In 1985 the seal was drawn again, as the steamboat had been wrong and the mountains behind weren’t in Florida.'],
    ],
    fits: 'Some see Spain’s old Cross of Burgundy in it, jagged and red, which flew at Saint Augustine for 200 years. Others see the Confederate battle flag. Alabama’s is the same without the seal. Spain founded the first town of Europeans in what’s now the United States there, in 1565. The woman is a Seminole, whose people never signed a peace.',
    adopted: '1900',
    know: ['The seal has a steamboat, a palm tree and a Native American woman scattering flowers.'],
    remember: 'Florida means full of flowers.',
    like: { 'us-alabama': 'no seal' },
  },
  'us-georgia': {
    text: 'The flag of Georgia has red, white and red stripes, with a coat of arms in a ring of stars on blue.',
    stories: [
      ['Three flags in three years', 'In 1956 Georgia put the Confederate battle flag on two thirds of its own, as the courts were telling it to let black children into white schools. In 2001 Governor Roy Barnes changed it for a blue one with five little flags, which people said was the ugliest in America, and he lost the next election. In 2003 this one was brought in, and voters said yes in 2004.'],
    ],
    fits: 'It’s based on the first Confederate flag, the Stars and Bars, which most people don’t know when they see it. The 13 stars are for the first 13 states, and Georgia was one. Under the arch are Wisdom, Justice and Moderation. The state was begun in 1733 for people in debt. Mississippi and South Carolina have had the same quarrel.',
    adopted: '2003',
    remember: 'Three stripes and a gold arch.',
    like: { 'us-north-carolina': 'the letters N and C', 'us-mississippi': 'a magnolia' },
    wiki: 'Flag of Georgia (U.S. state)',
  },
  'us-hawaii': {
    text: 'The flag of Hawaii has eight white, red and blue stripes, with the Union Jack.',
    stories: [
      ['The king who wanted both', 'In 1794 Captain George Vancouver gave King Kamehameha a British flag, and he flew it over his house. In the war of 1812 an American asked him whose side he was on, so he put up theirs, and the British complained. The story goes that he had them mixed together. In January 1893 American businessmen and marines threw out Queen Liliʻuokalani, and she wrote songs in her locked room.'],
    ],
    fits: 'Hawaii was a kingdom, then a republic for a few years, then American from 1898, and a state in 1959. Its flag has gone through all of that. Hung upside down it’s a sign that people want the kingdom back. The eight islands are Hawaii, Maui, Oʻahu, Kauaʻi, Molokaʻi, Lānaʻi, Niʻihau and Kahoʻolawe. Fiji and Tuvalu have the Union Jack too.',
    adopted: '1845',
    know: ['It’s the only American state flag with the Union Jack on it. King Kamehameha was a friend of Britain, though Hawaii never belonged to it. The stripes are the eight main islands.'],
    remember: 'The one with the Union Jack.',
  },
  'us-idaho': {
    text: 'The flag of Idaho has the state seal on blue, over a red banner with the state’s name.',
    stories: [
      ['Emma’s miner', 'Emma Edwards was 18 or so, an art teacher’s pupil on a visit to Boise, when she won 100 dollars for the state’s seal in 1891. Women were just about to be given the vote there, and she put one the same size as the man. The miner’s face is said to be that of a boy she liked, Ralph. An elk’s head’s at the top, as elk were protected.'],
    ],
    fits: 'She was the daughter of a governor of Missouri. The flag began as the banner of soldiers who went to the Philippines in 1898. The state’s name was made up by a man who said that it was a Native word for gem of the mountains. It isn’t. Montana and Wyoming were made at about the same time, in 1889 and 1890.',
    adopted: '1907',
    know: ['The seal was designed by Emma Edwards Green, the only woman to design one for a state. It shows a woman and a miner.'],
    remember: 'A miner, and a red ribbon.',
    like: { 'us-nebraska': 'all gold and silver', 'us-montana': 'its name in large letters' },
  },
  'us-illinois': {
    text: 'The flag of Illinois has an eagle on a rock with a banner in its beak, over the state’s name, on white.',
    stories: [
      ['The sailor in Vietnam', 'Bruce McDaniel, a petty officer in the navy, had a row of state flags on the wall of his mess in Vietnam, and he had to keep telling people which one Illinois was. He wrote home and asked for the name to be put on it. It was, in 1969. The eagle holds words that say “State sovereignty, national union”.'],
    ],
    fits: 'After the Civil War the man in charge of the seal, Sharon Tyndale, wanted to swap the words round so that the union came first, as Abraham Lincoln, from Illinois, had won it. He wasn’t allowed, so he turned sovereignty upside down in the drawing, and it still is. A vote for a new flag in 2025 was won by the old one. Chicago’s city flag, with four red stars, is much more loved.',
    adopted: '1915',
    remember: 'An eagle on white, with its name on.',
    like: { 'us-iowa': 'blue and red stripes at the sides' },
  },
  'us-indiana': {
    text: 'The flag of Indiana has a gold torch with 19 stars, on blue.',
    stories: [
      ['Paul Hadley’s torch', 'In 1916 Indiana was 100 years old, and the Daughters of the American Revolution had a competition for a flag. Paul Hadley, a painter of water colours from Mooresville, won it from over 200. The same small town later turned out John Dillinger, the bank robber. The torch is for liberty and light, and the rays show that it shines far.'],
    ],
    fits: 'The 13 stars in the outer ring are the first 13 states, and the five inside are those that came next. The nineteenth, on top, is Indiana. The word Indiana was put in afterwards. The gold on blue makes it one of the few that you can tell from a car. Illinois, next door, was the 21st to join, and Mississippi came between.',
    adopted: '1917',
    know: ['Paul Hadley won a contest with it. The large star over the flame is Indiana, the 19th state.'],
    remember: 'A torch for Indy.',
  },
  'us-iowa': {
    text: 'The flag of Iowa has blue, white and red upright stripes, with an eagle and the state’s name.',
    stories: [
      ['The flag for the boys in France', 'In 1917 soldiers from Iowa on the border with Mexico wrote that all the others had a flag and they hadn’t. Dixie Cornell Gebhardt, a doctor’s daughter from Knoxville, Iowa, made one. It went to war in France. It became the state’s only in 1921, since some old soldiers thought that there ought to be just one flag, America’s.'],
    ],
    fits: 'The eagle has the motto: “Our liberties we prize and our rights we will maintain”. France sold the land to Thomas Jefferson in 1803, as part of the Louisiana Purchase, at under three cents an acre. Louisiana, Missouri and a dozen others were made from it. Captain Kirk of Star Trek will be born there, in Riverside.',
    adopted: '1921',
    know: ['The stripes are like those of France, which Iowa once belonged to. Dixie Cornell Gebhardt designed it.'],
    remember: 'France with an eagle.',
    like: { 'us-illinois': 'all white', 'us-missouri': 'its stripes lie flat' },
  },
  'us-kansas': {
    text: 'The flag of Kansas has the state seal under a sunflower, over the word Kansas, on blue.',
    stories: [
      ['To the stars through difficulties', '“Ad astra per aspera” is the motto on the seal, and John Ingalls, who thought of it, had seen it on a wall in an office. The difficulties were real. In the 1850s people who were for slavery and people who were against it burned each other’s towns. John Brown, with a sword, killed five men there. In 1861 it was let in as a free state, the 34th.'],
    ],
    fits: 'The flag had only the seal and sunflower at first, and the word was put on in 1961, since nobody knew it. Before that, from 1925, there was a banner with a huge sunflower. The bar under the flower’s in the colours of the Louisiana Purchase. Nebraska, to the north, was opened up by the same law. Dorothy’s house in The Wizard of Oz was from here.',
    adopted: '1927',
    know: ['Kansas is the Sunflower State. The seal shows a farmer ploughing and wagons going west.'],
    remember: 'A sunflower on top.',
    like: { 'us-montana': 'its name is above the seal', 'us-oregon': 'all gold' },
  },
  'us-kentucky': {
    text: 'On the flag of Kentucky, two men greet each other inside a ring of words, on blue.',
    stories: [
      ['Who are the two men?', 'Schoolchildren in Kentucky are told that the man in buckskin is Daniel Boone, who led settlers over the mountains in 1775, and the one in a tailcoat is Henry Clay, who kept the North and South from fighting for 30 years. The law says only that they’re two friends. In one old seal they looked as if they were kissing, and in another as if they might fall off a cliff.'],
    ],
    fits: 'The motto’s from a song of 1768. In the Civil War Kentucky tried to stay out of it, and had sons on both sides; Abraham Lincoln and Jefferson Davis, the two presidents, were both born there. Jesse Cox, an art teacher, drew the flag. The plant’s goldenrod. It isn’t a state but a commonwealth, as Virginia, which it came from, is.',
    adopted: '1918',
    know: ['One is a man of the frontier, the other a man of the town. The motto is “United we stand, divided we fall”.'],
    remember: 'Two friends.',
  },
  'us-louisiana': {
    text: 'The flag of Louisiana has a white pelican with its young in a nest, on blue.',
    stories: [
      ['David Louviere’s three drops', 'In 2005 or so David Louviere, a schoolboy in Houma, looked at the pelican on Louisiana’s flags for a project and saw that some had blood on the breast and some hadn’t. The old ones did. He told his member of parliament, and a law was passed. Now there have to be three drops, the same on every flag, and he was in eighth grade.'],
    ],
    fits: 'The pelican’s been a sign since the Middle Ages of Christ, who gave his blood. The French brought it. The brown pelican was the state’s bird, and died out there in the 1960s because of a poison sprayed on crops, and was brought back from Florida. France sold Louisiana in 1803. The motto is “Union, justice, confidence”.',
    adopted: '1912',
    remember: 'The Pelican State.',
  },
  'us-maine': {
    text: 'The flag of Maine has a moose under a pine tree, between a farmer and a sailor, on blue.',
    stories: [
      ['The flag that people wanted back', 'From 1901 to 1909 Maine had a plain buff flag with a green pine tree and a blue star. Then old soldiers wanted one like those of the war, blue with a badge, and got this. In the last few years the old one’s been on hats, mugs and lobster boats. In November 2024 people voted on having it back as the real flag, and said no.'],
    ],
    fits: 'The pine’s there because the king’s navy marked the tallest trees in Maine with an arrow, for masts, and nobody else could cut them. That was one of the things that began the Revolution. Until 1820 Maine belonged to Massachusetts, which has a tree on some of its old flags. It was let in to balance Missouri. The moose is lying down.',
    adopted: '1909',
    know: ['The star on top is the North Star, for the motto Dirigo, “I lead”.'],
    remember: 'A moose lying down.',
    like: { 'us-michigan': 'an elk and a moose standing up', 'us-vermont': 'a cow' },
  },
  'us-maryland': {
    text: 'The flag of Maryland has black and gold diagonal bars, and red and white crosses.',
    stories: [
      ['The two halves of a family war', 'In the Civil War Marylanders who were for the North flew the yellow and black of the Calverts, and those for the South put on the red and white of the Crosslands, his mother’s family, as the Calvert colours were on the state’s things. When it was over men of both sides began to march with the two together. It was made the flag in 1904.'],
    ],
    fits: 'It’s the only state flag from English heraldry. George Calvert, Lord Baltimore, was a Catholic, and wanted a place where Catholics would be safe. The colony began in 1634. People there put it on crab mallets, socks and swimming shorts, more than anyone but Texans. Baltimore’s baseball team has an oriole of the same black and orange.',
    adopted: '1904',
    know: ['It’s the banner of the Calverts, Lords Baltimore, who founded Maryland, and their relatives the Crosslands.'],
    remember: 'Like a knight’s banner: nothing else in America looks like it.',
  },
  'us-massachusetts': {
    text: 'The flag of Massachusetts has a Native American with a bow and arrow on a blue shield, on white.',
    stories: [
      ['The arm with the sword', 'Over the Native man on Massachusetts’s flag there’s an arm holding a sword, and the motto: “By the sword we seek peace, but peace only under liberty.” It’s the arm of Myles Standish, who came on the Mayflower. The skull that was used to draw the man was that of a Native killed near by. Many Native people have asked for it to go for over 40 years.'],
    ],
    fits: 'A group was set up in 2021 to find something new, and it’s still not settled. Until 1971 there was a pine tree on the back. The first seal, in 1629, had a man saying “Come over and help us”, which nobody had. The Wampanoag had met the Pilgrims in 1620. Maine was part of it. Oklahoma’s flag was made to show Native people’s own signs.',
    adopted: '1908',
    know: ['The arrow points down for peace. The star is for one of the first 13 states.'],
    remember: 'A blue shield on white.',
  },
  'us-michigan': {
    text: 'On the flag of Michigan, an elk and a moose hold up a shield, on blue.',
    stories: [
      ['The three mottoes', 'Lewis Cass, the governor of the Michigan territory, made the seal in 1835, and based it on the Hudson’s Bay Company’s. There are three mottoes on it. One is “Si quaeris peninsulam amoenam circumspice”: if you seek a pleasant peninsula, look about you. It’s copied from the tomb of Christopher Wren in Saint Paul’s in London, which says to look round for his monument.'],
    ],
    fits: 'The flag’s from 1911, and there were two before it, one with a lady on the back. The man on the shield is on the shore of one of the lakes, with a gun but his hand up in peace. In 1835 Michigan nearly went to war with Ohio over Toledo, and got the northern peninsula, with all its copper, for giving way. New York has a like shield.',
    adopted: '1911',
    know: ['On the shield a man stands on a shore with his hand raised. The word Tuebor means “I will defend”.'],
    remember: 'Elk and moose, for the north woods.',
    like: { 'us-maine': 'its moose is lying down' },
  },
  'us-minnesota': {
    text: 'The flag of Minnesota has a white star with eight points on dark blue, beside light blue.',
    stories: [
      ['The North Star', 'Andrew Prekker, a young man of 24 or so from Luverne, sent in a drawing in 2023, one of more than 2,000. Others were a loon with laser eyes and somebody’s dog. The judges took away the stripes from his, and made the light blue plain. It went up on 11 May 2024. The old seal had a white farmer ploughing while a Native man rode off.'],
    ],
    fits: '“L’étoile du Nord”, the star of the north, has been the motto since 1861. Minnesota comes from Dakota words for water that reflects the sky. The state has more lakes than the 10,000 that it says. Mississippi and Utah have changed theirs too since 2020, and others are thinking of it. Some cities there still won’t fly it.',
    adopted: '2024',
    remember: 'The North Star State.',
  },
  'us-mississippi': {
    text: 'The flag of Mississippi has a white magnolia on blue, between gold and red stripes.',
    stories: [
      ['The fight over the corner', 'In 2001 Mississippi voted by two to one to keep the Confederate cross on its flag. In June 2020, after George Floyd was killed, football teams said that they wouldn’t come. Kylin Hill, a star player at Mississippi State, said that he wouldn’t play. In three days the parliament had voted to take it down, and people clapped and cried. Rocky Vaughan and others drew the magnolia.'],
    ],
    fits: 'The 20 stars mean that it was the 20th state, and one of gold on top is for the Choctaw and other first peoples. The law said that “In God We Trust” had to be on it. The gold’s for the arts, as Elvis Presley, B. B. King and William Faulkner came from there. Georgia had changed its own flag twice by then.',
    adopted: '2021',
    know: ['The old flag had the battle flag of the Confederacy in its corner. It was dropped in 2020, and voters chose this one.'],
    remember: 'A magnolia for the Magnolia State.',
  },
  'us-missouri': {
    text: 'The flag of Missouri has red, white and blue stripes, with two bears on a seal.',
    stories: [
      ['The house that burned', 'Marie Elizabeth Oliver, a lawyer’s wife, wrote to every state to see how they’d done it, and sewed Missouri’s flag. The capitol burned down in 1911 with it in it. So she made another in 1912, with her friend Mary Kochtitzky doing the drawing. It was law on 22 March 1913. In 1988 her son’s family gave the old one back, and children sent pennies to mend it.'],
    ],
    fits: 'The stripes are for France, which sold the land in 1803, though Missouri was the first to ask to come in with slaves, in 1819, and it nearly broke the country. Maine was let in without, to be fair. The bears are for strength. The motto’s “Let the good of the people be the supreme law”. Iowa also has French colours, standing up.',
    adopted: '1913',
    know: ['It was the 24th state, so there are 24 stars round the seal.'],
    remember: 'Two bears in the middle.',
    like: { 'us-iowa': 'its stripes stand upright' },
  },
  'us-montana': {
    text: 'The flag of Montana has a picture of mountains and a river, under the word Montana, on blue.',
    stories: [
      ['The colonel’s banner', 'When soldiers from Montana went to the war with Spain in 1898, Colonel Harry Kessler had a flag made for them, with the seal, and “1st Montana Infantry” on it. They took it to the Philippines and brought it home. In 1905 it was the state’s, without the words. In 1981 MONTANA was put on so that people could tell it on a row of poles.'],
    ],
    fits: 'The seal was done in 1865 for a gold camp that had just begun hanging its own sheriff, Henry Plummer. It shows the Great Falls of the Missouri, and the Rockies, with the sun coming up, or going down. Lewis and Clark took a month to walk round those falls in 1805. North Dakota and Idaho also have a regiment’s flag.',
    adopted: '1905',
    know: ['The seal has a plough, a pick and a shovel. The motto is Spanish for gold and silver: Oro y Plata.'],
    remember: 'Montana is written across the top.',
    like: { 'us-kansas': 'its name is below, with a sunflower', 'us-oregon': 'all gold' },
  },
  'us-nebraska': {
    text: 'The flag of Nebraska has the state seal in gold and silver, on blue.',
    stories: [
      ['The last to have one', 'In 1921 an architect, Bertram Goodhue, planned a new capitol for Nebraska with a tower, and people asked what would fly on it. Nothing, was the answer. In 1925 a Mrs Miller, of the Daughters of the American Revolution, got the seal put on blue, but it was called only a banner. It wasn’t the state’s flag in law until 1963, one of the last to be.'],
    ],
    fits: 'On the seal a blacksmith hammers by the Missouri, with a cabin, a steamboat and a train to the Rockies. The motto’s “Equality before the law”. The wagons to Oregon and California had all gone along the Platte there. In 2002 people who study flags voted it the second worst in America, and Georgia’s of that day the worst. Kansas has the like, with a flower.',
    adopted: '1925',
    know: ['In 2017 one was flown upside down at the state capitol for ten days before anyone noticed.'],
    remember: 'A gold and silver seal, with no name in large letters.',
    like: { 'us-idaho': 'coloured, with a red banner', 'us-new-hampshire': 'a ship' },
  },
  'us-nevada': {
    text: 'The flag of Nevada has a silver star between two sprays of sagebrush, in the corner, on blue.',
    stories: [
      ['The telegram', 'In October 1864 President Lincoln wanted Nevada in as a state before the election, and the papers hadn’t come. So the whole constitution, 16,543 words, was sent by telegraph. It took two days, and cost 4,313 dollars, the longest message there’d been. On the 31st it was in. That’s why it says Battle Born, and Halloween’s a holiday there.'],
    ],
    fits: 'Its silver, from the Comstock Lode, had helped to pay for the North’s war. Louis Shellback drew the flag in 1929, and somebody put the word Nevada in the wrong place round the star. It was argued about, forgotten in a cupboard, and put right in 1991. Sagebrush covers most of the state. Alaska has gold stars on blue.',
    adopted: '1929',
    remember: 'A silver star for the Silver State.',
  },
  'us-new-hampshire': {
    text: 'The flag of New Hampshire has a ship on a seal, inside a wreath with nine stars, on blue.',
    stories: [
      ['Live free or die', 'General John Stark had beaten the British at Bennington in 1777. In 1809, too ill at 81 to go to a dinner with his old soldiers, he sent them a toast: “Live free or die: death is not the worst of evils.” It’s on every car. In 1974 George Maynard taped it over, as it was against his faith, and went to prison for 15 days. The top court said that he could.'],
    ],
    fits: 'The motto isn’t on the flag, but the ship Raleigh is. She was taken by the British in 1778. The seal used to have rum barrels by her, and they were taken out in 1931. The granite in front’s for the Granite State. It was the ninth to say yes to the constitution, which made it law for them all. Vermont’s next door.',
    adopted: '1909',
    know: ['It’s the Raleigh, one of the first ships of the American navy, built in 1776. New Hampshire was the ninth state.'],
    remember: 'The ship.',
    like: { 'us-nebraska': 'no ship, and all gold and silver' },
  },
  'us-new-jersey': {
    text: 'The flag of New Jersey has two women beside a shield with three ploughs, on a pale brown.',
    stories: [
      ['Hopkinson’s bill', 'Francis Hopkinson, a judge from New Jersey who signed the Declaration of Independence, sent Congress a bill in 1780 for designing the American flag. He asked for a cask of wine. They said that he hadn’t done it alone, and never paid. New Jersey’s own seal was by a Swiss artist, Pierre Eugène du Simitière, in 1777. Liberty used to turn her face away from it, and since 1928 looks straight at you.'],
    ],
    fits: 'The three ploughs, a horse’s head and the horn of plenty are for farming, as it’s the Garden State, though most people see the motorway. Washington crossed the Delaware on Christmas night in 1776 and won at Trenton. Buff and blue were the soldiers’ colours. Delaware has a buff diamond, and New York also has two women.',
    adopted: '1896',
    know: ['The colour is buff, which George Washington chose for the uniform of New Jersey’s soldiers. The women are Liberty and Ceres, the goddess of the harvest.'],
    remember: 'The brown one.',
    like: { 'us-new-york': 'blue, with a sunrise' },
  },
  'us-new-mexico': {
    text: 'The flag of New Mexico has a red sun with rays in fours, on yellow.',
    stories: [
      ['Whose sun is it?', 'Harry Mera, a doctor who dug up old pots, saw a sun on a jar of the 1800s from Zia Pueblo, in a museum in Santa Fe. His wife, Reba, sewed the flag for a contest in 1923. The jar had been taken without the village being asked. In 1994 the people of Zia asked the state for 74 million dollars, one for each year. It’s since given the jar back, and said thank you.'],
    ],
    fits: 'Four’s for the directions, the seasons, the times of day and the ages of life, all tied together by a circle. Spain came in 1598, Mexico had it from 1821 and America took it in 1848. In 2001 flag experts put it first of all the states and provinces in America and Canada. Arizona’s has the same red and yellow rays, from Spain too.',
    adopted: '1925',
    know: ['It’s a sacred sign of the Zia people, for whom four is a special number. The red and yellow are the colours of Spain.'],
    remember: 'The Zia sun.',
  },
  'us-new-york': {
    text: 'The flag of New York has two women beside a picture of the sun rising over a river, on blue.',
    stories: [
      ['The crown under her foot', 'On New York’s flag Liberty has kicked a crown off, and it lies by her left foot. It was King George’s. In July 1776 a crowd on Broadway pulled down his gold statue, and melted the lead into 42,088 bullets. The arms were drawn in 1778, two years later. In 2020 the words “E pluribus unum”, out of many, one, were put in under the old motto.'],
    ],
    fits: 'The two ships on the Hudson are for trade in and out. An eagle sits on a globe on top. The city of New York has its own flag, of blue, white and orange, from the Dutch who had it until 1664. Longfellow wrote a poem called Excelsior about a boy with a banner in the snow. New Jersey has a like pair of ladies.',
    adopted: '1901',
    know: ['They’re Liberty and Justice, who is blindfolded. The river is the Hudson, and the motto is Excelsior, “ever upward”.'],
    remember: 'Liberty is one of them, as you’d expect.',
    like: { 'us-new-jersey': 'pale brown, with ploughs' },
    wiki: 'Coat of arms of New York',
  },
  'us-north-carolina': {
    text: 'The flag of North Carolina has an N, a star and a C on blue, beside red and white.',
    stories: [
      ['The first to say it?', 'The date 20 May 1775 on the flag is for a paper said to have been signed at Charlotte, in Mecklenburg County, that made it free of Britain a year before anyone else. The paper burned in 1800, and was written out again from memory. Thomas Jefferson thought that it was a hoax. The other date, 12 April 1776, is quite true: the Halifax Resolves told its men to vote for independence.'],
    ],
    fits: 'The flag was first made in 1861, when it left the Union, with another date for that day. In 1885 a war veteran, Johnstone Jones, had it changed. It looks like Texas’s, with a star on blue and red and white bars. South Carolina, once the same colony, has a palm. The state’s number plates say “First in flight”, for the Wright brothers.',
    adopted: '1885',
    know: ['The two dates are from the start of the American Revolution, in 1775 and 1776.'],
    remember: 'N and C.',
    like: { 'us-texas': 'no letters' },
  },
  'us-north-dakota': {
    text: 'The flag of North Dakota has an eagle with an olive branch and arrows, over the state’s name, on blue.',
    stories: [
      ['The colonel who said yes', 'North Dakota’s First Infantry took this flag up hills in the Philippines in 1898 and 1899. In 1911 Colonel John Fraine, who’d been with them and was now in the parliament, got it made the state’s. The words had to be changed. In 1951 a committee said that it was too like the army’s and America’s coat of arms, and nobody did anything. The last soldier who’d carried it was long dead.'],
    ],
    fits: 'The eagle has 13 stripes on its chest, seven arrows or so, an olive branch, and 13 stars over it. It’s copied from the seal of the United States, more than any other state’s. The two Dakotas came in on the same day, 2 November 1889, and President Harrison shuffled the papers so that nobody would know which was first. South Dakota has a sun.',
    adopted: '1911',
    remember: 'The eagle spreads its wings.',
  },
  'us-ohio': {
    text: 'The flag of Ohio has red and white stripes with a swallowtail, and a white and red O on a blue triangle.',
    stories: [
      ['The burgee', 'John Eisenmann, an architect, was planning Ohio’s building for the fair at Buffalo in 1901, and wanted a flag for the top. The shape’s a burgee, or a cavalry flag. The O could be the state’s letter, a wheel, or a buckeye nut. There’s a set way to fold it, in 17 folds, that a Boy Scout, Alex Weinstock, worked out for his badge in 2005 or so.'],
    ],
    fits: 'The triangle is the hills and valleys, and the stripes the roads and rivers. At that same fair in Buffalo President McKinley, who came from Ohio, was shot dead. The state’s sent eight presidents, by its own count. It was the 17th in, in 1803. Nepal has the only country’s flag that’s not four-sided, and this is the only state’s.',
    adopted: '1902',
    know: ['It’s the only state flag that isn’t a rectangle. The 17 stars mean that it was the 17th state.'],
    remember: 'O for Ohio, and for a buckeye nut.',
  },
  'us-oklahoma': {
    text: 'The flag of Oklahoma has a warrior’s shield with feathers, a pipe and an olive branch, on light blue.',
    stories: [
      ['Louise Fluke and the shield', 'From 1911 Oklahoma’s flag was red with a white star and 46. After the Russian Revolution people didn’t care for it. Louise Fluke, an artist from Ponca City, won with an Osage warrior’s shield, with seven feathers. The Chickasaw, Choctaw, Cherokee, Creek and Seminole had been marched here in the 1830s. The blue’s from a flag that the Choctaw soldiers had in the Civil War.'],
    ],
    fits: 'It’s the only state flag that’s made of Native signs, crossed over with an olive branch. The small crosses on the shield are stars, and stand for high ideals. The name was added in 1941. Oklahoma means red people in Choctaw. In 2020 the top court said that much of the east is still a reservation. New Mexico has the Zia people’s sun.',
    adopted: '1925',
    know: ['It’s an Osage shield. The pipe and the branch are for peace, from both peoples. The state’s first flag was red, which people took for communist.'],
    remember: 'A shield with seven eagle feathers.',
  },
  'us-oregon': {
    text: 'The flag of Oregon has a gold shield under the words State of Oregon, over 1859, on blue.',
    stories: [
      ['The beaver on the back', 'Beavers’ fur made hats, and trappers cleaned out the rivers of Oregon for it. The Hudson’s Bay Company wanted them all killed, so that Americans would have no reason to come. They came anyway, 300,000 or so of them along the trail from 1843, in wagons. The seal has one of those, with a British ship leaving and an American one arriving.'],
    ],
    fits: 'The flag was wanted in 1925 by the post office, which was hanging up one of each. The 33 stars are for the 33rd state, and the eagle for the country. Paraguay is the only country with two sides. Washington, to the north, was one land with it until 1853. In 2008 a newspaper had a vote for a new one, and “no change” won.',
    adopted: '1925',
    remember: 'A beaver behind it.',
    like: { 'us-kansas': 'a sunflower', 'us-montana': 'a coloured seal' },
  },
  'us-pennsylvania': {
    text: 'On the flag of Pennsylvania, two black horses hold up a shield with an eagle on top, on blue.',
    stories: [
      ['William Penn’s bargain', 'King Charles II owed Admiral Penn £16,000, and in 1681 gave his son William, a Quaker who’d been in prison for his faith, 45,000 square miles of forest instead. Penn wanted to call it Sylvania, woods. The king put the Penn on, for the father. In 1682 under an elm he made a peace with the Lenape that wasn’t written down, and for 70 years it wasn’t broken.'],
    ],
    fits: 'The ship on the shield is from Philadelphia’s seal, the plough from Chester County’s and the wheat from the farms. The horses came in 1778. “Virtue, liberty and independence” is the motto. The blue is meant to be just that of the American flag, which was adopted in Philadelphia. The sons of Penn weren’t so honest, and cheated the Lenape in 1737.',
    adopted: '1907',
    know: ['On the shield are a ship, a plough and three sheaves of wheat.'],
    remember: 'Two black horses pulling at their harness.',
  },
  'us-rhode-island': {
    text: 'The flag of Rhode Island has a gold anchor in a ring of 13 gold stars, on white.',
    stories: [
      ['The man who was thrown out', 'Roger Williams, a minister, told Massachusetts that the king had no right to give away the land of Native people, and that no government should tell you how to pray. In January 1636 he walked off into the snow before he could be put on a ship. The Narragansett took him in. He bought land from them and called it Providence, and let anybody live there.'],
    ],
    fits: '“Hope” and the anchor are from the Bible: hope is an anchor of the soul. Jews built a synagogue at Newport that’s the oldest in America. In 1772 its people burned a British customs ship, and it was the first to say that it was free, and the last of the 13 to sign the constitution. For all that it ran most of the slave trade.',
    adopted: '1897',
    know: ['The one word below it is Hope, which has gone with the anchor since the 1600s.'],
    remember: 'Hope, anchored in the Ocean State.',
  },
  'us-south-carolina': {
    text: 'The flag of South Carolina has a white palm tree and a crescent, on dark blue.',
    stories: [
      ['Moultrie and the logs', 'On 28 June 1776 nine British warships fired for ten hours at a fort on Sullivan’s Island that Colonel William Moultrie’s men hadn’t even finished. It was made of palmetto logs and sand, and the balls just went thud. When the flag was shot down Sergeant William Jasper jumped out and put it up again on a sponge stick. The ships went off. Moultrie had made that flag, blue for the uniforms.'],
    ],
    fits: 'The crescent was on his men’s caps, and may not be a moon at all. The tree went on in January 1861, a month after the state had been the first to leave the Union. A Confederate one flew at the capitol from 1961 or so. In 2015, after nine black people were shot in church in Charleston, Bree Newsome climbed the pole and took it down.',
    adopted: '1861',
    remember: 'The Palmetto State.',
  },
  'us-south-dakota': {
    text: 'The flag of South Dakota has the state seal inside a gold sun, on light blue.',
    stories: [
      ['Ida and the sun', 'Seth Bullock, once the sheriff of Deadwood and a friend of Theodore Roosevelt, wanted a flag for the state in 1909. Ida Anding, a clerk, put his sun and her boss’s seal on two sides. It was too dear to make, so in 1963 the seal went into the sun. In 1992 the words were changed, since Florida was the Sunshine State as well, and has more.'],
    ],
    fits: 'The seal has a farmer, a mine, a steamboat and cattle. The faces on Mount Rushmore, which the words are about, were blasted out between 1927 and 1941 by Gutzon Borglum and 400 men. The Black Hills had been promised to the Lakota for ever in 1868. A huge head of Crazy Horse is being cut near by. North Dakota has an eagle.',
    adopted: '1992',
    remember: 'Its name is written in a ring round the sun.',
  },
  'us-tennessee': {
    text: 'The flag of Tennessee has three white stars in a blue circle, on red, with a blue edge.',
    stories: [
      ['Three of a kind', 'LeRoy Reeves, a lawyer and a captain of soldiers from Johnson City, drew the flag, and it was made law on 17 April 1905. The three stars are held together in one ring, he wrote, as the three parts of the state are. The mountains are in the east, hills with horses and Nashville in the middle, and the Mississippi and Memphis in the west.'],
    ],
    fits: 'Some say that it’s for the three presidents from there, Jackson, Polk and Johnson, or that it was the third state to come in after the 13. It wasn’t meant. In 1976 the post office printed it upside down on a stamp, and it’s easily done, as the stars have a right way up. Its football and ice hockey teams wear it. Elvis would have known it.',
    adopted: '1905',
    remember: 'Three stars, for three Tennessees.',
  },
  'us-texas': {
    text: 'The flag of Texas has one white star on blue, beside white over red.',
    stories: [
      ['Come and take it', 'On 2 October 1835 Mexican soldiers came to the town of Gonzales to get back a small cannon. The settlers put up a white cloth with a cannon on it and the words “Come and take it”, and fired. The next spring everyone in the Alamo was killed, and six weeks later Sam Houston won the country at San Jacinto in 18 minutes. The flag was made in 1839.'],
    ],
    fits: 'The white’s for purity, the red for courage and the blue for loyalty. Texas joined America in 1845. It isn’t true that only its flag may fly as high as America’s, though you’ll be told so. It’s on barns, burgers and swimming pools. Chile’s flag is so like it that Texans use the wrong picture on their phones. North Carolina’s is close too.',
    adopted: '1839',
    know: ['It was the flag of an independent country, the Republic of Texas, from 1839 to 1845.'],
    remember: 'The Lone Star State.',
    like: { 'us-north-carolina': 'the letters N and C' },
  },
  'us-utah': {
    text: 'The flag of Utah has a gold beehive on a blue shape with six sides, over white mountains.',
    stories: [
      ['The busy bees', 'The Mormons, who’d been driven out of Missouri and Illinois, walked to the Great Salt Lake in 1847 behind Brigham Young. He called the place Deseret, a word from the Book of Mormon for honeybee, and people were to work like bees. Congress wouldn’t have the name. In 2022 7,000 ideas were sent in for a new flag, 2,500 of them by schoolchildren.'],
    ],
    fits: 'The white’s for the snow on the mountains, the blue for the sky and lakes, and the red for the canyons of the south. The star used to be eight-pointed, for the Native nations, and ended with five. Many people were angry at losing the old one, so it’s kept too. Minnesota and Mississippi changed theirs in the same few years.',
    adopted: '2024',
    know: ['The beehive is for hard work, and Utah is the Beehive State. The older flag, a seal on blue, is still official too.'],
    remember: 'A beehive in a cell of the honeycomb.',
  },
  'us-vermont': {
    text: 'The flag of Vermont has a pine tree, a cow and sheaves of wheat in front of green mountains, on blue.',
    stories: [
      ['The Green Mountain Boys', 'Ethan Allen and his Green Mountain Boys fought New York over land, and then took Fort Ticonderoga from the British in May 1775. He banged on the door in the morning and told the captain to come out, “in the name of the great Jehovah and the Continental Congress”. From 1777 to 1791 Vermont was a republic of its own, and the first place to ban slavery in its laws.'],
    ],
    fits: 'It was the 14th state, the first after the 13. The Boys had a green flag with stars on a blue corner, and Vermont’s national guard has it still. The state had two others that looked so like America’s that they were a nuisance, before this one in 1923. New Hampshire and it are the same shape, one upside down.',
    adopted: '1923',
    know: ['Vermont comes from the French for green mountain. The motto is Freedom and Unity.'],
    remember: 'A cow and a pine tree.',
    like: { 'us-maine': 'a moose, a farmer and a sailor' },
  },
  'us-virginia': {
    text: 'On the flag of Virginia, a woman with a spear stands over a fallen king, on blue.',
    stories: [
      ['Thus always to tyrants', 'George Mason and George Wythe chose the seal in July 1776. Virtue’s dressed as an Amazon, and the king on the ground has a broken chain and a whip. On 14 April 1865 John Wilkes Booth shot President Lincoln in a theatre in Washington, jumped on to the stage and shouted the motto, “Sic semper tyrannis!” He broke his leg.'],
    ],
    fits: 'Virginia left the Union in 1861, and put the seal on a flag then. It’s the only state flag with a bare breast, since 1901, when it was said that people should see it was a woman. Richmond was the capital of the South. West Virginia broke off and stayed with the North. It was the first and richest of the colonies, from 1607.',
    adopted: '1861',
    know: ['She’s Virtue, and he’s Tyranny: his crown has come off. The motto is Sic semper tyrannis, “thus always to tyrants”.'],
    remember: 'A king flat on his back.',
  },
  'us-washington': {
    text: 'The flag of Washington has George Washington’s face on a seal, on green.',
    stories: [
      ['The jeweller and the stamp', 'In 1889 a committee brought Charles Talcott, a jeweller in Olympia, a drawing for the seal with a port, wheat and Mount Rainier in it. He told them that it was too fussy. He drew a circle round an ink bottle, another round a silver dollar, and stuck a postage stamp of George Washington in the middle. That was that.'],
    ],
    fits: 'The face kept being drawn badly, and in 1967 it was put right from a painting by Gilbert Stuart. The green’s for the Evergreen State. It was to have been called Columbia, but Congress thought that people would mix it up with the District of Columbia. So now they mix it up with Washington, D.C. Oregon, to the south, has a beaver.',
    adopted: '1923',
    know: ['It’s the only state flag that’s green, and the only one with a president on it.'],
    remember: 'Washington, on the Evergreen State’s green.',
  },
  'us-west-virginia': {
    text: 'The flag of West Virginia has a coat of arms in a wreath of flowers, on white with a blue border.',
    stories: [
      ['Mountaineers are always free', 'When Virginia left the Union in 1861, the people of its western hills, who had few slaves, wouldn’t go. On 20 June 1863 they had a state. Joseph Diss Debar, an artist from Alsace, drew the seal. The two rifles on the rock are crossed, with a red cap of liberty on them: they’re laid down, but not far off. “Montani semper liberi” is the motto.'],
    ],
    fits: 'The first flag, for a fair in 1904, had a rhododendron on one side and the arms on the other, and it was too dear to make both. Coal has built it and broken it. In 1921 10,000 miners fought the owners’ men at Blair Mountain. It’s the only state made by leaving another in that war. Virginia’s flag has Tyranny on the ground.',
    adopted: '1929',
    know: ['It shows a farmer and a miner beside a rock with the date when West Virginia left Virginia, in 1863. The flowers are rhododendrons.'],
    remember: 'White with a blue frame.',
  },
  'us-wisconsin': {
    text: 'The flag of Wisconsin has a sailor and a miner beside a shield, between WISCONSIN and 1848, on blue.',
    stories: [
      ['Old Abe the eagle', 'The badger on Wisconsin’s flag has a rival. In 1861 a Native man, Ahgamahwegezhig, sold a young eagle for a bushel of corn. It went to war with the Eighth Wisconsin on a perch, screamed over the guns in 37 battles or so, and was never badly hurt. He was called Old Abe. He lived in the capitol till 1881, and died of smoke from a fire.'],
    ],
    fits: 'The soldiers asked for a flag, and got it in 1863, with the state’s arms on. On the shield are a plough, a pick and shovel, an arm with a hammer, and an anchor. The horn’s for plenty and the 13 lumps of lead are for the mines and the first states. The word’s from 1979. “Forward” is the motto. Michigan and Minnesota are on each side.',
    adopted: '1863',
    know: ['There’s a badger on top, as the first miners lived in holes in the hills and were called badgers. The name was added so that people could tell it from the others.'],
    remember: 'Its name is above and its date below.',
    like: { 'us-oregon': 'all gold', 'us-montana': 'no people' },
  },
  'us-wyoming': {
    text: 'The flag of Wyoming has a white bison with a seal on its side, on blue with a white and red border.',
    stories: [
      ['The bison turned round', 'Verna Keays had just left art school when she won 20 dollars in 1916. She woke up one night, and saw it whole. Grace Raymond Hebard, a professor who ran the competition, had the bison face the pole, though Verna had wanted it to roam free, away from it. The makers got it wrong for years, and some still fly the other way.'],
    ],
    fits: 'The red edge is for the Native people and for the blood of the pioneers, the white for purity and the blue for the sky. The seal’s branded on it like a cow. “Equal rights” is on it, because in 1869 Wyoming was the first place in America to give women the vote for good. Its men hoped that more women would move there. Manitoba has a bison too.',
    adopted: '1917',
    remember: 'A bison, branded with the seal.',
  },
};
