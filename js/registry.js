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
    description: 'Every monarch of England, from 871AD to present day',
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
    title: 'Maps',
    description: 'Europe, the Americas, Asia and Oceania: find each country, and name it or its capital',
    icon: '🗺️',
    href: 'quizzes/map/',
  },
];
