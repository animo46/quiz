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
    text: 'The flag of Bedfordshire is yellow and red, with wavy blue and white lines across it. A black band down the middle has three white scallop shells.',
    stories: [
      ['A council’s flag for everyone', 'The design comes from the banner of Bedfordshire County Council, which was closed in 2009 when its work was divided between smaller councils. That left the county without a flag that everyone could use. Local people campaigned for one, and the old design was registered as Bedfordshire’s flag in 2014.'],
    ],
    fits: 'Bedfordshire is a small county north of London, and its largest town is Luton. The writer John Bunyan was born near Bedford in 1628. He wrote part of his famous religious story, The Pilgrim’s Progress, while he was in prison there for preaching without permission.',
    adopted: '2014',
    know: ['The wavy lines stand for the River Great Ouse, which flows through the county. The shells come from the coat of arms of the Russell family, the Dukes of Bedford, whose home is Woburn Abbey.'],
    remember: 'Look for three scallop shells, one above the other.',
  },
  'england-berkshire': {
    text: 'The flag of Berkshire is yellow. A reddish-brown stag stands on green grass under the branches of a large oak tree.',
    stories: [
      ['The ghost of Windsor Forest', 'The oak tree is linked with a ghost story about Herne the Hunter, who was said to have looked after the deer in Windsor Forest and to have died hanging from an oak. His ghost is supposed to appear beside the tree at night, wearing antlers on its head. Shakespeare used the legend in his play The Merry Wives of Windsor.'],
    ],
    fits: 'Berkshire is west of London, on the south side of the River Thames, and its largest town is Reading. It is called the Royal County because Windsor Castle, one of the king’s homes, is there. The flag was registered in 2017.',
    adopted: '2017',
    know: ['The stag stands for the royal deer that were kept for hunting. A poem of 1627 says that soldiers from Berkshire carried a picture of a stag under an oak at the Battle of Agincourt in 1415.'],
    remember: 'The stag is for the royal forest at Windsor, in the Royal County of Berkshire.',
  },
  'england-bristol': {
    text: 'The flag of Bristol is red. A sailing ship is coming out from behind a white castle, which stands on a green hill beside the sea.',
    stories: [
      ['A city built on trade by sea', 'For centuries Bristol was one of England’s busiest ports. In 1497 the explorer John Cabot sailed from there to North America. In the 1700s many of the city’s merchants grew rich from the slave trade, and their ships carried about half a million Africans into slavery. In 2020 protesters pulled down a statue of one of those merchants, Edward Colston, and pushed it into the harbour.'],
    ],
    fits: 'Bristol is a city in south-west England, near the mouth of the River Severn. King Edward III made it a county in its own right in 1373. The ship and castle were used on the city’s official seal in the Middle Ages, and later on its coat of arms.',
    know: ['Bristol had one of the largest castles in England. It was pulled down in the 1650s, after the English Civil War.'],
    remember: 'A ship is leaving a castle, for the great port of Bristol.',
    wiki: 'Bristol',
  },
  'england-buckinghamshire': {
    text: 'The flag of Buckinghamshire is red on the left and black on the right. In the middle is a white swan with its wings raised. It has a gold crown around its neck, with a gold chain attached.',
    stories: [
      ['The swan that belonged to dukes', 'In the Middle Ages powerful families used animals as badges, so that their followers could be recognised. The chained swan was the badge of the Dukes of Buckingham. The last of that family to hold the title, Edward Stafford, was executed for treason in 1521, because King Henry VIII feared that he wanted the throne. The county kept the swan as its symbol.'],
    ],
    fits: 'Buckinghamshire is north-west of London. Bletchley Park, where experts broke German codes in the Second World War, is in Milton Keynes. The Paralympic Games grew out of a sports event for injured soldiers at Stoke Mandeville Hospital in 1948.',
    know: ['Red and black were the colours worn by the servants of the Dukes of Buckingham. The flag was registered in 2011.'],
    remember: 'The swan with a chain has stood for Buckinghamshire for hundreds of years.',
  },
  'england-cambridgeshire': {
    text: 'The flag of Cambridgeshire is blue, with two pale green wavy lines across the middle. There are two gold crowns above the lines and one below.',
    stories: [
      ['An older kingdom’s crowns', 'Before England was one country, the east of it was a separate kingdom called East Anglia, which included part of Cambridgeshire. Later artists gave the kingdom a badge of three gold crowns, and several places in the region still use it. In 2015 the public voted for this flag, designed by Brady Ells, which combines the crowns with the county’s river.'],
    ],
    fits: 'Cambridgeshire is in eastern England. It is best known for the University of Cambridge, which was founded in 1209 by scholars who had left Oxford. Much of the north of the county is the Fens, a very flat area that used to be marshland.',
    adopted: '2015',
    know: ['The wavy lines stand for the River Cam. Their pale green is Cambridge blue, the colour worn by the university’s sports teams.'],
    remember: 'There are three crowns, and two wavy lines in the pale colour of Cambridge University.',
    like: { 'england-cheshire': 'three sheaves of wheat around a sword, and no crowns', 'england-suffolk': 'one large crown with two crossed arrows' },
  },
  'england-cheshire': {
    text: 'The flag of Cheshire is dark blue, with three gold sheaves of wheat and a gold sword.',
    stories: [
      ['The county with its own parliament', 'After the Norman Conquest of 1066 Cheshire was put under the control of an earl, because it was on the dangerous border with Wales. The Earls of Chester were given unusual power, and ran the county almost like a separate country, with its own courts and parliament. The title now belongs to the king’s eldest son, the Prince of Wales, who is also the Earl of Chester.'],
    ],
    fits: 'Cheshire is in north-west England, between Wales and Manchester, and its main city is Chester. It is known for its dairy farms and Cheshire cheese. The flag was registered in 2013.',
    adopted: '2013',
    know: ['The three gold sheaves of wheat were the badge of the Earls of Chester in the Middle Ages. The sword is also a symbol of the earls and their power.'],
    remember: 'Three sheaves of wheat surround a sword, the badge of the Earls of Chester.',
    like: { 'england-cambridgeshire': 'three crowns and two wavy lines, and no wheat' },
  },
  'england-city-of-london': {
    text: 'The flag of the City of London is white, with a red cross that reaches the edges. In the top left corner is an upright red sword.',
    stories: [
      ['Is it the dagger that ended a revolt?', 'In 1381 thousands of people marched to London to protest against high taxes, in what is called the Peasants’ Revolt. Their leader, Wat Tyler, met King Richard II, who was 14. An argument broke out, and the mayor of London, William Walworth, stabbed Tyler with a dagger. A popular story says that this is the weapon on the flag. In fact the City was already using the sword a few months earlier.'],
    ],
    fits: 'The City of London is the oldest part of London, covering only about one square mile. It is now a centre of banking, and Saint Paul’s Cathedral is there. It has its own Lord Mayor and its own police force, separate from the rest of London.',
    know: ['The sword stands for Saint Paul, the City’s patron saint, who is said to have been beheaded with one. The red cross is Saint George’s Cross, which is the flag of England.'],
    remember: 'It is England’s flag with a red sword in the corner.',
  },
  'england-cornwall': {
    text: 'The flag of Cornwall is black, with a white cross that reaches the edges.',
    stories: [
      ['Saint Piran and the white metal', 'Saint Piran is the patron saint of Cornwall and of tin miners. In legend, angry kings in Ireland tied him to a millstone and threw him into the sea, but the stone floated and carried him to Cornwall. He later lit a fire on a black stone, and hot white tin flowed out of it in the shape of a cross. The white cross on black is said to show this.'],
    ],
    fits: 'Cornwall is the most south-western county in England. It was one of the world’s main sources of tin and copper. It has its own language, Cornish, which is related to Welsh. Many people there think of themselves as Cornish as much as English.',
    adopted: '1800s',
    know: ['The flag is also called Saint Piran’s Flag. It was first described in writing in 1838. People carry it in parades on Saint Piran’s Day, 5 March.'],
    remember: 'White tin came out of black rock, so there is a white cross on black.',
    like: { 'england-devon': 'a white cross with black edges, on green' },
  },
  'england-cumbria': {
    text: 'The flag of Cumbria has a dark green border with small white flowers and red and white roses. Inside it is a zigzag pattern of blue, white, green and gold.',
    stories: [
      ['A county that existed for 49 years', 'The county council of Cumbria was created in 1974 from two old counties, Cumberland and Westmorland, with parts of Lancashire and Yorkshire. Some people never felt that they belonged to it. In 2023 the council was abolished and replaced by two smaller ones. This design was the banner of the old council. A new flag for Cumbria as a whole was chosen by a public vote in 2025.'],
    ],
    fits: 'Cumbria is in the far north-west of England, on the border with Scotland. It includes the Lake District, with England’s highest mountain, Scafell Pike, and its deepest lake, Wastwater.',
    know: ['The green border and the zigzags suggest the mountains and lakes. The white flowers are grass of Parnassus, which grows in damp places and was a symbol of Cumberland. The roses stand for the areas that came from Lancashire and Yorkshire.'],
    remember: 'The zigzag lines go up and down like the mountains of the Lake District.',
  },
  'england-derbyshire': {
    text: 'The flag of Derbyshire is light blue, with a green cross that has white edges. In the middle of the cross is a gold rose.',
    stories: [
      ['A flag chosen by radio listeners', 'In 2006 Andy Savage, a presenter on BBC Radio Derby, noticed that Derbyshire had no flag of its own. He asked his listeners for ideas, and they helped to choose this design. It was first raised that September.'],
    ],
    fits: 'Derbyshire is in the middle of England. Much of it is in the Peak District, an area of hills and moors that became Britain’s first national park in 1951. In 1932 hundreds of people had walked on to private land there, on the hill Kinder Scout, to demand the right to enjoy the countryside.',
    adopted: '2006',
    know: ['Green stands for the countryside, and blue for the rivers and reservoirs. The rose is a Tudor rose, which has been a badge of the county since the 1470s.'],
    remember: 'It has a green cross for the hills, on blue for the reservoirs.',
    like: { 'england-gloucestershire': 'a blue cross on green, with no rose' },
  },
  'england-devon': {
    text: 'The flag of Devon is green, with a white cross that has black edges.',
    stories: [
      ['One of the first modern county flags', 'Most English counties had no flag that the public could use. In 2003 the BBC’s website for Devon asked people to suggest one. A student, Ryan Sealey, sent in this design, and it won almost half of the votes. It became popular quickly, and many other counties then chose flags of their own.'],
    ],
    fits: 'Devon is in south-west England, next to Cornwall, and has coasts on both the north and the south. Its cities are Exeter and Plymouth. It includes the moors of Dartmoor and is famous for cream teas.',
    adopted: '2003',
    know: ['It is also called Saint Petroc’s Flag, after a Christian leader who set up churches in Devon and Cornwall in the 500s. Green stands for the hills and black for the moors. White stands for the spray of the sea and for the white china clay that is dug there.'],
    remember: 'Devon has a white cross like Cornwall’s, but on green for its hills.',
    like: { 'england-cornwall': 'a white cross on plain black', 'england-dorset': 'a white cross with red edges, on yellow' },
  },
  'england-dorset': {
    text: 'The flag of Dorset is yellow, with a white cross that has red edges.',
    stories: [
      ['The saint whose tomb people reach into', 'Dorset’s flag is also called Saint Wite’s Cross. Saint Wite is thought to have been a holy woman of the 800s who was killed by Vikings. Her bones are still in the church at Whitchurch Canonicorum, a village in Dorset. Her tomb has three holes in it. For centuries sick people have put an arm or leg inside, in the hope of being cured.'],
    ],
    fits: 'Dorset is on England’s south coast. Its cliffs are part of the Jurassic Coast, where many fossils have been found. The writer Thomas Hardy set his novels there, and called the area Wessex after the Saxon kingdom that once covered it. The flag was chosen by a public vote in 2008.',
    adopted: '2008',
    know: ['Yellow stands for the sandy beaches and for Golden Cap, a high cliff on the coast. It is also linked to the gold dragon that was the badge of the kingdom of Wessex.'],
    remember: 'The yellow is for Dorset’s golden beaches and cliffs.',
    like: { 'england-devon': 'a white cross with black edges, on green' },
  },
  'england-durham': {
    text: 'The flag of Durham is blue, with a gold cross and a white lion in each corner. There are black diamonds on the cross and a white rose in the middle.',
    stories: [
      ['The bishops who ruled like kings', 'In the Middle Ages Durham was close to the border with Scotland, and the king needed somebody powerful to defend it. He gave the Bishop of Durham the right to raise an army, make coins and hold his own courts. Later bishops were known as Prince Bishops. They kept some of these powers until 1836. The cross and lions on the flag come from their coat of arms.'],
    ],
    fits: 'County Durham is in north-east England. The city of Durham has a Norman cathedral built around the tomb of Saint Cuthbert. Coal mining was the main industry for more than a century, and thousands of people still march through the city each July at the Durham Miners’ Gala.',
    know: ['The black diamonds stand for coal. This flag is the banner of the county council. County Durham has another flag, chosen by a public vote in 2013, which shows Saint Cuthbert’s cross on gold and blue.'],
    remember: 'The four lions are from the arms of the powerful bishops of Durham.',
    wiki: 'Flag of County Durham',
  },
  'england-east-riding-of-yorkshire': {
    text: 'The flag of the East Riding of Yorkshire is blue on the left and green on the right, with a large white rose in the middle.',
    stories: [
      ['What a riding is', 'The Vikings who ruled Yorkshire divided it into three parts, called the North, West and East Ridings. The word “riding” comes from their word for a third. In 1974 the East Riding was abolished as a local government area, and most of it became part of a new county called Humberside. Many people disliked this, and the East Riding was brought back in 1996. This flag was chosen by a public vote in 2013.'],
    ],
    fits: 'The East Riding is on the north-east coast of England, around the city of Hull. It is mostly farmland and low hills.',
    adopted: '2013',
    know: ['The white rose is the symbol of Yorkshire. It was a badge of the royal House of York in the 1400s. Blue is the colour of Yorkshire’s flag, and green stands for the farmland.'],
    remember: 'It has Yorkshire’s white rose, with half of the background in green for farmland.',
    wiki: 'Flags and symbols of Yorkshire',
  },
  'england-essex': {
    text: 'The flag of Essex is red, with three curved white swords, one above another. Each sword has a gold handle and a small notch in its blade.',
    stories: [
      ['The swords of the Saxons', 'The Saxons were people from northern Germany who settled in England from the 400s. They carried a long knife or short sword called a seax, and their name may come from it. Essex was a separate kingdom, and its name means “East Saxons”. In the 1600s historians wrote that its kings had used three seaxes as their badge. There is no evidence that they did, but the county adopted the design.'],
    ],
    fits: 'Essex is in eastern England, between London and the North Sea. Colchester, in the north of the county, was the first capital of Roman Britain.',
    know: ['Real seaxes were straight. The curved shape with a notch was invented by later artists.'],
    remember: 'The swords are seaxes, for the East Saxons of Essex.',
  },
  'england-gloucestershire': {
    text: 'The flag of Gloucestershire is light green, with a blue cross that has cream edges.',
    stories: [
      ['A flag for a 1,000th birthday', 'In 2008 Gloucestershire celebrated 1,000 years as a county. To mark this, the High Sheriff, who is the king or queen’s representative there, held a competition for a county flag. The winner was Jeremy Bentall, and his design was first raised that March.'],
    ],
    fits: 'Gloucestershire is in south-west England. Britain’s longest river, the Severn, runs through it. The Cotswold Hills are in the east, with many villages built from pale yellow stone, and the Forest of Dean is in the west.',
    adopted: '2008',
    know: ['Blue stands for the River Severn, green for the fields and woods, and cream for the stone of the Cotswolds.'],
    remember: 'It has a blue cross for the River Severn, on green for the fields.',
    like: { 'england-derbyshire': 'a green cross on light blue, with a gold rose' },
  },
  'england-hampshire': {
    text: 'The flag of Hampshire is red on top and gold below. There is a gold crown on the red half and a red rose on the gold half.',
    stories: [
      ['King Alfred’s county', 'In the 800s the south of England was a kingdom called Wessex, and Winchester, in Hampshire, was its main city. Its king, Alfred the Great, stopped the Vikings from conquering his kingdom. His family went on to rule all of England. The crown on the flag is a reminder that Hampshire was at the centre of their power.'],
    ],
    fits: 'Hampshire is on the south coast, and its largest cities are Southampton and Portsmouth. Portsmouth has been a base for the Royal Navy for centuries. A rose and crown have been a badge of the county for hundreds of years, and the flag was registered in 2019.',
    adopted: '2019',
    know: ['The American state of New Hampshire was named after the county.'],
    remember: 'It has a crown above a rose, like the pub name the Rose and Crown.',
  },
  'england-herefordshire': {
    text: 'The flag of Herefordshire is dark red. At the top is a white bull’s head, and below it are wavy white and blue lines.',
    stories: [
      ['The cattle that spread around the world', 'In the 1700s farmers in Herefordshire bred a type of cow that grew quickly on grass alone. The animals became known as Hereford cattle, and have reddish-brown bodies and white faces. They were taken to the United States in 1817, and were tough enough to live outdoors on the open plains. There are now more than five million of them in over 50 countries.'],
    ],
    fits: 'Herefordshire is in the west of England, on the border with Wales. It is a farming county, known for beef and cider. The flag was chosen by a public vote and registered in 2019.',
    adopted: '2019',
    know: ['The wavy lines stand for the River Wye. The dark red stands for the county’s red soil and also matches the colour of the cattle.'],
    remember: 'The bull is a Hereford, a breed named after the county.',
    like: { 'england-oxfordshire': 'a red ox’s head on dark blue, with a tree and a sheaf of wheat' },
  },
  'england-hertfordshire': {
    text: 'The flag of Hertfordshire has wavy blue and white lines. In the middle is a yellow shield with a brown stag lying down.',
    stories: [
      ['A picture of the county’s name', 'Hertfordshire is named after the town of Hertford. A hart is an old word for a male deer, and a ford is a shallow place where a river can be crossed. The flag turns the name into a picture: a hart on the shield, with water behind it. Coats of arms often use a visual joke like this.'],
    ],
    fits: 'Hertfordshire is just north of London. Elizabeth I spent much of her childhood at Hatfield, and heard there in 1558 that she had become queen. The design was first used by the county council in 1925. The council allowed everyone to use it as the county’s flag in 2008.',
    adopted: '2008',
    know: ['The wavy lines stand for the county’s many rivers.'],
    remember: 'Hart and ford make Hertford.',
  },
  'england-isle-of-wight': {
    text: 'The flag of the Isle of Wight is light blue at the top, with a white diamond that has a small notch in its upper edge. Below it are wavy lines in dark blue and white.',
    stories: [
      ['The king who got stuck in a window', 'In 1648, near the end of the English Civil War, King Charles I was held prisoner in Carisbrooke Castle, on the Isle of Wight. He planned to escape through a window, but he got stuck between the bars. A second attempt also failed. He was taken back to the mainland, and was executed in London in January 1649.'],
    ],
    fits: 'The Isle of Wight is an island off the south coast of England. It is a popular place for holidays, and the town of Cowes holds a famous sailing festival each summer. Queen Victoria had a home there, Osborne House, and died in it in 1901. The flag was chosen by a public vote and registered in 2009.',
    adopted: '2009',
    know: ['The white diamond is the shape of the island. The notch at the top is the mouth of the River Medina, at Cowes. The wavy lines are the sea.'],
    remember: 'It is a map: a diamond-shaped island above the waves.',
  },
  'england-kent': {
    text: 'The flag of Kent is red, with a white horse standing on its back legs.',
    stories: [
      ['The brothers named after horses', 'According to legend, two brothers from northern Germany, Hengist and Horsa, landed in Kent in the 400s and founded its first kingdom. Their names both mean “horse”, and they were said to have fought under the banner of a white one. Historians aren’t sure that they really existed. Lower Saxony, in northern Germany, also has a white horse as its symbol.'],
    ],
    fits: 'Kent is in the south-east corner of England, the part closest to France. Its main port is Dover, and the Channel Tunnel begins near Folkestone. The head of the Church of England is based at Canterbury Cathedral.',
    know: ['The county’s motto is “Invicta”, Latin for “undefeated”. A legend says that the people of Kent never surrendered to William the Conqueror in 1066, but agreed to peace if they could keep their own laws.'],
    remember: 'Think of the white horse of Kent, which is also on the county’s cricket badge.',
    like: { 'england-warwickshire': 'a white bear with a wooden post' },
  },
  'england-lancashire': {
    text: 'The flag of Lancashire is yellow, with a large red rose in the middle.',
    stories: [
      ['The Wars of the Roses', 'In the 1400s two branches of the royal family, the House of Lancaster and the House of York, fought each other for the throne of England. The red rose came to stand for Lancaster and the white rose for York, so the fighting is now called the Wars of the Roses. It ended when Henry Tudor became king in 1485. He joined the two roses into one badge, the red and white Tudor rose.'],
    ],
    fits: 'Lancashire is in north-west England. In the 1800s it was the centre of the world’s cotton industry. Manchester and Liverpool were part of the county until 1974. The flag was registered in 2008.',
    adopted: '2008',
    know: ['Many people expected the rose to be on a white background. The Scottish town of Montrose had already registered a red rose on white, so Lancashire used yellow.'],
    remember: 'Lancashire has a red rose, and Yorkshire has a white one.',
  },
  'england-leicestershire': {
    text: 'The flag of Leicestershire has a jagged line across it, red above and white below. A red fox is running along the bottom, and there is a white flower with black marks at the top.',
    stories: [
      ['The home of fox hunting', 'Modern fox hunting began in Leicestershire in the 1700s. A landowner, Hugo Meynell, bred faster dogs, so that riders could gallop after foxes across the open fields. The sport drew rich people from all over the country. Hunting foxes with dogs was banned in England in 2004. The fox is still the symbol of the county, and Leicester City football team are called the Foxes.'],
    ],
    fits: 'Leicestershire is in the middle of England. In 2012 the bones of King Richard III were discovered under a car park in the city of Leicester. The flag was registered in 2021, and Leicestershire was the last of England’s historic counties to get one.',
    adopted: '2021',
    know: ['The flower was a badge of the Earls of Leicester in the Middle Ages. The jagged pattern comes from another of them, Simon de Montfort, who called an early form of parliament in 1265.'],
    remember: 'The fox is on the badge of Leicester City too.',
  },
  'england-lincolnshire': {
    text: 'The flag of Lincolnshire has a red cross with yellow edges. Two of the corners are green and two are blue. In the middle of the cross is a yellow fleur-de-lis, a simple drawing of a lily.',
    stories: [
      ['Chosen by the public', 'In 2005 BBC Radio Lincolnshire and a local magazine held a competition to find a flag for the county. The public voted for a design by Michelle Andrews. It was one of the first English county flags to be chosen in this way.'],
    ],
    fits: 'Lincolnshire is a large farming county on the east coast. Much of it is very flat. Lincoln Cathedral is thought to have been the tallest building in the world for more than 200 years, until its spire blew down in 1548.',
    adopted: '2005',
    know: ['Green stands for the fields, blue for the sea and the wide skies, and yellow for the crops. The fleur-de-lis is a symbol of the Virgin Mary, the patron saint of Lincoln Cathedral, and has long been used by the city.'],
    remember: 'The green and blue are for the flat fields and big skies of Lincolnshire.',
    like: { 'england-nottinghamshire': 'all green behind the cross, with Robin Hood in the middle' },
  },
  'england-norfolk': {
    text: 'The flag of Norfolk is yellow on the left and black on the right. A wide white band covered in small black marks runs from corner to corner.',
    stories: [
      ['The earl who lost everything', 'The design is linked to Ralph de Gael, who was Earl of Norfolk in the years after the Norman Conquest of 1066. In 1075 he joined a plot against King William the Conqueror, which was planned at his own wedding feast. The plot failed. Ralph fled abroad to Brittany, and his wife, Emma, defended Norwich Castle for three months before she was allowed to join him.'],
    ],
    fits: 'Norfolk is on the east coast of England, and its main city is Norwich. It includes the Broads, a network of lakes and rivers that is popular for boating. Admiral Nelson was born there. The county council began to use the design in 1904, and it was registered as the county’s flag in 2014.',
    adopted: '2014',
    know: ['The black marks stand for ermine, the white winter fur of the stoat with its black tail tips. Ermine is also the symbol of Brittany, in France, which is where Ralph de Gael’s family came from.'],
    remember: 'Its yellow is like that of Norwich City, the football team called the Canaries.',
  },
  'england-northamptonshire': {
    text: 'The flag of Northamptonshire is dark red, with a gold cross that has black edges. In the middle of the cross is a red rose.',
    stories: [
      ['The county that made England’s shoes', 'Northampton has been famous for shoemaking for centuries. During the English Civil War of the 1640s it supplied thousands of pairs of boots to the army of Parliament. Shoemakers were known as cobblers, and the town’s football team is still called the Cobblers.'],
    ],
    fits: 'Northamptonshire is in the middle of England. Princess Diana’s family home, Althorp, is there. Mary, Queen of Scots was executed in the county, at Fotheringhay Castle, in 1587. The flag was chosen by a public vote and registered in 2014.',
    adopted: '2014',
    know: ['The county is called the Rose of the Shires. The cross stands for Northamptonshire’s position as a crossroads in the middle of the country. Dark red and gold have been worn by its cricket team.'],
    remember: 'The rose in the middle is for the Rose of the Shires.',
  },
  'england-northumberland': {
    text: 'The flag of Northumberland is made of red and yellow blocks. Yellow blocks and red ones alternate along the top and bottom, and there is solid red across the middle.',
    stories: [
      ['The saint who was a king', 'In the 600s the north of England was a kingdom called Northumbria. Oswald, its king, helped to spread Christianity there and was made a saint after he died in battle in 642. The historian Bede wrote that a banner of purple and gold was hung over his tomb. Northumberland’s red and yellow are said to come from it.'],
    ],
    fits: 'Northumberland is the most northern county of England, on the border with Scotland. It has more castles than any other county, because of centuries of fighting between the English and the Scots. Hadrian’s Wall, built by the Romans, runs across the south of it.',
    adopted: '1951',
    know: ['The county council was given the design in 1951, and allowed everyone to use it as the county’s flag in 1995.'],
    remember: 'The blocks look like the stones in Hadrian’s Wall.',
  },
  'england-nottinghamshire': {
    text: 'The flag of Nottinghamshire is green, with a red cross that has white edges. In the middle is a white shield showing a green Robin Hood with a bow and arrow.',
    stories: [
      ['The legend of Robin Hood', 'Robin Hood is the hero of stories that have been told since the Middle Ages. He was an outlaw who lived in Sherwood Forest, in Nottinghamshire, with a band of followers, and his enemy was the Sheriff of Nottingham. In later versions he steals from the rich to give to the poor. Nobody knows whether he was based on a real person.'],
    ],
    fits: 'Nottinghamshire is in the middle of England, and its main city is Nottingham. The flag was chosen by the public in 2011, in a vote run by BBC Radio Nottingham.',
    adopted: '2011',
    know: ['The green background stands for Sherwood Forest. An ancient tree there, the Major Oak, is said to have been Robin Hood’s hiding place. The red cross is Saint George’s Cross, from the flag of England.'],
    remember: 'Robin Hood is on the flag, on forest green.',
    like: { 'england-lincolnshire': 'green and blue corners, with a yellow lily in the middle' },
  },
  'england-oxfordshire': {
    text: 'The flag of Oxfordshire is dark blue, with two wavy white bands running from corner to corner. In the middle is a red ox’s head. There is a gold sheaf of wheat at the top right and a gold oak tree at the bottom left.',
    stories: [
      ['A picture of the city’s name', 'Oxford grew up beside a ford, a shallow place where farmers could take their oxen across the River Thames. That is what the name means, and the flag shows it with an ox between two bands of water. The design was based on the badge of the county council, and was registered as the county’s flag in 2017.'],
    ],
    fits: 'Oxfordshire is west of London. The University of Oxford, founded in the 1100s, is the oldest in the English-speaking world. The writers J. R. R. Tolkien and C. S. Lewis both taught there.',
    adopted: '2017',
    know: ['Dark blue is the colour of Oxford University. The oak tree stands for the county’s forests and the wheat for its farms.'],
    remember: 'An ox and a ford make Oxford.',
    like: { 'england-herefordshire': 'a white bull’s head on dark red' },
  },
  'england-rutland': {
    text: 'The flag of Rutland is green, with a large gold horseshoe in the middle and gold acorns all around it.',
    stories: [
      ['The town that collects horseshoes', 'Oakham, the main town in Rutland, has an unusual custom. Any king, queen or lord who visits for the first time must give the town a horseshoe. More than 200 of them hang on the walls of Oakham Castle, and some are huge and highly decorated. They may come from the Ferrers family, who owned the castle and whose name was linked with the French word for iron.'],
    ],
    fits: 'Rutland, in the middle of England, is the country’s smallest historic county. In 1974 it was made part of Leicestershire. Its people campaigned to become separate again, and succeeded in 1997. The flag was registered in 2015.',
    adopted: '2015',
    know: ['The acorns stand for the forest that once covered much of the county. Rutland’s motto is “Multum in parvo”, Latin for “Much in little”.'],
    remember: 'A lucky horseshoe, for the county whose castle is full of them.',
  },
  'england-shropshire': {
    text: 'The flag of Shropshire has jagged areas of blue and yellow. There are three gold leopards’ faces on the blue, and small black marks on the yellow.',
    stories: [
      ['The faces called loggerheads', 'People in Shropshire call the three leopards’ faces “loggerheads”. One explanation is that faces like these used to be carved on the ends of logs, which soldiers used to break down gates. Shrewsbury, the county’s main town, has three of them on its coat of arms, and they were officially recorded there in 1623.'],
    ],
    fits: 'Shropshire is in the west of England, on the border with Wales. Ironbridge, one of the places where the Industrial Revolution began, has the world’s first major iron bridge, opened in 1781. Charles Darwin was born in Shrewsbury. The flag was registered in 2012.',
    adopted: '2012',
    know: ['The black marks stand for ermine, a white fur with black tail tips that was worn by nobles. The design comes from the coat of arms that the county council was given in 1896.'],
    remember: 'Look for the three leopards’ faces.',
  },
  'england-somerset': {
    text: 'The flag of Somerset is yellow, with a red dragon standing on its back legs.',
    stories: [
      ['Alfred’s hiding place', 'In the winter of 878 Vikings had overrun the kingdom of Wessex, in the south of England. Its king, Alfred the Great, hid from them in the marshes at Athelney, in Somerset. A well-known legend says that while he was there, a woman asked him to watch her cakes and he let them burn. That spring he gathered an army and defeated the Vikings. A dragon was a badge of the kings of Wessex.'],
    ],
    fits: 'Somerset is in south-west England. It is known for cider, Cheddar cheese and the Glastonbury music festival. The county council had used a red dragon since 1911, and this flag was chosen by a public vote in 2013.',
    adopted: '2013',
    know: ['In 2026 people in Somerset voted to give the dragon a name. They chose Dunkery, after the highest hill in the county.'],
    remember: 'Somerset’s red dragon stands up on a yellow background. The dragon on the flag of Wales is walking, on green and white.',
  },
  'england-staffordshire': {
    text: 'The flag of Staffordshire is yellow, with a wide red arrow shape pointing up. On the red is a gold rope tied in a loose knot with three loops.',
    stories: [
      ['The gruesome story of the knot', 'The knot is called the Stafford knot. In a popular story, the sheriff of Stafford had to hang three criminals but had only one rope, so he tied it in three loops to hang them all at once. In fact, the knot was a badge of the Stafford family, who were powerful in the 1400s. It has been used in the county ever since, on everything from pottery to police badges.'],
    ],
    fits: 'Staffordshire is in the middle of England. The city of Stoke-on-Trent is famous for its pottery. In 2009 a man with a metal detector found the Staffordshire Hoard, the largest collection of Anglo-Saxon gold ever discovered. The flag was registered in 2016.',
    adopted: '2016',
    know: ['The red arrow shape on yellow comes from the coat of arms of the Stafford family.'],
    remember: 'The Stafford knot is shaped like a pretzel.',
  },
  'england-suffolk': {
    text: 'The flag of Suffolk is blue, with a large gold crown. Two gold arrows cross behind it.',
    stories: [
      ['The king who was killed with arrows', 'In 869 a Viking army invaded East Anglia, a kingdom in the east of England. It captured the king, Edmund, and told him to give up his Christian faith. He refused, so the Vikings tied him to a tree, shot him with arrows and cut off his head. Legend says that his followers found the head being guarded by a wolf. He was made a saint and was buried at Bury St Edmunds, a town named after him.'],
    ],
    fits: 'Suffolk is on the east coast of England, and its largest town is Ipswich. The ship burial of an Anglo-Saxon king, full of treasure, was found there at Sutton Hoo in 1939. Saint Edmund was one of England’s patron saints before Saint George. The flag was registered in 2017.',
    adopted: '2017',
    know: ['The crown is for Edmund as a king, and the arrows are for the way that he died.'],
    remember: 'A crown and arrows, for a king who was killed by arrows.',
    like: { 'england-cambridgeshire': 'three small crowns and two wavy lines, and no arrows' },
  },
  'england-surrey': {
    text: 'The flag of Surrey is covered in blue and gold squares, like a chessboard.',
    stories: [
      ['The earl and his rusty sword', 'The pattern was the coat of arms of the de Warenne family, who were Earls of Surrey in the Middle Ages. In the 1270s King Edward I sent officials to ask landowners to prove that their land was really theirs. According to a famous story, John de Warenne held up an old rusty sword. He said that his ancestors had won the land with it when they came with William the Conqueror.'],
    ],
    fits: 'Surrey is just south-west of London. King John agreed to Magna Carta, a document that limited the power of English kings, at Runnymede in Surrey in 1215. The flag was registered in 2014.',
    adopted: '2014',
    remember: 'It looks like a chessboard in blue and gold.',
  },
  'england-east-sussex': {
    text: 'The flag of East Sussex is red, with six gold birds. Above them are a wavy white line and a gold crown.',
    stories: [
      ['The birds that never land', 'The birds are martlets, which are based on swallows or swifts. In the Middle Ages people believed that they never landed, so artists drew them without feet. Six martlets have been used as the badge of Sussex since at least 1611, when they appeared on a map. They are said to stand for the six areas, called rapes, into which the Normans divided the county.'],
    ],
    fits: 'East Sussex is on the south coast of England and includes the towns of Hastings and Eastbourne. William the Conqueror defeated King Harold there, at the Battle of Hastings, in 1066. Sussex was divided into two counties for local government, East and West.',
    know: ['This is the banner of East Sussex County Council, which began to use it in 1975. The crown is a reminder that Sussex was once a separate kingdom, whose name means “South Saxons”. The wavy line stands for the sea.'],
    remember: 'East Sussex is red, with a crown. West Sussex is blue, with a gold band at the top.',
    like: { 'england-west-sussex': 'blue behind the birds, with a plain gold band at the top' },
    wiki: 'Flag of Sussex',
  },
  'england-west-sussex': {
    text: 'The flag of West Sussex is blue, with six gold birds. There is a wide gold band across the top.',
    stories: [
      ['A joke about swallows', 'The birds are martlets, which are based on swallows. Nobody is certain why they became the badge of Sussex. One idea is that they were a visual joke in the coat of arms of Sir John de Radynden, a knight from Sussex in the 1300s. The French word for a swallow is “hirondelle”, which sounds a little like Arundel, an important town in the county.'],
    ],
    fits: 'West Sussex is on the south coast of England. It includes the city of Chichester and the seaside town of Worthing. Sussex was a separate kingdom from the 400s, and was later divided into two counties for local government, East and West.',
    know: ['This is the banner of West Sussex County Council. The historic county of Sussex has its own flag, with the same six gold birds on plain blue.'],
    remember: 'West Sussex is blue, with a gold band at the top. East Sussex is red, with a crown.',
    like: { 'england-east-sussex': 'red behind the birds, with a crown and a wavy line at the top' },
    wiki: 'Flag of Sussex',
  },
  'england-warwickshire': {
    text: 'The flag of Warwickshire is red. A white bear stands on its back legs, holding a rough wooden post.',
    stories: [
      ['The bear and the ragged staff', 'The bear and the post, known as a ragged staff, were badges of the Earls of Warwick. Legends say that one early earl killed a bear with his bare hands, and that another killed a giant with a tree whose branches he had torn off. The most famous earl to use the badge was Richard Neville, called the Kingmaker because he helped to put two different kings on the throne in the 1400s.'],
    ],
    fits: 'Warwickshire is in the middle of England. William Shakespeare was born there, at Stratford-upon-Avon, in 1564. Birmingham and Coventry were partly or wholly in the county until 1974. The flag was registered in 2016.',
    adopted: '2016',
    know: ['On older versions of the badge the bear wears a muzzle and is chained to the staff. On the flag it is free.'],
    remember: 'The bear and staff are the badge of the Earls of Warwick.',
    like: { 'england-kent': 'a white horse on red, with no post' },
  },
  'england-wiltshire': {
    text: 'The flag of Wiltshire has curved green and white stripes. In the middle is a green circle with a large golden bird.',
    stories: [
      ['The return of the great bustard', 'The bird is a great bustard, one of the heaviest birds that can fly. Great bustards used to live on Wiltshire’s open grassland, but hunting wiped them out in Britain in 1832. From 2004 young birds were brought from Russia, and later from Spain, and released on Salisbury Plain. There is now a small group living and breeding there.'],
    ],
    fits: 'Wiltshire is in south-west England. Its best-known sight is Stonehenge, a circle of huge stones put up about 4,500 years ago. The flag was designed by Mike Prior and registered in 2009.',
    adopted: '2009',
    know: ['Green stands for the grass and white for the chalk that lies beneath it. The ring around the bird is split into six parts, for the stone circles at Stonehenge and Avebury.'],
    remember: 'A great bustard stands in front of green grass and white chalk.',
  },
  'england-worcestershire': {
    text: 'The flag of Worcestershire has wavy green and blue stripes with white lines between them. In the middle is a white shield with three black pears.',
    stories: [
      ['The queen and the pear tree', 'In 1575 Queen Elizabeth I visited the city of Worcester. The story goes that a tree covered in black pears had been moved to a place where she would pass it. She was impressed that nobody had picked the fruit, and said that the city could add pears to its coat of arms. The Worcester black pear is a very hard fruit that has to be cooked before it is eaten.'],
    ],
    fits: 'Worcestershire is in the west of England. The composer Edward Elgar was born there, and Worcestershire sauce was first made in the city of Worcester in the 1830s. The flag was chosen by a public vote in 2013.',
    adopted: '2013',
    know: ['The wavy blue stripes stand for the River Severn, and the green ones for the valley that it flows through. Black pears are also the badge of the county’s cricket team.'],
    remember: 'The fruit is the Worcester black pear.',
  },
};
