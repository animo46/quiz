// Monarchs of Scotland, from Kenneth MacAlpin (Cináed mac Ailpín) to the Union of the Crowns in 1603.
// Early reign dates are traditional and in places disputed; the disputed reigns of Eochaid (with Giric)
// and Amlaíb (in the 970s) are left out, as most king lists do.
//
// The same format as the kings and queens of England (quizzes/monarchs/data.js):
//   id      stable key (used for saved state; never reuse or rename)
//   name    shown once answered
//   forms   accepted answers. Regnal numbers can be typed as Roman or ordinary numerals, and a form
//           numbered I also accepts the name alone ("Robert" for Robert I).
//   reign   the dates shown as the clue
//   house   only where it differs from the page's house, shown under the dates
// A gap entry is a period with no monarch, shown as a note between the boxes.
// Donald III reigned twice, either side of Duncan II, so he has two boxes.

export const PAGES = [
  {
    id: 'alpin', title: 'House of Alpin', years: '843–1034', colour: 'blue',
    about: 'Picts and Scots united as the kingdom of Alba.',
    entries: [
      { id: 'kenneth-1', name: 'Kenneth I', reign: '843–858', forms: ['Kenneth I', 'Kenneth MacAlpin', 'Kenneth mac Alpin', 'Cinaed mac Ailpin', 'Cinaed I'] },
      { id: 'donald-1', name: 'Donald I', reign: '858–862', forms: ['Donald I', 'Domnall mac Ailpin'] },
      { id: 'constantine-1', name: 'Constantine I', reign: '862–877', forms: ['Constantine I', 'Causantin mac Cinaeda'] },
      { id: 'aed', name: 'Áed', reign: '877–878', forms: ['Áed', 'Aed', 'Aedh', 'Aodh', 'Hugh', 'Aed mac Cinaeda'] },
      { id: 'giric', name: 'Giric', reign: '878–889', forms: ['Giric', 'Grig', 'Gregory', 'Giric mac Dungail'] },
      { id: 'donald-2', name: 'Donald II', reign: '889–900', forms: ['Donald II', 'Domnall mac Causantin'] },
      { id: 'constantine-2', name: 'Constantine II', reign: '900–943', forms: ['Constantine II', 'Causantin mac Aeda'] },
      { id: 'malcolm-1', name: 'Malcolm I', reign: '943–954', forms: ['Malcolm I', 'Mael Coluim mac Domnaill'] },
      { id: 'indulf', name: 'Indulf', reign: '954–962', forms: ['Indulf', 'Ildulb', 'Illulb', 'Indulf the Aggressor'] },
      { id: 'dub', name: 'Dub', reign: '962–967', forms: ['Dub', 'Dubh', 'Duff', 'Dub mac Mail Choluim'] },
      { id: 'cuilen', name: 'Cuilén', reign: '967–971', forms: ['Cuilén', 'Cuilen', 'Culen', 'Colin', 'Cuilen Ring'] },
      { id: 'kenneth-2', name: 'Kenneth II', reign: '971–995', forms: ['Kenneth II', 'Cinaed mac Mail Choluim', 'Cinaed II'] },
      { id: 'constantine-3', name: 'Constantine III', reign: '995–997', forms: ['Constantine III', 'Causantin mac Cuilen'] },
      { id: 'kenneth-3', name: 'Kenneth III', reign: '997–1005', forms: ['Kenneth III', 'Cinaed mac Duib', 'Cinaed III'] },
      { id: 'malcolm-2', name: 'Malcolm II', reign: '1005–1034', forms: ['Malcolm II', 'Mael Coluim mac Cinaeda', 'Malcolm the Destroyer'] },
    ],
  },
  {
    id: 'dunkeld', title: 'House of Dunkeld', years: '1034–1286', colour: 'red',
    about: 'Macbeth, Malcolm Canmore and the medieval kingdom.',
    entries: [
      { id: 'duncan-1', name: 'Duncan I', reign: '1034–1040', forms: ['Duncan I', 'Donnchad mac Crinain'] },
      { id: 'macbeth', name: 'Macbeth', reign: '1040–1057', house: 'Moray', forms: ['Macbeth', 'Mac Bethad', 'MacBethad', 'Macbeth mac Findlaich'] },
      { id: 'lulach', name: 'Lulach', reign: '1057–1058', house: 'Moray', forms: ['Lulach', 'Lulach the Simple', 'Lulach the Fool'] },
      { id: 'malcolm-3', name: 'Malcolm III', reign: '1058–1093', forms: ['Malcolm III', 'Malcolm Canmore', 'Mael Coluim mac Donnchada'] },
      { id: 'donald-3', name: 'Donald III', reign: '1093–1094', forms: ['Donald III', 'Donald Bane', 'Donald Ban', 'Domnall Ban'] },
      { id: 'duncan-2', name: 'Duncan II', reign: '1094', forms: ['Duncan II', 'Donnchad mac Maile Choluim'] },
      { id: 'donald-3-again', name: 'Donald III', reign: '1094–1097', forms: ['Donald III', 'Donald Bane', 'Donald Ban', 'Domnall Ban'] },
      { id: 'edgar', name: 'Edgar', reign: '1097–1107', forms: ['Edgar', 'Edgar the Valiant', 'Edgar I'] },
      { id: 'alexander-1', name: 'Alexander I', reign: '1107–1124', forms: ['Alexander I', 'Alexander the Fierce'] },
      { id: 'david-1', name: 'David I', reign: '1124–1153', forms: ['David I', 'David the Saint'] },
      { id: 'malcolm-4', name: 'Malcolm IV', reign: '1153–1165', forms: ['Malcolm IV', 'Malcolm the Maiden'] },
      { id: 'william-1', name: 'William I', reign: '1165–1214', forms: ['William I', 'William the Lion'] },
      { id: 'alexander-2', name: 'Alexander II', reign: '1214–1249', forms: ['Alexander II'] },
      { id: 'alexander-3', name: 'Alexander III', reign: '1249–1286', forms: ['Alexander III'] },
    ],
  },
  {
    id: 'independence', title: 'The Wars of Independence', years: '1286–1371', colour: 'teal',
    about: 'A succession crisis, Edward I’s invasion, Wallace and Bruce.',
    entries: [
      { id: 'margaret', name: 'Margaret, Maid of Norway', reign: '1286–1290', house: 'Sverre (Norway)',
        forms: ['Margaret', 'Maid of Norway', 'Margaret Maid of Norway', 'Margaret of Norway', 'Margaret I'] },
      { gap: true, id: 'interregnum-1', reign: '1290–1292', title: 'First Interregnum', text: 'The Guardians of Scotland govern while Edward I judges between the claimants (the Great Cause).' },
      { id: 'john-balliol', name: 'John Balliol', reign: '1292–1296', house: 'Balliol',
        forms: ['John Balliol', 'John', 'Balliol', 'John I', 'Toom Tabard', 'King John'] },
      { gap: true, id: 'interregnum-2', reign: '1296–1306', title: 'Second Interregnum', text: 'Edward I rules Scotland directly; William Wallace leads the resistance.' },
      { id: 'robert-1', name: 'Robert I (the Bruce)', reign: '1306–1329', house: 'Bruce',
        forms: ['Robert I', 'Robert I (the Bruce)', 'Robert the Bruce', 'Robert Bruce', 'Bruce', 'Robert de Brus'] },
      { id: 'david-2', name: 'David II', reign: '1329–1371', house: 'Bruce', forms: ['David II', 'David Bruce'] },
    ],
  },
  {
    id: 'stewart', title: 'House of Stewart', years: '1371–1625', colour: 'yellow',
    about: 'Five Jameses, Mary Queen of Scots and the Union of the Crowns.',
    entries: [
      { id: 'robert-2', name: 'Robert II', reign: '1371–1390', forms: ['Robert II', 'Robert the Steward'] },
      { id: 'robert-3', name: 'Robert III', reign: '1390–1406', forms: ['Robert III'] },
      { id: 'james-1', name: 'James I', reign: '1406–1437', forms: ['James I'] },
      { id: 'james-2', name: 'James II', reign: '1437–1460', forms: ['James II', 'Fiery Face'] },
      { id: 'james-3', name: 'James III', reign: '1460–1488', forms: ['James III'] },
      { id: 'james-4', name: 'James IV', reign: '1488–1513', forms: ['James IV'] },
      { id: 'james-5', name: 'James V', reign: '1513–1542', forms: ['James V'] },
      { id: 'mary', name: 'Mary, Queen of Scots', reign: '1542–1567', forms: ['Mary', 'Mary Queen of Scots', 'Mary I', 'Mary Stuart', 'Mary Stewart'] },
      { id: 'james-6', name: 'James VI', reign: '1567–1625', forms: ['James VI', 'James VI and I'] },
    ],
  },
];

export const MONARCHS = PAGES.flatMap(page => page.entries.filter(e => !e.gap).map(m => ({ ...m, page: page.id })));
