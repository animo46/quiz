// What to say about each river in the World Geography quizzes (quizzes/map/topics/rivers.js), by its code.
// Where two share a code in different regions, the region is added, as in the World list (topics/world-list.js).
//
//   text      a short summary, in our own words
//   km        its length
//   rises, ends
//   through   the countries on it
//   places    towns and cities on it, from the source down
//   know      a fact or two worth knowing
//   remember  a way to remember it, if there’s a good one
//
// After a change: npm run check-learn

export const RIVERS = {
  volga: {
    text: 'The longest river in Europe. It flows entirely inside Russia, through a chain of huge reservoirs, and never reaches the open ocean.',
    km: 3531, rises: 'Valdai Hills, north-west of Moscow', ends: 'Caspian Sea', through: 'Russia', places: 'Nizhny Novgorod, Kazan, Samara, Volgograd, Astrakhan',
    know: ['Russians call it Mother Volga.', 'The Battle of Stalingrad was fought on its bank, in the city that’s now Volgograd.'],
  },
  danube: {
    text: 'Europe’s second longest river passes through or along ten countries, more than any other river in the world.',
    km: 2850, rises: 'Black Forest, Germany', ends: 'Black Sea', through: 'Germany, Austria, Slovakia, Hungary, Croatia, Serbia, Bulgaria, Romania, Moldova and Ukraine', places: 'Vienna, Bratislava, Budapest, Belgrade',
    know: ['Four capitals stand on it.', 'For centuries it was the edge of the Roman Empire.'],
    remember: 'Vienna’s best known waltz is The Blue Danube, by Johann Strauss.',
  },
  dnieper: {
    text: 'It runs down the middle of Ukraine and splits the country, and its capital Kyiv, into a left bank and a right bank.',
    km: 2201, rises: 'Valdai Hills, Russia', ends: 'Black Sea', through: 'Russia, Belarus and Ukraine', places: 'Smolensk, Kyiv, Dnipro, Zaporizhzhia, Kherson',
    know: ['Vikings used it as a road from the Baltic to Constantinople.'],
    remember: 'In Ukrainian it’s the Dnipro, like the city.',
  },
  don: {
    text: 'A slow river of the southern Russian plains, home of the Don Cossacks. A canal joins it to the Volga where the two come close.',
    km: 1870, rises: 'Novomoskovsk, south of Moscow', ends: 'Sea of Azov', through: 'Russia', places: 'Voronezh, Rostov-on-Don',
    know: ['Mikhail Sholokhov won the Nobel Prize for his novels about it, beginning with And Quiet Flows the Don.'],
  },
  kama: {
    text: 'The biggest river to join the Volga, draining the western side of the Ural Mountains.',
    km: 1805, rises: 'Udmurtia, west of the Urals', ends: 'Volga', through: 'Russia', places: 'Perm, Naberezhnye Chelny',
    know: ['Where they meet, the Kama is about as big as the Volga itself.'],
  },
  'northern-dvina': {
    text: 'It drains the forests of northern Russia and reaches the White Sea at Arkhangelsk, which was once the country’s only big seaport.',
    km: 744, rises: 'Where the Sukhona and Yug meet, at Veliky Ustyug', ends: 'White Sea', through: 'Russia', places: 'Kotlas, Arkhangelsk',
    know: ['The town where it begins, Veliky Ustyug, is the official home of Ded Moroz, the Russian Father Christmas.'],
    remember: 'The other Dvina, the Western, is the one Latvians call the Daugava.',
  },
  pechora: {
    text: 'A long, wild river in the far north-east of Europe, frozen for more than half the year.',
    km: 1809, rises: 'Northern Ural Mountains', ends: 'Barents Sea', through: 'Russia', places: 'Pechora, Naryan-Mar',
    know: ['The virgin forests near its source were Russia’s first natural World Heritage site.'],
  },
  neva: {
    text: 'Only 46 miles long, but one of the biggest rivers in Europe by the water it carries, because it empties Lake Ladoga, the largest lake in Europe.',
    km: 74, rises: 'Lake Ladoga', ends: 'Baltic Sea, at the Gulf of Finland', through: 'Russia', places: 'Saint Petersburg',
    know: ['In summer the bridges of Saint Petersburg are raised at night to let ships through.', 'Alexander Nevsky took his name from a battle he won beside it in 1240.'],
  },
  vistula: {
    text: 'The longest river in Poland. It flows north through the old capital, Kraków, and the present one, Warsaw.',
    km: 1047, rises: 'Beskid Mountains, southern Poland', ends: 'Baltic Sea, near Gdańsk', through: 'Poland', places: 'Kraków, Warsaw, Toruń',
    know: ['It’s named in the Polish national anthem.'],
  },
  rhine: {
    text: 'One of the world’s busiest rivers for freight. It runs from the Alps through Lake Constance to the biggest port in Europe, Rotterdam.',
    km: 1230, rises: 'Swiss Alps', ends: 'North Sea, near Rotterdam', through: 'Switzerland, Liechtenstein, Austria, Germany, France and the Netherlands', places: 'Basel, Strasbourg, Cologne, Düsseldorf, Rotterdam',
    know: ['Below Bingen it passes the Lorelei rock, where a siren was said to lure sailors.', 'The Rhine Falls in Switzerland are among the most powerful waterfalls in Europe.'],
  },
  elbe: {
    text: 'It rises in Czechia, where it’s called the Labe, and crosses Germany to the great port of Hamburg.',
    km: 1112, rises: 'Giant Mountains, Czechia', ends: 'North Sea, at Cuxhaven', through: 'Czechia and Germany', places: 'Dresden, Magdeburg, Hamburg',
    know: ['American and Soviet soldiers met on it at Torgau in April 1945.'],
  },
  oder: {
    text: 'For much of its length it’s the border between Germany and Poland, as part of the Oder-Neisse line drawn in 1945.',
    km: 840, rises: 'Oder Hills, Czechia', ends: 'Baltic Sea, by the Szczecin Lagoon', through: 'Czechia, Poland and Germany', places: 'Ostrava, Wrocław, Szczecin',
    know: ['In Czech and Polish it’s the Odra.'],
  },
  loire: {
    text: 'The longest river in France, lined with châteaux such as Chambord and Amboise.',
    km: 1006, rises: 'Massif Central, Ardèche', ends: 'Atlantic Ocean, at Saint-Nazaire', through: 'France', places: 'Orléans, Tours, Nantes',
    know: ['It’s also known for white wines: Sancerre, Vouvray and Muscadet.', 'It drains about a fifth of France.'],
  },
  rhone: {
    text: 'It starts as meltwater in the Alps, flows through Lake Geneva and turns south at Lyon for the Mediterranean.',
    km: 814, rises: 'Rhône Glacier, Swiss Alps', ends: 'Mediterranean Sea, by the Camargue', through: 'Switzerland and France', places: 'Geneva, Lyon, Avignon, Arles',
    know: ['The song about dancing on the bridge at Avignon is about a bridge over the Rhône.', 'Van Gogh painted Starry Night Over the Rhône at Arles.'],
  },
  seine: {
    text: 'The river of Paris. It winds north-west in great loops through Normandy to the Channel.',
    km: 777, rises: 'Near Dijon, Burgundy', ends: 'English Channel, at Le Havre', through: 'France', places: 'Troyes, Paris, Rouen',
    know: ['Joan of Arc’s ashes were thrown into it at Rouen.', 'The 2024 Olympics opened with a parade of boats along it.'],
  },
  po: {
    text: 'The longest river in Italy, crossing the flat, rich farmland of the north from the Alps to the Adriatic.',
    km: 652, rises: 'Cottian Alps, Piedmont', ends: 'Adriatic Sea, south of Venice', through: 'Italy', places: 'Turin, Piacenza, Cremona',
    know: ['About a third of Italy’s people live in its basin.'],
  },
  tagus: {
    text: 'The longest river in the Iberian Peninsula. It bends round Toledo and opens into a wide estuary at Lisbon.',
    km: 1007, rises: 'Montes Universales, eastern Spain', ends: 'Atlantic Ocean, at Lisbon', through: 'Spain and Portugal', places: 'Toledo, Lisbon',
    know: ['In Spanish it’s the Tajo and in Portuguese the Tejo.', 'Its Vasco da Gama Bridge was the longest in Europe when it opened in 1998.'],
  },
  ebro: {
    text: 'The longest river entirely in Spain. It flows the opposite way from the other big Spanish rivers, east to the Mediterranean.',
    km: 930, rises: 'Fontibre, Cantabria', ends: 'Mediterranean Sea', through: 'Spain', places: 'Logroño, Zaragoza, Tortosa',
    know: ['The Romans called it Iberus, which is where Iberia comes from.', 'The Battle of the Ebro in 1938 was the longest of the Spanish Civil War.'],
  },
  douro: {
    text: 'It cuts through steep terraces of vines in northern Portugal, where the grapes for port are grown.',
    km: 897, rises: 'Picos de Urbión, northern Spain', ends: 'Atlantic Ocean, at Porto', through: 'Spain and Portugal', places: 'Zamora, Porto',
    know: ['Barrels of port used to come down it on flat-bottomed boats called rabelos.', 'In Spain it’s the Duero, as in the wine Ribera del Duero.'],
  },
  daugava: {
    text: 'It crosses Latvia to its capital, Riga. In Russia and Belarus it’s called the Western Dvina.',
    km: 1020, rises: 'Valdai Hills, Russia', ends: 'Baltic Sea, at the Gulf of Riga', through: 'Russia, Belarus and Latvia', places: 'Vitebsk, Daugavpils, Riga',
    know: ['The Volga and the Dnieper rise in the same hills.'],
  },
  neman: {
    text: 'The biggest river in Lithuania, where it’s called the Nemunas. Near its end it’s the border with the Russian territory of Kaliningrad.',
    km: 937, rises: 'South-west of Minsk, Belarus', ends: 'Baltic Sea, by the Curonian Lagoon', through: 'Belarus, Lithuania and Russia', places: 'Grodno, Kaunas',
    know: ['Napoleon and Tsar Alexander I made peace in 1807 on a raft in the middle of it, at Tilsit.'],
  },
  dniester: {
    text: 'It rises in western Ukraine and runs along the eastern side of Moldova.',
    km: 1362, rises: 'Carpathian Mountains, Ukraine', ends: 'Black Sea, near Odesa', through: 'Ukraine and Moldova', places: 'Khotyn, Tiraspol',
    know: ['Transnistria, the strip that broke away from Moldova, is named after it: the land across the Dniester.'],
    remember: 'Two rivers with nearly the same name: the Dnieper goes through Kyiv, the Dniester through Moldova.',
  },
  thames: {
    text: 'The longest river entirely in England. It crosses the south from the Cotswolds to the North Sea by way of London.',
    km: 346, rises: 'Thames Head, Gloucestershire', ends: 'North Sea', through: 'United Kingdom', places: 'Oxford, Reading, London',
    know: ['It’s tidal as far up as Teddington, in west London.', 'The Thames Barrier has guarded London from floods since the 1980s.'],
  },
  severn: {
    text: 'The longest river in Great Britain. It rises in the Welsh hills and makes a long loop through England.',
    km: 354, rises: 'Plynlimon, mid Wales', ends: 'Bristol Channel', through: 'United Kingdom', places: 'Shrewsbury, Worcester, Gloucester',
    know: ['Its tidal bore, a wave that runs upstream, can be surfed for miles.', 'The Iron Bridge of 1779 crosses it in Shropshire.'],
  },
  shannon: {
    text: 'The longest river in Ireland, and in the whole of the British Isles. It widens into large lakes, among them Lough Ree and Lough Derg.',
    km: 360, rises: 'Cuilcagh Mountain, County Cavan', ends: 'Atlantic Ocean', through: 'Ireland', places: 'Athlone, Limerick',
    know: ['In legend it’s named after Sionann, who drowned looking for the Well of Wisdom.'],
  },
  tiber: {
    text: 'The river of Rome. In legend the twins Romulus and Remus were left in it as babies, and washed ashore where the city was founded.',
    km: 406, rises: 'Mount Fumaiolo, in the Apennines', ends: 'Tyrrhenian Sea, at Ostia', through: 'Italy', places: 'Perugia, Rome',
    know: ['Rome’s only island in it has had a hospital since the 16th century.', 'The city’s port, Ostia, was at its mouth: the name comes from the Latin for mouth.'],
  },
  garonne: {
    text: 'It rises in the Spanish Pyrenees and flows through south-west France to the vineyards of Bordeaux.',
    km: 529, rises: 'Pyrenees, Catalonia', ends: 'Atlantic Ocean, by the Gironde estuary', through: 'Spain and France', places: 'Toulouse, Bordeaux',
    know: ['With canals it makes a route for boats from the Atlantic to the Mediterranean.'],
  },
  guadalquivir: {
    text: 'The great river of southern Spain. Ships can still sail up it as far as Seville, which grew rich on trade with the Americas.',
    km: 657, rises: 'Cazorla mountains, Andalusia', ends: 'Atlantic Ocean, at the Gulf of Cádiz', through: 'Spain', places: 'Córdoba, Seville',
    know: ['Its name is from the Arabic al-wadi al-kabir, the great river.', 'Magellan’s ships set off down it from Seville in 1519.'],
  },
  meuse: {
    text: 'It flows north through the Ardennes and Belgium’s old steel towns, and joins the many mouths of the Rhine.',
    km: 925, rises: 'Langres plateau, north-east France', ends: 'North Sea, by the Rhine delta', through: 'France, Belgium and the Netherlands', places: 'Verdun, Namur, Liège, Maastricht',
    know: ['In Dutch it’s the Maas, and Maastricht means the crossing of the Maas.'],
  },
  moselle: {
    text: 'It winds through some of the steepest vineyards in the world to join the Rhine at Koblenz.',
    km: 546, rises: 'Vosges mountains, France', ends: 'Rhine, at Koblenz', through: 'France, Luxembourg and Germany', places: 'Metz, Trier, Koblenz',
    know: ['The Schengen Agreement was signed in 1985 on a boat on it, where France, Germany and Luxembourg meet.'],
  },
  vltava: {
    text: 'The longest river in Czechia, flowing north through Prague and under the Charles Bridge.',
    km: 430, rises: 'Bohemian Forest', ends: 'Elbe, at Mělník', through: 'Czechia', places: 'Český Krumlov, Prague',
    know: ['Smetana’s best known piece of music follows it from its springs to the capital.'],
    remember: 'In German it’s the Moldau, which is what Smetana’s piece is often called.',
  },
  tisza: {
    text: 'The second river of Hungary, crossing the Great Plain from north to south.',
    km: 966, rises: 'Carpathian Mountains, Ukraine', ends: 'Danube, in Serbia', through: 'Ukraine, Romania, Slovakia, Hungary and Serbia', places: 'Szolnok, Szeged',
    know: ['Every June it blooms: millions of long-tailed mayflies hatch, mate and die over the water in a few hours.'],
  },
  yangtze: {
    text: 'The longest river in Asia and the third longest in the world. Its valley is home to about a third of China’s people.',
    km: 6374, rises: 'Tibetan Plateau, Qinghai', ends: 'East China Sea, at Shanghai', through: 'China', places: 'Chongqing, Wuhan, Nanjing, Shanghai',
    know: ['The Three Gorges Dam across it is the world’s largest power station.', 'In China it’s the Chang Jiang, the long river.'],
  },
  yellow: {
    text: 'China’s second longest river, and the cradle of its civilisation. It gets its colour from the fine yellow soil, called loess, that it washes down.',
    km: 5464, rises: 'Tibetan Plateau, Qinghai', ends: 'Bohai Sea', through: 'China', places: 'Lanzhou, Zhengzhou, Jinan',
    know: ['It’s also called China’s Sorrow, because its floods have killed millions.'],
  },
  mekong: {
    text: 'The great river of South-east Asia, passing through or along six countries to a delta in southern Vietnam.',
    km: 4350, rises: 'Tibetan Plateau, Qinghai', ends: 'South China Sea', through: 'China, Myanmar, Laos, Thailand, Cambodia and Vietnam', places: 'Luang Prabang, Vientiane, Phnom Penh',
    know: ['Giant catfish in it can weigh as much as a grizzly bear.', 'The Golden Triangle is where it meets the borders of Thailand, Laos and Myanmar.'],
  },
  ganges: {
    text: 'The most sacred river to Hindus, who worship it as the goddess Ganga. Hundreds of millions of people live in its basin.',
    km: 2525, rises: 'Himalayas, Uttarakhand', ends: 'Bay of Bengal', through: 'India and Bangladesh', places: 'Haridwar, Kanpur, Prayagraj, Varanasi, Patna',
    know: ['Its delta with the Brahmaputra is the largest in the world, and home to the Bengal tigers of the Sundarbans.'],
  },
  brahmaputra: {
    text: 'It flows east across Tibet, turns sharply through one of the world’s deepest gorges, and comes back west through Assam.',
    km: 3080, rises: 'Himalayas, Tibet', ends: 'Ganges, in Bangladesh', through: 'China, India and Bangladesh', places: 'Dibrugarh, Guwahati',
    know: ['It has three names: Yarlung Tsangpo in Tibet, Brahmaputra in India and Jamuna in Bangladesh.', 'Majuli, in Assam, is one of the largest river islands in the world.'],
    remember: 'Its name means the son of Brahma, the Hindu god.',
  },
  indus: {
    text: 'Pakistan’s lifeline: most of the country’s farmland is watered by it. One of the world’s first civilisations grew up along it, about 4,500 years ago.',
    km: 3180, rises: 'Tibetan Plateau, near Lake Manasarovar', ends: 'Arabian Sea, near Karachi', through: 'China, India and Pakistan', places: 'Leh, Sukkur, Hyderabad',
    know: ['India is named after it.', 'Hyderabad here is the one in Pakistan, not the bigger one in India.'],
  },
  irrawaddy: {
    text: 'It runs down the middle of Myanmar from north to south, and has always been the country’s main road.',
    km: 2210, rises: 'Kachin State, northern Myanmar', ends: 'Andaman Sea', through: 'Myanmar', places: 'Myitkyina, Mandalay, Bagan',
    know: ['The road to Mandalay in Kipling’s poem is this river: the British went up it by steamer.', 'Its dolphins are known to help fishermen by herding fish towards their nets.'],
  },
  salween: {
    text: 'One of the longest rivers in the world still flowing without a big dam across its main stream. It runs through deep gorges for most of its length.',
    km: 3289, rises: 'Tibetan Plateau', ends: 'Andaman Sea, at Mawlamyine', through: 'China, Myanmar and Thailand', places: 'Hpa-an, Mawlamyine',
    know: ['In China it’s the Nu, the angry river.'],
  },
  amur: {
    text: 'For more than 1,000 miles it’s the border between Russia and China, where it’s called the Heilongjiang, the black dragon river.',
    km: 2824, rises: 'Where the Shilka and Argun meet', ends: 'Strait of Tartary, opposite Sakhalin', through: 'China and Russia', places: 'Blagoveshchensk, Khabarovsk, Komsomolsk-on-Amur',
    know: ['The Amur leopard and the Amur, or Siberian, tiger are named after it.'],
  },
  pearl: {
    text: 'Several rivers that join in southern China. Its delta is one of the largest built-up areas in the world.',
    km: 2272, rises: 'Yunnan, southern China', ends: 'South China Sea', through: 'China', places: 'Guangzhou, Shenzhen, Macau, Hong Kong',
    know: ['The sea bridge across its mouth, from Hong Kong to Macau, is 34 miles long.'],
  },
  'red-asia': {
    text: 'The river of northern Vietnam, reddish brown with silt. Hanoi stands on its bank.',
    km: 1149, rises: 'Yunnan, southern China', ends: 'Gulf of Tonkin', through: 'China and Vietnam', places: 'Lào Cai, Hanoi',
    know: ['Its delta is where the kingdom that became Vietnam began.'],
    remember: 'Another Red River forms much of the border between Texas and Oklahoma.',
  },
  'chao-phraya': {
    text: 'The main river of Thailand, flowing through the old capital, Ayutthaya, and the present one, Bangkok.',
    km: 372, rises: 'Nakhon Sawan, where the Ping and Nan meet', ends: 'Gulf of Thailand', through: 'Thailand', places: 'Ayutthaya, Bangkok',
    know: ['The Grand Palace and the Temple of Dawn face each other across it.'],
  },
  euphrates: {
    text: 'The longest river of western Asia. With the Tigris it makes Mesopotamia, the land between the rivers, where the first cities were built.',
    km: 2800, rises: 'Eastern Türkiye', ends: 'Shatt al-Arab, then the Persian Gulf', through: 'Türkiye, Syria and Iraq', places: 'Raqqa, Ramadi, Fallujah',
    know: ['Babylon stood on its banks.'],
    remember: 'From the west, it’s Euphrates first, then Tigris: E before T.',
  },
  tigris: {
    text: 'The eastern of the two rivers of Mesopotamia. It flows through Baghdad and joins the Euphrates before reaching the Persian Gulf.',
    km: 1900, rises: 'Taurus Mountains, Türkiye', ends: 'Shatt al-Arab, then the Persian Gulf', through: 'Türkiye, Syria and Iraq', places: 'Diyarbakır, Mosul, Baghdad',
    know: ['Nineveh, once the largest city in the world, was beside it, opposite Mosul.'],
  },
  'syr-darya': {
    text: 'One of the two rivers of the Aral Sea. So much of it was taken for cotton fields that the sea all but dried up.',
    km: 2256, rises: 'Fergana Valley, Uzbekistan', ends: 'North Aral Sea', through: 'Kyrgyzstan, Uzbekistan, Tajikistan and Kazakhstan', places: 'Khujand, Kyzylorda',
    know: ['Alexander the Great reached it, and founded a city there called Alexandria the Furthest.'],
  },
  'amu-darya': {
    text: 'It forms much of Afghanistan’s northern border. Since the 1960s most of its water has gone to grow cotton, and it no longer reaches the Aral Sea.',
    km: 2400, rises: 'Pamir Mountains', ends: 'Aral Sea, though it now dries up first', through: 'Tajikistan, Afghanistan, Turkmenistan and Uzbekistan', places: 'Termez, Urgench, Nukus',
    know: ['The Greeks called it the Oxus.', 'The last Soviet troops left Afghanistan over a bridge across it in 1989.'],
  },
  irtysh: {
    text: 'The main river to join the Ob, and longer than the Ob itself. It crosses northern Kazakhstan and western Siberia.',
    km: 4248, rises: 'Altai Mountains, China', ends: 'Ob, at Khanty-Mansiysk', through: 'China, Kazakhstan and Russia', places: 'Pavlodar, Omsk, Tobolsk',
    know: ['The two together make one of the longest river systems in the world.'],
  },
  ural: {
    text: 'It’s usually taken as part of the border between Europe and Asia, so in some cities one bank is in each.',
    km: 2428, rises: 'Ural Mountains', ends: 'Caspian Sea', through: 'Russia and Kazakhstan', places: 'Magnitogorsk, Orenburg, Oral, Atyrau',
    know: ['Catherine the Great renamed it after a Cossack uprising, to wipe out the memory: it had been the Yaik.'],
  },
  godavari: {
    text: 'The second longest river in India, after the Ganges. It rises near the west coast and crosses the whole country to the east.',
    km: 1465, rises: 'Western Ghats, near Nashik', ends: 'Bay of Bengal', through: 'India', places: 'Nashik, Nanded, Rajahmundry',
    know: ['It’s sometimes called the Ganges of the south.'],
  },
  krishna: {
    text: 'Like the Godavari just to the north, it rises near the Arabian Sea but flows east to the Bay of Bengal.',
    km: 1400, rises: 'Western Ghats, near Mahabaleshwar', ends: 'Bay of Bengal', through: 'India', places: 'Sangli, Vijayawada',
    know: ['It shares its name with one of the best loved Hindu gods.'],
  },
  tarim: {
    text: 'The longest river in China that never reaches the sea. It runs round the edge of the Taklamakan Desert and ends in salt lakes that come and go.',
    km: 1321, rises: 'Where the Yarkand, Aksu and Hotan meet', ends: 'Dries up in the desert', through: 'China', places: 'Near Aksu',
    know: ['Mummies about 4,000 years old have been found in its basin.'],
  },
  jordan: {
    text: 'A small river with a huge place in history. It runs through the Sea of Galilee to the Dead Sea, the lowest place on dry land.',
    km: 251, rises: 'Slopes of Mount Hermon', ends: 'Dead Sea', through: 'Israel, Jordan, Syria and the West Bank', places: 'The Sea of Galilee, near Jericho',
    know: ['In the Bible the Israelites cross it to reach the Promised Land, and Jesus is baptised in it.'],
  },
  yamuna: {
    text: 'It flows through Delhi and past the Taj Mahal at Agra before joining the Ganges.',
    km: 1376, rises: 'Yamunotri Glacier, in the Himalayas', ends: 'Ganges, at Prayagraj', through: 'India', places: 'Delhi, Mathura, Agra',
    know: ['The Kumbh Mela, the largest gathering of people on Earth, is held where the two meet.'],
  },
  han: {
    text: 'The river of Seoul, and a mile wide in places there. Its mouth is on the border with North Korea.',
    km: 508, rises: 'Taebaek Mountains', ends: 'Yellow Sea', through: 'South Korea', places: 'Chungju, Seoul',
    know: ['South Korea’s rapid growth after the war is called the Miracle on the Han River.'],
  },
  kura: {
    text: 'The main river of the southern Caucasus. It flows through the Georgian capital, Tbilisi, and across the plains of Azerbaijan.',
    km: 1515, rises: 'Kars, north-east Türkiye', ends: 'Caspian Sea', through: 'Türkiye, Georgia and Azerbaijan', places: 'Gori, Tbilisi, Mingachevir',
    know: ['Georgians call it the Mtkvari.'],
  },
  nile: {
    text: 'Usually called the longest river in the world, though some measure the Amazon as longer. Nearly everyone in Egypt lives along it.',
    km: 7088, rises: 'Lake Victoria and the hills around it', ends: 'Mediterranean Sea', through: 'Uganda, South Sudan, Sudan and Egypt', places: 'Juba, Khartoum, Aswan, Luxor, Cairo',
    know: ['Its two branches, the White Nile and the Blue Nile, meet at Khartoum.', 'Its summer flood used to water Egypt’s fields, until the Aswan High Dam was finished in 1970.'],
  },
  'blue-nile': {
    text: 'The shorter branch of the Nile, but the one that brings most of the water and the rich soil in the summer flood.',
    km: 1450, rises: 'Near Lake Tana, Ethiopia', ends: 'Nile, at Khartoum', through: 'Ethiopia and Sudan', places: 'Bahir Dar, Khartoum',
    know: ['Ethiopia’s Grand Renaissance Dam on it is the largest in Africa.'],
  },
  congo: {
    text: 'Africa’s second longest river, and second only to the Amazon in the water it carries. It crosses the equator twice.',
    km: 4700, rises: 'Highlands of north-east Zambia', ends: 'Atlantic Ocean', through: 'DR Congo, Republic of the Congo and Angola', places: 'Kisangani, Kinshasa, Brazzaville',
    know: ['It’s the deepest river in the world, more than 200 metres in places.', 'Kinshasa and Brazzaville, two capitals, face each other across it.'],
  },
  ubangi: {
    text: 'The largest river to join the Congo from the north, and the border between DR Congo and its northern neighbours.',
    km: 1120, rises: 'Where the Uele and Mbomou meet', ends: 'Congo', through: 'DR Congo, Central African Republic and Republic of the Congo', places: 'Bangui',
    know: ['The Central African Republic was called Ubangi-Shari when the French ruled it.'],
  },
  kasai: {
    text: 'The main river to join the Congo from the south. Part of it is the border between Angola and DR Congo.',
    km: 2272, rises: 'Central Angola', ends: 'Congo, at Kwamouth', through: 'Angola and DR Congo', places: 'Ilebo',
    know: ['Its valley is known for diamonds.'],
  },
  niger: {
    text: 'West Africa’s main river. It starts close to the Atlantic but turns its back on it, making a huge bend through the edge of the Sahara.',
    km: 4180, rises: 'Guinea Highlands, 150 miles from the sea', ends: 'Atlantic Ocean, at the Gulf of Guinea', through: 'Guinea, Mali, Niger, Benin and Nigeria', places: 'Bamako, Timbuktu, Niamey, Onitsha',
    know: ['It puzzled European mapmakers for centuries: nobody could work out where it ended.', 'Two countries are named after it: Niger and Nigeria.'],
  },
  benue: {
    text: 'The biggest river to join the Niger. The two meet in the middle of Nigeria and make the shape of a Y.',
    km: 1440, rises: 'Adamawa Plateau, Cameroon', ends: 'Niger, at Lokoja', through: 'Cameroon and Nigeria', places: 'Garoua, Yola, Makurdi',
    know: ['That Y is on Nigeria’s coat of arms.'],
  },
  zambezi: {
    text: 'The largest African river to reach the Indian Ocean. Halfway along it drops over Victoria Falls.',
    km: 2574, rises: 'North-west Zambia', ends: 'Indian Ocean', through: 'Zambia, Angola, Namibia, Botswana, Zimbabwe and Mozambique', places: 'Livingstone, Tete',
    know: ['Zambia is named after it.', 'The Kariba Dam on it holds back the world’s largest man-made lake by volume.'],
  },
  orange: {
    text: 'The longest river in South Africa. It rises near the Indian Ocean side and flows all the way west to the Atlantic, ending as the border with Namibia.',
    km: 2432, rises: 'Drakensberg, Lesotho', ends: 'Atlantic Ocean, at Alexander Bay', through: 'Lesotho, South Africa and Namibia', places: 'Upington',
    know: ['It isn’t named after its colour but after the Dutch royal family, the House of Orange.', 'South Africa’s first diamond was found near its banks in 1867.'],
  },
  okavango: {
    text: 'A river that never reaches the sea. It spreads out in the Kalahari Desert and makes one of the world’s largest inland deltas, full of wildlife.',
    km: 1700, rises: 'Central Angola', ends: 'Okavango Delta, in the Kalahari', through: 'Angola, Namibia and Botswana', places: 'Menongue, Rundu, Maun',
    know: ['The delta floods in the dry season, because the water takes months to arrive from Angola.'],
  },
  limpopo: {
    text: 'It runs in a great arc along the north of South Africa, making the border with Botswana and Zimbabwe.',
    km: 1750, rises: 'Where the Crocodile and Marico meet', ends: 'Indian Ocean', through: 'South Africa, Botswana, Zimbabwe and Mozambique', places: 'Musina, Xai-Xai',
    know: ['Kipling called it the great grey-green, greasy Limpopo in the story of how the elephant got his trunk.'],
  },
  senegal: {
    text: 'It forms the border between Senegal and Mauritania, on the southern edge of the Sahara.',
    km: 1086, rises: 'Guinea Highlands', ends: 'Atlantic Ocean, at Saint-Louis', through: 'Mali, Senegal and Mauritania', places: 'Kayes, Saint-Louis',
    know: ['Saint-Louis, on an island at its mouth, was the capital of French West Africa.'],
  },
  volta: {
    text: 'Ghana’s main river. The dam at Akosombo holds it back to make Lake Volta, one of the largest man-made lakes in the world.',
    km: 1500, rises: 'Burkina Faso', ends: 'Atlantic Ocean, at Ada', through: 'Burkina Faso and Ghana', places: 'Akosombo',
    know: ['Its three branches are the Black, White and Red Volta, and Burkina Faso used to be called Upper Volta.'],
  },
  chari: {
    text: 'It brings nearly all the water in Lake Chad. The Logone joins it at the capital of Chad, N’Djamena.',
    km: 1400, rises: 'Central African Republic', ends: 'Lake Chad', through: 'Central African Republic, Chad and Cameroon', places: 'Sarh, N’Djamena',
    know: ['Most of Chad’s people live near it.'],
  },
  juba: {
    text: 'One of only two big rivers in Somalia, and the only one that always reaches the sea.',
    km: 1634, rises: 'Ethiopian Highlands', ends: 'Indian Ocean, near Kismayo', through: 'Ethiopia and Somalia', places: 'Dolo, Kismayo',
    know: ['Somalia’s best farmland is between it and the Shebelle.'],
    remember: 'Don’t confuse it with the city of Juba, capital of South Sudan, which is on the Nile.',
  },
  shebelle: {
    text: 'It runs beside the Somali coast for a long way without reaching it, and in most years ends in swamps and sand.',
    km: 1820, rises: 'Ethiopian Highlands', ends: 'Dries up near the Juba, in Somalia', through: 'Ethiopia and Somalia', places: 'Gode, Beledweyne',
    know: ['Its name means the place of leopards.'],
  },
  gambia: {
    text: 'It gives its name to The Gambia, a country that’s little more than the river and its two banks.',
    km: 1120, rises: 'Fouta Djallon, Guinea', ends: 'Atlantic Ocean, at Banjul', through: 'Guinea, Senegal and The Gambia', places: 'Banjul',
    know: ['The first bridge right across it in The Gambia opened in 2019.'],
  },
  vaal: {
    text: 'The biggest river to join the Orange, and the main supply of water for Johannesburg.',
    km: 1458, rises: 'Near Breyten, Mpumalanga', ends: 'Orange, near Douglas', through: 'South Africa', places: 'Vereeniging, near Johannesburg',
    know: ['The old Boer republic of the Transvaal was named for being across the Vaal.'],
  },
  mississippi: {
    text: 'It runs from north to south down the middle of the United States, and forms part of the border of ten states.',
    km: 3766, rises: 'Lake Itasca, Minnesota', ends: 'Gulf of Mexico', through: 'United States', places: 'Minneapolis, St Louis, Memphis, New Orleans',
    know: ['The steamboats and small towns of Mark Twain’s books are on it, and he had been a riverboat pilot.', 'Together with the Missouri it’s the longest river system in North America.'],
    remember: 'Four letters, four S’s, four I’s: M-i-ss-i-ss-i-pp-i.',
  },
  missouri: {
    text: 'Often called the longest river in North America: it’s about as long as the Mississippi, which it joins at St Louis.',
    km: 3734, rises: 'Rocky Mountains, Montana', ends: 'Mississippi, at St Louis', through: 'United States', places: 'Bismarck, Omaha, Kansas City',
    know: ['Lewis and Clark followed it west in 1804 on the way to the Pacific.', 'It’s nicknamed the Big Muddy.'],
  },
  ohio: {
    text: 'It carries more water than the Mississippi does where the two meet. It’s the border of Ohio, Indiana and Illinois with the states to the south.',
    km: 1579, rises: 'Pittsburgh, where the Allegheny and Monongahela meet', ends: 'Mississippi, at Cairo, Illinois', through: 'United States', places: 'Pittsburgh, Cincinnati, Louisville',
    know: ['Before the Civil War it was the line between slave states and free ones, and people escaped to freedom across it.'],
  },
  arkansas: {
    text: 'It runs from the Colorado Rockies across Kansas and Oklahoma to the state it shares a name with.',
    km: 2364, rises: 'Rocky Mountains, near Leadville, Colorado', ends: 'Mississippi', through: 'United States', places: 'Pueblo, Wichita, Tulsa, Little Rock',
    know: ['In Colorado it cuts the Royal Gorge, crossed by one of the highest bridges in the United States.'],
    remember: 'In Kansas they say it ar-KAN-zus, not AR-kan-saw.',
  },
  mackenzie: {
    text: 'The longest river system in Canada, counting the rivers that feed it. It carries water from a fifth of the country to the Arctic.',
    km: 1738, rises: 'Great Slave Lake', ends: 'Arctic Ocean, at the Beaufort Sea', through: 'Canada', places: 'Fort Providence, Inuvik',
    know: ['Alexander Mackenzie followed it in 1789 hoping for the Pacific, and is said to have called it the River of Disappointment.'],
  },
  peace: {
    text: 'It cuts right through the Rockies and crosses northern Alberta.',
    km: 1923, rises: 'Rocky Mountains, British Columbia', ends: 'Slave River, by Lake Athabasca', through: 'Canada', places: 'Fort St John, Peace River',
    know: ['It’s named after a peace made between the Cree and the Dane-zaa peoples.'],
  },
  athabasca: {
    text: 'The longest river entirely in Alberta. It rises in a glacier in the Rockies and flows past the oil sands at Fort McMurray.',
    km: 1231, rises: 'Columbia Icefield, Jasper National Park', ends: 'Lake Athabasca', through: 'Canada', places: 'Jasper, Fort McMurray',
    know: ['It still has no dams.'],
  },
  yukon: {
    text: 'It flows through the Canadian territory named after it, then right across Alaska.',
    km: 3190, rises: 'British Columbia, near the Alaska border', ends: 'Bering Sea', through: 'Canada and the United States', places: 'Whitehorse, Dawson City',
    know: ['It was the way to the Klondike for thousands of gold seekers in the 1890s.'],
  },
  nelson: {
    text: 'It empties Lake Winnipeg into Hudson Bay, and so carries water from the Rockies, the prairies and part of the United States.',
    km: 644, rises: 'Lake Winnipeg', ends: 'Hudson Bay', through: 'Canada', places: 'Gillam',
    know: ['Its dams make most of Manitoba’s electricity.'],
  },
  saskatchewan: {
    text: 'Its two branches rise in the Rockies, cross the prairies and join east of Prince Albert.',
    km: 547, rises: 'Where the North and South Saskatchewan meet', ends: 'Lake Winnipeg', through: 'Canada', places: 'Nipawin',
    know: ['Its name is from the Cree for swift flowing river.', 'Edmonton is on the north branch, and Saskatoon on the south.'],
  },
  churchill: {
    text: 'It crosses the forests of northern Canada to the port of Churchill, known for its polar bears.',
    km: 1609, rises: 'Northern Saskatchewan', ends: 'Hudson Bay', through: 'Canada', places: 'Churchill',
    know: ['Beluga whales gather in its mouth every summer in their thousands.', 'It’s named after John Churchill, the first Duke of Marlborough.'],
  },
  'st-lawrence': {
    text: 'It carries the water of all five Great Lakes to the Atlantic, and has been the way into Canada since the first French settlers.',
    km: 1197, rises: 'Lake Ontario', ends: 'Gulf of St Lawrence', through: 'Canada and the United States', places: 'Kingston, Montreal, Quebec City',
    know: ['The St Lawrence Seaway, opened in 1959, lets ocean ships sail as far as Lake Superior.'],
  },
  columbia: {
    text: 'The largest river flowing into the Pacific from North America. For most of its last 300 miles it’s the border between Washington and Oregon.',
    km: 2000, rises: 'Rocky Mountains, British Columbia', ends: 'Pacific Ocean', through: 'Canada and the United States', places: 'Trail, near Portland',
    know: ['Its Grand Coulee Dam is the biggest power station in the United States.', 'It’s named after the ship of an American captain, Robert Gray, who found its mouth in 1792.'],
  },
  snake: {
    text: 'It curves across southern Idaho and joins the Columbia.',
    km: 1735, rises: 'Yellowstone National Park, Wyoming', ends: 'Columbia, in Washington', through: 'United States', places: 'Idaho Falls, Lewiston',
    know: ['Hells Canyon, which it cut, is deeper than the Grand Canyon.', 'Evel Knievel tried to jump its canyon on a rocket in 1974, and failed.'],
  },
  fraser: {
    text: 'The longest river entirely in British Columbia, with a gorge at Hell’s Gate where it’s squeezed to about 35 metres wide.',
    km: 1375, rises: 'Mount Robson, in the Rockies', ends: 'Pacific Ocean, at Vancouver', through: 'Canada', places: 'Prince George, Hope, Vancouver',
    know: ['Millions of salmon swim up it to spawn.', 'A gold rush on it in 1858 is what made British Columbia a colony.'],
  },
  colorado: {
    text: 'The river that carved the Grand Canyon. So much is taken for cities and farms that it usually dries up before the sea.',
    km: 2330, rises: 'Rocky Mountains, Colorado', ends: 'Gulf of California, though it rarely gets there', through: 'United States and Mexico', places: 'Moab, Bullhead City, Yuma',
    know: ['The Hoover Dam, on the border of Nevada and Arizona, was the highest in the world when it opened.'],
  },
  'rio-grande': {
    text: 'It flows through New Mexico, then forms the border between Texas and Mexico all the way to the sea.',
    km: 3051, rises: 'San Juan Mountains, Colorado', ends: 'Gulf of Mexico', through: 'United States and Mexico', places: 'Albuquerque, El Paso, Ciudad Juárez, Laredo',
    know: ['In Mexico it’s called the Río Bravo.'],
  },
  'red-north-america': {
    text: 'It’s much of the border between Texas and Oklahoma, and takes its colour from red clay.',
    km: 2190, rises: 'Texas Panhandle', ends: 'Atchafalaya and Mississippi, in Louisiana', through: 'United States', places: 'Wichita Falls, Shreveport',
    know: ['Texas and Oklahoma universities play an American football match every year called the Red River Rivalry.'],
  },
  usumacinta: {
    text: 'It forms part of the border between Guatemala and Mexico, through rainforest where the Maya built their cities.',
    km: 1000, rises: 'Highlands of Guatemala', ends: 'Gulf of Mexico', through: 'Guatemala and Mexico', places: 'Tenosique',
    know: ['The ruins of Yaxchilán are in a loop of it, and can only be reached by boat.'],
  },
  hudson: {
    text: 'It flows south through New York State to Manhattan. The tide runs up it for about 150 miles.',
    km: 507, rises: 'Adirondack Mountains, New York', ends: 'Atlantic Ocean, at New York', through: 'United States', places: 'Albany, New York',
    know: ['It’s named after Henry Hudson, an Englishman sailing for the Dutch in 1609.', 'A pilot landed a full airliner on it in 2009, and everyone survived.'],
  },
  potomac: {
    text: 'The river of Washington, and the border between Maryland and Virginia.',
    km: 652, rises: 'Fairfax Stone, West Virginia', ends: 'Chesapeake Bay', through: 'United States', places: 'Harpers Ferry, Washington, D.C.',
    know: ['George Washington’s home, Mount Vernon, looks over it.'],
  },
  delaware: {
    text: 'It’s the border between Pennsylvania and New Jersey, and flows past Philadelphia.',
    km: 454, rises: 'Catskill Mountains, New York', ends: 'Delaware Bay', through: 'United States', places: 'Trenton, Philadelphia',
    know: ['Washington crossed it on Christmas night 1776 to surprise the enemy at Trenton, a scene in a well known painting.'],
  },
  tennessee: {
    text: 'It dips south into Alabama, then turns round and crosses Tennessee a second time on its way north.',
    km: 1049, rises: 'Knoxville, where the Holston and French Broad meet', ends: 'Ohio, at Paducah', through: 'United States', places: 'Knoxville, Chattanooga',
    know: ['The Tennessee Valley Authority, set up in 1933, built dams all along it to bring electricity and jobs.'],
  },
  ottawa: {
    text: 'It’s most of the border between Ontario and Quebec. Canada’s Parliament stands on a cliff above it.',
    km: 1271, rises: 'Western Quebec', ends: 'St Lawrence, at Montreal', through: 'Canada', places: 'Ottawa, Gatineau',
    know: ['Fur traders used it as the canoe route west.'],
  },
  sacramento: {
    text: 'The longest river entirely in California, running down the north of the Central Valley.',
    km: 640, rises: 'Near Mount Shasta', ends: 'San Francisco Bay', through: 'United States', places: 'Redding, Sacramento',
    know: ['The gold rush of 1849 began near it, on the American River, which joins it at Sacramento.'],
  },
  amazon: {
    text: 'By far the biggest river in the world. It carries more water than the next seven largest put together, through the largest rainforest.',
    km: 6575, rises: 'Andes, southern Peru', ends: 'Atlantic Ocean', through: 'Peru, Colombia and Brazil', places: 'Iquitos, Manaus, Macapá',
    know: ['No bridge crosses its main stream.', 'Its pink dolphins are the largest river dolphins of all.'],
  },
  parana: {
    text: 'South America’s second longest river. It runs south to the estuary shared by Buenos Aires and Montevideo.',
    km: 4880, rises: 'South-east Brazil, where the Paranaíba and Grande meet', ends: 'Río de la Plata', through: 'Brazil, Paraguay and Argentina', places: 'Foz do Iguaçu, Posadas, Rosario',
    know: ['The Itaipú Dam on it is one of the largest power stations in the world, shared by Brazil and Paraguay.'],
  },
  orinoco: {
    text: 'It makes a great arc through Venezuela, round the Guiana Highlands.',
    km: 2140, rises: 'Parima Mountains, Venezuela', ends: 'Atlantic Ocean', through: 'Venezuela and Colombia', places: 'Ciudad Bolívar, Ciudad Guayana',
    know: ['Part of its water leaves by a natural canal, the Casiquiare, and ends up in the Amazon.', 'The name is best known in Britain from a Womble and a song by Enya.'],
  },
  'sao-francisco': {
    text: 'The longest river entirely in Brazil. It flows north through the dry inland, then turns east to the sea.',
    km: 2830, rises: 'Serra da Canastra, Minas Gerais', ends: 'Atlantic Ocean', through: 'Brazil', places: 'Petrolina, Juazeiro',
    know: ['Brazilians call it Old Chico: Chico is short for Francisco.'],
  },
  tocantins: {
    text: 'It flows north through central Brazil and reaches the sea beside the Amazon’s mouth, though it isn’t part of the Amazon.',
    km: 2640, rises: 'Highlands of Goiás', ends: 'Atlantic Ocean, near Belém', through: 'Brazil', places: 'Palmas, Imperatriz, Marabá',
    know: ['A Brazilian state is named after it, the newest in the country.'],
  },
  araguaia: {
    text: 'It runs beside the Tocantins before joining it. Halfway, it splits in two round Bananal, one of the largest river islands in the world.',
    km: 2627, rises: 'Highlands of Goiás', ends: 'Tocantins', through: 'Brazil', places: 'Barra do Garças',
    know: ['In the dry season its white beaches fill with campers.'],
  },
  uruguay: {
    text: 'It’s the border between Argentina and first Brazil, then Uruguay, which is named after it.',
    km: 1838, rises: 'Serra Geral, southern Brazil', ends: 'Río de la Plata', through: 'Brazil, Argentina and Uruguay', places: 'Uruguaiana, Salto, Paysandú',
    know: ['The Moconá Falls on it are nearly two miles long, and run along the river rather than across it.'],
  },
  madeira: {
    text: 'The biggest river to join the Amazon, and one of the biggest in the world in its own right.',
    km: 3250, rises: 'Border of Bolivia and Brazil', ends: 'Amazon', through: 'Bolivia and Brazil', places: 'Porto Velho',
    know: ['Its name is the Portuguese for wood, from the tree trunks that float down it.'],
  },
  negro: {
    text: 'The largest blackwater river in the world, stained like strong tea by rotting leaves.',
    km: 2250, rises: 'Colombian rainforest', ends: 'Amazon, at Manaus', through: 'Colombia, Venezuela and Brazil', places: 'São Gabriel da Cachoeira, Manaus',
    know: ['At Manaus its dark water runs beside the Amazon’s sandy water for miles before the two mix.'],
    remember: 'Negro is the Portuguese for black.',
  },
  purus: {
    text: 'One of the most winding rivers in the world: it’s about twice as long as the straight line from its source to its mouth.',
    km: 3382, rises: 'Eastern Peru', ends: 'Amazon', through: 'Peru and Brazil', places: 'Boca do Acre',
    know: ['It was a centre of the rubber boom at the end of the 19th century.'],
  },
  japura: {
    text: 'It rises in the Colombian Andes, where it’s called the Caquetá, and runs through almost empty rainforest.',
    km: 2036, rises: 'Andes, southern Colombia', ends: 'Amazon, near Tefé', through: 'Colombia and Brazil', places: 'La Pedrera',
    know: ['The Mamirauá reserve at its mouth protects a forest that’s under water for months each year.'],
  },
  jurua: {
    text: 'A long and very winding river of the western Amazon, with more bends than almost any other.',
    km: 3283, rises: 'Highlands of Ucayali, Peru', ends: 'Amazon', through: 'Peru and Brazil', places: 'Cruzeiro do Sul, Eirunepé',
    know: ['Eirunepé, on its banks, is one of the few towns along its length.'],
  },
  xingu: {
    text: 'It flows north through central Brazil. Its upper reaches are home to many Indigenous peoples, in a park set up in 1961.',
    km: 1640, rises: 'Mato Grosso', ends: 'Amazon, near its mouth', through: 'Brazil', places: 'Altamira',
    know: ['The Belo Monte Dam on it, one of the largest in the world, was fought over for decades.'],
  },
  tapajos: {
    text: 'A clear, blue-green river, with white sand beaches near its end at Alter do Chão.',
    km: 840, rises: 'Where the Juruena and Teles Pires meet', ends: 'Amazon, at Santarém', through: 'Brazil', places: 'Itaituba, Santarém',
    know: ['Henry Ford built a rubber town on it in the 1920s, called Fordlândia. It failed.'],
  },
  ucayali: {
    text: 'One of the two rivers that make the Amazon. The Amazon’s furthest sources are along its headwaters.',
    km: 1460, rises: 'Andes, Peru', ends: 'Joins the Marañón to make the Amazon', through: 'Peru', places: 'Atalaya, Pucallpa',
    know: ['Pucallpa, on its bank, is the main port for the Peruvian rainforest by road from Lima.'],
  },
  maranon: {
    text: 'It runs north through deep canyons in the Andes, then breaks out east into the rainforest at the Pongo de Manseriche gorge.',
    km: 1737, rises: 'Andes, Peru', ends: 'Joins the Ucayali to make the Amazon', through: 'Peru', places: 'Borja, Nauta',
    know: ['For a long time it was thought of as the true source of the Amazon.'],
  },
  magdalena: {
    text: 'Colombia’s main river, running north between two arms of the Andes.',
    km: 1528, rises: 'Andes, southern Colombia', ends: 'Caribbean Sea, at Barranquilla', through: 'Colombia', places: 'Neiva, Honda, Barranquilla',
    know: ['Hippos live wild near it, descended from four that the drug lord Pablo Escobar kept.', 'Love in the Time of Cholera, by Gabriel García Márquez, ends on a boat on it.'],
  },
  parnaiba: {
    text: 'It’s the border between the Brazilian states of Maranhão and Piauí.',
    km: 1400, rises: 'Barreiras do Piauí, north-east Brazil', ends: 'Atlantic Ocean', through: 'Brazil', places: 'Floriano, Teresina',
    know: ['It ends in one of the few river deltas in the Americas that open straight to the ocean.'],
  },
  murray: {
    text: 'Australia’s longest river. It forms most of the border between New South Wales and Victoria.',
    km: 2508, rises: 'Australian Alps', ends: 'Southern Ocean, near Goolwa', through: 'Australia', places: 'Albury, Echuca, Mildura',
    know: ['Paddle steamers carried wool along it in the 19th century, and some still run at Echuca.', 'With the Darling it waters the farmland that grows much of the country’s food.'],
  },
  darling: {
    text: 'It crosses the dry west of New South Wales, and in droughts it can stop flowing altogether.',
    km: 1472, rises: 'Near Brewarrina, New South Wales', ends: 'Murray, at Wentworth', through: 'Australia', places: 'Bourke, Menindee, Wentworth',
    know: ['Its Aboriginal name is the Baaka.', 'Back o’ Bourke, meaning the middle of nowhere, comes from a town on it.'],
  },
  lachlan: {
    text: 'It runs west across New South Wales and in most years fades out in swamps before reaching another river.',
    km: 1440, rises: 'Great Dividing Range, near Gunning', ends: 'Murrumbidgee, near Oxley', through: 'Australia', places: 'Cowra, Forbes',
    know: ['It’s named after Lachlan Macquarie, a governor of New South Wales.'],
  },
  fitzroy: {
    text: 'In the wet season it’s one of the biggest rivers in Australia. In the dry it shrinks to a string of pools.',
    km: 733, rises: 'Kimberley, Western Australia', ends: 'Indian Ocean, at King Sound', through: 'Australia', places: 'Fitzroy Crossing, near Derby',
    know: ['It’s one of the last strongholds of the largetooth sawfish.', 'It’s named after Robert FitzRoy, captain of HMS Beagle.'],
    remember: 'Queensland has another Fitzroy River, at Rockhampton.',
  },
  ord: {
    text: 'A dam on it holds back Lake Argyle, one of Australia’s largest reservoirs, which waters fields in the dry north.',
    km: 651, rises: 'Kimberley, Western Australia', ends: 'Timor Sea, at Cambridge Gulf', through: 'Australia', places: 'Kununurra, Wyndham',
    know: ['Lake Argyle has thousands of freshwater crocodiles.'],
  },
  victoria: {
    text: 'A river of red gorges and cattle country in the Northern Territory.',
    km: 560, rises: 'North of the Tanami Desert', ends: 'Timor Sea, at the Joseph Bonaparte Gulf', through: 'Australia', places: 'Timber Creek',
    know: ['Both freshwater and saltwater crocodiles live in it.', 'It was named after Queen Victoria in 1839, two years after she came to the throne.'],
  },
  burdekin: {
    text: 'It floods hugely after tropical storms, and can carry more water than almost any other river in Australia, but only for days at a time.',
    km: 886, rises: 'Near Ingham, Queensland', ends: 'Pacific Ocean, at Upstart Bay', through: 'Australia', places: 'Ayr, Home Hill',
    know: ['The sugar towns of Ayr and Home Hill are joined by a bridge more than half a mile long.'],
  },
  mitchell: {
    text: 'It rises close to the east coast of Queensland but flows west, right across the Cape York Peninsula.',
    km: 750, rises: 'Near Cairns, Queensland', ends: 'Gulf of Carpentaria', through: 'Australia', places: 'Near Kowanyama',
    know: ['Its flow is one of the largest of any river in Australia.'],
  },
  fly: {
    text: 'The largest river in Papua New Guinea by the water it carries, and one of the largest in the world without a dam.',
    km: 1060, rises: 'Star Mountains, New Guinea', ends: 'Gulf of Papua', through: 'Papua New Guinea and Indonesia', places: 'Kiunga, Daru',
    know: ['A bulge in the border with Indonesia follows it.', 'It isn’t named after an insect but after HMS Fly, which found its mouth in 1842.'],
  },
  sepik: {
    text: 'The longest river on the island of New Guinea, winding through swamps and rainforest.',
    km: 1126, rises: 'Victor Emanuel Range, New Guinea', ends: 'Bismarck Sea', through: 'Papua New Guinea and Indonesia', places: 'Ambunti, Angoram',
    know: ['The villages along it are famous for carved masks and spirit houses.', 'It has no delta: it pours straight into the sea.'],
  },
  waikato: {
    text: 'The longest river in New Zealand. It empties Lake Taupō and flows through Hamilton.',
    km: 425, rises: 'Lake Taupō and the volcanoes above it', ends: 'Tasman Sea', through: 'New Zealand', places: 'Hamilton',
    know: ['Just below the lake it’s forced through a narrow gap at the Huka Falls.'],
  },
  clutha: {
    text: 'New Zealand’s second longest river, and the one that carries the most water.',
    km: 338, rises: 'Lake Wānaka', ends: 'Pacific Ocean', through: 'New Zealand', places: 'Cromwell, Alexandra, Balclutha',
    know: ['Gold was found along it in the 1860s.', 'Its name is from the Gaelic for the Clyde, the river of Glasgow.'],
  },
  whanganui: {
    text: 'It runs from the volcanoes of the North Island through deep forest to the sea.',
    km: 290, rises: 'Mount Tongariro', ends: 'Tasman Sea, at Whanganui', through: 'New Zealand', places: 'Taumarunui, Whanganui',
    know: ['In 2017 it was given the legal rights of a person, the first river in the world to be.'],
  },
  swan: {
    text: 'A short, wide river that runs through the middle of Perth.',
    km: 72, rises: 'East of Perth', ends: 'Indian Ocean, at Fremantle', through: 'Australia', places: 'Perth',
    know: ['A Dutch captain named it in 1697 after its black swans. Until then Europeans had taken it for granted that all swans were white.'],
  },
  yenisei: {
    text: 'The largest river flowing into the Arctic. It crosses Siberia from south to north, roughly down the middle.',
    km: 3487, rises: 'Where two streams meet at Kyzyl, in Tuva', ends: 'Arctic Ocean, at the Kara Sea', through: 'Russia', places: 'Kyzyl, Krasnoyarsk, Igarka',
    know: ['Kyzyl, where it begins, claims to be the centre of Asia.', 'Its largest tributary, the Angara, is the only river flowing out of Lake Baikal.'],
    remember: 'From west to east the three great Siberian rivers are Ob, Yenisei, Lena.',
  },
  ob: {
    text: 'The westernmost of the three great rivers of Siberia. It crosses the huge swamps of western Siberia and ends in the longest estuary in the world.',
    km: 3700, rises: 'Altai Mountains', ends: 'Arctic Ocean, at the Kara Sea', through: 'Russia', places: 'Barnaul, Novosibirsk, Surgut',
    know: ['The Trans-Siberian Railway crosses it at Novosibirsk, a city that grew up round the bridge.'],
    remember: 'From west to east the three great Siberian rivers are Ob, Yenisei, Lena.',
  },
  lena: {
    text: 'The easternmost of the three great rivers of Siberia, flowing through the coldest cities on Earth.',
    km: 4294, rises: 'Baikal Mountains', ends: 'Arctic Ocean, at the Laptev Sea', through: 'Russia', places: 'Ust-Kut, Yakutsk',
    know: ['No bridge crosses it at Yakutsk: people drive over the ice in winter and take a ferry in summer.', 'Lenin is thought to have taken his name from it.'],
    remember: 'From west to east the three great Siberian rivers are Ob, Yenisei, Lena.',
  },
};
