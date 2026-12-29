// Political thinkers: the people behind ideas about power, rights and government, in the order they were born within
// each period. The clue is the idea or book they're best known for; the line underneath is where they were from and
// when they lived.
//
// An entry: item(shown name, clue, from and dates, other accepted answers). The surname is always enough.
import { item } from '../../js/shared/clues.js';

export const PAGES = [
  {
    id: 'early', title: 'Before the Enlightenment', years: 'To about 1600', colour: 'sand',
    entries: [
      item('Sun Tzu', 'The Art of War: every battle is won before it’s fought', 'Chinese general, traditionally 6th century BC', ['Sunzi', 'Sun Zi']),
      item('Kautilya', 'The Arthashastra, a ruthless handbook for an Indian king', 'Indian, about 4th century BC', ['Chanakya', 'Vishnugupta']),
      item('Cicero', 'On Duties; tried to save the Roman Republic and was killed for it', 'Roman, 106 to 43 BC', ['Marcus Tullius Cicero', 'Tully']),
      item('Christine de Pizan', 'The Book of the City of Ladies', 'Italian-born French, 1364 to about 1430', ['de Pizan', 'Pizan', 'Christine de Pisan']),
      item('Niccolò Machiavelli', 'The Prince: better to be feared than loved', 'Italian, 1469 to 1527', ['Machiavelli', 'Niccolo Machiavelli', 'Nicolo Machiavelli']),
      item('Thomas More', 'Utopia, an island where everything is shared', 'English, 1478 to 1535; beheaded by Henry VIII', ['More', 'Sir Thomas More', 'Saint Thomas More']),
    ],
  },
  {
    id: 'enlightenment', title: 'Enlightenment and revolution', years: 'About 1600 to 1800', colour: 'blue',
    entries: [
      item('Hugo Grotius', 'The seas are open to all; the founder of international law', 'Dutch, 1583 to 1645', ['Grotius', 'Hugo de Groot']),
      item('Thomas Hobbes', 'Leviathan: without a strong ruler, life is “nasty, brutish, and short”', 'English, 1588 to 1679', ['Hobbes']),
      item('John Locke', 'Two Treatises of Government: life, liberty and property', 'English, 1632 to 1704', ['Locke']),
      item('Montesquieu', 'The Spirit of the Laws, and the separation of powers', 'French, 1689 to 1755', ['Baron de Montesquieu', 'Charles de Montesquieu']),
      item('Jean-Jacques Rousseau', 'The Social Contract, and the general will', 'Genevan, 1712 to 1778', ['Rousseau', 'Jean Jacques Rousseau']),
      item('Edmund Burke', 'Reflections on the Revolution in France; the father of modern conservatism', 'Irish, 1729 to 1797', ['Burke']),
      item('Thomas Paine', 'Common Sense, and Rights of Man', 'English-born American, 1737 to 1809', ['Paine', 'Tom Paine']),
      item('James Madison', 'Most of the US Constitution, and many of the Federalist Papers', 'American, 1751 to 1836; later president', ['Madison']),
      item('Mary Wollstonecraft', 'A Vindication of the Rights of Woman', 'English, 1759 to 1797; mother of the author of Frankenstein', ['Wollstonecraft']),
    ],
  },
  {
    id: 'nineteenth', title: 'The 19th century', years: 'About 1800 to 1900', colour: 'red',
    entries: [
      item('Alexis de Tocqueville', 'Democracy in America, and the tyranny of the majority', 'French, 1805 to 1859', ['Tocqueville', 'de Tocqueville']),
      item('John Stuart Mill', 'On Liberty: the only reason to stop someone is to prevent harm to others', 'English, 1806 to 1873', ['Mill', 'JS Mill']),
      item('Pierre-Joseph Proudhon', 'What is property? Theft!', 'French, 1809 to 1865; the first to call himself an anarchist', ['Proudhon', 'Pierre Joseph Proudhon']),
      item('Karl Marx', 'Das Kapital, and The Communist Manifesto', 'German, 1818 to 1883; buried in Highgate Cemetery', ['Marx']),
      item('Friedrich Engels', 'The Condition of the Working Class in England, from his time in Manchester', 'German, 1820 to 1895', ['Engels']),
      item('Peter Kropotkin', 'Mutual Aid: cooperation, not competition, drives evolution', 'Russian prince and anarchist, 1842 to 1921', ['Kropotkin', 'Pyotr Kropotkin']),
    ],
  },
  {
    id: 'modern', title: 'The 20th century and since', years: 'Since about 1900', colour: 'lilac',
    entries: [
      item('Mahatma Gandhi', 'Satyagraha: resisting injustice without violence', 'Indian, 1869 to 1948', ['Gandhi', 'Mohandas Gandhi', 'Mohandas Karamchand Gandhi']),
      item('Vladimir Lenin', 'What Is to Be Done?, and a party to lead the workers', 'Russian, 1870 to 1924', ['Lenin']),
      item('Antonio Gramsci', 'Prison Notebooks: the ruling class rules through culture as well as force', 'Italian, 1891 to 1937', ['Gramsci']),
      item('Hannah Arendt', 'The Origins of Totalitarianism, and the banality of evil', 'German-American, 1906 to 1975', ['Arendt']),
      item('Isaiah Berlin', 'Two Concepts of Liberty, and The Hedgehog and the Fox', 'Latvian-born British, 1909 to 1997', ['Berlin']),
      item('John Rawls', 'A Theory of Justice: design a fair society from behind a veil of ignorance', 'American, 1921 to 2002', ['Rawls']),
      item('Frantz Fanon', 'The Wretched of the Earth', 'From Martinique, 1925 to 1961', ['Fanon']),
      item('Robert Nozick', 'Anarchy, State, and Utopia: taxation is like forced labour', 'American, 1938 to 2002', ['Nozick']),
      item('Francis Fukuyama', 'The End of History', 'American, born 1952', ['Fukuyama']),
    ],
  },
];
