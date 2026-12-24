// The Chinese Dynasties learning page: what to say about each dynasty in the quiz (quizzes/chinese-dynasties/data.js),
// by its id.
//
//   text      a short summary, in our own words
//   capital   its capital, or capitals
//   founder   who began it
//   ended     how it ended
//   know      a fact or two worth knowing
//   remember  a way to remember it, if there's a good one
//
// After a change: npm run check-learn

export const DYNASTIES = {
  xia: {
    text: 'The first dynasty in the traditional history of China, said to have ruled along the Yellow River. No writing survives from it, so nobody can be sure it was real.',
    capital: 'Unknown', founder: 'Yu the Great, by tradition', ended: 'Its last king was overthrown by the Shang',
    know: ['Yu is said to have tamed the floods of the Yellow River by digging channels, and to have walked past his own front door three times without going in.', 'The ruins of a large Bronze Age town at Erlitou may be its capital.'],
  },
  shang: {
    text: 'The first Chinese dynasty that we know was real, as its own records have been dug up. Its people made superb bronze pots, and wrote questions to their ancestors on ox bones and turtle shells.',
    capital: 'Several, the last at Yin, now Anyang', founder: 'King Tang', ended: 'Beaten by the Zhou at the Battle of Muye',
    know: ['The oracle bones have the oldest Chinese writing we have. They were heated until they cracked, and the cracks were read as answers.', 'For years people had been grinding the bones up as medicine, until a scholar noticed the writing in 1899.', 'The tomb of Fu Hao, a queen who led armies, was found untouched in 1976.'],
  },
  zhou: {
    text: 'The longest dynasty, at nearly 800 years. Its kings lost control of their lords in the second half, which ended with seven states fighting it out. Those troubled years gave China its great thinkers.',
    capital: 'Near Xi’an, then Luoyang', founder: 'King Wu', ended: 'Conquered by the state of Qin',
    know: ['Confucius lived in this time, and so, by tradition, did Laozi, the founder of Taoism, and Sun Tzu, who wrote The Art of War.', 'It brought in the idea of the Mandate of Heaven: a bad ruler loses the right to rule.', 'Iron, chopsticks and coins all came into use.'],
    remember: 'It’s said “Joe”.',
  },
  qin: {
    text: 'A short dynasty that changed everything. The king of Qin beat all the other states in 221 BC and called himself the First Emperor. He gave China one script, one set of weights and measures, and one coin.',
    capital: 'Xianyang, near Xi’an', founder: 'Qin Shi Huang, the First Emperor', ended: 'Revolts, four years after his death',
    know: ['The Terracotta Army, about 8,000 life-size soldiers, was buried to guard his tomb. Farmers digging a well found it in 1974.', 'He joined up older walls to make the first Great Wall.', 'He is said to have burned books and buried scholars alive.', 'He may have died from taking mercury, which he hoped would make him live for ever.'],
    remember: 'It’s said “Chin”, and it’s probably where the name China comes from.',
  },
  han: {
    text: 'Four centuries of power and wealth, at about the same time as the Roman Empire. The Silk Road opened to the west, and officials began to be chosen for what they knew.',
    capital: 'Chang’an, now Xi’an, then Luoyang', founder: 'Liu Bang, who was born a peasant', ended: 'Split into three by its generals',
    know: ['Most Chinese people still call themselves Han.', 'Paper was invented, and so was a machine to detect earthquakes.', 'It was interrupted from AD 9 to 23, when an official called Wang Mang took the throne.'],
  },
  'three-kingdoms': {
    text: 'Three states, Wei, Shu and Wu, fought over what was left of the Han empire. It was a short and very bloody time, but it became the most famous in Chinese storytelling.',
    capital: 'Luoyang, Chengdu and Jianye, now Nanjing', founder: 'Cao Pi of Wei, Liu Bei of Shu and Sun Quan of Wu', ended: 'United again by the Jin',
    know: ['Romance of the Three Kingdoms, written about a thousand years later, is one of the great Chinese novels.', 'The warlord Cao Cao is its great villain. Zhuge Liang, of Shu, is its cleverest hero.', 'It has been turned into dozens of films and video games.'],
  },
  jin: {
    text: 'The Sima family took over Wei, and then united China again in 280. It lasted only a few decades. Princes fought each other, peoples from the north took over the north, and the court fled south.',
    capital: 'Luoyang, then Jiankang, now Nanjing', founder: 'Sima Yan', ended: 'Its last emperor gave up the throne to a general',
    know: ['Wang Xizhi, often called the greatest Chinese calligrapher, lived in this time.', 'A second, unrelated Jin dynasty ruled northern China from 1115 to 1234.'],
  },
  'northern-southern': {
    text: 'China was split in two for about 170 years. The north was ruled mostly by families from the grasslands, and the south by one short Chinese dynasty after another. Buddhism spread through both.',
    capital: 'Several in the north, and Jiankang, now Nanjing, in the south', founder: 'Liu Yu in the south', ended: 'United again by the Sui',
    know: ['The giant Buddhas in the caves at Yungang and Longmen were begun in the north at this time.', 'The story of Mulan, the girl who takes her father’s place in the army, probably comes from the north in this time.'],
  },
  sui: {
    text: 'A short dynasty that put China back together after more than 300 years. It dug the Grand Canal to join the north and south, but wore out its people with building work and failed wars in Korea.',
    capital: 'Daxing, now Xi’an', founder: 'Yang Jian, or Emperor Wen', ended: 'Revolts, and the murder of the second emperor',
    know: ['The Grand Canal is still the longest in the world, at about 1,800 km.', 'It began the exams for government jobs that went on, on and off, for about 1,300 years.'],
    remember: 'Like the Qin, it was short and harsh, united the country, and was followed by a long golden age.',
  },
  tang: {
    text: 'A golden age, when China was rich, open to the world, and full of poets. Its capital, Chang’an, was probably the largest city on Earth. A huge rebellion in 755 broke its power.',
    capital: 'Chang’an, now Xi’an', founder: 'Li Yuan, or Emperor Gaozu', ended: 'A warlord took the throne in 907',
    know: ['Wu Zetian, the only woman to rule China as emperor, reigned from 690 to 705.', 'Li Bai and Du Fu, the two best loved Chinese poets, both lived in the 8th century.', 'The oldest printed book with a date is from this time: the Diamond Sutra, of 868.'],
    remember: 'Chinatowns are often called “Tang people’s street” in Chinese.',
  },
  'five-dynasties': {
    text: 'About half a century of chaos after the Tang. Five dynasties came and went in the north, one after another, while about ten smaller kingdoms shared out the south.',
    capital: 'Mostly Kaifeng in the north', founder: 'Zhu Wen, who ended the Tang', ended: 'United again by the Song',
    know: ['The five each took the name of an older dynasty: Liang, Tang, Jin, Han and Zhou.', 'Foot-binding, which crippled Chinese girls for a thousand years, may have begun at one of the southern courts.', 'Li Yu, the last ruler of the Southern Tang, was a much better poet than a king.'],
  },
  song: {
    text: 'A rich, clever, crowded China, weak in war but ahead of the world in science and trade. It lost the north to invaders in 1127 and carried on in the south, until the Mongols took everything.',
    capital: 'Kaifeng, then Hangzhou', founder: 'Zhao Kuangyin, or Emperor Taizu', ended: 'Conquered by Kublai Khan’s Mongols',
    know: ['It had the world’s first paper money issued by a government.', 'Movable type was invented here about 400 years before Gutenberg.', 'The last emperor, a boy of seven, drowned in the sea with his minister in 1279.'],
  },
  yuan: {
    text: 'China as part of the Mongol Empire, and the first time that all of it was ruled by outsiders. Kublai Khan, Genghis Khan’s grandson, set up the dynasty and moved the capital to what’s now Beijing.',
    capital: 'Dadu, now Beijing, and Xanadu in summer', founder: 'Kublai Khan', ended: 'A peasant rebellion',
    know: ['Marco Polo said that he spent 17 years here.', 'Coleridge’s poem Kubla Khan is about his summer capital, Shangdu, or Xanadu.', 'Kublai’s two invasions of Japan both failed, partly because of storms, which the Japanese called kamikaze, “divine wind”.'],
  },
  ming: {
    text: 'Chinese rule again, and a time of grand building. Its emperors built the Forbidden City and most of the Great Wall that we see today, and sent huge fleets as far as Africa, before turning their backs on the sea.',
    capital: 'Nanjing, then Beijing', founder: 'Zhu Yuanzhang, an orphan who had been a monk', ended: 'Rebels took Beijing, and the last emperor hanged himself',
    know: ['Zheng He led seven great voyages between 1405 and 1433.', 'It’s famous for its blue and white porcelain.', 'Just 13 of its 16 emperors are buried in the Ming Tombs, outside Beijing.'],
  },
  qing: {
    text: 'The last dynasty, begun by the Manchus from the north-east. It doubled the size of China, but in the 19th century it lost the Opium Wars to Britain, and millions died in the Taiping Rebellion.',
    capital: 'Beijing', founder: 'The Manchu leader Hong Taiji', ended: 'The revolution of 1911',
    know: ['Chinese men had to shave the front of their heads and wear the rest in a long plait, on pain of death.', 'The Empress Dowager Cixi held the real power for nearly 50 years.', 'Puyi was two when he became emperor and six when he gave it up. The film The Last Emperor is about him.', 'Hong Kong was handed to Britain in 1842.'],
    remember: 'It’s said “Ching”.',
  },
  roc: {
    text: 'The revolution of 1911 ended more than 2,000 years of emperors. The republic that followed was torn apart by warlords, then by the Japanese invasion, and then by civil war with the Communists.',
    capital: 'Nanjing for much of the time', founder: 'Sun Yat-sen', ended: 'It lost the mainland to the Communists, and moved to Taiwan',
    know: ['Chiang Kai-shek led it from the late 1920s.', 'Japanese troops killed huge numbers of people in Nanjing in 1937.', 'The Republic of China is still the official name of Taiwan.'],
  },
  prc: {
    text: 'Mao Zedong announced the new Communist state from the gate of the Forbidden City on 1 October 1949. Tens of millions died in the famine that followed his Great Leap Forward. Since the 1980s it has become one of the world’s two largest economies.',
    capital: 'Beijing', founder: 'Mao Zedong',
    know: ['The Cultural Revolution of 1966 to 1976 set students against their teachers and wrecked much of the country’s past.', 'Deng Xiaoping opened the country up to business after Mao’s death.', 'The army killed protesters around Tiananmen Square in 1989.'],
  },
};
