// The Norse Mythology learning page: what to say about each answer in the quiz (quizzes/norse-gods/data.js), by its id.
//
//   text      a short summary, in our own words
//   family    who they were related to, or where it is
//   kin       the ids of others in the quiz it’s linked with
//   know      a fact or two worth knowing
//   remember  a way to remember it, if there’s a good one
//
// After a change: npm run check-learn

export const MYTHS = {
  odin: {
    text: 'He gave an eye for a drink from the well of wisdom, and hung himself on the world tree for nine nights to learn the runes. He collects dead warriors to fight for him at the end of the world.',
    family: 'Husband of Frigg, father of Thor and Baldr', kin: ['frigg', 'thor', 'baldr', 'hodr', 'vidar', 'sleipnir', 'huginn-and-muninn', 'valhalla'],
    know: ['Wednesday is Woden’s day.', 'He wanders the world as an old man in a cloak and a wide hat, which gave Tolkien the idea for Gandalf.', 'He’ll be eaten by the wolf Fenrir.'],
    remember: 'One eye, two ravens, eight-legged horse.',
  },
  frigg: {
    text: 'The queen of the gods, who knows what will happen but doesn’t say. She made everything in the world promise not to hurt her son Baldr, and forgot only the mistletoe.',
    family: 'Wife of Odin, mother of Baldr and Hodr', kin: ['odin', 'baldr', 'hodr'],
    know: ['Friday is most likely named after her.', 'She and Freyja may once have been the same goddess.'],
    remember: 'Frigg’s day is Friday.',
  },
  thor: {
    text: 'The strongest of the gods, red-bearded and quick to anger, who guards people and gods against the giants. He was the one most loved by ordinary people.',
    family: 'Son of Odin and the Earth, husband of Sif', kin: ['odin', 'sif', 'mjolnir', 'jormungandr'],
    know: ['Thursday is his day.', 'He once dressed as a bride, in Freyja’s clothes, to get back his stolen hammer.', 'He can eat his goats at night and bring them back to life in the morning.'],
    remember: 'Thunder and Thursday go with Thor.',
  },
  loki: {
    text: 'He gets the gods into trouble and often out of it again. After he brought about Baldr’s death they tied him to a rock, where a snake drips poison on him.',
    family: 'Son of a giant, father of Hel, Fenrir and Jörmungandr', kin: ['hel', 'fenrir', 'jormungandr', 'sleipnir', 'baldr'],
    know: ['When his wife goes to empty the bowl that catches the poison, he shakes, and that’s what makes earthquakes.', 'He’s also the mother of a horse, Sleipnir, from when he had turned himself into a mare.'],
  },
  baldr: {
    text: 'The best and brightest of the gods. When he dreamed of his own death, everything in the world swore not to harm him, except the mistletoe. Loki saw to the rest.',
    family: 'Son of Odin and Frigg', kin: ['odin', 'frigg', 'hodr', 'loki', 'hel'],
    know: ['Hel would let him go only if everything in the world wept for him. One giantess wouldn’t.', 'He’ll come back after Ragnarök.'],
  },
  tyr: {
    text: 'When the gods wanted to tie up the wolf Fenrir, the wolf would only agree if one of them put a hand in his mouth. Tyr did, and lost it.',
    family: 'Son of Odin, or of a giant', kin: ['fenrir'],
    know: ['Tuesday is named after him.', 'He may once have been the chief god, as his name just means god.'],
    remember: 'Two hands less one: Tyr’s day is Tuesday.',
  },
  heimdall: {
    text: 'He can see for hundreds of miles by night or day, hear grass growing, and needs less sleep than a bird. He’ll blow his horn when the end comes.',
    family: 'Son of nine mothers, all sisters', kin: ['bifrost', 'loki', 'ragnarok'],
    know: ['He and Loki will kill each other at Ragnarök.', 'One poem says that he fathered the three classes of people: slaves, farmers and nobles.'],
  },
  freyja: {
    text: 'The goddess of love and war both: she takes half of those who die in battle, and Odin gets the rest. She taught him magic.',
    family: 'Daughter of Njord, twin of Freyr', kin: ['freyr', 'njord'],
    know: ['Her necklace, made by four dwarfs, cost her a night with each of them.', 'She weeps tears of gold for her missing husband.'],
    remember: 'Cats pull her chariot.',
  },
  freyr: {
    text: 'He ruled the sunshine, the rain and the harvest. He gave away his sword, which could fight on its own, to win a giant’s daughter, and will miss it at Ragnarök.',
    family: 'Son of Njord, twin of Freyja', kin: ['freyja', 'njord', 'surtr'],
    know: ['He had a ship that could be folded up like a cloth and put in a pocket.', 'The kings of Sweden said he was their ancestor.'],
  },
  njord: {
    text: 'He came to live with the Æsir as a hostage, after the war between the two tribes of gods. Sailors and fishermen prayed to him.',
    family: 'Father of Freyr and Freyja, husband of Skadi', kin: ['freyr', 'freyja', 'skadi'],
    know: ['Skadi chose him by his feet, which were all she was allowed to see.', 'He couldn’t stand the wolves in her mountains, nor she the gulls by his sea, so they lived apart.'],
  },
  bragi: {
    text: 'The poet of the gods, who welcomes dead heroes to Valhalla.',
    family: 'Husband of Idun', kin: ['idun', 'valhalla'],
    know: ['He may have been a real man, a poet of the 9th century called Bragi Boddason.'],
  },
  idun: {
    text: 'She kept the apples that stopped the gods growing old. When a giant carried her off, they went grey at once.',
    family: 'Wife of Bragi', kin: ['bragi', 'loki'],
    know: ['Loki had helped the giant to take her, and had to fly to get her back. He turned her into a nut and carried her home.'],
  },
  sif: {
    text: 'Loki cut off all her hair for a joke. To save his skin he had dwarfs make her new hair out of real gold, which grew like any other.',
    family: 'Wife of Thor', kin: ['thor', 'loki', 'mjolnir'],
    know: ['The dwarfs made Thor’s hammer at the same time, in a contest that Loki had started.'],
    remember: 'Her golden hair may stand for ripe corn.',
  },
  hel: {
    text: 'Odin sent her down to rule the dead who hadn’t died in battle. She was half the colour of flesh and half blue.',
    family: 'Daughter of Loki', kin: ['loki', 'fenrir', 'jormungandr', 'baldr'],
    know: ['The English word hell comes from the same root.', 'Her dish was called Hunger, and her knife Famine.'],
  },
  hodr: {
    text: 'He couldn’t see, so he couldn’t join in when the gods threw things at Baldr for fun. Loki put the mistletoe in his hand and helped him to aim.',
    family: 'Son of Odin, brother of Baldr', kin: ['baldr', 'loki', 'odin'],
    know: ['A brother was born just to avenge Baldr, and killed Hodr when he was one night old.', 'He and Baldr will come back together.'],
  },
  vidar: {
    text: 'He hardly speaks. When Fenrir swallows Odin, he’ll put his foot in the wolf’s lower jaw and tear its mouth apart.',
    family: 'Son of Odin and a giantess', kin: ['odin', 'fenrir'],
    know: ['His shoe is made from all the scraps that people cut off when they make their own.', 'He lives through Ragnarök.'],
  },
  skadi: {
    text: 'She came to Asgard in full armour to avenge her father. The gods offered her a husband instead, and had to make her laugh.',
    family: 'A giant’s daughter, wife of Njord', kin: ['njord', 'loki'],
    know: ['Loki made her laugh by tying himself to a goat.', 'Scandinavia may be named after her.'],
  },
  fenrir: {
    text: 'He grew so fast that the gods were afraid of him. He broke two chains, but not the third, a ribbon made by dwarfs out of impossible things.',
    family: 'Son of Loki', kin: ['loki', 'tyr', 'odin', 'vidar'],
    know: ['The ribbon was made of the sound of a cat’s step, a woman’s beard, the roots of a mountain, a bear’s sinews, a fish’s breath and a bird’s spit.', 'He’ll swallow Odin.'],
  },
  jormungandr: {
    text: 'Odin threw the serpent into the sea, where it grew until it went all round the world and could bite its own tail.',
    family: 'Child of Loki', kin: ['loki', 'thor'],
    know: ['Thor nearly caught it once, fishing with an ox’s head.', 'They’ll kill each other at Ragnarök. Thor will walk nine steps before its poison gets him.'],
  },
  sleipnir: {
    text: 'The best of all horses, grey and with eight legs. He carries Odin over sea and through the air, and even to the land of the dead.',
    family: 'Child of Loki and a giant’s stallion', kin: ['odin', 'loki'],
    know: ['Loki had turned himself into a mare to lead the stallion away from its work.', 'A horseshoe-shaped canyon in Iceland is said to be his hoofprint.'],
  },
  'huginn-and-muninn': {
    text: 'They fly over the whole world each day, and come back to sit on Odin’s shoulders and tell him what they’ve seen.',
    family: 'Odin’s birds', kin: ['odin'],
    know: ['Odin says in a poem that he fears for Thought, but even more for Memory.'],
    remember: 'Hug sounds like the Norse word for mind, and Muninn is like memory.',
  },
  valkyries: {
    text: 'Their name means choosers of the slain. They ride over battles, take the best of the dead to Valhalla, and serve them mead.',
    family: 'Odin’s servants', kin: ['odin', 'valhalla'],
    know: ['Wagner’s Ride of the Valkyries is about them.', 'One, Brynhildr, was put to sleep in a ring of fire for disobeying Odin.'],
  },
  ymir: {
    text: 'He was made from melting ice, before there was a world. Odin and his brothers killed him and built it out of him.',
    family: 'The first of the giants', kin: ['odin', 'niflheim', 'muspelheim', 'midgard'],
    know: ['His blood became the sea, his bones the mountains, his skull the sky and his brains the clouds.', 'He was fed by a cow, who licked the first god out of the ice.'],
  },
  'ni-hoggr': {
    text: 'A dragon under the world tree, who chews its roots and the bodies of the dead.',
    family: 'Lives below Niflheim', kin: ['yggdrasil', 'ratatoskr', 'niflheim'],
    know: ['He quarrels all the time with the eagle at the top of the tree.', 'He’s still flying at the end of the poem about Ragnarök.'],
  },
  ratatoskr: {
    text: 'He runs up and down the world tree with rude messages between the eagle at the top and the dragon at the bottom, and keeps the quarrel going.',
    family: 'Lives on Yggdrasil', kin: ['yggdrasil', 'ni-hoggr'],
    know: ['His name probably means drill-tooth.'],
  },
  surtr: {
    text: 'He guards the land of fire until the end of the world, when he’ll kill Freyr and burn everything.',
    family: 'A giant of Muspelheim', kin: ['muspelheim', 'freyr', 'ragnarok'],
    know: ['The island of Surtsey, which rose out of the sea off Iceland in 1963, is named after him.'],
  },
  norns: {
    text: 'They sit by a well under the world tree, decide how long everyone will live, and water the tree.',
    family: 'Three of them: Urd, Verdandi and Skuld', kin: ['yggdrasil'],
    know: ['Their names are often taken as what has been, what is and what shall be.', 'The witches in Macbeth are cousins of theirs: weird is the Old English word for fate.'],
  },
  yggdrasil: {
    text: 'The tree at the centre of everything. Its three roots go to the gods, the giants and the land of the dead, and each has a well.',
    family: 'Holds the nine worlds', kin: ['odin', 'norns', 'ni-hoggr', 'ratatoskr', 'asgard', 'midgard'],
    know: ['Its name probably means Odin’s horse, because he hung on it.', 'Four deer eat its leaves.'],
  },
  asgard: {
    text: 'Where the gods live, each in a hall of their own, behind a wall built by a giant.',
    family: 'Joined to Midgard by Bifröst', kin: ['bifrost', 'valhalla', 'odin'],
    know: ['The giant had asked for the Sun, the Moon and Freyja as his pay. Loki made sure he finished late.'],
    remember: 'The -gard is like garden or yard: a place with a fence.',
  },
  midgard: {
    text: 'The middle world, made from Ymir’s eyebrows to keep people safe from the giants. The great serpent lies in the sea around it.',
    family: 'The world of people', kin: ['ymir', 'jormungandr', 'asgard'],
    know: ['The first man and woman, Ask and Embla, were made from two trees.', 'The same word in Old English gave Tolkien his Middle-earth.'],
  },
  jotunheim: {
    text: 'The cold, wild land of the giants, to the east of ours. Thor often goes there to fight them.',
    family: 'The world of the giants', kin: ['thor', 'skadi'],
    know: ['In one tale Thor wrestles an old woman there and loses, because she’s Old Age.', 'Norway’s highest mountains are called Jotunheimen.'],
  },
  muspelheim: {
    text: 'A land of flames to the south. Its sparks became the Sun, the Moon and the stars.',
    family: 'The world of fire', kin: ['surtr', 'niflheim', 'ymir'],
    know: ['When its heat met the ice of Niflheim, the drops became Ymir.'],
  },
  niflheim: {
    text: 'One of the two worlds that were there before all the others, with the spring that eleven rivers come from.',
    family: 'The world of ice', kin: ['muspelheim', 'hel', 'ymir', 'ni-hoggr'],
    know: ['Hel’s kingdom is there, or below it.'],
    remember: 'The first part means mist, like nebula.',
  },
  valhalla: {
    text: 'The hall of the slain, with 540 doors. Odin’s warriors fight each other all day, get better by evening, and feast all night.',
    family: 'In Asgard', kin: ['odin', 'valkyries', 'asgard'],
    know: ['They eat the same boar every night, and it’s alive again in the morning.', 'At Ragnarök 800 will march out of each door.'],
  },
  bifrost: {
    text: 'The gods ride over it every day to their court. The red in it is fire, to keep the giants off.',
    family: 'Joins Asgard to Midgard', kin: ['heimdall', 'asgard', 'midgard'],
    know: ['It will break under the giants when they come to Ragnarök.'],
  },
  mjolnir: {
    text: 'It never misses and always comes back. The handle is a bit too short, because Loki, as a fly, bit the dwarf who was making it.',
    family: 'Thor’s', kin: ['thor', 'sif', 'loki'],
    know: ['Vikings wore little hammers round their necks, some made in the same moulds as Christian crosses.'],
  },
  ragnarok: {
    text: 'Three winters come with no summer between them. Then the giants and monsters attack, the gods fight them and most of both die, and the world burns and sinks into the sea.',
    family: 'The end of the gods', kin: ['odin', 'fenrir', 'thor', 'jormungandr', 'heimdall', 'loki', 'surtr', 'vidar'],
    know: ['Afterwards a new green world rises, with a few of the gods and two people who hid in a tree.', 'Wagner’s opera about it is called Twilight of the Gods.'],
  },
};
