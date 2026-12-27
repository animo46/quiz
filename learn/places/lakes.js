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
    text: 'Lake Ladoga is the largest lake in Europe. It is in north-west Russia, close to the city of Saint Petersburg.',
    stories: [
      ['The Road of Life', 'During the Second World War the German army surrounded the Russian city of Leningrad, now Saint Petersburg, from September 1941 to January 1944. Hundreds of thousands of people starved to death. The only way to reach the city was across Lake Ladoga. When the lake froze in November 1941, lorries began to drive over the ice, under attack from German planes. They brought in food and took people out. The drivers kept their doors open so that they could jump out if the ice broke. The route became known as the Road of Life.'],
    ],
    fits: 'In Viking times Ladoga was part of a trade route between the Baltic Sea and the rivers of Russia. The Vikings and their neighbours had a trading town, Staraya Ladoga, near its southern shore by the 700s. Monks have lived for centuries at Valaam, a monastery on an island in the lake. Water from Lake Onega, to the north-east, flows into Ladoga. From there the short river Neva carries it through Saint Petersburg to the sea.',
    area: 17891, countries: 'Russia',
    know: ['A kind of ringed seal lives in this lake and nowhere else.'],
  },
  onega: {
    text: 'Lake Onega is the second-largest lake in Europe. It is in north-west Russia, north-east of Lake Ladoga, which is the largest.',
    stories: [
      ['The wooden church with 22 domes', 'On Kizhi, an island in Lake Onega, stands the Church of the Transfiguration, which was built of pine logs in 1714. It is 37 metres high and has 22 domes. According to legend a carpenter called Nestor built it with a single axe. When he had finished he threw the axe into the lake and said that there would never be another church like it. By the late 1900s the wood was rotting and the building was leaning. In a repair that took about ten years, the church was lifted on jacks so that the logs could be taken out, mended and put back. It is a World Heritage Site.'],
    ],
    fits: 'About 6,000 years ago people carved swans, elk and human figures into the rocks on the eastern shore. Canals link the lake to the White Sea in the north and to the river Volga in the south, so ships can cross the whole of European Russia through it. Its water flows down the river Svir to Lake Ladoga.',
    area: 9891, countries: 'Russia',
  },
  vanern: {
    text: 'Vänern is the largest lake in Sweden and in the European Union. It is in the south-west of the country.',
    stories: [
      ['Läckö Castle', 'Läckö is a white castle on the shore of Vänern. A bishop began it in 1298. In the 1600s it belonged to Magnus Gabriel De la Gardie, one of the richest men in Sweden and a favourite of Queen Christina. He turned it into a grand palace with more than 200 rooms. In the 1680s King Charles XI took back land and houses that earlier rulers had given to nobles, and De la Gardie lost nearly everything. The castle’s furniture was later sold, so many of the rooms are still almost empty. It is now open to visitors.'],
    ],
    fits: 'The lake was once part of the sea. After the last ice age the land slowly rose and cut it off, and a few kinds of sea animals were trapped in it and still live there. The river Göta carries its water to the sea at Gothenburg. The Göta Canal links it to Vättern, Sweden’s second-largest lake, and to the Baltic. Only two lakes in Europe are larger, Ladoga and Onega in Russia.',
    area: 5650, countries: 'Sweden',
    remember: 'Vänern is bigger than Vättern, and further west.',
  },
  saimaa: {
    text: 'Saimaa is the largest lake in Finland. It is in the south-east of the country, and is a maze of islands and channels.',
    stories: [
      ['Making snowdrifts for seals', 'The Saimaa ringed seal lives only in this lake. Its ancestors came from the sea, and were trapped more than 9,000 years ago when the land rose after the last ice age. Female seals dig dens in the snow on the ice, where they hide their pups. By the 1980s there were fewer than 200 seals, because many had been hunted or had drowned in fishing nets. Winters are now often too warm for deep snow, so volunteers go out on the ice with shovels and make snowdrifts for the seals to use. There are now about 500.'],
    ],
    fits: 'Saimaa is really a group of many lakes joined by narrow channels. In 1475 a castle called Olavinlinna was built on a small island to defend the area against Russia. An opera festival is held in its courtyard every summer. The Saimaa Canal links the lake to the sea, but part of it goes through land that Finland lost to the Soviet Union in the Second World War. The next-largest lake in Finland is Päijänne, to the west.',
    area: 4279, countries: 'Finland',
  },
  peipus: {
    text: 'Lake Peipus is a large lake on the border between Estonia and Russia.',
    stories: [
      ['The Battle on the Ice', 'On 5 April 1242 the army of Novgorod, a Russian city, met the Teutonic Knights and their allies, crusaders who wanted to conquer the area. They fought on or beside the frozen lake. The Russians, led by Prince Alexander Nevsky, won. In 1938 Sergei Eisenstein made a famous film about it, in which the ice breaks and the knights in their heavy armour sink. Many people believe that this really happened, but writers of the time do not mention it. The film was made in summer, with artificial ice.'],
    ],
    fits: 'The lake has been a border between the Catholic, and later Protestant, west and the Orthodox Christian east for almost 800 years. Today it is also the edge of the European Union. In the 1600s the Russian Church changed some of its ceremonies. People who refused to accept this, called Old Believers, were persecuted, and some of them settled on the Estonian shore. Their villages are known for growing onions. The river Narva carries the lake’s water north to the Baltic.',
    area: 3555, countries: 'Estonia and Russia',
  },
  vattern: {
    text: 'Vättern is a long, narrow lake in southern Sweden, and the second largest in the country. Its water is very clear.',
    stories: [
      ['Saint Bridget of Vadstena', 'Bridget, or Birgitta in Swedish, was a noblewoman of the 1300s who had eight children. She said that Christ spoke to her in visions, and she wrote letters telling kings and popes what they were doing wrong. In one vision she was given a plan for a new kind of convent. After her husband’s death she went to Rome, and died there in 1373. The next year her body was brought back to Vadstena, on the shore of Vättern, where her convent was opened. She was made a saint in 1391, and is one of the patron saints of Europe.'],
    ],
    fits: 'Vättern is narrower and deeper than Vänern, Sweden’s largest lake, which is to the west. The Göta Canal links the two. The island in the middle of Vättern is called Visingsö, and Swedish kings lived there in the 1100s and 1200s. In a folk tale a giant threw a piece of earth into the lake so that his wife could step across, and it became the island. The town of Jönköping, at the southern end, was famous for making safety matches.',
    area: 1912, countries: 'Sweden',
    know: ['Many towns around it use its water for drinking, because it is so clean.', 'Every June about 20,000 people cycle all the way round it, about 190 miles.'],
  },
  beloye: {
    text: 'Lake Beloye is a shallow, almost round lake in north-west Russia. Its name means “white lake”.',
    stories: [
      ['The flooded church of Krokhino', 'In the early 1960s the Soviet government built a dam so that large ships could use the waterway between the river Volga and the Baltic Sea, which passes through this lake. When the water rose the village of Krokhino was flooded and its people were moved. The village church, built in the 1700s, was left standing in the water and became a ruin. Since 2009 volunteers have worked to stop it from collapsing, and have built a small island around it from stones and old bricks.'],
    ],
    fits: 'The town of Belozersk, on the southern shore, is one of the oldest in Russia. It is mentioned in the earliest Russian history, which says that a Viking called Sineus came to rule there in 862. The lake was known for its fish, which were sent to the tsars. The large monastery of Saint Cyril, founded in 1397, is near by. Lake Onega, a much larger lake on the same waterway, is to the north-west.',
    area: 1130, countries: 'Russia',
  },
  malaren: {
    text: 'Mälaren is a lake in the east of Sweden with many islands and long arms. The capital, Stockholm, stands where it meets the Baltic Sea.',
    stories: [
      ['The warrior of Birka', 'On the island of Björkö, in this lake, was Birka, a Viking trading town that lasted from about 750 to 975. Archaeologists have found silk, glass and Arab coins there. In the 1870s they opened a grave that contained a sword, an axe, arrows and two horses, and everyone assumed that it belonged to a male warrior. In 2017 a DNA test showed that the bones were a woman’s. Experts are still discussing whether she was really a fighter or was buried with these things for another reason.'],
    ],
    fits: 'In Viking times Mälaren was a bay of the Baltic. The land in Sweden has been rising since the last ice age, and by about 1200 the bay had become a lake. Boats could no longer pass easily, so goods had to be moved at the narrow place between the two, and Stockholm grew up there. The Swedish king and queen live at Drottningholm Palace, on one of the islands. Sweden’s two largest lakes, Vänern and Vättern, are to the south-west.',
    area: 1140, countries: 'Sweden',
  },
  vygozero: {
    text: 'Vygozero is a lake in Karelia, a region of north-west Russia. It became much larger in the 1930s, when it was dammed to make part of a canal.',
    stories: [
      ['Stalin’s canal, dug by prisoners', 'In 1931 the Soviet leader, Joseph Stalin, ordered a canal to be built between the White Sea and the Baltic. More than 100,000 prisoners dug it in 20 months, mostly with hand tools and wheelbarrows. At least 12,000 of them died from cold, hunger and exhaustion, and probably many more. In 1933 the writer Maxim Gorky and 120 other authors were taken to see it, and they produced a book that praised it. The canal was too shallow for most large ships, and was never very useful.'],
    ],
    fits: 'The canal passes through Vygozero. When the water was raised, villages were flooded and the tops of hills became islands. In the late 1600s and 1700s a large community of Old Believers lived on the river Vyg near here. They were Christians who had refused to accept changes made by the Russian Church. The government closed their settlement in the 1850s. Water from Segozero, a lake to the west, flows into Vygozero.',
    area: 1250, countries: 'Russia',
  },
  inari: {
    text: 'Lake Inari is in the far north of Finland, inside the Arctic Circle. It has more than 3,000 islands.',
    stories: [
      ['The sacred island of Ukonsaari', 'The Sámi are the native people of the far north of Europe. On a steep, rocky island in Lake Inari called Ukonsaari they left gifts such as reindeer antlers for their god of thunder, until the 1800s. In 1873 a young British visitor, Arthur Evans, found a piece of silver jewellery there. He later became famous for digging up the palace of Knossos in Crete. In 2021 the National Museum of Finland returned a large collection of Sámi objects to the Sámi museum in the village of Inari.'],
    ],
    fits: 'The lake is so far north that in summer the Sun does not set for about two months, and in winter it does not rise for several weeks. The ice often lasts until June. Its water flows to the Arctic Ocean, unlike that of Finland’s other large lakes, which flows to the Baltic. Three Sámi languages are spoken around it. One of them, Inari Sámi, has only a few hundred speakers.',
    area: 1040, countries: 'Finland',
    know: ['The parliament of the Sámi people in Finland is in the village of Inari.'],
  },
  paijanne: {
    text: 'Päijänne is the second-largest lake in Finland. It is long and narrow, and runs from north to south through the middle of the country.',
    stories: [
      ['The architect’s summer house', 'Alvar Aalto is Finland’s most famous architect. In the early 1950s he built himself a summer house on Muuratsalo, an island in Päijänne. He called it the Experimental House, and used it to test ideas. The walls of the courtyard have about 50 different patterns of brick and tile, so that he could see how each one looked and how well it lasted. There was no bridge, so he designed a wooden motorboat to reach it. He gave it a Latin name that means “nobody is a prophet in his own country”. The house can be visited, and the boat is on show there.'],
    ],
    fits: 'The lake runs for about 75 miles between the cities of Lahti and Jyväskylä, where Aalto grew up. Before there were good roads, steamboats carried people and timber along it. Since 1982 a tunnel about 75 miles long, cut through solid rock, has taken water from Päijänne to Helsinki, where it is the drinking water for about a million people. Saimaa, the largest lake in Finland, is to the east.',
    area: 1070, countries: 'Finland',
  },
  topozero: {
    text: 'Topozero is a lake in the north of Karelia, a region of Russia beside Finland. It is frozen for about half the year.',
    stories: [
      ['The hidden monastery of the Old Believers', 'In the 1650s and 1660s the head of the Russian Church changed some of its prayers and ceremonies, including the way in which people made the sign of the cross. Many Russians refused to accept the changes. They were called Old Believers, and the government punished them. Some escaped to remote places, and a group of them set up a monastery on an island in Topozero. It was known for its strict rules and for copying religious books by hand. Officials closed it in the 1850s.'],
    ],
    fits: 'In the 1830s Elias Lönnrot, a Finnish doctor, walked from village to village in this part of Karelia and wrote down old songs that people knew by heart. He used them to make the Kalevala, which became the national poem of Finland. Dams for power stations raised the level of Topozero in the 1960s, and joined it to Pyaozero, a lake to the north-west. The water flows down the river Kovda to the White Sea.',
    area: 986, countries: 'Russia',
  },
  ilmen: {
    text: 'Lake Ilmen is a shallow lake in north-west Russia, beside the old city of Veliky Novgorod.',
    stories: [
      ['Sadko and the Sea King', 'Sadko is the hero of an old Russian story. He was a poor musician in Novgorod, and when nobody would hire him he went to play his harp beside Lake Ilmen. The king of the water heard him and was so pleased that he helped him to catch a fish with golden fins. Sadko won a bet with it and became a rich merchant. Years later he was taken down to the king’s palace under the sea to play. The king danced so wildly that there were storms and ships sank, and Sadko had to break the strings of his harp to stop him. Rimsky-Korsakov wrote an opera about the story.'],
    ],
    fits: 'The lake was in the middle of a trade route that the Vikings used between the Baltic Sea and Constantinople, now Istanbul. For centuries Novgorod was a rich city that chose its own rulers, until Moscow conquered it in 1478. In the wet ground there archaeologists have found more than 1,000 letters written on birch bark. Some are by a boy called Onfim, who lived in the 1200s and drew pictures on his homework. The river Volkhov takes the lake’s water north to Lake Ladoga.',
    area: 982, countries: 'Russia',
  },
  oulujarvi: {
    text: 'Oulujärvi is a large, open lake in the middle of Finland.',
    stories: [
      ['The tar rowers', 'In the 1700s and 1800s wooden ships needed tar to keep out water, and much of it came from Finland. Farmers around Oulujärvi made it by burning pine wood slowly in covered pits. They then took the barrels to the port of Oulu in long, narrow boats. First they had to row across the lake, and then steer down dangerous rapids on the river. The journey there and back took about two weeks. Merchants made good money from tar, but most of the farmers stayed poor.'],
    ],
    fits: 'Rivers from the region of Kainuu flow into the lake, and the river Oulu carries the water to the Baltic Sea. In parts it is so wide that you can hardly see the other shore. Elias Lönnrot was the doctor in Kajaani, a town near the lake, in the 1830s. He collected old songs there and turned them into the Kalevala, Finland’s national poem. The castle in Kajaani, now a ruin, was once used as a prison. Pielinen, another large lake, is to the south-east.',
    area: 928, countries: 'Finland',
  },
  pielinen: {
    text: 'Pielinen is a lake in eastern Finland, not far from the Russian border. The hill of Koli, on its western shore, has one of the most famous views in the country.',
    stories: [
      ['The view that stands for Finland', 'In the 1890s Finland was ruled by Russia, and its artists wanted to show that it was a country with its own character. Several of them came to Koli to paint the view over Lake Pielinen, with its dark, wooded islands. The best known is Eero Järnefelt, who painted it many times. His sister Aino married the composer Jean Sibelius in 1892, and the couple spent their honeymoon in this region. Sibelius later came back to Koli and loved it. The view is still used as a symbol of Finland.'],
    ],
    fits: 'In cold winters an ice road is opened across the lake between Koli and Lieksa, and cars can drive over it. The water flows south to Saimaa, the largest lake in Finland. Finland lost part of the region of Karelia to the Soviet Union in the Second World War, and many of the people who had to leave settled near here. They brought their Orthodox churches and their Karelian pasties, which are filled with rice.',
    area: 894, countries: 'Finland',
  },
  imandra: {
    text: 'Lake Imandra is in the far north-west of Russia, inside the Arctic Circle. It is the largest lake on the Kola Peninsula.',
    stories: [
      ['A mining town in the Arctic', 'In the 1920s the Russian scientist Alexander Fersman explored the mountains east of Lake Imandra and found huge amounts of apatite, a green mineral that is used to make fertiliser. The Soviet government decided to build a mining town there, now called Kirovsk. Many of the people who built it were farmers who had been driven off their land by Stalin and sent north as a punishment. They spent the first winters in tents and huts, and many died. The town still has mines, and is now also a ski resort.'],
    ],
    fits: 'The Sámi, the native people of the far north of Europe, were fishing in the lake long before the Russians came. During the First World War a railway was quickly built past it to the port of Murmansk, so that Britain and France could send supplies to Russia. Murmansk’s harbour stays free of ice in winter. The Kola nuclear power station is beside the lake, and uses its water for cooling.',
    area: 876, countries: 'Russia',
  },
  segozero: {
    text: 'Segozero is a lake in Karelia, a region of north-west Russia beside Finland. A dam raised its level in the 1950s.',
    stories: [
      ['The singers of Karelia', 'The Karelians are a people whose language is close to Finnish. In the 1800s collectors walked from village to village around lakes such as Segozero and wrote down their old songs, which nobody had put on paper before. Some told stories of heroes and magic. Others were sung at weddings, where women sang sad songs until the bride cried, because she was leaving her family. In the village of Padany, on the shore of the lake, there has been a choir that performs the old songs.'],
    ],
    fits: 'When the dam was completed in 1957 the water rose by several metres, and people in some villages had to move. During the Second World War the Finnish army held this area from 1941 to 1944. The lake’s water flows east to Vygozero, another large lake, and on to the White Sea. Onega, the second-largest lake in Europe, is to the south-east.',
    area: 906, countries: 'Russia',
  },
  pyaozero: {
    text: 'Pyaozero is a lake in the north of Karelia, a region of Russia, close to the border with Finland.',
    stories: [
      ['Trout that cross the border', 'The river Oulanka begins in Finland and flows through gorges and rapids into Pyaozero, in Russia. Brown trout live in the lake and grow very large. To lay their eggs they swim up the river, across the border into Finland. Because of this the two countries had to work together to protect them. Finland created Oulanka National Park in 1956, and Russia created Paanajärvi National Park beside it in 1992. For many years scientists from both sides studied the fish together.'],
    ],
    fits: 'Few people live around the lake today. The people of the old villages were mostly Karelians, whose language is close to Finnish. In the 1960s dams for power stations raised the water level and joined Pyaozero to Topozero, a larger lake to the south-east. The river Kovda carries the water to the White Sea.',
    area: 659, countries: 'Russia',
  },
  balaton: {
    text: 'Lake Balaton, in Hungary, is the largest lake in central Europe. Hungary has no coast, so many Hungarians spend their summer holidays there.',
    stories: [
      ['The summer of 1989', 'After the Second World War Germany was divided into two countries. People in Communist East Germany could not travel to the west, but they were allowed to go to Hungary, which was also Communist. Families who had been separated often met on holiday at Lake Balaton. In 1989 Hungary began to take down the fence on its border with Austria. That summer thousands of East Germans who were on holiday in Hungary refused to go home. On 11 September Hungary let them all leave for the west. Two months later the Berlin Wall was opened.'],
    ],
    fits: 'Balaton is about 48 miles long. On the north side are old volcanoes with vineyards, and on the south side are sandy beaches. In the 1500s and 1600s the Ottoman Turks ruled much of Hungary, and the lake was part of the border, with warships on it. A document from 1055 about the founding of the abbey at Tihany, on the north shore, contains some of the oldest written words of Hungarian.',
    area: 600, countries: 'Hungary',
    know: ['The lake is only about three metres deep on average. On the south side you can walk out a long way.'],
  },
  geneva: {
    text: 'Lake Geneva is a crescent-shaped lake shared by Switzerland and France. The river Rhône flows into it at one end and out at the other, in the city of Geneva.',
    stories: [
      ['How Frankenstein was written', 'In June 1816 the English poet Lord Byron was staying in a villa beside Lake Geneva with his doctor, John Polidori. Near by were the poet Percy Shelley and Mary Godwin, aged 18, who later became his wife. The weather was cold and wet, because the eruption of the volcano Tambora in Indonesia the year before had affected the whole world. They had to stay indoors, and Byron suggested that each of them should write a ghost story. Mary’s became the novel Frankenstein. Polidori wrote The Vampyre, the first vampire story in English to become popular.'],
    ],
    fits: 'This is the largest lake in the Alps. The vineyards of Lavaux, on steep terraces on the northern shore, are a World Heritage Site. The rock group Queen owned a recording studio in the town of Montreux, and there is a statue of their singer, Freddie Mercury, beside the water. In 1971 a fire at the casino there inspired Deep Purple’s song Smoke on the Water. In Geneva a famous fountain, the Jet d’Eau, throws water 140 metres into the air.',
    area: 580, countries: 'Switzerland and France',
    know: ['In French it is called Lac Léman.'],
  },
  constance: {
    text: 'Lake Constance is a large lake on the northern edge of the Alps, where Germany, Austria and Switzerland meet. The river Rhine flows through it.',
    stories: [
      ['The council that burned Jan Hus', 'In 1414 three different men claimed to be pope. Church leaders met in the city of Constance, on the shore of this lake, to end the argument. They also called Jan Hus, a priest from Prague who had criticised the wealth and bad behaviour of the clergy. He was promised that he could travel safely, but he was arrested, put on trial and burned to death in July 1415. His followers in Bohemia, now part of Czechia, then fought a long war. The council removed the rival popes, and in 1417 it elected a new one, Martin V.'],
    ],
    fits: 'Thousands of years ago people built villages on wooden posts at the edge of the lake. Some of the houses have been reconstructed in a museum at Unteruhldingen. Count Ferdinand von Zeppelin, who was born in Constance, built his first airships at Friedrichshafen, on the northern shore, and the first flew over the lake in 1900. The monastery on Reichenau Island was an important centre of learning in the early Middle Ages. Below the lake the Rhine drops over its largest waterfall, near Schaffhausen.',
    area: 536, countries: 'Germany, Switzerland and Austria',
    know: ['The three countries have never agreed exactly where the border runs in the middle of the main part of the lake.'],
    remember: 'In German it is called the Bodensee.',
  },
  caspian: {
    text: 'The Caspian Sea is the largest lake in the world. It lies between Europe and Asia, and has no way out to the ocean. Its water is salty, but only about a third as salty as the sea.',
    stories: [
      ['The Nobel brothers and the oil of Baku', 'In 1873 Robert Nobel, a Swede, was travelling to buy walnut wood for making rifles. He came to Baku, now the capital of Azerbaijan, on the shore of the Caspian. He saw that there was a fortune to be made from the oil there, and spent the money on a refinery instead. With his brother Ludvig he built one of the largest oil companies in the world. In 1878 they launched one of the first successful oil tankers, the Zoroaster, on this sea. Around 1900 Baku produced about half of the world’s oil. Their brother Alfred, who invented dynamite, owned part of the company, and he left most of his fortune to pay for the Nobel Prizes.'],
    ],
    fits: 'Millions of years ago the Caspian was joined to the Black Sea, as part of an ancient ocean. Five countries share it today: Russia, Kazakhstan, Turkmenistan, Iran and Azerbaijan. For more than 20 years they argued about how to divide it and the oil and gas under it, and in 2018 they signed an agreement. The river Volga supplies most of its water. The Aral Sea, further east, was once another huge lake.',
    area: 389000, countries: 'Russia, Kazakhstan, Turkmenistan, Iran and Azerbaijan',
    know: ['Most of the world’s caviar, the eggs of a fish called the sturgeon, once came from here.', 'Its surface is about 29 metres below the level of the oceans, and it is falling.', 'The Caspian seal, one of the smallest seals, lives nowhere else.'],
  },
  baikal: {
    text: 'Lake Baikal, in Siberia, is the deepest lake in the world, at 1,642 metres. It is also the oldest, at about 25 million years.',
    stories: [
      ['A railway across the ice', 'In 1904 Russia went to war with Japan and had to send soldiers and supplies to the Pacific on the new Trans-Siberian Railway. The line round the southern end of Lake Baikal was not finished. In summer a ship carried the trains across the lake, but in winter it froze. So engineers laid about 25 miles of railway track on the ice. The ice was not strong enough for whole engines, and these were taken apart. Horses pulled the parts and the wagons across. The line round the lake was opened later that year.'],
    ],
    fits: 'Baikal lies in a deep crack where Asia is slowly being pulled apart, and this is why it is so deep and so old. More than 300 rivers flow into it, but only one, the Angara, flows out. The Buryats, the native people of the area, say that Angara was Baikal’s daughter, who ran away to marry the river Yenisei. He threw a rock after her, and it can still be seen where the river leaves the lake. Khövsgöl, a lake in Mongolia, is linked to Baikal by rivers.',
    area: 31722, countries: 'Russia',
    know: ['It holds more than a fifth of all the unfrozen fresh water on the surface of the Earth.', 'The Baikal seal lives only here, hundreds of miles from the sea.'],
  },
  balkhash: {
    text: 'Lake Balkhash is a long, curved lake in the east of Kazakhstan. The water in the western half is nearly fresh, and the water in the eastern half is salty.',
    stories: [
      ['The return of the tiger', 'Tigers once lived in the reeds and forests where the river Ili flows into this lake. Hunters killed many of them, farmers took their land, and the last ones died out around the 1940s. Kazakhstan has decided to bring them back. It created a nature reserve there and released deer and other animals for them to eat. In 2024 two tigers, called Bodhana and Kuma, were brought from the Netherlands. The aim is for their young to live in the wild. If it succeeds, it will be the first time that tigers have been returned to a country where they had disappeared.'],
    ],
    fits: 'Most of the lake’s water comes from the river Ili, which begins in China. China uses more and more of it for farming, and people are afraid that Balkhash will shrink as the Aral Sea did. In the 1930s the Soviet government built a town and a large copper works on the northern shore, and pollution from it has harmed the lake. The Tian Shan mountains and Almaty, the largest city in Kazakhstan, are to the south.',
    area: 16400, countries: 'Kazakhstan',
  },
  aral: {
    text: 'The Aral Sea, between Kazakhstan and Uzbekistan, was once the fourth-largest lake in the world. Since the 1960s most of it has dried up.',
    stories: [
      ['How a sea disappeared', 'Two large rivers, the Amu Darya and the Syr Darya, used to flow into the Aral Sea. In the 1960s the government of the Soviet Union took most of their water to grow cotton in the desert. The sea began to shrink. The water became too salty for fish, and tens of thousands of people lost their work. Fishing towns such as Moynaq were left many miles from the shore, and rusting boats still lie on the sand there. Wind blew salt and farm chemicals from the dry sea bed over the villages, and made many people ill. By the 2010s only about a tenth of the sea was left.'],
      ['The island where germ weapons were tested', 'Vozrozhdeniya was an island in the middle of the Aral Sea. The Soviet army secretly tested diseases there as weapons, including anthrax, plague and smallpox. In 1971 a woman on a research ship that passed near by caught smallpox, and three people in her town died. The base was abandoned around 1992. When the sea dried up the island became joined to the mainland, and so in 2002 the United States paid for the anthrax that was buried there to be destroyed.'],
    ],
    fits: 'In 2005 Kazakhstan finished a dam that keeps water in the small northern part. The level there has risen, and people can fish again. The much larger southern part, in Uzbekistan, has almost gone, and trees are being planted on the dry bed to hold down the dust. The Caspian Sea is to the west.',
    area: 8000, countries: 'Kazakhstan and Uzbekistan',
  },
  'issyk-kul': {
    text: 'Issyk-Kul is a large, deep lake in the mountains of Kyrgyzstan, about 1,600 metres above sea level. It never freezes, although there is snow on the mountains around it.',
    stories: [
      ['Where the Black Death may have begun', 'The Black Death was a plague that killed perhaps a third or more of the people of Europe between 1347 and 1351. In two old cemeteries near Issyk-Kul an unusual number of gravestones have the dates 1338 and 1339, and some say that the person died of “pestilence”. In 2022 scientists announced that they had tested teeth from the graves. They found the plague bacteria, of a type that was the ancestor of the one that reached Europe a few years later. The disease probably spread along trade routes, and the Silk Road passed beside this lake.'],
    ],
    fits: 'The lake does not freeze because it is deep and slightly salty. Ruins of old towns have been found under the water. In Soviet times the navy tested torpedoes here, far away from foreign spies, and it was also a popular place for holidays. In 2014 Kyrgyzstan held the first World Nomad Games beside the lake, with traditional sports such as wrestling on horseback. The Tian Shan mountains surround it.',
    area: 6236, countries: 'Kyrgyzstan',
    know: ['The name means “warm lake”.', 'It is the second-largest mountain lake in the world, after Titicaca in South America.'],
  },
  'tonle-sap': {
    text: 'Tonlé Sap, in Cambodia, is the largest lake in south-east Asia. It becomes several times larger every year in the rainy season.',
    stories: [
      ['The river that changes direction', 'For much of the year a river, also called the Tonlé Sap, carries water from the lake to the Mekong, one of the longest rivers in Asia. From about June to October heavy rain makes the Mekong rise so high that it pushes the water back. The river then flows the other way, and fills the lake. The water spreads over the forest around it, and fish feed and breed there. In November the river turns round again. Cambodians celebrate this with the Water Festival, with three days of boat races in the capital, Phnom Penh.'],
    ],
    fits: 'The lake provides Cambodians with a large share of the fish that they eat. Its fish and its fertile land helped the Khmer Empire to become powerful from the 800s. Its capital, Angkor, was built near by, and was one of the largest cities in the world. Carvings on the Bayon, one of its temples, show people fishing on the lake. Thousands of families live on the water today in floating villages. Dams on the Mekong and drier years have made the yearly flood smaller.',
    area: 2700, countries: 'Cambodia',
  },
  qinghai: {
    text: 'Qinghai Lake is the largest lake in China. It is a salt lake, more than 3,000 metres above sea level, on the high plateau of Tibet.',
    stories: [
      ['Princess Wencheng’s mirror', 'In 641 the emperor of China sent a young woman called Princess Wencheng to marry Songtsen Gampo, the king of Tibet. The journey took many months. According to legend she had been given a magic mirror that would show her home whenever she missed it. At a mountain pass near here she looked into it and cried. Then she decided that her duty was to go on, and threw the mirror away. It broke, and became Qinghai Lake. She is still honoured in Tibet, where she is said to have helped to bring Buddhism.'],
    ],
    fits: 'Tibetans, Mongols and Chinese Muslims all live near the lake. It is holy to Tibetan Buddhists, and pilgrims walk all the way round it, about 220 miles. Many people now cycle round it. China’s first nuclear bombs were developed at a secret factory near the shore, which was closed in 1987 and is now a museum. Bar-headed geese, which fly over the Himalayas every year, nest here. The Qilian Mountains are to the north.',
    area: 4543, countries: 'China',
    know: ['The name means “blue sea”, and the whole province of Qinghai is named after it.'],
  },
  urmia: {
    text: 'Lake Urmia is a very salty lake in the north-west of Iran. It was once the largest lake in the Middle East, but it has often been nearly dry in recent years.',
    stories: [
      ['The lake that almost vanished', 'In the 1990s Lake Urmia was about 87 miles long, and people came on holiday to swim in its salty water. After that dams were built on the rivers that feed it, farmers dug tens of thousands of wells, and there was less rain. The lake shrank to a small part of its old size, and salt blew over the farms around it. People who protested about it were arrested. By September 2025 it had almost completely dried up. In early 2026 there was very heavy rain, and more water was released from the dams. The lake rose to its highest level in five years.'],
    ],
    fits: 'The lake lies between the cities of Urmia and Tabriz, in an area where Azeris and Kurds live. Assyrians, a Christian people who still speak a form of Aramaic, the language of Jesus, have lived there for centuries. Tens of thousands of them died or had to escape during the First World War. Hulagu, a grandson of Genghis Khan who conquered Iran, is said to be buried on one of the lake’s islands. Lake Van, over the border in Türkiye, is much deeper.',
    area: 6000, countries: 'Iran',
    know: ['The water is too salty for fish. Tiny brine shrimps live in it, and flamingos eat them.'],
  },
  van: {
    text: 'Lake Van is the largest lake in Türkiye. It is in the far east of the country, and its water is salty and contains a lot of soda, like washing powder.',
    stories: [
      ['The kingdom of Urartu', 'About 2,800 years ago the land around Lake Van was the centre of a powerful kingdom called Urartu. Its kings fought against the Assyrians, the strongest empire of the time. Their capital was on a long, steep rock beside the lake, and its walls and royal tombs can still be seen at the city of Van. King Menua built a canal about 30 miles long to bring water to the city, and parts of it are still used today. Mount Ararat, where the Bible says that Noah’s Ark came to rest, has the same name as the kingdom.'],
    ],
    fits: 'The lake was formed when lava from a volcano called Nemrut blocked a valley, and no river flows out of it. Armenians lived around it for more than 2,000 years, until most of them were killed or driven out by the Ottoman Turks in 1915. On the island of Akdamar is an Armenian church, built in the 900s, that is covered in carvings. The area is also known for the Van cat, which is white and often has one blue eye and one amber eye. Lake Urmia is over the border in Iran.',
    area: 3755, countries: 'Türkiye',
    know: ['Only one kind of fish, the pearl mullet, lives in the lake. Every spring it swims up the rivers to lay its eggs.'],
  },
  tuz: {
    text: 'Lake Tuz is a huge, very shallow salt lake in the middle of Türkiye. In summer most of it dries up and leaves a white crust of salt.',
    stories: [
      ['Walking on a lake of salt', 'In winter Lake Tuz is covered by water, usually less than a metre deep. In summer the Sun dries most of it, and what is left is a hard layer of salt up to about 30 centimetres thick. Visitors walk out on it, and the last pools often turn pink because of tiny algae that live in salty water. Workers collect the salt with machines, and a large part of the salt used in Türkiye comes from here. In the days of the Ottoman Empire it was carried away on camels.'],
    ],
    fits: 'The lake is on the high plain of Anatolia, between the cities of Ankara and Konya. Thousands of flamingos build their nests here. In 2021 the water dried up early, and many young flamingos died. Farmers in the area pump up more and more water from under the ground, and the lake is shrinking. Türkiye’s largest lake, Lake Van, is far to the east.',
    area: 1600, countries: 'Türkiye',
    know: ['The name simply means “salt”.'],
  },
  khanka: {
    text: 'Lake Khanka is a large, shallow lake on the border of Russia and China, north of the city of Vladivostok.',
    stories: [
      ['How the lake was divided', 'Until the middle of the 1800s the lake and the land around it belonged to China. China was then weak, because it was fighting Britain and France and a huge rebellion at home. In 1860 Russia persuaded it to sign the Treaty of Peking. China gave up all the land between the river Ussuri and the Pacific Ocean, and Russia soon built up the port of Vladivostok there. The new border ran across this lake, and China kept only the northern part. In 1969 soldiers of the two countries fought on the Ussuri, further north, over a small island.'],
    ],
    fits: 'The water flows out through a short river to the Ussuri, and from there to the Amur. Pink lotus flowers cover parts of the lake in summer, although the winters are extremely cold. The marshes around it are an important place for birds, including the rare red-crowned crane, and both countries protect them. The Chinese name for the lake is Xingkai.',
    area: 4070, countries: 'Russia and China',
    know: ['Huge numbers of birds stop here on their journeys between Siberia and warmer countries in the south.'],
  },
  uvs: {
    text: 'Uvs Lake is the largest lake in Mongolia. It is a shallow salt lake in the far north-west of the country, and its northern tip is in Russia.',
    stories: [
      ['Desert, forest and ice around one lake', 'The land around Uvs Lake is unusual because very different kinds of country lie close together. There are sand dunes, dry grassland, marshes, forest and mountains with glaciers, all within about 100 miles. Gazelles and jerboas, small animals that jump like kangaroos, live near reindeer and snow leopards. Scientists use the area to study how climate change affects different kinds of nature. In 2003 it became a World Heritage Site, shared by Mongolia and Russia. Nomads have lived there for thousands of years, and have left many burial mounds and carved stones.'],
    ],
    fits: 'The lake is what is left of a much larger one. Rivers bring in water and salt, but no river flows out, so the salt stays. The people who live near by belong to several small groups, who speak Turkic languages or their own kinds of Mongolian. On the Russian side is Tuva, which is known for throat singing, in which one person sings two notes at the same time. The Altai Mountains are to the west.',
    area: 3350, countries: 'Mongolia and Russia',
    know: ['Summer temperatures can be over 25°C, and winter temperatures can be below –40°C.'],
  },
  khovsgol: {
    text: 'Khövsgöl is a deep, clear lake in the mountains of northern Mongolia, close to Russia. It holds most of the country’s fresh water.',
    stories: [
      ['The reindeer herders', 'In the forest near the lake live a few hundred people called the Dukha, or Tsaatan, which means “those who have reindeer”. They live in tents shaped like cones and move several times a year to find food for their animals. They ride the reindeer and drink their milk, but rarely eat them. Their families came from Tuva, which is now part of Russia. Many moved to Mongolia in the 1930s and 1940s, because the Soviet government was taking away people’s animals. They speak their own language and have shamans, people who are believed to talk to spirits.'],
    ],
    fits: 'The lake is about 1,600 metres above sea level. Like Lake Baikal in Russia, it lies in a crack where the land is slowly being pulled apart, and rivers carry its water to Baikal. In winter the ice is more than a metre thick. Lorries used to drive across it with petrol from Russia. About 40 of them sank, and this was banned in 1990 to protect the water. An ice festival is now held there every winter.',
    area: 2760, countries: 'Mongolia',
    know: ['Mongolians call it “Mother Sea”.'],
  },
  poyang: {
    text: 'Poyang Lake is the largest freshwater lake in China, but it shrinks to a small part of its full size every winter. It is in the south-east of the country and is joined to the river Yangtze.',
    stories: [
      ['The Battle of Lake Poyang', 'In the 1360s the Mongols, who ruled China, were losing control, and rebel leaders were fighting one another for power. In 1363 two of them met on this lake with hundreds of thousands of men, in one of the largest naval battles in history. Chen Youliang had huge ships with towers. Zhu Yuanzhang, who had been born into a very poor family, had smaller ones. When the wind was right Zhu sent boats full of gunpowder and straw into Chen’s ships and set them on fire. Chen was killed by an arrow. Five years later Zhu became the first emperor of the Ming dynasty.'],
    ],
    fits: 'When the Yangtze is high in summer, water flows into the lake, and in the dry season it flows out again. In winter the lake becomes grass, mud and pools. Almost all the world’s Siberian cranes, a rare white bird, spend the winter there. For centuries porcelain made in the town of Jingdezhen was shipped across the lake to the rest of the world. The government plans to build a gate that would hold back the water, and scientists have warned that this could harm the birds. Lake Tai is further east.',
    area: 3210, countries: 'China',
  },
  hulun: {
    text: 'Hulun Lake is a large lake on the grasslands of Inner Mongolia, in the north of China, close to the borders of Russia and Mongolia.',
    stories: [
      ['The girl who married Genghis Khan', 'In the 1100s the Onggirat, a Mongol people, lived with their animals in the area around this lake. They were known for the beauty of their women. The boy who later became Genghis Khan was brought to them by his father when he was about nine, to choose a future wife. He chose a girl called Börte, who was ten. After they were married she was kidnapped by an enemy tribe, and he gathered an army to rescue her. This was his first important victory. He went on to rule the largest empire in the world, and Börte was its empress.'],
    ],
    fits: 'A river joins Hulun to a smaller lake, Buir, on the border with Mongolia. In 1939 the Soviet and Mongolian armies defeated a Japanese army near Buir, at the Battle of Khalkhin Gol. It helped to persuade Japan not to attack the Soviet Union in the Second World War. In wet years water from Hulun reaches the river Amur. The Greater Khingan mountains are to the east.',
    area: 2339, countries: 'China',
    know: ['The region of Hulunbuir is named after the two lakes.'],
  },
  tai: {
    text: 'Lake Tai is a large, shallow lake in eastern China, between Shanghai and Nanjing.',
    stories: [
      ['Xi Shi, the beauty who destroyed a kingdom', 'In the 400s BC the kingdom of Yue was defeated by its neighbour Wu. According to a famous Chinese story the king of Yue planned his revenge. His minister, Fan Li, found a beautiful girl called Xi Shi, who washed silk in a river, and she was sent as a gift to the king of Wu. He fell in love with her and stopped paying attention to his duties, and Yue conquered Wu. In one version Xi Shi and Fan Li then sailed away together across Lake Tai and were never seen again. She is remembered as one of the Four Beauties of ancient China.'],
    ],
    fits: 'The country around the lake has long been one of the richest parts of China, known for rice, silk and tea. The Grand Canal, a waterway more than 1,000 miles long that carried grain to the capital, passes close by. The cities of Suzhou and Wuxi are near the lake. In 2007 pollution made poisonous green algae cover the water, and about two million people in Wuxi had no safe tap water for days. It has been cleaner since. Poyang and Hongze are other large lakes in eastern China.',
    area: 2250, countries: 'China',
    know: ['Strangely shaped limestone rocks from the lake, called scholars’ stones, are used to decorate Chinese gardens.'],
  },
  hongze: {
    text: 'Hongze Lake is one of the largest freshwater lakes in China. It is in Jiangsu province, in the east of the country.',
    stories: [
      ['The drowned city of Sizhou', 'In 1194 the Yellow River changed its course and blocked the way of another river, the Huai, to the sea. The water of the Huai spread out and formed this lake. Later emperors built a long dam to raise the lake, so that its water would wash away mud and keep the Grand Canal open. This was the waterway that carried grain to the capital. The city of Sizhou was on the lower ground beside the lake, and in 1680 it was flooded for good. The tombs of the grandparents of the first Ming emperor were near by, and also went under the water. Their stone lions and horses were seen again in a drought in the 1960s.'],
    ],
    fits: 'The lake is higher than the land to the east of it, and is held back by a stone wall more than 40 miles long. The river Huai, which flows through it, is part of the line that divides northern China, where people traditionally grow wheat, from southern China, where they grow rice. Lake Tai, a larger lake, is to the south.',
    countries: 'China',
  },
  zaysan: {
    text: 'Lake Zaysan is in the east of Kazakhstan, near the borders with China and Russia. The river Irtysh flows through it.',
    stories: [
      ['The giant rhinos', 'The rocks near the lake contain fossils of animals that lived about 30 million years ago. Among them are bones of huge relatives of the rhinoceros that had no horns and had long necks, so that they could eat leaves from trees. They were almost 5 metres tall at the shoulder and weighed perhaps 15 tons. They are among the largest mammals that ever walked on land. The lake itself is also extremely old. Scientists think that it has existed for tens of millions of years, and it may be older than Lake Baikal in Russia, which is usually called the oldest in the world.'],
    ],
    fits: 'In 1960 a dam was built further down the Irtysh, at Bukhtarma, and the lake became much larger. The river continues through Kazakhstan to Siberia, where it joins the river Ob. In 1864 Russia and China agreed on a border close to the lake. The Altai Mountains are to the north and the Tarbagatai Mountains to the south.',
    area: 1810, countries: 'Kazakhstan',
    know: ['According to legend its fish saved a starving Mongol people in the 1600s, and so they named it “noble”.'],
  },
  alakol: {
    text: 'Alakol is a salt lake in the east of Kazakhstan, near the border with China.',
    stories: [
      ['The windy gap in the mountains', 'Beside the lake is a long, narrow valley called the Dzungarian Gate. It is the only low way through a line of mountains about 3,000 miles long between Afghanistan and Mongolia, so nomads and armies have used it for thousands of years. Extremely strong winds blow through it, sometimes over 100 miles an hour. In 1253 William of Rubruck, a friar whom the king of France had sent to the Mongols, passed the lake and wrote about the dangerous wind. A railway between China and Kazakhstan now goes through the gap, and it had to be protected from the wind by barriers.'],
    ],
    fits: 'Many people come to the lake in summer because they believe that its salty water and dark mud are good for the skin. In the late 1960s scientists discovered that the relict gull, a bird that was hardly known, was nesting on its islands. Thousands of years ago the lake was joined to Lake Balkhash, a larger one to the west.',
    area: 2650, countries: 'Kazakhstan',
    know: ['The name means “multicoloured lake” in Kazakh.'],
  },
  namtso: {
    text: 'Namtso is a salt lake in Tibet, more than 4,700 metres above sea level. It is one of the holiest lakes for Tibetan Buddhists.',
    stories: [
      ['The pilgrims of the Year of the Sheep', 'Tibetans believe that Namtso is a goddess, and that Nyenchen Tanglha, the snowy mountain beside it, is her husband. Pilgrims walk all the way round the lake to earn merit, a reward for good deeds in this life and the next. It takes ten days or more. The Tibetan calendar runs in cycles of 12 years, and each is named after an animal. In the Year of the Sheep a walk round Namtso is thought to be worth many times more than usual, so huge numbers of people come. Monks once spent whole winters in caves on its islands.'],
    ],
    fits: 'The name means “heavenly lake”. It is about 70 miles north of Lhasa, the capital of Tibet. Nomads with yaks and sheep live on the plains around it. In the 1870s Indian surveyors, who worked secretly for the British, mapped it while they were disguised as pilgrims. They counted their steps on prayer beads. Siling, a lake to the north-west, has grown and is now larger.',
    area: 1920, countries: 'China',
  },
  siling: {
    text: 'Siling Lake, also called Siling Co, is a salt lake in Tibet. It has been growing, and is now the largest lake in the region of Tibet.',
    stories: [
      ['The first people on the high plateau', 'For a long time scientists thought that people had begun to live on the high plateau of Tibet only in the last 15,000 years or so. The air there contains so little oxygen that most people feel ill at first. In 2018 archaeologists announced that they had found thousands of stone tools at Nwya Devu, near this lake, about 4,600 metres above sea level. They are between 30,000 and 40,000 years old. Tibetans have a gene that helps their bodies to live with little oxygen. It seems to have come from the Denisovans, an early kind of human that died out.'],
    ],
    fits: 'The lake is on the Changtang, a cold, dry and almost empty plain in the north of Tibet. Nomads there live in black tents made of yak hair. Tibetan antelopes pass near the lake every year. They were nearly wiped out by hunters, because their soft wool, called shahtoosh, was used to make very expensive shawls. They are now protected, and their numbers have grown. Namtso, another large lake, is to the south-east.',
    area: 1865, countries: 'China',
    know: ['It is growing because of melting glaciers and more rain.'],
  },
  sevan: {
    text: 'Lake Sevan is the largest lake in Armenia and in the whole of the Caucasus region. It is about 1,900 metres above sea level.',
    stories: [
      ['How the lake was partly drained', 'In the 1930s the Soviet government decided to use the water of Lake Sevan for farms and power stations. It planned to let most of the lake run out and to leave only a small one. The level fell by about 19 metres. The water became dirty, and fish began to disappear. In the late 1950s the plan was stopped, because people saw that the lake was being ruined. Since then two long tunnels have been dug to bring in water from other rivers, and the level has risen a little.'],
      ['The monastery on the island', 'In 874 an Armenian princess called Mariam founded a monastery on a small island in the lake. Monks who had behaved badly were sent there, and the rules were very strict. When the water level fell the island became joined to the shore. Two of the old churches are still standing, and are among the most visited places in Armenia.'],
    ],
    fits: 'The lake holds most of the country’s fresh water. In the past the Armenians also lived around two larger lakes, Van and Urmia, which are now in Türkiye and Iran. At Noratus, near the shore, is a cemetery with hundreds of khachkars, stones carved with crosses. The Sevan trout is called ishkhan, which means “prince”.',
    area: 1242, countries: 'Armenia',
  },
  victoria: {
    text: 'Lake Victoria is the largest lake in Africa and the second-largest freshwater lake in the world. It is shared by Uganda, Tanzania and Kenya, and the Nile flows out of it.',
    stories: [
      ['The argument over the source of the Nile', 'In the 1850s nobody in Europe knew where the Nile began. In 1858 the British explorer John Hanning Speke reached the southern shore of this lake and was sure that he had found its source. He named it after Queen Victoria. Richard Burton, who had led the expedition but was too ill to come with him, said that he had no proof. The two men became enemies, and agreed to a public debate in the city of Bath in September 1864. The day before it Speke was killed by his own gun while he was out shooting. Later journeys showed that he had been right.'],
    ],
    fits: 'More than 40 million people live around the lake, and many depend on its fish. It is shallow for its size. It lies between the two branches of the Great Rift Valley, a long line where Africa is slowly splitting apart. In 1901 the British completed a railway from the coast to the Kenyan shore, and steamships were carried up in pieces and put together there. Kampala, the capital of Uganda, is near the northern shore. The Nile flows on from here to Lake Kyoga and Lake Albert.',
    area: 59947, countries: 'Tanzania, Uganda and Kenya',
    know: ['Hundreds of kinds of small, colourful fish called cichlids lived only here. Many died out after a large fish, the Nile perch, was introduced in the 1950s.'],
  },
  tanganyika: {
    text: 'Lake Tanganyika, in the Great Rift Valley of East Africa, is the longest freshwater lake in the world, at about 420 miles. It is also the second deepest, after Lake Baikal in Russia.',
    stories: [
      ['The two small boats that beat a warship', 'During the First World War Germany controlled this lake with armed ships, because it ruled the land on the eastern shore. In 1915 the British sent two motor boats from London to fight them. They travelled by sea, then by train, and then for about 150 miles were pulled through the bush by steam engines and oxen. Their commander, Geoffrey Spicer-Simson, was an odd man who liked to wear a skirt. He called the boats Mimi and Toutou. They captured one German ship and sank another. The story helped to inspire the novel and film The African Queen.'],
    ],
    fits: 'The lake is shared by Tanzania, the Democratic Republic of the Congo, Burundi and Zambia, and holds about a sixth of the unfrozen fresh water on the Earth’s surface. Most of its fish are found nowhere else. In 1960 the scientist Jane Goodall began to study the chimpanzees at Gombe, on the eastern shore, and discovered that they make and use tools. One of the German ships, sunk by its own crew in 1916, was later raised, and as the Liemba it carried passengers for almost 100 years.',
    area: 32900, countries: 'DR Congo, Tanzania, Burundi and Zambia',
    know: ['In 1871 the journalist Henry Morton Stanley found the missing explorer David Livingstone at Ujiji, on the shore, and is said to have asked: “Dr Livingstone, I presume?”', 'Tanzania’s name was made from Tanganyika and Zanzibar, which joined together in 1964.'],
  },
  malawi: {
    text: 'Lake Malawi is a long, deep lake in the Great Rift Valley of East Africa. It has more kinds of fish than any other lake in the world.',
    stories: [
      ['David Livingstone and the slave traders', 'The Scottish explorer David Livingstone reached the lake in 1859. He called it Lake Nyasa, from a local word that simply means “lake”. Because fishermen’s lights shone on the water at night, it is often said that he called it the “lake of stars”. He was shocked to see traders taking thousands of slaves across it each year on their way to the coast. He told people in Britain about it, and missionaries came to the area partly to end the trade. James Chuma, a boy who had been freed from slave traders, joined Livingstone. In 1873 he helped to carry the explorer’s body to the coast.'],
    ],
    fits: 'The lake is about 360 miles long. Most of it belongs to Malawi, and Mozambique and Tanzania have shares. Malawi and Tanzania disagree about where the border is. At least 700 kinds of small, bright fish called cichlids live there, and nearly all of them are found nowhere else. The river Shire carries its water south to the Zambezi. Lake Tanganyika, which is even longer, is to the north-west.',
    area: 29600, countries: 'Malawi, Mozambique and Tanzania',
    know: ['In Tanzania it is still called Lake Nyasa.'],
  },
  turkana: {
    text: 'Lake Turkana is the largest lake in the world in a desert. It is mostly in the north of Kenya, with its northern end in Ethiopia. The water is slightly salty, and often looks green.',
    stories: [
      ['Turkana Boy', 'In August 1984 Kamoya Kimeu, a Kenyan fossil hunter, noticed a small piece of dark bone beside a dry river near this lake. His team, led by Richard Leakey and Alan Walker, dug there for years. They found almost the whole skeleton of a boy who had died about 1.5 million years ago. He belonged to an early human species, Homo erectus, and was about eight or nine years old. He had long legs, like ours, and could walk long distances. It is one of the most complete skeletons of an early human ever found. Stone tools about 3.3 million years old, the oldest known, have been found near the lake as well.'],
    ],
    fits: 'Nearly all the lake’s water comes from the river Omo, in Ethiopia, and people who live by fishing were afraid that a dam built there would lower the level. In recent years the lake has risen instead, and has flooded homes. There are thousands of crocodiles, and volcanoes on islands in the lake. In 1888 European explorers named it after Prince Rudolf of Austria. Kenya changed the name in 1975, to that of the Turkana people who live beside it.',
    area: 6405, countries: 'Kenya and Ethiopia',
    remember: 'Because of its colour it is also called the Jade Sea.',
  },
  albert: {
    text: 'Lake Albert is in the Great Rift Valley, on the border of Uganda and the Democratic Republic of the Congo. The Nile flows through its northern end.',
    stories: [
      ['Samuel and Florence Baker', 'Samuel Baker was a wealthy English explorer. In 1859, in a town that is now in Bulgaria, he saw a young woman called Florence who was about to be sold as a slave. He took her away with him, and she became his partner on his journeys. They set out to find the source of the Nile, and in March 1864, after months of illness and hunger, they became the first Europeans to see this lake. Baker named it after Prince Albert, Queen Victoria’s husband, who had died in 1861. They married in England in 1865. The queen refused to meet Florence, because the two had lived together before they were married.'],
    ],
    fits: 'Before it reaches the lake the Nile passes over Murchison Falls, where the whole river is forced through a gap about 7 metres wide. The river Semliki also flows in, and brings water from Lake Edward. In 2006 oil was found on the Ugandan side. A heated pipeline about 900 miles long was planned to take it to the coast of Tanzania, and work on it began in the 2020s. Many people have protested against it because of the damage to nature.',
    area: 5590, countries: 'Uganda and DR Congo',
  },
  mweru: {
    text: 'Lake Mweru is on the border of Zambia and the Democratic Republic of the Congo. It is part of the longest branch of the river Congo.',
    stories: [
      ['The kings called Kazembe', 'From about 1740 a line of rulers, each called Mwata Kazembe, had a rich kingdom south of this lake. They traded copper, salt, ivory and slaves with both coasts of Africa. In 1798 a Portuguese expedition visited, and described a splendid court with strict rules. In 1867 the Scottish explorer David Livingstone stayed there as the king’s guest. There is still a Mwata Kazembe today. Every July, at a festival called Umutomboko, he performs a dance of victory in a traditional costume, and thousands of people come to watch.'],
    ],
    fits: 'The river Luapula flows into the lake from Lake Bangweulu, and the river Luvua flows out towards the Congo. Families on the two sides are often related. In the 1940s and 1950s there were so many fish that some were used as fertiliser, but later too many were caught and the numbers fell. Lake Tanganyika, which is much larger, is to the north-east.',
    area: 5120, countries: 'Zambia and DR Congo',
  },
  chad: {
    text: 'Lake Chad is a shallow lake on the southern edge of the Sahara Desert, where Chad, Cameroon, Niger and Nigeria meet. It is much smaller than it was in the 1960s.',
    stories: [
      ['The empire beside the lake', 'For about 1,000 years an empire called Kanem–Bornu ruled the land around Lake Chad. It became rich by controlling the end of a trade route across the Sahara, on which salt, cloth, horses and slaves were carried. Its people became Muslims in about the 1000s. In the late 1500s King Idris Alooma bought guns from the Turks and built up a strong army. When British explorers arrived in 1823 they were met by horsemen in armour made of thick padded cloth. The French and the British divided the empire’s land around 1900.'],
    ],
    fits: 'Between the 1960s and the 1980s the lake shrank by about 90 per cent, because there was much less rain and farmers took water from the rivers. Since then it has grown a little. Most of its water comes from the river Chari. Millions of people around it live by farming, fishing and keeping cattle. Since about 2014 the Islamist group Boko Haram, and another group that split from it, have attacked villages and hidden on its islands, and many people have had to leave their homes.',
    area: 2000, countries: 'Chad, Cameroon, Niger and Nigeria',
  },
  tana: {
    text: 'Lake Tana is the largest lake in Ethiopia. The Blue Nile, one of the two main branches of the Nile, flows out of it.',
    stories: [
      ['The monasteries on the islands', 'There are more than 30 islands in the lake, and on many of them are churches and monasteries hundreds of years old. Their walls are covered in bright paintings of saints and Bible stories. Monks on the island of Tana Qirqos say that the Ark of the Covenant, the golden box that held the Ten Commandments in the Bible, was hidden there for 800 years. According to their tradition it was then taken to the town of Axum, where it is still said to be kept. Women are not allowed to land on some of the islands.'],
    ],
    fits: 'The lake is almost 1,800 metres above sea level, in the Ethiopian Highlands. About 20 miles from it the Blue Nile drops over a waterfall called Tis Abay, or “smoking water”. Fishermen still use boats made of papyrus reeds, like those in the pictures of ancient Egypt. In 1770 the Scottish traveller James Bruce reached the area and believed that he had found the source of the Nile. Many people in London did not believe his stories.',
    area: 3200, countries: 'Ethiopia',
  },
  kivu: {
    text: 'Lake Kivu is a deep lake in the Great Rift Valley, between Rwanda and the Democratic Republic of the Congo. Huge amounts of gas are trapped in its water.',
    stories: [
      ['The dangerous gas in the lake', 'Volcanic gases rise from the ground into the bottom of Lake Kivu and stay there, held down by the weight of the water. In 1986 a much smaller lake with the same problem, Lake Nyos in Cameroon, suddenly let out a cloud of gas that killed about 1,700 people in one night. About two million people live around Kivu, and an earthquake or an eruption might one day do the same there. Part of the gas is methane, which can be burned as fuel. Rwanda now pumps it up to make electricity, and this may also make the lake a little safer.'],
    ],
    fits: 'A very active volcano, Nyiragongo, stands near the northern shore. In 2002 its lava flowed through the city of Goma and into the lake. In July 1994, at the end of the genocide in Rwanda, almost a million people escaped to Goma in a few days, and tens of thousands of them died of disease. In January 2025 a rebel group called M23, supported by Rwanda, captured the city. The river Ruzizi takes the lake’s water south to Lake Tanganyika.',
    area: 2700, countries: 'Rwanda and DR Congo',
  },
  edward: {
    text: 'Lake Edward is in the Great Rift Valley, on the border of Uganda and the Democratic Republic of the Congo. It is the smallest of the African Great Lakes.',
    stories: [
      ['The return of the hippos', 'In the 1970s almost 30,000 hippos lived in and around Lake Edward, more than anywhere else in the world. Their dung fed the tiny plants that the fish eat. After wars began in the area in the 1990s, soldiers, rebels and hungry people killed them for their meat and teeth, and by 2005 fewer than 1,000 were left. The number of fish fell as well. Rangers in Virunga National Park have protected the rest, and about 1,500 were counted in 2019. The work is very dangerous, and more than 200 rangers have been killed since the park was founded.'],
    ],
    fits: 'Virunga, on the Congolese side, was created in 1925 and is the oldest national park in Africa. It is also famous for mountain gorillas. Queen Elizabeth National Park is on the Ugandan side. In 2014 a British oil company, Soco, agreed to stop looking for oil in Virunga after a documentary film and many protests. The river Semliki carries water from the lake north to Lake Albert.',
    area: 2325, countries: 'Uganda and DR Congo',
    know: ['The explorer Henry Morton Stanley named it after Queen Victoria’s eldest son, who later became King Edward VII.'],
  },
  bangweulu: {
    text: 'Lake Bangweulu is a shallow lake in the north of Zambia, with very large swamps around it.',
    stories: [
      ['The last journey of David Livingstone', 'The Scottish explorer and missionary David Livingstone spent his last months in the swamps here, very ill, still looking for the source of the Nile. On 1 May 1873 his servants found him dead beside his bed, on his knees as if he were praying. Two of them, James Chuma and Abdullah Susi, decided that his body should go home. They buried his heart under a tree, dried the body in the sun and wrapped it up. Then they and their companions carried it more than 1,000 miles to the coast, which took about nine months. He was buried in Westminster Abbey, in London, in April 1874.'],
    ],
    fits: 'The name is usually said to mean “where the water meets the sky”, because the land is so flat. Tens of thousands of black lechwe, an antelope that lives nowhere else, feed on the wet plains. When the water is high, people live on small islands and fish. The river Luapula flows out of the swamps to Lake Mweru and is part of the longest branch of the river Congo.',
    area: 15100, countries: 'Zambia',
    know: ['Shoebills, tall grey birds with enormous beaks, live in the swamps.'],
  },
  'mai-ndombe': {
    text: 'Lake Mai-Ndombe is a large, shallow lake in the rainforest in the west of the Democratic Republic of the Congo.',
    stories: [
      ['King Leopold’s cruelty', 'From 1885 to 1908 the Congo belonged personally to Leopold II, the king of Belgium, who never went there. The lake was then called Lake Leopold II. His agents forced people in the forests to collect wild rubber, which was needed for tyres. Villages that did not bring enough were burned and people were killed. Soldiers cut off the hands of the dead, and sometimes of the living, to prove that they had not wasted bullets. In 1903 Roger Casement, a British official, travelled through the area and wrote down what people told him. His report shocked Europe, and in 1908 Leopold had to give up the Congo.'],
    ],
    fits: 'Water from the lake flows through the rivers Fimi and Kasai to the Congo. Boats are the main way to travel, and many are overloaded. There have been several terrible accidents on the lake. Bonobos, close relatives of the chimpanzee that are found only in this country, live in the forest near by. The wet ground of the area contains peat, which stores very large amounts of carbon.',
    area: 2300, countries: 'DR Congo',
    know: ['The name means “black water”. The lake is as dark as tea, because leaves from the forest colour it.'],
  },
  rukwa: {
    text: 'Lake Rukwa is a shallow, salty lake in the south-west of Tanzania. Its size changes a great deal from year to year.',
    stories: [
      ['The search for helium', 'Helium is the light gas that makes party balloons float, but its most important use is to cool the machines that hospitals use to scan people’s bodies. It is rare on Earth, and usually it has been found only by accident, by people looking for oil or gas. In 2016 scientists from the universities of Oxford and Durham announced that there was probably a large amount of it in the ground near Lake Rukwa. Heat from volcanoes had released it from very old rocks. It was the first time that anyone had found helium by searching for it on purpose. Since then companies have drilled there and found the gas.'],
    ],
    fits: 'The lake lies in the Great Rift Valley, between the much larger Lake Tanganyika and Lake Malawi, and no river flows out of it. In very dry years it has split into two or nearly disappeared. Crocodiles, hippos and thousands of pelicans live there. The Fipa, the people of the high land to the west, were known for making iron in clay furnaces about 3 metres tall.',
    area: 5760, countries: 'Tanzania',
  },
  kyoga: {
    text: 'Lake Kyoga is a shallow lake with many arms in the middle of Uganda. The Nile flows through it on its way from Lake Victoria to Lake Albert.',
    stories: [
      ['The floating islands that blocked the Nile', 'Thick mats of papyrus and other water plants grow in Lake Kyoga, and some are so large and strong that people can stand on them. In 1998, after very heavy rain, big pieces broke away and floated to the place where the Nile leaves the lake. They blocked it, the water rose, and thousands of people lost their homes and fields. Egypt, which depends on the Nile, helped to pay for machines to clear the channel. It has been blocked again since then. Fishermen have built huts on some of the floating islands.'],
    ],
    fits: 'In the early 1900s steamboats on the lake carried cotton to a railway. In the 1950s a large fish, the Nile perch, was put into the lake to give people more food, as was done in Lake Victoria. It ate many of the smaller fish. Crocodiles also live here. After the lake the Nile continues to Murchison Falls.',
    area: 1720, countries: 'Uganda',
    know: ['Most of the lake is less than 4 metres deep.'],
  },
  abaya: {
    text: 'Lake Abaya is in the Great Rift Valley in the south of Ethiopia. Fine mud in the water makes it reddish-brown.',
    stories: [
      ['The crocodile market', 'Next to Lake Abaya, on the other side of a narrow ridge of land, is a smaller lake called Chamo. At the place where the river Kulfo flows into it, dozens of very large crocodiles lie on the banks in the sun. Some are up to 6 metres long. People call the place the “crocodile market”, though nothing is sold there. Visitors go by boat to see them, along with hippos and pelicans. Both lakes are partly in Nechisar National Park, which also has zebras.'],
    ],
    fits: 'Abaya is one of a line of lakes in the Ethiopian part of the Great Rift Valley, where Africa is slowly splitting apart. In the 1890s an Italian explorer named it Lake Margherita after his queen, but the old name returned. The town above it, Arba Minch, has a name that means “forty springs”, after the springs in the forest below. The Dorze, who live in the hills near by, build tall bamboo houses shaped like beehives. Lake Tana, in the north, is Ethiopia’s largest lake.',
    area: 1162, countries: 'Ethiopia',
    know: ['The ridge between the two lakes is called the Bridge of God.'],
  },
  superior: {
    text: 'Lake Superior is the largest freshwater lake in the world by area. It is on the border of the United States and Canada, and is the largest, deepest and coldest of the five Great Lakes.',
    stories: [
      ['The sinking of the Edmund Fitzgerald', 'The Edmund Fitzgerald was a ship 222 metres long that carried iron ore across the Great Lakes. On 10 November 1975 it was crossing Lake Superior in a violent storm, with waves as high as a house. The captain, Ernest McSorley, told another ship by radio: “We are holding our own.” A few minutes later the ship disappeared, and all 29 men on board died. It was found on the bottom, broken in two, and nobody is sure why it sank. The next year the Canadian singer Gordon Lightfoot had a hit with a song about it.'],
    ],
    fits: 'Lake Superior is about the size of Austria. It is the highest of the Great Lakes, and its water flows into Lake Huron. Large locks at Sault Ste. Marie let ships pass between the two. The Ojibwe, a native people who live around the lake, call it Gichigami, which means “great sea”. Longfellow’s famous poem The Song of Hiawatha is set on its southern shore. People were mining copper here at least 6,000 years ago.',
    area: 82103, countries: 'United States and Canada',
    know: ['It holds more water than the other four Great Lakes put together.'],
    remember: 'The first letters of the word HOMES give the five Great Lakes: Huron, Ontario, Michigan, Erie, Superior.',
  },
  huron: {
    text: 'Lake Huron is the second largest of the five Great Lakes of North America. It lies between Michigan, in the United States, and Ontario, in Canada.',
    stories: [
      ['The great storm of 1913', 'From 7 to 10 November 1913 a storm with snow and winds as strong as a hurricane hit the Great Lakes. Lake Huron had the worst of it. Many captains thought that the storm was over and set out again, and it returned even stronger. Eight large ships sank on Lake Huron, and there were no survivors from them. More than 250 people died on all the lakes. One ship was found floating upside down, and for days nobody could tell which one it was. It is still the deadliest storm in the history of the lakes.'],
    ],
    fits: 'Water flows into Lake Huron from Lake Superior and Lake Michigan, and flows on to Lake Erie. French explorers reached it in 1615 and called it “the freshwater sea”. It is named after the Huron, also called the Wendat, a native people who grew maize near its eastern shore. In 1649 they were defeated and scattered in a war with the Iroquois. Scientists have found lines of stones on the bottom of the lake that hunters may have built about 9,000 years ago, when the water was much lower.',
    area: 59570, countries: 'United States and Canada',
    know: ['Manitoulin, the largest island in any lake in the world, is in it.'],
    remember: 'The first letters of the word HOMES give the five Great Lakes: Huron, Ontario, Michigan, Erie, Superior.',
  },
  michigan: {
    text: 'Lake Michigan is one of the five Great Lakes, and the only one that is entirely in the United States. The cities of Chicago and Milwaukee are on its shore.',
    stories: [
      ['The river that was made to flow backwards', 'In the 1800s Chicago took its drinking water from Lake Michigan, but its sewage flowed down the Chicago River into the same lake. Many people became ill with diseases such as typhoid. The city’s answer was to dig a canal 28 miles long. When it was opened in January 1900, the river turned round and began to flow away from the lake, towards the Mississippi. The people of St Louis, further down the Mississippi, complained that they would now get the dirty water, but they lost in court. On St Patrick’s Day every year the river is dyed bright green.'],
    ],
    fits: 'Chicago grew very quickly in the 1800s, because grain, timber and cattle from the west were brought there to be sent on by ship and train. In July 1915 the Eastland, a steamer full of workers and their families, rolled over beside the quay in the city, and 844 people died. There are very large sand dunes on the eastern shore. Lake Michigan and Lake Huron are joined by a wide channel and are at the same level.',
    area: 57757, countries: 'United States',
    remember: 'The first letters of the word HOMES give the five Great Lakes: Huron, Ontario, Michigan, Erie, Superior.',
  },
  'great-bear': {
    text: 'Great Bear Lake is the largest lake that is entirely in Canada. It is in the Northwest Territories, on the Arctic Circle, and is frozen for more than half the year.',
    stories: [
      ['The Dene who carried uranium', 'From the 1930s radium and then uranium were mined at Port Radium, on the shore of this lake. Some of the uranium was used in the American project that built the first atomic bombs. Men of the Dene, the native people of the area, were hired to carry the heavy sacks on their backs. Nobody told them that the dust was dangerous. Many later died of cancer, and people called their village the “village of widows”, although a government study could not prove that the mine was the cause. In 1998 a group of Dene travelled to Hiroshima, in Japan, to apologise to the survivors of the bomb.'],
    ],
    fits: 'The lake is one of the cleanest large lakes in the world. The only community on it is Délı̨nę, with about 500 people, most of them Dene, who have had their own local government since 2016. The British explorer John Franklin spent the winter of 1825 there, and wrote that his men played hockey on the ice. The town claims to be the birthplace of the sport. Great Slave Lake is to the south, and both lakes drain into the river Mackenzie.',
    area: 31153, countries: 'Canada',
    remember: 'Great Bear is north of Great Slave.',
  },
  'great-slave': {
    text: 'Great Slave Lake, in the Northwest Territories of Canada, is the deepest lake in North America, at 614 metres. The city of Yellowknife is on its northern shore.',
    stories: [
      ['The bomb in the gold mine', 'Yellowknife began as a camp of tents and wooden huts after gold was found beside this lake in the 1930s. In 1992 the owners of the Giant gold mine and its workers had a bitter argument about pay and conditions. The workers went on strike, and the company brought in others to do their jobs. On 18 September 1992 a bomb exploded under a rail car deep underground, and nine men were killed. Roger Warren, one of the strikers, was found guilty of planting it. The gold mines have now closed, and poisonous dust from the Giant mine has to be kept frozen underground so that it does not escape.'],
    ],
    fits: 'The river Mackenzie, the longest in Canada, begins at this lake and flows to the Arctic Ocean. In 1771 the English explorer Samuel Hearne crossed the lake on foot, guided by Matonabbee, a Dene leader. Yellowknife is now one of the best places in the world to see the northern lights. Diamonds are mined further north. Great Bear Lake is to the north-west.',
    area: 27200, countries: 'Canada',
    know: ['It is named after the Slavey, a Dene people, and not after slavery.', 'In winter an ice road crosses part of the lake.'],
    remember: 'Great Slave is south of Great Bear.',
  },
  erie: {
    text: 'Lake Erie is the shallowest and most southern of the five Great Lakes. It is on the border of the United States and Canada, and its water flows out over Niagara Falls.',
    stories: [
      ['The Battle of Lake Erie', 'In the War of 1812 the United States fought Britain and its Canadian colonies. On 10 September 1813 Oliver Hazard Perry, a 28-year-old American officer, met six British ships on Lake Erie with nine of his own, which had been built quickly in the forests beside the lake. His own ship was badly damaged, so he was rowed through the gunfire to another one and continued the fight. The whole British squadron surrendered. He sent a short message that is still famous in America: “We have met the enemy and they are ours.”'],
    ],
    fits: 'Because the lake is shallow it is warmer than the others and has more fish, but storms rise quickly. The Erie Canal, opened in 1825, linked it to New York and helped to make that city the largest in the country. Factories polluted the lake badly in the 1900s. In 1969 the Cuyahoga, a river that flows into it at Cleveland, caught fire because there was so much oil on the water. The shock helped to bring about new laws on clean water. Water flows in from Lake Huron and out to Lake Ontario.',
    area: 25667, countries: 'United States and Canada',
    remember: 'The first letters of the word HOMES give the five Great Lakes: Huron, Ontario, Michigan, Erie, Superior.',
  },
  winnipeg: {
    text: 'Lake Winnipeg is a very large, shallow lake in Manitoba, in the middle of Canada.',
    stories: [
      ['The Icelanders of Gimli', 'In the 1870s many people left Iceland because of poverty, cold winters and a volcanic eruption that covered farms in ash. In October 1875 more than 200 of them came down the Red River on flat boats and landed on the shore of Lake Winnipeg. They called their settlement Gimli, the name of a beautiful place in Norse myth where good people live after the end of the world. In their first winters many died of hunger and smallpox. Others survived, and they ran the area with their own laws and newspaper. An Icelandic festival is still held there every August.'],
    ],
    fits: 'The lake is what is left of Lake Agassiz, an enormous lake that formed when the ice sheets melted at the end of the last ice age. It was larger than all the Great Lakes together. Rivers from as far away as the Rocky Mountains flow into Lake Winnipeg, and the river Nelson carries the water to Hudson Bay. Fertiliser from farms has caused large growths of algae. Lakes Winnipegosis and Manitoba are to the west.',
    area: 24514, countries: 'Canada',
    know: ['The name comes from Cree words for “muddy water”.'],
    remember: 'The city of Winnipeg is not on the lake, but about 40 miles south of it.',
  },
  ontario: {
    text: 'Lake Ontario is the smallest of the five Great Lakes by area, and the last one before the sea. It is on the border of Canada and the United States, and Toronto is on its shore.',
    stories: [
      ['Two warships on the lake bed', 'In the War of 1812 the United States and Britain fought for control of Lake Ontario. In the early hours of 8 August 1813 a sudden storm sank two American ships, the Hamilton and the Scourge, and more than 80 men drowned. One of the 16 survivors, Ned Myers, later told his story to the writer James Fenimore Cooper. In 1973 the ships were found about 90 metres down. The cold, dark water had preserved them so well that they were still standing upright, with their guns and carved wooden figures in place. They have been left there as war graves.'],
    ],
    fits: 'All the water of the other Great Lakes reaches Lake Ontario over Niagara Falls. The St Lawrence then takes it to the Atlantic. The Haudenosaunee, or Iroquois, a union of native nations, lived to the south of the lake. After the American War of Independence thousands of people who had supported Britain moved to its northern shore. Kingston, at the eastern end, was the first capital of the united Province of Canada, in 1841.',
    area: 19011, countries: 'United States and Canada',
    know: ['The name comes from an Iroquoian language and means “great lake” or “beautiful lake”. The province of Ontario is named after it.'],
    remember: 'The first letters of the word HOMES give the five Great Lakes: Huron, Ontario, Michigan, Erie, Superior.',
  },
  nicaragua: {
    text: 'Lake Nicaragua is the largest lake in Central America. In it is Ometepe, an island made of two volcanoes joined by low land.',
    stories: [
      ['Pirates in the middle of the country', 'The Spanish city of Granada stands on the shore of this lake, about 100 miles from the Caribbean, and its people thought that they were safe from pirates. In 1665 Henry Morgan and his men paddled canoes up the San Juan River to the lake, hid during the day, and attacked the city without warning. The Spanish later built a fort beside rapids on the river. In 1762 the British attacked it, just after its commander had died. His daughter Rafaela Herrera, aged 19, took charge of the guns and helped to drive them away. She is a national heroine.'],
    ],
    fits: 'The lake is only about 12 miles from the Pacific. In the 1850s many Americans crossed the country by steamboat on this lake, on their way to look for gold in California. More than once people planned a canal between the two oceans here, before Panama was chosen. In 2013 the government gave a Chinese businessman permission to build one, but it never happened, and the permission was cancelled in 2024. Ancient stone statues can be seen on Ometepe and other islands.',
    area: 8264, countries: 'Nicaragua',
    know: ['Bull sharks, which can live in fresh water, swim up the San Juan River from the sea to the lake.'],
  },
  athabasca: {
    text: 'Lake Athabasca is a long lake in western Canada, on the border of Alberta and Saskatchewan.',
    stories: [
      ['The rise and fall of Uranium City', 'In the late 1940s and early 1950s uranium was found near the northern shore, and a town was built for the miners and their families. It was called Uranium City, and by 1981 several thousand people lived there. It had a new high school named CANDU High, after a type of Canadian nuclear reactor. In December 1981 the mining company announced that it would close the mine in six months. Almost everyone left, and empty houses and shops are still standing. Fewer than 100 people live there now.'],
    ],
    fits: 'The river Athabasca flows into the lake after passing the oil sands of Alberta, where oil is dug from the ground. People in Fort Chipewyan, at the western end, are worried that this pollutes their water and fish. Their town, founded as a fur trading post in 1788, is one of the oldest European settlements in Alberta. In 1789 Alexander Mackenzie set off from there, and followed the river that is now named after him to the Arctic Ocean. The delta where the rivers meet the lake is one of the largest inland deltas in the world, and wild bison live around it.',
    area: 7849, countries: 'Canada',
  },
  reindeer: {
    text: 'Reindeer Lake is a large lake in Canada, on the border of Saskatchewan and Manitoba. It has a very uneven shore and thousands of islands.',
    stories: [
      ['David Thompson, the mapmaker', 'David Thompson was a poor boy from London whose school sent him to Canada at the age of 14 to work in the fur trade. In 1796 he explored a route from Reindeer Lake to Lake Athabasca with two young Dene guides. On the way back he was swept over a waterfall in his canoe, and they lost nearly all their food and clothes. A Dene family saved them. He later travelled about 55,000 miles across North America, often with his wife, Charlotte Small, who was part Cree, and mapped a huge area very accurately. He died poor and almost forgotten in 1857.'],
    ],
    fits: 'Water from the lake flows south to the river Churchill, and on to Hudson Bay. Most people around it are Cree or Dene, two of Canada’s native peoples, and live in a few small villages. In the past great herds of caribou, the North American name for wild reindeer, came here every winter. Visitors fly in to catch pike and trout. Wollaston Lake is close by to the west, and is joined to it by a river.',
    area: 6650, countries: 'Canada',
    know: ['Deep Bay, at the southern end, is a round crater made by a meteorite about 99 million years ago.'],
  },
  nettilling: {
    text: 'Nettilling Lake is on Baffin Island, in the far north of Canada. It is the largest lake in the world on an island.',
    stories: [
      ['The scientist who lived with the Inuit', 'In 1883 a young German, Franz Boas, came to Baffin Island to make maps and study how people lived there. He spent a year with the Inuit, travelled by dog sled and ate the same food. In 1884 he reached the southern shore of the great lake inland, which the Inuit had told him about. He wrote in his diary that the Inuit were as civilised as his friends at home, and that he had no right to look down on them. He later became a professor in New York and one of the founders of modern anthropology. He argued against the idea that some races are better than others.'],
    ],
    fits: 'The lake is close to the Arctic Circle, in the territory of Nunavut, and is covered with ice for most of the year. The river Koukdjuak carries its water west to the sea. The wet plain beside it is one of the most important nesting places in the world for snow geese. Water from Amadjuak, the second-largest lake on the island, flows into Nettilling.',
    area: 5542, countries: 'Canada',
    know: ['The name comes from the Inuktitut word for the ringed seal, because seals live in the lake.'],
  },
  winnipegosis: {
    text: 'Lake Winnipegosis is a long, shallow lake in Manitoba, in the middle of Canada. It is west of the much larger Lake Winnipeg.',
    stories: [
      ['Making salt for the settlers', 'Salty water comes out of the ground at several places along the western shore of this lake. Native people had collected salt there for a long time. From about 1820 Métis families made it to sell. The Métis are descended from native women and European fur traders. They boiled the water in large iron pans until only the salt was left, and carried it by boat to the Red River settlement, where the city of Winnipeg is now. People there needed it to preserve meat and fish. Cheaper salt brought by train and steamboat ended the business in the 1870s.'],
    ],
    fits: 'Fur traders used the lake as part of their route to the west. At the northern end they carried their canoes over a strip of land to Cedar Lake. Later people fished through the ice in winter, and horses pulled the catch to the railway. Many settlers from Ukraine came to the area around 1900, and the town of Dauphin, to the south, has held a large Ukrainian festival since the 1960s. The water flows south and east through Lake Manitoba to Lake Winnipeg.',
    area: 5370, countries: 'Canada',
    know: ['The name means “little muddy water” in Cree.'],
  },
  nipigon: {
    text: 'Lake Nipigon is a large lake in Ontario, in Canada. It is north of Lake Superior, and its water flows into it.',
    stories: [
      ['The red paintings on the cliff', 'On a cliff beside the river Nipigon, close to Lake Superior, are paintings that the Ojibwe, the native people of the area, made with a red mineral called ochre. Nobody knows exactly how old they are. One shows a figure called a maymaygwayshi. In Ojibwe stories these are small, hairy beings who live inside the rocks beside the water, and sometimes play tricks on people or steal fish from their nets. People still leave tobacco there as a gift.'],
    ],
    fits: 'The lake is sometimes called the sixth Great Lake. It is cold and deep, and has hundreds of islands and beaches of black sand. Woodland caribou, a kind of reindeer, live on some of the islands. In 1943 engineers turned the river Ogoki, which used to flow to Hudson Bay, so that its water runs into Lake Nipigon and drives more power stations. That water now passes through the Great Lakes to the Atlantic.',
    area: 4848, countries: 'Canada',
    know: ['The largest brook trout ever caught came from the river Nipigon, in 1915 or 1916. It weighed 14 and a half pounds.'],
  },
  manitoba: {
    text: 'Lake Manitoba is a large, shallow lake in the middle of Canada. The province of Manitoba is named after it.',
    stories: [
      ['The flood of 2011', 'In the spring of 2011 the river Assiniboine was dangerously high. To protect the city of Winnipeg and other places, the province sent a great deal of water through a channel into Lake Manitoba. The lake rose to its highest level for decades, and a storm destroyed many homes on its shores. More than 2,000 people from First Nations, as native communities are called in Canada, had to leave their villages near the lake. Many of them lived in hotels and rented homes for years, and some could not return until 2017 or later. The province has planned a new channel to let water out more quickly.'],
    ],
    fits: 'Water flows in from Lake Winnipegosis, to the north-west, and flows out to Lake Winnipeg, to the east. Delta Marsh, at the southern end, is one of the best-known places for ducks and geese in North America. When the province was created in 1870 Louis Riel, the leader of the Métis, supported the name Manitoba. The Métis are a people descended from native women and European fur traders.',
    area: 4624, countries: 'Canada',
    know: ['The name probably comes from words that mean “the narrows of the Great Spirit”. In a narrow part of the lake the waves make a strange sound on the rocks.'],
  },
  'great-salt': {
    text: 'The Great Salt Lake, in Utah, is the largest salt lake in the western half of the world. Salt Lake City is near by. The lake has been shrinking.',
    stories: [
      ['The gulls that saved the crops', 'The Mormons, members of a church founded in New York state in 1830, were driven out of several places because of their beliefs. In July 1847 their leader, Brigham Young, brought them to the valley beside this lake to settle. The next spring large numbers of insects like grasshoppers began to eat their first crops. According to their tradition they prayed, and gulls flew in and ate the insects. Many Mormons think of it as a miracle. A monument to the gulls stands in Salt Lake City, and the California gull is Utah’s state bird.'],
    ],
    fits: 'Rivers flow into the lake, but none flows out, so the salt that they bring stays behind. It is what is left of a much larger lake from the last ice age, and part of that lake’s dry bed is the Bonneville Salt Flats, where cars have set speed records. In 1970 the artist Robert Smithson built Spiral Jetty, a huge spiral of black rock, out from the shore. Farms and towns take so much water from the rivers that in 2022 the lake was the smallest ever recorded. Dust from its dry bed contains poisons such as arsenic.',
    area: 2460, countries: 'United States',
    know: ['The water is so salty that people float in it very easily.', 'Millions of birds stop here to eat its brine shrimps and flies.'],
  },
  woods: {
    text: 'The Lake of the Woods is on the border of Canada and the United States, where Ontario, Manitoba and Minnesota meet. It has more than 14,000 islands.',
    stories: [
      ['The piece of America that was cut off by mistake', 'In 1783 Britain and the United States agreed on a border after the American War of Independence. They said that it would go to the north-west corner of this lake and then straight west to the river Mississippi. But their map was wrong, and the Mississippi begins further south. The border was later corrected with a line straight down from the corner of the lake. This cut off a small piece of land, the Northwest Angle, which belongs to Minnesota but is joined only to Canada. About 150 people live there. To drive to the rest of their state they have to pass through Canada.'],
    ],
    fits: 'In the 1700s the lake was part of the canoe route that fur traders used to travel west from Lake Superior. The Ojibwe, the native people of the area, painted pictures on the rocks around it. Its water flows down the river Winnipeg to Lake Winnipeg. Many people come in summer to stay in cottages and catch walleye, a popular fish.',
    area: 4350, countries: 'Canada and the United States',
  },
  dubawnt: {
    text: 'Dubawnt Lake is a large, remote lake in Nunavut, in the north of Canada. No trees grow there, and it is covered in ice for most of the year.',
    stories: [
      ['The canoe trip that went wrong', 'In the summer of 1955 Arthur Moffatt, an American teacher, led five young men on a long canoe journey through this empty country. They travelled slowly, and took photographs and enjoyed the wild land, although they were running out of food and winter was coming. On 14 September they went over some rapids north of Dubawnt Lake without checking them first, and two of the canoes turned over. The water was icy, and Moffatt died of cold within hours. The others reached a trading post ten days later. One of them, George Grinnell, wrote a book about it, A Death on the Barrens.'],
    ],
    fits: 'The land west of Hudson Bay is called the Barrens, or the Barren Lands. Large herds of caribou, a kind of reindeer, cross it every year. The Inuit who lived inland here depended on them, and in the 1950s, when the caribou did not come, many starved. The government then moved the survivors to the coast. In 1893 the Canadian geologist Joseph Tyrrell was one of the first outsiders to map the lake. Its water flows to the river Thelon and on to Hudson Bay.',
    area: 3833, countries: 'Canada',
    know: ['The last ice sheet left thousands of long, narrow ridges in the ground near here, all pointing the same way.'],
  },
  amadjuak: {
    text: 'Amadjuak Lake is on Baffin Island, in the far north of Canada. It is the second-largest lake on the island.',
    stories: [
      ['The reindeer farm that failed', 'In 1921 the Hudson’s Bay Company, which traded in furs, tried to start reindeer farming on this part of Baffin Island. It brought about 550 reindeer by ship from Norway, with Sámi herders, the native people of northern Europe who keep reindeer. The company hoped that the Inuit would learn to do the same. But the island did not have enough of the moss that the animals need. Many died, and others wandered off or joined the wild caribou. After a few years the farm was given up and the herders went home.'],
    ],
    fits: 'For thousands of years people have come inland to the lake in summer to hunt caribou. They built lines of stones, shaped like people, to frighten the animals towards the hunters. A figure like this is called an inuksuk, and there is one on the flag of Nunavut, the territory that the lake is in. The nearest town is Kinngait, on the coast to the south-west, which is famous for Inuit art. The lake’s water flows north to Nettilling, the largest lake on the island.',
    area: 3115, countries: 'Canada',
  },
  wollaston: {
    text: 'Wollaston Lake is in the north-east of Saskatchewan, in Canada. It is unusual because water flows out of it in two directions, to two different seas.',
    stories: [
      ['A lake with two ways out', 'Most lakes have only one river flowing out, because water finds the lowest place. Wollaston Lake has two. The river Cochrane leaves on one side, and its water goes through Reindeer Lake to Hudson Bay. The river Fond du Lac leaves on the other side, and its water goes through Lake Athabasca to the Arctic Ocean. The English fur trader and mapmaker Peter Fidler wrote about this when he explored the lake in 1807. It is the largest lake in the world where this happens naturally.'],
    ],
    fits: 'The people of the area are mostly Dene, a native people of northern Canada, and live in a village on the eastern shore. In winter they can drive over the ice to the road on the other side. Some of the richest uranium in the world has been mined near the western side since the 1970s. In 1985 local people blocked the road to the mines for several days, because they were afraid of pollution. The explorer John Franklin named the lake after the English scientist William Hyde Wollaston.',
    area: 2681, countries: 'Canada',
  },
  iliamna: {
    text: 'Iliamna Lake is the largest lake in Alaska. It is in the south-west of the state.',
    stories: [
      ['The fight over the Pebble mine', 'More sockeye salmon return to the rivers around Bristol Bay each year than to any other place in the world, often more than 50 million. Many of them pass through Iliamna Lake to lay their eggs. In the late 1980s one of the world’s largest deposits of copper and gold was found on the hills to the north of the lake. A company planned a huge mine there called Pebble. Fishermen and native Alaskans fought against it for many years, because poisonous waste could kill the salmon. In January 2023 the American government’s environment agency blocked the mine. The company went to court to try to change the decision.'],
    ],
    fits: 'The river Kvichak carries the lake’s water west to Bristol Bay. A few hundred harbour seals live in the lake all year, and it is one of the very few places in the world where seals live in fresh water. People have told stories of a monster in the lake, more than 3 metres long. Some think that it may be a large fish called a sturgeon. There are small villages around the shore, and most can be reached only by plane or boat.',
    area: 2622, countries: 'United States',
  },
  maracaibo: {
    text: 'Lake Maracaibo is a very large body of water in the north-west of Venezuela, joined to the sea by a narrow channel. Because of this link, and because its water is partly salty, some people say that it is a bay and not a lake.',
    stories: [
      ['The oil well that could not be stopped', 'On 14 December 1922 workers were drilling at Cabimas, on the eastern shore, when a well called Barroso No. 2 suddenly blew out. A column of oil about 40 metres high shot into the air and rained down on the houses for nine days. It produced around 100,000 barrels a day. The news brought foreign oil companies to Venezuela, and by the end of the 1920s it sold more oil to other countries than anywhere else in the world. Thousands of wells were drilled in the lake. Many of the old pipes now leak, and the water is badly polluted.'],
    ],
    fits: 'In 1499 European explorers, including Amerigo Vespucci, saw native people’s houses built on posts in the water here. They are said to have been reminded of Venice, and so the country was named Venezuela, “little Venice”. In 1669 the pirate Henry Morgan was trapped in the lake by Spanish ships, and escaped by sending a boat full of gunpowder into them. More lightning strikes here than anywhere else on Earth, mostly at the southern end, where the river Catatumbo flows in. A bridge more than five miles long crosses the channel.',
    area: 13512, countries: 'Venezuela',
    know: ['It is one of the richest oil areas in the world.'],
  },
  patos: {
    text: 'The Lagoa dos Patos is the largest lagoon in Brazil. It is in the far south of the country, and a long strip of sand separates it from the Atlantic.',
    stories: [
      ['Garibaldi’s ships on wheels', 'Giuseppe Garibaldi later helped to unite Italy, but as a young man he fought in South America. In the 1830s people in the far south of Brazil, known as the Ragamuffins, rebelled against the emperor, and Garibaldi commanded their small fleet. In 1839 the emperor’s navy controlled the way out of this lagoon to the sea. Garibaldi had two of his ships put on huge wheels, and about 200 oxen pulled them more than 50 miles across the land to the coast. Soon afterwards he met Anita, a Brazilian woman who became his wife and fought beside him.'],
    ],
    fits: 'The lagoon is about 170 miles long. The city of Porto Alegre is close to the northern end, and the port of Rio Grande is at the southern end, where the water meets the sea. In the 1800s dried beef from the cattle ranches of the area was made by slaves at the town of Pelotas and shipped from there. In May 2024 the worst floods ever recorded in the region covered much of Porto Alegre, and its airport was closed for months. The Lagoa Mirim, another large lagoon, is joined to it in the south.',
    area: 10200, countries: 'Brazil',
    remember: 'The name is often said to mean “lagoon of the ducks”.',
  },
  titicaca: {
    text: 'Lake Titicaca is on the border of Peru and Bolivia, 3,812 metres up in the Andes. It is the largest lake in South America by the amount of water it holds.',
    stories: [
      ['Where the Incas came from', 'The Incas ruled a great empire in the Andes until the Spanish conquered it in the 1530s. They believed that the Sun was born on an island in this lake. In one of their stories the Sun sent his children, Manco Cápac and Mama Ocllo, out from the lake with a golden rod. They were to build a city at the place where it sank easily into the ground. That place was Cusco, which became the Inca capital. Divers have found offerings to the gods on the bottom of the lake, including small gold figures. The island is called the Island of the Sun.'],
    ],
    fits: 'Near the southern shore are the ruins of Tiwanaku, a city that was powerful hundreds of years before the Incas. In the 1860s a British-built steamship, the Yavari, was carried up from the coast in 2,766 pieces by mules, and put together on the lake. The potato was first grown in this part of the Andes. A very large frog, which breathes mostly through its folded skin, lives in the water. Some water flows south towards Lake Poopó, but none of it reaches the sea.',
    area: 8372, countries: 'Peru and Bolivia',
    know: ['The Uros people live on floating islands that they make from reeds.', 'Bolivia has no coast, but it keeps a navy on the lake.'],
  },
  mirim: {
    text: 'The Lagoa Mirim is a large, shallow lagoon on the border of Brazil and Uruguay, close to the Atlantic.',
    stories: [
      ['The gift of half a lagoon', 'Spain and Portugal, and later Uruguay and Brazil, argued and fought over this area for a very long time. In 1851 Uruguay signed a treaty that gave Brazil all the water of the lagoon, so Uruguayans were not even allowed to sail on it. In 1909 Brazil’s foreign minister, the Baron of Rio Branco, decided that this was unfair. He offered Uruguay a share without asking for anything in return, and the border was moved to the middle of the water. This was very unusual. Uruguayans were so grateful that they named a town and an avenue in their capital after him.'],
    ],
    fits: 'The Charrúa and the Minuano, the native peoples of the area, were killed or driven out in the 1700s and 1800s. The land around the lagoon is now used for rice and cattle. Capybaras, the largest rodents in the world, and black-necked swans live there. A canal joins it to the Lagoa dos Patos, a larger lagoon to the north, and a barrier stops salt water from getting in. Between the lagoon and the sea is one of the longest beaches in the world.',
    area: 3750, countries: 'Brazil and Uruguay',
    know: ['The name comes from a word in the Tupi language that means “small”.'],
  },
  'mar-chiquita': {
    text: 'Mar Chiquita is a large salt lake on the plains of central Argentina, north-east of the city of Córdoba. Its size changes a great deal from year to year.',
    stories: [
      ['The grand hotel beside the lake', 'In the early 1900s people began to come to the town of Miramar, on the shore of this lake, because they believed that its salty water and mud could cure illnesses. In the 1940s a German businessman built the Gran Hotel Viena there, with its own power station, bank and heating. It closed soon after it was finished. There are stories that Nazis hid there after the Second World War, but nobody has proved them. From 1977 the lake rose and flooded much of the town. The hotel was left empty at the edge of the water, and visitors can now take tours of it.'],
    ],
    fits: 'Rivers flow into the lake, but no river flows out, and so it is salty. When the water is low, wind blows salt over the farms around it. When it is high, people lose their homes. It is an important place for birds. Hundreds of thousands of small wading birds called Wilson’s phalaropes fly there from North America every year. In 2022 the lake and the marshes beside it became the Ansenuza National Park.',
    area: 2000, countries: 'Argentina',
    know: ['Large numbers of flamingos live here.'],
    remember: 'The name is Spanish for “little sea”.',
  },
  'general-carrera': {
    text: 'Lake General Carrera is a large, deep lake in the Andes of Patagonia, the southern part of South America. Half of it is in Chile and half is in Argentina, where it is called Lake Buenos Aires.',
    stories: [
      ['From sheep farm to national park', 'In 1991 the volcano Hudson, near this lake, had one of the largest eruptions in Chile in the 1900s. Ash fell over a huge area, and about a million sheep died in Argentina. Many of the big sheep farms in the region were already losing money. In 2004 Kris and Doug Tompkins, an American couple who had made their fortunes from outdoor clothing, bought one of them, near the southern end of the lake. They took down the fences and brought back wild animals. In 2018, after Doug’s death, the land was given to Chile as part of the new Patagonia National Park.'],
    ],
    fits: 'It is the second-largest lake in South America after Titicaca, if the Lagoa dos Patos and Lake Maracaibo, which are joined to the sea, are not counted. The Baker, the Chilean river that carries the most water, flows out of it to the Pacific. Although there are glaciers near by, the shore is sunny enough for growing cherries. In Argentina, some way to the east, is the Cave of the Hands, where people left painted outlines of their hands up to about 9,000 years ago.',
    area: 1850, countries: 'Chile and Argentina',
    know: ['The Marble Caves, on the Chilean shore, are blue and white rocks that the waves have carved into tunnels and pillars.'],
  },
  argentino: {
    text: 'Lago Argentino is the largest lake that is entirely in Argentina. It is in the far south, in Patagonia, and several glaciers flow into it.',
    stories: [
      ['The ice dam that collapses', 'The Perito Moreno Glacier is a river of ice about three miles wide that ends in this lake. Every few years it moves forward until it touches the land opposite and cuts one part of the lake off from the rest. The water behind it can rise by more than 20 metres. In the end the water breaks through, and a huge arch of ice falls into the lake with a noise like thunder. Crowds come to see it. For many years the glacier stayed about the same size while most others shrank, but since about 2022 it has been shrinking as well.'],
    ],
    fits: 'The glaciers come from the Southern Patagonian Ice Field, the largest area of ice in the southern half of the world outside Antarctica. The town of El Calafate, on the shore, is named after a bush with dark blue berries. People say that anyone who eats them will return to Patagonia. In 1921 and 1922 soldiers shot hundreds of farm workers in this region who had gone on strike. Water from Lago Viedma, to the north, flows into Lago Argentino, and the river Santa Cruz takes it to the Atlantic.',
    area: 1415, countries: 'Argentina',
  },
  viedma: {
    text: 'Lago Viedma is a long lake in Patagonia, in the far south of Argentina. A large glacier, also called Viedma, ends in its western part.',
    stories: [
      ['The disputed climb of Cerro Torre', 'Cerro Torre is a thin tower of rock and ice near this lake, and one of the hardest mountains in the world to climb. In 1959 the Italian Cesare Maestri said that he and an Austrian, Toni Egger, had reached the top. Egger was killed by an avalanche on the way down, and the camera was lost with him. Later climbers found no sign that the two had ever been on the upper part, and most experts now think that the story was untrue. In 1970 Maestri returned and used a machine to drill hundreds of bolts into the rock, and this made people even angrier. In 1974 another Italian group reached the top.'],
    ],
    fits: 'The other famous mountain here is Fitz Roy, first climbed by two Frenchmen in 1952. The Tehuelche, the native people, called it Chaltén, “smoking mountain”, because there is often cloud at the top. The village of El Chaltén was founded in 1985 to strengthen Argentina’s claim to land that Chile also wanted. The lake is named after Antonio de Viedma, a Spaniard who reached it in 1782. Its water flows south to Lago Argentino.',
    area: 1193, countries: 'Argentina',
    know: ['Measurements announced in recent years show that it is about 900 metres deep, which would make it the deepest lake in the Americas.'],
  },
  ohiggins: {
    text: 'Lake O’Higgins is a very deep lake in Patagonia, in the far south of South America. It is shared by Chile and Argentina, and Argentines call their part Lake San Martín.',
    stories: [
      ['The dispute over the Desert Lagoon', 'For almost 100 years Chile and Argentina could not agree on the border near this lake. Both claimed the valley around a small lake to the south called the Laguna del Desierto, or “Desert Lagoon”, although it is surrounded by forest. In November 1965 Argentine border police met a small group of Chilean police there and shots were fired. A Chilean officer, Hernán Merino, was killed, and he is remembered as a hero in his country. In 1994 an international court gave almost all of the valley to Argentina. Today walkers can cross the border there, with the help of two boats.'],
    ],
    fits: 'The lake has eight long arms, and glaciers drop icebergs into it. Villa O’Higgins, a village of a few hundred people at the end of the main road through Chilean Patagonia, is near by. The two names of the lake honour two generals who fought together for independence from Spain: Bernardo O’Higgins of Chile, whose father came from Ireland, and José de San Martín of Argentina. The river Pascua carries its water to the Pacific.',
    area: 1013, countries: 'Chile and Argentina',
    know: ['It was long thought to be the deepest lake in the Americas, at 836 metres. Newer measurements suggest that Lago Viedma, to the south, is deeper.'],
  },
  poopo: {
    text: 'Lake Poopó is a shallow salt lake on the high plain of Bolivia. In December 2015 it dried up almost completely.',
    stories: [
      ['The fishing people who lost their lake', 'The Uru are one of the oldest peoples of the Andes. A group of them lived beside Lake Poopó for centuries, on fish, birds and eggs, and did not farm the land. In 2014 and 2015 the lake shrank quickly. There was little rain, the weather was warmer, and farms and mines had taken water from the rivers that feed it. Millions of fish died, and boats were left lying on dry mud. The Uru had lost their way of life. Many went to work in salt mines or moved to the cities, and only a few hundred people still live in their three villages. Some water has come back in wet years, but not enough.'],
    ],
    fits: 'Water from Lake Titicaca flows to Poopó down the river Desaguadero. Even in good years the lake was only a few metres deep, and it has nearly dried up several times before. The mining city of Oruro, near the northern end, is famous for a carnival with dancers dressed as devils. Waste from its mines polluted the lake. Further south is Uyuni, the largest salt flat in the world, which was once also a lake.',
    area: 1000, countries: 'Bolivia',
  },
  llanquihue: {
    text: 'Lake Llanquihue is the second-largest lake in Chile. It is in the south of the country, and Osorno, a volcano shaped like a perfect cone, stands beside it.',
    stories: [
      ['The German settlers', 'In the 1850s the government of Chile wanted European farmers to settle in the wet forests of the south. In 1852 Vicente Pérez Rosales, the official in charge, brought German families to this lake. To clear the land he had already paid a local man called Pichi Juan to set fire to the forest, and it burned for about three months. The Mapuche and the Huilliche, the native peoples of the area, lost much of their land. Towns such as Puerto Varas and Frutillar still have German-style wooden houses and churches, and their cafés sell cakes called kuchen. A classical music festival is held at Frutillar every summer.'],
    ],
    fits: 'Osorno looks so much like Mount Fuji in Japan that the two are often compared. Charles Darwin saw it erupt in January 1835, during his voyage on HMS Beagle. Calbuco, another volcano near by, erupted suddenly in April 2015. South of the lake is Monte Verde, where archaeologists found signs that people were living about 14,500 years ago, earlier than experts had thought possible in the Americas. The river Maullín carries the lake’s water to the Pacific.',
    area: 871, countries: 'Chile',
  },
  'nahuel-huapi': {
    text: 'Nahuel Huapi is a deep blue lake in the Andes, in the south-west of Argentina. The town of Bariloche, known for skiing and chocolate, is on its shore.',
    stories: [
      ['The nuclear secret that was not true', 'In 1948 the president of Argentina, Juan Perón, gave an Austrian scientist called Ronald Richter a large amount of money to work in secret on Huemul, an island in this lake. Richter said that he could make energy in the same way as the Sun does. In March 1951 Perón announced to the world that he had succeeded. Scientists in other countries were amazed, but it soon became clear that Richter had proved nothing, and in 1952 the project was closed. An unexpected result was that Bariloche later became a real centre of nuclear research, because of the equipment that was left there.'],
    ],
    fits: 'In 1903 the explorer Francisco Moreno gave land beside the lake to the nation, and it became the start of Argentina’s first national park. Swiss and German settlers came to Bariloche, and its buildings look like those of the Alps. After the Second World War some Nazis hid in the area. One of them, Erich Priebke, lived openly in the town until an American television reporter found him in 1994. He was sent to Italy and convicted. The river Limay carries the lake’s water towards the Atlantic.',
    area: 530, countries: 'Argentina',
    know: ['The name means “island of the jaguar” in the Mapuche language.', 'Some people say that a monster called Nahuelito lives in the lake.'],
  },
  'colhue-huapi': {
    text: 'Colhué Huapi is a very shallow lake in Patagonia, in the south of Argentina. In recent years it has mostly been dry.',
    stories: [
      ['A lake that turned to dust', 'Colhué Huapi was once more than 300 square miles of water, with a small fishing industry. It was never more than a few metres deep, and strong Patagonian winds dried it quickly. The river Senguer feeds it, but farms and towns take water from the river first. After the 2000s less and less reached the lake. Satellite photographs from 2013 show storms of dust rising from the dry bed, and in 2016 one stretched all the way to the Atlantic, about 90 miles away. By 2021 the lake was completely dry. Sand and dust blown from it have buried fences and grass on the farms beside it.'],
    ],
    fits: 'Lake Musters, right beside it to the west, is fed by the same river, but it is much deeper and still has water. The town of Sarmiento is between the two. Welsh settlers and Boers, who had left South Africa after losing a war against the British in 1902, were among the people who came to farm in the area. Near by is a forest of trees that turned to stone about 65 million years ago.',
    area: 810, countries: 'Argentina',
    know: ['The name is Mapuche, and is usually said to mean “red island”.'],
  },
  musters: {
    text: 'Lake Musters is in Patagonia, in the south of Argentina. It supplies drinking water to Comodoro Rivadavia, an oil city on the coast.',
    stories: [
      ['The Englishman who lived with the Tehuelche', 'The lake is named after George Musters, a British naval officer. In 1869 he joined a group of the Tehuelche, the native people of Patagonia, and travelled with them for about a year. They rode more than 1,000 miles, and hunted guanacos, which are relatives of the llama, and rheas, large birds like ostriches. Many Europeans thought of the Tehuelche as savages. In his book, At Home with the Patagonians, Musters described them as kind, honest and good to their children. It is one of the best records of their way of life, which soon afterwards was destroyed when the Argentine army took over their land.'],
    ],
    fits: 'The river Senguer brings water to the lake from the Andes. A long pipeline takes some of it to Comodoro Rivadavia and other dry towns on the Atlantic coast. The Argentine explorer Francisco Moreno gave the lake its name in the 1870s. Colhué Huapi, the lake beside it, was always very shallow and has mostly dried up, and people are worried because the level of Musters is falling too. In the town of Sarmiento there is a park with full-size models of dinosaurs.',
    area: 450, countries: 'Argentina',
  },
  ranco: {
    text: 'Lake Ranco is in the south of Chile, in a region with many lakes and volcanoes. It has 13 islands.',
    stories: [
      ['The largest earthquake ever measured', 'On 22 May 1960 an earthquake of magnitude 9.5, the strongest ever recorded, hit the south of Chile. It is known as the Valdivia earthquake, after a city north-west of the lake. Whole towns were destroyed, and the coast sank by up to 2 metres in places. The sea rose in giant waves that crossed the Pacific and killed people in Hawaii and Japan. Between 1,000 and 6,000 people died. Two days later a volcano near Lake Ranco, Cordón Caulle, began to erupt. Scientists think that the earthquake set it off.'],
    ],
    fits: 'The Mapuche, the native people of southern Chile, defended their land against the Spanish for about 300 years. In the late 1800s settlers took much of the land around the lake, often by tricking people into signing papers that they could not read. Many Mapuche-Huilliche families still live on Huapi, the largest island. The shore now has dairy farms and holiday homes. The river Bueno carries the lake’s water to the Pacific. Llanquihue, a larger lake, is to the south.',
    area: 442, countries: 'Chile',
  },
  eyre: {
    text: 'Lake Eyre, officially called Kati Thanda–Lake Eyre, is a huge salt lake in the desert of South Australia. It is usually dry. On the rare occasions when it is full it is the largest lake in Australia.',
    stories: [
      ['Donald Campbell’s speed record', 'Donald Campbell was a British racing driver who wanted to set the world land speed record in a car called Bluebird. He chose the flat, hard salt of Lake Eyre, where it had hardly rained for years. When he arrived in 1963 it rained heavily, the lake flooded, and he had to give up. He returned the next year. On 17 July 1964 he drove at 403 miles an hour, although the salt was still damp and breaking up under the wheels. On the last day of that year he also set the water speed record, on another lake in Australia. Nobody else has ever broken both in one year. He died in 1967, trying to go even faster on Coniston Water in England.'],
    ],
    fits: 'Rivers from about a sixth of Australia flow towards this lake, but they are dry for most of the time, and none of the water reaches the sea. After heavy rain in Queensland, hundreds of miles away, water arrives weeks later. Fish and shrimps appear, and tens of thousands of pelicans fly in to breed. The Arabana, the Aboriginal people of the area, consider the lake sacred, and there are strict rules about going on to it. It is named after Edward John Eyre, who in 1840 was the first European to see it.',
    area: 9500, countries: 'Australia',
    know: ['Its lowest part is about 15 metres below sea level, and is the lowest place in Australia.'],
  },
  torrens: {
    text: 'Lake Torrens is a long, narrow salt lake in South Australia. It is dry nearly all the time.',
    stories: [
      ['The explorer who thought that his way was blocked', 'In 1839 and 1840 the English explorer Edward John Eyre tried to travel north from the settlements in South Australia. Each time he found a shining salt lake in front of him, with soft mud under the crust. He decided that they were all parts of one enormous lake shaped like a horseshoe, and that nobody could get through. He gave the name Mount Hopeless to the hill where he turned back. For almost 20 years his map discouraged others. In 1858 explorers found that there were really several separate lakes, with dry land between them.'],
    ],
    fits: 'The lake is about 150 miles long and lies just west of the Flinders Ranges. It has filled with water only a few times since Europeans arrived, in 1897 and in 1989. Several Aboriginal peoples have sacred stories about it, including the Kokatha, the Barngarla and the Adnyamathanha. Copper lies deep under the area, and there have been court cases about whether companies should be allowed to drill on the lake. Lake Eyre is to the north.',
    area: 5745, countries: 'Australia',
  },
  gairdner: {
    text: 'Lake Gairdner is a large salt lake in South Australia, about 270 miles north-west of the city of Adelaide. It is usually dry, with a thick white crust of salt.',
    stories: [
      ['Speed Week', 'Almost every year, usually in March, hundreds of people bring cars, motorbikes and home-made machines to Lake Gairdner to see how fast they can go. The event is called Speed Week. It has been held here since the 1990s, because the salt is flat, hard and more than a metre thick in places. There are no buildings or shops for miles, so everybody camps. Drivers have to clean the red mud from their wheels before they go on to the salt, to keep it white. Some reach more than 300 miles an hour. If it rains the whole event has to be cancelled.'],
    ],
    fits: 'The lake is about 100 miles long. To the south are the Gawler Ranges, red hills made by very old volcanoes, with rocks that look like the pipes of an organ. The land belongs to several Aboriginal peoples, including the Barngarla, the Kokatha and the Wirangu. The governor of South Australia named it in 1857 after Gordon Gairdner, an official in London. Lake Torrens is to the north-east.',
    area: 4351, countries: 'Australia',
  },
  mackay: {
    text: 'Lake Mackay is the largest of hundreds of salt lakes in the deserts of western and central Australia. It is on the border of Western Australia and the Northern Territory.',
    stories: [
      ['The Pintupi Nine', 'In October 1984 a family of nine people came out of the desert near this lake. They were Pintupi, an Aboriginal people. Most of the Pintupi had moved to towns 20 years earlier, but this family had stayed. They had been living as their ancestors did, walking from one waterhole to the next and hunting lizards and other animals. They had seen planes in the sky, but knew nothing about modern Australia. Newspapers called them “the lost tribe”, although they were not lost: they knew the land very well. They met relatives and settled at Kiwirrkurra. Several of them became famous artists.'],
    ],
    fits: 'The Pintupi call the lake Wilkinkarra. In their stories a great fire once burned across it. It is more than 60 miles across, and from the air it looks like a white maze with red islands. The salty mud contains potash, which is used to make fertiliser, and a company wants to mine it. Lake Amadeus, a smaller salt lake, is to the south-east.',
    area: 3494, countries: 'Australia',
    know: ['It is named after Donald Mackay, an Australian explorer whose team saw it from a plane in 1930.'],
  },
  frome: {
    text: 'Lake Frome is a large, flat salt lake in South Australia, east of the Flinders Ranges. It hardly ever has water in it.',
    stories: [
      ['The snake that drank the lake', 'The Adnyamathanha are the Aboriginal people of the Flinders Ranges. In one of their stories a giant snake called Akurra came down from the mountains because he was thirsty, and drank all the water in Lake Frome. It was salty and made him ill. He dragged his heavy body back to the hills and carved out a winding gorge, Arkaroola, on the way. He is still sleeping there, and when people hear the ground rumble they say that it is his stomach. There really are many small earthquakes in the area.'],
    ],
    fits: 'This is one of a group of salt lakes that lie around the Flinders Ranges in the shape of a horseshoe. The others include Lake Torrens and Lake Eyre. The surface is so flat and bright that scientists use it to check the cameras on satellites. The Dingo Fence, about 3,500 miles long, passes near by. It was built to keep wild dogs away from sheep. Uranium has been mined to the west of the lake. The Adnyamathanha name for it is Munda.',
    area: 2596, countries: 'Australia',
  },
  barlee: {
    text: 'Lake Barlee is a large salt lake in Western Australia. It is usually dry, and fills with water about once in ten years.',
    stories: [
      ['The birds that know when it has rained', 'The banded stilt is a black and white wading bird that lives on the coast of southern Australia. When heavy rain fills a salt lake far inland, thousands of stilts arrive within days to breed. They eat the tiny shrimps that hatch in the water. Lake Barlee is one of the places where they nest. Scientists did not find any breeding place until 1930. In the 2010s they attached small trackers to some of the birds, and one flew more than 1,000 miles in just over two days. Nobody knows for certain how they can tell that it has rained so far away.'],
    ],
    fits: 'In 1869 a young surveyor, John Forrest, led an expedition to this area to look for Ludwig Leichhardt, an explorer who had disappeared with all his men in 1848. He found no trace of him, but he mapped the lake. In 1890 Forrest became the first premier of Western Australia. The lake lies along the course of a river that dried up millions of years ago. There are sheep farms and mines for gold and iron in the region.',
    area: 1980, countries: 'Australia',
    know: ['It is named after Frederick Barlee, a government official in Perth.'],
  },
  carnegie: {
    text: 'Lake Carnegie is a large salt lake in the middle of Western Australia, on the edge of the desert. It has water only after rare heavy rain.',
    stories: [
      ['The expedition across the desert', 'David Carnegie was the son of a Scottish earl, and came to Australia to look for gold. In July 1896 he set out with four men and nine camels to cross the deserts from south to north and see what was there. They travelled about 1,400 miles and found almost nothing but sand. To find water he captured Aboriginal people, and gave them salty food until they were thirsty enough to lead him to a well. Even some people of the time thought that this was cruel. One of his men was killed in an accident. Carnegie wrote a book about the journey, and died in Nigeria in 1900, aged 29. The lake was named after him.'],
    ],
    fits: 'In most years the lake is a wide area of red mud and salt. To the west, at Wiluna, is the start of the Canning Stock Route, a track more than 1,100 miles long. It was built between 1908 and 1910 so that cattle could be driven across the desert from one well to the next. Today people drive along it for adventure. Aboriginal groups own much of the land to the north. Lake Barlee, another salt lake, is to the south-west.',
    area: 5714, countries: 'Australia',
  },
  moore: {
    text: 'Lake Moore is a long, narrow salt lake in Western Australia, north-east of the city of Perth. It is usually dry.',
    stories: [
      ['The girls who followed the fence', 'In the early 1900s fences were built across Western Australia, including this area, to keep rabbits away from farms. At that time the government took many Aboriginal children away from their families. In 1931 three girls, Molly, Daisy and Gracie, were taken from Jigalong, in the north of the state, to a settlement called Moore River, north of Perth. The next day they escaped. They knew that a rabbit fence ran past their home, so they found it and followed it for much of the way, about 1,000 miles. Gracie was caught, but Molly and her sister Daisy reached home after about nine weeks. The film Rabbit-Proof Fence tells their story.'],
    ],
    fits: 'The lake is where the wheat fields of Western Australia end and dry bush begins. Farmers cut down so many trees that salty water rose from under the ground and ruined some of their land. In late winter, after rain, wild flowers called everlastings cover the ground with pink, white and yellow. To the south-west is New Norcia, a monastery town founded by Spanish monks in 1847. Lake Barlee, a larger salt lake, is to the east.',
    countries: 'Australia',
  },
  amadeus: {
    text: 'Lake Amadeus is a long salt lake in the centre of Australia, about 30 miles north of Uluru, the famous red rock. It is almost always dry.',
    stories: [
      ['The lake that stopped Ernest Giles', 'In October 1872 the explorer Ernest Giles saw a group of huge rounded rocks far away to the south. They were Kata Tjuta, near Uluru, and he wanted to reach them. Lake Amadeus was in the way. It looked solid, but under the thin crust of salt was deep mud, and his horses sank into it and could hardly be pulled out. He had to turn back. In July 1873 William Gosse went round the lake and became the first European to reach Uluru. Giles later crossed the western deserts twice, but he died poor, working as a clerk in a gold town.'],
    ],
    fits: 'The lake is about 110 miles long. Many people see it from the plane when they fly to Uluru: it is a line of bright white between red sand dunes. Giles wanted to name it after a friend who had paid for his journey, but the friend preferred to honour King Amadeus of Spain. The Anangu, the Aboriginal people of the area, own much of the land around it. The MacDonnell Ranges are to the north-east.',
    area: 1032, countries: 'Australia',
  },
  murray: {
    text: 'Lake Murray is the largest lake in Papua New Guinea. It is in the swamps in the south-west of the country, and can be about five times bigger in the rainy season.',
    stories: [
      ['Frank Hurley’s journey by seaplane', 'Frank Hurley was an Australian photographer, famous for his pictures of Ernest Shackleton’s expedition to Antarctica, when their ship was crushed by ice. In 1922 he brought two seaplanes to Papua to make a film. His team also travelled by boat up the river Fly to Lake Murray, where few outsiders had ever been. The people there had lived in fear of raids by headhunters, and kept decorated human heads in their houses. Hurley photographed them, and took away objects without proper permission. The government criticised him for it, and he was not allowed to come back.'],
    ],
    fits: 'The lake lies between two large rivers, the Fly and the Strickland, and is joined to the Strickland. When that river is high, its water flows back into the lake. Large mats of floating grass grow on the water. People catch barramundi, a fish that can be over a metre long, and hunt and farm crocodiles for their skins. Mines in the mountains have polluted the rivers since the 1980s. The lake is named after Hubert Murray, an Australian who governed Papua from 1908 to 1940.',
    area: 647, countries: 'Papua New Guinea',
    know: ['Its shore has so many bends that it is more than 1,200 miles long.'],
  },
  taupo: {
    text: 'Lake Taupō is the largest lake in New Zealand. It is in the middle of the North Island, and fills the crater of an enormous volcano.',
    stories: [
      ['How fire came to the mountains', 'The Māori, the first people of New Zealand, tell of Ngātoro-i-rangi, a priest who arrived by canoe from Hawaiki, their legendary homeland. He explored this area and climbed Mount Tongariro, south of the lake, but he was so cold that he almost died. He called to his sisters in Hawaiki to send him fire. They sent it under the ground, and wherever it came up for a moment it made hot springs and volcanoes. At last it burst out of the mountain and warmed him. A giant carving of his face, made in the 1970s, can be seen on a cliff beside the lake.'],
    ],
    fits: 'About 25,000 years ago one of the largest eruptions of the past 100,000 years created most of the hole that the lake now fills. The Waikato, New Zealand’s longest river, flows out at the northern end. In 1887 Horonuku Te Heuheu, a chief of the Ngāti Tūwharetoa, the Māori people of the area, gave the tops of the three volcanoes south of the lake to the nation, and they became its first national park. Trout, brought from other countries in the late 1800s, now attract many fishermen.',
    area: 616, countries: 'New Zealand',
    know: ['The volcano’s last large eruption, in about AD 232, was one of the most violent in the past 5,000 years.', 'The lake is nearly as large as Singapore.'],
  },
  'te-anau': {
    text: 'Lake Te Anau is the largest lake on the South Island of New Zealand. It is on the edge of Fiordland, a wild region of mountains and deep sea inlets.',
    stories: [
      ['The bird that came back', 'The takahē is a large blue and green bird that cannot fly. By the early 1900s everyone thought that it was extinct, because nobody had seen one since 1898. Geoffrey Orbell, a doctor who loved the outdoors, did not believe it. On 20 November 1948 he and his friends found some takahē in a remote valley above this lake. The government closed the valley to protect them. Stoats, which British settlers had brought to New Zealand, killed many, and by the early 1980s there were only about 120. With a lot of help there are now more than 500.'],
    ],
    fits: 'The lake has three long arms that reach into the mountains. At the end of one of them is the start of the Milford Track, a walk of about 33 miles that is often called the finest in the world. In the 1960s and early 1970s people fought a plan to raise Lake Manapouri, the next lake to the south, for a power station. More than 264,000 people signed a petition, and in 1973 the government agreed to protect it. Lake Wakatipu is to the east.',
    area: 344, countries: 'New Zealand',
    know: ['Visitors can go by boat through caves on the shore that are lit by thousands of glow-worms.'],
  },
  wakatipu: {
    text: 'Lake Wakatipu is a long lake on the South Island of New Zealand, shaped like the letter Z or a flash of lightning. The holiday town of Queenstown is on its shore.',
    stories: [
      ['The sleeping giant', 'A Māori story explains the shape of the lake. A giant called Matau kidnapped Manata, the daughter of a chief, and tied her to himself. Matakauri, a young man who loved her, waited until a warm wind made the giant sleep. He set Manata free and then set fire to the giant. The heat burned a deep hole in the ground in the shape of a person who is lying on one side with bent knees. Rain and melted snow filled it. The heart of the giant could not be destroyed, and people said that this is why the water rises and falls slightly every few minutes. Scientists explain it by wind and air pressure.'],
    ],
    fits: 'The lake was really made by a glacier, and is about 380 metres deep. In 1862 gold was found in the river Arrow by Jack Tewa, a Māori sheep shearer, and thousands of miners arrived. Queenstown grew from a sheep farm. The Earnslaw, a steamship built in 1912, still carries passengers on the lake. In 1988 the first permanent place for bungee jumping in the world was opened at a bridge near the town. Lake Te Anau is over the mountains to the west.',
    area: 295, countries: 'New Zealand',
  },
};
