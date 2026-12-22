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
//   clue    what they're known for, shown under the dates; never gives the name away
//   house   only where it differs from the page's house, shown before the clue
// A gap entry ({ gap: true }) is a period with no monarch, shown as a note between the boxes.

export const PAGES = [
  {
    id: 'wessex', title: 'Wessex', years: '871–1016', colour: 'blue',
    about: 'The West Saxon kings fight off the Vikings and forge one English kingdom.',
    entries: [
      { id: 'alfred', name: 'Alfred the Great', reign: '871–899', clue: 'Held off the Vikings; legend says he burned the cakes', forms: ['Alfred the Great', 'Alfred', 'Ælfred'] },
      { id: 'edward-elder', name: 'Edward the Elder', reign: '899–924', clue: 'Son of the previous king; won back the Danelaw south of the Humber', forms: ['Edward the Elder'] },
      { id: 'athelstan', name: 'Æthelstan', reign: '924–939', clue: 'First king of all England; victor at Brunanburh', forms: ['Æthelstan', 'Athelstan', 'Ethelstan', 'Æthelstan the Glorious'] },
      { id: 'edmund-1', name: 'Edmund I', reign: '939–946', clue: 'Stabbed to death at a feast by an exiled thief', forms: ['Edmund I', 'Edmund the Magnificent', 'Edmund the Elder', 'Edmund the Just'] },
      { id: 'eadred', name: 'Eadred', reign: '946–955', clue: 'Drove out Erik Bloodaxe, ending the Viking kingdom of York', forms: ['Eadred', 'Edred'] },
      { id: 'eadwig', name: 'Eadwig', reign: '955–959', clue: 'Said to have left his coronation feast for two women', forms: ['Eadwig', 'Edwy', 'Edwig', 'Eadwig All-Fair', 'Edwy the Fair'] },
      { id: 'edgar', name: 'Edgar the Peaceful', reign: '959–975', clue: 'Crowned at Bath; rowed on the Dee by a crew of kings', forms: ['Edgar the Peaceful', 'Edgar', 'Edgar the Peaceable', 'Edgar I'] },
      { id: 'edward-martyr', name: 'Edward the Martyr', reign: '975–978', clue: 'Murdered at Corfe Castle as a teenager', forms: ['Edward the Martyr'] },
      { id: 'aethelred-2', name: 'Æthelred the Unready', reign: '978–1013, 1014–1016', clue: 'Paid the Danes off with Danegeld; his nickname means “badly advised”',
        forms: ['Æthelred the Unready', 'Æthelred II', 'Æthelred', 'Ethelred the Unready', 'Ethelred II', 'Ethelred'] },
    ],
  },
  {
    id: 'danes-saxons', title: 'Danes and Saxons', years: '1013–1066', colour: 'red',
    about: 'Danish conquest, a Saxon return, and the road to 1066.',
    entries: [
      { id: 'sweyn', name: 'Sweyn Forkbeard', reign: '1013–1014', clue: 'Danish king who conquered England, then died within weeks', house: 'Denmark',
        forms: ['Sweyn Forkbeard', 'Sweyn', 'Swein', 'Svein', 'Sven', 'Sweyn I', 'Swein Forkbeard', 'Sven Forkbeard'] },
      { id: 'edmund-2', name: 'Edmund II Ironside', reign: '1016', clue: 'Fought the Danes to a draw and split the kingdom; dead within months', house: 'Wessex', forms: ['Edmund II', 'Edmund Ironside', 'Edmund II Ironside'] },
      { id: 'cnut', name: 'Cnut', reign: '1016–1035', clue: 'Ruled England, Denmark and Norway; told the tide to turn back', house: 'Denmark', forms: ['Cnut', 'Canute', 'Knut', 'Cnut the Great', 'Canute the Great'] },
      { id: 'harold-1', name: 'Harold I Harefoot', reign: '1035–1040', clue: 'Nicknamed for his speed; his half-brother had his body dug up', house: 'Denmark', forms: ['Harold I', 'Harold Harefoot', 'Harold I Harefoot'] },
      { id: 'harthacnut', name: 'Harthacnut', reign: '1040–1042', clue: 'Collapsed and died while drinking at a wedding feast', house: 'Denmark', forms: ['Harthacnut', 'Hardicanute', 'Harthacanute', 'Hardecanute', 'Hardacnut'] },
      { id: 'edward-confessor', name: 'Edward the Confessor', reign: '1042–1066', clue: 'Pious king who built Westminster Abbey', house: 'Wessex', forms: ['Edward the Confessor', 'Saint Edward the Confessor'] },
      { id: 'harold-2', name: 'Harold II', reign: '1066', clue: 'Killed at Hastings, by legend with an arrow in the eye', house: 'Godwin', forms: ['Harold II', 'Harold Godwinson', 'Harold Godwineson'] },
    ],
  },
  {
    id: 'normans', title: 'Normans', years: '1066–1154', colour: 'teal',
    about: 'The Conquest: castles, a great survey and a bitter civil war.',
    entries: [
      { id: 'william-1', name: 'William I', reign: '1066–1087', clue: 'Won at Hastings; ordered the Domesday Book', forms: ['William I', 'William the Conqueror', 'William the Bastard'] },
      { id: 'william-2', name: 'William II', reign: '1087–1100', clue: 'Shot dead by an arrow while hunting in the New Forest', forms: ['William II', 'William Rufus'] },
      { id: 'henry-1', name: 'Henry I', reign: '1100–1135', clue: 'His only legitimate son drowned in the White Ship', forms: ['Henry I', 'Henry Beauclerc'] },
      { id: 'stephen', name: 'Stephen (and Empress Matilda)', reign: '1135–1154', clue: 'Nineteen years of civil war with his cousin: “the Anarchy”', house: 'Blois', forms: ['Stephen', 'Stephen of Blois', 'King Stephen', 'Stephen and Matilda', 'Stephen and Empress Matilda'] },
    ],
  },
  {
    id: 'plantagenets', title: 'Plantagenets', years: '1154–1399', colour: 'yellow',
    about: 'An empire in France, crusades, the first parliaments and the Black Death.',
    entries: [
      { id: 'henry-2', name: 'Henry II', reign: '1154–1189', clue: 'His quarrel with Thomas Becket ended in murder at Canterbury', forms: ['Henry II', 'Henry Curtmantle'] },
      { id: 'richard-1', name: 'Richard I', reign: '1189–1199', clue: 'Crusader who spent barely six months of his reign in England', forms: ['Richard I', 'Richard the Lionheart', 'Richard the Lionhearted', 'Richard Coeur de Lion', 'Richard Lionheart'] },
      { id: 'john', name: 'John', reign: '1199–1216', clue: 'Sealed Magna Carta at Runnymede', forms: ['John', 'King John', 'John Lackland'] },
      { id: 'henry-3', name: 'Henry III', reign: '1216–1272', clue: 'Crowned at nine; faced Simon de Montfort’s rebellion', forms: ['Henry III'] },
      { id: 'edward-1', name: 'Edward I', reign: '1272–1307', clue: 'Conquered Wales; called “the Hammer of the Scots”', forms: ['Edward I', 'Edward Longshanks', 'Longshanks', 'Hammer of the Scots'] },
      { id: 'edward-2', name: 'Edward II', reign: '1307–1327', clue: 'Lost at Bannockburn; deposed by his wife and her lover', forms: ['Edward II', 'Edward of Caernarfon'] },
      { id: 'edward-3', name: 'Edward III', reign: '1327–1377', clue: 'Began the Hundred Years’ War; reigned through the Black Death', forms: ['Edward III'] },
      { id: 'richard-2', name: 'Richard II', reign: '1377–1399', clue: 'Faced the Peasants’ Revolt at 14; deposed by his cousin', forms: ['Richard II'] },
    ],
  },
  {
    id: 'lancaster', title: 'Lancaster', years: '1399–1461', colour: 'pink',
    about: 'A usurping house wins glory in France, then loses it all.',
    entries: [
      { id: 'henry-4', name: 'Henry IV', reign: '1399–1413', clue: 'Seized the crown from his cousin; faced Owain Glyndŵr’s revolt', forms: ['Henry IV', 'Henry Bolingbroke', 'Henry of Bolingbroke'] },
      { id: 'henry-5', name: 'Henry V', reign: '1413–1422', clue: 'Won at Agincourt in 1415', forms: ['Henry V'] },
      { id: 'henry-6', name: 'Henry VI', reign: '1422–1461, 1470–1471', clue: 'King as a baby; his breakdowns opened the Wars of the Roses', forms: ['Henry VI'] },
    ],
  },
  {
    id: 'york', title: 'York', years: '1461–1485', colour: 'orange',
    about: 'The Wars of the Roses: crowns won and lost on the battlefield.',
    entries: [
      { id: 'edward-4', name: 'Edward IV', reign: '1461–1470, 1471–1483', clue: 'Won the throne at Towton, lost it, then won it back', forms: ['Edward IV'] },
      { id: 'edward-5', name: 'Edward V', reign: '1483', clue: 'One of the Princes in the Tower', forms: ['Edward V'] },
      { id: 'richard-3', name: 'Richard III', reign: '1483–1485', clue: 'Killed at Bosworth; found under a Leicester car park in 2012', forms: ['Richard III'] },
    ],
  },
  {
    id: 'tudors', title: 'Tudors', years: '1485–1603', colour: 'green',
    about: 'The Reformation turns England Protestant, Catholic, then Protestant again.',
    entries: [
      { id: 'henry-7', name: 'Henry VII', reign: '1485–1509', clue: 'Won at Bosworth; united the warring roses by marriage', forms: ['Henry VII', 'Henry Tudor'] },
      { id: 'henry-8', name: 'Henry VIII', reign: '1509–1547', clue: 'Six wives and the break with Rome', forms: ['Henry VIII'] },
      { id: 'edward-6', name: 'Edward VI', reign: '1547–1553', clue: 'Boy king, the first raised a Protestant', forms: ['Edward VI'] },
      { id: 'jane', name: 'Lady Jane Grey', reign: '1553', clue: 'Queen for nine days, then executed', forms: ['Lady Jane Grey', 'Jane Grey', 'Jane', 'Queen Jane', 'Lady Jane'] },
      { id: 'mary-1', name: 'Mary I', reign: '1553–1558', clue: 'Burned nearly 300 Protestants; lost Calais', forms: ['Mary I', 'Mary Tudor', 'Bloody Mary'] },
      { id: 'elizabeth-1', name: 'Elizabeth I', reign: '1558–1603', clue: 'The “Virgin Queen”; saw off the Spanish Armada', forms: ['Elizabeth I', 'Good Queen Bess', 'Gloriana', 'The Virgin Queen'] },
    ],
  },
  {
    id: 'stuarts', title: 'Stuarts', years: '1603–1714', colour: 'lilac',
    about: 'Civil war, a republic, and a crown that answers to Parliament.',
    entries: [
      { id: 'james-1', name: 'James I', reign: '1603–1625', clue: 'Already king in Scotland; survived the Gunpowder Plot', forms: ['James I', 'James VI and I', 'James VI'] },
      { id: 'charles-1', name: 'Charles I', reign: '1625–1649', clue: 'Lost the Civil War and was beheaded', forms: ['Charles I'] },
      { gap: true, id: 'commonwealth', reign: '1649–1660', title: 'Commonwealth and Protectorate',
        text: 'No monarch. After the previous monarch was executed, England was a republic, ruled by Parliament and then by Oliver Cromwell and his son Richard as Lord Protector.' },
      { id: 'charles-2', name: 'Charles II', reign: '1660–1685', clue: '“The Merry Monarch”, restored after Cromwell; plague and the Great Fire', forms: ['Charles II', 'The Merry Monarch'] },
      { id: 'james-2', name: 'James II', reign: '1685–1688', clue: 'Catholic king driven out in the Glorious Revolution', forms: ['James II', 'James VII and II', 'James VII'] },
      { id: 'william-3', name: 'William III', reign: '1689–1702', clue: 'Dutch prince who invaded in 1688; won at the Boyne', forms: ['William III', 'William of Orange', 'William III of Orange', 'King Billy'] },
      { id: 'mary-2', name: 'Mary II', reign: '1689–1694', clue: 'Ruled jointly with her Dutch husband', forms: ['Mary II'] },
      { id: 'anne', name: 'Anne', reign: '1702–1714', clue: 'The Acts of Union made Great Britain; outlived all her children', forms: ['Anne', 'Queen Anne'] },
    ],
  },
  {
    id: 'hanover', title: 'Hanoverians', years: '1714–1901', colour: 'sand',
    about: 'German-born kings, the rise of prime ministers, and empire at its height.',
    entries: [
      { id: 'george-1', name: 'George I', reign: '1714–1727', clue: 'German-born; Walpole became the first prime minister', forms: ['George I'] },
      { id: 'george-2', name: 'George II', reign: '1727–1760', clue: 'The last king to lead an army into battle', forms: ['George II'] },
      { id: 'george-3', name: 'George III', reign: '1760–1820', clue: 'Lost the American colonies; long bouts of mental illness', forms: ['George III', 'Farmer George'] },
      { id: 'george-4', name: 'George IV', reign: '1820–1830', clue: 'Ruled for his father as Prince Regent; built the Brighton Pavilion', forms: ['George IV'] },
      { id: 'william-4', name: 'William IV', reign: '1830–1837', clue: '“The Sailor King”; the Great Reform Act passed', forms: ['William IV', 'The Sailor King'] },
      { id: 'victoria', name: 'Victoria', reign: '1837–1901', clue: 'Reigned 63 years; Empress of India', forms: ['Victoria', 'Queen Victoria'] },
    ],
  },
  {
    id: 'windsor', title: 'Saxe-Coburg and Windsor', years: '1901–present day', colour: 'slate',
    about: 'Two world wars, the end of empire and a modern monarchy.',
    entries: [
      { id: 'edward-7', name: 'Edward VII', reign: '1901–1910', clue: 'Waited 59 years as heir; the Entente Cordiale with France', house: 'Saxe-Coburg and Gotha', forms: ['Edward VII'] },
      { id: 'george-5', name: 'George V', reign: '1910–1936', clue: 'Changed the royal family’s German name in the First World War', house: 'Windsor from 1917', forms: ['George V'] },
      { id: 'edward-8', name: 'Edward VIII', reign: '1936', clue: 'Gave up the throne to marry Wallis Simpson', forms: ['Edward VIII'] },
      { id: 'george-6', name: 'George VI', reign: '1936–1952', clue: 'Overcame a stammer to lead Britain through the Second World War', forms: ['George VI'] },
      { id: 'elizabeth-2', name: 'Elizabeth II', reign: '1952–2022', clue: 'The longest reign in British history: 70 years', forms: ['Elizabeth II'] },
      { id: 'charles-3', name: 'Charles III', reign: '2022–', clue: 'The longest-serving heir; crowned in 2023', forms: ['Charles III'] },
    ],
  },
];

/** Every monarch in order, each with the page it sits on. */
export const MONARCHS = PAGES.flatMap(page => page.entries.filter(e => !e.gap).map(m => ({ ...m, page: page.id })));
