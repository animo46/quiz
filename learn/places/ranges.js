// What to say about each mountain range in the World Geography quizzes (quizzes/map/topics/ranges.js), by its code.
// Where two share a code in different regions, the region is added, as in the World list (topics/world-list.js).
//
//   text      a short summary, in our own words
//   top       its highest point, and height in metres
//   countries where it is
//   know      a fact or two worth knowing
//   remember  a way to remember it, if there’s a good one
//
// After a change: npm run check-learn

export const RANGES = {
  alps: {
    text: 'The highest mountains lying entirely in Europe, curving from the Mediterranean to Vienna. The great rivers Rhine, Rhône and Po all rise in them.',
    top: 'Mont Blanc', height: 4809, countries: 'France, Switzerland, Italy, Monaco, Liechtenstein, Austria, Germany and Slovenia',
    know: ['Mont Blanc was first climbed in 1786.', 'Hannibal took elephants across them in 218 BC to attack Rome.'],
  },
  pyrenees: {
    text: 'A wall of mountains between France and Spain, from the Atlantic to the Mediterranean, with little Andorra in the middle.',
    top: 'Aneto', height: 3404, countries: 'France, Spain and Andorra',
    know: ['The toughest climb of many a Tour de France, the Tourmalet, is here.'],
  },
  apennines: {
    text: 'The backbone of Italy, running almost the whole length of the country.',
    top: 'Corno Grande', height: 2912, countries: 'Italy and San Marino',
    know: ['Italian wolves and the rare Marsican brown bear live in them.', 'The Tiber and the Arno both rise here.'],
  },
  carpathians: {
    text: 'A great arc of mountains through central and eastern Europe. More than half of it is in Romania.',
    top: 'Gerlachovský štít', height: 2655, countries: 'Czechia, Poland, Slovakia, Hungary, Ukraine, Romania and Serbia',
    know: ['They have Europe’s largest number of brown bears outside Russia.', 'Transylvania, home of Dracula, is inside their curve.'],
  },
  caucasus: {
    text: 'They run between the Black Sea and the Caspian Sea, and are often taken as the border between Europe and Asia.',
    top: 'Mount Elbrus', height: 5642, countries: 'Russia, Georgia, Azerbaijan and Armenia',
    know: ['Elbrus, a sleeping volcano, is usually counted as the highest mountain in Europe.', 'In Greek myth, Prometheus was chained to a mountain here.'],
  },
  ural: {
    text: 'A long, low range running north to south through Russia. It’s the usual border between Europe and Asia.',
    top: 'Mount Narodnaya', height: 1894, countries: 'Russia and Kazakhstan',
    know: ['They’re among the oldest mountains in the world, and full of iron, copper and gemstones.'],
  },
  scandinavian: {
    text: 'They run the length of Norway and along the Swedish border. On the west they drop straight into the sea in the fjords.',
    top: 'Galdhøpiggen', height: 2469, countries: 'Norway, Sweden and Finland',
    know: ['Galdhøpiggen, in Norway, is the highest mountain in northern Europe.'],
  },
  'dinaric-alps': {
    text: 'Rugged limestone mountains along the Adriatic coast, from Slovenia to Albania, full of caves and disappearing rivers.',
    top: 'Maja Jezercë', height: 2694, countries: 'Italy, Slovenia, Croatia, Bosnia and Herzegovina, Serbia, Montenegro, Kosovo and Albania',
    know: ['The word karst, for this kind of limestone country, comes from the Slovenian end of them.'],
  },
  balkan: {
    text: 'They cross Bulgaria from west to east, all the way to the Black Sea.',
    top: 'Botev Peak', height: 2376, countries: 'Bulgaria and Serbia',
    know: ['The whole Balkan Peninsula takes its name from them.', 'Bulgarians call them Stara Planina, the old mountain.'],
  },
  pindus: {
    text: 'The backbone of mainland Greece, running north to south down the middle.',
    top: 'Smolikas', height: 2637, countries: 'Greece and Albania',
    know: ['The Vikos Gorge here is one of the deepest in the world for its width.', 'The rock-top monasteries of Meteora are at its eastern edge.'],
  },
  cantabrian: {
    text: 'They run along Spain’s green north coast, and carry on the line of the Pyrenees to the west.',
    top: 'Torre de Cerredo', height: 2648, countries: 'Spain',
    know: ['Their best known part is the Picos de Europa.', 'Brown bears still live here.'],
  },
  'sierra-nevada-europe': {
    text: 'The highest mountains of mainland Spain, near Granada. You can ski here within sight of the Mediterranean.',
    top: 'Mulhacén', height: 3479, countries: 'Spain',
    know: ['Its name means snowy range.', 'Mulhacén is named after a king of Granada said to be buried on it.'],
  },
  'sierra-morena': {
    text: 'Low, wooded hills between the high plain of central Spain and Andalusia to the south.',
    top: 'Bañuela', height: 1332, countries: 'Spain',
    know: ['Don Quixote goes mad for love here.', 'They’re one of the main homes of the Iberian lynx.'],
  },
  jura: {
    text: 'A range of long parallel ridges north of the Alps, along the border of France and Switzerland.',
    top: 'Crêt de la Neige', height: 1720, countries: 'France and Switzerland',
    know: ['The Jurassic period is named after them, because rocks of that age were first studied here.', 'They’re the home of Swiss watchmaking.'],
  },
  vosges: {
    text: 'Rounded, forested mountains in eastern France, looking across the Rhine valley to the Black Forest.',
    top: 'Grand Ballon', height: 1424, countries: 'France',
    know: ['The wines of Alsace grow on their eastern slopes.'],
  },
  ardennes: {
    text: 'Forested hills rather than mountains, cut by deep winding valleys, mostly in southern Belgium.',
    top: 'Signal de Botrange', height: 694, countries: 'Belgium, Luxembourg, France and Germany',
    know: ['Germany attacked through them in 1940, and again in 1944 in the Battle of the Bulge.'],
  },
  harz: {
    text: 'The highest mountains in northern Germany, once rich in silver.',
    top: 'Brocken', height: 1141, countries: 'Germany',
    know: ['Witches are said to dance on the Brocken on the night of 30 April, Walpurgis Night.', 'A steam railway still climbs to the top.'],
  },
  ore: {
    text: 'They’re the border between Saxony and Bohemia, and have been mined since the Middle Ages.',
    top: 'Klínovec', height: 1244, countries: 'Czechia and Germany',
    know: ['The word dollar comes from here, from the silver coins of Joachimsthal, called thalers.', 'Marie Curie found radium in ore from these mines.'],
  },
  'bohemian-forest': {
    text: 'Low, thickly wooded mountains between Bohemia and Bavaria. The Vltava rises here.',
    top: 'Großer Arber', height: 1456, countries: 'Czechia, Germany and Austria',
    know: ['The Iron Curtain ran along them, which left the forest almost untouched.'],
  },
  sudetes: {
    text: 'They run along the border of Czechia and Poland. The Elbe rises in the highest part, the Giant Mountains.',
    top: 'Sněžka', height: 1603, countries: 'Czechia, Poland and Germany',
    know: ['The Sudetenland, which Hitler took in 1938, was named after them.'],
  },
  grampians: {
    text: 'They cover much of the Scottish Highlands south of the Great Glen, and include the Cairngorms and Ben Nevis, the highest mountain in Britain.',
    top: 'Ben Nevis', height: 1345, countries: 'United Kingdom',
    know: ['They take their name from Mons Graupius, where the Romans beat the Caledonians in about AD 83.'],
  },
  cambrian: {
    text: 'The uplands of Wales, running down the middle of the country. Today the name is mostly used for the part in mid Wales, where the highest point is Plynlimon.',
    top: 'Snowdon (Yr Wyddfa)', height: 1085, countries: 'United Kingdom',
    know: ['The Severn and the Wye both rise on Plynlimon, about two miles apart.', 'The Cambrian period in geology is named after Wales.'],
  },
  himalayas: {
    text: 'The highest mountains in the world, made by India pushing into the rest of Asia. They’re still rising.',
    top: 'Mount Everest', height: 8849, countries: 'Bhutan, China, India, Nepal and Pakistan',
    know: ['Edmund Hillary and Tenzing Norgay reached the top of Everest in 1953.', 'Their name is Sanskrit for the home of snow.'],
  },
  karakoram: {
    text: 'The second highest range in the world, just north-west of the Himalayas, with four mountains over 8,000 metres.',
    top: 'K2', height: 8611, countries: 'China, India and Pakistan',
    know: ['K2 was only a surveyor’s number, for the second peak he marked in the Karakoram.', 'It has some of the longest glaciers outside the polar regions.'],
  },
  'hindu-kush': {
    text: 'They run through the middle of Afghanistan and into northern Pakistan.',
    top: 'Tirich Mir', height: 7708, countries: 'Afghanistan, Pakistan and Tajikistan',
    know: ['Armies and traders have crossed them for thousands of years. The Khyber Pass, in hills just to the south, is the best known way through.'],
  },
  pamirs: {
    text: 'A high, cold knot of mountains where the Tian Shan, Karakoram, Kunlun and Hindu Kush meet. They’re known as the Roof of the World.',
    top: 'Kongur Tagh', height: 7649, countries: 'Tajikistan, Kyrgyzstan, Afghanistan and China',
    know: ['The Pamir Highway through them is one of the highest international roads in the world.'],
  },
  'tian-shan': {
    text: 'They run between China and Central Asia, and cover most of Kyrgyzstan.',
    top: 'Jengish Chokusu', height: 7439, countries: 'Kyrgyzstan, China, Kazakhstan and Uzbekistan',
    know: ['Their name is Chinese for heavenly mountains.', 'The wild ancestor of the apple grows on their slopes.'],
  },
  kunlun: {
    text: 'One of the longest ranges in Asia, along the northern edge of the Tibetan Plateau.',
    top: 'Liushi Shan', height: 7167, countries: 'China',
    know: ['In Chinese myth it’s the home of the gods, and of the Queen Mother of the West.'],
  },
  'altyn-tagh': {
    text: 'They divide the Tibetan Plateau from the Taklamakan Desert in north-west China.',
    top: 'Sulamutag Feng', height: 6245, countries: 'China',
    know: ['Wild camels live in a reserve on their northern side.', 'Their name is Turkic for gold mountain.'],
  },
  qilian: {
    text: 'On the north-eastern edge of the Tibetan Plateau. Their meltwater feeds the oases of the Hexi Corridor, the way the Silk Road went.',
    top: 'Kangze Gyai', height: 5808, countries: 'China',
    know: ['The far western end of the Great Wall, at Jiayuguan, is near their foot.'],
  },
  altai: {
    text: 'They stand where Russia, China, Mongolia and Kazakhstan meet. The Ob and the Irtysh rise in them.',
    top: 'Belukha', height: 4506, countries: 'Russia, Kazakhstan, Mongolia and China',
    know: ['In Denisova Cave here, a finger bone showed there had been an unknown kind of early human, now called Denisovans.'],
  },
  tarbagatai: {
    text: 'A quiet range on the border of Kazakhstan and China, south of Lake Zaysan.',
    top: 'Tastau', height: 2992, countries: 'China and Kazakhstan',
    know: ['They’re named after marmots, which are common here.'],
  },
  'greater-khingan': {
    text: 'Old, forested mountains in Inner Mongolia, between the Mongolian grasslands and the plains of north-east China.',
    top: 'Huanggangliang', height: 2035, countries: 'China',
    know: ['The Khitan people, who ruled northern China as the Liao dynasty, came from near here.'],
  },
  'lesser-khingan': {
    text: 'Low mountains in China’s far north-east, close to the Amur River.',
    top: 'Pingdingshan', height: 1429, countries: 'China and Russia',
    know: ['They’re known for forests of Korean pine.'],
  },
  'sikhote-alin': {
    text: 'They run along the Pacific coast of Russia’s far east, north of Vladivostok.',
    top: 'Tordoki Yani', height: 2090, countries: 'Russia',
    know: ['They’re the main home of the Siberian, or Amur, tiger.', 'One of the largest iron meteorites ever seen to fall landed here in 1947.'],
  },
  dabie: {
    text: 'They run across central China, and divide the basins of the Yangtze and the Huai rivers.',
    top: 'Baimajian', height: 1777, countries: 'China',
    know: ['In the 1920s and 1930s they were one of the Communists’ early bases.'],
  },
  nanling: {
    text: 'They separate the subtropical far south of China from the rest, and the Pearl River from the Yangtze.',
    top: 'Kitten Mountain', height: 2142, countries: 'China',
    know: ['For centuries they cut off Guangdong, which helped keep Cantonese separate.'],
  },
  wuyi: {
    text: 'They run between Fujian, near the coast, and Jiangxi inland.',
    top: 'Huanggang', height: 2158, countries: 'China',
    know: ['Lapsang souchong and oolong teas come from here.', 'Part of them is a World Heritage site, for both its nature and its history.'],
  },
  annamite: {
    text: 'They run for about 700 miles down the border of Laos and Vietnam.',
    top: 'Phou Bia', height: 2819, countries: 'Laos, Vietnam and Cambodia',
    know: ['The saola, a kind of wild ox so rare that it’s called the Asian unicorn, was only discovered here in 1992.', 'The Ho Chi Minh Trail ran along them.'],
  },
  'western-ghats': {
    text: 'They run down the west side of India, close to the sea. They catch the monsoon, so they’re much wetter than the land behind.',
    top: 'Anamudi', height: 2695, countries: 'India',
    know: ['They’re one of the richest places in the world for plants and animals.', 'Ghats are steps, as at the edge of a river.'],
  },
  'eastern-ghats': {
    text: 'Broken hills along India’s east coast. Four of the big rivers of the south cut through them.',
    top: 'Arma Konda', height: 1680, countries: 'India',
    know: ['The Godavari and the Krishna rise in the Western Ghats, and cross these to reach the sea.'],
  },
  vindhya: {
    text: 'A line of ridges across the middle of India, traditionally the border between north and south.',
    top: 'Sad-bhawna Shikhar', height: 752, countries: 'India',
    know: ['In legend the range grew so tall that it blocked the Sun, until a wise man asked it to bow down for him.'],
  },
  zagros: {
    text: 'They run down the west of Iran, from Türkiye to the Persian Gulf.',
    top: 'Dena', height: 4409, countries: 'Iran, Iraq and Türkiye',
    know: ['Goats were first herded here, about 10,000 years ago.', 'The folds in the rock hold much of Iran’s oil.'],
  },
  elburz: {
    text: 'They stand between Tehran and the Caspian Sea, wet and green on one side and dry on the other.',
    top: 'Mount Damavand', height: 5609, countries: 'Iran and Azerbaijan',
    know: ['Damavand is the highest volcano in Asia.', 'Tehran’s ski resorts are an hour or two from the city.'],
  },
  hejaz: {
    text: 'They run beside the Red Sea in western Saudi Arabia, inland of Jeddah.',
    top: 'Jabal Werqaan', height: 2393, countries: 'Saudi Arabia',
    know: ['Mecca and Medina, the two holiest cities in Islam, lie among and just behind them.'],
  },
  asir: {
    text: 'The south-western mountains of Saudi Arabia, and the wettest part of the country.',
    top: 'Jabal Soudah', height: 3000, countries: 'Saudi Arabia and Yemen',
    know: ['Baboons live wild on them, and juniper forest grows near the top.'],
  },
  atlas: {
    text: 'They run across north-west Africa and keep the Sahara apart from the coast.',
    top: 'Toubkal', height: 4167, countries: 'Morocco, Algeria and Tunisia',
    know: ['They’re named after the Titan who held up the sky.', 'Berber people have lived in them for thousands of years.'],
  },
  ahaggar: {
    text: 'Bare volcanic peaks in the middle of the Sahara, in the far south of Algeria.',
    top: 'Mount Tahat', height: 2908, countries: 'Algeria',
    know: ['They’re the heartland of the Tuareg, who say they come from a queen called Tin Hinan. Her tomb is nearby.'],
    remember: 'It’s also spelled Hoggar.',
  },
  tibesti: {
    text: 'Volcanoes in the Sahara, mostly in northern Chad. Emi Koussi is the highest point in the whole desert.',
    top: 'Emi Koussi', height: 3415, countries: 'Chad and Libya',
    know: ['Rock paintings here show cattle, from a time when the Sahara was green.'],
  },
  air: {
    text: 'Mountains rising out of the Sahara in northern Niger, just wet enough for grass and small villages.',
    top: 'Mont Idoukal-n-Taghès', height: 2022, countries: 'Niger',
    know: ['Carvings of giraffes in the rock nearby are about 8,000 years old, and larger than life.'],
  },
  marrah: {
    text: 'Volcanic peaks in Darfur, in western Sudan, with two crater lakes at the top.',
    top: 'Deriba crater', height: 3042, countries: 'Sudan',
    know: ['The last eruption was about 3,500 years ago.'],
  },
  'ethiopian-highlands': {
    text: 'The largest area of high ground in Africa, cut in two by the Great Rift Valley. The Blue Nile starts here.',
    top: 'Ras Dashen', height: 4550, countries: 'Ethiopia and Eritrea',
    know: ['Coffee first came from here.', 'The gelada, a monkey that eats grass, lives nowhere else.'],
    remember: 'They’re called the Roof of Africa.',
  },
  'guinea-highlands': {
    text: 'Wooded hills in West Africa where the Niger begins.',
    top: 'Mount Nimba', height: 1752, countries: 'Guinea, Sierra Leone, Liberia and Ivory Coast',
    know: ['Mount Nimba has a toad that gives birth to live young.'],
  },
  crystal: {
    text: 'Low, worn down mountains along the Atlantic side of central Africa, covered in rainforest.',
    top: 'About 1,000 metres', countries: 'Equatorial Guinea, Gabon, Republic of the Congo, DR Congo and Angola',
    know: ['The Congo breaks through them in a long line of rapids called Livingstone Falls.'],
  },
  mitumba: {
    text: 'They run along the western side of the Great Rift Valley, beside Lake Kivu and Lake Tanganyika.',
    top: 'Mount Kahuzi', height: 3308, countries: 'DR Congo',
    know: ['Kahuzi-Biéga National Park here protects eastern lowland gorillas.'],
  },
  muchinga: {
    text: 'A steep edge above the Luangwa valley in eastern Zambia, more a line of cliffs than a range.',
    top: 'Mumpu', height: 1892, countries: 'Zambia',
    know: ['Rain falling on one side goes to the Congo and the Atlantic, and on the other to the Zambezi and the Indian Ocean.'],
  },
  drakensberg: {
    text: 'The highest mountains in southern Africa, a great cliff round the high plateau of Lesotho.',
    top: 'Thabana Ntlenyana', height: 3482, countries: 'South Africa and Lesotho',
    know: ['Their caves have thousands of paintings by the San people.', 'Tugela Falls here is one of the two highest waterfalls in the world.'],
    remember: 'The name is Afrikaans for dragons’ mountains. In Zulu they’re uKhahlamba, the barrier of spears.',
  },
  rockies: {
    text: 'They run for about 3,000 miles down western North America, from British Columbia to New Mexico.',
    top: 'Mount Elbert', height: 4401, countries: 'Canada and the United States',
    know: ['Rain falling on one side flows to the Pacific, and on the other to the Atlantic or the Arctic.', 'Yellowstone, the world’s first national park, is in them.'],
  },
  appalachians: {
    text: 'Old, rounded mountains down the east of North America, from Newfoundland to Alabama.',
    top: 'Mount Mitchell', height: 2037, countries: 'United States and Canada',
    know: ['The Appalachian Trail runs along them for about 2,200 miles.', 'Bluegrass music grew up here.', 'They were once joined to the mountains of Scotland.'],
  },
  'sierra-nevada-north-america': {
    text: 'They run down the eastern side of California. Yosemite, Lake Tahoe and the giant sequoias are all here.',
    top: 'Mount Whitney', height: 4421, countries: 'United States',
    know: ['Gold found in their foothills in 1848 started the California gold rush.', 'Mount Whitney is the highest point in the United States outside Alaska.'],
  },
  cascades: {
    text: 'A line of volcanoes from northern California to British Columbia.',
    top: 'Mount Rainier', height: 4392, countries: 'United States and Canada',
    know: ['Mount St Helens, one of them, blew off its top in 1980.', 'A volcano here collapsed about 7,700 years ago and left Crater Lake, the deepest lake in the United States.'],
  },
  'coast-ranges': {
    text: 'The mountains along the Pacific edge of North America, from Alaska to Mexico. They’re really many ranges, one after another.',
    top: 'Mount Logan', height: 5959, countries: 'Canada, the United States and Mexico',
    know: ['The tallest trees in the world, coast redwoods, grow on them in California.'],
  },
  'coast-mountains': {
    text: 'They run along the coast of British Columbia into Alaska, cut by deep fjords.',
    top: 'Mount Waddington', height: 4019, countries: 'Canada and the United States',
    know: ['The Whistler ski resort, used for the 2010 Winter Olympics, is in them.'],
  },
  'alaska-range': {
    text: 'A curving range in southern Alaska with the highest mountain in North America.',
    top: 'Denali', height: 6190, countries: 'United States',
    know: ['Denali is an Athabaskan name meaning the high one.'],
  },
  brooks: {
    text: 'They cross the far north of Alaska, inside the Arctic Circle. No trees grow on the northern side.',
    top: 'Mount Isto', height: 2736, countries: 'United States and Canada',
    know: ['The Trans-Alaska Pipeline and one lonely road go over them.'],
  },
  chugach: {
    text: 'Mountains around the south coast of Alaska, behind Anchorage, and among the snowiest places on Earth.',
    top: 'Mount Marcus Baker', height: 4016, countries: 'United States',
    know: ['The epicentre of the 1964 Alaska earthquake, the second strongest ever recorded, was among them.'],
  },
  mackenzie: {
    text: 'They form part of the border between Yukon and the Northwest Territories.',
    top: 'Keele Peak', height: 2952, countries: 'Canada',
    know: ['Virginia Falls, on the Nahanni River here, is about twice as high as Niagara.'],
  },
  torngat: {
    text: 'The far northern tip of Labrador, with fjords, small glaciers and polar bears.',
    top: 'Mount Caubvick', height: 1652, countries: 'Canada',
    know: ['Their name is Inuktitut for the place of spirits.', 'Some of the rock is about 3.9 billion years old.'],
  },
  'sierra-madre-occidental': {
    text: 'They run down the west of Mexico, and are cut by the canyons known as the Copper Canyon.',
    top: 'Cerro Gordo', height: 3340, countries: 'Mexico',
    know: ['The Rarámuri people who live here are known for running huge distances.'],
    remember: 'Occidental is western, and oriental is eastern.',
  },
  'sierra-madre-oriental': {
    text: 'They run down the east of Mexico, from the Texas border south past Monterrey.',
    top: 'Cerro El Potosí', height: 3721, countries: 'Mexico',
    know: ['Millions of monarch butterflies follow them on their way south each autumn.'],
    remember: 'Oriental is eastern, and occidental is western.',
  },
  'sierra-madre-del-sur': {
    text: 'They run along the Pacific coast of southern Mexico, behind Acapulco.',
    top: 'Cerro Nube', height: 3720, countries: 'Mexico',
    know: ['They have an unusual number of plants and birds found nowhere else.'],
    remember: 'Sur is south.',
  },
  'sierra-madre-de-chiapas': {
    text: 'They run from southern Mexico into Guatemala, with a line of volcanoes along them.',
    top: 'Volcán Tajumulco', height: 4220, countries: 'Mexico, Guatemala, El Salvador and Honduras',
    know: ['Tajumulco, in Guatemala, is the highest mountain in Central America.'],
  },
  andes: {
    text: 'The longest mountain range on land. It runs down the whole west side of South America.',
    top: 'Aconcagua', height: 6961, countries: 'Venezuela, Colombia, Ecuador, Peru, Bolivia, Chile and Argentina',
    know: ['Aconcagua is the highest mountain outside Asia.', 'The top of Chimborazo, in Ecuador, is the point furthest from the centre of the Earth.', 'The potato and the llama both come from here.'],
  },
  'guiana-highlands': {
    text: 'An ancient land of rainforest and flat-topped mountains called tepuis, north of the Amazon.',
    top: 'Pico da Neblina', height: 2995, countries: 'Venezuela, Guyana, Suriname, French Guiana and Brazil',
    know: ['Angel Falls, the highest waterfall in the world, drops off one of them.', 'Mount Roraima here helped inspire Arthur Conan Doyle’s The Lost World.'],
  },
  'tumuc-humac': {
    text: 'Remote, forested hills on the northern edge of the Amazon basin, along Brazil’s border.',
    top: 'No agreed name', height: 956, countries: 'Brazil, French Guiana and Suriname',
    know: ['Explorers used to say El Dorado, the city of gold, was in them.'],
  },
  'serra-do-mar': {
    text: 'A steep wall of forested mountains along Brazil’s south-east coast, behind Rio and Santos.',
    top: 'Pico Maior de Friburgo', height: 2366, countries: 'Brazil',
    know: ['It holds much of what’s left of the Atlantic Forest.'],
    remember: 'The name means sea range.',
  },
  'serra-geral': {
    text: 'Cliffs and high plateaus of ancient lava in the far south of Brazil.',
    top: 'Morro da Igreja', height: 1822, countries: 'Brazil',
    know: ['It’s one of the few parts of Brazil where it snows.'],
  },
  mantiqueira: {
    text: 'Mountains between São Paulo, Rio de Janeiro and Minas Gerais, some of the highest in Brazil.',
    top: 'Pedra da Mina', height: 2798, countries: 'Brazil',
    know: ['Its name is said to come from a Tupi word for the mountain that weeps, for all its springs.'],
  },
  espinhaco: {
    text: 'A long ridge through Minas Gerais and Bahia, with gold, diamonds and iron in its rocks.',
    top: 'Pico do Sol', height: 2081, countries: 'Brazil',
    know: ['The gold towns of Ouro Preto and Diamantina grew up along it.'],
    remember: 'The name means backbone range.',
  },
  'great-dividing': {
    text: 'Australia’s longest range, down the whole east side of the country. It divides rivers that flow east from those that flow inland.',
    top: 'Mount Kosciuszko', height: 2228, countries: 'Australia',
    know: ['Settlers from Sydney only found a way across, in the Blue Mountains, in 1813.'],
  },
  'southern-alps': {
    text: 'They run nearly the whole length of New Zealand’s South Island.',
    top: 'Aoraki / Mount Cook', height: 3724, countries: 'New Zealand',
    know: ['Edmund Hillary trained on them before Everest.', 'They were the Misty Mountains in the Lord of the Rings films.'],
  },
  'new-guinea-highlands': {
    text: 'A chain of mountains across New Guinea, with a few small glaciers close to the equator that are melting fast.',
    top: 'Puncak Jaya', height: 4884, countries: 'Indonesia and Papua New Guinea',
    know: ['Outsiders only learned in the 1930s that around a million people lived in their high valleys.', 'People were farming here at least 7,000 years ago.'],
  },
  flinders: {
    text: 'The largest range in South Australia, starting about 125 miles north of Adelaide.',
    top: 'St Mary Peak', height: 1171, countries: 'Australia',
    know: ['Wilpena Pound is a natural bowl of mountains that looks like a crater.', 'Fossils found here of some of the first animals gave the Ediacaran period its name.'],
  },
  macdonnell: {
    text: 'Red ridges running east and west of Alice Springs, in the centre of Australia, cut by gorges with pools in them.',
    top: 'Mount Zeil', height: 1531, countries: 'Australia',
    know: ['In Aboriginal belief, giant caterpillars shaped the hills round Alice Springs.'],
  },
  hamersley: {
    text: 'The iron country of Western Australia, in the Pilbara. Its red rock is rich enough to supply much of the world.',
    top: 'Mount Meharry', height: 1249, countries: 'Australia',
    know: ['The gorges of Karijini National Park are here.'],
  },
  darling: {
    text: 'A long, low ridge just inland of Perth, more an edge than a range.',
    top: 'Mount Cooke', height: 582, countries: 'Australia',
    know: ['Its jarrah forest grows almost nowhere else.'],
  },
  gregory: {
    text: 'Low, dry hills in northern Queensland.',
    top: 'No agreed name', height: 1043, countries: 'Australia',
    know: ['They’re named after the explorer Augustus Gregory.'],
  },
  selwyn: {
    text: 'Rocky hills in north-west Queensland, south-east of Mount Isa.',
    top: 'No agreed name', countries: 'Australia',
    know: ['The country round them is rich in copper, lead and other metals.'],
  },
  stanovoy: {
    text: 'They cross south-eastern Siberia, and divide rivers flowing to the Arctic from those flowing to the Pacific.',
    top: 'Skalisty Golets', height: 2412, countries: 'Russia',
    know: ['Under a treaty of 1689 they were the border between Russia and China.'],
  },
};
