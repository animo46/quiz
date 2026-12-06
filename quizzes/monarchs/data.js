// Monarchs of England (and, from 1707, Great Britain and the United Kingdom), from Alfred the Great.
// Alfred was King of Wessex (later "of the Anglo-Saxons"); he is included as the traditional start.
//
// The chronology is split into pages, roughly one per royal house. Each page lists its entries in order.
// A monarch entry:
//   id      stable key (used for saved state; never reuse or rename)
//   name    shown once answered, e.g. "Edward I"
//   forms   accepted answers. Regnal numbers can be typed as Roman or ordinary numerals ("Edward 1"),
//           and a form numbered I also accepts the name alone ("William" for William I; see match.js).
//   reign   the dates shown as the clue
//   house   only where it differs from the page's house, shown under the dates
// A gap entry ({ gap: true }) is a period with no monarch, shown as a note between the boxes.

export const PAGES = [
  {
    id: 'wessex', title: 'Wessex', years: '871–1016', colour: 'blue',
    entries: [
      { id: 'alfred', name: 'Alfred the Great', reign: '871–899', forms: ['Alfred the Great', 'Alfred', 'Ælfred'] },
      { id: 'edward-elder', name: 'Edward the Elder', reign: '899–924', forms: ['Edward the Elder'] },
      { id: 'athelstan', name: 'Æthelstan', reign: '924–939', forms: ['Æthelstan', 'Athelstan', 'Ethelstan', 'Æthelstan the Glorious'] },
      { id: 'edmund-1', name: 'Edmund I', reign: '939–946', forms: ['Edmund I', 'Edmund the Magnificent', 'Edmund the Elder', 'Edmund the Just'] },
      { id: 'eadred', name: 'Eadred', reign: '946–955', forms: ['Eadred', 'Edred'] },
      { id: 'eadwig', name: 'Eadwig', reign: '955–959', forms: ['Eadwig', 'Edwy', 'Edwig', 'Eadwig All-Fair', 'Edwy the Fair'] },
      { id: 'edgar', name: 'Edgar the Peaceful', reign: '959–975', forms: ['Edgar the Peaceful', 'Edgar', 'Edgar the Peaceable', 'Edgar I'] },
      { id: 'edward-martyr', name: 'Edward the Martyr', reign: '975–978', forms: ['Edward the Martyr'] },
      { id: 'aethelred-2', name: 'Æthelred the Unready', reign: '978–1013, 1014–1016',
        forms: ['Æthelred the Unready', 'Æthelred II', 'Æthelred', 'Ethelred the Unready', 'Ethelred II', 'Ethelred'] },
    ],
  },
  {
    id: 'danes-saxons', title: 'Danes and Saxons', years: '1013–1066', colour: 'red',
    entries: [
      { id: 'sweyn', name: 'Sweyn Forkbeard', reign: '1013–1014', house: 'Denmark',
        forms: ['Sweyn Forkbeard', 'Sweyn', 'Swein', 'Svein', 'Sven', 'Sweyn I', 'Swein Forkbeard', 'Sven Forkbeard'] },
      { id: 'edmund-2', name: 'Edmund II Ironside', reign: '1016', house: 'Wessex', forms: ['Edmund II', 'Edmund Ironside', 'Edmund II Ironside'] },
      { id: 'cnut', name: 'Cnut', reign: '1016–1035', house: 'Denmark', forms: ['Cnut', 'Canute', 'Knut', 'Cnut the Great', 'Canute the Great'] },
      { id: 'harold-1', name: 'Harold I Harefoot', reign: '1035–1040', house: 'Denmark', forms: ['Harold I', 'Harold Harefoot', 'Harold I Harefoot'] },
      { id: 'harthacnut', name: 'Harthacnut', reign: '1040–1042', house: 'Denmark', forms: ['Harthacnut', 'Hardicanute', 'Harthacanute', 'Hardecanute', 'Hardacnut'] },
      { id: 'edward-confessor', name: 'Edward the Confessor', reign: '1042–1066', house: 'Wessex', forms: ['Edward the Confessor', 'Saint Edward the Confessor'] },
      { id: 'harold-2', name: 'Harold II', reign: '1066', house: 'Godwin', forms: ['Harold II', 'Harold Godwinson', 'Harold Godwineson'] },
    ],
  },
  {
    id: 'normans', title: 'Normans', years: '1066–1154', colour: 'teal',
    entries: [
      { id: 'william-1', name: 'William I', reign: '1066–1087', forms: ['William I', 'William the Conqueror', 'William the Bastard'] },
      { id: 'william-2', name: 'William II', reign: '1087–1100', forms: ['William II', 'William Rufus'] },
      { id: 'henry-1', name: 'Henry I', reign: '1100–1135', forms: ['Henry I', 'Henry Beauclerc'] },
      { id: 'stephen', name: 'Stephen (and Empress Matilda)', reign: '1135–1154', house: 'Blois', forms: ['Stephen', 'Stephen of Blois', 'King Stephen'] },
    ],
  },
  {
    id: 'plantagenets', title: 'Plantagenets', years: '1154–1399', colour: 'yellow',
    entries: [
      { id: 'henry-2', name: 'Henry II', reign: '1154–1189', forms: ['Henry II', 'Henry Curtmantle'] },
      { id: 'richard-1', name: 'Richard I', reign: '1189–1199', forms: ['Richard I', 'Richard the Lionheart', 'Richard the Lionhearted', 'Richard Coeur de Lion', 'Richard Lionheart'] },
      { id: 'john', name: 'John', reign: '1199–1216', forms: ['John', 'King John', 'John Lackland'] },
      { id: 'henry-3', name: 'Henry III', reign: '1216–1272', forms: ['Henry III'] },
      { id: 'edward-1', name: 'Edward I', reign: '1272–1307', forms: ['Edward I', 'Edward Longshanks', 'Longshanks', 'Hammer of the Scots'] },
      { id: 'edward-2', name: 'Edward II', reign: '1307–1327', forms: ['Edward II', 'Edward of Caernarfon'] },
      { id: 'edward-3', name: 'Edward III', reign: '1327–1377', forms: ['Edward III'] },
      { id: 'richard-2', name: 'Richard II', reign: '1377–1399', forms: ['Richard II'] },
    ],
  },
  {
    id: 'lancaster', title: 'Lancaster', years: '1399–1461', colour: 'pink',
    entries: [
      { id: 'henry-4', name: 'Henry IV', reign: '1399–1413', forms: ['Henry IV', 'Henry Bolingbroke', 'Henry of Bolingbroke'] },
      { id: 'henry-5', name: 'Henry V', reign: '1413–1422', forms: ['Henry V'] },
      { id: 'henry-6', name: 'Henry VI', reign: '1422–1461, 1470–1471', forms: ['Henry VI'] },
    ],
  },
  {
    id: 'york', title: 'York', years: '1461–1485', colour: 'orange',
    entries: [
      { id: 'edward-4', name: 'Edward IV', reign: '1461–1470, 1471–1483', forms: ['Edward IV'] },
      { id: 'edward-5', name: 'Edward V', reign: '1483', forms: ['Edward V'] },
      { id: 'richard-3', name: 'Richard III', reign: '1483–1485', forms: ['Richard III'] },
    ],
  },
  {
    id: 'tudors', title: 'Tudors', years: '1485–1603', colour: 'green',
    entries: [
      { id: 'henry-7', name: 'Henry VII', reign: '1485–1509', forms: ['Henry VII', 'Henry Tudor'] },
      { id: 'henry-8', name: 'Henry VIII', reign: '1509–1547', forms: ['Henry VIII'] },
      { id: 'edward-6', name: 'Edward VI', reign: '1547–1553', forms: ['Edward VI'] },
      { id: 'jane', name: 'Lady Jane Grey', reign: '1553', forms: ['Lady Jane Grey', 'Jane Grey', 'Jane', 'Queen Jane', 'Lady Jane'] },
      { id: 'mary-1', name: 'Mary I', reign: '1553–1558', forms: ['Mary I', 'Mary Tudor', 'Bloody Mary'] },
      { id: 'elizabeth-1', name: 'Elizabeth I', reign: '1558–1603', forms: ['Elizabeth I', 'Good Queen Bess', 'Gloriana', 'The Virgin Queen'] },
    ],
  },
  {
    id: 'stuarts', title: 'Stuarts', years: '1603–1714', colour: 'lilac',
    entries: [
      { id: 'james-1', name: 'James I', reign: '1603–1625', forms: ['James I', 'James VI and I', 'James VI'] },
      { id: 'charles-1', name: 'Charles I', reign: '1625–1649', forms: ['Charles I'] },
      { gap: true, id: 'commonwealth', reign: '1649–1660', title: 'Commonwealth and Protectorate',
        text: 'No monarch. After the previous monarch was executed, England was a republic, ruled by Parliament and then by Oliver Cromwell and his son Richard as Lord Protector.' },
      { id: 'charles-2', name: 'Charles II', reign: '1660–1685', forms: ['Charles II', 'The Merry Monarch'] },
      { id: 'james-2', name: 'James II', reign: '1685–1688', forms: ['James II', 'James VII and II', 'James VII'] },
      { id: 'william-3', name: 'William III', reign: '1689–1702', forms: ['William III', 'William of Orange', 'William III of Orange', 'King Billy'] },
      { id: 'mary-2', name: 'Mary II', reign: '1689–1694', forms: ['Mary II'] },
      { id: 'anne', name: 'Anne', reign: '1702–1714', forms: ['Anne', 'Queen Anne'] },
    ],
  },
  {
    id: 'hanover', title: 'Hanoverians', years: '1714–1901', colour: 'sand',
    entries: [
      { id: 'george-1', name: 'George I', reign: '1714–1727', forms: ['George I'] },
      { id: 'george-2', name: 'George II', reign: '1727–1760', forms: ['George II'] },
      { id: 'george-3', name: 'George III', reign: '1760–1820', forms: ['George III', 'Farmer George'] },
      { id: 'george-4', name: 'George IV', reign: '1820–1830', forms: ['George IV'] },
      { id: 'william-4', name: 'William IV', reign: '1830–1837', forms: ['William IV', 'The Sailor King'] },
      { id: 'victoria', name: 'Victoria', reign: '1837–1901', forms: ['Victoria', 'Queen Victoria'] },
    ],
  },
  {
    id: 'windsor', title: 'Saxe-Coburg and Windsor', years: '1901–present day', colour: 'slate',
    entries: [
      { id: 'edward-7', name: 'Edward VII', reign: '1901–1910', house: 'Saxe-Coburg and Gotha', forms: ['Edward VII'] },
      { id: 'george-5', name: 'George V', reign: '1910–1936', house: 'Windsor from 1917', forms: ['George V'] },
      { id: 'edward-8', name: 'Edward VIII', reign: '1936', forms: ['Edward VIII'] },
      { id: 'george-6', name: 'George VI', reign: '1936–1952', forms: ['George VI'] },
      { id: 'elizabeth-2', name: 'Elizabeth II', reign: '1952–2022', forms: ['Elizabeth II'] },
      { id: 'charles-3', name: 'Charles III', reign: '2022–', forms: ['Charles III'] },
    ],
  },
];

/** Every monarch in order, each with the page it sits on. */
export const MONARCHS = PAGES.flatMap(page => page.entries.filter(e => !e.gap).map(m => ({ ...m, page: page.id })));
