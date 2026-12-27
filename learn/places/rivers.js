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
    text: 'The Volga is the longest river in Europe. It flows only through Russia, by way of a chain of huge reservoirs, and ends in the Caspian Sea, which is really a giant salt lake.',
    stories: [
      ['The Volga boatmen', 'Before there were steamboats, teams of poor workers pulled barges up the Volga by hand. They walked along the bank in a line, each with a leather strap across the chest. Hundreds of thousands of people did this work in the early 1800s. In 1873 the Russian artist Ilya Repin finished a famous painting of 11 of them, called Barge Haulers on the Volga, which shows how exhausted they were. The Song of the Volga Boatmen is based on what they sang to keep in step.'],
      ['The Battle of Stalingrad', 'Stalingrad was an industrial city on the Volga, and is now called Volgograd. In the summer of 1942, during the Second World War, Nazi Germany’s army attacked it. The two sides fought for months over single streets and buildings. In November the Soviet army surrounded the Germans, and the last of them surrendered in February 1943. It was one of the deadliest battles in history. It was also a turning point, because Germany was mostly in retreat in the east afterwards.'],
    ],
    fits: 'Russians have a special love for the Volga, and call it “Mother Volga”. In the Middle Ages traders from Scandinavia and the Arab world met along it. Tsar Ivan the Terrible conquered the cities on its lower part in the 1550s, which made the whole river Russian. Its largest branch is the Kama. Canals link it to Moscow and to the River Don, so ships can travel between the Caspian Sea and the Black Sea. The next longest river in Europe is the Danube.',
    km: 3531, rises: 'Valdai Hills, north-west of Moscow', ends: 'Caspian Sea', through: 'Russia', places: 'Nizhny Novgorod, Kazan, Samara, Volgograd, Astrakhan',
    know: ['Many of Russia’s largest cities are on it or close to it, including Nizhny Novgorod, Kazan, Samara and Volgograd.'],
  },
  danube: {
    text: 'The Danube is Europe’s second-longest river. It begins in Germany and ends in the Black Sea. It flows through or along the border of ten countries, more than any other river in the world.',
    stories: [
      ['The Blue Danube', 'In 1867 the Austrian composer Johann Strauss wrote a waltz, a piece of music for couples to dance to, named after the river. Its full name is On the Beautiful Blue Danube, and it became the most famous waltz in the world. An orchestra in Vienna, the capital of Austria, plays it every New Year’s Day at a concert that is shown on television in many countries. The river itself is usually green or brown.'],
      ['The Iron Gates', 'The Iron Gates is a deep gorge where the Danube cuts through mountains between Serbia and Romania. In about AD 105 the soldiers of the Roman emperor Trajan built a bridge close by that was more than a kilometre long, so that his army could conquer the land to the north. For more than 1,000 years no longer arched bridge was built. In 1972 a large dam was finished in the gorge. It made the dangerous rapids safe for ships, but the lake behind it covered an island called Ada Kaleh, where a small Turkish community lived.'],
    ],
    fits: 'The Danube links western and eastern Europe. For centuries it was the northern border of the Roman Empire. Later the Ottoman Turks marched up its valley to attack Vienna, in 1529 and 1683. Since 1992 a canal in Germany has joined it to the River Main, which flows into the Rhine, so barges can cross Europe from the North Sea to the Black Sea. Its longest branch is the Tisza, in Hungary. Among Europe’s rivers only the Volga is longer.',
    km: 2850, rises: 'Black Forest, Germany', ends: 'Black Sea', through: 'Germany, Austria, Slovakia, Hungary, Croatia, Serbia, Bulgaria, Romania, Moldova and Ukraine', places: 'Vienna, Bratislava, Budapest, Belgrade',
    know: ['Four capital cities stand on it: Vienna, Bratislava, Budapest and Belgrade.'],
    remember: 'The famous waltz The Blue Danube, by Johann Strauss, comes from Vienna, which is on the river.',
  },
  dnieper: {
    text: 'The Dnieper is the main river of Ukraine, and the fourth-longest in Europe. It rises in Russia, crosses Belarus, and then runs down the middle of Ukraine and its capital, Kyiv, to the Black Sea.',
    stories: [
      ['The Vikings who founded a state', 'In the 800s traders and warriors from Sweden, known as the Rus, travelled down the Dnieper to sell furs and slaves in Constantinople, now Istanbul. They came to rule the people who lived along the river, and Kyiv became their capital. Their state, called Kyivan Rus, is where Ukraine, Russia and Belarus all trace their history from. In 988 its ruler, Prince Volodymyr, became a Christian and had the people of Kyiv baptised in the river.'],
      ['The Kakhovka dam', 'The Kakhovka dam was built across the lower Dnieper in the 1950s, and it held back one of the largest reservoirs in Europe. After Russia’s full invasion of Ukraine in 2022, Russian forces controlled it. On 6 June 2023 the dam was destroyed. The water flooded dozens of towns and villages, killed many people and left farmland further away without water. Most experts who studied it think that Russian forces blew it up from inside. Russia denies this.'],
    ],
    fits: 'The Dnieper splits Ukraine into two halves, which people call the left bank and the right bank. From the 1500s the Cossacks, a free people of soldiers and farmers, had their main camp on islands in the river. Taras Shevchenko, Ukraine’s national poet, asked to be buried on a hill above it. Chernobyl, where a nuclear power station exploded in 1986, is on a river that flows into the Dnieper. Since late 2022 the lower part of the river has been the front line between the Ukrainian and Russian armies.',
    km: 2201, rises: 'Valdai Hills, Russia', ends: 'Black Sea', through: 'Russia, Belarus and Ukraine', places: 'Smolensk, Kyiv, Dnipro, Zaporizhzhia, Kherson',
    remember: 'In Ukrainian it is called the Dnipro. The city of Dnipro, which stands on it, has the same name.',
  },
  don: {
    text: 'The Don is a long, slow river in the south-west of Russia. It rises south of Moscow and flows through wide grasslands to the Sea of Azov, a northern arm of the Black Sea.',
    stories: [
      ['The Don Cossacks', 'The Cossacks were communities of horsemen in the south of Russia and Ukraine. Many were descended from people who had run away from their landlords. Those on the Don chose their own leaders and guarded the border for the tsar, Russia’s ruler, and in return they were largely left alone. In 1670 a Don Cossack called Stenka Razin led a great rebellion of poor people against the tsar, and was executed. After the Russian Revolution of 1917 many Cossacks fought against the Communists, who punished them harshly.'],
      ['And Quiet Flows the Don', 'This is one of the best-known Russian novels of the 1900s. Its author, Mikhail Sholokhov, grew up beside the river. The book follows a Cossack family through the First World War, the revolution and the civil war after it. He was only in his early twenties when the first part came out in 1928, and some people accused him of copying it from somebody else. His handwritten pages were found many years later and supported him. He won the Nobel Prize in Literature in 1965.'],
    ],
    fits: 'The ancient Greeks called the Don the Tanais, and thought of it as the border between Europe and Asia. At one point the river comes within about 40 miles of the Volga, Europe’s longest river. A canal between the two was opened in 1952, built largely by prisoners. It lets ships travel from the Caspian Sea to the Black Sea. Rostov-on-Don, near the river’s mouth, is the largest city on it, and is a gateway to the Caucasus mountains in the south.',
    km: 1870, rises: 'Novomoskovsk, south of Moscow', ends: 'Sea of Azov', through: 'Russia', places: 'Voronezh, Rostov-on-Don',
  },
  kama: {
    text: 'The Kama is a river in Russia. It drains the western side of the Ural Mountains, the range that separates Europe from Asia, and it is the largest river to join the Volga.',
    stories: [
      ['The Stroganovs and the road to Siberia', 'In 1558 Tsar Ivan the Terrible, the ruler of Russia, gave the Stroganov family a huge area of land along the Kama. They made a fortune from salt, which was boiled out of water from under the ground. To protect their land they hired a band of Cossacks, who were soldiers for hire, led by a man called Yermak. In about 1581 Yermak crossed the Ural Mountains with a few hundred men and defeated the local ruler. That was the start of Russia’s conquest of Siberia. The dish beef stroganoff is named after the family.'],
    ],
    fits: 'The Kama takes a roundabout route. It first flows north, then turns east and south, and meets the Volga below the city of Kazan. Where they meet, the Kama carries about as much water as the Volga. Some geographers say that the Volga should really be counted as a branch of the Kama. The largest city on it is Perm, which made guns and rockets in Soviet times and was closed to foreigners. The novel Doctor Zhivago, by Boris Pasternak, is set partly in a town based on Perm.',
    km: 1805, rises: 'Udmurtia, west of the Urals', ends: 'Volga', through: 'Russia', places: 'Perm, Naberezhnye Chelny',
  },
  'northern-dvina': {
    text: 'The Northern Dvina is a large river in the north of European Russia. It flows through forests to the White Sea, a part of the Arctic Ocean. The city of Arkhangelsk is at its mouth.',
    stories: [
      ['How England began to trade with Russia', 'In 1553 three English ships set out to find a sea route to China round the north of Russia. Two were trapped by ice, and everyone on them died. The third, led by Richard Chancellor, reached the mouth of the Northern Dvina by chance. Chancellor was taken about 600 miles overland to Moscow, where he met Tsar Ivan the Terrible. The tsar agreed to trade with England. A company was set up in London, and Arkhangelsk grew into Russia’s main port for trade with western Europe.'],
      ['The Arctic convoys', 'During the Second World War Britain and the United States sent tanks, aircraft and food to help the Soviet Union fight Nazi Germany. Many of the ships went round the north of Norway to Arkhangelsk and Murmansk. They were attacked by German submarines and aircraft, in freezing weather. In July 1942 one group of 35 ships, called convoy PQ 17, lost 24 of them. About 3,000 sailors died on these journeys during the war.'],
    ],
    fits: 'Until Tsar Peter the Great founded St Petersburg in 1703, Arkhangelsk was Russia’s only important seaport. The harbour is frozen for several months each winter, and icebreakers keep it open. The forests round the river still supply timber and paper mills. The next large river to the east is the Pechora. A different river, the Western Dvina, flows west to the Baltic Sea through Latvia, where it is called the Daugava.',
    km: 744, rises: 'Where the Sukhona and Yug meet, at Veliky Ustyug', ends: 'White Sea', through: 'Russia', places: 'Kotlas, Arkhangelsk',
    know: ['The town where the river begins, Veliky Ustyug, is the official home of Ded Moroz, the Russian version of Father Christmas.'],
    remember: 'There are two Dvinas. The Northern Dvina goes to the White Sea. The Western Dvina goes to the Baltic, and is better known as the Daugava.',
  },
  pechora: {
    text: 'The Pechora is a long river in the far north-east of Europe, in Russia. It rises in the Ural Mountains and flows through forest and treeless Arctic plains to the Barents Sea. It is frozen for more than half the year.',
    stories: [
      ['The prison camps of the north', 'In the 1930s and 1940s the Soviet leader, Joseph Stalin, sent millions of people to labour camps, known as the Gulag. Many had done nothing wrong. Hundreds of thousands were sent to the Pechora region. They were made to dig coal at the new town of Vorkuta and to build a railway to it, in winters that reached 40 degrees below zero. A great many died of cold, hunger and exhaustion. The camps were mostly closed in the late 1950s, but the railway and the mining towns are still there.'],
    ],
    fits: 'Few people live near the Pechora, and there are hardly any bridges over it. The Komi people live along its middle part, and further north the Nenets herd reindeer. Oil and gas were found here in the 1900s, and in 1994 a broken pipeline caused one of the largest oil spills on land. In the forests near the source is a line of seven tall stone pillars on a flat mountain top. Local legend says that they were giants who were turned to stone.',
    km: 1809, rises: 'Northern Ural Mountains', ends: 'Barents Sea', through: 'Russia', places: 'Pechora, Naryan-Mar',
    know: ['The untouched forests near its source were the first natural place in Russia to become a World Heritage Site, in 1995.'],
  },
  neva: {
    text: 'The Neva is the river of St Petersburg, Russia’s second-largest city. It is only 46 miles long, but it is wide and deep. It carries the water of Lake Ladoga, the largest lake in Europe, to the Baltic Sea.',
    stories: [
      ['Peter the Great’s new capital', 'In 1703 Peter the Great, the tsar of Russia, captured the marshy land at the mouth of the Neva from Sweden. He wanted a port that would link Russia with western Europe, so he ordered a new city to be built there. Tens of thousands of workers died in the cold and mud. In 1712 the city, St Petersburg, became the capital, and it remained so for most of the next 200 years. The sea has often pushed the river back and flooded the city. A long barrier to stop this was finished in 2011.'],
      ['The Siege of Leningrad', 'In Soviet times the city was called Leningrad. During the Second World War the German army surrounded it from September 1941 to January 1944. Hardly any food could be brought in, and around a million people died, most of them from hunger. In winter lorries carried supplies across the frozen Lake Ladoga, by a route called the Road of Life. In August 1942 starving musicians played a new symphony by Dmitri Shostakovich, who came from the city, and it was broadcast to the enemy by loudspeaker.'],
    ],
    fits: 'Some of Russia’s most famous buildings stand beside the Neva, including the Winter Palace. It was the home of the tsars, and is now part of the Hermitage, one of the largest art museums in the world. In 1917 a warship on the river, the Aurora, fired the shot that began the attack on the palace, when the Communists took power. The ship is now a museum. Only three rivers in Europe carry more water than the Neva.',
    km: 74, rises: 'Lake Ladoga', ends: 'Baltic Sea, at the Gulf of Finland', through: 'Russia', places: 'Saint Petersburg',
    know: ['In summer the bridges in the centre are raised every night so that large ships can pass, and crowds come to watch.'],
  },
  vistula: {
    text: 'The Vistula is the longest river in Poland. It rises in the mountains in the south, and flows north through Kraków, the old capital, and Warsaw, the present one. It reaches the Baltic Sea near Gdańsk.',
    stories: [
      ['The dragon of Kraków', 'A legend says that a dragon once lived in a cave beside the Vistula, under the castle hill in Kraków. It ate the people’s cattle and their daughters. A young shoemaker filled a sheep’s skin with sulphur and left it outside the cave. The dragon ate it, and became so thirsty that it drank from the river until it burst. You can visit the cave today, and a metal statue of the dragon stands outside and breathes real fire.'],
      ['The Miracle on the Vistula', 'In 1920 Communist Russia was at war with Poland, which had only become independent again two years before. In August the Russian army reached the edge of Warsaw, and many people expected Poland to be defeated. Its leader, Józef Piłsudski, attacked the Russians from the side and drove them back hundreds of miles. Poles call this victory the Miracle on the Vistula. It kept Poland independent, and it stopped the Communists from moving further into Europe.'],
    ],
    fits: 'Poland’s history is closely tied to the Vistula. In the 1500s and 1600s, grain from Polish farms was floated down it to Gdańsk and shipped to western Europe, which made the country rich. In 1944 the people of Warsaw rose up against the German army that occupied the city. The Soviet army had reached the opposite bank of the river, but gave them little help, and the Germans destroyed most of the city. Much of the river has never been straightened, so it has sandbanks and islands with many birds. Poland’s other great river is the Oder, in the west.',
    km: 1047, rises: 'Beskid Mountains, southern Poland', ends: 'Baltic Sea, near Gdańsk', through: 'Poland', places: 'Kraków, Warsaw, Toruń',
    know: ['It is named in Poland’s national anthem.'],
  },
  rhine: {
    text: 'The Rhine is one of the busiest rivers in the world for cargo ships. It rises in the Swiss Alps and flows north, mostly through Germany, to the North Sea in the Netherlands, near Rotterdam, Europe’s largest port.',
    stories: [
      ['The legend of the Lorelei', 'The Lorelei is a steep cliff, 132 metres high, beside a narrow bend of the Rhine in Germany. The currents there are strong, and many boats used to be wrecked. In 1801 the German writer Clemens Brentano made up a story about a beautiful woman of that name. A later poem by Heinrich Heine made it famous. In it she sits on top of the rock, combing her golden hair and singing, and the sailors are so enchanted that they crash.'],
      ['The bridge at Remagen', 'In March 1945, near the end of the Second World War, the American army was advancing into Germany. The Germans had blown up nearly all the bridges over the Rhine to stop it. On 7 March American soldiers reached the town of Remagen and found that the railway bridge there was still standing. The explosives had gone off, but the bridge had not fallen. Thousands of soldiers crossed before it collapsed ten days later. It helped the Allies to end the war in Europe two months afterwards.'],
    ],
    fits: 'For about 400 years the Rhine was part of the border of the Roman Empire. Later France and Germany fought over the land beside it many times, and it still forms part of the border between them. Basel, Strasbourg, Cologne and Düsseldorf all stand on it. The Moselle joins it at Koblenz. In 1986 a fire at a chemical works near Basel poisoned the river and killed huge numbers of fish. The countries along it then worked together to clean it, and salmon have returned.',
    km: 1230, rises: 'Swiss Alps', ends: 'North Sea, near Rotterdam', through: 'Switzerland, Liechtenstein, Austria, Germany, France and the Netherlands', places: 'Basel, Strasbourg, Cologne, Düsseldorf, Rotterdam',
    know: ['The Rhine Falls, in Switzerland, is one of the largest waterfalls in Europe.', 'In the drought of summer 2026 the water fell so low that many cargo ships could carry only part of their usual load.'],
  },
  elbe: {
    text: 'The Elbe is one of the major rivers of central Europe. It rises in the mountains of Czechia, where it is called the Labe. It then crosses Germany, passing Dresden and the great port of Hamburg, and reaches the North Sea.',
    stories: [
      ['The meeting on the Elbe', 'In April 1945, near the end of the Second World War, the American army was moving through Germany from the west and the Soviet army from the east. On 25 April soldiers from the two armies met at Torgau, on the Elbe. They shook hands on a broken bridge. It meant that Germany had been cut in two, and Hitler killed himself five days later. For many people the photographs of the meeting became a symbol of hope for peace. In fact the United States and the Soviet Union were soon rivals in the Cold War.'],
      ['The bombing of Dresden', 'Dresden was one of the most beautiful cities in Germany, full of palaces and art. On the night of 13 February 1945 British and then American aircraft began to bomb it, and a huge fire destroyed the centre. About 25,000 people died. People have argued ever since about whether the attack was justified so late in the war. The American writer Kurt Vonnegut survived it as a prisoner of war, and later based his novel Slaughterhouse-Five on it. The city’s best-known church, the Frauenkirche, was rebuilt and opened again in 2005.'],
    ],
    fits: 'The Elbe’s largest branch is the Vltava, the river of Prague. The Romans hoped to make the Elbe the edge of their empire, but gave up after a German tribe destroyed three of their legions in AD 9. After the Second World War part of the river became the border between West and East Germany, which was closely guarded until 1989. The Oder is the next large river to the east, and the Rhine is to the west.',
    km: 1112, rises: 'Giant Mountains, Czechia', ends: 'North Sea, at Cuxhaven', through: 'Czechia and Germany', places: 'Dresden, Magdeburg, Hamburg',
    know: ['In very dry summers, stones with old writing on them appear on the river bed. They are called hunger stones, because low water used to mean a bad harvest. One of them says: “If you see me, weep.”'],
  },
  oder: {
    text: 'The Oder rises in Czechia and flows north through Poland. For more than 100 miles it forms the border between Poland and Germany. It reaches the Baltic Sea near the Polish city of Szczecin.',
    stories: [
      ['How the Oder became a border', 'At the end of the Second World War the leaders of the Soviet Union, the United States and Britain decided to move Poland’s borders to the west. The Soviet Union kept land that it had taken from eastern Poland, and Poland was given part of Germany in exchange. The new border followed the Oder and a smaller river, the Neisse. Millions of Germans were forced to leave their homes east of the line, and Poles who had lost theirs moved in. Germany finally accepted the border in a treaty in 1990.'],
      ['The great flood of 1997', 'In July 1997 very heavy rain caused the worst flood on the Oder for hundreds of years. About a third of the Polish city of Wrocław was under water. Thousands of volunteers piled up sandbags to protect the old centre and its libraries. More than 100 people died in Poland and Czechia. In 2022 there was another disaster, when hundreds of tonnes of dead fish were found in the river. Salty waste water, much of it from mines, had allowed a poisonous alga to spread.'],
    ],
    fits: 'The upper Oder flows through Silesia, a region that has been part of Poland, Bohemia, Austria and Prussia at different times, and is known for its coal mines and steelworks. Wrocław, the largest city on the river, was called Breslau when it was German. Another city on it, Frankfurt an der Oder, is not the famous Frankfurt, which is on the River Main. In April 1945 the Soviet army launched its final attack on Berlin from the river’s banks, about 40 miles from the city. Poland’s other great river is the Vistula.',
    km: 840, rises: 'Oder Hills, Czechia', ends: 'Baltic Sea, by the Szczecin Lagoon', through: 'Czechia, Poland and Germany', places: 'Ostrava, Wrocław, Szczecin',
    know: ['In Czech and Polish it is called the Odra.'],
  },
  loire: {
    text: 'The Loire is the longest river in France. It rises in the hills of the south, flows north, then turns west to the Atlantic Ocean. Its valley is famous for its castles, which the French call châteaux.',
    stories: [
      ['Joan of Arc at Orléans', 'In 1429 England controlled much of northern France, and its army had surrounded Orléans, a city on the Loire. Joan of Arc, a farmer’s daughter of about 17, said that God had told her to save France. The French king’s son let her travel with his soldiers, and she encouraged them to attack. She was hit by an arrow but kept on fighting. The siege, which had lasted for months, ended nine days after she arrived. It was a turning point in the war. The English burned her to death two years later.'],
      ['Leonardo da Vinci’s last home', 'Leonardo da Vinci, the Italian artist and inventor who painted the Mona Lisa, spent the last three years of his life beside the Loire. In 1516 King Francis I of France invited him to live in a house at Amboise, close to the royal castle, and paid him well. Leonardo brought the Mona Lisa with him, which is why it is now in Paris. He died in 1519. The house, called Clos Lucé, is open to visitors.'],
    ],
    fits: 'In the 1400s and 1500s the kings of France lived mainly in the Loire valley, not in Paris, and nobles built houses near them. The largest château is Chambord, and the one at Chenonceau is built across a smaller river, the Cher. The valley is a World Heritage Site. The Loire is often called the last wild river in France, because long stretches have no dams and the sandbanks move from year to year. The other great river of northern France is the Seine, which flows through Paris.',
    km: 1006, rises: 'Massif Central, Ardèche', ends: 'Atlantic Ocean, at Saint-Nazaire', through: 'France', places: 'Orléans, Tours, Nantes',
    know: ['The valley is known for white wines, such as Sancerre, Vouvray and Muscadet.'],
  },
  rhone: {
    text: 'The Rhône begins as water melting from a glacier in the Swiss Alps. It flows through Lake Geneva into France, turns south at the city of Lyon, and reaches the Mediterranean Sea near Marseille.',
    stories: [
      ['The bridge at Avignon', '“Sur le Pont d’Avignon” is a famous French children’s song about people dancing on the bridge at Avignon. The bridge was built across the Rhône in the 1180s. A legend says that a shepherd boy called Bénézet heard a voice from heaven telling him to build it, and proved it by lifting a huge stone. It originally had about 22 arches, but floods kept damaging it, and in the 1600s people gave up repairing it. Only four arches are left, and the bridge stops in the middle of the river.'],
      ['When the popes lived in France', 'The pope, the head of the Catholic Church, normally lives in Rome. From 1309 to 1377 seven popes in a row lived in Avignon instead, because Rome was dangerous and the French king had great influence over them. Their enormous palace, built like a castle, still stands above the Rhône. They also planted vineyards nearby. One of the best-known French wines, Châteauneuf-du-Pape, comes from there, and its name means “the pope’s new castle”.'],
    ],
    fits: 'The Rhône has been the main route between the Mediterranean and northern Europe since ancient times. Greek and Roman traders used it, and Roman monuments still stand in cities along it, such as Arles. The artist Vincent van Gogh lived in Arles in 1888 and 1889, and painted some of his best-known pictures there. The river’s largest branch is the Saône, which joins it at Lyon. At its mouth is the Camargue, a wide marsh known for white horses and flamingos.',
    km: 814, rises: 'Rhône Glacier, Swiss Alps', ends: 'Mediterranean Sea, by the Camargue', through: 'Switzerland and France', places: 'Geneva, Lyon, Avignon, Arles',
  },
  seine: {
    text: 'The Seine is the river of Paris, the capital of France. It rises near Dijon, in the east of the country, and flows north-west in wide bends through Paris and Normandy to the English Channel at Le Havre.',
    stories: [
      ['The face that taught the world first aid', 'A story says that in the 1880s the body of an unknown young woman was taken out of the Seine. Her face was so calm that somebody made a plaster copy of it, and copies were sold as ornaments all over Europe. In the late 1950s Asmund Laerdal, a Norwegian toymaker, was asked to make a life-size doll for teaching people how to revive somebody who has stopped breathing. He used her face for it. Millions of people have learned first aid on the doll, which is called Resusci Anne.'],
      ['Swimming in the river again', 'Swimming in the Seine in Paris was banned in 1923, because the water was so dirty. For the 2024 Olympic Games the city spent more than a billion euros on cleaning it. A huge underground tank was built to hold dirty water when it rains. Some Olympic swimming races were held in the river, although others had to be delayed because of pollution. In July 2025 it was opened to the public for swimming, for the first time in about 100 years.'],
    ],
    fits: 'Paris began as a small settlement on an island in the Seine, where a tribe called the Parisii lived before the Romans came. In 845 Vikings sailed up the river and were paid to go away. Others later settled near its mouth, and the region is called Normandy after these “Northmen”. The cathedral of Notre-Dame, the Louvre and the Eiffel Tower all stand beside the river. The Loire is longer, but the Seine is deeper and calmer, so it is much more useful for boats.',
    km: 777, rises: 'Near Dijon, Burgundy', ends: 'English Channel, at Le Havre', through: 'France', places: 'Troyes, Paris, Rouen',
    know: ['The opening ceremony of the 2024 Olympics was a parade of boats along it.', 'The artist Claude Monet painted the river many times. His house at Giverny is close to it.'],
  },
  po: {
    text: 'The Po is the longest river in Italy. It rises in the Alps, near the border with France, and flows east across the wide, flat plain of northern Italy to the Adriatic Sea, south of Venice.',
    stories: [
      ['The Greek myth of Phaethon', 'In Greek myth, Phaethon was the son of Helios, the god who drove the sun across the sky each day in a chariot. Phaethon begged his father to let him drive it once. He could not control the horses, and the chariot came so close to the Earth that it began to burn. Zeus, the king of the gods, struck him with a thunderbolt, and he fell into a river that people later said was the Po. His sisters cried for him on the bank, until they were turned into poplar trees.'],
      ['The drought of 2022', 'In the summer of 2022 northern Italy had its worst drought for 70 years, and the Po fell to a very low level. Things that had been hidden for decades appeared on the river bed, including a barge that sank in 1943 and an unexploded bomb of 450 kilograms from the Second World War. About 3,000 people had to leave their homes while the bomb was made safe. Farmers lost a large part of their rice crop. The river can also flood badly, as it did in 1951.'],
    ],
    fits: 'The plain of the Po is the richest farming and industrial area in Italy, and about a third of the country’s people live in it. It produces rice for risotto, Parmesan cheese and Parma ham. Turin, where Fiat cars are made, stands on the river, and Milan is near it. The Romans called this region Gaul, and did not count it as part of Italy until the time of Julius Caesar. Rome is on a different and much shorter river, the Tiber.',
    km: 652, rises: 'Cottian Alps, Piedmont', ends: 'Adriatic Sea, south of Venice', through: 'Italy', places: 'Turin, Piacenza, Cremona',
  },
  tagus: {
    text: 'The Tagus is the longest river in the Iberian Peninsula, the land shared by Spain and Portugal. It crosses the middle of Spain, passes the old city of Toledo, and reaches the Atlantic Ocean at Lisbon, the capital of Portugal.',
    stories: [
      ['The Lisbon earthquake', 'On the morning of 1 November 1755, a religious holiday, a very strong earthquake shook Lisbon while many people were in church. Survivors ran to the open space beside the Tagus. The water drew back, and then returned as a series of huge waves. Fires burned for days afterwards. At least 30,000 people died, and most of the city was destroyed. The disaster made thinkers all over Europe ask how God could have allowed it. The city centre was rebuilt with wide, straight streets and some of the first buildings designed to resist earthquakes.'],
      ['Toledo, the city on the rock', 'Toledo stands on a hill with the Tagus round three sides of it. It was the capital of Spain before Madrid. In the Middle Ages Muslims, Jews and Christians lived there together, and scholars translated Arabic books on science and medicine into Latin, so the rest of Europe could read them. The city was also known for making fine steel swords. El Greco, a painter from the Greek island of Crete, moved there in 1577. His View of Toledo, with a stormy sky, is one of his best-known pictures.'],
    ],
    fits: 'At Lisbon the Tagus widens into a large bay, which makes one of the best natural harbours in Europe. In 1497 the explorer Vasco da Gama sailed from here on the first voyage from Europe round Africa to India. The Tower of Belém, built soon afterwards, guarded the entrance. The long red bridge across the river, opened in 1966, looks like the Golden Gate Bridge in San Francisco. Two other great rivers cross the peninsula: the Douro to the north and the Guadalquivir to the south.',
    km: 1007, rises: 'Montes Universales, eastern Spain', ends: 'Atlantic Ocean, at Lisbon', through: 'Spain and Portugal', places: 'Toledo, Lisbon',
    know: ['It is called the Tajo in Spanish and the Tejo in Portuguese.'],
  },
  ebro: {
    text: 'The Ebro is the longest river that is entirely in Spain. It rises in the north and flows south-east through the city of Zaragoza to the Mediterranean Sea. Most of Spain’s other big rivers flow west, to the Atlantic.',
    stories: [
      ['The Battle of the Ebro', 'From 1936 to 1939 Spain was torn apart by a civil war between the elected government, known as the Republic, and rebels led by General Francisco Franco. On the night of 24 July 1938 the Republic’s army crossed the Ebro in small boats and surprised Franco’s forces. The battle lasted almost four months and was the longest and deadliest of the war. The Republic lost so many men that it could not recover. Franco won the war the next spring, and ruled Spain as a dictator until he died in 1975.'],
    ],
    fits: 'The Ebro runs along the southern side of the Pyrenees, the mountains between Spain and France. It passes through Rioja, one of the country’s most famous wine regions. In about 226 BC the two great powers of the time, Rome and Carthage, agreed that neither army would cross the river. The agreement broke down, and in 218 BC the Carthaginian general Hannibal crossed it on his way to invade Italy. At the river’s mouth is a large delta, where rice is grown and flamingos nest.',
    km: 930, rises: 'Fontibre, Cantabria', ends: 'Mediterranean Sea', through: 'Spain', places: 'Logroño, Zaragoza, Tortosa',
    know: ['The Romans called the river Iberus. The name Iberia, for the whole of Spain and Portugal, probably comes from it.'],
  },
  douro: {
    text: 'The Douro rises in northern Spain, where it is called the Duero, and flows west through Portugal to the Atlantic Ocean at the city of Porto. Its steep valley in Portugal is covered with terraces of vines, which produce port wine.',
    stories: [
      ['How port wine began', 'Port is a strong, sweet red wine from the Douro valley, named after the city of Porto. In the late 1600s England was often at war with France and could not buy French wine, so English merchants went to Portugal instead. They added brandy to the wine so that it would not go bad on the sea journey. Many of the best-known makers still have British names, such as Taylor’s, Graham’s and Cockburn’s. In 1756 the Douro valley became one of the first wine regions in the world to have official boundaries.'],
    ],
    fits: 'In Spain the river crosses Castile, a high plain with many castles, built when Christians and Muslims fought over the land in the Middle Ages. For about 70 miles it runs through a deep gorge that forms the border with Portugal. Porto stands on its steep northern bank. The tall iron bridge there, opened in 1886, was designed by Théophile Seyrig, a former partner of Gustave Eiffel. The next great river to the south is the Tagus, which reaches the sea at Lisbon.',
    km: 897, rises: 'Picos de Urbión, northern Spain', ends: 'Atlantic Ocean, at Porto', through: 'Spain and Portugal', places: 'Zamora, Porto',
    know: ['Barrels of port used to be carried down the river to Porto on flat-bottomed sailing boats called rabelos.'],
  },
  daugava: {
    text: 'The Daugava is the largest river in Latvia, one of the three Baltic states. It rises in Russia and flows through Belarus and Latvia to the Baltic Sea at Riga, the Latvian capital. In Russia and Belarus it is called the Western Dvina.',
    stories: [
      ['The river that helped Latvia to become free', 'Latvia was part of the Soviet Union from the 1940s. In 1986 the government in Moscow planned to build another large dam on the Daugava. Two young Latvians, the journalist Dainis Īvāns and the engineer Artūrs Snips, wrote a newspaper article against it. Around 30,000 people signed letters of protest, and in 1987 the plan was dropped. It was one of the first times that ordinary Latvians had made the Soviet government change its mind. The protest movement grew, and Latvia became independent again in 1991.'],
    ],
    fits: 'Latvians call the Daugava their river of fate, and it appears in many of their songs and poems. Vikings used it as part of a trade route from the Baltic to Constantinople, now Istanbul. In the 1200s German knights conquered the area and built castles along the banks, and Riga was founded in 1201 as a base for German merchants. Three large dams on the river make much of Latvia’s electricity. The Neman, in Lithuania, is the next large river to the south.',
    km: 1020, rises: 'Valdai Hills, Russia', ends: 'Baltic Sea, at the Gulf of Riga', through: 'Russia, Belarus and Latvia', places: 'Vitebsk, Daugavpils, Riga',
    remember: 'It is the same river as the Western Dvina. A different river, the Northern Dvina, flows to Arkhangelsk in Russia.',
  },
  neman: {
    text: 'The Neman is the largest river in Lithuania, where it is called the Nemunas. It rises in Belarus. Near its end it forms the border between Lithuania and Kaliningrad, a separate piece of Russia on the Baltic Sea.',
    stories: [
      ['Two emperors meet on a raft', 'By 1807 the French emperor, Napoleon, had defeated most of Europe’s armies. On 25 June he met Tsar Alexander I, the ruler of Russia, on a raft in the middle of the Neman, at Tilsit. The river was chosen because neither of them wanted to cross to the other’s side. They agreed to make peace and to work together against Britain. It did not last. In June 1812 Napoleon crossed the same river with around half a million men to invade Russia. Fewer than one in five of them came back.'],
    ],
    fits: 'Lithuanians call the Neman the father of their rivers. Kaunas, the country’s second-largest city, stands where the River Neris joins it. From 1864 to 1904 Russia ruled Lithuania and banned books printed in the ordinary Lithuanian alphabet. Smugglers carried books over the Neman at night from Prussia, on the other side, and they are remembered as national heroes. The river ends in the Curonian Lagoon, a shallow bay cut off from the sea by a long, narrow strip of sand dunes. The next large river to the north is the Daugava.',
    km: 937, rises: 'South-west of Minsk, Belarus', ends: 'Baltic Sea, by the Curonian Lagoon', through: 'Belarus, Lithuania and Russia', places: 'Grodno, Kaunas',
  },
  dniester: {
    text: 'The Dniester rises in the Carpathian Mountains in western Ukraine. It flows south-east for most of its way through or beside Moldova, a small country between Ukraine and Romania. It reaches the Black Sea near Odesa.',
    stories: [
      ['Transnistria, a country that nobody recognises', 'Transnistria is a narrow strip of land along the eastern side of the Dniester. It is officially part of Moldova. When the Soviet Union was breaking up in 1990, many Russian speakers there did not want to be in a Moldova that might join Romania, so they declared independence. In 1992 there was a short war, with heavy fighting over the bridge in the town of Bender. Russian soldiers have been there ever since. It has its own money, flag and government, but no member of the United Nations recognises it.'],
    ],
    fits: 'The Dniester has been a border for much of its history. It once separated Poland and the Ottoman Empire, and later Romania and the Soviet Union. Large castles such as Khotyn, in Ukraine, were built to guard its crossings. In 1709 King Charles XII of Sweden fled to Bender after the Russians defeated him, and lived there for several years as a guest of the Turks. The Dnieper is a larger river further east, and the Danube is to the south.',
    km: 1362, rises: 'Carpathian Mountains, Ukraine', ends: 'Black Sea, near Odesa', through: 'Ukraine and Moldova', places: 'Khotyn, Tiraspol',
    know: ['The name Transnistria means “across the Dniester”.'],
    remember: 'Two rivers have very similar names. The Dnieper flows through Kyiv, the capital of Ukraine. The Dniester flows along Moldova.',
  },
  thames: {
    text: 'The Thames is the longest river that is entirely in England. It flows from the Cotswold hills in the west, through Oxford and London, to the North Sea.',
    stories: [
      ['London Bridge', 'The Romans invaded Britain in AD 43 and soon built a wooden bridge across the Thames. The town that grew up beside it became London. In 1209 a stone bridge was finished, and it stood for more than 600 years. It was crowded with houses and shops, and the heads of traitors were put on poles above its gate. A new bridge replaced it in 1831. In 1968 that one was sold to an American businessman, Robert McCulloch, who had its stones rebuilt in the desert at Lake Havasu City in Arizona. The present bridge opened in 1973.'],
      ['The river in London’s history', 'For hundreds of years the easiest way to travel in London was by boat on the Thames. Kings and queens used it to go between their palaces, and prisoners were taken by boat to the Tower of London, through an entrance called Traitors’ Gate. William Shakespeare’s theatre, the Globe, was built on the south bank in 1599, and a modern copy now stands close to the same place. In 1666 the writer Samuel Pepys watched the Great Fire of London from a boat on the river and described it in his diary.'],
    ],
    fits: 'At about 215 miles the Thames is short compared with the great rivers of Europe, but it has been one of the most important in history. In the 1800s London was the busiest port in the world and the centre of the British Empire. Until about 8,000 years ago Britain was joined to the rest of Europe by land, and earlier still the Thames flowed into the Rhine. The Severn, in the west, is the only longer river in Great Britain.',
    km: 346, rises: 'Thames Head, Gloucestershire', ends: 'North Sea', through: 'United Kingdom', places: 'Oxford, Reading, London',
    know: ['The river rises and falls with the tide as far inland as Teddington, in west London.', 'The Thames Barrier, finished in 1982, is a row of steel gates that can be closed to protect London from floods.'],
  },
  severn: {
    text: 'The Severn is the longest river in Great Britain. It rises in the hills of mid Wales and makes a long loop through the west of England, past Shrewsbury, Worcester and Gloucester. It ends at the Bristol Channel, between England and Wales.',
    stories: [
      ['The Severn Bore', 'The mouth of the Severn is shaped like a funnel. When a very high tide comes in from the sea, the water is squeezed into the narrowing river and forms a wave that travels upstream for about 20 miles. It is called the Severn Bore, and it can be two metres high. It happens many times a year, at times that can be worked out in advance. Surfers come from all over the world to ride it. In 2006 a railway engineer called Steve King surfed it for more than seven miles.'],
      ['Where the Industrial Revolution began', 'At Coalbrookdale, beside the Severn in Shropshire, an ironmaker called Abraham Darby found out in 1709 how to make iron using coke, a fuel made from coal. Before that, ironmakers had needed charcoal, made from wood, which was expensive. Iron became cheap enough to use for engines, rails and machines. In 1779 the world’s first large iron bridge was built across the river near there. The valley is now a World Heritage Site called Ironbridge Gorge.'],
    ],
    fits: 'The Severn is a few miles longer than the Thames. For centuries it was one of the busiest trade routes in Europe, with boats carrying coal, iron and pottery down to Bristol. The difference between high and low tide in its estuary can be about 15 metres, one of the largest in the world. Two long motorway bridges, opened in 1966 and 1996, cross the estuary between England and Wales. Ireland’s longest river, the Shannon, is slightly longer than the Severn.',
    km: 354, rises: 'Plynlimon, mid Wales', ends: 'Bristol Channel', through: 'United Kingdom', places: 'Shrewsbury, Worcester, Gloucester',
    know: ['The Welsh name for the river is Hafren, and the Romans called it Sabrina. A legend says that it is named after a princess who was drowned in it.'],
  },
  shannon: {
    text: 'The Shannon is the longest river in Ireland, and is longer than any river in Great Britain. It flows south and west through several large lakes, called loughs, to the Atlantic Ocean beyond the city of Limerick.',
    stories: [
      ['The monastery of Clonmacnoise', 'In about 544 Saint Ciarán founded a monastery called Clonmacnoise beside the Shannon, where the river crossed the main road through the middle of Ireland. It became one of the most important centres of learning in Europe, at a time when much of the continent was at war. Monks there copied books by hand and made beautiful objects in gold and silver. Vikings sailed up the river and raided it several times, and an English army destroyed it in 1552. The ruins, with tall carved crosses, can still be visited.'],
      ['The power station that lit up Ireland', 'In 1922 most of Ireland became independent from the UK. The new country was poor, and few homes had electricity. In 1925 the government decided to build a hydroelectric power station on the Shannon at Ardnacrusha, near Limerick, with the German company Siemens. It cost about a fifth of the country’s yearly budget. When it opened in 1929 it was one of the largest in the world, and at first it could supply nearly all the electricity that Ireland needed. It is still working.'],
    ],
    fits: 'The Shannon almost cuts Ireland in two, and there were once only a few places to cross it. In the 1650s the English ruler Oliver Cromwell took land from Catholic owners in the rest of Ireland and forced many of them to move to Connacht, the poorer province on the western side. The river’s largest lakes are Lough Ree and Lough Derg, and today it is popular for boating holidays. Limerick was founded by Vikings in the 900s. The longest river in Great Britain, the Severn, is slightly shorter.',
    km: 360, rises: 'Cuilcagh Mountain, County Cavan', ends: 'Atlantic Ocean', through: 'Ireland', places: 'Athlone, Limerick',
    know: ['An Irish legend says that the river is named after Sionann, a woman who drowned while looking for a magic well of wisdom.'],
  },
  tiber: {
    text: 'The Tiber is the river of Rome, the capital of Italy. It rises in the Apennines, the mountains that run down the middle of the country, and flows south for about 250 miles to the Tyrrhenian Sea, part of the Mediterranean.',
    stories: [
      ['Romulus and Remus', 'This is the legend of how Rome was founded. Romulus and Remus were twin brothers, the sons of the war god Mars. A cruel king saw them as a threat, and had them thrown into the Tiber as babies. Their basket floated to the bank, where a female wolf found them and fed them with her milk. When they grew up they decided to build a city there. They quarrelled about where it should be, and Romulus killed his brother and named the city after himself. The Romans said that this was in 753 BC.'],
      ['Horatius at the bridge', 'A famous Roman story is set in about 508 BC. An army of Etruscans, the Romans’ powerful neighbours, was about to cross the only bridge over the Tiber into Rome. A soldier called Horatius stood at the far end and held them back, while the Romans cut the bridge down behind him. He then jumped into the river in his armour and swam to safety. In 1842 the English writer Thomas Macaulay told the story in a poem that British schoolchildren used to learn by heart.'],
    ],
    fits: 'The Tiber is not a very large river, and it is famous because of the city that stands on it. Rome began at a place where an island made the river easy to cross. Ships could bring salt, and later grain, from the port of Ostia at its mouth. For most of its history the river flooded the city regularly. After a very bad flood in 1870 high stone walls were built along both banks, so the water is now well below street level. Italy’s longest river is the Po, in the north.',
    km: 406, rises: 'Mount Fumaiolo, in the Apennines', ends: 'Tyrrhenian Sea, at Ostia', through: 'Italy', places: 'Perugia, Rome',
    know: ['There has been a hospital on the island in the middle of the river, Tiber Island, since the 1580s.'],
  },
  garonne: {
    text: 'The Garonne rises in the Pyrenees, in Spain, and flows through the south-west of France. It passes the cities of Toulouse and Bordeaux, and reaches the Atlantic Ocean through a wide estuary called the Gironde.',
    stories: [
      ['How the English came to love Bordeaux wine', 'In 1152 Eleanor, the ruler of Aquitaine in south-west France, married Henry, who soon became King Henry II of England. Bordeaux, on the Garonne, was then ruled by the kings of England for about 300 years. Each year large fleets carried the region’s red wine to English ports. The English called it claret, and still do. A “tun” was a large barrel of wine, and the size of a ship was measured by how many it could carry. That is where the word “tonnage” comes from. France won Bordeaux back in 1453.'],
    ],
    fits: 'Toulouse, on the middle part of the river, is known as the pink city because of its brick buildings, and is the home of the aircraft maker Airbus. Near Bordeaux the Garonne is joined by another large river, the Dordogne. From there to the sea it is called the Gironde, and the land on both sides is one of the most famous wine regions in the world. When the tide is very high, a wave called the mascaret travels up the river, and people surf on it.',
    km: 529, rises: 'Pyrenees, Catalonia', ends: 'Atlantic Ocean, by the Gironde estuary', through: 'Spain and France', places: 'Toulouse, Bordeaux',
    know: ['The Canal du Midi, finished in 1681, joins the river at Toulouse to the Mediterranean. With another canal beside the Garonne, it lets boats cross France from sea to sea.'],
  },
  guadalquivir: {
    text: 'The Guadalquivir is the main river of Andalusia, the southern part of Spain. It flows through Córdoba and Seville to the Atlantic Ocean, and is the only large river in Spain that ships can still use.',
    stories: [
      ['Seville and the treasure of America', 'After Columbus reached America in 1492 Spain built up a huge empire there. From 1503 all of its trade with the Americas had to pass through Seville, 50 miles up the Guadalquivir from the sea. Ships brought back enormous amounts of silver and gold, and Seville became one of the richest cities in Europe. In 1519 Ferdinand Magellan’s five ships left from here. Three years later one of them returned with 18 men, the first people to have sailed round the world.'],
      ['Córdoba, the city of the caliphs', 'Muslim armies from North Africa conquered most of Spain in 711. In the 900s Córdoba, on the Guadalquivir, was the capital of a powerful Muslim state, and one of the largest cities in the world. It had paved streets, public baths and great libraries. Its most famous building is the Mezquita, a mosque with more than 850 columns. Christians captured the city in 1236 and turned the mosque into a church, and in the 1500s they built a cathedral in the middle of it.'],
    ],
    fits: 'The Romans used the river to send olive oil to Rome, and olive trees still cover much of its valley. It ends in the wetlands of Doñana, a national park where the Iberian lynx, a rare wild cat, still lives. As ships grew larger and the river filled with sand, Seville’s trade with America moved to Cádiz, on the coast, in 1717. Two of Spain’s other rivers, the Tagus and the Ebro, are longer.',
    km: 657, rises: 'Cazorla mountains, Andalusia', ends: 'Atlantic Ocean, at the Gulf of Cádiz', through: 'Spain', places: 'Córdoba, Seville',
    know: ['The name comes from Arabic, al-wadi al-kabir, which means “the great river”.'],
  },
  meuse: {
    text: 'The Meuse rises in north-east France and flows north through the wooded hills of the Ardennes, across Belgium and into the Netherlands, where it is called the Maas. It reaches the North Sea in the same large delta as the Rhine.',
    stories: [
      ['The Battle of Verdun', 'Verdun is a French town on the Meuse, surrounded by forts. In February 1916, during the First World War, the German army attacked it, partly to kill as many French soldiers as possible. The French army held on, and the battle lasted ten months. About 300,000 men were killed in all, and hardly any land changed hands. Nine villages were completely destroyed and never rebuilt. The bones of about 130,000 soldiers who could not be identified are kept in a large memorial building on the battlefield.'],
      ['Two attacks through the Ardennes', 'In May 1940, during the Second World War, Germany surprised France by sending its tanks through the forests of the Ardennes, which the French army had thought too difficult to cross. They crossed the Meuse at Sedan, and France surrendered six weeks later. In December 1944, when Germany was losing the war, Hitler tried the same thing again. This attack is called the Battle of the Bulge. The German tanks came within a few miles of the river, near Dinant, before they were stopped.'],
    ],
    fits: 'The Meuse valley is a natural route between France, Germany and the Low Countries, so armies have fought over it for centuries. Joan of Arc, who led the French army against the English in 1429, was born in a village beside it. Adolphe Sax, who invented the saxophone, was born at Dinant, in Belgium. Liège, the largest Belgian city on the river, grew rich from coal and steel. The treaty that created the European Union was signed in 1992 at Maastricht, in the Netherlands.',
    km: 925, rises: 'Langres plateau, north-east France', ends: 'North Sea, by the Rhine delta', through: 'France, Belgium and the Netherlands', places: 'Verdun, Namur, Liège, Maastricht',
    know: ['Maastricht means “crossing of the Maas”.'],
  },
  moselle: {
    text: 'The Moselle rises in the Vosges mountains in France. It forms part of the border between Luxembourg and Germany, then winds through steep vineyards to join the Rhine at the German city of Koblenz.',
    stories: [
      ['Wine from very steep hills', 'The Romans planted the first vineyards beside the Moselle nearly 2,000 years ago. The valley is so far north that grapes ripen only where they get the most sun, on the steep slopes that face south. The vineyard at Bremm rises at an angle of about 65 degrees, and is said to be the steepest in Europe. The work there has to be done by hand. The dark slate rock soaks up heat during the day and keeps the vines warm at night. The main grape is Riesling, which makes a fresh white wine.'],
    ],
    fits: 'Trier, on the Moselle in Germany, was one of the most important cities in the Roman Empire. In the early 300s the emperor Constantine lived there, and his great throne hall and a Roman city gate still stand. Karl Marx, whose ideas led to Communism, was born in Trier in 1818. For centuries the French and Germans fought over the region of Lorraine, which the river crosses, and over its main city, Metz. The name Moselle means “little Meuse”, after a larger river to the west.',
    km: 546, rises: 'Vosges mountains, France', ends: 'Rhine, at Koblenz', through: 'France, Luxembourg and Germany', places: 'Metz, Trier, Koblenz',
    know: ['Schengen is a small village on the river in Luxembourg. In 1985 five countries signed an agreement on a boat there to end passport checks between them. The area without checks, now most of Europe, is called the Schengen Area.'],
  },
  vltava: {
    text: 'The Vltava is the longest river in Czechia. It flows north through Prague, the capital, where it passes under the famous Charles Bridge, and then joins the Elbe. In German it is called the Moldau.',
    stories: [
      ['Smetana’s music about the river', 'Bedřich Smetana was a Czech composer who lived when the Czechs were ruled by Austria. In 1874 he wrote a piece of music that follows the river from its source to Prague. It begins with two flutes, for the two small springs, and grows as the river passes a hunt, a village wedding and some rapids. Smetana had just gone completely deaf, so he never properly heard it. It is still loved as a symbol of the country. Every year it is played at the start of a music festival in Prague, on 12 May, the date he died.'],
      ['Saint John of Nepomuk', 'In 1393 a priest called John of Nepomuk was thrown into the Vltava from the bridge in Prague, on the orders of King Wenceslas IV. The two sides had been arguing over the power of the Church. A later story says that the king was angry because John would not tell him what the queen had said when she confessed her sins. He became a saint, who is believed to protect people from floods. His statue stands on the Charles Bridge, and visitors touch it for luck.'],
    ],
    fits: 'The Vltava is often called the Czech national river, because the whole of it is inside the country. It loops round Český Krumlov, a very well-preserved old town with a large castle. A chain of dams south of Prague makes electricity and holds back floods. Even so, a great flood in August 2002 covered parts of the capital and filled much of its underground railway. Where the Vltava meets the Elbe it is the longer of the two rivers, but the river beyond that point is still called the Elbe.',
    km: 430, rises: 'Bohemian Forest', ends: 'Elbe, at Mělník', through: 'Czechia', places: 'Český Krumlov, Prague',
    remember: 'Smetana’s piece of music about it is often known by the river’s German name, the Moldau.',
  },
  tisza: {
    text: 'The Tisza is the longest river to join the Danube. It rises in the Carpathian Mountains in Ukraine and flows south across the Great Hungarian Plain, the flat eastern half of Hungary. It joins the Danube in Serbia.',
    stories: [
      ['The death of Attila the Hun', 'The Huns were a people of horsemen from Asia who terrified Europe in the 400s. Their king, Attila, is thought to have had his headquarters near the Tisza. In 453 he married a young woman called Ildico. He was found dead the next morning, apparently after a nosebleed made him choke in his sleep. A legend says that he was buried in three coffins, of gold, silver and iron, under the bed of a river, and that everyone who had dug the grave was killed. Nobody has found it.'],
      ['Straightening the river', 'The Tisza used to wind across the plain in hundreds of bends, and floods covered the land for months every year. From 1846 the Hungarian politician Count István Széchenyi organised a huge project to cut off more than 100 of the bends and build banks. The river became about a third shorter, and large areas became farmland. Floods still happened, and one in 1879 destroyed most of the city of Szeged. In January 2000 poison from a gold mine in Romania killed over 1,000 tonnes of fish in the river.'],
    ],
    fits: 'The Tisza was once almost entirely inside Hungary. After the First World War, in 1920, Hungary lost two thirds of its land, and the river now touches five countries. The town of Tokaj, on its upper part, makes a sweet white wine that has been famous since the 1600s. King Louis XIV of France is said to have called it the wine of kings. The Tisza runs beside the Danube for a long way, about 60 miles to the east.',
    km: 966, rises: 'Carpathian Mountains, Ukraine', ends: 'Danube, in Serbia', through: 'Ukraine, Romania, Slovakia, Hungary and Serbia', places: 'Szolnok, Szeged',
    know: ['Every June millions of long-tailed mayflies come out of the river. They mate and die within a few hours. People call it the blooming of the Tisza.'],
  },
  yangtze: {
    text: 'The Yangtze is the longest river in Asia, and the third-longest in the world after the Nile and the Amazon. It flows from the mountains of Tibet right across China to the sea at Shanghai. About a third of China’s people live in the area it drains.',
    stories: [
      ['The Three Gorges Dam', 'The Three Gorges is a stretch of about 120 miles where the Yangtze runs between high cliffs. China’s leaders had wanted to build a dam there since 1919, to stop floods and make electricity. The dam was finished in 2006, and it is the most powerful power station in the world. The lake behind it is about 400 miles long. It covered whole towns and many ancient sites, and about 1.3 million people had to move. Its supporters say that it has saved lives, because floods on the lower river used to kill many thousands of people.'],
      ['Chairman Mao’s swim', 'In July 1966 Mao Zedong, the leader of Communist China, was 72, and there were rumours that he was ill or losing power. He went for a swim in the Yangtze at Wuhan in front of crowds and photographers. Newspapers claimed that he had swum nine miles in about an hour, faster than any Olympic champion. The aim was to show that he was still strong. Soon afterwards he began the Cultural Revolution, a violent campaign against people he saw as enemies, in which hundreds of thousands or more were killed.'],
    ],
    fits: 'The Yangtze is often treated as the line between the north and the south of China. Wheat and noodles are the usual food in the drier north, and rice in the wetter south. Chongqing, Wuhan and Nanjing, all very large cities, stand on it. The Grand Canal, begun more than 2,000 years ago, joins it to the Yellow River and Beijing. The river had its own kind of dolphin, called the baiji, but none has been seen for certain since 2002 and it is probably extinct.',
    km: 6374, rises: 'Tibetan Plateau, Qinghai', ends: 'East China Sea, at Shanghai', through: 'China', places: 'Chongqing, Wuhan, Nanjing, Shanghai',
  },
  yellow: {
    text: 'The Yellow River is the second-longest river in China. The first Chinese kingdoms grew up beside it. It takes its name from the colour of the water, which is full of fine yellow soil called loess that washes in from the land.',
    stories: [
      ['Yu the Great', 'This is one of China’s oldest legends. A terrible flood covered the land for years. A man called Gun tried to stop the water by building walls, but it did not work, and he was put to death. His son, Yu, dug channels so that the water could flow away to the sea. He worked for 13 years, and is said to have passed his own house three times without stopping to go in. As a reward he was made ruler, and he is said to have founded China’s first royal family, the Xia, about 4,000 years ago.'],
      ['The flood of 1938', 'In 1938 Japan was invading China. To slow down the Japanese army, the Chinese government broke the banks of the Yellow River at Huayuankou in June, and let the water pour over the plain. It did not warn the people who lived there properly, because it did not want the enemy to know. The flood delayed the Japanese for a few months. Hundreds of thousands of Chinese people drowned or died from the hunger and disease that followed.'],
    ],
    fits: 'The Yellow River has flooded so often, and killed so many people, that it is also called China’s Sorrow. Mud settles on its bed and slowly raises it, so in some places the river runs higher than the fields around it, held in by banks. Its mouth has moved by hundreds of miles more than once. In the 1990s farms and cities took so much water that the river often dried up before it reached the sea. The Yangtze, to the south, is longer and carries far more water.',
    km: 5464, rises: 'Tibetan Plateau, Qinghai', ends: 'Bohai Sea', through: 'China', places: 'Lanzhou, Zhengzhou, Jinan',
  },
  mekong: {
    text: 'The Mekong is the longest river in South-east Asia. It rises on the high plateau of Tibet and flows through or beside six countries: China, Myanmar, Laos, Thailand, Cambodia and Vietnam. It ends in a wide delta in the south of Vietnam.',
    stories: [
      ['The French expedition', 'In 1866 France had just taken over part of Vietnam and hoped that the Mekong could be a trade route to China. An expedition set off up the river to find out. It soon reached the Khone Falls, a series of waterfalls that no boat could pass. The explorers carried on for two years, mostly on foot, through heat, rain and fever, and their leader, Ernest Doudart de Lagrée, died. They proved that the river was no use as a route for large ships. On the way they had drawn the temples of Angkor, which amazed people in Europe.'],
      ['The Naga fireballs', 'Every year in October thousands of people gather beside the river in the Nong Khai area of Thailand to watch glowing red balls that seem to rise from the water into the sky. Many local people believe that they are the breath of the Naga, a giant snake in Buddhist and Hindu stories that lives in the river. Some scientists have suggested that they are bubbles of burning gas. Others think that they are flares or bullets fired from the opposite bank, in Laos. Nobody has proved it either way.'],
    ],
    fits: 'Around 60 million people live near the lower Mekong, and most of them depend on it for fish and rice. More freshwater fish are caught in it than in any other river. In the rainy season so much water comes down that a river in Cambodia flows backwards and fills a huge lake, the Tonlé Sap. China and Laos have built many dams on the Mekong, and people further down say that there is now less water, less mud and fewer fish.',
    km: 4350, rises: 'Tibetan Plateau, Qinghai', ends: 'South China Sea', through: 'China, Myanmar, Laos, Thailand, Cambodia and Vietnam', places: 'Luang Prabang, Vientiane, Phnom Penh',
    know: ['The Mekong giant catfish is one of the largest freshwater fish in the world. It can weigh about 300 kilograms, but it is now very rare.', 'The place where Thailand, Laos and Myanmar meet on the river is called the Golden Triangle. It was once known for producing opium.'],
  },
  ganges: {
    text: 'The Ganges flows from the Himalayas across the north of India and into Bangladesh, where it reaches the Bay of Bengal. It is the most sacred river for Hindus. Several hundred million people live in the area it drains.',
    stories: [
      ['How the Ganges came to Earth', 'Hindus believe that the river is a goddess, Ganga, who once lived in heaven. A king called Bhagiratha needed her water to free the souls of his ancestors, and prayed for many years until she agreed to come. Her fall would have smashed the Earth, so the god Shiva caught her in his hair and let the water flow out gently. Hindus bathe in the river to wash away their sins. Many wish to die in the city of Varanasi, where bodies are burned on the bank day and night and the ashes are put in the water.'],
      ['A holy river that is badly polluted', 'Sewage from many cities flows into the Ganges, along with waste from factories, especially the leather workshops of Kanpur. Millions of people still bathe in it and drink from it every day. Indian governments have promised to clean it since the 1980s and have spent billions of pounds. New sewage works have been built, and some parts have improved, but most of the river on the plains is still unsafe to bathe in. In 2018 a scientist, G. D. Agrawal, died after a hunger strike of 111 days to demand more action.'],
    ],
    fits: 'The flat land beside the Ganges is some of the most fertile and crowded in the world. Many of India’s great empires were based there, including those of the Mauryas and the Mughals. The Yamuna, the river of Delhi, joins it at Prayagraj. In Bangladesh it meets the Brahmaputra, and together they have made the largest delta in the world. Part of that delta is the Sundarbans, a huge mangrove forest where tigers live. The other great river of the region, the Indus, flows the other way, through Pakistan.',
    km: 2525, rises: 'Himalayas, Uttarakhand', ends: 'Bay of Bengal', through: 'India and Bangladesh', places: 'Haridwar, Kanpur, Prayagraj, Varanasi, Patna',
  },
  brahmaputra: {
    text: 'The Brahmaputra rises in Tibet and flows east along the northern side of the Himalayas. It then turns sharply south through one of the deepest gorges in the world, and flows through north-east India to Bangladesh, where it joins the Ganges.',
    stories: [
      ['The spy who proved where the river goes', 'In the 1870s nobody knew for certain whether the Tsangpo, a great river in Tibet, was the same as the Brahmaputra in India. Foreigners were not allowed into Tibet, so the British sent an Indian called Kinthup, from Sikkim, with a companion disguised as a pilgrim. The companion sold Kinthup as a slave. He escaped, and as he had promised, he threw 500 specially marked logs into the river. By then it was years late, and nobody was watching for them in India. He was later proved right: it is one river.'],
    ],
    fits: 'The Brahmaputra has a different name in each country: the Yarlung Tsangpo in Tibet and the Jamuna in Bangladesh. In the rainy season it can be more than six miles wide, and it floods large areas of the Indian state of Assam every year. Its floods also leave rich soil, and Assam is famous for its tea. In July 2025 China began to build a huge set of dams at the great bend in Tibet. It would be the most powerful hydroelectric project in the world. India and Bangladesh worry that it could affect their water.',
    km: 3080, rises: 'Himalayas, Tibet', ends: 'Ganges, in Bangladesh', through: 'China, India and Bangladesh', places: 'Dibrugarh, Guwahati',
    remember: 'Its name means “son of Brahma”. Brahma is one of the main Hindu gods.',
  },
  indus: {
    text: 'The Indus is the main river of Pakistan. It rises in Tibet, crosses the disputed region of Kashmir and flows the whole length of Pakistan to the Arabian Sea. Most of the country’s farmland depends on its water.',
    stories: [
      ['One of the world’s first civilisations', 'About 4,500 years ago people beside the Indus were living in large, well-planned cities, such as Harappa and Mohenjo-daro. They had straight streets, brick houses, covered drains, and even bathrooms. The civilisation covered a larger area than ancient Egypt. Archaeologists have found no royal palaces or grand tombs, so nobody knows how it was ruled. Its people left short pieces of writing, which no one has been able to read. The cities were slowly abandoned after about 1900 BC, probably because the climate became drier.'],
      ['The furthest point of Alexander the Great', 'Alexander the Great, the king of Macedonia in northern Greece, built one of the largest empires of the ancient world. In 326 BC he crossed the Indus and defeated a local king called Porus, whose army included war elephants. Alexander wanted to go on into India. His soldiers had been marching for eight years and refused to go any further. He had to turn back, and his army sailed down the Indus to the sea. He died in Babylon three years later.'],
    ],
    fits: 'India is named after the river, although nearly all of it is now in Pakistan. Five large rivers join it, and they give the Punjab region its name, which means “five waters”. In 1960 India and Pakistan signed a treaty to share the water, and they kept to it through several wars. In April 2025, after a deadly attack on tourists in Kashmir, India stopped taking part in the treaty, and in 2026 it was still refusing to return to it. In 2022 huge floods along the Indus affected 33 million people.',
    km: 3180, rises: 'Tibetan Plateau, near Lake Manasarovar', ends: 'Arabian Sea, near Karachi', through: 'China, India and Pakistan', places: 'Leh, Sukkur, Hyderabad',
  },
  irrawaddy: {
    text: 'The Irrawaddy is the main river of Myanmar, the country once called Burma. It flows from north to south through the middle of the country, past the city of Mandalay, and ends in a wide delta on the Andaman Sea.',
    stories: [
      ['The last king of Burma', 'Mandalay, on the Irrawaddy, was the last royal capital of Burma. King Thibaw became king there in 1878. In November 1885 Britain, which already ruled the south of the country, sent soldiers up the river in steamers after a dispute over trade. The war lasted only about two weeks. Thibaw and his queen were taken to a boat in an ox cart, while crowds of people wept. He spent the rest of his life as a prisoner in India. Burma was ruled by Britain until 1948.'],
    ],
    fits: 'The river has always been Myanmar’s main transport route. Rice from its delta once made Burma the largest exporter of rice in the world. Bagan, on the bank, has more than 2,000 temples, built from the 1000s to the 1200s. In May 2008 a storm called Cyclone Nargis hit the delta and killed about 138,000 people, and the military government delayed help from other countries. Since the army took power again in 2021 there has been fighting along large parts of the river. The Salween runs beside it to the east.',
    km: 2210, rises: 'Kachin State, northern Myanmar', ends: 'Andaman Sea', through: 'Myanmar', places: 'Myitkyina, Mandalay, Bagan',
    know: ['The British writer Rudyard Kipling’s poem Mandalay, about “the road to Mandalay”, helped to make the river famous.', 'Its dolphins sometimes help fishermen, by driving fish towards their nets.'],
  },
  salween: {
    text: 'The Salween is a long, wild river that rises in Tibet and flows through deep gorges in China and Myanmar to the Andaman Sea. It is one of the longest rivers in the world without a large dam across its main stream.',
    stories: [
      ['The bridge that stopped an army', 'In 1942, during the Second World War, Japan conquered Burma, now Myanmar, and its army moved on towards China along the only road. The road crossed the Salween by a bridge at the bottom of a very deep gorge. On 5 May Chinese engineers blew up the bridge just as the first Japanese soldiers arrived. The Japanese could not get any further, and the two armies faced each other across the river for two years. In 1944 Chinese troops crossed on rafts and drove the Japanese back.'],
    ],
    fits: 'In south-west China the Salween, the Mekong and the Yangtze run side by side for a long way, only a few dozen miles apart, separated by high mountains. This area is a World Heritage Site because of its scenery and its wildlife. In Myanmar the river flows through the lands of the Shan, Karenni and Karen peoples, some of whom have fought for decades for the right to govern themselves. It reaches the sea at Mawlamyine. The Irrawaddy is the next great river to the west.',
    km: 3289, rises: 'Tibetan Plateau', ends: 'Andaman Sea, at Mawlamyine', through: 'China, Myanmar and Thailand', places: 'Hpa-an, Mawlamyine',
    know: ['In China it is called the Nu, which means “angry river”.'],
  },
  amur: {
    text: 'The Amur is one of the ten longest rivers in the world. For more than 1,000 miles it forms the border between Russia and China. It then turns north through Russia and reaches the Pacific Ocean opposite the island of Sakhalin.',
    stories: [
      ['The border war of 1969', 'Russia took the land north of the Amur from China in the 1850s, when China was weak, and the Chinese never forgot it. In the 1960s the Soviet Union and China, both Communist countries, became enemies. In March 1969 their soldiers fought over Zhenbao, a small empty island in the Ussuri, a river that joins the Amur. Dozens were killed, and people feared a nuclear war. The danger helped to persuade China to improve its relations with the United States. The last part of the border was agreed in 2008.'],
    ],
    fits: 'The Chinese name for the Amur is Heilongjiang, which means “black dragon river”, and a province of China is named after it. Khabarovsk is the largest Russian city on it. Russia and China are friendly again, and in 2022 the first road bridge between them across the river was opened. The kaluga, a kind of sturgeon that can weigh a tonne, lives in the Amur. The other great rivers of Siberia, such as the Lena, flow north to the Arctic Ocean instead.',
    km: 2824, rises: 'Where the Shilka and Argun meet', ends: 'Strait of Tartary, opposite Sakhalin', through: 'China and Russia', places: 'Blagoveshchensk, Khabarovsk, Komsomolsk-on-Amur',
    know: ['Two of the world’s rarest big cats, the Amur leopard and the Amur tiger, are named after it.'],
  },
  pearl: {
    text: 'The Pearl River is formed by several rivers that meet in the south of China, near the city of Guangzhou. Its delta includes Hong Kong, Shenzhen and Macau, and is one of the largest city areas in the world.',
    stories: [
      ['The Opium Wars', 'In the early 1800s foreigners were allowed to trade with China only at Guangzhou, which they called Canton. British merchants bought huge amounts of tea there. The Chinese wanted little that Britain made, so the merchants paid with opium, an addictive drug, from India. In 1839 a Chinese official, Lin Zexu, destroyed more than 20,000 chests of it. Britain sent warships, and won the war that followed. China had to open more ports and hand over the island of Hong Kong, which Britain ruled until 1997.'],
      ['The city that grew from fishing villages', 'In 1980 Shenzhen was a small market town near the mouth of the river, surrounded by fishing villages and rice fields. China’s leader, Deng Xiaoping, chose it as a place to test new ideas. Foreign companies were allowed to build factories there, which was forbidden in most of the country. It worked so well that the rest of China followed. Shenzhen now has about 18 million people. Many of the world’s phones and drones are made there.'],
    ],
    fits: 'Three main rivers feed the Pearl: the West, the North and the East. Among China’s rivers only the Yangtze carries more water. People from the delta were the first Chinese to move abroad in large numbers, in the 1800s, to work in places such as California and Australia. That is why the early Chinatowns served mostly Cantonese food, the cooking of this area. Since 2018 a series of bridges and tunnels 34 miles long has crossed the mouth of the river, between Hong Kong and Macau.',
    km: 2272, rises: 'Yunnan, southern China', ends: 'South China Sea', through: 'China', places: 'Guangzhou, Shenzhen, Macau, Hong Kong',
    know: ['The river is said to be named after the pearl-coloured shells on its bed at Guangzhou.'],
  },
  'red-asia': {
    text: 'The Red River rises in southern China and flows through the north of Vietnam, past Hanoi, the capital, to the Gulf of Tonkin. It carries a lot of reddish-brown mud, which gives it its name.',
    stories: [
      ['The Lake of the Returned Sword', 'This is a famous legend in Hanoi. In the early 1400s China ruled Vietnam. A leader called Lê Lợi was given a magic sword by the Dragon King, and with it he drove the Chinese out and became emperor. Later he was in a boat on a lake in Hanoi, a lake that the Red River had left behind, when a golden turtle rose from the water and asked for the sword back. He returned it. The lake is still called Hoàn Kiếm, “the returned sword”. A real giant turtle lived there until it died in 2016.'],
    ],
    fits: 'The delta of the Red River is where the Vietnamese people and their first kingdoms began. They spread south to the Mekong delta, the country’s other great river, many hundreds of years later. A huge system of banks protects the fields and cities from floods. The Long Biên Bridge in Hanoi was built by the French, who then ruled the country, and opened in 1902. American planes bombed it many times during the Vietnam War, and it was repaired each time.',
    km: 1149, rises: 'Yunnan, southern China', ends: 'Gulf of Tonkin', through: 'China and Vietnam', places: 'Lào Cai, Hanoi',
    remember: 'There is another Red River in the United States, on the border between Texas and Oklahoma.',
  },
  'chao-phraya': {
    text: 'The Chao Phraya is the main river of Thailand. It begins where two rivers, the Ping and the Nan, meet at Nakhon Sawan. It flows south past the old capital, Ayutthaya, and through the present one, Bangkok, to the Gulf of Thailand.',
    stories: [
      ['King Taksin and the start of Bangkok', 'In 1767 an army from Burma destroyed Ayutthaya, which had been the capital of Thailand, then called Siam, for more than 400 years. A general called Taksin escaped, drove the Burmese out and became king. He made his capital further down the river, near a temple now called Wat Arun, the Temple of Dawn. In his last years he was said to have gone mad. In 1782 he was put to death, and another general took the throne. The new king moved the capital across the river and founded Bangkok. His family still reigns today.'],
    ],
    fits: 'The river’s wide, flat plain grows most of Thailand’s rice, and Thailand is one of the largest exporters of rice in the world. Bangkok used to have so many canals that visitors called it the Venice of the East, but most have been filled in to make roads. In 2011 floods covered large parts of the plain and the city for months, and more than 800 people died across the country. The bridge in the film The Bridge on the River Kwai is on a different river, further west.',
    km: 372, rises: 'Nakhon Sawan, where the Ping and Nan meet', ends: 'Gulf of Thailand', through: 'Thailand', places: 'Ayutthaya, Bangkok',
    know: ['The Grand Palace, once the home of the Thai kings, stands on the opposite bank from the Temple of Dawn.'],
  },
  euphrates: {
    text: 'The Euphrates is the longest river in western Asia. It rises in Türkiye and flows through Syria and Iraq, where it joins the Tigris before reaching the Persian Gulf. The land between the two rivers was called Mesopotamia, and the world’s first cities were built there.',
    stories: [
      ['Babylon', 'Babylon, on the Euphrates in what is now Iraq, was one of the greatest cities of the ancient world. Around 600 BC King Nebuchadnezzar II gave it huge walls and a gate covered with blue tiles and pictures of dragons and bulls. That gate has been rebuilt in a museum in Berlin. He is also said to have built the Hanging Gardens, one of the Seven Wonders of the World, but no one has found proof that they existed. He destroyed Jerusalem and took many of its Jewish people to Babylon as prisoners, a story told in the Bible.'],
      ['The edge of the Roman Empire', 'For about 700 years the Euphrates was the border between the Romans and the empires of Persia, now Iran. In 53 BC Crassus, the richest man in Rome, crossed it with an army of around 40,000 men, hoping to win fame. At Carrhae a much smaller army of Parthians, the rulers of Persia at the time, surrounded the Romans on horseback and shot arrows at them until they were beaten. Crassus was killed. It was one of the worst defeats that Rome ever suffered.'],
    ],
    fits: 'Farming began near the upper Euphrates more than 10,000 years ago, and wheat is one of the plants first grown there. The river is mentioned in the Bible as one of the four rivers of the Garden of Eden. Near its end it runs through wide marshes, where people live on islands made of reeds. In the 1990s the Iraqi dictator Saddam Hussein drained most of them to punish the people, but they have been partly filled again. Dams in Türkiye and Syria now hold back a large part of the water, and Iraq often runs short.',
    km: 2800, rises: 'Eastern Türkiye', ends: 'Shatt al-Arab, then the Persian Gulf', through: 'Türkiye, Syria and Iraq', places: 'Raqqa, Ramadi, Fallujah',
    remember: 'On a map the Euphrates is on the left (west) and the Tigris is on the right (east). E comes before T in the alphabet.',
  },
  tigris: {
    text: 'The Tigris rises in Türkiye and flows through Iraq, past the cities of Mosul and Baghdad. It joins the Euphrates just before the Persian Gulf. The land between the two rivers was called Mesopotamia, and some of the first cities, writing and laws come from there.',
    stories: [
      ['The library of Nineveh', 'Nineveh, beside the Tigris at what is now Mosul, was the capital of the Assyrian Empire. In the 600s BC King Ashurbanipal collected a huge library there. The books were clay tablets with writing pressed into them. When enemies burned the city in 612 BC, the fire baked the clay hard and preserved it. In 1872 George Smith, who worked at the British Museum in London, read one of the tablets and found a story of a great flood, very like Noah’s in the Bible but older. It is part of the Epic of Gilgamesh.'],
      ['Baghdad, the centre of learning', 'In 762 the caliph al-Mansur, the ruler of the Muslim world, founded Baghdad beside the Tigris. It soon became one of the largest cities on Earth. Scholars there translated books from Greek, Persian and Indian languages into Arabic, and made discoveries in mathematics, medicine and astronomy. The word “algebra” comes from the title of a book written there. In 1258 a Mongol army captured the city and killed a large number of its people. It was said that the river ran black with ink from all the books thrown into it.'],
    ],
    fits: 'The Tigris is shorter and faster than the Euphrates, but it carries more water. In 401 BC an army of about ten thousand Greek soldiers, stranded in Persia after the prince who hired them was killed, marched home along it. One of them, Xenophon, wrote a famous book about the journey. Today dams in Türkiye, Iran and Iraq take much of the water. In 2020 a new lake behind a Turkish dam covered most of Hasankeyf, an ancient town on the river.',
    km: 1900, rises: 'Taurus Mountains, Türkiye', ends: 'Shatt al-Arab, then the Persian Gulf', through: 'Türkiye, Syria and Iraq', places: 'Diyarbakır, Mosul, Baghdad',
    remember: 'On a map the Tigris is the river on the right (east), and the Euphrates is on the left (west).',
  },
  'syr-darya': {
    text: 'The Syr Darya is one of the two great rivers of Central Asia. It rises in the Tian Shan mountains and flows through Uzbekistan and Kazakhstan to the Aral Sea. So much of its water is used to grow cotton that the sea has largely dried up.',
    stories: [
      ['The killing that brought the Mongols', 'In 1218 Genghis Khan, the ruler of the Mongols, sent a large group of merchants to the city of Otrar, on the Syr Darya. The city belonged to the shah of Khwarazm, a powerful Muslim ruler. Its governor accused the merchants of being spies, took their goods and killed them. When Genghis Khan sent ambassadors to complain, the shah had one of them killed too. The Mongols then invaded. They destroyed Otrar, Bukhara and Samarkand, ended the shah’s empire, and went on to conquer a large part of Asia.'],
    ],
    fits: 'The river waters the Fergana valley, the most crowded and fertile part of Central Asia. Further down it runs along the edge of a desert, past Baikonur, the base from which Yuri Gagarin became the first person in space in 1961. The ancient Greeks called the river the Jaxartes, and Alexander the Great founded a city beside it. In 2005 Kazakhstan finished a dam that keeps the water in the northern part of the Aral Sea, and fish have returned there. The other great river of the region, the Amu Darya, is to the south.',
    km: 2256, rises: 'Fergana Valley, Uzbekistan', ends: 'North Aral Sea', through: 'Kyrgyzstan, Uzbekistan, Tajikistan and Kazakhstan', places: 'Khujand, Kyzylorda',
  },
  'amu-darya': {
    text: 'The Amu Darya is one of the two great rivers of Central Asia. It rises in the Pamir Mountains and forms much of the northern border of Afghanistan. It used to flow into the Aral Sea, but since the 1960s most of its water has been taken to grow cotton, and it dries up in the desert.',
    stories: [
      ['Rustum and Sohrab', 'This story comes from the Shahnameh, or Book of Kings, the great national poem of Iran, written around 1000. Rustum is the strongest hero in Persia. He meets a brave young warrior called Sohrab, who is fighting on the other side, and after a long fight he wounds him badly. As Sohrab lies dying he shows a bracelet that proves he is Rustum’s own son, whom Rustum has never met. In 1853 the English poet Matthew Arnold retold the story in a poem set beside the Amu Darya, which he called the Oxus.'],
    ],
    fits: 'The ancient Greeks and Romans called the river the Oxus. Great cities on the Silk Road, the trade route between China and the West, stood in the land north of it, including Bukhara and Samarkand. The Soviet Union began digging the Karakum Canal in 1954 to take the water across the desert to Turkmenistan, and much of it leaks away. As a result the Aral Sea, once the fourth-largest lake in the world, has almost gone. Since 2022 the Taliban government of Afghanistan has been digging another large canal. The Syr Darya is the region’s other great river, to the north.',
    km: 2400, rises: 'Pamir Mountains', ends: 'Aral Sea, though it now dries up first', through: 'Tajikistan, Afghanistan, Turkmenistan and Uzbekistan', places: 'Termez, Urgench, Nukus',
    know: ['In February 1989 the last Soviet soldiers to leave Afghanistan, after a war of nine years, crossed a bridge over the river.', 'The Oxus Treasure, a collection of Persian gold and silver about 2,400 years old, was found beside the river around 1877. It is in the British Museum.'],
  },
  irtysh: {
    text: 'The Irtysh rises in the Altai Mountains of China and flows through Kazakhstan and western Siberia, in Russia. It joins the River Ob. It is actually longer than the Ob above the place where they meet, and together they form one of the longest river systems in the world.',
    stories: [
      ['The death of Yermak', 'Yermak was a leader of the Cossacks, Russian soldiers and adventurers, and he began Russia’s conquest of Siberia. In the early 1580s he and a few hundred men defeated Kuchum Khan, the Muslim ruler of western Siberia. In August 1585 Kuchum’s men attacked Yermak’s camp beside the Irtysh at night. A legend says that he tried to swim to a boat and was pulled under by the heavy armour that the Russian tsar had given him. Within about 60 years the Russians had crossed Siberia and reached the Pacific Ocean.'],
    ],
    fits: 'Tobolsk, on a cliff above the river, was the first capital of Russian Siberia. The last tsar, Nicholas II, and his family were held there after the revolution of 1917, before they were taken away and shot. The writer Fyodor Dostoevsky spent four years in a prison camp further up the river at Omsk, for belonging to a group that discussed banned books. He used the experience in his writing. China now takes water from the upper part for its dry western regions, which worries Kazakhstan and Russia.',
    km: 4248, rises: 'Altai Mountains, China', ends: 'Ob, at Khanty-Mansiysk', through: 'China, Kazakhstan and Russia', places: 'Pavlodar, Omsk, Tobolsk',
  },
  ural: {
    text: 'The Ural River rises in the Ural Mountains in Russia and flows south through Kazakhstan to the Caspian Sea. It is usually counted as part of the border between Europe and Asia, so cities such as Atyrau and Orenburg are partly in each.',
    stories: [
      ['Pugachev’s rebellion', 'In 1773 a Cossack soldier called Yemelyan Pugachev appeared beside this river, which was then called the Yaik. He claimed to be Tsar Peter III, who had in fact been murdered 11 years before. Most ordinary Russians then were serfs, people who belonged to their landlords. Pugachev promised them land and freedom, and huge numbers joined him. It took Empress Catherine the Great more than a year to defeat them. He was executed in Moscow in 1775. Catherine changed the river’s name to the Ural, so that the rebellion would be forgotten.'],
    ],
    fits: 'If it is counted as a European river, the Ural is the third-longest in Europe, after the Volga and the Danube. Near its start is Magnitogorsk, a city built around a giant steelworks in the 1930s. There are no large dams on its lower part, which is unusual. Sturgeon, the fish whose eggs are sold as caviar, can still swim up from the Caspian Sea to breed. In recent years the river has been low. In April 2024, though, it had its worst flood in decades, and a dam burst in the Russian city of Orsk.',
    km: 2428, rises: 'Ural Mountains', ends: 'Caspian Sea', through: 'Russia and Kazakhstan', places: 'Magnitogorsk, Orenburg, Oral, Atyrau',
  },
  godavari: {
    text: 'The Godavari is the second-longest river in India, after the Ganges. It rises near the west coast, not far from Mumbai, but flows about 900 miles east, right across the country, to the Bay of Bengal.',
    stories: [
      ['Rama and Sita by the river', 'The Ramayana is one of the two great epic poems of Hinduism. In it Prince Rama is sent away from his kingdom for 14 years, and lives in a forest near the Godavari with his wife, Sita, and his brother Lakshmana. Ravana, a demon king with ten heads, uses a golden deer to lure Rama away, and then carries Sita off to his island, Lanka. The rest of the story tells how Rama rescues her with the help of an army of monkeys. The place is said to be at Nashik, where pilgrims still come to bathe.'],
    ],
    fits: 'Every 12 years Nashik, near the source, holds a Kumbh Mela, a huge festival at which millions of Hindus bathe in the river. In the 1840s and 1850s the British engineer Arthur Cotton built a long, low dam near the river’s mouth, to send water to the fields. It ended the famines in the area, and local people still honour him. The Ajanta Caves, Buddhist temples cut into the rock with paintings up to 2,000 years old, are in the area that the river drains. The Krishna, another large river, flows to the south of it.',
    km: 1465, rises: 'Western Ghats, near Nashik', ends: 'Bay of Bengal', through: 'India', places: 'Nashik, Nanded, Rajahmundry',
    know: ['It is sometimes called the Ganges of the South.'],
  },
  krishna: {
    text: 'The Krishna is one of the longest rivers in southern India. It rises in the hills near the west coast, close to the hill town of Mahabaleshwar, and flows east right across the country to the Bay of Bengal.',
    stories: [
      ['The diamond mines', 'Until the 1720s nearly all the world’s diamonds came from India, and the most famous mines were beside the Krishna. The Koh-i-Noor, one of the largest diamonds in the world, probably came from here, and it is now among the British Crown Jewels. In the 1600s a French merchant, Jean-Baptiste Tavernier, visited the mines at Kollur and wrote that 60,000 people worked there. He bought a large blue diamond and sold it to King Louis XIV of France. It was later cut again and is now the Hope Diamond, in a museum in Washington.'],
    ],
    fits: 'From the 1300s to the 1500s two powers fought each other across the Krishna: the Hindu empire of Vijayanagara to the south, and Muslim sultans to the north. In 1565 the sultans joined together and destroyed the city of Vijayanagara. Its ruins, at Hampi, are a World Heritage Site beside the Tungabhadra, a river that joins the Krishna. Dams now supply water and power to millions of people, including the city of Hyderabad, and in dry years very little water reaches the sea. The Godavari, India’s second-longest river, is just to the north.',
    km: 1400, rises: 'Western Ghats, near Mahabaleshwar', ends: 'Bay of Bengal', through: 'India', places: 'Sangli, Vijayawada',
    know: ['Krishna is also the name of one of the most popular Hindu gods.'],
  },
  tarim: {
    text: 'The Tarim is a river in the far west of China. It never reaches the sea. It flows round the northern edge of the Taklamakan Desert, one of the largest sandy deserts in the world, and dries up there.',
    stories: [
      ['The lost city of Loulan', 'In March 1900 the Swedish explorer Sven Hedin was crossing the desert near the end of the Tarim. One of his men went back to look for a spade that they had left behind, and in a sandstorm he came across carved wooden beams sticking out of the sand. They belonged to Loulan, a trading town on the Silk Road, the ancient route between China and the West. It had been abandoned in the 300s, probably because the river changed its course and left it without water. The dry air had preserved wood, cloth and even letters.'],
    ],
    fits: 'Snow and ice melting in the high mountains round the desert feed the river. In ancient times Silk Road traders went round the desert from one oasis to the next, because crossing it was too dangerous. The area is part of Xinjiang, the home of the Uyghurs, a mostly Muslim people. Since 2017 China has held a very large number of them, perhaps a million or more, in camps. China says that these were training centres. Many governments and human rights groups have condemned them.',
    km: 1321, rises: 'Where the Yarkand, Aksu and Hotan meet', ends: 'Dries up in the desert', through: 'China', places: 'Near Aksu',
  },
  jordan: {
    text: 'The Jordan is a small river with great importance in three religions. It flows south through the Sea of Galilee to the Dead Sea, whose shore is the lowest place on dry land. It separates the country of Jordan from Israel and the West Bank.',
    stories: [
      ['The river in the Bible', 'In the Hebrew Bible, which Christians call the Old Testament, the people of Israel escape from slavery in Egypt and wander in the desert for 40 years. Joshua then leads them across the Jordan into the land that God has promised them, and the water stops flowing to let them pass. In the New Testament a preacher called John the Baptist baptises Jesus in the river. Baptism, a ceremony with water, is how people still become Christians. Many pilgrims come to the river to be baptised.'],
    ],
    fits: 'The Jordan rises on the slopes of Mount Hermon, where Lebanon, Syria and Israel meet. In only about 100 miles, as the crow flies, it drops to more than 400 metres below the level of the ocean. Israel, Jordan and Syria take most of its water for farms and cities. What is left in the lower part is often shallow and dirty. Because so little water arrives, the level of the Dead Sea is falling by about a metre every year. Since the war of 1967 Israel has occupied the West Bank, on the river’s western side.',
    km: 251, rises: 'Slopes of Mount Hermon', ends: 'Dead Sea', through: 'Israel, Jordan, Syria and the West Bank', places: 'The Sea of Galilee, near Jericho',
  },
  yamuna: {
    text: 'The Yamuna is a river in northern India. It rises in the Himalayas, flows through Delhi and past the Taj Mahal at Agra, and joins the Ganges at the city of Prayagraj.',
    stories: [
      ['The Taj Mahal', 'In 1631 Mumtaz Mahal, the favourite wife of Shah Jahan, died while giving birth to their 14th child. He was the emperor of the Mughals, the Muslim family who ruled most of India. He was heartbroken, and built a tomb of white marble for her beside the Yamuna at Agra. About 20,000 people worked on it for more than 20 years. In 1658 one of his sons seized power and locked him up in the fort at Agra. From there he could see the Taj Mahal until he died eight years later. He is buried beside his wife.'],
    ],
    fits: 'The Yamuna runs beside the Ganges for hundreds of miles, and the fertile land between them has been the centre of power in northern India for much of its history. Delhi, on its bank, has been the capital of many empires and is now the capital of India. Hindus worship the river as a goddess, and the god Krishna is said to have grown up beside it. Below Delhi it is one of the most polluted rivers in the world. White foam from sewage and factory waste often covers it.',
    km: 1376, rises: 'Yamunotri Glacier, in the Himalayas', ends: 'Ganges, at Prayagraj', through: 'India', places: 'Delhi, Mathura, Agra',
    know: ['The Kumbh Mela, the largest gathering of people in the world, is held at Prayagraj, where the Yamuna and the Ganges meet. Hundreds of millions of visits were counted there in early 2025.'],
  },
  han: {
    text: 'The Han is the river of Seoul, the capital of South Korea. It is formed by two branches that meet just above the city. It is about half a mile wide there, and reaches the Yellow Sea beside the border with North Korea.',
    stories: [
      ['Seoul and the Korean War', 'On 25 June 1950 North Korea invaded South Korea, and within three days its army had reached Seoul. The South Korean army blew up the main bridge over the Han to slow the enemy down, but it did so too early. Many people were still crossing to escape, and hundreds are thought to have died. The city changed hands four times in nine months and was mostly destroyed. The fighting stopped in 1953, but no peace treaty has been signed. The border is only about 30 miles from the city.'],
    ],
    fits: 'After the war South Korea was one of the poorest countries in the world. Within about 40 years it had become one of the richest, with companies such as Samsung and Hyundai. This is known as the Miracle on the Han River. The river’s banks in Seoul are now long parks, crossed by about 30 bridges, and one of them has a fountain that is lit up at night. A different Han River, in China, joins the Yangtze, and the Han Chinese people are named after a dynasty that took its name from it.',
    km: 508, rises: 'Taebaek Mountains', ends: 'Yellow Sea', through: 'South Korea', places: 'Chungju, Seoul',
  },
  kura: {
    text: 'The Kura is the main river of the South Caucasus, the region between the Black Sea and the Caspian Sea. It rises in north-east Türkiye, flows through Tbilisi, the capital of Georgia, and crosses Azerbaijan to the Caspian Sea.',
    stories: [
      ['How Tbilisi was founded', 'This is the legend of how Georgia’s capital began. In the 400s King Vakhtang was hunting in the forest beside the Kura when his falcon caught a pheasant. Both birds fell into a hot spring, and he found them cooked. He was so pleased with the hot water that he ordered a city to be built there. The name Tbilisi comes from a Georgian word for “warm”. The hot sulphur baths are still used today, in old brick buildings with round domes. The Russian poet Alexander Pushkin visited in 1829 and loved them.'],
    ],
    fits: 'People in Georgia have been making wine for about 8,000 years, longer than anywhere else we know of, and some of the oldest evidence comes from the Kura valley. Near its upper part is Vardzia, a monastery with hundreds of rooms cut into a cliff in the 1100s. The Aras, which forms part of the border with Iran, joins the river in Azerbaijan. In June 2015 a flood on a stream in Tbilisi wrecked the zoo, and a hippopotamus was found walking in the streets.',
    km: 1515, rises: 'Kars, north-east Türkiye', ends: 'Caspian Sea', through: 'Türkiye, Georgia and Azerbaijan', places: 'Gori, Tbilisi, Mingachevir',
    know: ['Georgians call it the Mtkvari.'],
  },
  nile: {
    text: 'The Nile is usually called the longest river in the world, at more than 4,000 miles. It flows north from the lakes of East Africa through Sudan and Egypt to the Mediterranean Sea. Nearly everyone in Egypt lives close to it.',
    stories: [
      ['How the river made ancient Egypt', 'Egypt gets hardly any rain. Every summer the Nile used to flood, because of heavy rain far away in Ethiopia. When the water went down it left a layer of rich black mud, and farmers could grow plenty of food in it. This made ancient Egypt one of the richest and most powerful countries in the world for 3,000 years. Priests measured the height of the flood each year, and the taxes were based on it. The Greek writer Herodotus called Egypt “the gift of the river”.'],
      ['Moving the temples of Abu Simbel', 'In the 1960s Egypt built the Aswan High Dam across the Nile. The lake behind it was going to cover the temples of Abu Simbel, which King Ramesses II had carved out of a cliff more than 3,200 years ago. About 50 countries gave money to save them. Between 1964 and 1968 engineers cut the temples into more than 1,000 huge blocks, moved them to higher ground 65 metres above and put them together again. Twice a year the rising sun still shines right through to the statues at the back.'],
    ],
    fits: 'The Nile has two main branches. The White Nile comes from the area round Lake Victoria, in East Africa, and the Blue Nile comes from Ethiopia. They meet at Khartoum, the capital of Sudan. In the 1800s European explorers competed to find the river’s source. The Amazon carries far more water, and some people think that it is longer too. Ethiopia has built a huge dam on the Blue Nile, which opened in 2025, and Egypt is afraid that it will get less water.',
    km: 7088, rises: 'Lake Victoria and the hills around it', ends: 'Mediterranean Sea', through: 'Uganda, South Sudan, Sudan and Egypt', places: 'Juba, Khartoum, Aswan, Luxor, Cairo',
    know: ['The yearly flood ended when the Aswan High Dam was finished in 1970.'],
  },
  'blue-nile': {
    text: 'The Blue Nile is one of the two rivers that form the Nile. It flows from Lake Tana, in the highlands of Ethiopia, to Khartoum in Sudan, where it meets the White Nile. In the rainy season most of the water that reaches Egypt comes from it.',
    stories: [
      ['James Bruce looks for the source of the Nile', 'Finding where the Nile begins was one of the great puzzles for European explorers. In November 1770 James Bruce, a Scottish traveller, reached a spring in Ethiopia and believed that he had solved it. In fact this was the source of the Blue Nile only, and a Spanish priest, Pedro Páez, had seen it about 150 years earlier. When Bruce came home and described life in Ethiopia, many people in London did not believe him, though most of what he said was later shown to be true.'],
      ['Africa’s largest dam', 'In 2011 Ethiopia began to build a giant dam on the Blue Nile. Egypt was against it, because it depends on the Nile for nearly all its water. Other countries would not lend money, so Ethiopia paid for it itself. Ordinary people gave part of their wages and bought bonds, a kind of loan to the government. It is called the Grand Ethiopian Renaissance Dam, and it opened in September 2025. It is the largest hydroelectric power station in Africa, and it more than doubled the electricity that Ethiopia can produce.'],
    ],
    fits: 'Soon after it leaves Lake Tana the river drops over a wide waterfall that is known locally as the Great Smoke. It then runs through a very deep gorge. The other branch, the White Nile, comes from the lakes further south, and has a steadier flow all year. At Khartoum you can see the two different colours of water side by side. For thousands of years the mud that made Egypt’s fields fertile was soil from Ethiopia, carried down by this river.',
    km: 1450, rises: 'Near Lake Tana, Ethiopia', ends: 'Nile, at Khartoum', through: 'Ethiopia and Sudan', places: 'Bahir Dar, Khartoum',
  },
  congo: {
    text: 'The Congo is the second-longest river in Africa, after the Nile, and only the Amazon carries more water. It flows in a huge curve through the rainforest of central Africa, crosses the equator twice, and reaches the Atlantic Ocean.',
    stories: [
      ['Stanley follows the river to the sea', 'In 1874 nobody in Europe knew where this river went. Henry Morton Stanley, a Welsh-born journalist and explorer, set out from the east coast of Africa with more than 220 people to find out. They carried a boat in pieces. They fought many battles with people along the way, and more than half of the group died or left. In August 1877, after 999 days, he reached the Atlantic. He later worked for King Leopold II of Belgium, who used his discoveries to take over the area.'],
      ['King Leopold and Heart of Darkness', 'From 1885 to 1908 King Leopold II of Belgium owned the land round the Congo as if it were his private property. He made a fortune from ivory and rubber. People who did not collect enough were beaten, killed or had their hands cut off, and millions died from violence, hunger and disease. In 1890 the writer Joseph Conrad worked on a steamboat on the river and was horrified. He based his famous short novel, Heart of Darkness, on what he had seen.'],
    ],
    fits: 'The Congo rainforest is the second largest in the world, after the Amazon. Boats can travel about 1,000 miles along the middle of the river, but a long series of rapids near the coast stops ships from entering from the sea. There are plans to build a dam there, at Inga, that could be the most powerful in the world. The largest rivers to join the Congo are the Ubangi, from the north, and the Kasai, from the south.',
    km: 4700, rises: 'Highlands of north-east Zambia', ends: 'Atlantic Ocean', through: 'DR Congo, Republic of the Congo and Angola', places: 'Kisangani, Kinshasa, Brazzaville',
    know: ['It is the deepest river in the world, more than 200 metres deep in places.', 'Two capital cities, Kinshasa and Brazzaville, face each other across it.'],
  },
  ubangi: {
    text: 'The Ubangi is the largest river to join the Congo from the north. For most of its length it is the border between the Democratic Republic of the Congo and its neighbours, the Central African Republic and the Republic of the Congo.',
    stories: [
      ['How the Ebola virus was discovered', 'In 1976 a deadly disease broke out round the village of Yambuku, in the forest south of the Ubangi. It spread partly because the small hospital there used the same needles again and again. Of 318 people who caught it, 280 died. A flask of blood was sent to a laboratory in Belgium, where Peter Piot and other scientists found a virus that nobody had seen before. They did not want the village to be known for ever because of the disease, so they named it after the Ebola, a small river in the area.'],
    ],
    fits: 'Bangui, the capital of the Central African Republic, stands on the Ubangi. Because the country has no coast and few good roads, boats carry much of what the city needs up the river from Brazzaville and Kinshasa on the Congo. In the dry season the water can be too shallow for them. Lake Chad, further north, has shrunk badly, and for decades there has been a plan to send some of the Ubangi’s water there by canal. It has never been carried out.',
    km: 1120, rises: 'Where the Uele and Mbomou meet', ends: 'Congo', through: 'DR Congo, Central African Republic and Republic of the Congo', places: 'Bangui',
  },
  kasai: {
    text: 'The Kasai rises in Angola and flows through the Democratic Republic of the Congo. It is the largest river to join the Congo from the south, and for part of its way it is the border between the two countries.',
    stories: [
      ['The Kuba kingdom and William Sheppard', 'From the 1600s the Kuba people had a rich, well-organised kingdom near the Kasai, known for its fine cloth and carving. Its capital was closed to outsiders. In 1892 William Sheppard, a black American missionary, became the first person from the West to reach it, and he was welcomed. The area was then controlled by King Leopold II of Belgium, whose agents forced people to collect rubber. In 1899 Sheppard saw 81 hands that had been cut from people who had been killed. His reports helped to end Leopold’s rule.'],
    ],
    fits: 'The Kasai carries about a fifth of the water of the Congo. Hundreds of thousands of people dig for diamonds by hand along the river and its branches. In Angola’s civil war, which lasted from 1975 to 2002, both sides sold diamonds to pay for weapons. In 1960, when the Congo became independent, part of the Kasai region tried for a time to become a separate country. Boats are still the main transport in much of the area, and they are often dangerously overcrowded. The Ubangi is the largest river to join the Congo from the north.',
    km: 2272, rises: 'Central Angola', ends: 'Congo, at Kwamouth', through: 'Angola and DR Congo', places: 'Ilebo',
  },
  niger: {
    text: 'The Niger is the main river of West Africa, and the third-longest in Africa. It rises in Guinea, only 150 miles from the Atlantic Ocean, but flows away from it to the edge of the Sahara. It then turns south and reaches the sea in Nigeria.',
    stories: [
      ['Mungo Park and the direction of the river', 'In the 1790s people in Europe had heard of the Niger but did not know where it began or ended, or even which way it flowed. Mungo Park, a young Scottish doctor, was sent to find out. He was robbed and imprisoned on the way. On 20 July 1796 he saw the river at Ségou, in what is now Mali, and wrote that it was flowing to the east. In 1805 he came back to follow it to the end. He was attacked at Bussa, in Nigeria, and drowned.'],
      ['Finding the end of the river', 'In 1830 two brothers from Cornwall, Richard and John Lander, set out by canoe from Bussa to follow the Niger down to the sea. They were captured and held for ransom on the way. They found that it reaches the Atlantic through a huge delta of many small channels. Sailors had known these for centuries, without realising that they were the mouth of a great river. In the 1950s oil was found in the delta. It has made Nigeria a lot of money, but oil spills have polluted the water and the land.'],
    ],
    fits: 'The cities of Timbuktu and Gao, near the river’s most northerly bend, were centres of rich empires in the Middle Ages. Traders there exchanged gold for salt that was brought across the Sahara by camel. In Mali the river spreads out every year over a huge flat area, where people fish, grow rice and graze cattle. Bamako and Niamey, the capitals of Mali and Niger, are on it. The largest river to join it is the Benue, in Nigeria.',
    km: 4180, rises: 'Guinea Highlands, 150 miles from the sea', ends: 'Atlantic Ocean, at the Gulf of Guinea', through: 'Guinea, Mali, Niger, Benin and Nigeria', places: 'Bamako, Timbuktu, Niamey, Onitsha',
    know: ['Two countries, Niger and Nigeria, are named after it.'],
  },
  benue: {
    text: 'The Benue rises in Cameroon and flows west into Nigeria, where it is the largest river to join the Niger. The two meet at Lokoja, in the middle of the country.',
    stories: [
      ['The journey that showed how to survive malaria', 'In the early 1800s so many Europeans died of malaria in West Africa that it was called the White Man’s Grave. In 1854 William Baikie, a Scottish naval doctor, led an expedition up the Benue in a steamship called the Pleiad. He made his crew take quinine, a medicine made from tree bark, every day. The journey lasted about four months, and not one of them died. After that, many more European traders, missionaries and soldiers travelled into Africa, and by about 1900 they had taken over most of the continent.'],
    ],
    fits: 'On a map the Niger and the Benue form a large Y in the middle of Nigeria, and that Y is shown on the country’s coat of arms. In 1897 a British journalist, Flora Shaw, suggested the name Nigeria for the area. The Benue flows through the Middle Belt, the region between the mainly Muslim north of the country and the mainly Christian south. It is good farmland, known for yams. In recent years farmers and cattle herders have fought there over land, and thousands of people have been killed.',
    km: 1440, rises: 'Adamawa Plateau, Cameroon', ends: 'Niger, at Lokoja', through: 'Cameroon and Nigeria', places: 'Garoua, Yola, Makurdi',
  },
  zambezi: {
    text: 'The Zambezi is the fourth-longest river in Africa, and the largest that flows into the Indian Ocean. It rises in Zambia, forms the border between Zambia and Zimbabwe, and reaches the sea in Mozambique. About half way along is Victoria Falls, one of the largest waterfalls in the world.',
    stories: [
      ['David Livingstone at Victoria Falls', 'David Livingstone was a Scottish missionary and explorer who travelled across southern Africa. On 16 November 1855 local people took him by canoe to an island at the edge of a great waterfall on the Zambezi. They called it Mosi-oa-Tunya, “the smoke that thunders”, because of the noise and the cloud of spray. He named it after Queen Victoria. He wrote that it was so lovely that angels must have looked at it as they flew by. It is more than a mile wide and over 100 metres high.'],
      ['The river god and the Kariba Dam', 'The Tonga people, who live along the Zambezi, believe in a river god called Nyaminyami, who has the body of a snake and the head of a fish. In the 1950s the Kariba Dam was built across the river, and tens of thousands of Tonga had to leave their homes. They said that the god would be angry, because the dam would separate him from his wife. In 1957 and 1958 two enormous floods damaged the unfinished dam, and more than 80 workers died during the building. It was completed in 1959.'],
    ],
    fits: 'The Zambezi flows through or beside six countries. In western Zambia it floods a wide plain every year. The king of the Lozi people then moves to higher ground in a large black and white barge, in a famous ceremony called Kuomboka. The river has some of Africa’s best places to see elephants and hippos. Another large dam, Cahora Bassa, is in Mozambique. The three longer rivers in Africa are the Nile, the Congo and the Niger. The Limpopo is the next large river to the south.',
    km: 2574, rises: 'North-west Zambia', ends: 'Indian Ocean', through: 'Zambia, Angola, Namibia, Botswana, Zimbabwe and Mozambique', places: 'Livingstone, Tete',
    know: ['The lake behind the Kariba Dam is the largest man-made lake in the world by the amount of water it holds.'],
  },
  orange: {
    text: 'The Orange is the longest river in South Africa. It rises in the mountains of Lesotho, near the eastern side of the continent, but flows west for about 1,400 miles to the Atlantic Ocean. The last part of it is the border with Namibia.',
    stories: [
      ['South Africa’s first diamonds', 'In 1867 a shiny stone that a farmer’s children had been playing with, near the Orange River, turned out to be a diamond. It was the first one identified in South Africa. Two years later a shepherd found a much larger one, and a local farmer, Schalk van Niekerk, bought it from him for 500 sheep, ten oxen and a horse. It became known as the Star of South Africa. Thousands of people rushed to the area. Diamonds, and then gold, turned a poor farming country into the richest in Africa.'],
    ],
    fits: 'In the 1830s thousands of Boers, farmers whose families had come from the Netherlands, crossed the river to get away from British rule. They later set up their own country, the Orange Free State. Further west the river runs through dry land and drops over the Augrabies Falls. Over millions of years it has carried diamonds down to the coast, and they are mined on the beaches of Namibia. Its largest branch is the Vaal. Water from its upper part is sent through tunnels to Johannesburg.',
    km: 2432, rises: 'Drakensberg, Lesotho', ends: 'Atlantic Ocean, at Alexander Bay', through: 'Lesotho, South Africa and Namibia', places: 'Upington',
    know: ['It is not named after a colour. A Dutch officer named it in 1779 after the royal family of the Netherlands, the House of Orange.'],
  },
  okavango: {
    text: 'The Okavango is a river in southern Africa that never reaches the sea. It rises in Angola, crosses a narrow strip of Namibia, and spreads out over the sand of the Kalahari Desert in Botswana. There it forms the Okavango Delta, a huge wetland full of wildlife.',
    stories: [
      ['A flood that comes in the dry season', 'Rain falls on the hills of Angola from about November to March. The water then flows so slowly that it takes several months to cross the delta, and the flood is at its highest between June and August. By then it is the dry season in Botswana, and the land all around has no water. Huge numbers of animals come to drink, including elephants, buffalo and antelope, and the lions and wild dogs that hunt them. Some lions there have learned to swim between the islands.'],
    ],
    fits: 'Nearly all the water that enters the delta evaporates or is used by plants. Long ago the river filled a large lake further on. Its dry bed is now the Makgadikgadi Pans, some of the largest salt flats in the world. The San, who used to be called Bushmen, have lived in the area for a very long time. In 2014 the delta became the 1,000th place on the World Heritage list. Most visitors travel through it by dugout canoe or see it from small planes.',
    km: 1700, rises: 'Central Angola', ends: 'Okavango Delta, in the Kalahari', through: 'Angola, Namibia and Botswana', places: 'Menongue, Rundu, Maun',
  },
  limpopo: {
    text: 'The Limpopo flows in a great curve round the north of South Africa. It forms the border with Botswana and then with Zimbabwe, and crosses Mozambique to the Indian Ocean.',
    stories: [
      ['The golden rhinoceros of Mapungubwe', 'From about 1220 to 1290 there was a rich kingdom at Mapungubwe, a flat-topped hill near the place where the Limpopo and Shashe rivers meet. Its people sold gold and ivory to traders from the coast, and bought glass beads from India and dishes from China. In 1932 a farmer and his son climbed the hill and found royal graves. In them was a small rhinoceros made of gold. White South African governments said little about it, because it proved that Africans had built an advanced state long before Europeans arrived.'],
    ],
    fits: 'Many people know the river from one of the Just So Stories by Rudyard Kipling, published in 1902. In it an elephant’s child goes to “the great grey-green, greasy Limpopo River”, where a crocodile pulls his nose until it becomes a trunk. There really are many crocodiles in it. Many people from Zimbabwe cross it to look for work in South Africa, and it is a dangerous journey. In 2000 great floods on the Limpopo and other rivers killed about 700 people in Mozambique. The Zambezi is the next large river to the north.',
    km: 1750, rises: 'Where the Crocodile and Marico meet', ends: 'Indian Ocean', through: 'South Africa, Botswana, Zimbabwe and Mozambique', places: 'Musina, Xai-Xai',
  },
  senegal: {
    text: 'The Senegal is a river in West Africa, on the southern edge of the Sahara. For most of its length it is the border between two countries, Senegal and Mauritania. It reaches the Atlantic Ocean at the old city of Saint-Louis.',
    stories: [
      ['The raft of the Medusa', 'In July 1816 a French warship, the Medusa, was carrying officials to Saint-Louis, which France had just got back from Britain. The captain had hardly been to sea for 20 years, and he ran the ship on to a sandbank. There were not enough lifeboats, so about 150 people were put on a raft, which the boats then abandoned. After 13 days without proper food or water, only 15 were still alive. The French artist Théodore Géricault made a huge painting of them, The Raft of the Medusa, which hangs in the Louvre in Paris.'],
    ],
    fits: 'The country of Senegal is named after the river. Two rivers, the Bafing and the Bakoy, meet in Mali to form it. Saint-Louis, on an island near its mouth, was founded by the French in 1659 and was their first capital in West Africa. The town’s old centre is a World Heritage Site, but the rising sea threatens it. In 1989 a quarrel over grazing land beside the river led to violence between Senegal and Mauritania, and hundreds of people died. The Gambia is the next large river to the south.',
    km: 1086, rises: 'Guinea Highlands', ends: 'Atlantic Ocean, at Saint-Louis', through: 'Mali, Senegal and Mauritania', places: 'Kayes, Saint-Louis',
  },
  volta: {
    text: 'The Volta is the main river of Ghana, in West Africa. Its three branches, the Black, White and Red Volta, come from Burkina Faso. A dam at Akosombo holds the river back and forms Lake Volta, one of the largest man-made lakes in the world.',
    stories: [
      ['The dam that was meant to change Ghana', 'In 1957 Ghana became independent from Britain, and its first leader was Kwame Nkrumah. He wanted electricity to build modern industries, so a large dam was built across the Volta at Akosombo. About 80,000 people from more than 700 villages had to move. Nkrumah opened the dam in January 1966, and a month later the army overthrew him. No man-made lake in the world covers more land than the one behind it. The power station still provides a large part of Ghana’s electricity.'],
    ],
    fits: 'Portuguese sailors named the river in the 1400s. “Volta” means “turn” or “return”, perhaps because it was the place where they turned back for home. Until 1984 Burkina Faso, further north, was called Upper Volta. Its flag was black, white and red, for the three branches of the river. Ghana also sells electricity from the dam to its neighbours, Togo and Benin. When there is too little rain the lake falls, and there are power cuts.',
    km: 1500, rises: 'Burkina Faso', ends: 'Atlantic Ocean, at Ada', through: 'Burkina Faso and Ghana', places: 'Akosombo',
    know: ['Many people live by fishing on Lake Volta. Some of the children who work on the boats have been sold or sent away by poor families, and campaigners are trying to stop this.'],
  },
  chari: {
    text: 'The Chari is a river in central Africa. It rises in the Central African Republic and flows north through Chad to Lake Chad, a large, shallow lake on the edge of the Sahara. It brings nearly all of the lake’s water.',
    stories: [
      ['The battle that founded the capital of Chad', 'In the 1890s a warlord and slave trader from Sudan, Rabih az-Zubayr, ruled a large area round Lake Chad. France wanted the land. In April 1900 three French expeditions, which had set out from Algeria, West Africa and the Congo, met near the place where the Chari and the Logone join. They fought Rabih at Kousséri. Both Rabih and the French commander, François Lamy, were killed, and the French won. They built a fort across the river and named it Fort-Lamy. It is now N’Djamena, the capital of Chad.'],
    ],
    fits: 'Most of the people of Chad live in the south of the country, near the Chari and the Logone, because the north is desert. They grow cotton, millet and rice and catch fish. Lake Chad shrank by about nine tenths between the 1960s and the 1980s, when there was very little rain. It has recovered a little since. There has long been a plan to bring more water to it by canal from the Ubangi, a river further south. In 2022 floods on the Chari covered large parts of N’Djamena.',
    km: 1400, rises: 'Central African Republic', ends: 'Lake Chad', through: 'Central African Republic, Chad and Cameroon', places: 'Sarh, N’Djamena',
  },
  juba: {
    text: 'The Juba is one of the two main rivers of Somalia, in the east of Africa. It rises in the highlands of Ethiopia and flows south to the Indian Ocean near the city of Kismayo.',
    stories: [
      ['The people who escaped from slavery', 'In the 1800s Arab and Somali traders brought tens of thousands of people from what are now Tanzania and Mozambique to work as slaves on farms near the coast of Somalia. Many escaped into the thick forest beside the Juba and built their own villages there. Their descendants are known as the Somali Bantu. They were badly treated and robbed in the civil war that began in 1991, and many fled to camps in Kenya. The United States later accepted more than 12,000 of them, and some settled in the small city of Lewiston, in Maine.'],
    ],
    fits: 'The land between the Juba and the Shebelle, Somalia’s other main river, is the best farmland in the country, and grows maize, bananas and sesame. In colonial times the Juba was the border between Italian and British territory, until Britain gave Italy the land on the western side in 1925. Since about 2008 Al-Shabaab, an extremist armed group, has controlled much of the valley. The Shebelle runs towards the Juba, but it usually dries up before the two can meet.',
    km: 1634, rises: 'Ethiopian Highlands', ends: 'Indian Ocean, near Kismayo', through: 'Ethiopia and Somalia', places: 'Dolo, Kismayo',
    remember: 'Do not confuse it with Juba, the capital city of South Sudan. That city is on a different river, the White Nile.',
  },
  shebelle: {
    text: 'The Shebelle rises in the highlands of Ethiopia and flows into Somalia, in the east of Africa. It comes close to the Indian Ocean near Mogadishu, the capital, but turns and runs beside the coast. In most years it dries up in swamps and sand.',
    stories: [
      ['The Italian duke who settled by the river', 'Luigi Amedeo, the Duke of the Abruzzi, was a member of the Italian royal family and a famous mountaineer and explorer. In 1920, when Italy ruled this part of Somalia, he founded a large farming settlement beside the Shebelle. He dug canals and grew cotton, sugar and bananas. In 1928 he led an expedition to find the river’s source in Ethiopia. When he was dying in 1933 he chose to return there, and he was buried in the village. It is now called Jowhar.'],
    ],
    fits: 'Much of the food for Mogadishu comes from fields watered by the Shebelle. The river can bring disaster as well. From 2020 to 2023 the area had its worst drought in 40 years. In May 2023 heavy rain in Ethiopia made the river burst its banks, and nearly all the people of the town of Beledweyne had to leave. Its neighbour, the Juba, is Somalia’s other main river, and always has more water. In very wet years the Shebelle flows far enough to join it.',
    km: 1820, rises: 'Ethiopian Highlands', ends: 'Dries up near the Juba, in Somalia', through: 'Ethiopia and Somalia', places: 'Gode, Beledweyne',
    know: ['Its name means “place of leopards” in Somali.'],
  },
  gambia: {
    text: 'The Gambia is a river in West Africa, and it gives its name to a country. The Gambia, the smallest country on mainland Africa, is little more than the river and a narrow strip of land on each side.',
    stories: [
      ['Roots and Kunta Kinte', 'In 1976 the American writer Alex Haley published Roots, a book about seven generations of his family. It begins with Kunta Kinte, a young man from the village of Juffureh, on the Gambia, who was captured in 1767 and sold into slavery in America. Haley said that he had traced his ancestor through family stories and through a storyteller in the village. The television series that followed in 1977 was watched by about 130 million Americans. Historians later found that parts of the story were invented or wrong, but it changed how many people thought about slavery.'],
    ],
    fits: 'The Gambia rises in Guinea and crosses Senegal before it enters the country named after it. Large ships can sail more than 100 miles up it, which is rare in West Africa. That is why Europeans fought over it. They used a fort on a small island near its mouth, now called Kunta Kinteh Island, to hold enslaved people before they were shipped to America. The British kept the river, while the French took the land all round it, and this explains the country’s strange shape. The Senegal is the next large river to the north.',
    km: 1120, rises: 'Fouta Djallon, Guinea', ends: 'Atlantic Ocean, at Banjul', through: 'Guinea, Senegal and The Gambia', places: 'Banjul',
    know: ['The first bridge across the main river in The Gambia, the Senegambia Bridge, opened in January 2019. Before then people had to use ferries.'],
  },
  vaal: {
    text: 'The Vaal is a river in South Africa, and the largest to join the Orange. It rises in the east of the country and flows south-west. It supplies most of the water for Johannesburg, the largest city.',
    stories: [
      ['The peace that ended the Boer War', 'From 1899 to 1902 Britain fought the Boers, farmers of mostly Dutch descent who had set up two independent republics here. To defeat them the British burned farms and moved families into camps, where about 28,000 Boers, most of them children, died of disease. At least 14,000 black Africans died in separate camps. In May 1902 Boer leaders met at Vereeniging, on the Vaal, and agreed to end the war. The treaty put off the question of whether black people should be allowed to vote. They did not all get the vote until 1994.'],
    ],
    fits: 'The Boers who crossed the Vaal in the 1830s and 1840s called the land beyond it the Transvaal, which means “across the Vaal”. In 1886 the richest gold field in the world was found there, and Johannesburg grew up almost at once. It is one of the few very large cities that is not on a river, a lake or the coast, so its water has to be pumped from the Vaal. More comes by tunnel from the mountains of Lesotho. Sewage from towns along the river has badly polluted it in recent years.',
    km: 1458, rises: 'Near Breyten, Mpumalanga', ends: 'Orange, near Douglas', through: 'South Africa', places: 'Vereeniging, near Johannesburg',
    know: ['In March 1960 police shot dead 69 people at Sharpeville, a township near Vereeniging. They had been protesting against apartheid, the system that separated people by race.'],
  },
  mississippi: {
    text: 'The Mississippi is the main river of the United States. It flows from Minnesota, in the north, down the middle of the country to the Gulf of Mexico near New Orleans. It forms part of the border of ten states.',
    stories: [
      ['Mark Twain and the steamboats', 'In the 1800s hundreds of steamboats carried people, cotton and other goods along the Mississippi. In the 1850s a young man called Samuel Clemens trained as a pilot, the person who steers the boat, and had to learn every bend and sandbank. When the water was just deep enough, the crew called out “mark twain”, which means two fathoms, or about 3.7 metres. He later used it as his pen name. His novel Adventures of Huckleberry Finn is about a boy and Jim, a man escaping from slavery, who travel down the river on a raft.'],
      ['The great flood of 1927', 'In the spring of 1927 the Mississippi broke its banks in 145 places, after months of rain. The water covered an area almost as big as Scotland, and more than 600,000 people lost their homes. Most of them were black farm workers. Many were forced to work on the banks and were kept in camps, while white families were taken to safety. Afterwards large numbers moved to northern cities such as Chicago. The government took charge of flood control, and built the longest system of banks in the world.'],
    ],
    fits: 'The Mississippi drains all or part of 31 states, nearly all the land between the Rocky Mountains and the Appalachians. About 1,000 years ago one of the largest cities in North America, Cahokia, stood near it. France sold the western side of the valley to the United States in 1803, in what is called the Louisiana Purchase, and it doubled the size of the country. The largest rivers to join it are the Missouri and the Ohio. In 2005 Hurricane Katrina broke the flood walls of New Orleans, near its mouth, and more than 1,300 people died.',
    km: 3766, rises: 'Lake Itasca, Minnesota', ends: 'Gulf of Mexico', through: 'United States', places: 'Minneapolis, St Louis, Memphis, New Orleans',
    know: ['Together with the Missouri it is the longest river system in North America, and the fourth-longest in the world.'],
    remember: 'A way to remember the spelling is to say it in pieces: Miss, iss, ipp, i.',
  },
  missouri: {
    text: 'The Missouri is the longest river in North America. It rises in the Rocky Mountains of Montana and flows east and south for more than 2,300 miles. It joins the Mississippi near St Louis.',
    stories: [
      ['Lewis and Clark cross the continent', 'In 1803 the United States bought a huge area of land west of the Mississippi from France. President Thomas Jefferson sent an expedition to explore it and look for a route to the Pacific Ocean. In May 1804 Meriwether Lewis and William Clark set off up the Missouri with about 40 men. A young Shoshone woman, Sacagawea, joined them with her baby, and helped them to find food and to talk to Native Americans. They reached the Pacific in November 1805. They came home the next year, and only one man had died.'],
    ],
    fits: 'The Missouri was the main road to the American West. Fur traders used it first, and later families set out from towns beside it in covered wagons for Oregon and California. After 1944 the government built five large dams on the middle part of the river. They control floods and make electricity, but the lakes covered land belonging to several Native American nations, who were paid very little for it. The river is only slightly longer than the Mississippi, which carries its water on to the sea.',
    km: 3734, rises: 'Rocky Mountains, Montana', ends: 'Mississippi, at St Louis', through: 'United States', places: 'Bismarck, Omaha, Kansas City',
    know: ['It is nicknamed the Big Muddy, because of all the soil it carries.'],
  },
  ohio: {
    text: 'The Ohio is a large river in the eastern United States. It begins at Pittsburgh, where two rivers, the Allegheny and the Monongahela, meet. It flows south-west for almost 1,000 miles to join the Mississippi at Cairo, Illinois.',
    stories: [
      ['The river between slavery and freedom', 'Before the American Civil War slavery was legal in the states south of the Ohio, such as Kentucky, and banned in the states to the north. Thousands of enslaved people escaped by crossing it, with the help of a secret network of people and safe houses called the Underground Railroad. One winter a woman carrying her child crossed on the breaking ice near Ripley, Ohio. The writer Harriet Beecher Stowe heard the story and used it in Uncle Tom’s Cabin. Published in 1852, it turned millions of readers against slavery.'],
    ],
    fits: 'In 1754 Britain and France went to war over the land where the Ohio begins, and a young George Washington led some of the first soldiers. After the United States became independent, settlers floated down the river on flat boats to find land in Kentucky and Ohio. Large industrial cities grew beside it, including Pittsburgh, known for steel, Cincinnati and Louisville. The Tennessee is the largest river to join it. Where the Ohio meets the Mississippi, it is actually the bigger of the two.',
    km: 1579, rises: 'Pittsburgh, where the Allegheny and Monongahela meet', ends: 'Mississippi, at Cairo, Illinois', through: 'United States', places: 'Pittsburgh, Cincinnati, Louisville',
  },
  arkansas: {
    text: 'The Arkansas rises in the Rocky Mountains of Colorado and flows south-east through Kansas and Oklahoma. It crosses the state of Arkansas to join the Mississippi. It is the second-longest river to do so, after the Missouri.',
    stories: [
      ['The Little Rock Nine', 'Little Rock, on the river, is the capital of the state of Arkansas. In the southern United States black and white children used to go to separate schools. In 1954 the Supreme Court said that this was illegal. In September 1957 nine black teenagers tried to start at Central High School, and the state’s governor sent soldiers to keep them out. One of them, Elizabeth Eckford, had to walk alone through a screaming crowd. President Eisenhower then sent the army to protect the nine students, and they went to their lessons.'],
    ],
    fits: 'Near its start the river runs through the Royal Gorge, a narrow canyon about 300 metres deep. In the early 1800s part of it was the border between the United States and Spanish, later Mexican, land. The Santa Fe Trail, a trade route to the south-west, followed it. In the 1830s the American government forced the Cherokee and other Native American peoples to leave their homes in the east and move to land near it. Thousands died on the way, and the journey is known as the Trail of Tears.',
    km: 2364, rises: 'Rocky Mountains, near Leadville, Colorado', ends: 'Mississippi', through: 'United States', places: 'Pueblo, Wichita, Tulsa, Little Rock',
    remember: 'The state is pronounced AR-kan-saw. In Kansas many people say the river’s name as ar-KAN-zus.',
  },
  mackenzie: {
    text: 'The Mackenzie is the longest river in Canada. It flows from Great Slave Lake, in the Northwest Territories, to the Arctic Ocean. The rivers that feed it drain about a fifth of the country.',
    stories: [
      ['Alexander Mackenzie reaches the wrong ocean', 'Alexander Mackenzie was a young Scottish fur trader who wanted to find a river route from the middle of Canada to the Pacific Ocean. In June 1789 he set out by canoe with a small group, including a Chipewyan guide known as the English Chief. They travelled down a great river for weeks. In July they saw whales and realised that they had reached the Arctic Ocean, not the Pacific. The river was later named after him. In 1793 he tried again by another route, and he did reach the Pacific.'],
    ],
    fits: 'The Dene people, who have always lived along the river, call it Dehcho, which means “big river”. It is frozen for more than half the year, and in winter trucks drive on parts of the ice. Oil was found beside it at Norman Wells in 1920. In the 1970s there was a plan to build a gas pipeline down the valley. A judge, Thomas Berger, visited all the villages to hear what people thought, and because of his report it was put off. The longest rivers that feed the Mackenzie are the Peace and the Athabasca. The Yukon is to the west, over the mountains.',
    km: 1738, rises: 'Great Slave Lake', ends: 'Arctic Ocean, at the Beaufort Sea', through: 'Canada', places: 'Fort Providence, Inuvik',
  },
  peace: {
    text: 'The Peace is a river in western Canada. It begins in the mountains of British Columbia, cuts through the Rockies, and flows across northern Alberta. It ends near Lake Athabasca, and its water goes on to the Arctic Ocean.',
    stories: [
      ['The first crossing of North America', 'In 1793 Alexander Mackenzie, a Scottish fur trader, travelled up the Peace and across the mountains to look for a way to the Pacific Ocean. He had French Canadian and Native companions. On 22 July he reached the coast and painted a message on a rock, saying that he had come “from Canada, by land”. He was the first European to cross the continent north of Mexico. The better-known American expedition of Lewis and Clark did it 12 years later, and they had read his book.'],
    ],
    fits: 'The valley of the Peace has some of the most northerly farmland in Canada. In the 1960s a huge dam, the W. A. C. Bennett Dam, was built on its upper part. The lake flooded the land of the Tsek’ehne people, who were hardly warned. A third large dam, known as Site C, was completed in 2025 after years of protests and court cases. Near the river’s end is Wood Buffalo National Park. It has the world’s largest herd of wild bison, and it is where wild whooping cranes nest.',
    km: 1923, rises: 'Rocky Mountains, British Columbia', ends: 'Slave River, by Lake Athabasca', through: 'Canada', places: 'Fort St John, Peace River',
    know: ['It is named after a peace agreement between two peoples, the Cree and the Dane-zaa, who had been at war.'],
  },
  athabasca: {
    text: 'The Athabasca is the longest river that is entirely in the Canadian province of Alberta. It begins at a glacier in the Rocky Mountains, in Jasper National Park, and flows north-east through forest to Lake Athabasca.',
    stories: [
      ['David Thompson, the great map-maker', 'David Thompson went to a charity school in London and came to Canada to work in the fur trade at 14. He became one of the greatest map-makers in history, and travelled about 50,000 miles on foot, on horseback and by canoe. In January 1811 he crossed the Rocky Mountains by a pass near the source of the Athabasca, in deep snow and bitter cold. That gave fur traders a route to the Pacific that they used for years. He drew a huge map of western Canada, but he died poor and almost forgotten in 1857.'],
    ],
    fits: 'Near Fort McMurray the river passes the oil sands, one of the largest stores of oil in the world. The oil is mixed with sand, so it is dug out of the ground with enormous trucks or melted out with steam. This has created many jobs and a lot of pollution, and people further down the river worry about their health. In May 2016 a forest fire forced about 88,000 people to leave Fort McMurray. Lake Athabasca, where the river ends, also receives water from the Peace. From there it goes on to the Mackenzie and the Arctic Ocean.',
    km: 1231, rises: 'Columbia Icefield, Jasper National Park', ends: 'Lake Athabasca', through: 'Canada', places: 'Jasper, Fort McMurray',
    know: ['There are no dams on it.'],
  },
  yukon: {
    text: 'The Yukon is a river in the far north-west of North America. It rises in Canada, flows through the Canadian territory named after it, and crosses Alaska to the Bering Sea. It is almost 2,000 miles long.',
    stories: [
      ['The Klondike gold rush', 'In August 1896 gold was found in a stream near the Klondike, a small river that joins the Yukon. When the news reached the outside world the next summer, about 100,000 people set off to look for more. The Canadian police made each of them bring enough food for a year, so they had to carry about a tonne of supplies over a steep, icy pass. They then built boats and floated down the Yukon to the new town of Dawson. Only about 30,000 arrived, and few got rich. The writer Jack London was one of them, and he used the experience in The Call of the Wild.'],
    ],
    fits: 'The river begins only about 20 miles from the Pacific Ocean, but takes a very long route round to the sea. Very few road bridges cross it. Until the 1950s steamboats were the main transport, because there were hardly any roads. The Yukon Quest, a dog sled race, follows part of the old gold rush route each winter. King salmon swim almost the whole length of the river to breed, but their numbers have fallen so low that fishing for them has been stopped. The Mackenzie is the next large river to the east.',
    km: 3190, rises: 'British Columbia, near the Alaska border', ends: 'Bering Sea', through: 'Canada and the United States', places: 'Whitehorse, Dawson City',
  },
  nelson: {
    text: 'The Nelson is a river in the Canadian province of Manitoba. It carries the water of Lake Winnipeg, one of the largest lakes in Canada, north to Hudson Bay. That water comes from as far away as the Rocky Mountains and the northern United States.',
    stories: [
      ['The Hudson’s Bay Company at York Factory', 'In 1670 King Charles II of England gave a new company, led by his cousin Prince Rupert, control of all the land whose rivers run into Hudson Bay. It was about a third of what is now Canada. The Hudson’s Bay Company built its main trading post, York Factory, near the mouth of the Nelson. For more than 200 years, ships brought guns, blankets and tools there every summer. The company exchanged them with Native hunters for beaver furs, which were made into hats in Europe. The large wooden store from the 1830s still stands.'],
    ],
    fits: 'The Nelson has many rapids, so fur traders usually used the Hayes, a calmer river beside it. It was named in 1612 after Robert Nelson, a sailor who died there, and not after the famous Admiral Nelson, who lived much later. In the 1970s much of the water of the Churchill, the next river to the north, was turned into the Nelson to produce more electricity. This flooded the land of several Cree communities. The Saskatchewan is one of the rivers that feed Lake Winnipeg.',
    km: 644, rises: 'Lake Winnipeg', ends: 'Hudson Bay', through: 'Canada', places: 'Gillam',
    know: ['Power stations on it make most of Manitoba’s electricity.'],
  },
  saskatchewan: {
    text: 'The Saskatchewan crosses the prairies, the wide grassy plains of western Canada. It has two branches, the North and the South Saskatchewan, which both rise in the Rocky Mountains. They join in the middle of the province of Saskatchewan, and the river ends in Lake Winnipeg.',
    stories: [
      ['Louis Riel and the Battle of Batoche', 'The Métis are a people descended from both European fur traders and Native Canadians. In the 1880s many of them farmed beside the South Saskatchewan. The Canadian government was giving the land to new settlers and ignored their letters. In 1885 their leader, Louis Riel, set up his own government, and fighting broke out. The Canadian army defeated the Métis at Batoche in May, after four days. Riel was hanged for treason. Today many Canadians see him as a hero who defended his people, and Manitoba has a public holiday in his honour.'],
    ],
    fits: 'For about 200 years fur traders travelled along the river, first in canoes made of birch bark and later in larger wooden boats. Edmonton stands on the northern branch and Saskatoon on the southern one. Calgary is on the Bow, which flows into the southern branch. Millions of bison once lived on the plains and fed the Cree and other peoples there, but hunters had killed nearly all of them by about 1880. The river’s water goes on from Lake Winnipeg to Hudson Bay by way of the Nelson.',
    km: 547, rises: 'Where the North and South Saskatchewan meet', ends: 'Lake Winnipeg', through: 'Canada', places: 'Nipawin',
    know: ['The name comes from a Cree word that means “fast-flowing river”.'],
  },
  churchill: {
    text: 'The Churchill is a river in northern Canada. It flows through a long chain of lakes in Saskatchewan and Manitoba to Hudson Bay. The town at its mouth, also called Churchill, is known for polar bears.',
    stories: [
      ['The three men who sailed home', 'In 1619 the king of Denmark sent Captain Jens Munk to look for a sea route to Asia round the north of America. He had two ships and 64 men. They spent the winter at the mouth of the Churchill, and nearly all of them died, mostly of scurvy, a disease caused by a lack of fresh food. By June 1620 Munk was alone and wrote a farewell in his diary. Then he found that two other men were still alive. They ate plants and fish until they were stronger, and somehow the three of them sailed the smaller ship back across the Atlantic.'],
    ],
    fits: 'No road reaches the town of Churchill, only a railway and planes. Every autumn polar bears gather near it to wait for the bay to freeze, so that they can go out and hunt seals. Tourists come to watch them from special vehicles, and bears that wander into the town are kept in a “polar bear jail” until they can be released. In summer thousands of white beluga whales come into the river’s mouth. Since the 1970s most of the Churchill’s water has been sent into the Nelson, the next river to the south, to make electricity.',
    km: 1609, rises: 'Northern Saskatchewan', ends: 'Hudson Bay', through: 'Canada', places: 'Churchill',
    know: ['It is named after John Churchill, the first Duke of Marlborough, an English general. Winston Churchill was his descendant.'],
  },
  'st-lawrence': {
    text: 'The St Lawrence flows from Lake Ontario to the Atlantic Ocean, past Montreal and the city of Quebec. It carries the water of all five of the Great Lakes, and has been the main way into Canada since the first Europeans came.',
    stories: [
      ['How Canada got its name', 'In 1535 the French explorer Jacques Cartier sailed up the St Lawrence. Two young Iroquoian men who were with him pointed the way to “kanata”, their word for a village. Cartier thought that it was the name of the whole land. He spent the winter near what is now Quebec, and 25 of his men died of scurvy, a disease caused by a lack of fresh food. The local people saved the rest by showing them how to make a tea from the leaves and bark of a tree. In return he kidnapped their chief, Donnacona, and took him to France.'],
    ],
    fits: 'French settlers founded Quebec in 1608 and Montreal in 1642, and built farms in long, narrow strips along the river. In 1759 a British army landed below Quebec at night, climbed the cliffs and defeated the French, and Canada became British soon afterwards. Most people along this part of the river still speak French. The St Lawrence Seaway, a system of canals and locks opened in 1959, lets ocean ships travel all the way to Lake Superior. Where the river meets the sea it forms the largest estuary in the world, and blue whales feed there in summer.',
    km: 1197, rises: 'Lake Ontario', ends: 'Gulf of St Lawrence', through: 'Canada and the United States', places: 'Kingston, Montreal, Quebec City',
    know: ['The Thousand Islands, a group of about 1,800 small islands near its start, gave their name to a salad dressing.'],
  },
  columbia: {
    text: 'The Columbia is the largest river in North America that flows into the Pacific Ocean. It rises in the Rocky Mountains of Canada. For most of its last 300 miles it forms the border between the states of Washington and Oregon.',
    stories: [
      ['The loss of Celilo Falls', 'Celilo Falls, on the Columbia, was one of the best places in the world to catch salmon. Native Americans had fished and traded there for more than 10,000 years, standing on wooden platforms with long nets as the fish leapt up the falls. In March 1957 the government closed the gates of a new dam at The Dalles, and within a few hours the falls were under water. Many people stood on the bank and cried. The tribes were paid, but they had lost a place at the centre of their lives.'],
    ],
    fits: 'The American explorers Lewis and Clark travelled down the river in 1805 and reached the Pacific at its mouth. There are 14 dams on the main river. The Grand Coulee Dam is the largest power station in the United States. During the Second World War, power from the river was used at Hanford, in Washington, to make the plutonium for the atomic bomb that was dropped on Nagasaki in Japan. The site is still being cleaned of radioactive waste. The Snake is the largest river to join the Columbia.',
    km: 2000, rises: 'Rocky Mountains, British Columbia', ends: 'Pacific Ocean', through: 'Canada and the United States', places: 'Trail, near Portland',
    know: ['It is named after the ship of Robert Gray, an American captain who sailed into it in 1792.'],
  },
  snake: {
    text: 'The Snake is a river in the north-west of the United States. It rises in Yellowstone National Park, crosses the south of Idaho in a wide curve, and joins the Columbia in the state of Washington.',
    stories: [
      ['Chief Joseph and the Nez Perce', 'In 1877 the American army ordered the Nez Perce people to leave their valley in Oregon and move to a small reservation. They crossed the Snake with their families and horses while it was in flood. After some young men killed settlers in revenge for earlier murders, the army came after them. About 750 people, led by Chief Joseph and others, fled for more than 1,100 miles and won several battles. They were caught in the snow only 40 miles from the Canadian border. Joseph surrendered and said: “I will fight no more forever.”'],
    ],
    fits: 'The river passes below the Teton mountains in Wyoming, and then crosses a dry plain made of old lava. Farmers there use its water to grow potatoes, for which Idaho is famous. On the border of Idaho and Oregon it runs through Hells Canyon, which is deeper than the Grand Canyon. In the 1840s settlers going west on the Oregon Trail followed it. Four dams on its lower part make it hard for salmon to swim up and breed, and people have argued for many years about removing them.',
    km: 1735, rises: 'Yellowstone National Park, Wyoming', ends: 'Columbia, in Washington', through: 'United States', places: 'Idaho Falls, Lewiston',
    know: ['In 1974 Evel Knievel, a famous American stuntman, tried to jump across its canyon in a steam-powered rocket. His parachute opened too early, and he landed at the bottom, almost unhurt.'],
  },
  fraser: {
    text: 'The Fraser is the longest river in the Canadian province of British Columbia. It rises in the Rocky Mountains, runs through a deep canyon, and reaches the Pacific Ocean at Vancouver.',
    stories: [
      ['Simon Fraser goes down the wrong river', 'In 1808 Simon Fraser, a fur trader, wanted to find a route to the Pacific Ocean. He set off with 23 men down a river that he thought was the Columbia. In the canyon the water was too dangerous for canoes. They climbed along the cliffs on ladders and paths that the local people had made, and were guided by them. When he reached the sea he measured his position, and realised that he was much too far north to be on the Columbia. The river was later named after him.'],
    ],
    fits: 'In 1858 gold was found beside the river, and about 30,000 miners arrived, most of them from California. Britain was afraid that the United States would claim the land, so it quickly made British Columbia a colony. In the 1880s thousands of Chinese workers built the railway through the canyon, and hundreds of them were killed. The Fraser has no dams on its main course and is one of the greatest salmon rivers in the world. In good years millions of bright red sockeye salmon swim up it to breed.',
    km: 1375, rises: 'Mount Robson, in the Rockies', ends: 'Pacific Ocean, at Vancouver', through: 'Canada', places: 'Prince George, Hope, Vancouver',
    know: ['At Hell’s Gate the canyon is only about 35 metres wide, and visitors can cross it by cable car.'],
  },
  colorado: {
    text: 'The Colorado is the river that carved the Grand Canyon, in the south-west of the United States. It rises in the Rocky Mountains and flows about 1,450 miles through dry country towards the Gulf of California, in Mexico. So much water is taken from it that it hardly ever reaches the sea.',
    stories: [
      ['The first journey through the Grand Canyon', 'In 1869 the canyons of the Colorado were one of the last unmapped areas of the United States. John Wesley Powell, a scientist who had lost an arm in the Civil War, set out in May with nine men and four wooden boats. They lost a boat and most of their food in the rapids. After three months three of the men decided that it was too dangerous. They climbed out of the canyon and were never seen again. Two days later Powell and the others came out safely at the end.'],
      ['Sharing the water', 'In 1922 the seven American states that use the Colorado agreed how to share it. They based the agreement on some unusually wet years, so they promised more water than the river normally has. In 1935 the Hoover Dam was finished on the border of Nevada and Arizona, and it was then the tallest dam in the world. The lake behind it, Lake Mead, has fallen a long way since 2000 because of drought and heavy use. The old rules run out at the end of 2026, and the states have been arguing over how to replace them.'],
    ],
    fits: 'The Grand Canyon, in Arizona, is about a mile deep and 277 miles long. The river began to cut it at least five or six million years ago. Around 40 million people now depend on the Colorado for water, including people in Los Angeles, Las Vegas and Phoenix, and it waters fields that grow most of America’s winter vegetables. In 2014 water was released on purpose so that the river could reach the sea again for a few weeks. The other great river of the south-west is the Rio Grande.',
    km: 2330, rises: 'Rocky Mountains, Colorado', ends: 'Gulf of California, though it rarely gets there', through: 'United States and Mexico', places: 'Moab, Bullhead City, Yuma',
  },
  'rio-grande': {
    text: 'The Rio Grande rises in the Rocky Mountains of Colorado and flows south through New Mexico. From El Paso to the Gulf of Mexico, a distance of more than 1,200 miles, it is the border between Texas and Mexico.',
    stories: [
      ['How the river became the border', 'Texas used to be part of Mexico. It broke away in 1836 and joined the United States in 1845. The two countries did not agree where the border was: the Americans said that it was the Rio Grande, and the Mexicans said that it was another river further north. In 1846 President James Polk sent soldiers to the Rio Grande, and Mexican troops attacked them. The war that followed ended in 1848 with an American victory. Mexico lost about half of its land, including California, and the Rio Grande became the border.'],
    ],
    fits: 'The Pueblo peoples have farmed beside the river in New Mexico for many hundreds of years. So much water is now taken out that the river can be dry below El Paso, until another river, the Conchos, joins it from Mexico. Further on it runs through deep canyons in Big Bend National Park. Many people have drowned while trying to cross it into the United States. The government has put up fences along parts of the river, and floating barriers in it. The Colorado is the other great river of the dry south-west.',
    km: 3051, rises: 'San Juan Mountains, Colorado', ends: 'Gulf of Mexico', through: 'United States and Mexico', places: 'Albuquerque, El Paso, Ciudad Juárez, Laredo',
    know: ['In Mexico it is called the Río Bravo.'],
  },
  'red-north-america': {
    text: 'The Red River of the South rises in the dry north of Texas and flows east. It forms much of the border between Texas and Oklahoma, and ends in Louisiana, near the Mississippi. Its water is coloured by red clay.',
    stories: [
      ['Clearing the Great Raft', 'In the early 1800s a huge jam of dead trees, known as the Great Raft, blocked the Red River for about 160 miles. It had been there for hundreds of years, and plants and even trees grew on top of it. In 1833 Captain Henry Shreve began to clear it with a steamboat that he had designed for pulling logs out of rivers. It took him about five years. The town of Shreveport, in Louisiana, is named after him. New logs soon blocked the river again, and it was finally cleared with explosives in the 1870s.'],
    ],
    fits: 'Near its start is Palo Duro Canyon, where the American army defeated the Comanche and other peoples in 1874 by capturing their horses. After that most of them had to live on reservations. In the late 1800s cowboys drove millions of cattle north across the river from Texas to the railways in Kansas. It is only one of several rivers in the world called Red. Another American one, the Red River of the North, flows into Canada through the city of Winnipeg.',
    km: 2190, rises: 'Texas Panhandle', ends: 'Atchafalaya and Mississippi, in Louisiana', through: 'United States', places: 'Wichita Falls, Shreveport',
    know: ['The universities of Texas and Oklahoma play an American football match every October that is known as the Red River Rivalry.'],
    remember: 'Another Red River flows through Hanoi, the capital of Vietnam.',
  },
  usumacinta: {
    text: 'The Usumacinta rises in the highlands of Guatemala. It forms part of the border between Guatemala and Mexico and reaches the Gulf of Mexico through a wide area of swamps. The Maya built several great cities in the rainforest beside it.',
    stories: [
      ['The carvings of Yaxchilán', 'Yaxchilán was a powerful Maya city on a bend of the river, at its height in the 700s. Some of the finest Maya carvings come from there. They show Lady Xoc, the wife of the city’s king, pulling a rope with thorns through her tongue. The Maya believed that giving blood in this way let them speak to their gods and ancestors. In another carving she sees a vision of a huge snake. In the 1880s the British explorer Alfred Maudslay sent some of the carvings to London, and they are in the British Museum.'],
    ],
    fits: 'The Usumacinta carries more water than any other river between the United States and Colombia. It was a main road for the Maya, whose cities traded and fought with one another along it. Piedras Negras stood on its bank, and Palenque was not far away. Most of the cities were abandoned by about 900. The forest is still home to howler monkeys, scarlet macaws and jaguars, though much has been cut down for cattle farms. Today many migrants cross the river on their way north to the United States.',
    km: 1000, rises: 'Highlands of Guatemala', ends: 'Gulf of Mexico', through: 'Guatemala and Mexico', places: 'Tenosique',
    know: ['The ruins of Yaxchilán can be reached only by boat or small plane.'],
  },
  hudson: {
    text: 'The Hudson is the river of New York. It rises in the Adirondack Mountains in the north of New York State and flows south for about 315 miles. It passes the western side of Manhattan and reaches the Atlantic Ocean.',
    stories: [
      ['Henry Hudson and the Dutch', 'In 1609 Henry Hudson, an English explorer working for a Dutch company, was looking for a new sea route to Asia. He sailed about 150 miles up this river before he realised that it did not lead there. The Dutch claimed the land because of his voyage and came to trade for beaver furs. In the 1620s they founded New Amsterdam on Manhattan island. The English captured it in 1664 and renamed it New York. Hudson himself died in 1611, when his crew left him in a small boat in the north of Canada.'],
      ['The Erie Canal', 'In 1825 a canal 363 miles long was finished between the Hudson and Lake Erie, one of the Great Lakes. People had laughed at the idea and called it Clinton’s Ditch, after the governor who wanted it. It cut the cost of moving goods between the coast and the middle of the country by about nine tenths. Farm produce from the whole region now came through New York, which quickly became the largest and richest city in the United States.'],
    ],
    fits: 'The tide comes about 150 miles up the Hudson, so the water sometimes flows north and sometimes south. During the American War of Independence, whoever controlled the river could cut the colonies in two. The American general Benedict Arnold tried to hand the fort at West Point to the British in 1780, and his name still means “traitor” in the United States. In the 1800s the scenery inspired the Hudson River School, the country’s first important group of painters.',
    km: 507, rises: 'Adirondack Mountains, New York', ends: 'Atlantic Ocean, at New York', through: 'United States', places: 'Albany, New York',
    know: ['On 15 January 2009 a passenger plane hit a flock of geese and lost power in both engines. The pilot, Chesley Sullenberger, landed it on the river beside Manhattan, and all 155 people survived.'],
  },
  potomac: {
    text: 'The Potomac is the river of Washington, the capital of the United States. It rises in the Appalachian Mountains and flows south-east to Chesapeake Bay. It forms the border between Maryland and Virginia.',
    stories: [
      ['John Brown’s raid and the Battle of Antietam', 'Harpers Ferry is a small town where the Shenandoah joins the Potomac. In October 1859 John Brown, a white American who believed that slavery had to be ended by force, captured the army’s weapons store there. He hoped to start a rebellion of enslaved people. He was caught and hanged, but his raid helped to bring on the American Civil War. On 17 September 1862 the armies of the North and the South fought near the river at Antietam. About 23,000 men were killed, wounded or missing, the most in a single day in American history.'],
    ],
    fits: 'George Washington, the first president, chose the place for the capital himself, not far from his own home, Mount Vernon, which overlooks the river. During the Civil War the Potomac was the line between the North, which wanted to keep the country together, and the South, which had left it to protect slavery. On the Virginia side are the Pentagon, the headquarters of the American armed forces, and Arlington National Cemetery. In January 2025 a passenger plane and an army helicopter collided above the river, and 67 people died.',
    km: 652, rises: 'Fairfax Stone, West Virginia', ends: 'Chesapeake Bay', through: 'United States', places: 'Harpers Ferry, Washington, D.C.',
  },
  delaware: {
    text: 'The Delaware is a river in the north-east of the United States. It rises in the Catskill Mountains of New York State and forms the border between Pennsylvania and New Jersey. It flows past Philadelphia to Delaware Bay, on the Atlantic coast.',
    stories: [
      ['Washington crosses the Delaware', 'In December 1776 the American War of Independence was going badly. George Washington’s army had lost several battles against the British, and many of his men were about to go home. On Christmas night he took about 2,400 of them across the icy river in boats. They marched nine miles through snow and surprised a force of German soldiers, who were fighting for Britain, at Trenton. The victory gave the Americans new hope. A painting of the crossing by Emanuel Leutze, made in 1851, is one of the best-known pictures in the country.'],
    ],
    fits: 'Swedish settlers built a small colony on the river in 1638. In 1682 William Penn, an English Quaker, founded Philadelphia as a place where people could follow any religion. The Declaration of Independence was signed there in 1776. New York City gets about half of its drinking water from lakes on the river’s upper branches. The river and the state are named after an English nobleman, Lord De La Warr. The Hudson is the next large river to the east.',
    km: 454, rises: 'Catskill Mountains, New York', ends: 'Delaware Bay', through: 'United States', places: 'Trenton, Philadelphia',
    know: ['Every May and June hundreds of thousands of horseshoe crabs, a very ancient kind of sea animal, come ashore in Delaware Bay to lay their eggs.'],
  },
  tennessee: {
    text: 'The Tennessee is a river in the south-east of the United States. It begins at Knoxville, in the state of Tennessee, dips south into Alabama, and turns north again. It crosses Tennessee a second time and joins the Ohio in Kentucky.',
    stories: [
      ['The Tennessee Valley Authority', 'In the early 1930s the Tennessee valley was one of the poorest parts of the United States. Floods and worn-out soil ruined the farms, malaria was common, and hardly any farmhouses had electricity. In 1933 President Franklin Roosevelt set up a government company, the Tennessee Valley Authority, to change this. It built a series of dams that controlled the floods and made cheap electricity. About 15,000 families had to leave their homes. In the Second World War the power was used at the secret town of Oak Ridge, to make uranium for the first atomic bombs.'],
    ],
    fits: 'The river and the state are named after Tanasi, a village of the Cherokee people, who lived there before they were forced to move west in the 1830s. In April 1862, during the American Civil War, General Ulysses Grant’s army was almost pushed into the river at the Battle of Shiloh, but won the next day. In the 1960s and 1970s small recording studios at Muscle Shoals, on the river in Alabama, made hit records with Aretha Franklin and the Rolling Stones. The Tennessee is the largest river to join the Ohio.',
    km: 1049, rises: 'Knoxville, where the Holston and French Broad meet', ends: 'Ohio, at Paducah', through: 'United States', places: 'Knoxville, Chattanooga',
  },
  ottawa: {
    text: 'The Ottawa is a river in eastern Canada. For most of its length it is the border between the provinces of Ontario and Quebec. It flows past the capital city, which is also called Ottawa, and joins the St Lawrence at Montreal.',
    stories: [
      ['The Battle of Long Sault', 'In the 1600s French settlers at Montreal were at war with the Iroquois, a powerful group of Native nations. In May 1660 Adam Dollard, aged 24, went up the Ottawa with 16 other Frenchmen and some Huron and Algonquin allies. Several hundred Iroquois attacked them at the Long Sault rapids. They held out for about a week in an old wooden fort, and nearly all of them were killed. For a long time French Canadians honoured Dollard as a hero who had saved Montreal. Historians now think that he had gone there mainly to steal furs.'],
    ],
    fits: 'The river was the first part of the canoe route that fur traders took from Montreal to the Great Lakes and the west. The Algonquin people lived along it and charged travellers to pass. In the 1800s huge pine trees were cut down in the forests and floated down the river in rafts, many of them for the British navy. In 1857 Queen Victoria chose the small timber town of Ottawa as the capital. It lay between the English-speaking and French-speaking parts of the country, and was a safe distance from the United States. The Parliament buildings stand on a cliff above the water.',
    km: 1271, rises: 'Western Quebec', ends: 'St Lawrence, at Montreal', through: 'Canada', places: 'Ottawa, Gatineau',
  },
  sacramento: {
    text: 'The Sacramento is the longest river in California. It rises near Mount Shasta, a volcano in the north of the state, and flows south through the Central Valley. It passes the state capital, also called Sacramento, and reaches San Francisco Bay.',
    stories: [
      ['The California gold rush', 'On 24 January 1848 James Marshall found pieces of gold while he was building a sawmill on the American River, which joins the Sacramento. The mill belonged to John Sutter, a Swiss landowner. They tried to keep it secret, but the news spread all over the world. By the end of 1849 about 100,000 people had arrived, and they were known as forty-niners. San Francisco grew from a village into a city. Sutter lost his land to the newcomers. For Native Californians it was a disaster, and most of them died of disease or were killed within 25 years.'],
    ],
    fits: 'The Central Valley is one of the most important farming areas in the world. It grows a large share of America’s fruit, nuts and vegetables. The south of the state is much drier, so canals and pumps carry water from the river hundreds of miles to farms there and to Los Angeles. People have argued about it for decades, because the fish in the river need the water too. Before it reaches the bay the Sacramento meets the San Joaquin, which comes from the south, in a wide delta with banks built partly by Chinese workers.',
    km: 640, rises: 'Near Mount Shasta', ends: 'San Francisco Bay', through: 'United States', places: 'Redding, Sacramento',
  },
  amazon: {
    text: 'The Amazon is by far the largest river in the world by the amount of water it carries. It rises in the Andes mountains of Peru and flows east for about 4,000 miles, mostly through Brazil, to the Atlantic Ocean. The world’s largest rainforest grows round it.',
    stories: [
      ['The first journey down the river', 'In 1541 a Spanish expedition in the forests of Ecuador was looking for gold and cinnamon, and ran out of food. Francisco de Orellana was sent down a river with about 50 men to find some. The current was too strong for them to come back, so they went on. Eight months later, in August 1542, they reached the Atlantic Ocean. On the way they were attacked by people who, the group’s priest said, were led by tall women with bows. It reminded them of the Amazons, the women warriors of Greek myth, and that is how the river got its name.'],
      ['The rubber boom', 'Rubber is made from the milky juice of a tree that grew only in the Amazon rainforest. In the late 1800s the whole world wanted it for bicycle and car tyres, and a few traders became extremely rich. The city of Manaus, a thousand miles up the river, had electric street lights and a grand opera house. The people who collected the rubber were often treated as slaves, and many Indigenous people were killed. By 1912 rubber from plantations in Asia was cheaper, and the boom ended almost at once.'],
    ],
    fits: 'About a fifth of all the river water that flows into the world’s oceans comes from the Amazon. More than 1,000 rivers join it, including the Negro and the Madeira, which are among the largest in the world themselves. Millions of people lived beside it before Europeans arrived, but most died of new diseases. A severe drought in 2023 and 2024 brought the river to its lowest level on record. The Nile is usually said to be a little longer, but experts do not agree.',
    km: 6575, rises: 'Andes, southern Peru', ends: 'Atlantic Ocean', through: 'Peru, Colombia and Brazil', places: 'Iquitos, Manaus, Macapá',
    know: ['No bridge crosses its main course.', 'Pink river dolphins live in it. They are the largest river dolphins in the world.'],
  },
  parana: {
    text: 'The Paraná is the second-longest river in South America, after the Amazon. It rises in Brazil and flows south past Paraguay and through Argentina. It ends in the Río de la Plata, or River Plate, the wide estuary beside Buenos Aires.',
    stories: [
      ['The waterfalls that were covered by a dam', 'The Guaíra Falls, on the border of Brazil and Paraguay, were among the most powerful waterfalls in the world. More water went over them than over Niagara Falls, and the noise could be heard 20 miles away. In 1982 the two countries finished the Itaipú Dam, and the lake behind it was going to cover the falls. Crowds came to see them for the last time, and in January a footbridge collapsed and 32 people died. The falls disappeared in October. The dam is one of the largest power stations in the world, and it supplies most of Paraguay’s electricity.'],
    ],
    fits: 'Two large rivers that join the Paraná are the Paraguay and the Iguaçu, which has the famous Iguaçu Falls. The Paraná is the main route for Argentina’s exports of grain and soya, which are loaded on to ships at Rosario. That city was the birthplace of both the revolutionary Che Guevara and the footballer Lionel Messi. Near Buenos Aires the river ends in a large delta of green islands. The Uruguay also flows into the Río de la Plata, close by.',
    km: 4880, rises: 'South-east Brazil, where the Paranaíba and Grande meet', ends: 'Río de la Plata', through: 'Brazil, Paraguay and Argentina', places: 'Foz do Iguaçu, Posadas, Rosario',
    know: ['The name comes from a Tupi phrase that means “like the sea”.'],
  },
  orinoco: {
    text: 'The Orinoco is the main river of Venezuela, in the north of South America. It flows in a great curve through grassland and rainforest, and reaches the Atlantic Ocean through a wide delta. For part of its way it is the border with Colombia.',
    stories: [
      ['Walter Raleigh and the city of gold', 'Many Europeans believed that a city full of gold, called El Dorado, lay hidden in South America. In 1595 the English adventurer Sir Walter Raleigh travelled about 400 miles up the Orinoco to look for it, but found nothing. Years later King James I locked him in the Tower of London for treason. In 1617 James let him out to try again, as long as he did not attack the Spanish. His men did attack a Spanish town, and his son was killed there. When Raleigh came home without any gold, he was beheaded.'],
      ['Humboldt and the electric eels', 'In 1800 the German scientist Alexander von Humboldt travelled along the Orinoco. He wanted to study electric eels, long fish that can give a shock strong enough to knock over a horse. Local people showed him how they caught them. They drove horses into a pool, and the eels used up their electricity on the horses and could then be picked up safely. Humboldt also proved that a natural channel, the Casiquiare, joins the Orinoco to the Amazon’s rivers, which many people in Europe had thought was impossible.'],
    ],
    fits: 'Only the Amazon and the Congo carry more water to the sea. In its delta the Warao people live in houses built on posts above the water and travel by canoe. To the north and west are the Llanos, wide grassy plains where cattle are kept. The horsemen from there fought for Simón Bolívar, who led Venezuela to independence from Spain in the early 1800s. Angel Falls, the highest waterfall in the world, is on a river that flows into the Orinoco. Some of the largest oil deposits in the world lie to the north of the river.',
    km: 2140, rises: 'Parima Mountains, Venezuela', ends: 'Atlantic Ocean', through: 'Venezuela and Colombia', places: 'Ciudad Bolívar, Ciudad Guayana',
  },
  'sao-francisco': {
    text: 'The São Francisco is the longest river that is entirely in Brazil, at about 1,800 miles. It flows north through the dry inland region of the north-east, then turns east to the Atlantic Ocean.',
    stories: [
      ['Lampião, the king of the bandits', 'In the 1920s and 1930s gangs of armed bandits lived in the dry country round the river. The most famous leader was known as Lampião. He wore a leather hat covered in coins and robbed farms and towns for almost 20 years. His partner, Maria Bonita, rode and lived with the gang. In July 1938 police surprised them at their camp near the river, killed 11 of them and put their heads on show. Many Brazilians see him as a cruel murderer. Others see him as a hero who stood up to rich landowners, and there are songs, films and plays about him.'],
    ],
    fits: 'The river was the main route between Brazil’s old centres in the north-east and the gold mines and farms further south, so it is called the river of national unity. Its boats used to have carved wooden monsters on the front to scare away evil spirits, and these are now collected as folk art. There are several large dams on it. Since 2017 long canals have carried some of its water to other parts of the north-east that suffer from drought. The Parnaíba is the other large river of that region.',
    km: 2830, rises: 'Serra da Canastra, Minas Gerais', ends: 'Atlantic Ocean', through: 'Brazil', places: 'Petrolina, Juazeiro',
    know: ['Brazilians call it Velho Chico, which means “Old Frank”. Chico is short for Francisco.'],
  },
  tocantins: {
    text: 'The Tocantins is a river in Brazil. It rises in the high plains near Brasília, the capital, and flows north for about 1,500 miles. It reaches the sea near the city of Belém, close to the mouth of the Amazon.',
    stories: [
      ['The hidden war beside the Araguaia', 'From 1964 to 1985 Brazil was ruled by the army. Around 1970 about 70 Communists, many of them students, moved to the forest where the Araguaia joins the Tocantins. They hoped to start a revolution among the poor farmers. The army sent thousands of soldiers, and by 1974 it had killed nearly all of them, including many who had been captured. It kept this secret from their families. In 2011 President Dilma Rousseff, who had been tortured by the army herself when she was young, set up an official inquiry into the crimes of that time.'],
    ],
    fits: 'Although it ends beside the Amazon, the Tocantins is a separate river. The Araguaia, which is about as large, joins it more than half way along. In 1984 the Tucuruí Dam was finished on its lower part. It was the first really large dam in the rainforest, and flooded about 1,000 square miles of trees and the homes of thousands of people. Near the river in the 1980s was Serra Pelada, a gold mine where tens of thousands of men dug a huge pit by hand. Photographs of it by Sebastião Salgado became famous.',
    km: 2640, rises: 'Highlands of Goiás', ends: 'Atlantic Ocean, near Belém', through: 'Brazil', places: 'Palmas, Imperatriz, Marabá',
    know: ['The state of Tocantins, the newest in Brazil, was created in 1988 and is named after it.'],
  },
  araguaia: {
    text: 'The Araguaia is a river in the middle of Brazil. It flows north between grassland and rainforest for about 1,300 miles and joins the Tocantins. Half way along it splits into two channels round Bananal, one of the largest river islands in the world.',
    stories: [
      ['The explorer who vanished', 'Percy Fawcett was a British army officer who believed that the ruins of a great city lay hidden in the forest west of the Araguaia. He called it Z. In 1925 he set out to find it with his son Jack and Jack’s friend Raleigh Rimell. He sent a last letter to his wife on 29 May, and none of them was ever seen again. Many people have died or disappeared while looking for them. Since the 1990s archaeologists have found the remains of large ancient towns in the same region, so he may have been partly right.'],
    ],
    fits: 'The Karajá people live beside the river and on Bananal, and they are known for their painted clay dolls. The island is nearly twice the size of Jamaica, and much of it is flooded in the rainy season. One of the world’s largest freshwater fish, the arapaima, lives in the Araguaia, along with river dolphins and giant otters. Large farms for cattle and soya now surround much of the river. Some geographers say that the Tocantins should be counted as a branch of the Araguaia, and not the other way round.',
    km: 2627, rises: 'Highlands of Goiás', ends: 'Tocantins', through: 'Brazil', places: 'Barra do Garças',
    know: ['In the dry season, from about June to September, wide white beaches appear along it, and Brazilians come to camp on them.'],
  },
  uruguay: {
    text: 'The Uruguay is a river in South America. It rises in southern Brazil and forms the western border of Brazil, and then of the country of Uruguay, with Argentina on the other side. It ends in the Río de la Plata, the estuary beside Buenos Aires.',
    stories: [
      ['The war over the seven missions', 'In the 1600s and 1700s Jesuits, a group of Catholic priests, ran towns near the river where Guaraní people lived, farmed and learned crafts. They were protected there from slave hunters. In 1750 Spain gave seven of these towns to Portugal in a treaty, and 30,000 Guaraní were told to leave. They refused and fought back. Their leader, Sepé Tiaraju, was killed in February 1756, and about 1,500 more died in a battle a few days later. The 1986 film The Mission is based on these events. The ruins of one town, São Miguel, are a World Heritage Site.'],
    ],
    fits: 'Uruguay, the country, is named after the river. In the 1820s it was ruled by Brazil. In April 1825 a group of men known as the Thirty-Three crossed the river from Argentina and began the war that led to its independence in 1828. From 2006 to 2010 people from Argentina blocked a bridge over the river, because they were afraid that a new paper mill on the other side would pollute it, and the two governments went to the International Court of Justice. The Paraná is the other large river that ends in the Río de la Plata.',
    km: 1838, rises: 'Serra Geral, southern Brazil', ends: 'Río de la Plata', through: 'Brazil, Argentina and Uruguay', places: 'Uruguaiana, Salto, Paysandú',
    know: ['At the Moconá Falls, the water drops sideways along the length of the river for almost two miles.'],
  },
  madeira: {
    text: 'The Madeira is the largest river to join the Amazon, and one of the largest in the world. It is formed by rivers from the Andes that meet on the border of Bolivia and Brazil, and flows north-east through the rainforest.',
    stories: [
      ['The Devil’s Railway', 'In the early 1900s Bolivia had valuable rubber in its forests, but rapids on the Madeira stopped boats from carrying it to the sea. In 1907 an American company began to build a railway round the rapids, more than 200 miles through swamp and jungle. Workers came from about 50 countries. At least 6,000 of them died, mostly from malaria, and it became known as the Devil’s Railway. It was finished in 1912, just as the price of rubber collapsed. The line closed in 1972, and some of the old engines are on show at Porto Velho.'],
    ],
    fits: 'About half of the mud in the Amazon comes from the Madeira, which carries it down from the Andes. In 1914 Theodore Roosevelt, the former American president, explored an unknown river that flows into it, and nearly died of fever and an infected leg. That river is now called the Roosevelt. Two large dams, Santo Antônio and Jirau, have been built on the Madeira since 2008. The forest near it has been cut down faster than in most other parts of the Amazon, mainly for cattle farms.',
    km: 3250, rises: 'Border of Bolivia and Brazil', ends: 'Amazon', through: 'Bolivia and Brazil', places: 'Porto Velho',
    know: ['“Madeira” is the Portuguese word for wood. The river is named after the many tree trunks that float down it.'],
  },
  negro: {
    text: 'The Negro is one of the largest rivers in the world, and joins the Amazon at the Brazilian city of Manaus. It rises in Colombia. Its water is clear but very dark, like strong tea, because of the leaves that rot in it.',
    stories: [
      ['Alfred Russel Wallace on the Negro', 'Alfred Russel Wallace was an English naturalist who explored the river between 1850 and 1852, and collected animals and plants. On his way home the ship caught fire and sank, and he lost nearly everything that he had found. He started again in South-east Asia. In 1858 he worked out the theory of evolution by natural selection, which explains how new kinds of living things develop. Charles Darwin had reached the same idea but had not published it, so the two men’s work was announced together.'],
    ],
    fits: 'Rivers coloured like this are called blackwater rivers, and the Negro is the largest of them. The water is acidic, so there are few mosquitoes. A natural channel, the Casiquiare, connects it to the Orinoco in Venezuela. The river contains two of the largest groups of river islands in the world, Mariuá and Anavilhanas. In the rainy season it rises by about ten metres and floods the forest, and fish swim among the trees. In the drought of 2023 it fell so low that faces carved in the rock perhaps 2,000 years ago came into view.',
    km: 2250, rises: 'Colombian rainforest', ends: 'Amazon, at Manaus', through: 'Colombia, Venezuela and Brazil', places: 'São Gabriel da Cachoeira, Manaus',
    know: ['At Manaus its dark water and the sandy brown water of the Amazon run side by side for about four miles before they mix. Boat trips go to see it.'],
    remember: '“Negro” is the Portuguese and Spanish word for black.',
  },
  purus: {
    text: 'The Purus is a river in the western Amazon rainforest. It rises in Peru and flows through Brazil to the Amazon. It is one of the most winding rivers in the world, about twice as long as the straight line from its start to its end.',
    stories: [
      ['How Brazil got Acre', 'In the late 1800s rubber was very valuable, and thousands of Brazilians moved to the forest round the upper Purus to collect it. The land, called Acre, belonged to Bolivia. In 1899 a Spanish adventurer, Luis Gálvez, declared it an independent country with himself as president. It lasted only a few months. After more fighting, Brazil bought the land in 1903, for two million pounds and a promise to build a railway for Bolivia. Acre is now a state of Brazil.'],
    ],
    fits: 'Many of the rubber collectors had come from the dry north-east of Brazil to escape drought. They often had to buy food and tools from their employers at high prices, and stayed in debt all their lives. In the 1970s and 1980s Chico Mendes, a rubber collector in Acre, led a campaign to stop cattle farmers from cutting down the forest. A farmer’s son shot him dead in 1988, and he became known all over the world. Near the source of the river there are still groups of people who avoid all contact with outsiders. The Juruá is a similar river to the west.',
    km: 3382, rises: 'Eastern Peru', ends: 'Amazon', through: 'Peru and Brazil', places: 'Boca do Acre',
  },
  japura: {
    text: 'The Japurá is a long river that joins the Amazon in Brazil. It rises in the Andes of Colombia, where it is called the Caquetá, and flows through rainforest where very few people live.',
    stories: [
      ['The crimes of the rubber trade', 'In the early 1900s the land between the Caquetá and the next river, the Putumayo, was controlled by a rubber company owned by a Peruvian, Julio César Arana. It forced the Witoto and other Indigenous peoples to collect rubber, and starved, whipped and killed those who did not bring enough. Tens of thousands died. The company was registered in London, so in 1910 the British government sent Roger Casement to investigate. His report shocked the world, and the company was closed a few years later.'],
    ],
    fits: 'In Colombia the river passes near Chiribiquete, a national park of steep, flat-topped mountains. Its cliffs are covered with tens of thousands of ancient paintings of animals and hunters, and it is a World Heritage Site. In June 2023 four Indigenous children were found alive in the forest near the upper river, 40 days after their plane had crashed and the adults on board had died. The oldest was 13. Where the river meets the Amazon is the Mamirauá reserve, a forest that is flooded for months every year. The Negro is the next great river to the north.',
    km: 2036, rises: 'Andes, southern Colombia', ends: 'Amazon, near Tefé', through: 'Colombia and Brazil', places: 'La Pedrera',
  },
  jurua: {
    text: 'The Juruá is a long river in the western Amazon rainforest. It rises in Peru and flows north-east through Brazil to the Amazon. It has an enormous number of bends, so a journey by boat takes far longer than the distance suggests.',
    stories: [
      ['How villagers saved a giant fish', 'The arapaima is one of the largest freshwater fish in the world, up to three metres long. By the 1990s so many had been caught that it was close to disappearing from the lakes beside the Juruá. The people of the villages agreed to guard the lakes against poachers and to catch only a small number each year. The fish have to come to the surface to breathe, so skilled fishermen can count them by eye. In protected lakes there are now many times more of them. The money from the yearly catch has paid for schools, clinics and boats.'],
    ],
    fits: 'No dam crosses the river, and there are hardly any roads near it, so most people travel by boat. In the late 1800s collectors came for rubber, the valuable juice of a forest tree. During the Second World War Brazil sent about 50,000 more people to the Amazon to collect rubber for the Allies. They were called rubber soldiers. Many of them died of disease, and most never got home. The largest town on the river is Cruzeiro do Sul. The Purus is a similar river to the east.',
    km: 3283, rises: 'Highlands of Ucayali, Peru', ends: 'Amazon', through: 'Peru and Brazil', places: 'Cruzeiro do Sul, Eirunepé',
  },
  xingu: {
    text: 'The Xingu is a river in Brazil that flows north for more than 1,200 miles and joins the Amazon near its mouth. The land round its upper part is home to many Indigenous peoples, who live in a large protected area.',
    stories: [
      ['The Villas-Bôas brothers', 'In 1943 three brothers from São Paulo, Orlando, Cláudio and Leonardo Villas-Bôas, joined a government expedition to explore the middle of Brazil. In the area of the upper Xingu they met Indigenous peoples who had had little contact with outsiders. They saw how many died from diseases such as flu and measles. The brothers spent years asking the government to protect them. In 1961 it created the Xingu Indigenous Park, which is about the size of Belgium. Sixteen peoples live there today, and it was the first large area of its kind in Brazil.'],
    ],
    fits: 'Archaeologists have found the remains of large towns near the upper river, with walls and wide roads, that were built about 800 years ago. Today the park is almost surrounded by soya and cattle farms. In the 1980s Raoni, a chief of the Kayapó people, travelled round the world with the singer Sting to ask for help in protecting the forest. He could not stop the Belo Monte Dam, which opened on the lower river in 2016. It took water and fish away from the people who live along a long bend of the river. The Tapajós is the next large river to the west.',
    km: 1640, rises: 'Mato Grosso', ends: 'Amazon, near its mouth', through: 'Brazil', places: 'Altamira',
  },
  tapajos: {
    text: 'The Tapajós is a river in the north of Brazil that joins the Amazon at the city of Santarém. Its water is clear and blue-green, unlike the muddy brown Amazon, and there are white sand beaches near its mouth.',
    stories: [
      ['Henry Ford’s town in the jungle', 'Henry Ford, the American car maker, needed huge amounts of rubber for tyres and wanted to grow his own. In 1928 he began to build a town beside the Tapajós, called Fordlândia, with American houses, a hospital and a golf course. He banned alcohol, and made the Brazilian workers eat American food and keep American hours. In 1930 they rioted. The rubber trees were planted too close together, and insects and disease killed them. Ford sold the land back to Brazil in 1945 at a huge loss. He had never visited it. The empty buildings are still there.'],
    ],
    fits: 'The river is formed where two others, the Juruena and the Teles Pires, meet. Its water is clear because it runs over old, hard rock and carries little soil. The Munduruku people, who live along it, campaigned against a plan for a very large dam, and the government dropped it in 2016. Illegal gold mining is now one of the main problems. The miners use mercury, a poisonous metal, and it gets into the fish that people eat. The Xingu is the next large river to the east and the Madeira is to the west.',
    km: 840, rises: 'Where the Juruena and Teles Pires meet', ends: 'Amazon, at Santarém', through: 'Brazil', places: 'Itaituba, Santarém',
    know: ['Alter do Chão, a village near the mouth, is one of the best-known beach resorts in the Amazon.'],
  },
  ucayali: {
    text: 'The Ucayali is a river in Peru, and one of the two that join to form the Amazon. It comes down from the Andes and flows north through the rainforest. The furthest sources of the Amazon are in the mountains above it.',
    stories: [
      ['Fitzcarraldo: the ship that was pulled over a hill', 'Carlos Fitzcarrald was a rubber trader who worked on the Ucayali in the 1890s. To reach new forests he made hundreds of Indigenous people take a steamboat apart and carry it over a hill to another river. The German film director Werner Herzog used the story in his 1982 film, Fitzcarraldo. Instead of using a model he had a real ship, weighing about 320 tonnes, dragged up a real hill in the jungle. Several people were injured, and the filming took years. It is one of the most famously difficult films ever made.'],
    ],
    fits: 'One of the rivers that feed the Ucayali, the Apurímac, was crossed in the time of the Incas by a bridge made of grass rope. A bridge of the same kind, at Q’eswachaka, is still remade by hand every year. Another, the Urubamba, flows below the Inca city of Machu Picchu. The Shipibo people, who live beside the Ucayali, are known for the maze-like patterns on their cloth and pots. The river meets the Marañón near Iquitos, the largest city in the world that cannot be reached by road.',
    km: 1460, rises: 'Andes, Peru', ends: 'Joins the Marañón to make the Amazon', through: 'Peru', places: 'Atalaya, Pucallpa',
    know: ['Pucallpa is the main port on it, and the end of the main road from Lima to the Peruvian rainforest.'],
  },
  maranon: {
    text: 'The Marañón is a river in Peru, and one of the two that join to form the Amazon. It rises in the Andes, only about 100 miles from the Pacific Ocean. It flows north through deep canyons, then turns east into the rainforest.',
    stories: [
      ['The gorge that opens on to the Amazon', 'The Marañón leaves the mountains through a narrow gorge called the Pongo de Manseriche. The river there shrinks from about 250 metres wide to only 25, and the water is very fast. In 1743 the French scientist Charles-Marie de La Condamine went through it on a raft of light balsa wood, and it took less than an hour. He had been sent to South America to measure the shape of the Earth, and he then travelled the whole length of the Amazon and made the first good scientific map of it.'],
    ],
    fits: 'For a long time people thought that the Marañón was the true source of the Amazon. The other river that forms it, the Ucayali, is now known to be longer. In the mountains above the Marañón, the Chachapoya people built Kuélap, a huge stone fortress, more than 1,000 years ago. In June 2009, 33 people died near Bagua when police broke up a protest by Awajún and other Indigenous people against oil and mining on their land. In 2024 a court in Peru decided that the river has legal rights of its own, after a case brought by Kukama women who live beside it.',
    km: 1737, rises: 'Andes, Peru', ends: 'Joins the Ucayali to make the Amazon', through: 'Peru', places: 'Borja, Nauta',
  },
  magdalena: {
    text: 'The Magdalena is the main river of Colombia. It flows north for about 950 miles, between two ranges of the Andes, to the Caribbean Sea at Barranquilla.',
    stories: [
      ['The last journey of Simón Bolívar', 'Simón Bolívar led the wars that freed Venezuela, Colombia, Ecuador, Peru and Bolivia from Spanish rule. He hoped that they would stay united, but the new countries quarrelled, and he lost his power. In May 1830, aged 46 and very ill, he left Bogotá and travelled down the Magdalena, planning to go to Europe. He got no further than the coast and died there that December. The Colombian author Gabriel García Márquez wrote a novel about the journey, The General in His Labyrinth.'],
    ],
    fits: 'For about 400 years the river was the main route into Colombia, first by canoe and later by steamboat. García Márquez’s novel Love in the Time of Cholera is partly set on one of the boats. Near its start is San Agustín, where hundreds of stone statues were carved by a people who had vanished before the Spanish came. In the second half of the 1900s Colombia had a long war between the army, rebels and other armed groups, and many bodies were thrown into the river. Barranquilla, at its mouth, has one of the largest carnivals in the world.',
    km: 1528, rises: 'Andes, southern Colombia', ends: 'Caribbean Sea, at Barranquilla', through: 'Colombia', places: 'Neiva, Honda, Barranquilla',
    know: ['More than 100 hippos live wild near the river. They are descended from four that the drug lord Pablo Escobar kept in his private zoo, and the government is trying to control their numbers.'],
  },
  parnaiba: {
    text: 'The Parnaíba is a river in the north-east of Brazil. It flows north for about 1,000 miles and forms the border between the states of Maranhão and Piauí. It reaches the Atlantic Ocean through a large delta.',
    stories: [
      ['The Battle of Jenipapo', 'Brazil declared its independence from Portugal in September 1822, but Portuguese troops still held parts of the north. In March 1823 one of their armies marched through Piauí. About 2,000 local cowboys and farmers tried to stop it at the Jenipapo, a small river near Campo Maior. Most had only knives, farm tools and old guns, while the Portuguese had cannons. The Brazilians lost, and hundreds were killed. But they had captured much of the Portuguese army’s supplies, and it soon left and surrendered. The date, 13 March, is on the state’s flag.'],
    ],
    fits: 'The river lies between two very different regions, the wet Amazon forest to the west and the dry inland of north-east Brazil to the east. Its delta has more than 70 islands, with sand dunes and large flocks of bright red birds called scarlet ibises. Teresina, the capital of Piauí, stands on it and is one of the hottest cities in Brazil. In the south of the state is the Serra da Capivara, a World Heritage Site with thousands of ancient cave paintings. The São Francisco is the other large river of the region.',
    km: 1400, rises: 'Barreiras do Piauí, north-east Brazil', ends: 'Atlantic Ocean', through: 'Brazil', places: 'Floriano, Teresina',
    know: ['Its delta is one of the few large ones in the Americas that open straight on to the ocean.'],
  },
  murray: {
    text: 'The Murray is the longest river in Australia, at more than 1,500 miles. It rises in the Australian Alps and forms most of the border between New South Wales and Victoria. It reaches the sea in South Australia.',
    stories: [
      ['Charles Sturt follows the river to the sea', 'In the 1820s British settlers in Australia did not know where the rivers flowing inland went, and many hoped that they led to a great inland sea. In January 1830 Captain Charles Sturt and a small group rowed down the Murrumbidgee, and the current carried them into a much larger river. He named it the Murray, after a British politician. They followed it to its mouth and found only a shallow lagoon that ships could not enter. They then had to row about 900 miles back against the current, almost starving, and Sturt went nearly blind for a time.'],
    ],
    fits: 'The Murray and its longest branch, the Darling, drain about a seventh of Australia, and the area produces more than a third of the country’s food. Four states share the water and have argued over it for more than 100 years. In long droughts so little is left that machines have to dig sand out of the river’s mouth to keep it open. Aboriginal people have lived beside it for more than 40,000 years. The Ngarrindjeri say that it was made by a giant fish, a Murray cod, as it escaped from a hunter.',
    km: 2508, rises: 'Australian Alps', ends: 'Southern Ocean, near Goolwa', through: 'Australia', places: 'Albury, Echuca, Mildura',
    know: ['In the 1800s paddle steamers carried wool along the river. Some still take visitors on trips from the town of Echuca.'],
  },
  darling: {
    text: 'The Darling is a river in the dry west of New South Wales, in Australia, and the longest branch of the Murray. In droughts it can stop flowing completely.',
    stories: [
      ['The death of millions of fish', 'In January 2019 about a million fish died within days near the small town of Menindee, on the Darling. Two farmers made a video of themselves holding huge dead Murray cod that were many decades old, and it was seen around the world. They said that the cause was bad management and not just drought. Cotton farms further up the river had been allowed to take a lot of the water. In the heat the rest filled with algae and lost its oxygen. In March 2023 it happened again, with around 20 million fish.'],
    ],
    fits: 'The Barkandji people have lived beside the river for tens of thousands of years. They call it the Baaka, and their own name means “people of the river”. At Brewarrina, further up, are stone walls that Aboriginal people built to trap fish. They may be among the oldest structures made by humans. In 1860 the explorers Burke and Wills passed through Menindee on their way to cross Australia from south to north. They died on the return journey. The Darling joins the Murray at the town of Wentworth.',
    km: 1472, rises: 'Near Brewarrina, New South Wales', ends: 'Murray, at Wentworth', through: 'Australia', places: 'Bourke, Menindee, Wentworth',
    know: ['Australians say “the back o’ Bourke” for a place that is very far from anywhere. Bourke is a small town on the Darling.'],
  },
  lachlan: {
    text: 'The Lachlan is a river in New South Wales, Australia. It rises in the hills near Canberra and flows west for about 900 miles across farmland. In most years it ends in a large swamp instead of reaching another river.',
    stories: [
      ['The bushranger Ben Hall', 'Bushrangers were outlaws who lived in the Australian countryside, or bush, and robbed travellers. Ben Hall was a farmer near the Lachlan who turned to crime after his wife left him and the police burned his house. In June 1862 he was in the gang that robbed a coach carrying gold at Eugowra, one of the largest gold robberies in Australian history. He once held a whole town prisoner in its hotel for three days, and gave everyone food and drink. He is said never to have killed anyone. Police shot him dead near Forbes in May 1865.'],
    ],
    fits: 'When the river is high enough it flows through the Great Cumbung Swamp to the Murrumbidgee, and so on to the Murray, Australia’s longest river. In 1817 the explorer John Oxley followed the Lachlan until the swamps stopped him. He decided that nobody would ever be able to live in the middle of the country. The land beside it is now used for sheep, wheat and cotton. In November 2022 a sudden flood destroyed much of Eugowra. The Wiradjuri are the Aboriginal people of much of the valley.',
    km: 1440, rises: 'Great Dividing Range, near Gunning', ends: 'Murrumbidgee, near Oxley', through: 'Australia', places: 'Cowra, Forbes',
    know: ['It is named after Lachlan Macquarie, the governor of New South Wales from 1810 to 1821.'],
  },
  fitzroy: {
    text: 'The Fitzroy is a river in the Kimberley, a very remote region in the north-west of Australia. In the rainy season it can be one of the largest rivers in the country. In the dry season it shrinks to a line of pools. It flows into the Indian Ocean near Derby.',
    stories: [
      ['Jandamarra’s war', 'In the 1890s settlers were taking land in the Kimberley for cattle, and the police arrested Aboriginal people who fought back or killed cattle. Jandamarra, a young Bunuba man, worked for the police as a tracker. In 1894 he shot the policeman he worked with and set free a group of his own people, who were in chains. For more than two years he fought the police from caves and gorges, and he knew the land so well that people thought that he had magic powers. Another Aboriginal tracker shot him dead at Tunnel Creek in April 1897.'],
    ],
    fits: 'At Danggu Geikie Gorge the river has cut through white and grey cliffs that were a coral reef about 350 million years ago, when the area was under the sea. The Aboriginal peoples of the valley call the river Martuwarra, and want the law to recognise it as a living thing with rights. In January 2023 it had the worst flood ever recorded in Western Australia. The water destroyed the main bridge at Fitzroy Crossing and many homes. The other large river of the Kimberley is the Ord, to the east.',
    km: 733, rises: 'Kimberley, Western Australia', ends: 'Indian Ocean, at King Sound', through: 'Australia', places: 'Fitzroy Crossing, near Derby',
    know: ['It is one of the last safe places for the largetooth sawfish, a ray with a long, flat snout edged with teeth.', 'It is named after Robert FitzRoy, the captain of HMS Beagle, the ship that carried Charles Darwin round the world.'],
    remember: 'There is another Fitzroy River in Australia, in Queensland. It flows through the city of Rockhampton.',
  },
  ord: {
    text: 'The Ord is a river in the Kimberley, in the far north-west of Australia. A dam built across it in the early 1970s holds back Lake Argyle, one of the largest man-made lakes in the country. The river flows north to the Timor Sea.',
    stories: [
      ['The Durack family’s great cattle drive', 'In 1883 the Duracks, a family of Irish settlers, sent more than 7,000 cattle from Queensland to new land beside the Ord. The journey was about 3,000 miles and took more than two years. About half of the cattle died on the way, and so did several of the men. The family then ran huge farms there. Patrick Durack’s granddaughter Mary wrote a well-known book about them, Kings in Grass Castles. When the dam was built their stone house was taken apart and moved. The Miriwoong people, whose land it was, were not asked before the lake covered it.'],
    ],
    fits: 'The dam was built to water crops in an area where nearly all the rain falls in a few months. At first insects and birds ate almost everything that was planted. Farmers there now grow mangoes, melons and sandalwood, a tree that is valued for its scented oil. Near the river are the Bungle Bungles, striped orange and black domes of rock in Purnululu National Park, a World Heritage Site. The Argyle mine nearby produced about nine tenths of the world’s pink diamonds until it closed in 2020. The Fitzroy is the other large river of the Kimberley.',
    km: 651, rises: 'Kimberley, Western Australia', ends: 'Timor Sea, at Cambridge Gulf', through: 'Australia', places: 'Kununurra, Wyndham',
    know: ['Thousands of freshwater crocodiles live in Lake Argyle.'],
  },
  victoria: {
    text: 'The Victoria is a river in the Northern Territory of Australia. It rises on the edge of the Tanami Desert and flows north for about 350 miles, through red cliffs and cattle country, to the Timor Sea.',
    stories: [
      ['The Wave Hill walk-off', 'In 1966 Aboriginal workers on Australian cattle farms were paid very little, and sometimes only in food. In August that year Vincent Lingiari led 200 Gurindji people away from the Wave Hill cattle station, near the river. It was owned by a British company. At first they asked for fair wages, and then they asked for their land. They camped at Wattie Creek for nine years. In 1975 the prime minister, Gough Whitlam, came to hand part of the land back, and poured soil into Lingiari’s hand. It was a key moment in the struggle for Aboriginal land rights.'],
    ],
    fits: 'Sailors from the British ship HMS Beagle named the river after Queen Victoria in 1839. This was a later voyage than the famous one with Charles Darwin. In 1855 the explorer Augustus Gregory set up a camp here before he crossed the north of Australia. The names and dates that his men cut into a boab, a tree with a very fat trunk, can still be read. The cattle farms in the area are among the largest in the world. The next large river to the west is the Ord.',
    km: 560, rises: 'North of the Tanami Desert', ends: 'Timor Sea, at the Joseph Bonaparte Gulf', through: 'Australia', places: 'Timber Creek',
    know: ['Both freshwater crocodiles and the larger, more dangerous saltwater crocodiles live in it.'],
  },
  burdekin: {
    text: 'The Burdekin is a river in Queensland, in the north-east of Australia. For most of the year it carries little water. After a tropical storm it can become one of the most powerful rivers in the country for a few days. It reaches the Pacific Ocean south of Townsville.',
    stories: [
      ['The sailor who lived with the Aboriginal people', 'James Morrill was an English sailor whose ship was wrecked on a reef in 1846. After about six weeks on a raft he reached the Queensland coast, near the mouth of the Burdekin. The Aboriginal people there took him in, and he lived with them for 17 years. In 1863 he met British settlers, who had just arrived in the area, and is said to have shouted: “Do not shoot me, I am a British object!” He had forgotten some of his English. He asked the settlers to leave some land for the people who had saved him, but they did not.'],
    ],
    fits: 'Floods from the river wash soil and fertiliser from the farms out to sea, where they damage the Great Barrier Reef. The explorer Ludwig Leichhardt named the river in 1845 after the Burdekin family of Sydney, who had helped to pay for his journey. He disappeared in 1848 with all his men on another expedition, and they have never been found. The Burdekin Falls Dam, opened in 1987, stores water for fields of sugar cane and mangoes. The Mitchell, another large river, is further north and flows to the opposite coast.',
    km: 886, rises: 'Near Ingham, Queensland', ends: 'Pacific Ocean, at Upstart Bay', through: 'Australia', places: 'Ayr, Home Hill',
    know: ['The Burdekin Bridge between the towns of Ayr and Home Hill is more than a kilometre long. It was built high enough to stay open in floods.'],
  },
  mitchell: {
    text: 'The Mitchell is a river in Queensland, in the north-east of Australia. It rises close to the east coast, near Cairns, but flows west across the Cape York Peninsula to the Gulf of Carpentaria.',
    stories: [
      ['The Jardine brothers and the Kokoberra', 'In 1864 two young brothers, Frank and Alexander Jardine, drove cattle north through Cape York to a new British settlement at its tip. Aboriginal people tried to stop them from crossing their land. In December, beside the Mitchell, the brothers’ group shot at least 30 of the Kokoberra people, who had only spears. The settlers called it the Battle of the Mitchell. Today it is seen as a massacre. Descendants of the Kokoberra still live near the river’s mouth, in the community of Kowanyama, and their rangers help to look after the river.'],
    ],
    fits: 'In the rainy season the Mitchell carries more water than almost any other river in Australia, and there is no large dam on its main course. Crocodiles, sawfish and barramundi, a large fish that is popular to eat, live in it. The river was named in 1845 after Thomas Mitchell, a Scottish surveyor who mapped much of eastern Australia. The Burdekin is another large river of Queensland, but it flows to the Pacific Ocean, on the east coast.',
    km: 750, rises: 'Near Cairns, Queensland', ends: 'Gulf of Carpentaria', through: 'Australia', places: 'Near Kowanyama',
  },
  fly: {
    text: 'The Fly is the largest river in Papua New Guinea by the amount of water it carries. It rises in the mountains in the middle of the island of New Guinea and flows about 650 miles, through forest and swamp, to the sea in the south.',
    stories: [
      ['Luigi D’Albertis explores the river', 'Luigi D’Albertis was an Italian naturalist, and in 1876 he became the first European to travel far up the Fly. He went about 580 miles in a small steam boat. When people came near he frightened them away with fireworks and gunpowder. He also took objects and even human remains from their empty houses. He collected many birds and plants that were new to science, including a bright red climbing flower that is named after him. Because of his behaviour, later explorers were often met with anger.'],
    ],
    fits: 'The rain in the mountains is among the heaviest in the world, so the Fly carries a huge amount of water for its length. It has no dams. In the 1980s a large copper and gold mine, Ok Tedi, opened near its start, and for decades it put its waste into the river. The fish died and the gardens of about 50,000 people were ruined. They took the Australian company that ran it to court, and in 1996 won money and promises of a clean-up. The Sepik is the other great river of the country, on the northern side of the mountains.',
    km: 1060, rises: 'Star Mountains, New Guinea', ends: 'Gulf of Papua', through: 'Papua New Guinea and Indonesia', places: 'Kiunga, Daru',
    know: ['It is named after HMS Fly, a British navy ship that surveyed the coast in the 1840s.', 'On a map, the border with Indonesia is a straight line except for one bend, where it follows the river.'],
  },
  sepik: {
    text: 'The Sepik is the longest river on the island of New Guinea, at about 700 miles. It winds through swamps and rainforest in the north of Papua New Guinea to the Bismarck Sea, part of the Pacific Ocean.',
    stories: [
      ['The crocodile men', 'Many people along the middle part of the river believe that their ancestors were crocodiles that came out on to the land. In some villages boys go through a long ceremony to become men. Older men make hundreds of small cuts in the skin of their back and chest. When the cuts heal they leave raised scars that look like the skin of a crocodile. The boys stay in a spirit house, a tall, richly carved building that only men may enter, where they learn the traditions of their people.'],
    ],
    fits: 'There are no large towns, mines or dams on the Sepik, and it is one of the least damaged great rivers in the world. About 90 languages are spoken in the area. The people are famous for wood carving, especially masks, which are shown in museums everywhere. The American anthropologist Margaret Mead lived there in the early 1930s and wrote a famous book about how men and women behave in different societies. Local people have campaigned against a plan for a very large copper and gold mine near the river. The country’s other great river is the Fly, in the south.',
    km: 1126, rises: 'Victor Emanuel Range, New Guinea', ends: 'Bismarck Sea', through: 'Papua New Guinea and Indonesia', places: 'Ambunti, Angoram',
    know: ['Unlike most large rivers it has no delta, and flows straight into the sea.'],
  },
  waikato: {
    text: 'The Waikato is the longest river in New Zealand, at 264 miles. It flows out of Lake Taupō, in the middle of the North Island, and runs north past the city of Hamilton to the Tasman Sea.',
    stories: [
      ['The Māori kings and the Waikato War', 'In the 1850s British settlers wanted more and more land from the Māori, the first people of New Zealand. In 1858 several tribes chose a king, Pōtatau Te Wherowhero, whose home was beside the Waikato. They hoped that by uniting they could protect their land. In July 1863 the British governor sent an army into the area, with gunboats on the river. The Māori were defeated, and more than a million acres were taken from them. In 1995 the government apologised, and Queen Elizabeth II signed the law herself. There is still a Māori monarch today.'],
    ],
    fits: 'The Tainui people, the Māori tribes of the region, think of the river as an ancestor. They say that a guardian spirit, called a taniwha, lives at every bend. Eight dams on the river make a large share of the North Island’s electricity. The valley has rich dairy farms, and Hobbiton, the village built for The Lord of the Rings films, is on one of them. The Whanganui begins in the same area of volcanoes, but flows south.',
    km: 425, rises: 'Lake Taupō and the volcanoes above it', ends: 'Tasman Sea', through: 'New Zealand', places: 'Hamilton',
    know: ['Close to Lake Taupō the river is forced through a narrow channel and shoots over the Huka Falls, one of New Zealand’s most visited sights.'],
  },
  clutha: {
    text: 'The Clutha is the second-longest river in New Zealand, and the one that carries the most water. It flows out of Lake Wānaka, in the mountains of the South Island, and runs south-east for 210 miles to the Pacific Ocean.',
    stories: [
      ['The Otago gold rush', 'In May 1861 Gabriel Read, an Australian who had looked for gold in California, found a rich deposit near the Clutha, in the region of Otago. He said that it was shining “like the stars in Orion on a dark, frosty night”. Within a few months thousands of miners had arrived, many from Australia. In 1862 two more men found gold further up the river, and another rush began. Winters were very hard, and some miners froze to death. The nearest port, Dunedin, became the largest and richest town in New Zealand.'],
    ],
    fits: 'The Māori name for the river is Mata-Au. The upper valley has the hottest summers and coldest winters in New Zealand, and is known for cherries, apricots and Pinot Noir wine. Many Chinese miners came in the late 1860s, and the remains of their stone huts can still be seen. In the early 1990s a large dam at Clyde was completed, and its lake covered part of the old town of Cromwell and many orchards. The longest river in the country, the Waikato, is in the North Island.',
    km: 338, rises: 'Lake Wānaka', ends: 'Pacific Ocean', through: 'New Zealand', places: 'Cromwell, Alexandra, Balclutha',
    know: ['“Clutha” comes from the Gaelic name of the Clyde, the river of Glasgow. Many of the first settlers in the area were Scottish.'],
  },
  whanganui: {
    text: 'The Whanganui is a river in the North Island of New Zealand. It rises on the volcano Mount Tongariro and flows for 180 miles through steep, forested hills to the Tasman Sea, at the city of Whanganui.',
    stories: [
      ['The river that is a person in law', 'The Whanganui tribes, who are Māori, the first people of New Zealand, have lived beside the river for hundreds of years. They have a saying: “I am the river, and the river is me.” From the 1870s they protested that the government had taken control of it without their agreement. In 2017 a law was finally passed that gave the river the same legal rights as a person. Two guardians speak for it, one chosen by the government and one by the tribes. It was the first river in the world to be given this status by a parliament.'],
    ],
    fits: 'A Māori legend explains how the river was made. Several mountains were in love with the same one, Pihanga, and fought over her. Mount Taranaki lost to Mount Tongariro and fled to the west coast. He cut a deep channel in the ground as he went, and the river filled it. Around 1900 steamboats took many tourists along it. Today people travel down it by canoe over several days. Many of them stop at the Bridge to Nowhere, a concrete bridge in the forest that was built in the 1930s for a farming settlement that failed. The Waikato, the country’s longest river, starts nearby.',
    km: 290, rises: 'Mount Tongariro', ends: 'Tasman Sea, at Whanganui', through: 'New Zealand', places: 'Taumarunui, Whanganui',
  },
  swan: {
    text: 'The Swan is the river of Perth, the largest city in Western Australia. It is short, but it is more than half a mile wide in places as it passes the city centre. It reaches the Indian Ocean at the port of Fremantle.',
    stories: [
      ['The discovery of black swans', 'For hundreds of years Europeans believed that all swans were white, and a “black swan” meant something impossible. In January 1697 the Dutch captain Willem de Vlamingh, who was searching for a missing ship, explored this river and found that it was full of them. He named it after the birds. In 2007 the writer Nassim Nicholas Taleb used “black swan” as a name for a very important event that nobody expected, and the phrase is now common in business and politics. The bird is the emblem of Western Australia, and it is on the state’s flag.'],
    ],
    fits: 'The British officer James Stirling explored the river in 1827 and was so enthusiastic about it that settlers came from Britain two years later and founded Perth. Much of the soil was poor sand, and the first years were very hard. The Noongar people had lived there for more than 40,000 years. They believe that the river was made by the Wagyl, a snake-like spirit. Their leader Yagan, who resisted the settlers, was shot in 1833, and his head was sent to England. It was finally returned in 1997 and buried in 2010.',
    km: 72, rises: 'East of Perth', ends: 'Indian Ocean, at Fremantle', through: 'Australia', places: 'Perth',
    know: ['Dolphins live in the river and are often seen near the city centre.'],
  },
  yenisei: {
    text: 'The Yenisei is one of the three great rivers of Siberia, in Russia, and carries more water to the Arctic Ocean than any other river. It runs from south to north through the middle of Siberia.',
    stories: [
      ['The family who lived alone for 40 years', 'In 1978 Russian geologists flying over empty forest near a branch of the Yenisei saw a small garden, about 150 miles from the nearest village. A man called Karp Lykov lived there with his four children. They were Old Believers, members of a strict branch of the Russian Orthodox Church. The family had fled into the forest in 1936, after his brother was killed by the Communists. They had never heard of the Second World War. Most of them died within a few years of being found, but the youngest daughter, Agafia, went on living there.'],
    ],
    fits: 'The Yenisei divides the flat plains of western Siberia from the higher land to the east. Its largest branch, the Angara, is the only river that flows out of Lake Baikal, the deepest lake in the world. If both are counted together, it is one of the longest river systems on Earth. Krasnoyarsk is the largest city on it. In June 1908 an object from space exploded over the forest near the Tunguska, another of its branches, and flattened about 80 million trees. The Ob is the next great river to the west and the Lena is to the east.',
    km: 3487, rises: 'Where two streams meet at Kyzyl, in Tuva', ends: 'Arctic Ocean, at the Kara Sea', through: 'Russia', places: 'Kyzyl, Krasnoyarsk, Igarka',
    know: ['It begins at the city of Kyzyl, which has a monument claiming to mark the centre of Asia.'],
    remember: 'From west to east the three great Siberian rivers are the Ob, the Yenisei and the Lena.',
  },
  ob: {
    text: 'The Ob is the most westerly of the three great rivers of Siberia, in Russia. It rises in the Altai Mountains and crosses a huge area of swamp and forest. It ends in a bay of the Arctic Ocean about 600 miles long.',
    stories: [
      ['The tragedy of Nazino Island', 'In May 1933 the Soviet government left about 6,000 people on Nazino, an empty island in the Ob. Joseph Stalin, the country’s leader, wanted to settle Siberia with people he saw as undesirable. Many had been arrested in the streets of Moscow only because they were not carrying their papers. They were given flour, but no tools, shelter or cooking pots. People starved, and some killed and ate others. Within three months about 4,000 had died or disappeared. The report on it was kept secret until 1988.'],
    ],
    fits: 'If its longest branch, the Irtysh, is included, the Ob is about 3,400 miles long, which makes it one of the longest rivers in the world. Most of Russia’s natural gas comes from the land around its lower part, where the Nenets people still travel with herds of reindeer. In spring the ice melts first in the south, while the river’s mouth in the north is still frozen, so the water spreads out in enormous floods. The next great river to the east is the Yenisei.',
    km: 3700, rises: 'Altai Mountains', ends: 'Arctic Ocean, at the Kara Sea', through: 'Russia', places: 'Barnaul, Novosibirsk, Surgut',
    know: ['Novosibirsk, the largest city in Siberia, began in 1893 as a camp for workers who were building a railway bridge over the Ob. The bridge was for the Trans-Siberian Railway, from Moscow to the Pacific.'],
    remember: 'From west to east the three great Siberian rivers are the Ob, the Yenisei and the Lena.',
  },
  lena: {
    text: 'The Lena is the most easterly of the three great rivers of Siberia, in Russia. It rises close to Lake Baikal and flows north through Yakutsk, one of the coldest cities in the world, to the Arctic Ocean.',
    stories: [
      ['The voyage of the Jeannette', 'In 1879 an American ship, the Jeannette, set out to reach the North Pole. It was trapped in the ice for almost two years, and in June 1881 the ice crushed it. The crew of 33 pulled three small boats across the ice for three months, and then sailed for the delta of the Lena. One boat was lost at sea. The captain, George De Long, and most of the men with him reached land but died of cold and hunger before help came. Only 13 of the crew survived. Pieces of the ship were later found near Greenland, which showed that the Arctic ice moves.'],
    ],
    fits: 'In Yakutsk the temperature can fall below minus 50 degrees. The ground is always frozen, so buildings stand on posts to stop their heat from melting it. There is no bridge over the river at the city. People drive across the ice in winter and use a ferry in summer. Further up is a line of tall rock columns called the Lena Pillars, which is a World Heritage Site. The river’s delta is one of the largest in the world. The Yenisei is the next great river to the west.',
    km: 4294, rises: 'Baikal Mountains', ends: 'Arctic Ocean, at the Laptev Sea', through: 'Russia', places: 'Ust-Kut, Yakutsk',
    know: ['Vladimir Lenin, the leader of the Russian Revolution, was born Vladimir Ulyanov. He is often thought to have taken his new name from this river.'],
    remember: 'From west to east the three great Siberian rivers are the Ob, the Yenisei and the Lena.',
  },
};
