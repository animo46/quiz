// The Kings of France learning page: what to say about each reign in the quiz (quizzes/french-monarchs/data.js), by id.
//
//   text        a short summary, in our own words
//   stories     what happened, each [title, story]
//   fits        what came before and after, and why it mattered
//   family      how he was related to the one before
//   born, died  when and where
//   married     who to
//   know        a fact or two that the stories leave out (optional)
//   remember    a way to remember him, if there's a good one
//
// After a change: npm run check-learn

export const REIGNS = {
  'hugh-capet': {
    text: 'Hugh Capet was a powerful lord whom the others chose as king in 987. All but a few of the later rulers of France came from his family.',
    stories: [
      ['The great lords choose him as king', 'Charlemagne had ruled most of western Europe around 800, but his family had grown weak. The last of them, Louis V, died in a hunting accident at about 20, with no children. The great lords could have had his uncle. Hugh, who already had more power than the king, had the Archbishop of Reims on his side, and they picked him.'],
      ['He controls only a small area', 'Hugh really ruled only a strip of land round Paris and Orléans. The dukes and counts elsewhere did as they liked. In one story he asked a rebellious count: “Who made you a count?” The count wrote back: “Who made you a king?”'],
    ],
    fits: 'Hugh had his son crowned while he was still alive, so that there’d be no more elections. His family went on doing it for 200 years. It had sons to follow, in a straight line, for over 300. The branches that came later, the Valois and the Bourbons, were all his descendants too.',
    know: ['Capet probably comes from a cape he wore.', 'When Louis XVI was put on trial, he was called Citizen Louis Capet.'],
    family: 'Not a son or brother of the last king, Louis V', born: 'About 940', died: '24 October 996', married: 'Adelaide of Aquitaine',
  },
  'robert-2': {
    text: 'Robert II, the son of Hugh Capet, was called the Pious. He was known for his singing in church, and for having three wives.',
    stories: [
      ['The Pope punishes him for his second marriage', 'Robert’s father had married him to a widow far older than he was, and he sent her away. Then he married Bertha, whom he loved. They were second cousins, and he was godfather to one of her children, which the Church didn’t allow. The Pope threw him out of the Church. He held out for years before he gave her up.'],
      ['His cruel third wife, Constance', 'Robert’s third wife, Constance of Arles, had a fierce temper. When her enemies had a friend of the king’s working against her, she had him murdered in front of Robert. She set their sons against him, and he spent his last year at war with them.'],
      ['People are burned for their beliefs', 'In 1022 a group of churchmen at Orléans were found to have beliefs of their own. Robert had them burned. Nobody in the west had been executed for heresy for hundreds of years, and there’d be a great many more.'],
    ],
    fits: 'Robert added Burgundy to the royal lands. His son Henry I had to give it away again to his own brother, to keep the peace.',
    family: 'Son of Hugh Capet', born: 'About 970, Orléans', died: '20 July 1031, Melun', married: 'Rozala of Italy, Bertha of Burgundy, then Constance of Arles', 
  },
  'henry-1': {
    text: 'Henry I was the son of Robert II. In his time the kings of France were as weak as they ever were.',
    stories: [
      ['He fights his brother for the throne', 'Henry’s mother, Constance, wanted his younger brother to be king. Henry had to run to the Duke of Normandy for help. He won, but only by giving his brother Burgundy, which stayed in that family for over 300 years.'],
      ['He helps the young William of Normandy, then fights him', 'In return Henry looked after the duke’s young son, William, when the Norman lords tried to kill him, and fought beside him in 1047. Then he saw that William was growing too strong, and attacked him twice. He lost both times. William went on to conquer England.'],
      ['His wife comes from Kyiv', 'Henry had trouble finding a wife who wasn’t a relation, and sent all the way to Kyiv. Anne, daughter of its ruler, arrived in 1051. In a letter home she’s said to have complained that the houses were gloomy, the churches ugly and the customs disgusting. She could sign her name, and he only made a cross.'],
    ],
    fits: 'Anne gave their son a Greek name, Philip, that nobody in France had used before. Six kings of France would have it. That first Philip came to the throne at eight.',
    family: 'Son of Robert II', born: '4 May 1008, Reims', died: '4 August 1060, Vitry-aux-Loges', married: 'Matilda of Frisia, then Anne of Kyiv', 
  },
  'philip-1': {
    text: 'Philip I, son of Henry I, was king for 48 years. Great events happened around him, such as the Norman conquest of England and the First Crusade, but he took part in neither.',
    stories: [
      ['William of Normandy becomes King of England', 'Philip was about 14 when William, Duke of Normandy, conquered England in 1066. William was supposed to be one of his lords, and now was richer than he was. Philip backed William’s enemies, among them his own son. In 1087 he joked that William, who was very fat, looked as if he were about to have a baby. William attacked in a fury, was hurt when his horse stumbled, and died.'],
      ['He leaves his wife for Bertrade', 'In 1092 Philip fell for Bertrade, wife of the Count of Anjou, and left his own. He said that his wife was too fat. The Pope threw him out of the Church again and again for over ten years.'],
    ],
    fits: 'So when the Pope came to France in 1095 to call for a crusade, Philip couldn’t go, and his brother went instead. He added some land in small pieces, mostly by paying for it. His son, Louis VI, began to make the kings strong. Philip thought himself too great a sinner to lie with his family, and was buried in a monastery.',
    family: 'Son of Henry I', born: 'About 1052', died: '29 July 1108, Melun', married: 'Bertha of Holland, then Bertrade de Montfort', 
  },
  'louis-6': {
    text: 'Louis VI, the son of Philip I, was known as Louis the Fat. He was the first king of his family to be really feared in his own lands.',
    stories: [
      ['He fights lords who rob travellers', 'Lords with castles near Paris stopped travellers and robbed them, and the king could hardly ride to Orléans in safety. Louis spent about 20 years attacking them. One of the worst was Thomas of Marle, who was said to hang people up by their thumbs. He led the charges himself, until he was too heavy to get on a horse.'],
      ['His adviser, Abbot Suger', 'Louis’s best adviser was Suger, a man of humble birth who had been at school with him and ran the abbey of Saint-Denis. In 1124, when the German emperor was about to invade, Louis took the abbey’s banner, the Oriflamme, and lords from all over the country came. It was one of the first times that they’d acted as French together.'],
      ['His son marries the richest heiress in France', 'In 1137 the Duke of Aquitaine died, and left his daughter Eleanor in Louis’s care. He owned a quarter of France. Louis was dying, but had her married to his son at once.'],
    ],
    fits: 'Louis had won over the towns too, by letting them run themselves. “Remember that a kingdom is a public office,” he’s said to have told his son. That son, Louis VII, lost Eleanor and all of her land.',
    family: 'Son of Philip I', born: '1081, Paris', died: '1 August 1137, Béthisy-Saint-Pierre', married: 'Lucienne de Rochefort, then Adelaide of Maurienne', know: ['His adviser Suger rebuilt the church of Saint-Denis, the first in the Gothic style.'],
  },
  'louis-7': {
    text: 'Louis VII, son of Louis VI, had been brought up to be a churchman. He’s best known for losing his wife, Eleanor of Aquitaine, to the King of England.',
    stories: [
      ['His soldiers burn a church full of people', 'Louis was a second son, and lived in a monastery until his brother’s horse tripped over a pig and killed him. As a young king he attacked the town of Vitry. His soldiers set fire to the church, with over 1,000 people sheltering in it. He never forgave himself.'],
      ['He takes his wife Eleanor on a crusade', 'To make up for it he went on the Second Crusade in 1147, and took Eleanor with him. It was a disaster. She was lively and clever, and he was jealous and prayed a lot. “I thought I had married a king,” she said, “and find that I have married a monk.”'],
      ['Eleanor leaves him and marries Henry of England', 'They’d had two daughters and no son. In 1152 the marriage was ended. Eight weeks later she married Henry, who was 19, and soon became Henry II of England. With her lands he ruled more of France than Louis did. They had five sons.'],
    ],
    fits: 'Louis did what he could by helping Henry’s sons to rebel against him. At last, with his third wife, he had a boy, Philip, whom people called the God-given. He was the one who got the land back. The building of Notre-Dame in Paris began in Louis’s reign, in 1163.',
    family: 'Son of Louis VI', born: '1120', died: '18 September 1180, Paris', married: 'Eleanor of Aquitaine, Constance of Castile, then Adela of Champagne', know: ['He went to Canterbury to pray at Thomas Becket’s tomb.'],
  },
  'philip-2': {
    text: 'Philip II, called Augustus, was the son of Louis VII. He took most of France back from the kings of England and made it a great power.',
    stories: [
      ['He turns the English royal family against itself', 'Philip was 15 when he became king, sharp and patient. He made friends with each of the sons of Henry II of England in turn, and set them against their father and one another. He went on the Third Crusade with Richard the Lionheart, quarrelled with him, came home early, and tried to take his land while he was in prison in Austria.'],
      ['He wins Normandy from King John', 'Richard was too good a soldier for him. But Richard died in 1199, and his brother John wasn’t. By 1204 Philip had Normandy, Anjou and much more. John put together an alliance to win it back. In 1214, at Bouvines, Philip was pulled off his horse, and nearly killed, and still won.'],
      ['He builds up Paris', 'Philip paved the main streets, because he couldn’t bear the smell of the mud. He put a wall round the city, and built a fort by the river to guard it, called the Louvre. He also had Jews thrown out and their goods taken, and then let them back for a fee.'],
    ],
    fits: 'The royal land was four times bigger when he died, in 1223. He was so sure of his position that he was the first of his family not to have his son crowned beforehand. Losing Normandy also helped to turn John’s barons against him, which led to Magna Carta.',
    know: ['He sent his second wife, Ingeborg of Denmark, away the day after the wedding, and never said why.'],
    family: 'Son of Louis VII', born: '21 August 1165, Gonesse', died: '14 July 1223, Mantes', married: 'Isabella of Hainault, Ingeborg of Denmark, then Agnes of Merania',
  },
  'louis-8': {
    text: 'Louis VIII, son of Philip II, was nearly King of England before he was King of France. He ruled for only three years.',
    stories: [
      ['English lords offer him their throne', 'In 1216 the English barons were fighting King John, who had gone back on Magna Carta. They offered the throne to Louis, whose wife was John’s niece. He landed in Kent, and marched into London, where he was cheered. Then John died. Most of the barons preferred his son of nine to a Frenchman. Louis was beaten the next year, and was paid to go home.'],
      ['War against the Cathars', 'In the south of France lived the Cathars, Christians who believed that the world had been made by an evil power. The Pope had called a crusade against them, and northern lords had been killing and robbing there for years. Louis took it over in 1226, and won most of the south for the crown.'],
    ],
    fits: 'Louis died of dysentery on the way home, at 39. His son was 12. His widow, Blanche of Castile, held the country together against the lords who hoped to use it, and brought up the boy to be the most admired king in Europe, Louis IX.',
    family: 'Son of Philip II', born: '5 September 1187, Paris', died: '8 November 1226, Montpensier', married: 'Blanche of Castile', 
  },
  'louis-9': {
    text: 'Louis IX, or St Louis, was the son of Louis VIII. He was the model of a good Christian king in the Middle Ages, and the only French king to be made a saint.',
    stories: [
      ['A king who listened to ordinary people', 'Louis used to sit on the ground under an oak at Vincennes, near Paris, and hear anyone’s complaints. He ate with beggars and washed their feet. He banned trial by combat, and other countries asked him to settle their quarrels. His clever mother, Blanche, had taught him, and ran France when he was away.'],
      ['Two failed crusades', 'In 1248 he went to Egypt with 15,000 men or more. He was captured, so ill with dysentery that a hole was cut in his trousers, and had to be bought back for a huge sum. In 1270 he tried again, and landed at Tunis. Disease broke out in the camp, and he died on a bed of ashes.'],
      ['His cruelty to Jews', 'Louis bought what he was told was Jesus’s crown of thorns, for more than the cost of the wonderful chapel that he built for it, the Sainte-Chapelle. The same faith made him burn 24 cartloads of Jewish books and force Jews to wear a yellow badge.'],
    ],
    fits: 'After Louis the kings of France had a holy glow. He was made a saint in 1297, when his grandson, Philip IV, was on the throne, who was a very different man. Eighteen kings were called Louis, and later ones were proud to have his name. St Louis in Missouri is named after him.',
    family: 'Son of Louis VIII', born: '25 April 1214, Poissy', died: '25 August 1270, Tunis', married: 'Margaret of Provence', 
  },
  'philip-3': {
    text: 'Philip III, son of Louis IX, was called the Bold for his courage in battle. He was easily led, and died after a pointless war.',
    stories: [
      ['Five deaths in the royal family', 'Philip was at Tunis when his father died there in 1270, and was made king in the camp. On the way back his wife, who was expecting a baby, fell from her horse and died. He came into Paris with the bones of his father, his brother, his wife and their child.'],
      ['His favourite is hanged', 'Philip’s favourite was Pierre de La Brosse, who had been his father’s surgeon. When Philip’s eldest son died, Pierre hinted that the new queen, Marie, had poisoned him. Philip asked a holy woman, who said not to believe it. Pierre was hanged.'],
      ['War with Aragon', 'In 1282 the people of Sicily killed their French rulers, among them some of Philip’s relations, and the King of Aragon, in Spain, took the island. The Pope told Philip to take Aragon in return. He invaded in 1285. His fleet was sunk and his army fell ill, and he died on the way home.'],
    ],
    fits: 'Philip left the kingdom larger, because an uncle had died and left him Toulouse. His son, Philip IV, had seen the whole campaign and thought it foolish. He’d fight popes, not work for them.',
    family: 'Son of Louis IX', born: '1 May 1245, Poissy', died: '5 October 1285, Perpignan', married: 'Isabella of Aragon, then Marie of Brabant', know: ['Marco Polo’s travels happened in his time.'],
  },
  'philip-4': {
    text: 'Philip IV, son of Philip III, was called the Fair, which meant that he was handsome. He bullied the Pope and destroyed the Knights Templar.',
    stories: [
      ['He quarrels with the Pope', 'Philip needed money for wars, and taxed the Church. Pope Boniface VIII said that he couldn’t, and that every king must obey the Pope. In 1303 Philip’s men broke into his palace at Anagni, and one is said to have hit him. He died a few weeks later. The next pope but one was French, and moved to Avignon. The popes stayed there for nearly 70 years.'],
      ['He has the Knights Templar arrested', 'The Templars were knights who had guarded pilgrims in the Holy Land and become bankers. Philip owed them a great deal. At dawn on Friday 13 October 1307 they were all arrested. Under torture they said that they had spat on the cross and kissed cats. Dozens were burned.'],
      ['The curse of the last Grand Master', 'In March 1314 their last Grand Master, Jacques de Molay, was burned on an island in the Seine. In the story he called on the Pope and Philip to meet him before God within a year. Both were dead by the end of November.'],
    ],
    fits: 'Philip was cold and silent. “He is neither man nor beast, but a statue,” a bishop said. He made the strongest government in Europe. Yet he left three sons, who all became king and died without a son to follow. People remembered the curse. His daughter Isabella’s son was Edward III of England, and that brought on the Hundred Years’ War.',
    family: 'Son of Philip III', born: '1268, Fontainebleau', died: '29 November 1314, Fontainebleau', married: 'Joan I of Navarre', 
  },
  'louis-10': {
    text: 'Louis X, eldest son of Philip IV, was called the Quarrelsome. He was king for less than two years, and died before his only son was born.',
    stories: [
      ['His wife is locked up for having an affair', 'In 1314, just before he became king, it came out that his wife, Margaret, and one of his brothers’ wives had been having affairs with two knights, in an old tower in Paris. The knights were tortured to death. Margaret was shut in a cold cell in a castle, and died the next year, perhaps strangled. Louis married again five days later.'],
      ['Peasants can buy their freedom', 'Louis said that everyone in France should be free, and let the serfs on his land buy their freedom. He needed the money. He also let the Jews come back.'],
      ['He dies after a game of tennis', 'Louis loved real tennis, and had some of the first indoor courts built. In June 1316 he played hard on a hot day, drank a lot of cold wine, and died. He was 26.'],
    ],
    fits: 'For more than 300 years every king had left a son. Now there was only a small daughter, Joan, and people doubted whether Louis was really her father. His second wife was expecting a baby, so everyone waited to see what it would be.',
    family: 'Son of Philip IV', born: '4 October 1289, Paris', died: '5 June 1316, Vincennes', married: 'Margaret of Burgundy, then Clementia of Hungary', 
  },
  'john-1': {
    text: 'John I, son of Louis X, was king from the moment he was born, and died five days later. No French king had a shorter reign.',
    stories: [
      ['A king who lived for five days', 'John’s father had died in June 1316, five months before. His uncle Philip ran the country while everyone waited. On 15 November the queen had a boy, and he was named John. On 20 November he was dead. Some people whispered that Philip had pricked him with a poisoned pin, but many babies died in those days.'],
      ['A merchant thinks that he is John', 'About 40 years later an Italian merchant, Giannino Baglioni, was told that he was John. A nurse was supposed to have swapped the babies to save the real one. He believed it, spent all that he had trying to get the throne, and died in prison in Naples.'],
    ],
    fits: 'It was the first time in the history of the family that a king had died without a son or brother ready to take over at once. The baby’s half-sister, Joan, was four. Philip pushed her aside and became Philip V, and it was said from then on that no woman could rule France.',
    family: 'Son of Louis X', born: '15 November 1316, Paris', died: '20 November 1316, Paris', know: ['He’s called John the Posthumous.'],
  },
  'philip-5': {
    text: 'Philip V, brother of Louis X, was called the Tall. He took the throne from his little niece, and made a rule that kept women off it for good.',
    stories: [
      ['He takes the throne from his niece', 'When the baby king John I died, Philip had himself crowned at Reims, with the gates shut and guarded, because so many lords were against it. Then he got a meeting of nobles, churchmen and people of Paris to agree that a woman couldn’t inherit the crown. Joan, his niece, was paid off with Navarre in the end.'],
      ['Poor people and rumours turn against the Jews', 'In 1320 thousands of poor people set out on a crusade of their own, robbing and killing Jews on the way. The next year a rumour spread that people with leprosy were poisoning the wells, paid by Jews. Many were burned. Philip took their property.'],
    ],
    fits: 'Philip was a hard worker who tried to give the country one kind of money and one set of weights. He died at about 28, and had only daughters. By his own rule they couldn’t follow him. So it was the turn of the third brother, Charles IV.',
    family: 'Uncle of John I, and brother of Louis X', born: 'About 1291, Lyon', died: '3 January 1322, Longchamp', married: 'Joan of Burgundy', 
  },
  'charles-4': {
    text: 'Charles IV, called the Fair, was the third brother in a row to be king. He was the last of the main line of the family that began with Hugh Capet.',
    stories: [
      ['His three wives', 'Charles’s first wife, Blanche, and his brother Louis’s wife were locked up in 1314 for having affairs with two knights. She spent eight years underground. He had the marriage ended, married again, and lost that wife when their coach overturned. His third was expecting when he died in February 1328, at 33. It was a girl.'],
      ['His sister Isabella overthrows her husband', 'Charles’s sister Isabella was married to Edward II of England, whom she hated. In 1325 she came to France to make peace, and brought her son. She stayed, with her lover Roger Mortimer. In 1326 she crossed to England with an army and overthrew her husband.'],
    ],
    fits: 'Now the family that had passed the crown from father to son since 987 had run out. The nearest man was Isabella’s son, Edward III of England. The French said that if a woman couldn’t have the crown, she couldn’t pass it on either. They chose a cousin, Philip of Valois. Nine years later Edward went to war for it.',
    family: 'Brother of Philip V', born: '18 June 1294, Clermont', died: '1 February 1328, Vincennes', married: 'Blanche of Burgundy, Marie of Luxembourg, then Jeanne d’Évreux', 
  },
  'philip-6': {
    text: 'Philip VI, a cousin of Charles IV, was the first king from the Valois family. The Hundred Years’ War with England began in his time, and then came the Black Death.',
    stories: [
      ['Edward III of England claims the French throne', 'At first Edward III of England accepted Philip, and knelt to him for his lands in France. But Philip helped Scotland, and in 1337 he took Gascony, the last big piece of France that was English. Edward said that he was the rightful king himself. In 1340 most of the French fleet was sunk at Sluys. Everyone was so afraid of Philip’s anger, it was said, that only his jester dared to tell him.'],
      ['The French are beaten at Crécy', 'In 1346 Edward landed in Normandy. Philip caught up with him at Crécy, and his knights charged uphill into English arrows. Thousands died. The king was wounded in the face, and knocked at the gate of a castle that night, saying: “Open, it is the unfortunate King of France.”'],
      ['The six men of Calais', 'After nearly a year of hunger Calais surrendered. Six of its leading men came out with ropes round their necks, ready to be hanged so that the rest could live. Edward’s queen begged him to spare them. Rodin made a famous sculpture of them.'],
    ],
    fits: 'Then the plague came, and killed a third or more of the people in France, among them Philip’s wife. He bought one useful thing, the Dauphiné, in the Alps. The heir to the throne was called the Dauphin from then on. His son, John II, did even worse in battle.',
    family: 'Cousin of Charles IV', born: '1293', died: '22 August 1350, Nogent-le-Roi', married: 'Joan the Lame of Burgundy, then Blanche of Navarre', 
  },
  'john-2': {
    text: 'John II, son of Philip VI, was called the Good, because he kept his word. He was captured by the English, and it nearly ruined France.',
    stories: [
      ['He is captured by the English at Poitiers', 'In 1356 the Black Prince, son of Edward III, was raiding in the middle of France. John had perhaps twice as many men, and attacked him near Poitiers. He lost. He stood there with an axe while his son of 14 shouted: “Father, watch your right! Father, watch your left!” That evening the prince served him at supper on his knees.'],
      ['Rebellion while the king is a prisoner', 'While John was in London, with his own falcons and jester, Paris rose up under a cloth merchant, Étienne Marcel. In the country, peasants burned castles in a revolt called the Jacquerie, and thousands of them were killed. His son Charles, still a teenager, had to deal with it.'],
      ['He goes back to prison because of a promise', 'John was let go in 1360 for three million gold crowns, and had to leave two of his sons as hostages. One of them ran off to see his wife. John was so ashamed that he went back to London of his own accord, and died there in 1364.'],
    ],
    fits: 'The franc, France’s money until the euro, was first made to pay his ransom. He’d had to give up a third of his kingdom. His son, Charles V, who was no soldier at all, won nearly all of it back.',
    family: 'Son of Philip VI', born: '26 April 1319, Le Mans', died: '8 April 1364, London', married: 'Bonne of Luxembourg, then Joan of Auvergne', know: ['His portrait, in the Louvre, is one of the first of any person painted on its own since ancient times.'],
  },
  'charles-5': {
    text: 'Charles V, son of John II, was called the Wise. He was thin and often ill, and beat the English without fighting a big battle himself.',
    stories: [
      ['Rebels kill two men in front of him', 'Charles had run France since he was 18, while his father was a prisoner in England. In 1358 rebels in Paris killed two of his men in front of him, so close that his clothes were covered in blood. He never forgot it. He had a strong fort built on the edge of the city, the Bastille.'],
      ['His general wins back France town by town', 'Charles chose the right man, Bertrand du Guesclin, a rough, clever soldier from Brittany. The French would stay in their towns and let the English march about until they starved. They took back one place at a time. By 1380 the English had little more than Calais, Bordeaux and a few other ports.'],
      ['He starts a royal library', 'Charles collected over 900 books in a tower of the Louvre, a huge number then, and had Aristotle put into French. It was the start of the national library. He also introduced lasting taxes on salt and on homes.'],
    ],
    fits: 'On the day he died, at 42, he cancelled the tax on homes because it weighed on the poor, and left the next king short of money. That was his son Charles VI, who was 11, and in whose time everything that he’d won was lost again.',
    family: 'Son of John II', born: '21 January 1338, Vincennes', died: '16 September 1380, Beauté-sur-Marne', married: 'Joan of Bourbon', 
  },
  'charles-6': {
    text: 'Charles VI, son of Charles V, was called the Beloved, and later the Mad. His illness left France without a leader, and the English almost took it.',
    stories: [
      ['He goes mad and kills his own men', 'On a hot day in August 1392 he was riding with his men when a page dropped a lance and it clanged on a helmet. Charles drew his sword, shouted about traitors, and killed at least one knight before they could hold him. For 30 years he came and went. At times he didn’t know his wife, or said that he was called George. He thought that he was made of glass, and had iron rods put in his clothes.'],
      ['A party ends in a fire', 'The next year he and five friends dressed as wild men, in linen covered in pitch and flax. His brother came close with a torch. Four burned to death. A young aunt saved the king by throwing her skirts over him.'],
      ['Defeat at Agincourt', 'Charles’s brother and his cousin, the Duke of Burgundy, fought to rule for him, and the duke had the brother murdered. While they were at war with each other Henry V of England landed, and won at Agincourt in 1415. In 1420 Charles signed a treaty that made Henry his heir, and gave him his daughter Catherine.'],
    ],
    fits: 'Henry died first, by a few weeks. So in 1422 there were two kings of France: Henry’s baby, in Paris, and Charles’s son, in the south. The madness seems to have passed through Catherine to her son, Henry VI of England.',
    family: 'Son of Charles V', born: '3 December 1368, Paris', died: '21 October 1422, Paris', married: 'Isabeau of Bavaria', 
  },
  'charles-7': {
    text: 'Charles VII, son of Charles VI, had been told that he’d never be king. Joan of Arc got him crowned, and in the end he drove out the English for good.',
    stories: [
      ['England rules half of his country', 'Charles’s mad father had given the throne to Henry V of England. The English held the north, with their allies, the Burgundians. Charles, who was 19, held the south from the town of Bourges. He was shy, with thin legs and small eyes, and wondered whether he was really his father’s son.'],
      ['Joan of Arc gets him crowned', 'In 1429 a farm girl of about 17 came to him and said that God had sent her. She helped to save Orléans, and led him through enemy country to be crowned at Reims. The next year the Burgundians caught her and sold her to the English, who had her burned. Charles did nothing. Twenty years later he had the trial looked into again, and her name was cleared.'],
      ['He drives out the English', 'Charles made peace with Burgundy in 1435 and got Paris back. He set up the first standing army in Europe since the Romans, paid by regular taxes, and with the best cannon anywhere. At Castillon in 1453 they shot the last English army to pieces.'],
    ],
    fits: 'The Hundred Years’ War was over after 116 years, and England had only Calais. France had come out of it more of a nation, with a stronger king. Charles was so afraid that his son, Louis, would poison him that he stopped eating.',
    family: 'Son of Charles VI', born: '22 February 1403, Paris', died: '22 July 1461, Mehun-sur-Yèvre', married: 'Marie of Anjou', know: ['His lover Agnès Sorel was the first to be openly recognised as a royal mistress.'],
  },
  'louis-11': {
    text: 'Louis XI, son of Charles VII, was called the Universal Spider, because he sat in the middle of a web of spies and plots. He broke the great lords of France.',
    stories: [
      ['He rebels against his father', 'Louis rebelled against his father at 16, and again later. He hadn’t seen him for more than ten years when he died, and didn’t go to the funeral. As king he wore cheap grey clothes and an old felt hat with lead saints pinned on it. He liked talking to merchants, and trusted hardly anybody.'],
      ['He defeats Charles the Bold of Burgundy', 'Louis’s great enemy was Charles, Duke of Burgundy, richer than most kings. In 1468 Louis went to talk to him, and the duke found that he had been stirring up a revolt against him at the same time. He locked him up until he signed what he was told. Louis got his own back slowly. He paid others to fight the duke, above all the Swiss. In 1477 Charles was found dead in the snow outside Nancy, half eaten by wolves.'],
      ['He is afraid of dying', 'At the end he shut himself in a castle with archers on the walls, and sent all the way to Italy for a hermit to pray for him.'],
    ],
    fits: 'Louis got Burgundy, Anjou and Provence, and France began to look as it does on a map today. He paid Edward IV of England to go home in 1475. But Charles’s daughter Mary took her other lands to the Habsburg family. The quarrel between them and France lasted for 300 years.',
    family: 'Son of Charles VII', born: '3 July 1423, Bourges', died: '30 August 1483, Plessis-lez-Tours', married: 'Margaret of Scotland, then Charlotte of Savoy', know: ['He set up a royal postal service.'],
  },
  'charles-8': {
    text: 'Charles VIII, son of Louis XI, became king at 13. He started 60 years of war in Italy, and died after hitting his head on a door.',
    stories: [
      ['His sister rules for him', 'At first his elder sister Anne ran the country. Their father had called her “the least foolish woman in France”. She beat a rebellion by the great lords. In 1491 she had Charles marry Anne of Brittany, which was still a separate country, though Anne was already married by proxy to somebody else.'],
      ['He invades Italy', 'Charles was small, with a big head, and full of stories about knights. He had an old claim to the kingdom of Naples. In 1494 he marched over the Alps with 25,000 men and guns on wheels, and took it almost without a fight. The Italian states joined together against him, and he only just got home. In Naples his soldiers had caught a new disease, syphilis, and it spread all over Europe.'],
      ['He hits his head on a door and dies', 'In April 1498, at Amboise, he was hurrying to see a game of real tennis in the castle ditch, and hit his head on a low beam. He watched, talked, fell down, and was dead in a few hours. He was 27.'],
    ],
    fits: 'None of his children had lived, and he was the last of his line. His cousin became Louis XII, and married his widow to keep Brittany. The French had seen Italy’s paintings and palaces, and brought the Renaissance home with them.',
    family: 'Son of Louis XI', born: '30 June 1470, Amboise', died: '7 April 1498, Amboise', married: 'Anne of Brittany', 
  },
  'louis-12': {
    text: 'Louis XII was a cousin of Charles VIII, and followed him in 1498. He lost his wars, but people liked him because he kept taxes down.',
    stories: [
      ['He ends his marriage to marry a queen', 'Louis XI had forced him as a boy to marry his daughter Joan, who had a bent back. He wasn’t supposed to be able to have children with her, so that his branch would die out. When he became king he had the marriage ended, in an ugly trial. He married Charles’s widow, Anne of Brittany. Joan became a nun, and later a saint.'],
      ['He wins Milan and loses it', 'Louis took Milan, and locked up its duke, Ludovico Sforza, who had employed Leonardo da Vinci. The duke died in a French dungeon. But by 1513 Louis had lost Milan, and Naples too, and Henry VIII of England had landed in the north.'],
      ['He marries Henry VIII’s sister', 'To make peace, in 1514 he married Henry’s sister, Mary Tudor. She was 18, and he was 52, with gout. He tried to keep up with her, dancing and staying up late, and was dead in under three months.'],
    ],
    fits: 'Louis was called the Father of the People. When somebody laughed at him for being mean with money, he said that he’d rather have courtiers laugh than his people weep. He had two daughters and no sons. The elder was married to a tall young cousin, Francis. “That big boy will spoil everything,” Louis said of the man who would be king after him.',
    family: 'Second cousin of Charles VIII’s father', born: '27 June 1462, Blois', died: '1 January 1515, Paris', married: 'Joan of France, Anne of Brittany, then Mary Tudor', know: ['His badge was a porcupine.'],
  },
  'francis-1': {
    text: 'Francis I, cousin and son-in-law of Louis XII, was the great Renaissance king of France. He loved art, buildings, women and war.',
    stories: [
      ['He brings Leonardo da Vinci to France', 'In 1515 Francis won a great battle at Marignano, in Italy, and took Milan. He was 21. He came home wanting everything Italian. He gave Leonardo da Vinci a house near his castle at Amboise, and used to visit him just to talk. Leonardo brought the Mona Lisa in his baggage. Francis built Chambord, with a double staircase that two people can use without meeting.'],
      ['He wrestles with Henry VIII', 'In 1520 he met Henry VIII of England, in tents so rich that the place got that name. They’d agreed not to compete. Then Henry said, “Come, you shall wrestle with me,” and Francis threw him on his back.'],
      ['He is captured by the Emperor Charles V', 'Charles V ruled Spain, the Netherlands, Austria and Germany, and had France surrounded. In 1525 he beat Francis at Pavia and took him prisoner. “Nothing is left to me but honour, and my life,” he wrote to his mother. To get out he had to send his two small sons to Spain in his place. He even made a friend of the Muslim sultan against Charles.'],
    ],
    fits: 'Francis sent Jacques Cartier to Canada, and made French, not Latin, the language of the law. At first he put up with Protestants. After some insulting posters were put up, one on his own bedroom door, he had them burned. It led to 40 years of civil war under his grandsons.',
    family: 'Cousin and son-in-law of Louis XII', born: '12 September 1494, Cognac', died: '31 March 1547, Rambouillet', married: 'Claude of France, then Eleanor of Austria', 
  },
  'henry-2': {
    text: 'Henry II, son of Francis I, took Calais back from the English. He was killed in a jousting accident at a royal wedding party.',
    stories: [
      ['He is a prisoner in Spain as a child', 'When he was seven, Henry and his brother were sent to Spain in exchange for their father, and spent four years in worse and worse cells. When he left, a beautiful lady of the court, Diane de Poitiers, kissed him goodbye. He came back gloomy and silent. He wore her colours, black and white, for the rest of his life. She was 19 years older, and he loved her until he died.'],
      ['His wife, Catherine de’ Medici, and his lover', 'At 14 he’d been married to Catherine de’ Medici, from a rich family of bankers in Florence. For ten years they had no children, and then they had ten. She’s said to have had a hole made in the floor, to see what Diane did that she didn’t.'],
      ['He is killed in a tournament', 'In 1558 he took Calais, which had been English for 211 years. The next summer he was celebrating two royal weddings with jousting in Paris. The lance of a young captain, Montgomery, broke, and a piece went through his visor into his eye. Doctors tried it out on the heads of executed men to see what they could do. He died after ten days.'],
    ],
    fits: 'Henry left a widow and small sons in a country that was splitting in two. More and more French people had become Protestants, called Huguenots. Three of the boys were king, one after another, and Catherine was the real power behind them.',
    family: 'Son of Francis I', born: '31 March 1519, Saint-Germain-en-Laye', died: '10 July 1559, Paris', married: 'Catherine de’ Medici', know: ['People later said that Nostradamus had foreseen his death.'],
  },
  'francis-2': {
    text: 'Francis II, the eldest son of Henry II, became king at 15 and died at 16. He’s remembered as the first husband of Mary, Queen of Scots.',
    stories: [
      ['He marries Mary, Queen of Scots', 'Mary had come to France from Scotland at five, to be brought up with him. He was small, stammered and was often ill, and she was tall, clever and lovely. They were fond of each other. They married in Notre-Dame in 1558, when he was 14 and she was 15.'],
      ['Protestants are killed at Amboise', 'Mary’s uncles, the Duke of Guise and his brother, a cardinal, took charge. They were hard on the Protestants. In March 1560 some Protestants planned to seize the king at Amboise, and were found out. Hundreds were hanged from the castle balconies, or drowned in sacks, and the court watched after dinner.'],
    ],
    fits: 'Francis died that December from an infection in his ear. The Guises lost their place, his mother, Catherine de’ Medici, took over for his brother Charles, and Mary went back to Scotland in tears. Two years later the religious wars began, and the Guises led the Catholic side.',
    family: 'Son of Henry II', born: '19 January 1544, Fontainebleau', died: '5 December 1560, Orléans', married: 'Mary, Queen of Scots', 
  },
  'charles-9': {
    text: 'Charles IX was the second son of Henry II to be king. In his reign came the St Bartholomew’s Day Massacre, one of the worst crimes in French history.',
    stories: [
      ['His mother rules, and religious wars begin', 'Charles was ten when his brother Francis II died, and his mother, Catherine de’ Medici, ruled for him. She tried to make Catholics and Protestants live side by side. In 1562 soldiers of the Duke of Guise killed Protestants at a service in a barn, and civil war broke out. There were eight wars in 36 years.'],
      ['A royal wedding and a shooting', 'In August 1572 his sister Margaret married the Protestant Henry of Navarre, to bring the two sides together. All of the leading Protestants came to Paris. Four days later someone shot and wounded their leader, Admiral Coligny, whom Charles called “father”. Catherine probably feared what they’d do. She told her son that they were plotting. At last he is said to have screamed: “Then kill them all!”'],
      ['The St Bartholomew’s Day Massacre', 'It began before dawn on 24 August, with the ringing of a church bell. Coligny was thrown out of a window. Crowds then killed any Protestants they could find, about 3,000 in Paris, and perhaps 10,000 in all.'],
    ],
    fits: 'The Pope had a medal made to celebrate. Charles never got over it, and is said to have heard screams at night. He died of tuberculosis at 23. Henry of Navarre had saved himself by pretending to become a Catholic. Seventeen years later he was king.',
    know: ['In his time the start of the year was moved to 1 January.'],
    family: 'Brother of Francis II', born: '27 June 1550, Saint-Germain-en-Laye', died: '30 May 1574, Vincennes', married: 'Elisabeth of Austria',
  },
  'henry-3': {
    text: 'Henry III was the third son of Henry II to be king, and the last of the Valois family. He had a rival murdered, and was then murdered himself.',
    stories: [
      ['He runs away from Poland', 'Henry was his mother’s favourite. In 1573 the Poles, who chose their kings, had elected him. He’d been there for a few months when his brother Charles IX died. He slipped out of the palace in Kraków at night, and his subjects galloped after him, begging him to stay.'],
      ['His favourites, and no children', 'Henry was clever and brave, but liked lace, pearls, small dogs and handsome young men, who were called the mignons. Preachers said awful things about him. He had no children. When his youngest brother died in 1584, the next in line was Henry of Navarre, a Protestant.'],
      ['He has the Duke of Guise murdered', 'The king and Henry of Navarre had a rival, Henry, Duke of Guise. He was the leader of the Catholics, and Paris adored him. In 1588 the city drove the king out. That Christmas he asked Guise to come to his room at Blois, where his guards were waiting with daggers. “How tall he is!” he said, looking at the body. “Even taller dead than alive.”'],
    ],
    fits: 'Henry made friends with Navarre and marched on Paris. On 1 August 1589 a young monk said that he had a secret letter for him, and stabbed him in the stomach. Before he died he told his lords to accept Navarre as king. He became Henry IV, the first king from the Bourbon family.',
    family: 'Brother of Charles IX', born: '19 September 1551, Fontainebleau', died: '2 August 1589, Saint-Cloud', married: 'Louise of Lorraine', 
    remember: 'Three brothers in a row ended the Valois: Francis II, Charles IX and Henry III.',
  },
  'henry-4': {
    text: 'Henry IV was the first king from the Bourbon family. He ended the wars of religion, and is still the king that the French like best.',
    stories: [
      ['He becomes a Catholic to win Paris', 'Henry, King of the small country of Navarre, was the leader of the Protestants, and a very distant cousin of the last king. The Catholics wouldn’t have him. He won battle after battle, telling his men to follow the white feather in his hat, but couldn’t take Paris. In 1593 he became a Catholic. “Paris is worth a Mass,” he’s supposed to have said.'],
      ['He lets Protestants worship', 'Henry knew both sides from the inside. In 1598 he made a law that let Protestants worship in certain places, take any job and keep some fortified towns. Hardly any country in Europe allowed two religions then.'],
      ['He tries to make life better for peasants', 'With his minister, Sully, he mended roads, drained marshes and cut the taxes on peasants. He hoped that every one of them would have a chicken in the pot on Sundays. He told jokes, smelled of garlic, and had more than 50 lovers.'],
    ],
    fits: 'About 20 people tried to kill him. On 14 May 1610 his carriage was stuck in a narrow street in Paris, and François Ravaillac, who thought that he was an enemy of the Church, jumped up and stabbed him. His son, Louis XIII, was eight. His grandson, Louis XIV, tore up the Edict of Nantes in 1685.',
    family: 'Distant cousin and brother-in-law of Henry III', born: '13 December 1553, Pau', died: '14 May 1610, Paris', married: 'Margaret of Valois, then Marie de’ Medici', know: ['He finished the Pont Neuf, now the oldest bridge in Paris.'],
  },
  'louis-13': {
    text: 'Louis XIII, son of Henry IV, became king at eight. With his minister, Cardinal Richelieu, he made the crown stronger than ever. The Three Musketeers is set in his reign.',
    stories: [
      ['He gets rid of his mother’s adviser', 'Marie de’ Medici ruled for him, and left everything to an Italian friend, Concini. Louis was shy, with a stammer, and she had him whipped even after he was crowned. In 1617, when he was 15, he had Concini shot on the bridge to the Louvre. “Now I am king,” he said, and sent her away.'],
      ['Cardinal Richelieu runs the government', 'From 1624 Richelieu ran the government, though the two didn’t much like each other. He wanted everyone in France to obey, and France to be the first country in Europe. The Protestants had their own towns with walls. He starved the biggest, La Rochelle, for 14 months, until about 5,000 of its 27,000 people were left. Nobles who plotted lost their heads.'],
      ['A son after 22 years of marriage', 'Louis and his wife, Anne of Austria, were cold to each other. In December 1637, after 22 years of marriage, a storm is said to have forced him to spend the night at her palace. Nine months later they had a son.'],
    ],
    fits: 'Richelieu, though a cardinal, had paid for Protestants to fight in the Thirty Years’ War, because they were against the Habsburgs. It worked. Louis died in 1643, five months after him, and left a son of four, and a small hunting lodge that he had built in a marsh at Versailles. The boy, Louis XIV, turned the lodge into the largest palace in Europe.',
    family: 'Son of Henry IV', born: '27 September 1601, Fontainebleau', died: '14 May 1643, Saint-Germain-en-Laye', married: 'Anne of Austria', know: ['He made wigs the fashion when he lost his hair.'],
  },
  'louis-14': {
    text: 'Louis XIV, son of Louis XIII, was king for 72 years, longer than any other king in history. He was called the Sun King, and everything in France turned round him.',
    stories: [
      ['A crowd breaks into his bedroom', 'Louis was four when he became king, and Cardinal Mazarin ruled for him. When he was nine nobles and people in Paris rebelled. One night a crowd pushed into his bedroom to see whether he was there, and he pretended to be asleep. He never trusted Paris or the nobles again. When Mazarin died in 1661, he said that he’d be his own chief minister.'],
      ['He builds the palace of Versailles', 'Louis turned his father’s hunting lodge into the grandest palace in Europe, with 2,000 rooms and a hall of mirrors, and moved the government there in 1682. The great lords had to live there too. They fought over who could hold his shirt when he got up, and had no time to plot. Molière wrote plays for him, and Lully music.'],
      ['He is often at war', 'Louis was at war for more than half of the time he ruled himself. He won land in the north and east. Then many other countries joined together against him. The Duke of Marlborough beat his armies at Blenheim, and in the terrible winter of 1709 hundreds of thousands starved.'],
      ['He drives out the Protestants', 'In 1685 he took back the rights that Henry IV had given to Protestants. About 200,000 of them, many of them skilled workers, fled to England, the Netherlands and Prussia.'],
    ],
    fits: '“I have loved war too much,” he told the little boy who’d follow him. He had outlived his son and his grandson, and this was his great-grandson, Louis XV. He had made France the country that everyone copied. He’d also left it deep in debt, with the nobles paying no taxes, and that led in the end to the Revolution.',
    family: 'Son of Louis XIII', born: '5 September 1638, Saint-Germain-en-Laye', died: '1 September 1715, Versailles', married: 'Maria Theresa of Spain, then Madame de Maintenon', know: ['He was called the Sun King, after a part he danced in a ballet.'],
  },
  'louis-15': {
    text: 'Louis XV was the great-grandson of Louis XIV. He began as the most loved king that France had had, and ended as one of the most hated.',
    stories: [
      ['His governess saves his life', 'In 1712 measles killed his father, mother and brother in under a month. His governess hid the two-year-old from the doctors, who would have bled him, and probably saved his life. He was king at five. When he was ill in 1744, thousands prayed for him in the churches, and called him the Well-Beloved.'],
      ['Madame de Pompadour', 'Louis was shy, bored and never sure of himself. In 1745 he met Jeanne-Antoinette Poisson, whom he made Marquise de Pompadour. She was his lover for five years, and his friend and adviser until she died. She supported Voltaire, and the great encyclopedia. People blamed her for the taxes, and for the loss of the Seven Years’ War.'],
      ['France loses Canada and India', 'In that war, which ended in 1763, France lost Canada and nearly everything in India to Britain. In 1757 a servant called Damiens had stabbed him with a penknife, and was pulled apart by horses in front of a crowd.'],
    ],
    fits: '“After us, the flood,” is what he or Pompadour is said to have said. He tried to make the nobles pay tax, but too late. When he died of smallpox in 1774 his coffin was taken off at night, so that people wouldn’t throw things at it. His grandson, Louis XVI, heard the crowd of courtiers running towards him, and said: “Protect us, Lord, for we reign too young.”',
    family: 'Great-grandson of Louis XIV', born: '15 February 1710, Versailles', died: '10 May 1774, Versailles', married: 'Marie Leszczyńska', know: ['France bought Corsica in 1768, the year before Napoleon was born there.'],
  },
  'louis-16': {
    text: 'Louis XVI, grandson of Louis XV, was king when the French Revolution began. He was guillotined in 1793.',
    stories: [
      ['A shy king and an unpopular queen', 'Louis was 19, kind, shy and overweight. He liked hunting, maps and making locks, and couldn’t make up his mind. He’d been married at 15 to Marie Antoinette, who was 14 and the daughter of the Empress of Austria. She was bored, spent money and was hated. She never said “Let them eat cake”.'],
      ['The Revolution begins in 1789', 'France was broke, and helping America to win its independence had made it worse. The nobles wouldn’t pay. So he called the Estates General, a kind of parliament that hadn’t met for 175 years. It took on a life of its own. On 14 July crowds stormed the Bastille, a prison in Paris, to get gunpowder. In October thousands of women marched to Versailles about the price of bread, and brought the family back to Paris.'],
      ['The royal family tries to escape', 'In June 1791 they slipped out, dressed as servants of a Russian lady. A postmaster knew his face, it’s said from the money. They were stopped at a small town and taken back, past silent crowds. When Austria and Prussia attacked, people were sure that he was on their side, and in fact he’d been writing to them.'],
      ['He is put to death', 'In August 1792 the palace was stormed. In January 1793 he was found guilty of treason, and voted to death by a very small majority. “I die innocent,” he said, and the drums drowned out the rest.'],
    ],
    fits: 'Marie Antoinette followed him that October, and their son of ten died in prison. It had been a kingdom for over a thousand years. The republic killed some 17,000 people in the Terror, fought most of Europe, and fell into the hands of a young general, Napoleon. Two of Louis’s brothers got the throne back later.',
    family: 'Grandson of Louis XV', born: '23 August 1754, Versailles', died: '21 January 1793, Paris', married: 'Marie Antoinette of Austria', know: ['He wrote “nothing” in his diary on the day the Bastille fell. He meant that he hadn’t shot anything.'],
  },
  'napoleon-1': {
    text: 'Napoleon Bonaparte was a soldier from Corsica who took power in France and conquered most of Europe. He lost it all, twice.',
    stories: [
      ['A soldier from Corsica takes power', 'Napoleon was born on Corsica the year after France bought it, and went to army school, where the others laughed at his accent. The Revolution drove out officers from noble families, and he rose fast. At 26 he was beating the Austrians all over Italy. He took an army to Egypt in 1798, came home without it, and seized power the next year.'],
      ['He becomes emperor and conquers Europe', 'In 1804 the Pope came to crown him, and Napoleon put the crown on his own head. He gave France one set of laws, the Code Napoléon, schools, a bank and good roads. He also brought back slavery in the colonies. At Austerlitz, Jena and Wagram he beat Austria, Russia and Prussia. He made his brothers kings. He divorced Joséphine, whom he loved, because she couldn’t give him a son.'],
      ['He loses his army in Russia', 'In 1812 he invaded Russia with about 600,000 men. Moscow was empty and on fire. He came back through the snow, and perhaps one man in ten got home. His enemies joined together, beat him at Leipzig, and took Paris in 1814.'],
      ['He comes back for a hundred days', 'The countries that had beaten Napoleon gave him the island of Elba to rule. Within a year he slipped away, and landed in France. When soldiers came to stop him, he opened his coat and said: “If any of you wants to shoot his emperor, here I am.” They cheered. He was beaten for good at Waterloo, on 18 June 1815.'],
    ],
    fits: 'The British sent him to St Helena, in the middle of the Atlantic, where he died at 51. Perhaps three million people or more had died in his wars. But he had spread the ideas of the Revolution, such as equality before the law, all over Europe. Louis XVI’s brother got the throne, and 33 years later the French elected Napoleon’s nephew.',
    know: ['He wasn’t short. He was about 5 feet 6 or 7, a little over average for the time.'],
    family: 'None: a new dynasty', born: '15 August 1769, Ajaccio, Corsica', died: '5 May 1821, St Helena', married: 'Joséphine de Beauharnais, then Marie Louise of Austria',
  },
  'louis-18': {
    text: 'Louis XVIII was the brother of Louis XVI, who had been guillotined. He got the throne when Napoleon fell, lost it for a hundred days, and got it back.',
    stories: [
      ['Twenty-three years abroad', 'Louis left Paris on the same night as his brother, in 1791, by another road, and wasn’t caught. When his brother’s little son, whom he counted as Louis XVII, died in prison in 1795, he called himself king. He was pushed from country to country, and ended up in a house in Buckinghamshire.'],
      ['He becomes king twice', 'In 1814 the countries that had beaten Napoleon put him on the throne. He was fat, had gout, and had to be wheeled about. When Napoleon landed the next March, he fled to Belgium at night. After Waterloo he came back “in the baggage of the enemy”, as people said.'],
      ['He keeps some of the changes of the Revolution', 'Louis knew that he couldn’t undo the Revolution. He kept Napoleon’s laws, a parliament that a few rich people could vote for, and freedom of religion. In the south, though, Catholic gangs murdered supporters of Napoleon. In 1820 his nephew was stabbed at the opera.'],
    ],
    fits: 'Louis tried to be king of both sides, and it mostly worked. He was the last French ruler to die on the throne, in 1824. The Bourbons, it was said, had “learned nothing and forgotten nothing”. That wasn’t quite fair to him, but it was true of his brother, Charles X.',
    family: 'Brother of Louis XVI', born: '17 November 1755, Versailles', died: '16 September 1824, Paris', married: 'Marie Joséphine of Savoy', 
  },
  'charles-10': {
    text: 'Charles X, the youngest brother of Louis XVI and Louis XVIII, wanted to be a king as in the old days. He lasted six years, until Paris threw him out.',
    stories: [
      ['A rich and wild young prince', 'As a young man he was handsome and fast-living, a friend of Marie Antoinette. He once won a bet with her that he could have a small castle built in 64 days. He was one of the first to run away in 1789, and lived for years at Holyrood in Edinburgh, where he couldn’t be arrested for his debts.'],
      ['He tries to bring back the old days', 'In 1825 he was crowned at Reims with all the ceremony of the Middle Ages, and touched sick people to cure them. He paid nobles for the land that they’d lost in the Revolution, and made stealing from a church punishable by death.'],
      ['Paris throws him out in 1830', 'In July 1830 he closed the newspapers, sent parliament home and took the vote from most of the few people who had it. Then he went hunting. Paris built barricades out of paving stones, and in three days it was over. “I would rather chop wood than reign like the King of England,” he’d said.'],
    ],
    fits: 'Delacroix’s painting Liberty Leading the People shows that July, and not the Revolution of 1789, as many think. Charles went back to Edinburgh. People were afraid of another republic, and took his cousin, Louis Philippe. France had just invaded Algeria, and stayed for 132 years.',
    family: 'Brother of Louis XVI and Louis XVIII', born: '9 October 1757, Versailles', died: '6 November 1836, Görz, now Gorizia, Italy', married: 'Maria Theresa of Savoy', 
  },
  'louis-philippe': {
    text: 'Louis Philippe was the last king of France. He was a cousin of the old royal family, and behaved more like a banker than a monarch.',
    stories: [
      ['His father voted to kill the king', 'Louis Philippe’s father, the Duke of Orléans, had joined the Revolution, called himself Philippe Égalité, and voted for the death of his cousin, Louis XVI. He was guillotined himself. Louis Philippe had fought for the Revolution, and then fled. He taught geography in Switzerland under a false name, and lived in Philadelphia.'],
      ['A king with an umbrella', 'In 1830, when Charles X was thrown out, he was offered the crown as “King of the French”, and not “of France”. He walked about Paris with an umbrella and shook people’s hands. Railways and factories were being built, and bankers did very well. The poor lived in terrible slums. A revolt in 1832 is the one in Les Misérables.'],
      ['A cartoonist draws him as a pear', 'A cartoonist, Charles Philipon, drew his fat face turning step by step into a pear, and soon there were pears chalked on every wall. People tried to kill him at least seven times. Once a man fired 25 guns at him at once, and killed 18 others.'],
    ],
    fits: 'Only one man in 30 or so could vote. In February 1848, after a bad harvest, soldiers shot into a crowd, and Paris rose. Louis Philippe left by a side door, and got to England as “Mr Smith”. Revolutions broke out all over Europe that spring. France became a republic again, and elected Napoleon’s nephew.',
    family: 'Distant cousin of Charles X', born: '6 October 1773, Paris', died: '26 August 1850, Claremont, Surrey', married: 'Maria Amalia of Naples and Sicily', 
  },
  'napoleon-3': {
    text: 'Napoleon III was the nephew of Napoleon I. He was the first president of France, and then its last monarch.',
    stories: [
      ['He escapes from prison dressed as a workman', 'Louis-Napoleon grew up in exile, sure that he was meant to rule France. He tried twice to start a revolt, and once had a tame vulture with him to look like an imperial eagle. He was locked up for life in the castle of Ham. After six years he shaved off his moustache, picked up a plank, and walked out as a workman.'],
      ['From president to emperor', 'After the revolution of 1848 he stood for president, and his name won him 74 per cent of the vote. He was allowed only one term. So on 2 December 1851 he took over with the army, and a year later was emperor. “Must we have a little Napoleon because we had a great one?” wrote Victor Hugo, and went to live on Guernsey.'],
      ['He rebuilds Paris', 'Napoleon had Baron Haussmann knock down the old, dark, crowded city and build wide avenues, sewers, parks and the opera house. It also made it harder to put up barricades. He fought beside Britain in the Crimea, and helped Italy to become one country. He tried to put an emperor of his own into Mexico, who was shot.'],
    ],
    fits: 'In 1870 Bismarck, the leader of Prussia, tricked him into war. Napoleon was ill, and was captured with his whole army at Sedan within weeks. Paris became a republic two days later, and France has never had a monarch since. Prussia made the German Empire out of its victory, and took Alsace and Lorraine, one of the causes of the First World War. He died in Kent.',
    know: ['He offered a prize for a cheap kind of butter, and got margarine.', 'His only son died fighting for the British against the Zulus.'],
    family: 'Nephew of Napoleon I', born: '20 April 1808, Paris', died: '9 January 1873, Chislehurst, Kent', married: 'Eugénie de Montijo',
  },
};
