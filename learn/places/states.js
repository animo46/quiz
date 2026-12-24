// What to say about each place in the States and Counties quizzes (quizzes/map/topics/subdivisions.js), by the quiz’s id
// and the place’s code.
//
//   text      a short summary, in our own words
//   places    its main towns and cities
//   capital, and largest if its biggest city is another one
//   joined    the year it became a state or part of the country
//   nickname
//   know      a fact or two worth knowing
//   remember  a way to remember it, if there’s a good one
//
// After a change: npm run check-learn

export const STATES = {
  'england-counties': {
    bedfordshire: {
      text: 'A small, mostly flat county north of London.',
      places: 'Bedford, Luton, Dunstable',
      know: ['John Bunyan was in prison in Bedford when he began The Pilgrim’s Progress.', 'The airship R101 was built here, at Cardington.'],
    },
    berkshire: {
      text: 'A long, narrow county west of London, along the south side of the Thames.',
      places: 'Reading, Slough, Windsor, Bracknell',
      know: ['Windsor Castle is the oldest royal castle still lived in.', 'Reading Festival, Ascot races and Eton College are all here.'],
    },
    bristol: {
      text: 'A city that’s a county of its own, on the River Avon. It grew rich as a port, partly on the slave trade.',
      places: 'Bristol',
      know: ['Brunel’s Clifton Suspension Bridge and his ship the SS Great Britain are here.', 'Banksy and Wallace and Gromit both come from Bristol.'],
    },
    buckinghamshire: {
      text: 'A long county north-west of London, with the Chiltern Hills across the south.',
      places: 'Aylesbury, High Wycombe, Milton Keynes',
      know: ['The codebreakers of Bletchley Park worked in what’s now Milton Keynes.', 'The prime minister’s country house, Chequers, is here.'],
    },
    cambridgeshire: {
      text: 'A flat county in the east, much of it fenland that was drained for farming.',
      places: 'Cambridge, Peterborough, Ely, Huntingdon',
      know: ['Cambridge has the third oldest university in the world still running.', 'Holme Fen, nearly 3 metres below sea level, is the lowest place in Britain.'],
    },
    cheshire: {
      text: 'A county of dairy farms south of Manchester, next to Wales.',
      places: 'Chester, Warrington, Crewe, Macclesfield',
      know: ['Chester has the most complete city walls in Britain.', 'Lewis Carroll, who made up the Cheshire Cat, was born here.'],
    },
    cornwall: {
      text: 'The far south-west tip of England, with sea on three sides.',
      places: 'Truro, Falmouth, Newquay, Penzance',
      know: ['It has a language of its own, Cornish, related to Welsh and Breton.', 'Its tin mines are a World Heritage site.'],
      remember: 'Land’s End is at the end of it.',
    },
    cumbria: {
      text: 'The far north-west of England, taking in the whole of the Lake District.',
      places: 'Carlisle, Kendal, Barrow-in-Furness',
      know: ['It has England’s highest mountain, Scafell Pike, and its largest lake, Windermere.', 'Wordsworth and Beatrix Potter both lived here.'],
    },
    derbyshire: {
      text: 'A county in the middle of England, with much of the Peak District, Britain’s first national park.',
      places: 'Derby, Chesterfield, Buxton, Matlock',
      know: ['Chesterfield’s church has a famously twisted spire.', 'Chatsworth House is here.'],
    },
    devon: {
      text: 'The only county in England with two separate coasts. Dartmoor is in the middle.',
      places: 'Exeter, Plymouth, Torquay, Barnstaple',
      know: ['Agatha Christie was born in Torquay.', 'The Mayflower sailed from Plymouth, and so did the fleet that met the Spanish Armada.'],
      remember: 'On a scone, Devon puts the cream on first and Cornwall the jam.',
    },
    dorset: {
      text: 'A county on the south coast, known for its cliffs and fossils.',
      places: 'Dorchester, Bournemouth, Poole, Weymouth',
      know: ['Thomas Hardy set most of his novels here, and called it Wessex.', 'Mary Anning found her sea monsters at Lyme Regis, on what’s now called the Jurassic Coast.'],
    },
    durham: {
      text: 'A county in the north-east, once ruled by bishops with nearly the powers of a king.',
      places: 'Durham, Darlington, Hartlepool',
      know: ['Durham Cathedral is one of the finest Norman buildings in Europe.', 'The first public steam railway ran from here, in 1825, to Stockton.'],
    },
    'east-riding': {
      text: 'The flat eastern part of Yorkshire, on the North Sea and the Humber.',
      places: 'Beverley, Hull, Bridlington',
      know: ['Its coast is wearing away faster than any other in Europe.', 'The Humber Bridge was the longest suspension bridge in the world when it opened in 1981.'],
      remember: 'Riding is from an old Norse word for a third.',
    },
    'east-sussex': {
      text: 'A county on the south coast, where the chalk hills of the South Downs end in cliffs.',
      places: 'Lewes, Brighton, Hastings, Eastbourne',
      know: ['The Battle of Hastings was fought here in 1066, at the town now called Battle.', 'Beachy Head is the highest chalk cliff in Britain.'],
    },
    essex: {
      text: 'A county north-east of London, from its suburbs to the marshes of the North Sea.',
      places: 'Chelmsford, Colchester, Southend-on-Sea, Basildon',
      know: ['Colchester was the first capital of Roman Britain.', 'Southend has the longest pleasure pier in the world.'],
    },
    gloucestershire: {
      text: 'A county in the west, with the Cotswolds, the Severn valley and the Forest of Dean.',
      places: 'Gloucester, Cheltenham, Stroud',
      know: ['The Cheltenham Gold Cup is run here each March.', 'People chase a cheese down Cooper’s Hill every spring.'],
    },
    'greater-london': {
      text: 'The capital: 32 boroughs and the City of London, with about 9 million people.',
      places: 'London, Croydon, Harrow, Bromley',
      know: ['The City, the square mile in the middle, is really a county of its own.', 'It has been the capital’s official area only since 1965.'],
    },
    'greater-manchester': {
      text: 'Ten boroughs in the north-west, round the city that was the first great factory town.',
      places: 'Manchester, Salford, Bolton, Stockport, Wigan',
      know: ['The first railway between cities joined Manchester to Liverpool in 1830.', 'The atom was first split here, by Ernest Rutherford.'],
    },
    hampshire: {
      text: 'A large county on the south coast, with the New Forest in its south-west.',
      places: 'Winchester, Southampton, Portsmouth, Basingstoke',
      know: ['Jane Austen was born here and is buried in Winchester Cathedral.', 'The Titanic left from Southampton, and Nelson’s Victory is in Portsmouth.'],
    },
    herefordshire: {
      text: 'A quiet county of orchards and farms on the Welsh border.',
      places: 'Hereford, Leominster, Ross-on-Wye',
      know: ['Its white-faced cattle are farmed all over the world.', 'Hereford Cathedral has the largest medieval map of the world still in existence.'],
    },
    hertfordshire: {
      text: 'A county just north of London, with several planned new towns.',
      places: 'Hertford, Watford, St Albans, Stevenage',
      know: ['Letchworth was the world’s first garden city.', 'The Harry Potter films were made at Leavesden, near Watford.'],
    },
    'isle-of-wight': {
      text: 'An island county off the south coast, about 23 miles across.',
      places: 'Newport, Ryde, Cowes',
      know: ['Queen Victoria died at Osborne, her house here.', 'Cowes Week is one of the oldest regattas in the world.'],
    },
    kent: {
      text: 'The south-east corner of England, only about 21 miles from France. It’s called the Garden of England.',
      places: 'Maidstone, Canterbury, Dover, Margate',
      know: ['Canterbury is where Thomas Becket was murdered, and where Chaucer’s pilgrims were going.', 'The Channel Tunnel comes up near Folkestone.'],
    },
    lancashire: {
      text: 'A county in the north-west, once the centre of the world’s cotton trade.',
      places: 'Preston, Lancaster, Blackpool, Blackburn, Burnley',
      know: ['The Red Rose of Lancaster fought the White Rose of York in the Wars of the Roses.', 'Blackpool Tower was inspired by the Eiffel Tower.'],
    },
    leicestershire: {
      text: 'A county right in the middle of England.',
      places: 'Leicester, Loughborough, Melton Mowbray',
      know: ['Richard III’s skeleton was found under a Leicester car park in 2012.', 'Melton Mowbray is the home of the pork pie.'],
    },
    lincolnshire: {
      text: 'A big, flat farming county on the east coast.',
      places: 'Lincoln, Grimsby, Scunthorpe, Boston',
      know: ['Isaac Newton was born here, and Margaret Thatcher too, in Grantham.', 'The Pilgrim Fathers’ American city of Boston is named after the town here.'],
    },
    merseyside: {
      text: 'Five boroughs round the mouth of the Mersey, and the great port of Liverpool.',
      places: 'Liverpool, Birkenhead, St Helens, Southport',
      know: ['The Beatles are from here.', 'The Grand National is run at Aintree.'],
    },
    norfolk: {
      text: 'A large, low county that bulges into the North Sea.',
      places: 'Norwich, King’s Lynn, Great Yarmouth',
      know: ['The Broads, its shallow lakes, are really flooded pits where people dug peat in the Middle Ages.', 'Nelson was born here.'],
    },
    'north-yorkshire': {
      text: 'The largest county in England, with two national parks: the Yorkshire Dales and the North York Moors.',
      places: 'York, Middlesbrough, Harrogate, Scarborough',
      know: ['York was a capital for both Romans and Vikings.', 'Dracula comes ashore at Whitby.'],
    },
    northamptonshire: {
      text: 'A long county in the East Midlands, known for making shoes.',
      places: 'Northampton, Kettering, Corby',
      know: ['The British Grand Prix is held at Silverstone, on its border.', 'Mary, Queen of Scots was beheaded here, at Fotheringhay.'],
    },
    northumberland: {
      text: 'The northernmost county in England, and the one with the fewest people for its size.',
      places: 'Morpeth, Alnwick, Berwick-upon-Tweed',
      know: ['The best part of Hadrian’s Wall crosses it.', 'Vikings first raided England in force at Lindisfarne, in 793.'],
      remember: 'North of the Humber is what its name means.',
    },
    nottinghamshire: {
      text: 'A county in the East Midlands, home of Robin Hood and Sherwood Forest.',
      places: 'Nottingham, Mansfield, Newark-on-Trent',
      know: ['D. H. Lawrence and Lord Byron both lived here.', 'Boots the chemist began in Nottingham.'],
    },
    oxfordshire: {
      text: 'A county on the upper Thames, on the edge of the Cotswolds.',
      places: 'Oxford, Banbury, Abingdon',
      know: ['Oxford has the oldest university in the English-speaking world.', 'Winston Churchill was born at Blenheim Palace.'],
    },
    rutland: {
      text: 'The smallest historic county in England, only about 18 miles from end to end.',
      places: 'Oakham, Uppingham',
      know: ['Its reservoir, Rutland Water, is one of the largest in England.', 'Its motto is Multum in Parvo: much in little.'],
    },
    shropshire: {
      text: 'A county of hills and farms on the Welsh border.',
      places: 'Shrewsbury, Telford, Oswestry, Ludlow',
      know: ['Ironbridge, called the birthplace of the Industrial Revolution, is here.', 'Charles Darwin was born in Shrewsbury.'],
    },
    somerset: {
      text: 'A county in the south-west with low, wet plains called the Levels.',
      places: 'Taunton, Bath, Weston-super-Mare, Yeovil',
      know: ['Cheddar cheese is named after a village here, and cider is its best known drink.', 'Glastonbury Festival is held at Pilton.'],
    },
    'south-yorkshire': {
      text: 'Four boroughs built on coal and steel.',
      places: 'Sheffield, Doncaster, Rotherham, Barnsley',
      know: ['Stainless steel was invented in Sheffield in 1913.', 'Sheffield also has the oldest football club in the world.'],
    },
    staffordshire: {
      text: 'A county in the West Midlands known for pottery and beer.',
      places: 'Stafford, Stoke-on-Trent, Burton upon Trent, Lichfield',
      know: ['Wedgwood and Spode began in the towns that are now Stoke-on-Trent.', 'The largest hoard of Anglo-Saxon gold was found here in 2009.'],
    },
    suffolk: {
      text: 'A county on the east coast, with Britain’s most easterly point at Lowestoft.',
      places: 'Ipswich, Bury St Edmunds, Lowestoft',
      know: ['John Constable’s The Hay Wain shows the River Stour here.', 'A king’s ship full of treasure was dug up at Sutton Hoo in 1939.'],
      remember: 'South folk, below Norfolk’s north folk.',
    },
    surrey: {
      text: 'A wooded, well-off county south-west of London.',
      places: 'Guildford, Woking, Epsom',
      know: ['The Derby is run at Epsom.', 'Magna Carta was agreed at Runnymede in 1215.'],
    },
    'tyne-and-wear': {
      text: 'Five boroughs on two rivers in the north-east, built on coal and ships.',
      places: 'Newcastle upon Tyne, Sunderland, Gateshead, South Shields',
      know: ['The Gateshead Millennium Bridge tilts to let ships through.', 'The Angel of the North stands beside the main road in.'],
    },
    warwickshire: {
      text: 'A county in the middle of England, and Shakespeare’s home.',
      places: 'Warwick, Stratford-upon-Avon, Rugby, Nuneaton',
      know: ['Rugby was named after the school here where, in the story, a boy picked up the ball and ran.'],
    },
    'west-midlands': {
      text: 'Seven boroughs, and the city with more people than any other in Britain except London.',
      places: 'Birmingham, Coventry, Wolverhampton, Solihull',
      know: ['Birmingham is said to have more miles of canal than Venice.', 'Lady Godiva rode through Coventry.'],
      remember: 'The county is only the middle of a bigger region, also called the West Midlands.',
    },
    'west-sussex': {
      text: 'A county on the south coast, crossed by the South Downs.',
      places: 'Chichester, Crawley, Worthing, Horsham',
      know: ['Gatwick Airport is here.', 'The Goodwood races and festival of old cars are held near Chichester.'],
    },
    'west-yorkshire': {
      text: 'Five boroughs that grew rich on wool.',
      places: 'Leeds, Bradford, Wakefield, Huddersfield, Halifax',
      know: ['The Brontë sisters lived at Haworth.', 'Rugby league was founded in Huddersfield in 1895.'],
    },
    wiltshire: {
      text: 'A county of chalk downs in the south-west, with more ancient stones than anywhere else in England.',
      places: 'Trowbridge, Salisbury, Swindon, Chippenham',
      know: ['Stonehenge and Avebury are both here.', 'Salisbury Cathedral has the tallest spire in Britain.'],
    },
    worcestershire: {
      text: 'A county of fruit farms in the West Midlands, beside the Malvern Hills.',
      places: 'Worcester, Redditch, Kidderminster, Malvern',
      know: ['Worcestershire sauce has been made here since 1837.', 'Edward Elgar was born here.'],
    },
  },
  'scotland-council-areas': {
    aberdeen: {
      text: 'Scotland’s third city, a port on the North Sea built of silvery grey granite.',
      places: 'Aberdeen',
      know: ['It has been the centre of Britain’s oil industry since the 1970s.'],
    },
    aberdeenshire: {
      text: 'The large area round Aberdeen, but not the city itself.',
      places: 'Peterhead, Fraserburgh, Inverurie, Stonehaven',
      know: ['Balmoral, the royal family’s Scottish home, is here.', 'It has more castles for its size than anywhere else in Britain.'],
    },
    angus: {
      text: 'A farming area on the east coast, between Dundee and Aberdeenshire.',
      places: 'Forfar, Arbroath, Montrose',
      know: ['Scottish nobles declared their independence at Arbroath in 1320.', 'Aberdeen Angus cattle are partly named after it.'],
    },
    'argyll-and-bute': {
      text: 'A ragged stretch of the west coast with islands such as Mull, Islay, Jura and Iona.',
      places: 'Lochgilphead, Dunoon, Oban, Helensburgh',
      know: ['George Orwell wrote Nineteen Eighty-Four on Jura.', 'St Columba brought Christianity to Iona in 563.'],
    },
    clackmannanshire: {
      text: 'The smallest council area on the Scottish mainland, at the head of the Firth of Forth.',
      places: 'Alloa',
      know: ['It’s nicknamed the Wee County.'],
    },
    'dumfries-and-galloway': {
      text: 'The south-west corner of Scotland.',
      places: 'Dumfries, Stranraer, Annan',
      know: ['Runaway couples from England came to marry at Gretna Green, just over the border.', 'Robert Burns spent his last years in Dumfries.'],
    },
    dundee: {
      text: 'A city on the Firth of Tay, once known for jute, jam and journalism.',
      places: 'Dundee',
      know: ['The Beano and The Dandy were made here, and so was the first Grand Theft Auto.', 'Captain Scott’s ship Discovery was built here.'],
    },
    'east-ayrshire': {
      text: 'An inland area south-west of Glasgow.',
      places: 'Kilmarnock, Cumnock',
      know: ['Robert Burns’s first book of poems was printed at Kilmarnock in 1786.', 'Johnnie Walker whisky began there too.'],
    },
    'east-dunbartonshire': {
      text: 'A mostly suburban area just north of Glasgow.',
      places: 'Kirkintilloch, Bearsden, Milngavie',
      know: ['The West Highland Way, a walk of 96 miles to Fort William, starts at Milngavie.'],
      remember: 'Milngavie is said mull-GUY.',
    },
    'east-lothian': {
      text: 'A farming area on the coast east of Edinburgh, known for its golf courses.',
      places: 'Haddington, Musselburgh, North Berwick, Dunbar',
      know: ['John Muir, who helped to found America’s national parks, was born in Dunbar.', 'The Bass Rock has the largest colony of gannets in the world.'],
    },
    'east-renfrewshire': {
      text: 'A mostly suburban area just south of Glasgow.',
      places: 'Giffnock, Newton Mearns, Barrhead',
      know: ['The largest wind farm in Britain on land, Whitelee, is partly here.'],
    },
    edinburgh: {
      text: 'Scotland’s capital, on the Firth of Forth, with a castle on a volcanic rock.',
      places: 'Edinburgh',
      know: ['Its festival every August is the largest arts festival in the world.', 'The Scottish Parliament has met here again since 1999.'],
    },
    falkirk: {
      text: 'An area between Edinburgh and Glasgow, where two canals meet.',
      places: 'Falkirk, Grangemouth, Bo’ness',
      know: ['The Falkirk Wheel is the only rotating boat lift in the world.', 'The Kelpies are two horses’ heads 30 metres high.'],
    },
    fife: {
      text: 'A peninsula between the Forth and the Tay, once a kingdom of the Picts.',
      places: 'Glenrothes, Dunfermline, Kirkcaldy, St Andrews',
      know: ['St Andrews is the home of golf, and has Scotland’s oldest university.', 'Adam Smith was born in Kirkcaldy.'],
    },
    glasgow: {
      text: 'Scotland’s largest city, on the River Clyde, which once built about a fifth of the world’s ships.',
      places: 'Glasgow',
      know: ['Charles Rennie Mackintosh designed its best known buildings.', 'Its underground railway, opened in 1896, is the third oldest in the world.'],
    },
    highland: {
      text: 'The largest council area in the United Kingdom, bigger than the whole of Wales, with few people.',
      places: 'Inverness, Fort William, Wick, Thurso',
      know: ['It has both Ben Nevis, Britain’s highest mountain, and Loch Ness.'],
    },
    inverclyde: {
      text: 'A small area on the south side of the Clyde, where the river meets the sea.',
      places: 'Greenock, Gourock, Port Glasgow',
      know: ['James Watt, who improved the steam engine, was born in Greenock.'],
    },
    midlothian: {
      text: 'The area just south of Edinburgh.',
      places: 'Dalkeith, Penicuik, Bonnyrigg',
      know: ['Dolly the sheep, the first mammal cloned from an adult, was born at the Roslin Institute in 1996.', 'Rosslyn Chapel is in The Da Vinci Code.'],
    },
    moray: {
      text: 'An area on the north-east coast, reaching inland to the Cairngorms.',
      places: 'Elgin, Forres, Buckie',
      know: ['About half of Scotland’s malt whisky distilleries are here, mostly on Speyside.', 'Macbeth was a real king, and came from these parts.'],
    },
    'western-isles': {
      text: 'A chain of islands off the north-west coast, also called the Outer Hebrides or Western Isles. More people speak Gaelic here than anywhere else.',
      places: 'Stornoway',
      know: ['Harris Tweed has to be woven here by hand, in the weavers’ homes.', 'The Callanish stones are older than Stonehenge.'],
    },
    'north-ayrshire': {
      text: 'An area on the Firth of Clyde that includes the islands of Arran and the Cumbraes.',
      places: 'Irvine, Largs, Kilwinning',
      know: ['The Scots beat back the Vikings at Largs in 1263.', 'Arran is called Scotland in miniature.'],
    },
    'north-lanarkshire': {
      text: 'Old steel and coal towns east of Glasgow.',
      places: 'Motherwell, Airdrie, Coatbridge, Cumbernauld',
      know: ['The Ravenscraig steelworks here was one of the largest in Europe until it closed in 1992.'],
    },
    orkney: {
      text: 'About 70 islands off the north coast, around 20 of them lived on.',
      places: 'Kirkwall, Stromness',
      know: ['Skara Brae, a stone village about 5,000 years old, came to light after a storm in 1850.', 'The German fleet was sunk by its own crews in Scapa Flow in 1919.'],
      remember: 'Orkney is the nearer group, and Shetland the further one.',
    },
    'perth-and-kinross': {
      text: 'A large area in the middle of Scotland, between the Highlands and the Lowlands.',
      places: 'Perth, Crieff, Pitlochry',
      know: ['Scottish kings were crowned at Scone, on the Stone of Destiny.', 'The Gleneagles golf courses are here.'],
    },
    renfrewshire: {
      text: 'An area just west of Glasgow, with the city’s airport.',
      places: 'Paisley, Johnstone, Renfrew',
      know: ['The Paisley pattern, copied from Indian shawls, took its name from the town that wove it.'],
    },
    'scottish-borders': {
      text: 'The hills and valleys along the Tweed, next to England.',
      places: 'Hawick, Galashiels, Peebles, Kelso',
      know: ['Four great abbeys here, at Melrose, Kelso, Jedburgh and Dryburgh, were wrecked in wars with England.', 'Rugby sevens was invented at Melrose in 1883.'],
    },
    shetland: {
      text: 'Islands about halfway between Scotland and Norway, and the northernmost part of the United Kingdom.',
      places: 'Lerwick',
      know: ['Every January its people burn a Viking ship, in a festival called Up Helly Aa.', 'Shetland ponies come from here.'],
      remember: 'Maps often put it in a box, because it’s so far north.',
    },
    'south-ayrshire': {
      text: 'An area on the coast south-west of Glasgow.',
      places: 'Ayr, Prestwick, Troon',
      know: ['Robert Burns was born at Alloway, near Ayr.', 'The first Open golf championship was played at Prestwick in 1860.'],
    },
    'south-lanarkshire': {
      text: 'An area south-east of Glasgow, reaching up to the source of the Clyde.',
      places: 'Hamilton, East Kilbride, Lanark',
      know: ['New Lanark, a model village for cotton workers, is a World Heritage site.'],
    },
    stirling: {
      text: 'A large area with a small city, long said to be the key to Scotland.',
      places: 'Stirling, Dunblane, Callander',
      know: ['William Wallace won at Stirling Bridge in 1297, and Robert the Bruce at Bannockburn in 1314.'],
    },
    'west-dunbartonshire': {
      text: 'A small area between the Clyde and Loch Lomond.',
      places: 'Dumbarton, Clydebank, Alexandria',
      know: ['The liners Queen Mary and Queen Elizabeth were built at Clydebank.'],
    },
    'west-lothian': {
      text: 'An area just west of Edinburgh.',
      places: 'Livingston, Bathgate, Linlithgow',
      know: ['Mary, Queen of Scots was born in Linlithgow Palace in 1542.', 'The West Lothian question asks why Scottish MPs can vote on matters that only affect England.'],
    },
  },
  'wales-counties': {
    clwyd: {
      text: 'The north-east of Wales.',
      places: 'Wrexham, Rhyl, Llandudno, Mold',
      know: ['The Pontcysyllte Aqueduct carries canal boats 38 metres above the River Dee.', 'Llangollen has held an international music festival every summer since 1947.'],
    },
    dyfed: {
      text: 'The south-west of Wales, taking in Pembrokeshire, Carmarthenshire and Ceredigion.',
      places: 'Carmarthen, Llanelli, Aberystwyth, Haverfordwest',
      know: ['St Davids, with fewer than 2,000 people, is Britain’s smallest city.', 'Pembrokeshire’s coast is the only national park in Britain that’s mostly coast.'],
      remember: 'It was named after a kingdom of the Middle Ages, also called Dyfed.',
    },
    gwent: {
      text: 'The south-east corner of Wales, next to England.',
      places: 'Newport, Cwmbran, Caerphilly, Ebbw Vale',
      know: ['The Romans had a great fortress at Caerleon, and its amphitheatre is still there.', 'Caerphilly has the largest castle in Wales, and gave its name to a cheese.'],
    },
    gwynedd: {
      text: 'The north-west of Wales, with Snowdonia and the island of Anglesey. More people speak Welsh here than anywhere else.',
      places: 'Caernarfon, Bangor, Holyhead, Porthmadog',
      know: ['Yr Wyddfa, or Snowdon, is the highest mountain in Wales.', 'Charles became Prince of Wales in a ceremony at Caernarfon Castle in 1969.'],
    },
    'mid-glamorgan': {
      text: 'The South Wales Valleys, once full of coal mines and ironworks.',
      places: 'Bridgend, Merthyr Tydfil, Pontypridd, Aberdare',
      know: ['Tom Jones comes from Pontypridd.', 'A coal tip slid on to the school at Aberfan in 1966 and killed 144 people.'],
    },
    powys: {
      text: 'The largest county in Wales, and the emptiest: hills and sheep down the whole border with England.',
      places: 'Llandrindod Wells, Newtown, Brecon, Welshpool',
      know: ['Hay-on-Wye is known for its second-hand bookshops and its book festival.', 'Pen y Fan is the highest mountain in south Wales.'],
    },
    'south-glamorgan': {
      text: 'The smallest of the eight, but with the most people for its size, because the capital is in it.',
      places: 'Cardiff, Barry, Penarth',
      know: ['Cardiff was once the largest coal port in the world, and became the capital only in 1955.', 'Barry Island is where Gavin and Stacey is set.'],
    },
    'west-glamorgan': {
      text: 'The coast and valleys round Swansea.',
      places: 'Swansea, Neath, Port Talbot',
      know: ['Dylan Thomas was born in Swansea.', 'The Gower peninsula was the first place in Britain to be named an Area of Outstanding Natural Beauty, in 1956.'],
    },
  },
  'ni-counties': {
    antrim: {
      text: 'The north-east corner of Ireland, facing Scotland across a narrow sea.',
      places: 'Belfast, Lisburn, Ballymena, Antrim',
      know: ['The Giant’s Causeway is on its coast.', 'Bushmills has one of the oldest licensed whiskey distilleries in the world.'],
      remember: 'FAT LAD gives you the six: Fermanagh, Armagh, Tyrone, Londonderry, Antrim, Down.',
    },
    armagh: {
      text: 'The smallest of the six, known for its apples.',
      places: 'Armagh, Lurgan, Portadown',
      know: ['St Patrick is said to have founded his main church in Armagh, and the city now has two cathedrals named after him.'],
      remember: 'FAT LAD gives you the six: Fermanagh, Armagh, Tyrone, Londonderry, Antrim, Down.',
    },
    down: {
      text: 'The south-east of Northern Ireland, with the Mourne Mountains by the sea.',
      places: 'Downpatrick, Bangor, Newry, Newtownards',
      know: ['The Mournes helped to inspire C. S. Lewis’s Narnia.', 'St Patrick is said to be buried at Downpatrick.'],
      remember: 'FAT LAD gives you the six: Fermanagh, Armagh, Tyrone, Londonderry, Antrim, Down.',
    },
    fermanagh: {
      text: 'The far west of Northern Ireland, about a third of it covered by lakes.',
      places: 'Enniskillen',
      know: ['Lough Erne runs almost the whole length of it.', 'It has no city and only one large town.'],
      remember: 'FAT LAD gives you the six: Fermanagh, Armagh, Tyrone, Londonderry, Antrim, Down.',
    },
    londonderry: {
      text: 'The north coast, and the city that some call Derry and some Londonderry.',
      places: 'Derry, Coleraine, Limavady, Magherafelt',
      know: ['Derry’s 17th century walls are still complete.', 'Seamus Heaney grew up in the county, at Bellaghy.'],
      remember: 'FAT LAD gives you the six: Fermanagh, Armagh, Tyrone, Londonderry, Antrim, Down.',
    },
    tyrone: {
      text: 'The largest of the six, inland and hilly.',
      places: 'Omagh, Strabane, Dungannon, Cookstown',
      know: ['Its name means the land of Eoghan, an Irish king of the 5th century.', 'The Sperrin Mountains run across the north of it.'],
      remember: 'FAT LAD gives you the six: Fermanagh, Armagh, Tyrone, Londonderry, Antrim, Down.',
    },
  },
  'de-states': {
    bw: {
      text: 'The south-west corner of Germany, with the Black Forest and Lake Constance.',
      capital: 'Stuttgart',
      know: ['Mercedes-Benz and Porsche both come from Stuttgart.', 'Albert Einstein was born in Ulm.'],
      remember: 'The two halves of its name were separate until 1952.',
    },
    by: {
      text: 'The largest state by area, in the south-east, with the German Alps.',
      capital: 'Munich',
      know: ['Oktoberfest is held in Munich every year.', 'Ludwig II’s castle of Neuschwanstein was the model for Disney’s.'],
    },
    be: {
      text: 'The capital, and a state on its own, with more people than any other city in the European Union.',
      capital: 'Berlin',
      know: ['A wall divided it from 1961 to 1989.', 'It’s completely surrounded by Brandenburg.'],
    },
    bb: {
      text: 'The flat, wooded state all the way round Berlin, with more than 3,000 lakes.',
      capital: 'Potsdam',
      know: ['Frederick the Great built his palace of Sanssouci at Potsdam.', 'Truman, Stalin and Churchill met there in July 1945.'],
    },
    hb: {
      text: 'The smallest state: just the city of Bremen and its port, Bremerhaven, 30 miles or so down the river.',
      capital: 'Bremen',
      know: ['The four animals of Grimms’ tale set out to be musicians in Bremen.', 'More than 7 million people left for America from Bremerhaven.'],
    },
    hh: {
      text: 'Germany’s second city and largest port, about 65 miles up the Elbe from the sea.',
      capital: 'Hamburg',
      know: ['The Beatles played in its clubs for months before they were famous.', 'It’s said to have more bridges than Venice, Amsterdam and London together.'],
    },
    he: {
      text: 'A hilly, wooded state in the middle of the country.',
      capital: 'Wiesbaden', largest: 'Frankfurt',
      know: ['Frankfurt is the home of the European Central Bank.', 'The Brothers Grimm were born here, at Hanau.'],
    },
    ni: {
      text: 'The second largest state by area, from the North Sea to the Harz mountains.',
      capital: 'Hanover',
      know: ['British kings from George I to William IV ruled Hanover too.', 'Volkswagen is at Wolfsburg.'],
      remember: 'Lower means nearer the sea, not further down the map.',
    },
    mv: {
      text: 'The north-east, with a long Baltic coast and more than 1,000 lakes. It has fewer people for its size than any other state.',
      capital: 'Schwerin', largest: 'Rostock',
      know: ['Rügen, Germany’s largest island, with white chalk cliffs, is here.'],
    },
    nw: {
      text: 'The state with the most people, about 18 million, in the west.',
      capital: 'Düsseldorf', largest: 'Cologne',
      know: ['The Ruhr, its line of coal and steel towns, was the workshop of Germany.', 'Beethoven was born in Bonn, which was the capital of West Germany.'],
    },
    rp: {
      text: 'A state of castles and vineyards along the Rhine and the Moselle.',
      capital: 'Mainz',
      know: ['Gutenberg printed his Bible in Mainz in the 1450s.', 'Karl Marx was born in Trier.'],
    },
    sl: {
      text: 'A small state on the French border, once full of coal mines.',
      capital: 'Saarbrücken',
      know: ['France ran it for years after each world war, and it even had its own team at the 1952 Olympics.'],
    },
    sn: {
      text: 'A state in the east, next to Czechia and Poland.',
      capital: 'Dresden', largest: 'Leipzig',
      know: ['Bach worked in Leipzig for 27 years.', 'The protests that helped to bring down the Berlin Wall began in Leipzig in 1989.', 'The first true porcelain in Europe was made here, at Meissen.'],
    },
    st: {
      text: 'A state in the east, on the Elbe.',
      capital: 'Magdeburg', largest: 'Halle',
      know: ['Martin Luther began the Reformation at Wittenberg in 1517.', 'The Bauhaus school of design was at Dessau.'],
    },
    sh: {
      text: 'The northernmost state, between two seas and next to Denmark.',
      capital: 'Kiel',
      know: ['The Kiel Canal, across it, is one of the busiest in the world.', 'Lübeck, a great trading port of the Middle Ages, is known for marzipan.'],
    },
    th: {
      text: 'A green, wooded state right in the middle of Germany.',
      capital: 'Erfurt',
      know: ['Goethe and Schiller both lived in Weimar, and the republic of the 1920s was named after it.', 'Bach was born in Eisenach.'],
    },
  },
  'us-states': {
    al: {
      text: 'A state in the Deep South, from the end of the Appalachians to the Gulf coast.',
      capital: 'Montgomery', largest: 'Huntsville', joined: 1819, nickname: 'Yellowhammer State',
      know: ['Rosa Parks refused to give up her seat on a Montgomery bus in 1955.', 'The rockets that went to the Moon were designed at Huntsville.'],
    },
    ak: {
      text: 'By far the largest state, cut off from the rest by Canada.',
      capital: 'Juneau', largest: 'Anchorage', joined: 1959, nickname: 'The Last Frontier',
      know: ['The United States bought it from Russia in 1867 for $7.2 million.', 'No road goes to its capital.'],
    },
    az: {
      text: 'Desert, canyons and giant cactuses in the south-west.',
      capital: 'Phoenix', joined: 1912, nickname: 'Grand Canyon State',
      know: ['London Bridge was sold in 1968 and rebuilt here, at Lake Havasu City.'],
    },
    ar: {
      text: 'A state of forests, hills and hot springs west of the Mississippi.',
      capital: 'Little Rock', joined: 1836, nickname: 'The Natural State',
      know: ['Bill Clinton was governor here before he was president.', 'Soldiers had to guard nine black pupils on their way into school in Little Rock in 1957.'],
      remember: 'It’s said AR-kan-saw.',
    },
    ca: {
      text: 'The state with the most people, about 39 million, down the Pacific coast.',
      capital: 'Sacramento', largest: 'Los Angeles', joined: 1850, nickname: 'Golden State',
      know: ['It has both the highest and the lowest points in the main part of the country, less than 100 miles apart.', 'Hollywood and Silicon Valley are both here.'],
    },
    co: {
      text: 'High plains in the east and the Rocky Mountains in the west. It’s the highest state on average.',
      capital: 'Denver', joined: 1876, nickname: 'Centennial State',
      know: ['Denver is called the Mile High City, and a step of its capitol is exactly a mile above the sea.'],
      remember: 'It joined 100 years after independence, hence the nickname.',
    },
    ct: {
      text: 'A small state in New England, between New York and Boston.',
      capital: 'Hartford', largest: 'Bridgeport', joined: 1788, nickname: 'Constitution State',
      know: ['Yale University is here, at New Haven.', 'Hartford has long been the home of big insurance companies.'],
    },
    de: {
      text: 'A tiny state on the east coast, only about 100 miles long.',
      capital: 'Dover', largest: 'Wilmington', joined: 1787, nickname: 'First State',
      know: ['It was the first to approve the Constitution.', 'More than half the biggest American companies are registered here, because of its business laws.'],
    },
    fl: {
      text: 'A long, flat, warm peninsula between the Atlantic and the Gulf of Mexico.',
      capital: 'Tallahassee', largest: 'Jacksonville', joined: 1845, nickname: 'Sunshine State',
      know: ['Disney World and Cape Canaveral, where the Moon rockets left from, are both here.', 'The United States took it over from Spain in 1821.'],
    },
    ga: {
      text: 'A big state in the South, named after George II.',
      capital: 'Atlanta', joined: 1788, nickname: 'Peach State',
      know: ['Martin Luther King was born in Atlanta, and Jimmy Carter in Plains.', 'Coca-Cola was invented in Atlanta in 1886.'],
    },
    hi: {
      text: 'A chain of volcanic islands in the middle of the Pacific, and the last state to join.',
      capital: 'Honolulu', joined: 1959, nickname: 'Aloha State',
      know: ['It had kings and queens of its own until 1893.', 'Barack Obama was born in Honolulu.', 'Surfing comes from here.'],
    },
    id: {
      text: 'A mountainous state in the north-west that grows about a third of the country’s potatoes.',
      capital: 'Boise', joined: 1890, nickname: 'Gem State',
      know: ['Shoshone Falls here is higher than Niagara.'],
    },
    il: {
      text: 'A farming state beside Lake Michigan, with the third largest city in the country.',
      capital: 'Springfield', largest: 'Chicago', joined: 1818, nickname: 'Prairie State',
      know: ['The first skyscraper was built in Chicago, in 1885.', 'Abraham Lincoln lived in Springfield.'],
    },
    in: {
      text: 'A state in the Midwest between Lake Michigan and the Ohio River.',
      capital: 'Indianapolis', joined: 1816, nickname: 'Hoosier State',
      know: ['The Indianapolis 500 is one of the most famous motor races in the world.'],
      remember: 'Nobody knows for certain what a Hoosier is.',
    },
    ia: {
      text: 'Farmland between two great rivers, the Mississippi and the Missouri. It grows more maize than any other state.',
      capital: 'Des Moines', joined: 1846, nickname: 'Hawkeye State',
      know: ['For decades it held the first vote in the race for president.'],
    },
    ks: {
      text: 'Flat, windy wheat country right in the middle of the main 48 states.',
      capital: 'Topeka', largest: 'Wichita', joined: 1861, nickname: 'Sunflower State',
      know: ['Dorothy is carried off from here to Oz.', 'Fights over slavery here before the Civil War gave it the name Bleeding Kansas.'],
      remember: 'Kansas City, the big one, is in Missouri.',
    },
    ky: {
      text: 'A state between the Appalachians and the Mississippi, known for horses and bourbon.',
      capital: 'Frankfort', largest: 'Louisville', joined: 1792, nickname: 'Bluegrass State',
      know: ['The Kentucky Derby has been run in Louisville since 1875.', 'Kentucky Fried Chicken really did start here.'],
    },
    la: {
      text: 'A swampy state at the mouth of the Mississippi with strong French roots.',
      capital: 'Baton Rouge', largest: 'New Orleans', joined: 1812, nickname: 'Pelican State',
      know: ['Jazz began in New Orleans.', 'It has parishes instead of counties.', 'It’s named after Louis XIV.'],
    },
    me: {
      text: 'The north-east corner of the country, wooded and rocky. It catches most of America’s lobsters.',
      capital: 'Augusta', largest: 'Portland', joined: 1820, nickname: 'Pine Tree State',
      know: ['It’s the only state that touches just one other.', 'Stephen King sets most of his stories here.'],
    },
    md: {
      text: 'A small, oddly shaped state wrapped round Chesapeake Bay.',
      capital: 'Annapolis', largest: 'Baltimore', joined: 1788, nickname: 'Old Line State',
      know: ['The national anthem was written about an attack on Baltimore in 1814.', 'It gave the land for Washington, D.C.'],
    },
    ma: {
      text: 'The heart of New England, where the Pilgrims landed in 1620.',
      capital: 'Boston', joined: 1788, nickname: 'Bay State',
      know: ['Rebels threw tea into Boston Harbour in 1773.', 'Harvard, the country’s oldest university, is here.', 'Basketball was invented at Springfield in 1891.'],
    },
    mi: {
      text: 'Two peninsulas between four of the Great Lakes, joined by a long bridge.',
      capital: 'Lansing', largest: 'Detroit', joined: 1837, nickname: 'Great Lakes State',
      know: ['Detroit is the home of Ford and General Motors, and of Motown records.'],
      remember: 'The lower part is shaped like a mitten.',
    },
    mn: {
      text: 'A cold northern state where the Mississippi begins.',
      capital: 'St. Paul', largest: 'Minneapolis', joined: 1858, nickname: 'Land of 10,000 Lakes',
      know: ['Bob Dylan and Prince were both born here.', 'Many of its first farmers came from Sweden and Norway.'],
    },
    ms: {
      text: 'A Deep South state along the river it’s named after.',
      capital: 'Jackson', joined: 1817, nickname: 'Magnolia State',
      know: ['The blues grew up in its cotton fields.', 'Elvis Presley was born at Tupelo.'],
    },
    mo: {
      text: 'A state in the middle of the country where the Missouri meets the Mississippi.',
      capital: 'Jefferson City', largest: 'Kansas City', joined: 1821, nickname: 'Show Me State',
      know: ['The Gateway Arch in St Louis, 192 metres high, marks the way to the West.', 'Mark Twain grew up at Hannibal.'],
    },
    mt: {
      text: 'A huge, empty state of plains and mountains on the Canadian border.',
      capital: 'Helena', largest: 'Billings', joined: 1889, nickname: 'Treasure State',
      know: ['The Battle of the Little Bighorn was fought here in 1876.', 'Glacier National Park is in the north.'],
    },
    ne: {
      text: 'Flat farming country on the Great Plains.',
      capital: 'Lincoln', largest: 'Omaha', joined: 1867, nickname: 'Cornhusker State',
      know: ['The investor Warren Buffett lives in Omaha.', 'It’s the only state whose parliament has a single house.'],
    },
    nv: {
      text: 'The driest state, nearly all desert, with most of its people in Las Vegas.',
      capital: 'Carson City', largest: 'Las Vegas', joined: 1864, nickname: 'Silver State',
      know: ['It made gambling legal in 1931.', 'The government owns about four-fifths of the land. That includes Area 51.'],
    },
    nh: {
      text: 'A small, mountainous New England state with only about 18 miles of coast.',
      capital: 'Concord', largest: 'Manchester', joined: 1788, nickname: 'Granite State',
      know: ['It traditionally holds the first primary election for president.', 'Its motto is Live Free or Die.'],
    },
    nj: {
      text: 'The state with the most people for its size, between New York and Philadelphia.',
      capital: 'Trenton', largest: 'Newark', joined: 1787, nickname: 'Garden State',
      know: ['Thomas Edison had his laboratory at Menlo Park.', 'The streets in American Monopoly are from Atlantic City, here.'],
    },
    nm: {
      text: 'High desert in the south-west, with strong Pueblo and Spanish roots.',
      capital: 'Santa Fe', largest: 'Albuquerque', joined: 1912, nickname: 'Land of Enchantment',
      know: ['The first atomic bomb was built at Los Alamos and tested here in July 1945.', 'Santa Fe, founded in 1610, is the oldest state capital, and the highest.'],
    },
    ny: {
      text: 'From the largest city in the country to the Great Lakes and Niagara Falls.',
      capital: 'Albany', largest: 'New York City', joined: 1788, nickname: 'Empire State',
      know: ['New York City was the country’s first capital, and George Washington was sworn in there.'],
    },
    nc: {
      text: 'A state on the Atlantic coast, from sandy islands to the Smoky Mountains.',
      capital: 'Raleigh', largest: 'Charlotte', joined: 1789, nickname: 'Tar Heel State',
      know: ['The Wright brothers made the first powered flight here, near Kitty Hawk, in 1903.'],
    },
    nd: {
      text: 'A cold, windy farming state on the Canadian border.',
      capital: 'Bismarck', largest: 'Fargo', joined: 1889, nickname: 'Peace Garden State',
      know: ['The middle of North America is usually put here.', 'Drilling into its shale rock has made it one of the biggest producers of oil in the country.'],
    },
    oh: {
      text: 'A state in the Midwest between Lake Erie and the Ohio River.',
      capital: 'Columbus', joined: 1803, nickname: 'Buckeye State',
      know: ['Seven presidents were born here, and so were Neil Armstrong and the first American to orbit the Earth, John Glenn.'],
    },
    ok: {
      text: 'Plains north of Texas, and home to dozens of Native American nations.',
      capital: 'Oklahoma City', joined: 1907, nickname: 'Sooner State',
      know: ['Many were forced to walk here in the 1830s, on what’s called the Trail of Tears.', 'Settlers who sneaked in before the land rush of 1889 were called Sooners.'],
    },
    or: {
      text: 'A green, wet coast and a dry inland, divided by volcanoes.',
      capital: 'Salem', largest: 'Portland', joined: 1859, nickname: 'Beaver State',
      know: ['The Oregon Trail brought hundreds of thousands of settlers here by wagon.', 'Nike began here.'],
    },
    pa: {
      text: 'A large state that was at the centre of the country’s founding.',
      capital: 'Harrisburg', largest: 'Philadelphia', joined: 1787, nickname: 'Keystone State',
      know: ['It was founded by the Quaker William Penn, and its name means Penn’s woods.', 'The Battle of Gettysburg was fought here in 1863.'],
    },
    ri: {
      text: 'The smallest state, about 48 miles from top to bottom.',
      capital: 'Providence', joined: 1790, nickname: 'Ocean State',
      know: ['It isn’t an island, though it has some.', 'It was founded by people thrown out of Massachusetts for their religion.'],
    },
    sc: {
      text: 'A warm state on the Atlantic coast with old plantations and long beaches.',
      capital: 'Columbia', largest: 'Charleston', joined: 1788, nickname: 'Palmetto State',
      know: ['The Civil War began here in 1861, at Fort Sumter.', 'It was the first state to break away.'],
    },
    sd: {
      text: 'Prairie in the east and the Black Hills in the west.',
      capital: 'Pierre', largest: 'Sioux Falls', joined: 1889, nickname: 'Mount Rushmore State',
      know: ['The faces on Mount Rushmore are Washington, Jefferson, Theodore Roosevelt and Lincoln.', 'Wild Bill Hickok was shot at Deadwood.'],
    },
    tn: {
      text: 'A long state from the Smoky Mountains to the Mississippi, and the home of country music.',
      capital: 'Nashville', joined: 1796, nickname: 'Volunteer State',
      know: ['Elvis Presley’s house, Graceland, is in Memphis.', 'Martin Luther King was killed in Memphis in 1968.'],
    },
    tx: {
      text: 'The second largest state both by area and by people.',
      capital: 'Austin', largest: 'Houston', joined: 1845, nickname: 'Lone Star State',
      know: ['It was a country of its own from 1836 to 1845.', 'President Kennedy was shot in Dallas in 1963.'],
    },
    ut: {
      text: 'Mountains, deserts and red rock arches in the west.',
      capital: 'Salt Lake City', joined: 1896, nickname: 'Beehive State',
      know: ['Mormons settled it from 1847, and more than half its people have been Mormons for most of its history.', 'The Winter Olympics were here in 2002 and are due back in 2034.'],
    },
    vt: {
      text: 'A small, wooded state in New England that makes more maple syrup than any other.',
      capital: 'Montpelier', largest: 'Burlington', joined: 1791, nickname: 'Green Mountain State',
      know: ['Montpelier is the state capital with the fewest people, about 8,000.', 'Ben and Jerry’s ice cream began here.'],
    },
    va: {
      text: 'The first of the 13 colonies, begun at Jamestown in 1607.',
      capital: 'Richmond', largest: 'Virginia Beach', joined: 1788, nickname: 'Old Dominion',
      know: ['Eight presidents were born here, more than in any other state.', 'The Pentagon is here.'],
      remember: 'It’s named after Elizabeth I, the Virgin Queen.',
    },
    wa: {
      text: 'The north-west corner of the main 48 states, wet by the sea and dry inland.',
      capital: 'Olympia', largest: 'Seattle', joined: 1889, nickname: 'Evergreen State',
      know: ['Microsoft, Amazon, Boeing and Starbucks all began here.', 'It’s the only state named after a president.'],
    },
    wv: {
      text: 'Hills, forests and coal, all of it in the Appalachians.',
      capital: 'Charleston', joined: 1863, nickname: 'Mountain State',
      know: ['It broke away from Virginia in the Civil War, to stay in the Union.'],
    },
    wi: {
      text: 'A state between Lake Michigan and the Mississippi, known for cheese and beer.',
      capital: 'Madison', largest: 'Milwaukee', joined: 1848, nickname: 'Badger State',
      know: ['Harley-Davidson motorbikes come from Milwaukee.', 'The badgers in its nickname were miners who dug homes into the hillsides.'],
    },
    wy: {
      text: 'The state with the fewest people, about 580,000.',
      capital: 'Cheyenne', joined: 1890, nickname: 'Equality State',
      know: ['It was the first place in the country to give women the vote, in 1869.', 'Yellowstone, the world’s first national park, is mostly here.'],
    },
  },
  'ca-provinces': {
    ab: {
      text: 'Prairies in the east and the Rockies in the west, with most of Canada’s oil.',
      capital: 'Edmonton', largest: 'Calgary', joined: 1905,
      know: ['The Calgary Stampede is one of the largest rodeos in the world.', 'Dinosaur Provincial Park is one of the richest places on Earth for fossils.'],
    },
    bc: {
      text: 'The Pacific province, almost all of it mountains and forest.',
      capital: 'Victoria', largest: 'Vancouver', joined: 1871,
      know: ['The capital isn’t on the mainland but on Vancouver Island.', 'Canada promised it a railway to get it to join.'],
    },
    mb: {
      text: 'Prairie in the south, then lakes and forest all the way to Hudson Bay.',
      capital: 'Winnipeg', joined: 1870,
      know: ['Winnie-the-Pooh was named after a real bear called Winnipeg.', 'Polar bears walk through Churchill every autumn.'],
    },
    nb: {
      text: 'A province on the Atlantic, and the only one where English and French are both official.',
      capital: 'Fredericton', largest: 'Moncton', joined: 1867,
      know: ['The Bay of Fundy, on its coast, has the highest tides in the world.'],
    },
    nl: {
      text: 'The island of Newfoundland and the wild mainland of Labrador, the last province to join Canada.',
      capital: 'St. John’s', joined: 1949,
      know: ['Marconi received the first radio signal across the Atlantic here in 1901.', 'Its clocks are half an hour different from its neighbours’.'],
    },
    nt: {
      text: 'A huge territory in the north with only about 45,000 people.',
      capital: 'Yellowknife', joined: 1870,
      know: ['It has 11 official languages, nine of them Indigenous.', 'Diamonds were found here in 1991.'],
    },
    ns: {
      text: 'A long peninsula on the Atlantic, and the island of Cape Breton.',
      capital: 'Halifax', joined: 1867,
      know: ['Many of the Titanic’s victims are buried in Halifax.', 'A ship full of explosives blew up in its harbour in 1917 and flattened much of the city.'],
      remember: 'Its name is Latin for New Scotland.',
    },
    nu: {
      text: 'The largest and newest part of Canada, cut out of the Northwest Territories, with only about 40,000 people. Most of them are Inuit.',
      capital: 'Iqaluit', joined: 1999,
      know: ['No road joins any of its towns to another, or to the rest of Canada.', 'Its name is Inuktitut for our land.'],
    },
    on: {
      text: 'The province with the most people, more than a third of all Canadians. Ottawa, the country’s capital, is here too.',
      capital: 'Toronto', joined: 1867,
      know: ['It touches four of the five Great Lakes.', 'It shares Niagara Falls with New York State.'],
    },
    pe: {
      text: 'The smallest province, an island of red soil and potato fields.',
      capital: 'Charlottetown', joined: 1873,
      know: ['Anne of Green Gables is set here.', 'The meeting that led to Canada was held here in 1864.'],
    },
    qc: {
      text: 'The largest province by area, where most people speak French first.',
      capital: 'Quebec City', largest: 'Montreal', joined: 1867,
      know: ['It makes most of the world’s maple syrup.', 'In 1995 it voted against leaving Canada by about one vote in a hundred.'],
    },
    sk: {
      text: 'A prairie province that grows much of the world’s wheat and lentils. It has no sea and no natural borders at all: every side is a line on a map.',
      capital: 'Regina', largest: 'Saskatoon', joined: 1905,
      know: ['It was the first province to give everyone free health care, in 1962.'],
    },
    yt: {
      text: 'The small territory next to Alaska, with Canada’s highest mountain, Mount Logan.',
      capital: 'Whitehorse', joined: 1898,
      know: ['Tens of thousands of people came here in the Klondike gold rush.', 'The coldest day ever recorded in North America was here: −63°C in 1947.'],
    },
  },
  'au-states': {
    act: {
      text: 'A small territory inside New South Wales that holds the country’s capital.',
      capital: 'Canberra',
      know: ['Canberra was built from nothing because Sydney and Melbourne couldn’t agree on which should be the capital.'],
    },
    nsw: {
      text: 'The state with the most people, on the south-east coast.',
      capital: 'Sydney',
      know: ['The British founded their first colony here in 1788.', 'Australia’s highest mountain, Mount Kosciuszko, is in the south.'],
    },
    nt: {
      text: 'Desert in the middle and tropics at the top, with only about 1 in 100 of all Australians.',
      capital: 'Darwin',
      know: ['Uluru and Kakadu are both here.', 'Japan bombed Darwin in 1942.'],
    },
    qld: {
      text: 'The sunny north-east, with the Great Barrier Reef along its coast.',
      capital: 'Brisbane',
      know: ['Brisbane will hold the Olympics in 2032.', 'The airline Qantas began here in 1920: the Q is for Queensland.'],
    },
    sa: {
      text: 'The driest state, in the middle of the south coast.',
      capital: 'Adelaide',
      know: ['It was settled by free people, not convicts.', 'In the opal town of Coober Pedy many people live underground, out of the heat.'],
    },
    tas: {
      text: 'The island state, about 150 miles south of the mainland.',
      capital: 'Hobart',
      know: ['The last known Tasmanian tiger died in Hobart Zoo in 1936.', 'Tasmanian devils live wild only here.'],
    },
    vic: {
      text: 'The smallest state on the mainland, in the south-east corner.',
      capital: 'Melbourne',
      know: ['Ned Kelly was a bushranger here in the 1870s, and wore home-made armour.', 'The Australian Open and the Melbourne Cup are held in Melbourne.'],
    },
    wa: {
      text: 'The whole western third of the country, and one of the largest states in the world.',
      capital: 'Perth',
      know: ['About four people in five live in or near Perth, one of the most isolated big cities anywhere.', 'Most of Australia’s iron ore comes from here.'],
    },
  },
};
