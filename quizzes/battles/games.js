// Famous Battles: a dot for each battle on World Geography's maps, with the year and what happened as the clue. The
// page is the World Geography one (quizzes/map/map-quiz.js) with these games instead of its own.
//
// A battle: b(code, names, year, clue, [latitude, longitude], { wiki, callout }).
//   names    the shown name, then other accepted answers. "Battle of …" and "Siege of …" are always accepted too
//   wiki     the Wikipedia article, if it isn't "Battle of <name>"
//   callout  moves the dot a little way off in that direction, when it would sit on top of another

const b = (code, names, year, clue, at, { wiki, callout } = {}) => {
  const forms = names.split('|');
  return {
    code, name: forms[0], year, clue, at, detail: `${year}. ${clue}`, wiki: wiki || `Battle of ${forms[0].replace(/’/g, "'")}`,
    forms: forms.flatMap(f => [f, `Battle of ${f}`, `Siege of ${f}`]), ...(callout && { callout }),
  };
};

const EUROPE = [
  b('marathon', 'Marathon', '490 BC', 'Athens beats a Persian army that has landed on the coast; a runner is said to have taken the news home', [38.118, 23.978]),
  b('thermopylae', 'Thermopylae', '480 BC', 'Leonidas and 300 Spartans, with their allies, hold a pass against the Persians for three days', [38.797, 22.537]),
  b('cannae', 'Cannae', '216 BC', 'Hannibal surrounds a bigger Roman army and destroys it', [41.306, 16.132]),
  b('pharsalus', 'Pharsalus', '48 BC', 'Julius Caesar beats Pompey, who flees to Egypt', [39.29, 22.38]),
  b('actium', 'Actium', '31 BC', 'Octavian’s fleet beats Antony and Cleopatra', [38.95, 20.73]),
  b('teutoburg', 'Teutoburg Forest|Teutoburg|The Teutoburg Forest|Teutoburger Wald', 'AD 9', 'Germanic tribes under Arminius ambush and wipe out three Roman legions', [52.41, 8.13], { wiki: 'Battle of the Teutoburg Forest' }),
  b('tours', 'Tours|Poitiers', '732', 'Charles Martel turns back an army from Muslim Spain', [47.39, 0.69]),
  b('stamford-bridge', 'Stamford Bridge', '1066', 'Harold of England defeats Harald Hardrada of Norway, less than three weeks before losing his own crown', [53.99, -0.91]),
  b('hastings', 'Hastings', '1066', 'Harold of England is killed, and William of Normandy takes the throne', [50.91, 0.49]),
  b('bannockburn', 'Bannockburn', '1314', 'Robert the Bruce beats Edward II’s much bigger army', [56.09, -3.91]),
  b('crecy', 'Crécy', '1346', 'Edward III’s longbowmen cut down French knights; his son, the Black Prince, is sixteen', [50.25, 1.88], { callout: [-1, 0.6] }),
  b('kosovo', 'Kosovo|Kosovo Polje|Kosovo Field|Field of Blackbirds', '1389', 'Serbs fight the Ottomans, and both Prince Lazar and Sultan Murad die', [42.73, 21.12]),
  b('grunwald', 'Grunwald|Tannenberg|Žalgiris', '1410', 'Poland and Lithuania break the Teutonic Knights', [53.48, 20.12]),
  b('agincourt', 'Agincourt|Azincourt', '1415', 'Henry V’s archers win on St Crispin’s Day, in the mud', [50.46, 2.14]),
  b('orleans', 'Orléans', '1429', 'Joan of Arc arrives, and the English give up their siege nine days later', [47.9, 1.9], { wiki: 'Siege of Orléans (1428–1429)' }),
  b('constantinople', 'Constantinople|Istanbul|Fall of Constantinople', '1453', 'Sultan Mehmed II’s cannon break the walls, and the Byzantine Empire ends', [41.01, 28.98], { wiki: 'Fall of Constantinople' }),
  b('bosworth', 'Bosworth|Bosworth Field', '1485', 'Richard III is killed, and Henry Tudor becomes king', [52.59, -1.41], { wiki: 'Battle of Bosworth Field', callout: [-1, -0.4] }),
  b('flodden', 'Flodden|Flodden Field', '1513', 'James IV is the last king in Britain to die in battle', [55.627, -2.175]),
  b('lepanto', 'Lepanto', '1571', 'A Christian fleet of galleys beats the Ottomans; Cervantes is wounded', [38.2, 21.2]),
  b('naseby', 'Naseby', '1645', 'The New Model Army destroys Charles I’s main army', [52.4, -0.99]),
  b('vienna', 'Vienna|Wien', '1683', 'King John Sobieski’s cavalry charge down a hill to end an Ottoman siege', [48.2, 16.37]),
  b('boyne', 'The Boyne|Boyne|River Boyne', '1690', 'William of Orange beats James II, his father-in-law', [53.72, -6.42], { wiki: 'Battle of the Boyne' }),
  b('blenheim', 'Blenheim|Höchstädt|Second Höchstädt', '1704', 'The Duke of Marlborough saves Austria from the French; his palace is named after it', [48.64, 10.6]),
  b('poltava', 'Poltava', '1709', 'Peter the Great crushes Charles XII of Sweden', [49.63, 34.55]),
  b('culloden', 'Culloden|Culloden Moor', '1746', 'Bonnie Prince Charlie’s Jacobites are beaten in under an hour', [57.48, -4.09]),
  b('trafalgar', 'Trafalgar|Cape Trafalgar', '1805', 'Nelson defeats the French and Spanish fleets, and is shot', [36.2, -6.15]),
  b('austerlitz', 'Austerlitz|Slavkov', '1805', 'Napoleon beats the Russian and Austrian emperors, a year to the day after his own coronation', [49.13, 16.76]),
  b('borodino', 'Borodino', '1812', 'Napoleon’s bloodiest day, on the road to Moscow', [55.53, 35.82]),
  b('leipzig', 'Leipzig|The Nations|Battle of the Nations', '1813', 'Napoleon is beaten by Russia, Prussia, Austria and Sweden, and driven out of Germany', [51.34, 12.37]),
  b('waterloo', 'Waterloo', '1815', 'Wellington and Blücher end Napoleon’s Hundred Days', [50.68, 4.41]),
  b('balaclava', 'Balaclava|Balaklava', '1854', 'The Charge of the Light Brigade, into the Russian guns', [44.52, 33.6]),
  b('solferino', 'Solferino', '1859', 'France and Piedmont beat Austria; the suffering led to the founding of the Red Cross', [45.37, 10.57]),
  b('gallipoli', 'Gallipoli|Dardanelles|Anzac Cove|Çanakkale|Gallipoli campaign', '1915', 'Anzac, British and French troops land on a peninsula, and can’t get off the beaches', [40.24, 26.28], { wiki: 'Gallipoli campaign' }),
  b('verdun', 'Verdun', '1916', 'Ten months of shelling around French forts: “They shall not pass”', [49.21, 5.42]),
  b('jutland', 'Jutland|Skagerrak', '1916', 'Britain’s Grand Fleet meets the German High Seas Fleet', [56.7, 5.87]),
  b('somme', 'The Somme|Somme', '1916', 'Nearly 20,000 British soldiers die on the first day, and tanks are used for the first time', [50.02, 2.69], { wiki: 'Battle of the Somme', callout: [1, 0.5] }),
  b('dunkirk', 'Dunkirk|Dunkerque', '1940', 'Little ships help take more than 330,000 trapped soldiers off the beaches', [51.05, 2.38], { callout: [0.1, -1] }),
  b('stalingrad', 'Stalingrad|Volgograd', '1942 to 1943', 'House-to-house fighting on the Volga, until a German army is surrounded and gives up', [48.7, 44.51]),
  b('kursk', 'Kursk', '1943', 'Thousands of tanks meet in one of the biggest armoured battles ever', [51.73, 36.19]),
  b('monte-cassino', 'Monte Cassino|Cassino', '1944', 'Four attempts to take a hill south of Rome, and an abbey bombed to ruins', [41.49, 13.81]),
  b('normandy', 'Normandy|D-Day|Normandy landings|Invasion of Normandy|Omaha Beach', '1944', 'Allied troops come ashore on five beaches', [49.35, -0.75], { wiki: 'Normandy landings' }),
  b('arnhem', 'Arnhem|Market Garden|Operation Market Garden', '1944', 'British paratroopers try to hold “a bridge too far”', [51.98, 5.91]),
  b('bulge', 'The Bulge|Bulge|Ardennes|The Ardennes|Bastogne', '1944 to 1945', 'Germany’s last big attack in the west, through snowy forest', [50.0, 5.72], { wiki: 'Battle of the Bulge' }),
  b('berlin', 'Berlin', '1945', 'The Red Army fights its way to the Reichstag, and Hitler kills himself', [52.52, 13.405]),
];

const WORLD = [
  b('kadesh', 'Kadesh|Qadesh', 'About 1274 BC', 'Ramesses II and the Hittites clash with thousands of chariots; he claims a win', [34.56, 36.52]),
  b('gaugamela', 'Gaugamela|Arbela', '331 BC', 'Alexander the Great beats Darius III, and the Persian Empire is his', [36.36, 43.25]),
  b('zama', 'Zama', '202 BC', 'Scipio beats Hannibal, close to home', [36.3, 9.45]),
  b('red-cliffs', 'Red Cliffs|The Red Cliffs|Chibi', 'AD 208', 'Fire ships burn Cao Cao’s fleet on the Yangtze', [29.87, 113.62]),
  b('karbala', 'Karbala|Kerbala', '680', 'Husayn, the Prophet Muhammad’s grandson, is killed; Shia Muslims mourn him at Ashura', [32.62, 44.03]),
  b('manzikert', 'Manzikert|Malazgirt', '1071', 'Seljuk Turks capture the Byzantine emperor and open the way into Anatolia', [39.15, 42.54]),
  b('hattin', 'Hattin|The Horns of Hattin|Horns of Hattin', '1187', 'Saladin destroys the Crusaders’ army, and goes on to take Jerusalem', [32.8, 35.44]),
  b('tenochtitlan', 'Tenochtitlan|Mexico City|Fall of Tenochtitlan', '1521', 'Hernán Cortés and his allies take the Aztec capital', [19.43, -99.13], { wiki: 'Fall of Tenochtitlan' }),
  b('panipat', 'Panipat|First Battle of Panipat', '1526', 'Babur wins with guns against elephants, and founds the Mughal Empire', [29.39, 76.97], { wiki: 'First Battle of Panipat' }),
  b('cajamarca', 'Cajamarca', '1532', 'Pizarro and fewer than 200 men seize the Inca emperor Atahualpa', [-7.16, -78.51]),
  b('sekigahara', 'Sekigahara', '1600', 'Tokugawa Ieyasu wins control of Japan', [35.37, 136.46]),
  b('plassey', 'Plassey|Palashi', '1757', 'Robert Clive wins Bengal for the East India Company', [23.8, 88.25]),
  b('quebec', 'The Plains of Abraham|Plains of Abraham|Quebec|Quebec City|Heights of Abraham', '1759', 'Wolfe’s men climb the cliffs; he and Montcalm both die', [46.8, -71.22], { wiki: 'Battle of the Plains of Abraham' }),
  b('bunker-hill', 'Bunker Hill|Breed’s Hill', '1775', '“Don’t fire until you see the whites of their eyes”', [42.376, -71.061]),
  b('saratoga', 'Saratoga', '1777', 'A British army surrenders, and France joins the American side', [42.999, -73.637], { wiki: 'Battles of Saratoga' }),
  b('yorktown', 'Yorktown', '1781', 'Cornwallis surrenders to Washington: the last big battle of the American War of Independence', [37.24, -76.51], { wiki: 'Siege of Yorktown' }),
  b('nile', 'The Nile|Nile|Aboukir Bay|Abu Qir Bay', '1798', 'Nelson catches the French fleet at anchor in a bay, and strands Napoleon', [31.33, 30.07], { wiki: 'Battle of the Nile' }),
  b('new-orleans', 'New Orleans', '1815', 'Andrew Jackson beats the British, after the peace had been signed', [29.94, -89.99]),
  b('ayacucho', 'Ayacucho', '1824', 'Antonio José de Sucre ends Spanish rule in South America', [-13.04, -74.13]),
  b('alamo', 'The Alamo|Alamo|San Antonio', '1836', 'Davy Crockett and Jim Bowie die defending an old mission in Texas', [29.426, -98.486], { wiki: 'Battle of the Alamo' }),
  b('gettysburg', 'Gettysburg', '1863', 'Three days that turned the American Civil War; Lincoln later made a short speech there', [39.81, -77.23]),
  b('little-bighorn', 'Little Bighorn|The Little Bighorn|Greasy Grass|Custer’s Last Stand|Little Big Horn', '1876', 'Lakota and Cheyenne warriors wipe out General Custer and his men', [45.57, -107.43], { wiki: 'Battle of the Little Bighorn' }),
  b('isandlwana', 'Isandlwana|Isandhlwana', '1879', 'A Zulu army armed mostly with spears overruns a British camp', [-28.35, 30.65], { callout: [1, 0] }),
  b('rorkes-drift', 'Rorke’s Drift', '1879', 'About 150 British soldiers hold a mission station against thousands of Zulus; eleven get the Victoria Cross', [-28.36, 30.53], { callout: [-1, 0] }),
  b('adwa', 'Adwa|Adowa', '1896', 'Ethiopia beats Italy, and stays independent', [14.17, 38.9]),
  b('omdurman', 'Omdurman|Khartoum|Karari', '1898', 'Kitchener’s machine guns against the Mahdists; the young Winston Churchill charges with the cavalry', [15.74, 32.52]),
  b('tsushima', 'Tsushima|The Tsushima Strait|Tsushima Strait', '1905', 'Japan sinks a Russian fleet that has sailed halfway round the world', [34.57, 130.15]),
  b('pearl-harbor', 'Pearl Harbor|Pearl Harbour|Hawaii|Attack on Pearl Harbor', '1941', 'Japan’s surprise attack brings the United States into the Second World War', [21.36, -157.95], { wiki: 'Attack on Pearl Harbor' }),
  b('singapore', 'Singapore|Fall of Singapore', '1942', 'About 80,000 British, Australian and Indian troops surrender to a smaller Japanese army', [1.35, 103.82], { wiki: 'Fall of Singapore' }),
  b('midway', 'Midway|Midway Atoll|Midway Island', '1942', 'American planes sink four Japanese aircraft carriers', [28.2, -177.37]),
  b('el-alamein', 'El Alamein|Alamein|Second Battle of El Alamein', '1942', 'Montgomery’s Eighth Army beats Rommel in the desert', [30.83, 28.95], { wiki: 'Second Battle of El Alamein' }),
  b('guadalcanal', 'Guadalcanal|Solomon Islands', '1942 to 1943', 'American marines hold a jungle airfield for six months', [-9.45, 160.0], { wiki: 'Guadalcanal campaign' }),
  b('kohima', 'Kohima|Imphal', '1944', 'British and Indian troops stop Japan’s invasion of India, fighting across a tennis court', [25.67, 94.1]),
  b('leyte-gulf', 'Leyte Gulf|Leyte', '1944', 'The biggest naval battle of the Second World War, with the first kamikaze attacks', [10.6, 125.6]),
  b('iwo-jima', 'Iwo Jima|Iwo To', '1945', 'US Marines raise the flag on Mount Suribachi', [24.78, 141.32]),
  b('okinawa', 'Okinawa', '1945', 'The last big battle of the Pacific war, on an island south of Japan’s main ones', [26.4, 127.8]),
  b('inchon', 'Inchon|Incheon', '1950', 'General MacArthur lands behind North Korean lines', [37.47, 126.63]),
  b('dien-bien-phu', 'Dien Bien Phu|Điện Biên Phủ', '1954', 'The Viet Minh drag guns over the mountains and end French rule', [21.39, 103.02]),
  b('goose-green', 'Goose Green|Falklands|Falkland Islands|Darwin', '1982', 'British paratroopers win the first land battle of a South Atlantic war', [-51.82, -58.97]),
  b('mogadishu', 'Mogadishu|Black Hawk Down', '1993', 'Two American helicopters are shot down', [2.05, 45.34], { wiki: 'Battle of Mogadishu (1993)' }),
];

const base = { region: 'battles', section: 'battles', noun: 'battle', nouns: 'battles', kind: 'point' };
export const GAMES = [
  { ...base, id: 'battles-europe', map: 'europe', title: 'Europe', name: 'Famous Battles · Europe', items: EUROPE, learn: '../../learn/battles/' },
  { ...base, id: 'battles-world', map: 'world', title: 'Rest of the World', name: 'Famous Battles · Rest of the World', items: WORLD, learn: '../../learn/battles/#kadesh' },
];
export const SECTIONS = [{ id: 'battles', title: 'Famous Battles' }];
