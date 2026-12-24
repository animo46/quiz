// What each monarch is known for, for the second question in Very Hard Mode: by id, as in ../data.js.
//
// One of a monarch's facts is the right option, and the wrong ones are facts about the monarchs nearest in time. So a
// fact has to be true of that monarch and false of the ones around them. It mustn't name the monarch, and shouldn't
// give the answer away with "king", "queen", "his" or "her". Where a fact would be partly true of a neighbour, put the
// pair in APART. After a change: npm run check-monarchs

export const FACTS = {
  alfred: ['Winning at Edington after hiding in the Somerset marshes', 'Building a network of forts and translating books into English'],
  'edward-elder': ['Winning back the midlands and East Anglia with a sister’s help', 'Beating a Northumbrian Viking army at Tettenhall'],
  athelstan: ['Winning at Brunanburh against Scots, Vikings and Britons', 'Taking York and becoming the first to rule all England'],
  'edmund-1': ['Being killed in a brawl at Pucklechurch', 'Losing the north to Vikings from Dublin, then winning it back'],
  eadred: ['Seeing Erik Bloodaxe driven out and taking Northumbria for good', 'Being too ill to eat much solid food'],
  eadwig: ['Sending the abbot Dunstan into exile', 'Losing the land north of the Thames to a younger brother'],
  edgar: ['A coronation at Bath that later ones still follow', 'Backing Dunstan’s reform of the monasteries'],
  'edward-martyr': ['Being murdered at Corfe while still a teenager', 'Being treated as a saint after a short, disputed reign'],
  'aethelred-2': ['Ordering the St Brice’s Day massacre', 'Paying the Danes to go away after defeat at Maldon'],
  sweyn: ['Conquering England, then dying about five weeks later', 'Rebelling against Harald Bluetooth to rule Denmark'],
  'edmund-2': ['Losing at Assandun, then agreeing to divide the country'],
  cnut: ['Ruling England, Denmark and Norway together', 'Showing courtiers that nobody can hold back the tide'],
  'harold-1': ['Taking the crown while a half-brother was busy in Denmark', 'Being dug up after burial and thrown into a marsh'],
  harthacnut: ['Collapsing at a wedding feast and dying', 'Being the last Dane to rule England'],
  'edward-confessor': ['Spending some 25 years in Normandy before taking the throne', 'Having Westminster Abbey consecrated days before dying'],
  'harold-2': ['Beating Harald Hardrada at Stamford Bridge', 'Marching an army south from Yorkshire to Hastings'],
  'william-1': ['Ordering the Domesday Book', 'Crushing revolt in the “Harrying of the North”'],
  'william-2': ['Being shot by an arrow while hunting', 'Building Westminster Hall'],
  'henry-1': ['Losing an heir in the wreck of the White Ship', 'Winning Normandy from a brother at Tinchebray'],
  stephen: ['A long civil war called the Anarchy', 'Being captured at Lincoln, then exchanged for another prisoner'],
  'henry-2': ['A quarrel with Thomas Becket', 'Law courts that laid the ground for English common law'],
  'richard-1': ['Being held prisoner in Germany for a huge ransom', 'Beating Saladin at Arsuf'],
  john: ['Losing Normandy to the king of France', 'Agreeing to Magna Carta, then backing out of it'],
  'henry-3': ['Being captured by Simon de Montfort at Lewes', 'Rebuilding Westminster Abbey in the form seen today'],
  'edward-1': ['Conquering Wales and ringing it with castles', 'Beating William Wallace at Falkirk'],
  'edward-2': ['Losing to Robert the Bruce at Bannockburn', 'A close friendship with Piers Gaveston'],
  'edward-3': ['Winning at Crécy', 'Claiming the French throne and starting the Hundred Years’ War'],
  'richard-2': ['Meeting the rebels of the Peasants’ Revolt', 'Seizing the lands of a cousin, who came back for the throne'],
  'henry-4': ['Facing Owain Glyndŵr’s revolt', 'Beating “Hotspur” at Shrewsbury'],
  'henry-5': ['Winning at Agincourt', 'Being named heir to France by the Treaty of Troyes'],
  'henry-6': ['Founding Eton College', 'Being crowned in Paris as well as in England'],
  'edward-4': ['Winning at Towton, losing the throne, then winning it back', 'A secret marriage to Elizabeth Woodville'],
  'edward-5': ['Disappearing in the Tower of London', 'Being declared illegitimate within three months, and never crowned'],
  'richard-3': ['Dying in battle at Bosworth', 'Being found under a car park in Leicester'],
  'henry-7': ['Winning the crown at Bosworth', 'Defeating the army of the pretender Lambert Simnel'],
  'henry-8': ['The Field of the Cloth of Gold', 'Closing the monasteries'],
  'edward-6': ['Being governed by two regents, Somerset then Northumberland', 'A new Prayer Book that set off a revolt in Devon and Cornwall'],
  jane: ['Being abandoned by the Privy Council within days', 'Marrying Lord Guildford Dudley weeks before taking the throne'],
  'mary-1': ['Losing Calais, the last English land in France', 'Burning more than 280 Protestants'],
  'elizabeth-1': ['The defeat of the Spanish Armada', 'Having Mary, Queen of Scots, beheaded'],
  'james-1': ['Surviving the Gunpowder Plot', 'Ordering a new English translation of the Bible'],
  'charles-1': ['Ruling for 11 years without Parliament', 'Being tried for treason after losing a civil war'],
  'charles-2': ['Losing to Cromwell at Worcester and escaping abroad', 'Reigning through the Great Plague and the Great Fire'],
  'james-2': ['Defeating the Duke of Monmouth’s rebellion', 'Being the last Catholic on the throne'],
  'william-3': ['Winning at the Boyne', 'Landing at Torbay with an army'],
  'mary-2': ['Running the country while a fellow monarch was away fighting', 'Dying of smallpox at 32, leaving a joint monarch to reign alone'],
  anne: ['The union of England and Scotland as Great Britain', 'Being on the throne for Marlborough’s victory at Blenheim'],
  'george-1': ['Being on the throne when the South Sea Bubble burst', 'Taking the throne ahead of more than 50 Catholics with a closer claim'],
  'george-2': ['Leading an army in person at Dettingen', 'Seeing the last Jacobite rising crushed at Culloden'],
  'george-3': ['Losing the American colonies', 'Being too ill to rule for the last nine years on the throne'],
  'george-4': ['Turning a house in Brighton into the Royal Pavilion', 'Shutting Queen Caroline out of the coronation'],
  'william-4': ['Being on the throne for the Great Reform Act', 'Being on the throne when most of the British Empire abolished slavery'],
  victoria: ['Wearing black for 40 years', 'Being on the throne for the Great Exhibition'],
  'edward-7': ['The Entente Cordiale with France', 'A coronation put off for weeks by an operation'],
  'george-5': ['Giving the royal family the name Windsor', 'The first royal Christmas broadcast'],
  'edward-8': ['Giving up the throne to marry Wallis Simpson', 'Becoming Governor of the Bahamas after leaving the throne'],
  'george-6': ['Staying in London through the Blitz', 'Being the last Emperor of India'],
  'elizabeth-2': ['Being in Kenya when the throne passed to them', 'Celebrating a Platinum Jubilee'],
  'charles-3': ['Setting up the Prince’s Trust', 'Being older than any monarch before on taking the throne'],
};

/** Pairs never used as wrong options for each other: something said of one is partly true of the other. */
export const APART = [
  ['edward-elder', 'edmund-1'],
  ['edmund-1', 'edgar'], ['eadred', 'edgar'], // Dunstan rose under all three
  ['athelstan', 'eadred'], // both took York
  ['edward-martyr', 'edward-confessor'], // both saints
  ['sweyn', 'cnut'],
  ['harold-1', 'harthacnut'],
  ['edward-confessor', 'henry-3'], // both built Westminster Abbey
  ['stephen', 'henry-2'], // he fought in the Anarchy too
  ['henry-2', 'edward-1'], // both known for law-making
  ['stephen', 'john'],
  ['henry-3', 'edward-1'],
  ['henry-4', 'henry-5'], // the prince fought in Wales and at Shrewsbury too
  ['richard-3', 'edward-4'], ['richard-3', 'henry-7'], // all at Bosworth or Barnet
  ['henry-8', 'james-1'], // both ordered an English Bible
  ['edward-6', 'elizabeth-1'], // both had a new Prayer Book
  ['james-2', 'william-3'], ['william-3', 'mary-2'], ['james-2', 'mary-2'],
  ['james-1', 'anne'], // the two unions with Scotland
  ['george-3', 'george-4'],
  ['george-5', 'george-6'],
];
