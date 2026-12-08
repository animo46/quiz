// Presidents of the United States, from George Washington.
//
// As with the prime ministers, there's a box per term of office rather than per person: Grover Cleveland
// and Donald Trump served non-consecutive terms, so each is named twice (and so takes two numbers).
// Franklin Roosevelt's four elections are one continuous term, so one box.
//
// PEOPLE lists each president once:
//   name    shown once answered
//   forms   accepted answers. Middle names and initials are optional where listed. Surnames that two
//           presidents share (Adams, Harrison, Johnson, Roosevelt, Bush) are accepted for both: the
//           dates say which one is meant. A leading "=" means no spelling slips (see js/shared/names.js),
//           so "George W Bush" can't be taken for George H. W. Bush.
// A term: t(person, dates, party, clue). The clue is what the term is remembered for, shown after the
// party; it never names the president. Its id is the person's key plus the term number ("cleveland-2").

const PEOPLE = {
  washington: { name: 'George Washington', forms: ['George Washington', 'Washington'] },
  'j-adams': { name: 'John Adams', forms: ['John Adams', 'Adams'] },
  jefferson: { name: 'Thomas Jefferson', forms: ['Thomas Jefferson', 'Jefferson'] },
  madison: { name: 'James Madison', forms: ['James Madison', 'Madison'] },
  monroe: { name: 'James Monroe', forms: ['James Monroe', 'Monroe'] },
  'jq-adams': { name: 'John Quincy Adams', forms: ['John Quincy Adams', 'J Q Adams', 'Quincy Adams', 'Adams'] },
  jackson: { name: 'Andrew Jackson', forms: ['Andrew Jackson', 'Jackson', 'Old Hickory'] },
  'van-buren': { name: 'Martin Van Buren', forms: ['Martin Van Buren', 'Van Buren'] },
  'wh-harrison': { name: 'William Henry Harrison', forms: ['William Henry Harrison', 'William Harrison', 'W H Harrison', 'Harrison'] },
  tyler: { name: 'John Tyler', forms: ['John Tyler', 'Tyler'] },
  polk: { name: 'James K. Polk', forms: ['James K Polk', 'James Polk', 'Polk', 'James Knox Polk'] },
  taylor: { name: 'Zachary Taylor', forms: ['Zachary Taylor', 'Taylor'] },
  fillmore: { name: 'Millard Fillmore', forms: ['Millard Fillmore', 'Fillmore'] },
  pierce: { name: 'Franklin Pierce', forms: ['Franklin Pierce', 'Pierce'] },
  buchanan: { name: 'James Buchanan', forms: ['James Buchanan', 'Buchanan'] },
  lincoln: { name: 'Abraham Lincoln', forms: ['Abraham Lincoln', 'Abe Lincoln', 'Lincoln'] },
  'a-johnson': { name: 'Andrew Johnson', forms: ['Andrew Johnson', 'Johnson'] },
  grant: { name: 'Ulysses S. Grant', forms: ['Ulysses S Grant', 'Ulysses Grant', 'Grant', 'U S Grant'] },
  hayes: { name: 'Rutherford B. Hayes', forms: ['Rutherford B Hayes', 'Rutherford Hayes', 'Hayes'] },
  garfield: { name: 'James A. Garfield', forms: ['James A Garfield', 'James Garfield', 'Garfield'] },
  arthur: { name: 'Chester A. Arthur', forms: ['Chester A Arthur', 'Chester Arthur', 'Arthur'] },
  cleveland: { name: 'Grover Cleveland', forms: ['Grover Cleveland', 'Cleveland', 'Stephen Grover Cleveland'] },
  'b-harrison': { name: 'Benjamin Harrison', forms: ['Benjamin Harrison', 'Ben Harrison', 'Harrison'] },
  mckinley: { name: 'William McKinley', forms: ['William McKinley', 'McKinley'] },
  't-roosevelt': { name: 'Theodore Roosevelt', forms: ['Theodore Roosevelt', 'Teddy Roosevelt', 'Roosevelt', 'Teddy', 'TR'] },
  taft: { name: 'William Howard Taft', forms: ['William Howard Taft', 'William Taft', 'Taft'] },
  wilson: { name: 'Woodrow Wilson', forms: ['Woodrow Wilson', 'Wilson', 'Thomas Woodrow Wilson'] },
  harding: { name: 'Warren G. Harding', forms: ['Warren G Harding', 'Warren Harding', 'Harding'] },
  coolidge: { name: 'Calvin Coolidge', forms: ['Calvin Coolidge', 'Coolidge', 'Silent Cal'] },
  hoover: { name: 'Herbert Hoover', forms: ['Herbert Hoover', 'Hoover'] },
  'f-roosevelt': { name: 'Franklin D. Roosevelt', forms: ['Franklin D Roosevelt', 'Franklin Delano Roosevelt', 'Franklin Roosevelt', 'Roosevelt', 'FDR'] },
  truman: { name: 'Harry S. Truman', forms: ['Harry S Truman', 'Harry Truman', 'Truman'] },
  eisenhower: { name: 'Dwight D. Eisenhower', forms: ['Dwight D Eisenhower', 'Dwight Eisenhower', 'Eisenhower', 'Ike'] },
  kennedy: { name: 'John F. Kennedy', forms: ['John F Kennedy', 'John Kennedy', 'Kennedy', 'JFK', 'Jack Kennedy'] },
  'l-johnson': { name: 'Lyndon B. Johnson', forms: ['Lyndon B Johnson', 'Lyndon Johnson', 'Johnson', 'LBJ'] },
  nixon: { name: 'Richard Nixon', forms: ['Richard Nixon', 'Richard M Nixon', 'Nixon'] },
  ford: { name: 'Gerald Ford', forms: ['Gerald Ford', 'Gerald R Ford', 'Ford'] },
  carter: { name: 'Jimmy Carter', forms: ['Jimmy Carter', 'James Carter', 'Carter'] },
  reagan: { name: 'Ronald Reagan', forms: ['Ronald Reagan', 'Reagan'] },
  'ghw-bush': { name: 'George H. W. Bush', forms: ['=George H W Bush', '=George Bush', '=George Bush Senior', '=George Bush Sr', '=George Bush Snr', '=George H W Bush Sr', '=Bush Senior', '=Bush Sr', '=Bush Snr', 'Bush'] },
  clinton: { name: 'Bill Clinton', forms: ['Bill Clinton', 'William Clinton', 'Clinton'] },
  'gw-bush': { name: 'George W. Bush', forms: ['=George W Bush', '=George Bush', '=George Bush Junior', '=George Bush Jr', '=George Bush Jnr', '=George W Bush Jr', '=Bush Junior', '=Bush Jr', '=Bush Jnr', 'Dubya', 'Bush'] },
  obama: { name: 'Barack Obama', forms: ['Barack Obama', 'Obama'] },
  trump: { name: 'Donald Trump', forms: ['Donald Trump', 'Donald J Trump', 'Trump'] },
  biden: { name: 'Joe Biden', forms: ['Joe Biden', 'Joseph Biden', 'Biden'] },
};

/** Names two presidents really share; the checker allows them to match either. */
export const SHARED = ['adams', 'harrison', 'johnson', 'roosevelt', 'bush', 'georgebush'];

const termCount = {};
function t(person, dates, party, clue) {
  const p = PEOPLE[person];
  if (!p) throw new Error(`Unknown president: ${person}`);
  termCount[person] = (termCount[person] || 0) + 1;
  return { id: `${person}-${termCount[person]}`, person, name: p.name, forms: p.forms, dates, party, clue };
}

export const PAGES = [
  {
    id: 'founders', title: 'The founding fathers', years: '1789–1829', colour: 'blue',
    about: 'A new constitution, the Louisiana Purchase and the War of 1812.',
    entries: [
      t('washington', '1789–1797', 'No party', 'Led the Continental Army; set the two-term tradition'),
      t('j-adams', '1797–1801', 'Federalist', 'The first to live in the White House'),
      t('jefferson', '1801–1809', 'Democratic-Republican', 'Wrote the Declaration of Independence; the Louisiana Purchase'),
      t('madison', '1809–1817', 'Democratic-Republican', '“Father of the Constitution”; the British burned the White House'),
      t('monroe', '1817–1825', 'Democratic-Republican', 'Warned Europe to stay out of the Americas'),
      t('jq-adams', '1825–1829', 'Democratic-Republican', 'Son of a president; chosen by the House after a split election'),
    ],
  },
  {
    id: 'jacksonian', title: 'Jackson to the brink of war', years: '1829–1861', colour: 'red',
    about: 'Westward expansion, the Mexican War and a widening split over slavery.',
    entries: [
      t('jackson', '1829–1837', 'Democratic', 'Hero of New Orleans; the Trail of Tears'),
      t('van-buren', '1837–1841', 'Democratic', 'A financial panic struck weeks into his term'),
      t('wh-harrison', '1841', 'Whig', 'Died a month in: the shortest presidency'),
      t('tyler', '1841–1845', 'Whig', 'The first vice president to take over on a death; annexed Texas'),
      t('polk', '1845–1849', 'Democratic', 'The Mexican–American War won California and the Southwest'),
      t('taylor', '1849–1850', 'Whig', 'A war hero who died 16 months into his term'),
      t('fillmore', '1850–1853', 'Whig', 'Signed the Compromise of 1850 and the Fugitive Slave Act'),
      t('pierce', '1853–1857', 'Democratic', 'The Kansas–Nebraska Act reopened the fight over slavery'),
      t('buchanan', '1857–1861', 'Democratic', 'Southern states began to secede as his term ended'),
    ],
  },
  {
    id: 'civil-war', title: 'Civil War and Reconstruction', years: '1861–1877', colour: 'teal',
    about: 'Secession, civil war, emancipation and the rebuilding of the South.',
    entries: [
      t('lincoln', '1861–1865', 'Republican', 'Led the Union through the Civil War; assassinated'),
      t('a-johnson', '1865–1869', 'National Union', 'The first president to be impeached'),
      t('grant', '1869–1877', 'Republican', 'The victorious Union general; scandals in his administration'),
    ],
  },
  {
    id: 'gilded-age', title: 'The Gilded Age', years: '1877–1901', colour: 'yellow',
    about: 'Railroads, industry, immigration and the Spanish–American War.',
    entries: [
      t('hayes', '1877–1881', 'Republican', 'Won the disputed 1876 election; ended Reconstruction'),
      t('garfield', '1881', 'Republican', 'Shot four months in by a disappointed office-seeker'),
      t('arthur', '1881–1885', 'Republican', 'Reformed the civil service after his predecessor’s murder'),
      t('cleveland', '1885–1889', 'Democratic', 'Married in the White House; vetoed hundreds of bills'),
      t('b-harrison', '1889–1893', 'Republican', 'Six new states joined the Union in under two years'),
      t('cleveland', '1893–1897', 'Democratic', 'Returned after four years out; the Panic of 1893'),
      t('mckinley', '1897–1901', 'Republican', 'Won the Spanish–American War; assassinated in Buffalo'),
    ],
  },
  {
    id: 'progressive', title: 'The Progressive Era', years: '1901–1929', colour: 'pink',
    about: 'Trust-busting, the First World War and the Roaring Twenties.',
    entries: [
      t('t-roosevelt', '1901–1909', 'Republican', 'Trust-buster and conservationist; began the Panama Canal'),
      t('taft', '1909–1913', 'Republican', 'Later became Chief Justice'),
      t('wilson', '1913–1921', 'Democratic', 'Took the US into the First World War; the League of Nations'),
      t('harding', '1921–1923', 'Republican', 'The Teapot Dome scandal; died in office'),
      t('coolidge', '1923–1929', 'Republican', 'A famously quiet man who presided over the Roaring Twenties'),
    ],
  },
  {
    id: 'depression-war', title: 'Depression and world war', years: '1929–1953', colour: 'orange',
    about: 'The Wall Street Crash, the New Deal, the Second World War and the atom bomb.',
    entries: [
      t('hoover', '1929–1933', 'Republican', 'The Wall Street Crash and the Great Depression'),
      t('f-roosevelt', '1933–1945', 'Democratic', 'The New Deal and the Second World War; elected four times'),
      t('truman', '1945–1953', 'Democratic', 'Ordered the atomic bombs; the Marshall Plan'),
    ],
  },
  {
    id: 'cold-war', title: 'The Cold War', years: '1953–1989', colour: 'lilac',
    about: 'Civil rights, the space race, Vietnam and Watergate.',
    entries: [
      t('eisenhower', '1953–1961', 'Republican', 'Supreme Allied Commander on D-Day; the interstate highways'),
      t('kennedy', '1961–1963', 'Democratic', 'The Cuban Missile Crisis; assassinated in Dallas'),
      t('l-johnson', '1963–1969', 'Democratic', 'The Civil Rights Act and escalation in Vietnam'),
      t('nixon', '1969–1974', 'Republican', 'Went to China; resigned over Watergate'),
      t('ford', '1974–1977', 'Republican', 'Never elected; pardoned his predecessor'),
      t('carter', '1977–1981', 'Democratic', 'The Camp David Accords and the Iran hostage crisis'),
      t('reagan', '1981–1989', 'Republican', 'A former film star: “Tear down this wall”'),
    ],
  },
  {
    id: 'modern', title: 'After the Cold War', years: '1989–present day', colour: 'mint',
    about: 'The Gulf War, 9/11, the financial crash and a polarised politics.',
    entries: [
      t('ghw-bush', '1989–1993', 'Republican', 'Led the Gulf War coalition as the Cold War ended'),
      t('clinton', '1993–2001', 'Democratic', 'Balanced the budget; impeached over the Lewinsky affair'),
      t('gw-bush', '2001–2009', 'Republican', '9/11 and the wars in Afghanistan and Iraq'),
      t('obama', '2009–2017', 'Democratic', 'The first Black president; the Affordable Care Act'),
      t('trump', '2017–2021', 'Republican', 'Impeached twice; Covid; lost in 2020'),
      t('biden', '2021–2025', 'Democratic', 'The oldest at his inauguration; withdrew from Afghanistan'),
      t('trump', '2025–', 'Republican', 'Came back after four years out, the second to do so'),
    ],
  },
];

/** Every term in order. */
export const TERMS = PAGES.flatMap(page => page.entries.map(e => ({ ...e, page: page.id })));

/** Number of different people who have been president. */
export const PEOPLE_COUNT = Object.keys(PEOPLE).length;
