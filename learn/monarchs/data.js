// The Kings and Queens learning page: what to say about each monarch in the quiz (quizzes/monarchs/data.js), by id.
//
//   len      how long they reigned
//   born, died, buried, married     (leave one out if it doesn't apply)
//   text     a short summary, in our own words
//   before   how the monarch before them was related to them, or how the crown was won
//   after    how the next monarch was related to them, or how the crown was lost
//   from, to  ids, where the crown didn't pass to or from the neighbour in the quiz's order (or, for the first of all,
//            `from` is left out and `before` names them)
//   events   key dates: [when, what]
//
// Henry VIII's wives are in wives.js, and the portraits in portraits.js. Facts are from each monarch's Wikipedia
// article, linked at the foot of their page. After a change: npm run check-learn

export const LIVES = {
  alfred: {
    len: '28 years', born: 'About 848, Wantage', died: '26 October 899, Winchester', buried: 'Winchester', married: 'Ealhswith',
    text: 'King of Wessex when Vikings had overrun most of England. He was driven into the Somerset marshes, came back to win at Edington, and built forts, ships and a stronger army. He also translated books into English so that more people could read them.',
    before: 'His brother, Æthelred I of Wessex', after: 'His son',
    events: [['871', 'Becomes king after his brother’s death'], ['878', 'Beats the Danes under Guthrum at Edington'], ['886', 'Takes London, and is seen as king of all the English not under Danish rule']],
  },
  'edward-elder': {
    len: '24 years', born: 'Mid-870s', died: '17 July 924, Farndon, Cheshire', buried: 'Winchester', married: 'Ecgwynn, Ælfflæd and Eadgifu',
    text: 'Alfred’s son. With his sister Æthelflæd, who ruled Mercia, he won back the midlands and East Anglia from the Danes. By the end he ruled all England south of the Humber.',
    before: 'His father', after: 'His son',
    events: [['902', 'His cousin Æthelwold, who also claimed the throne, is killed in battle'], ['910', 'Beats a Viking army from Northumbria at Tettenhall'], ['918', 'Æthelflæd dies, and he takes direct control of Mercia']],
  },
  athelstan: {
    len: '15 years', born: 'About 894', died: '27 October 939, Gloucester', buried: 'Malmesbury Abbey', married: 'Never married',
    text: 'Often called the first king of England. He took York from the Vikings in 927, which brought the whole country under one ruler for the first time.',
    before: 'His father', after: 'His half-brother',
    events: [['925', 'Crowned at Kingston upon Thames'], ['927', 'Takes York and becomes king of all England'], ['937', 'Beats an alliance of Scots, Vikings and Strathclyde Britons at Brunanburh']],
  },
  'edmund-1': {
    len: '6 years', born: '920 or 921', died: '26 May 946, Pucklechurch, Gloucestershire', buried: 'Glastonbury Abbey', married: 'Ælfgifu, then Æthelflæd',
    text: 'He lost the north to the Vikings almost at once, then won it back over the next five years. He was killed in a brawl at Pucklechurch, still in his mid-twenties.',
    before: 'His half-brother', after: 'His brother',
    events: [['939', 'Vikings from Dublin take York'], ['942', 'Wins back the east midlands'], ['944', 'Takes back York and rules all England again'], ['946', 'Killed at Pucklechurch']],
  },
  eadred: {
    len: '9 years', born: 'About 923', died: '23 November 955, Frome, Somerset', buried: 'Winchester', married: 'Never married',
    text: 'He spent his reign fighting for Northumbria, and won it for good in 954. He was often ill and could barely eat solid food by the end of his life.',
    before: 'His brother', after: 'His nephew',
    events: [['946', 'Crowned at Kingston upon Thames'], ['954', 'Erik Bloodaxe is driven out and Northumbria joins England']],
  },
  eadwig: {
    len: '3 years', born: '940 or 941', died: '1 October 959, aged about 19', buried: 'Winchester', married: 'Ælfgifu (annulled)',
    text: 'King at about 15. He quarrelled with powerful churchmen and sent the abbot Dunstan into exile. In 957 the kingdom was split, and he kept only the land south of the Thames.',
    before: 'His uncle', after: 'His brother',
    events: [['955', 'Becomes king'], ['956', 'Dunstan, later a saint, goes into exile'], ['957', 'His brother Edgar becomes king north of the Thames']],
  },
  edgar: {
    len: '15 years', born: '943 or 944', died: '8 July 975', buried: 'Glastonbury Abbey', married: 'Æthelflæd, Wulfthryth and Ælfthryth',
    text: 'His reign was so calm that he was called the Peaceful. He backed Dunstan’s reform of the monasteries and gave the whole country one standard coinage.',
    before: 'His brother', after: 'His son',
    events: [['959', 'Rules all England after Eadwig dies'], ['973', 'Crowned at Bath, in a service that coronations still follow'], ['973', 'Other kings of Britain meet him at Chester']],
  },
  'edward-martyr': {
    len: '2 years', born: 'About 962', died: '18 March 978, Corfe, Dorset', buried: 'Wareham, then Shaftesbury', married: 'Never married',
    text: 'A teenager whose claim was disputed by supporters of his younger half-brother Æthelred. He was killed while visiting Æthelred at Corfe, and was soon treated as a saint.',
    before: 'His father', after: 'His half-brother',
    events: [['975', 'Chosen as king over his half-brother'], ['978', 'Murdered at Corfe']],
  },
  'aethelred-2': {
    len: 'About 37 years, in two spells', born: 'About 968', died: '23 April 1016, London', buried: 'Old St Paul’s Cathedral', married: 'Ælfgifu of York, then Emma of Normandy',
    text: '“Unready” comes from an Old English word for badly advised. Danish raids grew through his reign, and he paid them to go away. In 1013 he fled to Normandy, but was asked back the next year.',
    before: 'His half-brother', after: 'Took the crown by conquest, in 1013',
    events: [['991', 'Defeat at Maldon, and the first big payment to the Danes'], ['1002', 'Orders the killing of Danes in England, the St Brice’s Day massacre'], ['1013', 'Sweyn conquers England and he flees'], ['1014', 'Returns when Sweyn dies']],
  },
  sweyn: {
    len: '5 weeks', born: 'Not known', died: '3 February 1014, Gainsborough', buried: 'Roskilde or Lund', married: 'A Polish princess, sister of Boleslaus',
    text: 'King of Denmark, and the first Danish king of England. He had raided England for years before he conquered it in 1013. He died only weeks after being accepted as king.',
    before: 'Beaten in war', to: 'aethelred-2', after: 'Came back when he died',
    events: [['986', 'Becomes king of Denmark by rebelling against his father, Harald Bluetooth'], ['Christmas 1013', 'Accepted as king of England'], ['February 1014', 'Dies at Gainsborough, his base in England']],
  },
  'edmund-2': {
    len: '7 months', born: 'About 991', died: '30 November 1016, Oxford or London', buried: 'Glastonbury Abbey', married: 'Ealdgyth',
    text: 'Son of Æthelred. His fight against Cnut earned him the name Ironside. After his defeat at Assandun they divided the country, but he died within weeks and Cnut took it all.',
    from: 'aethelred-2', before: 'His father', after: 'His rival in war',
    events: [['April 1016', 'Chosen king in London'], ['October 1016', 'Beaten by Cnut at Assandun, in Essex'], ['November 1016', 'Dies, leaving England to Cnut']],
  },
  cnut: {
    len: '18 years', born: 'About 995, Denmark', died: '12 November 1035, Shaftesbury', buried: 'Winchester', married: 'Ælfgifu of Northampton and Emma of Normandy',
    text: 'Sweyn’s son. He ruled England, Denmark and Norway together, sometimes called the North Sea Empire. In the famous story he shows his courtiers that even a king can’t hold back the tide.',
    before: 'His rival in war', after: 'His son',
    events: [['1016', 'Becomes king of all England'], ['1018', 'Becomes king of Denmark too'], ['1027', 'Goes to Rome for the emperor’s coronation'], ['1028', 'Takes Norway']],
  },
  'harold-1': {
    len: '4 years', born: 'Not known', died: '17 March 1040, Oxford', buried: 'Westminster, later St Clement Danes', married: 'Perhaps Ælfgifu',
    text: 'Cnut’s son by Ælfgifu of Northampton. At first he ruled for his half-brother Harthacnut, who was busy in Denmark, and then he took the crown himself.',
    before: 'His father', after: 'His half-brother',
    events: [['1035', 'Rules in England while Harthacnut is in Denmark'], ['1037', 'Recognised as king'], ['1040', 'Dies while Harthacnut is preparing to invade']],
  },
  harthacnut: {
    len: '2 years', born: 'About 1018', died: '8 June 1042, Lambeth', buried: 'Winchester', married: 'Never married',
    text: 'Son of Cnut and Emma of Normandy, and already king of Denmark. He was the last Dane to rule England. He brought his half-brother Edward back from exile, and Edward followed him.',
    before: 'His half-brother', after: 'His half-brother',
    events: [['1040', 'Arrives with a fleet and is made king'], ['1041', 'Invites Edward back to England'], ['1042', 'Collapses at a wedding feast and dies']],
  },
  'edward-confessor': {
    len: '23 years', born: 'About 1004, Islip, Oxfordshire', died: '5 January 1066, Westminster', buried: 'Westminster Abbey', married: 'Edith of Wessex',
    text: 'Son of Æthelred and Emma. He had lived in Normandy for some 25 years before he became king. He died without children, which set off the struggle of 1066. He was made a saint in 1161.',
    before: 'His half-brother', after: 'His wife’s brother',
    events: [['1043', 'Crowned at Winchester'], ['1045', 'Marries Edith, daughter of the powerful Earl Godwin'], ['1065', 'Westminster Abbey is consecrated, days before he dies']],
  },
  'harold-2': {
    len: '9 months', born: 'About 1022', died: '14 October 1066, near Hastings', buried: 'Waltham Abbey or Bosham (disputed)', married: 'Edith the Fair and Ealdgyth of Mercia',
    text: 'The last crowned Anglo-Saxon king. He beat a Norwegian invasion in Yorkshire, then marched his army south to face William of Normandy less than three weeks later.',
    before: 'His sister’s husband', after: 'Won the crown in battle',
    events: [['6 January 1066', 'Crowned the day after Edward dies'], ['25 September 1066', 'Beats Harald Hardrada of Norway at Stamford Bridge'], ['14 October 1066', 'Killed at the Battle of Hastings']],
  },
  'william-1': {
    len: '20 years', born: 'About 1028, Falaise, Normandy', died: '9 September 1087, Rouen', buried: 'Caen, Normandy', married: 'Matilda of Flanders',
    text: 'Duke of Normandy from the age of about seven. He said Edward the Confessor had promised him the throne. After Hastings he gave England new Norman lords, castles and cathedrals.',
    before: 'Beaten in battle', after: 'His son',
    events: [['Christmas 1066', 'Crowned at Westminster Abbey'], ['1069–70', 'Crushes revolt in the “Harrying of the North”'], ['1086', 'Domesday Book, a survey of who owns what, is made']],
  },
  'william-2': {
    len: '12 years', born: 'About 1057, Normandy', died: '2 August 1100, New Forest', buried: 'Winchester Cathedral', married: 'Never married',
    text: 'Known as Rufus, “the Red”. A good soldier who was hated by the Church for taking its money. Nobody knows whether the arrow that killed him was an accident.',
    before: 'His father', after: 'His brother',
    events: [['1088', 'Puts down a revolt in favour of his elder brother Robert'], ['1097', 'Westminster Hall is begun, and is still standing'], ['1100', 'Shot while hunting']],
  },
  'henry-1': {
    len: '35 years', born: 'About 1068, perhaps at Selby', died: '1 December 1135, Normandy', buried: 'Reading Abbey', married: 'Matilda of Scotland, then Adeliza of Louvain',
    text: 'The Conqueror’s youngest son. He was well educated, ran the country efficiently and took Normandy from his brother Robert. He named his daughter Matilda as heir, but his nephew got there first.',
    before: 'His brother', after: 'His nephew',
    events: [['1100', 'Crowned three days after William II’s death'], ['1106', 'Wins Normandy at the Battle of Tinchebray'], ['1120', 'His son William drowns in the White Ship']],
  },
  stephen: {
    len: '18 years', born: '1092 or 1096, Blois, France', died: '25 October 1154, Dover', buried: 'Faversham Abbey', married: 'Matilda of Boulogne',
    text: 'He took the crown although he had sworn to support Henry I’s daughter, the Empress Matilda. The war between them is called the Anarchy. In 1141 she held power for some months, but was never crowned.',
    before: 'His uncle', after: 'His cousin Matilda’s son',
    events: [['1135', 'Crowned within weeks of Henry I’s death'], ['1141', 'Captured at Lincoln, then exchanged for Matilda’s half-brother'], ['1153', 'Agrees that Matilda’s son Henry will follow him']],
  },
  'henry-2': {
    len: '34 years', born: '5 March 1133, Le Mans, France', died: '6 July 1189, Chinon, France', buried: 'Fontevraud Abbey, France', married: 'Eleanor of Aquitaine',
    text: 'The first Plantagenet king. With his wife’s lands he controlled England, parts of Wales and Ireland and the western half of France. His law courts laid the ground for English common law. His own sons rebelled against him.',
    before: 'His mother’s cousin', after: 'His son',
    events: [['1152', 'Marries Eleanor of Aquitaine'], ['1170', 'Thomas Becket is murdered in Canterbury Cathedral'], ['1171', 'Lands in Ireland with an army'], ['1173–74', 'Defeats a revolt by three of his sons']],
  },
  'richard-1': {
    len: '9 years', born: '8 September 1157, Oxford', died: '6 April 1199, Châlus, France', buried: 'Fontevraud Abbey, France', married: 'Berengaria of Navarre',
    text: 'The Lionheart, famous as a commander on the Third Crusade. On the way home he was held prisoner by the emperor in Germany, and England paid a huge ransom to free him.',
    before: 'His father', after: 'His brother',
    events: [['1191', 'Beats Saladin at Arsuf on the Third Crusade'], ['1192', 'Captured on the way home'], ['1194', 'Freed after a ransom is paid'], ['1199', 'Dies of a crossbow wound at a siege in France']],
  },
  john: {
    len: '17 years', born: 'Christmas 1166', died: '19 October 1216, Newark Castle', buried: 'Worcester Cathedral', married: 'Isabella of Gloucester (annulled), then Isabella of Angoulême',
    text: 'He lost Normandy and most of his family’s lands in France, fell out with the Pope and taxed his barons hard. They made him accept Magna Carta, then went to war when he backed out.',
    before: 'His brother', after: 'His son',
    events: [['1204', 'Loses Normandy to the king of France'], ['1209', 'The Pope excommunicates him'], ['1215', 'Magna Carta is agreed at Runnymede'], ['1216', 'Dies during a war with his barons']],
  },
  'henry-3': {
    len: '56 years', born: '1 October 1207, Winchester', died: '16 November 1272, Westminster', buried: 'Westminster Abbey', married: 'Eleanor of Provence',
    text: 'King at nine, in the middle of a civil war. He was devout and rebuilt Westminster Abbey in the form we see today. His barons, led by Simon de Montfort, took power from him for a year.',
    before: 'His father', after: 'His son',
    events: [['1216', 'Crowned at Gloucester, aged nine'], ['1245', 'Starts to rebuild Westminster Abbey'], ['1264', 'Captured by Simon de Montfort at Lewes'], ['1265', 'De Montfort’s parliament meets. He is killed at Evesham that summer']],
  },
  'edward-1': {
    len: '34 years', born: '17 June 1239, Westminster', died: '7 July 1307, Burgh by Sands, Cumberland', buried: 'Westminster Abbey', married: 'Eleanor of Castile, then Margaret of France',
    text: 'Tall for his time, so called Longshanks. He conquered Wales and ringed it with castles, then spent his last years trying to conquer Scotland. He expelled all Jews from England.',
    before: 'His father', after: 'His son',
    events: [['1277–83', 'Conquers Wales'], ['1290', 'Expels the Jews from England'], ['1295', 'Calls the “Model Parliament”'], ['1298', 'Beats William Wallace at Falkirk']],
  },
  'edward-2': {
    len: '19 years', born: '25 April 1284, Caernarfon Castle', died: '21 September 1327, Berkeley Castle', buried: 'Gloucester Cathedral', married: 'Isabella of France',
    text: 'His close friend Piers Gaveston was hated by the barons, who had him killed. After defeat in Scotland, his wife Isabella and her ally Roger Mortimer invaded and forced him to give up the crown.',
    before: 'His father', after: 'His son',
    events: [['1312', 'Barons kill Piers Gaveston'], ['1314', 'Robert the Bruce beats him at Bannockburn'], ['1326', 'Isabella and Mortimer invade'], ['1327', 'Deposed, and probably murdered']],
  },
  'edward-3': {
    len: '50 years', born: '13 November 1312, Windsor Castle', died: '21 June 1377, Sheen Palace', buried: 'Westminster Abbey', married: 'Philippa of Hainault',
    text: 'King at 14. At 17 he seized power from Mortimer, his mother’s ally. He made England a leading military power and claimed the French throne, which began the Hundred Years’ War.',
    before: 'His father', after: 'His grandson',
    events: [['1330', 'Overthrows Roger Mortimer'], ['1337', 'The Hundred Years’ War begins'], ['1346', 'Wins at Crécy'], ['1348', 'The Black Death reaches England']],
  },
  'richard-2': {
    len: '22 years', born: '6 January 1367, Bordeaux, France', died: 'About 14 February 1400, Pontefract Castle', buried: 'Westminster Abbey', married: 'Anne of Bohemia, then Isabella of Valois',
    text: 'Son of Edward the Black Prince, and king at ten. As an adult he took revenge on the nobles who had limited his power. When he seized the lands of his cousin Henry Bolingbroke, Henry came back and took the throne.',
    before: 'His grandfather', after: 'His cousin',
    events: [['1381', 'Meets the rebels in the Peasants’ Revolt'], ['1397', 'Moves against his enemies among the nobles'], ['1399', 'Deposed'], ['1400', 'Dies in prison, probably starved']],
  },
  'henry-4': {
    len: '13 years', born: 'April 1367, Bolingbroke Castle, Lincolnshire', died: '20 March 1413, Westminster', buried: 'Canterbury Cathedral', married: 'Mary de Bohun, then Joan of Navarre',
    text: 'Son of John of Gaunt and the first king of the House of Lancaster. He spent much of his reign putting down revolts and was often ill. He was the first king since the Conquest whose first language was English.',
    before: 'His cousin', after: 'His son',
    events: [['1399', 'Takes the throne from Richard II'], ['1400', 'Owain Glyndŵr’s revolt starts in Wales'], ['1403', 'Beats Henry “Hotspur” Percy at Shrewsbury']],
  },
  'henry-5': {
    len: '9 years', born: '16 September 1386, Monmouth Castle', died: '31 August 1422, Vincennes, France', buried: 'Westminster Abbey', married: 'Catherine of Valois',
    text: 'One of England’s most famous warrior kings. His victories made him heir to the French throne, but he died at 35, probably of dysentery, only weeks before the French king.',
    before: 'His father', after: 'His son',
    events: [['1415', 'Beats a larger French army at Agincourt'], ['1420', 'The Treaty of Troyes names him heir to France'], ['1420', 'Marries the French king’s daughter, Catherine']],
  },
  'henry-6': {
    len: '39 years, in two spells', born: '6 December 1421, Windsor Castle', died: '21 May 1471, Tower of London', buried: 'St George’s Chapel, Windsor', married: 'Margaret of Anjou',
    text: 'King at eight months old, and the only English king also crowned in France. He was gentle and pious, had long breakdowns and lost the French lands. He founded Eton College and King’s College, Cambridge.',
    before: 'His father', after: 'Took the crown in war, from the rival House of York',
    events: [['1431', 'Crowned king of France in Paris'], ['1453', 'The Hundred Years’ War is lost, and he has his first breakdown'], ['1455', 'The Wars of the Roses begin at St Albans'], ['1470–71', 'Back on the throne for six months, then dies in the Tower']],
  },
  'edward-4': {
    len: '21 years, in two spells', born: '28 April 1442, Rouen, France', died: '9 April 1483, Westminster', buried: 'St George’s Chapel, Windsor', married: 'Elizabeth Woodville',
    text: 'The first king of the House of York. His secret marriage to a widow, Elizabeth Woodville, turned his chief ally, Warwick “the Kingmaker”, against him. He lost the throne for six months and then won it back.',
    before: 'Beaten in war', after: 'His son',
    events: [['1461', 'Wins at Towton, one of the bloodiest battles in England'], ['1464', 'Marries Elizabeth Woodville'], ['1470', 'Flees abroad as Henry VI is put back'], ['1471', 'Wins at Barnet and Tewkesbury']],
  },
  'edward-5': {
    len: '2 months', born: '2 November 1470, Westminster', died: 'Unknown, probably 1483', buried: 'Unknown', married: 'Never married',
    text: 'King at 12, and never crowned. His uncle Richard, his protector, moved him and his younger brother to the Tower of London, then took the throne. The boys were not seen again after that summer.',
    before: 'His father', after: 'His uncle',
    events: [['April 1483', 'Becomes king'], ['June 1483', 'Declared illegitimate, and Richard is made king'], ['1674', 'Bones that may be the princes’ are found at the Tower']],
  },
  'richard-3': {
    len: '2 years', born: '2 October 1452, Fotheringhay Castle', died: '22 August 1485, Bosworth Field', buried: 'Leicester Cathedral, since 2015', married: 'Anne Neville',
    text: 'The last Plantagenet king, and the last king of England to die in battle. Many people blamed him for the disappearance of the Princes in the Tower. Shakespeare made him a villain.',
    before: 'His nephew', after: 'Won the crown in battle',
    events: [['1483', 'Takes the throne from Edward V'], ['1485', 'Killed at the Battle of Bosworth Field'], ['2012', 'His skeleton is found under a car park in Leicester']],
  },
  'henry-7': {
    len: '23 years', born: '28 January 1457, Pembroke Castle', died: '21 April 1509, Richmond Palace', buried: 'Westminster Abbey', married: 'Elizabeth of York',
    text: 'The first Tudor king. His claim came through his mother, Margaret Beaufort, but he won the crown in battle. Marrying Elizabeth of York, Edward IV’s daughter, joined the houses of Lancaster and York.',
    before: 'Beaten in battle', after: 'His son',
    events: [['1485', 'Beats Richard III at the Battle of Bosworth Field'], ['1486', 'Marries Elizabeth of York'], ['1487', 'Defeats the pretender Lambert Simnel’s army at Stoke']],
  },
  'henry-8': {
    len: '37 years', born: '28 June 1491, Greenwich', died: '28 January 1547, Whitehall', buried: 'St George’s Chapel, Windsor', married: 'Six times',
    text: 'Best known for his six marriages. His wish to end the first one led to the break with Rome and made him head of the Church of England. All three of his surviving legitimate children went on to reign.',
    before: 'His father', after: 'His son',
    events: [['1513', 'English army defeats the Scots at Flodden'], ['1520', 'Meets Francis I of France at the Field of the Cloth of Gold'], ['1534', 'Act of Supremacy makes him head of the Church of England'], ['1536', 'Closing of the monasteries begins']],
  },
  'edward-6': {
    len: '6 years', born: '12 October 1537, Hampton Court', died: '6 July 1553, Greenwich, aged 15', buried: 'Westminster Abbey', married: 'Never married',
    text: 'King at nine, the son of Jane Seymour. Two regents governed for him: the Duke of Somerset, then the Duke of Northumberland. The English Church became clearly Protestant in his reign.',
    before: 'His father', after: 'His cousin’s daughter',
    events: [['1547', 'Crowned at Westminster Abbey, aged nine'], ['1549', 'Prayer Book Rebellion in Devon and Cornwall'], ['1552', 'Cranmer’s revised Book of Common Prayer']],
  },
  jane: {
    len: '9 days', born: '1536 or 1537', died: '12 February 1554, Tower of London', buried: 'Probably the Tower of London', married: 'Lord Guildford Dudley',
    text: 'A great-granddaughter of Henry VII, named heir by the dying Edward VI to keep the crown Protestant. Support drained away to Mary within days, and she was later beheaded. Some lists leave her out.',
    before: 'Her mother’s cousin', after: 'Her mother’s cousin',
    events: [['May 1553', 'Marries Lord Guildford Dudley'], ['10 July 1553', 'Proclaimed queen'], ['19 July 1553', 'The Privy Council proclaims Mary instead'], ['February 1554', 'Beheaded at the Tower']],
  },
  'mary-1': {
    len: '5 years', born: '18 February 1516, Greenwich', died: '17 November 1558, St James’s Palace', buried: 'Westminster Abbey', married: 'Philip II of Spain',
    text: 'Daughter of Catherine of Aragon. She took the throne from Jane and brought England back to the Catholic Church. More than 280 Protestants were burned in her reign, which earned her the name Bloody Mary.',
    before: 'Her cousin’s daughter', after: 'Her half-sister',
    events: [['1553', 'Deposes Jane and is crowned'], ['1554', 'Marries Philip of Spain at Winchester Cathedral'], ['1555', 'Burning of Protestants begins'], ['1558', 'Calais, the last English land in France, is lost']],
  },
  'elizabeth-1': {
    len: '44 years', born: '7 September 1533, Greenwich', died: '24 March 1603, Richmond Palace', buried: 'Westminster Abbey', married: 'Never married',
    text: 'Daughter of Anne Boleyn and the last Tudor. She returned England to Protestantism and reigned for 44 years. She had no children, so the crown passed to the Stuarts of Scotland.',
    before: 'Her half-sister', after: 'Her cousin’s grandson',
    events: [['1559', 'Crowned, and England is Protestant again by law'], ['1587', 'Mary, Queen of Scots, is beheaded'], ['1588', 'The Spanish Armada is defeated']],
  },
  'james-1': {
    len: '22 years', born: '19 June 1566, Edinburgh Castle', died: '27 March 1625, Theobalds, Hertfordshire', buried: 'Westminster Abbey', married: 'Anne of Denmark',
    text: 'Son of Mary, Queen of Scots. He had been James VI of Scotland since he was a baby, and was the first to rule both countries. He ordered the English Bible that carries his name.',
    before: 'His grandfather’s cousin', after: 'His son',
    events: [['1603', 'Becomes king of England as well as Scotland'], ['1605', 'The Gunpowder Plot fails'], ['1607', 'Jamestown is founded in Virginia'], ['1611', 'The King James Bible is published']],
  },
  'charles-1': {
    len: '23 years', born: '19 November 1600, Dunfermline Palace', died: '30 January 1649, Whitehall', buried: 'St George’s Chapel, Windsor', married: 'Henrietta Maria of France',
    text: 'He believed his power came from God and ruled for 11 years without Parliament. Quarrels over money and religion became civil war. He lost, was tried for treason and beheaded.',
    before: 'His father', after: 'His son, after 11 years without a monarch',
    events: [['1629', 'Starts to rule without Parliament'], ['1642', 'The Civil War begins'], ['1645', 'Beaten at Naseby'], ['1649', 'Beheaded in Whitehall']],
  },
  'charles-2': {
    len: '24 years', born: '29 May 1630, St James’s Palace', died: '6 February 1685, Whitehall', buried: 'Westminster Abbey', married: 'Catherine of Braganza',
    text: 'He was in exile for nine years before Parliament invited him back. Theatres reopened and the court was famous for its fun. He had many children, but none with his wife.',
    before: 'His father', after: 'His brother',
    events: [['1651', 'Beaten by Cromwell at Worcester and escapes abroad'], ['1660', 'The monarchy is restored'], ['1665', 'The Great Plague'], ['1666', 'The Great Fire of London']],
  },
  'james-2': {
    len: '3 years', born: '14 October 1633, St James’s Palace', died: '16 September 1701, Saint-Germain, France', buried: 'Paris', married: 'Anne Hyde, then Mary of Modena',
    text: 'The last Catholic monarch. When a son was born who would be raised a Catholic, leading nobles invited his Protestant son-in-law, William of Orange, to step in. James fled to France.',
    before: 'His brother', after: 'His nephew and son-in-law, with his daughter Mary',
    events: [['1685', 'Defeats the Duke of Monmouth’s rebellion'], ['1688', 'William lands at Torbay, and James flees'], ['1690', 'Loses to William at the Battle of the Boyne, in Ireland']],
  },
  'william-3': {
    len: '13 years', born: '4 November 1650, The Hague', died: '8 March 1702, Kensington Palace', buried: 'Westminster Abbey', married: 'Mary II',
    text: 'Dutch leader, grandson of Charles I and husband of James II’s daughter Mary. The two of them were offered the crown together. A Bill of Rights set limits on what a monarch could do.',
    before: 'His uncle and father-in-law', to: 'anne', after: 'His wife’s sister',
    events: [['1688', 'Lands with an army at Torbay'], ['1689', 'The Bill of Rights becomes law'], ['1690', 'Beats James at the Boyne'], ['1694', 'The Bank of England is founded']],
  },
  'mary-2': {
    len: '5 years', born: '30 April 1662, St James’s Palace', died: '28 December 1694, Kensington Palace', buried: 'Westminster Abbey', married: 'William III',
    text: 'James II’s elder daughter, brought up a Protestant. She was queen in her own right alongside William, and ran the country when he was away fighting. She died of smallpox at 32.',
    from: 'james-2', before: 'Her father, driven out', to: 'william-3', after: 'Her husband and joint monarch, who reigned on alone',
    events: [['1677', 'Marries her cousin William, aged 15'], ['1689', 'Crowned with William'], ['1694', 'Dies of smallpox, and William reigns alone']],
  },
  anne: {
    len: '12 years', born: '6 February 1665, St James’s Palace', died: '1 August 1714, Kensington Palace', buried: 'Westminster Abbey', married: 'Prince George of Denmark',
    text: 'The last Stuart, and the first monarch of Great Britain. She was pregnant 17 times, but none of her children lived to grow up. The law then sent the crown to her Protestant cousins in Hanover.',
    from: 'william-3', before: 'Her sister’s husband', after: 'Her second cousin',
    events: [['1704', 'Marlborough wins at Blenheim'], ['1707', 'England and Scotland become Great Britain'], ['1713', 'The Treaty of Utrecht brings Gibraltar to Britain']],
  },
  'george-1': {
    len: '12 years', born: '28 May 1660, Hanover', died: '11 June 1727, Osnabrück', buried: 'Hanover', married: 'Sophia Dorothea of Celle (divorced)',
    text: 'Ruler of Hanover, in Germany. More than 50 Catholics had a closer claim, but the law shut them out. As the monarch’s power shrank, ministers led by Robert Walpole ran the government.',
    before: 'His second cousin', after: 'His son',
    events: [['1715', 'A Jacobite rising for James II’s son fails'], ['1720', 'The South Sea Bubble bursts'], ['1721', 'Walpole becomes, in effect, the first prime minister']],
  },
  'george-2': {
    len: '33 years', born: '30 October 1683, Hanover', died: '25 October 1760, Kensington Palace', buried: 'Westminster Abbey', married: 'Caroline of Ansbach',
    text: 'The last British monarch born outside Britain. He quarrelled with his father and then with his own son Frederick, who died before him, so the crown passed to his grandson.',
    before: 'His father', after: 'His grandson',
    events: [['1743', 'Leads his army at Dettingen, in Germany'], ['1746', 'The last Jacobite rising is crushed at Culloden'], ['1752', 'Britain changes to today’s calendar'], ['1759', 'Quebec is captured from the French']],
  },
  'george-3': {
    len: '59 years', born: '24 May 1738, London', died: '29 January 1820, Windsor Castle', buried: 'St George’s Chapel, Windsor', married: 'Charlotte of Mecklenburg-Strelitz',
    text: 'The first Hanoverian king born in Britain, and the longest-reigning king in its history. In old age he became permanently ill and blind, and his son ruled as regent from 1811.',
    before: 'His grandfather', after: 'His son',
    events: [['1776', 'The American colonies declare independence'], ['1801', 'Ireland joins the United Kingdom'], ['1807', 'Britain bans the slave trade'], ['1815', 'Napoleon is beaten at Waterloo']],
  },
  'george-4': {
    len: '10 years', born: '12 August 1762, St James’s Palace', died: '26 June 1830, Windsor Castle', buried: 'St George’s Chapel, Windsor', married: 'Caroline of Brunswick',
    text: 'Regent for nine years before he was king, which gave us the word Regency. He had taste and ran up huge debts. He tried to divorce Queen Caroline and had her shut out of his coronation.',
    before: 'His father', after: 'His brother',
    events: [['1811', 'Becomes Prince Regent'], ['1821', 'Crowned, without his wife'], ['1822', 'First visit to Scotland by a reigning monarch in well over a century'], ['1829', 'Catholics are allowed to sit in Parliament']],
  },
  'william-4': {
    len: '7 years', born: '21 August 1765, Buckingham House', died: '20 June 1837, Windsor Castle', buried: 'St George’s Chapel, Windsor', married: 'Adelaide of Saxe-Meiningen',
    text: 'George III’s third son, who served in the Royal Navy when young and came to the throne at 64. None of his children with Adelaide lived, so his niece followed him.',
    before: 'His brother', after: 'His niece',
    events: [['1832', 'The Great Reform Act gives more men the vote'], ['1833', 'Slavery is abolished in most of the British Empire'], ['1834', 'The last time a monarch chose a prime minister against Parliament’s wishes']],
  },
  victoria: {
    len: '63 years', born: '24 May 1819, Kensington Palace', died: '22 January 1901, Osborne House, Isle of Wight', buried: 'Frogmore, Windsor', married: 'Prince Albert',
    text: 'Queen at 18. Britain became an industrial power with a worldwide empire in her long reign. She wore black for 40 years after Albert died. Her nine children married into royal families across Europe.',
    before: 'Her uncle', after: 'Her son',
    events: [['1840', 'Marries her cousin Prince Albert'], ['1851', 'The Great Exhibition'], ['1861', 'Albert dies'], ['1876', 'Becomes Empress of India']],
  },
  'edward-7': {
    len: '9 years', born: '9 November 1841, Buckingham Palace', died: '6 May 1910, Buckingham Palace', buried: 'St George’s Chapel, Windsor', married: 'Alexandra of Denmark',
    text: 'Victoria’s eldest son, known as Bertie. He was a sociable king with relations on many of Europe’s thrones, and was popular in France. The Edwardian age is named after him.',
    before: 'His mother', after: 'His son',
    events: [['May 1902', 'The Boer War ends'], ['August 1902', 'Crowned, after an operation delays it by weeks'], ['1904', 'The Entente Cordiale is signed with France']],
  },
  'george-5': {
    len: '25 years', born: '3 June 1865, Marlborough House', died: '20 January 1936, Sandringham', buried: 'St George’s Chapel, Windsor', married: 'Mary of Teck',
    text: 'A naval officer until his elder brother died and he came next in line after his father. He was king through the First World War, and in 1917 gave the royal family the name Windsor in place of a German one.',
    before: 'His father', after: 'His son',
    events: [['1914–18', 'The First World War'], ['1917', 'The royal family becomes the House of Windsor'], ['1922', 'Most of Ireland becomes independent as the Irish Free State'], ['1932', 'Gives the first royal Christmas broadcast']],
  },
  'edward-8': {
    len: '326 days', born: '23 June 1894, Richmond Park', died: '28 May 1972, Paris', buried: 'Frogmore, Windsor', married: 'Wallis Simpson',
    text: 'He wanted to marry Wallis Simpson, an American who was divorcing her second husband. The government would not accept it, so he gave up the throne before he had been crowned.',
    before: 'His father', after: 'His brother',
    events: [['January 1936', 'Becomes king'], ['December 1936', 'Abdicates, and explains why on the radio'], ['1937', 'Marries Wallis Simpson in France'], ['1940–45', 'Governor of the Bahamas']],
  },
  'george-6': {
    len: '15 years', born: '14 December 1895, Sandringham', died: '6 February 1952, Sandringham', buried: 'St George’s Chapel, Windsor', married: 'Elizabeth Bowes-Lyon',
    text: 'Known as Bertie, a shy man with a stammer who had not expected to be king. He and Queen Elizabeth stayed in London through the Blitz. He was the last Emperor of India.',
    before: 'His brother', after: 'His daughter',
    events: [['1937', 'Crowned at Westminster Abbey'], ['1939–45', 'The Second World War'], ['1947', 'India and Pakistan become independent'], ['1948', 'The National Health Service begins']],
  },
  'elizabeth-2': {
    len: '70 years', born: '21 April 1926, Mayfair, London', died: '8 September 2022, Balmoral Castle', buried: 'St George’s Chapel, Windsor', married: 'Prince Philip, Duke of Edinburgh',
    text: 'The longest-reigning British monarch. She was in Kenya when her father died and she became queen at 25. Fifteen prime ministers served her, from Churchill to Truss.',
    before: 'Her father', after: 'Her son',
    events: [['1953', 'Crowned at Westminster Abbey, with millions watching on television'], ['1997', 'Diana, Princess of Wales, dies'], ['2012', 'Diamond Jubilee and London Olympics'], ['2022', 'The first British Platinum Jubilee']],
  },
  'charles-3': {
    len: 'Since 2022', born: '14 November 1948, Buckingham Palace', married: 'Diana Spencer (divorced), then Camilla Parker Bowles',
    text: 'He was heir for longer than anyone in British history and became king at 73, older than any monarch before him. He set up the Prince’s Trust for young people in 1976 and is known for his interest in the environment.',
    before: 'His mother',
    events: [['1969', 'Made Prince of Wales at Caernarfon Castle'], ['1981', 'Marries Lady Diana Spencer'], ['2005', 'Marries Camilla Parker Bowles'], ['2023', 'Crowned at Westminster Abbey']],
  },
};
