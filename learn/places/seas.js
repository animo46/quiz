// What to say about each ocean and sea in the World Geography quizzes (quizzes/map/topics/seas.js), by its code.
//
//   text      a short summary, in our own words
//   area      in square kilometres
//   deepest   its deepest point
//   shores    the lands round it
//   stories   [title, text], each about the place itself: name people and places afresh, and say who they are
//   fits      where it is among its neighbours, and what it has meant to the people round it
//   know      a fact or two that the stories leave out (optional)
//   remember  a way to remember it, if there’s a good one
//
// After a change: npm run check-learn

export const SEAS = {
  pacific: {
    text: 'The Pacific Ocean is the largest and deepest ocean. It lies between Asia and Australia on one side and the Americas on the other. It covers about a third of the Earth’s surface, more than all the land put together.',
    stories: [
      ['How people settled the Pacific islands', 'The islands of the Pacific were settled by people whose ancestors came from South-east Asia. They travelled in large canoes with two hulls and had reached nearly every island by about 1250. They had no compass or maps. They found their way by the stars, the clouds, the waves and the flight of birds. Many people doubted that this was possible. In 1976 a sailor called Mau Piailug, from the island of Satawal, guided a traditional canoe about 2,500 miles from Hawaii to Tahiti using only these methods.'],
      ['The deepest place in the sea', 'The deepest known point in any ocean is the Challenger Deep, in the Mariana Trench, a long, deep valley in the floor of the western Pacific. It is almost seven miles down. On 23 January 1960 Jacques Piccard, a Swiss engineer, and Don Walsh, an American naval officer, became the first people to reach it. They went down in the Trieste, a diving vessel with a small steel cabin. The journey down took nearly five hours, and they stayed for 20 minutes. The film director James Cameron went there alone in 2012.'],
    ],
    fits: 'The first Europeans to cross the Pacific were the crew of Ferdinand Magellan, a Portuguese explorer who sailed for Spain. The crossing took more than three months, in 1520 and 1521, and many of them died of hunger and disease. In the Second World War Japan and the United States fought over its islands from 1941 to 1945. Every few years the water in the eastern Pacific becomes warmer than usual. This is called El Niño, and it changes the weather all over the world. The next largest ocean, the Atlantic, is about half the size.',
    area: 165250000, deepest: '10,935 metres, in the Mariana Trench', shores: 'Asia, Oceania and the Americas',
    know: ['Magellan gave the ocean its name, which means “peaceful”, because the weather was calm when he sailed into it.', 'Most of the world’s earthquakes and active volcanoes are around its edge, in a zone called the Ring of Fire.'],
  },
  atlantic: {
    text: 'The Atlantic Ocean is the second-largest ocean. It lies between the Americas on the west and Europe and Africa on the east. It is getting wider by two or three centimetres a year, because the pieces of the Earth’s crust on each side are slowly moving apart.',
    stories: [
      ['Who crossed the Atlantic', 'Vikings from Greenland reached North America in about 1000, but they did not stay. Christopher Columbus, an Italian who sailed for Spain, crossed to the Caribbean in 1492, and many Europeans followed him. Between the 1500s and the 1800s more than 12 million Africans were taken across by force to be sold as slaves, and nearly two million of them died on the way. In the 1800s and early 1900s tens of millions of Europeans crossed by choice to start new lives in America.'],
      ['The first message under the ocean', 'Before 1858 a message between Britain and America had to go by ship, which took about ten days. In August that year a cable for telegraph messages was laid along the bottom of the Atlantic, and Queen Victoria used it to send a greeting to the president of the United States. The message took 16 hours to get through, and the cable stopped working after three weeks. A better one was laid in 1866. Today nearly all international internet traffic still goes through cables on the sea bed.'],
    ],
    fits: 'The Atlantic began to open about 180 million years ago, when one huge continent split up. That is why the coasts of South America and Africa look as if they would fit together. A warm current called the Gulf Stream crosses it from the Gulf of Mexico, and helps to keep western Europe mild. In both world wars German submarines tried to defeat Britain by sinking the ships that brought its food and supplies across the Atlantic. The Caribbean Sea, the Mediterranean, the North Sea and the Baltic are all connected to it.',
    area: 85133000, deepest: '8,376 metres, in the Puerto Rico Trench', shores: 'The Americas, Europe and Africa',
    know: ['The Titanic sank in the North Atlantic on 15 April 1912, after hitting an iceberg on its first voyage. About 1,500 people died.'],
  },
  indian: {
    text: 'The Indian Ocean is the third-largest ocean and the warmest. It lies between Africa, Asia and Australia, and is named after India, which reaches out into the middle of its northern side.',
    stories: [
      ['China’s treasure fleets', 'Between 1405 and 1433 the emperor of China sent Admiral Zheng He on seven long voyages across the Indian Ocean. He is said to have had up to 300 ships and 27,000 men, far more than any European fleet of the time. They visited India, Arabia and the east coast of Africa to trade and to show China’s power, and they brought back gifts, including a giraffe. Later rulers thought that the voyages cost too much, and stopped them. In 1498 the first European ships to sail there round Africa arrived, led by Vasco da Gama of Portugal.'],
      ['The fish that was thought to be extinct', 'The coelacanth is a large blue fish with thick fins that move like legs. Scientists knew it only from fossils, and thought that it had died out with the dinosaurs, 66 million years ago. On 22 December 1938 Marjorie Courtenay-Latimer, who ran a small museum in South Africa, noticed a strange fish in a fisherman’s catch. It was a coelacanth. It took 14 years to find a second one, near the Comoro Islands. It is one of the most famous discoveries in the history of zoology.'],
    ],
    fits: 'The Indian Ocean has land to the north, the east and the west, but it is open to the south as far as Antarctica. The winds over its northern part, called the monsoon, blow one way in summer and the other way in winter. Sailors used them to trade between Africa, Arabia and India more than 2,000 years ago. They spread Islam and Hinduism, and carried spices, cloth and gold. Today much of Asia’s oil crosses it by ship. Its two largest northern parts are the Arabian Sea, to the west of India, and the Bay of Bengal, to the east.',
    area: 70560000, deepest: '7,290 metres, in the Sunda Trench', shores: 'Africa, Asia and Australia',
    know: ['On 26 December 2004 an earthquake near Indonesia caused huge waves, called a tsunami, that crossed the ocean and killed about 230,000 people in 14 countries.'],
  },
  arctic: {
    text: 'The Arctic Ocean is the smallest and shallowest ocean. It surrounds the North Pole. Much of it is covered by floating ice, which is shrinking as the world gets warmer.',
    stories: [
      ['The ship that was frozen in on purpose', 'Fridtjof Nansen, a Norwegian scientist, believed that the ice of the Arctic Ocean drifts slowly across it. To prove it, in 1893 he let his ship, the Fram, freeze into the ice north of Siberia. The ship was specially built with a rounded hull, so that the ice would push it up instead of crushing it. Almost three years later it came out into open water on the other side, near Svalbard, and he was proved right. Nansen later won the Nobel Peace Prize for his work helping refugees.'],
      ['The lost expedition of John Franklin', 'For centuries European sailors looked for the North-West Passage, a sea route from the Atlantic to the Pacific round the north of Canada. In 1845 the British Royal Navy sent Sir John Franklin to find it, with two ships, the Erebus and the Terror, and 128 men. The ships were trapped in the ice and every man died. Inuit, the people who live in the Arctic, told searchers where they had seen the starving sailors. The two wrecks were found in 2014 and 2016, in the area the Inuit had described.'],
    ],
    fits: 'The Arctic is an ocean surrounded by land, while the Antarctic, at the other end of the world, is land surrounded by ocean. Russia has the longest coast on it. Canada, Alaska, Greenland and Norway also lie round it. As the ice melts, ships can use the route along the north of Russia for more of the year, and countries are arguing about who owns the oil and gas under the sea bed. Polar bears live on the sea ice, where they hunt seals.',
    area: 14060000, deepest: '5,550 metres, in the Molloy Deep', shores: 'Russia, Norway, Greenland, Canada and Alaska',
    know: ['In 1958 the American submarine Nautilus was the first vessel to reach the North Pole, by travelling under the ice.'],
    remember: '“Arctic” comes from the Greek word for a bear, after the group of stars called the Great Bear. There are bears in the Arctic, and none in the Antarctic.',
  },
  southern: {
    text: 'The Southern Ocean surrounds Antarctica, the frozen continent at the South Pole. It is usually said to be all the sea south of the line of 60 degrees south.',
    stories: [
      ['Shackleton’s rescue', 'In 1915 Ernest Shackleton, a British explorer, was on his way to cross Antarctica when his ship, the Endurance, was trapped and crushed by ice. His 28 men camped on the floating ice for months, then rowed to Elephant Island, where nobody lived. Shackleton and five others sailed 800 miles across the stormiest sea in the world in an open boat to get help on the island of South Georgia. All the men who had been left behind were rescued. The wreck of the Endurance was found in 2022, 3,000 metres down.'],
      ['Krill, whales and whaling', 'Krill are small pink animals like shrimps, about six centimetres long. There are hundreds of trillions of them in the Southern Ocean, and most of the larger animals there live on them, including penguins, seals and whales. A blue whale, the largest animal that has ever lived, can eat about four tonnes a day. In the 1900s hunters killed around two million whales in these waters, mainly for their oil, and blue whales almost disappeared. Most whaling was banned in 1986, and the numbers are slowly rising.'],
    ],
    fits: 'No land interrupts the Southern Ocean, so the wind and the water move all the way round the Earth from west to east. This current keeps warmer water away from Antarctica, and helps to keep the continent frozen. The British explorer James Cook sailed round Antarctica in the 1770s, but ice stopped him before he could see any land. The Atlantic, Pacific and Indian Oceans all join the Southern Ocean, and geographers have long argued over whether it should count as a separate ocean.',
    area: 21960000, deepest: '7,432 metres, in the South Sandwich Trench', shores: 'Antarctica',
    know: ['Sailors call the windy zones here the roaring forties, the furious fifties and the screaming sixties, after their lines of latitude.'],
  },
  mediterranean: {
    text: 'The Mediterranean Sea lies between Europe, Africa and Asia, and is almost completely surrounded by land. Its only natural opening to the ocean is the Strait of Gibraltar, between Spain and Morocco, which is only about 9 miles wide.',
    stories: [
      ['The civilisations round the sea', 'Some of the most important civilisations in history grew up round the Mediterranean. The Minoans, on the island of Crete, had palaces and trading ships more than 3,500 years ago. In about 1600 BC the volcano on the nearby island of Thera, now called Santorini, exploded in one of the largest eruptions known. Ancient Egypt, the Greek cities and the Phoenicians, who were traders from what is now Lebanon, all depended on the sea. The Roman Empire is the only state that has ever ruled the whole of its coast.'],
      ['The refugees who cross it', 'Since about 2014 hundreds of thousands of people have tried to cross the Mediterranean to Europe in small, overcrowded boats. Many were escaping war in Syria, or poverty and violence in Africa. More than 30,000 have died or gone missing on the way. In September 2015 a photograph of Alan Kurdi, a two-year-old Syrian boy who had drowned, was seen all over the world. European countries still disagree about how to share out the people who arrive and how to stop the crossings.'],
    ],
    fits: 'More than 20 countries have a coast on the Mediterranean. Very little water flows in from the ocean at Gibraltar, so the tides are small and the water is saltier than the Atlantic. For centuries it was Europe’s main trade route. It mattered less after the Portuguese found the way round Africa to India in 1498, and more again after 1869, when the Suez Canal in Egypt joined it to the Red Sea. In the north-east it is linked to the Black Sea by the narrow straits at Istanbul.',
    area: 2500000, deepest: '5,109 metres, in the Calypso Deep', shores: 'Europe, Africa and Asia',
    know: ['About six million years ago the sea was cut off from the ocean and almost completely dried up. The Atlantic later broke through at Gibraltar and filled it again.', 'The Romans called it Mare Nostrum, which means “our sea”.'],
    remember: 'The name means “in the middle of the land” in Latin.',
  },
  black: {
    text: 'The Black Sea is a large, deep inland sea between Europe and Asia. Türkiye is on its southern side and Ukraine on its northern side. Its only way out is by a narrow strait through the city of Istanbul, which leads to the Mediterranean.',
    stories: [
      ['Jason and the Golden Fleece', 'In Greek myth a prince called Jason sailed across the Black Sea with a crew of heroes, the Argonauts, to fetch the golden wool of a magic ram. It was kept in Colchis, a real kingdom in what is now Georgia. The story may have a true origin, because people in that area used to lay sheepskins in the rivers to catch tiny grains of gold. Greeks really did sail here. In 2018 scientists found a Greek trading ship of about 400 BC on the sea bed, two kilometres down, with its mast still standing.'],
      ['The mutiny on the Potemkin', 'A mutiny is when sailors or soldiers refuse to obey their officers. In June 1905 the crew of the Russian battleship Potemkin were given rotten meat to eat. When they complained, one of them was shot. They then killed several of the officers, took over the ship and sailed it to the port of Odesa, in what is now Ukraine. The event was seen as a sign that Russia’s emperor was losing control. In 1925 the director Sergei Eisenstein made a silent film about it, Battleship Potemkin, which is one of the most famous films ever made.'],
    ],
    fits: 'The countries round the Black Sea are Türkiye, Bulgaria, Romania, Ukraine, Russia and Georgia. Great rivers such as the Danube and the Dnieper flow into it. The country that controls the strait at Istanbul can stop ships from entering or leaving, and wars have been fought over it. Since Russia’s full invasion of Ukraine in 2022 the sea has been a battle zone. Ukraine sank the Moskva, the main ship of Russia’s fleet here, in April that year, and both sides have attacked each other’s ports and ships.',
    area: 436400, deepest: '2,212 metres', shores: 'Bulgaria, Romania, Ukraine, Russia, Georgia and Türkiye',
    know: ['There is no oxygen in the water below about 200 metres, so wood does not rot there and very old shipwrecks survive.'],
  },
  red: {
    text: 'The Red Sea is a long, narrow sea between Africa and Arabia. It is one of the warmest and saltiest seas in the world. At its northern end the Suez Canal joins it to the Mediterranean.',
    stories: [
      ['The Red Sea in the Bible', 'In the Bible the people of Israel are slaves in Egypt, and Moses leads them out. The king of Egypt sends his army after them. When they reach the sea, God parts the water so that they can walk across on dry land. Then the water comes back and drowns the Egyptian army. Jewish people remember the escape every year at the festival of Passover. The Hebrew name in the story may really mean “Sea of Reeds”, so some scholars think that it describes a lake or marsh further north.'],
    ],
    fits: 'The Red Sea is a crack that opened as Arabia slowly moved away from Africa, and it is still getting wider. Since the Suez Canal opened in 1869 it has been part of the shortest sea route between Europe and Asia. At its southern end ships pass through a narrow strait beside Yemen. From November 2023 the Houthis, an armed group that controls much of Yemen, attacked ships there, saying that it was in support of the Palestinians in Gaza. Many ships have gone the long way round Africa since then, and in 2026 traffic was still less than half of what it had been.',
    area: 438000, deepest: '2,730 metres', shores: 'Egypt, Sudan, Eritrea, Saudi Arabia and Yemen',
    know: ['Its coral reefs are popular with divers, and they cope with hot water better than most other reefs.', 'It may be named after a tiny plant-like organism that sometimes turns the water reddish brown.'],
  },
  'persian-gulf': {
    text: 'The Persian Gulf is a shallow sea between Iran and Arabia. Ships can leave it only by the Strait of Hormuz, a narrow channel about 21 miles wide. A large part of the world’s oil comes from the countries round it.',
    stories: [
      ['The pearl divers', 'Before oil was found, the main business of places such as Bahrain, Kuwait and Dubai was pearls. Every summer thousands of men went out in boats to dive for the oysters that contain them. A diver wore a clip on his nose, sank to the bottom with a stone tied to his foot, and was pulled up by a rope. He might dive 50 times a day. In the 1920s and 1930s pearls grown on farms in Japan became much cheaper, and the trade collapsed. Oil was discovered in the area at about the same time.'],
    ],
    fits: 'Around 20,000 years ago, when the sea was lower, the Persian Gulf was a dry valley. The world’s first cities, in what is now Iraq, traded along it with India more than 4,000 years ago. Until 2026 about a quarter of all the oil that is moved by sea passed through the Strait of Hormuz. In February 2026 the United States and Israel attacked Iran, and Iran blocked the strait. Oil prices rose sharply all over the world. By October most of the traffic had returned.',
    area: 251000, deepest: '90 metres', shores: 'Iran, Iraq, Kuwait, Saudi Arabia, Bahrain, Qatar, the United Arab Emirates and Oman',
    know: ['Many Arab countries call it the Arabian Gulf.', 'During the Gulf War of 1991 Iraqi forces in Kuwait let huge amounts of oil run into it. It was one of the largest oil spills in history.'],
  },
  arabian: {
    text: 'The Arabian Sea is the north-western part of the Indian Ocean. It lies between India on the east and Arabia and the Horn of Africa on the west.',
    stories: [
      ['Sindbad the Sailor', 'Sindbad is the hero of stories in The Thousand and One Nights, a famous collection of tales from the Middle East. He is a merchant from Baghdad who goes on seven voyages, and is shipwrecked on nearly all of them. He lands on an island that turns out to be a giant whale, and an enormous bird carries him to a valley full of diamonds. The stories were based partly on the tales of real sailors who traded across the Arabian Sea. In 1980 an explorer, Tim Severin, sailed a copy of an old Arab ship from Oman to China.'],
    ],
    fits: 'The winds over the Arabian Sea, called the monsoon, blow towards India in summer and away from it in winter. Traders have used them for more than 2,000 years. Roman merchants crossed the sea to buy Indian pepper, and paid for it with gold. The Persian Gulf and the Red Sea both open into it, so it is one of the world’s busiest routes for oil. Between about 2008 and 2012 pirates from Somalia captured dozens of ships, until navies from many countries began to patrol here. Mumbai and Karachi are its largest ports.',
    area: 3862000, deepest: '5,395 metres', shores: 'India, Pakistan, Iran, Oman, Yemen and Somalia',
    remember: 'It is on the west side of India. The Bay of Bengal is on the east side.',
  },
  bengal: {
    text: 'The Bay of Bengal is the largest bay in the world. It is the north-eastern part of the Indian Ocean, between India on the west and Myanmar on the east, with Bangladesh at its northern end.',
    stories: [
      ['The deadliest storm in history', 'A cyclone is a very powerful tropical storm, the same thing as a hurricane. On the night of 12 November 1970 one of them pushed a wall of sea water over the low coast at the top of the Bay of Bengal. At least 300,000 people died, more than in any other storm on record. The area was then the eastern part of Pakistan, and people there were furious at how little help the government sent. The next year it broke away and became Bangladesh. The country now has storm shelters and a good warning system, and far fewer people die.'],
    ],
    fits: 'Several of Asia’s greatest rivers flow into the bay, including the Ganges and the Brahmaputra, which meet in Bangladesh. The mud that they carry has built the largest river delta in the world, and it lies many miles thick on the sea bed. Traders and monks crossed the bay to carry the Hindu and Buddhist religions from India to South-east Asia. In the middle are the Andaman Islands, which belong to India. On one of them, North Sentinel, live a people who refuse all contact with the outside world.',
    area: 2600000, deepest: '4,694 metres', shores: 'India, Bangladesh, Myanmar and Sri Lanka',
    remember: 'It is on the east side of India. The Arabian Sea is on the west side.',
  },
  'south-china': {
    text: 'The South China Sea lies between southern China, Vietnam, the Philippines and Borneo. It is one of the busiest seas in the world, and about a third of all the goods that travel by sea pass through it.',
    stories: [
      ['The most powerful pirate in history', 'In the early 1800s a Chinese woman called Zheng Yi Sao commanded one of the largest pirate fleets there has ever been. She took charge in 1807, after her husband, a pirate leader, died. She had hundreds of ships and tens of thousands of men, and the fleet had strict rules: anyone who disobeyed an order could be beheaded. The Chinese navy could not defeat her, even with help from Portuguese and British ships. In 1810 she agreed to give up piracy if she was pardoned. She lived peacefully until 1844.'],
    ],
    fits: 'China says that nearly all of this sea belongs to it, and marks the area on its maps with a line of dashes. Vietnam, the Philippines, Malaysia, Brunei and Taiwan claim parts of it as well. In 2016 an international court decided that China’s claim had no basis in law, but China rejected the ruling. China has built artificial islands on coral reefs there, with military bases and runways, and its ships often confront those of the Philippines. The sea is also very important for fishing, and there is oil and gas below it.',
    area: 3500000, deepest: '5,559 metres', shores: 'China, Taiwan, Vietnam, Malaysia, Brunei and the Philippines',
  },
  philippine: {
    text: 'The Philippine Sea is the part of the Pacific Ocean east of the Philippines. It is often listed as the largest sea in the world. Some of the deepest places on Earth are at its edges, including the Mariana Trench and the Philippine Trench.',
    stories: [
      ['The Battle of the Philippine Sea', 'During the Second World War this was the largest battle ever fought between aircraft carriers, which are warships that planes take off from. On 19 and 20 June 1944 Japan attacked an American fleet that was protecting landings on the Mariana Islands. By then most of Japan’s experienced pilots had been killed, and the new ones had had little training. Japan lost about 600 aircraft and three aircraft carriers, while American losses were much smaller. After that Japan’s navy could no longer fight effectively from the air.'],
    ],
    fits: 'The sea stretches from the Philippines in the west to the Mariana Islands in the east, and from Japan in the north to Palau in the south. Along both sides the floor of the ocean is slowly being pushed down into the Earth, and this is what makes the deep trenches. Many of the typhoons that hit the Philippines, Taiwan, China and Japan each year begin over its warm water. Freshwater eels from the rivers of Japan and China swim here to breed, and scientists did not find out where until 1991.',
    area: 5695000, deepest: '10,540 metres, in the Philippine Trench', shores: 'Philippines, Taiwan, Japan, Palau and the Northern Marianas',
    remember: 'It is on the eastern, ocean side of the Philippines. The South China Sea is on the western side.',
  },
  japan: {
    text: 'The Sea of Japan lies between Japan, Korea and Russia. It is almost completely surrounded by land, and only narrow straits connect it to other seas, so it has hardly any tide.',
    stories: [
      ['The storms that saved Japan', 'In the 1200s the Mongols ruled the largest land empire in history. Their leader, Kublai Khan, who was also emperor of China, tried twice to conquer Japan by sea, in 1274 and 1281. Both times a violent storm wrecked a large part of his fleet off south-west Japan, near the southern end of this sea. The Japanese believed that the gods had sent the wind to protect them, and called it “kamikaze”, which means “divine wind”. In the Second World War the same word was used for Japanese pilots who deliberately crashed their planes into enemy ships.'],
    ],
    fits: 'The sea opened around 15 million years ago, when the land that is now Japan moved away from the rest of Asia. South Korea and North Korea object to its name, and call it the East Sea. In winter cold wind from Siberia picks up moisture as it crosses the water, and drops it as very deep snow on the west coast of Japan. In May 1905 Japan destroyed most of Russia’s fleet at Tsushima, at the sea’s southern end. It was the first time in modern history that an Asian country had won a major war against a European power.',
    area: 978000, deepest: '3,742 metres', shores: 'Japan, Russia, North Korea and South Korea',
    know: ['In the 1970s and 1980s North Korean agents kidnapped a number of people from the Japanese coast, to train spies in Japanese language and customs. North Korea admitted it in 2002.'],
  },
  okhotsk: {
    text: 'The Sea of Okhotsk is a cold sea on the Pacific coast of Russia. The Kamchatka Peninsula and a chain of volcanic islands, the Kuril Islands, separate it from the open ocean.',
    stories: [
      ['Russia reaches the Pacific', 'In the late 1500s Russians began to move east from Europe across Siberia, mainly to hunt animals for their fur. In 1639 a group led by Ivan Moskvitin reached the Sea of Okhotsk. They were the first Russians to see the Pacific Ocean. A small port called Okhotsk was built, and for a long time it was Russia’s main harbour on that side of the world. In the 1720s Vitus Bering set out from there to explore the seas between Asia and America. Nearly everything he needed had to be carried thousands of miles overland.'],
    ],
    fits: 'Nearly all of the coast of this sea belongs to Russia, with the Japanese island of Hokkaido at its southern end. In winter much of it is covered by ice, which drifts south as far as Japan, where tourists take boat trips to see it. It is one of the world’s richest fishing grounds, especially for crab and pollock. In the 1930s and 1940s the Soviet leader Stalin sent hundreds of thousands of prisoners across the sea to labour camps in the Kolyma region, where many died. The Bering Sea is on the other side of Kamchatka.',
    area: 1583000, deepest: '3,372 metres', shores: 'Russia and Japan',
    know: ['Russia keeps submarines that carry nuclear weapons here, because the sea is easy to defend.'],
  },
  bering: {
    text: 'The Bering Sea is the most northerly part of the Pacific Ocean, between Russia and Alaska. At its northern end is the Bering Strait, where Asia and North America are only about 53 miles apart.',
    stories: [
      ['The sea cow that was hunted to extinction', 'In 1741 Vitus Bering, a Danish explorer working for Russia, was shipwrecked on an island in this sea, and he died there. The scientist on his ship, Georg Steller, described a huge, gentle animal that lived in the shallow water and ate seaweed. It was a kind of sea cow, eight or nine metres long, and it had no fear of people. Its meat tasted good, so sailors and fur hunters killed it for food. By 1768, only 27 years after Steller first saw it, the last one was dead.'],
    ],
    fits: 'During the last ice age the sea was lower, and there was dry land between Asia and America. Most scientists think that the first people to live in the Americas came this way, more than 15,000 years ago. The border between Russia and the United States now runs down the middle. In 1987, during the Cold War, when the two countries were enemies, the American swimmer Lynne Cox swam from one side of the border to the other in very cold water as a gesture of peace. The sea is also one of the world’s most important fishing areas.',
    area: 2000000, deepest: '4,097 metres', shores: 'Russia and Alaska',
    remember: 'It is named after Vitus Bering, a Danish explorer who worked for Russia and died on an island there in 1741.',
  },
  coral: {
    text: 'The Coral Sea is the part of the Pacific Ocean off the north-east coast of Australia. The Great Barrier Reef, the largest coral reef in the world, runs along its edge.',
    stories: [
      ['Captain Cook hits the reef', 'In 1770 the British explorer James Cook was sailing up the east coast of Australia in his ship, the Endeavour. He did not know that the Great Barrier Reef was there. On the night of 11 June the ship struck the coral and began to fill with water. The crew threw heavy things overboard, including six cannons, to make it lighter, and after almost a day it floated free. They spent seven weeks mending it on the shore, where Cooktown is now. While they were there they saw kangaroos for the first time, and learned the word from the local Guugu Yimithirr people.'],
    ],
    fits: 'The Great Barrier Reef is about 1,400 miles long. It is made by tiny animals called coral polyps, and it is the largest structure on Earth built by living things. When the water gets too warm, corals lose their colour and may die. This is called bleaching, and it has happened to the reef many times since 1998. In May 1942, during the Second World War, American and Japanese ships fought the Battle of the Coral Sea. It was the first sea battle in which the two fleets never saw each other, because all the attacks were made by aircraft.',
    area: 4791000, deepest: '9,140 metres', shores: 'Australia, Papua New Guinea, the Solomon Islands, Vanuatu and New Caledonia',
  },
  tasman: {
    text: 'The Tasman Sea lies between Australia and New Zealand, and is about 1,200 miles wide. It is part of the Pacific Ocean, and it is known for strong winds and high waves.',
    stories: [
      ['Crossing the Tasman by rowing boat and kayak', 'In 1977 Colin Quincey, a New Zealander, became the first person to row alone across the Tasman Sea. It took him 63 days. In 2010 his son, Shaun, rowed alone the other way. In 2007 an Australian, Andrew McAuley, tried to cross in a small kayak. His empty kayak was found close to the coast of New Zealand, and he was never seen again. The next year two other Australians, James Castrission and Justin Jones, were the first to paddle all the way, in 62 days.'],
    ],
    fits: 'The sea is named after Abel Tasman, a Dutch explorer who in 1642 became the first European to reach New Zealand. Four of his men were killed in a fight with Māori, the people who lived there, and he left without landing. Australians and New Zealanders jokingly call the sea “the Ditch”. In 1928 the Australian pilot Charles Kingsford Smith made the first flight across it. Every year on 26 December a famous yacht race starts from Sydney to Hobart, in Tasmania. In 1998 a storm hit the race, and six sailors died.',
    area: 2300000, deepest: '5,943 metres', shores: 'Australia and New Zealand',
  },
  'gulf-of-alaska': {
    text: 'The Gulf of Alaska is the wide curve of the Pacific Ocean along the southern coast of Alaska. It is known for its storms, and for the glaciers that reach the sea around it.',
    stories: [
      ['The highest wave ever recorded', 'On the evening of 9 July 1958 a strong earthquake shook the side of a mountain into Lituya Bay, a narrow inlet on this coast. The rock hit the water and threw up a gigantic wave. It tore the trees from the hillside opposite up to a height of 524 metres, which is higher than the Empire State Building. Three fishing boats were in the bay. One was carried right over the trees at the entrance, but the couple on board were rescued. Another rode over the wave safely. The two people on the third boat were killed.'],
    ],
    fits: 'Many of the winter storms that hit the west coast of Canada and the United States form here. The Tlingit and other peoples have lived along the coast for thousands of years. Russian hunters came in the 1700s to kill sea otters for their fur, and Russia sold Alaska to the United States in 1867. In 1989 an oil tanker called the Exxon Valdez hit a reef on this coast. It spilled about 11 million gallons of oil, and killed hundreds of thousands of seabirds. The Bering Sea is on the other side of the Alaska Peninsula and the Aleutian Islands.',
    area: 1533000, shores: 'Alaska and Canada',
  },
  beaufort: {
    text: 'The Beaufort Sea is part of the Arctic Ocean, north of Alaska and north-west Canada. It is frozen for most of the year. The Mackenzie, Canada’s longest river, flows into it.',
    stories: [
      ['Francis Beaufort and the wind scale', 'The sea is named after Francis Beaufort, an Irish-born officer in the British Royal Navy. In 1805 he worked out a scale for describing the strength of the wind, from 0 for calm to 12 for a hurricane. It was based on how much sail a warship could use. The Beaufort scale is still used today in weather forecasts for ships. Beaufort later ran the navy’s map-making department, and he helped to choose Charles Darwin for the voyage of the Beagle, which led to Darwin’s theory of evolution. He never saw the sea that has his name.'],
    ],
    fits: 'The ice in the Beaufort Sea turns slowly in a huge circle, pushed by the wind. In the 1890s American whaling ships spent the winters at Herschel Island, on the Canadian side, because the bowhead whales they hunted passed close by. Bowhead whales can live for more than 200 years. In 1968 the largest oil field in North America was found on the Alaskan coast at Prudhoe Bay. Canada and the United States do not agree on where their border in this sea should be.',
    area: 476000, deepest: '4,683 metres', shores: 'Canada and Alaska',
  },
  baffin: {
    text: 'Baffin Bay is a cold sea between Greenland and Baffin Island, in the north of Canada. Ice covers most of it in winter. It connects the Arctic Ocean to the Atlantic.',
    stories: [
      ['The horn of the narwhal', 'The narwhal is a small whale that lives in these waters. The males have a long, twisted tusk, up to three metres long, which is really a tooth that grows through the lip. In the Middle Ages traders sold narwhal tusks in Europe as the horns of unicorns, for more than their weight in gold. In 1577 the English explorer Martin Frobisher found a dead narwhal on the coast of Baffin Island, and he gave the tusk to Queen Elizabeth I as the horn of a “sea unicorn”.'],
    ],
    fits: 'The bay is named after William Baffin, an English navigator who mapped it in 1616 while looking for the North-West Passage, a sea route round the north of America. People did not believe his report, and the bay was left off many maps until another explorer found it again in 1818. In the 1800s hundreds of whaling ships came here from Britain. In the north there is a large area of sea that hardly freezes, called the North Water, where whales, walruses and millions of seabirds gather. The Labrador Sea is to the south.',
    area: 689000, deepest: '2,136 metres', shores: 'Greenland and Canada',
    know: ['Most of the icebergs in the North Atlantic start from the glaciers on the Greenland side of the bay. The one that sank the Titanic in 1912 was probably one of them.'],
  },
  hudson: {
    text: 'Hudson Bay is a huge, shallow inland sea in the north-east of Canada. It is larger than any country in western Europe, and it freezes over in winter.',
    stories: [
      ['What happened to Henry Hudson', 'Henry Hudson was an English explorer who was looking for a sea route to Asia round the north of America. In 1610 he sailed into this bay and thought that he had reached the Pacific Ocean. His ship was trapped by ice, and the crew spent a terrible winter on the shore, short of food. In June 1611 Hudson wanted to go on exploring, but his men had had enough. They put him, his teenage son and seven others into a small boat, left them behind and sailed home. They were never seen again.'],
    ],
    fits: 'In 1670 King Charles II of England gave the Hudson’s Bay Company control of all the land whose rivers flow into the bay. That is more than a third of what is now Canada. The company bought furs, mainly beaver, from the First Nations and Inuit, the first peoples of Canada, and sold them in Europe. It later became a chain of department stores, which closed in 2025 after 355 years. The town of Churchill, on the western shore, is famous for polar bears, which gather there every autumn and wait for the sea to freeze so that they can hunt seals.',
    area: 1230000, deepest: '270 metres', shores: 'Canada',
    know: ['The land round the bay is still slowly rising. In the last ice age a sheet of ice several kilometres thick pressed it down.'],
  },
  labrador: {
    text: 'The Labrador Sea is the part of the North Atlantic Ocean between Greenland and Labrador, on the east coast of Canada.',
    stories: [
      ['A sea that affects the world’s climate', 'In winter icy wind from Canada cools the surface of the Labrador Sea so much that the water becomes heavy and sinks, sometimes by two kilometres. Warmer water flows up from the south to replace it. This is part of a huge system of ocean currents that carries heat northwards and helps to keep Europe mild. Water from melting ice in Greenland is fresh and light, so it does not sink as easily. Scientists are measuring the sea closely, to find out whether climate change is slowing the whole system down.'],
    ],
    fits: 'The sea opened when Greenland moved away from Canada, about 60 million years ago. The Viking explorer Leif Erikson crossed it from Greenland in about 1000, and he was one of the first Europeans to land in America. In the 1500s Basque fishermen, from the north of Spain and south-west France, came to hunt whales at Red Bay in Labrador. The remains of their base are now a World Heritage Site. In 1943 the crew of a German submarine secretly set up a weather station on the coast of Labrador, and nobody in Canada noticed it until the 1970s.',
    area: 841000, deepest: '4,316 metres', shores: 'Canada and Greenland',
    know: ['Every spring hundreds of icebergs drift south through this sea to Newfoundland, along a route called Iceberg Alley.'],
  },
  'gulf-of-mexico': {
    text: 'The Gulf of Mexico is a large sea almost surrounded by the United States, Mexico and Cuba. The Mississippi, the main river of the United States, flows into it.',
    stories: [
      ['The asteroid that killed the dinosaurs', 'About 66 million years ago a huge rock from space, about six miles across, hit the Earth at the southern edge of the Gulf. The dust that it threw up blocked out the sunlight for years. About three quarters of all kinds of plants and animals died out, including the dinosaurs, except for the birds. In 1980 the American scientists Luis Alvarez and his son Walter suggested that this was what had happened. The crater, more than 100 miles wide, was identified in 1991. It is buried under the coast of Mexico near a town called Chicxulub.'],
      ['The Galveston hurricane', 'On 8 September 1900 a hurricane struck Galveston, a rich port built on a low, sandy island in Texas. The sea covered the whole city. Between 6,000 and 12,000 people died, more than in any other natural disaster in the history of the United States. Afterwards the people of Galveston built a sea wall about five metres high. They also raised the ground of a large part of the city by pumping in sand under the buildings, which were lifted on jacks.'],
    ],
    fits: 'The Gulf Stream, a warm ocean current that crosses the Atlantic to Europe, begins with water from here. Hurricanes become stronger as they pass over the warm water, and in 2005 Hurricane Katrina flooded New Orleans. There is a lot of oil below the sea bed. In 2010 an oil rig called Deepwater Horizon exploded, killed 11 workers and caused one of the largest oil spills in history. In January 2025 President Donald Trump ordered the American government to call the sea the Gulf of America, but most other countries still call it the Gulf of Mexico.',
    area: 1550000, deepest: '4,384 metres', shores: 'United States, Mexico and Cuba',
  },
  caribbean: {
    text: 'The Caribbean Sea is a warm, tropical sea between South America, Central America and a long curve of islands, which includes Cuba, Jamaica and Barbados.',
    stories: [
      ['The pirates of the Caribbean', 'In the 1600s and early 1700s pirates attacked ships in the Caribbean that were carrying gold, sugar and other goods to Europe. The most famous of them was Edward Teach, an Englishman known as Blackbeard. He is said to have put slow-burning fuses under his hat to frighten his enemies. The British navy killed him in a fight in November 1718. Two women, Anne Bonny and Mary Read, also became well-known pirates. They were captured near Jamaica in 1720, and were not hanged because they were both pregnant.'],
    ],
    fits: 'After Christopher Columbus arrived in 1492, war, forced work and European diseases killed most of the people who lived on the islands. Spain, Britain, France and the Netherlands then brought millions of enslaved Africans to grow sugar there. Most people in the Caribbean today are descended from them. The music they created includes reggae in Jamaica and calypso in Trinidad. The eastern islands lie where one piece of the Earth’s crust slides under another, so several of them have active volcanoes. The Gulf of Mexico is to the north-west.',
    area: 2754000, deepest: '7,686 metres, in the Cayman Trough', shores: 'Central America, South America and the islands from Cuba to Trinidad',
    know: ['The reef along the coasts of Belize and Mexico is the second-largest barrier reef in the world, after the Great Barrier Reef in Australia.'],
    remember: 'It is named after the Caribs, or Kalinago, a people who live on some of its islands.',
  },
  'north-sea': {
    text: 'The North Sea is a shallow sea between Great Britain and the countries of north-west Europe, from France to Norway. It has many oil and gas platforms and a very large number of wind turbines.',
    stories: [
      ['The flood of 1953', 'On the night of 31 January 1953 a storm pushed the North Sea southwards at the same time as a very high tide. The water broke through the walls that protected low land on both sides. In the Netherlands, where much of the country is below sea level, 1,836 people died, and in England 307 did. The Dutch spent more than 40 years building a system of dams and barriers, called the Delta Works, to prevent it from happening again. London built the Thames Barrier, a row of steel gates across the river.'],
    ],
    fits: 'Until about 8,000 years ago the southern part of the North Sea was dry land that joined Britain to Europe. It is now called Doggerland, and fishing boats still pull up mammoth bones and Stone Age tools from the bottom. Later the Angles, the Saxons and the Vikings all crossed the sea to settle in Britain. In 1916, during the First World War, the British and German fleets fought the Battle of Jutland off Denmark. Oil was discovered here in the 1960s, and it made Norway one of the richest countries in the world.',
    area: 570000, deepest: '700 metres', shores: 'United Kingdom, Norway, Denmark, Germany, the Netherlands, Belgium and France',
  },
  baltic: {
    text: 'The Baltic Sea is a shallow sea in northern Europe, almost surrounded by land. Sweden and Finland are to the north, and Poland and Germany to the south. So many rivers flow into it that its water is much less salty than the ocean.',
    stories: [
      ['The warship that sank on its first voyage', 'On 10 August 1628 a large new warship, the Vasa, left Stockholm, the capital of Sweden, for the first time. It carried 64 cannons and was covered with carvings. It was too narrow and too heavy at the top. After about 1,300 metres a gust of wind tipped it over, and it sank in front of the crowd that had come to watch. It stayed on the bottom for 333 years. The worms that eat wooden wrecks do not live in the Baltic, so it was almost complete when it was raised in 1961. It is now in a museum in Stockholm.'],
    ],
    fits: 'Nine countries have a coast on the Baltic. In the Middle Ages a group of German trading cities, called the Hanseatic League, controlled its trade in fish, wood and furs. Its southern shores are famous for amber, a golden stone that was once the sticky resin of trees, more than 40 million years ago. In January 1945 a Soviet submarine sank the Wilhelm Gustloff, a German ship full of people who were escaping from the Soviet army. About 9,000 of them died, more than in any other sinking of a single ship. The North Sea is to the west, on the other side of Denmark.',
    area: 377000, deepest: '459 metres', shores: 'Sweden, Finland, Russia, Estonia, Latvia, Lithuania, Poland, Germany and Denmark',
  },
};
