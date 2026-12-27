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
      text: 'Bedfordshire is a small, mostly flat county in England, about 40 miles north of London. Its largest town is Luton, and its county town is Bedford.',
      stories: [
        ['The prisoner who wrote a famous book', 'John Bunyan lived in Bedford in the 1600s, and earned his living by mending pots and pans. He was also a preacher, but at that time only priests of the Church of England were allowed to preach. In 1660 he was arrested. He could have gone free if he had promised to stop, but he refused, and spent about 12 years in Bedford prison. There he probably began to write The Pilgrim’s Progress. It tells of a man called Christian who goes on a long and dangerous journey to heaven. It was published in 1678, and has been translated into more than 200 languages.'],
      ],
      fits: 'Bedfordshire lies between London and the Midlands. Luton was famous for making straw hats, and later for Vauxhall cars and vans, and it has a large airport. Factories near Stewartby once made more bricks than any others in the world. After the Second World War thousands of people came from Italy to work in them, and Bedford still has a large Italian community. Woburn Abbey, the home of the Duke of Bedford, has a large safari park.',
      places: 'Bedford, Luton, Dunstable',
      know: ['The airship R101 was built at Cardington, near Bedford. It crashed in France on its first long flight, in October 1930, and 48 people died.'],
    },
    berkshire: {
      text: 'Berkshire is a long, narrow county in England, west of London. The river Thames forms most of its northern border. Windsor Castle, one of the homes of the royal family, is here.',
      stories: [
        ['The fire at Windsor Castle', 'On 20 November 1992 a bright lamp set fire to a curtain in a private chapel at Windsor Castle. The fire burned for 15 hours and damaged more than 100 rooms. Soldiers, staff and Prince Andrew formed a line to carry out paintings, books and furniture, and very little of the art was lost. It was one of several unhappy events for Queen Elizabeth II that year. In a speech four days later she called it her “annus horribilis”, Latin for “horrible year”. To help to pay for the repairs, she opened part of Buckingham Palace to visitors for the first time.'],
      ],
      fits: 'Berkshire is known as the Royal County because of Windsor Castle, which William the Conqueror began in the 1070s. The largest town is Reading. The writer Oscar Wilde was in prison there from 1895 to 1897, and wrote a poem about it. Many computer companies have offices in the east of the county, along the M4 motorway to London. The west is quieter, with chalk hills, and many racehorses are trained around the village of Lambourn.',
      places: 'Reading, Slough, Windsor, Bracknell',
      know: ['Eton College, Ascot racecourse and the Reading Festival are all in Berkshire.'],
    },
    bristol: {
      text: 'Bristol is a city in the south-west of England, on the river Avon. It has been a county of its own since 1373. It grew rich as a port, and much of its money came from the slave trade.',
      stories: [
        ['The statue that was thrown into the harbour', 'Edward Colston was a merchant who was born in Bristol in 1636. He gave a lot of money to schools, churches and homes for the poor in the city. But he had also helped to run a company that shipped about 84,000 Africans across the Atlantic as slaves, and about 19,000 of them died on the way. For years people asked for his statue to be removed, or for a sign that explained this. On 7 June 2020, during protests about racism, a crowd pulled it down, rolled it to the harbour and pushed it in. The city took it out again, and it is now in a museum, still covered with paint.'],
      ],
      fits: 'For centuries Bristol was one of the most important ports in England. In 1497 the Italian explorer John Cabot sailed from there and reached North America, probably Newfoundland. The sea rises and falls so much here that ships used to be left lying on the mud at low tide, and had to be very strong. The saying “shipshape and Bristol fashion” may come from this. The supersonic plane Concorde was built at Filton, on the edge of the city. Gloucestershire is to the north and Somerset to the south.',
      places: 'Bristol',
      know: ['The engineer Isambard Kingdom Brunel designed the Clifton Suspension Bridge and the SS Great Britain, a ship that can be visited in the harbour.', 'The street artist Banksy comes from Bristol, and the Wallace and Gromit films are made here.'],
    },
    buckinghamshire: {
      text: 'Buckinghamshire is a long county in England, north-west of London. The Chiltern Hills cross the southern part. Its largest city is Milton Keynes.',
      stories: [
        ['The secret work at Bletchley Park', 'In the Second World War the German forces used a machine called Enigma to turn their messages into secret codes. At Bletchley Park, a country house in Buckinghamshire, thousands of people worked in secret to read them. About three-quarters were women. The mathematician Alan Turing helped to design a machine that found the settings of Enigma each day. In 1943 Tommy Flowers, an engineer, built Colossus, one of the first electronic computers, to break an even harder code. This work is thought to have shortened the war. The people there were not allowed to talk about it until the 1970s. It is now a museum.'],
      ],
      fits: 'The county stretches from the edge of London towards the Midlands. The beech trees of the Chilterns were used to make chairs in High Wycombe. Many films, including most of the James Bond series, were made at Pinewood Studios. In 1963 a gang stopped a train near the village of Ledburn and stole £2.6 million, which became known as the Great Train Robbery. Milton Keynes was planned as a new town in 1967, with straight roads in a grid, and became a city in 2022.',
      places: 'Aylesbury, High Wycombe, Milton Keynes',
      know: ['Chequers, the country house of the British prime minister, is here.'],
    },
    cambridgeshire: {
      text: 'Cambridgeshire is a flat county in the east of England. The university city of Cambridge is in the south. Much of the north is the Fens, wet land that was drained for farming.',
      stories: [
        ['The discovery of the shape of DNA', 'DNA is the substance in our cells that carries the information we pass on to our children. In 1953 two scientists in Cambridge, Francis Crick and James Watson, worked out its shape, a double spiral like a twisted ladder. According to Watson, on 28 February Crick walked into a pub called the Eagle and announced that they had found the secret of life. An important clue was an X-ray photograph from the laboratory of Rosalind Franklin, in London, which Watson had been shown without her knowledge. She died in 1958, aged 37. In 1962 Crick, Watson and Maurice Wilkins won the Nobel Prize for the discovery.'],
      ],
      fits: 'In the 1600s the Dutch engineer Cornelius Vermuyden was brought in to drain the Fens, and the rich black soil is now some of the best farmland in Britain. Before that Ely, which has a famous cathedral, was an island. In the 1070s Hereward the Wake hid there and fought against the Normans. Oliver Cromwell, who ruled England after the Civil War, was born in Huntingdon in 1599. Cambridge University was started in 1209 by scholars who had left Oxford after trouble with the people of the town.',
      places: 'Cambridge, Peterborough, Ely, Huntingdon',
      know: ['Holme Fen, almost 3 metres below sea level, is the lowest place in Great Britain.'],
    },
    cheshire: {
      text: 'Cheshire is a county in the north-west of England, between Manchester and the border with Wales. It is mostly flat farmland, known for milk and cheese. Its county town is the old city of Chester.',
      stories: [
        ['The city walls of Chester', 'The Romans built a large fortress at Chester in the AD 70s for about 5,000 soldiers. Parts of the city walls that people can walk on today follow the line of the Roman ones. They are almost two miles long, and are the most complete city walls in Britain. In September 1645, during the English Civil War, King Charles I is said to have stood on a tower there and watched his army being defeated at Rowton Moor. In the centre are the Rows, covered walkways with shops one floor above the street. They have been there since the Middle Ages, and there is nothing quite like them anywhere else.'],
      ],
      fits: 'Salt has been taken from the ground around Northwich since Roman times. Mining it left so many holes that some buildings in the town sank. Crewe grew up in the 1840s around a railway station and a factory for locomotives. The large radio telescope at Jodrell Bank, finished in 1957, followed the rocket that carried Sputnik, the first satellite. In 1984 the body of a man who had died about 2,000 years ago was found in a bog at Lindow. The peat had preserved it, and he had been killed.',
      places: 'Chester, Warrington, Crewe, Macclesfield',
      know: ['Lewis Carroll, who wrote Alice in Wonderland and created the Cheshire Cat, was born at Daresbury.'],
    },
    cornwall: {
      text: 'Cornwall is the most south-westerly county of England, with the sea on three sides. It is known for its beaches, fishing villages and old tin mines. It has its own Celtic language, Cornish.',
      stories: [
        ['The Cornish rebellion of 1497', 'In 1497 King Henry VII raised taxes to pay for a war against Scotland. People in Cornwall, hundreds of miles from Scotland, thought that this was unfair. A blacksmith, Michael Joseph, and a lawyer, Thomas Flamank, led thousands of them on a march to London. On 17 June the king’s army defeated them at Blackheath, on the edge of the city, and the two leaders were executed. Joseph is said to have declared that his name would live for ever. In Cornish he is called An Gof, which means “the smith”. There is a statue of the two men in his home village, St Keverne.'],
      ],
      fits: 'The river Tamar forms almost the whole border between Cornwall and Devon. Many people feel Cornish first and English second. When the tin mines closed in the 1800s many miners went to work in Australia, Mexico and South Africa. The old mines are now a World Heritage Site. In a legend King Arthur was born at Tintagel, on the north coast. The clear light at St Ives has attracted many artists. So many houses are used for holidays that it is hard for local people to find homes.',
      places: 'Truro, Falmouth, Newquay, Penzance',
      know: ['The Cornish pasty, filled with beef, potato, onion and swede, was a meal that miners could take to work.'],
      remember: 'Land’s End, the most westerly point of mainland England, is in Cornwall.',
    },
    cumbria: {
      text: 'Cumbria is a county in the far north-west of England, next to Scotland. It includes the whole of the Lake District, with England’s highest mountain, Scafell Pike, and its largest lake, Windermere.',
      stories: [
        ['Beatrix Potter and her farms', 'Beatrix Potter wrote and painted children’s books, such as The Tale of Peter Rabbit. In 1905 she used the money that she had earned to buy Hill Top, a farm in the Lake District. Many of her later stories, such as The Tale of Tom Kitten, are set in and around it. In 1913 she married William Heelis, a local lawyer. She became more interested in farming than in writing, and won prizes for her Herdwick sheep. When she died in 1943 she left 14 farms and more than 4,000 acres of land to the National Trust, a charity, so that it would never be built on.'],
      ],
      fits: 'Cumbria was created in 1974 from Cumberland, Westmorland and parts of Lancashire and Yorkshire. From about 1300 to 1600 armed families called reivers lived on both sides of the Scottish border and stole each other’s cattle. The word “blackmail” comes from the money that people paid them to be left alone. Hadrian’s Wall, which the Romans built, ends on the coast here. The poet William Wordsworth lived at Grasmere, and wrote about daffodils that he had seen beside the lake Ullswater. Submarines for the Royal Navy are built at Barrow-in-Furness.',
      places: 'Carlisle, Kendal, Barrow-in-Furness',
    },
    derbyshire: {
      text: 'Derbyshire is a county in the middle of England. Much of it is in the Peak District, an area of hills and moors that became Britain’s first national park in 1951.',
      stories: [
        ['Eyam, the village that stopped the plague', 'In 1665 there was plague in London, a deadly disease carried by fleas. That summer a box of cloth from London was sent to the tailor in the village of Eyam. It is thought to have contained infected fleas, and people began to die. In 1666 the vicar, William Mompesson, persuaded the villagers not to leave, so that they would not carry the disease to other places. People from outside left food at the edge of the village, and were paid with coins left in vinegar or running water. By the end of the outbreak about 260 people had died. One woman, Elizabeth Hancock, buried her husband and six children within eight days.'],
      ],
      fits: 'The cities of Sheffield and Manchester are just outside the Peak District. In April 1932 hundreds of walkers went on to the mountain Kinder Scout without permission, because the owners kept it for shooting birds. Several were sent to prison, but the protest helped to lead to national parks. In 1771 Richard Arkwright built the first successful cotton mill powered by water at Cromford. Engines for aircraft are made in Derby by Rolls-Royce. Nottinghamshire is to the east.',
      places: 'Derby, Chesterfield, Buxton, Matlock',
      know: ['The church in Chesterfield is famous for its twisted, leaning spire.', 'Chatsworth House, the home of the Duke of Devonshire, is one of the grandest country houses in England.'],
    },
    devon: {
      text: 'Devon is a county in the south-west of England, between Cornwall and Somerset. It is the only county in England with two separate coasts. The high moor of Dartmoor is in the middle.',
      stories: [
        ['Francis Drake and his game of bowls', 'In July 1588 Spain sent a huge fleet, the Armada, to invade England. A well-known story says that Sir Francis Drake, one of the English commanders, was playing bowls on Plymouth Hoe, a hill above the sea, when he heard that it was coming. He is supposed to have said that there was time to finish the game and beat the Spanish too. The story was first written down many years later, so nobody knows whether it is true. But the tide was against the English ships at the time, so he could not have left at once anyway. The English fleet and heavy storms defeated the Armada.'],
      ],
      fits: 'Wild ponies live on Dartmoor, and it is the setting of the Sherlock Holmes story The Hound of the Baskervilles. The Devonian, a period of the Earth’s history about 400 million years ago, is named after rocks in the county. The Pilgrims, who founded one of the first English colonies in America, sailed from Plymouth in 1620. German bombs destroyed much of Plymouth and Exeter in the Second World War. Exeter is the county town.',
      places: 'Exeter, Plymouth, Torquay, Barnstaple',
      know: ['The crime writer Agatha Christie was born in Torquay.'],
      remember: 'On a scone with jam and cream, people in Devon put the cream on first, and in Cornwall they put the jam on first.',
    },
    dorset: {
      text: 'Dorset is a county on the south coast of England, known for its cliffs and fossils. It has no motorway and no city. Its largest towns are Bournemouth and Poole.',
      stories: [
        ['The Tolpuddle Martyrs', 'In the 1830s farm workers in the village of Tolpuddle were paid very little, and their wages were being cut. Six of them, led by George Loveless, formed a union, so that they could ask for more together. Unions were legal, but the authorities were afraid of them. In 1834 the men were arrested, and were found guilty because they had sworn a secret oath to each other. They were sent to Australia as prisoners for seven years. Huge crowds marched in London and about 800,000 people signed a petition. In 1836 the men were pardoned, and most came home soon afterwards. A festival for trade unions is held in the village every July.'],
      ],
      fits: 'The coast of Dorset and east Devon is called the Jurassic Coast. Its rocks show 185 million years of the Earth’s history. In the early 1800s Mary Anning found skeletons of huge sea reptiles at Lyme Regis. At Cerne Abbas the figure of a naked giant is cut into a chalk hill. In 2021 tests showed that he was probably made between about 700 and 1100. White stone from the Isle of Portland was used to build St Paul’s Cathedral in London.',
      places: 'Dorchester, Bournemouth, Poole, Weymouth',
      know: ['Thomas Hardy, who wrote Tess of the d’Urbervilles, came from Dorset and set most of his novels in and around it. He called the region Wessex.'],
    },
    durham: {
      text: 'County Durham is a county in the north-east of England. For hundreds of years it was ruled by bishops who had almost as much power as a king. Later it was one of the most important areas for coal mining.',
      stories: [
        ['Saint Cuthbert and the prince bishops', 'Cuthbert was a holy man who died in 687 and was buried on the island of Lindisfarne. After the Vikings attacked, monks left the island and carried his coffin around the north of England for years. According to the story it stopped moving in 995, and they took this as a sign to settle at the place that became Durham. A great cathedral was later built over his grave. The kings of England needed a strong leader there to defend the border with Scotland. So they allowed the bishops of Durham to have their own army, courts and coins. The bishops kept some of these powers until 1836.'],
      ],
      fits: 'The county lies mostly between the rivers Tyne and Tees. The last deep coal mines closed in the 1990s, but every July former miners march through Durham with bands and banners at an event called the Miners’ Gala. The film Billy Elliot, about a miner’s son who wants to be a dancer, is set in the county. A joke about Hartlepool says that in the early 1800s its fishermen hanged a monkey from a wrecked ship, because they thought that it was a French spy.',
      places: 'Durham, Darlington, Hartlepool',
      know: ['Durham Cathedral, begun in 1093, is a World Heritage Site.', 'The Stockton and Darlington Railway, opened in 1825, was the first public railway to use steam trains.'],
    },
    'east-riding': {
      text: 'The East Riding of Yorkshire is a mostly low-lying county in the north of England, between the North Sea and the wide river Humber. Its largest city is Hull.',
      stories: [
        ['The day when Hull shut its gates to the king', 'In 1642 King Charles I and Parliament were arguing about who should rule England, and both wanted the large store of weapons in Hull. On 23 April the king rode to the city with about 300 men. The governor, Sir John Hotham, stood on the wall above Beverley Gate and told him that he could not come in. It was one of the first times that anybody had openly refused to obey the king, and the English Civil War began four months later. The next year Hotham secretly planned to change sides. Parliament found out, and he was executed in January 1645.'],
      ],
      fits: 'The county includes the Yorkshire Wolds, a line of chalk hills that the artist David Hockney has often painted. Hull was a great port for hunting whales and later for fishing. William Wilberforce, who led the campaign in Parliament to end the slave trade, was born there in 1759. The soft cliffs of the coast are washed away by almost two metres a year, among the fastest rates in Europe, and more than 20 villages have disappeared since Roman times. Lincolnshire is on the other side of the Humber.',
      places: 'Beverley, Hull, Bridlington',
      know: ['The Humber Bridge was the longest suspension bridge in the world from 1981 to 1998.'],
      remember: '“Riding” comes from an Old Norse word for a third, because the Vikings divided Yorkshire into three parts.',
    },
    'east-sussex': {
      text: 'East Sussex is a county on the south coast of England. Its largest city is Brighton. The chalk hills of the South Downs meet the sea here in high white cliffs.',
      stories: [
        ['Bonfire Night in Lewes', 'On 5 November people in England remember Guy Fawkes, who tried to blow up Parliament in 1605. The town of Lewes has the biggest celebrations. Thousands of people in costume march through the streets with burning torches. They carry 17 burning crosses in memory of 17 Protestants who were burned to death there in the 1550s, when the Catholic queen Mary I ruled. Local clubs called bonfire societies then set fire to huge models, which often make fun of politicians in the news. Tens of thousands of people come to watch.'],
      ],
      fits: 'In 1066 William of Normandy defeated King Harold at the Battle of Hastings and became king of England. The battle was fought a few miles from Hastings, at the place now called Battle. In the early 1800s the Prince Regent, later King George IV, had a palace built in Brighton that looks Indian on the outside. The Hundred Acre Wood in the Winnie-the-Pooh books is based on part of Ashdown Forest. The writer Virginia Woolf lived near Lewes. West Sussex is on one side and Kent on the other.',
      places: 'Lewes, Brighton, Hastings, Eastbourne',
      know: ['Beachy Head, 162 metres high, is the highest chalk sea cliff in Britain.'],
    },
    essex: {
      text: 'Essex is a county in the east of England. It stretches from the edge of London to the marshes of the North Sea coast.',
      stories: [
        ['Queen Boudicca burns Colchester', 'In the first century AD the Romans ruled much of Britain, and Colchester was their first capital there. Boudicca was the queen of the Iceni, a people who lived in what is now Norfolk. When her husband died, the Romans took their land, had her whipped and attacked her daughters. In AD 60 or 61 she led a huge rebellion. Her army destroyed Colchester, where the last defenders were hiding in the temple, and then burned London and St Albans. In the end the Romans defeated her, and one writer says that she took poison. Archaeologists still find a layer of burned earth under Colchester.'],
      ],
      fits: 'The name means “land of the East Saxons”, a people who came from what is now Germany. In 1899 the Italian inventor Guglielmo Marconi opened the first radio factory in the world in Chelmsford. After the Second World War many Londoners moved to new towns such as Harlow and Basildon. The north of the county is more rural. The artist John Constable painted the valley of the river Stour, on the border with Suffolk. Kent is on the other side of the Thames.',
      places: 'Chelmsford, Colchester, Southend-on-Sea, Basildon',
      know: ['Southend-on-Sea has the longest pleasure pier in the world, about 1.3 miles long.'],
    },
    gloucestershire: {
      text: 'Gloucestershire is a county in the west of England. It includes much of the Cotswold hills, the valley of the river Severn, and the Forest of Dean, next to Wales.',
      stories: [
        ['Edward Jenner and the first vaccine', 'Smallpox was a disease that killed millions of people. Farm workers in Gloucestershire said that anyone who had caught cowpox, a mild illness, from cows never got smallpox. Edward Jenner, a doctor in the village of Berkeley, decided to test this. On 14 May 1796 he took pus from a cowpox blister on the hand of a milkmaid, Sarah Nelmes, and scratched it into the arm of James Phipps, the eight-year-old son of his gardener. Later he gave the boy smallpox, and he did not become ill. The word “vaccine” comes from the Latin word for cow. By 1980 vaccination had removed smallpox from the whole world.'],
      ],
      fits: 'The villages of the Cotswolds are built of golden stone, and grew rich from wool in the Middle Ages. People born in the Forest of Dean who have worked in a mine there have an ancient right to dig for coal. King Edward II was held in Berkeley Castle after he had lost his throne, and was probably murdered there in 1327. Scenes at Hogwarts in the Harry Potter films were made in Gloucester Cathedral. GCHQ, the government organisation that listens to foreign communications, is in Cheltenham.',
      places: 'Gloucester, Cheltenham, Stroud',
      know: ['The Cheltenham Gold Cup, a famous horse race, is held every March.', 'Every spring people chase a round cheese down the very steep Cooper’s Hill, and the winner keeps it.'],
    },
    'greater-london': {
      text: 'Greater London is the capital of the United Kingdom, and has about 9 million people. It is made up of 32 areas called boroughs and the City of London, the small, ancient centre.',
      stories: [
        ['The Great Fire of London', 'In 1666 most houses in London were made of wood and stood very close together. Soon after midnight on 2 September a fire began in the bakery of Thomas Farriner in Pudding Lane. The mayor came to look, decided that it was not serious and went home. A strong wind spread it, and it burned for four days. It destroyed about 13,200 houses, 87 churches and the old St Paul’s Cathedral. The official number of deaths was only six, but there were probably more. Samuel Pepys described it in his diary, and wrote that he had buried his cheese to save it. The architect Christopher Wren then designed the present St Paul’s and about 50 churches.'],
      ],
      fits: 'The Romans founded London in about AD 47, at a place where they could build a bridge over the Thames. By the 1830s it was the largest city in the world. In the Second World War German planes bombed it for 57 nights in a row from September 1940. Greater London was created in 1965, and includes areas that used to be in Middlesex, Essex, Kent and Surrey. More than a third of its people were born in other countries. The London Underground, opened in 1863, is the oldest underground railway in the world.',
      places: 'London, Croydon, Harrow, Bromley',
      know: ['The City of London has its own mayor and its own police, and only about 10,000 people live there.'],
    },
    'greater-manchester': {
      text: 'Greater Manchester is a county in the north-west of England, made up of ten boroughs, with almost 3 million people. In the 1800s Manchester was the centre of the world’s cotton industry.',
      stories: [
        ['The Peterloo Massacre', 'In 1819 very few people in Britain were allowed to vote, and Manchester, a city of about 200,000 people, had no member of Parliament. On 16 August about 60,000 people gathered in St Peter’s Field to demand change. They were peaceful, and many had brought their children. The local officials were afraid and sent soldiers on horses into the crowd with swords. About 18 people were killed and hundreds were injured. Newspapers called it “Peterloo”, because the Battle of Waterloo had been fought four years before. The Manchester Guardian, now the Guardian, was started in 1821 partly because of it.'],
      ],
      fits: 'The county was created in 1974 from parts of Lancashire, Cheshire and Yorkshire. In 1830 the first railway between two cities opened, from Liverpool to Manchester. Friedrich Engels worked for his family’s cotton business there, and wrote about the terrible lives of the workers. Later he and Karl Marx developed the ideas of Communism. Emmeline Pankhurst, who led the campaign for women to have the vote, was born in the city. The first computer that could store a program ran at the university in 1948.',
      places: 'Manchester, Salford, Bolton, Stockport, Wigan',
      know: ['In Manchester Ernest Rutherford discovered that atoms have a nucleus, a tiny centre.', 'Manchester United and Manchester City are two of the most successful football clubs in the world.'],
    },
    hampshire: {
      text: 'Hampshire is a large county on the south coast of England. It includes the ports of Southampton and Portsmouth, and the New Forest, a national park with wild ponies.',
      stories: [
        ['Jane Austen’s house', 'Jane Austen was born in 1775 at Steventon, in Hampshire, where her father was the vicar. From 1809 she lived with her mother and sister in a cottage in the village of Chawton. There she prepared all of her six famous novels, such as Pride and Prejudice and Emma, for publication. Her name was not on them, and the first said only “By a Lady”. According to her family she did not want anyone to repair a door that creaked, because the noise warned her when somebody was coming, so that she could hide her work. She died in Winchester in 1817, aged 41. The cottage is now a museum.'],
      ],
      fits: 'Winchester was the capital of Wessex, the kingdom of Alfred the Great, before London became the capital of England. In about 1079 William the Conqueror made the New Forest a place for royal hunting, and in 1100 his son, King William II, was killed there by an arrow. Portsmouth is a base of the Royal Navy. The Mary Rose, a warship of King Henry VIII that sank in 1545, was lifted from the sea in 1982 and is on show there. So is HMS Victory, the ship of Admiral Nelson.',
      places: 'Winchester, Southampton, Portsmouth, Basingstoke',
      know: ['The Titanic sailed from Southampton in April 1912.'],
    },
    herefordshire: {
      text: 'Herefordshire is a quiet county in the west of England, on the border with Wales. It is known for its apple orchards, cider and black and white wooden houses.',
      stories: [
        ['The Hereford map of the world', 'The Mappa Mundi, which means “map of the world” in Latin, is in Hereford Cathedral. It was drawn on one large calf skin in about 1300, and is the largest medieval map of its kind that still exists. It does not show the world as it really looks. Jerusalem is in the middle and east is at the top. It has scenes from the Bible, such as Noah’s Ark, and strange people from legends, including one who uses his huge foot to give himself shade. In 1988 the cathedral needed money and planned to sell it. There were so many protests that others gave money, and it stayed in Hereford.'],
      ],
      fits: 'For hundreds of years the English and Welsh fought over this area, so it has the remains of many castles. The river Wye flows through it. The SAS, a special unit of the British army that carries out secret and dangerous missions, has its base near Hereford. A large part of the apples grown here are made into cider. Hereford cattle, which are brown with white faces, came from here and are now kept all over the world. Shropshire is to the north and Worcestershire to the east.',
      places: 'Hereford, Leominster, Ross-on-Wye',
    },
    hertfordshire: {
      text: 'Hertfordshire is a county just north of London. Many of its people travel to work in the capital. Its towns include Watford, St Albans, Stevenage and Hemel Hempstead.',
      stories: [
        ['The first garden city', 'In the late 1800s many people in London lived in crowded, dirty streets. Ebenezer Howard, who worked as a clerk in Parliament, thought that there was a better way. In 1898 he published a book about “garden cities”, which would have the jobs of a town and the fresh air of the country. They would have parks, gardens and factories kept apart from the houses. In 1903 he and his supporters bought land at Letchworth and began to build the first one. A second, Welwyn Garden City, followed in 1920. His ideas influenced the planning of towns all over the world.'],
      ],
      fits: 'St Albans was once Verulamium, one of the largest towns in Roman Britain. It is named after Alban, who was killed there for his faith in the 200s or 300s and is said to be the first Christian martyr in Britain. Elizabeth I spent much of her childhood at Hatfield, and was there in November 1558 when she was told that she was queen. In 1946 Stevenage was the first of the new towns that were built after the Second World War to give Londoners better homes.',
      places: 'Hertford, Watford, St Albans, Stevenage',
      know: ['The Harry Potter films were made at Leavesden, near Watford, and the studios can be visited.', 'The singer Elton John, who grew up near by, has twice been the owner of Watford Football Club.'],
    },
    'isle-of-wight': {
      text: 'The Isle of Wight is an island about 23 miles long, just off the south coast of England. It is a county of its own, and is popular for holidays. Ferries cross the Solent, the stretch of sea between the island and Hampshire.',
      stories: [
        ['The giant pop festival of 1970', 'In 1969 the singer Bob Dylan, who had hardly performed for three years, appeared at a music festival on the Isle of Wight. The next year the festival was far bigger. Jimi Hendrix, The Who, The Doors and Joni Mitchell all played. The number of people is often said to have been about 600,000, but fewer than 100,000 lived on the island. Hendrix died in London 18 days after his performance. Many islanders were shocked by the crowds, and in 1971 Parliament passed a law that made it hard to hold such events there. The festival was started again in 2002 and now takes place every year.'],
      ],
      fits: 'In 1647 and 1648, after he had lost the English Civil War, King Charles I was held prisoner in Carisbrooke Castle. He tried to escape through a window, but got stuck between the bars. Queen Victoria and Prince Albert had a holiday home on the island, Osborne House, and she died there in 1901. Red squirrels, which have disappeared from most of England, still live here. Many dinosaur bones have been found in the cliffs.',
      places: 'Newport, Ryde, Cowes',
      know: ['The Needles are three tall white rocks that stand in the sea at the western end.', 'Cowes Week, held every summer, is one of the oldest and largest sailing events in the world.'],
    },
    kent: {
      text: 'Kent is a county in the south-east corner of England. At its nearest point it is only about 21 miles from France. It is called the Garden of England because of its orchards and farms.',
      stories: [
        ['The murder of Thomas Becket', 'Thomas Becket was a close friend of King Henry II. In 1162 the king made him Archbishop of Canterbury, the head of the Church in England, because he expected his help. But Becket began to defend the Church against the king. In December 1170 Henry lost his temper and shouted something about how nobody would free him from this priest. Four knights took this as an order. On 29 December they killed Becket inside Canterbury Cathedral. People all over Europe were shocked, and three years later the pope made him a saint. In 1174 Henry walked barefoot through Canterbury and let the monks whip him, to show that he was sorry.'],
      ],
      fits: 'Many people have entered England through Kent, because it is so near the rest of Europe. The Romans landed there in AD 43. In 597 Augustine, a monk sent by the pope, arrived to convert the English to Christianity. In 1940 British and German planes fought the Battle of Britain in the sky above the county. Families from the poor parts of London used to come every year to pick hops, which are used to make beer. Charles Dickens lived near Rochester, and Charles Darwin lived at Downe, which is now part of London.',
      places: 'Maidstone, Canterbury, Dover, Margate',
      know: ['The Channel Tunnel to France begins near Folkestone.', 'The Canterbury Tales, by Geoffrey Chaucer, are about pilgrims travelling to Becket’s grave.'],
    },
    lancashire: {
      text: 'Lancashire is a county in the north-west of England, between the Pennine hills and the Irish Sea. In the 1800s it was the centre of the world’s cotton industry. Blackpool, a famous seaside resort, is here.',
      stories: [
        ['The trial of the Pendle witches', 'In 1612 a young woman called Alizon Device, who lived near Pendle Hill, asked a travelling salesman for some pins. He refused, and soon afterwards he had what was probably a stroke. She believed that she had cursed him, and confessed. The officials questioned her family and neighbours, and more and more people were accused of witchcraft. The main witness in court was Alizon’s sister Jennet, who was only about nine. She stood on a table and accused her own mother, brother and others. Ten people were hanged, including her whole family. About 20 years later a boy accused a woman of the same name of being a witch, and she was put in prison.'],
      ],
      fits: 'Liverpool and Manchester belonged to Lancashire until 1974. Its damp air and fast streams were good for making cotton cloth. In the 1860s the American Civil War stopped the supply of cotton, and thousands of workers had no jobs or food. Every summer the factories of each town closed for a week, and many families went to Blackpool. Yorkshire, on the other side of the Pennines, is its old rival. In the Wars of the Roses, in the 1400s, two branches of the royal family, called Lancaster and York, fought for the throne.',
      places: 'Preston, Lancaster, Blackpool, Blackburn, Burnley',
      know: ['Blackpool Tower, opened in 1894, was inspired by the Eiffel Tower in Paris.', 'The red rose is the symbol of Lancashire, and the king has the title Duke of Lancaster.'],
    },
    leicestershire: {
      text: 'Leicestershire is a county in the middle of England. Its only city is Leicester.',
      stories: [
        ['The king who was found under a car park', 'King Richard III was killed at the Battle of Bosworth, in Leicestershire, on 22 August 1485. He was buried quickly in a church in Leicester that was later pulled down, and nobody knew exactly where. The writer Philippa Langley was sure that the grave was under a car park. She persuaded the university to dig there in August 2012, and on the first day they found a skeleton. It had a curved spine and wounds from battle. Its DNA matched that of a man in London, Michael Ibsen, who is descended from Richard’s sister. In March 2015 the king was buried again in Leicester Cathedral.'],
      ],
      fits: 'In 1841 Thomas Cook organised a train trip from Leicester to Loughborough for people who were campaigning against alcohol. This was the beginning of his travel company, one of the first in the world. Leicester used to be known for making socks, stockings and shoes. In 1972 Idi Amin, the ruler of Uganda, forced people of Asian origin to leave that country, and thousands settled in the city. Its celebrations of the Hindu festival of Diwali are among the largest outside India.',
      places: 'Leicester, Loughborough, Melton Mowbray',
      know: ['Melton Mowbray is famous for pork pies, and Stilton cheese is made near by.'],
    },
    lincolnshire: {
      text: 'Lincolnshire is a large, flat farming county on the east coast of England. The south is part of the Fens, wet land that was drained to grow crops. Its county town, Lincoln, has a famous cathedral.',
      stories: [
        ['The Dambusters', 'In the Second World War so many bombers flew from Lincolnshire that it was known as Bomber County. On the night of 16 May 1943, 19 planes, led by Guy Gibson, aged 24, left Scampton, near Lincoln. Their targets were large dams in Germany that supplied factories with water and power. The engineer Barnes Wallis had invented a bomb that bounced across the water like a stone. Two of the dams, the Möhne and the Eder, were broken. Of the 133 airmen 53 were killed. The floods killed about 1,600 people, many of whom were prisoners who had been forced to work in Germany.'],
      ],
      fits: 'Lincoln Cathedral had a very tall spire that is said to have made it the tallest building in the world for more than 200 years, until it fell in 1548. The scientist Isaac Newton was born at Woolsthorpe in 1642. According to the story he began to think about gravity when he saw an apple fall in the garden there. Margaret Thatcher, the first woman to be Britain’s prime minister, was born in Grantham, where her father had a shop. In the 1950s Grimsby was one of the largest fishing ports in the world. The Humber separates the county from Yorkshire.',
      places: 'Lincoln, Grimsby, Scunthorpe, Boston',
      know: ['Settlers from the town of Boston gave its name to Boston in the United States.'],
    },
    merseyside: {
      text: 'Merseyside is a county in the north-west of England, around the mouth of the river Mersey. It is made up of five boroughs, including the great port of Liverpool.',
      stories: [
        ['How the Beatles found their manager', 'Brian Epstein ran a record shop in Liverpool. Customers kept asking him about a local band called the Beatles. On 9 November 1961 he went to hear them at the Cavern, a hot, crowded club in a cellar near his shop. They wore leather jackets, and ate, joked and swore on stage. He liked their music and their humour, and became their manager. He got them a recording contract and persuaded them to wear suits. By April 1964 they had the five best-selling singles in the United States at the same time. They played at the Cavern almost 300 times.'],
      ],
      fits: 'The county was created in 1974 from parts of Lancashire and Cheshire. In the 1700s Liverpool grew rich from trade in sugar and cotton, and from carrying slaves from Africa to America. Between 1830 and 1930 about nine million people sailed from there to start a new life, most of them in North America. Many Irish people settled in the city after the famine of the 1840s. In April 1989, 97 Liverpool football supporters died after a crush at the Hillsborough stadium in Sheffield. In 2016 a jury decided that they had been unlawfully killed, and that the fans were not to blame.',
      places: 'Liverpool, Birkenhead, St Helens, Southport',
      know: ['The Grand National, a very difficult horse race over high fences, is held every April at Aintree.'],
    },
    norfolk: {
      text: 'Norfolk is a large, low-lying county on the east coast of England. Its county town is Norwich. It is known for the Broads, a network of lakes and rivers that is popular for boating.',
      stories: [
        ['Julian of Norwich', 'In May 1373 a woman in Norwich was so ill that everyone expected her to die. She had a series of 16 visions of Jesus, and then recovered. Later she chose to live alone in a small room attached to a church, so that she could pray and think about what she had seen. She wrote a book about it, Revelations of Divine Love. It is the oldest book in English that is known to have been written by a woman. Nobody is sure what her real name was. She is called Julian after the church, St Julian’s. Her best-known words are “All shall be well”.'],
      ],
      fits: 'In the Middle Ages Norwich was one of the largest and richest cities in England, because of the wool trade. Admiral Horatio Nelson, who defeated the French fleet at Trafalgar in 1805, was born at Burnham Thorpe in 1758. The royal family usually spends Christmas at Sandringham, a country house in the north-west. Thousands of grey seals have their young on the coast each winter. Suffolk is to the south.',
      places: 'Norwich, King’s Lynn, Great Yarmouth',
      know: ['The lakes of the Broads are not natural. In the Middle Ages people dug up peat to burn, and the holes later filled with water.'],
    },
    'north-yorkshire': {
      text: 'North Yorkshire is the largest county in England. It has the old city of York and two national parks, the Yorkshire Dales and the North York Moors.',
      stories: [
        ['Whitby and Dracula', 'In the summer of 1890 the Irish writer Bram Stoker stayed in Whitby, a fishing town on the coast. He saw the ruined abbey on the cliff above the harbour, and the churchyard with its old graves. In the local library he read a book that mentioned Dracula, a prince who had lived in what is now Romania in the 1400s. Stoker used the name for the vampire in the novel that he was writing. In the book, which came out in 1897, a ship is wrecked at Whitby in a storm, and Dracula leaps ashore in the shape of a large dog. Fans of the story come to the town every year, many of them dressed in black.'],
      ],
      fits: 'In the year 306 the Roman army declared Constantine emperor in York. The Vikings captured the city in 866 and called it Jorvik. York Minster is one of the largest medieval cathedrals in northern Europe. The books of James Herriot about the life of a country vet are based on the author’s own work around Thirsk. When King Henry VIII closed the monasteries in the 1530s, great abbeys such as Fountains and Rievaulx became ruins. The explorer James Cook learned to be a sailor in Whitby.',
      places: 'York, Middlesbrough, Harrogate, Scarborough',
      know: ['Guy Fawkes, who tried to blow up Parliament in 1605, was born in York.', 'Wensleydale cheese comes from one of the valleys of the Yorkshire Dales.'],
    },
    northamptonshire: {
      text: 'Northamptonshire is a long, narrow county in the East Midlands of England. For centuries it was famous for making shoes and boots. Its county town is Northampton.',
      stories: [
        ['The execution of Mary, Queen of Scots', 'Mary was Queen of Scotland, but her nobles rebelled and in 1568 she fled to England. Her cousin, Queen Elizabeth I, was afraid of her, because many Catholics thought that Mary should be queen of England. She kept Mary prisoner for almost 19 years. Then Mary was found guilty of helping a plot to kill Elizabeth. On 8 February 1587 she was beheaded at Fotheringhay Castle, in Northamptonshire. Witnesses wrote that when the executioner picked up her head he was left holding a wig, and that her little dog was found hiding under her skirts. In 1603 her son James became king of England as well as Scotland.'],
      ],
      fits: 'The county has borders with seven others. In June 1645 the army of Parliament won an important victory over King Charles I at Naseby, in the English Civil War. Factories in Northampton made millions of boots for British soldiers. Diana, Princess of Wales, is buried on an island in a lake at Althorp, her family’s home. In the 1930s so many Scottish workers moved to the new steelworks at Corby that the town was called “Little Scotland”.',
      places: 'Northampton, Kettering, Corby',
      know: ['The British Grand Prix is held at Silverstone, on the border with Buckinghamshire.'],
    },
    northumberland: {
      text: 'Northumberland is the most northerly county in England, next to Scotland. It has few people, long empty beaches and many castles.',
      stories: [
        ['Grace Darling’s sea rescue', 'Grace Darling was the daughter of a lighthouse keeper on the Farne Islands. Early on 7 September 1838 she looked out of a window and saw that a ship, the Forfarshire, had been wrecked on the rocks in a storm. Some people were still alive. She was 22. She and her father rowed almost a mile through huge waves to reach them, and in two journeys they brought nine people back to the lighthouse. Newspapers made her famous all over Britain. Artists came to paint her, and strangers wrote to ask for locks of her hair. She died of tuberculosis, a lung disease, in 1842, aged 26.'],
      ],
      fits: 'England and Scotland fought over this region for hundreds of years, and the town of Berwick-upon-Tweed is said to have changed hands 13 times. The Romans built Hadrian’s Wall in the AD 120s, and some of the best-preserved parts are here. In about 700 monks on the island of Lindisfarne made a beautifully decorated copy of the Gospels, which is now in the British Library. In September 2023 two men cut down a famous tree beside the wall, at Sycamore Gap. In 2025 they were sent to prison for more than four years.',
      places: 'Morpeth, Alnwick, Berwick-upon-Tweed',
      know: ['Alnwick Castle was used as Hogwarts in the first Harry Potter films.', 'The sky above the national park is among the darkest in England, and so it is a good place to see the stars.'],
      remember: 'The name means the land north of the river Humber. It was once a much larger kingdom, Northumbria.',
    },
    nottinghamshire: {
      text: 'Nottinghamshire is a county in the East Midlands of England. It is famous for the legend of Robin Hood, the outlaw who is said to have lived in Sherwood Forest.',
      stories: [
        ['The legend of Robin Hood', 'Everyone knows Robin Hood as a skilled archer who robbed the rich to help the poor, but nobody can prove that he really lived. He is first mentioned in a poem from about 1377. In the oldest stories he is an ordinary man and not a lord. Little John and the cruel sheriff of Nottingham are already there, but his love, Maid Marian, is not. Some of the stories take place in Yorkshire. Later writers added that he gave the money to the poor, and that he lived in the time of King Richard I. People say that he and his men hid in the Major Oak, a huge tree in Sherwood Forest about 1,000 years old. In June 2026 it was announced that the tree had died.'],
      ],
      fits: 'The city of Nottingham stands on soft sandstone, and more than 800 caves have been dug under it. In 1811 workers there began to break new machines that were taking away their jobs. They said that their leader was “Ned Ludd”, who had probably never existed. People who do not like new technology are still called Luddites. In August 1642 King Charles I raised his flag in Nottingham, and this was the start of the English Civil War. Lincolnshire is to the east and Derbyshire to the west.',
      places: 'Nottingham, Mansfield, Newark-on-Trent',
      know: ['The writer D. H. Lawrence was the son of a miner from Eastwood, and the poet Lord Byron lived at Newstead Abbey.', 'Boots, the chain of chemists, began as a small shop in Nottingham in 1849.'],
    },
    oxfordshire: {
      text: 'Oxfordshire is a county in the south of England, on the river Thames. It is best known for the city of Oxford and its university, the oldest in the English-speaking world.',
      stories: [
        ['How Alice in Wonderland began', 'Charles Dodgson taught mathematics at Oxford University. On 4 July 1862 he and a friend took three young sisters for a trip in a rowing boat on the Thames. They were the daughters of Henry Liddell, the head of his college. To entertain them he made up a story about a girl who falls down a rabbit hole. One of the sisters, Alice, who was ten, asked him to write it down for her. He did, and in 1865 it was published as Alice’s Adventures in Wonderland. He used the name Lewis Carroll.'],
      ],
      fits: 'There was teaching in Oxford by 1096. In February 1355 an argument about bad wine in a pub grew into a battle between students and townspeople, and about 90 people were killed. During the Civil War, in the 1640s, King Charles I made Oxford his capital. J. R. R. Tolkien, who wrote The Lord of the Rings, and C. S. Lewis, who wrote the Narnia books, were teachers at the university. They used to meet in a pub to read their work to each other. The Mini car is made at Cowley, on the edge of the city.',
      places: 'Oxford, Banbury, Abingdon',
      know: ['Winston Churchill, prime minister during the Second World War, was born at Blenheim Palace in 1874.', 'The White Horse at Uffington, a figure cut into a chalk hill, is about 3,000 years old.'],
    },
    rutland: {
      text: 'Rutland is the smallest historic county in England, only about 18 miles from north to south. It has about 41,000 people and two small towns, Oakham and Uppingham. In the middle is a very large reservoir, Rutland Water.',
      stories: [
        ['The county that disappeared and came back', 'In 1974 the government reorganised the counties of England. It decided that Rutland was too small to have its own council, and made it part of Leicestershire. Many people were angry, and kept campaigning for their county. In 1997 they succeeded, and Rutland became independent again. Its motto in Latin is Multum in Parvo, which means “much in little”. An unusual old custom takes place at Oakham Castle. Every member of the royal family or the nobility who visits the town for the first time has to give a horseshoe. More than 200 of them hang on the walls.'],
      ],
      fits: 'Rutland lies between Leicestershire, Lincolnshire and Northamptonshire. A valley was flooded in the 1970s to make Rutland Water, and the old church of Normanton now stands at the edge of the lake. Ospreys, large birds that eat fish, nest there again after they had been gone from England for about 150 years. In 2020 a farmer’s son found a Roman mosaic in a field, with scenes from the war between the Greeks and Troy. In 2021 the skeleton of an ichthyosaur, a sea reptile about ten metres long, was found in the mud of the reservoir.',
      places: 'Oakham, Uppingham',
    },
    shropshire: {
      text: 'Shropshire is a county in the west of England, on the border with Wales. It has hills, farms and small old towns. The Ironbridge Gorge is one of the places where the Industrial Revolution began.',
      stories: [
        ['The first iron bridge in the world', 'In 1709 Abraham Darby found a way to make good, cheap iron at Coalbrookdale. He used coke, which is made from coal, and not charcoal, which is made from wood. In 1779 his grandson, also called Abraham Darby, finished building the first large iron bridge in the world, over the river Severn near by. Nobody had made such a thing before, so the parts were joined together with methods that carpenters used for wood. Visitors came from all over Europe to see it. The village beside it is called Ironbridge, and it is now part of a World Heritage Site with several museums.'],
      ],
      fits: 'In the 700s King Offa of Mercia had a long bank and ditch built along the border with Wales, and parts of it can still be seen. The county has many castles. In Ludlow Castle lived Prince Edward, one of the two “princes in the Tower” who disappeared in London in 1483. The poet A. E. Housman wrote A Shropshire Lad, a famous collection of poems, in 1896. Sports games held at Much Wenlock from 1850 helped to give Pierre de Coubertin the idea for the modern Olympics. Cheshire is to the north.',
      places: 'Shrewsbury, Telford, Oswestry, Ludlow',
      know: ['Charles Darwin, who developed the theory of evolution, was born in Shrewsbury in 1809.'],
    },
    somerset: {
      text: 'Somerset is a county in the south-west of England. In the middle are the Levels, a flat, wet plain that often floods. It is known for cider, Cheddar cheese and the Glastonbury Festival.',
      stories: [
        ['King Alfred and the burnt cakes', 'In January 878 a Viking army made a surprise attack on Alfred, king of Wessex, the last English kingdom that had not been conquered. He escaped with a few men and hid at Athelney, an island in the marshes of Somerset. A famous story, first written down about 100 years later, says that he sheltered in the hut of a herdsman. The man’s wife asked him to watch her cakes while they baked. He was thinking about his troubles and let them burn, and she shouted at him, because she did not know who he was. In May he gathered an army and defeated the Vikings at the Battle of Edington.'],
      ],
      fits: 'Around the Levels are the hills of Exmoor, the Quantocks and the Mendips. In July 1685 rebels led by the Duke of Monmouth were defeated at Sedgemoor by the army of King James II. It is often called the last real battle fought in England. According to legend Joseph of Arimathea, who buried Jesus, brought the Holy Grail, the cup from the Last Supper, to Glastonbury. Bath, in the north, has Roman baths and elegant houses from the 1700s, and is a World Heritage Site. Devon is to the west.',
      places: 'Taunton, Bath, Weston-super-Mare, Yeovil',
      know: ['Cheddar cheese is named after a village in Somerset, beside a deep gorge with caves.', 'The Glastonbury Festival, one of the largest music festivals in the world, is held on a farm at Pilton.'],
    },
    'south-yorkshire': {
      text: 'South Yorkshire is a county in the north of England, made up of Sheffield, Doncaster, Rotherham and Barnsley. It grew rich from coal and steel.',
      stories: [
        ['Harry Brearley and stainless steel', 'Sheffield was famous for its knives, but they rusted easily. Harry Brearley was the son of a steelworker and had left school at 12. In 1913 he was trying to make a better steel for guns, and mixed it with a metal called chromium. According to the usual story he threw away the pieces that were no use for guns. Weeks later he noticed that one of them had not rusted. He saw that it would be ideal for knives and forks, but the company that he worked for was not interested. A friend at a cutlery factory helped him to make the first ones. The steel is now used all over the world.'],
      ],
      fits: 'Until 1974 the area was part of the West Riding of Yorkshire. On 18 June 1984, during a long national strike by coal miners, thousands of police and miners fought at the Orgreave coking plant near Rotherham. The mines and many steelworks closed. The film The Full Monty, from 1997, is about men in Sheffield who have lost their jobs. The St Leger, first run in 1776 in Doncaster, is the oldest of the five great English horse races known as the Classics. Part of the Peak District is inside Sheffield’s borders.',
      places: 'Sheffield, Doncaster, Rotherham, Barnsley',
      know: ['Sheffield FC, founded in 1857, is the oldest football club in the world.'],
    },
    staffordshire: {
      text: 'Staffordshire is a county in the West Midlands of England. It is known for the pottery made in and around Stoke-on-Trent, and for the beer made in Burton upon Trent.',
      stories: [
        ['The Staffordshire Hoard', 'On 5 July 2009 Terry Herbert was searching a field near Lichfield with an old metal detector. He began to find pieces of gold, and went on for five days until there was so much that he told the experts. It was the largest collection of Anglo-Saxon gold ever found, with more than 4,000 pieces. Most were decorations from swords, some with red stones called garnets, and had been made in the 500s and 600s. Nobody knows who buried them or why. Two museums bought the hoard for almost £3.3 million, and the money was shared by Herbert and the farmer who owned the field.'],
      ],
      fits: 'The potter Josiah Wedgwood opened his first factory in the area in 1759, and sold tea sets to Queen Charlotte. In 1787 he made a famous badge for the campaign against slavery, with a picture of a man in chains. Burton is good for making beer because of the minerals in its water. Samuel Johnson, who wrote the first great dictionary of English, was born in Lichfield in 1709. Alton Towers, in the north of the county, is one of Britain’s largest theme parks. Derbyshire is to the east.',
      places: 'Stafford, Stoke-on-Trent, Burton upon Trent, Lichfield',
      know: ['Lichfield Cathedral is the only medieval cathedral in England with three spires.'],
    },
    suffolk: {
      text: 'Suffolk is a county on the east coast of England. It has villages with pink-painted houses, large churches and quiet beaches. Lowestoft is the most easterly town in the United Kingdom.',
      stories: [
        ['The ship buried at Sutton Hoo', 'In 1939 Edith Pretty, a widow, wanted to know what was inside some old mounds of earth on her land at Sutton Hoo. She hired Basil Brown, a local man who had taught himself archaeology. In the largest mound he found the shape of a ship 27 metres long. The wood had rotted away, but rows of iron nails were still in place. In the middle was a grave full of treasure, with a helmet, a gold buckle, silver dishes and a sword. It was probably the grave of Rædwald, a king of East Anglia who died in about 624. She gave everything to the British Museum. The film The Dig, from 2021, tells the story.'],
      ],
      fits: 'Suffolk and Norfolk together are the old kingdom of East Anglia. The wool trade made villages such as Lavenham very rich in the 1400s and 1500s, and many of their wooden houses still stand. Dunwich was one of the largest ports in eastern England in the Middle Ages, until the sea washed most of it away. The composer Benjamin Britten started a music festival at Aldeburgh in 1948. Newmarket has been a centre of horse racing since the 1600s.',
      places: 'Ipswich, Bury St Edmunds, Lowestoft',
      know: ['The artist John Constable grew up beside the river Stour, and painted it in The Hay Wain and other famous pictures.'],
      remember: 'The name means “southern people”. Norfolk, to the north, means “northern people”.',
    },
    surrey: {
      text: 'Surrey is a county in the south-east of England, next to London. Many of its people travel to work in the capital. It has more trees for its size than any other county in England.',
      stories: [
        ['King John and Magna Carta', 'King John ruled England from 1199. His barons, the most powerful landowners, were angry about his high taxes and unfair punishments. In May 1215 they rebelled and took London. On 15 June he met them at Runnymede, a meadow beside the Thames in Surrey, and agreed to a list of promises, which became known as Magna Carta, or “Great Charter”. It said that no free man could be put in prison except by the law of the land. This meant that the king had to obey the law too. John soon persuaded the pope to cancel it, but it was issued again after he died. A few parts of it are still law.'],
      ],
      fits: 'In The War of the Worlds, a novel by H. G. Wells from 1898, invaders from Mars land on Horsell Common, near Woking. Wells lived in Woking at the time. The first mosque built in Britain for that purpose was opened there in 1889. Brooklands, near Weybridge, was the first purpose-built motor racing track in the world, in 1907. The Surrey Hills are popular with cyclists and walkers. Places such as Kew, Wimbledon and Croydon were once part of the county, and are now in London.',
      places: 'Guildford, Woking, Epsom',
      know: ['The Derby, the most famous flat horse race in Britain, is run at Epsom in June.'],
    },
    'tyne-and-wear': {
      text: 'Tyne and Wear is a county in the north-east of England, around the mouths of the rivers Tyne and Wear. Its largest cities are Newcastle upon Tyne and Sunderland. It was once a great centre of coal mining and shipbuilding.',
      stories: [
        ['The Jarrow March', 'In the 1930s there was very little work in many parts of Britain. The town of Jarrow, on the Tyne, had depended on one shipyard. When it closed, about 70% of the workers were unemployed. On 5 October 1936, 200 men set out to walk almost 300 miles to London to ask the government for help. Their member of Parliament, Ellen Wilkinson, walked part of the way with them. They carried a petition with about 11,000 names in a wooden box. The prime minister, Stanley Baldwin, refused to meet them, and they went home by train with nothing. But people have never forgotten the march.'],
      ],
      fits: 'The county was created in 1974 from parts of Northumberland and Durham. So much coal was shipped from the area that “taking coals to Newcastle” means taking something to a place that already has plenty. Hadrian’s Wall, the northern border of the Roman Empire, ended at Wallsend. In the 700s a monk at Jarrow called Bede wrote the first great history of the English people. In 1878 and 1879 Joseph Swan demonstrated his electric light bulb in the area, at about the same time as Thomas Edison in America.',
      places: 'Newcastle upon Tyne, Sunderland, Gateshead, South Shields',
      know: ['The Angel of the North, a steel statue 20 metres high, stands near Gateshead.', 'The Gateshead Millennium Bridge, for walkers and cyclists, tilts to let ships pass under it.'],
    },
    warwickshire: {
      text: 'Warwickshire is a county in the middle of England. William Shakespeare, the most famous writer in English, was born in Stratford-upon-Avon in 1564.',
      stories: [
        ['William Shakespeare in Stratford', 'William Shakespeare’s father made gloves in Stratford-upon-Avon and was an important man in the town. At 18 William married Anne Hathaway, who was 26 and already expecting a child. They had three children. By 1592 he was working in London as an actor and writer. His plays made him rich, and in 1597 he bought New Place, one of the largest houses in Stratford. He died there on 23 April 1616. In his will he left his wife his “second best bed”, and nobody is sure whether this was an insult or a loving gift. On his grave in the church is a curse on anyone who moves his bones.'],
      ],
      fits: 'Warwick Castle was the home of Richard Neville, the Earl of Warwick. In the 1400s he helped two kings to gain the throne, and was called the Kingmaker. The novelist George Eliot, who wrote Middlemarch, was really a woman called Mary Ann Evans, and grew up near Nuneaton. Birmingham was once partly in Warwickshire, but it and Coventry have been in the West Midlands since 1974. The Royal Shakespeare Company has its theatres in Stratford.',
      places: 'Warwick, Stratford-upon-Avon, Rugby, Nuneaton',
      know: ['Rugby football is named after Rugby School. According to the story a pupil called William Webb Ellis picked up the ball and ran with it in 1823.'],
    },
    'west-midlands': {
      text: 'The West Midlands is a county in the middle of England, with almost 3 million people. It is made up of the cities of Birmingham, Coventry and Wolverhampton and the towns between them.',
      stories: [
        ['The Lunar Society', 'In the second half of the 1700s a group of friends in and around Birmingham met regularly for dinner to discuss science. They called themselves the Lunar Society, because they met near the full moon, when there was enough light to ride home. James Watt had greatly improved the steam engine, and Matthew Boulton owned the factory where it was made. Josiah Wedgwood was a famous potter, Erasmus Darwin was a doctor and the grandfather of Charles Darwin, and Joseph Priestley had discovered oxygen. Their ideas helped to start the Industrial Revolution. In 1791 a mob burned down Priestley’s house, because he supported the French Revolution.'],
      ],
      fits: 'The county was created in 1974 from parts of Warwickshire, Staffordshire and Worcestershire. The area north-west of Birmingham is called the Black Country, probably because of its coal and smoke. In the 1800s factories here made metal goods for the whole world, such as pens, locks and chains. On 14 November 1940 German bombers destroyed much of Coventry and its cathedral. A new cathedral was built beside the ruins. The heavy metal band Black Sabbath came from Birmingham, and the series Peaky Blinders is set there.',
      places: 'Birmingham, Coventry, Wolverhampton, Solihull',
      know: ['Birmingham is said to have more miles of canal than Venice.', 'In a legend Lady Godiva rode naked through Coventry, to persuade her husband to lower the taxes.'],
      remember: 'The name is also used for a larger region that includes several counties around this one.',
    },
    'west-sussex': {
      text: 'West Sussex is a county on the south coast of England. The South Downs, a line of chalk hills, cross it from west to east. Its county town, Chichester, has a cathedral that can be seen from the sea.',
      stories: [
        ['The Roman palace under a field', 'In 1960 a workman who was digging a trench for a water pipe at Fishbourne, near Chichester, found some old tiles. Archaeologists discovered that a huge Roman palace lay under the field. It was built in about AD 75, and had around 100 rooms, gardens and heated baths. It is the largest Roman house that has been found north of the Alps. The floors are decorated with mosaics, pictures made of tiny stones, and one shows a boy riding on a dolphin. It may have belonged to Togidubnus, a British king who was a friend of the Romans. The palace burned down in about 270, and is now a museum.'],
      ],
      fits: 'Arundel Castle has been the home of the Dukes of Norfolk and their ancestors for hundreds of years. The painter J. M. W. Turner often stayed at Petworth House. The poet William Blake lived at Felpham for three years, and there he began the poem that became the hymn Jerusalem. A leg bone found at Boxgrove is about 480,000 years old, and is among the oldest human remains found in Britain. Surrey is to the north and East Sussex to the east.',
      places: 'Chichester, Crawley, Worthing, Horsham',
      know: ['Gatwick, the second busiest airport in Britain, is near Crawley.', 'Horse races and the Festival of Speed, for old and fast cars, are held at Goodwood, near Chichester.'],
    },
    'west-yorkshire': {
      text: 'West Yorkshire is a county in the north of England. It is made up of Leeds, Bradford, Wakefield, Kirklees and Calderdale. In the 1800s it was the centre of Britain’s wool industry.',
      stories: [
        ['The Brontë sisters', 'Charlotte, Emily and Anne Brontë grew up in the village of Haworth, beside the moors, where their father was the priest. As children they and their brother Branwell invented imaginary countries, and wrote stories about them in tiny books. At that time people did not take women writers seriously, so the sisters used men’s names. In 1847 three of their novels were published: Charlotte’s Jane Eyre, Emily’s Wuthering Heights and Anne’s Agnes Grey. But by the summer of 1849 Emily, Anne and Branwell had all died, probably of tuberculosis, a lung disease. Charlotte died in 1855, aged 38. Their house is now a museum.'],
      ],
      fits: 'Until 1974 the area belonged to the West Riding of Yorkshire. Fast streams from the Pennine hills drove the first machines in the mills. In the 1850s Titus Salt built a whole village, Saltaire, for the workers at his mill near Bradford, and it is now a World Heritage Site. From the 1950s many people came from Pakistan and India to work in the mills. Marks and Spencer began in 1884 as a stall in Leeds market. Around Wakefield farmers grow rhubarb in dark sheds, and pick it by candlelight.',
      places: 'Leeds, Bradford, Wakefield, Huddersfield, Halifax',
      know: ['Rugby league was founded at a hotel in Huddersfield in 1895.', 'Bradford was the UK City of Culture in 2025.'],
    },
    wiltshire: {
      text: 'Wiltshire is a county in the south-west of England, with wide chalk hills and few large towns. It has two of the most famous ancient monuments in Europe, the stone circles of Stonehenge and Avebury.',
      stories: [
        ['How Stonehenge was built', 'People began to build Stonehenge in about 3000 BC, first as a round bank and ditch. About 500 years later they put up the large stones. Many of these weigh about 25 tons, and were dragged from woods about 15 miles away. The smaller ones came from the west of Wales, about 150 miles away. The stones are lined up with the place where the Sun rises in midsummer and sets in midwinter, so it was probably used for ceremonies. Nobody knows exactly what they were. In 1915 a local man, Cecil Chubb, bought Stonehenge at an auction for £6,600, and three years later he gave it to the nation.'],
      ],
      fits: 'The stone circle at Avebury is so large that part of a village is inside it. Several white horses are cut into the chalk hills. The army uses much of Salisbury Plain for training, and the people of the village of Imber, who had to leave in 1943, were never allowed to go home. In March 2018 Russian agents used a nerve poison in Salisbury to try to kill Sergei Skripal, a former spy. He and his daughter survived, but a local woman, Dawn Sturgess, died later. Swindon grew up around the workshops of the Great Western Railway.',
      places: 'Trowbridge, Salisbury, Swindon, Chippenham',
      know: ['The spire of Salisbury Cathedral, 123 metres high, is the tallest in Britain.', 'The cathedral has one of the four copies of Magna Carta, the charter that King John agreed to in 1215, that still exist from that year.'],
    },
    worcestershire: {
      text: 'Worcestershire is a county in the west of England, on the river Severn. It has fruit farms, the Malvern Hills and the cathedral city of Worcester.',
      stories: [
        ['The story of Worcestershire sauce', 'In the 1830s two chemists in Worcester, John Lea and William Perrins, made a spicy sauce. According to the story on the bottle, a lord who had been in India asked them to copy a recipe. It tasted horrible, and they left the barrel in their cellar and forgot about it. When they tried it again months or years later, it had become delicious. Historians doubt that the lord ever existed. The sauce was sold from 1837, and is made from vinegar, anchovies, tamarind, onions and other things that the company keeps secret. People in many countries find the name hard to say. It is pronounced “wooster-sher”.'],
      ],
      fits: 'The composer Edward Elgar, who wrote Land of Hope and Glory, was born near Worcester in 1857 and loved the Malvern Hills. In September 1651 the last battle of the English Civil War was fought at Worcester. Charles II lost, and is said to have hidden in an oak tree in Shropshire while he was escaping. King John, who agreed to Magna Carta, is buried in Worcester Cathedral. Redditch once made most of the world’s needles. Herefordshire is to the west.',
      places: 'Worcester, Redditch, Kidderminster, Malvern',
      know: ['Plums, pears and asparagus are grown around Evesham.'],
    },
  },
  'scotland-council-areas': {
    aberdeen: {
      text: 'Aberdeen is a port on the north-east coast of Scotland, and the country’s third largest city. Many of its buildings are made of silvery grey granite. It has been the centre of Britain’s oil industry since the 1970s.',
      stories: [
        ['The Piper Alpha disaster', 'Piper Alpha was an oil platform in the North Sea, about 120 miles from Aberdeen. On 6 July 1988 one of its pumps was turned on. The night workers did not know that a safety valve had been taken off it for repair. Gas leaked out and exploded, and other platforms went on sending oil and gas to it, which fed the fire. Many men had to jump from a great height into the sea, where oil was burning. Of the 226 people on board 165 died, and so did two men in a rescue boat. It is the worst accident in the history of the oil industry at sea. The rules for safety were completely changed afterwards.'],
      ],
      fits: 'Aberdeen is called the Granite City. Much of the stone came from Rubislaw Quarry, one of the deepest holes ever dug by hand in Europe. The city lived from fishing and shipbuilding until oil was found under the North Sea around 1970. Companies are now building wind farms at sea as well. The university was founded in 1495. The singer Annie Lennox was born in Aberdeen. Aberdeenshire, a separate area, surrounds the city on the land side.',
      places: 'Aberdeen',
      know: ['When the Sun comes out after rain, the tiny crystals in the granite make the buildings sparkle.'],
    },
    aberdeenshire: {
      text: 'Aberdeenshire is a large area in the north-east of Scotland, around the city of Aberdeen, which is not part of it. It has farms, fishing towns, mountains and many castles.',
      stories: [
        ['Balmoral, the royal family’s Scottish home', 'Queen Victoria and Prince Albert loved the Scottish Highlands, and in 1852 they bought the Balmoral estate, beside the river Dee. The old house was too small, so Albert helped to design a new castle. After he died in 1861 the queen spent several months there each year. She became very close to a servant, John Brown, and people gossiped about it. The royal family still goes there every summer. Queen Elizabeth II died at Balmoral on 8 September 2022, aged 96. Farmers parked their tractors along the road to honour her as her coffin was driven to Edinburgh.'],
      ],
      fits: 'The county stretches from the Cairngorm mountains to the North Sea. Peterhead is one of the largest fishing ports in Europe. In 1057 King Macbeth, the real man behind Shakespeare’s play, was killed in battle at Lumphanan. Dunnottar Castle stands on a cliff above the sea. In 1652 the Scottish crown was smuggled out of it to hide it from the army of Oliver Cromwell. Many people speak Doric, the local form of the Scots language, and say “Fit like?” for “How are you?”.',
      places: 'Peterhead, Fraserburgh, Inverurie, Stonehaven',
      know: ['The Braemar Gathering, a famous Highland games with sports and dancing, is usually attended by the king.'],
    },
    angus: {
      text: 'Angus is an area on the east coast of Scotland, north of Dundee. It has good farmland near the sea, and valleys called glens that lead up into the hills.',
      stories: [
        ['The Declaration of Arbroath', 'In 1314 the Scottish king, Robert the Bruce, had defeated the English army at Bannockburn. But King Edward II of England still claimed to rule Scotland, and the pope supported him. On 6 April 1320 a letter from the Scottish nobles was sent to the pope from Arbroath Abbey. It asked him to accept that Scotland was an independent country with its own king. Its most famous words say that as long as a hundred of them were alive they would never give in to the English. They were not fighting for glory or riches, but for freedom. In 1328 England at last recognised Scotland’s independence.'],
      ],
      fits: 'The Picts, who lived here about 1,500 years ago, left carved stones with battle scenes and mysterious signs, and some of the best are at Aberlemno. J. M. Barrie, who wrote Peter Pan, was born in Kirriemuir in 1860. Queen Elizabeth II’s mother spent much of her childhood at Glamis Castle. Dundee was part of the county until it was given its own council. Aberdeenshire is to the north.',
      places: 'Forfar, Arbroath, Montrose',
      know: ['Arbroath smokies are haddock that have been smoked over a wood fire.', 'Aberdeen Angus cattle, known for their beef, are partly named after the county.'],
    },
    'argyll-and-bute': {
      text: 'Argyll and Bute is an area on the west coast of Scotland, with long arms of the sea and many islands, such as Mull, Islay, Jura and Iona.',
      stories: [
        ['George Orwell on the island of Jura', 'In 1946 the English writer George Orwell moved to Barnhill, a lonely farmhouse at the northern end of Jura. It had no electricity or telephone, and the nearest shop was about 25 miles away. He was ill with tuberculosis, a lung disease, but there he wrote his most famous novel, Nineteen Eighty-Four. It describes a country where the government watches everybody. In August 1947 he took his young son and other relatives out in a small boat. They came too near Corryvreckan, one of the largest whirlpools in the world, and were almost drowned. The book came out in 1949, and he died in January 1950.'],
      ],
      fits: 'From about AD 500 this was the centre of Dál Riata, a kingdom of the Gaels, who also lived in Ireland. They were called Scots, and gave the whole country its name. In 563 the Irish monk Columba founded a monastery on Iona, which helped to spread Christianity in Scotland. The Book of Kells, a beautiful copy of the Gospels, was probably begun there. Islay is known for whisky with a smoky taste. The composer Felix Mendelssohn wrote a famous piece of music after a visit to Fingal’s Cave, on the island of Staffa.',
      places: 'Lochgilphead, Dunoon, Oban, Helensburgh',
      know: ['Its coastline is so broken up that, with all the islands, it is longer than that of France.'],
    },
    clackmannanshire: {
      text: 'Clackmannanshire is a small area in the middle of Scotland, between Stirling and Fife. It is the smallest council area on the Scottish mainland, and people call it “the Wee County”, which means the little county.',
      stories: [
        ['The castle that was once called Gloom', 'Above the village of Dollar, at the edge of the Ochil Hills, is a castle that used to be called Castle Gloom. Two streams run past it, named Care and Sorrow. In the 1400s it came into the hands of the powerful Campbell family. In 1490 the first Earl of Argyll, the head of the family, asked the Scottish parliament to change the name to Castle Campbell. It is said that John Knox, who led the Protestant Reformation in Scotland, preached there in 1556. The castle was burned in 1654, during a war with Oliver Cromwell’s army, but its tower is still standing.'],
      ],
      fits: 'The Ochil Hills rise steeply behind the villages. Streams from the hills once turned the machines of many wool mills. Alloa, the main town, was known for beer, glass and coal. Alloa Tower was the home of the Erskine family, who looked after several Scottish kings and queens when they were children. In 1975 the county became part of a larger region, and in 1996 it got its own council back.',
      places: 'Alloa',
      know: ['The name comes from an old stone in the town of Clackmannan. It is said to have been sacred to a sea god called Manau or Mannan.'],
    },
    'dumfries-and-galloway': {
      text: 'Dumfries and Galloway is the south-west corner of Scotland, between England and the Irish Sea. It has farms, forests and quiet beaches.',
      stories: [
        ['The Lockerbie bombing', 'On the evening of 21 December 1988 a bomb exploded in the luggage of an American passenger plane, Pan Am Flight 103, which was flying from London to New York. It fell on the small town of Lockerbie. All 259 people on the plane and 11 people in the town were killed. Clothes and other belongings were scattered over the fields. Local women washed and ironed them, so that they could be returned to the families. In 2001 a Libyan intelligence officer, Abdelbaset al-Megrahi, was found guilty of the bombing. It is still the worst terrorist attack in British history.'],
      ],
      fits: 'In February 1306 Robert the Bruce killed his rival, John Comyn, in a church in Dumfries, and a few weeks later he was crowned king of Scots. Saint Ninian is said to have built the first Christian church in Scotland at Whithorn in about 400. The poet Robert Burns lived in Dumfries for the last years of his life, and died there in 1796. According to his family Kirkpatrick Macmillan, a local blacksmith, built the first bicycle with pedals in about 1839. Belted Galloway cattle are black with a broad white band around the middle.',
      places: 'Dumfries, Stranraer, Annan',
      know: ['Gretna Green, just over the border from England, became famous for weddings. From 1754 young couples from England went there because the marriage laws in Scotland were less strict.'],
    },
    dundee: {
      text: 'Dundee is a city on the east coast of Scotland, on the wide mouth of the river Tay. In the 1800s it was known for “jute, jam and journalism”. Jute is a plant fibre used to make sacks.',
      stories: [
        ['The Tay Bridge disaster', 'In 1878 a railway bridge almost two miles long was opened across the Tay at Dundee. It was then the longest in the world. On the evening of 28 December 1879 there was a violent storm. While a train was crossing, the middle part of the bridge fell into the water, and everyone on the train was killed, about 75 people. An inquiry found that it had been badly designed and built, and its engineer, Sir Thomas Bouch, died a few months later. The local poet William McGonagall wrote a poem about it. It is so clumsy that he is often called the worst poet in the world.'],
      ],
      fits: 'Whaling ships from Dundee brought back oil, which was used to soften jute, and the city made sacks and cloth for the whole world. Most of the workers in the jute mills were women. Janet Keiller and her son began to sell marmalade there in the 1790s. The publisher D. C. Thomson has made the children’s comic The Beano since 1938. In 2018 a new branch of the Victoria and Albert Museum in London, about design, opened beside the river. Fife is on the other side of the Tay.',
      places: 'Dundee',
      know: ['RRS Discovery, the ship that took Captain Scott to Antarctica in 1901, was built in Dundee and can be visited there.', 'The first Grand Theft Auto computer game was made in Dundee.'],
    },
    'east-ayrshire': {
      text: 'East Ayrshire is an inland area in the south-west of Scotland. Its main town is Kilmarnock. The poet Robert Burns lived here when he wrote many of his best-known poems.',
      stories: [
        ['Robert Burns becomes famous', 'Robert Burns was a farmer’s son, born in 1759. In his twenties he and his brother rented a poor farm at Mossgiel, near the village of Mauchline. He worked hard all day and wrote poems about the people and animals around him, in the Scots language. He also fell in love with a local girl, Jean Armour, but her father would not let them marry. He had almost no money and planned to leave for Jamaica. In July 1786 a printer in Kilmarnock published 612 copies of his poems. They sold out in a month, and he became famous and stayed in Scotland. In 1788 he and Jean were married.'],
      ],
      fits: 'The whisky Johnnie Walker began in 1820 in a grocer’s shop in Kilmarnock, and was bottled in the town until 2012. Alexander Fleming, who discovered penicillin, the first antibiotic, was born on a farm near Darvel in 1881. In the late 1600s Protestants called Covenanters, who refused to accept the king’s bishops, met in secret on the moors, and some were killed by soldiers. There used to be many coal mines around Cumnock.',
      places: 'Kilmarnock, Cumnock',
      know: ['Robert Burns wrote Auld Lang Syne, which people all over the world sing at New Year.'],
    },
    'east-dunbartonshire': {
      text: 'East Dunbartonshire is an area just north of Glasgow. Many of its people travel to work in the city. The Campsie Fells, a line of steep hills, rise behind its towns.',
      stories: [
        ['The Antonine Wall', 'In the AD 120s the Romans had built Hadrian’s Wall across the north of England. Around AD 142 the next emperor, Antoninus Pius, moved the border about 100 miles further north and ordered a new wall. It ran for 37 miles, from the river Clyde to the Firth of Forth, right across this area. It was made of turf, with a deep ditch in front and forts along it. After about 20 years the Romans gave it up and went back to Hadrian’s Wall. Parts of the wall can still be seen, and in Bearsden there are the remains of a Roman bath house. It has been part of a World Heritage Site since 2008.'],
      ],
      fits: 'The Forth and Clyde Canal, opened in 1790, passes through Kirkintilloch, where small cargo boats called puffers were built. The town did not allow any pubs from 1923 to 1967. Reservoirs near Milngavie store Glasgow’s drinking water, which comes from Loch Katrine, in the hills to the north. East Dunbartonshire and West Dunbartonshire were both once part of the old county of Dunbarton.',
      places: 'Kirkintilloch, Bearsden, Milngavie',
      know: ['The West Highland Way, a walk of 96 miles to Fort William, starts in Milngavie.'],
      remember: 'Milngavie is pronounced “mull-guy”.',
    },
    'east-lothian': {
      text: 'East Lothian is an area on the coast east of Edinburgh. It has rich farmland, sandy beaches and many golf courses.',
      stories: [
        ['The witch trials of North Berwick', 'In 1590 King James VI of Scotland sailed home from Denmark with his new wife, Anne, and their ships were caught in terrible storms. He believed that witches had caused them. People were arrested in and around North Berwick, and some were tortured. They confessed that they had met the devil in the church there on Halloween, and had thrown a cat into the sea to raise the storm. One of them was Agnes Sampson, a midwife and healer, who was questioned by the king himself and then executed. About 70 people were accused. James wrote a book about witches in 1597. It probably gave William Shakespeare ideas for the witches in Macbeth.'],
      ],
      fits: 'Several great battles were fought here, because the main road from England passes through. In September 1745 Bonnie Prince Charlie, who wanted to win back the throne for his family, defeated the government’s army at Prestonpans in about 15 minutes. According to legend the Scottish flag, a white cross on blue, comes from a cross of clouds that an army saw in the sky at Athelstaneford. John Muir, who helped to create America’s national parks, was born in Dunbar in 1838.',
      places: 'Haddington, Musselburgh, North Berwick, Dunbar',
      know: ['The Bass Rock, a small rocky island off the coast, has the largest colony of northern gannets in the world, with tens of thousands of nests.'],
    },
    'east-renfrewshire': {
      text: 'East Renfrewshire is an area just south of Glasgow. Most of its people live in suburbs such as Newton Mearns and Giffnock, and many work in the city. The south is open moorland.',
      stories: [
        ['From cotton mills to toilets', 'Barrhead and Neilston, two towns in East Renfrewshire, grew up around factories. In the late 1700s streams from the hills turned the machines of some of the first cotton mills in Scotland. A large one at Neilston, Crofthead Mill, went on making thread until the 1990s. In Barrhead a company called Shanks was started by a plumber, John Shanks, in the 1850s. He invented improved toilets that were flushed with water. His factory became one of the largest in the world for toilets, baths and basins, and its products were used in houses, hotels and ships. It closed in 1992.'],
      ],
      fits: 'The moor of Eaglesham has one of the largest wind farms on land in Europe, Whitelee, with 215 turbines. Visitors can walk and cycle on about 80 miles of paths among them. In May 1941 Rudolf Hess, the deputy of the German leader Adolf Hitler, flew to Scotland alone and landed by parachute near Eaglesham. He wanted to talk about peace, but he was arrested and kept in prison for the rest of his life. About half of Scotland’s Jewish people live in the area. Renfrewshire is to the west.',
      places: 'Giffnock, Newton Mearns, Barrhead',
    },
    edinburgh: {
      text: 'Edinburgh is the capital of Scotland, on the east coast near the Firth of Forth. Its castle stands on a steep volcanic rock in the middle of the city.',
      stories: [
        ['Burke and Hare', 'In the 1820s doctors in Edinburgh needed dead bodies to teach their students, but the law allowed them only a few. William Hare kept a lodging house. In November 1827 one of his lodgers died, owing him rent. He and his friend William Burke sold the body to a famous teacher, Dr Robert Knox, for more than £7. It was such easy money that they began to murder people. In less than a year they killed 16, mostly poor people whom they made drunk first. When they were caught Hare gave evidence against Burke and was let go. Burke was hanged in January 1829, and his skeleton is still in the university’s museum.'],
      ],
      fits: 'The narrow streets of the medieval Old Town are on one side of a valley, and the elegant New Town, begun in 1767, is on the other. Both are part of a World Heritage Site. In the 1700s great thinkers such as the philosopher David Hume and the economist Adam Smith worked in the city. In 1566, in Holyrood Palace, a group of nobles murdered David Rizzio, the secretary of Mary, Queen of Scots, in front of her. Glasgow, about 45 miles to the west, is larger, and the two cities are old rivals.',
      places: 'Edinburgh',
      know: ['Every August it holds several arts festivals at once, and together they are the largest in the world.', 'The Scottish Parliament, which had closed in 1707, met again in the city from 1999.'],
    },
    falkirk: {
      text: 'Falkirk is an area in the middle of Scotland, between Edinburgh and Glasgow. It is known for the Falkirk Wheel, which lifts boats between two canals, and the Kelpies, two huge steel horses’ heads.',
      stories: [
        ['The Battle of Falkirk', 'In 1297 William Wallace had defeated an English army at Stirling Bridge and become the leader of Scotland. The next year King Edward I of England came north himself with a much larger army. They met near Falkirk on 22 July 1298. Wallace placed his men in four tight circles with long spears pointing outwards, and the English knights on horseback could not break through. Then Edward ordered his archers to shoot. When enough of the Scots had fallen, the horsemen charged again and won the battle. Wallace escaped, but in 1305 he was captured and executed in London.'],
      ],
      fits: 'The Antonine Wall, built by the Romans in about AD 142, crosses the area, because this is one of the narrowest parts of Scotland. For the same reason the Forth and Clyde Canal and the Union Canal meet here. The Falkirk Wheel, opened in 2002, is the only turning boat lift of its kind in the world. The Carron ironworks, founded in 1759, made guns for the navy and later red telephone boxes. Scotland’s only oil refinery, at Grangemouth, stopped refining oil in 2025. Stirling is to the north.',
      places: 'Falkirk, Grangemouth, Bo’ness',
      know: ['The Kelpies are 30 metres high and were finished in 2013. In Scottish stories a kelpie is a water spirit in the form of a horse, which drowns people who ride it.'],
    },
    fife: {
      text: 'Fife is a peninsula on the east coast of Scotland, between the Firth of Forth and the Firth of Tay. It is known for the old university town of St Andrews, the home of golf.',
      stories: [
        ['The sailor who inspired Robinson Crusoe', 'Alexander Selkirk, a shoemaker’s son from Lower Largo, in Fife, went to sea. In 1704 his ship stopped at an island in the Pacific Ocean, hundreds of miles from Chile. He thought that the ship was not safe, quarrelled with the captain and asked to be left behind. When it was about to leave he changed his mind, but the captain would not take him back. He lived there alone for more than four years. He hunted wild goats, and tamed cats to keep the rats away. An English ship rescued him in 1709. His story probably gave Daniel Defoe the idea for the novel Robinson Crusoe, published in 1719.'],
      ],
      fits: 'Fife is often called “the Kingdom”, because it is said to have been a kingdom of the Picts, a people of ancient Scotland. Many Scottish kings, including Robert the Bruce, were buried in Dunfermline Abbey. Andrew Carnegie, the son of a poor weaver, was born in Dunfermline in 1835. He became very rich from steel in America, and paid for more than 2,500 public libraries. St Andrews University, founded in 1413, is the oldest in Scotland, and Prince William and Catherine met there as students. Three great bridges join Fife to the Edinburgh area.',
      places: 'Glenrothes, Dunfermline, Kirkcaldy, St Andrews',
      know: ['The economist Adam Smith was born in Kirkcaldy in 1723.', 'Golf has been played at St Andrews since the 1400s.'],
    },
    glasgow: {
      text: 'Glasgow is the largest city in Scotland, on the river Clyde in the west of the country. In the early 1900s about a fifth of all the ships in the world were built on the Clyde.',
      stories: [
        ['Charles Rennie Mackintosh and the school of art', 'In the 1890s Charles Rennie Mackintosh was a young architect in Glasgow. He, his friend Herbert MacNair and two sisters, Margaret and Frances Macdonald, created a new style with long, elegant lines. They became known as “The Four”, and Mackintosh married Margaret. His greatest work was a new building for the Glasgow School of Art, finished in 1909. He also designed tea rooms for a businesswoman, Kate Cranston. Later he found little work and died poor in 1928, but today he is admired all over the world. Fires badly damaged the art school in 2014, and again in 2018, when the repairs were nearly finished.'],
      ],
      fits: 'Glasgow grew rich in the 1700s from trade in tobacco, which slaves in America had grown, and later from cotton, engines and ships. So many people came from Ireland and the Scottish Highlands to find work that the slums were among the worst in Europe. The two great football clubs, Celtic and Rangers, have been rivals since the 1880s, and part of the reason was the division between Catholics and Protestants. In 1915 women such as Mary Barbour led a strike of about 20,000 households who refused to pay higher rents. The city held the Commonwealth Games in 2014 and again in 2026.',
      places: 'Glasgow',
      know: ['Its underground railway, opened in 1896, is the third oldest in the world, after those of London and Budapest.'],
    },
    highland: {
      text: 'Highland is the largest council area in the United Kingdom. It covers most of the north of Scotland and is larger than Wales, but has only about 235,000 people. Britain’s highest mountain, Ben Nevis, and Loch Ness are here.',
      stories: [
        ['The Battle of Culloden', 'In 1688 King James VII of Scotland, who was also James II of England, had lost his throne. In 1745 his grandson, Charles Edward Stuart, known as Bonnie Prince Charlie, came to Scotland to win it back. Many Highland clans fought for him. On 16 April 1746 his tired and hungry army met the government’s army on a moor near Inverness. The battle lasted less than an hour, and about 1,500 of his men were killed or wounded. The government had many of the survivors hunted down. Charles escaped, partly thanks to Flora MacDonald, who took him by boat to the Isle of Skye, dressed as her maid.'],
      ],
      fits: 'After the battle the government tried to destroy the power of the clans, and for a time Highland men were not allowed to wear tartan. From the late 1700s landowners forced thousands of families from their homes to make room for sheep. This is called the Highland Clearances, and many people went to Canada and Australia. Stories of a monster in Loch Ness became famous in 1933. A well-known photograph of it, from 1934, turned out to be a toy submarine with a model head. John o’ Groats is near the north-east tip of the mainland.',
      places: 'Inverness, Fort William, Wick, Thurso',
    },
    inverclyde: {
      text: 'Inverclyde is a small area in the west of Scotland, on the south side of the river Clyde, where it widens into the sea. Its main town is Greenock.',
      stories: [
        ['James Watt and the steam engine', 'James Watt was born in Greenock in 1736. A story says that as a boy he watched the steam from a kettle for an hour, and his aunt told him off for being lazy. He became an instrument maker in Glasgow. In the winter of 1763 to 1764 he was asked to repair a model of a steam engine, and noticed that it wasted most of its steam. In 1765, during a walk, he had the idea of cooling the steam in a separate container. With his partner Matthew Boulton he sold hundreds of the new engines, which were soon driving factories all over Britain. The watt, the unit of power, is named after him.'],
      ],
      fits: 'The Clyde becomes deep enough here for large ships. In the 1800s and early 1900s huge numbers of people sailed from Greenock to begin a new life in North America. In 1812 the Comet, the first successful passenger steamboat in Europe, was built in Port Glasgow. Shipbuilding and sugar refining were the main industries, and later the computer company IBM had a large factory. Most of these jobs have gone. On a hill above Greenock a large cross remembers the French sailors who died fighting beside the British in the Second World War.',
      places: 'Greenock, Gourock, Port Glasgow',
    },
    midlothian: {
      text: 'Midlothian is an area just south of Edinburgh. It has small towns that grew up around coal mines, and the Pentland Hills are on its western side.',
      stories: [
        ['Dolly the sheep', 'On 5 July 1996 a lamb was born at the Roslin Institute, a research centre near the village of Roslin. It was the first mammal to be cloned from a cell of an adult animal, which means that it was an exact copy of another sheep. Ian Wilmut and Keith Campbell led the team, and it had taken 277 attempts. The cell came from a sheep’s udder, so they named the lamb after the singer Dolly Parton. When they announced it in February 1997 the news went all over the world, and people argued about whether humans might be cloned one day. Dolly had six lambs. She died in 2003 and is in the National Museum of Scotland, in Edinburgh.'],
      ],
      fits: 'The old county of Midlothian included Edinburgh itself, and was also called Edinburghshire. Monks at Newbattle were digging coal in the area by the 1200s. Until 1799 the law did not allow miners to leave their mine, so they lived almost like slaves. The mine at Newtongrange, the Lady Victoria, is now the National Mining Museum. Rosslyn Chapel, begun in 1446, is covered with strange carvings, and is in the novel and film The Da Vinci Code.',
      places: 'Dalkeith, Penicuik, Bonnyrigg',
    },
    moray: {
      text: 'Moray is an area on the north-east coast of Scotland. It has beaches, farmland and part of the Cairngorm mountains. About half of all the distilleries that make Scotch malt whisky are here, most of them near the river Spey.',
      stories: [
        ['The real Macbeth', 'In William Shakespeare’s play Macbeth murders old King Duncan in his bed. The real story was different. Macbeth was the ruler of Moray, and in August 1040 he defeated and killed King Duncan I, who was still a young man, in a battle near Elgin. He then ruled Scotland for 17 years, and was secure enough to travel to Rome, where he gave money to the poor. In 1057 he was killed in battle by the men of Duncan’s son Malcolm. His wife was called Gruoch. Shakespeare wrote the play in about 1606, when a Scottish king, James, ruled England. James believed that he was descended from Banquo, a character in the play who probably never existed.'],
      ],
      fits: 'In the Middle Ages Moray was much larger, and almost a kingdom of its own. In 1390 Alexander Stewart, a son of the king who was known as the Wolf of Badenoch, burned Elgin and its great cathedral because of a quarrel with the bishop. The ruins can still be visited. The dry climate is good for growing barley, which whisky is made from. At Findhorn a community was started in 1962 by people who wanted to live close to nature. Bottlenose dolphins can often be seen from the shore.',
      places: 'Elgin, Forres, Buckie',
    },
    'western-isles': {
      text: 'Na h-Eileanan Siar is the Gaelic name of the Outer Hebrides, or Western Isles, a chain of islands off the north-west coast of Scotland. They include Lewis and Harris, North Uist, South Uist and Barra. A larger share of people speak Gaelic here than anywhere else.',
      stories: [
        ['The ship full of whisky', 'In February 1941, during the Second World War, a cargo ship called the SS Politician ran aground near the small island of Eriskay. It was on its way to Jamaica and America, and on board were about 260,000 bottles of whisky. The crew were rescued. Whisky was very hard to get because of the war, so the islanders rowed out at night and helped themselves to thousands of bottles. They hid them in caves, under beds and even in the ground. The customs officers searched the houses, and some men were sent to prison. The writer Compton Mackenzie turned the story into a funny novel, Whisky Galore, which was made into a film.'],
      ],
      fits: 'The islands stretch for about 130 miles. Vikings settled there, and Norway ruled them until 1266. In the north most people are Protestant, and many do not work on Sundays. In the south most are Catholic. In the early hours of 1 January 1919 a ship called the Iolaire sank near Stornoway. It was bringing sailors home from the First World War, and about 200 of them drowned within sight of land. The last people of the distant islands of St Kilda left in 1930, because life there had become too hard. On Barra planes land on the beach.',
      places: 'Stornoway',
      know: ['Harris Tweed, a woollen cloth, must by law be woven by hand at the weavers’ homes on these islands.', 'The Calanais standing stones, on Lewis, were put up in about 2900 BC, before the great stones of Stonehenge.'],
    },
    'north-ayrshire': {
      text: 'North Ayrshire is an area on the west coast of Scotland, on the Firth of Clyde. It includes the island of Arran and the two smaller islands called the Cumbraes.',
      stories: [
        ['The Battle of Largs', 'In the 1200s Norway ruled the islands off the west coast of Scotland. King Alexander III of Scotland wanted them. In 1263 King Haakon IV of Norway arrived with a fleet of 120 ships or more. While they were anchored near Largs a storm drove several of them on to the beach, and on 2 October there was fighting between the Norwegians and the Scots. Neither side clearly won, but Haakon had to turn back, and he died in Orkney that December. In 1266 his son agreed to give the islands to Scotland in return for money. A tall tower at Largs, known as the Pencil, remembers the battle.'],
      ],
      fits: 'Families from Glasgow used to come to the towns on this coast by steamer for their summer holidays. Arran has mountains in the north and farmland in the south. In 1787 the geologist James Hutton found rocks there that helped him to show that the Earth is far older than people thought. In the 1870s Alfred Nobel, the Swede who invented dynamite, built an explosives factory among the sand dunes at Ardeer. It became one of the largest in the world. Argyll and Bute is to the west.',
      places: 'Irvine, Largs, Kilwinning',
      know: ['Arran is often called “Scotland in miniature”, because it has many kinds of Scottish landscape in a small space.'],
    },
    'north-lanarkshire': {
      text: 'North Lanarkshire is an area east of Glasgow. Its towns, such as Motherwell, Airdrie and Coatbridge, grew up around coal mines, ironworks and steelworks.',
      stories: [
        ['The end of the Ravenscraig steelworks', 'Ravenscraig, in Motherwell, was a huge steelworks that opened in the 1950s and employed thousands of people. Its steel was used for ships and cars. In the 1980s and early 1990s other countries were producing steel more cheaply, and people campaigned for years to keep it open. But the last steel was made there on 24 June 1992. It was the end of large-scale steelmaking in Scotland, and many families lost their income. In July 1996 thousands of people came to watch the three tall cooling towers being blown up. A college, sports centre and new houses have been built on part of the site.'],
      ],
      fits: 'In the 1800s there were so many blast furnaces in Coatbridge that the sky was red at night. Many people came to work here from Ireland, and some from Lithuania. Two of Britain’s greatest football managers grew up in the mining villages: Matt Busby, of Manchester United, and Jock Stein, of Celtic. Cumbernauld was built as a new town from 1955. The film Gregory’s Girl, from 1981, about teenagers and football, was made there. Glasgow is to the west.',
      places: 'Motherwell, Airdrie, Coatbridge, Cumbernauld',
    },
    orkney: {
      text: 'Orkney is a group of about 70 islands off the north coast of Scotland, and about 20 of them have people living on them. The islands are green and mostly flat, with some of the best-preserved Stone Age monuments in Europe.',
      stories: [
        ['The Stone Age village of Skara Brae', 'In the winter of 1850 a great storm blew the sand and grass off a mound beside the sea on the largest island. Under it was a village of stone houses that had been covered for thousands of years. People had lived there from about 3180 to 2500 BC, before the pyramids of Egypt were built. There are eight houses, joined by covered passages. There were few trees on the islands, so the furniture was made of stone too, and beds, shelves and fireplaces can still be seen. Tools, jewellery and dice were found there. Nobody knows for certain why the people left.'],
      ],
      fits: 'Skara Brae belongs to a World Heritage Site with a tomb, Maeshowe, and two circles of standing stones. In the 1100s Vikings broke into Maeshowe and scratched messages on the walls. Orkney was ruled from Norway for centuries. In 1468 the king of Denmark and Norway promised it to Scotland as security until he paid the money for his daughter’s wedding to the Scottish king, and he never paid. In 1919 the German navy sank more than 50 of its own ships in the harbour of Scapa Flow, so that the British could not have them. In the Second World War Italian prisoners built a beautiful chapel from two metal huts.',
      places: 'Kirkwall, Stromness',
      know: ['At Christmas and New Year hundreds of people take part in the Ba’, a rough ball game through the streets of Kirkwall.'],
      remember: 'Orkney is close to the Scottish mainland, and Shetland is much further north.',
    },
    'perth-and-kinross': {
      text: 'Perth and Kinross is a large area in the middle of Scotland. It includes low farmland in the south and east, and Highland mountains and lochs in the north and west.',
      stories: [
        ['The Stone of Destiny', 'For centuries the kings of Scots were crowned at Scone, near Perth, sitting on a block of sandstone called the Stone of Destiny. In 1296 King Edward I of England invaded Scotland and took the stone to London. A wooden chair was made to hold it, and English and British kings and queens have been crowned on it in Westminster Abbey ever since. On Christmas Day 1950 four Scottish students broke in and took it back to Scotland, but it was found a few months later. In 1996 the government officially returned it. It went to London for the coronation of King Charles III in 2023. Since 2024 it has been on show in a museum in Perth.'],
      ],
      fits: 'The Highland Boundary Fault, a great crack in the Earth, divides the Highlands from the Lowlands and crosses this area. In May 1559 John Knox, the leader of the Protestants in Scotland, preached in Perth. Afterwards a crowd destroyed the religious houses of the town, and this began the Scottish Reformation. In 1568 Mary, Queen of Scots escaped by boat from a castle on an island in Loch Leven, where she was a prisoner. The yew tree in the churchyard at Fortingall may be 2,000 years old or more. Angus is to the east.',
      places: 'Perth, Crieff, Pitlochry',
      know: ['The famous golf courses of Gleneagles are here.'],
    },
    renfrewshire: {
      text: 'Renfrewshire is an area just west of Glasgow. Its main town, Paisley, was once famous all over the world for cloth and thread. Glasgow Airport is here.',
      stories: [
        ['The snail in the bottle', 'On 26 August 1928 May Donoghue, a shop assistant from Glasgow, met a friend in a café in Paisley. The friend bought her a bottle of ginger beer. When she had drunk some of it, the remains of a dead snail came out of the bottle, and she became ill. She could not take the café to court, because she had not paid for the drink herself. So she sued the company that had made it. The case went to the highest court in Britain, the House of Lords, and in 1932 it decided in her favour. It ruled that companies must take care not to harm the people who use their products. Law students in many countries still learn about it.'],
      ],
      fits: 'In the 1800s weavers in Paisley made soft shawls with a curved pattern like a drop, copied from shawls from Kashmir in India. It is still called the Paisley pattern. Later two local companies, Coats and Clark, made most of the world’s cotton sewing thread. In 1697 seven people from the area were found guilty of witchcraft after an 11-year-old girl had accused them. The Stewart family, who became kings of Scotland and later of England too, had their lands here. Inverclyde is to the west.',
      places: 'Paisley, Johnstone, Renfrew',
      know: ['Paisley is the largest town in Scotland that is not a city.'],
    },
    'scottish-borders': {
      text: 'The Scottish Borders is a large area of hills, rivers and small towns in the south-east of Scotland, next to England. The river Tweed runs through it.',
      stories: [
        ['The heart of Robert the Bruce', 'Robert the Bruce won Scotland’s independence from England. He had always wanted to go to the Holy Land, but he died in 1329 without having done so. He had asked his friend Sir James Douglas to carry his heart there. The heart was put in a silver case, and Douglas set out. In Spain in 1330 he joined a battle against the Muslim rulers of Granada, and was killed. The heart was brought back to Scotland and buried in Melrose Abbey, and the rest of his body is in Dunfermline. In 1996 archaeologists found a small lead container under the floor of the abbey. It was buried again two years later, and a stone marks the place.'],
      ],
      fits: 'For about 300 years, until 1603, families called reivers on both sides of the border made their living by stealing cattle. Every summer many towns still hold a Common Riding, when hundreds of people ride around the edge of the town’s land. In the past they did this to make sure that nobody had taken any of it. Sir Walter Scott, who wrote Ivanhoe, built his house at Abbotsford, near Melrose. The mills of the area made woollen cloth such as tweed. A railway from Edinburgh opened again in 2015, after the old one had closed in 1969.',
      places: 'Hawick, Galashiels, Peebles, Kelso',
      know: ['Four great abbeys, at Melrose, Kelso, Jedburgh and Dryburgh, were ruined in wars with England.', 'Rugby sevens, a fast form of rugby with seven players in each team, was invented in Melrose in 1883.'],
    },
    shetland: {
      text: 'Shetland is a group of about 100 islands between Scotland and Norway, and the most northerly part of the United Kingdom. People live on 16 of them.',
      stories: [
        ['The Shetland Bus', 'In April 1940, during the Second World War, Germany invaded Norway. Shetland is only about 200 miles away. Norwegian sailors began to cross the sea in small fishing boats, in the dark winter months and through terrible storms. They took secret agents, weapons and radios to Norway, and brought back people who were in danger. They crossed so often that it was called the Shetland Bus. The best-known captain, Leif Larsen, made 52 trips. After ten boats and 44 men had been lost, the United States gave them three fast naval ships in 1943. After that no more men were lost. There is a memorial in Scalloway.'],
      ],
      fits: 'The islands belonged to Norway until 1469, and many names and customs are Norse. In midsummer it hardly gets dark. Large amounts of oil were found in the sea near by in the 1970s, and a huge terminal was built at Sullom Voe. The islanders made the oil companies pay money that is still used for sports centres and care homes. Fair Isle, a tiny island between Shetland and Orkney, is famous for its patterned jumpers. The crime series Shetland is set on the islands.',
      places: 'Lerwick',
      know: ['On the last Tuesday of January people in Lerwick dress as Vikings and burn a copy of a Viking ship. The festival is called Up Helly Aa.', 'Shetland ponies, one of the smallest breeds of horse, come from here.'],
      remember: 'On many maps Shetland is drawn in a box, because it is so far north.',
    },
    'south-ayrshire': {
      text: 'South Ayrshire is an area on the south-west coast of Scotland. The poet Robert Burns was born here, in the village of Alloway, in 1759. It has several famous golf courses.',
      stories: [
        ['Robert Burns’s poem about Tam o’ Shanter', 'Robert Burns wrote Tam o’ Shanter in 1790, and set it near the place where he was born. Tam is a farmer who drinks for too long in a pub in Ayr, although his wife has warned him. On the way home through a storm he sees a light in the ruined church of Alloway. Witches are dancing inside, and the devil is playing the bagpipes. Tam shouts to a pretty young witch, and they all chase him. Witches cannot cross running water, so he rides for the bridge over the river Doon. He escapes, but one of them pulls off his horse’s tail. The church and the bridge are still there.'],
      ],
      fits: 'Robert the Bruce, who became king of Scots in 1306, may have been born at Turnberry Castle. Donald Trump owns the golf course beside its ruins. Most of the stones used in the sport of curling are made from the granite of Ailsa Craig, a small, steep island off the coast. The only time that Elvis Presley is known to have been in Britain was a short stop at Prestwick airport in March 1960. East Ayrshire is inland, and Dumfries and Galloway is to the south.',
      places: 'Ayr, Prestwick, Troon',
      know: ['The first Open Championship, the oldest golf tournament in the world, was played at Prestwick in 1860.'],
    },
    'south-lanarkshire': {
      text: 'South Lanarkshire is an area in the south of Scotland. It stretches from the edge of Glasgow to the hills where the river Clyde begins.',
      stories: [
        ['Robert Owen and the model village', 'New Lanark is a village built in 1786 around cotton mills beside the Clyde. Robert Owen took charge of it in 1800. In other factories young children often worked for 14 hours a day in terrible conditions. Owen would not employ children under ten. He shortened the working day, gave the workers decent homes and free medical care, and sold them good food at fair prices. In 1816 he opened a school that had the first class for infants in Britain, with singing and dancing. The mills still made a profit, and visitors came from all over Europe to see how it was done. New Lanark is now a World Heritage Site.'],
      ],
      fits: 'In May 1297 William Wallace killed the English sheriff of Lanark, and this helped to start the Wars of Scottish Independence. A story written much later says that the sheriff had murdered his wife. David Livingstone, the explorer of Africa, was born in Blantyre in 1813. His family of nine lived in one room, and he worked in a cotton mill from the age of ten. East Kilbride became Scotland’s first new town in 1947. The Scottish Borders are to the south-east.',
      places: 'Hamilton, East Kilbride, Lanark',
    },
    stirling: {
      text: 'Stirling is a large area in the middle of Scotland, with a small city of the same name. It includes part of Loch Lomond and the mountains around it. Stirling Castle stands on a high rock above the river Forth.',
      stories: [
        ['The Battle of Bannockburn', 'In 1314 most of Scotland was under King Robert the Bruce, but an English army still held Stirling Castle. King Edward II of England came north to save it with an army perhaps twice as large as Bruce’s. On 23 June an English knight, Henry de Bohun, saw Bruce on a small horse and charged at him with his lance. Bruce moved aside and killed him with one blow of his axe. The next day the Scottish soldiers, in tight groups with long spears, pushed the English back against a stream called the Bannock Burn, where they had no room to fight. Edward fled, and thousands of his men died. It was the greatest victory in Scotland’s fight for independence.'],
      ],
      fits: 'For centuries Stirling had the lowest bridge over the Forth, so whoever held the castle controlled the way between the north and south of Scotland. In September 1297 William Wallace defeated the English at Stirling Bridge, and the tall Wallace Monument was built near by in the 1860s. Mary, Queen of Scots was crowned in the castle in 1543, when she was nine months old. The outlaw Rob Roy MacGregor is buried at Balquhidder. Fife and Clackmannanshire are to the east.',
      places: 'Stirling, Dunblane, Callander',
      know: ['An old saying is that whoever holds Stirling holds Scotland.'],
    },
    'west-dunbartonshire': {
      text: 'West Dunbartonshire is a small area west of Glasgow, between the river Clyde and Loch Lomond. Its towns, Clydebank and Dumbarton, were famous for building ships.',
      stories: [
        ['The bombing of Clydebank', 'Clydebank had a huge shipyard and other factories that were important in the Second World War. On the nights of 13 and 14 March 1941 hundreds of German bombers attacked it. Stores of wood and whisky caught fire, and the flames could be seen from very far away. More than 500 people were killed. Of about 12,000 houses in the town only seven or so were not damaged, and tens of thousands of people lost their homes. The shipyard itself was not badly hit, and work began again within days. It was the worst air raid on Scotland in the war.'],
      ],
      fits: 'Dumbarton Castle stands on a rock beside the Clyde. It was the chief fortress of the Britons, who ruled this area for centuries, until Vikings captured it in 870. The Cutty Sark, a famous fast sailing ship that is now in London, was built in Dumbarton in 1869. The American company Singer had the largest sewing machine factory in the world in Clydebank. In 1971 the government planned to close shipyards on the Clyde. The workers did not go on strike, but went on building ships, and saved the yards.',
      places: 'Dumbarton, Clydebank, Alexandria',
      know: ['The great ocean liners Queen Mary and Queen Elizabeth were built in Clydebank in the 1930s.'],
    },
    'west-lothian': {
      text: 'West Lothian is an area between Edinburgh and Glasgow. Its largest town is Livingston. The old town of Linlithgow has a ruined royal palace, where Mary, Queen of Scots was born in 1542.',
      stories: [
        ['The first oil industry in the world', 'Before electricity people needed oil for their lamps, and much of it came from whales. In 1850 the Scottish chemist James Young found a way to get oil from coal, and the next year he opened a factory in Bathgate. Later it was made from shale, a kind of rock that was dug from under West Lothian. This was one of the first successful oil industries in the world. It started several years before oil was found by drilling in Pennsylvania, in America, in 1859. People called him Paraffin Young. The last shale mine closed in 1962. The waste rock was piled up in huge red hills called bings, where rare plants now grow.'],
      ],
      fits: 'Livingston was built as a new town from 1962, mainly for people from Glasgow. Tam Dalyell, who was a member of Parliament for the area for many years, asked a famous question in 1977. If Scotland had its own parliament, why should Scottish MPs in London still vote on laws that affected only England? This is known as the West Lothian question. There is a story that one of his ancestors played cards with the devil. The Forth Bridge, a red steel railway bridge opened in 1890, is close by, just inside Edinburgh.',
      places: 'Livingston, Bathgate, Linlithgow',
    },
  },
  'wales-counties': {
    clwyd: {
      text: 'Clwyd is an area in the north-east of Wales, next to England. It includes the city of Wrexham and seaside towns such as Rhyl. It was a county from 1974 to 1996, and is still used for some ceremonies.',
      stories: [
        ['Two film stars buy a football club', 'Wrexham AFC, founded in 1864, is the third oldest professional football club in the world. In 2008 it dropped out of the top four divisions, and in 2011 supporters had to raise money within hours to save it. In February 2021 two Hollywood actors, Ryan Reynolds and Rob McElhenney, bought it, although they had no connection with the town. They made a television series about the club and its fans, Welcome to Wrexham, which was watched all over the world. The team was then promoted three years in a row, in 2023, 2024 and 2025. No other club in the top five divisions of English football had ever done that.'],
      ],
      fits: 'Clwyd was created from Flintshire and most of Denbighshire. Offa’s Dyke, a long bank and ditch that was built in the 700s to mark the border between the English and the Welsh, runs through it. In 1284, after he had conquered Wales, King Edward I of England announced his new laws at Rhuddlan Castle. In 1588 William Morgan, a priest in the area, published the first complete Bible in Welsh, which helped to keep the language alive. Gwynedd is to the west.',
      places: 'Wrexham, Rhyl, Llandudno, Mold',
      know: ['The Pontcysyllte Aqueduct, opened in 1805, carries canal boats 38 metres above the river Dee.', 'Llangollen has held an international music festival every summer since 1947.'],
    },
    dyfed: {
      text: 'Dyfed is an area in the south-west of Wales. It is made up of Pembrokeshire, Carmarthenshire and Ceredigion. It was a county from 1974 to 1996, and is known for its beautiful coast.',
      stories: [
        ['Saint David', 'David, the patron saint of Wales, was a priest who lived in the 500s. According to tradition he was born on a cliff in Pembrokeshire during a storm. He founded a monastery at the place that is now called St Davids. He and his monks worked hard in the fields, and lived on bread, vegetables and water. Once, it is said, he was preaching to a large crowd and the people at the back could not see him. The ground rose under his feet and became a hill. A cathedral stands there today, and in the Middle Ages two journeys to it were said to be worth as much as one to Rome. The Welsh celebrate St David’s Day on 1 March.'],
      ],
      fits: 'The smaller stones of Stonehenge, in England, were brought from the Preseli Hills in Pembrokeshire, about 150 miles away. Henry VII, the first Tudor king, was born in Pembroke Castle in 1457. From 1839 poor farmers dressed as women attacked the gates where they had to pay to use the roads. They were called the Rebecca Riots. In February 1797 about 1,400 French soldiers landed near Fishguard and gave up two days later. It was the last time that mainland Britain was invaded.',
      places: 'Carmarthen, Llanelli, Aberystwyth, Haverfordwest',
      know: ['St Davids has fewer than 2,000 people, and is the smallest city in Britain.', 'The Pembrokeshire Coast is the only national park in Britain that is mostly coastline.'],
      remember: 'It was named after a kingdom of the Middle Ages.',
    },
    gwent: {
      text: 'Gwent is an area in the south-east corner of Wales, next to England. Its largest city is Newport. It was a county from 1974 to 1996, and before that it was mostly called Monmouthshire.',
      stories: [
        ['The Newport Rising', 'In the 1830s most working men in Britain were not allowed to vote. The Chartists were a movement that demanded a vote for every man. On 4 November 1839 thousands of miners and ironworkers marched through the rain from the valleys to Newport. Some of them had weapons, and they wanted to free other Chartists who had been arrested. Soldiers were waiting in the Westgate Hotel. There was a battle, and about 22 of the marchers were killed. Their leader, John Frost, who had once been mayor of the town, was sentenced to death, but was sent to a prison colony in Tasmania and later pardoned. Almost all the Chartists’ demands were eventually accepted.'],
      ],
      fits: 'For centuries people argued about whether Monmouthshire belonged to England or to Wales. The ruins of Tintern Abbey, beside the river Wye, inspired the poet William Wordsworth. King Henry V was born in Monmouth Castle in 1386. In the west are valleys where coal and iron were produced. Aneurin Bevan, a miner’s son from Tredegar, became Britain’s health minister and started the National Health Service in 1948. Mid Glamorgan is to the west.',
      places: 'Newport, Cwmbran, Caerphilly, Ebbw Vale',
      know: ['The Romans had a large fortress at Caerleon, and visitors can see its amphitheatre and baths.', 'Caerphilly has the largest castle in Wales, and gave its name to a white, crumbly cheese.'],
    },
    gwynedd: {
      text: 'Gwynedd is an area in the north-west of Wales. As a county from 1974 to 1996 it included the island of Anglesey as well as the mountains of Snowdonia, or Eryri. A larger share of people speak Welsh here than anywhere else.',
      stories: [
        ['Llywelyn the Last', 'In the 1200s Wales had its own rulers. In 1267 King Henry III of England recognised Llywelyn ap Gruffudd, who ruled Gwynedd, as Prince of Wales. The next king, Edward I, went to war with him. In December 1282 Llywelyn was away from his army, in the middle of Wales, when an English soldier killed him without knowing who he was. His head was sent to London and put on show. He was the last ruler of an independent Wales, apart from a rebellion more than 100 years later. Edward then built great castles to control the country, at Caernarfon, Conwy, Harlech and Beaumaris. In 1301 he gave the title Prince of Wales to his own son.'],
      ],
      fits: 'The mountains protected Gwynedd from its enemies, and the fields of Anglesey fed its people. Yr Wyddfa, or Snowdon, 1,085 metres high, is the highest mountain in Wales. The team that first climbed Everest in 1953 trained near it. In the 1800s slate from Blaenau Ffestiniog and other quarries covered roofs all over the world, and the quarries are now a World Heritage Site. Portmeirion, a village built in Italian style, was used in the television series The Prisoner. Clwyd is to the east.',
      places: 'Caernarfon, Bangor, Holyhead, Porthmadog',
      know: ['A village on Anglesey has a name with 58 letters, which begins Llanfairpwllgwyngyll. It was made longer in the 1800s to attract visitors.'],
    },
    'mid-glamorgan': {
      text: 'Mid Glamorgan is an area of South Wales that includes many of the South Wales Valleys. They were once full of coal mines and ironworks. It was a county from 1974 to 1996.',
      stories: [
        ['The Aberfan disaster', 'For 50 years waste from a coal mine had been piled up on a hill above the village of Aberfan. After heavy rain, at about 9.15 in the morning on 21 October 1966, one of these heaps slid down the hill. It buried Pantglas primary school, where lessons were just beginning, and several houses. In all 116 children and 28 adults were killed. An inquiry found that the National Coal Board, which ran the mines, was to blame, because it had ignored warnings. Queen Elizabeth II did not visit until eight days later, and is said to have regretted this deeply. A memorial garden is now on the site of the school.'],
      ],
      fits: 'In the early 1800s Merthyr Tydfil was the largest town in Wales, and its ironworks were among the biggest in the world. In 1831 its workers rebelled, and are said to have been the first to raise a red flag as a symbol of protest. Later coal from the Rhondda and other valleys was sent all over the world through Cardiff. Every village had a mine, a chapel and usually a choir and a rugby team. The last deep mine in Wales, Tower Colliery, which its own miners had bought, closed in 2008. South Glamorgan is on the coast to the south.',
      places: 'Bridgend, Merthyr Tydfil, Pontypridd, Aberdare',
      know: ['The singer Tom Jones comes from Pontypridd.'],
    },
    powys: {
      text: 'Powys is the largest county in Wales, along the border with England. It covers about a quarter of the country, but has only about 130,000 people. Most of it is hills, farmland and small towns.',
      stories: [
        ['The king of Hay-on-Wye', 'Richard Booth opened a second-hand bookshop in the small town of Hay-on-Wye in 1962, and bought more and more old books. On 1 April 1977 he declared, as a joke, that Hay was now an independent country and that he was its king. He wore a home-made crown and robe, and made his horse prime minister. Newspapers and television reported it, and visitors came to see the town. Other people opened bookshops too, until there were dozens. In 1988 a book festival was started there. It has become one of the most famous in the world, and Bill Clinton, the former American president, called it “the Woodstock of the mind”.'],
      ],
      fits: 'In 1404 Owain Glyndŵr, who led a great rebellion against English rule, held a parliament at Machynlleth. He was the last Welshman to be called Prince of Wales by his own people, and the English never caught him. Robert Owen, who tried to improve the lives of factory workers, was born in Newtown in 1771. The highest mountain in the south of Britain, Pen y Fan, is in the Brecon Beacons, or Bannau Brycheiniog. Reservoirs in the Elan Valley supply water to the English city of Birmingham.',
      places: 'Llandrindod Wells, Newtown, Brecon, Welshpool',
      know: ['Powys was the name of a kingdom in the Middle Ages.'],
    },
    'south-glamorgan': {
      text: 'South Glamorgan is a small area on the south coast of Wales. It includes Cardiff, the capital, and the farmland and beaches of the Vale of Glamorgan. It was a county from 1974 to 1996.',
      stories: [
        ['Tiger Bay and an innocent man', 'In the 1800s and 1900s sailors from more than 50 countries settled near the docks in Cardiff, in an area known as Tiger Bay. One of them was Mahmood Mattan, from Somalia, who married a Welsh woman, Laura. In 1952 a shopkeeper, Lily Volpert, was murdered. Mattan was arrested, although there was very little evidence. In court his own lawyer insulted him, and he was found guilty and hanged that September. Laura and their sons fought for years to clear his name. In 1998 a court decided that he had not had a fair trial, and that he should never have been found guilty. In 2022 the police apologised.'],
      ],
      fits: 'Cardiff was a small town until the Marquess of Bute built docks there, which opened in 1839. By the early 1900s it exported more coal than almost any other port in the world. The next marquesses were extremely rich, and had Cardiff Castle decorated with gold, paintings and carved animals. The city became the capital of Wales only in 1955. The Senedd, the Welsh Parliament, stands beside Cardiff Bay. Captain Scott’s last expedition to Antarctica sailed from Cardiff in June 1910.',
      places: 'Cardiff, Barry, Penarth',
      know: ['The singer Shirley Bassey was born in Tiger Bay in 1937.', 'The comedy series Gavin and Stacey is partly set in Barry, a seaside town.'],
    },
    'west-glamorgan': {
      text: 'West Glamorgan is an area of South Wales around the city of Swansea. It includes the beaches of the Gower peninsula and the steel town of Port Talbot. It was a county from 1974 to 1996.',
      stories: [
        ['Dylan Thomas and Swansea', 'The poet Dylan Thomas was born in Swansea in 1914. He left school at 16 and worked for the local newspaper. In February 1941, during the Second World War, German planes bombed the city for three nights in a row. About 230 people were killed, and the whole centre was destroyed. Thomas walked through the ruins the next morning and said to a friend: “Our Swansea is dead.” Later he wrote a radio programme, Return Journey, in which he looks for the boy he used to be in the streets that had gone. His best-known poem, Do Not Go Gentle into That Good Night, was written for his dying father. He died in New York in 1953, aged 39.'],
      ],
      fits: 'In the 1800s so much copper was produced around Swansea that the city was known as “Copperopolis”. The smoke killed the plants on the hills for miles around. The steelworks at Port Talbot was the largest in Britain. Its last blast furnace was shut down in September 2024, and about 2,000 people lost their jobs. The actors Richard Burton and Anthony Hopkins both came from the area around the town. In 1823 a skeleton stained with red earth was found in a cave on Gower. It is about 33,000 years old. Dyfed is to the west.',
      places: 'Swansea, Neath, Port Talbot',
      know: ['In 1956 Gower became the first official Area of Outstanding Natural Beauty in the United Kingdom.'],
    },
  },
  'ni-counties': {
    antrim: {
      text: 'County Antrim is in the north-east corner of Northern Ireland. At its nearest point it is only about 12 miles across the sea from Scotland. The Giant’s Causeway, thousands of columns of rock beside the sea, is on its north coast.',
      stories: [
        ['The legend of the Giant’s Causeway', 'In an old story an Irish giant called Finn McCool wanted to fight a Scottish giant, Benandonner. He built a road of stones across the sea so that they could meet. But when he saw how big Benandonner was, he ran home. His wife Oonagh dressed him as a baby and put him in a cradle. When Benandonner arrived and saw the size of the “baby”, he was afraid to meet its father. He ran back to Scotland and tore up the road behind him. In reality the 40,000 or so columns were made by a volcano about 60 million years ago. As the thick lava cooled it cracked into regular shapes, most of them with six sides.'],
      ],
      fits: 'People have crossed the narrow sea to and from Scotland for thousands of years. The ruins of Dunluce Castle, which belonged to the MacDonnell family, stand on the edge of a cliff. Belfast, the capital of Northern Ireland, is partly in Antrim and partly in County Down. The Titanic was built there and launched in 1911. During the Troubles, a violent conflict from the late 1960s to 1998, high walls were built between Catholic and Protestant areas of the city, and many are still there. The Glens of Antrim are nine green valleys that lead down to the sea.',
      places: 'Belfast, Lisburn, Ballymena, Antrim',
      know: ['Whiskey has been made at Bushmills for more than 400 years.'],
      remember: 'The word FATLAD can help you to remember the six counties of Northern Ireland: Fermanagh, Armagh, Tyrone, Londonderry, Antrim and Down.',
    },
    armagh: {
      text: 'County Armagh is the smallest county in Northern Ireland. It is known for its apple orchards. The city of Armagh is the religious capital of the whole of Ireland, for both Catholics and Protestants.',
      stories: [
        ['Navan Fort', 'Near Armagh is a round hill called Navan Fort, or Emain Macha. In old Irish stories it was the capital of the kings of Ulster, the northern part of Ireland. The hero Cú Chulainn, who defended Ulster alone against a whole army, lived at the king’s court there. Archaeologists have found out that something strange really happened on the hill. In about 95 BC people built a huge round building of wood, 40 metres across. They filled it with stones, set fire to it on purpose, and covered everything with earth. It was probably part of a religious ceremony. They also found the skull of a monkey that must have come from North Africa.'],
      ],
      fits: 'Saint Patrick, who helped to bring Christianity to Ireland in the 400s, is said to have built his most important church in Armagh. The city now has two cathedrals named after him, one Catholic and one Protestant. The Orange Order, a Protestant organisation that holds marches every 12 July, was founded near Loughgall in 1795. In the Troubles, a violent conflict that lasted from the late 1960s to 1998, the south of the county was one of the most dangerous areas. County Down is to the east.',
      places: 'Armagh, Lurgan, Portadown',
      know: ['Bramley apples from the county are used for pies and cider.'],
      remember: 'The word FATLAD can help you to remember the six counties of Northern Ireland: Fermanagh, Armagh, Tyrone, Londonderry, Antrim and Down.',
    },
    down: {
      text: 'County Down is in the south-east of Northern Ireland. The Mourne Mountains, in the south of it, rise steeply beside the sea.',
      stories: [
        ['Saint Patrick comes to Ireland', 'Patrick, the patron saint of Ireland, was born in Britain, probably around the year 400. When he was 16 Irish raiders captured him and sold him as a slave. For six years he looked after sheep and prayed a great deal. Then he escaped and went home. In a dream he heard the voices of Irish people asking him to come back. He became a priest, and according to tradition he landed in County Down in about 432. A local chief called Dichu gave him a barn at Saul to use as his first church. He is said to be buried beside the cathedral in Downpatrick. The famous story that he drove all the snakes out of Ireland cannot be true, because there were none.'],
      ],
      fits: 'Most of the county is covered with small, rounded hills called drumlins, which were made by ice. In the 1600s many people from Scotland settled in the Ards, a long peninsula, and some there still speak Ulster Scots. In the 500s an important monastery was founded at Bangor, and its monks travelled all over Europe. Patrick Brontë, the father of the writers Charlotte, Emily and Anne, was born near Rathfriland in 1777. County Antrim is to the north.',
      places: 'Downpatrick, Bangor, Newry, Newtownards',
      know: ['C. S. Lewis, who was born in Belfast, said that the Mournes helped to give him the idea for the land of Narnia.', 'Royal County Down, at Newcastle, is one of the most highly rated golf courses in the world.'],
      remember: 'The word FATLAD can help you to remember the six counties of Northern Ireland: Fermanagh, Armagh, Tyrone, Londonderry, Antrim and Down.',
    },
    fermanagh: {
      text: 'County Fermanagh is in the far south-west of Northern Ireland. About a third of it is covered by lakes and rivers. The largest is Lough Erne, which is really two lakes joined by a river.',
      stories: [
        ['The Enniskillen bombing', 'From the late 1960s to 1998 there was a violent conflict in Northern Ireland, known as the Troubles. On 8 November 1987 people had gathered in the town of Enniskillen to remember those who had died in the two world wars. A bomb planted by the IRA, which wanted a united Ireland, exploded and killed 11 people. Another died years later without waking from a coma. Gordon Wilson was buried under the rubble with his daughter Marie, a 20-year-old nurse, and held her hand as she was dying. That evening he said on the radio that he bore no ill will to the people who had done it. His words moved the whole country, and he spent the rest of his life working for peace.'],
      ],
      fits: 'The Maguire family ruled the area for about 300 years, until the early 1600s, and controlled the lakes with a fleet of boats. The county shares a long border with the Republic of Ireland. On Devenish Island is a tall round tower, built by monks in the 1100s. On Boa Island there is a mysterious old stone figure with two faces that look in opposite directions. The writers Oscar Wilde and Samuel Beckett both went to Portora Royal School in Enniskillen. In 2013 the leaders of the G8, eight of the world’s richest countries, met beside Lough Erne.',
      places: 'Enniskillen',
      know: ['People joke that for half the year the lakes are in Fermanagh, and for the other half Fermanagh is in the lakes.'],
      remember: 'The word FATLAD can help you to remember the six counties of Northern Ireland: Fermanagh, Armagh, Tyrone, Londonderry, Antrim and Down.',
    },
    londonderry: {
      text: 'County Londonderry is on the north coast of Northern Ireland. Its main city is called Derry by some people and Londonderry by others. The city has complete walls from the early 1600s.',
      stories: [
        ['The siege of Derry', 'In 1688 the Catholic king James II lost the thrones of England and Scotland to the Protestant William of Orange. He still had many supporters in Ireland. That December his soldiers came to take over Derry, which was a Protestant city. While its leaders were arguing about what to do, 13 young apprentices seized the keys and locked the gates. In April 1689 James came with his army and surrounded the city for 105 days. About 30,000 people were crowded inside, and thousands died of hunger and disease. They ate horses, dogs and rats. On 28 July ships broke through the barrier across the river with food. Protestants still hold marches in memory of the siege.'],
      ],
      fits: 'In 1613 the area was given to companies from the City of London, who brought in settlers from Britain and added “London” to the name. Many Catholics, who mostly want a united Ireland, say Derry, and many Protestants say Londonderry. On 30 January 1972, known as Bloody Sunday, British soldiers shot at unarmed people on a march there. Thirteen were killed, and another died later. In 2010 the British prime minister apologised. The Peace Bridge, for walkers and cyclists, was opened in 2011. The comedy series Derry Girls is set in the city. County Antrim is to the east.',
      places: 'Derry, Coleraine, Limavady, Magherafelt',
      know: ['The poet Seamus Heaney, who won the Nobel Prize in 1995, grew up near Bellaghy, in the south of the county.'],
      remember: 'The word FATLAD can help you to remember the six counties of Northern Ireland: Fermanagh, Armagh, Tyrone, Londonderry, Antrim and Down.',
    },
    tyrone: {
      text: 'County Tyrone is the largest county in Northern Ireland. It is inland, with farmland, moors and the Sperrin Mountains in the north.',
      stories: [
        ['Hugh O’Neill and the Flight of the Earls', 'In the late 1500s Tyrone was the strongest Irish area that England did not fully control. Its leader was Hugh O’Neill. Queen Elizabeth I made him Earl of Tyrone, because she thought that he would be loyal. But in 1595 he began a war against the English, and in August 1598 he won a great victory at the Battle of the Yellow Ford. Spanish soldiers came to help him, but he was defeated at Kinsale in 1601, and gave up in 1603. In September 1607 he and other Irish leaders sailed for Europe with their families, and never came back. This is called the Flight of the Earls. The government then gave their land to Protestant settlers from England and Scotland.'],
      ],
      fits: 'This settlement, known as the Plantation of Ulster, is one reason why Northern Ireland has both a Catholic and a Protestant community today. In the 1700s many people from Tyrone emigrated to America. One was John Dunlap, from Strabane, who printed the first copies of the American Declaration of Independence. On 15 August 1998 a bomb in Omagh killed 29 people, and a woman who died was expecting twins. It was the worst single attack in Northern Ireland during the conflict known as the Troubles. The bombers were opposed to the peace agreement of that year.',
      places: 'Omagh, Strabane, Dungannon, Cookstown',
      know: ['The name means “the land of Eoghan”, an Irish king of the 400s.'],
      remember: 'The word FATLAD can help you to remember the six counties of Northern Ireland: Fermanagh, Armagh, Tyrone, Londonderry, Antrim and Down.',
    },
  },
  'de-states': {
    bw: {
      text: 'Baden-Württemberg is a state in the south-west corner of Germany, next to France and Switzerland. It includes the Black Forest and part of Lake Constance. Its capital is Stuttgart.',
      stories: [
        ['Bertha Benz and the first long car journey', 'Karl Benz, an engineer in Mannheim, built the first practical car in 1885, but hardly anybody wanted to buy one. In August 1888 his wife Bertha decided to show what it could do. Without telling him, she set out early one morning with their two teenage sons to visit her mother in Pforzheim, about 65 miles away. Nobody had ever driven so far. There were no petrol stations, so she bought cleaning fluid from a chemist to use as fuel. She cleared a blocked pipe with a hat pin, and repaired another part with her garter. She arrived safely that evening, and a few days later drove back. Newspapers wrote about the trip, and people began to buy the cars.'],
      ],
      fits: 'The state was created in 1952 from Baden and Württemberg, two regions with their own traditions. The people of Württemberg, the Swabians, are famous in German jokes for working hard and saving money. It is one of the richest parts of Europe, and the car makers Mercedes-Benz and Porsche are both based in Stuttgart. Heidelberg has the oldest university in Germany, founded in 1386. In caves in the Swabian hills archaeologists found some of the oldest works of art in the world, carved from mammoth ivory about 40,000 years ago. Bavaria is to the east.',
      capital: 'Stuttgart',
      know: ['Cuckoo clocks and Black Forest cake, made with chocolate, cream and cherries, come from the Black Forest.', 'The physicist Albert Einstein was born in Ulm in 1879.'],
    },
    by: {
      text: 'Bavaria is the largest state in Germany by area. It is in the south-east, and includes the German part of the Alps. Its capital is Munich.',
      stories: [
        ['King Ludwig II and his castles', 'Ludwig II became king of Bavaria in 1864, when he was 18. He was shy, and more interested in music and old legends than in ruling. He paid the debts of the composer Richard Wagner, and borrowed huge sums to build castles that looked like something from a fairy tale. The best known is Neuschwanstein, on a rock in front of the mountains. In June 1886 his ministers had doctors declare that he was insane, and removed him from power. Three days later he and one of the doctors were found dead in a lake. Nobody knows what happened. Soon afterwards the castles were opened to visitors, and they have earned a great deal of money for Bavaria.'],
      ],
      fits: 'Bavaria was a kingdom until 1918, and still has a strong sense of being different from the rest of Germany. Most of its people have traditionally been Catholic. In November 1923 Adolf Hitler tried to seize power in Munich and failed. Later he held huge rallies in Nuremberg. After the Second World War the main Nazi leaders were put on trial in the same city. The car maker BMW is based in Munich. Austria and Czechia are across the border.',
      capital: 'Munich',
      know: ['Oktoberfest, the largest beer festival in the world, is held in Munich every autumn.', 'Walt Disney’s fairy-tale castles were inspired by Neuschwanstein.'],
    },
    be: {
      text: 'Berlin is the capital of Germany and also a state of its own. It has about 3.7 million people, more than any other city in the European Union.',
      stories: [
        ['The night the Berlin Wall opened', 'After the Second World War Germany was divided. West Berlin belonged to the democratic West, but lay in the middle of Communist East Germany. In August 1961 the East German government built a wall around it, to stop its own people from leaving. At least 140 people died at it. In 1989 there were huge protests in East Germany. On the evening of 9 November a government spokesman, Günter Schabowski, announced on television that people would be allowed to travel. When a reporter asked from what time, he said by mistake that it was immediate. Thousands of people rushed to the wall. The guards had no orders, and before midnight they opened the gates.'],
      ],
      fits: 'Berlin was the capital of the kingdom of Prussia, and from 1871 of the whole of Germany. In 1945 it was in ruins, and Britain, France, the United States and the Soviet Union each controlled a part of it. In 1948 the Soviet Union blocked all the roads and railways to the western parts. For almost a year planes brought food and coal to about two million people. In June 1963 the American president John F. Kennedy said there “Ich bin ein Berliner”, which means “I am a Berliner”. Germany was reunited on 3 October 1990.',
      capital: 'Berlin',
      know: ['It is completely surrounded by another state, Brandenburg.'],
    },
    bb: {
      text: 'Brandenburg is a flat state with many forests and about 3,000 lakes, in the north-east of Germany. It completely surrounds Berlin. Its capital is Potsdam.',
      stories: [
        ['Frederick the Great and the potatoes', 'Frederick the Great ruled Prussia, the kingdom that grew out of Brandenburg, from 1740 to 1786. He wanted farmers to grow potatoes, so that people would not starve when the wheat harvest was bad. But many of them distrusted this new plant from America. According to a famous story he had potatoes planted in a field and guarded by soldiers, who were secretly told not to watch too carefully. The farmers thought that anything so well guarded must be valuable, and stole the plants for their own fields. The story is probably not true, but he did order people to grow them. Visitors still leave potatoes on his grave at Sanssouci, his palace in Potsdam.'],
      ],
      fits: 'The Hohenzollern family ruled Brandenburg from 1415. They built up a powerful army, and in 1871 one of them became the first emperor of a united Germany. In the summer of 1945 the leaders of the United States, the Soviet Union and Britain met in Potsdam to decide the future of Germany. The Sorbs, a Slavic people with their own language, live in the south-east of the state. The film studio at Babelsberg, opened in 1912, is one of the oldest in the world. The American company Tesla has built electric cars at Grünheide since 2022.',
      capital: 'Potsdam',
      know: ['In the Spreewald, an area of small rivers, some villages still get their post by boat.'],
    },
    hb: {
      text: 'Bremen is the smallest state in Germany. It consists of two cities on the river Weser in the north-west: Bremen and the port of Bremerhaven, about 35 miles away near the sea.',
      stories: [
        ['The Town Musicians of Bremen', 'The brothers Grimm, who collected German folk tales, published this story in 1819. A donkey, a dog, a cat and a rooster are too old to work, and their owners want to get rid of them. They decide to go to Bremen and become musicians. On the way they see a light in a house in the forest, where robbers are having dinner. The animals stand on each other’s backs at the window and all make as much noise as they can. The robbers think that it is a ghost and run away. The animals like the house so much that they stay there, and never reach Bremen. But the city has a statue of them, and people touch the donkey’s legs for luck.'],
      ],
      fits: 'In the Middle Ages Bremen belonged to the Hanseatic League, a group of trading cities around the North Sea and the Baltic. A stone statue of a knight, Roland, has stood in the main square since 1404 as a symbol of the city’s freedom. It and the town hall are a World Heritage Site. When the river became too shallow for large ships, Bremen bought land near its mouth in 1827 and built Bremerhaven. Lower Saxony surrounds both cities.',
      capital: 'Bremen',
      know: ['More than 7 million people sailed from Bremerhaven to a new life, most of them to the United States. A museum there tells their story.'],
    },
    hh: {
      text: 'Hamburg is the second largest city in Germany, and a state of its own, with about 1.9 million people. It has the country’s largest port, although it is about 65 miles from the sea, on the river Elbe.',
      stories: [
        ['The bombing of Hamburg in 1943', 'In the Second World War British and American planes attacked Hamburg for more than a week, from 24 July 1943. On the night of 27 July the weather was hot and very dry. Thousands of small fires joined together into one enormous fire. It sucked in air so strongly that the wind was like a hurricane, and people were pulled into the flames. About 37,000 people were killed in the attacks, and around 900,000 fled from the city. The ruined tower of the church of St Nikolai has been left as a memorial.'],
      ],
      fits: 'In the Middle Ages Hamburg was a leading member of the Hanseatic League, a group of trading cities. In 1892 dirty drinking water caused an outbreak of cholera that killed more than 8,000 people. The Speicherstadt, a district of tall brick warehouses built from 1883 beside canals, was used to store coffee, tea and carpets, and is a World Heritage Site. The Elbphilharmonie, a concert hall with a roof like waves, opened in 2017. It had cost about ten times as much as planned.',
      capital: 'Hamburg',
      know: ['The Beatles played in clubs in Hamburg for many months between 1960 and 1962, before they became famous.', 'It is said to have more bridges than any other city in Europe, about 2,500.'],
    },
    he: {
      text: 'Hesse is a hilly, wooded state in the middle of Germany. Its capital is Wiesbaden, but its largest city is Frankfurt, an important centre for banks.',
      stories: [
        ['The brothers Grimm and their fairy tales', 'Jacob and Wilhelm Grimm were born in Hanau, in Hesse, in 1785 and 1786. While they were living in Kassel they began to collect old stories that people told each other. Many came from friends and neighbours who visited them. One of the best storytellers was Dorothea Viehmann, who sold vegetables and had grown up in an inn. The first book came out in 1812 and included Snow White, Hansel and Gretel and Little Red Riding Hood. Some of the stories were cruel, and later the brothers made them more suitable for children. They also began a huge dictionary of the German language, which was not finished until 1961.'],
      ],
      fits: 'Frankfurt has the largest airport in Germany, and the European Central Bank, which looks after the euro. From the Middle Ages the German emperors were chosen there, and later crowned too. In 1848 the first parliament elected by all Germans met in a church in the city, the Paulskirche. The writer Johann Wolfgang von Goethe was born there in 1749. In the 1770s the ruler of part of Hesse hired out thousands of soldiers to Britain to fight in the American War of Independence. Thuringia, to the east, was in Communist East Germany until 1990.',
      capital: 'Wiesbaden', largest: 'Frankfurt',
      know: ['Frankfurt’s favourite drink is apple wine, a dry cider served from a grey and blue jug.'],
    },
    ni: {
      text: 'Lower Saxony is the second largest state in Germany by area. It stretches from the flat North Sea coast to the Harz mountains in the south-east. Its capital is Hanover.',
      stories: [
        ['The Pied Piper of Hamelin', 'According to the legend there were too many rats in the town of Hamelin in 1284. A man in brightly coloured clothes offered to get rid of them. He played his pipe, and all the rats followed him into the river and drowned. But the people refused to pay him what they had promised. On 26 June he came back and played again. This time 130 children followed him out of the town and into a mountain, and they were never seen again. The oldest records mention only the children and not the rats. Many historians think that young people from Hamelin may really have left to settle in lands further east.'],
      ],
      fits: 'About 1,600 years ago many of the Saxons who settled in England came from this region. In 1714 the ruler of Hanover became King George I of Britain, and for more than 100 years the two countries had the same king. Anne Frank, the Jewish girl who wrote a famous diary, died in the concentration camp of Bergen-Belsen in 1945. The city of Wolfsburg was built from 1938 around the Volkswagen car factory. The state surrounds the two cities of Bremen, which are a separate state.',
      capital: 'Hanover',
      know: ['At low tide people can walk across the mud to some of the islands off the coast.'],
      remember: '“Lower” means that the land is low and near the sea.',
    },
    mv: {
      text: 'Mecklenburg-Western Pomerania is a state in the north-east of Germany, with a long coast on the Baltic Sea and more than 2,000 lakes. It has fewer people for its size than any other German state. Its capital is Schwerin.',
      stories: [
        ['Caspar David Friedrich, the painter of lonely landscapes', 'Caspar David Friedrich was born in Greifswald, near the Baltic coast, in 1774. His mother died when he was seven. When he was 13 he saw his brother fall through the ice and drown, and according to some accounts his brother had been trying to save him. He became one of the greatest German painters. His pictures show misty mountains, ruined churches and the sea by moonlight, often with small figures seen from behind. One of the best known shows the white chalk cliffs on Rügen, Germany’s largest island. He was almost forgotten when he died in 1840, but today he is very popular.'],
      ],
      fits: 'In the Middle Ages the ports of Wismar and Stralsund became rich through the Hanseatic League, a group of trading cities. Their old centres, with tall brick churches, are a World Heritage Site. Sweden ruled part of the region from 1648 to 1815. In October 1942 a rocket fired from Peenemünde became the first man-made object to reach the edge of space. On Rügen the Nazis built Prora, a row of holiday blocks almost three miles long for 20,000 people, but it was never finished. The region belonged to Communist East Germany until 1990.',
      capital: 'Schwerin', largest: 'Rostock',
      know: ['Its largest city is the port of Rostock.'],
    },
    nw: {
      text: 'North Rhine-Westphalia is a state in the west of Germany, next to Belgium and the Netherlands. It has about 18 million people, more than any other German state. Its capital is Düsseldorf, and its largest city is Cologne.',
      stories: [
        ['The “miracle of Bern”', 'On 4 July 1954 West Germany played Hungary in the final of the football World Cup, in Bern in Switzerland. Hungary had not lost a match for four years and had already beaten the Germans 8 to 3. After eight minutes Hungary was leading 2 to 0. But West Germany scored twice. Six minutes before the end Helmut Rahn, a player from Essen, in the coal-mining region of this state, scored the winning goal. Germany had lost the Second World War only nine years before, and much of it had been destroyed. For many people the victory was the first time that they had felt proud and hopeful again.'],
      ],
      fits: 'The British created the state in 1946, after the war. The Ruhr, a chain of cities that includes Essen and Dortmund, was once the greatest centre of coal and steel in Europe. The Krupp company in Essen made steel and weapons. The last coal mine closed in December 2018, and many old factories are now museums and parks. Bonn, where the composer Ludwig van Beethoven was born in 1770, was the capital of West Germany from 1949 to 1990. Charlemagne, the ruler of much of Europe, was buried in Aachen in 814.',
      capital: 'Düsseldorf', largest: 'Cologne',
      know: ['Cologne has a famous carnival every February or March, and a huge cathedral.'],
    },
    rp: {
      text: 'Rhineland-Palatinate is a state in the west of Germany. The rivers Rhine and Moselle flow through it, past castles and steep vineyards. Its capital is Mainz.',
      stories: [
        ['Johannes Gutenberg and the printed Bible', 'Until the 1400s most books in Europe were copied by hand, which took months. Johannes Gutenberg, from Mainz, found a way to make single letters out of metal that could be put together into pages and used again and again. To pay for his work he borrowed a large amount of money from a businessman, Johann Fust. By 1455 he had printed about 180 copies of the Bible. Just then Fust demanded his money back. Gutenberg could not pay, and Fust took over the workshop. But printing spread across Europe, and within 50 years millions of books had been made. About 49 of Gutenberg’s Bibles still exist.'],
      ],
      fits: 'The state was created in 1946, after the Second World War, when France controlled this part of Germany. Trier, on the Moselle, was one of the most important cities of the late Roman Empire, and its large Roman gate is still standing. In 1521 Martin Luther was called to Worms. In front of the emperor he refused to take back what he had written against the Church. In the Middle Ages Mainz, Worms and Speyer were great centres of Jewish learning. In the 1700s many people from here moved to Pennsylvania, in America, where some still speak a form of their dialect.',
      capital: 'Mainz',
      know: ['Karl Marx, whose ideas led to Communism, was born in Trier in 1818.'],
    },
    sl: {
      text: 'Saarland is a small state in the west of Germany, on the border with France. It was once known for coal and steel. Its capital is Saarbrücken.',
      stories: [
        ['When Saarland had its own football team', 'After the Second World War France separated Saarland from the rest of Germany. It had its own government, its own stamps and its own team at the Olympic Games in 1952. It also had a national football team. In the qualifying matches for the 1954 World Cup it was drawn in the same group as West Germany, and lost both games, 3 to 0 and 3 to 1. Its coach, Helmut Schön, later became the coach of West Germany and won the World Cup in 1974. In October 1955 the people of Saarland voted on a plan to keep it separate, and two-thirds said no. On 1 January 1957 it joined West Germany.'],
      ],
      fits: 'France and Germany fought over this region for centuries because of its coal and iron, and it changed hands several times. French influence can still be tasted in the food. The ironworks at Völklingen, which closed in 1986, is a World Heritage Site that visitors can walk through. The last coal mine closed in 2012, after mining had caused small earthquakes. Rhineland-Palatinate is to the north and east.',
      capital: 'Saarbrücken',
      know: ['Only the three city states, Berlin, Hamburg and Bremen, are smaller. German news reports often use Saarland to explain how large something is.'],
    },
    sn: {
      text: 'Saxony is a state in the east of Germany, next to Poland and Czechia. Its capital is Dresden, and its largest city is Leipzig.',
      stories: [
        ['The peaceful protest in Leipzig', 'In 1989 Saxony belonged to Communist East Germany, where people were not free to say what they thought or to travel. Every Monday some of them met to pray for peace in the church of St Nicholas in Leipzig, and marched through the streets afterwards. On 9 October the government sent thousands of police and soldiers, and hospitals were told to prepare for injured people. But 70,000 people came, with candles, and shouted “We are the people”. Nobody gave the order to shoot. After that the protests grew larger every week all over the country. Exactly one month later the Berlin Wall was opened, and in 1990 Germany was reunited.'],
      ],
      fits: 'Dresden was the capital of a rich kingdom. Augustus the Strong, who ruled from 1694 to 1733, filled it with palaces and art. He kept a young man called Johann Friedrich Böttger prisoner, because he claimed that he could make gold. Instead Böttger helped to discover how to make porcelain, which only people in Asia had known until then. In February 1945 British and American bombs destroyed the centre of Dresden and killed about 25,000 people. Its great church, the Frauenkirche, was rebuilt and opened again in 2005. The composer Johann Sebastian Bach worked in Leipzig for 27 years.',
      capital: 'Dresden', largest: 'Leipzig',
      know: ['Fine porcelain has been made at Meissen since 1710.'],
    },
    st: {
      text: 'Saxony-Anhalt is a state in the east of Germany, on the river Elbe. Its capital is Magdeburg. The Reformation, which divided Christians into Catholics and Protestants, began here, in the town of Wittenberg.',
      stories: [
        ['Martin Luther and his 95 points', 'Martin Luther was a monk and a teacher at the university of Wittenberg. The Catholic Church was selling papers called indulgences. People believed that these would shorten the time that they or their dead relatives would be punished for their sins after death. Luther thought that this was wrong. On 31 October 1517 he wrote down 95 points against it and sent them to his bishop. It is said that he also nailed them to the door of the castle church. Printers spread them all over Germany within weeks. The pope threw him out of the Church in 1521, and his followers became known as Protestants. He later married a former nun, Katharina von Bora.'],
      ],
      fits: 'Otto the Great, who became emperor in 962, is buried in Magdeburg Cathedral. In 1925 the Bauhaus, a famous school of modern design, moved to Dessau, and its building is now a World Heritage Site. The Nazis disliked it, and it had to leave in 1932. In 1999 two men who were searching illegally with metal detectors found the Nebra sky disc. It is a bronze plate about 3,600 years old, with the Sun or full Moon, a crescent and stars in gold, and may be the oldest known picture of the sky. Saxony is to the south-east.',
      capital: 'Magdeburg', largest: 'Halle',
      know: ['Its largest city is Halle, where the composer George Frideric Handel was born in 1685.'],
    },
    sh: {
      text: 'Schleswig-Holstein is the most northerly state in Germany. It lies between the North Sea and the Baltic Sea, next to Denmark. Its capital is Kiel.',
      stories: [
        ['Should Schleswig and Holstein belong to Denmark or Germany?', 'In the 1800s Schleswig and Holstein were two regions ruled by the king of Denmark. But most of the people of Holstein and many in Schleswig spoke German, and wanted to belong to Germany. The laws about it were extremely complicated. The British prime minister, Lord Palmerston, is said to have joked that only three men had ever understood them. One was dead, one had gone mad, and he himself was the third and had forgotten. In 1864 Prussia and Austria went to war with Denmark and took both regions. In 1920, after the First World War, the people of Schleswig voted, and the northern part went back to Denmark.'],
      ],
      fits: 'More than 1,000 years ago Hedeby, near the city of Schleswig, was one of the largest trading towns of the Vikings. In the Middle Ages Lübeck was the leading city of the Hanseatic League, a group of trading ports, and its old town is a World Heritage Site. In November 1918 sailors in Kiel refused to go out for one last battle. This started a revolution that ended the rule of the German emperor. A Danish minority still lives in the north of the state, with its own schools.',
      capital: 'Kiel',
      know: ['The Kiel Canal joins the North Sea and the Baltic, and more ships use it than almost any other canal in the world.', 'Lübeck is famous for marzipan, a sweet made from almonds and sugar.'],
    },
    th: {
      text: 'Thuringia is a small, wooded state in the middle of Germany. Its capital is Erfurt. The town of Weimar was the home of some of the country’s greatest writers.',
      stories: [
        ['Goethe’s town and the camp of Buchenwald', 'In 1775 the young duke of Weimar invited the writer Johann Wolfgang von Goethe to his small town. Goethe stayed for the rest of his life, and wrote Faust, his most famous play, there. The playwright Friedrich Schiller, the composer Franz Liszt and later the Bauhaus school of design also made the town famous. In 1937 the Nazis built a concentration camp called Buchenwald on a hill close by. More than 56,000 people died there. In April 1945 American soldiers arrived, and made the people of Weimar walk up to the camp and look at what had been done. It is now a memorial.'],
      ],
      fits: 'In 1521 Martin Luther, whose ideas led to the Protestant churches, was in danger. A prince hid him in Wartburg Castle, near Eisenach. There he translated the New Testament into German in about eleven weeks. The composer Johann Sebastian Bach was born in Eisenach in 1685. In 1846 Carl Zeiss opened a workshop in Jena that became famous for microscopes and lenses. In 1919 politicians met in Weimar to write a new constitution, and so the Germany of the years up to 1933 is called the Weimar Republic. The state was in Communist East Germany until 1990.',
      capital: 'Erfurt',
      know: ['Friedrich Fröbel opened the first kindergarten in Bad Blankenburg in 1837.'],
    },
  },
  'us-states': {
    al: {
      text: 'Alabama is a state in the south-east of the United States. It stretches from the end of the Appalachian Mountains to the Gulf of Mexico.',
      stories: [
        ['Rosa Parks and the bus boycott', 'In 1955 black and white people in Montgomery, Alabama, had to sit in separate parts of the city’s buses. On 1 December Rosa Parks, a black woman who worked as a seamstress, refused to give up her seat to a white man, and was arrested. In protest the city’s black people stopped using the buses. For 381 days they walked to work or shared cars, and the bus company lost a lot of money. Their leader was a young minister, Martin Luther King, and his house was bombed. In 1956 the Supreme Court, the highest court in the country, ruled that separate seating on buses was against the law. The victory made King famous all over the country.'],
      ],
      fits: 'Before the Civil War enslaved people grew cotton on Alabama’s farms. In 1861 Montgomery became the first capital of the Confederacy, the southern states that left the United States in order to keep slavery. In 1963 police in Birmingham used dogs and fire hoses against black protesters, many of them children. In March 1965 marchers were beaten on a bridge in Selma, and that summer a new law protected the right of black people to vote. The writer Harper Lee came from Monroeville, and based the town in To Kill a Mockingbird on it. Mississippi is to the west and Georgia to the east.',
      capital: 'Montgomery', largest: 'Huntsville', joined: 1819, nickname: 'Yellowhammer State',
      know: ['The Saturn V rocket, which took people to the Moon, was designed in Huntsville.'],
    },
    ak: {
      text: 'Alaska is by far the largest state of the United States, but only about 740,000 people live there. Canada lies between it and the rest of the country.',
      stories: [
        ['The dogs who saved the town of Nome', 'In January 1925 children in the remote town of Nome were ill with diphtheria, a deadly disease of the throat. The harbour was frozen, and no plane could fly in the extreme cold. The medicine was taken by train as far as possible. Then 20 men with teams of sled dogs carried it for 674 miles, passing it from one to the next. It took them five and a half days, through storms and temperatures below –40°C. The last team was led by a dog called Balto, who became a hero and has a statue in New York. But another dog, Togo, and his owner, Leonhard Seppala, had travelled the longest and most dangerous part.'],
      ],
      fits: 'Native peoples have lived in Alaska for thousands of years, and are about a fifth of the population. Russians came in the 1700s to hunt sea otters for their fur. In 1867 the United States bought the land for 7.2 million dollars, and many Americans thought that it was a waste of money. Later gold was discovered, and in 1968 a huge amount of oil. Part of the money from the oil is shared out among the people each year. The mainland of Russia is only about 55 miles away, across the Bering Strait.',
      capital: 'Juneau', largest: 'Anchorage', joined: 1959, nickname: 'The Last Frontier',
      know: ['No road leads to the capital, Juneau. People have to come by boat or plane.', 'Denali, 6,190 metres high, is the highest mountain in North America.'],
    },
    az: {
      text: 'Arizona is a state in the south-west of the United States, on the border with Mexico. It has deserts with giant cactuses, and the Grand Canyon in the north.',
      stories: [
        ['The gunfight at the O.K. Corral', 'Tombstone was a town that grew up quickly around silver mines. Its marshal, Virgil Earp, had been quarrelling with a group of cattle thieves known as the Cowboys. On the afternoon of 26 October 1881 he, his brothers Wyatt and Morgan and their friend Doc Holliday, a dentist and gambler, went to take away the Cowboys’ guns. Shooting began on a narrow piece of land near a stable called the O.K. Corral. In about 30 seconds around 30 shots were fired, and three of the Cowboys were killed. A book about Wyatt Earp, published in 1931, made the fight famous, and many films have been made about it.'],
      ],
      fits: 'Arizona belonged to Mexico until the middle of the 1800s. The Apache leader Geronimo fought against the American army until 1886. The Navajo, Hopi and other native nations own more than a quarter of the land. The population grew very quickly after air conditioning became common in the 1950s. In July 2023 the temperature in Phoenix, the capital, reached 43°C or more on 31 days in a row. In 1930 Clyde Tombaugh discovered Pluto from an observatory in Flagstaff. New Mexico is to the east.',
      capital: 'Phoenix', joined: 1912, nickname: 'Grand Canyon State',
      know: ['A bridge that used to cross the Thames in London was sold in 1968, taken apart, and built again at Lake Havasu City.'],
    },
    ar: {
      text: 'Arkansas is a state in the south of the United States, west of the river Mississippi. It has forests, hills and hot springs.',
      stories: [
        ['The Little Rock Nine', 'In 1954 the Supreme Court, the highest court in the United States, ruled that black and white children must be allowed to go to the same schools. In September 1957 nine black teenagers were due to start at Central High School in Little Rock, which had only white pupils. The governor of Arkansas sent soldiers to stop them, and an angry crowd shouted and spat at 15-year-old Elizabeth Eckford, who had arrived alone. President Dwight Eisenhower then sent 1,000 soldiers from the army to take the nine safely to their lessons. They were bullied all year. One of them, Ernest Green, became the first black student to graduate from the school.'],
      ],
      fits: 'The United States bought the land from France in 1803, as part of the Louisiana Purchase. The east is flat farmland beside the Mississippi, where cotton and rice are grown. The Ozark hills are in the north-west. In 1962 Sam Walton opened the first Walmart shop in the town of Rogers, and it is now the largest chain of shops in the world. The singer Johnny Cash worked in the cotton fields as a boy at Dyess. Tennessee and Mississippi are across the river.',
      capital: 'Little Rock', joined: 1836, nickname: 'The Natural State',
      know: ['Bill Clinton was the governor of Arkansas before he became president in 1993.', 'At the Crater of Diamonds State Park visitors may keep any diamonds that they find.'],
      remember: 'The name is pronounced “AR-kan-saw”.',
    },
    ca: {
      text: 'California is a state on the Pacific coast of the United States. It has about 39 million people, more than any other state. Los Angeles, San Francisco and San Diego are here.',
      stories: [
        ['The gold rush', 'On 24 January 1848 James Marshall was building a sawmill at Coloma when he saw pieces of gold in the water. He and the owner, John Sutter, tried to keep it secret, but the news got out. In 1849 people began to arrive from all over the world, and were called “forty-niners”. In a few years about 300,000 came. San Francisco grew from a village into a city. Most of the miners did not become rich, and those who sold them tools and food often did better. For the native peoples it was a disaster. Settlers killed thousands of them, and many more died of hunger and disease. Sutter lost his land and died poor.'],
      ],
      fits: 'California was ruled by Spain and then by Mexico, until the United States won it in a war in 1848. If it were a separate country its economy would be among the five largest in the world. Film companies came to Hollywood, in Los Angeles, from about 1910, because of the sunny weather. In the 1930s many poor farmers arrived from the dry states in the middle of the country. The computer industry began around Stanford University, in the area now called Silicon Valley. The San Andreas Fault, a great crack in the Earth, causes earthquakes, and forest fires are common. Nevada and Oregon are neighbours.',
      capital: 'Sacramento', largest: 'Los Angeles', joined: 1850, nickname: 'Golden State',
      know: ['Mount Whitney, the highest mountain in the main part of the United States, and Death Valley, the lowest point, are less than 100 miles apart.'],
    },
    co: {
      text: 'Colorado is a state in the west of the United States. The Rocky Mountains cover the western part, and the east is flat, dry plains. On average it is the highest state.',
      stories: [
        ['The Sand Creek massacre', 'In 1864 there was fighting between settlers and native peoples on the plains. Black Kettle, a chief of the Cheyenne, wanted peace. Army officers had led him to believe that his people would be safe at Sand Creek, and he put up an American flag over his tent. At dawn on 29 November Colonel John Chivington attacked the camp with about 700 soldiers. They killed at least 150 people, most of them women, children and old men. Captain Silas Soule had refused to let his men shoot, and later told an inquiry what had happened. He was murdered a few months later. Nobody was ever punished for the massacre.'],
      ],
      fits: 'Gold brought the first large groups of settlers in 1859, and mining towns grew up in the mountains. The Cheyenne, Arapaho and Ute peoples were forced off most of their land. In 1893 Katharine Lee Bates, a teacher, looked out from the top of Pikes Peak and was inspired to write the song America the Beautiful. Today the mountains are famous for skiing, at places such as Aspen and Vail. In 2012 Colorado and Washington were the first states to allow adults to use cannabis for pleasure.',
      capital: 'Denver', joined: 1876, nickname: 'Centennial State',
      know: ['Denver is called the Mile High City. One of the steps of the state’s parliament building is exactly one mile above sea level.'],
      remember: 'It became a state in 1876, 100 years after American independence, and so it is called the Centennial State.',
    },
    ct: {
      text: 'Connecticut is a small state in the north-east of the United States, between New York and Boston. It is part of the region called New England.',
      stories: [
        ['The Amistad', 'In 1839 Africans who had been kidnapped and sold in Cuba were being taken along the coast in a ship called La Amistad. Their leader, Sengbe Pieh, managed to break his chains, and they took over the ship. They ordered the crew to sail to Africa. But at night the sailors secretly turned north, and the ship reached the coast of the United States. The Africans were put in prison in Connecticut. People who were against slavery helped them, and the former president John Quincy Adams spoke for them at the Supreme Court. In 1841 it ruled that they were free, and the next year the 35 survivors sailed home to what is now Sierra Leone.'],
      ],
      fits: 'English settlers came from Massachusetts in the 1630s. In 1639 they wrote down rules for their government, which some people call the first written constitution in America. In the 1800s factories here made clocks, hats and guns, and Samuel Colt produced his famous revolver in Hartford. Mark Twain lived next door to other writers in the same city when he wrote Adventures of Huckleberry Finn. Many people in the south-west of the state now travel to work in New York City, and the area is one of the richest in the country.',
      capital: 'Hartford', largest: 'Bridgeport', joined: 1788, nickname: 'Constitution State',
      know: ['Yale University, founded in 1701, is in New Haven.'],
    },
    de: {
      text: 'Delaware is a very small state on the east coast of the United States, less than 100 miles long. In December 1787 it was the first to approve the American Constitution.',
      stories: [
        ['Caesar Rodney’s ride', 'In the summer of 1776 representatives of the thirteen British colonies met in Philadelphia to decide whether to declare independence. Delaware had three. On 1 July one was in favour, one was against, and the third, Caesar Rodney, was at home near Dover, about 70 miles away. He was seriously ill with cancer of the face. When he got the message he rode through the night in a thunderstorm. He arrived on 2 July, still in his muddy boots, just in time to vote. Thanks to him Delaware supported independence. A picture of him on his horse is on the 25-cent coin that honours the state.'],
      ],
      fits: 'Settlers from Sweden came in 1638, followed by the Dutch and then the English. The Swedes and Finns are said to have built the first log cabins in America. In 1802 a Frenchman, E. I. du Pont, started a gunpowder factory near Wilmington. His company, DuPont, later invented nylon and Teflon. Joe Biden represented the state in the Senate for 36 years before he became vice president and then president, and travelled home by train almost every night. Maryland is to the south and west.',
      capital: 'Dover', largest: 'Wilmington', joined: 1787, nickname: 'First State',
      know: ['More than half of the largest American companies are officially registered here, because its business laws suit them.'],
    },
    fl: {
      text: 'Florida is a state in the far south-east of the United States. Most of it is a long, flat peninsula between the Atlantic Ocean and the Gulf of Mexico. It is warm and sunny, but hurricanes are common.',
      stories: [
        ['Rockets from Cape Canaveral', 'In about 1950 the United States began to launch rockets from Cape Canaveral, on the east coast. It is fairly near the equator, where the Earth’s spin gives a rocket extra speed, and if something goes wrong the pieces fall into the sea. On 16 July 1969 about a million people came to watch as Apollo 11 took off. Four days later Neil Armstrong and Buzz Aldrin became the first people to walk on the Moon. There have been tragedies too. On 28 January 1986 the space shuttle Challenger broke apart 73 seconds after its launch. All seven people on board died, including a teacher, Christa McAuliffe, and many schoolchildren were watching on television.'],
      ],
      fits: 'Spain ruled Florida for most of the time from 1565 to 1821. St Augustine, founded in 1565, is the oldest city in the United States that has been lived in ever since Europeans founded it. The Seminole people hid in the Everglades, a huge wetland, when the American army tried to remove them. In the 1890s Henry Flagler built a railway along the coast and grand hotels, and tourists began to come. After the Cuban revolution of 1959 hundreds of thousands of Cubans moved to Miami. In 2000 George W. Bush became president after winning Florida by only 537 votes. Georgia and Alabama are to the north.',
      capital: 'Tallahassee', largest: 'Jacksonville', joined: 1845, nickname: 'Sunshine State',
      know: ['Walt Disney World, near Orlando, opened in 1971 and is the most visited holiday resort in the world.'],
    },
    ga: {
      text: 'Georgia is a large state in the south-east of the United States. It was founded in 1733 as a British colony and named after King George II. Its capital is Atlanta.',
      stories: [
        ['General Sherman’s march to the sea', 'The American Civil War, from 1861 to 1865, was fought between the northern states and the southern states, which wanted to keep slavery. In September 1864 the northern general William Tecumseh Sherman captured Atlanta. In November he set out for the coast, 250 miles away, with about 60,000 soldiers. They took food from the farms and burned buildings, railways and crops, so that the South could not go on fighting. Thousands of enslaved people left their owners and followed the army. In December Sherman reached Savannah, and offered the city to President Abraham Lincoln as a Christmas present. The novel Gone with the Wind describes these events from the side of the white Southerners.'],
      ],
      fits: 'James Oglethorpe founded Georgia as a place where poor people from Britain could begin a new life. At first slavery was not allowed, but this changed after less than 20 years. In 1838 the Cherokee people were forced to leave for what is now Oklahoma, on the Trail of Tears, and thousands died on the way. Atlanta has one of the busiest airports in the world, and many films and television series are made in the state. It is also known for peaches and peanuts. Florida is to the south.',
      capital: 'Atlanta', joined: 1788, nickname: 'Peach State',
      know: ['Martin Luther King, the leader of the campaign for equal rights, was born in Atlanta in 1929.', 'Coca-Cola was invented in Atlanta in 1886.'],
    },
    hi: {
      text: 'Hawaii is a chain of volcanic islands in the middle of the Pacific Ocean. In 1959 it became the last of the 50 states of the United States.',
      stories: [
        ['Queen Liliʻuokalani, the last ruler of Hawaii', 'In the 1800s Hawaii was a kingdom, but rich American and European sugar growers had more and more power. Liliʻuokalani became queen in 1891. She wanted a new constitution that would give power back to her and to the Hawaiian people. In January 1893 a group of businessmen overthrew her, while American marines stood near by. Two years later some of her supporters tried to bring her back, and she was locked in a room in her own palace for months. She wrote songs, and her best known is Aloha ʻOe. In 1898 the United States took over the islands. In 1993 it officially apologised.'],
      ],
      fits: 'Polynesians reached the islands about 1,000 years ago in large canoes, finding their way by the stars. The British explorer James Cook arrived in 1778, and was killed there the next year. By 1810 King Kamehameha I had joined the islands into one kingdom. Workers came from Japan, China, the Philippines and Portugal to work in the sugar fields. On 7 December 1941 Japanese planes attacked American warships in Pearl Harbor and killed about 2,400 people. This brought the United States into the Second World War. California is about 2,400 miles away.',
      capital: 'Honolulu', joined: 1959, nickname: 'Aloha State',
      know: ['President Barack Obama was born in Honolulu in 1961.', 'Surfing was developed by the Hawaiians and other Polynesians.'],
    },
    id: {
      text: 'Idaho is a mountainous state in the north-west of the United States. It grows about a third of the country’s potatoes.',
      stories: [
        ['Sacagawea meets her brother', 'In 1804 President Thomas Jefferson sent two explorers, Meriwether Lewis and William Clark, to find a way across America to the Pacific. A young woman of the Shoshone people, Sacagawea, went with them to translate, and carried her baby on her back. When she was about 12 another tribe had captured her and taken her far from home. In August 1805 the explorers met a group of Shoshone near the border of what is now Idaho. They needed to buy horses to cross the mountains. Sacagawea was called to translate, and suddenly recognised the chief, Cameahwait. He was her brother. She cried and hugged him. The explorers got their horses, and reached the ocean that November.'],
      ],
      fits: 'Gold was discovered in 1860, and miners rushed in. In 1877 the American army tried to force the Nez Perce people on to a small area of land. Led by Chief Joseph and others, about 750 of them fled for more than 1,100 miles towards Canada, but were stopped just before the border. When he surrendered he is said to have declared: “I will fight no more forever.” Hells Canyon, on the border with Oregon, is deeper than the Grand Canyon. Much of the state is wilderness without roads.',
      capital: 'Boise', joined: 1890, nickname: 'Gem State',
      know: ['The Shoshone Falls, on the Snake River, are higher than Niagara Falls.'],
    },
    il: {
      text: 'Illinois is a state in the Midwest of the United States, beside Lake Michigan. It has rich farmland, and Chicago, the third largest city in the country.',
      stories: [
        ['The Great Chicago Fire', 'In 1871 most of Chicago was built of wood, and there had been hardly any rain all summer. On the evening of 8 October a fire began in the barn of Catherine O’Leary. A strong wind spread it, and it burned for two days. About 300 people died, and around 100,000 lost their homes. A newspaper said that it had started when Mrs O’Leary’s cow kicked over a lamp. The reporter later admitted that he had made this up, but by then everyone believed it. The city was rebuilt very quickly. Architects tried out new ideas, and the building that is often called the first skyscraper was finished there in 1885.'],
      ],
      fits: 'In the 1800s railways from all parts of the country met in Chicago, which became a centre for grain and meat. In the 1920s selling alcohol was illegal in the United States, and the gangster Al Capone grew rich by doing so. In the first half of the 1900s hundreds of thousands of black people moved to the city from the South, and brought blues music with them. Abraham Lincoln lived in Springfield, the state capital, before he became president in 1861. Barack Obama began his political career in Chicago. Iowa is to the west and Indiana to the east.',
      capital: 'Springfield', largest: 'Chicago', joined: 1818, nickname: 'Prairie State',
      know: ['The state’s farms grow huge amounts of maize and soya beans.'],
    },
    in: {
      text: 'Indiana is a state in the Midwest of the United States, between Lake Michigan and the Ohio River. Its capital, Indianapolis, is famous for motor racing.',
      stories: [
        ['The Indianapolis 500', 'The Indianapolis 500 is a car race of 500 miles that is held every May. The first was in 1911, and the winner was Ray Harroun. The track had been covered with more than three million bricks, and a strip of them still marks the finishing line. Winners now kneel down and kiss it. The winner also drinks a bottle of milk. This began in 1936, when Louis Meyer drank buttermilk after his victory, because his mother had told him that it was good on a hot day. A company that sold milk saw the photograph and realised that it was excellent advertising. About 300,000 people come to watch the race.'],
      ],
      fits: 'The name means “land of the Indians”, but by about 1840 most of the native peoples had been forced to leave. Tecumseh, a leader of the Shawnee, had tried to unite many peoples against the settlers, but his followers were defeated at Tippecanoe in 1811. Basketball is especially popular in the state. Michael Jackson was born in 1958 in Gary, a city built around a huge steelworks. The actor James Dean grew up on a farm at Fairmount. Ohio is to the east.',
      capital: 'Indianapolis', joined: 1816, nickname: 'Hoosier State',
      know: ['People from Indiana are called Hoosiers, and nobody knows for certain why.'],
    },
    ia: {
      text: 'Iowa is a farming state in the Midwest of the United States, between the rivers Mississippi and Missouri. It grows more maize than any other state.',
      stories: [
        ['The plane crash that killed Buddy Holly', 'In the winter of 1959 several young rock and roll stars were touring the Midwest in an old bus with a broken heater. After a concert at Clear Lake, in Iowa, on 2 February Buddy Holly hired a small plane to get to the next town. One of his musicians, Waylon Jennings, gave his seat to J. P. Richardson, known as the Big Bopper, who had flu. Ritchie Valens won the last seat by tossing a coin. A few minutes after take-off, early on 3 February, the plane crashed in a field, and all three and the pilot were killed. Holly was 22 and Valens only 17. In 1971 Don McLean sang about it in American Pie as “the day the music died”.'],
      ],
      fits: 'Before settlers arrived in the 1830s most of Iowa was covered with tall grass. Almost all of it is now farmland, and the state has about seven times as many pigs as people. In 1930 the artist Grant Wood painted American Gothic, a famous picture of a serious couple in front of a white house. The house is in the town of Eldon. In 1959 the Soviet leader Nikita Khrushchev visited a farm here to see how so much maize was grown. The film Field of Dreams, about baseball, was made near Dyersville. Nebraska is to the west.',
      capital: 'Des Moines', joined: 1846, nickname: 'Hawkeye State',
      know: ['For many years Iowa was the first state to vote when the parties chose their candidates for president.'],
    },
    ks: {
      text: 'Kansas is a state in the middle of the United States. Most of it is flat or gently rolling farmland, where a great deal of wheat is grown.',
      stories: [
        ['“Bleeding Kansas”', 'In 1854 the American government decided that the settlers of Kansas could vote on whether to allow slavery. People for and against it rushed in from other states, and there was soon violence between them. In May 1856 a group who supported slavery attacked the town of Lawrence. A few days later John Brown, a very religious man who hated slavery, and his followers killed five settlers at Pottawatomie Creek. The fighting went on for years, and people called the area “Bleeding Kansas”. In January 1861 Kansas joined the United States as a state without slavery. The American Civil War, which was fought over slavery, began that April.'],
      ],
      fits: 'In the 1870s cowboys drove huge herds of cattle from Texas to railway towns such as Dodge City, where Wyatt Earp helped to keep order. In the same years Mennonites, a Protestant group from Russia, brought a kind of wheat that grew well in the dry climate. In the 1930s there was a long drought, and winds blew the soil away in black clouds. In 1954 a black father from Topeka, Oliver Brown, and other parents won a famous court case, and separate schools for black children became illegal. Missouri is to the east.',
      capital: 'Topeka', largest: 'Wichita', joined: 1861, nickname: 'Sunflower State',
      know: ['In The Wizard of Oz a tornado carries Dorothy from her farm in Kansas to the land of Oz.', 'Amelia Earhart, the first woman to fly alone across the Atlantic, was born in Atchison in 1897.'],
      remember: 'The larger of the two cities called Kansas City is in the neighbouring state, Missouri.',
    },
    ky: {
      text: 'Kentucky is a state between the Appalachian Mountains and the river Mississippi. It is known for horses, coal and bourbon, a kind of whiskey made mainly from maize.',
      stories: [
        ['Colonel Sanders and his chicken', 'Harland Sanders had many jobs as a young man, and lost several of them. In 1930 he began to run a petrol station in Corbin, in Kentucky, and cooked fried chicken for hungry drivers. It became so popular that he opened a restaurant, and the governor gave him the honorary title of colonel. In the 1950s a new main road was built past the town, and his customers disappeared. At about 65 he set out in his car with a pressure cooker and his secret mixture of 11 herbs and spices. He asked restaurants to sell his chicken and pay him a few cents for each one. By 1964 more than 600 places were doing so.'],
      ],
      fits: 'In 1775 Daniel Boone led a group of men who cut a road through the mountains into Kentucky, and settlers followed. Abraham Lincoln, the president who ended slavery, and Jefferson Davis, his opponent in the Civil War, were both born here, about 100 miles apart. The state allowed slavery but did not leave the United States. Louisville is the home of the Kentucky Derby, a horse race run every May since 1875. The boxer Muhammad Ali was born there in 1942. Tennessee is to the south.',
      capital: 'Frankfort', largest: 'Louisville', joined: 1792, nickname: 'Bluegrass State',
      know: ['A large part of the American government’s gold is kept in a strongly guarded building at Fort Knox.'],
    },
    la: {
      text: 'Louisiana is a state in the south of the United States, where the river Mississippi flows into the Gulf of Mexico. Much of it is wetland. French and African traditions have shaped its food and music, and its largest city is New Orleans.',
      stories: [
        ['Hurricane Katrina', 'Much of New Orleans lies below sea level, and walls and banks protect it from the water. On 29 August 2005 Hurricane Katrina hit the coast. The walls broke in more than 50 places, and about 80% of the city was flooded. Many people did not have a car or enough money to leave. Some had to wait for days on the roofs of their houses. Tens of thousands went to the Superdome, a sports stadium, where there was not enough food or water. More than 1,300 people died in the storm and the floods. Many of the poorest areas, where most people were black, were hit hardest, and tens of thousands never came back.'],
      ],
      fits: 'France claimed the area in 1682 and named it after King Louis XIV. In 1803 Napoleon sold it to the United States, along with a huge part of the middle of the continent. This is called the Louisiana Purchase. The Cajuns are descended from French speakers whom the British had forced to leave eastern Canada in the 1700s. Jazz began in New Orleans in about 1900, and Louis Armstrong was born there. The carnival of Mardi Gras is held every February or March. The coast is losing land to the sea. Texas is to the west.',
      capital: 'Baton Rouge', largest: 'New Orleans', joined: 1812, nickname: 'Pelican State',
      know: ['Louisiana is divided into areas called parishes, and other states have counties.'],
    },
    me: {
      text: 'Maine is a state in the north-east corner of the United States. It has thick forests and a rocky coast, and catches more lobsters than any other state.',
      stories: [
        ['Stephen King, the master of horror stories', 'Stephen King was born in Portland, in Maine, in 1947. In 1973 he was a teacher with two small children, and the family was so poor that they lived in a trailer and had no telephone. He began a story about a lonely girl who is bullied at school and can move things with her mind. He was not happy with it and threw it away. His wife Tabitha took the pages out of the bin and told him to go on. The book was Carrie. It sold more than a million copies as a paperback. Since then he has written dozens of best-selling novels, such as It and The Shining, and many of them take place in small towns in Maine.'],
      ],
      fits: 'The Wabanaki, a group of native peoples, have lived in the area for thousands of years. Maine was part of Massachusetts until 1820. It then became a state without slavery at the same time as Missouri joined with slavery, so that the two sides stayed equal. The coast has so many bays and islands that, measured around all of them, it is longer than California’s. Acadia National Park, by the sea, is one of the most visited in the country. New Hampshire is the only other state that it touches. Canada is to the north and east.',
      capital: 'Augusta', largest: 'Portland', joined: 1820, nickname: 'Pine Tree State',
      know: ['The most easterly point of the main part of the United States is here.'],
    },
    md: {
      text: 'Maryland is a small state on the east coast of the United States. It lies around Chesapeake Bay, a long arm of the sea that is famous for crabs.',
      stories: [
        ['Harriet Tubman', 'Harriet Tubman was born into slavery in Maryland in about 1822. When she was a girl a man threw a heavy weight that hit her head, and for the rest of her life she suddenly fell asleep at times. In 1849 she escaped to Pennsylvania, where there was no slavery. But she went back about 13 times, at great risk, and led around 70 people to freedom. They travelled at night and hid by day in the homes of people who were against slavery. This secret network was called the Underground Railroad. During the Civil War she worked as a nurse and spy, and helped to lead a raid that freed more than 700 people.'],
      ],
      fits: 'Maryland was founded in 1634 as a colony where Catholics could live in safety. In the 1760s two English surveyors, Charles Mason and Jeremiah Dixon, marked its northern border. The Mason–Dixon line was later seen as the border between the North and the South. The state allowed slavery but stayed in the United States during the Civil War. The Battle of Antietam, fought here in September 1862, was the bloodiest day in American history. In 1814 Francis Scott Key saw the British attack a fort in Baltimore, and wrote the words of the American national anthem.',
      capital: 'Annapolis', largest: 'Baltimore', joined: 1788, nickname: 'Old Line State',
      know: ['The land for Washington, D.C., the American capital, was given by Maryland.'],
    },
    ma: {
      text: 'Massachusetts is a state in the north-east of the United States. English settlers called the Pilgrims landed here in 1620, and the American Revolution began here in 1775.',
      stories: [
        ['The Salem witch trials', 'In early 1692 two girls in Salem Village began to have strange fits. A doctor said that they were bewitched, and they accused three women. One of them, an enslaved woman called Tituba, confessed, probably because she had been beaten. Soon neighbours were accusing each other, and more than 200 people were named as witches. Nineteen were hanged. Giles Corey, who was about 80, refused to answer the court, and was crushed to death with heavy stones. When even the governor’s wife was accused people began to doubt the whole thing, and the trials were stopped. Five years later one of the judges, Samuel Sewall, apologised in church.'],
      ],
      fits: 'The Pilgrims were Protestants who had left England because of their religion. The Wampanoag, the people who already lived there, helped them to survive. In December 1773 colonists who were angry about British taxes threw a cargo of tea into Boston Harbour. In April 1775 the first shots of the American Revolution were fired at Lexington. President John F. Kennedy was born in Brookline, next to Boston, in 1917. In 2004 Massachusetts was the first American state where couples of the same sex could marry. New York is to the west.',
      capital: 'Boston', joined: 1788, nickname: 'Bay State',
      know: ['Harvard, founded in 1636, is the oldest university in the United States.', 'Basketball was invented in Springfield in 1891.'],
    },
    mi: {
      text: 'Michigan is a state in the north of the United States that touches four of the five Great Lakes. It is made up of two large peninsulas, joined by a bridge five miles long. Detroit is famous for making cars.',
      stories: [
        ['Henry Ford and the five-dollar day', 'Henry Ford wanted to build a car that ordinary people could buy. In 1913, at his factory near Detroit, he introduced a moving assembly line. The cars passed along in front of the workers, and each man did one small job again and again. A Model T now took about an hour and a half to put together, and before it had taken twelve hours. But the work was so boring that men kept leaving. In January 1914 Ford more than doubled their pay to five dollars a day, and thousands of people came to look for work. The company also sent inspectors to the workers’ homes, to check that they did not drink too much.'],
      ],
      fits: 'In 1835 Michigan and Ohio almost went to war over the city of Toledo. Ohio got the city, and Michigan was given the northern peninsula, which turned out to be rich in copper and iron. In 1959 Berry Gordy started the record company Motown in Detroit, and made stars of Stevie Wonder, Diana Ross and Marvin Gaye. When car factories closed many people left the city. It had about 1.85 million people in 1950, and now has about 650,000. Kellogg’s, which makes corn flakes, began in Battle Creek. Canada is just across the water.',
      capital: 'Lansing', largest: 'Detroit', joined: 1837, nickname: 'Great Lakes State',
      know: ['General Motors and Ford are both based in and around Detroit.'],
      remember: 'The southern part has the shape of a mitten, and people often point to a place on their hand to show where they live.',
    },
    mn: {
      text: 'Minnesota is a state in the north of the United States, next to Canada. It has very cold winters and more than 10,000 lakes. The river Mississippi begins here.',
      stories: [
        ['The hanging of 38 Dakota men', 'The Dakota people had sold most of their land in Minnesota to the American government. In the summer of 1862 the money that they had been promised did not arrive, and they were starving. A trader is said to have told them to eat grass. Some of them attacked settlers, and in about six weeks hundreds of people were killed. Afterwards the army put hundreds of Dakota men on trial, some for only a few minutes, and sentenced 303 to death. President Abraham Lincoln read the records and saved most of them. But on 26 December 1862, in Mankato, 38 were hanged at the same time. It was the largest mass execution in American history. The rest of the Dakota were driven out of the state.'],
      ],
      fits: 'Many of the settlers who came in the 1800s were from Sweden, Norway and Germany. Most of the iron for American steel has come from mines in the north. The Mayo Clinic, in Rochester, is one of the best-known hospitals in the world. Bob Dylan grew up in Hibbing, and the musician Prince was born in Minneapolis. In May 2020 a police officer in Minneapolis, Derek Chauvin, killed George Floyd, a black man, by kneeling on his neck. People all over the world protested against racism, and Chauvin was sent to prison. Wisconsin is to the east.',
      capital: 'St. Paul', largest: 'Minneapolis', joined: 1858, nickname: 'Land of 10,000 Lakes',
      know: ['The Mall of America, near Minneapolis, is the largest shopping centre in the country.'],
    },
    ms: {
      text: 'Mississippi is a state in the south of the United States, beside the river of the same name. Blues music developed here among black farm workers.',
      stories: [
        ['The murder of Emmett Till', 'In August 1955 Emmett Till, a 14-year-old black boy from Chicago, was visiting relatives in Mississippi. A white woman, Carolyn Bryant, said that he had whistled at her or spoken to her rudely in her shop. A few nights later her husband and his half-brother took the boy from his bed, beat him terribly, shot him and threw him in a river. His mother, Mamie, wanted everyone to see what had been done, and left his coffin open. A jury of white men found the two men not guilty in about an hour. The next year they admitted the murder to a magazine, for money. The case helped to start the campaign for equal rights for black people.'],
      ],
      fits: 'Before the Civil War the state was very rich from cotton, and more than half of its people were slaves. In 1863 the northern army captured the town of Vicksburg after a siege of 47 days, and gained control of the river. Mississippi is now one of the poorest states. According to legend the blues musician Robert Johnson sold his soul to the devil at a crossroads so that he could play the guitar brilliantly. The novelist William Faulkner lived in Oxford. In 2020 the state changed its flag, which had included the battle flag of the Confederacy, the side that fought for slavery. Alabama is to the east.',
      capital: 'Jackson', joined: 1817, nickname: 'Magnolia State',
      know: ['Elvis Presley was born in a tiny house in Tupelo in 1935.'],
    },
    mo: {
      text: 'Missouri is a state in the middle of the United States, where the river Missouri flows into the Mississippi. In the 1800s settlers set out from here for the West.',
      stories: [
        ['Dred Scott asks for his freedom', 'Dred Scott was a slave whose owner, an army doctor, had taken him to live in areas where slavery was not allowed. In 1846, in St Louis, he and his wife Harriet asked a court to declare them free. The case went on for 11 years and reached the Supreme Court, the highest court in the country. In March 1857 the chief judge, Roger Taney, announced that black people could not be citizens and had no rights that white people had to respect. Many people in the North were furious. The decision was one of the causes of the Civil War, which began in 1861. A few weeks after it the Scotts were given their freedom by a new owner. Dred Scott died the next year.'],
      ],
      fits: 'The Oregon Trail and other long routes to the West began near Kansas City. In 1860 and 1861 riders of the Pony Express carried letters from St Joseph to California in about ten days. Harry Truman, the president who decided to use the atomic bomb in 1945, came from Missouri. Walt Disney spent part of his childhood on a farm at Marceline. The writer Mark Twain grew up in Hannibal, on the Mississippi, which inspired The Adventures of Tom Sawyer. Missouri has borders with eight other states, and Kansas is to the west.',
      capital: 'Jefferson City', largest: 'Kansas City', joined: 1821, nickname: 'Show Me State',
      know: ['The Gateway Arch in St Louis, 192 metres high, is a monument to the people who travelled west.'],
    },
    mt: {
      text: 'Montana is a very large state in the north-west of the United States, on the border with Canada. It has high mountains in the west and wide plains in the east, and only about 1.1 million people.',
      stories: [
        ['The Battle of the Little Bighorn', 'In 1876 the American government ordered the Lakota and Cheyenne peoples to leave their hunting grounds, where gold had been found, and live on reservations. Thousands of them refused, and gathered in a huge camp beside the Little Bighorn river. On 25 June an army officer, George Custer, found it and attacked at once, without waiting for more soldiers. He did not know how large the camp was. Warriors led by Crazy Horse and others surrounded him, and Custer and about 210 men with him were all killed. It was the greatest victory of the native peoples in these wars. But the army sent many more soldiers, and within a year most of the Lakota had been forced to give up.'],
      ],
      fits: 'Copper from Butte was used for electric wires all over the country, and the town’s giant mine is now a lake full of poisonous water. In 1916 Jeannette Rankin, from Missoula, became the first woman to be elected to Congress, the American parliament. She voted against going to war in 1917, and again in 1941. In 1902 the first partial skeleton of a Tyrannosaurus rex was found here. There are more than twice as many cattle as people. Idaho is to the west and North Dakota to the east.',
      capital: 'Helena', largest: 'Billings', joined: 1889, nickname: 'Treasure State',
      know: ['Glacier National Park is in the north-west, and part of Yellowstone is in the south.'],
    },
    ne: {
      text: 'Nebraska is a farming state on the Great Plains, in the middle of the United States. It is known for maize and beef.',
      stories: [
        ['Standing Bear wins his case', 'In 1877 the American government forced the Ponca people to leave their land in Nebraska and move to what is now Oklahoma. Many of them died, including the son of a chief called Standing Bear. He had promised to bury the boy at home. In the winter of 1879 he and about 30 others set out to walk back with the body, and soldiers arrested them. With the help of a journalist and lawyers he took his case to court in Omaha. He held up his hand and said that it was a different colour from the judge’s, but that if it was cut he would feel pain, and the blood would be the same colour. The judge ruled, for the first time, that a native American was a person under the law.'],
      ],
      fits: 'In the middle of the 1800s hundreds of thousands of people passed through Nebraska on their way to the West, following the river Platte. From 1862 settlers could have 160 acres of land for almost nothing if they farmed it for five years. There were few trees, so many built houses out of blocks of earth and grass. Malcolm X, a leader of the struggle for black people’s rights, was born in Omaha in 1925. Every March hundreds of thousands of sandhill cranes rest beside the Platte. Kansas is to the south.',
      capital: 'Lincoln', largest: 'Omaha', joined: 1867, nickname: 'Cornhusker State',
      know: ['Warren Buffett, one of the richest men in the world, lives in Omaha.', 'Nebraska’s parliament has only one house, and every other American state has two.'],
    },
    nv: {
      text: 'Nevada is the driest state in the United States. Most of it is desert and mountains. About three-quarters of its people live in and around Las Vegas, a city famous for casinos.',
      stories: [
        ['How Las Vegas became a city of casinos', 'Gambling became legal in Nevada in 1931, when Las Vegas was a small railway town. In the 1940s Benjamin “Bugsy” Siegel, a gangster from New York, took over the building of a luxury hotel and casino there, the Flamingo. The money came from other criminals. It cost about six million dollars, much more than planned, and some of them suspected that he was stealing it. When it opened in December 1946 it was not finished, and it lost money. In June 1947 somebody shot Siegel dead at a house in Beverly Hills, and the murder was never solved. The hotel was soon a great success, and many others were built along the road that is now called the Strip.'],
      ],
      fits: 'In 1859 a huge amount of silver was discovered in Nevada, and miners poured in. It became a state in 1864, during the Civil War, partly because President Abraham Lincoln wanted its support. The Hoover Dam, finished in 1935, holds back the Colorado River on the border with Arizona. From 1951 atomic bombs were tested in the desert, about 65 miles from Las Vegas. Tourists watched the explosions from the city. The American government owns about 80% of the land. California is to the west.',
      capital: 'Carson City', largest: 'Las Vegas', joined: 1864, nickname: 'Silver State',
      know: ['Area 51, a secret air base, is in the desert. Many people used to believe that aliens were kept there.'],
    },
    nh: {
      text: 'New Hampshire is a small state in the north-east of the United States. It has mountains, forests and only about 18 miles of coast. It is part of the region called New England.',
      stories: [
        ['The Old Man of the Mountain', 'High on a cliff in the White Mountains five ledges of granite looked like the face of an old man, seen from the side. It was about 12 metres tall. Settlers first noticed it in 1805, and it became the symbol of the state. It was on road signs, number plates and a coin. Ice was slowly breaking up the rock. For many years a father and son, Niels and David Nielsen, climbed up every summer to repair the cracks with cement and steel rods. But in the night of 3 May 2003 the whole face fell off. People were so sad that they left flowers at the foot of the cliff.'],
      ],
      fits: 'Every four years New Hampshire holds one of the first votes to choose the parties’ candidates for president, so politicians spend months there talking to people. In the tiny village of Dixville Notch the few voters go to the polls at midnight. In July 1944 representatives of 44 countries met in a hotel at Bretton Woods, and agreed to create the World Bank and the International Monetary Fund. In 1934 a wind of 231 miles an hour was measured on Mount Washington. The poet Robert Frost lived on a farm at Derry. Vermont is to the west.',
      capital: 'Concord', largest: 'Manchester', joined: 1788, nickname: 'Granite State',
      know: ['The state’s motto is “Live Free or Die”.'],
    },
    nj: {
      text: 'New Jersey is a small state on the east coast of the United States, between New York City and Philadelphia. It has more people for its size than any other state.',
      stories: [
        ['Thomas Edison’s invention factory', 'In 1876 the inventor Thomas Edison opened a laboratory in the village of Menlo Park, in New Jersey. He had a team of skilled workers, and it was one of the first places in the world built just for making inventions. In 1877 he spoke the words “Mary had a little lamb” into a new machine, and it repeated them. This was the phonograph, the first machine that could play back sound. In 1879 he made an electric light bulb that burned for more than 13 hours, and then improved it. He was not the only inventor of the bulb, but he also built the system that brought electricity to houses. By the end of his life he had 1,093 American patents.'],
      ],
      fits: 'On Christmas night in 1776, during the American War of Independence, George Washington crossed the icy river Delaware with his army, and won a surprise victory at Trenton. The scientist Albert Einstein lived in Princeton from 1933 until his death in 1955. In May 1937 the German airship Hindenburg caught fire while it was landing at Lakehurst, and 36 people died. The singers Frank Sinatra and Bruce Springsteen both come from New Jersey. The state is called the Garden State because of its farms. It is the only one where drivers may not fill up their own cars with petrol.',
      capital: 'Trenton', largest: 'Newark', joined: 1787, nickname: 'Garden State',
      know: ['The streets in the American version of the board game Monopoly are named after streets in Atlantic City, a seaside resort here.'],
    },
    nm: {
      text: 'New Mexico is a state in the south-west of the United States. Most of it is high desert. About half of its people have Spanish or Mexican roots, and many belong to native peoples such as the Pueblo and Navajo.',
      stories: [
        ['The first atomic bomb', 'During the Second World War the United States was secretly building an atomic bomb. The scientists, led by Robert Oppenheimer, worked at Los Alamos, a laboratory in the mountains of New Mexico. On 16 July 1945, before sunrise, they tested the first one in the desert further south. The test was called Trinity. The explosion was brighter than the Sun, and turned the sand to green glass. Oppenheimer later said that he had thought of a line from a Hindu holy book: “Now I am become Death, the destroyer of worlds.” Three weeks later atomic bombs destroyed the Japanese cities of Hiroshima and Nagasaki. Families who lived near the test were never warned, and many believe that it gave them cancer.'],
      ],
      fits: 'The Pueblo peoples have lived here in villages of mud brick for more than 1,000 years. In 1680 they rebelled and drove out the Spanish, who came back 12 years later. The United States took the area from Mexico after a war in 1848. In 1881 Sheriff Pat Garrett shot Billy the Kid, a young outlaw. The artist Georgia O’Keeffe painted the desert here for decades. In 1947 something crashed near Roswell. The air force said that it was a balloon, but some people think that it was a spacecraft. The series Breaking Bad is set in Albuquerque. Arizona is to the west.',
      capital: 'Santa Fe', largest: 'Albuquerque', joined: 1912, nickname: 'Land of Enchantment',
      know: ['Santa Fe, founded in 1610, is the oldest state capital in the United States, and at almost 2,200 metres also the highest.'],
    },
    ny: {
      text: 'New York is a state in the north-east of the United States. New York City, the largest city in the country, is at its southern end. The rest is mostly farms, forests and mountains, and Niagara Falls is in the far west.',
      stories: [
        ['The Triangle factory fire', 'On 25 March 1911 a fire broke out near the top of a tall building in New York City, in a factory that made blouses. Most of the workers were young women who had come from Italy or were Jews from eastern Europe. The owners kept one of the doors locked, to stop workers from stealing or leaving early. The ladders of the fire brigade were too short to reach them. In less than 20 minutes 146 people died, and many of them had jumped from the windows. Frances Perkins, who saw it from the street, spent her life trying to make work safer. In 1933 she became the first woman in the American government’s cabinet. The fire led to many new laws.'],
      ],
      fits: 'The Dutch founded New Amsterdam in the 1620s, and the English took it over in 1664 and renamed it New York. In 1825 the Erie Canal joined the Hudson River to the Great Lakes, and the city became the most important port in the country. Between 1892 and 1954 about 12 million immigrants arrived at Ellis Island, in the harbour. On 11 September 2001 terrorists flew two planes into the towers of the World Trade Center, and almost 3,000 people died in the attacks that day. The Iroquois, or Haudenosaunee, are the native peoples of the northern part of the state. New Jersey is to the south.',
      capital: 'Albany', largest: 'New York City', joined: 1788, nickname: 'Empire State',
      know: ['New York City was the capital of the United States from 1785 to 1790, and George Washington became the first president there.'],
    },
    nc: {
      text: 'North Carolina is a state on the east coast of the United States. It stretches from long, sandy islands in the Atlantic to the Great Smoky Mountains.',
      stories: [
        ['The Greensboro sit-in', 'In 1960 black people in the southern states could buy things in many shops but were not allowed to sit down and eat there. On 1 February four black students, Ezell Blair, David Richmond, Franklin McCain and Joseph McNeil, sat down at the lunch counter of a Woolworths shop in Greensboro and politely asked for coffee. Nobody served them, but they stayed until the shop closed. The next day more students came, and by the end of the week there were hundreds. The protest spread to dozens of other cities. In July the shop gave in and served its first black customers. The counter is now in a museum in Washington.'],
      ],
      fits: 'In 1587 more than 100 English settlers came to live on Roanoke Island. When their leader returned three years later they had all disappeared, and only the word “Croatoan” was found, carved into a post. Nobody knows what happened to them. In December 1903 the brothers Wilbur and Orville Wright, from Ohio, made the first powered flight in history near Kitty Hawk, because the winds there were strong and steady. The state became rich from tobacco, and later Charlotte grew into a large centre for banks. The basketball player Michael Jordan grew up in Wilmington. Virginia is to the north.',
      capital: 'Raleigh', largest: 'Charlotte', joined: 1789, nickname: 'Tar Heel State',
      know: ['The pirate Blackbeard was killed off the coast in 1718.'],
    },
    nd: {
      text: 'North Dakota is a state in the north of the United States, on the border with Canada. It is a land of wide plains and very cold winters, with fewer than 800,000 people.',
      stories: [
        ['Theodore Roosevelt becomes a rancher', 'On 14 February 1884 the mother and the wife of Theodore Roosevelt, a young politician from New York, both died in the same house. He was 25, and heartbroken. He left his career and went to the Badlands, a wild area of what is now North Dakota, to raise cattle. At first the cowboys laughed at the rich man with glasses. He won their respect by working hard, and once he chased thieves who had stolen his boat and brought them to the sheriff. After two or three years he went back to politics. He became president in 1901, and protected huge areas of wild land. He said that without his time in North Dakota he would never have been president.'],
      ],
      fits: 'The Mandan and Hidatsa peoples lived in large villages beside the river Missouri. The explorers Lewis and Clark spent the winter of 1804 with them. Many of the later settlers were Norwegians and Germans who had been living in Russia. In November 1889 North and South Dakota became states on the same day. The president mixed up the papers so that nobody would know which he had signed first. Since about 2008 new ways of getting oil out of the rock have made it one of the country’s largest oil producers. In 2016 the Standing Rock Sioux led large protests against an oil pipeline.',
      capital: 'Bismarck', largest: 'Fargo', joined: 1889, nickname: 'Peace Garden State',
      know: ['The town of Rugby claims to be the exact centre of North America.'],
    },
    oh: {
      text: 'Ohio is a state in the Midwest of the United States, between Lake Erie and the Ohio River. Its largest cities are Columbus, Cleveland and Cincinnati.',
      stories: [
        ['The Wright brothers', 'Orville and Wilbur Wright owned a bicycle shop in Dayton, in Ohio. They read everything that had been written about flying, and found that many of the figures were wrong. So they built a small wind tunnel to test different shapes of wing. In December 1903, on the windy coast of North Carolina, they made the first controlled flights in a plane with an engine. The longest lasted 59 seconds. Then they went on working in a cow field near Dayton, until they could turn and fly for half an hour. For a long time hardly any newspapers believed them. In 1969 Neil Armstrong, who also came from Ohio, took small pieces of their first plane to the Moon.'],
      ],
      fits: 'In the 1800s thousands of people who were escaping from slavery in the South crossed the Ohio River. Harriet Beecher Stowe lived in Cincinnati for 18 years, and what she learned there helped her to write Uncle Tom’s Cabin, a famous novel against slavery. John D. Rockefeller started his oil company in Cleveland and became the richest man in the country. On 4 May 1970 soldiers shot at students who were protesting against the Vietnam War at Kent State University, and killed four of them. The Rock and Roll Hall of Fame is in Cleveland. Indiana is to the west.',
      capital: 'Columbus', joined: 1803, nickname: 'Buckeye State',
      know: ['Seven American presidents were born in Ohio.', 'John Glenn, the first American to orbit the Earth, in 1962, came from Ohio.'],
    },
    ok: {
      text: 'Oklahoma is a state on the plains north of Texas. In the 1800s the government forced many native peoples to move there from other parts of the United States, and 38 of their nations are based there today.',
      stories: [
        ['The Tulsa massacre', 'In 1921 Greenwood, a district of Tulsa, was one of the richest black neighbourhoods in the United States. People called it “Black Wall Street”. On 30 May a young black man, Dick Rowland, was accused of attacking a white girl in a lift. The next evening a crowd of white people gathered outside the court, and there was shooting. During the night and the following day a white mob attacked Greenwood. They burned more than 1,000 homes, as well as shops, churches and a hospital. Between 75 and 300 people were killed. Nobody was punished, and for decades the massacre was hardly mentioned in history books. The city has since searched for the graves of the victims.'],
      ],
      fits: 'In the 1830s the Cherokee, Choctaw and other peoples were driven from the south-east to this area, and thousands died on the way. Their journey is known as the Trail of Tears. The government had promised them the land, but in 1889 it opened part of it to settlers. At noon on 22 April about 50,000 people raced in to claim farms. In the 1930s drought and dust storms ruined many farmers, and thousands left for California, as John Steinbeck described in The Grapes of Wrath. In April 1995 a bomb in Oklahoma City killed 168 people. The singer Woody Guthrie was born in Okemah. Texas is to the south.',
      capital: 'Oklahoma City', joined: 1907, nickname: 'Sooner State',
      know: ['The name means “red people” in the language of the Choctaw.', 'Settlers who sneaked in too early before the race of 1889 were called “Sooners”.'],
    },
    or: {
      text: 'Oregon is a state on the Pacific coast of the United States. The west is green and rainy, and the east, behind the volcanoes of the Cascade Range, is dry.',
      stories: [
        ['The Oregon Trail', 'From the 1840s to the 1860s about 400,000 people travelled west on the Oregon Trail and the routes that branched off it. It began in Missouri and was about 2,000 miles long. Families packed food and tools into wagons pulled by oxen, and most people walked beside them. The journey took five or six months. Perhaps one in 20 died, mostly from diseases such as cholera and from accidents. Attacks by native people were rare, and many of them sold the travellers food or acted as guides. But the settlers took their land. The marks of the wagon wheels can still be seen in some places. Oregon’s first laws did not allow black people to settle there.'],
      ],
      fits: 'The United States and Britain both claimed the region until 1846, when they agreed on the present border with Canada. Most people live in the Willamette valley, which is known for wine. Crater Lake, in the hole left by a collapsed volcano, is the deepest lake in the country, at 594 metres. In 1971 Bill Bowerman, a running coach and one of the founders of Nike, invented a new sole for shoes by pouring rubber into his wife’s waffle iron. In 2000 Oregon was the first state to elect a president entirely by post. Washington is to the north.',
      capital: 'Salem', largest: 'Portland', joined: 1859, nickname: 'Beaver State',
      know: ['Powell’s Books, in Portland, is one of the largest bookshops in the world.'],
    },
    pa: {
      text: 'Pennsylvania is a large state in the north-east of the United States. The country’s Declaration of Independence and its Constitution were both agreed in its largest city, Philadelphia.',
      stories: [
        ['The Battle of Gettysburg', 'In the summer of 1863, during the American Civil War, General Robert E. Lee led the army of the southern states into the North. He met the northern army near the small town of Gettysburg on 1 July. They fought for three days. On the last afternoon Lee ordered about 12,500 men to walk across open fields towards the enemy’s guns, and about half were killed, wounded or captured. He had to retreat. About 50,000 men on both sides were lost, more than in any other battle of the war. In November President Abraham Lincoln came to open a cemetery for the soldiers. His speech lasted only about two minutes, but it is one of the most famous ever made.'],
      ],
      fits: 'In 1681 King Charles II gave the land to William Penn, a Quaker, to pay a debt that he had owed Penn’s father. The Quakers are a Christian group who believe in peace, and Penn welcomed people of all faiths. The scientist and politician Benjamin Franklin lived in Philadelphia. Around 1900 Pittsburgh produced much of the country’s steel. The Amish, a very traditional Christian group, still travel by horse and buggy. In March 1979 there was a serious accident at the Three Mile Island nuclear power station. Ohio is to the west.',
      capital: 'Harrisburg', largest: 'Philadelphia', joined: 1787, nickname: 'Keystone State',
      know: ['On 2 February each year people in Punxsutawney watch a groundhog called Phil. If he sees his shadow, they say, there will be six more weeks of winter.'],
    },
    ri: {
      text: 'Rhode Island is the smallest state in the United States, only about 48 miles from north to south. It is on the Atlantic coast, in the region called New England.',
      stories: [
        ['Roger Williams, who believed in religious freedom', 'Roger Williams was a minister in Massachusetts, a colony of strict Protestants called Puritans. He said that the government should not decide what people believed. He also said that the English king had no right to give away land that belonged to native peoples. The leaders decided to send him back to England. In January 1636 he escaped through the snow, and the Wampanoag and Narragansett peoples gave him shelter. The Narragansett let him have land, where he founded a settlement and called it Providence. People of all religions could live there. Many who were not welcome elsewhere, such as Quakers and Jews, moved to the colony.'],
      ],
      fits: 'On 4 May 1776 Rhode Island was the first colony to declare that it no longer obeyed the British king. But in 1790 it was the last of the first thirteen states to accept the Constitution. Its merchants organised more than half of all the American voyages that brought slaves from Africa. In 1790 Samuel Slater, who had learned how English machines worked, helped to start the first successful cotton mill in the country, in Pawtucket. In about 1900 the richest families of New York built enormous summer houses in Newport. Connecticut is to the west.',
      capital: 'Providence', joined: 1790, nickname: 'Ocean State',
      know: ['Most of the state is on the mainland, and not on an island.', 'The Touro Synagogue in Newport, opened in 1763, is the oldest synagogue building in the United States.'],
    },
    sc: {
      text: 'South Carolina is a state on the south-east coast of the United States. It has long beaches, old plantations and the historic city of Charleston. The American Civil War began here.',
      stories: [
        ['The slave who stole a warship', 'Robert Smalls was a slave who worked on the Planter, a ship used by the army of the southern states in the Civil War. Early on 13 May 1862 the white officers were asleep on shore in Charleston. Smalls, who was 23, put on the captain’s straw hat and sailed the ship out of the harbour. On the way he picked up his wife and children and other families. He knew the secret signals, and the guards in each fort let him pass. Then he put up a white sheet and handed the ship to the northern navy. He became its captain. After the war he bought the house of his former owner, and was elected to Congress, the American parliament, five times.'],
      ],
      fits: 'In the 1700s the colony grew rich from rice, and most of its people were enslaved Africans. About 40% of all the Africans brought to North America as slaves arrived through Charleston. Their descendants on the coast and islands, the Gullah, have kept their own language and crafts. In December 1860 South Carolina was the first state to leave the United States. The first shots of the war were fired at Fort Sumter in April 1861. In June 2015 a white racist murdered nine people in a black church in Charleston. Georgia is to the south.',
      capital: 'Columbia', largest: 'Charleston', joined: 1788, nickname: 'Palmetto State',
      know: ['Its nickname, the Palmetto State, comes from a kind of palm tree.'],
    },
    sd: {
      text: 'South Dakota is a state in the middle of the northern United States. The east is farmland, and the west has cattle ranches, the Badlands and the Black Hills. Mount Rushmore is there.',
      stories: [
        ['The struggle for the Black Hills', 'The Black Hills are holy to the Lakota people. In 1868 the American government signed a treaty that promised the hills to them for ever. But in 1874 an army expedition led by George Custer found gold there. Thousands of miners rushed in, and in 1877 the government took the land. On 29 December 1890 soldiers killed more than 250 Lakota, many of them women and children, at Wounded Knee Creek. In 1980 the Supreme Court, the highest court in the country, ruled that the hills had been taken illegally, and ordered the government to pay for them. The Lakota have refused the money, which has grown to more than a billion dollars. They want the land back.'],
      ],
      fits: 'From 1927 to 1941 the sculptor Gutzon Borglum and about 400 workers carved the heads of four presidents into Mount Rushmore, mainly with dynamite. A much larger statue of Crazy Horse, a Lakota leader, has been carved out of another mountain near by since 1948, and is far from finished. Laura Ingalls Wilder, who wrote Little House on the Prairie, spent part of her youth in De Smet. Every August hundreds of thousands of motorcyclists meet in the small town of Sturgis. North Dakota is to the north.',
      capital: 'Pierre', largest: 'Sioux Falls', joined: 1889, nickname: 'Mount Rushmore State',
      know: ['The four presidents on Mount Rushmore are George Washington, Thomas Jefferson, Theodore Roosevelt and Abraham Lincoln.'],
    },
    tn: {
      text: 'Tennessee is a long, narrow state in the south-east of the United States. It stretches from the Great Smoky Mountains to the river Mississippi. Nashville is the centre of country music.',
      stories: [
        ['The death of Martin Luther King', 'Martin Luther King led the campaign for equal rights for black people in the United States. In the spring of 1968 he came to Memphis to support the city’s rubbish collectors, who were on strike for better pay and safety. On the evening of 3 April he gave a speech. He said that he had seen the promised land, but that he might not get there with his listeners. The next day, on the balcony of the Lorraine Motel, a white criminal called James Earl Ray shot him dead. He was 39. There were riots in more than 100 cities. The motel is now a museum about the struggle for civil rights.'],
      ],
      fits: 'The Grand Ole Opry, a radio show of country music, has been broadcast from Nashville since 1925. In 1953 Elvis Presley, then a truck driver of 18, paid to make a recording at a studio in Memphis, and soon became the most famous singer in the world. The country singer Dolly Parton grew up with 11 brothers and sisters in a cabin in the mountains. In 1925 John Scopes, a teacher in Dayton, was put on trial because he had taught the theory of evolution. In the Second World War a secret city, Oak Ridge, was built to produce uranium for the first atomic bomb.',
      capital: 'Nashville', joined: 1796, nickname: 'Volunteer State',
      know: ['Graceland, Elvis Presley’s house in Memphis, is one of the most visited homes in the country.'],
      remember: 'The three stars on the state’s flag stand for its three regions, East, Middle and West Tennessee.',
    },
    tx: {
      text: 'Texas is the second largest state in the United States, both by area and by number of people. It is on the border with Mexico. Its largest city is Houston.',
      stories: [
        ['The Battle of the Alamo', 'Texas once belonged to Mexico, but many Americans had moved there. In 1835 they began to fight for independence. In February 1836 about 200 of them were in the Alamo, an old Spanish mission in San Antonio, when the Mexican president, Santa Anna, arrived with a large army. Among them were Davy Crockett, a famous hunter and politician, and Jim Bowie, known for his fighting knife. They held out for 13 days. On 6 March the Mexicans stormed the building and killed almost all the defenders. Six weeks later the Texans, shouting “Remember the Alamo!”, defeated Santa Anna and captured him. Texas was an independent country for almost ten years, until it joined the United States.'],
      ],
      fits: 'Slavery was one reason for the war with Mexico, which had banned it. On 19 June 1865, at the end of the Civil War, an army officer announced in Galveston that all slaves in Texas were free. The day is now a national holiday called Juneteenth. In January 1901 oil burst out of the ground at Spindletop, and the state soon became rich. American space flights are controlled from Houston, and so the astronauts of Apollo 13 sent their famous message about a problem there. President John F. Kennedy was shot dead in Dallas on 22 November 1963. Oklahoma is to the north.',
      capital: 'Austin', largest: 'Houston', joined: 1845, nickname: 'Lone Star State',
      know: ['Texas is larger than France.', 'The singer Beyoncé comes from Houston.'],
    },
    ut: {
      text: 'Utah is a state in the west of the United States. It has mountains, deserts, red rock arches and the Great Salt Lake. More than half of its people belong to the Mormon church, or grew up in it.',
      stories: [
        ['How the Mormons came to Utah', 'In 1830 Joseph Smith founded a new Christian church in the state of New York. He said that an angel had led him to golden plates, and published their message as the Book of Mormon. His followers, the Mormons, were attacked in several states, partly because some of the men had more than one wife. In 1844 a mob killed Smith. The next leader, Brigham Young, decided to take his people far away to the west. On 24 July 1847 he looked out over the dry valley beside the Great Salt Lake and said that this was the right place. They dug canals, grew crops and built Salt Lake City. In 1890 the church gave up the custom of having several wives, and six years later Utah became a state.'],
      ],
      fits: 'The state is named after the Ute, one of the peoples who lived there first. In May 1869 the railways from the east and the west met at Promontory. A golden spike was used to celebrate the first railway across the country. There are five national parks in the south, including Zion and Arches. Many Western films were made in Monument Valley, on the border with Arizona. The Winter Olympics were held in Salt Lake City in 2002, and will be held there again in 2034. Nevada is to the west.',
      capital: 'Salt Lake City', joined: 1896, nickname: 'Beehive State',
      know: ['The Great Salt Lake is so salty that swimmers float easily.'],
    },
    vt: {
      text: 'Vermont is a small state in the north-east of the United States, with green mountains, forests and villages. It produces more maple syrup than any other state.',
      stories: [
        ['Ethan Allen and the Green Mountain Boys', 'In the 1760s and 1770s New York and New Hampshire both claimed the land that is now Vermont. Ethan Allen led a group of settlers, the Green Mountain Boys, who chased away officials from New York. When the American War of Independence began they turned against the British. Early on 10 May 1775 Allen and fewer than 100 men crossed Lake Champlain and surprised the soldiers in Fort Ticonderoga, who were asleep. They captured it without killing anyone. The fort’s big guns later helped George Washington to drive the British out of Boston. In 1777 Vermont declared itself independent, and it did not join the United States until 1791.'],
      ],
      fits: 'Vermont’s constitution of 1777 was the first in America to ban slavery for adults. Its towns are small, and for a long time it had more cows than people. In 1885 a farmer in Jericho, Wilson Bentley, began to photograph snowflakes through a microscope. He took more than 5,000 pictures and said that he had never found two the same. The Trapp family, whose story is told in The Sound of Music, settled in Stowe. Bernie Sanders, who twice tried to become the Democratic candidate for president, was mayor of Burlington. Canada is to the north.',
      capital: 'Montpelier', largest: 'Burlington', joined: 1791, nickname: 'Green Mountain State',
      know: ['Montpelier has only about 8,000 people, fewer than any other state capital.', 'Ben and Jerry’s ice cream began in a former petrol station in Burlington in 1978.'],
    },
    va: {
      text: 'Virginia is a state on the east coast of the United States. Jamestown, the first English settlement in America that lasted, was founded here in 1607.',
      stories: [
        ['Pocahontas', 'Pocahontas was the daughter of Powhatan, who ruled about 30 native peoples in the area. She was about 11 when the English arrived in 1607. One of them, John Smith, later wrote that her father’s men were about to kill him when she laid her head on his to save him. Many historians doubt this. She often visited the settlers and brought them food. In 1613, during a war, the English captured her. She became a Christian, and in 1614 she married John Rolfe, who grew tobacco. This brought peace for some years. In 1616 they travelled to London, where she met King James I. She became ill as they were starting home, and died at Gravesend in Kent, aged about 21.'],
      ],
      fits: 'In 1619 a ship brought the first Africans who were sold in the English colonies here. Tobacco, grown by slaves, made the colony rich. George Washington, Thomas Jefferson and James Madison, who helped to create the United States, all owned plantations in Virginia. In 1831 Nat Turner, an enslaved preacher, led a famous rebellion. During the Civil War Richmond was the capital of the southern states. General Robert E. Lee surrendered at Appomattox in April 1865. In 1967 Richard and Mildred Loving, a white man and a black woman, won the right for couples like them to marry anywhere in the country. Maryland is to the north.',
      capital: 'Richmond', largest: 'Virginia Beach', joined: 1788, nickname: 'Old Dominion',
      know: ['Eight presidents were born here, more than in any other state.', 'The Pentagon, the headquarters of the American armed forces, is in Virginia, just outside Washington.'],
      remember: 'It is named after Queen Elizabeth I of England, who never married and was called the Virgin Queen.',
    },
    wa: {
      text: 'Washington is a state on the Pacific coast in the north-west of the United States, next to Canada. The west is green and rainy, and the east is dry. Its largest city is Seattle.',
      stories: [
        ['The hijacker who was never found', 'On 24 November 1971 a man who had bought a ticket under the name Dan Cooper got on a flight from Portland to Seattle. He told a flight attendant that he had a bomb, and demanded 200,000 dollars and four parachutes. In Seattle he received them, and let the passengers go. Then he ordered the crew to fly towards Mexico. Somewhere over the forests in the south of Washington he opened the back door and jumped out into the dark and the rain. The police searched for years. In 1980 a boy found 5,800 dollars of the money buried beside a river, but nobody knows who the man was or whether he survived. Newspapers called him D. B. Cooper by mistake.'],
      ],
      fits: 'Seattle is named after a chief of the Duwamish and Suquamish peoples. In the 1890s it grew rich by selling supplies to people on their way to look for gold in the far north. William Boeing started his aircraft company there in 1916. Microsoft, Amazon and Starbucks also began in and around the city. The musicians Jimi Hendrix and Kurt Cobain came from the state. On 18 May 1980 the volcano Mount St Helens erupted and killed 57 people. The plutonium for the atomic bomb dropped on Nagasaki was made at Hanford. Oregon is to the south.',
      capital: 'Olympia', largest: 'Seattle', joined: 1889, nickname: 'Evergreen State',
      know: ['It grows more apples than any other state.', 'It is the only state named after a president. The capital of the country, Washington, D.C., is on the other side of the continent.'],
    },
    wv: {
      text: 'West Virginia is a state in the east of the United States. It lies entirely in the Appalachian Mountains, and is known for forests, steep hills and coal.',
      stories: [
        ['John Brown’s raid on Harpers Ferry', 'John Brown was a very religious man who believed that God wanted him to end slavery by force. On 16 October 1859 he and 21 followers, black and white, took over the government’s weapons store at Harpers Ferry. The town was then in Virginia. He wanted to give the guns to slaves and start a great rebellion, but hardly any came to join him. Two days later soldiers led by Robert E. Lee broke in and captured him. He was hanged on 2 December. On that day he wrote that the crimes of the country could be washed away only with blood. Less than two years later the Civil War began, and northern soldiers sang a song about him.'],
      ],
      fits: 'In 1861 Virginia left the United States to join the southern states that wanted to keep slavery. Most people in the mountains had no slaves, and disagreed. In 1863 West Virginia became a separate state. Coal later brought work, but the mines were dangerous. In December 1907 an explosion at Monongah killed at least 361 men and boys, the worst mining disaster in American history. In 1921 about 10,000 armed miners who wanted a union fought against the coal companies’ men at Blair Mountain. The first official Mother’s Day service was held in Grafton in 1908. Kentucky is to the west.',
      capital: 'Charleston', joined: 1863, nickname: 'Mountain State',
      know: ['John Denver’s song Take Me Home, Country Roads, from 1971, is one of the state’s official songs.'],
    },
    wi: {
      text: 'Wisconsin is a state in the north of the United States, between Lake Michigan and the river Mississippi. It is known for cheese and beer.',
      stories: [
        ['The tragedy at Taliesin', 'Frank Lloyd Wright, the most famous American architect, was born in Wisconsin in 1867. In 1911 he built a house called Taliesin on a hill near Spring Green. He lived there with Mamah Borthwick, for whom he had left his wife. On 15 August 1914 he was away in Chicago. A servant, Julian Carlton, set fire to the house while people were having lunch, and attacked them with an axe as they tried to get out. Seven people were killed, including Mamah and her two children. Nobody knows for certain why he did it. Wright rebuilt the house, and rebuilt it again after another fire in 1925. It is now part of a World Heritage Site.'],
      ],
      fits: 'French fur traders came to the area in the 1600s. In the 1800s many settlers arrived from Germany and Norway, and started breweries and dairy farms. The Republican Party, one of the two large American parties, began at a meeting in a small school in Ripon in 1854. On 8 October 1871, the same night as the Great Chicago Fire, a forest fire destroyed the town of Peshtigo. It killed between about 1,200 and 2,500 people, more than any other forest fire in history. The Green Bay Packers are the only big American football team that is owned by its fans. Minnesota is to the west.',
      capital: 'Madison', largest: 'Milwaukee', joined: 1848, nickname: 'Badger State',
      know: ['Harley-Davidson motorcycles have been made in Milwaukee since 1903.', 'Its nickname, the Badger State, comes from miners in the 1820s who lived in holes in the hillsides, like badgers.'],
    },
    wy: {
      text: 'Wyoming is a state in the west of the United States, with mountains, dry plains and ranches. It has fewer people than any other state, about 590,000. Most of Yellowstone National Park is here.',
      stories: [
        ['The first women with the right to vote', 'In December 1869 Wyoming, which was not yet a state, became the first part of the United States to give all women the vote. There were about six men to every woman, and some politicians hoped to attract women to come and live there. Others wanted publicity, or thought that it was simply fair. On 6 September 1870 Louisa Swain, who was about 70, voted in Laramie on her way to buy yeast. In 1890 Wyoming asked to become a state, and some members of Congress, the American parliament, wanted it to take this right away. Its leaders are said to have answered that they would rather stay out for 100 years than come in without the women. It was accepted.'],
      ],
      fits: 'Settlers on their way to Oregon, California and Utah crossed the Rocky Mountains through the South Pass. In 1892 owners of large ranches hired gunmen to kill small farmers whom they accused of stealing cattle, and the army had to stop the fighting. In 1906 Devils Tower, a huge column of rock, became the first national monument in the country. It appears in the film Close Encounters of the Third Kind. Wyoming produces more coal than any other state. Colorado is to the south.',
      capital: 'Cheyenne', joined: 1890, nickname: 'Equality State',
      know: ['In 1925 Nellie Tayloe Ross became the governor of Wyoming, the first woman to lead an American state.'],
    },
  },
  'ca-provinces': {
    ab: {
      text: 'Alberta is a province in the west of Canada. It has flat grassland called prairie in the east and the Rocky Mountains in the west, and most of the country’s oil.',
      stories: [
        ['Five women who went to court', 'In 1916 Emily Murphy of Edmonton became the first woman judge in the British Empire. A lawyer told her that she could not be a judge, because in law a woman was not a “person”. In 1927 she and four other women from Alberta, Nellie McClung, Irene Parlby, Louise McKinney and Henrietta Edwards, asked the courts whether women were “persons” who could be chosen for Canada’s Senate, part of its parliament. The Supreme Court of Canada said that they were not. The women then asked a higher court in London. On 18 October 1929 it ruled that they were. The five are now known in Canada as the Famous Five.'],
      ],
      fits: 'The Blackfoot people lived here by hunting buffalo. At a cliff called Head-Smashed-In they drove whole herds over the edge. Alberta became a province in 1905, and was named after Princess Louise Caroline Alberta, a daughter of Queen Victoria. Most people were farmers until 1947, when a large oil field was discovered at Leduc. The oil sands in the north are among the largest supplies of oil in the world, but getting the oil out harms the environment, and Canadians argue about it. Some people in Alberta want it to leave Canada, but in a vote in October 2026 about three-quarters chose to stay. British Columbia is to the west.',
      capital: 'Edmonton', largest: 'Calgary', joined: 1905,
      know: ['The Calgary Stampede, held every July, is one of the largest rodeos in the world.', 'Many dinosaur fossils have been found at Dinosaur Provincial Park.'],
    },
    bc: {
      text: 'British Columbia is a province in the far west of Canada, on the Pacific Ocean. Most of it is mountains and forest. Its largest city is Vancouver.',
      stories: [
        ['The railway across Canada', 'In 1871 British Columbia agreed to join Canada, which was mostly thousands of miles away in the east. In return Canada promised to build a railway to it within ten years. It took 14. About 15,000 Chinese workers helped to build the part through the mountains. They were paid about a dollar a day, much less than the white workers, and hundreds of them were killed by explosions, falling rocks and disease. On 7 November 1885 Donald Smith, one of the owners, hammered in the last spike at Craigellachie. No Chinese workers can be seen in the famous photograph. In the same year Canada made Chinese people pay a special tax if they wanted to enter the country.'],
      ],
      fits: 'The Haida and other peoples of the coast are famous for their carved wooden totem poles. Most of the native peoples here never signed treaties to give up their land. In 1858 gold was found by the Fraser River, and about 30,000 people arrived. In 1942, during the war with Japan, the government forced more than 20,000 people of Japanese origin to leave the coast, and sold their homes. The environmental group Greenpeace was founded in Vancouver in 1971. Many American films are made there. Alaska is to the north-west, and the American state of Washington is to the south.',
      capital: 'Victoria', largest: 'Vancouver', joined: 1871,
      know: ['The capital, Victoria, is on Vancouver Island, and the city of Vancouver is on the mainland.'],
    },
    mb: {
      text: 'Manitoba is a province in the middle of Canada. There is flat farmland in the south, and lakes and forest further north, as far as Hudson Bay.',
      stories: [
        ['Louis Riel and the Métis', 'The Métis are a people descended from native women and from French and Scottish fur traders. In 1869 Canada was buying the prairies from a trading company, and nobody had asked the Métis who lived there. They were afraid of losing their land. Led by Louis Riel, who was 25, they took over a fort at what is now Winnipeg and formed their own government. Canada had to talk to them, and in 1870 Manitoba became a province. But Riel’s men had executed a prisoner, and he had to flee to the United States. In 1885 he led another rebellion, further west. It failed, and he was hanged. Manitoba now has a public holiday named after him.'],
      ],
      fits: 'In 1919 around 30,000 workers in Winnipeg went on strike for six weeks for better pay. It was one of the largest strikes in Canada’s history. In 1914 a Canadian army vet, Harry Colebourn, bought a bear cub and called her Winnie, after Winnipeg. He left her at London Zoo, where a boy called Christopher Robin Milne loved to visit her. His father used the name for the bear in his stories, Winnie-the-Pooh. The musician Neil Young lived in Winnipeg as a teenager. Ontario is to the east and Saskatchewan to the west.',
      capital: 'Winnipeg', joined: 1870,
      know: ['Every autumn polar bears gather near the town of Churchill and wait for the sea to freeze.'],
    },
    nb: {
      text: 'New Brunswick is a province on the Atlantic coast of Canada. It is the only one where English and French are both official languages.',
      stories: [
        ['How the Acadians were driven out', 'From the 1600s French farmers known as Acadians lived around the Bay of Fundy. They built banks of earth to keep out the sea, and farmed the land behind them. Britain took over most of the area in 1713. In 1755, when a new war with France was beginning, the British did not trust the Acadians. Soldiers burned their farms and forced them on to ships, and some families were separated. Over the next eight years more than 10,000 were sent away, and thousands died. Some hid in the forest with the help of the Mi’kmaq people. Others later came back and settled in New Brunswick, where about a third of the people speak French today.'],
      ],
      fits: 'Britain created New Brunswick in 1784, partly for people who had supported the king in the American War of Independence and had to leave the United States. Its forests provided wood for ships. At Hopewell Rocks people can walk among tall columns of rock on the beach when the tide is out, and a few hours later the sea there is deep enough for boats. The bridge at Hartland, built in 1901, is the longest covered bridge in the world. Quebec is to the north, and the American state of Maine is to the west.',
      capital: 'Fredericton', largest: 'Moncton', joined: 1867,
      know: ['The Bay of Fundy, on its coast, has the highest tides in the world.'],
    },
    nl: {
      text: 'Newfoundland and Labrador is the most easterly province of Canada. It is made up of the island of Newfoundland and a large, wild region on the mainland called Labrador.',
      stories: [
        ['The town that took in 7,000 passengers', 'On 11 September 2001 terrorists crashed planes into buildings in New York and Washington, and the United States closed its skies. Planes that were already on their way across the Atlantic had to land in Canada. In a few hours 38 of them arrived at Gander, a town of about 10,000 people in Newfoundland, with nearly 7,000 people on board. The people of Gander and the villages near by put them up in schools, churches and their own homes. For up to five days they cooked for them, washed their clothes and did not want any money. An Englishman and a Texan who met there later married. The story was made into the musical Come From Away.'],
      ],
      fits: 'Vikings from Greenland lived for a short time at L’Anse aux Meadows, on the island, about 1,000 years ago. The Beothuk, the native people of Newfoundland, lost their land to settlers and died out in the 1800s. For centuries people came to catch cod. But too many fish were caught, and in 1992 the government stopped the fishing, and about 30,000 people lost their jobs. Newfoundland governed itself until 1934, when it had run out of money. In 1949, after a very close vote, it was the last province to join Canada. Labrador is the home of Inuit and Innu people.',
      capital: 'St. John’s', joined: 1949,
      know: ['In 1901 Guglielmo Marconi announced that he had received the first radio signal from across the Atlantic, on a hill in St. John’s.', 'The clocks in Newfoundland are half an hour ahead of those in the neighbouring provinces.'],
    },
    nt: {
      text: 'The Northwest Territories are a huge area in the north of Canada, with only about 45,000 people. Much of it is forest, lakes and treeless land called tundra.',
      stories: [
        ['The hunt for the “Mad Trapper”', 'In December 1931 police went to the cabin of a silent stranger, known as Albert Johnson, near the Rat River. Native trappers had complained that he was interfering with their traps. He shot and wounded one of the officers. Then he escaped on snowshoes, in temperatures around –40°C, and killed another policeman. The search went on for more than a month. He even crossed a mountain range in a snowstorm, which people had thought was impossible. A plane helped to find his tracks, one of the first times that the police had used one like this. On 17 February 1932 he was shot dead. He had not spoken a word to them, and nobody knows for certain who he was.'],
      ],
      fits: 'In 1870 the Northwest Territories covered most of western and northern Canada. Other provinces and territories were later created out of them, and in 1999 the eastern part became Nunavut. About half of the people belong to native peoples, such as the Dene, the Inuvialuit and the Métis. The members of the local parliament do not belong to parties. The Mackenzie, the longest river in Canada, flows through the area to the Arctic Ocean. In August 2023 everybody in Yellowknife, about 20,000 people, had to leave because of a forest fire. Yukon is to the west.',
      capital: 'Yellowknife', joined: 1870,
      know: ['It has 11 official languages, and nine of them are native ones.', 'Diamonds were found here in 1991.'],
    },
    ns: {
      text: 'Nova Scotia is a province on the Atlantic coast of Canada. It is made up of a long peninsula and Cape Breton Island. Its capital, Halifax, is an important port.',
      stories: [
        ['The Halifax explosion', 'During the First World War Halifax harbour was full of ships carrying supplies to Europe. On the morning of 6 December 1917 the Mont-Blanc, a French ship loaded with explosives, was hit by another ship and caught fire. People stood at their windows to watch. Vince Coleman, who worked for the railway, stayed in his office to send a message that would stop a train full of passengers. He ended it: “Guess this will be my last message. Good-bye boys.” Then the ship blew up. It was the largest explosion that people had caused until then. About 1,800 were killed, including Coleman, and around 9,000 were injured. Many of them were blinded by broken glass.'],
      ],
      fits: 'The Mi’kmaq people have lived here for thousands of years. The French settled in 1605, and Britain took over the mainland in 1713. In the 1700s and 1800s many people came from the Scottish Highlands, and a few on Cape Breton Island still speak Gaelic. Around 3,000 black people who had supported Britain in the American War of Independence were given poor land here. In 1946 Viola Desmond, a black businesswoman, was arrested because she would not leave the part of a cinema that was kept for white people. She is now on a Canadian ten-dollar note. New Brunswick is the only province joined to it by land.',
      capital: 'Halifax', joined: 1867,
      know: ['Many of the victims of the Titanic, which sank in 1912, are buried in Halifax.'],
      remember: 'Its name is Latin for New Scotland.',
    },
    nu: {
      text: 'Nunavut is the largest and newest territory of Canada. It lies in the far north, and includes most of the Arctic islands. It has only about 40,000 people, and most of them are Inuit.',
      stories: [
        ['How the Inuit got their own territory', 'In the 1950s the Canadian government moved Inuit families from northern Quebec about 1,200 miles north to the high Arctic. It told them that the hunting would be good, and it also wanted to show that the islands belonged to Canada. There were no houses, and in winter it was dark for months. They had been promised that they could go home after two years, but this promise was not kept. John Amagoalik was one of the children. He became one of the leaders who asked for the Inuit to have their own land and government. The talks went on for more than 20 years. On 1 April 1999 Nunavut was separated from the Northwest Territories. In 2010 Canada apologised to the families.'],
      ],
      fits: 'Nunavut covers about a fifth of Canada, but has only 25 communities. No roads connect them, so people travel by plane, boat or snowmobile. Food has to be brought from the south and is very expensive. The ancestors of the Inuit came from Alaska about 1,000 years ago, with dog sleds and boats for hunting whales. Inuit sculptures and prints are sold all over the world. There are not enough houses or jobs. The largest island is Baffin Island, and Greenland is on the other side of the water.',
      capital: 'Iqaluit', joined: 1999,
      know: ['Its name means “our land” in Inuktitut, the Inuit language.'],
    },
    on: {
      text: 'Ontario is a province in the east of Canada, beside the Great Lakes. More than a third of all Canadians live here. It includes the country’s largest city, Toronto, and its capital, Ottawa.',
      stories: [
        ['Laura Secord’s long walk', 'From 1812 to 1814 Britain and the United States were at war, and Canada belonged to Britain. In June 1813 American soldiers were staying in Laura Secord’s house at Queenston, near Niagara Falls. She heard that they were planning a surprise attack. Her husband had been wounded, so on 22 June she set out to warn the British herself. She walked about 20 miles, through a swamp and up a steep hill. In the evening she reached a camp of Mohawk warriors, who took her to the British officer. Two days later warriors attacked the Americans, who surrendered. She was hardly noticed until she was 85, when the future King Edward VII sent her 100 pounds.'],
      ],
      fits: 'The Huron and Iroquois peoples lived here in farming villages. After the American War of Independence thousands of people who had supported Britain came from the United States. In the 1800s Ontario was a safe place for thousands of slaves who had escaped from there. In 1921 Frederick Banting and Charles Best discovered insulin in Toronto, and it has saved the lives of millions of people with diabetes. About half of the people of Toronto were born outside Canada. Queen Victoria chose Ottawa as the capital in 1857. Quebec is to the east and Manitoba to the west.',
      capital: 'Toronto', joined: 1867,
      know: ['It touches four of the five Great Lakes.', 'Niagara Falls lies on the border between Ontario and the American state of New York.'],
    },
    pe: {
      text: 'Prince Edward Island is the smallest province of Canada. It is an island off the Atlantic coast, known for red soil, potatoes and beaches.',
      stories: [
        ['The book Anne of Green Gables', 'Lucy Maud Montgomery grew up with her strict grandparents on Prince Edward Island. She once made a note about a couple who asked an orphanage for a boy and were sent a girl by mistake. She turned this into a novel about Anne Shirley, a talkative girl with red hair. Several publishers refused it, and she put it away in a hat box. In 1908 it was published at last, and was a great success. The writer Mark Twain praised it. It has sold about 50 million copies. It is especially popular in Japan, and many Japanese visitors come to see the farmhouse with green gables that inspired it.'],
      ],
      fits: 'The Mi’kmaq people lived on the island first. In 1767 Britain divided it into pieces and gave them away to rich men in a lottery, all in one day. Most of these owners never went there, and the farmers had to pay them rent. In 1864 leaders from several British colonies met in Charlottetown to discuss joining together. These talks led to the creation of Canada in 1867. The island itself did not join until 1873, when it was in debt because of a railway. The Confederation Bridge, eight miles long, has joined it to New Brunswick since 1997.',
      capital: 'Charlottetown', joined: 1873,
      know: ['No place on the island is more than about ten miles from the sea.'],
    },
    qc: {
      text: 'Quebec is the largest province of Canada, in the east of the country. Most of its people speak French as their first language. Its largest city is Montreal.',
      stories: [
        ['The Battle of the Plains of Abraham', 'In 1759 Britain and France were at war, and France ruled the area around the city of Quebec. General James Wolfe had been trying to capture the city all summer. In the night of 12 September his soldiers went down the St Lawrence River in boats and climbed a steep cliff. In the morning about 4,400 of them were standing in fields outside the city, called the Plains of Abraham. The French general, the Marquis de Montcalm, attacked without waiting for more soldiers. The main fighting lasted less than half an hour, and the British won. Wolfe was shot and died on the field, and Montcalm died the next day. In 1763 France gave up nearly all its land in Canada to Britain.'],
      ],
      fits: 'The French explorer Samuel de Champlain founded the city of Quebec in 1608. For a long time the Catholic Church ran the schools and hospitals. In the 1960s the government took them over, and society changed so fast that this time is called the Quiet Revolution. Some people in Quebec want it to be an independent country, and in 1995 this was rejected by 50.6% to 49.4% in a vote. By law French has to be the main language on shop signs. Cree and Inuit people live in the north, where giant dams produce electricity. Ontario is to the west.',
      capital: 'Quebec City', largest: 'Montreal', joined: 1867,
      know: ['It produces about 70% of the world’s maple syrup.', 'The circus company Cirque du Soleil was founded here in 1984.'],
    },
    sk: {
      text: 'Saskatchewan is a province in the middle of Canada. The south is prairie, where a great deal of wheat and lentils is grown, and the north is forest and lakes.',
      stories: [
        ['Tommy Douglas and free health care', 'When Tommy Douglas was a boy he had a serious infection in his leg. His parents could not pay for a good surgeon, and he was told that the leg would have to be cut off. Then a famous surgeon operated for free, because he wanted to show the operation to his students. Douglas never forgot that he had only been lucky. He became a minister of the church and then a politician, and in 1944 he was elected leader of Saskatchewan. His government planned to pay for everyone’s medical care out of taxes. When this began in July 1962 most of the doctors went on strike for 23 days. Soon the whole of Canada copied it. In 2004 viewers of a television programme voted him the greatest Canadian.'],
      ],
      fits: 'The Cree and other peoples lived here by hunting buffalo. In 1885 the Métis, a people with both native and European ancestors, rebelled against the Canadian government. Their leader was Louis Riel, and they were defeated at Batoche. Around 1900 many settlers came from Ukraine and other parts of Europe. In the 1930s drought turned the soil to dust, and thousands of families left. The province has some of the world’s largest supplies of potash, which is used as fertiliser. New members of the Mounties, the Canadian police, are trained in Regina. Alberta is to the west and Manitoba to the east.',
      capital: 'Regina', largest: 'Saskatoon', joined: 1905,
      know: ['It has no sea coast, and all its borders were drawn on a map and do not follow rivers or mountains.', 'The name comes from Cree words that mean “swift river”.'],
    },
    yt: {
      text: 'Yukon is a territory in the north-west of Canada, next to Alaska. It is larger than Germany but has fewer than 50,000 people. Canada’s highest mountain, Mount Logan, is here.',
      stories: [
        ['The Klondike gold rush', 'In August 1896 four people found a large amount of gold in a stream near the Klondike River, in Yukon. They were Keish, also called Skookum Jim, his sister Kate, her American husband George Carmack, and Keish’s nephew Charlie. The next summer ships reached San Francisco and Seattle with more than two tons of gold, and about 100,000 people set out for the Klondike. Most had to climb a steep, snowy pass. The Canadian police let them in only if they had enough food for a year, so they had to carry about a ton of supplies, load by load. Only around 30,000 arrived, and most found that the best places had already been taken.'],
      ],
      fits: 'Native peoples have lived here for more than 10,000 years. Dawson City grew to about 30,000 people in 1898, and had theatres and grand hotels. Now it has fewer than 3,000. The writer Jack London came to look for gold, and used what he saw in his novel The Call of the Wild. In 1942, during the Second World War, the American army built a road through Yukon to Alaska in about eight months. During the last ice age part of the land was free of ice, and the bones of mammoths are often found in the frozen ground. British Columbia is to the south.',
      capital: 'Whitehorse', joined: 1898,
      know: ['A temperature of –63°C was measured at Snag in February 1947, the lowest ever recorded in Canada.'],
    },
  },
  'au-states': {
    act: {
      text: 'The Australian Capital Territory is a small area in the south-east of Australia, surrounded by the state of New South Wales. The country’s capital, Canberra, is here.',
      stories: [
        ['How Canberra was designed', 'In 1901 six British colonies joined together to form Australia. Sydney and Melbourne both wanted to be the capital, so it was decided to build a new city between them, on land where sheep were kept. In 1912 the American architect Walter Burley Griffin won a competition to design it. His wife, Marion Mahony Griffin, who was also an architect, had made the beautiful drawings. They planned a city around a large lake, with wide avenues in circles and triangles. But he quarrelled with the officials, and left the project in 1920. Work went slowly because of a lack of money and two world wars. The lake was finally filled in 1964, and is named after him.'],
      ],
      fits: 'The Ngunnawal people have lived in the area for more than 20,000 years. The land became a separate territory in 1911, and parliament moved from Melbourne to Canberra in 1927. In 1972 four Aboriginal men put up a beach umbrella in front of the parliament building and called it an embassy, because they felt like foreigners in their own country. The Aboriginal Tent Embassy is still there. In January 2003 bushfires reached the edge of the city, killed four people and destroyed about 500 houses. Kangaroos often graze in the parks and on lawns.',
      capital: 'Canberra',
      know: ['The Australian War Memorial, a museum and monument to the country’s soldiers, is in Canberra.'],
    },
    nsw: {
      text: 'New South Wales is a state on the south-east coast of Australia. It has more people than any other state, and its capital is Sydney, the country’s largest city.',
      stories: [
        ['The First Fleet', 'In the 1700s Britain’s prisons were overcrowded, and the government decided to send convicts to Australia. Many of them had only stolen food or clothes. In May 1787 Captain Arthur Phillip left England with 11 ships and more than 700 convicts. After a journey of eight months he landed at Sydney Cove, and on 26 January 1788 he raised the British flag. The settlers knew little about farming there and almost starved. For the Eora, the Aboriginal people of the area, it was a disaster. In 1789 about half of them died of smallpox. 26 January is now a national holiday, Australia Day, but many Aboriginal people call it Invasion Day.'],
      ],
      fits: 'The British explorer James Cook sailed along the coast in 1770, claimed it for Britain and gave it its name. New South Wales first covered the whole eastern half of Australia, and the other eastern states were later separated from it. Its early wealth came from wool, especially from merino sheep. Gold was found near Bathurst in 1851. The Sydney Harbour Bridge was opened in 1932 and the Opera House in 1973. Sydney held the Olympic Games in 2000. Queensland is to the north and Victoria to the south.',
      capital: 'Sydney',
      know: ['Mount Kosciuszko, 2,228 metres high, is the highest mountain on the Australian mainland.'],
    },
    nt: {
      text: 'The Northern Territory is a huge area in the north and centre of Australia. The middle is desert and the north is tropical. Only about 1% of Australians live here.',
      stories: [
        ['Vincent Lingiari and the Wave Hill walk-off', 'In 1966 Aboriginal people of the Gurindji nation worked on a huge cattle farm, Wave Hill, which belonged to a company owned by a British lord. The farm was on land that had once been theirs. They were given little more than poor food and very low pay. In August Vincent Lingiari led about 200 workers and their families away, and they refused to work. At first they asked for better wages, and then they asked for their land. They camped at Wattie Creek for years. On 16 August 1975 the prime minister, Gough Whitlam, came and gave part of the land back. He poured a handful of red sand into Lingiari’s hand as a sign of it. The next year a law was passed that allowed Aboriginal people in the Territory to claim land.'],
      ],
      fits: 'About three in ten of the people are Aboriginal, and Aboriginal groups own about half of the land. In 1872 a telegraph line was built through the middle of the country and connected Australia with the world. On 19 February 1942 Japanese planes bombed Darwin, the capital, and killed more than 230 people. On Christmas morning 1974 a cyclone destroyed most of the city. In a vote in 1998 the people decided by a small majority not to become a state. In 1980 a dingo, a wild dog, took a baby, Azaria Chamberlain, near Uluru. Her mother was wrongly sent to prison for murder.',
      capital: 'Darwin',
      know: ['Uluru, a huge red rock in the desert that is holy to the Anangu people, is here.', 'Kakadu National Park, in the north, is known for crocodiles and ancient rock paintings.'],
    },
    qld: {
      text: 'Queensland is a large state in the north-east of Australia. It is warm and sunny, with rainforest and beaches. The Great Barrier Reef, the largest coral reef in the world, lies along its coast.',
      stories: [
        ['Eddie Mabo wins his people’s land', 'Eddie Mabo came from Mer, a small island north of Queensland where his family had farmed the same land for generations. He was working as a gardener at a university in Townsville when he learned that, in law, the land belonged to the government. When the British came they had treated Australia as if it belonged to nobody. In 1982 he and four others from Mer went to court. The case lasted ten years. On 3 June 1992 Australia’s highest court ruled that the islanders did own their land, and that native peoples had had rights to the land before the British came. Mabo did not live to hear it. He had died of cancer in January.'],
      ],
      fits: 'Britain set up a prison camp in the Brisbane area in 1824, for convicts who had committed more crimes. Queensland was separated from New South Wales in 1859 and named after Queen Victoria. In the 1800s tens of thousands of people from the Pacific islands were brought to work in the sugar fields, and many had been tricked or kidnapped. The poet Banjo Paterson wrote the words of the song Waltzing Matilda at a farm here in 1895. In 1935 cane toads were brought from Hawaii to eat beetles. They left the beetles alone, and their poison has killed many native animals. New South Wales is to the south.',
      capital: 'Brisbane',
      know: ['Brisbane will hold the Olympic Games in 2032.', 'The airline Qantas was founded here in 1920. The Q stands for Queensland.'],
    },
    sa: {
      text: 'South Australia is a state in the middle of the south coast of Australia. It is the driest state, and most people live in or near its capital, Adelaide.',
      stories: [
        ['The telegraph across the desert', 'In the 1860s news from Britain took months to reach Australia by ship. John McDouall Stuart, a small, tough Scotsman, tried again and again to cross the continent from south to north, and succeeded in 1862. He was so ill on the way back that he had to be carried. Ten years later Charles Todd, an official in Adelaide, had a telegraph line built along almost the same route. It was about 2,000 miles long and had 36,000 poles. On 22 August 1872 the two ends were joined. The line was connected to a cable under the sea, and soon messages from London arrived in hours. The town of Alice Springs grew up at one of the stations, and is named after Todd’s wife.'],
      ],
      fits: 'The Kaurna are the Aboriginal people of the Adelaide area. The British colony was founded in 1836. It was the only one in Australia made up entirely of free settlers, and no convicts were sent there. Germans who had left their country because of their religion planted vineyards in the Barossa Valley, now a famous wine region. A law passed in 1894 gave women the vote, and also, for the first time in the world, the right to stand for parliament. In the 1950s and 1960s Britain tested atomic bombs at Maralinga, although Aboriginal people lived in the area. Victoria is to the east.',
      capital: 'Adelaide',
      know: ['In Coober Pedy, a town where opals are mined, many people live in underground houses to escape the heat.'],
    },
    tas: {
      text: 'Tasmania is an island state about 150 miles south of the Australian mainland. It has mountains, forests and wild coasts.',
      stories: [
        ['The life of Truganini', 'Truganini was an Aboriginal woman, born on Bruny Island, off Tasmania, in about 1812. There were then several thousand Aboriginal people in Tasmania. British settlers took their land, and men killed her mother and kidnapped her sisters. In 1830 more than 2,000 settlers and soldiers formed a line and walked across the island to drive the remaining people into one corner. They caught only two. George Robinson, a preacher, then persuaded the people to move to Flinders Island and promised that they would be safe. Most of them died there of disease. When Truganini died in 1876 she was wrongly called the last Aboriginal Tasmanian. Thousands of people today are descended from others.'],
      ],
      fits: 'The Dutch explorer Abel Tasman was the first European to see the island, in 1642, and named it Van Diemen’s Land. From 1803 Britain sent more than 70,000 convicts there. Those who committed more crimes were sent to the prison at Port Arthur. In 1856 the island was renamed after Tasman, partly because people connected the old name with convicts. About 12,000 years ago it was joined to the mainland, until the sea level rose. The film star Errol Flynn was born in Hobart. MONA, a museum of strange and modern art, opened there in 2011. Victoria is across the water to the north.',
      capital: 'Hobart',
      know: ['The last known Tasmanian tiger, a striped animal that carried its young in a pouch, died in a zoo in Hobart in 1936.', 'The Tasmanian devil, a small, fierce animal that eats meat, lives wild only here.'],
    },
    vic: {
      text: 'Victoria is a state in the south-east of Australia. It is the smallest on the mainland, but has the second largest number of people. Its capital is Melbourne.',
      stories: [
        ['The Eureka rebellion', 'In 1854 thousands of men were digging for gold at Ballarat. They had to pay for an expensive licence even if they found nothing, and the police often treated them roughly. They were also not allowed to vote. Led by Peter Lalor, an Irishman, they burned their licences, built a fence of logs at a place called Eureka, and raised a blue flag with a white cross. Early on Sunday 3 December soldiers attacked. It was over in about 15 minutes, and at least 27 people died, most of them miners. Lalor lost an arm. But many people supported them, and the juries refused to find the leaders guilty. Within a year most of their demands were accepted, and Lalor was elected to parliament.'],
      ],
      fits: 'Victoria was separated from New South Wales in 1851 and named after the queen. Gold was found in the same year, and Melbourne became one of the richest cities in the world. It was the seat of Australia’s government from 1901 to 1927. In 1880 the outlaw Ned Kelly fought the police at Glenrowan in armour made from parts of ploughs. He was shot in the legs, and later hanged. Australian rules football was invented in Melbourne in the 1850s. In February 2009 bushfires killed 173 people. Tasmania is across the sea to the south.',
      capital: 'Melbourne',
      know: ['The Twelve Apostles, tall columns of rock beside the coast, are one of its best-known sights. There were never twelve of them, and the sea has knocked some down.'],
    },
    wa: {
      text: 'Western Australia is the largest state in Australia, and covers the western third of the country. Most of it is desert. About four out of five of its people live in or near the capital, Perth.',
      stories: [
        ['The escape of the Fenians', 'In the 1860s Britain sent a group of Irish rebels, called Fenians, to a prison at Fremantle in Western Australia. Irish people in the United States raised money to rescue them. They bought a whaling ship, the Catalpa, and its captain, George Anthony, sailed it to Australia. On 17 April 1876 six of the prisoners slipped away while they were working outside the walls. They reached the ship in a small rowing boat after a night in a storm. A British steamship with a gun caught up with them. Anthony pointed to his American flag and said that firing on his ship would be an attack on the United States. The British let him go, and crowds welcomed the men in New York.'],
      ],
      fits: 'Noongar people have lived in the south-west for at least 45,000 years. Britain founded a colony here in 1829, partly because it was afraid that France would. From 1850 to 1868 convicts were sent to work, because there were too few people. In the 1890s gold was found at Coolgardie and Kalgoorlie, and many settlers came. In 1933 two-thirds of the voters wanted to leave Australia, but Britain did not allow it. In 1962 the people of Perth turned on their lights at night so that the astronaut John Glenn could see them from space. South Australia and the Northern Territory are to the east.',
      capital: 'Perth',
      know: ['Most of Australia’s iron ore comes from here.', 'Quokkas, small, friendly-looking animals related to kangaroos, live on Rottnest Island, near Perth.'],
    },
  },
};
