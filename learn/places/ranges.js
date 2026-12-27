// What to say about each mountain range in the World Geography quizzes (quizzes/map/topics/ranges.js), by its code.
// Where two share a code in different regions, the region is added, as in the World list (topics/world-list.js).
//
//   text      a short summary, in our own words
//   top       its highest point, and height in metres
//   countries where it is
//   stories   [title, text], each about the place itself: name people and places afresh, and say who they are
//   fits      where it is among its neighbours, and what it has meant to the people round it
//   know      a fact or two that the stories leave out (optional)
//   remember  a way to remember it, if there’s a good one
//
// After a change: npm run check-learn

export const RANGES = {
  alps: {
    text: 'The Alps are the highest mountains that are entirely in Europe. They curve for about 750 miles from the Mediterranean coast of France to Vienna in Austria. The rivers Rhine, Rhône and Po all begin in them.',
    stories: [
      ['The first climb of Mont Blanc', 'Mont Blanc, on the border of France and Italy, is the highest mountain in the Alps. In 1760 Horace-Bénédict de Saussure, a scientist from Geneva, offered a prize to the first person to climb it. For more than 25 years nobody could. On 8 August 1786 two men from the village of Chamonix reached the top: Jacques Balmat, who collected crystals, and Michel-Gabriel Paccard, a doctor. Afterwards Balmat claimed that he had done most of the work and had almost had to drag Paccard up. Historians later showed that this was untrue.'],
      ['The Matterhorn disaster', 'The Matterhorn is a steep, pointed mountain on the border of Switzerland and Italy. On 14 July 1865 the English climber Edward Whymper and six others became the first people to reach its top, ahead of an Italian group. On the way down one man slipped and pulled three others with him. The rope broke and the four fell to their deaths. The accident was reported around the world, and Queen Victoria asked whether climbing should be banned. Instead, more people than ever came to climb in the Alps.'],
    ],
    fits: 'The Alps were pushed up over millions of years as Africa moved north and pressed into Europe. They separate Italy from the countries to the north and west. Several famous generals led armies across them, including Napoleon in 1800. Winter sports holidays began there in the 1860s, when British guests started to stay in Swiss hotels in winter. The Gotthard Base Tunnel, a railway tunnel opened in 2016, is the longest in the world, at 35 miles. The glaciers of the Alps are melting quickly. The Caucasus, on the edge of Europe, is a higher range.',
    top: 'Mont Blanc', height: 4809, countries: 'France, Switzerland, Italy, Monaco, Liechtenstein, Austria, Germany and Slovenia',
    know: ['Hannibal, a general from Carthage in North Africa, took elephants across the Alps in 218 BC to attack Rome.', 'In 1991 walkers found the body of Ötzi, a man who died about 5,300 years ago, preserved in the ice.'],
  },
  pyrenees: {
    text: 'The Pyrenees are the mountains between France and Spain. They stretch for about 270 miles from the Atlantic to the Mediterranean. The tiny country of Andorra is in the middle of them.',
    stories: [
      ['The death of Roland', 'In August 778 the army of Charlemagne, king of the Franks, was returning to France from Spain over the pass of Roncesvalles. The Basques, the people of the western Pyrenees, attacked the soldiers at the back and killed them all. One of the dead was a nobleman called Roland. About 300 years later the battle became the subject of a famous French poem, The Song of Roland. It changed the enemy from Basques to Muslims, and gave Roland a magic sword and a horn that he blows for help too late.'],
      ['Refugees in both directions', 'In early 1939, at the end of the Spanish Civil War, almost half a million people from the losing side walked over the snowy Pyrenees into France. Soon people were escaping the other way. During the Second World War local guides led Jews and Allied airmen across the mountains from occupied France to Spain. The German Jewish writer Walter Benjamin crossed in September 1940. The Spanish police told him that he would be sent back to France, and he killed himself in the border town of Portbou.'],
    ],
    fits: 'The Pyrenees have few easy passes, so for much of history they have cut Spain and Portugal off from the rest of Europe. The Basques live at the western end and the Catalans at the eastern end, on both sides of the border. France and Spain agreed on that border in 1659, and it has hardly changed since. Brown bears almost disappeared from the mountains, and since the 1990s more have been brought from Slovenia. The Cantabrian Mountains continue the line to the west.',
    top: 'Aneto', height: 3404, countries: 'France, Spain and Andorra',
    know: ['The Tour de France often climbs the Tourmalet, a very hard mountain pass here.'],
  },
  apennines: {
    text: 'The Apennines are a long chain of mountains that runs down the middle of Italy, for almost the whole length of the country.',
    stories: [
      ['The revolt of Spartacus', 'Spartacus was a slave in Roman Italy who was forced to fight as a gladiator, to entertain crowds. In 73 BC he and about 70 others escaped from a gladiator school in Capua, armed with kitchen knives. They camped on the volcano Vesuvius, and when soldiers trapped them there they climbed down a cliff on ropes made from vines. Tens of thousands of slaves joined them. For two years they marched up and down Italy and defeated several Roman armies. In 71 BC the general Crassus beat them. About 6,000 prisoners were crucified along the road to Rome.'],
    ],
    fits: 'The mountains made it difficult to travel across Italy, and this helped its regions to keep their own dialects and food. Italy did not become one country until 1861. In the Second World War the Germans defended lines across the Apennines, and the Allies fought for four months to take the hill of Monte Cassino. Earthquakes are common. They killed about 300 people around L’Aquila in 2009 and about 300 around Amatrice in 2016. At their northern end the Apennines meet the Alps.',
    top: 'Corno Grande', height: 2912, countries: 'Italy and San Marino',
    know: ['Wolves live in them, and so does the Marsican brown bear, which is found nowhere else.', 'The Tiber, the river of Rome, and the Arno, the river of Florence, both begin here.'],
  },
  carpathians: {
    text: 'The Carpathians are a long, curved line of mountains in central and eastern Europe. More than half of them are in Romania.',
    stories: [
      ['Vampires and Dracula', 'People in villages around the Carpathians once believed that some of the dead left their graves at night to harm the living. In the 1700s Austrian officials were sent to look at bodies that villagers had dug up, and their reports spread the word “vampire” across Europe. The Irish writer Bram Stoker read about the region in libraries in England. In his novel Dracula, published in 1897, the vampire Count Dracula lives in a castle near the Borgo Pass, a real place in the mountains. Stoker never visited, and no such castle was there. A hotel with that name was built on the pass in the 1980s.'],
    ],
    fits: 'The Carpathians curve for about 900 miles through Czechia, Slovakia, Poland, Hungary, Ukraine, Romania and Serbia. In the winter of 1914 to 1915, during the First World War, Austrian and Russian armies fought in them, and huge numbers of soldiers froze to death. Large areas of old forest remain, with wolves and lynx, and there are many old wooden churches. The highest part is the Tatra Mountains, on the border of Slovakia and Poland. The Alps are to the west and the Balkan Mountains to the south.',
    top: 'Gerlachovský štít', height: 2655, countries: 'Czechia, Poland, Slovakia, Hungary, Ukraine, Romania and Serbia',
    know: ['More brown bears live here than anywhere else in Europe outside Russia.', 'Transylvania, a region of Romania, lies inside their curve.'],
  },
  caucasus: {
    text: 'The Caucasus is a range of high mountains between the Black Sea and the Caspian Sea. It is often described as part of the border between Europe and Asia.',
    stories: [
      ['Imam Shamil’s war against Russia', 'In the 1800s the Russian Empire was trying to conquer the Caucasus. Imam Shamil was a Muslim religious leader from Dagestan, in the east of the mountains. From 1834 he united many of the local peoples and fought the Russians for 25 years with a much smaller force. The writer Leo Tolstoy served in the Russian army there as a young man, and later wrote about the war. Shamil surrendered in 1859. He was surprised to be treated as a celebrity in Russia, and he was given a house to live in.'],
    ],
    fits: 'The Caucasus runs for about 700 miles, and is higher than the Alps. Russia is on the northern side, and Georgia and Azerbaijan are on the southern side. About 50 languages are spoken in the region, and Arab writers called it “the mountain of languages”. In the 1860s Russia forced the Circassians, a people of the west, out of their homeland, and hundreds of thousands died. In the 1990s and 2000s Russia fought two wars in Chechnya, a region that wanted to be independent.',
    top: 'Mount Elbrus', height: 5642, countries: 'Russia, Georgia, Azerbaijan and Armenia',
    know: ['Mount Elbrus, a volcano that has not erupted for almost 2,000 years, is usually counted as the highest mountain in Europe.', 'In Greek myth the god Prometheus gave fire to humans, and was punished by being chained to a mountain in the Caucasus.'],
  },
  ural: {
    text: 'The Urals are a long, low range of mountains that runs from north to south through Russia. They are the usual border between Europe and Asia.',
    stories: [
      ['Factories moved out of reach of Hitler', 'In June 1941 Germany invaded the Soviet Union and moved quickly towards its main cities. To save its factories, the government had more than 1,500 of them taken apart and sent east by train. Many went to the Urals, too far away for the Germans to reach. Workers set up the machines in the freezing cold, sometimes before the new building had a roof. The city of Chelyabinsk made so many tanks that people nicknamed it Tankograd, or “tank city”. These factories helped the Soviet Union to win the war.'],
      ['The Chelyabinsk meteor', 'On the morning of 15 February 2013 a rock from space, about 20 metres wide, exploded in the sky near Chelyabinsk. For a moment it was brighter than the Sun. The shock wave broke windows across the city, and about 1,500 people were hurt, mostly by flying glass. Many drivers in Russia have cameras in their cars, so it was filmed from many places.'],
    ],
    fits: 'The Urals run for about 1,500 miles from the Arctic Ocean to Kazakhstan. They are low because they are very old and have been worn down over about 250 million years. Iron, copper and gold from the mountains made the city of Yekaterinburg rich. The last tsar, Nicholas II, and his family were shot there in July 1918, after the Russian Revolution. Monuments beside the roads mark the place where Europe ends and Asia begins. The huge region to the east is Siberia.',
    top: 'Mount Narodnaya', height: 1894, countries: 'Russia and Kazakhstan',
    know: ['They are among the oldest mountains in the world, and are known for emeralds and other gemstones.'],
  },
  scandinavian: {
    text: 'The Scandinavian Mountains run down the length of Norway and along its border with Sweden. On the western side they meet the sea in fjords, which are long, deep inlets with steep sides.',
    stories: [
      ['The skiers who saved a prince', 'In 1206 there was a civil war in Norway over who should be king. Enemies wanted to capture Haakon, the late king’s son, who was about two years old. Two soldiers from a group called the Birkebeiners carried him to safety over the mountains on skis, through a snowstorm. He grew up to be King Haakon IV, and ruled Norway successfully for 46 years. Every year thousands of people ski about 33 miles along a similar route, in a race called the Birkebeinerrennet. Each carries a pack that weighs about as much as a small child.'],
    ],
    fits: 'Hundreds of millions of years ago these mountains, the hills of Scotland and the Appalachians in North America were part of the same range. Glaciers later carved out the fjords, and some of them are more than 1,000 metres deep. There is little flat land in Norway, and this is one reason why the Vikings went to sea. The Sámi, the native people of the north, have kept herds of reindeer there for centuries. In Norwegian folk tales trolls live in the mountains, and turn to stone if sunlight touches them.',
    top: 'Galdhøpiggen', height: 2469, countries: 'Norway, Sweden and Finland',
    know: ['Galdhøpiggen, in Norway, is the highest mountain in northern Europe.'],
  },
  'dinaric-alps': {
    text: 'The Dinaric Alps are mountains along the eastern side of the Adriatic Sea, from Slovenia to Albania. They are made mostly of limestone, and are full of caves and of rivers that disappear underground.',
    stories: [
      ['The escape across the river Neretva', 'In the Second World War Josip Broz Tito led the Partisans, Yugoslav fighters who resisted the German and Italian occupation from these mountains. In March 1943 they were surrounded beside the river Neretva with about 4,000 wounded people. Tito had the bridge at Jablanica blown up, so that the enemy would think that he was not going to cross. Then his engineers quickly laid planks over the wreck, and his people crossed it at night and escaped. After the war he ruled Yugoslavia until his death in 1980. A film about the battle was made in 1969, and Pablo Picasso designed a poster for it.'],
    ],
    fits: 'The mountains separate the coast from the inland parts of the Balkans, and the two have different histories. For centuries Venice ruled much of the coast, while the Ottoman Turks ruled much of the land behind it. Until the 1990s most of the range was in one country, Yugoslavia, which broke up in a series of wars. In Croatia the Plitvice Lakes flow into one another over waterfalls. The Pindus Mountains of Greece are further south.',
    top: 'Maja Jezercë', height: 2694, countries: 'Italy, Slovenia, Croatia, Bosnia and Herzegovina, Serbia, Montenegro, Kosovo and Albania',
    know: ['The olm, a blind, pale salamander, lives in caves here. People once thought that olms were baby dragons.', 'Limestone country with caves and sinkholes is called karst, after a plateau at the Slovenian end of these mountains.'],
  },
  balkan: {
    text: 'The Balkan Mountains cross Bulgaria from west to east, and reach the Black Sea. The whole Balkan region of south-east Europe is named after them.',
    stories: [
      ['The Battle of Shipka Pass', 'For almost 500 years Bulgaria was ruled by the Ottoman Turks. In 1877 Russia went to war with them, and many Bulgarians joined the Russian side. In August about 7,500 Russians and Bulgarians had to defend the Shipka Pass, an important road over these mountains, against a much larger Turkish army. When they ran out of bullets they threw rocks, and even the bodies of the dead. They held the pass until more soldiers arrived. Russia won the war, and in 1878 a Bulgarian state was created again. A tall stone tower stands on the pass as a memorial.'],
    ],
    fits: 'The mountains divide Bulgaria into two parts. To the north is the plain of the river Danube, and to the south is a warmer area that is famous for growing roses for perfume. “Balkan” is a Turkish word for a wooded mountain. In 1808 a German geographer, August Zeune, wrongly believed that the range stretched all the way across the region, and so he called it the Balkan Peninsula. The name stayed. In songs and stories the haiduks, outlaws who fought the Turks, hide in these mountains.',
    top: 'Botev Peak', height: 2376, countries: 'Bulgaria and Serbia',
  },
  pindus: {
    text: 'The Pindus is a range of mountains that runs from north to south down the middle of mainland Greece.',
    stories: [
      ['Greece says no to Mussolini', 'Early in the morning of 28 October 1940 the Italian ambassador woke Ioannis Metaxas, the ruler of Greece. He demanded that Greece let the army of Mussolini, the Italian dictator, enter the country. Metaxas refused. Italian troops then attacked through the Pindus from Albania. Greek soldiers drove them back, and women from the mountain villages carried ammunition to them on their backs through the snow. It was one of the first defeats on land for Germany and its allies in the Second World War. Greeks celebrate 28 October as a national holiday, Ohi Day, or “No Day”.'],
    ],
    fits: 'The Pindus is so steep that in the past many villages could not be reached in winter. The Vlachs, a people whose language is related to Romanian, traditionally moved their sheep between its high pastures and the plains. At its eastern edge is Meteora, where monks built monasteries on top of tall towers of rock. For centuries visitors were pulled up in a net on a rope. The Dinaric Alps are to the north.',
    top: 'Smolikas', height: 2637, countries: 'Greece and Albania',
    know: ['The Vikos Gorge, in the north of the range, is one of the deepest in the world compared with its width.'],
  },
  cantabrian: {
    text: 'The Cantabrian Mountains run along the north coast of Spain, close to the Atlantic. They continue the line of the Pyrenees to the west.',
    stories: [
      ['The Battle of Covadonga', 'In 711 a Muslim army from North Africa invaded Spain, and it soon controlled almost all of the country. Pelayo was a Christian nobleman who had escaped to the Cantabrian Mountains. In about 722 he and a small group of men defeated a Muslim force near a cave at Covadonga. It was probably a minor battle, but in Spain it is remembered as the start of the Reconquista, the 770-year struggle of Christian kingdoms to take the country back. Pelayo’s kingdom was called Asturias, and the heir to the Spanish throne still has the title Prince or Princess of Asturias.'],
    ],
    fits: 'The mountains stop the rain clouds from the Atlantic. The north side is green and wet, with dairy farms and cider, and the plains to the south are dry. In 1879 an eight-year-old girl called María noticed paintings of bison on the ceiling of a cave at Altamira, while her father was digging in the floor. They are at least 14,000 years old, and at first experts refused to believe that such early people could have made them. The Pyrenees are to the east.',
    top: 'Torre de Cerredo', height: 2648, countries: 'Spain',
    know: ['The best-known part is the Picos de Europa, a group of steep limestone peaks.', 'Brown bears live here.'],
  },
  'sierra-nevada-europe': {
    text: 'The Sierra Nevada is a range in the south of Spain, near the city of Granada. It has the highest mountain in mainland Spain, Mulhacén, and ski slopes from which you can see the Mediterranean.',
    stories: [
      ['The Moor’s last sigh', 'Muslims from North Africa, whom the Spanish called Moors, ruled much of Spain for centuries. By the 1480s only the kingdom of Granada was left. On 2 January 1492 its last king, Boabdil, surrendered the city to the Christian rulers Ferdinand and Isabella. There is a story that he stopped on a pass as he rode away, looked back at his palace, the Alhambra, and wept. The pass is still called the Moor’s Sigh. He was given lands in the Alpujarras, the valleys on the south side of the Sierra Nevada, but soon left for Africa.'],
    ],
    fits: 'Melting snow from the mountains waters the farms below through channels, many of which were dug by the Moors about 1,000 years ago. Before there were refrigerators, men went up at night with mules to bring ice down to Granada. Around 80 kinds of plant grow here and nowhere else in the world. The Sierra Morena is a lower range further north. The mountains called the Sierra Nevada in California were given the same name by the Spanish.',
    top: 'Mulhacén', height: 3479, countries: 'Spain',
    know: ['The name means “snowy range”.', 'Mulhacén is named after a king of Granada, Boabdil’s father, who is said to be buried on it.'],
  },
  'sierra-morena': {
    text: 'The Sierra Morena is a range of low, wooded mountains in the south of Spain. It separates the high plain in the middle of the country from Andalusia.',
    stories: [
      ['The shepherd who showed the way', 'In July 1212 the Christian kings of Castile, Aragon and Navarre were marching south to fight the Almohads, the Muslim rulers of southern Spain. The Almohads were guarding the pass through the Sierra Morena. According to the story, a shepherd showed the kings a different path, which was marked with the skull of a cow. Their army crossed the mountains and won the Battle of Las Navas de Tolosa. Muslim power in Spain never recovered from it. The shepherd’s family is said to have been given the surname Cabeza de Vaca, which means “cow’s head”.'],
    ],
    fits: 'Bandits often robbed travellers in these mountains. In the 1760s the king of Spain brought in German farmers to settle there and make the road safer. The range has been mined for silver, copper and lead since before Roman times. Pigs that eat the acorns from its oak trees produce some of the best Spanish ham. The Sierra Nevada, further south, is much higher.',
    top: 'Bañuela', height: 1332, countries: 'Spain',
    know: ['Part of Miguel de Cervantes’s novel Don Quixote takes place here.', 'It is one of the main homes of the Iberian lynx, a wild cat that almost died out.'],
  },
  jura: {
    text: 'The Jura is a range of mountains along the border of France and Switzerland, north of the Alps. It is made of long, parallel ridges.',
    stories: [
      ['How watchmaking came to the Jura', 'In the late 1600s, according to a Swiss story, a horse dealer showed a broken English watch to a boy called Daniel JeanRichard, who lived in the Jura. He had never seen one before, but he managed to mend it. He then taught himself to make watches and trained others. The farmers in the mountains had little to do in the long, snowy winters, and many families began to make watch parts at home. By the late 1800s whole towns, such as La Chaux-de-Fonds, lived from watchmaking. The area is still the centre of the Swiss watch industry.'],
    ],
    fits: 'The Jura was formed when the growing Alps pushed against flat layers of limestone and folded them, like a carpet that is pushed from one side. Comté cheese comes from the French side, and the strong drink absinthe was first made in the Swiss valley of Val-de-Travers. In early 1871, near the end of a war between France and Prussia, a beaten French army of about 87,000 men walked over these mountains into Switzerland, where it gave up its weapons. The Vosges are to the north.',
    top: 'Crêt de la Neige', height: 1720, countries: 'France and Switzerland',
    know: ['The Jurassic period, when many of the dinosaurs lived, is named after these mountains. Rocks of that age were first studied here.'],
  },
  vosges: {
    text: 'The Vosges are rounded, wooded mountains in eastern France. They look across the valley of the Rhine to the Black Forest in Germany.',
    stories: [
      ['The battle for one hill', 'Germany took the region of Alsace from France in 1871, so in 1914 the border between the two countries ran along the Vosges. When the First World War began the French tried to win it back. During 1915 both armies fought again and again for one hill, Hartmannswillerkopf, which has a view over the plain of Alsace. The top was taken and lost several times. Thousands of soldiers died there, and neither side gained anything important. In August 2014, 100 years after the war began, the presidents of France and Germany embraced at the memorial on the hill.'],
    ],
    fits: 'The Vosges and the Black Forest were once a single block of mountains. The ground between them sank, and the Rhine now flows through the gap. Alsace, between the mountains and the river, passed between France and Germany four times from 1871 to 1945. Some of the highest tops are bare grass and are called ballons. Munster cheese is made on the farms there. The Moselle, a river known for its wine, begins in the Vosges. The Jura is to the south.',
    top: 'Grand Ballon', height: 1424, countries: 'France',
  },
  ardennes: {
    text: 'The Ardennes are an area of wooded hills with deep, winding valleys. Most of it is in the south of Belgium, and the rest is in Luxembourg, France and Germany.',
    stories: [
      ['The Battle of the Bulge', 'By December 1944 the Allies had freed most of France and Belgium from the Germans. On 16 December Hitler launched a surprise attack with more than 200,000 men through the snowy Ardennes, where there were few American soldiers. His army pushed a large bulge into the American line and surrounded the town of Bastogne. On 22 December the Germans told the American commander there, General Anthony McAuliffe, to surrender. His whole written reply was “NUTS!”, meaning no. Help reached the town four days later. The Germans were beaten, but about 19,000 Americans were killed, more than in any other battle that they fought in the war.'],
    ],
    fits: 'Before the Second World War the French believed that tanks could not get through the forests and valleys of the Ardennes, so they left the area lightly defended. In May 1940 the German army came exactly that way, and France was defeated in six weeks. The town of Spa has springs that people have visited for their health for centuries, and all other spas are named after it. The Belgian Grand Prix, a Formula One race, is held near by. The region is also known for its smoked ham.',
    top: 'Signal de Botrange', height: 694, countries: 'Belgium, Luxembourg, France and Germany',
    know: ['The river Meuse flows through the hills.'],
  },
  harz: {
    text: 'The Harz is the highest range of mountains in northern Germany. It was once an important place for mining silver.',
    stories: [
      ['The witches of the Brocken', 'The Brocken is the highest mountain in the Harz. In German folklore witches from all over the country fly there on broomsticks on the night of 30 April, called Walpurgis Night, to dance with the devil. The writer Goethe climbed the mountain in 1777, and later put the witches’ dance into his famous play Faust. The top is often in fog. When the Sun is low behind you, your shadow can appear on the mist, huge and with a rainbow around its head. This is called a Brocken spectre. People still dress up as witches in the villages on 30 April.'],
    ],
    fits: 'The Harz rises suddenly out of the flat land of northern Germany. The mine at Rammelsberg, beside the town of Goslar, was worked for more than 1,000 years, and German emperors had a palace there because of its silver. In the Second World War prisoners were forced to build V-2 rockets in tunnels near Nordhausen, and about 20,000 of them died. In the Cold War the border between East and West Germany ran through the mountains, and the Brocken was closed to the public because it was used for spying on the West.',
    top: 'Brocken', height: 1141, countries: 'Germany',
    know: ['A steam railway still carries visitors to the top of the Brocken.'],
  },
  ore: {
    text: 'The Ore Mountains are on the border of Germany and Czechia. Silver, tin and other metals were mined there for about 800 years.',
    stories: [
      ['Where the word “dollar” comes from', 'In 1516 a rich silver mine was found at Joachimsthal, on the Czech side of the mountains, a place now called Jáchymov. The nobleman who owned it made large silver coins there. They were called Joachimsthalers, or thalers for short. They were used across Europe, and the English version of the word became “dollar”. The same mines also produced a heavy black mineral that contains uranium. In 1898 Marie and Pierre Curie, working in Paris, discovered the element radium in it. After the Second World War prisoners were forced to dig uranium there for Soviet nuclear bombs.'],
    ],
    fits: 'Georgius Agricola, a town doctor in the area, wrote one of the first scientific books about mining, published in 1556. Miners blamed goblins for ores that looked valuable but were not, and the names of the metals cobalt and nickel come from words for these goblins. When the mines closed, people made a living by carving wooden toys. Nutcracker figures and Christmas pyramids, wooden decorations that turn above candles, are still made in the villages. The Bohemian Forest is to the south-west and the Sudetes to the east.',
    top: 'Klínovec', height: 1244, countries: 'Czechia and Germany',
  },
  'bohemian-forest': {
    text: 'The Bohemian Forest is a range of low, thickly wooded mountains on the border of Czechia, Germany and Austria. The Vltava, the river that flows through Prague, begins here.',
    stories: [
      ['The smuggler who led people to freedom', 'After 1948 Czechoslovakia had a Communist government that did not let people leave the country. Fences and armed guards closed the border through this forest, which the Czechs call Šumava. Josef Hasil was a border guard who decided to help people escape. He led them through the bogs at night to West Germany, and people called him the King of Šumava. He was caught in 1948, but escaped from a labour camp and continued. His brother was shot dead by guards. Hasil later moved to the United States. In 2001 the Czech president, Václav Havel, gave him a medal.'],
    ],
    fits: 'Most of the people who lived in the forest spoke German. They were forced to leave Czechoslovakia after the Second World War, and many of their villages were destroyed. For the next 40 years almost nobody was allowed near the border, so lynx and other wild animals did well. Today there is a national park on each side. The area has made glass for centuries, and the trees provided fuel for the furnaces. The Ore Mountains are to the north and the Alps to the south.',
    top: 'Großer Arber', height: 1456, countries: 'Czechia, Germany and Austria',
  },
  sudetes: {
    text: 'The Sudetes are mountains along the border of Czechia and Poland. The Elbe, one of the main rivers of Germany, begins in the highest part, which is called the Giant Mountains.',
    stories: [
      ['The Munich Agreement', 'In 1938 about three million Germans lived in the border areas of Czechoslovakia. The areas were called the Sudetenland, after these mountains. Hitler demanded that they become part of Germany, and threatened war. On 30 September, at a meeting in Munich, Britain, France and Italy agreed to let him have them. Czechoslovakia was not invited. The British prime minister, Neville Chamberlain, went home and said that he had brought “peace for our time”. Six months later Hitler took the rest of the Czech lands. In September 1939 he invaded Poland, and the Second World War began.'],
    ],
    fits: 'After the war almost all the Germans were forced to leave, on both sides of the border, and Czechs and Poles moved in. In the folklore of the Giant Mountains a spirit called Rübezahl in German and Krakonoš in Czech controls the weather, helps the poor and punishes anyone who makes fun of him. Gregor Mendel, the monk who discovered the basic laws of heredity by growing peas, was born just south of the eastern end of the range, in 1822. The Carpathians begin to the east.',
    top: 'Sněžka', height: 1603, countries: 'Czechia, Poland and Germany',
  },
  grampians: {
    text: 'The Grampians cover much of the Scottish Highlands. They include Ben Nevis, the highest mountain in Britain, and the Cairngorms.',
    stories: [
      ['The Battle of Mons Graupius', 'In about AD 83 the Roman governor of Britain, Agricola, led an army into northern Scotland. At a place called Mons Graupius he defeated the Caledonians, the people who lived there. The only account was written by the historian Tacitus, who was married to Agricola’s daughter. In it the Caledonian leader, Calgacus, says of the Romans: “They make a desert and call it peace.” Tacitus probably invented the speech. The Romans soon left the Highlands and never conquered them. Nobody knows where the battle was fought.'],
    ],
    fits: 'The name Grampian comes from Mons Graupius, which was misspelled in an early printed book. The Great Glen, a long valley that contains Loch Ness, separates these mountains from the Highlands further north. In the west is Glen Coe, where in 1692 government soldiers murdered about 30 members of the MacDonald clan who had given them food and shelter. The Cairngorms, in the east, have Britain’s only herd of reindeer that roams freely. They were brought from Sweden in 1952.',
    top: 'Ben Nevis', height: 1345, countries: 'United Kingdom',
    know: ['From 1883 to 1904 people lived in a weather station on the top of Ben Nevis.'],
  },
  cambrian: {
    text: 'The Cambrian Mountains are the high land that runs down the middle of Wales. Today the name is mostly used for mid Wales, where the highest point is Plynlimon. In its older, wider meaning it includes Snowdon, or Yr Wyddfa, the highest mountain in Wales.',
    stories: [
      ['The drovers', 'For hundreds of years, before there were railways, men called drovers walked cattle, sheep and geese from Wales to be sold in England. Their routes crossed these mountains, and some went as far as London, about 200 miles away. The cattle were given iron shoes, and the feet of the geese were covered with tar and sand to protect them. Drovers were trusted to carry money for other people as well. One of them, David Jones, opened a bank in the town of Llandovery in 1799. It was called the Bank of the Black Ox, and its banknotes had a picture of a black ox.'],
    ],
    fits: 'Few people live in these hills, and they make it slow to travel between north and south Wales. Monks at the abbey of Strata Florida kept large flocks of sheep there from the 1100s. In the 1890s and 1900s dams were built in the Elan Valley to send water to Birmingham, in England. The Cambrian period, the time about 500 million years ago when most of the main groups of animals first appeared, is named after Wales. By the 1930s only a few pairs of red kites, a large bird of prey, were left in Britain, and all of them were here.',
    top: 'Snowdon (Yr Wyddfa)', height: 1085, countries: 'United Kingdom',
    know: ['The Severn and the Wye, two of the longest rivers in Britain, both begin on Plynlimon, about two miles apart.'],
  },
  himalayas: {
    text: 'The Himalayas are the highest mountains in the world. They stretch for about 1,500 miles between India and the high plateau of Tibet, and they are still rising.',
    stories: [
      ['The first people to climb Everest', 'Mount Everest, on the border of Nepal and China, is the highest mountain in the world. In June 1924 the British climbers George Mallory and Andrew Irvine disappeared near its top. Nobody knows whether they reached it. Mallory had been asked why he wanted to climb it, and is famous for the reply: “Because it’s there.” His body was found in 1999. On 29 May 1953 Edmund Hillary, a beekeeper from New Zealand, and Tenzing Norgay, a Sherpa from Nepal, became the first people known to reach the top. The news arrived in London on the day that Queen Elizabeth II was crowned.'],
      ['The yeti', 'The Sherpas, a people who live in the mountains of Nepal, tell stories of the yeti, a large, hairy creature like an ape. In 1921 a British expedition saw big footprints in the snow. A journalist translated a local name for the creature badly and called it “the Abominable Snowman”. In 1951 the climber Eric Shipton photographed a very large footprint, and many people went to look for the animal. Scientists have tested hair and bones that were said to come from yetis. Nearly all of them came from bears.'],
    ],
    fits: 'The Himalayas began to form about 50 million years ago, when the land that is now India pressed into the rest of Asia. The rock at the top of Everest contains the remains of sea creatures, because it was once under an ocean. The mountains stop the monsoon rain from reaching Tibet, which is cold and dry. The Indus, the Ganges and the Brahmaputra all begin in or near them, and hundreds of millions of people depend on these rivers. Many of the mountains are holy to Hindus and Buddhists. The Karakoram is a separate range to the north-west.',
    top: 'Mount Everest', height: 8849, countries: 'Bhutan, China, India, Nepal and Pakistan',
    know: ['The name comes from Sanskrit, an ancient language of India, and means “home of snow”.'],
  },
  karakoram: {
    text: 'The Karakoram is the second-highest mountain range in the world, on the borders of Pakistan, India and China. Four of its mountains are more than 8,000 metres high, and one of them is K2.',
    stories: [
      ['The first climb of K2', 'K2 is the second-highest mountain in the world, and it is harder and more dangerous to climb than Everest. On 31 July 1954 two Italians, Achille Compagnoni and Lino Lacedelli, were the first to reach the top. The night before, their teammate Walter Bonatti and a Pakistani porter, Amir Mehdi, had carried up the oxygen that they needed. The two climbers had moved their tent, and so Bonatti and Mehdi had to spend the night outside in the snow. Mehdi lost his toes to frostbite. Bonatti was blamed for things that he had not done, and it took about 50 years for the Italian Alpine Club to accept his account.'],
    ],
    fits: 'The Karakoram has some of the longest glaciers in the world outside the polar regions. India and Pakistan both claim the Siachen Glacier, and since 1984 their soldiers have been stationed there, more than 5,000 metres up. Far more of them have died from cold and avalanches than from fighting. The Karakoram Highway, built by Pakistan and China and completed in the 1970s, crosses the mountains. Hundreds of workers died during its construction. The Himalayas are to the south-east and the Hindu Kush to the west.',
    top: 'K2', height: 8611, countries: 'China, India and Pakistan',
    know: ['K2 got its name from a British surveyor in 1856, who numbered the mountains as he measured them. K stood for Karakoram.', 'The name Karakoram means “black gravel” in Turkic languages.'],
  },
  'hindu-kush': {
    text: 'The Hindu Kush is a range of high mountains that runs through the middle of Afghanistan and into northern Pakistan.',
    stories: [
      ['The Kalash and Nuristan', 'For hundreds of years after the rest of Afghanistan became Muslim, the people of some remote valleys in the Hindu Kush kept their own ancient religion, with many gods. Muslims called the area Kafiristan, “land of the unbelievers”. Rudyard Kipling set his story The Man Who Would Be King there. In 1896 the ruler of Afghanistan, Abdur Rahman Khan, conquered it, made the people become Muslims, and changed its name to Nuristan, “land of light”. In Pakistan, across the border, a few thousand people called the Kalash still keep a similar religion.'],
    ],
    fits: 'Alexander the Great led his army over these mountains in 329 BC, on his way to conquer Central Asia. They divide the north of Afghanistan from the south. In 1964 Soviet engineers completed the Salang Tunnel under them, to link the two by road. In the 1980s fighters in the Panjshir valley resisted the Soviet army there. Lapis lazuli, a deep blue stone, has been mined here for thousands of years, and some was used in the mask of the Egyptian king Tutankhamun. The Pamirs and the Karakoram are at the eastern end.',
    top: 'Tirich Mir', height: 7708, countries: 'Afghanistan, Pakistan and Tajikistan',
    know: ['The Khyber Pass, a famous route between Afghanistan and Pakistan, is in the hills just to the south.'],
  },
  pamirs: {
    text: 'The Pamirs are a group of high, cold mountains in Central Asia, mostly in Tajikistan. Several of the great ranges of Asia meet there, and the area is known as the Roof of the World.',
    stories: [
      ['Marco Polo and the giant sheep', 'Marco Polo was a merchant from Venice who crossed the Pamirs in the 1270s, on his way to China. In his book he said that the place was so high and cold that there were no birds, and that fire did not burn as well there as it did elsewhere. He also described wild sheep with enormous curved horns. Many readers in Europe did not believe his stories. In 1838 John Wood, a British naval officer, visited the area and collected some of the horns. The animal is now called the Marco Polo sheep, and its horns can be more than 1.4 metres long.'],
    ],
    fits: 'The Tian Shan, the Karakoram, the Kunlun and the Hindu Kush all spread out from here. In the 1800s Britain, which ruled India, and Russia both wanted to control the area. In the 1890s they agreed that a thin strip of Afghanistan, the Wakhan Corridor, should lie between their empires. In 1911 an earthquake caused a landslide that blocked a valley and made the Usoi Dam, the highest natural dam in the world. Most of the Pamiri people are Ismailis, Muslims whose spiritual leader is the Aga Khan.',
    top: 'Kongur Tagh', height: 7649, countries: 'Tajikistan, Kyrgyzstan, Afghanistan and China',
    know: ['The Pamir Highway, which crosses them, is one of the highest international roads in the world.'],
  },
  'tian-shan': {
    text: 'The Tian Shan is a long range of mountains in Central Asia. It covers most of Kyrgyzstan and stretches into China, Kazakhstan and Uzbekistan.',
    stories: [
      ['Zhang Qian and the start of the Silk Road', 'In 138 BC the emperor of China sent an official called Zhang Qian west to find allies against the Xiongnu, nomads who attacked China from the north. The Xiongnu captured him and held him for about ten years. He escaped, continued his journey, and came home 13 years after he had left. He had found no allies, but he told the emperor about the rich countries beyond the mountains, and about their excellent horses. China wanted the horses and began to trade silk with the west. The routes that developed are now called the Silk Road.'],
    ],
    fits: 'The Tian Shan is about 1,500 miles long. The Silk Road ran along both its northern and southern sides, and the Taklamakan Desert is to the south. Its melting snow and ice supply water to much of Central Asia. Snow leopards live there, and some hunters still train golden eagles to catch foxes and hares. At Arslanbob, in Kyrgyzstan, is one of the largest natural walnut forests in the world. The Pamirs are to the south-west.',
    top: 'Jengish Chokusu', height: 7439, countries: 'Kyrgyzstan, China, Kazakhstan and Uzbekistan',
    know: ['The name is Chinese for “heavenly mountains”.', 'The wild apples from which our apples come still grow on its slopes.'],
  },
  kunlun: {
    text: 'The Kunlun Mountains are one of the longest ranges in Asia, at more than 1,800 miles. They run along the northern edge of the high plateau of Tibet, in China.',
    stories: [
      ['The Queen Mother of the West', 'In old Chinese stories a mountain called Kunlun is a paradise where the gods live. Its ruler is a goddess called the Queen Mother of the West. In her garden are peach trees that bear fruit only once in thousands of years, and anyone who eats a peach will live for ever. In the famous novel Journey to the West, from the 1500s, the Monkey King is asked to guard the peaches and eats them himself. The real Kunlun Mountains were named after the mountain in the stories.'],
    ],
    fits: 'For thousands of years jade, a green or white stone that the Chinese valued more than gold, has been collected from the rivers that flow from the Kunlun to the town of Hotan. In 2006 a railway to Lhasa, the capital of Tibet, was opened across the mountains. It is the highest railway in the world, and extra oxygen is supplied inside the trains. The Yellow River begins near the eastern end of the range. The Karakoram is to the south-west and the Altyn-Tagh to the north.',
    top: 'Liushi Shan', height: 7167, countries: 'China',
  },
  'altyn-tagh': {
    text: 'The Altyn-Tagh is a range of mountains in north-west China. It separates the high plateau of Tibet from the deserts to the north.',
    stories: [
      ['Wild camels in a nuclear test area', 'The dry land north of these mountains, around the old lake bed of Lop Nur, is where China tested its nuclear weapons from 1964 to 1996. People were kept out, and so wild camels survived there although hunters had killed them almost everywhere else. They have two humps and are a separate species from the camels that people keep. They can drink water that is saltier than the sea. In the 1990s John Hare, a British explorer, was allowed in to study them, and he helped to persuade China to create a reserve. Only about 1,000 wild camels are left, in China and Mongolia.'],
    ],
    fits: 'The Altyn-Tagh lies along one of the longest faults, or cracks, in the Earth’s crust. The plateau of Tibet is slowly moving north-east along it. The southern branch of the Silk Road, the old trade route between China and the west, ran along the foot of the mountains. At Miran, one of its ruined towns, archaeologists found wall paintings of winged figures like angels, made around 1,800 years ago. The Kunlun Mountains are to the south-west and the Qilian Mountains to the east.',
    top: 'Sulamutag Feng', height: 6245, countries: 'China',
    know: ['The name is Turkic for “gold mountain”.'],
  },
  qilian: {
    text: 'The Qilian Mountains are in north-west China, on the north-eastern edge of the high plateau of Tibet. Streams from their melting snow water a line of towns in the dry land below.',
    stories: [
      ['The hidden library at Dunhuang', 'Near the town of Dunhuang, west of these mountains, are hundreds of caves that Buddhist monks decorated with paintings and statues over about 1,000 years. In 1900 Wang Yuanlu, a monk who looked after them, found a small room that had been sealed for about 900 years. It held around 50,000 old documents and paintings. In 1907 the explorer Aurel Stein, who worked for the British, paid Wang £130 for thousands of them. One was the Diamond Sutra, printed in the year 868, the oldest printed book with a date. It is now in the British Library, and many Chinese people think that it was stolen.'],
    ],
    fits: 'The narrow strip of land below the mountains is called the Hexi Corridor. It has mountains on one side and desert on the other, and for centuries it was the main way from China to the west. Traders on the Silk Road, the old trade route, had to use it. In 121 BC a young Chinese general, Huo Qubing, won it from the Xiongnu, a nomadic people. The Altyn-Tagh is to the west.',
    top: 'Kangze Gyai', height: 5808, countries: 'China',
    know: ['Jiayuguan, a fort at the western end of the Great Wall of China, is close to the mountains.'],
  },
  altai: {
    text: 'The Altai Mountains are in the middle of Asia, where Russia, China, Mongolia and Kazakhstan meet. Two long rivers of Siberia, the Ob and the Irtysh, begin in them.',
    stories: [
      ['The Siberian Ice Maiden', 'In 1993 the Russian archaeologist Natalia Polosmak opened a grave on the Ukok plateau, high in the Altai. Water had frozen inside it, and she had to melt the ice with hot water. In it was the body of a woman who had died in her twenties, about 2,500 years ago. She was wearing a silk blouse and a tall headdress, and tattoos of animals on her skin could still be seen. Six horses had been buried with her. She was taken away to be studied. Local people believed that this had angered her spirit and caused an earthquake, and in 2012 she was returned to a museum in the Altai.'],
    ],
    fits: 'In the Denisova Cave, in the Russian part, scientists studied a small finger bone and announced in 2010 that it came from an unknown group of early humans. They are now called the Denisovans. Another bone from the cave, about 90,000 years old, belonged to a girl whose mother was a Neanderthal and whose father was a Denisovan. The first speakers of Turkic languages may have come from near these mountains. The Tian Shan is to the south-west.',
    top: 'Belukha', height: 4506, countries: 'Russia, Kazakhstan, Mongolia and China',
    know: ['The name is usually said to mean “golden mountains”.'],
  },
  tarbagatai: {
    text: 'The Tarbagatai Mountains are a little-known range on the border of Kazakhstan and China.',
    stories: [
      ['Refugees across the border', 'People have escaped over these hills in both directions. In 1920, near the end of the Russian Civil War, the last soldiers who had fought for the old Russian government in this area retreated into China, with many families. Thousands lived in poor camps near the town of Tacheng, and many died of a disease called typhus. In 1962, after a terrible famine in China, more than 60,000 people, most of them Kazakhs and Uyghurs, crossed the other way into the Soviet Union in a few weeks. China then closed the border.'],
    ],
    fits: 'There is low ground on both sides of this range, and it has been a natural way from Mongolia to the west since ancient times. The armies of Genghis Khan came through the area in the early 1200s. Wild apple and almond trees grow on the slopes, and tulips flower there in spring. The Altai Mountains to the north and the Tian Shan to the south are both much higher.',
    top: 'Tastau', height: 2992, countries: 'China and Kazakhstan',
    know: ['They are named after the marmot, a large ground squirrel that is common here.'],
  },
  'greater-khingan': {
    text: 'The Greater Khingan is a range of old, wooded mountains in Inner Mongolia, a region of northern China. It separates the grasslands of Mongolia from the plains of north-east China.',
    stories: [
      ['The cave of the emperor’s ancestors', 'In the 400s northern China was ruled by the Tuoba, a people who had come from the forests of the north. An old Chinese history says that in 443 their emperor sent officials to a cave where his ancestors had lived, to thank them, and that a prayer was carved on the wall. Nobody knew where the cave was. In 1980 Mi Wenping, an archaeologist, was in the Gaxian Cave in the Greater Khingan when he noticed carved writing under the moss. It was the same prayer. It proved where the Tuoba had come from.'],
    ],
    fits: 'The Oroqen people lived in these forests as hunters, with horses and reindeer, until the late 1900s. In August 1945 the Soviet Union attacked the Japanese army that was occupying this part of China. A Soviet tank army crossed the mountains, which the Japanese had thought impossible, and the campaign was over within days. In May 1987 one of the largest forest fires in modern history burned here for about four weeks. The Lesser Khingan is to the east.',
    top: 'Huanggangliang', height: 2035, countries: 'China',
  },
  'lesser-khingan': {
    text: 'The Lesser Khingan is a range of low, wooded mountains in the far north-east of China, close to the river Amur and the border with Russia.',
    stories: [
      ['Students sent to the countryside', 'In the late 1960s Mao Zedong, the leader of China, ordered millions of young people from the cities to go and live in the countryside and learn from farmers. Hundreds of thousands were sent to this cold, empty corner of the country, which was called the Great Northern Wilderness. Winter temperatures there can fall below –30°C. They cut down trees, drained marshes and made new farmland. Many missed their education, and most could not return home until the late 1970s. The area is now one of China’s most important places for growing grain.'],
    ],
    fits: 'The city of Yichun, in the middle of the mountains, was built for the timber industry. So many trees were cut down that in 2013 the government stopped commercial logging there, and the city now depends more on visitors. Dinosaur fossils have been found at Jiayin, beside the Amur. A few Siberian tigers have begun to come back into the area from Russia. The Greater Khingan is a higher range to the west.',
    top: 'Pingdingshan', height: 1429, countries: 'China and Russia',
    know: ['The forests are known for the Korean pine, a tall tree with seeds that people eat.'],
  },
  'sikhote-alin': {
    text: 'The Sikhote-Alin is a range of mountains along the Pacific coast in the far south-east of Russia, north of the city of Vladivostok.',
    stories: [
      ['Dersu Uzala, the hunter', 'In the early 1900s Vladimir Arsenyev, a Russian army officer, was sent to map these mountains, and met Dersu Uzala, an old hunter of the Nanai people. Dersu became his guide. He could read the smallest signs in the forest, and he spoke of animals, trees and fire as people. Once, in a snowstorm, he saved Arsenyev’s life by quickly building a shelter from reeds. When his eyesight failed he went to live with Arsenyev in the city of Khabarovsk. He was unhappy there, and was murdered on his way back to the forest. The Japanese director Akira Kurosawa made a film about him, which won an Oscar in 1976.'],
    ],
    fits: 'In these forests plants from the cold north grow beside plants from the warm south. Most of the world’s Siberian tigers live here. In the 1940s only about 40 were left, but the animals were protected and there are now several hundred in the wild. In February 1947 a large iron meteorite broke up above the mountains and made more than 100 craters. The river Amur flows round the northern side.',
    top: 'Tordoki Yani', height: 2090, countries: 'Russia',
  },
  dabie: {
    text: 'The Dabie Mountains are in the middle of eastern China. They separate the river Yangtze to the south from the river Huai to the north.',
    stories: [
      ['An army marches into the mountains', 'In 1947 China was in a civil war between the Communists and the government, which was led by the Nationalists. In August two Communist leaders, Liu Bocheng and Deng Xiaoping, took about 120,000 soldiers on a march of about 300 miles, through land that the enemy held, to the Dabie Mountains. They left their heavy guns behind and had no winter clothes, so they made their own coats from local cotton. From there they threatened Nanjing, the Nationalist capital, and this helped to turn the war in their favour. The Communists won in 1949. Deng became the leader of China in 1978.'],
    ],
    fits: 'Many Communist soldiers came from these poor hills, and dozens of them became generals. Jinzhai is known in China as “the county of generals”. Geologists come to study the rocks, which contain tiny diamonds. These show that the rock was once pushed more than 60 miles down into the Earth and later came back up. Tea is grown on the slopes. The Nanling and Wuyi mountains are further south.',
    top: 'Baimajian', height: 1777, countries: 'China',
  },
  nanling: {
    text: 'The Nanling Mountains are a group of ranges in southern China. They separate the warm far south, around Guangzhou and Hong Kong, from the rest of the country.',
    stories: [
      ['The road over the Plum Pass', 'In 716 Zhang Jiuling, an official who had been born in the south, had a proper road built over the Nanling at a place called Meiguan, or Plum Pass. For more than 1,000 years it was the main route between the port of Guangzhou, once called Canton in English, and the capital in the north. Spices, ivory and other goods from overseas were carried over it by porters. Officials who had displeased the emperor were sent away to the south along the same road, and many wrote sad poems there. The plum trees at the pass still attract visitors when they flower in winter.'],
    ],
    fits: 'North of the mountains the rain flows to the Yangtze, and to the south it flows to the Pearl River. The range keeps out much of the cold northern air, so the south rarely has snow. In January 2008, unusually, snow and ice cut the railways and power lines here just before Chinese New Year, and hundreds of thousands of travellers were stuck in Guangzhou. South of the mountains many people speak Cantonese instead of Mandarin. The Wuyi Mountains are to the east.',
    top: 'Kitten Mountain', height: 2142, countries: 'China',
    know: ['Nanling means “southern ridges”. They are also called the Five Ridges.'],
  },
  wuyi: {
    text: 'The Wuyi Mountains are in south-east China, on the border of the provinces of Fujian and Jiangxi. They are famous for tea and for their red cliffs.',
    stories: [
      ['The man who took China’s tea', 'In the 1840s nearly all the tea that the British drank came from China, which kept its methods secret. The British East India Company wanted to grow its own tea in India. It hired a Scottish plant collector, Robert Fortune, and foreigners were not allowed to travel inland, so he shaved his head and dressed as a Chinese man. In 1849 he reached the Wuyi Mountains. He sent about 20,000 tea plants to India, along with Chinese workers who knew how to prepare the leaves. Within a few decades India was producing more tea for Britain than China.'],
    ],
    fits: 'On a cliff here are six very old tea bushes, called Da Hong Pao, or Big Red Robe. According to legend an emperor sent red robes to cover them, because their tea had cured his mother. Twenty grams of their tea was sold for about £18,000 in 2002. Visitors float on bamboo rafts down the Nine Bend River between the cliffs. Zhu Xi, one of China’s most important philosophers, taught here in the 1180s. Lapsang souchong, a tea dried over pine smoke, also comes from the area. The Nanling Mountains are to the south-west.',
    top: 'Huanggang', height: 2158, countries: 'China',
    know: ['Part of the mountains is a World Heritage Site, both for its nature and for its history.'],
  },
  annamite: {
    text: 'The Annamite Range is a line of mountains about 700 miles long in south-east Asia. It forms most of the border between Laos and Vietnam.',
    stories: [
      ['The Ho Chi Minh Trail', 'In the 1960s and early 1970s North Vietnam, which was Communist, was at war with South Vietnam and the United States. It sent soldiers and weapons to the south along a network of hidden paths and roads through these mountains, mostly inside Laos. People called it the Ho Chi Minh Trail, after the North’s leader. At first supplies were pushed on bicycles, and later they went by lorry. American planes dropped millions of tons of bombs on Laos and sprayed the forest with chemicals to kill the leaves. Workers, many of them teenage girls, repaired the damage each night, and the trail was never closed. North Vietnam won the war in 1975.'],
    ],
    fits: 'The mountains separated two different cultures. Vietnam was influenced by China, and Laos by India. Many small ethnic groups live in the hills. Son Doong, in Vietnam, is thought to be the largest cave in the world, and has a forest growing inside it. A local man, Ho Khanh, found it in about 1990, and guided British cavers there in 2009. The Mekong is to the west. Laos still has many unexploded bombs from the war, and people are hurt by them every year.',
    top: 'Phou Bia', height: 2819, countries: 'Laos, Vietnam and Cambodia',
    know: ['The saola, an animal like an antelope with long, straight horns, was discovered here in 1992. It is so rare that it is called the Asian unicorn.'],
  },
  'western-ghats': {
    text: 'The Western Ghats are mountains that run for about 1,000 miles down the west side of India, close to the Arabian Sea.',
    stories: [
      ['Shivaji and his hill forts', 'In the 1600s most of India was ruled by Muslim emperors and sultans. Shivaji was a young Hindu leader of the Maratha people, who lived in the northern part of these mountains. He captured many of the forts that stand on their steep hills. In 1659 the sultan of Bijapur sent a general, Afzal Khan, against him. At a private meeting Afzal Khan tried to stab him, according to the Marathas, but Shivaji was wearing armour under his clothes and killed him with metal claws hidden in his hand. In 1674 he was crowned king at the fort of Raigad. The Marathas later became the strongest power in India.'],
    ],
    fits: 'The monsoon winds from the sea meet these mountains from June to September and drop huge amounts of rain on the western side. The land to the east is much drier. Black pepper grew wild in the south, and European traders came to India for it, starting with the Portuguese explorer Vasco da Gama in 1498. Tea and coffee are now grown on the slopes. The Godavari and the Krishna begin here, but flow right across India to the other coast. The Eastern Ghats, on that side, are lower.',
    top: 'Anamudi', height: 2695, countries: 'India',
    know: ['The mountains have thousands of kinds of plants and animals, and many are found nowhere else.', 'A ghat is a set of steps, such as those that lead down to a river, or a mountain pass.'],
  },
  'eastern-ghats': {
    text: 'The Eastern Ghats are a broken line of hills along the east coast of India. Several large rivers cut through them on their way to the sea.',
    stories: [
      ['The Rampa rebellion', 'In the 1920s the British, who ruled India, did not allow the hill people of this area to farm in the forest as they always had. A young man called Alluri Sitarama Raju, who lived as a holy man, led a rebellion in August 1922. His men had bows and arrows, and attacked police stations to take guns. He is said to have sent letters first to say when he was coming. The British needed almost two years to defeat him. In May 1924 he was captured, tied to a tree and shot. One of the two heroes of the Indian film RRR is based on him.'],
    ],
    fits: 'The Eastern Ghats are older, lower and drier than the Western Ghats on the other side of India. Many Adivasis, the native peoples of India, live in them. In 2013 the Dongria Kondh people held votes in 12 villages and stopped a company from digging a mine on Niyamgiri, a hill that is sacred to them. The temple at Tirumala, near Tirupati, is one of the most visited and richest religious places in the world. It is dedicated to a form of the Hindu god Vishnu.',
    top: 'Arma Konda', height: 1680, countries: 'India',
    know: ['The Godavari and the Krishna, which begin in the Western Ghats, pass through these hills to reach the sea.'],
  },
  vindhya: {
    text: 'The Vindhya Range is a line of low mountains and ridges across the middle of India. It is traditionally the border between the north and the south of the country.',
    stories: [
      ['The mountain that bowed down', 'A Hindu story says that the Vindhya mountains were jealous of Meru, the great mountain at the centre of the world. They grew higher and higher, until the Sun could not get past. The gods asked a wise man called Agastya for help. He told the mountains that he needed to travel south, and asked them to bend down and stay low until he returned. They respected him and agreed. He settled in the south and never came back, and so the mountains have remained low. People in southern India say that he brought learning there, and that he wrote the first grammar of the Tamil language.'],
    ],
    fits: 'North of the range are the plains of the Ganges, where most people speak Hindi or related languages. To the south is the high Deccan plateau. At Bhimbetka, near Bhopal, there are paintings of animals and hunters in rock shelters, and some may be about 10,000 years old. Sandstone from these hills was used for many famous buildings, including the Buddhist monument at Sanchi. The river Narmada flows along the southern side.',
    top: 'Sad-bhawna Shikhar', height: 752, countries: 'India',
  },
  zagros: {
    text: 'The Zagros Mountains run for about 1,000 miles down the west of Iran, from the border with Türkiye to the Persian Gulf.',
    stories: [
      ['The writing on the cliff at Behistun', 'In about 520 BC King Darius I of Persia had an account of his victories carved high on a cliff at Behistun, in these mountains. It was written in three languages, all in cuneiform, a script made of wedge shapes. By the 1800s nobody could read them. From 1835 Henry Rawlinson, a British officer, copied the text while he stood on a ladder on a narrow ledge, high above the ground. A local boy climbed across the cliff to copy the hardest part. The text helped scholars to understand the writing of ancient Babylon, just as the Rosetta Stone did for Egypt.'],
    ],
    fits: 'The Zagros separate the plains of Iraq from the high land of Iran. People here were among the first in the world to keep goats and grow crops, about 10,000 years ago. A jar about 7,000 years old found in the region contained traces of wine. Many Kurds live in the northern part, and the Bakhtiari, a nomadic people, still move their animals across the mountains twice a year. In 1908 the first large oil field in the Middle East was found at the edge of the range. The Elburz Mountains are in the north of Iran.',
    top: 'Dena', height: 4409, countries: 'Iran, Iraq and Türkiye',
    know: ['Much of Iran’s oil and gas lies under the folded rocks of these mountains.'],
  },
  elburz: {
    text: 'The Elburz Mountains are in the north of Iran, between the capital, Tehran, and the Caspian Sea.',
    stories: [
      ['The Assassins of Alamut', 'In 1090 Hasan-i Sabbah, the leader of a small Muslim group called the Nizari Ismailis, took control of Alamut, a castle on a high rock in these mountains. His group had powerful enemies and no large army. Instead he sent followers, armed with daggers, to kill their enemies’ leaders. Marco Polo later repeated a story that he drugged young men and showed them a beautiful garden, which he told them was paradise. It is probably untrue. The group became known as the Assassins, and the English word comes from them. The Mongols captured the castle in 1256.'],
    ],
    fits: 'The side of the mountains that faces the Caspian Sea is wet, with thick forest, rice fields and tea. The side that faces Tehran is dry. Mount Damavand, a volcano that is not active, is a national symbol of Iran. In Persian legends the evil king Zahhak, who has snakes growing from his shoulders, is chained up inside it. The Zagros Mountains are to the south-west.',
    top: 'Mount Damavand', height: 5609, countries: 'Iran and Azerbaijan',
    know: ['Damavand is the highest volcano in Asia.', 'There are several ski resorts close to Tehran.'],
  },
  hejaz: {
    text: 'The Hejaz Mountains run beside the Red Sea in the west of Saudi Arabia. Mecca and Medina, the two holiest cities in Islam, are in this region.',
    stories: [
      ['The Hejaz Railway', 'In 1908 the Ottoman Turks, who then ruled much of Arabia, completed a railway from Damascus in Syria to Medina. It carried Muslim pilgrims in a few days, on a journey that had taken about 40 days by camel. During the First World War Arabs led by Prince Faisal rose up against the Turks, with help from Britain. From 1917 they and a British officer, T. E. Lawrence, known as Lawrence of Arabia, blew up trains and track many times. The southern part of the line was never repaired, and some of the old engines are still lying in the desert.'],
    ],
    fits: 'The prophet Muhammad was born in Mecca in about 570 and died in Medina in 632. Muslims all over the world face Mecca when they pray, and try to visit it at least once. The Hashemites, a family descended from Muhammad, ruled the Hejaz until 1925, when Ibn Saud conquered it and made it part of what became Saudi Arabia. Members of the same family became the kings of Jordan and Iraq. In the north of the region are the rock tombs of Hegra, made by the Nabataeans, the people who also built Petra. The Asir Mountains are to the south.',
    top: 'Jabal Werqaan', height: 2393, countries: 'Saudi Arabia',
  },
  asir: {
    text: 'The Asir Mountains are in the south-west of Saudi Arabia, near Yemen. They are the coolest and wettest part of the country.',
    stories: [
      ['The flower men and the hanging village', 'Some men of the Qahtan tribe in these mountains wear crowns of fresh flowers and herbs on their heads. They do so because they like them, and also because some of the herbs are thought to cure headaches. Their ancestors are said to have settled at Habala, a village on a ledge of a cliff, to hide from the Ottoman Turks. The name comes from the Arabic word for rope, because the only way in was by rope ladder. Around 1980 the government moved the people to a new village above. Habala can now be visited by cable car.'],
    ],
    fits: 'The mountains catch some of the monsoon rain, so farmers can grow wheat, fruit and coffee on terraces, while most of Saudi Arabia is desert. Ibn Saud, the founder of Saudi Arabia, took control of Asir in the 1920s, and Yemen also claimed part of the region. Many Saudis go to the city of Abha in summer to escape the heat. The women of the area traditionally paint the inside walls of their houses with bright patterns, an art recognised by UNESCO. The Hejaz Mountains are to the north.',
    top: 'Jabal Soudah', height: 3000, countries: 'Saudi Arabia and Yemen',
    know: ['Wild baboons live here, and there are forests of juniper trees near the top.'],
  },
  atlas: {
    text: 'The Atlas Mountains stretch for about 1,500 miles across north-west Africa, through Morocco, Algeria and Tunisia. They separate the coast from the Sahara Desert.',
    stories: [
      ['The Greek giant who held up the sky', 'In Greek myth Atlas was a Titan, one of the older gods, who fought against Zeus and lost. As a punishment he had to hold up the sky on his shoulders for ever, at the western edge of the world. In one story the hero Perseus showed him the head of Medusa, a monster whose look turned living things to stone, and Atlas became these mountains. Books of maps are called atlases because the mapmaker Gerardus Mercator chose the name for his collection, published in 1595. He had in mind a legendary king of the same name who was said to have made the first globe.'],
    ],
    fits: 'Clouds from the Atlantic and the Mediterranean drop their rain on the northern side, and the southern side is dry. The Berbers, or Amazigh, the native people of North Africa, have kept their languages alive in the mountain villages. Wild lions lived here until about the middle of the 1900s. Toubkal, in Morocco, is the highest mountain in North Africa. In September 2023 an earthquake in the Moroccan part killed almost 3,000 people.',
    top: 'Toubkal', height: 4167, countries: 'Morocco, Algeria and Tunisia',
  },
  ahaggar: {
    text: 'The Ahaggar Mountains are bare, rocky mountains, many of them old volcanoes, in the middle of the Sahara Desert in southern Algeria.',
    stories: [
      ['Tin Hinan, the first queen of the Tuareg', 'The Tuareg are a nomadic people of the Sahara, known for the blue veils that their men wear over their faces. According to their tradition their ancestor was a queen called Tin Hinan, who travelled here from Morocco on a white camel with her servant, Takamat. In 1925 archaeologists opened an old stone tomb at Abalessa, near these mountains. Inside was the skeleton of a woman on a wooden bed, with gold and silver bracelets. She was buried in the 300s or 400s. Many people believe that she was Tin Hinan, though nobody can prove it.'],
    ],
    fits: 'The mountains are high enough to be cooler than the desert around them and to have a little more water. A French priest, Charles de Foucauld, built a small stone house on the plateau of Assekrem in 1911. He lived among the Tuareg and made a dictionary of their language. He was shot dead in 1916, and the Catholic Church made him a saint in 2022. Two other groups of mountains rise out of the Sahara: the Tibesti in Chad and the Aïr in Niger.',
    top: 'Mount Tahat', height: 2908, countries: 'Algeria',
    remember: 'The name is also spelled Hoggar.',
  },
  tibesti: {
    text: 'The Tibesti Mountains are a group of large volcanoes in the Sahara Desert, mostly in the north of Chad. One of them, Emi Koussi, is the highest mountain in the Sahara.',
    stories: [
      ['The kidnapping of Françoise Claustre', 'In April 1974 rebels of the Toubou, the people of the Tibesti, attacked the town of Bardaï and kidnapped foreigners. One was Françoise Claustre, a French archaeologist. She was held in the mountains for almost three years, and the case became famous in France. Her husband, Pierre, went to try to free her and was taken prisoner too. They were released in January 1977. The leader of the kidnappers, Hissène Habré, became president of Chad in 1982. In 2016 a court in Senegal sentenced him to life in prison for torture and the deaths of thousands of people during his rule.'],
    ],
    fits: 'One crater, the Trou au Natron, is up to 1,000 metres deep, with white salts on its floor. The Toubou are known for being able to live with very little water and food. Libya, to the north, occupied part of the area in the 1970s and 1980s, and land mines were left behind. Many people now come to look for gold. It is a dangerous place to visit, so few outsiders have seen it. The Ahaggar Mountains, in Algeria, are to the west.',
    top: 'Emi Koussi', height: 3415, countries: 'Chad and Libya',
    know: ['Rock paintings here show people with cattle. They were made thousands of years ago, when the Sahara had grass and lakes.'],
  },
  air: {
    text: 'The Aïr Mountains rise out of the Sahara Desert in the north of Niger. They have just enough rain for some grass, trees and small villages.',
    stories: [
      ['The festival where men compete for beauty', 'The Wodaabe are nomads who keep cattle in Niger and the countries around it. In September, at the end of the rainy season, many of them gather with the Tuareg, another nomadic people, near the town of In-Gall, west of these mountains. The animals are taken there to eat salty grass, which is good for them. At a celebration called the Gerewol the young Wodaabe men paint their faces and dance in a line for hours. They open their eyes wide and show their teeth, because white eyes and teeth are admired. Young women then choose the most handsome.'],
    ],
    fits: 'The town of Agadez, at the foot of the mountains, was an important stop for camel caravans that crossed the desert with salt, gold and slaves. Its mosque has a tall tower made of mud, and the old town is a World Heritage Site. The Tuareg have rebelled against the government of Niger several times. One of the causes was uranium, which is mined at Arlit: local people felt that they gained little from it. The sandy desert to the east is called the Ténéré. The Ahaggar Mountains are to the north.',
    top: 'Mont Idoukal-n-Taghès', height: 2022, countries: 'Niger',
    know: ['Carvings of giraffes at Dabous, near by, are more than 5 metres tall and may be about 8,000 years old.'],
  },
  marrah: {
    text: 'The Marrah Mountains are a group of old volcanoes in Darfur, a region in the west of Sudan. There are two lakes in the crater at the top.',
    stories: [
      ['The last sultan of Darfur', 'For about 300 years Darfur was an independent country, ruled by sultans of the Fur people, who came from these mountains. Its caravans of camels took about 40 days to carry slaves, ivory and ostrich feathers across the desert to Egypt. During the First World War Sultan Ali Dinar supported the Ottoman Turks against Britain, which controlled the rest of Sudan. In 1916 the British sent an army with four planes to attack him. He was defeated and killed, and Darfur became part of Sudan.'],
    ],
    fits: 'The mountains are cooler and wetter than the land around them, and farmers grow oranges and other fruit there. In 2003 people in Darfur rebelled against the government of Sudan, which used armed riders called the Janjaweed to attack villages. Around 300,000 people died. Many escaped to these mountains, where one rebel group still holds land. In August 2025, during another civil war, a landslide destroyed the village of Tarasin and killed hundreds of people.',
    top: 'Deriba crater', height: 3042, countries: 'Sudan',
  },
  'ethiopian-highlands': {
    text: 'The Ethiopian Highlands are the largest area of high ground in Africa. They cover much of Ethiopia and part of Eritrea. The Blue Nile, one of the two main branches of the Nile, begins here.',
    stories: [
      ['How coffee was discovered', 'Coffee comes from the forests in the south-west of these highlands, where it still grows wild. According to a well-known legend a young goatherd called Kaldi noticed that his goats became very lively after they had eaten some red berries. He took the berries to a monk, who thought that they were evil and threw them into the fire. The roasted beans smelled so good that they were taken out and mixed with hot water, and this was the first coffee. The story was first written down only in the 1600s, but the coffee plant really is from Ethiopia.'],
    ],
    fits: 'Because the land is high it is cool, and the highest parts are free of malaria. The mountains also made the country difficult for foreign armies to conquer. The Great Rift Valley, a long crack where Africa is slowly splitting apart, divides the highlands in two. Heavy summer rain here provides most of the water in the Nile when it reaches Egypt. Farmers grow teff, a tiny grain that is used to make injera, a flat, soft bread. The Ethiopian wolf, one of the rarest wild dogs, lives here.',
    top: 'Ras Dashen', height: 4550, countries: 'Ethiopia and Eritrea',
    know: ['The gelada, a monkey that eats grass, lives nowhere else.'],
    remember: 'They are often called the Roof of Africa.',
  },
  'guinea-highlands': {
    text: 'The Guinea Highlands are an area of green hills and mountains in West Africa, shared by Guinea, Sierra Leone, Liberia and Ivory Coast. The river Niger begins there.',
    stories: [
      ['Mount Nimba, rich in iron and in wildlife', 'Mount Nimba stands where Guinea, Liberia and Ivory Coast meet. It has animals found nowhere else, including a toad that gives birth to live young instead of laying eggs. In the forest near by chimpanzees use stones to crack nuts, and young ones learn how by watching their mothers for years. The mountain also contains some of the best iron ore in the world. Most of the top on the Liberian side was dug away by a mining company between the 1960s and the 1980s. The Guinean and Ivorian sides are a World Heritage Site, but companies still want to mine in Guinea.'],
    ],
    fits: 'The Niger begins only about 150 miles from the Atlantic, but it flows inland and travels more than 2,500 miles before it reaches the sea in Nigeria. The hills are among the wettest places in West Africa. An outbreak of the disease Ebola that killed more than 11,000 people began in a village in the Guinean part in December 2013. The first person known to have died was a small boy called Emile.',
    top: 'Mount Nimba', height: 1752, countries: 'Guinea, Sierra Leone, Liberia and Ivory Coast',
  },
  crystal: {
    text: 'The Crystal Mountains are a line of low mountains behind the Atlantic coast of central Africa, from Equatorial Guinea to Angola. Much of the northern part is covered in rainforest.',
    stories: [
      ['The railway round the rapids', 'The river Congo is a good route for boats inside central Africa, but it falls through these mountains in a series of rapids, so ships cannot reach it from the sea. In the 1880s everything had to be carried for weeks on people’s heads. The explorer Henry Morton Stanley said that the Congo was worth nothing without a railway. The Belgians began to build one from the port of Matadi in 1890, and it took eight years. Many of the workers were brought from West Africa, and some came from the Caribbean and China. Almost 2,000 are known to have died, and the real number was probably higher.'],
    ],
    fits: 'The mountains separate the coast from the Congo basin, the enormous area of forest inland. Portuguese sailors reached the mouth of the river in the 1480s, but the rapids kept Europeans from exploring the country beyond for almost 400 years. Forest elephants and mandrills, monkeys with bright blue and red faces, live in the northern part, in Gabon. At Inga, in the Democratic Republic of the Congo, the river drops so quickly that it could produce more electricity than any other place on Earth.',
    top: 'About 1,000 metres', countries: 'Equatorial Guinea, Gabon, Republic of the Congo, DR Congo and Angola',
  },
  mitumba: {
    text: 'The Mitumba Mountains are in the east of the Democratic Republic of the Congo. They run along the western side of the Great Rift Valley, beside Lake Kivu and Lake Tanganyika.',
    stories: [
      ['The gorillas of Kahuzi-Biéga', 'Kahuzi-Biéga National Park, in these mountains, was created in 1970 to protect the eastern lowland gorilla, the largest kind of gorilla. Adrien Deschryver, a Belgian who had once been a hunter, spent years letting the animals get used to him, until he could sit close to a large male called Casimir. Tourists then came to see them. From 1996 wars in the country filled the park with armed groups and with miners looking for coltan, a mineral used in mobile phones. Many gorillas were killed for food. Rangers still protect those that are left, and some of them have been killed as well.'],
    ],
    fits: 'The Great Rift Valley is a long line where Africa is slowly splitting apart. The lakes lie in the valley, and Rwanda, Burundi and Tanzania are on the other side of them. The ground here contains gold, tin and coltan, and armed groups have fought over the area since the 1990s. In early 2025 a rebel group called M23, supported by Rwanda, captured the two largest cities near Lake Kivu. The snow-topped Ruwenzori Mountains are to the north.',
    top: 'Mount Kahuzi', height: 3308, countries: 'DR Congo',
  },
  muchinga: {
    text: 'The Muchinga Mountains are in the east of Zambia. They are a long, steep slope where the high land drops into the hot valley of the river Luangwa.',
    stories: [
      ['The English country house in Africa', 'In 1914 Stewart Gore-Browne, a British army officer, saw a beautiful lake called Shiwa Ngandu in the hills here, and decided to live beside it. He came back after the First World War and built a large English country house, with a tower and a library, hundreds of miles from the nearest railway. Local people made the bricks. He expected servants in uniform, but he also became a politician who supported rights for black Africans, which was unusual for a white settler. He backed Kenneth Kaunda, who led Zambia to independence in 1964. When Gore-Browne died in 1967 he was given a state funeral.'],
    ],
    fits: 'Below the mountains, South Luangwa National Park is famous for leopards, elephants and very large numbers of hippos. The Scottish explorer David Livingstone crossed the hills in January 1867. One of his men ran away with his box of medicines, and he believed that this would lead to his death, because he often had malaria. In the 1970s China built a railway across the area from Zambia to the coast of Tanzania.',
    top: 'Mumpu', height: 1892, countries: 'Zambia',
    know: ['Rain on one side flows to the river Congo and the Atlantic. On the other it flows to the Zambezi and the Indian Ocean.'],
  },
  drakensberg: {
    text: 'The Drakensberg is the highest range of mountains in southern Africa. It forms a great wall of cliffs on the border of South Africa and Lesotho.',
    stories: [
      ['The rock paintings of the San', 'The San, who lived by hunting and gathering food, were in these mountains for thousands of years. They made tens of thousands of paintings on the walls of caves and shelters. Many show the eland, a large antelope, and people who are part animal. For a long time visitors thought that they were simple pictures of hunting. Researchers later learned from San beliefs that many show the visions of healers, who danced until they went into a trance. In the 1800s farmers took the land and killed or drove out the San of the mountains.'],
    ],
    fits: 'The small country of Lesotho is on the high land behind the cliffs. The Boers, farmers of Dutch descent, called the range the Drakensberg, or “dragons’ mountains”. In 1837 and 1838 they took their ox wagons down the steep slopes to reach the grasslands of Natal, on the eastern side. Two of South Africa’s most important rivers, the Orange and the Vaal, begin in or near the mountains. It snows there in most winters.',
    top: 'Thabana Ntlenyana', height: 3482, countries: 'South Africa and Lesotho',
    know: ['Tugela Falls, which drops about 950 metres in several steps, is one of the two highest waterfalls in the world.'],
    remember: 'In Zulu the mountains are called uKhahlamba, “the barrier of spears”.',
  },
  rockies: {
    text: 'The Rocky Mountains run for about 3,000 miles down western North America, from British Columbia in Canada to New Mexico in the United States.',
    stories: [
      ['Hugh Glass and the bear', 'In the 1820s a few hundred men, known as mountain men, lived in and around the Rockies and trapped beavers, whose fur was used to make hats. In 1823 one of them, Hugh Glass, was badly injured by a grizzly bear. Two companions were paid to stay with him until he died. They thought that he had no chance, so they took his gun and left. Glass survived, and crawled and walked about 200 miles to a fort. Then he set out to find the two men, but in the end he killed neither of them. The film The Revenant, for which Leonardo DiCaprio won an Oscar, is based on his story.'],
      ['Railways across the mountains', 'In May 1869 railways built from the east and the west met in Utah. A journey across the United States that had taken months now took about a week. In Canada the first line over the Rockies, completed in 1885, was so steep at one place that trains sometimes ran out of control. In 1909 two tunnels were opened there, called the Spiral Tunnels. They turn in circles inside the mountains, so that trains can climb more gently. Long goods trains can sometimes be seen crossing above themselves.'],
    ],
    fits: 'The Rockies were pushed up between about 80 and 55 million years ago. Native American peoples, including the Ute, the Shoshone and the Blackfoot, lived there, and in the 1800s the governments moved them on to small reserves. Discoveries of silver and gold created towns such as Aspen, now a ski resort. The Missouri, the Colorado, the Columbia and the Rio Grande all begin here. Yellowstone, in the American part, became the world’s first national park in 1872. The Appalachians, in the east, are older and lower.',
    top: 'Mount Elbert', height: 4401, countries: 'Canada and the United States',
  },
  appalachians: {
    text: 'The Appalachians are old, rounded mountains in the east of North America. They stretch for about 2,000 miles from Newfoundland in Canada to Alabama in the United States.',
    stories: [
      ['The Trail of Tears', 'The Cherokee, a Native American people, lived in the southern Appalachians. They had farms, a written constitution and a newspaper in their own language, for which a man called Sequoyah had invented a writing system. Around 1828 gold was found on their land. The government wanted to move them west, and the Supreme Court’s ruling in their favour in 1832 was ignored. In 1838 soldiers forced about 16,000 Cherokee from their homes, and they travelled to what is now Oklahoma. About 4,000 died from cold, hunger and disease. The journey is known as the Trail of Tears. Some Cherokee stayed behind in the mountains of North Carolina, where their descendants still live.'],
    ],
    fits: 'Hundreds of millions of years ago the Appalachians may have been as high as the Himalayas. In the 1700s they kept most British settlers near the coast. In 1775 Daniel Boone marked a route west through a pass called the Cumberland Gap, and hundreds of thousands of people later followed it. Many of the mountain families were descended from people from Ulster and Scotland. Coal mining became the main industry, but many communities stayed poor. The Rockies are the younger, higher range in the west.',
    top: 'Mount Mitchell', height: 2037, countries: 'United States and Canada',
    know: ['The Appalachian Trail, a footpath of about 2,200 miles, runs along them from Georgia to Maine.', 'Bluegrass, a kind of country music with banjo and fiddle, has its roots here.'],
  },
  'sierra-nevada-north-america': {
    text: 'The Sierra Nevada is a range about 400 miles long in the east of California. Yosemite National Park and the giant sequoia trees are in it.',
    stories: [
      ['The Donner Party', 'In 1846 a group of 87 people, led by George Donner and James Reed, were travelling to California by wagon. They took a short cut that was described in a guidebook, but its author had never tried it with wagons, and it cost them weeks. When they reached the Sierra Nevada at the end of October, heavy snow blocked the pass. They were trapped for about four months. They ate their animals and boiled hides, and in the end some of them ate the bodies of people who had died. Forty-eight survived. The pass is now called Donner Pass, and a main road crosses it.'],
    ],
    fits: 'The writer John Muir, who was born in Scotland, came here in 1868 and wrote about how beautiful the mountains were. In 1903 he camped in Yosemite with President Theodore Roosevelt and persuaded him to protect more wild land. The snow of the Sierra Nevada supplies much of California’s water. The largest tree in the world by volume, a giant sequoia called General Sherman, grows here. The Cascades continue the line to the north. The name is Spanish for “snowy range”, and there is another Sierra Nevada in Spain.',
    top: 'Mount Whitney', height: 4421, countries: 'United States',
    know: ['Gold was found in the hills below these mountains in 1848, and this started the California gold rush.', 'Mount Whitney is the highest mountain in the United States outside Alaska.', 'Lake Tahoe is on the border with Nevada.'],
  },
  cascades: {
    text: 'The Cascade Range is a line of mountains, many of them volcanoes, near the west coast of North America. It runs from northern California to British Columbia in Canada.',
    stories: [
      ['The eruption of Mount St Helens', 'In March 1980 Mount St Helens, a volcano in Washington state, began to shake and let out steam. One side of it slowly swelled. Harry R. Truman, aged 83, who had a lodge near by, became famous for refusing to leave. At 8.32 on the morning of 18 May the whole north side of the mountain slid away. A blast of hot gas and rock flattened the forest for miles. Fifty-seven people were killed, including Truman and David Johnston, a scientist who was watching from a ridge. The mountain had lost about 400 metres of its height.'],
    ],
    fits: 'The volcanoes exist because the floor of the Pacific Ocean is slowly sliding under North America. Mount Rainier, which can be seen from Seattle, is the highest. The western side of the range is very wet, with thick forest, and the land to the east is dry. The river Columbia cuts through the middle of the mountains. The Sierra Nevada is to the south, and the Coast Mountains are to the north.',
    top: 'Mount Rainier', height: 4392, countries: 'United States and Canada',
    know: ['About 7,700 years ago a volcano here collapsed after a huge eruption. The hole filled with water and became Crater Lake, the deepest lake in the United States.'],
  },
  'coast-ranges': {
    text: 'The Pacific Coast Ranges are a series of mountain ranges along the western edge of North America, from Alaska to Mexico.',
    stories: [
      ['The tallest tree in the world', 'Coast redwoods grow in a narrow strip near the Pacific in California and southern Oregon, where fog from the sea keeps them damp. In August 2006 Chris Atkins and Michael Taylor, who searched for tall trees as a hobby, found one in a remote part of Redwood National Park that was about 115 metres tall. It is taller than the Statue of Liberty with its base, and is the tallest living tree known. They named it Hyperion, after a Titan in Greek myth. The area is closed to protect it, and visitors can be fined. About 95 per cent of the old redwood forest had already been cut down by loggers.'],
    ],
    fits: 'The mountains stand close to the sea, so there are few natural harbours. The best are San Francisco Bay and Puget Sound, where Seattle is. The San Andreas Fault, a long crack where two plates of the Earth’s crust slide past each other, runs through the Californian part. In April 1906 it moved suddenly, and the earthquake and the fires that followed destroyed most of San Francisco. The Napa Valley, known for its wine, is also in these mountains. The Sierra Nevada and the Cascades are further inland.',
    top: 'Mount Logan', height: 5959, countries: 'Canada, the United States and Mexico',
    know: ['Mount Logan, in Yukon, is the highest mountain in Canada.'],
  },
  'coast-mountains': {
    text: 'The Coast Mountains run for about 1,000 miles along the coast of British Columbia, in western Canada, and into Alaska. Deep inlets of the sea called fjords cut into them.',
    stories: [
      ['The ban on the potlatch', 'The native peoples of this coast, such as the Haida, the Nisga’a and the Tsimshian, held feasts called potlatches. A chief gave away large amounts of food, blankets and other goods, and the more he gave, the more people respected him. The feasts were also used to pass on names and rights. The Canadian government and missionaries thought that they were wasteful and not Christian, and banned them from 1885 to 1951. Officials arrested people and took their masks, and many of these were put in museums. Some have since been returned, and potlatches are held again today.'],
    ],
    fits: 'The mountains contain one of the largest masses of granite in the world. Rain from the Pacific supports a forest of huge trees along the coast, where a rare kind of black bear with white fur, the spirit bear, lives. In 1898 thousands of people climbed the Chilkoot Pass, at the northern end, on their way to look for gold in the Klondike. The Cascades are to the south, and the Rockies are further east.',
    top: 'Mount Waddington', height: 4019, countries: 'Canada and the United States',
    know: ['The ski resort of Whistler, near Vancouver, was used for the 2010 Winter Olympics.'],
  },
  'alaska-range': {
    text: 'The Alaska Range is a curved line of mountains about 400 miles long in southern Alaska. It includes Denali, the highest mountain in North America.',
    stories: [
      ['The first climb of Denali', 'Denali has two tops, and the southern one is higher. In 1910 a group of gold miners with no climbing experience set out to prove that they could climb it. Two of them reached the lower, northern top, and put up a wooden pole 14 feet long. On 7 June 1913 a group led by the priest Hudson Stuck reached the higher one. The first to step on it was Walter Harper, aged 20, whose mother was a native Alaskan. From there they could see the miners’ pole on the other top, which proved that the story was true.'],
    ],
    fits: 'Denali means “the high one” in the language of the Koyukon, a native people of Alaska. In 1896 a gold prospector named it Mount McKinley after the politician William McKinley, who became president and never visited Alaska. President Obama’s government officially changed the name to Denali in 2015, and President Trump changed it back in 2025. Most people in Alaska still call it Denali. Grizzly bears, wolves and moose live in the national park around it. The Brooks Range is further north.',
    top: 'Denali', height: 6190, countries: 'United States',
  },
  brooks: {
    text: 'The Brooks Range crosses the far north of Alaska, inside the Arctic Circle. The land to the north of it is flat and has no trees.',
    stories: [
      ['The man who described Wiseman', 'Wiseman is a tiny village in these mountains, first settled by people looking for gold. In 1930 Robert Marshall, a rich young forester from New York, went to live there for more than a year. He wrote about its 127 people, some of them white and some native Alaskan, in a book called Arctic Village. It sold very well, and he shared the money with them. He also explored the mountains and named two of them the Gates of the Arctic. In 1935 he helped to start the Wilderness Society, which works to protect wild land. The area is now a national park.'],
    ],
    fits: 'An oil pipeline has crossed these mountains since 1977. It carries oil about 800 miles from the Arctic coast to a port in the south. Much of it stands on supports, so that the warm oil does not melt the frozen ground. A single road runs beside it. Huge herds of caribou, a kind of reindeer, pass through every year. The Nunamiut, a native people who live in the village of Anaktuvuk Pass, still hunt them. The Alaska Range is to the south.',
    top: 'Mount Isto', height: 2736, countries: 'United States and Canada',
  },
  chugach: {
    text: 'The Chugach Mountains are on the south coast of Alaska, behind the city of Anchorage. They are one of the snowiest places in the world.',
    stories: [
      ['The strongest earthquake in North America', 'On the evening of 27 March 1964, which was Good Friday, an earthquake began under these mountains. It measured 9.2, the second strongest ever recorded anywhere, and the shaking lasted for more than four minutes. Streets and houses in Anchorage sank or slid towards the sea. In the port of Valdez the dock collapsed into the water with about 30 people on it. Large waves killed people as far away as California. More than 130 people died in total. Studying it helped scientists to prove that some plates of the Earth’s crust slide under others.'],
    ],
    fits: 'Storms from the Pacific bring so much snow that Thompson Pass once had almost 25 metres of it in a single winter. Many glaciers reach the sea in Prince William Sound. In March 1989 the oil tanker Exxon Valdez hit a reef there, and its oil polluted about 1,300 miles of coast and killed hundreds of thousands of birds. About four out of ten people in Alaska live in Anchorage. The Alaska Range is further inland.',
    top: 'Mount Marcus Baker', height: 4016, countries: 'United States',
  },
  mackenzie: {
    text: 'The Mackenzie Mountains are in the far north-west of Canada. They form part of the border between Yukon and the Northwest Territories.',
    stories: [
      ['The mystery of the Headless Valley', 'In 1908 the bodies of two brothers, Willie and Frank McLeod, were found beside the South Nahanni River. They had gone there to look for gold, and their heads were missing. Several other people died or disappeared in the area in the years that followed. Newspapers printed wild stories about murderers and a hidden tropical valley. The heads were probably taken by animals, but nobody knows how the brothers died. Places there are still called Headless Creek, Deadmen Valley and the Funeral Range. The river is now in a national park, which in 1978 became one of the first World Heritage Sites.'],
    ],
    fits: 'Hardly any roads go into these mountains. The South Nahanni drops over Virginia Falls, which is about twice as high as Niagara Falls. The Dene, the native people of the area, traditionally hunted wild sheep and moose here, and made boats from moose skin. In 2021 a scientist reported fossils from the mountains that may be sponges about 890 million years old. If this is right they are the oldest animals known. The Rockies are to the south.',
    top: 'Keele Peak', height: 2952, countries: 'Canada',
  },
  torngat: {
    text: 'The Torngat Mountains are at the northern tip of Labrador, on the east coast of Canada. They have fjords, small glaciers and polar bears.',
    stories: [
      ['The secret German weather station', 'In the Second World War weather over the Atlantic was important to both sides, and it usually moves from west to east. On 22 October 1943 a German submarine, U-537, reached the coast near these mountains, and its crew secretly set up an automatic weather station. To hide what it was they labelled it “Canadian Meteor Service”, a body that did not exist, and left American cigarette packets around. It stopped working after a few weeks. Nobody in Canada knew about it until a German researcher read about it in old papers, and it was found in 1981. It is now in the Canadian War Museum in Ottawa.'],
    ],
    fits: 'These are the highest mountains on the mainland of Canada east of the Rockies. The Inuit, the native people of the Arctic, gave them a name that means “place of spirits”. In the 1950s the last Inuit communities here were made to move south, when the missions and government shops closed. Today Inuit help to run the national park, and visitors must travel with guards who protect them from polar bears. The Appalachians, a much longer range, end further south.',
    top: 'Mount Caubvick', height: 1652, countries: 'Canada',
    know: ['Some of the rock is about 3.9 billion years old, and is among the oldest on Earth.'],
  },
  'sierra-madre-occidental': {
    text: 'The Sierra Madre Occidental is a long range of mountains in the west of Mexico. It includes the Copper Canyon, a group of canyons that are deeper in places than the Grand Canyon.',
    stories: [
      ['The long-distance runners', 'The Rarámuri, a native people also called the Tarahumara, moved into these canyons to escape the Spanish, who arrived in the 1500s. Their villages are far apart, and they are known for running very long distances. In traditional races teams kick a wooden ball for many hours. In 1993 Victoriano Churro, aged 55, won a race of 100 miles in Colorado, in sandals made from old tyres. In 2017 María Lorena Ramírez won a 50-kilometre race in Mexico in a skirt and sandals. Christopher McDougall’s book Born to Run made them known around the world.'],
    ],
    fits: 'The mountains stand between the Pacific coast and the dry high land in the north of Mexico. A railway along the edge of the Copper Canyon was completed in 1961, and has 86 tunnels. Silver from towns such as Zacatecas made Spain rich when it ruled Mexico. Gangs now grow opium poppies in remote valleys, and some areas are dangerous. The Sierra Madre Oriental is the matching range on the eastern side of the country.',
    top: 'Cerro Gordo', height: 3340, countries: 'Mexico',
    remember: '“Occidental” means western, and “oriental” means eastern.',
  },
  'sierra-madre-oriental': {
    text: 'The Sierra Madre Oriental is a long range of mountains in the east of Mexico. It runs south from near the Texas border, past the city of Monterrey.',
    stories: [
      ['Where the monarch butterflies go', 'Every autumn millions of orange and black monarch butterflies fly south from Canada and the United States. Many of them follow this range. For a long time scientists did not know where they spent the winter. Fred Urquhart, a professor in Toronto, and his wife, Norah, asked volunteers to put tiny labels on the wings of butterflies and to report where they were found. On 2 January 1975 two of their helpers, Catalina Aguado and Ken Brugger, found millions of them covering the trees on a mountain west of Mexico City. The people who lived near by had always known about them.'],
    ],
    fits: 'The side that faces the Gulf of Mexico is wet, with forests that are often in cloud. The other side is dry, with cactus. In 1846, during a war with Mexico, American soldiers captured Monterrey. At Xilitla the rich British poet Edward James spent more than 20 years building Las Pozas, a garden in the jungle with concrete staircases that lead nowhere. The Sierra Madre Occidental is the matching range on the western side of the country.',
    top: 'Cerro El Potosí', height: 3721, countries: 'Mexico',
    remember: '“Oriental” means eastern, and “occidental” means western.',
  },
  'sierra-madre-del-sur': {
    text: 'The Sierra Madre del Sur is a range of mountains in southern Mexico, close to the Pacific coast. The seaside city of Acapulco lies below it.',
    stories: [
      ['The teacher who became a rebel', 'In May 1967 police fired at parents who were protesting outside a school in Atoyac, in the state of Guerrero, and killed several. One of the teachers there, Lucio Cabañas, escaped to these mountains and started an armed group. It robbed banks and attacked soldiers, and in 1974 it kidnapped a politician. The army sent thousands of men to find him, and hundreds of villagers were taken away and never seen again. Cabañas was killed in December 1974. In September 2014, in the same state, 43 students from the college where he had trained were taken away by police and criminals. Nearly all are still missing.'],
    ],
    fits: 'The mountains run through the states of Guerrero and Oaxaca, which are among the poorest in Mexico and have the most native peoples. The Zapotecs built the city of Monte Albán on a flattened hilltop near Oaxaca about 2,500 years ago. Coffee is grown in the hills, and mezcal, a strong drink, is made from the agave plant. When Spain ruled Mexico, silk and porcelain from Asia arrived at Acapulco and were carried over the mountains by mules.',
    top: 'Cerro Nube', height: 3720, countries: 'Mexico',
    know: ['Many of its plants and birds are found nowhere else.'],
    remember: '“Sur” means south.',
  },
  'sierra-madre-de-chiapas': {
    text: 'The Sierra Madre de Chiapas is a range of mountains that runs from southern Mexico through Guatemala. There is a line of volcanoes along its Pacific side.',
    stories: [
      ['The Zapatista uprising', 'On 1 January 1994 a trade agreement between Mexico, the United States and Canada began. On the same day about 3,000 people, most of them poor Maya farmers, took over several towns in the state of Chiapas. They wore black masks, and some had only wooden guns. They called themselves Zapatistas, after Emiliano Zapata, a hero of the Mexican Revolution, and they demanded land and rights for native peoples. The fighting lasted 12 days. Their spokesman, Subcomandante Marcos, became famous around the world for his letters and stories. The Zapatistas still run some villages themselves, with their own schools and clinics.'],
    ],
    fits: 'Many Maya people live in these mountains, and coffee is grown on the slopes. In 1902 the volcano Santa María, in Guatemala, had one of the largest eruptions of the 1900s. The quetzal, a green bird with a very long tail that was holy to the Maya, lives in the cloud forest. Many people who are trying to reach the United States from Central America pass through this area.',
    top: 'Volcán Tajumulco', height: 4220, countries: 'Mexico, Guatemala, El Salvador and Honduras',
    know: ['Tajumulco, in Guatemala, is the highest mountain in Central America.'],
  },
  andes: {
    text: 'The Andes are the longest range of mountains on land, at about 4,300 miles. They run down the whole western side of South America, from Venezuela to the southern tip of the continent.',
    stories: [
      ['The plane crash survivors', 'On 13 October 1972 a plane carrying a Uruguayan rugby team and their friends and families crashed high in the Andes, in Argentina, on its way to Chile. After eight days the search was stopped, and the survivors heard this on a small radio. They lived in the broken plane, in freezing cold, with almost no food. To stay alive they ate the bodies of those who had died. After two months Nando Parrado and Roberto Canessa walked for ten days across the mountains until they met a Chilean farm worker. Sixteen of the 45 people on board were rescued. The films Alive and Society of the Snow are about them.'],
      ['The Inca Empire', 'In the 1400s the Incas, from the city of Cusco in Peru, built an empire that ran for about 2,500 miles along the Andes. They had no wheeled vehicles and no writing as we know it, but they had about 25,000 miles of roads. Runners passed messages from one to the next. They kept potatoes for years by freezing them at night and pressing the water out. They also left children on the tops of mountains as sacrifices to the gods. In 1999 the bodies of three of them, about 500 years old, were found on the volcano Llullaillaco, preserved by the cold. Spanish soldiers conquered the empire in the 1530s.'],
    ],
    fits: 'The Andes are still rising, because the floor of the Pacific is sliding under South America. This also causes many earthquakes and volcanoes. The river Amazon begins here. In 1817 José de San Martín led an army over the mountains to free Chile from Spanish rule, and Simón Bolívar did the same in Colombia in 1819. Large amounts of the world’s copper and lithium come from the range. Potatoes were first grown here, and llamas and condors are found here. The very dry Atacama Desert is on one side and rainforest is on the other.',
    top: 'Aconcagua', height: 6961, countries: 'Venezuela, Colombia, Ecuador, Peru, Bolivia, Chile and Argentina',
    know: ['Aconcagua, in Argentina, is the highest mountain outside Asia.', 'The top of Chimborazo, in Ecuador, is the point on land furthest from the centre of the Earth, because the Earth bulges at the equator.'],
  },
  'guiana-highlands': {
    text: 'The Guiana Highlands are an area of rainforest and flat-topped mountains north of the Amazon, in Venezuela, Guyana, Brazil and their neighbours.',
    stories: [
      ['How Angel Falls got its name', 'Angel Falls, in Venezuela, is usually counted as the highest waterfall in the world, at 979 metres. It is named after Jimmie Angel, an American pilot who saw it from the air in 1933 while he was looking for gold. In October 1937 he landed on top of the mountain with his wife and two others. The wheels of the plane sank into the mud and it could not take off again. They had to walk for 11 days to reach safety, and news of their journey made the falls famous. The Pemón, the people of the area, already knew the falls, which they call Kerepakupai Merú.'],
    ],
    fits: 'The flat-topped mountains are called tepuis. They are what is left of a huge plateau of sandstone laid down more than 1.5 billion years ago, and most of the rest has worn away. Their steep cliffs cut the tops off from the forest below, so many of the plants and frogs there are found nowhere else. In 1595 the English explorer Walter Raleigh searched near by for El Dorado, a legendary city of gold. The cliffs and waterfall in the Pixar film Up are based on this area. The Orinoco flows round the highlands.',
    top: 'Pico da Neblina', height: 2995, countries: 'Venezuela, Guyana, Suriname, French Guiana and Brazil',
    know: ['Mount Roraima, one of the tepuis, helped to inspire Arthur Conan Doyle’s novel The Lost World, about a plateau where dinosaurs still live.'],
  },
  'tumuc-humac': {
    text: 'The Tumuc-Humac Mountains are low hills covered in rainforest in the north of South America. They are on the border of Brazil with French Guiana and Suriname.',
    stories: [
      ['The disappearance of Raymond Maufrais', 'Raymond Maufrais was a young Frenchman who wanted to be an explorer. In 1949, aged 23, he set out alone from French Guiana to cross these hills to Brazil, with very little money and only his dog. He ran out of food and became so hungry that he killed and ate the dog. In January 1950 he wrote in his notebook that he was going to swim down the river to find help. A local man later found the notebook, but Maufrais was never seen again. His father refused to believe that he was dead, and searched the forest for him again and again for 12 years.'],
    ],
    fits: 'Rain on the northern side of the hills flows to the coast of the Guianas, and on the southern side it flows to the Amazon. The Wayana, a native people, live in small villages along the rivers. There are no roads. Very large national parks protect the forest in both Brazil and French Guiana, although people who dig illegally for gold still enter it. The Guiana Highlands, to the west, are higher.',
    top: 'No agreed name', height: 956, countries: 'Brazil, French Guiana and Suriname',
  },
  'serra-do-mar': {
    text: 'The Serra do Mar is a steep range of mountains covered in forest, close to the sea in the south-east of Brazil. The cities of Rio de Janeiro and Santos are at its foot.',
    stories: [
      ['The railway that helped São Paulo to grow', 'In the 1800s coffee from the farms inland had to be carried by mules down these steep mountains to the port of Santos. In 1867 a British company opened a railway instead. The slope was so steep, about 800 metres in five miles, that the trains were pulled up and let down on cables. Coffee could now reach the ships quickly, and the trains also took in large numbers of immigrants, many from Italy and later Japan. São Paulo, at the top, grew from a small town into the largest city in South America. The old railway village of Paranapiacaba, which has a clock tower like Big Ben, can still be visited.'],
    ],
    fits: 'Because the mountains rise so close to the coast, most early Portuguese settlers stayed beside the sea. The steep hills make Rio de Janeiro beautiful, but there is little flat land to build on, and landslides after heavy rain have killed many people. The Atlantic Forest, a different rainforest from the Amazon, once covered most of this coast. Only a small part is left, and it has many animals found nowhere else, such as the golden lion tamarin, a small orange monkey. The Mantiqueira Mountains are the next range inland.',
    top: 'Pico Maior de Friburgo', height: 2366, countries: 'Brazil',
    remember: 'The name is Portuguese for “sea range”.',
  },
  'serra-geral': {
    text: 'The Serra Geral is a range of high plateaus and cliffs in the far south of Brazil. It is made of lava that flowed out millions of years ago.',
    stories: [
      ['The Contestado War', 'Around 1910 a railway company was given a wide strip of land on both sides of a new line through these highlands. Thousands of poor farmers were made to leave. Many of them began to follow José Maria, a wandering preacher and healer, and set up their own villages. The army attacked them in 1912 and José Maria was killed, but his followers kept fighting because they believed that he would return. The government sent thousands of soldiers, and used planes for the first time in a Brazilian war. By the end, in 1916, thousands of people had died, many of them from hunger and disease.'],
    ],
    fits: 'The lava came out about 134 million years ago, when South America and Africa were beginning to split apart, and matching rock is found in Namibia. At the edge there are deep canyons such as Itaimbezinho, with walls about 700 metres high. German settlers came to this part of Brazil from 1824 and Italians from 1875. The town of Gramado has German-style houses, and most of Brazil’s wine is made around Bento Gonçalves. The Iguaçu Falls, further west, drop over the same kind of lava. The Serra do Mar is to the north-east.',
    top: 'Morro da Igreja', height: 1822, countries: 'Brazil',
    know: ['It is one of the few places in Brazil where it snows.'],
  },
  mantiqueira: {
    text: 'The Mantiqueira Mountains are some of the highest in Brazil. They are in the south-east, where the states of São Paulo, Rio de Janeiro and Minas Gerais meet.',
    stories: [
      ['Brazil’s patron saint', 'In October 1717 three fishermen were working on the river Paraíba do Sul, below these mountains, and had caught nothing. Then their net brought up a small clay statue of the Virgin Mary without a head. They cast it again and found the head, and after that, according to the story, they caught more fish than their boat could hold. The statue is dark in colour, and it became especially important to black Brazilians, many of whom were slaves. She is called Our Lady of Aparecida, and she is the patron saint of Brazil. Her church, one of the largest in the world, is visited by millions of people every year.'],
    ],
    fits: 'In the 1690s explorers from São Paulo crossed these mountains and found gold in what is now Minas Gerais. This started one of the largest gold rushes in history. In 1932 the state of São Paulo rebelled against the government of Brazil, and there was heavy fighting around a railway tunnel in the range. People now visit towns such as Campos do Jordão, which has Swiss-style houses, to enjoy the cool weather. The Serra do Mar is closer to the coast.',
    top: 'Pedra da Mina', height: 2798, countries: 'Brazil',
    know: ['The name is often said to come from words in the Tupi language that mean “the mountain that cries”, because so many streams begin there.'],
  },
  espinhaco: {
    text: 'The Espinhaço Mountains are a long, narrow range in eastern Brazil. They run from north to south for more than 600 miles, and have been mined for gold, diamonds and iron.',
    stories: [
      ['Aleijadinho, the sculptor who lost the use of his hands', 'Antônio Francisco Lisboa was born in the gold-mining town of Ouro Preto in the 1730s, the son of a Portuguese builder and an enslaved African woman. He became the most admired artist of colonial Brazil. In middle age he developed a disease that damaged his hands and feet, and people called him Aleijadinho, “the little cripple”. It is said that his helpers tied his tools to his hands so that he could go on working. Between 1800 and 1805 he carved statues of 12 prophets that stand in front of a church in Congonhas, now a World Heritage Site.'],
    ],
    fits: 'In the 1700s these mountains produced a large part of all the world’s gold, and most of its diamonds. Portugal, which ruled Brazil, took much of the money. In 1789 a group in Ouro Preto planned a rebellion against the Portuguese. One of its leaders, known as Tiradentes, or “tooth-puller”, because he sometimes worked as a dentist, was hanged in 1792 and is now a national hero. Iron is the main thing mined today. In January 2019 a dam that held mining waste burst at Brumadinho, near the southern end, and killed 270 people.',
    top: 'Pico do Sol', height: 2081, countries: 'Brazil',
    know: ['The historic towns of Ouro Preto and Diamantina are both World Heritage Sites.'],
    remember: 'The name comes from the Portuguese word for a backbone.',
  },
  'great-dividing': {
    text: 'The Great Dividing Range is the longest range of mountains in Australia, at more than 2,000 miles. It runs down the whole eastern side of the country. Rivers on one side flow east to the Pacific, and rivers on the other flow inland.',
    stories: [
      ['Crossing the Blue Mountains', 'The British founded Sydney in 1788. For 25 years the settlers could not find a way over the Blue Mountains, the part of the range to the west of the town, because the valleys ended in cliffs. In May 1813 Gregory Blaxland, William Lawson and William Wentworth tried following the tops of the ridges instead. After about three weeks they saw good grassland on the other side, and within two years there was a road. The Gundungurra and Darug, the Aboriginal people of the mountains, had always known ways across.'],
    ],
    fits: 'Most Australians live between this range and the sea. The Murray and the Darling, the country’s two best-known rivers, begin on the inland side. In 1840 the Polish explorer Paweł Strzelecki climbed the highest mountain and named it after Tadeusz Kościuszko, who had fought for the freedom of Poland and in the American War of Independence. Gold was found in the range in 1851, and people came from all over the world to look for it. In 1994 a park ranger discovered the Wollemi pine there, a kind of tree that had been known only from fossils.',
    top: 'Mount Kosciuszko', height: 2228, countries: 'Australia',
  },
  'southern-alps': {
    text: 'The Southern Alps are the highest mountains in New Zealand. They run for about 300 miles down the South Island.',
    stories: [
      ['The race to climb the highest mountain', 'Aoraki, also called Mount Cook, is the highest mountain in New Zealand. In 1882 the Irish priest William Spotswood Green almost reached the top with two Swiss climbers, but bad weather forced them back. In 1894 New Zealanders heard that Edward FitzGerald, an English climber, was coming with a famous Swiss guide to try. Three young local men decided to get there first. Tom Fyfe, Jack Clarke and George Graham reached the top on Christmas Day 1894. In December 1991 a huge fall of rock and ice made the mountain about 10 metres lower in one night.'],
    ],
    fits: 'The mountains are being pushed up where two plates of the Earth’s crust meet, and they are still rising. The western side is very wet, with glaciers that come down close to rainforest, and the eastern side is dry sheep country. The Māori, the first people of New Zealand, crossed them to collect greenstone, or jade, for tools and ornaments. In a Māori story four sons of the sky god were in a canoe that got stuck on a reef. The canoe became the South Island, and the brothers became these mountains. Aoraki was the tallest.',
    top: 'Aoraki / Mount Cook', height: 3724, countries: 'New Zealand',
    know: ['Edmund Hillary, one of the first two people to climb Everest, learned to climb here.', 'They appear as the Misty Mountains in the Lord of the Rings films.', 'The kea, a green mountain parrot, is known for pulling pieces off parked cars.'],
  },
  'new-guinea-highlands': {
    text: 'The New Guinea Highlands are a long chain of mountains across New Guinea, the large island north of Australia. The western half of the island belongs to Indonesia, and the eastern half is Papua New Guinea.',
    stories: [
      ['Some of the world’s first farmers', 'At Kuk, a swamp in a high valley, archaeologists found ditches that people dug to drain the ground and grow food. The oldest signs of this are about 9,000 years old, and bananas were being planted there almost 7,000 years ago. It shows that people in New Guinea invented farming on their own, as only a few other places in the world did. The site is now a World Heritage Site.'],
      ['The disease that came from funerals', 'In the 1950s doctors learned that many of the Fore, a people of the highlands, were dying of a disease called kuru, which destroyed the brain. Most of the victims were women and children. The Fore used to eat the bodies of their dead relatives at funerals, as a sign of love and respect, and the disease was passed on in this way. The practice ended by about 1960, and kuru slowly disappeared. The research helped scientists to understand mad cow disease, which is similar.'],
    ],
    fits: 'Outsiders thought that the mountains were empty until the 1930s, when Australian gold prospectors found about a million people in the high valleys. More than 1,000 languages are spoken on the island, more than in any other place of its size. Tribes from different valleys meet at festivals in Goroka and Mount Hagen, where they dance in feathers and paint. Birds of paradise live in the forests. One of the world’s largest gold mines, Grasberg, is beside Puncak Jaya, the highest mountain.',
    top: 'Puncak Jaya', height: 4884, countries: 'Indonesia and Papua New Guinea',
    know: ['There are a few small glaciers here, very close to the equator, but they have almost melted away.'],
  },
  flinders: {
    text: 'The Flinders Ranges are the largest range of mountains in South Australia. They begin about 125 miles north of the city of Adelaide and run into the desert.',
    stories: [
      ['The oldest large animals', 'In 1946 the geologist Reg Sprigg was in the Ediacara Hills, at the edge of the Flinders Ranges, when he noticed shapes in the rock like jellyfish. Other scientists did not think that they were important, because they believed that rocks so old could not contain animals. In 1957 a schoolboy, Roger Mason, found a similar fossil in England in rock that was certainly that old, and experts changed their minds. The creatures had soft bodies, and lived in the sea about 550 million years ago. A whole period of the Earth’s history, the Ediacaran, is now named after the hills.'],
    ],
    fits: 'The mountains were once much higher and have been worn down over about 500 million years. The Adnyamathanha, the Aboriginal people of the area, tell how two giant snakes formed the walls of Wilpena Pound, a large natural bowl surrounded by mountains. In the 1870s farmers planted wheat here after a few wet years. When the usual dry weather came back they had to leave, and the ruins of their stone houses are still standing. The range is named after Matthew Flinders, the English sailor who led the first voyage right round Australia. He saw it in 1802.',
    top: 'St Mary Peak', height: 1171, countries: 'Australia',
  },
  macdonnell: {
    text: 'The MacDonnell Ranges are long ridges of red rock in the centre of Australia, on both sides of the town of Alice Springs. Rivers have cut gorges through them, and some of these have pools of water all year.',
    stories: [
      ['The painter Albert Namatjira', 'Albert Namatjira was an Arrernte man, one of the Aboriginal people of this area. In the 1930s he learned to paint in watercolour from a visiting artist, Rex Battarbee. His pictures of the MacDonnell Ranges, with white gum trees and purple hills, became famous all over Australia. At the time Aboriginal people did not have the same rights as others. In 1957 he was made a full citizen, which allowed him to vote and to buy alcohol. The next year he was sentenced to prison for giving drink to a relative, although sharing was a duty in his culture. He died in 1959, soon after his release.'],
    ],
    fits: 'Hundreds of millions of years ago these were high mountains. In 1872 a telegraph line was built across the middle of Australia, through a gap in the ridges, and Alice Springs grew up near one of its stations. The river Finke, which crosses the ranges, is often described as one of the oldest rivers in the world. In Palm Valley there are palm trees that grow nowhere else in central Australia. Uluru, the famous red rock, is about 200 miles to the south-west.',
    top: 'Mount Zeil', height: 1531, countries: 'Australia',
    know: ['The Arrernte believe that the hills around Alice Springs were made by giant caterpillars.'],
  },
  hamersley: {
    text: 'The Hamersley Range is in the Pilbara, a hot, dry region in the north-west of Australia. Its red rock contains some of the largest deposits of iron ore in the world.',
    stories: [
      ['The flight that led to a fortune', 'In November 1952 Lang Hancock, a farmer, was flying his small plane through these mountains with his wife when bad weather forced him down low into a gorge. He said that he noticed that the walls looked like solid iron, and he later went back and proved it. At the time Australia did not allow iron ore to be sold abroad, because the government believed that there was very little of it. He kept his discovery secret until the rule was changed in the early 1960s. The mines made him extremely rich. His daughter, Gina Rinehart, is one of the richest people in Australia.'],
    ],
    fits: 'The iron settled on the sea floor about 2.5 billion years ago, when tiny living things first began to fill the water with oxygen. Very long trains, many without drivers, take the ore to the coast, and most of it is sold to China. Aboriginal people have lived in the area for tens of thousands of years. In May 2020 the company Rio Tinto blew up two rock shelters at Juukan Gorge, although people had used one of them for about 46,000 years. There was great anger, and the head of the company lost his job. Blue asbestos was once mined at the town of Wittenoom, and many people died of diseases caused by its dust.',
    top: 'Mount Meharry', height: 1249, countries: 'Australia',
    know: ['The gorges of Karijini National Park are here.'],
  },
  darling: {
    text: 'The Darling Range is a long, low ridge just to the east of Perth, the largest city in Western Australia. It is the edge of a high plateau.',
    stories: [
      ['The pipeline to the goldfields', 'In the 1890s gold was found in the desert at Coolgardie and Kalgoorlie, but there was almost no water there. The engineer C. Y. O’Connor, who came from Ireland, planned to build a dam in the Darling Range and pump water from it through a pipe for about 330 miles. Many people thought that it was impossible, and newspapers attacked him cruelly. In March 1902 he took his own life. The water reached Kalgoorlie in January 1903, just as he had planned. The pipeline still supplies the town today.'],
    ],
    fits: 'The river Swan flows down from the plateau through this ridge to Perth and the sea. Jarrah, a tree with hard red wood, grows here and almost nowhere else. In the 1800s its wood was sent to London to pave streets. Today bauxite, the rock from which aluminium is made, is mined under the forest. The south-west corner of Australia is famous for wild flowers, and thousands of kinds are found only there. The range was named after Ralph Darling, a governor of New South Wales.',
    top: 'Mount Cooke', height: 582, countries: 'Australia',
  },
  gregory: {
    text: 'The Gregory Range is a line of low, dry, rocky hills in the north of Queensland, in Australia.',
    stories: [
      ['Augustus Gregory and the search for Leichhardt', 'The range is named after Augustus Gregory, one of Australia’s most successful explorers. In 1855 and 1856 he led 18 men across the north of the country, a journey of thousands of miles, and brought them home safely. In 1858 he was asked to look for another explorer, Ludwig Leichhardt, who had disappeared ten years earlier with all his men while he was trying to cross the continent. Gregory found a tree with the letter L cut into it, but nothing more. Nobody has ever found out what happened to Leichhardt.'],
    ],
    fits: 'Gold was found near by in the late 1800s, at Georgetown and then at Croydon. A small railway was built from Croydon to the port of Normanton, and never joined any other line. A train called the Gulflander still runs on it once a week for visitors. To the east are the Undara lava tubes, long tunnels left when rivers of lava drained away about 190,000 years ago. Rivers from the hills flow to the Gulf of Carpentaria. The Great Dividing Range is to the east.',
    top: 'No agreed name', height: 1043, countries: 'Australia',
  },
  selwyn: {
    text: 'The Selwyn Range is an area of low, rocky hills in the north-west of Queensland, in Australia, near the mining city of Mount Isa.',
    stories: [
      ['The Kalkadoon fight for their land', 'The Kalkadoon are the Aboriginal people of these hills. When settlers arrived with cattle in the 1860s and 1870s and took over the waterholes, the Kalkadoon fought back. They knew the hills well, and for several years they kept many settlers out. In 1884 a large group of armed police and settlers attacked them at a place now called Battle Mountain. The Kalkadoon had spears and rocks, and the police had guns. Nobody counted the dead, but many Kalkadoon were killed there and in the years around it. A memorial near the town of Kajabbi honours them. Their descendants still live in the area.'],
    ],
    fits: 'In early 1861 the explorers Burke and Wills passed through these hills, on their way to becoming the first to cross Australia from south to north. In 1923 John Campbell Miles, who was looking for work and for minerals, found heavy, dark rocks near here that were rich in lead and silver. Mount Isa was built on the spot, and is still one of Australia’s main mining towns. Fossils of large sea reptiles are found on the plains to the east, which were once under a shallow sea.',
    top: 'No agreed name', countries: 'Australia',
  },
  stanovoy: {
    text: 'The Stanovoy Range is a long line of mountains in the far south-east of Siberia, in Russia. Rivers on its northern side flow to the Arctic Ocean, and rivers on its southern side flow to the Pacific.',
    stories: [
      ['The Baikal–Amur railway', 'Russia’s famous railway to the Pacific, the Trans-Siberian, runs close to the border with China. In the 1970s the Soviet Union and China were enemies, so the Soviet leaders decided to build a second line further north. The Baikal–Amur Mainline is more than 2,000 miles long and crosses the Stanovoy. Hundreds of thousands of young people went to work on it, in winters that were sometimes colder than –50°C. Building on frozen ground was very difficult, because the ground sinks when it melts. The line was declared finished in 1984 and again in 1991, the year when the Soviet Union broke up. It is still used for coal and other goods.'],
    ],
    fits: 'The Evenki, a native people of Siberia, live on both sides of the mountains and traditionally keep reindeer, which they also ride. The English word “shaman” comes from their language. In 1689 Russia and China agreed that this range would be the border between them. In 1858 a weaker China had to give up the land to the south as well, as far as the river Amur, and that is where the border is today. The mountains contain gold and coal. The Sikhote-Alin, another range, is to the south-east.',
    top: 'Skalisty Golets', height: 2412, countries: 'Russia',
  },
};
