// Single source of truth for the quizzes shown on the landing screen.
// To add a quiz: create quizzes/<id>/ and add one entry here.
export const QUIZZES = [
  {
    id: 'flags',
    title: 'Flags',
    description: 'Countries, territories, states and provinces',
    icon: '🏳️',
    href: 'quizzes/flags/',
  },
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
    id: 'map',
    title: 'World Geography',
    description: 'Countries, capitals, states, counties, rivers, mountains, lakes and World Heritage sites',
    icon: '🌍',
    href: 'quizzes/map/',
  },
];
