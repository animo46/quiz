// What to say about each World Heritage site in the World Geography quizzes (quizzes/map/topics/heritage.js), by its code.
//
//   text      a short summary, in our own words
//   listed    the year it joined the World Heritage list
//   from      how old it is, or how long it’s been a park, if that’s worth saying
//   know      a fact or two worth knowing
//   remember  a way to remember it, if there’s a good one
//
// After a change: npm run check-learn

export const HERITAGE = {
  rome: {
    text: 'The heart of the Roman Empire and the centre of the Catholic Church, with buildings from nearly 3,000 years side by side.',
    listed: 1980, from: 'Founded, by tradition, in 753 BC',
    know: ['The Colosseum could hold at least 50,000 people.', 'Visitors throw about a million euros a year into the Trevi Fountain, which goes to charity.'],
  },
  vatican: {
    text: 'The whole of the world’s smallest country is on the list. It holds St Peter’s Basilica and the Vatican Museums.',
    listed: 1984, from: 'Mostly 15th to 17th century',
    know: ['Michelangelo painted the ceiling of the Sistine Chapel between 1508 and 1512.'],
  },
  paris: {
    text: 'The banks of the river through the middle of Paris, from Notre-Dame and the Louvre to the Eiffel Tower.',
    listed: 1991, from: '12th to 20th century',
    know: ['The Eiffel Tower was built for a world’s fair in 1889 and was meant to stand for 20 years.', 'Notre-Dame reopened in December 2024, five years after its fire.'],
  },
  versailles: {
    text: 'The enormous palace that Louis XIV made out of a hunting lodge, a short way west of Paris.',
    listed: 1979, from: '17th century',
    know: ['The treaty that ended the First World War with Germany was signed in its Hall of Mirrors in 1919.'],
  },
  'mont-saint-michel': {
    text: 'An abbey on a rocky island off Normandy, with a village at its feet and some of the biggest tides in Europe round it.',
    listed: 1979, from: 'Abbey begun in the 11th century',
    know: ['The English besieged it for years in the Hundred Years’ War, and never took it.'],
    remember: 'Cornwall has a small sister, St Michael’s Mount.',
  },
  acropolis: {
    text: 'The rock above Athens with the Parthenon, a temple to the goddess Athena, on top.',
    listed: 1987, from: 'Mostly 5th century BC',
    know: ['The Parthenon was fairly whole until 1687, when gunpowder stored in it was hit by a Venetian shell.', 'Some of its sculptures are in the British Museum, and Greece wants them back.'],
  },
  istanbul: {
    text: 'The old centre of a city that was the capital of the Eastern Roman and Ottoman empires.',
    listed: 1985, from: 'From the 4th century',
    know: ['Hagia Sophia, finished in 537, has been a cathedral, a mosque, a museum and a mosque again.', 'The city was called Byzantium, then Constantinople.'],
  },
  alhambra: {
    text: 'The hilltop palace and fortress of the last Muslim rulers of Spain, above Granada, known for its carved plaster, tiles and fountains.',
    listed: 1984, from: 'Mostly 13th and 14th century',
    know: ['Its name is Arabic for the red one.', 'Granada fell to Ferdinand and Isabella in 1492, the year Columbus sailed.'],
  },
  gaudi: {
    text: 'Seven buildings by one architect, Antoni Gaudí, in and near Barcelona, all curves, colours and broken tiles.',
    listed: 1984, from: '1883 to 1926',
    know: ['They include Park Güell, Casa Batlló and part of the Sagrada Família, which was begun in 1882.', 'He was killed by a tram in 1926.'],
  },
  stonehenge: {
    text: 'A ring of standing stones on Salisbury Plain, lined up with sunrise in midsummer and sunset in midwinter.',
    listed: 1986, from: 'About 3000 to 1600 BC',
    know: ['The smaller bluestones came about 150 miles, from Wales, and one stone from the far north of Scotland.', 'The site was sold at auction for £6,600 in 1915.'],
  },
  'tower-of-london': {
    text: 'William the Conqueror’s castle on the Thames. It has been a palace, a prison, a zoo and a mint, and it still holds the Crown Jewels.',
    listed: 1988, from: 'Begun in 1066',
    know: ['Anne Boleyn and Lady Jane Grey were beheaded inside it.', 'Legend says the kingdom will fall if its ravens leave.'],
  },
  edinburgh: {
    text: 'Two halves that couldn’t be more different: the crowded medieval Old Town along its ridge, and the straight Georgian streets of the New Town.',
    listed: 1995, from: 'Medieval, and from 1767',
    know: ['James Craig was 26 or so when he won the competition to design the New Town.'],
  },
  'giants-causeway': {
    text: 'About 40,000 stone columns on the north coast of Northern Ireland, made as lava cooled and cracked. Most have six sides.',
    listed: 1986, from: 'About 60 million years ago',
    know: ['In legend the giant Finn McCool built it to walk to Scotland, where there are matching columns on the island of Staffa.'],
  },
  florence: {
    text: 'The city where the Renaissance began, with its great dome, the Uffizi gallery and the Ponte Vecchio.',
    listed: 1982, from: 'Mostly 14th to 16th century',
    know: ['Brunelleschi’s dome is still the largest ever built in brick.', 'The Medici, a family of bankers, ran the city and paid for much of its art.'],
  },
  venice: {
    text: 'A city on more than 100 small islands, with canals for streets. It was one of the richest trading powers of the Middle Ages.',
    listed: 1987, from: 'From the 5th century',
    know: ['It stands on millions of wooden piles driven into the mud.', 'Since 2020 a row of barriers has been raised to hold back the highest tides.'],
  },
  pompeii: {
    text: 'A Roman town near Naples buried by ash when Vesuvius erupted, with its streets, shops and wall paintings still there.',
    listed: 1997, from: 'Buried in AD 79',
    know: ['Many of the bodies are plaster casts: the ash set round people and left hollows.', 'About a third of it hasn’t been dug up yet.'],
  },
  pisa: {
    text: 'A cathedral, a baptistery and a bell tower on a wide green lawn. The tower leans because the ground under it is soft on one side.',
    listed: 1987, from: '11th to 14th century',
    know: ['It leaned from about the third floor, in 1178.', 'Work finished in 2001 pulled it back by about 40 centimetres.'],
  },
  kremlin: {
    text: 'The walled fortress at the heart of Moscow, and the square beside it with St Basil’s Cathedral.',
    listed: 1990, from: 'Mostly 15th and 16th century',
    know: ['Lenin’s body has been on show in Red Square since 1924.', 'Krasnaya, the Russian word for red, once meant beautiful too.'],
  },
  'st-petersburg': {
    text: 'The city Peter the Great built on a marsh to be Russia’s window on the West, full of canals and palaces.',
    listed: 1990, from: 'From 1703',
    know: ['The Winter Palace is now the Hermitage, one of the largest museums in the world.', 'The city was Petrograd from 1914 and Leningrad from 1924 to 1991.'],
  },
  prague: {
    text: 'One of the best preserved old cities in Europe, with a castle on the hill, the Charles Bridge and an astronomical clock from 1410.',
    listed: 1992, from: '11th to 18th century',
    know: ['It has never been badly bombed or burned down.', 'Angry citizens threw officials out of a castle window in 1618, and began the Thirty Years’ War.'],
  },
  schonbrunn: {
    text: 'The summer palace of the Habsburgs in Vienna, with 1,441 rooms.',
    listed: 1996, from: '18th century',
    know: ['Mozart played here for the empress when he was six.', 'Its zoo, opened in 1752, is the oldest in the world.'],
  },
  cologne: {
    text: 'A Gothic cathedral with twin spires that took more than 600 years to finish.',
    listed: 1996, from: '1248 to 1880',
    know: ['It was built to house what were said to be the bones of the Three Wise Men.', 'It was the tallest building in the world for four years.'],
  },
  dubrovnik: {
    text: 'A walled city on the Adriatic, once a rich little republic called Ragusa.',
    listed: 1979, from: 'Mostly 13th to 17th century',
    know: ['It was badly shelled in 1991 and 1992, and has been rebuilt.', 'It was King’s Landing in Game of Thrones.'],
  },
  auschwitz: {
    text: 'The largest of the Nazi death camps. About 1.1 million people were murdered here, about a million of them Jews.',
    listed: 1979, from: '1940 to 1945',
    know: ['Soviet soldiers freed it on 27 January 1945, now Holocaust Memorial Day.'],
  },
  amsterdam: {
    text: 'The rings of canals dug round the old city in the Dutch Golden Age, lined with merchants’ tall, narrow houses.',
    listed: 2010, from: '17th century',
    know: ['The house where Anne Frank hid is on one of them, the Prinsengracht.'],
  },
  'great-wall': {
    text: 'Not one wall but many, built over 2,000 years to guard northern China. The parts most people visit are from the Ming dynasty.',
    listed: 1987, from: 'From the 7th century BC, mostly 14th to 17th century',
    know: ['All its parts together come to more than 13,000 miles.', 'You can’t see it from the Moon.'],
  },
  'forbidden-city': {
    text: 'The palace of the Chinese emperors in the middle of Beijing, home to 24 of them over nearly 500 years.',
    listed: 1987, from: '1406 to 1420',
    know: ['Ordinary people couldn’t go in without permission.', 'The last emperor, Puyi, was put out in 1924.'],
  },
  'terracotta-army': {
    text: 'Thousands of life-size clay soldiers buried near Xi’an to guard Qin Shi Huang, the first emperor of China.',
    listed: 1987, from: 'About 210 BC',
    know: ['Farmers digging a well found them in 1974.', 'No two faces seem to be the same. They were once brightly painted.'],
  },
  potala: {
    text: 'The winter palace of the Dalai Lamas, 13 storeys high on a hill above Lhasa, in Tibet.',
    listed: 1994, from: 'From 1645',
    know: ['The 14th Dalai Lama left in 1959, and lives in India.'],
  },
  'taj-mahal': {
    text: 'A white marble tomb at Agra that the Mughal emperor Shah Jahan built for his wife Mumtaz Mahal, who died in childbirth.',
    listed: 1983, from: '1631 to 1653',
    know: ['He was locked up by his own son, and could see it from his rooms.', 'About 20,000 people worked on it.'],
  },
  angkor: {
    text: 'The ruined capital of the Khmer Empire, spread over a huge area of forest. Its greatest temple, Angkor Wat, is the largest religious building in the world.',
    listed: 1992, from: '9th to 15th century',
    know: ['Angkor Wat is on the flag of Cambodia.'],
  },
  borobudur: {
    text: 'The largest Buddhist temple in the world, on the island of Java: nine levels of stone with 504 Buddha statues.',
    listed: 1991, from: '9th century',
    know: ['It was hidden under ash and jungle for centuries, until 1814.'],
  },
  komodo: {
    text: 'Islands that are home to the Komodo dragon, the largest lizard in the world.',
    listed: 1991,
    know: ['The dragons grow to about 3 metres and have venom in their bite.'],
  },
  petra: {
    text: 'A city in Jordan carved into pink cliffs by the Nabataeans, who grew rich on trade in incense.',
    listed: 1985, from: 'From about the 4th century BC',
    know: ['You reach it through a narrow gorge about three-quarters of a mile long.', 'Its best known front, the Treasury, is in Indiana Jones and the Last Crusade.'],
  },
  'mount-fuji': {
    text: 'Japan’s highest mountain, at 3,776 metres, and a holy one. It’s listed for its place in Japanese belief and art.',
    listed: 2013, from: 'Last erupted in 1707',
    know: ['Hokusai’s Great Wave is one of his Thirty-Six Views of Mount Fuji.'],
  },
  kyoto: {
    text: 'Seventeen temples, shrines and a castle in and near the city that was Japan’s capital for more than 1,000 years.',
    listed: 1994, from: 'From 794',
    know: ['The Americans took Kyoto off the list of targets for the atomic bomb.', 'They include Kinkaku-ji, the Golden Pavilion.'],
  },
  hiroshima: {
    text: 'The shell of an exhibition hall that was almost right under the first atomic bomb, on 6 August 1945, and stayed standing.',
    listed: 1996, from: 'Built in 1915',
    know: ['It’s often called the A-Bomb Dome, and has been left just as it was.'],
  },
  gyeongju: {
    text: 'The capital of the kingdom of Silla, in South Korea. It’s called the museum without walls.',
    listed: 2000, from: '57 BC to AD 935',
    know: ['Grassy mounds in the middle of town are royal tombs, and gold crowns were found in them.'],
  },
  'ha-long': {
    text: 'Close to 2,000 limestone islands rising out of green water in northern Vietnam.',
    listed: 1994, from: 'Shaped over 20 million years',
    know: ['Its name means descending dragon: in legend dragons spat out the islands to stop an enemy fleet.'],
  },
  'luang-prabang': {
    text: 'The old royal capital of Laos, on a spit of land between two rivers, with dozens of gilded temples.',
    listed: 1995, from: 'From the 14th century',
    know: ['Every morning monks walk through the town to collect food.'],
  },
  ayutthaya: {
    text: 'The ruins of a capital of old Siam, once one of the largest cities in the world. The Burmese burned it down in 1767.',
    listed: 1991, from: '1351 to 1767',
    know: ['One Buddha’s head is wrapped in the roots of a tree.'],
  },
  bagan: {
    text: 'A plain in Myanmar with more than 2,000 temples and pagodas still standing, out of about 10,000.',
    listed: 2019, from: '9th to 13th century',
    know: ['It took until 2019 to be listed, partly because of clumsy repairs in the 1990s.'],
  },
  sigiriya: {
    text: 'A palace on top of a huge rock in Sri Lanka, about 180 metres high.',
    listed: 1982, from: '5th century',
    know: ['Visitors climb between two enormous stone paws, all that’s left of a lion they once entered through.', 'Its name means lion rock.'],
  },
  kathmandu: {
    text: 'Seven groups of monuments in Nepal’s main valley, among them three royal squares and great Buddhist and Hindu shrines.',
    listed: 1979, from: 'Mostly 12th to 18th century',
    know: ['Many were damaged in the earthquake of April 2015.'],
  },
  sagarmatha: {
    text: 'The park in Nepal round Mount Everest. Sagarmatha is Everest’s Nepali name.',
    listed: 1979,
    know: ['It’s home to snow leopards, red pandas and the Sherpa people.'],
  },
  samarkand: {
    text: 'A great Silk Road city, in Uzbekistan. The conqueror Timur made it his capital and filled it with blue domes.',
    listed: 2001, from: 'From the 7th century BC',
    know: ['Three tiled colleges face its main square, the Registan.', 'Alexander the Great took it in 329 BC.'],
  },
  persepolis: {
    text: 'The ceremonial capital of the Persian Empire, begun by Darius the Great.',
    listed: 1979, from: 'From about 515 BC',
    know: ['Alexander the Great burned it in 330 BC. Nobody is sure if it was on purpose.'],
  },
  isfahan: {
    text: 'A huge square in Isfahan, in Iran, with two blue-tiled mosques, a palace and the entrance to a bazaar round it.',
    listed: 1979, from: '1598 to 1629',
    know: ['The stone goalposts for polo are still at its ends.', 'Half the world is Isfahan, an old saying goes.'],
  },
  cappadocia: {
    text: 'A land of soft volcanic rock in the middle of Türkiye, worn into cones and chimneys. People cut homes and painted churches into it.',
    listed: 1985, from: '4th to 13th century',
    know: ['Whole towns were dug underground, to hide in.', 'Hot-air balloons fly over it at sunrise.'],
  },
  pamukkale: {
    text: 'White terraces left by hot springs in western Türkiye, with the Greek and Roman spa town of Hierapolis above them.',
    listed: 1988, from: 'Town from the 2nd century BC',
    know: ['Its name means cotton castle.', 'St Philip the Apostle is said to have been killed here.'],
  },
  giza: {
    text: 'Three great pyramids and the Sphinx on the edge of Cairo, tombs of pharaohs. The largest was built for Khufu.',
    listed: 1979, from: 'About 2600 to 2500 BC',
    know: ['They’re the only one of the Seven Wonders of the ancient world still standing.', 'The Great Pyramid was the tallest thing people had built for about 3,800 years.'],
  },
  thebes: {
    text: 'The old capital of Egypt, at modern Luxor, with the temples of Karnak and Luxor and the Valley of the Kings.',
    listed: 1979, from: 'About 2100 to 1100 BC',
    know: ['Howard Carter found Tutankhamun’s tomb here in 1922.'],
  },
  'abu-simbel': {
    text: 'Two temples cut into a cliff in the far south of Egypt by Ramesses II, with four giant statues of himself in front.',
    listed: 1979, from: '13th century BC',
    know: ['In the 1960s they were cut into blocks and moved uphill, so that a new lake wouldn’t cover them.'],
  },
  marrakesh: {
    text: 'The walled old town of Marrakesh, with its red walls, markets and the tower of the Koutoubia mosque.',
    listed: 1985, from: 'From about 1070',
    know: ['Storytellers, musicians and food stalls fill its main square, the Jemaa el-Fnaa, every night.', 'Morocco is named after it.'],
  },
  fez: {
    text: 'A maze of narrow lanes, one of the largest places in the world without cars.',
    listed: 1981, from: 'From the 9th century',
    know: ['Its al-Qarawiyyin, founded in 859, is often called the oldest university in the world.', 'Hides are still dyed by hand in its open-air pits.'],
  },
  carthage: {
    text: 'The city that was Rome’s great rival, now a suburb of Tunis. The Romans destroyed it in 146 BC, and later built one of their own on top.',
    listed: 1979, from: 'From about the 9th century BC',
    know: ['Hannibal was its greatest general.', 'The story that the Romans ploughed salt into its soil was made up much later.'],
  },
  'el-jem': {
    text: 'One of the largest Roman amphitheatres, in a small town in Tunisia. It held about 35,000 people.',
    listed: 1979, from: 'About AD 238',
    know: ['It was built of stone blocks without foundations or mortar.', 'Parts of Gladiator were filmed here.'],
  },
  'leptis-magna': {
    text: 'One of the best preserved Roman cities anywhere, on the coast of Libya. Sand covered it for centuries.',
    listed: 1982, from: 'From about the 7th century BC',
    know: ['The emperor Septimius Severus was born here, and made it grand.'],
  },
  tassili: {
    text: 'A plateau of rock forests in the Sahara, in Algeria, with more than 15,000 rock paintings and carvings.',
    listed: 1982, from: 'Paintings up to about 10,000 years old',
    know: ['They show hippos, crocodiles and herds of cattle, from when the desert was green.'],
  },
  timbuktu: {
    text: 'A town in Mali on the edge of the Sahara that grew rich on trade in salt and gold, and was a great centre of learning.',
    listed: 1988, from: 'From the 12th century',
    know: ['It still has hundreds of thousands of old manuscripts, many of them smuggled out to safety in 2012.', 'In English its name means the back of beyond.'],
  },
  djenne: {
    text: 'A town in Mali built of mud brick, with the largest mud building in the world, its Great Mosque.',
    listed: 1988, from: 'From about 250 BC',
    know: ['Every year the whole town turns out to replaster the mosque.'],
  },
  goree: {
    text: 'A small island off Dakar, in Senegal, that was held in turn by the Portuguese, Dutch, English and French, and used in the slave trade.',
    listed: 1978, from: '15th to 19th century',
    know: ['Its House of Slaves, with a Door of No Return, is a place of memory for people from all over the world.', 'It was one of the first 12 places ever listed.'],
  },
  lalibela: {
    text: 'Eleven churches in Ethiopia, each cut downwards out of solid rock.',
    listed: 1978, from: 'About the 12th and 13th century',
    know: ['They’re still in use, and huge crowds of pilgrims come at Christmas, on 7 January.', 'It was one of the first 12 places ever listed.'],
  },
  aksum: {
    text: 'The capital of an ancient empire in the north of Ethiopia, known for its giant carved stone pillars.',
    listed: 1980, from: 'About the 1st to 8th century',
    know: ['Ethiopian Christians believe the Ark of the Covenant is kept in a chapel here.', 'Italy took one pillar in 1937 and gave it back in 2005.'],
  },
  serengeti: {
    text: 'The grasslands of northern Tanzania, where the largest movement of land animals in the world takes place every year.',
    listed: 1981,
    know: ['More than a million wildebeest walk round it, following the rain.', 'Its name is Maasai for the place where the land runs on for ever.'],
  },
  ngorongoro: {
    text: 'The largest unbroken volcanic crater in the world without a lake filling it, in Tanzania. About 25,000 large animals live inside.',
    listed: 1979, from: 'Formed 2 to 3 million years ago',
    know: ['Olduvai Gorge nearby is where many of the oldest human fossils have been found.'],
  },
  kilimanjaro: {
    text: 'The highest mountain in Africa, at 5,895 metres, and the highest in the world that stands on its own.',
    listed: 1987, from: 'Volcano, about a million years old',
    know: ['Its ice has shrunk by more than 80% since 1912.', 'It’s in Tanzania, though the best known view of it is from Kenya.'],
  },
  'stone-town': {
    text: 'The old part of Zanzibar City, a mix of African, Arab, Indian and European building, with carved wooden doors.',
    listed: 2000, from: 'Mostly 19th century',
    know: ['Freddie Mercury was born here in 1946.', 'Its slave market was closed in 1873, and a cathedral stands on the spot.'],
  },
  virunga: {
    text: 'Africa’s oldest national park, in the east of DR Congo, with volcanoes, savanna and rainforest.',
    listed: 1979, from: 'Park since 1925',
    know: ['About a third of the world’s mountain gorillas live here.', 'More than 200 of its rangers have been killed protecting it.'],
  },
  'victoria-falls': {
    text: 'One of the largest waterfalls in the world, where the Zambezi drops about 108 metres between Zambia and Zimbabwe.',
    listed: 1989, from: 'Shaped over the last 2 million years',
    know: ['Its local name, Mosi-oa-Tunya, means the smoke that thunders.', 'David Livingstone named it after the queen in 1855.'],
  },
  'great-zimbabwe': {
    text: 'A ruined stone city, the capital of a kingdom that traded gold for goods from as far off as China.',
    listed: 1986, from: '11th to 15th century',
    know: ['Zimbabwe took its name from it, and has one of its carved birds on its flag.'],
  },
  'okavango-delta': {
    text: 'A river that spreads out and disappears in the Kalahari Desert, making a huge green wetland in Botswana.',
    listed: 2014,
    know: ['It was the 1,000th place on the World Heritage list.'],
  },
  namib: {
    text: 'Towering red dunes along the coast of Namibia, in one of the oldest deserts in the world.',
    listed: 2013, from: 'Desert, tens of millions of years old',
    know: ['Beetles there drink the fog that rolls in from the Atlantic.'],
  },
  'robben-island': {
    text: 'An island off Cape Town where Nelson Mandela spent 18 of his 27 years in prison.',
    listed: 1999, from: 'Prison from the 17th century to 1996',
    know: ['Former prisoners now show visitors round.'],
  },
  tsingy: {
    text: 'A forest of razor-sharp limestone needles in the west of Madagascar.',
    listed: 1990,
    know: ['Its name is Malagasy for walking on tiptoe.', 'Eleven kinds of lemur live among the rocks.'],
  },
  'statue-of-liberty': {
    text: 'A copper statue on an island in New York harbour, a gift from the people of France.',
    listed: 1984, from: '1886',
    know: ['Gustave Eiffel, who later built the tower in Paris, designed the frame inside it.', 'It was brown at first, and turned green with age.'],
  },
  'independence-hall': {
    text: 'The building in Philadelphia where the Declaration of Independence was agreed in 1776 and the Constitution in 1787.',
    listed: 1979, from: '1753',
    know: ['The Liberty Bell once hung in it, and is now across the road.'],
  },
  'grand-canyon': {
    text: 'A canyon in Arizona more than a mile deep and up to 18 miles wide, cut by the Colorado River.',
    listed: 1979, from: 'Cut over about 5 to 6 million years',
    know: ['The rocks at the bottom are nearly 2 billion years old.'],
  },
  yellowstone: {
    text: 'The world’s first national park, mostly in Wyoming, on top of a giant volcano. It has about half the world’s geysers.',
    listed: 1978, from: 'Park since 1872',
    know: ['Old Faithful goes off about every hour and a half.', 'Wolves were brought back in 1995.'],
  },
  yosemite: {
    text: 'A valley in California with sheer granite walls, great waterfalls and giant sequoias.',
    listed: 1984, from: 'Park since 1890',
    know: ['Alex Honnold climbed its cliff El Capitan in 2017 without a rope.', 'Ansel Adams made his name with photographs of it.'],
  },
  redwood: {
    text: 'Forests on the coast of northern California with the tallest trees in the world.',
    listed: 1980, from: 'Park since 1968',
    know: ['The tallest, Hyperion, is about 116 metres high, and people are banned from visiting it.'],
  },
  olympic: {
    text: 'A park in Washington State with three worlds in one: wild beaches, rainforest and snowy mountains.',
    listed: 1981, from: 'Park since 1938',
    know: ['Its rainforest gets more than 3 metres of rain a year.'],
  },
  'mesa-verde': {
    text: 'Hundreds of homes built under overhanging cliffs in Colorado by the Ancestral Puebloans.',
    listed: 1978, from: 'About 600 to 1300',
    know: ['The largest, Cliff Palace, had about 150 rooms.', 'They were left empty by 1300, probably because of drought.'],
  },
  'great-smoky': {
    text: 'Misty, wooded mountains on the border of Tennessee and North Carolina. It’s the most visited national park in the United States.',
    listed: 1983, from: 'Park since 1934',
    know: ['About 1,900 black bears live here, and more kinds of salamander than almost anywhere.'],
  },
  'mammoth-cave': {
    text: 'The longest cave system in the world, in Kentucky, with more than 420 miles explored so far.',
    listed: 1981, from: 'Park since 1941',
    know: ['It’s named for its size. No mammoths were found in it.'],
  },
  everglades: {
    text: 'A slow, shallow river of grass at the southern tip of Florida.',
    listed: 1979, from: 'Park since 1947',
    know: ['It’s the only place in the world where alligators and crocodiles live side by side.'],
  },
  'hawaii-volcanoes': {
    text: 'Two of the most active volcanoes in the world, Kīlauea and Mauna Loa, on the largest island of Hawaii.',
    listed: 1987, from: 'Park since 1916',
    know: ['Mauna Loa is one of the largest volcanoes on Earth.', 'In Hawaiian belief the goddess Pele lives in the crater of Kīlauea.'],
  },
  'canadian-rockies': {
    text: 'Four national parks and three provincial parks in the Canadian Rockies, among them Banff and Jasper.',
    listed: 1984, from: 'Banff has been a park since 1885',
    know: ['The Burgess Shale here has fossils of strange soft-bodied animals from about 508 million years ago.'],
  },
  'old-quebec': {
    text: 'The only city north of Mexico that still has its old walls, founded by the French explorer Samuel de Champlain.',
    listed: 1985, from: 'From 1608',
    know: ['The Château Frontenac, which stands over it, is a hotel, not a castle.', 'Britain took it in 1759, in a battle where both generals died.'],
  },
  'lanse-aux-meadows': {
    text: 'The remains of a Viking settlement at the northern tip of Newfoundland, the only sure one in America outside Greenland.',
    listed: 1978, from: 'About 1,000 years ago',
    know: ['Wood found here was cut in exactly 1021, nearly 500 years before Columbus.'],
  },
  'chichen-itza': {
    text: 'A great Maya city in Mexico’s Yucatán, with a stepped pyramid called El Castillo.',
    listed: 1988, from: 'About 800 to 1100',
    know: ['At the equinoxes the shadows on its steps look like a snake sliding down.', 'Each side has 91 steps: with the top platform that makes 365.'],
  },
  teotihuacan: {
    text: 'A huge ancient city near Mexico City with a Pyramid of the Sun and a Pyramid of the Moon.',
    listed: 1987, from: 'About 100 BC to AD 550',
    know: ['Nobody knows who built it. The Aztecs, who found it in ruins, named it the place where the gods were created.'],
  },
  'mexico-city': {
    text: 'The centre of Mexico City, built by the Spanish on top of the Aztec capital, Tenochtitlan. The site includes the canals of Xochimilco.',
    listed: 1987, from: 'From 1325',
    know: ['It stands on an old lake bed and is sinking.', 'The Aztecs’ main temple was found by electricity workers in 1978.'],
  },
  palenque: {
    text: 'A Maya city in the rainforest of southern Mexico, known for its fine carving.',
    listed: 1987, from: 'Mostly 7th century',
    know: ['The tomb of its king Pakal, found in 1952, was deep inside a pyramid.'],
  },
  tikal: {
    text: 'One of the largest cities of the Maya, deep in the rainforest of Guatemala, with temples that rise above the trees.',
    listed: 1979, from: 'Mostly 200 to 900',
    know: ['It was the rebel base in the first Star Wars film.'],
  },
  'antigua-guatemala': {
    text: 'The old Spanish capital of Guatemala, a town of ruined churches with three volcanoes round it.',
    listed: 1979, from: 'From 1543',
    know: ['The capital was moved away after earthquakes in 1773.', 'Its Easter processions walk over carpets of coloured sawdust.'],
  },
  'belize-reef': {
    text: 'Part of the second longest barrier reef in the world, just off the coast of Belize.',
    listed: 1996,
    know: ['The Great Blue Hole, an underwater sinkhole, is about 300 metres across.'],
  },
  'old-havana': {
    text: 'The Spanish colonial heart of Cuba’s capital, with its harbour forts, squares and arcades.',
    listed: 1982, from: 'From 1519',
    know: ['Treasure fleets gathered here before crossing the Atlantic to Spain.'],
  },
  pitons: {
    text: 'Two steep volcanic peaks, Gros Piton and Petit Piton, rising straight out of the sea in Saint Lucia.',
    listed: 2004, from: 'Formed about 300,000 years ago',
    know: ['The two triangles on Saint Lucia’s flag stand for them.'],
  },
  'machu-picchu': {
    text: 'An Inca estate high on a ridge in the Andes of Peru, built for the emperor Pachacuti and left about 100 years later.',
    listed: 1983, from: 'About 1450',
    know: ['The Spanish never found it.', 'Hiram Bingham made it known to the world in 1911.'],
  },
  cusco: {
    text: 'The capital of the Inca Empire, in the Peruvian Andes, with Spanish churches built on top of Inca walls.',
    listed: 1983, from: 'From the 13th century',
    know: ['The Inca fitted their stones so well, without mortar, that you can’t slide a knife between them.'],
  },
  nazca: {
    text: 'Hundreds of lines and drawings scratched in the desert of southern Peru, including a hummingbird, a monkey and a spider.',
    listed: 1994, from: 'About 500 BC to AD 500',
    know: ['Most can only be seen properly from the air. Nobody knows for certain what they were for.'],
  },
  lima: {
    text: 'The centre of Peru’s capital, founded by Francisco Pizarro as the City of Kings.',
    listed: 1988, from: 'From 1535',
    know: ['Its wooden balconies are its best known sight.', 'Pizarro is buried in the cathedral.'],
  },
  'chan-chan': {
    text: 'The capital of the Chimú kingdom in Peru, and the largest city in the Americas built of mud brick.',
    listed: 1986, from: 'From about 850',
    know: ['The Inca conquered it in about 1470.', 'Rain is its great enemy.'],
  },
  galapagos: {
    text: 'Islands about 600 miles off Ecuador with animals found nowhere else, such as giant tortoises and swimming iguanas.',
    listed: 1978, from: 'Volcanic islands',
    know: ['Charles Darwin spent five weeks here in 1835, and it helped to lead him to evolution.', 'They were the first place on the World Heritage list.'],
  },
  quito: {
    text: 'The capital of Ecuador, high in the Andes, with the largest old centre in Latin America that has hardly changed.',
    listed: 1978, from: 'From 1534',
    know: ['It’s 2,850 metres up, and close to the equator.', 'It was one of the first 12 places ever listed.'],
  },
  cartagena: {
    text: 'A walled port on the Caribbean coast of Colombia, where Spain gathered its treasure.',
    listed: 1984, from: 'From 1533',
    know: ['Its forts beat off a huge British attack in 1741.'],
  },
  canaima: {
    text: 'A park in Venezuela full of flat-topped mountains called tepuis, with the highest waterfall in the world, Angel Falls.',
    listed: 1994,
    know: ['Angel Falls isn’t named after an angel but after Jimmie Angel, an American pilot who landed on top in 1937.'],
  },
  iguazu: {
    text: 'About 275 waterfalls side by side on the border of Argentina and Brazil.',
    listed: 1984,
    know: ['The largest is called the Devil’s Throat.', 'Seeing them, Eleanor Roosevelt is supposed to have said: Poor Niagara!'],
    remember: 'Brazil spells it Iguaçu.',
  },
  rio: {
    text: 'The city between the mountains and the sea: Sugarloaf Mountain, Copacabana beach and the statue of Christ the Redeemer.',
    listed: 2012, from: 'From 1565',
    know: ['Portuguese sailors reached the bay on 1 January 1502 and took it for a river, so they called it January River.'],
  },
  brasilia: {
    text: 'Brazil’s capital, built from nothing in under four years, with white curved buildings by Oscar Niemeyer.',
    listed: 1987, from: '1956 to 1960',
    know: ['From the air its plan looks like an aeroplane.'],
  },
  salvador: {
    text: 'Brazil’s first capital, with brightly painted houses and gold-covered churches. It was the first slave market in the Americas.',
    listed: 1985, from: 'From 1549',
    know: ['It’s the centre of African culture in Brazil, and capoeira grew up here.'],
  },
  'ouro-preto': {
    text: 'A steep, cobbled town at the heart of Brazil’s gold rush, full of churches in the baroque style.',
    listed: 1980, from: 'From 1698',
    know: ['Its name means black gold.', 'It was the first place in Brazil to be listed.'],
  },
  potosi: {
    text: 'A city in Bolivia about 4,000 metres up, below a mountain that gave Spain most of its silver.',
    listed: 1987, from: 'From 1545',
    know: ['It was once one of the largest and richest cities in the world.', 'Vast numbers of people died in the mines, which are still being worked.'],
  },
  tiwanaku: {
    text: 'The capital of a people who ruled much of the southern Andes before the Inca, near Lake Titicaca in Bolivia.',
    listed: 2000, from: 'Mostly AD 500 to 900',
    know: ['Its Gate of the Sun is carved from a single block of stone.'],
  },
  valparaiso: {
    text: 'A port in Chile of bright houses tumbling down steep hills, joined by old cable lifts.',
    listed: 2003, from: 'Mostly 19th century',
    know: ['Ships rounding Cape Horn stopped here until the Panama Canal opened in 1914.', 'The poet Pablo Neruda had a house here.'],
  },
  colonia: {
    text: 'A small town in Uruguay, across the water from Buenos Aires, that Portugal and Spain fought over for 100 years.',
    listed: 1995, from: 'From 1680',
    know: ['The Portuguese founded it, so its old streets don’t follow the Spanish grid.'],
  },
  valdes: {
    text: 'A peninsula on the coast of Patagonia, in Argentina, known for its southern right whales, elephant seals and sea lions.',
    listed: 1999,
    know: ['Killer whales here have learned to throw themselves on to the beach to catch young sea lions.'],
  },
  'los-glaciares': {
    text: 'A park in Patagonia, in Argentina, with dozens of glaciers and the peak of Fitz Roy.',
    listed: 1981,
    know: ['Its Perito Moreno Glacier dams a lake every few years, then collapses with a roar.'],
  },
  'great-barrier-reef': {
    text: 'The largest coral reef system in the world, about 1,400 miles long, off the coast of Queensland.',
    listed: 1981,
    know: ['It’s made of about 2,900 reefs, by billions of tiny animals.', 'Warmer seas have turned much of its coral white, again and again since 1998.'],
  },
  'sydney-opera-house': {
    text: 'The concert hall with white sails on Sydney Harbour, designed by the Danish architect Jørn Utzon.',
    listed: 2007, from: '1959 to 1973',
    know: ['It cost about 14 times what was planned.', 'Utzon left after a quarrel in 1966, and never saw it finished.'],
  },
  'blue-mountains': {
    text: 'Deep sandstone valleys and eucalyptus forests just west of Sydney.',
    listed: 2000,
    know: ['The blue is a haze from the oil of the eucalyptus trees.', 'The Wollemi pine, known only from fossils, was found alive here in 1994.'],
  },
  uluru: {
    text: 'A great red rock in the middle of Australia, sacred to the Anangu people, with the domes of Kata Tjuṯa nearby.',
    listed: 1987, from: 'Sandstone, about 550 million years old',
    know: ['Climbing it has been banned since October 2019.', 'It’s 348 metres high, and most of it is thought to be underground.'],
    remember: 'It was also called Ayers Rock.',
  },
  kakadu: {
    text: 'Australia’s largest national park, in the Northern Territory, with wetlands, cliffs and thousands of rock paintings.',
    listed: 1981, from: 'Lived in for about 65,000 years',
    know: ['It has about 10,000 saltwater crocodiles.'],
  },
  purnululu: {
    text: 'Orange and black striped domes of sandstone in Western Australia, called the Bungle Bungles.',
    listed: 2003, from: 'Rock about 360 million years old',
    know: ['Hardly anyone but local people knew of them until a film crew flew over in 1983.'],
  },
  'wet-tropics': {
    text: 'The rainforest of north-east Queensland, one of the oldest in the world.',
    listed: 1988, from: 'Forest since the age of the dinosaurs',
    know: ['It’s home to the southern cassowary, a big flightless bird with a kick like a dagger.'],
  },
  kgari: {
    text: 'The largest sand island in the world, off Queensland, with rainforest growing on the dunes.',
    listed: 1992,
    know: ['It was called Fraser Island until 2023.', 'Its dingoes are some of the purest in Australia.'],
  },
  'shark-bay': {
    text: 'A shallow bay in Western Australia with vast meadows of seagrass and about 10,000 dugongs.',
    listed: 1991,
    know: ['Its stromatolites, rocky lumps built by bacteria, are like the oldest known life on Earth.', 'One seagrass here is a single plant that covers about 77 square miles.'],
  },
  ningaloo: {
    text: 'A long reef close to the shore in Western Australia. Whale sharks gather here every year.',
    listed: 2011,
    know: ['You can swim out to the coral straight from the beach.'],
  },
  'tasmanian-wilderness': {
    text: 'Mountains, rivers and rainforest covering about a fifth of Tasmania.',
    listed: 1982,
    know: ['A plan to dam the Franklin River here was stopped in 1983, after one of Australia’s biggest protests.'],
  },
  'royal-exhibition': {
    text: 'A grand hall in Melbourne built for a world’s fair. The site includes the gardens round it.',
    listed: 2004, from: '1880',
    know: ['Australia’s first parliament opened here in 1901.'],
  },
  'lord-howe': {
    text: 'A small green island in the Tasman Sea, with the world’s southernmost coral reef.',
    listed: 1982, from: 'Remains of a volcano',
    know: ['A stick insect as long as a hand, thought to be extinct, was found alive on a rock nearby in 2001.', 'Only 400 visitors at a time are allowed.'],
  },
  'te-wahipounamu': {
    text: 'The south-west corner of New Zealand: fjords, glaciers, rainforest and the country’s highest mountain.',
    listed: 1990,
    know: ['Its name is Māori for the place of greenstone, a kind of jade.', 'Milford Sound is in it.'],
  },
  tongariro: {
    text: 'Three volcanoes in the middle of the North Island, sacred to the Māori and given to the nation by their chief.',
    listed: 1990, from: 'Park since 1887',
    know: ['Mount Ngauruhoe was Mount Doom in the Lord of the Rings films.', 'It’s New Zealand’s oldest national park.'],
  },
  'nan-madol': {
    text: 'A ruined city on about 100 man-made islands off Pohnpei, in Micronesia, built of stone logs.',
    listed: 2016, from: 'About 1200 to 1500',
    know: ['It’s called the Venice of the Pacific.', 'Nobody knows how the stones, some of them many tonnes, were moved.'],
  },
  'rock-islands': {
    text: 'Hundreds of mushroom-shaped limestone islands in Palau, covered in forest.',
    listed: 2012,
    know: ['Swimmers can float among millions of golden jellyfish in one of its lakes.'],
  },
  bikini: {
    text: 'An atoll in the Marshall Islands where the United States tested 23 nuclear bombs. Its people were moved away and can’t safely live there.',
    listed: 2010, from: 'Nuclear tests from 1946 to 1958',
    know: ['The bikini swimsuit was named after it, days after the first test.'],
  },
  levuka: {
    text: 'The first capital of Fiji, a small port with wooden shops under steep green hills.',
    listed: 2013, from: 'Mostly 19th century',
    know: ['Fiji was handed to Britain here in 1874.', 'The capital moved to Suva because there was no room to grow.'],
  },
  'roi-mata': {
    text: 'Three places in Vanuatu linked to a great chief who brought peace: his home, the cave where he died and his grave.',
    listed: 2008, from: 'About 1600',
    know: ['More than 50 people were buried with him, as stories had said for centuries before anyone dug.', 'It was Vanuatu’s first World Heritage site.'],
  },
};
