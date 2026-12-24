// The Roman Gods learning page: what to say about each answer in the quiz (quizzes/roman-gods/data.js), by its id.
//
//   text      a short summary, in our own words
//   family    who they were related to
//   signs     how to tell them in pictures
//   kin       the ids of others in the quiz it’s linked with
//   know      a fact or two worth knowing
//   remember  a way to remember it, if there’s a good one
//
// After a change: npm run check-learn

export const GODS = {
  jupiter: {
    text: 'The chief god of Rome and protector of the state. Consuls swore their oaths to him, and generals ended their triumphs at his temple on the Capitoline Hill.',
    family: 'Son of Saturn, husband and brother of Juno', signs: 'Thunderbolt, eagle', kin: ['saturn', 'juno', 'neptune', 'pluto', 'mars'],
    know: ['Thursday was his day: jeudi in French, giovedì in Italian.', 'Generals in a triumph dressed as him, with their faces painted red.'],
    remember: '“By Jove” means by Jupiter.',
  },
  juno: {
    text: 'She looked after marriage and childbirth, and the whole state as well. With Jupiter and Minerva she shared the great temple on the Capitoline Hill.',
    family: 'Daughter of Saturn, wife and sister of Jupiter', signs: 'Peacock, goatskin cloak', kin: ['jupiter', 'saturn', 'mars', 'vulcan'],
    know: ['June is named after her, and was a lucky month to marry.', 'Rome’s coins were made at her temple as Juno Moneta, which gives us the word money.', 'Her sacred geese are said to have woken the guards when the Gauls attacked by night.'],
    remember: 'June brides.',
  },
  neptune: {
    text: 'At first he was a god of fresh water. When the Romans matched him with Poseidon he took on the sea and horses.',
    family: 'Son of Saturn', signs: 'Trident', kin: ['saturn', 'jupiter', 'pluto'],
    know: ['His feast, in the heat of July, was held in huts made of branches.', 'The blue planet has his name.'],
    remember: 'The trident is on most pictures of him.',
  },
  ceres: {
    text: 'The goddess of corn, and of the ordinary people of Rome, whose officials kept their records in her temple on the Aventine Hill.',
    family: 'Daughter of Saturn, mother of Proserpina', signs: 'Ears of corn, torch', kin: ['proserpina', 'saturn', 'pluto'],
    know: ['Our word cereal comes from her name.', 'At her games foxes were let loose with burning torches tied to their tails.', 'The largest asteroid is Ceres.'],
    remember: 'Ceres gives us cereal.',
  },
  minerva: {
    text: 'The goddess of wisdom, and of everyone who worked with their skill: teachers, doctors, weavers and craftsmen. The Greek part of her, Athena, made her a goddess of war as well.',
    family: 'Daughter of Jupiter', signs: 'Owl, helmet, olive tree', kin: ['jupiter', 'juno'],
    know: ['At Bath she was joined with a local goddess, as Sulis Minerva.', 'Her owl is the usual badge of wisdom.'],
  },
  apollo: {
    text: 'The only great god to have the same name in Greece and Rome. The Romans took him up first as a healer, in a plague, and built him a temple in 431 BC.',
    family: 'Son of Jupiter, twin of Diana', signs: 'Lyre, bow, laurel', kin: ['diana', 'jupiter'],
    know: ['Augustus chose him as his own protector and built him a temple next to his house.'],
    remember: 'NASA named the Moon missions after him, though the Moon was his sister’s.',
  },
  diana: {
    text: 'A goddess of the woods and of women in childbirth. Slaves had a holiday on her feast in August.',
    family: 'Daughter of Jupiter, twin of Apollo', signs: 'Bow, deer, crescent moon', kin: ['apollo', 'jupiter', 'luna'],
    know: ['The priest of her grove at Nemi was a runaway slave, who had to kill the last one to get the job.', 'Her temple at Ephesus was one of the seven wonders.'],
  },
  mars: {
    text: 'Second only to Jupiter in Rome, and much more respected than the Greek Ares. He guarded the fields as well as the army, and was the father of Romulus and Remus.',
    family: 'Son of Juno', signs: 'Spear, shield, wolf', kin: ['juno', 'venus', 'quirinus', 'bellona'],
    know: ['March is named after him: it was when the army set off to fight.', 'His priests danced through the streets with holy shields.', 'Tuesday is mardi in French, after him.'],
    remember: 'March and Martial both come from Mars.',
  },
  venus: {
    text: 'The goddess of love, and the mother of the Roman people through her son Aeneas, who fled from Troy.',
    family: 'Mother of Cupid and Aeneas, wife of Vulcan', signs: 'Doves, roses, myrtle', kin: ['cupid', 'mars', 'vulcan'],
    know: ['Julius Caesar’s family said she was their ancestor, and he built her a temple.', 'Friday is vendredi in French, after her.'],
  },
  vulcan: {
    text: 'The god of fire that destroys as well as of the blacksmith’s forge, so his temple was kept outside the city walls.',
    family: 'Son of Juno, husband of Venus', signs: 'Hammer, anvil', kin: ['venus', 'juno'],
    know: ['The word volcano comes from him: his forge was said to be under Etna, or the island of Vulcano.', 'His feast was on 23 August, the day before the old date for the eruption of Vesuvius.'],
    remember: 'Vulcan gives us volcano.',
  },
  mercury: {
    text: 'The god of shopkeepers, travellers and thieves, and the one who led the dead to the underworld. His name comes from the Latin word for goods for sale, as in merchant.',
    family: 'Son of Jupiter', signs: 'Winged sandals, staff with two snakes, purse', kin: ['jupiter'],
    know: ['The quick planet and the runny metal are both named after him.', 'Wednesday is mercredi in French, after him.'],
    remember: 'Merchant, market and Mercury all go together.',
  },
  vesta: {
    text: 'The goddess of the hearth. Her fire in the Forum was never allowed to go out, and six Vestal Virgins looked after it.',
    family: 'Daughter of Saturn', signs: 'A flame, a donkey', kin: ['saturn', 'lares'],
    know: ['The Vestals served for 30 years. One who broke her vow could be buried alive.', 'Her temple had no statue, only the fire.', 'Swan Vestas matches are named after her.'],
    remember: 'Swan Vestas light fires.',
  },
  pluto: {
    text: 'He ruled the dead, and all the wealth that lies under the ground. His name comes from the Greek word for riches.',
    family: 'Son of Saturn, husband of Proserpina', signs: 'Two-pronged fork, Cerberus', kin: ['proserpina', 'saturn', 'jupiter', 'neptune', 'ceres'],
    know: ['An 11-year-old girl from Oxford, Venetia Burney, suggested his name for the planet in 1930.'],
    remember: 'The furthest and darkest planet, as it then was, for the god of the dark.',
  },
  bacchus: {
    text: 'The god of wine, matched with an old Italian god called Liber, the free one. His secret night-time parties worried the Senate so much that it banned most of them in 186 BC.',
    family: 'Son of Jupiter', signs: 'Vine leaves, wine cup, leopard', kin: ['jupiter'],
    know: ['A bacchanal is still a wild party.'],
  },
  cupid: {
    text: 'A boy with wings whose arrows make people fall in love. In a famous tale he falls in love himself, with a human girl called Psyche.',
    family: 'Son of Venus', signs: 'Bow and arrows, wings', kin: ['venus', 'mars'],
    know: ['He’s said to have two kinds of arrow, gold for love and lead for dislike.'],
    remember: 'He’s still on Valentine’s cards.',
  },
  saturn: {
    text: 'He ruled Italy in a golden age when nobody had to work. His feast, the Saturnalia, was the best holiday of the year, with presents, and masters serving their slaves.',
    family: 'Father of Jupiter, Neptune, Pluto, Juno, Ceres and Vesta', signs: 'Sickle', kin: ['jupiter', 'neptune', 'pluto', 'juno', 'ceres', 'vesta', 'caelus', 'terra'],
    know: ['The Saturnalia was in late December, and Christmas took over some of its customs.', 'The state’s treasure was kept in his temple in the Forum.'],
    remember: 'Saturday is his day.',
  },
  janus: {
    text: 'He looks both ways, at the past and the future. The Romans began every prayer with him, even before Jupiter.',
    family: 'None in most stories', signs: 'Two faces, a key',
    know: ['The doors of his temple were shut only when Rome was at peace, which was hardly ever.'],
    remember: 'January, which looks back at the old year and on to the new.',
  },
  proserpina: {
    text: 'Pluto carried her off to be his queen while she was picking flowers. She spends part of the year with him, and her mother Ceres lets nothing grow until she comes back.',
    family: 'Daughter of Ceres, wife of Pluto', signs: 'Pomegranate, torch', kin: ['ceres', 'pluto'],
    know: ['She had eaten pomegranate seeds in the underworld, which is why she can’t leave it for good.'],
  },
  aurora: {
    text: 'She rises each morning and rides across the sky to bring the light. Her tears for her dead son are the dew.',
    family: 'Sister of Sol and Luna', signs: 'Rosy fingers, chariot', kin: ['sol', 'luna'],
    know: ['The northern lights are the aurora borealis, the dawn of the north.', 'She asked for her lover to live for ever, but forgot to ask that he stay young.'],
  },
  sol: {
    text: 'An old Roman god who became one of the greatest in the last centuries of the empire, as Sol Invictus, the Unconquered Sun.',
    family: 'Brother of Luna and Aurora', signs: 'Chariot with four horses, rays round his head', kin: ['luna', 'aurora'],
    know: ['The emperor Constantine made his day, Sunday, a day of rest in 321.', 'His birthday was kept on 25 December.'],
    remember: 'Solar comes from him.',
  },
  luna: {
    text: 'She drives a chariot with two horses, while her brother Sol has four. She had a temple on the Aventine Hill.',
    family: 'Sister of Sol and Aurora', signs: 'Crescent moon, two-horse chariot', kin: ['sol', 'aurora', 'diana'],
    know: ['Monday is lunes in Spanish.', 'People once thought the Moon made you mad, which is where lunatic comes from.'],
    remember: 'Lunar comes from her.',
  },
  faunus: {
    text: 'A god of wild places who made animals breed, and spoke to people in their dreams. Later he took on Pan’s horns and goat’s legs.',
    family: 'Father of Latinus, in the Aeneid', signs: 'Goat’s horns and legs, pipes', kin: ['flora'],
    know: ['Fauns, such as Mr Tumnus in Narnia, are named after him.'],
    remember: 'Fauna, the word for animals, comes from his family.',
  },
  fortuna: {
    text: 'Luck, both good and bad. She turns a wheel that lifts some people up as it brings others down.',
    family: 'Sometimes called a daughter of Jupiter', signs: 'Wheel, horn of plenty, ship’s rudder', kin: ['jupiter'],
    know: ['Her shrine at Praeneste told people’s futures with pieces of oak drawn by a child.'],
    remember: 'The Wheel of Fortune was hers.',
  },
  victoria: {
    text: 'Victory in battle, with wings. Her statue stood in the Senate, and one of the last fights between the old religion and Christianity was over taking it away.',
    family: 'None in Roman stories', signs: 'Wings, laurel wreath', kin: ['mars', 'bellona'],
    know: ['The figures on many war memorials are based on her.'],
  },
  terra: {
    text: 'The earth itself, and one of the oldest gods. People prayed to her for good harvests and against earthquakes.',
    family: 'Partner of Caelus', signs: 'Fruit, flowers, cattle', kin: ['caelus', 'saturn'],
    know: ['A pregnant cow was sacrificed to her each April.'],
    remember: 'Terrain, territory and terrace all come from terra.',
  },
  caelus: {
    text: 'The sky, and the start of the family of the gods. His son Saturn cut him with a sickle and took his place.',
    family: 'Father of Saturn, partner of Terra', signs: 'A cloak blowing over his head like the sky', kin: ['terra', 'saturn'],
    know: ['The planet Uranus uses his Greek name: the other planets named after gods have Roman ones.'],
    remember: 'Celestial comes from his name.',
  },
  somnus: {
    text: 'Sleep, who lives in a dark cave where no cock crows and no gate creaks. The poet Ovid describes it in detail.',
    family: 'Son of Night, brother of Death', signs: 'Poppies, a horn',
    know: ['Ovid gave him a thousand sons, and one of them, Morpheus, brings dreams of people.'],
    remember: 'Insomnia is being without Somnus.',
  },
  bellona: {
    text: 'She drove Mars’s chariot into battle. The Senate met at her temple, outside the walls, to hear from foreign envoys and generals.',
    family: 'Sister or wife of Mars', signs: 'Helmet, torch, whip', kin: ['mars', 'victoria'],
    know: ['War was declared by throwing a spear over a pillar in front of her temple.', 'Her priests cut their own arms.'],
    remember: 'Bellicose and rebel come from the same word: bellum, war.',
  },
  flora: {
    text: 'Her feast, at the end of April, was a loud one, with bright clothes, plays, and hares and goats let loose.',
    family: 'Wife of the west wind, Zephyr, in Ovid', signs: 'Flowers', kin: ['faunus', 'mars', 'juno'],
    know: ['Ovid tells that she gave Juno a flower that let her have Mars without a father.'],
    remember: 'Flora is still the word for plants.',
  },
  quirinus: {
    text: 'One of the three great gods of early Rome, with Jupiter and Mars. Nobody was sure what he’d been for, so he became Romulus, the founder, taken up to heaven.',
    family: 'As Romulus, a son of Mars', signs: 'Spear, myrtle', kin: ['mars', 'jupiter'],
    know: ['The Quirinal Hill is named after him. Italy’s president lives on it.'],
  },
  lares: {
    text: 'Every home had a little shrine for them, and the family gave them a share of each meal. Crossroads had their own, too.',
    family: 'Sons of Mercury and a nymph, in Ovid', signs: 'Young men dancing with a drinking horn', kin: ['vesta', 'mercury'],
    know: ['Children gave them their lucky charms when they grew up, and a bride gave them a coin.', 'Dozens of their shrines survive in Pompeii.'],
  },
};
