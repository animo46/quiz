// The Roman Gods learning page: what to say about each answer in the quiz (quizzes/roman-gods/data.js), by its id.
//
//   text      a short summary, in our own words
//   family    who they were related to
//   signs     how to tell them in pictures
//   kin       the ids of others in the quiz it’s linked with
//   stories   the stories: [title, text] for each. Say who everyone is: people read these one at a time
//   fits      where that comes in the wider story
//   know      a fact or two worth knowing, if there’s more to say
//   remember  a way to remember it, if there’s a good one
//
// After a change: npm run check-learn

export const GODS = {
  jupiter: {
    family: 'Son of Saturn, husband and brother of Juno', signs: 'Thunderbolt, eagle', kin: ['saturn', 'juno', 'neptune', 'pluto', 'mars'],
    text: 'Jupiter was the chief god of Rome, the ruler of the sky and the protector of the state. He was the son of Saturn, and the husband and brother of Juno. The Greeks called him Zeus.',
    stories: [
      ['How he overthrew his father', 'The Romans took over the Greek story of how Jupiter came to power. His father Saturn, the Greek Cronus, swallowed his children because he had been told that one would overthrow him. Jupiter was hidden, grew up and beat him. In the Roman version Saturn then fled to Italy and was welcomed there.'],
      ['His great temple in Rome', 'Jupiter’s great temple stood on the Capitoline Hill, and he shared it with Juno and Minerva. Consuls began their year of office there. A general who had won a great victory rode through the city to the temple in a triumph, dressed as Jupiter, with his face painted red.'],
      ['The old couple he rewarded', 'Jupiter and Mercury once went about dressed as poor travellers. A thousand homes turned them away. Only an old couple, Baucis and Philemon, took them in and shared the little they had. The gods flooded the town but turned the couple’s hut into a temple, and let them die at the same moment, as two trees side by side.'],
    ],
    fits: 'Jupiter is at the head of the Roman gods, as Zeus is of the Greek ones. But the Romans cared less about his love affairs than about his promises. In the Aeneid, Virgil’s poem about how the Trojan hero Aeneas reached Italy, he tells Venus that her son Aeneas’s people, the Romans, will have an empire without end.',
    know: ['Thursday was his day: jeudi in French, giovedì in Italian.'],
    remember: '“By Jove” means by Jupiter.',
  },
  juno: {
    family: 'Daughter of Saturn, wife and sister of Jupiter', signs: 'Peacock, goatskin cloak', kin: ['jupiter', 'saturn', 'mars', 'vulcan'],
    text: 'Juno was the queen of the Roman gods. She looked after marriage and women, and the city of Rome as well. She was the wife and sister of Jupiter, and the daughter of Saturn. The Greeks called her Hera.',
    stories: [
      ['Why she hated Aeneas', 'In the Aeneid, Virgil’s poem about how the Trojan hero Aeneas reached Italy, Juno hates the Trojans, partly because the Trojan prince Paris had judged Venus more beautiful. She also loves Carthage, and knows that Rome will destroy it one day. So she sends storms and wars against Aeneas, the Trojan who is on his way to start the Roman people. In the end she gives in, on condition that the Trojans take the name and language of the Latins.'],
      ['The geese that saved Rome', 'In about 390 BC the Gauls captured the city, except for the Capitoline Hill. One night they climbed it in silence. The guards and dogs slept on, but the sacred geese at Juno’s temple cackled and woke a soldier, Marcus Manlius, who pushed the first climbers off.'],
    ],
    fits: 'Juno is one of the three gods who shared the great temple on Rome’s Capitoline Hill, with Jupiter and Minerva. She is an enemy at the beginning of Rome’s legend and one of its protectors in its history. She was also the mother of Mars, and so the grandmother of Romulus, who founded the city.',
    know: ['June is named after her, and was a lucky month to marry.', 'Rome’s coins were made at her temple as Juno Moneta, which gives us the word money.'],
    remember: 'June brides.',
  },
  neptune: {
    family: 'Son of Saturn', signs: 'Trident', kin: ['saturn', 'jupiter', 'pluto'],
    text: 'Neptune was the Roman god of the sea, a son of Saturn and a brother of Jupiter and Pluto. At first he was a god of springs and fresh water. When the Romans matched him with the Greek Poseidon he took on the sea and horses.',
    stories: [
      ['How he saved Aeneas from a storm', 'At the start of the Aeneid, Virgil’s poem about how the Trojan hero Aeneas reached Italy, Juno has the winds let loose on the ships of Aeneas, a Trojan prince whom she hates. Neptune puts his head above the waves, furious that someone is giving orders in his sea. He sends the winds home, calms the water and pushes the ships off the rocks with his trident. That is how Aeneas lives to reach Carthage, and later Italy.'],
      ['How he came to rule the sea', 'Like the Greek gods, Neptune and his brothers Jupiter and Pluto divided everything between them after they had beaten their father Saturn. Jupiter had the sky, Neptune the sea and Pluto the land of the dead.'],
    ],
    fits: 'Most of Neptune’s stories are Poseidon’s with a new name. What is truly Roman is his feast in July, the Neptunalia. It came at the hottest, driest time of year, when people needed water, and they drank wine in huts made of branches.',
    know: ['The planet, which looks blue, has his name.'],
    remember: 'The trident is on most pictures of him.',
  },
  ceres: {
    family: 'Daughter of Saturn, mother of Proserpina', signs: 'Ears of corn, torch', kin: ['proserpina', 'saturn', 'pluto'],
    text: 'Ceres was the Roman goddess of corn and the harvest. She was a daughter of Saturn, a sister of Jupiter, and the mother of Proserpina. The Greeks called her Demeter.',
    stories: [
      ['How she lost her daughter', 'Pluto, the god of the dead, carried off Proserpina while she was picking flowers in Sicily. Ceres lit two pine trees at the fires of Etna and searched the whole world with them. When she found out, she let the crops die until Jupiter agreed that Proserpina could spend part of each year above the ground. While she is away it is winter.'],
      ['The goddess of ordinary people', 'Ceres belonged to the ordinary people of Rome, the plebeians. Her temple on the Aventine Hill was built after a famine in the 490s BC. Their officials kept their records there, and it was a place where the poor were given bread.'],
    ],
    fits: 'Ceres’s story is the Greek myth of Demeter and Persephone, which the Romans moved to Sicily, where much of their corn came from. In Rome’s own history she stands for one side in the long struggle between the plebeians and the nobles.',
    know: ['Our word cereal comes from her name.', 'At her games foxes were let loose with burning torches tied to their tails.', 'The largest object in the asteroid belt is called Ceres.'],
    remember: 'Ceres gives us cereal.',
  },
  minerva: {
    family: 'Daughter of Jupiter', signs: 'Owl, helmet, olive tree', kin: ['jupiter', 'juno'],
    text: 'Minerva was the Roman goddess of wisdom, and of everyone who worked with their skill: teachers, doctors, weavers and craftsmen. She was a daughter of Jupiter. The Greeks called her Athena, and from her Minerva took on war as well.',
    stories: [
      ['Born from Jupiter’s head', 'As in the Greek story, Minerva had no ordinary birth. Jupiter had a terrible headache, Vulcan split his skull open, and Minerva stepped out, fully grown and dressed for battle.'],
      ['The statue from Troy', 'A small wooden statue of Minerva, the Palladium, had fallen from the sky, and Troy could not be taken while it was inside. In the Roman version Aeneas, the Trojan prince, brought it to Italy. It was kept in the temple of Vesta in the Forum to keep Rome safe. When the temple caught fire in 241 BC, the chief priest ran in to save it and is said to have been blinded.'],
    ],
    fits: 'Minerva shared the great temple on the Capitoline Hill with Jupiter and Juno, so she was one of the three gods closest to the Roman state. Most of her adventures belong to Athena. Her own feast, in March, was a holiday for schools and craftsmen.',
    know: ['At Bath she was joined with a local goddess, as Sulis Minerva.', 'Her owl is the usual badge of wisdom.'],
  },
  apollo: {
    family: 'Son of Jupiter, twin of Diana', signs: 'Lyre, bow, laurel', kin: ['diana', 'jupiter'],
    text: 'Apollo was the god of healing, music, prophecy and light. He was a son of Jupiter, and the twin brother of Diana. He is the only great god to have the same name in Greece and in Rome.',
    stories: [
      ['How he came to Rome', 'The Romans had no god of their own like Apollo. During a plague in the 430s BC they promised Apollo a temple if it ended, and opened it in 431 BC. So he came to Rome as a healer.'],
      ['The Sibyl’s books', 'Apollo loved the Sibyl of Cumae, a prophetess near Naples. She asked to live as many years as there were grains in a heap of dust, but forgot to ask to stay young, and shrank until she could hang in a jar. In another story she offered nine books of prophecy to a king of Rome, Tarquin. He said that they cost too much. She burned three, then three more, and he paid the full price for the last three. Rome used them for centuries.'],
    ],
    fits: 'In the Aeneid, Virgil’s poem about how the Trojan hero Aeneas reached Italy, it is Apollo’s Sibyl who takes Aeneas down to the underworld to see Rome’s future. The emperor Augustus chose Apollo as his protector, said that the god had helped him to beat Antony and Cleopatra at Actium in 31 BC, and built him a temple next to his own house.',
    remember: 'NASA named the Moon missions after him, though it was his sister Diana who was goddess of the Moon.',
  },
  diana: {
    family: 'Daughter of Jupiter, twin of Apollo', signs: 'Bow, deer, crescent moon', kin: ['apollo', 'jupiter', 'luna'],
    text: 'Diana was the Roman goddess of woods and wild animals, of the Moon, and of women in childbirth. She was a daughter of Jupiter and the twin sister of Apollo. The Greeks called her Artemis.',
    stories: [
      ['Her strange priest at Nemi', 'At Nemi, a lake in the hills near Rome, Diana had a sacred grove. Its priest was called the King of the Wood, and he was always a runaway slave. To get the job, a man had to break a branch from a certain tree and then kill the priest before him. He kept it until someone stronger came. The Romans said that the first one was Hippolytus, a son of the Greek hero Theseus, whom Diana had brought back from the dead.'],
      ['The hunter she turned into a stag', 'The Roman poet Ovid tells how a hunter, Actaeon, came by accident on Diana bathing. She turned him into a stag, and his own dogs killed him.'],
    ],
    fits: 'Diana was an old Italian goddess before she was matched with Artemis and took over her stories. Her temple on the Aventine Hill was said to have been built by one of Rome’s early kings, Servius Tullius, for all the Latin peoples to share. He had been born a slave, and slaves had a holiday on her feast in August.',
    know: ['The strange rule at Nemi is the start of The Golden Bough, James Frazer’s famous book about myths.', 'Her temple at Ephesus, as Artemis, was one of the seven wonders of the ancient world.'],
  },
  mars: {
    family: 'Son of Juno', signs: 'Spear, shield, wolf', kin: ['juno', 'venus', 'quirinus', 'bellona'],
    text: 'Mars was the Roman god of war, and also guarded the fields. He was the son of Juno, and the father of Romulus and Remus, the twins who began Rome. The Greeks called him Ares, but the Romans respected Mars far more.',
    stories: [
      ['Father of the twins', 'Rhea Silvia was a princess of Alba Longa. Her uncle had stolen the throne from her father, and made her a Vestal Virgin so that she would have no children. Mars came to her, and she had twin boys. The uncle had them thrown into the Tiber. They were washed ashore, and a wolf, the animal of Mars, fed them until a shepherd found them.'],
      ['The founding of Rome', 'When Romulus and Remus grew up they put their grandfather back on his throne, and decided to build a city of their own. They quarrelled over where, and Romulus killed Remus. He became the first king of Rome, in 753 BC by tradition.'],
      ['The shield that kept Rome safe', 'In the time of the second king, Numa, a shield fell from the sky, and Rome would be safe as long as it was kept. Numa had eleven copies made so that no thief could tell which was real. Each March, Mars’s priests danced through the streets with all twelve.'],
    ],
    fits: 'Mars is second only to Jupiter in Rome, because every Roman could call himself a child of Mars. His story follows on from that of Venus: Rhea Silvia was descended from Venus’s son Aeneas, so the Romans said that they came from the gods of both love and war.',
    know: ['March is named after him: it was when the army set off to fight.', 'Tuesday is mardi in French, after him.'],
    remember: 'March and Martial both come from Mars.',
  },
  venus: {
    family: 'Mother of Cupid and Aeneas, wife of Vulcan', signs: 'Doves, roses, myrtle', kin: ['cupid', 'mars', 'vulcan'],
    text: 'Venus was the Roman goddess of love and beauty. She was married to Vulcan, the god of fire, but loved Mars. She was the mother of Cupid, and of Aeneas, the Trojan from whom the Romans said they came. The Greeks called her Aphrodite.',
    stories: [
      ['Mother of the Romans', 'Venus fell in love with a Trojan, Anchises, and Aeneas was their son. When the Greeks burned Troy she showed him the way out through the flames. All through the Aeneid, Virgil’s poem about Aeneas, she watches over his journey to Italy, against the anger of Juno. She makes Dido, Queen of Carthage, fall in love with him so that he’ll be safe there, which ends in Dido’s death. She has her husband Vulcan make him a shield with Rome’s future on it.'],
      ['Venus and Adonis', 'Venus loved a young hunter, Adonis, and begged him to stay away from dangerous animals. He didn’t listen, and a boar killed him. She turned his blood into the anemone, a flower that the wind soon blows away.'],
    ],
    fits: 'Venus’s stories are mostly Aphrodite’s, but in Rome she matters more, as the mother of the whole people. Romulus came from her family through Aeneas. Julius Caesar said that his did as well, through Aeneas’s son Iulus, and built her a temple in 46 BC.',
    know: ['Friday is vendredi in French, after her.'],
  },
  vulcan: {
    family: 'Son of Juno, husband of Venus', signs: 'Hammer, anvil', kin: ['venus', 'juno'],
    text: 'Vulcan was the Roman god of fire, both the kind that destroys and the kind a blacksmith uses. He was a son of Juno and the husband of Venus. The Greeks called him Hephaestus.',
    stories: [
      ['The shield he made for Aeneas', 'In the Aeneid, Virgil’s poem about how the Trojan hero Aeneas reached Italy, Venus asks her husband, Vulcan, to make weapons for her son Aeneas, who isn’t his child. She charms him into it. In his forge under a volcano, the one-eyed Cyclopes stop work on Jupiter’s thunderbolts to make a great shield. On it are scenes from Rome’s future: the wolf with Romulus and Remus, the Gauls climbing the Capitol, and the emperor Augustus winning at Actium. Aeneas admires it without knowing what any of it means.'],
      ['His son, the monster Cacus', 'Vulcan had a fire-breathing son, Cacus, who lived in a cave on the site of Rome and ate people. When Hercules came by with a herd of cattle, Cacus stole some and dragged them in backwards by their tails to hide the tracks. Hercules heard one moo, tore the top off the hill and strangled him.'],
    ],
    fits: 'Fire was a real danger in a crowded city, so Vulcan’s temple was kept outside the walls. Many of his stories are those of Hephaestus, but Cacus and the shield tie him to the ground that Rome was built on.',
    know: ['The word volcano comes from him: his forge was said to be under Etna, or the island of Vulcano.', 'His feast was on 23 August, the day before the old date for the eruption of Vesuvius in AD 79.'],
    remember: 'Vulcan gives us volcano.',
  },
  mercury: {
    family: 'Son of Jupiter', signs: 'Winged sandals, staff with two snakes, purse', kin: ['jupiter'],
    text: 'Mercury was the Roman god of shopkeepers, travellers and thieves, and the messenger of the gods. He was a son of Jupiter and Maia. His name comes from the Latin word for goods for sale, as in merchant. The Greeks called him Hermes.',
    stories: [
      ['His message to Aeneas', 'In the Aeneid, a poem by the Roman writer Virgil, the Trojan prince Aeneas has settled down in Carthage with its queen, Dido, and forgotten that he is meant to go to Italy. Jupiter sends Mercury, who puts on his winged sandals, finds Aeneas laying out houses for someone else’s city, and tells him to go. Aeneas leaves, and Dido kills herself.'],
      ['The man he turned to stone', 'The Roman poet Ovid tells how Mercury, as a baby, stole Apollo’s cattle. An old man called Battus saw him, and took a cow to keep quiet. Mercury came back in disguise and offered him a bigger bribe to tell. Battus told, and Mercury turned him into a stone.'],
    ],
    fits: 'Mercury came to Rome with trade. His temple was opened in 495 BC, at a time when the city needed to bring in corn, and shopkeepers sprinkled themselves with water from his spring. His stories are those of Hermes, but in Rome he was first of all a god of business.',
    know: ['The planet that moves fastest and the metal that runs are both named after him.', 'Wednesday is mercredi in French, after him.'],
    remember: 'Merchant, market and Mercury all go together.',
  },
  vesta: {
    family: 'Daughter of Saturn', signs: 'A flame, a donkey', kin: ['saturn', 'lares'],
    text: 'Vesta was the Roman goddess of the hearth, at home and for the whole city. She was a daughter of Saturn and a sister of Jupiter. The Greeks called her Hestia.',
    stories: [
      ['The fire that couldn’t go out', 'Vesta’s round temple in the Forum had no statue, only a fire that was never allowed to die. Six priestesses, the Vestal Virgins, looked after it for thirty years each. If it went out, Rome was in danger, and the Vestal at fault was whipped. They had great honour, but one who broke her vow not to have sex could be buried alive.'],
      ['How a donkey saved her', 'The Roman poet Ovid tells how Priapus, a rude garden god, crept up on Vesta while she was asleep after a feast. A donkey brayed and woke her, and he ran. On her feast day in June donkeys were given a day off and hung with bread and violets.'],
    ],
    fits: 'Vesta has few stories, but she is there at the start of Rome’s. The fire was said to have come from Troy with Aeneas, and Rhea Silvia, the mother of Romulus and Remus, was a Vestal Virgin. It burned for about a thousand years, until a Christian emperor, Theodosius, had it put out in the 390s.',
    know: ['Swan Vestas matches are named after her.'],
    remember: 'Swan Vestas light fires.',
  },
  pluto: {
    family: 'Son of Saturn, husband of Proserpina', signs: 'Two-pronged fork, Cerberus', kin: ['proserpina', 'saturn', 'jupiter', 'neptune', 'ceres'],
    text: 'Pluto was the Roman god of the dead, and of the wealth that lies under the ground. He was a son of Saturn, and a brother of Jupiter and Neptune. His name comes from the Greek word for riches, and the Greeks called him Hades as well.',
    stories: [
      ['Why he carried off Proserpina', 'The Roman poet Ovid tells how Pluto came up to Sicily to see whether earthquakes had cracked the roof of his kingdom. Venus was annoyed that the dead had no love in them, and told her son Cupid to shoot him. Pluto fell in love at once with Proserpina, the daughter of Ceres, who was picking flowers. He carried her off in his chariot to be his queen.'],
      ['What his kingdom was like', 'In the Aeneid, a poem by the Roman writer Virgil, the Trojan prince Aeneas goes down to Pluto’s kingdom while still alive. He crosses the river Styx in the boat of Charon, the ferryman, gets past the three-headed dog Cerberus, and meets the ghosts of people he has known. In the happy fields of Elysium his father shows him the Romans waiting to be born.'],
    ],
    fits: 'Pluto’s kingdom was his share when the three brothers divided the world after beating Saturn. The Romans also called him Dis, and kept a pit in the city that was opened on three days a year to let the spirits out.',
    know: ['An 11-year-old girl from Oxford, Venetia Burney, suggested his name for the planet in 1930. It’s now called a dwarf planet.'],
    remember: 'The furthest and darkest planet, as it then was, for the god of the dark.',
  },
  bacchus: {
    family: 'Son of Jupiter', signs: 'Vine leaves, wine cup, leopard', kin: ['jupiter'],
    text: 'Bacchus was the Roman god of wine and of letting go. He was a son of Jupiter and a mortal princess, Semele. The Greeks called him Dionysus, and Bacchus as well. The Romans matched him with an old Italian god called Liber, the free one.',
    stories: [
      ['How he married Ariadne', 'Ariadne, a princess of Crete, had helped the hero Theseus to kill the Minotaur, and he left her asleep on the island of Naxos. Bacchus arrived with his leopards and dancers and married her. He threw her crown into the sky, where it became a ring of stars. Titian’s painting of the moment is in the National Gallery in London.'],
      ['Why Rome banned his meetings', 'The followers of Bacchus in Italy met in secret at night. In 186 BC a young man’s girlfriend told the authorities that they were plotting crimes. The Senate panicked. Thousands of people were arrested and many put to death, and the meetings were banned except with special leave.'],
    ],
    fits: 'The stories of Bacchus are those of Dionysus, the last god to join the family on Olympus. The scandal belongs to Roman history. It shows how the Romans felt about foreign gods: glad to have them, but only under control.',
    know: ['A bacchanal is still a wild party.'],
  },
  cupid: {
    family: 'Son of Venus', signs: 'Bow and arrows, wings', kin: ['venus', 'mars'],
    text: 'Cupid was the Roman god of desire, a boy with wings whose arrows make people fall in love. He was the son of Venus, the goddess of love. The Greeks called him Eros.',
    stories: [
      ['Cupid and Psyche', 'Psyche was a king’s daughter, so beautiful that people stopped worshipping Venus. Venus told Cupid to make her love a monster, but he fell in love with her. He took her to a palace and came only at night, and she was never to look at him. Her jealous sisters said that he must be a snake. She lit a lamp and saw a beautiful god, but a drop of hot oil woke him, and he left. Venus set her impossible tasks, the last of them in the underworld. In the end Jupiter made her immortal, and they were married.'],
      ['How he made Queen Dido fall in love', 'In the Aeneid, Virgil’s poem about how the Trojan hero Aeneas reached Italy, Venus wants Dido, Queen of Carthage, to be kind to her other son, Aeneas. She sends Cupid disguised as Aeneas’s little boy. He sits on Dido’s lap, and by the end of dinner she is in love. When Aeneas leaves, she kills herself.'],
    ],
    fits: 'Cupid is a half-brother of Aeneas, whose descendants founded Rome. The tale of Psyche comes much later, from The Golden Ass, a novel by Apuleius of the 2nd century AD. Its beast in a palace and jealous sisters are early signs of Beauty and the Beast.',
    know: ['He’s said to have two kinds of arrow, gold for love and lead for dislike.'],
    remember: 'He’s still on Valentine’s cards.',
  },
  saturn: {
    family: 'Father of Jupiter, Neptune, Pluto, Juno, Ceres and Vesta', signs: 'Sickle', kin: ['jupiter', 'neptune', 'pluto', 'juno', 'ceres', 'vesta', 'caelus', 'terra'],
    text: 'Saturn was an old Roman god of sowing and the harvest, and the father of Jupiter, Neptune, Pluto, Juno, Ceres and Vesta. He was matched with the Greek Cronus.',
    stories: [
      ['How Jupiter overthrew him', 'As the Greek Cronus, Saturn cut down his own father, Caelus, the sky, and took his place. He was told that his child would do the same to him, so he swallowed each one at birth. His wife hid Jupiter, who grew up and overthrew him.'],
      ['His golden age in Italy', 'In the Greek story Cronus, the god matched with Saturn, is locked up after his son beats him. In the Roman one Saturn escapes by ship to Italy, where Janus, the god of doorways, takes him in. He settled on the hill that became the Capitol, taught people to farm, and ruled so well that nobody needed laws, locks or work.'],
      ['His feast in December', 'The Romans remembered the time when Saturn ruled Italy as a golden age. Every December they brought it back for a few days, at a feast called the Saturnalia. Shops and courts closed. People gave each other candles and little figures, played games for money, and masters waited on their slaves at table. The poet Catullus called it the best of days.'],
    ],
    fits: 'Saturn is the link between the Greek tale of how the gods came to power and the land where Rome would stand. The Romans hoped that his golden age would return. The poet Virgil says in the Aeneid that the emperor Augustus will bring it back.',
    know: ['The Saturnalia was in late December, and Christmas took over some of its customs.', 'The state’s treasure was kept in his temple in the Forum.'],
    remember: 'Saturday is his day.',
  },
  janus: {
    family: 'None in most stories', signs: 'Two faces, a key',
    text: 'Janus was the Roman god of doorways, beginnings and endings. He has two faces, one looking back and one forward. The Greeks had no god like him.',
    stories: [
      ['How he welcomed Saturn', 'Janus was said to have been an early king in Italy. When Saturn, thrown out of heaven by his son Jupiter, came up the Tiber in a ship, Janus welcomed him and shared his kingdom. Old Roman coins had Janus’s two faces on one side and a ship on the other.'],
      ['How he saved Rome', 'When Romulus was king, his men had carried off the women of their neighbours, the Sabines, who came to get them back. A girl called Tarpeia let them in. As they rushed through a gate, Janus made a spring of boiling water burst out in front of them, and they fled.'],
      ['The temple doors that showed peace or war', 'The doors of Janus’s temple in the Forum stood open when Rome was at war and shut when it was at peace. They were hardly ever shut. Augustus was proud that it happened three times while he ruled.'],
    ],
    fits: 'Because Janus was the god of beginnings, the Romans named him first in every prayer, even before Jupiter. His stories come at the start of things too, before Jupiter’s rule and in the first years of the city.',
    remember: 'January, which looks back at the old year and on to the new.',
  },
  proserpina: {
    family: 'Daughter of Ceres, wife of Pluto', signs: 'Pomegranate, torch', kin: ['ceres', 'pluto'],
    text: 'Proserpina was the Roman goddess of spring and the queen of the underworld. She was a daughter of Ceres, the goddess of corn, and Jupiter, and the wife of Pluto, who ruled the dead. The Greeks called her Persephone.',
    stories: [
      ['Carried off from Sicily', 'Proserpina was picking violets and lilies by a lake at Enna, in the middle of Sicily. Pluto, whom Cupid had just shot with an arrow, saw her and dragged her into his chariot. A water nymph, Cyane, tried to stop him, and wept until she turned into water herself.'],
      ['Why she can’t stay with her mother', 'Ceres searched the world for her daughter, and in her anger let the crops fail. Jupiter said that Proserpina could come home if she had eaten nothing. But she had eaten seven pomegranate seeds from Pluto’s garden. A boy called Ascalaphus had seen her, and told. She turned him into an owl. So she spends half of each year with her husband and half with her mother.'],
    ],
    fits: 'Proserpina’s story is the Greek story of Persephone, told by the Roman poet Ovid and moved to Sicily. It explains why there are seasons: nothing grows while she is under the ground. She is also there in later stories of the underworld: in the tale of Cupid and Psyche, Venus sends Psyche down to borrow a little of Proserpina’s beauty in a box.',
  },
  aurora: {
    family: 'Sister of Sol and Luna', signs: 'Rosy fingers, chariot', kin: ['sol', 'luna'],
    text: 'Aurora was the Roman goddess of the dawn. She rises each morning and rides across the sky to say that the Sun is coming. She was the sister of Sol, the Sun, and Luna, the Moon. The Greeks called her Eos.',
    stories: [
      ['The man who grew old for ever', 'Aurora fell in love with Tithonus, a prince of Troy, and asked Jupiter to make him immortal. She forgot to ask that he stay young. He got older and older and weaker and weaker, until she turned him into a cicada.'],
      ['Her son’s death in the Trojan War', 'Aurora and Tithonus’s son Memnon, King of Ethiopia, fought for Troy and was killed by the Greek hero Achilles. Aurora begged Jupiter for some honour for him, and birds rose from the smoke of his funeral fire. The dew is her tears.'],
      ['The hunter she carried off', 'The Roman poet Ovid says that Aurora also carried off a young hunter, Cephalus, who wouldn’t stop talking about his wife. She let him go in a temper and made him doubt her. In the end he killed his wife by accident with a magic spear.'],
    ],
    fits: 'Aurora’s stories are those of the Greek Eos, retold by Roman poets. Through Tithonus she is part of the royal family of Troy, and so a distant relation of Aeneas, whom the Romans said they came from.',
    know: ['The northern lights are the aurora borealis, the dawn of the north.'],
  },
  sol: {
    family: 'Brother of Luna and Aurora', signs: 'Chariot with four horses, rays round his head', kin: ['luna', 'aurora'],
    text: 'Sol was the Roman god of the Sun, who drove a chariot with four horses across the sky. He was the brother of Luna, the Moon, and Aurora, the dawn. The Greeks called him Helios.',
    stories: [
      ['The son who drove his chariot', 'Sol had a son, Phaethon, with a human mother. His friends didn’t believe him, so he made his father swear to give him anything he asked, and asked to drive the chariot. The horses bolted. They burned Africa into a desert and dried up rivers, until Jupiter struck the boy down. His sisters cried for him so long that they turned into poplar trees, and their tears into amber.'],
      ['How he became one of Rome’s greatest gods', 'In AD 274 the emperor Aurelian made him one of the greatest gods of the empire, as Sol Invictus, the Unconquered Sun. He built him a huge temple, and gave him priests of his own.'],
    ],
    fits: 'Sol was a small god in early Rome, and a great one near the end. His rise comes just before Christianity’s. The emperor Constantine, who became a Christian, had honoured Sol first, and in 321 he made the Sun’s day, Sunday, a day of rest.',
    know: ['His birthday was kept on 25 December.'],
    remember: 'Solar comes from him.',
  },
  luna: {
    family: 'Sister of Sol and Aurora', signs: 'Crescent moon, two-horse chariot', kin: ['sol', 'aurora', 'diana'],
    text: 'Luna was the Roman goddess of the Moon. She drives a chariot with two horses across the night, while her brother Sol, the Sun, has four. Aurora, the dawn, was their sister. The Greeks called her Selene.',
    stories: [
      ['Her love for a sleeping shepherd', 'As in the Greek story, Luna loved a beautiful shepherd, Endymion. He was given sleep without end so that he’d never grow old, and she comes down each night to look at him.'],
      ['Her temple in Rome', 'King Servius Tullius was said to have built Luna’s temple on the Aventine Hill, not far from Diana’s. It was damaged in the great fire of Rome in AD 64, when Nero was emperor, and never rebuilt.'],
    ],
    fits: 'Luna was one of the gods whom the Romans believed they’d had from the start: Titus Tatius, the Sabine king who shared the throne with Romulus, was said to have brought her. Later she was often treated as the same as Diana, who had the sky as Luna, the woods as Diana and the underworld as Hecate.',
    know: ['Monday is lunes in Spanish.', 'People once thought that the Moon made you mad, which is where lunatic comes from.'],
    remember: 'Lunar comes from her.',
  },
  faunus: {
    family: 'Father of Latinus, in the Aeneid', signs: 'Goat’s horns and legs, pipes', kin: ['flora'],
    text: 'Faunus was a Roman god of woods, fields and flocks. He made animals breed, and spoke to people in their dreams. Later he was matched with the Greek Pan, and took on his horns and goat’s legs.',
    stories: [
      ['His message to King Latinus', 'In the Aeneid, Faunus is the father of Latinus, the king of the land where Rome will be built. Latinus means to marry his daughter Lavinia to a local prince, Turnus. He sleeps in his father’s sacred wood, and Faunus’s voice tells him to give her to a stranger from abroad, whose children will rule the world. The stranger is Aeneas, the Trojan prince. The change of plan starts a war.'],
      ['The night he got the wrong bed', 'The Roman poet Ovid tells a joke about Faunus. Faunus fell for Omphale, a queen who was travelling with Hercules. One night the pair had swapped clothes for fun. Faunus crept into the cave in the dark, felt soft silks, climbed into bed and found that he had got Hercules, who threw him across the room.'],
    ],
    fits: 'Faunus was counted among the first kings of Latium, after Saturn, long before the city was founded. So he belongs to the legend of the land that Aeneas comes to. The Lupercalia in February, when young men ran round the city in goatskins, was often said to be his feast.',
    know: ['Fauns, such as Mr Tumnus in Narnia, are named after him.'],
    remember: 'Fauna, the word for animals, comes from his family.',
  },
  fortuna: {
    family: 'Sometimes called a daughter of Jupiter', signs: 'Wheel, horn of plenty, ship’s rudder', kin: ['jupiter'],
    text: 'Fortuna was the Roman goddess of luck, both good and bad. She turns a wheel that lifts some people up as it brings others down. The Greeks called her Tyche.',
    stories: [
      ['The slave who became king', 'Fortuna’s favourite was Servius Tullius, who was born a slave in the king’s palace. As a child he was asleep when flames were seen round his head and did him no harm. The queen took it as a sign. He grew up to marry the king’s daughter and be the sixth king of Rome. People said that Fortuna loved him and climbed in at his window, and he built temples to her. Even so, his luck ran out: his own daughter had him murdered and drove her chariot over his body.'],
      ['How people asked about their future', 'At Praeneste, a town near Rome, Fortuna had an enormous temple built up a hillside. People who wanted to know their future had a child pull out a piece of oak with letters carved on it.'],
    ],
    fits: 'Fortuna is less a person with adventures than a way to explain why things happen, and the Romans thought that much of their success was owed to her. Her wheel went on turning long after the other gods had gone: it’s all over the art and poems of the Middle Ages.',
    remember: 'The Wheel of Fortune was hers.',
  },
  victoria: {
    family: 'None in Roman stories', signs: 'Wings, laurel wreath', kin: ['mars', 'bellona'],
    text: 'Victoria was the Roman goddess of victory, a woman with wings who holds out a wreath. The Greeks called her Nike. In Rome she was a symbol of the army and later of the emperors.',
    stories: [
      ['The fight over her altar', 'In 29 BC Augustus put a golden statue of Victoria in the Senate, to mark his win over Antony and Cleopatra. For nearly 400 years senators burned incense on her altar before each meeting. When the emperors became Christian, one took the altar away, another put it back, and it was taken out for good in the 380s. A senator, Symmachus, begged for it to be left: “Not by one road alone can people reach so great a secret.” Ambrose, the Bishop of Milan, argued against him, and won.'],
    ],
    fits: 'Victoria has no myths of her own in Rome. Her story is part of its history: she stands beside Mars and Bellona whenever the army wins, and the fight over her altar is one of the last between the old religion and Christianity.',
    know: ['Many winged figures on war memorials are based on her.', 'Queen Victoria’s name is the same Latin word.'],
  },
  terra: {
    family: 'Partner of Caelus', signs: 'Fruit, flowers, cattle', kin: ['caelus', 'saturn'],
    text: 'Terra, also called Tellus, was the Roman goddess of the earth itself, and one of the oldest gods. With Caelus, the sky, she was the mother of Saturn. The Greeks called her Gaia.',
    stories: [
      ['Mother of the Titans', 'In the story that the Romans took from the Greeks, Caelus shut his and Terra’s children up inside her. She gave the youngest, Saturn, a sickle, and he attacked his father and took over the world. Later he was overthrown in turn by his son Jupiter.'],
      ['How she begged Jupiter for help', 'When Phaethon, the son of the Sun, lost control of his father’s chariot, it scorched the ground. The Roman poet Ovid has Terra lift her cracked face and beg Jupiter to end it: is this her reward for being ploughed all year to feed everyone? Jupiter threw his thunderbolt.'],
      ['Her feast in April', 'At a feast on 15 April, when the corn was growing in the ground, a cow in calf was sacrificed to Terra in each part of Rome.'],
    ],
    fits: 'Terra is there at the beginning, before Jupiter and before the Titans. For the Romans she was more than a figure in a story. They prayed to her with Ceres at sowing time, and built her a temple in 268 BC after an earthquake struck during a battle.',
    remember: 'Terrain, territory and terrace all come from terra.',
  },
  caelus: {
    family: 'Father of Saturn, partner of Terra', signs: 'A cloak blowing over his head like the sky', kin: ['terra', 'saturn'],
    text: 'Caelus was the Roman god of the sky, and the grandfather of Jupiter. With Terra, the earth, he was the father of Saturn. The Greeks called him Uranus.',
    stories: [
      ['Cut down by his son', 'Caelus hated his children and shut them away inside the earth, their mother. The youngest, Saturn, attacked him with a sickle and took his place. In the Greek version, which the Romans borrowed, Venus rose from the foam where part of him fell into the sea.'],
      ['His picture on the emperor’s armour', 'Caelus appears on the breastplate of the most famous statue of Augustus, spreading his cloak above the Sun’s chariot. It says that the whole of heaven was on the emperor’s side.'],
    ],
    fits: 'Caelus is the first in a line of three rulers: Caelus, his son Saturn, then Saturn’s son Jupiter, each taking over from his father except that nobody takes over from Jupiter. He has hardly any story beyond that. In Rome he was more a word for heaven than a god with temples.',
    know: ['The planet Uranus uses his Greek name: the other planets named after gods have Roman ones.'],
    remember: 'Celestial comes from his name.',
  },
  somnus: {
    family: 'Son of Night, brother of Death', signs: 'Poppies, a horn',
    text: 'Somnus was the Roman god of sleep. He was a son of Night, and the brother of Death. The Greeks called him Hypnos.',
    stories: [
      ['His home', 'The Roman poet Ovid describes the home of Somnus: a cave where the sun never comes, with no cock to crow, no dog to bark and no door that might creak. The river of forgetfulness murmurs over pebbles, and poppies grow outside. Somnus lies on a black bed, surrounded by empty dreams. Juno’s messenger, Iris, comes to ask for a dream for Alcyone, whose husband has drowned at sea. Somnus can hardly keep awake long enough to listen. He sends his son Morpheus, who is best at copying people.'],
      ['The sailor he sent to sleep', 'In the Aeneid, a poem by the Roman writer Virgil, the ships of the Trojan prince Aeneas are at last close to Italy. Neptune, the sea god, has promised a safe journey, at the price of one life. Somnus sits down beside Palinurus, the man at the helm, and tells him to rest. When he won’t, the god shakes a wet branch over him, and he falls into the sea.'],
    ],
    fits: 'Somnus comes from the family of Night, which is older than Jupiter’s. In both stories he does his work for the greater gods, and it’s gentle and deadly at the same time. The Romans often called death a sleep.',
    remember: 'Insomnia is being without Somnus.',
  },
  bellona: {
    family: 'Sister or wife of Mars', signs: 'Helmet, torch, whip', kin: ['mars', 'victoria'],
    text: 'Bellona was a Roman goddess of war, who drove the chariot of Mars into battle with a torch and a whip. She was called his sister, his wife or his nurse. She was matched with the Greek Enyo.',
    stories: [
      ['A temple won in battle', 'In 296 BC a Roman general, Appius Claudius, was fighting the Etruscans and Samnites. He promised Bellona a temple if she gave him victory, and she did. It was built outside the city’s sacred boundary, where armies were not allowed. So the Senate met there to hear generals who were asking for a triumph, and ambassadors from enemy countries.'],
      ['How Rome declared war at her temple', 'To declare war, a priest had to throw a spear into the enemy’s land. When Rome’s enemies were too far away for that, a patch of ground in front of the temple was declared to be foreign, and he threw the spear into it over a small pillar.'],
    ],
    fits: 'Bellona is one of Rome’s own gods and has no real myths, only a place beside Mars in poems about battle. In the Aeneid, Virgil’s poem about how the Trojan hero Aeneas reached Italy, she appears on the shield of Aeneas, following the fighting at Actium with her bloody whip. Her importance is in how Rome went to war and came back.',
    remember: 'Bellicose and rebel come from the same word: bellum, war.',
  },
  flora: {
    family: 'Wife of the west wind, Zephyr, in Ovid', signs: 'Flowers', kin: ['faunus', 'mars', 'juno'],
    text: 'Flora was the Roman goddess of flowers and spring. She was one of the old gods of Italy. In Ovid’s poem she is the wife of Zephyr, the west wind.',
    stories: [
      ['How she got her garden', 'Flora tells Ovid her own story. She was once a Greek nymph called Chloris. Zephyr saw her in spring and carried her off, but he married her and gave her a garden where it is always spring. She breathes roses as she speaks. Botticelli painted the moment in his Primavera.'],
      ['How she helped Juno to have a child', 'Juno was angry that her husband Jupiter had produced Minerva from his own head without her. She wanted a child without a father. Flora touched her with a magic flower, and Juno had Mars, the god of war.'],
      ['Her spring feast', 'The Floralia began on 28 April and went on into May. People wore bright clothes, there were rude plays, and hares and goats were let loose.'],
    ],
    fits: 'Flora was said to have come to Rome with Titus Tatius, the Sabine king who shared the throne with Romulus. In Ovid’s version she has a hand in the birth of Mars, and so in the city’s own family, since Mars was the father of Romulus.',
    remember: 'Flora is still the word for plants.',
  },
  quirinus: {
    family: 'As Romulus, a son of Mars', signs: 'Spear, myrtle', kin: ['mars', 'jupiter'],
    text: 'Quirinus was one of the three greatest gods of early Rome, with Jupiter and Mars. Later nobody was sure what he had been for. The Romans came to say that he was Romulus, who founded the city, after he had become a god.',
    stories: [
      ['How Romulus, the first king, disappeared', 'Romulus, a son of Mars, had ruled for nearly forty years when he was looking over his army one day. A storm came, with thick cloud. When it cleared, his throne was empty. Some whispered that the senators had torn him to pieces.'],
      ['How Romulus became the god Quirinus', 'After Romulus had vanished, a man called Proculus Julius swore that Romulus had come down to him from the sky, and said: “Tell the Romans that it is the will of heaven that my Rome shall be the capital of the world. Let them learn to be soldiers.” After that he was worshipped as Quirinus.'],
    ],
    fits: 'Quirinus comes at the end of the story of Rome’s founding. It begins with Venus’s son Aeneas, goes on with the god Mars and his twin sons, Romulus and Remus, and finishes with Romulus joining the gods. It was also useful later: Julius Caesar, whose family was the Julii, like the man in the story, was made a god too.',
    know: ['The Quirinal Hill is named after him. Italy’s president lives on it.'],
  },
  lares: {
    family: 'Sons of Mercury and a nymph, in Ovid', signs: 'Young men dancing with a drinking horn', kin: ['vesta', 'mercury'],
    text: 'The Lares were the Roman guardian spirits of the home. Every house had a small shrine for them, often in the kitchen, with a painting or little bronze figures of two dancing young men.',
    stories: [
      ['Who their parents were', 'Ovid tells where the Lares came from. Jupiter was after a nymph, Juturna, and told the others to help him. One of them, Lara, warned her, and told Juno too. Jupiter tore out Lara’s tongue and had Mercury take her to the underworld. On the way Mercury forced himself on her, and she had twins: the Lares, who watch over the crossroads and the city.'],
      ['How families honoured them', 'The Lares were given a share of each meal. Boys gave them their lucky charm when they grew up, and girls gave them their dolls before they married. A bride brought a coin for the Lares of her new home.'],
    ],
    fits: 'The Lares are a long way from the great gods with their temples. This was the religion that most Romans practised every day, along with Vesta, the hearth, and the Penates, who looked after the store cupboard. Augustus joined it to the state, and had his own spirit worshipped beside the Lares at each crossroads.',
    know: ['Dozens of their shrines survive in Pompeii.'],
  },
};
