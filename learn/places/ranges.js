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
    text: 'The Alps are the highest mountains lying entirely in Europe, curving from the Mediterranean to Vienna. The great rivers Rhine, Rhône and Po all rise in them.',
    stories: [
      ['Mont Blanc', 'In 1760 Horace-Bénédict de Saussure, a scientist from Geneva, offered a prize to the first person up Mont Blanc. People thought that dragons lived there. On 8 August 1786 a crystal hunter, Jacques Balmat, and a doctor, Michel-Gabriel Paccard, did it with no ropes. Balmat then told everybody that he’d had to drag the doctor up, and it wasn’t true.'],
      ['The Matterhorn', 'On 14 July 1865 Edward Whymper, an English artist, won the race up the Matterhorn, with six others, and threw stones down at the Italians who were still climbing. On the way down one man slipped, the rope broke and four were killed. Queen Victoria asked if climbing should be banned. More people came to try it than ever. In 1991 a man 5,300 years old, Ötzi, was found in the ice, shot with an arrow.'],
    ],
    fits: 'The Alps were pushed up when Africa bumped into Europe, and they part Italy and the warm south from the rest. France, Switzerland, Austria, Germany and Slovenia all have a share. Hannibal, Charlemagne and Napoleon took armies over them, and since 2016 the longest rail tunnel in the world goes under. Winter sports began there with bored English guests in the 1860s. Their glaciers have lost over half of their ice. The Caucasus is higher.',
    top: 'Mont Blanc', height: 4809, countries: 'France, Switzerland, Italy, Monaco, Liechtenstein, Austria, Germany and Slovenia',
    know: ['Hannibal took elephants across them in 218 BC to attack Rome.'],
  },
  pyrenees: {
    text: 'The Pyrenees are a wall of mountains between France and Spain, from the Atlantic to the Mediterranean, with little Andorra in the middle.',
    stories: [
      ['Roland', 'In August 778 Charlemagne’s army was going home from Spain over the pass of Roncesvalles. The Basques fell on the men at the back and killed them all, Count Roland among them. Three hundred years later it had become a poem, with Muslims for the Basques, a magic sword and a horn that Roland blows too late. The gap that he cut in the rock with the sword is still shown to walkers.'],
      ['The road to freedom', 'In the winter of 1939 half a million people beaten in Spain’s civil war walked over the snow to France. A year or two later people were going the other way. Shepherds and smugglers took Jews and airmen across to escape Hitler, among them the painter Marc Chagall by train and the thinker Walter Benjamin on foot. He was told that he’d be sent back, and killed himself in Portbou.'],
    ],
    fits: 'The Pyrenees are straight, steep and have few easy passes, so they’ve cut Spain off from Europe, and that’s why it went its own way. The Basques at one end and the Catalans at the other live on both sides. The border has been in the same place since 1659, one of the oldest there is. The last brown bears nearly died out, and some were brought from Slovenia. The Cantabrian Mountains carry on the line to the west.',
    top: 'Aneto', height: 3404, countries: 'France, Spain and Andorra',
    know: ['The toughest climb of many a Tour de France, the Tourmalet, is here.'],
  },
  apennines: {
    text: 'The Apennines are the backbone of Italy, running almost the whole length of the country.',
    stories: [
      ['Spartacus', 'In 73 BC Spartacus, a slave made to fight as a gladiator, broke out of a school at Capua with about 70 others and some kitchen knives. They hid on Vesuvius and got down the cliff on ropes of vines. Soon there were 70,000 of them, marching up and down the Apennines and beating one Roman army after another. When Rome won, 6,000 were nailed to crosses all along the road to the city.'],
    ],
    fits: 'The Apennines go down the middle of Italy like a backbone, and that’s one reason why it was so long in pieces, each with its own cooking and way of talking. Saint Francis of Assisi preached to the birds in them. In the Second World War the Germans held a line across them at Monte Cassino for months. They’re still being pulled about, and there have been terrible earthquakes at L’Aquila in 2009 and Amatrice in 2016. The Alps join them in the north.',
    top: 'Corno Grande', height: 2912, countries: 'Italy and San Marino',
    know: ['Italian wolves and the rare Marsican brown bear live in them.', 'The Tiber and the Arno both rise here.'],
  },
  carpathians: {
    text: 'The Carpathians are a great arc of mountains through central and eastern Europe. More than half of the arc is in Romania.',
    stories: [
      ['Vampires', 'People in the villages here really did fear the dead who walked. They put garlic in coffins, and in the 1700s Austrian officers were sent to look at bodies dug up with fresh blood on their lips. Bram Stoker read about it in the British Museum. He put Dracula’s castle on the Borgo Pass, which had nothing there. There’s a hotel called Castel Dracula on it now.'],
    ],
    fits: 'The Carpathians go round in a bow through Czechia, Poland, Slovakia, Ukraine and Romania, joining the Alps, more or less, to the Balkans. They kept the Romans in and nearly kept the Mongols out. In the winter of 1914 and 1915 hundreds of thousands of Austrian and Russian soldiers froze in them. There are still big old forests, with wolves and lynx, wooden churches, and shepherds who make smoked cheese. The Tatras are the highest part.',
    top: 'Gerlachovský štít', height: 2655, countries: 'Czechia, Poland, Slovakia, Hungary, Ukraine, Romania and Serbia',
    know: ['They have Europe’s largest number of brown bears outside Russia.', 'Transylvania, home of Dracula, is inside their curve.'],
  },
  caucasus: {
    text: 'The Caucasus is a range of mountains between the Black Sea and the Caspian Sea, and is often taken as the border between Europe and Asia.',
    stories: [
      ['Imam Shamil', 'From 1834 Shamil, a holy man of Dagestan, kept the armies of the tsar out of the eastern Caucasus for 25 years with a few thousand riders. Young Leo Tolstoy was one of the Russians who fought him, and wrote about it all his life. Shamil gave himself up in 1859. To his surprise he was treated as a star in St Petersburg. The Circassians in the west were driven out to Turkey, and hundreds of thousands died.'],
    ],
    fits: 'The Caucasus goes 700 miles from the Black Sea to the Caspian and is much higher than the Alps. Arab writers called it the mountain of tongues, as about 50 languages are spoken in it. Russia is on the north side, with Chechnya, where it fought two cruel wars after 1994, and Georgia and Azerbaijan are on the south. People there are famous for living to be very old, though nobody can check. Hitler’s soldiers got to the top of Elbrus in 1942.',
    top: 'Mount Elbrus', height: 5642, countries: 'Russia, Georgia, Azerbaijan and Armenia',
    know: ['Elbrus, a sleeping volcano, is usually counted as the highest mountain in Europe.', 'In Greek myth, Prometheus was chained to a mountain here.'],
  },
  ural: {
    text: 'The Urals are a long, low range running north to south through Russia. They’re the usual border between Europe and Asia.',
    stories: [
      ['Factories over the mountains', 'In 1941, as Hitler’s armies came on, the Soviet Union took over 1,500 factories to pieces and sent them east by train, to the Urals. The machines were set up in the snow and started before there was a roof. The town of Chelyabinsk made so many tanks that it was called Tankograd. In February 2013 a meteor blew up over it, brighter than the Sun, and broke windows all over the city.'],
    ],
    fits: 'The Urals are low because they’re so old, worn down since before the dinosaurs. They run 1,500 miles from the Arctic to Kazakhstan. The tsars’ iron, gold and emeralds came from there, and Yekaterinburg grew rich on them. The last tsar and his family were shot in that city in July 1918. On the main road there’s a pillar where you can stand with one foot in Europe and one in Asia. Siberia begins on the other side.',
    top: 'Mount Narodnaya', height: 1894, countries: 'Russia and Kazakhstan',
    know: ['They’re among the oldest mountains in the world, and full of iron, copper and gemstones.'],
  },
  scandinavian: {
    text: 'The Scandinavian Mountains run the length of Norway and along the Swedish border. On the west they drop straight into the sea in the fjords.',
    stories: [
      ['The race over the ice', 'In the 1200s Norway was at war with itself, and two men on skis are said to have carried the king’s baby son, Haakon, over the mountains in a blizzard to save his life. He grew up to be one of its best kings. Every year thousands of people ski the same way, 33 miles, with a pack that weighs what a baby does. A painting of it is in every Norwegian schoolbook.'],
    ],
    fits: 'These mountains are older than the Alps, and were once one range with those of Scotland and America’s Appalachians. Ice cut them up. On the Atlantic side it left the fjords, up to 1,300 metres deep, and on the other side long lakes and rivers that run to the Baltic through Sweden. The Vikings took to their boats because there was so little flat land. The Sámi people herd reindeer in the north. The trolls were turned to stone.',
    top: 'Galdhøpiggen', height: 2469, countries: 'Norway, Sweden and Finland',
    know: ['Galdhøpiggen, in Norway, is the highest mountain in northern Europe.'],
  },
  'dinaric-alps': {
    text: 'The Dinaric Alps are rugged limestone mountains along the Adriatic coast, from Slovenia to Albania, full of caves and disappearing rivers.',
    stories: [
      ['Tito in the hills', 'In the Second World War Josip Broz Tito’s partisans fought the Germans from these mountains. In March 1943, on the river Neretva, they were trapped with 4,000 wounded. Tito blew up the bridge, so that the enemy thought he’d go another way, and then put planks over the wreck by night and got them all across. In the film of it Pablo Picasso did the poster and was paid in good wine.'],
    ],
    fits: 'The Dinaric Alps shut off the Adriatic coast from the inland parts of the Balkans, and so the coast has always looked to Venice and the rest to Turkey. Much of it is bare grey limestone, with water running underneath. There are caves in Slovenia where blind, pink salamanders called olms live, and people thought that they were baby dragons. The lakes of Plitvice spill into one another in Croatia. Peoples who fell out in the 1990s share the hills.',
    top: 'Maja Jezercë', height: 2694, countries: 'Italy, Slovenia, Croatia, Bosnia and Herzegovina, Serbia, Montenegro, Kosovo and Albania',
    know: ['The word karst, for this kind of limestone country, comes from the Slovenian end of them.'],
  },
  balkan: {
    text: 'The Balkan Mountains cross Bulgaria from west to east, all the way to the Black Sea.',
    stories: [
      ['Shipka', 'In August 1877 about 5,000 Russians and Bulgarians held the Shipka Pass against a Turkish army many times as big. It was so hot, and they were so short of bullets, that they threw rocks and then the bodies of the dead. They held on, and the next year Bulgaria was free after nearly 500 years. There’s a tower on the top with 890 steps, and a church with golden domes near the bottom.'],
    ],
    fits: 'The Balkan Mountains cut Bulgaria in two, with the Danube plain to the north and roses and sun to the south. The name is Turkish for a wooded mountain. A geographer in 1808 thought that they went all the way across to Italy, so he gave the name to the whole region, and it stuck when he was proved wrong. Bandits called haiduks lived in them and had songs written about them. In Greek myth the monster Typhon bled here.',
    top: 'Botev Peak', height: 2376, countries: 'Bulgaria and Serbia',
  },
  pindus: {
    text: 'The Pindus is the backbone of mainland Greece, running north to south down the middle.',
    stories: [
      ['“No!”', 'At three in the morning on 28 October 1940 the Italian ambassador woke Ioannis Metaxas, who ran Greece, and told him to let Mussolini’s army in. “Then it’s war,” he said, and people shorten it to “No!” The Italians came over the Pindus in the snow. Women of the villages carried shells up to the Greek guns on their backs. It was the first defeat for Hitler’s side on land, and the day’s a holiday.'],
    ],
    fits: 'The Pindus runs down the middle of Greece from Albania. It’s so steep that roads through it are new, and villages were cut off for the whole winter. The Vlachs, shepherds who speak something like Latin, move their flocks over it. The Ottomans never quite ruled there. At Meteora monks got up to their monasteries in a net on a rope, and were asked how often it was changed. “When it breaks,” they said. The Dinaric Alps are to the north.',
    top: 'Smolikas', height: 2637, countries: 'Greece and Albania',
    know: ['The Vikos Gorge here is one of the deepest in the world for its width.', 'The rock-top monasteries of Meteora are at its eastern edge.'],
  },
  cantabrian: {
    text: 'The Cantabrian Mountains run along Spain’s green north coast, and carry on the line of the Pyrenees to the west.',
    stories: [
      ['Covadonga', 'In about 722 Pelayo, a Christian nobleman, was hiding with 300 men in a cave at Covadonga when a Muslim army came to get him. They say that the rocks and arrows turned round in the air. It was probably a small fight. But it was the first time that the Moors had lost, and from this corner Christians took Spain back over 770 years. The heir to the throne is still called the Prince or Princess of Asturias.'],
    ],
    fits: 'The Cantabrian Mountains keep the rain on the north side, so that’s green as Ireland, with cows and cider, and the plain to the south is dry as a bone. At Altamira in 1879 a girl of eight, María, looked up in a cave and said, “Look, Papa, oxen!” They were bison, painted 15,000 or more years ago. Coal miners here rose up in 1934. The Pyrenees are to the east.',
    top: 'Torre de Cerredo', height: 2648, countries: 'Spain',
    know: ['Their best known part is the Picos de Europa.', 'Brown bears still live here.'],
  },
  'sierra-nevada-europe': {
    text: 'The Sierra Nevada is the highest range in mainland Spain, near Granada. You can ski here within sight of the Mediterranean.',
    stories: [
      ['The Moor’s last sigh', 'On 2 January 1492 Boabdil, the last Muslim king in Spain, gave up Granada and rode away towards the mountains. At a pass he turned round to look at the Alhambra once more and wept. The place is still called the Moor’s Sigh. Many of his people went to live in white villages high in the Alpujarra valleys on the south side, and rose up in 1568 when they were told to give up Arabic and their bath houses.'],
    ],
    fits: 'The Sierra Nevada in the south of Spain is higher than the Pyrenees. Its snow melts into channels that the Moors dug 1,000 years ago, and that’s what keeps the gardens of the Alhambra going. Before there were fridges men went up at night with mules to fetch ice. Many wild flowers there grow nowhere else. There’s another Sierra Nevada in California, named by Spaniards who missed home.',
    top: 'Mulhacén', height: 3479, countries: 'Spain',
    know: ['Its name means snowy range.', 'Mulhacén is named after a king of Granada said to be buried on it.'],
  },
  'sierra-morena': {
    text: 'The Sierra Morena is a range of low, wooded hills between the high plain of central Spain and Andalusia to the south.',
    stories: [
      ['The shepherd’s secret', 'In July 1212 three Christian kings had to get their armies over the Sierra Morena, and the Muslims held the pass. A shepherd, who some said was a saint, showed them another path, marked by a cow’s skull. They came down behind the enemy at Las Navas de Tolosa and won the battle that really broke the power of the Moors in Spain. The shepherd’s family was given the name Cabeza de Vaca, cow’s head.'],
    ],
    fits: 'The Sierra Morena, the dark range, isn’t high, but it’s the step between the plain of La Mancha and the hot south of Spain. Bandits lived off travellers on it, and the king brought in German farmers in the 1760s to make it safe. The Romans dug copper and silver there. The best Spanish ham comes from pigs that eat the acorns of its oak trees. The Sierra Nevada, further south, is much higher.',
    top: 'Bañuela', height: 1332, countries: 'Spain',
    know: ['Don Quixote goes mad for love here.', 'They’re one of the main homes of the Iberian lynx.'],
  },
  jura: {
    text: 'The Jura is a range of long parallel ridges north of the Alps, along the border of France and Switzerland.',
    stories: [
      ['Watches in winter', 'In 1679 Daniel JeanRichard, a boy of about 14 in the Jura, was given a broken English watch by a horse dealer, and mended it. He’d never seen one before. He then made his own tools and taught others. Farmers snowed in for half the year took it up, a family for each part. By 1870 whole towns, such as La Chaux-de-Fonds, did nothing else. Le Corbusier and Louis Chevrolet were both born there to watchmakers.'],
    ],
    fits: 'The Jura’s long folds of limestone run between the Rhine and the Rhône, and are what the Alps pushed up in front of them, like a rucked carpet. They keep France and Switzerland apart. Alexander von Humboldt gave the rock its name in 1795, and so there’s a Jurassic Park. Comté cheese and absinthe come from here. In 1871 a whole French army of 87,000 beaten men walked over in the snow and handed in its guns to the Swiss.',
    top: 'Crêt de la Neige', height: 1720, countries: 'France and Switzerland',
    know: ['The Jurassic period is named after them, because rocks of that age were first studied here.'],
  },
  vosges: {
    text: 'The Vosges are rounded, forested mountains in eastern France, looking across the Rhine valley to the Black Forest.',
    stories: [
      ['The hill of ghosts', 'In 1914 the Vosges were the border between France and Germany, and French boys had learned at school to long for the “blue line of the Vosges”. They fought all of 1915 for one small top, Hartmannswillerkopf, which soldiers called the man-eater. About 30,000 died, and hardly a metre changed hands. On the hill in 2014 the presidents of France and Germany hugged each other.'],
    ],
    fits: 'The Vosges and the Black Forest were one block of mountains until the ground between them sank, and the Rhine runs in the gap. Alsace, at their foot, changed countries four times between 1871 and 1945. The rounded tops, called balloons, are bare grass, with farms that make Munster cheese. The Tour de France likes to end on one. The Moselle rises here. The Jura is just to the south.',
    top: 'Grand Ballon', height: 1424, countries: 'France',
  },
  ardennes: {
    text: 'The Ardennes are forested hills rather than mountains, cut by deep winding valleys, mostly in southern Belgium.',
    stories: [
      ['“Nuts!”', 'On 16 December 1944 Hitler sent 200,000 men through the snowy Ardennes at a thin line of Americans. The town of Bastogne was surrounded. On the 22nd the Germans told General Anthony McAuliffe to surrender. He wrote back one word: “NUTS!” They didn’t know what it meant. General Patton’s tanks got there on the day after Christmas. About 19,000 Americans were killed in the battle, more than in any other of theirs in the war.'],
    ],
    fits: 'The Ardennes are the hilly south of Belgium, with bits of Luxembourg and France, and the Meuse cuts through them. Generals always said that no army could come that way, and twice one did. In a wood here Shakespeare may have set As You Like It. Wild boar gave the region its badge, and its ham is smoked over beech. Spa gave its name to all other spas, and has a famous Formula One race.',
    top: 'Signal de Botrange', height: 694, countries: 'Belgium, Luxembourg, France and Germany',
    know: ['Germany attacked through them in 1940, and again in 1944 in the Battle of the Bulge.'],
  },
  harz: {
    text: 'The Harz is the highest range in northern Germany, once rich in silver.',
    stories: [
      ['Witches', 'On the last night of April, witches from all over Germany are said to fly to the Brocken on broomsticks and dance with the devil. Goethe climbed it in December 1777, in snow, and put the dance in Faust. In certain light you can see your own shadow as a giant with a rainbow round its head, the Brocken spectre. In the Cold War the East German secret police had a listening post on top, and nobody could go up.'],
    ],
    fits: 'The Harz stands up by itself out of the plain of northern Germany. The emperors held court at Goslar because of the silver mine next to it, the Rammelsberg, which was worked for 1,000 years without a stop. Miners took canaries down, and bred them here. In the war prisoners built Hitler’s rockets in a tunnel at Nordhausen, and more people died making them than were hit by them. The Iron Curtain ran straight across it.',
    top: 'Brocken', height: 1141, countries: 'Germany',
    know: ['A steam railway still climbs to the top.'],
  },
  ore: {
    text: 'The Ore Mountains are the border between Saxony and Bohemia, and have been mined since the Middle Ages.',
    stories: [
      ['The dollar', 'In 1516 so much silver was found at Joachimsthal that a town grew from nothing to 18,000 people. Its lord struck big coins from it, called Joachimsthalers, then thalers, then dollars. When the silver was gone there was a black stone left that miners called bad-luck stone. In 1898 Marie Curie boiled down tonnes of it in a shed in Paris and found radium. After 1945 Stalin’s prisoners dug uranium there for his bombs.'],
    ],
    fits: 'The Ore Mountains are between Germany and Czechia, and few places that size have been so important to science. Georgius Agricola, a doctor there, wrote the first proper book about mining, in 1556. The names of cobalt and nickel come from goblins that miners blamed for spoiling the silver. When the ore ran out people carved wood, and the nutcrackers and Christmas pyramids come from there. Now lithium has been found.',
    top: 'Klínovec', height: 1244, countries: 'Czechia and Germany',
  },
  'bohemian-forest': {
    text: 'The Bohemian Forest is a range of low, thickly wooded mountains between Bohemia and Bavaria. The Vltava rises here.',
    stories: [
      ['The king of the forest', 'After 1948 the forest was full of barbed wire with 3,000 volts in it. Josef Hasil had been a border guard, and led people over in secret, at night, through bogs that only he knew. He was called the king of Šumava. In December 1949 his group ran into a patrol and his brother was killed. He got away to America and worked with the CIA. He lived to be 95, and got a medal from President Havel.'],
    ],
    fits: 'The Bohemian Forest is a long, dark, rounded ridge between Czechia, Germany and Austria. As nobody was let into it for 40 years it has bogs, lynx and capercaillies, and villages that were flattened when their German people were sent away in 1946. Now it’s two national parks side by side. Glass has been made in it for centuries, with wood for the fires. The Ore Mountains are to the north and the Alps not far south.',
    top: 'Großer Arber', height: 1456, countries: 'Czechia, Germany and Austria',
  },
  sudetes: {
    text: 'The Sudetes run along the border of Czechia and Poland. The Elbe rises in the highest part, the Giant Mountains.',
    stories: [
      ['Peace for our time', 'About three million Germans lived round the edge of Czechoslovakia, and in 1938 Hitler said that he must have the Sudetenland. On 30 September at Munich Britain and France gave it to him, without the Czechs in the room. “Peace for our time,” said Neville Chamberlain, the British prime minister, waving a piece of paper. The Czech forts were lost with the hills, and in March Hitler took the rest.'],
    ],
    fits: 'The Sudetes run along the top of Czechia, with Poland on the other side. The highest part is the Giant Mountains, whose ghost, Rübezahl or Krakonoš, sends the weather and hates to be laughed at. Gregor Mendel, the monk who worked out how peas pass things on, came from their foot. After the war nearly all the Germans were driven out, and there are still empty churches. The Carpathians carry on to the east.',
    top: 'Sněžka', height: 1603, countries: 'Czechia, Poland and Germany',
  },
  grampians: {
    text: 'The Grampians cover much of the Scottish Highlands south of the Great Glen, and include the Cairngorms and Ben Nevis, the highest mountain in Britain.',
    stories: [
      ['Mons Graupius', 'In AD 83 or so the Roman governor Agricola met 30,000 Caledonians on a hillside somewhere here. “They make a desert and call it peace,” their leader, Calgacus, says of the Romans, in a book by Agricola’s son-in-law. He probably made it up, but it’s a great line. The Romans won, and then went home and never conquered the Highlands. Nobody’s sure which hill it was.'],
    ],
    fits: 'The Grampians are the great block of high ground in the middle of Scotland, and the Great Glen divides them from the northern Highlands. The name was spelled wrong by an early printer, who put an m for a u. Glencoe, where the Campbells murdered the MacDonalds in 1692, is in the west. The Cairngorms, in the east, have reindeer and snow that sometimes lasts all summer. Ben Nevis had a weather station with a man living in it until 1904.',
    top: 'Ben Nevis', height: 1345, countries: 'United Kingdom',
  },
  cambrian: {
    text: 'The Cambrian Mountains are the uplands of Wales, running down the middle of the country. Today the name is mostly used for the part in mid Wales, where the highest point is Plynlimon.',
    stories: [
      ['The Cistercians and the drovers', 'The monks of Strata Florida kept thousands of sheep on these hills from the 1160s, and that’s when they lost most of their trees. Later men drove cattle and geese over them to London, 200 miles. The geese wore tar and sand on their feet for shoes. The drovers carried people’s money as well, and one of them, David Jones of Llandovery, started a bank in 1799 with a black ox on its notes.'],
    ],
    fits: 'The Cambrian Mountains are the empty middle of Wales, and some call them the green desert. They keep north and south apart, and trains between the two still go by way of England. Adam Sedgwick, who was Charles Darwin’s teacher, named the Cambrian period from the old rocks further north. Red kites were down to a handful of pairs here, and have been brought back all over Britain. Birmingham gets its water from dams in the Elan Valley.',
    top: 'Snowdon (Yr Wyddfa)', height: 1085, countries: 'United Kingdom',
    know: ['The Severn and the Wye both rise on Plynlimon, about two miles apart.'],
  },
  himalayas: {
    text: 'The Himalayas are the highest mountains in the world, made by India pushing into the rest of Asia. They’re still rising.',
    stories: [
      ['Everest', 'George Mallory was asked why he wanted to climb Everest. “Because it’s there,” he said. He and Sandy Irvine were last seen near the top on 8 June 1924. His body was found in 1999. On 29 May 1953 Edmund Hillary, a beekeeper, and Tenzing Norgay, a Sherpa, stood on it for 15 minutes and ate some mint cake. “We knocked the bastard off,” Hillary told a friend. The news got to London on the day of the queen’s coronation.'],
      ['The abominable snowman', 'In 1921 Sherpas told a British party that some big footprints in the snow were made by a wild man, and a journalist turned “metoh”, or dirty, into “abominable”. In 1951 the climber Eric Shipton took a photo of one print beside an ice axe. The hairs that people have brought home came from bears, goats and a dog. The Sherpas themselves came over from Tibet about 500 years ago, and thought it wrong to climb the mountains, which are gods.'],
    ],
    fits: 'The Himalayas began to rise about 50 million years ago, when India ran into Asia, and there are sea shells near the top of Everest. They go through Pakistan, India, Nepal, Bhutan and Tibet, and keep the monsoon on one side and the cold on the other. The Indus, the Ganges and the Brahmaputra all come from them, and a billion or more people drink the water. Hinduism and Buddhism both think that they’re the home of holy things. The Karakoram is next to them.',
    top: 'Mount Everest', height: 8849, countries: 'Bhutan, China, India, Nepal and Pakistan',
    know: ['Their name is Sanskrit for the home of snow.'],
  },
  karakoram: {
    text: 'The Karakoram is the second highest range in the world, just north-west of the Himalayas, with four mountains over 8,000 metres.',
    stories: [
      ['The savage mountain', 'K2 is harder than Everest, and about one climber has died on it for every seven or eight who got to the top. In August 1953 an American, Pete Schoening, held six falling friends with one ice axe behind a rock. In 1954 two Italians were first up. They’d left Walter Bonatti and a porter, Amir Mehdi, out for the night below without a tent, and it took Italy 50 years to admit it. Mehdi lost his toes.'],
    ],
    fits: 'The Karakoram has the greatest crowd of giant mountains anywhere, between Pakistan, India and China. Its name’s Turkic for black gravel. Indian and Pakistani soldiers have faced each other on the Siachen Glacier, over 5,000 metres up, since 1984, and nearly all who die there are killed by the cold. The Karakoram Highway, finished in 1979, follows the old Silk Road over it, and one worker died for every mile or so. The people of Hunza live among its apricot trees.',
    top: 'K2', height: 8611, countries: 'China, India and Pakistan',
    know: ['K2 was only a surveyor’s number, for the second peak he marked in the Karakoram.', 'It has some of the longest glaciers outside the polar regions.'],
  },
  'hindu-kush': {
    text: 'The Hindu Kush runs through the middle of Afghanistan and into northern Pakistan.',
    stories: [
      ['The lost pagans', 'High in the Hindu Kush lived the Kafirs, “unbelievers”, who drank wine, carved wooden horsemen and worshipped old gods. Rudyard Kipling’s The Man Who Would Be King is about two rogues who go there to be kings. In 1896 the emir of Afghanistan made them become Muslims, and called it Nuristan, the land of light. Across the border in Pakistan a few thousand Kalash still dance for the gods in black dresses and beads.'],
    ],
    fits: 'The Hindu Kush may mean Hindu killer, after slaves from India who froze on the passes. Alexander the Great took his army over it in the spring of 329 BC. It cuts Afghanistan in two, and in 1964 the Soviets dug the Salang Tunnel through at over 3,000 metres. The Panjshir valley, near it, held them off and then the Taliban. The blue stone lapis lazuli in Tutankhamun’s mask came from here. The Pamirs and the Karakoram join on at the east end.',
    top: 'Tirich Mir', height: 7708, countries: 'Afghanistan, Pakistan and Tajikistan',
    know: ['Armies and traders have crossed them for thousands of years. The Khyber Pass, in hills just to the south, is the best known way through.'],
  },
  pamirs: {
    text: 'The Pamirs are a high, cold knot of mountains where the Tian Shan, Karakoram, Kunlun and Hindu Kush meet. They’re known as the Roof of the World.',
    stories: [
      ['Marco Polo’s sheep', 'Marco Polo came over the Pamirs in about 1274. “No birds fly here because of the height and the cold,” he wrote, and he noticed that fire wasn’t as hot. He said that there were wild sheep with horns six palms long, and people thought that it was one of his stories. In 1838 a British officer, John Wood, sent home a pair of them. They’re now called Marco Polo sheep.'],
    ],
    fits: 'The Pamirs are where the great ranges of Asia are tied together, mostly in Tajikistan. They’re high, dry and bare, with nomads’ yurts and blue salt lakes. In the 1800s British India and tsarist Russia met here, and left the thin Wakhan strip between them so as not to touch. The Pamiri people are Ismaili Muslims, who follow the Aga Khan, and his charity has kept them fed. In 1911 an earthquake dropped half a mountain across a valley, and made the highest natural dam there is.',
    top: 'Kongur Tagh', height: 7649, countries: 'Tajikistan, Kyrgyzstan, Afghanistan and China',
    know: ['The Pamir Highway through them is one of the highest international roads in the world.'],
  },
  'tian-shan': {
    text: 'The Tian Shan runs between China and Central Asia, and covers most of Kyrgyzstan.',
    stories: [
      ['Heavenly horses', 'In 138 BC the emperor of China sent Zhang Qian west to look for friends against the nomads. He was caught and held for ten years, took a wife, escaped, and got home 13 years after he’d set off, with one of his 100 men. He told of walnuts, grapes and horses that sweated blood, beyond the Heavenly Mountains. The emperor sent an army for the horses, and then traders with silk. That’s how the Silk Road began.'],
    ],
    fits: 'The Tian Shan goes 1,500 miles through Kyrgyzstan, Kazakhstan and China. The roads of Marco Polo’s day went along both sides of it. Khan Tengri glows red at sunset, and people called it the mountain of blood. Snow leopards live on it, and golden eagles that hunters train. Its walnut forests are the largest in the world. The Taklamakan is on the south side, and the Pamirs are at the west end. Most of the water of Central Asia comes from its ice.',
    top: 'Jengish Chokusu', height: 7439, countries: 'Kyrgyzstan, China, Kazakhstan and Uzbekistan',
    know: ['Their name is Chinese for heavenly mountains.', 'The wild ancestor of the apple grows on their slopes.'],
  },
  kunlun: {
    text: 'The Kunlun Mountains are one of the longest ranges in Asia, along the northern edge of the Tibetan Plateau.',
    stories: [
      ['The Queen Mother of the West', 'In the old Chinese story she lived on Kunlun in a palace of jade, and had a garden with peaches that took 3,000 years to ripen and made you live for ever. King Mu of Zhou drove there in his chariot, had a party with her and never quite got over it. In another story the Monkey King ate all the peaches. Kunlun means a paradise that you can’t get to.'],
    ],
    fits: 'The Kunlun Mountains are the real ones, 1,900 miles long, along the north side of Tibet. Jade has been picked out of the White Jade River at Khotan for thousands of years, and was worth more than gold to the Chinese. In 2006 the highest railway in the world was opened over them to Lhasa. It has oxygen in the seats, and pipes in the ground to keep it frozen. The Yellow River rises near their east end. The Karakoram is to the south-west.',
    top: 'Liushi Shan', height: 7167, countries: 'China',
  },
  'altyn-tagh': {
    text: 'The Altyn-Tagh divides the Tibetan Plateau from the Taklamakan Desert in north-west China.',
    stories: [
      ['Nuclear camels', 'China tested 45 nuclear bombs at Lop Nur, north of these mountains, between 1964 and 1996. Because nobody could go in, the wild camels were safe from hunters. They drink water saltier than the sea, which no other animal can. In 1995 John Hare, an Englishman of 60, was the first foreigner let in for decades, and got China to make a reserve. There are only about 1,000 of them left, fewer than there are giant pandas.'],
    ],
    fits: 'The Altyn-Tagh is the long, dry edge between Tibet and the desert of the Tarim. It was made by one of the biggest cracks on Earth, along which Tibet is sliding east. The southern branch of the Silk Road ran along its foot, through towns such as Miran, where paintings of angels with wings were found in the sand. The Kunlun carries on to the west and the Qilian to the east. A big part of it is China’s largest nature reserve, with wild yaks.',
    top: 'Sulamutag Feng', height: 6245, countries: 'China',
    know: ['Wild camels live in a reserve on their northern side.', 'Their name is Turkic for gold mountain.'],
  },
  qilian: {
    text: 'The Qilian Mountains are on the north-eastern edge of the Tibetan Plateau. Their meltwater feeds the oases of the Hexi Corridor, the way the Silk Road went.',
    stories: [
      ['The caves of the thousand Buddhas', 'In 1900 a monk called Wang Yuanlu was sweeping sand from old caves near Dunhuang when he found a hidden room, shut up for 900 years. It had 50,000 scrolls in it. In 1907 Aurel Stein, working for the British, got 24 cases of them for £130, among them the Diamond Sutra of 868, the oldest printed book with a date. The Chinese think of it as theft. The paintings in the caves cover 1,000 years.'],
    ],
    fits: 'The Qilian Mountains are on one side of the Hexi Corridor in the west of China, a strip 600 miles long with the Gobi on the other. Everything that China sent to the west went along it: silk, armies, and tea. In 121 BC Huo Qubing, a general of 19, took it from the nomads, who sang, “We’ve lost the Qilian Mountains, and our animals can’t grow.” At Liqian some people have green eyes and say that they come from lost Roman soldiers. The Altyn-Tagh is to the west.',
    top: 'Kangze Gyai', height: 5808, countries: 'China',
    know: ['The far western end of the Great Wall, at Jiayuguan, is near their foot.'],
  },
  altai: {
    text: 'The Altai Mountains stand where Russia, China, Mongolia and Kazakhstan meet. The Ob and the Irtysh rise in them.',
    stories: [
      ['The ice maiden', 'In 1993 Natalia Polosmak, a Russian archaeologist, melted a block of ice in a grave on the Ukok plateau with cups of hot water. In it was a woman of about 25 who’d died 2,500 years ago, in a tall wig and a silk blouse, with a blue deer tattooed on her shoulder. She’d been buried with six horses. When she was taken away there was an earthquake, and people in the Altai asked for her back. She came home in 2012.'],
    ],
    fits: 'The Altai is where the forests of Siberia, the grass of Mongolia and the deserts of China and Kazakhstan meet. Its name means golden. Turkish peoples say that they came from there, and so, perhaps, did the first people to go to America. Denisova Cave had a girl in it 90,000 years old whose mother was a Neanderthal and whose father was a Denisovan. In 2009 Vladimir Putin posed for photos here on a horse with his shirt off. The Tian Shan is to the south-west.',
    top: 'Belukha', height: 4506, countries: 'Russia, Kazakhstan, Mongolia and China',
    know: ['In Denisova Cave here, a finger bone showed there had been an unknown kind of early human, now called Denisovans.'],
  },
  tarbagatai: {
    text: 'The Tarbagatai Mountains are a quiet range on the border of Kazakhstan and China, south of Lake Zaysan.',
    stories: [
      ['The camp by the pass', 'In 1920 the last of the tsar’s armies in Siberia went over these hills to China with 20,000 or more people, soldiers, wives and children, and typhus. They lived in holes in the ground round the town of Chuguchak. In 1962 it went the other way. More than 60,000 Kazakhs and Uyghurs, hungry after Mao’s Great Leap, walked over with their animals to the Soviet side in a few weeks, and the border was shut.'],
    ],
    fits: 'The Tarbagatai Mountains are a low range on the edge of Kazakhstan and China. The gaps on either side of them were the main road from Mongolia to the west, and Genghis Khan’s armies used it. In spring the slopes are covered in wild tulips, and wild almonds and apples grow there. The Altai is to the north and the Tian Shan to the south, both much higher. Traders have gone through the border post at Bakhty since the 1800s.',
    top: 'Tastau', height: 2992, countries: 'China and Kazakhstan',
    know: ['They’re named after marmots, which are common here.'],
  },
  'greater-khingan': {
    text: 'The Greater Khingan is a range of old, forested mountains in Inner Mongolia, between the Mongolian grasslands and the plains of north-east China.',
    stories: [
      ['The cave of the Tuoba', 'In 1980 Mi Wenping, an archaeologist, was in a cave in the Greater Khingan when the evening sun lit up some writing under the moss. It was a prayer, cut in 443 by order of the emperor of northern China. His people, the Tuoba, had come out of those woods as hunters, and he’d sent men back to thank the ancestors. An old book had said so, and nobody had known where to look.'],
    ],
    fits: 'The Greater Khingan is where the grass of Mongolia stops and the farms of north-east China begin. The Mongols and the Khitans came from near by, and the Oroqen people hunted in the forest on small horses until the 1990s, when they were told to hand in their guns. In 1945 a Soviet tank army came over it, though Japan thought that nobody could, and beat its soldiers in days. In May 1987 a fire burned for four weeks, here and over the Soviet border, and took a forest three times as big as Wales. The Lesser Khingan is to the east.',
    top: 'Huanggangliang', height: 2035, countries: 'China',
  },
  'lesser-khingan': {
    text: 'The Lesser Khingan is a range of low mountains in China’s far north-east, close to the Amur River.',
    stories: [
      ['The great northern wilderness', 'In the late 1960s Mao Zedong sent millions of schoolchildren from the cities to learn from farmers. Over half a million of them went to the empty land round these hills, at –30°C, to cut trees and drain bogs. Some were 15. They sang that they’d turn the great northern wilderness into the great northern granary, and they did. They lost their schooling, and were let go home only ten years later.'],
    ],
    fits: 'The Lesser Khingan is a low green range in the top corner of China, between the plain of Harbin and the Amur. Russia’s on the other side. Yichun, the lumber town in the middle, cut down so much Korean pine that the state banned it in 2013, and it lives on visitors now. Dinosaurs as big as buses have been dug out at Jiayin. Siberian tigers are beginning to come back over the river. The Greater Khingan is to the west.',
    top: 'Pingdingshan', height: 1429, countries: 'China and Russia',
    know: ['They’re known for forests of Korean pine.'],
  },
  'sikhote-alin': {
    text: 'The Sikhote-Alin runs along the Pacific coast of Russia’s far east, north of Vladivostok.',
    stories: [
      ['Dersu Uzala', 'In 1902 Vladimir Arsenyev, a Russian officer mapping these mountains, met a small old hunter of the Nanai people at his fire. Dersu Uzala called the animals and the fire “people”, and could read a camp from a broken twig. He saved the captain in a blizzard by cutting reeds to hide in. His eyes got bad and he went to live in the town, couldn’t bear it, and was murdered on his way home. Akira Kurosawa’s film about him won an Oscar.'],
    ],
    fits: 'The Sikhote-Alin runs beside the Sea of Japan in the far corner of Russia. The forest is odd, with northern fir and southern vines growing together, and bears, leopards and tigers in it. In the 1940s only about 40 of the tigers were left, and there are now over 500. In February 1947 an iron meteor lit up the sky brighter than the Sun and dug 100 holes. Vladivostok is at the south end, and the Amur goes round the north.',
    top: 'Tordoki Yani', height: 2090, countries: 'Russia',
  },
  dabie: {
    text: 'The Dabie Mountains run across central China, and divide the basins of the Yangtze and the Huai rivers.',
    stories: [
      ['Liu and Deng’s leap', 'In August 1947 the Communists were losing China’s civil war in the north. Liu Bocheng, who’d one eye, and Deng Xiaoping took 120,000 men 300 miles through the enemy to the Dabie Mountains, without guns or winter coats. They sewed their own from cotton that they’d dyed with ashes. It put a knife at the throat of the government in Nanjing, and changed the war. In 1978 Deng was running the whole country.'],
    ],
    fits: 'The Dabie Mountains stand between the Yangtze and the plain of north China. So many Communist soldiers came from there that one poor county, Jinzhai, is called the county of generals. One of China’s four great opera styles began near by, and tea is grown in the mist at Huoshan. Tiny diamonds in the rock show that it was once pushed 60 miles or more down into the Earth and came up again. The Nanling and the Wuyi are far to the south.',
    top: 'Baimajian', height: 1777, countries: 'China',
  },
  nanling: {
    text: 'The Nanling Mountains separate the subtropical far south of China from the rest, and the Pearl River from the Yangtze.',
    stories: [
      ['The road of plum trees', 'In 716 Zhang Jiuling, a minister from the south, had a road cut through the Nanling at the Meiguan pass. For 1,000 years nearly everything between Canton and the capital went over it: ivory, spices, lychees for the emperor’s favourite, and the first Jesuits. People who’d been sent away in disgrace wrote poems at the gate at the top. The plums flower on the south side before the north, so “spring” there had two dates.'],
    ],
    fits: 'The Nanling Mountains, or five ridges, run across the south of China between the Yangtze and the Pearl. Snow hardly ever gets over them. To the north they speak Mandarin and to the south Cantonese, which sounds more like the Chinese of 1,200 years ago. Yao people live on the steep parts, and grow rice on terraces at Longji. In January 2008 ice shut the railway over them at New Year, and hundreds of thousands were stuck at Guangzhou station. The Wuyi is to the east.',
    top: 'Kitten Mountain', height: 2142, countries: 'China',
  },
  wuyi: {
    text: 'The Wuyi Mountains run between Fujian, near the coast, and Jiangxi inland.',
    stories: [
      ['Six tea bushes', 'On a cliff at Wuyi are six tea bushes, over 350 years old, called Big Red Robe. An emperor is said to have sent his own red robe to cover them after their tea had cured his mother. In 2002 20 grams of it sold for about £18,000. In 1848 Robert Fortune, a Scottish gardener, shaved his head, put on a pigtail and came here in disguise for the British. He got 20,000 plants out to India, and ended China’s hold on tea.'],
    ],
    fits: 'The Wuyi Mountains stand behind the coast of south-east China, with dark red cliffs and a river that goes round nine bends, where you float on bamboo rafts. Zhu Xi, the thinker whose books every official had to know for 600 years, taught here in the 1180s. In the 1930s Mao Zedong’s soldiers hid on the west side before the Long March. Smoky Lapsang souchong is said to have come from a hurry to dry the leaves over pine. The Nanling is to the west.',
    top: 'Huanggang', height: 2158, countries: 'China',
    know: ['Part of them is a World Heritage site, for both its nature and its history.'],
  },
  annamite: {
    text: 'The Annamite Range runs for about 700 miles down the border of Laos and Vietnam.',
    stories: [
      ['The Ho Chi Minh Trail', 'From 1959 North Vietnam sent soldiers, rice and guns down a web of jungle tracks through these mountains, on bicycles that could carry 200 kilograms and then on lorries. American planes dropped more bombs on it than on Germany. They made it rain, sprayed it with poison and scattered bugs disguised as plants. Many of those who mended it each night were girls of 17. It never stopped, and a petrol pipe ran along it too.'],
    ],
    fits: 'The Annamite Range is the long wall between Vietnam and Laos, and the two sides are different worlds: one looked to China and the other to India. Dozens of small hill peoples live in it. Son Doong, the biggest cave in the world, with a jungle and clouds inside it, was found by a farmer sheltering from the rain in 1991. New kinds of large animals were still turning up in the 1990s. The Mekong is on the west side.',
    top: 'Phou Bia', height: 2819, countries: 'Laos, Vietnam and Cambodia',
    know: ['The saola, a kind of wild ox so rare that it’s called the Asian unicorn, was only discovered here in 1992.'],
  },
  'western-ghats': {
    text: 'The Western Ghats run down the west side of India, close to the sea. They catch the monsoon, so they’re much wetter than the land behind.',
    stories: [
      ['Shivaji', 'Shivaji grew up in the Western Ghats among steep black hills with forts on top. In 1659 a huge general, Afzal Khan, came to meet him alone, and hugged him with a dagger in his hand. Shivaji had armour under his shirt and steel claws in his fist. He later got out of the emperor’s prison in a basket of sweets. In 1674 he had himself crowned at Raigad, and his Marathas went on to break the Mughal Empire.'],
    ],
    fits: 'The Western Ghats run 1,000 miles down the side of India by the Arabian Sea, and are older than the Himalayas. When the monsoon hits them in June some places get seven metres of rain. The ghats are green, and the land behind is dry. Black pepper comes from there, and that’s what brought Vasco da Gama to India. Tea and coffee followed. The rivers Godavari and Krishna rise on them and go the other way. The Eastern Ghats are lower and broken.',
    top: 'Anamudi', height: 2695, countries: 'India',
    know: ['They’re one of the richest places in the world for plants and animals.', 'Ghats are steps, as at the edge of a river.'],
  },
  'eastern-ghats': {
    text: 'The Eastern Ghats are broken hills along India’s east coast. Four of the big rivers of the south cut through them.',
    stories: [
      ['Rampa', 'In 1922 Alluri Sitarama Raju, a holy man of about 25, led the hill people of the Eastern Ghats against the British, who’d stopped them farming in the forest. He attacked police stations with bows and arrows, and sent a note first to say when he’d come. He told his men that bullets couldn’t hurt him. In May 1924 he was tied to a tree and shot. The film RRR is partly about him.'],
    ],
    fits: 'The Eastern Ghats are older and lower than the Western, and the big rivers of the south of India have cut them into pieces. Many Adivasi, or first peoples, live in them. In 2013 the Dongria Kondh voted in 12 villages, one after another, to stop a mining firm digging up their holy mountain, Niyamgiri, and won. The hill temple of Tirupati gets more pilgrims, and more money, than almost any other in the world. Maoist rebels hid here for decades.',
    top: 'Arma Konda', height: 1680, countries: 'India',
    know: ['The Godavari and the Krishna rise in the Western Ghats, and cross these to reach the sea.'],
  },
  vindhya: {
    text: 'The Vindhya Range is a line of ridges across the middle of India, traditionally the border between north and south.',
    stories: [
      ['The mountain that bowed', 'The Vindhya was jealous of Mount Meru and began to grow, until the Sun couldn’t get past. The gods asked Agastya, a small, very holy man, for help. He told it that he had to go south, and would it bend down to let him by, and stay like that until he came back? It bowed. He never did come back. He’s said to have taken learning to the south, and written the first grammar of Tamil.'],
    ],
    fits: 'The Vindhya Range isn’t high, but in India it’s the line between the north, with its Ganges and Hindi, and the Deccan to the south. The rock shelters at Bhimbetka have paintings from up to 10,000 years ago. The Great Stupa at Sanchi and the temples of Khajuraho were built with its fine sandstone, and so was Delhi’s parliament. Bandits called dacoits lived in the ravines near by. The river Narmada runs along the south side.',
    top: 'Sad-bhawna Shikhar', height: 752, countries: 'India',
  },
  zagros: {
    text: 'The Zagros Mountains run down the west of Iran, from Türkiye to the Persian Gulf.',
    stories: [
      ['The rock at Behistun', 'King Darius of Persia had his story cut into a cliff in the Zagros in about 520 BC, 100 metres up, in three languages. From 1835 Henry Rawlinson, a young British officer, copied it. He stood on the top rung of a ladder on a ledge half a metre wide, and sent a Kurdish boy over the worst bit on a rope. It did for the writing of Babylon what the Rosetta Stone had done for Egypt’s.'],
    ],
    fits: 'The Zagros Mountains are the wall between the plains of Iraq and the high land of Iran. People here were among the first in the world to keep goats, grow barley and make wine, and a jar with some in it is 7,000 years old. The Kurds, the largest people without a country, live in the north of them. The Bakhtiari still move their flocks over the snow twice a year. The first oil well in the Middle East struck here, in 1908. The Elburz is on the other side of Iran.',
    top: 'Dena', height: 4409, countries: 'Iran, Iraq and Türkiye',
    know: ['The folds in the rock hold much of Iran’s oil.'],
  },
  elburz: {
    text: 'The Elburz Mountains stand between Tehran and the Caspian Sea, wet and green on one side and dry on the other.',
    stories: [
      ['The Old Man of the Mountain', 'In 1090 Hasan-i Sabbah got hold of the castle of Alamut, up a cliff in the Elburz, by making friends with the soldiers. From there he sent out young men with daggers to kill his enemies, a minister here and a caliph there. Marco Polo heard that he drugged them and showed them a garden of girls. They were called Assassins. The Mongols took the castle in 1256 and burned the library.'],
    ],
    fits: 'The Elburz Mountains go along the bottom of the Caspian Sea in Iran. On the wet side there’s rainforest, rice and tea, and on the other Tehran sits in the dust. Damavand, 5,609 metres, is on the banknotes. In the old Persian stories the wicked king Zahhak, who has snakes growing from his shoulders, is chained up inside it, and the Simurgh, a giant wise bird, brings up a lost white-haired baby on another peak. The Zagros is to the south-west.',
    top: 'Mount Damavand', height: 5609, countries: 'Iran and Azerbaijan',
    know: ['Damavand is the highest volcano in Asia.', 'Tehran’s ski resorts are an hour or two from the city.'],
  },
  hejaz: {
    text: 'The Hejaz Mountains run beside the Red Sea in western Saudi Arabia, inland of Jeddah.',
    stories: [
      ['The railway', 'The Ottomans finished a railway from Damascus to Medina in 1908, to take pilgrims in four days instead of 40. The Bedouin, who lived by selling them camels or robbing them, hated it. In 1917 T. E. Lawrence and Prince Faisal’s Arabs blew it up again and again. He once lay in front of the engine with the wire in his hand. Rusty trains still lie in the sand where they fell.'],
    ],
    fits: 'The Hejaz Mountains stand along the Red Sea coast of Arabia, and on the one side it’s a hot strip and on the other the desert. Muhammad was born, preached and died among them, so nearly two billion Muslims turn towards them to pray. The prophet’s own family, the Hashemites, ruled there until Ibn Saud drove them out in 1925, and they were given Jordan and Iraq instead. The tombs at Hegra are by the same people as Petra. The Asir is to the south.',
    top: 'Jabal Werqaan', height: 2393, countries: 'Saudi Arabia',
    know: ['Mecca and Medina, the two holiest cities in Islam, lie among and just behind them.'],
  },
  asir: {
    text: 'The Asir Mountains are the south-western mountains of Saudi Arabia, and the wettest part of the country.',
    stories: [
      ['The flower men', 'In the high villages of the Asir men of the Qahtani tribe wear crowns of marigolds and herbs, some every day and some to cure a headache. They lived in a place that you could only get to by rope ladder, called Habala, to get away from the Turks. The government moved them down in 1980, and put in a cable car. The houses are painted inside by the women in zigzags of every colour, and that’s a World Heritage art.'],
    ],
    fits: 'The Asir Mountains catch the edge of the monsoon, so there are terraces of wheat and coffee and juniper woods in a country that’s otherwise sand. It was more or less independent until Ibn Saud took it in the 1920s. Yemen, whose mountains it’s really part of, said for years that it was theirs. Leopards may just be hanging on. Rich families from Riyadh go up to Abha in the summer for the cool. The Hejaz is the next part of the range to the north.',
    top: 'Jabal Soudah', height: 3000, countries: 'Saudi Arabia and Yemen',
    know: ['Baboons live wild on them, and juniper forest grows near the top.'],
  },
  atlas: {
    text: 'The Atlas Mountains run across north-west Africa and keep the Sahara apart from the coast.',
    stories: [
      ['Holding up the sky', 'Atlas was a Titan who fought against Zeus, the king of the Greek gods, and was made to hold up the heavens for ever. Hercules took a turn while Atlas fetched him some golden apples. In another story Perseus showed him the head of the Gorgon and turned him to stone, and that’s the mountains. Books of maps are named after him because Gerardus Mercator put a king called Atlas on the front of his in 1595.'],
    ],
    fits: 'The Atlas Mountains go 1,500 miles through Morocco, Algeria and Tunisia. The rain falls on the side by the sea, and the other side is the Sahara. The Berbers, who call themselves Amazigh, free people, have held on to their language in them, and the sultans had trouble collecting taxes. Lions lived there until the 1940s or so. Toubkal, 4,167 metres, is the highest in North Africa. An earthquake in September 2023 killed nearly 3,000 people.',
    top: 'Toubkal', height: 4167, countries: 'Morocco, Algeria and Tunisia',
  },
  ahaggar: {
    text: 'The Ahaggar Mountains are bare volcanic peaks in the middle of the Sahara, in the far south of Algeria.',
    stories: [
      ['Tin Hinan', 'The Tuareg, the blue-veiled people of the desert, say that a queen called Tin Hinan rode here from Morocco on a white camel, with her servant, Takamat, who found grain in anthills to keep them alive. In 1925 a tomb was opened at Abalessa. In it was a tall woman from the 300s, with gold and silver bracelets, on a wooden bed. The Tuareg pass things on through the mothers, and it’s the men who cover their faces.'],
    ],
    fits: 'The Ahaggar, or Hoggar, stands up in the middle of the Sahara, as far from the sea as it could be, in Algeria. Black towers of lava at Assekrem glow at sunrise. A French hermit, Charles de Foucauld, built a stone hut up there in 1911 and wrote a dictionary of the Tuareg language. He was killed in 1916 and made a saint in 2022. The Tibesti in Chad and the Aïr in Niger are the other two mountain islands in the sand.',
    top: 'Mount Tahat', height: 2908, countries: 'Algeria',
    remember: 'It’s also spelled Hoggar.',
  },
  tibesti: {
    text: 'The Tibesti Mountains are volcanoes in the Sahara, mostly in northern Chad. Emi Koussi is the highest point in the whole desert.',
    stories: [
      ['The hostage', 'In April 1974 rebels of the Toubou people took Françoise Claustre, a French archaeologist, from her camp in the Tibesti. She was held in the rocks for nearly three years. Her husband went to rescue her and they took him as well. The leader, Hissène Habré, later became president of Chad, with help from France and America. In 2016 a court in Senegal gave him life for torturing and killing thousands.'],
    ],
    fits: 'The Tibesti is a group of huge old volcanoes in the north of Chad. One crater, Trou au Natron, is 1,000 metres deep, with white salt at the bottom. The Toubou, “people of the rocks”, are said to be able to live for three days on one date: the skin, then the flesh, then the stone. Libya wanted the place, and laid mines all over it. Gold diggers are there now. Few outsiders have ever seen it. The Ahaggar is 400 miles or so to the west.',
    top: 'Emi Koussi', height: 3415, countries: 'Chad and Libya',
    know: ['Rock paintings here show cattle, from a time when the Sahara was green.'],
  },
  air: {
    text: 'The Aïr Mountains rise out of the Sahara in northern Niger, just wet enough for grass and small villages.',
    stories: [
      ['The festival of the nomads', 'When the short rains come in September thousands of Tuareg and Wodaabe people gather with their camels near In-Gall to give the animals salt. The young Wodaabe men paint their faces yellow, put black round their eyes, and dance in a line for hours on tiptoe, rolling their eyes and showing their teeth. Three girls pick the best-looking. A wife may go off with the winner.'],
    ],
    fits: 'The Aïr Mountains get just enough rain, in the north of Niger, for grass and a few leopards, with the sand of the Ténéré to the east. Caravans of camels have come through for centuries with salt from Bilma, and Agadez is the town at the foot. The Tuareg have risen against the government several times, partly over the uranium that’s dug at Arlit. Dinosaurs as long as buses have been found near by. The Ahaggar is to the north.',
    top: 'Mont Idoukal-n-Taghès', height: 2022, countries: 'Niger',
    know: ['Carvings of giraffes in the rock nearby are about 8,000 years old, and larger than life.'],
  },
  marrah: {
    text: 'The Marrah Mountains are volcanic peaks in Darfur, in western Sudan, with two crater lakes at the top.',
    stories: [
      ['The sultans of Darfur', 'For about 300 years Darfur, the land of the Fur, was a country of its own, ruled from below Jebel Marra. Camel caravans took forty days to get from there to Egypt with slaves, ivory and feathers. It lasted until 1916, when the British sent four planes and some soldiers after Sultan Ali Dinar, who’d taken Turkey’s side in the war. A plane is said to have dropped messages on him, and then bombs.'],
    ],
    fits: 'The Marrah Mountains are a sleeping volcano in the west of Sudan, green on top, with orange trees and waterfalls where all around is dry. That’s why people have run to them. Since 2003 Fur rebels have held out in the caves there against the government’s bombers and the riders called Janjaweed. In August 2025 a landslide buried a whole village, Tarasin, and hundreds died. The Tibesti is the next high ground to the north-west.',
    top: 'Deriba crater', height: 3042, countries: 'Sudan',
  },
  'ethiopian-highlands': {
    text: 'The Ethiopian Highlands are the largest area of high ground in Africa, cut in two by the Great Rift Valley. The Blue Nile starts here.',
    stories: [
      ['Dancing goats', 'A goatherd called Kaldi is said to have noticed that his goats danced about at night after they’d eaten some red berries. He took them to a monk, who called them the devil’s work and threw them on the fire. They smelled so good that he raked them out and put them in hot water. That’s the story, anyway. Coffee trees do grow wild in the forests of Kaffa, on the south-west side.'],
    ],
    fits: 'The Ethiopian Highlands are called the roof of Africa. Most of the land in the continent that’s above 2,000 metres is here, and up there it’s cool and there’s no malaria. That made Ethiopia rich in crops and hard to conquer. The Great Rift Valley cuts it in two. The Simien Mountains have wild ibex and a rare red wolf. Nearly all the Nile’s summer flood comes off it, and grass seeds called teff make its pancake, injera.',
    top: 'Ras Dashen', height: 4550, countries: 'Ethiopia and Eritrea',
    know: ['The gelada, a monkey that eats grass, lives nowhere else.'],
    remember: 'They’re called the Roof of Africa.',
  },
  'guinea-highlands': {
    text: 'The Guinea Highlands are wooded hills in West Africa where the Niger begins.',
    stories: [
      ['The mountain on three borders', 'Mount Nimba is where Guinea, Liberia and Ivory Coast meet. It’s a World Heritage site, and it’s also a mountain of some of the best iron ore in the world. On the Liberian side they’ve dug away most of it. Chimpanzees on the other side crack nuts with stones, and mothers teach their young how, over years. Each family has its own way. People still argue about how to have the iron and the apes.'],
    ],
    fits: 'The Guinea Highlands are the wet, green hills behind the coast of West Africa, between Guinea, Sierra Leone, Liberia and Ivory Coast. The Niger rises in them, 150 miles from the sea, and turns inland. Escaped slaves and small peoples hid there from the empires on the plains. The Ebola outbreak that killed over 11,000 people began on their southern edge in December 2013, with a boy of about 18 months called Emile.',
    top: 'Mount Nimba', height: 1752, countries: 'Guinea, Sierra Leone, Liberia and Ivory Coast',
  },
  crystal: {
    text: 'The Crystal Mountains are low, worn down mountains along the Atlantic side of central Africa, covered in rainforest.',
    stories: [
      ['The railway to the Pool', 'Henry Morton Stanley said that without a railway the Congo wasn’t worth two shillings. It had to go 240 miles over the Crystal Mountains, round the rapids. It took eight years, from 1890, with a huge number of men from West Africa, the Caribbean and even China. So many died that people talked of a dead man for every sleeper. Before that everything had gone up on people’s heads.'],
    ],
    fits: 'The Crystal Mountains run along behind the coast of Gabon and the two Congos. They aren’t high, but they shut the great basin of the Congo off from the Atlantic, and Europeans took nearly 400 years to get past them. The rain on them feeds some of the richest forest in Africa, with elephants and mandrills. The falls at Inga, where the river drops through, could make more electricity than anywhere else in the world.',
    top: 'About 1,000 metres', countries: 'Equatorial Guinea, Gabon, Republic of the Congo, DR Congo and Angola',
  },
  mitumba: {
    text: 'The Mitumba Mountains run along the western side of the Great Rift Valley, beside Lake Kivu and Lake Tanganyika.',
    stories: [
      ['The man who changed his mind', 'One of the first to get gorillas used to people, along with Dian Fossey in Rwanda, was Adrien Deschryver, a Belgian who’d gone in the 1960s to shoot elephants at Kahuzi-Biéga and changed his mind. A great male called Casimir let him sit close by. In the wars after 1996 half the lowland gorillas in the park were eaten by hungry soldiers and miners who were digging coltan for mobile phones. Its rangers are still being killed.'],
    ],
    fits: 'The Mitumba Mountains are the western wall of the Great Rift Valley, in the Democratic Republic of the Congo, and Burundi and Rwanda are across the lakes. Under them is some of the richest ground in the world, with gold, tin and coltan, and armies have fought over it since the 1990s. Lakes Tanganyika and Kivu lie at their foot. The Ruwenzori, the snowy Mountains of the Moon, are to the north.',
    top: 'Mount Kahuzi', height: 3308, countries: 'DR Congo',
  },
  muchinga: {
    text: 'The Muchinga Mountains are a steep edge above the Luangwa valley in eastern Zambia, more a line of cliffs than a range.',
    stories: [
      ['Shiwa Ngandu', 'In 1914 Stewart Gore-Browne, a British officer with a monocle, found a lake at the top of the Muchinga hills and swore to live there. He came back after the war and built an English manor house, with a tower and a library, 400 miles from the nearest railway. The staff rang a bell for dinner. He was also one of the few white men to back black people’s rights, and Zambia gave him a state funeral in 1967.'],
    ],
    fits: 'The Muchinga Mountains are the edge of the plateau of Zambia, where it drops into the hot Luangwa valley, 700 metres below. Elephants, leopards and thousands of hippos live down there. David Livingstone climbed up them in January 1867, and a man ran off with his medicine chest. “I felt as if I had received the sentence of death,” he wrote. The Chinese built a railway over the end of them to Tanzania in the 1970s.',
    top: 'Mumpu', height: 1892, countries: 'Zambia',
    know: ['Rain falling on one side goes to the Congo and the Atlantic, and on the other to the Zambezi and the Indian Ocean.'],
  },
  drakensberg: {
    text: 'The Drakensberg is the highest range in southern Africa, a great cliff round the high plateau of Lesotho.',
    stories: [
      ['The first artists', 'The San people lived here for thousands of years and painted on the rock with blood, soot and red ochre: antelopes, dances, and men with hooves. For a long time nobody knew what it meant. It was written down that when a healer goes into a trance he dies like an eland, and comes back. By about 1900 they’d been hunted out of the mountains by farmers. One of the last was found with ten horns of paint on his belt.'],
    ],
    fits: 'The Drakensberg, the dragon mountains, is the edge of South Africa’s high plateau, and Lesotho is on top. The Zulus call it uKhahlamba, the barrier of spears. In 1838 the Boers’ ox wagons were let down it on ropes, to get to the green land of Natal. J. R. R. Tolkien was born to the west of it, though he left at three. It catches the rain that feeds the Orange and the Vaal, and there’s snow most winters.',
    top: 'Thabana Ntlenyana', height: 3482, countries: 'South Africa and Lesotho',
    know: ['Their caves have thousands of paintings by the San people.', 'Tugela Falls here is one of the two highest waterfalls in the world.'],
    remember: 'The name is Afrikaans for dragons’ mountains. In Zulu they’re uKhahlamba, the barrier of spears.',
  },
  rockies: {
    text: 'The Rocky Mountains run for about 3,000 miles down western North America, from British Columbia to New Mexico.',
    stories: [
      ['The mountain men', 'From the 1820s a few hundred trappers lived in the Rockies for years to catch beavers for hats. They had one party a year, the Rendezvous. In 1823 a bear tore Hugh Glass to pieces and his friends left him for dead. He crawled 200 miles for help, and then went to look for them. The one named Jim Bridger was only 19, and he forgave him. The film The Revenant is about it.'],
      ['Over the top', 'In 1869 railways from the east and west met in Utah, and a trip of six months became one of a week. In Canada it was worse: trains had to be stopped from running away downhill, until in 1909 they dug tunnels that go round in circles inside the mountain. At Leadville, Aspen and Cripple Creek people came for silver and gold, and left ghost towns, and some of them are now ski resorts.'],
    ],
    fits: 'The Rockies are the backbone of North America, from Canada to New Mexico, and were pushed up about 70 million years ago. Colorado has 58 of them over 14,000 feet. The Ute, the Shoshone and the Blackfoot lived here, and were moved on to small bits of it. The Missouri, the Colorado, the Columbia and the Rio Grande all start here. Yellowstone, Banff and Glacier were among the first national parks. The Appalachians are the older range in the east.',
    top: 'Mount Elbert', height: 4401, countries: 'Canada and the United States',
  },
  appalachians: {
    text: 'The Appalachians are old, rounded mountains down the east of North America, from Newfoundland to Alabama.',
    stories: [
      ['The Trail of Tears', 'The Cherokee of the southern hills had farms, a newspaper and an alphabet that one man, Sequoyah, had made. In 1829 gold was found on their land. The highest court said that they could stay, and President Andrew Jackson took no notice. In the winter of 1838 soldiers marched 16,000 of them to Oklahoma, and about 4,000 died. A few hid in the Smoky Mountains, and their people are still there.'],
    ],
    fits: 'The Appalachians were once as high as the Himalayas, and run all the way from Alabama to Newfoundland. For 150 years they kept the British colonies on the coast. Daniel Boone cut a road through the Cumberland Gap in 1775. The people who settled in the valleys came mostly from Ulster and Scotland and brought their fiddle tunes. Coal made some men rich and most poor, and the tops of whole mountains have been blown off for it. The Rockies are the younger range in the west.',
    top: 'Mount Mitchell', height: 2037, countries: 'United States and Canada',
    know: ['The Appalachian Trail runs along them for about 2,200 miles.', 'Bluegrass music grew up here.'],
  },
  'sierra-nevada-north-america': {
    text: 'The Sierra Nevada runs down the eastern side of California. Yosemite, Lake Tahoe and the giant sequoias are all here.',
    stories: [
      ['The Donner Party', 'In the autumn of 1846 a group of 87 settlers, led by George Donner, took a short cut to California that a man who’d never tried it had put in a book. They got to the last pass a day too late, and the snow shut them in for four months. They ate their oxen, then hides, and then those who’d died. About half got through. Virginia Reed, who was 13, wrote to her cousin: “Never take no cutoffs, and hurry along as fast as you can.”'],
    ],
    fits: 'The Sierra Nevada is one huge block of granite tipped up along the east of California. John Muir, a Scottish shepherd there in 1869, called it the range of light. In 1903 he camped in Yosemite with President Roosevelt and talked him into saving it. Ansel Adams took its picture. Its snow waters the farms and cities of the state. The biggest tree on Earth, General Sherman, is there. The Cascades go on from it to the north. Spain has the first one of the same name.',
    top: 'Mount Whitney', height: 4421, countries: 'United States',
    know: ['Gold found in their foothills in 1848 started the California gold rush.', 'Mount Whitney is the highest point in the United States outside Alaska.'],
  },
  cascades: {
    text: 'The Cascade Range is a line of volcanoes from northern California to British Columbia.',
    stories: [
      ['Mount St Helens', 'In spring 1980 the side of Mount St Helens began to bulge. Harry Truman, 83, who had an inn there with 16 cats, wouldn’t leave. On 18 May at 8.32 in the morning the whole north face slid off and it blew sideways. “Vancouver! This is it!” said David Johnston, a scientist watching from a ridge, on his radio. Fifty-seven people died, those two among them. It was 400 metres shorter by lunchtime.'],
    ],
    fits: 'The Cascades are a row of volcanoes from California to Canada, over a place where the floor of the Pacific slides under America. Mount Rainier looks down on Seattle. The people of the Klamath saw one of them, Mazama, fall in and make Crater Lake, and still tell the story. It rains and rains on the west side, and the east is nearly desert. The Columbia cuts through the middle. The Sierra Nevada is to the south and the Coast Mountains to the north.',
    top: 'Mount Rainier', height: 4392, countries: 'United States and Canada',
    know: ['A volcano here collapsed about 7,700 years ago and left Crater Lake, the deepest lake in the United States.'],
  },
  'coast-ranges': {
    text: 'The Pacific Coast Ranges are the mountains along the Pacific edge of North America, from Alaska to Mexico. They’re really many ranges, one after another.',
    stories: [
      ['Hyperion', 'In August 2006 two men who hunted for tall trees in their spare time, Chris Atkins and Michael Taylor, found a redwood in a side valley in California 116 metres high, taller than the Statue of Liberty with its base. They called it Hyperion. The place is a secret, and you can be fined for going near. Loggers had cut 96 of every 100 of the old redwoods, and came within a few hundred metres of that one.'],
    ],
    fits: 'The Pacific Coast Ranges stand right by the sea for most of the way from Alaska to Mexico, so there are hardly any good harbours, but for San Francisco, Puget Sound and Vancouver. The San Andreas Fault runs along them, and in April 1906 it moved six metres and San Francisco burned. Big Sur, Napa’s wine and the wet forests of Washington are all in them. The Sierra Nevada and the Cascades run behind, with a long valley between.',
    top: 'Mount Logan', height: 5959, countries: 'Canada, the United States and Mexico',
  },
  'coast-mountains': {
    text: 'The Coast Mountains run along the coast of British Columbia into Alaska, cut by deep fjords.',
    stories: [
      ['The potlatch', 'Peoples such as the Haida, the Nisga’a and the Tsimshian lived so well on salmon below these mountains that a chief would give away or burn all that he had at a feast, to show how great he was. Canada banned those feasts, potlatches, from 1885 to 1951, and took the masks. In 2000 the Nisga’a won back 2,000 square kilometres of their valley, the first such deal in the province.'],
    ],
    fits: 'The Coast Mountains run along behind the sea from Vancouver to the Alaskan border, and are the largest mass of granite in the world, so they say. Glaciers cut fjords into them that ships can sail far up, as in Norway. White “spirit” bears live in the rainforest on the coast. In 1898 gold hunters toiled over the Chilkoot Pass at the top end, on their way to the Yukon. The Rockies are on the other side of British Columbia. The Cascades are to the south.',
    top: 'Mount Waddington', height: 4019, countries: 'Canada and the United States',
    know: ['The Whistler ski resort, used for the 2010 Winter Olympics, is in them.'],
  },
  'alaska-range': {
    text: 'The Alaska Range is a curving range in southern Alaska with the highest mountain in North America.',
    stories: [
      ['The first to the top', 'In 1910 four gold miners who’d never climbed anything had a bet in a bar, and carried a spruce pole 14 feet long up Denali with a bag of doughnuts. They got to the top, but it was the lower of the two. In June 1913 Hudson Stuck, a priest, led a party up the higher one. Walter Harper, whose mother was Athabaskan, stepped on it first. Through a telescope they saw the miners’ pole.'],
    ],
    fits: 'The Alaska Range is a bow of mountains 400 miles long. Denali, 6,190 metres, goes up so steeply from low ground that it’s a bigger climb from bottom to top than Everest is from its base camp. It was called Mount McKinley, after a president who never saw it, until 2015, and has been again by the American government since 2025. Grizzly bears, moose and wolves live in the park round it. The Brooks Range is the next to the north.',
    top: 'Denali', height: 6190, countries: 'United States',
    know: ['Denali is an Athabaskan name meaning the high one.'],
  },
  brooks: {
    text: 'The Brooks Range crosses the far north of Alaska, inside the Arctic Circle. No trees grow on the northern side.',
    stories: [
      ['The people of Wiseman', 'Robert Marshall, a rich New Yorker who loved wild places, came to the tiny gold town of Wiseman in 1930 and wrote a best seller about its 127 people. He gave them half the money. He gave names to the peaks, the Gates of the Arctic among them, and then went home and helped to start America’s wilderness movement. In 1977 a hot pipe carrying oil went over the same mountains, up on stilts so that the ground stays frozen.'],
    ],
    fits: 'The Brooks Range is the end of the long line of the Rockies, more or less, and goes right across the top of Alaska. North of it there’s only flat, treeless land and the Arctic Ocean. Every year over 100,000 caribou come over the passes and back, and the Nunamiut people of Anaktuvuk Pass still wait for them there. Fossils of dinosaurs that lived in the dark of winter have been found on the far side. The Alaska Range is to the south.',
    top: 'Mount Isto', height: 2736, countries: 'United States and Canada',
    know: ['The Trans-Alaska Pipeline and one lonely road go over them.'],
  },
  chugach: {
    text: 'The Chugach Mountains stand around the south coast of Alaska, behind Anchorage, and are among the snowiest places on Earth.',
    stories: [
      ['Good Friday, 1964', 'At 5.36 in the evening on 27 March 1964 the ground under the Chugach Mountains moved for four and a half minutes. A street in Anchorage dropped ten feet. At Valdez the whole dock slid into the sea with 30 people on it. Waves went as far as California, and in all about 130 people died. It was measured at 9.2, and scientists learned from it how the plates of the Earth slide under each other.'],
    ],
    fits: 'The Chugach stands along the wet south coast of Alaska and catches storms from the Gulf. Thompson Pass once had 24 metres of snow in a winter. People ski down it from helicopters. Forty glaciers come down to Prince William Sound, where in March 1989 the tanker Exxon Valdez hit a reef and spilled its oil on 1,300 miles of beach. Anchorage, where four in ten Alaskans live, is at the foot. The Alaska Range is behind.',
    top: 'Mount Marcus Baker', height: 4016, countries: 'United States',
  },
  mackenzie: {
    text: 'The Mackenzie Mountains form part of the border between Yukon and the Northwest Territories.',
    stories: [
      ['Headless Valley', 'In 1908 two brothers, Willie and Frank McLeod, were found dead by the Nahanni River without their heads. They’d been looking for gold. Several others died there in the years after, one of them also without a head. Newspapers wrote about cannibals, a tropical valley and a lost tribe. It was probably bears. The places are called Deadmen Valley, Headless Creek and the Funeral Range, and it was one of the first World Heritage sites, in 1978.'],
    ],
    fits: 'The Mackenzie Mountains are the empty north end of Canada’s great wall of mountains, with only a few tracks into them. Virginia Falls is there, 96 metres high, with a rock standing in the middle. The Dene people hunt sheep and make boats from moose skin. Very old sponges found in them may be the first animals on Earth, 890 million years old. Rivers on one side go to the Yukon, and on the other to the Mackenzie. The Rockies are to the south.',
    top: 'Keele Peak', height: 2952, countries: 'Canada',
  },
  torngat: {
    text: 'The Torngat Mountains are at the far northern tip of Labrador, with fjords, small glaciers and polar bears.',
    stories: [
      ['The weather station', 'On 22 October 1943 a German submarine, U-537, crept into a bay at the top of Labrador, and in 28 hours its crew put up an automatic weather station. They scattered American cigarette packets and wrote “Canadian Weather Service” on it, and spelled it wrong. It was the only time that armed Germans landed in North America in that war. Nobody noticed until 1977. It’s in a museum in Ottawa.'],
    ],
    fits: 'The Torngat Mountains are the highest in Canada east of the Rockies. The Inuit, whose word for spirits gave them the name, say that Torngarsoak, who controls the animals, lives there as a huge white bear. Many families were made to move south by missionaries and the government in the 1950s, and now they run the national park themselves, with bear guards. The rocks were joined to Greenland once. The Appalachians end far to the south.',
    top: 'Mount Caubvick', height: 1652, countries: 'Canada',
    know: ['Some of the rock is about 3.9 billion years old.'],
  },
  'sierra-madre-occidental': {
    text: 'The Sierra Madre Occidental runs down the west of Mexico, and is cut by the canyons known as the Copper Canyon.',
    stories: [
      ['The runners', 'The Rarámuri went up into the canyons to get away from the Spanish, and never came down. Their name means the light-footed. Men kick a wooden ball for 100 miles or more, and women chase a hoop. In 1993 Victoriano Churro, who was 55, won a race of 100 miles in Colorado, in sandals cut from an old tyre. In 2017 María Lorena Ramírez won one of 50 kilometres in a skirt. The book Born to Run is about them.'],
    ],
    fits: 'The Sierra Madre Occidental, the western mother range, is the high wall between Mexico’s desert and the Pacific. The Copper Canyon is deeper in places than the Grand Canyon, and a train goes along the edge with 86 tunnels, begun in 1897 and finished in 1961. The last free Apaches hid here, and so did Pancho Villa. Silver from Zacatecas and Durango paid for Spain’s wars. Now poppies are grown in it for heroin. The Oriental is its partner in the east.',
    top: 'Cerro Gordo', height: 3340, countries: 'Mexico',
    remember: 'Occidental is western, and oriental is eastern.',
  },
  'sierra-madre-oriental': {
    text: 'The Sierra Madre Oriental runs down the east of Mexico, from the Texas border south past Monterrey.',
    stories: [
      ['The secret of the monarchs', 'Every autumn millions of orange butterflies left Canada, and nobody knew where they went. Fred Urquhart, a professor in Toronto, had volunteers stick tiny labels on their wings for nearly 40 years. On 2 January 1975 Cathy Aguado and her husband, Ken Brugger, climbed a mountain in Mexico and found every tree bent down with them. He was colour blind, and saw it all in grey. The local people had always known.'],
    ],
    fits: 'The Sierra Madre Oriental runs down the side of Mexico next to the Gulf. The rain falls on that side, on cloud forest, and the other is dry, with cactus. American soldiers fought their way over it to Monterrey in 1846, and on to the capital. An English eccentric, Edward James, built a jungle garden of concrete stairs that go nowhere at Xilitla. The butterflies end up further on, in the mountains near Mexico City. The Occidental is on the other side of the country.',
    top: 'Cerro El Potosí', height: 3721, countries: 'Mexico',
    remember: 'Oriental is eastern, and occidental is western.',
  },
  'sierra-madre-del-sur': {
    text: 'The Sierra Madre del Sur runs along the Pacific coast of southern Mexico, behind Acapulco.',
    stories: [
      ['The teacher in the hills', 'Lucio Cabañas, a village teacher, went up into these mountains in 1967 after police shot parents at a protest at his school. He robbed banks, and even kidnapped a senator. The army sent thousands of men after him, and hundreds of farmers disappeared, some thrown from planes. He was killed in December 1974. In September 2014, from a teachers’ college near by, 43 students were taken away by police and have never been found.'],
    ],
    fits: 'The Sierra Madre del Sur comes down close to the Pacific in the south of Mexico, through Guerrero and Oaxaca, two of the poorest and most colourful states. Zapotec and Mixtec people built Monte Albán on a flattened hilltop at its edge. There are 16 languages in Oaxaca alone. Mezcal is made here, coffee’s grown in the cloud, and earthquakes are common. The Spaniards brought silk from Manila over it from Acapulco by mule.',
    top: 'Cerro Nube', height: 3720, countries: 'Mexico',
    know: ['They have an unusual number of plants and birds found nowhere else.'],
    remember: 'Sur is south.',
  },
  'sierra-madre-de-chiapas': {
    text: 'The Sierra Madre de Chiapas runs from southern Mexico into Guatemala, with a line of volcanoes along them.',
    stories: [
      ['The Zapatistas', 'On New Year’s Day 1994, as a trade deal with the United States began, 3,000 Maya farmers in black ski masks took several towns in Chiapas. Many had only wooden guns. Their spokesman, Subcomandante Marcos, smoked a pipe through his mask and wrote jokes and stories that went round the world by email. The fighting lasted 12 days. They still run their own villages, with their own schools.'],
    ],
    fits: 'The Sierra Madre de Chiapas goes from southern Mexico through Guatemala, as the end of the long chain of Mexico’s mountains. On the sea side it’s a row of volcanoes. El Chichón killed 2,000 people in 1982, and Santa María in 1902 made one of the biggest bangs of the century. Coffee is grown on the slopes by Maya people, and quetzals live in the cloud forest. Migrants from the south walk over it, or go round the end of it by train.',
    top: 'Volcán Tajumulco', height: 4220, countries: 'Mexico, Guatemala, El Salvador and Honduras',
    know: ['Tajumulco, in Guatemala, is the highest mountain in Central America.'],
  },
  andes: {
    text: 'The Andes are the longest mountain range on land. They run down the whole west side of South America.',
    stories: [
      ['Alive', 'On 13 October 1972 a plane with a Uruguayan rugby team on board hit a mountain in the Andes. They were given up for dead on the eighth day, and heard it on a radio. They lived in the broken plane at 3,600 metres and had to eat their dead friends. After two months Nando Parrado and Roberto Canessa walked out over the mountains for ten days in rugby boots, and met a man on a horse. Sixteen came home.'],
      ['Freeze-dried and roped together', 'The Incas ran an empire along the Andes with no wheels, 25,000 miles of paths, and runners who could take a fish from the sea to the emperor in two days. They left potatoes out at night to freeze and trod the water out of them, and they’d keep for ten years. They took children up to the highest tops as gifts to the gods. Three of them, 500 years old, were found in 1999 as if asleep.'],
    ],
    fits: 'The Andes go 4,300 miles through seven countries, from the Caribbean to the bottom of the world, because the floor of the Pacific is going under them. Simón Bolívar and José de San Martín both led armies over them to beat the Spanish. Only the Himalayas and their neighbours are higher. The Amazon begins in them, and so does most of the copper and lithium that the world needs. Condors, llamas and quinoa are all from there. The dry Atacama is on one side and rainforest is on the other.',
    top: 'Aconcagua', height: 6961, countries: 'Venezuela, Colombia, Ecuador, Peru, Bolivia, Chile and Argentina',
    know: ['Aconcagua is the highest mountain outside Asia.', 'The top of Chimborazo, in Ecuador, is the point furthest from the centre of the Earth.'],
  },
  'guiana-highlands': {
    text: 'The Guiana Highlands are an ancient land of rainforest and flat-topped mountains called tepuis, north of the Amazon.',
    stories: [
      ['Jimmie Angel', 'In 1933 Jimmie Angel, an American pilot who said that an old man had once shown him a river of gold on a mountain, saw instead the highest waterfall in the world. In October 1937 he landed on top with his wife and two friends, and the plane sank in a bog. It took them 11 days to walk out. The Pemón people had always known the falls, and call them Kerepakupai Merú. His ashes were scattered over them.'],
    ],
    fits: 'The Guiana Highlands are the old flat stumps of a plain that covered much of South America two billion years ago. What’s left is about 100 table mountains, the tepuis, in Venezuela, Guyana and Brazil. Each is an island in the sky, with frogs and plants of its own. Walter Raleigh looked for El Dorado round them. The film Up took its cliffs from here. Diamonds and gold get washed out of them. The Orinoco goes round the outside, and the Amazon’s to the south.',
    top: 'Pico da Neblina', height: 2995, countries: 'Venezuela, Guyana, Suriname, French Guiana and Brazil',
    know: ['Mount Roraima here helped inspire Arthur Conan Doyle’s The Lost World.'],
  },
  'tumuc-humac': {
    text: 'The Tumuc-Humac Mountains are remote, forested hills on the northern edge of the Amazon basin, along Brazil’s border.',
    stories: [
      ['The boy who walked to El Dorado', 'In 1949 Raymond Maufrais, a Frenchman of 23, set out alone across the Tumuc-Humac with his dog and no money, for adventure. The last line in his notebook, in January 1950, says that he’s going to swim down the river for help. He’d eaten the dog and wept. A Native hunter found the notebook. His father came to look for him, and went back 18 times over 12 years, and never believed that he was dead.'],
    ],
    fits: 'The Tumuc-Humac Mountains are low, wet hills where Brazil, Suriname and French Guiana meet, and they keep the rivers of the Guianas apart from the Amazon’s. The Wayana people, who live there, tell of a great snake, Tulupere, whose skin gave them all their patterns. The biggest national parks in the rainforest are on both sides. There are no roads at all, though gold diggers fly in. The Guiana Highlands are to the west, and higher.',
    top: 'No agreed name', height: 956, countries: 'Brazil, French Guiana and Suriname',
  },
  'serra-do-mar': {
    text: 'The Serra do Mar is a steep wall of forested mountains along Brazil’s south-east coast, behind Rio and Santos.',
    stories: [
      ['The coffee road', 'In 1867 British engineers finished a railway up the wall of the Serra do Mar, from the port of Santos to São Paulo. It was so steep that trains had to be pulled up on cables, over 700 metres. Before that mules had taken a week. Coffee came down and Italians and Japanese went up, and São Paulo grew from a small town into the biggest city in South America. The station at the top looks like one in an English village.'],
    ],
    fits: 'The Serra do Mar stands right behind the beaches of Brazil’s south-east, and that’s why Rio is so beautiful and so hard to build in. The first Portuguese clung to the coast “like crabs”, as one of them put it. Over 1,000 kinds of birds and golden lion tamarins, small orange monkeys, live in its rainforest. Nine tenths of that forest has gone, more than in the Amazon. After heavy rain whole hillsides of houses slip. The Mantiqueira is the next range inland.',
    top: 'Pico Maior de Friburgo', height: 2366, countries: 'Brazil',
    know: ['It holds much of what’s left of the Atlantic Forest.'],
    remember: 'The name means sea range.',
  },
  'serra-geral': {
    text: 'The Serra Geral is a land of cliffs and high plateaus of ancient lava in the far south of Brazil.',
    stories: [
      ['The day the sea went away', 'When Africa and South America split, about 134 million years ago, lava poured out over an area bigger than France and Germany together, up to a mile thick. The other half of it is in Namibia. Later the edge of it broke into cliffs, at places such as Itaimbezinho, 700 metres straight down. In 1916 thousands of poor people in these hills followed an old monk in a war against a railway company, and were bombed from the air.'],
    ],
    fits: 'The Serra Geral is the cool top of Brazil’s far south. Germans came to the valleys in 1824, and Italians in 1875, who found the good land taken and went up to the high part. So there are half-timbered houses at Gramado and Brazil’s best wine at Bento Gonçalves. There are forests of the parana pine, a tree like an umbrella blown inside out, with nuts that people roast in June. The Iguaçu Falls go over the same lava. The Serra do Mar is to the north.',
    top: 'Morro da Igreja', height: 1822, countries: 'Brazil',
    know: ['It’s one of the few parts of Brazil where it snows.'],
  },
  mantiqueira: {
    text: 'The Serra da Mantiqueira is a range between São Paulo, Rio de Janeiro and Minas Gerais, some of the highest in Brazil.',
    stories: [
      ['The lady in the river', 'In October 1717 three fishermen on the Paraíba, below these mountains, had caught nothing. They pulled up a small clay figure of Mary without a head, then the head, and then more fish than the boat could hold. She was dark, and was found when Brazil still had slaves. She’s Our Lady of Aparecida, the patron saint of Brazil, and her church is the second biggest in the world. Twelve million people a year come.'],
    ],
    fits: 'The Mantiqueira is between the three states where most Brazilians live. In the 1690s explorers from São Paulo found gold on the other side of it, in Minas Gerais, and started a rush. People go up now for the cold, to Campos do Jordão, which has Swiss chalets and a music festival. In 1932 São Paulo rose against the government, and men fought in a tunnel under the hills. The Serra do Mar runs beside it, nearer to the sea.',
    top: 'Pedra da Mina', height: 2798, countries: 'Brazil',
    know: ['Its name is said to come from a Tupi word for the mountain that weeps, for all its springs.'],
  },
  espinhaco: {
    text: 'The Serra do Espinhaço is a long ridge through Minas Gerais and Bahia, with gold, diamonds and iron in its rocks.',
    stories: [
      ['The little cripple', 'Antônio Francisco Lisboa, the son of a Portuguese builder and a slave, was the greatest artist of old Brazil. An illness ate away his fingers and feet, and he was called Aleijadinho, the little cripple. He had his chisel tied to his wrists, and was carried to work before dawn so that nobody would see him. Between 1800 and 1805 he carved 12 prophets of soapstone at Congonhas. They stand on the steps as if they were arguing.'],
    ],
    fits: 'The Serra do Espinhaço, the spine, goes 600 miles or more from north to south through Brazil. In the 1700s it gave the world most of its gold and then its diamonds, and Portugal built palaces with them. In 1789 a dentist, called Tiradentes, tooth-puller, plotted against the Portuguese at Ouro Preto, and was hanged and cut up. It’s got more kinds of flower than anywhere else in the country. The iron mines still work, and a dam of waste from one killed 270 people in 2019.',
    top: 'Pico do Sol', height: 2081, countries: 'Brazil',
    know: ['The gold towns of Ouro Preto and Diamantina grew up along it.'],
    remember: 'The name means backbone range.',
  },
  'great-dividing': {
    text: 'The Great Dividing Range is Australia’s longest range, down the whole east side of the country. It divides rivers that flow east from those that flow inland.',
    stories: [
      ['Over the Blue Mountains', 'For 25 years settlers in Sydney couldn’t get past the cliffs to the west. Some of the convicts thought that China was on the other side. In May 1813 Gregory Blaxland, William Lawson and William Wentworth tried the ridges and not the valleys, and after 21 days saw grass “enough to feed the stock of the colony for 30 years”. The Gundungurra and Darug people had always gone over, and could have told them.'],
    ],
    fits: 'The Great Dividing Range goes 2,200 miles down the east of Australia, from the tip of Queensland to Victoria. Nearly all the people live between it and the sea. The Murray and the Darling start on the dry side. Its highest top was named in 1840 by a Pole, Paweł Strzelecki, after Kościuszko, a hero who’d fought for America and for Poland. Gold was found on it in 1851. In 1994 a park ranger found a tree there, the Wollemi pine, that had been known only as a fossil.',
    top: 'Mount Kosciuszko', height: 2228, countries: 'Australia',
  },
  'southern-alps': {
    text: 'The Southern Alps run nearly the whole length of New Zealand’s South Island.',
    stories: [
      ['Christmas Day on Aoraki', 'In 1882 a vicar called William Spotswood Green came from Ireland to climb Aoraki, or Mount Cook, and was beaten by the weather 60 metres from the top. When three young New Zealanders heard that an English climber and his Swiss guide were coming to do it, they went up on Christmas Day 1894, Tom Fyfe, Jack Clarke and George Graham. In 1991 the top ten metres or so fell off one night, with a noise like jets.'],
    ],
    fits: 'The Southern Alps are being pushed up by two plates that grind past each other under New Zealand’s South Island, and they grow as fast as your fingernails, and wear away as fast again. The west side has rainforest with glaciers coming down into it, and the east is dry, with sheep. The Māori crossed for greenstone, which they made into axes. The kea, a cheeky green parrot, takes cars to bits. In Māori stories they’re a canoe turned to stone, with Aoraki and his brothers sitting on it.',
    top: 'Aoraki / Mount Cook', height: 3724, countries: 'New Zealand',
    know: ['Edmund Hillary trained on them before Everest.', 'They were the Misty Mountains in the Lord of the Rings films.'],
  },
  'new-guinea-highlands': {
    text: 'The New Guinea Highlands are a chain of mountains across New Guinea, with a few small glaciers close to the equator that are melting fast.',
    stories: [
      ['First farmers', 'At Kuk, in a swamp in the highlands of New Guinea, people were digging ditches to grow taro and bananas 7,000 years ago or more, when Britain had only hunters. They’d worked it out by themselves, one of the few places in the world to do so. In the 1950s doctors found that the Fore people were dying of a laughing sickness, kuru. It came from eating the brains of the dead at funerals, out of love. It helped us to understand mad cow disease.'],
    ],
    fits: 'The New Guinea Highlands go the whole length of the second biggest island in the world, through Indonesia’s part and Papua New Guinea. They have nearly 1,000 languages, birds of paradise, and tribes who still come together to dance in feathers and paint at Goroka and Mount Hagen. Puncak Jaya is the highest mountain between the Himalayas and the Andes. The Dutch explorer who said in 1623 that he’d seen snow on it was laughed at. Next to it is one of the biggest gold mines in the world.',
    top: 'Puncak Jaya', height: 4884, countries: 'Indonesia and Papua New Guinea',
    know: ['Outsiders only learned in the 1930s that around a million people lived in their high valleys.'],
  },
  flinders: {
    text: 'The Flinders Ranges are the largest range in South Australia, starting about 125 miles north of Adelaide.',
    stories: [
      ['The oldest animals', 'In 1946 Reg Sprigg, a geologist, was eating his lunch at Ediacara in the Flinders Ranges when he turned over a stone and saw what looked like a jellyfish. Nobody would print his paper. In 1957 an English schoolboy, Roger Mason, found one like it, and people had to believe it. They’re about 550 million years old, soft things like quilts and ferns, and the first big animals that we know of.'],
    ],
    fits: 'The Flinders Ranges run up into the dry middle of South Australia, purple and red, and were as high as the Himalayas long ago. The Adnyamathanha people say that two giant snakes lie round Wilpena Pound with their heads at the gap. Farmers in the 1870s believed that “rain follows the plough” and grew wheat until it stopped raining, and their stone houses are still there. Matthew Flinders, the first man to sail right round Australia, saw them in 1802. Lake Torrens and Lake Frome are on each side.',
    top: 'St Mary Peak', height: 1171, countries: 'Australia',
    know: ['Wilpena Pound is a natural bowl of mountains that looks like a crater.'],
  },
  macdonnell: {
    text: 'The MacDonnell Ranges are red ridges running east and west of Alice Springs, in the centre of Australia, cut by gorges with pools in them.',
    stories: [
      ['Albert Namatjira', 'Albert Namatjira was an Arrernte camel man who watched a white artist paint the MacDonnell Ranges in 1936 and asked to be shown how. His ghost gums and purple hills sold out in a few minutes in Melbourne. In 1957 he became one of the first Aboriginal people in the Northern Territory allowed to be a citizen, to vote and to buy a drink. He shared a bottle with a friend, as his own law said that he must, and was sent to prison. He died the next year.'],
    ],
    fits: 'The MacDonnell Ranges are in the very middle of Australia, 400 miles of red ridges, worn down from mountains as high as the Himalayas. In 1872 the telegraph line went through a gap in them, and Alice Springs began as one of its stations. The Finke, which they say is the oldest river in the world, cuts across them, and palm trees left from wetter days grow in one valley. Uluru is 200 miles to the south-west. John McDouall Stuart named them in 1860.',
    top: 'Mount Zeil', height: 1531, countries: 'Australia',
    know: ['In Aboriginal belief, giant caterpillars shaped the hills round Alice Springs.'],
  },
  hamersley: {
    text: 'The Hamersley Range is the iron country of Western Australia, in the Pilbara. Its red rock is rich enough to supply much of the world.',
    stories: [
      ['Blue sky mining', 'In November 1952 Lang Hancock, a farmer, was flying home in a storm with his wife, low down a gorge in the Hamersley Range, and saw that the walls were solid iron. The government had thought that there was so little in Australia that you weren’t allowed to sell it abroad. He kept quiet for nine years. His daughter, Gina Rinehart, is the richest person in the country. At Wittenoom, near by, they dug blue asbestos, and over 2,000 people died of it.'],
    ],
    fits: 'The Hamersley Range is in the Pilbara, in the north-west of Australia. The rock was laid down as rust on the sea floor when the first living things began to make oxygen, 2.5 billion years ago. Trains two miles long take it to the ships with nobody in them, and most goes to China. Aboriginal people have lived there for 40,000 years or more. In May 2020 the mining firm Rio Tinto blew up a shelter of theirs, at Juukan Gorge, 46,000 years old, and its boss had to go.',
    top: 'Mount Meharry', height: 1249, countries: 'Australia',
    know: ['The gorges of Karijini National Park are here.'],
  },
  darling: {
    text: 'The Darling Range is a long, low ridge just inland of Perth, more an edge than a range.',
    stories: [
      ['Water for the gold fields', 'In 1896 there was gold at Kalgoorlie, in the desert, and men were dying of thirst. C. Y. O’Connor, an Irish engineer, said that he could pump water there from the Darling Range, 330 miles away and uphill. The papers called him a fool and a thief. In March 1902 he rode his horse into the sea and shot himself. Ten months later the taps were turned on, and it worked perfectly. It still does.'],
    ],
    fits: 'The Darling Range is the edge of Western Australia’s huge old plateau, and Perth lies below it on the coast. The Swan comes out through it. The convicts of the 1850s cut its jarrah, a hard red wood that went to pave London’s streets. Now bauxite is dug from under the trees to make aluminium. Black cockatoos nest in it, and there are more wild flowers in this corner of the country than in most of Europe. It was named after a governor.',
    top: 'Mount Cooke', height: 582, countries: 'Australia',
    know: ['Its jarrah forest grows almost nowhere else.'],
  },
  gregory: {
    text: 'The Gregory Range is a line of low, dry hills in northern Queensland.',
    stories: [
      ['The man who went to look for a lost man', 'Augustus Gregory was the best bushman that Australia ever had, and never lost a man. In 1855 and 1856 he crossed the north from the Victoria river to the coast of Queensland, over 5,000 miles, with 18 men and 50 horses. In 1858 he went to look for Ludwig Leichhardt, who’d vanished with his whole party ten years before. He found a tree with an L cut in it, and nothing else. No one has ever found any more.'],
    ],
    fits: 'The Gregory Range is a line of dry, rocky hills in the north of Queensland, on the way from Cairns to the Gulf. Gold was found near by, at Croydon and Georgetown, in the 1870s and 80s, and there’s a railway at Croydon that joins on to nothing and still runs once a week. Behind it are the lava tubes of Undara, long tunnels that you can walk through. Rivers go from it to the Gulf of Carpentaria. The Great Dividing Range is to the east.',
    top: 'No agreed name', height: 1043, countries: 'Australia',
  },
  selwyn: {
    text: 'The Selwyn Range is a group of rocky hills in north-west Queensland, south-east of Mount Isa.',
    stories: [
      ['Battle Mountain', 'In 1884 the Kalkadoon people of the Selwyn Range had kept settlers and police out of their hills for about ten years. In September some 200 or so mounted police and squatters came for them at Battle Mountain. The Kalkadoon threw boulders, and then came down the slope in lines, straight at the guns. Hundreds were killed. “No one mourned for them,” said a book of the time. There’s a stone there now that calls them great fighters.'],
    ],
    fits: 'The Selwyn Range is stony, red country in the north-west of Queensland. In 1861 Burke and Wills went past it on their way across Australia. In 1923 John Campbell Miles stopped to rest his horse, Hard Times, picked up a heavy black rock, and found Mount Isa, one of the richest mines of copper, lead and silver in the world. Uranium was dug at Mary Kathleen, a town that’s been taken away. Fossils of huge sea reptiles are found to the east of it.',
    top: 'No agreed name', countries: 'Australia',
  },
  stanovoy: {
    text: 'The Stanovoy Range crosses south-eastern Siberia, and divides rivers flowing to the Arctic from those flowing to the Pacific.',
    stories: [
      ['The other railway', 'The Trans-Siberian ran so close to China that in the 1970s the Soviet leaders wanted a second one further off. The Baikal-Amur line was to go about 2,000 miles over the Stanovoy and other ranges, across frozen ground. Half a million young people signed up, sang songs about it and lived in huts at –50°C. Bridges sank as the ice under them melted. It was finished in 1991, just in time for the country to fall apart.'],
    ],
    fits: 'The Stanovoy Range is in the far east of Russia, with rivers on one side going north to the Lena and the Arctic, and on the other south to the Amur and the Pacific. The Evenki people cross it with reindeer that they ride, and gave us the word shaman. Russia and China agreed in 1689, in a treaty written in Latin by Jesuits, that it should be their border, and it was until 1858. There’s coal and gold in it. The Sikhote-Alin is to the south-east.',
    top: 'Skalisty Golets', height: 2412, countries: 'Russia',
  },
};
