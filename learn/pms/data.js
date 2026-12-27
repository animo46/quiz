// The Prime Ministers learning page: what to say about each prime minister and term of office in the quiz
// (quizzes/pms/data.js).
//
// PEOPLE, by the person's key:
//   born, died   when and where
//   know         a fact or two that the stories leave out (optional)
//
// TERMS, by the term's id:
//   from, to     the first and last day in office (no `to` while they're still in it)
//   before       the job they had just had
//   text         who they were and what this term was, in our own words
//   stories      what happened, each [title, story]
//   fits         what came before and after, and why it mattered
//   events       key dates: [year, what]
//
// Facts are from each person's Wikipedia article, linked at the foot of the page. After a change: npm run check-learn

export const PEOPLE = {
  walpole: {
    born: '26 August 1676, Houghton, Norfolk', died: '18 March 1745, London',
    know: ['George II gave him 10 Downing Street, and he asked that it go to every First Lord of the Treasury after him.', 'He was sent to the Tower of London for corruption in 1712.'],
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
    know: ['George III said he would rather see the devil in his room than Grenville.'],
  },
  rockingham: {
    born: '13 May 1730, Wentworth, Yorkshire', died: '1 July 1782, Wimbledon',
    know: ['He loved racing, and owned the horse Whistlejacket, painted by George Stubbs.', 'The St Leger horse race got its name at a dinner he gave.'],
  },
  chatham: {
    born: '15 November 1708, London', died: '11 May 1778, Hayes, Kent',
    know: ['He had run the Seven Years’ War as a minister, and Britain won Canada and much of India.', 'Pittsburgh is named after him.'],
  },
  grafton: {
    born: '28 September 1735', died: '14 March 1811, Euston, Suffolk',
    know: ['He was descended from Charles II, through one of the king’s mistresses.', 'He shocked people by taking his mistress, Nancy Parsons, to the opera.'],
  },
  north: {
    born: '13 April 1732, London', died: '5 August 1792, London',
    know: ['He looked so like George III that people wondered if they were half-brothers.', 'He was blind in his last years.', 'He was often seen asleep in Parliament.'],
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
    know: ['His father, the elder Pitt, had been prime minister too.'],
  },
  addington: {
    born: '30 May 1757, London', died: '15 February 1844, Richmond Park',
    know: ['His father had been the doctor of the elder Pitt’s family, and he and the younger Pitt were childhood friends.'],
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
  },
  goderich: {
    born: '1 November 1782, Skelton-on-Ure, Yorkshire', died: '28 January 1859, Putney Heath',
    know: ['His nicknames were “Prosperity Robinson” and “Goody Goderich”.', 'His son, born at 10 Downing Street, became Viceroy of India.'],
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
    know: ['The Derby horse race is named after his grandfather.'],
  },
  aberdeen: {
    born: '28 January 1784, Edinburgh', died: '14 December 1860, London',
    know: ['He was an orphan by the age of eleven, and Pitt the Younger became one of his guardians.', 'He wore mourning for his first wife for the rest of his life.'],
  },
  palmerston: {
    born: '20 October 1784, London', died: '18 October 1865, Brocket Hall, Hertfordshire',
    know: ['He sat in Parliament for 58 years, most of them as a minister.', 'He was called “Lord Cupid” for his love affairs.', 'His last words, in a story that’s too good to be true, were: “Die, my dear doctor? That’s the last thing I shall do.”'],
  },
  disraeli: {
    born: '21 December 1804, London', died: '19 April 1881, London',
    know: ['He wrote novels all his life, including Sybil and Coningsby.', 'His last words on hearing that Queen Victoria might visit are said to have been: “She would only ask me to take a message to Albert.”', 'Queen Victoria sent primroses to his funeral.'],
  },
  gladstone: {
    born: '29 December 1809, Liverpool', died: '19 May 1898, Hawarden, Flintshire',
    know: ['He was prime minister four times, more than anyone else.', 'He cut down trees for exercise.', 'Queen Victoria couldn’t stand him. She said he spoke to her as if she were a public meeting.', 'At night he walked the streets of London, trying to persuade prostitutes to change their lives.'],
  },
  salisbury: {
    born: '3 February 1830, Hatfield, Hertfordshire', died: '22 August 1903, Hatfield, Hertfordshire',
    know: ['His house, Hatfield, was one of the first in Britain with electric light.'],
  },
  rosebery: {
    born: '7 May 1847, London', died: '21 May 1929, Epsom, Surrey',
  },
  balfour: {
    born: '25 July 1848, Whittingehame, East Lothian', died: '19 March 1930, Woking, Surrey',
    know: ['Lord Salisbury, prime minister before him, was his uncle.'],
  },
  'campbell-bannerman': {
    born: '7 September 1836, Glasgow', died: '22 April 1908, 10 Downing Street',
  },
  asquith: {
    born: '12 September 1852, Morley, Yorkshire', died: '15 February 1928, Sutton Courtenay, Berkshire',
    know: ['His eldest son, Raymond, was killed on the Somme in 1916.', 'The actress Helena Bonham Carter is his great-granddaughter.'],
  },
  'lloyd-george': {
    born: '17 January 1863, Manchester', died: '26 March 1945, Llanystumdwy, north Wales',
    know: ['He sold peerages for party funds.'],
  },
  law: {
    born: '16 September 1858, Kingston, New Brunswick, now in Canada', died: '30 October 1923, London',
  },
  baldwin: {
    born: '3 August 1867, Bewdley, Worcestershire', died: '14 December 1947, Stourport-on-Severn, Worcestershire',
    know: ['The writer Rudyard Kipling was his cousin.', 'He is the only prime minister to have served under three monarchs.', 'He secretly gave a fifth of his own fortune to help to pay off the war debt.'],
  },
  macdonald: {
    born: '12 October 1866, Lossiemouth, Moray', died: '9 November 1937, On a ship in the Atlantic',
    know: ['In 1929 he appointed the first woman in the Cabinet, Margaret Bondfield.'],
  },
  chamberlain: {
    born: '18 March 1869, Birmingham', died: '9 November 1940, Heckfield, Hampshire',
    know: ['As a young man he spent years on an island in the Bahamas, failing to grow sisal.', 'He died of cancer six months after leaving office.'],
  },
  churchill: {
    born: '30 November 1874, Blenheim Palace, Oxfordshire', died: '24 January 1965, London',
    know: ['His mother, Jennie Jerome, was American.'],
  },
  attlee: {
    born: '3 January 1883, Putney', died: '8 October 1967, London',
    know: ['He was wounded in the First World War, and was among the last men to leave Gallipoli.', 'He had been Churchill’s deputy during the war.'],
  },
  eden: {
    born: '12 June 1897, Rushyford, County Durham', died: '14 January 1977, Alvediston, Wiltshire',
    know: ['He won the Military Cross in the First World War.'],
  },
  macmillan: {
    born: '10 February 1894, London', died: '29 December 1986, Horsted Keynes, West Sussex',
    know: ['He was badly wounded on the Somme, and lay in a shell hole reading Aeschylus in Greek.', 'His family owned the publisher Macmillan.', 'He was nicknamed “Supermac”.'],
  },
  'douglas-home': {
    born: '2 July 1903, London', died: '9 October 1995, Coldstream, Scottish Borders',
    know: ['For twenty days he was prime minister without a seat in either House of Parliament.'],
  },
  wilson: {
    born: '11 March 1916, Huddersfield', died: '23 May 1995, London',
    know: ['He was seldom seen in public without his pipe, but smoked cigars in private.'],
  },
  heath: {
    born: '9 July 1916, Broadstairs, Kent', died: '17 July 2005, Salisbury',
    know: ['He conducted orchestras, and won the Sydney to Hobart yacht race in 1969.', 'He never forgave Margaret Thatcher for taking his place as party leader.'],
  },
  callaghan: {
    born: '27 March 1912, Portsmouth', died: '26 March 2005, Ringmer, East Sussex',
    know: ['He died the day before his 93rd birthday, eleven days after his wife Audrey.'],
  },
  thatcher: {
    born: '13 October 1925, Grantham, Lincolnshire', died: '8 April 2013, London',
    know: ['She was a grocer’s daughter, and worked as a chemist before she became a barrister.'],
  },
  major: {
    born: '29 March 1943, St Helier, Surrey',
    know: ['His father had been a music hall performer, and he left school at 16.', 'He loves cricket. He went to the Oval on the day he left office.'],
  },
  blair: {
    born: '6 May 1953, Edinburgh',
    know: ['At Oxford he sang in a rock band called Ugly Rumours.', 'His son Leo was the first child born to a serving prime minister for over 150 years.'],
  },
  brown: {
    born: '20 February 1951, Giffnock, near Glasgow',
    know: ['He had been Chancellor for ten years, the longest for almost two centuries.'],
  },
  cameron: {
    born: '9 October 1966, London',
    know: ['He is descended from William IV, through one of the king’s mistresses.'],
  },
  may: {
    born: '1 October 1956, Eastbourne, East Sussex',
    know: ['She was the second woman to be prime minister, and had been Home Secretary for six years.', 'Her father was a vicar.', 'She once said the naughtiest thing she had done was run through fields of wheat.'],
  },
  johnson: {
    born: '19 June 1964, New York',
    know: ['His full name is Alexander Boris de Pfeffel Johnson.'],
  },
  truss: {
    born: '26 July 1975, Oxford',
    know: ['She was the last of Elizabeth II’s fifteen prime ministers. The Queen died two days after appointing her.'],
  },
  sunak: {
    born: '12 May 1980, Southampton',
    know: ['He was the first Hindu prime minister, and at 42 the youngest for more than 200 years.', 'His parents, a doctor and a pharmacist, were of Indian descent and born in East Africa.'],
  },
  starmer: {
    born: '2 September 1962, Southwark, London',
    know: ['He had been a human rights lawyer, and ran the Crown Prosecution Service.'],
  },
  burnham: {
    born: '7 January 1970, Aintree, near Liverpool',
    know: ['He is a lifelong Everton supporter.', 'He had stood for the Labour leadership twice before, in 2010 and 2015.', 'As Culture Secretary in 2009 he was heckled by Liverpool fans at a memorial for the Hillsborough disaster, and helped to get a new inquiry into it.'],
  },
};

export const TERMS = {
  'walpole-1': {
    from: '3 April 1721', to: '11 February 1742', before: 'First Lord of the Treasury once before',
    text: 'Robert Walpole was a Norfolk landowner and a Whig, one of the two main groups in Parliament. The Whigs had supported George I when he came from Hanover, in Germany, to be king. He ran the government for over 20 years, longer than anyone since, and is counted as the first prime minister.',
    stories: [
      ['Walpole deals with the South Sea Bubble', 'In 1720 many people lost fortunes in what is called the South Sea Bubble. Shares in the South Sea Company went up nearly ten times and then collapsed. Ministers had taken bribes and the king’s family was involved. Walpole calmed things down, and protected people at court who were guilty. George I, who came from Germany, was glad to leave the work to him.'],
      ['How he kept power', 'Walpole gave jobs, pensions and titles to members of Parliament who voted with him. He got on well with George II’s clever wife, Queen Caroline. He kept taxes low and the country out of wars. In 1735 the king gave him a house, 10 Downing Street, and he took it only as a home for whoever had the job.'],
      ['Why he resigned', 'Merchants wanted to fight Spain over trade in the Caribbean. The war was named after Robert Jenkins, a captain who said that a Spanish coastguard had cut off his ear. Walpole didn’t want it and ran it badly, and he resigned in 1742 when he could no longer win votes.'],
    ],
    fits: '“Prime minister” was an insult then, meaning someone with too much power. But Walpole showed how the job works: you need the monarch’s trust, and a majority in the House of Commons. Everyone after him has needed at least the second.',
    events: [['1721', 'Takes charge after the South Sea Bubble bursts'], ['1733', 'Has to drop a plan to tax wine and tobacco'], ['1739', 'Is pushed into the War of Jenkins’ Ear against Spain'], ['1742', 'Loses control of Parliament and resigns']],
  },
  'wilmington-1': {
    from: '16 February 1742', to: '2 July 1743', before: 'Lord President of the Council',
    text: 'Spencer Compton, Earl of Wilmington, was the second prime minister. He was an old courtier who had been close to George II since before he was king.',
    stories: [
      ['How he missed his chance in 1727', 'When George II came to the throne in 1727 he wanted Compton in charge, not Walpole. He asked him to write his first speech as king. Compton didn’t know how to do it, and asked Walpole for help. Walpole wrote it, promised the royal family more money, and kept his job for another 15 years.'],
      ['Prime minister in name only', 'By 1742 Compton was about 69 and ill. The real leader was Lord Carteret, who spoke German and shared the king’s interest in the war on the Continent. Compton died in office after less than 18 months.'],
    ],
    fits: 'Wilmington only filled the gap between two stronger leaders. Walpole’s pupils, Henry Pelham and his brother the Duke of Newcastle, were waiting, and after his death the king had to let Pelham take over.',
    events: [['1742', 'Takes over after Walpole’s fall'], ['1743', 'George II leads his troops at Dettingen, the last British king to do so'], ['1743', 'Dies in office']],
  },
  'pelham-1': {
    from: '27 August 1743', to: '6 March 1754', before: 'Paymaster of the Forces',
    text: 'Henry Pelham was a Whig who had learned the job as one of Robert Walpole’s ministers. He ran the government for over ten years with the help of his elder brother, the Duke of Newcastle.',
    stories: [
      ['Bonnie Prince Charlie invades', 'In 1745 Charles Edward Stuart, or Bonnie Prince Charlie, landed in Scotland to win the throne for his father. Most of the army was away fighting France. The prince got as far as Derby before he turned back, and was beaten at Culloden the next April.'],
      ['All the ministers resign together', 'In the middle of this, in February 1746, George II tried to bring back his favourite, Lord Carteret. Pelham and all his ministers walked out together. Nobody else could get enough votes in Parliament, and within three days the king had to ask Pelham back.'],
      ['Pelham ends a war and saves money', 'Pelham ended the war in 1748, cut the army and lowered the interest on the national debt. He also changed the calendar in 1752 to match the rest of Europe.'],
    ],
    fits: 'The walkout showed that a king could no longer choose a government that Parliament wouldn’t support. When Pelham died in 1754, George II said: “Now I shall have no more peace.” He was right: his brother took over, and the Seven Years’ War, fought in many parts of the world, began two years later.',
    events: [['1745', 'Bonnie Prince Charlie lands in Scotland'], ['1746', 'The Jacobites are beaten at Culloden'], ['1748', 'Peace with France'], ['1752', 'Britain changes its calendar, and loses eleven days'], ['1754', 'Dies in office']],
  },
  'newcastle-1': {
    from: '16 March 1754', to: '11 November 1756', before: 'Secretary of State',
    text: 'Thomas Pelham-Holles, Duke of Newcastle, was the elder brother of Henry Pelham, and took over when Henry died. He had been a minister for 30 years, and knew what each person wanted in return for a vote.',
    stories: [
      ['How he won votes', 'Newcastle was very rich and spent a fortune getting his friends into Parliament. People laughed at him for fussing, worrying and weeping, and being afraid of damp beds. But nobody else could count votes as he could.'],
      ['A war with France begins badly', 'British and French settlers were fighting over the Ohio valley in North America. General Braddock’s army was destroyed there in 1755, with a young George Washington among the few officers who came through it unhurt. The next year France took Minorca, Britain’s base in the Mediterranean. Admiral Byng was blamed for not saving it.'],
    ],
    fits: 'This was the start of the Seven Years’ War, which was fought from Canada to India. Newcastle couldn’t run a war, and the great speaker in the Commons, William Pitt, refused to serve under him. He resigned, but was back within eight months, this time with Pitt.',
    events: [['1755', 'A British army is destroyed near what is now Pittsburgh'], ['1756', 'The Seven Years’ War begins, and Minorca is lost to France'], ['1756', 'Resigns']],
  },
  'devonshire-1': {
    from: '16 November 1756', to: '29 June 1757', before: 'Lord Lieutenant of Ireland',
    text: 'William Cavendish, Duke of Devonshire, was a rich Whig whom everybody trusted. He was prime minister for seven months because the two most powerful politicians, William Pitt the Elder and the Duke of Newcastle, wouldn’t work together.',
    stories: [
      ['Pitt makes the decisions', 'The country wanted William Pitt to run the war with France. George II couldn’t stand him, because Pitt had said rude things about Hanover, the king’s home in Germany. So Devonshire took the title, and Pitt made the plans.'],
      ['An admiral is shot', 'Admiral John Byng was tried for failing to save Minorca from the French. He was found guilty of not doing his utmost, and shot on the deck of his own ship in March 1757, though many people had asked for mercy. The French writer Voltaire joked that the English liked to kill an admiral now and then “to encourage the others”.'],
    ],
    fits: 'In April the king sacked Pitt, and for weeks there was hardly a government at all, in the middle of a war. In the end he had to accept Pitt and the Duke of Newcastle together, and that team won the war.',
    events: [['1756', 'Takes over from Newcastle'], ['1757', 'Admiral Byng is shot on his own ship for failing to save Minorca'], ['1757', 'Clive wins at Plassey in India']],
  },
  'newcastle-2': {
    from: '29 June 1757', to: '26 May 1762', before: 'Prime minister, until seven months before',
    text: 'The Duke of Newcastle came back for a second time in 1757, with his old enemy William Pitt the Elder. Newcastle looked after votes and money, and Pitt ran the Seven Years’ War against France.',
    stories: [
      ['The victories of 1759', 'In 1759 the British and their allies won at Minden, in Germany, General Wolfe took Quebec, in Canada, and the navy wrecked a French invasion fleet in Quiberon Bay. The writer Horace Walpole, son of the first prime minister, said that the church bells were worn threadbare with ringing.'],
      ['George III becomes king', 'George II died in 1760. His grandson George III was 22, and hated both men. He trusted his old tutor, the Earl of Bute. Pitt resigned in 1761, when the others wouldn’t attack Spain, and Newcastle the next year.'],
    ],
    fits: 'These five years made Britain the strongest power in the world, with most of North America in its reach. They also doubled its debt. Almost everything that went wrong over the next 20 years, including the loss of America, came from trying to pay it off.',
    events: [['1757', 'Forms a government with Pitt'], ['1759', 'The “year of victories”, with Quebec taken and an invasion fleet beaten'], ['1760', 'George III becomes king'], ['1762', 'Is pushed out by the new king’s friends']],
  },
  'bute-1': {
    from: '26 May 1762', to: '8 April 1763', before: 'Secretary of State',
    text: 'John Stuart, Earl of Bute, was a Scottish nobleman and the first Tory to be prime minister. He had been George III’s tutor, and was the young king’s closest friend.',
    stories: [
      ['Why people hated him', 'Bute had hardly any experience and owed everything to the king. People believed, wrongly, that he was the lover of the king’s mother. He was a Scot, only 16 years after Bonnie Prince Charlie’s rising. Crowds threw mud at his coach and burned boots, a pun on his name, and petticoats, for the princess.'],
      ['He makes peace with France', 'Bute ended the Seven Years’ War in 1763. Britain kept Canada and gained Florida, but gave some sugar islands back to France, and William Pitt called it a betrayal. Then he put a tax on cider, which started riots in the West Country.'],
    ],
    fits: 'Bute gave up after less than a year, worn out. For years afterwards people suspected him of whispering in the king’s ear. He was the first of six prime ministers in the ten years it took George III to find one he liked.',
    events: [['1763', 'The Treaty of Paris gives Britain Canada and Florida'], ['1763', 'A tax on cider causes riots, and he resigns']],
  },
  'g-grenville-1': {
    from: '16 April 1763', to: '10 July 1765', before: 'First Lord of the Admiralty',
    text: 'George Grenville was a lawyer who was good with figures, and a brother-in-law of William Pitt the Elder. He is remembered for the tax that began the quarrel with America.',
    stories: [
      ['The Stamp Act makes the Americans angry', 'The Seven Years’ War had left huge debts, and Britain was keeping 10,000 soldiers in North America. Grenville thought it fair that the colonists should pay towards them. In 1765 he put a tax on every newspaper, legal paper and pack of cards there. The colonists had no members in the British Parliament, and answered with riots, and the slogan “no taxation without representation”.'],
      ['The arrest of John Wilkes', 'Wilkes, a member of Parliament, attacked the king’s speech in issue 45 of his newspaper, The North Briton. Grenville had him arrested. The courts let him go, and “45” was chalked on doors all over London.'],
    ],
    fits: 'Grenville lost his job because he bored the king. “When he has wearied me for two hours, he looks at his watch to see if he may not tire me for one hour more,” said George III. The next prime minister dropped the tax, but the question of who could tax America led to war ten years later.',
    events: [['1763', 'Has the journalist John Wilkes arrested for attacking the king’s speech'], ['1765', 'The Stamp Act taxes paper in America, and starts riots'], ['1765', 'The king, tired of his lectures, dismisses him']],
  },
  'rockingham-1': {
    from: '13 July 1765', to: '30 July 1766', before: 'Never been a minister',
    text: 'Charles Watson-Wentworth, Marquess of Rockingham, was a rich Yorkshire landowner who loved racehorses. He led a group of Whigs, and was 35 and had never held a government job.',
    stories: [
      ['He drops the Stamp Act', 'American colonists were refusing to buy British goods until Britain dropped the Stamp Act, a tax on paper that Parliament had brought in the year before, and merchants at home were losing money. Benjamin Franklin came to the House of Commons to answer questions. In March 1766 the tax was repealed, and bells were rung on both sides of the Atlantic.'],
      ['A second law that few people noticed', 'To keep Parliament happy, he passed another law at the same time. It said that Britain had the right to make laws for America “in all cases whatsoever”. In the joy hardly anybody noticed.'],
    ],
    fits: 'George III thought him weak, and replaced him after a year with William Pitt. Rockingham spent the next 16 years in opposition, arguing for America, and with the writer Edmund Burke he made his group into something like a modern party. He got one more chance, in 1782.',
    events: [['1766', 'Repeals the Stamp Act, to cheers in America'], ['1766', 'Passes another act saying Parliament still has the right to tax America'], ['1766', 'The king replaces him']],
  },
  'chatham-1': {
    from: '30 July 1766', to: '14 October 1768', before: 'Leader of the war effort, as Secretary of State',
    text: 'William Pitt the Elder, now Earl of Chatham, was the hero of the Seven Years’ War. He became prime minister in 1766, when he was already a sick man.',
    stories: [
      ['He loses his popularity', 'Pitt had made his name in the House of Commons, and people loved him because he didn’t seem to want money or a title. Then he took an earldom. The City of London cancelled a party in his honour, and he had lost his place in the Commons, where he was at his best.'],
      ['He is too ill to govern', 'Within months he broke down. He sat in a small room with the shutters closed, had his meals passed to him through a hatch, and wouldn’t see his ministers. Meanwhile Charles Townshend, his Chancellor, put taxes on tea, glass and paper going to America, which Pitt himself would have opposed.'],
    ],
    fits: 'Pitt resigned in 1768 and got better, and spent his last years pleading with the government to make peace with the Americans. In 1778 he collapsed while speaking in the House of Lords, and died weeks later. His son, also William Pitt, became prime minister at 24.',
    events: [['1766', 'Forms a government and becomes an earl'], ['1767', 'While he is ill, his Chancellor taxes the tea going to America'], ['1768', 'Captain Cook sails for the Pacific'], ['1768', 'Resigns']],
  },
  'grafton-1': {
    from: '14 October 1768', to: '28 January 1770', before: 'First Lord of the Treasury under Pitt',
    text: 'Augustus FitzRoy, Duke of Grafton, was a great-grandson of Charles II. He took over because William Pitt the Elder was too ill to do the job, and was 33 when it became his officially.',
    stories: [
      ['Voters choose John Wilkes three times', 'John Wilkes, the journalist who had attacked the king, came home from exile and was elected for Middlesex while he was on his way to prison. The Commons threw him out, and the voters chose him again, three times. Finally Parliament gave the seat to the man who had lost. Crowds shouted “Wilkes and Liberty!”'],
      ['A secret writer attacks Grafton', 'A writer who signed himself Junius attacked Grafton in the newspapers, week after week, with inside knowledge and real cruelty. Grafton had left his wife and taken his mistress to the opera, and Junius made the most of it. Nobody has ever been sure who he was.'],
    ],
    fits: 'Grafton wanted to drop all the American taxes, but was outvoted in his own Cabinet by one vote. The one on tea was kept, and three years later it led to the Boston Tea Party, when Americans threw a cargo of tea into the harbour in protest. He resigned in 1770, and George III finally found a man who suited him, Lord North.',
    events: [['1768', 'Troops are sent to Boston'], ['1769', 'John Wilkes is elected again and again, and thrown out of Parliament each time'], ['1770', 'Resigns']],
  },
  'north-1': {
    from: '28 January 1770', to: '27 March 1782', before: 'Chancellor of the Exchequer',
    text: 'Frederick North, or Lord North, was prime minister for 12 years. He was funny, kind and good with money, and is remembered as the man who lost America.',
    stories: [
      ['The Boston Tea Party', 'In 1773 North let the East India Company sell its tea cheaply in America, but kept a small tax on it. In Boston, men dressed as Mohawks tipped 342 chests of it into the harbour. North closed the port and sent soldiers. In April 1775 the shooting started.'],
      ['Britain loses the American war', 'North knew that he was no war leader, and begged George III to let him go. The king had paid his debts, and wouldn’t. France joined the Americans in 1778. In 1781 a British army was trapped at Yorktown, in Virginia. When North heard the news, he walked up and down and said: “Oh God! It is all over!”'],
      ['The Gordon Riots', 'In 1780 a march against more rights for Catholics turned into a week of burning in London. Soldiers shot nearly 300 people.'],
    ],
    fits: 'In March 1782 North became the first prime minister to be brought down by losing the confidence of the House of Commons, and the king thought of giving up the throne. He joined his old enemy Charles James Fox the next year, and shared power for a few months.',
    events: [['1773', 'The Boston Tea Party'], ['1775', 'War begins in America'], ['1776', 'The Declaration of Independence'], ['1780', 'The Gordon Riots, against rights for Catholics, wreck parts of London'], ['1781', 'The British surrender at Yorktown. He is said to have cried: “Oh God! It is all over!”']],
  },
  'rockingham-2': {
    from: '27 March 1782', to: '1 July 1782', before: 'Prime minister, sixteen years before',
    text: 'The Marquess of Rockingham came back in 1782, 16 years after his first time. He had opposed the war in America all along, and George III, who disliked him, had nobody else to turn to.',
    stories: [
      ['Peace talks with the Americans', 'Rockingham would only take the job if the king agreed to accept American independence. Peace talks began in Paris. But his two chief ministers, Charles James Fox and the Earl of Shelburne, hated each other, and each sent his own man to talk to the Americans.'],
      ['He cuts the king’s power', 'Rockingham’s government also cut down the jobs and pensions that kings had used to buy votes, and gave the Irish parliament in Dublin more freedom. On 1 July he died of flu.'],
    ],
    fits: 'Rockingham’s short second term marks the end of the war that his first, in 1766, might have prevented. The king chose Shelburne to follow him, Fox resigned at once, and the Whigs split.',
    events: [['1782', 'Peace talks with the Americans begin in Paris'], ['1782', 'Ireland’s parliament is given more power'], ['1782', 'Dies in office']],
  },
  'shelburne-1': {
    from: '4 July 1782', to: '26 March 1783', before: 'Home Secretary',
    text: 'William Petty, Earl of Shelburne, was born in Dublin. He made the peace that gave the United States its independence.',
    stories: [
      ['A generous peace with America', 'Shelburne believed in free trade, and thought that a friendly America would be a better customer than a beaten one. So he gave the new country all the land as far west as the Mississippi, much more than its own side of the mountains. Benjamin Franklin and John Adams were among those who made the deal.'],
      ['Why nobody trusted him', 'Shelburne was clever, but people found him slippery, and called him the Jesuit of Berkeley Square, where he lived. Charles James Fox had attacked Lord North for years over the war. Now the two joined together to vote Shelburne out, after only eight months.'],
    ],
    fits: 'The final treaty was signed in 1783, after he had gone, and he got little thanks. He never held office again. The deal between Fox and North shocked people, and made George III look for someone completely new.',
    events: [['1782', 'Peace is agreed with the United States'], ['1783', 'The old rivals Fox and North join up and defeat him']],
  },
  'portland-1': {
    from: '2 April 1783', to: '18 December 1783', before: 'Lord Lieutenant of Ireland',
    text: 'William Cavendish-Bentinck, Duke of Portland, was the head in name of a government really run by Charles James Fox and Lord North. He hardly ever spoke in Parliament.',
    stories: [
      ['Two old enemies share power', 'Fox was a gambler, a brilliant speaker and a friend of the king’s wild eldest son. North had been the king’s favourite, and Fox had said that he should be put on trial for losing America. George III was so angry at having them that he refused to give out any honours that they asked for.'],
      ['The king gets rid of them', 'Fox brought in a bill to put the East India Company, which ruled much of India, under a board of his friends. The king let it be known that any lord who voted for it was his enemy. The Lords threw it out, and at midnight he sent for the ministers’ seals of office.'],
    ],
    fits: 'Nobody could sack a government like that today, but George III got away with it. He put the 24-year-old William Pitt in charge, and it was thought that he’d last until Christmas. Portland was prime minister again 24 years later.',
    events: [['1783', 'The peace treaty with the United States is signed'], ['1783', 'The king tells the Lords to throw out a bill on India, and dismisses him']],
  },
  'pitt-1': {
    from: '19 December 1783', to: '14 March 1801', before: 'Chancellor of the Exchequer',
    text: 'William Pitt the Younger was the son of William Pitt, Earl of Chatham. He became prime minister in December 1783, at 24, and is still the youngest there has been. He stayed for 17 years.',
    stories: [
      ['He becomes prime minister at 24', 'The opposition laughed, and said that his government would last only as long as the Christmas mince pies. He lost vote after vote in the Commons but refused to resign, and the public came round to him. In 1784 he won an election with a huge majority.'],
      ['He cuts the debt and sends convicts to Australia', 'Pitt cut the national debt, and made smuggling pointless by slashing the tax on tea. With America gone, Britain began to send its convicts to Australia, in 1788. That year George III lost his mind for some months, and Pitt nearly lost his job.'],
      ['War with France', 'After the French king was beheaded, France declared war in 1793. Pitt was afraid of revolution at home, and locked people up without trial. To pay for the war he brought in the first income tax, in 1799.'],
      ['Ireland is joined to Great Britain', 'After a rising there in 1798, he joined Ireland to Great Britain, and promised that Catholics would be allowed in Parliament. The king refused, and he resigned in 1801.'],
    ],
    fits: 'Pitt made the prime minister the real head of the government, in charge of the other ministers. The war that he began went on, with one short break, until Waterloo in 1815. He was called back to run it in 1804.',
    events: [['1788', 'The first convicts reach Australia, and George III’s illness begins'], ['1793', 'War with France'], ['1799', 'Brings in the first income tax'], ['1801', 'Joins Ireland to Great Britain, then resigns when the king won’t give Catholics more rights']],
  },
  'addington-1': {
    from: '17 March 1801', to: '10 May 1804', before: 'Speaker of the House of Commons',
    text: 'Henry Addington was the son of a doctor, and had been the Speaker of the House of Commons. George III chose him when William Pitt the Younger resigned.',
    stories: [
      ['A short peace with Napoleon', 'After nine years of war, everyone was tired. In March 1802 Addington signed the Peace of Amiens with France. Thousands of British people rushed over to see Paris. But Napoleon Bonaparte went on taking land, and Britain wouldn’t give up Malta. War began again after 14 months.'],
      ['Why people laughed at him', 'Addington did useful things, such as making income tax work better by taking it before people were paid. But he was a dull speaker. George Canning, a friend of Pitt’s, made up a rhyme: “Pitt is to Addington as London is to Paddington.” It was a village then.'],
    ],
    fits: 'With an invasion camp across the Channel at Boulogne, people wanted Pitt back, and Addington went in 1804. As Viscount Sidmouth he was Home Secretary for ten years later on, and was hated for his hard line on protest in 1819, when soldiers killed 18 people at a meeting in Manchester, which is known as Peterloo.',
    events: [['1801', 'Nelson wins at Copenhagen'], ['1802', 'The Peace of Amiens'], ['1803', 'War with France again'], ['1804', 'Resigns']],
  },
  'pitt-2': {
    from: '10 May 1804', to: '23 January 1806', before: 'Prime minister, three years before',
    text: 'William Pitt the Younger came back in 1804, aged 44, to lead Britain against Napoleon, who was getting ready to invade. He was already ill, and drank several bottles of port a day.',
    stories: [
      ['Nelson’s victory at Trafalgar', 'In October 1805 Admiral Nelson destroyed the French and Spanish fleets off the coast of Spain, and there was no more danger of invasion. At a dinner in London Pitt was called the saviour of Europe. He answered in two sentences: “Europe is not to be saved by any single man. England has saved herself by her exertions, and will, as I trust, save Europe by her example.”'],
      ['Napoleon’s victory at Austerlitz', 'Pitt had paid Russia and Austria to join the war. Six weeks after Trafalgar, Napoleon beat them both at Austerlitz. Pitt is said to have looked at a map of Europe and said: “Roll up that map. It will not be wanted these ten years.” He died in January 1806.'],
    ],
    fits: 'Pitt had been prime minister for almost 19 of his 46 years, and left big debts, which Parliament paid. His guess about the map was close: it took until 1815 to beat Napoleon. The ministers who led Britain by then, Liverpool, Castlereagh and Canning, had all begun as his followers.',
    events: [['1805', 'Nelson wins at Trafalgar'], ['1805', 'Napoleon beats Austria and Russia at Austerlitz'], ['1806', 'Dies in office, aged 46']],
  },
  'w-grenville-1': {
    from: '11 February 1806', to: '25 March 1807', before: 'Foreign Secretary, under Pitt',
    text: 'William Grenville, or Lord Grenville, was a cousin of William Pitt the Younger, and the son of George Grenville, who had taxed America. His government is remembered for ending the British slave trade.',
    stories: [
      ['A government of all the talents', 'When Pitt died in 1806, Grenville brought together the cleverest people from different sides. It was called the Ministry of All the Talents and included Pitt’s great rival, Charles James Fox, whom George III had kept out for 20 years. Fox tried to make peace with Napoleon and couldn’t. He died that September.'],
      ['Parliament ends the slave trade', 'British ships had carried over three million Africans across the Atlantic to be sold. William Wilberforce, a member of Parliament, had been trying to stop it since 1789, along with Thomas Clarkson and former slaves such as Olaudah Equiano. Grenville brought the bill in through the House of Lords, where it had always failed. It became law in March 1807.'],
    ],
    fits: 'That month he fell out with the king over letting Catholics be officers in the army, and lost his job. The law stopped the trade, not slavery itself. That went on in the British colonies until the 1830s, under Earl Grey, who had been one of Grenville’s ministers.',
    events: [['1806', 'Fox, the Foreign Secretary, dies'], ['1807', 'The slave trade is abolished across the empire'], ['1807', 'Falls out with the king over rights for Catholics']],
  },
  'portland-2': {
    from: '31 March 1807', to: '4 October 1809', before: 'Home Secretary, some years before',
    text: 'The Duke of Portland was prime minister for a second time in 1807, 24 years after his first. He was nearly 69 and in pain, and his ministers did as they liked.',
    stories: [
      ['War with Napoleon in Spain and Portugal', 'Napoleon had taken over Spain and Portugal. In 1808 Britain sent an army to help the people there to throw him out. Its best general was Arthur Wellesley, who later became the Duke of Wellington. The Peninsular War lasted six years.'],
      ['Two ministers fight a duel', 'The Foreign Secretary, George Canning, thought that the War Secretary, Lord Castlereagh, was useless, and got a secret promise from Portland that he’d be moved. When Castlereagh found out, he challenged him. They met on Putney Heath at dawn in September 1809. Canning, who had never fired a pistol, missed twice, and was shot in the leg.'],
    ],
    fits: 'Portland had a stroke that summer, resigned and died within weeks. The two men who had fought the duel, Canning and Castlereagh, were the most gifted ministers of their time, and the quarrel kept both out of the top job. It went to Spencer Perceval.',
    events: [['1808', 'The Peninsular War against France begins, in Portugal and Spain'], ['1809', 'Canning and Castlereagh fight a duel'], ['1809', 'Resigns, and dies the same month']],
  },
  'perceval-1': {
    from: '4 October 1809', to: '11 May 1812', before: 'Chancellor of the Exchequer',
    text: 'Spencer Perceval was a lawyer, a deeply religious man with 12 children. He is the only British prime minister to have been murdered.',
    stories: [
      ['War abroad and machine-breaking at home', 'Perceval kept up the war against Napoleon when many wanted to give in, and found the money for Wellington’s army in Spain. George III lost his mind for good, and his son became Prince Regent in 1811. In Nottinghamshire and Yorkshire weavers called Luddites smashed the new machines that were taking their work. Breaking one was made punishable by death.'],
      ['The murder of the prime minister', 'On 11 May 1812 he was walking into the House of Commons when a man stepped up and shot him in the chest. John Bellingham was a merchant who had been locked up in Russia over a debt, and blamed the government for not helping him. He sat down on a bench and waited to be arrested. He was hanged a week later.'],
    ],
    fits: 'Some people cheered in the streets, which frightened the ministers. A month later the United States declared war on Britain, over rules on trade that Perceval had backed. Lord Liverpool took over, and stayed for nearly 15 years.',
    events: [['1811', 'George III’s son becomes Prince Regent'], ['1811', 'The Luddites begin smashing machines'], ['1812', 'Murdered by John Bellingham']],
  },
  'liverpool-1': {
    from: '8 June 1812', to: '9 April 1827', before: 'Secretary of State for War',
    text: 'Robert Jenkinson, Earl of Liverpool, was a Tory who was prime minister for nearly 15 years, longer than anyone since. He had seen the Bastille stormed in Paris when he was 19, and was afraid of revolution all his life.',
    stories: [
      ['Napoleon is beaten at Waterloo', 'Two wars were going on when he began, with France and the United States. The Duke of Wellington, helped by the Prussians, finally beat Napoleon at Waterloo in June 1815. Liverpool sent the fallen emperor to St Helena, in the middle of the Atlantic.'],
      ['The Peterloo massacre', 'Peace brought no work and dear bread, because the Corn Laws kept foreign grain out. In August 1819 about 60,000 people came to St Peter’s Field in Manchester to ask for the vote. Soldiers on horses rode into them with swords, and killed 18 people. Liverpool made meetings like it illegal.'],
      ['A plot to murder the Cabinet', 'In 1820 a group planned to kill the whole Cabinet at dinner. But one of them was a police spy, and there was no dinner. They were arrested in Cato Street, in London, and five were hanged.'],
    ],
    fits: 'In his last years things got better, and younger ministers cut the number of crimes punished by death and made trade freer. He was the only one who could hold together Tories who disagreed about rights for Catholics. When he had a stroke in 1827, they split.',
    events: [['1815', 'Waterloo'], ['1819', 'Peterloo: cavalry charge a crowd asking for the vote in Manchester'], ['1820', 'A plot to murder the whole Cabinet is caught in Cato Street'], ['1827', 'Has a stroke and resigns']],
  },
  'canning-1': {
    from: '12 April 1827', to: '8 August 1827', before: 'Foreign Secretary',
    text: 'George Canning was a brilliant Tory speaker whose mother had been an actress, which many people held against him. He was prime minister for 119 days, and died in office.',
    stories: [
      ['His career before he was prime minister', 'Canning had been Foreign Secretary twice. In 1809 he fought a duel with another minister, Lord Castlereagh, and it set him back for years. When Castlereagh killed himself in 1822, he got his old job back. He supported the new countries of South America against Spain, and said: “I called the New World into existence, to redress the balance of the Old.”'],
      ['Many ministers refuse to work with him', 'In April 1827 George IV chose him to follow Lord Liverpool. He wanted to let Catholics into Parliament. The Duke of Wellington, Robert Peel and about 40 others resigned, so he brought in Whigs instead. He had caught a chill at a royal funeral that winter and never got over it.'],
    ],
    fits: 'Canning’s term was the shortest of any prime minister until Liz Truss’s in 2022. The Tory party that had ruled for most of 40 years was falling to pieces. The question that broke it, rights for Catholics, was settled two years later by Wellington, who had refused to serve under him because of it.',
    events: [['1827', 'Takes over from Liverpool'], ['1827', 'Agrees with France and Russia to help Greece win its freedom'], ['1827', 'Dies in office, after 119 days']],
  },
  'goderich-1': {
    from: '31 August 1827', to: '21 January 1828', before: 'Secretary of State for War',
    text: 'Frederick Robinson, Viscount Goderich, took over when George Canning died. He is the only prime minister who never faced Parliament in the job.',
    stories: [
      ['He was once a popular Chancellor', 'Goderich had been Chancellor in the good years of the early 1820s, and was called “Prosperity Robinson” for his cheerful speeches. Then the banks crashed.'],
      ['He cries in front of the king', 'Goderich had to run a government of Tories and Whigs who couldn’t agree on who should have which job, and George IV kept interfering. His wife was ill and very demanding. He wrote that he wasn’t up to it, changed his mind, and burst into tears in front of the king, who lent him a handkerchief. In January 1828 he resigned, before Parliament had even met.'],
    ],
    fits: 'Meanwhile the navy had destroyed the Turkish and Egyptian fleet at Navarino, which led to the independence of Greece. The king gave up on mixed governments, and sent for the most famous man in the country, the Duke of Wellington. Goderich did better as a minister later, under Grey and Peel.',
    events: [['1827', 'A British, French and Russian fleet wins at Navarino, for Greece'], ['1828', 'Resigns after 144 days']],
  },
  'wellington-1': {
    from: '22 January 1828', to: '16 November 1830', before: 'Commander-in-Chief of the army',
    text: 'Arthur Wellesley, Duke of Wellington, was the general who had beaten Napoleon at Waterloo. He was a Tory, and became prime minister in 1828.',
    stories: [
      ['Catholics are allowed in Parliament', 'Daniel O’Connell, an Irish lawyer, won a seat in Parliament in 1828, but couldn’t take it because he was a Catholic. Wellington had always been against changing the law. Now he was afraid of civil war in Ireland, and pushed it through in 1829. The Earl of Winchilsea accused him of dishonesty. Wellington challenged him to a duel in Battersea, and both missed, on purpose.'],
      ['A minister is killed by a train', 'In September 1830 he opened the Liverpool and Manchester Railway. A former minister, William Huskisson, got down on to the track to speak to him and was run over by the Rocket.'],
      ['He refuses to change how people vote', 'Huge towns such as Manchester had no member of Parliament. That November Wellington said that the system couldn’t be improved. Mobs broke his windows, and he lost a vote two weeks later.'],
    ],
    fits: 'Wellington let Catholics into Parliament, but refused to give more people the vote. Both decisions divided his party. That let in the Whigs under Earl Grey after nearly 50 years mostly out of power. He put iron shutters on his house, one of the reasons given for his nickname, the Iron Duke.',
    events: [['1829', 'Catholics are allowed to sit in Parliament, and he fights a duel over it'], ['1830', 'The Liverpool and Manchester Railway opens'], ['1830', 'Says Parliament needs no reform, and is voted out']],
  },
  'grey-1': {
    from: '22 November 1830', to: '9 July 1834', before: 'Foreign Secretary, over twenty years before',
    text: 'Charles Grey, or Earl Grey, was a Whig who had wanted to reform Parliament since the 1790s. He was 66 when he finally got the chance.',
    stories: [
      ['The Great Reform Act', 'Old Sarum, a hill with hardly a house on it, sent two members to Parliament. Leeds and Birmingham sent none. Grey’s bill was thrown out by the House of Lords in 1831, and rioters burned much of the middle of Bristol. In May 1832 he resigned, and nobody else could form a government. William IV promised to make enough new lords to win the vote, and the Lords gave in.'],
      ['Slavery is ended in the empire', 'In 1833 slavery was abolished in most of the empire. The government paid £20 million in compensation, but to the slave owners, not the slaves. Another law stopped children under nine from working in cotton mills.'],
    ],
    fits: 'Only about one man in five could vote in England afterwards, and no women. But it was the first step, and later Acts in 1867, 1884, 1918 and 1928 took it to everyone. Grey resigned in 1834 over Ireland, and handed over to Lord Melbourne.',
    events: [['1832', 'The Great Reform Act gives more men the vote, and ends the “rotten boroughs”'], ['1833', 'Slavery is abolished in most of the empire'], ['1834', 'Resigns over Ireland']],
  },
  'melbourne-1': {
    from: '16 July 1834', to: '14 November 1834', before: 'Home Secretary',
    text: 'William Lamb, Viscount Melbourne, was a charming, lazy Whig nobleman. When he was offered the job in 1834 he thought it “a damned bore”. His secretary told him that no Greek or Roman had ever held it, and he took it.',
    stories: [
      ['The workhouses', 'A month after he started, a new Poor Law became law. Poor people who needed help now had to go into a workhouse, where families were split up and the food was kept bad on purpose. Charles Dickens attacked it in Oliver Twist.'],
      ['Parliament burns down, and the king dismisses him', 'In October the Houses of Parliament burned down, when old wooden tally sticks were put in the furnaces. In November William IV, who didn’t trust the Whigs, dismissed Melbourne, though he still had a majority.'],
    ],
    fits: 'No king or queen has dismissed a prime minister since. The voters didn’t give the king’s choice, Robert Peel, enough seats, and in five months Melbourne was back. It showed that elections, not the monarch, now decided who governed.',
    events: [['1834', 'The new Poor Law sends people without money to workhouses, a month after he starts'], ['1834', 'The Houses of Parliament burn down'], ['1834', 'Dismissed by William IV']],
  },
  'wellington-2': {
    from: '17 November 1834', to: '9 December 1834', before: 'Prime minister, four years before',
    text: 'The Duke of Wellington ran the country for three weeks in November and December 1834, while a messenger went to find Robert Peel.',
    stories: [
      ['One man does all the jobs', 'William IV had dismissed Lord Melbourne and wanted Peel, who was on holiday in Italy. It took nine days for the message to get to Rome, and longer for Peel to get back. Wellington didn’t want to choose ministers for him. So he was prime minister, Home Secretary, Foreign Secretary and War Secretary at once, and rode from office to office. A joke said that at last the Cabinet was united.'],
    ],
    fits: 'Wellington never wanted to be prime minister again, and told the king that it should be someone in the House of Commons. He served under Peel, and helped him to get the end of the Corn Laws through the Lords in 1846. When he died in 1852 over a million people came out to see his funeral.',
    events: [['1834', 'Holds the fort until Peel gets home']],
  },
  'peel-1': {
    from: '10 December 1834', to: '8 April 1835', before: 'Home Secretary',
    text: 'Robert Peel was the son of a cotton millionaire from Lancashire. As Home Secretary he had set up London’s police in 1829, who are called bobbies after him. He became prime minister in December 1834 because the king wanted him, not because he had the votes.',
    stories: [
      ['Peel tells the country his plans', 'Peel called an election straight away. In a letter to the voters of Tamworth, his own seat, he said that he accepted the Great Reform Act, and would put right real wrongs while protecting what was good in the old order. It was printed in the newspapers. No party leader had told the whole country his plans like that before.'],
      ['He does not have enough votes', 'The Tories gained about 100 seats, but the Whigs, radicals and Irish members together had more. They beat him again and again, and in April 1835 he resigned.'],
    ],
    fits: 'The letter is often seen as the birth of the Conservative Party, the new name for the Tories. Peel spent six years building it up, and won a real majority in 1841.',
    events: [['1834', 'The Tamworth Manifesto'], ['1835', 'Beaten in Parliament six times, he resigns']],
  },
  'melbourne-2': {
    from: '18 April 1835', to: '30 August 1841', before: 'Prime minister, five months before',
    text: 'Viscount Melbourne came back in 1835. He is best known as the man who taught Queen Victoria her job.',
    stories: [
      ['He teaches the young Queen Victoria', 'William IV died in June 1837, and his niece was queen at 18. Melbourne was 58 and had lost his wife and his only child. They spent up to six hours a day together, talking, riding and playing cards. People called her “Mrs Melbourne”.'],
      ['Victoria refuses to change her ladies', 'In 1839 he resigned. Robert Peel asked the queen to change some of her ladies, who were all married to Whigs. She refused, so he wouldn’t take the job, and Melbourne stayed for two more years. After she married Albert in 1840 she needed him less.'],
      ['The Chartists ask for the vote', 'Millions signed the People’s Charter, which asked for the vote for all men, secret voting and pay for members of Parliament. Parliament turned it down, and there was a deadly riot in Newport.'],
    ],
    fits: 'Melbourne’s government began the penny post, and lost control of the budget. It lost the election of 1841 to Peel. He missed Victoria badly. She later saw that he had made her take sides, and with Albert’s help she learned to stand above parties, or to look as if she did.',
    events: [['1837', 'Victoria becomes queen'], ['1838', 'The Chartists call for votes for all men'], ['1840', 'The penny post begins, and Victoria marries Albert'], ['1841', 'Loses an election']],
  },
  'peel-2': {
    from: '30 August 1841', to: '29 June 1846', before: 'Prime minister, six years before',
    text: 'Robert Peel won the election of 1841 with the Conservatives. In five years he remade the country’s finances, and then broke his own party in two over the price of bread.',
    stories: [
      ['Income tax and free trade', 'The country was in debt. Peel brought back income tax, the first in peacetime, and used it to cut or drop taxes on hundreds of goods. Trade boomed.'],
      ['The potato famine and the price of bread', 'In 1845 a disease destroyed Ireland’s potatoes, which about a third of the people lived on. The Corn Laws taxed foreign grain and kept bread dear, which suited the landowners who filled Peel’s party. He decided that they had to go. Benjamin Disraeli, a young Conservative, attacked him night after night for betraying his own party.'],
      ['His own party votes him out', 'In June 1846 the law was repealed with Whig votes. On the same night, his own party’s rebels helped to vote him out. He said that he hoped to be remembered by people who ate cheap bread.'],
    ],
    fits: 'The party split. Peel’s followers, among them William Gladstone, later joined the Whigs to make the Liberal Party. The rest, under Derby and Disraeli, didn’t win a majority for 28 years. Peel died in 1850 after falling from his horse, and working people gave pennies for his statues.',
    events: [['1842', 'Income tax returns'], ['1845', 'The Irish potato famine begins'], ['1846', 'Repeals the Corn Laws, and is voted out the same day']],
  },
  'russell-1': {
    from: '30 June 1846', to: '21 February 1852', before: 'Home Secretary, some years before',
    text: 'Lord John Russell, a son of the Duke of Bedford, was a Whig who had helped to write the Great Reform Act of 1832. He was tiny, about 5 feet 4 inches, and very brave in an argument.',
    stories: [
      ['The Irish famine', 'When Russell took over in 1846, Ireland’s potatoes had failed for a second time. His government believed that food shouldn’t be given away, and that Irish landlords should pay. It set hungry people to breaking stones on roads that went nowhere, and closed its soup kitchens too early. Food was still being sent out of Ireland. About a million people died, and another million left.'],
      ['The Chartists hold a huge meeting', 'In 1848 kings were overthrown all over Europe. The Chartists, who wanted votes for all men, called a huge meeting on Kennington Common in London. Russell brought in troops, and 85,000 men were sworn in as special police. It passed off quietly in the rain.'],
    ],
    fits: 'The Great Exhibition in 1851 showed Britain as the workshop of the world. In Ireland the famine left a hatred of British rule that lasted for generations. Russell sacked his Foreign Secretary, Lord Palmerston, for acting without asking, and Palmerston got him voted out two months later.',
    events: [['1847', 'The worst year of the Irish famine'], ['1848', 'Revolutions across Europe, and a huge Chartist meeting in London'], ['1851', 'The Great Exhibition in the Crystal Palace'], ['1852', 'Voted out, with help from Palmerston']],
  },
  'derby-1': {
    from: '23 February 1852', to: '17 December 1852', before: 'Secretary of State for War',
    text: 'Edward Smith-Stanley, Earl of Derby, led the Conservatives for 22 years, longer than anyone has led a British party. He was prime minister three times, never with a majority.',
    stories: [
      ['A government of unknown men', 'Most Conservatives with experience had left the party with Robert Peel. So Derby had to use new men, and Benjamin Disraeli became Chancellor though he said that he knew nothing about it. As the list of names was read out in the House of Lords, the old Duke of Wellington, who was deaf, kept asking loudly: “Who? Who?” It was called the Who? Who? Ministry.'],
      ['Gladstone attacks Disraeli’s budget', 'In December 1852 Disraeli gave his first budget. William Gladstone, one of Peel’s followers, got up after midnight, in a thunderstorm, and tore it to pieces. The government lost the vote.'],
    ],
    fits: 'That night began the great duel between Disraeli and Gladstone, which lasted for nearly 30 years. Derby was out after ten months. He’d be back in 1858 and in 1866. He was a fine scholar, and translated Homer’s Iliad.',
    events: [['1852', 'Wellington dies, and is given a huge state funeral'], ['1852', 'Disraeli’s budget is defeated, and the government falls']],
  },
  'aberdeen-1': {
    from: '19 December 1852', to: '30 January 1855', before: 'Foreign Secretary, under Peel',
    text: 'George Hamilton-Gordon, Earl of Aberdeen, was a Scottish follower of Robert Peel. He led a coalition with the Whigs, and is remembered for a war he hated.',
    stories: [
      ['How Britain went to war with Russia', 'Russia was trying to take land from the Ottoman Empire. Aberdeen had seen the battlefield of Leipzig as a young man, covered in the dead and dying, and never forgot it. But half his Cabinet, led by Lord Palmerston, wanted to stand up to Russia, and so did the newspapers. In March 1854 Britain and France joined in.'],
      ['The soldiers suffer in the Crimea', 'The army landed in the Crimea without proper tents, clothes or medicine. Far more men died of cholera and cold than in battle. The Charge of the Light Brigade, in October, was a mistake that killed over 100 men. For the first time a newspaper reporter, William Howard Russell of The Times, told people at home the truth. Florence Nightingale went out with 38 nurses.'],
    ],
    fits: 'In January 1855 Parliament voted by a huge majority for an inquiry, and he resigned. Afterwards he blamed himself, and refused to rebuild a church on his land, quoting the Bible on King David, who wasn’t allowed to build the Temple because he had shed blood. The public wanted Palmerston.',
    events: [['1853', 'Gladstone’s first budget'], ['1854', 'The Crimean War: the Charge of the Light Brigade, and Florence Nightingale'], ['1855', 'Loses a vote on how the war was run']],
  },
  'palmerston-1': {
    from: '6 February 1855', to: '19 February 1858', before: 'Home Secretary',
    text: 'Henry Temple, Viscount Palmerston, was 70 when he became prime minister. Nobody older has ever got the job for the first time. He had been in government for most of the last 45 years.',
    stories: [
      ['A minister who loved a quarrel', 'Palmerston was cheerful, a famous ladies’ man, and rude to foreign governments. In 1850 he sent the navy to Greece over the claims of one British subject, Don Pacifico. He said that a British subject anywhere should be protected by the “strong arm of England”. Queen Victoria couldn’t bear him, but had no choice in 1855.'],
      ['War in the Crimea and in India', 'Sevastopol, the Russian naval base in the Crimea, fell that September, and peace was made in 1856. The next year Indian soldiers of the East India Company’s army rose against the British. It was put down with great cruelty on both sides.'],
    ],
    fits: 'In 1858 an Italian, Felice Orsini, threw bombs at the French emperor, Napoleon III. They had been made in Birmingham. Palmerston tried to change the law to please France, and people who had cheered him for standing up to foreigners voted him out. He was back 16 months later.',
    events: [['1856', 'The Crimean War ends'], ['1857', 'The Indian Rebellion'], ['1858', 'Falls after a plot to kill the French emperor turns out to have been planned in England']],
  },
  'derby-2': {
    from: '20 February 1858', to: '11 June 1859', before: 'Prime minister, five years before',
    text: 'The Earl of Derby became prime minister for the second time in 1858, when Lord Palmerston lost a vote. Again he led the Conservatives without a majority, with Benjamin Disraeli in charge of the Commons.',
    stories: [
      ['The Crown takes over India', 'The East India Company, a business with its own army, had governed much of India for a century. After the rising of 1857 people saw that this couldn’t go on. In August 1858 the Crown took over. Derby made sure that the queen’s message to the people of India promised to respect their religions.'],
      ['The Great Stink', 'London’s sewers emptied into the Thames, and that hot summer the smell was so bad that Parliament soaked its curtains in chloride of lime. In 18 days it passed a law to pay for new sewers, built by Joseph Bazalgette. They’re still in use, and they ended cholera in the city.'],
    ],
    fits: 'In June 1859 Whigs, radicals and Peel’s old followers met in Willis’s Rooms in London and agreed to work together. That is usually seen as the start of the Liberal Party. They voted Derby out within days.',
    events: [['1858', 'The Crown takes over India'], ['1858', 'The “Great Stink” from the Thames makes Parliament pay for London’s sewers'], ['1859', 'Defeated in Parliament']],
  },
  'palmerston-2': {
    from: '12 June 1859', to: '18 October 1865', before: 'Prime minister, a year before',
    text: 'Viscount Palmerston was prime minister again from 1859 until he died six years later, aged 80. His was the first Liberal government.',
    stories: [
      ['Wars in Italy and America', 'Italy was becoming one country, and he cheered it on. The American Civil War cut off the cotton that Lancashire’s mills depended on, and many of the workers there went hungry. Britain nearly joined in after a Northern ship took two men off a British one. Prince Albert, who was dying, helped to soften the message to Washington, and war was avoided.'],
      ['Popular until the end', 'Palmerston quarrelled with his Chancellor, William Gladstone, over spending on forts. He wouldn’t hear of giving more people the vote. At 78 he was named in a divorce case, and it only made him more popular. In 1865 he won another election.'],
    ],
    fits: 'Palmerston held change back, and everyone knew that it would come when he had gone. When he died, Gladstone wrote that it was the end of an age. Two years later about a million more men had the vote.',
    events: [['1859', 'Darwin publishes On the Origin of Species'], ['1861', 'Prince Albert dies, and the American Civil War begins'], ['1863', 'The first underground railway opens, in London'], ['1865', 'Dies in office, two days before he would have been 81']],
  },
  'russell-2': {
    from: '29 October 1865', to: '26 June 1866', before: 'Foreign Secretary',
    text: 'John Russell, now Earl Russell, was 73 when he became prime minister for the second time, after Lord Palmerston’s death. He wanted to finish the work of the Reform Act that he had helped to write 34 years before.',
    stories: [
      ['Liberals who voted against their leader', 'Since 1832 only better-off men had been able to vote. With William Gladstone, who led for him in the House of Commons, Russell offered it to some skilled working men as well. A group of Liberals led by Robert Lowe thought that this would let in the ignorant. They joined the Conservatives against it. A speaker compared them to the discontented men who hid with David in a cave in the Bible, and they were called the Adullamites, after the cave.'],
      ['Crowds in Hyde Park ask for the vote', 'Russell lost by 11 votes in June 1866 and resigned. In July a crowd who wanted the vote pushed down the railings of Hyde Park.'],
    ],
    fits: 'Russell never held office again, but he didn’t have long to wait. To everyone’s surprise, the Conservatives, under Derby and Disraeli, passed a much bolder bill the very next year. Gladstone took over as leader of the Liberals.',
    events: [['1866', 'The first telegraph cable to work for long is being laid across the Atlantic'], ['1866', 'His reform bill is defeated, and he resigns']],
  },
  'derby-3': {
    from: '28 June 1866', to: '25 February 1868', before: 'Prime minister, seven years before',
    text: 'The Earl of Derby was prime minister for a third time from 1866 to 1868, once more without a majority. With Benjamin Disraeli he gave the vote to working men in the towns.',
    stories: [
      ['Working men in the towns get the vote', 'The Liberals had just failed to pass a small bill on voting. Derby and Disraeli saw that somebody was going to do it, and wanted the credit. Disraeli kept accepting changes in the Commons until the bill gave the vote to nearly every man who was the head of a household in a town. The number of voters went from about one million to two. People said that they had “dished the Whigs”, which means that they had beaten the Liberals with their own idea. Derby himself called it “a leap in the dark”.'],
      ['The first vote in Parliament on votes for women', 'John Stuart Mill, the philosopher, who was a member of Parliament, asked for the word “man” to be changed to “person”. It was the first vote ever held on women’s votes, and he lost by 196 to 73.'],
    ],
    fits: 'Canada became a self-governing country in 1867 too. Derby suffered badly from gout, and in February 1868 he handed over to Disraeli. The new voters weren’t grateful, and at the end of the year they chose the Liberals.',
    events: [['1867', 'The Second Reform Act roughly doubles the number of voters'], ['1867', 'Canada becomes a self-governing dominion'], ['1868', 'Resigns because of his gout']],
  },
  'disraeli-1': {
    from: '27 February 1868', to: '1 December 1868', before: 'Chancellor of the Exchequer',
    text: 'Benjamin Disraeli was a Conservative, a novelist, and the first prime minister who had been born a Jew. He was baptised as a Christian at 12, which was the only reason he could sit in Parliament for his first years there.',
    stories: [
      ['How Disraeli reached the top', 'Disraeli had started with huge debts, loud waistcoats and no friends in high places. When his first speech in Parliament was laughed down, in 1837, he said: “The time will come when you will hear me.” In February 1868 the Earl of Derby retired, ill, and Disraeli took over. “I have climbed to the top of the greasy pole,” he said.'],
      ['Ten months without a majority', 'Disraeli had no majority. William Gladstone, who led the Liberals, united them by promising to end the special position of the Protestant Church in Ireland, where most people were Catholics. In the election that November the Liberals won by more than 100 seats.'],
    ],
    fits: 'Disraeli resigned without waiting to be voted out by Parliament, and everyone since who has clearly lost an election has done the same. He asked for a title for his wife, Mary Anne, not for himself. He went back to writing novels, and waited. In 1874 he got a real majority at last.',
    events: [['1868', 'The last public hanging in Britain'], ['1868', 'Loses the election, and resigns without waiting for Parliament to meet']],
  },
  'gladstone-1': {
    from: '3 December 1868', to: '17 February 1874', before: 'Chancellor of the Exchequer',
    text: 'William Ewart Gladstone was a Liberal, the son of a Liverpool merchant who had owned slaves. He was prime minister four times. He was deeply religious, and had enormous energy.',
    stories: [
      ['He tries to bring peace to Ireland', 'When the telegram came to say that he would be prime minister, in 1868, he was cutting down a tree, his favourite exercise. He put down his axe and said: “My mission is to pacify Ireland.” Irish people no longer had to pay for a Protestant Church that most didn’t belong to, and tenants got some protection from being thrown off their farms.'],
      ['Schools, exams and secret voting', 'In 1870 the government set up schools for all children between five and about twelve. Jobs in the civil service were to be won by exams, and you could no longer buy your way to being an army officer. From 1872 people voted in secret, so that a landlord or boss couldn’t punish them for it.'],
    ],
    fits: 'Gladstone upset so many groups that in 1874 the voters turned to Disraeli. Gladstone blamed a law on pub opening hours, and said that he had been “borne down in a torrent of gin and beer”. He retired at 65 to write about religion, but it didn’t last.',
    events: [['1869', 'The Church of Ireland loses its official position'], ['1870', 'An act sets up schools for all young children'], ['1872', 'Voting becomes secret'], ['1874', 'Loses the election. He blamed the brewers and publicans']],
  },
  'disraeli-2': {
    from: '20 February 1874', to: '21 April 1880', before: 'Prime minister, five years before',
    text: 'Benjamin Disraeli came back in 1874, aged 69, with the first Conservative majority for over 30 years. He was Queen Victoria’s favourite prime minister.',
    stories: [
      ['He charms Queen Victoria', 'Victoria had hidden away since Prince Albert died. Disraeli flattered her and made her laugh. “Everyone likes flattery, and when you come to royalty you should lay it on with a trowel,” he said. In 1876 he made her Empress of India, and she made him Earl of Beaconsfield.'],
      ['Britain buys part of the Suez Canal', 'In 1875 he heard that the ruler of Egypt was selling his share of the canal, the short way to India. Parliament wasn’t sitting, so he borrowed £4 million from the Rothschild bank. His secretary was asked what the security was, and answered: “The British government.”'],
      ['He stops Russia in 1878', 'Disraeli stopped Russia from taking too much from the Ottoman Empire, at a meeting in Berlin in 1878. At home his laws cleared slums and cleaned up water supplies.'],
    ],
    fits: 'Then came wars in Afghanistan and against the Zulus, bad harvests and unemployment. Gladstone came out of retirement to attack him, and won in 1880. Disraeli died the next year. For long afterwards Conservatives looked back to him as the man who joined the rich and the poor, in what they called One Nation.',
    events: [['1875', 'Buys Britain a large share of the Suez Canal'], ['1876', 'Makes Victoria Empress of India, and becomes Earl of Beaconsfield'], ['1878', 'Comes home from the Congress of Berlin claiming “peace with honour”'], ['1879', 'War with the Zulus']],
  },
  'gladstone-2': {
    from: '23 April 1880', to: '9 June 1885', before: 'Prime minister, six years before',
    text: 'William Gladstone was prime minister for the second time from 1880 to 1885. He was 70, and had come out of retirement because he was so angry at Benjamin Disraeli’s wars.',
    stories: [
      ['He wins an election with huge public speeches', 'In 1879 he went round the voters of Midlothian, near Edinburgh, and spoke to huge crowds, often from trains. Nobody had campaigned like that before. The Liberals won, and Victoria, who said that he spoke to her as if she were a public meeting, had to have him back.'],
      ['The death of General Gordon', 'Gladstone had promised no more adventures abroad. But in 1882 he sent troops into Egypt to protect the Suez Canal, and they stayed for over 70 years. In Sudan, a religious leader called the Mahdi had risen up. General Charles Gordon was sent to bring people out, and stayed in Khartoum. The rescue arrived two days too late, in January 1885. Gladstone had been called the G.O.M., the Grand Old Man. Now people turned the letters round to M.O.G., for Murderer of Gordon.'],
    ],
    fits: 'In 1884 he gave farm workers the vote, so that about six men in ten had it. In Ireland, Charles Stewart Parnell’s party wanted a parliament of its own, and held the balance between the two sides. Parnell helped to vote him out in June 1885. By the end of that year Gladstone had decided that Ireland should have its own parliament.',
    events: [['1882', 'Britain occupies Egypt'], ['1884', 'The Third Reform Act gives most men the vote'], ['1885', 'General Gordon is killed at Khartoum before help arrives']],
  },
  'salisbury-1': {
    from: '23 June 1885', to: '28 January 1886', before: 'Foreign Secretary',
    text: 'Robert Gascoyne-Cecil, Marquess of Salisbury, led the Conservatives after Disraeli died. His family had advised Elizabeth I. He was a big, bearded, gloomy man who did chemistry experiments at home, at Hatfield House.',
    stories: [
      ['Seven months without a majority', 'William Gladstone resigned in June 1885, but there couldn’t be an election until the new list of voters was ready. So Salisbury ran a government without a majority for seven months. He was his own Foreign Secretary, as he usually was later. In that time Britain took over Upper Burma.'],
      ['The Irish party decides who governs', 'In the election that winter, the Liberals won exactly as many seats more than the Conservatives as the Irish party had. So the Irish could choose. Then Gladstone’s son let it out to the newspapers that his father now backed Home Rule, a parliament for Ireland. The Irish voted Salisbury out in January 1886.'],
    ],
    fits: 'Salisbury was gone, but not for long. He was firmly against Home Rule, and it was about to break the Liberals in two. He was prime minister for most of the next 16 years.',
    events: [['1885', 'Britain takes over Upper Burma'], ['1886', 'Loses a vote soon after the election']],
  },
  'gladstone-3': {
    from: '1 February 1886', to: '20 July 1886', before: 'Prime minister, seven months before',
    text: 'William Gladstone’s third time as prime minister lasted less than six months in 1886. He used it to try to give Ireland its own parliament, which was called Home Rule.',
    stories: [
      ['The plan for an Irish parliament', 'Under his plan, a parliament in Dublin would run Ireland’s own affairs, and London would keep the army, trade and foreign policy. Gladstone spoke for three and a half hours to a House of Commons so full that chairs were put on the floor. “Ireland stands at your bar expectant, hopeful, almost suppliant,” he told it.'],
      ['His own party splits', 'Protestants in Ulster, in the north, were afraid of being ruled by the Catholic majority. Joseph Chamberlain, the radical former mayor of Birmingham, thought that it would break up the empire. He and 92 other Liberals voted against their own leader in June, and the bill lost by 30 votes.'],
    ],
    fits: 'The rebels, called Liberal Unionists, worked with the Conservatives and later joined them. That kept the Liberals out of power for most of the next 20 years. Ireland didn’t get its own government until 1922, after a war, and then only for part of it.',
    events: [['1886', 'The first Home Rule bill is defeated in the Commons'], ['1886', 'Loses the election']],
  },
  'salisbury-2': {
    from: '25 July 1886', to: '11 August 1892', before: 'Prime minister, six months before',
    text: 'The Marquess of Salisbury was prime minister for the second time from 1886 to 1892. He was a Conservative, kept in power by the Liberals who had broken with Gladstone over Ireland.',
    stories: [
      ['European countries divide up Africa', 'The countries of Europe were rushing to claim Africa. Salisbury preferred to settle it with maps and treaties, and joked that they had been giving away mountains, rivers and lakes “only hindered by the small impediment that we never knew exactly where” they were. In 1890 he gave Germany the island of Heligoland in return for a free hand in Zanzibar and much of east Africa.'],
      ['A protest is broken up, and his nephew gets a job', 'In November 1887 police and soldiers broke up a protest in Trafalgar Square. He made his nephew, Arthur Balfour, Chief Secretary for Ireland. “Bob’s your uncle” may come from that: Salisbury’s first name was Robert.'],
      ['County councils and free schools', 'Elected county councils were set up in 1888, and schools for young children became free in 1891.'],
    ],
    fits: 'Salisbury thought that change was usually for the worse, and tried to have as little as possible. He kept Britain out of the alliances that were forming in Europe, which was later called “splendid isolation”. Gladstone beat him narrowly in 1892, but only for three years.',
    events: [['1887', 'Victoria’s Golden Jubilee'], ['1888', 'County councils are set up, and Jack the Ripper kills in London'], ['1890', 'Swaps the island of Heligoland for control of Zanzibar'], ['1891', 'Primary schools become free']],
  },
  'gladstone-4': {
    from: '15 August 1892', to: '2 March 1894', before: 'Prime minister, six years before',
    text: 'William Gladstone was 82 when he became prime minister for the fourth time, in 1892. He is the oldest there has ever been. He could hardly see or hear, and he had one aim left: Home Rule, or a parliament for Ireland.',
    stories: [
      ['The Lords reject a parliament for Ireland', 'Gladstone led the bill through the House of Commons himself, over 82 days. At one point there was a fist fight between members. It passed in September 1893. A week later the House of Lords threw it out, by 419 votes to 41.'],
      ['He resigns at 84', 'Gladstone’s ministers wouldn’t fight an election over it. They wanted to spend more on the navy as well, and he thought that mad. In March 1894 he resigned. Some of his Cabinet wept, and he called them “that blubbering Cabinet”. Queen Victoria didn’t thank him, or ask who should come next.'],
    ],
    fits: 'Gladstone had first been a minister 60 years before, under Peel, as a strict Conservative, and ended as the hero of the radicals. The Lords had shown that they could block whatever a Liberal government did. In 1911 another Liberal prime minister, Asquith, took away their power to do so. Gladstone died in 1898.',
    events: [['1893', 'The Commons passes his second Home Rule bill, but the Lords throw it out by 419 to 41'], ['1894', 'Retires at 84']],
  },
  'rosebery-1': {
    from: '5 March 1894', to: '22 June 1895', before: 'Foreign Secretary',
    text: 'Archibald Primrose, Earl of Rosebery, was a Liberal who had everything: brains, charm and one of the biggest fortunes in the country. He is said to have had three ambitions: to marry an heiress, win the Derby and be prime minister. He did all three.',
    stories: [
      ['Queen Victoria chooses him', 'Victoria picked him when Gladstone retired in 1894, without asking anyone. Most of the party wanted Sir William Harcourt, who had to serve under him and made his life miserable. Rosebery sat in the House of Lords, where the Liberals had hardly any votes. Harcourt, in the Commons, brought in a big new tax on what rich people left when they died.'],
      ['He can’t sleep, and his horses win the Derby', 'Rosebery couldn’t sleep for months at a time, and drove round London at night in his carriage. His horses won the Derby in 1894 and 1895, the only time a prime minister has done it in office, and some religious Liberals were shocked.'],
    ],
    fits: 'In June 1895 the government lost a small vote on supplies of gunpowder, and he took the chance to resign. “There are two supreme pleasures in life,” he wrote. “One is ideal, the other real. The ideal is when a man receives the seals of office. The real pleasure comes when he hands them back.” The Liberals were out for ten years.',
    events: [['1894', 'Death duties are brought in. Tower Bridge opens, and his horse wins the Derby'], ['1895', 'His horse wins the Derby again. He loses a vote and resigns with relief']],
  },
  'salisbury-3': {
    from: '25 June 1895', to: '11 July 1902', before: 'Prime minister, three years before',
    text: 'The Marquess of Salisbury came back in 1895 with a big majority, and was prime minister until 1902. He was the last to run the country from the House of Lords.',
    stories: [
      ['Queen Victoria’s Diamond Jubilee', 'In June 1897 Queen Victoria had been on the throne for 60 years, and soldiers from all over the empire marched through London. It covered about a quarter of the world. The next year an army under Herbert Kitchener took back Sudan, and nearly came to blows with the French at a place called Fashoda.'],
      ['The Boer War', 'Gold had been found in the Transvaal, a country in southern Africa run by Boers, farmers whose families came mostly from the Netherlands. Joseph Chamberlain, in charge of the colonies, pushed for control of it. War began in 1899. The Boers won at first, and then fought in small bands. The British burned their farms and put families in camps, where about 26,000 women and children died, and many black Africans as well.'],
    ],
    fits: 'Victoria died in January 1901. The war was won the next year, but it had needed over 400,000 men, and it left Britain without friends in Europe. Salisbury, tired and overweight, handed over to his nephew Arthur Balfour, and “splendid isolation” ended with him.',
    events: [['1897', 'Victoria’s Diamond Jubilee'], ['1899', 'The Boer War begins'], ['1901', 'Victoria dies'], ['1902', 'The Boer War ends, and he retires']],
  },
  'balfour-1': {
    from: '12 July 1902', to: '4 December 1905', before: 'Leader of the House of Commons',
    text: 'Arthur Balfour was a Conservative, and took over from his uncle, the Marquess of Salisbury, in 1902. He was clever, charming and hard to excite. He once said: “Nothing matters very much, and very few things matter at all.”',
    stories: [
      ['New schools, and friendship with France', 'Balfour’s Education Act of 1902 put local councils in charge of schools and set up many new secondary schools. In 1904 Britain signed the Entente Cordiale, a friendly agreement with France, after centuries of rivalry.'],
      ['A quarrel about the price of bread', 'Joseph Chamberlain, his most powerful minister, wanted to tax goods from outside the empire. That would have made bread dearer. Balfour couldn’t decide, and tried to sit in the middle, while ministers resigned on both sides. A young Conservative called Winston Churchill was so against it that he joined the Liberals.'],
    ],
    fits: 'In December 1905 he resigned without an election, sure that the Liberals would fall out among themselves. They didn’t. In the election a month later his party lost more than half its seats, and he lost his own. In 1917, as Foreign Secretary, he signed the Balfour Declaration, which promised support for a home for the Jewish people in Palestine.',
    events: [['1902', 'An act puts councils in charge of schools'], ['1904', 'The Entente Cordiale with France'], ['1905', 'Resigns, hoping that the Liberals can’t form a government, but they do']],
  },
  'campbell-bannerman-1': {
    from: '5 December 1905', to: '3 April 1908', before: 'Leader of the Opposition',
    text: 'Henry Campbell-Bannerman, known as C.B., was a Liberal from Glasgow. He was the first person to be officially given the title of prime minister.',
    stories: [
      ['He stands up to his ministers', 'Three of his own ministers, Asquith, Grey and Haldane, had agreed to make him go to the House of Lords and leave the Commons to them. He called their bluff, and gave them good jobs. In the 1906 election the Liberals won about 400 seats and the Conservatives 157.'],
      ['A new start for southern Africa, unions and schools', 'In the Boer War he had been shouted down for calling the camps and the burning of farms “methods of barbarism”. Now he gave the beaten Boers in southern Africa their own government, though black Africans got no say. His government protected trade unions when they went on strike, and let councils give free school meals.'],
    ],
    fits: 'The 1906 election also brought in 29 members of a new party, which took the name Labour. C.B.’s wife died that year, and he had a series of heart attacks. He resigned in April 1908 and died 19 days later, still at 10 Downing Street, the only one to die there. Asquith took over.',
    events: [['1906', 'The Liberals win nearly 400 seats, and unions are protected when they strike'], ['1907', 'Agreement with Russia'], ['1908', 'Resigns, ill, and dies 19 days later']],
  },
  'asquith-1': {
    from: '5 April 1908', to: '5 December 1916', before: 'Chancellor of the Exchequer',
    text: 'Herbert Henry Asquith was a Liberal lawyer from a Yorkshire wool family. He was prime minister for almost nine years, first through great changes at home and then through the first half of the First World War.',
    stories: [
      ['Pensions and a tax on the rich', 'Asquith’s government brought in the first old-age pensions, of five shillings a week from the age of 70. To pay for them, his Chancellor, David Lloyd George, put new taxes on the rich in 1909. The House of Lords threw the budget out, which it hadn’t done for 200 years. After two elections in 1910, and a promise from George V to make hundreds of new lords, the Lords lost the power to block laws for good.'],
      ['Votes for women, and trouble in Ireland', 'Suffragettes smashed windows and went on hunger strike for votes for women. He was against them. Ulster armed itself to fight a parliament in Dublin.'],
      ['The First World War begins', 'Germany marched into Belgium, and Britain declared war on 4 August 1914. Asquith let the generals get on with it, and wrote love letters in Cabinet meetings to Venetia Stanley, a friend of his daughter’s. In 1916 came the Easter Rising in Dublin and the Battle of the Somme, where his own son was killed.'],
    ],
    fits: 'In December 1916 Lloyd George and the Conservatives pushed him out. He never forgave it. The Liberal Party split between the two men, and has never formed a government of its own since.',
    events: [['1909', 'Old-age pensions begin. Lloyd George’s “People’s Budget” taxes the rich'], ['1911', 'The Parliament Act limits the Lords'], ['1913', 'The suffragette Emily Davison dies at the Derby'], ['1914', 'Britain goes to war with Germany'], ['1916', 'The Easter Rising and the Somme. He is pushed out']],
  },
  'lloyd-george-1': {
    from: '6 December 1916', to: '19 October 1922', before: 'Secretary of State for War',
    text: 'David Lloyd George was a Liberal, brought up by his uncle, a shoemaker, in a Welsh village. He is the only prime minister whose first language wasn’t English. He led Britain to victory in the First World War.',
    stories: [
      ['How he helped to win the war', 'Lloyd George had already sorted out the shortage of shells as Minister of Munitions. As prime minister from December 1916 he ran the war with a Cabinet of five. He made the navy send merchant ships in groups with an escort, which beat the German submarines. He didn’t trust his own commander, Haig, but couldn’t get rid of him.'],
      ['Votes for women, and the peace treaty', 'In 1918 all men over 21 and many women over 30 got the vote. He won an election that December, promising “a fit country for heroes to live in”. In Paris he helped to write the Treaty of Versailles. He was afraid that it was too hard on Germany.'],
      ['Most of Ireland becomes independent', 'After two years of fighting there, a treaty in 1921 made most of Ireland independent. The north stayed in the United Kingdom.'],
    ],
    fits: 'Lloyd George’s government depended on the Conservatives. It also sold titles for cash: about £50,000 for a baronetcy. In October 1922 Conservative members of Parliament, meeting at the Carlton Club, voted to leave him. He was in Parliament for 22 more years, but never in government again, and his quarrel with Asquith had ruined the Liberals.',
    events: [['1918', 'Victory. All men over 21 and many women over 30 get the vote'], ['1919', 'The Treaty of Versailles'], ['1921', 'A treaty creates the Irish Free State'], ['1922', 'Conservative MPs vote to leave his coalition']],
  },
  'law-1': {
    from: '23 October 1922', to: '20 May 1923', before: 'Leader of the House of Commons, until the year before',
    text: 'Andrew Bonar Law was a Conservative, and the first prime minister born outside the British Isles, in what is now New Brunswick, in Canada. He held the job for 211 days.',
    stories: [
      ['He comes out of retirement', 'Law was a Glasgow iron merchant, a serious man who played chess and drank milk. Two of his sons had been killed in the First World War. In October 1922 Conservatives wanted to leave David Lloyd George’s coalition. Law came out of retirement and spoke for it, and it was enough. He won the election by promising “tranquillity and stability”.'],
      ['He becomes too ill to speak', 'The next spring his voice was failing, and other ministers had to speak for him. In May doctors found cancer of the throat, and he resigned.'],
    ],
    fits: 'He’s called the Unknown Prime Minister, from a remark that Asquith is said to have made at his funeral in Westminster Abbey: it was right to bury the Unknown Prime Minister beside the Unknown Soldier. But the election he won changed politics. Labour beat the divided Liberals, and it has been Conservatives against Labour ever since. Stanley Baldwin took over.',
    events: [['1922', 'Wins the election, with Labour second for the first time'], ['1923', 'Resigns, and dies five months later']],
  },
  'baldwin-1': {
    from: '22 May 1923', to: '22 January 1924', before: 'Chancellor of the Exchequer',
    text: 'Stanley Baldwin was a Conservative, from a family that made iron in Worcestershire. He took over in May 1923 when Bonar Law fell ill.',
    stories: [
      ['The king makes a surprising choice', 'Almost everyone expected George V to choose Lord Curzon, the grand and brilliant Foreign Secretary. Curzon came up to London sure of it. The king picked Baldwin, partly because the main opposition, Labour, had nobody much in the House of Lords. Curzon called him “a person of the utmost insignificance”, and wept.'],
      ['He calls an election and loses his majority', 'Unemployment was high, and Baldwin thought that taxes on foreign goods would help. Law had promised not to bring them in without an election, so he called one, with a safe majority and four years still to run. The Conservatives lost nearly 90 seats.'],
    ],
    fits: 'No party had a majority, but Labour and the Liberals together had more seats than he did. In January 1924 they voted him out, and Ramsay MacDonald formed the first Labour government. Baldwin was back by the end of the year.',
    events: [['1923', 'The election leaves nobody with a majority'], ['1924', 'Loses a vote, and Labour takes over']],
  },
  'macdonald-1': {
    from: '22 January 1924', to: '4 November 1924', before: 'Leader of the Opposition',
    text: 'Ramsay MacDonald was the first Labour prime minister. He was the son of a farm worker and a maid in Lossiemouth, in the north of Scotland, who weren’t married.',
    stories: [
      ['From a poor family to Downing Street', 'MacDonald had left school at about 15, worked as a clerk and gone hungry in London. He helped to build the Labour Party, and was hated for opposing the First World War. In January 1924 he and his ministers went to the palace to see George V, some of them former miners and railwaymen, in borrowed court dress. The king wrote in his diary that he wondered what his grandmother, Queen Victoria, would have thought.'],
      ['What the first Labour government did', 'Labour had fewer than a third of the seats, so could do only what the Liberals would allow. Its housing act paid for half a million council houses. It also gave official recognition to the Soviet Union.'],
      ['A forged letter before the election', 'Four days before the election in October, the Daily Mail printed a letter said to be from a Soviet leader, telling British communists to get ready for revolution. It was a forgery.'],
    ],
    fits: 'Labour lost, but gained votes. It was the Liberals who collapsed. MacDonald had wanted to prove that Labour was fit to govern, and he had. He was prime minister again five years later.',
    events: [['1924', 'A housing act pays for hundreds of thousands of council houses'], ['1924', 'Recognises the Soviet Union'], ['1924', 'Loses the election after a forged letter, said to be from Moscow, is printed']],
  },
  'baldwin-2': {
    from: '4 November 1924', to: '4 June 1929', before: 'Prime minister, nine months before',
    text: 'Stanley Baldwin came back as Conservative prime minister in November 1924 with a huge majority. He liked to seem a plain countryman, and was one of the first politicians to be good on the radio.',
    stories: [
      ['The General Strike', 'Coal miners were told to take less pay for longer hours, and refused. In May 1926 a million and a half other workers stopped work to support them, and trains, buses and newspapers came to a halt. The government used the army and volunteers to move food, and students drove trains. After nine days the unions gave in. The miners held out alone until the winter, and went back for less.'],
      ['Women get the vote at 21', 'In 1928 women got the vote at 21, the same as men. That added about five million voters. Newspapers called it the flapper vote, after a word for fashionable young women.'],
    ],
    fits: 'Baldwin’s Chancellor was Winston Churchill, who had come back to the Conservatives, and who put the pound back to its old value in gold. It made British goods too dear, and was one cause of the strike. Baldwin fought the 1929 election on the slogan “Safety First”. Unemployment was over a million, and Labour won the most seats.',
    events: [['1926', 'The General Strike lasts nine days'], ['1928', 'Women get the vote at 21, the same as men'], ['1929', 'Loses the election']],
  },
  'macdonald-2': {
    from: '5 June 1929', to: '7 June 1935', before: 'Prime minister, four years before',
    text: 'Ramsay MacDonald was prime minister for a second time from 1929. He began as the leader of Labour, and ended as the leader of a government made up mostly of Conservatives.',
    stories: [
      ['Millions lose their jobs', 'Five months after he started, the American stock market crashed. By 1931 nearly three million people in Britain had no work. Bankers would lend only if the government cut what it paid the unemployed. Nearly half of his Cabinet refused.'],
      ['He joins the Conservatives, and Labour throws him out', 'On 24 August 1931 everyone thought that he had gone to resign. Instead he came back from George V as the head of a National Government with the Conservatives and Liberals. Labour threw him out. In the election that October the National side won 554 seats, and Labour was cut to 52.'],
      ['He grows old and weak', 'MacDonald was lonely, his sight and memory were going, and his speeches stopped making sense. Real power was with Stanley Baldwin, the Conservative leader.'],
    ],
    fits: 'For generations his name was a curse in the Labour Party. Others say that he put the country first. In 1935 he changed places with Baldwin, lost his own seat that year to a Labour man, and died on a sea voyage in 1937.',
    events: [['1929', 'The Wall Street Crash'], ['1931', 'Forms the National Government, and is thrown out of the Labour Party'], ['1932', 'Mass trespass on Kinder Scout'], ['1935', 'Resigns, his health failing']],
  },
  'baldwin-3': {
    from: '7 June 1935', to: '28 May 1937', before: 'Lord President of the Council',
    text: 'Stanley Baldwin was prime minister for the third time from 1935 to 1937. He was the leader of the Conservatives, in a National Government that he had really been running for four years.',
    stories: [
      ['Edward VIII gives up the throne', 'Edward VIII came to the throne in January 1936, and wanted to marry Wallis Simpson, an American who was getting her second divorce. British newspapers kept quiet about it. Baldwin told him that people wouldn’t accept her as queen, and that he had to choose. When Edward gave up the throne in December, Baldwin told the story to the House of Commons so simply that members wept.'],
      ['The Jarrow March', 'In Jarrow, on the Tyne, the shipyard had closed and most men were out of work. In October 1936, 200 of them marched nearly 300 miles to London with a petition. Baldwin wouldn’t see them.'],
      ['Germany gets ready for war', 'Germany was rearming fast. Baldwin began to build up the air force, but too slowly for critics such as Winston Churchill, because he knew that voters were afraid of another war.'],
    ],
    fits: 'Baldwin retired in triumph after George VI’s coronation in May 1937. Three years later he was blamed for leaving the country unready, and got hate mail. The job, and the problem of Hitler, went to Neville Chamberlain.',
    events: [['1936', 'The Jarrow March. Edward VIII gives up the throne'], ['1937', 'George VI is crowned, and he retires']],
  },
  'chamberlain-1': {
    from: '28 May 1937', to: '10 May 1940', before: 'Chancellor of the Exchequer',
    text: 'Neville Chamberlain was a Conservative, a former Lord Mayor of Birmingham and the son of the famous politician Joseph Chamberlain. He is remembered for trying to keep the peace with Hitler.',
    stories: [
      ['The Munich agreement with Hitler', 'Adolf Hitler had taken over Austria in March 1938, and then wanted the Sudetenland, the part of Czechoslovakia where many Germans lived. Chamberlain, who was 69 and had hardly ever flown, went to Germany three times. On 30 September he, Hitler, and the leaders of France and Italy agreed that Germany could have it. The Czechs weren’t asked. He came home waving a piece of paper, and said that it was “peace for our time”. Crowds cheered.'],
      ['Britain goes to war', 'Six months later Hitler took the rest. Chamberlain promised to protect Poland. Germany invaded it on 1 September 1939, and two days later he told the country on the radio that it was at war.'],
      ['His own party turns against him', 'In April 1940 Germany took Norway while British troops got in a muddle. In the debate that followed, Leo Amery, a Conservative, used the words of Oliver Cromwell to him. His majority fell from over 200 to 81, and he resigned on 10 May.'],
    ],
    fits: 'Giving in to Hitler is called appeasement, and it has been a dirty word since. People still argue about whether it bought time to build Spitfires, or gave Hitler time instead. Chamberlain served loyally under Winston Churchill, and died of cancer that November.',
    events: [['1938', 'The Munich agreement gives Hitler part of Czechoslovakia'], ['1939', 'Germany invades Poland, and Britain declares war'], ['1940', 'Norway is lost, and his own MPs turn on him']],
  },
  'churchill-1': {
    from: '10 May 1940', to: '26 July 1945', before: 'First Lord of the Admiralty',
    text: 'Winston Churchill led Britain through most of the Second World War. He was the grandson of a duke, had been in Parliament for 40 years, and had changed parties twice. Many people had thought that his career was over.',
    stories: [
      ['Britain stands alone in 1940', 'Churchill became prime minister on 10 May 1940, the day that Hitler attacked the Netherlands, Belgium and France. Within weeks France was beaten, and the British army was taken off the beaches at Dunkirk. Some ministers wanted to ask for terms. He talked them round, and told Parliament: “We shall fight on the beaches.” The air force won the Battle of Britain that summer, and people held on through the bombing.'],
      ['The alliance with America and the Soviet Union', 'Churchill worked hard to win over the American president, Franklin Roosevelt. In 1941 Hitler attacked the Soviet Union, and Japan bombed Pearl Harbor. Churchill hated communism but joined hands with Stalin. The Allies landed in Normandy on D-Day, 6 June 1944, and Germany gave in on 8 May 1945.'],
      ['He loses the election of 1945', 'That July he lost the election to Labour by a landslide, while he was in the middle of meetings with Stalin. His wife said that it might be a blessing in disguise. “At the moment it seems quite effectively disguised,” he said.'],
    ],
    fits: 'Churchill had run a government of all parties, and Labour’s leader, Clement Attlee, had been his deputy. People trusted him with the war but not with houses, jobs and health. Others blame him for not doing enough in the Bengal famine of 1943, which killed up to three million people. He came back in 1951.',
    events: [['1940', 'Dunkirk, then the Battle of Britain'], ['1941', 'The USA joins the war'], ['1944', 'D-Day'], ['1945', 'Victory in Europe. He loses the election that summer']],
  },
  'attlee-1': {
    from: '26 July 1945', to: '26 October 1951', before: 'Deputy prime minister',
    text: 'Clement Attlee was the Labour leader who beat Winston Churchill in 1945. He was a shy, brief man who had worked with poor boys in the East End of London. His government built the welfare state.',
    stories: [
      ['The National Health Service and the welfare state', 'In the war a report by William Beveridge had said that everyone should be protected against poverty, illness and unemployment. Attlee’s government did it. On 5 July 1948 the National Health Service began, free for everyone, under Aneurin Bevan, a former miner. It also took over coal, railways, gas, electricity and steel.'],
      ['India becomes independent', 'In August 1947 India became independent, split into India and Pakistan. It was done in a rush. Up to a million people were killed in the violence, and over ten million had to leave their homes. Britain left Palestine the next year.'],
      ['A country with no money', 'The country was nearly bankrupt, and lived on American loans. Even bread was rationed. Attlee decided in secret to build an atomic bomb.'],
    ],
    fits: 'Historians often put him first or second among prime ministers since the war. The health service and most of the welfare state were kept by every government after. In 1951 Labour won the most votes, but the Conservatives more seats, and Churchill came back.',
    events: [['1945', 'The Second World War ends'], ['1947', 'India and Pakistan become independent'], ['1948', 'The National Health Service begins'], ['1950', 'The Korean War'], ['1951', 'Loses the election, though Labour won more votes']],
  },
  'churchill-2': {
    from: '26 October 1951', to: '5 April 1955', before: 'Leader of the Opposition',
    text: 'Winston Churchill was prime minister again from 1951 to 1955. He was nearly 77, and led a Conservative government in peacetime for the first time.',
    stories: [
      ['The end of rationing', 'Churchill’s government ended the rationing that had gone on since 1940: sweets in 1953 and meat in 1954. It built 300,000 houses a year. It kept Labour’s National Health Service.'],
      ['Elizabeth II becomes queen', 'George VI died in February 1952. Churchill, who had known six monarchs, wept, and worried that Elizabeth was only a child. He soon adored her. Their weekly meetings, meant to be half an hour, went on for much longer.'],
      ['A stroke that was kept secret', 'In June 1953 he had a stroke after a dinner, and could hardly walk or talk. The newspaper owners agreed to say nothing. By October he could make a big speech again. He won the Nobel Prize for Literature that year.'],
    ],
    fits: 'The Cold War with the Soviet Union had begun, and both sides had the hydrogen bomb. Churchill hoped to end his career by bringing them together, and couldn’t. He finally retired at 80, though he doubted that his successor, Anthony Eden, was up to it. He had a state funeral in 1965.',
    events: [['1952', 'George VI dies, and Britain tests its first atomic bomb'], ['1953', 'Elizabeth II is crowned'], ['1954', 'Rationing ends, after 14 years'], ['1955', 'Retires at 80']],
  },
  'eden-1': {
    from: '6 April 1955', to: '9 January 1957', before: 'Foreign Secretary',
    text: 'Anthony Eden was a Conservative who had been Foreign Secretary three times. He was handsome, brave and very experienced, and was destroyed by one bad decision abroad.',
    stories: [
      ['He waits ten years for the job', 'Eden had resigned in 1938 rather than give in to Mussolini, the dictator of Italy, and that made his name. Winston Churchill had named him as the next leader during the war, then kept him waiting for over ten years. In 1953 an operation went wrong, and he was never well again.'],
      ['The Suez crisis', 'In July 1956 Gamal Abdel Nasser, President of Egypt, took over the Suez Canal, which a British and French company had run. Eden saw him as another Mussolini. In secret he agreed a plan with France and Israel: Israel would attack Egypt, and the other two would come in and pretend to separate them. It happened in the autumn. President Eisenhower of the United States was furious, the pound began to collapse, and Eden had to stop within days.'],
    ],
    fits: 'Eden told Parliament that there had been no plan with Israel, which wasn’t true. He resigned in January 1957. Suez showed that Britain could no longer act as a great power without the United States. After it the empire came to an end quickly, under Harold Macmillan.',
    events: [['1955', 'Wins an election with a bigger majority'], ['1956', 'Attacks Egypt with France and Israel, and has to stop when the United States objects'], ['1957', 'Resigns, ill']],
  },
  'macmillan-1': {
    from: '10 January 1957', to: '18 October 1963', before: 'Chancellor of the Exchequer',
    text: 'Harold Macmillan was a Conservative, from the publishing family. He took over after the disaster of Suez, and told the queen that his government might not last six weeks. It lasted nearly seven years.',
    stories: [
      ['People have more money than before', 'Wages were rising, and people were buying their first cars, fridges and televisions. “Most of our people have never had it so good,” he said in 1957. A cartoonist drew him as Supermac, to make fun of him, and it stuck as praise. He won the 1959 election easily.'],
      ['African colonies become independent', 'In 1960 he told the parliament of South Africa, to its face, that a “wind of change” was blowing through the continent. More than a dozen British colonies became independent in his time.'],
      ['Scandal and a sacked Cabinet', 'In 1962 he sacked a third of his Cabinet in one night. In January 1963 Charles de Gaulle, the French president, said no to Britain joining the Common Market. Then John Profumo, the War Minister, lied to Parliament about an affair with Christine Keeler, who was also seeing a Russian naval officer.'],
    ],
    fits: 'Macmillan resigned in October 1963, when doctors found something wrong with his prostate. He thought that it was cancer, and it wasn’t. He had moved the Conservatives and the country on from empire. From his hospital bed he made sure that his deputy, Rab Butler, didn’t get the job, and it went to an earl.',
    events: [['1957', 'Ghana is the first of Britain’s African colonies to become independent'], ['1960', 'His “wind of change” speech in South Africa'], ['1963', 'France keeps Britain out of the Common Market. The Profumo scandal. He resigns, ill']],
  },
  'douglas-home-1': {
    from: '19 October 1963', to: '16 October 1964', before: 'Foreign Secretary',
    text: 'Alec Douglas-Home was a Conservative, and the Earl of Home when he was chosen in October 1963. He was the last prime minister to come from the House of Lords, and the only one to have played first-class cricket.',
    stories: [
      ['He gives up his title', 'A new law let lords give up their titles. It had been passed for Tony Benn, a Labour member who had inherited one that he didn’t want. Home used it, and won a by-election in Scotland. For 20 days Britain had a prime minister who was in neither House of Parliament.'],
      ['Wilson makes fun of him', 'Douglas-Home once said that he used matchsticks to work out economics. Harold Wilson, the clever Labour leader, made the most of it, and called him the 14th earl. Home answered: “I suppose Mr Wilson, when you come to think of it, is the 14th Mr Wilson.”'],
    ],
    fits: 'After a year he lost the election of 1964 by only four seats, much closer than anyone had expected. Two powerful Conservatives had refused to serve under him, because of the way he had been picked, in private. The party then changed its rules, and has elected its leaders since. The first was Edward Heath, who later made him Foreign Secretary.',
    events: [['1963', 'Gives up his earldom'], ['1964', 'Shops are free to set their own prices'], ['1964', 'Loses the election to Labour']],
  },
  'wilson-1': {
    from: '16 October 1964', to: '19 June 1970', before: 'Leader of the Opposition',
    text: 'Harold Wilson was Labour, a grammar-school boy from Huddersfield who had been one of the youngest Oxford teachers of the century. He won in 1964 after 13 years of Conservative governments.',
    stories: [
      ['New technology and the Beatles', 'Wilson smoked a pipe in public and cigars in private, gave the Beatles medals, and talked of the “white heat” of new technology. He won a much bigger majority in March 1966. That July England won the World Cup.'],
      ['New laws on private life', 'Members of Parliament were given time and a free vote to change the law on private life. The death penalty for murder ended, abortion became legal, and so did sex between men in England and Wales. Divorce became easier. The first laws against racial discrimination were passed.'],
      ['The pound loses value', 'For three years he tried to keep up the value of the pound, and in November 1967 he had to cut it. He told people that the pound in their pocket hadn’t changed, and nobody believed him. He kept Britain out of the war in Vietnam, though the Americans asked.'],
    ],
    fits: 'Wilson was most proud of the Open University, which let people take degrees at home. In 1969 he sent troops to Northern Ireland to keep Catholics and Protestants apart, and they stayed for 38 years. He was expected to win in 1970, and lost to Edward Heath.',
    events: [['1965', 'The death penalty for murder is suspended'], ['1966', 'Wins again, by a lot. England win the World Cup'], ['1967', 'The pound is devalued. Abortion and homosexuality are made legal, within limits'], ['1969', 'The Open University is set up, and troops are sent to Northern Ireland']],
  },
  'heath-1': {
    from: '19 June 1970', to: '4 March 1974', before: 'Leader of the Opposition',
    text: 'Edward Heath was a Conservative, the son of a carpenter from Kent. He was a serious man who won ocean yacht races and conducted orchestras. He took Britain into what became the European Union.',
    stories: [
      ['Britain joins the European Community', 'Heath had fought his way across the ruins of Europe in the war, and believed that the countries had to join together. Charles de Gaulle, who had kept Britain out twice, had gone. Heath won over the new French president, and Britain joined on 1 January 1973.'],
      ['Bloody Sunday in Northern Ireland', 'On 30 January 1972 British soldiers shot 26 people at a march in Derry, in Northern Ireland, and 14 of them died. The fighting got much worse, and he closed the parliament in Belfast and ruled from London.'],
      ['The three-day week', 'The price of oil went up four times in the winter of 1973, and the coal miners refused to work extra hours. To save electricity, businesses could use it only on three days a week, and television stopped at 10.30. In February 1974 he called an election and asked: “Who governs Britain?” He lost.'],
    ],
    fits: 'Heath won more votes than Labour but fewer seats. A year later Margaret Thatcher took the leadership from him. He never forgave her, and sulked in Parliament for 26 years. The question of Europe, which he thought he had settled, went on dividing his party.',
    events: [['1971', 'Decimal money'], ['1972', 'Bloody Sunday in Northern Ireland'], ['1973', 'Britain joins the European Community'], ['1974', 'The three-day week, to save coal. He asks voters “Who governs Britain?” and loses']],
  },
  'wilson-2': {
    from: '4 March 1974', to: '5 April 1976', before: 'Leader of the Opposition',
    text: 'Harold Wilson came back as Labour prime minister in March 1974, after four years out of office. He had no majority, and won another election that October to get one, of three seats.',
    stories: [
      ['Voters choose to stay in the European Community', 'Labour was split over whether Britain should have joined the European Community. In June 1975 he held the first vote of the whole country on one question. His own ministers campaigned on both sides. Two thirds voted to stay in.'],
      ['Prices rise fast', 'Prices went up by about a quarter in one year. His answer was a deal with the trade unions, to hold down wages in return for better pensions and laws on equal pay.'],
      ['He suddenly resigns', 'On 16 March 1976 he shocked everyone by saying that he was going. He had just turned 60. He had planned it all along, and may have felt his memory failing. Some of the names on his last list of honours, said to have been written on lavender paper, were an embarrassment.'],
    ],
    fits: 'Wilson had fought five elections and won four. He was better at holding his party together than at changing the country, and people still can’t agree on how good he was. James Callaghan took over, and inherited the prices, the unions and no majority.',
    events: [['1974', 'Wins two elections in one year'], ['1975', 'Two thirds of voters choose to stay in the European Community'], ['1976', 'Resigns, a few days after turning 60']],
  },
  'callaghan-1': {
    from: '5 April 1976', to: '4 May 1979', before: 'Foreign Secretary',
    text: 'James Callaghan was a Labour prime minister, and the only person to have held all four top jobs: Chancellor, Home Secretary, Foreign Secretary and prime minister. He had left school at 16 and never been to university, which bothered him.',
    stories: [
      ['Britain asks for a huge loan', 'In the autumn of 1976 the pound was falling fast, and Britain had to ask the International Monetary Fund for its biggest loan so far. In return it had to cut spending. Callaghan told his party that a country couldn’t spend its way out of trouble.'],
      ['Strikes in the Winter of Discontent', 'Callaghan asked workers to accept a rise of 5 per cent, less than prices were going up. In the coldest winter for 16 years, lorry drivers, hospital porters and dustmen went on strike. In Liverpool the dead weren’t buried. He flew back from a meeting in the Caribbean with a tan, and a headline summed up his answer as: “Crisis? What crisis?” He never said it.'],
    ],
    fits: 'Callaghan could have called an election in the autumn of 1978, when he might have won. On 28 March 1979 he lost a vote of confidence by 311 to 310. In the election that followed, Margaret Thatcher beat him. He felt that the country had changed its mind for good, and he was right: Labour was out for 18 years.',
    events: [['1976', 'The loan from the IMF'], ['1977', 'Elizabeth II’s Silver Jubilee'], ['1978', 'The Winter of Discontent begins, with strikes by lorry drivers, gravediggers and others'], ['1979', 'Loses a vote of confidence by one vote, then the election']],
  },
  'thatcher-1': {
    from: '4 May 1979', to: '28 November 1990', before: 'Leader of the Opposition',
    text: 'Margaret Thatcher was a Conservative, and the first woman to be prime minister. She was a grocer’s daughter from Grantham, and had been a chemist and a lawyer. She held the job for 11 years.',
    stories: [
      ['Why she was called the Iron Lady', 'A Soviet newspaper gave her the name, and she loved it. She believed that the government did too much. Her first years brought three million unemployed, and riots in cities such as Liverpool. Told to change course, she said: “You turn if you want to. The lady’s not for turning.”'],
      ['The Falklands War', 'In April 1982 Argentina invaded the Falkland Islands, a British colony in the south Atlantic. She sent the navy 8,000 miles to take them back. It cost 255 British and 649 Argentine lives. She won the next election by a landslide.'],
      ['The miners’ strike', 'In 1984 the coal miners’ union, led by Arthur Scargill, went on strike to stop pits from closing. She had stored up coal and waited. After a year of bitter fights with the police, they went back with nothing. In the middle of it, an IRA bomb in her Brighton hotel killed five people and just missed her.'],
    ],
    fits: 'Thatcher sold council houses to the people who lived in them, and companies such as British Gas to the public. Then she brought in the poll tax, the same for rich and poor, and there were riots. She fell out with her ministers over Europe. In November 1990 they told her one by one that she couldn’t win, and she left Downing Street in tears. Every government since has had to decide how much of her Britain to keep.',
    events: [['1982', 'Wins back the Falkland Islands from Argentina'], ['1984', 'The miners’ strike begins. An IRA bomb nearly kills her in Brighton'], ['1987', 'Wins a third election in a row'], ['1990', 'Riots over the poll tax. Her own MPs push her out']],
  },
  'major-1': {
    from: '28 November 1990', to: '2 May 1997', before: 'Chancellor of the Exchequer',
    text: 'John Major was a Conservative who followed Margaret Thatcher in 1990. He had left school at 16, and grew up in two rooms in Brixton. His father had been a trapeze artist and sold garden gnomes.',
    stories: [
      ['He wins an election that most people expected him to lose', 'Major dropped Thatcher’s hated poll tax, and joined the war to drive Iraq out of Kuwait in 1991. In the 1992 election almost everyone expected Labour to win. He stood on a wooden soapbox in the street and argued with the crowd, and got more votes than any party before or since.'],
      ['The pound crashes on Black Wednesday', 'Five months later, on 16 September 1992, the pound was forced out of the system that tied it to other European money. The government spent billions and put up interest rates twice in one day, for nothing. People stopped trusting the Conservatives with the economy.'],
      ['His party quarrels over Europe', 'A group in his party fought him over the Maastricht Treaty, which turned the European Community into the European Union. He was caught on a microphone calling some of his ministers “bastards”.'],
    ],
    fits: 'Major began the talks that led to peace in Northern Ireland, and left an economy that was growing well. But there was one scandal after another, and Labour under Tony Blair looked new. In 1997 the Conservatives had their worst defeat for 90 years.',
    events: [['1991', 'The Gulf War'], ['1992', 'Wins the election. The pound crashes on “Black Wednesday”'], ['1994', 'The Channel Tunnel opens, and so does the National Lottery'], ['1997', 'Loses by a landslide']],
  },
  'blair-1': {
    from: '2 May 1997', to: '27 June 2007', before: 'Leader of the Opposition',
    text: 'Tony Blair was a Labour prime minister for ten years, from 1997. He was 43, the youngest since 1812, and won three elections in a row.',
    stories: [
      ['Labour wins by a landslide', 'Blair and his friend Gordon Brown had persuaded the party to stop promising to take over industry. In 1997 Labour won 418 seats, its most ever. It brought in a minimum wage, spent much more on schools and hospitals, and set up parliaments for Scotland and Wales. When Princess Diana died that August, he called her “the people’s princess”.'],
      ['Peace in Northern Ireland', 'On 10 April 1998, after days without sleep, the parties in Northern Ireland, with the British and Irish governments, signed an agreement to share power. About 3,500 people had been killed in 30 years.'],
      ['The war in Iraq', 'After the attacks on New York on 11 September 2001 he stood beside the American president, George W. Bush. In 2003 he sent troops to help to invade Iraq, because he said that it had weapons of mass destruction. Around a million people marched in London against it. No such weapons were found, and the war killed 179 British soldiers and well over 100,000 Iraqis.'],
    ],
    fits: 'On 7 July 2005 four bombers killed 52 people in London. Blair had promised Brown that he would hand over, and Brown’s supporters lost patience. He left in June 2007. His peace in Ireland has lasted. For many people, Iraq outweighs everything else.',
    events: [['1998', 'The Good Friday Agreement brings peace to Northern Ireland'], ['1999', 'Parliaments open in Scotland and Wales'], ['2003', 'Britain joins the invasion of Iraq'], ['2005', 'Bombs on London’s transport kill 52 people, the day after it won the Olympics']],
  },
  'brown-1': {
    from: '27 June 2007', to: '11 May 2010', before: 'Chancellor of the Exchequer',
    text: 'Gordon Brown was a Labour prime minister, the son of a Scottish minister of the church. He had been Chancellor for ten years under Tony Blair, and had lost the sight of one eye playing rugby.',
    stories: [
      ['The election that he decided not to call', 'Brown began well in the summer of 2007, and let everyone think that he’d call an election. Then the polls changed, and he backed out. He never got his authority back.'],
      ['He saves the banks', 'In September 2008 a big American bank, Lehman Brothers, went bust, and others were hours from closing. Brown put £37 billion of public money into British banks and took over large parts of them. Other countries copied the plan. In April 2009 he brought the leaders of the 20 biggest economies to London, and they agreed on over a trillion dollars to stop the slump.'],
      ['The scandal over MPs’ expenses', 'In 2009 The Daily Telegraph printed what members of Parliament had been claiming, from a duck house to the cleaning of a moat. All parties were shamed, but the one in power suffered most.'],
    ],
    fits: 'In the 2010 election a microphone caught him calling a voter a “bigoted woman”, and he had to go back and say sorry. Nobody won a majority. The Liberal Democrats chose the Conservatives, and Labour was out for 14 years. The cost of the crash shaped everything that the next governments did.',
    events: [['2008', 'The government bails out the banks'], ['2009', 'A scandal over MPs’ expenses'], ['2010', 'The election leaves nobody with a majority, and he resigns']],
  },
  'cameron-1': {
    from: '11 May 2010', to: '13 July 2016', before: 'Leader of the Opposition',
    text: 'David Cameron was a Conservative, the son of a stockbroker, and went to Eton. He became prime minister in 2010 at 43, and is remembered for the vote that took Britain out of the European Union.',
    stories: [
      ['He shares power with the Liberal Democrats', 'Cameron hadn’t won a majority, and made a deal with the Liberal Democrats and their leader, Nick Clegg. Their government cut spending on councils, benefits and the police for years, to bring down the debt left by the banking crash. It was called austerity. The Liberal Democrats had promised not to raise student fees, and helped to treble them.'],
      ['Votes on Scotland and on Europe', 'In September 2014 Scotland voted by 55 per cent to 45 to stay in the United Kingdom. To quiet his own party, he had also promised a vote on Europe. In 2015 he unexpectedly won a majority, and had to hold it. On 23 June 2016, 52 per cent voted to leave. He resigned the next morning.'],
    ],
    fits: 'Cameron had made the Conservatives friendlier to gay people and to women, and made same-sex marriage legal in 2013. But he had thought that he’d win the vote on Europe, and had made no plan for losing. His five Conservative successors spent most of their time on what came of it. He came back in 2023 as Foreign Secretary for some months.',
    events: [['2012', 'The London Olympics'], ['2013', 'Same-sex marriage is made law in England and Wales'], ['2014', 'Scotland votes to stay in the United Kingdom'], ['2016', 'Britain votes to leave the European Union, and he resigns']],
  },
  'may-1': {
    from: '13 July 2016', to: '24 July 2019', before: 'Home Secretary',
    text: 'Theresa May was a Conservative, a vicar’s daughter, and the second woman to be prime minister. She had to take Britain out of the European Union, though she had voted to stay.',
    stories: [
      ['She loses her majority', 'Nobody had agreed what leaving should look like. In March 2017 she sent the official letter that started two years of talks. Then she called an early election, expecting a landslide. She campaigned badly, and lost her majority. She had to pay for the support of the Democratic Unionists, a party from Northern Ireland.'],
      ['The Grenfell Tower fire', 'Six days later, on 14 June 2017, fire raced up the outside of Grenfell Tower, a block of flats in London, and killed 72 people. She was criticised for not meeting the families.'],
      ['Parliament rejects her plan three times', 'The hardest question was how to avoid a border with checks between Northern Ireland and the Republic. Her answer kept the whole country close to European rules for a time. In January 2019 the Commons turned it down by 230 votes, the biggest defeat a government has ever had. It lost twice more.'],
    ],
    fits: 'In May 2019 she announced that she was going, and her voice broke as she spoke of serving “the country I love”. Boris Johnson, who had resigned from her Cabinet over the plan, took over. Her government also made it law to cut greenhouse gases to net zero by 2050.',
    events: [['2017', 'Tells the EU that Britain is leaving, then loses her majority'], ['2017', 'The Grenfell Tower fire kills 72 people'], ['2019', 'Her deal is rejected three times, and she resigns in tears']],
  },
  'johnson-1': {
    from: '24 July 2019', to: '6 September 2022', before: 'Foreign Secretary, until the year before',
    text: 'Boris Johnson was a Conservative, a journalist and a former Mayor of London with untidy hair. He had led the campaign to leave the European Union. He took Britain out, and was in charge during Covid.',
    stories: [
      ['Britain leaves the European Union', 'Johnson came in with no majority in July 2019. He sent Parliament home for five weeks, and the Supreme Court ruled that it was against the law. In December he called an election, and won by 80 seats, taking many that had been Labour for generations. Britain left on 31 January 2020.'],
      ['Covid', 'Two months later he told everyone to stay at home. In April he was in intensive care with the virus himself. More than 200,000 people in the UK died with it. Critics said that he had locked down too late, and supporters that the country had been one of the first to vaccinate.'],
      ['Parties in Downing Street', 'Then it came out that there had been parties in Downing Street while people weren’t allowed to see dying relations. The police fined him, the first prime minister found to have broken the law in office. In July 2022 more than 50 ministers and aides resigned in two days.'],
    ],
    fits: 'Johnson’s last days in the job were spent on support for Ukraine, which Russia had invaded that February, and he was popular there. A committee later found that he had misled Parliament, and he left it in 2023. His party’s members chose Liz Truss to follow him.',
    events: [['2019', 'Wins an 80-seat majority'], ['2020', 'Britain leaves the EU. The first lockdown begins, and he is in intensive care'], ['2022', 'Is fined for breaking lockdown rules. More than 50 ministers and aides resign, and so does he']],
  },
  'truss-1': {
    from: '6 September 2022', to: '25 October 2022', before: 'Foreign Secretary',
    text: 'Liz Truss was a Conservative, and prime minister for 49 days in 2022, the shortest time of anyone. She had grown up in a left-wing family and joined the Conservatives in her twenties.',
    stories: [
      ['The queen dies two days after she starts', 'On 6 September she flew to Balmoral, in Scotland, to be appointed by Elizabeth II. It was the last thing that the queen did in public. She died two days later, after 70 years on the throne, and politics stopped for the funeral.'],
      ['The budget that made the pound fall', 'On 23 September her Chancellor, Kwasi Kwarteng, announced £45 billion of tax cuts, to be paid for by borrowing, and wouldn’t say what experts thought of it. The pound fell to its lowest ever against the dollar. The cost of mortgages shot up, and the Bank of England had to step in to save pension funds. She sacked Kwarteng and dropped almost all of it.'],
    ],
    fits: 'A newspaper, the Daily Star, set up a camera on a lettuce to see whether it would last longer than she did. The lettuce won. She resigned on 20 October. The party that had always sold itself on being good with money lost that name, and Rishi Sunak, who had warned about her plans, took over.',
    events: [['2022', 'Elizabeth II dies'], ['2022', 'The mini-budget, and most of it dropped again'], ['2022', 'Leaves after 49 days, the shortest time ever']],
  },
  'sunak-1': {
    from: '25 October 2022', to: '5 July 2024', before: 'Chancellor of the Exchequer, until that July',
    text: 'Rishi Sunak was a Conservative, and the first British Asian and the first Hindu to be prime minister. His parents, a doctor and a pharmacist, had come from east Africa. He had been a banker, and was 42.',
    stories: [
      ['How he became prime minister', 'Sunak had made his name as Chancellor in the pandemic, when the government paid the wages of millions of people through furlough. His resignation helped to bring down Boris Johnson. He lost to Liz Truss in the summer of 2022, and by October he was the only one left standing.'],
      ['His promises on prices, hospitals and boats', 'Sunak promised to halve inflation, which had been over 10 per cent, and it did come down. Waiting lists for hospitals went up. He tried to send people who had crossed the Channel in small boats to Rwanda, and the Supreme Court stopped it. In 2023 he cancelled the northern half of HS2, the new railway, at a meeting in Manchester, where it would have gone.'],
    ],
    fits: 'In May 2024 he called an early election, standing in Downing Street in pouring rain. After 14 years, five prime ministers and Brexit, voters had had enough. The Conservatives won 121 seats, the fewest in their history, and Keir Starmer’s Labour came in.',
    events: [['2023', 'Charles III is crowned'], ['2023', 'Cancels the northern part of the HS2 railway'], ['2024', 'Calls an early election in the rain, and the Conservatives have their worst result ever']],
  },
  'starmer-1': {
    from: '5 July 2024', to: '20 July 2026', before: 'Leader of the Opposition',
    text: 'Keir Starmer was a Labour prime minister, a lawyer who had been the head of the public prosecution service. His father was a toolmaker, and he was named after Keir Hardie, the first Labour member of Parliament.',
    stories: [
      ['A big win, then riots', 'Starmer had taken over a beaten party in 2020 and moved it to the centre. In July 2024 he won 411 seats, though with only about a third of the votes. Later that month three girls were murdered at a dance class in Southport. False stories about the killer spread online, and there were riots in towns across England.'],
      ['A change of mind on winter fuel, and new trade deals', 'Starmer’s government took a winter fuel payment away from most pensioners, then gave it back to many of them. He made trade deals with India, the European Union and the United States in 2025. In September that year Britain recognised Palestine as a state.'],
    ],
    fits: 'Starmer had promised calm after years of drama, and didn’t get it. Labour was losing voters on one side to Reform UK and on the other to the Greens. After heavy losses in the local elections of May 2026, he announced in June that he was resigning. Andy Burnham took over in July.',
    events: [['2024', 'Wins the election. Riots follow a knife attack in Southport'], ['2025', 'Trade deals with India, the EU and the United States'], ['2025', 'Britain recognises the state of Palestine'], ['2026', 'Announces in June that he is resigning']],
  },
  'burnham-1': {
    from: '20 July 2026', before: 'Mayor of Greater Manchester',
    text: 'Andy Burnham is the Labour prime minister. He was born in Lancashire, was a minister under Gordon Brown, and had been the Mayor of Greater Manchester since 2017.',
    stories: [
      ['Why he was called the King of the North', 'Burnham had tried to be Labour leader in 2010 and 2015 and lost both times. As mayor he brought the buses back under public control. In 2020 he stood in the street in Manchester and argued with Boris Johnson’s government over money for his city in the Covid lockdowns, and people began to call him the King of the North.'],
      ['How he became prime minister', 'A prime minister has to be in Parliament, and he had left it. In June 2026 he won a by-election in Makerfield, and Keir Starmer announced the same month that he was going. Nobody stood against him to be the leader, and he became prime minister in July.'],
    ],
    fits: 'Burnham is the third prime minister since the 2019 election to take over between elections, after Truss and Sunak. Labour doesn’t have to face the voters again until 2029.',
    events: [['2026', 'Wins the Makerfield by-election in June'], ['2026', 'Becomes prime minister in July']],
  },
};
