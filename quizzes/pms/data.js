// Prime ministers of Great Britain (from 1801 the United Kingdom), from Robert Walpole.
//
// The quiz has one box per term of office, so a prime minister who served more than once (Gladstone
// four times) is named each time. The chronology is split into eras, each named for the events and
// issues of the day.
//
// PEOPLE lists each prime minister once:
//   name    shown once answered
//   forms   accepted answers. Titles ("Lord", "Sir", "Earl of", "Duke of") are optional when typing,
//           so "Earl of Liverpool", "Lord Liverpool" and "Liverpool" are all the same answer.
// A term: t(person, dates, party, clue). The clue is what the term is remembered for, shown after the
// party; it never names the prime minister. Its id is the person's key plus the term number ("gladstone-3"),
// used for saved state; don't reorder one person's terms.

const PEOPLE = {
  walpole: { name: 'Robert Walpole', forms: ['Robert Walpole', 'Walpole', 'Earl of Orford', 'Orford'] },
  wilmington: { name: 'Earl of Wilmington', forms: ['Spencer Compton', 'Compton', 'Earl of Wilmington', 'Wilmington'] },
  pelham: { name: 'Henry Pelham', forms: ['Henry Pelham', 'Pelham'] },
  newcastle: { name: 'Duke of Newcastle', forms: ['Duke of Newcastle', 'Newcastle', 'Thomas Pelham-Holles', 'Pelham-Holles'] },
  devonshire: { name: 'Duke of Devonshire', forms: ['Duke of Devonshire', 'Devonshire', 'William Cavendish', 'Cavendish'] },
  bute: { name: 'Earl of Bute', forms: ['Earl of Bute', 'Bute', 'John Stuart'] },
  'g-grenville': { name: 'George Grenville', forms: ['George Grenville', 'Grenville'] },
  rockingham: { name: 'Marquess of Rockingham', forms: ['Marquess of Rockingham', 'Rockingham', 'Charles Watson-Wentworth', 'Watson-Wentworth'] },
  chatham: { name: 'William Pitt the Elder', forms: ['William Pitt the Elder', 'Pitt the Elder', 'Elder Pitt', 'Earl of Chatham', 'Chatham', 'William Pitt', 'Pitt'] },
  grafton: { name: 'Duke of Grafton', forms: ['Duke of Grafton', 'Grafton', 'Augustus FitzRoy', 'FitzRoy'] },
  north: { name: 'Lord North', forms: ['Lord North', 'North', 'Frederick North'] },
  shelburne: { name: 'Earl of Shelburne', forms: ['Earl of Shelburne', 'Shelburne', 'William Petty', 'Petty', 'Marquess of Lansdowne', 'Lansdowne'] },
  portland: { name: 'Duke of Portland', forms: ['Duke of Portland', 'Portland', 'William Cavendish-Bentinck', 'Cavendish-Bentinck'] },
  pitt: { name: 'William Pitt the Younger', forms: ['William Pitt the Younger', 'Pitt the Younger', 'Younger Pitt', 'William Pitt', 'Pitt'] },
  addington: { name: 'Henry Addington', forms: ['Henry Addington', 'Addington', 'Viscount Sidmouth', 'Sidmouth'] },
  'w-grenville': { name: 'Lord Grenville', forms: ['Lord Grenville', 'William Grenville', 'William Wyndham Grenville', 'Grenville'] },
  perceval: { name: 'Spencer Perceval', forms: ['Spencer Perceval', 'Perceval'] },
  liverpool: { name: 'Earl of Liverpool', forms: ['Earl of Liverpool', 'Liverpool', 'Robert Jenkinson', 'Jenkinson'] },
  canning: { name: 'George Canning', forms: ['George Canning', 'Canning'] },
  goderich: { name: 'Viscount Goderich', forms: ['Viscount Goderich', 'Goderich', 'Frederick Robinson', 'Robinson', 'Earl of Ripon', 'Ripon'] },
  wellington: { name: 'Duke of Wellington', forms: ['Duke of Wellington', 'Wellington', 'Arthur Wellesley', 'Wellesley'] },
  grey: { name: 'Earl Grey', forms: ['Earl Grey', 'Grey', 'Charles Grey'] },
  melbourne: { name: 'Viscount Melbourne', forms: ['Viscount Melbourne', 'Melbourne', 'William Lamb', 'Lamb'] },
  peel: { name: 'Robert Peel', forms: ['Robert Peel', 'Peel'] },
  russell: { name: 'Lord John Russell', forms: ['Lord John Russell', 'John Russell', 'Russell', 'Earl Russell'] },
  derby: { name: 'Earl of Derby', forms: ['Earl of Derby', 'Derby', 'Edward Smith-Stanley', 'Smith-Stanley', 'Edward Stanley', 'Stanley'] },
  aberdeen: { name: 'Earl of Aberdeen', forms: ['Earl of Aberdeen', 'Aberdeen', 'George Hamilton-Gordon', 'Hamilton-Gordon'] },
  palmerston: { name: 'Viscount Palmerston', forms: ['Viscount Palmerston', 'Palmerston', 'Henry Temple', 'Henry John Temple', 'Temple', 'Pam'] },
  disraeli: { name: 'Benjamin Disraeli', forms: ['Benjamin Disraeli', 'Disraeli', 'Earl of Beaconsfield', 'Beaconsfield', 'Dizzy'] },
  gladstone: { name: 'William Gladstone', forms: ['William Gladstone', 'Gladstone', 'William Ewart Gladstone', 'W E Gladstone'] },
  salisbury: { name: 'Marquess of Salisbury', forms: ['Marquess of Salisbury', 'Salisbury', 'Robert Gascoyne-Cecil', 'Gascoyne-Cecil', 'Robert Cecil', 'Cecil'] },
  rosebery: { name: 'Earl of Rosebery', forms: ['Earl of Rosebery', 'Rosebery', 'Archibald Primrose', 'Primrose'] },
  balfour: { name: 'Arthur Balfour', forms: ['Arthur Balfour', 'Balfour', 'A J Balfour', 'Arthur James Balfour'] },
  'campbell-bannerman': { name: 'Henry Campbell-Bannerman', forms: ['Henry Campbell-Bannerman', 'Campbell-Bannerman', 'Bannerman'] },
  asquith: { name: 'H. H. Asquith', forms: ['H H Asquith', 'Asquith', 'Herbert Asquith', 'Herbert Henry Asquith'] },
  'lloyd-george': { name: 'David Lloyd George', forms: ['David Lloyd George', 'Lloyd George'] },
  law: { name: 'Bonar Law', forms: ['Bonar Law', 'Andrew Bonar Law', 'Law'] },
  baldwin: { name: 'Stanley Baldwin', forms: ['Stanley Baldwin', 'Baldwin'] },
  macdonald: { name: 'Ramsay MacDonald', forms: ['Ramsay MacDonald', 'MacDonald', 'James Ramsay MacDonald'] },
  chamberlain: { name: 'Neville Chamberlain', forms: ['Neville Chamberlain', 'Chamberlain', 'Arthur Neville Chamberlain'] },
  churchill: { name: 'Winston Churchill', forms: ['Winston Churchill', 'Churchill', 'Winston Spencer Churchill'] },
  attlee: { name: 'Clement Attlee', forms: ['Clement Attlee', 'Attlee'] },
  eden: { name: 'Anthony Eden', forms: ['Anthony Eden', 'Eden'] },
  macmillan: { name: 'Harold Macmillan', forms: ['Harold Macmillan', 'Macmillan', 'Supermac'] },
  'douglas-home': { name: 'Alec Douglas-Home', forms: ['Alec Douglas-Home', 'Douglas-Home', 'Lord Home', 'Earl of Home', 'Home', 'Alec Home'] },
  wilson: { name: 'Harold Wilson', forms: ['Harold Wilson', 'Wilson'] },
  heath: { name: 'Edward Heath', forms: ['Edward Heath', 'Ted Heath', 'Heath'] },
  callaghan: { name: 'James Callaghan', forms: ['James Callaghan', 'Jim Callaghan', 'Callaghan'] },
  thatcher: { name: 'Margaret Thatcher', forms: ['Margaret Thatcher', 'Thatcher', 'Maggie Thatcher'] },
  major: { name: 'John Major', forms: ['John Major', 'Major'] },
  blair: { name: 'Tony Blair', forms: ['Tony Blair', 'Blair', 'Anthony Blair'] },
  brown: { name: 'Gordon Brown', forms: ['Gordon Brown', 'Brown'] },
  cameron: { name: 'David Cameron', forms: ['David Cameron', 'Cameron'] },
  may: { name: 'Theresa May', forms: ['Theresa May', 'May'] },
  johnson: { name: 'Boris Johnson', forms: ['Boris Johnson', 'Johnson', 'Boris'] },
  truss: { name: 'Liz Truss', forms: ['Liz Truss', 'Truss', 'Elizabeth Truss'] },
  sunak: { name: 'Rishi Sunak', forms: ['Rishi Sunak', 'Sunak'] },
  starmer: { name: 'Keir Starmer', forms: ['Keir Starmer', 'Starmer'] },
  burnham: { name: 'Andy Burnham', forms: ['Andy Burnham', 'Burnham', 'Andrew Burnham'] },
};

const termCount = {};
function t(person, dates, party, clue) {
  const p = PEOPLE[person];
  if (!p) throw new Error(`Unknown prime minister: ${person}`);
  termCount[person] = (termCount[person] || 0) + 1;
  return { id: `${person}-${termCount[person]}`, person, name: p.name, forms: p.forms, dates, party, clue };
}

export const PAGES = [
  {
    id: 'whigs', title: 'The Whig supremacy', years: '1721–1762', colour: 'blue',
    about: 'The first prime minister takes office; the ’45 rising and the Seven Years’ War.',
    entries: [
      t('walpole', '1721–1742', 'Whig', 'The first prime minister; kept Britain out of war for years'),
      t('wilmington', '1742–1743', 'Whig', 'Died in office after barely a year'),
      t('pelham', '1743–1754', 'Whig', 'Steered Britain through the Jacobite rising of 1745'),
      t('newcastle', '1754–1756', 'Whig', 'Lost Minorca at the start of the Seven Years’ War'),
      t('devonshire', '1756–1757', 'Whig', 'A stopgap ministry; Admiral Byng was shot for cowardice'),
      t('newcastle', '1757–1762', 'Whig', 'Ran the Treasury through 1759, the “year of victories”'),
    ],
  },
  {
    id: 'america', title: 'George III and America', years: '1762–1783', colour: 'red',
    about: 'Ministries come and go as taxes on the colonies lead to the loss of America.',
    entries: [
      t('bute', '1762–1763', 'Tory', 'The King’s old tutor, and the first Scottish prime minister'),
      t('g-grenville', '1763–1765', 'Whig', 'His Stamp Act enraged the American colonies'),
      t('rockingham', '1765–1766', 'Whig', 'Repealed the Stamp Act'),
      t('chatham', '1766–1768', 'Whig', '“The Great Commoner”, now an earl and too ill to lead'),
      t('grafton', '1768–1770', 'Whig', 'Savaged in the anonymous “Junius” letters'),
      t('north', '1770–1782', 'Tory', 'Lost the American colonies'),
      t('rockingham', '1782', 'Whig', 'Died after three months, as peace with America was sought'),
      t('shelburne', '1782–1783', 'Whig', 'Negotiated peace with the new United States'),
      t('portland', '1783', 'Whig', 'Fronted a coalition of two old rivals'),
    ],
  },
  {
    id: 'napoleon', title: 'Revolution and Napoleon', years: '1783–1812', colour: 'teal',
    about: 'War with revolutionary France, union with Ireland, Trafalgar and the end of the slave trade.',
    entries: [
      t('pitt', '1783–1801', 'Tory', 'Prime minister at 24, the youngest ever'),
      t('addington', '1801–1804', 'Tory', 'Made the Peace of Amiens with Napoleon'),
      t('pitt', '1804–1806', 'Tory', 'Back to lead the war; died in office after Austerlitz'),
      t('w-grenville', '1806–1807', 'Whig', 'The “Ministry of All the Talents”; abolished the slave trade'),
      t('portland', '1807–1809', 'Tory', 'Old and ill; two of his ministers fought a duel'),
      t('perceval', '1809–1812', 'Tory', 'The only prime minister to be assassinated'),
    ],
  },
  {
    id: 'reform', title: 'Reform and the Corn Laws', years: '1812–1846', colour: 'yellow',
    about: 'Waterloo, Catholic emancipation, the Great Reform Act and repeal of the Corn Laws.',
    entries: [
      t('liverpool', '1812–1827', 'Tory', 'Fifteen years: Waterloo, then Peterloo'),
      t('canning', '1827', 'Tory', 'Died after just 119 days'),
      t('goderich', '1827–1828', 'Tory', 'Resigned, reputedly in tears, before ever facing Parliament'),
      t('wellington', '1828–1830', 'Tory', 'Passed Catholic emancipation, then fought a duel over it'),
      t('grey', '1830–1834', 'Whig', 'Passed the Great Reform Act and abolished slavery in the empire'),
      t('melbourne', '1834', 'Whig', 'Dismissed by the King after four months'),
      t('wellington', '1834', 'Tory', 'A three-week caretaker while his successor hurried back from Rome'),
      t('peel', '1834–1835', 'Conservative', 'The Tamworth Manifesto: the birth of the Conservatives'),
      t('melbourne', '1835–1841', 'Whig', 'Mentor to the young Queen Victoria'),
      t('peel', '1841–1846', 'Conservative', 'Repealed the Corn Laws, splitting his party'),
    ],
  },
  {
    id: 'palmerston', title: 'Famine, Crimea and Palmerston', years: '1846–1868', colour: 'pink',
    about: 'The Irish famine, the Crimean War and the Second Reform Act.',
    entries: [
      t('russell', '1846–1852', 'Whig', 'In office through the Irish famine'),
      t('derby', '1852', 'Conservative', 'The “Who? Who?” ministry of unknowns'),
      t('aberdeen', '1852–1855', 'Peelite', 'Drifted into the Crimean War'),
      t('palmerston', '1855–1858', 'Whig', 'Took over to win the Crimean War'),
      t('derby', '1858–1859', 'Conservative', 'India passed from the East India Company to the Crown'),
      t('palmerston', '1859–1865', 'Liberal', 'Kept Britain out of the American Civil War; died in office at 80'),
      t('russell', '1865–1866', 'Liberal', 'Resigned when his reform bill failed'),
      t('derby', '1866–1868', 'Conservative', 'Passed the Second Reform Act'),
    ],
  },
  {
    id: 'gladstone-disraeli', title: 'Gladstone and Disraeli', years: '1868–1894', colour: 'orange',
    about: 'Two great rivals: empire abroad, schooling and the vote at home, and Irish Home Rule.',
    entries: [
      t('disraeli', '1868', 'Conservative', '“I have climbed to the top of the greasy pole”'),
      t('gladstone', '1868–1874', 'Liberal', 'Disestablished the Irish Church; schools for every child'),
      t('disraeli', '1874–1880', 'Conservative', 'Bought the Suez Canal shares; Victoria became Empress of India'),
      t('gladstone', '1880–1885', 'Liberal', 'Blamed for General Gordon’s death at Khartoum'),
      t('salisbury', '1885–1886', 'Conservative', 'A seven-month caretaker ministry'),
      t('gladstone', '1886', 'Liberal', 'His first Home Rule bill split his party'),
      t('salisbury', '1886–1892', 'Conservative', 'Governed from the Lords as Africa was carved up'),
      t('gladstone', '1892–1894', 'Liberal', 'The Lords threw out his second Home Rule bill; retired at 84'),
    ],
  },
  {
    id: 'empire', title: 'Empire and Liberal reform', years: '1894–1916', colour: 'green',
    about: 'The Boer War, old-age pensions, the People’s Budget and the start of the Great War.',
    entries: [
      t('rosebery', '1894–1895', 'Liberal', 'His horses won the Derby twice while he was in office'),
      t('salisbury', '1895–1902', 'Conservative', 'The Boer War; the last prime minister to sit in the Lords'),
      t('balfour', '1902–1905', 'Conservative', 'Signed the Entente Cordiale with France'),
      t('campbell-bannerman', '1905–1908', 'Liberal', 'Won the Liberal landslide of 1906'),
      t('asquith', '1908–1916', 'Liberal', 'Old-age pensions, the People’s Budget, and war in 1914'),
    ],
  },
  {
    id: 'world-wars', title: 'Two world wars', years: '1916–1945', colour: 'lilac',
    about: 'Victory in 1918, votes for women, the General Strike, the Depression and the Second World War.',
    entries: [
      t('lloyd-george', '1916–1922', 'Liberal', '“The man who won the war”; the treaty creating the Irish Free State'),
      t('law', '1922–1923', 'Conservative', 'Born in Canada; resigned, dying, after seven months'),
      t('baldwin', '1923–1924', 'Conservative', 'Called an election on tariffs and lost his majority'),
      t('macdonald', '1924', 'Labour', 'The first Labour prime minister'),
      t('baldwin', '1924–1929', 'Conservative', 'Faced down the General Strike of 1926'),
      t('macdonald', '1929–1935', 'Labour', 'Led a National Government in the Depression; expelled by his party'),
      t('baldwin', '1935–1937', 'Conservative', 'Steered the abdication crisis'),
      t('chamberlain', '1937–1940', 'Conservative', 'Promised “peace for our time” after Munich'),
      t('churchill', '1940–1945', 'Conservative', '“We shall fight on the beaches”'),
    ],
  },
  {
    id: 'consensus', title: 'The post-war consensus', years: '1945–1979', colour: 'sand',
    about: 'The NHS, Suez, the end of empire, joining Europe and the Winter of Discontent.',
    entries: [
      t('attlee', '1945–1951', 'Labour', 'Founded the NHS and the welfare state'),
      t('churchill', '1951–1955', 'Conservative', 'Back at 76; the Queen’s coronation'),
      t('eden', '1955–1957', 'Conservative', 'Resigned after the Suez crisis'),
      t('macmillan', '1957–1963', 'Conservative', '“You’ve never had it so good”; the “wind of change” speech'),
      t('douglas-home', '1963–1964', 'Conservative', 'Gave up his earldom to sit in the Commons'),
      t('wilson', '1964–1970', 'Labour', 'The “white heat” of technology; England won the World Cup'),
      t('heath', '1970–1974', 'Conservative', 'Took Britain into the European Community; the three-day week'),
      t('wilson', '1974–1976', 'Labour', 'Held the first referendum on Europe, then resigned suddenly'),
      t('callaghan', '1976–1979', 'Labour', 'The Winter of Discontent; lost a confidence vote by one'),
    ],
  },
  {
    id: 'thatcher-blair', title: 'Thatcher to New Labour', years: '1979–2010', colour: 'slate',
    about: 'The Falklands, privatisation, the Good Friday Agreement, Iraq and the financial crash.',
    entries: [
      t('thatcher', '1979–1990', 'Conservative', 'The first woman prime minister; the Falklands and the miners’ strike'),
      t('major', '1990–1997', 'Conservative', 'A surprise win in 1992, then Black Wednesday'),
      t('blair', '1997–2007', 'Labour', 'The Good Friday Agreement and the Iraq War'),
      t('brown', '2007–2010', 'Labour', 'Former Chancellor, in office through the financial crash'),
    ],
  },
  {
    id: 'brexit', title: 'Austerity and Brexit', years: '2010–present day', colour: 'mint',
    about: 'Coalition, the EU referendum, Covid and a fast turnover in Downing Street.',
    entries: [
      t('cameron', '2010–2016', 'Conservative', 'Led a coalition; called the EU referendum'),
      t('may', '2016–2019', 'Conservative', 'Struggled to get a Brexit deal through Parliament'),
      t('johnson', '2019–2022', 'Conservative', '“Get Brexit done”; Covid and Partygate'),
      t('truss', '2022', 'Conservative', 'The shortest-serving: 49 days, after a mini-budget crash'),
      t('sunak', '2022–2024', 'Conservative', 'The first British Asian prime minister'),
      t('starmer', '2024–2026', 'Labour', 'Won a landslide in 2024, ending 14 years of Conservative rule'),
      t('burnham', '2026–', 'Labour', 'Formerly Mayor of Greater Manchester'),
    ],
  },
];

/** Every term in order, each with the page it sits on. */
export const TERMS = PAGES.flatMap(page => page.entries.map(e => ({ ...e, page: page.id })));

/** Number of different people who have been prime minister. */
export const PEOPLE_COUNT = Object.keys(PEOPLE).length;
