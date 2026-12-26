// What to say about each place in the States and Counties quizzes (quizzes/map/topics/subdivisions.js), by the quiz’s id
// and the place’s code.
//
//   text      a short summary, in our own words
//   places    its main towns and cities
//   capital, and largest if its biggest city is another one
//   joined    the year it became a state or part of the country
//   nickname
//   stories   [title, text], each about the place itself: name people and places afresh, and say who they are
//   fits      where it is among its neighbours, and what it has meant to the people round it
//   know      a fact or two that the stories leave out (optional)
//   remember  a way to remember it, if there’s a good one
//
// After a change: npm run check-learn

export const STATES = {
  'england-counties': {
    bedfordshire: {
      text: 'Bedfordshire is a small, mostly flat county north of London.',
      stories: [
        ['The tinker of Bedford', 'John Bunyan, who mended pots and pans, was put in Bedford prison in 1660 for preaching without a licence. He could have gone home if he’d promised to stop. He wouldn’t, and was in there for 12 years with his Bible, while his blind daughter brought him soup. In a cell he began a story about a man called Christian who sets off with a heavy pack for the Celestial City.'],
      ],
      fits: 'Bedfordshire lies between London and the Midlands, with the M1 and the main railways running through it. Luton made straw hats, then Vauxhall cars, and now has the airport. The brickworks round Stewartby once made more bricks than anywhere else in the world, and Italians came over in the 1950s to work in them, which is why Bedford has such good coffee. Hertfordshire is to the south and Cambridgeshire to the east.',
      places: 'Bedford, Luton, Dunstable',
      know: ['The airship R101 was built here, at Cardington.'],
    },
    berkshire: {
      text: 'Berkshire is a long, narrow county west of London, along the south side of the Thames.',
      stories: [
        ['The day Windsor burned', 'On 20 November 1992 a lamp set fire to a curtain in the private chapel of Windsor Castle. It burned for 15 hours. Soldiers and staff made a chain and handed out paintings and furniture, with Prince Andrew among them. Queen Elizabeth II, who came to look in a mackintosh, called it her annus horribilis, her horrible year. She opened Buckingham Palace to visitors to help to pay for the repairs.'],
      ],
      fits: 'Berkshire is called the Royal County because of Windsor. The Thames is its northern edge, with Oxfordshire and Buckinghamshire on the other side. Oscar Wilde was locked up in Reading, and wrote a ballad about a hanging there. Now the Thames Valley is full of computer firms, along the M4. The west is quite different, with chalk hills where racehorses are trained at Lambourn.',
      places: 'Reading, Slough, Windsor, Bracknell',
      know: ['Reading Festival, Ascot races and Eton College are all here.'],
    },
    bristol: {
      text: 'Bristol is a city that’s a county of its own, on the River Avon. It grew rich as a port, partly on the slave trade.',
      stories: [
        ['Into the harbour', 'On 7 June 2020 a crowd in Bristol pulled down the statue of Edward Colston, rolled it to the harbour and threw it in. Colston gave money to the city’s schools and poorhouses in the 1700s, and made it from ships that carried about 84,000 Africans into slavery. People had asked for years for the words on the statue to be changed. It’s in a museum now, lying down, with the paint still on it.'],
      ],
      fits: 'Bristol was the second port of England after London for hundreds of years. John Cabot sailed from it in 1497 and found Newfoundland. The harbour’s tide goes up and down so far that ships were left lying in the mud, and had to be strongly built, so people said “shipshape and Bristol fashion”. Gloucestershire is to the north and Somerset to the south, and it was made a county of its own in 1373. Concorde was built at Filton.',
      places: 'Bristol',
      know: ['Brunel’s Clifton Suspension Bridge and his ship the SS Great Britain are here.', 'Banksy and Wallace and Gromit both come from Bristol.'],
    },
    buckinghamshire: {
      text: 'Buckinghamshire is a long county north-west of London, with the Chiltern Hills across the south.',
      stories: [
        ['Breaking Enigma', 'In the Second World War nearly 9,000 people, most of them women, worked in huts in the garden of Bletchley Park and told nobody. The mathematician Alan Turing designed a machine there to find the settings of the Germans’ Enigma codes each day. In 1943 Tommy Flowers, a post office engineer, built Colossus, one of the first computers. Churchill called them the geese that laid the golden eggs and never cackled.'],
      ],
      fits: 'Buckinghamshire goes from the edge of London to the Midlands. In the south are beech woods, which made High Wycombe a town of chair makers, and film studios at Pinewood, where James Bond is made. The Great Train Robbery was at Ledburn, in 1963. In the north is Milton Keynes, a new city laid out on a grid from 1967, with concrete cows. Oxfordshire is to the west.',
      places: 'Aylesbury, High Wycombe, Milton Keynes',
      know: ['The prime minister’s country house, Chequers, is here.'],
    },
    cambridgeshire: {
      text: 'Cambridgeshire is a flat county in the east, much of it fenland that was drained for farming.',
      stories: [
        ['“The secret of life”', 'On 28 February 1953 Francis Crick walked into the Eagle, a pub in Cambridge, and said that he and James Watson had found the secret of life. It was the shape of DNA, a twisted ladder. They’d used an X-ray picture taken by Rosalind Franklin in London, without telling her. She died at 37, four years before they and Maurice Wilkins got the Nobel Prize.'],
      ],
      fits: 'Cambridgeshire is mostly fens, which were marsh until Dutch engineers drained them in the 1600s, and the black soil has been sinking ever since. Ely, with its cathedral like a ship, was an island where Hereward the Wake held out against the Normans. Oliver Cromwell came from Huntingdon. The university began in 1209, when scholars ran away from trouble in Oxford. Norfolk and Suffolk are to the east.',
      places: 'Cambridge, Peterborough, Ely, Huntingdon',
      know: ['Cambridge has the third oldest university in the world still running.', 'Holme Fen, nearly 3 metres below sea level, is the lowest place in Britain.'],
    },
    cheshire: {
      text: 'Cheshire is a county of dairy farms south of Manchester, next to Wales.',
      stories: [
        ['Walls and a clock', 'Chester was a fortress for 5,000 Roman soldiers, and its walls, two miles round, still follow theirs. In 1645 King Charles I stood on them and watched his army being beaten at Rowton Heath. The shops have a second row of shops on top, called the Rows, from the 1200s, and nobody’s sure why. An old rule is said to let you shoot a Welshman with a bow after midnight. It isn’t true any more.'],
      ],
      fits: 'Cheshire is a green plain between Wales and the Peak District, and Manchester’s footballers live in its villages. Salt has been dug under Northwich and Winsford since the Romans, and whole streets have sunk. Crewe is a town made by a railway company. The Jodrell Bank telescope followed the first Sputnik. In 1984 a man 2,000 years old, strangled and hit on the head, was found in a bog at Lindow.',
      places: 'Chester, Warrington, Crewe, Macclesfield',
      know: ['Chester has the most complete city walls in Britain.', 'Lewis Carroll, who made up the Cheshire Cat, was born here.'],
    },
    cornwall: {
      text: 'Cornwall is at the far south-west tip of England, with sea on three sides.',
      stories: [
        ['“Come all ye Cornishmen”', 'In 1497 Michael Joseph, a blacksmith from the Lizard, led 15,000 Cornishmen to London because they were being taxed for a war with Scotland, which had nothing to do with them. They were beaten at Blackheath. Joseph said on the way to be hanged that he’d have “a name perpetual and a fame permanent and immortal”. A statue of him, An Gof, the smith, is in his village.'],
      ],
      fits: 'Cornwall is joined to the rest of England by only a few miles of land, along the Tamar, with Devon on the other side, and many Cornish people say that it isn’t England at all. Its miners took their skills, and their pasties, to Mexico and Australia. King Arthur is said to have been born at Tintagel. In St Ives the light brought painters. People have more trouble finding a house now than visitors do.',
      places: 'Truro, Falmouth, Newquay, Penzance',
      know: ['It has a language of its own, Cornish, related to Welsh and Breton.', 'Its tin mines are a World Heritage site.'],
      remember: 'Land’s End is at the end of it.',
    },
    cumbria: {
      text: 'Cumbria is in the far north-west of England, taking in the whole of the Lake District.',
      stories: [
        ['Mrs Heelis', 'Beatrix Potter bought Hill Top farm, in the Lake District, in 1905 with the money from The Tale of Peter Rabbit. Mr Tod, Tom Kitten and the rest all live round there. She married a local solicitor, William Heelis, and went about in clogs and an old sack, winning prizes for her sheep. When she died in 1943 she left 14 farms and 4,000 acres to the National Trust, to be kept as they were.'],
      ],
      fits: 'Cumbria was made in 1974 out of Cumberland and Westmorland and a bit of Lancashire. It’s next to Scotland, and for 300 years families of raiders called reivers stole each other’s cattle over the border and gave us the word “blackmail”. Hadrian’s Wall ends here. William Wordsworth’s daffodils were by Ullswater. Submarines are built at Barrow. Northumberland and Durham are over the Pennines to the east.',
      places: 'Carlisle, Kendal, Barrow-in-Furness',
      know: ['It has England’s highest mountain, Scafell Pike, and its largest lake, Windermere.'],
    },
    derbyshire: {
      text: 'Derbyshire is a county in the middle of England, with much of the Peak District, Britain’s first national park.',
      stories: [
        ['The village that shut itself in', 'In 1665 a box of cloth from London came to the tailor of Eyam, with fleas in it, and plague. The rector, William Mompesson, asked the people to stay in the village so that it wouldn’t spread. They did, for 14 months. Food was left at a stone, and they paid with coins in vinegar. About 260 of them died, and one woman, Elizabeth Hancock, buried six children and her husband in eight days.'],
      ],
      fits: 'Derbyshire has the Peak District in the north and west, with Sheffield and Manchester just over its edges. In 1932 hundreds of factory workers walked on to Kinder Scout, where only the rich could shoot, and some went to prison for it. That’s how the national parks began. The first water-powered cotton mill was Richard Arkwright’s, at Cromford, in 1771. Derby makes Rolls-Royce engines. Nottinghamshire is to the east.',
      places: 'Derby, Chesterfield, Buxton, Matlock',
      know: ['Chesterfield’s church has a famously twisted spire.', 'Chatsworth House is here.'],
    },
    devon: {
      text: 'Devon is the only county in England with two separate coasts. Dartmoor is in the middle.',
      stories: [
        ['A game of bowls', 'On 19 July 1588 Sir Francis Drake was playing bowls on Plymouth Hoe, they say, when word came that the Spanish Armada was in the Channel. “There is plenty of time to win this game and to thrash the Spaniards too,” he said. He may not have said it. But the tide was against them, so he really couldn’t have left. A drum of his is said to beat by itself when England’s in danger.'],
      ],
      fits: 'Devon is between Cornwall and Somerset. Dartmoor, in the middle, has the prison, wild ponies and the bogs of The Hound of the Baskervilles. Red sandstone in the south gave its name to the Devonian, a whole age of the Earth. Plymouth and Exeter were flattened in the Blitz. In Cornwall the jam goes on the scone first and in Devon the cream, and people care about it.',
      places: 'Exeter, Plymouth, Torquay, Barnstaple',
      know: ['Agatha Christie was born in Torquay.'],
      remember: 'On a scone, Devon puts the cream on first and Cornwall the jam.',
    },
    dorset: {
      text: 'Dorset is a county on the south coast, known for its cliffs and fossils.',
      stories: [
        ['The Tolpuddle Martyrs', 'In 1834 six farm workers from Tolpuddle, led by George Loveless, a Methodist preacher, were tried for swearing a secret oath. What they’d really done was to form a union, because their wages had been cut to six shillings a week. They were sent to Australia for seven years. Eight hundred thousand people signed a petition, and they were pardoned. Trade unionists march through the village every July.'],
      ],
      fits: 'Dorset is on the south coast between Devon and Hampshire, and has no motorway and no city. The rocks of its shore go through 185 million years in order as you walk east. At Cerne Abbas a giant of chalk with a club lies on a hill, and nobody knew how old he was until tests in 2021 said Saxon. T. E. Lawrence was killed on his motorbike near his cottage there, and Portland stone built St Paul’s.',
      places: 'Dorchester, Bournemouth, Poole, Weymouth',
      know: ['Thomas Hardy set most of his novels here, and called it Wessex.', 'Mary Anning found her sea monsters at Lyme Regis, on what’s now called the Jurassic Coast.'],
    },
    durham: {
      text: 'County Durham is a county in the north-east, once ruled by bishops with nearly the powers of a king.',
      stories: [
        ['The prince bishops', 'Saint Cuthbert’s monks carried his body about the north for years to keep it from the Vikings, and in 995 it wouldn’t move from a bend in the river Wear, so they stayed. The kings let the bishops there have their own army, coins and courts, to hold off the Scots, until 1836. When Cuthbert’s coffin was opened after 400 years he looked as if he was asleep, they said.'],
      ],
      fits: 'Durham is between the Tyne and the Tees, with moors in the west and old pits in the east. Every July miners’ bands still march through the city, though the last pit shut in 1994. The film Billy Elliot is set in one of the villages. Pioneers of railways, such as George Stephenson, worked here. Northumberland is to the north and Yorkshire to the south. The people of Hartlepool are said to have hanged a monkey as a French spy.',
      places: 'Durham, Darlington, Hartlepool',
      know: ['Durham Cathedral is one of the finest Norman buildings in Europe.', 'The first public steam railway ran from here, in 1825, to Stockton.'],
    },
    'east-riding': {
      text: 'The East Riding of Yorkshire is the flat eastern part of Yorkshire, on the North Sea and the Humber.',
      stories: [
        ['Beverley Gate', 'On 23 April 1642 King Charles I rode up to the walls of Hull with 300 men. The city had a great store of guns. The governor, Sir John Hotham, stood on Beverley Gate and wouldn’t let him in. It was the first open act against the king, and the Civil War began four months later. Hotham then changed his mind and tried to change sides, and Parliament cut off his head.'],
      ],
      fits: 'The East Riding is Yorkshire between the Humber and the chalk hills of the Wolds. “Riding” is from a Viking word for a third. Over 20 villages have gone into the sea since Roman times. Hull sent whalers to the Arctic and trawlers to Iceland, and has white phone boxes and William Wilberforce’s house, who led the fight against the slave trade. David Hockney has painted the Wolds. Lincolnshire is over the bridge.',
      places: 'Beverley, Hull, Bridlington',
      know: ['Its coast is wearing away faster than any other in Europe.', 'The Humber Bridge was the longest suspension bridge in the world when it opened in 1981.'],
      remember: 'Riding is from an old Norse word for a third.',
    },
    'east-sussex': {
      text: 'East Sussex is a county on the south coast, where the chalk hills of the South Downs end in cliffs.',
      stories: [
        ['The bonfires of Lewes', 'Every 5 November thousands of people march through Lewes with torches and burning crosses. The 17 crosses are for the Protestants burned there in the 1550s under Queen Mary. Then the bonfire societies blow up giant models of whoever annoyed them most that year, prime ministers for choice. They have a motto: “We wunt be druv.” The town was also home to Thomas Paine, who stirred up the American revolution.'],
      ],
      fits: 'East Sussex has the seaside towns nearest to London, and Brighton is the largest. The Prince Regent built an Indian palace there in the 1800s for his parties. Hastings was one of the Cinque Ports that had to give the king ships. Winnie-the-Pooh lives in Ashdown Forest. Virginia Woolf, and other artists called the Bloomsbury group, had houses near Lewes. West Sussex and Kent are on either side.',
      places: 'Lewes, Brighton, Hastings, Eastbourne',
      know: ['The Battle of Hastings was fought here in 1066, at the town now called Battle.', 'Beachy Head is the highest chalk cliff in Britain.'],
    },
    essex: {
      text: 'Essex is a county north-east of London, from its suburbs to the marshes of the North Sea.',
      stories: [
        ['Boudicca', 'Boudicca was queen of the Iceni, in Norfolk. When her husband died in AD 60 or 61 the Romans took his land, flogged her and raped her daughters. She raised an army and came down on Colchester, where the old soldiers had shut themselves in the temple. She burned it, and then London and St Albans. You can still find a layer of red ash under Colchester. She was beaten, and took poison.'],
      ],
      fits: 'Essex, the land of the East Saxons, goes from London’s edge out to creeks and mud. Marconi built the first radio factory at Chelmsford. Ford made cars at Dagenham. After the war Londoners moved out to new towns such as Harlow and Basildon, and jokes about Essex girls came of it. In the north it’s quite different, with timbered wool towns and John Constable’s river. Kent is over the Thames, and Suffolk is to the north.',
      places: 'Chelmsford, Colchester, Southend-on-Sea, Basildon',
      know: ['Colchester was the first capital of Roman Britain.', 'Southend has the longest pleasure pier in the world.'],
    },
    gloucestershire: {
      text: 'Gloucestershire is a county in the west, with the Cotswolds, the Severn valley and the Forest of Dean.',
      stories: [
        ['The boy and the cowpox', 'Milkmaids in Gloucestershire said that they never got smallpox because they’d had cowpox. Edward Jenner, a country doctor at Berkeley, listened. On 14 May 1796 he took some pus from the hand of Sarah Nelmes and scratched it into James Phipps, the eight-year-old son of his gardener. Then he gave him smallpox, and nothing happened. “Vaccine” comes from the Latin for cow. Smallpox was gone from the world by 1980.'],
      ],
      fits: 'Gloucestershire has three parts: the golden stone villages of the Cotswolds, the flat vale of the Severn, and the Forest of Dean on the edge of Wales, whose people have their own old right to dig coal. King Edward II was murdered at Berkeley Castle in 1327. The cathedral’s corridors were Hogwarts in the films. Spies listen to the world at GCHQ, in Cheltenham. The King’s house, Highgrove, is near Tetbury.',
      places: 'Gloucester, Cheltenham, Stroud',
      know: ['The Cheltenham Gold Cup is run here each March.', 'People chase a cheese down Cooper’s Hill every spring.'],
    },
    'greater-london': {
      text: 'Greater London is the capital, made up of 32 boroughs and the City of London, with about 9 million people.',
      stories: [
        ['The Great Fire', 'At one in the morning on 2 September 1666 a fire began in Thomas Farriner’s bakery in Pudding Lane. The mayor came to look and went back to bed. It burned for four days, 13,200 houses and 87 churches. Samuel Pepys, who wrote the famous diary, buried his Parmesan cheese in the garden. Christopher Wren built St Paul’s and 51 other churches after it. The papers say that six people died.'],
      ],
      fits: 'Greater London swallowed most of Middlesex and parts of Essex, Kent and Surrey. The Romans began it at the lowest place where they could bridge the Thames. By 1900 it was the largest city in the world, with an empire. Bombs fell on it for 57 nights in a row in 1940. More than 300 languages are spoken in its schools. A third of its people were born abroad. The Underground, from 1863, is the oldest there is.',
      places: 'London, Croydon, Harrow, Bromley',
      know: ['The City, the square mile in the middle, is really a county of its own.', 'It has been the capital’s official area only since 1965.'],
    },
    'greater-manchester': {
      text: 'Greater Manchester is made up of ten boroughs in the north-west, round the city that was the first great factory town.',
      stories: [
        ['Peterloo', 'On 16 August 1819 about 60,000 people, many in their Sunday best, stood in St Peter’s Field in Manchester to ask for the vote. The city of 200,000 had no MP at all. The magistrates sent in men on horseback with swords. About 18 people were killed and 650 or more hurt. After Waterloo four years before, the papers called it Peterloo. The Manchester Guardian, now the Guardian, was started because of it.'],
      ],
      fits: 'Greater Manchester was put together in 1974 from bits of Lancashire and Cheshire. Its rainy air was good for spinning cotton, and in the 1850s the world’s clothes came through it. Friedrich Engels, who ran a mill, wrote about how the workers lived, and helped Karl Marx. The first computer to store its own program ran there in 1948. Emmeline Pankhurst, Oasis, and two of the world’s richest football clubs come from there.',
      places: 'Manchester, Salford, Bolton, Stockport, Wigan',
      know: ['The first railway between cities joined Manchester to Liverpool in 1830.', 'The atom was first split here, by Ernest Rutherford.'],
    },
    hampshire: {
      text: 'Hampshire is a large county on the south coast, with the New Forest in its south-west.',
      stories: [
        ['Jane at Chawton', 'From 1809 Jane Austen lived with her mother and sister in a cottage at Chawton. The door to the sitting room creaked, and she wouldn’t have it oiled, because it told her when someone was coming and she could hide her writing. All six of her novels came out from there, “by a lady”. She died at 41 at Winchester, and her gravestone doesn’t say that she wrote at all.'],
      ],
      fits: 'Hampshire was the heart of Wessex, and Winchester was King Alfred’s capital before London was England’s. William the Conqueror cleared the New Forest for his hunting, and his son was shot dead in it. The navy is at Portsmouth, with the Mary Rose, Henry VIII’s ship, lifted from the sea bed in 1982. Liners went from Southampton. Aldershot is the home of the army. Dorset is to the west and Sussex to the east.',
      places: 'Winchester, Southampton, Portsmouth, Basingstoke',
      know: ['The Titanic left from Southampton, and Nelson’s Victory is in Portsmouth.'],
    },
    herefordshire: {
      text: 'Herefordshire is a quiet county of orchards and farms on the Welsh border.',
      stories: [
        ['The map of the world', 'The Mappa Mundi in Hereford Cathedral was drawn on a single calf’s skin in about 1300. Jerusalem’s in the middle, and east is at the top. It has the Garden of Eden, Noah’s Ark, a man with his face in his chest and one who uses his foot for an umbrella. In 1988 the cathedral, short of money, was going to sell it. There was such a row that others paid to keep it there.'],
      ],
      fits: 'Herefordshire is on the edge of Wales, and was fought over for hundreds of years, so it has a castle every few miles. The Wye runs through it. Half of the cider that’s drunk in Britain comes from it, and black and white villages stand among the orchards. The SAS, the secretive soldiers, train there. Mike Oldfield wrote music about its hills. Shropshire is to the north and Worcestershire to the east.',
      places: 'Hereford, Leominster, Ross-on-Wye',
      know: ['Hereford Cathedral has the largest medieval map of the world still in existence.'],
    },
    hertfordshire: {
      text: 'Hertfordshire is a county just north of London, with several planned new towns.',
      stories: [
        ['The garden city', 'Ebenezer Howard, who took down speeches in Parliament, hated the slums of London. He wrote a book about a town that would have the best of the city and the country, with shops, trees and factories, and nobody owning it for profit. In 1903 he and his friends bought fields at Letchworth and built it. People there had such odd ideas about vegetables and sandals that others came by train to stare.'],
      ],
      fits: 'Hertfordshire is London’s northern neighbour, and most of it is towns that people go to work from. St Albans was the Roman city of Verulamium, and is named after the first Christian killed for his faith in Britain. Queen Elizabeth I heard at Hatfield that she was queen, under an oak tree. Stevenage was the first new town after the war. Elton John grew up near Watford and bought its football club.',
      places: 'Hertford, Watford, St Albans, Stevenage',
      know: ['The Harry Potter films were made at Leavesden, near Watford.'],
    },
    'isle-of-wight': {
      text: 'The Isle of Wight is an island county off the south coast, about 23 miles across.',
      stories: [
        ['Dylan on the island', 'In August 1969 Bob Dylan, who’d hardly played for three years, came to the Isle of Wight and not to Woodstock, near his own house. The next year 600,000 people came, more than five times as many as lived there, to see Jimi Hendrix, 18 days before he died. The islanders were horrified, and Parliament passed a law against it. The festival came back in 2002.'],
      ],
      fits: 'The Isle of Wight is just off Hampshire, over a strip of sea called the Solent. King Charles I was locked up in Carisbrooke Castle and got stuck in the window trying to escape. Queen Victoria’s visits made it fashionable, and the poet Tennyson moved away from the crowds who came to look at him. Old London Underground trains ran on it for years. It has red squirrels, dinosaur bones, and the Needles, three white rocks.',
      places: 'Newport, Ryde, Cowes',
      know: ['Cowes Week is one of the oldest regattas in the world.'],
    },
    kent: {
      text: 'Kent is in the south-east corner of England, only about 21 miles from France. It’s called the Garden of England.',
      stories: [
        ['“Will no one rid me”', 'Thomas Becket had been King Henry II’s best friend, and was made archbishop to help him. Instead he stood up for the church. The king shouted at dinner that nobody would rid him of this priest. Four knights took him at his word. On 29 December 1170 they cut Becket down in his own cathedral at Canterbury. The king had to walk there barefoot and be whipped by the monks.'],
      ],
      fits: 'Kent is the way in from Europe, so it’s where the Romans, the first Saxons and Saint Augustine all landed. In 1940 the Battle of Britain was fought in the sky above it. Hops and apples grow there, and whole families came from London to pick them on holiday. Charles Dickens lived and died near Rochester. Charles Darwin wrote at Downe. Men of Kent are born east of the Medway, and Kentish men west of it.',
      places: 'Maidstone, Canterbury, Dover, Margate',
      know: ['The Channel Tunnel comes up near Folkestone.'],
    },
    lancashire: {
      text: 'Lancashire is a county in the north-west, once the centre of the world’s cotton trade.',
      stories: [
        ['The Pendle witches', 'In 1612 a girl of nine, Jennet Device, stood on a table in court at Lancaster and said that her mother, brother and grandmother were witches. It had begun with her sister cursing a pedlar who wouldn’t give her some pins, and he’d fallen down. Ten people were hanged. Twenty or so years later a boy said that Jennet was a witch too, and she was in prison when we last hear of her.'],
      ],
      fits: 'Lancashire has moors on one side and the sea on the other. It lost Liverpool, Manchester and the Lake District side in 1974. Damp air and quick streams made it the place for cotton, and in the 1860s, when the American war stopped the supply, thousands went hungry and many still backed Lincoln against slavery. The mill towns went to Blackpool a week at a time. The Duke of Lancaster is always the king. Yorkshire is the old rival.',
      places: 'Preston, Lancaster, Blackpool, Blackburn, Burnley',
      know: ['The Red Rose of Lancaster fought the White Rose of York in the Wars of the Roses.', 'Blackpool Tower was inspired by the Eiffel Tower.'],
    },
    leicestershire: {
      text: 'Leicestershire is a county right in the middle of England.',
      stories: [
        ['The king in the car park', 'Philippa Langley, a writer from Edinburgh, had a feeling when she stood in a car park in Leicester, near a painted letter R. In August 2012 she got archaeologists to dig there. On the first day they found a skeleton with a bent spine and its skull cut open. It was Richard III, killed at the Battle of Bosworth, near by, in 1485. A carpenter in London had the same DNA. He was buried again in the cathedral.'],
      ],
      fits: 'Leicestershire is where the Romans’ Fosse Way and Watling Street cross. Foxhunting as we know it began there, and so did Thomas Cook’s holidays, in 1841, with a train trip to a meeting against drink. Leicester made socks and shoes. Ugandan Asians who’d been thrown out by Idi Amin came in 1972, though the council put a notice in the papers telling them not to, and now it has the biggest Diwali outside India.',
      places: 'Leicester, Loughborough, Melton Mowbray',
      know: ['Melton Mowbray is the home of the pork pie.'],
    },
    lincolnshire: {
      text: 'Lincolnshire is a big, flat farming county on the east coast.',
      stories: [
        ['The Dambusters', 'On the night of 16 May 1943 19 Lancaster bombers took off from Scampton, near Lincoln, with a bomb that skipped over water, invented by Barnes Wallis. Guy Gibson, who led them, was 24. They broke two big dams in the Ruhr. Of the 133 men 53 were killed, and about 1,600 people drowned in the valleys, many of them prisoners. There were so many airfields that it was called Bomber County.'],
      ],
      fits: 'Lincolnshire is large, and it’s a long way from motorways. Lincoln Cathedral was the first building to be higher than the Great Pyramid, until its spire fell off in 1548. The fens in the south grow tulips, cabbages and most of Britain’s daffodils. Isaac Newton saw the apple fall at Woolsthorpe. Grimsby was once the world’s biggest fishing port. The Humber is its northern edge, with Yorkshire beyond.',
      places: 'Lincoln, Grimsby, Scunthorpe, Boston',
      know: ['Isaac Newton was born here, and Margaret Thatcher too, in Grantham.', 'The Pilgrim Fathers’ American city of Boston is named after the town here.'],
    },
    merseyside: {
      text: 'Merseyside is made up of five boroughs round the mouth of the Mersey, and the great port of Liverpool.',
      stories: [
        ['The Cavern', 'On 9 November 1961 Brian Epstein, who sold records, went down some steps to a cellar in Liverpool that smelled of drains, to hear a band that customers had been asking about. They swore, ate on stage and had leather jackets. He put them in suits. The Beatles played at the Cavern nearly 300 times. By April 1964 they had the top five records in America all at once.'],
      ],
      fits: 'Merseyside was cut out of Lancashire and Cheshire in 1974, on both banks of the river. Liverpool grew on sugar, cotton and slaves, and then nine million people left Europe for America from it. So many Irish came after the famine that a quarter of the city was Irish. That’s where the accent comes from. In April 1989, 97 of its football fans were killed by a crush at Hillsborough, and it took 27 years to get the truth.',
      places: 'Liverpool, Birkenhead, St Helens, Southport',
      know: ['The Grand National is run at Aintree.'],
    },
    norfolk: {
      text: 'Norfolk is a large, low county that bulges into the North Sea.',
      stories: [
        ['Mother Julian', 'In May 1373 a woman in Norwich, thought to be dying, saw 16 visions. She got better, and was walled up in a cell by a church so that she could think about them for the rest of her life, with a window and, they say, a cat. Her book is the first in English that we know was written by a woman. We only call her Julian after the church. “All shall be well,” she wrote.'],
      ],
      fits: 'Norfolk sticks out into the North Sea and isn’t on the way to anywhere. In the Middle Ages wool made Norwich the second city in England, and it has more old churches than any other city north of the Alps. Horatio Nelson learned to sail on its creeks, and Anna Sewell wrote Black Beauty in it. The royal family has Christmas at Sandringham. Seals have their pups at Blakeney. Suffolk is to the south, and people say so.',
      places: 'Norwich, King’s Lynn, Great Yarmouth',
      know: ['The Broads, its shallow lakes, are really flooded pits where people dug peat in the Middle Ages.'],
    },
    'north-yorkshire': {
      text: 'North Yorkshire is the largest county in England, with two national parks: the Yorkshire Dales and the North York Moors.',
      stories: [
        ['The vet and the count', 'Alf Wight, a vet in Thirsk, was 50 when his wife told him that he’d never write that book. He did, as James Herriot, and told of cows at three in the morning in the Dales. Eighty years before, Bram Stoker sat on a bench at Whitby and looked at the ruined abbey. In the library there he found the name Dracula. People go up the 199 steps at Halloween in capes.'],
      ],
      fits: 'North Yorkshire is moors and dales, with the flat Vale of York in the middle. The Romans made Constantine emperor at York, the Vikings called it Jorvik, and its minster is one of the largest Gothic churches in the north of Europe. Henry VIII shut great abbeys at Fountains and Rievaulx. Captain Cook learned to sail at Whitby. Guy Fawkes went to school in York. Wensleydale has the cheese. Durham is to the north.',
      places: 'York, Middlesbrough, Harrogate, Scarborough',
    },
    northamptonshire: {
      text: 'Northamptonshire is a long county in the East Midlands, known for making shoes.',
      stories: [
        ['“In my end is my beginning”', 'Mary, Queen of Scots had been Elizabeth I’s prisoner for 19 years when she was beheaded at Fotheringhay Castle on 8 February 1587. She took off her black dress, and under it she was in dark red, the colour of martyrs. It took three blows. The executioner picked up the head and was left with a wig in his hand. Her little dog came out from under her skirts. Her son, James, became king of both countries.'],
      ],
      fits: 'Northamptonshire is long and thin, and touches eight other counties. Oliver Cromwell’s side won the Civil War at Naseby, in 1645. Cromwell’s men, and most of the armies since, marched in boots made at Northampton. Princess Diana is buried on an island at Althorp, where she grew up. The Kettering and Corby steel men came from Scotland. The M1 runs through it, with huge warehouses all the way.',
      places: 'Northampton, Kettering, Corby',
      know: ['The British Grand Prix is held at Silverstone, on its border.'],
    },
    northumberland: {
      text: 'Northumberland is the northernmost county in England, and the one with the fewest people for its size.',
      stories: [
        ['Grace Darling', 'On the morning of 7 September 1838 Grace Darling, who was 22, looked out of the lighthouse on the Farne Islands and saw people clinging to a rock. The steamer Forfarshire had broken in two. She and her father rowed out a mile in the gale in a small boat, and brought nine back. The papers went mad about her. She got so many letters asking for a lock of hair that she said she’d be bald. She died four years later.'],
      ],
      fits: 'Northumberland is England’s last county before Scotland, and Berwick, at the top, changed hands 13 times. It has more castles than any other. The kingdom of Northumbria went from the Humber to Edinburgh in the 600s, and the monks of Lindisfarne made a gospel book as lovely as any in the world. The Sycamore Gap tree on Hadrian’s Wall was cut down in 2023 by two men, who went to prison. Its night sky is the darkest in England.',
      places: 'Morpeth, Alnwick, Berwick-upon-Tweed',
      know: ['The best part of Hadrian’s Wall crosses it.'],
      remember: 'North of the Humber is what its name means.',
    },
    nottinghamshire: {
      text: 'Nottinghamshire is a county in the East Midlands, home of Robin Hood and Sherwood Forest.',
      stories: [
        ['Robin Hood', 'Robin Hood was first written about in the 1370s, when a priest in a poem says that he knows the rhymes about him better than his prayers. In the oldest ones he’s no lord, there’s no Marian, and he’s as often in Yorkshire. The sheriff of Nottingham’s there from the start. Giving to the poor came later. The Major Oak in Sherwood Forest, where he’s said to have slept, is about 1,000 years old.'],
      ],
      fits: 'Nottinghamshire goes from the city of Nottingham, which is built over 800 caves, up through old coal fields. In the 1810s men who said that they followed “Ned Ludd” broke the new stocking machines there, and people who hate machines are still called Luddites. King Charles I put up his flag at Nottingham in 1642 and it blew down. In 1984 its miners split over the great strike. Lincolnshire and Derbyshire are on either side.',
      places: 'Nottingham, Mansfield, Newark-on-Trent',
      know: ['D. H. Lawrence and Lord Byron both lived here.', 'Boots the chemist began in Nottingham.'],
    },
    oxfordshire: {
      text: 'Oxfordshire is a county on the upper Thames, on the edge of the Cotswolds.',
      stories: [
        ['The Alice boat', 'On 4 July 1862 Charles Dodgson, a shy teacher of maths at Oxford, rowed up the Thames with a friend and three girls, the daughters of the dean. Alice Liddell, who was ten, asked for a story. He sent his heroine down a rabbit hole without the least idea, he said, what was to happen next. She begged him to write it down. He called himself Lewis Carroll.'],
      ],
      fits: 'Oxfordshire has the Cotswolds on one side and the Chilterns on the other. Students were in Oxford by 1096. In 1355 a quarrel about bad wine ended with 63 of them killed, and the city paid a fine for 470 years. King Charles I had his capital there in the Civil War. J. R. R. Tolkien and C. S. Lewis read to each other in a pub. The Mini’s made at Cowley. The horse at Uffington, cut in the chalk, is 3,000 years old.',
      places: 'Oxford, Banbury, Abingdon',
      know: ['Oxford has the oldest university in the English-speaking world.', 'Winston Churchill was born at Blenheim Palace.'],
    },
    rutland: {
      text: 'Rutland is the smallest historic county in England, only about 18 miles from end to end.',
      stories: [
        ['Little and cross', 'In 1974 the government joined Rutland to Leicestershire, to save money. People there hated it. They kept putting the signs back up, and 23 years later, in 1997, they got their county again. Oakham Castle has over 200 horseshoes on its walls, some as big as a door. Every lord who comes to the town for the first time has to give one, and nobody knows why.'],
      ],
      fits: 'Rutland has about 40,000 people, two towns, and no McDonald’s until 2020. It’s between Leicestershire, Lincolnshire and Northamptonshire. When the reservoir was filled in 1976 the church at Normanton was nearly drowned, and it stands on the edge now. Ospreys nest by it. In 2020 a farmer’s son walking in a field found a Roman mosaic of the Trojan War, and in 2021 workers there found the bones of a sea dragon ten metres long.',
      places: 'Oakham, Uppingham',
      know: ['Its motto is Multum in Parvo: much in little.'],
    },
    shropshire: {
      text: 'Shropshire is a county of hills and farms on the Welsh border.',
      stories: [
        ['Iron over the Severn', 'In 1709 Abraham Darby, a Quaker who made pots, worked out at Coalbrookdale how to melt iron with coke and not with charcoal. In 1779 his grandson built the first iron bridge in the world. They’d never made one before, so they joined it like a carpenter joins wood. Artists came to paint the fires by night, and one called it the mouth of hell. It’s so quiet now that you can hear the river.'],
      ],
      fits: 'Shropshire is a border county, and the Welsh kept it busy. Offa, king of Mercia, dug a ditch along it in about 780. It has a castle every few miles, with Ludlow the greatest, where the two princes who died in the Tower grew up. A. E. Housman wrote A Shropshire Lad before he’d been there much. The modern Olympics got the idea in part from Much Wenlock’s games of 1850. Cheshire is to the north.',
      places: 'Shrewsbury, Telford, Oswestry, Ludlow',
      know: ['Ironbridge, called the birthplace of the Industrial Revolution, is here.', 'Charles Darwin was born in Shrewsbury.'],
    },
    somerset: {
      text: 'Somerset is a county in the south-west with low, wet plains called the Levels.',
      stories: [
        ['The cakes and the king', 'In January 878 King Alfred, beaten by the Vikings, hid on the marshy island of Athelney. In a story written long afterwards a herdsman’s wife asks him to watch her loaves. He’s thinking about the Danes, and lets them burn, and she tells him off. That spring he came out, called the men of three counties together and won. If he’d been caught there might be no England.'],
      ],
      fits: 'Somerset has flat, wet land in the middle that floods, with hills round it: Exmoor, the Mendips and the Quantocks, where Coleridge wrote about Xanadu until a visitor knocked. In 1685 men with pitchforks rose for the Duke of Monmouth, and at Sedgemoor lost what’s often called the last battle fought in England. Joseph of Arimathea is said to have brought the Holy Grail to Glastonbury. Bath, with its Roman baths, is in the north. Devon is to the west.',
      places: 'Taunton, Bath, Weston-super-Mare, Yeovil',
      know: ['Cheddar cheese is named after a village here, and cider is its best known drink.', 'Glastonbury Festival is held at Pilton.'],
    },
    'south-yorkshire': {
      text: 'South Yorkshire is made up of four boroughs built on coal and steel.',
      stories: [
        ['Harry Brearley’s knife', 'In 1913 a Sheffield gun maker asked Harry Brearley, who’d left school at 12, to find a steel that wouldn’t wear out. He threw his failures on a heap in the yard. Some weeks later one of them was still shining. He tried it with vinegar and it wouldn’t rust. His firm wasn’t interested, so he took it to a knife maker down the road. The knives were so hard to sharpen that they called him “the inventor of knives that won’t cut”.'],
      ],
      fits: 'South Yorkshire was the coal and steel end of the West Riding until 1974. In June 1984 thousands of police and striking miners fought at the Orgreave coking plant. The film The Full Monty is about men who’ve lost those jobs. Barnsley, Doncaster and Rotherham are the other three boroughs. Doncaster has the St Leger, the oldest of the great horse races. It has a third of the Peak District on its doorstep.',
      places: 'Sheffield, Doncaster, Rotherham, Barnsley',
      know: ['Sheffield also has the oldest football club in the world.'],
    },
    staffordshire: {
      text: 'Staffordshire is a county in the West Midlands known for pottery and beer.',
      stories: [
        ['A field near Lichfield', 'On 5 July 2009 Terry Herbert, who was out of work, was in a friend’s field with a metal detector that he’d bought for £2.50. He had a little prayer: “Spirits of yesteryear, take me where the coins appear.” In five days he had 244 bags of gold. It was over 3,500 pieces, sword fittings mostly, torn off, from the 600s. He and the farmer, Fred Johnson, got £3.3 million, and then stopped speaking.'],
      ],
      fits: 'Staffordshire has potteries in the north, coal in the middle and beer at Burton, where the water’s hard. Josiah Wedgwood, who had a wooden leg, sold a queen her tea set and put the queen’s name on the rest. He also made the badge of the fight against slavery. Izaak Walton fished there, and Samuel Johnson came from Lichfield. Alton Towers is in the moorlands. Derbyshire is over the river Dove.',
      places: 'Stafford, Stoke-on-Trent, Burton upon Trent, Lichfield',
      know: ['Wedgwood and Spode began in the towns that are now Stoke-on-Trent.', 'The largest hoard of Anglo-Saxon gold was found here in 2009.'],
    },
    suffolk: {
      text: 'Suffolk is a county on the east coast, with Britain’s most easterly point at Lowestoft.',
      stories: [
        ['The ship at Sutton Hoo', 'In 1939, with war coming, Edith Pretty, a widow, asked Basil Brown to dig up the mounds on her land. He was a farm worker who’d taught himself. He found rows of rust in the sand: the rivets of a ship, 27 metres long, whose wood had gone. In the middle lay a helmet with a face, a gold buckle and silver from Constantinople. It was a king’s grave, probably Rædwald’s, of about 625. She gave it all away.'],
      ],
      fits: 'Suffolk is East Anglia with Norfolk, and was the south folk to their north folk. Wool built churches like cathedrals in villages such as Lavenham, whose houses lean on each other and are painted pink. Dunwich was a great port until it fell into the sea. Benjamin Britten started a music festival at Aldeburgh. Newmarket, on the edge, has had racing since Charles II. In 1980 American airmen saw lights in Rendlesham Forest.',
      places: 'Ipswich, Bury St Edmunds, Lowestoft',
      know: ['John Constable’s The Hay Wain shows the River Stour here.'],
      remember: 'South folk, below Norfolk’s north folk.',
    },
    surrey: {
      text: 'Surrey is a wooded, well-off county south-west of London.',
      stories: [
        ['“No free man”', 'On 15 June 1215 King John met his barons in a meadow by the Thames, Runnymede. They’d taken London, and made him put his seal on a list of promises. Most of them are about fish traps, widows and debts. But one says that no free man shall be put in prison but by the law of the land. He got the pope to cancel it in ten weeks. It was brought back when he died, and it’s still law.'],
      ],
      fits: 'Surrey is the county that London’s bankers go home to, and has more woods than any other in England. The Martians of The War of the Worlds land on Horsell Common, and H. G. Wells said how much he enjoyed knocking down Woking, where he lived. Britain’s first mosque of its kind was built there in 1889. The first motor racing track was at Brooklands. Kew and Wimbledon used to be in it. Kent and Hampshire are either side.',
      places: 'Guildford, Woking, Epsom',
      know: ['The Derby is run at Epsom.'],
    },
    'tyne-and-wear': {
      text: 'Tyne and Wear is made up of five boroughs on two rivers in the north-east, built on coal and ships.',
      stories: [
        ['The Jarrow march', 'On 5 October 1936 200 men set off from Jarrow to walk to London, nearly 300 miles. The shipyard had shut and seven in ten had no work. Their MP, Ellen Wilkinson, who was tiny, walked with them for much of it. They had a petition in an oak box and a black dog. The prime minister wouldn’t see them. They went home by train, and found that their dole had been stopped for the days they’d been away.'],
      ],
      fits: 'Tyne and Wear was made in 1974 out of bits of Northumberland and Durham. The phrase “coals to Newcastle” tells you what it did. The Romans called it Pons Aelius, and Hadrian’s Wall ended at Wallsend. Bede, who wrote the first history of the English, was a monk at Jarrow. Newcastle’s Geordies and Sunderland’s Mackems don’t get on. Joseph Swan lit a room there with electric bulbs at about the same time as Edison.',
      places: 'Newcastle upon Tyne, Sunderland, Gateshead, South Shields',
      know: ['The Gateshead Millennium Bridge tilts to let ships through.', 'The Angel of the North stands beside the main road in.'],
    },
    warwickshire: {
      text: 'Warwickshire is a county in the middle of England, and Shakespeare’s home.',
      stories: [
        ['The glover’s son', 'William Shakespeare was born in Stratford in April 1564, the son of a man who made gloves. He had to marry in a hurry at 18, since Anne Hathaway was pregnant and 26. Then there are seven years in which nobody knows what he did. He got rich in London and bought the second biggest house in the town. In his will he left her “my second best bed”. A curse on his grave tells you not to move his bones.'],
      ],
      fits: 'Warwickshire calls itself the heart of England. Warwick Castle was the home of the Earl of Warwick who was called the Kingmaker, in the Wars of the Roses. The gunpowder plotters were from round here. George Eliot, whose real name was Mary Ann Evans, grew up at Nuneaton. Birmingham and Coventry were cut out of it in 1974. Rugby School is where Tom Brown had his schooldays. The Cotswolds are at the south end.',
      places: 'Warwick, Stratford-upon-Avon, Rugby, Nuneaton',
      know: ['Rugby was named after the school here where, in the story, a boy picked up the ball and ran.'],
    },
    'west-midlands': {
      text: 'The West Midlands is made up of seven boroughs, and the city with more people than any other in Britain except London.',
      stories: [
        ['The lunatics', 'In the 1770s some friends in and round Birmingham had dinner once a month at the full moon, so as to see their way home. They called themselves the Lunar Society. They were James Watt with his steam engine, Matthew Boulton who made it, Josiah Wedgwood the potter, Erasmus Darwin, who was Charles’s grandfather, and Joseph Priestley, who found oxygen. A mob burned down Priestley’s house in 1791 because he liked the French Revolution.'],
      ],
      fits: 'The West Midlands is Birmingham, Coventry, Wolverhampton and the Black Country, so called for its smoke. In the 1800s it made the world’s pens, buttons, locks and chains, and the Titanic’s anchor. On 14 November 1940 bombs burned Coventry’s cathedral, and the new one stands next to the ruin. Black Sabbath and Peaky Blinders came from the back streets. Balti curry was born there. It took its land from Warwickshire, Staffordshire and Worcestershire.',
      places: 'Birmingham, Coventry, Wolverhampton, Solihull',
      know: ['Birmingham is said to have more miles of canal than Venice.', 'Lady Godiva rode through Coventry.'],
      remember: 'The county is only the middle of a bigger region, also called the West Midlands.',
    },
    'west-sussex': {
      text: 'West Sussex is a county on the south coast, crossed by the South Downs.',
      stories: [
        ['The palace in the field', 'In 1960 a man digging a trench for a water main at Fishbourne hit some old tiles. Under the field was a Roman palace bigger than Buckingham Palace, built in about AD 75, with gardens, baths and a floor with a boy riding on a dolphin. It may have been for Togidubnus, a British king who’d taken Rome’s side from the start and done very well out of it.'],
      ],
      fits: 'West Sussex has the South Downs along the middle, with woods to the north. Arundel has a castle like a film set, where the Dukes of Norfolk have lived for hundreds of years. Joseph Turner painted at Petworth. William Blake wrote Jerusalem at Felpham, and was tried for insulting the king’s soldiers. The oldest human bone in Britain, a shin, was found at Boxgrove, and it’s nearly 500,000 years old. Surrey is to the north.',
      places: 'Chichester, Crawley, Worthing, Horsham',
      know: ['Gatwick Airport is here.', 'The Goodwood races and festival of old cars are held near Chichester.'],
    },
    'west-yorkshire': {
      text: 'West Yorkshire is made up of five boroughs that grew rich on wool.',
      stories: [
        ['Three sisters', 'Charlotte, Emily and Anne Brontë lived in the parsonage at Haworth, with a graveyard in front and the moor behind. As children they wrote tiny books for their toy soldiers. In 1847, under men’s names, they brought out Jane Eyre, Wuthering Heights and Agnes Grey, all in three months. Within two years Emily, Anne and their brother Branwell were dead. The village’s water ran down through the graves.'],
      ],
      fits: 'West Yorkshire is the old wool country at the foot of the Pennines. Bradford and Leeds spun and sewed it, and Titus Salt built his workers a town, Saltaire, with no pub. Marks and Spencer began as a stall in Leeds market. People from Pakistan came to work the night shift in the 1950s. In Hebden Bridge and Halifax the TV series Happy Valley was filmed. Rhubarb is grown in the dark near Wakefield, by candlelight.',
      places: 'Leeds, Bradford, Wakefield, Huddersfield, Halifax',
      know: ['Rugby league was founded in Huddersfield in 1895.'],
    },
    wiltshire: {
      text: 'Wiltshire is a county of chalk downs in the south-west, with more ancient stones than anywhere else in England.',
      stories: [
        ['Building Stonehenge', 'People began digging the ditch at Stonehenge in about 3000 BC, before Egypt had pyramids. Five hundred years later they dragged stones of 25 tons from 15 miles away, and cut joints on them like a carpenter’s. We don’t know what for. They feasted near by at midwinter on pigs that had been brought from as far as Scotland. When the site was sold in 1915, Cecil Chubb went to buy some chairs, they say, and came home with it.'],
      ],
      fits: 'Wiltshire is chalk, with eight white horses cut in it. Avebury’s ring is so big that there’s a village in it. Salisbury has the best kept copy of Magna Carta. A great part of the plain is the army’s, and the people of Imber were moved out in 1943 and never let back. In 2018 Russian agents put a nerve poison on a door handle in Salisbury. Swindon was built by the Great Western Railway. Farmers find patterns in their wheat.',
      places: 'Trowbridge, Salisbury, Swindon, Chippenham',
      know: ['Stonehenge and Avebury are both here.', 'Salisbury Cathedral has the tallest spire in Britain.'],
    },
    worcestershire: {
      text: 'Worcestershire is a county of fruit farms in the West Midlands, beside the Malvern Hills.',
      stories: [
        ['The barrel in the cellar', 'Lea and Perrins were two chemists in Worcester. In the 1830s, the story goes, a lord back from India asked them to make up a sauce. It was horrible, and they left it in the cellar. When they tried it again it had turned into something wonderful. It’s made of anchovies, tamarinds and vinegar and things that they don’t tell. The rest of the world can’t pronounce it.'],
      ],
      fits: 'Worcestershire has the Severn down the middle, orchards at Evesham, and the Malvern Hills at the side, where the composer Edward Elgar flew kites and the water was sold in bottles. The Civil War ended at Worcester in 1651, and Charles II hid in an oak tree on the way out. King John is buried in the cathedral. Redditch once made nearly all the world’s needles. The Archers of the radio are thought to live round here.',
      places: 'Worcester, Redditch, Kidderminster, Malvern',
    },
  },
  'scotland-council-areas': {
    aberdeen: {
      text: 'Aberdeen is Scotland’s third city, a port on the North Sea built of silvery grey granite.',
      stories: [
        ['The night of Piper Alpha', 'On 6 July 1988 gas caught fire on Piper Alpha, an oil platform 120 miles out from Aberdeen. A pump had been turned on by a shift who didn’t know that a part of it had been taken away. Other rigs kept on sending oil. Men jumped 50 metres into a burning sea. Of 226, 167 died. It changed how safety’s done all over the world, and there’s a memorial in Hazlehead Park with three oilmen in bronze.'],
      ],
      fits: 'Aberdeen is called the Granite City, and after rain it glitters. Half of it came out of one hole, Rubislaw Quarry, 140 metres deep. It lived on fish and on ships until oil was found in 1969, and then on helicopters and Texans. It’s had a university since 1495. Annie Lennox went to school there. It’s now trying to do the same with wind. Aberdeenshire is all round it, and it’s a long way from Edinburgh.',
      places: 'Aberdeen',
      know: ['It has been the centre of Britain’s oil industry since the 1970s.'],
    },
    aberdeenshire: {
      text: 'Aberdeenshire is the large area round Aberdeen, but not the city itself.',
      stories: [
        ['The royal cottage', 'Queen Victoria and Prince Albert bought Balmoral in 1852 because the hills by the Dee reminded him of Germany. He designed the castle, and the tartan on the floor too. After he died she was at her happiest there with John Brown, a ghillie who picked her up and called her “wumman”. Queen Elizabeth II died there on 8 September 2022, and tractors lined the road as she was driven away.'],
      ],
      fits: 'Aberdeenshire goes from the Cairngorms to fishing towns such as Peterhead, where more white fish is landed than anywhere else in Europe. Macbeth was killed at Lumphanan. Its castles come in all sizes, and Dunnottar, on a cliff, is where the crown of Scotland was hidden from Cromwell. People speak Doric, and say “fit like?” for hello. The Highland games at Braemar have the king to watch. Moray and Angus are its neighbours.',
      places: 'Peterhead, Fraserburgh, Inverurie, Stonehaven',
    },
    angus: {
      text: 'Angus is a farming area on the east coast, between Dundee and Aberdeenshire.',
      stories: [
        ['“Never will we”', 'On 6 April 1320 the lords of Scotland sent a letter from Arbroath Abbey to the pope. It asked him to tell the English king to leave them alone. “As long as a hundred of us remain alive,” it says, “never will we be brought under English rule. It is not for glory, nor riches, nor honours that we fight, but for freedom.” Some Americans think that their own Declaration owes something to it.'],
      ],
      fits: 'Angus is good farmland by the sea, with glens running up into the hills behind. The Picts left some of their finest carved stones at Aberlemno. J. M. Barrie, who wrote Peter Pan, was a weaver’s son from Kirriemuir, and so was, for a time, Bon Scott of AC/DC. The Queen Mother grew up at Glamis Castle, which has a secret room. Arbroath smokies are haddock. Dundee was cut out of it.',
      places: 'Forfar, Arbroath, Montrose',
      know: ['Aberdeen Angus cattle are partly named after it.'],
    },
    'argyll-and-bute': {
      text: 'Argyll and Bute is a ragged stretch of the west coast with islands such as Mull, Islay, Jura and Iona.',
      stories: [
        ['Orwell on Jura', 'George Orwell went to live at the far end of Jura in 1946, in a farmhouse with no phone, seven miles from the next one. He was ill with tuberculosis, and typed Nineteen Eighty-Four in bed with a cigarette. In August 1947 he took his small son out in a boat and got the tides wrong. It was nearly sucked into Corryvreckan, the third largest whirlpool in the world. He died in January 1950.'],
      ],
      fits: 'Argyll means the coast of the Gaels, and it was the heart of the kingdom of Dál Riata, which came over from Ireland and gave Scotland its name. Kings were made on the rock of Dunadd. Monks on Iona probably began the Book of Kells. Islay has nine or more whisky distilleries that smell of smoke. Fingal’s Cave, on Staffa, got into Mendelssohn’s head. The coastline’s longer than France’s. Highland is to the north.',
      places: 'Lochgilphead, Dunoon, Oban, Helensburgh',
      know: ['St Columba brought Christianity to Iona in 563.'],
    },
    clackmannanshire: {
      text: 'Clackmannanshire is the smallest council area on the Scottish mainland, at the head of the Firth of Forth.',
      stories: [
        ['Castle Gloom', 'Above the village of Dollar, in the Ochil Hills, stands a castle that used to be called Castle Gloom, between the burns of Care and Sorrow. The Campbells asked parliament to let them change it to Castle Campbell in 1490. John Knox, who brought Protestant ideas to Scotland, preached there. At Alloa Tower, one of the largest in Scotland, Mary, Queen of Scots is said to have had a baby that died, and another put in its place.'],
      ],
      fits: 'Clackmannanshire is small enough to drive over in 20 minutes, between Stirling and Fife. The hills go up behind it like a wall. Its name is from a stone, sacred to an old sea god called Mannan, that stands in the main street of Clackmannan. It had a big trade in beer, glass and coal. In 1974 it was swallowed by a larger region, and came back in 1996. The people of Fife wouldn’t have it.',
      places: 'Alloa',
      know: ['It’s nicknamed the Wee County.'],
    },
    'dumfries-and-galloway': {
      text: 'Dumfries and Galloway is in the south-west corner of Scotland.',
      stories: [
        ['Lockerbie', 'At three minutes past seven on 21 December 1988 a bomb in a suitcase blew up an American jumbo jet over the town of Lockerbie. All 259 people on board were killed, and 11 in Sherwood Crescent. The women of the town washed and ironed the clothes that they found in the fields, and sent them back to the families. A Libyan agent was found guilty in 2001.'],
      ],
      fits: 'Dumfries and Galloway is the corner between England and Ireland, warm and wet, with black cows that have a white belt. In February 1306 Robert the Bruce stabbed his rival in a church in Dumfries, and that made him either a king or a dead man. Saint Ninian built the first church in Scotland at Whithorn in about 400. Kirkpatrick Macmillan is said to have made the first pedal bicycle here. The Wicker Man was filmed along its coast.',
      places: 'Dumfries, Stranraer, Annan',
      know: ['Runaway couples from England came to marry at Gretna Green, just over the border.', 'Robert Burns spent his last years in Dumfries.'],
    },
    dundee: {
      text: 'Dundee is a city on the Firth of Tay, once known for jute, jam and journalism.',
      stories: [
        ['The Tay Bridge', 'On 28 December 1879, in a gale, the middle of the new railway bridge over the Tay fell down with a train on it. About 75 people died. The engine was pulled up and used for 40 years more, and they called it the Diver. William McGonagall, a weaver who’s been called the worst poet in the world, wrote about it: “Alas! I am very sorry to say that ninety lives have been taken away.”'],
      ],
      fits: 'Dundee faces south over the Tay. The whalers had oil, and oil softens jute, so it made the sacks for the whole world until India did it more cheaply. Women had the jobs, and the men who stayed at home were called kettle-boilers. The jam is marmalade, from Janet Keiller, in the 1790s. Dennis the Menace has a statue. In 2018 a branch of the Victoria and Albert Museum, shaped like a ship, opened on the river. Fife is over the water.',
      places: 'Dundee',
      know: ['The Beano and The Dandy were made here, and so was the first Grand Theft Auto.', 'Captain Scott’s ship Discovery was built here.'],
    },
    'east-ayrshire': {
      text: 'East Ayrshire is an inland area south-west of Glasgow.',
      stories: [
        ['The Covenanters', 'In the 1670s people here who wouldn’t have the king’s bishops held their own services out on the moors, with lookouts. Soldiers hunted them. In 1685 John Brown, a carrier, was shot at his door at Priesthill, near by, in front of his wife. “What do you think of your husband now?” asked the officer. “I aye thought muckle o’ him,” she said, “but never sae muckle as now.” The hills are dotted with their graves.'],
      ],
      fits: 'East Ayrshire goes from Kilmarnock down to old pit villages and bare hills. Robert Burns farmed near Mauchline, met Jean Armour there, and saw most of the people in his poems in Poosie Nansie’s pub. Alexander Fleming, who found penicillin, was born on a farm at Darvel. Johnnie Walker was a grocer, and left the town in 2012 after 192 years. North and South Ayrshire have the coast.',
      places: 'Kilmarnock, Cumnock',
      know: ['Robert Burns’s first book of poems was printed at Kilmarnock in 1786.'],
    },
    'east-dunbartonshire': {
      text: 'East Dunbartonshire is a mostly suburban area just north of Glasgow.',
      stories: [
        ['The Antonine Wall', 'In about AD 142 the emperor Antoninus Pius moved the edge of the Roman Empire 100 miles north, to here. His men built a wall of turf from the Clyde to the Forth, 37 miles, with a deep ditch. They put up stones to say how much each legion had done, and one shows a horseman riding over some naked locals. They gave it up after 20 years or so. You can see their bath house at Bearsden.'],
      ],
      fits: 'East Dunbartonshire is where Glasgow stops and the Campsie hills begin. The Forth and Clyde Canal goes through Kirkintilloch, which built the small “puffer” ships, and by a vote was a dry town, with no pubs, from 1923 to 1967. Milngavie, which you say as “Mull-guy”, is where Glasgow’s water comes in from Loch Katrine. East and West Dunbartonshire don’t touch any more.',
      places: 'Kirkintilloch, Bearsden, Milngavie',
      know: ['The West Highland Way, a walk of 96 miles to Fort William, starts at Milngavie.'],
      remember: 'Milngavie is said mull-GUY.',
    },
    'east-lothian': {
      text: 'East Lothian is a farming area on the coast east of Edinburgh, known for its golf courses.',
      stories: [
        ['The witches of North Berwick', 'In 1590 King James VI nearly drowned coming home from Denmark with his bride. He was told that witches had met in the church at North Berwick on Halloween, and thrown a cat in the sea to raise the storm. He asked the questions himself, and Agnes Sampson, a midwife, was tortured until she said yes. About 70 were accused. He wrote a book on it, and Shakespeare put it in Macbeth.'],
      ],
      fits: 'East Lothian is dry and fertile, and was called the garden of Scotland. It was on the way for every English army, and at Pinkie in 1547 and Dunbar in 1650 the Scots were cut to pieces. Bonnie Prince Charlie won at Prestonpans in ten minutes. The blue flag with a white cross is said to have come from the sky over Athelstaneford. Muirfield is one of the great golf courses. The Borders are to the south.',
      places: 'Haddington, Musselburgh, North Berwick, Dunbar',
      know: ['John Muir, who helped to found America’s national parks, was born in Dunbar.', 'The Bass Rock has the largest colony of gannets in the world.'],
    },
    'east-renfrewshire': {
      text: 'East Renfrewshire is a mostly suburban area just south of Glasgow.',
      stories: [
        ['The Stone of Destiny', 'At Christmas 1950 four Glasgow students drove to London and took the Stone of Destiny from under the throne in Westminster Abbey. Edward I had stolen it in 1296. It broke. Ian Hamilton, their leader, was a tailor’s son from Paisley, just over the edge of here, and it was mended in Glasgow by Bertie Gray. They left it at Arbroath. Nobody dared to put them on trial.'],
      ],
      fits: 'East Renfrewshire is where Glasgow’s people moved to for the good schools. It has more Jewish people than anywhere else in Scotland, about half of them. In the 1800s Neilston and Barrhead had cotton mills and made toilets. The moor to the south has over 200 wind turbines, with 80 miles of paths round them, on the edge of Ayrshire. The farms there go back hundreds of years. Renfrewshire is to the west.',
      places: 'Giffnock, Newton Mearns, Barrhead',
      know: ['The largest wind farm in Britain on land, Whitelee, is partly here.'],
    },
    edinburgh: {
      text: 'Edinburgh is Scotland’s capital, on the Firth of Forth, with a castle on a volcanic rock.',
      stories: [
        ['Burke and Hare', 'The doctors of Edinburgh needed bodies to cut up, and the law gave them only a few. In 1827 a lodger in William Hare’s house died owing rent, so he and William Burke sold him to Dr Robert Knox for £7 10s. It was easy money. They killed 16 more by getting them drunk and sitting on them. Hare told on Burke, who was hanged, and his skeleton’s still in the university.'],
      ],
      fits: 'Edinburgh is built on seven hills, one of them, Arthur’s Seat, an old volcano. In the 1700s David Hume, Adam Smith and their friends made it one of the cleverest cities in Europe, the Athens of the North. Mary, Queen of Scots saw her secretary stabbed at Holyrood. Greyfriars Bobby, a dog, sat by his master’s grave for 14 years. The one o’clock gun makes visitors jump. Fife is over the bridges, and Glasgow is the old rival.',
      places: 'Edinburgh',
      know: ['Its festival every August is the largest arts festival in the world.', 'The Scottish Parliament has met here again since 1999.'],
    },
    falkirk: {
      text: 'Falkirk is an area between Edinburgh and Glasgow, where two canals meet.',
      stories: [
        ['Arrows at Falkirk', 'On 22 July 1298 William Wallace put his spearmen in four great rings, like hedgehogs, against Edward I. The English knights couldn’t get in. Then the king brought up his Welsh archers, and they shot gaps in them until the horses could. “I have brought you to the ring,” Wallace is supposed to have said, “now dance if you can.” He got away, and was caught seven years later.'],
      ],
      fits: 'Falkirk is the narrow waist of Scotland, so the Roman wall, two canals and the main railways all go through it. The Carron ironworks made short, fat guns, carronades, for Nelson’s navy, and later red phone boxes. Grangemouth, by the Forth, had the country’s only oil refinery until 2025. The Kelpies are named after water horses that drown you, and were modelled on two real Clydesdales, Duke and Baron. Stirling is to the north.',
      places: 'Falkirk, Grangemouth, Bo’ness',
    },
    fife: {
      text: 'Fife is a peninsula between the Forth and the Tay, once a kingdom of the Picts.',
      stories: [
        ['Crusoe’s footprint', 'Alexander Selkirk, a shoemaker’s son from Lower Largo, had a row with his captain in 1704 and asked to be put off on an island in the Pacific. He changed his mind as the boat rowed away. He was there for four years and four months, with goats and cats. Daniel Defoe made him into Robinson Crusoe. When he got home he dug a cave in his father’s garden and sat in it.'],
      ],
      fits: 'Fife still calls itself a kingdom. Kings were buried at Dunfermline, Robert the Bruce without his heart. Andrew Carnegie, a weaver’s son from there, made steel in America and gave the world 2,500 libraries. St Andrews had a great cathedral, and Prince William met Kate at its university. There’s a bunker near by where the government would have sat out a nuclear war. Its fishing villages have red roofs. Three bridges join it to Edinburgh.',
      places: 'Glenrothes, Dunfermline, Kirkcaldy, St Andrews',
      know: ['Adam Smith was born in Kirkcaldy.'],
    },
    glasgow: {
      text: 'Glasgow is Scotland’s largest city, on the River Clyde, which once built about a fifth of the world’s ships.',
      stories: [
        ['The Glasgow Girls', 'In the 1890s students at Glasgow’s school of art, Charles Rennie Mackintosh, Margaret Macdonald, her sister Frances and Herbert MacNair, made such long, thin, odd pictures that they were called the Spook School. Mackintosh built the school a new home, and tea rooms for Kate Cranston, who wanted to keep men out of the pub. He died poor. The school burned in 2014, and again in 2018 just as it was nearly mended.'],
      ],
      fits: 'Glasgow was the second city of the British Empire. It got rich on tobacco grown by slaves, then on cotton and ships, and people came from Ireland and the Highlands to live ten to a room. That’s behind its two football clubs, Celtic and Rangers. In 1915 Mary Barbour led 20,000 people in a rent strike. Saint Mungo, who founded it in the 500s, brought a robin back to life. Billy Connolly comes from there. Edinburgh is 45 minutes away.',
      places: 'Glasgow',
      know: ['Its underground railway, opened in 1896, is the third oldest in the world.'],
    },
    highland: {
      text: 'Highland is the largest council area in the United Kingdom, bigger than the whole of Wales, with few people.',
      stories: [
        ['Culloden', 'On 16 April 1746 Charles Edward Stuart, Bonnie Prince Charlie, had 5,000 tired and hungry men on a moor near Inverness. They ran through sleet at the government’s guns. It was over in an hour, and the wounded were killed where they lay. The prince had £30,000 on his head, and nobody gave him up. Flora MacDonald rowed him to Skye dressed as her maid. Tartan and bagpipes were frowned on or banned.'],
      ],
      fits: 'Highland has fewer people than Edinburgh in an area nearly the size of Belgium. In the 1800s landlords burned families out of their homes to make room for sheep, and they went to Glasgow or to Canada. It’s called the Clearances, and the walls are still there. A photo of the Loch Ness Monster in 1934 was a toy submarine with a head on it. John o’ Groats is at the top, and Orkney’s over the water.',
      places: 'Inverness, Fort William, Wick, Thurso',
      know: ['It has both Ben Nevis, Britain’s highest mountain, and Loch Ness.'],
    },
    inverclyde: {
      text: 'Inverclyde is a small area on the south side of the Clyde, where the river meets the sea.',
      stories: [
        ['Watt’s kettle', 'James Watt was born at Greenock in 1736. His aunt’s said to have scolded him for sitting an hour playing with the steam from a kettle. In 1764 he was given a model engine to mend, and saw that it wasted most of its steam. The answer came to him on a walk. Units of power are named after him, though it was Matthew Boulton, in Birmingham, who had the money.'],
      ],
      fits: 'Inverclyde is where the Clyde gets deep enough for big ships. Two million Scots left for America from Greenock. The Comet, the first steamer in Europe to take passengers, was built at Port Glasgow in 1812. It then had shipyards, sugar works and IBM, one after the other, and lost them. Free French sailors have a memorial above the town. It rains a great deal. Argyll is across the water.',
      places: 'Greenock, Gourock, Port Glasgow',
    },
    midlothian: {
      text: 'Midlothian is the area just south of Edinburgh.',
      stories: [
        ['Dolly', 'On 5 July 1996 a lamb was born near Roslin that was the exact copy of another sheep. Ian Wilmut and Keith Campbell had made her from a cell of its udder, so they named her after the singer Dolly Parton. It had taken 277 goes. They kept it secret for seven months. She had six lambs of her own, got fat on treats, and died at six. You can see her, stuffed, in Edinburgh.'],
      ],
      fits: 'Midlothian is what’s left of a larger county that had Edinburgh in it, and it’s called the heart of Midlothian by nobody now but the football team. Coal was dug by the monks of Newbattle in the 1200s, and until 1799 miners there were almost slaves, sold with the pit. One mine’s a museum. Rosslyn Chapel, from 1446, has carvings that look like American maize, before Columbus. The Pentland Hills are to the west.',
      places: 'Dalkeith, Penicuik, Bonnyrigg',
    },
    moray: {
      text: 'Moray is an area on the north-east coast, reaching inland to the Cairngorms.',
      stories: [
        ['The real Macbeth', 'Macbeth killed King Duncan in 1040, but in a battle near Elgin and not in bed. Duncan was young and no good. Macbeth, who was the ruler of Moray, was king for 17 years and safe enough to go to Rome on pilgrimage, where he threw money about. His wife was called Gruoch. Shakespeare turned it round to please King James, who thought that Banquo was his ancestor. Banquo never lived.'],
      ],
      fits: 'Moray was once almost a kingdom of its own. It’s sheltered and dry, so barley grows, and the Spey is quick and clean, so there are nearly 50 distilleries: Glenfiddich, the Macallan, the Glenlivet. Elgin’s cathedral was burned in 1390 by a son of the king, the Wolf of Badenoch, after a row with the bishop. People at Findhorn talked to their cabbages, and they grew huge. There are dolphins off the coast. Highland is to the west.',
      places: 'Elgin, Forres, Buckie',
      know: ['About half of Scotland’s malt whisky distilleries are here, mostly on Speyside.'],
    },
    'western-isles': {
      text: 'Na h-Eileanan Siar is a chain of islands off the north-west coast, also called the Outer Hebrides or Western Isles. More people speak Gaelic here than anywhere else.',
      stories: [
        ['Whisky galore', 'In February 1941 the SS Politician ran on to rocks by the island of Eriskay with 260,000 bottles of whisky on board, for America. The islanders had had none for months, because of the war. They rowed out by night in their wives’ frocks, so as not to get oil on their clothes. Bottles were hidden in cradles and peat stacks. The customs man had 19 of them sent to prison. Compton Mackenzie wrote it up as a comedy.'],
      ],
      fits: 'Na h-Eileanan an Iar are 130 miles of islands, from Lewis to Barra, where the plane lands on the beach. They belonged to Norway until 1266. Many people keep Sunday strictly in the Protestant north, and the south’s Catholic. On New Year’s Day 1919 the Iolaire, full of sailors coming home from the war, sank in sight of Stornoway, and 201 drowned. St Kilda, further out, was given up in 1930. The Isle of Skye is to the east.',
      places: 'Stornoway',
      know: ['Harris Tweed has to be woven here by hand, in the weavers’ homes.', 'The Callanish stones are older than Stonehenge.'],
    },
    'north-ayrshire': {
      text: 'North Ayrshire is an area on the Firth of Clyde that includes the islands of Arran and the Cumbraes.',
      stories: [
        ['The Battle of Largs', 'In 1263 King Haakon of Norway, who ruled the Hebrides, came with 120 ships to show the Scots who was master. A gale blew some of them on to the beach at Largs, and there was a scrap on the sand. He went off to Orkney and died that winter. Three years later his son sold the islands for 4,000 marks. A story says that a Viking trod on a thistle in the dark and yelled, and that’s why it’s Scotland’s flower.'],
      ],
      fits: 'North Ayrshire was where Glasgow went on holiday “doon the watter”. Arran has a bit of everything: mountains in the north and farms in the south. James Hutton found rocks there in 1787 that told him that the Earth was far older than the Bible said. Alfred Nobel had the biggest explosives works in the world among the dunes at Ardeer. Irvine was a new town. Argyll is to the west and Inverclyde to the north.',
      places: 'Irvine, Largs, Kilwinning',
      know: ['Arran is called Scotland in miniature.'],
    },
    'north-lanarkshire': {
      text: 'North Lanarkshire is a string of old steel and coal towns east of Glasgow.',
      stories: [
        ['The last of the steel', 'On 24 June 1992 the furnaces of Ravenscraig, at Motherwell, went cold. Four years later the three blue cooling towers, which you could see from 20 miles off, were blown down on a Sunday morning while people cried. It was twice the size of Monte Carlo. It had made steel for ships and for cars built at Linwood that nobody wanted. For years it was the largest piece of empty factory land in Europe, and now there’s a college and a sports centre on it.'],
      ],
      fits: 'North Lanarkshire had pits and ironworks in every village, and Coatbridge was so bright at night that people read their papers in the street. Many of its people came from Ireland, and some from Lithuania. Matt Busby, Jock Stein and other great football managers came out of its pits. Cumbernauld, a new town from 1955, has a shopping centre that was voted the ugliest in Britain. The film Gregory’s Girl was set there. Glasgow is to the west.',
      places: 'Motherwell, Airdrie, Coatbridge, Cumbernauld',
    },
    orkney: {
      text: 'Orkney is a group of about 70 islands off the north coast, around 20 of them lived on.',
      stories: [
        ['The village under the sand', 'In the winter of 1850 a storm tore the grass off a dune at Skara Brae. Underneath were eight houses with stone beds, stone dressers and a drain, all alike and joined by passages. People lived there from about 3100 BC. They had necklaces, and dice. A story that they ran from a storm, dropping beads, is probably not true. Near by at Maeshowe Vikings broke into a tomb and wrote on the wall that Ingigerth is the loveliest of women.'],
      ],
      fits: 'Orkney has more ancient stones for its size than anywhere else in Europe, and may be where the idea of stone circles began. It’s green and flat, and people think of themselves as farmers who fish, while in Shetland they’re fishermen who farm. Norway pawned the islands to Scotland in 1468 for a princess’s dowry, and never paid. Italian prisoners made a chapel out of two huts and some tin. At New Year they fight over a ball through Kirkwall.',
      places: 'Kirkwall, Stromness',
      know: ['The German fleet was sunk by its own crews in Scapa Flow in 1919.'],
      remember: 'Orkney is the nearer group, and Shetland the further one.',
    },
    'perth-and-kinross': {
      text: 'Perth and Kinross is a large area in the middle of Scotland, between the Highlands and the Lowlands.',
      stories: [
        ['The stone and the abbey', 'Kings of Scots sat on a block of sandstone on a hill at Scone to be crowned. Edward I took it to London in 1296, and some say that the monks gave him the wrong one, the lid of a drain. In 1559 John Knox gave a sermon in Perth against statues of saints. A boy threw a stone, and the crowd wrecked every church and abbey in the town. That’s how the Reformation began in Scotland.'],
      ],
      fits: 'Perth and Kinross is where the Highlands start, along a crack in the Earth that goes from sea to sea. A Roman fort at Ardoch still has its ditches. In 1689 the Highlanders charged and won at Killiecrankie, and one soldier jumped 18 feet over the river to get away. Mary, Queen of Scots escaped from a castle on Loch Leven in a boat. The yew at Fortingall may be 3,000 years old or more. Angus is to the east.',
      places: 'Perth, Crieff, Pitlochry',
      know: ['The Gleneagles golf courses are here.'],
    },
    renfrewshire: {
      text: 'Renfrewshire is an area just west of Glasgow, with the city’s airport.',
      stories: [
        ['The snail in the ginger beer', 'On 26 August 1928 May Donoghue’s friend bought her a bottle of ginger beer in a café in Paisley. She’d drunk half of it when a snail came out, gone bad, and she was ill. She couldn’t sue the café, as she hadn’t paid. So she sued the maker. She was very poor, and went all the way to the House of Lords, and won in 1932. That’s the reason why firms have to take care of people they’ve never met.'],
      ],
      fits: 'Renfrewshire is Glasgow’s neighbour to the west, and Paisley is its big town, the largest in Scotland that isn’t a city. Its thread mills, Coats and Clark, had the biggest cotton business in the world. In 1697 seven people were burned there as witches on the word of a girl of 11. The Stewart kings came from Renfrew. David Tennant grew up in Paisley, and Gerry Rafferty was born there. Inverclyde is down the river.',
      places: 'Paisley, Johnstone, Renfrew',
    },
    'scottish-borders': {
      text: 'The Scottish Borders are the hills and valleys along the Tweed, next to England.',
      stories: [
        ['The heart in the lead box', 'Robert the Bruce asked his friend, James Douglas, to take his heart to Jerusalem, as he’d never got there. In 1330 Douglas went by way of Spain and was killed fighting the Moors. He’s said to have thrown the heart in front of him into the battle. It came home and was buried at Melrose Abbey. In 1996 a small lead box was dug up there, looked at, and put back.'],
      ],
      fits: 'The Borders were raided for 300 years, by the English and by each other. The Elliots, Armstrongs and Kerrs stole cattle by moonlight. Every summer each town rides round its boundaries, in memory of when they had to. Walter Scott, whose novels made Scotland fashionable, built his house at Abbotsford. Tweed isn’t named after the river: a clerk misread “tweel”. The Waverley trains came back in 2015. Northumberland is over the hill.',
      places: 'Hawick, Galashiels, Peebles, Kelso',
      know: ['Four great abbeys here, at Melrose, Kelso, Jedburgh and Dryburgh, were wrecked in wars with England.', 'Rugby sevens was invented at Melrose in 1883.'],
    },
    shetland: {
      text: 'Shetland is a group of islands about halfway between Scotland and Norway, and the northernmost part of the United Kingdom.',
      stories: [
        ['The Shetland Bus', 'When Germany took Norway in 1940 fishing boats began to cross to Shetland with people running away. The British sent them back with radios, guns and secret agents, in the dark of winter, through storms. It was as regular as a bus. Leif Larsen did it 52 times. Forty-four men were lost, and then America gave them three fast ships and there were no more. Scalloway has a memorial with the names.'],
      ],
      fits: 'Shetland is nearer to Bergen than to Edinburgh, and in midsummer it hardly gets dark. It was Norse until 1469, and people have names for a dozen kinds of light and rain. Oil came ashore at Sullom Voe from 1978, and the islands made the companies pay for every barrel, so they have fine swimming pools. Fair Isle’s in between them and Orkney, and has its jumpers. Muckle Flugga is the last lighthouse. The detective Jimmy Perez works here.',
      places: 'Lerwick',
      know: ['Every January its people burn a Viking ship, in a festival called Up Helly Aa.'],
      remember: 'Maps often put it in a box, because it’s so far north.',
    },
    'south-ayrshire': {
      text: 'South Ayrshire is an area on the coast south-west of Glasgow.',
      stories: [
        ['Tam’s ride', 'In Robert Burns’s poem Tam o’ Shanter stays too long in the pub in Ayr. On the way home he sees witches dancing in Alloway church, with the devil on the bagpipes. “Weel done, Cutty-sark!” he shouts at a pretty one in a short shirt. They come after him. Witches can’t cross running water, so he gets over the bridge, but his mare, Meg, leaves her tail behind. The church and the bridge are still there.'],
      ],
      fits: 'South Ayrshire has the coast from Troon down to Ballantrae. Robert the Bruce was probably born at Turnberry, where there’s now a golf course of Donald Trump’s. Ailsa Craig, a plug of old volcano out at sea, is where the granite for the world’s curling stones comes from. Elvis Presley’s only time in Britain was an hour or two at Prestwick airport, in March 1960. East Ayrshire is inland, and Galloway is to the south.',
      places: 'Ayr, Prestwick, Troon',
      know: ['The first Open golf championship was played at Prestwick in 1860.'],
    },
    'south-lanarkshire': {
      text: 'South Lanarkshire is an area south-east of Glasgow, reaching up to the source of the Clyde.',
      stories: [
        ['The kind mill owner', 'Robert Owen ran the cotton mills at New Lanark from 1800. Other owners had children of five at work for 14 hours. He stopped it, gave them a school, the first for infants in Britain, with dancing and pictures of animals, cut the hours, and sold good food cheaply. He still made plenty of money. He went to America to start a perfect village, and it fell apart in two years.'],
      ],
      fits: 'South Lanarkshire follows the Clyde up from Glasgow’s edge into bare hills. The falls that turned the mills were painted by Turner. William Wallace killed the English sheriff at Lanark in 1297, for his wife’s murder, they say, and that began it all. David Livingstone was born in one room at Blantyre, and worked in the mill from the age of ten, with a book on the machine. East Kilbride was Scotland’s first new town. The Borders are to the south-east.',
      places: 'Hamilton, East Kilbride, Lanark',
      know: ['New Lanark, a model village for cotton workers, is a World Heritage site.'],
    },
    stirling: {
      text: 'Stirling is a large area with a small city, long said to be the key to Scotland.',
      stories: [
        ['Bannockburn', 'Robert the Bruce was sitting on a pony on 23 June 1314 when an English knight, Henry de Bohun, charged at him alone. He stood in his stirrups and split the man’s head with his axe. “I have broken my good axe,” was all he said. Next day his spearmen pushed Edward II’s army, twice as big, into a bog. Then the cooks and boys came over the hill with blankets for flags, and the English ran.'],
      ],
      fits: 'Stirling’s castle is on a rock at the lowest bridge over the Forth, so whoever had it could cut Scotland in half. James IV’s tame alchemist jumped off the wall there with wings of feathers, landed on a dung heap and blamed the hens. Mary, Queen of Scots was crowned in it at nine months. The Wallace Monument looks across at it. Rob Roy MacGregor is buried at Balquhidder. Loch Lomond’s bonnie banks are to the west.',
      places: 'Stirling, Dunblane, Callander',
    },
    'west-dunbartonshire': {
      text: 'West Dunbartonshire is a small area between the Clyde and Loch Lomond.',
      stories: [
        ['The Clydebank Blitz', 'On the nights of 13 and 14 March 1941 German bombers came for the shipyards of Clydebank. The timber yards and the distillery burned so that you could see it 80 miles off. Only seven or eight houses in the whole town weren’t damaged. Over 500 people died there. The yard, John Brown’s, was hardly touched, and the men were back at work on the ships within days, though most had nowhere to live.'],
      ],
      fits: 'West Dunbartonshire has the rock at Dumbarton, with a castle on it that was the capital of the Britons of Strathclyde. The Vikings starved it out in 870. The tea clipper Cutty Sark was built in the town in 1869. In Clydebank Singer had the largest sewing machine factory in the world, with the biggest clock. In 1971 the shipyard men wouldn’t strike when it was to close: they carried on working. Loch Lomond is at the north end.',
      places: 'Dumbarton, Clydebank, Alexandria',
      know: ['The liners Queen Mary and Queen Elizabeth were built at Clydebank.'],
    },
    'west-lothian': {
      text: 'West Lothian is an area just west of Edinburgh.',
      stories: [
        ['Paraffin Young', 'James Young, a chemist from Glasgow, found out in 1850 how to get lamp oil from rock. The shale under West Lothian was full of it, and it became the first oil industry in the world, eight years before a well was drilled in America. He paid for Livingstone’s travels, and the explorer called him Sir Paraffin. What was left over was piled up in pink hills, called bings, which have rare flowers on them.'],
      ],
      fits: 'West Lothian is between Edinburgh and Glasgow, and Livingston is a new town that took people from both. The palace at Linlithgow had a fountain that ran with wine. The “West Lothian question”, about why Scottish MPs vote on English matters, was asked by its MP, Tam Dalyell, who lived in a house where his ancestor is said to have played cards with the devil. The Forth Bridge, red and made of steel, starts at South Queensferry, next door. The Romans’ wall came out at the edge of it.',
      places: 'Livingston, Bathgate, Linlithgow',
      know: ['Mary, Queen of Scots was born in Linlithgow Palace in 1542.'],
    },
  },
  'wales-counties': {
    clwyd: {
      text: 'Clwyd is in the north-east of Wales.',
      stories: [
        ['The Wrexham takeover', 'Wrexham’s football club, from 1864, is the third oldest professional one in the world. By 2011 the fans had to collect money to save it, and one offered the deeds of his house. In February 2021 two actors, Ryan Reynolds and Rob McElhenney, bought it without ever having seen a match there. They made a TV series. The team went up three times in three years, and the people in the pub next door became stars.'],
      ],
      fits: 'Clwyd was made in 1974 from Flintshire and most of Denbighshire, and was split up again in 1996, but the name’s kept for ceremonies. Offa’s Dyke, the ditch between the English and the Welsh, runs down it. At Rhuddlan Edward I made the law that ended Wales’s freedom. The Welsh Bible, which kept the language alive, was translated by William Morgan, a vicar here, in 1588. Thomas Telford’s canal in the sky is near Llangollen. Gwynedd is to the west.',
      places: 'Wrexham, Rhyl, Llandudno, Mold',
      know: ['The Pontcysyllte Aqueduct carries canal boats 38 metres above the River Dee.', 'Llangollen has held an international music festival every summer since 1947.'],
    },
    dyfed: {
      text: 'Dyfed is in the south-west of Wales, taking in Pembrokeshire, Carmarthenshire and Ceredigion.',
      stories: [
        ['The bluestones and the bishop', 'The smaller stones of Stonehenge were cut from the Preseli Hills here, and somehow taken 150 miles. St David, the patron saint of Wales, was born on a cliff in a storm, it’s said, in about 500. He lived on bread, leeks and water. When a crowd couldn’t hear him preach the ground rose under him. “Do the little things,” he told his monks. The pope said that two trips to his church were as good as one to Rome.'],
      ],
      fits: 'Dyfed is an old kingdom’s name, given to three counties in 1974. Its hero, Pwyll, swaps places with the king of the underworld in the Mabinogion, the old book of Welsh tales. In 1839 farmers in women’s clothes, called Rebecca and her daughters, broke the toll gates there. Henry VII was born in Pembroke Castle. South Pembrokeshire has spoken English for 900 years. The last people to land and attack Britain, some French in 1797, gave up at Fishguard.',
      places: 'Carmarthen, Llanelli, Aberystwyth, Haverfordwest',
      know: ['St Davids, with fewer than 2,000 people, is Britain’s smallest city.', 'Pembrokeshire’s coast is the only national park in Britain that’s mostly coast.'],
      remember: 'It was named after a kingdom of the Middle Ages, also called Dyfed.',
    },
    gwent: {
      text: 'Gwent is in the south-east corner of Wales, next to England.',
      stories: [
        ['The Newport rising', 'On 4 November 1839 thousands of miners and ironworkers marched through the rain from the valleys down to Newport. They were Chartists, and wanted a vote for every man. Soldiers were hidden in the Westgate Hotel. When the shooting stopped about 22 were dead. The leader, John Frost, who’d been the town’s mayor, was to be hanged, drawn and quartered, and was sent to Tasmania instead. You can see the bullet holes, or what they say are.'],
      ],
      fits: 'Gwent, once called Monmouthshire, is the way in to Wales from the south, and for centuries people argued about whether it was in England. The poet Wordsworth wrote about Tintern Abbey, by the Wye. In the west are the valleys, where Aneurin Bevan, a miner at 13, came from. He modelled the National Health Service on Tredegar’s own scheme. Monmouth is where Henry V was born. Mid Glamorgan is next door.',
      places: 'Newport, Cwmbran, Caerphilly, Ebbw Vale',
      know: ['The Romans had a great fortress at Caerleon, and its amphitheatre is still there.', 'Caerphilly has the largest castle in Wales, and gave its name to a cheese.'],
    },
    gwynedd: {
      text: 'Gwynedd is in the north-west of Wales, with Snowdonia and the island of Anglesey. More people speak Welsh here than anywhere else.',
      stories: [
        ['Llywelyn the Last', 'Llywelyn ap Gruffudd was the only Welsh prince whom the English ever called Prince of Wales. In December 1282 he was away from his men when an English soldier, who didn’t know who it was, ran him through. His head was sent to London with a crown of ivy. Edward I then built his ring of castles, at Caernarfon, Conwy, Harlech and Beaumaris, and gave the title to his own baby son.'],
      ],
      fits: 'Gwynedd was the strongest of the Welsh kingdoms, with the mountains to hide in and Anglesey to feed it. The Romans killed the Druids on that island in AD 60. Slate from Blaenau Ffestiniog roofed half the world. The village with 58 letters, Llanfairpwllgwyngyll and the rest, was given its name for the tourists. The Prisoner was filmed at Portmeirion. Hikers and Edmund Hillary’s Everest team trained in Snowdonia, or Eryri. Clwyd is to the east.',
      places: 'Caernarfon, Bangor, Holyhead, Porthmadog',
      know: ['Yr Wyddfa, or Snowdon, is the highest mountain in Wales.'],
    },
    'mid-glamorgan': {
      text: 'Mid Glamorgan is the South Wales Valleys, once full of coal mines and ironworks.',
      stories: [
        ['Aberfan', 'At about 9.15 on the morning of 21 October 1966 a heap of waste from the coal mine, soaked with rain, slid down the hill at Aberfan on to Pantglas school. The children had just sung in assembly. It killed 116 of them and 28 adults. People had warned the Coal Board. It then took money from the fund for the families to pay for clearing the rest. The queen said that not going there sooner was her greatest regret.'],
      ],
      fits: 'Mid Glamorgan is the valleys that run up like fingers from Cardiff. In 1800 Merthyr Tydfil was the largest town in Wales, with the biggest ironworks in the world, and in 1831 workers there first raised a red flag. In the Rhondda every village had a pit, a chapel, a choir and a rugby team. The last deep mine, Tower, was bought by its own miners, and shut in 2008. South Glamorgan has the docks that it all went through.',
      places: 'Bridgend, Merthyr Tydfil, Pontypridd, Aberdare',
      know: ['Tom Jones comes from Pontypridd.'],
    },
    powys: {
      text: 'Powys is the largest county in Wales, and the emptiest: hills and sheep down the whole border with England.',
      stories: [
        ['The first king of the books', 'On 1 April 1977 Richard Booth, who had a shop with a million old books in Hay-on-Wye, crowned himself its king, with an orb made from a lavatory ballcock, and said that it was now an independent country. His horse was prime minister. It was a joke, but it worked. There were soon 40 bookshops, and Bill Clinton called the festival the Woodstock of the mind.'],
      ],
      fits: 'Powys takes up a quarter of Wales and has about one person in 25. Owain Glyndŵr, the last Welshman to be a prince of all Wales, held his parliament at Machynlleth in 1404. He was never caught. Robert Owen, who started the co-operative movement, was born and died at Newtown. The SAS train on the Brecon Beacons, and in 2013 three men died of heat. Birmingham drinks its water. England’s all down one side.',
      places: 'Llandrindod Wells, Newtown, Brecon, Welshpool',
      know: ['Hay-on-Wye is known for its second-hand bookshops and its book festival.', 'Pen y Fan is the highest mountain in south Wales.'],
    },
    'south-glamorgan': {
      text: 'South Glamorgan is the smallest of the eight, but with the most people for its size, because the capital is in it.',
      stories: [
        ['Tiger Bay', 'Sailors from more than 50 countries, Somalia, Yemen and Cape Verde among them, settled by Cardiff’s docks, in Tiger Bay. In 1952 one of them, Mahmood Mattan, a Somali, was hanged for killing a shopkeeper. He hadn’t done it. His wife, Laura, fought for 46 years until the court said so. Shirley Bassey was born there. The docks are now a bay with the Welsh Parliament on it, and Doctor Who’s been filmed there.'],
      ],
      fits: 'South Glamorgan was the smallest of the counties of 1974, with the capital and the Vale, which is flat farms and thatched pubs. The Marquess of Bute, who owned the docks, was perhaps the richest man in the world, and his son had the castle done up with gold, monkeys and a clock tower. In 1904 the first cheque for a million pounds was signed at the Coal Exchange, they say. Captain Scott’s last trip left from there. Mid Glamorgan is to the north.',
      places: 'Cardiff, Barry, Penarth',
      know: ['Cardiff was once the largest coal port in the world, and became the capital only in 1955.', 'Barry Island is where Gavin and Stacey is set.'],
    },
    'west-glamorgan': {
      text: 'West Glamorgan is the coast and valleys round Swansea.',
      stories: [
        ['The three nights', 'On 19, 20 and 21 February 1941 bombers burned the middle of Swansea, and 230 people died. Dylan Thomas, the poet, walked through it with a friend, and said, “Our Swansea is dead.” He was born there in 1914, at the top of a steep street, and left school at 16 for the newspaper. He died in New York at 39. “Do not go gentle into that good night” was for his father, a teacher in the town.'],
      ],
      fits: 'West Glamorgan was Swansea and Neath and the land between. In the 1800s nine tenths of Britain’s copper was melted there, and it was called Copperopolis. Nothing would grow on the hills for 100 years. The steelworks at Port Talbot lost its last blast furnace in 2024. The town had also given the world Richard Burton and Anthony Hopkins. In a cave on Gower lay a man in red dust, 33,000 years old. Dyfed is to the west.',
      places: 'Swansea, Neath, Port Talbot',
      know: ['The Gower peninsula was the first place in Britain to be named an Area of Outstanding Natural Beauty, in 1956.'],
    },
  },
  'ni-counties': {
    antrim: {
      text: 'County Antrim is in the north-east corner of Ireland, facing Scotland across a narrow sea.',
      stories: [
        ['The Causeway and its giants', 'Finn McCool, an Irish giant, built a road to Scotland to fight Benandonner, in the story. When he saw how big the other was he ran home, and his wife, Oonagh, put him in a cradle. Benandonner looked at the “baby” and thought of the size of its father. He tore up the road behind him. For years scientists fought about whether the stones were made by water or by fire. It was fire, 60 million years ago.'],
      ],
      fits: 'Antrim is only 12 miles from Scotland at the nearest, and people have always gone to and fro. The MacDonnells had a castle at Dunluce until the kitchen fell in the sea, with the cooks. The Titanic was built in Belfast, which is partly here and partly in Down. In the Troubles, from 1969 to 1998, high walls went up between its Catholic and Protestant streets, and many are still there. The Glens run down to the sea.',
      places: 'Belfast, Lisburn, Ballymena, Antrim',
      know: ['The Giant’s Causeway is on its coast.', 'Bushmills has one of the oldest licensed whiskey distilleries in the world.'],
      remember: 'FAT LAD gives you the six: Fermanagh, Armagh, Tyrone, Londonderry, Antrim, Down.',
    },
    armagh: {
      text: 'County Armagh is the smallest of the six, known for its apples.',
      stories: [
        ['The hill of the queen', 'At Emain Macha, or Navan Fort, near Armagh, King Conor of Ulster had his court in the old Irish tales, with Cú Chulainn, who held off a whole army on his own. In 95 BC people really did put up a huge round building there, 40 metres wide, filled it with stones, and set fire to it on purpose. No one knows why. The skull of a monkey from North Africa was found there too.'],
      ],
      fits: 'Armagh is Ireland’s church capital, for both Catholics and Protestants. The Orange Order, which marches every 12 July with drums, was founded near Loughgall in 1795 after a fight at a crossroads. In the Troubles the south of the county was so dangerous that the army went about only by helicopter. The Book of Armagh has Saint Patrick’s own words in it. Apples for cider come from its orchards. Down is to the east.',
      places: 'Armagh, Lurgan, Portadown',
      know: ['St Patrick is said to have founded his main church in Armagh, and the city now has two cathedrals named after him.'],
      remember: 'FAT LAD gives you the six: Fermanagh, Armagh, Tyrone, Londonderry, Antrim, Down.',
    },
    down: {
      text: 'County Down is in the south-east of Northern Ireland, with the Mourne Mountains by the sea.',
      stories: [
        ['Patrick the slave', 'Saint Patrick was a boy from Roman Britain who was taken by Irish raiders when he was 16. He kept sheep for six years, alone, and prayed. He got away, and then dreamed that he heard the Irish calling him back. He came ashore in Down in about 432, tradition says, and a local lord, Dichu, gave him a barn to preach in, at Saul. There weren’t any snakes for him to throw out.'],
      ],
      fits: 'Down has the Mournes in the south, “sweeping down to the sea” as the song says, and small egg-shaped hills called drumlins everywhere else. Its peninsula, the Ards, was settled by Scots from 1606, so many people there are Presbyterian and speak Ulster Scots. Bangor’s monks went out to teach Europe. Patrick Brontë, the sisters’ father, was from Rathfriland, and golf at Royal County Down is as good as any. Antrim is to the north.',
      places: 'Downpatrick, Bangor, Newry, Newtownards',
      know: ['The Mournes helped to inspire C. S. Lewis’s Narnia.'],
      remember: 'FAT LAD gives you the six: Fermanagh, Armagh, Tyrone, Londonderry, Antrim, Down.',
    },
    fermanagh: {
      text: 'County Fermanagh is in the far west of Northern Ireland, about a third of it covered by lakes.',
      stories: [
        ['The two-faced god', 'On Boa Island, in Lough Erne, there’s an old graveyard with a stone figure in it that looks both ways. Nobody knows who he was. Seamus Heaney wrote a poem about him. On Devenish Island is a round tower where monks hid from Vikings. On 8 November 1987, at Enniskillen, a bomb killed 11 people waiting to remember the war dead. Gordon Wilson, who’d held his daughter Marie’s hand as she died, said, “I bear no ill will.”'],
      ],
      fits: 'Fermanagh is all water and small fields, and they say that for half the year the lakes are in Fermanagh, and for the other half Fermanagh is in the lakes. The Maguires ruled it with a fleet of boats. Oscar Wilde and Samuel Beckett went to school at Portora. World leaders met by the lake in 2013. The border with the Republic goes round three sides of it. Tyrone is on the other.',
      places: 'Enniskillen',
      know: ['Lough Erne runs almost the whole length of it.', 'It has no city and only one large town.'],
      remember: 'FAT LAD gives you the six: Fermanagh, Armagh, Tyrone, Londonderry, Antrim, Down.',
    },
    londonderry: {
      text: 'County Londonderry has the north coast, and the city that some call Derry and some Londonderry.',
      stories: [
        ['The siege', 'In December 1688 the lords of Derry were wondering whether to let King James II’s Catholic soldiers in, when 13 apprentice boys grabbed the keys and shut the gates. The next spring James came himself, and was shot at. For 105 days 30,000 people were inside, and ate dogs, rats and candles. On 28 July 1689 a ship broke the boom across the river. Protestants still march for it each year.'],
      ],
      fits: 'Londonderry got the “London” when the city’s companies were given the land in 1613, and what you call it can tell people your religion. On 30 January 1972, Bloody Sunday, British soldiers shot dead 13 unarmed people on a march there, and the prime minister said sorry in 2010. Since 2011 a Peace Bridge has joined the two sides. Derry Girls has a mural. Mussenden Temple, a library on a cliff, was a bishop’s. Antrim is to the east.',
      places: 'Derry, Coleraine, Limavady, Magherafelt',
      know: ['Derry’s 17th century walls are still complete.', 'Seamus Heaney grew up in the county, at Bellaghy.'],
      remember: 'FAT LAD gives you the six: Fermanagh, Armagh, Tyrone, Londonderry, Antrim, Down.',
    },
    tyrone: {
      text: 'County Tyrone is the largest of the six, inland and hilly.',
      stories: [
        ['The great O’Neill', 'Hugh O’Neill grew up with the English, and Queen Elizabeth made him Earl of Tyrone. In 1595 he turned on her. He’d been given lead for his roof, and made bullets of it. At the Yellow Ford in 1598 he beat the biggest English army in Ireland. He lost in the end at Kinsale. In September 1607 he and other lords got on a ship and never came back. Their land was given to settlers from Britain.'],
      ],
      fits: 'Tyrone was the last part of Ireland to come under English rule, and because of what followed it’s half Catholic and half Protestant now. John Dunlap, who printed the American Declaration of Independence, came from Strabane, and Omagh has a park with the cottages and log cabins of people who went. On 15 August 1998 a bomb in Omagh killed 29 people, and two unborn. There are stone circles at Beaghmore. It has no coast.',
      places: 'Omagh, Strabane, Dungannon, Cookstown',
      know: ['Its name means the land of Eoghan, an Irish king of the 5th century.', 'The Sperrin Mountains run across the north of it.'],
      remember: 'FAT LAD gives you the six: Fermanagh, Armagh, Tyrone, Londonderry, Antrim, Down.',
    },
  },
  'de-states': {
    bw: {
      text: 'Baden-Württemberg is in the south-west corner of Germany, with the Black Forest and Lake Constance.',
      stories: [
        ['Bertha takes the car', 'In August 1888 Bertha Benz got up early in Mannheim and took her husband’s motor carriage without telling him. She drove her two boys 65 miles to see her mother. She bought petrol at a chemist’s, cleaned a pipe with her hat pin, and used her garter for a wire. Nobody had ever driven so far. Karl Benz had invented it but couldn’t sell it, and after that he could.'],
      ],
      fits: 'Baden-Württemberg was made in 1952 from two old states whose people, the Badeners and the Swabians, tell jokes about each other. Swabians are supposed to be careful with money and to sweep the stairs. It’s one of the richest parts of Europe. Heidelberg has the oldest university in Germany. Cuckoo clocks and the cherry cake come from the Black Forest. The first carved figure of a person, 40,000 years old, was found in a cave there. Bavaria is to the east.',
      capital: 'Stuttgart',
      know: ['Mercedes-Benz and Porsche both come from Stuttgart.', 'Albert Einstein was born in Ulm.'],
      remember: 'The two halves of its name were separate until 1952.',
    },
    by: {
      text: 'Bavaria is the largest state by area, in the south-east, with the German Alps.',
      stories: [
        ['The mad king', 'Ludwig II was 18 when he became king of Bavaria in 1864. He paid Richard Wagner’s debts, and spent all that he had on fairy-tale castles, where a table came up through the floor so that he needn’t see the servants. In June 1886 he was declared mad. Three days later he and his doctor were found dead in a lake that came up to his waist. People pay so much to see the castles that he’s paid it back many times.'],
      ],
      fits: 'Bavaria was a kingdom until 1918, and calls itself the Free State. It’s Catholic, votes for its own party, and has leather shorts, white sausages and more than half of Germany’s breweries. Hitler tried to seize power in a Munich beer hall in 1923, and the Nazis’ great rallies were at Nuremberg. So the trials were held there too. BMW is Bavarian. The Romantic Road goes through towns such as Rothenburg. Austria’s to the south.',
      capital: 'Munich',
      know: ['Oktoberfest is held in Munich every year.', 'Ludwig II’s castle of Neuschwanstein was the model for Disney’s.'],
    },
    be: {
      text: 'Berlin is the capital, and a state on its own, with more people than any other city in the European Union.',
      stories: [
        ['The night of the Wall', 'On 9 November 1989 Günter Schabowski, a spokesman for East Germany, was handed a note about new travel rules just before going on television. When does it start? asked a reporter. He shuffled his papers. “As far as I know, immediately, without delay.” Tens of thousands went to the crossings. At Bornholmer Straße Harald Jäger, the officer in charge, couldn’t get an order from anybody, and at half past eleven he opened the gate.'],
      ],
      fits: 'Berlin was the capital of Prussia, of the empire, of the wild twenties and of Hitler. In 1945 the four winners cut it up. In 1948 Stalin shut the roads, and for 11 months planes fed two million people from the air. The Wall went up in one night in 1961. About 140 people died trying to get over. “Ich bin ein Berliner,” said President Kennedy. The Turks who came as workers gave it the doner kebab. Brandenburg is all round it.',
      capital: 'Berlin',
      know: ['It’s completely surrounded by Brandenburg.'],
    },
    bb: {
      text: 'Brandenburg is the flat, wooded state all the way round Berlin, with more than 3,000 lakes.',
      stories: [
        ['The potato king', 'Frederick the Great wanted his people to grow potatoes, and they thought that they were for pigs. The story goes that he had a field planted near Potsdam with soldiers round it, who were told to look the other way. People stole them at once. There are always potatoes on his grave at Sanssouci. He’s next to his 11 greyhounds, which he liked better than most humans.'],
      ],
      fits: 'Brandenburg was a poor, sandy land, called the sandbox of the empire. Its rulers, the Hohenzollerns, built the best army in Europe, and turned it into Prussia, and that into Germany. It then lost everything beyond the Oder in 1945. Many of the Slavic Sorbs live in the Spreewald, where post comes by boat. The film studio at Babelsberg made Metropolis. Tesla builds cars near by. Berlin voted to join it in 1996, and it said no.',
      capital: 'Potsdam',
      know: ['Truman, Stalin and Churchill met there in July 1945.'],
    },
    hb: {
      text: 'Bremen is the smallest state: just the city of Bremen and its port, Bremerhaven, 30 miles or so down the river.',
      stories: [
        ['The bus-stop musicians', 'A donkey, a dog, a cat and a cock, all too old to be any use, set out for Bremen to be town musicians, in the Grimms’ tale. On the way they see robbers in a house. They stand on each other’s backs at the window and all sing at once, and the robbers run off. So they stay there. They never get to Bremen at all, but there’s a statue, and you rub the donkey’s legs for luck.'],
      ],
      fits: 'Bremen has been a free city, with no lord over it, for hundreds of years, and a stone giant called Roland has stood in the square since 1404 to prove it. It was in the Hansa, the league of trading ports. Coffee and cotton came in through it, and Beck’s beer went out. Bremerhaven was bought in 1827 because the river was silting up. Lower Saxony is all round both halves. Hamburg is the bigger brother.',
      capital: 'Bremen',
      know: ['More than 7 million people left for America from Bremerhaven.'],
    },
    hh: {
      text: 'Hamburg is Germany’s second city and largest port, about 65 miles up the Elbe from the sea.',
      stories: [
        ['Operation Gomorrah', 'In the last week of July 1943 British and American bombers hit Hamburg night and day. It had been hot and dry. On the 27th the fires joined up into a storm with winds like a hurricane, at 800°C, which pulled people off their feet. About 37,000 died. The church of St Nikolai, which had been the airmen’s mark, has been left without its roof, so that people remember.'],
      ],
      fits: 'Hamburg calls itself a Free and Hanseatic City, and its leading families used to turn down medals. In 1892 the drinking water gave 8,600 people cholera. The largest brick warehouses in the world held its coffee and carpets. The Beatles’ John Lennon said, “I was born in Liverpool, but I grew up in Hamburg.” In 2017 a concert hall like a glass wave was finished, ten times over price. The hamburger probably started as its sailors’ steak.',
      capital: 'Hamburg',
      know: ['The Beatles played in its clubs for months before they were famous.', 'It’s said to have more bridges than Venice, Amsterdam and London together.'],
    },
    he: {
      text: 'Hesse is a hilly, wooded state in the middle of the country.',
      stories: [
        ['The Grimms and their storytellers', 'Jacob and Wilhelm Grimm were two poor brothers, lawyers by training. From about 1806 they wrote down old tales in Kassel. They didn’t go round the villages. Neighbours and friends came to tea: Dorothea Viehmann, an innkeeper’s daughter who sold vegetables, knew 40. In the first book it’s Snow White’s own mother who wants her killed. They changed it to a stepmother. They went on to start the biggest German dictionary, and died while they were at F.'],
      ],
      fits: 'Hesse is in the middle, so everybody goes through it, and Frankfurt has the largest airport in Germany. The Holy Roman emperors were chosen there. The first parliament for all Germans met in its Paulskirche in 1848. Goethe was born there, and the Rothschilds’ bank began in its Jewish street. Hesse’s prince rented out 17,000 soldiers to fight George Washington. They drink cider from a grey jug. Thuringia is over what was the Iron Curtain.',
      capital: 'Wiesbaden', largest: 'Frankfurt',
      know: ['Frankfurt is the home of the European Central Bank.'],
    },
    ni: {
      text: 'Lower Saxony is the second largest state by area, from the North Sea to the Harz mountains.',
      stories: [
        ['The Pied Piper', 'In 1284 the town of Hamelin hired a man in many colours to rid it of rats, and he piped them into the river. The town wouldn’t pay. On 26 June he piped again, and 130 children followed him into a hill. The oldest notes about it say nothing of rats, only that the children went. Perhaps they’d been signed up to settle in the east. No music’s allowed in the street that they left by.'],
      ],
      fits: 'Lower Saxony is flat and windy, with moors, and the North Sea islands along the top. The Angles and Saxons who went to England set off from round here. In 1714 the ruler of Hanover became George I of Britain, and hardly learned English. Anne Frank died in the camp at Bergen-Belsen. Hitler had the Volkswagen town built for his people’s car. You can walk to some of the islands at low tide. Bremen is a hole in the middle of it.',
      capital: 'Hanover',
      remember: 'Lower means nearer the sea, not further down the map.',
    },
    mv: {
      text: 'Mecklenburg-Western Pomerania is in the north-east, with a long Baltic coast and more than 1,000 lakes. It has fewer people for its size than any other state.',
      stories: [
        ['The painter of the cliffs', 'Caspar David Friedrich came from Greifswald, on this coast. When he was 13 he fell through the ice, and his brother drowned getting him out. He painted people from behind, looking at the sea, fog and ruins. The white cliffs of Rügen are his. Later on the Nazis built a holiday camp on the same island, Prora, nearly three miles long, for 20,000 people. The war came, and nobody ever had a holiday in it.'],
      ],
      fits: 'Mecklenburg-Western Pomerania was a land of big estates and poor farm workers. “If the world ends I’ll go to Mecklenburg,” Bismarck is supposed to have said, “since everything happens there 50 years later.” Its brick churches were built by the Hansa’s merchants, at Wismar and Stralsund. The first rocket into space was fired from Peenemünde in 1942. Sweden ruled a part of it until 1815. In 1992 a mob burned a hostel for foreigners at Rostock. Now it’s holidays.',
      capital: 'Schwerin', largest: 'Rostock',
    },
    nw: {
      text: 'North Rhine-Westphalia is the state with the most people, about 18 million, in the west.',
      stories: [
        ['The miracle of Bern', 'The men of the Ruhr dug coal a kilometre down, and kept pigeons, and football was their life. Helmut Rahn, a miner’s son from Essen, scored the goal that beat Hungary in the World Cup final of 1954. Germans still weep when they hear the commentary. It was nine years after the war, and people felt that they were somebody again. The last pit in the Ruhr, at Bottrop, shut in December 2018.'],
      ],
      fits: 'North Rhine-Westphalia was put together by the British in 1946. Krupp of Essen had made the guns for three wars. Now the gas holders and mines are museums, and the river Emscher, which was an open sewer, has fish. Cologne has its carnival and cathedral, and Düsseldorf has fashion, and each hates the other’s beer. Charlemagne is buried at Aachen. Kraftwerk, who made music with machines, are from Düsseldorf. The Netherlands and Belgium are to the west.',
      capital: 'Düsseldorf', largest: 'Cologne',
      know: ['The Ruhr, its line of coal and steel towns, was the workshop of Germany.', 'Beethoven was born in Bonn, which was the capital of West Germany.'],
    },
    rp: {
      text: 'Rhineland-Palatinate is a state of castles and vineyards along the Rhine and the Moselle.',
      stories: [
        ['Gutenberg goes bust', 'Johannes Gutenberg of Mainz worked out in secret how to cast metal letters that could be used again and again. He borrowed 1,600 guilders from Johann Fust. In 1455, when 180 or so Bibles were nearly done, Fust asked for it all back. Gutenberg couldn’t pay, and Fust got the press and the Bibles. Fifty years later there were 20 million books in Europe. About 49 of his are left.'],
      ],
      fits: 'Rhineland-Palatinate was made by the French in 1946, out of what was left over. Trier, on the Moselle, was one of the four capitals of the Roman Empire, and its black gate is still up. Jews of Speyer, Worms and Mainz wrote some of the great prayers. “Here I stand,” Martin Luther is said to have told the emperor at Worms in 1521. So many people went from here to Pennsylvania that their dialect’s still spoken there. The Rhine has a castle at every bend.',
      capital: 'Mainz',
      know: ['Karl Marx was born in Trier.'],
    },
    sl: {
      text: 'Saarland is a small state on the French border, once full of coal mines.',
      stories: [
        ['The team that had to play Germany', 'In 1950 FIFA took the Saarland in as a country. In the qualifying games for the World Cup of 1954 it was drawn against West Germany, and lost 3 to 0 and 3 to 1. Its trainer, Helmut Schön, went on to win the World Cup with the Germans in 1974. In 1955 its people were asked if they’d like to be a European territory, neither one nor the other, and two thirds said no. It joined in 1957.'],
      ],
      fits: 'Saarland is smaller than anything but the city states, and Germans use it to measure with: “an area the size of the Saarland”. It’s changed hands eight times in 200 years or so. So it cooks like France. The Völklingen ironworks, all pipes and rust, is a World Heritage site. Its last pit shut in 2012 after digging had begun to cause earthquakes. Rhineland-Palatinate goes round it, and Lorraine, which was fought over for the same coal and iron, is next door.',
      capital: 'Saarbrücken',
    },
    sn: {
      text: 'Saxony is a state in the east, next to Czechia and Poland.',
      stories: [
        ['“We are the people”', 'On Monday 9 October 1989 people came out of prayers at the Nikolaikirche in Leipzig with candles. Hospitals had been told to get blood ready. Seventy thousand marched, and shouted “We are the people.” The orchestra’s conductor, Kurt Masur, had begged for peace on the loudspeakers. Nobody gave the order to shoot. “We were ready for everything,” an official said later, “except candles and prayers.” The Wall came down a month after.'],
      ],
      fits: 'Saxony was a rich kingdom, and Dresden, its capital, was full of art that Augustus the Strong had bought. He once swapped 600 soldiers for some Chinese vases. He locked up Johann Böttger until he could make gold, and got porcelain. On 13 February 1945 bombs burned Dresden, and about 25,000 people died. Its great church was put back stone by stone by 2005. The first Christmas markets and Audi cars are Saxon too. Czechia is over the mountains.',
      capital: 'Dresden', largest: 'Leipzig',
      know: ['Bach worked in Leipzig for 27 years.', 'The first true porcelain in Europe was made here, at Meissen.'],
    },
    st: {
      text: 'Saxony-Anhalt is a state in the east, on the Elbe.',
      stories: [
        ['The hammer', 'Martin Luther, a monk who taught at Wittenberg, was angry that people were being sold tickets out of purgatory. On 31 October 1517 he wrote 95 points against it, and nailed them to the door of the church, or just posted them. They were printed all over Germany in two weeks. He was declared an outlaw. He married a nun who’d got out of her convent in a cart of herring barrels, and Protestants all come from that.'],
      ],
      fits: 'Saxony-Anhalt has more World Heritage than you’d think, and hardly any visitors. Otto the Great, the first Holy Roman emperor, is buried at Magdeburg. The Bauhaus made tables, lamps and flats at Dessau until the Nazis threw it out. In 1999 two men with metal detectors dug up at Nebra a bronze disc with the stars on it, 3,600 years old, the oldest picture of the sky that we have. Catherine the Great of Russia was a princess from here. Saxony is to the south.',
      capital: 'Magdeburg', largest: 'Halle',
    },
    sh: {
      text: 'Schleswig-Holstein is the northernmost state, between two seas and next to Denmark.',
      stories: [
        ['The question nobody could answer', 'Who should have Schleswig and Holstein, Denmark or Germany? It was so complicated that the British prime minister Lord Palmerston said that only three men had ever understood it. “One was Prince Albert, who is dead. The second was a German professor, who went mad. I am the third, and I have forgotten all about it.” Prussia took them in 1864. In 1920 the people voted, and the north went to Denmark.'],
      ],
      fits: 'Schleswig-Holstein is the neck of land between the North Sea and the Baltic. At Hedeby, near Schleswig, was the Vikings’ biggest town. In November 1918 sailors at Kiel wouldn’t go out to die for nothing, and that ended the war and the Kaiser. Thomas Mann wrote about his family in Lübeck, and won the Nobel Prize. Heligoland, a red rock far out, was swapped by Britain for Zanzibar, or so people say. A Danish minority has its own schools and party.',
      capital: 'Kiel',
      know: ['The Kiel Canal, across it, is one of the busiest in the world.', 'Lübeck, a great trading port of the Middle Ages, is known for marzipan.'],
    },
    th: {
      text: 'Thuringia is a green, wooded state right in the middle of Germany.',
      stories: [
        ['The poet’s oak', 'Weimar was a tiny duchy whose young duke, Karl August, asked Goethe to stay in 1775. He did, for 57 years, as a poet, minister and head of mines. Schiller came, and Liszt, and the Bauhaus started here. On the hill above, where Goethe had liked to sit under an oak, the Nazis built Buchenwald, and 56,000 people died there. The tree stood inside the fence. The Americans made the people of the town walk up and look.'],
      ],
      fits: 'Thuringia calls itself the green heart of Germany. Luther hid in the Wartburg castle in 1521 as “Knight George”, and put the New Testament into German in 11 weeks. Bach came from a family of 50 musicians there. Napoleon won at Jena in 1806, and Carl Zeiss made lenses in the same town. The first kindergarten was at Bad Blankenburg, in 1837. Its grilled sausage has a museum. Hesse and Bavaria were over the Iron Curtain.',
      capital: 'Erfurt',
    },
  },
  'us-states': {
    al: {
      text: 'Alabama is a state in the Deep South, from the end of the Appalachians to the Gulf coast.',
      stories: [
        ['The bus boycott', 'On 1 December 1955 Rosa Parks, a seamstress in Montgomery, was told to give her seat on the bus to a white man. “The only tired I was,” she said, “was tired of giving in.” She was arrested. For 381 days the city’s black people walked, or shared cars, and the buses ran empty. A young minister of 26, Martin Luther King, led them, and his house was bombed. The Supreme Court then said that they’d been right.'],
      ],
      fits: 'Alabama was cotton country, worked by slaves, and Montgomery was the first capital of the Confederacy, the slave states that broke away in 1861. In 1963 police in Birmingham set dogs on children who were marching, and in 1965 marchers were beaten on the bridge at Selma. That got black people the vote. Harper Lee set To Kill a Mockingbird in a town like hers, Monroeville. Mississippi and Georgia are on either side.',
      capital: 'Montgomery', largest: 'Huntsville', joined: 1819, nickname: 'Yellowhammer State',
      know: ['The rockets that went to the Moon were designed at Huntsville.'],
    },
    ak: {
      text: 'Alaska is by far the largest state, cut off from the rest by Canada.',
      stories: [
        ['Balto', 'In January 1925 children in Nome, in the far west of Alaska, were dying of diphtheria. The port was frozen, and the only plane was in pieces. Twenty men with dog sleds passed the medicine from one to another over 674 miles in five and a half days, at –40°C. Balto led the last team in and got a statue in New York. Leonhard Seppala’s dog, Togo, had run by far the furthest.'],
      ],
      fits: 'Alaska is more than twice the size of Texas, and its people could all sit in ten football grounds. Russians came for the sea otters. When the United States bought it they called it Seward’s folly, after the minister who’d done it, until gold was found, and then oil at Prudhoe Bay. Each person gets a share of that money every year. Native peoples are a fifth of the state. Russia is 53 miles away, and Canada is the only neighbour.',
      capital: 'Juneau', largest: 'Anchorage', joined: 1959, nickname: 'The Last Frontier',
      know: ['No road goes to its capital.'],
    },
    az: {
      text: 'Arizona has desert, canyons and giant cactuses in the south-west.',
      stories: [
        ['Shoot-out at the O.K. Corral', 'At about three in the afternoon on 26 October 1881, in Tombstone, a silver town, the lawman Wyatt Earp, his brothers Virgil and Morgan, and Doc Holliday, a dentist with a cough, met some cowboys in an empty lot. Thirty shots were fired in 30 seconds. Three cowboys were dead. It wasn’t even at the corral. Nobody much had heard of it until a book in 1931, when Earp had been dead for two years.'],
      ],
      fits: 'Arizona was Mexico’s until 1848, and Geronimo and his Apaches held out there until 1886. The Navajo and the Hopi have a quarter of the land. Copper came first, and when there was air conditioning, everybody. Phoenix is the hottest big city in the country, with a month of days over 43°C in a row in 2023. The Grand Canyon is in the north. The dwarf planet Pluto was found from Flagstaff in 1930. New Mexico is to the east.',
      capital: 'Phoenix', joined: 1912, nickname: 'Grand Canyon State',
      know: ['London Bridge was sold in 1968 and rebuilt here, at Lake Havasu City.'],
    },
    ar: {
      text: 'Arkansas is a state of forests, hills and hot springs west of the Mississippi.',
      stories: [
        ['The Little Rock Nine', 'On 4 September 1957 Elizabeth Eckford, who was 15, went to Little Rock’s Central High School alone, in a dress that she’d made herself. A mob screamed at her, and the governor’s soldiers wouldn’t let her in, because she was black. President Eisenhower sent 1,000 paratroopers to walk the nine pupils to class. It went on all year. In a photo you can see a white girl, Hazel Bryan, shouting. They met and made up in 1997, for a while.'],
      ],
      fits: 'Arkansas has the flat cotton land of the Mississippi in the east, and the Ozark hills in the west. You can pay to look for diamonds in a field there, and keep them. Sam Walton opened his first Walmart at Rogers in 1962, and it’s now the biggest shop chain in the world. Johnny Cash picked cotton as a boy at Dyess. It was said to be a poor state and is slowly less so. The Louisiana Purchase brought it into the country in 1803.',
      capital: 'Little Rock', joined: 1836, nickname: 'The Natural State',
      know: ['Bill Clinton was governor here before he was president.'],
      remember: 'It’s said AR-kan-saw.',
    },
    ca: {
      text: 'California is the state with the most people, about 39 million, down the Pacific coast.',
      stories: [
        ['The forty-niners', 'On 24 January 1848 James Marshall saw something shine in the ditch of a sawmill at Coloma. His boss, John Sutter, tried to keep it quiet. A shopkeeper, Sam Brannan, bought up every shovel in San Francisco and then ran down the street shouting, “Gold!” In two years 300,000 people came. Levi Strauss sold them trousers. Most of the Native people were dead within 25 years, killed or starved. Sutter died broke.'],
      ],
      fits: 'California was Spain’s, then Mexico’s, and for 25 days in 1846 a country of its own, with a bear on its flag. If it were one now it would be the fourth or fifth richest. Film makers came for the light in the 1910s, farmers from the Dust Bowl in the 1930s, and hippies in 1967. The computer age began in garages near Stanford. It sits on a crack in the Earth, and burns most years. Nevada and Oregon are its neighbours.',
      capital: 'Sacramento', largest: 'Los Angeles', joined: 1850, nickname: 'Golden State',
      know: ['It has both the highest and the lowest points in the main part of the country, less than 100 miles apart.', 'Hollywood and Silicon Valley are both here.'],
    },
    co: {
      text: 'Colorado has high plains in the east and the Rocky Mountains in the west. It’s the highest state on average.',
      stories: [
        ['The Sand Creek massacre', 'Chief Black Kettle of the Cheyenne had been told that he’d be safe if he flew the American flag. He had it up at dawn on 29 November 1864, at Sand Creek, when Colonel John Chivington, a preacher, rode in with 700 men. They killed about 150 or more, mostly women and children. Captain Silas Soule wouldn’t let his men fire, and told the truth about it. He was murdered in the street the next spring.'],
      ],
      fits: 'Colorado is a box drawn with a ruler, half plains and half mountains. Gold brought people in 1859, “Pikes Peak or Bust”. The words of America the Beautiful came to a teacher on top of that mountain. In 1876 it joined, 100 years after independence, so it’s the Centennial State. In 2012 it was one of the first two to let people smoke cannabis. South Park is made up, but the valley’s real. Cheyennes and Utes were moved out.',
      capital: 'Denver', joined: 1876, nickname: 'Centennial State',
      know: ['Denver is called the Mile High City, and a step of its capitol is exactly a mile above the sea.'],
      remember: 'It joined 100 years after independence, hence the nickname.',
    },
    ct: {
      text: 'Connecticut is a small state in New England, between New York and Boston.',
      stories: [
        ['The Amistad', 'In 1839 53 Africans who’d been sold in Cuba broke their chains on a ship called La Amistad. Their leader was Sengbe Pieh, a rice farmer. They told the crew to sail for Africa. The crew went east by day, and north by night, and they ended up off Connecticut, and in jail there. A former president, John Quincy Adams, spoke for them in the Supreme Court for eight hours, and won. In 1842 the 35 who were left went home.'],
      ],
      fits: 'Connecticut was begun in the 1630s by people who found Massachusetts too strict or too full, and wrote perhaps the first constitution in the world. Its people were called Yankees, and sold clocks and tin pans from door to door. Samuel Colt made his guns in Hartford, next to where Mark Twain wrote Huckleberry Finn. Now its south-west corner is where New York’s bankers live. The first woman to run a state in her own right was Ella Grasso, there.',
      capital: 'Hartford', largest: 'Bridgeport', joined: 1788, nickname: 'Constitution State',
      know: ['Yale University is here, at New Haven.'],
    },
    de: {
      text: 'Delaware is a tiny state on the east coast, only about 100 miles long.',
      stories: [
        ['Caesar Rodney’s ride', 'On 1 July 1776 Delaware’s two men at the congress in Philadelphia couldn’t agree about independence. Caesar Rodney, the third, was at home at Dover, ill with cancer of the face, which he hid behind a green scarf. He rode 70 or 80 miles through a night of thunder and got there in his boots and spurs just in time to vote for it. He’s on the state’s 25 cent coin.'],
      ],
      fits: 'Delaware was Swedish first, then Dutch, then English. Swedes and Finns there are said to have built the first log cabins in America. In 1802 a Frenchman, E. I. du Pont, began to make gunpowder by the Brandywine, and his firm went on to nylon and Teflon. Joe Biden went home there by train every night for 36 years. There’s no sales tax. Its top edge is part of a circle, the only one in the country. Maryland is round the rest.',
      capital: 'Dover', largest: 'Wilmington', joined: 1787, nickname: 'First State',
      know: ['It was the first to approve the Constitution.', 'More than half the biggest American companies are registered here, because of its business laws.'],
    },
    fl: {
      text: 'Florida is a long, flat, warm peninsula between the Atlantic and the Gulf of Mexico.',
      stories: [
        ['The rocket coast', 'At 9.32 in the morning on 16 July 1969 a million people on the beaches of Florida watched three men leave for the Moon. The place had been picked because it’s near the equator, so that the Earth’s spin helps, and if a rocket blows up it falls in the sea. On 28 January 1986 one did, the shuttle Challenger, 73 seconds after take-off, with Christa McAuliffe, a teacher, on board. Schools were watching.'],
      ],
      fits: 'Florida was Spain’s for most of 300 years, and St Augustine, from 1565, is the oldest town in the country. The Seminoles hid in the Everglades and never signed a treaty. Henry Flagler built a railway down it, and hotels, and then came orange juice and pensioners. After 1959 Cubans fled to Miami. Walt Disney bought his swamp in secret, under false names. In 2000 537 votes there decided who was president. Georgia and Alabama are above it.',
      capital: 'Tallahassee', largest: 'Jacksonville', joined: 1845, nickname: 'Sunshine State',
      know: ['Disney World and Cape Canaveral, where the Moon rockets left from, are both here.', 'The United States took it over from Spain in 1821.'],
    },
    ga: {
      text: 'Georgia is a big state in the South, named after George II.',
      stories: [
        ['The march to the sea', 'In the autumn of 1864 General William Sherman burned Atlanta and set off for the coast with 60,000 men and no supplies. “I can make Georgia howl,” he said. They took what they wanted, burned the rest, and twisted the railway lines round trees. Thousands of slaves walked behind them to be free. He gave Savannah to President Lincoln for Christmas. Margaret Mitchell heard about it as a child, and wrote Gone with the Wind.'],
      ],
      fits: 'Georgia was started in 1733 by James Oglethorpe as a place for poor debtors, with no slaves, no rum and no lawyers. None of that lasted. The Cherokees were driven out in 1838. Eli Whitney’s machine for cleaning cotton was thought up there. Ebenezer Baptist Church in Atlanta was Martin Luther King’s. The city has the busiest airport in the world, and more films are made there than you’d think. Peaches and peanuts grow well. Florida is to the south.',
      capital: 'Atlanta', joined: 1788, nickname: 'Peach State',
      know: ['Martin Luther King was born in Atlanta, and Jimmy Carter in Plains.', 'Coca-Cola was invented in Atlanta in 1886.'],
    },
    hi: {
      text: 'Hawaii is a chain of volcanic islands in the middle of the Pacific, and the last state to join.',
      stories: [
        ['The last queen', 'Queen Liliʻuokalani wanted to give her people back the votes that foreign sugar planters had taken from them. In January 1893 the planters, with American marines standing by, put her off her throne. She was locked in a room of her own palace, with a pencil and paper, and wrote songs. Her “Aloha ʻOe” is the best known tune from the islands. In 1993 the American government said that it was sorry.'],
      ],
      fits: 'Hawaii was settled by Polynesians, who came 2,000 miles by the stars in about 1000. King Kamehameha joined the islands into one kingdom by 1810. Captain Cook was killed there in 1779. Planters brought workers from Japan, China and the Philippines, so nobody’s in the majority. On 7 December 1941 Japan bombed the ships in Pearl Harbor, and America was in the war. It joined in 1959. California is about 2,400 miles off.',
      capital: 'Honolulu', joined: 1959, nickname: 'Aloha State',
      know: ['Barack Obama was born in Honolulu.', 'Surfing comes from here.'],
    },
    id: {
      text: 'Idaho is a mountainous state in the north-west that grows about a third of the country’s potatoes.',
      stories: [
        ['Sacagawea', 'Sacagawea, a Shoshone, had been stolen from her people as a girl. In 1805 she was about 17, with a baby on her back, and went west with the explorers Lewis and Clark. In what’s now Idaho they needed horses to get over the mountains. The chief whom they met turned out to be her brother. She burst into tears and threw her blanket round him. They got the horses.'],
      ],
      fits: 'Idaho was the last state that any white people saw. Its name’s said to have been made up by a man who said that it was Native for “gem of the mountains”. The Nez Perce, led by Chief Joseph, fled 1,100 miles to get away from the army in 1877. “I will fight no more forever,” he said. J. R. Simplot sold his frozen chips to McDonald’s and got very rich. Hells Canyon is on the Oregon side.',
      capital: 'Boise', joined: 1890, nickname: 'Gem State',
      know: ['Shoshone Falls here is higher than Niagara.'],
    },
    il: {
      text: 'Illinois is a farming state beside Lake Michigan, with the third largest city in the country.',
      stories: [
        ['The fire and the cow', 'On the evening of 8 October 1871 a fire began in Catherine O’Leary’s barn in Chicago. A reporter wrote that her cow had kicked over a lamp, and said years later that he’d made it up. It was dry and windy, and the city was wood. It burned for two days, and 100,000 people had nowhere to live. They started to build again before it was cold. It gave the first architects of skyscrapers a clean sheet.'],
      ],
      fits: 'Illinois is prairie, black earth and maize, with Chicago at the top. Railways met there, and its stockyards killed more animals than anywhere. In the 1920s Al Capone sold it drink. Black people came up from the South in their hundreds of thousands, and brought the blues. Barack Obama made his name there. Abraham Lincoln worked as a lawyer at Springfield, and four of its governors since have gone to prison. Iowa and Indiana are on either side.',
      capital: 'Springfield', largest: 'Chicago', joined: 1818, nickname: 'Prairie State',
      know: ['The first skyscraper was built in Chicago, in 1885.'],
    },
    in: {
      text: 'Indiana is a state in the Midwest between Lake Michigan and the Ohio River.',
      stories: [
        ['The bottle of milk', 'Indianapolis’s great race began in 1911 on a track paved with three million bricks, and a yard of them still marks the line, for drivers to kiss. Ray Harroun won the first, in a car with something nobody had seen, a mirror to look behind. Louis Meyer asked for buttermilk in 1936, since his mother had said that it was good on a hot day. Nearly every winner’s drunk milk since.'],
      ],
      fits: 'Indiana means the land of the Indians, and nearly all of them had been sent away by 1840. Tecumseh, a Shawnee chief, tried to get all the peoples to stand together, and was beaten while he was away, at Tippecanoe in 1811. Its people are called Hoosiers, and nobody knows why. They’re mad about basketball. Steel’s made at Gary, where Michael Jackson was born. James Dean came from Fairmount. Ohio’s to the east.',
      capital: 'Indianapolis', joined: 1816, nickname: 'Hoosier State',
      know: ['The Indianapolis 500 is one of the most famous motor races in the world.'],
      remember: 'Nobody knows for certain what a Hoosier is.',
    },
    ia: {
      text: 'Iowa is farmland between two great rivers, the Mississippi and the Missouri. It grows more maize than any other state.',
      stories: [
        ['The day the music died', 'On 2 February 1959 Buddy Holly, sick of a freezing tour bus, hired a small plane after a show at Clear Lake in Iowa. Waylon Jennings gave up his seat to J. P. Richardson, the Big Bopper, who had flu. Ritchie Valens won his by tossing a coin. The plane came down in a field minutes later, and all three were killed with the pilot. Holly was 22. Don McLean’s American Pie is about it.'],
      ],
      fits: 'Iowa was all tall grass until the 1830s, and less than one part in 1,000 of it is left. Now it’s maize, soya and seven pigs to every person. Grant Wood used his sister and his dentist for his painting American Gothic, in front of a house at Eldon. In 1959 the Soviet leader Nikita Khrushchev came to look at the maize and had a wonderful time. The film Field of Dreams was made there. Nebraska is over the Missouri.',
      capital: 'Des Moines', joined: 1846, nickname: 'Hawkeye State',
      know: ['For decades it held the first vote in the race for president.'],
    },
    ks: {
      text: 'Kansas is flat, windy wheat country right in the middle of the main 48 states.',
      stories: [
        ['Bleeding Kansas', 'In 1854 Congress said that the settlers of Kansas could vote on whether to have slaves. So both sides rushed people in. Raiders from Missouri burned the town of Lawrence. In May 1856 John Brown, a wild old man with a Bible, had five of them dragged out and killed with swords. He was hanged three years later for trying to start a slave revolt. Kansas came in free in January 1861, and the war began in April.'],
      ],
      fits: 'Kansas is where the wheat is, and Mennonites from Russia brought the kind that grows there in the 1870s. Cowboys drove cattle up from Texas to its railway towns, Abilene and Dodge City, where Wyatt Earp kept a sort of order. In the 1930s the soil blew away in black clouds. In 1954 a father in Topeka, Oliver Brown, went to court so that his daughter could go to the nearest school, and won. Amelia Earhart was from Atchison. Missouri is to the east.',
      capital: 'Topeka', largest: 'Wichita', joined: 1861, nickname: 'Sunflower State',
      know: ['Dorothy is carried off from here to Oz.', 'Fights over slavery here before the Civil War gave it the name Bleeding Kansas.'],
      remember: 'Kansas City, the big one, is in Missouri.',
    },
    ky: {
      text: 'Kentucky is a state between the Appalachians and the Mississippi, known for horses and bourbon.',
      stories: [
        ['Colonel Sanders', 'Harland Sanders had been a farm hand, a soldier, a lawyer until he had a fight in court, and a seller of tyres. In 1930 he began to fry chicken for drivers at his petrol station in Corbin. A new road took away the traffic. At 65 he set out in his car with a pressure cooker and 11 herbs and spices, slept on the back seat, and asked cafés to pay him a few cents a bird. The colonel bit is an honour the state gives.'],
      ],
      fits: 'Kentucky was the first state west of the mountains, and Daniel Boone cut the way in, in 1775. Abraham Lincoln and Jefferson Davis, who led the two sides of the Civil War, were both born there, less than 100 miles apart. It kept its slaves and stayed in the Union. The coal towns in the east have been poor for a long time. Nearly all bourbon comes from it, and the gold in Fort Knox is under guard. Tennessee is to the south.',
      capital: 'Frankfort', largest: 'Louisville', joined: 1792, nickname: 'Bluegrass State',
      know: ['The Kentucky Derby has been run in Louisville since 1875.', 'Kentucky Fried Chicken really did start here.'],
    },
    la: {
      text: 'Louisiana is a swampy state at the mouth of the Mississippi with strong French roots.',
      stories: [
        ['Katrina', 'On 29 August 2005 Hurricane Katrina came past New Orleans, and it seemed to have missed. Then the walls round the city broke in 50 places. Four fifths of it went under water. People chopped holes in their roofs to get out, and 25,000 waited for days in a sports stadium with no lights. Over 1,300 people died. The worst hit were poor and black, and many never came back.'],
      ],
      fits: 'Louisiana was named by the French, lent to Spain, and sold by Napoleon in 1803, with the middle of America, for about three cents an acre. French speakers thrown out of Canada by the British became the Cajuns. Slaves danced on Sundays in Congo Square, and Louis Armstrong was born a few streets off. Mardi Gras is its carnival, and gumbo’s its soup. A bit of its coast as big as a football pitch goes under every couple of hours. Texas is to the west.',
      capital: 'Baton Rouge', largest: 'New Orleans', joined: 1812, nickname: 'Pelican State',
      know: ['Jazz began in New Orleans.', 'It has parishes instead of counties.'],
    },
    me: {
      text: 'Maine is in the north-east corner of the country, wooded and rocky. It catches most of America’s lobsters.',
      stories: [
        ['The king of horror', 'Stephen King was so poor in 1973 that he wrote in the laundry room of a trailer in Maine. He threw away the start of a story about a girl who’s teased at school. His wife, Tabitha, took it out of the bin, shook off the ash and told him to go on. It was Carrie. He’s sold about 400 million books, and most of them happen in small Maine towns with something wrong in the drains.'],
      ],
      fits: 'Maine was a part of Massachusetts until 1820. It was let in as a free state so that Missouri could come in with slaves. The Wabanaki peoples have lived there for 12,000 years, and see the Sun come up first. Its coast is so folded that it’s longer than California’s. The first ship that the English built in America was built there. Lobster was once food for prisoners. New Hampshire is the only state next to it, and the rest is Canada.',
      capital: 'Augusta', largest: 'Portland', joined: 1820, nickname: 'Pine Tree State',
    },
    md: {
      text: 'Maryland is a small, oddly shaped state wrapped round Chesapeake Bay.',
      stories: [
        ['Harriet Tubman', 'Harriet Tubman was born a slave on the eastern shore of Maryland. A weight thrown by an overseer broke her skull when she was a girl, and she’d fall asleep without warning. In 1849 she walked away by night to Pennsylvania. Then she went back about 13 times and brought out 70 people. “I never ran my train off the track,” she said, “and I never lost a passenger.” In the war she led a raid that freed 700 more.'],
      ],
      fits: 'Maryland was founded in 1634 as a place where Catholics could be safe. The line that two surveyors, Mason and Dixon, drew along its top in the 1760s is where the South starts. It kept slaves and yet stayed in the Union, with Lincoln’s soldiers in Baltimore to make sure. The bloodiest day of the Civil War was at Antietam. Francis Scott Key wrote the anthem on a ship, watching the rockets. People eat crabs with a hammer.',
      capital: 'Annapolis', largest: 'Baltimore', joined: 1788, nickname: 'Old Line State',
      know: ['It gave the land for Washington, D.C.'],
    },
    ma: {
      text: 'Massachusetts is the heart of New England, where the Pilgrims landed in 1620.',
      stories: [
        ['Salem', 'In January 1692 two girls in Salem began to scream and twist, and said that three women had bewitched them. One was Tituba, a slave, who confessed to anything. Soon 200 people were accused. Nineteen were hanged. Giles Corey, who was about 80, wouldn’t say yes or no, and was crushed with stones. “More weight,” he said. By autumn the judges’ own wives were being named, and it stopped. One judge stood up in church and said sorry.'],
      ],
      fits: 'Massachusetts was founded by Puritans who’d left England to do religion properly, the Pilgrims in 1620 and Boston ten years after. The Wampanoag helped them, and lost everything in a war in 1675. The first shots of the American Revolution were at Lexington in April 1775, after Paul Revere’s ride. The Kennedys come from Boston. It was the first state where two men or two women could marry, in 2004. New York is to the west.',
      capital: 'Boston', joined: 1788, nickname: 'Bay State',
      know: ['Rebels threw tea into Boston Harbour in 1773.', 'Harvard, the country’s oldest university, is here.', 'Basketball was invented at Springfield in 1891.'],
    },
    mi: {
      text: 'Michigan is two peninsulas between four of the Great Lakes, joined by a long bridge.',
      stories: [
        ['The five-dollar day', 'In 1913 Henry Ford’s factory near Detroit put the Model T on a moving line, and a car that had taken 12 hours was done in an hour and a half. The men hated it, and left as fast as they came. So on 5 January 1914 he doubled their pay to five dollars a day. Ten thousand turned up at the gate in the snow, and hoses were turned on them. His inspectors went to their homes to see if they drank.'],
      ],
      fits: 'Michigan’s lower half is shaped like a mitten, and people show you on their hand where they live. The upper half was given to it in 1836 so that it would stop quarrelling with Ohio over Toledo, and turned out to be full of copper. In 1959 Berry Gordy borrowed $800 and started Motown, with Stevie Wonder and Diana Ross. Detroit had 1.8 million people in 1950 and about a third of that now. Cornflakes are from Battle Creek. Canada’s across the water.',
      capital: 'Lansing', largest: 'Detroit', joined: 1837, nickname: 'Great Lakes State',
      know: ['Detroit is the home of Ford and General Motors, and of Motown records.'],
      remember: 'The lower part is shaped like a mitten.',
    },
    mn: {
      text: 'Minnesota is a cold northern state where the Mississippi begins.',
      stories: [
        ['The 38', 'In the summer of 1862 the Dakota people in Minnesota were starving, as the money for their land hadn’t come. “Let them eat grass,” said a trader. They rose, and hundreds of settlers were killed. The army tried 303 of them, some for five minutes each. President Lincoln went through the papers and let most off. On 26 December 38 were hanged at once, at Mankato. Every December Dakota riders come there on horseback, 330 miles.'],
      ],
      fits: 'Minnesota says that it has 10,000 lakes, and it’s got more. Paul Bunyan, the giant lumberjack, and his blue ox stamped them out. Its iron made the steel for two world wars. The Mayo brothers’ hospital at Rochester is one of the best there is. Bob Dylan grew up in Hibbing, and Prince had his studio near Minneapolis. George Floyd was killed by a policeman in that city on 25 May 2020, and people marched all over the world. Wisconsin is to the east.',
      capital: 'St. Paul', largest: 'Minneapolis', joined: 1858, nickname: 'Land of 10,000 Lakes',
      know: ['Many of its first farmers came from Sweden and Norway.'],
    },
    ms: {
      text: 'Mississippi is a Deep South state along the river it’s named after.',
      stories: [
        ['Emmett Till', 'In August 1955 Emmett Till, a black boy of 14 from Chicago, was staying with family in Mississippi. A white woman, Carolyn Bryant, said that he’d whistled at her in her shop. Her husband and his brother took him at night, beat him and shot him. His mother, Mamie, had the coffin left open so that the world could see. The two were let off in an hour, and then told a magazine that they’d done it.'],
      ],
      fits: 'Mississippi was the richest state per white person in 1860, and has long been the poorest, with cotton behind both. Vicksburg, its fortress on the river, fell in July 1863 after 47 days. Robert Johnson’s said to have sold his soul to the devil at a crossroads at Clarksdale to play the guitar. B. B. King was from there too. William Faulkner made up a whole county. The state took the old battle flag off its own in 2020. Alabama is to the east.',
      capital: 'Jackson', joined: 1817, nickname: 'Magnolia State',
      know: ['The blues grew up in its cotton fields.', 'Elvis Presley was born at Tupelo.'],
    },
    mo: {
      text: 'Missouri is a state in the middle of the country where the Missouri meets the Mississippi.',
      stories: [
        ['Dred Scott', 'Dred Scott was a slave who’d lived with his owner for years in places where slavery was banned. In 1846 he and his wife, Harriet, went to court in St Louis, to be free. It took 11 years. Then the chief justice of the Supreme Court said that black people had “no rights which the white man was bound to respect”. It made the Civil War more or less certain. Friends bought the Scotts, and freed them, and he died a year later.'],
      ],
      fits: 'Missouri was the way to the West: the trails to Oregon and Santa Fe left from it, and the Pony Express, which lasted 18 months. Jesse James robbed banks there. Harry Truman, the president who dropped the atom bomb, had sold hats in Kansas City. Walt Disney grew up on a farm at Marceline. The ice cream cone was made popular at St Louis’s World’s Fair in 1904. It touches eight other states. Kansas is to the west, and they fell out badly.',
      capital: 'Jefferson City', largest: 'Kansas City', joined: 1821, nickname: 'Show Me State',
      know: ['The Gateway Arch in St Louis, 192 metres high, marks the way to the West.', 'Mark Twain grew up at Hannibal.'],
    },
    mt: {
      text: 'Montana is a huge, empty state of plains and mountains on the Canadian border.',
      stories: [
        ['Custer’s last stand', 'On 25 June 1876 George Custer, a vain, brave cavalry officer, came to a camp by the Little Bighorn river, and didn’t wait for help. It was one of the largest camps that there’d ever been: Lakota, Cheyenne and Arapaho, who’d left their reservations. Sitting Bull had dreamed of soldiers falling into it upside down. Crazy Horse led them. Custer and about 210 men with him were dead within an hour or so. The country was celebrating its 100th birthday.'],
      ],
      fits: 'Montana has three cows to each person, and its sky is so big that it’s on the number plates. Butte was called the richest hill on Earth, with copper for everybody’s electric wires, and a hole full of poison is there now. Jeannette Rankin, elected in 1916, was the first woman in Congress, and voted against both world wars. The first Tyrannosaurus rex came out of its Hell Creek. North Dakota is to the east and Idaho to the west.',
      capital: 'Helena', largest: 'Billings', joined: 1889, nickname: 'Treasure State',
      know: ['Glacier National Park is in the north.'],
    },
    ne: {
      text: 'Nebraska is flat farming country on the Great Plains.',
      stories: [
        ['Standing Bear is a person', 'In 1877 the Ponca people were marched from Nebraska to Oklahoma, and a third of them died. One was the son of Standing Bear, a chief, who’d promised to bury him at home. He walked back in the snow with the bones, and was arrested. In court at Omaha he held out his hand. “This hand is not the colour of yours, but if I pierce it I shall feel pain,” he said. “I am a man.” The judge agreed that by law he was.'],
      ],
      fits: 'Nebraska was “the Great American Desert” on early maps, and every wagon to Oregon and California went along its Platte river. Settlers got 160 acres free if they stayed five years, and built houses of turf. Buffalo Bill put on his first Wild West show there. Malcolm X was born in Omaha. Half a million cranes stop on the river every March. Under the ground is a store of old water that’s being pumped dry. Kansas is to the south.',
      capital: 'Lincoln', largest: 'Omaha', joined: 1867, nickname: 'Cornhusker State',
      know: ['The investor Warren Buffett lives in Omaha.', 'It’s the only state whose parliament has a single house.'],
    },
    nv: {
      text: 'Nevada is the driest state, nearly all desert, with most of its people in Las Vegas.',
      stories: [
        ['Bugsy’s hotel', 'Benjamin Siegel, a gangster from New York who was called Bugsy, though not to his face, built a hotel in the desert at Las Vegas with the mob’s money. He spent six million dollars, and it opened on a wet Boxing Day in 1946 without any bedrooms ready. His partners thought that he was stealing. In June 1947 someone shot him through a window in Beverly Hills. The Flamingo’s still there, and it made a fortune.'],
      ],
      fits: 'Nevada was let in during the Civil War, in 1864, because Lincoln wanted the votes, and because of the Comstock silver mine. It was so keen that its constitution was sent by telegraph, at $4,300. When the mines failed it tried quick divorces, and then gambling. From 1951 atom bombs were set off 65 miles from Las Vegas, and hotels had parties to watch. The Burning Man festival is in the Black Rock Desert. California is next door, with the customers.',
      capital: 'Carson City', largest: 'Las Vegas', joined: 1864, nickname: 'Silver State',
      know: ['The government owns about four-fifths of the land. That includes Area 51.'],
    },
    nh: {
      text: 'New Hampshire is a small, mountainous New England state with only about 18 miles of coast.',
      stories: [
        ['The old man who fell', 'A cliff in the White Mountains looked just like an old man’s face. Nathaniel Hawthorne wrote a story about it, and it was on the number plates and the state’s coin. For years a father and son, Niels and David Nielsen, climbed up each summer to mend its forehead with cement and steel rods. In the night of 3 May 2003 it fell off. People left flowers at the bottom.'],
      ],
      fits: 'New Hampshire is granite, woods and lakes, and has no tax on wages or in the shops. Every four years politicians trudge through its snow and shake everyone’s hand. The voters of Dixville Notch, a handful, go at midnight. In 1944 the world’s money was sorted out at a hotel at Bretton Woods. Mount Washington had a wind of 231 miles an hour in 1934. Robert Frost wrote about its walls. Vermont is over the Connecticut river, and looks like it upside down.',
      capital: 'Concord', largest: 'Manchester', joined: 1788, nickname: 'Granite State',
      know: ['It traditionally holds the first primary election for president.', 'Its motto is Live Free or Die.'],
    },
    nj: {
      text: 'New Jersey is the state with the most people for its size, between New York and Philadelphia.',
      stories: [
        ['The wizard of Menlo Park', 'Thomas Edison had been to school for only a few months. In 1876 he built a wooden shed at Menlo Park in New Jersey, to make “a minor invention every ten days and a big thing every six months”. In 1877 he shouted “Mary had a little lamb” at a machine, and it said it back to him. In 1879 his bulb burned for 14 hours. He took 1,093 patents, and some of the ideas were his men’s.'],
      ],
      fits: 'New Jersey is squeezed between two big cities, and Benjamin Franklin is supposed to have called it a barrel tapped at both ends. George Washington crossed the Delaware there at Christmas 1776. Albert Einstein ended his days at Princeton. In 1937 the airship Hindenburg burned at Lakehurst. Bruce Springsteen, Frank Sinatra and Tony Soprano are all its sons. It really does grow a lot of tomatoes, and blueberries. You aren’t allowed to put in your own petrol.',
      capital: 'Trenton', largest: 'Newark', joined: 1787, nickname: 'Garden State',
      know: ['The streets in American Monopoly are from Atlantic City, here.'],
    },
    nm: {
      text: 'New Mexico is high desert in the south-west, with strong Pueblo and Spanish roots.',
      stories: [
        ['Trinity', 'At 5.29 in the morning on 16 July 1945 the first atomic bomb went off in the desert near Alamogordo. The sand turned to green glass. Robert Oppenheimer, the scientist in charge, said that he’d thought of a line from a Hindu book: “Now I am become Death, the destroyer of worlds.” A girl of 18, Georgia Green, who was blind or nearly, is said to have asked, 50 miles away, “What’s that light?” Nobody warned the families who lived near by.'],
      ],
      fits: 'New Mexico has people whose families have been there for 1,000 years or more, and Taos Pueblo has never been empty. In 1680 the Pueblos rose and threw the Spanish out for 12 years. The United States took it in 1848. Billy the Kid was shot by Pat Garrett in 1881, at 21. Georgia O’Keeffe painted its bones and flowers. In 1947 something fell near Roswell, a balloon, says the air force. Breaking Bad was set in Albuquerque. Arizona is to the west.',
      capital: 'Santa Fe', largest: 'Albuquerque', joined: 1912, nickname: 'Land of Enchantment',
      know: ['Santa Fe, founded in 1610, is the oldest state capital, and the highest.'],
    },
    ny: {
      text: 'New York State goes from the largest city in the country up to the Great Lakes and Niagara Falls.',
      stories: [
        ['The Triangle fire', 'On 25 March 1911 a fire started in a bin of scraps on the eighth floor of a blouse factory in New York. The owners had locked a door to stop the girls stealing. The ladders of the fire engines reached only to the sixth. In 18 minutes 146 were dead, most of them Jewish and Italian girls, and 62 of them had jumped. Frances Perkins saw it from the street. She went on to be the first woman in the cabinet, and wrote the laws.'],
      ],
      fits: 'New York was New Amsterdam until the English took it in 1664. The Dutch had bought Manhattan for goods worth 60 guilders. The Erie Canal joined it to the Great Lakes in 1825, and then nobody could catch up. Twelve million people came in by Ellis Island. On 11 September 2001 two planes were flown into the World Trade Center, and nearly 3,000 people died. In the north of the state are farms, the Finger Lakes and the Iroquois nations. New Jersey is over the river.',
      capital: 'Albany', largest: 'New York City', joined: 1788, nickname: 'Empire State',
      know: ['New York City was the country’s first capital, and George Washington was sworn in there.'],
    },
    nc: {
      text: 'North Carolina is a state on the Atlantic coast, from sandy islands to the Smoky Mountains.',
      stories: [
        ['Four at the lunch counter', 'On 1 February 1960 four black students, Ezell Blair, David Richmond, Franklin McCain and Joseph McNeil, sat down at the lunch counter in Woolworths in Greensboro and asked for coffee. They’d been able to buy toothpaste there, but not to sit. They stayed until it shut. The next day there were 20, and by Saturday 1,000. It spread to 55 cities. In July the shop gave in. The counter is in a museum.'],
      ],
      fits: 'North Carolina had the first English colony in America, on Roanoke Island. In 1590 its governor, John White, came back to find 115 people gone, his granddaughter with them, and the word CROATOAN cut on a post. The Wright brothers came for the wind. Blackbeard was killed off its coast. Tobacco built Durham and Winston-Salem. Pepsi and Krispy Kreme started there. Michael Jordan grew up in Wilmington. Its beaches move about. Virginia is to the north.',
      capital: 'Raleigh', largest: 'Charlotte', joined: 1789, nickname: 'Tar Heel State',
      know: ['The Wright brothers made the first powered flight here, near Kitty Hawk, in 1903.'],
    },
    nd: {
      text: 'North Dakota is a cold, windy farming state on the Canadian border.',
      stories: [
        ['Roosevelt’s cowboy years', 'On 14 February 1884 Theodore Roosevelt’s wife and his mother died in the same house on the same day. He put a big X in his diary, and went to the Badlands of Dakota to raise cattle. He was a rich young man with glasses, and they laughed at him, until he knocked out a gunman in a bar and chased three boat thieves for 300 miles. “I never would have been president if it had not been for my experiences in North Dakota,” he said.'],
      ],
      fits: 'North Dakota was made on 2 November 1889, on the same day as South Dakota. President Harrison shuffled the papers, so nobody knows which came first. Lewis and Clark spent the winter with the Mandan people, whose towns were bigger than St Louis. Germans from Russia and Norwegians came to farm. In the Cold War it had so many missiles that it would have been a big power alone. The Standing Rock Sioux fought an oil pipe there in 2016. Canada is to the north.',
      capital: 'Bismarck', largest: 'Fargo', joined: 1889, nickname: 'Peace Garden State',
      know: ['The middle of North America is usually put here.', 'Drilling into its shale rock has made it one of the biggest producers of oil in the country.'],
    },
    oh: {
      text: 'Ohio is a state in the Midwest between Lake Erie and the Ohio River.',
      stories: [
        ['Bicycles and flying machines', 'Orville and Wilbur Wright had a bicycle shop in Dayton. They read everything on flying, saw that the figures were wrong, and made their own wind tunnel out of a box and a fan. They flew in North Carolina in 1903, but learned to do it properly in a cow field at home, going round and round while the trolley cars passed. The local paper didn’t write about it. Neil Armstrong took a bit of their first plane to the Moon.'],
      ],
      fits: 'Ohio was the first state to be made out of the land beyond the Ohio river, in 1803. Escaped slaves crossed that river to it, and Harriet Beecher Stowe, who lived at Cincinnati, wrote Uncle Tom’s Cabin. John D. Rockefeller began in Cleveland and ended up owning nearly all the country’s oil. The city also has the Rock and Roll Hall of Fame. On 4 May 1970 soldiers shot four students at Kent State. Tyres came from Akron. Indiana is to the west.',
      capital: 'Columbus', joined: 1803, nickname: 'Buckeye State',
      know: ['Seven presidents were born here, and so were Neil Armstrong and the first American to orbit the Earth, John Glenn.'],
    },
    ok: {
      text: 'Oklahoma is plains north of Texas, and home to dozens of Native American nations.',
      stories: [
        ['Black Wall Street', 'Greenwood, in Tulsa, was one of the richest black districts in the country, with its own cinemas, doctors and bank. On 31 May 1921, after a young man was said to have touched a white girl in a lift, a mob came. They looted and burned 35 blocks, and some of them fired from planes. As many as 300 people were killed. It wasn’t in the school books. The last survivors went to court when they were over 100, and lost.'],
      ],
      fits: 'Oklahoma means red people in Choctaw. It was to be Native land “as long as the grass grows”, and 39 nations still have their governments there. In 1889 a gun was fired at noon and 50,000 settlers raced in on horses and trains to grab a plot. In the 1930s it was in the Dust Bowl, and its “Okies” went to California, as in The Grapes of Wrath. In 1995 a bomb in Oklahoma City killed 168. Woody Guthrie was born there. Texas is to the south.',
      capital: 'Oklahoma City', joined: 1907, nickname: 'Sooner State',
      know: ['Many were forced to walk here in the 1830s, on what’s called the Trail of Tears.', 'Settlers who sneaked in before the land rush of 1889 were called Sooners.'],
    },
    or: {
      text: 'Oregon is a green, wet coast and a dry inland, divided by volcanoes.',
      stories: [
        ['The Oregon Trail', 'From 1843 to about 1869 some 400,000 people walked to the West, 2,000 miles, beside wagons with everything that they owned. It took six months. One in 20 or so died, most of cholera, and hardly any were killed by Native people, who sold them food and showed them the way. The children threw buffalo dung at each other and burned it for supper. You can still see the ruts. The laws of Oregon said that black people couldn’t come in.'],
      ],
      fits: 'Oregon was shared by Britain and America until 1846. The Willamette valley is as green as England, and now grows wine, and the east is sagebrush. Bill Bowerman poured rubber into his wife’s waffle iron there in 1964 or so, and made a shoe, for Nike. Crater Lake is the deepest in the country. Portland has the bookshop and the beards. It was the first state where everybody voted by post. Washington is over the Columbia.',
      capital: 'Salem', largest: 'Portland', joined: 1859, nickname: 'Beaver State',
      know: ['The Oregon Trail brought hundreds of thousands of settlers here by wagon.'],
    },
    pa: {
      text: 'Pennsylvania is a large state that was at the centre of the country’s founding.',
      stories: [
        ['Gettysburg', 'On 1 July 1863 two armies met by accident at Gettysburg. On the third day Robert E. Lee sent 12,500 of his Confederates over open fields, uphill, at the guns. Half of them didn’t come back. “It was all my fault,” he told them. There’d been 50,000 killed, hurt or lost. In November President Lincoln came to open the graveyard and spoke for two minutes. “The world will little note, nor long remember what we say here,” he said.'],
      ],
      fits: 'Pennsylvania was given to William Penn in 1681 because the king owed his father £16,000. He let in people of any faith, and paid the Lenape for their land, though his sons cheated them. Philadelphia was where the country was made, and its first capital for ten years. Benjamin Franklin flew his kite there. Pittsburgh made half of America’s steel. The Amish still go by horse and buggy, and a groundhog tells the weather on 2 February. Ohio’s to the west.',
      capital: 'Harrisburg', largest: 'Philadelphia', joined: 1787, nickname: 'Keystone State',
    },
    ri: {
      text: 'Rhode Island is the smallest state, about 48 miles from top to bottom.',
      stories: [
        ['Roger Williams', 'Roger Williams, a young minister, told Massachusetts that the king couldn’t give away land that belonged to Native people, and that the state had no business with anyone’s prayers. In January 1636 they came to put him on a ship to England. He walked off into the snow, and the Narragansett took him in. He called his town Providence. The first synagogue still standing in America, and a Baptist church of his, are in the state.'],
      ],
      fits: 'Rhode Island was where others sent their troublemakers, such as Anne Hutchinson, who held Bible classes for men. It was the first colony to say that it was done with the king, and the last to join the new country. Its ships brought more slaves than those of any other state. The first water-powered cotton mill in America started at Pawtucket in 1790, from plans that Samuel Slater had memorised in Derbyshire. Newport has the “cottages” of millionaires. Connecticut is to the west.',
      capital: 'Providence', joined: 1790, nickname: 'Ocean State',
      know: ['It isn’t an island, though it has some.'],
    },
    sc: {
      text: 'South Carolina is a warm state on the Atlantic coast with old plantations and long beaches.',
      stories: [
        ['Robert Smalls steals a ship', 'On 13 May 1862 Robert Smalls, a slave who steered a Confederate gunboat, the Planter, waited until the captain had gone ashore at Charleston. He put on the captain’s straw hat, picked up his wife and children, and gave the right signals as he passed each fort. Then he put up a white sheet, and handed the ship to the Union navy. He was 23. After the war he bought his old master’s house, and went to Congress.'],
      ],
      fits: 'South Carolina was the rice state, and most of its people in 1720 were Africans. Four in ten of all slaves brought to the country came in by Charleston. Their Gullah language and basket weaving go on along the islands. It was first out of the Union and the war’s first shots were at Fort Sumter. In June 2015 a white man killed nine people at prayer in a black church in Charleston, and the old battle flag came down. Georgia is to the south.',
      capital: 'Columbia', largest: 'Charleston', joined: 1788, nickname: 'Palmetto State',
    },
    sd: {
      text: 'South Dakota has prairie in the east and the Black Hills in the west.',
      stories: [
        ['The Black Hills', 'The Black Hills are holy to the Lakota, and a treaty in 1868 gave them to them for ever. In 1874 George Custer found gold there. For ever had lasted six years. On 29 December 1890 soldiers at Wounded Knee shot 250 or more Lakota, women and babies too. In 1980 the Supreme Court said that the hills had been stolen, and offered money. The Lakota won’t take it. It’s over a billion dollars now, and they want the hills.'],
      ],
      fits: 'South Dakota has the Missouri down the middle, and people on the two sides think differently. Gutzon Borglum and 400 men blew up a mountain with dynamite from 1927 to 1941 to make the four heads of Mount Rushmore. Near by a far bigger Crazy Horse has been going on since 1948. Laura Ingalls Wilder’s little town was De Smet. Half a million motorbikes come to Sturgis every August. Mitchell has a palace covered in corn. North Dakota is its twin.',
      capital: 'Pierre', largest: 'Sioux Falls', joined: 1889, nickname: 'Mount Rushmore State',
      know: ['The faces on Mount Rushmore are Washington, Jefferson, Theodore Roosevelt and Lincoln.', 'Wild Bill Hickok was shot at Deadwood.'],
    },
    tn: {
      text: 'Tennessee is a long state from the Smoky Mountains to the Mississippi, and the home of country music.',
      stories: [
        ['The mountaintop', 'On 3 April 1968 Martin Luther King was in Memphis to help dustmen, who marched with signs that said “I AM A MAN”. That night, with a storm outside, he told them that he’d seen the promised land. “I may not get there with you,” he said. The next evening he was shot on the balcony of the Lorraine Motel. He was 39. The motel’s a museum, and his room’s as he left it.'],
      ],
      fits: 'Tennessee has three parts, mountains, hills and river plain, and the three stars on its flag are for them. Nashville has had the Grand Ole Opry, a country music show, on the radio since 1925. Elvis Presley walked into Sun Studio in Memphis in 1953 to make a record for his mother. Dolly Parton was one of 12 children in a cabin at Locust Ridge. In 1925 a teacher, John Scopes, was tried for teaching evolution. Uranium for the Hiroshima bomb was made at Oak Ridge.',
      capital: 'Nashville', joined: 1796, nickname: 'Volunteer State',
      know: ['Elvis Presley’s house, Graceland, is in Memphis.'],
    },
    tx: {
      text: 'Texas is the second largest state both by area and by people.',
      stories: [
        ['The Alamo', 'In February 1836 about 200 men who wanted Texas to be free of Mexico shut themselves in an old mission, the Alamo, at San Antonio. Davy Crockett, the bear hunter from Tennessee, was there, and Jim Bowie, of the knife, who was sick in bed. General Santa Anna came with thousands. After 13 days, on 6 March, it was all over before the Sun was up. Six weeks later Sam Houston’s men, shouting “Remember the Alamo”, caught Santa Anna in his slippers.'],
      ],
      fits: 'Texas was Spain’s, France’s, Mexico’s, its own, America’s, the Confederacy’s, and America’s again: six flags. Slaves there weren’t told that they were free until 19 June 1865, which is now a holiday, Juneteenth. On 10 January 1901 oil shot 45 metres out of a hill called Spindletop. The astronauts’ “Houston, we’ve had a problem” was for the control room there. Beyoncé’s from Houston. It’s bigger than France. Oklahoma is above it.',
      capital: 'Austin', largest: 'Houston', joined: 1845, nickname: 'Lone Star State',
      know: ['President Kennedy was shot in Dallas in 1963.'],
    },
    ut: {
      text: 'Utah has mountains, deserts and red rock arches in the west.',
      stories: [
        ['This is the place', 'Joseph Smith said that an angel had shown him golden plates in New York State, and he wrote the Book of Mormon from them. He was killed by a mob in Illinois in 1844. Brigham Young then led his people 1,300 miles, some pulling handcarts. On 24 July 1847 he looked down on a dry valley by a salt lake that nobody else wanted. He had about 55 wives. They had to give up having more than one before the state could join.'],
      ],
      fits: 'Utah is named after the Ute people. The Mormons watered the desert and wanted a huge state called Deseret, with an alphabet of its own. The two halves of the railway across America were joined at Promontory with a gold spike in 1869. John Ford made his Westerns in Monument Valley. The arches and canyons of the south are five national parks. Robert Redford started the Sundance film festival. It’s a dry sort of place, with the most children. Nevada is to the west.',
      capital: 'Salt Lake City', joined: 1896, nickname: 'Beehive State',
      know: ['The Winter Olympics were here in 2002 and are due back in 2034.'],
    },
    vt: {
      text: 'Vermont is a small, wooded state in New England that makes more maple syrup than any other.',
      stories: [
        ['The Green Mountain Boys', 'New York said that Vermont was its land. Ethan Allen, a huge man who swore like nobody else, had other ideas, and his Green Mountain Boys chased the New Yorkers off. On 10 May 1775 they crossed the lake and took Fort Ticonderoga from the British without a shot. The captain came to the door with his trousers in his hand. From 1777 Vermont was a country of its own for 14 years, the first in America to ban slavery for adults.'],
      ],
      fits: 'Vermont has no big towns, and for a long time had more cows than people. It takes 40 gallons of sap to make one of maple syrup. Snowflake Bentley, a farmer at Jericho, took photos of 5,000 snowflakes and never found two alike. The von Trapps of The Sound of Music ended up at Stowe. Calvin Coolidge, a president who hardly spoke, was from Plymouth Notch. Bernie Sanders was mayor of Burlington. Quebec is to the north.',
      capital: 'Montpelier', largest: 'Burlington', joined: 1791, nickname: 'Green Mountain State',
      know: ['Montpelier is the state capital with the fewest people, about 8,000.', 'Ben and Jerry’s ice cream began here.'],
    },
    va: {
      text: 'Virginia was the first of the 13 colonies, begun at Jamestown in 1607.',
      stories: [
        ['Pocahontas', 'Pocahontas was about 11 when the English came to Jamestown in 1607. John Smith, one of them, wrote 17 years later that she’d laid her head on his to stop her father, Powhatan, having it smashed. She used to turn cartwheels in the fort. In 1613 they kidnapped her. She became a Christian and married John Rolfe, a tobacco planter, and went to London, where she met the king. She died at Gravesend at about 21.'],
      ],
      fits: 'Virginia was where English America began, and where the first Africans were sold, in 1619. Tobacco paid for it. Washington, Jefferson and Madison were all planters with slaves who wrote about freedom. In 1831 Nat Turner led a revolt. Richmond was the Confederate capital, and General Lee gave up at Appomattox in April 1865. Loving, a mixed couple, went to court there in 1967 for the right to be married. The CIA is at Langley. Maryland is over the Potomac.',
      capital: 'Richmond', largest: 'Virginia Beach', joined: 1788, nickname: 'Old Dominion',
      know: ['Eight presidents were born here, more than in any other state.', 'The Pentagon is here.'],
      remember: 'It’s named after Elizabeth I, the Virgin Queen.',
    },
    wa: {
      text: 'Washington is in the north-west corner of the main 48 states, wet by the sea and dry inland.',
      stories: [
        ['D. B. Cooper', 'On 24 November 1971 a man in a dark suit who’d given his name as Dan Cooper told the stewardess on a flight to Seattle that he had a bomb. He got $200,000 and four parachutes, and let the passengers go. Then somewhere over the woods of Washington, at night, in the rain, he jumped out of the back in his loafers. Nobody’s ever found him. In 1980 a boy of eight dug up $5,800 of it by a river.'],
      ],
      fits: 'Washington has rainforest on one side of its volcanoes and desert and apples on the other. The city of Seattle is named after a chief of the Duwamish. It got rich by selling boots and beans to gold hunters on their way to Alaska. William Boeing, a timber man, built his first plane in a boathouse in 1916. Jimi Hendrix and Kurt Cobain were from there. The plutonium for the Nagasaki bomb was made at Hanford. Oregon is over the Columbia, and Canada is to the north.',
      capital: 'Olympia', largest: 'Seattle', joined: 1889, nickname: 'Evergreen State',
      know: ['Microsoft, Amazon, Boeing and Starbucks all began here.', 'It’s the only state named after a president.'],
    },
    wv: {
      text: 'West Virginia has hills, forests and coal, all of it in the Appalachians.',
      stories: [
        ['John Brown’s raid', 'On 16 October 1859 John Brown, a farmer who believed that God had sent him to end slavery, took over the government’s gun store at Harpers Ferry with 21 men. He thought that slaves would come and join him. They didn’t. Marines led by Robert E. Lee broke down the door. “The crimes of this guilty land will never be purged away but with blood,” he wrote on the day he was hanged. He was right about that.'],
      ],
      fits: 'West Virginia is so steep that it was never much use for slaves and big farms, and in 1863 it left Virginia. Then came coal. In 1921, at Blair Mountain, 10,000 armed miners fought the bosses’ men for five days, and the bosses had planes. In 1907 at least 361 were killed at Monongah. The first Mother’s Day was held at Grafton in 1908. John Denver’s Country Roads is its song, and he’d never been there. Kentucky is next door.',
      capital: 'Charleston', joined: 1863, nickname: 'Mountain State',
      know: ['It broke away from Virginia in the Civil War, to stay in the Union.'],
    },
    wi: {
      text: 'Wisconsin is a state between Lake Michigan and the Mississippi, known for cheese and beer.',
      stories: [
        ['The house by the waterfall', 'Frank Lloyd Wright, America’s most famous architect, built his home, Taliesin, on a hill in Wisconsin. In August 1914 a servant, Julian Carlton, set fire to it while people were at lunch, and killed seven of them with an axe, Mamah Borthwick, whom Wright loved, and her two children among them. He built it up again. It burned down again in 1925, because of the wiring, and he built it a third time.'],
      ],
      fits: 'Wisconsin was French fur country, then lead miners’, then Germans’ and Norwegians’, which is where the beer and cheese come from. It was against the law to sell yellow margarine there until 1967. The Republican party was started in a schoolhouse at Ripon in 1854. Harry Houdini grew up in Appleton. The Green Bay Packers are owned by their fans. The deadliest forest fire in American history was at Peshtigo, on the same night as Chicago burned. Minnesota is to the west.',
      capital: 'Madison', largest: 'Milwaukee', joined: 1848, nickname: 'Badger State',
      know: ['Harley-Davidson motorbikes come from Milwaukee.', 'The badgers in its nickname were miners who dug homes into the hillsides.'],
    },
    wy: {
      text: 'Wyoming is the state with the fewest people, about 580,000.',
      stories: [
        ['Votes for women', 'Wyoming had six men to every woman in 1869, and its lawmakers gave women the vote, some as a joke, some to get in the papers, and some because it was right. Louisa Swain, who was 69, was the first to use it, on her way to buy yeast. When it asked to become a state Congress wanted that stopped. “We will remain out of the Union a hundred years rather than come in without the women,” they wired. It came in with them, in 1890.'],
      ],
      fits: 'Wyoming is high, windy and nearly empty, and most of it belongs to the government. The trails to Oregon and Utah went through its South Pass. In 1892 the big ranchers brought in 50 gunmen to kill the small ones. The first Yellowstone visitors saw Native people who’d always lived there. Devils Tower, its great stump of rock, was the first national monument, and the aliens land on it in Close Encounters. Trains a mile long take its coal away. Colorado is to the south.',
      capital: 'Cheyenne', joined: 1890, nickname: 'Equality State',
      know: ['Yellowstone, the world’s first national park, is mostly here.'],
    },
  },
  'ca-provinces': {
    ab: {
      text: 'Alberta has prairies in the east and the Rockies in the west, and most of Canada’s oil.',
      stories: [
        ['The Famous Five', 'In 1916 Emily Murphy of Edmonton was made the first woman judge in the British Empire. A lawyer told her that she couldn’t be one, because in law she wasn’t a person. She and four friends, Nellie McClung, Irene Parlby, Louise McKinney and Henrietta Edwards, asked the courts. Canada’s top judges said that it was so. They went on to London, and on 18 October 1929 the lords there said that of course women were persons.'],
      ],
      fits: 'Alberta was the land of the Blackfoot, who drove whole herds of buffalo over a cliff at Head-Smashed-In. It was made a province in 1905 and named after a daughter of Queen Victoria. Its farmers were poor until 1947, when oil came up at Leduc. The oil sands in the north now make more than most countries do, and the rest of Canada argues about it. The badlands near Drumheller are full of dinosaurs. British Columbia is over the Rockies.',
      capital: 'Edmonton', largest: 'Calgary', joined: 1905,
      know: ['The Calgary Stampede is one of the largest rodeos in the world.', 'Dinosaur Provincial Park is one of the richest places on Earth for fossils.'],
    },
    bc: {
      text: 'British Columbia is the Pacific province, almost all of it mountains and forest.',
      stories: [
        ['The last spike', 'British Columbia joined Canada in 1871 on the promise of a railway within ten years. It took 14. About 15,000 Chinese men blasted the way through the mountains, for a dollar a day, half what others got, and hundreds died. On 7 November 1885 a banker, Donald Smith, hit the last nail at Craigellachie, and bent it. There isn’t one Chinese face in the photograph. Then Canada put a tax on any more coming.'],
      ],
      fits: 'British Columbia has more kinds of country than anywhere else in Canada, with rainforest, islands and a desert. The Haida and others carved the great totem poles, and most never signed their land away. Captain Cook came in 1778. Gold on the Fraser brought 30,000 people in 1858. In 1942 its Japanese families were all sent to camps. Greenpeace was started in Vancouver in 1971. Vancouver plays New York in films. Alaska is above it, and Washington below.',
      capital: 'Victoria', largest: 'Vancouver', joined: 1871,
      know: ['The capital isn’t on the mainland but on Vancouver Island.'],
    },
    mb: {
      text: 'Manitoba is prairie in the south, then lakes and forest all the way to Hudson Bay.',
      stories: [
        ['Louis Riel', 'In 1869 Canada bought the prairies from a fur company, and nobody asked the Métis, whose fathers were French or Scottish and whose mothers were Cree. Louis Riel, who was 25 and had nearly been a priest, seized the fort at what’s now Winnipeg, and made Canada let Manitoba in as a province. Then he had to run. He led another rising in 1885, and was hanged. Now the province has a day off named after him.'],
      ],
      fits: 'Manitoba is where the prairie, the forest and the Arctic meet, right in the middle of Canada. In 1919 the whole of Winnipeg went on strike for six weeks. A Canadian vet, Harry Colebourn, bought a bear cub on his way to the war in 1914 and called her after the city, and then gave her to London Zoo, where a boy called Christopher Robin saw her. Neil Young grew up there. Ontario is to the east and Saskatchewan to the west.',
      capital: 'Winnipeg', joined: 1870,
      know: ['Polar bears walk through Churchill every autumn.'],
    },
    nb: {
      text: 'New Brunswick is a province on the Atlantic, and the only one where English and French are both official.',
      stories: [
        ['The Acadians', 'French farmers called Acadians had lived round the Bay of Fundy since the 1630s, with their cows on land that they’d diked from the sea. In 1755 the British, who didn’t trust them, burned their farms and put them on ships, 10,000 or more, with families split up. Some hid in the woods with the Mi’kmaq. Many came back to New Brunswick on foot, and a third of its people speak French today. Others became the Cajuns of Louisiana.'],
      ],
      fits: 'New Brunswick was cut out of Nova Scotia in 1784 for people who’d backed the king in America’s war and lost everything. Its trees made masts and ships. At low tide at Hopewell you can walk among rocks like flowerpots, and six hours later go over them in a kayak. K. C. Irving, who sold petrol, ended up owning nearly everything there. It has 58 or so covered bridges, one of them the longest in the world. Quebec is to the north and Maine to the west.',
      capital: 'Fredericton', largest: 'Moncton', joined: 1867,
      know: ['The Bay of Fundy, on its coast, has the highest tides in the world.'],
    },
    nl: {
      text: 'Newfoundland and Labrador is made up of the island of Newfoundland and the wild mainland of Labrador, the last province to join Canada.',
      stories: [
        ['Come From Away', 'When the planes hit New York on 11 September 2001 America shut its skies. Thirty-eight airliners had to land at Gander, a town of 10,000 people in Newfoundland, with nearly 7,000 on board. For five days everyone was fed, washed and put up, and nobody was let pay. Bus drivers stopped their strike. A pair who met there got married. It’s now a musical that’s been put on all over the world.'],
      ],
      fits: 'Newfoundland was a country of its own until it ran out of money in 1934, and in 1949 it voted by a whisker to join Canada. Vikings had lived there in about 1000. The Beothuk, the first people, were gone by 1829. For 500 years everyone came for the cod, until in 1992 there weren’t any, and 30,000 people lost their work in a day. The words that people use there came from Ireland and Devon. Labrador, on the mainland, is Inuit and Innu land.',
      capital: 'St. John’s', joined: 1949,
      know: ['Marconi received the first radio signal across the Atlantic here in 1901.', 'Its clocks are half an hour different from its neighbours’.'],
    },
    nt: {
      text: 'The Northwest Territories are a huge territory in the north with only about 45,000 people.',
      stories: [
        ['The mad trapper', 'At the end of 1931 the police came to see a silent man called Albert Johnson in his cabin on the Rat River, about somebody’s traps. He shot one. For 48 days he ran from them, on snowshoes, at –40°C, over mountains that Native people had said couldn’t be crossed in winter. They needed a plane to find him, the first time that was ever done. He was shot on 17 February 1932 and never said a word. Nobody knows who he was.'],
      ],
      fits: 'The Northwest Territories used to be nearly the whole of Canada outside the east, and other provinces were cut out of it until in 1999 it lost its other half, Nunavut. The Dene, the Inuvialuit and the Métis are half its people. Its lawmakers don’t belong to parties, and agree on things. The Mackenzie runs down through it to the Arctic. Diamond mines, now running out, paid for a lot. In 2023 the whole of Yellowknife had to flee a fire. Yukon is to the west.',
      capital: 'Yellowknife', joined: 1870,
      know: ['It has 11 official languages, nine of them Indigenous.', 'Diamonds were found here in 1991.'],
    },
    ns: {
      text: 'Nova Scotia is a long peninsula on the Atlantic, and the island of Cape Breton.',
      stories: [
        ['The Halifax explosion', 'On the morning of 6 December 1917 the Mont-Blanc, a French ship full of explosives for the war, was hit by another in Halifax harbour and caught fire. People came to their windows to watch. Vince Coleman, a railway man, stayed at his key to stop a train. “Guess this will be my last message,” he sent. “Good-bye boys.” It was the biggest bang that people had ever made. About 1,800 were killed, and many more were blinded by glass.'],
      ],
      fits: 'Nova Scotia is Latin for New Scotland, and Gaelic is still spoken on Cape Breton, where the fiddle music’s better than at home. The Mi’kmaq were first, and then the French. Black people who’d fought for the king in America’s war were given bad land there. In 1946 Viola Desmond wouldn’t leave the white seats in a cinema, and she’s on the ten-dollar note. Alexander Graham Bell flew planes from the ice at Baddeck. New Brunswick is joined to it by a thin neck.',
      capital: 'Halifax', joined: 1867,
      know: ['Many of the Titanic’s victims are buried in Halifax.'],
      remember: 'Its name is Latin for New Scotland.',
    },
    nu: {
      text: 'Nunavut is the largest and newest part of Canada, cut out of the Northwest Territories, with only about 40,000 people. Most of them are Inuit.',
      stories: [
        ['The people who got their land', 'In the 1950s the government moved Inuit families 1,200 miles north, to a place with no houses and four months of dark, so that Canada could say that somebody lived there. They’d been told that they could go home after two years, and couldn’t. Out of that anger came leaders such as John Amagoalik. They talked for more than 20 years. On 1 April 1999 the map of Canada was changed, and Nunavut was theirs.'],
      ],
      fits: 'Nunavut is a fifth of Canada, with fewer people than a small town. It has 25 villages, and you fly between them, or go by snowmobile. A cabbage can cost what a dinner does in the south. The Inuit’s ancestors came from Alaska about 1,000 years ago, with dogs and whale harpoons. Their carvings and prints are sold all over the world. Young people there have a hard time. Baffin and Ellesmere are its great islands, and Greenland’s across the water.',
      capital: 'Iqaluit', joined: 1999,
      know: ['No road joins any of its towns to another, or to the rest of Canada.', 'Its name is Inuktitut for our land.'],
    },
    on: {
      text: 'Ontario is the province with the most people, more than a third of all Canadians. Ottawa, the country’s capital, is here too.',
      stories: [
        ['Laura Secord’s walk', 'In June 1813 American officers were eating in Laura Secord’s house at Queenston, and talked of a surprise attack. Her husband was wounded. So she walked about 20 miles, through a swamp and up a cliff, to tell the British. She came at night on a camp of Mohawk warriors, and they took her to the officer. The Americans were caught two days later. She got nothing for it until she was 85, and a chocolate firm now has her name.'],
      ],
      fits: 'Ontario was forest and lakes, and the Huron and Iroquois lived there. British people who’d lost the war with America came in 1784, and it was called Upper Canada. The Underground Railroad brought 30,000 or so escaped slaves. Insulin was found in Toronto in 1921 by Frederick Banting and Charles Best. Toronto has passed Montreal, and half its people were born in other countries. Ottawa was picked as the capital because it was far from the Americans. Quebec is to the east.',
      capital: 'Toronto', joined: 1867,
      know: ['It touches four of the five Great Lakes.', 'It shares Niagara Falls with New York State.'],
    },
    pe: {
      text: 'Prince Edward Island is the smallest province, an island of red soil and potato fields.',
      stories: [
        ['Anne with an e', 'Lucy Maud Montgomery grew up with her stern grandparents on Prince Edward Island. She’d once read of a couple who sent for an orphan boy and were sent a girl. Five publishers said no to her book about it, so she put it in a hat box. In 1908 it came out. Mark Twain said that Anne was the dearest child since Alice. Thousands of people from Japan, where they learn it at school, come every year to see the green gables.'],
      ],
      fits: 'Prince Edward Island is so small that you’re never more than about ten miles from the sea. The British gave it away in a lottery in one day in 1767, to landlords who never came. The men who met there in 1864 to talk about making Canada found every hotel full, as there was a circus. It didn’t join until 1873, when it had gone broke building a railway. An eight-mile bridge has joined it to New Brunswick since 1997. It has red beaches and good oysters.',
      capital: 'Charlottetown', joined: 1873,
    },
    qc: {
      text: 'Quebec is the largest province by area, where most people speak French first.',
      stories: [
        ['The Plains of Abraham', 'On the night of 12 September 1759 General James Wolfe’s men floated down the St Lawrence and climbed a cliff behind Quebec. In the morning there were 4,400 redcoats on the grass. The Marquis de Montcalm came out to fight and didn’t wait. It took about 15 minutes. Wolfe was shot three times and lived just long enough to hear that they’d won. Montcalm died the next day. New France was British, and still speaks French.'],
      ],
      fits: 'Quebec was founded by Samuel de Champlain in 1608. Until the 1960s the Catholic Church ran its schools and hospitals, and then in a few years it all changed, and it’s called the Quiet Revolution. In 1970 some who wanted independence kidnapped and killed a minister. Shops’ signs have to be in French. In the north are the Cree and Inuit, and giant dams. Cirque du Soleil began with stilt walkers in a village by the river. Ontario is to the west.',
      capital: 'Quebec City', largest: 'Montreal', joined: 1867,
      know: ['It makes most of the world’s maple syrup.', 'In 1995 it voted against leaving Canada by about one vote in a hundred.'],
    },
    sk: {
      text: 'Saskatchewan is a prairie province that grows much of the world’s wheat and lentils. It has no sea and no natural borders at all: every side is a line on a map.',
      stories: [
        ['The father of medicare', 'When Tommy Douglas was a boy his leg was going to be cut off, because his parents couldn’t pay for a surgeon. One took him on for nothing, to show his students. He became a boxer, a preacher and, in 1944, premier of Saskatchewan. He promised that nobody should have to be so lucky. When free treatment came in, in July 1962, the doctors went on strike for 23 days. In 2004 Canadians voted him the greatest Canadian.'],
      ],
      fits: 'Saskatchewan’s name is Cree for swift river. Settlers were brought in from Ukraine and all over by posters that didn’t say how cold it was, and in the 1930s the soil blew away. Louis Riel’s Métis fought their last battle at Batoche in 1885. It has the world’s largest supply of potash for fertiliser. The Mounties train at Regina. The land’s so flat, they say, that you can watch your dog run away for three days. Alberta and Manitoba are on either side.',
      capital: 'Regina', largest: 'Saskatoon', joined: 1905,
    },
    yt: {
      text: 'The Yukon is the small territory next to Alaska, with Canada’s highest mountain, Mount Logan.',
      stories: [
        ['Bonanza', 'On 16 August 1896 Keish, or Skookum Jim, his sister Kate, her husband George Carmack and his nephew Charlie were cooking a moose by a creek when they saw gold in the bottom, “thick between the slabs like cheese in a sandwich”. A year later a ship got to Seattle with two tons of it. A hundred thousand people set off for the Klondike. Those who came over the pass had to have a year’s food with them. Most found that all the good land had gone.'],
      ],
      fits: 'Yukon is nearly as big as Spain and has about 46,000 people, two thirds of them in Whitehorse. Dawson, which had 30,000 in 1898, with champagne and opera, has under 2,000. Jack London had scurvy there, and wrote The Call of the Wild. The American army built the Alaska Highway through it in 1942 in eight months. In one bar in Dawson you can have a drink with a real toe in it. Part of it was never under ice, and mammoths keep turning up. Alaska is to the west.',
      capital: 'Whitehorse', joined: 1898,
      know: ['The coldest day ever recorded in North America was here: −63°C in 1947.'],
    },
  },
  'au-states': {
    act: {
      text: 'The Australian Capital Territory is a small territory inside New South Wales that holds the country’s capital.',
      stories: [
        ['A capital on a sheep farm', 'In 1911 Australia held a competition for a new capital, and Walter Burley Griffin and Marion Mahony Griffin, a married couple from Chicago, won it. She drew the plans in gold and silk. It was a sheep farm. They fell out with the officials, and he left in 1920. For years there were jokes about a good sheep farm spoiled. Their lake wasn’t filled until 1964.'],
      ],
      fits: 'The Australian Capital Territory was cut out of New South Wales between the two big cities, as neither would have the other. The Ngunnawal people have lived there for 25,000 years or so. In 1972 four Aboriginal men put up a beach umbrella in front of Parliament and called it an embassy, and it’s still there. The prime minister, Harold Holt, had gone for a swim in the sea in 1967 and never come back. Bushfires came into the suburbs in 2003. It has kangaroos on the lawns.',
      capital: 'Canberra',
      know: ['Canberra was built from nothing because Sydney and Melbourne couldn’t agree on which should be the capital.'],
    },
    nsw: {
      text: 'New South Wales is the state with the most people, on the south-east coast.',
      stories: [
        ['The First Fleet', 'On 26 January 1788 Captain Arthur Phillip put up a flag in Sydney Cove. He’d brought 11 ships from England in eight months, with over 700 convicts, some of them there for stealing a cheese. The Eora people shouted “Warra warra,” go away. They didn’t know how to farm there, and nearly starved. Within 15 months half of the Eora were dead of smallpox. It’s Australia Day to some, and Invasion Day to others.'],
      ],
      fits: 'New South Wales was once the whole eastern half of the country, and the other states were cut out of it. James Cook gave it the name, and nobody knows what he thought was like Wales. John Macarthur bred the merino sheep that made it rich. The harbour bridge opened in 1932, and a man on a horse cut the ribbon with a sword before the premier could. Surfing, wine from the Hunter valley, and the Blue Mountains are close to Sydney. Victoria is to the south.',
      capital: 'Sydney',
      know: ['Australia’s highest mountain, Mount Kosciuszko, is in the south.'],
    },
    nt: {
      text: 'The Northern Territory is desert in the middle and tropics at the top, with only about 1 in 100 of all Australians.',
      stories: [
        ['Pouring sand', 'In 1966 Vincent Lingiari led 200 Gurindji stockmen and their families off a cattle station owned by a British lord, Vestey. They’d been working for salt beef and flour. At first it was about wages, and then it was for their land. They sat down by Wattie Creek for nine years. On 16 August 1975 the prime minister, Gough Whitlam, poured red sand into Lingiari’s hand. Paul Kelly’s song From Little Things Big Things Grow is about it.'],
      ],
      fits: 'The Northern Territory isn’t quite a state, and voted against being one in 1998. Three in ten of its people are Aboriginal, and own about half the land. The telegraph line went right up through it in 1872, and joined Australia to the world. Darwin was bombed in 1942 by the same Japanese planes as Pearl Harbor, and blown down by a cyclone on Christmas morning 1974. In August 1980 a dingo took a baby, Azaria Chamberlain, at Uluru, and her mother was sent to prison for it, wrongly.',
      capital: 'Darwin',
      know: ['Uluru and Kakadu are both here.'],
    },
    qld: {
      text: 'Queensland is in the sunny north-east, with the Great Barrier Reef along its coast.',
      stories: [
        ['Eddie Mabo', 'Eddie Koiki Mabo was a gardener at a university in Townsville. He was talking of his land on Mer, an island in the Torres Strait, when two professors told him that by law it wasn’t his. The British had said that Australia belonged to nobody. He took it to court for ten years. On 3 June 1992 the judges said that it had been his people’s all along. He’d died of cancer five months before.'],
      ],
      fits: 'Queensland was cut out of New South Wales in 1859, and had about seven pence in the bank. Before that Brisbane was a prison for convicts who’d done something else wrong. Its sugar was cut by South Sea Islanders, many of them tricked or kidnapped. Banjo Paterson wrote Waltzing Matilda on a farm there in 1895. The cane toad, brought in from Hawaii in 1935 to eat beetles, ate everything else. The Great Barrier Reef is off its coast, and the rainforest comes down to it.',
      capital: 'Brisbane',
      know: ['Brisbane will hold the Olympics in 2032.', 'The airline Qantas began here in 1920: the Q is for Queensland.'],
    },
    sa: {
      text: 'South Australia is the driest state, in the middle of the south coast.',
      stories: [
        ['The Overland Telegraph', 'John McDouall Stuart, a tiny Scot, tried six times to walk across Australia from the south to the north, and did it in 1862. He was carried home on a stretcher, nearly blind. Ten years later Charles Todd had 36,000 poles put up along his track. On 22 August 1872 the wires were joined and a message from London, which used to take months, got to Adelaide in hours. Alice Springs is named after Todd’s wife.'],
      ],
      fits: 'South Australia was planned in London by Edward Gibbon Wakefield, who thought it up while he was in prison for running off with an heiress. Its free settlers had to buy their land. Germans who wanted to pray in their own way planted vines in the Barossa. In 1894 its women were among the first in the world to vote, and the very first who could stand for parliament. Britain tested atom bombs at Maralinga in the 1950s, where people still lived. Victoria is to the east.',
      capital: 'Adelaide',
      know: ['In the opal town of Coober Pedy many people live underground, out of the heat.'],
    },
    tas: {
      text: 'Tasmania is the island state, about 150 miles south of the mainland.',
      stories: [
        ['Truganini', 'When Truganini was born, in about 1812, there were some thousands of Aboriginal people in Tasmania. Settlers killed her mother, and her sister was stolen. In 1830 over 2,000 men walked over the island in a line to drive the rest into a corner. They caught two. A preacher, George Robinson, got them to go to a small island with promises, and most died there. She was called the last when she died in 1876, but she wasn’t. Thousands are descended from others.'],
      ],
      fits: 'Tasmania was Van Diemen’s Land, and its name was changed in 1856 because people were afraid of it. Convicts who did wrong again were sent to Port Arthur, where the ones in the silent prison wore masks. The sea came in 12,000 years ago and cut it off. Errol Flynn was from Hobart. A gallery there, MONA, is owned by a gambler, and has a machine that makes dung. A fifth of it is wild country. Victoria is over the Bass Strait.',
      capital: 'Hobart',
      know: ['The last known Tasmanian tiger died in Hobart Zoo in 1936.', 'Tasmanian devils live wild only here.'],
    },
    vic: {
      text: 'Victoria is the smallest state on the mainland, in the south-east corner.',
      stories: [
        ['Eureka', 'In 1854 gold diggers at Ballarat were sick of paying for a licence and being chased by police. They burned their papers, put up a fence of logs, and flew a blue flag with a white cross. Peter Lalor, an Irishman, led them. Soldiers came at dawn on Sunday 3 December, and in 15 minutes at least 27 were dead. Lalor lost an arm. No jury would find anyone guilty. A year later they had the vote, and he was in parliament.'],
      ],
      fits: 'Victoria left New South Wales in 1851, and gold was found within weeks. For a time Melbourne was one of the richest cities in the world, and it was the country’s capital until 1927. In 1880 Ned Kelly came out of the mist at Glenrowan in a suit of iron, and was shot in the legs. The first Australian Rules football match was in 1858. On 7 February 2009 bushfires killed 173 people. The twelve apostles, rocks off its coast, were never twelve. Tasmania is to the south.',
      capital: 'Melbourne',
    },
    wa: {
      text: 'Western Australia is the whole western third of the country, and one of the largest states in the world.',
      stories: [
        ['The Catalpa', 'In April 1876 six Irish rebels who were convicts at Fremantle got on an American whaling ship, the Catalpa, that friends had sent half way round the world. A gunboat caught up. The captain, George Anthony, pointed at his flag and said that if they fired on it they’d be firing on America. They let him go. Not long before that the colony, which had begun without convicts, had begged for them, as nobody else would build the roads.'],
      ],
      fits: 'Western Australia is ten times the size of Britain, and most of it’s empty. The British took it in 1829 because they thought that the French would. Noongar people had been there for 45,000 years. Gold at Kalgoorlie brought it into the new Australia, and in 1933 it voted to leave again, and was told that it couldn’t. In 1962 Perth put its lights on at night for the astronaut John Glenn. Quokkas grin for photos on Rottnest Island. South Australia is over the desert.',
      capital: 'Perth',
      know: ['About four people in five live in or near Perth, one of the most isolated big cities anywhere.', 'Most of Australia’s iron ore comes from here.'],
    },
  },
};
