// The Roman Emperors learning page: what to say about each emperor in the quiz (quizzes/roman-emperors/data.js), by id.
//
//   text        a short summary, in our own words
//   born, died  when and where
//   how         how he came to power
//   end         how he died
//   know        a fact or two worth knowing
//   remember    a way to remember him, if there's a good one
//
// After a change: npm run check-learn

export const EMPERORS = {
  augustus: {
    text: 'Julius Caesar’s great-nephew and adopted son. He beat Mark Antony and Cleopatra at Actium in 31 BC, and ended a century of civil wars. He said that he’d given Rome its republic back, while he ran everything himself.',
    born: '63 BC, Rome', died: 'AD 14, Nola', how: 'Won the civil wars after Caesar’s murder', end: 'Natural causes',
    know: ['His name was Octavian until 27 BC. Augustus means “the revered one”.', 'The month of August is named after him.', 'His last words to his friends are said to have been to ask if he’d played his part well.'],
  },
  tiberius: {
    text: 'Augustus’s stepson, a fine general but a gloomy ruler. He left Rome for the island of Capri in AD 26 and never came back, and let the head of his guard, Sejanus, run a reign of terror.',
    born: '42 BC, Rome', died: 'AD 37, Misenum', how: 'Adopted by Augustus, his fourth choice', end: 'Natural causes, or smothered',
    know: ['Pontius Pilate was his governor in Judaea when Jesus was crucified.', 'The coin in “Render unto Caesar” would have had his head on it.', 'He left the treasury very full.'],
  },
  caligula: {
    text: 'He began well, but after an illness became cruel and strange, or so the writers who hated him said. He spent all that Tiberius had saved, and had himself worshipped as a god.',
    born: 'AD 12, Antium', died: 'AD 41, Rome', how: 'Great-nephew and heir of Tiberius', end: 'Stabbed by his own guards',
    know: ['Caligula was a nickname: “little boot”. He wore a tiny soldier’s uniform in his father’s camp as a child.', 'His real name was Gaius.', 'He is said to have ordered his soldiers to collect seashells on the coast facing Britain.'],
  },
  claudius: {
    text: 'He had a limp and a stammer, and his family kept him out of sight as a fool. The guards found him hiding behind a curtain after Caligula’s murder and made him emperor. He turned out to be good at it.',
    born: '10 BC, Lyon', died: 'AD 54, Rome', how: 'Chosen by the guards', end: 'Poisoned with mushrooms, it was said, by his wife Agrippina',
    know: ['He came to Britain himself for 16 days in AD 43, with elephants.', 'He was the first emperor to be born outside Italy.', 'Robert Graves’s novel I, Claudius tells his story.'],
  },
  nero: {
    text: 'Emperor at 16. He had his mother killed, and probably his stepbrother and first wife too. He loved to act and sing in public, which shocked Rome more. The great fire of AD 64 burned for over a week.',
    born: 'AD 37, Antium', died: 'AD 68, near Rome', how: 'Stepson of Claudius', end: 'Killed himself as his enemies closed in',
    know: ['He didn’t fiddle while Rome burned. The fiddle hadn’t been invented, and he wasn’t in the city when the fire began.', 'He built a huge palace, the Golden House, on the land that the fire had cleared.', 'His last words are said to have been “What an artist dies in me!”', 'Boudica’s revolt in Britain was in his time.'],
  },
  galba: {
    text: 'An old, strict governor of Spain, and the first emperor to be made by the army away from Rome. He refused to pay the guards the money they’d been promised, and lasted seven months.',
    born: '3 BC, near Terracina', died: 'AD 69, Rome', how: 'Backed by the army against Nero', end: 'Murdered in the Forum by the guards',
    know: ['The historian Tacitus said that everyone would have thought him fit to rule, if only he hadn’t ruled.', 'He was the first of four emperors in AD 69.'],
    remember: 'The four of AD 69 were Galba, Otho, Vitellius and Vespasian.',
  },
  otho: {
    text: 'A friend of Nero’s who had backed Galba and expected to be named his heir. When he wasn’t, he paid the guards to kill him. He ruled for three months, until Vitellius’s army beat his.',
    born: 'AD 32, Ferento', died: 'AD 69, Brescello', how: 'Had Galba killed', end: 'Stabbed himself, to stop the war',
    know: ['Nero had taken his wife, Poppaea, and sent him off to govern Portugal.', 'He is said to have worn a wig.'],
  },
  vitellius: {
    text: 'The commander on the Rhine, whose soldiers marched him to Rome. He was known mostly for his huge meals. The armies of the east had chosen Vespasian by then, and he lasted eight months.',
    born: 'AD 15, Nuceria or Rome', died: 'AD 69, Rome', how: 'Chosen by the army on the Rhine', end: 'Dragged through the streets, killed and thrown in the Tiber',
    know: ['He is said to have eaten three or four feasts a day, and made himself sick in between.', 'One of his dishes had pike livers, pheasant brains and flamingo tongues.'],
  },
  vespasian: {
    text: 'A down-to-earth soldier from an ordinary family, who came out on top after a year of civil war. He got Rome’s money in order and started the Colosseum, on the site of Nero’s lake.',
    born: 'AD 9, Falacrina', died: 'AD 79, Aquae Cutiliae', how: 'Won the civil war of AD 69', end: 'Natural causes',
    know: ['Public toilets in Italy were long called vespasiani, after his tax on urine, which was used for cleaning cloth.', 'As he died he joked, “I think I’m becoming a god.”', 'He had commanded a legion in the invasion of Britain.'],
  },
  titus: {
    text: 'He finished the war in Judaea for his father, and destroyed Jerusalem and its Temple in AD 70. In his short reign Vesuvius buried Pompeii, Rome burned again, and the Colosseum opened with 100 days of games.',
    born: 'AD 39, Rome', died: 'AD 81, Aquae Cutiliae', how: 'Son of Vespasian', end: 'A fever',
    know: ['The Arch of Titus in Rome shows his soldiers carrying off the menorah from the Temple.', 'He once said that he’d lost a day, as he hadn’t done anyone a favour.'],
  },
  domitian: {
    text: 'Titus’s younger brother. He ran the empire well but saw plots everywhere, and had many senators killed. He liked to be called “lord and god”. The Senate had his name chipped off buildings when he died.',
    born: 'AD 51, Rome', died: 'AD 96, Rome', how: 'Brother of Titus', end: 'Stabbed by his own staff',
    know: ['Rome’s Piazza Navona keeps the shape of the stadium he built.', 'He is said to have lined a walkway with shiny stone, so that he could see who was behind him.', 'He once held a dinner with everything in black, to scare his guests.'],
  },
  nerva: {
    text: 'An elderly senator with no children, chosen by the Senate after Domitian’s murder. He had no hold on the army until he adopted its best general, Trajan. The next three emperors also adopted their heirs.',
    born: 'AD 30, Narni', died: 'AD 98, Rome', how: 'Chosen by the Senate', end: 'A stroke and a fever',
    know: ['He was the first of the Five Good Emperors.', 'He ruled for only about 16 months.'],
    remember: 'The Five Good Emperors were Nerva, Trajan, Hadrian, Antoninus Pius and Marcus Aurelius.',
  },
  trajan: {
    text: 'A soldier from Spain, and the first emperor from outside Italy’s old families. He conquered Dacia, now Romania, for its gold, and marched as far as the Persian Gulf. The empire was never larger.',
    born: 'AD 53, Italica, Spain', died: 'AD 117, Selinus, now in Türkiye', how: 'Adopted by Nerva', end: 'A stroke',
    know: ['Trajan’s Column in Rome tells the story of his wars in a spiral of carving 200 metres long.', 'New emperors were wished to be “luckier than Augustus and better than Trajan”.'],
  },
  hadrian: {
    text: 'He gave up some of Trajan’s conquests and set out to make the borders strong. He spent more than half his reign travelling round the empire. He loved Greece, and a young Greek called Antinous.',
    born: 'AD 76, Italica, Spain, or Rome', died: 'AD 138, Baiae', how: 'Adopted by Trajan, on his deathbed', end: 'Heart failure, probably',
    know: ['Hadrian’s Wall, begun in AD 122, runs 73 miles across northern England.', 'The dome of his Pantheon is still the largest in the world made of plain concrete.', 'When Antinous drowned in the Nile, he named a city after him and made him a god.', 'He made beards the fashion.'],
  },
  'antoninus-pius': {
    text: 'He had one of the longest and most peaceful reigns of all, and ran the empire from Rome and his country houses. Very little happened, which was just what people wanted.',
    born: 'AD 86, Lanuvium', died: 'AD 161, Lorium', how: 'Adopted by Hadrian', end: 'A fever, after too much Alpine cheese',
    know: ['The Antonine Wall in Scotland, between the Forth and the Clyde, was built for him.', 'He was called Pius for getting the Senate to make Hadrian a god.', 'His last word was the password for the guards that night: “equanimity”.'],
  },
  'marcus-aurelius': {
    text: 'A thinker who would rather have stayed with his books, but spent most of his reign at war on the Danube. He wrote notes to himself on how to live a good life, and people still read them.',
    born: 'AD 121, Rome', died: 'AD 180, on the Danube', how: 'Adopted by Antoninus Pius', end: 'Illness, probably the plague',
    know: ['The Meditations were never meant to be published.', 'He’s the old emperor at the start of the film Gladiator.', 'His statue on a horse survived because people later thought it was Constantine, a Christian.'],
  },
  'lucius-verus': {
    text: 'Marcus Aurelius’s adopted brother, who shared the throne with him, the first time that Rome had two emperors at once. He was sent east to fight the Parthians, and left most of it to his generals.',
    born: 'AD 130, Rome', died: 'AD 169, Altinum', how: 'Adopted by Antoninus Pius', end: 'A stroke, or the plague',
    know: ['The plague that his army brought back killed perhaps five million people.', 'He is said to have sprinkled gold dust on his blond hair.', 'He loved chariot racing, and fed his favourite horse on raisins and nuts.'],
  },
  commodus: {
    text: 'Marcus Aurelius’s son, and nothing like him. He left the ruling to his favourites and fought in the arena, dressed as Hercules, against men who knew better than to win.',
    born: 'AD 161, Lanuvium', died: 'AD 192, Rome', how: 'Son of Marcus Aurelius', end: 'Poisoned, then strangled in his bath by a wrestler',
    know: ['He’s the villain of the film Gladiator.', 'He renamed Rome after himself: Colonia Commodiana.', 'He shot the heads off ostriches and waved one at the senators.'],
  },
  pertinax: {
    text: 'The son of a freed slave, who had been a teacher and then risen through the army. He tried to bring back order and save money, and the guards killed him for it after 87 days.',
    born: 'AD 126, Alba', died: 'AD 193, Rome', how: 'Chosen after Commodus’s murder', end: 'Killed by the Praetorian Guard',
    know: ['He had once governed Britain, where his own soldiers left him for dead.', 'He was the first of five men to claim the throne in AD 193.'],
  },
  'didius-julianus': {
    text: 'A rich senator who bought the empire. The guards put it up for auction after they killed Pertinax, and he offered 25,000 sesterces to each of them. He lasted nine weeks.',
    born: 'AD 133, Milan', died: 'AD 193, Rome', how: 'Outbid Pertinax’s father-in-law', end: 'Killed in the palace by a soldier',
    know: ['Crowds threw stones at him in the street.', 'His last words were “But what evil have I done? Whom have I killed?”'],
  },
  'septimius-severus': {
    text: 'A tough general from North Africa who won the civil wars of the 190s. He raised the soldiers’ pay, beat the Parthians, and came to Britain to conquer Scotland, where he fell ill.',
    born: 'AD 145, Leptis Magna, now in Libya', died: 'AD 211, York', how: 'Marched on Rome with the army of the Danube', end: 'Illness, while on campaign',
    know: ['He told his sons to get on with each other, make the soldiers rich, and ignore everybody else.', 'He was the first emperor from Africa.', 'His arch still stands in the Forum in Rome.'],
  },
  caracalla: {
    text: 'He and his brother Geta were meant to rule together, but he had Geta murdered within a year. He made every free man in the empire a Roman citizen in 212, probably so as to tax them.',
    born: 'AD 188, Lyon', died: 'AD 217, near Carrhae, now in Türkiye', how: 'Son of Septimius Severus', end: 'Stabbed by a soldier while he was relieving himself',
    know: ['The ruins of the Baths of Caracalla, in Rome, are still used for open-air opera.', 'Caracalla was a nickname, from a hooded cloak that he liked to wear.', 'He thought of himself as a new Alexander the Great.'],
  },
  geta: {
    text: 'Caracalla’s younger brother, who shared the throne with him for less than a year. They hated each other so much that they split the palace in two and blocked up the doors between.',
    born: 'AD 189, Rome', died: 'AD 211, Rome', how: 'Son of Septimius Severus', end: 'Killed by his brother’s men in his mother’s arms',
    know: ['Caracalla had his face and name scratched out all over the empire. You can still see the gap in a family portrait in Berlin.', 'Thousands of his supporters were killed as well.'],
  },
  macrinus: {
    text: 'The head of the guard, and the man behind Caracalla’s murder. He was a lawyer from North Africa, and the first emperor who had never been a senator. He never set foot in Rome as emperor.',
    born: 'AD 165, Caesarea, now in Algeria', died: 'AD 218, Cappadocia', how: 'Had Caracalla killed', end: 'Caught and executed on the run',
    know: ['He bought peace with the Parthians after losing to them.', 'Caracalla’s aunt brought him down by putting forward her grandson, Elagabalus.'],
  },
  elagabalus: {
    text: 'A Syrian boy of 14, put on the throne by his grandmother. He was the priest of a sun god, whose black stone he brought to Rome, and he shocked everyone with how he lived. He was dead by 18.',
    born: 'About AD 204, probably in Emesa, Syria', died: 'AD 222, Rome', how: 'Said to be Caracalla’s son', end: 'Killed by the guards, with his mother',
    know: ['He is said to have smothered guests at a dinner under a shower of rose petals.', 'He married a Vestal Virgin, who was meant to be buried alive if she broke her vow.', 'His name was also that of his god. People often wrote it Heliogabalus.'],
  },
  'severus-alexander': {
    text: 'Elagabalus’s cousin, who was emperor at 13 and ruled with his mother’s help. He was mild and sensible. When he tried to pay off invading Germans rather than fight, his own soldiers killed them both.',
    born: 'AD 208, Arca Caesarea, now in Lebanon', died: 'AD 235, near Mainz', how: 'Cousin and heir of Elagabalus', end: 'Killed by his troops, with his mother',
    know: ['Rome had more than 20 emperors in the 50 years after him.', 'He is said to have kept a statue of Jesus in his chapel, along with Abraham and Orpheus.'],
  },
};
