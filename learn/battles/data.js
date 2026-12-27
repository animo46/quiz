// The Famous Battles learning page: what to say about each battle in the quiz (quizzes/battles/games.js), by its code.
//
//   when, where, who, won   the key facts. `who` is one side against the other
//   text      what it was, in our own words
//   stories   how it came about and what happened, each [title, story]
//   fits      what came of it, and where it comes in the wider story
//   know      a fact or two worth knowing (optional)
//
// Facts are from each battle's Wikipedia article, linked at the foot of its page. After a change: npm run check-learn

export const BATTLES = {
  marathon: {
    when: 'September 490 BC', where: 'On the coast 26 miles from Athens', who: 'Athens and Plataea against Persia', won: 'The Athenians',
    text: 'The army of Athens, a Greek city run by its own citizens, beat a much bigger one from the Persian Empire, the greatest power in the world, near the beach at Marathon.',
    stories: [
      ['Why the Persians came', 'The Persian king, Darius I, ruled from Egypt to India. Greek cities on the coast of what is now Turkey had rebelled against him, and Athens had sent ships to help. Darius beat the rebels, and then sent a fleet to punish Athens. With it was Hippias, once the ruler of Athens, who hoped to rule it again.'],
      ['The Athenians wait for help', 'About 10,000 Athenians, and 1,000 men from the little town of Plataea, looked down on the Persian camp for days. They had sent a runner, Pheidippides, to ask Sparta for help. The Spartans said that they couldn’t leave until the full moon.'],
      ['The Greeks attack', 'The general Miltiades persuaded the others to attack. The Greeks ran at the Persians in their heavy armour. In the middle, where their line was thin, they were pushed back. But at both ends they were stronger. They won there and closed in on the Persians from both sides. The Persians ran for their ships. The Greeks counted 6,400 Persian dead and 192 of their own.'],
    ],
    fits: 'It showed that Persia could be beaten, and gave Athens the confidence for its great age, with its plays, its temples and its democracy. But the Persians came back ten years later with a far bigger army, led by Darius’s son Xerxes. A small Greek force led by the Spartans tried to stop them at a mountain pass called Thermopylae.',
    know: ['The marathon race is named after a messenger who is said to have run about 26 miles to Athens with the news, and dropped dead.'],
  },
  thermopylae: {
    when: '480 BC', where: 'A narrow pass by the sea in central Greece', who: 'Greek cities led by Sparta against Persia', won: 'The Persians',
    text: 'A few thousand Greeks, led by King Leonidas of Sparta, held a narrow pass for three days against the huge army of Xerxes, King of Persia. They lost, and became a legend.',
    stories: [
      ['The Persians invade Greece again', 'Ten years after his father Darius was beaten at Marathon, Xerxes set out to conquer all of Greece. His army was so big that people said it drank rivers dry. The Greek cities, which usually fought each other, joined together. They chose to stop him at Thermopylae, where the mountains almost touched the sea and a large army would have no room to use its numbers.'],
      ['The Greeks hold the pass', 'Leonidas had about 7,000 men, among them 300 Spartans. For two days the Persians couldn’t get past their long spears and big shields, not even Xerxes’s best troops, the Immortals. Then a local man, Ephialtes, showed them a path over the mountain.'],
      ['The last stand of the Spartans', 'When Leonidas heard that the Persians were coming round behind him, he sent most of the army away. He stayed with the Spartans, 700 men from Thespiae and some others. They fought until their spears broke, then with swords, hands and teeth. Xerxes had Leonidas’s head put on a pole.'],
    ],
    fits: 'The Persians marched on and burned Athens, which was empty. But that autumn the Greek fleet beat them in the narrow water at Salamis, and the next year the army did at Plataea. Persia never invaded Greece again. About 150 years later Alexander the Great, a king from northern Greece, conquered the Persian Empire.',
  },
  cannae: {
    when: '2 August 216 BC', where: 'Apulia, in south-east Italy', who: 'Carthage against Rome', won: 'Carthage',
    text: 'Hannibal, the general of Carthage, a trading city in what is now Tunisia, surrounded and destroyed the biggest army that Rome had ever raised.',
    stories: [
      ['Hannibal crosses the Alps', 'Rome and Carthage were fighting for the western Mediterranean. Hannibal, whose father had lost the first war to Rome, had marched from Spain and crossed the Alps with elephants to attack Italy itself. He had already beaten two Roman armies. In 216 BC the Romans sent about 80,000 men to finish him off. He had about 50,000.'],
      ['How Hannibal surrounded the Romans', 'Hannibal put his weaker troops in the middle, in a curve pointing at the enemy. As the Romans pushed forward the curve bent slowly backwards, until the Romans were inside it, as if in a sack. His best men, on the sides, turned inwards. Then his cavalry, having chased the Roman horsemen away, attacked the Romans from behind.'],
      ['How many Romans died', 'The Romans were packed so tightly that many couldn’t lift their swords. Perhaps 50,000 or more died in an afternoon, among them 80 senators.'],
    ],
    fits: 'It was one of the worst days in Rome’s history, and some of its allies went over to Hannibal. But Rome refused to discuss peace, and he wasn’t strong enough to take the city. He stayed in Italy for another 13 years. In the end a Roman who had survived Cannae, Scipio, beat him at Zama in Africa. Generals have been trying to copy Cannae ever since.',
  },
  pharsalus: {
    when: '9 August 48 BC', where: 'Central Greece', who: 'Julius Caesar against Pompey', won: 'Caesar',
    text: 'Julius Caesar beat his old ally Pompey in the battle that decided who would control Rome.',
    stories: [
      ['Caesar and Pompey become enemies', 'Rome was a republic, ruled by a Senate and officials chosen each year. Caesar and Pompey, its two greatest generals, had run it together, and Pompey had married Caesar’s daughter Julia. She died, and Caesar became famous by conquering Gaul, now France. The Senate, led by Pompey’s side, told him to give up his army. Instead, in January 49 BC, he led it across the little River Rubicon into Italy, which was against the law.'],
      ['How Caesar won with fewer men', 'Pompey left for Greece to raise an army, and Caesar followed. He was short of food and had about 22,000 men to Pompey’s 45,000 or so. Pompey counted on his cavalry to sweep round the side. Caesar had hidden a line of foot soldiers behind his own horsemen. They ran out and stabbed at the riders’ faces, and the cavalry fled. Then the whole of Pompey’s army broke.'],
    ],
    fits: 'Pompey fled to Egypt, and was murdered as he stepped ashore. When Caesar was given his head, he wept. He stayed in Egypt, met Cleopatra, and went home as master of Rome. Senators who wanted the republic back stabbed him to death four years later. That led to more civil wars. They ended in 31 BC, when his heir Octavian won a battle at sea near Actium, in Greece.',
    know: ['“Crossing the Rubicon” still means taking a step that you can’t go back on.'],
  },
  actium: {
    when: '2 September 31 BC', where: 'At sea off western Greece', who: 'Octavian against Mark Antony and Cleopatra', won: 'Octavian',
    text: 'Octavian, the heir of Julius Caesar, beat Mark Antony and Cleopatra, Queen of Egypt, in a battle at sea. It made him the ruler of the whole Roman world.',
    stories: [
      ['Octavian and Mark Antony divide the Roman world', 'After Caesar was murdered in 44 BC, his great-nephew Octavian and his general Mark Antony hunted down the killers. Then they divided the lands between them. Octavian had the west and Antony the east. Antony was married to Octavian’s sister, but lived with Cleopatra, who had also been Caesar’s lover, and had children with her. Octavian read out what he said was Antony’s will, and told Rome that he meant to hand it to a foreign queen.'],
      ['Cleopatra’s ships leave the battle', 'Antony’s army and fleet were trapped in a bay in western Greece by Agrippa, Octavian’s admiral. Men were dying of disease and changing sides. On 2 September 31 BC his big, heavy ships came out. In the middle of the battle Cleopatra’s 60 ships hoisted their sails, went through a gap, and headed for Egypt. Antony jumped into a faster ship and followed her. The men they had left behind were defeated.'],
    ],
    fits: 'Octavian followed them to Egypt the next year. Antony stabbed himself, and Cleopatra killed herself too, with a snake in the famous story. Egypt became part of Rome. Octavian took the name Augustus, and was the first emperor. The republic that had lasted for nearly 500 years was over.',
  },
  teutoburg: {
    when: 'September AD 9', where: 'Probably Kalkriese, in north-west Germany', who: 'Germanic tribes against Rome', won: 'The Germanic tribes',
    text: 'Arminius, a German chief who had served in the Roman army, led three of its legions into a trap in the forest, and destroyed them.',
    stories: [
      ['The Roman governor trusts Arminius', 'Rome, under its first emperor, Augustus, was turning the land between the Rhine and the Elbe into a province. Its governor, Varus, trusted Arminius, who was a Roman citizen and ate at his table. In secret Arminius was joining the tribes together. His own father-in-law warned Varus, who didn’t believe it.'],
      ['The trap in the forest', 'That September Arminius told Varus a lie about a rebellion, so that he would leave the safe road. About 15,000 soldiers, with women, children and carts, were strung out for miles along a narrow path in wind and rain. The Germans attacked from the trees for three days. At the last place, probably Kalkriese, they had built a wall beside the track. Varus killed himself, and hardly anyone got away.'],
    ],
    fits: 'Augustus is said to have banged his head on a door and cried: “Quintilius Varus, give me back my legions!” The army never again used the numbers of the three lost legions, the 17th, 18th and 19th. Roman armies came back for revenge, but Rome gave up the idea of ruling Germany. The Rhine was the edge of the empire for 400 years, and it’s still roughly where languages that came from Latin meet German.',
  },
  tours: {
    when: 'October 732', where: 'Between Tours and Poitiers, in France', who: 'The Franks against the Umayyad Caliphate', won: 'The Franks',
    text: 'Charles Martel, who ran the kingdom of the Franks in what is now France, stopped a Muslim army that had come north from Spain. The battle is also called Poitiers.',
    stories: [
      ['Muslim armies reach France', 'Within a hundred years of the death of the Prophet Muhammad in 632, Muslim rulers had built an empire from India to the Atlantic. In 711 they crossed into Spain and took nearly all of it. Then they began to raid over the Pyrenees. In 732 the governor of Spain, Abd al-Rahman, beat the Duke of Aquitaine, who had to ask his old enemy Charles for help.'],
      ['The Franks stand firm', 'The two armies watched each other for about a week. Charles’s men stood on foot, close together, on wooded high ground. The Muslim cavalry charged again and again, and couldn’t break them. A writer of the time said that they stood like a wall of ice. A rumour spread that the Franks were stealing the treasure from the Muslim camp. In the confusion Abd al-Rahman was killed. In the morning the camp was empty.'],
    ],
    fits: 'Historians once said that it saved Christian Europe. Now many think that it was a big raid, not an invasion, though it did mark the furthest north that Muslim armies came. It certainly made Charles’s name: Martel means the Hammer. His son became king, and his grandson was Charlemagne, who ruled most of western Europe.',
  },
  'stamford-bridge': {
    when: '25 September 1066', where: 'East of York', who: 'England against Norway', won: 'The English',
    text: 'Harold Godwinson, King of England, beat a Viking army led by the King of Norway, in Yorkshire. It was the first of the two great battles he fought in three weeks.',
    stories: [
      ['Three men want the English crown', 'King Edward the Confessor died in January 1066 without children. Harold, the most powerful lord in England, was crowned the next day. William, Duke of Normandy, said that it had been promised to him. So did Harald Hardrada, King of Norway, a giant of a man who had fought all over the world. He was helped by Harold’s own brother Tostig, who had lost his earldom.'],
      ['Harold surprises the Norwegians', 'The Norwegians landed in September and beat a local army near York. Harold marched about 185 miles from London in four days or so, and caught them by surprise, resting in the sun without their armour. In one story he rode up and offered Tostig his land back. Tostig asked what Harald Hardrada would get. “Seven feet of ground, or as much more as he is taller than other men.”'],
      ['The Viking who held the bridge', 'One huge Viking is said to have held the bridge alone, until somebody floated underneath and stabbed him from below. Harald was killed by an arrow in the throat, and Tostig died too. The Norwegians had come in about 300 ships. They needed 24 to go home.'],
    ],
    fits: 'It’s often called the end of the Viking age. But three days later William of Normandy landed in Sussex, on the south coast, while Harold’s tired army was still in the north. Harold hurried back to fight him, and was killed at the Battle of Hastings on 14 October.',
  },
  hastings: {
    when: '14 October 1066', where: 'Battle, in East Sussex', who: 'Normandy against England', won: 'The Normans',
    text: 'William, Duke of Normandy, beat Harold, the English king, and took his throne. It was the last time that anyone conquered England.',
    stories: [
      ['Why William claimed the crown', 'William, a cousin of the dead king, Edward the Confessor, said that Edward had promised him the crown, and that Harold had sworn on holy relics to help him. The Pope blessed his invasion. He landed in Sussex on 28 September 1066, while Harold was in Yorkshire, having just beaten the King of Norway.'],
      ['The English shield wall', 'Harold hurried south. On 14 October his men stood on a ridge, shoulder to shoulder behind their shields. William had archers, foot soldiers and men on horses. All morning they failed to break the line. At one point word went round that William was dead, and he had to push back his helmet to show his face.'],
      ['How Harold was killed', 'Some of William’s men ran away, or pretended to. English soldiers ran down the hill after them and were cut off. The wall got thinner. Late in the day Harold was killed, by an arrow in the eye in the usual story, or by swords.'],
    ],
    fits: 'William was crowned on Christmas Day. In 20 years nearly all the English lords had lost their land to Normans, who built castles and spoke French. That is why English has two words for so many things: the cow in the field is English, and the beef on the table is French. The story is told in the Bayeux Tapestry, 70 metres long.',
  },
  bannockburn: {
    when: '23 and 24 June 1314', where: 'Near Stirling', who: 'Scotland against England', won: 'The Scots',
    text: 'Robert the Bruce, King of Scots, beat a much bigger English army led by King Edward II, near Stirling. It kept Scotland an independent country.',
    stories: [
      ['Robert the Bruce fights for Scotland', 'Edward I of England had conquered Scotland and executed its champion, William Wallace. Bruce, a Scottish lord, had himself crowned in 1306, lost almost everything, and hid in the hills. In the legend, a spider that kept trying to fix its web gave him heart. Year by year he won back the castles. By 1314 Stirling was one of the last, and Edward II, a weaker man than his father, came to save it.'],
      ['Bruce kills a knight with his axe', 'On the first day Bruce was out in front of his men on a small horse. An English knight, Henry de Bohun, charged at him with a lance. Bruce moved aside and split his skull with an axe. When his men scolded him for the risk, he only said that he was sorry he had broken his good axe.'],
      ['The English are trapped on wet ground', 'The next morning blocks of Scottish spearmen marched forward. The English were squeezed between streams with no room to use their numbers or their archers. When the Scots’ servants came over the hill, the English took them for a new army and ran. Edward only just got away.'],
    ],
    fits: 'Six years later Scottish nobles sent the Pope a letter, the Declaration of Arbroath, saying that they’d never be ruled by the English. England accepted it in 1328. The battle is in the song Flower of Scotland, which is sung before sports matches. Edward II was forced to give up his throne in 1327, partly because of this defeat.',
  },
  crecy: {
    when: '26 August 1346', where: 'Northern France', who: 'England against France', won: 'The English',
    text: 'Edward III of England beat a bigger French army with his archers, in the first great battle of the Hundred Years’ War.',
    stories: [
      ['Why Edward III claimed the French throne', 'When the last son of the French royal family died in 1328, Edward was the nearest male relation, through his mother. The French chose a cousin, Philip VI. In 1337 they went to war over it. In July 1346 Edward landed in Normandy and burned his way towards Paris. Then he turned north, with Philip behind him, and stopped to fight on a hillside near Crécy.'],
      ['English archers against French knights', 'It was late afternoon, and it had just rained. Philip’s hired crossbowmen, from Genoa, went first. English and Welsh archers could shoot about ten arrows a minute, and the crossbows about two. The Genoese fell back, and the French knights rode over them in a hurry to charge. They came up the hill perhaps 15 times, and the arrows brought down their horses.'],
      ['The blind king of Bohemia and the Black Prince', 'King John of Bohemia, who was blind, asked to be led into the fighting, and his knights tied their horses to his. They were all found dead together. Edward’s son, the Black Prince, was 16. When he was in trouble, Edward is said to have refused to send help: “Let the boy win his spurs.”'],
    ],
    fits: 'Crécy showed that ordinary men with bows could beat knights who had trained all their lives. Edward went on to take Calais, which stayed English for over 200 years. Two years later the Black Death reached both countries. The war went on, with breaks, until 1453.',
  },
  kosovo: {
    when: '15 June 1389', where: 'A plain near Pristina', who: 'Serbs and their allies against the Ottoman Empire', won: 'Nobody clearly',
    text: 'An army of Serbs and their allies, led by Prince Lazar, fought the Ottoman Turks of Sultan Murad I on a plain in Kosovo. Both leaders died, and it became the centre of Serbian history.',
    stories: [
      ['The Ottomans move into the Balkans', 'The Ottomans had begun as a small group in what is now Turkey, and in about 40 years had taken much of the Balkans. The Serbian empire had broken into pieces. Lazar, the strongest of its lords, gathered as many of them as he could, with help from Bosnia.'],
      ['The death of the sultan', 'Very little is known for certain. The Serbian cavalry charged and pushed back one side of the Ottoman army. Murad was killed. In the famous story, a knight called Miloš Obilić, who had been accused of treason, pretended to change sides, got into the sultan’s tent and stabbed him. Murad’s son Bayezid took over at once, and had his own brother strangled. Lazar was captured and beheaded.'],
    ],
    fits: 'Both armies were wrecked, so neither side really won that day. But the Ottomans had more men to call on, and within about 70 years they had conquered Serbia. Serbian poems tell how Lazar was offered a kingdom on earth or in heaven, and chose heaven. The memory is still powerful. A speech on the battlefield in 1989, 600 years later, by Slobodan Milošević was one of the steps to the wars that broke up Yugoslavia.',
  },
  grunwald: {
    when: '15 July 1410', where: 'Northern Poland', who: 'Poland and Lithuania against the Teutonic Knights', won: 'Poland and Lithuania',
    text: 'The King of Poland and the Grand Duke of Lithuania joined together to beat the Teutonic Knights, a German order of soldier-monks. It was one of the largest battles of the Middle Ages.',
    stories: [
      ['Who the Teutonic Knights were', 'The Teutonic Knights had been formed in the Holy Land. They moved to the Baltic coast to conquer and convert the pagans there, and built a rich state of their own with huge castles. By now Lithuania had become Christian: its ruler, Jagiełło, had married the young Queen of Poland and become its king. So the knights no longer had a religious reason to attack it, but they still wanted land.'],
      ['How the knights were defeated', 'On 15 July 1410 Jagiełło kept the knights waiting in the sun in their armour while he heard Mass twice. The Grand Master, Ulrich von Jungingen, sent him two swords, as an insult, to help him to fight. After an hour or so the Lithuanians, led by his cousin Vytautas, fled, or pretended to. Some knights broke ranks to chase them. The Poles held on. The Lithuanians came back, and the knights were surrounded. Von Jungingen and most of his officers were killed.'],
    ],
    fits: 'The order kept its great castle at Malbork, but never got its strength back. Poland and Lithuania stayed together, and became one of the biggest countries in Europe. Germans call the battle Tannenberg. When they beat the Russians near there in 1914, they chose that name on purpose, as revenge.',
  },
  agincourt: {
    when: '25 October 1415, St Crispin’s Day', where: 'Northern France', who: 'England against France', won: 'The English',
    text: 'Henry V of England, with a small, sick and hungry army, beat a French one several times its size, on St Crispin’s Day in 1415.',
    stories: [
      ['Henry’s sick army marches to Calais', 'Henry had started the Hundred Years’ War again, saying like his great-grandfather Edward III that the French throne was his. He took the port of Harfleur, but dysentery killed or crippled a third of his men. He set out to march to Calais and get home. After more than two weeks, worn out and wet, they found the French army across the road.'],
      ['The French are stuck in the mud', 'Henry had about 8,000 men, most of them archers. It had rained all night, and the field, squeezed between two woods, had just been ploughed. French knights in heavy armour waded forward into the arrows. Those behind pushed on those in front, and many who fell drowned in mud or were crushed. The archers finished them off with knives and hammers.'],
      ['Henry orders the prisoners to be killed', 'When he thought that a new attack was coming, Henry ordered the prisoners to be killed. It shocked people even then. France lost thousands of men, among them three dukes. The English lost a few hundred.'],
    ],
    fits: 'France was already divided, because its king, Charles VI, was mentally ill and his relations were fighting each other. Five years later Henry married the king’s daughter and was named as the next King of France. But he died in 1422, before he could become king there. His son was a baby, and in the next 30 years England lost almost all its land in France. Joan of Arc, a French farm girl who led soldiers against the English in 1429, helped to bring this about.',
    know: ['In Shakespeare’s play Henry calls his men “we few, we happy few, we band of brothers”.'],
  },
  orleans: {
    when: 'October 1428 to May 1429', where: 'On the Loire, in France', who: 'France against England', won: 'The French',
    text: 'Joan of Arc, a farm girl of about 17, helped a French army to save the city of Orléans from the English. From then on France began to win the Hundred Years’ War.',
    stories: [
      ['France is divided between two kings', 'Henry V of England had won the right to the French throne, and died. His baby son was king of both countries, in the English view. The English and their allies, the Burgundians, held Paris and the north. The dead French king’s son, Charles, held the south, but hadn’t been crowned. Orléans, on the Loire, stood where an army could cross the river into his lands, and the English had been outside it since October 1428.'],
      ['Joan of Arc hears voices', 'Joan came from a village in the east. She said that saints had told her to drive out the English and have Charles crowned. She talked her way in to see him, and is said to have picked him out in a crowd when he hid among his courtiers. Priests questioned her for weeks. In the end he gave her armour and let her go with the army.'],
      ['Joan drives the English away', 'Joan got in at the end of April 1429, with food and a white banner. The soldiers believed in her. They took the English forts one by one. At the strongest, Les Tourelles, she was hit by an arrow above the breast, and came back to lead the last attack. The next day, 8 May, the English marched away.'],
    ],
    fits: 'That July Joan stood beside Charles as he was crowned at Reims. The year after, the Burgundians caught her and sold her to the English. A church court found her guilty of heresy, and she was burned in Rouen at about 19. By 1453 the French had won the war. She was made a saint in 1920.',
  },
  constantinople: {
    when: '6 April to 29 May 1453', where: 'What is now Istanbul', who: 'The Ottoman Empire against the Byzantine Empire', won: 'The Ottomans',
    text: 'Mehmed II, the 21-year-old sultan of the Ottoman Turks, took Constantinople, now Istanbul. It ended the Byzantine Empire, the last part of the Roman Empire.',
    stories: [
      ['The last city of the Roman Empire', 'The emperor Constantine had made the city his capital in AD 330. When Rome fell, the eastern half of the empire lived on there for a thousand years. By 1453 it was little more than the city, with perhaps 50,000 people. The last emperor, also called Constantine, had about 7,000 men to defend 14 miles of walls. Mehmed had 80,000 or so.'],
      ['Huge cannon, and ships pulled over a hill', 'A Hungarian called Orban offered to make cannon for Constantine, who couldn’t pay. So he made them for Mehmed instead. One was over eight metres long, and could throw a stone ball of half a ton. A great chain kept ships out of the harbour, the Golden Horn. Mehmed had about 70 dragged over a hill on greased logs, in one night, and put in the water behind it.'],
      ['The city falls', 'On 28 May everyone who could went to a service in the great church, Hagia Sophia. The attack came before dawn. The Turks got in through a broken stretch of wall, and perhaps a small gate left open. Constantine threw off his purple cloak and ran into the fighting, and was never found.'],
    ],
    fits: 'Mehmed made the city his capital and Hagia Sophia a mosque, and the Ottomans ruled until 1922. Greek scholars who fled to Italy took old books with them, which helped the Renaissance. The Turks now controlled the trade routes to the east. Portugal and Spain were looking for ways round by sea, and that took Columbus to America in 1492.',
  },
  bosworth: {
    when: '22 August 1485', where: 'Leicestershire', who: 'Henry Tudor against Richard III', won: 'Henry Tudor',
    text: 'Henry Tudor beat Richard III in Leicestershire, and took his crown. It was the last important battle of the Wars of the Roses, in which two branches of the royal family fought for the throne. The Tudor family then ruled England until 1603.',
    stories: [
      ['York and Lancaster fight for the throne', 'Two branches of the royal family, York and Lancaster, had been fighting for thirty years. Richard, of York, had taken the throne two years before from his 12-year-old nephew, Edward V, who then disappeared with his brother. Many people were horrified. Henry Tudor, the last man with a claim to the throne on the side of Lancaster, had lived in exile in Brittany and France since he was 14.'],
      ['The Stanley brothers don’t choose a side', 'Henry landed in Wales, where his family came from, with a few thousand men, mostly French. Lord Stanley and his brother Sir William had an army close by, and wouldn’t say whose side they were on. Stanley was Henry’s stepfather, and Richard had his son as a hostage.'],
      ['Richard III is killed', 'Richard saw Henry with only a few men, and rode straight at him. He killed Henry’s standard-bearer and got within a sword’s length. Then Sir William Stanley decided to support Henry, and his men joined the fight. Richard’s horse got stuck in a marsh. He was killed fighting, shouting “Treason!”, the last English king to die in battle. In the story, his crown was found under a thorn bush and put on Henry’s head.'],
    ],
    fits: 'Henry VII married Elizabeth of York, sister of the missing princes, and joined the two families. Their son was Henry VIII. Richard’s body was thrown over a horse and buried in Leicester, and was found under a car park in 2012.',
    know: ['In Shakespeare’s play Richard III the king cries: “A horse! A horse! My kingdom for a horse!”'],
  },
  flodden: {
    when: '9 September 1513', where: 'Northumberland', who: 'England against Scotland', won: 'The English',
    text: 'An English army killed James IV, King of Scots, and much of his nobility on a hillside in Northumberland. He was the last king from Britain to be killed in battle.',
    stories: [
      ['Why James IV invaded England', 'In 1513 Henry VIII was fighting in France. For more than two centuries Scotland and France had promised to help each other against England. James was married to Henry’s sister, Margaret, but he kept to the old promise. The Queen of France sent him a ring and asked him to come three feet on to English ground for her sake. He crossed the border with about 30,000 men or more, the biggest army that Scotland had ever sent.'],
      ['Scottish pikes against English bills', 'Henry had left his wife, Catherine of Aragon, in charge. The Earl of Surrey, who was 70, led her army north, marched round behind the Scots and cut them off from home. They left their strong hilltop to meet him. They had new weapons, pikes 18 feet long, which work only if men keep in step. On the rough, wet slope the lines broke. The English had bills, hooks on shorter poles, and cut the pike heads off. James charged with his men, and died a few feet from Surrey.'],
    ],
    fits: 'Scotland lost perhaps 10,000 men, with at least nine earls. Its new king, James V, was 17 months old. Catherine sent Henry the dead king’s bloody coat as a present. The daughter of that baby king was Mary, Queen of Scots, and through Margaret’s marriage Mary’s son became king of England too in 1603.',
    know: ['The lament The Flowers of the Forest is about the men who died.'],
  },
  lepanto: {
    when: '7 October 1571', where: 'At sea off western Greece', who: 'The Holy League against the Ottoman Empire', won: 'The Holy League',
    text: 'The Holy League, a group of Catholic countries, destroyed the fleet of the Ottoman Empire off western Greece. It was the last great battle between galleys, which are ships moved by oars.',
    stories: [
      ['Catholic countries join against the sultan', 'The Ottoman Turks had been winning wars against Christian countries for a century, and in 1570 they invaded Cyprus, which belonged to Venice. When its last city gave in, its commander was skinned alive. Pope Pius V persuaded Venice, Spain and others to send their ships together. The leader was Don John of Austria, who was 24 and the half-brother of King Philip II of Spain.'],
      ['Five hours of fighting at sea', 'On 7 October 1571 more than 400 ships met, with perhaps 150,000 men on them. In front of the League’s line were six huge Venetian ships full of guns, which broke up the Ottoman formation. Then the galleys crashed together, and men fought across the decks as if on land. Don John’s ship and that of the Ottoman admiral, Ali Pasha, were locked side by side. Ali was killed and his head put on a pike. About 12,000 Christian slaves were freed from the oars of the Ottoman ships.'],
    ],
    fits: 'The Ottomans lost some 200 ships, but built a new fleet within a year, and kept Cyprus. The sultan’s chief minister said that the League had only shaved their beard, and that it would grow again. Still, it was the first time that Christian Europe had seen them badly beaten. They remained powerful for another century, until they were defeated outside Vienna in 1683.',
    know: ['Miguel de Cervantes lost the use of his left hand there. He later wrote Don Quixote.'],
  },
  naseby: {
    when: '14 June 1645', where: 'Northamptonshire', who: 'Parliament against Charles I', won: 'Parliament',
    text: 'Parliament’s New Model Army beat King Charles I in the battle that decided the English Civil War.',
    stories: [
      ['Charles I against Parliament', 'Charles believed that God had made him king, and that he needn’t answer to Parliament. It refused him money unless he gave up some power. War broke out in 1642. For three years neither side could win. Then Parliament built a new kind of army, properly trained and paid, with officers chosen for skill. Sir Thomas Fairfax led it, and Oliver Cromwell, a farmer and member of Parliament, commanded the cavalry.'],
      ['Cromwell’s cavalry wins the battle', 'Charles had about 9,000 men and Parliament 14,000. The king’s nephew, Prince Rupert, charged on one side and broke through. But his horsemen galloped on for two miles after the baggage. Cromwell charged on the other side and won too, and kept his men together. He turned them against the king’s foot soldiers in the middle, who had nobody left to protect them. Charles wanted to lead his last reserves in, and a Scottish lord took hold of his horse and turned it round.'],
    ],
    fits: 'The king had lost his main army. His letters were captured, and printed for everyone to read. They showed that he was asking for Catholic soldiers from Ireland and abroad. He gave himself up the next year. Then he made an agreement with the Scots and the war began again. He lost, and was beheaded in 1649. Cromwell ruled the country until 1658.',
  },
  vienna: {
    when: '12 September 1683', where: 'Just outside the city', who: 'The Holy Roman Empire and Poland against the Ottoman Empire', won: 'The Empire and Poland',
    text: 'A relief army led by John Sobieski, King of Poland, saved Vienna, the capital of the Habsburg emperors, from a huge Ottoman army.',
    stories: [
      ['Vienna is surrounded for two months', 'The Ottomans ruled Hungary, and had tried to take Vienna once before, in 1529. In July 1683 the grand vizier, Kara Mustafa, surrounded it with well over 100,000 men. Emperor Leopold had left with his court. The Ottomans dug tunnels and blew up the walls bit by bit. Inside, people were ill and eating cats. By September there were only about 4,000 soldiers fit to fight.'],
      ['The charge of the Polish cavalry', 'Germans, Austrians and Poles came over the wooded hills to the west on 12 September. They fought their way down through vineyards all day. Then in the late afternoon Sobieski led about 18,000 horsemen down the slope, one of the biggest cavalry charges in history. In front were the Polish hussars, with tall feathered wings on their backs. The Ottoman camp was overrun. Sobieski wrote: “We came, we saw, God conquered.”'],
    ],
    fits: 'Kara Mustafa was strangled with a silk cord on the sultan’s orders. The Ottomans never came so far again. In the next 16 years the Habsburgs took Hungary from them, and became one of the great powers of Europe. The long retreat of the Ottomans went on until the First World War.',
    know: ['In a popular story, sacks of coffee left in the camp started Vienna’s coffee houses.'],
  },
  boyne: {
    when: '1 July 1690, in the old calendar', where: 'Near Drogheda, in Ireland', who: 'William III against James II', won: 'William',
    text: 'William III, the new Protestant king of England, Scotland and Ireland, beat the king he had replaced, James II, who was a Catholic. They were uncle and nephew, and James was also the father of William’s wife, Mary.',
    stories: [
      ['James II tries to win back his throne', 'In 1688 English nobles had asked William, a Dutch prince, to save them from James. James ran away to France. King Louis XIV, William’s great enemy, gave him money and soldiers. He landed in Ireland, where most people were Catholics and hoped that he’d give them back their land. Protestants in Derry shut the gates and held out for 105 days.'],
      ['William’s army crosses the river', 'In July 1690 James’s 25,000 men stood behind the River Boyne, north of Dublin. William had about 36,000, from half of Europe. The day before, a cannonball had grazed his shoulder. He sent some men upstream, and James thought that it was the main attack and moved most of his army there. Then the Dutch guards waded across at Oldbridge with the water up to their chests.'],
      ['James II runs away', 'James was among the first to leave. In a story, he told Lady Tyrconnell in Dublin that his Irish soldiers had run away. “But Your Majesty won the race,” she said.'],
    ],
    fits: 'James went back to France and never returned. The war in Ireland ended the next year, and laws kept Catholics out of power and land there for more than a century. His family, the Stuarts, went on trying to win back the throne until they were defeated at Culloden, in Scotland, in 1746. In Northern Ireland, Protestant Orangemen, named after William of Orange, still march on 12 July.',
  },
  blenheim: {
    when: '13 August 1704', where: 'Blindheim, on the Danube in Bavaria', who: 'Britain, Austria and their allies against France and Bavaria', won: 'Britain and Austria',
    text: 'The Duke of Marlborough and Prince Eugene of Savoy beat the French and Bavarians beside the Danube. It ended the idea that the army of Louis XIV of France couldn’t lose.',
    stories: [
      ['Why there was a war over Spain', 'The last Habsburg king of Spain died in 1700 and left everything to a grandson of Louis XIV. If France and Spain joined, they’d be stronger than everyone else. So Britain, the Netherlands and the Austrian emperor went to war to stop it. In 1704 a French and Bavarian army was about to take Vienna and knock Austria out.'],
      ['Marlborough’s secret march to the Danube', 'Marlborough marched his army about 250 miles from the Low Countries to the Danube in five weeks. He told hardly anyone where he was going. He had planned it so well that new boots were waiting for his men on the way. There he joined up with Eugene, the Austrian general, who became a close friend.'],
      ['How the French were beaten', 'On 13 August they attacked. The French packed so many men into the village of Blenheim that they couldn’t lift their arms, and a small British force kept them there. Marlborough broke through the weak centre. Thousands were driven into the Danube, and the French commander, Marshal Tallard, was captured.'],
    ],
    fits: 'Marlborough wrote the news to his wife Sarah on the back of a bill from a tavern. Vienna was saved. The war went on for nine more years. In the end Louis’s grandson kept Spain, but it could never be joined to France, and Britain got Gibraltar. The nation gave Marlborough Blenheim Palace, where his descendant Winston Churchill was born.',
  },
  poltava: {
    when: '8 July 1709', where: 'Central Ukraine', who: 'Russia against Sweden', won: 'Russia',
    text: 'Peter the Great, Tsar of Russia, beat Charles XII, the young King of Sweden, in what is now Ukraine. Russia took Sweden’s place as the great power of the north.',
    stories: [
      ['Charles XII, the young king who loved war', 'Sweden ruled most of the lands round the Baltic Sea. When Charles became king at 15, Russia, Denmark and Poland attacked him together. He beat them one after another, and at 18 destroyed a Russian army four times the size of his at Narva. Peter used the time to build a new army, and a new city on the coast, St Petersburg.'],
      ['The terrible winter of 1709', 'In 1708 Charles marched for Moscow. The Russians burned everything in front of him, and he turned south for food and help from Mazepa, the leader of the Ukrainian Cossacks. Then came the coldest winter in Europe for 500 years. Birds fell dead out of the air. He lost nearly half of his army without a battle.'],
      ['Charles is carried into battle', 'By the summer he was besieging the town of Poltava, almost out of gunpowder, when Peter arrived with twice as many men or more. Charles had been shot in the foot, and was carried on a stretcher between two horses. The Swedes attacked at dawn on 8 July 1709 with only four guns. The Russians had more than 70. It was over by noon. A bullet went through Peter’s hat.'],
    ],
    fits: 'Charles escaped to the Ottoman Empire, and stayed for five years. He was shot dead in Norway in 1718. Peter drank the health of the Swedish generals he had captured, calling them his teachers. Sweden lost its empire, and Russia was a great European power from then on.',
  },
  culloden: {
    when: '16 April 1746', where: 'Near Inverness', who: 'The British government against the Jacobites', won: 'The government',
    text: 'The Duke of Cumberland, son of King George II, crushed the army of Bonnie Prince Charlie on a moor near Inverness. It was the last big battle fought in Britain, and after it his family, the Stuarts, never again tried to win back the British throne by force.',
    stories: [
      ['Bonnie Prince Charlie invades', 'Charles Edward Stuart was the grandson of James II, the Catholic king driven out in 1688. In 1745 he landed in the Highlands with seven companions to win back the throne for his father. Many Highland clans joined him. He took Edinburgh, and got as far south as Derby, 125 miles from London. No French army came, and few English people helped. His generals made him turn back.'],
      ['A failed attack in the night', 'On 15 April 1746 his men tried to surprise Cumberland’s camp in the dark, got lost, and marched back. The next day they were exhausted, and most had eaten one biscuit. Charles chose to fight on open, boggy ground, which suited the other side’s cannon.'],
      ['The Highlanders are beaten in an hour', 'The Highlanders stood under the guns for half an hour or so before they were told to charge. Sleet was blowing in their faces. The soldiers had learned to stab with the bayonet at the man to the right, under his raised arm. About 1,500 Highlanders were killed, and 50 or so of Cumberland’s men. He ordered no mercy for the wounded, and was called the Butcher.'],
    ],
    fits: 'Charles hid in the hills and islands for five months, and nobody betrayed him, although there was a reward of £30,000. Flora MacDonald took him to Skye dressed as her maid. He died a drunk in Rome. The Highlanders lost their weapons, their chiefs’ power and, for 35 years, their tartan. Many later left for America.',
  },
  trafalgar: {
    when: '21 October 1805', where: 'At sea off south-west Spain', who: 'Britain against France and Spain', won: 'Britain',
    text: 'Horatio Nelson, a British admiral, destroyed the fleets of France and Spain off the south coast of Spain. He was killed just as he won.',
    stories: [
      ['Why Napoleon needed the Channel', 'Napoleon, the French emperor, had an army camped at Boulogne, ready to invade Britain. He said that he only needed control of the Channel for a few hours. His admiral, Villeneuve, was chased by Nelson across the Atlantic and back, and hid in Cadiz. He knew that Napoleon was about to replace him, and came out with 33 big warships. Nelson had 27.'],
      ['Nelson’s plan of attack', 'Nelson had lost an arm and the sight of one eye in earlier battles, and his men adored him. His flags spelled out: “England expects that every man will do his duty.” Fleets usually fought side by side in two long lines. He sailed straight at the enemy in two columns, to break their line in three. His ships were shot at for most of an hour before they could fire back.'],
      ['The death of Nelson', 'Nelson walked about on the deck of HMS Victory in a coat covered with medals. A marksman up in the mast of a French ship shot him through the spine. He lived for three hours, long enough to hear that he had won. “Thank God I have done my duty,” he said. His body was brought home in a barrel of brandy.'],
    ],
    fits: 'Britain didn’t lose a ship, and nobody could challenge its navy for a hundred years. Napoleon had already marched his army away to the east. Six weeks later he won his greatest victory on land, at Austerlitz, over the armies of Austria and Russia. So for ten years Britain ruled the sea, and he ruled the Continent.',
  },
  austerlitz: {
    when: '2 December 1805', where: 'In what is now Czechia', who: 'France against Russia and Austria', won: 'France',
    text: 'Napoleon, Emperor of the French, beat the armies of the emperors of Russia and Austria in what is now the Czech Republic. It is often called his greatest victory.',
    stories: [
      ['Three emperors go to war', 'Britain had paid Austria and Russia to fight France. Napoleon gave up his plan to invade England, marched across Europe in weeks, and took Vienna. But by December 1805 he was far from home, with winter coming on. Alexander I of Russia was 27 and eager for glory. Francis II of Austria came with him.'],
      ['Napoleon pretends to be weak', 'Napoleon wanted them to attack before more of their troops arrived. He asked for talks, seemed nervous, and gave up the high ground in the middle, the Pratzen Heights. He left his right side thin, as if by mistake. They took the bait, and moved down off the hill to attack it.'],
      ['The French attack out of the fog', 'The valley was full of fog, and French troops were hidden in it. At about nine o’clock the sun broke through. Napoleon sent them up on to the empty heights, and they cut the enemy’s army in two. By evening it had lost about 36,000 men killed, wounded or captured, and the French 9,000 or so.'],
    ],
    fits: 'It was exactly a year since he had crowned himself emperor. Austria made peace, and the next year the Holy Roman Empire, which had lasted for about a thousand years, was wound up. He went on to beat Prussia. But in 1812 he made a great mistake and invaded Russia, where he lost most of his army.',
    know: ['He had the Arc de Triomphe in Paris built in honour of his army after it.'],
  },
  borodino: {
    when: '7 September 1812', where: '70 miles west of Moscow', who: 'France against Russia', won: 'France, at a terrible price',
    text: 'Napoleon fought the Russian army about 70 miles from Moscow, in the bloodiest single day of all his wars. The Russians had to retreat, but Napoleon did not win the war.',
    stories: [
      ['Why Napoleon invaded Russia', 'Napoleon controlled most of Europe, and wanted everyone to stop trading with Britain. When Tsar Alexander I of Russia went on doing it, he invaded in June 1812 with about 600,000 men. The Russians wouldn’t stand and fight. They went back and back, burning crops as they went. He had lost half his army to heat, hunger and disease before the battle began. At last General Kutuzov, who was old, fat and half blind, was told that he must fight for Moscow.'],
      ['A day of attacks straight ahead', 'The Russians had built earthworks across the road. One of Napoleon’s marshals wanted to go round the side. He had a bad cold, and seemed slow and unlike himself, and ordered attacks straight at them. The largest of them, the great redoubt, was captured and lost again before the French finally took it. In the evening the French held it all, but Napoleon refused to send in his Imperial Guard to finish the job. At least 70,000 men were dead or wounded.'],
    ],
    fits: 'Kutuzov gave up Moscow. Napoleon rode in a week later, waited for the Tsar to surrender, and watched the city burn. No answer came. In October he started for home, and snow, hunger and Cossacks destroyed what was left of his army. His enemies all over Europe took heart, and defeated him at Leipzig, in Germany, the next year.',
    know: ['Tolstoy’s War and Peace has the battle at its centre, and Tchaikovsky’s 1812 Overture is about it.'],
  },
  leipzig: {
    when: '16 to 19 October 1813', where: 'Saxony, in Germany', who: 'Russia, Prussia, Austria and Sweden against France', won: 'The allies',
    text: 'Russia, Prussia, Austria and Sweden joined together and beat Napoleon in Germany. It was the biggest battle in Europe before the First World War, and is also called the Battle of the Nations.',
    stories: [
      ['Napoleon’s enemies join together', 'Napoleon had lost nearly half a million men in Russia the winter before. He raised a new army in months, many of them teenagers. But the countries that he had beaten one at a time had learned to act together. They agreed to avoid him and go for his marshals. By October 1813 they were closing in on him from three sides.'],
      ['Four days of fighting', 'More than half a million men fought in and round the city. On the third day thousands of Saxons, Germans in Napoleon’s army, walked over to the other side in the middle of the battle. He was running out of shells, and decided to leave.'],
      ['The bridge is blown up too early', 'There was one bridge out, over the River Elster, and it was to be blown up when everyone was across. A frightened corporal lit the fuse while it was still full of men. About 30,000 were trapped on the wrong side. Prince Poniatowski, a Pole who had been made a marshal two days before, drowned trying to swim his horse over.'],
    ],
    fits: 'Germany was lost to him. The allies followed him into France, and were in Paris by the spring. He gave up his throne and was sent to rule the little island of Elba, off Italy. Everyone thought that it was over. But less than a year later he escaped and ruled France again, until he was finally defeated at Waterloo, in what is now Belgium, in June 1815.',
  },
  waterloo: {
    when: '18 June 1815', where: 'South of Brussels', who: 'Britain, the Netherlands, Prussia and others against France', won: 'The allies',
    text: 'The Duke of Wellington, with a mixed army of British, Dutch, Belgian and German soldiers, and Marshal Blücher’s Prussians, beat Napoleon for the last time, south of Brussels.',
    stories: [
      ['Napoleon comes back from exile', 'Napoleon had been sent to the island of Elba. In March 1815 he escaped, landed in France, and the soldiers sent to arrest him cheered him instead. The other countries declared him an outlaw. He had to beat their armies one at a time, before they could join up. On 16 June he beat the Prussians at Ligny, and thought that he had driven them away. They marched to help Wellington.'],
      ['Wellington holds the ridge', 'On 18 June it had rained all night. Napoleon waited until late morning for the ground to dry, and this delay gave the Prussians time to arrive. Wellington hid most of his men behind a ridge. A farmhouse in front, Hougoumont, was fought over all day. In the afternoon French cavalry charged again and again at squares of soldiers with bayonets, and couldn’t break in. “Give me night or give me Blücher,” Wellington is supposed to have said.'],
      ['The Prussians arrive and the French run', 'The Prussians arrived from about half past four. At half past seven Napoleon sent in the Imperial Guard, who had never been beaten. British guardsmen, lying down in the corn, stood up and fired at close range. The cry went up that the Guard was retreating, and the French army ran.'],
    ],
    fits: 'Around 50,000 men were killed or wounded in one day. Wellington wept over the lists, and called it “the nearest-run thing you ever saw in your life”. Napoleon was sent to St Helena, a tiny island in the south Atlantic, and died there in 1821. The great powers of Europe didn’t all fight each other again for 99 years.',
  },
  balaclava: {
    when: '25 October 1854', where: 'Crimea', who: 'Britain, France and the Ottoman Empire against Russia', won: 'Nobody clearly',
    text: 'The British, French and Turks held off a Russian attack in the Crimea, on the Black Sea. It is remembered for the Charge of the Light Brigade, one of the most famous mistakes in war.',
    stories: [
      ['Why Britain and France fought Russia', 'Russia was trying to take land from the weak Ottoman Empire. Britain and France didn’t want it to reach the Mediterranean, and in 1854 landed an army to take its naval base at Sevastopol. The British got their supplies through the little harbour of Balaclava. On 25 October the Russians came to capture it.'],
      ['The thin red line of Highlanders', 'Russian cavalry rode at the harbour, and only some 500 Scottish Highlanders stood in the way, in two rows. “There is no retreat from here, men,” said their commander, Sir Colin Campbell. “You must die where you stand.” They fired, and the Russians turned away.'],
      ['The Charge of the Light Brigade', 'Lord Raglan, up on a hill, saw the Russians taking away some captured guns, and sent an order to stop them. Down in the valley Lord Lucan couldn’t see those guns. He asked which were meant. Captain Nolan, who had brought the message, waved his arm the wrong way. So Lord Cardigan led about 670 horsemen a mile and a quarter down a valley with guns on three sides. They reached the end, and had to ride back. More than 100 were killed, and many more were wounded.'],
    ],
    fits: 'The harbour was saved, but the war dragged on until Sevastopol fell a year later. Reports in The Times, and the work of Florence Nightingale, shamed the government into better care for soldiers. Tennyson wrote his poem within weeks: “Theirs not to reason why, theirs but to do and die.”',
    know: ['The balaclava and the cardigan are both named after this battle.'],
  },
  solferino: {
    when: '24 June 1859', where: 'Northern Italy', who: 'France and Sardinia against Austria', won: 'France and Sardinia',
    text: 'France and the Kingdom of Sardinia beat Austria in northern Italy. The suffering afterwards led a Swiss businessman to start the Red Cross.',
    stories: [
      ['Sardinia wants to unite Italy', 'In 1859 Italy was a patchwork of small states, and Austria ruled the richest part, round Milan and Venice. Sardinia, which was run from Turin, wanted to drive it out and unite the country. Its clever prime minister, Cavour, got the help of Napoleon III of France, a nephew of the first Napoleon. In return Sardinia would give Nice and Savoy to France.'],
      ['Two huge armies meet by accident', 'On 24 June about 300,000 men, more than at Waterloo, bumped into each other along a front of about ten miles. Neither side knew that the other was so close. Three rulers were in command: Napoleon III, Victor Emmanuel II of Sardinia, and Franz Joseph, the 28-year-old Austrian emperor. They fought for the hills in terrible heat until a storm in the afternoon let the Austrians get away.'],
      ['Henry Dunant helps the wounded', 'Henry Dunant had come to ask Napoleon III for a favour for his business. In the town of Castiglione he found 9,000 wounded men lying in the streets and the church, and hardly any doctors. He got the local women to help all of them, whichever side they were on. “Tutti fratelli,” they said: all are brothers.'],
    ],
    fits: 'Napoleon III, shocked by the losses, made peace without telling his ally. But most of Italy was one kingdom by 1861. Dunant wrote a book, and in 1863 it led to the Red Cross, then to the first Geneva Convention, on how to treat the wounded. He went bankrupt, was forgotten, and in 1901 shared the first Nobel Peace Prize.',
  },
  gallipoli: {
    when: 'February 1915 to January 1916', where: 'The Gallipoli peninsula, in Turkey', who: 'Britain, France, Australia and New Zealand against the Ottoman Empire', won: 'The Ottomans',
    text: 'British, French, Australian and New Zealand troops tried to knock the Ottoman Empire out of the First World War. They landed on a rocky strip of land in what is now Turkey, and failed.',
    stories: [
      ['Why the Allies attacked the Ottomans', 'By early 1915 the war in France was stuck. The Ottomans had joined Germany’s side and shut the narrow straits that led to Russia. Winston Churchill, in charge of the navy, thought that ships could force their way through to Constantinople. In March they tried, and three big ships were sunk by mines.'],
      ['The landings on the beaches', 'So soldiers had to take the shore. On 25 April the Anzacs, men from Australia and New Zealand, were put on a narrow beach under steep hills. The British landed at the tip, where some were shot down as they left the ships. An Ottoman officer, Mustafa Kemal, told his men: “I do not order you to attack. I order you to die.” They held the heights.'],
      ['Eight months in the trenches', 'The two sides dug in, in places only a few yards apart. In the summer there were flies and dysentery, and in November men froze. In the winter everyone was taken away by ship at night. Rifles were set to fire by themselves, so that the Ottomans would not notice, and hardly a man was lost.'],
    ],
    fits: 'About 130,000 men had died, two thirds of them Ottoman. Churchill lost his job and went to fight in the trenches. For Australia and New Zealand, which were still very new countries, it became part of who they are, and is remembered on 25 April, Anzac Day. Mustafa Kemal became Atatürk, the first president of Turkey.',
  },
  verdun: {
    when: '21 February to 18 December 1916', where: 'North-east France', who: 'Germany against France', won: 'France',
    text: 'The French held the town of Verdun against the Germans for ten months in 1916. It was the longest battle of the First World War, and one of the worst.',
    stories: [
      ['Why the Germans attacked Verdun', 'The war in the west had been stuck in trenches for over a year. The German commander, Erich von Falkenhayn, chose Verdun, an old fortress town that the French wouldn’t give up for the sake of their pride. He said later that he meant to make them defend it until they had no more men.'],
      ['The German attack in February', 'On 21 February more than 1,200 guns opened fire. A whole forest was destroyed. The strongest fort, Douaumont, was taken in four days, by a handful of Germans who found it almost empty. General Philippe Pétain took over. He sent each division for only a short time, so most of the French army served there. Everything came up one small road, with a lorry every 14 seconds or so. It was called the Sacred Way.'],
      ['The French win back the ground', 'The French soldiers promised: “They shall not pass.” In July the British attack on the Somme drew the Germans away. By December the French had won nearly all the ground back.'],
    ],
    fits: 'About 300,000 men died, for almost no change on the map. Nine villages were wiped out and never rebuilt, and the ground is still full of shells. Pétain was the hero of France. In 1940 he was asked to lead it again after Hitler had beaten it, and worked with him. In 1984 the leaders of France and Germany stood at Verdun, holding hands.',
  },
  jutland: {
    when: '31 May and 1 June 1916', where: 'The North Sea, off Denmark', who: 'Britain against Germany', won: 'Both sides claimed it',
    text: 'The British and German fleets met in the North Sea, off Denmark. It was the only big battle between them in the First World War, and both sides said that they had won.',
    stories: [
      ['Germany builds a navy to match Britain’s', 'Before the war Germany had tried to build a navy to match Britain’s, and each made bigger and bigger battleships. Britain’s fleet then kept German ships from getting out, and cut off the country’s food. The German admiral, Reinhard Scheer, planned to draw out part of the British fleet and destroy it. But the British could read his signals, and everybody came: about 250 ships.'],
      ['Three British ships blow up', 'Admiral Beatty’s fast battlecruisers met the enemy first. Two blew up within the hour, with over a thousand men on each, and later a third. “There seems to be something wrong with our bloody ships today,” he said. They had left the doors to the gunpowder open, so as to fire faster.'],
      ['The German fleet escapes', 'Beatty led the Germans towards the main fleet under Admiral Jellicoe. Twice Jellicoe got his line across the front of theirs, so that all his guns could fire and few of theirs. Twice Scheer turned round and got away, and in the night he slipped home. Jellicoe hadn’t chased him, for fear of torpedoes. Churchill later said that he was the only man who could have lost the war in an afternoon.'],
    ],
    fits: 'Britain lost 14 ships and about 6,000 men, and Germany 11 ships and about 2,500. But the German fleet hardly came out again. Germany turned to submarines instead, which sank American ships, and in 1917 that brought the United States into the war.',
  },
  somme: {
    when: '1 July to 18 November 1916', where: 'Northern France', who: 'Britain and France against Germany', won: 'Nobody clearly',
    text: 'British and French armies attacked the Germans along the River Somme, in northern France, for four and a half months in 1916. The first day was the worst that the British army has ever had.',
    stories: [
      ['Friends who joined the army together', 'The French were being worn down at Verdun and needed help. Most of the British were volunteers who had answered Lord Kitchener’s poster. Men from the same street, factory or football club had been promised that they could serve together, in what were called Pals battalions. For most of them it was their first battle.'],
      ['The terrible first day', 'Guns fired a million and a half shells in a week. General Haig, the British commander, expected nobody to be left alive in the German trenches. But the Germans had dugouts 30 feet deep, and many of the shells didn’t go off. At half past seven, whistles blew. The men were told to walk, in lines. By night 19,240 of them were dead and nearly 40,000 wounded. The 700 or so Accrington Pals lost 584 men in half an hour.'],
      ['The first tanks', 'It went on until November. In September the first tanks ever used in battle rolled forward. They frightened the Germans, but most broke down. In the end the line had moved six miles.'],
    ],
    fits: 'Over a million men on all sides were killed or wounded. Whole towns at home lost their young men at once, and the army never made Pals battalions again. Some historians say that it wore out the German army and taught the British how to win in 1918. For most people it still stands for waste.',
    know: ['J. R. R. Tolkien was there. The Dead Marshes in The Lord of the Rings came partly from it.'],
  },
  dunkirk: {
    when: '26 May to 4 June 1940', where: 'The north coast of France', who: 'Britain, France and Belgium against Germany', won: 'Germany, but the army got away',
    text: 'Nearly 340,000 British, French and Belgian soldiers were rescued from the beaches of northern France, as German armies closed in on them.',
    stories: [
      ['The German army cuts off the Allies', 'Hitler attacked the Netherlands, Belgium and France on 10 May 1940. The best British and French troops went north into Belgium to meet him. Then German tanks came through the hills of the Ardennes, where nobody expected them, and raced to the Channel behind their backs. The British commander, Lord Gort, saw that there was only one way out: the sea.'],
      ['Hitler stops his tanks', 'On 24 May Hitler agreed to halt his tanks, only about ten miles from Dunkirk. Nobody is quite sure why. The French held out bravely at Lille too. The British had almost three days to build a ring of defences.'],
      ['The rescue by sea', 'The navy hoped to save 45,000 men. Most walked out along a mole, a long, narrow harbour wall, to warships. Others stood in queues in the sea, up to their necks, under attack from planes. Hundreds of fishing boats, lifeboats and pleasure boats came over from England to carry them to bigger ships. By 4 June 338,000 had got away, a third of them French.'],
    ],
    fits: 'France gave in three weeks later. Britain was alone in Europe, with its army back but almost all its guns and trucks left behind. Winston Churchill, who had been prime minister for less than a month, warned: “Wars are not won by evacuations.” But if those men had been captured, he might have had to make peace. That summer the German air force attacked Britain, in the Battle of Britain.',
  },
  stalingrad: {
    when: '17 July 1942 to 2 February 1943', where: 'What is now Volgograd, in Russia', who: 'Germany and its allies against the Soviet Union', won: 'The Soviet Union',
    text: 'The Soviet Union trapped and destroyed a whole German army in a ruined city on the Volga, now called Volgograd. It was the turning point of the war against Hitler in the east.',
    stories: [
      ['Why Hitler wanted Stalingrad', 'Hitler had invaded the Soviet Union in June 1941 and nearly reached Moscow. The next summer he went for the oilfields of the south. On the way was the city that had the Soviet leader’s name, and both men became obsessed with it. “Not a step back!” Stalin ordered. Troops behind the lines shot men who ran.'],
      ['Fighting for every house', 'German bombers set the city on fire in August, and killed tens of thousands of people. Then the soldiers fought for every house, floor and cellar. The Germans called it the rats’ war. A Soviet soldier sent across the river might live for a day. A sergeant called Pavlov held one block of flats for two months.'],
      ['The German army is surrounded', 'On 19 November the Soviets attacked from north and south, against the weaker Romanian troops beside the Germans, and met behind the city. Nearly 300,000 men were cut off. Hitler told General Paulus that he must not break out, and that planes would feed them. They couldn’t. Men froze and starved. On 31 January Hitler made Paulus a field marshal, because none had ever surrendered. He surrendered that day.'],
    ],
    fits: 'Of 91,000 prisoners only about 6,000 ever got home. More than a million people had died in all. Germany had lost its best army and its belief that it would win. It tried once more, at Kursk, and after that the Soviets pushed it back all the way to Berlin.',
  },
  kursk: {
    when: '5 July to 23 August 1943', where: 'Western Russia', who: 'Germany against the Soviet Union', won: 'The Soviet Union',
    text: 'The Soviet army stopped the last big German attack in the east, in one of the greatest tank battles in history.',
    stories: [
      ['Hitler’s plan to attack at Kursk', 'In early 1943, after the Germans had lost a whole army at Stalingrad, the front line had a huge bulge in it round the Russian city of Kursk. Hitler planned to cut it off from the north and the south at once. He put the attack off for weeks to wait for his new Tiger and Panther tanks. The thought of it, he said, turned his stomach.'],
      ['The Soviets know what is coming', 'British codebreakers, and a spy among them, had told the Soviets what was coming. Marshal Zhukov persuaded Stalin to wait and let the Germans attack first. Soldiers and local people, many of them women, dug thousands of miles of trenches and laid about a million mines, in eight lines.'],
      ['The tank battle at Prokhorovka', 'On 5 July 1943 the Germans came. In the north they got only about eight miles. In the south, on 12 July, hundreds of tanks drove into each other at Prokhorovka, so close that some crashed into each other. The Soviets lost many more, but the Germans couldn’t get through. Two days earlier the Allies had landed in Sicily, and Hitler called it off to send troops to Italy.'],
    ],
    fits: 'Then the Soviets attacked, and didn’t stop. From now on Hitler was always going backwards in the east. The tide had turned everywhere: in Africa at El Alamein, in the Atlantic against his submarines, and now in Russia. Berlin was less than two years away.',
  },
  'monte-cassino': {
    when: '17 January to 18 May 1944', where: 'Between Naples and Rome', who: 'The Allies against Germany', won: 'The Allies',
    text: 'Allied soldiers from many countries fought four battles in four months to get past a mountain with an abbey on top, on the road to Rome.',
    stories: [
      ['The Germans block the road to Rome', 'The Allies had landed in southern Italy in September 1943, hoping to reach Rome by Christmas. The Germans had blocked the narrow country with a line of defences through the mountains. At its strongest point, over the town of Cassino, stood the abbey that St Benedict had started in about 529. All the monks of western Europe follow his rules.'],
      ['The Allies bomb the abbey', 'American, French, Indian, New Zealand and British troops failed again and again in the snow and mud. Many of them were sure that the Germans were watching from the abbey. On 15 February more than 200 bombers destroyed it. There had been no Germans inside, only monks and local people who were sheltering. German paratroopers then moved in, because ruins are easy to defend.'],
      ['Polish soldiers capture the abbey', 'The fourth attack came in May. French troops from Morocco crossed mountains that the Germans thought nobody could. Polish soldiers climbed the hill, many of whom had been in Soviet prison camps, and couldn’t go home. On 18 May they raised their flag over the abbey.'],
    ],
    fits: 'The Allies marched into Rome on 4 June. Two days later came D-Day, and people forgot about Italy, where the fighting went on until the last week of the war. The abbey was rebuilt just as it had been. Its library was safe: a German officer had taken it to the Vatican.',
  },
  normandy: {
    when: '6 June 1944', where: 'The coast of Normandy, in France', who: 'The Allies against Germany', won: 'The Allies',
    text: 'American, British, Canadian and other Allied troops landed on the beaches of northern France on D-Day. It was the biggest invasion from the sea ever made, and the start of freeing western Europe from Hitler.',
    stories: [
      ['Planning the invasion in secret', 'The Soviets had been doing most of the fighting, and Stalin wanted a second front. The Allies planned for more than a year, under the American general Dwight Eisenhower. They set up a pretend army in Kent, with rubber tanks, so that the Germans would expect them near Calais. The date was 5 June, but a storm was coming. A forecaster, James Stagg, promised a gap in the weather the next day, and Eisenhower said: “OK, let’s go.”'],
      ['Soldiers land from the air', 'Just after midnight on 6 June 1944 gliders landed beside Pegasus Bridge, and British soldiers took it in ten minutes. About 24,000 men dropped from the sky in all, many in the wrong place, some into flooded fields.'],
      ['The landings on five beaches', 'At dawn nearly 7,000 ships were off the coast. The Americans had the beaches called Utah and Omaha, the British Gold and Sword, and the Canadians Juno. At Omaha the bombs had missed, and the first men off the boats were cut down. Small groups climbed the cliffs, and by evening they held on by their fingertips. About 156,000 men were ashore, and some 4,400 Allied soldiers were dead.'],
    ],
    fits: 'Hitler was asleep, and nobody dared to wake him. He held back his tanks, still sure that the real attack would be at Calais. It took nearly three months to break out of Normandy, and Paris was free on 25 August. Germany was now squeezed from both sides, and the war in Europe was over within a year.',
  },
  arnhem: {
    when: '17 to 26 September 1944', where: 'The eastern Netherlands', who: 'Britain and Poland against Germany', won: 'Germany',
    text: 'British and Polish paratroopers tried to hold a bridge over the Rhine, in the Netherlands, until the army reached them. It never did.',
    stories: [
      ['Montgomery’s plan to end the war quickly', 'In September 1944 the Germans were running back through France and Belgium. The British commander, Field Marshal Montgomery, wanted to finish the war quickly. His plan was Operation Market Garden. Airborne troops would take a string of bridges across the Netherlands, and tanks would drive up the road over them, round the end of Germany’s defences. Arnhem was the last bridge, 64 miles away.'],
      ['What went wrong', 'Photographs showed German tanks near Arnhem, and the warning was brushed aside. Two armoured divisions were resting there. The paratroopers were dropped about eight miles from the bridge, so there was no surprise. Their radios didn’t work. The one road for the tanks was narrow and high, and easy to block.'],
      ['The men who held the bridge', 'Only about 740 men under Colonel John Frost got to it. They held one end for more than three days, against tanks, until the houses round them were burning and they had no bullets left. The rest were surrounded in the suburb of Oosterbeek. On the night of 25 September the survivors crossed the river in small boats. Of about 10,000 men, some 2,400 got out.'],
    ],
    fits: 'The Allies didn’t cross the Rhine until March 1945. The Dutch had gone on strike to help, and the Germans cut off their food. About 20,000 people starved in what was called the Hunger Winter. One of the children who went hungry in Arnhem was Audrey Hepburn.',
    know: ['An officer is said to have told Montgomery that they might be going “a bridge too far”. It became the name of the film.'],
  },
  bulge: {
    when: '16 December 1944 to 28 January 1945', where: 'The Ardennes, in Belgium and Luxembourg', who: 'Germany against the Allies, mostly Americans', won: 'The Allies',
    text: 'Hitler’s last big attack in the west hit the Americans by surprise, in the snowy forests of Belgium and Luxembourg.',
    stories: [
      ['Hitler’s last gamble', 'By December 1944 Germany was being squeezed from both sides. Hitler gathered his last reserves in secret for one great blow through the Ardennes, the hills his tanks had come through in 1940. He wanted to reach the port of Antwerp, split the British from the Americans, and make them ask for peace. His generals thought it was mad.'],
      ['The Germans attack in fog and snow', 'On 16 December about 200,000 Germans attacked a thin line of new or tired American troops. Clouds kept Allied planes on the ground. Germans who spoke English, in American uniforms, turned road signs round, and soon Americans were asking each other questions about baseball at every crossroads. Near Malmedy, SS troops shot 84 prisoners.'],
      ['The Americans refuse to surrender at Bastogne', 'At Bastogne, where seven roads met, the Americans were surrounded and short of everything. The Germans told them to surrender. General McAuliffe’s whole answer was: “Nuts!” On 23 December the sky cleared and the planes came. Three days later General Patton’s tanks broke through to the town. The Germans ran out of petrol.'],
    ],
    fits: 'It’s called the Bulge because of the shape it made in the line. It was the bloodiest battle that the Americans fought in the war, with about 19,000 dead. Hitler had used up the men and tanks that he needed to defend Germany. The Soviets attacked in January, and the Allies crossed the Rhine in March.',
  },
  berlin: {
    when: '16 April to 2 May 1945', where: 'The German capital', who: 'The Soviet Union against Germany', won: 'The Soviet Union',
    text: 'The Soviet army fought its way into the German capital. Hitler killed himself, and the Second World War in Europe came to an end.',
    stories: [
      ['Two Soviet marshals race to Berlin', 'By April 1945 the Soviets were only about 40 miles from Berlin, and the Americans had stopped at the River Elbe. Stalin wanted the city before anyone else got there. He drew a line between the armies of two of his marshals, Zhukov and Konev, and stopped it short of Berlin, so that they’d race each other. They had about two and a half million men.'],
      ['Boys and old men defend the city', 'It began on 16 April with thousands of guns. Within ten days the city was surrounded. The defenders were the remains of army units, old men, and boys from the Hitler Youth. Anyone who tried to give up could be hanged from a lamp post by the SS. Soviet soldiers fought from street to street, and tens of thousands of women were raped.'],
      ['Hitler’s death in his bunker', 'Hitler was in a shelter under his garden, giving orders to armies that no longer existed. On 29 April he married Eva Braun, and the next day they killed themselves. That night soldiers raised the red flag over the Reichstag, the parliament building. The famous photograph was taken two days later.'],
    ],
    fits: 'The city surrendered on 2 May, and Germany on 8 May. Berlin was divided among the winners. The Soviets and the others soon fell out, and in 1961 a wall was built through it. It came down in 1989, and Germany was one country again a year later.',
  },

  kadesh: {
    when: 'May 1274 BC', where: 'On the river Orontes, in Syria', who: 'Egypt against the Hittites', won: 'Nobody clearly',
    text: 'Ramesses II of Egypt fought the Hittites, whose empire was in what is now Turkey, for control of Syria. It is the oldest battle that we know in any detail.',
    stories: [
      ['Egypt and the Hittites want Syria', 'Syria lay between the two empires, and the trade routes ran through it. Kadesh, a walled city on the River Orontes, had gone over to the Hittites. Ramesses was in his twenties and had been king for about five years. He set off with four divisions of about 5,000 men, each named after a god.'],
      ['Ramesses believes a lie', 'On the way, his men caught two wanderers who said that the Hittite king, Muwatalli, was far away and afraid. He believed them, and hurried ahead with only one division. Then two real spies were beaten until they told the truth: the Hittites were just behind the city, “more numerous than the sand of the shore”.'],
      ['The chariot attack', 'The news came too late. Over 2,000 Hittite chariots crashed into the next division on the march, and then into his camp. By his own account Ramesses was left alone, prayed to the god Amun, and charged the enemy six times. In fact, the Hittites had stopped to steal from the camp, and more Egyptian troops arrived. By evening it was a draw, and both kings went home. The Hittites kept Kadesh.'],
    ],
    fits: 'Ramesses had it carved on temples all over Egypt as a great victory. About 15 years later the two sides made peace, and he married a Hittite princess. The treaty is the oldest that we still have, and there’s a copy of it at the United Nations in New York. Ramesses ruled for 66 years, and built Abu Simbel.',
  },
  gaugamela: {
    when: '1 October 331 BC', where: 'Northern Iraq', who: 'Macedonia and Greece against Persia', won: 'Alexander the Great',
    text: 'Alexander the Great, the 25-year-old King of Macedon, in the north of Greece, finally destroyed the army of the Persian Empire, in what is now northern Iraq.',
    stories: [
      ['Why Alexander attacked Persia', 'Persia had burned Athens 150 years before. Alexander’s father, Philip, had made himself master of the Greeks, and planned to take revenge. When he was murdered, Alexander, who was 20 and had been taught by the philosopher Aristotle, took on the plan. He beat the Persian king, Darius III, at Issus in 333 BC, captured his mother, wife and children, and took Egypt. Darius offered him half of the empire. He wanted it all.'],
      ['The two armies', 'Darius chose a wide plain, and had it made smooth for chariots with blades on their wheels. He had perhaps 100,000 men or more, and Alexander 47,000. A general wanted to attack by night. “I will not steal my victory,” said Alexander, and slept late.'],
      ['Alexander charges at Darius', 'Alexander led his cavalry out to the right, further and further, and the Persians moved across to block him. The chariots ran harmlessly through lanes that his men opened up. Then a gap appeared in the Persian line. He turned, and charged through it at Darius himself. A spear just missed the king, who fled.'],
    ],
    fits: 'Alexander walked into Babylon and then the Persian capital, Persepolis, and burned the palace. Darius was murdered by one of his own governors. Alexander marched on as far as India, and died in Babylon at 32. His generals divided it all between them. One, Ptolemy, took Egypt, and Cleopatra was the last of his family.',
  },
  zama: {
    when: '202 BC', where: 'Tunisia', who: 'Rome against Carthage', won: 'Rome',
    text: 'The Roman general Scipio beat Hannibal, the great general of Carthage, near Carthage itself, in what is now Tunisia. It ended the second war between the two cities.',
    stories: [
      ['Scipio takes the war to Africa', 'Hannibal had crossed the Alps and beaten the Romans again and again, above all at Cannae in 216 BC, where he surrounded and killed about 50,000 of them. But for 13 more years in Italy he couldn’t take Rome. Scipio had been at Cannae as a teenager, and learned from him. He took Spain from Carthage. Then he crossed to Africa, so that Hannibal would have to be called home.'],
      ['Hannibal and Scipio meet', 'In a story told by the Roman historians, the two met before the battle, with only their interpreters. Hannibal offered peace. Scipio said no.'],
      ['Scipio’s plan against the elephants', 'Hannibal had 80 elephants, more than ever before, but many were barely trained. Scipio left lanes between his blocks of men and had trumpets blown. Some of the elephants ran back into their own side, and most ran straight down the lanes. The foot soldiers were evenly matched. Then the cavalry came back and hit Hannibal from behind, just as his own had done to the Romans at Cannae. They were led by Masinissa, a prince of Numidia, once Carthage’s ally.'],
    ],
    fits: 'Carthage had to give up its fleet, its lands abroad and a fortune in silver. Hannibal was later hunted from country to country, and took poison. Rome was now the strongest power in the Mediterranean. But some Romans were still afraid. Cato ended every speech with the words “Carthage must be destroyed”, and in 146 BC the Romans destroyed it.',
  },
  'red-cliffs': {
    when: 'Winter of AD 208', where: 'On the Yangtze, in China', who: 'Sun Quan and Liu Bei against Cao Cao', won: 'Sun Quan and Liu Bei',
    text: 'Two southern warlords, Liu Bei and Sun Quan, beat a huge army from the north of China by setting fire to its ships on the Yangtze. It’s one of the most famous battles in Chinese history.',
    stories: [
      ['Cao Cao marches south', 'The Han dynasty had ruled China for 400 years, but its last emperor had no real power. The man who ruled in his name was Cao Cao, a brilliant general and poet who had conquered the whole of the north. In 208 he came south to take the rest. He said that he had 800,000 men. It was probably nearer 200,000, against about 50,000.'],
      ['Cao Cao chains his ships together', 'Cao Cao’s northerners weren’t used to boats or the climate, and fell ill. To steady the ships he had them chained together. A southern general, Huang Gai, saw what that meant. He sent a letter saying that he wanted to change sides, and sailed across with ten ships or so. They were full of dry reeds soaked in fat.'],
      ['Fire destroys the fleet', 'When they were close, his men lit them and jumped into small boats. A strong wind blew them into the chained fleet, and it all burned, and the camp on the bank as well. In the legend, Liu Bei’s clever adviser, Zhuge Liang, had called up the wind by magic.'],
    ],
    fits: 'Cao Cao got away through the mud, but never took the south. China split into three kingdoms, one for each of the leaders’ families, and wasn’t one country again until 280. The Romance of the Three Kingdoms, a novel written more than a thousand years later, made them all into heroes and villains that everyone in China knows.',
  },
  karbala: {
    when: '10 October 680', where: 'Iraq', who: 'Husayn ibn Ali and his followers against the Umayyad Caliphate', won: 'The Umayyads',
    text: 'Husayn, the grandson of the Prophet Muhammad, was killed with nearly all of his companions by the army of the caliph, Yazid. For Shia Muslims it is the most important event after the time of the Prophet himself.',
    stories: [
      ['Who should lead the Muslims?', 'When Muhammad died in 632, Muslims disagreed about who should follow him. Some thought that it should be his cousin and son-in-law, Ali. Ali became caliph in the end, and was murdered. The leadership went to another family, the Umayyads. When Yazid took over from his father in 680, Husayn, Ali’s son, refused to promise to be loyal to him.'],
      ['Husayn is stopped in the desert', 'People in the city of Kufa, in Iraq, wrote to say that they’d rise up for him. He set out from Mecca with his family and a small group of friends. But Yazid’s governor had crushed the plan. Thousands of soldiers stopped them at Karbala, and cut them off from the River Euphrates. For three days they had no water, not even for the children.'],
      ['The death of Husayn', 'The night before, Husayn told his companions that they were free to go. They stayed. The next day, about 70 of them fought one after another and were killed. His baby son was shot with an arrow in his arms. Husayn died last. His sister Zaynab was taken to Damascus with the other women and children, and spoke out against Yazid to his face.'],
    ],
    fits: 'Those who followed the family of Ali became the Shia, and the others the Sunni. That split had begun as an argument about leadership. Karbala made it one of faith and grief. Shia Muslims mourn on that day, Ashura, every year, and millions walk to his shrine 40 days later.',
  },
  manzikert: {
    when: '26 August 1071', where: 'Eastern Turkey', who: 'The Seljuk Turks against the Byzantine Empire', won: 'The Seljuks',
    text: 'The Seljuk Turks, led by Sultan Alp Arslan, beat the Byzantine Empire in what is now eastern Turkey, and captured its emperor. After it Turks began to settle in the land that is now Turkey.',
    stories: [
      ['The Seljuk Turks raid the empire', 'The Byzantine Empire was what was left of the Roman Empire, ruled from Constantinople. Its people were Christians and spoke Greek. The Seljuks had come out of central Asia, become Muslims, and taken Persia and Baghdad. Bands of them were raiding deep into the empire. The emperor, Romanos Diogenes, was a soldier who had married the widow of the last one, and had many enemies at court. He marched east to settle it.'],
      ['The emperor is betrayed and captured', 'Romanos had sent about half of his army elsewhere, and it never came back. On 26 August 1071 he advanced all day while the Turks fell back in front of him, shooting arrows from horseback. At dusk he turned round to go back to camp. Some of his men thought that it was a retreat. Andronikos Doukas, who commanded the soldiers at the back and hated Romanos, marched away. The Turks closed in.'],
      ['The sultan lets the emperor go', 'Romanos was brought to the sultan covered in blood and dust. Alp Arslan put his foot on his neck, then helped him up, and asked what he’d have done if it had been the other way round. “Perhaps kill you,” said Romanos. “My punishment is heavier,” said the sultan. “I forgive you, and set you free.”'],
    ],
    fits: 'Romanos’s own side was less kind. He was blinded, and died. While Byzantine lords fought over the throne, Turks settled in the empty lands. In 1095 a later emperor asked the Pope for soldiers to help, and the Pope called for a great holy war to capture Jerusalem, the First Crusade.',
  },
  hattin: {
    when: '3 and 4 July 1187', where: 'Near the Sea of Galilee', who: 'Saladin against the Kingdom of Jerusalem', won: 'Saladin',
    text: 'Saladin, the Muslim ruler of Egypt and Syria, destroyed the army of the Crusader kingdom of Jerusalem, near the Sea of Galilee.',
    stories: [
      ['Saladin and the Crusader states', 'Christian armies from Europe had taken Jerusalem in 1099, on the First Crusade, and set up small countries along the coast. They had lasted because the Muslims round them were divided. Saladin, a Kurdish general, brought Egypt and Syria together. There was a truce, until a Crusader lord, Reynald of Châtillon, attacked a Muslim caravan. Saladin swore to kill him with his own hands.'],
      ['The Crusaders march without water', 'Saladin attacked the town of Tiberias to draw out the Crusaders. Their king, Guy of Lusignan, was camped by good springs. Wise men told him to stay there. He listened to others, and on 3 July 1187 marched 20,000 people out across dry hills in the heat. They didn’t reach the lake. That night they could see it shining, and Saladin’s men poured water on the ground in front of them.'],
      ['The Crusaders are defeated', 'In the morning the Muslims set fire to the dry grass. Knights died of thirst and heat in their armour. Guy’s red tent went down on the hill called the Horns of Hattin. Saladin gave the king a cup of iced water, which meant that he was safe. Then he killed Reynald himself, as he’d sworn.'],
    ],
    fits: 'There was hardly anyone left to defend the towns. Jerusalem gave in that October, and Saladin, unlike the Crusaders in 1099, let the people buy their freedom and leave. The news is said to have killed the Pope. Richard the Lionheart came on the Third Crusade to win the city back, and couldn’t.',
  },
  tenochtitlan: {
    when: '26 May to 13 August 1521', where: 'Mexico City', who: 'Spain and its allies against the Aztecs', won: 'Spain and its allies',
    text: 'Hernán Cortés, a Spanish adventurer, and many thousands of local allies took the capital of the Aztec Empire, where Mexico City is now.',
    stories: [
      ['The Spanish enter the Aztec capital', 'Tenochtitlan was built on islands, joined to the shore by long causeways. With 200,000 people or more, it was bigger than any city in Spain. Its rulers took tribute, and people for sacrifice, from their neighbours, who hated them. In 1519 Cortés landed with about 500 men, horses and guns. The emperor, Moctezuma, let him in, and he took Moctezuma prisoner in his own palace.'],
      ['The Spanish are driven out', 'The Spanish killed hundreds of nobles at a festival, and the city rose. Moctezuma was killed, by a stone from his own people, the Spanish said. On 30 June 1520 they crept out in the dark. They were seen, and many drowned in the lake, weighed down with stolen gold.'],
      ['Disease and a siege destroy the city', 'Then smallpox arrived. Nobody in America had ever met it, and it killed a huge part of the city. Cortés came back in May 1521 with new ships for the lake, and with warriors from Tlaxcala, the Aztecs’ old enemies, who made up nearly all of his army. He cut off the food and water. The city fought for almost three months, house by house. On 13 August the last emperor, Cuauhtémoc, was caught in a canoe.'],
    ],
    fits: 'The Spanish pulled the temples down and built their own city on top. They ruled Mexico for 300 years. War, hard labour and above all disease killed perhaps nine out of ten of its people in the first century. Eleven years later another Spaniard, Francisco Pizarro, began to conquer the Inca Empire in Peru.',
  },
  panipat: {
    when: '21 April 1526', where: 'North of Delhi', who: 'Babur against the Sultan of Delhi', won: 'Babur',
    text: 'Babur, a prince from central Asia, beat the Sultan of Delhi with the help of guns, and founded the Mughal Empire in India.',
    stories: [
      ['Babur, a prince without a kingdom', 'Babur was descended from two great conquerors, Genghis Khan and Timur. He became ruler of a small valley in what is now Uzbekistan at 11, and spent his youth winning and losing the city of Samarkand. He settled for Kabul, and then looked south. The Sultan of Delhi, Ibrahim Lodi, was so harsh that his own relations asked Babur to come. He also kept a diary, one of the most honest that any ruler has left.'],
      ['Guns against elephants', 'On 21 April 1526 he had about 12,000 men. The sultan had perhaps 100,000, with up to a thousand elephants. Babur tied 700 carts together with ropes, and put his guns and cannon behind them. Hardly anyone in India had seen such weapons. When the sultan’s army attacked in a crowded mass, Babur’s horsemen went round both sides and shot at it from behind. The noise sent the elephants back through their own men. By noon the sultan and thousands of others were dead.'],
    ],
    fits: 'Babur didn’t think much of India at first: he missed good melons and cold water. But his family ruled most of it for 200 years, and in name until 1857. His grandson Akbar was one of its greatest rulers, after winning a second battle at Panipat. Akbar’s grandson Shah Jahan built the Taj Mahal.',
    know: ['He gave his eldest son the huge diamond that is thought to be the Koh-i-Noor.'],
  },
  cajamarca: {
    when: '16 November 1532', where: 'Northern Peru', who: 'Spain against the Inca Empire', won: 'Spain',
    text: 'Francisco Pizarro, with 168 Spaniards, captured Atahualpa, the emperor of the Incas, in the middle of his own army. It was the beginning of the end for the biggest empire in the Americas.',
    stories: [
      ['The Incas have just fought a civil war', 'The Inca Empire ran for 2,500 miles down the Andes, and was held together by roads and runners. Smallpox, spreading ahead of the Spanish, had probably killed the last emperor. His sons Huáscar and Atahualpa then fought a civil war. Atahualpa had just won, and was resting at Cajamarca with about 80,000 men, when he heard of some strangers with beards. He was curious, and not afraid.'],
      ['Atahualpa comes to meet the Spanish', 'Pizarro invited him to the town square on 16 November 1532. His men were hiding in the buildings round it, some so frightened that they wet themselves. Atahualpa came in the evening, carried on a throne, with thousands of unarmed men in fine clothes. A friar told him about Christianity and handed him a book. He had never seen one. He held it to his ear, and threw it on the ground.'],
      ['Atahualpa is captured', 'A cannon went off, and horsemen charged out. The Incas had never seen horses. They were so crushed that they broke down a wall. Thousands were killed in two hours, without a single Spaniard dead. Pizarro pulled Atahualpa from his throne himself.'],
    ],
    fits: 'Atahualpa offered to fill a room with gold and two more with silver, and did. Then the Spanish killed him anyway. They took the capital, Cusco, a year later. Pizarro was murdered by other Spaniards in 1541, and the last Inca ruler was executed in 1572. Silver from the Andes made Spain the richest country in Europe.',
  },
  sekigahara: {
    when: '21 October 1600', where: 'Central Japan', who: 'Tokugawa Ieyasu against Ishida Mitsunari', won: 'Tokugawa Ieyasu',
    text: 'Tokugawa Ieyasu beat a group of rival lords in a misty valley in central Japan. It made his family the rulers of the country for more than 250 years.',
    stories: [
      ['Who would rule Japan?', 'Japan had been torn apart by war for over a century. Toyotomi Hideyoshi, who was born a peasant, had brought it together. When he died in 1598 his son was five. He had made five great lords swear to protect the boy. The strongest was Ieyasu, who began to act as if he were in charge. Ishida Mitsunari, one of Hideyoshi’s officials, gathered lords from the west against him.'],
      ['The armies meet in the fog', 'On 21 October 1600 the two armies, perhaps 160,000 men in all, met in the narrow valley of Sekigahara. The fog was so thick that they almost walked into each other. Mitsunari held the better ground, and by late morning seemed to be winning.'],
      ['Kobayakawa changes sides', 'On a hill above sat Kobayakawa Hideaki, aged 18, with 15,000 men. He was on Mitsunari’s side, but had promised Ieyasu in secret that he’d change over. Now he couldn’t make up his mind. Ieyasu is said to have had his guns fire at him to wake him up. He charged down on his own side, and others did the same. By two in the afternoon it was over.'],
    ],
    fits: 'Ieyasu became shogun, or military ruler, in 1603, and moved the government to a fishing town called Edo, now Tokyo. The emperor stayed in Kyoto with no power. The Tokugawa shut Japan off from nearly all foreigners. It was peaceful until American warships arrived in 1853, and lords from the west, whose families had lost at Sekigahara, helped to bring them down in 1868.',
    know: ['The novel and series Shōgun is based on these events.'],
  },
  plassey: {
    when: '23 June 1757', where: 'West Bengal, in India', who: 'The British East India Company against the Nawab of Bengal', won: 'The East India Company',
    text: 'Robert Clive, of the British East India Company, beat the ruler of Bengal, mostly by paying his generals not to fight. It was the start of British rule in India.',
    stories: [
      ['The British and the ruler of Bengal quarrel', 'The East India Company was a business. It had come to India to buy cloth and spices, and had forts and soldiers to protect its trade. The French had a company too. Siraj ud-Daulah, the young Nawab, or ruler, of Bengal, the richest part of India, was angry that the British were building up their fort without asking. In 1756 he took Calcutta. Prisoners were shut in a tiny cell, the Black Hole, and many suffocated.'],
      ['Clive’s secret agreement', 'Clive, once a clerk and now a colonel, took the city back. Then he made a secret agreement with Mir Jafar, one of the Nawab’s own generals, who would be made Nawab instead. Rich bankers in Bengal helped to arrange it.'],
      ['Rain decides the battle', 'On 23 June 1757 Clive had 3,000 men, most of them Indian, by a mango grove. The Nawab had about 50,000. At midday it poured. The British put covers over their gunpowder and the Nawab’s men didn’t. Thinking that Clive’s guns were useless too, they charged, and were shot down. Mir Jafar and his troops just watched. The Nawab fled on a camel, and was murdered days later.'],
    ],
    fits: 'Clive lost about 22 men, and went home one of the richest people in Britain. Mir Jafar was a puppet, and his name still means traitor in Bengal. The Company took the taxes of Bengal, and used them to pay for more soldiers. In 1770 a third of the people there may have died in a famine. A century later it governed most of India, until the great rising of 1857.',
  },
  quebec: {
    when: '13 September 1759', where: 'Just outside Quebec City, in Canada', who: 'Britain against France', won: 'Britain',
    text: 'General James Wolfe took Quebec, the capital of French Canada, for the British. Both he and the French general, the Marquis de Montcalm, were killed.',
    stories: [
      ['Britain and France fight for Canada', 'Britain and France were fighting the Seven Years’ War in Europe, India and America. France held Canada and the Mississippi. The British plan was to sail up the St Lawrence and take Quebec, which stood on a cliff above the river. Wolfe was 32, thin, ill and odd. When someone said that he was mad, George II answered: “Mad, is he? Then I hope he will bite some of my other generals.”'],
      ['Wolfe’s soldiers climb the cliff', 'All summer he failed to draw Montcalm out. The river would soon freeze, and the fleet would have to leave. On the night of 12 September his men drifted down the river in boats. When a sentry called out, an officer who spoke French answered. They climbed a steep path 50 metres up. At dawn some 4,400 of them were lined up on a farmer’s field called the Plains of Abraham.'],
      ['A battle of fifteen minutes', 'Montcalm didn’t wait for more troops. The French ran forward, firing too soon. The British held their fire until they were about 40 yards away, then shot together, and it was almost over. Wolfe was hit three times, heard that the French were running, and said: “Now, God be praised, I will die in peace.” Montcalm died the next morning.'],
    ],
    fits: 'Montreal gave in the next year, and in 1763 France handed over Canada. Without the French to fear, the American colonists no longer needed British soldiers, and soon didn’t want to pay for them. Quebec has kept its language, and its number plates say “Je me souviens”, I remember.',
  },
  'bunker-hill': {
    when: '17 June 1775', where: 'Boston, Massachusetts', who: 'Britain against the American colonies', won: 'Britain',
    text: 'American rebels, most of them farmers, stood up to the British army on a hill beside Boston. They lost the hill, but killed or wounded so many that it felt like a victory.',
    stories: [
      ['The American Revolution begins', 'For ten years Britain had been trying to tax its 13 American colonies, which had no say in Parliament. In April 1775 British soldiers went to seize some guns at Concord, and shots were fired at Lexington. Thousands of local men then surrounded the British in Boston. On the night of 16 June about 1,000 of them built a fort of earth on a hill across the water. They’d been told to use Bunker Hill, but chose Breed’s Hill, which was closer.'],
      ['Three attacks on the hill', 'General Howe decided to walk straight up and take it. His men, in red coats with heavy packs, marched through long grass in the sun. The Americans were short of gunpowder. An officer is said to have told them: “Don’t fire until you see the whites of their eyes.” Twice the British were shot down in rows. The third time the Americans had nothing left, and used their guns as clubs.'],
    ],
    fits: 'Britain lost over 1,000 men killed or wounded out of about 2,400, and the Americans about 450. “A dear bought victory,” said one British general, “another such would have ruined us.” There could be no quick peace now. George Washington arrived two weeks later to take over the army, and the next year the colonies declared that they were independent.',
  },
  saratoga: {
    when: '19 September and 7 October 1777', where: 'New York state', who: 'The United States against Britain', won: 'The United States',
    text: 'A whole British army, under General John Burgoyne, had to surrender to the Americans in the woods of New York. The victory persuaded France to help the Americans, and is often called the turning point of the war.',
    stories: [
      ['Burgoyne’s plan to divide the Americans', 'It was the third year of the American War of Independence. Burgoyne, a playwright and gambler known as Gentleman Johnny, had a plan. He’d march south from Canada to Albany. General Howe would come up from New York to meet him, and the rebels would be cut in two. But Howe went off to take Philadelphia, and nobody in London made sure that he knew.'],
      ['The British struggle through the forest', 'Burgoyne’s army dragged 138 cannon, and 30 carts of his own things, with silver and champagne. The Americans cut down trees across the track, and some days it moved one mile. Food ran out. More and more local men came to join the rebels, led by General Horatio Gates.'],
      ['Benedict Arnold leads the attack', 'Two battles were fought on the same farm. In the first, on 19 September, the British held the ground but lost 600 men. On 7 October they tried again. Benedict Arnold had been sent to his tent after a row with Gates. He rode out without permission, led the charge that broke them, and was shot in the leg. Ten days later Burgoyne gave up, with nearly 6,000 men.'],
    ],
    fits: 'The French king had been sending the Americans guns in secret. Now he declared war on Britain, and later sent the army and fleet that won at Yorktown. Gates got the credit. Arnold, bitter and in debt, tried in 1780 to sell the fort at West Point to the British. In America his name means traitor. At Saratoga there’s a monument to his boot, and it does not give his name.',
  },
  yorktown: {
    when: '28 September to 19 October 1781', where: 'Virginia', who: 'The United States and France against Britain', won: 'The United States and France',
    text: 'George Washington’s Americans and their French allies trapped a British army against the sea, in Virginia. It was the last big battle of the American War of Independence.',
    stories: [
      ['Washington marches south', 'After six years of war both sides were tired. The British general, Lord Cornwallis, had marched through the south winning battles and losing men. He stopped at Yorktown, on Chesapeake Bay, to wait for the navy. Washington was near New York with the French general Rochambeau. When he heard that a French fleet was coming to the bay, he lit fires and built bread ovens to make the British think that he was staying. Then he marched 400 miles south.'],
      ['The British are cut off', 'On 5 September 1781 the French fleet under Admiral de Grasse drove off the British one. Now Cornwallis couldn’t be saved. About 17,000 men closed in on his 8,000 or so. The siege guns fired day and night, and Washington lit the first American one himself. On 14 October Alexander Hamilton led a charge in the dark to take one of the last two forts.'],
      ['The British surrender', 'Cornwallis asked for terms on 17 October. Two days later his men marched out between the French and Americans. He said that he was ill, and sent his deputy, who tried to give the sword to Rochambeau. The Frenchman pointed to Washington.'],
    ],
    fits: 'In London the prime minister, Lord North, cried: “Oh God! It is all over!” Peace was signed in Paris in 1783, and Britain accepted the United States. Washington went home to his farm, and became the first president in 1789. The war had ruined the French king’s finances. That same year his own people rose against him.',
  },
  nile: {
    when: '1 to 3 August 1798', where: 'Aboukir Bay, in Egypt', who: 'Britain against France', won: 'Britain',
    text: 'Horatio Nelson found the French fleet at anchor on the coast of Egypt, and destroyed it. It left Napoleon and his army cut off in the desert.',
    stories: [
      ['Nelson looks for the French fleet', 'Britain and revolutionary France had been at war for five years. Napoleon, who was 28 and not yet the ruler of France, took 35,000 men to conquer Egypt and threaten Britain’s trade with India. Nelson hunted him up and down the Mediterranean for two months. On one foggy night the fleets passed so close that the French heard British bells. Napoleon landed, and beat the Egyptians near the Pyramids.'],
      ['Nelson attacks from both sides', 'On the afternoon of 1 August 1798 Nelson found the 13 big French ships in Aboukir Bay, in a line close to the shore. Many of the sailors were on land, digging wells. Everyone expected him to wait until morning. He attacked at once. Captain Foley saw that there was just room to get between the French and the beach, where they hadn’t even got their guns ready. So they were hit from both sides.'],
      ['The French flagship explodes', 'Nelson was wounded in the head and thought that he was dying. At about ten at night the huge French flagship caught fire and blew up. It was heard 15 miles away or more, and for some minutes nobody fired a shot. By the next day only two of the 13 had escaped.'],
    ],
    fits: 'Napoleon left his army behind a year later, slipped home and took power in France. His scholars stayed, and gave the world the Rosetta Stone, the key to reading ancient Egyptian. The British took it, and it’s in the British Museum. Nelson met Emma Hamilton in Naples on his way home. Seven years later he beat the French again at Trafalgar, and was killed there.',
    know: ['The poem that begins “The boy stood on the burning deck” is about a captain’s son on the French flagship, L’Orient.'],
  },
  'new-orleans': {
    when: '8 January 1815', where: 'Louisiana', who: 'The United States against Britain', won: 'The United States',
    text: 'Andrew Jackson, with an army of soldiers, townspeople, pirates and others, beat a British attack on the city of New Orleans. The war was already over, but nobody there knew.',
    stories: [
      ['Why Britain and the United States were at war', 'The United States had declared war on Britain, which was busy fighting Napoleon and had been stopping American ships and forcing their sailors into its navy. In 1814 the British burned the White House. The two sides signed a peace treaty in Ghent, in Belgium, on Christmas Eve. A letter took weeks to cross the Atlantic. Meanwhile a British force was landing in the swamps of Louisiana.'],
      ['Jackson’s mixed army', 'Jackson, a tough lawyer and planter from Tennessee, had about 4,500 men. There were regular soldiers, frontiersmen with long rifles, free Black men, Choctaw warriors, and the pirates of Jean Lafitte, whom the British had tried to hire. They built a wall of mud beside a canal, with the Mississippi on one side and a swamp on the other.'],
      ['The British attack fails', 'On 8 January 1815 General Pakenham, a brother-in-law of the Duke of Wellington, sent his men across open fields in the mist. It lifted. The ladders to climb the wall had been forgotten. Pakenham was killed riding forward to rally them. The British lost about 2,000 men, and the Americans, on that side of the river, about 13 dead.'],
    ],
    fits: 'The treaty put everything back as it had been before. But Americans heard the news of the victory and the peace at almost the same time, and felt that they had won. Jackson became president in 1829. He forced the Choctaw and other peoples who had fought beside him off their land, on the Trail of Tears.',
  },
  ayacucho: {
    when: '9 December 1824', where: 'High in the Andes of Peru', who: 'Peru and Gran Colombia against Spain', won: 'Peru and Gran Colombia',
    text: 'Antonio José de Sucre, a 29-year-old general from Venezuela, beat the last big Spanish army in South America, high in the mountains of Peru.',
    stories: [
      ['Simón Bolívar and the fight for freedom', 'Spain had ruled most of South America for almost 300 years. When Napoleon took over Spain in 1808, people in the colonies began to govern themselves, and then to fight for freedom. In the north the leader was Simón Bolívar, who freed what are now Colombia, Venezuela and Ecuador. José de San Martín did the same in Argentina and Chile. Only Peru was left, with its silver, and a Spanish army in the Andes. Bolívar left Sucre, his best friend among the generals, to deal with it.'],
      ['The battle in the mountains', 'On 9 December 1824 the armies faced each other on a plain at 3,300 metres. Many had relations on the other side. Before the battle about 50 men from each side met between the lines to say goodbye. The Spanish, with 7,000 or more against 6,000, had to come down a steep hill. General Córdova, aged 25, got off his horse, said that he wanted no way of escaping, and led the charge before they could form up. The viceroy, the king’s governor, was wounded and captured.'],
    ],
    fits: 'Fourteen Spanish generals signed the surrender. Bolívar is said to have danced round the room when the news came. The next year a new country was named after him, Bolivia, and Sucre was its first real president. Bolívar had hoped for one great nation. It broke up, Sucre was murdered in 1830, and Bolívar died that year, saying that everyone who served the revolution had ploughed the sea, which meant that their work had been useless.',
  },
  alamo: {
    when: '23 February to 6 March 1836', where: 'San Antonio, Texas', who: 'Mexico against Texan rebels', won: 'Mexico',
    text: 'About 200 rebels, fighting for Texas to break away from Mexico, held an old church mission for 13 days against a Mexican army. Nearly all of them were killed.',
    stories: [
      ['Why Texas rebelled against Mexico', 'Texas was part of Mexico, which had invited settlers from the United States to live there. Soon they outnumbered the Mexicans. They didn’t like the laws, among them a ban on slavery. When General Antonio López de Santa Anna made himself dictator, they rebelled, along with some Mexicans who lived there. In December 1835 they took San Antonio, and its mission, the Alamo.'],
      ['Santa Anna surrounds the Alamo', 'Santa Anna arrived on 23 February with an army that grew to over 2,000. He raised a red flag, which meant no mercy. The commander, William Travis, who was 26, wrote for help “to the people of Texas and all Americans in the world”, and only 32 men came. In the legend he drew a line in the sand with his sword and asked those who’d stay to cross it. Jim Bowie, famous for his knife, was ill in bed and had his cot carried over.'],
      ['The final attack', 'Before dawn on 6 March the Mexicans attacked from every side. The third time they got over the wall. Davy Crockett, a hunter and former congressman from Tennessee, was killed, either fighting or just after he was captured. Santa Anna let the women, the children and an enslaved man called Joe go, to tell the story.'],
    ],
    fits: 'Six weeks later Sam Houston’s Texans caught Santa Anna’s army having its afternoon rest at San Jacinto. Shouting “Remember the Alamo!”, they won in 18 minutes, and captured him. Texas was a country until it joined the United States in 1845. That led to a war in which Mexico lost half its land, including California.',
  },
  gettysburg: {
    when: '1 to 3 July 1863', where: 'Pennsylvania', who: 'The Union against the Confederacy', won: 'The Union',
    text: 'The Union army, from the northern states, beat the Confederates, from the South, in Pennsylvania. It was the biggest battle ever fought in North America, and a turning point of the American Civil War.',
    stories: [
      ['Lee marches into the North', 'Eleven southern states had left the United States, because they were afraid that President Abraham Lincoln would end slavery. Their best general was Robert E. Lee. He had been winning in Virginia with fewer men, and in June 1863 he marched into the North. One big victory there might make people give up. The two armies ran into each other at a small town, by accident.'],
      ['Two days of fighting on the hills', 'On 1 July the Confederates drove the Union troops back through the streets, on to a line of hills. The Union commander, George Meade, had been in the job for three days. The next day Lee attacked both ends of the line. On a hill called Little Round Top, Joshua Chamberlain, a professor from Maine, and his men ran out of bullets. He ordered them to charge with bayonets, and it worked.'],
      ['Pickett’s Charge fails', 'On the third day Lee sent about 12,500 men across nearly a mile of open fields, at the centre. A few got over the wall. Half didn’t come back. Lee rode out to meet them, saying: “It is all my fault.”'],
    ],
    fits: 'About 50,000 men were killed, wounded or missing. The next day Vicksburg, on the Mississippi, fell to the Union as well, and the South was cut in two, though the war went on for nearly two years. That November Lincoln came to open the cemetery. He spoke for two minutes, and ended with “government of the people, by the people, for the people”.',
  },
  'little-bighorn': {
    when: '25 and 26 June 1876', where: 'Montana', who: 'Lakota, Cheyenne and Arapaho against the US army', won: 'The Lakota, Cheyenne and Arapaho',
    text: 'Lakota, Cheyenne and Arapaho warriors wiped out George Custer and all the soldiers with him, beside a river in Montana. It’s often called Custer’s Last Stand.',
    stories: [
      ['Gold is found on Lakota land', 'A treaty of 1868 had promised the Lakota that the Black Hills, which were holy to them, would always be theirs. In 1874 Custer led an army trip there, and found gold. Miners poured in. The government tried to buy the hills, and then ordered all Lakota on to reservations by the end of January 1876. Sitting Bull, a holy man, and Crazy Horse, a war leader, stayed out. In a vision Sitting Bull saw soldiers falling into his camp upside down.'],
      ['Custer finds the camp', 'Custer was famous for his long hair and his charges in the Civil War. His scouts, from the Crow people, warned him that it was the biggest camp they had ever seen: about 7,000 people. He was afraid only that they’d get away. On 25 June he split his 600 or so men and attacked without waiting for the rest of the army.'],
      ['Custer and his men are killed', 'Major Reno’s group was driven back across the river. Custer went round to the north with about 210 men. Nobody on his side lived to say what happened. Warriors, some with better guns than the soldiers, said that it took about as long as a hungry man takes to eat his dinner.'],
    ],
    fits: 'The news reached the east just as the United States was celebrating its hundredth birthday. It was a victory that cost the winners everything. The army came back in force, the Black Hills were taken, and Crazy Horse gave himself up the next year and was killed. In 1980 the Supreme Court said that the hills had been stolen. The Lakota have refused the money.',
  },
  isandlwana: {
    when: '22 January 1879', where: 'KwaZulu-Natal, South Africa', who: 'The Zulu kingdom against Britain', won: 'The Zulus',
    text: 'A Zulu army of about 20,000 destroyed a British camp in southern Africa. It was one of the worst defeats that a modern army has had from soldiers armed mostly with spears.',
    stories: [
      ['Britain forces a war on the Zulus', 'The Zulu kingdom, next to the British colony of Natal, was strong and independent. Sir Henry Bartle Frere, the British governor in the Cape, wanted all of southern Africa under British rule. Without permission from London, he sent the king, Cetshwayo, demands that he couldn’t possibly accept. In January 1879 Lord Chelmsford led an army over the border.'],
      ['The British find the Zulu army', 'Chelmsford camped below a rocky hill, Isandlwana, and didn’t bother to build defences. Then he took half his men off to look for the Zulus. On 22 January some British scouts chased a few herdsmen up to the edge of a valley, and looked down. The whole Zulu army was sitting there in silence.'],
      ['The Zulus surround the camp', 'The Zulus attacked as they always did: a chest in the middle, and two horns that ran out to surround the enemy. The British rifles held them for a time, but the line was too long and bullets couldn’t be brought up fast enough. The sun went dark in an eclipse. More than 1,300 men on the British side were killed, nearly half of them Africans, and at least 1,000 Zulus.'],
    ],
    fits: '“I can’t understand it,” said Chelmsford. “I left a thousand men there.” Some of the Zulus went on that night to attack the post at Rorke’s Drift. Cetshwayo had only wanted to defend his country, but Britain couldn’t let it go. A bigger army came back, burned his capital in July, and broke up the kingdom.',
  },
  'rorkes-drift': {
    when: '22 and 23 January 1879', where: 'KwaZulu-Natal, South Africa', who: 'Britain against the Zulu kingdom', won: 'Britain',
    text: 'About 150 British and colonial soldiers held a small mission station against between 3,000 and 4,000 Zulu warriors, through a whole night. It was the same day as the disaster at Isandlwana, ten miles away.',
    stories: [
      ['News of the Zulu army arrives', 'Rorke’s Drift was a store and a hospital, beside a crossing on the river between Natal and the Zulu kingdom. In charge was Lieutenant John Chard, an engineer who had come to mend a boat. With him was Lieutenant Gonville Bromhead, who was rather deaf. In the afternoon two men galloped up to say that the main camp had been wiped out, and the Zulus were coming. With wounded men in carts, they couldn’t outrun them.'],
      ['A wall of maize sacks and biscuit boxes', 'The soldiers had about an hour and a half. They built a wall out of heavy sacks of maize and boxes of biscuits. The Zulus came in at about half past four. They set fire to the thatched roof of the hospital. Private Henry Hook and others hacked holes through the inside walls and dragged the patients from room to room.'],
      ['The Zulus leave at dawn', 'The soldiers fell back to a last small space. The fighting went on until after midnight, much of it hand to hand. At dawn the Zulus had gone, leaving hundreds of dead. Seventeen of the defenders died. Wounded Zulus were killed afterwards, which wasn’t talked about at the time.'],
    ],
    fits: 'The Zulu king, Cetshwayo, had told his men not to cross into Natal, and those who did had missed the main battle. The British government made as much of the story as it could, to cover up Isandlwana. Eleven Victoria Crosses were given. The film Zulu, from 1964, made it famous again, and made Michael Caine a star.',
  },
  adwa: {
    when: '1 March 1896', where: 'Northern Ethiopia', who: 'Ethiopia against Italy', won: 'Ethiopia',
    text: 'Menelik II, Emperor of Ethiopia, beat an Italian army in the mountains of the north. It kept his country free when almost all the rest of Africa was being taken over by Europeans.',
    stories: [
      ['A treaty with two different meanings', 'Italy was a new country, and wanted colonies like its neighbours. It had taken Eritrea, on the Red Sea. In 1889 it signed a treaty with Menelik. The version in his language, Amharic, said that he could use Italy to speak to other countries. The one in Italian said that he had to, which made Ethiopia an Italian protectorate. When he found out, he tore it up. His wife, Empress Taytu, is said to have told the Italians that she’d rather have war.'],
      ['Ethiopia’s lords join together', 'Menelik called on everyone to come, and lords who had been rivals did. He had been buying modern rifles for years, some of them from Italy. About 100,000 people marched north. The Italian general, Baratieri, had some 15,000 men, short of food. He wanted to wait. The prime minister in Rome sent a telegram that called him a coward.'],
      ['The Italians get lost in the dark', 'Baratieri attacked in the night of 29 February 1896. The maps were wrong, and his columns got separated in the hills. In the morning each was surrounded and beaten in turn. Taytu brought up her own troops, and organised water for the soldiers. About 7,000 men on the Italian side were killed.'],
    ],
    fits: 'The government in Rome fell, and Italy accepted that Ethiopia was independent. For Black people all over the world it was a sign of hope, and many African countries later used Ethiopia’s green, yellow and red in their flags. In 1935 the dictator Mussolini invaded it for revenge, with poison gas. The emperor, Haile Selassie, was back within six years.',
  },
  omdurman: {
    when: '2 September 1898', where: 'Across the Nile from Khartoum, in Sudan', who: 'Britain and Egypt against the Mahdists', won: 'Britain and Egypt',
    text: 'A British and Egyptian army under Herbert Kitchener destroyed the army of the Mahdist state in Sudan, with machine guns against spears and old rifles.',
    stories: [
      ['Why Britain attacked Sudan', 'In the 1880s a religious leader who called himself the Mahdi, the guided one, had led the people of Sudan against their Egyptian rulers. In 1885 his men took Khartoum, and killed the British general Charles Gordon, who became a hero at home. The Mahdi died soon after. His follower, the Khalifa, ruled from Omdurman, across the river. By 1896 Britain, which controlled Egypt, was worried that France would get to the Nile first.'],
      ['A railway across the desert', 'Kitchener was an engineer, cold and careful. He built a railway nearly 400 miles across the desert to carry his army and take gunboats in pieces. By 1 September 1898 he was outside Omdurman with 26,000 men.'],
      ['Machine guns against spears', 'The next day about 50,000 men charged at him over open sand, in white robes with flags. Maxim guns could fire 600 bullets a minute. Hardly any of the attackers got within 300 yards. “It was not a battle, but an execution,” wrote a reporter. Around 12,000 of them were killed, and fewer than 50 on Kitchener’s side.'],
    ],
    fits: 'Kitchener had the Mahdi’s tomb blown up. He then went on up the Nile to Fashoda, where a few French soldiers had raised their flag, and the two countries nearly went to war. Britain ran Sudan until 1956. In 1914 it was Kitchener’s face on the poster that said “Your country needs you”. By then both sides had machine guns.',
    know: ['Winston Churchill, aged 23, rode there in one of the last great cavalry charges.'],
  },
  tsushima: {
    when: '27 and 28 May 1905', where: 'Between Japan and Korea', who: 'Japan against Russia', won: 'Japan',
    text: 'Admiral Togo of Japan destroyed a Russian fleet that had sailed most of the way round the world, in the strait between Japan and Korea.',
    stories: [
      ['Japan and Russia go to war', 'Japan had shut itself off until the 1850s, and then copied Western armies, factories and schools at great speed. Both Japan and Russia wanted Korea and Manchuria. In February 1904 Japan attacked the Russian base at Port Arthur without warning, and bottled up the Pacific fleet. Tsar Nicholas II sent his Baltic fleet to save it.'],
      ['The Russian fleet sails round the world', 'Admiral Rozhestvensky’s ships had 18,000 miles to go. In the North Sea his nervous gunners fired on fishing boats from Hull, thinking that they were Japanese, and Britain nearly went to war. It wouldn’t let them have coal in its ports either, and the biggest ships had to go round Africa. They took seven months, with coal piled on the decks and the bottoms thick with weed. Port Arthur had surrendered long before.'],
      ['Togo destroys the fleet', 'On 27 May 1905 a Japanese ship spotted them in the mist, because a hospital ship had its lights on. Togo’s battleships were faster and his gunners had practised for months. He turned his whole line across the front of the Russians. Within an hour the first Russian battleship had sunk. By the next day 21 ships were sunk and others captured. About 5,000 Russians died, and 117 Japanese.'],
    ],
    fits: 'Russia made peace that autumn, with the American president Theodore Roosevelt in the middle. The defeat set off a revolution at home, a warning of the one in 1917. All over Asia people saw that a European power could be beaten. Japan took Korea in 1910, and grew so confident that in 1941 it attacked the United States at Pearl Harbor.',
  },
  'pearl-harbor': {
    when: '7 December 1941', where: 'Hawaii', who: 'Japan against the United States', won: 'Japan',
    text: 'Japan attacked the American Pacific fleet in Hawaii without warning, on a Sunday morning. It brought the United States into the Second World War.',
    stories: [
      ['Why Japan attacked', 'Japan had been trying to conquer China since 1937. In 1941 the United States, which sold it most of its oil, stopped. Japan could give up, or take the oil and rubber of south-east Asia from the British and Dutch. The American fleet could stop that. Admiral Yamamoto, who had studied at Harvard, planned to destroy it first. He said that he could run wild for six months, and promised nothing after that.'],
      ['The planes arrive on a Sunday morning', 'Six aircraft carriers crossed the north Pacific without using their radios. At about seven on 7 December a new radar station in Hawaii saw a big group of planes, and was told not to worry. Just before eight the first of 353 arrived. “Air raid Pearl Harbor. This is no drill,” said the message.'],
      ['The damage to the American fleet', 'A bomb went through the deck of the battleship USS Arizona into its ammunition, and 1,177 men died. All eight battleships were hit and four sank. In about two hours 2,403 Americans were killed. But the oil tanks and repair yards weren’t touched, and the three aircraft carriers were away at sea.'],
    ],
    fits: 'Japan attacked the Philippines, Hong Kong and Malaya within hours. President Franklin Roosevelt called it “a date which will live in infamy”, and Congress declared war. Four days later Hitler declared war on the United States too. Churchill wrote that he went to bed that night “and slept the sleep of the saved”. Within months over 100,000 Japanese Americans had been locked up in camps.',
    know: ['The Arizona still lies in the harbour, leaking a little oil every day.'],
  },
  singapore: {
    when: '8 to 15 February 1942', where: 'Singapore', who: 'Japan against Britain, Australia and India', won: 'Japan',
    text: 'Japan captured Singapore, Britain’s great base in the Far East, and about 80,000 men. It was the biggest surrender in British history.',
    stories: [
      ['Britain’s base in the Far East', 'Singapore was an island at the tip of Malaya, which had much of the world’s rubber and tin. Britain had spent a fortune on its naval base. It counted on sending a fleet if there was trouble. But the war with Germany had taken the ships. Two that did come, the Prince of Wales and the Repulse, were sunk from the air three days after Pearl Harbor.'],
      ['The Japanese come down through Malaya', 'General Yamashita landed in the north of Malaya and came down 600 miles in under ten weeks. Many of his men rode bicycles, and when the tyres burst they went on without. They kept landing behind the British, Indian and Australian troops, who thought that they were facing far more men than they were.'],
      ['The British surrender', 'On the night of 8 February 1942 they crossed the narrow strait. General Percival had spread his men out along 70 miles of coast. Within a week the Japanese had the water supply, and a million people were crammed in the city. Yamashita was nearly out of shells and had fewer than half as many men. He banged on the table and shouted at Percival to surrender. On 15 February he did.'],
    ],
    fits: 'Churchill called it the “worst disaster” in British military history. The Japanese murdered thousands of Chinese people in the city. Prisoners were sent to build the railway from Thailand to Burma, and about 12,000 died on it, along with many more Asian workers. People in Asia had seen that the British could be beaten, and within 20 years most of the empire there was gone.',
  },
  midway: {
    when: '4 to 7 June 1942', where: 'The middle of the Pacific', who: 'The United States against Japan', won: 'The United States',
    text: 'American planes sank four Japanese aircraft carriers near a tiny island in the middle of the Pacific. It was the turning point of the war against Japan.',
    stories: [
      ['American codebreakers discover the plan', 'For six months after Pearl Harbor Japan had won everywhere. Admiral Yamamoto wanted to draw out the American carriers that had escaped, by attacking Midway. In a cellar in Hawaii, Joseph Rochefort’s codebreakers were reading some of his messages. They kept seeing a place called AF. They had Midway send out a message that its water plant was broken. Soon the Japanese were saying that AF was short of water.'],
      ['The first American planes are shot down', 'So Admiral Nimitz had three carriers waiting. One, the Yorktown, had been badly damaged a month before and mended in three days. On the morning of 4 June 1942 slow American torpedo planes went in first, without fighters. Of 41, only six came back, and none hit a ship. But they had pulled the Japanese fighters down to sea level.'],
      ['The Japanese carriers are bombed', 'At that moment dive bombers, which had been lost and were low on fuel, found the fleet. The Japanese decks and hangars were full of planes, bombs and petrol. Three carriers, the Akagi, Kaga and Soryu, were burning within minutes. The fourth, the Hiryu, crippled the Yorktown with two attacks, and was destroyed that evening.'],
    ],
    fits: 'All four had attacked Pearl Harbor. Japan had lost ships and trained men that it could never replace, while American shipyards were just getting going. The public in Japan wasn’t told. Two months later the Americans landed at Guadalcanal, and began to push back.',
  },
  'el-alamein': {
    when: '23 October to 11 November 1942', where: 'The coast of Egypt', who: 'Britain and its allies against Germany and Italy', won: 'Britain and its allies',
    text: 'Bernard Montgomery’s Eighth Army beat the Germans and Italians under Erwin Rommel in the desert of Egypt. It was the battle that turned the war in Africa.',
    stories: [
      ['Rommel comes close to Alexandria', 'The two sides had chased each other up and down the coast of north Africa for two years. Rommel, whom even his enemies admired, had come within 70 miles of Alexandria. If he took Egypt, he’d have the Suez Canal and be on the way to the oil of the Middle East. He was stopped in July at a railway halt called El Alamein. There was only 40 miles between the sea and a great salt marsh, so he couldn’t go round.'],
      ['Montgomery takes command', 'In August Churchill sent out a new general. Montgomery was cocky, didn’t drink or smoke, and wore a beret with two badges. He told his men that there’d be no more retreat. He refused to be hurried until he had twice as many men and tanks. The army hid its tanks as lorries, and built a pretend pipeline.'],
      ['Twelve days of fighting', 'Nearly 900 guns opened fire by moonlight on 23 October 1942. Engineers crawled forward to clear lanes through half a million mines, prodding the sand with bayonets. Rommel was ill in Germany and flew back. After a week of slow, bloody fighting he had almost no fuel. Hitler told him not to give up a yard. On 4 November he retreated anyway.'],
    ],
    fits: 'Four days later Americans landed at the other end of north Africa, and Rommel was caught in the middle. By May 1943 it was over there, and the Allies went on to Italy. Churchill said that it wasn’t the end, or even the beginning of the end, but perhaps “the end of the beginning”. He had church bells rung for the first time since 1940.',
  },
  guadalcanal: {
    when: '7 August 1942 to 9 February 1943', where: 'The Solomon Islands', who: 'The United States and its allies against Japan', won: 'The United States and its allies',
    text: 'American troops took an airfield from the Japanese on a jungle island in the south Pacific, and held it for six months. It was the first big Allied attack on land in the war with Japan.',
    stories: [
      ['The Americans capture an airfield', 'Japan had been beaten at sea at Midway, but was still moving south. On Guadalcanal, in the Solomon Islands, it was building a runway from which planes could cut Australia off from America. On 7 August 1942 about 11,000 US Marines landed, and took it almost without a fight. They finished it themselves and called it Henderson Field.'],
      ['The Marines are left on their own', 'Two nights later Japanese ships came in the dark and sank four Allied cruisers in about half an hour. The rest of the fleet left, with half of the Marines’ food. They lived on captured rice. By night Japanese destroyers brought in troops, so regularly that the Americans called it the Tokyo Express. By day American planes ruled the air.'],
      ['Months of fighting in the jungle', 'The Japanese charged the airfield again and again, across a ridge that is still called Bloody Ridge. About 50 ships from the two sides lie on the sea bed offshore. Malaria and hunger did the rest. The Japanese called it Starvation Island. In February 1943 they took off their last 11,000 men in secret.'],
    ],
    fits: 'About 25,000 Japanese had died, most of them from hunger and disease, and about 7,000 Americans. Japan hadn’t lost ground on land before. From here the Allies went from island to island towards Japan itself, by way of the Philippines, Iwo Jima and Okinawa.',
    know: ['One of the men who served near there was John F. Kennedy, whose boat was sunk in the Solomons.'],
  },
  kohima: {
    when: '4 April to 22 June 1944', where: 'Nagaland, in north-east India', who: 'Britain and India against Japan', won: 'Britain and India',
    text: 'A small garrison of British and Indian soldiers held a hill town in north-east India against a Japanese division. With the battle of Imphal, close by, it stopped Japan’s invasion of India.',
    stories: [
      ['Japan invades India', 'The Japanese had driven the British out of Burma in 1942. In March 1944 General Mutaguchi led three divisions over the mountains into India. He hoped that Indians would rise against British rule. He brought food for only three weeks, and planned to take the rest from the big British base at Imphal. Kohima sat on the only road to it.'],
      ['Fighting across a tennis court', 'On 4 April about 13,000 men reached Kohima. It had about 1,500 fighting men, of the Royal West Kents, the Assam Regiment and others, and 1,000 people who couldn’t fight. They were squeezed on to one ridge, with a pint of water a day or less. The district commissioner’s bungalow had a tennis court, and for days it was all that lay between the two sides. They threw grenades across it.'],
      ['Help arrives', 'After two weeks Indian and British troops broke through. The men who came out looked like tramps. It took until June to drive the Japanese off the hills. Their general, Sato, had had no supplies at all, and finally disobeyed orders and took his starving men home.'],
    ],
    fits: 'Of the 85,000 or so Japanese who invaded, more than half died, mostly of hunger and disease on the way back. General Slim’s army followed them, and retook Burma the next year. In Britain people called it the Forgotten Army. In 2013 a poll by the National Army Museum chose Imphal and Kohima as Britain’s greatest battle.',
    know: ['The memorial says: “When you go home, tell them of us and say, for your tomorrow, we gave our today.”'],
  },
  'leyte-gulf': {
    when: '23 to 26 October 1944', where: 'The Philippines', who: 'The United States and Australia against Japan', won: 'The United States and Australia',
    text: 'The American navy, with Australian help, beat what was left of the Japanese fleet round the Philippines. By some measures it was the biggest naval battle in history.',
    stories: [
      ['General MacArthur returns to the Philippines', 'General Douglas MacArthur had been driven out of the Philippines in 1942, and promised to come back. On 20 October 1944 he waded ashore on the island of Leyte. If Japan lost the Philippines, it would lose its oil from the south. Its navy decided to risk everything.'],
      ['The Japanese set a trap', 'Japan had carriers but almost no trained pilots left. So Admiral Ozawa took four of them north, nearly empty, to be seen. Admiral Halsey, a fierce and impatient man, chased them with all his big ships. That left the door open. A powerful fleet led by Admiral Kurita came through in the night, with the Yamato, the biggest battleship ever built.'],
      ['Small American ships save the day', 'In the morning Kurita met only six small, slow carriers and seven little escorts, whose code name was Taffy 3. The escorts turned and attacked ships ten times their size. “This will be a fight against overwhelming odds from which survival cannot be expected,” Captain Copeland told his crew. They fought so hard that Kurita thought he had met the main fleet, and turned back.'],
      ['The first kamikaze attacks', 'The same day Japanese pilots flew their planes into ships on purpose, in the first organised attacks of the kind. The name means divine wind, after storms that had saved Japan from the Mongols.'],
    ],
    fits: 'Japan lost four carriers, three battleships and most of its fuel for good. Its navy never fought another big battle. After this Japan depended on kamikaze pilots, and on soldiers in tunnels on islands such as Iwo Jima and Okinawa.',
  },
  'iwo-jima': {
    when: '19 February to 26 March 1945', where: 'A small volcanic island south of Tokyo', who: 'The United States against Japan', won: 'The United States',
    text: 'US Marines took a small volcanic island from the Japanese in five weeks of terrible fighting. It gave the world the most famous photograph of the war.',
    stories: [
      ['Why the island was important', 'American bombers were flying from islands in the south to burn Japan’s cities. Iwo Jima was halfway, with radar and fighters that gave warning. In American hands, damaged bombers could land there. The Japanese commander, General Kuribayashi, had lived in America and thought that the war was a mistake. He knew that nobody was coming to help him, and had 11 miles of tunnels dug in the rock.'],
      ['The Marines land on black sand', 'On 19 February 1945 the Marines landed on beaches of soft black ash, in which they could hardly walk. It was strangely quiet. When the beach was full, the hidden guns opened up. They had to take each cave with flame-throwers and explosives. Often the Japanese came up again behind them.'],
      ['The photograph of the flag', 'On the fifth day a patrol put up a flag on Mount Suribachi, the volcano at one end. An officer wanted a bigger one, so six Marines raised a second. Joe Rosenthal took the picture almost without looking. Three of the six were killed on the island. The battle was not over when the photograph was taken. It went on for another month.'],
    ],
    fits: 'Nearly 7,000 Americans and almost all of the 21,000 Japanese died. Whether the island was worth it is still argued about, though over 2,000 bombers made emergency landings there. It showed what an invasion of Japan would cost. Okinawa was next. Two Japanese soldiers didn’t come out until 1949.',
  },
  okinawa: {
    when: '1 April to 22 June 1945', where: 'South of Japan’s main islands', who: 'The Allies against Japan', won: 'The Allies',
    text: 'The Allies took the island of Okinawa, about 340 miles from the main part of Japan. It was the last big battle of the Second World War, and one of the cruellest for the people who lived there.',
    stories: [
      ['The Americans land without a fight', 'The Americans needed a base for invading Japan. On 1 April 1945 they put 60,000 men ashore on the first day, in the biggest landing of the Pacific war, and met hardly anyone. General Ushijima had pulled his men back to the south, in caves and tunnels round the old castle of Shuri, to make it last as long as possible.'],
      ['Mud and suicide planes', 'It rained for weeks, and men fought in mud full of bodies. Offshore, nearly 1,500 kamikaze planes dived at the fleet. They sank more than 25 ships and damaged hundreds. The huge battleship Yamato was sent with only enough fuel to get there, and was sunk by planes on the way, with some 3,000 men.'],
      ['The people of the island', 'About a third of the islanders, perhaps 100,000 or more, were killed. Boys were made into soldiers and schoolgirls into nurses. Japanese troops told families that the Americans would torture them, and gave them grenades to kill themselves with. Ushijima killed himself on 22 June.'],
    ],
    fits: 'More than 12,000 Americans died, and about 100,000 Japanese soldiers. If one island cost that much, what would Japan itself cost? It was one of the reasons given for dropping atomic bombs on Hiroshima and Nagasaki that August. Japan surrendered days later. The United States ran Okinawa until 1972, and still has big bases there.',
  },
  inchon: {
    when: '15 to 19 September 1950', where: 'Near Seoul, in South Korea', who: 'United Nations forces against North Korea', won: 'The United Nations',
    text: 'General Douglas MacArthur landed an American force far behind the North Korean army, at the port of Seoul. In two weeks the North Koreans, who had been winning the Korean War, were in retreat.',
    stories: [
      ['North Korea invades the South', 'After the Second World War Korea, which had been ruled by Japan, was split in two. The North was communist, backed by the Soviet Union, and the South was backed by the United States. In June 1950 the North invaded. The United Nations sent help, mostly American. By August the South’s forces held only a corner round the port of Busan.'],
      ['MacArthur’s dangerous plan', 'MacArthur, who was 70, wanted to land at Inchon, near the capital, Seoul. The navy hated the idea. The tide there goes up and down by about ten metres. For all but a few hours the harbour is miles of mud, and there was no beach, only a sea wall in the middle of a city. He argued that nobody would expect it, for the same reasons, and compared it to General Wolfe, who took Quebec from the French in 1759 after his men climbed a cliff at night. He gave it odds of 5,000 to one.'],
      ['The Marines climb the sea wall', 'On 15 September Marines took a small island on the morning tide, and waited all day for the next one. In the evening they climbed the sea wall on ladders. There were few defenders. Within two weeks they had raised the flag in Seoul, and the North Korean army, cut off, was falling apart.'],
    ],
    fits: 'It was MacArthur’s greatest success, and it made him careless. He chased the North up to the border with China, and said that the Chinese wouldn’t come. That winter some 300,000 did, and drove him back past Seoul. President Truman sacked him in 1951 for wanting to widen the war. It stopped in 1953 close to where it had started, and there has never been a peace treaty.',
  },
  'dien-bien-phu': {
    when: '13 March to 7 May 1954', where: 'North-west Vietnam', who: 'The Viet Minh against France', won: 'The Viet Minh',
    text: 'The Viet Minh, fighting for the independence of Vietnam, surrounded and captured a French army in a remote valley. It ended nearly a century of French rule.',
    stories: [
      ['France fights to keep Vietnam', 'France had ruled Vietnam, Laos and Cambodia since the 1800s. Japan took over in the Second World War. When it surrendered, Ho Chi Minh, a communist who had lived in London and Paris, declared Vietnam independent. France came back to stop him. After seven years of ambushes, the French general, Navarre, wanted a proper battle. In November 1953 he dropped men into Dien Bien Phu, close to Laos, to tempt the enemy out.'],
      ['Guns are dragged into the hills', 'The French held the bottom of a bowl, and thought that nobody could get big guns on to the hills. General Giap, a former history teacher, had them taken apart and dragged up by hand, along with thousands of tons of rice on bicycles. He dug them into the slopes. When they opened fire on 13 March 1954 the French artillery commander was so ashamed that he killed himself.'],
      ['The French are defeated', 'The airstrip was soon useless, and supplies had to come by parachute. The Viet Minh dug trenches closer and closer, and it rained. Wounded men lay in mud. On 7 May the last posts were overrun. Over 10,000 were captured, and most of them died on the march to the camps or in them.'],
    ],
    fits: 'Peace talks began in Geneva the very next day. Vietnam was split in two, a communist North and a South backed by the Americans, until an election that was never held. The United States took France’s place, and lost in its turn in 1975. In Algeria, another French colony, people saw what could be done, and a war for freedom began that November.',
  },
  'goose-green': {
    when: '28 and 29 May 1982', where: 'The Falkland Islands', who: 'Britain against Argentina', won: 'Britain',
    text: 'A British battalion of paratroopers captured a small settlement from the Argentinians. It was the first big land battle of the Falklands War.',
    stories: [
      ['Argentina invades the Falklands', 'The Falklands, in the south Atlantic, had been British since 1833, and Argentina had always said that they were its own. In April 1982 Argentina’s unpopular military rulers invaded. Margaret Thatcher sent a fleet 8,000 miles. The army landed at San Carlos on 21 May, but the Argentine air force was sinking its ships. London wanted a victory, soon.'],
      ['The attack is announced on the radio', 'Goose Green, with its airfield, wasn’t on the way to the capital, Stanley. Some officers thought that it should be left alone. About 600 men, the 2nd Battalion of the Parachute Regiment, were sent to take it. The day before, the BBC World Service said that they were close. Their commander, Colonel H. Jones, was so angry that he talked of suing.'],
      ['The battle for Goose Green', 'The paratroopers attacked in the dark on 28 May, over bare ground with nowhere to hide. By morning they were stuck. Jones ran up a gully at a trench almost alone, and was shot. He was given the Victoria Cross. His deputy, Major Chris Keeble, took over. The next morning he sent a message offering the Argentinians the chance to give up. About 1,000 did, many more than he had expected. More than 100 villagers had been locked in the community hall for a month.'],
    ],
    fits: 'Sixteen paratroopers were killed, and around 50 Argentinians. It showed that the Argentine conscripts, cold and badly fed, could be beaten. The British walked on across the island, and Stanley surrendered on 14 June. Argentina’s generals fell from power, and Thatcher won a landslide the next year.',
  },
  mogadishu: {
    when: '3 and 4 October 1993', where: 'The capital of Somalia', who: 'The United States and the United Nations against a Somali militia', won: 'Nobody clearly',
    text: 'American soldiers went into the capital of Somalia to capture two men, and were trapped there overnight by thousands of armed fighters. It’s also known as Black Hawk Down.',
    stories: [
      ['Why American soldiers were in Somalia', 'Somalia’s dictator had fallen in 1991, and rival warlords tore the country apart. Hundreds of thousands of people starved. In December 1992 the United States sent troops to protect the food, and it worked. The United Nations then tried to rebuild a government. One warlord, Mohamed Farrah Aidid, was against it. In June 1993 his men killed 24 Pakistani peacekeepers, and the Americans were sent to hunt him.'],
      ['Two helicopters are shot down', 'On 3 October 1993 about 160 elite soldiers set out in helicopters and trucks to seize two of his deputies at a meeting. They got them. Then a man with a rocket-propelled grenade shot down a Black Hawk helicopter, and not long after a second. The trucks got lost in streets blocked with burning tyres. Men who had expected to be back for dinner had left their water and night glasses behind.'],
      ['The soldiers are trapped overnight', 'Two soldiers, Gary Gordon and Randy Shughart, asked to be put down to protect the second crew, knowing that they’d probably die. They did. The pilot, Mike Durant, was captured, and held for 11 days. In the morning a column of Pakistani and Malaysian armoured vehicles got the rest out. Eighteen Americans and one Malaysian had been killed, and at least 300 Somalis, many of them not fighters.'],
    ],
    fits: 'Pictures of a dead American being dragged through the streets were shown on television. President Clinton brought the troops home within six months. It made the United States very unwilling to send soldiers to stop other people’s wars, and in 1994 it did nothing as some 800,000 people were murdered in Rwanda. Somalia has been at war for most of the time since.',
  },
};
