// What to say about each lake in the World Geography quizzes (quizzes/map/topics/lakes.js), by its code.
//
//   text      a short summary, in our own words
//   area      in square kilometres, left out where it’s not agreed
//   countries where it is
//   know      a fact or two worth knowing
//   remember  a way to remember it, if there’s a good one
//
// After a change: npm run check-learn

export const LAKES = {
  ladoga: {
    text: 'The largest lake in Europe. It drains through the Neva to Saint Petersburg.',
    area: 17891, countries: 'Russia',
    know: ['In the Second World War trucks crossed its ice to bring food into besieged Leningrad: the Road of Life.', 'It has its own kind of seal.'],
  },
  onega: {
    text: 'Europe’s second largest lake, just north-east of Ladoga.',
    area: 9891, countries: 'Russia',
    know: ['On the island of Kizhi stands a wooden church with 22 domes, built without nails, so the story goes.'],
  },
  vanern: {
    text: 'The largest lake in Sweden, and in the whole European Union.',
    area: 5650, countries: 'Sweden',
    know: ['The Göta Canal goes through it, joining the two sides of Sweden by water.'],
    remember: 'Vänern is bigger than Vättern, and further west.',
  },
  saimaa: {
    text: 'The largest lake in Finland, a maze of islands and channels in the south-east.',
    area: 4279, countries: 'Finland',
    know: ['About 500 Saimaa ringed seals live here and nowhere else.'],
  },
  peipus: {
    text: 'It lies on the border of Estonia and Russia.',
    area: 3555, countries: 'Estonia and Russia',
    know: ['In the Battle on the Ice in 1242, Alexander Nevsky beat the Teutonic Knights on it.'],
  },
  vattern: {
    text: 'A long, thin, very clear lake in southern Sweden.',
    area: 1912, countries: 'Sweden',
    know: ['Towns round it drink its water almost untreated.', 'Thousands of cyclists ride all the way round it every June.'],
  },
  beloye: {
    text: 'A shallow, almost round lake in north-west Russia, on the waterway between the Volga and the Baltic.',
    area: 1130, countries: 'Russia',
    know: ['Its name means white lake.'],
  },
  malaren: {
    text: 'It stretches inland from Stockholm, and drains into the Baltic in the middle of the city.',
    area: 1140, countries: 'Sweden',
    know: ['The Viking town of Birka was on an island in it.'],
  },
  vygozero: {
    text: 'A lake in Karelia that became much bigger when it was dammed.',
    area: 1250, countries: 'Russia',
    know: ['The White Sea to Baltic canal, dug by Stalin’s prisoners in the 1930s, goes through it.'],
  },
  inari: {
    text: 'A lake with thousands of islands in the far north of Finland, inside the Arctic Circle.',
    area: 1040, countries: 'Finland',
    know: ['It’s in the homeland of the Sámi, whose parliament in Finland is in the village of Inari.'],
  },
  paijanne: {
    text: 'Finland’s second largest lake, long and narrow, running north to south.',
    area: 1070, countries: 'Finland',
    know: ['Helsinki’s tap water comes from it, through one of the longest rock tunnels in the world.'],
  },
  topozero: {
    text: 'A lake in Karelia, near the Finnish border, frozen for about half the year.',
    area: 986, countries: 'Russia',
    know: ['It’s joined to Lake Pyaozero, and both were raised by dams.'],
  },
  ilmen: {
    text: 'A shallow lake beside the old city of Veliky Novgorod.',
    area: 982, countries: 'Russia',
    know: ['It was on the trade route the Vikings used to reach Constantinople.'],
  },
  oulujarvi: {
    text: 'A big, open lake in the middle of Finland.',
    area: 928, countries: 'Finland',
    know: ['It’s sometimes called the Kainuu Sea.'],
  },
  pielinen: {
    text: 'A lake in eastern Finland, under the hills of Koli.',
    area: 894, countries: 'Finland',
    know: ['The view over it from Koli has inspired Finnish painters and is thought of as the national landscape.'],
  },
  imandra: {
    text: 'The largest lake on the Kola Peninsula, inside the Arctic Circle.',
    area: 876, countries: 'Russia',
    know: ['Its shores have some of Russia’s biggest mines, and one of its nuclear power stations.'],
  },
  segozero: {
    text: 'A lake in Karelia that was raised by a dam in the 1950s.',
    area: 906, countries: 'Russia',
    know: ['Its name comes from a Finnic word for bright or clear.'],
  },
  pyaozero: {
    text: 'A lake in the north of Karelia, near the Finnish border.',
    area: 659, countries: 'Russia',
    know: ['It lies next to Paanajärvi National Park.'],
  },
  balaton: {
    text: 'The largest lake in central Europe, and the nearest thing Hungary has to a seaside.',
    area: 600, countries: 'Hungary',
    know: ['It’s so shallow that you can wade out a long way on the southern side. The average depth is about three metres.'],
  },
  geneva: {
    text: 'A crescent on the border of Switzerland and France. The Rhône flows in at one end and out at the other, at Geneva.',
    area: 580, countries: 'Switzerland and France',
    know: ['Mary Shelley began Frankenstein beside it in the cold, wet summer of 1816.', 'In French it’s Lac Léman.'],
  },
  constance: {
    text: 'The Rhine flows through it, at the edge of the Alps.',
    area: 536, countries: 'Germany, Switzerland and Austria',
    know: ['No border was ever agreed in the middle of its main part.', 'The first Zeppelin airship flew over it in 1900.'],
    remember: 'In German it’s the Bodensee.',
  },
  caspian: {
    text: 'The largest lake in the world. It’s salty, though only about a third as salty as the ocean.',
    area: 389000, countries: 'Russia, Kazakhstan, Turkmenistan, Iran and Azerbaijan',
    know: ['Most of the world’s caviar once came from its sturgeon.', 'Its surface is about 28 metres below sea level, and falling.'],
  },
  baikal: {
    text: 'The deepest lake in the world, at 1,642 metres, and the oldest, at about 25 million years.',
    area: 31722, countries: 'Russia',
    know: ['It holds more than a fifth of all the fresh water on the Earth’s surface.', 'The Baikal seal lives only here.'],
  },
  balkhash: {
    text: 'A long, curved lake in the east of Kazakhstan.',
    area: 16400, countries: 'Kazakhstan',
    know: ['Its western half is fresh and its eastern half is salty.'],
  },
  aral: {
    text: 'It was once the fourth largest lake in the world. After the 1960s the rivers feeding it were turned aside to grow cotton, and most of it dried up.',
    area: 8000, countries: 'Kazakhstan and Uzbekistan',
    know: ['Rusting fishing boats lie in the desert it left behind.', 'A dam finished in 2005 has brought the northern part partly back to life.'],
  },
  'issyk-kul': {
    text: 'A deep mountain lake, the second largest in the world so high up, after Titicaca. It never freezes, though snowy peaks surround it.',
    area: 6236, countries: 'Kyrgyzstan',
    know: ['Its name means warm lake.'],
  },
  'tonle-sap': {
    text: 'The largest lake in South-east Asia. In the wet season the Mekong rises so much that the river draining it runs backwards, and the lake grows to several times its size.',
    area: 2700, countries: 'Cambodia',
    know: ['People live on it in floating villages. The temples of Angkor are near its northern end.'],
  },
  qinghai: {
    text: 'The largest lake in China, a salt lake high on the Tibetan Plateau.',
    area: 4543, countries: 'China',
    know: ['Its name means blue sea, and the whole province is named after it.'],
  },
  urmia: {
    text: 'A very salty lake in north-west Iran, which has shrunk to a small part of its old size.',
    area: 6000, countries: 'Iran',
    know: ['Its water can turn red with algae.', 'Almost nothing lives in it but brine shrimps, which feed flamingos.'],
  },
  van: {
    text: 'The largest lake in Türkiye, in the far east of the country. Its water is salty and full of soda.',
    area: 3755, countries: 'Türkiye',
    know: ['Only one kind of fish lives in the main lake.', 'There’s a 10th century Armenian church on its island of Akdamar.'],
  },
  tuz: {
    text: 'A huge, shallow salt lake in the middle of Türkiye. It mostly dries up in summer.',
    area: 1600, countries: 'Türkiye',
    know: ['Much of the country’s salt comes from it.', 'Its name just means salt.'],
  },
  khanka: {
    text: 'It lies across the border of China and Russia, north of Vladivostok.',
    area: 4070, countries: 'Russia and China',
    know: ['Its wetlands are a stop for huge numbers of birds flying between Siberia and Australia.'],
  },
  uvs: {
    text: 'The largest lake in Mongolia, a salty one, with its northern tip in Russia.',
    area: 3350, countries: 'Mongolia and Russia',
    know: ['It can be 25°C there in summer and below −40°C in winter.'],
  },
  khovsgol: {
    text: 'A deep, clear lake in the mountains of northern Mongolia. It holds most of the country’s fresh water.',
    area: 2760, countries: 'Mongolia',
    know: ['Its water ends up in Lake Baikal.', 'It’s sometimes called the younger sister of the sea.'],
  },
  poyang: {
    text: 'China’s largest freshwater lake, though it shrinks to a fraction of its size in the dry season.',
    area: 3210, countries: 'China',
    know: ['Nearly all the world’s Siberian cranes spend the winter here.'],
  },
  hulun: {
    text: 'A large lake on the grasslands of Inner Mongolia, near the Russian border.',
    area: 2339, countries: 'China',
    know: ['The region of Hulunbuir is named after it and another lake, Buir.'],
  },
  tai: {
    text: 'A big, shallow lake between Shanghai and Nanjing.',
    area: 2250, countries: 'China',
    know: ['Its oddly shaped limestone rocks, called scholars’ stones, are prized in Chinese gardens.', 'Suzhou and Wuxi are on its shores.'],
  },
  hongze: {
    text: 'One of China’s largest freshwater lakes, in Jiangsu.',
    countries: 'China',
    know: ['It grew huge after the Yellow River changed course in 1194 and blocked the Huai River’s way to the sea.'],
  },
  zaysan: {
    text: 'The Irtysh flows through it, near where Kazakhstan, China and Russia meet.',
    area: 1810, countries: 'Kazakhstan',
    know: ['It may be tens of millions of years old, which would make it one of the oldest lakes in the world.'],
  },
  alakol: {
    text: 'A salt lake in eastern Kazakhstan, near the Chinese border.',
    area: 2650, countries: 'Kazakhstan',
    know: ['It lies beside the Dzungarian Gate, a windy gap in the mountains where nomads and armies crossed into Asia’s west.'],
  },
  namtso: {
    text: 'A salt lake in Tibet, more than 4,700 metres up, and one of the holiest to Tibetans.',
    area: 1920, countries: 'China',
    know: ['Pilgrims walk all the way round it.'],
  },
  siling: {
    text: 'A salt lake in Tibet, which has overtaken Namtso as the largest in the region.',
    area: 1865, countries: 'China',
    know: ['It’s growing because the glaciers that feed it are melting.'],
  },
  sevan: {
    text: 'The largest lake in Armenia and the Caucasus, 1,900 metres up.',
    area: 1242, countries: 'Armenia',
    know: ['Its level was dropped by about 20 metres in Soviet times, which turned an island with a 9th century monastery into a peninsula.'],
  },
  victoria: {
    text: 'The largest lake in Africa, and the second largest freshwater lake in the world. The Nile flows out of it.',
    area: 59947, countries: 'Tanzania, Uganda and Kenya',
    know: ['Hundreds of kinds of cichlid fish evolved here. Many died out after Nile perch were put in, in the 1950s.', 'John Hanning Speke named it after the queen in 1858.'],
  },
  tanganyika: {
    text: 'The longest freshwater lake in the world, and the second deepest after Baikal. It lies in the Great Rift Valley.',
    area: 32900, countries: 'DR Congo, Tanzania, Burundi and Zambia',
    know: ['Stanley met Livingstone on its shore in 1871.', 'Tanzania’s name is made from Tanganyika and Zanzibar.'],
  },
  malawi: {
    text: 'A long, deep lake in the Great Rift Valley with more kinds of fish than any other in the world.',
    area: 29600, countries: 'Malawi, Mozambique and Tanzania',
    know: ['In Tanzania it’s called Lake Nyasa.'],
  },
  turkana: {
    text: 'The largest desert lake in the world, salty and green, in the dry north of Kenya.',
    area: 6405, countries: 'Kenya and Ethiopia',
    know: ['The skeleton of Turkana Boy, about 1.5 million years old, was found near it in 1984.'],
    remember: 'Its nickname is the Jade Sea.',
  },
  albert: {
    text: 'One of the lakes of the Great Rift Valley, on the border of Uganda and DR Congo. The Nile passes through its northern end.',
    area: 5590, countries: 'Uganda and DR Congo',
    know: ['It was named after Queen Victoria’s husband, who had just died.'],
  },
  mweru: {
    text: 'It lies on the border of Zambia and DR Congo, on the longest arm of the Congo River.',
    area: 5120, countries: 'Zambia and DR Congo',
    know: ['Its name just means lake.'],
  },
  chad: {
    text: 'A shallow lake on the edge of the Sahara, where four countries meet. It has shrunk by about 90% since the 1960s.',
    area: 2000, countries: 'Chad, Cameroon, Niger and Nigeria',
    know: ['About 7,000 years ago it was larger than the Caspian Sea is today.'],
  },
  tana: {
    text: 'The largest lake in Ethiopia, and the source of the Blue Nile.',
    area: 3200, countries: 'Ethiopia',
    know: ['Old monasteries stand on its islands.'],
  },
  kivu: {
    text: 'A deep lake in the Great Rift Valley, between Rwanda and DR Congo.',
    area: 2700, countries: 'Rwanda and DR Congo',
    know: ['Huge amounts of carbon dioxide and methane are dissolved deep down in it. Rwanda uses the methane to make electricity.'],
  },
  edward: {
    text: 'The smallest of the African Great Lakes, on the border of Uganda and DR Congo.',
    area: 2325, countries: 'Uganda and DR Congo',
    know: ['Henry Morton Stanley named it after the Prince of Wales, later Edward VII.'],
  },
  bangweulu: {
    text: 'A shallow lake with vast swamps round it, in northern Zambia.',
    area: 15100, countries: 'Zambia',
    know: ['David Livingstone died near it in 1873.', 'Shoebills, tall birds with enormous beaks, live in the swamps.'],
  },
  'mai-ndombe': {
    text: 'A shallow lake deep in the rainforest of DR Congo.',
    area: 2300, countries: 'DR Congo',
    know: ['Its name means black water: it’s stained like tea by the forest.', 'It used to be named after King Leopold II of Belgium.'],
  },
  rukwa: {
    text: 'A shallow, soda lake in south-west Tanzania, whose size changes hugely from year to year.',
    area: 5760, countries: 'Tanzania',
    know: ['Helium has been found under the land round it.'],
  },
  kyoga: {
    text: 'A shallow, weedy lake with many arms in the middle of Uganda. The Nile flows through it on the way from Lake Victoria to Lake Albert.',
    area: 1720, countries: 'Uganda',
    know: ['Few parts of it are more than four metres deep.'],
  },
  abaya: {
    text: 'A lake in the Great Rift Valley in southern Ethiopia, coloured red by its mud.',
    area: 1162, countries: 'Ethiopia',
    know: ['A strip of land called the Bridge of God is all that divides it from Lake Chamo.'],
  },
  superior: {
    text: 'The largest freshwater lake in the world by area, and the biggest, coldest and deepest of the Great Lakes.',
    area: 82103, countries: 'United States and Canada',
    know: ['It could hold all the other Great Lakes put together.', 'The ore ship Edmund Fitzgerald sank in a storm on it in 1975, and Gordon Lightfoot wrote a hit song about it.'],
    remember: 'HOMES gives you the five Great Lakes: Huron, Ontario, Michigan, Erie, Superior.',
  },
  huron: {
    text: 'The second largest of the Great Lakes, between Michigan and Ontario.',
    area: 59570, countries: 'United States and Canada',
    know: ['It has the largest island in any lake in the world, Manitoulin, which has lakes of its own.', 'It’s really one lake with Lake Michigan, joined at the Straits of Mackinac.'],
    remember: 'HOMES gives you the five Great Lakes: Huron, Ontario, Michigan, Erie, Superior.',
  },
  michigan: {
    text: 'The only one of the Great Lakes entirely in the United States. Chicago and Milwaukee are on it.',
    area: 57757, countries: 'United States',
    know: ['The dunes on its eastern side are some of the largest beside fresh water in the world.'],
    remember: 'HOMES gives you the five Great Lakes: Huron, Ontario, Michigan, Erie, Superior.',
  },
  'great-bear': {
    text: 'The largest lake entirely in Canada, on the Arctic Circle. It’s frozen for more than half the year.',
    area: 31153, countries: 'Canada',
    know: ['Uranium ore from a mine on its shore was used in making the first atomic bombs.', 'Fewer than 1,000 people live on it, in the only village, Délı̨nę.'],
    remember: 'Great Bear is north of Great Slave.',
  },
  'great-slave': {
    text: 'The deepest lake in North America, at 614 metres. The city of Yellowknife is on it.',
    area: 27200, countries: 'Canada',
    know: ['It’s named after the Slavey people, not after slavery.', 'In winter an ice road runs across a bay of it, from Yellowknife to the village of Dettah.'],
    remember: 'Great Slave is south of Great Bear.',
  },
  erie: {
    text: 'The shallowest and southernmost of the Great Lakes. It empties over Niagara Falls.',
    area: 25667, countries: 'United States and Canada',
    know: ['In 1969 a river flowing into it, the Cuyahoga at Cleveland, was so polluted that it caught fire.'],
    remember: 'HOMES gives you the five Great Lakes: Huron, Ontario, Michigan, Erie, Superior.',
  },
  winnipeg: {
    text: 'A large, shallow lake in Manitoba, all that’s left, with its neighbours, of a vast lake from the end of the ice age.',
    area: 24514, countries: 'Canada',
    know: ['Its name comes from the Cree for muddy water.'],
    remember: 'The city of Winnipeg is about 40 miles south of it, not on it.',
  },
  ontario: {
    text: 'The smallest of the Great Lakes by area, and the last before the sea. Toronto is on it.',
    area: 19011, countries: 'United States and Canada',
    know: ['Its name is an Iroquoian word for great lake or beautiful lake, and the province took its name from it.'],
    remember: 'HOMES gives you the five Great Lakes: Huron, Ontario, Michigan, Erie, Superior.',
  },
  nicaragua: {
    text: 'The largest lake in Central America. Two volcanoes joined by a strip of land make an island in it, Ometepe.',
    area: 8264, countries: 'Nicaragua',
    know: ['Bull sharks swim up a river into it from the Caribbean.', 'More than once it was nearly made part of a canal between the oceans, before Panama was chosen.'],
  },
  athabasca: {
    text: 'A long lake on the border of Alberta and Saskatchewan.',
    area: 7849, countries: 'Canada',
    know: ['Its sand dunes are the largest in the world so far north.'],
  },
  reindeer: {
    text: 'A lake on the border of Saskatchewan and Manitoba, with a ragged shore and thousands of islands.',
    area: 6650, countries: 'Canada',
    know: ['One deep, round bay in it was made by a meteorite about 99 million years ago.'],
  },
  nettilling: {
    text: 'A cold, flat lake on Baffin Island.',
    area: 5542, countries: 'Canada',
    know: ['It’s the largest lake in the world on an island.'],
  },
  winnipegosis: {
    text: 'A long lake in Manitoba, west of Lake Winnipeg.',
    area: 5370, countries: 'Canada',
    know: ['Its name means little muddy water: it’s Lake Winnipeg’s name with a small ending.'],
  },
  nipigon: {
    text: 'A lake in Ontario that flows into Lake Superior, and is sometimes called the sixth Great Lake.',
    area: 4848, countries: 'Canada',
    know: ['The largest brook trout ever caught came from the river below it in 1915.'],
  },
  manitoba: {
    text: 'The third of Manitoba’s big lakes, south of Winnipegosis. The province is named after it.',
    area: 4624, countries: 'Canada',
    know: ['The name probably means the narrows of the Great Spirit, from the noise the waves made on the rocks.'],
  },
  'great-salt': {
    text: 'The largest salt lake in the Western Hemisphere, beside Salt Lake City in Utah. It’s shrinking fast.',
    area: 2460, countries: 'United States',
    know: ['People float in it like corks.', 'It’s what’s left of a much bigger lake from the ice age, whose dry bed is the Bonneville Salt Flats.'],
  },
  woods: {
    text: 'A lake of more than 14,000 islands where Ontario, Manitoba and Minnesota meet.',
    area: 4350, countries: 'Canada and the United States',
    know: ['A mapmaker’s mistake left a piece of Minnesota, the Northwest Angle, cut off on the Canadian side of it.'],
  },
  dubawnt: {
    text: 'A remote lake on the treeless land of Nunavut. It’s icy for most of the year.',
    area: 3833, countries: 'Canada',
    know: ['An ice sheet left hundreds of long ridges in the ground near it, all pointing the same way.'],
  },
  amadjuak: {
    text: 'The second largest lake on Baffin Island. It drains into the largest, Nettilling.',
    area: 3115, countries: 'Canada',
    know: ['Amadjuak and Nettilling are both in Nunavut.'],
  },
  wollaston: {
    text: 'A lake in north-east Saskatchewan.',
    area: 2681, countries: 'Canada',
    know: ['It drains two ways, to the Arctic Ocean and to Hudson Bay, which is very rare for a natural lake so big.'],
  },
  iliamna: {
    text: 'The largest lake in Alaska.',
    area: 2622, countries: 'United States',
    know: ['It has one of the world’s few groups of freshwater seals.', 'People tell stories of a monster in it.'],
  },
  maracaibo: {
    text: 'A huge, brackish bay in north-west Venezuela, joined to the sea by a narrow gap. Some call it a lake and some don’t.',
    area: 13512, countries: 'Venezuela',
    know: ['It’s one of the oldest and richest oilfields in the world.', 'Lightning flashes over it on more than 100 nights a year, more than anywhere else.', 'Houses on stilts here are said to have given Venezuela its name, little Venice.'],
  },
  patos: {
    text: 'The largest lagoon in Brazil, in the far south, behind a long bar of sand.',
    area: 10200, countries: 'Brazil',
    know: ['Porto Alegre is at its northern end.'],
    remember: 'Its name is often said to mean lagoon of the ducks.',
  },
  titicaca: {
    text: 'The largest lake in South America by the water it holds, 3,812 metres up in the Andes.',
    area: 8372, countries: 'Peru and Bolivia',
    know: ['The Uros people live on it on islands made of reeds.', 'Bolivia keeps its navy here, though it has no coast.', 'In Inca belief the Sun was born on one of its islands.'],
  },
  mirim: {
    text: 'A lagoon on the border of Brazil and Uruguay, joined by a channel to the Lagoa dos Patos.',
    area: 3750, countries: 'Brazil and Uruguay',
    know: ['Its name is from the Tupi for small.'],
  },
  'mar-chiquita': {
    text: 'A salt lake on the plains of central Argentina. Its size changes a great deal.',
    area: 2000, countries: 'Argentina',
    know: ['The resort of Miramar was drowned when it rose in the late 1970s.', 'Thousands of flamingos live on it.'],
    remember: 'Its name means little sea.',
  },
  'general-carrera': {
    text: 'The deepest lake in South America after O’Higgins, in Patagonia. The Argentines call their side Lake Buenos Aires.',
    area: 1850, countries: 'Chile and Argentina',
    know: ['The Marble Caves on its shore are swirling blue and white, carved by the waves.'],
  },
  argentino: {
    text: 'The largest lake entirely in Argentina. The Perito Moreno Glacier ends in it.',
    area: 1415, countries: 'Argentina',
    know: ['Every few years the glacier dams one arm of the lake, until the water bursts through.'],
  },
  viedma: {
    text: 'A long lake in Patagonia, fed by a glacier of the same name.',
    area: 1193, countries: 'Argentina',
    know: ['The mountain village of El Chaltén, near its western end, is the base for climbing Fitz Roy.'],
  },
  ohiggins: {
    text: 'The deepest lake in the Americas, at 836 metres, in the far south of Patagonia.',
    area: 1013, countries: 'Chile and Argentina',
    know: ['It’s named after Bernardo O’Higgins, a hero of Chile’s independence whose father was Irish.', 'On the Argentine side it’s Lake San Martín, after their own hero.'],
  },
  poopo: {
    text: 'A shallow salt lake on the high plain of Bolivia. In 2015 it dried up almost completely.',
    area: 1000, countries: 'Bolivia',
    know: ['The Uru people who fished it had to leave.'],
  },
  llanquihue: {
    text: 'A lake in southern Chile with the perfect cone of the Osorno volcano on its shore.',
    area: 871, countries: 'Chile',
    know: ['German settlers founded the towns round it in the 1850s.'],
  },
  'nahuel-huapi': {
    text: 'A deep blue lake in the Andes. The ski resort of Bariloche is on it.',
    area: 530, countries: 'Argentina',
    know: ['It’s in Argentina’s oldest national park.', 'Like Loch Ness, it’s supposed to have a monster: Nahuelito.'],
  },
  'colhue-huapi': {
    text: 'A very shallow lake in Patagonia, next to Lago Musters.',
    area: 810, countries: 'Argentina',
    know: ['It has almost dried up in recent years, and dust blows off its bed.'],
  },
  musters: {
    text: 'A lake in Patagonia that supplies water to the oil city of Comodoro Rivadavia.',
    area: 450, countries: 'Argentina',
    know: ['It’s named after George Musters, a British sailor who rode the length of Patagonia with the Tehuelche people in 1869 and 1870.'],
  },
  ranco: {
    text: 'A lake with 13 islands in Chile’s lake district.',
    area: 442, countries: 'Chile',
    know: ['People still live on Huapi, the largest of the islands, most of them Mapuche.'],
  },
  eyre: {
    text: 'The lowest place in Australia, about 15 metres below sea level, and the largest lake when it’s full. That happens only a few times a century.',
    area: 9500, countries: 'Australia',
    know: ['Donald Campbell set a land speed record on its dry salt in 1964.', 'Its official name is Kati Thanda–Lake Eyre.'],
  },
  torrens: {
    text: 'A long salt lake in South Australia, dry nearly all the time.',
    area: 5745, countries: 'Australia',
    know: ['It’s thought to have filled with water only once or twice since settlers came.'],
  },
  gairdner: {
    text: 'A large salt lake in South Australia, north of the Eyre Peninsula.',
    area: 4351, countries: 'Australia',
    know: ['Every March people race cars across it for land speed records.'],
  },
  mackay: {
    text: 'The largest of hundreds of salt lakes in the desert on the border of Western Australia and the Northern Territory.',
    area: 3494, countries: 'Australia',
    know: ['It’s named after Donald Mackay, who found it from the air in 1930.'],
  },
  frome: {
    text: 'A big, flat salt lake east of the Flinders Ranges, in South Australia.',
    area: 2596, countries: 'Australia',
    know: ['In the stories of the Adnyamathanha people, a giant serpent drank it dry.'],
  },
  barlee: {
    text: 'A dry salt lake in Western Australia that fills about once in ten years.',
    area: 1980, countries: 'Australia',
    know: ['When it does, tens of thousands of banded stilts come to breed on its islands.'],
  },
  carnegie: {
    text: 'A salt lake in the middle of Western Australia, which only fills after rare heavy rain.',
    area: 5714, countries: 'Australia',
    know: ['It’s named after David Carnegie, who explored the deserts here in the 1890s.'],
  },
  moore: {
    text: 'A long, narrow salt lake in Western Australia, north-east of Perth.',
    countries: 'Australia',
    know: ['It’s on the edge of the state’s wheat country.'],
  },
  amadeus: {
    text: 'A salt lake in the centre of Australia, about 30 miles north of Uluru.',
    area: 1032, countries: 'Australia',
    know: ['The explorer Ernest Giles, stopped by its mud in 1872, wanted to call it after his friend Baron von Mueller. Mueller chose a king of Spain instead.'],
  },
  murray: {
    text: 'The largest lake in Papua New Guinea, in the swamps of the south-west. It grows about five times larger in the wet season.',
    area: 647, countries: 'Papua New Guinea',
    know: ['Its long, tangled shore is many times longer than the lake itself.'],
  },
  taupo: {
    text: 'The largest lake in New Zealand, in the crater of a huge volcano.',
    area: 616, countries: 'New Zealand',
    know: ['It last erupted in about AD 232, one of the biggest eruptions of the past 5,000 years.', 'It’s about the size of Singapore.'],
  },
  'te-anau': {
    text: 'The largest lake on New Zealand’s South Island, and the way in to Fiordland.',
    area: 344, countries: 'New Zealand',
    know: ['The takahē, a big blue bird thought to be extinct, was found again in mountains near it in 1948.', 'Caves on its shore are lit by glow-worms.'],
  },
  wakatipu: {
    text: 'A long lake shaped like a lightning bolt, with Queenstown on it.',
    area: 295, countries: 'New Zealand',
    know: ['Its level rises and falls by several inches every half hour or so. In legend it’s the heartbeat of a giant.'],
  },
};
