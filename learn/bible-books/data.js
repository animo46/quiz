// The Books of the Bible learning page: what to say about each book in the quiz (quizzes/bible-books/data.js), by its id.
//
//   chapters  how many it has
//   by        who wrote it, or is said to have
//   text      a short summary, in our own words
//   know      a fact or two worth knowing
//   remember  a way to remember it, if there’s a good one
//
// After a change: npm run check-learn

export const BOOKS = {
  genesis: {
    text: 'How the world began, and how it went wrong: Adam and Eve, Cain and Abel, Noah and Babel. Then the story of one family, from Abraham to Joseph, which ends with them all in Egypt.',
    chapters: '50', by: 'Moses, by tradition',
    know: ['It opens “In the beginning”.', 'It tells of the making of the world twice, in chapters 1 and 2, in a different order.', 'Methuselah lives to 969.'],
    remember: 'Genesis means origin.',
  },
  exodus: {
    text: 'The Israelites are slaves in Egypt. Moses, found as a baby in a basket, leads them out after ten plagues, through the sea and to Mount Sinai, where God gives them the law.',
    chapters: '40', by: 'Moses, by tradition',
    know: ['Jews remember it each spring at Passover.', 'The people make a golden calf while Moses is up the mountain.'],
    remember: 'An exodus is a mass leaving, like an exit.',
  },
  leviticus: {
    text: 'Rules: how to make sacrifices, what may be eaten, how to deal with disease and which days are holy.',
    chapters: '27', by: 'Moses, by tradition',
    know: ['“Love your neighbour as yourself” is here, in chapter 19.', 'The word scapegoat comes from its chapter on the Day of Atonement.', 'The Liberty Bell has a line from it.'],
    remember: 'Named after the Levites, the tribe of priests.',
  },
  numbers: {
    text: 'The Israelites are counted, set off through the desert, complain, and are made to stay there for 40 years, until those who left Egypt have died.',
    chapters: '36', by: 'Moses, by tradition',
    know: ['Balaam’s donkey talks in it.', 'Twelve spies are sent to look at Canaan, and only two think it can be taken.'],
    remember: 'Named after the counting at the start and near the end.',
  },
  deuteronomy: {
    text: 'Moses, about to die, tells the people their story and the law once more, on the edge of the promised land. He sees it from a mountain, but never goes in.',
    chapters: '34', by: 'Moses, by tradition',
    know: ['The Ten Commandments are here for the second time.', '“Man does not live by bread alone” comes from it.'],
    remember: 'Deuteronomy means second law.',
  },
  joshua: {
    text: 'Moses’s successor leads the people over the Jordan and into Canaan. Jericho’s walls fall when they march round it and blow trumpets.',
    chapters: '24', by: 'Joshua, by tradition',
    know: ['The Sun stands still in the sky so that he can win a battle.', 'The second half shares out the land among the tribes.'],
    remember: 'Joshua and Jericho.',
  },
  judges: {
    text: 'The people forget God, are beaten by their neighbours, cry out, and are saved by a leader. It happens again and again.',
    chapters: '21', by: 'Samuel, by tradition',
    know: ['Samson pulls down a temple on himself and the Philistines, after Delilah has his hair cut.', 'The word shibboleth is from here: people who couldn’t say it were killed.'],
    remember: 'The judges were leaders in war more than in court.',
  },
  ruth: {
    text: 'A short, happy story. Ruth, a foreigner, stays with her mother-in-law Naomi after both are widowed, picks up corn in the fields of Boaz, and marries him.',
    chapters: '4', by: 'Samuel, by tradition',
    know: ['She turns out to be the great-grandmother of King David.', 'Jews read it at the harvest feast of Shavuot.'],
    remember: 'One of only two books named after women. The other is Esther.',
  },
  '1-samuel': {
    text: 'The people want a king. Samuel, the last of the judges, gives them Saul, who goes wrong, and then picks a shepherd boy called David, who kills Goliath.',
    chapters: '31', by: 'Unknown',
    know: ['Samuel’s mother gives him to the temple as a small boy, and he hears God calling him by night.', 'Saul visits the Witch of Endor to talk to the dead.'],
    remember: 'Samuel, Saul, and David’s rise.',
  },
  '2-samuel': {
    text: 'David is king, and takes Jerusalem as his capital. Then he sleeps with Bathsheba, has her husband killed, and his family falls apart.',
    chapters: '24', by: 'Unknown',
    know: ['His son Absalom, fighting against him, gets caught in a tree by his hair.', '“How are the mighty fallen” is from David’s lament for Saul and Jonathan.'],
    remember: 'The first book ends with Saul dead, so the second is all David.',
  },
  '1-kings': {
    text: 'Solomon, David’s son, is wise and rich and builds the Temple. After him the kingdom splits in two, Israel in the north and Judah in the south.',
    chapters: '22', by: 'Jeremiah, by tradition',
    know: ['Solomon offers to cut a baby in half to find out who its mother is.', 'The Queen of Sheba comes to see him. He had 700 wives.', 'Elijah hears God not in the wind or the fire but in a still small voice.'],
    remember: 'It starts with Solomon and ends with Elijah.',
  },
  '2-kings': {
    text: 'Both kingdoms come to an end. Assyria takes Israel, and more than a century later Babylon burns Jerusalem and its Temple.',
    chapters: '25', by: 'Jeremiah, by tradition',
    know: ['Elijah goes up to heaven in a whirlwind, with a chariot of fire, and leaves his cloak to Elisha.', 'Jezebel is thrown out of a window and eaten by dogs.'],
    remember: 'It starts with Elijah leaving, and ends with everyone being taken away.',
  },
  '1-chronicles': {
    text: 'Nine chapters of family trees, starting with Adam, then the reign of David told again, with the worst parts left out.',
    chapters: '29', by: 'Ezra, by tradition',
    know: ['It says nothing of Bathsheba.', 'In the Hebrew Bible, Chronicles comes last.'],
    remember: 'A chronicle is a record of events in order.',
  },
  '2-chronicles': {
    text: 'The same ground as Kings, but only the southern kingdom, Judah, and mostly the Temple. It ends with a Persian king letting the exiles go home.',
    chapters: '36', by: 'Ezra, by tradition',
    know: ['The end of it is nearly the same as the start of Ezra, the next book.'],
    remember: 'Solomon to the exile.',
  },
  ezra: {
    text: 'Cyrus of Persia lets the Jews go home, and they rebuild the Temple in spite of their neighbours. Ezra, a priest, comes later to teach them the law.',
    chapters: '10', by: 'Ezra, by tradition',
    know: ['Old men who had seen the first Temple wept at the sight of the second.', 'Parts are in Aramaic, not Hebrew.'],
    remember: 'Ezra has the Temple, and Nehemiah the walls.',
  },
  nehemiah: {
    text: 'He serves wine to the king of Persia, hears that Jerusalem’s walls are in ruins, and asks to go and mend them. It takes 52 days.',
    chapters: '13', by: 'Nehemiah, by tradition',
    know: ['The builders worked with a tool in one hand and a weapon in the other.', 'Ezra and Nehemiah were once one book.'],
    remember: 'Nehemiah has the walls, and Ezra the Temple.',
  },
  esther: {
    text: 'A Jewish girl becomes Queen of Persia. When the king’s minister, Haman, plans to kill all the Jews, she risks her life to stop him.',
    chapters: '10', by: 'Unknown',
    know: ['It’s one of two books that don’t mention God, at least in Hebrew.', 'Jews read it aloud at Purim, and make a noise whenever Haman is named.'],
    remember: 'Queen Esther.',
  },
  job: {
    text: 'God lets Satan take away everything that a good man has. His friends say it must be his own fault. He says it isn’t, and God answers him out of a storm.',
    chapters: '42', by: 'Unknown',
    know: ['“The patience of Job” is a saying, though he complains for most of the book.', 'A Job’s comforter makes you feel worse.'],
    remember: 'It rhymes with robe.',
  },
  psalms: {
    text: 'The hymn book of the Bible: songs of praise, thanks, anger and despair.',
    chapters: '150', by: 'David and others, by tradition',
    know: ['The longest chapter in the Bible is Psalm 119, and the shortest is Psalm 117.', 'Psalm 23 begins “The Lord is my shepherd”.', 'It has more chapters than any other book.'],
    remember: 'It’s near the middle of most Bibles.',
  },
  proverbs: {
    text: 'Hundreds of short sayings about how to live: work hard, watch your tongue, choose your friends.',
    chapters: '31', by: 'Solomon, by tradition',
    know: ['“Pride goes before a fall” comes from chapter 16.', '“Go to the ant, you sluggard” is one of its sayings.'],
    remember: 'Named for what’s in it.',
  },
  ecclesiastes: {
    text: 'Someone who has had everything looks at life and says it’s all empty, and that we’d better eat, drink and enjoy our work.',
    chapters: '12', by: 'Solomon, by tradition',
    know: ['“There’s nothing new under the sun” is from here.', 'The Byrds made chapter 3 into a hit, Turn! Turn! Turn!'],
    remember: 'The name is Greek for one who speaks to an assembly.',
  },
  'song-of-songs': {
    text: 'Two lovers take turns to praise each other, in poems full of gardens, spices and animals. It’s sometimes called the Song of Solomon.',
    chapters: '8', by: 'Solomon, by tradition',
    know: ['Like Esther, it hardly mentions God.', 'Her hair is like a flock of goats, and her teeth like sheep that have just been washed.'],
    remember: 'Song of Songs means the best of songs.',
  },
  isaiah: {
    text: 'Warnings of disaster for Judah, then comfort for its people in exile, and the promise of someone who will save them.',
    chapters: '66', by: 'Isaiah, by tradition; many think two or three people',
    know: ['Handel used it for much of Messiah.', '“They shall beat their swords into ploughshares” is here.', 'A whole copy, over 2,000 years old, was found among the Dead Sea Scrolls.'],
    remember: 'It has 66 chapters, and the Bible has 66 books.',
  },
  jeremiah: {
    text: 'For 40 years he warned that Babylon would win. Nobody listened, he was thrown into a muddy well, and he lived to see it come true.',
    chapters: '52', by: 'Jeremiah, with his scribe Baruch',
    know: ['A king cut up his scroll and burned it, so he wrote it again, longer.', '“Can the leopard change his spots?” is from here.'],
    remember: 'A jeremiad is a long complaint.',
  },
  lamentations: {
    text: 'Jerusalem has been burned and its people are starving. These are poems of mourning for it.',
    chapters: '5', by: 'Jeremiah, by tradition',
    know: ['Four of the five go through the Hebrew alphabet, verse by verse.', 'Jews read it on the day the Temple was destroyed.'],
    remember: 'To lament is to mourn.',
  },
  ezekiel: {
    text: 'A priest in exile in Babylon sees strange visions: a chariot with wheels within wheels, and dry bones that join up and live.',
    chapters: '48', by: 'Ezekiel',
    know: ['The song Dem Bones is about it.', 'He lay on his left side for 390 days, to make a point.'],
    remember: 'Ezekiel connects the dry bones.',
  },
  daniel: {
    text: 'Daniel, a Jew at the court of Babylon, explains dreams, is thrown to the lions and comes out safe. The second half is visions of the future.',
    chapters: '12', by: 'Daniel, by tradition; most think someone much later',
    know: ['“The writing on the wall” comes from Belshazzar’s feast.', '“Feet of clay” does too: they’re on a statue in a dream.', 'Three men walk out of a burning furnace.'],
    remember: 'Daniel in the lions’ den.',
  },
  hosea: {
    text: 'God tells him to marry a woman who will be unfaithful. He forgives her, as God will forgive Israel.',
    chapters: '14', by: 'Hosea',
    know: ['“Sow the wind, and reap the whirlwind” is from here.', 'His children were given names such as Not My People.'],
    remember: 'The first of the 12 short prophets.',
  },
  joel: {
    text: 'A cloud of locusts has eaten everything. He says that worse is coming, and then better.',
    chapters: '3', by: 'Joel',
    know: ['Peter quotes him in Acts, at Pentecost.', 'He turns a famous line round: “Beat your ploughshares into swords.”'],
    remember: 'Joel and the jaws of the locusts.',
  },
  amos: {
    text: 'A shepherd who grew figs told the rich what God thought of the way they treated the poor.',
    chapters: '9', by: 'Amos',
    know: ['Martin Luther King quoted him in his “I have a dream” speech: “until justice rolls down like waters”.', 'He may be the earliest prophet to have a book.'],
  },
  obadiah: {
    text: 'One chapter, 21 verses. Edom, the country next door, had cheered while Jerusalem burned, and it will pay for it.',
    chapters: '1', by: 'Obadiah',
    know: ['The Edomites were said to come from Esau, Jacob’s brother.'],
    remember: 'The shortest in the Old Testament.',
  },
  jonah: {
    text: 'Told to go to Nineveh, he takes a ship the other way. After a storm and three days inside a fish he goes, and is cross when the people are sorry and God lets them off.',
    chapters: '4', by: 'Unknown',
    know: ['It’s a great fish in the Bible, not a whale.', 'Sailors call someone who brings bad luck a Jonah.', 'Jews read it on the Day of Atonement.'],
  },
  micah: {
    text: 'He speaks up for the poor in the country against the rich in the towns, and says that a ruler will come from Bethlehem.',
    chapters: '7', by: 'Micah',
    know: ['The wise men’s advisers in Matthew quote him about Bethlehem.', 'He has the line about swords and ploughshares, too.'],
  },
  nahum: {
    text: 'The great city of Nineveh is going to fall, and he can hardly wait.',
    chapters: '3', by: 'Nahum',
    know: ['Nineveh did fall, in 612 BC. Its ruins are in Mosul, in Iraq.', 'It’s what happened after Jonah.'],
    remember: 'Nahum and Nineveh.',
  },
  habakkuk: {
    text: 'He argues with God. Why do bad people win? God answers that he should wait, and trust.',
    chapters: '3', by: 'Habakkuk',
    know: ['“The just shall live by faith” is quoted three times in the New Testament.', 'Donatello carved a famous bald statue of him.'],
  },
  zephaniah: {
    text: 'A day of anger is coming for Judah and everyone else, and a few humble people will be left.',
    chapters: '3', by: 'Zephaniah',
    know: ['The Latin hymn Dies irae, the day of wrath, is based on him.', 'He seems to have been a great-great-grandson of King Hezekiah.'],
  },
  haggai: {
    text: 'You live in nice houses while God’s house is in ruins, he tells the people back from Babylon. They get to work within weeks.',
    chapters: '2', by: 'Haggai',
    know: ['It can be dated almost to the day: 520 BC.'],
    remember: 'Haggai and Zechariah spoke in the same year.',
  },
  zechariah: {
    text: 'Eight strange visions in one night, with coloured horses, a flying scroll and a woman in a basket. Then promises of a king to come.',
    chapters: '14', by: 'Zechariah',
    know: ['“Thirty pieces of silver” are here first, long before Judas.', 'Palm Sunday looks back to his king on a donkey.'],
    remember: 'The longest of the 12 short prophets.',
  },
  malachi: {
    text: 'The last prophet scolds priests for offering sick animals, and husbands for leaving their wives.',
    chapters: '4', by: 'Malachi, though it may not be a name',
    know: ['The word just means my messenger.', 'Some Bibles have three chapters, with the same words.'],
    remember: 'The end of the Old Testament.',
  },
  matthew: {
    text: 'Jesus as the king that the Jews were waiting for. It starts with his family tree, and has the Sermon on the Mount and the Lord’s Prayer.',
    chapters: '28', by: 'Matthew the tax collector, by tradition',
    know: ['Only Matthew has the wise men, and he doesn’t say there were three.', 'It was probably written after Mark, and used most of it.'],
    remember: 'His sign is a man with wings.',
  },
  mark: {
    text: 'Short and fast, and probably the first gospel to be written. There’s nothing about Jesus’s birth.',
    chapters: '16', by: 'Mark, a companion of Peter, by tradition',
    know: ['The oldest copies stop with the women running away from the empty tomb.', 'The word “immediately” is on almost every page.'],
    remember: 'His sign is a lion with wings, the badge of Venice.',
  },
  luke: {
    text: 'The gospel with the best-known stories: the shepherds, the Good Samaritan and the Prodigal Son. It cares about the poor, and women, and outsiders.',
    chapters: '24', by: 'Luke, a doctor, by tradition',
    know: ['The same person wrote Acts, and the two are a quarter of the New Testament.', 'Christmas readings about “no room at the inn” are his.'],
    remember: 'His sign is an ox with wings.',
  },
  john: {
    text: 'Quite unlike the other three, with long talks and fewer stories. Water is turned into wine, and Lazarus comes back from the dead.',
    chapters: '21', by: 'John the apostle, by tradition',
    know: ['“Jesus wept” is the shortest verse in English Bibles.', '“For God so loved the world” is John 3:16.'],
    remember: 'His sign is an eagle.',
  },
  acts: {
    text: 'What the followers of Jesus did next. The Spirit comes down like fire, Paul is blinded on the road to Damascus, and the news spreads as far as Rome.',
    chapters: '28', by: 'Luke, by tradition',
    know: ['It’s where people are first called Christians, in Antioch.', 'A road to Damascus moment is a sudden change of mind.'],
    remember: 'In full it’s the Acts of the Apostles.',
  },
  romans: {
    text: 'His longest letter and his fullest account of what he believed: nobody can earn being saved, and everybody can be given it.',
    chapters: '16', by: 'Paul',
    know: ['He hadn’t yet been to Rome.', 'It set off Martin Luther, and so the Reformation.'],
    remember: 'Paul’s letters are in order of length, and Romans is first.',
  },
  '1-corinthians': {
    text: 'A scolding for a quarrelsome church in the port of Corinth. In the middle of it is his praise of love.',
    chapters: '16', by: 'Paul',
    know: ['Chapter 13 is read at weddings, but it isn’t about marriage.', 'It says “through a glass, darkly”, and “in the twinkling of an eye”.'],
    remember: '“Faith, hope and love”: the greatest is love.',
  },
  '2-corinthians': {
    text: 'His most personal letter. He defends himself, talks of his beatings and shipwrecks, and asks for money for Jerusalem.',
    chapters: '13', by: 'Paul',
    know: ['Nobody knows what the thorn in his flesh was.', '“Suffer fools gladly” is from here.'],
  },
  galatians: {
    text: 'An angry letter. Christians who aren’t Jews don’t have to follow Jewish law, and he’s amazed that they thought so.',
    chapters: '6', by: 'Paul',
    know: ['He tells how he stood up to Peter.', 'He signs off in his own hand, “with what large letters”.'],
    remember: 'Galatia was in the middle of what is now Turkey.',
  },
  ephesians: {
    text: 'God has brought Jews and everyone else together in one body. It ends with the armour: the shield of faith, the sword of the Spirit.',
    chapters: '6', by: 'Paul, by tradition',
    know: ['“Do not let the sun go down on your anger” is from here.', 'Ephesus had one of the seven wonders, the temple of Artemis.'],
  },
  philippians: {
    text: 'A cheerful thank-you letter, though he’s in prison and may be put to death.',
    chapters: '4', by: 'Paul',
    know: ['It has an early hymn about Jesus in chapter 2.', 'Philippi, in Greece, was the first place he preached in Europe.'],
  },
  colossians: {
    text: 'A warning against clever ideas and extra rules. Christ is enough.',
    chapters: '4', by: 'Paul, by tradition',
    know: ['He had never met the people of Colossae.', 'Luke is called “the beloved doctor” here.'],
    remember: 'Its near twin is Ephesians.',
  },
  '1-thessalonians': {
    text: 'Perhaps the oldest writing in the New Testament, from about AD 50. Those who have died won’t miss the return of Jesus.',
    chapters: '5', by: 'Paul',
    know: ['“Like a thief in the night” is from here.'],
    remember: 'Thessalonica is Thessaloniki, Greece’s second city.',
  },
  '2-thessalonians': {
    text: 'The end hasn’t come yet, so carry on working.',
    chapters: '3', by: 'Paul, by tradition',
    know: ['Lenin was fond of the line about work and food, and it was put in the Soviet constitution.'],
  },
  '1-timothy': {
    text: 'How to run a church, and what sort of person a bishop should be.',
    chapters: '6', by: 'Paul, by tradition',
    know: ['People often drop two words from it: it’s the love of money that’s the root of evil.', '“Take a little wine for your stomach’s sake” is here.'],
    remember: 'Timothy, Titus: letters to church leaders.',
  },
  '2-timothy': {
    text: 'Paul’s goodbye, from prison. Everyone has left him but Luke, and he asks Timothy to come before winter and bring his cloak and books.',
    chapters: '4', by: 'Paul, by tradition',
    know: ['It names Timothy’s mother and grandmother, Eunice and Lois.'],
    remember: '“I have finished the race.”',
  },
  titus: {
    text: 'Instructions for Titus, who has been left in charge on Crete.',
    chapters: '3', by: 'Paul, by tradition',
    know: ['It quotes a Cretan as saying that Cretans are always liars, which is a famous puzzle.'],
  },
  philemon: {
    text: 'His shortest letter, sent back with a runaway slave. It asks the owner to take him back as a brother.',
    chapters: '1', by: 'Paul',
    know: ['The name Onesimus means useful, and Paul makes a joke of it.', 'Both sides quoted it in the arguments over slavery.'],
    remember: 'The shortest of Paul’s letters, so it’s the last.',
  },
  hebrews: {
    text: 'Jesus is greater than angels, Moses and all the priests. Chapter 11 is a roll of the heroes of faith.',
    chapters: '13', by: 'Unknown',
    know: ['An early Christian said that only God knows who wrote it.', 'Its last chapter speaks of entertaining angels without knowing it.'],
    remember: 'Written for Jewish Christians.',
  },
  james: {
    text: 'Good advice about money, gossip and patience. If you believe, show it by what you do.',
    chapters: '5', by: 'James, the brother of Jesus, by tradition',
    know: ['Martin Luther called it a letter of straw.', 'It compares the tongue to a fire.'],
    remember: 'Faith and works.',
  },
  '1-peter': {
    text: 'Comfort for Christians who are picked on for what they believe.',
    chapters: '5', by: 'Peter, by tradition',
    know: ['“Charity covers a multitude of sins” is from here.', 'It calls Rome Babylon.'],
  },
  '2-peter': {
    text: 'A warning about false teachers, and an answer to people who ask why the end is taking so long.',
    chapters: '3', by: 'Peter, by tradition; most think someone later',
    know: ['It says Paul’s letters are hard to understand.', 'It may be the last book of the Bible to be written.'],
  },
  '1-john': {
    text: 'Love one another: whoever says he loves God and hates his brother is a liar.',
    chapters: '5', by: 'John, by tradition',
    know: ['“Perfect love casts out fear” is from here.', 'It doesn’t start or end like a letter.'],
  },
  '2-john': {
    text: 'Thirteen verses about love, and not letting false teachers into the house.',
    chapters: '1', by: 'John, by tradition',
    know: ['The lady may be a person, or a church.'],
  },
  '3-john': {
    text: 'A note to a friend called Gaius, about a troublemaker called Diotrephes who won’t let visitors in.',
    chapters: '1', by: 'John, by tradition',
    know: ['It’s one of the few books that don’t name Jesus.'],
  },
  jude: {
    text: 'A short, fierce attack on people who have crept into the church.',
    chapters: '1', by: 'Jude, a brother of James and Jesus, by tradition',
    know: ['It quotes the Book of Enoch, which isn’t in most Bibles.', 'Much of it is in 2 Peter too.'],
    remember: 'The last letter, just before Revelation.',
  },
  revelation: {
    text: 'Visions of the end: seven seals, four horsemen, a beast, a last battle, and then a new heaven and a new earth.',
    chapters: '22', by: 'John of Patmos',
    know: ['The number of the beast is probably a code for the emperor Nero.', 'Armageddon is named in it.', 'It isn’t called Revelations.'],
    remember: 'The last book, about the last things.',
  },
};
