// Great economists, in the order they were born within each period. The clue is the idea or book they're best known
// for; the line underneath is where they were from and when they lived. Marx and Mill are in Political Thinkers.
//
// An entry: item(shown name, clue, from and dates, other accepted answers). The surname is always enough.
import { item } from '../../js/shared/clues.js';

export const PAGES = [
  {
    id: 'founders', title: 'The founders', years: 'To about 1850', colour: 'sand',
    entries: [
      item('Thomas Gresham', 'Bad money drives out good', 'English merchant, about 1519 to 1579; founded the Royal Exchange', ['Gresham']),
      item('François Quesnay', 'The Tableau économique: wealth comes from the land', 'French, 1694 to 1774; doctor to Louis XV’s mistress', ['Quesnay', 'Francois Quesnay']),
      item('Adam Smith', 'The Wealth of Nations, and the invisible hand', 'Scottish, 1723 to 1790', ['Smith']),
      item('Thomas Malthus', 'Population grows faster than the food to feed it', 'English, 1766 to 1834', ['Malthus', 'Robert Malthus', 'Thomas Robert Malthus']),
      item('Jean-Baptiste Say', 'Supply creates its own demand', 'French, 1767 to 1832', ['=Say', 'Jean Baptiste Say', 'JB Say']),
      item('David Ricardo', 'Comparative advantage: why countries gain from trade', 'British, 1772 to 1823; made a fortune from government bonds at the time of Waterloo', ['Ricardo']),
    ],
  },
  {
    id: 'marginal', title: 'Supply and demand', years: 'About 1850 to 1930', colour: 'yellow',
    entries: [
      item('Léon Walras', 'General equilibrium: every market in balance at once', 'French, 1834 to 1910', ['Walras', 'Leon Walras']),
      item('William Stanley Jevons', 'Feared Britain would run out of coal; using something more efficiently can mean using more of it', 'English, 1835 to 1882', ['Jevons', 'Stanley Jevons']),
      item('Alfred Marshall', 'Principles of Economics, and the crossing curves of supply and demand', 'English, 1842 to 1924', ['Marshall']),
      item('Vilfredo Pareto', 'Twenty per cent of the people own eighty per cent of the land, in Italy at least', 'Italian, 1848 to 1923', ['Pareto']),
      item('Thorstein Veblen', 'The Theory of the Leisure Class, and conspicuous consumption', 'American, 1857 to 1929', ['Veblen']),
      item('Irving Fisher', 'Said shares had reached “a permanently high plateau”, days before the 1929 crash', 'American, 1867 to 1947', ['Fisher']),
    ],
  },
  {
    id: 'twentieth', title: 'The 20th century', years: 'About 1930 to 2000', colour: 'blue',
    entries: [
      item('Joseph Schumpeter', 'Creative destruction', 'Austrian, later American, 1883 to 1950', ['Schumpeter']),
      item('John Maynard Keynes', 'The General Theory: governments should spend their way out of a slump', 'English, 1883 to 1946', ['Keynes', 'Maynard Keynes', 'JM Keynes']),
      item('Friedrich Hayek', 'The Road to Serfdom; Margaret Thatcher swore by his ideas', 'Austrian, later British, 1899 to 1992', ['Hayek', 'von Hayek', 'Friedrich von Hayek', 'FA Hayek']),
      item('Joan Robinson', 'Imperfect competition, and a firm that’s the only buyer', 'English, 1903 to 1983', ['Robinson']),
      item('John Kenneth Galbraith', 'The Affluent Society: private wealth, public squalor', 'Canadian-American, 1908 to 2006', ['Galbraith', 'JK Galbraith']),
      item('Ronald Coase', 'Why firms exist: the cost of doing everything through the market', 'British, 1910 to 2013', ['Coase']),
      item('Milton Friedman', 'Monetarism: inflation is always about the money supply', 'American, 1912 to 2006', ['Friedman']),
      item('Bill Phillips', 'A curve linking inflation and unemployment, and a computer that ran on water', 'New Zealander, 1914 to 1975', ['Phillips', 'William Phillips', 'AW Phillips']),
      item('Paul Samuelson', 'Economics, the best-selling textbook of all; the first American to win the Nobel Prize for it', 'American, 1915 to 2009', ['Samuelson']),
      item('Hyman Minsky', 'Stability breeds instability; his name is given to the moment a boom collapses', 'American, 1919 to 1996', ['Minsky']),
      item('John Nash', 'An equilibrium in game theory; played by Russell Crowe in A Beautiful Mind', 'American, 1928 to 2015', ['Nash']),
      item('Arthur Laffer', 'A curve drawn on a napkin: lower taxes can bring in more money', 'American, born 1940', ['Laffer']),
    ],
  },
  {
    id: 'recent', title: 'Recent times', years: 'Since about 1980', colour: 'lilac',
    entries: [
      item('Elinor Ostrom', 'The first woman to win the Nobel Prize for economics, for how communities share land and water', 'American, 1933 to 2012', ['Ostrom']),
      item('Amartya Sen', 'Famines happen even when there’s food; poverty as a lack of freedom', 'Indian, born 1933', ['Sen']),
      item('Daniel Kahneman', 'Thinking, Fast and Slow; a psychologist who won the Nobel Prize for economics', 'Israeli-American, 1934 to 2024', ['Kahneman']),
      item('Joseph Stiglitz', 'Globalization and Its Discontents; once chief economist of the World Bank', 'American, born 1943', ['Stiglitz']),
      item('Richard Thaler', 'Nudge, and why people don’t behave as the textbooks say', 'American, born 1945', ['Thaler']),
      item('Paul Krugman', 'Why countries trade the same kinds of things with each other; a long-running New York Times column', 'American, born 1953', ['Krugman']),
      item('Kate Raworth', 'Doughnut Economics', 'English, born 1970', ['Raworth']),
      item('Thomas Piketty', 'Capital in the Twenty-First Century: wealth grows faster than wages', 'French, born 1971', ['Piketty']),
    ],
  },
];
