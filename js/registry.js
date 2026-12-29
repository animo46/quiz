// Single source of truth for the quizzes shown on the landing screen.
// An entry is either a quiz ({ id, title, href, optional tag such as 'Beta', optional hard: true if it has a Hard Mode (and veryHard: true for a Very Hard Mode), optional banner: true for a one-off shown
// as a banner above the cards, or 'monthly' for Quiz of the Month's banner at the turn of each month }) or a category ({ id, title, quizzes: [...] }), which
// opens its own list at ?c=<id>. Top-level entries have a colour, used across their pages (js/shared/theme.js).
// To add a quiz: create quizzes/<id>/ and add one entry here (inside its category).
export const QUIZZES = [
  {
    id: 'flags',
    colour: '#ff614a',
    title: 'Flags',
    href: 'quizzes/flags/',
  },
  {
    id: 'map',
    colour: '#0abbee',
    title: 'World Geography',
    href: 'quizzes/map/',
  },
  {
    id: 'history',
    colour: '#ffdc1a',
    title: 'History',
    quizzes: [
      {
        id: 'monarchs',
        title: 'Kings and Queens of England',
        href: 'quizzes/monarchs/',
        hard: true,
        veryHard: true,
      },
      {
        id: 'pms',
        title: 'Prime Ministers of Great Britain',
        href: 'quizzes/pms/',
        hard: true,
      },
      {
        id: 'us-presidents',
        title: 'US Presidents',
        href: 'quizzes/us-presidents/',
        hard: true,
      },
      {
        id: 'scottish-monarchs',
        title: 'Kings and Queens of Scotland',
        href: 'quizzes/scottish-monarchs/',
        hard: true,
      },
      {
        id: 'french-monarchs',
        title: 'Kings of France',
        href: 'quizzes/french-monarchs/',
        hard: true,
      },
      {
        id: 'roman-emperors',
        title: 'Roman Emperors',
        href: 'quizzes/roman-emperors/',
        hard: true,
      },
      {
        id: 'chinese-dynasties',
        title: 'Chinese Dynasties',
        href: 'quizzes/chinese-dynasties/',
      },
      {
        id: 'battles',
        title: 'Famous Battles',
        href: 'quizzes/battles/',
      },
    ],
  },
  {
    id: 'sport',
    colour: '#02c245',
    title: 'Sport',
    quizzes: [
      {
        id: 'nfl',
        title: 'NFL Teams',
        href: 'quizzes/nfl/',
      },
      {
        id: 'premier-league',
        title: 'Premier League Clubs',
        href: 'quizzes/premier-league/',
      },
      {
        id: 'nba',
        title: 'NBA Teams',
        href: 'quizzes/nba/',
      },
      {
        id: 'nhl',
        title: 'NHL Teams',
        href: 'quizzes/nhl/',
      },
      {
        id: 'mlb',
        title: 'MLB Teams',
        href: 'quizzes/mlb/',
      },
      {
        id: 'world-cup',
        title: 'World Cup Winners',
        href: 'quizzes/world-cup/',
      },
    ],
  },
  {
    id: 'religion',
    colour: '#c9b6ff',
    title: 'Religion and Mythology',
    quizzes: [
      {
        id: 'greek-gods',
        title: 'Greek Gods',
        href: 'quizzes/greek-gods/',
      },
      {
        id: 'roman-gods',
        title: 'Roman Gods',
        href: 'quizzes/roman-gods/',
      },
      {
        id: 'greek-myths',
        title: 'Greek Mythology',
        href: 'quizzes/greek-myths/',
      },
      {
        id: 'bible-books',
        title: 'Books of the Bible',
        href: 'quizzes/bible-books/',
      },
      {
        id: 'norse-gods',
        title: 'Norse Mythology',
        href: 'quizzes/norse-gods/',
      },
      {
        id: 'egyptian-gods',
        title: 'Egyptian Gods',
        href: 'quizzes/egyptian-gods/',
      },
    ],
  },
  {
    id: 'science',
    colour: '#b9e334',
    title: 'Science and Nature',
    quizzes: [
      {
        id: 'periodic-table',
        title: 'Periodic Table',
        href: 'quizzes/periodic-table/',
      },
      {
        id: 'planets-and-moons',
        title: 'Planets and Moons',
        href: 'quizzes/planets-and-moons/',
      },
      {
        id: 'bones',
        title: 'Bones of the Body',
        href: 'quizzes/bones/',
      },
      {
        id: 'birds',
        title: 'Name the Bird',
        href: 'quizzes/birds/',
      },
      {
        id: 'fish',
        title: 'Name the Fish',
        href: 'quizzes/fish/',
      },
      {
        id: 'plants',
        title: 'Name the Plant',
        href: 'quizzes/plants/',
      },
      {
        id: 'discoveries',
        title: 'Great Discoveries',
        href: 'quizzes/discoveries/',
      },
      {
        id: 'space-missions',
        title: 'Space Missions',
        href: 'quizzes/space-missions/',
      },
      {
        id: 'units',
        title: 'Units of Measurement',
        href: 'quizzes/units/',
      },
    ],
  },
  {
    id: 'entertainment',
    colour: '#d65cff',
    title: 'Entertainment',
    quizzes: [
      {
        id: 'films',
        title: 'Name the Film',
        href: 'quizzes/films/',
      },
      {
        id: 'tv-shows',
        title: 'Name the TV Show',
        href: 'quizzes/tv-shows/',
      },
      {
        id: 'best-pictures',
        title: 'Best Picture Winners',
        href: 'quizzes/best-pictures/',
      },
      {
        id: 'directors',
        title: 'Film Directors',
        href: 'quizzes/directors/',
      },
      {
        id: 'roles',
        title: 'Famous Roles',
        href: 'quizzes/roles/',
      },
      {
        id: 'bond-films',
        title: 'Bond Films',
        href: 'quizzes/bond-films/',
      },
    ],
  },
  {
    id: 'arts',
    colour: '#8c98ff',
    title: 'Arts and Culture',
    quizzes: [
      {
        id: 'shakespeare',
        title: 'Shakespeare’s Plays',
        href: 'quizzes/shakespeare/',
      },
      {
        id: 'artworks',
        title: 'Famous Artworks',
        href: 'quizzes/artworks/',
      },
      {
        id: 'novels',
        title: 'Classic Novels',
        href: 'quizzes/novels/',
      },
    ],
  },
  {
    id: 'music',
    colour: '#ff6ad5',
    title: 'Music',
    quizzes: [
      {
        id: 'first-lines',
        title: 'First Lines',
        href: 'quizzes/first-lines/',
      },
      {
        id: 'composers',
        title: 'Great Composers',
        href: 'quizzes/composers/',
      },
      {
        id: 'tunes',
        title: 'Name the Tune',
        href: 'quizzes/tunes/',
      },
      {
        id: 'operas',
        title: 'Operas',
        href: 'quizzes/operas/',
      },
      {
        id: 'albums',
        title: 'Classic Albums',
        href: 'quizzes/albums/',
      },
      {
        id: 'instruments',
        title: 'Instruments of the Orchestra',
        href: 'quizzes/instruments/',
      },
    ],
  },
  {
    id: 'words',
    colour: '#7ee0b0',
    title: 'Words and Ideas',
    quizzes: [
      {
        id: 'word-origins',
        title: 'Word Origins',
        href: 'quizzes/word-origins/',
      },
      {
        id: 'latin-phrases',
        title: 'Latin Phrases',
        href: 'quizzes/latin-phrases/',
      },
      {
        id: 'collective-nouns',
        title: 'Collective Nouns',
        href: 'quizzes/collective-nouns/',
      },
      {
        id: 'ologies',
        title: 'Ologies',
        href: 'quizzes/ologies/',
      },
      {
        id: 'philosophers',
        title: 'Great Philosophers',
        href: 'quizzes/philosophers/',
      },
      {
        id: 'political-thinkers',
        title: 'Political Thinkers',
        href: 'quizzes/political-thinkers/',
      },
      {
        id: 'economists',
        title: 'Great Economists',
        href: 'quizzes/economists/',
      },
      {
        id: 'isms',
        title: 'Isms',
        href: 'quizzes/isms/',
      },
    ],
  },
  {
    id: 'overland',
    colour: '#e8c79a',
    title: 'Overland',
    href: 'quizzes/overland/',
  },
  {
    id: 'five-clues',
    colour: '#9fb3c8',
    title: 'The Daily Five',
    href: 'quizzes/five-clues/',
    tag: 'Beta',
  },
  {
    id: 'quiz-of-the-year',
    colour: '#3dd6c6',
    title: 'Quiz of the Year 2026',
    href: 'quizzes/quiz-of-the-year/',
    // A one-off: shown as a banner at the top of the home page, not in the list of cards
    banner: true,
  },
  {
    id: 'quiz-of-the-month',
    colour: '#ffa53d',
    title: 'Quiz of the Month',
    href: 'quizzes/quiz-of-the-month/',
    // A banner for the last 3 days of each month and the first 3 of the next, once that month's quiz is written
    // (quizzes/quiz-of-the-month/when.js); never a card
    banner: 'monthly',
  },
  {
    id: 'wiki-guesser',
    colour: '#ff8ccf',
    title: 'Wiki Guesser',
    href: 'quizzes/wiki-guesser/',
    tag: 'Beta',
  },
];

/** Every quiz, categories flattened, each with the id of its category (or null). */
export const ALL_QUIZZES = QUIZZES.flatMap(q => (q.quizzes ? q.quizzes.map(x => ({ ...x, category: q.id })) : [{ ...q, category: null }]));
