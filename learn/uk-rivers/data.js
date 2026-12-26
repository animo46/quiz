// The Rivers of the UK learning page: what to say about each river in the quiz (quizzes/map/topics/rivers.js), by its code.
//
//   line    one line under the name: what sets it apart
//   miles   its length
//   rises, ends
//   text    a short summary, in our own words
//   stories the tales told about it, each with a title: [title, text]
//   fits    where it sits among the other rivers and in the country's story
//   know    things worth knowing that the stories leave out (optional)
//   stops   places along it from the source down: [name, county or council area, latitude, longitude]. The map marks
//           each one on the river's line (or where it is, if the line doesn't reach it). Add true to the best known
//           where the names are crowded: it's named first
//   joins   codes of rivers in the quiz that meet it, shown as buttons
//   others  rivers that join it and aren't in the quiz
//
// Facts are from each river's Wikipedia article, linked at the foot of its page. After a change: npm run check-learn

export const RIVERS = {
  // England, and the borders with Wales and Scotland
  severn: {
    line: 'The longest river in Great Britain', miles: 220, rises: 'Plynlimon, mid Wales', ends: 'Severn Estuary',
    text: 'The Severn rises in the Cambrian Mountains and makes a long loop through Shropshire before turning south to the Bristol Channel. It carries more water than any other river in England and Wales.',
    stories: [
      ['Sabrina', 'An old Welsh story says that King Locrinus loved Estrildis, a German princess, and had a daughter by her, Hafren. His angry queen, Gwendolen, drowned them both in the river, and ordered that it should carry the girl’s name for ever. The Romans called her Sabrina. Milton put her in a play as a kind spirit of the water.'],
      ['The first iron bridge', 'In 1709 Abraham Darby, a Quaker, found out how to make iron with coke at Coalbrookdale, by the river in Shropshire. His grandson, Abraham Darby III, put up the Iron Bridge in 1779, joined together like a piece of carpentry, as nobody knew how to build in iron. It left him in debt for life. People came from all over Europe to see it.'],
    ],
    fits: 'The Severn is the longest river in Britain, a few miles longer than the Thames. It rises on the same Welsh hill as the Wye, goes the long way round by Shrewsbury and Worcester, and meets it again near the sea. It was once one of the busiest rivers in Europe for trade. Its tide is one of the highest in the world, and people have argued for a century about making power from it.',
    know: ['A tidal bore, a wave that runs upstream, forms below Gloucester. The biggest come in spring.'],
    stops: [['Plynlimon', 'Powys', 52.468, -3.735], ['Newtown', 'Powys', 52.513, -3.314], ['Welshpool', 'Powys', 52.66, -3.147], ['Shrewsbury', 'Shropshire', 52.708, -2.754], ['Ironbridge', 'Shropshire', 52.627, -2.485], ['Worcester', 'Worcestershire', 52.192, -2.224], ['Tewkesbury', 'Gloucestershire', 51.993, -2.158], ['Gloucester', 'Gloucestershire', 51.866, -2.25]],
    joins: ['teme', 'avon-warwickshire', 'wye', 'usk', 'avon-bristol'], others: 'Vyrnwy, Tern and Worcestershire Stour',
  },
  thames: {
    line: 'The longest river entirely in England', miles: 215, rises: 'Thames Head, Gloucestershire', ends: 'Thames Estuary, North Sea',
    text: 'The Thames crosses southern England from the Cotswolds to the North Sea, by way of Oxford, Reading and London. Below Teddington Lock it is tidal, and that stretch is called the Tideway.',
    stories: [
      ['The Great Stink', 'London’s sewage used to go straight into the Thames. In the hot summer of 1858 it smelled so bad that Parliament’s curtains were soaked in lime, and members ran out holding their noses. They gave Joseph Bazalgette, an engineer, the money for 1,100 miles of sewers. By luck it also ended cholera. The river was declared dead in 1957, and now has seals and seahorses in it.'],
      ['Frost fairs', 'The river used to be wider and slower, and old London Bridge held it back like a dam, so in very cold winters it froze. People put up tents, roasted oxen and even printed cards on the ice. The last fair was in February 1814, when an elephant was led across by Blackfriars Bridge. A new bridge in 1831 let the water run faster, and it hasn’t frozen there since.'],
    ],
    fits: 'The Thames is why London is where it is: the Romans built it at the lowest place that they could bridge. King John signed Magna Carta beside it at Runnymede in 1215. It was once the busiest port in the world, and now most ships stop at Tilbury. Since 1982 the Thames Barrier, a row of steel gates, has kept the North Sea out of the city. Only the Severn is longer in Britain.',
    know: ['It has 45 locks, each with a weir beside it.', 'There are more than 80 islands in it.'],
    stops: [['Thames Head', 'Gloucestershire', 51.694, -2.03], ['Oxford', 'Oxfordshire', 51.752, -1.258], ['Reading', 'Berkshire', 51.459, -0.97], ['Henley-on-Thames', 'Oxfordshire', 51.536, -0.903], ['Windsor', 'Berkshire', 51.484, -0.609], ['London', 'Greater London', 51.507, -0.1, true], ['Gravesend', 'Kent', 51.444, 0.37]],
    joins: ['medway'], others: 'Cherwell, Kennet, Wey, Mole and Lea',
  },
  trent: {
    line: 'The third-longest river in the UK', miles: 185, rises: 'Biddulph Moor, Staffordshire', ends: 'Humber Estuary',
    text: 'The Trent starts in north Staffordshire, swings south and east through the Midlands, then turns north to meet the Yorkshire Ouse. Together they become the Humber.',
    stories: [
      ['The king and the tide', 'King Canute is said to have sat on his throne and ordered the tide to stop. He wanted to show his flattering courtiers that he couldn’t do it. One story puts it at Gainsborough, on the Trent, where he had his camp and where a bore called the Aegir runs upstream in spring. His father, Sweyn Forkbeard, died there in 1014 after five weeks as king of England.'],
      ['Beer', 'The water of the wells at Burton, beside the Trent, is full of gypsum, and it makes pale beer clear and bitter. By the 1880s one bottle in four sold in Britain came from there. The red triangle of Bass, one of its brewers, was the first trade mark ever registered in Britain, in 1876.'],
    ],
    fits: 'The Trent is the third longest river in Britain, after the Severn and the Thames, and people used it as the line between north and south. It’s odd for a river to turn north, as it does. Stoke, Nottingham and Newark all stand on it. Its water once cooled so many coal power stations that the valley was called Megawatt Valley. The last one, at Ratcliffe, shut in 2024.',
    know: ['A flood in February 1795 damaged nearly every bridge along it.', 'Its largest tributary, the Tame, brings almost a quarter of its water.'],
    stops: [['Biddulph Moor', 'Staffordshire', 53.117, -2.137], ['Stoke-on-Trent', 'Staffordshire', 53.0, -2.18], ['Burton upon Trent', 'Staffordshire', 52.807, -1.63], ['Nottingham', 'Nottinghamshire', 52.94, -1.13], ['Newark-on-Trent', 'Nottinghamshire', 53.077, -0.81], ['Gainsborough', 'Lincolnshire', 53.4, -0.777]],
    joins: ['derwent-derbyshire', 'ouse'], others: 'Sow, Tame, Dove and Soar',
  },
  'great-ouse': {
    line: 'The fifth-longest river in the UK', miles: 143, rises: 'Syresham, Northamptonshire', ends: 'The Wash, at King’s Lynn',
    text: 'The Great Ouse winds slowly from Northamptonshire through Bedford and across the flat Fens to the Wash. It is the longest of several British rivers called Ouse.',
    stories: [
      ['Draining the Fens', 'In the 1630s the Earl of Bedford hired a Dutchman, Cornelius Vermuyden, to drain the Fens. He cut the river a new straight way to the sea. The local people, who lived by catching eels and wildfowl, smashed his banks at night and were called the Fen Tigers. The land did dry out, and then it shrank. Some of it is now below the sea, with the river running above the fields.'],
      ['King John’s treasure', 'In October 1216 King John was running from his own barons. He went round by land while his baggage train took a short cut over the sands of the Wash, near the river’s mouth. The tide and the quicksand took the lot, wagons, crown jewels and all, it’s said. He was dead within a week. People have been looking for it ever since.'],
    ],
    fits: 'The Great Ouse is the fourth longest river in Britain. It drains most of the east Midlands and the Fens, and the Cam joins it. Bedford and Ely stand on it, and King’s Lynn, at its mouth, was once one of England’s biggest ports. John Bunyan wrote The Pilgrim’s Progress in Bedford’s prison. Before trains it took coal and corn into the middle of England.',
    know: ['The Ouse Washes, between two straight channels dug across the Fens, are the largest area of washland in the UK.', 'The 1944 Boat Race was held on it instead of the Thames.'],
    stops: [['Syresham', 'Northamptonshire', 52.066, -1.08], ['Buckingham', 'Buckinghamshire', 52, -0.988], ['Bedford', 'Bedfordshire', 52.135, -0.467], ['Huntingdon', 'Cambridgeshire', 52.33, -0.183], ['Ely', 'Cambridgeshire', 52.397, 0.27], ['King’s Lynn', 'Norfolk', 52.754, 0.392]],
    joins: ['cam'], others: 'Tove, Ouzel, Lark and Little Ouse',
  },
  wye: {
    line: 'The fourth-longest river in the UK', miles: 155, rises: 'Plynlimon, mid Wales', ends: 'Severn Estuary, at Chepstow',
    text: 'The Wye rises on the same mountain as the Severn but takes a more direct way south, through Hereford and a deep wooded gorge. Its last stretch forms part of the border between England and Wales.',
    stories: [
      ['The first tourists', 'In 1782 William Gilpin, a clergyman, printed a book about going down the Wye by boat to look at the view. He thought that Tintern’s ruins would be prettier with a bit knocked off. Soon there were eight boats a day, with tables for sketching. It was the start of holidays for the sake of scenery. Wordsworth wrote one of his best poems a few miles above the abbey in 1798.'],
      ['The king of Hay', 'Richard Booth filled the empty shops of Hay-on-Wye, on the border, with second-hand books in the 1960s. On 1 April 1977 he put on a crown made from bits of an old geyser, declared the town independent and made his horse prime minister. The council was furious. There are still about 20 bookshops, and a festival that Bill Clinton called “the Woodstock of the mind”.'],
    ],
    fits: 'The Wye is the fifth longest river in Britain and joins the Severn just below Chepstow, where there’s one of the oldest stone castles in the country. Ross, Hereford and Monmouth are on it. Much of the gorge is protected for its beauty, and canoes have taken the place of barges. In the last few years muck from chicken farms has turned the water green, and people are fighting to save it.',
    stops: [['Plynlimon', 'Powys', 52.468, -3.765], ['Rhayader', 'Powys', 52.301, -3.51], ['Builth Wells', 'Powys', 52.149, -3.404], ['Hay-on-Wye', 'Powys', 52.074, -3.126], ['Hereford', 'Herefordshire', 52.054, -2.716], ['Ross-on-Wye', 'Herefordshire', 51.914, -2.587], ['Monmouth', 'Monmouthshire', 51.812, -2.716], ['Chepstow', 'Monmouthshire', 51.642, -2.675]],
    joins: ['severn'], others: 'Elan, Irfon, Lugg and Monnow',
  },
  nene: {
    line: 'The tenth-longest river in the UK', miles: 105, rises: 'Arbury Hill, Northamptonshire', ends: 'The Wash',
    text: 'The Nene runs north-east from the Northamptonshire hills through Northampton and Peterborough, then in a straightened channel over the Fens to the Wash.',
    stories: [
      ['The queen in the castle', 'Mary, Queen of Scots, was tried and beheaded at Fotheringhay Castle, above the Nene, in February 1587, after 19 years as a prisoner. It took the axe three goes, and when the headsman picked up her head it fell out of its wig. Her small dog was found hiding in her skirts. The castle where Richard III had been born is just a green mound now.'],
      ['How do you say it?', 'In Northampton people say “Nen”, and by the time it gets to Peterborough it’s “Neen”. It changes somewhere near Thrapston, and people argue about where. Northampton made its living from shoes. The river’s meadows had cattle for the leather, and oak trees for tanning it, and in the Civil War the town made thousands of pairs of boots for Cromwell’s army.'],
    ],
    fits: 'The Nene is the tenth longest river in Britain. It lies between the Welland and the Great Ouse, and all three go across the Fens to the Wash. Peterborough’s cathedral was built with stone from Barnack brought along the water. At Flag Fen, close by, people built a wooden causeway more than 3,000 years ago and dropped swords off it for the gods. A canal joins it to the rest of the country at Northampton.',
    know: ['The tide comes 28 miles inland, to a sluice near Peterborough called Dog-in-a-Doublet.'],
    stops: [['Northampton', 'Northamptonshire', 52.232, -0.895], ['Wellingborough', 'Northamptonshire', 52.29, -0.68], ['Oundle', 'Northamptonshire', 52.482, -0.462], ['Peterborough', 'Cambridgeshire', 52.569, -0.241], ['Wisbech', 'Cambridgeshire', 52.666, 0.158]],
    joins: [], others: 'Ise, Willow Brook and Harper’s Brook',
  },
  'avon-warwickshire': {
    line: 'Shakespeare’s Avon', miles: 85, rises: 'Naseby, Northamptonshire', ends: 'River Severn, at Tewkesbury',
    text: 'This Avon flows south-west across the Midlands, past Warwick Castle and through Stratford, to join the Severn. Shakespeare was born and buried in Stratford, close to its banks.',
    stories: [
      ['The Bard', 'William Shakespeare was born by the Avon at Stratford in 1564, went to school there and came home rich from London. Ben Jonson called him the “sweet swan of Avon”. In 1769 the actor David Garrick held a three-day party for him in the town. It poured, the river burst its banks, and the horses were up to their knees. But it began the idea of Stratford as a place to visit.'],
      ['The battle in the bend', 'At Evesham, on 4 August 1265, Simon de Montfort was caught in a loop of the river with one bridge behind him. He’d called one of the first parliaments with ordinary townsmen in it, and held King Henry III prisoner. “God have mercy on our souls,” he said, “for our bodies are theirs.” Prince Edward’s men killed him and cut him up in a thunderstorm.'],
    ],
    fits: 'This Avon is the biggest of the rivers that join the Severn from the English side, at Tewkesbury, where a famous battle of the Wars of the Roses was fought in 1471. It starts near Naseby, where Charles I lost the Civil War. Rugby, Warwick and Evesham are on it. There are at least four more rivers called Avon in England, and two are in this quiz, at Bristol and in Hampshire.',
    know: ['Work to let boats up to Stratford began in 1635.'],
    stops: [['Naseby', 'Northamptonshire', 52.396, -0.988], ['Rugby', 'Warwickshire', 52.38, -1.26], ['Warwick', 'Warwickshire', 52.28, -1.585], ['Stratford-upon-Avon', 'Warwickshire', 52.192, -1.704], ['Evesham', 'Worcestershire', 52.092, -1.946], ['Tewkesbury', 'Gloucestershire', 51.993, -2.158]],
    joins: ['severn'], others: 'Swift, Sowe, Leam and Arrow',
  },
  'avon-bristol': {
    line: 'Through Bath and Bristol', miles: 83, rises: 'Acton Turville, Gloucestershire', ends: 'Severn Estuary, at Avonmouth',
    text: 'The Bristol Avon makes a great curve through Wiltshire and Somerset. It is 83 miles long, but its source and mouth are only 19 miles apart.',
    stories: [
      ['Brunel’s bridge', 'Isambard Kingdom Brunel was 24 when he won a competition to cross the gorge at Clifton. Riots and money troubles stopped the work, and he died in 1859 without seeing it. His friends finished it as his memorial, with chains from another of his bridges. In 1885 Sarah Ann Henley jumped off after a quarrel with her boyfriend. Her wide skirts acted as a parachute, and she lived to be 84.'],
      ['Bristol’s harbour', 'The tide at Bristol goes up and down by more than ten metres, so ships were left lying in the mud. They had to be strong and well packed, and that’s one story of how we got the words “shipshape and Bristol fashion”. John Cabot sailed from there in 1497 and found Newfoundland. Many of the city’s ships carried slaves, and in 2020 a crowd threw the statue of one trader in the harbour.'],
    ],
    fits: 'The Bristol Avon goes nearly in a circle: east, then south, then west and north to the mouth of the Severn at Avonmouth. Malmesbury, Chippenham and Bath are on it. The Romans built their baths beside it, over Britain’s only truly hot spring. It’s one of several Avons, and this one used to give its name to a county. The Severn is the river that it nearly joins.',
    know: ['At Bath it meets the Kennet and Avon Canal, which links it to the Thames.'],
    stops: [['Malmesbury', 'Wiltshire', 51.584, -2.098], ['Chippenham', 'Wiltshire', 51.46, -2.116], ['Bradford on Avon', 'Wiltshire', 51.347, -2.251], ['Bath', 'Somerset', 51.381, -2.357], ['Bristol', 'Bristol', 51.449, -2.59], ['Avonmouth', 'Bristol', 51.503, -2.7]],
    joins: ['severn'], others: 'Chew, Marden, Boyd and two rivers called Frome',
  },
  'avon-hampshire': {
    line: 'From Salisbury Plain to the south coast', miles: 60, rises: 'Vale of Pewsey, Wiltshire', ends: 'English Channel, at Christchurch',
    text: 'The Hampshire Avon starts in Wiltshire, crosses Salisbury Plain to Salisbury, then runs south along the edge of the New Forest to Christchurch Harbour.',
    stories: [
      ['The stones', 'About 4,500 years ago the bluestones of Stonehenge came from Wales, some 150 miles, and the last bit of the way may have been up this river. An avenue of banks runs from the stones down to the water at Amesbury. Not far off, at Durrington, archaeologists found the village where the builders probably lived, and a great many pig bones from their feasts.'],
      ['Moving a cathedral', 'Salisbury used to be on a windy hill at Old Sarum, where the priests and the soldiers couldn’t stand each other. In 1220 they began again in the meadows by the river. The spire, the tallest in Britain at 123 metres, stands on ground so wet that the foundations are only about four feet deep. John Constable painted it again and again from across the water.'],
    ],
    fits: 'The Hampshire Avon is one of the chalk streams of southern England, like the Test, fed by water that has soaked slowly through the hills, and nearly all such rivers in the world are in England. It meets the Dorset Stour at Christchurch, and they reach the sea together. The Nadder, the Wylye and the Bourne all join it round Salisbury. It’s not to be mixed up with the Avons of Bristol and Stratford.',
    know: ['It is thought to have more kinds of fish than any other river in Britain.'],
    stops: [['Pewsey', 'Wiltshire', 51.34, -1.764], ['Amesbury', 'Wiltshire', 51.172, -1.784], ['Salisbury', 'Wiltshire', 51.069, -1.8], ['Fordingbridge', 'Hampshire', 50.927, -1.79], ['Ringwood', 'Hampshire', 50.846, -1.79], ['Christchurch', 'Dorset', 50.733, -1.777]],
    joins: ['stour'], others: 'Nadder, Bourne and Ebble',
  },
  teme: {
    line: 'Along the Welsh border to Ludlow', miles: 81, rises: 'South of Newtown, Powys', ends: 'River Severn, south of Worcester',
    text: 'The Teme rises in the hills of mid Wales and marks the border with England for several miles around Knighton. It passes under Ludlow Castle on its way to the Severn.',
    stories: [
      ['The two princes', 'Ludlow Castle, on a cliff above the Teme, was where the kings of England sent their heirs to learn to rule Wales. Prince Arthur came with his new wife, Catherine of Aragon, in the winter of 1501. He was dead by April, at 15. She married his brother, who became Henry VIII, and everything that followed, the divorce and the break with Rome, came out of that.'],
      ['The last battle', 'On 3 September 1651 Oliver Cromwell’s men made a bridge of boats where the Teme meets the Severn, just outside Worcester, and attacked across it. The future Charles II watched from the cathedral tower. It was the last battle of the English Civil War, and he lost. He got away, hid up an oak tree and reached France six weeks later.'],
    ],
    fits: 'The Teme is the second biggest river to join the Severn, after the Warwickshire Avon, and it does it a mile or two below Worcester. It comes out of Wales past Knighton, where Offa’s Dyke, the old border bank of the 700s, crosses it. Hops, cider apples and damsons grow in its valley. Edward Elgar loved to fish and think beside it, and lived close by.',
    know: ['Thomas Telford rebuilt the bridge at Tenbury Wells after a flood in 1795.', 'The whole river is protected for its wildlife.'],
    stops: [['Knighton', 'Powys', 52.344, -3.05], ['Ludlow', 'Shropshire', 52.365, -2.72], ['Tenbury Wells', 'Worcestershire', 52.313, -2.595], ['Powick', 'Worcestershire', 52.17, -2.242]],
    joins: ['severn'], others: 'Clun, Onny, Corve and Rea',
  },
  witham: {
    line: 'Lincoln’s river', miles: 82, rises: 'South Witham, Lincolnshire', ends: 'The Haven, at Boston',
    text: 'The Witham runs north through Grantham to Lincoln, then turns and heads south-east across the Fens to Boston, where it meets the tide.',
    stories: [
      ['The abbeys’ river', 'Nine monasteries once stood along a few miles of the Witham below Lincoln, more than on almost any stretch of river in England. Their boats took wool to Boston, which for a time in the 1200s sent more of it abroad than London. The church tower at Boston, called the Stump, is 83 metres high, and sailors steered by it.'],
      ['The shield in the mud', 'People have been throwing precious things into the Witham for thousands of years. In 1826, when the water was low, they found the Witham Shield, bronze with red coral, about 2,300 years old. It’s in the British Museum. Swords, a war trumpet and a whole wooden boat have come out too. Isaac Newton was born near the river, at Woolsthorpe, on Christmas Day 1642.'],
    ],
    fits: 'The Witham makes a loop round Lincolnshire, with Grantham, where Margaret Thatcher was a grocer’s daughter, near its start. At Lincoln it goes through a gap in the hills and widens into the Brayford Pool, which was a Roman port. The Welland, the Nene and the Great Ouse come into the Wash beside it. The Pilgrim Fathers were locked up at Boston in 1607 for trying to leave, and the American city is named after it.',
    know: ['The Fossdyke, a canal thought to be Roman, joins it to the Trent at Lincoln.', 'The Grand Sluice at Boston, from 1766, keeps the sea out.'],
    stops: [['South Witham', 'Lincolnshire', 52.763, -0.628], ['Grantham', 'Lincolnshire', 52.912, -0.642], ['Lincoln', 'Lincolnshire', 53.228, -0.54], ['Boston', 'Lincolnshire', 52.98, -0.03]],
    joins: [], others: 'Brant, Barlings Eau and Bain',
  },
  welland: {
    line: 'From the Midlands to the Wash', miles: 65, rises: 'Sibbertoft, Northamptonshire', ends: 'The Wash, near Fosdyke',
    text: 'The Welland drains the edge of the Midlands eastwards. It passes the stone town of Stamford, then crosses the Fens through Spalding.',
    stories: [
      ['The largest man', 'Daniel Lambert, the keeper of Leicester jail, weighed over 52 stone, and people paid a shilling to talk to him. He came to Stamford for the races in June 1809 and died there. It took 20 men half an hour to get his coffin into the grave. The George, an old coaching inn by the river, still has his walking stick, and a sign that goes right across the road.'],
      ['The viaduct', 'In the 1870s about 400 men, with their families, lived in huts in the valley and baked 30 million or so bricks on the spot. The railway bridge that they built, near Harringworth, is almost three quarters of a mile long, the longest of its sort over a valley in Britain. It takes hardly any trains now, and steam engines come on special days.'],
    ],
    fits: 'The Welland was for most of its length the border between Northamptonshire and its neighbours, Leicestershire and Rutland. It goes through Market Harborough, Stamford and Spalding, and into the Wash between the Witham and the Nene. Stamford is so well kept that it plays old English towns in films such as Pride and Prejudice. Spalding is the middle of the bulb fields, and used to have a tulip parade.',
    know: ['After floods in 1947 a new channel was dug to take high water round Spalding.'],
    stops: [['Sibbertoft', 'Northamptonshire', 52.438, -1.0], ['Market Harborough', 'Leicestershire', 52.478, -0.92], ['Stamford', 'Lincolnshire', 52.65, -0.48], ['Spalding', 'Lincolnshire', 52.787, -0.151], ['Fosdyke', 'Lincolnshire', 52.871, -0.04]],
    joins: [], others: 'Gwash, Chater, Eye Brook and Glen',
  },
  cam: {
    line: 'Cambridge’s river', miles: 43, rises: 'Near Widdington, Essex', ends: 'River Great Ouse, south of Ely',
    text: 'The Cam is a chalk stream that flows behind the old colleges of Cambridge, along the lawns known as the Backs, and on through the Fens to the Great Ouse.',
    stories: [
      ['Punts and pranks', 'Punts were for fen men with loads of reeds until about 1900, when somebody thought of hiring them to students. In Cambridge you stand on the flat deck, and in Oxford you don’t. In 1958 some engineering students got an Austin Seven car on to the roof of the Senate House overnight. In 1968 others hung another one under the Bridge of Sighs, over the river.'],
      ['DNA by the river', 'On 28 February 1953 Francis Crick walked into the Eagle, a pub a few minutes from the Cam, and told everyone that he and James Watson had “found the secret of life”. They’d worked out the shape of DNA, with the help of a photo by Rosalind Franklin that she didn’t know they’d seen. Byron, a century and a half before, swam in a pool upstream, and it’s still named after him.'],
    ],
    fits: 'The Cam is a small river with a big name. It begins as two streams, the Rhee and the Granta, and Granta was the old name for all of it. It joins the Great Ouse near Ely. Boats could reach the sea from Cambridge, and its fair at Stourbridge was the biggest in Europe. The university started in 1209, when scholars came after a fight with the townspeople of Oxford.',
    stops: [['Cambridge', 'Cambridgeshire', 52.208, 0.118], ['Waterbeach', 'Cambridgeshire', 52.265, 0.2]],
    joins: ['great-ouse'], others: 'Rhee, Granta and Bourn Brook',
  },
  yare: {
    line: 'Through Norwich to the Norfolk Broads', miles: 52, rises: 'Near Shipdham, Norfolk', ends: 'North Sea, at Gorleston',
    text: 'The Yare crosses Norfolk from west to east, skirts the south of Norwich and flows through the Broads to Great Yarmouth, which is named after it.',
    stories: [
      ['Fish and herring girls', 'Great Yarmouth stands on a spit of sand between the river and the sea. In 1913 over 1,000 boats worked from there and landed more than 800 million herring. Scottish women followed the fleet round the coast, and gutted 60 fish a minute with rags tied round their fingers. Then the herring ran out. Charles Dickens put the Peggottys’ upside-down boat house on the beach there, in David Copperfield.'],
      ['The lakes that were dug', 'People thought that the Norfolk Broads were natural until the 1950s. Then Joyce Lambert, a botanist, bored holes and found that the sides were straight. They were pits, dug for peat in the Middle Ages, when Norwich Cathedral alone burned hundreds of thousands of turves a year. The sea rose in the 1300s and filled them up.'],
    ],
    fits: 'The Yare is the chief river of Norfolk, and takes in the Wensum at Norwich and the Waveney and the Bure just before the sea. Norwich was England’s second city for centuries, and Caen stone for its cathedral came up this river from France. Wherries, with one big black sail, carried goods along it until lorries came. The Broads have been looked after like a national park since 1989.',
    know: ['The Wensum is the longer and larger river where the two meet, but the Yare keeps its name.', 'A small chain ferry still takes cars across at Reedham.'],
    stops: [['Bawburgh', 'Norfolk', 52.635, 1.18], ['Norwich', 'Norfolk', 52.615, 1.3], ['Reedham', 'Norfolk', 52.559, 1.57], ['Great Yarmouth', 'Norfolk', 52.6, 1.725]],
    joins: [], others: 'Tiffey, Wensum, Chet and Waveney',
  },
  medway: {
    line: 'The main river of Kent', miles: 70, rises: 'The High Weald, West Sussex', ends: 'Thames Estuary, at Sheerness',
    text: 'The Medway rises in Sussex and cuts Kent in two on its way through Tonbridge, Maidstone and Rochester. Its catchment is the second largest in southern England, after the Thames.',
    stories: [
      ['The Dutch in the river', 'In June 1667 England was at war with the Dutch and too poor to pay its sailors, so the big ships were laid up at Chatham behind an iron chain. The Dutch broke the chain, burned three of the largest and towed away the flagship, the Royal Charles. Samuel Pepys sent his gold to the country. Part of the ship’s stern is still in a museum in Amsterdam.'],
      ['The Romans cross', 'When the Romans landed in AD 43 the Britons, under Caratacus, waited on the far bank of a river that was probably the Medway. They thought that nobody could get over without a bridge. German soldiers, trained to swim in armour, came across and went for the chariot horses. It took two days, and was one of the biggest battles of the whole invasion.'],
    ],
    fits: 'The Medway flows into the Thames estuary, and so guarded the way to London, with castles at Rochester, Upnor and Tonbridge. HMS Victory was built at Chatham, whose dockyard worked for over 400 years, until 1984. Charles Dickens grew up there and lived nearby at the end of his life. Its valley grew hops for beer, and London families came down by train to pick them as their holiday.',
    know: ['By tradition, people born west of it are Kentish Men and Maids, and those born east are Men and Maids of Kent.'],
    stops: [['Tonbridge', 'Kent', 51.195, 0.274], ['Maidstone', 'Kent', 51.272, 0.518], ['Rochester', 'Kent', 51.391, 0.501], ['Chatham', 'Kent', 51.395, 0.53], ['Sheerness', 'Kent', 51.445, 0.745]],
    joins: ['thames'], others: 'Eden, Teise, Beult and Len',
  },
  test: {
    line: 'A famous chalk stream', miles: 40, rises: 'Ashe, Hampshire', ends: 'Southampton Water',
    text: 'The Test rises near Basingstoke and flows south through Stockbridge and Romsey to Southampton. Its water is filtered through chalk, so it runs clear and steady all year.',
    stories: [
      ['Gin-clear water', 'The Houghton Club at Stockbridge has fished the Test since 1822 and has only about two dozen members, who write every trout down. In the 1880s Frederic Halford, a rich man who’d given up business, worked out there how to catch them with a fly that floats. He was so sure that it was the only proper way that he and his friends had a long quarrel with those who let theirs sink.'],
      ['Romsey', 'Romsey Abbey was going to be pulled down when Henry VIII closed the monasteries, and the townspeople bought it in 1544 for £100. They still have the receipt. By the river there is Broadlands, the home of Lord Palmerston, a Victorian prime minister, and then of Lord Mountbatten. Queen Elizabeth and Prince Philip began their honeymoon in it in 1947, and so did Charles and Diana.'],
    ],
    fits: 'The Test is short, 40 miles or so, but it’s the most famous chalk stream there is, and people who fish in New Zealand and Montana have heard of it. It splits into several channels that wander about and join up again. It meets the Itchen at Southampton, and the two of them make the long, sheltered harbour that the Mayflower and the Titanic sailed from. Its water has made the paper for banknotes since 1724, on a stream that joins it.',
    know: ['The rabbits of Watership Down cross it on their journey.'],
    stops: [['Ashe', 'Hampshire', 51.248, -1.23], ['Stockbridge', 'Hampshire', 51.113, -1.49], ['Romsey', 'Hampshire', 50.989, -1.503], ['Southampton', 'Hampshire', 50.915, -1.45]],
    joins: [], others: 'Bourne Rivulet, Dever, Anton and Dun',
  },
  stour: {
    line: 'The main river of Dorset', miles: 61, rises: 'Stourhead, Wiltshire', ends: 'English Channel, at Christchurch',
    text: 'The Stour rises in the gardens at Stourhead and winds south-east through Dorset’s market towns to Christchurch Harbour, which it shares with the Hampshire Avon.',
    stories: [
      ['The banker’s garden', 'Henry Hoare, of a family of London bankers, had lost two wives. In the 1740s he began to dam the springs of the Stour in Wiltshire and make a lake, with a temple, a grotto and a cottage to come upon one by one, like a painting that you could walk through. A river god sits in the grotto and points the way. Many people still think it the best garden of its kind.'],
      ['The Hay Wain is somewhere else', 'People come to Dorset looking for John Constable’s Stour, with its mill and its cart in the water. That’s another river, in Suffolk. This one has William Barnes, a schoolmaster who wrote poems in the broad speech of Dorset, and Thomas Hardy, who lived by the water at Sturminster Newton in the 1870s. He called it the happiest time of his life.'],
    ],
    fits: 'The Dorset Stour runs through the soft dairy country of the Blackmore Vale. Blandford Forum burned down in 1731 and was built again, all at once, by two brothers called Bastard, so it’s one of the best Georgian towns there is. An old sign on some of its bridges says that anyone who damages them may be sent overseas for life. At Christchurch it meets the Hampshire Avon, and they share a harbour.',
    know: ['There are other rivers called Stour in Kent, Suffolk, Warwickshire and Worcestershire.'],
    stops: [['Stourhead', 'Wiltshire', 51.106, -2.32], ['Gillingham', 'Dorset', 51.037, -2.277], ['Sturminster Newton', 'Dorset', 50.926, -2.305], ['Blandford Forum', 'Dorset', 50.855, -2.162], ['Wimborne Minster', 'Dorset', 50.795, -1.985], ['Christchurch', 'Dorset', 50.733, -1.79]],
    joins: ['avon-hampshire'], others: 'Lodden, Cale, Lydden, Tarrant and Allen',
  },
  exe: {
    line: 'From Exmoor to the south coast', miles: 60, rises: 'Exe Head, Exmoor, Somerset', ends: 'English Channel, at Exmouth',
    text: 'The Exe rises on Exmoor only five miles from the Bristol Channel, then turns its back on it and flows south across the whole of Devon.',
    stories: [
      ['A city by the river', 'The Romans built a fort at Exeter in about AD 55. In the 1280s Isabella, the Countess of Devon, put a weir across the Exe, and ships couldn’t get up to the city any more. The place is still called Countess Wear. The city quarrelled with her family for nearly 300 years. In the 1560s it dug a canal round it, one of the first in Britain.'],
      ['Brunel and the air train', 'In the 1840s Isambard Kingdom Brunel built a railway beside the estuary that had no engines. Pumps sucked the air out of a pipe between the rails, and that pulled the train along at up to 68 miles an hour. The leather flap that sealed the pipe dried out and wouldn’t close, and people said that rats ate it for the grease. It ran for less than a year. One of the pump houses is still there, at Starcross.'],
    ],
    fits: 'The Exe is the main river of east Devon, and the Barle joins it on the way down from Exmoor and the Creedy and the Culm lower down. Tiverton’s castle, mills and school stand above it. Exmouth, at its mouth, has two miles of sand, and the red cliffs beyond it begin the Jurassic Coast. The Dart and the Tamar are the other big rivers that cross Devon from north to south.',
    know: ['Its wide estuary is an important winter home for wading birds.'],
    stops: [['Exe Head', 'Somerset', 51.17, -3.79], ['Tiverton', 'Devon', 50.903, -3.489], ['Exeter', 'Devon', 50.72, -3.535], ['Topsham', 'Devon', 50.683, -3.468], ['Exmouth', 'Devon', 50.62, -3.425]],
    joins: [], others: 'Barle, Haddeo, Creedy, Culm and Clyst',
  },
  dart: {
    line: 'The river that names Dartmoor', miles: 47, rises: 'Dartmoor, Devon', ends: 'English Channel, at Dartmouth',
    text: 'The Dart begins as two streams high on Dartmoor, the East and West Dart, which meet at Dartmeet. It runs down through Totnes and a deep, wooded estuary to the sea.',
    stories: [
      ['The curse of the Dart', '“River Dart, River Dart, every year thou claimst a heart,” goes an old rhyme. The river can come up in minutes after rain on the moor. People once crossed it by “clapper” bridges, great slabs of granite laid on piles of stones, and there’s one at Dartmeet and a better one at Postbridge. Tinners used them to take their metal to be stamped.'],
      ['Crusaders and D-Day', 'English ships gathered at Dartmouth in 1147 and in 1190 to sail for the Crusades. The Mayflower put in there in 1620 because the ship with her, the Speedwell, was leaking. In June 1944 nearly 500 American ships went out for D-Day. Weeks before, German boats had got in among a practice landing up the coast and killed over 700 men, and it was kept secret for years.'],
    ],
    fits: 'The Dart gives its name to Dartmoor, where it starts, and to Dartmouth, where it ends, and it may mean “river where oaks grow”. Totnes, half way down, is a hilly town with a castle that has long been a home for artists. Below it steamers go to and fro between the woods. Between the Exe to the east and the Tamar to the west, it’s the wildest of Devon’s rivers. A poet, Alice Oswald, wrote a whole book in its voice.',
    know: ['Britannia Royal Naval College looks over the river at Dartmouth.', 'Agatha Christie’s holiday home, Greenway, stands on its bank.'],
    stops: [['Dartmeet', 'Devon', 50.543, -3.875], ['Buckfastleigh', 'Devon', 50.482, -3.777], ['Totnes', 'Devon', 50.432, -3.684], ['Dartmouth', 'Devon', 50.351, -3.578]],
    joins: [], others: 'Webburn, Ashburn, Mardle and Harbourne',
  },
  tamar: {
    line: 'The border between Devon and Cornwall', miles: 61, rises: 'Near Morwenstow, Cornwall', ends: 'Plymouth Sound',
    text: 'The Tamar starts less than four miles from the north Cornish coast but flows south, right across the peninsula, to Plymouth. It almost makes Cornwall an island.',
    stories: [
      ['The edge of Cornwall', 'King Athelstan of England made the east bank of the Tamar the border with the Cornish in about 936. It’s been the line ever since, give or take a village. For many people in Cornwall crossing it is going abroad. Brunel’s bridge at Saltash has his name on it in huge letters. He was dying when it opened in 1859, and was pulled over it lying on a truck.'],
      ['The arsenic valley', 'In 1844 a rich seam of copper was found in a pheasant wood near Tavistock, and shares in Devon Great Consols went from £1 to £800. When the copper ran low they sold the arsenic that came with it, for paint, glass and killing beetles in American cotton. In the 1870s the valley made half of all the arsenic in the world, and at one time there was enough on the quay to poison everyone alive.'],
    ],
    fits: 'The Tamar meets the Tavy and the Lynher at the Hamoaze, a deep channel by Plymouth, and it’s been the navy’s western base since the 1690s. Francis Drake and the Mayflower both sailed from there. Above it the river winds past Cotehele, a Tudor house with a quay, and orchards that sent cherries and daffodils to London. It’s the longest river in the far south-west, a little longer than the Exe.',
    stops: [['Morwenstow', 'Cornwall', 50.92, -4.46], ['Launceston', 'Cornwall', 50.64, -4.32], ['Gunnislake', 'Cornwall', 50.523, -4.213], ['Saltash', 'Cornwall', 50.408, -4.2], ['Plymouth', 'Devon', 50.37, -4.18]],
    joins: [], others: 'Ottery, Kensey, Inny, Tavy and Lynher',
  },
  mersey: {
    line: 'From Stockport to Liverpool', miles: 70, rises: 'Stockport, where the Goyt and Tame meet', ends: 'Liverpool Bay, Irish Sea',
    text: 'The Mersey runs west through south Manchester and Warrington, then spreads into a broad estuary that narrows again between Liverpool and Birkenhead.',
    stories: [
      ['The ferry', 'Monks from Birkenhead Priory rowed people over the Mersey from about 1150, and in 1330 the king gave them the right to charge for it. The ferry’s been going ever since. In 1964 Gerry Marsden, of Gerry and the Pacemakers, wrote Ferry Cross the Mersey about it. Two of the boats were in a raid on a German port in 1918, and that’s why they’re allowed to be called Royal.'],
      ['Emigrants and slaves', 'Liverpool was a fishing village until Ireland and then America made it rich. In the 1790s its ships carried about four in every ten slaves taken across the Atlantic by Europeans. Later nine million people sailed out from there to a new life, a lot of them Irish people running from hunger. In the last war every convoy across the Atlantic was run from a bunker by the docks.'],
    ],
    fits: 'The Mersey starts at Stockport, where the Goyt and the Tame meet, almost under a shopping centre. Its tributaries, the Irwell above all, drove the cotton mills of Manchester. In the 1980s it was called the dirtiest river in Europe. The clean-up took 25 years and there are now salmon in it. “Merseybeat”, the sound of the Beatles, is named after it. The Dee comes out into the sea beside it, on the other side of the Wirral.',
    know: ['Part of it was taken over by the Manchester Ship Canal, opened in 1894.'],
    stops: [['Stockport', 'Greater Manchester', 53.412, -2.158], ['Warrington', 'Cheshire', 53.386, -2.59], ['Runcorn', 'Cheshire', 53.346, -2.738], ['Liverpool', 'Merseyside', 53.404, -3.0]],
    joins: [], others: 'Tame, Goyt, Irwell, Bollin and Weaver',
  },
  ribble: {
    line: 'Preston’s river', miles: 75, rises: 'Near Selside, North Yorkshire', ends: 'Irish Sea, near Lytham St Annes',
    text: 'The Ribble comes down from the limestone hills of the Yorkshire Dales, past Settle and Clitheroe, and crosses Lancashire to Preston.',
    stories: [
      ['The Lancashire witches', 'Pendle Hill stands over the Ribble near Clitheroe. In 1612 a girl of about nine, Jennet Device, was stood on a table in court and gave evidence against her own mother, brother and sister. Ten people were hanged as witches. The trouble had started when her sister Alizon asked a pedlar for some pins, he said no, and he fell down with what was probably a stroke.'],
      ['The hoard', 'In May 1840 workmen mending the bank of the river at Cuerdale, near Preston, found a lead box with more than 8,000 pieces of Viking silver, one of the biggest hoards ever found. It had come from as far as Afghanistan. It was probably the war chest of an army thrown out of Dublin in about 902. The workmen were allowed to keep one coin each.'],
    ],
    fits: 'The Ribble is a Pennine river that goes west to the Irish Sea, while its neighbours the Wharfe and the Aire go east. The Hodder and the Calder join it below Clitheroe. The Romans had a cavalry fort at Ribchester. At Preston Cromwell beat a Scottish army in 1648. The marshes at its mouth have a quarter of a million birds in winter, among the most of any estuary in Britain. J. R. R. Tolkien stayed by it while he was writing about the Shire.',
    know: ['The Ribblehead Viaduct, near its source, carries the Settle to Carlisle railway on 24 arches.'],
    stops: [['Selside', 'North Yorkshire', 54.17, -2.33], ['Settle', 'North Yorkshire', 54.069, -2.28], ['Clitheroe', 'Lancashire', 53.872, -2.41], ['Ribchester', 'Lancashire', 53.812, -2.532], ['Preston', 'Lancashire', 53.753, -2.7], ['Lytham St Annes', 'Lancashire', 53.735, -2.95]],
    joins: [], others: 'Hodder, Calder, Darwen and Douglas',
  },
  lune: {
    line: 'The river that names Lancaster', miles: 53, rises: 'Near Newbiggin-on-Lune, Cumbria', ends: 'Morecambe Bay, Irish Sea',
    text: 'The Lune flows down from the Cumbrian fells through a deep valley followed by the M6, past Kirkby Lonsdale, and out through Lancaster.',
    stories: [
      ['The view that Ruskin loved', 'John Ruskin, the Victorian art critic, stood in the churchyard at Kirkby Lonsdale and called the bend in the Lune below “one of the loveliest in England, therefore in the world”. Turner had painted it. Devil’s Bridge, close by, is said to have been built by the devil in return for the first soul to cross. An old woman threw a bun over, and her dog ran after it.'],
      ['The slave ships of Lancaster', 'Lancaster was the fourth biggest slaving port in Britain in the 1700s, after London, Bristol and Liverpool. Ships from there took about 29,000 people from Africa. At Sunderland Point, near the mouth of the river, a boy called Sambo, a captain’s servant, died in 1736 and was buried alone in a field. People still leave flowers and painted stones.'],
    ],
    fits: 'The Lune rises near Ravenstonedale and runs down between the Lake District and the Yorkshire Dales, into Morecambe Bay. Its valley is so handy a gap through the hills that the Romans, the railway and the M6 have all used it. Above Lancaster it goes under an aqueduct of 1797 that carries a canal. The Ribble is the next river to the south and the Eden begins just over the hill to the north.',
    know: ['Lancaster means the Roman fort on the Lune, so Lancashire takes its name from the river too.'],
    stops: [['Tebay', 'Cumbria', 54.435, -2.595], ['Sedbergh', 'Cumbria', 54.32, -2.555], ['Kirkby Lonsdale', 'Cumbria', 54.2, -2.59], ['Lancaster', 'Lancashire', 54.05, -2.8]],
    joins: [], others: 'Rawthey, Greta and Wenning',
  },
  eden: {
    line: 'One of few big English rivers that flow north', miles: 90, rises: 'Black Fell Moss, Mallerstang, Cumbria', ends: 'Solway Firth',
    text: 'The Eden rises high in the Pennines and flows north-west along a green valley between the Lake District and the hills, to Carlisle and the Solway.',
    stories: [
      ['The luck of Edenhall', 'For centuries the Musgrave family, who lived near Penrith, had a painted glass cup that a servant was said to have taken from some fairies dancing round a well. “If this cup should break or fall, farewell the luck of Edenhall,” they cried. It’s really from Syria, made in about 1350. The house was pulled down in 1934, and the cup is safe in the Victoria and Albert Museum.'],
      ['Border country', 'Carlisle Castle was besieged ten times or more, more than any other in England. For 300 years families from both sides, the Armstrongs, the Grahams and the Elliots, raided each other’s cattle by moonlight, and gave us the word “blackmail”. In December 1745 Bonnie Prince Charlie’s men left it and waded the Esk, arm in arm. Those he left behind were hanged, and may be who’s meant in Loch Lomond, by the low road.'],
    ],
    fits: 'The Eden is one of the few big rivers in England to flow north. It passes Kirkby Stephen and Appleby, where Gypsies and Travellers have ridden their horses into the water at the June fair since the 1700s. The Eamont brings it the water of Ullswater. In 2005 and 2015 it flooded thousands of homes in Carlisle. The Tees, the Lune and the Wear all start on the hills close by, and go their own ways.',
    know: ['Long Meg and Her Daughters, one of England’s largest stone circles, stands near it.'],
    stops: [['Kirkby Stephen', 'Cumbria', 54.472, -2.345], ['Appleby-in-Westmorland', 'Cumbria', 54.577, -2.489], ['Lazonby', 'Cumbria', 54.75, -2.7], ['Carlisle', 'Cumbria', 54.9, -2.933]],
    joins: [], others: 'Eamont, Irthing, Petteril and Caldew',
  },
  'derwent-derbyshire': {
    line: 'Where the cotton mills began', miles: 50, rises: 'Bleaklow, Derbyshire', ends: 'River Trent, south of Derby',
    text: 'This Derwent runs the length of the Peak District, past Chatsworth House and Matlock, to Derby and the Trent.',
    stories: [
      ['Arkwright’s mill', 'Richard Arkwright had been a barber who bought hair for wigs. At Cromford in 1771 he set up spinning machines that a child could mind, driven by water. People worked 13 hours a day, in two shifts, so the machines never stopped, and he built houses for them. It was the first modern factory. Samuel Slater, from down the valley, learned it all by heart and took it to America.'],
      ['The drowned villages', 'When the Ladybower dam was built in the 1930s and 40s the villages of Derwent and Ashopton went under. The spire of Derwent’s church was left standing up out of the water until 1947. In dry summers the walls appear and people go to look. Above it, in the spring of 1943, Guy Gibson’s 617 Squadron had practised flying at 60 feet in the dark to drop a bomb that bounced.'],
    ],
    fits: 'This Derwent comes down off Bleaklow, the wild north end of the Peak District, which became the first national park in 1951, and gives water to Sheffield, Derby and Leicester. The Dukes of Devonshire had the river straightened at Chatsworth so that it looked nicer from the house. The Wye from Bakewell joins it. There are three other Derwents in England, and the name is thought to mean oak river. Yorkshire’s is the other one in the quiz.',
    stops: [['Bamford', 'Derbyshire', 53.348, -1.69], ['Chatsworth', 'Derbyshire', 53.227, -1.613], ['Matlock', 'Derbyshire', 53.137, -1.555], ['Belper', 'Derbyshire', 53.03, -1.487], ['Derby', 'Derbyshire', 52.925, -1.473]],
    joins: ['trent'], others: 'Noe, Wye, Amber and Ecclesbourne',
  },
  'derwent-yorkshire': {
    line: 'The river that turns away from the sea', miles: 72, rises: 'Fylingdales Moor, North Yorkshire', ends: 'River Ouse, at Barmby on the Marsh',
    text: 'The Yorkshire Derwent rises near the coast by Scarborough but heads inland, through the Vale of Pickering and Kirkham Gorge, to the Ouse.',
    stories: [
      ['Stamford Bridge', 'On 25 September 1066 Harold Hardrada, king of Norway, was sunning himself by the river with his armour left on the ships. King Harold of England had marched nearly 200 miles in four days and fell on him. One huge Norwegian held the bridge alone, it’s said, until somebody floated under in a barrel and speared him. Hardrada was killed. Three days later William of Normandy landed in Sussex.'],
      ['The Stone Age lake', 'At Star Carr, near the start of the river, people lived by a lake about 11,000 years ago, not long after the ice had gone. In the peat were 21 caps made from the skulls of red deer, with the antlers on and holes for the eyes. They may have been worn by priests or by hunters. Britain was still joined to Europe, and you could have walked there from Denmark.'],
    ],
    fits: 'The Yorkshire Derwent goes the wrong way: it begins about six miles from the sea and then takes 70 to get to the Ouse. The Rye joins it with water from the North York Moors, past the ruins of Rievaulx Abbey. Castle Howard is a mile or two off. The meadows at the lower end flood every winter and are full of wild flowers in June. Derbyshire has another Derwent, which goes to the Trent.',
    know: ['Ice Age glaciers blocked its old way out to the North Sea and sent it inland.'],
    stops: [['Hackness', 'North Yorkshire', 54.3, -0.512], ['Malton', 'North Yorkshire', 54.136, -0.79], ['Stamford Bridge', 'East Riding of Yorkshire', 53.99, -0.913], ['Barmby on the Marsh', 'East Riding of Yorkshire', 53.75, -0.96]],
    joins: ['ouse'], others: 'Rye and Hertford',
  },
  ouse: {
    line: 'York’s river, sixth-longest in the UK with the Ure', miles: 52, rises: 'Near Linton-on-Ouse, where the Ure changes its name', ends: 'Humber Estuary, where it meets the Trent',
    text: 'The Yorkshire Ouse is the River Ure under a new name. It flows through the middle of York and gathers nearly all the rivers of the Dales before it reaches the Humber.',
    stories: [
      ['Jorvik', 'In 866 a Viking army under Ivar the Boneless took York, and Danes and Norwegians ruled it, on and off, until Eric Bloodaxe was thrown out in 954. They called it Jorvik. In the 1970s diggers near the river found their houses, still with leather shoes, a chess set and the largest fossil human dropping ever found. In many streets the ending “gate” is the Norse word for street.'],
      ['The chocolate city', 'Two Quaker families, the Rowntrees and the Terrys, made York a city of chocolate. The KitKat was born there in 1935, and so were Smarties and the Chocolate Orange. Cocoa came up the river by barge. The Romans had come first, in AD 71, and in 306 Constantine was proclaimed emperor there.'],
    ],
    fits: 'The Yorkshire Ouse is like the trunk of a tree. The Swale, the Ure, the Nidd, the Wharfe, the Aire, the Derwent and the Don all come into it, so rain anywhere in the Dales ends up in York. Then it joins the Trent, and together they’re the Humber. Selby has a fine abbey, and at Goole ships still come 50 miles in from the sea. The Great Ouse, further south, is another river altogether.',
    stops: [['Linton-on-Ouse', 'North Yorkshire', 54.035, -1.25], ['York', 'North Yorkshire', 53.958, -1.084], ['Selby', 'North Yorkshire', 53.784, -1.065], ['Goole', 'East Riding of Yorkshire', 53.705, -0.87]],
    joins: ['ure', 'wharfe', 'derwent-yorkshire', 'aire', 'don-yorkshire', 'trent'], others: 'Nidd and Foss',
  },
  'don-yorkshire': {
    line: 'Sheffield’s steel river', miles: 69, rises: 'The Pennines, west of Dunford Bridge', ends: 'River Ouse, at Goole',
    text: 'The Don flows from the Pennines through Sheffield, Rotherham and Doncaster. Its water drove the forges that made Sheffield famous for steel.',
    stories: [
      ['Steel', 'Sheffield had small rivers to turn its grindstones, and Chaucer wrote about a knife from there in the 1380s. In 1740 or so Benjamin Huntsman, a clockmaker who wanted better springs, worked out how to melt steel pure. In 1913 Harry Brearley, trying to find a metal for gun barrels, noticed that one sample hadn’t rusted. It was stainless steel. The grinders breathed in the dust, and few saw 40.'],
      ['The great flood', 'On the night of 11 March 1864 a new dam above Sheffield burst on its first filling. The water came down the Loxley into the Don and killed at least 240 people in about an hour. In 1940 bombs fell on the city for two nights. In June 2007 the Don itself went over its banks, and people were lifted off the roofs of the works by helicopter.'],
    ],
    fits: 'The Don drains the southern end of Yorkshire’s old coalfield and joins the Ouse at Goole. For 150 years it was one of the deadest rivers in Europe. The works kept the water so warm that figs, from seeds in the sewage, grew wild along the banks, and they’re still there. Salmon have now come back to Sheffield. Conisbrough Castle, above it, is in Walter Scott’s Ivanhoe. Scotland has a Don too, at Aberdeen.',
    know: ['Dutch engineer Cornelius Vermuyden moved its lower course in the 1620s. That stretch is still called the Dutch River.', 'Doncaster is named after it.'],
    stops: [['Penistone', 'South Yorkshire', 53.527, -1.63], ['Sheffield', 'South Yorkshire', 53.387, -1.464], ['Rotherham', 'South Yorkshire', 53.432, -1.36], ['Doncaster', 'South Yorkshire', 53.527, -1.137], ['Goole', 'East Riding of Yorkshire', 53.7, -0.88]],
    joins: ['ouse'], others: 'Loxley, Sheaf, Rother and Dearne',
  },
  aire: {
    line: 'Leeds’s river', miles: 92, rises: 'Malham, North Yorkshire', ends: 'River Ouse, at Airmyn',
    text: 'The Aire rises near the limestone cliffs of Malham and flows through Skipton, Keighley and Leeds, once the heart of Britain’s wool trade.',
    stories: [
      ['Wool', 'Leeds sold cloth on a bridge over the Aire as early as the 1200s. In 1853 Titus Salt, who’d made a fortune from alpaca wool, moved his mills out of filthy Bradford and built his workers a whole new village by the river, with baths, schools and a hospital, but no pub. He named it Saltaire, after himself and the river. It’s a World Heritage Site, and part of the mill is full of paintings by David Hockney.'],
      ['The Brontës', 'Charlotte, Emily and Anne Brontë grew up at Haworth, on the moor above the Aire near Keighley. They walked four miles down to the town for library books. They printed their first poems under men’s names in 1846 and sold two copies. The next year came Jane Eyre and Wuthering Heights. Emily died at 30, Anne at 29 and Charlotte at 38.'],
    ],
    fits: 'The Aire comes out from under a cliff at Malham Cove, which was once a waterfall higher than Niagara. It goes from limestone to wool towns to old coal pits, and into the Ouse near Goole. The Calder, from Halifax and Wakefield, joins it at Castleford, where Henry Moore was a miner’s son. The Leeds and Liverpool Canal keeps it company up the valley. The Wharfe is over the hill to the north.',
    know: ['Airedale terriers were bred in its valley.'],
    stops: [['Malham', 'North Yorkshire', 54.06, -2.15], ['Skipton', 'North Yorkshire', 53.955, -2.035], ['Keighley', 'West Yorkshire', 53.875, -1.9], ['Leeds', 'West Yorkshire', 53.794, -1.547], ['Castleford', 'West Yorkshire', 53.727, -1.355], ['Airmyn', 'East Riding of Yorkshire', 53.72, -0.9]],
    joins: ['ouse'], others: 'Worth and Calder',
  },
  wharfe: {
    line: 'The river of Wharfedale', miles: 65, rises: 'Beckermonds, Yorkshire Dales', ends: 'River Ouse, near Cawood',
    text: 'The Wharfe runs down one of the best-loved Yorkshire Dales, past Grassington and Bolton Abbey to Ilkley, then through Wetherby and Tadcaster.',
    stories: [
      ['The Boy of Egremont', 'In about 1154 young William de Romilly, out with his dogs, tried to jump the Strid, where the river is only about two metres wide. The dog he had on a lead hung back, and pulled him in. His mother gave the land for Bolton Priory in her grief, and Wordsworth wrote a poem about it. The rock is hollow underneath, and hardly anyone who’s gone in has come out alive.'],
      ['The bloodiest day', 'On Palm Sunday 1461, in a snowstorm, two armies met at Towton, near Tadcaster. It was the biggest battle of the Wars of the Roses, and perhaps the bloodiest ever fought in England. The Lancastrians broke and ran down to a stream, the Cock Beck, that runs into the Wharfe, and it’s said that people crossed on a bridge of the dead. It put Edward IV on the throne.'],
    ],
    fits: 'The Wharfe is between the Aire and the Nidd, and Wharfedale is the Yorkshire Dale that’s nearest to Leeds, so it’s the busiest. It begins on Langstrothdale, passes Kettlewell, Burnsall and Ilkley, whose moor has its own song about going without a hat, and joins the Ouse below York. In 2020 a stretch at Ilkley was the first river in England to be named as an official place to swim, though the water has mostly failed the tests.',
    know: ['Tadcaster, on its lower stretch, is known for its breweries.'],
    stops: [['Kettlewell', 'North Yorkshire', 54.147, -2.048], ['Grassington', 'North Yorkshire', 54.07, -2.0], ['Bolton Abbey', 'North Yorkshire', 53.984, -1.888], ['Ilkley', 'West Yorkshire', 53.928, -1.823], ['Wetherby', 'West Yorkshire', 53.927, -1.385], ['Tadcaster', 'North Yorkshire', 53.885, -1.262]],
    joins: ['ouse'], others: 'Skirfare and Washburn',
  },
  ure: {
    line: 'The river of Wensleydale', miles: 74, rises: 'Above Hawes, North Yorkshire', ends: 'Becomes the River Ouse',
    text: 'The Ure is the main river of Wensleydale. It flows past Hawes, Aysgarth and Ripon and, a little further on, becomes the Ouse.',
    stories: [
      ['The monks’ cheese', 'Monks who’d come from France with William the Conqueror’s friends settled at Jervaulx, by the Ure, in the 1150s, and made a blue cheese from ewes’ milk. That was the first Wensleydale. In 1992 the owners shut the creamery at Hawes and moved the work to Lancashire, of all places. The local managers bought it back. Then Wallace and Gromit said how much they liked it, and it was saved.'],
      ['The hornblower', 'Every night at nine someone in a three-cornered hat blows a horn at the four corners of the market cross in Ripon, and he’s said to have done it since 886. Inside the cathedral is a tiny crypt that Saint Wilfrid built in 672. Lewis Carroll’s father worked there, and a carving of a griffin chasing a rabbit down a hole may have given him an idea.'],
    ],
    fits: 'The Ure is the only one of the big rivers of the Dales whose valley isn’t called after it, since people know it as Wensleydale. The Swale joins it near Boroughbridge, and then, where a little stream called the Ouse Gill Beck comes in, the whole thing changes its name to the Ouse. Middleham Castle, where Richard III was brought up, is close by, and so are the ruins of Fountains Abbey, on the Skell.',
    know: ['Aysgarth Falls is a run of three wide waterfalls.'],
    stops: [['Hawes', 'North Yorkshire', 54.304, -2.196], ['Aysgarth', 'North Yorkshire', 54.293, -1.985], ['Masham', 'North Yorkshire', 54.222, -1.655], ['Ripon', 'North Yorkshire', 54.14, -1.51], ['Boroughbridge', 'North Yorkshire', 54.095, -1.4]],
    joins: ['swale', 'ouse'], others: 'Bain, Cover, Burn and Skell',
  },
  swale: {
    line: 'Said to be England’s fastest river', miles: 73, rises: 'Above Keld, North Yorkshire', ends: 'River Ure, near Boroughbridge',
    text: 'The Swale rushes down Swaledale, the most northerly of the big Yorkshire Dales, and under the castle at Richmond before it slows across the plain.',
    stories: [
      ['Lead', 'For 200 years and more men dug lead out of the hills above the Swale, and it went on to church roofs all over Europe. They’d dam a stream at the top and let it go, so that it tore the hillside open. Those great scars, called hushes, still show. A miner’s lungs gave out at about 46. When cheap lead came from Spain in the 1880s they left for Durham or America, and whole villages emptied.'],
      ['The Corpse Way', 'Until 1580 Grinton had the only churchyard in the upper dale. So the dead had to be carried there, up to 16 miles along the hillside in wicker coffins, as wood was too heavy. It took two days, with long flat stones to rest them on. Today it’s a lovely walk. Saint Paulinus is said to have baptised thousands of people in the Swale in the 620s, and it was called the English Jordan.'],
    ],
    fits: 'The Swale is said to be the fastest river in England, and its name may mean whirling. Swaledale has stone barns in every field, and drystone walls going straight up the fells. Richmond’s castle was begun in 1071, and there are about 50 other Richmonds round the world that are named after it, one way or another. It joins the Ure on the plain, and they go on as the Ouse. The Tees is the next river to the north.',
    know: ['It has been known to rise ten feet in 20 minutes.', 'Swaledale sheep, with black faces and curled horns, come from its valley.'],
    stops: [['Keld', 'North Yorkshire', 54.407, -2.165], ['Reeth', 'North Yorkshire', 54.387, -1.943], ['Richmond', 'North Yorkshire', 54.402, -1.737], ['Catterick', 'North Yorkshire', 54.38, -1.63], ['Topcliffe', 'North Yorkshire', 54.178, -1.39]],
    joins: ['ure'], others: 'Arkle Beck, Wiske and Cod Beck',
  },
  tees: {
    line: 'Middlesbrough’s river', miles: 85, rises: 'Cross Fell, Cumbria', ends: 'North Sea, near Middlesbrough',
    text: 'The Tees rises on the highest hill in the Pennines, drops over some of England’s finest waterfalls and ends among the docks and works of Teesside.',
    stories: [
      ['The first railway', 'On 27 September 1825 George Stephenson drove Locomotion No. 1 from Shildon to Stockton, with about 600 people hanging on to coal wagons, at up to 15 miles an hour. A man on a horse went in front with a flag until Stephenson told him to get out of the way. The Quaker owners then built a new port, Middlesbrough. It had 40 people in 1829 and 90,000 by 1900.'],
      ['Flowers from the Ice Age', 'Up by the falls of High Force and Cauldron Snout there are blue gentians and other plants that are at home in the Alps or the Arctic. They’ve been there since the ice melted. When a reservoir was planned on top of them in the 1960s botanists from all over fought it. They lost, and it was built to give water to the chemical works at the other end of the river.'],
    ],
    fits: 'The Tees was the border between Yorkshire and County Durham. Barnard Castle, half way down, gave Dickens the horrible school in Nicholas Nickleby. Lewis Carroll grew up at Croft, and began Jabberwocky there. The iron from its works went into Sydney Harbour Bridge. The blue Transporter Bridge at Middlesbrough opened in 1911. The Wear and the Tyne are the other two great rivers of the north-east.',
    stops: [['High Force', 'County Durham', 54.651, -2.187], ['Barnard Castle', 'County Durham', 54.543, -1.927], ['Yarm', 'North Yorkshire', 54.51, -1.354], ['Stockton-on-Tees', 'County Durham', 54.565, -1.31], ['Middlesbrough', 'North Yorkshire', 54.584, -1.235]],
    joins: [], others: 'Lune, Balder, Greta, Skerne and Leven',
  },
  wear: {
    line: 'Round Durham Cathedral to Sunderland', miles: 60, rises: 'Wearhead, County Durham', ends: 'North Sea, at Sunderland',
    text: 'The Wear flows out of the Pennines and loops tightly round the rock where Durham’s cathedral and castle stand, then runs north to Sunderland.',
    stories: [
      ['The saint who chose the spot', 'Saint Cuthbert died in 687 on an island off Northumberland. When the Vikings came, monks dug up his body, which hadn’t rotted, and carried it round the north for years. In 995 the coffin is said to have stuck fast, and a woman looking for her dun cow showed them the way to a rock in a bend of the Wear. The Normans built Durham’s great cathedral on it, and he’s still there.'],
      ['The Lambton Worm', 'Young John Lambton skipped church to fish in the Wear and pulled out a nasty little eel, which he threw down a well. While he was off at the Crusades it grew so big that it could wrap itself round a hill, and it ate sheep and children. He came back and killed it in armour stuck with blades. A song of 1867 about it is still sung in every pub in the area.'],
    ],
    fits: 'The Wear is between the Tyne and the Tees. Weardale had lead mines, Durham had coal, with a miners’ gala every July, and Sunderland had ships and glass. In about 700 Bede, the first great English historian, lived in the twin monasteries at Wearmouth and Jarrow. The pointed arches in the roof of the cathedral were some of the first anywhere, and led on to Gothic. People from Sunderland are called Mackems, and say that they aren’t Geordies.',
    stops: [['Stanhope', 'County Durham', 54.747, -2.01], ['Bishop Auckland', 'County Durham', 54.665, -1.677], ['Durham', 'County Durham', 54.774, -1.576], ['Chester-le-Street', 'County Durham', 54.857, -1.565], ['Sunderland', 'Tyne and Wear', 54.91, -1.383]],
    joins: [], others: 'Bedburn Beck, Gaunless, Browney and Deerness',
  },
  tyne: {
    line: 'Newcastle’s river', miles: 73, rises: 'Near Hexham, where the North and South Tyne meet', ends: 'North Sea, at Tynemouth',
    text: 'Two rivers, the North Tyne from the Scottish border and the South Tyne from the Pennines, meet near Hexham. The Tyne then runs east between Newcastle and Gateshead to the sea.',
    stories: [
      ['Coal, ships and lamps', 'By 1625 ships were taking 400,000 tons of coal a year from the Tyne to London. In about 1880 Newcastle’s Mosley Street was one of the first in the world to be lit by Joseph Swan’s electric bulb, the same sort that Edison made in America. Charles Parsons raced his Turbinia through Queen Victoria’s navy in 1897, and nothing could catch her. In 1910 a quarter of the world’s ships were built along the river and the coast near it.'],
      ['The Jarrow march', 'When Palmer’s shipyard closed, seven in ten men in Jarrow had no work. “Jarrow is on its own,” a minister told them. On 5 October 1936 200 of them set off to walk to London, nearly 300 miles, with a petition in an oak box and a dog in front. Ellen Wilkinson, their member of parliament, walked much of it with them. The prime minister wouldn’t see them.'],
    ],
    fits: 'The Tyne was the end of the Roman world: Hadrian’s Wall came down to it, at Wallsend. Newcastle takes its name from the castle that William the Conqueror’s son built in 1080. The Tyne Bridge of 1928 and the one at Sydney are close relations. The river was so dirty that it had no fish by the 1950s, and now it’s the best for salmon in England. The people of Tyneside are Geordies. The Wear, to the south, is the rival.',
    stops: [['Hexham', 'Northumberland', 54.975, -2.1], ['Corbridge', 'Northumberland', 54.972, -2.02], ['Newcastle upon Tyne', 'Tyne and Wear', 54.968, -1.606, true], ['Jarrow', 'Tyne and Wear', 54.985, -1.48], ['Tynemouth', 'Tyne and Wear', 55.01, -1.42]],
    joins: [], others: 'North Tyne, South Tyne, Derwent and Team',
  },
  tweed: {
    line: 'The river of the Scottish Borders', miles: 97, rises: 'Tweed’s Well, near Moffat', ends: 'North Sea, at Berwick-upon-Tweed',
    text: 'The Tweed flows east through the Borders and for about 17 miles marks the line between Scotland and England. It reaches the sea in England, at Berwick.',
    stories: [
      ['The abbeys and the raids', 'King David I of Scotland, who died in 1153, founded four great abbeys near the Tweed, at Melrose, Kelso, Dryburgh and Jedburgh. English armies burned them again and again. The heart of Robert the Bruce is buried at Melrose, after his friend James Douglas had taken it on crusade against the Moors in Spain and thrown it at them. Berwick changed hands 13 times before 1482.'],
      ['Walter Scott', 'Walter Scott, who made Scotland fashionable with books such as Rob Roy and Ivanhoe, built himself a house like a fairy-tale castle beside the Tweed at Abbotsford. In 1826 his publisher went bust and he owed £120,000. “My own right hand shall do it,” he said. He wrote himself nearly to death, and paid it. When he was dying in 1832 he had his bed put in the dining room so that he could hear the river.'],
    ],
    fits: 'The Tweed is the river of the Scottish Borders and the wool towns, Peebles, Galashiels and Hawick. It’s said that the Tweed, the Annan and the Clyde all rise on the same hill, or nearly, and go to three different seas. The Teviot joins it at Kelso. At Coldstream, where there’s a bridge to England, couples used to run away to get married, and General Monck’s soldiers, the Coldstream Guards, set out in 1660 to bring back the king.',
    know: ['It is one of Britain’s great salmon rivers.', 'Tweed cloth is linked with its name: a merchant is said to have misread “tweel”, Scots for twill.'],
    stops: [['Peebles', 'Scottish Borders', 55.651, -3.189], ['Galashiels', 'Scottish Borders', 55.602, -2.78], ['Melrose', 'Scottish Borders', 55.6, -2.72], ['Kelso', 'Scottish Borders', 55.597, -2.433], ['Coldstream', 'Scottish Borders', 55.65, -2.25], ['Berwick-upon-Tweed', 'Northumberland', 55.768, -2.005]],
    joins: [], others: 'Ettrick, Gala, Teviot, Till and Whiteadder',
  },
  // Wales
  'dee-wales': {
    line: 'From Snowdonia to Chester', miles: 70, rises: 'Dduallt, Snowdonia', ends: 'Irish Sea, between Wales and the Wirral',
    text: 'The Welsh Dee runs through Bala Lake and the Vale of Llangollen, forms part of the border, passes round Chester and ends in a wide sandy estuary.',
    stories: [
      ['The stream in the sky', 'At Pontcysyllte Thomas Telford and William Jessop had to get a canal across the Dee. They built 18 stone piers 126 feet high and laid an iron trough along the top. The mortar had ox blood in it, and they filled the trough and left it for six months to see if it leaked. It didn’t. There’s a path on one side and nothing at all on the other but a drop, and you sit in the boat and look down on treetops.'],
      ['The king rowed by kings', 'In 973 King Edgar of England came to Chester, and six or eight other kings, of the Scots, the Welsh and the islands, are said to have rowed him up the Dee to church while he steered. A thousand years before, the Twentieth Legion had its base there, and the biggest amphitheatre in Britain. “Miller of Dee”, in the old song, cared for nobody, and nobody cared for him.'],
    ],
    fits: 'The Welsh Dee was holy to the old Britons, and its Welsh name, Dyfrdwy, may mean water of the goddess. It’s said to run through Bala Lake without mixing. Owain Glyndŵr, who led the last great Welsh revolt in 1400, had his home beside it. Chester was a great port until the sand filled the estuary up, and ships went to the Mersey instead, on the other side of the Wirral. Aberdeen’s Dee is a different river.',
    stops: [['Bala', 'Gwynedd', 52.908, -3.59], ['Corwen', 'Denbighshire', 52.98, -3.375], ['Llangollen', 'Denbighshire', 52.97, -3.17], ['Bangor-on-Dee', 'Wrexham', 53.003, -2.912], ['Chester', 'Cheshire', 53.187, -2.89]],
    joins: [], others: 'Alwen, Ceiriog, Clywedog and Alyn',
  },
  usk: {
    line: 'Brecon to Newport', miles: 78, rises: 'Black Mountain, Brecon Beacons', ends: 'Severn Estuary, at Newport',
    text: 'The Usk circles the north of the Brecon Beacons through Brecon and Crickhowell, then turns south by Abergavenny to Newport.',
    stories: [
      ['Arthur’s Round Table', 'The Second Legion built its fortress at Caerleon in about AD 75, for more than 5,000 men, with a bath house as big as a cathedral. When the walls had fallen in and grass had grown over the amphitheatre, people decided that it must have been King Arthur’s Round Table. Geoffrey of Monmouth said so in 1136 in a book of made-up history, and it was a hit all over Europe. Tennyson stayed at the inn there to write about him.'],
      ['The Chartists', 'On 4 November 1839 about 5,000 miners and ironworkers marched down the valleys in the rain to Newport. They wanted a vote for every man and a secret ballot. Soldiers hidden in the Westgate Hotel fired, and at least 22 were killed. Their leader, John Frost, who’d been mayor, was sentenced to be hanged and cut in four, and was sent to Tasmania instead. All but one of the things that they asked for are now law.'],
    ],
    fits: 'The Usk starts on the Black Mountain, on the western side of the Brecon Beacons, and goes round them the long way. It’s one of the best salmon and trout rivers in Wales, with castles at Brecon, Crickhowell, Abergavenny and Usk. It joins the Severn’s estuary at Newport, where the tide goes up and down by over 12 metres, and that’s why there’s a bridge with no ramps. A ship from the 1400s was dug out of its bank in 2002.',
    stops: [['Sennybridge', 'Powys', 51.946, -3.568], ['Brecon', 'Powys', 51.946, -3.391], ['Crickhowell', 'Powys', 51.858, -3.138], ['Abergavenny', 'Monmouthshire', 51.82, -3.018], ['Usk', 'Monmouthshire', 51.703, -2.903], ['Newport', 'Newport', 51.588, -2.99]],
    joins: ['severn'], others: 'Honddu, Tarell, Gavenny, Olway and Afon Lwyd',
  },
  towy: {
    line: 'The longest river wholly in Wales, by most counts', miles: 75, rises: 'Cambrian Mountains, Ceredigion', ends: 'Carmarthen Bay, at Llansteffan',
    text: 'The Towy, or Tywi, runs south from the Cambrian Mountains through the reservoir of Llyn Brianne, then west along a broad valley of castles to Carmarthen.',
    stories: [
      ['Merlin’s oak', 'Carmarthen’s Welsh name, Caerfyrddin, is said to mean Merlin’s fort. An oak in the middle of the town was thought to be his. “When Merlin’s tree shall tumble down, then shall fall Carmarthen town,” people said. It was dead by the 1850s, a man having poisoned it to stop people gathering under it. The last bit was moved to a museum in 1978, and there were bad floods.'],
      ['The Robin Hood of Wales', 'Twm Siôn Cati, a landowner and poet called Thomas Jones, lived near Tregaron in the 1500s. He’s said to have hidden from the sheriff of Carmarthen in a cave above the upper Towy, and to have played tricks on the rich. Once he sold a man his own horse, painted another colour. He was pardoned by Queen Elizabeth, married an heiress and ended up as a magistrate.'],
    ],
    fits: 'The Towy is the longest river that’s completely in Wales, about 75 miles. The princes of south Wales ruled from Dinefwr Castle, on a crag above it, and there are others at Dryslwyn, Carreg Cennen and Llansteffan. Its valley is good for dairy cows. The Teifi, to the north-west, rises on the same hills. Dylan Thomas lived by the next estuary, at Laugharne, and wrote Under Milk Wood about somewhere very like it.',
    know: ['It is known for its sea trout, called sewin in Wales.'],
    stops: [['Llyn Brianne', 'Carmarthenshire', 52.13, -3.75], ['Llandovery', 'Carmarthenshire', 51.995, -3.8], ['Llandeilo', 'Carmarthenshire', 51.882, -3.99], ['Carmarthen', 'Carmarthenshire', 51.855, -4.305], ['Llansteffan', 'Carmarthenshire', 51.77, -4.385]],
    joins: [], others: 'Bran, Sawdde, Cothi and Gwili',
  },
  teifi: {
    line: 'The river of Cardigan', miles: 76, rises: 'Teifi Pools, Ceredigion', ends: 'Cardigan Bay',
    text: 'The Teifi rises in lakes in the hills of mid Wales and for most of its length divides Ceredigion from Carmarthenshire. It meets the sea just past Cardigan.',
    stories: [
      ['The last beavers', 'In 1188 Gerald of Wales, a churchman, rode round the country to raise men for a crusade, and wrote down all that he saw. He said that the Teifi was the only river in Wales that still had beavers, and that when hunted they bit off their own private parts and threw them to the dogs. It isn’t true. The beavers died out not long after, and there’s talk of bringing them back.'],
      ['Coracles and falls', 'At Cenarth the river comes down in steps, and in autumn you can watch the salmon jump. Men there have fished from coracles for perhaps 2,000 years. These are round baskets covered with skin or tarred cloth, with one paddle, and weigh so little that you can carry one home like a turtle’s shell. Two go downstream together with a net between them. Only a dozen or so licences are left.'],
    ],
    fits: 'The Teifi is in the heart of Welsh-speaking Wales, and starts in the Teifi Pools, in the empty hills above Strata Florida Abbey, where Welsh princes are buried. Below Tregaron it wanders through a great red bog that’s still growing. Lampeter has the oldest university in Wales, from 1822. In the 1800s Llandysul and its neighbours had dozens of woollen mills, which made flannel for the miners. The Towy is its bigger neighbour to the south.',
    know: ['Cardigan’s Welsh name, Aberteifi, means “mouth of the Teifi”.', 'The first eisteddfod on record was held at Cardigan Castle in 1176.'],
    stops: [['Strata Florida', 'Ceredigion', 52.275, -3.84], ['Tregaron', 'Ceredigion', 52.22, -3.934], ['Lampeter', 'Ceredigion', 52.112, -4.08], ['Newcastle Emlyn', 'Carmarthenshire', 52.039, -4.467], ['Cardigan', 'Ceredigion', 52.081, -4.66]],
    joins: [], others: 'Clettwr, Cerdin and Cych',
  },
  taff: {
    line: 'Cardiff’s river', miles: 40, rises: 'Brecon Beacons', ends: 'Cardiff Bay',
    text: 'The Taff starts as two streams, the Taf Fawr and Taf Fechan, which meet at Merthyr Tydfil. It runs down through the old coal valleys to Cardiff.',
    stories: [
      ['The first steam railway', 'On 21 February 1804 Richard Trevithick, a Cornish engineer, had his steam engine pull ten tons of iron and 70 men nine miles down the valley from Penydarren. It was the first journey by steam train in the world, more than 20 years before the Stockton and Darlington. It won Samuel Homfray, the ironmaster, a bet of 500 guineas. But the engine kept breaking the rails, and went back to driving a hammer.'],
      ['Aberfan', 'On the morning of 21 October 1966 a heap of waste from a coal mine, soaked by a hidden spring, slid down the hill at Aberfan, by the Taff, on to the village school. It killed 116 children and 28 adults. People had written to warn about it. The coal board denied that it was to blame, and even took money from the fund for the families to clear the rest away. That was paid back in 1997.'],
    ],
    fits: 'The Taff joined the iron of Merthyr, which had the biggest ironworks in the world, to the sea at Cardiff. The Rhondda comes into it at Pontypridd, whose old bridge of 1756 fell down twice while it was being built. In 1913 Cardiff sent out more coal than any other port, and it was a village a century before. “Taffy” may have come from the name Dafydd and not the river. Now there are otters and salmon by the rugby stadium.',
    know: ['The barrage across Cardiff Bay, finished in 1999, keeps the tide out of its mouth.'],
    stops: [['Merthyr Tydfil', 'Merthyr Tydfil', 51.745, -3.385], ['Abercynon', 'Rhondda Cynon Taf', 51.645, -3.327], ['Pontypridd', 'Rhondda Cynon Taf', 51.602, -3.342], ['Cardiff', 'Cardiff', 51.48, -3.187]],
    joins: [], others: 'Taf Fawr, Taf Fechan, Cynon and Rhondda',
  },
  conwy: {
    line: 'Snowdonia to Conwy Castle', miles: 34, rises: 'Llyn Conwy, on the Migneint moor', ends: 'Conwy Bay, Irish Sea',
    text: 'The Conwy flows north along the edge of Snowdonia, through Betws-y-Coed and Llanrwst, to the walled town of Conwy.',
    stories: [
      ['The iron ring', 'When Edward I conquered north Wales he built a ring of castles to hold it. Conwy’s took about 1,500 men just four years or so, from 1283, and cost £15,000, more money than he’d ever spent in one place. He moved the monks of Aberconwy out of the way, bones and all. In 1401 two cousins of Owain Glyndŵr got in while the garrison was at church, one of them dressed as a carpenter.'],
      ['Britain’s smallest house', 'On the quay at Conwy there’s a red house 1.8 metres wide. A fisherman called Robert Jones lived in it until 1900, and he was six feet three. He couldn’t stand up straight. Up the valley at Llanrwst is a steep bridge of 1636, so narrow that nobody can see who’s coming the other way, and at Dolgarrog in 1925 two dams burst and killed 16 people.'],
    ],
    fits: 'The Conwy marks the eastern edge of Eryri, or Snowdonia. It’s only about 34 miles long but it’s fast, and it takes in the Lledr and the Llugwy, with its Swallow Falls, at Betws-y-Coed. For centuries it was the line between the free princes of Gwynedd and lands that the English could reach. The Romans fished it for pearls, and one is said to be in the Crown. A road tunnel, the first in Britain to be sunk in pieces, has run under it since 1991.',
    know: ['Thomas Telford’s suspension bridge has crossed it beside the castle since 1826.'],
    stops: [['Llyn Conwy', 'Conwy', 52.997, -3.82], ['Betws-y-Coed', 'Conwy', 53.092, -3.795], ['Llanrwst', 'Conwy', 53.138, -3.798], ['Conwy', 'Conwy', 53.282, -3.826]],
    joins: [], others: 'Machno, Lledr, Llugwy and Crafnant',
  },
  // Scotland
  tay: {
    line: 'The longest river in Scotland', miles: 120, rises: 'Ben Lui, Stirling', ends: 'Firth of Tay, North Sea',
    text: 'The Tay flows east across the Highlands, through Loch Tay and Perth, to a wide firth at Dundee. It carries more water than any other river in the UK.',
    stories: [
      ['The bridge disaster', 'On 28 December 1879, in a gale, the middle of the new Tay Bridge fell into the river with a train on it. Nobody lived, and there were about 75 people on board. Its designer, Thomas Bouch, had not allowed enough for the wind, and he died within a year. The engine was pulled out, mended and used again, and called the Diver. William McGonagall, often called the worst poet ever, wrote a poem about it.'],
      ['Miss Ballantine’s fish', 'On 7 October 1922 Georgina Ballantine, a nurse and the ghillie’s daughter, hooked a salmon at Caputh as the light was going. It took her two hours and pulled the boat half a mile. It weighed 64 pounds. She gave it to the hospital in Perth, and staff and patients had it for dinner. No one has beaten it with a rod in Britain, though plenty of men have tried.'],
    ],
    fits: 'The Tay is the longest river in Scotland, about 120 miles, and brings down more water than the Thames and the Severn together. The kings of Scots were crowned at Scone, just above Perth, on the stone that Edward I took. Shakespeare’s Birnam Wood is on its bank, at Dunkeld. At Dundee, which lived by “jute, jam and journalism”, you can see Captain Scott’s ship, the Discovery. The Forth is the next great river to the south.',
    stops: [['Ben Lui', 'Stirling', 56.39, -4.8], ['Killin', 'Stirling', 56.468, -4.319], ['Kenmore', 'Perth and Kinross', 56.585, -3.998], ['Dunkeld', 'Perth and Kinross', 56.565, -3.584], ['Perth', 'Perth and Kinross', 56.396, -3.428], ['Dundee', 'Dundee City', 56.456, -2.97]],
    joins: [], others: 'Lyon, Tummel, Isla, Almond and Earn',
  },
  spey: {
    line: 'Scotland’s whisky river', miles: 107, rises: 'Loch Spey, Highland', ends: 'Moray Firth, at Spey Bay',
    text: 'The Spey runs north-east past the Cairngorms to the Moray Firth. It is the third-longest river in Scotland and the fastest-flowing.',
    stories: [
      ['Whisky', 'There used to be hundreds of secret stills in the hills by the Spey. When Parliament made it cheaper to be legal, in 1823, George Smith of Glenlivet was the first to go straight, and slept with two pistols because his neighbours wanted to burn him out. There are now about 50 distilleries, Macallan, Glenfiddich and Aberlour among them. The angels’ share, two parts in a hundred, goes off into the air each year.'],
      ['Floating the forest', 'For centuries men called floaters tied up to 800 pine logs from the forests of Abernethy and Rothiemurchus into rafts and steered them down the Spey to be made into ships at Garmouth. King Charles II landed there in 1650 and was made to sign a promise to the Presbyterians before he could get his feet dry. Canoeists have now taken the place of the rafts.'],
    ],
    fits: 'The Spey starts at a small loch near the Great Glen and goes past Newtonmore, Aviemore and Grantown to Spey Bay, where there are often dolphins. The Cairngorms are on its right, the highest big block of land in Britain. It runs so fast to the very end that it’s never had a proper harbour. The Findhorn and the Ness are to the west and the Deveron, the Don and the Dee to the east. There’s a long walk beside it, the Speyside Way.',
    know: ['It is famous for salmon, and the long “Spey cast” used in fly fishing began here.'],
    stops: [['Newtonmore', 'Highland', 57.055, -4.12], ['Aviemore', 'Highland', 57.19, -3.82], ['Grantown-on-Spey', 'Highland', 57.32, -3.605], ['Aberlour', 'Moray', 57.472, -3.227], ['Spey Bay', 'Moray', 57.67, -3.095]],
    joins: [], others: 'Truim, Feshie, Avon and Fiddich',
  },
  clyde: {
    line: 'Glasgow’s river, second-longest in Scotland', miles: 110, rises: 'Lowther Hills, South Lanarkshire', ends: 'Firth of Clyde',
    text: 'The Clyde runs north-west from the Southern Uplands through Lanark and Glasgow, then widens into the Firth of Clyde.',
    stories: [
      ['Clyde built', 'In 1812 Henry Bell’s Comet began the first passenger steamers in Europe, from Glasgow down the river. By 1913 the Clyde built nearly one in five of all the ships in the world. The Cutty Sark, the Lusitania and the royal yacht Britannia were made there. In 1971, when the government was going to shut the yards, Jimmy Reid got the men to stay in and finish the ships themselves. “There will be no bevvying,” he told them.'],
      ['A river dug by hand', 'The Clyde at Glasgow was so shallow that people could wade across it at low tide. In the 1770s John Golborne, an engineer, built stone jetties that made the water scour its own bed. “The Clyde made Glasgow and Glasgow made the Clyde,” they say. The city grew rich on tobacco, sugar and cotton, and its merchants walked about in red cloaks. James Watt thought of a better steam engine on Glasgow Green in 1765.'],
    ],
    fits: 'The Clyde begins in the same hills as the Tweed, tumbles over the Falls of Clyde near Lanark, where Robert Owen ran a model mill village at New Lanark, and goes north-west to the sea. It’s about as long as the Spey, and only the Tay is longer in Scotland. The early kings of Strathclyde ruled from Dumbarton Rock. Steamers took working people “doon the watter” to Rothesay for their holidays. Nuclear submarines now go out from Faslane.',
    know: ['Its shipyards built the Queen Mary and the QE2.'],
    stops: [['Lowther Hills', 'South Lanarkshire', 55.41, -3.65], ['Lanark', 'South Lanarkshire', 55.67, -3.79], ['Motherwell', 'North Lanarkshire', 55.785, -4.01], ['Glasgow', 'Glasgow City', 55.856, -4.257], ['Greenock', 'Inverclyde', 55.95, -4.76]],
    joins: [], others: 'Kelvin, White Cart Water, Black Cart Water and Leven',
  },
  'dee-scotland': {
    line: 'The river of Royal Deeside', miles: 87, rises: 'Wells of Dee, Cairngorms', ends: 'North Sea, at Aberdeen',
    text: 'The Aberdeenshire Dee rises high in the Cairngorms and flows east past Braemar and Balmoral to Aberdeen.',
    stories: [
      ['Balmoral', 'Queen Victoria and Prince Albert came to see the old castle at Balmoral in 1848, and it reminded him of Germany. They pulled it down and built a bigger one, with tartan on the floors. After he died she leaned on John Brown, a blunt Highland servant who called her “wumman”, and people talked. Queen Elizabeth died there on 8 September 2022, and her coffin was driven down beside the Dee.'],
      ['The Linn of Dee', 'At the Linn of Dee the whole river goes through a crack that you could step over, if you were mad. Lord Byron, who grew up near it, tripped there as a boy, and a man caught him just in time. In September 1715 the Earl of Mar held a hunt at Braemar that was really a rising for the Stuarts. When the flag went up the gold ball fell off the top, and people took it for a bad sign.'],
    ],
    fits: 'The Aberdeenshire Dee runs from the high Cairngorms nearly straight to the North Sea, and “Royal Deeside” has been a smart place to holiday since Victoria’s day. At Braemar the king comes to the games every September. Its salmon are famous. The Don comes down a few miles to the north, and Aberdeen, the granite city, grew up between the two and then on oil. Wales has a Dee too, and so has Galloway.',
    know: ['Its source, about 4,000 feet up, is the highest of any big river in the UK.'],
    stops: [['Braemar', 'Aberdeenshire', 57.005, -3.4], ['Balmoral', 'Aberdeenshire', 57.041, -3.23, true], ['Ballater', 'Aberdeenshire', 57.049, -3.04], ['Banchory', 'Aberdeenshire', 57.05, -2.503], ['Aberdeen', 'Aberdeen City', 57.13, -2.09]],
    joins: [], others: 'Lui, Clunie, Muick and Feugh',
  },
  'don-scotland': {
    line: 'Aberdeen’s other river', miles: 84, rises: 'The Grampians, Aberdeenshire', ends: 'North Sea, at Aberdeen',
    text: 'The Aberdeenshire Don keeps to the north of the Dee, through farmland and past ruined castles, and reaches the sea only a couple of miles from it.',
    stories: [
      ['The castle ring', 'Strathdon has castles every few miles, because it was a back road into the Highlands. Kildrummy was the finest. In 1306 Robert the Bruce’s brother Nigel held it against the English, and a blacksmith called Osbourne was promised all the gold that he could carry to set fire to it. When it fell they poured it, melted, down his throat. Corgarff Castle, higher up, has an outer wall shaped like a star.'],
      ['Bridge and wool', 'The Brig o’ Balgownie crosses the Don at Aberdeen in one pointed arch, over black water. Thomas the Rhymer was supposed to have said that it’d fall if an only son rode over it on a mare’s only foal. Byron, who was one, remembered being afraid of it as a boy. The river turned mills for paper and wool, and at Inverurie, higher up, Bruce won a battle in 1308 though he had to be lifted on to his horse.'],
    ],
    fits: 'The Aberdeenshire Don is the Dee’s quieter twin. “A mile o’ Don’s worth two o’ Dee,” goes the rhyme, “except for salmon, stone and tree.” It has better farmland, and Aberdeen Angus cattle come from near it. It’s one of the best trout rivers in Scotland. It starts at about 2,000 feet on the edge of the Cairngorms. Yorkshire’s Don, at Sheffield, has the same old name, which goes back to a goddess or just a word for river.',
    know: ['The oldest part of Aberdeen, with its cathedral and university, is close to the Don. The harbour is on the Dee.'],
    stops: [['Strathdon', 'Aberdeenshire', 57.2, -3.07], ['Alford', 'Aberdeenshire', 57.24, -2.71], ['Inverurie', 'Aberdeenshire', 57.283, -2.37], ['Dyce', 'Aberdeen City', 57.21, -2.18], ['Aberdeen', 'Aberdeen City', 57.175, -2.085]],
    joins: [], others: 'Ernan, Bucket and Ury',
  },
  forth: {
    line: 'Short river, great firth', miles: 29, rises: 'Aberfoyle, where two streams meet', ends: 'Firth of Forth, North Sea',
    text: 'The Forth meanders over flat land from Aberfoyle to Stirling. Beyond Stirling it widens into the firth that divides Edinburgh from Fife.',
    stories: [
      ['Stirling Bridge', 'On 11 September 1297 an English army began to cross the narrow wooden bridge at Stirling, two horsemen at a time. William Wallace and Andrew Moray waited on the hill. When about half had got over they charged down and cut them off. The fat, hated English treasurer, Hugh de Cressingham, was killed, and it’s said that Wallace had a sword belt made from his skin. Bannockburn, Robert the Bruce’s great win of 1314, is two miles away.'],
      ['The Forth Bridge', 'After the Tay Bridge fell nobody was taking any chances. The Forth Bridge used 53,000 tonnes of steel, about seven times the weight of iron in the Eiffel Tower, and 4,600 men. At least 73 of them died. It was opened in March 1890, and the Prince of Wales drove in the last rivet, a gold one. “Like painting the Forth Bridge” means a job that never ends, but in 2011 they did finish, with a paint that lasts 25 years.'],
    ],
    fits: 'The Forth begins under Ben Lomond and takes 29 miles to go what a crow does in half that, across flat land that was a sea bed. It was the way into the Highlands: “Forth bridles the wild Highlandman,” they said. Below Stirling is the firth, with Edinburgh and its port of Leith on one side and Fife on the other. There are three great bridges side by side at Queensferry, from 1890, 1964 and 2017, each the wonder of its day.',
    stops: [['Aberfoyle', 'Stirling', 56.178, -4.384], ['Stirling', 'Stirling', 56.128, -3.935, true], ['Alloa', 'Clackmannanshire', 56.108, -3.795]],
    joins: [], others: 'Teith, Allan Water and Devon',
  },
  nith: {
    line: 'Dumfries’s river', miles: 70, rises: 'Carsphairn hills, East Ayrshire', ends: 'Solway Firth',
    text: 'The Nith flows south-east through Nithsdale to Dumfries, then out into the wide sands of the Solway Firth.',
    stories: [
      ['Robert Burns', 'Robert Burns took the farm at Ellisland in 1788. He’d walk up and down by the Nith making up songs, and wrote Tam o’ Shanter there in a day, his wife said, and Auld Lang Syne as well. The land was poor, so he gave up and became a taxman in Dumfries, and stopped smugglers. He died there in 1796, at 37. On the day of his funeral his wife, Jean Armour, had their last son.'],
      ['The murder in the church', 'On 10 February 1306 Robert the Bruce met his rival, John Comyn, in front of the altar of the Greyfriars church in Dumfries. They quarrelled, and Bruce stabbed him. He came out and said that he thought he’d killed him. “I’ll make sure,” said his friend Roger Kirkpatrick, and went in. Six weeks later Bruce was crowned king of Scots, and it took him eight years to make it stick.'],
    ],
    fits: 'The Nith is the biggest river of Dumfries and Galloway, in the south-west corner of Scotland, and runs through Nithsdale to the Solway Firth, with England on the other side. The pink castle of Drumlanrig stands above it. J. M. Barrie went to school in Dumfries and played pirates in a garden by the water, and that was the start of Peter Pan. In winter geese come to the marshes at its mouth all the way from Svalbard.',
    stops: [['New Cumnock', 'East Ayrshire', 55.395, -4.185], ['Sanquhar', 'Dumfries and Galloway', 55.368, -3.925], ['Thornhill', 'Dumfries and Galloway', 55.24, -3.775], ['Dumfries', 'Dumfries and Galloway', 55.067, -3.613]],
    joins: [], others: 'Crawick Water, Scaur Water and Cairn Water',
  },
  findhorn: {
    line: 'A white-water river', miles: 62, rises: 'Monadhliath Mountains, Highland', ends: 'Moray Firth, at Findhorn',
    text: 'The Findhorn runs from lonely hills south of Inverness through deep wooded gorges to a sheltered bay near Forres.',
    stories: [
      ['The Muckle Spate', 'In August 1829 it rained for three days on the hills. The Findhorn came up 50 feet at Randolph’s Leap, and a butler is said to have caught a salmon there with his umbrella, high above where the river normally runs. Whole farms went down to the sea. A gentleman called Thomas Dick Lauder went round afterwards and wrote it all down, from the drowned cows to the woman on her own bed.'],
      ['Three witches', 'Shakespeare has Macbeth meet the three witches on “a blasted heath” on his way to Forres, near the mouth of the Findhorn. The real Macbeth beat King Duncan close by in 1040 and ruled for 17 years, not badly. At Forres there’s a stone 6.5 metres tall, carved with a battle by the Picts more than 1,000 years ago, in a glass box to keep off the rain.'],
    ],
    fits: 'The Findhorn comes from the Monadhliath, the grey hills, and goes to the Moray Firth between the Ness and the Spey. The village of Findhorn at its mouth is the third of that name: one was lost under the sand and another under the sea. In 1962 three people living in a caravan there grew huge cabbages with advice from the plants, they said, and it became one of the best-known spiritual communities in the world.',
    know: ['It is one of Scotland’s classic rivers for kayaking.'],
    stops: [['Tomatin', 'Highland', 57.335, -3.99], ['Forres', 'Moray', 57.605, -3.645], ['Findhorn', 'Moray', 57.655, -3.615]],
    joins: [], others: 'Eskin, Divie and Dorback Burn',
  },
  ness: {
    line: 'Short, but it drains Loch Ness', miles: 6, rises: 'Loch Dochfour, at the end of Loch Ness', ends: 'Moray Firth, at Inverness',
    text: 'The Ness is only about six miles long. It takes the water of Loch Ness through the middle of Inverness to the Moray Firth.',
    stories: [
      ['The monster', 'Saint Columba, an Irish monk, is said to have come to the Ness in about 565 and met some men burying a swimmer. He sent one of his monks in after the man’s boat. A beast came up, roaring. Columba made the sign of the cross and told it to go back, and it went “as if pulled with ropes”. Nobody heard much more until a road was built along the loch in 1933. The famous photo of 1934 was a toy submarine with a neck.'],
      ['Culloden', 'On 16 April 1746 the last battle on British soil was fought on a moor five miles from Inverness. Bonnie Prince Charlie’s tired, hungry Highlanders ran at the guns in the sleet, and it was all over in under an hour, with about 1,500 of them dead. The wounded were killed where they lay. After that the kilt and the bagpipes were banned, more or less, and the clans were broken.'],
    ],
    fits: 'The Ness is short but wide, as it empties a loch that holds more water than all the lakes of England and Wales together. The loch lies in the Great Glen, a crack that goes right across Scotland, and Thomas Telford’s Caledonian Canal, of 1822, joins it up. Inverness is the capital of the Highlands. The middle of the river there has wooded islands with old iron footbridges, and you can watch people fishing for salmon in the city centre.',
    stops: [['Loch Dochfour', 'Highland', 57.42, -4.3], ['Inverness', 'Highland', 57.478, -4.225]],
    joins: [],
  },
  // Northern Ireland
  bann: {
    line: 'The longest river in Northern Ireland', miles: 80, rises: 'Mourne Mountains, County Down', ends: 'Atlantic Ocean, near Castlerock',
    text: 'The Bann comes in two parts. The Upper Bann runs from the Mournes into Lough Neagh, and the Lower Bann carries on from the lough north to the sea.',
    stories: [
      ['The first people in Ireland', 'At Mount Sandel, on a cliff above the Bann near Coleraine, people were building round huts from bent saplings nearly 10,000 years ago. They ate salmon and eels, wild pigs and hazelnuts. It was dug in the 1970s by Peter Woodman before houses went up. The same eels are still there: they swim 4,000 miles from the Sargasso Sea and wait in the lough for 15 years or more before they go back to breed.'],
      ['Linen', 'In 1698 Louis Crommelin, a French Protestant who’d fled to Ireland, was asked by the king to teach people to make better linen. The Upper Bann’s quick water turned the wheels, and fields were white with cloth laid out to bleach. Banbridge, Portadown and Lurgan grew up on it. The bridge road in Banbridge was cut down through the hill in 1834, because the horses kept fainting on the way up.'],
    ],
    fits: 'The Bann is the longest river in Northern Ireland, 80 miles in its two halves, with Lough Neagh between. Six rivers fill the lough and only the Bann leaves it, and in the last few summers its water has gone green with algae. People use the river as a rough line: “west of the Bann” is more Catholic, less built up and, people there say, forgotten. The Blackwater also runs into the lough, and the Lagan nearly touches it.',
    stops: [['Mourne Mountains', 'County Down', 54.17, -6.08], ['Banbridge', 'County Down', 54.35, -6.27], ['Portadown', 'County Armagh', 54.422, -6.447], ['Lough Neagh', '', 54.6, -6.4], ['Coleraine', 'County Londonderry', 55.133, -6.668]],
    joins: ['blackwater'], others: 'Cusher, Main (through Lough Neagh) and Clady',
  },
  lagan: {
    line: 'Belfast’s river', miles: 53, rises: 'Slieve Croob, County Down', ends: 'Belfast Lough',
    text: 'The Lagan rises on Slieve Croob, makes a wide bend through Lisburn and flows into Belfast, where it meets the sea. It forms much of the border between Antrim and Down.',
    stories: [
      ['The Titanic', 'At noon on 31 May 1911 the Titanic slid into the Lagan at Belfast in 62 seconds, greased with 22 tons of soap and tallow. Harland and Wolff had 15,000 men, and eight had died building her. She sank in April 1912. “She was all right when she left here,” they say. The two yellow cranes that stand over the river, Samson and Goliath, came sixty years later.'],
      ['The Farset', 'Belfast is named after a different river, the Farset, which meets the Lagan there. It’s now in a pipe under High Street, big enough to drive a bus through. In April and May 1941 German bombs killed about 1,000 people in the city, and firemen came up from Dublin to help, though it wasn’t their war. Near the source, on Slieve Croob, people carry stones up to the top on the first Sunday of August.'],
    ],
    fits: 'The Lagan flows from the hills of County Down through the linen country to Belfast Lough. In 1791 or so it was joined by canal to Lough Neagh, near the Bann, and barges took coal in and linen out until 1958. The towpath is now a long green park almost into the middle of the city. Lisburn is on it, and C. S. Lewis was born near its mouth. The clean-up since the 1980s has brought seals up as far as the weir.',
    stops: [['Slieve Croob', 'County Down', 54.337, -5.975], ['Dromore', 'County Down', 54.415, -6.15], ['Lisburn', 'County Antrim', 54.51, -6.04], ['Belfast', 'County Antrim', 54.597, -5.92]],
    joins: [], others: 'Ravernet and Farset',
  },
  foyle: {
    line: 'Derry’s river', miles: 20, rises: 'Strabane and Lifford, where the Finn and Mourne meet', ends: 'Lough Foyle, Atlantic Ocean',
    text: 'The Foyle begins where two rivers meet on the border with the Republic of Ireland and flows north through Derry, or Londonderry, to Lough Foyle.',
    stories: [
      ['The siege', 'In December 1688 13 apprentice boys shut the gates of Derry against the soldiers of James II, the Catholic king who was losing his throne. The next April he came himself, and they shouted “No surrender!” For 105 days there was nothing to eat but dogs and rats, and thousands died. On 28 July 1689 a ship, the Mountjoy, broke through the boom across the Foyle. The walls are still whole, a mile round.'],
      ['Bloody Sunday', 'On 30 January 1972 British paratroopers shot 13 people dead at a march for civil rights in the Bogside, below Derry’s walls, and another died later. The first inquiry cleared the soldiers. The second took 12 years, and in 2010 the prime minister, David Cameron, told Parliament that it had been “unjustified and unjustifiable”. People in the square, watching on a screen, cheered and wept.'],
    ],
    fits: 'The Foyle is made when the Finn and the Mourne meet, between Strabane and Lifford. It runs north past Derry, the second city of Northern Ireland, which Saint Columba founded in 546, or so it’s said, and which London companies rebuilt, and that’s how it got its longer name. German submarines gave themselves up there in 1945. Amelia Earhart, the first woman to fly the Atlantic alone, came down in a field beside it in 1932. The Bann is the next big river to the east.',
    know: ['For part of its way the river itself is the border: County Donegal is on one bank and County Tyrone on the other.', 'The curving Peace Bridge, for walkers and cyclists, has joined the two sides of the city since 2011.'],
    stops: [['Strabane', 'County Tyrone', 54.828, -7.465], ['Derry / Londonderry', 'County Londonderry', 54.997, -7.315]],
    joins: [], others: 'Finn and Mourne',
  },
  blackwater: {
    line: 'Into the south of Lough Neagh', miles: 57, rises: 'Near Fivemiletown, County Tyrone', ends: 'Lough Neagh',
    text: 'The Ulster Blackwater flows along the edge of Tyrone and Armagh, and for part of its way marks the border with County Monaghan in the Republic of Ireland.',
    stories: [
      ['The Yellow Ford', 'Hugh O’Neill, the Earl of Tyrone, had been brought up partly by the English and knew how they fought. On 14 August 1598 an army under his old enemy Henry Bagenal was marching to save a fort on the Blackwater. O’Neill had dug ditches and pits in the way. Bagenal lifted his visor for a better look and was shot in the face. About 1,500 were killed, and it was the worst defeat that the English ever had in Ireland.'],
      ['The flight of the earls', 'Hugh O’Neill was beaten in the end, at Kinsale. In September 1607 he and other chiefs of Ulster got on a ship in Donegal and never came back. King James gave their land to settlers from Scotland and England, and Northern Ireland’s troubles go back to that. O’Neill’s stone chair, where the chiefs of his family had been made, was near Dungannon, a few miles from the river, and the English smashed it.'],
    ],
    fits: 'The Ulster Blackwater goes into the south-west corner of Lough Neagh, and the Bann takes its water on to the sea. It runs by Caledon, Benburb, whose ruined castle is on a cliff over a gorge, and Moy, whose square was laid out like one in Italy. Saint Patrick’s city, Armagh, with its two cathedrals, is close by, and so are the orchards that grow Bramley apples. There’s another Blackwater in the south, in Munster, and one in Essex.',
    stops: [['Aughnacloy', 'County Tyrone', 54.413, -6.975], ['Caledon', 'County Tyrone', 54.35, -6.84], ['Moy', 'County Tyrone', 54.447, -6.69]],
    joins: ['bann'],
  },
};
