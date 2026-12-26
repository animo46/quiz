// What to say about each World Heritage site in the World Geography quizzes (quizzes/map/topics/heritage.js), by its code.
//
//   text      a short summary, in our own words
//   listed    the year it joined the World Heritage list
//   from      how old it is, or how long it’s been a park, if that’s worth saying
//   stories   [title, text], each about the place itself: name people and places afresh, and say who they are
//   fits      where it is among its neighbours, and what it has meant to the people round it
//   know      a fact or two that the stories leave out (optional)
//   remember  a way to remember it, if there’s a good one
//
// After a change: npm run check-learn

export const HERITAGE = {
  rome: {
    text: 'Rome was the heart of the Roman Empire and is the centre of the Catholic Church, with buildings from nearly 3,000 years side by side.',
    stories: [
      ['The opening of the Colosseum', 'The emperor Titus opened the Colosseum in AD 80 with 100 days of games. Nine thousand animals were killed, and there were gladiators, and perhaps a sea battle. Emperors paid, and it was free. Women and slaves sat at the top. For hundreds of years after that people carted its stone away for churches and palaces, goats grazed in it, and one pope wanted to make it a wool mill. A cross stands there now.'],
    ],
    fits: 'Rome was a village of huts on a hill, then a republic, and by AD 117 the capital of everything from Scotland to Iraq. When the empire in the west fell in 476 the popes stayed. Michelangelo and Bernini rebuilt it for them. Italy made it its capital in 1871. You can walk from the Pantheon, 1,900 years old and still with its first roof, to a palace by Mussolini. The Vatican is inside it, and Pompeii shows how ordinary Romans lived.',
    listed: 1980, from: 'Founded, by tradition, in 753 BC',
    know: ['The Colosseum could hold at least 50,000 people.', 'Visitors throw about a million euros a year into the Trevi Fountain, which goes to charity.'],
  },
  vatican: {
    text: 'Vatican City is the smallest country in the world, and the whole of it is on the list. It holds St Peter’s Basilica and the Vatican Museums.',
    stories: [
      ['Michelangelo’s back', 'Pope Julius II made Michelangelo paint the ceiling of the Sistine Chapel, although he said that he was a sculptor. He stood on a platform for four years with his head bent back and paint dripping in his eyes, and wrote a rude poem about it. He put over 300 people up there. When he came back at 60 to do the Last Judgment, an official complained that they had no clothes on, so he painted that man in hell with the ears of a donkey.'],
    ],
    fits: 'Vatican City has been a country only since 1929, when the pope and Mussolini made a deal. Before 1870 popes ruled the whole middle of Italy. St Peter’s stands where the apostle Peter is said to be buried, and it was paid for partly by selling forgiveness, which is what made Martin Luther so angry. The Swiss Guard have looked after the popes since 1506. When a new one’s been chosen white smoke comes out of the chapel’s chimney.',
    listed: 1984, from: 'Mostly 15th to 17th century',
  },
  paris: {
    text: 'The banks of the Seine run through the middle of Paris, past eight centuries of building, from Notre-Dame and the Louvre to the Eiffel Tower.',
    stories: [
      ['The night that Notre-Dame burned', 'On the evening of 15 April 2019 smoke came from the roof of Notre-Dame. Crowds sang hymns on the bridges as the spire fell through. The fire brigade’s chaplain, Jean-Marc Fournier, went in for the crown of thorns, which people believe Jesus wore. The oak in the roof was 850 years old. Carpenters cut 2,000 new trees with axes, as it was done the first time, and it was open again in five years.'],
    ],
    fits: 'The Seine is where Paris began, on an island, the Île de la Cité. Going down the river you go through time, from the cathedral of the 1100s, past the Louvre, a palace that the Revolution made into a museum, to the squares where the king lost his head and the iron tower that artists hated. In the 1850s Baron Haussmann knocked down the old lanes and made the wide streets. Versailles is where the kings went to get away from it.',
    listed: 1991, from: '12th to 20th century',
    know: ['The Eiffel Tower was built for a world’s fair in 1889 and was meant to stand for 20 years.'],
  },
  versailles: {
    text: 'The Palace of Versailles is the enormous palace that Louis XIV made out of a hunting lodge, a short way west of Paris.',
    stories: [
      ['The women’s march', 'On 5 October 1789 thousands of women from the markets of Paris, sick of the price of bread, walked 12 miles to Versailles in the rain with knives and a cannon. In the morning they broke in, and killed two guards. Queen Marie Antoinette ran to the king by a secret passage. They made the royal family come back to Paris with them, in a crowd that sang about bringing home “the baker, the baker’s wife and the baker’s boy”. They never returned.'],
    ],
    fits: 'Louis XIV moved to Versailles in 1682 so as to have all the great nobles under his eye, holding his shirt while he dressed. Thousands lived there, and it had hardly a lavatory. Every king in Europe wanted one like it, and so there’s Schönbrunn, and the palaces of St Petersburg. In 1871 the Germans declared their empire in the Hall of Mirrors to rub it in, and in 1919 France had them sign the peace in the same room. Marie Antoinette’s toy farm is in the garden.',
    listed: 1979, from: '17th century',
  },
  'mont-saint-michel': {
    text: 'Mont-Saint-Michel is an abbey on a rocky island off Normandy, with a village at its feet and some of the biggest tides in Europe round it.',
    stories: [
      ['The angel’s finger', 'In 708 Saint Aubert, the bishop of Avranches, dreamed that the Archangel Michael told him to build a church on a rock in the sea. He took no notice, twice. The third time, the angel poked him in the head and burned a hole. His skull, with the hole, is in a church at Avranches. The Normans built the abbey on top, on a point as sharp as a needle, by putting chapels all round it to stand on.'],
    ],
    fits: 'Mont-Saint-Michel is on the border of Normandy and Brittany. Pilgrims crossed the sand to it for 1,000 years, and some drowned, for the tide comes in as fast as a person can walk, or faster. After the Revolution it was a prison. In 2014 a bridge was put in place of the old road, so that it’s an island again. Cornwall has a smaller St Michael’s Mount, which belonged to the same monks. About 25 people live there, and three million come.',
    listed: 1979, from: 'Abbey begun in the 11th century',
    know: ['The English besieged it for years in the Hundred Years’ War, and never took it.'],
    remember: 'Cornwall has a small sister, St Michael’s Mount.',
  },
  acropolis: {
    text: 'The Acropolis is the rock above Athens with the Parthenon, a temple to the goddess Athena, on top.',
    stories: [
      ['Whose marbles?', 'Between 1801 and 1812 the men of Lord Elgin, the British ambassador, took about half of the carvings that were left on the Parthenon and sent them home. Greece was ruled by the Turks, and he said that they’d let him. It ruined him, and his wife left. The British Museum bought them in 1816. The poet Lord Byron called him a thief. In Athens there’s a museum with gaps left where they’d go.'],
    ],
    fits: 'The Parthenon went up between 447 and 432 BC, when Athens had just beaten the Persians and had other cities’ money to spend. Pericles, its leader, wanted it to be talked about for ever. There isn’t a straight line in it: the columns lean in so that it looks right. It’s been a temple, a church and a mosque. Below it is the theatre where the first plays were put on. Half of the banks and parliaments in the world are copies of it.',
    listed: 1987, from: 'Mostly 5th century BC',
    know: ['The Parthenon was fairly whole until 1687, when gunpowder stored in it was hit by a Venetian shell.'],
  },
  istanbul: {
    text: 'Istanbul’s historic areas are the old centre of a city that was the capital of the Eastern Roman and Ottoman empires.',
    stories: [
      ['Greater than Solomon', 'In January 532 a riot at the chariot races burned down half of Constantinople, and the main church with it. The emperor Justinian was going to run away, but his wife, Theodora, who’d been an actress, said that she’d rather die an empress. He stayed. In less than six years he had Hagia Sophia built, with a dome that seems to hang from the sky. “Solomon, I have outdone you,” he’s said to have cried when he walked in.'],
    ],
    fits: 'Istanbul is between Europe and Asia, on the water that joins the Black Sea to the Mediterranean, so everybody’s wanted it. Constantine made it the new Rome in 330. Mehmed the Conqueror took it in 1453, at 21, with a gun so big that 60 oxen pulled it. Sultans lived in Topkapı Palace with hundreds of wives and slaves. Sinan, the greatest Ottoman builder, gave it its line of domes. It stopped being the capital in 1923. Trains from Paris ended here.',
    listed: 1985, from: 'From the 4th century',
    know: ['Hagia Sophia, finished in 537, has been a cathedral, a mosque, a museum and a mosque again.', 'The city was called Byzantium, then Constantinople.'],
  },
  alhambra: {
    text: 'The Alhambra is the hilltop palace and fortress of the last Muslim rulers of Spain, above Granada, known for its carved plaster, tiles and fountains.',
    stories: [
      ['Tales of the Alhambra', 'By 1829 the Alhambra was a ruin with tramps living in it. Washington Irving, the American who wrote Rip Van Winkle, got leave to stay in the queen’s rooms, with a guide who was the son of the people who lived there. He listened to stories of buried gold and Moorish ghosts, and put them in a book. Travellers came, and then it was mended. A plaque marks his room.'],
    ],
    fits: 'Muslims ruled some or all of Spain for nearly 800 years, and at the end they had only Granada. The Nasrid sultans built the Alhambra in the 1200s and 1300s while they paid the Christians to leave them alone. “There is no victor but God” is written on its walls 9,000 times. Water runs through every room, for people who’d come from the desert. Later Charles V put a big round palace in the middle of it. Córdoba’s mosque is the other great building that they left.',
    listed: 1984, from: 'Mostly 13th and 14th century',
    know: ['Its name is Arabic for the red one.', 'Granada fell to Ferdinand and Isabella in 1492, the year Columbus sailed.'],
  },
  gaudi: {
    text: 'The works of Antoni Gaudí on the list are seven buildings by the Catalan architect in and near Barcelona, all curves, colours and broken tiles.',
    stories: [
      ['God is not in a hurry', 'Antoni Gaudí worked on the Sagrada Família for 43 years, and at the end slept in it. When people asked when it would be done he said, “My client is not in a hurry.” On 7 June 1926 a tram knocked him down. He was so shabby that they took him for a beggar and he went to the paupers’ hospital. The next day friends found him, and he wouldn’t be moved. He’s buried under the church.'],
    ],
    fits: 'Gaudí’s buildings went up between about 1883 and 1926, when Barcelona was rich from cloth and Catalans wanted a style of their own. Eusebi Güell, a businessman, let him do what he liked. He looked at bones, shells and trees, and hung up chains with weights to find the best arch. In London and Paris it was called Art Nouveau. The church has gone on for over 140 years, longer than the pyramids, and its tallest tower was finished in 2026.',
    listed: 1984, from: '1883 to 1926',
    know: ['They include Park Güell, Casa Batlló and part of the Sagrada Família, which was begun in 1882.'],
  },
  stonehenge: {
    text: 'Stonehenge is a ring of standing stones on Salisbury Plain, lined up with sunrise in midsummer and sunset in midwinter.',
    stories: [
      ['Merlin and the giants', 'A writer called Geoffrey of Monmouth said in about 1136 that giants had brought Stonehenge from Africa to Ireland, and that the wizard Merlin moved it here by magic. He was right that the stones had come a long way. In 2024 scientists found that the flat Altar Stone had come from the north-east of Scotland, over 430 miles off. Nobody had wheels. They may have come by sea, or it may have been a way to join people together.'],
    ],
    fits: 'Stonehenge is the best known of over 1,000 stone circles in Britain and Ireland, and the only one with lintels on top. The people who began it were among the first farmers. By the time that the big stones were up, in about 2500 BC, others were on their way from Europe with metal, and took over almost entirely. Avebury, near by, is far bigger. Orkney’s are older. The Druids came 2,000 years later, though some dress up and go there at midsummer.',
    listed: 1986, from: 'About 3000 to 1600 BC',
    know: ['The site was sold at auction for £6,600 in 1915.'],
  },
  'tower-of-london': {
    text: 'The Tower of London is William the Conqueror’s castle on the Thames. It has been a palace, a prison, a zoo and a mint, and it still holds the Crown Jewels.',
    stories: [
      ['The princes in the Tower', 'In 1483 Edward V, who was 12, was brought to the Tower to wait to be crowned, and his brother Richard, who was nine, came to keep him company. Their uncle had himself made king as Richard III. The boys were seen playing in the garden, then at the windows, and then not at all. In 1674 workmen found the bones of two children in a box under some stairs. Nobody’s ever been sure.'],
    ],
    fits: 'William the Conqueror began the White Tower in the 1070s to keep the people of London in their place, with stone from Normandy. Kings lived there and kept lions, and a polar bear on a chain that fished in the Thames. It was where you went by boat, by Traitors’ Gate, and often didn’t come out: two of Henry VIII’s queens, Thomas More, and Guy Fawkes. The last person to be shot in it was a German spy, in 1941. The Beefeaters lock up every night at 9.53.',
    listed: 1988, from: 'Begun in 1066',
    know: ['Anne Boleyn and Lady Jane Grey were beheaded inside it.', 'Legend says the kingdom will fall if its ravens leave.'],
  },
  edinburgh: {
    text: 'The Old and New Towns of Edinburgh are two halves of a city that couldn’t be more different: the crowded medieval Old Town along its ridge, and the straight Georgian streets of the New Town.',
    stories: [
      ['Deacon Brodie', 'William Brodie was a cabinet maker in the Old Town of Edinburgh, and sat on the council. By day he fitted locks for the best people. By night he took copies of the keys and robbed them, to pay for his gambling. He was hanged in 1788 in front of 40,000 people, and it’s said that he’d improved the gallows himself. Robert Louis Stevenson had a cupboard made by him in his bedroom, and wrote Jekyll and Hyde.'],
    ],
    fits: 'The Old Town grew down one ridge from the castle, and since there was no room it went up, to 14 floors, the first tall flats in Europe. Rich and poor lived on the same stairs, and slops went out of the window with a shout of “Gardyloo!” From 1767 anyone who could afford it moved over to the New Town, with its squares and crescents. So the city split in two. Bath is the other great Georgian town. The festival fills both.',
    listed: 1995, from: 'Medieval, and from 1767',
    know: ['James Craig was 26 or so when he won the competition to design the New Town.'],
  },
  'giants-causeway': {
    text: 'The Giant’s Causeway is about 40,000 stone columns on the north coast of Northern Ireland, made as lava cooled and cracked. Most have six sides.',
    stories: [
      ['The woman who told the world', 'For a long time only local people knew of the Causeway. In 1740 Susanna Drury, a painter from Dublin, spent three months there in all weathers, and made four pictures of it. They were printed, and went to scientists all over Europe, who began to argue. “Worth seeing? Yes,” said Samuel Johnson when he was asked, “but not worth going to see.” He never went. A railway for tourists came in 1883.'],
    ],
    fits: 'The lava came up as the Atlantic began to open, about 60 million years ago, when it was as warm there as the south of Europe. It cracked as it shrank, like mud in the Sun. The same thing happened at Fingal’s Cave in Scotland, and at the Devils Postpile in California. It’s on the coast of County Antrim, and it’s the only natural World Heritage site in Northern Ireland. A ship of the Spanish Armada, the Girona, sank just by it with nearly 1,300 men.',
    listed: 1986, from: 'About 60 million years ago',
    know: ['In legend the giant Finn McCool built it to walk to Scotland, where there are matching columns on the island of Staffa.'],
  },
  florence: {
    text: 'Florence is the city where the Renaissance began, with its great dome, the Uffizi gallery and the Ponte Vecchio.',
    stories: [
      ['The dome that nobody could build', 'Florence had begun a cathedral so wide that nobody knew how to put a roof on it. For 100 years there was a hole. In 1418 there was a competition, and Filippo Brunelleschi, a goldsmith with a bad temper, wouldn’t say how he’d do it. He showed the judges how to stand an egg on its end. He built two domes, one inside the other, with bricks laid in a pattern like fish bones, and the men had their lunch up there with wine and water.'],
    ],
    fits: 'Florence got rich from wool and banking, and its gold coin, the florin, was used all over Europe. The Medici paid for Botticelli, Leonardo and Michelangelo, who all lived there within about 50 years. Dante, who made Italian a language for poetry, was thrown out of it in 1302. In 1497 a monk, Savonarola, had people burn their mirrors and paintings in the square, and the next year they burned him there. Rome took the artists after that. The river flooded it in 1966.',
    listed: 1982, from: 'Mostly 14th to 16th century',
    know: ['Brunelleschi’s dome is still the largest ever built in brick.'],
  },
  venice: {
    text: 'Venice is a city on more than 100 small islands, with canals for streets. It was one of the richest trading powers of the Middle Ages.',
    stories: [
      ['Married to the sea', 'Every year from about 1177 the doge, the ruler of Venice, was rowed out in a golden boat and threw a ring into the water. “We wed thee, sea,” he said. The city lived by it. In 828 two merchants stole the body of Saint Mark from Egypt, under a load of pork so that the Muslim guards wouldn’t look. In 1204 a blind doge of over 90 led a crusade against Constantinople, and brought home its bronze horses.'],
    ],
    fits: 'Venice was founded by people who ran into the marshes to get away from the barbarians, and it was a republic for over 1,000 years. Pepper and silk came through it from the East until the Portuguese sailed round Africa. Marco Polo, Vivaldi and Casanova came from there, and the first ghetto was on one of its islands. Napoleon finished it in 1797. It had 175,000 people in 1951 and now has under 50,000, and up to 100,000 visitors a day, who have to pay to get in.',
    listed: 1987, from: 'From the 5th century',
    know: ['It stands on millions of wooden piles driven into the mud.', 'Since 2020 a row of barriers has been raised to hold back the highest tides.'],
  },
  pompeii: {
    text: 'Pompeii is a Roman town near Naples that was buried by ash when Vesuvius erupted, with its streets, shops and wall paintings still there.',
    stories: [
      ['The last day', 'In the autumn of AD 79 Pliny, who was 17, watched from over the bay as a cloud like a pine tree went up from Vesuvius. His uncle, who commanded the fleet, sailed off to save people, and died on the beach. In Pompeii bread was in the ovens. Stones fell for hours, and then a wave of hot gas and ash came down. In 1863 Giuseppe Fiorelli thought of pouring plaster into the holes, and there they were, with their hands over their faces.'],
    ],
    fits: 'Pompeii was an ordinary town of 11,000 or so, and that’s why we love it. There are takeaway counters, a “beware of the dog”, and rude words on the walls. Rich Romans had villas near by. Herculaneum, nearer the volcano, was buried deeper, and has wooden beds and burnt scrolls, which computers have now begun to read. It was dug up from 1748, and rooms all over Europe were painted in its red. Three million people live round the volcano today.',
    listed: 1997, from: 'Buried in AD 79',
    know: ['Many of the bodies are plaster casts: the ash set round people and left hollows.', 'About a third of it hasn’t been dug up yet.'],
  },
  pisa: {
    text: 'The Piazza del Duomo in Pisa holds a cathedral, a baptistery and a bell tower on a wide green lawn. The tower leans because the ground under it is soft on one side.',
    stories: [
      ['Galileo’s experiment', 'Galileo, who was born in Pisa in 1564, is said to have dropped two balls, a heavy one and a light one, from the top of the tower, to show that they’d land together. Everyone since Aristotle had thought that the heavier would be faster. He may only have thought about it. An astronaut, David Scott, did it on the Moon in 1971 with a hammer and a feather, and they hit the dust at the same time.'],
    ],
    fits: 'Pisa was a sea power in the 1000s, and began its cathedral with treasure that it had taken from the Muslims of Sicily. The tower is only its bell tower. Wars kept stopping the work, 200 years of it, and that let the ground settle, or it would have fallen. Later the river silted up and Florence took the town. In 1944 an American sergeant was sent to see if Germans were in it, and found it too beautiful to shell. It’s safe for 200 years or more.',
    listed: 1987, from: '11th to 14th century',
    know: ['It leaned from about the third floor, in 1178.', 'Work finished in 2001 pulled it back by about 40 centimetres.'],
  },
  kremlin: {
    text: 'The Kremlin is the walled fortress at the heart of Moscow. Red Square is beside it, with St Basil’s Cathedral.',
    stories: [
      ['The boy who landed in Red Square', 'On 28 May 1987 Mathias Rust, a German of 18 with 50 hours of flying lessons, took off from Helsinki in a hired plane. He wanted to build a bridge between East and West. The whole Soviet air defence missed him or thought that he was a farmer. He went round Red Square three times and landed on a bridge by St Basil’s. People asked for his autograph. He got four years, and served 14 months. The defence minister lost his job.'],
    ],
    fits: 'A wooden fort stood here in 1156. Ivan the Great brought Italians to build the red walls and the cathedrals in the 1480s. Ivan the Terrible had St Basil’s built when he’d beaten the Tatars, and the story that he had its architect blinded isn’t true. Peter the Great moved to St Petersburg, and Napoleon tried to blow it up. In 1918 Lenin made it the capital’s heart again. Stalin watched the parades from Lenin’s tomb. Presidents still rule from it.',
    listed: 1990, from: 'Mostly 15th and 16th century',
    know: ['Lenin’s body has been on show in Red Square since 1924.', 'Krasnaya, the Russian word for red, once meant beautiful too.'],
  },
  'st-petersburg': {
    text: 'St Petersburg is the city Peter the Great built on a marsh to be Russia’s window on the West, full of canals and palaces.',
    stories: [
      ['The mad monk', 'Grigori Rasputin, a peasant from Siberia, seemed to be able to stop the bleeding of the tsar’s sick son. The empress thought that God had sent him, and he told her whom to make minister. In December 1916 Prince Felix Yusupov asked him to his palace in St Petersburg and gave him cakes with poison in. He asked for more wine. They shot him, and he got up. They shot him again and threw him in the river. That’s Yusupov’s story, anyway.'],
    ],
    fits: 'Peter the Great took this swamp from Sweden in 1703, and tens of thousands of serfs died building on it. The palaces are by Italians, and the canals make you think of Amsterdam. Dostoevsky’s murderer walks its back streets. The revolution of October 1917 began here, with a blank shot from the ship Aurora. In the Second World War the Germans shut it in for 872 days, and about a million people starved. Vladimir Putin was born there. Moscow is the older rival.',
    listed: 1990, from: 'From 1703',
    know: ['The Winter Palace is now the Hermitage, one of the largest museums in the world.', 'The city was Petrograd from 1914 and Leningrad from 1924 to 1991.'],
  },
  prague: {
    text: 'Prague has one of the best preserved old centres in Europe, with a castle on the hill, the Charles Bridge and an astronomical clock from 1410.',
    stories: [
      ['The men in the window', 'On 23 May 1618 Protestant lords marched up to Prague Castle and threw two of the emperor’s Catholic officials, and their secretary, out of a window 20 metres up. They lived. The Catholics said that angels had caught them, and the Protestants said that it was a heap of dung. The secretary was later made a baron “of Highfall”. The Thirty Years’ War, which killed about a third of the people of Germany, started with it.'],
    ],
    fits: 'Prague was the capital of the kingdom of Bohemia, and under Charles IV, in the 1300s, of the whole Holy Roman Empire. He gave it the bridge and the first university in central Europe. In 1600 Rudolf II filled it with alchemists. The Jews’ quarter has a story of a man of clay, the Golem. Kafka worked in an insurance office here. In 1968 Soviet tanks drove in to stop a kinder sort of communism. In 1989 crowds jingled their keys, and it was over.',
    listed: 1992, from: '11th to 18th century',
    know: ['It has never been badly bombed or burned down.'],
  },
  schonbrunn: {
    text: 'Schönbrunn Palace is the summer palace of the Habsburgs in Vienna, with 1,441 rooms.',
    stories: [
      ['Mozart’s kiss', 'In October 1762 Wolfgang Mozart, who was six, played for the empress Maria Theresa at Schönbrunn. He then jumped into her lap and kissed her. He slipped on the floor, and her daughter, who was seven, picked him up. “You’re good,” he said, “I’ll marry you when I grow up.” She was Marie Antoinette. It may not be true about the marrying. They died within two years of each other, she by the guillotine.'],
    ],
    fits: 'Schönbrunn was the Habsburgs’ answer to Versailles, painted yellow. Maria Theresa had 16 children, and ran the empire from it. Napoleon stayed there twice, and his only son died there. Franz Joseph was born in it in 1830 and died in it in 1916, on an iron bed, after 68 years on the throne. Two years later the last emperor signed the empire away in the Blue Chinese Room. In 1961 President Kennedy and Khrushchev met there. It’s in Vienna.',
    listed: 1996, from: '18th century',
    know: ['Its zoo, opened in 1752, is the oldest in the world.'],
  },
  cologne: {
    text: 'Cologne Cathedral is a Gothic cathedral with twin spires that took more than 600 years to finish.',
    stories: [
      ['The church that stayed up', 'Cologne Cathedral was hit by 14 bombs in the Second World War, and everything round it was flattened, but it stood there. American pilots used it to find their way. Money had run out in about 1560, and for 300 years a wooden crane sat on top of one tower, and people got fond of it. In the 1800s somebody found half of the plans for the front in an attic in Darmstadt and the rest in Paris. It was finished in 1880.'],
    ],
    fits: 'The cathedral was begun in 1248, in the new style from France, because Cologne had the bones of the Three Kings, stolen from Milan in 1164, and pilgrims needed room. For the kings of Prussia, who paid to finish it, it stood for a new Germany. For four years, until 1884, no building on Earth was higher. People say that when it’s done the world will end, so there’s always some scaffolding on it. Gothic churches began near Paris, at Saint-Denis, in the 1140s.',
    listed: 1996, from: '1248 to 1880',
  },
  dubrovnik: {
    text: 'Dubrovnik is a walled city on the Adriatic, once a rich little republic called Ragusa.',
    stories: [
      ['The first quarantine', 'In 1377, when plague was going round, the council of Dubrovnik ordered that anyone from an infected place must stay on an island for 30 days before they came in. Nobody had done it before. Later it was 40 days, and the Italian for that, quaranta, gave us the word. The city also had an orphanage from 1432, and banned the trade in slaves in 1416. Over a gate it says, “Liberty is not well sold for all the gold.”'],
    ],
    fits: 'Dubrovnik, or Ragusa, stayed free for 450 years by paying everyone, Venice, Hungary and then the Ottoman sultan. Its ruler was changed every month so that nobody would get ideas. An earthquake in 1667 killed thousands and it was built again all alike. Napoleon ended it in 1808. “Argosy”, a word for a rich ship, comes from its name. In December 1991 the Yugoslav army shelled it from the hill. Now cruise ships fill its one main street. Split, up the coast, is a Roman emperor’s palace.',
    listed: 1979, from: 'Mostly 13th to 17th century',
    know: ['It was King’s Landing in Game of Thrones.'],
  },
  auschwitz: {
    text: 'Auschwitz-Birkenau, in Poland, was the largest of the Nazi death camps. About 1.1 million people were murdered here, about a million of them Jews.',
    stories: [
      ['The man who went in on purpose', 'In September 1940 Witold Pilecki, a Polish officer, walked into a round-up in Warsaw so as to be sent to Auschwitz. He wanted to find out what it was. For two and a half years he sent out reports, and got people together to help each other. He told the Allies about the gas chambers. In April 1943 he escaped from the bakery at night. In 1948 Poland’s communists shot him as a spy, and his family weren’t told where he’s buried.'],
    ],
    fits: 'The Nazis set up Auschwitz in 1940 for Polish prisoners. From 1942 trains came from all over Europe to Birkenau, next to it, and most people were taken from the platform straight to the gas. Roma, Poles and Soviet prisoners were murdered there too. Six million Jews were killed in all, and it was one of six camps built for it. Primo Levi and Elie Wiesel lived to write about it. Rudolf Höss, who ran it, was hanged there in 1947. It’s kept so that nobody can say that it wasn’t so.',
    listed: 1979, from: '1940 to 1945',
    know: ['Soviet soldiers freed it on 27 January 1945, now Holocaust Memorial Day.'],
  },
  amsterdam: {
    text: 'Amsterdam’s Canal Ring is the set of canals dug round the old city in the Dutch Golden Age, lined with merchants’ tall, narrow houses.',
    stories: [
      ['Tulip fever', 'In the 1630s people in Holland went mad over tulips, above all ones with stripes, which came from a virus. By the winter of 1636 they were trading bulbs that were still in the ground, in the back rooms of pubs. One is said to have cost as much as a house on the best canal. In February 1637 nobody came to an auction at Haarlem, and it was all over. It probably ruined fewer people than was said.'],
    ],
    fits: 'Amsterdam dug its ring of canals from 1613, when it was the richest port in the world. Its East India Company was the first firm to sell shares. The money came from spices, and from slaves. You could believe more or less what you liked there, so Jews from Portugal and Protestants from France moved in, and Rembrandt painted them. Houses were taxed by their width. They have a hook at the top for the furniture. In the 1960s squatters saved a lot of it from being knocked down.',
    listed: 2010, from: '17th century',
    know: ['The house where Anne Frank hid is on one of them, the Prinsengracht.'],
  },
  'great-wall': {
    text: 'The Great Wall is not one wall but many, built over 2,000 years to guard northern China. The parts most people visit are from the Ming dynasty.',
    stories: [
      ['Meng Jiangnü’s tears', 'Meng Jiangnü’s husband was taken away on their wedding night to work on the wall, in the old Chinese story. When winter came she walked to bring him warm clothes. He’d died, and been buried in it. She wept so hard that 200 miles, or some such length, of it fell down, and there were his bones. The First Emperor saw her and wanted to marry her. She made him give her husband a proper funeral, and then jumped into the sea.'],
    ],
    fits: 'Several kingdoms had walls when Qin Shi Huang joined them up after 221 BC. It was meant to keep out the horsemen of the north, and it’s also a road, with towers that passed on news by smoke. It didn’t always work. Genghis Khan got through, and in 1644 a general opened a gate to the Manchus, who ruled China until 1912. The Ming, who built the stone part, stuck it with rice. Hadrian’s Wall in England would go into it 180 times over.',
    listed: 1987, from: 'From the 7th century BC, mostly 14th to 17th century',
    know: ['All its parts together come to more than 13,000 miles.', 'You can’t see it from the Moon.'],
  },
  'forbidden-city': {
    text: 'The Forbidden City is the palace of the Chinese emperors in the middle of Beijing, home to 24 of them over nearly 500 years.',
    stories: [
      ['The last emperor', 'Puyi was made emperor of China in 1908, when he was two, and cried all through it. “Don’t cry,” his father said, “it’ll soon be over,” and people thought that that was bad luck. He lost his throne at six, but they let him stay in the Forbidden City, with a bicycle and a Scottish tutor, until 1924. The Japanese later made him a puppet ruler. He ended up as a gardener in Beijing, and had to buy a ticket to see his old home.'],
    ],
    fits: 'The Ming emperor Yongle had it built in 14 years, from 1406, by a million men, when he moved the capital to Beijing. They slid the biggest stones on ice. It faces south, and it’s said to have 9,999 rooms and a half, since only heaven could have 10,000. Women were kept in the back with eunuchs to guard them. The best things went to Taiwan in 1949. Mao’s picture hangs over the gate at the front, on Tiananmen Square, where soldiers shot protesters in 1989.',
    listed: 1987, from: '1406 to 1420',
    know: ['Ordinary people couldn’t go in without permission.'],
  },
  'terracotta-army': {
    text: 'The Terracotta Army is thousands of life-size clay soldiers buried near Xi’an to guard Qin Shi Huang, the first emperor of China.',
    stories: [
      ['The emperor who wouldn’t die', 'Qin Shi Huang joined China into one country in 221 BC, and was terrified of dying. He sent boats to find the herb of life, and took pills with mercury in, which probably killed him, at 49. He was on a tour, and his ministers had a cart of rotten fish pulled next to him so that no one would notice the smell. An old book says that his tomb has rivers of mercury in it. The soil there does have a lot. It’s never been opened.'],
    ],
    fits: 'The soldiers were made in about 215 BC with the emperor’s tomb, which 700,000 men worked on. There are perhaps 8,000 of them, with horses, chariots, acrobats and bronze geese. Kings before that had real people buried with them. He also joined up the Great Wall, gave the country one kind of writing and money, and burned books. His family lasted four years after him. The Han, who came next, made theirs a third of the size. The city of Xi’an was at the end of the Silk Road.',
    listed: 1987, from: 'About 210 BC',
    know: ['Farmers digging a well found them in 1974.', 'No two faces seem to be the same. They were once brightly painted.'],
  },
  potala: {
    text: 'The Potala Palace is the winter palace of the Dalai Lamas, 13 storeys high on a hill above Lhasa, in Tibet.',
    stories: [
      ['The secret of the fifth', 'The Potala was only half built when the fifth Dalai Lama died in 1682. His chief minister was afraid that the work would stop, so he told nobody. For 14 or 15 years he said that he was praying alone, and a monk who looked like him came out when there were visitors. The next Dalai Lama, when they did own up, liked wine, girls and archery, and his love poems are still sung.'],
    ],
    fits: 'King Songtsen Gampo had a fort on the hill in the 600s. The Dalai Lamas, each of whom is believed to be the last one born again, ruled Tibet from the 1640s and lived here in winter. It has over 1,000 rooms, and tombs covered in gold. In March 1959, as the people of Lhasa rose against the Chinese, the young 14th walked out at night dressed as a soldier. Shells hit it. Pilgrims still go round it on their knees. Lhasa’s Jokhang temple is even holier.',
    listed: 1994, from: 'From 1645',
  },
  'taj-mahal': {
    text: 'The Taj Mahal is a white marble tomb at Agra that the Mughal emperor Shah Jahan built for his wife Mumtaz Mahal, who died in childbirth.',
    stories: [
      ['Mumtaz', 'Mumtaz Mahal went everywhere with Shah Jahan, even to war, and died in a tent in June 1631 having her 14th child. His hair went white, they say, in weeks. A thousand elephants carried marble, and flowers were set into it with 28 kinds of stone. He was put in prison in 1658 by his son Aurangzeb, who’d killed his brothers. The story that he meant to build a black one for himself over the river seems to be a tale. He lies next to her, and his is the only thing in it that isn’t in line.'],
    ],
    fits: 'The Mughals were descended from Genghis Khan and Timur, and came down from Central Asia in 1526. The Taj was their best and nearly their last, for it cost too much. It’s a Persian garden, with four streams, as Paradise is in the Quran. In the 1800s British officers chipped out the jewels, and Lord Curzon had it mended. In the war it was covered in bamboo to look like a woodpile. The poet Tagore called it a teardrop on the cheek of time. Smoke turns it yellow, and they put mud packs on it.',
    listed: 1983, from: '1631 to 1653',
    know: ['About 20,000 people worked on it.'],
  },
  angkor: {
    text: 'Angkor, in Cambodia, is the ruined capital of the Khmer Empire, spread over a huge area of forest. Its greatest temple, Angkor Wat, is the largest religious building in the world.',
    stories: [
      ['The visitor who wrote it down', 'In 1296 a Chinese diplomat, Zhou Daguan, came to Angkor and stayed a year. All that we know of its daily life is from him. Women did the trading. The king came out with elephants, girls with candles, and a gold sword. Everybody bathed far too often. People did their work with the dead king’s laws carved on stone. A French traveller, Henri Mouhot, is said to have found the place in 1860, but monks had never left it.'],
    ],
    fits: 'The Khmer Empire ruled most of South-east Asia from 802. Angkor Wat was built in the 1100s by Suryavarman II for the Hindu god Vishnu, and it’s a model of the universe, with a moat for the ocean. Jayavarman VII, a Buddhist, then built the Bayon, with 200 huge smiling faces. The Thais came in 1431, and the court moved. Trees grow through Ta Prohm, as in Tomb Raider. The Khmer Rouge didn’t harm it much, though they killed a quarter of Cambodia. Borobudur is older.',
    listed: 1992, from: '9th to 15th century',
  },
  borobudur: {
    text: 'Borobudur is the largest Buddhist temple in the world, on the island of Java: nine levels of stone with 504 Buddha statues.',
    stories: [
      ['Raffles hears a rumour', 'Stamford Raffles, who later founded Singapore, ran Java for the British from 1811. In 1814 he was told of a hill covered in statues. He sent a Dutch engineer, Hermann Cornelius, and 200 men, who cut down trees for six weeks. Under them was Borobudur. In the 1970s it was taken apart, more than a million stones, and put back with drains. In January 1985 bombs were put in nine of the small towers by Islamists.'],
    ],
    fits: 'Borobudur was built in about 800 by the Shailendra kings, before Angkor and before most cathedrals. Pilgrims walk up it round and round, past three miles of carving that go from greed and sin to the life of the Buddha, and come out at the top among 72 bells of stone, with nothing but sky. One of the carvings shows a sailing ship, which was built for real in 2003 and sailed to Africa. Java later became Muslim. Prambanan, near by, is a Hindu temple of the same age.',
    listed: 1991, from: '9th century',
    know: ['It was hidden under ash and jungle for centuries, until 1814.'],
  },
  komodo: {
    text: 'Komodo National Park is a group of islands in Indonesia, home to the Komodo dragon, the largest lizard in the world.',
    stories: [
      ['The dragon hunter', 'Pearl divers told stories of giant lizards on Komodo, and in 1910 a Dutch officer, Jacques van Steyn van Hensbroek, went to see. He shot one and sent the skin to a museum. In 1926 William Douglas Burden, a rich American, took a party to catch some alive, and told his friend Merian Cooper all about it. Cooper turned the lizard into an ape, and it was King Kong.'],
    ],
    fits: 'Komodo dragons may be what’s left of the giant lizards of Australia. They sniff with their tongues, eat deer and buffalo, and each other, and females can have young without a male. There are about 3,000. People on the islands say that a princess had twins, one a boy and one a dragon, so they’re cousins. The park, from 1980, is in Indonesia, between Sumbawa and Flores, and its seas have mantas and coral. The Galápagos has the other famous big lizards.',
    listed: 1991,
  },
  petra: {
    text: 'Petra is a city in Jordan carved into pink cliffs by the Nabataeans, who grew rich on trade in incense.',
    stories: [
      ['The man in disguise', 'In August 1812 Johann Ludwig Burckhardt, a Swiss who’d learned Arabic and gone about as Sheikh Ibrahim, heard of ruins hidden in a valley. He told his guide that he’d sworn to kill a goat at a tomb on the other side. So he was led down the gorge, and saw the Treasury at the end. He didn’t dare to stop, or to write much. “It appears very probable,” he put, “that the ruins are those of the ancient Petra.”'],
    ],
    fits: 'The Nabataeans were nomads who learned to catch every drop of rain, and that let them live where nobody else could. Everything on its way from Arabia to the sea paid them. The tombs mix up Greek, Egyptian and their own. Rome took the city in AD 106, the trade went elsewhere, and earthquakes knocked it down. Bedouin lived in the caves until 1985, and shot at the urn on the Treasury in case there was gold in it. Hegra, in Saudi Arabia, is its sister.',
    listed: 1985, from: 'From about the 4th century BC',
    know: ['You reach it through a narrow gorge about three-quarters of a mile long.', 'Its best known front, the Treasury, is in Indiana Jones and the Last Crusade.'],
  },
  'mount-fuji': {
    text: 'Mount Fuji is Japan’s highest mountain, at 3,776 metres, and a holy one. It’s listed for its place in Japanese belief and art.',
    stories: [
      ['The first woman up', 'Women weren’t allowed on Mount Fuji, since it’s a goddess and she’d be jealous. In 1832 Tatsu Takayama, who was 24, cut her hair and dressed as a man, and got to the top in the autumn snow. In 1867 Fanny Parkes, the wife of the British ambassador, went up in a skirt. The ban was lifted in 1872. An old saying is that you’re wise to climb it once and a fool to do it twice.'],
    ],
    fits: 'Fuji is a volcano, and last went off in 1707, when the ash fell on Tokyo, 60 miles away. The goddess of the mountain is Konohanasakuya, the princess who makes the trees blossom. Clubs of pilgrims in white went up it, and those who couldn’t built small copies in the city. Hokusai was over 70 when he drew it from all sides, and Van Gogh had such prints on his wall. About 200,000 people climb it each summer, and now they have to pay. Kilimanjaro is the other mountain that everybody can draw.',
    listed: 2013, from: 'Last erupted in 1707',
    know: ['Hokusai’s Great Wave is one of his Thirty-Six Views of Mount Fuji.'],
  },
  kyoto: {
    text: 'Kyoto’s historic monuments are 17 temples, shrines and a castle in and near the city that was Japan’s capital for more than 1,000 years.',
    stories: [
      ['The monk and the Golden Pavilion', 'On 2 July 1950 Hayashi Yoken, a monk of 21 who was training at Kinkaku-ji, set fire to the Golden Pavilion, which had stood since 1397. He’d meant to die in it, but ran up the hill and took pills, and lived. He said that he hated its beauty. His mother jumped from a train. Yukio Mishima wrote a novel about it. What you see was built in 1955, and has more gold on it than the old one.'],
    ],
    fits: 'Kyoto was laid out in 794 on a grid, like the capital of China. In about 1000 Murasaki Shikibu, a lady at its court, wrote The Tale of Genji, perhaps the first novel. When the emperor moved to Tokyo in 1868 it was left with the past: tea ceremonies, geisha, and gardens of raked stones that nobody can explain. In 1945 Henry Stimson, the American war minister, who’d been there, had it taken off the list for the bomb, and Nagasaki went on instead. Nara, near by, is older.',
    listed: 1994, from: 'From 794',
  },
  hiroshima: {
    text: 'The Hiroshima Peace Memorial is the shell of an exhibition hall that was almost right under the first atomic bomb, on 6 August 1945, and stayed standing.',
    stories: [
      ['Sadako’s cranes', 'Sadako Sasaki was two when the bomb fell on Hiroshima, a mile from her home, and she didn’t seem to be hurt. At 11 she got leukaemia. Someone told her that if you fold 1,000 paper cranes you get a wish. She folded them out of medicine wrappers, about 1,300 in all, and died in October 1955. Her classmates collected for a statue of her, and children all over the world send millions of cranes there every year.'],
    ],
    fits: 'At 8.15 in the morning on 6 August 1945 the American plane Enola Gay dropped one bomb, and by the end of the year about 140,000 people were dead. A second fell on Nagasaki on the 9th. Japan gave up on the 15th. The hall, by a Czech architect, was a place to sell local goods. Some people wanted it knocked down, because they couldn’t bear to look at it. In 1996 it was put on the list, and America and China weren’t happy. Auschwitz is there for the same reason.',
    listed: 1996, from: 'Built in 1915',
    know: ['It’s often called the A-Bomb Dome, and has been left just as it was.'],
  },
  gyeongju: {
    text: 'Gyeongju was the capital of the kingdom of Silla, in South Korea. It’s called the museum without walls.',
    stories: [
      ['Queen Seondeok', 'Seondeok became queen of Silla in 632, because the king had no son. As a girl she’d been sent a picture of peonies with some seeds, and said that they’d have no scent, since there were no butterflies in it. She was right. She built a stone tower shaped like a bottle, Cheomseongdae, for looking at the stars, the oldest in Asia. She made the friends in China that helped Silla to win the whole of Korea.'],
    ],
    fits: 'Silla was one of three kingdoms, and in 668 it beat the others and ruled the peninsula until 935. Gyeongju had nearly a million people then, and it was said that you could walk across it in the rain under the roofs. Glass from Rome has been found in its graves. A stone Buddha sits in a cave above, Seokguram, looking out to sea to stop the Japanese. King Munmu is buried in the waves so as to be a dragon. After it fell the capital moved north, and in the end to Seoul.',
    listed: 2000, from: '57 BC to AD 935',
    know: ['Grassy mounds in the middle of town are royal tombs, and gold crowns were found in them.'],
  },
  'ha-long': {
    text: 'Ha Long Bay has close to 2,000 limestone islands rising out of green water in northern Vietnam.',
    stories: [
      ['The stakes in the river', 'In 938 the Vietnamese general Ngô Quyền had iron-tipped stakes put in the bed of the Bạch Đằng river, by Ha Long. He let the Chinese ships chase him in at high tide. When the water went down they stuck. That ended 1,000 years of Chinese rule. In 1288 Trần Hưng Đạo did just the same thing to the fleet of Kublai Khan. The islands were a good place to hide in, for pirates as well.'],
    ],
    fits: 'Ha Long’s rocks are limestone that was once a sea bed, and rain has eaten it into towers. The sea came back and left only the tops. Families used to live on floating villages, with a school and a dog on each raft, until most were moved ashore in 2014. A few golden-headed langurs, among the rarest monkeys in the world, live on Cat Ba island. Guilin in China, Krabi in Thailand and Palau’s Rock Islands are the same kind of thing. James Bond hid there in one film.',
    listed: 1994, from: 'Shaped over 20 million years',
    know: ['Its name means descending dragon: in legend dragons spat out the islands to stop an enemy fleet.'],
  },
  'luang-prabang': {
    text: 'Luang Prabang is the old royal capital of Laos, on a spit of land between two rivers, with dozens of gilded temples.',
    stories: [
      ['The last king', 'In 1975 the Communists took over Laos, and King Sisavang Vatthana, a quiet man who liked reading Proust, gave up his throne at Luang Prabang and went on tending his garden. In 1977 he, the queen and the crown prince were flown to a camp near the border with Vietnam. They all died there, probably of hunger. The government hardly speaks of it. His palace is a museum, with his cars, and a gold Buddha, the Phra Bang, that the town is named after.'],
    ],
    fits: 'Luang Prabang was the capital of Lan Xang, the land of a million elephants, from 1353, and the kings stayed on when the government moved to Vientiane. The French ruled from 1893, so there are wooden shutters and good bread. In the Vietnam War America dropped more bombs on Laos than any country’s ever had, but not here. The Mekong and the Nam Khan go round it. In 2021 a fast railway from China opened, and it’s not so sleepy now.',
    listed: 1995, from: 'From the 14th century',
    know: ['Every morning monks walk through the town to collect food.'],
  },
  ayutthaya: {
    text: 'Ayutthaya is a ruined capital of old Siam, once one of the largest cities in the world. The Burmese burned it down in 1767.',
    stories: [
      ['The Greek at the king’s side', 'Constantine Phaulkon was a Greek cabin boy who ran away on an English ship. By 1683 he was the chief minister of King Narai of Siam. He got him to send ambassadors to Louis XIV of France, who crawled on their knees to him, and French soldiers came in return. The nobles thought that he was selling the country. When the king fell ill in 1688 they cut off Phaulkon’s head and threw the French out. His Japanese-Portuguese wife’s puddings are still eaten in Thailand.'],
    ],
    fits: 'Ayutthaya was founded in 1350 where three rivers meet, and by 1700 was one of the great cities of the world, with Dutch, Japanese and Persian quarters. It had beaten Angkor. In April 1767 the Burmese got in after 14 months, melted the gold off the Buddhas and burned it. A new capital was set up at Bangkok, 50 miles down the river, with boatloads of its bricks. Sukhothai, to the north, is older. Farmers grew rice among the ruins, and thieves took a good many heads.',
    listed: 1991, from: '1351 to 1767',
    know: ['One Buddha’s head is wrapped in the roots of a tree.'],
  },
  bagan: {
    text: 'Bagan is a plain in Myanmar with more than 2,000 temples and pagodas still standing, out of about 10,000.',
    stories: [
      ['The king and the monk', 'In 1057 King Anawrahta of Bagan, who’d been won over by a monk, asked the king of Thaton, in the south, for a set of the Buddhist holy books. He was told no. So he went and got them, with an army, and brought back 32 white elephants loaded with books, and the king too, in gold chains. That’s how Burma became Buddhist, the story goes. For 200 years after that everyone who could afford it built a temple.'],
    ],
    fits: 'Bagan was the first kingdom to rule most of what’s now Myanmar. Building a temple was thought to help you in your next life. So much land was given to monks, who didn’t pay taxes, that the kings were poor, and Kublai Khan’s Mongols came in 1287. The generals who ran the country in the 1990s mended it with new brick and put in a golf course. An earthquake in 2016 shook it. It was going on at the same time as Angkor. The Irrawaddy goes round it.',
    listed: 2019, from: '9th to 13th century',
    know: ['It took until 2019 to be listed, partly because of clumsy repairs in the 1990s.'],
  },
  sigiriya: {
    text: 'Sigiriya is a palace on top of a huge rock in Sri Lanka, about 180 metres high.',
    stories: [
      ['The king who killed his father', 'In 477 Kashyapa had his father, King Dhatusena, walled up alive, and took the throne. His brother Moggallana, the real heir, fled to India. So Kashyapa built himself a palace where nobody could get at him, on top of the rock, with pools and gardens, and women painted on the cliff. After 18 years his brother came. Kashyapa rode down to fight him, his elephant turned aside, his men thought that he was running, and he cut his own throat.'],
    ],
    fits: 'Sigiriya was given back to monks, and then forgotten. Visitors in the 700s wrote poems on its shiny mirror wall to the painted women, some of the oldest in Sinhala. The gardens, among the first to be laid out anywhere, have fountains that still work after rain. Some scholars think that it was a monastery all along. It’s in the middle of Sri Lanka, near the great old capital, Anuradhapura, which had dams and stupas nearly as big as the pyramids.',
    listed: 1982, from: '5th century',
    know: ['Visitors climb between two enormous stone paws, all that’s left of a lion they once entered through.', 'Its name means lion rock.'],
  },
  kathmandu: {
    text: 'The Kathmandu Valley has seven groups of monuments in Nepal’s main valley, among them three royal squares and great Buddhist and Hindu shrines.',
    stories: [
      ['The living goddess', 'In a house by the old palace in Kathmandu lives the Kumari, a little girl whom people worship as a goddess. She’s picked at three or four, from families of goldsmiths, for her 32 perfect signs, such as a neck like a shell. Her feet mustn’t touch the ground. It’s lucky to see her at the window. When she bleeds for the first time the goddess leaves, and she’s an ordinary girl who has to go to school and learn to cross a road.'],
    ],
    fits: 'The valley was a lake, in the story, until the god Manjushri cut a gap with his sword. The Newar people who live there were the best craftsmen in Asia, and had three kings in three towns, who tried to outdo each other, until the Gurkhas took it in 1768. Hindus and Buddhists share the same shrines. At Pashupatinath the dead are burned by the river, and Swayambhunath has eyes painted on it and monkeys. Lumbini, where the Buddha was born, is in the south of Nepal.',
    listed: 1979, from: 'Mostly 12th to 18th century',
    know: ['Many were damaged in the earthquake of April 2015.'],
  },
  sagarmatha: {
    text: 'Sagarmatha National Park is the park in Nepal round Mount Everest. Sagarmatha is Everest’s Nepali name.',
    stories: [
      ['Tenzing’s mountain', 'Tenzing Norgay grew up near Everest, herding yaks, and ran away at 18 to be a porter. He’d tried it six times before 1953. At the top he buried some sweets in the snow for the gods. Reporters wanted to know whether he or Hillary had stepped on it first, and they wouldn’t say. “If it is a thing of shame that I was second on Mount Everest, then I will have to live with this shame,” he wrote in the end.'],
    ],
    fits: 'The British called the highest mountain in the world after George Everest, who’d run the mapping of India and thought that it should have a local name. It was found to be the highest in 1852 by Radhanath Sikdar, a mathematician. The Sherpas came from Tibet about 500 years ago. Buddhist monasteries such as Tengboche bless the climbers. Over 330 people have died on it, many of them Sherpas, 16 in one morning in 2014. The other side’s in China. The park is from 1976.',
    listed: 1979,
    know: ['It’s home to snow leopards, red pandas and the Sherpa people.'],
  },
  samarkand: {
    text: 'Samarkand is a great Silk Road city, in Uzbekistan. The conqueror Timur made it his capital and filled it with blue domes.',
    stories: [
      ['The prince who counted stars', 'Ulugh Beg, Timur’s grandson, liked maths better than war. In the 1420s he built an observatory in Samarkand with a curved track three storeys high to measure the sky, and listed over 1,000 stars. He got the length of the year right to within a minute. In 1449 his own son had his head cut off, and the building was pulled down. In 1908 a Russian archaeologist, Vasily Vyatkin, found the bottom of the track still in the ground.'],
    ],
    fits: 'Samarkand is one of the oldest cities in Central Asia. The Sogdians who lived there ran the Silk Road, and paper came west from it in the 700s. Genghis Khan destroyed it in 1220. Timur, who was lame and called Tamerlane, killed millions and brought back all the craftsmen that he spared. When Soviet scientists opened his grave on 19 June 1941 they’d been told that it would bring war, and Hitler attacked three days later. Bukhara is its sister city.',
    listed: 2001, from: 'From the 7th century BC',
    know: ['Three tiled colleges face its main square, the Registan.', 'Alexander the Great took it in 329 BC.'],
  },
  persepolis: {
    text: 'Persepolis, in Iran, was the ceremonial capital of the Persian Empire, begun by Darius the Great.',
    stories: [
      ['The king’s party', 'In October 1971 the Shah of Iran gave a party at Persepolis for 2,500 years of Persian kings. There were 50 air-conditioned tents, food from Maxim’s in Paris, 18 tons of it, and 60 kings and presidents. Poor villagers near by could see the fireworks. “O Cyrus, sleep in peace, for we are awake,” he said at the tomb of the first king. A clergyman in exile, Ayatollah Khomeini, called it the devil’s festival. Eight years later the Shah was gone.'],
    ],
    fits: 'Persepolis was begun in about 518 BC by Darius, whose empire went from the Indus to Greece, the largest that there’d been. On the stairs you can see 23 peoples bringing gifts, a camel, a lion cub, a jar. Clay tablets show that the workers were paid, and that women got leave when they’d had babies. The Persians who fought at Marathon and Salamis were sent from kings like these. Alexander’s men needed 3,000 camels for the gold. Isfahan is from 2,000 years later.',
    listed: 1979, from: 'From about 515 BC',
    know: ['Alexander the Great burned it in 330 BC. Nobody is sure if it was on purpose.'],
  },
  isfahan: {
    text: 'Naqsh-e Jahan Square is a huge square in Isfahan, in Iran, with two blue-tiled mosques, a palace and the entrance to a bazaar round it.',
    stories: [
      ['The shah’s square', 'Shah Abbas the Great moved his capital to Isfahan in 1598 and built a square seven times the size of St Mark’s in Venice. He watched polo from a high porch. He went about the bazaar in plain clothes to hear what people thought. He also had one of his sons killed and two blinded. In the women’s mosque, a jewel with no minarets, the Sun coming in makes a peacock’s tail on the dome.'],
    ],
    fits: 'Isfahan was the capital of the Safavids, who made Iran Shia. Abbas moved a whole town of Armenian Christians in, to run the silk trade, and they have a cathedral there. Ambassadors and an Englishman or two, the Sherley brothers, came to his court. The Afghans starved the city out in 1722. The river under its bridge of 33 arches is dry most of the year now. The Taj Mahal and Samarkand are cousins of it, with the same blue tiles and domes. Its rugs are famous.',
    listed: 1979, from: '1598 to 1629',
    know: ['The stone goalposts for polo are still at its ends.', 'Half the world is Isfahan, an old saying goes.'],
  },
  cappadocia: {
    text: 'Göreme and Cappadocia is a land of soft volcanic rock in the middle of Türkiye, worn into cones and chimneys. People cut homes and painted churches into it.',
    stories: [
      ['The city behind the wall', 'In 1963 a man in Derinkuyu knocked down a wall in his house, and found a room, and then a tunnel. It went down 18 floors, 85 metres, with stables, kitchens, a school, wine presses and air shafts. Up to 20,000 people could have hidden there. They could roll a stone like a millstone over the door from the inside. Greeks were still going down when they were afraid, in 1909. There are over 200 such places.'],
    ],
    fits: 'Volcanoes covered the land with ash that turned to soft rock with a hard lid, so the rain has left cones with hats on. The Hittites may have begun the digging. Early Christians came there, and monks painted hundreds of churches from the 800s on, some with the eyes scratched out later by people who thought it wrong. In 1923 Turkey and Greece swapped people, and the last Greeks left. St George is said to have come from here. Pamukkale is to the west.',
    listed: 1985, from: '4th to 13th century',
    know: ['Hot-air balloons fly over it at sunrise.'],
  },
  pamukkale: {
    text: 'Pamukkale is a hillside of white terraces left by hot springs in western Türkiye, with the Greek and Roman spa town of Hierapolis above them.',
    stories: [
      ['The gate to hell', 'At Hierapolis, above the white terraces, was a cave where the Romans thought that you could get into the underworld. Priests led in bulls, which fell down dead, while the priests came out alive. The writer Strabo threw in some sparrows, and they died at once. In 2018 scientists worked it out. Poison gas, carbon dioxide, comes out of a crack and lies near the floor. The bulls breathed it, and the men, who were taller, held their breath.'],
    ],
    fits: 'The water comes out at 35°C full of chalk, and leaves a white crust as it cools. The Greeks built a spa on it in about 190 BC, and so many people came to be cured and weren’t that there are 1,200 tombs. You can swim over fallen Roman columns. In the 1980s hotels were on top, and people drove motorbikes down it, until they were pulled down. Ephesus, with its library, is the next great ruin to the west. Yellowstone has terraces like it.',
    listed: 1988, from: 'Town from the 2nd century BC',
    know: ['Its name means cotton castle.', 'St Philip the Apostle is said to have been killed here.'],
  },
  giza: {
    text: 'The Pyramids of Giza are three great tombs of pharaohs on the edge of Cairo, with the Sphinx in front of them. The largest was built for Khufu.',
    stories: [
      ['Merer’s diary', 'In 2013 Pierre Tallet, a French archaeologist, found some rolls of papyrus in a cave by the Red Sea. They’re the oldest with writing on that anybody has. A man called Merer had put down, day by day, how he and 40 men brought limestone down the Nile by boat to “the Horizon of Khufu”. That’s the Great Pyramid. So we have the diary of one of the men who built it. He says when they slept, and when the bread came.'],
    ],
    fits: 'The pyramids went up in about 80 years around 2550 BC, for Khufu, his son Khafre and his grandson Menkaure. They weren’t built by slaves, but by farmers and craftsmen, who had beer and doctors, and tombs of their own. The Sphinx probably has Khafre’s face, and it wasn’t Napoleon who shot off its nose. The first pyramid, with steps, was Djoser’s, at Saqqara. Later kings hid their graves at Thebes, as all of these were robbed. To Cleopatra they were even older than she is to us.',
    listed: 1979, from: 'About 2600 to 2500 BC',
    know: ['They’re the only one of the Seven Wonders of the ancient world still standing.'],
  },
  thebes: {
    text: 'Thebes was the old capital of Egypt, at modern Luxor, with the temples of Karnak and Luxor and the Valley of the Kings.',
    stories: [
      ['“Wonderful things”', 'Howard Carter had looked for Tutankhamun’s tomb for years, and Lord Carnarvon was about to stop paying. On 4 November 1922 a boy who carried water stubbed his toe, they say, on a step. On the 26th Carter made a hole in a door and held up a candle. “Can you see anything?” asked Carnarvon. “Yes, wonderful things.” Five months later Carnarvon died of a mosquito bite, and the papers wrote about a curse. Carter lived to be 64.'],
    ],
    fits: 'Thebes was Egypt’s great city from about 2000 BC. The living had the east bank, where the Sun rises, with the temple of Karnak, built by 30 pharaohs. The dead had the west. Queen Hatshepsut’s temple there is one of the finest, and somebody later had her face cut out of it. Sixty-odd tombs are in the Valley of the Kings, and nearly all were robbed. The men who dug them lived at Deir el-Medina, and went on the first strike that we know of. Homer wrote of its 100 gates.',
    listed: 1979, from: 'About 2100 to 1100 BC',
  },
  'abu-simbel': {
    text: 'Abu Simbel is two temples cut into a cliff in the far south of Egypt by Ramesses II, with four giant statues of himself in front.',
    stories: [
      ['Moving the mountain', 'When Egypt built the high dam at Aswan in the 1960s the lake behind it was going to cover Abu Simbel. Fifty countries paid to save it. From 1964 to 1968 2,000 men sawed the temples into over 1,000 blocks, some of 30 tons, and put them up again 65 metres higher in a hollow hill made of concrete. They even kept it so that the Sun shines on the statues at the back twice a year. It comes a day late.'],
    ],
    fits: 'Ramesses II had it cut in about 1264 BC, right at the south of his land, so that the Nubians who came down the river would be frightened. He ruled for 66 years and had 100 children. The smaller temple’s for Nefertari, his favourite queen, who’s as big as he is, for once. Sand had covered it to the neck when Burckhardt, the man who’d found Petra, saw it in 1813. Saving it was the start of the idea of World Heritage. Thebes is 280 miles down the Nile.',
    listed: 1979, from: '13th century BC',
  },
  marrakesh: {
    text: 'The Medina of Marrakesh, in Morocco, is the walled old town of Marrakesh, with its red walls, markets and the tower of the Koutoubia mosque.',
    stories: [
      ['The sultan with too many tombs', 'In 1917 a French plane took photos of Marrakesh, and somebody saw a garden with no door. It was the tombs of the Saadian sultans. A later sultan, Moulay Ismail, hadn’t liked to pull down the graves of the family before his, so he’d had them walled up, for over 200 years. Ahmad al-Mansur lies in a room of gold and marble. He’d paid for it by sending an army over the Sahara to rob Timbuktu.'],
    ],
    fits: 'Marrakesh was founded in about 1070 by the Almoravids, men of the desert with veils, who went on to rule half of Spain. The Koutoubia’s tower was the model for the Giralda in Seville. Camel trains came in with gold and slaves. Winston Churchill painted there, and took President Roosevelt up a tower to see the snow on the Atlas at sunset. Later the Rolling Stones and Yves Saint Laurent came. An earthquake in 2023 cracked the old town. Fez is the older and holier city.',
    listed: 1985, from: 'From about 1070',
    know: ['Storytellers, musicians and food stalls fill its main square, the Jemaa el-Fnaa, every night.', 'Morocco is named after it.'],
  },
  fez: {
    text: 'The Medina of Fez, in Morocco, is a maze of narrow lanes, one of the largest places in the world without cars.',
    stories: [
      ['The woman who built a university', 'Fatima al-Fihri came to Fez with her family from Tunisia. When her father died she had a lot of money, and in 859, tradition says, she used it all for a mosque with a school. She fasted every day until it was done. Al-Qarawiyyin has been teaching ever since. Maimonides, the great Jewish thinker, may have studied there, and Leo Africanus did, before pirates caught him and gave him to the pope. Its library has a Quran from the 800s.'],
    ],
    fits: 'Fez was founded in about 789 by Idris, a descendant of the Prophet, and filled up with people thrown out of Córdoba and Tunisia. It’s been the capital of Morocco more than once, and the one that others look to for learning. About 9,000 lanes run through it, some as wide as your shoulders, and donkeys do the carrying. “Balak!” means get out of the way. Tanners stand in pits of pigeon dung, and visitors are given mint to sniff. Marrakesh is the brasher one.',
    listed: 1981, from: 'From the 9th century',
    know: ['Hides are still dyed by hand in its open-air pits.'],
  },
  carthage: {
    text: 'Carthage was the city that was Rome’s great rival, now a suburb of Tunis. The Romans destroyed it in 146 BC, and later built one of their own on top.',
    stories: [
      ['Dido and the ox hide', 'Dido ran away from Tyre, in Lebanon, when her brother killed her husband for his gold. In Africa she asked for as much land as an ox hide would cover. She cut it into one long thin strip, and it went round a whole hill. That’s how Carthage began, in 814 BC. In Virgil’s poem Aeneas, who’s going to found Rome, loves her and leaves her, and she throws herself on a fire, cursing his people.'],
    ],
    fits: 'Carthage was a Phoenician city that got rich on tin, silver and purple cloth, and had a round harbour for 220 warships. It fought Rome three times. In the second war Hannibal took elephants over the Alps and won at Cannae in 216 BC, but never got into Rome. “Carthage must be destroyed,” old Cato said at the end of every speech, whatever it had been about. In 146 BC it burned for 17 days. The Romans’ own town there later was one of their biggest. El Jem is further south.',
    listed: 1979, from: 'From about the 9th century BC',
  },
  'el-jem': {
    text: 'The Amphitheatre of El Jem is one of the largest Roman amphitheatres, in a small town in Tunisia. It held about 35,000 people.',
    stories: [
      ['The queen in the arena', 'In the 600s, when Arab armies came to North Africa, a Berber queen called al-Kahina, the seer, held them off. She’s said to have made her last stand in the amphitheatre of El Jem, with a tunnel to the sea so that she could wave fresh fish at the enemy. She burned the farms so that they’d have nothing to come for, and her own people turned against her. She sent her sons to join the other side before she died.'],
    ],
    fits: 'El Jem was called Thysdrus, and sold olive oil to all of Rome. In AD 238 its landlords rose against their taxes and made their governor, Gordian, who was about 80, emperor. It lasted three weeks. The arena, begun about then, is the third biggest or so that we know, and probably was never quite finished. In 1695 a bey blew a hole in it to get some rebels out. Lions and prisoners came up from under the floor. The Colosseum in Rome is the one that it copies.',
    listed: 1979, from: 'About AD 238',
    know: ['It was built of stone blocks without foundations or mortar.', 'Parts of Gladiator were filmed here.'],
  },
  'leptis-magna': {
    text: 'Leptis Magna is one of the best preserved Roman cities anywhere, on the coast of Libya. Sand covered it for centuries.',
    stories: [
      ['The king’s garden ornaments', 'In 1816 Hanmer Warrington, the British consul at Tripoli, got the ruler to let him take some of Leptis Magna as a present for the Prince Regent. Local people were furious, and smashed some of it. The columns lay about in the yard of the British Museum for eight years. Then they were put up at Windsor, by the lake at Virginia Water, as a pretend ruin. They’re still there, and you can have a picnic by them.'],
    ],
    fits: 'Leptis was a Phoenician port that did well under Rome by selling olive oil and wild animals. Septimius Severus, who was born there in AD 145 and never lost his accent, was the first emperor from Africa. He gave it a new forum and harbour in marble, and the harbour soon filled with sand. He died at York. Vandals and an earthquake did the rest. Libya’s wars since 2011 have kept visitors away, and local people have guarded it. Sabratha is the next along the coast.',
    listed: 1982, from: 'From about the 7th century BC',
  },
  tassili: {
    text: 'Tassili n’Ajjer is a plateau of rock forests in the Sahara, in Algeria, with more than 15,000 rock paintings and carvings.',
    stories: [
      ['The guide who remembered', 'In 1933 a French officer, Lieutenant Brenans, rode his camel up a gorge in the Sahara and found elephants and people painted on the rock. Machar Jebrine ag Mohamed, a Tuareg guide, showed them later to Henri Lhote, who came with painters in 1956 to copy 800 of them. Lhote’s men wet the pictures to make them brighter, which harmed them. Some of the pictures were jokes by his own team. He called one tall one the great Martian god.'],
    ],
    fits: 'From about 10,000 to 5,000 years ago the Sahara had lakes, grass and hippos. The oldest pictures have wild animals and floating figures with round heads. Then come herds of cattle, then horses with chariots, and at last camels, so you can watch the desert arrive. When it did, some of those people probably moved to the Nile, and helped to start Egypt. It’s in the south-east of Algeria, next to Libya. Old cypress trees there have roots that find water nothing else can.',
    listed: 1982, from: 'Paintings up to about 10,000 years old',
  },
  timbuktu: {
    text: 'Timbuktu is a town in Mali on the edge of the Sahara that grew rich on trade in salt and gold, and was a great centre of learning.',
    stories: [
      ['The librarians who fooled an army', 'In 2012 Islamist fighters took Timbuktu, and began to smash the tombs of its saints. Abdel Kader Haidara, whose family had kept old books for 400 years, got his friends together. By night they packed 350,000 manuscripts, on stars, medicine, law and love, in tin trunks, and sent them out by donkey, car and canoe, under vegetables. The fighters burned about 4,000 when they left in January 2013. One was later sent to prison for wrecking the shrines.'],
    ],
    fits: 'Timbuktu began as a camp of Tuareg nomads in about 1100. Salt came down through the desert by camel, and gold came up the Niger. In 1324 Mansa Musa, the king of Mali, went to Mecca with so much gold that its price fell in Cairo for years, and Europe put him on its maps. In the 1500s it had 25,000 students. The first European to get back alive, René Caillié, in 1828, found mud houses, and was very disappointed. Djenné is its twin.',
    listed: 1988, from: 'From the 12th century',
    know: ['In English its name means the back of beyond.'],
  },
  djenne: {
    text: 'Djenné is a town in Mali built of mud brick, with the largest mud building in the world, its Great Mosque.',
    stories: [
      ['The great plastering', 'Once a year in Djenné the rains have washed the mosque thin, and everybody has to mend it. The mud has been rotting for days in pits, with rice husks and butter, and boys jump in it to mix it. At dawn a whistle goes and the two halves of the town race each other. Men run up palm wood sticks that poke out of the walls. Girls bring the water. By noon it’s done, and everyone’s covered in it.'],
    ],
    fits: 'Djenné is on an island in the flood plain of the Niger, and sent rice, gold and slaves up to Timbuktu. People had lived next door, at Djenné-Djenno, since 250 BC, one of the oldest towns south of the Sahara. King Koi Konboro turned Muslim in the 1200s and pulled down his palace to build a mosque. A stricter ruler let that one rot in the 1800s, and this one’s from 1907. Since 2012 war has kept people away. The Monday market fills the square.',
    listed: 1988, from: 'From about 250 BC',
  },
  goree: {
    text: 'Gorée is a small island off Dakar, in Senegal, that was held in turn by the Portuguese, Dutch, English and French, and used in the slave trade.',
    stories: [
      ['The keeper of the house', 'Joseph Ndiaye, who’d fought for France as a paratrooper, looked after the House of Slaves on Gorée for over 40 years. He’d show visitors the narrow door that opens on to the sea, and hold up chains, and people wept. Nelson Mandela went into the cell for those who wouldn’t obey, and came out with red eyes. Historians say that few slaves went by that door itself. It stands for all the other doors.'],
    ],
    fits: 'Gorée is a car-free island 20 minutes from Dakar. The Portuguese came in 1444, and four countries fought over it. Over 12 million Africans were taken over the Atlantic between about 1500 and 1870. Most went from further south, from Angola and from what are now Ghana, Benin and Nigeria. Rich women of mixed blood, called signares, owned some of these pretty pink houses, and slaves as well. Pope John Paul II asked for forgiveness here in 1992. Ghana’s forts are on the list too.',
    listed: 1978, from: '15th to 19th century',
    know: ['It was one of the first 12 places ever listed.'],
  },
  lalibela: {
    text: 'The Rock-Hewn Churches of Lalibela are eleven churches in Ethiopia, each cut downwards out of solid rock.',
    stories: [
      ['The king and the angels', 'When King Lalibela was a baby a swarm of bees settled on him, and his mother said that they knew he’d be king. His jealous half-brother gave him poison. He slept for three days, and an angel showed him heaven, and told him to build what he’d seen. Men cut the rock by day, they say, and angels by night. When he’d finished ten, Saint George rode up to ask where his was. The 11th’s in the shape of a cross.'],
    ],
    fits: 'Ethiopia has been Christian since the 300s, longer than England. Muslims had taken Jerusalem in 1187, so Lalibela, who ruled about then, made another one, with its own river Jordan. The churches are each one stone, with roof, doors and windows cut out of it, and joined by tunnels. A Portuguese priest who saw them in the 1520s stopped writing about them, because nobody would believe him. In the war of 2021 rebels held the town. Aksum had the kings before.',
    listed: 1978, from: 'About the 12th and 13th century',
    know: ['They’re still in use, and huge crowds of pilgrims come at Christmas, on 7 January.', 'It was one of the first 12 places ever listed.'],
  },
  aksum: {
    text: 'Aksum was the capital of an ancient empire in the north of Ethiopia, known for its giant carved stone pillars.',
    stories: [
      ['The queen and the box', 'Ethiopians say that the Queen of Sheba, Makeda, went from here to see King Solomon in Jerusalem, and came home with child. When their son, Menelik, was grown he went to meet his father, and his friends brought away the Ark of the Covenant, the gold chest with the Ten Commandments. It’s in a small chapel at Aksum. One monk guards it for his whole life and never comes out. Nobody else, not even the emperor, may look.'],
    ],
    fits: 'Aksum was one of the four great powers of the world in the 200s, with Rome, Persia and China, a Persian writer said. It sold ivory and gold through the Red Sea, and made its own coins. King Ezana became a Christian in about 330. The biggest of its stones, 33 metres and 520 tons, is probably the heaviest that people have ever tried to stand up, and it fell. When Islam took over the sea trade it faded. In November 2020 soldiers from Eritrea killed hundreds of people there.',
    listed: 1980, from: 'About the 1st to 8th century',
    know: ['Italy took one pillar in 1937 and gave it back in 2005.'],
  },
  serengeti: {
    text: 'The Serengeti is the great grassland of northern Tanzania, where the largest movement of land animals in the world takes place every year.',
    stories: [
      ['Counting the wildebeest', 'In 1957 Bernhard Grzimek, who ran Frankfurt Zoo, and his son Michael learned to fly, painted a small plane with zebra stripes and went to count the animals of the Serengeti. The British wanted to make the park smaller, and nobody knew where the herds went. In January 1959 a vulture hit the wing and Michael was killed. He was 24. His father finished their film, Serengeti Shall Not Die, and it won an Oscar. The rules were changed.'],
    ],
    fits: 'The herds go round about 1,000 miles a year, to where it’s rained, through Tanzania and into the Maasai Mara in Kenya. In February half a million calves are born in three weeks, too many for the lions to eat. In September they cross the Mara river, with crocodiles in it. The British moved the Maasai out in 1959 with their cattle. It’s been a park since 1951. In the 1960s a cattle plague was stopped, and the herds went from 250,000 to 1.3 million. Ngorongoro is on its edge.',
    listed: 1981,
  },
  ngorongoro: {
    text: 'Ngorongoro is the largest unbroken volcanic crater in the world without a lake filling it, in Tanzania. About 25,000 large animals live inside.',
    stories: [
      ['“Dear Boy”', 'On 17 July 1959 Louis Leakey was in bed with flu at Olduvai Gorge. His wife, Mary, took the dogs for a walk, and saw two big teeth sticking out of the ground. “I’ve got him!” she shouted. She fitted 400 bits of the skull together, and called him Dear Boy. He was 1.8 million years old, and it moved the start of the human story to Africa. In 1978 she found footprints at Laetoli, 3.7 million years old, of two or three people walking side by side.'],
    ],
    fits: 'Ngorongoro was a volcano perhaps as high as Kilimanjaro until its top fell in, about two and a half million years ago. The floor is 12 miles across and 600 metres down, and most of its lions never leave, so they’re all cousins. It has some of the last black rhinos in Tanzania. The Maasai were moved here from the Serengeti and told that they could stay, and now the government wants them to go, and there have been fights. It’s between the two on the way from Arusha.',
    listed: 1979, from: 'Formed 2 to 3 million years ago',
  },
  kilimanjaro: {
    text: 'Kilimanjaro is the highest mountain in Africa, at 5,895 metres, and the highest in the world that stands on its own.',
    stories: [
      ['The snows', 'In 1848 Johannes Rebmann, a German missionary, wrote that he’d seen a mountain in Africa with snow on it, right by the equator. Learned men in London laughed at him. His guide told him that the white stuff was silver, which turned to water when you brought it down. On 6 October 1889 Hans Meyer, a German, got to the top with Yohani Lauwo, a local man of about 18, who’s said to have lived to be over 120.'],
    ],
    fits: 'Kilimanjaro is three volcanoes in one, and Kibo, the highest, is only asleep. You go up through banana farms of the Chagga people, rainforest, giant plants like candles, and desert to the ice. About 50,000 people try each year. When Tanganyika became free, on 9 December 1961, a torch was lit at the top. It isn’t true that Queen Victoria gave it to the Kaiser as a birthday present. Ernest Hemingway put a frozen leopard on it. The last of the ice may be gone by 2040.',
    listed: 1987, from: 'Volcano, about a million years old',
    know: ['Its ice has shrunk by more than 80% since 1912.', 'It’s in Tanzania, though the best known view of it is from Kenya.'],
  },
  'stone-town': {
    text: 'Stone Town is the old part of Zanzibar City, in Tanzania, a mix of African, Arab, Indian and European building, with carved wooden doors.',
    stories: [
      ['The slave trader’s memoirs', 'Tippu Tip, whose name was said to be the sound of his guns, was the richest trader in Zanzibar. He marched into the Congo with thousands of men for ivory, and used slaves to carry it out. He helped Livingstone and Stanley too. In the 1880s he ruled half the Congo. He had 10,000 slaves and seven farms, and then retired to a house in Stone Town and wrote the story of his life, the first in Swahili. The house is falling down.'],
    ],
    fits: 'Dhows have come to Zanzibar on the monsoon for 1,000 years, from Oman, Persia and India, and out of that came the Swahili language. In 1840 the sultan of Oman liked it so much that he moved here. Cloves made it rich, and up to 50,000 slaves a year passed through the market. On 27 August 1896 it fought Britain and lost in 38 minutes, the shortest war ever. In 1964 the sultan was thrown out and thousands were killed, and it joined up with Tanganyika. There are more than 500 carved doors.',
    listed: 2000, from: 'Mostly 19th century',
    know: ['Freddie Mercury was born here in 1946.', 'Its slave market was closed in 1873, and a cathedral stands on the spot.'],
  },
  virunga: {
    text: 'Virunga is Africa’s oldest national park, in the east of DR Congo, with volcanoes, savanna and rainforest.',
    stories: [
      ['The gorilla’s selfie', 'In April 2019 two gorillas, Ndakasi and Ndeze, stood up behind the ranger Mathieu Shamavu for a photo, just like people. They’d been babies when their mothers were shot, in 2007. Ndakasi was found holding on to her mother’s body. Andre Bauma took her in, and slept with her on his chest. On 26 September 2021 she died in his arms, at 14. “I loved her like a child,” he said.'],
    ],
    fits: 'Virunga was made a park in 1925 by the king of the Belgians, after Carl Akeley, who’d shot gorillas for a museum, was sorry. It goes from volcanoes to ice, with hippos and okapi. It’s in the east of the Democratic Republic of the Congo, where there’s been war since 1996, and rebels, charcoal burners and soldiers all use it. Dian Fossey worked next door in Rwanda. There were about 250 mountain gorillas in 1981, and there are over 1,000. A company looked for oil and gave up.',
    listed: 1979, from: 'Park since 1925',
    know: ['About a third of the world’s mountain gorillas live here.', 'More than 200 of its rangers have been killed protecting it.'],
  },
  'victoria-falls': {
    text: 'The Victoria Falls are one of the largest waterfalls in the world, where the Zambezi drops about 108 metres between Zambia and Zimbabwe.',
    stories: [
      ['On the edge of the smoke', 'On 16 November 1855 the Makololo people took David Livingstone in a canoe to an island on the lip of the falls. He crawled to the edge and looked down into a crack 100 metres deep. “Scenes so lovely must have been gazed upon by angels in their flight,” he wrote. He planted some peach stones and cut his initials on a tree, the only time in Africa, he said, that he was so vain. Hippos trod on the peaches.'],
    ],
    fits: 'The Zambezi drops into a crack that runs right across it, and then has to zigzag through more of them, where the falls used to be. When it’s full you can see the spray 30 miles away, and there’s a rainforest made by it. Cecil Rhodes, who never saw it, wanted a railway bridge so close that the trains would get wet, and it was built in 1905. People jump off it on a rope. In a dry November you can walk along the top. Niagara is half as high, and Iguaçu is wider.',
    listed: 1989, from: 'Shaped over the last 2 million years',
    know: ['Its local name, Mosi-oa-Tunya, means the smoke that thunders.'],
  },
  'great-zimbabwe': {
    text: 'Great Zimbabwe is a ruined stone city, the capital of a kingdom that traded gold for goods from as far off as China.',
    stories: [
      ['The lie about the stones', 'In 1871 Karl Mauch, a German, saw Great Zimbabwe, smelled a bit of wood and decided that it was cedar from Lebanon, and that the Queen of Sheba had built it. Cecil Rhodes liked that. If Africans hadn’t done it, the land was anyone’s. In 1905 and 1929 archaeologists, David Randall-MacIver and then Gertrude Caton-Thompson, showed that Africans had. The white government of Rhodesia had guidebooks changed as late as the 1970s to hide it.'],
    ],
    fits: 'The ancestors of the Shona people built it between about 1100 and 1450, without mortar, and one wall’s as high as three storeys. Up to 18,000 people may have lived there, among their cattle. It sold gold to the Swahili coast, and got glass from Persia and plates from China. “Zimbabwe” means houses of stone. When it was used up the court moved north, and others built at Khami. Eight birds of soapstone were found there, and most were taken away, and the last came home from abroad lately.',
    listed: 1986, from: '11th to 15th century',
    know: ['Zimbabwe took its name from it, and has one of its carved birds on its flag.'],
  },
  'okavango-delta': {
    text: 'The Okavango Delta is where a river spreads out and disappears in the Kalahari Desert, making a huge green wetland in Botswana.',
    stories: [
      ['Moremi', 'In the 1960s hunters were shooting out the animals of the Okavango. The Batawana people, whose chief had died, were led by his widow, Pulane Moremi. In 1963 she and they decided to turn their own hunting ground into a reserve. No other African people had done that before. It meant that some of the Bushmen who’d lived there were moved. It’s named after her husband’s family, and it’s now the heart of the delta.'],
    ],
    fits: 'Rain falls in Angola in January, and the water creeps south for months, so the flood gets to the Kalahari in the dry season, just when the animals want it most. Then the sand and the Sun drink it all. Termites made many of the islands. Elephants swim, and lions have learned to hunt in water. Botswana found diamonds a year after it became free, and it could afford to keep the place empty and dear. The San have lived round it for thousands of years.',
    listed: 2014,
    know: ['It was the 1,000th place on the World Heritage list.'],
  },
  namib: {
    text: 'The Namib Sand Sea is a stretch of towering red dunes along the coast of Namibia, in one of the oldest deserts in the world.',
    stories: [
      ['The skeleton coast', 'On 29 November 1942 the Dunedin Star ran aground off the Namib with 106 people on board, babies among them. A plane that brought water got stuck in the sand. A tug that came to help sank. A bomber crashed on the way home. The last people were got out by lorry after a month. There are over 1,000 wrecks along there, some now a long way inland, and whale bones. The Bushmen called it the land that God made in anger.'],
    ],
    fits: 'The sand came from the mountains of South Africa, down the Orange river and up the coast on the waves and wind. A cold sea makes fog but hardly any rain. At Sossusvlei the dunes are over 300 metres high, and in Deadvlei black trees have been standing dead for 600 years or more. The welwitschia, with two leaves, can live for 1,500. Germany ruled here, and killed most of the Herero and Nama people from 1904 to 1908. The Atacama, over the ocean, is just as dry.',
    listed: 2013, from: 'Desert, tens of millions of years old',
    know: ['Beetles there drink the fog that rolls in from the Atlantic.'],
  },
  'robben-island': {
    text: 'Robben Island is an island off Cape Town where Nelson Mandela spent 18 of his 27 years in prison.',
    stories: [
      ['Prisoner 466/64', 'In June 1964 Nelson Mandela was sent to Robben Island for life, for plotting against South Africa’s white government. His cell was seven feet by eight. He broke stones in a quarry so white that it hurt his eyes for good. The men taught each other there, and called it the University. He wrote the story of his life in secret and buried it in the garden. He learned his guards’ language, and one, Christo Brand, smuggled in his baby granddaughter for him to hold.'],
    ],
    fits: 'The island has been a prison since the 1600s, when the Dutch sent a Khoi leader, Autshumato, there, and he got away in a rowing boat. Then it was for people with leprosy. You can see Cape Town from it, seven miles over cold water. Robert Sobukwe was kept there all alone. Black people couldn’t vote until 1994, when Mandela, at 75, was made president. He’d come out four years before. It’s got penguins on it. Gorée and Auschwitz are on the list for the same kind of reason.',
    listed: 1999, from: 'Prison from the 17th century to 1996',
    know: ['Former prisoners now show visitors round.'],
  },
  tsingy: {
    text: 'The Tsingy de Bemaraha is a forest of razor-sharp limestone needles in the west of Madagascar.',
    stories: [
      ['Feet that hold on', 'The white lemurs called Decken’s sifakas jump from one stone knife to another, 30 metres up, with babies on their backs. The pads of their feet are thick and tough. Climbers have cut their boots to ribbons there. In the caves underneath are blind fish. In 2007 or so scientists went in for a few weeks and came out with several new kinds of animal. People long ago buried their dead in cracks in the cliffs.'],
    ],
    fits: 'The stone was the shells of a warm sea 160 million years or more ago. Acid rain cut it from above and streams from below, until it was all blades. Madagascar has been an island for nearly 90 million years, and nine of every ten things that live there live nowhere else. There’s a lemur for every job that a monkey does elsewhere. Avenues of baobabs stand not far off, at Morondava. China has a stone forest of the same kind, at Shilin. In 2023 the site was made bigger.',
    listed: 1990,
    know: ['Its name is Malagasy for walking on tiptoe.'],
  },
  'statue-of-liberty': {
    text: 'The Statue of Liberty is a copper statue on an island in New York harbour, a gift from the people of France.',
    stories: [
      ['The hand in the park', 'Frédéric Auguste Bartholdi, a French sculptor, gave Liberty a face that’s said to be his mother’s. There was no money for the base, so he sent the arm to Philadelphia in 1876, and people paid 50 cents to climb up in the torch. In 1885 Joseph Pulitzer put the name of everybody who gave even a penny in his newspaper, and 120,000 did. She came over in 214 boxes. When she was opened, women weren’t invited, so some hired a boat and shouted.'],
    ],
    fits: 'She was a present for 100 years of independence, ten years late, and a friend of Bartholdi’s, Édouard de Laboulaye, thought of her because slavery had just ended. There are broken chains at her feet. Ellis Island is next door, and for millions of people she was the first thing that they saw of America. In 1883 Emma Lazarus wrote her poem: “Give me your tired, your poor.” In 1916 German spies blew up a dock, and the torch has been shut since. There’s a small one in Paris.',
    listed: 1984, from: '1886',
    know: ['Gustave Eiffel, who later built the tower in Paris, designed the frame inside it.', 'It was brown at first, and turned green with age.'],
  },
  'independence-hall': {
    text: 'Independence Hall is the building in Philadelphia where the Declaration of Independence was agreed in 1776 and the Constitution in 1787.',
    stories: [
      ['Signing your own death warrant', 'John Hancock wrote his name so big on the Declaration that King George, he said, could read it without his glasses. “We must all hang together,” Benjamin Franklin is supposed to have said, “or most assuredly we shall all hang separately.” It was agreed on 4 July 1776, but most signed on 2 August. In 1787 they met in the same room, with the windows shut in the heat so that nobody would hear. Franklin looked at the Sun carved on the chair and decided that it was rising.'],
    ],
    fits: 'Philadelphia was the biggest town in the colonies, in the middle of them. About three quarters of those who signed “all men are created equal” were, or had been, slave owners, and women weren’t mentioned, though Abigail Adams had told her husband to “remember the ladies”. The paper has since been quoted by Haiti, Vietnam and nearly everybody who’s wanted to be free. The Liberty Bell was named by people who fought slavery. The Statue of Liberty holds a tablet with the date on it.',
    listed: 1979, from: '1753',
    know: ['The Liberty Bell once hung in it, and is now across the road.'],
  },
  'grand-canyon': {
    text: 'The Grand Canyon is a canyon in Arizona more than a mile deep and up to 18 miles wide, cut by the Colorado River.',
    stories: [
      ['The one-armed major', 'John Wesley Powell had lost an arm in the Civil War. On 24 May 1869 he and nine men went down the Colorado in four wooden boats to see what was in the blank on the map. He sat in a chair tied to the deck. They lost a boat, and nearly all the food but some mouldy flour. After three months three of them had had enough and climbed out, and were killed. Two days later the rest floated out of the canyon.'],
    ],
    fits: 'The river has cut it in about five or six million years, while the land rose, and the walls are a book with nearly two billion years in it. One big chapter’s missing, and nobody quite knows why. The Havasupai still live at the bottom, and get their post by mule. “Leave it as it is,” President Theodore Roosevelt said in 1903. Fred Harvey’s waitresses brought the tourists. In 1956 two airliners hit each other over it, and that made flying safer. Yosemite was cut by ice, not water.',
    listed: 1979, from: 'Cut over about 5 to 6 million years',
  },
  yellowstone: {
    text: 'Yellowstone is the world’s first national park, mostly in Wyoming, on top of a giant volcano. It has about half the world’s geysers.',
    stories: [
      ['Lost for 37 days', 'In 1870 Truman Everts, a tax man of 54 who was very short-sighted, got lost from a party exploring Yellowstone. Then his horse ran off with everything. He lived for 37 days on thistle roots, kept warm by a hot spring, and once sat all night in a tree with a mountain lion under it. When they found him he weighed 90 pounds or less. They offered him the job of running the new park, without pay, and he said no.'],
    ],
    fits: 'Mountain men who came home with tales of boiling mud weren’t believed. Then the painter Thomas Moran and the photographer William Jackson showed Congress their pictures, and on 1 March 1872 it was made the first national park. There are over 7,000 now, all over the world. The Shoshone and others who’d used it were kept out. It’s on top of a volcano that last blew up properly 640,000 years ago. When the wolves came back the elk had to move about, and willows grew again.',
    listed: 1978, from: 'Park since 1872',
    know: ['Old Faithful goes off about every hour and a half.'],
  },
  yosemite: {
    text: 'Yosemite is a valley in California with sheer granite walls, great waterfalls and giant sequoias.',
    stories: [
      ['Three nights with the president', 'John Muir had come to California from Scotland by way of a farm in Wisconsin, and lived in Yosemite with a loaf and some tea. In May 1903 President Theodore Roosevelt gave his guards the slip to camp there with him. They slept under the sequoias, and woke up with four inches of snow on them. “This is bully!” shouted the president. Muir told him that the state was letting it be ruined, and he took it over.'],
    ],
    fits: 'Ice cut the valley, and sliced one mountain, Half Dome, down the middle, or so it looks. The Ahwahneechee, who lived there, were driven out by soldiers in 1851. President Lincoln put his name to a law in 1864, in the middle of the war, to keep the valley for the people, the first time that any country had done it. In the 1960s climbers lived there on cat food and worked out how to go up its walls. A twin valley, Hetch Hetchy, was dammed. Redwood and Yellowstone are its sisters.',
    listed: 1984, from: 'Park since 1890',
    know: ['Alex Honnold climbed its cliff El Capitan in 2017 without a rope.', 'Ansel Adams made his name with photographs of it.'],
  },
  redwood: {
    text: 'The Redwood National and State Parks are forests on the coast of northern California with the tallest trees in the world.',
    stories: [
      ['Luna', 'On 10 December 1997 Julia Hill, who was 23 and called herself Butterfly, climbed a redwood in California, about 1,000 years old, to stop it from being cut down. She called it Luna. She stayed up there for 738 days, on a platform 55 metres high, in storms, while a helicopter buzzed her. She did interviews by phone. The company gave in, and left the tree and those round it. A year later somebody went at it with a chainsaw in the night, but it’s still alive.'],
    ],
    fits: 'Redwoods grew all over the northern half of the world with the dinosaurs. Now they’re on one strip of coast where there’s fog in the summer, and they drink it through their leaves. They can live for 2,000 years, and their bark doesn’t burn. The Yurok made canoes and houses from ones that had fallen. After 1849 nearly all were cut down to build San Francisco, twice. The park’s from 1968. The Ewoks lived in them in Star Wars. The giant sequoias of Yosemite are fatter and not so tall.',
    listed: 1980, from: 'Park since 1968',
  },
  olympic: {
    text: 'Olympic National Park is a park in Washington State with three worlds in one: wild beaches, rainforest and snowy mountains.',
    stories: [
      ['Taking down the dams', 'In 1913 a man called Thomas Aldwell dammed the Elwha river to make electricity, with no way for the fish to get up. It had had 400,000 salmon a year, some as heavy as a child. The Lower Elwha Klallam people lost their food and the place where they say they were made. They asked for 100 years. Between 2011 and 2014 both dams came down, the biggest job of its kind until then. The salmon were back in weeks.'],
    ],
    fits: 'Wet wind comes off the Pacific and hits the mountains, so on one side there’s four metres of rain and on the other hardly half a metre. Maples hang with moss like old coats. The peninsula was cut off by ice, and has a marmot of its own. In 1909 Theodore Roosevelt looked after its elk, which are named after him. Nobody’d gone right over the mountains until 1890. The film Twilight’s vampires live at Forks, next door. New Zealand’s Te Wahipounamu has the same kind of weather.',
    listed: 1981, from: 'Park since 1938',
  },
  'mesa-verde': {
    text: 'Mesa Verde has hundreds of homes built under overhanging cliffs in Colorado by the Ancestral Puebloans.',
    stories: [
      ['Looking for lost cows', 'On 18 December 1888 Richard Wetherill, a rancher, and his brother-in-law, Charlie Mason, were after stray cattle in the snow. They looked over a cliff and saw a whole stone town under the edge of the one opposite, with towers. They climbed down a tree. Pots stood on the floors, as if people had gone out for the day. A Ute man, Acowitz, had told them of it. They dug a lot of it up and sold it. Some went to Finland, which gave back the bones in 2020.'],
    ],
    fits: 'The Ancestral Puebloans farmed maize on the flat top from about 550, and moved down into the cliffs only in the 1190s, perhaps to be safe. They went down by toe holds, with water jars. After less than 100 years they left. They didn’t vanish: they’re the Hopi, the Zuni and the other Pueblos of New Mexico and Arizona. Women, among them Virginia McClurg, fought to have it made a park in 1906. Chaco Canyon had the great houses before, and Taos Pueblo is still lived in.',
    listed: 1978, from: 'About 600 to 1300',
    know: ['The largest, Cliff Palace, had about 150 rooms.', 'They were left empty by 1300, probably because of drought.'],
  },
  'great-smoky': {
    text: 'The Great Smoky Mountains are misty, wooded mountains on the border of Tennessee and North Carolina. It’s the most visited national park in the United States.',
    stories: [
      ['The people who had to leave', 'In the 1920s 1,200 farms were bought up to make the park, whether people wanted to sell or not. The five Walker sisters, who made their own clothes and soap, said no. They were let stay, and lived in their log house until 1964, when the last but one died. Down in Cades Cove, now a place to look at deer, there are empty churches. Families still go back once a year to put flowers on the graves.'],
    ],
    fits: 'The smoke is mist that the trees breathe out, and the Cherokee called it the place of blue smoke. When soldiers rounded them up in 1838 some hid here, and one, Tsali, was shot. Loggers then cut down most of it. Schoolchildren gave their pennies, and John D. Rockefeller gave five million dollars, and it opened in 1940. There’s no charge. One kind of firefly there flashes all together. These hills are ten times older than the Rockies. Yellowstone was made from land that nobody had farmed.',
    listed: 1983, from: 'Park since 1934',
    know: ['About 1,900 black bears live here, and more kinds of salamander than almost anywhere.'],
  },
  'mammoth-cave': {
    text: 'Mammoth Cave is the longest cave system in the world, in Kentucky, with more than 420 miles explored so far.',
    stories: [
      ['Stephen Bishop', 'Stephen Bishop was a slave who was brought to Mammoth Cave in 1838, at 17, to show visitors round. He laid a ladder over a hole called the Bottomless Pit and crawled on, and found miles that nobody had seen, rivers and fish with no eyes. He taught himself to read, and drew a map from memory. People came to be shown round by him. He was freed in 1856, and died the next year at 37. He called it a “grand, gloomy and peculiar place”.'],
    ],
    fits: 'People went in 5,000 years ago with torches of cane to scrape minerals off the walls. In the war of 1812 slaves dug saltpetre there for gunpowder. In 1842 a doctor put his patients in huts inside it, since he thought that the air would cure tuberculosis, and it killed them. In 1925 Floyd Collins got stuck in a cave near by, and 50,000 people came to watch him being dug for. He died. In 1972 it was joined to another, and that made it the longest there is.',
    listed: 1981, from: 'Park since 1941',
    know: ['It’s named for its size. No mammoths were found in it.'],
  },
  everglades: {
    text: 'The Everglades are a slow, shallow river of grass at the southern tip of Florida.',
    stories: [
      ['The river of grass', 'Marjory Stoneman Douglas was a small woman in a floppy hat who didn’t much like the Everglades: too many bugs. In 1947 she wrote a book that called it a river of grass, and not a swamp, and everyone saw it in a new way. At 79 she began a group to fight an airport in the middle of it, and won. She went on until she was over 100, and died at 108. Her ashes were put there.'],
    ],
    fits: 'Water used to creep from Lake Okeechobee to the sea, 50 miles wide and as deep as your knee. In the 1900s people drained half of it for sugar and houses. Hunters shot nearly all the egrets for ladies’ hats, and killed a warden, Guy Bradley, in 1905. The park, from 1947, was the first that was made for what lives there and not for the view. Pet pythons that people let go have eaten most of the small animals. The Seminole and Miccosukee live in it. The Okavango is like it.',
    listed: 1979, from: 'Park since 1947',
    know: ['It’s the only place in the world where alligators and crocodiles live side by side.'],
  },
  'hawaii-volcanoes': {
    text: 'Hawaiʻi Volcanoes National Park has two of the most active volcanoes in the world, Kīlauea and Mauna Loa, on the largest island of Hawaii.',
    stories: [
      ['The princess and the lava', 'In 1881 lava from Mauna Loa was creeping up on the town of Hilo, and prayers in church hadn’t helped. Princess Ruth Keʻelikōlani, who was large, proud and wouldn’t speak English, came from Honolulu. She camped in front of it with silk scarves, brandy and a hog, chanted to Pele, and lay down to sleep. In the morning it had stopped. Visitors who take a stone home often post it back, because their luck has gone bad.'],
    ],
    fits: 'The islands were made one after another by a hot spot under the floor of the Pacific, which moves over it, and the next is already growing under the sea. In 1824 the chief Kapiʻolani ate Pele’s berries at the crater without asking, to show that her new Christian god was stronger. Mark Twain watched the lake of fire in 1866. In 2018 Kīlauea swallowed 700 houses. It gives more land to the state every few years. It’s been a park since 1916. Iceland is on a hot spot as well.',
    listed: 1987, from: 'Park since 1916',
    know: ['In Hawaiian belief the goddess Pele lives in the crater of Kīlauea.'],
  },
  'canadian-rockies': {
    text: 'The Canadian Rocky Mountain Parks are four national parks and three provincial parks in the Canadian Rockies, among them Banff and Jasper.',
    stories: [
      ['The hot water that made a park', 'In November 1883 three railway workers, Frank McCabe and the brothers William and Tom McCardell, let themselves down a hole on a tree trunk and found a warm pool in a cave, at Banff. Others said that it was theirs. So the government took it, and that was Canada’s first park. “If we can’t export the scenery, we’ll import the tourists,” said William Van Horne, who ran the railway, and he built hotels like castles.'],
    ],
    fits: 'The mountains are an old sea bed. In August 1909 Charles Walcott found the Burgess Shale, it’s said when his wife’s horse slipped. It has animals like nothing now, one with five eyes and one that they drew upside down for years. In the First World War Ukrainians were kept in camps and made to build the roads. The Stoney Nakoda were told not to hunt there. In 2024 a third of the town of Jasper burned. The glaciers by the Icefields road are going fast. The American Glacier park joins on.',
    listed: 1984, from: 'Banff has been a park since 1885',
  },
  'old-quebec': {
    text: 'Old Quebec is the heart of the only city north of Mexico that still has its old walls, founded by the French explorer Samuel de Champlain.',
    stories: [
      ['The daughters of the king', 'In 1663 there were six men to every woman in New France. So Louis XIV paid for about 800 young women, most of them orphans, to sail to Quebec, with a chest, 100 needles, and some money if they’d marry. They could look the men over and ask if they had a house. Most were married within weeks. Nearly every French Canadian has some of them in the family tree, and so do Madonna and Hillary Clinton.'],
    ],
    fits: 'Quebec means where the river gets narrow, in Algonquin. Samuel de Champlain started it in 1608 as a fur post, with 28 men, and 20 were dead by spring. The British failed to take it in 1690 and did in 1759, and the Americans tried on New Year’s Eve in 1775, in a snowstorm. The British built the star-shaped fort in case they came back. Churchill and Roosevelt planned D-Day at the Château. Boston and Montreal pulled their walls down. In February there’s a carnival with a snowman.',
    listed: 1985, from: 'From 1608',
    know: ['The Château Frontenac, which stands over it, is a hotel, not a castle.', 'Britain took it in 1759, in a battle where both generals died.'],
  },
  'lanse-aux-meadows': {
    text: 'L’Anse aux Meadows is the remains of a Viking settlement at the northern tip of Newfoundland, the only sure one in America outside Greenland.',
    stories: [
      ['The Norwegian and the fisherman', 'In 1960 Helge Ingstad, a Norwegian lawyer who’d been a trapper, went along the coast asking people if they knew of any old ruins. At L’Anse aux Meadows a fisherman, George Decker, said that there were some bumps that they called the old Indian camp. Helge’s wife, Anne Stine, an archaeologist, dug there for eight summers. She found a spindle for wool, and a bronze cloak pin, the same as in Iceland. It was the Vikings.'],
    ],
    fits: 'The sagas say that Leif Erikson sailed from Greenland in about 1000 and found Vinland. Others followed him, among them Gudrid, whose son Snorri was the first European born in America, and who later walked to Rome. They fought with the people there, and after a few years went home. Here they mended boats and made iron nails. Butternuts were found too, that don’t grow so far north, so they’d been further. In 1978 it was one of the first places on the list. Greenland’s farms were gone by 1450.',
    listed: 1978, from: 'About 1,000 years ago',
    know: ['Wood found here was cut in exactly 1021, nearly 500 years before Columbus.'],
  },
  'chichen-itza': {
    text: 'Chichen Itza is a great Maya city in Mexico’s Yucatán, with a stepped pyramid called El Castillo.',
    stories: [
      ['The well of sacrifice', 'At Chichen Itza there’s a round green pool 60 metres wide, and a Spanish bishop wrote that people were thrown into it to please the rain god, Chaac. In 1904 Edward Thompson, the American consul, who’d bought the whole place for $75, sent down divers. They felt about in black mud and brought up gold, jade, incense and bones, many of them children’s. He sent the lot to Harvard in secret. Mexico got half of it back.'],
    ],
    fits: 'It was the biggest Maya city of its day, from about 800 to 1100, when those in the south, such as Tikal and Palenque, were already empty. It has a style mixed with that of central Mexico, with feathered snakes. On its ball court, the largest there is, the losers, or perhaps the winners, lost their heads. If you clap at the pyramid the echo sounds like a quetzal bird. The Maya didn’t vanish: millions still speak the languages, and sell hats at the gate. Mayapán came next.',
    listed: 1988, from: 'About 800 to 1100',
    know: ['At the equinoxes the shadows on its steps look like a snake sliding down.', 'Each side has 91 steps: with the top platform that makes 365.'],
  },
  teotihuacan: {
    text: 'Teotihuacan is a huge ancient city near Mexico City with a Pyramid of the Sun and a Pyramid of the Moon.',
    stories: [
      ['The tunnel under the snake', 'In 2003 a storm opened a hole by the Temple of the Feathered Serpent. Sergio Gómez, an archaeologist, was let down it on a rope, and found a tunnel that had been shut for 1,800 years. It took him 13 years to clear. There were jaguar bones, rubber balls, jade statues, and walls dusted with a shiny powder so that they’d look like stars. There were pools of mercury at the end. There wasn’t a king.'],
    ],
    fits: 'Between about AD 100 and 550 it was the biggest city in the Americas, with 100,000 people or more in painted blocks of flats. It had no writing that we can read, and no pictures of rulers. It meddled as far off as Tikal. Then somebody burned the grand houses, perhaps the people themselves. The Pyramid of the Sun is as wide as the Great Pyramid and half as high. The Aztecs came 700 years later and thought that giants had made it. Mexico City is 30 miles away.',
    listed: 1987, from: 'About 100 BC to AD 550',
    know: ['Nobody knows who built it. The Aztecs, who found it in ruins, named it the place where the gods were created.'],
  },
  'mexico-city': {
    text: 'Mexico City’s historic centre was built by the Spanish on top of the Aztec capital, Tenochtitlan. The site includes the canals of Xochimilco.',
    stories: [
      ['Cortés and Moctezuma', 'The Aztecs settled where they saw an eagle on a cactus with a snake, on an island in a lake, in 1325. On 8 November 1519 Hernán Cortés and 400 Spaniards came over the causeway and couldn’t believe their eyes: it was bigger than Seville, with gardens on the water. The emperor, Moctezuma, gave them gifts, and they took him prisoner. In August 1521, after 75 days, smallpox and 200,000 of the Aztecs’ enemies, there was nothing left of it.'],
    ],
    fits: 'The Spanish built their cathedral with stones from the temple, and it’s sinking and leaning. The lake was drained, and that’s why the ground shakes like jelly: 10,000 people died in the earthquake of 1985. At Xochimilco farmers still grow flowers on the last of the Aztec islands, and the axolotl, a smiling newt, just hangs on. Diego Rivera painted the whole story on the palace stairs. Frida Kahlo’s blue house is in the south. It’s the biggest Spanish-speaking city there is.',
    listed: 1987, from: 'From 1325',
    know: ['The Aztecs’ main temple was found by electricity workers in 1978.'],
  },
  palenque: {
    text: 'Palenque is a Maya city in the rainforest of southern Mexico, known for its fine carving.',
    stories: [
      ['The king in the pyramid', 'In 1949 Alberto Ruz, a Mexican archaeologist, noticed holes in a slab on the floor of a temple at Palenque. He lifted it, and there were stairs full of rubble. It took four summers to clear them. On 15 June 1952 he looked by torchlight into a room with a stone coffin. Pakal lay in it with a mask of jade. He’d been king from the age of 12, for 68 years. A pipe ran up so that his soul could talk to people.'],
    ],
    fits: 'The Maya never had one empire, but dozens of cities that fought. Palenque was small, and had the best artists. On Pakal’s lid he’s falling into the jaws of the underworld, though a Swiss writer said that he was in a space rocket. It was here in 1973 that scholars first read out a list of kings in one afternoon. The city was empty by about 800, and only a tenth of it’s been dug. The Lacandon people of the forest still burned incense in it. Tikal was a much bigger city, far off to the east.',
    listed: 1987, from: 'Mostly 7th century',
  },
  tikal: {
    text: 'Tikal is one of the largest cities of the Maya, deep in the rainforest of Guatemala, with temples that rise above the trees.',
    stories: [
      ['The boy from the rescue', 'In 378 a stranger called Fire is Born came to Tikal from the west, from Teotihuacan, 600 miles away, and on the same day its king died. A new boy king was put in. It’s all on a stone, which people could read only in about 2000. In 562 its great enemy, Calakmul, beat it, and for 130 years it put up no monuments. Then Jasaw Chan Kʼawiil won, and built the temple that he’s buried in.'],
    ],
    fits: 'In about 750 Tikal had 60,000 people or more, with no river, so it caught the rain in ten reservoirs. In 2018 lasers from planes showed that the forest between the Maya cities was full of farms, roads and walls. Then the rains failed again and again, and by 900 hardly anybody was left. A chicle gatherer saw its roof combs over the trees in 1848. Howler monkeys roar there at dawn. Chichen Itza, in Mexico, had its best days later. The first Star Wars film used the view from Temple IV.',
    listed: 1979, from: 'Mostly 200 to 900',
  },
  'antigua-guatemala': {
    text: 'Antigua Guatemala is the old Spanish capital of Guatemala, a town of ruined churches with three volcanoes round it.',
    stories: [
      ['The unlucky one', 'On 9 September 1541 Beatriz de la Cueva, whose husband, the conqueror Pedro de Alvarado, had been crushed by a horse, was made governor of Guatemala, the only woman to rule in Spanish America. She’d painted the palace black. She signed herself “la sin ventura”, the unlucky one. Two nights later the side of a volcano gave way after rain and mud came down on the town. She was killed in her chapel. They built again a few miles off, at Antigua.'],
    ],
    fits: 'From 1543 it ran everything from Mexico to Panama, with 38 churches, a university and one of the first printing presses. After the earthquakes of 1773 the king told everyone to move to Guatemala City. The poor stayed, and there was no money to knock anything down, so there it still is. Volcán de Fuego goes off nearly every day, and killed hundreds in 2018. Coffee was grown in the ruins. Coloured buses that were American school buses run from it. Tikal is in the north.',
    listed: 1979, from: 'From 1543',
    know: ['Its Easter processions walk over carpets of coloured sawdust.'],
  },
  'belize-reef': {
    text: 'The Belize Barrier Reef is part of the second longest barrier reef in the world, just off the coast of Belize.',
    stories: [
      ['Cousteau dynamites his way in', 'In 1971 Jacques Cousteau brought his ship, the Calypso, into the Great Blue Hole, and blew up some coral to do it, which nobody would do now. He sent down small submarines and found stalactites 12 metres long, 40 metres under the water. They can form only in dry air, so it had been a cave, when the sea was lower, in the ice age. The roof fell in. In 2018 Richard Branson went to the bottom and saw plastic bottles.'],
    ],
    fits: 'The reef runs for 185 miles off Belize and goes on to Mexico and Honduras. Maya traders went inside it in canoes, and English pirates hid behind it. They stayed to cut logwood, and that’s why Belize speaks English. In 2010 a court fight and a vote among ordinary people began to stop oil drilling, and in 2018 it was banned altogether, so it came off the danger list. Manatees and whale sharks live there. Australia’s Great Barrier Reef is the only longer one.',
    listed: 1996,
  },
  'old-havana': {
    text: 'Old Havana is the Spanish colonial heart of Cuba’s capital, with its harbour forts, squares and arcades.',
    stories: [
      ['The eleven months', 'On 6 June 1762 a British fleet of 200 ships came out of the fog at Havana. The Spanish captain Luis de Velasco held the Morro fort for 44 days with a mine under it, until he was shot. The British had it for only 11 months. They sold 10,000 slaves in, and gave it back for Florida. The Spanish then built the biggest fort in America, over the harbour. King Charles III is said to have looked for it with a telescope from Madrid, since it had cost so much.'],
    ],
    fits: 'Every summer the ships with the gold of Mexico and the silver of Peru met at Havana to sail together, for fear of pirates. Then came sugar and slaves. The American battleship Maine blew up in the harbour in 1898, and that ended Spain’s empire. In the 1950s gangsters ran the hotels. Fidel Castro rode in on 8 January 1959, and after that nothing was painted, or knocked down. Eusebio Leal, the city’s historian, saved street after street. Ernest Hemingway drank there. Cartagena is like it.',
    listed: 1982, from: 'From 1519',
  },
  pitons: {
    text: 'The Pitons are two steep volcanic peaks, Gros Piton and Petit Piton, rising straight out of the sea in Saint Lucia.',
    stories: [
      ['The brigands', 'When the French Revolution came to Saint Lucia the slaves were freed, in 1794, and the British wanted to make them slaves again. So the Brigands, or Nèg Mawon, took to the hills round the Pitons, led by people such as Flore Gaillard, who’s said to have been a tall woman of great beauty and no mercy. They beat the British off the island for a year. They gave up at last in 1797, and only if they were never made slaves again. They were sent to fight in Africa.'],
    ],
    fits: 'The Pitons are plugs of hard lava from inside a volcano whose outside has gone. Next to them is one that you can nearly drive into, with boiling mud, and people bathe in the river lower down. The island changed hands between France and Britain 14 times. Derek Walcott, a poet from there, won the Nobel Prize. He was angry when a hotel was built in the valley between them. The first people, the Kalinago, held the peaks holy. Fishermen used them to find their way home.',
    listed: 2004, from: 'Formed about 300,000 years ago',
    know: ['The two triangles on Saint Lucia’s flag stand for them.'],
  },
  'machu-picchu': {
    text: 'Machu Picchu is an Inca estate high on a ridge in the Andes of Peru, built for the emperor Pachacuti and left about 100 years later.',
    stories: [
      ['Not lost at all', 'On 24 July 1911 Hiram Bingham, a tall American who taught at Yale, was taken up a hill in the rain by Melchor Arteaga, a farmer, for one silver coin. A boy of about 11, Pablito, showed him round. Two families were growing maize on the terraces. “Would anyone believe what I have found?” he wrote. He took thousands of things to Yale, which gave them back 100 years later. A name, Agustín Lizárraga, and “1902” were already written on a wall.'],
    ],
    fits: 'Pachacuti, who made the Incas from one tribe of many into an empire, had it built in about 1450 as a kind of country house, for 750 people. More than half of the work is under the ground, in drains. The stones fit so well that it doesn’t fall down in earthquakes. After the Spanish came in 1532 nobody needed it. The Inca Trail goes there from Cusco. Its name means old peak, and it may have been called Huayna Picchu. So many come that you have to book an hour. It’s in Peru.',
    listed: 1983, from: 'About 1450',
  },
  cusco: {
    text: 'Cusco was the capital of the Inca Empire, in the Peruvian Andes, with Spanish churches built on top of Inca walls.',
    stories: [
      ['The gold in the temple', 'The Coricancha, the temple of the Sun at Cusco, had walls covered in 700 sheets of gold, and a garden where the maize, the llamas and even the clods of earth were gold. When Pizarro held the emperor Atahualpa for ransom, in 1533, three Spaniards came and pulled it off with crowbars. They melted it. The dead emperors, who’d sat there in their best clothes and been brought out for parties, were burned. A church is on top now, and when it shook in 1950 the Inca walls stood.'],
    ],
    fits: 'Cusco is said to mean the navel of the world, and was laid out in the shape of a puma. Four roads went out from it to the four parts of the empire. In 1536 Manco Inca nearly got it back from the Spanish. In 1781 Túpac Amaru II, who’d led a great rising, was pulled apart in the square with his wife, Micaela Bastidas, killed before him. In the cathedral’s Last Supper they’re eating a guinea pig. Machu Picchu was the country house. Lima took over as the capital.',
    listed: 1983, from: 'From the 13th century',
    know: ['The Inca fitted their stones so well, without mortar, that you can’t slide a knife between them.'],
  },
  nazca: {
    text: 'The Nazca Lines are hundreds of lines and drawings scratched in the desert of southern Peru, including a hummingbird, a monkey and a spider.',
    stories: [
      ['The woman with the broom', 'Maria Reiche came from Germany to Peru in 1932 to teach a consul’s children. In 1941 she saw the lines at Nazca, and never got over it. She lived in a hut in the desert for over 40 years, and swept the stones clean with household brooms, and people thought that she was a witch. She thought that it was a calendar of the stars. She drove off lorries, and hired guards with her own money. She died in 1998 at 95.'],
    ],
    fits: 'The Nazca people made them between about 500 BC and AD 500, by taking away the dark stones so that the pale ground shows. It hardly ever rains or blows there. They may have walked along them to ask the gods for water, which they brought down from the hills in tunnels that still work. They needed no planes and no spacemen, only string and pegs. In 2024 303 more, small ones, were found by computer. In 2014 Greenpeace walked over them by mistake. Chan Chan’s in the north.',
    listed: 1994, from: 'About 500 BC to AD 500',
    know: ['Most can only be seen properly from the air. Nobody knows for certain what they were for.'],
  },
  lima: {
    text: 'Lima is the capital of Peru, founded by Francisco Pizarro as the City of Kings.',
    stories: [
      ['The saint of the brush', 'Martín de Porres was the son of a Spanish knight, who wouldn’t own him, and a freed black woman. In 1594 or so he went to a Dominican house in Lima as a servant, because no black man could be a monk there. He swept, cut hair and nursed the sick, and is said to have got a dog, a cat and a mouse to eat from one dish. He’s the saint of people of mixed race. Rose of Lima, the first saint of the Americas, was his friend.'],
    ],
    fits: 'Pizarro founded it on 18 January 1535, by the sea, because Cusco was too high up. For 200 years all of Spanish South America was ruled from it. It hardly ever rains, but it’s grey with fog from May to November, and Herman Melville called it the saddest city that you can see. Skulls lie in patterns under the church of San Francisco. San Martín declared Peru free there in 1821. Ten million people live in it. Paddington came from the darkest part of the country. Cartagena shipped its silver on.',
    listed: 1988, from: 'From 1535',
    know: ['Its wooden balconies are its best known sight.', 'Pizarro is buried in the cathedral.'],
  },
  'chan-chan': {
    text: 'Chan Chan was the capital of the Chimú kingdom in Peru, and the largest city in the Americas built of mud brick.',
    stories: [
      ['The king who came on a raft', 'Taycanamo came over the sea on a raft of balsa logs, in the story, sent by a great lord to rule the valley. His family were kings of the Chimú for ten generations. Each built his own palace, with one door, and was buried in it with hundreds of young women. The next had to build another. When the Incas came in about 1470 they took the last one, Minchançaman, off to Cusco, and all his goldsmiths with him.'],
    ],
    fits: 'Chan Chan stood on the dry north coast of Peru from about 900, with perhaps 40,000 people. The walls have rows of fish, pelicans and nets on them, as they lived off the sea, with canals to water their maize. The Moche, who made pots with real people’s faces, had been there before. The Spanish mined it for gold. In 1998, when El Niño was on its way, they had to put roofs over it in a hurry. Every wet year takes some more. Tiwanaku was as old but made of stone.',
    listed: 1986, from: 'From about 850',
    know: ['Rain is its great enemy.'],
  },
  galapagos: {
    text: 'The Galápagos are islands about 600 miles off Ecuador with animals found nowhere else, such as giant tortoises and swimming iguanas.',
    stories: [
      ['Darwin’s finches, and the tortoise called George', 'Charles Darwin was 26 when he came in the Beagle in September 1835. He rode on tortoises, and pulled a lizard’s tail to see what it would do. He shot some small brown birds and mixed them up. It was in London that John Gould told him that they were all finches, with beaks for different jobs, and then he began to think. Lonesome George, the last tortoise from Pinta, was found in 1971 and never took to any mate. He died in 2012.'],
    ],
    fits: 'The islands came up out of the sea by themselves, so everything on them had to float or fly there, and then changed. Pirates and whalers took 100,000 or more tortoises, as they’d live in a ship’s hold for a year with no food. In the 1930s a baroness with two lovers settled on Floreana, and vanished. They belong to Ecuador, and you can go only with a guide. On Isabela goats had to be shot from helicopters. Komodo and Madagascar have their own odd animals for the same reason.',
    listed: 1978, from: 'Volcanic islands',
    know: ['They were the first place on the World Heritage list.'],
  },
  quito: {
    text: 'Quito is the capital of Ecuador, high in the Andes, with the largest old centre in Latin America that has hardly changed.',
    stories: [
      ['The devil and the church', 'An Indian builder called Cantuña hadn’t finished the church of San Francisco on time, and would go to prison. The devil offered to do it in a night for his soul. As the Sun came up Cantuña saw that one stone was missing, or he’d hidden it himself. So the bargain was off. They still show you the gap. The truth is that the Incas’ own city was burned down by their general, Rumiñahui, in 1534, so that the Spanish wouldn’t get it.'],
    ],
    fits: 'Quito was the northern capital of the Incas, and Atahualpa came from near by. The Spanish founded theirs on 6 December 1534, and brought monks from Flanders who taught local people to paint, so in the cathedral there are angels with Andean faces. On 10 August 1809 it was among the first in South America to say that it wanted to be free, and in 1822 Sucre won it on the side of a volcano. A round-headed Virgin of aluminium, with wings, stands over it. In 1978 it and Kraków were the first cities on the list.',
    listed: 1978, from: 'From 1534',
    know: ['It’s 2,850 metres up, and close to the equator.', 'It was one of the first 12 places ever listed.'],
  },
  cartagena: {
    text: 'Cartagena is a walled port on the Caribbean coast of Colombia, where Spain gathered its treasure.',
    stories: [
      ['The half man', 'Admiral Blas de Lezo had lost a leg, an eye and the use of an arm by the time he was 27. In March 1741 he had six ships and 3,000 men at Cartagena, and Edward Vernon of Britain came with 186 ships and 27,000. Vernon was so sure that he had medals made that show Lezo kneeling. The ladders were too short, and yellow fever did the rest. Lezo died of his wounds. George Washington’s half-brother was there, and named Mount Vernon after the loser.'],
    ],
    fits: 'Cartagena was founded in 1533 and made strong after Francis Drake took it in 1586. The gold of the Andes and the silver of Peru waited here. It was also the biggest slave market in Spanish America, and a priest, Peter Claver, met each ship with fruit and medicine for 40 years. Runaways founded Palenque, a free village, which still has its own language. Gabriel García Márquez set a love story in its streets. Havana and San Juan have forts of the same family. It’s in Colombia.',
    listed: 1984, from: 'From 1533',
  },
  canaima: {
    text: 'Canaima National Park is a park in Venezuela full of flat-topped mountains called tepuis, with the highest waterfall in the world, Angel Falls.',
    stories: [
      ['Ruth Robertson’s race', 'For years nobody was sure how high Angel Falls was. In April 1949 Ruth Robertson, an American photographer who’d been a war reporter, put together a party with a surveyor and some Pemón guides. They went up river in dugout canoes for three weeks, and beat another party that a university had sent. It was 979 metres, about 19 times as high as Niagara. She wrote it up for National Geographic. The water falls so far that a lot of it’s mist before it lands.'],
    ],
    fits: 'Canaima is as big as Belgium, in the south-east corner of Venezuela. In Pemón stories the flat mountains are the stumps of a great tree that had every fruit on it, and somebody cut it down. The rock is about two billion years old, from before Africa and America came apart. On top are plants that eat insects. Arthur Conan Doyle put dinosaurs up there without ever going. Gold miners are digging inside the park now, with mercury. Iguaçu, much further south, has more water.',
    listed: 1994,
    know: ['Angel Falls isn’t named after an angel but after Jimmie Angel, an American pilot who landed on top in 1937.'],
  },
  iguazu: {
    text: 'The Iguazú Falls are about 275 waterfalls side by side on the border of Argentina and Brazil.',
    stories: [
      ['Naipí’s leap', 'A great serpent god, M’Boi, lived in the river, and every year the Kaingang or Guaraní gave him a girl. Naipí was to be the next, but she ran away in a canoe with Tarobá. M’Boi was so angry that he bent his body and split the river bed, and they went over. She was turned into a rock under the falls, and he into a palm tree on the edge that can always see her and never touch her. When there’s a rainbow they’re joined.'],
    ],
    fits: 'The falls are nearly two miles across, and the name means big water in Guaraní. Álvar Núñez Cabeza de Vaca, who’d walked across America, was the first European to see them, in 1541. Jesuits had missions near by, and the film The Mission starts with a priest going over. Argentina has four fifths of the falls and Brazil has the view. In 1916 the flyer Santos-Dumont was so moved that he got them taken from a private owner. Just above, the Itaipú dam drowned another great set of falls in 1982.',
    listed: 1984,
    know: ['The largest is called the Devil’s Throat.', 'Seeing them, Eleanor Roosevelt is supposed to have said: Poor Niagara!'],
    remember: 'Brazil spells it Iguaçu.',
  },
  rio: {
    text: 'Rio de Janeiro is the city between the mountains and the sea: Sugarloaf Mountain, Copacabana beach and the statue of Christ the Redeemer.',
    stories: [
      ['Christ on the hill', 'A priest had wanted a statue on Corcovado in the 1850s. It was built between 1922 and 1931, because people thought that Brazil was forgetting God. Heitor da Silva Costa was the engineer, and a Frenchman, Paul Landowski, did the face. Women glued six million small triangles of soapstone on to cloth for its skin, and wrote the names of people whom they loved on the back. It’s hit by lightning a few times a year, and in 2014 lost a thumb.'],
    ],
    fits: 'Rio was the capital of Brazil from 1763 to 1960. In 1808 the whole Portuguese court, 10,000 people, moved in to get away from Napoleon, and it was the only city in America to rule a European empire. More slaves landed at its Valongo wharf than anywhere else. Those who were freed built the first favelas on the hills, and samba came down from them. The forest above was planted by hand in the 1860s, on old coffee farms. Carnival is in February. Brasília took its job.',
    listed: 2012, from: 'From 1565',
    know: ['Portuguese sailors reached the bay on 1 January 1502 and took it for a river, so they called it January River.'],
  },
  brasilia: {
    text: 'Brasília is Brazil’s capital, built from nothing in under four years, with white curved buildings by Oscar Niemeyer.',
    stories: [
      ['Fifty years in five', 'At an election meeting in 1955 a man asked Juscelino Kubitschek if he’d really move the capital inland, as the law had said since 1891. He said yes on the spot. He won. Lúcio Costa drew the plan on five or so small cards. Workers came from the poor north-east by the thousand, and bricks came by plane, as there was no road. It opened on 21 April 1960. The workers weren’t meant to stay, and built towns of their own round it.'],
    ],
    fits: 'Brazilians had always clung to the coast, “like crabs”, and this was to pull them inland. Oscar Niemeyer’s cathedral is like a crown, or hands, and you go into it through the dark. He lived to be 104. Everybody has a car and nobody walks. In 1964 soldiers took over, and it suited them that no crowds could reach it. On 8 January 2023 a mob smashed up the parliament. Canberra and Washington were made for the same reason. In 1987 it was the first city of the 1900s to go on the list.',
    listed: 1987, from: '1956 to 1960',
  },
  salvador: {
    text: 'Salvador was Brazil’s first capital, with brightly painted houses and gold-covered churches. It was the first slave market in the Americas.',
    stories: [
      ['The Malê revolt', 'In the night of 24 January 1835 some hundreds of slaves and freed men rose in Salvador. They were Muslims, from what’s now Nigeria, and could read and write Arabic, which most of their masters couldn’t. They wore white, with prayers sewn into little bags. Somebody had told. About 70 were killed. Brazil was so frightened that it sent hundreds back to Africa. Luísa Mahin, a cook, is said to have been in it. Slavery went on until 1888.'],
    ],
    fits: 'Salvador was Brazil’s capital from 1549 to 1763, on a cliff over a great bay, with a lift between the top and the bottom. Sugar paid for São Francisco church, which is said to have a ton of gold leaf. So many people came from Africa that their gods, the orixás, were worshipped here under the names of saints, and still are. Capoeira is a fight that pretended to be a dance. Pelourinho, the pretty middle, means whipping post. Michael Jackson danced there in 1996. Rio took over from it.',
    listed: 1985, from: 'From 1549',
    know: ['It’s the centre of African culture in Brazil, and capoeira grew up here.'],
  },
  'ouro-preto': {
    text: 'Ouro Preto is a steep, cobbled town at the heart of Brazil’s gold rush, full of churches in the baroque style.',
    stories: [
      ['The tooth-puller', 'Joaquim José da Silva Xavier pulled teeth, and was called Tiradentes. In 1789 he, some poets and a few rich men in Ouro Preto plotted to be free of Portugal, which wanted a fifth of all the gold. One of them told. The others blamed him, and he took it all on himself. On 21 April 1792 he was hanged in Rio, and his head was put on a pole in the square here. It was stolen in the night. The day’s a holiday.'],
    ],
    fits: 'Gold was found in 1693 or so, black outside from iron. By 1750 the town had 80,000 people, more than New York. Slaves dug it, and one, Chico Rei, is said to have been a king in the Congo who hid gold dust in his hair, bought his freedom and a mine, and freed the rest. Aleijadinho, whose hands had gone, carved its churches. When the gold ran out it was left as it was. Potosí, in Bolivia, did the same with silver. Belo Horizonte took its place in 1897.',
    listed: 1980, from: 'From 1698',
    know: ['It was the first place in Brazil to be listed.'],
  },
  potosi: {
    text: 'Potosí is a city in Bolivia about 4,000 metres up, below a mountain that gave Spain most of its silver.',
    stories: [
      ['The man who eats men', 'In 1545 Diego Huallpa, an Andean herdsman, was out all night on the mountain after a llama and lit a fire, and in the morning, in the story, a trickle of silver was shining. By 1600 it had 150,000 people, as many as London nearly, 36 gambling houses and a dancing school. Every village for hundreds of miles had to send men to dig. The miners say that the hill eats men. They still give cigarettes and coca to El Tío, a clay devil, in each tunnel.'],
    ],
    fits: 'Silver from Potosí went to Spain, and on to China for silk, and it was perhaps the first money used all round the world. “Worth a Potosí” is Spanish for priceless. The mark that its mint put on coins, P, T, S and I on top of each other, may be where the dollar sign comes from. African slaves were brought to turn the wheels of the mint, and died of the cold. The hill’s so full of holes that the top is falling in. It’s at 4,000 metres. Ouro Preto was Portugal’s.',
    listed: 1987, from: 'From 1545',
    know: ['It was once one of the largest and richest cities in the world.'],
  },
  tiwanaku: {
    text: 'Tiwanaku was the capital of a people who ruled much of the southern Andes before the Inca, near Lake Titicaca in Bolivia.',
    stories: [
      ['The day the Sun rises in the door', 'Every 21 June thousands of people come to Tiwanaku in the freezing dark, and hold up their hands as the Sun comes through a stone gate. It’s the Aymara New Year. In January 2006 Evo Morales, who’d herded llamas as a boy, stood there barefoot in a priest’s robe and took a staff, the day before he was sworn in as Bolivia’s president, the first who came from the native peoples. “The 500 years are over,” he said.'],
    ],
    fits: 'Tiwanaku had 20,000 people or more between about 500 and 1000. They grew potatoes on raised beds, with ditches in between that kept off the frost, and modern farmers have copied them. At Pumapunku the stones are cut so exactly that people talk of aliens, but it’s only good masons. A long drought ended it. The Incas said that the world had been made there. The Spanish took it to pieces for churches, and a railway took more. Its other half, Wari, was in Peru.',
    listed: 2000, from: 'Mostly AD 500 to 900',
  },
  valparaiso: {
    text: 'Valparaíso is a port in Chile of bright houses tumbling down steep hills, joined by old cable lifts.',
    stories: [
      ['The poet’s house on the hill', 'Pablo Neruda, the poet, asked two friends to find him a house in Valparaíso where he could write, not too high and not too low, with neighbours who couldn’t be seen or heard. He bought half of an unfinished one, called it La Sebastiana after its builder, and put a horse from a merry-go-round in it. On New Year’s Eve he watched the ships’ lights. He died 12 days after the coup of 1973, and soldiers wrecked it.'],
    ],
    fits: 'In the 1800s every ship from Europe to California came round Cape Horn and stopped at Valparaíso. English, German and Italian traders built it, so it had South America’s first stock exchange and football club, and the oldest newspaper in Spanish still going. Sailors loved it. An earthquake in 1906 and then the Panama Canal knocked it flat. General Pinochet and Salvador Allende were both born there. Its painted walls are famous. Fire comes down its gullies most summers.',
    listed: 2003, from: 'Mostly 19th century',
  },
  colonia: {
    text: 'Colonia del Sacramento is a small town in Uruguay, across the water from Buenos Aires, that Portugal and Spain fought over for 100 years.',
    stories: [
      ['The city as a card', 'In January 1680 Manuel Lobo, the governor of Rio, landed with five ships right across the river from Spanish Buenos Aires, and started a town. Within seven months the Spanish had taken it, and him. Portugal got it back by a treaty. It went on like that: it was fought over or swapped seven times or so. In between, it lived on smuggling. English cloth, slaves and tobacco went over at night, and silver came back.'],
    ],
    fits: 'The two countries had split the world with a line in 1494, and nobody knew just where it ran in South America. Colonia was Portugal’s try at the river. In 1777 it went to Spain for good. In 1828 Uruguay was made, with Britain’s help, to keep Brazil and Argentina apart. The streets have a gutter down the middle, and the lighthouse stands in the ruins of a convent. People come over on the ferry for lunch from Buenos Aires. Ouro Preto is the Portuguese town that got rich.',
    listed: 1995, from: 'From 1680',
    know: ['The Portuguese founded it, so its old streets don’t follow the Spanish grid.'],
  },
  valdes: {
    text: 'Península Valdés is a peninsula on the coast of Patagonia, in Argentina, known for its southern right whales, elephant seals and sea lions.',
    stories: [
      ['The whale that touched a hand', 'The right whale got its name because it was the right one to kill: slow, fat, and it floats when it’s dead. By 1900 there were a few hundred in the southern seas. In 1970 Roger Payne, an American who’d made a record of whales singing, came to Valdés and lived there with his children, and found that he could tell each one from the marks on its head. They come up to the boats now, with their calves, and look at people. There are about 4,000 in these waters.'],
    ],
    fits: 'Valdés is almost an island, joined by a strip so thin that you can see both seas. The writer of The Little Prince, Antoine de Saint-Exupéry, flew the post over it, and the boa that’s eaten an elephant looks just like an island there. Welsh settlers landed near by, at Puerto Madryn, in 1865. The killer whales learned from one called Mel how to beach themselves, and only that group does it. Magellan’s penguins nest at Punta Tombo. It’s on the empty coast of Patagonia. Whales off Hawaii are humpbacks.',
    listed: 1999,
  },
  'los-glaciares': {
    text: 'Los Glaciares is a park in Patagonia, in Argentina, with dozens of glaciers and the peak of Fitz Roy.',
    stories: [
      ['The expert’s name', 'Francisco Moreno, called Perito, or expert, went up the Santa Cruz river in 1877 with a boat pulled by men on a rope, and got further than Charles Darwin had. He named the lake and Fitz Roy. He was once caught by the Tehuelche and got away on a raft, a day before he was to have his heart cut out. In 1902 he won the land for Argentina by drawing the border well. He gave away nearly all he had, to feed poor children, and died in debt. He never saw the glacier that has his name.'],
    ],
    fits: 'The park is on the edge of the southern ice field, the third largest after Antarctica and Greenland, and has 47 big glaciers. Most are shrinking quickly. Perito Moreno stayed the same for so long that people thought it an exception, but since about 2020 it’s been going back too. Condors, pumas and a small deer, the huemul, live in the beech woods. On the Chilean side is Torres del Paine. The lake has the same trick in each decade or so, when the ice dam goes. It’s been a park since 1937.',
    listed: 1981,
    know: ['Its Perito Moreno Glacier dams a lake every few years, then collapses with a roar.'],
  },
  'great-barrier-reef': {
    text: 'The Great Barrier Reef is the largest coral reef system in the world, about 1,400 miles long, off the coast of Queensland.',
    stories: [
      ['The night of the coral', 'For a long time nobody knew how coral had its young. In 1981 some students at Townsville, Peter Harrison and others, dived at night and found out. Once a year, a few nights after a full moon in November, nearly every coral on the reef lets go of its eggs at once, pink ones, like snow falling upwards. You can see the slick from space. They now collect some, raise it in tanks and take it out to places that have died.'],
    ],
    fits: 'The first reef began half a million years ago or more, but the one now has grown since the ice age, when Aboriginal people walked on what’s now its floor, and their stories remember the sea coming in. James Cook hit it in 1770. In the 1960s the state wanted to drill for oil and mine it for lime, and the poet Judith Wright, an artist and a scientist stopped it. Crown-of-thorns starfish eat it. In 2024 it had its worst summer. Belize has the next longest. Ningaloo is on the other coast.',
    listed: 1981,
    know: ['It’s made of about 2,900 reefs, by billions of tiny animals.', 'Warmer seas have turned much of its coral white, again and again since 1998.'],
  },
  'sydney-opera-house': {
    text: 'The Sydney Opera House is the concert hall with white sails on Sydney Harbour, designed by the Danish architect Jørn Utzon.',
    stories: [
      ['The sketch in the bin', 'In January 1957 the American architect Eero Saarinen came late to judge the competition for an opera house. He’s said to have gone through the ones that had been thrown out, held up number 218 and said, “Gentlemen, here is your opera house.” Jørn Utzon was 38 and had never been to Australia. Nobody knew how to build the roofs, until he saw that they could all be cut from one ball, like the peel of an orange. It took 16 years.'],
    ],
    fits: 'Bennelong Point is named after a Wangal man who was kidnapped by the first governor, became his friend and went to London. Paul Robeson sang to the builders on their lunch break in 1960. A lottery paid for most of it. Its million tiles are cream and white, and clean themselves in the rain. The queen opened it on 20 October 1973. Utzon said sorry was never needed, and helped with it again from 1999, but only from home. Brasília is the other great dream of the 1950s. The bridge is next to it.',
    listed: 2007, from: '1959 to 1973',
    know: ['It cost about 14 times what was planned.', 'Utzon left after a quarrel in 1966, and never saw it finished.'],
  },
  'blue-mountains': {
    text: 'The Greater Blue Mountains are deep sandstone valleys and eucalyptus forests just west of Sydney.',
    stories: [
      ['The tree from the age of the dinosaurs', 'On 10 September 1994 David Noble, a park ranger who liked to climb down gorges, saw some trees with bark like bubbling chocolate. He put a bit in his bag. The botanists thought that it was a fern, and then that he was joking. It was a tree known only from stones 90 million years old. There were fewer than 100. The place is secret. In the great fires of January 2020 a special team flew in with hoses and saved them.'],
    ],
    fits: 'The mountains are a flat top that rivers have cut into, with cliffs like walls, so settlers had to go along the ridges. The Three Sisters are three girls turned to stone by an uncle to save them, in a story told to visitors. The Gundungurra and Darug people were moved off as late as the 1950s, when a dam flooded the valley. There are 100 kinds of eucalyptus, which burn easily and like it. A railway steeper than any other goes down an old mine. Sydney is 60 miles away.',
    listed: 2000,
  },
  uluru: {
    text: 'Uluṟu is a great red rock in the middle of Australia, sacred to the Anangu people, with the domes of Kata Tjuṯa nearby.',
    stories: [
      ['“Please don’t climb”', 'On 26 October 1985 the government gave Uluru back to the Anangu, and they let the country go on using it as a park. For years a sign at the bottom asked people not to climb, because the path is holy, and because they grieve when a guest’s hurt. Nearly 40 people had died. Many went up anyway. On 25 October 2019 the last came down, and soon afterwards men took out the chain. “The land has law and culture,” said Sammy Wilson, an elder. “It’s not a playground.”'],
    ],
    fits: 'The rock’s a sort of sandstone, once the floor of an old sea, tipped on its side, and it’s red because the iron in it has rusted. People have lived round it for 30,000 years. In their stories a hare-wallaby people were here, and a python woman fought a poisonous snake man, and you can see the marks. William Gosse called it Ayers Rock in 1873, after a politician. In 2017 Aboriginal leaders met there and asked for a voice in parliament, and in 2023 the country voted no. Kakadu is far to the north.',
    listed: 1987, from: 'Sandstone, about 550 million years old',
    know: ['It’s 348 metres high, and most of it is thought to be underground.'],
    remember: 'It was also called Ayers Rock.',
  },
  kakadu: {
    text: 'Kakadu is Australia’s largest national park, in the Northern Territory, with wetlands, cliffs and thousands of rock paintings.',
    stories: [
      ['Big Bill’s promise', 'Bill Neidjie was the last man who spoke Gagudju. He’d broken a rule of his people, and told outsiders things that should be handed down only to those who’d earned them, because he was afraid that they’d die with him. His poems were made into a book. “This story is important,” he said. “It won’t change. It is law. It is like this earth.” He helped to get the land made a park, and died in 2002.'],
    ],
    fits: 'At Ubirr people have painted on the same rocks for 20,000 years or more. The oldest ones show tigers that have been gone from there for ages, then fish drawn as if you could see their bones, and at the end white men with their hands in their pockets. At Madjedbebe near by they were living 65,000 years ago, the oldest place in Australia. The Mirarr people stopped a uranium mine at Jabiluka in 1998. Six seasons are counted there, not four. Crocodile Dundee was filmed in it.',
    listed: 1981, from: 'Lived in for about 65,000 years',
    know: ['It has about 10,000 saltwater crocodiles.'],
  },
  purnululu: {
    text: 'Purnululu is a park of orange and black striped domes of sandstone in Western Australia, called the Bungle Bungles.',
    stories: [
      ['The secret of the stockmen', 'In 1983 a film crew was in the Kimberley making a series about Western Australia from the air, and a local pilot said that they might like to see something. They filmed thousands of striped domes, like beehives. Stockmen had seen them for 100 years while they looked for cattle, and thought nothing of it. When it was on television people started driving out there. In 1987 it was made a park, in a hurry, before it was ruined.'],
    ],
    fits: 'The Gija and Jaru people have lived round them for 20,000 years or more, and purnululu means sandstone. The sand was laid down 360 million years ago by rivers and wind. The dark stripes are tiny living things, in the layers that stay damp, and the orange ones have rusted. If you break the skin the rock runs out like sugar. Some gorges are so narrow that you can touch both sides. The Hamersley Range is to the south-west. Cappadocia’s cones, in Turkey, are volcanic.',
    listed: 2003, from: 'Rock about 360 million years old',
  },
  'wet-tropics': {
    text: 'The Wet Tropics of Queensland are the rainforest of north-east Queensland, one of the oldest in the world.',
    stories: [
      ['Bulldozers in the Daintree', 'In December 1983 the council wanted a road through the rainforest at Cape Tribulation. People lay in front of the bulldozers, sat up in trees, and buried themselves to the neck. The road went in. But it was on the news every night, and in 1988 the whole forest was put on the World Heritage list, though the state fought it. Its minister went to Paris to argue. Loggers in one town threw things at the environment minister. In 2021 the Kuku Yalanji got the land back.'],
    ],
    fits: 'Australia was all green like this 50 million years ago, and joined to Antarctica. As it went north and dried out, this strip was left, a tenth of one per cent of the country, with a third of its kinds of marsupial. It has 12 of the 19 oldest families of flowering plants. Tree kangaroos live there, and so does the stinging tree, whose hairs hurt for months. The cassowary, as tall as you are, plants the seeds. It’s the only place where two World Heritage sites touch, with the reef.',
    listed: 1988, from: 'Forest since the age of the dinosaurs',
    know: ['It’s home to the southern cassowary, a big flightless bird with a kick like a dagger.'],
  },
  kgari: {
    text: 'K’gari is the largest sand island in the world, off Queensland, with rainforest growing on the dunes.',
    stories: [
      ['Mrs Fraser’s story', 'In 1836 the ship Stirling Castle was wrecked, and Eliza Fraser, the captain’s wife, came ashore on the island. The Butchulla people took her in, and fed her, and she had to work. When she was back in England she told a tale of savages and cruelty, and charged people sixpence to hear it. It did the Butchulla a lot of harm. The island was called after her husband, who died there. In June 2023 it got its own name again. It means paradise.'],
    ],
    fits: 'K’gari was a white spirit who helped to make the land, and loved it so much that she was turned into it. It’s 76 miles of sand, blown and washed up from the south, and tall trees grow on it out of nothing but sand and rot. It has half the world’s lakes that hang above the ground water, clear as gin. The timber, which worms don’t like, went to line the Suez Canal. Logging stopped in 1991 and sand mining in 1976. The dingoes mustn’t be fed: one killed a boy in 2001.',
    listed: 1992,
    know: ['Its dingoes are some of the purest in Australia.'],
  },
  'shark-bay': {
    text: 'Shark Bay is a shallow bay in Western Australia with vast meadows of seagrass and about 10,000 dugongs.',
    stories: [
      ['Dirk Hartog’s plate', 'On 25 October 1616 Dirk Hartog, a Dutch captain who’d been blown too far east, landed on an island in Shark Bay. He flattened a pewter dinner plate, scratched the date and his ship’s name on it, and nailed it to a post. It’s the oldest thing that any European left in Australia. In 1697 another Dutchman found it, put up a new one and took the old one home. It’s in Amsterdam, very battered.'],
    ],
    fits: 'The water at Hamelin Pool is twice as salty as the sea, so snails can’t live there to eat the stromatolites. Things like that had the world to themselves for three billion years, and made the oxygen that we breathe. At Monkey Mia wild dolphins have come in to the beach since the 1960s. In 1941 the Australian warship Sydney and a German raider sank each other off this coast. All 645 men on the Sydney were lost, and nobody found her until 2008. The Malgana people call it Gutharraguda. Ningaloo is up the coast.',
    listed: 1991,
    know: ['Its stromatolites, rocky lumps built by bacteria, are like the oldest known life on Earth.', 'One seagrass here is a single plant that covers about 77 square miles.'],
  },
  ningaloo: {
    text: 'The Ningaloo Coast is a long reef close to the shore in Western Australia. Whale sharks gather here every year.',
    stories: [
      ['Tim Winton’s reef', 'In 2000 a developer wanted a marina, a hotel and a canal estate right on Ningaloo’s shore, by a turtle beach. Tim Winton, the best known novelist in Western Australia, hates being looked at, and went on every stage that he could find. He gave the money from a book prize to the fight. A hundred thousand people sent letters, and 15,000 marched in Fremantle. In July 2003 the state’s premier said no. In 2011 it was on the World Heritage list.'],
    ],
    fits: 'The whale shark, as long as a bus and as gentle as a cow, comes after the coral has spawned, in about March, and people can swim by it. It eats soup. The Great Barrier Reef is a boat trip away from its shore, and this is a few strokes. Caves behind it, in Cape Range, have blind shrimps whose nearest cousins live in the Caribbean, from when the two seas were one. Shell beads 32,000 years old were found there. In 2025 the hot sea killed much of the coral.',
    listed: 2011,
  },
  'tasmanian-wilderness': {
    text: 'The Tasmanian Wilderness is a land of mountains, rivers and rainforest covering about a fifth of Tasmania.',
    stories: [
      ['The river that went free', 'In 1976 Bob Brown, a doctor, floated down the Franklin on a rubber raft with a friend, and then heard that it was to be dammed. From December 1982 some 2,500 people blocked the way in boats and sat in the mud, and 1,200 were arrested, Brown among them. A photo of a misty bend in the river was in every newspaper before the election. The new prime minister, Bob Hawke, stopped it, and the judges backed him by four to three. Brown went on to lead the Greens.'],
    ],
    fits: 'Tasmania was joined to Antarctica and South America once, and some of its trees have cousins in Chile. Huon pines there can live for 3,000 years. In the ice age people lived in Kutikina Cave, on the Franklin, the furthest south of anyone in the world, and hunted wallabies. Settlers drove their descendants off. Another lake, Pedder, had been drowned in 1972, and the loss of it made people fight for this one. The Overland Track goes through to Cradle Mountain. Te Wahipounamu is its twin over the sea.',
    listed: 1982,
  },
  'royal-exhibition': {
    text: 'The Royal Exhibition Building is a grand hall in Melbourne built for a world’s fair. The site includes the gardens round it.',
    stories: [
      ['The day Australia began', 'On 9 May 1901 12,000 people squeezed into the Exhibition Building in Melbourne to see the Duke of York open the first parliament of the new country. Queen Victoria had just died, so everybody was in black. Tom Roberts, the painter, stood on some rails to sketch it, and then took over two years to put in the faces, one after another. The picture’s so big that he called it “the big picture”, and it was painted in three parts.'],
    ],
    fits: 'Melbourne was rich from gold, and built the hall in 1880 for a fair to show itself off. Joseph Reed, who designed it, was also a builder of banks, and the dome’s copied from Florence. Since then it’s been a hospital for the great flu of 1919, a place for the 1956 Olympics, and one for exams, which thousands of students still sit under the angels. It was nearly pulled down in the 1940s. In 2021 it was used for vaccines. London’s Crystal Palace, which started such fairs, burned.',
    listed: 2004, from: '1880',
  },
  'lord-howe': {
    text: 'Lord Howe Island is a small green island in the Tasman Sea, with the world’s southernmost coral reef.',
    stories: [
      ['The tree lobster', 'A stick insect as big as a cigar lived on Lord Howe Island, and fishermen used it for bait. In 1918 a ship, the Makambo, ran aground, and its rats got ashore and ate every one. In February 2001 two scientists climbed a spike of rock 14 miles out in the sea, Ball’s Pyramid, at night with torches. Under one bush were 24 of them. A pair was sent to Melbourne Zoo and called Adam and Eve. There are thousands now. In 2019 the island got rid of its rats.'],
    ],
    fits: 'The island is what’s left of a volcano seven million years old, and nobody had ever lived there, not even Polynesians, until a British ship saw it in 1788. Ships called in for turtles and onions. The palms that stood in every hotel in Queen Victoria’s day came from here, and the seeds are still sold. About 350 people live there, and go about by bicycle. Francis Chichester’s seaplane was wrecked in the lagoon by a storm in 1931, and he built it again there. The woodhen was down to about 20, and was bred back. New Zealand is to the south-east.',
    listed: 1982, from: 'Remains of a volcano',
    know: ['Only 400 visitors at a time are allowed.'],
  },
  'te-wahipounamu': {
    text: 'Te Wāhipounamu is the south-west corner of New Zealand: fjords, glaciers, rainforest and the country’s highest mountain.',
    stories: [
      ['The bride of stone', 'Poutini, a water monster, saw Waitaiki bathing in the North Island, in the Ngāi Tahu story, and carried her off. Her husband, Tama-āhua, followed the ashes of their fires down the west coast. When Poutini saw that he couldn’t get away he turned her into the same stuff as himself, greenstone, and laid her in the river Arahura. That’s where it comes from. It was the hardest thing that Māori had, for axes, and for tiki to wear.'],
    ],
    fits: 'Four national parks make it up, with a tenth of New Zealand in them. It’s the best bit left of Gondwana, the old southern land, with beeches, and birds that forgot how to fly. The kākāpō, a fat green parrot that booms, was found in the last valleys of Fiordland in the 1970s, and there are about 240. James Cook brewed spruce beer at Dusky Sound in 1773. Seven metres of rain fall at Milford in a year. In 1998 the government gave Aoraki to Ngāi Tahu, who gave it to the nation. Olympic park is like it.',
    listed: 1990,
    know: ['Its name is Māori for the place of greenstone, a kind of jade.'],
  },
  tongariro: {
    text: 'Tongariro is a park round three volcanoes in the middle of the North Island, sacred to the Māori and given to the nation by their chief.',
    stories: [
      ['A gift from the chief', 'In 1887 the land round the lake was being bought up piece by piece. Te Heuheu Tūkino, chief of Ngāti Tūwharetoa, was afraid that the tops of the mountains, where his grandfather was buried, would be sold off to farmers. His son-in-law told him to give them to the queen, so that they’d be nobody’s and everybody’s. So he did, on 23 September. It’s the fourth national park in the world or so. In 1993 it was the first anywhere to be listed for what it means to people as well.'],
    ],
    fits: 'In the Māori story the mountains were all men, and fought over Pīhanga, the only woman. Tongariro won. Taranaki went off to the west in a sulk, and cut the bed of the Whanganui river on the way. On Christmas Eve 1953 a lake on Ruapehu burst, and took away the railway bridge at Tangiwai just before the night train, and 151 people died. It’s still alive, and so is Tongariro. The day’s walk over the pass is one of the best there is. The film makers were asked not to show the holy tops.',
    listed: 1990, from: 'Park since 1887',
    know: ['Mount Ngauruhoe was Mount Doom in the Lord of the Rings films.'],
  },
  'nan-madol': {
    text: 'Nan Madol is a ruined city on about 100 man-made islands off Pohnpei, in Micronesia, built of stone logs.',
    stories: [
      ['The brothers who flew the stones', 'Olisihpa and Olosohpa, twin wizards, came to Pohnpei in a big canoe, to find a place for an altar to the god of farming. They made the stones fly through the air with the help of a dragon, or they said the right words. One married and began a line of kings, the Saudeleur. There were 16 of them, each crueller than the last, and the people had to bring them even the lice off their heads. Then a hero called Isokelekel came with 333 men and threw them out.'],
    ],
    fits: 'The stones are natural columns of lava, like those of the Giant’s Causeway, stacked like logs, perhaps 750,000 tons of them in all. They were put there from about 1180 on, by perhaps 25,000 people without any metal, in a lagoon. The king could keep his lords close to him there, and have turtles brought to a sacred eel. It was empty by the 1820s. Local people don’t like to be there after dark: a German governor who opened a tomb in 1907 died the next day. H. P. Lovecraft got a monster’s city from it.',
    listed: 2016, from: 'About 1200 to 1500',
    know: ['It’s called the Venice of the Pacific.', 'Nobody knows how the stones, some of them many tonnes, were moved.'],
  },
  'rock-islands': {
    text: 'Palau’s Rock Islands are hundreds of mushroom-shaped limestone islands, covered in forest.',
    stories: [
      ['The jellyfish that forgot to sting', 'About 12,000 years ago the sea rose and filled a hollow in one of the islands, and some jellyfish were shut in it. With nothing to fight, they almost lost their sting. They farm tiny plants inside themselves, and so every morning they swim over the lake after the Sun, millions together, and at noon turn back. In 2016 a drought killed nearly all of them, and the lake was shut. They came back in a couple of years by themselves.'],
    ],
    fits: 'The islands are old reefs that were pushed up, and the sea has eaten away the bottom, so they look like green mushrooms. People lived on them 3,000 years ago, and cut great round discs of stone there, which others took to the island of Yap, 300 miles away, for money. In 1944 11,000 or more Japanese died on Peleliu, next to them, and 1,800 Americans. Palau was the first country to make its seas a home for sharks, in 2009. Visitors have to sign a promise to its children in their passport.',
    listed: 2012,
    know: ['Swimmers can float among millions of golden jellyfish in one of its lakes.'],
  },
  bikini: {
    text: 'Bikini Atoll is an atoll in the Marshall Islands where the United States tested 23 nuclear bombs. Its people were moved away and can’t safely live there.',
    stories: [
      ['“For the good of mankind”', 'On a Sunday in February 1946 an American officer, Ben Wyatt, sat down with the 167 people of Bikini after church and asked if they’d leave their islands for a while, for the good of mankind and to end all wars. King Juda said that everything was in the hands of God. They were taken to an atoll with hardly any food, and nearly starved. Some went back in the 1970s, and had to be taken off again, as the coconuts were poisoned. They’re still waiting.'],
    ],
    fits: 'Of the 23 bombs, Castle Bravo, on 1 March 1954, was 1,000 times as strong as Hiroshima’s, and more than twice what they’d reckoned. Ash like snow fell on other islands, where children played in it, and on a Japanese fishing boat called the Lucky Dragon. That’s where the idea for Godzilla came from. SpongeBob lives in Bikini Bottom. The fish and the coral have come back. Ships from the war lie on the bottom, for divers. The swimsuit’s maker, Louis Réard, said that it would be explosive too.',
    listed: 2010, from: 'Nuclear tests from 1946 to 1958',
  },
  levuka: {
    text: 'Levuka was the first capital of Fiji, a small port with wooden shops under steep green hills.',
    stories: [
      ['The king of the cannibals signs', 'Seru Cakobau called himself king of Fiji, though he ruled only a part. An American’s store had burned down at a Fourth of July party in 1849, and he was sent a huge bill for it. He’d given up eating people and turned Christian in 1854. In the end he asked Britain to take the islands, debts and all. On 10 October 1874 he signed at Levuka, and sent Queen Victoria his favourite war club. A stone marks the spot.'],
    ],
    fits: 'Whalers, traders in sea cucumbers and runaway sailors lived in Levuka from the 1820s, and by 1870 it had 50 hotels in one street. It was said that a ship could find its way in by the gin bottles that floated out. It had the first bank, school and newspaper in Fiji. In 1879 the first Indians came through to cut sugar, and their descendants are over a third of the country. The capital moved in 1882, to Suva. Then nothing much happened, which is why it’s still there. A tuna factory keeps it going.',
    listed: 2013, from: 'Mostly 19th century',
  },
  'roi-mata': {
    text: 'Chief Roi Mata’s Domain is three places in Vanuatu linked to a great chief who brought peace: his home, the cave where he died and his grave.',
    stories: [
      ['The grave that proved the story', 'Roi Mata ended the wars on Efate by having everyone who shared the same totem, yam or octopus say, be family, whatever their village. His brother shot him with a poisoned arrow, and he died in a cave. In 1967 José Garanger, a French archaeologist, dug on the small island where people said that he was. He found a man, with pairs of men and women by him, holding on to each other. The men had been put to sleep with kava, and the women perhaps not.'],
    ],
    fits: 'Vanuatu has 83 islands and over 100 languages, more for each person than anywhere else. Roi Mata died in about 1600, and for 400 years nobody lived at his home, Mangaas, or used his name, out of respect. People still go by his rules about family. It’s on the list for what’s remembered rather than for what there is to see, and the chiefs run it themselves. An eruption at Kuwae in the 1450s had broken one island into bits near by. Uluru is another place where the story’s the thing.',
    listed: 2008, from: 'About 1600',
    know: ['More than 50 people were buried with him, as stories had said for centuries before anyone dug.', 'It was Vanuatu’s first World Heritage site.'],
  },
};
