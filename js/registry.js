// Single source of truth for the quizzes shown on the landing screen.
// To add a quiz: create quizzes/<id>/ and add one entry here.
export const QUIZZES = [
  {
    id: 'flags',
    title: 'Flag quiz',
    description: 'Countries, territories, states and provinces',
    icon: '🏳️',
    href: 'quizzes/flags/',
  },
  {
    id: 'monarchs',
    title: 'Kings & queens',
    description: 'Every monarch of England, from 871 AD to present day',
    icon: '👑',
    href: 'quizzes/monarchs/',
  },
];
