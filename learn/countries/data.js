// The Countries of Europe learning page: what to say about each country in the quiz (quizzes/map/data.js), by its code.
//
//   text      a short summary, in our own words
//   people    how many live there, rounded, from its Wikipedia article in December 2026
//   language  its official or main languages
//   money     its currency
//   near      the codes of the countries it has a land border with. Some that aren't in the quiz are named in full
//   know      a fact or two worth knowing
//   wiki      its Wikipedia article, if that isn't its name
//   remember  a way to remember where it is or what its capital is, if there's a good one
//
// After a change: npm run check-learn

export const COUNTRIES = {
  al: {
    text: 'A mountainous country on the Adriatic, across the water from the heel of Italy. For forty years after the Second World War it was ruled by Enver Hoxha, who cut it off from almost everyone.',
    people: '2.3 million', language: 'Albanian', money: 'Lek', near: ['me', 'xk', 'mk', 'gr'],
    know: ['Hoxha had more than 170,000 concrete bunkers built in case of invasion. Many are still there.', 'Mother Teresa was Albanian, though she was born in Skopje.'],
    remember: 'The double-headed eagle on the flag goes with the country’s own name for itself, Shqipëria, often explained as “land of the eagles”.',
  },
  ad: {
    text: 'A tiny country high in the Pyrenees between France and Spain. It has two heads of state, called co-princes: the president of France and the Catalan bishop of Urgell.',
    people: '90,000', language: 'Catalan', money: 'Euro', near: ['fr', 'es'],
    know: ['Its capital is the highest in Europe, at just over 1,000 metres.', 'It has no airport. Most visitors come to ski or to shop.'],
  },
  at: {
    text: 'An Alpine country whose Habsburg rulers once ran an empire across central Europe. The empire broke up at the end of the First World War, and left a small country with a very grand capital.',
    people: '9.2 million', language: 'German', money: 'Euro', near: ['de', 'cz', 'sk', 'hu', 'si', 'it', 'ch', 'li'],
    know: ['Mozart was born in Salzburg, and Haydn, Schubert and Johann Strauss were all Austrian too.', 'It has eight neighbours, one of them Liechtenstein.'],
  },
  by: {
    text: 'A flat, forested country between Poland and Russia, which became independent when the Soviet Union broke up in 1991. Alexander Lukashenko has been president since 1994.',
    people: '9.1 million', language: 'Belarusian and Russian', money: 'Belarusian ruble', near: ['pl', 'lt', 'lv', 'ru', 'ua'],
    know: ['Białowieża Forest, on the border with Poland, is home to wild bison.', 'Much of the fallout from Chernobyl, just over the border in Ukraine, came down here.'],
  },
  be: {
    text: 'A small, crowded country split between Dutch-speaking Flanders in the north and French-speaking Wallonia in the south. Brussels is home to much of the European Union, and to NATO.',
    people: '11.9 million', language: 'Dutch, French and German', money: 'Euro', near: ['nl', 'de', 'lu', 'fr'],
    know: ['Waterloo, Ypres and the Battle of the Bulge were all here, which is why it’s called the battlefield of Europe.', 'Tintin, the Smurfs and the saxophone are all Belgian.'],
  },
  ba: {
    text: 'A mountainous, almost landlocked country that was part of Yugoslavia. It voted to leave in 1992, and three years of war followed. The Dayton peace of 1995 split it into two self-governing halves.',
    people: '3.4 million', language: 'Bosnian, Croatian and Serbian', money: 'Convertible mark', near: ['hr', 'rs', 'me'],
    know: ['Its coastline, at Neum, is only about 20 km long.', 'Archduke Franz Ferdinand was shot in Sarajevo in 1914, which set off the First World War.'],
  },
  bg: {
    text: 'A Balkan country on the Black Sea, south of the Danube. It is one of the oldest states in Europe, founded in the 7th century, and it was the first to use the Cyrillic alphabet.',
    people: '6.4 million', language: 'Bulgarian', money: 'Euro', near: ['ro', 'rs', 'mk', 'gr', 'tr'],
    know: ['It grows a large share of the world’s rose oil, in the Rose Valley.', 'It swapped its own money, the lev, for the euro in January 2026.'],
  },
  hr: {
    text: 'A boomerang-shaped country with a long Adriatic coast and more than a thousand islands. It declared independence from Yugoslavia in 1991, and joined the European Union in 2013.',
    people: '3.9 million', language: 'Croatian', money: 'Euro', near: ['si', 'hu', 'rs', 'ba', 'me'],
    know: ['The old walled city of Dubrovnik is cut off from the rest of the country by Bosnia’s bit of coast.', 'The tie comes from here: “cravat” is from the word for a Croat.'],
    remember: 'On the map it’s a boomerang wrapped round Bosnia.',
  },
  cy: {
    text: 'An island at the eastern end of the Mediterranean, once British. It has been divided since 1974, when Turkey invaded after a coup by Greek nationalists. Only Turkey recognises the north as a country.',
    people: '1.4 million', language: 'Greek and Turkish', money: 'Euro', near: [],
    know: ['Nicosia is divided by a United Nations buffer zone.', 'In Greek myth, Aphrodite came ashore here.', 'It is the only country with its own shape on its flag, apart from Kosovo.'],
  },
  cz: {
    text: 'A landlocked country made up mostly of Bohemia in the west and Moravia in the east. Until 1993 it was joined to Slovakia, as Czechoslovakia. The two parted without a fight.',
    people: '10.9 million', language: 'Czech', money: 'Czech koruna', near: ['de', 'pl', 'sk', 'at'],
    know: ['Czechs drink more beer per person than anyone else, and pilsner is named after the city of Plzeň.', 'The word “robot” comes from a Czech play of 1920.'],
  },
  dk: {
    text: 'A low-lying country of one peninsula, Jutland, and hundreds of islands. Copenhagen is on the biggest of them, Zealand, and a bridge and tunnel join it to Sweden.',
    people: '6 million', language: 'Danish', money: 'Danish krone', near: ['de', 'se'],
    know: ['Greenland and the Faroe Islands are part of the Danish kingdom.', 'Lego was invented here. The name is short for “leg godt”, play well.', 'Its short border with Sweden is a bridge over the Øresund.'],
  },
  ee: {
    text: 'The most northerly of the three Baltic states, looking across the Gulf of Finland to Helsinki. It won its independence back from the Soviet Union in 1991, and now runs most of its government online.',
    people: '1.4 million', language: 'Estonian', money: 'Euro', near: ['lv', 'ru'],
    know: ['Estonian is close to Finnish, and nothing like Latvian or Lithuanian.', 'Skype was first built here.'],
    remember: 'The Baltic states run in alphabetical order from the top: Estonia, Latvia, Lithuania.',
  },
  fi: {
    text: 'A country of forests and lakes between Sweden and Russia. It was part of Sweden, then of the Russian Empire, until 1917. It joined NATO in 2023, after Russia’s invasion of Ukraine.',
    people: '5.7 million', language: 'Finnish and Swedish', money: 'Euro', near: ['se', 'no', 'ru'],
    know: ['It has more than 180,000 lakes.', 'It is regularly ranked as the happiest country in the world, and it gave us the word sauna.'],
  },
  fr: {
    text: 'The biggest country in the European Union. Its revolution of 1789 ended with a king on the guillotine and changed politics across Europe. It is now on its Fifth Republic.',
    people: '69 million', language: 'French', money: 'Euro', near: ['be', 'lu', 'de', 'ch', 'it', 'mc', 'es', 'ad'],
    know: ['More tourists visit it than any other country.', 'French Guiana counts as part of France, so its longest land border is with Brazil.'],
    remember: 'The French call their country “the hexagon”, for its six sides.',
  },
  de: {
    text: 'The country with the most people in the European Union. It was many small states until 1871. After the Second World War it was split into East and West, and joined up again in 1990.',
    people: '83 million', language: 'German', money: 'Euro', near: ['dk', 'pl', 'cz', 'at', 'ch', 'fr', 'lu', 'be', 'nl'],
    know: ['It has nine neighbours, more than any other country in Europe but Russia.', 'The Berlin Wall stood from 1961 to 1989.'],
  },
  gr: {
    text: 'A country of mountains and thousands of islands. Ancient Athens gave us democracy, theatre and the first Olympics. The modern state won its independence from the Ottoman Empire in the 1820s.',
    people: '10.4 million', language: 'Greek', money: 'Euro', near: ['al', 'mk', 'bg', 'tr'],
    know: ['Its highest mountain is Olympus, home of the gods.', 'Only about 230 of its islands are lived on. Crete is the biggest.'],
  },
  hu: {
    text: 'A flat, landlocked country with the Danube running down the middle. It lost about two thirds of its land after the First World War. A rising against Soviet rule was crushed in 1956.',
    people: '9.5 million', language: 'Hungarian', money: 'Forint', near: ['at', 'sk', 'ua', 'ro', 'rs', 'hr', 'si'],
    know: ['Budapest was two cities, Buda and Pest, on either side of the Danube, until 1873.', 'Hungarian isn’t related to any of its neighbours’ languages.', 'The Rubik’s Cube was invented here in 1974.'],
  },
  is: {
    text: 'A volcanic island just below the Arctic Circle, where the plates carrying Europe and North America are pulling apart. Its parliament, the Althing, first met in 930.',
    people: '394,000', language: 'Icelandic', money: 'Icelandic króna', near: [],
    know: ['Ash from Eyjafjallajökull stopped most flights in Europe in 2010.', 'Most people don’t have a family name. They’re called the son or daughter of their father or mother.'],
  },
  ie: {
    wiki: 'Republic of Ireland',
    text: 'The country that covers most of the island of Ireland. It won its independence from Britain after a war that ended in 1921. Six counties in the north stayed in the United Kingdom.',
    people: '5.5 million', language: 'Irish and English', money: 'Euro', near: ['gb'],
    know: ['About a million people died in the famine of the 1840s, and another million left.', 'Yeats, Shaw, Beckett and Heaney all won the Nobel Prize in Literature.', 'The harp on its coins is also the badge of Guinness, turned the other way.'],
  },
  it: {
    text: 'A long, boot-shaped country between the Alps and the Mediterranean, with the islands of Sicily and Sardinia. It became one country only in 1861. Before that it was a patchwork of kingdoms and city states.',
    people: '59 million', language: 'Italian', money: 'Euro', near: ['fr', 'ch', 'at', 'si', 'sm', 'va'],
    know: ['Two of the world’s smallest countries, San Marino and Vatican City, are completely inside it.', 'Etna, on Sicily, is one of the most active volcanoes in the world.'],
    remember: 'On the map it’s the boot, kicking Sicily like a ball.',
  },
  xk: {
    text: 'The youngest country in Europe. Most of its people are ethnic Albanians. After a war in the late 1990s it was run by the United Nations, and it declared independence from Serbia in 2008.',
    people: '1.6 million', language: 'Albanian and Serbian', money: 'Euro', near: ['rs', 'mk', 'al', 'me'],
    know: ['Serbia, Russia and some other countries still don’t recognise it.', 'Its flag shows its own shape, under six stars.', 'The singers Dua Lipa and Rita Ora both come from Kosovan families.'],
  },
  lv: {
    text: 'The middle one of the three Baltic states. It was ruled by Germans, Poles, Swedes and Russians in turn, and has been independent since 1991, as it was between the two world wars.',
    people: '1.8 million', language: 'Latvian', money: 'Euro', near: ['ee', 'lt', 'by', 'ru'],
    know: ['Riga is known for its art nouveau buildings, one of the biggest collections anywhere.', 'In 1989, about two million people held hands across the three Baltic states to call for freedom.'],
    remember: 'The Baltic states run in alphabetical order from the top: Estonia, Latvia, Lithuania.',
  },
  li: {
    text: 'A tiny principality in the Alps, between Switzerland and Austria. Its prince still has real power. It has no army, and it shares Switzerland’s money.',
    people: '41,000', language: 'German', money: 'Swiss franc', near: ['ch', 'at'],
    know: ['It is one of only two countries surrounded by landlocked countries. The other is Uzbekistan.', 'It is only about 25 km long.', 'Its last war was in 1866: 80 men set out and, the story goes, 81 came back, with a new friend.'],
  },
  lt: {
    text: 'The most southerly and biggest of the three Baltic states. In the Middle Ages the Grand Duchy of Lithuania stretched almost to the Black Sea. In 1990 it was the first Soviet republic to declare independence.',
    people: '2.9 million', language: 'Lithuanian', money: 'Euro', near: ['lv', 'by', 'pl', 'ru'],
    know: ['The Russian it borders is Kaliningrad, a piece of Russia cut off from the rest.', 'It was the last country in Europe to become Christian, in 1387.', 'Basketball is the national sport.'],
    remember: 'The Baltic states run in alphabetical order from the top: Estonia, Latvia, Lithuania.',
  },
  lu: {
    text: 'A small, very rich country tucked between Belgium, France and Germany. It is the only grand duchy left in the world, and a centre for banks and for European Union courts.',
    people: '696,000', language: 'Luxembourgish, French and German', money: 'Euro', near: ['be', 'de', 'fr'],
    know: ['All its public transport has been free since 2020.', 'The Schengen agreement, which ended many border checks, is named after one of its villages.'],
  },
  mt: {
    text: 'A crowded group of islands south of Sicily, with three that people live on: Malta, Gozo and Comino. The Knights of St John ruled it, then the British, until independence in 1964.',
    people: '588,000', language: 'Maltese and English', money: 'Euro', near: [],
    know: ['The whole island was given the George Cross for its bravery in the Second World War, and it’s on the flag.', 'Maltese comes from Arabic, but is written in the Roman alphabet.', 'Its stone temples are older than the pyramids.'],
  },
  md: {
    text: 'A small farming country between Romania and Ukraine, once part of the Soviet Union. A strip along its eastern edge, Transnistria, broke away in the early 1990s and still has Russian troops.',
    people: '2.4 million', language: 'Romanian', money: 'Moldovan leu', near: ['ro', 'ua'],
    know: ['It is known for wine. The cellars at Mileștii Mici run for about 200 km.', 'It misses the Black Sea by only a few kilometres.'],
  },
  mc: {
    text: 'The second-smallest country in the world, a strip of the Riviera with France on three sides. The Grimaldi family has ruled it, with a few breaks, since 1297.',
    people: '39,000', language: 'French', money: 'Euro', near: ['fr'],
    know: ['It is the most crowded country in the world, at only 2 square kilometres.', 'Prince Rainier III married the film star Grace Kelly in 1956.', 'The Grand Prix is run through its streets.'],
  },
  me: {
    text: 'A small country of steep mountains on the Adriatic. Its name means “black mountain”. It was the last to stay with Serbia after Yugoslavia broke up, and left by a narrow vote in 2006.',
    people: '623,000', language: 'Montenegrin', money: 'Euro', near: ['hr', 'ba', 'rs', 'xk', 'al'],
    know: ['The Bay of Kotor looks like a fjord, but was cut by a river and then flooded.', 'It uses the euro without being in the European Union.'],
  },
  nl: {
    text: 'A flat, crowded country at the mouth of the Rhine. About a quarter of it is below sea level, kept dry by dykes and pumps. In the 1600s its ships and painters were among the best in the world.',
    people: '18 million', language: 'Dutch', money: 'Euro', near: ['be', 'de'],
    know: ['Amsterdam is the capital, but the government is in The Hague.', 'Holland is really just two of its twelve provinces.'],
  },
  mk: {
    text: 'A landlocked, mountainous country that was the southern end of Yugoslavia. It left peacefully in 1991. Greece objected to the name Macedonia for 27 years, until “North” was added in 2019.',
    people: '1.8 million', language: 'Macedonian and Albanian', money: 'Macedonian denar', near: ['xk', 'rs', 'bg', 'gr', 'al'],
    know: ['Lake Ohrid is one of the oldest lakes in Europe.', 'An earthquake destroyed most of Skopje in 1963.', 'Mother Teresa was born in Skopje.'],
  },
  no: {
    text: 'A long, mountainous country with a coast cut by fjords, reaching well inside the Arctic Circle. It was joined to Denmark, then to Sweden, until 1905. Oil found in the North Sea made it very rich.',
    people: '5.6 million', language: 'Norwegian and Sámi', money: 'Norwegian krone', near: ['se', 'fi', 'ru'],
    know: ['It has won more medals at the Winter Olympics than any other country.', 'Voters have turned down joining the European Union twice, in 1972 and 1994.'],
  },
  pl: {
    text: 'A big, mostly flat country on the Baltic. Its neighbours wiped it off the map from 1795 to 1918. Germany’s invasion in 1939 began the Second World War, and about six million of its people were killed.',
    people: '37 million', language: 'Polish', money: 'Złoty', near: ['de', 'cz', 'sk', 'ua', 'by', 'lt', 'ru'],
    know: ['The Solidarity trade union, led by Lech Wałęsa, helped bring down communism in the 1980s.', 'Chopin, Marie Curie and Copernicus were all born here.'],
  },
  pt: {
    text: 'The country on the western edge of mainland Europe. In the 1400s and 1500s its sailors found the way round Africa to India, and it built an empire that lasted until the 1970s. Its borders have hardly moved since the 1200s.',
    people: '11.4 million', language: 'Portuguese', money: 'Euro', near: ['es'],
    know: ['Its alliance with England, from the 1300s, is the oldest still in force.', 'Most Portuguese speakers live in Brazil.', 'An earthquake, a tsunami and a fire destroyed most of Lisbon in 1755.'],
  },
  ro: {
    text: 'A large country round the bend of the Carpathian mountains, down to where the Danube meets the Black Sea. The communist dictator Nicolae Ceaușescu was overthrown and shot at Christmas 1989.',
    people: '19 million', language: 'Romanian', money: 'Romanian leu', near: ['ua', 'md', 'bg', 'rs', 'hu'],
    know: ['Romanian comes from Latin, like Italian, though most of its neighbours speak Slavic languages.', 'Transylvania is in the middle. Dracula borrowed his name from a real prince, Vlad the Impaler.'],
    remember: 'Bucharest is Romania, Budapest is Hungary. R comes in both Bucharest and Romania.',
  },
  ru: {
    text: 'The biggest country in the world, stretching across eleven time zones to the Pacific. Most of its people live in the part in Europe. The tsars fell in 1917, and the Soviet Union that followed broke up in 1991.',
    people: '144 million', language: 'Russian', money: 'Russian ruble', near: ['no', 'fi', 'ee', 'lv', 'lt', 'pl', 'by', 'ua', 'Georgia', 'Azerbaijan', 'Kazakhstan', 'China', 'Mongolia', 'North Korea'],
    know: ['It has 14 neighbours, a number only China matches.', 'Lake Baikal, in Siberia, is the deepest in the world.', 'It launched a full invasion of Ukraine in February 2022.'],
  },
  sm: {
    text: 'A tiny republic on a mountain, completely surrounded by Italy. It claims to be the oldest republic in the world, founded by a Christian stonemason called Marinus in 301.',
    people: '34,000', language: 'Italian', money: 'Euro', near: ['it'],
    know: ['It has two heads of state at a time, the Captains Regent, who serve for only six months.', 'Its three towers, on three peaks, are on the flag.'],
  },
  rs: {
    text: 'A landlocked country at the heart of the Balkans, and the biggest part of the old Yugoslavia. Belgrade, where the Sava meets the Danube, was the capital of all of it.',
    people: '6.5 million', language: 'Serbian', money: 'Serbian dinar', near: ['hu', 'ro', 'bg', 'mk', 'xk', 'me', 'ba', 'hr'],
    know: ['Novak Djokovic and the inventor Nikola Tesla’s family were both Serbs.', 'It doesn’t recognise Kosovo, which declared independence from it in 2008.', 'NATO bombed it for 78 days in 1999, over Kosovo.'],
  },
  sk: {
    text: 'A landlocked country with the High Tatra mountains along its northern edge. It was the eastern half of Czechoslovakia until the two split peacefully on 1 January 1993, the “Velvet Divorce”.',
    people: '5.4 million', language: 'Slovak', money: 'Euro', near: ['cz', 'pl', 'ua', 'hu', 'at'],
    know: ['Bratislava touches two other countries, Austria and Hungary. No other national capital does.', 'It makes more cars per person than any other country.'],
    remember: 'Slovakia split from Czechia. Slovenia is the one by Italy.',
  },
  si: {
    text: 'A small, green country where the Alps meet the Adriatic. It was the first to get away from Yugoslavia, in 1991, after a war of only ten days.',
    people: '2.1 million', language: 'Slovene', money: 'Euro', near: ['it', 'at', 'hu', 'hr'],
    know: ['More than half of it is forest.', 'Its coast is only about 47 km long.', 'Lake Bled has a church on an island in the middle.'],
    remember: 'It’s the only country with “love” in its English name: S-love-nia.',
  },
  es: {
    text: 'The biggest country in southern Europe. Muslim rulers held much of it for almost 800 years, until 1492, the same year Columbus sailed. General Franco ruled it from the Civil War of the 1930s until he died in 1975.',
    people: '50 million', language: 'Spanish', money: 'Euro', near: ['pt', 'fr', 'ad', 'gb'],
    know: ['The Basque Country, Catalonia and Galicia have their own languages too.', 'Ceuta and Melilla, on the coast of Morocco, are Spanish.', 'The bit of the United Kingdom it borders is Gibraltar.'],
  },
  se: {
    text: 'The biggest of the Nordic countries, with forests and lakes over most of it. In the 1600s it ruled most of the lands round the Baltic. It stayed out of wars from 1814, and joined NATO in 2024.',
    people: '10.6 million', language: 'Swedish', money: 'Swedish krona', near: ['no', 'fi', 'dk'],
    know: ['Alfred Nobel, who invented dynamite, left his money for the prizes.', 'It gave the world ABBA, IKEA and Pippi Longstocking.'],
  },
  ch: {
    text: 'A mountainous, landlocked country made up of 26 cantons. It has stayed out of wars since 1815, and joined the United Nations only in 2002. Its people vote on new laws several times a year.',
    people: '9.2 million', language: 'German, French, Italian and Romansh', money: 'Swiss franc', near: ['de', 'fr', 'it', 'at', 'li'],
    know: ['Its flag is square. Vatican City’s is the only other one.', 'Women got the vote in national elections only in 1971.', 'CH, on its cars, is for Confoederatio Helvetica, its Latin name.'],
    remember: 'The capital is Bern, not Zürich or Geneva.',
  },
  tr: {
    text: 'A country in two continents: Istanbul sits on both sides of the strait between Europe and Asia. It was the heart of the Ottoman Empire. Mustafa Kemal Atatürk made it a republic in 1923 and moved the capital to Ankara.',
    people: '86 million', language: 'Turkish', money: 'Turkish lira', near: ['gr', 'bg', 'Georgia', 'Armenia', 'Azerbaijan', 'Iran', 'Iraq', 'Syria'],
    know: ['Only about 3% of its land is in Europe.', 'Troy, and two of the seven wonders of the ancient world, were on its coast.'],
    remember: 'The capital is Ankara, in the middle, not Istanbul.',
  },
  ua: {
    text: 'The biggest country completely in Europe, with some of the richest farmland anywhere. It became independent from the Soviet Union in 1991. Russia took Crimea in 2014 and launched a full invasion in 2022.',
    people: '32 million', language: 'Ukrainian', money: 'Hryvnia', near: ['by', 'pl', 'sk', 'hu', 'ro', 'md', 'ru'],
    know: ['Its flag is said to show a blue sky over fields of wheat.', 'Chernobyl, north of Kyiv, had the world’s worst nuclear accident, in 1986.'],
  },
  gb: {
    text: 'England, Scotland, Wales and Northern Ireland. It was the first country to industrialise, and by 1920 it ruled about a quarter of the world’s land. It left the European Union in 2020.',
    people: '69 million', language: 'English', money: 'Pound sterling', near: ['ie', 'es'],
    know: ['The Scottish and English parliaments joined in 1707, and Ireland’s joined them in 1801.', 'Its borders with Spain and Cyprus come from Gibraltar and two army bases.'],
  },
  va: {
    text: 'The smallest country in the world, inside the city of Rome. It is the headquarters of the Catholic Church and the home of the Pope. It became a country in 1929, in a deal with Mussolini.',
    people: 'Fewer than 1,000', language: 'Italian and Latin', money: 'Euro', near: ['it'],
    know: ['You could walk all the way round it in about 40 minutes.', 'The Pope’s Swiss Guards still wear striped uniforms in a Renaissance style.', 'The ceiling of the Sistine Chapel is by Michelangelo.'],
  },
};
