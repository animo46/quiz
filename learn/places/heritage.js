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
    text: 'Rome is the capital of Italy. It was the centre of the Roman Empire, and later of the Catholic Church, and it has famous buildings from more than 2,000 years of history.',
    stories: [
      ['The opening of the Colosseum', 'The Colosseum is a huge stone arena in the middle of Rome. The emperor Titus opened it in AD 80 with 100 days of games. According to a Roman historian, 9,000 animals were killed, and gladiators, trained fighters who were mostly slaves, fought one another. Entry was free, because emperors paid for the games to make themselves popular. Senators sat at the front, and women and slaves sat at the very top. After the empire ended people took much of the stone away to build churches and palaces. This is why part of the outer wall is missing.'],
    ],
    fits: 'Rome began as a small settlement on a hill. By AD 117 it ruled an empire that stretched from the north of England to Iraq. The empire in the west collapsed in 476, but the popes, the leaders of the Catholic Church, stayed in the city. In the 1500s and 1600s they paid artists such as Michelangelo and Bernini to rebuild it. Rome became the capital of a united Italy in 1871. The Pantheon, a temple built about 1,900 years ago, still has its original concrete dome. Vatican City, the small country where the pope lives, is surrounded by Rome.',
    listed: 1980, from: 'Founded, by tradition, in 753 BC',
    know: ['The Colosseum could hold at least 50,000 people.', 'Visitors throw more than a million euros in coins into the Trevi Fountain every year, and the money goes to charity.'],
  },
  vatican: {
    text: 'Vatican City is the smallest country in the world, and the home of the pope, the leader of the Catholic Church. It is surrounded by the city of Rome. The whole country is a World Heritage Site, including St Peter’s Basilica and the Vatican Museums.',
    stories: [
      ['Michelangelo paints the Sistine Chapel', 'The Sistine Chapel is the pope’s private chapel. In 1508 Pope Julius II told Michelangelo to paint its ceiling. Michelangelo thought of himself as a sculptor and did not want to do it. He worked for four years, standing on a high platform with his head bent back and paint dripping on to his face, and wrote a poem that complained about the pain. The ceiling has more than 300 figures, and shows stories from the start of the Bible. About 25 years later he painted the Last Judgement on the wall behind the altar. When an official objected to its naked figures, he painted that man in hell with the ears of a donkey.'],
    ],
    fits: 'Until 1870 popes ruled a large part of Italy as kings. Italy then took their land, including Rome. In 1929 the pope and Mussolini, the ruler of Italy, signed an agreement that made the Vatican an independent country. St Peter’s Basilica stands on the place where Saint Peter, one of the followers of Jesus, is believed to be buried. The Swiss Guard, soldiers from Switzerland in striped uniforms, have protected the popes since 1506. New popes are elected in the Sistine Chapel. White smoke from its chimney tells the crowds that one has been chosen.',
    listed: 1984, from: 'Mostly 15th to 17th century',
  },
  paris: {
    text: 'The banks of the river Seine in the middle of Paris, the capital of France, are lined with famous buildings. They include the cathedral of Notre-Dame, the Louvre museum and the Eiffel Tower.',
    stories: [
      ['The fire at Notre-Dame', 'Notre-Dame is the cathedral of Paris, begun in 1163. On the evening of 15 April 2019 a fire started under its roof. Crowds stood on the bridges and sang hymns as the tall spire collapsed. Firefighters saved the two towers, the walls and many treasures, including a crown of thorns that Catholics believe Jesus wore. Nearly all the old oak beams of the roof were lost. The government promised to rebuild it within five years. Hundreds of craftsmen worked on it, and many of the new beams were cut with axes, as they had been in the Middle Ages. The cathedral opened again on 7 December 2024.'],
    ],
    fits: 'Paris began on an island in the river, the Île de la Cité, where Notre-Dame stands. The Louvre was a royal palace until the French Revolution, and it was opened as a museum in 1793. King Louis XVI and Queen Marie Antoinette were executed that year in the square that is now called the Place de la Concorde. In the 1850s and 1860s Baron Haussmann pulled down many of the narrow old streets and built the wide avenues that people know today. The palace of Versailles, where the kings lived before the Revolution, is about 12 miles away.',
    listed: 1991, from: '12th to 20th century',
    know: ['The Eiffel Tower was built for an international exhibition in 1889, and was meant to stand for only 20 years.'],
  },
  versailles: {
    text: 'The Palace of Versailles is an enormous palace about 12 miles west of Paris. King Louis XIV of France had it built in the 1600s, on the site of his father’s hunting lodge.',
    stories: [
      ['The women who marched on the palace', 'In October 1789, a few months after the start of the French Revolution, bread was scarce and very expensive in Paris. On 5 October thousands of women from the markets, some of them with knives and cannon, walked to Versailles in the rain to complain to King Louis XVI. Early the next morning part of the crowd broke into the palace and killed two guards. Queen Marie Antoinette escaped from her bedroom through a hidden door. The crowd forced the royal family to go back to Paris with them, and they never lived at Versailles again. Both the king and the queen were executed in 1793.'],
    ],
    fits: 'Louis XIV moved his court here in 1682. He made the most powerful nobles live close to him, so that he could control them. Thousands of people lived in and around the palace. Other European rulers copied it, for example at Schönbrunn in Vienna. In 1871, after Germany had defeated France, the new German Empire was announced in the palace’s Hall of Mirrors. In 1919 the Treaty of Versailles, which punished Germany after the First World War, was signed in the same room. In the gardens is a small model village that was built for Marie Antoinette.',
    listed: 1979, from: '17th century',
  },
  'mont-saint-michel': {
    text: 'Mont-Saint-Michel is an abbey on top of a small, rocky island off the coast of Normandy, in France. A village lies below it. The sea around it has some of the highest tides in Europe.',
    stories: [
      ['The bishop and the angel', 'According to legend the Archangel Michael appeared in a dream to Aubert, the bishop of the nearby town of Avranches, in 708. He told him to build a church on the rock. Aubert did nothing. The angel came a second time, and he still did nothing. The third time the angel pressed a finger against his head and burned a hole in it, and Aubert built the church. A skull with a hole in it, which is said to be his, is kept in a church in Avranches. In the 1000s monks began to build the great abbey that stands there now.'],
    ],
    fits: 'For centuries pilgrims walked to the island across the sand when the sea was out, and some drowned when the tide came in quickly. In the Hundred Years’ War, in the 1400s, the English attacked it for years but never captured it. After the French Revolution it was used as a prison until 1863. In 2014 a bridge replaced the old raised road, so that the water can flow all round the island again. About three million people visit every year, but only a few dozen live there.',
    listed: 1979, from: 'Abbey begun in the 11th century',
    remember: 'St Michael’s Mount, in Cornwall, is a similar but smaller island. It once belonged to the same monks.',
  },
  acropolis: {
    text: 'The Acropolis is a rocky hill in the middle of Athens, the capital of Greece. On top is the Parthenon, a temple built almost 2,500 years ago for the goddess Athena.',
    stories: [
      ['The argument about the Elgin Marbles', 'In the early 1800s Greece was part of the Ottoman, or Turkish, Empire. Between 1801 and 1812 workers for Lord Elgin, the British ambassador to the empire, removed about half of the carvings that were left on the Parthenon and sent them to Britain. He said that the Turks had given him permission. In 1816 the British government bought them for the British Museum, where they still are. The poet Lord Byron called Elgin a thief. Greece has asked for the sculptures to be returned for many years. A museum in Athens has space ready for them, with white copies in place of the missing pieces.'],
    ],
    fits: 'The Parthenon was built between 447 and 432 BC, when Athens was the richest and strongest city in Greece. Its leader, Pericles, paid for it partly with money that other cities had given for their shared defence. The columns lean slightly inwards and are a little wider in the middle, so that they look straight. The building was later used as a church and then as a mosque. Some of the first plays in the world were performed in the theatre below the hill. Many banks, museums and parliaments have copied the style.',
    listed: 1987, from: 'Mostly 5th century BC',
    know: ['Most of the Parthenon was still standing until 1687. Then a shell fired by the Venetians hit gunpowder that the Turks had stored inside it.'],
  },
  istanbul: {
    text: 'Istanbul is the largest city in Türkiye. Its historic areas were the centre of two great empires, the Eastern Roman, or Byzantine, Empire and the Ottoman Empire.',
    stories: [
      ['How Hagia Sophia was built', 'Istanbul was once called Constantinople. In January 532 supporters of the city’s chariot racing teams rioted against the emperor, Justinian, and much of the centre was burned, including the main church. He was ready to escape by ship. His wife, Theodora, a former actress, said that she would rather die as an empress than run away, and he stayed. His soldiers killed about 30,000 people. He then ordered a new church, Hagia Sophia, with an enormous dome. It was finished in less than six years. According to legend he said, when he first went in: “Solomon, I have outdone you.” He meant the king who built the temple in Jerusalem.'],
    ],
    fits: 'The city stands where Europe meets Asia, beside the only way for ships between the Black Sea and the Mediterranean. The emperor Constantine made it his capital in 330 and gave it its name. In 1453 the Ottoman sultan Mehmed II, aged 21, captured it with the help of huge cannon. Later sultans lived in Topkapı Palace. The architect Sinan built many of the mosques with large domes and thin towers. In 1923 Türkiye became a republic, and Ankara was made the capital.',
    listed: 1985, from: 'From the 4th century',
    know: ['Hagia Sophia has been a cathedral, a mosque, a museum and, since 2020, a mosque again.', 'The first name of the city was Byzantium.'],
  },
  alhambra: {
    text: 'The Alhambra is a palace and fortress on a hill above Granada, in southern Spain. It was built by the last Muslim rulers in the country, and is famous for its carved walls, tiles and fountains.',
    stories: [
      ['The American writer who made it famous', 'By the early 1800s the Alhambra was neglected, and poor families were living in the ruins. In 1829 the American writer Washington Irving, the author of Rip Van Winkle, was allowed to stay in some of the old royal rooms for a few months. The people who lived there told him stories about ghosts, magic and hidden treasure. He put them into a book, Tales of the Alhambra, which was read all over Europe and America. Visitors began to come, and the Spanish government started to repair the buildings. A sign marks the rooms where he stayed.'],
    ],
    fits: 'Muslims from North Africa conquered most of Spain in 711. Christian kingdoms slowly took it back, and by 1250 only the kingdom of Granada was left. Its rulers, the Nasrids, built most of the Alhambra in the 1200s and 1300s. The words “There is no victor but God” are written on the walls thousands of times. Water runs through many of the courtyards. The Christian rulers Ferdinand and Isabella took the city in January 1492. Their grandson Charles V later added a large palace in a completely different style. The Great Mosque of Córdoba is the other famous Muslim building in the south of Spain.',
    listed: 1984, from: 'Mostly 13th and 14th century',
    know: ['The name comes from the Arabic for “the red one”, because of the colour of the walls.'],
  },
  gaudi: {
    text: 'Antoni Gaudí was an architect from Catalonia, in the north-east of Spain, who died in 1926. Seven of his buildings in and near Barcelona are listed together. They are known for curved shapes, bright colours and broken tiles.',
    stories: [
      ['Gaudí and the Sagrada Família', 'The Sagrada Família is an enormous church in Barcelona. Gaudí took over the project in 1883 and worked on it for the rest of his life. When people asked when it would be finished he is said to have answered: “My client is not in a hurry.” He meant God. On 7 June 1926 he was hit by a tram. His clothes were so old that people thought he was a beggar, and he was taken to a hospital for the poor, where he died three days later. He is buried in the church. Its tallest tower was completed in February 2026, almost 100 years after his death, and made it the tallest church in the world. Some decoration still has to be added.'],
    ],
    fits: 'Barcelona was becoming rich from its factories when Gaudí was working, and many Catalans wanted a style of building that was their own. It is called Modernisme, and is related to Art Nouveau in other countries. A rich businessman, Eusebi Güell, paid for several of his buildings and gave him a lot of freedom. Gaudí took ideas from nature, and used shapes like bones, shells and trees. To design strong arches he hung up chains with small weights and studied their curves.',
    listed: 1984, from: '1883 to 1926',
    know: ['The list includes Park Güell, Casa Batlló, Casa Milà and the oldest parts of the Sagrada Família.'],
  },
  stonehenge: {
    text: 'Stonehenge is a circle of huge standing stones on Salisbury Plain, in the south of England. It was built between about 3000 and 1600 BC. The stones line up with sunrise at midsummer and sunset at midwinter.',
    stories: [
      ['Where the stones came from', 'In about 1136 the writer Geoffrey of Monmouth claimed that the wizard Merlin had brought the stones from Ireland by magic. The truth is almost as surprising. The largest stones, which weigh about 25 tons, came from about 15 miles away. The smaller ones, called bluestones, came from the Preseli Hills in Wales, about 150 miles away. In 2024 scientists said that the flat stone in the middle, the Altar Stone, had probably come from the far north-east of Scotland, more than 400 miles away, though others have questioned this. The builders had no wheels or metal tools when they began, and nobody knows exactly how they moved the stones.'],
    ],
    fits: 'There are more than 1,000 stone circles in Britain and Ireland, but only Stonehenge has large stones laid across the top of the others. Nobody knows for certain what it was for. Many people were buried there, and people probably gathered for ceremonies in midwinter. Avebury, about 17 miles to the north, is a much larger circle and is part of the same World Heritage Site. The Druids, the priests of the ancient Britons, lived about 2,000 years later and did not build it, but modern Druids celebrate midsummer there.',
    listed: 1986, from: 'About 3000 to 1600 BC',
    know: ['In 1915 a local man, Cecil Chubb, bought it at an auction for £6,600. Three years later he gave it to the nation.'],
  },
  'tower-of-london': {
    text: 'The Tower of London is a castle beside the river Thames, begun by William the Conqueror after he became king of England in 1066. It has been a palace and a prison, and the Crown Jewels are kept there.',
    stories: [
      ['The princes who disappeared', 'In April 1483 King Edward IV of England died, and his son became King Edward V at the age of 12. The boy was taken to the Tower, which was also a royal palace, to wait for his coronation. His brother Richard, aged nine, joined him. Their uncle announced that they had no right to the throne, and made himself King Richard III. The boys were seen playing in the gardens that summer, and then never again. Many people believe that Richard had them killed, but it has never been proved. In 1674 workmen found the bones of two children under a staircase in the Tower.'],
    ],
    fits: 'William built the castle to control the people of London. The oldest part, the White Tower, was begun in the 1070s. Kings kept lions and other wild animals here for about 600 years, and coins were made here too. Many famous prisoners were held in the Tower, including Guy Fawkes, who tried to blow up Parliament in 1605. The last person executed there was a German spy, Josef Jakobs, who was shot in 1941. The guards, known as Beefeaters, still lock the gates with a ceremony every night just before ten o’clock.',
    listed: 1988, from: 'Begun in 1066',
    know: ['Anne Boleyn, the second wife of Henry VIII, and Lady Jane Grey, who was queen for nine days, were both beheaded here.', 'According to legend the kingdom will fall if the ravens ever leave the Tower, so at least six are always kept there.'],
  },
  edinburgh: {
    text: 'Edinburgh is the capital of Scotland. Its centre has two very different parts: the Old Town, with narrow medieval lanes on a steep ridge, and the New Town, with wide, straight streets from the 1700s and 1800s.',
    stories: [
      ['Deacon Brodie’s double life', 'William Brodie was a respected cabinet maker and a member of the town council in the 1780s. He made and fitted locks for rich families in the Old Town. Secretly he was a gambler with large debts. He copied his customers’ keys, came back at night with a gang and robbed them. One of the gang told the authorities, and in 1788 Brodie was hanged in front of a large crowd. The writer Robert Louis Stevenson, who grew up in Edinburgh, had a piece of Brodie’s furniture in his bedroom as a child. The story helped to inspire Strange Case of Dr Jekyll and Mr Hyde, about a good man with a secret evil side.'],
    ],
    fits: 'The Old Town runs down a ridge from Edinburgh Castle to the palace of Holyroodhouse. There was little space, so people built upwards, and some houses had more than ten floors. Rich and poor lived in the same buildings, and dirty water was thrown from the windows. In 1767 work began on the New Town, to give wealthier people somewhere better to live. Every August the city holds the world’s largest arts festival. The city of Bath, in England, is also famous for its buildings from the 1700s.',
    listed: 1995, from: 'Medieval, and from 1767',
    know: ['James Craig was only in his twenties when he won the competition to design the New Town.'],
  },
  'giants-causeway': {
    text: 'The Giant’s Causeway is a group of about 40,000 stone columns on the north coast of Northern Ireland. Most of them have six sides, and many look like stepping stones that lead into the sea.',
    stories: [
      ['The painter who made it known', 'For a long time few people outside the area had heard of the Causeway. Around 1740 Susanna Drury, an artist from Dublin, spent about three months there and painted it carefully from two sides. Her pictures won a prize, and prints of them were sold across Europe. Scientists began to argue about whether the columns had been made by fire or by water. In the 1770s a French geologist who had seen the prints correctly said that they came from a volcano. Tourists arrived in large numbers after an electric railway, one of the first in the world, was opened in 1883.'],
    ],
    fits: 'About 60 million years ago, when Europe and North America were moving apart, lava poured out here. As it cooled it shrank and cracked into columns, in the same way that mud cracks when it dries. The same lava made Fingal’s Cave, on the Scottish island of Staffa. In 1588 the Girona, a ship of the Spanish Armada, which had been sent to invade England, was wrecked near the Causeway. About 1,300 men drowned. Treasure from the ship is now in the Ulster Museum in Belfast.',
    listed: 1986, from: 'About 60 million years ago',
    know: ['In Irish legend the giant Finn McCool built the Causeway so that he could walk to Scotland to fight another giant.'],
  },
  florence: {
    text: 'Florence is a city in the middle of Italy. The Renaissance, a great new period in European art and learning, began there in the 1400s. It is known for its cathedral dome, the Uffizi art gallery and the Ponte Vecchio bridge.',
    stories: [
      ['The dome that nobody knew how to build', 'By the early 1400s the cathedral of Florence had been under construction for more than 100 years, but there was still a hole where the dome should be. It was so wide that nobody knew how to cover it. In 1418 a competition was held, and Filippo Brunelleschi, a goldsmith, said that he could do it but refused to explain how. His plan was to build two domes, one inside the other, and to lay the bricks in a zigzag pattern so that they held one another up. He also invented machines to lift the materials. It was finished in 1436 without the usual wooden supports from the ground.'],
    ],
    fits: 'Florence became rich from the wool trade and from banking. Its gold coin, the florin, was used all over Europe. The Medici, a family of bankers, controlled the city for much of the time from 1434, and paid artists such as Botticelli and Michelangelo. Leonardo da Vinci also trained there. Dante, whose poem The Divine Comedy helped to shape the Italian language, was forced to leave the city in 1302 for political reasons. In November 1966 the river Arno flooded the centre and damaged thousands of works of art.',
    listed: 1982, from: 'Mostly 14th to 16th century',
    know: ['The dome is still the largest brick dome in the world.'],
  },
  venice: {
    text: 'Venice is a city in north-east Italy, built on more than 100 small islands in a shallow lagoon. It has canals for streets, and in the Middle Ages it was one of the richest trading powers in Europe.',
    stories: [
      ['How the body of Saint Mark came to Venice', 'Saint Mark, who is believed to have written one of the four Gospels in the Bible, was buried in Alexandria, in Egypt. In 828 two merchants from Venice secretly took his body. According to the story they hid it under pork, because they knew that the Muslim guards would not want to touch it. The people of Venice made Mark their patron saint and built St Mark’s Basilica to hold his remains. His symbol, a lion with wings, became the symbol of the city, and can be seen all over it.'],
    ],
    fits: 'Venice was founded by people who moved into the marshes to escape invaders as the Roman Empire collapsed. It became an independent republic, ruled by an elected leader called the doge, and it lasted for about 1,000 years. It grew rich by selling pepper and silk from Asia. The traveller Marco Polo and the composer Vivaldi were born there. Napoleon ended the republic in 1797. About 175,000 people lived in the historic centre in the early 1950s, and now fewer than 50,000 do. On the busiest days visitors who do not stay the night have to pay to enter.',
    listed: 1987, from: 'From the 5th century',
    know: ['The buildings stand on millions of wooden posts driven into the mud.', 'Since 2020 movable barriers have been raised at the entrances to the lagoon to stop very high tides from flooding the city.'],
  },
  pompeii: {
    text: 'Pompeii was a Roman town near Naples, in Italy. In AD 79 the volcano Vesuvius erupted and buried it in ash. The ash preserved its streets, houses, shops and wall paintings.',
    stories: [
      ['The day that the town was destroyed', 'We know what the eruption looked like from Pliny the Younger, who was 17 and watched it from across the bay. He wrote that a cloud shaped like a pine tree rose from Vesuvius. For many hours small stones fell on Pompeii, and most people escaped. Early the next day waves of burning gas and ash rushed down the mountain and killed everyone who was left. Pliny’s uncle, who commanded the Roman fleet, had sailed across the bay to help people, and also died. More than 1,100 bodies have been found in the town.'],
      ['The plaster casts', 'The ash became hard around the bodies of the victims. The bodies slowly disappeared and left empty spaces in the ground. In 1863 Giuseppe Fiorelli, who was in charge of the digging, had the idea of pouring plaster into these spaces. When it had set and the ash was removed, he had exact copies of people in their last moments. Some are covering their faces with their hands. About 100 casts have been made.'],
    ],
    fits: 'About 11,000 people lived in Pompeii. It was an ordinary town, and this makes it very useful to historians. There are bakeries, food counters, a mosaic that says “Beware of the dog”, and messages scratched on the walls. Near by is Herculaneum, a smaller town that was buried more deeply, where even wooden furniture has survived. The digging began in 1748, and it had a big influence on European art and design. Vesuvius last erupted in 1944, and hundreds of thousands of people live in the area of greatest danger.',
    listed: 1997, from: 'Buried in AD 79',
    know: ['About a third of the town has not been dug up yet.'],
  },
  pisa: {
    text: 'Pisa is a city in Tuscany, in Italy. Its cathedral, baptistery and leaning bell tower stand together on a wide lawn. The tower leans because the ground under it is softer on one side.',
    stories: [
      ['Galileo and the falling balls', 'The scientist Galileo Galilei was born in Pisa in 1564 and later taught there. Since the time of the ancient Greeks people had believed that heavy things fall faster than light ones. According to one of his pupils, Galileo dropped two balls of different weights from the top of the Leaning Tower to show that they would reach the ground at the same time. Historians are not sure that he really did it. In 1971 the astronaut David Scott carried out a similar test on the Moon, where there is no air. He dropped a hammer and a feather, and they landed together.'],
    ],
    fits: 'In the 1000s Pisa was a rich sea power. It began the cathedral in 1063, and paid for it partly with treasure captured from the Muslim rulers of Sicily. The tower is the cathedral’s bell tower. Its construction started in 1173, and it began to lean when only three floors had been built. Wars stopped the work several times for many years. This probably saved it, because the ground had time to settle. Later the harbour filled with mud, and in 1406 Florence conquered the city.',
    listed: 1987, from: '11th to 14th century',
    know: ['The tower was closed from 1990 to 2001 for repairs, which straightened it by about 40 centimetres.'],
  },
  kremlin: {
    text: 'The Kremlin is the old walled fortress in the centre of Moscow, where the president of Russia has an office and an official residence. Beside it is Red Square, with the colourful domes of St Basil’s Cathedral.',
    stories: [
      ['The teenager who landed beside Red Square', 'In 1987 the Soviet Union and the West were enemies in the Cold War. On 28 May Mathias Rust, an 18-year-old from West Germany with very little experience as a pilot, flew a small hired plane from Helsinki, in Finland, to Moscow. He said that he wanted to bring peace. The Soviet air defences saw him but did not stop him. He circled over Red Square and landed on a bridge near by, and people came to talk to him and ask for his autograph. He was sentenced to four years in a labour camp, and was sent home after 14 months. The Soviet leader, Mikhail Gorbachev, used the incident to dismiss the defence minister and many officers.'],
    ],
    fits: 'The first wooden fort here was built in 1156. In the late 1400s Ivan III brought architects from Italy, who built the red brick walls and several cathedrals. In the 1550s Ivan the Terrible had St Basil’s Cathedral built to celebrate a victory. There is a story that he blinded the architect so that he could never make anything as beautiful again, but it is probably untrue. In 1712 Peter the Great moved the capital to St Petersburg. The Communists moved it back in 1918, and Soviet leaders watched military parades from the top of Lenin’s tomb.',
    listed: 1990, from: 'Mostly 15th and 16th century',
    know: ['The body of Lenin, who led the Russian Revolution of October 1917, has been on show in Red Square since 1924.', 'The square’s name has nothing to do with communism. The Russian word for red once also meant “beautiful”.'],
  },
  'st-petersburg': {
    text: 'St Petersburg is Russia’s second-largest city. Tsar Peter the Great founded it in 1703 on marshes beside the Baltic Sea, and it was the capital of Russia for about 200 years. It is full of canals and palaces.',
    stories: [
      ['The murder of Rasputin', 'Grigori Rasputin was a peasant and holy man from Siberia. The only son of Tsar Nicholas II had an illness that stopped his blood from clotting, and Rasputin seemed to be able to help him. The boy’s mother, the empress Alexandra, trusted him completely, and he began to influence the government. Many nobles hated him. In December 1916 Prince Felix Yusupov invited him to his palace in this city. Yusupov later claimed that they gave him poisoned cakes, which had no effect, and then shot him several times before they put his body in the river. Some of the details were probably invented. Less than three months later the tsar was forced to give up his throne.'],
    ],
    fits: 'Peter took the land from Sweden, and wanted a port that would link Russia to western Europe. Tens of thousands of workers are thought to have died during the construction. Italian architects designed many of the palaces. The Russian Revolution of 1917 began here. In the Second World War the German army surrounded the city for 872 days, and about a million people died, most of them from hunger. Fyodor Dostoevsky’s novel Crime and Punishment is set in its poorer streets. President Vladimir Putin was born here in 1952. Moscow, the older capital, is to the south-east.',
    listed: 1990, from: 'From 1703',
    know: ['The Winter Palace, once the home of the tsars, is now part of the Hermitage, one of the largest museums in the world.', 'The city was called Petrograd from 1914 to 1924, and Leningrad from 1924 to 1991.'],
  },
  prague: {
    text: 'Prague is the capital of Czechia. Its historic centre is one of the best preserved in Europe, with a large castle on a hill, the Charles Bridge and a clock from 1410 that shows the movements of the Sun and Moon.',
    stories: [
      ['The men thrown out of a window', 'In the early 1600s most of the people of Bohemia, now part of Czechia, were Protestants, but their king was a Catholic. They feared that he would take away their religious freedom. On 23 May 1618 a group of Protestant nobles went to Prague Castle and threw two of the king’s officials and a secretary out of a high window. All three survived the fall of about 20 metres. Catholics said that angels had saved them, and Protestants said that they had landed in a pile of dung. This event, called the Defenestration of Prague, started the Thirty Years’ War. It killed millions of people in central Europe.'],
    ],
    fits: 'Prague was the capital of the kingdom of Bohemia. In the 1300s, under Charles IV, it was the main city of the Holy Roman Empire, which covered Germany and much of central Europe. He founded a university there in 1348. The writer Franz Kafka was born in the city in 1883. In 1968 Soviet tanks arrived to end the Prague Spring, a time when the Communist government had tried to give people more freedom. In November 1989 huge peaceful crowds filled the streets, and the Communists gave up power. This is known as the Velvet Revolution.',
    listed: 1992, from: '11th to 18th century',
    know: ['The city was hardly damaged in the Second World War.'],
  },
  schonbrunn: {
    text: 'Schönbrunn Palace, in Vienna, was the summer home of the Habsburgs, the family that ruled Austria for more than 600 years. It has 1,441 rooms.',
    stories: [
      ['The six-year-old Mozart plays for the empress', 'In October 1762 Wolfgang Amadeus Mozart, who was six years old, was brought to Schönbrunn with his sister to play music for the empress Maria Theresa. His father wrote in a letter that afterwards the boy jumped on to her lap, put his arms round her neck and kissed her. According to another story he slipped on the polished floor, and the empress’s daughter Marie Antoinette, who was about the same age, helped him up. He is said to have promised to marry her. She became the queen of France instead, and was executed in 1793, two years after Mozart died.'],
    ],
    fits: 'The palace was built from the 1690s to compete with Versailles, the palace of the French kings. Maria Theresa, who had 16 children, gave it its present form in the 1740s. Napoleon stayed there after he had defeated Austria. The emperor Franz Joseph was born in the palace in 1830 and died there in 1916, after ruling for almost 68 years. In November 1918, at the end of the First World War, his successor, Karl, signed a paper there that gave up his part in government, and Austria became a republic. In 1961 the American president, John F. Kennedy, and the Soviet leader, Nikita Khrushchev, met here.',
    listed: 1996, from: '18th century',
    know: ['The zoo in its grounds, founded in 1752, is the oldest in the world.'],
  },
  cologne: {
    text: 'Cologne Cathedral is a huge church with twin spires beside the river Rhine, in Germany. It was begun in 1248 and finished in 1880, more than 600 years later.',
    stories: [
      ['The cathedral that was left unfinished', 'Work on the cathedral began in 1248, but by about 1560 the money and the interest had run out. For almost 300 years it stood without its towers, and a wooden crane from the Middle Ages was left on top of one of them. In 1814 one half of the original drawing for the front of the church was found in an attic in Darmstadt. The other half was found soon afterwards in Paris. The builders could now finish the cathedral as it had been planned. The last stone was put in place in 1880. At 157 metres it was the tallest building in the world for four years.'],
    ],
    fits: 'The cathedral was built to hold a golden shrine with bones that are said to be those of the Three Kings, or Wise Men, who visited the baby Jesus. They were taken from Milan in 1164, and pilgrims came from all over Europe to see them. In the 1800s finishing the building became a symbol of German unity. In the Second World War bombs hit it at least 14 times, but it stayed standing while most of the city around it was destroyed. The style, called Gothic, began near Paris in the 1100s.',
    listed: 1996, from: '1248 to 1880',
  },
  dubrovnik: {
    text: 'Dubrovnik is a city with thick stone walls on the coast of Croatia, beside the Adriatic Sea. For centuries it was a small, rich, independent republic called Ragusa.',
    stories: [
      ['The city that invented quarantine', 'In 1377 a terrible disease, the plague, was spreading through Europe. The council of Dubrovnik decided that travellers and ships from infected places could not enter the city until they had spent 30 days on islands or in a town near by. It was one of the first laws of its kind in the world. Later the time was made longer, to 40 days. The word “quarantine” comes from quaranta, the Italian for “forty”. In the 1600s buildings called the Lazarettos were put up beside the city gate for the people who had to wait, and they can still be seen.'],
    ],
    fits: 'The republic lived by trade, and its ships sailed all over the Mediterranean. It stayed free by paying its stronger neighbours, including the Ottoman Turks. Its ruler, the rector, was changed every month, so that nobody could become too powerful. In 1667 an earthquake killed thousands of people, and most of the city was rebuilt. Napoleon ended the republic in 1808. In 1991, when Croatia was fighting to leave Yugoslavia, the Yugoslav army shelled the old town for months, and the damage was later repaired. Split, further up the coast, has the palace of a Roman emperor.',
    listed: 1979, from: 'Mostly 13th to 17th century',
    know: ['It was used as the city of King’s Landing in the television series Game of Thrones.'],
  },
  auschwitz: {
    text: 'Auschwitz-Birkenau, in the south of Poland, was the largest of the camps where the Nazis, the rulers of Germany, murdered people during the Second World War. About 1.1 million people were killed there, and about a million of them were Jews.',
    stories: [
      ['Witold Pilecki, the man who chose to go in', 'Witold Pilecki was an officer in the Polish resistance, which fought secretly against the German occupation. In September 1940 he allowed the Germans to arrest him in Warsaw, so that he would be sent to Auschwitz and could find out what was happening there. As a prisoner he organised a secret group that helped others and sent reports to the outside world. They were among the first to describe the murders in detail. He escaped in April 1943 after two and a half years. After the war he opposed the Communist government of Poland, which put him on trial and executed him in 1948.'],
    ],
    fits: 'The camp was opened in 1940 for Polish prisoners. From 1942 trains brought Jews from all over Europe to Birkenau, a much larger camp beside it. Most of them were killed with poison gas within hours of arriving. Others were made to work until they died. Poles, Roma and Soviet prisoners of war were also murdered there. The Nazis killed about six million Jews in total, and this is called the Holocaust. Primo Levi and Elie Wiesel, who survived, wrote famous books about it. The commander, Rudolf Höss, was hanged there in 1947. The camp is now a museum and memorial.',
    listed: 1979, from: '1940 to 1945',
    know: ['Soviet soldiers reached the camp on 27 January 1945. That date is now International Holocaust Remembrance Day.'],
  },
  amsterdam: {
    text: 'The canal ring of Amsterdam, the capital of the Netherlands, is a set of canals that curve around the old centre. It was dug in the 1600s, and tall, narrow houses built by rich merchants stand beside the water.',
    stories: [
      ['Tulip mania', 'Tulips came to the Netherlands from Turkey in the late 1500s. In the 1630s rare ones with striped petals became extremely fashionable, and people began to buy and sell the bulbs to make money. In the winter of 1636 to 1637 prices rose very fast, and many bulbs were sold again and again while they were still in the ground. A single one could cost more than a skilled worker earned in ten years. In February 1637 buyers suddenly stopped coming and the prices collapsed. It is often called the first financial bubble in history, although fewer people were ruined than later stories claimed.'],
    ],
    fits: 'Work on the canals began in 1613, when Amsterdam was one of the richest ports in the world. The Dutch East India Company, the first to sell shares to the public, was run from there. Much of the money came from spices, sugar and slavery. The city allowed more religious freedom than most, so Jews from Portugal and Protestants from France settled there. The painter Rembrandt lived in the city. People paid tax on the width of their houses, so they built them narrow. Hooks at the top were used to lift furniture through the windows.',
    listed: 2010, from: '17th century',
    know: ['The house where Anne Frank and her family hid from the Nazis is on one of the canals, the Prinsengracht.'],
  },
  'great-wall': {
    text: 'The Great Wall of China is not one wall but many, built over about 2,000 years to protect northern China. The parts that most people visit date from the Ming dynasty, between the 1300s and the 1600s.',
    stories: [
      ['The woman whose tears broke the wall', 'A famous Chinese legend is about a woman called Meng Jiangnü. Soon after their wedding her husband was taken away to work on the wall. When winter came she walked a long way to bring him warm clothes, but he had already died, and his body had been buried under the wall. She cried so much that a long section of it fell down and showed his bones. The emperor saw her and wanted to marry her. She agreed only if he gave her husband a proper funeral. When it was over she threw herself into the sea.'],
    ],
    fits: 'After 221 BC the first emperor of China, Qin Shi Huang, joined up several older walls. Their purpose was to keep out nomads from the north, who attacked on horseback. Soldiers in the towers sent warnings with smoke and fire. The walls did not always work. The Mongols, led by Genghis Khan and his family, conquered China in the 1200s. In 1644 a Chinese general opened a gate to the Manchus, who then ruled the country until 1912. Ming builders mixed sticky rice into their mortar to make it stronger.',
    listed: 1987, from: 'From the 7th century BC, mostly 14th to 17th century',
    know: ['All the parts together are more than 13,000 miles long.', 'It is not true that you can see it from the Moon.'],
  },
  'forbidden-city': {
    text: 'The Forbidden City is a very large palace in the centre of Beijing. It was the home of 24 emperors of China over almost 500 years, and is now a museum.',
    stories: [
      ['The last emperor', 'Puyi became emperor of China in December 1908, when he was two years old. He cried all through the ceremony. In 1912, after a revolution, China became a republic, and he lost his throne at the age of six. He was allowed to go on living in part of the palace, with hundreds of servants and later a Scottish teacher, until soldiers made him leave in 1924. In the 1930s the Japanese, who had invaded northern China, made him ruler there, but he had no real power. After the war he spent about ten years in prison. He then worked in a garden in Beijing, and visited his old home as an ordinary tourist.'],
    ],
    fits: 'Emperor Yongle of the Ming dynasty built the palace between 1406 and 1420, when he moved the capital to Beijing. As many as a million people worked on it. The heaviest stones were pulled along roads of ice in winter. Ordinary people were not allowed in, and this is how it got its name. In 1949, at the end of the civil war, the losing side took many of its treasures to Taiwan. A portrait of Mao Zedong, the first Communist leader, hangs over the gate to Tiananmen Square. In 1989 soldiers killed hundreds or more people around the square, after weeks of protests for democracy.',
    listed: 1987, from: '1406 to 1420',
    know: ['There are almost 1,000 buildings in the palace.'],
  },
  'terracotta-army': {
    text: 'The Terracotta Army is a collection of thousands of life-size clay soldiers near Xi’an, in China. They were buried to protect Qin Shi Huang, the first emperor of China, after his death.',
    stories: [
      ['The emperor who was afraid of death', 'Qin Shi Huang conquered all the rival Chinese kingdoms and made himself the first emperor in 221 BC. He was terrified of dying. He sent expeditions to look for a herb that would make him live for ever, and it is said that he took pills that contained mercury, which is poisonous. He died in 210 BC, aged 49, on a journey. His officials kept it secret until they were back in the capital, and had a cart of fish driven near his carriage to hide the smell. An ancient historian wrote that his tomb has rivers made of mercury. Nobody has opened the main tomb yet, but there is a lot of mercury in the soil above it.'],
    ],
    fits: 'About 700,000 men are said to have worked on the tomb. There may be about 8,000 soldiers, along with horses, chariots, musicians and acrobats. Earlier kings had real servants killed and buried with them. The emperor also joined up the first Great Wall, and made everyone use the same writing, coins and measurements. His dynasty collapsed only four years after his death. Xi’an, then the capital, later became the starting point of the Silk Road, the trade route to the west.',
    listed: 1987, from: 'About 210 BC',
    know: ['Farmers who were digging a well found the army in 1974.', 'The faces are all slightly different, and the soldiers were once painted in bright colours.'],
  },
  potala: {
    text: 'The Potala Palace stands on a hill above Lhasa, the capital of Tibet. It was the winter home of the Dalai Lamas, the religious leaders who ruled Tibet for about 300 years. It is 13 floors high.',
    stories: [
      ['The death that was kept secret', 'The fifth Dalai Lama began to build the palace in 1645, on the site of a much older fort. He died in 1682, before it was finished. His chief minister was afraid that the work would stop and that Tibet’s enemies would attack, so he hid the death for about 15 years. He said that the Dalai Lama was meditating and must not be disturbed, and sometimes a monk who looked like him was shown to visitors. The news was announced only in the 1690s, when the palace had been completed. The next Dalai Lama preferred wine, archery and love poems to religion, and his poems are still popular.'],
    ],
    fits: 'Tibetan Buddhists believe that when a Dalai Lama dies he is born again as a child, who must be found. The palace has about 1,000 rooms, and tombs of earlier Dalai Lamas covered in gold. China took control of Tibet in 1950 and 1951. In March 1959, during an uprising against the Chinese, the 14th Dalai Lama escaped to India, disguised as a soldier, and he has lived there since. The palace is now a museum, and pilgrims still walk around it. The Jokhang, a temple in the old town, is even holier.',
    listed: 1994, from: 'From 1645',
  },
  'taj-mahal': {
    text: 'The Taj Mahal is a white marble tomb at Agra, in the north of India. The emperor Shah Jahan built it in the 1600s for his wife Mumtaz Mahal.',
    stories: [
      ['Shah Jahan and Mumtaz Mahal', 'Shah Jahan was one of the Mughal emperors, Muslim rulers who controlled most of India. Mumtaz Mahal was his favourite wife, and travelled everywhere with him. In June 1631 she died while giving birth to their 14th child. It is said that his hair quickly turned white from grief. About 20,000 people worked on her tomb, which took more than 20 years to complete. The marble was decorated with flowers made from precious stones. In 1658 one of his sons, Aurangzeb, took power and locked him up in the nearby fort for the rest of his life. He was then buried beside his wife.'],
    ],
    fits: 'The Mughals came from Central Asia, and conquered northern India from 1526. The Taj Mahal stands in a garden divided by four water channels, which represents the garden of Paradise described in the Quran. In the 1800s many of the precious stones were stolen, and around 1900 the British governor Lord Curzon had the building and gardens repaired. Polluted air turns the marble yellow, and it is cleaned with a special mud. There is a popular story that Shah Jahan planned a black copy for himself across the river, but there is no good evidence for it.',
    listed: 1983, from: '1631 to 1653',
    know: ['The design is exactly the same on both sides. The only thing that does not match is Shah Jahan’s own tomb, which was added later.'],
  },
  angkor: {
    text: 'Angkor, in Cambodia, was the capital of the Khmer Empire from the 800s to the 1400s. Its ruins are spread over a very large area of forest. Angkor Wat, its most famous temple, is the largest religious building in the world.',
    stories: [
      ['The Chinese visitor who described the city', 'In 1296 a Chinese official called Zhou Daguan arrived in Angkor and stayed for almost a year. The Khmer wrote on palm leaves, which have rotted away, so his book is the only description of everyday life there by someone who saw it. He wrote that the king rode out on an elephant with a golden sword in his hand, followed by soldiers, musicians and hundreds of women. Women did most of the buying and selling in the markets. He was surprised at how often people washed. In the 1860s the French traveller Henri Mouhot made the ruins famous in Europe, although monks had never stopped living at Angkor Wat.'],
    ],
    fits: 'The Khmer Empire ruled much of south-east Asia. King Suryavarman II built Angkor Wat in the 1100s for the Hindu god Vishnu. Its five towers represent the mountain where the gods live. Later King Jayavarman VII, a Buddhist, built the Bayon, a temple with about 200 huge smiling faces. In 1431 an army from Ayutthaya, now in Thailand, captured the city, and the court later moved away. At the temple of Ta Prohm the roots of enormous trees grow over the walls, and it was used in the film Tomb Raider.',
    listed: 1992, from: '9th to 15th century',
    know: ['Angkor Wat is on the flag of Cambodia.'],
  },
  borobudur: {
    text: 'Borobudur is the largest Buddhist temple in the world. It is on the island of Java, in Indonesia, and has nine levels of carved stone and 504 statues of the Buddha.',
    stories: [
      ['The temple hidden under the trees', 'For hundreds of years Borobudur was covered by volcanic ash and jungle. In 1814 Stamford Raffles, who governed Java for the British, heard about a large monument in the forest. He sent a Dutch engineer, Hermann Cornelius, to look for it. Cornelius and about 200 men spent weeks cutting down trees and digging away earth. By the 1960s rainwater was making the building collapse. Between 1975 and 1982 more than a million stones were taken down, cleaned and put back with modern drains, with money from many countries.'],
    ],
    fits: 'It was built in about 800 by the Shailendra kings, who ruled central Java. Pilgrims walk round each level in turn and climb slowly to the top. The carvings on the walls are about three miles long in total, and tell stories about how people should live and about the life of the Buddha. At the top are 72 hollow stone domes with a Buddha inside each. Most Javanese later became Muslims. Prambanan, a group of tall Hindu temples from about the same time, is near by.',
    listed: 1991, from: '9th century',
    know: ['Nobody knows for certain why it was abandoned.'],
  },
  komodo: {
    text: 'Komodo National Park is a group of islands in Indonesia. It is the home of the Komodo dragon, the largest lizard in the world, which can be 3 metres long.',
    stories: [
      ['The dragon and King Kong', 'Scientists first heard about the giant lizards in 1910, when a Dutch officer, Jacques van Steyn van Hensbroek, went to the island of Komodo to find out whether local stories were true. He shot one and sent a photograph and the skin to a museum. In 1926 an American, William Douglas Burden, led an expedition to catch some alive for a zoo in New York. He told his friend Merian Cooper, a film-maker, about the wild island and its monsters. Cooper used the idea for the film King Kong, in 1933, with a giant ape instead of a lizard.'],
    ],
    fits: 'About 3,000 Komodo dragons live in the wild, on a few islands between Sumbawa and Flores. They hunt deer, pigs and buffalo, and have a poisonous bite. Females can have young without a male. The people of Komodo tell a story about a princess who gave birth to twins, a boy and a dragon, and so they think of the animals as their relatives. The park was created in 1980, and also protects coral reefs with manta rays and turtles.',
    listed: 1991,
  },
  petra: {
    text: 'Petra is an ancient city in the desert of Jordan. Its people, the Nabataeans, carved tombs and temples into cliffs of pink sandstone about 2,000 years ago.',
    stories: [
      ['The traveller in disguise', 'For centuries only the local people knew where Petra was. In 1812 a Swiss explorer, Johann Ludwig Burckhardt, was travelling through the area. He spoke Arabic and pretended to be a Muslim merchant called Sheikh Ibrahim. He heard about ruins in a hidden valley. He told his guide that he had promised to sacrifice a goat at a holy tomb near there, so that he would have a reason to go. He was led through the narrow gorge and saw the great carved front at the end. He did not dare to look too interested, but later he wrote that he had probably found Petra.'],
    ],
    fits: 'The Nabataeans were nomads from Arabia. They became rich because the caravans that carried incense and spices to the Mediterranean had to pass through their land and pay them. They were experts at collecting and storing rainwater. The Romans took over the kingdom in AD 106. Later trade moved to other routes, and earthquakes damaged the city. Until the 1980s Bedouin families lived in the caves, and then the government moved them to a village near by. Hegra, in Saudi Arabia, has similar tombs made by the same people.',
    listed: 1985, from: 'From about the 4th century BC',
    know: ['Visitors walk in through a narrow gorge about three-quarters of a mile long, called the Siq.', 'Its best-known building, the Treasury, was used in the film Indiana Jones and the Last Crusade.'],
  },
  'mount-fuji': {
    text: 'Mount Fuji is the highest mountain in Japan, at 3,776 metres. It is a volcano, and is almost perfectly cone-shaped. It is on the World Heritage list because it is holy and has inspired so many artists.',
    stories: [
      ['The first women to climb it', 'For centuries women were not allowed to climb to the top of Mount Fuji, because it was a holy place. In 1832 a woman of about 24 called Tatsu Takayama cut her hair short, dressed as a man and reached the top with a small group. In 1867 Fanny Parkes, the wife of the British ambassador, climbed it openly, and was the first foreign woman to do so. The Japanese government ended the ban in 1872. Today about 200,000 people climb the mountain every summer. There is a Japanese saying that a wise person climbs Fuji once, and only a fool climbs it twice.'],
    ],
    fits: 'The volcano last erupted in 1707, when ash fell on Tokyo, about 60 miles away. In the Shinto religion a goddess called Konohanasakuya-hime lives on the mountain. Groups of pilgrims in white clothes used to climb it, and people who could not go built small copies of it in the city. The artist Hokusai was about 70 when he began his famous prints of Fuji, seen from many different places. They influenced European painters such as Van Gogh. To reduce crowds, climbers now have to pay a fee.',
    listed: 2013, from: 'Last erupted in 1707',
    know: ['The Great Wave, by Hokusai, one of the best-known pictures in the world, shows Mount Fuji in the background.'],
  },
  kyoto: {
    text: 'Kyoto was the capital of Japan for more than 1,000 years. The World Heritage Site is made up of 17 places in and near the city: temples, shrines and one castle.',
    stories: [
      ['The monk who burned the Golden Pavilion', 'The Golden Pavilion, or Kinkaku-ji, is a small building covered in gold leaf that stands beside a pond. A powerful ruler had it built in 1397. On 2 July 1950 Hayashi Yoken, a 21-year-old who was training there to be a monk, set fire to it, and it was completely destroyed. He then tried to kill himself, but survived and was sent to prison. He was mentally ill, and at his trial he said that he hated beauty. The writer Yukio Mishima wrote a well-known novel about him. The pavilion was rebuilt exactly as it had been, and opened again in 1955.'],
    ],
    fits: 'Kyoto was built in 794 with straight streets, like the Chinese capital of the time. In about 1000 Murasaki Shikibu, a lady at the emperor’s court, wrote The Tale of Genji, which is often called the first novel in the world. In 1868 the emperor moved to Tokyo. Kyoto is still known for old traditions such as the tea ceremony and geisha, women trained to entertain guests with music and dance. In 1945 the American war minister, Henry Stimson, who had visited the city, refused to let the atomic bomb be dropped on it. Nara, near by, was the capital before Kyoto.',
    listed: 1994, from: 'From 794',
  },
  hiroshima: {
    text: 'The Hiroshima Peace Memorial, or A-Bomb Dome, is the ruin of a building in Hiroshima, in Japan. The first atomic bomb used in war exploded almost directly above it on 6 August 1945.',
    stories: [
      ['Sadako and the thousand paper cranes', 'Sadako Sasaki was two years old when the bomb was dropped, and was at home about a mile away. She seemed to be unhurt. When she was 11 she became ill with leukaemia, a cancer of the blood caused by the radiation. In hospital she heard an old Japanese saying that anyone who folds 1,000 paper cranes will be granted a wish. She folded more than 1,000, some of them from medicine wrappers. She died in October 1955, aged 12. Her classmates raised money for a statue in the city’s Peace Park, and children all over the world still send paper cranes to it.'],
    ],
    fits: 'The bomb was dropped by an American plane at 8.15 in the morning, near the end of the Second World War. By the end of the year about 140,000 people had died. Three days later a second bomb was dropped on Nagasaki, and Japan surrendered on 15 August. The building had been a hall for showing local products. Everyone inside was killed, but part of it stayed standing because the blast came from above. Some survivors wanted it pulled down, because it brought back terrible memories. The city decided to keep it as a warning.',
    listed: 1996, from: 'Built in 1915',
    know: ['It has been left as it looked just after the explosion.'],
  },
  gyeongju: {
    text: 'Gyeongju is a city in South Korea. For almost 1,000 years it was the capital of Silla, a kingdom that came to rule most of Korea. There are so many old tombs, temples and statues that it is called “the museum without walls”.',
    stories: [
      ['Queen Seondeok', 'In 632 the king of Silla died without a son, and his daughter Seondeok became the first woman to rule the kingdom. A story shows how clever she was. The emperor of China sent a painting of peonies and some seeds. She said that the flowers would have no scent, because the painter had not shown any butterflies. When they grew she was proved right. As queen she built temples and made an alliance with China. The Cheomseongdae, a stone tower shaped like a bottle, was built in her time. It was probably used for watching the stars, and is one of the oldest observatories in Asia.'],
    ],
    fits: 'Korea was once divided into three kingdoms. With China’s help Silla defeated the other two in the 660s, and it lasted until 935. Archaeologists have found glass from the Roman world in the tombs, which shows how far trade reached. In the hills is Seokguram, a man-made cave with a large stone Buddha that looks towards the sea. King Munmu asked to be buried under the sea, so that he could become a dragon and protect the country from Japan. The capital later moved north, and is now Seoul.',
    listed: 2000, from: '57 BC to AD 935',
    know: ['The grassy mounds in the middle of the city are royal tombs, and gold crowns were found in some of them.'],
  },
  'ha-long': {
    text: 'Ha Long Bay, in the north of Vietnam, has almost 2,000 islands of limestone that rise steeply out of green water.',
    stories: [
      ['The trap in the river', 'China ruled the north of Vietnam for about 1,000 years. In 938 a Chinese fleet came up the Bach Dang River, near Ha Long Bay. The Vietnamese leader, Ngo Quyen, had wooden posts with iron tips fixed in the river bed, where the high tide hid them. His small boats pretended to run away, and the Chinese ships followed. When the tide went out the posts stuck in their hulls, and the Vietnamese attacked and won. This ended Chinese rule. In 1288 another Vietnamese general, Tran Hung Dao, used exactly the same trick to defeat the Mongols.'],
    ],
    fits: 'The limestone was formed on the bottom of an ancient sea. Over millions of years rain wore it away into towers, and later the sea rose and left only the tops as islands. Until 2014 many families lived in floating villages in the bay, and most have now been moved to the shore. The Cat Ba langur, one of the rarest monkeys in the world, lives only on Cat Ba, an island beside the bay. Similar landscapes are found at Guilin in China and Krabi in Thailand.',
    listed: 1994, from: 'Shaped over 20 million years',
    know: ['The name means “descending dragon”. According to legend dragons spat out jewels that became the islands, to stop an enemy fleet.'],
  },
  'luang-prabang': {
    text: 'Luang Prabang, in the north of Laos, is a small city between two rivers. It was once the royal capital, and has dozens of golden Buddhist temples.',
    stories: [
      ['The last king of Laos', 'King Sisavang Vatthana lived in the palace at Luang Prabang. In 1975, after a long civil war, Communists took control of Laos and made him give up the throne. At first he stayed in the city and looked after his garden. In 1977 he, the queen and their eldest son were arrested and sent to a prison camp in the north-east. They all died there, probably from hunger and illness, but the government has never explained what happened. The palace is now a museum. In it is the Phra Bang, the statue of the Buddha that gave the city its name.'],
    ],
    fits: 'The city was the first capital of Lan Xang, a kingdom founded in 1353 whose name means “a million elephants”. France ruled Laos from 1893 to 1953, so there are French-style houses beside the temples. During the Vietnam War the United States dropped more than two million tons of bombs on Laos, but this city was not hit much. It stands where the river Nam Khan meets the Mekong. A fast railway from China was opened in 2021, and has brought many more visitors.',
    listed: 1995, from: 'From the 14th century',
    know: ['Early every morning monks walk through the streets in a line, and people give them food.'],
  },
  ayutthaya: {
    text: 'Ayutthaya is a ruined city in Thailand. From 1350 to 1767 it was the capital of a kingdom that Europeans called Siam, and it was one of the largest cities in the world.',
    stories: [
      ['The Greek who became chief minister', 'Constantine Phaulkon was born on a Greek island and went to sea as a boy on English ships. He came to Siam in the 1670s, learned the language quickly, and became the most powerful adviser of King Narai. He encouraged the king to become friendly with France. Siam sent ambassadors to King Louis XIV, and in 1687 French soldiers arrived. Many nobles were afraid that France would take over the country. When the king became seriously ill in 1688 they seized power and executed Phaulkon, and the French soldiers had to leave. His wife, Maria Guyomar, is said to have introduced several sweets that Thais still eat.'],
    ],
    fits: 'The city was built on an island where three rivers meet. By about 1700 perhaps a million people lived there, and merchants from the Netherlands, Japan, Persia and many other countries had their own districts. In April 1767, after a siege of more than a year, an army from Burma captured it, burned it and took away thousands of prisoners. A new capital was soon built at Bangkok, about 50 miles to the south, partly with bricks from the ruins.',
    listed: 1991, from: '1351 to 1767',
    know: ['One of the most photographed sights is the stone head of a Buddha that is held in the roots of a tree.'],
  },
  bagan: {
    text: 'Bagan is a wide plain beside the river Irrawaddy in Myanmar, the country once called Burma. More than 2,000 Buddhist temples and pagodas are still standing there, out of about 10,000 that were built.',
    stories: [
      ['The king who fought for holy books', 'King Anawrahta ruled Bagan from 1044. According to the traditional story a monk persuaded him to follow Theravada Buddhism, a form of the religion based on its oldest writings. He asked the king of Thaton, a city further south, for a set of these holy books, and was refused. In 1057 he marched to Thaton with an army and brought back the books on 32 white elephants, along with the captured king and thousands of monks and craftsmen. Historians doubt parts of the story. Theravada Buddhism is still the main religion of Myanmar.'],
    ],
    fits: 'Bagan was the first kingdom to rule most of what is now Myanmar. Between about 1050 and 1290 rich people paid for thousands of temples, because they believed that it would help them in their next life. So much land was given to monasteries, which paid no tax, that the kings became poor. The Mongols attacked in the 1280s and the kingdom collapsed. In 2016 an earthquake damaged about 400 of the temples. At sunrise hot-air balloons carry tourists over the plain.',
    listed: 2019, from: '9th to 13th century',
    know: ['It did not become a World Heritage Site until 2019, partly because the military government had repaired many temples badly in the 1990s.'],
  },
  sigiriya: {
    text: 'Sigiriya is a huge rock, about 180 metres high, in the middle of Sri Lanka. In the 400s a king built a palace on top of it, with gardens and paintings.',
    stories: [
      ['The king who hid on a rock', 'In 477 a prince called Kashyapa took the throne of Sri Lanka from his father, King Dhatusena, and had him killed. According to an old history he was walled up alive. Kashyapa’s half-brother Moggallana, who should have been the next king, escaped to India. Kashyapa was afraid that he would come back, so he built his palace on top of this rock, where it was hard to attack. In 495 Moggallana returned with an army. During the battle Kashyapa’s elephant turned aside to avoid a marsh. His soldiers thought that he was running away and fled, and he killed himself.'],
    ],
    fits: 'After Kashyapa’s death the rock was given to Buddhist monks. On the side of it are paintings of women, and nobody is sure who they are. Below them is the Mirror Wall, which was once polished until it shone. Visitors from the 700s onwards scratched poems on it about the paintings, and these are among the oldest known poems in the Sinhala language. Some fountains in the gardens at the bottom still work after heavy rain. Anuradhapura, the ancient capital, is to the north.',
    listed: 1982, from: '5th century',
    know: ['The name means “lion rock”. The stairs to the top once went through the mouth of a giant brick lion, and only its paws are left.'],
  },
  kathmandu: {
    text: 'The Kathmandu Valley is in the middle of Nepal, and the capital, Kathmandu, is there. The World Heritage Site includes three royal squares and four important Hindu and Buddhist shrines.',
    stories: [
      ['The living goddess', 'In a house beside the old palace in Kathmandu lives a young girl who is worshipped as a goddess, the Kumari. She is chosen when she is about three or four, from families of the Newar people, the original people of the valley. She must be healthy and calm, and have certain signs of beauty. She hardly ever goes out, and on festival days she is carried through the streets, because her feet must not touch the ground. When she reaches puberty the goddess is believed to leave her. She goes back to being an ordinary girl, and a new one is chosen. Today the girls have a teacher in the house.'],
    ],
    fits: 'According to legend the valley was once a lake, until the Buddhist saint Manjushri cut through the hills with his sword and let the water out. The Newars are famous for carving wood and working metal. In the 1600s and 1700s three rival kings, in Kathmandu, Patan and Bhaktapur, each tried to build the finest city. In 1768 the Gurkha king Prithvi Narayan Shah conquered the valley and made Nepal one country. At Pashupatinath, a Hindu temple beside a river, the dead are cremated in the open air.',
    listed: 1979, from: 'Mostly 12th to 18th century',
    know: ['An earthquake in April 2015 killed almost 9,000 people in Nepal and damaged many of the old buildings.'],
  },
  sagarmatha: {
    text: 'Sagarmatha National Park is in the Himalayas, in the east of Nepal. It includes the southern side of Mount Everest, the highest mountain in the world. Sagarmatha is the Nepali name for Everest.',
    stories: [
      ['Tenzing Norgay', 'Tenzing Norgay was a Sherpa who grew up near Everest and looked after yaks as a boy. The Sherpas are a people of the high valleys of Nepal, many of whom work as guides and carriers for climbers. By 1953 he had already been on six expeditions to the mountain. On 29 May that year he and Edmund Hillary, from New Zealand, were the first people known to reach the top. Tenzing buried some sweets in the snow as a gift to the gods. Reporters kept asking which of them had stepped on it first. At first they refused to say, and in his book he wrote that it was Hillary, and that he was not ashamed of it.'],
    ],
    fits: 'British surveyors worked out in the 1850s that this was the highest mountain in the world, and named it after George Everest, who had been in charge of mapping India. Tibetans call it Chomolungma. The Sherpas came from Tibet about 500 years ago, and there are Buddhist monasteries in the park. More than 330 people have died on Everest. In April 2014 an avalanche killed 16 Nepali guides and workers in one morning. The park was created in 1976, and the northern side of the mountain is in China.',
    listed: 1979,
    know: ['Snow leopards and red pandas live in the park.'],
  },
  samarkand: {
    text: 'Samarkand, in Uzbekistan, was one of the great cities on the Silk Road, the old trade route between China and the Mediterranean. In the late 1300s the conqueror Timur made it his capital, and it is famous for its blue domes and tiles.',
    stories: [
      ['Ulugh Beg, the prince who studied the stars', 'Ulugh Beg was Timur’s grandson, and ruled Samarkand in the early 1400s. He was more interested in mathematics and astronomy than in war. In the 1420s he built an observatory with a huge curved instrument, about 40 metres in radius, for measuring the positions of the stars. With it he and his team made a list of more than 1,000 stars, and calculated the length of the year almost exactly. In 1449 his own son rebelled against him and had him killed, and the observatory was destroyed. In 1908 a Russian archaeologist, Vasily Vyatkin, found the lower part of the instrument still in the ground.'],
    ],
    fits: 'Samarkand is more than 2,500 years old. The Sogdians, the people who lived there in the early Middle Ages, were the leading traders on the Silk Road. Genghis Khan destroyed the city in 1220. Timur, known in Europe as Tamerlane, conquered an empire from Turkey to India, and brought the best craftsmen from the defeated cities to rebuild it. His armies killed huge numbers of people. In June 1941 Soviet scientists opened his tomb, and three days later Germany invaded the Soviet Union, so people talk of a curse.',
    listed: 2001, from: 'From the 7th century BC',
    know: ['Three large religious schools covered in tiles stand around the main square, the Registan.', 'Alexander the Great captured the city in 329 BC.'],
  },
  persepolis: {
    text: 'Persepolis is a ruined royal city in the south of Iran. King Darius the Great began it in about 515 BC as a place for ceremonies of the Persian Empire.',
    stories: [
      ['The shah’s expensive party', 'In October 1971 Mohammad Reza Pahlavi, the shah, or king, of Iran, held an enormous celebration beside the ruins to mark 2,500 years of Persian kings. Kings, queens and presidents from about 60 countries came. They stayed in luxury tents, and a famous restaurant in Paris, Maxim’s, supplied the food. Many Iranians were poor, and were angry about the cost. Ayatollah Khomeini, a religious leader who had been forced to live abroad, called it a festival of the devil. In 1979 a revolution drove the shah out, and Khomeini became the ruler of Iran.'],
    ],
    fits: 'The Persian Empire was the largest that the world had seen, and stretched from the north of Greece to the river Indus. Carvings on the staircases show people from 23 nations bringing gifts to the king. Clay tablets found there show that the workers were paid, and that women received extra food after having a baby. Two of its kings, Darius and Xerxes, tried to conquer Greece and failed. In 330 BC the Greek and Macedonian army of Alexander the Great captured the city and took its enormous treasure.',
    listed: 1979, from: 'From about 515 BC',
    know: ['Alexander’s army burned it down. Nobody knows whether this was planned or an accident at a drunken party.'],
  },
  isfahan: {
    text: 'Naqsh-e Jahan Square is a very large square in Isfahan, in Iran, built around 1600. Around it are two mosques covered in blue tiles, a palace and the entrance to a market.',
    stories: [
      ['Shah Abbas and his new capital', 'Shah Abbas I ruled Persia, now Iran, from 1588 to 1629. In 1598 he moved his capital to Isfahan and began to build this square, about 500 metres long. He watched polo matches and parades from a high balcony on the palace. It is said that he walked through the market in ordinary clothes to hear what people thought of him. He could also be cruel, and was so afraid of being overthrown that he had one of his sons killed and two others blinded. The smaller mosque was for the royal family. When sunlight enters its dome, it makes a shape like the tail of a peacock.'],
    ],
    fits: 'Isfahan was the capital of the Safavids, the family that made Shia Islam the main religion of Iran. Abbas moved thousands of Armenian Christians to the city, because they were skilled traders in silk, and they built a cathedral that can still be visited. In 1722 an army from Afghanistan surrounded the city until its people starved, and the Safavids lost power. The river Zayandeh Rud, which flows under the city’s famous old bridges, is now dry for much of the year.',
    listed: 1979, from: '1598 to 1629',
    know: ['Two stone goalposts for polo are still standing at each end of the square.', 'An old Persian saying is “Isfahan is half the world”.'],
  },
  cappadocia: {
    text: 'Cappadocia is a region in the middle of Türkiye where soft volcanic rock has been worn into cones and pillars. People cut homes, churches and whole underground towns into it. Göreme is the best-known part.',
    stories: [
      ['The city under the ground', 'In 1963 a man in the town of Derinkuyu knocked down a wall in his house and found a room that he had never seen. Behind it was a tunnel, and then many more. It led to a town deep under the ground, about 85 metres down, with room for up to 20,000 people. There were stables, kitchens, wells, chapels and shafts for fresh air. Heavy round stones could be rolled across the entrances from the inside. People hid there for centuries when armies came through the area, and Greek villagers were still using it in the early 1900s. There are many other underground towns in the region.'],
    ],
    fits: 'Millions of years ago volcanoes covered the land with ash, which turned into soft rock. Harder rock on top protects some of it from the rain, and so there are cones that look as if they are wearing hats. People call them “fairy chimneys”. From the 300s Christian monks lived here, and between about 900 and 1200 they painted hundreds of cave churches. In 1923 Greece and Türkiye agreed to exchange large parts of their populations, and the Greek Christians had to leave.',
    listed: 1985, from: '4th to 13th century',
    know: ['Hot-air balloons fly over the valleys at sunrise.'],
  },
  pamukkale: {
    text: 'Pamukkale is a white hillside in western Türkiye. Hot springs have covered it with terraces of a white mineral, with pools of warm water. Above it are the ruins of Hierapolis, a Greek and Roman town.',
    stories: [
      ['The gate to the underworld', 'At Hierapolis there was a small cave that the Romans believed was an entrance to the world of the dead. Priests led bulls inside in front of crowds, and the bulls fell down dead, but the priests came out alive. The Greek writer Strabo threw in some sparrows, and they died at once. In 2018 scientists explained how it worked. Carbon dioxide, a gas that people cannot breathe, comes up through a crack in the ground. It is heavier than air and stays close to the floor. The animals breathed it in, but the priests’ heads were above it.'],
    ],
    fits: 'The water comes out of the ground at about 35°C and is full of calcium. As it cools it leaves a white layer behind. In the 100s BC the kings of Pergamon, a nearby Greek kingdom, founded a town here. People came to bathe in the springs because they hoped to be cured. Many of them died there, and there are more than 1,000 tombs outside the walls. Visitors can swim in a warm pool among fallen Roman columns. Hotels that had been built on the hill were taken down to protect it.',
    listed: 1988, from: 'Town from the 2nd century BC',
    know: ['The name means “cotton castle” in Turkish.', 'Philip, one of the 12 apostles of Jesus, is said to have been killed here.'],
  },
  giza: {
    text: 'The Pyramids of Giza, on the edge of Cairo, are three huge stone tombs built for kings of Egypt about 4,500 years ago. The largest, the Great Pyramid, was built for King Khufu. The Great Sphinx, a statue of a lion with a human head, is beside them.',
    stories: [
      ['The diary of a man who helped to build the Great Pyramid', 'In 2013 the French archaeologist Pierre Tallet found rolls of papyrus, a kind of paper made from reeds, near caves beside the Red Sea. They are the oldest papyrus documents with writing that have ever been found. One is the diary of an official called Merer. He was in charge of about 40 men who carried blocks of limestone along the Nile by boat to Giza, where King Khufu’s pyramid was being built. He wrote down what they did every day. The white stone they carried was used to cover the outside of the Great Pyramid.'],
    ],
    fits: 'The three pyramids belong to Khufu, his son Khafre and his grandson Menkaure. The Greek writer Herodotus was told that 100,000 men worked on the Great Pyramid, but archaeologists now think that there were far fewer. They were Egyptian workers who were given bread, beer and medical care, and not foreign slaves. The Sphinx was probably made for Khafre. The first pyramid of all, which has steps, is at Saqqara, not far to the south. Thieves robbed the pyramids in ancient times, so later kings had their tombs hidden in a valley at Thebes.',
    listed: 1979, from: 'About 2600 to 2500 BC',
    know: ['The Great Pyramid is the only one of the Seven Wonders of the Ancient World that is still standing.', 'It was the tallest building in the world for more than 3,800 years.'],
  },
  thebes: {
    text: 'Thebes was the capital of ancient Egypt for long periods. Its ruins are in and around the modern city of Luxor. They include the huge temple of Karnak, and the Valley of the Kings, where the pharaohs were buried.',
    stories: [
      ['The discovery of Tutankhamun’s tomb', 'The British archaeologist Howard Carter searched the Valley of the Kings for years, and Lord Carnarvon paid for the work. In November 1922 his workers found a step cut into the rock, and then a stairway to a sealed door. On 26 November Carter made a small hole in a second door and held up a candle. Carnarvon asked if he could see anything, and he answered: “Yes, wonderful things.” It was the tomb of Tutankhamun, who became king at about eight and died at about 18. There were more than 5,000 objects in it, including his gold mask. When Carnarvon died a few months later from an infected mosquito bite, newspapers wrote about a curse.'],
    ],
    fits: 'The living had their homes on the east bank of the Nile. The dead were buried on the west bank, where the Sun sets. For about 500 years, until about 1070 BC, kings were buried in hidden tombs cut into the rock, but thieves found nearly all of them. The craftsmen who made the tombs lived in a village called Deir el-Medina. When their food was not delivered, in about 1157 BC, they stopped work, which is the first strike that we know about. Queen Hatshepsut, one of the few women to rule as pharaoh, built a famous temple there.',
    listed: 1979, from: 'About 2100 to 1100 BC',
    know: ['More than 60 tombs have been found in the Valley of the Kings.'],
  },
  'abu-simbel': {
    text: 'Abu Simbel is a pair of temples cut into a cliff in the far south of Egypt. King Ramesses II had them made more than 3,200 years ago. In front of the larger one sit four statues of him, each about 20 metres high.',
    stories: [
      ['How the temples were moved', 'In the 1960s Egypt built a dam across the Nile at Aswan, and the lake that formed behind it was going to cover Abu Simbel. The United Nations asked the world for help, and many countries gave money. Between 1964 and 1968 workers cut the temples into large blocks, most weighing about 20 tons. They put them together again on higher ground, 65 metres up, inside an artificial hill. Twice a year, in February and October, the rising Sun shines right to the back of the temple and lights up the statues there. The engineers made sure that this still happens.'],
    ],
    fits: 'Ramesses II ruled for 66 years and had about 100 children. The temples stood in Nubia, the land south of Egypt, and were meant to impress the people there with his power. The smaller one was built for his favourite wife, Nefertari. By the 1800s sand had covered most of the site. A Swiss explorer, Johann Ludwig Burckhardt, saw the tops of the statues in 1813. The work to save the temples showed that countries could protect old monuments together, and led to the World Heritage list.',
    listed: 1979, from: '13th century BC',
  },
  marrakesh: {
    text: 'The Medina of Marrakesh is the old walled part of Marrakesh, a city in Morocco. It has red walls, crowded markets, palaces and the tall tower of the Koutoubia mosque.',
    stories: [
      ['The royal tombs that were walled up', 'The Saadian family ruled Morocco in the 1500s and early 1600s. Their greatest sultan, Ahmad al-Mansur, was buried in Marrakesh in a hall decorated with marble and gold. Later another family took power. It is said that their sultan Moulay Ismail wanted people to forget the Saadians, but was afraid to destroy graves. He had the entrance to the tombs walled up, except for a narrow way in from the mosque next door. For about 200 years few people knew about them. In 1917 French officials noticed them, it is said on photographs taken from an aeroplane, and they were repaired and opened to visitors.'],
    ],
    fits: 'The Almoravids, a Berber family from the desert, founded Marrakesh in about 1070. They and the family that followed them ruled Morocco and much of Spain. The city was where camel caravans arrived after crossing the Sahara, with gold, salt and slaves. It was the capital several times, although Rabat is the capital now. The British prime minister Winston Churchill often came on holiday to paint. In September 2023 an earthquake in the mountains to the south killed almost 3,000 people and damaged parts of the old city.',
    listed: 1985, from: 'From about 1070',
    know: ['Storytellers, musicians and food stalls fill the main square, the Jemaa el-Fnaa, every evening.', 'The name Morocco comes from Marrakesh.'],
  },
  fez: {
    text: 'The Medina of Fez is the old walled part of Fez, a city in Morocco. It has thousands of narrow lanes, and is one of the largest city areas in the world without cars.',
    stories: [
      ['The woman who founded a university', 'According to tradition, Fatima al-Fihri moved to Fez with her family from Kairouan, now in Tunisia. When her father died he left her a large amount of money. In 859 she used it to build a mosque, al-Qarawiyyin, and it is said that she fasted every day until it was finished. Students came to the mosque to study religion, law and other subjects. It is now a university, and is often described as the oldest in the world that is still teaching. Some historians doubt parts of the story, because the first account of it was written several hundred years later.'],
    ],
    fits: 'Idris I, a descendant of the Prophet Muhammad, founded Fez in about 789. Families from Córdoba in Spain and from Tunisia settled there soon afterwards. It was the capital of Morocco for several long periods, until 1912, and has been the country’s centre of learning and religion. The lanes are so narrow that donkeys and handcarts carry the goods. Around the city are old religious schools with carved wood and coloured tiles.',
    listed: 1981, from: 'From the 9th century',
    know: ['Leather is still dyed by hand in large stone pits in the open air. The smell is very strong, so visitors are given mint leaves to hold under their noses.'],
  },
  carthage: {
    text: 'Carthage was a powerful ancient city on the coast of what is now Tunisia, and the great rival of Rome. The Romans destroyed it in 146 BC, and later built a new city on the same place. The ruins are now in a suburb of Tunis.',
    stories: [
      ['Queen Dido and the ox hide', 'According to legend a princess called Dido founded Carthage in 814 BC. She had run away from Tyre, a city in what is now Lebanon, after her brother murdered her husband. When she reached North Africa she asked the local king for as much land as she could cover with the skin of an ox, and he agreed. She cut the skin into very thin strips, and laid them end to end around a whole hill. In a famous poem by the Roman writer Virgil she falls in love with Aeneas, a prince from Troy. When he leaves her, to go to Italy, she kills herself.'],
    ],
    fits: 'The people of Carthage were descended from the Phoenicians, traders from the coast of Lebanon. They controlled much of the trade in the western Mediterranean and had a strong navy. Between 264 and 146 BC they fought three wars against Rome, known as the Punic Wars. In the second their general Hannibal led an army with elephants across the Alps into Italy. He won great battles, but never captured Rome. At the end of the third war the Romans burned the city and sold the survivors as slaves.',
    listed: 1979, from: 'From about the 9th century BC',
    know: ['The Roman city built later was one of the largest in the Roman Empire.'],
  },
  'el-jem': {
    text: 'The Amphitheatre of El Jem is one of the largest that the Romans built. It stands in a small town in Tunisia, and could hold about 35,000 people, who came to watch fights between gladiators and wild animals.',
    stories: [
      ['The queen who fought from the amphitheatre', 'In the late 600s Arab armies were conquering North Africa. The Berbers, the people who already lived there, were led by a queen known as al-Kahina, which means “the prophetess”. She defeated the Arabs in a great battle. When they came back she is said to have used the amphitheatre of El Jem as a fortress. According to one story she ordered crops and orchards to be burned, so that the enemy would have no reason to stay, and many of her own people turned against her. She was killed in about 700.'],
    ],
    fits: 'In Roman times the town was called Thysdrus, and became rich by selling olive oil. In AD 238 local landowners rebelled against high taxes and declared the governor, Gordian, emperor. He was about 80, and ruled for only three weeks. The amphitheatre was built at about that time. Animals and prisoners were kept in rooms under the floor. In the 1600s part of the wall was knocked down so that rebels could not hide in it. The Colosseum in Rome is the largest building of this kind.',
    listed: 1979, from: 'About AD 238',
    know: ['It was built from blocks of stone without any foundations.', 'Parts of the film Gladiator are often said to have been made here.'],
  },
  'leptis-magna': {
    text: 'Leptis Magna is a ruined Roman city on the coast of Libya. Sand covered it for centuries, and so it is one of the best-preserved Roman cities in the world.',
    stories: [
      ['How Roman columns came to Windsor', 'In 1816 the British consul in Libya, Hanmer Warrington, persuaded the local ruler to let him take stones from Leptis Magna as a present for the British royal family. The people who lived near by were angry, and broke some of them. Columns and carved blocks were shipped to London, and lay outside the British Museum for years. In the 1820s King George IV had them put up beside Virginia Water, a lake near Windsor Castle, to look like a ruined temple. They are still there, and anyone walking in the park can see them.'],
    ],
    fits: 'Phoenician traders from the eastern Mediterranean founded the city. Under Rome it became rich from olive oil and trade. Septimius Severus, who was born there in AD 145, was the first Roman emperor from Africa. He gave the city a new harbour, a market square and an arch. He died in York, in England, in 211. Later the harbour filled with sand, and after the Arabs came in the 600s the city was abandoned. Few foreign visitors have come since the war of 2011, when Libya’s ruler Muammar Gaddafi was overthrown.',
    listed: 1982, from: 'From about the 7th century BC',
  },
  tassili: {
    text: 'Tassili n’Ajjer is a high, rocky area of the Sahara Desert, in the south-east of Algeria. There are more than 15,000 paintings and carvings on its rocks, and the oldest may be 10,000 years old or more.',
    stories: [
      ['How the paintings became known', 'In the 1930s a French officer, Lieutenant Brenans, rode his camel into a deep valley and saw elephants, giraffes and people painted on the rocks. Tuareg people, who live in this part of the desert, knew many more places. In 1956 a Tuareg guide, Machar Jebrine ag Mohamed, led the French explorer Henri Lhote and a team of artists there. They spent more than a year copying hundreds of pictures. An exhibition in Paris made them famous. But they had washed the paintings to make the colours brighter, which damaged them, and a few of the pictures that they showed turned out to be fakes.'],
    ],
    fits: 'The Sahara was once green, with lakes, grass, crocodiles and hippos. It dried out about 5,000 years ago. The pictures show the change. The oldest have wild animals and strange figures with round heads. Later ones show herds of cattle, then horses, and at last camels, which can live in a desert. Wind and rain have carved the sandstone into pillars and arches. A few very old cypress trees still grow there, some of them more than 2,000 years old.',
    listed: 1982, from: 'Paintings up to about 10,000 years old',
  },
  timbuktu: {
    text: 'Timbuktu is a town in Mali, on the southern edge of the Sahara Desert. In the 1400s and 1500s it was rich from trade in salt and gold, and was a famous centre of Islamic learning. It has three old mosques made of mud.',
    stories: [
      ['The librarians who saved the manuscripts', 'Families in Timbuktu have kept hundreds of thousands of old handwritten books, on subjects such as religion, law, medicine and the stars. In 2012 an armed Islamist group took over the town and began to destroy the tombs of holy men. The librarian Abdel Kader Haidara was afraid that they would burn the books as well. He and his friends packed them into metal trunks at night, and sent them secretly by car, donkey cart and boat to Bamako, the capital, hundreds of miles away. When the fighters were driven out in January 2013 they burned several thousand manuscripts, but most had already gone.'],
    ],
    fits: 'Tuareg nomads set up a camp here in about 1100. Camels brought salt from the desert, and boats on the river Niger brought gold and food from the south. In 1324 Mansa Musa, the king of Mali, travelled to Mecca and gave away so much gold in Cairo that its price fell. Stories of a golden city reached Europe. In 1828 the French explorer René Caillié became the first European to visit it and come home alive. He was disappointed to find only mud houses.',
    listed: 1988, from: 'From the 12th century',
    know: ['In English people say “from here to Timbuktu” to mean a very long way.'],
  },
  djenne: {
    text: 'Djenné is a very old town in Mali, built of mud brick. Its Great Mosque is the largest mud-brick building in the world.',
    stories: [
      ['The day when the whole town repairs the mosque', 'Every year the rain washes away some of the mud on the walls of the Great Mosque, so it has to be given a new coat. The people of Djenné do this together, at a festival called the Crépissage, which means “plastering”. The mud is mixed in pits for days before, often by boys who play in it. On the day teams of young men race each other to carry it to the mosque, and climb up to spread it on the walls by hand. They stand on wooden poles that stick out of the building. Women and girls bring the water, older people give advice, and there is music and food.'],
    ],
    fits: 'Djenné stands on land beside the river Bani that is flooded for part of the year. It grew rich in the Middle Ages, because gold, salt and slaves were traded there and sent by river to Timbuktu. Close by are the remains of an older town, Djenné-Djenno, where people lived from about 250 BC. The first mosque was built in about the 1200s, after the town’s ruler became a Muslim, and the one that stands now was finished in 1907. Fighting in Mali since 2012 has kept most tourists away.',
    listed: 1988, from: 'From about 250 BC',
  },
  goree: {
    text: 'Gorée is a small island near Dakar, the capital of Senegal. From the 1400s to the 1800s Portuguese, Dutch, British and French traders used it, and African people were held there before being shipped to America as slaves.',
    stories: [
      ['The man who told the story of the slaves', 'Joseph Ndiaye looked after the House of Slaves, a pink house built on the island in the 1770s, from the 1960s until he died in 2009. He showed visitors the small dark rooms, and a narrow doorway that opens on to the sea, which is now called the Door of No Return. He told them that millions of people had walked through it to the ships. Nelson Mandela, Pope John Paul II and Barack Obama all came to see it. Historians now think that far fewer slaves left from Gorée, and that they probably did not go through that door. The house has become a place to remember all the Africans who were taken.'],
    ],
    fits: 'Between about 1500 and the 1860s around 12 million Africans were forced on to ships and taken across the Atlantic, and many died on the way. Most were sent from places further south, on the coasts of what are now Ghana, Benin, Nigeria and Angola. On Gorée some of the house owners were rich women of mixed African and European families, known as signares, and they owned slaves themselves. The island has no cars, and is about 20 minutes from Dakar by boat.',
    listed: 1978, from: '15th to 19th century',
    know: ['It was one of the first 12 places on the World Heritage list, in 1978.'],
  },
  lalibela: {
    text: 'Lalibela is a small town in the mountains of northern Ethiopia. It has eleven churches that were carved out of solid rock about 800 years ago, and people still worship in them.',
    stories: [
      ['King Lalibela and the angels', 'The town is named after King Lalibela, who ruled in about 1200. According to tradition a swarm of bees settled around him when he was a baby, and his mother took it as a sign that he would be king. His brother was jealous and tried to poison him. While he lay unconscious for three days, angels showed him churches in heaven and told him to build the same on Earth. It is said that men worked on them by day, and angels by night. When he had finished, Saint George rode up on his horse and asked why there was no church for him, so the king built one more, in the shape of a cross.'],
    ],
    fits: 'Ethiopia has been a Christian country since the 300s. The Muslim ruler Saladin captured Jerusalem in 1187, and many people think that Lalibela wanted to make a new Jerusalem for Ethiopian pilgrims. The builders began at the top and cut downwards, until each church stood in a deep pit. They then hollowed out the inside. In the 1520s a Portuguese priest, Francisco Álvares, wrote that he was afraid that nobody would believe his description. The town changed hands several times in the civil war that began in 2020.',
    listed: 1978, from: 'About the 12th and 13th century',
    know: ['Huge crowds of pilgrims dressed in white come for Ethiopian Christmas, on 7 January.', 'It was one of the first 12 places on the World Heritage list, in 1978.'],
  },
  aksum: {
    text: 'Aksum is a town in the north of Ethiopia. About 1,700 years ago it was the capital of a powerful trading empire. It is known for its tall carved stone pillars, which mark the graves of kings and nobles.',
    stories: [
      ['The Ark of the Covenant', 'In the Bible the Ark of the Covenant is a golden chest that held the Ten Commandments, and nobody knows what happened to it. Ethiopian Christians believe that it is in Aksum. In their story the Queen of Sheba went from Ethiopia to visit King Solomon in Jerusalem, and had a son by him called Menelik. When Menelik grew up he visited his father, and his companions brought the Ark home with them. It is said to be in a small chapel beside the Church of Our Lady Mary of Zion. One monk guards it for the rest of his life, and nobody else may see it.'],
    ],
    fits: 'From about AD 100 to 700 the Aksumite Empire controlled trade on the Red Sea, and sold ivory and gold to Rome and India. It made its own coins. In the 300s King Ezana became a Christian, and Ethiopia has been mainly Christian ever since. The largest pillar is 33 metres long and weighs about 520 tons, but it fell down, perhaps while it was being put up. In 1937 Italian soldiers took another to Rome, and it was given back in 2005. In November 2020, during a civil war, soldiers from Eritrea killed hundreds of people in the town.',
    listed: 1980, from: 'About the 1st to 8th century',
  },
  serengeti: {
    text: 'The Serengeti is a huge area of grassland in the north of Tanzania. Every year more than a million wildebeest, a kind of antelope, travel around it with zebras and gazelles, looking for fresh grass.',
    stories: [
      ['The father and son who counted the animals', 'In the 1950s the British, who then ruled Tanzania, planned to change the borders of the Serengeti park. Nobody knew exactly where the animals went. Bernhard Grzimek, the director of the zoo in Frankfurt in Germany, and his son Michael learned to fly, and painted their small plane with zebra stripes. From the air they counted the herds and followed their route. In January 1959 the plane hit a vulture and crashed, and Michael was killed. He was 24. His father finished their film, Serengeti Shall Not Die. It won an Oscar, and persuaded many people that the animals needed protection.'],
    ],
    fits: 'The animals follow the rain in a great circle, and cross into the Maasai Mara reserve in Kenya. In February hundreds of thousands of calves are born within a few weeks. Later the herds have to swim across the river Mara, where crocodiles are waiting. The Maasai, who had kept cattle there for a long time, were made to leave the park in 1959, and many went to the area of Ngorongoro next to it. Until the 1960s a disease spread by cattle killed many wildebeest. After it was stopped their number rose from about 250,000 to more than a million.',
    listed: 1981,
    know: ['The name comes from a Maasai word that is said to mean “endless plains”.'],
  },
  ngorongoro: {
    text: 'Ngorongoro, in Tanzania, is a crater about 12 miles across that was left when a huge volcano collapsed. About 25,000 large animals live inside it, including lions, elephants, buffalo and rhinos.',
    stories: [
      ['Mary Leakey’s great discoveries', 'The protected area around the crater includes Olduvai Gorge, where Mary Leakey and her husband Louis searched for the remains of early humans. On 17 July 1959 Louis was ill in bed. Mary went out with her dogs and noticed a piece of bone and two large teeth in the ground. They belonged to the skull of a human-like creature that lived about 1.8 million years ago. In 1978, at a place near by called Laetoli, her team uncovered footprints that were 3.7 million years old. They had been made in wet volcanic ash, and show that our ancestors were already walking on two legs.'],
    ],
    fits: 'The volcano exploded and fell in about two and a half million years ago. The sides of the crater are about 600 metres high, and most of the lions inside never leave. In 1959 the area was separated from the Serengeti park next door, so that Maasai people could go on living there with their cattle as well as the wild animals. In recent years the government has tried to move many of them away, and there have been protests.',
    listed: 1979, from: 'Formed 2 to 3 million years ago',
    know: ['It is the largest volcanic crater of its kind in the world that is unbroken and not filled by a lake.'],
  },
  kilimanjaro: {
    text: 'Kilimanjaro, in Tanzania, is the highest mountain in Africa, at 5,895 metres. It is a volcano that stands alone on a plain, not in a range. There is ice at the top, although it is close to the equator.',
    stories: [
      ['The snow that nobody believed in', 'In May 1848 a German missionary, Johannes Rebmann, saw a mountain with a white top in East Africa. He wrote that it was snow. Some experts in London said that this was impossible so near the equator. Later travellers proved that he had been right. In October 1889 a German, Hans Meyer, and an Austrian, Ludwig Purtscheller, were the first people known to reach the highest point, on their third attempt. Yohani Lauwo, a local man who was about 18, is said to have been their guide. When the climb was celebrated 100 years later he was still alive.'],
    ],
    fits: 'The mountain is made up of three volcanoes. The highest, Kibo, has not erupted for a very long time, but could do so again. Climbers go through farms, rainforest, heath and a cold desert before they reach the ice. Tens of thousands of people try every year, and many turn back because the air is so thin. The Chagga people grow bananas and coffee on the lower slopes. When Tanganyika, now part of Tanzania, became independent in December 1961 a torch was lit on the top.',
    listed: 1987, from: 'Volcano, about a million years old',
    know: ['More than 80% of the ice has melted since 1912, and it may all be gone by about 2040.', 'Many of the best-known photographs of it are taken from Kenya, just across the border.'],
  },
  'stone-town': {
    text: 'Stone Town is the old part of Zanzibar City, on an island that belongs to Tanzania. Africans, Arabs, Indians and Europeans all helped to build it, and it is known for its carved wooden doors.',
    stories: [
      ['Tippu Tip, the slave trader', 'In the 1800s Zanzibar was the centre of the slave trade in East Africa. One of the most powerful traders was a man called Tippu Tip, who was born there in about 1832. He led large armed groups far into the middle of Africa to get ivory and slaves, and for a time he controlled a large part of what is now DR Congo. He also helped European explorers such as David Livingstone and Henry Morton Stanley. He owned several plantations and about 10,000 slaves. When he was old he retired to Stone Town and wrote the story of his life in Swahili. He died in 1905, and his house is still there.'],
    ],
    fits: 'For more than 1,000 years ships from Arabia, Persia and India came to trade here. In 1840 the sultan of Oman, in Arabia, made Zanzibar his capital. He grew rich from cloves, a spice picked by slaves. The slave market was closed in 1873, and a cathedral was built on the site. On 27 August 1896 Britain and Zanzibar fought the shortest war in history, which lasted about 38 minutes. In 1964 the sultan was overthrown and thousands of people were killed. Soon afterwards Zanzibar and Tanganyika joined to become Tanzania.',
    listed: 2000, from: 'Mostly 19th century',
    know: ['Freddie Mercury, the singer of the group Queen, was born here in 1946.'],
  },
  virunga: {
    text: 'Virunga, in the east of DR Congo, is the oldest national park in Africa. It was created in 1925. It has active volcanoes, grassland and rainforest, and is home to about a third of the world’s mountain gorillas.',
    stories: [
      ['Ndakasi, the gorilla in the selfie', 'In 2007 rangers found a two-month-old gorilla holding on to the body of her mother, who had been shot. They called her Ndakasi. A ranger, Andre Bauma, kept her warm against his chest that night, and she survived. She was too young to live in the forest alone, so she grew up in a centre for orphaned gorillas in the park. In 2019 a ranger took a photograph of himself with Ndakasi and another gorilla, Ndeze, standing upright behind him like people. It was seen all over the world. Ndakasi became ill and died in September 2021 in Andre Bauma’s arms. She was 14.'],
    ],
    fits: 'Belgium, which then ruled the Congo, created the park to protect the gorillas. There has been fighting in the area since the 1990s, and rebel groups have controlled parts of the park. More than 200 rangers have been killed. People also cut down trees to make charcoal, and hunt animals. One of the volcanoes, Nyiragongo, destroyed part of the city of Goma in 2002. In spite of all this there are now more than 1,000 mountain gorillas in the world, and in the 1980s there were only a few hundred.',
    listed: 1979, from: 'Park since 1925',
    know: ['The rare okapi, a relative of the giraffe with striped legs, also lives here.'],
  },
  'victoria-falls': {
    text: 'The Victoria Falls are one of the largest waterfalls in the world. The river Zambezi drops about 108 metres there, on the border between Zambia and Zimbabwe.',
    stories: [
      ['David Livingstone sees the falls', 'David Livingstone, a Scottish missionary and explorer, was travelling across Africa in November 1855. The Makololo, the people whose land it was, took him by canoe to a small island at the very edge of the falls. He crawled forward and looked down into the deep gap where the river disappeared. He named the falls after Queen Victoria. In his book he wrote that angels must have looked at scenes so lovely as they flew over. He also cut his initials into a tree on the island, which is now called Livingstone Island.'],
    ],
    fits: 'The river falls into a narrow crack in the rock, more than a mile wide, and then flows out through a series of zigzag gorges. When it is full, from about February to May, the spray can be seen from 30 miles away. In the dry months, around October and November, some parts are only bare rock. The falls are about twice as high as Niagara Falls in North America. The bridge just below them was opened in 1905. The British politician Cecil Rhodes, who had wanted a railway from Cape Town to Cairo, died before it was built.',
    listed: 1989, from: 'Shaped over the last 2 million years',
    know: ['The local name, Mosi-oa-Tunya, means “the smoke that thunders”.'],
  },
  'great-zimbabwe': {
    text: 'Great Zimbabwe is a ruined stone city in the south of Zimbabwe. It was the capital of an African kingdom between about 1100 and 1450. The country takes its name from it.',
    stories: [
      ['The false story about who built it', 'When the German explorer Karl Mauch saw the ruins in 1871 he decided that Africans could not have built them. He thought that they were connected with the Queen of Sheba, from the Bible. The British politician Cecil Rhodes, who soon took over the land, liked this idea, because it suggested that Africans had no greater right to be there than Europeans. In 1905 the archaeologist David Randall-MacIver showed that Africans had built the city, and in 1929 Gertrude Caton-Thompson proved it again. Even so, until the 1970s the white government of the country, then called Rhodesia, put pressure on people not to say so.'],
    ],
    fits: 'The builders were ancestors of the Shona, who are still the largest group in the country. They fitted the granite blocks together without mortar, and one wall is 11 metres high. At its largest the city may have had about 10,000 people. They kept cattle and sold gold to ports on the coast of East Africa. Glass from Persia and dishes from China have been found there. Nobody knows for certain why people left. The land may no longer have been able to feed them.',
    listed: 1986, from: '11th to 15th century',
    know: ['Birds carved from soapstone were found in the ruins, and one is on Zimbabwe’s flag.', 'The name means “houses of stone”.'],
  },
  'okavango-delta': {
    text: 'The Okavango Delta, in Botswana, is a huge wetland in the middle of a dry region. The river Okavango spreads out here and never reaches the sea. The water sinks into the sand of the Kalahari Desert or dries up in the heat.',
    stories: [
      ['The people who made their own nature reserve', 'In the early 1960s hunters were killing so many animals in the delta that some kinds were in danger of disappearing. The land belonged to the Batawana people. Their leader was Pulane Moremi, who was ruling because her husband, the chief, had died and their son was still young. In 1963 she and her people decided to turn a large part of their own hunting land into a reserve. It is called Moremi, after the ruling family, and is often described as the first reserve in Africa that was set up by local people. Some San people, who had lived by hunting there, had to move out.'],
    ],
    fits: 'The rain that fills the delta falls hundreds of miles away in Angola, and takes months to arrive. The flood is highest between about June and August, when the rest of the country is dry, so huge numbers of animals come to it. They include elephants, hippos, lions and wild dogs. Many of the islands began as termite mounds. Local people travel in a narrow canoe called a mokoro. To protect nature Botswana allows only small numbers of visitors, who pay high prices.',
    listed: 2014,
    know: ['In 2014 it became the 1,000th place on the World Heritage list.'],
  },
  namib: {
    text: 'The Namib Sand Sea is an area of very high red sand dunes on the coast of Namibia. It is part of the Namib, one of the oldest deserts in the world.',
    stories: [
      ['The shipwreck on the Skeleton Coast', 'North of the sand sea the desert coast is so dangerous for ships that it is called the Skeleton Coast. On 29 November 1942 a British ship, the Dunedin Star, ran aground there with 106 people on board, including babies. Some reached the beach, but there was no water and no road. A plane that brought supplies got stuck in the sand. A tug that came to help was wrecked too, and two of its crew died. Trucks took days to cross the desert. In the end all the people from the Dunedin Star were rescued, the last of them after almost a month.'],
    ],
    fits: 'Rivers carried the sand from the mountains of southern Africa to the sea, and then currents and wind brought it to this coast. Hardly any rain falls, but the cold ocean makes thick fog, and many plants and animals get their water from it. At Sossusvlei some dunes are more than 300 metres high. Near them is Deadvlei, where black trees that died about 600 years ago are still standing. Germany ruled Namibia from 1884 to 1915. Between 1904 and 1908 its soldiers killed tens of thousands of Herero and Nama people.',
    listed: 2013, from: 'Desert, tens of millions of years old',
    know: ['Some beetles stand with their backs in the air, so that drops of fog run down into their mouths.'],
  },
  'robben-island': {
    text: 'Robben Island is a small island about four miles off the coast, near Cape Town in South Africa. It was a prison for a long time. Nelson Mandela, who later became the country’s president, was held there for 18 of his 27 years in prison.',
    stories: [
      ['Prisoner 466/64', 'Nelson Mandela was a leader of the African National Congress, which was fighting against apartheid, the system under which South Africa’s white government kept black people apart and denied them equal rights. In June 1964 he was sent to prison for life. On Robben Island he had a tiny cell and slept on a mat on the floor. He was made to break stones in a limestone quarry, and the bright light damaged his eyes. The prisoners taught each other whatever they knew, and some gained degrees. He wrote the story of his life in secret, and friends smuggled it out. In 1982 he was moved to another prison, and he was freed on 11 February 1990.'],
    ],
    fits: 'The Dutch, who settled at Cape Town in 1652, were the first to use the island as a prison. Later people with leprosy, an illness that others were afraid of catching, were made to live there. Robert Sobukwe, another leader of the fight against apartheid, was kept alone in a house on the island for six years. In 1994 black South Africans were able to vote for the first time, and Mandela was elected president at the age of 75. The last political prisoners had left in 1991, and the prison is now a museum.',
    listed: 1999, from: 'Prison from the 17th century to 1996',
    know: ['Many of the guides who show visitors round were once prisoners there.', 'The name means “seal island” in Dutch.'],
  },
  tsingy: {
    text: 'The Tsingy de Bemaraha is a nature reserve in the west of Madagascar. It has a “forest” of limestone needles, some of them up to about 100 metres high and as sharp as knives.',
    stories: [
      ['Lemurs that jump between the needles', 'Lemurs are animals related to monkeys, and in the wild they live only in Madagascar. One of them, Decken’s sifaka, has white fur and a black face, and lives among the stone needles of the Tsingy. It jumps from one sharp point to the next, high above the ground, even with a baby on its back. People find it much harder to get around. Visitors have to wear a safety rope and use ladders and hanging bridges. Because it is so difficult to reach, scientists are still finding kinds of animals and plants there that nobody had described before.'],
    ],
    fits: 'The limestone was formed from shells at the bottom of a warm sea about 200 million years ago. Rain slowly dissolved it from above, and streams wore it away from below, until only narrow blades were left. Madagascar separated from Africa and then from India about 90 million years ago. Its animals and plants developed on their own, and most of them are found nowhere else. The famous avenue of giant baobab trees, near the town of Morondava, is to the south. There is another stone forest at Shilin, in China.',
    listed: 1990,
    know: ['The name comes from a Malagasy word for walking on tiptoe.'],
  },
  'statue-of-liberty': {
    text: 'The Statue of Liberty is a huge copper statue of a woman holding up a torch. It stands on an island in New York harbour, and was a gift from the people of France to the United States.',
    stories: [
      ['How the money was raised', 'The French sculptor Frédéric Auguste Bartholdi designed the statue. People in France paid for it, but the Americans had to pay for the stone base that it stands on, and there was not enough money. To get people interested, the arm with the torch was shown in Philadelphia in 1876, and visitors could pay 50 cents to climb up to it. In 1885 a newspaper owner, Joseph Pulitzer, promised to print the name of everyone who gave anything, even a single cent. About 120,000 people sent money. The statue crossed the Atlantic in more than 200 boxes, and was officially opened on 28 October 1886.'],
    ],
    fits: 'The idea came from a Frenchman, Édouard de Laboulaye. The statue celebrated 100 years of American independence and the end of slavery in the United States, and there is a broken chain at her feet. Between 1892 and 1954 about 12 million immigrants arrived at Ellis Island, near by, and the statue was one of the first things that they saw. A poem by Emma Lazarus on the base has the famous line “Give me your tired, your poor”. Nobody has been allowed up into the torch since 1916, when German agents blew up a store of weapons near the island.',
    listed: 1984, from: '1886',
    know: ['Gustave Eiffel, who later built the Eiffel Tower, designed the metal frame inside it.', 'It was the colour of a new coin at first, and turned green as the copper reacted with the air.'],
  },
  'independence-hall': {
    text: 'Independence Hall is a brick building in Philadelphia, in the United States. The Declaration of Independence was agreed there in 1776, and the American Constitution, the country’s basic law, was written there in 1787.',
    stories: [
      ['The men who declared independence', 'In 1776 Britain still ruled thirteen colonies in North America, and war had already begun. Representatives of the colonies met in this building. On 4 July they approved the Declaration of Independence, which had mostly been written by Thomas Jefferson. Most of them signed it on 2 August. It was dangerous, because the British could have hanged them for treason. John Hancock, the president of the meeting, wrote his name in very large letters, and Americans still call a signature “a John Hancock”. In 1787 George Washington led the meetings that wrote the Constitution, and the windows were kept shut so that nobody could hear.'],
    ],
    fits: 'The Declaration says that “all men are created equal”. But most of those who signed it owned slaves at some time, and women were not given equal rights. Later people who were fighting for freedom in many countries copied its words. The Liberty Bell once hung in the tower of the hall. It got its name in the 1830s, from people who were campaigning against slavery. Philadelphia was the capital of the United States from 1790 to 1800, while Washington was being built.',
    listed: 1979, from: '1753',
    know: ['The Liberty Bell, which has a large crack in it, is now in its own building across the road.'],
  },
  'grand-canyon': {
    text: 'The Grand Canyon is a huge canyon in Arizona, in the United States. The Colorado River cut it. It is 277 miles long, up to 18 miles wide and more than a mile deep.',
    stories: [
      ['John Wesley Powell’s journey down the river', 'In 1869 nobody had made a map of the canyon. John Wesley Powell, a scientist who had lost most of one arm in the American Civil War, set out to explore it. On 24 May he and nine other men started down the river in four wooden boats. They had to get through hundreds of rapids. One boat was smashed, and much of their food was lost or went bad. After three months three of the men decided that it was too dangerous. They climbed out of the canyon and were never seen again. Just two days later Powell and the others came safely to the end of it.'],
    ],
    fits: 'The river has cut down through the rock over about five or six million years. The rocks at the bottom are almost two billion years old, so each layer shows a different period of the Earth’s history. The Havasupai people have lived in the canyon for hundreds of years, and mules still carry the post down to their village. President Theodore Roosevelt visited in 1903 and said “Leave it as it is”. It became a national park in 1919. In 1956 two passenger planes hit each other above it and 128 people died, which led to better control of air traffic.',
    listed: 1979, from: 'Cut over about 5 to 6 million years',
  },
  yellowstone: {
    text: 'Yellowstone was the world’s first national park, created in 1872. It is mostly in Wyoming, in the United States, and lies on top of an enormous volcano. About half of all the geysers in the world, springs that shoot hot water into the air, are here.',
    stories: [
      ['The man who was lost for 37 days', 'In September 1870 a group of men went to explore Yellowstone. One of them, Truman Everts, who was 54 and very short-sighted, became separated from the others in the forest. Then his horse ran away with his food, blankets and matches. He ate the roots of a thistle, and slept beside hot springs to keep warm. One night he climbed a tree to get away from a mountain lion. When two men found him after 37 days he was starving, burned and frostbitten, and weighed very little. He recovered, and lived for another 30 years. The thistle is now named after him.'],
    ],
    fits: 'Early explorers who described boiling mud and fountains of hot water were not believed. In 1871 the painter Thomas Moran and the photographer William Henry Jackson brought back pictures, which persuaded Congress to protect the area. Native Americans such as the Shoshone, who had used the land for thousands of years, were pushed out. The volcano last had a gigantic eruption about 640,000 years ago. Wolves had been killed off by the 1920s, and were brought back in 1995. Bison and grizzly bears live there too.',
    listed: 1978, from: 'Park since 1872',
    know: ['The best-known geyser, Old Faithful, erupts about every hour and a half.'],
  },
  yosemite: {
    text: 'Yosemite is a national park in California, in the United States. It is famous for a valley with steep granite cliffs and high waterfalls, and for giant sequoia trees.',
    stories: [
      ['The president goes camping', 'John Muir was born in Scotland and moved to America as a boy. He lived in Yosemite for several years, and wrote about how important it was to protect wild places. In May 1903 President Theodore Roosevelt asked Muir to take him camping there. They spent three nights outdoors without the president’s usual staff. The first was under the giant sequoias, and on another they woke up covered in snow. Muir told him that sheep and loggers were damaging the land around. Three years later the valley and the sequoias became part of the national park, looked after by the whole country and not only by California.'],
    ],
    fits: 'Glaciers, which are slow rivers of ice, carved the valley. The Ahwahneechee people lived there until soldiers forced them out in 1851. In 1864, during the American Civil War, President Abraham Lincoln signed a law to protect the valley for everyone. This was the first time that the American government had set aside land for such a reason. It became a national park in 1890. Another beautiful valley in the park, Hetch Hetchy, was flooded in the 1920s to supply San Francisco with water. The photographer Ansel Adams made the landscape famous.',
    listed: 1984, from: 'Park since 1890',
    know: ['In 2017 Alex Honnold climbed El Capitan, a cliff about 900 metres high, alone and without a rope.'],
  },
  redwood: {
    text: 'The Redwood National and State Parks protect forests on the coast of northern California, in the United States. The coast redwoods that grow there are the tallest trees in the world, and the tallest is about 116 metres high.',
    stories: [
      ['The woman who lived in a tree for two years', 'In December 1997 a logging company was cutting down old redwoods in northern California, south of the parks. Julia Hill, a 23-year-old who called herself Butterfly, climbed one that was about 1,000 years old, so that it could not be cut down. The protesters had named the tree Luna. She lived there for 738 days on small platforms about 55 metres above the ground. She stayed through winter storms, and friends sent up food on ropes. In December 1999 the company agreed to leave Luna and the trees around it standing. A year later somebody cut deep into the trunk with a chainsaw, but it survived.'],
    ],
    fits: 'Redwoods can live for more than 2,000 years. They grow only on a narrow strip of coast, where they get part of their water from the summer fog. The Yurok people, who live in the area, made houses and canoes from the wood of fallen trees. After the gold rush of 1849 people cut down huge numbers to build towns such as San Francisco, and only about 5% of the old forest is left. The national park was created in 1968. The giant sequoias in Yosemite and other places further inland are related to them. They are shorter, but much thicker.',
    listed: 1980, from: 'Park since 1968',
  },
  olympic: {
    text: 'Olympic National Park is in the north-west corner of the United States, in the state of Washington. It has three very different landscapes: wild beaches, rainforest and mountains with glaciers.',
    stories: [
      ['The river that was set free', 'In the early 1900s two dams were built on the river Elwha to make electricity. They had no way through for salmon, which swim up rivers from the sea to lay their eggs. Before that about 400,000 fish had come every year, and only a few thousand were left. The Lower Elwha Klallam people, who had always depended on the salmon, lost their main food, and the place where they believe that their people were created was under water. They campaigned for many years. Between 2011 and 2014 both dams were taken down, which was the largest project of its kind until then. Salmon soon began to swim up the river again.'],
    ],
    fits: 'Wet winds from the Pacific Ocean meet the mountains, so more than three metres of rain falls on the western side each year. Moss hangs from the trees in the Hoh rainforest. The eastern side is much drier. President Theodore Roosevelt protected part of the area in 1909, mainly to save its large elk, which are now called Roosevelt elk. It became a national park in 1938. The Twilight books and films, about vampires, are set in Forks, a town just outside it.',
    listed: 1981, from: 'Park since 1938',
    know: ['The marmots here, large ground squirrels, belong to a kind that lives nowhere else.'],
  },
  'mesa-verde': {
    text: 'Mesa Verde, in the American state of Colorado, has hundreds of ancient stone homes built under overhanging cliffs. The Ancestral Puebloans, farmers who lived here for about 700 years, built them.',
    stories: [
      ['The cowboys who found Cliff Palace', 'On 18 December 1888 a rancher, Richard Wetherill, and his brother-in-law Charlie Mason were looking for lost cattle in the snow. From the edge of a cliff they saw a whole village of stone, with towers, under the rock on the other side of the valley. They climbed down and found pots still standing on the floors. The Ute people, whose land it was, already knew about it. Wetherill called it Cliff Palace. His family collected thousands of objects and sold them. Many went to a museum in Finland, and in 2020 it returned the human remains, which were buried again in the park.'],
    ],
    fits: 'People began to farm maize on the flat land above the cliffs in about 550. In the late 1100s they moved down into the cliffs, perhaps because they were easier to defend. They climbed up and down with small holes cut in the rock. They stayed there for less than 100 years. After a long drought they left, by about 1300, and moved south. The Hopi, Zuni and other Pueblo peoples of New Mexico and Arizona are their descendants. In 1906 it became a national park, after a campaign led by women, to stop people from stealing things.',
    listed: 1978, from: 'About 600 to 1300',
    know: ['Cliff Palace, the largest building, has about 150 rooms.'],
  },
  'great-smoky': {
    text: 'The Great Smoky Mountains are forested mountains on the border between Tennessee and North Carolina. They are the most visited national park in the United States, with more than 11 million visits a year.',
    stories: [
      ['The sisters who refused to leave', 'When the park was being created, in the 1920s and 1930s, more than 1,000 families had to sell their farms and move away. Five sisters called Walker, who lived in a log house that their family had built in the 1800s, refused to go. They grew their own food and made their own clothes and soap. In the end the government paid them for the land, but let them stay for the rest of their lives. A magazine article in 1946 made them famous, and tourists came to buy fried apple pies from them. The last of them died in 1964, and the house is still standing.'],
    ],
    fits: 'The “smoke” is a blue mist that comes from the trees. The Cherokee people lived here first. In 1838 the government forced most of them to walk to what is now Oklahoma, a journey known as the Trail of Tears, on which thousands died. Some hid in these mountains, and their descendants live next to the park. Logging companies cut down most of the forest in the early 1900s. To buy the land, schoolchildren gave their pennies, and John D. Rockefeller Jr gave five million dollars. The park was opened officially in 1940.',
    listed: 1983, from: 'Park since 1934',
    know: ['About 1,900 black bears live here, and 30 kinds of salamander.'],
  },
  'mammoth-cave': {
    text: 'Mammoth Cave, in the American state of Kentucky, is the longest cave system in the world. More than 420 miles of passages have been explored so far.',
    stories: [
      ['Stephen Bishop, the enslaved explorer', 'In 1838 Stephen Bishop, a slave aged about 17, was sent to Mammoth Cave to work as a guide. Until then nobody had been able to go further than a deep hole called the Bottomless Pit. Bishop put a ladder across it and crawled over. On the other side he found miles of new passages, underground rivers and fish without eyes. In 1842 he drew a map of the cave from memory, and it was used for more than 40 years. Visitors from many countries asked for him as their guide. He was given his freedom in 1856, but died the following year, aged about 37.'],
    ],
    fits: 'People first went into the cave about 5,000 years ago, and later used torches made of cane to look for minerals. During the war of 1812 between the United States and Britain slaves dug up saltpetre there, which is used to make gunpowder. In 1842 a doctor made patients with tuberculosis, a lung disease, live inside, because he hoped that the air would cure them. Several died, and he gave up. The cave became a national park in 1941. In 1972 explorers found that it was connected to another long system next to it.',
    listed: 1981, from: 'Park since 1941',
    know: ['No mammoths were found there. In this name “mammoth” just means very large.'],
  },
  everglades: {
    text: 'The Everglades are a huge wetland at the southern end of Florida, in the United States. Shallow water moves slowly through tall grass towards the sea. The southern part is a national park.',
    stories: [
      ['Marjory Stoneman Douglas', 'Most people used to think that the Everglades were a useless swamp. In 1947 Marjory Stoneman Douglas, a writer from Miami, published a book called The Everglades: River of Grass. She explained that it was really a very wide, slow river, and that people, birds and animals depended on it. In 1969, when she was 79, she started an organisation to stop a huge airport from being built there, and it won. She went on campaigning, in a big hat and thick glasses, until she was over 100. She died in 1998, aged 108, and her ashes were scattered in the park.'],
    ],
    fits: 'The water comes from Lake Okeechobee, to the north. In the 1900s about half of the wetland was drained for farms and towns, and a very large project is now trying to bring more water back. In about 1900 hunters killed huge numbers of egrets, because their feathers were used on women’s hats. The park was opened in 1947. Burmese pythons, which people had kept as pets and then let go, have eaten most of the rabbits, raccoons and other small animals. The Seminole and Miccosukee peoples still live in the area.',
    listed: 1979, from: 'Park since 1947',
    know: ['It is the only place in the world where alligators and crocodiles live side by side in the wild.'],
  },
  'hawaii-volcanoes': {
    text: 'Hawaiʻi Volcanoes National Park is on the largest island of Hawaii, an American state in the Pacific Ocean. It includes Kīlauea and Mauna Loa, two of the most active volcanoes in the world.',
    stories: [
      ['The princess who faced the lava', 'In 1881 lava from the volcano Mauna Loa was flowing slowly towards the town of Hilo. Many Hawaiians had become Christians, but prayers in church did not stop it. Some of them asked Princess Ruth Keʻelikōlani, who still followed the old religion, to help. She travelled from Honolulu to the edge of the lava. There she chanted and offered silk scarves and brandy to Pele, the goddess of volcanoes. According to the story she then slept beside the lava, and by the next morning it had stopped. It came to a halt just outside the town.'],
    ],
    fits: 'The Hawaiian islands were formed one after another. The floor of the Pacific Ocean moves slowly across a very hot place deep in the Earth, and each time a new volcano grows. In 1824 a chief, Kapiʻolani, walked into the crater of Kīlauea without asking Pele’s permission, to show that she now believed only in the Christian God. The national park was created in 1916. In 2018 lava from Kīlauea destroyed about 700 houses outside the park. A new eruption began in December 2024, with fountains of lava that kept starting and stopping, and it was still going on in late 2026.',
    listed: 1987, from: 'Park since 1916',
    know: ['In Hawaiian belief Pele lives in the crater of Kīlauea. Some visitors who took stones home have posted them back, because they thought that it had brought them bad luck.'],
  },
  'canadian-rockies': {
    text: 'The Canadian Rocky Mountain Parks are seven parks next to each other in western Canada, with high mountains, glaciers and bright blue lakes. The best known are the national parks of Banff and Jasper.',
    stories: [
      ['The hot springs that led to the first park', 'In November 1883 three railway workers, Frank McCabe and the brothers William and Tom McCardell, noticed a hole in the ground near Banff. They climbed down a tree trunk and found a cave with a pool of warm water. The Stoney Nakoda people had known about the springs for a long time. The three men hoped to make money from them, but others said that they had been there first. In 1885 the government settled the argument by protecting the springs for everyone. The protected area soon became Canada’s first national park. The railway company built grand hotels there to attract passengers.'],
    ],
    fits: 'The rocks were formed at the bottom of a sea. In 1909 the scientist Charles Walcott found the Burgess Shale, a layer of rock with fossils of soft sea animals about 508 million years old. Some look like nothing alive today, and one had five eyes. When the parks were created, native peoples were no longer allowed to hunt there. In July 2024 a forest fire destroyed about a third of the buildings in the town of Jasper. The glaciers are shrinking quickly. Glacier National Park, further south in the United States, belongs to another World Heritage Site.',
    listed: 1984, from: 'Banff has been a park since 1885',
  },
  'old-quebec': {
    text: 'Old Quebec is the historic centre of Quebec City, in Canada. The French explorer Samuel de Champlain founded it in 1608. It is the only city in the United States or Canada that still has its old walls.',
    stories: [
      ['The King’s Daughters', 'In the 1660s there were far more men than women in New France, as the French part of Canada was called. King Louis XIV wanted the colony to grow. Between 1663 and 1673 he paid for about 800 young women to sail there and marry settlers. Many were poor or were orphans. They were called the King’s Daughters. Each received some clothes, needles and household things, and usually some money when she married. A woman could say no to a man, and many asked first whether he had a house. Most French Canadians today are descended from at least one of them.'],
    ],
    fits: 'The name comes from an Algonquin word that means “where the river becomes narrow”. In September 1759 a British army climbed the cliffs at night and defeated the French in a battle on the Plains of Abraham, just outside the walls. The generals on both sides, James Wolfe and the Marquis de Montcalm, died. France gave up Canada in 1763. In December 1775 the Americans, who had just begun their war for independence, attacked the city in a snowstorm and failed. Most of its people still speak French.',
    listed: 1985, from: 'From 1608',
    know: ['The Château Frontenac, the huge building above the river, looks like a castle but is a hotel, opened in 1893.'],
  },
  'lanse-aux-meadows': {
    text: 'L’Anse aux Meadows is the remains of a small Viking settlement in Newfoundland, in Canada. It proves that people from Europe reached North America almost 500 years before Christopher Columbus.',
    stories: [
      ['How it was found', 'Old Icelandic stories, called sagas, tell how Vikings sailed west from Greenland to a land that they called Vinland. In 1960 a Norwegian explorer, Helge Ingstad, travelled along the coast to look for it, and asked everybody whether they knew of any old ruins. A local man, George Decker, took him to some grassy mounds. Ingstad’s wife, the archaeologist Anne Stine Ingstad, dug there for several years. She found the remains of eight buildings, a bronze pin for a cloak and a tool for spinning wool. They were just like those that Vikings used in Iceland and Greenland.'],
    ],
    fits: 'According to the sagas Leif Erikson was the first to land in Vinland, in about the year 1000. A woman called Gudrid came later with her husband, and their son Snorri is said to have been the first European child born in America. The Vikings fought with the people who lived there, and soon went home. This place was probably a camp where they repaired their ships and spent the winter. Butternuts were found, which do not grow so far north, so they must have travelled further south too.',
    listed: 1978, from: 'About 1,000 years ago',
    know: ['Scientists have shown that wood found there was cut with metal tools in the year 1021.', 'It was one of the first 12 places on the World Heritage list, in 1978.'],
  },
  'chichen-itza': {
    text: 'Chichen Itza was a great city of the Maya people in the Yucatán, in the south-east of Mexico. It is best known for a tall pyramid with steps, called El Castillo. It was at its most powerful between about 800 and 1100.',
    stories: [
      ['The Sacred Cenote', 'A cenote is a deep natural pool in the limestone. The largest one at Chichen Itza is about 60 metres wide. A Spanish bishop, Diego de Landa, wrote in the 1500s that the Maya threw people and precious things into it as gifts to the rain god, Chaac. From 1904 the American consul Edward Thompson, who had bought the land, had the bottom searched with machines and divers. They brought up gold, jade, wood and many human bones, some of them of children. He secretly sent most of the objects to a museum at Harvard University. Some were later given back to Mexico.'],
    ],
    fits: 'The city became important when Maya cities further south, such as Tikal and Palenque, were being abandoned. It has the largest known court for the Maya ball game, which was played with a heavy rubber ball. Carvings there show a player whose head has been cut off. If you clap your hands in front of the pyramid, the echo sounds like the call of a bird, the quetzal. The city lost its power in the 1100s or 1200s, but the Maya did not disappear. Millions of people in Mexico and Guatemala still speak Maya languages.',
    listed: 1988, from: 'About 800 to 1100',
    know: ['In March and September, when day and night are equally long, shadows on the pyramid look like a snake moving down the steps.', 'Each of the four sides has 91 steps. With the platform at the top that makes 365, one for each day of the year.'],
  },
  teotihuacan: {
    text: 'Teotihuacan is a ruined ancient city about 30 miles from Mexico City. It has two enormous pyramids, called the Pyramid of the Sun and the Pyramid of the Moon. In about AD 400 it was one of the largest cities in the world.',
    stories: [
      ['The secret tunnel', 'In 2003 heavy rain opened a hole in the ground in front of a temple decorated with stone snakes’ heads. The archaeologist Sergio Gómez was lowered into it on a rope, and found a tunnel that had been closed for about 1,800 years. It took his team many years to clear it. They found tens of thousands of objects, including jade statues, rubber balls, large shells and the bones of jaguars. The walls had been covered with a shiny mineral, so that they glittered like stars. There was liquid mercury near the end. They had hoped to find the tomb of a king, but have not.'],
    ],
    fits: 'The city was built from about 100 BC onwards. At its largest at least 100,000 people lived there, many of them in large blocks of flats with painted walls. It had influence as far away as the Maya city of Tikal, in Guatemala. In about 550 the main buildings were burned, perhaps by the city’s own people. The Pyramid of the Sun is about 65 metres high, and its base is almost as wide as that of the Great Pyramid in Egypt.',
    listed: 1987, from: 'About 100 BC to AD 550',
    know: ['Nobody knows who built it or what they called it. The Aztecs, who found it in ruins hundreds of years later, gave it its name, which means “the place where the gods were created”.'],
  },
  'mexico-city': {
    text: 'The historic centre of Mexico City was built by the Spanish in the 1500s on top of Tenochtitlan, the capital of the Aztecs. The World Heritage Site also includes the canals and island gardens of Xochimilco, in the south of the city.',
    stories: [
      ['The meeting of Cortés and Moctezuma', 'In November 1519 a Spanish soldier, Hernán Cortés, arrived with several hundred men and many local allies who hated the Aztecs. The Spanish were amazed by the city, which stood on an island in a lake and was larger than most in Europe. The Aztec emperor, Moctezuma, welcomed them and gave them gold. Within days they had made him their prisoner, and he was killed the next year. The Aztecs drove the Spanish out, but smallpox, a disease brought from Europe, killed huge numbers of them. Cortés came back with a much larger army. In August 1521, after a siege of about 75 days, the city was taken and destroyed.'],
    ],
    fits: 'According to legend the Aztecs settled where they saw an eagle sitting on a cactus, with a snake in its beak in later versions. That picture is on the Mexican flag. The Spanish used stones from Aztec temples to build their cathedral. They drained most of the lake, and so the heavy buildings are sinking into the soft ground, which also shakes badly in earthquakes. In 1985 one killed thousands of people. Diego Rivera painted the history of Mexico on the walls of the National Palace.',
    listed: 1987, from: 'From 1325',
    know: ['In 1978 electricity workers who were digging near the cathedral found a huge carved stone, and this led to the discovery of the Aztecs’ main temple.'],
  },
  palenque: {
    text: 'Palenque is a ruined city of the Maya people in the rainforest of southern Mexico. It is not one of the largest Maya cities, but it has some of the finest carvings and buildings.',
    stories: [
      ['The tomb of King Pakal', 'In 1949 the Mexican archaeologist Alberto Ruz noticed that one of the stones in the floor of a temple on top of a pyramid had holes in it. He lifted it and found a staircase filled with rubble. It took his team three years to clear it. In June 1952 they reached a room deep inside the pyramid with a huge carved stone coffin. In it was a man with a mask made of pieces of jade. He was Pakal, who became king in 615, when he was 12, and ruled for 68 years. Until then many people had thought that Maya pyramids were only temples, and not tombs.'],
    ],
    fits: 'The Maya were never one empire. They lived in dozens of cities, each with its own king, which often fought each other. Palenque was most powerful in the 600s and was abandoned after about 800. The carving on Pakal’s coffin shows him between the world of the dead and the sky. In the 1960s and 1970s the Swiss writer Erich von Däniken claimed that it shows him in a spaceship, but experts do not agree. Writing found here helped scholars, from 1973, to work out the history of Maya kings. Most of the city is still covered by forest.',
    listed: 1987, from: 'Mostly 7th century',
  },
  tikal: {
    text: 'Tikal is a ruined city in the rainforest of northern Guatemala. It was one of the largest and most powerful cities of the Maya people. Its tall stone temples stand above the trees, and the highest is about 65 metres.',
    stories: [
      ['The stranger who changed the king', 'A carved stone at Tikal tells how a man whose name means “Fire is Born” arrived in January 378. He seems to have come from Teotihuacan, a powerful city more than 600 miles away in central Mexico. On the same day the king of Tikal died, and he was probably killed. The next year a boy was made king, who was probably the son of the ruler of Teotihuacan. Scholars were not able to understand this story until about 2000. In 562 another Maya city, Calakmul, helped to defeat Tikal. More than 100 years later its king Jasaw Chan Kʼawiil beat Calakmul and made Tikal great again.'],
    ],
    fits: 'At its height, in the 700s, at least 60,000 people may have lived in the city. There is no river near by, so they collected rainwater in large reservoirs. In the 800s there were wars and long droughts, and by about 950 everyone had left. Local people always knew of the ruins, and officials from Guatemala went to see them in 1848. In 2018 scientists used lasers from planes to look through the trees, and found tens of thousands of unknown Maya buildings in the region. Monkeys, toucans and jaguars live in the forest.',
    listed: 1979, from: 'Mostly 200 to 900',
    know: ['The view over the temples was used in the first Star Wars film.'],
  },
  'antigua-guatemala': {
    text: 'Antigua Guatemala is a small city in the mountains of Guatemala. For more than 200 years it was the capital of Spanish Central America. It has colourful houses and ruined churches, with three volcanoes near by.',
    stories: [
      ['The unlucky governor', 'Pedro de Alvarado, the Spaniard who conquered Guatemala, died in 1541 after a horse fell on him. His wife, Beatriz de la Cueva, was full of grief, and is said to have had the palace painted black. On 9 September she was made governor in his place, the only woman to hold such a high office in Spanish America at that time. She signed herself “the unlucky one”. Her time in office lasted less than two days. After heavy rain a huge flow of mud and water came down the volcano above the capital and killed her and hundreds of other people. In 1543 the capital was moved a few miles away to where Antigua is now.'],
    ],
    fits: 'From here Spain ruled a region that stretched from the south of Mexico to Costa Rica. The city had dozens of churches and convents, a university and a printing press. In 1773 earthquakes destroyed much of it, and the government moved to a new capital, now Guatemala City. The poorest people stayed, and nobody had the money to rebuild it, so it still looks much as it did. One of the volcanoes, Fuego, erupts almost all the time. In June 2018 it killed hundreds of people in the villages below.',
    listed: 1979, from: 'From 1543',
    know: ['At Easter processions walk over carpets made of coloured sawdust and flowers.', '“Antigua” means “old” in Spanish.'],
  },
  'belize-reef': {
    text: 'The Belize Barrier Reef is a coral reef about 185 miles long, just off the coast of Belize, in Central America. It is part of a longer reef that is the second largest in the world, after the Great Barrier Reef in Australia.',
    stories: [
      ['Jacques Cousteau and the Great Blue Hole', 'The Great Blue Hole is a deep round hole in the sea about 300 metres across. In 1971 the French underwater explorer Jacques Cousteau brought his ship, the Calypso, to it. His team went down in small submarines, and found huge stalactites, columns of stone that hang from the roof of a cave. They can form only in air, so the hole must once have been a dry cave. This was during the ice ages, when the level of the sea was much lower. When the sea rose the cave filled with water and its roof fell in. Cousteau’s films made it one of the most famous places in the world for diving.'],
    ],
    fits: 'Maya traders travelled along the coast in canoes, in the calm water behind the reef. In the 1600s English pirates hid there. Some of them stayed to cut down trees for dye, and Belize became a British colony, which is why its official language is English. In 2009 the reef was put on the list of World Heritage Sites in danger, partly because mangrove trees were being cut down. Many people campaigned against drilling for oil in the sea. The government banned it, and in 2018 the reef was taken off the list. Manatees, turtles and whale sharks live there.',
    listed: 1996,
  },
  'old-havana': {
    text: 'Old Havana is the historic centre of Havana, the capital of Cuba. The Spanish founded the city in the early 1500s. It has squares, arcades, churches and strong forts that guard the harbour.',
    stories: [
      ['When the British captured Havana', 'In June 1762, during a war between Britain and Spain, a very large British fleet arrived at Havana. The key to the harbour was a fort called El Morro. Its commander, Luis Vicente de Velasco, held out for 44 days. The British then blew up part of the wall and stormed in, and Velasco was fatally wounded. The city surrendered in August. British merchants began to trade there at once, and brought in thousands of slaves. After less than a year Britain gave the city back, and received Florida in exchange. The Spanish then built another huge fort, La Cabaña, so that it could not happen again.'],
    ],
    fits: 'Every year Spanish ships full of gold and silver from America met in Havana, and crossed the Atlantic together for protection against pirates. Later Cuba became rich from sugar grown by slaves. In 1898 an American warship, the Maine, exploded in the harbour. This helped to start a war in which Spain lost Cuba. In January 1959 Fidel Castro, who had led a revolution, entered the city, and Cuba became a Communist country. There was little money for repairs, so many old buildings were not replaced, but some collapsed. Much of the old town has been restored since the 1980s.',
    listed: 1982, from: 'From 1519',
  },
  pitons: {
    text: 'The Pitons are two steep mountains that rise straight out of the sea in Saint Lucia, an island country in the Caribbean. They are called Gros Piton (“big”) and Petit Piton (“small”), and were formed by a volcano.',
    stories: [
      ['The former slaves who fought the British', 'In 1794, during the French Revolution, France ended slavery in its colonies, and Saint Lucia was one of them. The next year Britain was trying to take the island, and the people who had been freed knew that this would make them slaves again. They hid in the forests and hills, some of them around the Pitons, and fought back. The British called them Brigands. One of their leaders is said to have been a woman called Flore Bois Gaillard. For about a year they drove the British off the island. The last of them gave up in about 1797, on condition that they would not be made slaves again.'],
    ],
    fits: 'The Pitons are made of hard lava that pushed up inside an old volcano. Near by, at Sulphur Springs, there are pools of boiling mud. Britain and France fought over the island so often that it changed hands 14 times, and it finally became British in 1814. It became independent in 1979. Derek Walcott, a poet from Saint Lucia who won the Nobel Prize, protested in the 1980s and 1990s against a hotel that was built between the two mountains.',
    listed: 2004, from: 'Formed about 300,000 years ago',
    know: ['Gros Piton is 798 metres high and Petit Piton 743 metres.', 'The triangles on Saint Lucia’s flag stand for them.'],
  },
  'machu-picchu': {
    text: 'Machu Picchu is a ruined Inca town on a high ridge in the Andes mountains of Peru. It was built in the 1400s for the emperor Pachacuti, and abandoned about 100 years later.',
    stories: [
      ['How the world heard about it', 'In July 1911 Hiram Bingham, an American who taught at Yale University, was looking for lost Inca cities. A farmer called Melchor Arteaga told him about ruins on top of a mountain, and led him up. A few families were living there and growing crops on the old terraces, and a young boy showed him round. Local people had always known about it, and a Peruvian, Agustín Lizárraga, had written his name there in 1902. But Bingham’s photographs and articles made it famous. He took thousands of objects to Yale to study them. After a long argument they were returned to Peru about 100 years later.'],
    ],
    fits: 'Pachacuti turned the Incas from a small kingdom into a great empire. Most experts think that this was his country estate, where he and his court went to rest and to worship. About 750 people may have lived there. The stones fit together so well that the walls have survived earthquakes. The Spanish conquered the Incas from 1532, but there is no sign that they ever found it. Hikers can reach it along the Inca Trail, an old stone path through the mountains. The number of visitors each day is limited.',
    listed: 1983, from: 'About 1450',
    know: ['The name means “old mountain” or “old peak” in Quechua, the language of the Incas.'],
  },
  cusco: {
    text: 'Cusco is a city in the Andes mountains of Peru, about 3,400 metres above sea level. It was the capital of the Inca Empire. The Spanish built churches and houses on top of the Inca walls.',
    stories: [
      ['The temple covered in gold', 'The most important temple of the Incas was the Coricancha in Cusco, which was dedicated to the Sun. Its walls were covered with sheets of gold, and in its garden stood life-size plants and animals made of gold and silver. In 1532 the Spanish soldier Francisco Pizarro captured the Inca emperor Atahualpa. The Incas offered a room full of gold to have him set free. Three Spaniards were sent to Cusco to collect it, and pulled the gold off the walls of the temple. It was melted down, and Pizarro had Atahualpa killed anyway. A church was built on top of the temple. When an earthquake damaged the church in 1950, the Inca walls underneath stayed standing.'],
    ],
    fits: 'The Inca Empire stretched for about 2,500 miles, from the south of Colombia to Chile, and was divided into four parts. Roads led from Cusco to each of them. In 1536 the Inca ruler Manco surrounded the city for ten months, but could not win it back. In 1781 another leader, Túpac Amaru II, was executed in the main square after a great rebellion against Spain. The Spanish made Lima, on the coast, the capital of Peru. Today Cusco is where most visitors begin the journey to Machu Picchu.',
    listed: 1983, from: 'From the 13th century',
    know: ['The Incas fitted their stones together without mortar, and so closely that a knife cannot be pushed between them.'],
  },
  nazca: {
    text: 'The Nazca Lines are huge drawings and lines on the ground in the desert of southern Peru. They include a hummingbird, a monkey and a spider. The Nazca people made most of them between about 500 BC and AD 500.',
    stories: [
      ['The woman who protected the lines', 'Maria Reiche was a German mathematician who moved to Peru in 1932. In the 1940s she saw the lines at Nazca, and spent the rest of her life studying them. She lived in a small house near the desert, measured hundreds of lines, and swept them clean with a broom. Some local people thought that she was a witch. She believed that they were a kind of calendar connected with the stars, but most experts today disagree. She persuaded the government to protect them, and paid guards with money from her book. She died in 1998, aged 95, and her house is now a museum.'],
    ],
    fits: 'The lines were made by moving the dark stones on the surface, so that the lighter ground underneath could be seen. They have lasted because there is hardly any rain or wind. The largest animal pictures are hundreds of metres long. Many experts think that people walked along them in ceremonies to ask the gods for water. The Swiss writer Erich von Däniken claimed that they were runways for spaceships, but there is no evidence for that. In 2024 scientists announced that they had found 303 more pictures, by using computers to search photographs taken from the air.',
    listed: 1994, from: 'About 500 BC to AD 500',
    know: ['Most of them can be seen properly only from the air or from a tower.'],
  },
  lima: {
    text: 'Lima is the capital of Peru. The Spanish conqueror Francisco Pizarro founded it in 1535 and called it the City of Kings. Its historic centre has churches, palaces and carved wooden balconies.',
    stories: [
      ['Saint Martin de Porres', 'Martín de Porres was born in Lima in 1579. His father was a Spanish nobleman and his mother was a freed slave of African origin. When he was about 15 he began to work as a servant in a monastery, because the rules did not allow people with African ancestors to become full members. He swept the floors, cut hair and looked after the sick, rich and poor alike. A well-known story says that he persuaded a dog, a cat and a mouse to eat from the same dish. Later the rule was set aside and he was made a full member. He died in 1639, and in 1962 the pope declared him a saint. Pictures usually show him with a broom.'],
    ],
    fits: 'Pizarro wanted his capital near the sea, so that ships could reach it. For about 200 years Lima was the centre of Spanish power in South America, and silver from the mines passed through its port. Pizarro was murdered there in 1541. In July 1821 General José de San Martín declared Peru independent in the main square. The city now has more than ten million people. It lies in a desert and hardly ever has real rain, but from May to November it is often covered in grey fog.',
    listed: 1988, from: 'From 1535',
    know: ['Pizarro is buried in the cathedral.'],
  },
  'chan-chan': {
    text: 'Chan Chan is a ruined city on the north coast of Peru. It was the capital of the Chimú, a people who ruled the coast before the Incas. It was the largest city in the Americas built of mud brick.',
    stories: [
      ['The kings and their palaces', 'According to legend the first king of the Chimú, Taycanamo, came across the sea on a raft made of logs. His descendants ruled for several hundred years. In Chan Chan there are about nine or ten large palaces, each surrounded by high walls. Many experts think that every king built a new one for himself. When he died he was buried in it with his treasures, and the next king had to start again. In about 1470 the Incas conquered the Chimú. They took the last king, Minchançaman, to their capital, Cusco, along with many of the skilled craftsmen who worked with gold and silver.'],
    ],
    fits: 'The city was built from about AD 900, and perhaps 40,000 people lived there. The walls are decorated with patterns of fish, sea birds and nets, because the Chimú depended on the sea. In the dry valley around they dug long canals to water their fields. The Spanish later robbed the royal graves for gold. The walls are made of dried mud, so rain can wash them away. Every few years a warm ocean current called El Niño brings heavy storms, and roofs have been built over parts of the ruins.',
    listed: 1986, from: 'From about 850',
    know: ['It has been on the list of World Heritage Sites in danger since 1986.'],
  },
  galapagos: {
    text: 'The Galápagos are a group of volcanic islands in the Pacific Ocean, about 600 miles from the coast of Ecuador, which owns them. Many of their animals live nowhere else, such as giant tortoises and iguanas that swim in the sea.',
    stories: [
      ['Charles Darwin’s visit', 'The English scientist Charles Darwin was 26 when he arrived in September 1835 on a ship called the Beagle. He spent five weeks looking at the plants, animals and rocks. People told him that they could tell which island a tortoise came from by the shape of its shell. He also collected some small birds. Back in London an expert explained to him that many of these were different kinds of finch, each with a beak suited to its own food. Darwin began to think that they had all developed from the same ancestors. This helped to lead him to his theory of evolution, which he published in 1859.'],
    ],
    fits: 'The islands were never joined to the mainland, so every kind of animal there came from others that had flown, swum or floated across. They then changed over a very long time. In the 1700s and 1800s sailors took more than 100,000 tortoises for food, because they could stay alive on a ship for months. The last tortoise from the island of Pinta, known as Lonesome George, died in 2012. Goats and rats that people had brought did great damage, and have been removed from some islands. Visitors must go with a guide in most places.',
    listed: 1978, from: 'Volcanic islands',
    know: ['They were the first place on the World Heritage list, in 1978.'],
  },
  quito: {
    text: 'Quito is the capital of Ecuador. It lies in the Andes mountains, about 2,850 metres above sea level and close to the equator. It has one of the largest and best-preserved historic centres in Latin America.',
    stories: [
      ['The builder who tricked the devil', 'A legend is told about the great church of San Francisco, which was begun in the 1500s. A local builder called Cantuña had promised to finish it by a certain day. When he saw that he could not, he made a bargain with the devil, who would finish the work in one night in return for his soul. All night long small devils carried stones. But as the Sun rose Cantuña noticed that one stone was still missing. In some versions he had hidden it himself. The work had not been finished, so the devil had to leave without his soul.'],
    ],
    fits: 'Before the Spanish came Quito was an important city of the Inca Empire. In 1534 the Inca general Rumiñahui had it burned, so that the Spanish would not get it, and they built their own city on the same place. Monks from Europe taught local people to paint and carve, and their art became famous all over South America. On 10 August 1809 people here set up one of the first governments in the Spanish colonies that ruled without Spain. In May 1822 General Antonio José de Sucre won the final battle for independence on the side of the volcano Pichincha, above the city.',
    listed: 1978, from: 'From 1534',
    know: ['Quito and Kraków, in Poland, were among the first 12 places on the World Heritage list, in 1978.'],
  },
  cartagena: {
    text: 'Cartagena is a port on the Caribbean coast of Colombia. The Spanish founded it in 1533, and built strong walls and forts around it to protect the gold and silver that they sent home from here.',
    stories: [
      ['Blas de Lezo and the British attack', 'In March 1741 a huge British fleet of about 180 ships, led by Admiral Edward Vernon, came to capture Cartagena. The city had only a few thousand defenders and six warships. One of its commanders was Blas de Lezo, a Spanish admiral who had lost a leg, an eye and the use of an arm in earlier battles. The British were so confident that medals were made in advance that showed him kneeling in front of Vernon. But their attack on the main fort failed, and thousands of them died, most from yellow fever and other diseases. In May they left. Lezo died a few months later.'],
    ],
    fits: 'The English captain Francis Drake had captured the city in 1586, and the Spanish then began to build stronger defences. Cartagena was also one of the main ports where enslaved Africans were sold in Spanish America. A Spanish priest, Peter Claver, spent about 40 years bringing them food and medicine as the ships arrived, and was later made a saint. Slaves who escaped founded a free village near by, San Basilio de Palenque, which still has its own language. The novel Love in the Time of Cholera, by Gabriel García Márquez, is set in a city like this one.',
    listed: 1984, from: 'From 1533',
    know: ['George Washington’s half-brother Lawrence took part in the attack of 1741, and named his home, Mount Vernon, after the admiral.'],
  },
  canaima: {
    text: 'Canaima National Park, in the south-east of Venezuela, is known for its flat-topped mountains, called tepuis. Angel Falls, the highest waterfall in the world, drops 979 metres from one of them.',
    stories: [
      ['How Angel Falls got its name and was measured', 'The falls are named after Jimmie Angel, an American pilot who first saw them from the air in 1933. In October 1937 he landed on top of the mountain to look for gold. His plane sank into the soft ground, and he, his wife and two others had to walk for 11 days to reach help. Nobody knew exactly how high the falls were. In 1949 an American journalist, Ruth Robertson, led an expedition up the river with local guides and an engineer, and they measured them. They found that they were the highest in the world. The Pemón, the people of the area, call the falls Kerepakupai Merú.'],
    ],
    fits: 'The rock of the tepuis is about two billion years old. It was once one large flat area, and rivers slowly cut it into separate mountains. The cliffs are so steep that plants and animals on top have developed on their own. Some of the plants eat insects, because the soil has so little food in it. These mountains gave the British writer Arthur Conan Doyle the idea for The Lost World, a novel about dinosaurs that are still alive on one of them. Illegal gold mining is now damaging the park.',
    listed: 1994,
  },
  iguazu: {
    text: 'The Iguazú Falls are about 275 waterfalls next to each other on the river Iguazú, on the border between Argentina and Brazil. Together they are almost two miles wide.',
    stories: [
      ['The legend of Naipí and Tarobá', 'The Guaraní, who live in this area, tell a story about a great serpent god called M’Boi who lived in the river. Every year he had to be given a girl. One year a beautiful girl called Naipí was chosen, but a young man, Tarobá, loved her, and they escaped together in a canoe. The serpent was furious. He split the river bed open and made the falls. Naipí was turned into a rock at the bottom, and Tarobá into a palm tree at the top. They can see each other but never touch. People say that when a rainbow appears it joins them.'],
    ],
    fits: 'The falls were made by a river flowing over the edge of thick layers of lava. In 1541 the Spanish explorer Álvar Núñez Cabeza de Vaca became the first European to describe them. In the 1600s Catholic priests, the Jesuits, built villages for the Guaraní in the region, and the film The Mission, from 1986, tells a story about them. Most of the waterfalls are in Argentina, and Brazil has the best view of them all together. Near by is the Itaipú dam, one of the largest power stations in the world.',
    listed: 1984,
    know: ['The largest waterfall is called the Devil’s Throat.', 'Eleanor Roosevelt, the wife of an American president, is supposed to have said “Poor Niagara!” when she saw them.'],
    remember: 'Brazil spells it Iguaçu. The name means “big water” in Guaraní.',
  },
  rio: {
    text: 'Rio de Janeiro is a large city in Brazil, between steep green mountains and the sea. Its best-known sights are the statue of Christ the Redeemer, Sugarloaf Mountain and Copacabana beach.',
    stories: [
      ['How Christ the Redeemer was built', 'The statue stands on a mountain called Corcovado, about 700 metres above the city. After the First World War Catholics in Rio were worried that Brazilians were losing their faith, and they collected money for a great statue. A Brazilian engineer, Heitor da Silva Costa, designed it with the French sculptor Paul Landowski, and it was built between 1922 and 1931. The figure is 30 metres tall and made of concrete. It is covered with millions of small pieces of soapstone. Women volunteers glued them on to strips of cloth, and some wrote the names of people they loved on the back. Lightning often strikes it, and in 2014 broke a thumb.'],
    ],
    fits: 'Rio was the capital of Brazil from 1763 to 1960. In 1808 the Portuguese royal family fled there when Napoleon’s army invaded Portugal, so for some years a European empire was ruled from South America. More enslaved Africans arrived at its Valongo wharf than anywhere else in the Americas. Poor people, many of them former slaves, built neighbourhoods called favelas on the hills. Samba music began in their communities, and is the heart of the city’s famous Carnival each year.',
    listed: 2012, from: 'From 1565',
    know: ['The name means “January river”. Portuguese sailors arrived in January 1502 and are said to have thought that the bay was the mouth of a river.'],
  },
  brasilia: {
    text: 'Brasília is the capital of Brazil. It was built on empty land in the middle of the country in less than four years, and opened in 1960. It is famous for its modern white buildings by the architect Oscar Niemeyer.',
    stories: [
      ['The president’s promise', 'For a long time Brazilians had talked about moving the capital away from Rio de Janeiro, on the coast. It was even in the constitution of 1891, but nobody had done it. In 1955 Juscelino Kubitschek was trying to be elected president. At a public meeting a man asked him whether he would really build the new capital, and he said that he would. He won. The planner Lúcio Costa designed a city that looks like an aeroplane from above. Tens of thousands of workers came, many from the poor north-east, and worked day and night. It was opened on 21 April 1960, before his time as president was over.'],
    ],
    fits: 'Most Brazilians lived near the coast, and the government hoped that the new city would bring people and money to the interior. Niemeyer’s best-known buildings there are the cathedral, which looks like a crown, and the parliament, with one dome and one bowl. The city was planned for cars, so distances are long for walkers. The workers who built it were not expected to stay, and many settled in new towns outside. In January 2023 thousands of supporters of the former president Jair Bolsonaro broke into the parliament, the supreme court and the president’s offices.',
    listed: 1987, from: '1956 to 1960',
    know: ['In 1987 it became the first city built in the 1900s to join the World Heritage list.'],
  },
  salvador: {
    text: 'Salvador is a large port in the north-east of Brazil, and was the country’s first capital, from 1549 to 1763. Its old centre, the Pelourinho, has brightly painted houses and churches decorated with gold.',
    stories: [
      ['The Malê revolt', 'In January 1835 several hundred African slaves and former slaves in Salvador rose up to win their freedom. Many of them were Muslims from what is now Nigeria, who were called Malês. They could read and write Arabic, and used this to plan the revolt in secret. They chose the end of Ramadan, the Muslim month of fasting. But somebody told the authorities the night before, and the fighting began too early. Soldiers defeated them within hours, and about 70 rebels were killed. Others were whipped, executed or sent back to Africa. Slavery did not end in Brazil until 1888.'],
    ],
    fits: 'The Portuguese grew sugar in the area, and brought huge numbers of enslaved Africans to work on the farms. Most people in the city today have African ancestors. The religion called Candomblé, which honours African gods, developed here, and so did capoeira, a mixture of fighting and dance with music. The city is on two levels, joined by a public lift. The church of São Francisco has one of the richest gold interiors in Brazil. In February 2025 part of its ceiling fell and killed a visitor.',
    listed: 1985, from: 'From 1549',
    know: ['Pelourinho means “whipping post”. Slaves were punished in public in the square there.'],
  },
  'ouro-preto': {
    text: 'Ouro Preto is a town in the mountains of Brazil that became rich when gold was found there in the 1690s. It has steep cobbled streets and many decorated churches from the 1700s.',
    stories: [
      ['Tiradentes', 'Joaquim José da Silva Xavier was a soldier who also worked as a dentist, so people called him Tiradentes, which means “tooth-puller”. Portugal ruled Brazil, and took a fifth of all the gold. In 1789 he and a group of poets, priests and landowners in the town planned a rebellion for independence. One of them told the governor, and they were all arrested. Tiradentes took the blame himself. The others were sent away to Africa, but he was hanged in Rio de Janeiro on 21 April 1792. His head was put on a pole in the main square of Ouro Preto. He is now a national hero, and 21 April is a public holiday in Brazil.'],
    ],
    fits: 'The name means “black gold”, because the first gold found was covered with a dark mineral. Around 1750 the town had about 80,000 people, and was one of the largest in the Americas. Enslaved Africans did the hard and dangerous work in the mines. The best-known artist here was Aleijadinho, the son of a Portuguese architect and an enslaved African woman. He went on carving statues when a disease had badly damaged his hands. When the gold ran out the town became poor and few new houses were built. In 1897 Belo Horizonte replaced it as the capital of the state.',
    listed: 1980, from: 'From 1698',
    know: ['In 1980 it became the first place in Brazil on the World Heritage list.'],
  },
  potosi: {
    text: 'Potosí is a city in Bolivia, about 4,000 metres above sea level. It stands below a mountain called Cerro Rico, or “rich hill”, which once produced more silver than any other place in the world.',
    stories: [
      ['The mountain that eats men', 'According to tradition a local man, Diego Huallpa, found the silver in 1545. He lit a fire on the mountain to keep warm, and in the morning saw shining metal on the ground. Spain ruled the region, and thousands of people rushed there. By about 1600 Potosí had more than 100,000 inhabitants, and was one of the largest cities in the world. The Spanish forced men from villages all over the Andes to work in the mines, and huge numbers died from accidents, dust and poisonous mercury. People call it “the mountain that eats men”. Miners still work there, and leave gifts of cigarettes and coca leaves for El Tío, the devil who is said to rule underground.'],
    ],
    fits: 'Coins made from this silver were used all over the world. They paid for Spain’s wars, and bought silk and porcelain in China. The mint, where the coins were made, is now a museum. Some people think that the dollar sign comes from the mark on the coins, which combined the letters P, T, S and I. By the 1800s most of the silver had gone, and miners turned to tin. So many tunnels have been dug that the top of the mountain is slowly falling in. For this reason the city was put on the list of World Heritage Sites in danger in 2014.',
    listed: 1987, from: 'From 1545',
    know: ['In Spanish, to say that something is “worth a Potosí” means that it is worth a fortune.'],
  },
  tiwanaku: {
    text: 'Tiwanaku is a ruined city near Lake Titicaca, in Bolivia, about 3,850 metres above sea level. Between about AD 500 and 1000 it was the capital of a people who had great influence in the southern Andes, long before the Incas.',
    stories: [
      ['Evo Morales at the ancient gate', 'On 21 January 2006 Evo Morales stood barefoot among the ruins in a red robe, and priests of the Aymara people gave him a staff to show his power. The next day he became president of Bolivia. He had looked after llamas as a boy, and was the first president of the country who described himself as indigenous, a member of one of the peoples who lived there before the Spanish came. He chose this place because many Bolivians see Tiwanaku as the beginning of their own civilisation. Every year on 21 June large crowds come before dawn to celebrate the Aymara New Year, and hold up their hands to the rising Sun.'],
    ],
    fits: 'Between 10,000 and 20,000 people may have lived in the city. They grew potatoes on raised strips of earth with water between them, which protected the plants from frost at night. The most famous monument is the Gate of the Sun, cut from one block of stone. At Pumapunku, part of the site, the stones were cut very exactly to fit together. The city was abandoned in about 1000, probably because of drought and conflict. The Incas later believed that their god had created the first people here. The Spanish used many of the stones to build churches.',
    listed: 2000, from: 'Mostly AD 500 to 900',
  },
  valparaiso: {
    text: 'Valparaíso is a port on the coast of Chile. Its brightly coloured houses cover steep hills above the harbour, and old lifts on rails, called ascensores, carry people up and down.',
    stories: [
      ['Pablo Neruda’s house', 'The Chilean poet Pablo Neruda, who won the Nobel Prize in 1971, wanted a quiet house in Valparaíso where he could write. He bought one that a builder called Sebastián Collado had left unfinished, and named it La Sebastiana after him. It was opened with a party in 1961. He filled it with things that he had collected, such as old maps and a wooden horse from a merry-go-round. On New Year’s Eve he used to watch the fireworks over the bay. In September 1973 the army overthrew the government, and Neruda died 12 days later. The house was broken into and damaged, and is now a museum.'],
    ],
    fits: 'In the 1800s ships that sailed between Europe and California had to go round the southern tip of South America, and stopped here. Merchants from Britain, Germany and Italy settled in the city. It had the first stock exchange in South America, and its newspaper, El Mercurio, started in 1827, is the oldest in Spanish that is still published. In 1906 an earthquake killed about 3,000 people. After the Panama Canal was opened in 1914 far fewer ships came. Forest fires are a danger in summer, and in February 2024 more than 130 people died in the region.',
    listed: 2003, from: 'Mostly 19th century',
    know: ['The painted walls and stairs of the city are famous for their street art.', 'Chile’s parliament meets here, not in the capital, Santiago.'],
  },
  colonia: {
    text: 'Colonia del Sacramento is a small town in Uruguay, across the wide Río de la Plata from Buenos Aires in Argentina. The Portuguese founded it in 1680, and it is one of the oldest towns in the country.',
    stories: [
      ['The town that kept changing hands', 'In January 1680 Manuel Lobo, the Portuguese governor of Rio de Janeiro, started a town here, directly opposite the Spanish city of Buenos Aires. The Spanish were furious, and captured it that August. The next year they gave it back under a treaty. For almost 100 years after that the two countries fought over it, and it went from one to the other several times. While the Portuguese held it, it was a centre for smuggling. Goods such as cloth and tobacco were taken across the river secretly, so that merchants in Buenos Aires did not have to pay Spanish taxes. In 1777 it became Spanish for good.'],
    ],
    fits: 'In 1494 Spain and Portugal had agreed to divide the new lands between them, but nobody was sure where the border was in this part of South America. After both had lost their colonies, Brazil and Argentina fought over the region. In 1828, with Britain’s help, they agreed that Uruguay should be an independent country. The old town has a stone gate, low houses covered in flowers, and a lighthouse in the ruins of a convent. Many people come from Buenos Aires for the day by ferry.',
    listed: 1995, from: 'From 1680',
    know: ['Its narrow, crooked streets are Portuguese in style. Spanish towns in America were built with straight streets that cross like a grid.'],
  },
  valdes: {
    text: 'Península Valdés is a peninsula on the coast of Patagonia, in the south of Argentina. It is one of the best places in the world to see southern right whales, elephant seals and sea lions.',
    stories: [
      ['Saving the right whales', 'People who hunted whales gave the right whale its name because it was the “right” one to catch. It swims slowly, comes close to the shore, and floats when it is dead. By the 1900s only a few hundred were left in the southern oceans. In 1970 the American scientist Roger Payne came to study those at Valdés. He discovered that he could recognise each whale from the pattern of rough skin on its head, and so could follow the same animals for years. Hunting was banned, and thousands now swim in these waters. They come every year, between about June and December, to give birth and look after their young.'],
    ],
    fits: 'Only a narrow strip of land joins the peninsula to the rest of Argentina. The orcas, or killer whales, have an unusual way of hunting here. They let the waves carry them on to the beach, catch a young sea lion, and wriggle back into the water. Settlers from Wales landed near by in 1865, at what is now the town of Puerto Madryn, and some people in the region still speak Welsh. Magellanic penguins nest on the coast too. In 2023 bird flu killed most of the young elephant seals born that year.',
    listed: 1999,
  },
  'los-glaciares': {
    text: 'Los Glaciares is a national park in Patagonia, in the south of Argentina, with dozens of large glaciers. The best known is the Perito Moreno Glacier, which ends in a wall of ice about 70 metres high in a lake.',
    stories: [
      ['Francisco Moreno, “the expert”', 'Francisco Moreno was an Argentine explorer. In 1877, aged 24, he travelled up the Santa Cruz river to its source, and gave Lake Argentino its name. On a later journey a group of Tehuelche people took him prisoner, and he escaped on a raft. At that time Argentina and Chile were arguing about where the border between them should be. Moreno knew the mountains so well that he became Argentina’s adviser, and people called him Perito, which means “expert”. As a reward he was given land, and in 1903 he gave part of it back to the country as its first national park. He never saw the glacier that is named after him.'],
    ],
    fits: 'The glaciers flow from the Southern Patagonian Ice Field, one of the largest areas of ice in the world outside Antarctica and Greenland. Most of them are getting smaller. For a long time Perito Moreno stayed about the same size, but it has been shrinking quickly since about 2020. In the north of the park is the steep granite peak of Fitz Roy, a great challenge for climbers. It is named after the captain of the Beagle, the ship on which Charles Darwin travelled. Condors, pumas and a rare deer, the huemul, live in the park.',
    listed: 1981,
    know: ['From time to time the Perito Moreno Glacier blocks part of the lake, until the water breaks through the ice with a loud roar.'],
  },
  'great-barrier-reef': {
    text: 'The Great Barrier Reef is the largest coral reef system in the world. It is about 1,400 miles long, and lies off the coast of Queensland, in the north-east of Australia.',
    stories: [
      ['The night when the coral has its young', 'Coral looks like rock or a plant, but it is made by tiny animals that live together in colonies. For a long time nobody knew how most of them reproduced. In the early 1980s a group of young scientists in Townsville, Peter Harrison among them, went diving at night to find out. They discovered that once a year, a few nights after a full moon in late spring, huge numbers of corals release their eggs and sperm at the same time. The water looks as if it is full of pink snow. Today scientists collect some of the eggs, raise young coral in tanks, and put it back on damaged parts of the reef.'],
    ],
    fits: 'The present reef has grown over the last 8,000 years or so, as the sea rose after the last ice age. Aboriginal people had lived on that land before, and some of their stories tell how the water came in. In June 1770 the ship of the British explorer James Cook hit the reef and nearly sank. In the 1960s campaigners, including the poet Judith Wright, stopped plans to mine it and drill for oil. When the sea becomes too warm the coral loses its colour and can die, which is called bleaching. It has happened on a large scale many times since 1998.',
    listed: 1981,
    know: ['It consists of about 2,900 separate reefs.'],
  },
  'sydney-opera-house': {
    text: 'The Sydney Opera House is a concert hall and theatre on the harbour in Sydney, Australia. It is famous for its white roofs, which look like sails or shells. The Danish architect Jørn Utzon designed it.',
    stories: [
      ['The architect who never saw his building finished', 'In January 1957 Jørn Utzon, a Dane aged 38 who was not well known, won a competition to design the opera house. It is said that one of the judges, the American architect Eero Saarinen, found his drawings among those that had already been rejected. Work began in 1959, but nobody knew how to build the curved roofs. After years Utzon had the idea that all the pieces could be cut from the surface of one ball. The cost went up and up. In 1966, after a quarrel with the government about money, he resigned and left Australia. Queen Elizabeth II opened the building in 1973. In 1999 he agreed to advise on changes, but he never went back to see it.'],
    ],
    fits: 'It stands on Bennelong Point, named after Bennelong, an Aboriginal man who learned English and helped the first British settlers to talk with his people. Most of the money came from a public lottery. In 1960 the American singer Paul Robeson sang to the builders during their lunch break, and was the first person to perform there. More than a million white and cream tiles cover the roofs. The Sydney Harbour Bridge, opened in 1932, is close by.',
    listed: 2007, from: '1959 to 1973',
    know: ['It took 14 years to build instead of four, and cost about 14 times as much as planned.'],
  },
  'blue-mountains': {
    text: 'The Greater Blue Mountains are an area of deep valleys, sandstone cliffs and eucalyptus forest, about 40 miles west of Sydney, in Australia.',
    stories: [
      ['The tree that everybody thought had died out', 'In September 1994 a park ranger, David Noble, climbed down into a narrow gorge and saw some tall trees that he did not recognise, with bark that looked like bubbles of chocolate. He took a small branch home. Experts were amazed. Trees like this were known mainly from fossils, and had been thought to have died out millions of years ago. They called it the Wollemi pine. Fewer than 100 adult trees grow in the wild, and the exact place is kept secret. When huge fires burned through the mountains in the summer of 2019 to 2020 firefighters were lowered from helicopters to protect them.'],
    ],
    fits: 'The mountains are really a high, flat area that rivers have cut into deep valleys. They look blue from a distance, which is often explained by tiny drops of oil from the eucalyptus trees in the air. The best-known sight is the Three Sisters, three pillars of rock. In a story that visitors are told, they were girls who were turned to stone to protect them during a battle. The Gundungurra and Darug peoples lived here for thousands of years. British settlers first found a way across in 1813.',
    listed: 2000,
    know: ['About 100 kinds of eucalyptus tree grow here.'],
  },
  uluru: {
    text: 'Uluṟu is a huge red rock in the desert in the middle of Australia. It rises 348 metres above the flat land around it. It is a holy place for the Anangu, the Aboriginal people who own it.',
    stories: [
      ['Why nobody climbs it any more', 'For many years tourists climbed Uluṟu, holding on to a chain. The Anangu did not want this, because the path crosses a place that is important in their religion. They also felt responsible when visitors were hurt, and at least 37 people died on the climb. On 26 October 1985 the Australian government gave the land back to the Anangu, who agreed that it could still be used as a national park. A sign asked people not to climb, but many went on doing so. In 2017 the park’s board decided to ban it. The last climbers came down on 25 October 2019, and the chain was then removed.'],
    ],
    fits: 'The rock is a kind of sandstone, formed from sand that was washed off mountains more than 500 million years ago. Iron in it has rusted and made it red. The Anangu believe that beings who created the world left their marks on it. Kata Tjuṯa, a group of large round rocks about 20 miles away, belongs to the same park. In 1873 the explorer William Gosse called it Ayers Rock, after a politician. In 2017 Aboriginal leaders met here and asked for a permanent voice in Australian politics. The country voted against it in 2023.',
    listed: 1987, from: 'Sandstone, about 550 million years old',
    know: ['The colour of the rock seems to change during the day, and it glows red at sunrise and sunset.'],
    remember: 'It was also called Ayers Rock.',
  },
  kakadu: {
    text: 'Kakadu is Australia’s largest national park, in the north of the country. It has wetlands, rivers, high cliffs and thousands of rock paintings by Aboriginal people.',
    stories: [
      ['Bill Neidjie, who shared his people’s stories', 'Bill Neidjie was an elder of the Bunitj clan, and one of the last people who spoke the Gagudju language. By tradition an elder passes on knowledge only to younger members of his own people. He was afraid that there would soon be nobody left to learn it. So he decided to break the rule and tell some of it to outsiders. His words were published as a book of poems, Kakadu Man, in the 1980s. He explained that people must look after the land, because it looks after them. He helped to have the area made into a national park, and died in 2002.'],
    ],
    fits: 'People have lived in this region for about 65,000 years. That is the age of the oldest tools found at Madjedbebe, a rock shelter surrounded by the park, although some experts think that they are younger. The paintings at Ubirr were made over thousands of years. Some show animals that have died out, some show fish with their bones, and later ones show Europeans with guns. In the 1990s the Mirarr people stopped a new uranium mine from being dug at Jabiluka. Local people divide the year into six seasons.',
    listed: 1981, from: 'Lived in for about 65,000 years',
    know: ['About 10,000 saltwater crocodiles live in the park.', 'Parts of the film Crocodile Dundee were made here.'],
  },
  purnululu: {
    text: 'Purnululu is a national park in the north of Western Australia. It is known for the Bungle Bungles, thousands of sandstone hills shaped like beehives, with orange and black stripes.',
    stories: [
      ['How the Bungle Bungles became famous', 'The Gija and Jaru peoples have known these hills for thousands of years, and later cattle farmers saw them too. But most Australians had never heard of them. In 1983 a television crew was filming Western Australia from the air, and somebody told them about the strange striped hills. When the programme was shown people were astonished that such a place had been almost unknown. Visitors soon began to drive there across the rough country. To protect it the government made it a national park in 1987. In 2003 it became a World Heritage Site.'],
    ],
    fits: 'The rock was made from sand and stones that rivers left about 360 million years ago. Water then cut it into separate hills. The dark stripes are layers that hold more water, so tiny living things called cyanobacteria can grow on their surface. The orange stripes are drier, and iron in them has rusted. Only this thin crust protects the soft stone inside. Between the hills are narrow gorges with palm trees. In the wet season the park is closed, because the roads are flooded.',
    listed: 2003, from: 'Rock about 360 million years old',
    know: ['The name is said to mean “sandstone” in the Gija language.'],
  },
  'wet-tropics': {
    text: 'The Wet Tropics of Queensland are the rainforests on the north-east coast of Australia. They are among the oldest rainforests in the world, and include the Daintree.',
    stories: [
      ['The fight over the road', 'In December 1983 the local council began to build a road through the rainforest at Cape Tribulation, north of the Daintree river. Protesters lay down in front of the bulldozers, climbed trees, and even buried themselves up to the neck. The road was built, but pictures of the protest on television made many Australians care about the forest. The national government asked for it to become a World Heritage Site. The government of Queensland, which wanted logging to go on, tried to prevent it and failed. It was added to the list in 1988, and logging stopped. In 2021 the Daintree national park was given back to its Aboriginal owners, the Eastern Kuku Yalanji people.'],
    ],
    fits: 'About 50 million years ago much of Australia was covered with forest like this, and was still joined to Antarctica. As the continent moved north it became drier, and the rainforest survived only in a few places. It covers a tiny part of Australia, but about a third of the country’s kinds of marsupial live there, including tree kangaroos, which can climb. Some of its plants belong to the oldest families of flowering plants in the world. The gympie-gympie, or stinging tree, has fine hairs that can hurt for months.',
    listed: 1988, from: 'Forest since the age of the dinosaurs',
    know: ['The southern cassowary, a large bird that cannot fly and has a dangerous kick, lives here.', 'In some places the rainforest reaches the coast right beside the Great Barrier Reef.'],
  },
  kgari: {
    text: 'K’gari is an island off the coast of Queensland, in Australia, that was called Fraser Island until 2023. It is the largest sand island in the world, about 76 miles long. Tall rainforest grows on its sand dunes.',
    stories: [
      ['Why the name was changed', 'In 1836 a British ship, the Stirling Castle, was wrecked on the Great Barrier Reef. Some of those on board reached the island in a small boat, including the captain, James Fraser, who died there, and his wife Eliza. The Butchulla people, who lived on the island, took her in until she was rescued. Back in England she told dramatic stories of being treated cruelly by savages, and people paid to hear them. Other survivors said that much of it was not true. Her stories were used as an excuse to treat the Butchulla badly. The island was named after the Frasers. In June 2023, after a long campaign by the Butchulla, it officially got back its own name.'],
    ],
    fits: 'In the Butchulla story K’gari was a spirit who helped to create the land. She loved it so much that she was changed into this beautiful island. Wind and sea have piled up sand here for hundreds of thousands of years. Between the dunes are more than 100 lakes, some with very clear water and white beaches. Trees were cut down for over 100 years, and some of the wood was used in the Suez Canal. Logging ended in 1991. Dingoes, Australia’s wild dogs, live here. They can be dangerous, and visitors must not feed them.',
    listed: 1992,
    know: ['The name means “paradise”.'],
  },
  'shark-bay': {
    text: 'Shark Bay is a large, shallow bay at the most western point of Australia. It has the largest seagrass meadows in the world, and about 10,000 dugongs, sea mammals that graze on them.',
    stories: [
      ['Dirk Hartog’s plate', 'On 25 October 1616 a Dutch captain, Dirk Hartog, landed on an island in Shark Bay. He was on his way to what is now Indonesia, and the wind had carried him too far east. Before he left he had a metal dinner plate beaten flat, had the date and the names of the ship and its officers scratched on it, and nailed it to a post. It is the oldest object known to have been left in Australia by Europeans. In 1697 another Dutch captain, Willem de Vlamingh, found it. He put up a new plate and took the old one away. It is now in the Rijksmuseum in Amsterdam. The island is named after Hartog.'],
    ],
    fits: 'In one part of the bay, Hamelin Pool, the water is about twice as salty as the sea. Stromatolites grow there, which are lumps of rock built very slowly by bacteria. Creatures like these lived on Earth 3.5 billion years ago, and helped to put oxygen in the air. At Monkey Mia wild dolphins come to the beach almost every day. In November 1941 the Australian warship Sydney and the German ship Kormoran sank each other off this coast. All 645 men on the Sydney died, and the wreck was not found until 2008.',
    listed: 1991,
    know: ['One seagrass plant in the bay covers about 77 square miles, and is the largest known plant in the world.'],
  },
  ningaloo: {
    text: 'The Ningaloo Coast is in the north-west of Australia. It has a coral reef about 160 miles long that is so near the beach that people can swim out to it. Whale sharks come here every year.',
    stories: [
      ['The writer who helped to save the reef', 'In about 2000 a company planned to build a large holiday resort with a harbour for boats close to the reef, near a beach where turtles lay their eggs. Tim Winton, one of Australia’s best-known novelists, lives in Western Australia. He usually avoids publicity, but he became a leader of the campaign against it, and gave the money from a book prize to help. Thousands of people wrote letters, and about 15,000 marched through the city of Fremantle. In July 2003 the head of the state’s government announced that the resort would not be built. In 2011 the coast became a World Heritage Site.'],
    ],
    fits: 'The whale shark is the largest fish in the world, and can be longer than a bus. It is harmless to people and eats mainly tiny plants and animals. It arrives in about March, after the coral has released its eggs. Behind the beach are the dry hills of Cape Range. In caves there live blind shrimps and fish, whose closest relatives are on the other side of the world. Shell beads found in the hills are about 32,000 years old. In 2025 unusually warm water killed a large part of the coral in some places.',
    listed: 2011,
  },
  'tasmanian-wilderness': {
    text: 'The Tasmanian Wilderness is a huge area of mountains, rivers, lakes and rainforest. It covers about a fifth of Tasmania, the large island south of the Australian mainland.',
    stories: [
      ['The campaign to save the Franklin river', 'In the late 1970s the government of Tasmania planned to build a dam that would flood the valley of the Franklin, one of the last wild rivers in Australia. Bob Brown, a doctor who had travelled down it on a raft, led the campaign against the plan. From December 1982 protesters blocked the way in small boats, and more than 1,200 people were arrested. A photograph of the misty river by Peter Dombrovskis was printed in newspapers before the national election of March 1983. Bob Hawke, who had promised to stop the dam, won it. In July the High Court, Australia’s highest court, decided by four votes to three that he could. Brown later led the Australian Greens party.'],
    ],
    fits: 'Tasmania was once joined to Antarctica and South America, and some of its trees have relatives in Chile. The Huon pine can live for 3,000 years. In the last ice age people lived in caves here and hunted wallabies. They were the most southerly people in the world at that time. After British settlers came, in 1803, most Aboriginal Tasmanians were killed or died of disease, but their descendants still live on the island. The Overland Track, a walk that takes about six days, starts near Cradle Mountain.',
    listed: 1982,
    know: ['Tasmanian devils and wombats live here.'],
  },
  'royal-exhibition': {
    text: 'The Royal Exhibition Building is a grand hall with a high dome in Melbourne, Australia. It was built in 1880 for an international exhibition. The World Heritage Site also includes the gardens around it.',
    stories: [
      ['The opening of Australia’s first parliament', 'Until 1901 Australia was made up of six separate British colonies. On 1 January that year they joined to become one country. On 9 May about 12,000 people filled the Exhibition Building to watch the Duke of York, who later became King George V, open the first national parliament. Many wore black, because Queen Victoria had died in January. The artist Tom Roberts made sketches and then painted the scene. It took him more than two years, because he included over 250 recognisable faces. The painting is more than five metres long and is known simply as “The Big Picture”.'],
    ],
    fits: 'Melbourne had become very rich after gold was found near by in 1851, and it wanted to show itself to the world. In the 1800s many cities held such exhibitions, where countries displayed their machines, art and products. The first was in London in 1851. The architect was Joseph Reed, and the dome was inspired by that of the cathedral in Florence. The hall was used as a hospital during the great flu epidemic of 1919, and for some sports in the 1956 Olympics. Students still take exams in it.',
    listed: 2004, from: '1880',
    know: ['In 2004 it became the first building in Australia on the World Heritage list.'],
  },
  'lord-howe': {
    text: 'Lord Howe Island is a small green island in the sea about 370 miles east of the Australian mainland. It has two high mountains and the most southerly coral reef in the world. About 400 people live there.',
    stories: [
      ['The insect that came back', 'The Lord Howe Island stick insect is black, cannot fly, and is about as long as a hand. In 1918 a ship called the Makambo ran aground, and rats escaped from it on to the island. They ate the insects, and after a few years there seemed to be none left. In 2001 two scientists went to Ball’s Pyramid, a steep tower of rock that rises from the sea about 14 miles away. They climbed it at night with torches, and found 24 of the insects under one bush. In 2003 two pairs were taken away to breed. Melbourne Zoo has since raised thousands. In 2019 almost all the rats on the island were killed, so that the insects can return one day.'],
    ],
    fits: 'The island is what is left of a volcano that was active about seven million years ago. Nobody lived there until British sailors found it in 1788. The kentia palm, a popular house plant all over the world, comes from here, and the seeds are still sold. The Lord Howe woodhen, a brown bird that cannot fly, was reduced to about 20 or 30 in the 1970s. It was saved by breeding birds in cages and letting them go. Most people travel around the island by bicycle.',
    listed: 1982, from: 'Remains of a volcano',
    know: ['Only 400 tourists may stay on the island at one time.'],
  },
  'te-wahipounamu': {
    text: 'Te Wāhipounamu is the south-western part of New Zealand’s South Island. It includes four national parks, with deep fjords, glaciers, rainforest and Aoraki, or Mount Cook, the country’s highest mountain.',
    stories: [
      ['The Māori story of how greenstone was made', 'Pounamu, or greenstone, is a hard green stone found in the rivers of this area. The Māori people used it for tools, weapons and jewellery. According to the story of the Ngāi Tahu tribe a water monster called Poutini saw a beautiful woman, Waitaiki, while she was bathing, and carried her away. Her husband, Tamaāhua, followed them down the west coast of the South Island. When Poutini saw that he could not escape he turned Waitaiki into greenstone, like himself, and laid her in the Arahura river. The Māori say that this is where the stone comes from.'],
    ],
    fits: 'New Zealand separated from the other southern lands about 80 million years ago. There were no mammals on the land except bats, so several birds lost the ability to fly. One is the kākāpō, a large green parrot that comes out at night. It was close to dying out when a few were found in Fiordland in the 1970s, and more than 200 are alive now, on islands without cats or rats. Almost seven metres of rain fall at Milford Sound in a year. The Fox and Franz Josef glaciers come down close to the rainforest.',
    listed: 1990,
    know: ['The name means “the place of greenstone” in Māori.'],
  },
  tongariro: {
    text: 'Tongariro National Park is in the middle of New Zealand’s North Island. It has three active volcanoes, Tongariro, Ngauruhoe and Ruapehu, which are holy to the Māori people. It was the country’s first national park.',
    stories: [
      ['The chief who gave away the mountains', 'In the 1880s European settlers were buying more and more Māori land. Te Heuheu Tūkino IV was the chief of the Ngāti Tūwharetoa tribe, which owned the mountains, and members of his family were buried there. He was afraid that the holy peaks would be divided up and sold. According to the usual story his son-in-law advised him to give them to Queen Victoria, so that they would be protected for everyone. He did this on 23 September 1887, and it became one of the first national parks in the world. In 1993 it was the first place to be put on the World Heritage list because the landscape is important in people’s religion and culture.'],
    ],
    fits: 'In a Māori story the mountains were once warriors who all loved a smaller mountain called Pīhanga. They fought, Tongariro won, and the others had to move away. On Christmas Eve 1953 a lake in the crater of Ruapehu suddenly burst out. The flood damaged a railway bridge at Tangiwai just before a night train reached it, and 151 people died. Ruapehu last had a large eruption in 1995 and 1996. The Tongariro Alpine Crossing, a walk of about 12 miles, is one of the most popular in the country.',
    listed: 1990, from: 'Park since 1887',
    know: ['Mount Ngauruhoe was used for Mount Doom in the Lord of the Rings films.'],
  },
  'nan-madol': {
    text: 'Nan Madol is a ruined stone city on about 100 small man-made islands. It is on the edge of Pohnpei, an island in the Federated States of Micronesia, in the Pacific Ocean. It was built mostly from about 1200 onwards.',
    stories: [
      ['The two brothers in the legend', 'According to the people of Pohnpei two brothers called Olisihpa and Olosohpa, who were magicians, arrived in a large canoe. They wanted to build an altar to the god of farming. They made the heavy stones fly through the air, in some versions with the help of a dragon. When Olisihpa died Olosohpa married a local woman, and their descendants were a line of rulers called the Saudeleur. The later ones were cruel, and demanded more and more food and work. In the end a warrior called Isokelekel came from another island with 333 men and overthrew the last of them.'],
    ],
    fits: 'The walls are made of long, natural columns of volcanic rock, laid across each other like logs. Some are more than seven metres high. The rulers made the other nobles live here, so that they could watch them. Priests kept a holy eel in a pool and fed it with turtle meat. By the early 1800s nobody lived in the city any more. Mangrove trees and mud are now damaging it, and it has been on the list of World Heritage Sites in danger since 2016, the year when it was added.',
    listed: 2016, from: 'About 1200 to 1500',
    know: ['Canals run between the islands, so it is often called “the Venice of the Pacific”.', 'Nobody knows for certain how the stones were moved. Some weigh many tons.'],
  },
  'rock-islands': {
    text: 'The Rock Islands are hundreds of small limestone islands in Palau, a country in the western Pacific Ocean. They are covered with forest, and many are shaped like mushrooms.',
    stories: [
      ['The lake full of jellyfish', 'About 12,000 years ago the sea rose and filled a hollow inside one of the islands, now called Jellyfish Lake. Jellyfish were cut off from the ocean there. The golden jellyfish in the lake get most of their food from tiny plants, called algae, that live inside their bodies and need sunlight. So every day millions of them swim across the lake, following the Sun, and then back again. Their sting is so weak that people can safely swim among them. In 2016, after a severe drought, almost all of them disappeared, and the lake was closed to visitors. They came back, and it was opened again at the end of 2018.'],
    ],
    fits: 'The islands are old coral reefs that were pushed up out of the sea. Waves and small sea creatures have worn away the rock at the bottom, and this gives them their shape. People lived on them until a few hundred years ago. Men from the island of Yap, about 300 miles away, came here to cut large round discs of stone, which were used as money. In 1944 a terrible battle between American and Japanese soldiers was fought on Peleliu, an island near by. In 2009 Palau was the first country to ban shark fishing in all its waters.',
    listed: 2012,
    know: ['Visitors to Palau have to sign a promise in their passports to protect the islands.'],
  },
  bikini: {
    text: 'Bikini Atoll is a ring of small coral islands in the Marshall Islands, in the Pacific Ocean. The United States tested 23 nuclear bombs there between 1946 and 1958. The people had to leave, and it is still not safe for them to live there.',
    stories: [
      ['The people who had to leave', 'After the Second World War the United States wanted a remote place to test atomic bombs. In February 1946 an American officer, Ben Wyatt, came to talk to the 167 people of Bikini after church on a Sunday. He asked them to leave their islands for a time, “for the good of mankind and to end all world wars”. Their leader, King Juda, agreed. They were taken to another atoll, Rongerik, where there was not enough food, and they almost starved. In the 1970s some families went home, because they had been told that it was safe. But the food that grew there was radioactive, and in 1978 they had to leave again.'],
    ],
    fits: 'The largest test, called Castle Bravo, took place on 1 March 1954. It was about 1,000 times as powerful as the bomb dropped on Hiroshima, and more than twice as strong as the scientists had expected. Radioactive ash fell on people on other islands, and on the crew of a Japanese fishing boat, one of whom died. This gave a Japanese studio the idea for the film Godzilla. Old warships that were sunk in the tests lie at the bottom of the lagoon, and coral and fish have come back.',
    listed: 2010, from: 'Nuclear tests from 1946 to 1958',
    know: ['The bikini swimsuit was named after the atoll. The French designer Louis Réard introduced it in July 1946, a few days after the first test there.'],
  },
  levuka: {
    text: 'Levuka is a small port on the island of Ovalau, in Fiji, a country in the Pacific Ocean. It was Fiji’s first capital. It has a street of old wooden shops and churches between the sea and steep green hills.',
    stories: [
      ['How Fiji became a British colony', 'In the 1800s Fiji was divided between many chiefs. The most powerful was Seru Cakobau, who called himself king of Fiji. In 1849 the house of an American trader burned down, and some of his goods were taken. The United States demanded a large sum of money from Cakobau, which he could not pay. He had other problems too, with rival chiefs and with European settlers who would not obey him. In the end he asked Britain to take over the islands. On 10 October 1874 he and other chiefs signed the agreement at Levuka, and he sent Queen Victoria his favourite war club. A stone marks the place. Fiji remained British until 1970.'],
    ],
    fits: 'European and American traders began to settle here in the 1820s. They sold sandalwood, coconut oil and sea cucumbers, which are a delicacy in China. By about 1870 it was a rough port full of sailors, with dozens of bars and hotels. In 1879 the first ship brought workers from India to grow sugar, and about a third of Fijians today are descended from such workers. In 1882 the capital was moved to Suva, because there was no room for Levuka to grow between the hills and the sea. The town has changed little since then.',
    listed: 2013, from: 'Mostly 19th century',
    know: ['It was Fiji’s first World Heritage Site, in 2013.'],
  },
  'roi-mata': {
    text: 'Chief Roi Mata’s Domain is in Vanuatu, a country of islands in the Pacific Ocean. Roi Mata was a great chief who lived in about 1600. The site is made up of three places: his home, the cave where he died, and his grave.',
    stories: [
      ['The grave that proved an old story true', 'According to tradition Roi Mata ended a long period of war. He called the people together, and said that everyone who had the same symbol, such as the yam or the octopus, was one family and must not fight. He is said to have been poisoned by his brother, and to have died in a cave called Fels. He was buried on a small island, Hat Island, together with many of his followers. In 1967 the French archaeologist José Garanger asked the local people where the grave was, and dug there. He found the skeleton of a man surrounded by about 50 other people. The story had been handed down correctly for more than 350 years.'],
    ],
    fits: 'Some of the men and women in the grave were lying close together in pairs. Many probably went to their deaths willingly, but some may have been buried alive. The men may first have been given kava, a drink that makes people sleepy. Out of respect nobody has lived at Roi Mata’s home, Mangaas, or on Hat Island since then, and no other chief has used his name. People on the island of Efate still follow some of his rules about families. More than 100 languages are spoken in Vanuatu, which has only about 330,000 people.',
    listed: 2008, from: 'About 1600',
    know: ['In 2008 it became Vanuatu’s first World Heritage Site.'],
  },
};
