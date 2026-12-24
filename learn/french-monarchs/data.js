// The Kings of France learning page: what to say about each reign in the quiz (quizzes/french-monarchs/data.js), by id.
//
//   text        a short summary, in our own words
//   family      how he was related to the one before
//   born, died  when and where
//   married     who to
//   know        a fact or two worth knowing
//   remember    a way to remember him, if there's a good one
//
// After a change: npm run check-learn

export const REIGNS = {
  'hugh-capet': {
    text: 'A great lord whom the others chose as king when the last of Charlemagne’s family died in a hunting accident. He controlled little more than the land round Paris, but every king of France until 1848 came from his family.',
    family: 'Not a son or brother of the last king, Louis V', born: 'About 940', died: '24 October 996', married: 'Adelaide of Aquitaine', know: ['Capet probably comes from a cape he wore.', 'He had his son crowned while he was alive, to make sure of the throne.', 'When Louis XVI was put on trial, he was called Citizen Louis Capet.'],
  },
  'robert-2': {
    text: 'Hugh’s son, known for his piety and his marriage troubles. The Pope threw him out of the Church for marrying his cousin Bertha. His third wife stirred up his sons to rebel against him.',
    family: 'Son of Hugh Capet', born: 'About 970, Orléans', died: '20 July 1031, Melun', married: 'Rozala of Italy, Bertha of Burgundy, then Constance of Arles', know: ['In 1022 he had heretics burned at Orléans, the first burnings of that kind in the west for centuries.'],
  },
  'henry-1': {
    text: 'He had to give Burgundy to his brother to keep the peace, and royal power sank to its lowest. He helped the young William of Normandy, then fought against him and lost.',
    family: 'Son of Robert II', born: '4 May 1008, Reims', died: '4 August 1060, Vitry-aux-Loges', married: 'Matilda of Frisia, then Anne of Kyiv', know: ['His second wife came all the way from Kyiv, and could write her name, which few at court could.', 'She brought the Greek name Philip into the French royal family.'],
  },
  'philip-1': {
    text: 'King at eight, and for 48 years. William, his vassal in Normandy, conquered England in 1066 and became more powerful than he was. He missed the First Crusade, as the Pope had banned him from the Church for running off with a count’s wife.',
    family: 'Son of Henry I', born: 'About 1052', died: '29 July 1108, Melun', married: 'Bertha of Holland, then Bertrade de Montfort', know: ['He made a joke about how fat William the Conqueror was, and it helped to start William’s last war.', 'He asked to be buried away from his ancestors, as he didn’t think he was worthy.'],
  },
  'louis-6': {
    text: 'He spent his reign beating the robber barons round Paris, one castle at a time, and made the king someone to be feared. Just before he died he married his son to Eleanor, heiress of a quarter of France.',
    family: 'Son of Philip I', born: '1081, Paris', died: '1 August 1137, Béthisy-Saint-Pierre', married: 'Lucienne de Rochefort, then Adelaide of Maurienne', know: ['He grew so fat that by his late forties he couldn’t get on a horse.', 'His adviser Suger rebuilt the church of Saint-Denis, the first in the Gothic style.'],
  },
  'louis-7': {
    text: 'A pious man who was meant for the Church. His crusade failed, and his marriage to Eleanor of Aquitaine ended in 1152. She married Henry of England eight weeks later, and took her lands with her.',
    family: 'Son of Louis VI', born: '1120', died: '18 September 1180, Paris', married: 'Eleanor of Aquitaine, Constance of Castile, then Adela of Champagne', know: ['Eleanor is said to have complained that she had married a monk, not a king.', 'Work on Notre-Dame in Paris began in his reign, in 1163.', 'He went to Canterbury to pray at Thomas Becket’s tomb.'],
  },
  'philip-2': {
    text: 'The king who made France a great power. He won Normandy and Anjou from King John of England, and beat an alliance of his enemies at Bouvines in 1214. He was the first to call himself king of France, and not of the Franks.',
    family: 'Son of Louis VII', born: '21 August 1165, Gonesse', died: '14 July 1223, Mantes', married: 'Isabella of Hainault, Ingeborg of Denmark, then Agnes of Merania', know: ['He went on the Third Crusade with Richard the Lionheart, and came home early.', 'He built the first Louvre, as a fort, and paved the streets of Paris.', 'He sent his second wife away the day after the wedding, and never said why.'],
  },
  'louis-8': {
    text: 'As a prince he was invited over by the English barons to replace King John, and held London for more than a year. As king he took Poitou and much of the south, and died on the way home.',
    family: 'Son of Philip II', born: '5 September 1187, Paris', died: '8 November 1226, Montpensier', married: 'Blanche of Castile', know: ['He was never crowned in England, so he isn’t counted as one of its kings.', 'His wife ran the country, and very well, while their son was a child.'],
  },
  'louis-9': {
    text: 'The model of a Christian king, who sat under an oak tree at Vincennes to hear ordinary people’s cases. He led two crusades. He was captured on the first, in Egypt, and died on the second, in Tunis.',
    family: 'Son of Louis VIII', born: '25 April 1214, Poissy', died: '25 August 1270, Tunis', married: 'Margaret of Provence', know: ['He’s the only French king to be made a saint. St Louis, Missouri, is named after him.', 'He built the Sainte-Chapelle in Paris to hold what he believed was Christ’s crown of thorns.', 'He made Jews wear a badge, and had thousands of their books burned.'],
  },
  'philip-3': {
    text: 'He was with his father in Tunis when he died, and brought the bones home. He was brave but easily led. He invaded Aragon for the Pope, and died of dysentery on the way back.',
    family: 'Son of Louis IX', born: '1 May 1245, Poissy', died: '5 October 1285, Perpignan', married: 'Isabella of Aragon, then Marie of Brabant', know: ['Marco Polo’s travels happened in his time.', 'His favourite, a former surgeon called Pierre de La Brosse, was hanged.'],
  },
  'philip-4': {
    text: 'Handsome, cold and always short of money. He fought with the Pope, and got a French one who moved to Avignon. He threw out the Jews and seized their property, then did the same to the Knights Templar.',
    family: 'Son of Philip III', born: '1268, Fontainebleau', died: '29 November 1314, Fontainebleau', married: 'Joan I of Navarre', know: ['The last head of the Templars is said to have cursed him from the fire. He was dead within the year.', 'The Templars were arrested on Friday 13 October 1307.', 'His daughter Isabella married Edward II of England, and overthrew him.'],
  },
  'louis-10': {
    text: 'He ruled for less than two years, and left his wife expecting a baby. He let serfs on royal land buy their freedom, and let the Jews back in.',
    family: 'Son of Philip IV', born: '4 October 1289, Paris', died: '5 June 1316, Vincennes', married: 'Margaret of Burgundy, then Clementia of Hungary', know: ['He built some of the first indoor courts for real tennis. He died after drinking cold wine when he was hot from a game.', 'His first wife was locked up for having an affair, and died in prison.'],
  },
  'john-1': {
    text: 'Louis X’s son, born five months after his father died. He was king for all five days of his life, the shortest reign of any French king. His uncle took over.',
    family: 'Son of Louis X', born: '15 November 1316, Paris', died: '20 November 1316, Paris', know: ['He’s called John the Posthumous.', 'A man in Siena claimed in the 1350s to be him, swapped at birth. He died in prison.'],
  },
  'philip-5': {
    text: 'He pushed aside Louis X’s little daughter Joan, and got an assembly to agree that no woman could inherit the crown. That rule came back to help start the Hundred Years’ War.',
    family: 'Uncle of John I, and brother of Louis X', born: 'About 1291, Lyon', died: '3 January 1322, Longchamp', married: 'Joan of Burgundy', know: ['He had only daughters who lived, so his own rule kept them off the throne.', 'He was known for good, careful government.'],
  },
  'charles-4': {
    text: 'The third of Philip IV’s sons to be king, and the last. He too left no son. His nephew Edward III of England had a claim through his mother, but the French chose a cousin, Philip of Valois.',
    family: 'Brother of Philip V', born: '18 June 1294, Clermont', died: '1 February 1328, Vincennes', married: 'Blanche of Burgundy, Marie of Luxembourg, then Jeanne d’Évreux', know: ['His family had passed the crown from father to son, or brother to brother, for 341 years.', 'His sister Isabella plotted against her husband, Edward II, from his court.'],
  },
  'philip-6': {
    text: 'The first Valois king. Edward III of England claimed his throne, and the Hundred Years’ War began in 1337. English archers beat him at Crécy in 1346, Calais fell, and the Black Death followed.',
    family: 'Cousin of Charles IV', born: '1293', died: '22 August 1350, Nogent-le-Roi', married: 'Joan the Lame of Burgundy, then Blanche of Navarre', know: ['The burghers of Calais, whom Rodin sculpted, gave themselves up to save their town in 1347.', 'The south-eastern region of Dauphiné was bought in his time, and so the heir to the throne came to be called the Dauphin.'],
  },
  'john-2': {
    text: 'The Black Prince captured him at Poitiers in 1356. Paris and the peasants rose up while he was away. He was let go for a huge ransom, but when a hostage escaped he went back to London, out of honour, and died there.',
    family: 'Son of Philip VI', born: '26 April 1319, Le Mans', died: '8 April 1364, London', married: 'Bonne of Luxembourg, then Joan of Auvergne', know: ['His portrait, in the Louvre, is one of the first of any person painted on its own since ancient times.', 'The franc was first made in 1360, to pay his ransom.'],
  },
  'charles-5': {
    text: 'A sickly, clever man who won back by patience what his father had lost in battle. His commander, Bertrand du Guesclin, wore the English down and avoided big fights.',
    family: 'Son of John II', born: '21 January 1338, Vincennes', died: '16 September 1380, Beauté-sur-Marne', married: 'Joan of Bourbon', know: ['He was the first heir to the throne to be called the Dauphin.', 'His collection of books was the beginning of the French national library.', 'He had the Bastille built.'],
  },
  'charles-6': {
    text: 'King at 11. In 1392 he went mad while riding through a wood and killed several of his own men, and he was never well for long again. His family fought over power, Henry V won at Agincourt, and he signed his kingdom away to him.',
    family: 'Son of Charles V', born: '3 December 1368, Paris', died: '21 October 1422, Paris', married: 'Isabeau of Bavaria', know: ['When he thought he was made of glass, he had iron rods sewn into his clothes so that he wouldn’t break.', 'He was nearly burned to death at a ball when the costumes caught fire.', 'His daughter Catherine married Henry V, and was grandmother to Henry VII.'],
  },
  'charles-7': {
    text: 'Half of France was in English hands, and he’d been cut out of the throne. In 1429 a peasant girl, Joan of Arc, told him God had sent her. She freed Orléans and saw him crowned. By 1453 the English had lost everything but Calais.',
    family: 'Son of Charles VI', born: '22 February 1403, Paris', died: '22 July 1461, Mehun-sur-Yèvre', married: 'Marie of Anjou', know: ['He did nothing to save Joan when the English burned her in 1431, but later had her name cleared.', 'His lover Agnès Sorel was the first to be openly recognised as a royal mistress.', 'He starved himself, for fear that his son would poison him.'],
  },
  'louis-11': {
    text: 'He plotted against everyone, his own father included, and was nicknamed the Universal Spider for his web of spies. His great enemy, Charles the Bold of Burgundy, died in battle in 1477, and he took Burgundy itself.',
    family: 'Son of Charles VII', born: '3 July 1423, Bourges', died: '30 August 1483, Plessis-lez-Tours', married: 'Margaret of Scotland, then Charlotte of Savoy', know: ['He dressed so badly that people took him for a poor pilgrim.', 'He set up a royal postal service.', 'He paid Edward IV of England to go home, and so ended the Hundred Years’ War for good.'],
  },
  'charles-8': {
    text: 'King at 13, with his clever sister Anne in charge. He married the heiress of Brittany, marched down Italy and took Naples in 1495, and was chased out again. It began 60 years of French wars in Italy.',
    family: 'Son of Louis XI', born: '30 June 1470, Amboise', died: '7 April 1498, Amboise', married: 'Anne of Brittany', know: ['He was on his way to watch a game of tennis when he hit his head on a doorway.', 'He brought Italian artists home with him, and so the Renaissance came to France.'],
  },
  'louis-12': {
    text: 'A cousin who took over when Charles VIII left no son, and had his first marriage ended so that he could marry the widow and keep Brittany. His wars in Italy came to nothing, but he was loved at home for low taxes.',
    family: 'Second cousin of Charles VIII’s father', born: '27 June 1462, Blois', died: '1 January 1515, Paris', married: 'Joan of France, Anne of Brittany, then Mary Tudor', know: ['He was called the Father of the People.', 'At 52 he married Henry VIII’s sister Mary, who was 18. He died within three months.', 'His badge was a porcupine.'],
  },
  'francis-1': {
    text: 'A tall, showy king who loved art, women and war. He brought Leonardo da Vinci to France and built Chambord. He was captured by his great rival, the emperor Charles V, at Pavia in 1525.',
    family: 'Cousin and son-in-law of Louis XII', born: '12 September 1494, Cognac', died: '31 March 1547, Rambouillet', married: 'Claude of France, then Eleanor of Austria', know: ['Leonardo brought the Mona Lisa with him, which is why it’s in Paris.', 'He threw Henry VIII in a wrestling match when they met in 1520.', 'He sent Jacques Cartier to explore Canada.', 'He made French the language of the law, in place of Latin.'],
  },
  'henry-2': {
    text: 'He had been a hostage in Spain for four years as a boy, in place of his father. He took Calais from the English in 1558. He was hurt at a tournament the next year, and died after ten days.',
    family: 'Son of Francis I', born: '31 March 1519, Saint-Germain-en-Laye', died: '10 July 1559, Paris', married: 'Catherine de’ Medici', know: ['His lover, Diane de Poitiers, was 20 years older than he was.', 'People later said that Nostradamus had foreseen his death.', 'Three of his sons became king, one after another.'],
  },
  'francis-2': {
    text: 'King at 15, and sickly. He had been married the year before to Mary, Queen of Scots, and her uncles, the Guises, ran the country. He died of an ear infection.',
    family: 'Son of Henry II', born: '19 January 1544, Fontainebleau', died: '5 December 1560, Orléans', married: 'Mary, Queen of Scots', know: ['He was king of Scots too, through his wife.', 'Mary went home to Scotland after his death.'],
  },
  'charles-9': {
    text: 'King at ten, with his mother, Catherine de’ Medici, in charge. Catholics and Protestants fought a string of civil wars. In August 1572 thousands of Protestants were murdered in Paris and beyond.',
    family: 'Brother of Francis II', born: '27 June 1550, Saint-Germain-en-Laye', died: '30 May 1574, Vincennes', married: 'Elisabeth of Austria', know: ['The massacre began days after his sister married the Protestant Henry of Navarre, with all the leading Protestants in town.', 'In his time the start of the year was moved to 1 January.', 'He died of tuberculosis at 23.'],
  },
  'henry-3': {
    text: 'He was king of Poland when his brother died, and slipped away in the night to take the French crown. He was caught between the Catholics and the Protestants, had the Catholic leader murdered, and was then murdered himself.',
    family: 'Brother of Charles IX', born: '19 September 1551, Fontainebleau', died: '2 August 1589, Saint-Cloud', married: 'Louise of Lorraine', know: ['The Polish court chased after him, to try to bring him back.', 'He surrounded himself with well-dressed young men, called the mignons.', 'He was his mother’s favourite.'],
    remember: 'Three brothers in a row ended the Valois: Francis II, Charles IX and Henry III.',
  },
  'henry-4': {
    text: 'The first Bourbon king, and a Protestant who turned Catholic to win Paris. The Edict of Nantes, in 1598, let Protestants worship. He rebuilt the country, and is still one of the best loved kings.',
    family: 'Distant cousin and brother-in-law of Henry III', born: '13 December 1553, Pau', died: '14 May 1610, Paris', married: 'Margaret of Valois, then Marie de’ Medici', know: ['A Catholic, François Ravaillac, stabbed him in his carriage when it was stuck in traffic.', 'He wished every peasant could have a chicken in the pot on Sundays.', 'He finished the Pont Neuf, now the oldest bridge in Paris.'],
  },
  'louis-13': {
    text: 'King at eight. He sent his mother away and left much of the governing to Cardinal Richelieu, who crushed the Protestants’ forts and the great nobles, and took on the Habsburgs in the Thirty Years’ War.',
    family: 'Son of Henry IV', born: '27 September 1601, Fontainebleau', died: '14 May 1643, Saint-Germain-en-Laye', married: 'Anne of Austria', know: ['The Three Musketeers is set in his reign.', 'He made wigs the fashion when he lost his hair.', 'His first son was born after 23 years of marriage.', 'He built a hunting lodge at Versailles.'],
  },
  'louis-14': {
    text: 'King at four, and for 72 years. He ran everything himself, and kept the nobles busy at his giant palace at Versailles. His wars made France the strongest country in Europe, and nearly bankrupt.',
    family: 'Son of Louis XIII', born: '5 September 1638, Saint-Germain-en-Laye', died: '1 September 1715, Versailles', married: 'Maria Theresa of Spain, then Madame de Maintenon', know: ['He was called the Sun King, after a part he danced in a ballet.', 'He took away the Protestants’ rights in 1685, and some 200,000 fled abroad.', 'His son and grandson both died before him.', 'Molière and Racine wrote for his court.'],
  },
  'louis-15': {
    text: 'Louis XIV’s great-grandson, and king at five. He was loved when he was young and hated by the end. He lost Canada and most of French India to Britain in the Seven Years’ War.',
    family: 'Great-grandson of Louis XIV', born: '15 February 1710, Versailles', died: '10 May 1774, Versailles', married: 'Marie Leszczyńska', know: ['Madame de Pompadour, his mistress, was also his adviser, and backed writers and artists.', '“After us, the flood” is often said to be his or hers.', 'France bought Corsica in 1768, the year before Napoleon was born there.', 'He died of smallpox.'],
  },
  'louis-16': {
    text: 'A shy, well-meaning man who liked hunting and mending locks. France was broke, partly from helping the Americans against Britain. The Revolution began in 1789. He tried to flee, was caught, and was guillotined in January 1793.',
    family: 'Grandson of Louis XV', born: '23 August 1754, Versailles', died: '21 January 1793, Paris', married: 'Marie Antoinette of Austria', know: ['He wrote “nothing” in his diary on the day the Bastille fell. He meant that he hadn’t shot anything.', 'Marie Antoinette almost certainly never said “Let them eat cake”.', 'His son, a boy of ten, died in prison, and is counted as Louis XVII.'],
  },
  'napoleon-1': {
    text: 'A Corsican artillery officer who seized power in 1799 and conquered most of Europe. His invasion of Russia in 1812 destroyed his army. He was sent to Elba, came back for the Hundred Days, and lost at Waterloo.',
    family: 'None: a new dynasty', born: '15 August 1769, Ajaccio, Corsica', died: '5 May 1821, St Helena', married: 'Joséphine de Beauharnais, then Marie Louise of Austria', know: ['He crowned himself in 1804, with the Pope looking on.', 'He wasn’t short. He was about 5 feet 6 or 7, a little over average for the time.', 'His laws, the Code Napoléon, are still the basis of French law.', 'He brought back slavery in the French colonies in 1802.'],
  },
  'louis-18': {
    text: 'Louis XVI’s brother, who’d spent more than 20 years in exile. The allies put him on the throne in 1814. He ran away when Napoleon came back, and returned after Waterloo. He was fat, unwell and fairly moderate.',
    family: 'Brother of Louis XVI', born: '17 November 1755, Versailles', died: '16 September 1824, Paris', married: 'Marie Joséphine of Savoy', know: ['He spent some of his exile at Hartwell House, in Buckinghamshire.', 'He was the last French ruler to die while still on the throne.'],
  },
  'charles-10': {
    text: 'The youngest brother, who wanted to put things back to how they’d been before 1789. When he closed down the newspapers and cut the vote in 1830, Paris rose up for three days, and he fled.',
    family: 'Brother of Louis XVI and Louis XVIII', born: '9 October 1757, Versailles', died: '6 November 1836, Görz, now Gorizia, Italy', married: 'Maria Theresa of Savoy', know: ['Delacroix’s Liberty Leading the People is about the rising that threw him out.', 'He went back to Holyrood Palace in Edinburgh, where he had lived in exile before.', 'France invaded Algeria just before he fell.'],
  },
  'louis-philippe': {
    text: 'From a junior branch of the family, and picked as a king the middle classes could live with. He carried his own umbrella. He grew less and less popular, and another revolution drove him out in 1848.',
    family: 'Distant cousin of Charles X', born: '6 October 1773, Paris', died: '26 August 1850, Claremont, Surrey', married: 'Maria Amalia of Naples and Sicily', know: ['His father had voted for Louis XVI’s death, and was then guillotined himself.', 'He escaped to England as “Mr Smith”.', 'He was drawn so often as a pear that the pear became a sign for him.', 'He was the last king of France.'],
  },
  'napoleon-3': {
    text: 'Napoleon’s nephew, elected president in 1848, who made himself emperor four years later. He turned Paris into the city of wide avenues that we know. He blundered into war with Prussia in 1870 and was taken prisoner.',
    family: 'Nephew of Napoleon I', born: '20 April 1808, Paris', died: '9 January 1873, Chislehurst, Kent', married: 'Eugénie de Montijo', know: ['He was both the first president of France and its last monarch.', 'He offered a prize for a cheap kind of butter, and got margarine.', 'His only son died fighting for the British against the Zulus.', 'He’s buried at Farnborough, in Hampshire.'],
  },
};
