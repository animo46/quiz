// The Prime Ministers learning page: what to say about each prime minister and term of office in the quiz
// (quizzes/pms/data.js).
//
// PEOPLE, by the person's key:
//   born, died   when and where
//   know         a fact or two worth knowing
//
// TERMS, by the term's id:
//   from, to     the first and last day in office (no `to` while they're still in it)
//   before       the job they had just had
//   text         a short summary, in our own words
//   events       key dates: [year, what]
//
// Facts are from each person's Wikipedia article, linked at the foot of the page. After a change: npm run check-learn

export const PEOPLE = {
  walpole: {
    born: '26 August 1676, Houghton, Norfolk', died: '18 March 1745, London',
    know: ['George II gave him 10 Downing Street, and he asked that it go to every First Lord of the Treasury after him.', 'He served for almost 21 years, longer than anyone since.', 'He was sent to the Tower of London for corruption in 1712.'],
  },
  wilmington: {
    born: '1673, Compton Wynyates, Warwickshire', died: '2 July 1743, London',
    know: ['The city of Wilmington in Delaware is named after him, and so is one in North Carolina.'],
  },
  pelham: {
    born: '25 September 1694, Laughton, Sussex', died: '6 March 1754, London',
    know: ['The Duke of Newcastle was his older brother, and followed him in the job.'],
  },
  newcastle: {
    born: '21 July 1693, London', died: '17 November 1768, London',
    know: ['He was in government for most of 45 years, and was famous for how many jobs he could hand out.', 'Henry Pelham, prime minister before him, was his younger brother.'],
  },
  devonshire: {
    born: '8 May 1720, London', died: '2 October 1764, Spa, in what is now Belgium',
    know: ['He gave up politics and died at 44, one of the shortest lives of any prime minister.', 'His family home is Chatsworth, in Derbyshire.'],
  },
  bute: {
    born: '25 May 1713, Edinburgh', died: '10 March 1792, London',
    know: ['He loved plants, and helped to start the botanic gardens at Kew.'],
  },
  'g-grenville': {
    born: '14 October 1712, Wotton Underwood, Buckinghamshire', died: '13 November 1770, London',
    know: ['His son William was prime minister too, and so was his brother-in-law, the elder Pitt.', 'George III said he would rather see the devil in his room than Grenville.'],
  },
  rockingham: {
    born: '13 May 1730, Wentworth, Yorkshire', died: '1 July 1782, Wimbledon',
    know: ['He loved racing, and owned the horse Whistlejacket, painted by George Stubbs.'],
  },
  chatham: {
    born: '15 November 1708, London', died: '11 May 1778, Hayes, Kent',
    know: ['He had run the Seven Years’ War as a minister, and Britain won Canada and much of India.', 'Pittsburgh is named after him.', 'He collapsed while speaking in the House of Lords, and died a month later.'],
  },
  grafton: {
    born: '28 September 1735', died: '14 March 1811, Euston, Suffolk',
    know: ['He was descended from Charles II, through one of the king’s mistresses.', 'He shocked people by taking his mistress, Nancy Parsons, to the opera.'],
  },
  north: {
    born: '13 April 1732, London', died: '5 August 1792, London',
    know: ['He looked so like George III that people wondered if they were half-brothers.', 'He was blind in his last years.'],
  },
  shelburne: {
    born: '2 May 1737, Dublin', died: '7 May 1805, London',
    know: ['He was one of the first prime ministers born in Ireland.', 'He supported the scientist Joseph Priestley, who discovered oxygen while working for him.'],
  },
  portland: {
    born: '14 April 1738, Bulstrode Park, Buckinghamshire', died: '30 October 1809, London',
    know: ['There were 24 years between his two terms, the longest gap of any prime minister.', 'He led a Whig government the first time and a Tory one the second.'],
  },
  pitt: {
    born: '28 May 1759, Hayes, Kent', died: '23 January 1806, Putney',
    know: ['His father, the elder Pitt, had been prime minister too.', 'He was the last prime minister to die at 46 or younger.'],
  },
  addington: {
    born: '30 May 1757, London', died: '15 February 1844, Richmond Park',
    know: ['His father had been the doctor of the elder Pitt’s family, and he and the younger Pitt were childhood friends.', 'A rhyme went: “Pitt is to Addington as London is to Paddington.”'],
  },
  'w-grenville': {
    born: '25 October 1759, Wotton Underwood, Buckinghamshire', died: '12 January 1834, Burnham, Buckinghamshire',
    know: ['His father, George Grenville, had been prime minister, and Pitt the Younger was his cousin.'],
  },
  perceval: {
    born: '1 November 1762, London', died: '11 May 1812, London',
    know: ['He had thirteen children, twelve of whom lived.', 'The man who shot him, John Bellingham, was a merchant who blamed the government for his time in a Russian prison.'],
  },
  liverpool: {
    born: '7 June 1770, London', died: '4 December 1828, Kingston upon Thames',
    know: ['As a young man he saw the storming of the Bastille in Paris.', 'No one since has been prime minister for as long.'],
  },
  canning: {
    born: '11 April 1770, London', died: '8 August 1827, Chiswick',
    know: ['His mother was an actress, which some people held against him.', 'He fought a duel with another minister, Lord Castlereagh, in 1809, and was shot in the thigh.'],
  },
  goderich: {
    born: '1 November 1782, Skelton-on-Ure, Yorkshire', died: '28 January 1859, Putney Heath',
    know: ['He is the only prime minister who never faced Parliament while in the job.', 'His nicknames were “Prosperity Robinson” and “Goody Goderich”.', 'His son, born at 10 Downing Street, became Viceroy of India.'],
  },
  wellington: {
    born: '1 May 1769, Dublin', died: '14 September 1852, Walmer, Kent',
    know: ['He beat Napoleon at Waterloo, thirteen years before he first became prime minister.', '“Iron Duke” was a joke about the iron shutters he put up when crowds broke his windows.', 'Wellington boots are named after him.'],
  },
  grey: {
    born: '13 March 1764, Fallodon, Northumberland', died: '17 July 1845, Howick, Northumberland',
    know: ['Earl Grey tea is named after him.', 'He had a daughter with Georgiana, Duchess of Devonshire. The film The Duchess is about it.'],
  },
  melbourne: {
    born: '15 March 1779, London', died: '24 November 1848, Brocket Hall, Hertfordshire',
    know: ['The city of Melbourne is named after him.', 'His wife, Lady Caroline Lamb, had an affair with Lord Byron, and called the poet “mad, bad and dangerous to know”.'],
  },
  peel: {
    born: '5 February 1788, Bury, Lancashire', died: '2 July 1850, London',
    know: ['As Home Secretary he set up the Metropolitan Police in 1829. “Bobbies” and “peelers” are named after him.', 'He died after being thrown by his horse near Hyde Park.'],
  },
  russell: {
    born: '18 August 1792, London', died: '28 May 1878, Richmond Park',
    know: ['His grandson was the philosopher Bertrand Russell.', 'He was very small. When he married a widow, he was nicknamed “the widow’s mite”.'],
  },
  derby: {
    born: '29 March 1799, Knowsley, Lancashire', died: '23 October 1869, Knowsley, Lancashire',
    know: ['He led the Conservatives for 22 years, longer than anyone else has.', 'The Derby horse race is named after his grandfather.', 'He translated the Iliad.'],
  },
  aberdeen: {
    born: '28 January 1784, Edinburgh', died: '14 December 1860, London',
    know: ['He was an orphan by the age of eleven, and Pitt the Younger became one of his guardians.', 'He wore mourning for his first wife for the rest of his life.'],
  },
  palmerston: {
    born: '20 October 1784, London', died: '18 October 1865, Brocket Hall, Hertfordshire',
    know: ['He was 70 when he first became prime minister, the oldest to start.', 'He sat in Parliament for 58 years, most of them as a minister.', 'He was called “Lord Cupid” for his love affairs.'],
  },
  disraeli: {
    born: '21 December 1804, London', died: '19 April 1881, London',
    know: ['He was born Jewish, and is the only prime minister so far who was. He was baptised at 12.', 'He wrote novels all his life, including Sybil and Coningsby.', 'His last words on hearing that Queen Victoria might visit are said to have been: “She would only ask me to take a message to Albert.”'],
  },
  gladstone: {
    born: '29 December 1809, Liverpool', died: '19 May 1898, Hawarden, Flintshire',
    know: ['He was prime minister four times, more than anyone else.', 'He cut down trees for exercise.', 'Queen Victoria couldn’t stand him. She said he spoke to her as if she were a public meeting.'],
  },
  salisbury: {
    born: '3 February 1830, Hatfield, Hertfordshire', died: '22 August 1903, Hatfield, Hertfordshire',
    know: ['“Bob’s your uncle” is often said to come from him giving a good job to his nephew, Arthur Balfour.', 'His house, Hatfield, was one of the first in Britain with electric light.'],
  },
  rosebery: {
    born: '7 May 1847, London', died: '21 May 1929, Epsom, Surrey',
    know: ['He is said to have had three wishes: to marry an heiress, win the Derby and become prime minister. He did all three.'],
  },
  balfour: {
    born: '25 July 1848, Whittingehame, East Lothian', died: '19 March 1930, Woking, Surrey',
    know: ['Lord Salisbury, prime minister before him, was his uncle.', 'As Foreign Secretary in 1917 he wrote the Balfour Declaration, backing a home for the Jewish people in Palestine.'],
  },
  'campbell-bannerman': {
    born: '7 September 1836, Glasgow', died: '22 April 1908, 10 Downing Street',
    know: ['He was the first to be officially called “prime minister”.', 'He is the only prime minister to have died in 10 Downing Street. He had resigned 19 days before, but was too ill to move.'],
  },
  asquith: {
    born: '12 September 1852, Morley, Yorkshire', died: '15 February 1928, Sutton Courtenay, Berkshire',
    know: ['His eldest son, Raymond, was killed on the Somme in 1916.', 'The actress Helena Bonham Carter is his great-granddaughter.'],
  },
  'lloyd-george': {
    born: '17 January 1863, Manchester', died: '26 March 1945, Llanystumdwy, north Wales',
    know: ['He grew up speaking Welsh, the only prime minister whose first language wasn’t English.', 'He sold peerages for party funds.'],
  },
  law: {
    born: '16 September 1858, Kingston, New Brunswick, now in Canada', died: '30 October 1923, London',
    know: ['He was the first prime minister born outside the British Isles.', 'Asquith is supposed to have called him “the Unknown Prime Minister” at his funeral.'],
  },
  baldwin: {
    born: '3 August 1867, Bewdley, Worcestershire', died: '14 December 1947, Stourport-on-Severn, Worcestershire',
    know: ['The writer Rudyard Kipling was his cousin.', 'He is the only prime minister to have served under three monarchs.'],
  },
  macdonald: {
    born: '12 October 1866, Lossiemouth, Moray', died: '9 November 1937, On a ship in the Atlantic',
    know: ['His parents, a farm worker and a housemaid, weren’t married, and he left school at 15.', 'In 1929 he appointed the first woman in the Cabinet, Margaret Bondfield.'],
  },
  chamberlain: {
    born: '18 March 1869, Birmingham', died: '9 November 1940, Heckfield, Hampshire',
    know: ['As a young man he spent years on an island in the Bahamas, failing to grow sisal.', 'He died of cancer six months after leaving office.'],
  },
  churchill: {
    born: '30 November 1874, Blenheim Palace, Oxfordshire', died: '24 January 1965, London',
    know: ['He won the Nobel Prize in Literature in 1953.', 'His mother, Jennie Jerome, was American.', 'He was given a state funeral in 1965.'],
  },
  attlee: {
    born: '3 January 1883, Putney', died: '8 October 1967, London',
    know: ['He was wounded in the First World War, and was among the last men to leave Gallipoli.', 'He had been Churchill’s deputy during the war.'],
  },
  eden: {
    born: '12 June 1897, Rushyford, County Durham', died: '14 January 1977, Alvediston, Wiltshire',
    know: ['He won the Military Cross in the First World War.', 'He had been Foreign Secretary three times. He resigned the first time, in 1938, over how to deal with Mussolini.'],
  },
  macmillan: {
    born: '10 February 1894, London', died: '29 December 1986, Horsted Keynes, West Sussex',
    know: ['He was badly wounded on the Somme, and lay in a shell hole reading Aeschylus in Greek.', 'His family owned the publisher Macmillan.', 'He was nicknamed “Supermac”.'],
  },
  'douglas-home': {
    born: '2 July 1903, London', died: '9 October 1995, Coldstream, Scottish Borders',
    know: ['He is the only prime minister to have played first-class cricket.', 'For twenty days he was prime minister without a seat in either House of Parliament.'],
  },
  wilson: {
    born: '11 March 1916, Huddersfield', died: '23 May 1995, London',
    know: ['He won four general elections out of five.', 'He was seldom seen in public without his pipe, but smoked cigars in private.'],
  },
  heath: {
    born: '9 July 1916, Broadstairs, Kent', died: '17 July 2005, Salisbury',
    know: ['He conducted orchestras, and won the Sydney to Hobart yacht race in 1969.', 'He never forgave Margaret Thatcher for taking his place as party leader.'],
  },
  callaghan: {
    born: '27 March 1912, Portsmouth', died: '26 March 2005, Ringmer, East Sussex',
    know: ['He is the only person to have been Chancellor, Home Secretary, Foreign Secretary and prime minister.', 'He died the day before his 93rd birthday, eleven days after his wife Audrey.'],
  },
  thatcher: {
    born: '13 October 1925, Grantham, Lincolnshire', died: '8 April 2013, London',
    know: ['She was a grocer’s daughter, and worked as a chemist before she became a barrister.', 'A Soviet newspaper gave her the name “Iron Lady” in 1976.'],
  },
  major: {
    born: '29 March 1943, St Helier, Surrey',
    know: ['His father had been a music hall performer, and he left school at 16.', 'He loves cricket. He went to the Oval on the day he left office.'],
  },
  blair: {
    born: '6 May 1953, Edinburgh',
    know: ['At 43 he was the youngest prime minister since 1812.', 'At Oxford he sang in a rock band called Ugly Rumours.', 'His son Leo was the first child born to a serving prime minister for over 150 years.'],
  },
  brown: {
    born: '20 February 1951, Giffnock, near Glasgow',
    know: ['He lost the sight in one eye in a rugby accident at 16.', 'He had been Chancellor for ten years, the longest for almost two centuries.'],
  },
  cameron: {
    born: '9 October 1966, London',
    know: ['He is descended from William IV, through one of the king’s mistresses.', 'He came back as Foreign Secretary in 2023.'],
  },
  may: {
    born: '1 October 1956, Eastbourne, East Sussex',
    know: ['She was the second woman to be prime minister, and had been Home Secretary for six years.', 'Her father was a vicar.', 'She once said the naughtiest thing she had done was run through fields of wheat.'],
  },
  johnson: {
    born: '19 June 1964, New York',
    know: ['He had been a journalist, and Mayor of London during the 2012 Olympics.', 'His full name is Alexander Boris de Pfeffel Johnson.'],
  },
  truss: {
    born: '26 July 1975, Oxford',
    know: ['She was the last of Elizabeth II’s fifteen prime ministers. The Queen died two days after appointing her.', 'A newspaper set up a camera to see if a lettuce would outlast her. It did.'],
  },
  sunak: {
    born: '12 May 1980, Southampton',
    know: ['He was the first Hindu prime minister, and at 42 the youngest for more than 200 years.', 'His parents, a doctor and a pharmacist, were of Indian descent and born in East Africa.'],
  },
  starmer: {
    born: '2 September 1962, Southwark, London',
    know: ['He was named after Keir Hardie, the first leader of the Labour Party.', 'He had been a human rights lawyer, and ran the Crown Prosecution Service.'],
  },
  burnham: {
    born: '7 January 1970, Aintree, near Liverpool',
    know: ['As mayor he brought Greater Manchester’s buses back under public control.', 'He is a lifelong Everton supporter.', 'He had stood for the Labour leadership twice before, in 2010 and 2015.'],
  },
};

export const TERMS = {
  'walpole-1': {
    from: '3 April 1721', to: '11 February 1742', before: 'First Lord of the Treasury once before',
    text: 'He took charge after the South Sea Bubble, a financial crash that ruined thousands. Nobody was called prime minister then, but he ran the government for the king and controlled Parliament, and is counted as the first.',
    events: [['1721', 'Takes charge after the South Sea Bubble bursts'], ['1733', 'Has to drop a plan to tax wine and tobacco'], ['1739', 'Is pushed into the War of Jenkins’ Ear against Spain'], ['1742', 'Loses control of Parliament and resigns']],
  },
  'wilmington-1': {
    from: '16 February 1742', to: '2 July 1743', before: 'Lord President of the Council',
    text: 'He was close to George II, who had wanted him instead of Walpole fifteen years before. By now he was old and often ill, and the real power was with Lord Carteret.',
    events: [['1742', 'Takes over after Walpole’s fall'], ['1743', 'George II leads his troops at Dettingen, the last British king to do so'], ['1743', 'Dies in office']],
  },
  'pelham-1': {
    from: '27 August 1743', to: '6 March 1754', before: 'Paymaster of the Forces',
    text: 'A calm, careful man who had learned politics from Walpole. He ended an expensive war in Europe and cut the national debt.',
    events: [['1745', 'Bonnie Prince Charlie lands in Scotland'], ['1746', 'The Jacobites are beaten at Culloden'], ['1748', 'Peace with France'], ['1752', 'Britain changes its calendar, and loses eleven days'], ['1754', 'Dies in office']],
  },
  'newcastle-1': {
    from: '16 March 1754', to: '11 November 1756', before: 'Secretary of State',
    text: 'He took over when his brother, Henry Pelham, died. He was a tireless fixer, but had no luck as a war leader.',
    events: [['1755', 'A British army is destroyed near what is now Pittsburgh'], ['1756', 'The Seven Years’ War begins, and Minorca is lost to France'], ['1756', 'Resigns']],
  },
  'devonshire-1': {
    from: '16 November 1756', to: '29 June 1757', before: 'Lord Lieutenant of Ireland',
    text: 'The king asked him to be the head of a government that was really led by William Pitt the Elder. It lasted seven months.',
    events: [['1756', 'Takes over from Newcastle'], ['1757', 'Admiral Byng is shot on his own ship for failing to save Minorca'], ['1757', 'Clive wins at Plassey in India']],
  },
  'newcastle-2': {
    from: '29 June 1757', to: '26 May 1762', before: 'Prime minister, until seven months before',
    text: 'This time he shared power with his rival, Pitt the Elder. Newcastle found the votes and the money, and Pitt ran the war.',
    events: [['1757', 'Forms a government with Pitt'], ['1759', 'The “year of victories”, with Quebec taken and an invasion fleet beaten'], ['1760', 'George III becomes king'], ['1762', 'Is pushed out by the new king’s friends']],
  },
  'bute-1': {
    from: '26 May 1762', to: '8 April 1763', before: 'Secretary of State',
    text: 'George III’s old tutor was the first Tory in charge, and the first Scot. He ended the Seven Years’ War, but he was hated, and burned in effigy, and soon gave up.',
    events: [['1763', 'The Treaty of Paris gives Britain Canada and Florida'], ['1763', 'A tax on cider causes riots, and he resigns']],
  },
  'g-grenville-1': {
    from: '16 April 1763', to: '10 July 1765', before: 'First Lord of the Admiralty',
    text: 'The war had been won, but it had to be paid for. He decided that the American colonies should help, and taxed them.',
    events: [['1763', 'Has the journalist John Wilkes arrested for attacking the king’s speech'], ['1765', 'The Stamp Act taxes paper in America, and starts riots'], ['1765', 'The king, tired of his lectures, dismisses him']],
  },
  'rockingham-1': {
    from: '13 July 1765', to: '30 July 1766', before: 'Never been a minister',
    text: 'He was 35 and had never held a government job, but led a large group of Whigs. His government lasted a year.',
    events: [['1766', 'Repeals the Stamp Act, to cheers in America'], ['1766', 'Passes another act saying Parliament still has the right to tax America'], ['1766', 'The king replaces him']],
  },
  'chatham-1': {
    from: '30 July 1766', to: '14 October 1768', before: 'Leader of the war effort, as Secretary of State',
    text: 'Everyone hoped for the great war leader of the 1750s. But he had gone to the House of Lords as Earl of Chatham, and was so ill, in body and mind, that he saw almost nobody.',
    events: [['1766', 'Forms a government and becomes an earl'], ['1767', 'While he is ill, his Chancellor taxes the tea going to America'], ['1768', 'Captain Cook sails for the Pacific'], ['1768', 'Resigns']],
  },
  'grafton-1': {
    from: '14 October 1768', to: '28 January 1770', before: 'First Lord of the Treasury under Pitt',
    text: 'He had already been running things while Chatham was ill. He was 33, and would often rather have been at the races.',
    events: [['1768', 'Troops are sent to Boston'], ['1769', 'John Wilkes is elected again and again, and thrown out of Parliament each time'], ['1770', 'Resigns']],
  },
  'north-1': {
    from: '28 January 1770', to: '27 March 1782', before: 'Chancellor of the Exchequer',
    text: 'A clever, good-humoured man who kept the money in order. He is remembered for losing America. He asked to resign many times, but George III wouldn’t let him.',
    events: [['1773', 'The Boston Tea Party'], ['1775', 'War begins in America'], ['1776', 'The Declaration of Independence'], ['1780', 'The Gordon Riots, against rights for Catholics, wreck parts of London'], ['1781', 'The British surrender at Yorktown. He is said to have cried: “Oh God! It is all over!”']],
  },
  'rockingham-2': {
    from: '27 March 1782', to: '1 July 1782', before: 'Prime minister, sixteen years before',
    text: 'He came back to make peace with America, but died of flu fourteen weeks later.',
    events: [['1782', 'Peace talks with the Americans begin in Paris'], ['1782', 'Ireland’s parliament is given more power'], ['1782', 'Dies in office']],
  },
  'shelburne-1': {
    from: '4 July 1782', to: '26 March 1783', before: 'Home Secretary',
    text: 'He gave the United States generous terms, because he hoped to trade with it. His enemies joined together to vote him out.',
    events: [['1782', 'Peace is agreed with the United States'], ['1783', 'The old rivals Fox and North join up and defeat him']],
  },
  'portland-1': {
    from: '2 April 1783', to: '18 December 1783', before: 'Lord Lieutenant of Ireland',
    text: 'He was the respectable face of a government run by Charles James Fox and Lord North, who had been bitter enemies. George III hated it, and got rid of it as soon as he could.',
    events: [['1783', 'The peace treaty with the United States is signed'], ['1783', 'The king tells the Lords to throw out a bill on India, and dismisses him']],
  },
  'pitt-1': {
    from: '19 December 1783', to: '14 March 1801', before: 'Chancellor of the Exchequer',
    text: 'People laughed at “a kingdom trusted to a schoolboy’s care”, but he stayed for 17 years. He repaired the country’s finances, then had to fight revolutionary France.',
    events: [['1788', 'The first convicts reach Australia, and George III’s illness begins'], ['1793', 'War with France'], ['1799', 'Brings in the first income tax'], ['1801', 'Joins Ireland to Great Britain, then resigns when the king won’t give Catholics more rights']],
  },
  'addington-1': {
    from: '17 March 1801', to: '10 May 1804', before: 'Speaker of the House of Commons',
    text: 'He made peace with Napoleon, and many people were glad of it. It lasted fourteen months. When war came back, they wanted Pitt.',
    events: [['1801', 'Nelson wins at Copenhagen'], ['1802', 'The Peace of Amiens'], ['1803', 'War with France again'], ['1804', 'Resigns']],
  },
  'pitt-2': {
    from: '10 May 1804', to: '23 January 1806', before: 'Prime minister, three years before',
    text: 'He built an alliance against Napoleon, but was worn out and drinking heavily. News of Napoleon’s win at Austerlitz is said to have broken him.',
    events: [['1805', 'Nelson wins at Trafalgar'], ['1805', 'Napoleon beats Austria and Russia at Austerlitz'], ['1806', 'Dies in office, aged 46']],
  },
  'w-grenville-1': {
    from: '11 February 1806', to: '25 March 1807', before: 'Foreign Secretary, under Pitt',
    text: 'He brought together the best people from all sides, so his government was called the “Ministry of All the Talents”. It did one great thing.',
    events: [['1806', 'Fox, the Foreign Secretary, dies'], ['1807', 'The slave trade is abolished across the empire'], ['1807', 'Falls out with the king over rights for Catholics']],
  },
  'portland-2': {
    from: '31 March 1807', to: '4 October 1809', before: 'Home Secretary, some years before',
    text: 'He was nearly 69 and ill, and left his ministers to get on with it. Two of them, Canning and Castlereagh, ended up shooting at each other.',
    events: [['1808', 'The Peninsular War against France begins, in Portugal and Spain'], ['1809', 'Canning and Castlereagh fight a duel'], ['1809', 'Resigns, and dies the same month']],
  },
  'perceval-1': {
    from: '4 October 1809', to: '11 May 1812', before: 'Chancellor of the Exchequer',
    text: 'A small, religious lawyer who kept the war against Napoleon going when many wanted to stop. He was shot in the lobby of the House of Commons.',
    events: [['1811', 'George III’s son becomes Prince Regent'], ['1811', 'The Luddites begin smashing machines'], ['1812', 'Murdered by John Bellingham']],
  },
  'liverpool-1': {
    from: '8 June 1812', to: '9 April 1827', before: 'Secretary of State for War',
    text: 'He was not a showy man, but he kept a quarrelling government together for almost 15 years, through the end of the wars with Napoleon and the hard times after.',
    events: [['1815', 'Waterloo'], ['1819', 'Peterloo: cavalry charge a crowd asking for the vote in Manchester'], ['1820', 'A plot to murder the whole Cabinet is caught in Cato Street'], ['1827', 'Has a stroke and resigns']],
  },
  'canning-1': {
    from: '12 April 1827', to: '8 August 1827', before: 'Foreign Secretary',
    text: 'He was a brilliant speaker who had backed the new countries of South America. Half the government refused to serve under him, and his health gave way.',
    events: [['1827', 'Takes over from Liverpool'], ['1827', 'Agrees with France and Russia to help Greece win its freedom'], ['1827', 'Dies in office, after 119 days']],
  },
  'goderich-1': {
    from: '31 August 1827', to: '21 January 1828', before: 'Secretary of State for War',
    text: 'A kind man who had been a good Chancellor, but couldn’t control his own ministers. George IV called him “a damned, snivelling, blubbering blockhead”.',
    events: [['1827', 'A British, French and Russian fleet wins at Navarino, for Greece'], ['1828', 'Resigns after 144 days']],
  },
  'wellington-1': {
    from: '22 January 1828', to: '16 November 1830', before: 'Commander-in-Chief of the army',
    text: 'The hero of Waterloo was used to giving orders. He said of his first Cabinet: “I gave them their orders and they wanted to stay and discuss them.”',
    events: [['1829', 'Catholics are allowed to sit in Parliament, and he fights a duel over it'], ['1830', 'The Liverpool and Manchester Railway opens'], ['1830', 'Says Parliament needs no reform, and is voted out']],
  },
  'grey-1': {
    from: '22 November 1830', to: '9 July 1834', before: 'Foreign Secretary, over twenty years before',
    text: 'He had asked for a fairer Parliament since he was a young man. At 66 he got it, after riots and a fight with the House of Lords.',
    events: [['1832', 'The Great Reform Act gives more men the vote, and ends the “rotten boroughs”'], ['1833', 'Slavery is abolished in most of the empire'], ['1834', 'Resigns over Ireland']],
  },
  'melbourne-1': {
    from: '16 July 1834', to: '14 November 1834', before: 'Home Secretary',
    text: 'An easy-going man who wasn’t sure he wanted the job. William IV dismissed him, the last time a king or queen has done that to a prime minister.',
    events: [['1834', 'The new Poor Law sends people without money to workhouses, a month after he starts'], ['1834', 'The Houses of Parliament burn down'], ['1834', 'Dismissed by William IV']],
  },
  'wellington-2': {
    from: '17 November 1834', to: '9 December 1834', before: 'Prime minister, four years before',
    text: 'The king wanted Robert Peel, but he was on holiday in Italy. Wellington looked after things for three weeks, and did almost every government job himself.',
    events: [['1834', 'Holds the fort until Peel gets home']],
  },
  'peel-1': {
    from: '10 December 1834', to: '8 April 1835', before: 'Home Secretary',
    text: 'He never had enough votes in Parliament, and lasted four months. But his letter to his voters in Tamworth set out what the Conservative Party would stand for.',
    events: [['1834', 'The Tamworth Manifesto'], ['1835', 'Beaten in Parliament six times, he resigns']],
  },
  'melbourne-2': {
    from: '18 April 1835', to: '30 August 1841', before: 'Prime minister, five months before',
    text: 'Victoria came to the throne at 18, and he spent hours a day teaching her how to be queen. She thought of him almost as a father.',
    events: [['1837', 'Victoria becomes queen'], ['1838', 'The Chartists call for votes for all men'], ['1840', 'The penny post begins, and Victoria marries Albert'], ['1841', 'Loses an election']],
  },
  'peel-2': {
    from: '30 August 1841', to: '29 June 1846', before: 'Prime minister, six years before',
    text: 'He brought income tax back, and cut the taxes on hundreds of goods. When the potato crop failed in Ireland he ended the Corn Laws, which had kept bread dear. His own party never forgave him.',
    events: [['1842', 'Income tax returns'], ['1845', 'The Irish potato famine begins'], ['1846', 'Repeals the Corn Laws, and is voted out the same day']],
  },
  'russell-1': {
    from: '30 June 1846', to: '21 February 1852', before: 'Home Secretary, some years before',
    text: 'He had helped to write the Great Reform Act. As prime minister he did far too little for Ireland, where about a million people starved or died of disease.',
    events: [['1847', 'The worst year of the Irish famine'], ['1848', 'Revolutions across Europe, and a huge Chartist meeting in London'], ['1851', 'The Great Exhibition in the Crystal Palace'], ['1852', 'Voted out, with help from Palmerston']],
  },
  'derby-1': {
    from: '23 February 1852', to: '17 December 1852', before: 'Secretary of State for War',
    text: 'So few of his ministers were known that the deaf old Duke of Wellington kept shouting “Who? Who?” as their names were read out.',
    events: [['1852', 'Wellington dies, and is given a huge state funeral'], ['1852', 'Disraeli’s budget is defeated, and the government falls']],
  },
  'aberdeen-1': {
    from: '19 December 1852', to: '30 January 1855', before: 'Foreign Secretary, under Peel',
    text: 'He led a coalition of Whigs and Peel’s followers. He hated war, but slid into one with Russia, and it was run so badly that Parliament voted him out.',
    events: [['1853', 'Gladstone’s first budget'], ['1854', 'The Crimean War: the Charge of the Light Brigade, and Florence Nightingale'], ['1855', 'Loses a vote on how the war was run']],
  },
  'palmerston-1': {
    from: '6 February 1855', to: '19 February 1858', before: 'Home Secretary',
    text: 'The public loved him because he stood up for Britain everywhere, loudly. He was brought in to win the Crimean War, and did.',
    events: [['1856', 'The Crimean War ends'], ['1857', 'The Indian Rebellion'], ['1858', 'Falls after a plot to kill the French emperor turns out to have been planned in England']],
  },
  'derby-2': {
    from: '20 February 1858', to: '11 June 1859', before: 'Prime minister, five years before',
    text: 'He had no majority again, but this government did more than his first. It took India away from the East India Company.',
    events: [['1858', 'The Crown takes over India'], ['1858', 'The “Great Stink” from the Thames makes Parliament pay for London’s sewers'], ['1859', 'Defeated in Parliament']],
  },
  'palmerston-2': {
    from: '12 June 1859', to: '18 October 1865', before: 'Prime minister, a year before',
    text: 'Whigs, Peel’s followers and radicals joined together under him as the Liberal Party. He was still winning elections at 80.',
    events: [['1859', 'Darwin publishes On the Origin of Species'], ['1861', 'Prince Albert dies, and the American Civil War begins'], ['1863', 'The first underground railway opens, in London'], ['1865', 'Dies in office, two days before he would have been 81']],
  },
  'russell-2': {
    from: '29 October 1865', to: '26 June 1866', before: 'Foreign Secretary',
    text: 'Now Earl Russell, and in the House of Lords. He tried to give more working men the vote, but some of his own side joined the Conservatives to stop him.',
    events: [['1866', 'The first telegraph cable to work for long is being laid across the Atlantic'], ['1866', 'His reform bill is defeated, and he resigns']],
  },
  'derby-3': {
    from: '28 June 1866', to: '25 February 1868', before: 'Prime minister, seven years before',
    text: 'He and Disraeli surprised everyone by giving the vote to more men than the Liberals had dared to. He called it “a leap in the dark”.',
    events: [['1867', 'The Second Reform Act roughly doubles the number of voters'], ['1867', 'Canada becomes a self-governing dominion'], ['1868', 'Resigns because of his gout']],
  },
  'disraeli-1': {
    from: '27 February 1868', to: '1 December 1868', before: 'Chancellor of the Exchequer',
    text: 'A novelist, a dandy and an outsider, he had finally reached the top. He had only ten months before the voters turned to Gladstone.',
    events: [['1868', 'The last public hanging in Britain'], ['1868', 'Loses the election, and resigns without waiting for Parliament to meet']],
  },
  'gladstone-1': {
    from: '3 December 1868', to: '17 February 1874', before: 'Chancellor of the Exchequer',
    text: 'He was chopping down a tree when he heard he would be prime minister, and said: “My mission is to pacify Ireland.” His first government changed more than almost any other of the century.',
    events: [['1869', 'The Church of Ireland loses its official position'], ['1870', 'An act sets up schools for all young children'], ['1872', 'Voting becomes secret'], ['1874', 'Loses the election. He blamed the brewers and publicans']],
  },
  'disraeli-2': {
    from: '20 February 1874', to: '21 April 1880', before: 'Prime minister, five years before',
    text: 'Queen Victoria adored him. He gave her a new title, and played for high stakes abroad, but also passed laws on housing, health and factories.',
    events: [['1875', 'Buys Britain a large share of the Suez Canal'], ['1876', 'Makes Victoria Empress of India, and becomes Earl of Beaconsfield'], ['1878', 'Comes home from the Congress of Berlin claiming “peace with honour”'], ['1879', 'War with the Zulus']],
  },
  'gladstone-2': {
    from: '23 April 1880', to: '9 June 1885', before: 'Prime minister, six years before',
    text: 'He came back after a famous speaking tour of Midlothian. He had attacked Disraeli’s wars, but soon had his own in Egypt and Sudan.',
    events: [['1882', 'Britain occupies Egypt'], ['1884', 'The Third Reform Act gives most men the vote'], ['1885', 'General Gordon is killed at Khartoum before help arrives']],
  },
  'salisbury-1': {
    from: '23 June 1885', to: '28 January 1886', before: 'Foreign Secretary',
    text: 'He took over without an election, and led a minority for seven months. He was a gloomy, clever man who liked foreign affairs best, and did that job as well.',
    events: [['1885', 'Britain takes over Upper Burma'], ['1886', 'Loses a vote soon after the election']],
  },
  'gladstone-3': {
    from: '1 February 1886', to: '20 July 1886', before: 'Prime minister, seven months before',
    text: 'He had decided that Ireland should have its own parliament. Many Liberals couldn’t accept it, and the party broke in two.',
    events: [['1886', 'The first Home Rule bill is defeated in the Commons'], ['1886', 'Loses the election']],
  },
  'salisbury-2': {
    from: '25 July 1886', to: '11 August 1892', before: 'Prime minister, six months before',
    text: 'He kept Britain out of alliances and shared out much of Africa with the other powers on maps. He had help from the Liberals who had left Gladstone.',
    events: [['1887', 'Victoria’s Golden Jubilee'], ['1888', 'County councils are set up, and Jack the Ripper kills in London'], ['1890', 'Swaps the island of Heligoland for control of Zanzibar'], ['1891', 'Primary schools become free']],
  },
  'gladstone-4': {
    from: '15 August 1892', to: '2 March 1894', before: 'Prime minister, six years before',
    text: 'He was 82, and came back to try Home Rule for Ireland once more. He was the oldest person ever to be prime minister.',
    events: [['1893', 'The Commons passes his second Home Rule bill, but the Lords throw it out by 419 to 41'], ['1894', 'Retires at 84']],
  },
  'rosebery-1': {
    from: '5 March 1894', to: '22 June 1895', before: 'Foreign Secretary',
    text: 'He was rich, witty and a fine speaker, but hated the work and couldn’t sleep. His Cabinet quarrelled, and the House of Lords blocked nearly everything.',
    events: [['1894', 'Death duties are brought in. Tower Bridge opens, and his horse wins the Derby'], ['1895', 'His horse wins the Derby again. He loses a vote and resigns with relief']],
  },
  'salisbury-3': {
    from: '25 June 1895', to: '11 July 1902', before: 'Prime minister, three years before',
    text: 'The British Empire was near its biggest. He saw it through Victoria’s Diamond Jubilee and a hard war in South Africa, and her death.',
    events: [['1897', 'Victoria’s Diamond Jubilee'], ['1899', 'The Boer War begins'], ['1901', 'Victoria dies'], ['1902', 'The Boer War ends, and he retires']],
  },
  'balfour-1': {
    from: '12 July 1902', to: '4 December 1905', before: 'Leader of the House of Commons',
    text: 'A clever, languid man who wrote books of philosophy. His party tore itself apart over whether to tax goods from outside the empire.',
    events: [['1902', 'An act puts councils in charge of schools'], ['1904', 'The Entente Cordiale with France'], ['1905', 'Resigns, hoping that the Liberals can’t form a government. They could']],
  },
  'campbell-bannerman-1': {
    from: '5 December 1905', to: '3 April 1908', before: 'Leader of the Opposition',
    text: 'A plain, kindly Scot who had called the way the Boer War was fought “methods of barbarism”. He won one of the biggest victories in any election.',
    events: [['1906', 'The Liberals win nearly 400 seats, and unions are protected when they strike'], ['1907', 'Agreement with Russia'], ['1908', 'Resigns, ill, and dies 19 days later']],
  },
  'asquith-1': {
    from: '5 April 1908', to: '5 December 1916', before: 'Chancellor of the Exchequer',
    text: 'His government laid the ground for the welfare state, and took away the House of Lords’ power to block laws for good. He was less suited to running a world war.',
    events: [['1909', 'Old-age pensions begin. Lloyd George’s “People’s Budget” taxes the rich'], ['1911', 'The Parliament Act limits the Lords'], ['1913', 'The suffragette Emily Davison dies at the Derby'], ['1914', 'Britain goes to war with Germany'], ['1916', 'The Easter Rising and the Somme. He is pushed out']],
  },
  'lloyd-george-1': {
    from: '6 December 1916', to: '19 October 1922', before: 'Secretary of State for War',
    text: 'The “Welsh Wizard” ran the war with huge energy, and helped to write the peace. He depended on the Conservatives, who dropped him when they had had enough.',
    events: [['1918', 'Victory. All men over 21 and many women over 30 get the vote'], ['1919', 'The Treaty of Versailles'], ['1921', 'A treaty creates the Irish Free State'], ['1922', 'Conservative MPs vote to leave his coalition']],
  },
  'law-1': {
    from: '23 October 1922', to: '20 May 1923', before: 'Leader of the House of Commons, until the year before',
    text: 'He had led the Conservatives for ten years, and won an election promising “tranquillity”. He had throat cancer, and could hardly speak by the end.',
    events: [['1922', 'Wins the election, with Labour second for the first time'], ['1923', 'Resigns, and dies five months later']],
  },
  'baldwin-1': {
    from: '22 May 1923', to: '22 January 1924', before: 'Chancellor of the Exchequer',
    text: 'A calm ironmaster’s son who liked to be seen with a pipe and pigs. He called an election to get backing for taxes on imports, which he didn’t have to do, and lost his majority.',
    events: [['1923', 'The election leaves nobody with a majority'], ['1924', 'Loses a vote, and Labour takes over']],
  },
  'macdonald-1': {
    from: '22 January 1924', to: '4 November 1924', before: 'Leader of the Opposition',
    text: 'He was the first prime minister from the Labour Party, and the first from a working-class family. He had no majority, so did little but show that Labour could govern.',
    events: [['1924', 'A housing act pays for hundreds of thousands of council houses'], ['1924', 'Recognises the Soviet Union'], ['1924', 'Loses the election after a forged letter, said to be from Moscow, is printed']],
  },
  'baldwin-2': {
    from: '4 November 1924', to: '4 June 1929', before: 'Prime minister, nine months before',
    text: 'He had a huge majority and wanted a quiet life. His hardest test was a strike by over a million and a half workers in support of the coal miners.',
    events: [['1926', 'The General Strike lasts nine days'], ['1928', 'Women get the vote at 21, the same as men'], ['1929', 'Loses the election']],
  },
  'macdonald-2': {
    from: '5 June 1929', to: '7 June 1935', before: 'Prime minister, four years before',
    text: 'The Depression put nearly three million out of work. When his ministers wouldn’t cut the dole, he formed a government with the Conservatives and Liberals. Labour called it a betrayal.',
    events: [['1929', 'The Wall Street Crash'], ['1931', 'Forms the National Government, and is thrown out of the Labour Party'], ['1932', 'Mass trespass on Kinder Scout'], ['1935', 'Resigns, his health failing']],
  },
  'baldwin-3': {
    from: '7 June 1935', to: '28 May 1937', before: 'Lord President of the Council',
    text: 'He had really been the power behind MacDonald for four years. He handled the king who wanted to marry a divorced American so well that he left to applause.',
    events: [['1936', 'The Jarrow March. Edward VIII gives up the throne'], ['1937', 'George VI is crowned, and he retires']],
  },
  'chamberlain-1': {
    from: '28 May 1937', to: '10 May 1940', before: 'Chancellor of the Exchequer',
    text: 'He tried to keep the peace by giving Hitler some of what he wanted. It was popular at the time, and has been held against him ever since.',
    events: [['1938', 'The Munich agreement gives Hitler part of Czechoslovakia'], ['1939', 'Germany invades Poland, and Britain declares war'], ['1940', 'Norway is lost, and his own MPs turn on him']],
  },
  'churchill-1': {
    from: '10 May 1940', to: '26 July 1945', before: 'First Lord of the Admiralty',
    text: 'He became prime minister on the day Germany invaded the Low Countries, at the head of a government of all the main parties. His speeches made him the voice of Britain in the Second World War.',
    events: [['1940', 'Dunkirk, then the Battle of Britain'], ['1941', 'The USA joins the war'], ['1944', 'D-Day'], ['1945', 'Victory in Europe. He loses the election that summer']],
  },
  'attlee-1': {
    from: '26 July 1945', to: '26 October 1951', before: 'Deputy prime minister',
    text: 'A quiet man who said little and got a great deal done. His government took over coal, rail and steel, and built the welfare state in a country almost out of money.',
    events: [['1945', 'The Second World War ends'], ['1947', 'India and Pakistan become independent'], ['1948', 'The National Health Service begins'], ['1950', 'The Korean War'], ['1951', 'Loses the election, though Labour won more votes']],
  },
  'churchill-2': {
    from: '26 October 1951', to: '5 April 1955', before: 'Leader of the Opposition',
    text: 'He was nearly 77, and cared most about avoiding a nuclear war. In 1953 he had a bad stroke, which was kept secret from the public.',
    events: [['1952', 'George VI dies, and Britain tests its first atomic bomb'], ['1953', 'Elizabeth II is crowned'], ['1954', 'Rationing ends, after 14 years'], ['1955', 'Retires at 80']],
  },
  'eden-1': {
    from: '6 April 1955', to: '9 January 1957', before: 'Foreign Secretary',
    text: 'He had waited years to follow Churchill, and won an election at once. Then Egypt’s President Nasser took over the Suez Canal.',
    events: [['1955', 'Wins an election with a bigger majority'], ['1956', 'Attacks Egypt with France and Israel, and has to stop when the United States objects'], ['1957', 'Resigns, ill']],
  },
  'macmillan-1': {
    from: '10 January 1957', to: '18 October 1963', before: 'Chancellor of the Exchequer',
    text: 'He put the party back on its feet after Suez, as wages and spending rose. He saw that the African colonies would soon be independent, and said so.',
    events: [['1957', 'Ghana is the first of Britain’s African colonies to become independent'], ['1960', 'His “wind of change” speech in South Africa'], ['1963', 'France keeps Britain out of the Common Market. The Profumo scandal. He resigns, ill']],
  },
  'douglas-home-1': {
    from: '19 October 1963', to: '16 October 1964', before: 'Foreign Secretary',
    text: 'He was the Earl of Home when he was chosen, and the last prime minister to come from the House of Lords. He gave up his title and won a by-election. He lost the general election by very little.',
    events: [['1963', 'Gives up his earldom'], ['1964', 'Shops are free to set their own prices'], ['1964', 'Loses the election to Labour']],
  },
  'wilson-1': {
    from: '16 October 1964', to: '19 June 1970', before: 'Leader of the Opposition',
    text: 'A sharp economist from Yorkshire who promised a modern Britain. He kept the country out of the Vietnam War, and his time saw big changes in the law on private life.',
    events: [['1965', 'The death penalty for murder is suspended'], ['1966', 'Wins again, by a lot. England win the World Cup'], ['1967', 'The pound is devalued. Abortion and homosexuality are made legal, within limits'], ['1969', 'The Open University is set up, and troops are sent to Northern Ireland']],
  },
  'heath-1': {
    from: '19 June 1970', to: '4 March 1974', before: 'Leader of the Opposition',
    text: 'A carpenter’s son who wanted above all to take Britain into Europe, and did. At home he was worn down by strikes.',
    events: [['1971', 'Decimal money'], ['1972', 'Bloody Sunday in Northern Ireland'], ['1973', 'Britain joins the European Community'], ['1974', 'The three-day week, to save coal. He asks voters “Who governs Britain?” and loses']],
  },
  'wilson-2': {
    from: '4 March 1974', to: '5 April 1976', before: 'Leader of the Opposition',
    text: 'He came back with no majority, then won another election with a majority of three. Few people knew that he had already planned to go.',
    events: [['1974', 'Wins two elections in one year'], ['1975', 'Two thirds of voters choose to stay in the European Community'], ['1976', 'Resigns, a few days after turning 60']],
  },
  'callaghan-1': {
    from: '5 April 1976', to: '4 May 1979', before: 'Foreign Secretary',
    text: '“Sunny Jim” had no majority, and had to ask the International Monetary Fund for a loan. He could have called an election in autumn 1978, but waited.',
    events: [['1976', 'The loan from the IMF'], ['1977', 'Elizabeth II’s Silver Jubilee'], ['1978', 'The Winter of Discontent begins, with strikes by lorry drivers, gravediggers and others'], ['1979', 'Loses a vote of confidence by one vote, then the election']],
  },
  'thatcher-1': {
    from: '4 May 1979', to: '28 November 1990', before: 'Leader of the Opposition',
    text: 'The first woman in the job, and the longest-serving of the 20th century. She sold off state industries and council houses, cut the power of the unions, and divided the country.',
    events: [['1982', 'Wins back the Falkland Islands from Argentina'], ['1984', 'The miners’ strike begins. An IRA bomb nearly kills her in Brighton'], ['1987', 'Wins a third election in a row'], ['1990', 'Riots over the poll tax. Her own MPs push her out']],
  },
  'major-1': {
    from: '28 November 1990', to: '2 May 1997', before: 'Chancellor of the Exchequer',
    text: 'A quiet man after a loud one. He won an election that he was expected to lose, but his party spent years fighting over Europe.',
    events: [['1991', 'The Gulf War'], ['1992', 'Wins the election. The pound crashes on “Black Wednesday”'], ['1994', 'The Channel Tunnel opens, and so does the National Lottery'], ['1997', 'Loses by a landslide']],
  },
  'blair-1': {
    from: '2 May 1997', to: '27 June 2007', before: 'Leader of the Opposition',
    text: 'He called his party New Labour, moved it to the centre and won three elections in a row, more than any other Labour leader. The war in Iraq cost him people’s trust.',
    events: [['1998', 'The Good Friday Agreement brings peace to Northern Ireland'], ['1999', 'Parliaments open in Scotland and Wales'], ['2003', 'Britain joins the invasion of Iraq'], ['2005', 'Bombs on London’s transport kill 52 people, the day after it won the Olympics']],
  },
  'brown-1': {
    from: '27 June 2007', to: '11 May 2010', before: 'Chancellor of the Exchequer',
    text: 'He had waited ten years for the job. A year after he got it, the world’s banks almost collapsed, and he helped to lead the rescue.',
    events: [['2008', 'The government bails out the banks'], ['2009', 'A scandal over MPs’ expenses'], ['2010', 'The election leaves nobody with a majority, and he resigns']],
  },
  'cameron-1': {
    from: '11 May 2010', to: '13 July 2016', before: 'Leader of the Opposition',
    text: 'He led the first coalition since the Second World War, with the Liberal Democrats, and cut public spending hard. He called a vote on Europe, expecting to win it.',
    events: [['2012', 'The London Olympics'], ['2013', 'Same-sex marriage is made law in England and Wales'], ['2014', 'Scotland votes to stay in the United Kingdom'], ['2016', 'Britain votes to leave the European Union, and he resigns']],
  },
  'may-1': {
    from: '13 July 2016', to: '24 July 2019', before: 'Home Secretary',
    text: 'She had to turn the vote to leave Europe into a deal. An early election cost her the majority, and Parliament turned the deal down three times.',
    events: [['2017', 'Tells the EU that Britain is leaving, then loses her majority'], ['2017', 'The Grenfell Tower fire kills 72 people'], ['2019', 'Her deal is rejected three times, and she resigns in tears']],
  },
  'johnson-1': {
    from: '24 July 2019', to: '6 September 2022', before: 'Foreign Secretary, until the year before',
    text: 'He won a big majority by promising to “get Brexit done”, and took Britain out of the EU. Then came Covid, and parties in Downing Street that broke his own rules.',
    events: [['2019', 'Wins an 80-seat majority'], ['2020', 'Britain leaves the EU. The first lockdown begins, and he is in intensive care'], ['2022', 'Is fined for breaking lockdown rules. More than 50 ministers and aides resign, and so does he']],
  },
  'truss-1': {
    from: '6 September 2022', to: '25 October 2022', before: 'Foreign Secretary',
    text: 'Her government announced big tax cuts without saying how to pay for them. The pound fell to its lowest ever against the dollar, and she announced that she was going on her 45th day.',
    events: [['2022', 'Elizabeth II dies'], ['2022', 'The mini-budget, and most of it dropped again'], ['2022', 'Leaves after 49 days, the shortest time ever']],
  },
  'sunak-1': {
    from: '25 October 2022', to: '5 July 2024', before: 'Chancellor of the Exchequer, until that July',
    text: 'He had lost to Liz Truss that summer, then took over without a vote when she fell. He steadied the economy, but his party was far behind.',
    events: [['2023', 'Charles III is crowned'], ['2023', 'Cancels the northern part of the HS2 railway'], ['2024', 'Calls an early election in the rain, and the Conservatives have their worst result ever']],
  },
  'starmer-1': {
    from: '5 July 2024', to: '20 July 2026', before: 'Leader of the Opposition',
    text: 'He won a landslide with only about a third of the votes, and soon became unpopular. Heavy losses in local elections in May 2026 led to his resignation.',
    events: [['2024', 'Wins the election. Riots follow a knife attack in Southport'], ['2025', 'Trade deals with India, the EU and the United States'], ['2025', 'Britain recognises the state of Palestine'], ['2026', 'Announces in June that he is resigning']],
  },
  'burnham-1': {
    from: '20 July 2026', before: 'Mayor of Greater Manchester',
    text: 'He left Parliament in 2017 to be mayor, and was called the “King of the North”. He came back at a by-election in June 2026, and nobody stood against him to be Labour leader.',
    events: [['2026', 'Wins the Makerfield by-election in June'], ['2026', 'Becomes prime minister in July']],
  },
};
