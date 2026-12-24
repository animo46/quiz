// What to say about the flag of each English county in the Flags quiz (quizzes/flags/data.js), by its code.
//
//   text      what’s on it, in our own words
//   adopted   the year it was adopted, left out if nobody chose it
//   know      something worth knowing
//   remember  a way to remember it, if there’s a good one
//   like      flags in the same set that it’s easily confused with, by code, and how each of those is different
//   wiki      its Wikipedia article, if that isn’t “Flag of” and its name
//
// After a change: npm run check-learn

export const FLAGS = {
  'england-bedfordshire': {
    text: 'Yellow and red quarters, with blue and white waves and three white shells on black.',
    adopted: '2014',
    know: ['The waves are the River Great Ouse. The shells are from the arms of the Russell family, the Dukes of Bedford, at Woburn Abbey.'],
    remember: 'Three scallop shells in a column.',
  },
  'england-berkshire': {
    text: 'A stag under an oak tree, on yellow.',
    adopted: '2017',
    know: ['A poem of 1627 says that the men of Berkshire marched to Agincourt with this sign. The tree is Herne’s Oak, for the ghostly huntsman of Windsor.'],
    remember: 'A royal stag, for the Royal County.',
  },
  'england-bristol': {
    text: 'A sailing ship comes out from a white castle, on red.',
    know: ['It’s the design on the city’s old seals. Ships from Bristol sailed all over the world, and John Cabot left here for North America in 1497.'],
    remember: 'A ship leaving port.',
    wiki: 'Bristol',
  },
  'england-buckinghamshire': {
    text: 'A white swan with a gold chain, on red and black.',
    know: ['Swans were bred here for the king in Saxon times, so the story goes. The collar round its neck is a gold crown.'],
    remember: 'The chained swan of Bucks.',
  },
  'england-cambridgeshire': {
    text: 'Three gold crowns on blue, with two wavy lines.',
    adopted: '2015',
    know: ['The crowns are those of East Anglia. The lines are the River Cam, in the light blue that Cambridge wears in the Boat Race.'],
    remember: 'Two lines of Cambridge blue.',
    like: { 'england-cheshire': 'wheat, not crowns', 'england-suffolk': 'one crown, with arrows' },
  },
  'england-cheshire': {
    text: 'Three gold sheaves of wheat round a sword, on blue.',
    adopted: '2013',
    know: ['The sheaves have been the sign of the Earls of Chester since the 1100s.'],
    remember: 'Wheat fields and a sword.',
    like: { 'england-cambridgeshire': 'crowns, not wheat' },
  },
  'england-city-of-london': {
    text: 'A red cross on white, with a red sword in the corner.',
    know: ['It’s the sword that beheaded Saint Paul, the city’s patron saint. Many people think that it’s the dagger that killed Wat Tyler, who led the Peasants’ Revolt.'],
    remember: 'England’s flag with a sword.',
  },
  'england-cornwall': {
    text: 'A white cross on black.',
    adopted: '1800s',
    know: ['It’s the flag of Saint Piran, the patron saint of tin miners. The white is the tin, flowing out of the black rock.'],
    remember: 'White tin from black rock.',
    like: { 'england-devon': 'green behind the cross' },
  },
  'england-cumbria': {
    text: 'Zigzags of blue, white, green and gold, with a green border and flowers.',
    know: ['This is the banner of the old county council, which closed in 2023. The flowers are the grass of Parnassus, for Cumberland, and the roses are for Lancashire. People voted for a new flag for the county in 2025, blue with a gold crown over the fells.'],
    remember: 'The hills of the Lake District, up and down.',
  },
  'england-derbyshire': {
    text: 'A green cross edged with white on light blue, with a gold Tudor rose.',
    adopted: '2006',
    know: ['Green is for the countryside, and blue for its rivers and reservoirs. The rose has been the county’s badge since the 1470s.'],
    remember: 'Green hills, blue reservoirs.',
    like: { 'england-gloucestershire': 'blue on green, the other way round' },
  },
  'england-devon': {
    text: 'A white cross edged with black, on green.',
    adopted: '2003',
    know: ['It’s called Saint Petroc’s Flag, and was chosen in a vote on the BBC’s website. Green is for the hills, black for the moors, and white for the salt spray and the china clay.'],
    remember: 'Cornwall’s cross, on green hills.',
    like: { 'england-cornwall': 'all black behind the cross', 'england-dorset': 'red and yellow' },
  },
  'england-dorset': {
    text: 'A white cross edged with red, on yellow.',
    adopted: '2008',
    know: ['It’s also called Saint Wite’s Cross. She was a Saxon holy woman, killed by Vikings, whose bones are still in the church at Whitchurch Canonicorum.'],
    remember: 'Golden beaches, and the Gold Hill at Shaftesbury.',
    like: { 'england-devon': 'green, edged with black' },
  },
  'england-durham': {
    text: 'A gold cross between four white lions, on blue.',
    know: ['It’s the banner of the county council. The cross and lions are from the arms of the bishops of Durham, who once ruled here like kings. The black diamonds are for coal. Another flag, in gold and blue with Saint Cuthbert’s cross, was chosen by a vote in 2013.'],
    remember: 'Lions round the bishop’s cross.',
    wiki: 'Flag of County Durham',
  },
  'england-east-riding-of-yorkshire': {
    text: 'A white rose on blue and green.',
    adopted: '2013',
    know: ['Blue is Yorkshire’s colour, and green is for the farmland.'],
    remember: 'Yorkshire’s white rose, half on green.',
    wiki: 'Flags and symbols of Yorkshire',
  },
  'england-essex': {
    text: 'Three curved swords with notches, on red.',
    know: ['They’re seaxes, the weapons of the Saxons. Essex means the land of the East Saxons.'],
    remember: 'Seaxes for Essex.',
  },
  'england-gloucestershire': {
    text: 'A blue cross edged with cream, on light green.',
    adopted: '2008',
    know: ['It’s called the Severn Cross. Blue is for the river, green for the valleys and cream for Cotswold stone. It marked the county’s 1,000th birthday.'],
    remember: 'A river through green fields.',
    like: { 'england-derbyshire': 'green on blue, the other way round' },
  },
  'england-hampshire': {
    text: 'A gold crown on red, over a red rose on gold.',
    adopted: '2019',
    know: ['A rose and crown have stood for the county for centuries. The crown recalls King Alfred, whose capital was Winchester.'],
    remember: 'A rose and crown, like the pub.',
  },
  'england-herefordshire': {
    text: 'A white bull’s head over blue and white waves, on dark red.',
    adopted: '2019',
    know: ['It’s a Hereford bull, the breed with the red coat and white face. The waves are the River Wye.'],
    remember: 'A Hereford bull.',
    like: { 'england-oxfordshire': 'a red ox’s head on dark blue' },
  },
  'england-hertfordshire': {
    text: 'A stag on a yellow shield, over blue and white waves.',
    adopted: '2008',
    know: ['It’s a joke in a picture: a hart, crossing a ford.'],
    remember: 'Hart and ford.',
  },
  'england-isle-of-wight': {
    text: 'A white diamond over blue and white waves.',
    adopted: '2009',
    know: ['The diamond is the shape of the island. The notch in the top is the River Medina, at Cowes.'],
    remember: 'A diamond floating on the sea.',
  },
  'england-kent': {
    text: 'A white horse rearing up, on red.',
    know: ['In legend it was the banner of Hengist and Horsa, who landed in Kent in the 400s. The motto that goes with it is Invicta, unconquered.'],
    remember: 'The white horse of Kent.',
    like: { 'england-warwickshire': 'a bear, with a staff' },
  },
  'england-lancashire': {
    text: 'A red rose on yellow.',
    adopted: '2008',
    know: ['People first wanted it on white, but the Scottish town of Montrose already had that flag.'],
    remember: 'Red rose for Lancashire, white rose for Yorkshire.',
  },
  'england-leicestershire': {
    text: 'A running fox under a white flower, on a red and white zigzag.',
    adopted: '2021',
    know: ['It was the last of the English counties to register a flag. The fox is on the badges of Leicester City, the Foxes, as well.'],
    remember: 'The Leicester fox.',
  },
  'england-lincolnshire': {
    text: 'A red cross edged with yellow on green and blue, with a yellow fleur-de-lis.',
    adopted: '2005',
    know: ['Green is for the fields and blue for the sea and the sky. The yellow is for the crops, and for the Yellowbellies, as the people are called.'],
    remember: 'Green fields and big blue skies.',
    like: { 'england-nottinghamshire': 'Robin Hood in the middle' },
  },
  'england-norfolk': {
    text: 'Yellow and black halves, with a white band of black marks across them.',
    adopted: '2014',
    know: ['The marks are ermine, the winter fur of the stoat. The design is said to be that of the first Earl of Norfolk, who came from Brittany.'],
    remember: 'Canary yellow, like Norwich City.',
  },
  'england-northamptonshire': {
    text: 'A gold cross edged with black on dark red, with a rose in the middle.',
    adopted: '2014',
    know: ['The county is called the Rose of the Shires, and its cricket and rugby teams have worn dark red and gold.'],
    remember: 'The Rose of the Shires.',
  },
  'england-northumberland': {
    text: 'Red and yellow blocks, like the top of a wall.',
    adopted: '1951',
    know: ['It goes back to the kingdom of Bernicia. Bede wrote in the 700s that a banner of purple and gold hung over the tomb of Saint Oswald.'],
    remember: 'Blocks like Hadrian’s Wall.',
  },
  'england-nottinghamshire': {
    text: 'Robin Hood in green on a white shield, on a red cross and a green field.',
    adopted: '2011',
    know: ['It’s one of very few flags in the world with a made-up character on it. The green is for Sherwood Forest.'],
    remember: 'Robin Hood.',
    like: { 'england-lincolnshire': 'green and blue, with a fleur-de-lis' },
  },
  'england-oxfordshire': {
    text: 'A red ox’s head on white waves across dark blue, with an oak tree and a sheaf of wheat.',
    adopted: '2017',
    know: ['The ox and the water are another picture of a name: the oxen crossed the River Thames at a ford. The blue is the university’s.'],
    remember: 'Ox and ford.',
    like: { 'england-herefordshire': 'a white bull on dark red' },
  },
  'england-rutland': {
    text: 'A gold horseshoe among gold acorns, on green.',
    adopted: '2015',
    know: ['By an old custom, any royal or noble who visits Oakham must give it a horseshoe. More than 200 hang on the walls of the castle.'],
    remember: 'A lucky horseshoe for the smallest county.',
  },
  'england-shropshire': {
    text: 'Three leopards’ faces on blue points, with black marks on yellow.',
    adopted: '2012',
    know: ['The leopards are called loggerheads here. Those on Shrewsbury’s arms were first recorded in 1623.'],
    remember: 'Three leopards at loggerheads.',
  },
  'england-somerset': {
    text: 'A red dragon on yellow.',
    adopted: '2013',
    know: ['The dragon was a sign of the kings of Wessex, and King Alfred hid from the Vikings in Somerset. In 2026 people voted to call it Dunkery, after the highest hill on Exmoor.'],
    remember: 'A red dragon that isn’t Welsh: it’s standing up on yellow.',
  },
  'england-staffordshire': {
    text: 'A knot of gold rope on a red chevron, over yellow.',
    adopted: '2016',
    know: ['It’s the Stafford knot, which has been the county’s sign for centuries.'],
    remember: 'The Stafford knot, like a pretzel.',
  },
  'england-suffolk': {
    text: 'A gold crown and two crossed arrows, on blue.',
    adopted: '2017',
    know: ['They’re for Saint Edmund, the king of East Anglia, whom the Vikings shot full of arrows. He was buried at Bury St Edmunds.'],
    remember: 'A king killed by arrows.',
    like: { 'england-cambridgeshire': 'three crowns' },
  },
  'england-surrey': {
    text: 'Blue and gold squares.',
    adopted: '2014',
    know: ['It’s the coat of arms of the de Warennes, who were Earls of Surrey from the 1080s.'],
    remember: 'A chessboard in blue and gold.',
  },
  'england-east-sussex': {
    text: 'Six gold birds on red, under a gold crown and a wavy line.',
    know: ['This is the county council’s banner. The birds are martlets, which are always drawn without feet, and stand for the six old parts of Sussex.'],
    remember: 'East Sussex is red, with a crown.',
    like: { 'england-west-sussex': 'blue, with a gold stripe' },
    wiki: 'Flag of Sussex',
  },
  'england-west-sussex': {
    text: 'Six gold birds on blue, under a gold band.',
    know: ['This is the county council’s banner. The flag for the whole of Sussex is almost the same, with no band at the top.'],
    remember: 'West Sussex is blue, like the sea.',
    like: { 'england-east-sussex': 'red, with a crown' },
    wiki: 'Flag of Sussex',
  },
  'england-warwickshire': {
    text: 'A white bear beside a rough wooden staff, on red.',
    adopted: '2016',
    know: ['The bear and ragged staff was the badge of the Earls of Warwick, and Shakespeare wrote about it.'],
    remember: 'A bear with a stick.',
    like: { 'england-kent': 'a horse, and no staff' },
  },
  'england-wiltshire': {
    text: 'A golden bird in a green circle, on green and white waves.',
    adopted: '2009',
    know: ['It’s a great bustard, one of the heaviest birds that fly. It died out in Britain in 1832, and is being brought back on Salisbury Plain.'],
    remember: 'Green grass, white chalk and a big bird.',
  },
  'england-worcestershire': {
    text: 'Three black pears on a white shield, over green and blue waves.',
    adopted: '2013',
    know: ['The waves are the River Severn and its green valley. The men of Worcestershire are said to have had a pear tree on their banner at Agincourt.'],
    remember: 'Worcester black pears.',
  },
};
