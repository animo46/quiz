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
    text: 'The flag of Alabama is white, with a red cross running from corner to corner.',
    stories: [
      ['Where the red cross comes from', 'Alabama adopted this flag in 1895, and nobody recorded why the design was chosen. Many people think that the cross recalls the battle flag of the Confederacy, the group of Southern states, including Alabama, that broke away in 1861 to protect slavery and lost the American Civil War. Others think that it comes from a red diagonal cross that Spain used when it ruled the area. The law asks only for a crimson cross of Saint Andrew on white.'],
    ],
    fits: 'Alabama is in the south-east of the United States. It played a large part in the civil rights movement. In 1955 Rosa Parks was arrested in Montgomery, the state capital, for refusing to give up her bus seat to a white passenger. The protests that followed helped to end the separation of black and white people on buses.',
    adopted: '1895',
    know: ['A Saint Andrew’s cross is one that goes from corner to corner, like the one on Scotland’s flag.'],
    remember: 'Alabama and Florida both have a red diagonal cross on white. Alabama’s has nothing in the middle.',
    like: { 'us-florida': 'the same cross, with a round seal in the middle' },
  },
  'us-alaska': {
    text: 'The flag of Alaska is dark blue with eight gold stars. Seven form the shape of the Plough, also called the Big Dipper, and a larger one in the top right corner is the North Star.',
    stories: [
      ['The 13-year-old who designed the flag', 'In 1927 Alaska held a competition for schoolchildren to design its flag. The winner was Benny Benson, a 13-year-old boy of Alaska Native and Swedish descent who lived in a children’s home. He chose stars that he could see in the night sky there. His prize was 1,000 dollars and a watch.'],
    ],
    fits: 'Alaska is the largest state and the furthest north, and Canada separates it from most of the others. The United States bought it from Russia in 1867. It was still a territory when Benny Benson designed the flag, and became a state in 1959.',
    adopted: '1927',
    know: ['Benny Benson wrote that the North Star was for Alaska’s future as the most northern state, and that the Plough, part of the Great Bear, stood for strength. The blue is for the sky and for the forget-me-not, the state flower.'],
    remember: 'The North Star is for the state that is furthest north.',
  },
  'us-arizona': {
    text: 'The flag of Arizona has 13 red and yellow rays spreading across the top half and plain blue below. A large copper-coloured star is in the middle.',
    stories: [
      ['A flag for a shooting team', 'In 1910 a rifle team from Arizona went to a national competition and found that it was the only team without a flag. Its leader, Charles Harris, designed one for the following year. The state adopted the design in 1917. The governor, Thomas Campbell, refused to sign the law, but it took effect without his signature.'],
    ],
    fits: 'Arizona is in the south-west, on the border with Mexico, and includes the Grand Canyon. It became a state in 1912. Before that, the area had been ruled by Spain and then by Mexico.',
    adopted: '1917',
    know: ['The 13 rays stand for the first 13 American states and also look like a desert sunset. Red and yellow were the colours of the Spanish explorers who came in the 1500s. The star is copper because Arizona produces more copper than any other state.'],
    remember: 'It looks like the sun setting over the Arizona desert.',
  },
  'us-arkansas': {
    text: 'The flag of Arkansas is red. In the middle is a white diamond with a blue border containing 25 white stars. Inside the diamond are the word ARKANSAS and four blue stars.',
    stories: [
      ['A flag for a battleship', 'In 1912 the American navy was about to launch a new battleship, the USS Arkansas. A women’s group wanted to give the ship a state flag, but discovered that Arkansas didn’t have one. A competition was held, and Willie Hocker, a schoolteacher, won with her diamond design. It became the state flag in 1913.'],
    ],
    fits: 'Arkansas is in the south, beside the Mississippi River. It was the 25th state to join the United States, in 1836, and there are 25 stars in the diamond’s border. It fought on the Southern side in the American Civil War, and the single star above its name stands for the Confederacy, the group of Southern states that broke away.',
    adopted: '1913',
    know: ['The diamond is there because Arkansas has one of the few places in the world where the public can search for diamonds and keep what they find. The three stars below the name stand for Spain, France and the United States, which have all owned the land.'],
    remember: 'Arkansas has a diamond on its flag, and diamonds in its ground.',
  },
  'us-california': {
    text: 'The flag of California is white, with a red stripe along the bottom. A brown bear walks on a patch of grass, with a red star above it and the words CALIFORNIA REPUBLIC below.',
    stories: [
      ['The republic that lasted 25 days', 'California belonged to Mexico until the 1840s. In June 1846 about 30 American settlers captured the town of Sonoma and announced that California was an independent republic. They made a flag with a bear, a star and the words “California Republic”. Less than a month later American forces arrived, and the settlers gave up their republic to join them. The state adopted a flag based on theirs in 1911.'],
    ],
    fits: 'California is on the west coast and has more people than any other state. Mexico gave it up to the United States in 1848, after losing a war. Gold had been found there a few days earlier, and hundreds of thousands of people soon rushed to look for it.',
    adopted: '1911',
    know: ['The animal is a grizzly bear. Grizzlies were once common in California, but hunters killed them all, and the last was seen there in the 1920s.'],
    remember: 'It is known as the Bear Flag, and has the word California on it.',
  },
  'us-colorado': {
    text: 'The flag of Colorado has three stripes: blue, white and blue. On the left is a large red letter C with a gold circle inside it.',
    stories: [
      ['Deciding how big the C should be', 'Andrew Carlisle Carson designed Colorado’s flag in 1911. The law didn’t say exactly which shades of red and blue to use or how large the letter should be, so flag makers all produced different versions. The state settled on the colours in 1929 and on the size of the C in 1964.'],
    ],
    fits: 'Colorado is in the west and includes some of the highest parts of the Rocky Mountains. It joined the United States in 1876, 100 years after the country declared independence, so it is called the Centennial State.',
    adopted: '1911',
    know: ['Blue stands for the sky, white for the snow on the mountains, gold for the sunshine and red for the earth. The name Colorado comes from a Spanish word for “coloured red”.'],
    remember: 'The big red C stands for Colorado.',
  },
  'us-connecticut': {
    text: 'The flag of Connecticut is blue. In the middle is a white shield with three grapevines, and a ribbon below it with a Latin motto.',
    stories: [
      ['The document hidden in an oak tree', 'In 1662 King Charles II gave the colony of Connecticut a charter, a document that let it largely govern itself. In 1687 a later king, James II, sent an official to take the charter back. According to a famous story, the candles went out during the meeting, and a colonist took the document and hid it in a hollow oak. The tree became known as the Charter Oak, and is a symbol of the state.'],
    ],
    fits: 'Connecticut is a small state in the north-east, between New York and Boston. It was one of the 13 British colonies that became the first American states. The flag was adopted in 1897.',
    adopted: '1897',
    know: ['The grapevines stand for the settlers, who were like plants moved to new ground. The motto, “Qui transtulit sustinet”, means “He who transplanted still sustains”: in other words, God would look after them in their new home.'],
    remember: 'Look for three grapevines on a white shield.',
  },
  'us-delaware': {
    text: 'The flag of Delaware is a greyish blue. In the middle is a pale brown diamond showing a farmer and a soldier beside a shield. Below it is the date December 7, 1787.',
    stories: [
      ['An all-night ride for independence', 'In July 1776 the American colonies were voting on whether to become independent from Britain. Delaware had three representatives. Two disagreed, and the third, Caesar Rodney, was at home. Although he was seriously ill, he rode about 70 miles through the night and a thunderstorm to reach Philadelphia. His vote meant that Delaware supported independence.'],
    ],
    fits: 'Delaware is a small state on the east coast. It calls itself the First State, because it was the first to approve the American constitution, the document that sets out how the country is governed. The flag was adopted in 1913.',
    adopted: '1913',
    know: ['The date on the flag, 7 December 1787, is the day when Delaware approved the constitution. The blue and pale brown are said to be the colours of George Washington’s army uniform.'],
    remember: 'It has a diamond and a date, the day when Delaware became the First State.',
  },
  'us-florida': {
    text: 'The flag of Florida is white, with a red cross running from corner to corner. In the middle is a round picture of a Native American woman scattering flowers beside the sea, with a palm tree and a steamboat.',
    stories: [
      ['Why the red cross was added', 'Florida’s earlier flag was plain white with the state’s seal in the middle. In the 1890s the governor, Francis Fleming, said that when it hung without wind it looked like a white flag of surrender. He suggested adding a red cross. Voters agreed in 1900.'],
    ],
    fits: 'Florida is in the far south-east of the United States. Spain founded the city of Saint Augustine there in 1565, which makes it the oldest city in the country that Europeans started. Spain gave Florida to the United States in 1821.',
    adopted: '1900',
    know: ['The woman belongs to the Seminole people of Florida. The palm is a sabal palm, the state tree. The red cross may recall one that Spain used on its flags, or the one on the Confederate battle flag from the American Civil War, and historians disagree about which.'],
    remember: 'The woman is scattering flowers, and Florida means “full of flowers” in Spanish.',
    like: { 'us-alabama': 'the same red cross, with nothing in the middle' },
  },
  'us-georgia': {
    text: 'The flag of Georgia has a red, a white and a red stripe. In the blue top left corner is a gold coat of arms with an arch, surrounded by 13 white stars.',
    stories: [
      ['Arguments over the Confederate flag', 'In the American Civil War, Georgia was part of the Confederacy, the group of Southern states that fought to keep slavery. In 1956 it put the Confederate battle flag on its state flag, at a time when many white politicians were resisting equal rights for black people. After years of protest, a new design replaced it in 2001. That one was unpopular too, so the present flag was introduced in 2003, and voters approved it in 2004.'],
    ],
    fits: 'Georgia is in the south-east, and its capital is Atlanta. It was the last of the 13 British colonies that became the first American states. The present flag has caused some argument as well, because it is closely based on the first national flag of the Confederacy.',
    adopted: '2003',
    know: ['The 13 stars stand for the first 13 states. The arch in the coat of arms represents Georgia’s constitution, and its three pillars stand for wisdom, justice and moderation.'],
    remember: 'Look for a gold arch inside a ring of stars.',
    like: { 'us-north-carolina': 'only two stripes, and the letters N and C', 'us-mississippi': 'a white flower, and stripes that go downwards' },
    wiki: 'Flag of Georgia (U.S. state)',
  },
  'us-hawaii': {
    text: 'The flag of Hawaii has eight stripes in white, red and blue, with the Union Jack in the top left corner.',
    stories: [
      ['Why an American state has the Union Jack', 'Hawaii was an independent kingdom, and it was never a British colony. In 1794 its king, Kamehameha I, made friends with a British naval captain, George Vancouver, and was given a British flag, which he flew. Hawaii later created its own flag. Its Union Jack shows that friendship with Britain, and its stripes resemble those on the American flag.'],
    ],
    fits: 'Hawaii is a group of islands in the Pacific, more than 2,000 miles from the American mainland. In 1893 a group led by American businessmen overthrew its last monarch, Queen Liliʻuokalani. The United States took over in 1898, and Hawaii became a state in 1959.',
    adopted: '1845',
    know: ['The eight stripes stand for the eight main islands. Some people who want Hawaii to be independent again fly the flag upside down.'],
    remember: 'It is the only American state flag with the Union Jack.',
  },
  'us-idaho': {
    text: 'The flag of Idaho is blue with a gold-edged seal in the middle. The seal shows a woman and a miner standing beside a shield. Below it is a red ribbon with the words STATE OF IDAHO.',
    stories: [
      ['The only state seal designed by a woman', 'In 1891 Idaho held a competition to design its official seal, the badge used on state documents. The winner was Emma Edwards, a young art teacher. Women in Idaho didn’t yet have the vote, but she believed that they soon would, so she drew the woman and the man as equals. Idaho gave women the vote in 1896.'],
    ],
    fits: 'Idaho is a mountainous state in the north-west. It is best known for growing potatoes, and it was also a centre of mining for silver and gold. It became a state in 1890.',
    adopted: '1907',
    know: ['The woman on the seal stands for justice, freedom and equality. The miner is there because mining was the state’s most important industry at the time.'],
    remember: 'A woman and a miner stand above a red ribbon with the name Idaho.',
    like: { 'us-nebraska': 'a seal drawn only in gold and silver, with no ribbon', 'us-montana': 'the state’s name in large gold letters at the top' },
  },
  'us-illinois': {
    text: 'The flag of Illinois is white. An eagle stands on a rock beside a shield, holding a red ribbon in its beak. The word ILLINOIS is written in blue at the bottom.',
    stories: [
      ['The sailor who wanted the name added', 'Illinois adopted its flag in 1915, without the state’s name on it. In the 1960s Bruce McDaniel, a sailor from Illinois, was serving in the Vietnam War. State flags hung on the wall where he ate, and people kept asking him which state his belonged to. He asked the government of Illinois to add the name, and it did so in 1969.'],
    ],
    fits: 'Illinois is in the Midwest, beside Lake Michigan, and its largest city is Chicago. Abraham Lincoln lived there for many years before he became president in 1861.',
    adopted: '1915',
    know: ['The words on the ribbon are the state’s motto, “State sovereignty, national union”. The word “sovereignty” is partly upside down. The official who redrew the seal after the Civil War is said to have done this on purpose, to show that the union of the whole country mattered more than the power of each state.'],
    remember: 'An eagle on plain white, with the name Illinois underneath.',
    like: { 'us-iowa': 'an eagle on white too, but with a blue stripe and a red stripe at the sides' },
  },
  'us-indiana': {
    text: 'The flag of Indiana is dark blue. In the middle is a gold torch with rays coming from its flame, surrounded by 19 gold stars.',
    stories: [
      ['A competition for a birthday', 'Indiana had no official flag until it celebrated its 100th birthday as a state in 1916. A women’s history society ran a competition to design one, and more than 200 people entered. The winner was Paul Hadley, an artist from the town of Mooresville. His flag was adopted in 1917.'],
    ],
    fits: 'Indiana is in the Midwest, and its capital is Indianapolis, home of the Indianapolis 500 motor race. It was the 19th state to join the United States, in 1816.',
    adopted: '1917',
    know: ['The torch stands for liberty and learning, and the rays for their influence spreading outwards. The outer ring has 13 stars for the first 13 states, and the inner stars stand for the next ones to join. The large star above the flame is Indiana.'],
    remember: 'Look for a gold torch, with 19 stars for the 19th state.',
  },
  'us-iowa': {
    text: 'The flag of Iowa has three upright stripes: blue, a wide white one, and red. On the white, an eagle carries a blue ribbon with the state’s motto, above the word IOWA in red.',
    stories: [
      ['A flag for soldiers far from home', 'In 1917, during the First World War, soldiers from Iowa pointed out that regiments from other states had state flags to carry and they didn’t. Dixie Cornell Gebhardt, from the town of Knoxville in Iowa, designed one for them. Iowa made it the official state flag in 1921.'],
    ],
    fits: 'Iowa is a farming state in the Midwest and grows more maize than any other. It was once part of a huge area owned by France, which the United States bought in 1803 in a deal called the Louisiana Purchase.',
    adopted: '1921',
    know: ['The blue, white and red stripes are the same as France’s flag, because of the state’s French past. The motto on the ribbon is “Our liberties we prize and our rights we will maintain”.'],
    remember: 'It is France’s flag with an eagle and the name Iowa.',
    like: { 'us-illinois': 'all white, with no stripes', 'us-missouri': 'red, white and blue stripes that lie flat, and two bears' },
  },
  'us-kansas': {
    text: 'The flag of Kansas is dark blue. In the middle is a round picture of a farmer ploughing, with a sunflower above it and the word KANSAS in gold below.',
    stories: [
      ['Bleeding Kansas', 'In the 1850s the settlers in Kansas had to decide whether slavery would be allowed there. Supporters and opponents of slavery both moved in, and fought each other so violently that the area became known as “Bleeding Kansas”. In 1861 it joined the United States as a state without slavery. The American Civil War began a few months later.'],
    ],
    fits: 'Kansas is a flat farming state in the middle of the country, and grows a great deal of wheat. In the story The Wizard of Oz, it is the home of Dorothy. The flag was adopted in 1927, and the state’s name was added in 1961.',
    adopted: '1927',
    know: ['Kansas is called the Sunflower State. The picture also shows wagons heading west and a steamboat on a river. The Latin motto at the top, “Ad astra per aspera”, means “To the stars through difficulties”.'],
    remember: 'Look for a sunflower above the picture and KANSAS below it.',
    like: { 'us-montana': 'the state’s name at the top, and no sunflower', 'us-oregon': 'all gold on blue, with the date 1859 at the bottom' },
  },
  'us-kentucky': {
    text: 'The flag of Kentucky is dark blue. In the middle is a round picture of two men clasping hands, one dressed as a frontiersman and the other in a formal coat. Around it are the words COMMONWEALTH OF KENTUCKY and yellow flowers.',
    stories: [
      ['Who are the two men?', 'Many people in Kentucky believe that the two men are real. They say that the one in animal skins is Daniel Boone, who led early settlers into the area, and the other is Henry Clay, a famous politician from the state. The official description doesn’t name them. It says only that they are two friends, and they are usually taken to represent people from the countryside and from the town.'],
    ],
    fits: 'Kentucky is in the south-east of the country and is famous for horse racing and whiskey. It was part of Virginia until 1792. In the American Civil War the state stayed in the Union, but its people fought on both sides. The presidents of the two sides, Abraham Lincoln and Jefferson Davis, were both born there.',
    adopted: '1918',
    know: ['The motto around the two men is “United we stand, divided we fall”. The flowers are goldenrod, the state flower.'],
    remember: 'Two men clasp hands to show that they are united.',
  },
  'us-louisiana': {
    text: 'The flag of Louisiana is blue. In the middle a white pelican spreads its wings over three chicks in a nest. A white ribbon below has the state’s motto.',
    stories: [
      ['The boy who noticed the missing blood', 'An old Christian legend says that a mother pelican will peck her own breast and feed her chicks with drops of blood. Louisiana’s pelican was meant to show this. In 2005 David Louviere, a schoolboy, noticed that some versions of the flag had the drops of blood and others didn’t. He told a politician, and in 2006 a law was passed saying that the pelican must have three drops.'],
    ],
    fits: 'Louisiana is in the south, where the Mississippi River reaches the sea, and its largest city is New Orleans. It was a French and then a Spanish colony, and France sold it to the United States in 1803. French culture is still strong there.',
    adopted: '1912',
    know: ['The brown pelican is the state bird. It died out in Louisiana in the 1960s because of pesticides, and was successfully brought back from Florida. The motto on the ribbon is “Union, justice, confidence”.'],
    remember: 'Louisiana is called the Pelican State.',
  },
  'us-maine': {
    text: 'The flag of Maine is blue. In the middle is a shield showing a moose lying under a pine tree. A farmer and a sailor stand on either side, and there is a star above.',
    stories: [
      ['The vote on bringing back the old flag', 'From 1901 to 1909 Maine had a much simpler flag, with a green pine tree and a blue star on a pale background. It was replaced in 1909 by the present design. In recent years the old flag became very popular again on hats and T-shirts. In November 2024 people in Maine voted on making it official once more, but the majority chose to keep the flag that they had.'],
    ],
    fits: 'Maine is in the far north-east, next to Canada. It is known for its forests, its rocky coast and its lobsters. It was part of Massachusetts until it became a separate state in 1820.',
    adopted: '1909',
    know: ['The pine tree stands for the forests. In colonial times, the British navy claimed the tallest pines in Maine to use as ships’ masts. The star is the North Star, and goes with the Latin motto “Dirigo”, which means “I lead”.'],
    remember: 'Maine’s moose is lying down under a pine tree.',
    like: { 'us-michigan': 'an elk and a moose standing up on either side of the shield', 'us-vermont': 'a cow and a pine tree, with no people' },
  },
  'us-maryland': {
    text: 'The flag of Maryland is divided into quarters. Two have a pattern of black and gold bars, and two have a red and white cross with rounded ends.',
    stories: [
      ['How the flag brought two sides together', 'During the American Civil War, people in Maryland fought on both sides. Those who supported the North used the black and gold pattern of the Calverts, the family that founded the colony. Those who supported the South often wore the red and white of a related family, the Crosslands. After the war, flags combining the two patterns became a sign of peace between them. The combined flag became official in 1904.'],
    ],
    fits: 'Maryland is on the east coast, next to Washington, D.C., and its largest city is Baltimore. It was founded in 1634 by the Calverts, who were Catholics and wanted a colony where Catholics could worship safely.',
    adopted: '1904',
    know: ['The design comes from the coat of arms of the Calvert family. The head of the family had the title Lord Baltimore, which is where the city got its name.'],
    remember: 'It looks like the banner of a medieval knight, and no other state flag is like it.',
  },
  'us-massachusetts': {
    text: 'The flag of Massachusetts is white. In the middle is a blue shield with a gold figure of a Native American man holding a bow and an arrow. Above it is an arm holding a sword.',
    stories: [
      ['The argument over the sword', 'Many Native American people object to this flag because it shows a sword held above a Native man’s head. The sword is said to be based on that of Myles Standish, a soldier who came with the Pilgrims in 1620 and fought against Native people. After decades of campaigning, the state set up a group in 2021 to look into replacing the design.'],
    ],
    fits: 'Massachusetts is in the north-east, and its capital is Boston. The Pilgrims, a group of English settlers who wanted religious freedom, arrived there on the Mayflower in 1620. The American Revolution against British rule began there in 1775. The flag was adopted in 1908.',
    adopted: '1908',
    know: ['The man’s arrow points down as a sign of peace. The white star on the shield shows that Massachusetts was one of the first 13 states. The Latin motto says, “By the sword we seek peace, but peace only under liberty”.'],
    remember: 'Look for a small blue shield on plain white, with a man holding a bow.',
  },
  'us-michigan': {
    text: 'The flag of Michigan is dark blue. In the middle an elk and a moose stand on their back legs, holding up a shield with the word TUEBOR. An eagle is above it.',
    stories: [
      ['The motto copied from a London cathedral', 'Lewis Cass, who governed Michigan before it became a state, designed the coat of arms in 1835. The Latin motto at the bottom means “If you seek a pleasant peninsula, look about you”. It is based on the words at the tomb of Christopher Wren, the architect of Saint Paul’s Cathedral in London: “If you seek his monument, look around you”.'],
    ],
    fits: 'Michigan is in the Midwest, and is made up of two peninsulas almost surrounded by the Great Lakes. Its largest city, Detroit, became the centre of the American car industry. The flag was adopted in 1911.',
    adopted: '1911',
    know: ['On the shield, a man stands beside a lake with one hand raised in peace and a gun in the other. “Tuebor” is Latin for “I will defend”.'],
    remember: 'An elk and a moose stand up on either side of the shield.',
    like: { 'us-maine': 'one moose, lying down under a pine tree' },
  },
  'us-minnesota': {
    text: 'The flag of Minnesota has a dark blue shape on the left, with a notch cut into its right side, and light blue on the right. On the dark blue is a white star with eight points.',
    stories: [
      ['A new flag chosen from 2,000 ideas', 'Minnesota’s old flag showed a white farmer ploughing a field while a Native American man rode away. Many people thought that it was insulting to Native Americans. In 2023 the state asked the public for new designs and received more than 2,000. A design by Andrew Prekker, a young man from the town of Luverne, was simplified and chosen. The flag became official on 11 May 2024.'],
    ],
    fits: 'Minnesota is in the north, on the border with Canada, and its largest city is Minneapolis. It has more than 10,000 lakes, and the Mississippi River begins there.',
    adopted: '2024',
    know: ['The star is the North Star. Minnesota’s motto is the French phrase “L’étoile du Nord”, or “The star of the north”. The dark shape is a simple version of the outline of the state, and the light blue stands for its water.'],
    remember: 'Minnesota is called the North Star State.',
  },
  'us-mississippi': {
    text: 'The flag of Mississippi has a wide dark blue stripe down the middle, between thin gold stripes and wide red ones. On the blue is a white magnolia flower in a ring of stars.',
    stories: [
      ['Replacing the Confederate flag', 'From 1894 Mississippi’s flag included the battle flag of the Confederacy, the Southern states that fought to keep slavery in the American Civil War. In a vote in 2001, most people chose to keep it. After George Floyd, a black man, was murdered by a police officer in Minnesota in 2020, there were protests across the country. Sports organisations and businesses also put pressure on the state. Its politicians removed the old flag that June, and voters approved the magnolia design in November.'],
    ],
    fits: 'Mississippi is in the south, beside the river of the same name. More than a third of its people are black, a larger share than in any other state. Elvis Presley and the blues musician B. B. King were born there.',
    adopted: '2021',
    know: ['The magnolia is the state flower. The 20 white stars show that Mississippi was the 20th state. The gold star at the top stands for the Native American peoples who lived there first.'],
    remember: 'Mississippi is called the Magnolia State.',
  },
  'us-missouri': {
    text: 'The flag of Missouri has a red, a white and a blue stripe. In the middle is a round seal with two brown bears holding a shield, inside a blue ring of 24 white stars.',
    stories: [
      ['The woman who made the flag twice', 'Marie Elizabeth Oliver studied the flags of other states and then made one for Missouri. Her flag was being kept in the state’s parliament building in 1911 when the building burned down. She made a second one with the help of a friend, the artist Mary Kochtitzky, and it was adopted in 1913.'],
    ],
    fits: 'Missouri is in the middle of the country, where the Missouri and Mississippi rivers meet, and its cities include Saint Louis and Kansas City. The land belonged to France until the United States bought it in 1803. The red, white and blue recall the French flag as well as the American one.',
    adopted: '1913',
    know: ['The bears stand for the strength and courage of the state’s people. The 24 stars show that Missouri was the 24th state to join.'],
    remember: 'Two bears hold up a shield in the middle.',
    like: { 'us-iowa': 'upright stripes, and an eagle' },
  },
  'us-montana': {
    text: 'The flag of Montana is dark blue, with MONTANA in large gold letters at the top. Below it is a round picture of mountains, a waterfall and a river, with a plough, a pick and a shovel in front.',
    stories: [
      ['From soldiers’ banner to state flag', 'In 1898 the United States went to war with Spain, and soldiers from Montana wanted a flag to take with them. Colonel Harry Kessler had one made with the state’s seal on a blue background. When the soldiers came home it was so popular that Montana made it the state flag in 1905. The name was added in 1981, because it was hard to tell apart from other blue state flags.'],
    ],
    fits: 'Montana is a large state in the north-west, with the Rocky Mountains in the west and wide plains in the east. It has only about a million people. It became a state in 1889.',
    adopted: '1905',
    know: ['The plough stands for farming, and the pick and shovel for mining. The motto, “Oro y plata”, is Spanish for “Gold and silver”. The waterfall is the Great Falls of the Missouri River.'],
    remember: 'The state’s name is written across the top, and Montana comes from a Spanish word for mountain.',
    like: { 'us-kansas': 'the state’s name at the bottom, and a sunflower', 'us-oregon': 'all gold on blue, with no coloured picture' },
  },
  'us-nebraska': {
    text: 'The flag of Nebraska is dark blue. In the middle is a large round seal in gold and silver, showing a blacksmith at work, a river, a steamboat and a train.',
    stories: [
      ['The flag that flew upside down', 'Nebraska’s flag has often been criticised for being too complicated and too much like others. In 2017 a politician, Burke Harr, wanted the state to consider a new design. He pointed out that the flag at the state’s parliament building had recently flown upside down for ten days and nobody had noticed. The flag was not changed.'],
    ],
    fits: 'Nebraska is a farming state in the middle of the country. In the 1800s hundreds of thousands of settlers crossed it in wagons on their way west to Oregon and California. The state chose this design as a banner in 1925 and made it the official flag in 1963.',
    adopted: '1925',
    know: ['The pictures on the seal stand for the state’s industries: the blacksmith for skilled trades, and the wheat and cabin for farming. The motto is “Equality before the law”.'],
    remember: 'Nebraska’s seal is only gold and silver, with no bright colours.',
    like: { 'us-idaho': 'a coloured seal, with a red ribbon below', 'us-new-hampshire': 'a coloured seal showing a ship' },
  },
  'us-nevada': {
    text: 'The flag of Nevada is bright blue. In the top left corner is a silver star between two green branches with yellow flowers. Above it is a gold ribbon with the words BATTLE BORN.',
    stories: [
      ['The constitution sent by telegraph', 'In October 1864, during the American Civil War, President Abraham Lincoln wanted Nevada to become a state in time for the coming election. The paper copies of its constitution, its basic laws, had not reached Washington. So the entire document was sent by telegraph, a system for sending messages along electric wires. It took about two days. Nevada became a state on 31 October 1864.'],
    ],
    fits: 'Nevada is a desert state in the west, and its largest city is Las Vegas. Huge amounts of silver were found there in 1859, so it is called the Silver State. The first version of this flag was adopted in 1929.',
    adopted: '1929',
    know: ['“Battle born” means that Nevada became a state during the Civil War. The branches are sagebrush, a desert plant that is the state flower.'],
    remember: 'The silver star is for the Silver State.',
  },
  'us-new-hampshire': {
    text: 'The flag of New Hampshire is blue. In the middle is a round picture of a sailing ship being built, surrounded by yellow leaves and nine stars.',
    stories: [
      ['Live free or die', 'John Stark was a general from New Hampshire who fought the British in the American Revolution. In 1809 he was too ill to attend a reunion of his soldiers, so he sent them a message that began, “Live free or die”. It became the state’s motto in 1945. The words are now on every car’s number plate there, although they aren’t on the flag.'],
    ],
    fits: 'New Hampshire is a small state in the north-east. In 1788 it was the ninth state to approve the American constitution, and that was enough for it to become law across the country. The nine stars mark this. The flag was adopted in 1909.',
    adopted: '1909',
    know: ['The ship is the Raleigh, one of the first warships of the American navy, built in New Hampshire in 1776. The large rock in front stands for granite, the hard stone that gives the state its nickname, the Granite State.'],
    remember: 'New Hampshire’s seal has a ship in the middle.',
    like: { 'us-nebraska': 'a seal in gold and silver only, showing a blacksmith' },
  },
  'us-new-jersey': {
    text: 'The flag of New Jersey is pale brown. In the middle two women stand beside a blue shield with three ploughs. A horse’s head is above it.',
    stories: [
      ['A colour chosen for soldiers’ uniforms', 'During the American Revolution, George Washington’s army spent long periods in New Jersey. In 1779 he chose the colours for the uniforms of its soldiers: dark blue coats with a pale yellowish-brown trim known as buff. More than a century later, in 1896, New Jersey chose buff as the background of its state flag.'],
    ],
    fits: 'New Jersey is on the east coast, next to New York City. It was one of the first 13 states. In December 1776 Washington crossed the icy Delaware River and won an important battle at Trenton, which is now the state capital.',
    adopted: '1896',
    know: ['The women are Liberty, who carries a cap on a pole, and Ceres, the Roman goddess of farming. The three ploughs also stand for farming: New Jersey is nicknamed the Garden State.'],
    remember: 'New Jersey is the only state with a plain pale brown background.',
    like: { 'us-new-york': 'dark blue, and the shield shows the sun rising over a river' },
  },
  'us-new-mexico': {
    text: 'The flag of New Mexico is yellow. In the middle is a red circle with four groups of rays, pointing up, down, left and right. Each group has four rays.',
    stories: [
      ['A sacred symbol used without permission', 'The Zia are a Native American people who live in New Mexico, and this sun is one of their sacred symbols. In the 1920s Harry Mera, a doctor and archaeologist, saw it on a Zia pot in a museum. He used it in a design that won a competition for the state flag, which was adopted in 1925. Nobody had asked the Zia. They later asked the state for compensation, and many organisations now ask their permission before using the symbol.'],
    ],
    fits: 'New Mexico is in the south-west, on the border with Mexico. It was ruled by Spain and then by Mexico before the United States took it in 1848. It became a state in 1912. In 2001 a survey by flag experts rated its flag the best designed of any American state or Canadian province.',
    adopted: '1925',
    know: ['Four is a special number for the Zia. The four groups of rays stand for the four directions, the four seasons, the four parts of the day and the four stages of life. Red and yellow were the colours of Spain.'],
    remember: 'It is a sun, with rays in groups of four, on a sunny yellow background.',
  },
  'us-new-york': {
    text: 'The flag of New York is dark blue. In the middle two women stand on either side of a shield that shows the sun rising behind mountains, with two ships on a river. An eagle is on top.',
    stories: [
      ['The crown on the ground', 'The woman on the left stands for Liberty, and there is a crown lying beside her foot. It shows that New York had rejected the rule of the British king, George III. The coat of arms was first adopted in 1778, during the American Revolution. Two years earlier, a crowd in New York City had pulled down a statue of the king, and most of its lead was melted down to make bullets.'],
    ],
    fits: 'New York state, in the north-east, stretches from New York City to the border with Canada. It was one of the first 13 states. The city has a separate flag, in blue, white and orange, the colours of the Dutch who founded it in the 1600s.',
    adopted: '1901',
    know: ['The woman on the right is Justice. She wears a blindfold to show that she treats everyone equally. The river is the Hudson. The motto “Excelsior” is Latin for “Ever upward”.'],
    remember: 'Liberty is on the flag of New York, which is also home to the Statue of Liberty.',
    like: { 'us-new-jersey': 'pale brown, with three ploughs on the shield' },
    wiki: 'Coat of arms of New York',
  },
  'us-north-carolina': {
    text: 'The flag of North Carolina has a red stripe above a white one. On the left is a blue band with a white star between a gold N and a gold C, and two gold ribbons with dates.',
    stories: [
      ['The date that might be wrong', 'The first date on the flag is 20 May 1775. On that day, people in Mecklenburg County are said to have declared themselves independent of Britain, more than a year before the rest of the country. The original document was supposedly destroyed in a fire in 1800. No copy from the time has been found, and many historians doubt that it existed.'],
    ],
    fits: 'North Carolina is on the east coast and was one of the first 13 states. The Wright brothers made the first powered aeroplane flight there, at Kitty Hawk, in 1903. The flag was adopted in 1885, and is based on one that the state used in the American Civil War.',
    adopted: '1885',
    know: ['The second date on the flag, 12 April 1776, is well recorded. On that day North Carolina told its representatives to vote for independence from Britain.'],
    remember: 'The letters N and C stand for North Carolina.',
    like: { 'us-texas': 'one large white star on blue, with no letters' },
  },
  'us-north-dakota': {
    text: 'The flag of North Dakota is dark blue. In the middle an eagle holds an olive branch and arrows, with 13 stars above it. Below is a red ribbon with the words NORTH DAKOTA.',
    stories: [
      ['The flag that soldiers carried', 'Soldiers from North Dakota carried a flag almost exactly like this one when they fought in the Philippines in 1898 and 1899. One of their officers, John Fraine, later became a politician. In 1911 he persuaded the state to adopt the soldiers’ banner as its flag. The regiment’s name on the ribbon was replaced with that of the state.'],
    ],
    fits: 'North Dakota is in the north, on the border with Canada, and is mostly flat farmland. North and South Dakota became states on the same day in 1889. President Benjamin Harrison mixed up the papers before signing them, so nobody knows which came first.',
    adopted: '1911',
    know: ['The eagle is very similar to the one on the coat of arms of the United States. The olive branch stands for peace and the arrows for war.'],
    remember: 'It has an eagle, and the state’s name on a red ribbon.',
  },
  'us-ohio': {
    text: 'The flag of Ohio has red and white stripes, and its right-hand edge is cut into two points. On the left is a blue triangle with 17 white stars and a white circle with a red centre.',
    stories: [
      ['The only state flag that isn’t a rectangle', 'In 1901 John Eisenmann, an architect, designed Ohio’s building for a world’s fair in Buffalo, New York. He also designed a flag to fly from it, in the shape used by cavalry soldiers and on some boats. Ohio made it the state flag in 1902. President William McKinley, who was from Ohio, was shot at the same fair and died a few days later.'],
    ],
    fits: 'Ohio is in the Midwest, south of Lake Erie. Its main cities are Columbus, Cleveland and Cincinnati. Seven presidents were born there. The Wright brothers, who built the first successful aeroplane, came from Dayton.',
    adopted: '1902',
    know: ['The 17 stars show that Ohio was the 17th state. The white circle is an O for Ohio. It also looks like the nut of the buckeye, the state tree, and people from Ohio are called Buckeyes.'],
    remember: 'The white ring is a letter O, for Ohio.',
  },
  'us-oklahoma': {
    text: 'The flag of Oklahoma is light blue. In the middle is a round shield made of animal hide, with eagle feathers hanging from it. A pipe and a green branch cross in front, and OKLAHOMA is written below.',
    stories: [
      ['Why the red flag was replaced', 'Oklahoma’s first flag, chosen in 1911, was red with a white star. After the Russian Revolution of 1917, plain red flags became linked with communism, and many people in the state wanted a new design. A competition was won by Louise Fluke, an artist, and her flag was adopted in 1925. The name was added in 1941.'],
    ],
    fits: 'Oklahoma is in the south, just north of Texas. In the 1830s the American government forced Native American peoples, including the Cherokee and the Choctaw, to leave their homes in the south-east and move there. Thousands died on the way. The state’s name comes from Choctaw words meaning “red people”, and 39 Native nations are based there today.',
    adopted: '1925',
    know: ['The shield is that of a warrior of the Osage, another Native people. The pipe is a Native American symbol of peace, and the olive branch is a European one.'],
    remember: 'It is a Native American shield with feathers, and the name is written underneath.',
  },
  'us-oregon': {
    text: 'The flag of Oregon is dark blue with everything drawn in gold. In the middle is a shield with an eagle on top and 33 stars around it. The words STATE OF OREGON are above, and the date 1859 is below.',
    stories: [
      ['The only state flag with two different sides', 'If you look at the back of Oregon’s flag, you will see a gold beaver instead of the shield. No other state has a different picture on each side. The beaver is there because beaver fur was valuable for making hats in the early 1800s, and the first Europeans and Americans to settle in Oregon came to trade in it.'],
    ],
    fits: 'Oregon is on the west coast, between California and Washington. From the 1840s hundreds of thousands of settlers travelled west in covered wagons, many of them to Oregon, on a 2,000-mile route called the Oregon Trail. The flag was adopted in 1925.',
    adopted: '1925',
    know: ['Oregon became a state in 1859, and was the 33rd to join, so there are 33 stars. The shield shows a covered wagon and two ships. A British ship is leaving and an American one is arriving, because the two countries had both claimed the area.'],
    remember: 'It is all gold on blue, with a beaver on the back.',
    like: { 'us-kansas': 'a coloured picture, with a sunflower above it', 'us-montana': 'a coloured picture, with the name in large letters above it' },
  },
  'us-pennsylvania': {
    text: 'The flag of Pennsylvania is blue. In the middle two black horses stand on either side of a shield that shows a ship, a plough and sheaves of wheat. An eagle is on top.',
    stories: [
      ['How Pennsylvania got its name', 'King Charles II of England owed a large debt to Admiral William Penn. In 1681 he settled it by giving a huge area of land in America to the admiral’s son, also called William. The younger Penn was a Quaker, a member of a religious group that was badly treated in England. He made his colony a place where people of different faiths could live. The king named it after the admiral: Pennsylvania means “Penn’s woods”.'],
    ],
    fits: 'Pennsylvania is in the north-east, and its largest city is Philadelphia. The Declaration of Independence was signed there in 1776, and the American constitution was written there in 1787. The flag was adopted in 1907.',
    adopted: '1907',
    know: ['The ship stands for trade, and the plough and wheat for farming. The motto below the shield is “Virtue, liberty and independence”.'],
    remember: 'Two black horses hold up the shield.',
  },
  'us-rhode-island': {
    text: 'The flag of Rhode Island is white. In the middle is a gold anchor surrounded by 13 gold stars. Below it is a blue ribbon with the word HOPE.',
    stories: [
      ['The colony that allowed every religion', 'Roger Williams was a minister in the colony of Massachusetts in the 1630s. He argued that the government shouldn’t control people’s religion and that settlers should pay Native Americans for their land. The colony’s leaders ordered him to leave. In 1636 he bought land from the Narragansett people and founded Providence, where people were free to follow any faith. It grew into Rhode Island.'],
    ],
    fits: 'Rhode Island, in the north-east, is the smallest state. In May 1776 it was the first of the 13 colonies to give up its loyalty to the British king. The flag was adopted in 1897.',
    adopted: '1897',
    know: ['The anchor and the word “hope” probably come from a line in the Bible that describes hope as “an anchor of the soul”. The 13 stars stand for the first 13 states.'],
    remember: 'The anchor is for the sea, and Rhode Island is nicknamed the Ocean State.',
  },
  'us-south-carolina': {
    text: 'The flag of South Carolina is dark blue, with a white palm tree in the middle and a white crescent in the top left corner.',
    stories: [
      ['The fort made from palm trees', 'In June 1776, during the American Revolution, British warships attacked a half-built fort near Charleston. Its walls were made of sand and logs from palmetto trees, a kind of palm. The soft wood absorbed the cannonballs and didn’t shatter. After a day of fighting, the British ships had to withdraw. The palm on the flag is a reminder of that victory.'],
    ],
    fits: 'South Carolina is on the south-east coast. In December 1860 it was the first Southern state to break away from the United States, and the first shots of the Civil War were fired there in 1861. The palm tree was added to the flag that January.',
    adopted: '1861',
    know: ['The blue and the crescent come from a flag that Colonel William Moultrie, who commanded the fort, designed for his soldiers. Their uniforms were blue, and they wore crescents on their caps.'],
    remember: 'The tree is a palmetto, and South Carolina is called the Palmetto State.',
  },
  'us-south-dakota': {
    text: 'The flag of South Dakota is light blue. In the middle is a round blue and white picture with gold sun rays around it. The words SOUTH DAKOTA and THE MOUNT RUSHMORE STATE form a ring around that.',
    stories: [
      ['The two-sided flag that cost too much', 'South Dakota’s first flag, in 1909, had a gold sun on the front and the state’s seal on the back. Flags with two different sides were expensive to make, so in 1963 the state put the seal inside the sun on a single design. It said “The Sunshine State” until 1992. The words were then changed to the state’s new nickname, “The Mount Rushmore State”.'],
    ],
    fits: 'South Dakota is in the north of the country, and is mostly open plains. Mount Rushmore, in the Black Hills, has the faces of four presidents carved into it: Washington, Jefferson, Theodore Roosevelt and Lincoln. The hills are sacred to the Lakota people. An agreement of 1868 had promised the land to them, but the government took it when gold was found.',
    adopted: '1992',
    know: ['The picture in the middle shows a farmer, cattle, a river steamboat and a mine, for the state’s main ways of earning a living.'],
    remember: 'Its name and nickname are written in a circle around a sun.',
  },
  'us-tennessee': {
    text: 'The flag of Tennessee is red, with a narrow blue stripe down the right-hand edge. In the middle is a blue circle with three white stars.',
    stories: [
      ['Three stars for three regions', 'The flag was designed by LeRoy Reeves, a soldier and lawyer from Tennessee, and was adopted in 1905. He explained that the three stars stand for the three different parts of the state: mountains in the east, hills in the middle and flat land in the west. The circle around them shows that they are one state.'],
    ],
    fits: 'Tennessee is in the south-east. Its two best-known cities are famous for music: Nashville for country, and Memphis for blues and rock and roll. Elvis Presley lived in Memphis, in a house called Graceland.',
    adopted: '1905',
    know: ['People often guess that the stars stand for the three presidents who lived in Tennessee, Andrew Jackson, James Polk and Andrew Johnson. That is not what the designer had in mind.'],
    remember: 'Three stars stand for the three parts of Tennessee: east, middle and west.',
  },
  'us-texas': {
    text: 'The flag of Texas has an upright blue stripe on the left with one large white star. The rest is a white stripe above a red one.',
    stories: [
      ['When Texas was a country', 'Texas belonged to Mexico until 1836, when settlers there, most of them American, fought to become independent. In March the Mexican army killed nearly all of the Texan fighters at a former church called the Alamo. Six weeks later the Texans won the Battle of San Jacinto. Texas was then a separate country for almost ten years, and adopted this flag in 1839. It joined the United States in 1845.'],
    ],
    fits: 'Texas is in the south, on the border with Mexico. It is the second largest state, after Alaska. Oil was found there in 1901, and Texas still produces more than any other state.',
    adopted: '1839',
    know: ['The colours are the same as on the American flag. Texas law says that blue stands for loyalty, white for purity and red for bravery.'],
    remember: 'Texas is called the Lone Star State, because there is only one star on its flag.',
    like: { 'us-north-carolina': 'the letters N and C on either side of the star' },
  },
  'us-utah': {
    text: 'The flag of Utah has a dark blue band at the top, a white band shaped like mountain tops, and a red band at the bottom. In the middle is a blue six-sided shape with a gold beehive and a white star.',
    stories: [
      ['Why there is a beehive on the flag', 'The Mormons are members of a church founded in the United States in 1830. They were driven out of several states because of their beliefs, and in 1847 their leader, Brigham Young, brought them to the Great Salt Lake in what is now Utah. They chose the beehive as a symbol, because bees work hard together for the good of all. Utah still uses it as a sign of hard work.'],
    ],
    fits: 'Utah is in the west, and its capital is Salt Lake City. About half of its people belong to the Mormon church. The state introduced this flag in 2024, after asking the public for ideas. The older flag, a seal on a blue background, is still official too.',
    adopted: '2024',
    know: ['The white band stands for snowy mountains, and the red one for the red rock canyons in the south of the state. The six-sided shape is like a cell in a honeycomb.'],
    remember: 'Utah is called the Beehive State.',
  },
  'us-vermont': {
    text: 'The flag of Vermont is dark blue. In the middle is a shield showing a tall pine tree, a cow and sheaves of wheat in front of green mountains. A deer’s head is on top.',
    stories: [
      ['The Green Mountain Boys', 'In the 1770s New York tried to take over land where settlers in Vermont had already made their homes. Ethan Allen led a group called the Green Mountain Boys, who drove the New Yorkers away. In 1775, at the start of the American Revolution, they also captured Fort Ticonderoga from the British. Vermont then ran itself as an independent republic from 1777 until it became the 14th state in 1791.'],
    ],
    fits: 'Vermont is a small state in the north-east, on the border with Canada. It is known for its forests, skiing and maple syrup. Its constitution of 1777 was the first in America to ban adult slavery. The flag was adopted in 1923.',
    adopted: '1923',
    know: ['Vermont’s name comes from the French for “green mountain”. The cow and the wheat stand for farming. The motto on the ribbon is “Freedom and Unity”.'],
    remember: 'A cow and a pine tree stand in front of green mountains.',
    like: { 'us-maine': 'a moose under the tree, with a farmer and a sailor beside the shield' },
  },
  'us-virginia': {
    text: 'The flag of Virginia is dark blue. In the middle is a round picture of a woman holding a spear, with one foot on a man who is lying on the ground. His crown has fallen off.',
    stories: [
      ['A warning to kings', 'Virginia chose this picture in July 1776, just after it declared independence from Britain. The woman stands for Virtue, or goodness. The man is Tyranny, or cruel rule, and he has a broken chain and a whip in his hands. The Latin motto below, “Sic semper tyrannis”, means “Thus always to tyrants”. John Wilkes Booth shouted the same words after he shot President Abraham Lincoln in 1865.'],
    ],
    fits: 'Virginia is on the east coast, just south of Washington, D.C. The first lasting English settlement in America was founded there, at Jamestown, in 1607. Four of the first five American presidents came from Virginia. The state put its seal on a flag in 1861, when it left the United States to join the South in the Civil War.',
    adopted: '1861',
    remember: 'A king lies defeated on the ground, because Virginia had rejected British rule.',
  },
  'us-washington': {
    text: 'The flag of Washington is green. In the middle is a round gold seal with a portrait of George Washington, the first American president.',
    stories: [
      ['A seal drawn with an ink bottle', 'When Washington became a state in 1889 it needed an official seal. Officials took a complicated drawing with a harbour, wheat fields and a mountain to a jeweller, Charles Talcott. He thought that it would soon look out of date and suggested something simpler. He drew one circle around an ink bottle and a smaller one around a silver dollar. In the middle he put a picture of George Washington from a postage stamp.'],
    ],
    fits: 'Washington state is in the far north-west, on the border with Canada, and its largest city is Seattle. It is on the opposite side of the country from the capital city, Washington, D.C. The flag was adopted in 1923.',
    adopted: '1923',
    know: ['It is the only state flag with a green background, and the only one with a picture of a president. Green is for the state’s nickname, the Evergreen State, which comes from its forests.'],
    remember: 'George Washington is on the flag of the state named after him.',
  },
  'us-west-virginia': {
    text: 'The flag of West Virginia is white with a blue border. In the middle a farmer and a miner stand beside a rock with the date JUNE 20, 1863. Pink flowers form a wreath around them.',
    stories: [
      ['The state created by the Civil War', 'West Virginia used to be part of Virginia. When Virginia left the United States in 1861 to join the South in the Civil War, most people in its western mountains disagreed. Few of them owned slaves, and they had long felt ignored by the state’s government. They formed a state of their own, which joined the United States on 20 June 1863. That is the date on the rock.'],
    ],
    fits: 'West Virginia is in the Appalachian Mountains, in the east of the country. For more than a century coal mining was its main industry. The flag was adopted in 1929.',
    adopted: '1929',
    know: ['The farmer and the miner stand for the state’s main types of work. The flowers are rhododendrons, the state flower. The Latin motto, “Montani semper liberi”, means “Mountaineers are always free”.'],
    remember: 'Look for a white flag with a blue frame, a farmer and a miner.',
  },
  'us-wisconsin': {
    text: 'The flag of Wisconsin is dark blue. WISCONSIN is written at the top and 1848 at the bottom, in white. Between them a sailor and a miner stand beside a shield, with a badger on top.',
    stories: [
      ['Why Wisconsin is the Badger State', 'In the 1820s and 1830s many people came to Wisconsin to mine lead. Some of them had no houses, so they sheltered in tunnels that they had dug into the hillsides. People joked that they lived like badgers, and the name stuck. A badger stands above the shield on the flag, and Wisconsin is still called the Badger State.'],
    ],
    fits: 'Wisconsin is in the Midwest, between Lake Michigan and the Mississippi River. It is known for making cheese and beer. The design dates from 1863, when soldiers from the state wanted a flag to carry in the American Civil War.',
    adopted: '1863',
    know: ['Wisconsin became a state in 1848. Its name and that date were added to the flag in 1979, so that people could tell it from the many other blue state flags. The motto above the badger is “Forward”.'],
    remember: 'The name is at the top and 1848 is at the bottom, with a sailor and a miner between them.',
    like: { 'us-oregon': 'all gold on blue, with no people', 'us-montana': 'a landscape below the name, with no people' },
  },
  'us-wyoming': {
    text: 'The flag of Wyoming is dark blue with a white border and a red one outside it. In the middle is a white bison, with the state’s seal on its side.',
    stories: [
      ['The design that came in the night', 'In 1916 Wyoming held a competition to design a state flag. Verna Keays, who had just finished art school, said that the idea came to her when she woke up one night. She won 20 dollars, and the flag was adopted in 1917. In her drawing the bison faced away from the flagpole, as though it were roaming freely. It was later turned to face the pole.'],
    ],
    fits: 'Wyoming is in the west, and includes most of Yellowstone National Park. It has fewer people than any other state. In 1869, before it became a state, it gave women the vote, and it was the first American government to do so permanently.',
    adopted: '1917',
    know: ['The seal is on the bison’s side like the brand that farmers put on cattle. The ribbon on the seal says “Equal rights”. The red border stands for Native Americans and for the blood of the pioneers.'],
    remember: 'A white bison stands in the middle, with the seal branded on its side.',
  },
};
