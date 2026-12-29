// Great philosophers, in the order they were born within each period. The clue is the idea or book they're best
// known for; the line underneath is where they were from and when they lived. The political thinkers (Hobbes, Locke,
// Rousseau, Marx…) have a quiz of their own.
//
// An entry: item(shown name, clue, from and dates, other accepted answers). The surname is always enough.
import { item } from '../../js/shared/clues.js';

export const PAGES = [
  {
    id: 'ancient', title: 'The ancient world', years: 'To about AD 200', colour: 'sand',
    entries: [
      item('Thales', 'The first Greek philosopher: everything is made of water', 'Greek, about 626 to 548 BC', ['Thales of Miletus']),
      item('Confucius', 'The Analects: respect your elders, your rulers and the old rites', 'Chinese, 551 to 479 BC', ['Kong Fuzi', 'Kongzi']),
      item('Laozi', 'The Tao Te Ching, the book of the Way', 'Chinese, traditionally 6th century BC', ['Lao Tzu', 'Lao Tse', 'Lao-tzu', 'Lao Zi']),
      item('Heraclitus', 'You can’t step into the same river twice', 'Greek, about 540 to 480 BC'),
      item('Socrates', 'Wrote nothing down, questioned everyone, and was made to drink hemlock', 'Greek, about 470 to 399 BC'),
      item('Plato', 'The Republic, and prisoners watching shadows on the wall of a cave', 'Greek, about 428 to 348 BC'),
      item('Diogenes', 'Lived in a large jar, and told Alexander the Great to stand out of his light', 'Greek, about 412 to 323 BC', ['Diogenes the Cynic', 'Diogenes of Sinope']),
      item('Aristotle', 'Tutor to Alexander the Great; logic, ethics, and the golden mean', 'Greek, 384 to 322 BC'),
      item('Epicurus', 'Pleasure, meaning freedom from pain and fear, is the aim of life', 'Greek, 341 to 270 BC'),
      item('Zeno of Citium', 'Founded the Stoics, teaching from a painted porch in Athens', 'Greek, from Cyprus, about 334 to 262 BC', ['Zeno']),
      item('Marcus Aurelius', 'Meditations, written on campaign by an emperor', 'Roman, AD 121 to 180', ['Aurelius']),
    ],
  },
  {
    id: 'medieval', title: 'Faith and reason', years: 'About 350 to 1500', colour: 'red',
    entries: [
      item('Augustine of Hippo', 'Confessions, and The City of God', 'Roman North African, 354 to 430', ['Augustine', 'Saint Augustine', 'St Augustine']),
      item('Avicenna', 'The Canon of Medicine, and a man floating in the air, aware of himself', 'Persian, about 980 to 1037', ['Ibn Sina']),
      item('Averroes', 'Known in Europe simply as the Commentator, on Aristotle', 'Andalusian, 1126 to 1198', ['Ibn Rushd', 'Averroës']),
      item('Maimonides', 'The Guide for the Perplexed', 'Jewish, from Córdoba, 1138 to 1204', ['Moses Maimonides', 'Rambam']),
      item('Thomas Aquinas', 'Five ways to prove that God exists', 'Italian, 1225 to 1274', ['Aquinas', 'Saint Thomas Aquinas', 'St Thomas Aquinas']),
      item('William of Ockham', 'A razor: don’t assume more than you need to', 'English, about 1287 to 1347', ['Ockham', 'Occam', 'William of Occam']),
      item('Erasmus', 'In Praise of Folly', 'Dutch, 1466 to 1536', ['Desiderius Erasmus', 'Erasmus of Rotterdam']),
    ],
  },
  {
    id: 'reason', title: 'The age of reason', years: 'About 1550 to 1800', colour: 'blue',
    entries: [
      item('Francis Bacon', 'Knowledge comes from experiment and observation; said to have died after stuffing a chicken with snow', 'English, 1561 to 1626', ['Bacon']),
      item('René Descartes', 'I think, therefore I am', 'French, 1596 to 1650', ['Descartes', 'Rene Descartes']),
      item('Blaise Pascal', 'A wager: it’s safer to bet that God exists', 'French, 1623 to 1662', ['Pascal']),
      item('Baruch Spinoza', 'God and nature are one and the same; ground lenses for a living', 'Dutch, 1632 to 1677', ['Spinoza', 'Benedict de Spinoza']),
      item('Gottfried Leibniz', 'This is the best of all possible worlds; invented calculus at the same time as Newton', 'German, 1646 to 1716', ['Leibniz', 'Leibnitz']),
      item('George Berkeley', 'To be is to be perceived; a Californian city is named after him', 'Irish, 1685 to 1753', ['Berkeley', 'Bishop Berkeley']),
      item('Voltaire', 'Candide: “we must cultivate our garden”', 'French, 1694 to 1778', ['François-Marie Arouet', 'Arouet']),
      item('David Hume', 'The sun rising every day so far doesn’t prove it will rise tomorrow', 'Scottish, 1711 to 1776', ['Hume']),
      item('Immanuel Kant', 'Critique of Pure Reason, and the categorical imperative', 'German, 1724 to 1804', ['Kant', 'Emmanuel Kant']),
      item('Jeremy Bentham', 'The greatest happiness of the greatest number; his skeleton sits in a cabinet at University College London', 'English, 1748 to 1832', ['Bentham']),
    ],
  },
  {
    id: 'nineteenth', title: 'The 19th century', years: 'About 1800 to 1900', colour: 'yellow',
    entries: [
      item('Georg Hegel', 'The Phenomenology of Spirit; history as the unfolding of reason', 'German, 1770 to 1831', ['Hegel', 'Georg Wilhelm Friedrich Hegel', 'GWF Hegel']),
      item('Arthur Schopenhauer', 'The World as Will and Representation: life swings between pain and boredom', 'German, 1788 to 1860', ['Schopenhauer']),
      item('Ralph Waldo Emerson', 'Self-Reliance, and the Transcendentalists of New England', 'American, 1803 to 1882', ['Emerson', 'Waldo Emerson']),
      item('Søren Kierkegaard', 'Fear and Trembling, and the leap of faith', 'Danish, 1813 to 1855', ['Kierkegaard', 'Soren Kierkegaard']),
      item('Henry David Thoreau', 'Walden, two years in a hut by a pond', 'American, 1817 to 1862', ['Thoreau']),
      item('William James', 'Pragmatism, and the stream of consciousness', 'American, 1842 to 1910; brother of a novelist', ['James']),
      item('Friedrich Nietzsche', 'Thus Spoke Zarathustra, and the superman', 'German, 1844 to 1900', ['Nietzsche', 'Nietzche']),
    ],
  },
  {
    id: 'modern', title: 'The 20th century', years: 'About 1900 to 2000', colour: 'lilac',
    entries: [
      item('Bertrand Russell', 'Principia Mathematica, with Alfred North Whitehead; a Nobel Prize for Literature', 'Welsh-born British, 1872 to 1970', ['Russell']),
      item('Ludwig Wittgenstein', 'Tractatus: whereof one cannot speak, thereof one must be silent', 'Austrian, later British, 1889 to 1951', ['Wittgenstein']),
      item('Martin Heidegger', 'Being and Time', 'German, 1889 to 1976', ['Heidegger']),
      item('Karl Popper', 'A theory is only scientific if it could be proved false', 'Austrian, later British, 1902 to 1994', ['Popper']),
      item('Jean-Paul Sartre', 'Being and Nothingness; turned down the Nobel Prize in 1964', 'French, 1905 to 1980', ['Sartre', 'Jean Paul Sartre']),
      item('Simone de Beauvoir', 'The Second Sex', 'French, 1908 to 1986', ['de Beauvoir', 'Beauvoir']),
      item('Albert Camus', 'The Myth of Sisyphus: one must imagine him happy', 'French, born in Algeria, 1913 to 1960', ['Camus']),
      item('Michel Foucault', 'Discipline and Punish, and the history of madness', 'French, 1926 to 1984', ['Foucault']),
      item('Peter Singer', 'Animal Liberation', 'Australian, born 1946', ['Singer']),
    ],
  },
];
