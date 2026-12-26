// What to say about each lake in the World Geography quizzes (quizzes/map/topics/lakes.js), by its code.
//
//   text      a short summary, in our own words
//   area      in square kilometres, left out where it’s not agreed
//   countries where it is
//   stories   [title, text], each about the place itself: name people and places afresh, and say who they are
//   fits      where it is among its neighbours, and what it has meant to the people round it
//   know      a fact or two that the stories leave out (optional)
//   remember  a way to remember it, if there’s a good one
//
// After a change: npm run check-learn

export const LAKES = {
  ladoga: {
    text: 'Lake Ladoga is the largest lake in Europe. It drains through the Neva to Saint Petersburg.',
    stories: [
      ['The Road of Life', 'In September 1941 the German army shut in the city of Leningrad, now Saint Petersburg, and hundreds of thousands of people began to starve. The only way left was over Lake Ladoga. When it froze in November the first horses and sledges went out on the ice, and then lorries, with their doors open so that the drivers could jump if they went through. They took in flour and brought out children.'],
    ],
    fits: 'Lake Ladoga is the first big stop on the water road from the Baltic into Russia. Vikings had a trading town, Staraya Ladoga, near its south shore in the 700s, and some call it Russia’s first capital. The monks of Valaam have lived on an island in it for centuries. Lake Onega, next to it, drains into it, and it drains through the short river Neva to the sea.',
    area: 17891, countries: 'Russia',
    know: ['It has its own kind of seal.'],
  },
  onega: {
    text: 'Lake Onega is Europe’s second largest lake, just north-east of Ladoga.',
    stories: [
      ['The church of 22 domes', 'On Kizhi island, in Lake Onega, stands the Church of the Transfiguration, made of pine logs in 1714 and as high as a 12-storey building. The story goes that the carpenter, Nestor, built it with one axe, then threw the axe in the lake so that nobody could ever make another. In the 2010s it was lifted on jacks, and every log was taken out, mended and put back.'],
    ],
    fits: 'Lake Onega is Europe’s second largest lake, after its neighbour Ladoga. People cut swans, elk and strange figures into the rocks on its east shore about 6,000 years ago. The canal from the White Sea, dug by Stalin’s prisoners, comes in at its north end, and the way to the Volga leaves from the south, so a ship can go right across Russia by way of it.',
    area: 9891, countries: 'Russia',
  },
  vanern: {
    text: 'Vänern is the largest lake in Sweden, and in the whole European Union.',
    stories: [
      ['Läckö Castle', 'A bishop began a castle on the shore of Vänern in 1298, and in the 1600s Count Magnus Gabriel De la Gardie, the favourite of Queen Christina, turned it into a white palace of 240 rooms. Then the king took back the land that nobles had been given, and De la Gardie lost nearly all he had. The furniture was sold off, and the rooms have stood almost empty ever since.'],
    ],
    fits: 'Vänern is a piece of sea that was cut off as Sweden rose after the ice age, and four kinds of fish left behind from the cold sea still live in it. It drains to the west down the Göta river, past the falls at Trollhättan. The Göta Canal goes the other way, to Vättern and on to the Baltic. Only the two Russian lakes, Ladoga and Onega, are larger in Europe.',
    area: 5650, countries: 'Sweden',
    remember: 'Vänern is bigger than Vättern, and further west.',
  },
  saimaa: {
    text: 'Saimaa is the largest lake in Finland, a maze of islands and channels in the south-east.',
    stories: [
      ['Snowdrifts for seals', 'The Saimaa ringed seal’s ancestors were cut off from the sea when the ice melted, over 9,000 years ago. The mothers dig a den in the snow on the ice to have their pups in. By the 1980s there were under 200 seals left. Winters are now so mild that there’s often no snow, so every year volunteers go out with shovels and pile up drifts for them.'],
    ],
    fits: 'Lake Saimaa is really dozens of lakes joined by narrow channels. The castle of Olavinlinna was built on an island in one of them in 1475, to keep the Russians out, and there’s an opera festival in its yard every summer. The Saimaa Canal takes ships to the sea, by way of land that Finland lost to Russia in 1944. Päijänne, the next largest lake in Finland, is to the west.',
    area: 4279, countries: 'Finland',
  },
  peipus: {
    text: 'Lake Peipus lies on the border of Estonia and Russia.',
    stories: [
      ['The Battle on the Ice', 'On 5 April 1242 Prince Alexander Nevsky of Novgorod met the Teutonic Knights, German crusaders in heavy armour, on the frozen lake. He won. In the film that Sergei Eisenstein made in 1938 the ice breaks and the knights go down in their armour, and most people think that it was so. It isn’t in the records of the time. The film was made in summer, with ice of melted glass and white sand.'],
    ],
    fits: 'Lake Peipus has been a border between the Catholic west and the Orthodox east for nearly 800 years, and today it’s the edge of the European Union. Russian Old Believers, who fled when their church changed its prayers in the 1600s, settled on the Estonian side, and grow onions there. It drains through the river Narva to the Gulf of Finland. Ladoga is to the north-east.',
    area: 3555, countries: 'Estonia and Russia',
  },
  vattern: {
    text: 'Vättern is a long, thin, very clear lake in southern Sweden.',
    stories: [
      ['Saint Birgitta', 'Birgitta was a Swedish noblewoman with eight children who saw visions, and told kings and popes what God thought of them. In one, Christ gave her the plan for a new kind of convent. It was built at Vadstena, on the shore of Vättern, and her bones were brought there in 1374. The nuns wrote so many books that they helped to shape the Swedish language. She’s one of the patron saints of Europe.'],
    ],
    fits: 'Vättern lies east of Vänern, and is much narrower and deeper. The two are joined by the Göta Canal. Swedish legend says that the island in the middle, Visingsö, is a lump of earth that a giant threw down so that his wife could step across. Kings lived on it in the 1100s. Jönköping, at the south end, made the first safety matches that sold all over the world.',
    area: 1912, countries: 'Sweden',
    know: ['Towns round it drink its water almost untreated.', 'Thousands of cyclists ride all the way round it every June.'],
  },
  beloye: {
    text: 'Lake Beloye is a shallow, almost round lake in north-west Russia, on the waterway between the Volga and the Baltic.',
    stories: [
      ['The Viking and the Mongols', 'In 1238 the Mongols burned the cities of central Russia, and people fled north to the White Lake, where the town of Belozersk already had its place in the oldest Russian chronicle. The chronicle says that a Viking called Sineus came to rule there in 862. Later the tsars had its fish sent to them, and the lake is still known for its tiny smelt.'],
    ],
    fits: 'Beloye is on the old route from the Volga to the north, and the waterway that runs through it now joins Moscow to the Baltic. When its level was raised in 1964 a village church at Krokhino was left standing alone in the water, and volunteers are trying to save it. The great monastery of Saint Cyril is near by. Lake Onega is the next big lake to the north-west.',
    area: 1130, countries: 'Russia',
  },
  malaren: {
    text: 'Mälaren stretches inland from Stockholm, and drains into the Baltic in the middle of the city.',
    stories: [
      ['The Vikings of Birka', 'From about 750 the island of Björkö, in Mälaren, had Sweden’s first real town, Birka. Silk, glass and coins from as far as Baghdad have been dug up there. A grave full of weapons was thought for over 100 years to be a great warrior’s, a man of course. In 2017 a test of the bones showed that they were a woman’s.'],
    ],
    fits: 'Mälaren was a bay of the Baltic in Viking times, and became a lake around 1200, when the land had risen enough to shut it off. Stockholm grew up at the narrow place where boats had to be unloaded. The king and queen live in Drottningholm Palace, on one of its islands. Vättern and Vänern are the bigger Swedish lakes to the south-west.',
    area: 1140, countries: 'Sweden',
  },
  vygozero: {
    text: 'Vygozero is a lake in Karelia that became much bigger when it was dammed.',
    stories: [
      ['Stalin’s canal', 'In 1931 over 100,000 prisoners were sent to Karelia to dig a canal from the White Sea to the Baltic in 20 months, with picks, wheelbarrows and wooden cranes. Thousands died of cold and hunger. The writer Maxim Gorky took 120 authors on a boat along it and they wrote a book in praise of it. It turned out too shallow for most ships.'],
    ],
    fits: 'Vygozero is a piece of that canal, between Lake Onega and the White Sea, and was made seven times bigger for it. Villages went under, and hilltops turned into more than 500 islands. Old Believers had a free community near here, on the river Vyg, for 150 years, until the tsar shut it. Segozero, just to the west, runs into it.',
    area: 1250, countries: 'Russia',
  },
  inari: {
    text: 'Lake Inari is a lake with thousands of islands in the far north of Finland, inside the Arctic Circle.',
    stories: [
      ['Ukko’s island', 'In the middle of Lake Inari stands a steep, dark rock called Ukonsaari, or Äijih in Inari Sámi. The Sámi, the people of the far north, left reindeer antlers and gifts there for the god of thunder until the 1800s. Arthur Evans, the man who later dug up Knossos on Crete, came in 1873 and found a silver ornament. In 2019 a museum in Helsinki, which had kept such things, gave its Sámi collection back.'],
    ],
    fits: 'Lake Inari is so far north that the Sun doesn’t set on it for two months in summer, or rise for weeks in winter. The ice can last until June. It drains to the Arctic Ocean, not the Baltic like the other big lakes of Finland. Three Sámi languages are spoken round it, and one of them, Inari Sámi, has only a few hundred speakers.',
    area: 1040, countries: 'Finland',
    know: ['It’s in the homeland of the Sámi, whose parliament in Finland is in the village of Inari.'],
  },
  paijanne: {
    text: 'Päijänne is Finland’s second largest lake, long and narrow, running north to south.',
    stories: [
      ['Aalto’s boat', 'In 1953 Alvar Aalto, Finland’s most famous architect, built an experimental house on an island in Päijänne, with a courtyard made of more than 50 patterns of brick, to see which would last. You could reach it only by boat, so he designed one, with a hopeful Latin name that means “nobody’s a prophet in his own land”. It leaked.'],
    ],
    fits: 'Päijänne runs for about 75 miles between Lahti and Jyväskylä, where Aalto grew up. Steamers took people and timber along it before there were roads, and one still does the trip in summer. The tunnel that takes its water to Helsinki, 75 miles long, was finished in 1982. Saimaa is the larger lake to the east.',
    area: 1070, countries: 'Finland',
  },
  topozero: {
    text: 'Topozero is a lake in Karelia, near the Finnish border, frozen for about half the year.',
    stories: [
      ['Hermits on the islands', 'In the 1600s the Russian church changed how people crossed themselves, and those who wouldn’t obey, the Old Believers, ran away to the furthest forests they could find. Some made a hermitage on an island in Topozero. It grew famous for its strict life and its books copied by hand. The tsar’s officials shut it down in the 1850s.'],
    ],
    fits: 'Topozero is in the north of Karelia, where Elias Lönnrot came on foot in the 1830s to write down the old songs that he made into the Kalevala, Finland’s national poem. Its neighbour Pyaozero lies just to the north-west, and both are now part of a chain of power stations on the river Kovda, which runs to the White Sea.',
    area: 986, countries: 'Russia',
    know: ['It’s joined to Lake Pyaozero, and both were raised by dams.'],
  },
  ilmen: {
    text: 'Lake Ilmen is a shallow lake beside the old city of Veliky Novgorod.',
    stories: [
      ['Sadko', 'Sadko was a poor musician in Novgorod, in the old Russian tale, who played his harp by Lake Ilmen because nobody would hire him. The Sea King came up out of the water, liked it, and told him how to win a bet by catching a fish with golden fins. Sadko grew rich. Later he had to go down and play at the Sea King’s own party, and when he danced, ships sank. Rimsky-Korsakov made an opera of it.'],
    ],
    fits: 'Lake Ilmen lies in the middle of the old trade route from the Vikings to the Greeks. The river Volkhov runs out of it, through Novgorod, to Lake Ladoga. The city was a republic of merchants until Moscow took it in 1478. Letters scratched on birch bark have been dug up there, some by a boy of about seven, Onfim, who drew himself as a warrior on a horse in the middle of his homework.',
    area: 982, countries: 'Russia',
  },
  oulujarvi: {
    text: 'Oulujärvi is a big, open lake in the middle of Finland.',
    stories: [
      ['Tar for the navies', 'In the 1700s and 1800s the farmers round Oulujärvi made tar, by slowly burning pine stumps in a pit. Every wooden ship in the world needed it, Britain’s navy too. They rowed it over the lake, 25 barrels at a time in a boat as thin as a leaf, and shot the rapids down to the port of Oulu. It took about two weeks there and back, and they mostly stayed in debt.'],
    ],
    fits: 'Oulujärvi collects the water of the Kainuu region, and sends it to the Baltic at Oulu. It’s so wide in the middle that you can hardly see the other side. Elias Lönnrot was the district doctor at Kajaani, by its south-east end, when he wrote the Kalevala. In the 1600s prisoners, one of them a poet, were kept in the castle there. Pielinen is to the south-east.',
    area: 928, countries: 'Finland',
  },
  pielinen: {
    text: 'Pielinen is a lake in eastern Finland, under the hills of Koli.',
    stories: [
      ['The view from Koli', 'In 1892 the composer Jean Sibelius came to Lake Pielinen on his honeymoon, with his wife, Aino. Her brother, the painter Eero Järnefelt, painted the view from Koli hill, over the lake, again and again. It’s said that a piano was carried up the hill for Sibelius. Finland was ruled by Russia, and pictures of this view, with its blue water and dark islands, showed people that they had a country of their own.'],
    ],
    fits: 'Pielinen is in North Karelia, near the Russian border. In winter cars drive over the ice from Koli to Lieksa, on the longest ice road in Finland. Its water runs south to Saimaa. Many people from the part of Karelia that Finland lost in the war settled round here, and that’s why there are Orthodox churches, and Karelian pies.',
    area: 894, countries: 'Finland',
  },
  imandra: {
    text: 'Lake Imandra is the largest lake on the Kola Peninsula, inside the Arctic Circle.',
    stories: [
      ['The town of the green stone', 'In the 1920s Alexander Fersman, a Russian scientist who loved rocks, found a mountain of apatite, a green stone that makes fertiliser, east of Lake Imandra. Stalin had a town put up beside it. Many of those who built it were farmers thrown off their land, and they spent the first winters in tents, inside the Arctic Circle. The town, Kirovsk, is now a ski resort.'],
    ],
    fits: 'Lake Imandra lies on the road and railway to Murmansk. The British and the Russians hurried that line through in the First World War, to bring in supplies by the ice-free sea. The Sámi had been fishing here for thousands of years before. The nuclear power station at its south-west end keeps some of the water warm enough for a trout farm in winter.',
    area: 876, countries: 'Russia',
    know: ['Its shores have some of Russia’s biggest mines, and one of its nuclear power stations.'],
  },
  segozero: {
    text: 'Segozero is a lake in Karelia that was raised by a dam in the 1950s.',
    stories: [
      ['Songs by the fire', 'The villages round Segozero are where some of the oldest songs of the Karelians were written down, by collectors who walked from house to house in the 1800s. The Karelians speak a language close to Finnish. Women sang at weddings until the bride wept, as she had to. A choir at Padany, on its shore, still sings them.'],
    ],
    fits: 'Segozero’s water goes east, to Vygozero, and then to the White Sea. When it was dammed in 1957 it rose by over six metres, and shore villages had to move. In the Second World War the Finnish army held the land here for three years, and hoped to keep it. Onega, the great lake of the south of Karelia, is about 60 miles away.',
    area: 906, countries: 'Russia',
    know: ['Its name comes from a Finnic word for bright or clear.'],
  },
  pyaozero: {
    text: 'Pyaozero is a lake in the north of Karelia, near the Finnish border.',
    stories: [
      ['Up the wild river', 'The river Oulanka comes down to Pyaozero from Finland, through red gorges and over rapids. Brown trout live in the lake, grow as big as a small child, and swim up the river to breed, over the border and back. Finland and Russia set up parks on each side, in 1956 and 1992, and scientists from both sides used to count the fish together.'],
    ],
    fits: 'Pyaozero is the most north-westerly of Karelia’s big lakes. The people of these villages were Karelians, who speak a language close to Finnish, but hardly anyone lives round it now. It runs into Topozero’s river, and so to the White Sea.',
    area: 659, countries: 'Russia',
    know: ['It lies next to Paanajärvi National Park.'],
  },
  balaton: {
    text: 'Lake Balaton is the largest lake in central Europe, and the nearest thing Hungary has to a seaside.',
    stories: [
      ['A holiday from the Wall', 'In the Cold War East Germans were allowed to go to Hungary, and so were West Germans, so split families met for two weeks at Lake Balaton. In the summer of 1989 thousands of East Germans on holiday there didn’t go home, because Hungary had begun to cut down its border fence. In September it let them all out to the west. The Berlin Wall fell two months later.'],
    ],
    fits: 'Balaton is about 48 miles long, and Hungarians call it the Hungarian Sea. The north side has old volcanoes with vines on them, and the south has the beaches. When the Turks ruled most of the country it was the border, and warships were kept on it. The Benedictine abbey at Tihany has a paper from 1055 with the first Hungarian words ever written down.',
    area: 600, countries: 'Hungary',
    know: ['It’s so shallow that you can wade out a long way on the southern side. The average depth is about three metres.'],
  },
  geneva: {
    text: 'Lake Geneva is a crescent on the border of Switzerland and France. The Rhône flows in at one end and out at the other, at Geneva.',
    stories: [
      ['Year without a summer', 'In June 1816 the poet Lord Byron rented a villa by Lake Geneva with his doctor, John Polidori. Percy Shelley and Mary, who was 18, were next door. It never stopped raining, because of a volcano that had blown up in Indonesia. Byron said that they’d each write a ghost story. Mary’s was Frankenstein. Polidori’s, The Vampyre, was the first real vampire story in English.'],
    ],
    fits: 'Lake Geneva is the largest lake in the Alps, and the Rhône passes through it. Vines climb the terraces of Lavaux on the north side. Freddie Mercury has a statue at Montreux, where Queen had a studio, and a fire at the casino there in 1971 gave Deep Purple Smoke on the Water. The jet at Geneva throws water 140 metres up. Lake Constance is at the other end of Switzerland.',
    area: 580, countries: 'Switzerland and France',
    know: ['In French it’s Lac Léman.'],
  },
  constance: {
    text: 'Lake Constance is where the Rhine leaves the mountains, at the edge of the Alps.',
    stories: [
      ['The heretic', 'In 1414 the church had three popes at once, and called a council at Constance to sort it out. Jan Hus, a preacher from Prague who’d said that priests should live as they taught, was promised that he could come and go safely. He was burned at the stake in July 1415. The council then picked one pope, the only one ever elected north of the Alps.'],
    ],
    fits: 'Lake Constance is where Germany, Austria and Switzerland meet. In the Bronze Age people built houses on stilts along its shore, and they’ve been put up again at Unteruhldingen. Count Zeppelin came from Constance, and built his airships at Friedrichshafen. The monks of Reichenau island wrote the earliest gardening poem in Europe. The Rhine leaves it on the way to its falls.',
    area: 536, countries: 'Germany, Switzerland and Austria',
    know: ['No border was ever agreed in the middle of its main part.'],
    remember: 'In German it’s the Bodensee.',
  },
  caspian: {
    text: 'The Caspian Sea is the largest lake in the world. It’s salty, though only about a third as salty as the ocean.',
    stories: [
      ['The Nobels of Baku', 'In 1873 Robert Nobel, a Swede, was sent to buy walnut wood for rifle butts, and bought oil wells at Baku with the money. He and his brother Ludvig launched the first real oil tanker on the Caspian, the Zoroaster, in 1878. By 1900 the town pumped half of the world’s oil. Their other brother, Alfred, who’d made dynamite, put some of his share into the prizes.'],
    ],
    fits: 'The Caspian Sea is all that’s left, with the Black Sea and the Aral, of an old ocean. Russia, Kazakhstan, Turkmenistan, Iran and Azerbaijan argued for over 20 years about whether it was a sea or a lake, since that decides who gets the oil, and signed a deal in 2018. The Volga brings most of its water. It has no way out, and its own small seals.',
    area: 389000, countries: 'Russia, Kazakhstan, Turkmenistan, Iran and Azerbaijan',
    know: ['Most of the world’s caviar once came from its sturgeon.', 'Its surface is about 28 metres below sea level, and falling.'],
  },
  baikal: {
    text: 'Lake Baikal is the deepest lake in the world, at 1,642 metres, and the oldest, at about 25 million years.',
    stories: [
      ['A train on the ice', 'In 1904 Russia was at war with Japan and the Trans-Siberian Railway stopped at one side of Lake Baikal and went on at the other. So rails were laid over the ice, 25 miles of them. The first engine went through. After that they took the engines to pieces, and horses pulled the carriages across. The icebreaker that carried trains in summer had been built in Newcastle and sent over in bits.'],
    ],
    fits: 'Baikal is so old because it’s a crack where Asia is slowly pulling apart. Over 300 rivers run in and only one, the Angara, runs out. The Buryat people say that she was Baikal’s daughter, who ran away to the Yenisei, and that the rock at the mouth is what he threw after her. The water is so clear that you can see 40 metres down. Khövsgöl, in Mongolia, feeds it.',
    area: 31722, countries: 'Russia',
    know: ['It holds more than a fifth of all the fresh water on the Earth’s surface.', 'The Baikal seal lives only here.'],
  },
  balkhash: {
    text: 'Lake Balkhash is a long, curved lake in the east of Kazakhstan.',
    stories: [
      ['Copper from the steppe', 'In the 1930s Stalin’s planners sent thousands of people to the empty north shore of Lake Balkhash to build the biggest copper works in the country. There was no railway, so the first copper came by camel and barge. Japanese prisoners were put to work there after the war. Tigers lived in the reeds at the other end until about 1948, and in 2024 the first pair were brought in to try again.'],
    ],
    fits: 'Lake Balkhash gets nearly all its water from the river Ili, which comes from China, and that’s why one end is fresh. China now takes more and more of it for its farms, and people fear that the lake will go the way of the Aral Sea. The Tian Shan lies to the south, with Almaty, the largest city in Kazakhstan, and Alakol is to the east.',
    area: 16400, countries: 'Kazakhstan',
  },
  aral: {
    text: 'The Aral Sea was once the fourth largest lake in the world. After the 1960s the rivers feeding it were turned aside to grow cotton, and most of it dried up.',
    stories: [
      ['The island of plague', 'In the middle of the Aral Sea was an island called Vozrozhdeniya, or rebirth, where the Soviet army tested germs on monkeys: anthrax, plague and smallpox. In 1971 a scientist on a passing ship caught smallpox and three people died. When the sea dried up the island was joined to the land. In 2002 the Americans paid for the buried anthrax to be cleaned up.'],
    ],
    fits: 'The Aral Sea lay between Kazakhstan and Uzbekistan, and two of the great rivers of Asia, the Amu Darya and Syr Darya, ended in it. In the 1950s it gave the Soviet Union a sixth of its fish. When it went, the salt and farm chemicals on its bed blew over the villages and made people ill. Only the small northern part has fish again. The Caspian is the next great lake to the west.',
    area: 8000, countries: 'Kazakhstan and Uzbekistan',
    know: ['Rusting fishing boats lie in the desert it left behind.'],
  },
  'issyk-kul': {
    text: 'Issyk-Kul is a deep mountain lake, the second largest in the world so high up, after Titicaca. It never freezes, though snowy peaks surround it.',
    stories: [
      ['The drowned towns', 'Old maps show an Armenian monastery beside Issyk-Kul, said to hold the bones of Saint Matthew. Nobody’s ever found it. But divers have found walls, millstones and gravestones on the bottom. Gravestones from the 1330s near by have the words “died of plague”, and in 2022 tests on the teeth showed that it was the same germ as the Black Death, ten years before it got to Europe.'],
    ],
    fits: 'Issyk-Kul is in Kyrgyzstan, 1,600 metres up in the Tian Shan. It stays free of ice because it’s deep and a bit salty. The Silk Road went along its shore. The Soviet navy tested torpedoes in it, well out of sight, and party bosses had their holidays there. The World Nomad Games, with a kind of polo played with a dead goat, began beside it in 2014.',
    area: 6236, countries: 'Kyrgyzstan',
    know: ['Its name means warm lake.'],
  },
  'tonle-sap': {
    text: 'Tonlé Sap is the largest lake in South-east Asia. In the wet season the Mekong rises so much that the river draining it runs backwards, and the lake grows to several times its size.',
    stories: [
      ['The empire of water', 'The Khmer kings built Angkor by the Tonlé Sap in the 800s because of its fish and its floods. They dug canals and huge square pools to hold the water, and perhaps 700,000 people lived there, in the largest city in the world of its time. Then came years of drought and great floods in the 1300s, and the canals broke. A carving at the Bayon temple shows the lake, with crocodiles, and people cooking fish.'],
    ],
    fits: 'Tonlé Sap gives Cambodia most of its protein. When the river turns round and flows back to the sea in November there’s a three-day festival, with boat races at Phnom Penh, and long ago the king cut a string to let the water go. Dams on the Mekong have begun to shrink the flood. Vietnamese and Cham families live on it as well as Khmers.',
    area: 2700, countries: 'Cambodia',
  },
  qinghai: {
    text: 'Qinghai Lake is the largest lake in China, a salt lake high on the Tibetan Plateau.',
    stories: [
      ['The princess’s mirror', 'In 641 Princess Wencheng was sent from China to marry the king of Tibet. She had a mirror that would show her home if she missed it. At the pass above the lake she looked, wept, and then threw it down and went on, and the lake is where it fell, so the story goes. She’s still loved in Tibet, where they say that she brought Buddhism, tea and silkworms.'],
    ],
    fits: 'Qinghai Lake is over 3,000 metres up, between China and Tibet, and Mongols, Tibetans and Chinese Muslims all live near it. Pilgrims walk or cycle round it, 225 miles. The first Chinese atom bomb was designed in a secret town by the shore. Bar-headed geese, which can fly over the Himalayas, nest on an island. The Qilian Mountains are to the north.',
    area: 4543, countries: 'China',
    know: ['Its name means blue sea, and the whole province is named after it.'],
  },
  urmia: {
    text: 'Lake Urmia is a very salty lake in north-west Iran, which has shrunk to a small part of its old size.',
    stories: [
      ['The language of Jesus', 'Christians called Assyrians have lived by Lake Urmia since the first centuries, and still speak a form of Aramaic, the language of Jesus. In the First World War they were attacked by the Ottoman army, and tens of thousands fled or died. On an island in the lake Hulagu, the grandson of Genghis Khan, is said to be buried with his treasure.'],
    ],
    fits: 'Lake Urmia is in the corner of Iran near Türkiye, between two provinces, where Azeri Turks and Kurds live. It was once the largest lake in the Middle East. Dams and thousands of wells took the water, and people have been arrested for protesting about it. By the summer of 2025 it was almost gone. Lake Van, just over the border, is much deeper and still full.',
    area: 6000, countries: 'Iran',
    know: ['Almost nothing lives in it but brine shrimps, which feed flamingos.'],
  },
  van: {
    text: 'Lake Van is the largest lake in Türkiye, in the far east of the country. Its water is salty and full of soda.',
    stories: [
      ['The kings of Urartu', 'About 2,800 years ago Lake Van was the centre of a kingdom called Urartu, which stood up to the Assyrians. Its name, spelled a little differently, may be the same as Ararat. Queen Semiramis got the credit for its great canal, though King Menua built it, and it still waters fields. The Armenians, who came after, lived round the lake until they were killed or driven out in 1915.'],
    ],
    fits: 'Lake Van was made when a volcano, Nemrut, blocked a valley. It has no way out. The pearl mullet lives in the soda water, and every spring it jumps up the rivers like a salmon. The white Van cat, with one blue eye and one amber, is said to like swimming. A new castle was found under the water by divers in 2017. Urmia is just over the border in Iran.',
    area: 3755, countries: 'Türkiye',
    know: ['Only one kind of fish lives in the main lake.', 'There’s a 10th century Armenian church on its island of Akdamar.'],
  },
  tuz: {
    text: 'Lake Tuz is a huge, shallow salt lake in the middle of Türkiye. It mostly dries up in summer.',
    stories: [
      ['Walking on salt', 'In winter Lake Tuz fills with a few inches of water, and in summer you can walk out over a crust a foot thick, so white that people wear sunglasses to look at it. The last of the water turns pink with algae. Workers scrape up the salt with machines and pile it in hills. Fossil footprints of camels and of people, thousands of years old, have been found in the dried mud round the edge.'],
    ],
    fits: 'Lake Tuz is on the high plain of Anatolia, between Ankara and Konya. In the 1500s sultans rented out the salt and sent it off by camel. Flamingos raise their young here, thousands at a time, but in 2021 the water went early and many of them died. Farmers’ wells are taking what used to feed it. Lake Van, in the far east, is Türkiye’s biggest.',
    area: 1600, countries: 'Türkiye',
    know: ['Much of the country’s salt comes from it.', 'Its name just means salt.'],
  },
  khanka: {
    text: 'Lake Khanka lies across the border of China and Russia, north of Vladivostok.',
    stories: [
      ['The lotus lake', 'The Chinese call it Xingkai, and in the poems of the Jin emperors, who came from near by, wild swans were hunted in this part of the world with falcons no bigger than a pigeon. The falcon would strike the swan’s head, and the first swan was given to the ancestors at a feast. Pink lotus flowers still cover parts of the lake in summer, though the winter is as cold as Siberia’s.'],
    ],
    fits: 'Lake Khanka was all China’s until 1860, when Russia took the land by the Pacific, and now China has only the northern part. It’s shallow, and its water goes by the Ussuri to the Amur. In 1969 the two countries fought on that river, over an island. Red-crowned cranes nest in the reeds, and softshell turtles lay their eggs in the sand.',
    area: 4070, countries: 'Russia and China',
    know: ['Its wetlands are a stop for huge numbers of birds flying between Siberia and Australia.'],
  },
  uvs: {
    text: 'Uvs Lake is the largest lake in Mongolia, a salty one, with its northern tip in Russia.',
    stories: [
      ['Four lands in one', 'The basin round Uvs has desert dunes, grassland, forest and glaciers within a day or two’s ride. That’s why it’s a World Heritage site, and why scientists use it to study what a changing climate does. Thousands of mounds from old nomad peoples stand round it, with standing stones, some of them carved with deer flying up towards the sky.'],
    ],
    fits: 'Uvs Lake is what’s left of a much bigger lake, and the rivers bring their salt and never leave. It’s in the far west of Mongolia, near the Altai Mountains, where many small peoples live who speak Turkic or their own kinds of Mongolian. The Russian part is in Tuva, the home of throat singing, where one man sings two notes at once.',
    area: 3350, countries: 'Mongolia and Russia',
    know: ['It can be 25°C there in summer and below −40°C in winter.'],
  },
  khovsgol: {
    text: 'Khövsgöl is a deep, clear lake in the mountains of northern Mongolia. It holds most of the country’s fresh water.',
    stories: [
      ['The reindeer people', 'A few hundred Tsaatan, or Dukha, people live in tents of bark and canvas in the forest west of Khövsgöl. They ride reindeer, milk them, and hardly ever eat them. They came over from Tuva, in Russia, so as not to have their animals taken away by the state. Their shamans talk to the spirits at night with a drum, and a mouth harp.'],
    ],
    fits: 'Khövsgöl is in the far north of Mongolia, 1,600 metres up, and lies in the same kind of crack in the Earth as Baikal, with which it’s joined by rivers. In winter the ice is over a metre thick. Lorries full of petrol used to drive over it from Russia, and about 40 fell in, until that was banned. There’s an ice festival now, with horse sledges.',
    area: 2760, countries: 'Mongolia',
    know: ['It’s sometimes called the younger sister of the sea.'],
  },
  poyang: {
    text: 'Poyang Lake is China’s largest freshwater lake, though it shrinks to a fraction of its size in the dry season.',
    stories: [
      ['The battle of the lake', 'In 1363 two rebels against the Mongols fought for China on Lake Poyang, and it may have been the biggest naval battle there’s ever been. Chen Youliang had tower ships three decks high. Zhu Yuanzhang, who’d been a beggar, had small ones, and sent boats packed with gunpowder and straw into them on the wind. Chen was killed by an arrow. Zhu became the first Ming emperor.'],
    ],
    fits: 'Lake Poyang takes water from the Yangtze when it’s in flood and gives it back when it isn’t. In winter it’s mostly grass and mud, and that suits the cranes. The town of Jingdezhen, where China’s porcelain was made for 1,000 years, sent its pots over it to the world. People have wanted a dam across the way out, and bird lovers have fought it. Tai is the next largest to the east.',
    area: 3210, countries: 'China',
  },
  hulun: {
    text: 'Hulun Lake is a large lake on the grasslands of Inner Mongolia, near the Russian border.',
    stories: [
      ['Genghis Khan’s wedding country', 'Genghis Khan’s wife, Börte, came from the Onggirat, a people who camped by these lakes and were famous for their daughters. His father brought him here when he was nine to choose her. On the way home the father was poisoned. Börte was later stolen, and he got her back with an army. His people said that they used their girls’ beauty, not their shields.'],
    ],
    fits: 'Hulun is in the corner where China, Russia and Mongolia meet. It’s joined to Buir Lake by a river, and drains, in wet years, to the Amur. In the summer of 1939 the Soviet and Japanese armies fought near Buir at Khalkhin Gol, and Japan’s defeat helped it to decide to go south, to Pearl Harbor. The Greater Khingan mountains are to the east.',
    area: 2339, countries: 'China',
    know: ['The region of Hulunbuir is named after it and another lake, Buir.'],
  },
  tai: {
    text: 'Lake Tai is a big, shallow lake between Shanghai and Nanjing.',
    stories: [
      ['The beauty in the boat', 'In the 400s BC the king of Yue, who’d been beaten by the king of Wu, sent him Xi Shi, the loveliest girl in the land, on purpose. She washed silk, and fish were said to forget to swim when they saw her. The king of Wu gave up ruling to look at her, and lost his kingdom. Then, one story says, she went off over Lake Tai in a little boat with Fan Li, the minister who’d found her.'],
    ],
    fits: 'Lake Tai is in the rich rice and silk country south of the Yangtze, with the Grand Canal along its side. Its hairy crabs, white fish and tea with an odd name, Green Snail Spring, are all famous. In May 2007 algae turned it green and two million people in Wuxi couldn’t drink from the tap. It’s a good deal cleaner now. Poyang and Hongze are the other big lakes near by.',
    area: 2250, countries: 'China',
    know: ['Its oddly shaped limestone rocks, called scholars’ stones, are prized in Chinese gardens.', 'Suzhou and Wuxi are on its shores.'],
  },
  hongze: {
    text: 'Hongze Lake is one of China’s largest freshwater lakes, in Jiangsu.',
    stories: [
      ['The city under the lake', 'In 1680 the city of Sizhou went under Hongze Lake for good, walls, temples and all. The emperors had raised the dam a little at a time, so that clear water would wash the Yellow River’s mud away and keep the Grand Canal open for the grain boats. The Ming emperors’ own ancestors were buried there too. Their stone lions and horses came up out of the water in a drought in 1963.'],
    ],
    fits: 'Hongze stands higher than the land to the east of it, behind a wall of stone 40 miles long, begun in AD 200. When floods came the people below had to be sacrificed, or the canal. The Huai, which runs through it, is the line between north and south China, where wheat gives way to rice. Tai is the larger lake to the south.',
    countries: 'China',
    know: ['It grew huge after the Yellow River changed course in 1194 and blocked the Huai River’s way to the sea.'],
  },
  zaysan: {
    text: 'Lake Zaysan is a stretch of the Irtysh, near where Kazakhstan, China and Russia meet.',
    stories: [
      ['The noble lake', 'In 1650 or so Kalmyks came to Lake Zaysan starving, caught fish, and were saved, and so they called it “noble”, the story goes. In the 1860s Russia and China drew the border near it. Chinese and Kazakh fishermen, Cossacks and gold diggers all came. Bones of giant rhinos without horns, the largest animals that ever walked on land after the dinosaurs, have been found near its shore.'],
    ],
    fits: 'Zaysan got much larger in 1960, when a dam lower down the Irtysh, at Bukhtarma, backed the water up into it. The Altai mountains are on one side and the Tarbagatai on the other. China takes water from the Irtysh above it. The river goes on past Semey, where the Soviet Union tested its first atom bomb, to join the Ob in Siberia.',
    area: 1810, countries: 'Kazakhstan',
    know: ['It may be tens of millions of years old, which would make it one of the oldest lakes in the world.'],
  },
  alakol: {
    text: 'Alakol is a salt lake in eastern Kazakhstan, near the Chinese border.',
    stories: [
      ['The wind called Ebi', 'Through the Dzungarian Gate, next to Alakol, blows a wind so strong that it can push over a train. Old Greek writers told of people beyond the north wind, who were always happy, and some think that it was this place that they’d heard of. William of Rubruck, a friar on his way to the Mongol khan in 1253, passed the lake and wrote that no one could cross it for the gale.'],
    ],
    fits: 'Alakol means motley lake in Kazakh. Its black pebbles and salty mud are supposed to cure your skin, and cosmonauts were sent there to get well. Relict gulls, which scientists knew only from one or two stuffed birds, turned out to be nesting on its islands in the 1960s. It was once part of Lake Balkhash, to the west. The Dzungarian mountains stand to the south.',
    area: 2650, countries: 'Kazakhstan',
    know: ['It lies beside the Dzungarian Gate, a windy gap in the mountains where nomads and armies crossed into Asia’s west.'],
  },
  namtso: {
    text: 'Namtso is a salt lake in Tibet, more than 4,700 metres up, and one of the holiest to Tibetans.',
    stories: [
      ['Walking round the sheep', 'In the Tibetan year of the sheep, one in every 12, thousands of people come to walk round Namtso. It takes about ten days or more, and they say that one round then is worth 100,000 at another time. The lake is a goddess, the wife of the snowy mountain, Nyenchen Tanglha, beside it. Long ago hermits walked over the ice to the islands with a winter’s food, and couldn’t leave until the next one.'],
    ],
    fits: 'Namtso is a few hours by road north of Lhasa. The name means heavenly lake, in Tibetan, and in Mongolian it’s Tengri Nor. Nomads graze yaks on the plain. In 1872 or so one of the “pundits”, Indians who spied for Britain disguised as pilgrims and counted their steps on their beads, was the first to map it for outsiders. Siling, further north-west, is now a bit larger.',
    area: 1920, countries: 'China',
  },
  siling: {
    text: 'Siling Co is a salt lake in Tibet, which has overtaken Namtso as the largest in the region.',
    stories: [
      ['The people of the high plain', 'In 2018 archaeologists said that stone tools near here, at Nwya Devu, were 30,000 to 40,000 years old. The place is 4,600 metres up, and nobody had thought that people could live so high so long ago. Tibetans today do well there with a gene that seems to have come from the Denisovans, a lost kind of human, and that helps them in thin air.'],
    ],
    fits: 'Siling is on the Changtang, the huge, cold, empty north of Tibet, where nomads live in black tents of yak hair. Wild asses and Tibetan antelopes come by every year. The antelopes’ wool, shahtoosh, is so fine that a shawl goes through a ring, and they were nearly killed off for it. It’s grown by about half since the 1970s. Namtso is to the south-east.',
    area: 1865, countries: 'China',
    know: ['It’s growing because the glaciers that feed it are melting.'],
  },
  sevan: {
    text: 'Lake Sevan is the largest lake in Armenia and the Caucasus, 1,900 metres up.',
    stories: [
      ['The monks and the poet', 'In 874 Princess Mariam, whose husband had died, founded two churches on Sevan’s island, and monks who’d misbehaved were sent there, with no women, meat or wine. In the 920s King Ashot the Iron is said to have beaten an Arab army from it, in boats. In Soviet times writers had a guest house next door, with a dining room like a flying saucer. The poet Osip Mandelstam stayed there in 1930 and wrote about it, before he was sent to the camps.'],
    ],
    fits: 'Lake Sevan holds most of Armenia’s fresh water. Two others in the old Armenian lands, Van and Urmia, are now in Türkiye and Iran, so it’s the one that’s left. Stalin’s engineers began to drain it for power and farms, and since the 1960s tunnels have been dug to put some water back. Its trout is called ishkhan, the prince. Hundreds of carved stone crosses stand in a graveyard at Noratus.',
    area: 1242, countries: 'Armenia',
  },
  victoria: {
    text: 'Lake Victoria is the largest lake in Africa, and the second largest freshwater lake in the world. The Nile flows out of it.',
    stories: [
      ['Where the Nile begins', 'In August 1858 John Hanning Speke, an English officer, half blind with fever, saw a huge lake and was sure that it was the source of the Nile. His partner, Richard Burton, said that he was guessing. The two were to argue it out in public in Bath in September 1864. The day before, Speke was shot dead by his own gun, climbing a wall. He’d been right.'],
    ],
    fits: 'Lake Victoria is shared by Uganda, Tanzania and Kenya, and about 40 million people live round it. It isn’t in the Great Rift Valley, but in a dip between its two arms, and it’s shallow and not old: it dried up about 17,000 years ago. The British built a railway from the sea to it, and carried ships up in pieces. Kampala, Entebbe and Mwanza are on it.',
    area: 59947, countries: 'Tanzania, Uganda and Kenya',
    know: ['Hundreds of kinds of cichlid fish evolved here. Many died out after Nile perch were put in, in the 1950s.'],
  },
  tanganyika: {
    text: 'Lake Tanganyika is the longest freshwater lake in the world, and the second deepest after Baikal. It lies in the Great Rift Valley.',
    stories: [
      ['The war of Mimi and Toutou', 'In 1915 the Germans had the only warships on Lake Tanganyika. The British sent two motor boats from the Thames, by sea, rail and 150 miles of jungle, dragged by oxen. The commander, Geoffrey Spicer-Simson, wore a skirt, and had been told that he couldn’t call the boats Cat and Dog, so he called them Mimi and Toutou. They won. The film The African Queen came out of it.'],
    ],
    fits: 'Lake Tanganyika is 420 miles long, and is shared by Tanzania, the Democratic Republic of the Congo, Burundi and Zambia. One of the German ships, the Graf von Götzen, was sunk by her own crew, raised, and has carried passengers as the Liemba nearly ever since. Jane Goodall watched the chimpanzees at Gombe, on its shore. It holds nearly a fifth of the world’s fresh water. Its fish are found nowhere else.',
    area: 32900, countries: 'DR Congo, Tanzania, Burundi and Zambia',
    know: ['Stanley met Livingstone on its shore in 1871.', 'Tanzania’s name is made from Tanganyika and Zanzibar.'],
  },
  malawi: {
    text: 'Lake Malawi is a long, deep lake in the Great Rift Valley with more kinds of fish than any other in the world.',
    stories: [
      ['The lake of stars', 'David Livingstone got to the lake in 1859 and asked its name. “Nyasa,” he was told, which just means lake, so he called it Lake Lake. He saw the lights of fishing boats twinkling on it. In his day slave traders took thousands of people a year over it in dhows. A runaway from one of their caravans, James Chuma, was one of the men who carried Livingstone’s body to the coast.'],
    ],
    fits: 'Lake Malawi takes up about a fifth of the country, with Mozambique and Tanzania on the other side, and Tanzania and Malawi don’t agree on where the border runs. Up to 1,000 kinds of cichlid fish, blue, yellow and striped, live in it, and aquariums buy them. The river Shire takes its water to the Zambezi. Tanganyika is the next great lake to the north.',
    area: 29600, countries: 'Malawi, Mozambique and Tanzania',
  },
  turkana: {
    text: 'Lake Turkana is the largest desert lake in the world, salty and green, in the dry north of Kenya.',
    stories: [
      ['Turkana Boy', 'In August 1984 Kamoya Kimeu, a Kenyan with the best eyes in the business, saw a bit of dark skull the size of a matchbox by a dry river. It led to nearly the whole skeleton of a boy of about eight, who’d died about 1.5 million years ago. He was already tall, and long in the leg, built for walking in the heat. The oldest stone tools that we know of, 3.3 million years, are from here too.'],
    ],
    fits: 'Lake Turkana is in the desert in the north of Kenya, with its tip in Ethiopia, and the river Omo brings nearly all its water. A dam upstream has worried people who fish there. It’s full of crocodiles and has volcanoes in the middle. A Hungarian count called it after Prince Rudolf of Austria in 1888, and Kenya renamed it in 1975. Africa’s biggest wind farm is close by.',
    area: 6405, countries: 'Kenya and Ethiopia',
    remember: 'Its nickname is the Jade Sea.',
  },
  albert: {
    text: 'Lake Albert is one of the lakes of the Great Rift Valley, on the border of Uganda and DR Congo. The Nile passes through its northern end.',
    stories: [
      ['The Bakers’ honeymoon', 'Samuel Baker, a rich English hunter, bought his wife. He’d seen Florence, who was about 14 and from Hungary, being sold as a slave in what’s now Bulgaria, and ran off with her. Together they walked to look for the source of the Nile. In March 1864, after she’d lain in a coma for days, they stood over the lake and she tied ribbons on a tree. Queen Victoria wouldn’t have her at court.'],
    ],
    fits: 'Lake Albert is at the north end of the western arm of the Great Rift Valley. The Nile comes in from Lake Victoria by way of Murchison Falls, where the whole river squeezes through a gap seven metres wide. Oil was found under the Ugandan side in 2006, and a heated pipe to the coast of Tanzania is being built. Lake Edward drains into it by the river Semliki.',
    area: 5590, countries: 'Uganda and DR Congo',
    know: ['It was named after Queen Victoria’s husband, who had just died.'],
  },
  mweru: {
    text: 'Lake Mweru lies on the border of Zambia and DR Congo, on the longest arm of the Congo River.',
    stories: [
      ['The gold of Kazembe', 'The kings called Kazembe ruled by Lake Mweru from about 1740 and grew rich on copper, salt and ivory. A Portuguese expedition came in 1798, and found a court with rules for everything and a king covered in blue beads. Livingstone was the king’s guest in 1867. The 19th Mwata Kazembe still dances at a festival every July, in a skirt of yards and yards of cloth.'],
    ],
    fits: 'Lake Mweru is part of the Congo’s longest branch: the Luapula comes in from Bangweulu, and the Luvua goes out. One shore is Zambia’s and the other is the Democratic Republic of the Congo’s, and families live on both. In the 1950s it was so full of fish that they were used as manure, and then they were nearly all caught. Tanganyika is just to the north-east.',
    area: 5120, countries: 'Zambia and DR Congo',
  },
  chad: {
    text: 'Lake Chad is a shallow lake on the edge of the Sahara, where four countries meet. It has shrunk by about 90% since the 1960s.',
    stories: [
      ['The knights of Bornu', 'For over 1,000 years an empire called Kanem-Bornu ruled round Lake Chad, longer than almost any other. In the 1570s its king, Idris Alooma, had soldiers with guns from the Turks, and horses in quilted armour. English travellers who came over the Sahara in 1823 saw such knights, with trumpets twelve feet long. They’d dragged a boat with them, and it had been no use at all.'],
    ],
    fits: 'Lake Chad is shared by Chad, Cameroon, Niger and Nigeria. The river Chari brings most of its water. It’s never been deep, so a little less rain makes a lot more shore, and it’s grown back a bit since the 1980s. The Buduma people live on floating islands with cattle that swim. Boko Haram, a violent Islamist group, has hidden in the reeds since about 2014.',
    area: 2000, countries: 'Chad, Cameroon, Niger and Nigeria',
  },
  tana: {
    text: 'Lake Tana is the largest lake in Ethiopia, and the source of the Blue Nile.',
    stories: [
      ['The Ark on the island', 'The monks of Tana Qirqos say that the Ark of the Covenant, the gold box with the Ten Commandments in it, was hidden on their island for 800 years before it went to the town of Axum. They show you some hollows in the stone where, they say, blood was caught for sacrifices. No women may land. Others of the 37 islands have round churches with saints painted from floor to roof.'],
    ],
    fits: 'Lake Tana is nearly 1,800 metres up in the highlands of Ethiopia, and the Blue Nile leaves it and drops over the falls at Tis Abay, smoking water. Fishermen still use boats of papyrus reeds, as in the pictures in Egypt’s tombs. James Bruce, a Scottish laird, got there in 1770 and went home sure that he’d found the source of the whole Nile. Nobody in London believed his stories.',
    area: 3200, countries: 'Ethiopia',
  },
  kivu: {
    text: 'Lake Kivu is a deep lake in the Great Rift Valley, between Rwanda and DR Congo.',
    stories: [
      ['The lake that could explode', 'On 21 August 1986 Lake Nyos, a small lake in Cameroon, let out a cloud of gas in the night, and 1,700 people and all their cattle were dead by morning. Kivu has the same gas in it, and is over 1,000 times as big, with two million people round it. A big volcano, Nyiragongo, stands next to it. So taking the gas out for power makes everybody safer too.'],
    ],
    fits: 'Lake Kivu is between Rwanda and the Democratic Republic of the Congo, in the western arm of the Great Rift Valley. Goma, on the north shore, was half buried by lava in 2002. In 1994 a million people fled there from Rwanda in a few days. In January 2025 rebels took the city. The Ruzizi river takes its water down to Tanganyika.',
    area: 2700, countries: 'Rwanda and DR Congo',
  },
  edward: {
    text: 'Lake Edward is the smallest of the African Great Lakes, on the border of Uganda and DR Congo.',
    stories: [
      ['The hippos of the lake', 'In the 1950s Lake Edward and its rivers had more hippos than anywhere else in the world, nearly 30,000. Their dung fed the fish. In the wars after 1994 soldiers and hungry people shot them for meat and teeth, and by 2005 there were fewer than 1,000. The fish went too. Rangers of the Virunga park have died looking after those that are left, and there are over 2,000 now.'],
    ],
    fits: 'Lake Edward lies between the Virunga volcanoes and the snowy Ruwenzori. Virunga, on the side of the Democratic Republic of the Congo, is Africa’s oldest national park, from 1925, and Uganda’s Queen Elizabeth park is on the other. A British oil firm gave up its plans to drill here in 2014 after a film about it. The Semliki takes the water to Lake Albert.',
    area: 2325, countries: 'Uganda and DR Congo',
    know: ['Henry Morton Stanley named it after the Prince of Wales, later Edward VII.'],
  },
  bangweulu: {
    text: 'Lake Bangweulu is a shallow lake with vast swamps round it, in northern Zambia.',
    stories: [
      ['Livingstone’s heart', 'On 1 May 1873 David Livingstone’s servants found him dead, on his knees by his bed, in a village by the swamps of Bangweulu. James Chuma and Abdullah Susi buried his heart under a tree. Then they dried his body, wrapped it in bark and sailcloth, and carried it over 1,000 miles to the sea. It took nine months, and ten of them died on the way. He’s in Westminster Abbey.'],
    ],
    fits: 'Bangweulu means where the water meets the sky, and the swamps are so flat that you can’t tell which is which. Tens of thousands of black lechwe, an antelope that lives nowhere else, splash over them. People fish in the wet months from huts on termite mounds. The Luapula runs out of it, to Lake Mweru and the Congo.',
    area: 15100, countries: 'Zambia',
    know: ['Shoebills, tall birds with enormous beaks, live in the swamps.'],
  },
  'mai-ndombe': {
    text: 'Lake Mai-Ndombe is a shallow lake deep in the rainforest of DR Congo.',
    stories: [
      ['King Leopold’s lake', 'From 1885 Leopold II of Belgium owned the Congo himself, and the people round this lake had to bring in wild rubber. Those who didn’t were shot, and soldiers cut off hands to show that they hadn’t wasted bullets. In 1904 Roger Casement, a British consul who’d gone by boat to ask people himself, told the world about it. The king had never set foot there.'],
    ],
    fits: 'Mai-Ndombe is in the west of the Democratic Republic of the Congo, and its water goes by the Fimi and the Kasai to the Congo. In storms the shallow water gets rough, and overloaded boats have sunk with hundreds of people. Bonobos, the gentle cousins of chimpanzees, live in the forest near by. Peat under that forest holds huge amounts of carbon.',
    area: 2300, countries: 'DR Congo',
    know: ['Its name means black water: it’s stained like tea by the forest.'],
  },
  rukwa: {
    text: 'Lake Rukwa is a shallow, soda lake in south-west Tanzania, whose size changes hugely from year to year.',
    stories: [
      ['The gas for party balloons', 'Helium lifts balloons, but it also cools hospital scanners, and it’s running short. In 2016 scientists from Oxford and Durham said that volcanoes near Lake Rukwa had cooked it out of very old rocks. It was the first time that anyone had gone looking for the gas on purpose. Drillers struck some in 2023 and 2024. People there have had hot springs that bubble for as long as they can remember.'],
    ],
    fits: 'Lake Rukwa lies in a side branch of the Great Rift Valley, between Tanganyika and Malawi, and no river leaves it. In some years it’s been one lake, and in others two, or nearly dry. Crocodiles, hippos and thousands of pelicans live in it. The Fipa people on the high ground to the west were famous for smelting iron in towers of clay as tall as a house.',
    area: 5760, countries: 'Tanzania',
  },
  kyoga: {
    text: 'Lake Kyoga is a shallow, weedy lake with many arms in the middle of Uganda. The Nile flows through it on the way from Lake Victoria to Lake Albert.',
    stories: [
      ['The floating islands', 'In 1998, after very heavy rain, great rafts of papyrus broke loose and drifted down Lake Kyoga until they blocked the way out. The water rose, and thousands of people lost their homes. Egypt, which cares about anything that happens on the Nile, sent machines to clear it. People do live on some of the floating islands, and light their stoves on a bed of mud.'],
    ],
    fits: 'Lake Kyoga is a stretch where the Nile spreads out over old valleys, between Lake Victoria and Murchison Falls. It had a fleet of steamers in the 1920s that took cotton to the railway, until it all rusted. In the 1950s and 60s Nile perch were put in here as well, and ate the small fish. The Langi live to the north of it and the Baganda to the south-west.',
    area: 1720, countries: 'Uganda',
    know: ['Few parts of it are more than four metres deep.'],
  },
  abaya: {
    text: 'Lake Abaya is a lake in the Great Rift Valley in southern Ethiopia, coloured red by its mud.',
    stories: [
      ['Crocodile market', 'Where the river Kulfo meets the next lake, Chamo, dozens of crocodiles up to six metres long lie in the sun, and people call it the crocodile market. They’re said to be so well fed on fish that they hardly notice you. Fishermen on Abaya go out on rafts of light ambatch wood, with their feet in the water. The Dorze, who live on the hills above, weave houses out of bamboo like tall beehives.'],
    ],
    fits: 'Lake Abaya is one of a row of lakes in the Great Rift Valley in Ethiopia, each a different colour. An Italian explorer called it Margherita, after his queen, in the 1890s. The ridge between it and Chamo has a national park with zebras and a forest fed by 40 springs, and gives Arba Minch, the town above, its name. Tana, in the highlands, is much larger.',
    area: 1162, countries: 'Ethiopia',
    know: ['A strip of land called the Bridge of God is all that divides it from Lake Chamo.'],
  },
  superior: {
    text: 'Lake Superior is the largest freshwater lake in the world by area, and the biggest, coldest and deepest of the Great Lakes.',
    stories: [
      ['The Edmund Fitzgerald', 'On 10 November 1975 the Edmund Fitzgerald, a ship as long as two football pitches, was crossing with 26,000 tons of iron ore for the car factories of Detroit, in waves of eight metres. “We are holding our own,” her captain, Ernest McSorley, said on the radio. Minutes later she was gone, with all 29 men. She was in two pieces on the bottom. A church in Detroit rang its bell 29 times.'],
    ],
    fits: 'Lake Superior is the top step of the Great Lakes, and spills into Lake Huron at Sault Ste. Marie, through locks. It’s as big as Austria. The Ojibwe, who call it Gichigami, great sea, went round it in birch bark canoes, and people were digging copper on its shore 6,000 or more years ago. Longfellow’s poem Hiawatha is set by it. The water’s so cold that it hardly ever gives up its dead.',
    area: 82103, countries: 'United States and Canada',
    know: ['It could hold all the other Great Lakes put together.'],
    remember: 'HOMES gives you the five Great Lakes: Huron, Ontario, Michigan, Erie, Superior.',
  },
  huron: {
    text: 'Lake Huron is the second largest of the Great Lakes, between Michigan and Ontario.',
    stories: [
      ['The Great Lakes storm', 'From 7 to 10 November 1913 a blizzard with hurricane winds hit Lake Huron and its neighbours. Eight big ships went down on Huron in one night, some with everyone on board, and over 250 people died in all. Bodies washed up in the wrong ships’ life jackets. One wreck lay floating upside down, and for days the papers called it “the mystery ship”.'],
    ],
    fits: 'Lake Huron takes in the water of Superior and Michigan and sends it on to Erie. The French got here in 1615, before they’d seen the others, and called it the freshwater sea. The Huron, or Wendat, people grew maize by Georgian Bay, and were scattered in 1649 by war with the Iroquois. Stone circles or walls on its bed, from when it was dry, may have been for hunting caribou.',
    area: 59570, countries: 'United States and Canada',
    know: ['It has the largest island in any lake in the world, Manitoulin, which has lakes of its own.'],
    remember: 'HOMES gives you the five Great Lakes: Huron, Ontario, Michigan, Erie, Superior.',
  },
  michigan: {
    text: 'Lake Michigan is the only one of the Great Lakes entirely in the United States. Chicago and Milwaukee are on it.',
    stories: [
      ['The river that ran backwards', 'Chicago got its water from Lake Michigan and emptied its drains into it. People kept getting ill. So the city dug a canal 28 miles long, and in January 1900 made its own river turn round and run away from the lake. The people of St Louis, downstream, went to court. Every March the river’s dyed green, for St Patrick’s Day.'],
    ],
    fits: 'Lake Michigan points down into the farm country, so that’s where grain, timber and cattle came to meet the ships, and Chicago grew up faster than any city before it. In July 1915 the steamer Eastland rolled over beside the quay there with a works outing on board, and 844 people were killed. Lake Huron is at the same level, and the two join at the top. Mountains of dunes stand on the other side.',
    area: 57757, countries: 'United States',
    remember: 'HOMES gives you the five Great Lakes: Huron, Ontario, Michigan, Erie, Superior.',
  },
  'great-bear': {
    text: 'Great Bear Lake is the largest lake entirely in Canada, on the Arctic Circle. It’s frozen for more than half the year.',
    stories: [
      ['The village of widows', 'In the 1930s and 40s Dene men carried sacks of uranium ore on their backs at Port Radium, on Great Bear Lake, for a few dollars a day. Nobody told them what it was. The village elder had long before said that he’d dreamed of a stick from the sky that burned a people far away. In 1998 ten Dene went to Hiroshima to say that they were sorry.'],
    ],
    fits: 'Great Bear Lake is the largest inside Canada, and one of the cleanest anywhere, and the Dene of Délı̨nę run their own affairs there. John Franklin, the polar explorer, spent the winter of 1825 on it, and his men played a kind of hockey on the ice. Lake trout of over 70 pounds have been caught. Great Slave Lake is to the south, and both drain into the Mackenzie.',
    area: 31153, countries: 'Canada',
    remember: 'Great Bear is north of Great Slave.',
  },
  'great-slave': {
    text: 'Great Slave Lake is the deepest lake in North America, at 614 metres. The city of Yellowknife is on it.',
    stories: [
      ['Gold and strike', 'In 1934 Johnny Baker found gold by Great Slave Lake, and the town of Yellowknife was nailed together out of planks. In September 1992, in a bitter strike at the Giant mine, a miner called Roger Warren put a bomb on the track underground and killed nine men who’d gone to work. The mines are shut. Then diamonds were found, further north, and lorries go to them over the ice.'],
    ],
    fits: 'Great Slave Lake is fed by the Slave river from the south, and starts the Mackenzie, which goes to the Arctic. Samuel Hearne walked over it in 1771 with Matonabbee, a Chipewyan guide, and wrote that you could hear the northern lights. It’s one of the best places to see them. People live in painted houseboats in the bay at Yellowknife. Great Bear Lake is the next to the north.',
    area: 27200, countries: 'Canada',
    know: ['It’s named after the Slavey people, not after slavery.', 'In winter an ice road runs across a bay of it, from Yellowknife to the village of Dettah.'],
    remember: 'Great Slave is south of Great Bear.',
  },
  erie: {
    text: 'Lake Erie is the shallowest and southernmost of the Great Lakes. It empties over Niagara Falls.',
    stories: [
      ['“We have met the enemy”', 'On 10 September 1813 Oliver Perry, an American captain of 28, fought six British ships with nine that he’d had built from green wood in the forest. His flagship was shot to pieces. He was rowed to another with his flag under his arm, and won in 15 minutes. “We have met the enemy and they are ours,” he wrote on the back of an old envelope.'],
    ],
    fits: 'Lake Erie comes between Huron and the Niagara Falls, and being shallow it’s warm, stormy and full of fish. The Erie Canal joined it to New York in 1825, and made that city rich. In winter whole streets of houses by the shore get coated in ice from the spray. The fire on the Cuyahoga helped to give America its clean water law. Ontario is next, 99 metres lower down.',
    area: 25667, countries: 'United States and Canada',
    remember: 'HOMES gives you the five Great Lakes: Huron, Ontario, Michigan, Erie, Superior.',
  },
  winnipeg: {
    text: 'Lake Winnipeg is a large, shallow lake in Manitoba, all that’s left, with its neighbours, of a vast lake from the end of the ice age.',
    stories: [
      ['Little Iceland', 'In October 1875 over 200 Icelanders, driven out by volcanoes and hunger, came down the Red River in flat boats and landed on a beach by Lake Winnipeg. They called it Gimli, the home of the blessed in Norse myth. The first winter was terrible, and smallpox came in the second. But they had their own newspaper and laws there, and every August there’s an Icelandic festival, with Vikings.'],
    ],
    fits: 'Lake Winnipeg is what’s left of Lake Agassiz, which was bigger than all the Great Lakes together and drained so fast at the end of the ice age that it may have changed the weather in Europe. Rivers from the Rockies to Ontario meet in it, and the Nelson takes the water to Hudson Bay. Waves get up quickly because it’s shallow. Winnipegosis and Manitoba are on its west side.',
    area: 24514, countries: 'Canada',
    know: ['Its name comes from the Cree for muddy water.'],
    remember: 'The city of Winnipeg is about 40 miles south of it, not on it.',
  },
  ontario: {
    text: 'Lake Ontario is the smallest of the Great Lakes by area, and the last before the sea. Toronto is on it.',
    stories: [
      ['The ship in the ice', 'On an August night in 1813 two American warships, the Hamilton and the Scourge, sank in a squall in five minutes. Ned Myers, one of the crew, told the writer James Fenimore Cooper how he’d got out. In 1973 they were found, 90 metres down, sitting upright, with cutlasses over the guns and a carved lady at the bow, just as they’d been.'],
    ],
    fits: 'Lake Ontario gets the water of all the other Great Lakes, over Niagara Falls, and the St Lawrence takes it to the sea. The Haudenosaunee, or Iroquois, nations lived south of it, and their union, with its great law, was made on Onondaga Lake near by. After the American war people who’d stayed loyal to the king settled on the north side. Kingston was Canada’s first capital.',
    area: 19011, countries: 'United States and Canada',
    know: ['Its name is an Iroquoian word for great lake or beautiful lake, and the province took its name from it.'],
    remember: 'HOMES gives you the five Great Lakes: Huron, Ontario, Michigan, Erie, Superior.',
  },
  nicaragua: {
    text: 'Lake Nicaragua is the largest lake in Central America. Two volcanoes joined by a strip of land make an island in it, Ometepe.',
    stories: [
      ['The pirates of the lake', 'Granada, on Lake Nicaragua, seemed safe from the sea. In 1665 Henry Morgan and his men went 100 miles up the San Juan river in canoes, hiding by day, and robbed it. In 1762 Rafaela Herrera, who was 19, held a fort on the river against the British after her father had died, and fired the gun herself. In 1855 an American, William Walker, took the city with 60 men and made himself president.'],
    ],
    fits: 'Lake Nicaragua is so big that the Spanish called it the sweet sea. It’s only 12 miles from the Pacific, and gold hunters on their way to California went over it by steamer. In 2013 a Chinese businessman promised a canal, and nothing came of it. Old stone figures stand on Ometepe and Zapatera. The poet and priest Ernesto Cardenal had a community of painters on the Solentiname islands.',
    area: 8264, countries: 'Nicaragua',
    know: ['Bull sharks swim up a river into it from the Caribbean.', 'More than once it was nearly made part of a canal between the oceans, before Panama was chosen.'],
  },
  athabasca: {
    text: 'Lake Athabasca is a long lake on the border of Alberta and Saskatchewan.',
    stories: [
      ['Uranium City', 'In 1952 uranium was found north of Lake Athabasca, and a town went up overnight, with a school called Candu High, after a kind of nuclear reactor. It had 5,000 people in 1981. In December of that year the company said that the mine would shut in six months. Almost everyone left, with the curtains still up. Fewer than 100 people live there.'],
    ],
    fits: 'Lake Athabasca gets the Athabasca river, which comes past the oil sands, and the people of Fort Chipewyan at the end of the lake worry about what’s in the water. That’s the oldest settlement in Alberta, a fur post from 1788, and Alexander Mackenzie set off from it to look for the Pacific. One of the largest freshwater deltas in the world is there, with bison. The Slave takes the water north.',
    area: 7849, countries: 'Canada',
  },
  reindeer: {
    text: 'Reindeer Lake is a lake on the border of Saskatchewan and Manitoba, with a ragged shore and thousands of islands.',
    stories: [
      ['The lonely mapmaker', 'In 1796 David Thompson, a Welsh orphan who’d been sent to the fur trade at 14, came through Reindeer Lake with two young Dene guides. Their canoe went over a waterfall, and they nearly starved. He went on to walk and paddle 55,000 miles, and to map a fifth of the continent, with his wife, Charlotte, who was half Cree. He died blind and poor.'],
    ],
    fits: 'Reindeer Lake drains south into the Churchill river. Cree and Dene people live round it, at Southend and Kinoosao and Brochet. Each of its 5,000 or so islands could be your own, and people fly in to fish for pike and trout. Caribou, which are the same animal as reindeer, used to come this far south each winter in huge herds. Wollaston Lake is close by to the west.',
    area: 6650, countries: 'Canada',
    know: ['One deep, round bay in it was made by a meteorite about 99 million years ago.'],
  },
  nettilling: {
    text: 'Nettilling Lake is a cold, flat lake on Baffin Island.',
    stories: [
      ['The man who lived like the Inuit', 'In 1883 Franz Boas, a young German, went to Baffin Island to map it. He lived with Inuit families, ate raw seal, and wrote that he couldn’t see what made his own friends any better. He’d heard of a great lake inland, and tried and failed to get to its far side by dog sled. He went on to teach a generation in New York that no race is above another.'],
    ],
    fits: 'Nettilling is on Baffin Island, in Nunavut, just by the Arctic Circle, and it’s frozen most of the year. Its water runs west to Foxe Basin. The plain round it is where most of the world’s blue-phase snow geese raise their chicks. Its name’s from the Inuktitut for ringed seal, as seals swim up the river to it. Amadjuak, the next largest, drains into it.',
    area: 5542, countries: 'Canada',
  },
  winnipegosis: {
    text: 'Lake Winnipegosis is a long lake in Manitoba, west of Lake Winnipeg.',
    stories: [
      ['Salt springs', 'On the shore of Lake Winnipegosis salt water bubbles out of the ground and leaves white flats. From the 1820s Métis families, whose parents were French or Scottish and Cree, boiled it down in iron pans. Thirty gallons or so made a bushel of salt, which kept the buffalo meat of the whole Red River settlement. Monkman’s Salt Springs was one of the first factories in western Canada.'],
    ],
    fits: 'Lake Winnipegosis is the most westerly of Manitoba’s three big lakes, and drains into Lake Manitoba. Fur traders carried their canoes over the short strip of land between it and Cedar Lake, and that was the main road west. Later there was a winter fishery, with teams of horses hauling pickerel over the ice to the railway. Dauphin, to the south, has a big Ukrainian festival.',
    area: 5370, countries: 'Canada',
    know: ['Its name means little muddy water: it’s Lake Winnipeg’s name with a small ending.'],
  },
  nipigon: {
    text: 'Lake Nipigon is a lake in Ontario that flows into Lake Superior, and is sometimes called the sixth Great Lake.',
    stories: [
      ['Rock paintings', 'On a cliff where the Nipigon river leaves are red figures, painted by the Ojibwe with ochre and fish oil. One is a little man with horns who’s in many of their stories, a maymaygwayshi, who lives in the rock and steals fish. In the 1920s the painters called the Group of Seven came to this coast for its bare hills, and made Canadians look at their own country.'],
    ],
    fits: 'Lake Nipigon is due north of Lake Superior and drains into it. It’s cold, deep and dotted with islands, and it has black sand beaches. Woodland caribou live on some of the islands. In the 1940s a whole river, the Ogoki, that used to go to Hudson Bay was turned round into it to make more electricity. So water that once ran to the Arctic now goes over Niagara.',
    area: 4848, countries: 'Canada',
    know: ['The largest brook trout ever caught came from the river below it in 1915.'],
  },
  manitoba: {
    text: 'Lake Manitoba is the third of Manitoba’s big lakes, south of Winnipegosis. The province is named after it.',
    stories: [
      ['The flood by choice', 'In May 2011 the Assiniboine river was in flood, and to save the city of Winnipeg the province sent the water into Lake Manitoba by a ditch. The lake rose so far that beach houses were smashed, and farms went under. About 2,000 people from First Nations by the shore had to leave, and some couldn’t go home for six years or more. A new channel to drain it has been argued about since.'],
    ],
    fits: 'Lake Manitoba gets the water of Winnipegosis and sends it to Lake Winnipeg by the Dauphin river. Delta Marsh, at its south end, is one of the best places for ducks in North America, and Clark Gable came to shoot there. In 1870 Louis Riel, the leader of the Métis, chose the name of the lake for the new province, as “the country of the god who speaks”.',
    area: 4624, countries: 'Canada',
    know: ['The name probably means the narrows of the Great Spirit, from the noise the waves made on the rocks.'],
  },
  'great-salt': {
    text: 'The Great Salt Lake is the largest salt lake in the Western Hemisphere, beside Salt Lake City in Utah. It’s shrinking fast.',
    stories: [
      ['The miracle of the gulls', 'In 1847 the Mormons, thrown out of one place after another, came over the mountains to the Great Salt Lake, and Brigham Young said, “This is the place.” The next spring crickets came down to eat their first crops. They prayed, and gulls flew in from the lake and ate the crickets. California’s gull is Utah’s state bird, and there’s a gold one on a column in Salt Lake City.'],
    ],
    fits: 'The Great Salt Lake has rivers going in and none coming out, so everything that they carry stays. Brine shrimps love it, and millions of birds love the shrimps. A railway bank across it has made one half pink and the other blue. In 1970 Robert Smithson built a spiral of black rock out into it, one of the best known works of land art. In 2022 it was the lowest that it’s ever been.',
    area: 2460, countries: 'United States',
    know: ['People float in it like corks.', 'It’s what’s left of a much bigger lake from the ice age, whose dry bed is the Bonneville Salt Flats.'],
  },
  woods: {
    text: 'The Lake of the Woods has more than 14,000 islands, and lies where Ontario, Manitoba and Minnesota meet.',
    stories: [
      ['The angle that came out wrong', 'In 1783 Britain and America agreed that their border would go from the north-west corner of this lake due west to the Mississippi. But the map was wrong, and the Mississippi’s to the south. So the line had to turn sharp left, and cut off a chunk of land with about 120 people. To go to the rest of Minnesota by road they’ve got to go through Canada, and used to ring customs from a phone box.'],
    ],
    fits: 'The Lake of the Woods was on the fur traders’ canoe road from Lake Superior to the west, and a son of the explorer La Vérendrye was killed here with 20 others in 1736. Its water goes on to Lake Winnipeg. Every summer walleye fishermen, and pelicans, turn up from all over. The rocks on the Canadian side are some of the oldest on the continent, and have Ojibwe paintings.',
    area: 4350, countries: 'Canada and the United States',
  },
  dubawnt: {
    text: 'Dubawnt Lake is a remote lake on the treeless land of Nunavut. It’s icy for most of the year.',
    stories: [
      ['Snow in September', 'In 1955 a party of young Americans canoed north past Dubawnt Lake, led by a teacher, Arthur Moffatt, who thought that you shouldn’t hurry in the wild. They ran out of time and food. On 14 September they went over a rapid without looking, into icy water, and he died of cold. One of them, George Grinnell, wrote it down 40 years later as A Death on the Barrens.'],
    ],
    fits: 'Dubawnt Lake is in the Barrens, the empty land west of Hudson Bay, where no tree grows. A herd of caribou in hundreds of thousands walks past it. The Inuit who lived inland here were starving in the 1950s, when the caribou didn’t come, and the government moved them. Joseph Tyrrell, the man who found Alberta’s dinosaurs, was the first to map it, in 1893. The Thelon takes its water east.',
    area: 3833, countries: 'Canada',
    know: ['An ice sheet left hundreds of long ridges in the ground near it, all pointing the same way.'],
  },
  amadjuak: {
    text: 'Amadjuak Lake is the second largest lake on Baffin Island. It drains into the largest, Nettilling.',
    stories: [
      ['The camp by the lake', 'For thousands of years people have come inland to Amadjuak in summer to hunt caribou, and put stones up in lines to look like men, to scare the herd towards the hunters. Such a stone man is called an inuksuk, and one is on Nunavut’s flag. In 1921 a firm brought reindeer and Sámi herders from Norway to this part of Baffin Island to start farms. There was the wrong kind of moss, and it failed.'],
    ],
    fits: 'Amadjuak is in the south of Baffin Island, inland from Kinngait, or Cape Dorset. The artists there, such as Kenojuak Ashevak, who drew the owl on Canada’s stamps, grew up in camps near by. The lake’s low and bare all round, and full of char. Its water goes to Nettilling, to the north, and then to Foxe Basin.',
    area: 3115, countries: 'Canada',
  },
  wollaston: {
    text: 'Wollaston Lake is a lake in north-east Saskatchewan.',
    stories: [
      ['Two ways out', 'Peter Fidler, a fur trader, noticed in 1807 that a river ran out of each side of Wollaston Lake. You could, if you had the time, go from it by canoe to Hudson Bay in the east or to the Arctic in the north. It was then forgotten for years. He’d a sense of humour, and left all his money to whoever was his heir in 1969, and lawyers never found it.'],
    ],
    fits: 'Wollaston Lake is in the far north of Saskatchewan. One river goes to Reindeer Lake and the Churchill, and the other to Lake Athabasca. The Dene of Hatchet Lake live on it. Since the 1970s some of the world’s richest uranium has been dug at Rabbit Lake, on its west side, and people blocked the road for days in 1985 to stop it. It was named after a rich friend of the explorer John Franklin.',
    area: 2681, countries: 'Canada',
  },
  iliamna: {
    text: 'Iliamna Lake is the largest lake in Alaska.',
    stories: [
      ['Gold or salmon', 'More wild red salmon come up to Iliamna and its rivers than to anywhere else in the world, 50 million or more in a good year. In 1988 a huge field of gold and copper was found just above it, called Pebble. Fishermen, chefs and the Yup’ik and Dena’ina people have fought the mine for 20 years. In 2023 the American government said no. The company is still in court.'],
    ],
    fits: 'Lake Iliamna is at the top of the Alaska Peninsula, with volcanoes behind it, and drains west to Bristol Bay. The monster that people have seen from planes, long and grey, may be a white sturgeon. The seals, a few hundred, stay all winter and breathe through cracks in the ice. Villages round it, such as Newhalen and Kokhanok, can be reached only by air or water.',
    area: 2622, countries: 'United States',
  },
  maracaibo: {
    text: 'Lake Maracaibo is a huge, brackish bay in north-west Venezuela, joined to the sea by a narrow gap. Some call it a lake and some don’t.',
    stories: [
      ['The gusher', 'On 14 December 1922 a well called Barroso No. 2, at Cabimas, blew out, and a black column 40 metres high rained oil on the roofs for nine days. People brought out a statue of Saint Benedict, and it stopped. Within six years Venezuela sold more oil abroad than any other country. A forest of drilling towers stood in the lake. It’s now a mess of leaks that you can see from space.'],
    ],
    fits: 'Lake Maracaibo is where the first Europeans, in 1499, saw houses standing in the water, and Amerigo Vespucci was with them. Henry Morgan got his ships out past the Spanish guns here in 1669 with a boat full of gunpowder and dummies of wood. The flashes of the Catatumbo lightning, at the south end, helped sailors to find their way. A bridge over five miles long crosses its mouth.',
    area: 13512, countries: 'Venezuela',
    know: ['It’s one of the oldest and richest oilfields in the world.'],
  },
  patos: {
    text: 'The Lagoa dos Patos is the largest lagoon in Brazil, in the far south, behind a long bar of sand.',
    stories: [
      ['The ragamuffins’ boats', 'In 1839 the rebels of Brazil’s far south, called the Ragamuffins, were shut inside the Lagoa dos Patos by the emperor’s navy. An Italian, Giuseppe Garibaldi, had two ships put on huge wheels and dragged 50 miles overland to the sea by 200 oxen. One soon sank. On the coast he saw a young woman through his telescope and went to tell her that she must be his. Anita fought beside him for ten years.'],
    ],
    fits: 'The Lagoa dos Patos, the lagoon of the ducks, is about 170 miles long. The gauchos of the plain round it sent their dried beef from the port of Rio Grande, and it was cooked by slaves at Pelotas. In May 2024 the worst floods in its history backed up the water, and put the airport of Porto Alegre under for weeks. The Lagoa Mirim joins it from the south.',
    area: 10200, countries: 'Brazil',
    remember: 'Its name is often said to mean lagoon of the ducks.',
  },
  titicaca: {
    text: 'Lake Titicaca is the largest lake in South America by the water it holds, 3,812 metres up in the Andes.',
    stories: [
      ['The first Inca', 'The Incas said that the Sun rose from a rock on an island in Lake Titicaca after a great flood. His children, Manco Cápac and Mama Ocllo, walked north from there with a golden rod, until it sank into the ground at Cusco. There were cities before them. At Tiwanaku, by the lake, people had cut a gate from one ten-ton stone centuries before the Incas. Divers have found little gold llamas on the bottom.'],
    ],
    fits: 'Lake Titicaca lies between Peru and Bolivia, and 3,812 metres is so high that you’re out of breath tying your shoes. In 1862 a British steamship, the Yavari, was carried up from the sea in 2,766 pieces by mules, and took eight years to get there. The potato was first grown near by. A giant frog lives in it. Its water goes to Poopó, what’s left of it, and never reaches the sea.',
    area: 8372, countries: 'Peru and Bolivia',
    know: ['The Uros people live on it on islands made of reeds.', 'Bolivia keeps its navy here, though it has no coast.'],
  },
  mirim: {
    text: 'The Lagoa Mirim is a lagoon on the border of Brazil and Uruguay, joined by a channel to the Lagoa dos Patos.',
    stories: [
      ['The bay of the treaties', 'For nearly 200 years Spain and Portugal fought over the land round this lagoon, and the local Charrúa and Minuano people were killed by both. Brazil had the whole of the water to itself until 1909. Then its foreign minister, the Baron of Rio Branco, gave Uruguay half of it without being asked. Uruguay was so surprised that it named streets after him, and a town.'],
    ],
    fits: 'The Lagoa Mirim is half Brazil’s and half Uruguay’s. Most of its shore is rice fields and cattle now, with capybaras and black-necked swans. Between it and the sea is a long, windy beach, one of the longest in the world. The river São Gonçalo joins it to the Lagoa dos Patos, and a gate there keeps the salt out.',
    area: 3750, countries: 'Brazil and Uruguay',
    know: ['Its name is from the Tupi for small.'],
  },
  'mar-chiquita': {
    text: 'Mar Chiquita is a salt lake on the plains of central Argentina. Its size changes a great deal.',
    stories: [
      ['The grand hotel', 'The Gran Hotel Viena went up at Miramar, on Mar Chiquita, between 1940 and 1945, with its own power station, marble and French wine. A German businessman built it for his family’s health. It shut a few months after it opened. Stories say that Nazis on the run stayed there. In 1977 the lake came up and drowned most of the town, and the hotel stands empty on the edge.'],
    ],
    fits: 'Mar Chiquita, the little sea, is the largest salt lake in South America. Rivers come in and none leave. Phosphorus and salt in the mud drew people to it for their aches from about 1900. When it’s low, salt storms blow over the farms, and when it’s high the flamingos have to move. It’s been a national park since 2022. Córdoba is the nearest big city.',
    area: 2000, countries: 'Argentina',
    know: ['Thousands of flamingos live on it.'],
    remember: 'Its name means little sea.',
  },
  'general-carrera': {
    text: 'Lake General Carrera is the deepest lake in South America after O’Higgins, in Patagonia. The Argentines call their side Lake Buenos Aires.',
    stories: [
      ['The hermit country', 'Lucas Bridges, whose father was a missionary in Tierra del Fuego, tried to run sheep near here in the 1920s, and took their wool out over a gorge on a wire. Then, in 1991, a volcano called Hudson dropped so much ash that a million sheep died. Douglas Tompkins, who’d founded The North Face, and his wife, Kris, bought up the old farms and gave them to Chile as a park in 2018.'],
    ],
    fits: 'Lake General Carrera is half in Chile and half in Argentina, where it’s called Buenos Aires, and it’s the second largest lake in South America after Titicaca. The Baker, the biggest river in Chile, comes out of it, bright blue. The sun shines enough on the shore for cherries, with glaciers just behind. The Cave of the Hands, stencilled 9,000 years ago, is a day’s drive east.',
    area: 1850, countries: 'Chile and Argentina',
    know: ['The Marble Caves on its shore are swirling blue and white, carved by the waves.'],
  },
  argentino: {
    text: 'Lago Argentino is the largest lake entirely in Argentina. The Perito Moreno Glacier ends in it.',
    stories: [
      ['The glacier that breaks', 'The Perito Moreno Glacier moves two metres a day, and is three miles across. When it closes off an arm of Lago Argentino the water behind it can go up 20 metres or more. It cuts a tunnel under the ice, and at last the roof falls in with a roar. Crowds wait for days. In 1939 the navy tried to bomb it open, because farms were being flooded, and the bombs just stuck.'],
    ],
    fits: 'Lago Argentino is in the south of Patagonia, and El Calafate, on its shore, is named after a berry: if you eat it, they say, you’ll come back. The glaciers come down from the third largest sheet of ice in the world. In 1921 soldiers shot hundreds of farm workers near by, who’d been on strike. Viedma is the next lake north and drains into it, and the Santa Cruz river goes to the Atlantic.',
    area: 1415, countries: 'Argentina',
  },
  viedma: {
    text: 'Lago Viedma is a long lake in Patagonia, fed by a glacier of the same name.',
    stories: [
      ['The mountain that nobody believed', 'In 1952 Lionel Terray and Guido Magnone, two Frenchmen, were first up Fitz Roy, near Lake Viedma. The real quarrel is about the needle next to it, Cerro Torre. In 1959 an Italian, Cesare Maestri, said that he’d done it with Toni Egger, who’d been killed on the way down with the camera. Nobody’s ever found a trace of them above the bottom part. In 1970 he went back with a drill.'],
    ],
    fits: 'Lake Viedma was named after a Spaniard, Antonio de Viedma, who rode there in 1782. A huge glacier breaks off into its western end. The Tehuelche called Fitz Roy the smoking mountain, for the cloud on it, and a clothes company called Patagonia uses its outline. El Chaltén was founded only in 1985, to beat Chile to the land. The water goes on to Lago Argentino.',
    area: 1193, countries: 'Argentina',
  },
  ohiggins: {
    text: 'Lake O’Higgins is the deepest lake in the Americas, at 836 metres, in the far south of Patagonia.',
    stories: [
      ['The border walk', 'You can walk from Chile to Argentina from the end of this lake. The road stops at Villa O’Higgins, where about 600 people live. Then there’s a boat, a track through a forest, a policeman who stamps your passport in a hut, and another lake. In 1965 there was a fight over the Laguna del Desierto near by, and a Chilean policeman, Hernán Merino, was shot. A court gave the place to Argentina in 1994.'],
    ],
    fits: 'Lake O’Higgins has eight arms like a splash, half of them in each country. Glaciers from the Southern Patagonian ice drop bergs into it. Bernardo O’Higgins never saw it. His father, Ambrose, was a boy from County Sligo who rose to be viceroy of Peru. The river Pascua runs out to the Pacific, and a plan to dam it and the Baker was given up in 2014 after huge marches.',
    area: 1013, countries: 'Chile and Argentina',
    know: ['On the Argentine side it’s Lake San Martín, after their own hero.'],
  },
  poopo: {
    text: 'Lake Poopó is a shallow salt lake on the high plain of Bolivia. In 2015 it dried up almost completely.',
    stories: [
      ['The people of the water', 'The Uru say that they were there before the Sun. They lived on Lake Poopó in reed boats, on fish and birds’ eggs, and never farmed. By December 2015 it was a plain of cracked mud with boats lying on it. The rivers had been taken for fields and mines, and it was a hot, dry year. Now they work in salt mines or have gone to the city. About 600 are left by the shore.'],
    ],
    fits: 'Lake Poopó gets what water Titicaca can spare, down the river Desaguadero. It’s never more than a few metres deep, and has dried up before, and a bit came back later. The silver and tin mines of Oruro, whose carnival devils are famous, sent their waste into it. Further south are the great salt flats of Uyuni, which show what may become of it.',
    area: 1000, countries: 'Bolivia',
  },
  llanquihue: {
    text: 'Lake Llanquihue is a lake in southern Chile with the perfect cone of the Osorno volcano on its shore.',
    stories: [
      ['Kuchen under the volcano', 'Chile wanted farmers in its wet southern forest, and in 1852 Vicente Pérez Rosales brought German families to Lake Llanquihue. To clear a way he paid a man called Pichi Juan to set fire to the trees, and it burned for three months. The Mapuche and Huilliche people weren’t asked. Now there are wooden churches, cakes called kuchen in every café, and a music week at Frutillar.'],
    ],
    fits: 'Lake Llanquihue is the second largest in Chile. Osorno stands over it like Mount Fuji, and Charles Darwin saw it erupt in January 1835. Its neighbour Calbuco blew up without a warning in April 2015. Monte Verde, close to the south, has traces of people from 14,500 years ago, which changed what we know about how America was settled. The river Maullín takes its water to the Pacific.',
    area: 871, countries: 'Chile',
  },
  'nahuel-huapi': {
    text: 'Nahuel Huapi is a deep blue lake in the Andes. The ski resort of Bariloche is on it.',
    stories: [
      ['Butch Cassidy’s neighbour', 'In about 1901 three Americans, Butch Cassidy, the Sundance Kid and Etta Place, bought a ranch at Cholila, south of here, and were good neighbours until the law caught up. Another settler was the scientist Ronald Richter, who told President Perón in 1951 that he’d made power like the Sun’s in a secret laboratory on Huemul island. Argentina announced it to the world. It wasn’t true.'],
    ],
    fits: 'Nahuel Huapi means island of the jaguar in the Mapuche language. Perito Moreno, an explorer, gave Argentina the land round it in 1903, and that was the start of its national parks. Bariloche looks like a Swiss town, and is famous for chocolate. Erich Priebke, a Nazi officer, ran a delicatessen there until a television crew found him in 1994. Its water runs to the Atlantic by the Limay.',
    area: 530, countries: 'Argentina',
    know: ['It’s in Argentina’s oldest national park.', 'Like Loch Ness, it’s supposed to have a monster: Nahuelito.'],
  },
  'colhue-huapi': {
    text: 'Colhué Huapi is a very shallow lake in Patagonia, next to Lago Musters.',
    stories: [
      ['The Welsh and the wind', 'Welsh settlers came to Patagonia in 1865 to keep their language, and grew wheat by the river Chubut, north of here. Some of their grandchildren went on to Sarmiento, by these lakes, with Boers who’d left South Africa in 1902 so as not to live under the British. The Boers dug for water at Comodoro Rivadavia, on the coast, and in 1907 the government’s drill struck oil.'],
    ],
    fits: 'Colhué Huapi means red island or place, in the Mapuche language. It gets what’s left of the river Senguer after Lago Musters and the farms have taken theirs, and is hardly two metres deep. Since about 2016 it’s been mostly dust, which blows as far as the sea. A forest of trees turned to stone, 65 million years old, lies to the south of it.',
    area: 810, countries: 'Argentina',
  },
  musters: {
    text: 'Lago Musters is a lake in Patagonia that supplies water to the oil city of Comodoro Rivadavia.',
    stories: [
      ['At home with the Patagonians', 'George Musters, a naval officer, landed at Punta Arenas in 1869 with a guanaco cloak and a lasso and asked to go along with the Tehuelche. For a year he rode with them 1,700 miles, ate ostrich eggs, and danced in feathers when he had to. He wrote that they were kind to their wives and never hit a child. He died at 37, just before he was to be consul in Mozambique.'],
    ],
    fits: 'Lago Musters is next to Colhué Huapi, but far deeper, and it’s fed by the river Senguer from the Andes. About 90 miles of pipe take its water to 300,000 or more people on the dry coast. The Argentine explorer Francisco Moreno named it. The town of Sarmiento lies between the two, and there’s a park there with full-size models of the dinosaurs that have been dug up near by.',
    area: 450, countries: 'Argentina',
  },
  ranco: {
    text: 'Lago Ranco is a lake with 13 islands in Chile’s lake district.',
    stories: [
      ['Land for the taking', 'The Mapuche round Lake Ranco kept the Spanish out for 300 years. When Chile came in the 1880s, land was taken with papers that nobody could read, and in the 1930s families lost it to big farms by the lake. Some of them rose at Ranquil, further north, in 1934, and were shot. On Huapi island people hold a ngillatun every year, a prayer with drums and a horse ride, and visitors must put away their cameras.'],
    ],
    fits: 'Lake Ranco lies between volcanoes in the south of Chile, and gives rise to the river Bueno. The land round it is dairy farms and beech forest, with rich people’s holiday homes. The strongest earthquake ever measured, 9.5, hit this region in May 1960, and two days later a volcano near the lake, Cordón Caulle, opened up. Llanquihue is the bigger lake to the south.',
    area: 442, countries: 'Chile',
  },
  eyre: {
    text: 'Lake Eyre is the lowest place in Australia, about 15 metres below sea level, and the largest lake when it’s full. That happens only a few times a century.',
    stories: [
      ['Bluebird', 'Donald Campbell brought his car, Bluebird, to Lake Eyre in 1963, because it hadn’t rained there for about 20 years. It rained. The next year, on 17 July 1964, he got to 403 miles an hour with the salt breaking under his wheels. On the last day of that year he broke the water record as well, and is the only man to have done both in one year. He was killed on Coniston Water in 1967.'],
    ],
    fits: 'Kati Thanda–Lake Eyre is where a sixth of Australia drains to, down rivers that are dry most of the time, and the sea never sees any of it. When floods come from Queensland, pelicans know somehow, and fly there from the coast in thousands. The Arabana people, whose country it is, ask visitors not to walk on it. Edward John Eyre, who found it in 1840, had hoped for an inland sea.',
    area: 9500, countries: 'Australia',
  },
  torrens: {
    text: 'Lake Torrens is a long salt lake in South Australia, dry nearly all the time.',
    stories: [
      ['The horseshoe that wasn’t', 'In 1839 and 1840 Edward John Eyre tried again and again to get north, and everywhere he went there was a shining salt lake in his way. He drew one huge lake, like a horseshoe, 400 miles round. It put people off for nearly 20 years. In 1858 others found that there were several, with gaps. The hill where he gave up is called Mount Hopeless.'],
    ],
    fits: 'Lake Torrens is 150 miles long, west of the Flinders Ranges, with nothing on it but salt over red clay. It filled in 1897 and nearly did in 1989. The Kokatha, Barngarla, Adnyamathanha and Kuyani people all have stories of it. Under its south-west corner is a buried mountain of copper, and there have been years of argument about drilling. Eyre is to the north and Gairdner to the south-west.',
    area: 5745, countries: 'Australia',
  },
  gairdner: {
    text: 'Lake Gairdner is a large salt lake in South Australia, north of the Eyre Peninsula.',
    stories: [
      ['Speed Week', 'Since 1990 people have brought home-made cars, motorbikes and even a shed on wheels to Lake Gairdner to see how fast they’ll go. You have to scrub the red mud off your tyres before you may drive on the white. Rosco McGlashan, whose jet car is the fastest in Australia, has been trying for years to beat 1,000 miles an hour there. If it rains they all go home.'],
    ],
    fits: 'Lake Gairdner is one of the biggest of the salt lakes in South Australia, and the salt’s over a metre thick in places. It lies north of the red Gawler Ranges, old volcanoes with rocks like organ pipes. The Barngarla, Kokatha and Wirangu people share it. The governor of the day named it after a clerk at the Colonial Office in London. Torrens is to the north-east.',
    area: 4351, countries: 'Australia',
  },
  mackay: {
    text: 'Lake Mackay is the largest of hundreds of salt lakes in the desert on the border of Western Australia and the Northern Territory.',
    stories: [
      ['The last to come in', 'In October 1984 nine people walked out of the desert near Lake Mackay. They were Pintupi, and had never seen a white person or a car, though planes went over. They thought that the first man that they saw was a ghost. Newspapers called them the lost tribe. “We weren’t lost,” they’d say. Two of the brothers and two of their sisters became well-known painters.'],
    ],
    fits: 'Lake Mackay, or Wilkinkarra, is over 60 miles across, and from the air it’s a white maze of islands and ridges. In the Dreaming, the Pintupi’s stories of how the land was made, a fire swept over it. There may be a lot of potash for fertiliser in it, and mining firms are looking. In 1957 there’d been hardly any roads for hundreds of miles. Amadeus is to the south-east.',
    area: 3494, countries: 'Australia',
    know: ['It’s named after Donald Mackay, who found it from the air in 1930.'],
  },
  frome: {
    text: 'Lake Frome is a big, flat salt lake east of the Flinders Ranges, in South Australia.',
    stories: [
      ['The serpent’s belly', 'Akurra, a giant serpent, came down from the Flinders Ranges and drank Lake Frome dry, in the story of the Adnyamathanha people. The water was salty, and he crawled back up with a stomach ache, and his track is a gorge. He’s asleep in a pool there, and when the ground rumbles it’s his belly. There are in fact lots of small earthquakes in those hills.'],
    ],
    fits: 'Lake Frome is the last in a horseshoe of salt lakes round the Flinders Ranges, with Torrens, Eyre and others. It’s flat enough for satellites to measure themselves against. Charles Sturt and his men, looking for the inland sea in 1844, were stuck in the heat to the north-east of it for six months, with a boat. The dingo fence, 3,500 miles long, passes near by. Uranium is dug at Beverley.',
    area: 2596, countries: 'Australia',
  },
  barlee: {
    text: 'Lake Barlee is a dry salt lake in Western Australia that fills about once in ten years.',
    stories: [
      ['Birds that come out of nowhere', 'Banded stilts live on the coast. When rain fills Lake Barlee, hundreds of miles inland, they turn up within days. The eggs hatch with the brine shrimps, and the chicks walk for miles to the last pools before it dries. Nobody knew where they nested until 1930. It’s still not clear how they can tell from so far off that it has rained.'],
    ],
    fits: 'Lake Barlee was named in 1869 by John Forrest, who was 21, and looking for the lost explorer Ludwig Leichhardt. He found no bones. He went on to be the first premier of Western Australia. The lake is in old, flat, dry country, with a few sheep stations and gold and iron mines. Rivers that ran here millions of years ago left it behind. Moore, to the west, was made the same way.',
    area: 1980, countries: 'Australia',
  },
  carnegie: {
    text: 'Lake Carnegie is a salt lake in the middle of Western Australia, which only fills after rare heavy rain.',
    stories: [
      ['Five months with camels', 'David Carnegie, the son of a Scottish earl, set off north from the gold fields in July 1896 with four men and nine camels, to cross 1,400 miles of sand. To find water he caught local people, fed them salt beef and waited for them to show him. He wasn’t proud of it. He came out with nothing, turned round and walked back another way. He was 25. In 1900 he was killed by an arrow in Nigeria.'],
    ],
    fits: 'Lake Carnegie is on the edge of the Gibson Desert, and in most years it’s a red marsh. The Canning Stock Route, 1,100 miles of wells and sand, starts to the west of it at Wiluna. Cattle were driven down it from 1910, and now people do it in four-wheel drives for fun. The Martu and Birriliburu people own the land to the north. Barlee is further south-west.',
    area: 5714, countries: 'Australia',
  },
  moore: {
    text: 'Lake Moore is a long, narrow salt lake in Western Australia, north-east of Perth.',
    stories: [
      ['Mongers and flowers', 'Benedictine monks from Spain set up a mission at New Norcia, south-west of here, in 1846, and one of them, Rosendo Salvado, gave a piano recital in his torn robes in Perth to pay for it. Some of their Aboriginal pupils took sheep out towards the lake. After winter rain the ground round it is covered in pink, white and yellow everlastings, right up to the salt.'],
    ],
    fits: 'Lake Moore is where the wheat stops and the mulga scrub begins, in Western Australia. Farmers who cleared too much of the bush found that salt came up and killed their fields too. A long rabbit fence, finished in 1907, crossed this part of the state. In 1931 three Aboriginal girls who’d been taken from their mothers walked home along it, 1,000 miles, and the film Rabbit-Proof Fence is about them. Barlee is to the east.',
    countries: 'Australia',
  },
  amadeus: {
    text: 'Lake Amadeus is a salt lake in the centre of Australia, about 30 miles north of Uluru.',
    stories: [
      ['Bogged', 'In October 1872 Ernest Giles saw a rock in the south like a huge haystack. It was Kata Tjuta, the Olgas. Between him and it was Lake Amadeus, and his horses went into blue mud up to their bellies. He had to turn back. The next year William Gosse got round it, and was the first outsider to see Uluru. Giles went on to cross the desert twice, and died as a clerk.'],
    ],
    fits: 'Lake Amadeus is a long crust of white salt, on red sand, near Uluru. It’s about 110 miles long, and visitors see it from the plane. There’s hardly ever water on it. A natural gas field lies to the north-east, and a great trough of old rock under it is called the Amadeus Basin. The MacDonnell Ranges are to the north. The Anangu own the land.',
    area: 1032, countries: 'Australia',
  },
  murray: {
    text: 'Lake Murray is the largest lake in Papua New Guinea, in the swamps of the south-west. It grows about five times larger in the wet season.',
    stories: [
      ['The flying boat', 'Leaves and grass float on Lake Murray in mats so thick that you can walk on them. The people of the lake lived on them once, to be safe from raids by headhunters. In 1923 Frank Hurley, who’d been the photographer on Shackleton’s Endurance, came with a boat that could fly. In a hut he found heads stuffed and painted. He thought that they were a lost tribe of Israel, and he took things that he shouldn’t have.'],
    ],
    fits: 'Lake Murray is in the lowlands of Papua New Guinea, between the Fly and the Strickland rivers, and depending on the rain it runs into the Strickland or the other way round. Crocodiles are hunted and farmed for handbags. Barramundi grow huge there. Copper mines up in the mountains have spilled their waste down the rivers since the 1980s. It was named after an Australian governor.',
    area: 647, countries: 'Papua New Guinea',
    know: ['Its long, tangled shore is many times longer than the lake itself.'],
  },
  taupo: {
    text: 'Lake Taupō is the largest lake in New Zealand, in the crater of a huge volcano.',
    stories: [
      ['Ngātoro-i-rangi', 'Ngātoro-i-rangi was the priest of the Arawa canoe, one of those that brought the Māori to New Zealand. He threw a tree down from Mount Tauhara to see if it would grow, and it hit the water upside down. When he climbed Tongariro and was freezing he called to his sisters for fire, and they sent it under the ground from Hawaiki, coming up at every hot spring on the way. A giant carving of him is on a cliff by the lake.'],
    ],
    fits: 'Lake Taupō fills the hole left by one of the biggest eruptions there’s been, 25,000 or so years ago. The Waikato, New Zealand’s longest river, flows out of it. In 1887 Tūwharetoa, the iwi, or people, of the lake, gave the tops of the three volcanoes at its south end to be the country’s first national park. The trout, brought from California, are famous. It’s in the middle of the North Island.',
    area: 616, countries: 'New Zealand',
    know: ['It last erupted in about AD 232, one of the biggest eruptions of the past 5,000 years.', 'It’s about the size of Singapore.'],
  },
  'te-anau': {
    text: 'Lake Te Anau is the largest lake on New Zealand’s South Island, and the way in to Fiordland.',
    stories: [
      ['The bird that came back', 'The takahē, a fat blue bird that can’t fly, had been seen four times in the 1800s and was thought to be extinct. Geoffrey Orbell, a doctor, had heard from Māori hunters of a hidden lake above Te Anau. On 20 November 1948 he and his friends found the birds there. The government shut off the whole valley. There were about 250 then, and hardly over 100 in the 1980s, and there are about 500 now.'],
    ],
    fits: 'Lake Te Anau has three long arms that go into the mountains of Fiordland like the fjords on the other side. The Milford Track, which a newspaper in 1908 called the finest walk in the world, starts at the top of one. In the 1970s 264,000 people signed to stop the government raising the next lake, Manapouri, for a power station. Wakatipu is to the east, and Taupō is the only larger one.',
    area: 344, countries: 'New Zealand',
    know: ['Caves on its shore are lit by glow-worms.'],
  },
  wakatipu: {
    text: 'Lake Wakatipu is a long lake shaped like a lightning bolt, with Queenstown on it.',
    stories: [
      ['The giant’s bed', 'A giant called Matau carried off Manata, a chief’s daughter, in the Māori story, and tied her to him. The man who loved her, Matakauri, waited until he slept in the warm wind, cut her free, and set fire to him in his bed of bracken. The fat burned a hole in the ground the shape of a sleeping giant with his knees up. Rain filled it. But his heart couldn’t be burned, and it’s still beating.'],
    ],
    fits: 'Lake Wakatipu was cut by a glacier and is 380 metres deep. In November 1862 Jack Tewa, a Māori shearer, found gold on the Arrow near by, and Queenstown grew from one sheep farm. The steamship Earnslaw has gone up and down it since 1912, burning coal. In 1988 people began to pay to jump off a bridge there on a rubber rope. Te Anau is over the mountains to the west.',
    area: 295, countries: 'New Zealand',
  },
};
