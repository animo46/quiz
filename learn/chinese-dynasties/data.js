// The Chinese Dynasties learning page: what to say about each dynasty in the quiz (quizzes/chinese-dynasties/data.js),
// by its id.
//
//   text      a short summary, in our own words
//   stories   what happened, each [title, story]
//   fits      what came before and after, and why it mattered
//   capital   its capital, or capitals
//   founder   who began it
//   ended     how it ended
//   know      a fact or two that the stories leave out (optional)
//   remember  a way to remember it, if there's a good one
//
// After a change: npm run check-learn

export const DYNASTIES = {
  xia: {
    text: 'The Xia is the first dynasty in the traditional history of China, about 4,000 years ago. Nobody has ever found any writing from it, so we can’t be sure that it was real.',
    stories: [
      ['Yu stops the floods', 'The Yellow River kept bursting its banks. A man called Gun tried to hold it back with walls, failed, and was put to death. His son, Yu, tried something else, and dug channels to let the water run to the sea. It took him 13 years. He went past his own front door three times, and heard his baby crying, and never went in. As a reward he was made king.'],
      ['The first king to be followed by his son', 'Before Yu, it’s said, kings had chosen the best man to follow them. His son took over from him, and so began the first dynasty. The last of its kings, Jie, was so wicked that he had a lake of wine made, big enough for boats.'],
      ['The ruins of a very old town', 'In 1959 archaeologists found the ruins of a big Bronze Age town at Erlitou, near the Yellow River, with palaces and workshops. It’s from the right place and the right time. Many Chinese scholars believe that it was the Xia capital.'],
    ],
    fits: 'The story sets the pattern that Chinese historians saw ever after: a good man starts a dynasty, a bad one loses it, and heaven gives the job to someone else. Here that was Tang, who founded the Shang.',
    capital: 'Unknown', founder: 'Yu the Great, by tradition', ended: 'Its last king was overthrown by the Shang',
  },
  shang: {
    text: 'The Shang is the first Chinese dynasty that we know was real, because we have its own words, scratched on bones. It lasted for about 500 years.',
    stories: [
      ['Writing on old bones', 'For years Chinese chemists had sold old bones as medicine, ground up. In 1899 a scholar, Wang Yirong, looked at some and saw writing. They led to the last Shang capital, at Anyang. The king’s priests had carved questions on ox bones and turtle shells: would it rain, would the queen have a son, should they go to war? They heated them until they cracked, and read the cracks as answers from his ancestors.'],
      ['Bronze pots and human sacrifice', 'The Shang made magnificent bronze pots, some weighing as much as a car, for feeding the spirits of their dead. They also killed people for them. Hundreds might be buried with a king.'],
      ['The tomb of Fu Hao, a woman general', 'One tomb was found that robbers had missed. It belonged to Fu Hao, a wife of King Wu Ding in about 1200 BC. The bones say that she led 13,000 soldiers. She had 468 bronzes with her, and over 700 pieces of jade.'],
    ],
    fits: 'Many of the signs on the bones can still be read by people who know Chinese, which makes it the oldest writing that’s still in use. In about 1046 BC the Zhou, a people from the west, beat the last Shang king, who set fire to his palace and died in it.',
    capital: 'Several, the last at Yin, now Anyang', founder: 'King Tang', ended: 'Beaten by the Zhou at the Battle of Muye',
  },
  zhou: {
    text: 'The Zhou was the longest of all the Chinese dynasties, at nearly 800 years. Confucius lived in it, when it was falling apart.',
    stories: [
      ['The Mandate of Heaven, or the right to rule', 'The Zhou had overthrown the Shang, and needed to explain why it was right. They said that heaven gives a good ruler the right to rule, and takes it away from a bad one. Floods and famines were signs. Every dynasty after that said the same, and so did every rebel.'],
      ['The king who lit the beacons as a joke', 'The kings gave land to relations, who were to come with soldiers when beacons were lit. In a famous story King You had a wife who never laughed. He lit the beacons as a joke, and she laughed to see the lords rush up. When enemies really came, in 771 BC, nobody did. The kings moved east to Luoyang, and never had much power again.'],
      ['Confucius and other thinkers', 'The lords grew into seven big states that fought all the time. Iron and the crossbow made it worse. Thinkers went from court to court with ideas on how to put things right. Confucius taught respect, duty and learning. By tradition Laozi taught people to go with the flow of nature, and Sun Tzu wrote The Art of War.'],
    ],
    fits: 'The last 250 years or so are called the Warring States. In the end the toughest state, Qin, in the west, swallowed the rest, and in 221 BC made one empire. The ideas of Confucius outlived them all.',
    capital: 'Near Xi’an, then Luoyang', founder: 'King Wu', ended: 'Conquered by the state of Qin',
    remember: 'It’s said “Joe”.',
  },
  qin: {
    text: 'The Qin dynasty lasted only 15 years, but it made China one country. Its ruler called himself the First Emperor, and was buried with an army made of clay.',
    stories: [
      ['One writing, one coin, one country', 'In 221 BC King Zheng of Qin finished off the last of the other states. He was 38. He made everyone use one kind of writing, one coin and one set of weights. Even carts had to be the same width, so that they’d fit the ruts in the roads. He had old walls in the north joined up to keep out horsemen, the first Great Wall. Huge numbers of people died building it.'],
      ['He burns books', 'His rule was that people were bad, and obeyed only out of fear. When scholars kept saying that things had been better in the old days, he had their books burned, and is said to have had 460 of them buried alive.'],
      ['The clay army', 'He was terrified of dying. He sent ships to look for islands where nobody did, and swallowed mercury to live for ever, which may have killed him. In 1974 farmers digging a well found the first of about 8,000 clay soldiers, each with a different face, guarding his tomb. The tomb itself hasn’t been opened.'],
    ],
    fits: 'When he died on a journey in 210 BC, his ministers put carts of fish by his carriage, to hide the smell until they were home. Within four years revolts had brought it all down. But the idea that China should be one country, with one emperor, lasted for over 2,000 years.',
    capital: 'Xianyang, near Xi’an', founder: 'Qin Shi Huang, the First Emperor', ended: 'Revolts, four years after his death',
    remember: 'It’s said “Chin”, and it’s probably where the name China comes from.',
  },
  han: {
    text: 'The Han dynasty ruled for four centuries, at the same time as the Roman Empire. Most Chinese people still call themselves Han.',
    stories: [
      ['A farmer’s son becomes emperor', 'Liu Bang was a village policeman who was taking prisoners to work on the First Emperor’s tomb. Some ran away. He’d be put to death for it, so he let the rest go, and became a rebel. After years of war he was emperor, in 202 BC. He once took a scholar’s hat and urinated in it, but he learned that he needed them.'],
      ['The Silk Road', 'In 138 BC Emperor Wu sent a man called Zhang Qian to the west, to find friends against the Xiongnu, horsemen from the north. He was a prisoner for ten years, and came home with stories of countries that nobody knew. Soon silk was going all the way to Rome, and Buddhism came the other way.'],
      ['Exams and paper', 'Wu made the ideas of Confucius the basis of government, and picked officials for what they knew. A court official, Cai Lun, is said to have made the first good paper, from bark and rags. Zhang Heng built a machine that could detect an earthquake hundreds of miles away.'],
    ],
    fits: 'From AD 9 to 23 an official called Wang Mang took the throne. In the end weak child emperors, floods and a rebellion of peasants in yellow scarves left the generals in charge. In 220 the last emperor was made to give up, and the country split into three.',
    capital: 'Chang’an, now Xi’an, then Luoyang', founder: 'Liu Bang, who was born a peasant', ended: 'Split into three by its generals',
  },
  'three-kingdoms': {
    text: 'After the Han dynasty fell, China split into three kingdoms, Wei, Shu and Wu, which fought each other for 60 years. No other time in Chinese history has so many famous stories.',
    stories: [
      ['Three friends swear to be brothers', 'In the story three strangers met under peach trees and swore to be brothers: Liu Bei, who sold straw shoes but was related to the emperors, Zhang Fei, a hot-headed butcher, and Guan Yu, with his long beard. Liu Bei founded Shu, in the west. Guan Yu is now worshipped as a god of war and loyalty.'],
      ['Cao Cao, the villain of the stories', 'Cao Cao held the north and the last Han emperor. He was a fine poet and a great general, and stories make him a cold-hearted schemer. In 208 he came south with a huge fleet. At the Red Cliffs, Liu Bei and Sun Quan of Wu set fire to it.'],
      ['Zhuge Liang tricks an army', 'Zhuge Liang was Shu’s minister, and the cleverest man of all. Once he was caught in a town with hardly any soldiers. He had the gates opened, and sat on the wall playing music. The enemy general was sure that it was a trap, and left.'],
    ],
    fits: 'Millions died of war and hunger. Wei took Shu in 263. Then Wei’s own generals, the Sima family, took Wei, called it Jin, and conquered Wu in 280. A thousand years later it was all turned into a novel, Romance of the Three Kingdoms, and it’s now a favourite for films and games.',
    capital: 'Luoyang, Chengdu and Jianye, now Nanjing', founder: 'Cao Pi of Wei, Liu Bei of Shu and Sun Quan of Wu', ended: 'United again by the Jin',
  },
  jin: {
    text: 'The Jin dynasty joined China up again after the Three Kingdoms. Within 40 years it had lost the north, and it lived on in the south for another century.',
    stories: [
      ['An emperor who couldn’t rule', 'Sima Yan, the founder, kept so many women that he let goats pull his cart, and slept wherever they stopped. His son may have been disabled. When he was told that the people had no rice, he asked: “Why don’t they eat meat?” Eight princes fought over who should rule for him, for 15 years.'],
      ['The court flees to the south', 'Peoples from the grasslands had been living inside the border, and were used as soldiers. Now they took over. In 311 they sacked the capital, Luoyang, and soon there were a dozen or more short kingdoms in the north. A million or so people fled over the Yangtze, and the court set up again where Nanjing is now.'],
      ['A famous piece of handwriting', 'In 353 the calligrapher Wang Xizhi and his friends sat by a stream, and floated cups of wine to one another. Whoever a cup stopped at had to make up a poem. He wrote the introduction, a little drunk, and it became the most admired piece of handwriting in China.'],
    ],
    fits: 'The south had been a frontier. All those people made it rich, and it has been so ever since. In 420 a general, Liu Yu, pushed the last Jin emperor off the throne. China stayed split for 170 years more. Another Jin dynasty, which had nothing to do with it, ruled the north in the 12th century.',
    capital: 'Luoyang, then Jiankang, now Nanjing', founder: 'Sima Yan', ended: 'Its last emperor gave up the throne to a general',
  },
  'northern-southern': {
    text: 'From 420 to 589 China was divided into a north and a south, each with one dynasty after another. Buddhism spread through both.',
    stories: [
      ['Rulers from the grasslands copy the Chinese', 'The Tuoba, a people from the grasslands, joined the north together as the Northern Wei. In 494 their Emperor Xiaowen moved the capital to Luoyang. He told his nobles to speak Chinese, dress like the Chinese, marry them and take Chinese names. He took the name Yuan himself.'],
      ['Giant Buddhas carved in cliffs', 'In a time of war people looked for comfort in a religion from India. Rulers had thousands of Buddhas carved in cliffs, at Yungang and then Longmen. One at Yungang is 17 metres high. In the south, Emperor Wu of Liang loved it so much that he went off to live in a monastery, and his ministers had to pay a fortune to get him back, more than once.'],
      ['The song of Mulan', 'The song of Mulan comes from the north at about this time. Her father is too old to fight, so she buys a horse, dresses as a man, and serves for 12 years. When her comrades come to visit, they’re amazed to find that she’s a woman.'],
    ],
    fits: 'By the end Chinese people and those from the grasslands had mixed so much that it was hard to tell them apart. The families who would unite the country again, the Sui and the Tang, came from that mixture in the north. Yang Jian, a general there, took the throne in 581, and the south in 589.',
    capital: 'Several in the north, and Jiankang, now Nanjing, in the south', founder: 'Liu Yu in the south', ended: 'United again by the Sui',
  },
  sui: {
    text: 'The Sui dynasty put China back together after more than 300 years. It lasted for less than 40, because it asked too much of its people.',
    stories: [
      ['The first emperor joins China together', 'Yang Jian, or Emperor Wen, was a general who pushed a child emperor off the throne. He cut taxes, wrote fair laws and filled the barns with grain. He was afraid of his wife, who is said to have had a girl killed because he’d noticed her. Once he rode off into the hills in a fury, saying that he was the emperor and could do nothing he liked.'],
      ['His son digs the Grand Canal', 'His son Yang may have murdered him. He had the Grand Canal dug, to carry rice from the south to the north. It took millions of people, women too, and very many died. When it was done he sailed down it in a dragon boat four decks high, pulled by thousands of men.'],
      ['Three failed attacks on Korea', 'Three times he attacked the kingdom of Goguryeo, in Korea. In 612 over a million men set out. A Korean general let 300,000 of them get halfway across a river, and is said to have broken a dam. Fewer than 3,000 came home.'],
    ],
    fits: 'There were revolts everywhere, and in 618 his own guards strangled him. One of his generals, a relation, founded the Tang. It was like the Qin all over again, 800 years on: a short, harsh dynasty did the hard work, and a long golden one had the benefit. The canal is still used, and is the longest in the world.',
    capital: 'Daxing, now Xi’an', founder: 'Yang Jian, or Emperor Wen', ended: 'Revolts, and the murder of the second emperor',
    remember: 'Like the Qin, it was short and harsh, united the country, and was followed by a long golden age.',
  },
  tang: {
    text: 'The Tang dynasty, from 618 to 907, is often called China’s golden age. It was rich, open to foreigners, and full of poets.',
    stories: [
      ['The largest city in the world', 'Chang’an, now Xi’an, was laid out like a chessboard, and was probably the largest city in the world. Persians, Arabs, Japanese and Koreans lived there. You could find mosques, churches and temples, and women played polo. The monk Xuanzang walked to India and back for holy books, and was away for 16 years. He’s the hero of Journey to the West, with Monkey.'],
      ['The only woman to be emperor', 'Wu Zetian came to the palace at 13 as one of the emperor’s many women. She married the next emperor and ruled for him when he was ill, and then through her sons. In 690 she took the throne herself. She’s the only woman who has ever been emperor of China. She had many people killed, and gave jobs to clever men from ordinary families. Her gravestone is blank.'],
      ['An emperor’s love leads to war', 'Emperor Xuanzong was a great ruler until he fell for Yang Guifei. He gave power to her family, and had fresh lychees brought 1,000 miles by fast horse for her. In 755 a general called An Lushan rebelled. As they fled, the emperor’s soldiers wouldn’t go on until she was dead, and he had her strangled.'],
    ],
    fits: 'The war went on for eight years, and millions died or lost their homes. The poet Du Fu wrote about it, and his friend Li Bai, it’s said, drowned trying to hug the moon’s reflection. The Tang never got its strength back, and fell apart in 907.',
    know: ['The oldest printed book with a date is from this time: the Diamond Sutra, of 868.'],
    capital: 'Chang’an, now Xi’an', founder: 'Li Yuan, or Emperor Gaozu', ended: 'A warlord took the throne in 907',
    remember: 'Chinatowns are often called “Tang people’s street” in Chinese.',
  },
  'five-dynasties': {
    text: 'After the Tang fell, China broke up for over 50 years. Five dynasties followed each other in the north, while about ten kingdoms shared the south.',
    stories: [
      ['A bandit becomes emperor', 'Zhu Wen was a bandit in a rebel army who changed sides, and ended up controlling the last Tang emperors. He killed one of them, and in 907 took the throne. Five years later his own son killed him. The five dynasties in the north, Liang, Tang, Jin, Han and Zhou, had 14 emperors in 53 years, nearly all of them generals.'],
      ['A general gives away land in the north', 'In 936 a general asked the Khitan, horsemen from Manchuria, to help him to be emperor. He gave them 16 districts along the Great Wall, with what’s now Beijing, and called their ruler his father, though he was ten years older. China didn’t get them back for more than 400 years.'],
      ['A king who wrote poems', 'The south was more peaceful, and grew rich on tea, silk and trade. Li Yu, the last ruler of the Southern Tang, was a hopeless king and a wonderful poet. At his court a dancer is said to have wrapped her feet in silk, and danced on a golden lotus. Foot-binding, which crippled girls for 1,000 years, may have begun there.'],
    ],
    fits: 'In 960 soldiers put a yellow robe on one more general, Zhao Kuangyin. He founded the Song, and was determined that it wouldn’t happen to him. Li Yu was captured, and was poisoned for a sad poem about home.',
    capital: 'Mostly Kaifeng in the north', founder: 'Zhu Wen, who ended the Tang', ended: 'United again by the Song',
  },
  song: {
    text: 'The Song dynasty, from 960 to 1279, was rich and clever, and weak at war. China was ahead of the whole world in science and trade.',
    stories: [
      ['The first emperor gets rid of his generals', 'Zhao Kuangyin was made emperor by his soldiers. A year later he asked his generals to drink with him. He couldn’t sleep, he said, for fear that one of them would be next. In the morning they all resigned, and he gave them land and money. From then on scholars ran the country, picked by exam, and soldiers were looked down on.'],
      ['Gunpowder, the compass and paper money', 'The Song had gunpowder weapons, the compass, printing with movable type, and the first paper money issued by a government. Kaifeng and Hangzhou had perhaps a million people each, with restaurants, theatres and fire brigades. The number of people in China passed 100 million.'],
      ['An emperor who was a painter loses the north', 'Emperor Huizong was one of the best painters in the country, and paid no attention to the army. In 1127 the Jurchen, from the north-east, took Kaifeng, and marched him and 3,000 of his court away. He died a prisoner. One of his sons set up again in the south. The general Yue Fei was winning the north back when a minister had him killed, and people still spit at that minister’s statue.'],
    ],
    fits: 'The Mongols, who had conquered most of Asia, took over 40 years to beat the Song. In 1279 its last fleet was trapped. A loyal minister took the emperor, who was seven, on his back, and jumped into the sea. Kublai Khan ruled everything.',
    capital: 'Kaifeng, then Hangzhou', founder: 'Zhao Kuangyin, or Emperor Taizu', ended: 'Conquered by Kublai Khan’s Mongols',
  },
  yuan: {
    text: 'The Yuan dynasty was China under the Mongols. Kublai Khan, a grandson of Genghis Khan, was the first outsider to rule the whole country.',
    stories: [
      ['Kublai Khan conquers China', 'Genghis Khan had joined the Mongol tribes together, and conquered everything from China to Persia. Kublai had a Chinese tutor, and wanted to rule China and not only rob it. In 1271 he gave his dynasty a Chinese name, and eight years later beat the last of the Song. He built his capital at Dadu, now Beijing, and had grass from the steppe planted at the palace, to remind his family where they came from.'],
      ['Marco Polo visits', 'A young man from Venice arrived in about 1275 with his father and uncle, and said that he worked for Kublai for 17 years. He told people at home about paper money, black stones that burned, and cities with thousands of bridges. Many didn’t believe him. On his deathbed he said that he hadn’t told half of what he saw.'],
      ['Storms save Japan', 'Kublai attacked Japan twice, in 1274 and 1281. Both times storms wrecked his fleet. The Japanese called them kamikaze, “divine wind”.'],
    ],
    fits: 'The Mongols put themselves first, then other foreigners, and the southern Chinese last. After Kublai there were weak emperors, floods and plague, which may have spread from here to Europe as the Black Death. A peasant rebel, Zhu Yuanzhang, drove them back to the grasslands in 1368.',
    know: ['Coleridge’s poem Kubla Khan is about his summer capital, Shangdu, or Xanadu.'],
    capital: 'Dadu, now Beijing, and Xanadu in summer', founder: 'Kublai Khan', ended: 'A peasant rebellion',
  },
  ming: {
    text: 'The Ming dynasty, from 1368 to 1644, put China under Chinese rulers again. It built the Forbidden City, and most of the Great Wall that we see now.',
    stories: [
      ['A beggar becomes emperor', 'Zhu Yuanzhang’s family starved to death when he was 16. He lived in a monastery, and begged. He joined the rebels against the Mongols, and by 40 was emperor. He was good to peasants and suspicious of everyone else. He had tens of thousands of officials and their families killed, one of them his own prime minister, and never had another.'],
      ['Zheng He’s great ships', 'His son Yongle moved the capital to Beijing. He built the Forbidden City there, with, it’s said, 9,999 rooms. He sent out Zheng He, a Muslim eunuch, with the biggest fleet that the world had seen. In seven voyages between 1405 and 1433 he got as far as Africa, and brought back a giraffe. Then the court decided that it cost too much. The ships were left to rot, 60 years before Columbus.'],
      ['The Great Wall is rebuilt', 'The money went on the Great Wall, now rebuilt in stone and brick, to keep the Mongols out. European traders came by sea, for blue and white porcelain, tea and silk, and paid in silver from America.'],
    ],
    fits: 'In the end there were cold winters, famines, and emperors who hardly came out of their rooms. In 1644 rebels got into Beijing, and the last emperor hanged himself on a hill behind the palace. A Ming general let the Manchus through the wall to help him. The Manchus took the throne for themselves, and ruled China for 268 years.',
    capital: 'Nanjing, then Beijing', founder: 'Zhu Yuanzhang, an orphan who had been a monk', ended: 'Rebels took Beijing, and the last emperor hanged himself',
    know: ['Just 13 of its 16 emperors are buried in the Ming Tombs, outside Beijing.'],
  },
  qing: {
    text: 'The Qing was China’s last dynasty. The Manchus, from the north-east, doubled the size of the country, and then saw it humbled by the West.',
    stories: [
      ['Men have to wear a plait', 'When they took over in 1644 the Manchus made every man shave the front of his head, and wear the rest in a long plait. “Keep your hair and lose your head,” the saying went. Thousands chose to die. But Kangxi, who ruled for 61 years, and his grandson Qianlong were hard-working, learned emperors. They added Tibet, Xinjiang and Taiwan, and by 1800 there were 300 million people.'],
      ['The Opium War with Britain', 'British traders wanted tea, and the Chinese wanted hardly anything in return. So they sold them opium, from India. In 1839 an official, Lin Zexu, had 1,000 tons of it destroyed. Britain sent gunboats, won easily, and took Hong Kong. Other countries came for their share.'],
      ['The Taiping rebellion', 'In 1850 a man who’d failed his exams, Hong Xiuquan, decided that he was the younger brother of Jesus. His Taiping rebels held much of the south for more than ten years. At least 20 million people died.'],
      ['Cixi, who ruled from behind a screen', 'Cixi came to the palace as one of the emperor’s women, and ran China from behind a screen for nearly 50 years. When her nephew, the emperor, tried to change things, she locked him up. In 1900 the Boxers, who thought that no bullet could hurt them, attacked foreigners, and eight countries sent armies to Beijing.'],
    ],
    fits: 'Puyi became emperor in 1908, when he was two, and cried all through the ceremony. “It’ll soon be over,” his father told him. It was. The revolution of 1911 ended more than 2,000 years of emperors. He finished his life as a gardener.',
    capital: 'Beijing', founder: 'The Manchu leader Hong Taiji', ended: 'The revolution of 1911',
    remember: 'It’s said “Ching”.',
  },
  roc: {
    text: 'The Republic of China took over from the last emperor in 1912. It had warlords, a terrible war with Japan and a civil war, and then moved to Taiwan, where it still is.',
    stories: [
      ['Sun Yat-sen and the end of the emperors', 'Sun was a doctor who had been to school in Hawaii and Hong Kong, and had spent 16 years trying to start a revolution. When it came, in 1911, he read about it in a newspaper in Denver. He was the first president for a few weeks, and gave way to a general, Yuan Shikai, who had an army. Yuan tried to make himself emperor, and died. Warlords split the country between them.'],
      ['The Nationalists fight the Communists', 'Sun’s party, the Nationalists, worked with the small Communist Party. In 1927 its new leader, Chiang Kai-shek, turned on the Communists and had thousands killed. In 1934 about 86,000 of them broke out of a trap and walked for a year, up to 6,000 miles. It was called the Long March. Fewer than one in ten finished, and one who did was Mao Zedong.'],
      ['War with Japan', 'Japan took Manchuria in 1931, and attacked the rest in 1937. In Nanjing its soldiers murdered perhaps 200,000 people or more. China held out for eight years, and between 14 and 20 million people died.'],
    ],
    fits: 'When Japan was beaten in 1945, the Nationalists and Communists went back to fighting each other. Prices went mad, and many of Chiang’s people were corrupt. In 1949 he fled to Taiwan with two million others, and the gold and the art of the palace. Taiwan is now a democracy. China says that it’s part of its own country.',
    capital: 'Nanjing for much of the time', founder: 'Sun Yat-sen', ended: 'It lost the mainland to the Communists, and moved to Taiwan',
  },
  prc: {
    text: 'The People’s Republic of China was founded by Mao Zedong and the Communists in 1949. It has gone from terrible hunger to being one of the two biggest economies in the world.',
    stories: [
      ['Mao and the great famine', 'On 1 October 1949 Mao stood on the gate of the Forbidden City and announced the new state. Land was taken from landlords, and perhaps a million or more of them were killed. In 1958 came the Great Leap Forward. Farmers were put in huge communes, and told to make steel in their back yards. Officials lied about the harvests, and the food was taken away. It was probably the worst famine in history, with 30 million dead or more.'],
      ['The Cultural Revolution', 'In 1966 Mao set young people, the Red Guards, on anyone who was against him. They waved a little red book of his sayings. They beat up teachers, smashed temples and informed on their parents. It lasted until he died in 1976.'],
      ['China becomes rich', 'Deng Xiaoping, who had been thrown out twice, said that it didn’t matter if a cat was black or white, as long as it caught mice. He let people farm for themselves and start businesses. From 1980 to 2015 most families were allowed only one child. Hundreds of millions of people stopped being poor, and fishing villages like Shenzhen became giant cities.'],
      ['The killings at Tiananmen Square', 'In 1989 students filled Tiananmen Square, in front of the old palace, to ask for democracy. On the night of 3 June the army came in, and killed hundreds, or perhaps thousands. It can’t be talked about in China.'],
    ],
    fits: 'Hong Kong was given back by Britain in 1997. Xi Jinping has led China since 2012, and has more power than anyone since Mao. Some people see it as another dynasty, with the same capital and the same worry about losing the Mandate of Heaven. Others say that it broke with the past for good.',
    capital: 'Beijing', founder: 'Mao Zedong',
  },
};
