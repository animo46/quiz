// The Kings and Queens of Scotland learning page: what to say about each reign in the quiz
// (quizzes/scottish-monarchs/data.js), by its id.
//
//   text        a short summary, in our own words
//   stories     what happened, each [title, story]
//   fits        what came before and after, and why it mattered
//   family      how they were related to the one before
//   born, died  when and where, where it's known
//   married     who to
//   know        a fact or two that the stories leave out (optional)
//   remember    a way to remember them, if there's a good one
//
// Little is certain about the early kings: the dates and stories are the traditional ones. After a change:
// npm run check-learn

export const REIGNS = {
  'kenneth-1': {
    text: 'Kenneth MacAlpin, or Kenneth I, is by tradition the first king of Scotland. He was a Gaelic king from the west who took over the kingdom of the Picts in the 840s.',
    stories: [
      ['He becomes king of both the Gaels and the Picts', 'There was no Scotland yet. The Picts, famous for their carved stones, held most of the land north of the River Forth. The Gaels, whose people had links with Ireland, held Argyll, in the west. In 839 the Vikings killed the Pictish king and many of his nobles in one battle. This gave Kenneth, son of a man called Alpín, his chance, and by about 843 he was king of both peoples.'],
      ['The legend of the deadly banquet', 'In a legend told much later, he invited the last Pictish nobles to a banquet at Scone. The benches were over a pit, held up by bolts. When the guests were drunk, the bolts were pulled out, and they fell in and were killed.'],
      ['He saves the relics of St Columba', 'Vikings kept raiding Iona, the holy island where St Columba had lived. Kenneth moved some of Columba’s relics to a church at Dunkeld, in the heart of his new kingdom.'],
    ],
    fits: 'Kenneth was still called king of the Picts when he died, and it took another 50 years for the name of the kingdom to change. But every later king and queen of Scots claimed to be descended from him, and so does the royal family today. His brother Donald came next.',
    family: 'Son of Alpín, who gave his name to the house', born: 'About 810', died: '13 February 858, Forteviot',
  },
  'donald-1': {
    text: 'Donald I was the brother of Kenneth MacAlpin, and king after him for four years. Very little is known about him.',
    stories: [
      ['Why the crown went to a brother and not a son', 'Kenneth had sons, but Donald got the crown. The Gaels chose a grown man from the royal family, the one who seemed the strongest, and not simply the eldest son. It meant that they never had a child as king. It also meant that every king had cousins who thought that it was their turn.'],
      ['He tells the Picts to live by Gaelic laws', 'Donald called the Gaels together at Forteviot, a royal palace near Perth, and set out the laws of an earlier Gaelic king, Áed. It seems to have been a way of telling the Picts whose rules they now lived by.'],
    ],
    fits: 'Donald’s short reign shows how his brother’s family held on to what it had won. The crown went back to Kenneth’s sons, Constantine and then Áed. This way of choosing kings lasted for nearly 200 years, and caused a great many murders.',
    family: 'Brother of Kenneth I', died: '862', 
  },
  'constantine-1': {
    text: 'Constantine I was the son of Kenneth MacAlpin. He was king for about 15 years, and spent them fighting Vikings.',
    stories: [
      ['Vikings capture Dumbarton Rock', 'Vikings from Dublin, led by Olaf and Ivar, attacked from the west. In 870 they surrounded Dumbarton Rock, the fortress of the Britons of Strathclyde, near where Glasgow is now. After four months the well ran dry. They took it, and sailed off to Ireland with 200 ships full of slaves. It’s thought that Constantine helped to have the king of Strathclyde murdered, so as to gain from it.'],
      ['He is killed by Vikings', 'More Vikings came into his kingdom, and in 877 they beat him in battle. In one story they cut off his head on a beach in Fife, near a cave at Crail.'],
    ],
    fits: 'The Vikings did terrible damage, but they also broke all the neighbours of the new kingdom: Strathclyde, the Picts of the north and Northumbria. That left room for it to grow. Constantine’s brother Áed took over, and lasted a year.',
    family: 'Son of Kenneth I', died: '877, in battle', 
  },
  aed: {
    text: 'Áed was the second son of Kenneth MacAlpin to be king. He lasted only about a year, and was killed by his own men.',
    stories: [
      ['He is killed after a year', 'Áed took over in 877, when the Vikings had just killed his brother, Constantine I. An old chronicle says that he left nothing worth remembering behind him. Another calls him Áed of the White Flowers, and nobody knows why. He was killed in 878, perhaps in a fight with Giric, the man who took his place.'],
    ],
    fits: 'For about ten years the family of Kenneth MacAlpin lost control. The sons of Áed and Constantine were probably taken to safety in Ireland. They both came back: Donald II was Constantine’s son, and Constantine II, one of the greatest of the early kings, was Áed’s.',
    family: 'Brother of Constantine I', died: '878, perhaps at Strathallan', know: ['His name is said “Aith”, and it’s an old word for fire.'],
  },
  giric: {
    text: 'Giric is one of the great puzzles of Scottish history. He was king for about 11 years from 878, and probably got there by killing Áed.',
    stories: [
      ['Were there two kings?', 'Some lists say that Giric was king, others that it was Eochaid, a grandson of Kenneth MacAlpin whose father was king of Strathclyde. Perhaps they ruled together, or Giric was the boy’s guardian. He may have been a son of Donald I. Nobody can be sure.'],
      ['Later writers call him Gregory the Great', 'He’s said to have been the first to give the Scottish church its freedom, and churchmen remembered him kindly. In the Middle Ages, writers called him Gregory the Great and claimed that he’d conquered Ireland and most of England. He hadn’t.'],
    ],
    fits: 'Giric’s time is a gap in the story, between the sons of Kenneth MacAlpin and his grandsons. When it was over, in 889, the grandsons came back, and the kingdom had begun to call itself by a new name, Alba.',
    family: 'Uncertain, perhaps a son of Donald I', died: '889, perhaps at Dundurn', 
  },
  'donald-2': {
    text: 'Donald II, a grandson of Kenneth MacAlpin, was the first to be called king of Alba when he died, and not king of the Picts. Alba is still the Gaelic name for Scotland.',
    stories: [
      ['The kingdom gets a new name', 'Donald was the son of Constantine I. He had probably grown up in Ireland, as an exile, and came home when Giric was thrown out in 889. By now people in the kingdom mostly spoke Gaelic, and the Picts’ language was dying out. The old name no longer made sense.'],
      ['He was nicknamed the Madman', 'A poem calls him the rough one, who thought little of holy relics and psalms, and he was nicknamed the Madman. He fought the Vikings, and also rebels in the north. He died in 900, killed at Dunnottar, a fortress on a cliff south of Aberdeen, or at Forres.'],
    ],
    fits: 'Kenneth MacAlpin is the traditional first king of Scotland, but there’s a good case for Donald, as the first king of a country called Alba. His cousin Constantine II followed him, and ruled it for over 40 years. Donald’s son, Malcolm I, had to wait his turn.',
    family: 'Son of Constantine I', died: '900, Forres or Dunnottar', 
  },
  'constantine-2': {
    text: 'Constantine II, a grandson of Kenneth MacAlpin, was king for 43 years. He did more than anyone to turn Alba into a real kingdom.',
    stories: [
      ['He swears to keep the laws of the church', 'In 903 Vikings plundered his country, and the next year he beat them. In 906 he and his bishop climbed a hill at Scone and swore to keep the laws of the church. Scone was where kings of Scots were made from then on.'],
      ['He loses the Battle of Brunanburh', 'In England King Æthelstan had joined the kingdoms together, and wanted to be over everyone else as well. He marched into Scotland in 934. Three years later Constantine, with the Vikings of Dublin and the Welsh of Strathclyde, went south to stop him. At Brunanburh, a place that nobody has found for certain, they were beaten. Constantine lost a son there. An English poem crows over the old man limping home.'],
      ['He gives up the crown to be a monk', 'In 943, when he was old, he gave up the crown. He went to live as a monk at St Andrews, and died there in 952.'],
    ],
    fits: 'Even after Brunanburh the English didn’t take over Scotland. The outline of the two countries, with a border somewhere between them, dates from this time. He gave up the throne to Malcolm I, his cousin’s son.',
    family: 'Son of Áed, and cousin of Donald II', died: '952, St Andrews', 
  },
  'malcolm-1': {
    text: 'Malcolm I, son of Donald II, became king in 943, when Constantine II left to be a monk. Constantine had kept him waiting for the job for a very long time.',
    stories: [
      ['England gives him Strathclyde', 'In 945 King Edmund of England raided Strathclyde, which included Cumbria, and is said to have blinded two of its princes. He then handed it over to Malcolm, who promised in return to help him on land and at sea. England wanted a friendly neighbour who would keep the Vikings out.'],
      ['He raids the north of England', 'In about 949 Malcolm raided England all the way down to the River Tees, and came home with cattle and slaves. One story says that the old king, Constantine, left his monastery for a week to lead it.'],
    ],
    fits: 'Malcolm was killed in 954, by men of Moray or of the Mearns, on the east coast. Kings of Scots had trouble with Moray, in the north, for another two centuries: Macbeth came from there. The crown went to Constantine’s son, Indulf, and later came back to Malcolm’s sons, Dub and Kenneth II.',
    family: 'Son of Donald II', died: '954, killed by the men of Moray or the Mearns', 
  },
  indulf: {
    text: 'Indulf was the son of Constantine II, and king from 954 to 962. In his time the Scots took Edinburgh.',
    stories: [
      ['The Scots take Edinburgh', 'Edinburgh had been held by the Angles of Northumbria for about 300 years. Around 960 they left it, and the Scots moved in. It was the first step in taking Lothian, the rich farmland south of the Forth, where people spoke English.'],
      ['He is killed by Vikings', 'Indulf’s name isn’t Gaelic, but probably from the Norse Hildulf. His father had made friends of the Vikings, and may have married into them. That didn’t save him. He was killed in 962, it’s said by a Viking raiding party on the coast at Cullen.'],
    ],
    fits: 'The language of Lothian grew into Scots, and in time pushed Gaelic back into the Highlands. So the taking of Edinburgh changed the kings as much as the land. Indulf’s death began a long feud between his family and the sons of Malcolm I.',
    family: 'Son of Constantine II', died: '962, perhaps killed by Vikings at Cullen', know: ['Edinburgh wasn’t the capital until about 500 years later.'],
  },
  dub: {
    text: 'Dub, whose name means “black”, was a son of Malcolm I. He was king for about four years, and his murder became a ghost story.',
    stories: [
      ['He fights his cousin for the throne', 'Cuilén, son of Indulf, thought that he should be king. Dub beat him in battle in 965, but Cuilén pushed him out soon after.'],
      ['The sun goes dark after his murder', 'In 966 or 967 Dub was murdered at Forres, in Moray. They say that his killers hid the body under the bridge at Kinloss, and the sun refused to shine until it was found. There really was an eclipse on 20 July 966. A great carved pillar near there, Sueno’s Stone, may show his last battle, with a row of cut-off heads and a head under an arch.'],
    ],
    fits: 'Shakespeare got his story for Macbeth from a book that told of Dub’s murder, by a castle’s captain and his wife, on a guest who was asleep. He borrowed it for the murder of King Duncan. Cuilén took the throne, and then Dub’s brother, Kenneth II.',
    family: 'Son of Malcolm I', died: '967, Forres', 
  },
  cuilen: {
    text: 'Cuilén, son of Indulf, took the throne from Dub in about 966. His name means “puppy”, or “whelp”.',
    stories: [
      ['He is burned to death in a hall', 'Cuilén held on to the throne for some four years. In 971 he was killed by the Britons of Strathclyde. The story is that he had carried off the daughter of Rhydderch, a prince there. Rhydderch caught up with Cuilén and his brother in a hall in Lothian, set fire to it, and killed them both.'],
    ],
    fits: 'Strathclyde still had its own kings, even though England had given it to the Scots. It took another 50 years or so to become part of Scotland for good. The crown swung back to the other branch of the family, and Kenneth II, Dub’s brother. Cuilén’s son Constantine waited for his chance.',
    family: 'Son of Indulf', died: '971, perhaps in Lothian', 
  },
  'kenneth-2': {
    text: 'Kenneth II, a son of Malcolm I, was king for 24 years. He gained land and tried to keep the crown for his own son, and paid for it with his life.',
    stories: [
      ['He promises to be loyal to the English king', 'In 973 King Edgar of England was at Chester, with a fleet. Six or eight kings from round Britain came to promise to be loyal to him, and Kenneth was one. They’re said to have rowed him along the River Dee while he steered. In return Edgar seems to have let Kenneth have Lothian, or part of it.'],
      ['He wants his own son to be king', 'The crown was supposed to go back and forth between branches of the family. Kenneth wanted his son Malcolm to have it, and killed one of Cuilén’s family.'],
      ['The legend of how he was killed', 'Kenneth was killed at Fettercairn in 995. In the legend a noblewoman called Finella, whose son he’d put to death, showed him a statue holding a golden apple. When he took it, hidden crossbows shot him.'],
    ],
    fits: 'Kenneth’s idea, that the crown should go from father to son, took about a century to win. Constantine III, from the other branch, came straight after him. His son did become king in the end, as Malcolm II, after killing two more relations.',
    family: 'Brother of Dub', died: '995, Fettercairn', 
  },
  'constantine-3': {
    text: 'Constantine III, son of Cuilén, became king when Kenneth II was murdered in 995. He lasted 18 months, and was the last of his branch of the family.',
    stories: [
      ['He is killed after 18 months', 'Constantine may well have had a hand in the murder of Kenneth. He was killed in 997, in a fight where the River Almond meets the Tay, near Perth. His killer was his cousin, Kenneth III, or perhaps an illegitimate son of Kenneth II. He had no children who were able to follow him.'],
    ],
    fits: 'Since 900 the crown had moved between the descendants of the two sons of Kenneth MacAlpin, Constantine I and Áed. With this Constantine, Áed’s side was finished. Now the descendants of Malcolm I fought it out among themselves: Kenneth III was Dub’s son, and Malcolm II was his cousin. No Scottish king has been called Constantine since.',
    family: 'Son of Cuilén', died: '997, perhaps near the River Almond', 
  },
  'kenneth-3': {
    text: 'Kenneth III, son of Dub, was king for eight years from 997. He was killed by his cousin, and his granddaughter was the real Lady Macbeth.',
    stories: [
      ['His cousin kills him in battle', 'Kenneth may have shared the throne with his son, Giric. In 1005 his cousin Malcolm, son of Kenneth II, came for them. He killed them both in battle at Monzievaird, near Crieff. In the next few years he hunted down most of the others in the family.'],
      ['His granddaughter marries Macbeth', 'One who lived was Gruoch, Kenneth’s granddaughter. In 1033 Malcolm had a close male relation of hers killed too. She married first the ruler of Moray, and then Macbeth.'],
    ],
    fits: 'Kenneth was the last king of Scots to get the job under the old custom of taking turns. When Macbeth killed Malcolm’s grandson Duncan in 1040, he and Gruoch may have felt that they were only taking back what was hers. Her son Lulach was king too, for a few months.',
    family: 'Son of Dub', died: '1005, Monzievaird', know: ['He was nicknamed “the Brown”.'],
  },
  'malcolm-2': {
    text: 'Malcolm II, son of Kenneth II, was king for nearly 30 years. He fixed Scotland’s border on the River Tweed, and killed most of his relations.',
    stories: [
      ['He wins the land south of Edinburgh', 'In 1006 Malcolm attacked Durham, and was badly beaten. The heads of his men were put on the walls, and local women were paid a cow each to wash them and comb their hair. About 12 years later he tried again. At Carham, on the Tweed, he and the king of Strathclyde beat the Northumbrians. After that Lothian was Scottish for good.'],
      ['He promises to be loyal to King Cnut', 'In 1031 King Cnut, who ruled England, Denmark and Norway, came north with an army. Malcolm had to promise to be loyal to him, and took no notice once he had gone. Another of the chiefs who did the same was Macbeth, ruler of Moray.'],
    ],
    fits: 'Malcolm had only daughters. He wanted the elder one’s son, Duncan, to be king, and killed anybody with a better claim. It worked, and Duncan took over peacefully in 1034. With Malcolm the male line of Kenneth MacAlpin, the House of Alpin, came to an end. The feud he left behind is the background to Shakespeare’s Macbeth.',
    family: 'Son of Kenneth II', died: '25 November 1034, Glamis', 
    remember: 'He was the last of the House of Alpin.',
  },
  'duncan-1': {
    text: 'Duncan I was the grandson of Malcolm II. In Shakespeare’s play he’s a kind old king whom Macbeth murders in his bed. The real one was young, unlucky in war, and killed in battle.',
    stories: [
      ['He inherits the crown through his mother', 'Duncan got the throne through his mother, which had hardly ever happened before. Macbeth, who ruled Moray and led armies for him, was a cousin, and had a claim of his own.'],
      ['He is killed by Macbeth', 'In 1039 Duncan marched on Durham, and lost most of his foot soldiers. The heads went up on poles in the market place. The next year he took an army into Moray. Macbeth met him near Elgin on 14 August 1040, and he was killed.'],
    ],
    fits: 'Duncan’s two small sons, Malcolm and Donald, were taken away to safety. Macbeth was king for 17 years before Malcolm came back and killed him. All the kings and queens of Scots after that, apart from Lulach, were descended from Duncan.',
    family: 'Grandson of Malcolm II', died: '14 August 1040, near Elgin', know: ['His nickname was “the Sick”, or “the Diseased”.'],
  },
  macbeth: {
    text: 'Macbeth was a real king of Scotland, and quite a good one. Shakespeare turned him into a murderer driven mad by guilt.',
    stories: [
      ['How he became king', 'Macbeth’s father had been killed by his own nephews when he was young. One of them, Gille Coemgáin, was burned to death with 50 of his men in 1032, perhaps by Macbeth, who then married his widow, Gruoch. She was the granddaughter of a king. In 1040 he beat and killed Duncan I in battle, and took the crown.'],
      ['He goes on a journey to Rome', 'Macbeth ruled for 17 years. In 1050 he went to Rome, and is said to have scattered money to the poor as if he were sowing seed. No king could have gone away for months unless things were peaceful at home. He also took in Norman knights who had been thrown out of England.'],
      ['He is killed by Duncan’s son Malcolm', 'Duncan’s son Malcolm had grown up in exile. In 1054 the Earl of Northumbria, Siward, came north with an English army and beat Macbeth near Dunsinane. Three years later Malcolm killed him at Lumphanan, west of Aberdeen.'],
    ],
    fits: 'Macbeth was the last great king from the Gaelic north. Shakespeare wrote his play around 1606 for James VI and I, whose family were said to be descended from Banquo, a character in the play. So Banquo had to be good and Macbeth bad. Lulach, Gruoch’s son, followed him for a few months.',
    family: 'Ruler of Moray, perhaps a grandson of Malcolm II', died: '15 August 1057, Lumphanan', married: 'Gruoch, granddaughter of Kenneth III',
  },
  lulach: {
    text: 'Lulach was Macbeth’s stepson, and king for only seven months.',
    stories: [
      ['He is crowned, and killed seven months later', 'Lulach’s mother was Gruoch, the real Lady Macbeth, and his father was her first husband, whom Macbeth may have burned to death. When Macbeth was killed in August 1057, his supporters took Lulach to Scone and crowned him. Malcolm, son of the murdered Duncan, caught him by a trick at Essie, in Strathbogie, and killed him the next March.'],
    ],
    fits: 'Later writers called Lulach the Simple, but they were on the winning side. His son and grandson carried on ruling Moray, and rose against the kings of Scots until 1130, when the grandson was killed. Malcolm III and his family held the throne for more than two centuries.',
    family: 'Son of Macbeth’s wife, Gruoch', died: '17 March 1058, Essie, Strathbogie', know: ['He’s the first Scottish king whose coronation we have details of, at Scone.'],
  },
  'malcolm-3': {
    text: 'Malcolm III, known as Canmore, was the son of Duncan I. He killed Macbeth to win the crown, and married a saint.',
    stories: [
      ['He kills Macbeth and Lulach', 'Malcolm spent his youth in exile, probably in England, while Macbeth ruled. By 1058 he had killed both Macbeth and his stepson, Lulach. Canmore is Gaelic for “big head”, or “great chief”.'],
      ['He marries Margaret, who became a saint', 'In 1066 the Normans conquered England, and an English princess, Margaret, fled with her family. Their ship was blown to Scotland. Malcolm couldn’t read, but had her holy books bound in gold and jewels for her. She fed orphans every morning, washed the feet of the poor, and brought English priests and manners to the court. She was made a saint in 1250.'],
      ['He raids England five times', 'Malcolm took in people escaping from the Normans, and raided England five times. William the Conqueror came north in 1072 and made him kneel. On the last raid, in 1093, he was ambushed at Alnwick and killed, with his eldest son by Margaret. She was already ill, and died three days after she was told.'],
    ],
    fits: 'Under Malcolm and Margaret the kings of Scots began to look south. The Gaelic lords didn’t like it, and when he died they chose his brother, Donald. But three of his and Margaret’s sons became king, and their daughter Matilda married Henry I of England.',
    family: 'Son of Duncan I', born: 'About 1031', died: '13 November 1093, Alnwick', married: 'Ingibiorg of Orkney, then Margaret of Wessex',
    know: ['St Margaret’s Chapel is the oldest building in Edinburgh. Their son David built it.'],
  },
  'donald-3': {
    text: 'Donald III, known as Donald Bán, or Donald the Fair, was the brother of Malcolm III. He was about 60 when he became king, in 1093.',
    stories: [
      ['He drives out the English', 'Donald had lived in the Hebrides or Ireland since their father, Duncan I, was killed more than 50 years before. When Malcolm died, the Scottish lords chose him by the old custom, brother before son. They drove out all the English people that Malcolm and his wife Margaret had brought to court. Their younger sons fled to England.'],
      ['His nephew takes the throne', 'Malcolm had an older son, Duncan, from his first marriage, who had lived among the Normans since he was a boy. In 1094 he came north with an army lent by William Rufus, King of England, and pushed Donald out.'],
    ],
    fits: 'Donald’s reign was the last stand of the old Gaelic way of doing things. He wasn’t finished yet: before the year was out Duncan was dead, and Donald was king again. In Shakespeare’s Macbeth he’s the young prince Donalbain, who runs away to Ireland.',
    family: 'Brother of Malcolm III', born: 'About 1033', died: '1099, Rescobie', 
  },
  'duncan-2': {
    text: 'Duncan II was the eldest son of Malcolm III. He took the throne in 1094 with an English army, and was murdered within a few months.',
    stories: [
      ['He grows up as a hostage in England', 'When William the Conqueror marched into Scotland in 1072, Malcolm had to hand over Duncan as a hostage, to make sure that he behaved. The boy was about 12. He grew up as a Norman knight, and when he was set free in 1087 he stayed.'],
      ['He is king for half a year', 'Duncan’s uncle Donald had taken the throne when Malcolm died. William Rufus, the new English king, lent Duncan an army to take it from him. But the Scots hated his foreign soldiers, rose up and killed many, and let Duncan stay only if he sent the rest home. Without them he was soon ambushed and killed.'],
    ],
    fits: 'Donald came back, with one of Duncan’s half-brothers, Edmund, on his side. But England had learned that it could put a king on the Scottish throne. Three years later it did it again with another half-brother, Edgar, and that time it worked.',
    family: 'Son of Malcolm III and Ingibiorg', born: 'About 1060', died: '12 November 1094, Mondynes', married: 'Ethelreda of Northumbria', know: ['A charter of his is the oldest Scottish one to survive.'],
  },
  'donald-3-again': {
    text: 'Donald III got the throne back in November 1094, when his nephew Duncan II was murdered. He kept it for three years.',
    stories: [
      ['He shares the kingdom with a nephew', 'Donald was in his sixties and had no son. He seems to have shared the kingdom with Edmund, one of the sons of Malcolm III and St Margaret, who had turned against his own brothers and helped to kill Duncan.'],
      ['He is blinded and locked up', 'Another of the brothers, Edgar, came north in 1097 with an English army, and won. Donald was blinded and shut up, and died two years or so later. Edmund was sent to be a monk in Somerset. He’s said to have asked to be buried in chains, because he was sorry for what he’d done.'],
    ],
    fits: 'From now on the crown went from father to son or brother to brother, as in England and France, and the kings spoke French and had Norman friends. Donald is said to be the last king buried on the holy island of Iona, where the early ones lie. The next were buried at Dunfermline, Margaret’s church.',
    family: 'Uncle of Duncan II', born: 'About 1033', died: '1099, Rescobie', 
  },
  edgar: {
    text: 'Edgar was the fourth son of Malcolm III and St Margaret. William Rufus of England put him on the throne in 1097, and he had a quiet ten years.',
    stories: [
      ['The English king puts him on the throne', 'Edgar called himself king “by the gift of King William, my lord”, as well as by right. He was the first of three brothers to be king, one after another, and they all stayed friends with England. Their sister Matilda married its next king, Henry I.'],
      ['Norway’s king claims the western islands', 'In 1098 Magnus Barefoot, King of Norway, came with a fleet. Edgar agreed that he could have all the islands in the west that he could sail round. Magnus is said to have sat at the helm of his ship while his men dragged it across the narrow neck of land at Tarbert, and so claimed Kintyre as well.'],
    ],
    fits: 'The Hebrides stayed Norwegian until 1266. Edgar never married, and died at Edinburgh Castle in 1107, the first king to live there much. He left most of the country to his brother Alexander, and the south to the youngest, David.',
    know: ['He’s said to have given the king of Munster, in Ireland, a camel.'],
    family: 'Son of Malcolm III and St Margaret', born: 'About 1074', died: '8 January 1107, Edinburgh',
  },
  'alexander-1': {
    text: 'Alexander I, called the Fierce, was the second of the three sons of St Margaret to be king in a row. He ruled from 1107 to 1124.',
    stories: [
      ['Why he was called the Fierce', 'Alexander was a religious man who washed the feet of the poor, like his mother. He got his nickname when men from the north attacked him at a feast. He chased them all the way to the Moray Firth and killed them.'],
      ['He has to share the kingdom with his brother', 'Alexander’s brother Edgar had left the south of the country to David, the youngest. Alexander didn’t want to hand it over, until David threatened to bring in the English. He himself married Sybilla, an illegitimate daughter of Henry I of England, and fought for him in Wales.'],
      ['A hermit saves him from a storm', 'In 1123 a storm drove his boat on to Inchcolm, in the Firth of Forth. A hermit lived there on milk and shellfish, and shared them with him for three days. Alexander founded an abbey there to say thank you. It’s one of the best kept in Scotland.'],
    ],
    fits: 'Alexander wanted a Scottish church that didn’t answer to York or Canterbury, and argued about it all his life. He had no legitimate children, so David got everything, and turned out to be the greatest of the three.',
    family: 'Brother of Edgar', born: 'About 1078', died: 'April 1124, Stirling', married: 'Sybilla, daughter of Henry I of England', 
  },
  'david-1': {
    text: 'David I was the youngest son of Malcolm III and St Margaret. He changed Scotland more than almost any other king.',
    stories: [
      ['He grows up at the English court', 'When his father was killed, in 1093, David was about nine, and went to live at the English court. His sister married Henry I, who gave him a rich English wife, Maud, and her lands. He was 40 when he became king, and more used to being a great Norman lord.'],
      ['He founds towns and abbeys', 'David gave land to Norman friends, among them the Bruces and the Stewarts, who built castles and owed him soldiers. He founded the first towns with rights to trade, such as Edinburgh, Stirling and Perth, and made the first Scottish coins. He started great abbeys at Melrose, Jedburgh, Kelso and Holyrood. A later king grumbled that he was “a sore saint for the crown”, because of what they had cost.'],
      ['He loses the Battle of the Standard', 'When Henry I died, his daughter Matilda and nephew Stephen fought over England. David was Matilda’s uncle, and invaded for her. He was beaten in Yorkshire in 1138, but kept Cumbria and Northumberland, and died at Carlisle.'],
    ],
    fits: 'David made Scotland a kingdom like others in Europe, and brought in two of the families that would later rule it. His only son died before him, so in 1153 he left it to a grandson of 12, Malcolm IV.',
    family: 'Brother of Alexander I', born: 'About 1084', died: '24 May 1153, Carlisle', married: 'Maud, Countess of Huntingdon',
    know: ['Holyrood is said to be where he saw a stag with a shining cross between its antlers.'],
  },
  'malcolm-4': {
    text: 'Malcolm IV was the grandson of David I. He became king at 12, and died at 24.',
    stories: [
      ['He has to give land back to England', 'Henry II of England had promised David that the north of England would always stay Scottish. In 1157 he told young Malcolm to hand it back, and Malcolm had no choice. He seems to have admired Henry, and went to fight for him in France, so as to be made a knight. Six Scottish earls were so angry that they tried to catch him at Perth when he came home.'],
      ['Somerled attacks from the west', 'The west coast belonged to Somerled, half Gael and half Norse, from whom the Macdonalds and MacDougalls come. In 1164 he sailed up the Clyde with 160 ships to attack Renfrew, and was killed.'],
    ],
    fits: 'Malcolm was pious, never married, and was later called the Maiden. He was often ill, perhaps with a bone disease. He was the last king of Scots with a Gaelic name whom Gaelic poets mourned as one of their own. His brother William, who was nothing like him, wanted Northumberland back, and it got him into deep trouble.',
    family: 'Grandson of David I', born: '1141', died: '9 December 1165, Jedburgh', 
  },
  'william-1': {
    text: 'William I, later called the Lion, was king for almost 49 years, the longest reign in Scotland before the crowns were joined. He was the brother of Malcolm IV.',
    stories: [
      ['He is captured in the fog', 'William could never forget that Northumberland had been taken from his family. In 1174 he joined a rebellion against Henry II of England. He was outside Alnwick in thick fog, with only a few men, when English knights rode out of it. He charged them, his horse was killed, and he was captured. He was led to Henry with his feet tied under a horse.'],
      ['Scotland loses its independence for 15 years', 'To be let go he had to accept Henry as lord over Scotland, and let English soldiers into his castles. For 15 years it wasn’t really independent. Then Richard the Lionheart needed money for his crusade, and in 1189 sold it all back for 10,000 marks.'],
    ],
    fits: 'That is why Scots could always say that they’d been set free by an English king, when Edward I came a century later and claimed to be their lord. William’s nickname probably comes from the red lion on his banner, which is still the royal flag of Scotland. His son, Alexander II, settled the border.',
    family: 'Brother of Malcolm IV', born: 'About 1142', died: '4 December 1214, Stirling', married: 'Ermengarde de Beaumont', know: ['He founded Arbroath Abbey, and is buried there.'],
  },
  'alexander-2': {
    text: 'Alexander II, the son of William the Lion, agreed with England where the border between the two countries should be. It has hardly moved since.',
    stories: [
      ['He marches the length of England', 'Alexander was 16 when he became king. The English barons were fighting King John, and he joined them. John called him “the little red fox cub” and burned Berwick. In 1216 Alexander marched the whole length of England to Dover, to meet the French prince whom the barons wanted as king. No other Scottish king with an army ever got so far.'],
      ['He agrees where the border should be', 'Alexander made peace with John’s son, Henry III, and married his sister Joan. In 1237 they signed the Treaty of York. Alexander gave up the north of England for good, and got some estates in return.'],
      ['He tries to win the Hebrides', 'Alexander then turned west. The Hebrides belonged to Norway. He offered to buy them, was refused, and set out with a fleet. In 1249 he fell ill and died on Kerrera, an island by Oban. He’s said to have dreamed that St Columba told him to go home.'],
    ],
    fits: 'Alexander left peace in the south and an unfinished job in the west, and a son of seven, Alexander III, who finished it.',
    family: 'Son of William I', born: '24 August 1198, Haddington', died: '8 July 1249, Kerrera', married: 'Joan of England, then Marie de Coucy', 
  },
  'alexander-3': {
    text: 'Alexander III was the last of the old line of Scottish kings. His reign was remembered as a golden age, because of what came after it.',
    stories: [
      ['He wins the Hebrides from Norway', 'Alexander was king at seven, and married at ten to Margaret, daughter of Henry III of England. When he grew up he set out to get the Hebrides from Norway. The old king, Haakon, came with a huge fleet in 1263. Alexander kept him talking until the autumn storms, which drove some of his ships ashore at Largs, on the Clyde. The Scots fought them on the beach. Haakon died in Orkney on the way home, and in 1266 his son sold the islands.'],
      ['His wife and children die', 'Then his wife died, and in a few years all three of his children. The only one left was a baby granddaughter in Norway. He married again, to a young French woman, Yolande.'],
      ['He falls from his horse in a storm', 'On 19 March 1286 he dined late in Edinburgh, and wanted to get home to her in Fife. It was dark, and blowing a storm. Everyone begged him to stay. He was found on the beach at Kinghorn the next morning with his neck broken.'],
    ],
    fits: 'One misstep by a horse led to 30 years of war. The baby, Margaret, died on her way to Scotland. Edward I of England was asked to choose a king from 13 claimants, and tried to take the country for himself.',
    family: 'Son of Alexander II', born: '4 September 1241, Roxburgh', died: '19 March 1286, Kinghorn', married: 'Margaret of England, then Yolande de Dreux', 
  },
  margaret: {
    text: 'Margaret, the Maid of Norway, was the granddaughter of Alexander III. She was three when she became Queen of Scots, and died before she ever got there.',
    stories: [
      ['A small child in Norway becomes queen', 'Margaret’s mother was Alexander’s daughter, who had married King Eric of Norway and died when she was born. When Alexander fell from his horse in 1286, she was the only one of his family left. Six guardians ran Scotland for her.'],
      ['A plan to marry her to an English prince', 'Edward I of England wanted her to marry his son, another Edward, who was five. The Scots agreed, as long as Scotland stayed a separate country. If it had happened, the two crowns might have been joined 300 years earlier than they were.'],
      ['She dies on the journey', 'In September 1290 she sailed from Bergen. She fell ill on the way, and died in Orkney at the age of seven, in the arms of a bishop.'],
    ],
    fits: 'Thirteen people now said that they should be king. The Scots asked Edward to decide, and he made them all agree first that he was their overlord. The two best claims were those of John Balliol and Robert Bruce, grandfather of the famous Robert the Bruce.',
    family: 'Granddaughter of Alexander III', born: '1283, Norway', died: 'September 1290, Orkney', know: ['A woman who claimed to be her was burned in Norway in 1301.'],
  },
  'john-balliol': {
    text: 'John Balliol was chosen as King of Scots by Edward I of England, who then humiliated him. He lasted four years.',
    stories: [
      ['Edward I of England chooses a king for Scotland', 'After Margaret, the Maid of Norway, died, 13 men claimed the throne. A court of 104 people sat for over a year. The two strongest were descended from a brother of William the Lion: John through the eldest daughter, and Robert Bruce, grandfather of the famous one, through the second. In 1292 Edward chose John, and by the rules he was right.'],
      ['Edward humiliates him and takes the country', 'Edward made John come to London to answer complaints like any other lord, and told him to send soldiers to fight the French. In 1295 the Scots made a treaty with France instead, the start of the Auld Alliance. Edward marched north, killed thousands in the town of Berwick, and won at Dunbar. He had the royal arms ripped off John’s coat. The Scots called him Toom Tabard, “empty coat”.'],
      ['England takes the Stone of Scone', 'Edward took the Stone of Scone, on which kings of Scots were crowned, and put it in Westminster Abbey. It wasn’t given back until 1996.'],
    ],
    fits: 'John ended his days on his family’s lands in France. The next year William Wallace rose up in his name. After Wallace came Robert the Bruce, grandson of the man who had lost to John, and he wanted the crown for himself. John’s son Edward tried to take the throne back in the 1330s.',
    family: 'Great-great-great-grandson of David I', born: 'About 1249', died: 'Late 1314, Picardy, France', married: 'Isabella de Warenne', know: ['His mother founded Balliol College, Oxford, along with his father.'],
  },
  'robert-1': {
    text: 'Robert the Bruce won back Scotland’s independence from England, after starting as an outlaw with a murder on his hands. He was king from 1306 to 1329.',
    stories: [
      ['He murders his rival in a church', 'Edward I had conquered Scotland, and in 1305 executed the rebel leader, William Wallace. Bruce, whose grandfather had claimed the throne, had changed sides more than once. In February 1306 he met his great rival, John Comyn, in a church in Dumfries. They quarrelled, and he stabbed him in front of the altar. There was no way back. Six weeks later he was crowned.'],
      ['He hides from the English', 'Robert was beaten twice, and three of his brothers were executed. His sister was hung from a castle wall in a cage. He hid in caves and islands. In the story he watched a spider try again and again to fix its thread, and took heart. He came back in 1307, the year that Edward I died, and won the country castle by castle.'],
      ['He wins the Battle of Bannockburn', 'In June 1314 he beat a much larger army under Edward II near Stirling. It still took 14 more years, and a letter to the Pope, the Declaration of Arbroath, before England accepted that Scotland was free.'],
    ],
    fits: 'Robert died a year after England made peace. He had wanted to go on a crusade, so his friend James Douglas carried his heart towards the Holy Land, and was killed in Spain. It’s now buried at Melrose. His son was David II, aged five. Through his daughter Marjorie, all the Stewart kings come from him.',
    family: 'Great-great-great-great-grandson of David I', born: '11 July 1274, probably at Turnberry', died: '7 June 1329, Cardross', married: 'Isabella of Mar, then Elizabeth de Burgh',
  },
  'david-2': {
    text: 'David II was the son of Robert the Bruce, and king at five. Nearly half of his long reign was spent in France or in an English prison.',
    stories: [
      ['The English drive him out', 'David had been married at four to Joan, sister of Edward III of England, to seal the peace. Edward broke it. He backed Edward Balliol, whose father had lost the throne to Edward I, and together they crushed the Scots at Halidon Hill in 1333. David was sent to France for safety, and stayed for seven years.'],
      ['He is captured in England', 'In 1346 the English beat the French at Crécy, and France asked its old friend for help. David invaded England, and lost near Durham. In one story he hid under a bridge and was given away by his reflection. He had two arrow wounds in his face, and still knocked out two teeth of the man who caught him.'],
      ['Scotland has to pay for his freedom', 'David was held for 11 years, and quite enjoyed Edward’s court. The price for him was 100,000 marks, ten years of taxes. He tried to get out of paying by making one of Edward’s sons his heir, and the Scots wouldn’t have it.'],
    ],
    fits: 'David was a strong king when he was at home, but he had no children. The Bruce family ended with him in 1371, after two kings. The crown went to his nephew Robert Stewart, who was older than he was and had run the country while he was away.',
    family: 'Son of Robert I', born: '5 March 1324, Dunfermline', died: '22 February 1371, Edinburgh', married: 'Joan of England, then Margaret Drummond', know: ['He was the first king of Scots to be anointed at his coronation.'],
  },
  'robert-2': {
    text: 'Robert II was the first of the Stewart kings, a family that ruled for more than 300 years. He was a grandson of Robert the Bruce, and 55 when he got the crown.',
    stories: [
      ['Where the name Stewart came from', 'Robert’s family had been High Stewards of Scotland, looking after the king’s household, since the time of David I, and the job became their name. His mother was Marjorie, Bruce’s daughter. She’s said to have been thrown from her horse when she was pregnant, and died as he was born. He was once named as heir, and then had to wait for 50 years, because Bruce had a son after all.'],
      ['He lets others rule for him', 'Robert had been brave when he was young, and had looked after the country while his uncle, David II, was a prisoner. As king he let the great lords do as they liked. From 1384 his sons ran things for him. In 1388 the Scots beat the English at Otterburn, under an earl who was killed there.'],
    ],
    fits: 'Robert had at least 21 children, some of them born before he was properly married to their mother. So for generations there were cousins who thought that they had a better right to the throne. His eldest son followed him, as Robert III. The last Stewart to rule was Queen Anne, who died in 1714.',
    family: 'Grandson of Robert I, through his daughter Marjorie', born: '2 March 1316, Paisley', died: '19 April 1390, Dundonald', married: 'Elizabeth Mure, then Euphemia de Ross', 
  },
  'robert-3': {
    text: 'Robert III, son of Robert II, called himself “the worst of kings”. He was gentle and ill, and his own brother had all the power.',
    stories: [
      ['Why he changed his name', 'Robert was really called John, but kings called John had done badly, in England and France as well as Scotland, so he became Robert. Two years before that, a horse had kicked him, and he was lame for the rest of his life. His brother, the Duke of Albany, ruled in his place.'],
      ['Two clans fight in front of him', 'In 1396 two Highland clans were allowed to settle their quarrel in front of him, with 30 men on each side, in a park in Perth. About 12 of the 60 lived.'],
      ['What happened to his two sons', 'Robert’s elder son, David, was arrested by Albany in 1402 and died in prison at Falkland. People said that he had been starved. To save the younger one, James, who was 11, he put him on a ship for France. Pirates caught it and gave the boy to the king of England.'],
    ],
    fits: 'The news killed him, in April 1406. He asked for his gravestone to say: “Here lies the worst of kings and the most wretched of men.” James I was king now, but a prisoner. Albany ruled for another 14 years, and was in no hurry to get him back.',
    family: 'Son of Robert II', born: 'About 1337', died: '4 April 1406, Rothesay', married: 'Anabella Drummond', 
  },
  'james-1': {
    text: 'James I spent the first 18 years of his reign as a prisoner in England. When he came home he ruled so hard that his nobles murdered him.',
    stories: [
      ['He is a prisoner in England for 18 years', 'English pirates caught him in 1406, when he was 11, on his way to France. His father, Robert III, died soon after he heard the news. Henry IV and Henry V brought him up well, and took him to war in France. From a window he saw Joan Beaufort, a cousin of the king, walking in a garden. He married her, and wrote a long poem about it, The Kingis Quair.'],
      ['He takes revenge on his cousins', 'In 1424 he was let go for £40,000. He soon had the family of the Duke of Albany, who had left him there for years, beheaded at Stirling. He took lands from the great lords, made laws about everything, and locked up 50 Highland chiefs whom he had invited to a parliament.'],
      ['He is murdered in a sewer', 'In February 1437 he was staying in Perth. A band of men led by Sir Robert Graham broke in at night. James tore up the floorboards and jumped into a sewer. Days before, he’d had the end blocked, because his tennis balls kept rolling into it. They stabbed him 16 times.'],
    ],
    fits: 'Joan had been wounded, but got away. She had the killers tortured to death, and their son crowned, aged six, as James II. Every Scottish king or queen for the next 150 years came to the throne as a child or in their teens.',
    family: 'Son of Robert III', born: '1394, Dunfermline', died: '21 February 1437, Perth', married: 'Joan Beaufort', know: ['A lady-in-waiting, Catherine Douglas, is said to have barred the door with her arm.'],
  },
  'james-2': {
    text: 'James II became king at six, after his father was murdered. He had a red birthmark on his face, and a temper to match.',
    stories: [
      ['Two boys are killed at a dinner', 'While he was a boy other men fought to control him. The strongest family was the Black Douglases. In 1440, when James was ten, the young Earl of Douglas, who was about 16, and his brother were asked to dinner at Edinburgh Castle. In the story a black bull’s head was put on the table, the sign of death. They were dragged out and beheaded, though James begged for them.'],
      ['He stabs the Earl of Douglas', 'By 1452 another Earl of Douglas had made a pact with two more lords. James invited him to Stirling, with a promise that he’d be safe, and told him to break it. He wouldn’t. James stabbed him in the neck, and his men finished it and threw the body out of the window. In three years he had destroyed the whole family.'],
      ['He is killed by his own cannon', 'James loved cannon. The giant Mons Meg, a wedding present, is still at Edinburgh Castle. In August 1460 he was taking Roxburgh Castle from the English, and stood too close to one of his guns. It burst, and killed him. He was 29.'],
    ],
    fits: 'James’s widow, Mary of Guelders, went on with the siege and won. James had made the king stronger than any lord. But his son, James III, was only about eight, and didn’t have his father’s touch.',
    know: ['He banned football and golf in 1457, because men were meant to be practising archery. It’s the first time that golf is mentioned.'],
    family: 'Son of James I', born: '16 October 1430, Holyrood', died: '3 August 1460, Roxburgh', married: 'Mary of Guelders',
  },
  'james-3': {
    text: 'James III, who was king from the age of about eight, gained Orkney and Shetland for Scotland. He was killed in a rebellion led by his own son.',
    stories: [
      ['Scotland gets Orkney and Shetland', 'In 1469 he married Margaret of Denmark. Her father, King Christian, had promised a fortune with her and hadn’t got it. So he pawned Orkney and then Shetland, which had been Norse for 600 years, and never bought them back. Scotland was now as big as it has ever been.'],
      ['The nobles hang his friends', 'James liked music, building and rare coins, and kept money in a black box. He gave power to men the nobles looked down on, one of them a mason. In 1482, on the way to fight the English, they hanged some of them from Lauder Bridge and locked James up. His own brother, the Duke of Albany, tried to take his place. Berwick was lost to England for good.'],
      ['He is killed fighting rebels who have his son', 'James got free, but learned nothing. In 1488 the rebels had his son, aged 15, with them. They met near Bannockburn. He lost, fell from his horse, and was killed. In the legend he asked for a priest, and a man said that he was one, bent down and stabbed him.'],
    ],
    fits: 'James’s son became James IV, and never forgave himself. He wore an iron chain under his clothes, and added a link each year. He turned out to be everything that his father hadn’t been.',
    family: 'Son of James II', born: '1451 or 1452', died: '11 June 1488, near Stirling', married: 'Margaret of Denmark', 
  },
  'james-4': {
    text: 'James IV was the most able and best loved of the Stewart kings. His marriage joined the royal families of Scotland and England, and then he was killed invading England.',
    stories: [
      ['A king who loved learning and inventions', 'James spoke at least six languages, and was the last king of Scots to know Gaelic. He pulled teeth, tried to make gold, and paid for a man who jumped off Stirling Castle with wings made of feathers. Scotland got its first printing press and its third university. He built the Great Michael, then the biggest warship in Europe.'],
      ['He marries Henry VIII’s sister', 'In 1503 he married Margaret Tudor, the 13-year-old daughter of Henry VII of England. They signed a Treaty of Perpetual Peace. It lasted ten years.'],
      ['He is killed at the Battle of Flodden', 'In 1513 Margaret’s brother Henry VIII attacked France, Scotland’s old ally. James crossed the border with a huge army to draw him away. On 9 September, at Flodden in Northumberland, his men’s long spears were useless on the steep, wet hill. He led a charge himself, and died with about 10,000 of his people.'],
    ],
    fits: 'James was the last king in Britain to die in battle. His son, James V, was a baby. But because of that wedding, his great-grandson, James VI, became King of England too when the Tudors ran out of children, 100 years later.',
    family: 'Son of James III', born: '17 March 1473, Stirling', died: '9 September 1513, Flodden', married: 'Margaret Tudor', 
  },
  'james-5': {
    text: 'James V was the son of James IV, and king before he was two. He’s best known as the father of Mary, Queen of Scots.',
    stories: [
      ['His stepfather keeps him prisoner', 'James’s mother, Margaret Tudor, married again, to the Earl of Angus, a Douglas. For more than two years Angus kept James as a prisoner. In 1528, when he was 16, he got away, it’s said dressed as a groom, and rode to Stirling. He hated the Douglases ever after, and burned Lady Glamis, who was one of them, as a witch.'],
      ['He goes about in disguise', 'People say that James went about among poor people in disguise, and called himself the Gudeman, or tenant, of Ballengeich. He was good to them, and hard on the rich. He hanged Johnnie Armstrong, a famous border raider, with 30 or more of his men.'],
      ['He dies a week after his daughter is born', 'James’s uncle, Henry VIII, had broken with the Pope, and wanted him to do the same. James kept to the old religion, and married two French wives. In November 1542 his army was routed at Solway Moss. He took to his bed at Falkland. When he heard that his wife had had a girl, he said: “It came with a lass, it will gang with a lass.” He was dead within a week, aged 30.'],
    ],
    fits: 'James was speaking about the crown. It had come to the Stewart family through a woman, Marjorie Bruce, and he thought that they would lose it through a woman. He was wrong. It didn’t end with his daughter Mary, but with Queen Anne in 1714.',
    family: 'Son of James IV', born: '10 April 1512, Linlithgow', died: '14 December 1542, Falkland', married: 'Madeleine of France, then Mary of Guise', 
  },
  mary: {
    text: 'Mary, Queen of Scots, was queen at six days old. She had three husbands, lost her throne at 24, and was beheaded in England by order of her cousin, Elizabeth I.',
    stories: [
      ['She grows up in France and marries its king', 'Henry VIII wanted her for his son, and sent an army when he was refused. It was called the Rough Wooing. At five she was sent to France, and at 15 married its prince, Francis. He was king for only 17 months before he died. In 1561 she came home, a tall Catholic widow of 18, to a country that had turned Protestant. The preacher John Knox told her to her face what he thought of her.'],
      ['Two murders at the Scottish court', 'Mary married her cousin, Lord Darnley, who was handsome, drunken and jealous. With his friends he dragged her secretary, David Rizzio, from her supper table and stabbed him 56 times. She was six months pregnant. In February 1567 the house where Darnley was staying blew up, and he was found strangled in the garden. Three months later she married the Earl of Bothwell, whom everyone thought had done it.'],
      ['She is a prisoner in England for 19 years', 'Mary’s lords locked her up on an island in Loch Leven, and made her give up the crown to her baby son, James. She escaped, lost a battle, and fled to England. Elizabeth was afraid of her, because Catholics thought that she should be queen of England too. She kept her prisoner for 19 years. In 1586 letters were found in which Mary agreed to a plot to kill Elizabeth.'],
    ],
    fits: 'Mary went to the block in 1587 in a dress the colour of blood, and it took two or three blows. Elizabeth had no children. When she died in 1603, it was Mary’s son, James VI, who took her throne. He moved his mother’s body to Westminster Abbey, close to Elizabeth’s.',
    family: 'Daughter of James V', born: '8 December 1542, Linlithgow', died: '8 February 1587, Fotheringhay', married: 'Francis II of France, Lord Darnley, then the Earl of Bothwell',
    know: ['She was nearly six feet tall.', 'She and Elizabeth never met.'],
  },
  'james-6': {
    text: 'James VI was the son of Mary, Queen of Scots. He became King of England as well in 1603, as James I, and was the first to rule all of Britain.',
    stories: [
      ['A frightening childhood', 'James was crowned at 13 months, when his mother was forced to give up the throne. He never saw her again. Four men ruled for him, one after the other, and three of them died violently. His teacher, George Buchanan, beat him and told him that his mother was a wicked woman. At 16 he was kidnapped by nobles for ten months. He learned to be careful, and to play people against each other.'],
      ['He believes in witches', 'In 1589 he sailed to fetch his bride, Anne of Denmark, and was nearly drowned by storms. He believed that witches had raised them. At North Berwick dozens of people were tortured and tried, and he asked some of the questions himself. He wrote a book on it.'],
      ['He becomes King of England as well', 'James waited for Elizabeth I to die, and was careful not to upset her, even when she had his mother beheaded. In March 1603 a man rode from London to Edinburgh in under three days to tell him. He promised to be back every three years. He came once, in 1617.'],
    ],
    fits: 'The two countries kept separate parliaments until 1707. James brought in the King James Bible, and survived the Gunpowder Plot of 1605. He believed that kings answered only to God. His son, Charles I, believed it too, and it led to civil war in Scotland, England and Ireland, and to Charles’s death.',
    family: 'Son of Mary and Lord Darnley', born: '19 June 1566, Edinburgh Castle', died: '27 March 1625, Theobalds, Hertfordshire', married: 'Anne of Denmark', know: ['He hated tobacco and wrote a pamphlet against it.'],
    remember: 'James VI of Scotland and James I of England are the same man.',
  },
};
