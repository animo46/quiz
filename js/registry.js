// Single source of truth for the quizzes shown on the landing screen.
// An entry is either a quiz ({ id, title, icon, href }) or a category
// ({ id, title, icon, quizzes: [...] }), which opens its own list at ?c=<id>.
// To add a quiz: create quizzes/<id>/ and add one entry here (inside its category).
export const QUIZZES = [
  {
    id: 'flags',
    title: 'Flags',
    icon: '🏳️',
    href: 'quizzes/flags/',
  },
  {
    id: 'map',
    title: 'World Geography',
    icon: '🌍',
    href: 'quizzes/map/',
  },
  {
    id: 'history',
    title: 'History',
    icon: '📜',
    quizzes: [
      {
        id: 'monarchs',
        title: 'Kings and Queens',
        icon: '👑',
        href: 'quizzes/monarchs/',
      },
      {
        id: 'pms',
        title: 'Prime Ministers',
        icon: '🏛️',
        href: 'quizzes/pms/',
      },
      {
        id: 'us-presidents',
        title: 'US Presidents',
        icon: '🦅',
        href: 'quizzes/us-presidents/',
      },
      {
        id: 'scottish-monarchs',
        title: 'Kings and Queens of Scotland',
        icon: '🏴󠁧󠁢󠁳󠁣󠁴󠁿',
        href: 'quizzes/scottish-monarchs/',
      },
      {
        id: 'french-monarchs',
        title: 'Kings of France',
        icon: '⚜️',
        href: 'quizzes/french-monarchs/',
      },
      {
        id: 'roman-emperors',
        title: 'Roman Emperors',
        icon: '⚔️',
        href: 'quizzes/roman-emperors/',
      },
      {
        id: 'chinese-dynasties',
        title: 'Chinese Dynasties',
        icon: '🐉',
        href: 'quizzes/chinese-dynasties/',
      },
    ],
  },
  {
    id: 'sport',
    title: 'Sport',
    icon: '🏟️',
    quizzes: [
      {
        id: 'nfl',
        title: 'NFL Teams',
        icon: '🏈',
        href: 'quizzes/nfl/',
      },
      {
        id: 'premier-league',
        title: 'Premier League Clubs',
        icon: '⚽',
        href: 'quizzes/premier-league/',
      },
      {
        id: 'nba',
        title: 'NBA Teams',
        icon: '🏀',
        href: 'quizzes/nba/',
      },
      {
        id: 'nhl',
        title: 'NHL Teams',
        icon: '🏒',
        href: 'quizzes/nhl/',
      },
      {
        id: 'mlb',
        title: 'MLB Teams',
        icon: '⚾',
        href: 'quizzes/mlb/',
      },
      {
        id: 'world-cup',
        title: 'World Cup Winners',
        icon: '🏆',
        href: 'quizzes/world-cup/',
      },
    ],
  },
  {
    id: 'religion',
    title: 'Religion and Mythology',
    icon: '🕯️',
    quizzes: [
      {
        id: 'greek-gods',
        title: 'Greek Gods',
        icon: '⚡',
        href: 'quizzes/greek-gods/',
      },
      {
        id: 'roman-gods',
        title: 'Roman Gods',
        icon: '🔱',
        href: 'quizzes/roman-gods/',
      },
      {
        id: 'greek-myths',
        title: 'Greek Mythology',
        icon: '🐍',
        href: 'quizzes/greek-myths/',
      },
      {
        id: 'bible-books',
        title: 'Books of the Bible',
        icon: '📖',
        href: 'quizzes/bible-books/',
      },
      {
        id: 'norse-gods',
        title: 'Norse Mythology',
        icon: '🔨',
        href: 'quizzes/norse-gods/',
      },
      {
        id: 'egyptian-gods',
        title: 'Egyptian Gods',
        icon: '☀️',
        href: 'quizzes/egyptian-gods/',
      },
    ],
  },
];

/** Every quiz, categories flattened, each with the id of its category (or null). */
export const ALL_QUIZZES = QUIZZES.flatMap(q => (q.quizzes ? q.quizzes.map(x => ({ ...x, category: q.id })) : [{ ...q, category: null }]));
