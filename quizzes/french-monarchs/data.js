// Monarchs of France, from Hugh Capet (987) to Napoleon III (1870): the Capetians and their cadet
// branches, then the two Bonaparte emperors. Earlier Frankish (Merovingian and Carolingian) kings are left
// out, as is Louis XVII, who never reigned; Napoleon's Hundred Days (1815) are shown with his reign.
//
// The same format as the kings and queens of England (quizzes/monarchs/data.js). Names are shown in
// English; the French forms (Philippe, Henri, François, Jean) are accepted too. `clue` is the nickname
// and what they're known for, shown under the dates; never a nickname that is accepted on its own
// ("Sun King"), and never the name.

const fr = (en, frName) => [en, en.replace(/^\S+/, frName)];

export const PAGES = [
  {
    id: 'capetians', title: 'Capetians', years: '987–1328', colour: 'blue',
    about: 'From a small royal domain round Paris to the greatest power in Europe.',
    entries: [
      { id: 'hugh-capet', name: 'Hugh Capet', reign: '987–996', clue: 'Elected king by the nobles, founding an 800-year dynasty', forms: ['Hugh Capet', 'Hugues Capet', 'Hugh', 'Capet', 'Hugh I'] },
      { id: 'robert-2', name: 'Robert II', reign: '996–1031', clue: '“The Pious”; excommunicated for marrying his cousin', forms: ['Robert II', 'Robert the Pious', 'Robert le Pieux'] },
      { id: 'henry-1', name: 'Henry I', reign: '1031–1060', clue: 'Married a princess from Kyiv', forms: [...fr('Henry I', 'Henri')] },
      { id: 'philip-1', name: 'Philip I', reign: '1060–1108', clue: 'Excommunicated for leaving his wife; reigned 48 years', forms: [...fr('Philip I', 'Philippe')] },
      { id: 'louis-6', name: 'Louis VI', reign: '1108–1137', clue: '“The Fat”; built up royal power with Abbot Suger', forms: ['Louis VI', 'Louis the Fat', 'Louis le Gros'] },
      { id: 'louis-7', name: 'Louis VII', reign: '1137–1180', clue: '“The Young”; married Eleanor of Aquitaine and led the Second Crusade', forms: ['Louis VII', 'Louis the Young', 'Louis le Jeune'] },
      { id: 'philip-2', name: 'Philip II Augustus', reign: '1180–1223', clue: 'Took Normandy from England’s King John; won at Bouvines', forms: [...fr('Philip II', 'Philippe'), 'Philip II Augustus', 'Philip Augustus', 'Philippe Auguste'] },
      { id: 'louis-8', name: 'Louis VIII', reign: '1223–1226', clue: '“The Lion”; invaded England as a prince and was proclaimed king in London', forms: ['Louis VIII', 'Louis the Lion'] },
      { id: 'louis-9', name: 'Louis IX', reign: '1226–1270', clue: 'Canonised after dying on crusade at Tunis', forms: ['Louis IX', 'Saint Louis'] },
      { id: 'philip-3', name: 'Philip III', reign: '1270–1285', clue: '“The Bold”; died on a crusade against Aragon', forms: [...fr('Philip III', 'Philippe'), 'Philip the Bold'] },
      { id: 'philip-4', name: 'Philip IV', reign: '1285–1314', clue: '“The Fair”; destroyed the Knights Templar', forms: [...fr('Philip IV', 'Philippe'), 'Philip the Fair', 'Philippe le Bel'] },
      { id: 'louis-10', name: 'Louis X', reign: '1314–1316', clue: '“The Quarreller”; died of a chill after a game of tennis', forms: ['Louis X', 'Louis the Quarreller', 'Louis le Hutin'] },
      { id: 'john-1', name: 'John I', reign: '1316', clue: 'King from birth; lived just five days', forms: [...fr('John I', 'Jean'), 'John the Posthumous'] },
      { id: 'philip-5', name: 'Philip V', reign: '1316–1322', clue: '“The Tall”; women were barred from the throne to secure his crown', forms: [...fr('Philip V', 'Philippe'), 'Philip the Tall'] },
      { id: 'charles-4', name: 'Charles IV', reign: '1322–1328', clue: '“The Fair”; the last of the direct line', forms: ['Charles IV', 'Charles the Fair', 'Charles le Bel'] },
    ],
  },
  {
    id: 'valois', title: 'Valois', years: '1328–1589', colour: 'red',
    about: 'The Hundred Years’ War, Joan of Arc, the Renaissance and the Wars of Religion.',
    entries: [
      { id: 'philip-6', name: 'Philip VI', reign: '1328–1350', clue: '“The Fortunate”; first of a new branch; lost at Crécy', forms: [...fr('Philip VI', 'Philippe')] },
      { id: 'john-2', name: 'John II', reign: '1350–1364', clue: '“The Good”; captured at Poitiers and held in London', forms: [...fr('John II', 'Jean'), 'John the Good', 'Jean le Bon'] },
      { id: 'charles-5', name: 'Charles V', reign: '1364–1380', clue: '“The Wise”; won back most of the land lost to England', forms: ['Charles V', 'Charles the Wise'] },
      { id: 'charles-6', name: 'Charles VI', reign: '1380–1422', clue: '“The Mad”; believed he was made of glass', forms: ['Charles VI', 'Charles the Mad', 'Charles the Beloved'] },
      { id: 'charles-7', name: 'Charles VII', reign: '1422–1461', clue: '“The Victorious”; crowned at Reims thanks to Joan of Arc', forms: ['Charles VII', 'Charles the Victorious'] },
      { id: 'louis-11', name: 'Louis XI', reign: '1461–1483', clue: 'A cunning schemer who broke the power of Burgundy', forms: ['Louis XI', 'Louis the Prudent', 'the Universal Spider'] },
      { id: 'charles-8', name: 'Charles VIII', reign: '1483–1498', clue: '“The Affable”; invaded Italy; died after hitting his head on a doorway', forms: ['Charles VIII', 'Charles the Affable'] },
      { id: 'louis-12', name: 'Louis XII', reign: '1498–1515', clue: 'Won and lost Milan; married his predecessor’s widow', house: 'Valois-Orléans', forms: ['Louis XII', 'Father of the People'] },
      { id: 'francis-1', name: 'Francis I', reign: '1515–1547', clue: 'Patron of Leonardo; met Henry VIII at the Field of the Cloth of Gold', house: 'Valois-Angoulême', forms: [...fr('Francis I', 'François'), 'Francois I'] },
      { id: 'henry-2', name: 'Henry II', reign: '1547–1559', clue: 'Killed by a splinter from a lance while jousting', house: 'Valois-Angoulême', forms: [...fr('Henry II', 'Henri')] },
      { id: 'francis-2', name: 'Francis II', reign: '1559–1560', clue: 'Teenage husband of Mary, Queen of Scots; reigned 17 months', house: 'Valois-Angoulême', forms: [...fr('Francis II', 'François'), 'Francois II'] },
      { id: 'charles-9', name: 'Charles IX', reign: '1560–1574', clue: 'King at the St Bartholomew’s Day massacre', house: 'Valois-Angoulême', forms: ['Charles IX'] },
      { id: 'henry-3', name: 'Henry III', reign: '1574–1589', clue: 'The last of his line; stabbed by a monk', house: 'Valois-Angoulême', forms: [...fr('Henry III', 'Henri')] },
    ],
  },
  {
    id: 'bourbons', title: 'Bourbons', years: '1589–1792', colour: 'teal',
    about: 'Absolute monarchy, Versailles and the road to revolution.',
    entries: [
      { id: 'henry-4', name: 'Henry IV', reign: '1589–1610', clue: '“Paris is well worth a Mass”; the Edict of Nantes', forms: [...fr('Henry IV', 'Henri'), 'Good King Henry', 'Henry of Navarre', 'Henri de Navarre'] },
      { id: 'louis-13', name: 'Louis XIII', reign: '1610–1643', clue: '“The Just”; ruled with Cardinal Richelieu', forms: ['Louis XIII', 'Louis the Just'] },
      { id: 'louis-14', name: 'Louis XIV', reign: '1643–1715', clue: 'Built Versailles; reigned 72 years, the longest in European history', forms: ['Louis XIV', 'Sun King', 'Louis the Great', 'Roi Soleil'] },
      { id: 'louis-15', name: 'Louis XV', reign: '1715–1774', clue: '“The Beloved”; lost Canada and India; Madame de Pompadour', forms: ['Louis XV', 'Louis the Beloved'] },
      { id: 'louis-16', name: 'Louis XVI', reign: '1774–1792', clue: 'Married Marie Antoinette; guillotined in the Revolution', forms: ['Louis XVI', 'Louis Capet'] },
    ],
  },
  {
    id: 'empire-restoration', title: 'Empire and Restoration', years: '1792–1870', colour: 'yellow',
    about: 'Revolution, empire, the return of the Bourbons and a second empire.',
    entries: [
      { gap: true, id: 'first-republic', reign: '1792–1804', title: 'First Republic', text: 'The monarchy is abolished; the king is executed in 1793.' },
      { id: 'napoleon-1', name: 'Napoleon I', reign: '1804–1814, 1815', clue: 'Crowned himself emperor; defeated at Waterloo', house: 'Bonaparte', forms: ['Napoleon I', 'Napoleon Bonaparte', 'Bonaparte', 'Napoleon'] },
      { id: 'louis-18', name: 'Louis XVIII', reign: '1814–1815, 1815–1824', clue: 'Restored twice, either side of the Hundred Days', house: 'Bourbon', forms: ['Louis XVIII'] },
      { id: 'charles-10', name: 'Charles X', reign: '1824–1830', clue: 'Overthrown in the July Revolution of 1830', house: 'Bourbon', forms: ['Charles X'] },
      { id: 'louis-philippe', name: 'Louis Philippe I', reign: '1830–1848', clue: 'A middle-class “king of the French”, toppled in 1848', house: 'Orléans', forms: ['Louis Philippe I', 'Louis Philippe', 'the Citizen King'] },
      { gap: true, id: 'second-republic', reign: '1848–1852', title: 'Second Republic', text: 'Revolution again; the first emperor’s nephew is elected president, then makes himself emperor.' },
      { id: 'napoleon-3', name: 'Napoleon III', reign: '1852–1870', clue: 'Rebuilt Paris with Haussmann; captured at Sedan', house: 'Bonaparte', forms: ['Napoleon III', 'Louis Napoleon', 'Louis Napoleon Bonaparte'] },
    ],
  },
];

export const MONARCHS = PAGES.flatMap(page => page.entries.filter(e => !e.gap).map(m => ({ ...m, page: page.id })));
