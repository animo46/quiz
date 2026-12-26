// What to say about each river in the World Geography quizzes (quizzes/map/topics/rivers.js), by its code.
// Where two share a code in different regions, the region is added, as in the World list (topics/world-list.js).
//
//   text      a short summary, in our own words
//   km        its length
//   rises, ends
//   through   the countries on it
//   places    towns and cities on it, from the source down
//   stories   [title, text], each about the place itself: name people and places afresh, and say who they are
//   fits      where it is among its neighbours, and what it has meant to the people round it
//   know      a fact or two that the stories leave out (optional)
//   remember  a way to remember it, if there’s a good one
//
// After a change: npm run check-learn

export const RIVERS = {
  volga: {
    text: 'The Volga is the longest river in Europe. It flows entirely inside Russia, through a chain of huge reservoirs, and never reaches the open ocean.',
    stories: [
      ['The Volga boatmen', 'Until steam came, barges were pulled up the Volga by people. Up to 300,000 men, and some women, walked the bank in harness, leaning on a strap across the chest. Ilya Repin painted 11 of them in 1873, worn out and staring. Their song, “Yo, heave ho”, was made famous by the singer Fyodor Chaliapin, who’d grown up by the river in Kazan.'],
      ['Stalingrad', 'In the summer of 1942 Hitler’s army came to the river at Stalingrad. The Russians held a strip a few hundred metres wide, and everything had to be rowed over to them under fire. Men fought for single rooms. In November two Soviet armies closed round behind the Germans, and in February 1943 the last 91,000 gave up. It turned the war.'],
    ],
    fits: 'The Volga is to Russia what the Nile is to Egypt. Vikings and Arabs traded on it, the Mongols had their capital near its mouth, and Ivan the Terrible took it all in the 1550s. Moscow is joined to it by canal. The Kama is its biggest branch. It ends in the Caspian, which is a lake, below Astrakhan, where caviar comes from. The Danube is the next longest river in Europe.',
    km: 3531, rises: 'Valdai Hills, north-west of Moscow', ends: 'Caspian Sea', through: 'Russia', places: 'Nizhny Novgorod, Kazan, Samara, Volgograd, Astrakhan',
    know: ['The Battle of Stalingrad was fought on its bank, in the city that’s now Volgograd.'],
  },
  danube: {
    text: 'The Danube is Europe’s second longest river. It passes through or along ten countries, more than any other river in the world.',
    stories: [
      ['Blue?', 'In 1867 Johann Strauss wrote a waltz to cheer up Vienna after Austria had lost a war, with words for a men’s choir about how silly it was to be sad. He soon took them away, and it became the best-known waltz in the world: The Blue Danube. The river is usually brown or green. A man who watched it every day for a year put it down as blue on none at all.'],
      ['The Iron Gates', 'Between Serbia and Romania the river goes through a gorge with walls 500 metres high. The emperor Trajan’s soldiers cut a road into the cliff there and built a bridge in about AD 105, over a kilometre long, that wasn’t beaten for 1,000 years. A dam in the 1970s calmed the rapids and drowned Ada Kaleh, a small island where Turks had gone on living long after their empire had left.'],
    ],
    fits: 'The Danube begins in Germany’s Black Forest and ends in the Black Sea, and joins west and east. Vienna, Bratislava, Budapest and Belgrade are the capitals on it. The Romans guarded it, and the Ottomans came up it to besiege Vienna. A canal from 1992 joins it to the Rhine, so a barge can cross Europe from sea to sea. The Tisza is its longest branch. Only the Volga is longer in Europe.',
    km: 2850, rises: 'Black Forest, Germany', ends: 'Black Sea', through: 'Germany, Austria, Slovakia, Hungary, Croatia, Serbia, Bulgaria, Romania, Moldova and Ukraine', places: 'Vienna, Bratislava, Budapest, Belgrade',
    know: ['Four capitals stand on it.', 'For centuries it was the edge of the Roman Empire.'],
    remember: 'Vienna’s best known waltz is The Blue Danube, by Johann Strauss.',
  },
  dnieper: {
    text: 'The Dnieper runs down the middle of Ukraine and splits the country, and its capital Kyiv, into a left bank and a right bank.',
    stories: [
      ['From the Vikings to the Greeks', 'In the 800s Swedish Vikings, called the Rus, rowed down the rivers to sell furs, honey and slaves in Constantinople. At the rapids below today’s Dnipro they had to get out and carry their boats while nomads shot at them. They settled at Kyiv, and Russia gets its name from them. In 988 Prince Volodymyr had his whole people baptised in the river.'],
      ['The Kakhovka dam', 'Stalin’s great dam at Zaporizhzhia was the pride of the first five-year plan. In 1941 the Red Army blew it up as it ran from the Germans, and drowned its own soldiers. On 6 June 2023 it happened again lower down. The Kakhovka dam, held by Russian troops, burst, and whole villages went under. The huge lake behind it drained away in days.'],
    ],
    fits: 'The Dnieper is Europe’s fourth longest river. It comes out of Russia, through Belarus and Ukraine, to the Black Sea. The Cossacks had their camp on its islands. Chernobyl is by one of its branches. Ukraine’s greatest poet, Taras Shevchenko, asked to be buried where he could hear it roar, and he is. Since 2022 it’s been the front line for part of its length.',
    km: 2201, rises: 'Valdai Hills, Russia', ends: 'Black Sea', through: 'Russia, Belarus and Ukraine', places: 'Smolensk, Kyiv, Dnipro, Zaporizhzhia, Kherson',
    remember: 'In Ukrainian it’s the Dnipro, like the city.',
  },
  don: {
    text: 'The Don is a slow river of the southern Russian plains, home of the Don Cossacks. A canal joins it to the Volga where the two come close.',
    stories: [
      ['Cossacks', 'The Don Cossacks were runaways and horsemen who chose their own leaders and fought for the tsar in return for being left alone. One of them, Stenka Razin, led a great revolt in 1670. A song says that he threw a Persian princess into the water to show his men that he hadn’t gone soft. In the civil war after 1917 many Cossacks fought the Communists, and were killed or driven out.'],
      ['Quiet flows the Don', 'Mikhail Sholokhov was 22 when he wrote the first part of his great novel about Cossacks caught in the war and the revolution. People whispered that he was too young, and had found it in a dead officer’s bag. The argument went on for 60 years, until his own handwritten pages turned up in 1999. Stalin once asked him when the hero would become a good Communist, and he didn’t change it.'],
    ],
    fits: 'The Don runs south through Russia to the shallow Sea of Azov. The Greeks called it the Tanais, and thought that Europe stopped and Asia began at it. It comes within about 40 miles of the Volga, and Peter the Great tried to join them. Prisoners finally did it for Stalin in 1952. Rostov, near its mouth, is called the gateway to the Caucasus.',
    km: 1870, rises: 'Novomoskovsk, south of Moscow', ends: 'Sea of Azov', through: 'Russia', places: 'Voronezh, Rostov-on-Don',
  },
  kama: {
    text: 'The Kama is the biggest river to join the Volga, draining the western side of the Ural Mountains.',
    stories: [
      ['Salt and Siberia', 'In 1558 Ivan the Terrible gave the Stroganov family, who boiled salt by the Kama, land bigger than some countries. They hired a Cossack pirate, Yermak, to look after it, and in about 1581 he crossed the Urals with a few hundred men and began the conquest of Siberia. The beef dish is named after a later Stroganov. The salt workers were called “salty ears”, from carrying the sacks.'],
    ],
    fits: 'The Kama starts in the west of the Urals, goes north, turns right round and comes back down to the Volga below Kazan. Perm, on its bank, was a closed city in Soviet times, as it made guns and rockets, and was named Molotov for a while. Many people say that by size the Volga ought to be a branch of the Kama and not the other way round. Doctor Zhivago is partly set there.',
    km: 1805, rises: 'Udmurtia, west of the Urals', ends: 'Volga', through: 'Russia', places: 'Perm, Naberezhnye Chelny',
  },
  'northern-dvina': {
    text: 'The Northern Dvina drains the forests of northern Russia and reaches the White Sea at Arkhangelsk, which was once the country’s only big seaport.',
    stories: [
      ['The Englishmen in the ice', 'In 1553 three English ships set off to find a way to China round the top of Russia. Two were frozen in and everyone died. The third, under Richard Chancellor, came by luck to the mouth of the Northern Dvina. He was taken 600 miles by sledge to Ivan the Terrible in Moscow, and had dinner off gold plates. It began trade between England and Russia.'],
      ['The convoys', 'In the Second World War British sailors brought tanks, planes and boots to Arkhangelsk, round the north of Norway, under attack from German submarines and with ice on the decks. Churchill called it the worst journey in the world. Of the 35 ships in convoy PQ17, in July 1942, 24 were sunk.'],
    ],
    fits: 'The Northern Dvina flows to the White Sea, and until Peter the Great built St Petersburg in 1703 it was the only way that Russia could trade by sea. The forests round it are still cut for timber and paper. It’s not to be mixed up with the Western Dvina, or Daugava, which goes to the Baltic. The Pechora is the next great river to the east.',
    km: 744, rises: 'Where the Sukhona and Yug meet, at Veliky Ustyug', ends: 'White Sea', through: 'Russia', places: 'Kotlas, Arkhangelsk',
    know: ['The town where it begins, Veliky Ustyug, is the official home of Ded Moroz, the Russian Father Christmas.'],
    remember: 'The other Dvina, the Western, is the one Latvians call the Daugava.',
  },
  pechora: {
    text: 'The Pechora is a long, wild river in the far north-east of Europe, frozen for more than half the year.',
    stories: [
      ['The town that prisoners built', 'In the 1930s and 40s Stalin’s prisoners were sent to the Pechora to dig coal at Vorkuta and lay a railway to it. People said that there was a dead man under every sleeper. They’d rebelled more than once before the camps were shut in the 1950s. Oil and gas are still pumped there, and in 1994 a burst pipe spilled far more oil than the Exxon Valdez had.'],
    ],
    fits: 'The Pechora rises in the northern Urals and runs to the Barents Sea, with hardly a bridge on the way. The Komi people live along it, and Nenets herders with their reindeer are nearer the sea. Its salmon used to be sent to the tsar. In the forest at its head are seven stone pillars up to 42 metres high, said to be giants turned to stone. The Northern Dvina is to the west.',
    km: 1809, rises: 'Northern Ural Mountains', ends: 'Barents Sea', through: 'Russia', places: 'Pechora, Naryan-Mar',
    know: ['The virgin forests near its source were Russia’s first natural World Heritage site.'],
  },
  neva: {
    text: 'The Neva is only 46 miles long, but one of the biggest rivers in Europe by the water it carries, because it empties Lake Ladoga, the largest lake in Europe.',
    stories: [
      ['Peter’s city', 'In 1703 Peter the Great took the marshes at the mouth of the Neva from Sweden and began to build a capital. Tens of thousands of workers died in the mud. The river often fought back: in the flood of 1824, which Pushkin put in his poem The Bronze Horseman, a man is chased through the streets by Peter’s statue. A great barrier was finished in 2011.'],
      ['The road of life', 'For almost 900 days from September 1941 the Germans cut off Leningrad, as it was then called. People got a slice of bread a day, made partly of sawdust, and about 800,000 or more died. In winter lorries drove in food over the ice of Lake Ladoga. Dmitri Shostakovich wrote his Seventh Symphony there, and starving musicians played it in August 1942, with loudspeakers turned to the enemy.'],
    ],
    fits: 'The Neva is short and very wide, more like a strait between Lake Ladoga and the Gulf of Finland. The Winter Palace stands on it, and the shot that began the revolution of 1917 was fired from the cruiser Aurora, which is still moored there. Vikings went up it on their way to the Volga and the Dnieper. By how much water it carries it’s one of the biggest rivers in Europe.',
    km: 74, rises: 'Lake Ladoga', ends: 'Baltic Sea, at the Gulf of Finland', through: 'Russia', places: 'Saint Petersburg',
    know: ['In summer the bridges of Saint Petersburg are raised at night to let ships through.'],
  },
  vistula: {
    text: 'The Vistula is the longest river in Poland. It flows north through the old capital, Kraków, and the present one, Warsaw.',
    stories: [
      ['The dragon and the mermaid', 'At Kraków, they say, a dragon lived in a cave under the castle and ate people’s daughters. A cobbler’s boy fed it a sheep stuffed with sulphur, and it drank from the Vistula until it burst. Warsaw has a mermaid with a sword instead, on its coat of arms. She’s supposed to have swum up the river and promised to defend the city.'],
      ['The miracle on the Vistula', 'In August 1920 Lenin’s Red Army was at the gates of Warsaw, on its way to spread the revolution to Germany. Marshal Józef Piłsudski threw his men into a gap behind it, and the Russians ran. In August 1944 it was different. When Warsaw rose against the Germans, Stalin’s army stopped on the other bank and mostly watched for two months.'],
    ],
    fits: 'The Vistula goes from the Carpathians to the Baltic near Gdańsk, and it’s the backbone of Poland as the Rhine is Germany’s. In the 1500s it carried the rye that fed Amsterdam. It has hardly been straightened, so there are sandbanks and islands with terns in the middle of Warsaw. The Oder is the country’s other great river, in the west.',
    km: 1047, rises: 'Beskid Mountains, southern Poland', ends: 'Baltic Sea, near Gdańsk', through: 'Poland', places: 'Kraków, Warsaw, Toruń',
    know: ['It’s named in the Polish national anthem.'],
  },
  rhine: {
    text: 'The Rhine is one of the world’s busiest rivers for freight. It runs from the Alps through Lake Constance to the biggest port in Europe, Rotterdam.',
    stories: [
      ['The Lorelei', 'At a bend below Bingen a cliff 132 metres high sticks out, and the current is dangerous. Clemens Brentano made up a story about it in 1801, and Heinrich Heine a poem: a girl sits combing her golden hair and singing, and boatmen look up and drown. It was so loved that the Nazis kept it in the songbooks and, because Heine was a Jew, put “author unknown”.'],
      ['The bridge at Remagen', 'On 7 March 1945 American soldiers came over a hill and couldn’t believe it: there was still a bridge over the Rhine. The Germans pressed the switch and it jumped in the air and came down again. The first sergeant ran across under fire. Thousands of men got over before it fell ten days later. Hitler had the officers shot.'],
    ],
    fits: 'The Rhine was the edge of the Roman Empire, and has been the prize that France and Germany fought over ever since. It goes from Switzerland by Basel, Strasbourg and Cologne, whose cathedral took over 600 years to build, to the Dutch coast. The Moselle joins it at Koblenz and the Meuse near the end. In 1986 a fire at Basel turned it red with poison, and it’s been cleaned so well since that salmon are back.',
    km: 1230, rises: 'Swiss Alps', ends: 'North Sea, near Rotterdam', through: 'Switzerland, Liechtenstein, Austria, Germany, France and the Netherlands', places: 'Basel, Strasbourg, Cologne, Düsseldorf, Rotterdam',
    know: ['Below Bingen it passes the Lorelei rock, where a siren was said to lure sailors.', 'The Rhine Falls in Switzerland are among the most powerful waterfalls in Europe.'],
  },
  elbe: {
    text: 'The Elbe rises in Czechia, where it’s called the Labe, and crosses Germany to the great port of Hamburg.',
    stories: [
      ['Shaking hands', 'On 25 April 1945 an American lieutenant, William Robertson, crawled along the girders of a broken bridge at Torgau. A Soviet soldier crawled the other way, and they shook hands in the middle. Germany was cut in two. Joe Polowsky, a private from Chicago who was there, spent every 25 April after that on a bridge handing out leaflets for peace, and asked to be buried at Torgau.'],
      ['Dresden', 'Dresden was called Florence on the Elbe, with its palaces and paintings and the first china made in Europe. On 13 February 1945 British and then American bombers set it on fire, and about 25,000 people died. The writer Kurt Vonnegut, a prisoner, lived through it in a meat store called Slaughterhouse Five. The great church was put back together, stone by stone, by 2005.'],
    ],
    fits: 'The Elbe goes from Czechia to the North Sea by Dresden, Magdeburg and Hamburg. The Vltava, from Prague, joins it near the start and is really the longer. The Romans meant to have it as their frontier, and gave up after a massacre in AD 9. For 45 years a stretch of it was the Iron Curtain. In very dry summers “hunger stones” come up, with old warnings carved on them: “If you see me, weep.”',
    km: 1112, rises: 'Giant Mountains, Czechia', ends: 'North Sea, at Cuxhaven', through: 'Czechia and Germany', places: 'Dresden, Magdeburg, Hamburg',
  },
  oder: {
    text: 'For much of its length the Oder is the border between Germany and Poland, as part of the Oder-Neisse line drawn in 1945.',
    stories: [
      ['A border on a map', 'At Potsdam in 1945 Stalin wanted Poland’s western border to follow the Oder and the Neisse. There are two Neisses, and Churchill and Truman weren’t sure which one he meant. About eight million Germans had to leave the land to the east of it, and Poles moved in from land that Stalin had taken in the east. Germany only finally agreed to the line in 1990.'],
      ['The Oder flood', 'In the summer of 1997 so much rain fell that a third of the city of Wrocław was under water. Thousands of people passed sandbags to save the old town and the library. In 2022 something else came: hundreds of tonnes of dead fish. Salt from mines had let a poisonous golden alga grow. People on both banks went out with buckets to pick them up.'],
    ],
    fits: 'The Oder rises in Czechia and goes through the coal and steel of Silesia, by Opole, Wrocław and Frankfurt, which isn’t the famous Frankfurt, to the Baltic at Szczecin. Prussia’s kings drained its marshes. In April 1945 the last great push to Berlin, 40 miles off, began from its banks. The Vistula is Poland’s other great river, and the Elbe is the next to the west.',
    km: 840, rises: 'Oder Hills, Czechia', ends: 'Baltic Sea, by the Szczecin Lagoon', through: 'Czechia, Poland and Germany', places: 'Ostrava, Wrocław, Szczecin',
    know: ['In Czech and Polish it’s the Odra.'],
  },
  loire: {
    text: 'The Loire is the longest river in France, lined with châteaux such as Chambord and Amboise.',
    stories: [
      ['The Maid of Orléans', 'In 1429 the English had nearly starved Orléans, on the Loire, into giving up. Joan of Arc, a farmer’s daughter of about 17, said that saints had told her to save it. She rode in dressed as a man, was shot in the shoulder by an arrow, and went back to the fight. The siege was over in nine days. The city still has a parade for her every May.'],
      ['Leonardo’s last home', 'In 1516 King Francis I of France brought Leonardo da Vinci, who was 64, to live near his castle at Amboise. He came over the Alps on a mule with the Mona Lisa in his bags, and that’s why she’s in France. The king just wanted to talk to him, and there was a tunnel between the two houses. The famous double staircase at Chambord, where two people can go up and down and never meet, may be his idea.'],
    ],
    fits: 'The Loire goes north from the hills of the south, then turns left for the Atlantic at Nantes, and cuts France in two. The weather’s said to change when you cross it. Kings lived beside it until they moved to Paris, on the Seine, so it has more castles than any other valley. In 1940 the government fled to it. It’s called the last wild river in France, with sandbanks that move, though four nuclear power stations use its water.',
    km: 1006, rises: 'Massif Central, Ardèche', ends: 'Atlantic Ocean, at Saint-Nazaire', through: 'France', places: 'Orléans, Tours, Nantes',
    know: ['It’s also known for white wines: Sancerre, Vouvray and Muscadet.'],
  },
  rhone: {
    text: 'The Rhône starts as meltwater in the Alps, flows through Lake Geneva and turns south at Lyon for the Mediterranean.',
    stories: [
      ['The bridge at Avignon', '“Sur le pont d’Avignon, on y danse,” goes the song, on the bridge at Avignon they dance. It was too narrow, and they danced under it, on an island. A shepherd boy called Bénézet was told by God to build it in 1177, and lifted a huge stone to prove it. Floods kept knocking it down, and in the 1600s the town stopped mending it. Only four arches of 22 are left.'],
      ['Popes and painters', 'From 1309 seven popes, one after another, lived at Avignon and not in Rome, in a palace like a fortress. Their wine became Châteauneuf-du-Pape, the pope’s new castle. In 1888 Vincent van Gogh came to Arles, further down, for the light. He painted about 200 pictures in 15 months, quarrelled with Paul Gauguin, and cut off his ear.'],
    ],
    fits: 'The Rhône starts at a glacier in Switzerland and goes in one end of Lake Geneva and out the other. At Lyon the slow Saône joins it, and then it runs straight south, with the cold mistral wind blowing down it. Greeks, Romans, wine and the plague all came up it. Hannibal floated his elephants over on rafts. It ends in the Camargue, a marsh with white horses and flamingos. The Rhine rises only a few miles from it.',
    km: 814, rises: 'Rhône Glacier, Swiss Alps', ends: 'Mediterranean Sea, by the Camargue', through: 'Switzerland and France', places: 'Geneva, Lyon, Avignon, Arles',
  },
  seine: {
    text: 'The Seine is the river of Paris. It winds north-west in great loops through Normandy to the Channel.',
    stories: [
      ['The girl from the Seine', 'In the 1880s, the story goes, a girl was found drowned in the river, and the man at the mortuary thought her smile so lovely that he took a plaster cast. Copies hung in smart homes all over Europe. In 1958 a Norwegian toymaker, Asmund Laerdal, needed a face for a doll to teach the kiss of life. So millions of people have learned to save a life on her.'],
      ['Swimming in it', 'Swimming in the Seine was banned in 1923 because it was so dirty. Jacques Chirac, the mayor, promised in 1990 to swim in it within three years, and never did. For the Olympics of 2024 Paris spent over a billion euros. The mayor, Anne Hidalgo, went in in a wetsuit, and the triathlon was held after putting it off for a day. The public were let in in July 2025, for the first time in a century.'],
    ],
    fits: 'The Seine made Paris, which began on an island in it where a tribe called the Parisii lived. Vikings rowed up it in 845 and were paid to leave, and they later settled round its mouth, and that’s Normandy. It goes on by Rouen to Le Havre. Monet painted it nearly every day of his life. The Loire is longer, but the Seine is slower and easier for boats. The Eiffel Tower and Notre-Dame both look over it.',
    km: 777, rises: 'Near Dijon, Burgundy', ends: 'English Channel, at Le Havre', through: 'France', places: 'Troyes, Paris, Rouen',
    know: ['Joan of Arc’s ashes were thrown into it at Rouen.', 'The 2024 Olympics opened with a parade of boats along it.'],
  },
  po: {
    text: 'The Po is the longest river in Italy, crossing the flat, rich farmland of the north from the Alps to the Adriatic.',
    stories: [
      ['Phaethon', 'The Greeks told of Phaethon, who begged his father, the Sun, to let him drive the chariot across the sky for a day. The horses ran away with him and burned the earth, and Zeus knocked him down with a thunderbolt into the Po. His sisters wept for him on the bank until they turned into poplar trees and their tears into amber. There are still rows of poplars all along it.'],
      ['What the river gives back', 'The river sometimes gives things back. In the summer of 2022, the driest for 70 years, it sank so low that a barge that had gone down in 1943 came up, and so did a German tank tracker and a bomb of 450 kilograms, which 3,000 people had to leave home for. In November 1951 it was the opposite: a flood put 180,000 people out of their houses.'],
    ],
    fits: 'The Po crosses the north of Italy from the Alps, past Turin and near Milan, to a delta south of Venice. Rice for risotto, maize for polenta, Parmesan cheese and Ferrari cars all come from its plain. The Romans thought of everything north of it as Gaul, and Julius Caesar began a civil war when he crossed the small Rubicon to the south. The Tiber, which has Rome on it, is much shorter. The Rhine and the Rhône rise not far from it.',
    km: 652, rises: 'Cottian Alps, Piedmont', ends: 'Adriatic Sea, south of Venice', through: 'Italy', places: 'Turin, Piacenza, Cremona',
    know: ['About a third of Italy’s people live in its basin.'],
  },
  tagus: {
    text: 'The Tagus is the longest river in the Iberian Peninsula. It bends round Toledo and opens into a wide estuary at Lisbon.',
    stories: [
      ['The great wave', 'On All Saints’ Day, 1 November 1755, an earthquake shook Lisbon while people were in church. Those who ran to the new stone quay on the Tagus saw the water go out and leave old wrecks lying in the mud. Then it came back as a wall. Fire finished the city. About 30,000 or more people died, and thinkers all over Europe asked how God could have let it happen.'],
      ['Swords and El Greco', 'In Spain the river goes round three sides of Toledo, a city on a rock. Its steel swords were the best in Europe, and Hannibal’s men are said to have used them. Muslims, Jews and Christians lived there side by side for centuries and turned Arabic books into Latin. A painter from Crete, called El Greco, the Greek, painted it in about 1600 under a stormy sky.'],
    ],
    fits: 'The Tagus crosses the whole middle of Spain and then Portugal to the Atlantic. At its mouth it opens into a bay called the Sea of Straw. Vasco da Gama sailed from there to India in 1497, and the Tower of Belém stands where the ships came home. The red bridge of 1966 looks like San Francisco’s and was named after the dictator Salazar, and is now called 25 April. The Douro is to the north and the Guadalquivir to the south.',
    km: 1007, rises: 'Montes Universales, eastern Spain', ends: 'Atlantic Ocean, at Lisbon', through: 'Spain and Portugal', places: 'Toledo, Lisbon',
    know: ['In Spanish it’s the Tajo and in Portuguese the Tejo.'],
  },
  ebro: {
    text: 'The Ebro is the longest river entirely in Spain. It flows the opposite way from the other big Spanish rivers, east to the Mediterranean.',
    stories: [
      ['The last throw', 'On the night of 24 July 1938 the soldiers of the Spanish Republic, many of them boys of 17, crossed the Ebro in rowing boats and took General Franco’s side by surprise. It lasted for 115 days in terrible heat, and over 20,000 or so were killed. British and American volunteers fought there. It was the Republic’s last attack, and Franco won the war the next spring. The ruined village of Corbera has been left as it was.'],
    ],
    fits: 'The Ebro runs along the south of the Pyrenees, through the vineyards of Rioja, whose name comes from the river Oja that joins it, to Zaragoza and a wide delta of rice fields. In 226 BC or so Rome and Carthage agreed that it should be the line between them, and when that failed Hannibal set off for Italy. Seville’s Guadalquivir and Lisbon’s Tagus go the other way, to the Atlantic.',
    km: 930, rises: 'Fontibre, Cantabria', ends: 'Mediterranean Sea', through: 'Spain', places: 'Logroño, Zaragoza, Tortosa',
    know: ['The Romans called it Iberus, which is where Iberia comes from.'],
  },
  douro: {
    text: 'The Douro cuts through steep terraces of vines in northern Portugal, where the grapes for port are grown.',
    stories: [
      ['Port', 'In the 1670s England was quarrelling with France and couldn’t get claret. Merchants went up the Douro instead, and put brandy in the wine to help it keep on the voyage, and that’s port. The names on the lodges are still British: Taylor, Graham, Cockburn. Joseph Forrester, who made the first good map of the river, drowned in the rapids in 1861. The two ladies with him lived, as their big skirts held them up.'],
    ],
    fits: 'The Douro begins in Spain as the Duero, among the castles of old Castile, is the border for 70 miles through a deep gorge, and gets to the sea at Porto. The city gave both the wine and Portugal their names. In 1809 the Duke of Wellington got his army over it in wine barges, right under the noses of the French. The iron bridge there is by a partner of Gustave Eiffel. The Tagus is the next great river to the south.',
    km: 897, rises: 'Picos de Urbión, northern Spain', ends: 'Atlantic Ocean, at Porto', through: 'Spain and Portugal', places: 'Zamora, Porto',
    know: ['Barrels of port used to come down it on flat-bottomed boats called rabelos.'],
  },
  daugava: {
    text: 'The Daugava crosses Latvia to its capital, Riga. In Russia and Belarus it’s called the Western Dvina.',
    stories: [
      ['Rainis’s river', 'Latvians call the Daugava the river of fate. The poet Rainis wrote a play about it in 1919, when bullets were flying, and it became a song. In 1986 two young men, Dainis Īvāns and Artūrs Snips, wrote an article against another dam that Moscow wanted to build. More than 30,000 people signed letters, and it was stopped. It was the first time that anyone had won, and freedom came five years later.'],
    ],
    fits: 'The Daugava comes from the same Russian hills as the Volga and the Dnieper, goes through Belarus and gets to the Baltic at Riga. Vikings used it as the first stage on their road to Constantinople. German knights built castles all along it in the 1200s. The great dam at Pļaviņas, of 1965, drowned Staburags, a cliff that was said to be a weeping girl. The Neman is the next river to the south.',
    km: 1020, rises: 'Valdai Hills, Russia', ends: 'Baltic Sea, at the Gulf of Riga', through: 'Russia, Belarus and Latvia', places: 'Vitebsk, Daugavpils, Riga',
  },
  neman: {
    text: 'The Neman is the biggest river in Lithuania, where it’s called the Nemunas. Near its end it’s the border with the Russian territory of Kaliningrad.',
    stories: [
      ['Two emperors on a raft', 'On 25 June 1807 Napoleon and Tsar Alexander I of Russia were rowed out from opposite banks to a raft in the middle of the Neman, with a white tent on it. “I hate the English as much as you do,” the tsar is said to have told him. They shared out Europe. Five years later, almost to the day, Napoleon crossed the same river with half a million men to attack Russia. Fewer than one in ten came back.'],
    ],
    fits: 'The Neman starts in Belarus and winds through Lithuania, with the old city of Kaunas where the Neris joins it, to a lagoon on the Baltic. For Lithuanians it’s the father of rivers. Books in their language were banned by the tsar for 40 years, and smugglers brought them over it from Prussia by night. The far bank now belongs to Russia again. The poet Adam Mickiewicz was born near its source.',
    km: 937, rises: 'South-west of Minsk, Belarus', ends: 'Baltic Sea, by the Curonian Lagoon', through: 'Belarus, Lithuania and Russia', places: 'Grodno, Kaunas',
  },
  dniester: {
    text: 'The Dniester rises in western Ukraine and runs along the eastern side of Moldova.',
    stories: [
      ['Bender', 'In 1709 Charles XII of Sweden, beaten by the Russians, ran away to the Dniester and lived near the Turkish fortress of Bender for four years. When the sultan wanted him to go he and 40 men fought hundreds of Turks from room to room, and he tripped over his spurs. In 1992 there was a battle for the same town and its bridge. That’s where the line between Moldova and Transnistria still is.'],
    ],
    fits: 'The Dniester goes from the Carpathians to the Black Sea near Odesa, and it’s been a border for most of its life: between Poland and the Ottomans, and between Romania and the Soviet Union. The castle at Khotyn stands over it. The Dnieper is the bigger river to the east, and the Danube is to the south.',
    km: 1362, rises: 'Carpathian Mountains, Ukraine', ends: 'Black Sea, near Odesa', through: 'Ukraine and Moldova', places: 'Khotyn, Tiraspol',
    know: ['Transnistria, the strip that broke away from Moldova, is named after it: the land across the Dniester.'],
    remember: 'Two rivers with nearly the same name: the Dnieper goes through Kyiv, the Dniester through Moldova.',
  },
  thames: {
    text: 'The Thames is the longest river entirely in England. It crosses the south from the Cotswolds to the North Sea by way of London.',
    stories: [
      ['The first bridge', 'When the Romans came in AD 43 they built a wooden bridge at the lowest place that they could cross, and London grew up at the end of it. The stone one that followed in 1209 had 138 shops and a chapel on it, and traitors’ heads on spikes at the gate. The bridge of 1831 was sold to an American, Robert McCulloch, in 1968. It’s now in the desert in Arizona.'],
      ['Down the river', 'People were taken by boat to the Tower of London, through Traitors’ Gate, to be beheaded. In 1599 Shakespeare’s company took a theatre apart, brought the timbers over the river and built the Globe. In 1666 Samuel Pepys watched the Great Fire from a boat. The old power station across from St Paul’s Cathedral is now Tate Modern, one of the most visited galleries in the world.'],
    ],
    fits: 'The Thames isn’t long, about 215 miles, but few rivers have mattered as much. Julius Caesar crossed it. The ships that went from its docks built the biggest empire that there’s ever been. When Britain was joined to Europe it flowed into the Rhine. The Severn is a little longer. Jerome K. Jerome, Kenneth Grahame and Joseph Conrad all wrote about it, in very different moods.',
    km: 346, rises: 'Thames Head, Gloucestershire', ends: 'North Sea', through: 'United Kingdom', places: 'Oxford, Reading, London',
    know: ['It’s tidal as far up as Teddington, in west London.', 'The Thames Barrier has guarded London from floods since the 1980s.'],
  },
  severn: {
    text: 'The Severn is the longest river in Great Britain. It rises in the Welsh hills and makes a long loop through England.',
    stories: [
      ['Riding the bore', 'When a very high tide comes up the funnel of the Bristol Channel it has nowhere to go, and turns into a wave that runs up the river for 20 miles or so. In 1955 Jack Churchill, a soldier who’d gone to war with a sword and a longbow, was the first to surf it. In 2006 a railwayman, Steve King, stayed up for seven and a half miles.'],
      ['Iron', 'At Coalbrookdale, by the river, Abraham Darby learned in 1709 to make iron with coke and not charcoal. That made it cheap, and there followed iron wheels, iron rails, and in 1779 the first iron bridge in the world. For a while that quiet valley was the busiest and smokiest place on Earth. Painters came to see the furnaces glow at night.'],
    ],
    fits: 'The Severn starts in Wales, goes round through Shropshire and Worcester, and ends between England and Wales, with two great motorway bridges over the mouth. The Romans and the Celts thought that it had a goddess, Sabrina or Hafren. It’s a little longer than the Thames. The tide there goes up and down by up to 15 metres, and only a couple of places in Canada have more. Ireland’s Shannon beats it for length.',
    km: 354, rises: 'Plynlimon, mid Wales', ends: 'Bristol Channel', through: 'United Kingdom', places: 'Shrewsbury, Worcester, Gloucester',
  },
  shannon: {
    text: 'The Shannon is the longest river in Ireland, and in the whole of the British Isles. It widens into large lakes, among them Lough Ree and Lough Derg.',
    stories: [
      ['Clonmacnoise and the Vikings', 'In about 544 Saint Ciarán began a monastery where the river crosses the main road of Ireland. Scholars came to Clonmacnoise from all over Europe when the rest of it was at war. The Vikings sailed up to rob it again and again. Limerick, near the mouth, was their town. Seamus Heaney wrote a poem about a ship that the monks once saw sailing in the air above them.'],
      ['Light for a new country', 'In 1925 Ireland had been free for three years and was poor. It spent a fifth of its whole budget to dam the river at Ardnacrusha, with help from Siemens of Germany. For a time it was the biggest scheme of its kind in the world, and it lit the whole country. In 1942 Irish coffee was invented at the mouth, at Foynes, to warm up people who’d come in on flying boats.'],
    ],
    fits: 'The Shannon nearly cuts Ireland in two. When Oliver Cromwell took the land in the 1650s he sent the Irish “to hell or to Connacht”, which is what’s on the other side of it. It’s slow and wide, with three big lakes on it, and it takes in a fifth of the island. It goes to the Atlantic at Limerick. By length it beats every river in Britain, the Severn and the Thames included.',
    km: 360, rises: 'Cuilcagh Mountain, County Cavan', ends: 'Atlantic Ocean', through: 'Ireland', places: 'Athlone, Limerick',
    know: ['In legend it’s named after Sionann, who drowned looking for the Well of Wisdom.'],
  },
  tiber: {
    text: 'The Tiber is the river of Rome. In legend the twins Romulus and Remus were left in it as babies, and washed ashore where the city was founded.',
    stories: [
      ['Horatius at the bridge', 'In about 508 BC, so the Romans said, an Etruscan army was about to cross the only bridge into Rome. Horatius, who’d one eye, held it with two friends while the others cut it down behind him, and then jumped in with his armour on and swam home. “Oh Tiber! father Tiber! To whom the Romans pray,” he says, in a poem that every British schoolboy once knew by heart.'],
      ['Rivers of blood and flood', 'Romans threw people who’d done wrong in it, among them the bodies of emperors such as Elagabalus, and in 897 that of a dead pope who’d been dug up and put on trial. Floods used to fill the streets for days. After a very bad one in 1870 they built stone walls on both sides, 12 metres high, and that’s why you now look down on it.'],
    ],
    fits: 'The Tiber isn’t big, about 250 miles, and there’s nothing else remarkable about it but the city on it. The first Romans chose a place where there was an island and it was easy to cross, and salt could be brought up from the sea. The Po is the longest river in Italy. The Tiber rises in the same hills as the Arno, which is Florence’s river.',
    km: 406, rises: 'Mount Fumaiolo, in the Apennines', ends: 'Tyrrhenian Sea, at Ostia', through: 'Italy', places: 'Perugia, Rome',
    know: ['Rome’s only island in it has had a hospital since the 16th century.', 'The city’s port, Ostia, was at its mouth: the name comes from the Latin for mouth.'],
  },
  garonne: {
    text: 'The Garonne rises in the Spanish Pyrenees and flows through south-west France to the vineyards of Bordeaux.',
    stories: [
      ['Claret', 'From 1152, when Eleanor of Aquitaine married the future Henry II of England, Bordeaux was English for 300 years. Every autumn a fleet brought the new wine to London, and people drank more of it for each person than they do now. The size of a ship was given in “tuns”, the barrels that it held, and that’s where tonnage comes from. The English were beaten at Castillon, close by, in 1453.'],
    ],
    fits: 'The Garonne begins in a Spanish valley in the Pyrenees, goes by Toulouse, the pink city where Airbus planes are built, and at Bordeaux gets near the sea. There the Dordogne joins it and the two are called the Gironde. The Canal du Midi, dug in the 1660s and 70s by Pierre-Paul Riquet, links it to the Mediterranean, and it’s one of the wonders of its time. A tidal wave, the mascaret, comes up it as the bore does up the Severn.',
    km: 529, rises: 'Pyrenees, Catalonia', ends: 'Atlantic Ocean, by the Gironde estuary', through: 'Spain and France', places: 'Toulouse, Bordeaux',
    know: ['With canals it makes a route for boats from the Atlantic to the Mediterranean.'],
  },
  guadalquivir: {
    text: 'The Guadalquivir is the great river of southern Spain. Ships can still sail up it as far as Seville, which grew rich on trade with the Americas.',
    stories: [
      ['Silver from the Indies', 'From 1503 every ship to and from Spain’s empire had to go by Seville, 50 miles up the river. In a good year half a million kilograms of silver was carried from the Tower of Gold to the mint. In 1519 five ships with 240 men or so left under Ferdinand Magellan. Three years later one came back up the river, with 18 of them, thin as ghosts. They were the first to go round the world.'],
      ['Caliphs of Córdoba', 'In the 900s Córdoba, on the river, was the biggest city in Europe, with street lights, 300 baths and a library of 400,000 books, when hardly a king in the north could read. Its great mosque has 850 pillars. The Christians took it in 1236 and later put a cathedral in the middle. “You have destroyed something unique to build something ordinary,” the emperor Charles V told them.'],
    ],
    fits: 'The Guadalquivir is the only big river in Spain that ships use. It ends in the marshes of Doñana, one of the last homes of the Iberian lynx. The Romans sent so much olive oil down it to Rome that the broken jars made a hill there. As the river filled up with sand the trade moved to Cádiz in 1717. The Tagus and the Ebro are longer. Seville’s oranges, still sold for marmalade, grow in the streets.',
    km: 657, rises: 'Cazorla mountains, Andalusia', ends: 'Atlantic Ocean, at the Gulf of Cádiz', through: 'Spain', places: 'Córdoba, Seville',
    know: ['Its name is from the Arabic al-wadi al-kabir, the great river.'],
  },
  meuse: {
    text: 'The Meuse flows north through the Ardennes and Belgium’s old steel towns, and joins the many mouths of the Rhine.',
    stories: [
      ['Verdun', 'In February 1916 the German army attacked the French forts round Verdun, on the Meuse, to “bleed France white”. It went on for ten months, and about 300,000 men were killed on a patch of ground smaller than Paris. “They shall not pass,” said the French. Nine villages were never built again. The bones of 130,000 soldiers whom nobody could name are in a tower on the hill.'],
      ['Two breakthroughs', 'In May 1940 Hitler’s tanks came through the woods of the Ardennes, where the French thought that no tank could, and crossed the Meuse at Sedan. France fell in six weeks. In December 1944 he tried it again, in the snow, in the Battle of the Bulge. The point of the attack got to within four miles of the river, near Dinant, and ran out of petrol.'],
    ],
    fits: 'The Meuse goes from France through Belgium to the Netherlands, where it mixes with the Rhine. Joan of Arc was born beside it, and so was Adolphe Sax, of the saxophone, at Dinant. Liège and Namur are on it. Because it comes down between France and Germany’s roads to the west armies have fought over it for centuries. In 1992 the treaty that made the European Union was signed at Maastricht.',
    km: 925, rises: 'Langres plateau, north-east France', ends: 'North Sea, by the Rhine delta', through: 'France, Belgium and the Netherlands', places: 'Verdun, Namur, Liège, Maastricht',
    know: ['In Dutch it’s the Maas, and Maastricht means the crossing of the Maas.'],
  },
  moselle: {
    text: 'The Moselle winds through some of the steepest vineyards in the world to join the Rhine at Koblenz.',
    stories: [
      ['Wine and slate', 'The Romans planted vines on the banks of the Moselle in the 100s AD, and a Roman poet, Ausonius, wrote a long poem about its fish and its vineyards. At Bremm the slope is as steep as a roof, 65 degrees, and people pick the grapes on ropes. The dark slate holds the day’s warmth. In cold years some are left until they freeze, and make a sweet wine called Eiswein.'],
    ],
    fits: 'The Moselle rises in the Vosges of France, runs past Metz, is the border of Luxembourg and then twists through Germany to the Rhine. Trier, on it, was one of the four capitals of the late Roman Empire, and Constantine’s throne room still stands there. Karl Marx was born near by in 1818, the son of a man who owned vineyards. The river’s name means little Meuse. It was at Schengen that Europe’s borders were done away with.',
    km: 546, rises: 'Vosges mountains, France', ends: 'Rhine, at Koblenz', through: 'France, Luxembourg and Germany', places: 'Metz, Trier, Koblenz',
    know: ['The Schengen Agreement was signed in 1985 on a boat on it, where France, Germany and Luxembourg meet.'],
  },
  vltava: {
    text: 'The Vltava is the longest river in Czechia, flowing north through Prague and under the Charles Bridge.',
    stories: [
      ['Saint John of the bridge', 'In 1393 the priest John of Nepomuk was thrown off the Charles Bridge in Prague by King Wenceslas IV. It was said that he wouldn’t tell the king what the queen had confessed to him. Five stars came out over the water. People touch his statue on the bridge for luck. In 1648 students held the same bridge against the whole Swedish army.'],
      ['Smetana', 'Bedřich Smetana went deaf in 1874, just as he was writing about the river. It starts as two flutes, for two little springs, and swells through a hunt and a village wedding to the castle of the old kings. He never heard it played. Every year on 12 May, the day that he died, it opens the festival in Prague, and everybody stands up.'],
    ],
    fits: 'The Vltava is Czechia’s own river, and rises and ends inside it. It loops round Český Krumlov, a castle town out of a story book, and has a chain of dams above the capital. In 2002 it flooded the Prague metro. At Mělník it runs into the Elbe, which is shorter there and carries less, and loses its name. The Germans call it the Moldau. The Danube isn’t far off, but it goes to a different sea.',
    km: 430, rises: 'Bohemian Forest', ends: 'Elbe, at Mělník', through: 'Czechia', places: 'Český Krumlov, Prague',
    know: ['Smetana’s best known piece of music follows it from its springs to the capital.'],
    remember: 'In German it’s the Moldau, which is what Smetana’s piece is often called.',
  },
  tisza: {
    text: 'The Tisza is the second river of Hungary, crossing the Great Plain from north to south.',
    stories: [
      ['Attila’s coffin', 'Attila the Hun, whom the Romans called the scourge of God, had his camp by the Tisza. In 453 he married a girl called Ildico, drank all night and was found dead in the morning, drowned in the blood from his own nose. He’s said to have been buried in three coffins, of gold, silver and iron, under the river bed, and everyone who dug it was killed. Nobody has found it.'],
      ['Straightening the river', 'The Tisza used to wander over the plain and flood for months. From 1846 Count István Széchenyi had more than 100 bends cut off, and it’s now a third shorter. People called it “the second conquest of the homeland”. In 1879 it came back and wrecked the city of Szeged, all but about 300 houses. In January 2000 cyanide from a gold mine in Romania killed over 1,000 tonnes of its fish.'],
    ],
    fits: 'The Tisza rises in Ukraine, runs through Hungary and joins the Danube in Serbia. It’s the longest of the Danube’s branches. Before 1920 it was completely inside Hungary. It passes Tokaj, whose sweet wine Louis XIV called the wine of kings and the king of wines. The mayflies that rise from it each June spend three years in the mud for one afternoon in the air.',
    km: 966, rises: 'Carpathian Mountains, Ukraine', ends: 'Danube, in Serbia', through: 'Ukraine, Romania, Slovakia, Hungary and Serbia', places: 'Szolnok, Szeged',
    know: ['Every June it blooms: millions of long-tailed mayflies hatch, mate and die over the water in a few hours.'],
  },
  yangtze: {
    text: 'The Yangtze is the longest river in Asia and the third longest in the world. Its valley is home to about a third of China’s people.',
    stories: [
      ['The Three Gorges', 'For 120 miles the river squeezes between cliffs, and gangs of men used to haul boats up through the rapids by rope, 300 at a time. Leaders had dreamed of a dam there since 1919. It was finished in 2006, and made a lake 400 miles long. About 1.3 million people had to move. Holding that much water high up has slowed the turning of the Earth by a tiny bit.'],
      ['Mao’s swim', 'In July 1966 Mao Zedong, who was 72, got into the river at Wuhan. The newspapers said that he’d swum nine miles in just over an hour, which would have beaten every record in the world. He was showing that he was fit to fight, and a few weeks later he let loose the Cultural Revolution. The river’s own dolphin, the baiji, has not been seen for sure since 2002.'],
    ],
    fits: 'The Yangtze starts in Tibet and comes out by Shanghai, and is the line between the wheat of north China and the rice of the south. Chongqing, Wuhan and Nanjing are on it. A canal more than 1,000 miles long has joined it to the Yellow River since the 600s. Only the Nile and the Amazon are longer. In the 1800s British gunboats patrolled it as if it were theirs.',
    km: 6374, rises: 'Tibetan Plateau, Qinghai', ends: 'East China Sea, at Shanghai', through: 'China', places: 'Chongqing, Wuhan, Nanjing, Shanghai',
    know: ['The Three Gorges Dam across it is the world’s largest power station.'],
  },
  yellow: {
    text: 'The Yellow River is China’s second longest, and the cradle of its civilisation. It gets its colour from the fine yellow soil, called loess, that it washes down.',
    stories: [
      ['Yu the Great', 'In the story, a flood covered China for years. A man called Gun tried to stop it with dams, failed, and was put to death. His son Yu dug channels to let it go to the sea instead. He worked for 13 years and went past his own front door three times without going in. He was made king, in about 2000 BC. Mud from a huge real flood of about that date was found in 2016.'],
      ['The dyke at Huayuankou', 'In June 1938 the Japanese army was coming fast. Chiang Kai-shek, China’s leader, had the banks of the river broken to stop it. No one was warned. It held the Japanese up for some months, and between 400,000 and 900,000 Chinese people drowned or starved. In 1931 floods on this river and others had killed perhaps two million or more, in one of the worst disasters there’s ever been.'],
    ],
    fits: 'The Yellow River makes a big square bend round the Ordos desert, and the first Chinese kingdoms grew up beside it. It carries so much mud that its bed is above the land in places, held in by banks. Its mouth has jumped hundreds of miles from one side of Shandong to the other. The Yangtze, to the south, is longer and carries about 20 times as much water. In the 1990s so much was taken out that it didn’t always reach the sea.',
    km: 5464, rises: 'Tibetan Plateau, Qinghai', ends: 'Bohai Sea', through: 'China', places: 'Lanzhou, Zhengzhou, Jinan',
    know: ['It’s also called China’s Sorrow, because its floods have killed millions.'],
  },
  mekong: {
    text: 'The Mekong is the great river of South-east Asia, passing through or along six countries to a delta in southern Vietnam.',
    stories: [
      ['The French expedition', 'In 1866 six Frenchmen set off up the Mekong to find a back door to China. The waterfalls at Khone stopped them at once, as no boat can get up those. They went on by foot, with leeches and fever, for two years and thousands of miles. The leader, Doudart de Lagrée, died. They found that it was useless for trade, but on the way they’d seen Angkor and told the world.'],
      ['Fireballs', 'On a full moon night in October thousands of people sit on the bank in Thailand to watch red balls of light come up out of the water and vanish. They say that a serpent called the Naga is breathing. Some say that it’s gas from the mud, and others that it’s soldiers on the other side, in Laos, firing tracer bullets. A television crew who suggested that were nearly lynched.'],
    ],
    fits: 'The Mekong rises in Tibet, like the Yangtze and the Salween, which run beside it for a while. Then it goes through China, Myanmar, Laos, Thailand and Cambodia to Vietnam. More fish are caught in it than in any other river, and about 60 million people live off it. China has built a dozen dams across the top of it and Laos some more. In the wet season it pushes up into the great lake of Tonlé Sap.',
    km: 4350, rises: 'Tibetan Plateau, Qinghai', ends: 'South China Sea', through: 'China, Myanmar, Laos, Thailand, Cambodia and Vietnam', places: 'Luang Prabang, Vientiane, Phnom Penh',
    know: ['Giant catfish in it can weigh as much as a grizzly bear.', 'The Golden Triangle is where it meets the borders of Thailand, Laos and Myanmar.'],
  },
  ganges: {
    text: 'The Ganges is the most sacred river to Hindus, who worship it as the goddess Ganga. Hundreds of millions of people live in its basin.',
    stories: [
      ['How she came down', 'Hindus say that Ganga was a goddess in heaven. King Bhagiratha needed her to wash the ashes of his 60,000 ancestors, so that they could rest. If she’d fallen straight down she would have broken the world, so the god Shiva caught her in his hair and let her out gently. To die beside her at Varanasi is to be free. Fires for the dead burn on the steps there day and night, and have for centuries.'],
      ['Holy and dirty', 'Over 600 million people or so live round it, and most of their sewage goes into it, with the waste of the leather works at Kanpur. Millions bathe in it all the same. In 1896 a British chemist, Ernest Hankin, noticed that something in the water killed cholera. It was tiny viruses that eat bacteria. In 2018 G. D. Agrawal, a professor of 86 who’d fasted for 111 days to have it cleaned, died.'],
    ],
    fits: 'The Ganges begins in an ice cave in the Himalayas and crosses the flat, crowded north of India to Bangladesh, where it joins the Brahmaputra. The great empires of Ashoka and the Mughals were based on its plain, and so was British power, at Calcutta, near one of its mouths. The Yamuna is its biggest branch in India. The Indus, which gave the country its name, flows the other way.',
    km: 2525, rises: 'Himalayas, Uttarakhand', ends: 'Bay of Bengal', through: 'India and Bangladesh', places: 'Haridwar, Kanpur, Prayagraj, Varanasi, Patna',
    know: ['Its delta with the Brahmaputra is the largest in the world, and home to the Bengal tigers of the Sundarbans.'],
  },
  brahmaputra: {
    text: 'The Brahmaputra flows east across Tibet, turns sharply through one of the world’s deepest gorges, and comes back west through Assam.',
    stories: [
      ['The spy with the beads', 'Nobody in the 1870s knew if the Tsangpo of Tibet was the same river as the Brahmaputra. The British, who weren’t allowed in, sent Kinthup, a tailor who couldn’t read, dressed as a pilgrim. His companion sold him as a slave. He got away, and in the end threw 500 marked logs into the river, as he’d promised. It was four years late, and nobody was watching. But he was right.'],
    ],
    fits: 'The Brahmaputra is a son in Hindu stories, and nearly all other Indian rivers are daughters. It begins near holy Mount Kailash in Tibet, as the Indus does, and goes round the eastern end of the Himalayas while the Indus goes round the west. In the wet season it can be six miles wide. It meets the Ganges in Bangladesh. China has begun to build the biggest power station in the world at its great bend, and India is worried.',
    km: 3080, rises: 'Himalayas, Tibet', ends: 'Ganges, in Bangladesh', through: 'China, India and Bangladesh', places: 'Dibrugarh, Guwahati',
    remember: 'Its name means the son of Brahma, the Hindu god.',
  },
  indus: {
    text: 'The Indus is Pakistan’s lifeline: most of the country’s farmland is watered by it. One of the world’s first civilisations grew up along it, about 4,500 years ago.',
    stories: [
      ['The cities without kings', 'Harappa and Mohenjo-daro had straight streets, brick houses with bathrooms and drains, and weights that were the same everywhere, 4,500 years ago. There were perhaps five million people, more than in Egypt. There aren’t any palaces, and hardly any weapons. Nobody can read their writing. When the British were building a railway in the 1850s they used the bricks of Harappa for the track.'],
      ['Alexander turns back', 'In 326 BC Alexander the Great crossed the Indus and beat King Porus and his elephants. Then his men, who’d been marching for eight years, heard of bigger armies further on and wouldn’t go another step. He sulked in his tent for three days. They sailed down the river instead, and he led them home through a desert where most of them died. The snake-worshipping towns on the way were wiped out.'],
    ],
    fits: 'The Indus comes from Tibet, runs between the Himalayas and the Karakoram, and turns south through the whole of Pakistan to the Arabian Sea. Five rivers join it, and they give the Punjab its name, which means five waters. India and Pakistan agreed in 1960 to share them, and kept to it through three wars, until India stopped in 2025. Floods in 2022 put a large part of the country under water.',
    km: 3180, rises: 'Tibetan Plateau, near Lake Manasarovar', ends: 'Arabian Sea, near Karachi', through: 'China, India and Pakistan', places: 'Leh, Sukkur, Hyderabad',
    know: ['India is named after it.'],
  },
  irrawaddy: {
    text: 'The Irrawaddy runs down the middle of Myanmar from north to south, and has always been the country’s main road.',
    stories: [
      ['The royal fish', 'In Mandalay, the last capital of the Burmese kings, King Thibaw came to the throne in 1878 when his wife’s mother had about 80 of his relations killed. In November 1885 British steamers came up the river. He gave up after two weeks, and he and his queen were taken to the boat in an ox cart through crowds of weeping people. He spent 30 years as a prisoner in India, and never saw it again.'],
    ],
    fits: 'The Irrawaddy rises near Tibet and goes by Myitkyina, Mandalay and Bagan, with its thousands of temples, to a wide delta where most of the rice grows. In May 2008 a cyclone called Nargis came up it and killed about 138,000 people, and the generals who ran the country kept help out for weeks. In 1944 and 1945 British, Indian and Japanese armies fought back and forth over it. The Salween runs beside it to the east.',
    km: 2210, rises: 'Kachin State, northern Myanmar', ends: 'Andaman Sea', through: 'Myanmar', places: 'Myitkyina, Mandalay, Bagan',
    know: ['The road to Mandalay in Kipling’s poem is this river: the British went up it by steamer.', 'Its dolphins are known to help fishermen by herding fish towards their nets.'],
  },
  salween: {
    text: 'The Salween is one of the longest rivers in the world still flowing without a big dam across its main stream. It runs through deep gorges for most of its length.',
    stories: [
      ['The bridge that failed', 'In 1942 the Japanese had taken Burma and were on their way into China by the one road. On 5 May a Chinese engineer blew up the bridge over the Salween, deep in its gorge, as their first trucks came on to it. There they stopped for two years. In 1944 Chinese soldiers crossed on rafts and climbed the mountains on the other side, in one of the highest battles of the war.'],
    ],
    fits: 'The Salween starts in Tibet and runs down through China beside the Mekong and the Yangtze. For a while the three of them are only a few dozen miles apart, in gorges twice as deep as the Grand Canyon, and that’s a World Heritage site. Then it goes through the hills of the Shan and Karen peoples in Myanmar to the sea at Mawlamyine, which Kipling’s poem calls Moulmein. Protests have stopped 13 dams there so far.',
    km: 3289, rises: 'Tibetan Plateau', ends: 'Andaman Sea, at Mawlamyine', through: 'China, Myanmar and Thailand', places: 'Hpa-an, Mawlamyine',
    know: ['In China it’s the Nu, the angry river.'],
  },
  amur: {
    text: 'For more than 1,000 miles the Amur is the border between Russia and China, where it’s called the Heilongjiang, the black dragon river.',
    stories: [
      ['The island that nearly began a war', 'In March 1969 Chinese and Soviet soldiers shot each other over Zhenbao, an empty island in the Ussuri, the Amur’s branch. Dozens died. Moscow thought about dropping a nuclear bomb, and people in Beijing dug tunnels. The Chinese leaders were so worried that they decided to make friends with America. The border was only finally settled in 2008, and a road bridge opened in 2022.'],
    ],
    fits: 'The Amur is one of the ten longest rivers in the world. Russia’s Cossacks got to it in the 1640s, and the tsar took everything north of it from a weak China in 1858. Khabarovsk is its big city. The kaluga, a sturgeon that can weigh a tonne, lives in it. The Lena and the other great rivers of Siberia go to the Arctic, but this one goes to the Pacific, opposite Sakhalin.',
    km: 2824, rises: 'Where the Shilka and Argun meet', ends: 'Strait of Tartary, opposite Sakhalin', through: 'China and Russia', places: 'Blagoveshchensk, Khabarovsk, Komsomolsk-on-Amur',
    know: ['The Amur leopard and the Amur, or Siberian, tiger are named after it.'],
  },
  pearl: {
    text: 'The Pearl is several rivers that join in southern China. Its delta is one of the largest built-up areas in the world.',
    stories: [
      ['Opium', 'For nearly 100 years foreigners could only trade with China from a row of warehouses on the river at Canton, now Guangzhou. The British wanted tea and had nothing that the Chinese wanted, so they sold them opium from India. In 1839 an honest official, Lin Zexu, had 20,000 chests of it washed out to sea. Britain sent warships up the river and took Hong Kong as its prize.'],
      ['From rice to skyscrapers', 'In 1980 Shenzhen, near the river’s mouth, was a place of fishing and rice, with about 30,000 people in the town. China’s leader, Deng Xiaoping, let foreigners open factories there to try out how it would go. It has some 17 million now, and makes most of the world’s drones and a lot of its phones. In 1999 Macau, the last European colony in Asia, went back to China.'],
    ],
    fits: 'The Pearl is made by the West, North and East Rivers, which come together in the south of China. By the water it carries it’s second in the country only to the Yangtze. Its name’s from the shells on the bed in Guangzhou. The Chinatowns of London, San Francisco and Sydney were nearly all started by people from its delta, and that’s why their food is mostly Cantonese.',
    km: 2272, rises: 'Yunnan, southern China', ends: 'South China Sea', through: 'China', places: 'Guangzhou, Shenzhen, Macau, Hong Kong',
  },
  'red-asia': {
    text: 'The Red River is the main river of northern Vietnam, reddish brown with silt. Hanoi stands on its bank.',
    stories: [
      ['Hanoi’s lake', 'Emperor Le Loi is said to have thrown out the Chinese in 1428 with a magic sword. Later he was in a boat on a lake in Hanoi when a golden turtle put its head up and asked for it back. The lake, left behind by the Red River, is still called the Lake of the Returned Sword. A real giant turtle lived in it until 2016, and people wept when it died.'],
    ],
    fits: 'The Red River comes from Yunnan in China and runs dead straight for much of the way, along a great crack in the Earth, to the Gulf of Tonkin near Hai Phong. Vietnam was only this valley for its first thousand years or so, and spread south to the Mekong much later. In the 1960s and 70s American planes tried again and again to knock down the Long Bien bridge at Hanoi, which was built by the French in 1902.',
    km: 1149, rises: 'Yunnan, southern China', ends: 'Gulf of Tonkin', through: 'China and Vietnam', places: 'Lào Cai, Hanoi',
    know: ['Its delta is where the kingdom that became Vietnam began.'],
    remember: 'Another Red River forms much of the border between Texas and Oklahoma.',
  },
  'chao-phraya': {
    text: 'The Chao Phraya is the main river of Thailand, flowing through the old capital, Ayutthaya, and the present one, Bangkok.',
    stories: [
      ['The Bridge and the king of thieves', 'King Taksin, a general, saved what was left of the country when the Burmese burned Ayutthaya in 1767, and came down the river at dawn to a temple. He called it after the dawn and made his capital there. He seems to have gone mad, and thought that he was a god. In 1782 his friend Chakri had him put in a velvet sack and beaten to death. Chakri moved over the water and started Bangkok.'],
    ],
    fits: 'The Chao Phraya is made at Nakhon Sawan, where the Ping and the Nan meet, from the hills round Chiang Mai. Its flat green plain grows so much rice that Thailand is one of the biggest sellers of it. Bangkok was called the Venice of the East, and most of its canals have been filled in to make roads. In 2011 the river flooded for months. The bridge in the film about the River Kwai is on a different one, further west.',
    km: 372, rises: 'Nakhon Sawan, where the Ping and Nan meet', ends: 'Gulf of Thailand', through: 'Thailand', places: 'Ayutthaya, Bangkok',
    know: ['The Grand Palace and the Temple of Dawn face each other across it.'],
  },
  euphrates: {
    text: 'The Euphrates is the longest river of western Asia. With the Tigris it makes Mesopotamia, the land between the rivers, where the first cities were built.',
    stories: [
      ['Crossing the great river', 'In 53 BC Crassus, the richest man in Rome, crossed the Euphrates to find glory. The Parthians’ archers rode round his army and shot it down at Carrhae. They’re said to have poured melted gold into his mouth. For 700 years after that it was the edge of the Roman world. Emperor Trajan got past it to the Persian Gulf, looked at a ship leaving for India, and wept because he was too old to go.'],
      ['Babylon', 'King Nebuchadnezzar II built walls so wide that a chariot with four horses could turn round on top, it’s said, and a blue gate with bulls and dragons, which is in Berlin now. He burned Jerusalem in 586 BC and brought the Jews there. “By the rivers of Babylon, there we sat down, yea, we wept,” says the Bible. In 539 BC the Persians got in, one story goes, by turning the river aside and walking up its bed.'],
    ],
    fits: 'The Euphrates rises in Türkiye and runs through Syria and Iraq. It’s one of the four rivers of Eden in the Bible. It joins the Tigris near Basra, in marshes where people lived on islands of reeds until Saddam Hussein drained them in the 1990s. Dams in Türkiye have cut its water by a great deal, and it’s one more thing for the three countries to argue about. Wheat was first grown by its upper waters.',
    km: 2800, rises: 'Eastern Türkiye', ends: 'Shatt al-Arab, then the Persian Gulf', through: 'Türkiye, Syria and Iraq', places: 'Raqqa, Ramadi, Fallujah',
    know: ['Babylon stood on its banks.'],
    remember: 'From the west, it’s Euphrates first, then Tigris: E before T.',
  },
  tigris: {
    text: 'The Tigris is the eastern of the two rivers of Mesopotamia. It flows through Baghdad and joins the Euphrates before reaching the Persian Gulf.',
    stories: [
      ['The library in the ruins', 'King Ashurbanipal of Assyria could read, and was proud of it. He sent men all over Mesopotamia to copy every tablet, and had 30,000 at Nineveh. In 612 BC his enemies burned the city, and the fire baked the clay and saved the lot. In 1872 George Smith, a banknote engraver who’d taught himself in lunch hours, found in the British Museum the story of a flood older than Noah’s. He got so excited that he began to undress.'],
      ['The House of Wisdom', 'In 762 the caliph al-Mansur drew a circle in the ashes by the Tigris and built Baghdad on it, a round city that was soon the biggest on Earth. Greek, Indian and Persian books were turned into Arabic there. When the Mongols took it in 1258 they threw so many books in the river, people said, that it ran black with ink, and red with the blood of the scholars.'],
    ],
    fits: 'The Tigris is the quicker and wilder of the two rivers of Mesopotamia, and the Euphrates the longer. It starts in Türkiye not far from where the other does, and runs through Mosul, Samarra and Baghdad. The world’s first cities, wheels and writing were between them. In 401 BC ten thousand Greek soldiers for hire, lost in Persia, marched home up it, and Xenophon, one of them, wrote it down.',
    km: 1900, rises: 'Taurus Mountains, Türkiye', ends: 'Shatt al-Arab, then the Persian Gulf', through: 'Türkiye, Syria and Iraq', places: 'Diyarbakır, Mosul, Baghdad',
    know: ['Nineveh, once the largest city in the world, was beside it, opposite Mosul.'],
  },
  'syr-darya': {
    text: 'The Syr Darya is one of the two rivers of the Aral Sea. So much of it was taken for cotton fields that the sea all but dried up.',
    stories: [
      ['The city that chose to fight', 'In 1218 Genghis Khan sent a caravan of 450 merchants to Otrar, on the Syr Darya. The governor said that they were spies and killed them. Genghis sent an ambassador, and the shah killed him as well. So the Mongols came. It’s said that they poured melted silver in the governor’s eyes. Then they went on to destroy Samarkand, Bukhara and the shah’s whole empire, and didn’t stop until they got to Europe.'],
    ],
    fits: 'The Syr Darya, which the Greeks called the Jaxartes, comes from the Tian Shan and waters the Fergana valley, where China first got its great horses. Then it goes along the edge of the desert, through Kazakhstan, past the rocket base of Baikonur. Settled Persia was on one side of it and the nomads on the other. A dam now keeps its water in the northern end of the Aral Sea, and fish are back. The Amu Darya is its twin to the south.',
    km: 2256, rises: 'Fergana Valley, Uzbekistan', ends: 'North Aral Sea', through: 'Kyrgyzstan, Uzbekistan, Tajikistan and Kazakhstan', places: 'Khujand, Kyzylorda',
    know: ['Alexander the Great reached it, and founded a city there called Alexandria the Furthest.'],
  },
  'amu-darya': {
    text: 'The Amu Darya forms much of Afghanistan’s northern border. Since the 1960s most of its water has gone to grow cotton, and it no longer reaches the Aral Sea.',
    stories: [
      ['Sohrab and Rustum', 'In Persia’s great poem, the Book of Kings, the hero Rustum fights a young champion by the Oxus, day after day, and stabs him. As he dies the boy says that his father, Rustum, will avenge him. The Victorian poet Matthew Arnold told it in English. In 1877 a hoard of Persian gold was found by the river. Merchants were robbed of it on the way to India, a British officer got some of it back, and it’s in the British Museum.'],
    ],
    fits: 'The Amu Darya comes down from the Pamirs and goes north-west, between Afghanistan and the old Soviet republics, to the desert. Everything beyond it was called Transoxiana, with Bukhara and Samarkand in it. A canal of 850 miles, dug in the 1950s to take its water across Turkmenistan, leaks so much that it’s made lakes in the sand. Now the Taliban are digging another one. The Syr Darya is its partner in the north.',
    km: 2400, rises: 'Pamir Mountains', ends: 'Aral Sea, though it now dries up first', through: 'Tajikistan, Afghanistan, Turkmenistan and Uzbekistan', places: 'Termez, Urgench, Nukus',
    know: ['The last Soviet troops left Afghanistan over a bridge across it in 1989.'],
  },
  irtysh: {
    text: 'The Irtysh is the main river to join the Ob, and longer than the Ob itself. It crosses northern Kazakhstan and western Siberia.',
    stories: [
      ['The end of Yermak', 'Yermak, the Cossack who began to conquer Siberia for the tsar, was caught in his sleep by Kuchum Khan’s men on an island in the Irtysh, in August 1585. He jumped for a boat and missed. He was wearing two coats of chain mail, a present from Ivan the Terrible, and they pulled him under. Later the writer Dostoevsky spent four years in chains in a prison at Omsk, on its bank, for reading a banned letter aloud.'],
    ],
    fits: 'The Irtysh begins in the Altai mountains in China, goes through Lake Zaysan and Kazakhstan, and joins the Ob in the north. Tobolsk, on a cliff above it, was the first capital of Siberia, and the last tsar and his family were held there in 1917 and 1918. China now takes some of the water for its dry west. The Soviets once wanted to turn it round with nuclear bombs, to water the cotton far to the south.',
    km: 4248, rises: 'Altai Mountains, China', ends: 'Ob, at Khanty-Mansiysk', through: 'China, Kazakhstan and Russia', places: 'Pavlodar, Omsk, Tobolsk',
    know: ['The two together make one of the longest river systems in the world.'],
  },
  ural: {
    text: 'The Ural is usually taken as part of the border between Europe and Asia, so in some cities one bank is in each.',
    stories: [
      ['Pugachev', 'In 1773 a Cossack called Yemelyan Pugachev, on the river Yaik, said that he was Tsar Peter III, who’d been dead for 11 years. He promised people land and freedom, and beards. Hundreds of thousands of serfs rose and hanged their masters. It took Catherine the Great two years to beat him. She had him carried to Moscow in an iron cage, and then took even the name off the river. Pushkin wrote The Captain’s Daughter about it.'],
    ],
    fits: 'The Ural is Europe’s third longest river, if you count it as being in Europe, after the Volga and the Danube. It rises in the Ural Mountains, runs by the steel city of Magnitogorsk and by Orenburg, and through Kazakhstan to the Caspian. It has no big dams in its lower half, so sturgeon can still swim up it to breed. In 1919 a famous Red Army leader, Vasily Chapayev, was drowned in it, or so the film says.',
    km: 2428, rises: 'Ural Mountains', ends: 'Caspian Sea', through: 'Russia and Kazakhstan', places: 'Magnitogorsk, Orenburg, Oral, Atyrau',
  },
  godavari: {
    text: 'The Godavari is the second longest river in India, after the Ganges. It rises near the west coast and crosses the whole country to the east.',
    stories: [
      ['Rama’s hut', 'In the Ramayana, one of the two great Indian stories, Prince Rama was sent away from his kingdom and lived in a hut near the Godavari with his wife, Sita, and his brother. A golden deer ran by, and Sita wanted it. It was a trick. While Rama was hunting it Ravana, the demon king of Lanka, carried her off. The place is said to be Nashik, and every 12 years tens of millions of people come to bathe there.'],
    ],
    fits: 'The Godavari rises only 50 miles from the Arabian Sea and goes 900 miles the other way, to the Bay of Bengal. Arthur Cotton, a British engineer, built a great low dam near its mouth in the 1840s that turned a place of famine into rice fields, and farmers there still put flowers on his statue. The caves at Ajanta, with Buddhist paintings 2,000 years old, are in its basin. The Krishna is the next river to the south.',
    km: 1465, rises: 'Western Ghats, near Nashik', ends: 'Bay of Bengal', through: 'India', places: 'Nashik, Nanded, Rajahmundry',
    know: ['It’s sometimes called the Ganges of the south.'],
  },
  krishna: {
    text: 'The Krishna rises, like the Godavari just to the north, near the Arabian Sea but flows east to the Bay of Bengal.',
    stories: [
      ['Diamonds', 'Until the 1720s nearly all the diamonds in the world came from the bed and the banks of the Krishna. The Koh-i-Noor, which is in the British crown jewels, was one. A French merchant, Jean-Baptiste Tavernier, went to the mines at Kollur in the 1600s and said that 60,000 people worked there. He bought a big blue one and sold it to Louis XIV. It’s now the Hope Diamond, in Washington, and is said to be cursed.'],
    ],
    fits: 'The Krishna comes from the hills near Mahabaleshwar and crosses the south of India. Two empires faced each other over it, the Hindu one of Vijayanagara, whose ruins are at Hampi on its branch the Tungabhadra, and the Muslim sultans to the north, who destroyed it in 1565. So much is now taken for farms and for the city of Hyderabad that in dry years it hardly reaches the Bay of Bengal. The Godavari is just to the north.',
    km: 1400, rises: 'Western Ghats, near Mahabaleshwar', ends: 'Bay of Bengal', through: 'India', places: 'Sangli, Vijayawada',
    know: ['It shares its name with one of the best loved Hindu gods.'],
  },
  tarim: {
    text: 'The Tarim is the longest river in China that never reaches the sea. It runs round the edge of the Taklamakan Desert and ends in salt lakes that come and go.',
    stories: [
      ['The city in the sand', 'In March 1900 a Swedish explorer, Sven Hedin, was short of water in the Taklamakan. One of his men went back for a lost spade, and in a storm found carved beams sticking out of the sand. It was Loulan, a town on the Silk Road, which people had left in about AD 330 when the river moved. Hedin had nearly died there five years earlier, and carried water back to a friend in his boots.'],
    ],
    fits: 'The Tarim is fed by snow from the Tian Shan, the Karakoram and the Kunlun, and goes east round the edge of a desert as big as Germany, whose name’s said to mean “go in and you won’t come out”. The Silk Road went round it from one oasis to the next, at the edge of China’s far west. The people round it are mostly Uyghurs, about a million of whom have been locked in camps since 2017. The Indus rises on the other side of the mountains.',
    km: 1321, rises: 'Where the Yarkand, Aksu and Hotan meet', ends: 'Dries up in the desert', through: 'China', places: 'Near Aksu',
  },
  jordan: {
    text: 'The Jordan is a small river with a huge place in history. It runs through the Sea of Galilee to the Dead Sea, the lowest place on dry land.',
    stories: [
      ['Crossing over', 'Joshua, who took over from Moses, had to get the people of Israel over the Jordan in flood. The Bible says that the priests walked in with the Ark and the water stopped. In the songs of American slaves the river was the edge of freedom, or of heaven. In about AD 28 John the Baptist, who lived on locusts and honey, stood in it and baptised his cousin Jesus.'],
    ],
    fits: 'The Jordan rises under Mount Hermon and drops all the way to the Dead Sea, more than 430 metres below the ocean. For most of the way it’s the border between the country named after it and Israel or the West Bank. So much of it is pumped out that some of what’s left is hardly more than a ditch, and the Dead Sea falls by about a metre a year. “Deep and wide,” says the song, and it’s neither.',
    km: 251, rises: 'Slopes of Mount Hermon', ends: 'Dead Sea', through: 'Israel, Jordan, Syria and the West Bank', places: 'The Sea of Galilee, near Jericho',
  },
  yamuna: {
    text: 'The Yamuna flows through Delhi and past the Taj Mahal at Agra before joining the Ganges.',
    stories: [
      ['The Taj Mahal', 'In 1631 Mumtaz Mahal died having her 14th child, and her husband, Shah Jahan, the Mughal emperor, is said to have gone white in a few weeks. He built her a tomb of white marble by the Yamuna at Agra, with 20,000 workers and 1,000 elephants. In 1658 their son Aurangzeb locked him up in the fort up the river. He looked at it from his window for eight years, and then was laid beside her.'],
    ],
    fits: 'The Yamuna comes from the Himalayas and runs beside the Ganges for more than 800 miles, until the two join at Prayagraj. Hindus say that a third river, the Saraswati, which nobody can see, meets them there. Krishna played his flute on its banks as a boy. All the seven or more old cities of Delhi were built by it. Below the capital it’s little more than a drain now, with white foam on it, and people still go in to pray.',
    km: 1376, rises: 'Yamunotri Glacier, in the Himalayas', ends: 'Ganges, at Prayagraj', through: 'India', places: 'Delhi, Mathura, Agra',
    know: ['The Kumbh Mela, the largest gathering of people on Earth, is held where the two meet.'],
  },
  han: {
    text: 'The Han is the river of Seoul, and a mile wide in places there. Its mouth is on the border with North Korea.',
    stories: [
      ['The river and the war', 'Seoul fell to North Korea three days after the war began, on 28 June 1950. The South’s own army blew up the bridge over the Han too soon, while it was full of people running away, and hundreds were killed. The city changed hands four times in nine months. By 1988 it had parks along the water, and held the Olympics. Now there are about 30 bridges, and one has a fountain that shines in colours at night.'],
    ],
    fits: 'The Han is made of two rivers that come together just above Seoul, and one of them rises in the North. It’s the reason that three old kingdoms fought over the place, as whoever held it had the best land and the road to China. The dynasty that ruled Korea from 1392 put its capital there. China has a Han river as well, which joins the Yangtze at Wuhan, and gave the Chinese their name for themselves.',
    km: 508, rises: 'Taebaek Mountains', ends: 'Yellow Sea', through: 'South Korea', places: 'Chungju, Seoul',
    know: ['South Korea’s rapid growth after the war is called the Miracle on the Han River.'],
  },
  kura: {
    text: 'The Kura is the main river of the southern Caucasus. It flows through the Georgian capital, Tbilisi, and across the plains of Azerbaijan.',
    stories: [
      ['Tbilisi', 'King Vakhtang of Georgia was out hunting by the river in the 400s, they say, when his falcon brought down a pheasant. He found them both cooked in a hot spring. So he founded a city and called it Tbilisi, the warm place. The baths are still there, with their brick domes, and Pushkin said that he’d never been in better. In June 2015 a flood on a small branch smashed the zoo, and a hippo was found in the main square.'],
    ],
    fits: 'The Kura comes out of Türkiye, goes by the cave city of Vardzia and through Tbilisi, and crosses Azerbaijan to the Caspian. The Aras, the border with Iran, joins it near the end. People have been making wine beside it for 8,000 years. The Greeks thought that its name came from Cyrus, the great king of Persia. The Caucasus is to the north of it and the high land of Armenia to the south.',
    km: 1515, rises: 'Kars, north-east Türkiye', ends: 'Caspian Sea', through: 'Türkiye, Georgia and Azerbaijan', places: 'Gori, Tbilisi, Mingachevir',
    know: ['Georgians call it the Mtkvari.'],
  },
  nile: {
    text: 'The Nile is usually called the longest river in the world, though some measure the Amazon as longer. Nearly everyone in Egypt lives along it.',
    stories: [
      ['The gift of the river', 'Every June, when the star Sirius came up at dawn, the Nile began to rise. By September the whole valley was under water, and when it went down it left black mud. No other country had such an easy harvest. Priests measured it with stone steps called nilometers, to set the taxes. The Greek writer Herodotus said that Egypt was “the gift of the river”, and it still is.'],
      ['Saving the temples', 'When Egypt built the high dam at Aswan in the 1960s the lake was going to drown the temples of Abu Simbel. So 50 countries paid to save them. Engineers sawed the four giant statues of Ramesses II into blocks of 20 tonnes or more, lifted them 65 metres and put them together again under a hill of concrete. Twice a year the rising sun still comes in and lights up the king’s face, one day late.'],
    ],
    fits: 'The Nile goes north for over 4,000 miles, through 11 countries’ rain and then a desert where nothing joins it. The White Nile comes from the lakes of the middle of Africa, and explorers killed themselves to find where it began. The Blue Nile brings most of the water from Ethiopia. The Amazon carries about 80 times as much. Now that Ethiopia has built its own great dam Egypt, which gets nearly all its water this way, is afraid.',
    km: 7088, rises: 'Lake Victoria and the hills around it', ends: 'Mediterranean Sea', through: 'Uganda, South Sudan, Sudan and Egypt', places: 'Juba, Khartoum, Aswan, Luxor, Cairo',
    know: ['Its summer flood used to water Egypt’s fields, until the Aswan High Dam was finished in 1970.'],
  },
  'blue-nile': {
    text: 'The Blue Nile is the shorter branch of the Nile, but the one that brings most of the water and the rich soil in the summer flood.',
    stories: [
      ['Mr Bruce and the spring', 'In November 1770 James Bruce, a Scot six feet four tall, reached a swampy spring in Ethiopia that he took for the source of the Nile. He drank a toast to King George III from half a coconut shell. When he got home nobody believed what he said about people eating steaks cut from living cows. He died falling downstairs. It wasn’t the source of the whole river, and a Jesuit called Pedro Páez had been there first.'],
      ['The dam', 'Ethiopia had no money from abroad for its great dam, because Egypt objected. So it asked its own people. Civil servants gave a month’s pay, and farmers and shoe-shine boys bought bonds. It took 14 years. When it opened in September 2025 it could make more than twice as much electricity as the country had before, in a place where half the homes had none.'],
    ],
    fits: 'The Blue Nile comes out of Lake Tana, goes over a waterfall called the Smoke of Fire, and cuts a canyon a mile deep through the highlands of Ethiopia. At Khartoum it meets the White Nile, and you can see the two colours side by side. In summer nine tenths of the water in Egypt is from Ethiopia. The mud that fed the pharaohs’ fields was its soil. The first people to go all the way down it were soldiers, in 1968.',
    km: 1450, rises: 'Near Lake Tana, Ethiopia', ends: 'Nile, at Khartoum', through: 'Ethiopia and Sudan', places: 'Bahir Dar, Khartoum',
    know: ['Ethiopia’s Grand Renaissance Dam on it is the largest in Africa.'],
  },
  congo: {
    text: 'The Congo is Africa’s second longest river, and second only to the Amazon in the water it carries. It crosses the equator twice.',
    stories: [
      ['Heart of darkness', 'In 1890 Joseph Conrad, a Polish sailor, went up the Congo as a steamer’s captain and saw what King Leopold’s men were doing for ivory. He saw skeletons tied to posts. He got ill, and never got over it. Nine years later he wrote Heart of Darkness, about a man called Kurtz whose last words are “The horror! The horror!” The film Apocalypse Now moved the story to Vietnam.'],
      ['Stanley', 'Henry Morton Stanley, who’d grown up in a Welsh workhouse, set out from Zanzibar in 1874 with 228 people to see where the great river went. He carried a boat in pieces. They were attacked 32 times. After 999 days he came out at the Atlantic, with half of them, and all his three white companions were dead. He then made a road round the rapids for King Leopold, and people called him Bula Matari, the breaker of rocks.'],
    ],
    fits: 'The Congo makes a big bow in the middle of Africa, through the second largest rainforest on Earth. Because some part of it is always having its wet season it hardly ever rises or falls. Boats can go 1,000 miles on it, but rapids stop them getting to the sea, and that kept outsiders away for 400 years. The Ubangi and the Kasai are its great branches. If the falls at Inga were used they could light up most of the continent.',
    km: 4700, rises: 'Highlands of north-east Zambia', ends: 'Atlantic Ocean', through: 'DR Congo, Republic of the Congo and Angola', places: 'Kisangani, Kinshasa, Brazzaville',
    know: ['It’s the deepest river in the world, more than 200 metres in places.', 'Kinshasa and Brazzaville, two capitals, face each other across it.'],
  },
  ubangi: {
    text: 'The Ubangi is the largest river to join the Congo from the north, and the border between DR Congo and its northern neighbours.',
    stories: [
      ['Ebola', 'In August 1976 Mabalo Lokela, a teacher in the village of Yambuku, in the forest south of the Ubangi, came home from a trip with a fever. The nuns at the hospital used the same few needles for everyone. Hundreds died. A flask of blood was sent to Belgium in a hand bag, and Peter Piot and others saw a virus like a worm. They didn’t want to give the village a bad name, so they called it after a small river nearby, the Ebola.'],
    ],
    fits: 'The Ubangi is the Congo’s biggest branch from the north, and Bangui, the capital of the Central African Republic, is on its bank at the last rapids. A canal from it has been talked about for 40 years or more, to fill up Lake Chad again. Boats bring everything to the city, and in the dry season sandbanks shut it. People here make their living by fishing, and by swapping what they catch with the forest people for game.',
    km: 1120, rises: 'Where the Uele and Mbomou meet', ends: 'Congo', through: 'DR Congo, Central African Republic and Republic of the Congo', places: 'Bangui',
  },
  kasai: {
    text: 'The Kasai is the main river to join the Congo from the south. Part of it is the border between Angola and DR Congo.',
    stories: [
      ['The country in the river’s bend', 'By 1700 the Kuba people had a kingdom between the Kasai and the Sankuru with a parliament, trial by jury and wonderful art. A black American missionary, William Sheppard, was the first outsider to reach the capital, in 1892, by buying eggs from village to village until he’d learned the way. Later he counted 81 cut-off hands drying over a fire, told the world about King Leopold’s rubber, and was taken to court for it.'],
    ],
    fits: 'The Kasai comes from the high ground of Angola, not far from where the Zambezi begins, and carries a fifth of the Congo’s water. Diamonds are dug along it by hand by hundreds of thousands of people, and both sides in Angola’s war paid for guns with them. In 1960 the province broke away for a time as a kingdom of its own. Ferries on it are packed, and often sink. The Ubangi does the same job on the north side.',
    km: 2272, rises: 'Central Angola', ends: 'Congo, at Kwamouth', through: 'Angola and DR Congo', places: 'Ilebo',
    know: ['Its valley is known for diamonds.'],
  },
  niger: {
    text: 'The Niger is West Africa’s main river. It starts close to the Atlantic but turns its back on it, making a huge bend through the edge of the Sahara.',
    stories: [
      ['Mungo Park', 'In 1796 Mungo Park, a young Scottish doctor, saw the Niger “glittering in the morning sun, as broad as the Thames at Westminster, and flowing slowly to the eastward”. He’d been robbed even of his clothes, and a woman had taken him in and sung a song about the poor white man. He came back in 1805 with 40 or so men to follow it to the end. Nearly all died, and he was drowned at Bussa under a shower of arrows.'],
      ['The Landers', 'In 1830 Richard Lander, a Cornish servant, and his brother John got in canoes at Bussa and let the river take them. They were kidnapped, sold and at last came out in what everyone had thought was a lot of small rivers. It was the mouth of the Niger. Then traders came for palm oil, to make soap, and in the 1950s they found the other sort of oil. Its creeks are now among the most polluted places in the world.'],
    ],
    fits: 'The Niger is Africa’s third longest river. It rises 150 miles from the Atlantic, in Guinea, and goes 2,600 miles to get to it. At its northern bend, in a desert, are Timbuktu and Gao, the capitals of rich old empires, and above them is a huge inland delta where people fish and keep cattle by turns. Bamako and Niamey are on it. The Benue joins it in Nigeria. Its name may just mean river of rivers.',
    km: 4180, rises: 'Guinea Highlands, 150 miles from the sea', ends: 'Atlantic Ocean, at the Gulf of Guinea', through: 'Guinea, Mali, Niger, Benin and Nigeria', places: 'Bamako, Timbuktu, Niamey, Onitsha',
    know: ['It puzzled European mapmakers for centuries: nobody could work out where it ended.', 'Two countries are named after it: Niger and Nigeria.'],
  },
  benue: {
    text: 'The Benue is the biggest river to join the Niger. The two meet in the middle of Nigeria and make the shape of a Y.',
    stories: [
      ['Up the river with a trumpet', 'In 1854 William Baikie, a doctor from Orkney, went 250 miles up the Benue in a steamer called the Pleiad. He made all his men take quinine every day, and not one died. Up to then half or more of any Europeans who went up an African river could expect to. It opened the middle of the continent, for good and ill. The Igbo word for a white person, “bekee”, may come from his name.'],
    ],
    fits: 'The Benue comes from Cameroon and is Nigeria’s second river. It meets the Niger at Lokoja, where the British put their first capital, and where in 1897 a journalist, Flora Shaw, thought up the name Nigeria. The wide middle part of the country is called the Middle Belt, between the Muslim north and the Christian south. Yams grow well there. Farmers and herders are fighting over the land, and in the wet season it often floods.',
    km: 1440, rises: 'Adamawa Plateau, Cameroon', ends: 'Niger, at Lokoja', through: 'Cameroon and Nigeria', places: 'Garoua, Yola, Makurdi',
    know: ['That Y is on Nigeria’s coat of arms.'],
  },
  zambezi: {
    text: 'The Zambezi is the largest African river to reach the Indian Ocean. Halfway along it drops over Victoria Falls.',
    stories: [
      ['The smoke that thunders', 'On 16 November 1855 Dr David Livingstone crept to the edge of an island and looked over. The whole river, a mile wide, fell into a crack and vanished. “Scenes so lovely must have been gazed upon by angels in their flight,” he wrote. He carved his name on a tree, for the only time in Africa, he said. He hoped that the river would be a highway for trade, and then found that rapids blocked it lower down.'],
      ['Nyaminyami', 'The Tonga people say that a god with a fish’s head and a snake’s body lives in the Zambezi, and was cut off from his wife by the Kariba Dam. While it was being built, in 1957 and 1958, there were two floods bigger than anyone had seen, and they broke the walls. Over 80 workers died. Later 6,000 animals were saved from the rising lake by a team in small boats. The god is still waiting, they say.'],
    ],
    fits: 'The Zambezi rises in the north-west of Zambia, near the springs of the Congo’s rivers, and goes through or by six countries to the Indian Ocean in Mozambique. The king of the Lozi people moves house each year when it floods, in a black and white barge with an elephant on top. It’s the fourth longest in Africa, after the Nile, the Congo and the Niger. The Limpopo is the next big one to the south.',
    km: 2574, rises: 'North-west Zambia', ends: 'Indian Ocean', through: 'Zambia, Angola, Namibia, Botswana, Zimbabwe and Mozambique', places: 'Livingstone, Tete',
    know: ['The Kariba Dam on it holds back the world’s largest man-made lake by volume.'],
  },
  orange: {
    text: 'The Orange is the longest river in South Africa. It rises near the Indian Ocean side and flows all the way west to the Atlantic, ending as the border with Namibia.',
    stories: [
      ['The Star of South Africa', 'In 1867 Schalk van Niekerk, a farmer, saw some children by the Orange River playing with a shiny stone. He offered to buy it, and their mother laughed and gave it to him. Two years later he gave a shepherd 500 sheep, ten oxen and a horse for a bigger one. That was the Star of South Africa. “This is the rock on which the future of South Africa will be built,” an official said, and it was.'],
    ],
    fits: 'The Orange comes down from the wet mountains of Lesotho and crosses drier and drier land to the Atlantic, over the Augrabies Falls. It’s carried diamonds down to the beaches of Namibia for millions of years. The Boers who trekked over it in the 1830s to get away from the British started the Orange Free State. The Vaal is its main branch. Tunnels now take water out at the top to keep Johannesburg going.',
    km: 2432, rises: 'Drakensberg, Lesotho', ends: 'Atlantic Ocean, at Alexander Bay', through: 'Lesotho, South Africa and Namibia', places: 'Upington',
    know: ['It isn’t named after its colour but after the Dutch royal family, the House of Orange.', 'South Africa’s first diamond was found near its banks in 1867.'],
  },
  okavango: {
    text: 'The Okavango is a river that never reaches the sea. It spreads out in the Kalahari Desert and makes one of the world’s largest inland deltas, full of wildlife.',
    stories: [
      ['The river that loses itself', 'The rain that falls in Angola in January takes until June or July to get to the delta in Botswana, just when everything round it is burned up. Lions there have learned to swim, elephants come by the thousand, and antelopes run through the shallows. A geologist would say that a crack in the Earth stops the river. The San people say that it’s the place where the world was made.'],
    ],
    fits: 'The Okavango begins in the wet hills of Angola, crosses a thin strip of Namibia and spreads out over sand as big as Northern Ireland. About 96 parts in 100 of the water go off into the air. Once it filled a great lake, whose bed is now the white salt pans of Makgadikgadi. It was the 1,000th place to be put on the World Heritage list, in 2014. Now there’s worry over people drilling for oil further up.',
    km: 1700, rises: 'Central Angola', ends: 'Okavango Delta, in the Kalahari', through: 'Angola, Namibia and Botswana', places: 'Menongue, Rundu, Maun',
    know: ['The delta floods in the dry season, because the water takes months to arrive from Angola.'],
  },
  limpopo: {
    text: 'The Limpopo runs in a great arc along the north of South Africa, making the border with Botswana and Zimbabwe.',
    stories: [
      ['Mapungubwe', 'On a flat-topped hill where the Limpopo and the Shashe meet there was a rich town in about 1220, with a king on top and his people below. It sold gold and ivory for beads from India and dishes from China. In 1932 a farmer’s son climbed up by a hidden crack and found graves with a small rhinoceros made of gold. The white government kept quiet about it, because it said that no Africans could have done such a thing.'],
    ],
    fits: 'The Limpopo bends round the top of South Africa, with Botswana and Zimbabwe on the other side, and goes through Mozambique to the Indian Ocean. Vasco da Gama saw its mouth in 1498. People coming to look for work from Zimbabwe wade over it among the crocodiles. In 2000 its floods covered so much of Mozambique that people lived in trees. The Zambezi is the next great river to the north, and the Orange to the south-west.',
    km: 1750, rises: 'Where the Crocodile and Marico meet', ends: 'Indian Ocean', through: 'South Africa, Botswana, Zimbabwe and Mozambique', places: 'Musina, Xai-Xai',
    know: ['Kipling called it the great grey-green, greasy Limpopo in the story of how the elephant got his trunk.'],
  },
  senegal: {
    text: 'The Senegal forms the border between Senegal and Mauritania, on the southern edge of the Sahara.',
    stories: [
      ['The Medusa', 'In July 1816 a French ship, the Medusa, on her way to take back the colony of Senegal, ran on to a sandbank because the captain hadn’t been to sea for 20 years. There weren’t enough boats. About 150 people were put on a raft and cut loose. After 13 days, with fighting, thirst and eating the dead, 15 were alive. Théodore Géricault painted it, and the picture is one of the greatest in the Louvre.'],
    ],
    fits: 'The Senegal is made by two rivers that rise in Guinea and Mali. It was the southern edge of the world of the Moors, and in the 1000s the Almoravids are said to have started from an island in it, and gone on to take Morocco and Spain. In 1989 Senegal and Mauritania nearly went to war over the grazing along it. Dams have stopped the salt and helped the rice, and let in snails that carry disease. The Gambia is the next river to the south.',
    km: 1086, rises: 'Guinea Highlands', ends: 'Atlantic Ocean, at Saint-Louis', through: 'Mali, Senegal and Mauritania', places: 'Kayes, Saint-Louis',
    know: ['Saint-Louis, on an island at its mouth, was the capital of French West Africa.'],
  },
  volta: {
    text: 'The Volta is Ghana’s main river. The dam at Akosombo holds it back to make Lake Volta, one of the largest man-made lakes in the world.',
    stories: [
      ['Lake Volta', 'Kwame Nkrumah, Ghana’s first president, wanted power to melt aluminium and make the country modern. The dam at Akosombo was opened in January 1966, and he was overthrown a month later. About 80,000 people had to leave 700 villages. The lake covers more land than any other that people have made. Children work on it for fishermen, sometimes sold by their families, and get caught in the nets among the drowned trees.'],
    ],
    fits: 'The Volta was named by the Portuguese, perhaps because of its turns, or because it was where they turned for home. Its three branches come from the dry land of Burkina Faso, which was called Upper Volta until 1984 and had its three colours, black, white and red, on the flag. The Ashanti kingdom was on its west side. The dam lights up Ghana and also Togo and Benin next door, except when the rain fails.',
    km: 1500, rises: 'Burkina Faso', ends: 'Atlantic Ocean, at Ada', through: 'Burkina Faso and Ghana', places: 'Akosombo',
  },
  chari: {
    text: 'The Chari brings nearly all the water in Lake Chad. The Logone joins it at the capital of Chad, N’Djamena.',
    stories: [
      ['The death of two armies', 'In April 1900 three French columns that had marched from Algeria, Senegal and the Congo met near where the Chari joins the Logone, to finish off Rabih, a slave trader who’d made himself an empire. The leader of the French, François Lamy, was killed in the battle, and so was Rabih. The French named the fort Lamy after him, and that became the capital, N’Djamena, whose new name means “we’ll be left in peace”.'],
    ],
    fits: 'The Chari comes from the wet hills of the Central African Republic and goes north into dry country and Lake Chad, which would disappear without it. Its banks grow cotton and millet, and Nile perch are caught in it and smoked. It’s part of the border with Cameroon. There have been plans for years to bring water over to it from the Ubangi. In 2022 it flooded a good part of the capital, and people went to work by canoe.',
    km: 1400, rises: 'Central African Republic', ends: 'Lake Chad', through: 'Central African Republic, Chad and Cameroon', places: 'Sarh, N’Djamena',
    know: ['Most of Chad’s people live near it.'],
  },
  juba: {
    text: 'The Juba is one of only two big rivers in Somalia, and the only one that always reaches the sea.',
    stories: [
      ['Slaves who freed themselves', 'In the 1800s people taken from Tanzania and Mozambique were sold to Somali farmers near the coast. Many ran off to the thick forest by the Juba, which the herders were afraid of because of the tsetse fly, and built their own villages. Their descendants, the Bantu Somalis, still farm there. They were robbed on all sides in the civil war of the 1990s, and thousands of them ended up in Lewiston, a town in Maine.'],
    ],
    fits: 'The Juba rises in Ethiopia and runs south through Somalia to the sea near Kismayo. In colonial times it was the line between the Italians on one side and the British on the other, until Britain handed over the west bank in 1925 as thanks for Italy’s help in the war. Bananas and maize grow beside it. Al-Shabaab holds much of the valley. The Shebelle runs beside it and tries to join it, and mostly doesn’t get there.',
    km: 1634, rises: 'Ethiopian Highlands', ends: 'Indian Ocean, near Kismayo', through: 'Ethiopia and Somalia', places: 'Dolo, Kismayo',
    know: ['Somalia’s best farmland is between it and the Shebelle.'],
    remember: 'Don’t confuse it with the city of Juba, capital of South Sudan, which is on the Nile.',
  },
  shebelle: {
    text: 'The Shebelle runs beside the Somali coast for a long way without reaching it, and in most years ends in swamps and sand.',
    stories: [
      ['The mosque and the bananas', 'In the 1920s an Italian duke, Luigi Amedeo, who’d climbed in Alaska and gone for the North Pole, went to the Shebelle and followed it to its source. He dug canals, started a town, and grew cotton, sugar and bananas for Italy. When he knew that he was dying he went back there. He said that he’d rather have the fantasies of Somali women round his grave than the hypocrisy of civilised men.'],
    ],
    fits: 'The Shebelle comes from the highlands of Ethiopia and passes within 20 miles of Mogadishu, the capital of Somalia, before turning along the coast behind the dunes. It waters most of what the city eats. In 2023, after the worst drought for 40 years, it burst its banks at Beledweyne and drove out nearly everyone. The Juba is its bigger neighbour, and in a very wet year the two do meet.',
    km: 1820, rises: 'Ethiopian Highlands', ends: 'Dries up near the Juba, in Somalia', through: 'Ethiopia and Somalia', places: 'Gode, Beledweyne',
    know: ['Its name means the place of leopards.'],
  },
  gambia: {
    text: 'The Gambia gives its name to The Gambia, a country that’s little more than the river and its two banks.',
    stories: [
      ['Roots', 'Alex Haley, an American writer, had heard from his grandmother about an ancestor called “the African”, who said that his name was Kunta Kinte and that a river was “Kamby Bolongo”. In 1967 he found a storyteller in the village of Juffureh who seemed to know the family. The book, Roots, sold millions, and 130 million Americans watched the end of the series. Some of it turned out to be made up. But it changed how people thought.'],
    ],
    fits: 'The Gambia rises in Guinea, crosses Senegal and then has a country of its own wrapped round it. Ocean ships can go 120 miles or more up it, which is rare in Africa, so the British, the French and even a German duke fought over a small island in its mouth where slaves were kept. Rings of standing stones, over 1,000 years old, are on its north side. The Senegal is the next river to the north.',
    km: 1120, rises: 'Fouta Djallon, Guinea', ends: 'Atlantic Ocean, at Banjul', through: 'Guinea, Senegal and The Gambia', places: 'Banjul',
    know: ['The first bridge right across it in The Gambia opened in 2019.'],
  },
  vaal: {
    text: 'The Vaal is the biggest river to join the Orange, and the main supply of water for Johannesburg.',
    stories: [
      ['Peace at Vereeniging', 'In May 1902 the Boers, the Dutch-speaking farmers, and the British met in tents by the Vaal at Vereeniging to end the South African War. About 28,000 Boer women and children had died in British camps, and more than 14,000 black people in theirs. The peace put off the question of votes for black people, and it was put off for 92 years. The massacre at Sharpeville in 1960 was just outside the same town.'],
    ],
    fits: 'The Vaal, the grey one, rises in the east of South Africa and crosses the high grass plain to the Orange. The Boers who went over it in the 1840s made a republic, the Transvaal, and in 1886 gold was found there. So a huge city, Johannesburg, grew where there wasn’t any river, and the Vaal had to be brought to it. Another tunnel brings water over from Lesotho. In places it’s very dirty. The Limpopo is on the far side of the hills.',
    km: 1458, rises: 'Near Breyten, Mpumalanga', ends: 'Orange, near Douglas', through: 'South Africa', places: 'Vereeniging, near Johannesburg',
  },
  mississippi: {
    text: 'The Mississippi runs from north to south down the middle of the United States, and forms part of the border of ten states.',
    stories: [
      ['Mark Twain', 'Samuel Clemens learned to be a pilot on the river in the 1850s, and had to know every bend and sandbank of 1,200 miles in the dark. The man who measured the depth shouted “Mark twain!” when it was two fathoms, just safe. He took it for his name. His brother Henry was killed when a steamboat blew up. In 1884 he sent Huckleberry Finn and Jim, a runaway slave, down it on a raft.'],
      ['The great flood', 'In the spring of 1927 the river broke its banks in 145 places and was 60 miles wide. Black farm workers were made to pile up sandbags at gunpoint, and were then left on top of them. Hundreds of thousands moved north to Chicago and took the blues with them. In August 2005 Hurricane Katrina burst the walls at New Orleans, and more than 1,300 people died.'],
    ],
    fits: 'The Mississippi starts in a lake in Minnesota so small that you can step over its outflow, and drains 31 states, nearly all the land between the Rockies and the Appalachians. The Missouri, the Ohio and the Arkansas join it. About 1,000 years ago a city of 15,000 people, Cahokia, stood beside it, with a mound bigger at the base than the Great Pyramid. France sold its whole valley in 1803. The North won control of it at Vicksburg in 1863.',
    km: 3766, rises: 'Lake Itasca, Minnesota', ends: 'Gulf of Mexico', through: 'United States', places: 'Minneapolis, St Louis, Memphis, New Orleans',
    know: ['The steamboats and small towns of Mark Twain’s books are on it, and he had been a riverboat pilot.', 'Together with the Missouri it’s the longest river system in North America.'],
    remember: 'Four letters, four S’s, four I’s: M-i-ss-i-ss-i-pp-i.',
  },
  missouri: {
    text: 'The Missouri is often called the longest river in North America: it’s about as long as the Mississippi, which it joins at St Louis.',
    stories: [
      ['Lewis and Clark', 'In May 1804 President Jefferson sent Meriwether Lewis and William Clark up the Missouri with about 40 men to find a way to the Pacific. They’d never have done it without Sacagawea, a Shoshone girl of about 16 with a baby on her back. She knew the plants and, by great luck, the chief they needed horses from turned out to be her brother. They were gone for over two years and lost just one man.'],
    ],
    fits: 'The Missouri rises in the Rockies of Montana and joins the Mississippi just above St Louis. Fur traders, and then settlers in covered wagons, set out from its bank for the west. “Too thick to drink and too thin to plough,” they said of it. In 1876 a steamboat brought back the wounded from Custer’s defeat up one of its branches. Six big dams, built after 1944, drowned a lot of the best land of the Sioux and other Native Americans.',
    km: 3734, rises: 'Rocky Mountains, Montana', ends: 'Mississippi, at St Louis', through: 'United States', places: 'Bismarck, Omaha, Kansas City',
    know: ['It’s nicknamed the Big Muddy.'],
  },
  ohio: {
    text: 'The Ohio carries more water than the Mississippi does where the two meet. It’s the border of Ohio, Indiana and Illinois with the states to the south.',
    stories: [
      ['Over the river to freedom', 'On the north bank, at Ripley, John Rankin, a minister, hung a lantern in his window on the hill every night to guide runaway slaves. One winter in 1838 a woman crossed the breaking ice there with her baby in her arms. Harriet Beecher Stowe, who lived at Cincinnati, heard about it and put her in Uncle Tom’s Cabin. The book sold more than any other but the Bible, and helped to bring on the war.'],
    ],
    fits: 'The Ohio is made at Pittsburgh, where two rivers meet, and France and Britain went to war in 1754 over that spot. George Washington, who was 22, began it. After the revolution settlers floated down it on flatboats into Kentucky and Ohio. Pittsburgh’s steel, Louisville’s bourbon and Cincinnati’s pork all went by it. It joins the Mississippi at Cairo, Illinois. The Tennessee is its biggest branch.',
    km: 1579, rises: 'Pittsburgh, where the Allegheny and Monongahela meet', ends: 'Mississippi, at Cairo, Illinois', through: 'United States', places: 'Pittsburgh, Cincinnati, Louisville',
    know: ['Before the Civil War it was the line between slave states and free ones, and people escaped to freedom across it.'],
  },
  arkansas: {
    text: 'The Arkansas runs from the Colorado Rockies across Kansas and Oklahoma to the state it shares a name with.',
    stories: [
      ['Little Rock', 'In September 1957 nine black teenagers tried to go to Central High School in Little Rock, on the Arkansas. The governor sent soldiers to keep them out. Elizabeth Eckford, 15, walked alone through a screaming crowd. President Eisenhower sent in 1,000 paratroopers, and they went to lessons with a guard each. The girl who’s shouting behind her in the photo, Hazel Bryan, rang up years later to say sorry.'],
    ],
    fits: 'The Arkansas rises near Leadville, in the Rockies, where there was a silver rush, and runs through Kansas and Oklahoma to the Mississippi. It was once the border between the United States and Mexico, and the Santa Fe Trail went along it. The Cherokee and others were driven to its banks in the 1830s, on the Trail of Tears. In Kansas they say “Ar-KAN-sas”, and everywhere else it’s “Ar-kan-saw”. The Missouri is the next to the north.',
    km: 2364, rises: 'Rocky Mountains, near Leadville, Colorado', ends: 'Mississippi', through: 'United States', places: 'Pueblo, Wichita, Tulsa, Little Rock',
    know: ['In Colorado it cuts the Royal Gorge, crossed by one of the highest bridges in the United States.'],
    remember: 'In Kansas they say it ar-KAN-zus, not AR-kan-saw.',
  },
  mackenzie: {
    text: 'The Mackenzie is the longest river system in Canada, counting the rivers that feed it. It carries water from a fifth of the country to the Arctic.',
    stories: [
      ['The wrong ocean', 'In June 1789 Alexander Mackenzie, a Scot of 25 from the Isle of Lewis, set out by canoe from Lake Athabasca. He had with him Canadians, a Chipewyan leader called Nestabeck, or the English Chief, and four women who paddled and sewed. They did up to 75 miles a day. After 40 days the water tasted of salt and there were whales. It was the Arctic. Four years later he tried again by another river, and got to the Pacific.'],
    ],
    fits: 'The Mackenzie runs out of Great Slave Lake, and with the Peace, the Athabasca and others that feed it is second in North America only to the Mississippi and Missouri. The Dene people call it Dehcho, the big river. In winter it’s a road. Oil was found at Norman Wells in 1920. In the 1970s a judge, Thomas Berger, went to every village to ask about a gas pipeline, and it was stopped. The Yukon is over the mountains to the west.',
    km: 1738, rises: 'Great Slave Lake', ends: 'Arctic Ocean, at the Beaufort Sea', through: 'Canada', places: 'Fort Providence, Inuvik',
  },
  peace: {
    text: 'The Peace cuts right through the Rockies and crosses northern Alberta.',
    stories: [
      ['The two who went first', 'In 1793 Alexander Mackenzie went up the Peace to find the Pacific, and on 22 July he wrote on a rock, in red paint and grease, that he’d come “from Canada, by land”. Nobody had crossed the continent north of Mexico before him. Lewis and Clark did it 12 years later, with his book in their bags. In 1967 a great dam on the same river, named after a premier, W. A. C. Bennett, flooded out the Tsek’ehne people with hardly a word.'],
    ],
    fits: 'The Peace begins in British Columbia, on the wrong side of the Rockies, and goes through them, the only river to do so in Canada but one. Then it crosses good farmland, some of the most northerly there is, to a huge delta by Lake Athabasca, where bison and whooping cranes live. Its water goes on by the Slave to the Mackenzie and the Arctic. A third dam, called Site C, was finished lately after years of argument.',
    km: 1923, rises: 'Rocky Mountains, British Columbia', ends: 'Slave River, by Lake Athabasca', through: 'Canada', places: 'Fort St John, Peace River',
    know: ['It’s named after a peace made between the Cree and the Dane-zaa peoples.'],
  },
  athabasca: {
    text: 'The Athabasca is the longest river entirely in Alberta. It rises in a glacier in the Rockies and flows past the oil sands at Fort McMurray.',
    stories: [
      ['The Athabasca Pass', 'In January 1811 David Thompson, a fur trader who’d been a charity boy in London, crossed the Rockies at the head of the Athabasca, in snow so deep that they couldn’t find the bottom with a pole of 20 feet. His men thought that there was a mammoth about. He mapped more of North America than anybody, over 50,000 miles of travel, and died poor and half blind. The Cree called him the star man.'],
    ],
    fits: 'The Athabasca comes from the Columbia Icefield, in Jasper National Park, which feeds rivers to three oceans. It goes down through the forest to the oil sands, where some of the biggest lorries in the world dig out tar. The people of Fort Chipewyan, further down, say that they’re getting ill. In 2016 a fire made 88,000 people leave Fort McMurray in a day. It ends in Lake Athabasca, and the Peace comes in close by.',
    km: 1231, rises: 'Columbia Icefield, Jasper National Park', ends: 'Lake Athabasca', through: 'Canada', places: 'Jasper, Fort McMurray',
    know: ['It still has no dams.'],
  },
  yukon: {
    text: 'The Yukon flows through the Canadian territory named after it, then right across Alaska.',
    stories: [
      ['The Klondike', 'In August 1896 George Carmack, with Skookum Jim and Dawson Charlie, who were Tagish, saw gold “thick between the slabs, like cheese in a sandwich”. When the news got out 100,000 people set off. They had to carry a tonne of food each over a frozen pass, and build boats. About 30,000 got to Dawson, and hardly any got rich. Jack London was one, and came home with scurvy and the idea for The Call of the Wild.'],
    ],
    fits: 'The Yukon rises within 20 miles or so of the Pacific and then goes 2,000 miles the long way to the Bering Sea. There are only four bridges for cars over all of it. Paddle steamers, burning wood, were the only way in until the 1950s. A dog sled race of 1,000 miles follows the gold rush road each February. Its king salmon, which swim further than any others, have nearly vanished. The Mackenzie is over the mountains to the east.',
    km: 3190, rises: 'British Columbia, near the Alaska border', ends: 'Bering Sea', through: 'Canada and the United States', places: 'Whitehorse, Dawson City',
    know: ['It was the way to the Klondike for thousands of gold seekers in the 1890s.'],
  },
  nelson: {
    text: 'The Nelson empties Lake Winnipeg into Hudson Bay, and so carries water from the Rockies, the prairies and part of the United States.',
    stories: [
      ['York Factory', 'In 1670 King Charles II gave his cousin Prince Rupert and some friends all the land whose rivers ran into Hudson Bay, though he’d no idea how much it was. It was a third of Canada. The Hudson’s Bay Company built its main fort near the mouth of the Nelson, at York Factory. For 250 years its ships came once a summer to swap guns and blankets for beaver skins, which made the best hats. The white wooden building is still there, empty.'],
    ],
    fits: 'The Nelson runs from the top of Lake Winnipeg to Hudson Bay. The Saskatchewan, the Red and the Winnipeg rivers all end up in it. It’s too wild for big boats, so the fur men used the Hayes, next door. It was named in 1612 after a sailor who died there and not after the admiral. Much of the Churchill’s water has been turned into it since the 1970s for power, and that flooded several Cree villages.',
    km: 644, rises: 'Lake Winnipeg', ends: 'Hudson Bay', through: 'Canada', places: 'Gillam',
    know: ['Its dams make most of Manitoba’s electricity.'],
  },
  saskatchewan: {
    text: 'The Saskatchewan’s two branches rise in the Rockies, cross the prairies and join east of Prince Albert.',
    stories: [
      ['Louis Riel', 'The Métis, whose fathers were mostly French fur traders and whose mothers were Cree, had farms along the South Saskatchewan. Railways and settlers were coming, and Ottawa wouldn’t answer their letters. In 1885 they followed Louis Riel, a teacher who believed that God spoke to him, and fought for four days at Batoche, at the end firing nails and stones. He was hanged for treason. There’s now a holiday for him.'],
    ],
    fits: 'The Saskatchewan was the main road of the fur traders across the prairies, by birch canoe and then by big York boats. The two branches begin at glaciers near Banff and Jasper, and Calgary is on a river that joins the south one. The bison herds that fed the Plains Cree were gone by 1880. It runs into Lake Winnipeg, and its water goes on by the Nelson to Hudson Bay. The province of Saskatchewan has the same name.',
    km: 547, rises: 'Where the North and South Saskatchewan meet', ends: 'Lake Winnipeg', through: 'Canada', places: 'Nipawin',
    know: ['Edmonton is on the north branch, and Saskatoon on the south.'],
  },
  churchill: {
    text: 'The Churchill crosses the forests of northern Canada to the port of Churchill, known for its polar bears.',
    stories: [
      ['The Dane in the ice', 'In 1619 Jens Munk, a Danish captain looking for a way to China, put in at the mouth of the Churchill with 64 men. They ate half-raw polar bear, and scurvy did the rest. On 4 June 1620 he wrote, “Goodnight to all the world,” and lay down to die. Then he saw two others still alive on shore. They sucked roots until they could eat fish, and the three of them sailed a ship home across the Atlantic.'],
    ],
    fits: 'The Churchill goes from lake to lake across the north of Saskatchewan and Manitoba, and people still take canoes down it on the fur traders’ route. Where it meets Hudson Bay there’s a port with a railway but no road. Polar bears wait there in autumn for the sea to freeze, and there’s a jail for those that come into town. Most of the river now goes to the Nelson instead, to turn turbines.',
    km: 1609, rises: 'Northern Saskatchewan', ends: 'Hudson Bay', through: 'Canada', places: 'Churchill',
    know: ['Beluga whales gather in its mouth every summer in their thousands.', 'It’s named after John Churchill, the first Duke of Marlborough.'],
  },
  'st-lawrence': {
    text: 'The St Lawrence carries the water of all five Great Lakes to the Atlantic, and has been the way into Canada since the first French settlers.',
    stories: [
      ['Cartier and the cure', 'In 1535 Jacques Cartier, a French captain, sailed up the river to a village called Stadacona, now Quebec. “Kanata,” the people told him, a village, and he wrote it down as the name of the country. In winter his men’s teeth fell out from scurvy. A chief’s son, Domagaya, showed them how to make a tea from bark, and in a week they were well. Cartier kidnapped him and his father, and took them to France.'],
    ],
    fits: 'The St Lawrence takes the water of the Great Lakes from Lake Ontario to the sea, past the Thousand Islands, Montreal and Quebec, whose name means “where the river narrows”. Its mouth is the largest estuary on Earth. New France was a row of thin farms along it, each with its bit of bank. Britain took it in 1759 by getting its fleet up in the fog. Blue whales come into it in summer. The salad dressing is from the islands.',
    km: 1197, rises: 'Lake Ontario', ends: 'Gulf of St Lawrence', through: 'Canada and the United States', places: 'Kingston, Montreal, Quebec City',
    know: ['The St Lawrence Seaway, opened in 1959, lets ocean ships sail as far as Lake Superior.'],
  },
  columbia: {
    text: 'The Columbia is the largest river flowing into the Pacific from North America. For most of its last 300 miles it’s the border between Washington and Oregon.',
    stories: [
      ['Celilo', 'At Celilo Falls the salmon jumped so thick that Native people had come from hundreds of miles round to net them and trade for more than 10,000 years. On 10 March 1957 the gates of a dam at The Dalles were shut, and in about five hours the falls went under. People stood on the bank and wept. In 1941 the government had paid Woody Guthrie 266 dollars to write songs about dams there, and he wrote 26 in a month.'],
    ],
    fits: 'The Columbia rises in Canada and goes through the Cascades in a great gorge to the Pacific. Lewis and Clark came down it in November 1805, soaked and starving. The bar at its mouth has wrecked about 2,000 ships. There are 14 dams on it. In the war the one at Grand Coulee gave power for aeroplanes, and for a secret works at Hanford that made the stuff of the Nagasaki bomb, and that’s still leaking. The Snake is its main branch.',
    km: 2000, rises: 'Rocky Mountains, British Columbia', ends: 'Pacific Ocean', through: 'Canada and the United States', places: 'Trail, near Portland',
    know: ['Its Grand Coulee Dam is the biggest power station in the United States.', 'It’s named after the ship of an American captain, Robert Gray, who found its mouth in 1792.'],
  },
  snake: {
    text: 'The Snake curves across southern Idaho and joins the Columbia.',
    stories: [
      ['Chief Joseph', 'In 1877 the army gave the Nez Perce people 30 days to leave their valley. They swam the Snake in flood, with their babies and thousands of horses. Then some young men killed settlers, and they had to run. About 750 of them, led by Joseph and others, fought off 2,000 soldiers over 1,170 miles. They were caught in the snow 40 miles from Canada. “From where the sun now stands,” he said, “I will fight no more for ever.”'],
    ],
    fits: 'The Snake starts in Yellowstone and runs under the Teton mountains and across the lava plain of Idaho, where it waters the potatoes. The gold hunters of the Oregon Trail followed it, and hated it, as they could die of thirst in sight of it, at the bottom of a cliff. It joins the Columbia in Washington. Four dams near the end stop the salmon, and there’s a long fight over taking them down.',
    km: 1735, rises: 'Yellowstone National Park, Wyoming', ends: 'Columbia, in Washington', through: 'United States', places: 'Idaho Falls, Lewiston',
    know: ['Hells Canyon, which it cut, is deeper than the Grand Canyon.', 'Evel Knievel tried to jump its canyon on a rocket in 1974, and failed.'],
  },
  fraser: {
    text: 'The Fraser is the longest river entirely in British Columbia, with a gorge at Hell’s Gate where it’s squeezed to about 35 metres wide.',
    stories: [
      ['Simon Fraser’s ladder', 'In the summer of 1808 Simon Fraser, a fur trader, took 23 men down a river that he thought was the Columbia. “We had to pass where no human being should venture,” he wrote. The Native people had hung ladders of twigs on the cliffs, and led them over. When he got to the sea it was too far north. He’d found the wrong river. In 1913 railway builders blocked the same gorge with rock, and nearly finished off the salmon.'],
    ],
    fits: 'The Fraser rises in the Rockies and comes out at Vancouver. In 1858 30,000 miners rushed up it, most of them Americans, and Britain quickly made the place a colony so as not to lose it. Chinese workers later built a railway through the canyon, and hundreds were killed. Unlike the Columbia to the south it has no dams on its main stream. In a good year tens of millions of sockeye salmon come up it, bright red.',
    km: 1375, rises: 'Mount Robson, in the Rockies', ends: 'Pacific Ocean, at Vancouver', through: 'Canada', places: 'Prince George, Hope, Vancouver',
  },
  colorado: {
    text: 'The Colorado is the river that carved the Grand Canyon. So much is taken for cities and farms that it usually dries up before the sea.',
    stories: [
      ['The one-armed major', 'John Wesley Powell had lost an arm in the Civil War. In May 1869 he and nine men went into the last blank space on the map in four wooden boats, with him tied to a chair. They lost a boat, and the food went mouldy. After three months three of the men couldn’t face one more rapid and climbed out, and were killed. Two days later the others floated out of the Grand Canyon into sunshine.'],
      ['The river that seven states share', 'In 1922 seven states shared out the river, at the end of some very wet years, and so promised more water than there is. The Hoover Dam was finished in 1935, with about 100 dead, and has enough concrete for a road across the country. It lights Las Vegas. Now the lakes behind the dams are going down, and bodies have been found in the mud, one of them in a barrel.'],
    ],
    fits: 'The Colorado comes from the Rockies and takes about six million years of work through the rock in Arizona, a mile deep. About 40 million people in Los Angeles, Phoenix and Denver drink it, and in winter it grows nearly all the lettuce in America. It used to end in Mexico, in a delta with jaguars. In 2014 they let some down on purpose, and for a few weeks it got to the sea, and children danced in it. The Rio Grande is the next one to the east.',
    km: 2330, rises: 'Rocky Mountains, Colorado', ends: 'Gulf of California, though it rarely gets there', through: 'United States and Mexico', places: 'Moab, Bullhead City, Yuma',
    know: ['The Hoover Dam, on the border of Nevada and Arizona, was the highest in the world when it opened.'],
  },
  'rio-grande': {
    text: 'The Rio Grande flows through New Mexico, then forms the border between Texas and Mexico all the way to the sea.',
    stories: [
      ['The border', 'In 1846 America said that Texas went as far as the Rio Grande, and Mexico said that it didn’t. President Polk sent soldiers to sit on the bank, and when they were shot at he had his war, and took half of Mexico. In 1864, at El Paso, the river moved and put a piece of one country in the other. They argued about it for 99 years. Now people drown there trying to get over, and there are lines of buoys with blades.'],
    ],
    fits: 'The Rio Grande rises in the Rockies of Colorado and goes south by Taos and Albuquerque, where the Pueblo people have farmed with it for 1,000 years. At El Paso there’s often no water left, and a river from Mexico, the Conchos, fills it up again. It cuts canyons in Big Bend. “Wetback”, an insult, came from people swimming it. John Wayne made a film named after it. The Colorado is the other great river of the dry south-west.',
    km: 3051, rises: 'San Juan Mountains, Colorado', ends: 'Gulf of Mexico', through: 'United States and Mexico', places: 'Albuquerque, El Paso, Ciudad Juárez, Laredo',
    know: ['In Mexico it’s called the Río Bravo.'],
  },
  'red-north-america': {
    text: 'The Red River is much of the border between Texas and Oklahoma, and takes its colour from red clay.',
    stories: [
      ['The Great Raft', 'A jam of dead trees 160 miles long had blocked the Red River for hundreds of years, with bushes and even houses on top of it. In 1833 Captain Henry Shreve began to pull it out with a steamboat that had a ram on the front, which people called Uncle Sam’s tooth puller. It took him five years. The town of Shreveport is named after him. Then it came back, and had to be blown up with nitroglycerine in the 1870s.'],
    ],
    fits: 'The Red River starts in the dry Texas Panhandle, at Palo Duro Canyon, where the last free Comanches lost their horses to the army in 1874. It’s the line between Texas and Oklahoma, and cowboys drove millions of cattle over it to the railways in Kansas. Bonnie and Clyde drove off a broken bridge on it in 1933. It gets near the Mississippi in Louisiana. There’s another Red River, which goes north through Winnipeg.',
    km: 2190, rises: 'Texas Panhandle', ends: 'Atchafalaya and Mississippi, in Louisiana', through: 'United States', places: 'Wichita Falls, Shreveport',
    know: ['Texas and Oklahoma universities play an American football match every year called the Red River Rivalry.'],
  },
  usumacinta: {
    text: 'The Usumacinta forms part of the border between Guatemala and Mexico, through rainforest where the Maya built their cities.',
    stories: [
      ['Lady Xoc', 'In about 709 Lady Xoc, the wife of King Shield Jaguar of Yaxchilán, had herself carved in stone, pulling a rope with thorns through her tongue. It was to call up the ancestors, and in the next one she sees one, coming out of a serpent’s mouth. An Englishman, Alfred Maudslay, sent them home by river in the 1880s, and they’re in the British Museum. In 1946 the murals of Bonampak, close by, showed that the Maya weren’t peaceful at all.'],
    ],
    fits: 'The Usumacinta carries more water than any other river in Central America, and comes together from the hills of Guatemala. The Maya cities of Palenque, Piedras Negras and Yaxchilán all sent canoes along it, and went to war over it. Its name is thought to mean place of the holy monkeys. Howlers still roar on the banks, and there are scarlet macaws. Now migrants and drugs cross it. It ends in the swamps of Tabasco, on the Gulf of Mexico.',
    km: 1000, rises: 'Highlands of Guatemala', ends: 'Gulf of Mexico', through: 'Guatemala and Mexico', places: 'Tenosique',
    know: ['The ruins of Yaxchilán are in a loop of it, and can only be reached by boat.'],
  },
  hudson: {
    text: 'The Hudson flows south through New York State to Manhattan. The tide runs up it for about 150 miles.',
    stories: [
      ['Henry Hudson', 'In 1609 the Dutch hired Henry Hudson to find a way to China. His men mutinied in the ice off Norway, so he turned round and tried America. He sailed 150 miles up the river, as far as Albany, and saw that it wasn’t China. But there were a lot of beavers. Seventeen years later the Dutch got Manhattan for goods worth 60 guilders. On a later trip another crew left Hudson to die in a small boat.'],
      ['The Erie Canal', 'In 1825 Governor DeWitt Clinton poured a barrel of water from Lake Erie into New York harbour. People had called his canal “Clinton’s Ditch”. It ran from the Hudson to the Great Lakes, 363 miles, and cut the price of sending things by nine tenths. New York shot past Boston and Philadelphia. On 15 January 2009 Chesley Sullenberger, a pilot, lost both engines to geese and put his plane down on the river. All 155 people lived.'],
    ],
    fits: 'The Hudson rises in the Adirondacks, and Native people called it the river that flows both ways, because of the tide. In the War of Independence whoever held it could cut the colonies in half, and Benedict Arnold, one of its best generals, tried to sell the British the fort at West Point. Painters came to it in the 1820s and made America’s first art movement of its own. Its cliffs and mansions are close to the city. The Delaware is the next to the west.',
    km: 507, rises: 'Adirondack Mountains, New York', ends: 'Atlantic Ocean, at New York', through: 'United States', places: 'Albany, New York',
    know: ['It’s named after Henry Hudson, an Englishman sailing for the Dutch in 1609.', 'A pilot landed a full airliner on it in 2009, and everyone survived.'],
  },
  potomac: {
    text: 'The Potomac is the river of Washington, and the border between Maryland and Virginia.',
    stories: [
      ['Harpers Ferry and Antietam', 'In October 1859 John Brown, a fierce old man who hated slavery, took the army’s gun store at Harpers Ferry, where the Shenandoah joins the Potomac, to arm the slaves. He was hanged. “John Brown’s body lies a-mouldering in the grave,” the soldiers sang two years later. On 17 September 1862, near by, 23,000 men were killed or hurt in a day, more than on any other in American history.'],
    ],
    fits: 'The Potomac was the front line of the Civil War, with the North’s capital on one bank and the South on the other. General Lee’s old house looks down on it, and the army made its garden into the cemetery at Arlington. George Washington picked the place for the city himself. The Pentagon is on the Virginia side, and the hotel called Watergate, whose burglary brought down President Nixon, is on the other. The Delaware is the next great river north.',
    km: 652, rises: 'Fairfax Stone, West Virginia', ends: 'Chesapeake Bay', through: 'United States', places: 'Harpers Ferry, Washington, D.C.',
    know: ['George Washington’s home, Mount Vernon, looks over it.'],
  },
  delaware: {
    text: 'The Delaware is the border between Pennsylvania and New Jersey, and flows past Philadelphia.',
    stories: [
      ['Christmas night', 'By December 1776 George Washington’s army had been beaten all round New York and was melting away. “I think the game is pretty near up,” he wrote. On Christmas night he got 2,400 men over the river, through ice and sleet, in iron ore boats. They walked nine miles, some with rags on their feet, and caught the Germans who were fighting for Britain at Trenton. Only two of the Americans died, and those of cold.'],
    ],
    fits: 'The Delaware comes from the Catskill Mountains, goes through a gap in the hills and ends in a bay where millions of horseshoe crabs come ashore each May. Swedes lived there in the 1630s and gave America the log cabin. William Penn landed in 1682 and laid out Philadelphia, where independence was declared. New York drinks from its upper branches. It’s named after an English lord. The Hudson is to the east of it.',
    km: 454, rises: 'Catskill Mountains, New York', ends: 'Delaware Bay', through: 'United States', places: 'Trenton, Philadelphia',
    know: ['Washington crossed it on Christmas night 1776 to surprise the enemy at Trenton, a scene in a well known painting.'],
  },
  tennessee: {
    text: 'The Tennessee dips south into Alabama, then turns round and crosses Tennessee a second time on its way north.',
    stories: [
      ['Lighting up the valley', 'In the 1930s only three farms in 100 in the valley had electric light, and malaria was common. President Roosevelt’s Tennessee Valley Authority built 16 dams in 11 years. People were moved out, graves and all, 15,000 families of them. In the war its power ran a secret town, Oak Ridge, where the uranium for the Hiroshima bomb was made by girls just out of school, who weren’t told what it was.'],
    ],
    fits: 'The Tennessee is made near Knoxville and goes down and up again in a big U, through Chattanooga and Alabama, to the Ohio. The Cherokee had their towns on it, and it’s named after one of them, Tanasi. In April 1862 General Grant was nearly pushed into it at Shiloh. At Muscle Shoals, on the river in Alabama, a small studio made hits for Aretha Franklin and the Rolling Stones. The Ohio takes its water on to the Mississippi.',
    km: 1049, rises: 'Knoxville, where the Holston and French Broad meet', ends: 'Ohio, at Paducah', through: 'United States', places: 'Knoxville, Chattanooga',
  },
  ottawa: {
    text: 'The Ottawa is most of the border between Ontario and Quebec. Canada’s Parliament stands on a cliff above it.',
    stories: [
      ['Dollard’s stand', 'In May 1660 Adam Dollard, 24, and 16 other Frenchmen, with about 40 Hurons and four Algonquins, were in a broken old fort at the Long Sault rapids. Hundreds of Iroquois came down the river. They held out for a week. Dollard tried to throw a barrel of gunpowder over the wall, and it hit the top and fell back. For 200 years he was a hero who’d saved Montreal. Now people think that he’d gone to steal some furs.'],
    ],
    fits: 'The Ottawa was the first part of the great canoe road to the west: up it, over to Lake Huron and on to the prairies. The Algonquin people took a toll on it. In the 1800s its white pines went to be masts for the British navy, in rafts as big as fields, and Hull and Ottawa were rough lumber towns. Queen Victoria picked Ottawa to be the capital in 1857, partly because it was far from the Americans. It joins the St Lawrence at Montreal.',
    km: 1271, rises: 'Western Quebec', ends: 'St Lawrence, at Montreal', through: 'Canada', places: 'Ottawa, Gatineau',
    know: ['Fur traders used it as the canoe route west.'],
  },
  sacramento: {
    text: 'The Sacramento is the longest river entirely in California, running down the north of the Central Valley.',
    stories: [
      ['Gold', 'On 24 January 1848 James Marshall was building a sawmill for John Sutter and saw something shining in the ditch. They tried to keep it quiet. A shopkeeper, Sam Brannan, bought every shovel around and then ran through San Francisco waving a bottle of gold dust. In two years 100,000 people came. Sutter’s workers left and his land was taken by squatters, and he died asking for his money. About 100,000 Native Californians were dead within 20 years.'],
    ],
    fits: 'The Sacramento rises near Mount Shasta and goes down the long Central Valley, where it meets the San Joaquin, coming up from the south, in a delta behind San Francisco Bay. The levees there were built by Chinese workers. A quarter of America’s food comes from the valley. Pumps send the river’s water hundreds of miles to Los Angeles, and there’s no end to the row about it. The Pony Express finished in the city, after ten days from Missouri.',
    km: 640, rises: 'Near Mount Shasta', ends: 'San Francisco Bay', through: 'United States', places: 'Redding, Sacramento',
    know: ['The gold rush of 1849 began near it, on the American River, which joins it at Sacramento.'],
  },
  amazon: {
    text: 'The Amazon is by far the biggest river in the world. It carries more water than the next seven largest put together, through the largest rainforest.',
    stories: [
      ['Orellana', 'In December 1541 Francisco de Orellana and about 50 Spaniards were starving in the jungle, looking for cinnamon and El Dorado. They ate their belts, cooked with herbs. He took a boat to find food and couldn’t get back against the stream, so he went on, for eight months, to the Atlantic. On the way they were attacked by tall women with bows, his priest said. That’s why the river is named after the Amazons of the Greeks.'],
      ['Rubber', 'In the 1880s everybody wanted rubber for tyres, and it only grew there. Manaus got electric light before most of Europe, and an opera house with a dome of 36,000 tiles. Some people are said to have sent their washing to Lisbon. In the forest Native people were whipped and starved to bring the rubber in. Then Asia grew it cheaper, and by 1912 it was over.'],
    ],
    fits: 'The Amazon rises in the Andes, less than 120 miles from the Pacific, and goes the other way right across South America. About a fifth of all the river water in the world is in it. The Negro, the Madeira and a thousand others join it. Millions of people lived along it before Europeans brought their diseases. In 2023 and 2024 it fell lower than anyone had ever seen. The Nile may be a little longer, and it’s still argued about.',
    km: 6575, rises: 'Andes, southern Peru', ends: 'Atlantic Ocean', through: 'Peru, Colombia and Brazil', places: 'Iquitos, Manaus, Macapá',
    know: ['No bridge crosses its main stream.', 'Its pink dolphins are the largest river dolphins of all.'],
  },
  parana: {
    text: 'The Paraná is South America’s second longest river. It runs south to the estuary shared by Buenos Aires and Montevideo.',
    stories: [
      ['Drowned waterfalls', 'The Guaíra Falls on the Paraná were the most powerful in the world, with twice the water of Niagara, and you could hear them 20 miles off. In 1982 they were going to vanish under the lake of the Itaipú dam. So many people came for a last look that a footbridge broke and 32 were killed. The falls went under in two weeks. The dam now lights up most of Paraguay and a good part of Brazil.'],
    ],
    fits: 'The Paraná begins in the south of Brazil, takes in the Paraguay and the Iguaçu, with its famous falls, and goes on through Argentina. With the Uruguay it makes the River Plate, as wide as a sea. It’s the road for nearly all of Argentina’s soya, by way of Rosario, where Che Guevara and Lionel Messi were born. Jaguars and capybaras live on its islands. Only the Amazon is longer in South America.',
    km: 4880, rises: 'South-east Brazil, where the Paranaíba and Grande meet', ends: 'Río de la Plata', through: 'Brazil, Paraguay and Argentina', places: 'Foz do Iguaçu, Posadas, Rosario',
  },
  orinoco: {
    text: 'The Orinoco makes a great arc through Venezuela, round the Guiana Highlands.',
    stories: [
      ['Raleigh and El Dorado', 'In 1595 Sir Walter Raleigh rowed 400 miles up the Orinoco to find a city of gold for Queen Elizabeth. He came back with a bit of ore and a book full of men with no heads. In 1617 James I let him out of the Tower to try again. His son was killed attacking a Spanish town, his friend shot himself, and there was no gold. When he got home he had his head cut off.'],
      ['Humboldt and the electric eels', 'In 1800 Alexander von Humboldt, a German scientist, went up the river with cages of parrots and monkeys. He wanted electric eels. The local men drove horses into a pool, and the eels came up and shocked them until they’d no power left. He trod on one by mistake and hurt for a day. He also proved that this river and the Amazon really are joined.'],
    ],
    fits: 'The Orinoco starts near Brazil and curves round to the Atlantic by a delta where the Warao people live in houses on stilts. It’s third in the world for the water that it carries, after the Amazon and the Congo. Angel Falls feeds one of its branches. The plains to the west, the Llanos, made the horsemen who fought for Simón Bolívar. Under its north bank is some of the world’s thickest oil.',
    km: 2140, rises: 'Parima Mountains, Venezuela', ends: 'Atlantic Ocean', through: 'Venezuela and Colombia', places: 'Ciudad Bolívar, Ciudad Guayana',
    know: ['Part of its water leaves by a natural canal, the Casiquiare, and ends up in the Amazon.', 'The name is best known in Britain from a Womble and a song by Enya.'],
  },
  'sao-francisco': {
    text: 'The São Francisco is the longest river entirely in Brazil. It flows north through the dry inland, then turns east to the sea.',
    stories: [
      ['Lampião', 'In the 1920s and 30s the dry country round the river belonged to bandits. Lampião, the king of them, wore a leather hat covered in gold coins, wrote songs, and sewed. His wife, Maria Bonita, rode with him. In July 1938 police surprised them by the river at Angico, and 11 heads were put on show on the steps of a town hall. Half of Brazil thinks that he was a murderer, and the other half a hero.'],
    ],
    fits: 'The São Francisco rises in Minas Gerais and goes 1,800 miles, all inside Brazil, through land where it may not rain for years. It brought gold miners, cattle and slaves inland, so it’s called the river of national unity. Boats on it have carved monsters on the front to frighten off spirits. Canals now carry some of its water to towns further north. The Parnaíba is the other big river of the dry north-east.',
    km: 2830, rises: 'Serra da Canastra, Minas Gerais', ends: 'Atlantic Ocean', through: 'Brazil', places: 'Petrolina, Juazeiro',
    know: ['Brazilians call it Old Chico: Chico is short for Francisco.'],
  },
  tocantins: {
    text: 'The Tocantins flows north through central Brazil and reaches the sea beside the Amazon’s mouth, though it isn’t part of the Amazon.',
    stories: [
      ['The guerrillas', 'In 1970 about 70 young Communists, students and doctors, went to live among poor farmers where the Araguaia meets the Tocantins, to begin a revolution. The army sent 10,000 men or so, and by 1974 nearly all were dead. Their families were never told. Dilma Rousseff, who as a student had been tortured in those years, became president in 2011 and set up a commission to find out the truth.'],
    ],
    fits: 'The Tocantins runs from the high plains near Brasília north to the sea at Belém. The Tucuruí dam, finished in 1984, was the first of the giant ones in the rainforest, and put more trees under water than anyone had thought about. The Araguaia is as big as it is, and joins it half way. At Serra Pelada near by, in the 1980s, 80,000 men dug a huge hole for gold by hand, and there are terrible photos of it.',
    km: 2640, rises: 'Highlands of Goiás', ends: 'Atlantic Ocean, near Belém', through: 'Brazil', places: 'Palmas, Imperatriz, Marabá',
    know: ['A Brazilian state is named after it, the newest in the country.'],
  },
  araguaia: {
    text: 'The Araguaia runs beside the Tocantins before joining it. Halfway, it splits in two round Bananal, one of the largest river islands in the world.',
    stories: [
      ['The lost colonel', 'Percy Fawcett, a British soldier, was sure that there was a lost city between the Araguaia and the Xingu, and he called it Z. In May 1925 he sent a last letter to his wife. “You need have no fear of any failure,” he wrote. He, his son Jack and Jack’s best friend were never seen again. About 100 people have died or vanished looking for them. In the last few years big old towns really have been found under the trees there.'],
    ],
    fits: 'The Araguaia is wide and slow, and rises where Brazil’s grasslands meet the rainforest. The Karajá people have always lived on its banks and on Bananal, the island nearly twice as big as Jamaica, in the middle. Its giant arapaima is one of the largest fish in fresh water. Cattle and soya have come all along it. It joins the Tocantins, and some say that that should be its branch, and not the other way about.',
    km: 2627, rises: 'Highlands of Goiás', ends: 'Tocantins', through: 'Brazil', places: 'Barra do Garças',
    know: ['In the dry season its white beaches fill with campers.'],
  },
  uruguay: {
    text: 'The Uruguay is the border between Argentina and first Brazil, then Uruguay, which is named after it.',
    stories: [
      ['War of the seven missions', 'In 1750 Spain and Portugal swapped some land without asking anyone. Seven towns east of the Uruguay, where 30,000 Guaraní people lived with Jesuit priests, were to be Portugal’s, and they had to go. “This land already has an owner,” said their leader, Sepé Tiaraju. He was killed in February 1756, and three days later 1,500 of them were killed with cannon. The ruins of São Miguel are still there, with a church like an Italian one.'],
    ],
    fits: 'The Uruguay comes from the hills of southern Brazil and meets the Paraná to make the River Plate. Its name may mean river of the painted birds, in Guaraní. In April 1825 33 men crossed it from Argentina, kissed the ground and set the country of Uruguay free from Brazil. In 2006 Argentines shut a bridge for years because of a paper mill on the other side, and the two went to the world court.',
    km: 1838, rises: 'Serra Geral, southern Brazil', ends: 'Río de la Plata', through: 'Brazil, Argentina and Uruguay', places: 'Uruguaiana, Salto, Paysandú',
    know: ['The Moconá Falls on it are nearly two miles long, and run along the river rather than across it.'],
  },
  madeira: {
    text: 'The Madeira is the biggest river to join the Amazon, and one of the biggest in the world in its own right.',
    stories: [
      ['The devil’s railway', 'Rapids stopped the rubber of Bolivia getting down the Madeira. In 1907 an American, Percival Farquhar, began a railway round them, through 230 miles of swamp. Men came from 50 countries, and at least 6,000 died, mainly of malaria. They said that there was a body for every sleeper. It was finished in 1912, just as the price of rubber fell through the floor. An old engine sits in the weeds at Porto Velho.'],
    ],
    fits: 'The Madeira is made by rivers from the Andes of Bolivia and Peru and brings the Amazon about half its mud. It would be one of the ten biggest rivers in the world if it went to the sea alone. President Theodore Roosevelt went down one of its branches, the River of Doubt, in 1914, and nearly died. There are now two big dams on it. Cattle ranches have cut into the forest all along the road beside it.',
    km: 3250, rises: 'Border of Bolivia and Brazil', ends: 'Amazon', through: 'Bolivia and Brazil', places: 'Porto Velho',
    know: ['Its name is the Portuguese for wood, from the tree trunks that float down it.'],
  },
  negro: {
    text: 'The Negro is the largest blackwater river in the world, stained like strong tea by rotting leaves.',
    stories: [
      ['The black water', 'Alfred Russel Wallace, an English collector, went up the Negro in 1850 and spent two years there. On the way home the ship caught fire, and all his drawings and live animals burned or drowned, but for one parrot. He went to Asia, and in 1858 worked out how new species come about at the same time as Charles Darwin. The water is so sour that hardly any mosquitoes can breed in it.'],
    ],
    fits: 'The Negro comes from Colombia and Venezuela, where it’s joined to the Orinoco by a natural canal, and meets the Amazon at Manaus. It’s one of the ten biggest rivers in the world by its water. It has the two largest groups of river islands there are, Mariuá and Anavilhanas, and in the wet season the forest stands in it up to its neck and fish swim among the branches. In 2023 it fell to its lowest in 120 years and showed faces carved in rock.',
    km: 2250, rises: 'Colombian rainforest', ends: 'Amazon, at Manaus', through: 'Colombia, Venezuela and Brazil', places: 'São Gabriel da Cachoeira, Manaus',
    know: ['At Manaus its dark water runs beside the Amazon’s sandy water for miles before the two mix.'],
    remember: 'Negro is the Portuguese for black.',
  },
  purus: {
    text: 'The Purus is one of the most winding rivers in the world: it’s about twice as long as the straight line from its source to its mouth.',
    stories: [
      ['The rubber republic', 'Bolivia owned the forest at the top of the Purus, but the people tapping rubber there were Brazilians. In 1899 a Spaniard, Luis Gálvez, declared it the Independent State of Acre and made himself president. He had postage stamps printed. Two more revolts and some shooting later, in 1903, Brazil bought it for two million pounds and a railway. Bolivians joke that it was swapped for a horse.'],
    ],
    fits: 'The Purus rises in Peru and winds through the west of Brazil to the Amazon. Its valley was the last to be settled by people running from drought in the north-east, and some died poorer than they’d come. Chico Mendes, a rubber tapper who tried to stop ranchers burning the forest, was shot at his back door in Acre in 1988. People who’ve never met anyone from outside still live near its source. The Juruá runs beside it to the west.',
    km: 3382, rises: 'Eastern Peru', ends: 'Amazon', through: 'Peru and Brazil', places: 'Boca do Acre',
    know: ['It was a centre of the rubber boom at the end of the 19th century.'],
  },
  japura: {
    text: 'The Japurá rises in the Colombian Andes, where it’s called the Caquetá, and runs through almost empty rainforest.',
    stories: [
      ['The arms on the river', 'The river has always been a border. Spain and Portugal sent men up it in the 1780s to mark the line, and they fell ill and quarrelled. In the 1900s Peru’s rubber company, run by Julio César Arana, made slaves of the Witoto people between it and the next river. Roger Casement, sent by Britain, saw their scars and wrote it all down in 1910. In 2023 four children were found alive near its upper waters 40 days after their plane had crashed.'],
    ],
    fits: 'The Japurá is the Caquetá until it leaves Colombia. In Colombia it goes by Chiribiquete, a lost world of flat-topped hills with tens of thousands of old paintings of jaguars on the cliffs. There are gold dredgers and drug boats on it now. White uakaris, monkeys with scarlet faces, live in the flooded woods where it comes to the Amazon. The Negro is the next great river to the north.',
    km: 2036, rises: 'Andes, southern Colombia', ends: 'Amazon, near Tefé', through: 'Colombia and Brazil', places: 'La Pedrera',
    know: ['The Mamirauá reserve at its mouth protects a forest that’s under water for months each year.'],
  },
  jurua: {
    text: 'The Juruá is a long and very winding river of the western Amazon, with more bends than almost any other.',
    stories: [
      ['Sending the fish back', 'The giant arapaima, three metres long, had nearly been fished out of the lakes along the Juruá. In the 1990s the people of the villages began to guard them, sleeping in floating huts to keep the poachers off. They count the fish by eye when they come up to breathe, which takes years to learn. There are now dozens of times as many. The money has gone on schools, solar panels and, for the first time, pay for the women.'],
    ],
    fits: 'The Juruá rises in the low hills of Peru and goes north-east to the Amazon, and it bends so much that you may travel all day and still see the same tree. No dam or big road crosses most of it. The British plant collector Richard Spruce and the rubber men went up it, and after them, in the last war, 50,000 “rubber soldiers”, sent to tap for the Allies. About half of them never came home. The Purus is its twin to the east.',
    km: 3283, rises: 'Highlands of Ucayali, Peru', ends: 'Amazon', through: 'Peru and Brazil', places: 'Cruzeiro do Sul, Eirunepé',
    know: ['Eirunepé, on its banks, is one of the few towns along its length.'],
  },
  xingu: {
    text: 'The Xingu flows north through central Brazil. Its upper reaches are home to many Indigenous peoples, in a park set up in 1961.',
    stories: [
      ['The Villas-Bôas brothers', 'Three brothers from São Paulo, Orlando, Cláudio and Leonardo Villas-Bôas, joined an expedition in 1943 by pretending that they couldn’t read, as it only wanted rough men. They found 14 peoples who’d never had flu, and saw what it did. For years they fought for a place where these people could be left alone. In 1961 they got it, a park as big as Belgium. Raoni, a Kayapó chief with a plate in his lip, later went round the world with Sting.'],
    ],
    fits: 'The Xingu comes down from the farmland of Mato Grosso to the Amazon near its mouth. From the air the park is a green square with soya right up to its edge. Big round towns, joined by straight roads, were there 800 years ago. The Belo Monte dam, opened in 2016, took most of the water from 60 miles of it, the Big Bend, with the fish that people there lived on. The Tapajós is the next river to the west.',
    km: 1640, rises: 'Mato Grosso', ends: 'Amazon, near its mouth', through: 'Brazil', places: 'Altamira',
  },
  tapajos: {
    text: 'The Tapajós is a clear, blue-green river, with white sand beaches near its end at Alter do Chão.',
    stories: [
      ['Fordlândia', 'Henry Ford wanted his own rubber for his cars. In 1928 he shipped a whole American town to the Tapajós, with white fences, a golf course and square dancing on Saturdays. He banned drink, and made the workers eat brown rice and tinned peaches. One night they rioted, smashed the time clocks and chased the managers into the river. Caterpillars ate the trees. He lost the equal of hundreds of millions, and never went to see it.'],
    ],
    fits: 'The Tapajós comes from the middle of Brazil and is one of the clear rivers, as the rock it runs over has no mud to give. It meets the brown Amazon at Santarém. The Munduruku people beat off plans for a big dam in 2016 by marking out their own land. Thousands of illegal gold diggers use mercury along it, and it gets into the fish and then the people. A new port sends soya down it. The Xingu is on one side and the Madeira on the other.',
    km: 840, rises: 'Where the Juruena and Teles Pires meet', ends: 'Amazon, at Santarém', through: 'Brazil', places: 'Itaituba, Santarém',
  },
  ucayali: {
    text: 'The Ucayali is one of the two rivers that make the Amazon. The Amazon’s furthest sources are along its headwaters.',
    stories: [
      ['Fitzcarrald', 'Carlos Fitzcarrald, the son of an American, was a rubber baron on the Ucayali. In 1894 he made hundreds of Native people take a steamboat to pieces and drag it over a hill to another river. He was drowned at 35. In 1981 the German director Werner Herzog filmed the story and, instead of a model, had a real ship of 320 tonnes pulled over a real mountain. His star was so awful that a local chief kindly offered to kill him.'],
    ],
    fits: 'The Ucayali starts in the Andes of Peru as the Apurímac, which the Incas crossed on a bridge of grass rope, and then goes north through the forest. Most people now take its springs to be the true beginning of the Amazon. The Shipibo people along it paint wonderful mazes on cloth, which they say are songs. It meets the Marañón near Iquitos, the biggest city in the world that you can’t drive to.',
    km: 1460, rises: 'Andes, Peru', ends: 'Joins the Marañón to make the Amazon', through: 'Peru', places: 'Atalaya, Pucallpa',
    know: ['Pucallpa, on its bank, is the main port for the Peruvian rainforest by road from Lima.'],
  },
  maranon: {
    text: 'The Marañón runs north through deep canyons in the Andes, then breaks out east into the rainforest at the Pongo de Manseriche gorge.',
    stories: [
      ['The gorge of the monkey', 'The explorer Charles-Marie de La Condamine went through the Pongo de Manseriche in 1743 on a balsa raft, and it took him 57 minutes. The river goes from 250 metres wide to 25. In its canyon, further up, the Chachapoyas, called the cloud people, built the fortress of Kuélap, with more stone in it than the Great Pyramid, some say. In 2009 Awajún people blocked a road there to keep oil and mining out, and 33 people died.'],
    ],
    fits: 'The Marañón rises in snow only 100 miles from the Pacific and cuts one of the deepest canyons in the Americas between two walls of the Andes in Peru. In 1541 Orellana, who was the first to go down the Amazon, came in by a branch of it. In 2024 a court said that it has rights of its own, after a case brought by Kukama women. Birds live there that are nowhere else. It joins the Ucayali, and from there on it’s the Amazon.',
    km: 1737, rises: 'Andes, Peru', ends: 'Joins the Ucayali to make the Amazon', through: 'Peru', places: 'Borja, Nauta',
    know: ['For a long time it was thought of as the true source of the Amazon.'],
  },
  magdalena: {
    text: 'The Magdalena is Colombia’s main river, running north between two arms of the Andes.',
    stories: [
      ['Bolívar’s last journey', 'In May 1830 Simón Bolívar, who’d freed half a continent, was 46, ill and out of a job. He went down the Magdalena on a barge to leave for Europe. “Let’s go,” he’s said to have cried in a fever. “These people don’t want us here.” He got as far as the coast, and died that December in a house lent by a Spaniard. Gabriel García Márquez wrote a novel about it, The General in His Labyrinth.'],
    ],
    fits: 'The Magdalena was the only good way into Colombia for 400 years, first by canoe and then by paddle steamer, burning up the woods on the way, so the steamers got stuck in the mud. It passes near San Agustín, where there are hundreds of old stone gods. In the wars of the last century so many bodies came down it that the people of Puerto Berrío took them in, buried them and gave them names. It ends by Barranquilla, on the Caribbean.',
    km: 1528, rises: 'Andes, southern Colombia', ends: 'Caribbean Sea, at Barranquilla', through: 'Colombia', places: 'Neiva, Honda, Barranquilla',
    know: ['Hippos live wild near it, descended from four that the drug lord Pablo Escobar kept.'],
  },
  parnaiba: {
    text: 'The Parnaíba is the border between the Brazilian states of Maranhão and Piauí.',
    stories: [
      ['A battle with sticks', 'In March 1823 the people of the Parnaíba valley heard that a Portuguese army was marching to keep the north of Brazil for the king. At Campo Maior about 2,000 cowboys and farmers faced its cannon with knives, sticks and old guns. They lost, and hundreds died. But they’d stolen the Portuguese army’s supplies, and it had to give up. Schoolbooks tell you that Brazil got its freedom without a fight, and people here put them right.'],
    ],
    fits: 'The Parnaíba goes north from dry hills to the Atlantic, between the Amazon forest and the driest part of Brazil. Its delta has dunes, crabs and scarlet ibises, and it’s the only one of its size in the Americas that faces the open sea. Teresina, on its bank, is one of the hottest cities in the country. In the Serra da Capivara, in the same state, are cave paintings that may be 25,000 years old. The São Francisco is to the south.',
    km: 1400, rises: 'Barreiras do Piauí, north-east Brazil', ends: 'Atlantic Ocean', through: 'Brazil', places: 'Floriano, Teresina',
    know: ['It ends in one of the few river deltas in the Americas that open straight to the ocean.'],
  },
  murray: {
    text: 'The Murray is Australia’s longest river. It forms most of the border between New South Wales and Victoria.',
    stories: [
      ['Sturt’s boat', 'In January 1830 Captain Charles Sturt was rowing down a river in Australia when it threw him out into a much bigger one. He thought that there must be an inland sea at the end. There was only a lagoon that ships couldn’t get into. Then his eight men had to row 900 miles back against the stream on flour and water. One went mad, and Sturt was nearly blind. The Ngarrindjeri say that a giant cod made the bends, running from a hunter.'],
    ],
    fits: 'The Murray starts in the Snowy Mountains and goes to the sea south-east of Adelaide. With the Darling and others it drains a seventh of Australia and grows a third of its food. Because it’s the border between two states, and the start of a third, they’ve argued over who may have the water since before there was an Australia. In a drought in the 2000s its mouth had to be dug open. Paddle steamers still run at Echuca.',
    km: 2508, rises: 'Australian Alps', ends: 'Southern Ocean, near Goolwa', through: 'Australia', places: 'Albury, Echuca, Mildura',
    know: ['Paddle steamers carried wool along it in the 19th century, and some still run at Echuca.'],
  },
  darling: {
    text: 'The Darling crosses the dry west of New South Wales, and in droughts it can stop flowing altogether.',
    stories: [
      ['Fish on the bank', 'In January 2019 a million or so big fish died in a day at Menindee, on the Darling. Two farmers stood in the water holding dead Murray cod that were older than they were. “This is not a drought,” said one. “This is a man-made disaster.” The film went round the world. In 2023 it happened again, with 20 million or more. Cotton farms further up had taken a lot of the water, and heat did the rest.'],
    ],
    fits: 'The Darling is the longest branch of the Murray, coming down from Queensland over plains so flat that it hardly knows which way to go. For the Barkandji, whose name means river people, it’s the mother. At Brewarrina are stone fish traps that may be among the oldest things people have built. In 1860 Burke and Wills left it at Menindee to cross Australia, and died on the way back. Henry Lawson’s stories are about its dusty towns.',
    km: 1472, rises: 'Near Brewarrina, New South Wales', ends: 'Murray, at Wentworth', through: 'Australia', places: 'Bourke, Menindee, Wentworth',
    know: ['Its Aboriginal name is the Baaka.', 'Back o’ Bourke, meaning the middle of nowhere, comes from a town on it.'],
  },
  lachlan: {
    text: 'The Lachlan runs west across New South Wales and in most years fades out in swamps before reaching another river.',
    stories: [
      ['Ben Hall', 'In June 1862 Frank Gardiner, Ben Hall and others stopped a gold coach at Eugowra, near the Lachlan, and got away with the biggest gold robbery there’d been in Australia, 77 kilograms. Hall had been a farmer until the police burned his house. He once shut a whole town in its pub for three days and paid for the drinks. He never killed anyone. Police shot him in his sleep near Forbes in 1865, about 30 times.'],
    ],
    fits: 'The Lachlan rises near Canberra and goes west through sheep and wheat country. It’s meant to join the Murrumbidgee, and so the Murray, but it usually ends in the Great Cumbung Swamp, in reeds. John Oxley followed it in 1817, came to the swamp and told everyone that the middle of Australia was no use. In November 2022 it was up to the roofs in Eugowra. At Lake Mungo, in the dry country beyond it, are the oldest human remains in Australia.',
    km: 1440, rises: 'Great Dividing Range, near Gunning', ends: 'Murrumbidgee, near Oxley', through: 'Australia', places: 'Cowra, Forbes',
  },
  fitzroy: {
    text: 'In the wet season the Fitzroy is one of the biggest rivers in Australia. In the dry it shrinks to a string of pools.',
    stories: [
      ['Jandamarra', 'Jandamarra was a young Bunuba man who worked for the police as a tracker. In 1894 he was told to guard some of his own people in chains. He shot the constable and let them go. For nearly three years he fought from the caves of the gorges by the river, and seemed to be able to vanish. It took another Aboriginal tracker to find him, and he was killed at the mouth of Tunnel Creek in April 1897.'],
    ],
    fits: 'The Fitzroy runs through the Kimberley, in the north-west of Australia, one of the emptiest places anywhere, to the Indian Ocean at Derby, where the tides are huge. Its cliffs at Geikie Gorge were a coral reef 350 million years ago. Its Aboriginal owners call it Martuwarra, and have asked for it to be treated as a living thing. In January 2023 it had its worst flood ever and broke the bridge. The Ord is the other big river of the region.',
    km: 733, rises: 'Kimberley, Western Australia', ends: 'Indian Ocean, at King Sound', through: 'Australia', places: 'Fitzroy Crossing, near Derby',
    know: ['It’s one of the last strongholds of the largetooth sawfish.', 'It’s named after Robert FitzRoy, captain of HMS Beagle.'],
    remember: 'Queensland has another Fitzroy River, at Rockhampton.',
  },
  ord: {
    text: 'The Ord is a river in the far north-west of Australia. A dam on it holds back Lake Argyle, one of Australia’s largest reservoirs, which waters fields in the dry north.',
    stories: [
      ['The Duracks', 'In 1883 Patrick Durack, an Irishman who’d come to Australia with nothing, sent 7,500 cattle from Queensland to the Ord. It took two years and four months, 3,000 miles, and half of them died. His family built a homestead of stone. Mary Durack, his granddaughter, wrote Kings in Grass Castles about it. In 1971 the valley was going to be flooded, so the house was moved, stone by stone. The Miriwoong people who lived there weren’t asked.'],
    ],
    fits: 'The Ord rises in the Kimberley and goes north past the Bungle Bungles, stripy domes of rock like beehives that only the local people knew about until a film crew flew over in 1983. For years everything that was planted there was eaten by insects or birds. Then they tried sandalwood, and mangoes. The Argyle mine near by dug up nearly all the world’s pink diamonds until 2020. The Fitzroy is to the west and the Victoria to the east.',
    km: 651, rises: 'Kimberley, Western Australia', ends: 'Timor Sea, at Cambridge Gulf', through: 'Australia', places: 'Kununurra, Wyndham',
    know: ['Lake Argyle has thousands of freshwater crocodiles.'],
  },
  victoria: {
    text: 'The Victoria is a river of red gorges and cattle country in the Northern Territory.',
    stories: [
      ['The Wave Hill walk-off', 'In August 1966 Vincent Lingiari led 200 Gurindji people off a cattle station at Wave Hill, near the Victoria. They’d been paid in flour and salt beef, on land that had been theirs, by an English lord’s company. The boss offered better pay. They sat down at Wattie Creek and stayed for nine years, and asked for the land. In 1975 the prime minister, Gough Whitlam, came and poured a handful of soil into Lingiari’s palm.'],
    ],
    fits: 'The Victoria goes from the edge of the desert to the Timor Sea, and is the longest river in the Northern Territory that never quite dries up. The Beagle’s crew found it, after Charles Darwin had left the ship. In 1856 Augustus Gregory set out from it to cross the north, and cut the date in a boab tree that’s still there. Its cattle stations are as big as small countries. The Ord is just over the state line to the west.',
    km: 560, rises: 'North of the Tanami Desert', ends: 'Timor Sea, at the Joseph Bonaparte Gulf', through: 'Australia', places: 'Timber Creek',
    know: ['Both freshwater and saltwater crocodiles live in it.'],
  },
  burdekin: {
    text: 'The Burdekin floods hugely after tropical storms, and can carry more water than almost any other river in Australia, but only for days at a time.',
    stories: [
      ['The man who walked with the Aborigines', 'James Morrill was a sailor from Essex, shipwrecked in 1846. His raft drifted for 42 days. The Birri Gubba people near the mouth of the Burdekin found him and looked after him for 17 years. In 1863 he heard that settlers had come, washed himself white and climbed on their fence. “Don’t shoot, mates, I’m a British object!” he shouted. He begged them to leave his friends some land, and they didn’t.'],
    ],
    fits: 'The Burdekin comes down to the Queensland coast south of Townsville. For most of the year it’s sand with a trickle in it, and then a cyclone comes and it’s half a mile wide and brown, and you can see the mud out on the Great Barrier Reef. Ludwig Leichhardt, who later vanished with all his men, named it in 1845 after a lady who’d paid for his flour. A big dam now waters the sugar, and mangoes too.',
    km: 886, rises: 'Near Ingham, Queensland', ends: 'Pacific Ocean, at Upstart Bay', through: 'Australia', places: 'Ayr, Home Hill',
    know: ['The sugar towns of Ayr and Home Hill are joined by a bridge more than half a mile long.'],
  },
  mitchell: {
    text: 'The Mitchell rises close to the east coast of Queensland but flows west, right across the Cape York Peninsula.',
    stories: [
      ['The last of the overlanders', 'In 1864 two brothers, Frank and Alexander Jardine, 22 and 20, took cattle up Cape York to a lonely settlement at the top. At the Mitchell, in December, they fought the Kokoberra people, whose land it was, and shot dozens of them. They called it the Battle of the Mitchell. For the people there it was a massacre. The Kokoberra still live near by, at Kowanyama, and look after the river themselves.'],
    ],
    fits: 'The Mitchell gets its rain from the hills near Port Douglas and takes it over to the Gulf of Carpentaria. It carries more water in the wet than nearly any other in Australia, and there’s no big dam on it. Barramundi, sawfish and saltwater crocodiles go far up it. It’s named after Thomas Mitchell, a bad-tempered surveyor from Scotland who once fought a duel. The Burdekin is the big river on the other side of the hills.',
    km: 750, rises: 'Near Cairns, Queensland', ends: 'Gulf of Carpentaria', through: 'Australia', places: 'Near Kowanyama',
  },
  fly: {
    text: 'The Fly is the largest river in Papua New Guinea by the water it carries, and one of the largest in the world without a dam.',
    stories: [
      ['D’Albertis and his fireworks', 'In 1876 Luigi D’Albertis, an Italian who loved opera and hated almost everyone, went 580 miles up the Fly in a tiny steam launch. He let off rockets and dynamite to scare the people on the bank, and took their things, and their skulls, while they hid. He came back with a new bird of paradise and a flower as red as blood. After he went home he lived alone in Rome with a cigarette and his memories.'],
    ],
    fits: 'The Fly rises in the mountains of Papua New Guinea and runs through swamps to a mouth 35 miles wide or more. A copper and gold mine at Ok Tedi, near the top, poured its waste into it for 30 years. About 50,000 people lost their gardens and fish, took one of the biggest mining companies in the world to court in Australia, and won some money in 1996. It gets such rain that some places have ten metres a year. The Sepik is on the other side of the mountains.',
    km: 1060, rises: 'Star Mountains, New Guinea', ends: 'Gulf of Papua', through: 'Papua New Guinea and Indonesia', places: 'Kiunga, Daru',
    know: ['A bulge in the border with Indonesia follows it.', 'It isn’t named after an insect but after HMS Fly, which found its mouth in 1842.'],
  },
  sepik: {
    text: 'The Sepik is the longest river on the island of New Guinea, winding through swamps and rainforest.',
    stories: [
      ['Crocodile men', 'In villages along the Sepik people say that they come from a crocodile that crawled out on to land. Boys who are to be men go into the spirit house, and the older ones cut hundreds of small lines in their backs and chests, rub in mud and tree oil, and they heal into bumps like a crocodile’s skin. The pain is the point. The American Margaret Mead lived there in the 1930s and wrote about how men and women behave differently in each village.'],
    ],
    fits: 'The Sepik winds for 700 miles from the middle of New Guinea to the Bismarck Sea, with not a dam, a mine or a big town on it. Germans ran it before 1914 and called it the Kaiserin Augusta. There are about 90 languages along it. Its people have been fighting a plan for a huge gold and copper mine near the top. “The river is our garden, our bank and our supermarket,” they say. The Fly runs down the other side of the mountains.',
    km: 1126, rises: 'Victor Emanuel Range, New Guinea', ends: 'Bismarck Sea', through: 'Papua New Guinea and Indonesia', places: 'Ambunti, Angoram',
    know: ['The villages along it are famous for carved masks and spirit houses.', 'It has no delta: it pours straight into the sea.'],
  },
  waikato: {
    text: 'The Waikato is the longest river in New Zealand. It empties Lake Taupō and flows through Hamilton.',
    stories: [
      ['The Māori king', 'In 1858 tribes round the river chose a king of their own, Pōtatau Te Wherowhero, so that they’d speak with one voice and stop selling land. In July 1863 the British governor sent an army over a stream, and gunboats up the river. “We will fight on for ever and ever,” said Rewi Maniapoto at Ōrākau. A million acres were taken. In 1995 Queen Elizabeth signed the apology herself. The Māori queen today is Ngā wai hono i te pō, chosen at 27.'],
    ],
    fits: 'The Waikato runs from the middle of New Zealand’s North Island to the Tasman Sea south of Auckland, by way of eight dams that make a good deal of the country’s electricity. For the Tainui people it’s an ancestor, and at every bend there’s a guardian, a taniwha. Hobbiton, from the films, is in its valley, and so are more cows than you can count. The Whanganui comes from the same volcanoes and goes south-west.',
    km: 425, rises: 'Lake Taupō and the volcanoes above it', ends: 'Tasman Sea', through: 'New Zealand', places: 'Hamilton',
    know: ['Just below the lake it’s forced through a narrow gap at the Huka Falls.'],
  },
  clutha: {
    text: 'The Clutha is New Zealand’s second longest river, and the one that carries the most water.',
    stories: [
      ['Gabriel’s Gully', 'In May 1861 Gabriel Read, who’d been to the goldfields of California and Victoria, saw gold in a gully near the Clutha “shining like the stars in Orion on a dark, frosty night”. Within months 11,000 men were there. In 1862 two others, Horatio Hartley and Christopher Reilly, walked into Dunedin with 87 pounds of it. In winter men froze to death in their tents. Dunedin was the richest town in New Zealand.'],
    ],
    fits: 'The Clutha comes out of Lake Wānaka in New Zealand’s South Island, cold and blue, and runs quickly past Clyde, Alexandra and Roxburgh to the Pacific. The Māori call it Mata-Au. Its valley has the hottest summers and coldest winters in the country, and grows cherries and Pinot Noir. A dam at Clyde, opened in 1992, drowned the old town of Cromwell and part of the best orchards, and people haven’t forgotten. The Waikato is a bit longer.',
    km: 338, rises: 'Lake Wānaka', ends: 'Pacific Ocean', through: 'New Zealand', places: 'Cromwell, Alexandra, Balclutha',
    know: ['Gold was found along it in the 1860s.', 'Its name is from the Gaelic for the Clyde, the river of Glasgow.'],
  },
  whanganui: {
    text: 'The Whanganui runs from the volcanoes of the North Island through deep forest to the sea.',
    stories: [
      ['I am the river', '“I am the river, and the river is me,” the people of the Whanganui say. They went to law over it in 1873, and in 2017 they won the longest case in New Zealand’s history. The river is now a person in law, from the mountains to the sea, with two people to speak for it. If you harm it you’ve harmed the tribe. India and Colombia have tried the same with theirs since.'],
    ],
    fits: 'The Whanganui starts on the side of Mount Tongariro and goes through steep green country where there’s hardly any road. The story is that Mount Taranaki lost a fight with Tongariro over a lady mountain and ran for the sea, and tore out the river bed on his way. Steamers took tourists up “the Rhine of New Zealand” in the 1900s. Now people go by canoe, and see the Bridge to Nowhere, built for a farm settlement that failed. The Waikato is the longer river to the north.',
    km: 290, rises: 'Mount Tongariro', ends: 'Tasman Sea, at Whanganui', through: 'New Zealand', places: 'Taumarunui, Whanganui',
    know: ['In 2017 it was given the legal rights of a person, the first river in the world to be.'],
  },
  swan: {
    text: 'The Swan is a short, wide river that runs through the middle of Perth.',
    stories: [
      ['Black swans', 'Romans used to say “as rare as a black swan” when they meant that there was no such thing. In January 1697 Willem de Vlamingh, a Dutch captain looking for a lost ship, rowed up a river in the west of Australia, and there they were. He took some alive as far as Java. Now people call anything huge that nobody saw coming a “black swan”. It’s the bird of Western Australia, and on its flag.'],
    ],
    fits: 'The Swan is short, and by the city of Perth it’s half a mile wide or more. Captain James Stirling told London in 1827 how lovely it was, and settlers came with pianos and prams and found sand. They nearly starved. The Noongar people, whose hero Yagan was shot by a boy for a reward in 1833, say that a rainbow serpent called the Wagyl made it. His head was in a museum in England until 1997. Dolphins live by the bridges. It comes out at Fremantle.',
    km: 72, rises: 'East of Perth', ends: 'Indian Ocean, at Fremantle', through: 'Australia', places: 'Perth',
  },
  yenisei: {
    text: 'The Yenisei is the largest river flowing into the Arctic. It crosses Siberia from south to north, roughly down the middle.',
    stories: [
      ['Old believers', 'In 1978 geologists flying over the empty forest by a branch of the Yenisei saw a potato patch, 150 miles from anyone. A man called Karp Lykov had fled there with his family in 1936, to keep their old kind of religion. They hadn’t heard of the Second World War. They’d worn hemp and lived on potatoes. He guessed that satellites were men throwing fires at the stars. His daughter Agafia still lives there on her own.'],
    ],
    fits: 'The Yenisei goes from Mongolia and Tuva to the Arctic, and divides the flat west of Siberia from the high east. Counting the Angara, which comes from Lake Baikal, it’s one of the five longest in the world. At Krasnoyarsk, where two bridges cross it, the dam is on the ten rouble note. Lenin spent three years in exile by it, and Stalin four, near the Arctic Circle. In 1908 something from space flattened 80 million trees at Tunguska, on one of its branches. The Ob and the Lena are on either side.',
    km: 3487, rises: 'Where two streams meet at Kyzyl, in Tuva', ends: 'Arctic Ocean, at the Kara Sea', through: 'Russia', places: 'Kyzyl, Krasnoyarsk, Igarka',
    know: ['Kyzyl, where it begins, claims to be the centre of Asia.'],
    remember: 'From west to east the three great Siberian rivers are Ob, Yenisei, Lena.',
  },
  ob: {
    text: 'The Ob is the westernmost of the three great rivers of Siberia. It crosses the huge swamps of western Siberia and ends in the longest estuary in the world.',
    stories: [
      ['Cannibal Island', 'In May 1933 Stalin’s police put about 6,000 people off barges on to an empty island in the Ob at Nazino. They’d been picked up in the streets of Moscow, some of them for not having their papers on them. They had flour and nothing to cook it in. Within weeks they were eating the dead, and then each other. In three months about 4,000 had gone. The report was hidden until 1988.'],
    ],
    fits: 'The Ob comes from the Altai and goes across the biggest swamp in the world to the Arctic. With the Irtysh it’s about as long as the Yangtze or the Mississippi. Nearly all of Russia’s gas comes from round its lower end, where Nenets people move over the snow with their reindeer. In spring the south melts first and the ice in the north holds the water back, so it floods for hundreds of miles. The Yenisei is the next river to the east.',
    km: 3700, rises: 'Altai Mountains', ends: 'Arctic Ocean, at the Kara Sea', through: 'Russia', places: 'Barnaul, Novosibirsk, Surgut',
    know: ['The Trans-Siberian Railway crosses it at Novosibirsk, a city that grew up round the bridge.'],
    remember: 'From west to east the three great Siberian rivers are Ob, Yenisei, Lena.',
  },
  lena: {
    text: 'The Lena is the easternmost of the three great rivers of Siberia, flowing through the coldest cities on Earth.',
    stories: [
      ['The Jeannette', 'In September 1881 an American ship, the Jeannette, was crushed by the ice on her way to the North Pole. The crew dragged three boats over it for 91 days to the mouth of the Lena. One boat was lost. The captain, George De Long, sent two men on to find help. The last line in his diary, a month later, says: “Mr Collins dying.” They were found in spring, ten feet from the ashes of their fire. Bits of the ship later turned up in Greenland.'],
    ],
    fits: 'The Lena starts within a few miles of Lake Baikal and goes to the Arctic through a delta as big as the Netherlands. Yakutsk is on it, where it gets down to –50°C and houses stand on stilts so as not to melt the ground. Along the bank are the Lena Pillars, cliffs like a row of organ pipes 25 miles long. In 1912 soldiers shot 250 or so striking gold miners there, and all Russia was angry. The Yenisei is the next great river to the west.',
    km: 4294, rises: 'Baikal Mountains', ends: 'Arctic Ocean, at the Laptev Sea', through: 'Russia', places: 'Ust-Kut, Yakutsk',
    know: ['No bridge crosses it at Yakutsk: people drive over the ice in winter and take a ferry in summer.', 'Lenin is thought to have taken his name from it.'],
    remember: 'From west to east the three great Siberian rivers are Ob, Yenisei, Lena.',
  },
};
