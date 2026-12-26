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
    text: 'The flag of Anguilla is blue, with the Union Jack in the top corner. On the right is a white shield with three orange dolphins swimming in a circle.',
    stories: [
      ['How Anguilla chose to stay British', 'In 1967 Britain made Anguilla part of a new self-governing state with two other Caribbean islands, Saint Kitts and Nevis. Anguillians felt that the government on Saint Kitts neglected them, so they forced its police to leave and later declared Anguilla a republic. Britain sent about 300 soldiers to take back control on 19 March 1969. Hardly anyone resisted, because most Anguillians wanted to be ruled directly by Britain. Anguilla formally became a separate British territory in 1980.'],
    ],
    fits: 'Anguilla is a small, flat island in the eastern Caribbean. Most British territories use the same basic design, called a Blue Ensign: a blue flag with the Union Jack in the top corner and the territory’s own badge on the right. Anguilla’s badge is the three dolphins, which also appeared on the flag it used after breaking away from Saint Kitts in 1967.',
    adopted: '1990',
    know: ['The three dolphins stand for unity, strength and endurance.'],
    remember: 'Look for the three orange dolphins. No other territory’s flag has them.',
  },
  bm: {
    text: 'The flag of Bermuda is red, with the Union Jack in the top corner. On the right, a red lion holds a shield with a picture of a ship being wrecked.',
    stories: [
      ['The shipwreck that settled Bermuda', 'In 1609 an English ship called the Sea Venture was taking settlers and supplies to the colony of Virginia, in North America. A hurricane drove it on to the rocks off Bermuda, where nobody lived. All of the roughly 150 people on board survived. They spent about ten months on the island and built two smaller ships, and most of them then sailed on to Virginia. Reports of the wreck probably helped to inspire Shakespeare’s play The Tempest.'],
    ],
    fits: 'Bermuda is a British territory in the North Atlantic, about 650 miles east of the United States. Its flag is unusual because it is red. Most British territories put their badge on a blue flag, while red was traditionally the colour for British merchant ships. Canada also used a red flag with the Union Jack until 1965.',
    adopted: '1910',
    know: ['The ship on the shield is the Sea Venture, which was wrecked at Bermuda in 1609. The Latin motto below it, “Quo fata ferunt”, means “Wherever the fates carry us”.'],
    remember: 'Bermuda is the British territory with a red flag and a shipwreck.',
  },
  io: {
    text: 'The flag of the British Indian Ocean Territory has wavy blue and white stripes, with the Union Jack in the top corner. On the right is a palm tree with a crown around its trunk.',
    stories: [
      ['The islanders who were removed', 'The British Indian Ocean Territory is made up of the Chagos Islands. Britain agreed to let the United States build a military base on the largest island, Diego Garcia. To make way for it, Britain removed all of the islanders, known as Chagossians, between 1968 and 1973. There were well over 1,000 of them, and most were sent to Mauritius or the Seychelles. Many Chagossians and their descendants have campaigned ever since for the right to return.'],
    ],
    fits: 'The Chagos Islands are in the middle of the Indian Ocean. Mauritius says that they belong to it. In 2019 the International Court of Justice, the main court of the United Nations, said that Britain should give up control of them. Britain signed an agreement in 2025 to hand the islands to Mauritius and rent the land for the military base.',
    adopted: '1990',
    know: ['The wavy stripes stand for the Indian Ocean. The flag was introduced in 1990, when the territory was 25 years old.'],
    remember: 'The wavy stripes look like the sea: think of the word “Ocean” in the territory’s name.',
    wiki: 'Flag of the British Indian Ocean Territory',
  },
  vg: {
    text: 'The flag of the British Virgin Islands is blue, with the Union Jack in the top corner. On the right is a green shield showing a woman in white, surrounded by gold oil lamps.',
    stories: [
      ['How the Virgin Islands got their name', 'The woman on the flag is Saint Ursula. In a Christian legend, she was a British princess who travelled across Europe with 11,000 young women, all of them virgins, and was killed with them at Cologne, in Germany. When Christopher Columbus reached these islands in 1493, he saw so many that they reminded him of the 11,000 women. He named the islands after Ursula and her followers.'],
    ],
    fits: 'The Virgin Islands, in the Caribbean, are divided in two. The eastern islands are a British territory and the western ones belong to the United States. The British flag shows Saint Ursula, and the American one shows an eagle between the letters V and I.',
    adopted: '1960',
    know: ['There are 12 lamps on the shield. Ursula holds one, and the other 11 stand for her 11,000 followers. The motto, “Vigilate”, is Latin for “Be watchful”.'],
    remember: 'The woman is a saint with virgin followers, so her flag belongs to the Virgin Islands.',
    like: { ms: 'a woman in green, holding a harp' },
    wiki: 'Flag of the British Virgin Islands',
  },
  ky: {
    text: 'The flag of the Cayman Islands is blue, with the Union Jack in the top corner. On the right is a shield with a gold lion and three green stars. A turtle and a pineapple sit on top of it.',
    stories: [
      ['Ten ships wrecked in one night', 'In February 1794 a group of ships sailing from Jamaica struck the coral reef off Grand Cayman, the largest of the Cayman Islands. Ten were wrecked. Islanders went out in rough seas to rescue the crews and passengers, and all but about eight people survived. A popular legend says that King George III thanked the islanders by promising that they would never have to pay tax. There is no evidence that he did, although the islands still have no income tax.'],
    ],
    fits: 'The Cayman Islands are a British territory in the Caribbean, south of Cuba. They were governed together with Jamaica until 1962. The low taxes have made them one of the world’s main centres for banking and investment companies.',
    adopted: '1959',
    know: ['The three green stars stand for the three islands: Grand Cayman, Little Cayman and Cayman Brac. The turtle is there because Columbus saw so many turtles that he named the islands Las Tortugas. The pineapple stands for the link with Jamaica.'],
    remember: 'Look for the turtle with a pineapple behind it, above the shield.',
    wiki: 'Flag of the Cayman Islands',
  },
  fk: {
    text: 'The flag of the Falkland Islands is blue, with the Union Jack in the top corner. On the right is a shield with a white ram above a sailing ship.',
    stories: [
      ['The Falklands War', 'Argentina invaded the Falkland Islands on 2 April 1982 and replaced the islands’ flag with its own. Britain sent warships and soldiers 8,000 miles to take the islands back. The war lasted for ten weeks and killed about 650 Argentines, 255 British servicemen and three islanders. The Argentine forces surrendered on 14 June 1982, and the Falklands have been under British control ever since.'],
    ],
    fits: 'The Falklands are a British territory in the South Atlantic, about 300 miles from Argentina. Argentina still claims them and calls them the Malvinas. In a vote in 2013, islanders were asked whether they wanted to remain a British territory. Only three people voted no.',
    adopted: '1999',
    know: ['The ram is there because sheep farming was the islands’ main business for over a century. The ship is the Desire, whose captain, John Davis, is said to have discovered the islands in 1592. The motto, “Desire the right”, refers to the ship’s name.'],
    remember: 'The Falklands have far more sheep than people, and there is a sheep on the flag.',
    wiki: 'Flag of the Falkland Islands',
  },
  gi: {
    text: 'The flag of Gibraltar has a wide white stripe above a narrower red one. A red castle with three towers stands on the white stripe, and a gold key hangs from its gate.',
    stories: [
      ['The keys of the fortress', 'Gibraltar was a walled fortress, and its gates were locked every evening. From 1779 to 1783 Spain and France surrounded it and tried to force the British soldiers inside to surrender. The British governor, General George Eliott, was said to carry the keys to the gates everywhere, and even to sleep with them under his pillow. Gibraltar never surrendered. Soldiers still act out the locking of the gates in a ceremony held twice a year.'],
    ],
    fits: 'Gibraltar is a British territory at the southern tip of Spain, beside the narrow entrance to the Mediterranean Sea. British and Dutch forces captured it from Spain in 1704, and Spain still wants it back. In a vote in 1967, 12,138 people chose to stay British and 44 chose Spain.',
    adopted: '1982',
    know: ['The castle and key come from a coat of arms that Queen Isabella of Castile, in Spain, gave Gibraltar in 1502. The key shows that whoever held the fortress could control the way into the Mediterranean.'],
    remember: 'Gibraltar was the key to the Mediterranean, so its flag has a castle and a key. It is also the only British overseas territory with no Union Jack on its flag.',
  },
  ms: {
    text: 'The flag of Montserrat is blue, with the Union Jack in the top corner. On the right is a shield showing a woman in a green dress, who holds a gold harp and a black cross.',
    stories: [
      ['Why Montserrat celebrates Saint Patrick’s Day', 'Many of the first European settlers on Montserrat, a Caribbean island, were Irish Catholics who arrived in the 1630s. Some of their descendants owned plantations worked by enslaved Africans. In 1768 enslaved people planned a revolt for Saint Patrick’s Day, 17 March, when they expected the plantation owners to be busy celebrating. The plan was discovered and nine people were executed. The day is now a public holiday that marks both the island’s Irish history and the planned revolt.'],
    ],
    fits: 'Montserrat is a British territory in the eastern Caribbean. A volcano began erupting there in 1995 and later buried the capital, Plymouth, in ash and mud. About two thirds of the people left, and the southern part of the island is still too dangerous to live in.',
    adopted: '1960',
    know: ['The woman is Erin, who represents Ireland, and the harp is an Irish symbol. The cross stands for Christianity.'],
    remember: 'A green dress and a harp both suggest Ireland. Montserrat is nicknamed the Emerald Isle of the Caribbean.',
    like: { vg: 'a woman in white, with gold lamps around her' },
  },
  pn: {
    text: 'The flag of the Pitcairn Islands is blue, with the Union Jack in the top corner. On the right is a green and blue shield with a gold anchor and a Bible. Above it are a wheelbarrow and a small green plant.',
    stories: [
      ['The mutineers of the Bounty', 'In 1789 some of the sailors on a British navy ship, HMS Bounty, rebelled against their captain, William Bligh, and took the ship. Their leader was Fletcher Christian. He and eight other mutineers, with a group of men and women from Tahiti, settled on Pitcairn in 1790 to hide from the navy. They burned the Bounty so that nobody would find it. Most of the men were later killed in fights with each other, but the community survived.'],
    ],
    fits: 'Pitcairn is a remote island in the South Pacific and Britain’s last territory in that ocean. Only about 40 people live there, and many are descended from the Bounty’s mutineers and the Tahitians who came with them. In 1856 all of the islanders moved to Norfolk Island, which is now an Australian territory. Some returned to Pitcairn a few years later.',
    adopted: '1984',
    know: ['The anchor and the Bible both represent HMS Bounty. The wheelbarrow stands for the work of the first settlers. The plant is miro, a tree whose wood the islanders carve into souvenirs.'],
    remember: 'The anchor is for the Bounty, the ship whose mutineers settled Pitcairn.',
    wiki: 'Flag of the Pitcairn Islands',
  },
  sh: {
    text: 'The flag of Saint Helena is blue, with the Union Jack in the top corner. On the right is a shield with a small brown and white bird at the top and a sailing ship beside cliffs below.',
    stories: [
      ['Napoleon’s last home', 'Napoleon Bonaparte, the emperor of France, was finally defeated at the Battle of Waterloo in 1815. The British sent him to Saint Helena because it was too remote for him to escape: it is in the South Atlantic, about 1,200 miles from Africa. He lived in a damp house called Longwood under constant guard and died there in 1821, aged 51. His body was taken back to France in 1840.'],
    ],
    fits: 'Saint Helena is a British territory that shares a governor with two other remote islands, Ascension and Tristan da Cunha. Each of the three has its own flag. Before the Suez Canal opened in 1869, ships travelling between Britain and Asia often stopped at Saint Helena for food and water. It could be reached only by sea until its airport opened to regular flights in 2017.',
    adopted: '1984',
    know: ['The bird is the Saint Helena plover, which lives nowhere else in the world. Islanders call it the wirebird, because of its thin legs. The ship belongs to the East India Company, the British trading company that once ran the island.'],
    remember: 'Of the three island flags in this group, Saint Helena’s has a plain shield. Ascension’s shield is held by turtles, and Tristan da Cunha’s by lobsters.',
    like: { ac: 'a turtle on each side of the shield', ta: 'a lobster on each side of the shield' },
  },
  gs: {
    text: 'The flag of South Georgia and the South Sandwich Islands is blue, with the Union Jack in the top corner. On the right is a shield with a gold lion holding a torch. A seal and a penguin stand beside the shield, and a reindeer is on top.',
    stories: [
      ['Shackleton’s rescue journey', 'In 1915 the ship of the British explorer Ernest Shackleton, the Endurance, was crushed by ice near Antarctica. His 28-man team reached a small island, but nobody knew that they were there. Shackleton and five others sailed about 800 miles in an open boat to South Georgia to get help. He and two of them then walked for 36 hours over its mountains to a whaling station. Every one of the men left behind was rescued in August 1916.'],
    ],
    fits: 'South Georgia and the South Sandwich Islands are a British territory in the far South Atlantic. Nobody lives there permanently, apart from a few scientists and officials who come and go, but there are millions of seals and penguins. Argentina also claims the islands. It invaded South Georgia in April 1982, at the start of the Falklands War, and British forces took it back three weeks later.',
    adopted: '1985',
    know: ['The reindeer were brought to South Georgia by Norwegian whalers in the early 1900s. They damaged the island’s plants, so all of them were removed between 2013 and 2015.'],
    remember: 'A seal and a penguin tell you that this territory is near Antarctica.',
  },
  tc: {
    text: 'The flag of the Turks and Caicos Islands is blue, with the Union Jack in the top corner. On the right is a yellow shield with a pink shell, a lobster and a cactus.',
    stories: [
      ['The salt that was mistaken for igloos', 'For about 200 years the main business of the Turks and Caicos Islands was making salt by letting seawater dry in the sun. An older version of the flag showed workers beside white piles of salt. The story goes that an artist in Britain thought that the piles were igloos and added a door to one of them. The mistake stayed on the flag of these hot Caribbean islands until a new shield replaced it in the 1960s.'],
    ],
    fits: 'The Turks and Caicos are a British territory in the Atlantic, just south-east of the Bahamas. At different times they were governed as part of the Bahamas and of Jamaica. Most visitors now come for the beaches, and tourism is the main business.',
    adopted: '1968',
    know: ['The shell belongs to the queen conch, a large sea snail that islanders eat. The conch and the lobster stand for fishing. The plant is a Turk’s cap cactus, which has a red top shaped like a Turkish hat and gave the Turks Islands their name.'],
    remember: 'The cactus on the yellow shield is a Turk’s cap: Turk’s cap for the Turks Islands.',
    wiki: 'Flag of the Turks and Caicos Islands',
  },
  ac: {
    text: 'The flag of Ascension Island is blue, with the Union Jack in the top corner. On the right, two green turtles hold up a shield showing a green mountain, white birds, and blue and white waves.',
    stories: [
      ['The forest that people planted', 'Ascension is a volcanic island in the South Atlantic, and it was almost bare rock when British forces settled there in 1815. They were there to stop anyone using the island to rescue Napoleon, who was a prisoner on Saint Helena, 800 miles away. From about 1850 the navy planted trees on Ascension’s highest mountain, following advice from the botanist Joseph Hooker. The plants trapped moisture from the clouds, and the mountain is now covered in forest.'],
    ],
    fits: 'Ascension is governed together with Saint Helena and Tristan da Cunha as one British territory, but each island has its own flag. Nobody has the right to live on Ascension permanently. The people there come to work, mostly for the military base, the communications stations or the island’s government.',
    adopted: '2013',
    know: ['Green turtles swim about 1,400 miles from Brazil to lay their eggs on Ascension’s beaches. The mountain on the shield is Green Mountain, the highest on the island. Ascension used the Union Jack until it adopted this flag in 2013.'],
    remember: 'Ascension’s flag has turtles because thousands of them nest on the island.',
    like: { ta: 'lobsters beside the shield, not turtles', sh: 'a plain shield, with no animals beside it' },
  },
  ta: {
    text: 'The flag of Tristan da Cunha is blue, with the Union Jack in the top corner. On the right, two lobsters hold up a blue and white shield with four albatrosses. A small boat is on top.',
    stories: [
      ['The year that everyone left', 'In October 1961 a volcano erupted next to the only village on Tristan da Cunha, an island in the South Atlantic. All 264 people escaped by boat and were taken to England. They were given homes and jobs near Southampton, but most of them missed the island. When it was safe to go back, they voted by 148 to five to do so, and most returned in 1963.'],
    ],
    fits: 'Tristan da Cunha is the most remote island in the world with people living on it. The nearest neighbours are on Saint Helena, about 1,500 miles away. There is no airport, and the boat journey from South Africa takes about a week. Tristan is governed together with Saint Helena and Ascension as one British territory. About 240 people live there.',
    adopted: '2002',
    know: ['The lobsters are caught around Tristan and sold abroad, and are the island’s main source of income. The boat on top is a longboat, which the islanders built for travelling between the islands nearby.'],
    remember: 'Tristan’s flag has lobsters because the island makes its living from them.',
    like: { ac: 'turtles beside the shield, not lobsters', sh: 'a plain shield, with no animals beside it' },
  },
  im: {
    text: 'The flag of the Isle of Man is red. In the middle are three bent legs in silver armour, joined at the top of the thighs.',
    stories: [
      ['The legend of the three legs', 'In Manx folklore, the Isle of Man is protected by a sea god called Manannán, who hides it from enemies in mist. One legend says that he turned himself into three legs and rolled down a hill like a wheel to drive invaders away. The symbol’s true origin is uncertain. It has been used on the island since the late 1200s, and Sicily, in Italy, has an ancient three-legged symbol of its own.'],
    ],
    fits: 'The Isle of Man is in the Irish Sea, between England and Northern Ireland. It is not part of the United Kingdom. It belongs to the British Crown, as Jersey and Guernsey do, and makes most of its own laws. Its parliament, called Tynwald, is over 1,000 years old. The island is also known for the TT, a motorcycle race held on its roads each year.',
    adopted: '1932',
    know: ['The island’s Latin motto means “Whichever way you throw it, it will stand”. It refers to the three legs: whichever way up they land, there is a foot to stand on.'],
    remember: 'Three legs in armour can only be the Isle of Man.',
    wiki: 'Flag of the Isle of Man',
  },
  je: {
    text: 'The flag of Jersey is white, with a red cross running from corner to corner. Above the middle of the cross is a red shield with three gold lions, under a gold crown.',
    stories: [
      ['The island that hid a future king', 'In the 1640s King Charles I was fighting Parliament in the English Civil War. His teenage son, also called Charles, took shelter on Jersey. After Charles I was executed in 1649, Jersey quickly declared the son King Charles II, although England was now a republic. When Charles II finally took the throne in 1660, he remembered his supporters. In 1664 some land in America was given to one of them, Sir George Carteret from Jersey, and it was named New Jersey.'],
    ],
    fits: 'Jersey is the largest of the Channel Islands, which lie close to the coast of France. The islands were part of the Duchy of Normandy, whose duke, William the Conqueror, became king of England in 1066. Jersey is not part of the United Kingdom, but it belongs to the British Crown. German forces occupied it from 1940 until 9 May 1945, which islanders celebrate as Liberation Day.',
    adopted: '1981',
    know: ['Jersey’s old flag was a plain red diagonal cross on white, almost the same as the Saint Patrick’s cross that represents Ireland. The shield and crown were added in 1981 to tell them apart. The three lions come from a seal that King Edward I gave to the island in 1279.'],
    remember: 'Jersey’s red cross is diagonal, with a crown above it. The cross on Guernsey’s flag is upright.',
  },
  gg: {
    text: 'The flag of Guernsey is white, with an upright red cross that reaches the edges. Inside the red cross is a smaller gold one.',
    stories: [
      ['Why Guernsey changed its flag', 'Guernsey used to fly the flag of England, a red cross on white. This caused confusion at the Commonwealth Games in 1982, where Guernsey and England competed as separate teams under the same flag. In 1985 Guernsey added a gold cross to make a flag of its own. The gold cross is based on one that William the Conqueror, Duke of Normandy, is said to have carried when he invaded England in 1066.'],
    ],
    fits: 'Guernsey is one of the Channel Islands, close to the coast of France. The islands belonged to Normandy when its duke, William, became king of England, and they have been linked to the English crown for most of the time since. Guernsey is not part of the United Kingdom. It has its own parliament and prints its own banknotes, including a one-pound note.',
    adopted: '1985',
    know: ['The French writer Victor Hugo lived on Guernsey from 1855 to 1870, after he was forced to leave France for opposing its emperor, Napoleon III. He finished his novel Les Misérables there.'],
    remember: 'Guernsey’s flag is England’s flag with a gold cross added.',
  },
  mq: {
    text: 'The flag of Martinique has a green stripe above a black one, with a red triangle on the left.',
    stories: [
      ['Replacing the flag with snakes', 'Martinique, a French island in the Caribbean, was often represented by a blue flag with a white cross and four white snakes. That design dated from 1766, when French ships were bringing enslaved Africans to the island, so many people found it offensive. In 2023 Martinique’s elected assembly chose a red, green and black flag instead. Campaigners for independence from France had designed it in the 1960s.'],
    ],
    fits: 'Martinique is in the eastern Caribbean, but it is legally a full part of France. Its people are French citizens and use the euro. In 1902 its volcano, Mount Pelée, destroyed the town of Saint-Pierre within minutes and killed about 28,000 people.',
    adopted: '2023',
    know: ['Red, green and black are known as the pan-African colours. They are used on flags in many places whose people have African roots.'],
    remember: 'Red, green and black are the colours of African freedom movements, and Martinique’s flag uses only those three.',
  },
  nc: {
    text: 'The flag of New Caledonia has blue, red and green stripes. On a yellow circle left of the middle is a tall black carving.',
    stories: [
      ['Why New Caledonia flies two flags', 'New Caledonia is a group of French islands in the South Pacific. Its first people, the Kanaks, designed this flag for their campaign to become independent from France. Many other people there, including families who came from Europe, want to stay French. The two sides fought in the 1980s, until their leaders made a peace deal in 1988. Since 2010 the Kanak flag and the French flag have officially been flown side by side.'],
    ],
    fits: 'New Caledonia is about 750 miles east of Australia. It held three votes on independence, in 2018, 2020 and 2021, and each time the result was to stay with France. Many Kanaks refused to take part in the last one. The islands also have some of the world’s largest supplies of nickel, a metal used in steel and batteries.',
    adopted: '2010',
    know: ['The black carving is a flèche faîtière, a wooden spire that is placed on the roof of a Kanak chief’s house. Blue stands for the sky and the sea, red for the blood shed in the struggle for independence, green for the land and yellow for the sun.'],
    remember: 'Look for the black spire in front of a yellow sun.',
  },
  pf: {
    text: 'The flag of French Polynesia has a wide white stripe between two red ones. In the middle is a circle showing a red canoe on blue and white waves, with a gold sun behind it.',
    stories: [
      ['The queen who lost her islands', 'Tahiti is the largest island in French Polynesia, in the South Pacific. In the 1840s it had its own queen, Pōmare IV, and its own red and white flag. France took control in the early 1840s, and the queen asked Queen Victoria of Britain for help, but Britain did not step in. Pōmare’s son, King Pōmare V, gave the kingdom to France in 1880. The red and white stripes on today’s flag come from the old flag of Tahiti.'],
    ],
    fits: 'French Polynesia is made up of more than 100 islands, spread over an area of ocean about as large as Western Europe. It belongs to France, but runs many of its own affairs. France tested nearly 200 nuclear bombs there between 1966 and 1996, and people are still seeking compensation for illnesses that they link to the tests.',
    adopted: '1984',
    know: ['The five figures in the canoe stand for the five groups of islands that make up French Polynesia. The canoe has two hulls, like those that Polynesian people used to cross the Pacific.'],
    remember: 'A Polynesian canoe, with the sun above and the sea below, is on the flag of French Polynesia.',
  },
  pr: {
    text: 'The flag of Puerto Rico has five red and white stripes. On the left is a blue triangle with a white star.',
    stories: [
      ['When the flag was banned', 'Puerto Rico is a Caribbean island that belongs to the United States. In 1948 its government passed a law against supporting independence, and even owning the Puerto Rican flag could lead to prison. The flag became legal in 1952, when it was made the island’s official flag, and the law was cancelled in 1957. The shade of blue still matters to some people: a light blue is often used by supporters of independence, and a dark blue matches the American flag.'],
    ],
    fits: 'The United States took Puerto Rico from Spain after a war in 1898. Puerto Ricans are American citizens, but those who live on the island can’t vote for the American president. People there disagree about whether to become an American state, become independent or stay as they are.',
    adopted: '1895',
    know: ['Puerto Rico and Cuba were both Spanish colonies when this flag was created in 1895. Puerto Ricans who wanted independence worked with Cubans who wanted the same. They used the design of Cuba’s flag and swapped its red and blue.'],
    remember: 'Puerto Rico has red stripes and a blue triangle. Cuba has blue stripes and a red triangle.',
  },
  gu: {
    text: 'The flag of Guam is blue with a thin red border. In the middle is a pointed oval with a picture of a beach, a palm tree and a sailing canoe, and the word GUAM in red.',
    stories: [
      ['War and the red border', 'Guam is an American island in the western Pacific. Helen Paul, who was married to an American navy officer, designed its flag in 1917, without a red border. Japan captured Guam in December 1941, during the Second World War, and occupied it for more than two and a half years. Many of the island’s people were killed, beaten or forced to work. The red border was added in 1948 to stand for the blood that was shed.'],
    ],
    fits: 'Spain ruled Guam for more than 200 years, until the United States took it during a war in 1898. The people of Guam are American citizens, but can’t vote for the president. Guam is the largest of the Mariana Islands. The rest of the group is a separate American territory called the Northern Mariana Islands.',
    adopted: '1948',
    know: ['The picture on the flag has the shape of the stones that the Chamorro, the first people of Guam, threw from slings. The cliff in the background is called Two Lovers Point. In a local legend, a couple who weren’t allowed to marry tied their hair together and jumped from it.'],
    remember: 'The island’s name, GUAM, is written on the flag.',
  },
  vi: {
    text: 'The flag of the US Virgin Islands is white. In the middle is a yellow eagle with a red, white and blue shield on its chest, between a large blue V and I.',
    stories: [
      ['A flag drawn by a cartoonist', 'The United States bought these Caribbean islands from Denmark in 1917. In 1921 the American governor, Admiral Sumner Kittelle, wanted a flag for them. He asked for ideas from Percival Sparks, who drew cartoons, and Sparks sketched a simple version of the American eagle between the letters V and I. Sparks’s wife, Grace, and her sister, Blanche Joseph, sewed the first one.'],
    ],
    fits: 'The Virgin Islands are divided between the United States, which has the western islands, and Britain, which has the eastern ones. The United States paid Denmark 25 million dollars for its part, because it feared that Germany might take the islands during the First World War. People there still drive on the left, although the rest of the United States drives on the right.',
    adopted: '1921',
    know: ['The eagle holds three blue arrows, which stand for the three main islands: Saint Thomas, Saint John and Saint Croix. In its other claw is a green branch.'],
    remember: 'The letters V and I stand for Virgin Islands, and the eagle is a symbol of the United States.',
    wiki: 'Flag of the US Virgin Islands',
  },
  as: {
    text: 'The flag of American Samoa is dark blue, with a white triangle edged in red that points to the left. On the triangle is a brown and white eagle carrying two Samoan objects in its claws.',
    stories: [
      ['How part of Samoa became American', 'The Samoan islands are in the South Pacific. In 1899 the United States and Germany agreed to divide them between themselves. The chiefs of Tutuila, the largest of the eastern islands, signed an agreement that gave it to the United States on 17 April 1900. The American navy wanted its deep harbour, Pago Pago. The flag was first raised exactly 60 years later, on 17 April 1960. Its design was based on one by a local school student, Fareti Sotoa.'],
    ],
    fits: 'American Samoa is the eastern part of the Samoan islands. The western part was ruled by Germany and later by New Zealand, and has been an independent country, Samoa, since 1962. American Samoa is the only place in the United States where people don’t automatically become American citizens when they are born.',
    adopted: '1960',
    know: ['The eagle stands for the United States. The objects in its claws, a war club and a fly whisk, are traditional signs of a Samoan chief’s power and wisdom.'],
    remember: 'An American eagle carries a Samoan chief’s club and whisk: American Samoa.',
  },
  mp: {
    text: 'The flag of the Northern Mariana Islands is blue. In the middle is a white star in front of a grey stone pillar, surrounded by a ring of flowers and leaves.',
    stories: [
      ['The stone pillars of the House of Taga', 'The grey pillar on the flag is a latte stone. The Chamorro, the first people of the Mariana Islands, used rows of these stones to hold up important buildings. The most famous are on Tinian, one of the Northern Mariana Islands, where the pillars stood about 4.5 metres high. They are called the House of Taga, after a chief who is described in legend as a giant.'],
    ],
    fits: 'The Northern Mariana Islands are in the western Pacific, north of Guam. Japan ruled them until American forces captured them in 1944, during the Second World War. The plane that dropped the atomic bomb on Hiroshima took off from Tinian in 1945. In 1975 the people of the islands voted to join the United States as a self-governing territory.',
    adopted: '1976',
    know: ['The ring of flowers is called a mwáár. It is traditionally made by the Carolinians, the second of the islands’ two main peoples. The pillar represents the Chamorro, and the blue is the Pacific Ocean.'],
    remember: 'Look for the grey stone pillar behind a white star, inside a ring of flowers.',
    wiki: 'Flag of the Northern Mariana Islands',
  },
  aw: {
    text: 'The flag of Aruba is light blue. It has a red star with four points and a white edge in the top corner, and two thin yellow stripes across the lower half.',
    stories: [
      ['Betico Croes, who led Aruba’s campaign to govern itself', 'Aruba is a Caribbean island in the Kingdom of the Netherlands. It used to be governed as part of a group of Dutch islands called the Netherlands Antilles. Many Arubans felt that Curaçao, the largest island in the group, had too much power over them. A local politician, Gilberto “Betico” Croes, led the campaign for Aruba to leave the group and have its own government. He succeeded, and the change took effect on 1 January 1986. The night before, Croes was in a car crash that left him in a coma. He died that November without waking up. His birthday, 25 January, is now a public holiday in Aruba called Betico Croes Day.'],
    ],
    fits: 'Aruba is about 18 miles from the coast of Venezuela, in South America. It has its own government and parliament, but it is still part of the Kingdom of the Netherlands, and its people are Dutch citizens. Curaçao and Sint Maarten have had the same arrangement since 2010. Aruba’s flag is older than its own government: it was adopted on 18 March 1976, while Betico Croes was still campaigning. That date is also a public holiday.',
    adopted: '1976',
    know: ['The four points of the red star stand for north, south, east and west, because Aruba’s people came from all over the world. The blue is the sea, and the white edge of the star stands for the beaches and for peace. The yellow stripes stand for the industries that have supported the island, including gold, aloe and tourism.'],
    remember: 'Aruba’s star is red and has only four points, like a compass.',
    like: { cw: 'two white stars with five points, and one yellow stripe' },
  },
  cw: {
    text: 'The flag of Curaçao is dark blue. It has two white stars, one larger than the other, in the top corner, and a yellow stripe across the lower half.',
    stories: [
      ['Tula’s fight against slavery', 'Curaçao is a Caribbean island that was a Dutch colony and a centre of the slave trade. On 17 August 1795 an enslaved man called Tula led about 50 people in refusing to work. He knew that enslaved people in Haiti had won their freedom from France, and argued that those on Curaçao should be free too. Many more joined him, but after about a month the Dutch defeated them and executed Tula. Slavery on the island did not end until 1863. The Dutch government officially recognised Tula as a hero in 2023.'],
    ],
    fits: 'Curaçao is about 40 miles from the coast of Venezuela, in South America. Since 2010 it has had its own government within the Kingdom of the Netherlands, as Aruba and Sint Maarten do. In 2025 its football team qualified for the 2026 World Cup, and Curaçao became the smallest country ever to do so.',
    adopted: '1984',
    know: ['The larger star stands for Curaçao and the smaller one for Klein Curaçao, a tiny island nearby where nobody lives. Each star’s five points represent the five continents that the island’s people came from. The yellow stripe is the sun, between the blue of the sky and the blue of the sea.'],
    remember: 'There is a big star for the big island and a small star for the small one.',
    like: { aw: 'one red star with four points, and two yellow stripes' },
  },
  sx: {
    text: 'The flag of Sint Maarten has a red stripe above a blue one, with a white triangle on the left. On the triangle is a coat of arms with a pelican on top.',
    stories: [
      ['One island, two countries', 'Sint Maarten is the southern part of a small Caribbean island that the Dutch and the French share. They agreed to divide it in 1648. A popular legend says that a Frenchman and a Dutchman settled the border by walking around the coast in opposite directions from the same place, until they met. The French part is larger, and the story says that this was because the Frenchman walked faster.'],
    ],
    fits: 'Sint Maarten has had its own government within the Kingdom of the Netherlands since 2010. The northern part of the island, called Saint-Martin, belongs to France. People can cross between the two parts freely. Sint Maarten is also known for its airport, where planes fly very low over a beach just before they land.',
    adopted: '1985',
    know: ['The shield shows the old courthouse in the capital, Philipsburg, a yellow flower, and a monument to the friendship between the Dutch and French parts of the island. A local woman, Roselle Richardson, designed the flag.'],
    remember: 'Sint Maarten’s red, white and blue are the colours of the Dutch flag. The white is a triangle with a pelican above the shield.',
  },
  gl: {
    text: 'The flag of Greenland has a white stripe above a red one. Left of the middle is a circle with the same colours the other way round: red on top and white below.',
    stories: [
      ['A close vote for the flag', 'Greenland belongs to the Kingdom of Denmark and used only the Danish flag until 1985. A committee choosing a new flag had to decide between two designs. One was a green and white cross, similar in shape to the flags of Denmark, Sweden and Norway. The other was the red and white circle drawn by Thue Christiansen, a Greenlandic politician and teacher. His design won by 14 votes to 11 and was first raised on 21 June 1985.'],
    ],
    fits: 'Greenland is the largest island in the world, but only about 57,000 people live there. Most of it is covered by thick ice, so the towns are around the coast. It has its own government for most matters, while Denmark handles defence and foreign affairs. Greenland is the only Nordic country or territory whose national flag does not have a cross.',
    adopted: '1985',
    know: ['The white stripe stands for Greenland’s ice, and the red stripe for the ocean. The circle represents the sun, half of it below the horizon, with the white half also standing for icebergs. In Greenlandic the flag is called Erfalasorput, which means “our flag”.'],
    remember: 'Think of a red sun setting over the ice.',
  },
  fo: {
    text: 'The flag of the Faroe Islands is white, with a red cross that has a blue edge. The upright part of the cross is left of the middle.',
    stories: [
      ['Designed by students, approved in wartime', 'The Faroe Islands belong to the Kingdom of Denmark. In 1919 Faroese students in the Danish capital, Copenhagen, designed this flag, and one of them, Jens Oliver Lisberg, took it home to his village, Fámjin. Denmark did not officially accept it. In 1940, during the Second World War, Germany occupied Denmark, and British troops took over the Faroes. Britain needed to tell Faroese ships from Danish ones, so on 25 April 1940 it allowed them to use the Faroese flag.'],
    ],
    fits: 'The Faroes are 18 islands in the North Atlantic, between Scotland and Iceland. They have had their own government since 1948, although they are still part of the Kingdom of Denmark. Denmark, Norway, Sweden, Finland and Iceland all have flags with the same kind of off-centre cross, which is called a Nordic cross.',
    adopted: '1940',
    know: ['25 April, the date when Britain recognised the flag in 1940, is celebrated in the Faroes as Flag Day. The first flag, from 1919, is still kept in the church at Fámjin.'],
    remember: 'Norway and Iceland use the same red, white and blue on their crosses, but only the Faroe Islands have a white background.',
    wiki: 'Flag of the Faroe Islands',
  },
  ck: {
    text: 'The flag of the Cook Islands is blue, with the Union Jack in the top corner. On the right is a ring of 15 white stars.',
    stories: [
      ['The green flag that was replaced', 'The Cook Islands, in the South Pacific, first chose a flag of their own in a contest in 1973. It was green, with 15 gold stars in a ring. The prime minister at the time was Albert Henry. He lost power in 1978, after it was found that public money had been used to fly in supporters from New Zealand to vote for him. The new government replaced the green flag with today’s blue one in 1979.'],
    ],
    fits: 'The Cook Islands govern themselves but have a close partnership with New Zealand, which helps with matters such as defence. Cook Islanders are citizens of New Zealand, and many more of them live there than in the Cook Islands. The islands are named after the British explorer James Cook, who visited some of them in the 1770s.',
    adopted: '1979',
    know: ['The 15 stars stand for the 15 islands. They are in a ring and all the same size to show that the islands are united and equal. The Union Jack marks the historic link with Britain.'],
    remember: 'There are 15 islands and 15 stars in a ring.',
    wiki: 'Flag of the Cook Islands',
  },
  nu: {
    text: 'The flag of Niue is bright yellow, with the Union Jack in the top corner. There are five yellow stars on the Union Jack: four small ones, and a larger one on a blue circle in the middle.',
    stories: [
      ['The leader’s wife who designed the flag', 'Niue is a small island in the South Pacific. New Zealand governed it until 1974, when it began to govern itself in partnership with New Zealand. Its first leader was Robert Rex, and his wife, Patricia, designed the flag. It was adopted on 15 October 1975. She chose yellow to stand for Niue’s sunshine and for the warm feelings between the people of Niue and New Zealand.'],
    ],
    fits: 'Niue is a single island of coral rock with fewer than 2,000 people. They are citizens of New Zealand, where many more people from Niue now live. The Cook Islands have the same kind of partnership with New Zealand. In 2003 Niue became known for offering free wireless internet across the whole island.',
    adopted: '1975',
    know: ['The larger star on the blue circle stands for Niue, surrounded by the sea. The four small stars stand for the Southern Cross, a group of stars that is also on New Zealand’s flag.'],
    remember: 'No other territory has a yellow flag with the Union Jack.',
  },
  tk: {
    text: 'The flag of Tokelau is blue. A yellow canoe with a curved sail is heading towards four white stars on the left.',
    stories: [
      ['Two votes on governing itself', 'Tokelau is a group of three small coral islands in the South Pacific, governed by New Zealand. In 2006 and 2007 its people voted on whether Tokelau should govern itself in partnership with New Zealand. The change needed two thirds of the votes. Most people voted yes both times, but the second vote fell short by just 16. Tokelau remained a New Zealand territory, and adopted its own flag in 2009.'],
    ],
    fits: 'About 1,500 people live in Tokelau. It has no airport, and the boat from Samoa, the nearest country, takes about a day. The land is only a few metres above the sea, so rising sea levels are a serious threat. In 2012 Tokelau became one of the first places in the world to get nearly all of its electricity from solar power.',
    adopted: '2009',
    know: ['The four stars are the Southern Cross, which sailors in the Pacific used to find their way. The canoe sailing towards them represents Tokelau’s search for the best way to govern itself.'],
    remember: 'Look for a yellow canoe sailing towards the stars.',
  },
  nf: {
    text: 'The flag of Norfolk Island has a green stripe on each side and a white one in the middle, with a tall green pine tree on the white stripe.',
    stories: [
      ['From prison island to new home', 'Norfolk Island, in the South Pacific, was used by Britain as a prison for convicts sent from Australia. The second prison there, which opened in 1825, was known for its extreme cruelty. It closed in 1855. The next year Britain gave the empty island a new purpose. Pitcairn, another Pacific island, had become too crowded for the nearly 200 people living there, so all of them moved to Norfolk Island. Most were descended from sailors who had taken over a navy ship, HMS Bounty, in 1789.'],
    ],
    fits: 'Norfolk Island is an Australian territory about 900 miles east of the Australian mainland. Around 2,000 people live there, and many are descended from the Pitcairn settlers. Some still speak Norfuk, a mixture of English and Tahitian. Norfolk had its own parliament from 1979 until Australia abolished it in 2015, a decision that many islanders opposed.',
    adopted: '1979',
    know: ['The tree is the Norfolk Island pine, which grew naturally only on Norfolk and the small islands beside it. The explorer James Cook saw the tall, straight trees in 1774 and hoped that they would make good masts for ships, but the wood was not strong enough.'],
    remember: 'The Norfolk pine is on the flag of Norfolk Island.',
  },
  cx: {
    text: 'The flag of Christmas Island is split diagonally into green and blue. A golden bird with a long tail is at the top right, five white stars are at the bottom left, and a map of the island is on a gold circle in the middle.',
    stories: [
      ['Millions of crabs on the move', 'Christmas Island, in the Indian Ocean, is famous for its red crabs. There are tens of millions of them, and they live in the forest for most of the year. When the rainy season starts, usually in October or November, they all walk to the sea to breed. Roads are closed to protect them, and special bridges and tunnels have been built so that they can cross safely.'],
    ],
    fits: 'Christmas Island is an Australian territory, although it is much closer to Indonesia than to the Australian mainland. An English captain, William Mynors, named it when he sailed past on Christmas Day in 1643. Britain later brought workers from China and Malaya to mine phosphate, which is used to make fertiliser. Many of today’s islanders are descended from them.',
    adopted: '2002',
    know: ['The bird is the golden bosun, a type of tropicbird that nests on the island. Green stands for the forest and blue for the sea. The stars are the Southern Cross, which is also on Australia’s flag. Tony Couch won a contest in 1986 with this design, but it was not declared official until 2002.'],
    remember: 'Look for the golden bird, and for the map of the island in the middle.',
  },
  cc: {
    text: 'The flag of the Cocos (Keeling) Islands is green. It has a palm tree on a gold circle at the top left, a gold crescent in the middle and five gold stars on the right.',
    stories: [
      ['The family that ruled the islands', 'The Cocos Islands are a group of coral islands in the Indian Ocean. A Scottish sea captain, John Clunies-Ross, settled there in 1827, and his family controlled the islands for about 150 years. They brought in Malay workers to harvest coconuts and paid them in tokens that could be spent only in the family’s own shop. Australia bought most of the land from the family in 1978. In 1984 the islanders voted to become fully part of Australia.'],
    ],
    fits: 'The Cocos Islands are an Australian territory about halfway between Australia and Sri Lanka. There are 27 islands, but people live on only two of them, about 600 in all. Most are Cocos Malays, descended from the workers who were brought there in the 1800s. The scientist Charles Darwin visited in 1836 and used what he saw to support his explanation of how coral islands form.',
    adopted: '2004',
    know: ['The crescent stands for Islam, the religion of the Cocos Malays. The stars are the Southern Cross, from Australia’s flag, and green and gold are Australia’s national colours. A teenager, Mohammed Minkom, designed the flag in 2003.'],
    remember: 'The palm tree is a coconut palm, for the Cocos Islands.',
    wiki: 'Flag of the Cocos (Keeling) Islands',
  },
  hk: {
    text: 'The flag of Hong Kong is red, with a white flower in the middle. The flower has five petals, and each petal has a small red star.',
    stories: [
      ['The night Britain handed over Hong Kong', 'Britain ruled Hong Kong, on the south coast of China, for more than 150 years. Britain and China agreed that it would return to China in 1997. At midnight on 30 June 1997 the British flag was lowered in a ceremony, and the flags of China and Hong Kong were raised. Prince Charles was there with the last British governor, Chris Patten, and both left by ship that night. An architect from Hong Kong, Tao Ho, had designed the new flag.'],
    ],
    fits: 'When China took over, it promised that Hong Kong could keep its own laws, money and freedoms for 50 years. Many people believe that China has broken that promise. Huge protests filled the streets in 2019, and China brought in a strict security law in 2020. Macau, a nearby city that Portugal used to rule, has a similar arrangement with China.',
    adopted: '1997',
    know: ['The flower is the Hong Kong orchid tree, or bauhinia, which was first found in Hong Kong. The red background and the five stars match those on China’s national flag.'],
    remember: 'A white Hong Kong flower on the red of China’s flag.',
    like: { mo: 'a white lotus on green, with a bridge below it' },
  },
  mo: {
    text: 'The flag of Macau is green. In the middle is a white lotus flower above a bridge and water, with five gold stars in a curve over it.',
    stories: [
      ['Portugal’s 442 years in Macau', 'Macau is a small city on the south coast of China. Portuguese traders settled there in 1557, and Portugal went on to run it for centuries. It was the last European colony in Asia. At midnight on 19 December 1999 Portugal handed Macau back to China, and this flag was officially raised for the first time.'],
    ],
    fits: 'Like Hong Kong, which Britain returned to China in 1997, Macau was promised that it could keep its own laws and money for 50 years. Macau’s arrangement lasts until 2049. It is the only place in China where casinos are legal, and it usually earns far more from gambling than Las Vegas does.',
    adopted: '1999',
    know: ['The lotus is Macau’s official flower. Its three petals stand for the three parts of the territory: the peninsula and the islands of Taipa and Coloane. The bridge is the Governor Nobre de Carvalho Bridge, which links the peninsula to Taipa. The five stars come from China’s flag.'],
    remember: 'Macau’s flag is green with a lotus. Hong Kong’s is red with a different white flower.',
    like: { hk: 'a white flower with five petals on red, and no bridge' },
  },
};
