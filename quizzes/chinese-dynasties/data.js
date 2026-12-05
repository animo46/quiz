// The dynasties and eras of China, from the Xia to the People's Republic. Dates are the conventional ones
// (the Xia's are traditional; it is known only from later histories). Where dynasties overlap, each
// is dated from its founding.
//
// An entry: { id, name, dates, clue, forms }. The clue is shown under the dates. Old spellings close
// to another dynasty's name (Chin, Ching) start with "=": no spelling slips allowed (js/shared/names.js).

export const PAGES = [
  {
    id: 'ancient', title: 'Ancient China', years: 'c. 2070–221 BC', colour: 'blue',
    about: 'Bronze, oracle bones, Confucius and the Warring States.',
    entries: [
      { id: 'xia', name: 'Xia', dates: 'c. 2070–1600 BC', clue: 'The first, by tradition', forms: ['Xia', 'Hsia'] },
      { id: 'shang', name: 'Shang', dates: 'c. 1600–1046 BC', clue: 'Oracle bones, the first writing', forms: ['Shang', 'Yin'] },
      { id: 'zhou', name: 'Zhou', dates: '1046–256 BC', clue: 'Confucius; the Warring States', forms: ['Zhou', 'Chou', 'Western Zhou', 'Eastern Zhou'] },
    ],
  },
  {
    id: 'early-imperial', title: 'The first empires', years: '221 BC – AD 589', colour: 'red',
    about: 'Unification, the Silk Road, then centuries of division.',
    entries: [
      { id: 'qin', name: 'Qin', dates: '221–206 BC', clue: 'The first emperor; the Terracotta Army', forms: ['Qin', '=Chin', "=Ch'in"] },
      { id: 'han', name: 'Han', dates: '206 BC – AD 220', clue: 'The Silk Road; paper', forms: ['Han', 'Western Han', 'Eastern Han'] },
      { id: 'three-kingdoms', name: 'Three Kingdoms', dates: '220–280', clue: 'Wei, Shu and Wu', forms: ['Three Kingdoms', '3 Kingdoms'] },
      { id: 'jin', name: 'Jin', dates: '266–420', clue: 'Brief reunion under the Sima clan', forms: ['Jin', 'Western Jin', 'Eastern Jin'] },
      { id: 'northern-southern', name: 'Northern and Southern dynasties', dates: '420–589', clue: 'A divided China; Buddhism spreads',
        forms: ['Northern and Southern dynasties', 'Northern and Southern', 'Southern and Northern dynasties', 'Southern and Northern', 'North and South'] },
    ],
  },
  {
    id: 'middle-imperial', title: 'Golden ages', years: '581–1279', colour: 'teal',
    about: 'The Grand Canal, poetry, printing and gunpowder.',
    entries: [
      { id: 'sui', name: 'Sui', dates: '581–618', clue: 'Reunification; the Grand Canal', forms: ['Sui'] },
      { id: 'tang', name: 'Tang', dates: '618–907', clue: 'A golden age of poetry', forms: ['Tang', "T'ang"] },
      { id: 'five-dynasties', name: 'Five Dynasties and Ten Kingdoms', dates: '907–979', clue: 'Division again, north and south',
        forms: ['Five Dynasties and Ten Kingdoms', 'Five Dynasties', '5 Dynasties', 'Five Dynasties Ten Kingdoms'] },
      { id: 'song', name: 'Song', dates: '960–1279', clue: 'Printing, the compass and gunpowder', forms: ['Song', 'Sung', 'Northern Song', 'Southern Song'] },
    ],
  },
  {
    id: 'late-imperial', title: 'The last dynasties', years: '1271–1912', colour: 'yellow',
    about: 'Mongol rule, the Forbidden City and the last emperor.',
    entries: [
      { id: 'yuan', name: 'Yuan', dates: '1271–1368', clue: 'Kublai Khan; Marco Polo', forms: ['Yuan', 'Mongol', 'Mongols'] },
      { id: 'ming', name: 'Ming', dates: '1368–1644', clue: 'The Forbidden City; blue-and-white porcelain', forms: ['Ming'] },
      { id: 'qing', name: 'Qing', dates: '1644–1912', clue: 'Manchu rule; Puyi, the last emperor', forms: ['Qing', '=Ching', "=Ch'ing", 'Manchu'] },
    ],
  },
  {
    id: 'modern', title: 'Modern China', years: '1912–present day', colour: 'pink',
    about: 'Revolution, civil war and the founding of two Chinas.',
    entries: [
      { id: 'roc', name: 'Republic of China', dates: '1912–1949', clue: 'Sun Yat-sen; then on Taiwan', forms: ['Republic of China', 'Republic', 'ROC', 'Chinese Republic'] },
      { id: 'prc', name: 'People’s Republic of China', dates: '1949–', clue: 'Mao Zedong', forms: ["People's Republic of China", "People's Republic", 'PRC', 'Communist China', 'Communists'] },
    ],
  },
];
