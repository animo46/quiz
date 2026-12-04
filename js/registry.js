// Single source of truth for the quizzes shown on the landing screen.
// An entry is either a quiz ({ id, title, description, icon, href }) or a category
// ({ id, title, description, icon, quizzes: [...] }), which opens its own list at ?c=<id>.
// To add a quiz: create quizzes/<id>/ and add one entry here (inside its category).
export const QUIZZES = [
  {
    id: 'flags',
    title: 'Flags',
    description: 'Countries, territories, states and provinces',
    icon: '🏳️',
    href: 'quizzes/flags/',
  },
  {
    id: 'map',
    title: 'World Geography',
    description: 'Countries, capitals, states, counties, rivers, mountains, lakes and World Heritage sites',
    icon: '🌍',
    href: 'quizzes/map/',
  },
  {
    id: 'history',
    title: 'History',
    description: 'Kings and queens, prime ministers, presidents, emperors and dynasties',
    icon: '📜',
    quizzes: [
      {
        id: 'monarchs',
        title: 'Kings & queens',
        description: 'Every monarch of England, from AD 871 to present day',
        icon: '👑',
        href: 'quizzes/monarchs/',
      },
      {
        id: 'pms',
        title: 'Prime ministers',
        description: 'Every prime minister of the UK, from 1721 to today',
        icon: '🏛️',
        href: 'quizzes/pms/',
      },
      {
        id: 'us-presidents',
        title: 'US presidents',
        description: 'Every president of the United States, from 1789 to today',
        icon: '🦅',
        href: 'quizzes/us-presidents/',
      },
      {
        id: 'scottish-monarchs',
        title: 'Kings & queens of Scotland',
        description: 'From Kenneth MacAlpin in 843 to the Union of the Crowns',
        icon: '🏴󠁧󠁢󠁳󠁣󠁴󠁿',
        href: 'quizzes/scottish-monarchs/',
      },
      {
        id: 'french-monarchs',
        title: 'Kings of France',
        description: 'From Hugh Capet in 987 to Napoleon III',
        icon: '⚜️',
        href: 'quizzes/french-monarchs/',
      },
      {
        id: 'roman-emperors',
        title: 'Roman emperors',
        description: 'From Augustus to Severus Alexander, 27 BC to AD 235',
        icon: '⚔️',
        href: 'quizzes/roman-emperors/',
      },
      {
        id: 'chinese-dynasties',
        title: 'Chinese dynasties',
        description: 'Four thousand years, from the Xia to the People’s Republic',
        icon: '🐉',
        href: 'quizzes/chinese-dynasties/',
      },
      {
        id: 'henry-viii',
        title: 'Wives of Henry VIII',
        description: 'Divorced, beheaded, died; divorced, beheaded, survived',
        icon: '💍',
        href: 'quizzes/henry-viii/',
      },
    ],
  },
  {
    id: 'sport',
    title: 'Sport',
    description: 'NFL, NBA, NHL and MLB teams, Premier League clubs and World Cup winners',
    icon: '🏟️',
    quizzes: [
      {
        id: 'nfl',
        title: 'NFL teams',
        description: 'All 32, division by division',
        icon: '🏈',
        href: 'quizzes/nfl/',
      },
      {
        id: 'premier-league',
        title: 'Premier League clubs',
        description: 'Every club to play in the Premier League since 1992',
        icon: '⚽',
        href: 'quizzes/premier-league/',
      },
      {
        id: 'nba',
        title: 'NBA teams',
        description: 'All 30, division by division',
        icon: '🏀',
        href: 'quizzes/nba/',
      },
      {
        id: 'nhl',
        title: 'NHL teams',
        description: 'All 32, division by division',
        icon: '🏒',
        href: 'quizzes/nhl/',
      },
      {
        id: 'mlb',
        title: 'MLB teams',
        description: 'All 30, division by division',
        icon: '⚾',
        href: 'quizzes/mlb/',
      },
      {
        id: 'world-cup',
        title: 'World Cup winners',
        description: 'Every men’s World Cup, from 1930 to 2026',
        icon: '🏆',
        href: 'quizzes/world-cup/',
      },
    ],
  },
  {
    id: 'religion',
    title: 'Religion & Mythology',
    description: 'Greek, Roman, Norse and Egyptian gods, Greek myths and the books of the Bible',
    icon: '🕯️',
    quizzes: [
      {
        id: 'greek-gods',
        title: 'Greek gods',
        description: 'The Olympians, the Titans and the rest of the pantheon',
        icon: '⚡',
        href: 'quizzes/greek-gods/',
      },
      {
        id: 'roman-gods',
        title: 'Roman gods',
        description: 'The twelve great gods of Rome, and many more',
        icon: '🔱',
        href: 'quizzes/roman-gods/',
      },
      {
        id: 'greek-myths',
        title: 'Greek mythology',
        description: 'Heroes, monsters, tragic mortals and the Trojan War',
        icon: '🐍',
        href: 'quizzes/greek-myths/',
      },
      {
        id: 'bible-books',
        title: 'Books of the Bible',
        description: 'All 66 books, in order',
        icon: '📖',
        href: 'quizzes/bible-books/',
      },
      {
        id: 'norse-gods',
        title: 'Norse mythology',
        description: 'The gods of Asgard, and the creatures and worlds around them',
        icon: '🔨',
        href: 'quizzes/norse-gods/',
      },
      {
        id: 'egyptian-gods',
        title: 'Egyptian gods',
        description: 'The gods and goddesses of ancient Egypt',
        icon: '☀️',
        href: 'quizzes/egyptian-gods/',
      },
    ],
  },
];

/** Every quiz, categories flattened, each with the id of its category (or null). */
export const ALL_QUIZZES = QUIZZES.flatMap(q => (q.quizzes ? q.quizzes.map(x => ({ ...x, category: q.id })) : [{ ...q, category: null }]));
