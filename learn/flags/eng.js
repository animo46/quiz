// What to say about the flag of each English county in the Flags quiz (quizzes/flags/data.js), by its code.
//
//   text      what’s on it, in our own words
//   adopted   the year it was adopted, left out if nobody chose it
//   stories   [title, text], each about the flag or its people: name people and places afresh, and say who they are
//   fits      the flags it’s like or comes from, and what it has meant since
//   know      something that the stories leave out (optional)
//   remember  a way to remember it, if there’s a good one
//   like      flags in the same set that it’s easily confused with, by code, and how each of those is different
//   wiki      its Wikipedia article, if that isn’t “Flag of” and its name
//
// After a change: npm run check-learn

export const FLAGS = {
  'england-bedfordshire': {
    text: 'The flag of Bedfordshire has yellow and red quarters, with blue and white waves and three white shells on black.',
    stories: [
      ['The Bunyan county', 'The flag was the county council’s banner, and when the council closed in 2009 it had no owner. Luton Town’s supporters and others asked for it, and it was registered on 11 September 2014. The red and yellow are from the Beauchamps, who built Bedford Castle. In 1224 King Henry III took eight weeks to get it from a robber baron, Falkes de Bréauté, and hanged 80 men.'],
    ],
    fits: 'The scallop shells were worn by pilgrims, and the Russells have had them for centuries at Woburn. The river cuts the county in two, and John Bunyan is said to have been thinking of it in The Pilgrim’s Progress. Hertfordshire and Cambridgeshire, next door, have waves on theirs too. Most of these flags have been made since 2006.',
    adopted: '2014',
    know: ['The waves are the River Great Ouse. The shells are from the arms of the Russell family, the Dukes of Bedford, at Woburn Abbey.'],
    remember: 'Three scallop shells in a column.',
  },
  'england-berkshire': {
    text: 'The flag of Berkshire has a stag under an oak tree, on yellow.',
    stories: [
      ['Herne the hunter', 'Herne was a keeper in Windsor Forest who saved the king from a stag, and had its antlers tied on to his head to cure him. The other keepers were jealous, he lost his skill and hanged himself on an oak. Shakespeare says that he walks at midnight in winter, with great horns, and shakes a chain. The oak was blown down, or cut down by mistake, in 1796.'],
    ],
    fits: 'The royal deer were what Berkshire was for, as far as kings minded, and Windsor Castle’s at one end of it. A poet, Michael Drayton, wrote of the stag under a tree. The county council that had used the badge was done away with in 1998. Hertfordshire has a stag also, but without the tree. Oxfordshire is over the Thames.',
    adopted: '2017',
    know: ['A poem of 1627 says that the men of Berkshire marched to Agincourt with this sign. The tree is Herne’s Oak, for the ghostly huntsman of Windsor.'],
    remember: 'A royal stag, for the Royal County.',
  },
  'england-bristol': {
    text: 'On the flag of Bristol, a sailing ship comes out from a white castle, on red.',
    stories: [
      ['Ship shape and Bristol fashion', 'The tide at Bristol goes down by 12 metres or more, and left ships lying on their sides in the mud. So everything on board had to be tied down well, and that was Bristol fashion. The seal with a ship and a castle’s from the 1300s. The arms were drawn in 1569, with two unicorns. The ship comes out with a fair wind, and “by virtue and industry” is the motto.'],
    ],
    fits: 'The castle was one of the largest in England, and Cromwell had it knocked down. In the 1700s Bristol’s ships took cloth to Africa, half a million slaves to America and sugar home. In June 2020 people threw the statue of Edward Colston, who’d made his money by it, into the harbour. It’s been a county of its own since 1373. Gloucestershire has the Severn on its flag.',
    know: ['It’s the design on the city’s old seals. Ships from Bristol sailed all over the world, and John Cabot left here for North America in 1497.'],
    remember: 'A ship leaving port.',
    wiki: 'Bristol',
  },
  'england-buckinghamshire': {
    text: 'The flag of Buckinghamshire has a white swan with a gold chain, on red and black.',
    stories: [
      ['The swan in chains', 'A swan with a gold crown round its neck and a chain was the badge of the de Bohuns, and then of the Dukes of Buckingham. The last, Edward Stafford, was beheaded in 1521, as he had too good a claim to Henry VIII’s throne. The Swan’s the name of many pubs there. It was put on the flag by custom, and registered on 20 May 2011.'],
    ],
    fits: 'Red and black were the duke’s servants’ colours. In the 1300s the poet Chaucer’s friends at court wore swans as well, since a Knight of the Swan was said to be the ancestor of them all. The Paralympics began at Stoke Mandeville, and Bletchley Park broke codes there. Bedfordshire’s to the east. Milton Keynes has concrete cows.',
    know: ['Swans were bred here for the king in Saxon times, so the story goes. The collar round its neck is a gold crown.'],
    remember: 'The chained swan of Bucks.',
  },
  'england-cambridgeshire': {
    text: 'The flag of Cambridgeshire has three gold crowns on blue, with two wavy lines.',
    stories: [
      ['Three crowns and a king', 'In 2015 the flag won a public vote, from a drawing by Brady Ells. The three crowns are East Anglia’s, a kingdom that was there before England. Its King Raedwald is probably the one who was buried in a ship at Sutton Hoo in about 625. Oliver Cromwell was born at Huntingdon, and was the member of parliament for Cambridge. He had no use for crowns.'],
    ],
    fits: 'Suffolk and the see of Ely have the crowns too. Huntingdonshire was put into the county in 1974, and still has a flag of its own, with a hunting horn. Cambridge has been a university since 1209, when some scholars ran away from Oxford after a hanging. The boat race with Oxford is why there’s light blue. The Fens are the rest.',
    adopted: '2015',
    remember: 'Two lines of Cambridge blue.',
    like: { 'england-cheshire': 'wheat, not crowns', 'england-suffolk': 'one crown, with arrows' },
  },
  'england-cheshire': {
    text: 'The flag of Cheshire has three gold sheaves of wheat round a sword, on blue.',
    stories: [
      ['The earl who was called the Wolf', 'Hugh d’Avranches was the first or second Earl of Chester after 1070. He was so fat that he could hardly crawl, and so savage with the Welsh that they called him the Wolf. The earls ran Cheshire almost as if they were kings, with a parliament of its own. Ranulf, a later one, had the gold sheaves. Since 1301 the Earl of Chester’s been the king’s eldest son.'],
    ],
    fits: 'The sword’s the earls’ own, and there’s one like it in the British Museum. The motto was “By the right of the sword, dignity”. Wheat grew well there, though it’s known for cheese and milk, and now for footballers’ houses. The flag was registered in April 2013. Macclesfield and Crewe Alexandra have the sheaf. Staffordshire to the south has a knot.',
    adopted: '2013',
    remember: 'Wheat fields and a sword.',
    like: { 'england-cambridgeshire': 'crowns, not wheat' },
  },
  'england-city-of-london': {
    text: 'The flag of the City of London has a red cross on white, with a red sword in the corner.',
    stories: [
      ['The mayor and Wat Tyler', 'On 15 June 1381 Wat Tyler rode up to King Richard II, who was 14, at Smithfield, with thousands of peasants behind him. William Walworth, the lord mayor, pulled him off his horse with a dagger. The boy king rode out alone and said, “I am your captain, follow me.” People think that the dagger’s on the flag. But the sword was there a few months before.'],
    ],
    fits: 'The City’s only a square mile, with banks and about 10,000 people, and Greater London lies round it. It has its own mayor and police, and the king stops at its edge to be asked in. Saint Paul’s Cathedral has stood there since 604, in one form or another. The cross is England’s, as well as Genoa’s. It’s a flag that the City has had for hundreds of years.',
    remember: 'England’s flag with a sword.',
  },
  'england-cornwall': {
    text: 'The flag of Cornwall has a white cross on black.',
    stories: [
      ['The saint who floated', 'Saint Piran was tied to a millstone by some Irish kings and rolled over a cliff, in the story. The storm stopped, the stone floated, and he came to land at Perranporth. His first followers were a badger, a fox and a bear. One day he lit a fire on a black stone, and white metal ran out of it. He liked a drink, and lived to be 206.'],
    ],
    fits: 'A white cross on black was first written of in 1838, by Davies Gilbert. On 5 March people walk over the dunes with it to a tiny buried church. Cornwall had its own language, and miners from there took the flag and pasties all over the world. Brittany’s flag is black and white as well. Devon made its own in the same pattern in 2003.',
    adopted: '1800s',
    remember: 'White tin from black rock.',
    like: { 'england-devon': 'green behind the cross' },
  },
  'england-cumbria': {
    text: 'The flag of Cumbria has zigzags of blue, white, green and gold, with a green border and flowers.',
    stories: [
      ['The county that came apart', 'Cumbria was made in 1974 out of Cumberland, Westmorland, a piece of Lancashire and a corner of Yorkshire, and many people never liked it. This flag is the banner of its county council, with something for each of them. In April 2023 the council was split in two and gave way to Cumberland and to Westmorland and Furness. The old counties have had flags of their own since 2011 or so. One for the county as a whole was voted for in 2025.'],
    ],
    fits: 'The green border and zigzags stand for the fells and the lakes. Grass of Parnassus is a white flower of wet places. The old kingdom of Cumbria spoke a kind of Welsh, and the name’s the same word as Cymru. Northumberland and Durham are over the hills. The highest place in England, Scafell Pike, is there, and the deepest lake.',
    remember: 'The hills of the Lake District, up and down.',
  },
  'england-derbyshire': {
    text: 'The flag of Derbyshire has a green cross edged with white on light blue, with a gold Tudor rose.',
    stories: [
      ['Andy Savage’s radio show', 'Andy Savage of BBC Radio Derby asked his listeners in 2006 what the county’s flag should be. They chose the green cross, and it went up at Chatsworth in September. The town of Buxton and Derby’s football shops soon had it. The council flies it. In 1665 the village of Eyam shut itself in to stop the plague from getting out, and 260 or so died.'],
    ],
    fits: 'The gold rose is for Henry VII’s or for John of Gaunt’s family, who had land there. Green and blue are the fields and the water, with 40 reservoirs and more. In 1932 hundreds of people walked on to Kinder Scout without leave, and the Peak District became the first national park in 1951. Devon, Dorset and Gloucestershire have crosses from the same few years.',
    adopted: '2006',
    know: ['Green is for the countryside, and blue for its rivers and reservoirs. The rose has been the county’s badge since the 1470s.'],
    remember: 'Green hills, blue reservoirs.',
    like: { 'england-gloucestershire': 'blue on green, the other way round' },
  },
  'england-devon': {
    text: 'The flag of Devon has a white cross edged with black, on green.',
    stories: [
      ['Ryan’s flag', 'Ryan Sealey, a student, sent the design in to the BBC’s Devon site, and it got half the votes. It went up on a mast at the council in 2006 after some grumbling. Petroc was the son of a Welsh king, sailed to Ireland and back, tamed wolves and pulled a splinter from a dragon’s eye. He’s a saint of both Devon and Cornwall.'],
    ],
    fits: 'Exeter Rugby Club and Plymouth Argyle play in the same green, white and black. The pattern’s like Cornwall’s next door, on purpose or not. Devon and Cornwall are rivals over cream teas: here the cream goes on first. The crews of the warships at Plymouth took it with them. It began a fashion, and nearly every county has got one since.',
    adopted: '2003',
    know: ['It’s called Saint Petroc’s Flag, and was chosen in a vote on the BBC’s website. Green is for the hills, black for the moors, and white for the salt spray and the china clay.'],
    remember: 'Cornwall’s cross, on green hills.',
    like: { 'england-cornwall': 'all black behind the cross', 'england-dorset': 'red and yellow' },
  },
  'england-dorset': {
    text: 'The flag of Dorset has a white cross edged with red, on yellow.',
    stories: [
      ['The holes in the saint’s tomb', 'In the church at Whitchurch Canonicorum there’s a stone chest with three holes in it. You put a sore arm or leg in, or a hankie, to be made better. In 1900 it cracked, and there was a lead box in it with a woman’s bones and the words that they were Saint Wite’s. Only she and Edward the Confessor still lie in their own shrines in England.'],
    ],
    fits: 'Dave White’s drawing got over half of the votes in 2008. The gold’s from the old arms of Wessex, whose kings had a gold dragon, and for the sand and Golden Cap, a cliff. Red and white were on the Dorset Regiment’s badge. Devon, to the west, has a cross on green, and Somerset the dragon itself. Thomas Hardy called the whole lot Wessex.',
    adopted: '2008',
    know: ['It’s also called Saint Wite’s Cross. She was a Saxon holy woman, killed by Vikings, whose bones are still in the church at Whitchurch Canonicorum.'],
    remember: 'Golden beaches, and the Gold Hill at Shaftesbury.',
    like: { 'england-devon': 'green, edged with black' },
  },
  'england-durham': {
    text: 'The flag of Durham has a gold cross between four white lions, on blue.',
    stories: [
      ['Saint Cuthbert’s cow', 'Monks carried the body of Saint Cuthbert about for years to keep it from the Vikings. In 995 the cart stuck, and they heard a milkmaid ask for her dun cow at Dunholm. They followed her, and that’s Durham. There’s a carving of the cow on the cathedral. In 1827 they opened his coffin and found a small gold cross with red stones on him, and it’s on the other flag, of 2013.'],
    ],
    fits: 'The bishop of Durham was a prince, with an army and his own coins, until 1836, because the Scots were so near. “Not only a bishop but also a king,” one steward said. The coal’s gone since: the last pit closed in 1993, though each July people still march with the miners’ banners. Northumberland to the north has Saint Oswald’s stripes.',
    know: ['It’s the banner of the county council. The cross and lions are from the arms of the bishops of Durham, who once ruled here like kings. The black diamonds are for coal. Another flag, in gold and blue with Saint Cuthbert’s cross, was chosen by a vote in 2013.'],
    remember: 'Lions round the bishop’s cross.',
    wiki: 'Flag of County Durham',
  },
  'england-east-riding-of-yorkshire': {
    text: 'The flag of the East Riding of Yorkshire has a white rose on blue and green.',
    stories: [
      ['Thriding', 'The Vikings cut Yorkshire into three, and a third was a thridding, so that’s what riding means. The East Riding was abolished in 1974 and became part of Humberside, which nobody liked. In 1996 it was back. In 2013 people voted, and Trevor Appleton’s green and blue won. The white rose is meant to stand on one petal, as it does in the East and not in the North, some say.'],
    ],
    fits: 'The rose was the badge of the House of York in the Wars of the Roses. All three ridings have had a flag since 2013, and Yorkshire has one of plain blue with the rose. At Minden in 1759 the soldiers picked white roses on their way to beat the French. Lancashire’s is red. Hull has three gold crowns of its own.',
    adopted: '2013',
    know: ['Blue is Yorkshire’s colour, and green is for the farmland.'],
    remember: 'Yorkshire’s white rose, half on green.',
    wiki: 'Flags and symbols of Yorkshire',
  },
  'england-essex': {
    text: 'The flag of Essex has three curved swords with notches, on red.',
    stories: [
      ['The sword that gave a people its name', 'A seax was a knife as long as your arm, with one edge. The Saxons, who came over the sea in the 400s, may be called after it. The East Saxons had a king of their own, who’s said to have been descended from the god Seaxnēat. In 1603 or so a map maker, Richard Verstegan, wrote that the three swords were theirs, and it stuck. The notch is to break another man’s blade.'],
    ],
    fits: 'Middlesex has the same three with a crown on top, since the Middle Saxons were next door. In August 991 at Maldon the men of Essex let the Vikings cross to fight fairly, and lost, and there’s a poem. The flag had been flying for so long that nobody had to choose it. Sussex and Wessex are the South and West Saxons.',
    know: ['They’re seaxes, the weapons of the Saxons. Essex means the land of the East Saxons.'],
    remember: 'Seaxes for Essex.',
  },
  'england-gloucestershire': {
    text: 'The flag of Gloucestershire has a blue cross edged with cream, on light green.',
    stories: [
      ['A thousand years', 'In 2007 the high sheriff, Jonathan Carr, held a contest for the shire’s 1,000th birthday, and the winner was Jeremy Bentall of Upton St Leonards. Lines of blue for the Severn go across it, like the cross. The river’s the longest in Britain, and has a wave, the bore, that comes up it from the sea at the big tides, and people surf on it for miles.'],
    ],
    fits: 'The cream’s the stone of the Cotswolds, where wool made the villages rich, and the green’s the Vale and the Forest of Dean. It’s called after the same river as Worcestershire’s waves. King Edward II was murdered at Berkeley Castle in 1327, and nobody’s quite sure how. Before 2008 there was only a council banner. Bristol was once in it.',
    adopted: '2008',
    remember: 'A river through green fields.',
    like: { 'england-derbyshire': 'green on blue, the other way round' },
  },
  'england-hampshire': {
    text: 'The flag of Hampshire has a gold crown on red, over a red rose on gold.',
    stories: [
      ['The oldest shire', 'Hampshire’s mentioned in 757, earlier than any other shire, when a king of Wessex had everything taken from him but that. Its town was Hamtun, now Southampton. Winchester was King Alfred’s capital, and there’s a round table on the wall there that Henry VIII had painted with his own face as King Arthur. In March 2019, after years of asking, the flag was registered.'],
    ],
    fits: 'The rose is like the red one of Lancaster, and may be from John of Gaunt or Henry V, who sailed to Agincourt from there. The county’s cricketers have worn the rose and crown since the 1800s. People there are called Hampshire hogs. Hampshire has given its name to New Hampshire. The Isle of Wight was in it until 1890.',
    adopted: '2019',
    know: ['A rose and crown have stood for the county for centuries. The crown recalls King Alfred, whose capital was Winchester.'],
    remember: 'A rose and crown, like the pub.',
  },
  'england-herefordshire': {
    text: 'The flag of Herefordshire has a white bull’s head over blue and white waves, on dark red.',
    stories: [
      ['The breed that went to the prairies', 'In the 1700s Benjamin Tomkins of Herefordshire bred his cows for one thing, to get fat on nothing but grass. In 1817 the politician Henry Clay had some brought to Kentucky. They could walk the prairies and live through the snow, and soon took over the West from the longhorns. There are more than five million now in over 50 countries, all with a white face.'],
    ],
    fits: 'Jason Saber’s flag was picked in a vote and put up on 2 December 2019. The red’s for the earth there, and the coat. The waves are the Wye, which comes down out of Wales. Hereford was thrown back and forth between English and Welsh. Shropshire, to the north, has leopards. The Hereford team’s called the Bulls, and used to have a real one walk round.',
    adopted: '2019',
    remember: 'A Hereford bull.',
    like: { 'england-oxfordshire': 'a red ox’s head on dark blue' },
  },
  'england-hertfordshire': {
    text: 'The flag of Hertfordshire has a stag on a yellow shield, over blue and white waves.',
    stories: [
      ['The pun on the shield', 'Heralds love a pun on a name, and call it “canting”. Harts, or stags, wading across a ford have been on the seal of Hertford since the 1500s at least. The first council of the English church sat there in 673. The banner had been the county council’s from 1925, and in 2008 the council said that anybody could use it.'],
    ],
    fits: 'The yellow and blue are bright enough to be seen on the A1. The waves are the many rivers, such as the Lea and the Ver. Oxfordshire has the same kind of joke, with an ox. Hatfield House, there, is where Elizabeth I is said to have been sitting under an oak when they told her that she was queen, in 1558. Berkshire’s stag has a tree.',
    adopted: '2008',
    know: ['It’s a joke in a picture: a hart, crossing a ford.'],
    remember: 'Hart and ford.',
  },
  'england-isle-of-wight': {
    text: 'The flag of the Isle of Wight has a white diamond over blue and white waves.',
    stories: [
      ['The king who tried to climb out', 'In March 1648 King Charles I was a prisoner in Carisbrooke Castle on the Isle of Wight. He’d planned to go out by the window, but got stuck in the bars, for he’d measured only his head. A second time he had acid for them, and was given away. He was beheaded in London the next January. John Graney drew the flag for a vote in 2008.'],
    ],
    fits: 'The diamond floats over the Solent, and the notch is a real one. In summer the sea fills with sails for Cowes, where America won a race round the island in 1851 and gave its name to the America’s Cup. Queen Victoria died there at Osborne. It’s the smallest county when the tide’s in, people say, and Rutland when it’s out.',
    adopted: '2009',
    know: ['The diamond is the shape of the island. The notch in the top is the River Medina, at Cowes.'],
    remember: 'A diamond floating on the sea.',
  },
  'england-kent': {
    text: 'The flag of Kent has a white horse rearing up, on red.',
    stories: [
      ['Unconquered', 'When William the Conqueror marched from Hastings, the men of Kent hid behind green branches at Swanscombe and came at him like a walking wood. They’d have peace if they could keep their old laws, or war. He let them. That’s the tale behind Invicta. The horse was on Kentish shields by 1605. Hengist’s name means stallion, and Horsa’s horse.'],
    ],
    fits: 'Kent was the first of the English kingdoms, and in 597 Saint Augustine came to its king to bring Christianity. Lower Saxony, in Germany, where the brothers are said to have come from, has the same white horse, on red. Its cricketers wear it. Men of Kent are from east of the Medway, and Kentish Men from west. It has the ferries.',
    know: ['In legend it was the banner of Hengist and Horsa, who landed in Kent in the 400s. The motto that goes with it is Invicta, unconquered.'],
    remember: 'The white horse of Kent.',
    like: { 'england-warwickshire': 'a bear, with a staff' },
  },
  'england-lancashire': {
    text: 'The flag of Lancashire has a red rose on yellow.',
    stories: [
      ['The rose of Minden', 'John of Gaunt, the Duke of Lancaster, was the father of Henry IV, the first of three kings called Henry with a claim to the red rose. The fight with York was called the Wars of the Roses only by Walter Scott, 400 years later. On the flag of 2008 the rose is on gold, since gold and red are the county’s colours.'],
    ],
    fits: 'On 1 August soldiers from Lancashire still put a rose in their caps for the battle of Minden, in 1759. Yorkshire’s is white, and the two play each other at cricket in the Roses Match. The King is Duke of Lancaster too, and people there toast him as that. Manchester and Liverpool were in the county until 1974, and old hands say that they still are.',
    adopted: '2008',
    know: ['People first wanted it on white, but the Scottish town of Montrose already had that flag.'],
    remember: 'Red rose for Lancashire, white rose for Yorkshire.',
  },
  'england-leicestershire': {
    text: 'The flag of Leicestershire has a running fox under a white flower, on a red and white zigzag.',
    stories: [
      ['The fox and Hugo Meynell', 'Fox hunting as people know it began in Leicestershire. Hugo Meynell, who had the Quorn hounds from 1753, bred them to run fast. Melton Mowbray filled with lords in red coats, and in 1837 the Marquess of Waterford painted the toll gate and some doors there red after dinner, which is one story of “painting the town red”. It was made illegal in 2004.'],
    ],
    fits: 'The cinquefoil, a flower with five petals, was the badge of Robert de Beaumont, an Earl of Leicester, and the zigzag that of Simon de Montfort, who called the first parliament with townsmen in it in 1265. In 2016 the Foxes won the football league at 5,000 to one. Rutland, next to it, was swallowed until 1997. The flag was registered in July 2021.',
    adopted: '2021',
    know: ['It was the last of the English counties to register a flag. The fox is on the badges of Leicester City, the Foxes, as well.'],
    remember: 'The Leicester fox.',
  },
  'england-lincolnshire': {
    text: 'The flag of Lincolnshire has a red cross edged with yellow on green and blue, with a yellow fleur-de-lis.',
    stories: [
      ['Yellowbellies', 'Nobody’s certain why people from Lincolnshire are called Yellowbellies. It might be the bright waistcoats of the old Lincolnshire regiment, a frog of the Fens, or a coach with yellow paint underneath. Others say that women kept gold coins in their aprons. In 2005 BBC Radio Lincolnshire and a magazine asked listeners, and Michelle Andrews’s flag came top.'],
    ],
    fits: 'The fleur-de-lis has been Lincoln’s for hundreds of years, and is for Mary, the saint of the cathedral, which was the tallest building in the world for over 200 years. The cross is Saint George’s. The county’s as big and flat as part of Holland, which is what one part of it’s called. Norfolk is over the Wash. It was one of the first county flags to be voted for.',
    adopted: '2005',
    remember: 'Green fields and big blue skies.',
    like: { 'england-nottinghamshire': 'Robin Hood in the middle' },
  },
  'england-norfolk': {
    text: 'The flag of Norfolk has yellow and black halves, with a white band of black marks across them.',
    stories: [
      ['The earl who picked the wrong side', 'Ralph de Gael, who was the Earl of Norfolk after 1066, was half Breton. In 1075 he plotted at his own wedding feast against William the Conqueror. It failed, and he sailed home, while his bride, Emma, held Norwich Castle for three months. The gold, black and ermine were said to be his by people hundreds of years later. The ermine is still on the flag of Brittany.'],
    ],
    fits: 'The county council had used it on its arms since 1904, and in 2014 it was registered as everybody’s. “Do different” is the motto in Norwich. Boudica’s people, the Iceni, lived there, and Nelson. In 1549 Robert Kett and 16,000 people camped outside the city to get their common land back. Suffolk’s flag, south of it, is a king’s.',
    adopted: '2014',
    know: ['The marks are ermine, the winter fur of the stoat. The design is said to be that of the first Earl of Norfolk, who came from Brittany.'],
    remember: 'Canary yellow, like Norwich City.',
  },
  'england-northamptonshire': {
    text: 'The flag of Northamptonshire has a gold cross edged with black on dark red, with a rose in the middle.',
    stories: [
      ['The rose and the shoes', 'In the Civil War Northampton made boots for Cromwell’s army, thousands of pairs, and never saw all its money. Charles II had its castle pulled down for it. The Saints, its rugby team, and the Cobblers, its football team, have worn dark red for over a century. The cross on the flag is for a crossroads, as everyone goes through on the way to somewhere else.'],
    ],
    fits: 'It was picked in a vote and put up on 11 September 2014. The rose is on the council’s arms. When Queen Eleanor died in 1290 King Edward I put up a cross at each place that her body had stopped for the night, and two of the three that are left are there. Mary, Queen of Scots was beheaded at Fotheringhay. Leicestershire has a rose of another kind, with five petals.',
    adopted: '2014',
    know: ['The county is called the Rose of the Shires, and its cricket and rugby teams have worn dark red and gold.'],
    remember: 'The Rose of the Shires.',
  },
  'england-northumberland': {
    text: 'The flag of Northumberland has red and yellow blocks, like the top of a wall.',
    stories: [
      ['Oswald’s hands', 'Oswald, king of Northumbria, prayed at a wooden cross with his men before he beat the Welsh king Cadwallon in about 634. He gave his own silver plate to be cut up for the poor, and Saint Aidan took his right hand and said, “May this hand never grow old.” When he was killed in 642 it was cut off, and it’s said that it never rotted. The gold and purple hung over his grave.'],
    ],
    fits: 'The Percys, Earls of Northumberland, had the red and gold in the Middle Ages. The eight blocks are fitted together like a wall, and it has Hadrian’s. In 1951 the council got it, and in 1995 gave it to everybody. The county had more battles with the Scots than any, and more castles. Durham is to the south. Catalonia has red and gold as well.',
    adopted: '1951',
    know: ['It goes back to the kingdom of Bernicia. Bede wrote in the 700s that a banner of purple and gold hung over the tomb of Saint Oswald.'],
    remember: 'Blocks like Hadrian’s Wall.',
  },
  'england-nottinghamshire': {
    text: 'The flag of Nottinghamshire has Robin Hood in green on a white shield, on a red cross and a green field.',
    stories: [
      ['The outlaw of Sherwood', 'Robin Hood was a yeoman in the first ballads, in the 1400s, who robbed fat monks and shot the king’s deer. Nobody said that he gave to the poor until later. Little John, Will Scarlet and Much the miller’s son are there from the start, and Maid Marian came from the French. The sheriff of Nottingham was real, but we don’t know which. BBC Radio Nottingham ran the vote in 2011.'],
    ],
    fits: 'The red cross is Saint George’s, edged with white, on forest green. The Major Oak in Sherwood, 800 or 1,000 years old, held up on poles, is said to have been his hideout. Yorkshire says that he was from there, and is cross. In 1811 the Luddites, who broke machines, signed their letters from his cave. Derbyshire has a green cross.',
    adopted: '2011',
    know: ['It’s one of very few flags in the world with a made-up character on it. The green is for Sherwood Forest.'],
    remember: 'Robin Hood.',
    like: { 'england-lincolnshire': 'green and blue, with a fleur-de-lis' },
  },
  'england-oxfordshire': {
    text: 'The flag of Oxfordshire has a red ox’s head on white waves across dark blue, with an oak tree and a sheaf of wheat.',
    stories: [
      ['The princess and the ox ford', 'Frideswide was a princess in about 700 who wouldn’t marry. Algar, a prince, chased her to Oxford and was struck blind at the gate. She prayed, and a well came up that made him see. Her church is now the cathedral. Oxen really did wade over the river there. The flag was registered in October 2017.'],
    ],
    fits: 'The white waves are the Thames, which is called the Isis there. The oak and the wheat are for the forests, such as Wychwood, and the farms. The dark blue’s worn against Cambridge, and has been since 1829. Hertfordshire has the same joke with a hart. C. S. Lewis and Tolkien met in a pub. Berkshire’s across the water.',
    adopted: '2017',
    know: ['The ox and the water are another picture of a name: the oxen crossed the River Thames at a ford. The blue is the university’s.'],
    remember: 'Ox and ford.',
    like: { 'england-herefordshire': 'a white bull on dark red' },
  },
  'england-rutland': {
    text: 'The flag of Rutland has a gold horseshoe among gold acorns, on green.',
    stories: [
      ['The horseshoes of Oakham', 'The Ferrers family, whose name’s from the farrier’s iron, held Oakham, and for 500 years or more, any lord who came by for the first time had to pay with a horseshoe. They hang upside down in the great hall, some a metre high, with crowns on. If they were the other way up the devil would sit in them, people there say. King Charles gave one when he was a prince.'],
    ],
    fits: 'Rutland was joined to Leicestershire in 1974, and its people fought for 23 years to be let go. “Multum in parvo”, much in little, is the motto. The acorns are for the forest that was once there. The flag was the council’s until 2015. In 2020 a farmer’s son found a Roman floor in a field there with a story from Homer on it.',
    adopted: '2015',
    know: ['By an old custom, any royal or noble who visits Oakham must give it a horseshoe. More than 200 hang on the walls of the castle.'],
    remember: 'A lucky horseshoe for the smallest county.',
  },
  'england-shropshire': {
    text: 'The flag of Shropshire has three leopards’ faces on blue points, with black marks on yellow.',
    stories: [
      ['Loggerheads', 'The faces are leopards’, or lions’, and people there have called them loggerheads since they were carved on the ends of logs used to break down gates. “At loggerheads” may be from that too. In 1403, at the battle of Shrewsbury, King Henry IV beat Harry Hotspur, and his son, later Henry V, got an arrow in the face that was pulled out with a special tool.'],
    ],
    fits: 'The council had them on gold from 1896, with ermine points like those of the Montgomery family, the first earls. In March 2012 it was made the flag of the shire. “Floreat Salopia”, may Shropshire flourish, is the motto, and its people are Salopians. Herefordshire and Worcestershire lie south of it. Charles Darwin went to school under those lions.',
    adopted: '2012',
    know: ['The leopards are called loggerheads here. Those on Shrewsbury’s arms were first recorded in 1623.'],
    remember: 'Three leopards at loggerheads.',
  },
  'england-somerset': {
    text: 'The flag of Somerset has a red dragon on yellow.',
    stories: [
      ['The cakes and the dragon', 'In the winter of 878 King Alfred hid from the Vikings in the marshes at Athelney. A woman told him to watch her cakes, or loaves, and he let them burn. In the spring he came out, called up the men of Somerset at Egbert’s Stone, and won at Edington. The gold dragon was carried in front of the army of Wessex. Harold had it at Hastings, on the Bayeux Tapestry.'],
    ],
    fits: 'Red on gold is the other way round from Wessex’s. The council had used a red dragon since 1911, with a mace in its claws, which was left off in 2013. Wales has the other red one. Dorset and Wiltshire were in Wessex too, and took a cross and a bustard. Glastonbury’s there, where Arthur is supposed to be buried.',
    adopted: '2013',
    know: ['The dragon was a sign of the kings of Wessex, and King Alfred hid from the Vikings in Somerset. In 2026 people voted to call it Dunkery, after the highest hill on Exmoor.'],
    remember: 'A red dragon that isn’t Welsh: it’s standing up on yellow.',
  },
  'england-staffordshire': {
    text: 'The flag of Staffordshire has a knot of gold rope on a red chevron, over yellow.',
    stories: [
      ['The knot and the noose', 'In a gruesome tale the sheriff of Stafford had three men to hang and only one rope, so he tied it in three loops. The real one’s on the tomb of Joan, Lady of Wake, who died in 1443, and the Stafford family got it from there. It’s a simple overhand knot. It was on potters’ plates, police helmets and railway engines.'],
    ],
    fits: 'The gold and red chevron was the Staffords’ shield. There was a row in 2016 over two flags, one with a lion and one without, and the plain one won. The hoard found in a field at Hammerwich in 2009 had 4,000 bits of Saxon gold. Cheshire, to the north, has its wheat. The regiment took the knot to Africa and Arnhem.',
    adopted: '2016',
    know: ['It’s the Stafford knot, which has been the county’s sign for centuries.'],
    remember: 'The Stafford knot, like a pretzel.',
  },
  'england-suffolk': {
    text: 'The flag of Suffolk has a gold crown and two crossed arrows, on blue.',
    stories: [
      ['The wolf that said “Here”', 'In 869 the Vikings tied King Edmund of East Anglia to a tree and shot him with arrows until he was like a hedgehog, because he wouldn’t give up his faith. Then they threw his head in a wood. His men went about shouting “Where are you?” and heard “Here, here, here!” A wolf was guarding it between its paws. The abbey at Bury St Edmunds was built round him.'],
    ],
    fits: 'He was the patron saint of England before Saint George, and a petition to bring him back failed in 2006 and 2013. The gold and blue are East Anglia’s. Another flag, with a sun and a crown, was tried first. Norfolk was the north folk and Suffolk the south folk. The Wuffings, their kings, were named for a wolf. Constable painted there.',
    adopted: '2017',
    remember: 'A king killed by arrows.',
    like: { 'england-cambridgeshire': 'three crowns' },
  },
  'england-surrey': {
    text: 'The flag of Surrey has blue and gold squares.',
    stories: [
      ['By this I hold', 'In about 1278 King Edward I’s lawyers asked the great lords to show by what right they had their land. John de Warenne, the Earl of Surrey, pulled out a rusty sword. “Here is my warrant,” he said. “My ancestors came with William the Bastard, and won their lands by the sword.” The chequers were on his shield. The family had Lewes and Reigate Castles too.'],
    ],
    fits: 'It’s thought that the squares came from the family of the counts of Vermandois, in France, a cousin. The flag was registered in September 2014. You see chequers on pub signs, and some of them are said to be the Warennes’. Magna Carta was agreed at Runnymede, in the county, in 1215. Sussex, to the south, has six birds. Croatia’s squares are red.',
    adopted: '2014',
    know: ['It’s the coat of arms of the de Warennes, who were Earls of Surrey from the 1080s.'],
    remember: 'A chessboard in blue and gold.',
  },
  'england-east-sussex': {
    text: 'The flag of East Sussex has six gold birds on red, under a gold crown and a wavy line.',
    stories: [
      ['Birds with no feet', 'People in the Middle Ages thought that martlets, a kind of swift, never landed, and so heralds drew them with tufts where their feet should be. A fourth son, who’d get no land, had one on his shield. The six on Sussex’s were first drawn by John Speed on a map in 1611. The crown’s for the kingdom of the South Saxons. The council took this banner in 1975.'],
    ],
    fits: 'The six are for the rapes, or strips, into which the Normans cut Sussex, from the hills to the sea, each with a castle: Hastings, Pevensey, Lewes, Bramber, Arundel and Chichester. “We wunt be druv”, we won’t be pushed about, is what they say there. West Sussex has its birds on blue. The wavy line is for the coast.',
    know: ['This is the county council’s banner. The birds are martlets, which are always drawn without feet, and stand for the six old parts of Sussex.'],
    remember: 'East Sussex is red, with a crown.',
    like: { 'england-west-sussex': 'blue, with a gold stripe' },
    wiki: 'Flag of Sussex',
  },
  'england-west-sussex': {
    text: 'The flag of West Sussex has six gold birds on blue, under a gold band.',
    stories: [
      ['Sir John’s joke', 'The six swallows may be a pun. Sir John de Radynden, a knight of Sussex in the 1300s, had six on his arms, and hirondelle’s the French for a swallow, like the river Arun and the town of Arundel. The council of West Sussex was given its own in 1889 or later, with a gold band to tell it from the other half. Sussex as a whole has had the plain blue one since 2011.'],
    ],
    fits: 'Sussex was a kingdom from 477, when Ælle landed near Selsey, in this half, with three ships. It was the last to turn Christian, after Saint Wilfrid won its people over by teaching them to fish. 16 June, Saint Richard of Chichester’s day, is Sussex Day. In 1865 East and West began to be run apart. Each 5 November Lewes burns crosses. East Sussex has a red field.',
    know: ['This is the county council’s banner. The flag for the whole of Sussex is almost the same, with no band at the top.'],
    remember: 'West Sussex is blue, like the sea.',
    like: { 'england-east-sussex': 'red, with a crown' },
    wiki: 'Flag of Sussex',
  },
  'england-warwickshire': {
    text: 'The flag of Warwickshire has a white bear beside a rough wooden staff, on red.',
    stories: [
      ['Guy of Warwick', 'Guy, in a story that people loved for 500 years, was a steward’s son who killed a giant, a boar and the Dun Cow to win the earl’s daughter, and then lived as a hermit in a cave. An even older earl, Arthgallus, strangled a bear, and another, Morvidus, beat a giant with a tree with the branches torn off. So there’s the bear and there’s the ragged staff.'],
    ],
    fits: 'Richard Neville, the Kingmaker, had it on 600 men’s red coats in the Wars of the Roses. “The rampant bear chained to the ragged staff,” Shakespeare wrote, who was from Stratford. The bear used to have a muzzle and chain, and on the flag of 2016 it’s free. Birmingham and Coventry were in the county until 1974. Worcestershire has pears.',
    adopted: '2016',
    remember: 'A bear with a stick.',
    like: { 'england-kent': 'a horse, and no staff' },
  },
  'england-wiltshire': {
    text: 'The flag of Wiltshire has a golden bird in a green circle, on green and white waves.',
    stories: [
      ['Moonrakers', 'Some men of Wiltshire were pulling smuggled brandy out of a pond with rakes one night, when the customs men came. “We’re after that cheese,” they said, and pointed to the Moon in the water. The officers rode off laughing at such fools. So people there are Moonrakers. The flag, by Mike Prior and with his wife Helen’s drawing, was registered in December 2009.'],
    ],
    fits: 'The green and white are the chalk downs and the grass, and the six bits of the ring are for Avebury’s or Stonehenge’s stones. The male bustard weighs as much as a small child of four or so. Chicks were brought from Russia from 2004, and there’s now a flock of about 100. Dorset and Somerset are its neighbours. There are white horses cut in its hills too.',
    adopted: '2009',
    know: ['It’s a great bustard, one of the heaviest birds that fly. It died out in Britain in 1832, and is being brought back on Salisbury Plain.'],
    remember: 'Green grass, white chalk and a big bird.',
  },
  'england-worcestershire': {
    text: 'The flag of Worcestershire has three black pears on a white shield, over green and blue waves.',
    stories: [
      ['Queen Elizabeth and the pear', 'In August 1575 Queen Elizabeth I came to Worcester. The people had moved a tree full of black pears to a gate where she’d pass. She was pleased that nobody had picked any, and told them to put it on the city’s arms. The black pear’s as hard as wood, and has to be kept till spring and cooked. The flag was chosen by a vote in 2013.'],
    ],
    fits: 'The county council had had the pears since 1947, and the cricket team wears them. The Severn goes through the county, past the cricket ground, which it floods. The last battle of the Civil War was at Worcester in 1651, and Charles II hid in an oak after it. Herefordshire was joined with it from 1974 until 1998. Edward Elgar was from there, and so is the sauce.',
    adopted: '2013',
    know: ['The waves are the River Severn and its green valley. The men of Worcestershire are said to have had a pear tree on their banner at Agincourt.'],
    remember: 'Worcester black pears.',
  },
};
