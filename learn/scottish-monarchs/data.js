// The Kings and Queens of Scotland learning page: what to say about each reign in the quiz
// (quizzes/scottish-monarchs/data.js), by its id.
//
//   text        a short summary, in our own words
//   family      how they were related to the one before
//   born, died  when and where, where it's known
//   married     who to
//   know        a fact or two worth knowing
//   remember    a way to remember them, if there's a good one
//
// Little is certain about the early kings: the dates and stories are the traditional ones. After a change:
// npm run check-learn

export const REIGNS = {
  'kenneth-1': {
    text: 'A Gaelic king from the west who took over the kingdom of the Picts in the 840s. By tradition he’s the first king of Scotland, though he and the next few kings were still called kings of the Picts.',
    family: 'Son of Alpín, who gave his name to the house', born: 'About 810', died: '13 February 858, Forteviot',
    know: ['He’s said to have invited the Pictish nobles to a feast, and tipped them into pits to be killed.', 'He moved relics of St Columba from Iona to Dunkeld, to keep them safe from Vikings.'],
  },
  'donald-1': {
    text: 'Kenneth’s brother. In those days the crown usually went to the strongest grown man in the family, and not to the son. All that’s recorded of him is that he set out the laws of the Gaels at Forteviot.',
    family: 'Brother of Kenneth I', died: '862', know: ['He had no known children, so the crown went back to his brother’s sons.'],
  },
  'constantine-1': {
    text: 'Kenneth’s son, whose reign was spent fighting Vikings. They held parts of the north and the islands, and took Dumbarton in 870 after a siege of four months.',
    family: 'Son of Kenneth I', died: '877, in battle', know: ['One story says that the Vikings beheaded him on a beach in Fife.'],
  },
  aed: {
    text: 'Constantine’s brother, who held the throne for about a year. The chronicles say that he left nothing worth remembering. His own men killed him.',
    family: 'Brother of Constantine I', died: '878, perhaps at Strathallan', know: ['He was nicknamed “of the white flowers”.', 'His name is said “Aith”, and it’s an old word for fire.'],
  },
  giric: {
    text: 'A mystery. He probably killed Áed, and may have ruled with a man called Eochaid, a grandson of Kenneth I. Later writers called him Gregory the Great and made up conquests for him.',
    family: 'Uncertain, perhaps a son of Donald I', died: '889, perhaps at Dundurn', know: ['He’s remembered for giving the Scottish church its freedom.', 'Some lists put Eochaid in his place.'],
  },
  'donald-2': {
    text: 'Constantine I’s son, and the first to be called king of Alba, the Gaelic name for Scotland, and not king of the Picts. He too spent his time fighting Vikings.',
    family: 'Son of Constantine I', died: '900, Forres or Dunnottar', know: ['He was nicknamed “the Madman”.', 'Alba is still the Gaelic name for Scotland.'],
  },
  'constantine-2': {
    text: 'One of the longest and most important early reigns. He beat the Vikings, and joined with them and the Welsh of Strathclyde against England, but lost to King Athelstan at Brunanburh in 937. He gave up the crown to become a monk.',
    family: 'Son of Áed, and cousin of Donald II', died: '952, St Andrews', know: ['Nobody knows for certain where the Battle of Brunanburh was.', 'He was the first to use the hill at Scone, where later kings were crowned, for a great meeting, in 906.'],
  },
  'malcolm-1': {
    text: 'He took over when Constantine II went into the monastery. England’s king gave him Cumbria in return for his help by land and sea. He raided as far south as the Tees.',
    family: 'Son of Donald II', died: '954, killed by the men of Moray or the Mearns', know: ['The raid on the Tees brought back many cattle and people as slaves.'],
  },
  indulf: {
    text: 'In his reign the Scots took over the fort of Edinburgh from the Northumbrians, and so began to move into Lothian. His name is probably from the Norse one Hildulf.',
    family: 'Son of Constantine II', died: '962, perhaps killed by Vikings at Cullen', know: ['Edinburgh wasn’t the capital until about 500 years later.'],
  },
  dub: {
    text: 'He beat his rival Cuilén in battle, but was driven out not long after and murdered at Forres. It’s said that his body was hidden under a bridge, and the sun wouldn’t shine until it was found.',
    family: 'Son of Malcolm I', died: '967, Forres', know: ['His name means “black”. He’s sometimes called Duff.', 'There was an eclipse of the sun in 966, which may be where the legend comes from.', 'His murder may have given Shakespeare details for Macbeth.'],
  },
  cuilen: {
    text: 'He took the throne from Dub. Four years later a king’s son from Strathclyde burned the hall he was in, to avenge his daughter, whom Cuilén had carried off.',
    family: 'Son of Indulf', died: '971, perhaps in Lothian', know: ['His name means “puppy” in Gaelic.', 'His brother died with him.'],
  },
  'kenneth-2': {
    text: 'A long reign, in which England’s King Edgar let him have Lothian. He tried to change the rules so that his own son would follow him, which made him enemies.',
    family: 'Brother of Dub', died: '995, Fettercairn', know: ['Legend says that a noblewoman, Finella, killed him with a statue that shot arrows when he touched it. He had put her son to death.', 'A chronicler says he was one of the kings who rowed Edgar along the River Dee at Chester.'],
  },
  'constantine-3': {
    text: 'He took the throne when Kenneth II was murdered, and held it for about 18 months. He was the last of his branch of the family.',
    family: 'Son of Cuilén', died: '997, perhaps near the River Almond', know: ['No later king of Scotland was called Constantine.', 'He was killed by, or fighting, his successor, Kenneth III.'],
  },
  'kenneth-3': {
    text: 'He ruled for eight years, perhaps along with his son Giric. His cousin Malcolm killed them both in battle at Monzievaird, in Perthshire.',
    family: 'Son of Dub', died: '1005, Monzievaird', know: ['His granddaughter Gruoch was the real Lady Macbeth.', 'He was nicknamed “the Brown”.'],
  },
  'malcolm-2': {
    text: 'He killed his way to the throne and stayed there for nearly 30 years. He won Lothian for good by beating the Northumbrians at Carham, on the Tweed, in about 1018.',
    family: 'Son of Kenneth II', died: '25 November 1034, Glamis', know: ['He had no sons, so he killed off rivals to leave the throne to his daughter’s son, Duncan.', 'He had to submit to King Cnut in 1031.'],
    remember: 'He was the last of the House of Alpin.',
  },
  'duncan-1': {
    text: 'Not the kind old man of Shakespeare’s play, but a rash young one. He attacked Durham and failed, and was then killed fighting Macbeth in Moray.',
    family: 'Grandson of Malcolm II', died: '14 August 1040, near Elgin', know: ['He was killed in battle, not murdered in his bed.', 'His nickname was “the Sick”, or “the Diseased”.'],
  },
  macbeth: {
    text: 'The real Macbeth ruled for 17 years, and quite well. He felt safe enough to go to Rome in 1050, where he scattered money to the poor. Duncan’s son Malcolm came back with English help and killed him.',
    family: 'Ruler of Moray, perhaps a grandson of Malcolm II', died: '15 August 1057, Lumphanan', married: 'Gruoch, granddaughter of Kenneth III',
    know: ['Shakespeare wrote his play for James VI and I, who was said to be descended from Banquo. Banquo was invented.', 'He lost a battle at Dunsinane in 1054, three years before he died.'],
  },
  lulach: {
    text: 'Macbeth’s stepson, put on the throne by his supporters after his death. Malcolm ambushed and killed him a few months later.',
    family: 'Son of Macbeth’s wife, Gruoch', died: '17 March 1058, Essie, Strathbogie', know: ['He’s the first Scottish king whose coronation we have details of, at Scone.', 'He was nicknamed “the Simple”, or “the Foolish”.'],
  },
  'malcolm-3': {
    text: 'Duncan’s son, who beat Macbeth and then Lulach. He raided England five times and was killed on the last. His wife Margaret, an English princess, brought English ways to the court and was made a saint.',
    family: 'Son of Duncan I', born: 'About 1031', died: '13 November 1093, Alnwick', married: 'Ingibiorg of Orkney, then Margaret of Wessex',
    know: ['Canmore, his nickname, means “great chief” or “big head”.', 'St Margaret’s Chapel is the oldest building in Edinburgh. Their son David built it.', 'Four of his sons were king: Duncan, Edgar, Alexander and David.', 'His daughter Matilda married Henry I of England.'],
  },
  'donald-3': {
    text: 'Malcolm III’s brother, who had waited in the Hebrides or Ireland for years. The nobles chose him by the old custom, and he threw out the English at court. His nephew Duncan drove him out six months later.',
    family: 'Brother of Malcolm III', born: 'About 1033', died: '1099, Rescobie', know: ['Shakespeare’s Donalbain is based on him. His nickname was Bán, “the Fair”.', 'He was in his sixties when he became king.'],
  },
  'duncan-2': {
    text: 'Malcolm III’s eldest son, who had been given to William the Conqueror as a hostage when he was a boy. He came north with an English army, took the throne, and was killed within the year.',
    family: 'Son of Malcolm III and Ingibiorg', born: 'About 1060', died: '12 November 1094, Mondynes', married: 'Ethelreda of Northumbria', know: ['He was murdered on the orders of his uncle Donald and his half-brother Edmund.', 'A charter of his is the oldest Scottish one to survive.'],
  },
  'donald-3-again': {
    text: 'Back on the throne after Duncan’s murder, he shared power with his nephew Edmund. Another nephew, Edgar, came with an English army in 1097, and had him blinded and locked up.',
    family: 'Uncle of Duncan II', born: 'About 1033', died: '1099, Rescobie', know: ['He was the last king of Scots to be buried on Iona.'],
  },
  edgar: {
    text: 'He owed his throne to England’s William Rufus. He gave up the Western Isles to the king of Norway, Magnus Barefoot, in 1098, and had a quiet reign.',
    family: 'Son of Malcolm III and St Margaret', born: 'About 1074', died: '8 January 1107, Edinburgh', know: ['Magnus is said to have had his ship dragged across the neck of Kintyre while he sat at the helm, so that he could claim it as an island.', 'He’s said to have given the king of Munster a camel.', 'He never married.'],
  },
  'alexander-1': {
    text: 'He ruled north of the Forth and left the south to his younger brother David. He was religious, but got his nickname from how he put down a rising in the north.',
    family: 'Brother of Edgar', born: 'About 1078', died: 'April 1124, Stirling', married: 'Sybilla, daughter of Henry I of England', know: ['He founded an abbey on Inchcolm, an island in the Forth, after he was stranded there in a storm.'],
  },
  'david-1': {
    text: 'One of the most important Scottish kings. He had grown up at the English court, and brought Norman families north, founded towns and great abbeys, and gave the country its first coins.',
    family: 'Brother of Alexander I', born: 'About 1084', died: '24 May 1153, Carlisle', married: 'Maud, Countess of Huntingdon',
    know: ['Among his abbeys are Holyrood, Melrose and Jedburgh.', 'Holyrood is said to be where he saw a stag with a shining cross between its antlers.', 'He lost the Battle of the Standard, in Yorkshire, in 1138, but held on to the north of England.', 'The Bruces and the Stewarts both came to Scotland in his time.'],
  },
  'malcolm-4': {
    text: 'David’s grandson, king at 12. England’s Henry II made him hand back the lands in the north of England. He was religious and never married, and died at 24.',
    family: 'Grandson of David I', born: '1141', died: '9 December 1165, Jedburgh', know: ['In his time Somerled, who ruled the western seas, was killed attacking Renfrew.', 'He may have had a bone disease that made his head large.'],
  },
  'william-1': {
    text: 'Malcolm’s brother, and king for 48 years. He was captured raiding England in 1174 and had to accept Henry II as his overlord. He bought Scotland’s freedom back from Richard the Lionheart for 10,000 marks.',
    family: 'Brother of Malcolm IV', born: 'About 1142', died: '4 December 1214, Stirling', married: 'Ermengarde de Beaumont', know: ['He was known as William the Lion after his death, probably because of the red lion on his flag, which is still the royal flag of Scotland.', 'He founded Arbroath Abbey, and is buried there.'],
  },
  'alexander-2': {
    text: 'He joined the English barons against King John and marched as far as Dover. Later he made peace, and agreed the border between the two countries in 1237. It has hardly moved since.',
    family: 'Son of William I', born: '24 August 1198, Haddington', died: '8 July 1249, Kerrera', married: 'Joan of England, then Marie de Coucy', know: ['He died on an island near Oban, on his way to win back the Hebrides.', 'His first wife was King John’s daughter.'],
  },
  'alexander-3': {
    text: 'His reign was remembered as a golden age. He fought off King Haakon of Norway at Largs in 1263, and got the Western Isles back. He rode off in a storm one night to see his new wife, and was found dead below a cliff.',
    family: 'Son of Alexander II', born: '4 September 1241, Roxburgh', died: '19 March 1286, Kinghorn', married: 'Margaret of England, then Yolande de Dreux', know: ['His three children had all died before him, which left only a baby granddaughter in Norway.', 'He became king at seven and was married at ten.'],
  },
  margaret: {
    text: 'Alexander III’s granddaughter, the child of the king of Norway. She was to marry Edward I’s son and unite the two crowns, but died at seven, in Orkney, on the way to Scotland. Thirteen people then claimed the throne.',
    family: 'Granddaughter of Alexander III', born: '1283, Norway', died: 'September 1290, Orkney', know: ['She never set foot in the Scotland of her time, as Orkney was still Norwegian.', 'A woman who claimed to be her was burned in Norway in 1301.'],
  },
  'john-balliol': {
    text: 'Edward I of England was asked to choose between the claimants, and picked him over Robert Bruce’s grandfather. Edward then treated him as a servant. When he made a treaty with France, Edward invaded and took his crown.',
    family: 'Great-great-great-grandson of David I', born: 'About 1249', died: 'Late 1314, Picardy, France', married: 'Isabella de Warenne', know: ['His nickname was Toom Tabard, “empty coat”, as Edward had the royal arms ripped off his tunic.', 'His mother founded Balliol College, Oxford, along with his father.', 'The treaty with France in 1295 began the Auld Alliance.'],
  },
  'robert-1': {
    text: 'He killed his rival John Comyn in a church, had himself crowned, and was hunted as an outlaw. He came back to beat Edward II’s much larger army at Bannockburn in 1314. England accepted Scotland’s independence in 1328.',
    family: 'Great-great-great-great-grandson of David I', born: '11 July 1274, probably at Turnberry', died: '7 June 1329, Cardross', married: 'Isabella of Mar, then Elizabeth de Burgh',
    know: ['The story of the spider that taught him to try, try again was made popular by Walter Scott.', 'His heart was taken on crusade to Spain, and is now buried at Melrose.', 'The Declaration of Arbroath, in 1320, asked the Pope to back Scotland’s freedom.', 'William Wallace had been executed the year before he was crowned.'],
  },
  'david-2': {
    text: 'Robert the Bruce’s son. Edward Balliol, John’s son, drove him out to France for seven years. He came back, invaded England, and was caught at Neville’s Cross in 1346. His ransom weighed on the country for years.',
    family: 'Son of Robert I', born: '5 March 1324, Dunfermline', died: '22 February 1371, Edinburgh', married: 'Joan of England, then Margaret Drummond', know: ['He was married at four, to Edward III’s sister, who was seven.', 'He was the first king of Scots to be anointed at his coronation.', 'He had no children, and was the last of the Bruces.'],
  },
  'robert-2': {
    text: 'The first Stewart king, and already 55. He had fought and run the country for his uncle David, but was too old to do much as king, and let his sons take over.',
    family: 'Grandson of Robert I, through his daughter Marjorie', born: '2 March 1316, Paisley', died: '19 April 1390, Dundonald', married: 'Elizabeth Mure, then Euphemia de Ross', know: ['His family had been the High Stewards of Scotland, which is where the name comes from.', 'He had more than 20 children.'],
  },
  'robert-3': {
    text: 'A horse’s kick had left him lame, and his brother, the Duke of Albany, held most of the power. His elder son died in Albany’s prison. He sent the younger to France for safety, but the English caught him, and he died of the shock.',
    family: 'Son of Robert II', born: 'About 1337', died: '4 April 1406, Rothesay', married: 'Anabella Drummond', know: ['He was christened John, but it was thought an unlucky name for a king.', 'He asked to be buried in a dunghill, as “the worst of kings and the most wretched of men”.'],
  },
  'james-1': {
    text: 'He was held in England from the age of 11 for 18 years. When he came home he broke the power of the great families, and raised taxes. A band of nobles killed him in a sewer under his lodgings.',
    family: 'Son of Robert III', born: '1394, Dunfermline', died: '21 February 1437, Perth', married: 'Joan Beaufort', know: ['The drain he tried to escape through had been blocked, to stop his tennis balls rolling into it.', 'He wrote a long love poem, The Kingis Quair.', 'A lady-in-waiting, Catherine Douglas, is said to have barred the door with her arm.'],
  },
  'james-2': {
    text: 'King at six. He broke the Black Douglas family, and stabbed their earl to death himself at Stirling Castle. He loved guns, and one blew up beside him as he was besieging Roxburgh.',
    family: 'Son of James I', born: '16 October 1430, Holyrood', died: '3 August 1460, Roxburgh', married: 'Mary of Guelders', know: ['He was nicknamed James of the Fiery Face, for his birthmark.', 'The huge gun Mons Meg, now at Edinburgh Castle, was a present to him.', 'He banned football and golf in 1457, as people were meant to be practising archery.'],
  },
  'james-3': {
    text: 'An unpopular king who kept to himself and preferred artists to nobles. He got Orkney and Shetland as part of his wife’s dowry from Denmark. Rebels with his own son among them beat him at Sauchieburn.',
    family: 'Son of James II', born: '1451 or 1452', died: '11 June 1488, near Stirling', married: 'Margaret of Denmark', know: ['Denmark had pawned Orkney and Shetland to him, and never paid up.', 'Legend says that a man dressed as a priest stabbed him after the battle.', 'Berwick was lost to England for the last time in 1482.'],
  },
  'james-4': {
    text: 'The best liked of the Stewarts. He spoke many languages, built a great navy, and brought in printing. He invaded England to help France, and died with thousands of his men at Flodden in 1513.',
    family: 'Son of James III', born: '17 March 1473, Stirling', died: '9 September 1513, Flodden', married: 'Margaret Tudor', know: ['He wore an iron chain round his waist all his life, for his part in his father’s death.', 'His wife was Henry VIII’s sister. The marriage is how the Stuarts came to inherit England.', 'He was the last king in Britain to be killed in battle.', 'He liked to try out dentistry, and paid people to let him pull their teeth.'],
  },
  'james-5': {
    text: 'King at 17 months. He escaped from his stepfather’s keeping when he was 16. He kept to the Catholic side against his uncle, Henry VIII, whose army beat his at Solway Moss. He died three weeks later.',
    family: 'Son of James IV', born: '10 April 1512, Linlithgow', died: '14 December 1542, Falkland', married: 'Madeleine of France, then Mary of Guise', know: ['He’s said to have gone about among his people in disguise.', 'On hearing of his daughter’s birth, he is said to have told them: “It came with a lass, it will gang with a lass.”'],
  },
  mary: {
    text: 'Queen at six days old, brought up in France, and briefly queen there too. She came home a Catholic in a country that had turned Protestant. Her second husband was murdered, she married the chief suspect, and had to give up her crown.',
    family: 'Daughter of James V', born: '8 December 1542, Linlithgow', died: '8 February 1587, Fotheringhay', married: 'Francis II of France, Lord Darnley, then the Earl of Bothwell',
    know: ['Elizabeth I kept her locked up in England for 19 years, then had her beheaded for plotting to kill her.', 'Her secretary, David Rizzio, was dragged from her side and stabbed to death at Holyrood.', 'She was nearly six feet tall.', 'She and Elizabeth never met.'],
  },
  'james-6': {
    text: 'King of Scots at 13 months. When Elizabeth I died without children in 1603, he became James I of England too. He went south, and came back to Scotland only once.',
    family: 'Son of Mary and Lord Darnley', born: '19 June 1566, Edinburgh Castle', died: '27 March 1625, Theobalds, Hertfordshire', married: 'Anne of Denmark', know: ['He wrote a book on witches, and took part in trials of women accused of sinking his ship.', 'The King James Bible, of 1611, was made on his orders.', 'Guy Fawkes and the others in the Gunpowder Plot tried to blow him up in 1605.', 'He hated tobacco and wrote a pamphlet against it.'],
    remember: 'James VI of Scotland and James I of England are the same man.',
  },
};
