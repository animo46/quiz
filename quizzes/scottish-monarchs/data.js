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
//   clue    what they're known for, shown under the dates; never gives the name away
//   house   only where it differs from the page's house, shown before the clue
// A gap entry is a period with no monarch, shown as a note between the boxes.
// Donald III reigned twice, either side of Duncan II, so he has two boxes.

export const PAGES = [
  {
    id: 'alpin', title: 'House of Alpin', years: '843–1034', colour: 'blue',
    about: 'Picts and Scots unite as Alba; the crown passes between rival branches, often by murder.',
    entries: [
      { id: 'kenneth-1', name: 'Kenneth I', reign: '843–858', clue: 'First king of the united Picts and Scots', forms: ['Kenneth I', 'Kenneth MacAlpin', 'Kenneth mac Alpin', 'Cinaed mac Ailpin', 'Cinaed I'] },
      { id: 'donald-1', name: 'Donald I', reign: '858–862', clue: 'Brother of the founder; upheld the old Gaelic laws', forms: ['Donald I', 'Domnall mac Ailpin'] },
      { id: 'constantine-1', name: 'Constantine I', reign: '862–877', clue: 'Killed fighting Viking invaders', forms: ['Constantine I', 'Causantin mac Cinaeda'] },
      { id: 'aed', name: 'Áed', reign: '877–878', clue: 'Killed within a year, probably by his successor', forms: ['Áed', 'Aed', 'Aedh', 'Aodh', 'Hugh', 'Aed mac Cinaeda'] },
      { id: 'giric', name: 'Giric', reign: '878–889', clue: 'Later legend made him a conqueror of Ireland and England', forms: ['Giric', 'Grig', 'Gregory', 'Giric mac Dungail'] },
      { id: 'donald-2', name: 'Donald II', reign: '889–900', clue: 'The first to be called king of Alba', forms: ['Donald II', 'Domnall mac Causantin'] },
      { id: 'constantine-2', name: 'Constantine II', reign: '900–943', clue: 'Lost at Brunanburh, then retired to become a monk', forms: ['Constantine II', 'Causantin mac Aeda'] },
      { id: 'malcolm-1', name: 'Malcolm I', reign: '943–954', clue: 'Given Cumbria by England’s King Edmund in 945', forms: ['Malcolm I', 'Mael Coluim mac Domnaill'] },
      { id: 'indulf', name: 'Indulf', reign: '954–962', clue: 'Took Edinburgh from the Northumbrians', forms: ['Indulf', 'Ildulb', 'Illulb', 'Indulf the Aggressor'] },
      { id: 'dub', name: 'Dub', reign: '962–967', clue: 'Murdered at Forres; legend says the sun hid until his body was found', forms: ['Dub', 'Dubh', 'Duff', 'Dub mac Mail Choluim'] },
      { id: 'cuilen', name: 'Cuilén', reign: '967–971', clue: 'Killed by Britons of Strathclyde for abducting a princess', forms: ['Cuilén', 'Cuilen', 'Culen', 'Colin', 'Cuilen Ring'] },
      { id: 'kenneth-2', name: 'Kenneth II', reign: '971–995', clue: 'Murdered, legend says, by a booby-trapped statue', forms: ['Kenneth II', 'Cinaed mac Mail Choluim', 'Cinaed II'] },
      { id: 'constantine-3', name: 'Constantine III', reign: '995–997', clue: 'Known as “the Bald”; killed in battle after two years', forms: ['Constantine III', 'Causantin mac Cuilen'] },
      { id: 'kenneth-3', name: 'Kenneth III', reign: '997–1005', clue: 'Killed at Monzievaird by his successor', forms: ['Kenneth III', 'Cinaed mac Duib', 'Cinaed III'] },
      { id: 'malcolm-2', name: 'Malcolm II', reign: '1005–1034', clue: 'Won Lothian at the Battle of Carham', forms: ['Malcolm II', 'Mael Coluim mac Cinaeda', 'Malcolm the Destroyer'] },
    ],
  },
  {
    id: 'dunkeld', title: 'House of Dunkeld', years: '1034–1286', colour: 'red',
    about: 'Feuds with Moray, then Norman-style reform: burghs, abbeys and the first coins.',
    entries: [
      { id: 'duncan-1', name: 'Duncan I', reign: '1034–1040', clue: 'Young king killed in battle by his rival from Moray', forms: ['Duncan I', 'Donnchad mac Crinain'] },
      { id: 'macbeth', name: 'Macbeth', reign: '1040–1057', clue: 'Went on pilgrimage to Rome; Shakespeare made him a villain', house: 'Moray', forms: ['Macbeth', 'Mac Bethad', 'MacBethad', 'Macbeth mac Findlaich'] },
      { id: 'lulach', name: 'Lulach', reign: '1057–1058', clue: 'Stepson of the previous king; ruled only months, nicknamed “the Simple”', house: 'Moray', forms: ['Lulach', 'Lulach the Simple', 'Lulach the Fool'] },
      { id: 'malcolm-3', name: 'Malcolm III', reign: '1058–1093', clue: '“Great Chief”; married the saintly Margaret', forms: ['Malcolm III', 'Malcolm Canmore', 'Mael Coluim mac Donnchada'] },
      { id: 'donald-3', name: 'Donald III', reign: '1093–1094', clue: 'Seized the throne when his brother died, and drove out the English', forms: ['Donald III', 'Donald Bane', 'Donald Ban', 'Domnall Ban'] },
      { id: 'duncan-2', name: 'Duncan II', reign: '1094', clue: 'Raised as a hostage at the Norman court; killed within months', forms: ['Duncan II', 'Donnchad mac Maile Choluim'] },
      { id: 'donald-3-again', name: 'Donald III', reign: '1094–1097', clue: 'Restored after his nephew’s murder; later blinded and deposed', forms: ['Donald III', 'Donald Bane', 'Donald Ban', 'Domnall Ban'] },
      { id: 'edgar', name: 'Edgar', reign: '1097–1107', clue: 'Took the throne with English help; gave the Western Isles to Norway', forms: ['Edgar', 'Edgar the Valiant', 'Edgar I'] },
      { id: 'alexander-1', name: 'Alexander I', reign: '1107–1124', clue: '“The Fierce”; founded the priory at Scone', forms: ['Alexander I', 'Alexander the Fierce'] },
      { id: 'david-1', name: 'David I', reign: '1124–1153', clue: 'Founded burghs and abbeys, and struck Scotland’s first coins', forms: ['David I', 'David the Saint'] },
      { id: 'malcolm-4', name: 'Malcolm IV', reign: '1153–1165', clue: 'Crowned at 12; nicknamed “the Maiden” for his piety', forms: ['Malcolm IV', 'Malcolm the Maiden'] },
      { id: 'william-1', name: 'William I', reign: '1165–1214', clue: 'Captured at Alnwick and made to accept English overlordship', forms: ['William I', 'William the Lion'] },
      { id: 'alexander-2', name: 'Alexander II', reign: '1214–1249', clue: 'Fixed the border with England in the Treaty of York', forms: ['Alexander II'] },
      { id: 'alexander-3', name: 'Alexander III', reign: '1249–1286', clue: 'Beat Norway at Largs; died in a fall from his horse', forms: ['Alexander III'] },
    ],
  },
  {
    id: 'independence', title: 'The Wars of Independence', years: '1286–1371', colour: 'teal',
    about: 'A child queen dies with no heir, England invades, and Scotland fights back.',
    entries: [
      { id: 'margaret', name: 'Margaret, Maid of Norway', reign: '1286–1290', clue: 'Child queen who died in Orkney before she was crowned', house: 'Sverre (Norway)',
        forms: ['Margaret', 'Maid of Norway', 'Margaret Maid of Norway', 'Margaret of Norway', 'Margaret I'] },
      { gap: true, id: 'interregnum-1', reign: '1290–1292', title: 'First Interregnum', text: 'The Guardians of Scotland govern while Edward I judges between the claimants (the Great Cause).' },
      { id: 'john-balliol', name: 'John Balliol', reign: '1292–1296', clue: 'Chosen by Edward I, then forced to give up his crown', house: 'Balliol',
        forms: ['John Balliol', 'John', 'Balliol', 'John I', 'Toom Tabard', 'King John'] },
      { gap: true, id: 'interregnum-2', reign: '1296–1306', title: 'Second Interregnum', text: 'Edward I rules Scotland directly; William Wallace leads the resistance.' },
      { id: 'robert-1', name: 'Robert I (the Bruce)', reign: '1306–1329', clue: 'Victor at Bannockburn in 1314', house: 'Bruce',
        forms: ['Robert I', 'Robert I (the Bruce)', 'Robert the Bruce', 'Robert Bruce', 'Bruce', 'Robert de Brus'] },
      { id: 'david-2', name: 'David II', reign: '1329–1371', clue: 'Crowned at five; captured at Neville’s Cross and held 11 years', house: 'Bruce', forms: ['David II', 'David Bruce'] },
    ],
  },
  {
    id: 'stewart', title: 'House of Stewart', years: '1371–1625', colour: 'yellow',
    about: 'The hereditary stewards take the throne: child kings, Renaissance courts and the Reformation.',
    entries: [
      { id: 'robert-2', name: 'Robert II', reign: '1371–1390', clue: 'First of a new dynasty; grandson of the victor of Bannockburn', forms: ['Robert II', 'Robert the Steward'] },
      { id: 'robert-3', name: 'Robert III', reign: '1390–1406', clue: 'Born John; called himself “the worst of kings”', forms: ['Robert III'] },
      { id: 'james-1', name: 'James I', reign: '1406–1437', clue: 'A prisoner in England for 18 years; murdered in a Perth drain', forms: ['James I'] },
      { id: 'james-2', name: 'James II', reign: '1437–1460', clue: 'Had a red birthmark; killed by his own exploding cannon', forms: ['James II', 'Fiery Face'] },
      { id: 'james-3', name: 'James III', reign: '1460–1488', clue: 'Gained Orkney and Shetland; killed after Sauchieburn', forms: ['James III'] },
      { id: 'james-4', name: 'James IV', reign: '1488–1513', clue: 'Renaissance king, killed at Flodden', forms: ['James IV'] },
      { id: 'james-5', name: 'James V', reign: '1513–1542', clue: 'Died after Solway Moss, days after his daughter’s birth', forms: ['James V'] },
      { id: 'mary', name: 'Mary, Queen of Scots', reign: '1542–1567', clue: 'Queen at six days old; executed on Elizabeth I’s orders', forms: ['Mary', 'Mary Queen of Scots', 'Mary I', 'Mary Stuart', 'Mary Stewart'] },
      { id: 'james-6', name: 'James VI', reign: '1567–1625', clue: 'Inherited England’s throne in 1603', forms: ['James VI', 'James VI and I'] },
    ],
  },
];

export const MONARCHS = PAGES.flatMap(page => page.entries.filter(e => !e.gap).map(m => ({ ...m, page: page.id })));
