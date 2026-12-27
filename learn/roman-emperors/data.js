// The Roman Emperors learning page: what to say about each emperor in the quiz (quizzes/roman-emperors/data.js), by id.
//
//   text        a short summary, in our own words
//   stories     what happened, each [title, story]
//   fits        what came before and after, and why it mattered
//   born, died  when and where
//   how         how he came to power
//   end         how he died
//   know        a fact or two that the stories leave out (optional)
//   remember    a way to remember him, if there's a good one
//
// After a change: npm run check-learn

export const EMPERORS = {
  augustus: {
    text: 'Augustus was the first Roman emperor. He was Julius Caesar’s great-nephew and adopted son, and turned a republic worn out by civil war into an empire.',
    stories: [
      ['Julius Caesar makes him his heir', 'As a young man Augustus was called Octavian. At 18 he was thin and often ill. In 44 BC Caesar was murdered, and his will named him as his son and heir. Nobody took him seriously. He joined up with Caesar’s general, Mark Antony, to hunt down the killers. Then he turned on Antony, and beat him and Cleopatra, Queen of Egypt, at Actium in 31 BC.'],
      ['He takes power but doesn’t call himself king', 'Caesar had been killed for acting like a king. So in 27 BC he told the Senate that he was giving the republic back. The senators, who had been warned, begged him to stay, and gave him the name Augustus, “the revered one”. There were still elections and debates, but he had the army and the money. He called himself only “first citizen”.'],
      ['He rebuilds Rome', 'Augustus gave Rome police, firemen and clean water, and said that he had found a city of brick and left it one of marble. Virgil and Horace wrote for him. He lived simply, and sent his own daughter Julia away for sleeping with too many men.'],
    ],
    fits: 'Augustus ruled for over 40 years, and began two centuries of peace, the Pax Romana. Jesus was born in his time. His weak point was who came next. Everyone that he chose died before him, and he was left with his gloomy stepson, Tiberius. The empire that he set up lasted for almost 500 years in the west, and nearly 1,500 in the east.',
    know: ['The month of August is named after him.', 'His last words to his friends are said to have been to ask if he’d played his part well.'],
    born: '63 BC, Rome', died: 'AD 14, Nola', how: 'Won the civil wars after Caesar’s murder', end: 'Natural causes',
  },
  tiberius: {
    text: 'Tiberius was the stepson of Augustus, and emperor after him. He was a fine general who never wanted to be loved, and he spent his last years hiding on an island.',
    stories: [
      ['How he became the heir', 'Tiberius’s mother, Livia, left his father to marry Augustus. Tiberius was happily married, and Augustus made him leave his wife for Augustus’s own daughter, Julia. He once saw his first wife in the street and followed her in tears. He was made heir only because the others had died, and was 55 when he took over.'],
      ['He leaves Rome to live on an island', 'In AD 26 he left Rome for the island of Capri, and never went back. He left the head of his guard, Sejanus, in charge, who had anyone in his way killed. Then Tiberius found out that Sejanus wanted his place. In 31 he sent a long letter to be read in the Senate while Sejanus sat there. At first it praised him, and it ended by ordering his arrest. He was dead by the evening.'],
    ],
    fits: 'Pontius Pilate, who had Jesus crucified, was his governor in Judaea. He ran the empire well and left it rich. But he had brought in trials for treason, in which anybody could be accused by a spy, and later emperors would use them. When he died people shouted “Tiberius to the Tiber!” and were delighted with the new young emperor, Caligula.',
    born: '42 BC, Rome', died: 'AD 37, Misenum', how: 'Adopted by Augustus, his fourth choice', end: 'Natural causes, or smothered',
  },
  caligula: {
    text: 'Caligula was the third emperor, and great-nephew of Tiberius. He’s remembered as a mad and cruel one, though those who wrote about him all hated him.',
    stories: [
      ['He grows up among soldiers', 'Caligula’s father, Germanicus, was the most popular general in Rome. The boy grew up in army camps in a tiny uniform, and the soldiers called him Caligula, which means “little boot”. His father died, perhaps poisoned, and his mother and brothers were killed under Tiberius. He lived on Capri with the old emperor, and didn’t show what he felt.'],
      ['He becomes cruel', 'Caligula was 24 when he took over, and Rome cheered. Seven months later he was badly ill, and people said that he came back different. He spent all of Tiberius’s money, made senators run beside his chariot, and wanted to be worshipped as a god. He’s said to have planned to give one of the top jobs to his horse, Incitatus. It may have been a joke, to show senators what he thought of them.'],
      ['His soldiers collect seashells', 'In AD 40 he took an army to the Channel to invade Britain, and then, it’s said, told them to pick up seashells. The next January officers of his own guard, whom he had teased once too often, stabbed him in a passage under the palace.'],
    ],
    fits: 'Caligula was the first emperor to be murdered, after less than four years, and many others were murdered after him. The Senate talked about bringing back the republic. But the guards wanted an emperor to guard, and found his uncle Claudius behind a curtain.',
    born: 'AD 12, Antium', died: 'AD 41, Rome', how: 'Great-nephew and heir of Tiberius', end: 'Stabbed by his own guards',
    know: ['His real name was Gaius.'],
  },
  claudius: {
    text: 'Claudius was the uncle of Caligula. His family thought that he was a fool. He became emperor by accident, and conquered Britain.',
    stories: [
      ['He is found behind a curtain and made emperor', 'He’d had an illness as a child that left him with a limp, a stammer and a shaking head. His own mother called him a monster that nature had begun and not finished. They kept him out of sight, and he wrote history books. When Caligula was murdered in AD 41, a soldier saw his feet under a curtain. He fell to his knees to beg for his life, and was carried off and made emperor.'],
      ['He conquers Britain', 'A man like that needed a victory. In 43 he sent four legions over the Channel, and came himself when it was safe, for 16 days, with elephants. Colchester was made the capital. He also built a new harbour for Rome, and used freed slaves as his ministers, because they were good at the job.'],
      ['His dangerous wives', 'Claudius’s third wife, Messalina, went through a wedding with another man while he was out of Rome, and was put to death. The fourth was his niece, Agrippina. She had him adopt her son and push aside his own, Britannicus.'],
    ],
    fits: 'In 54 he died after eating mushrooms, and nearly everyone thought that Agrippina had poisoned them. Her son was Nero. The Romans stayed in Britain for more than 360 years. Robert Graves told his story in the novel I, Claudius.',
    born: '10 BC, Lyon', died: 'AD 54, Rome', how: 'Chosen by the guards', end: 'Poisoned with mushrooms, it was said, by his wife Agrippina',
  },
  nero: {
    text: 'Nero became emperor at 16, thanks to his mother, and later had her killed. He wanted to be a star of the stage. He was the last ruler from the family of Augustus.',
    stories: [
      ['He has his mother killed', 'Agrippina had married Claudius and very likely poisoned him, so that her son could rule. For five years he did it well, with the philosopher Seneca to guide him. Then she got in his way. In 59 he sent her home in a boat that was built to fall apart. She swam ashore, so he sent soldiers.'],
      ['The great fire of Rome', 'In July 64 Rome burned for more than a week. He wasn’t there when it started, and he didn’t play the fiddle, which hadn’t been invented. He opened his gardens to people who had lost their homes. But he then built a gigantic palace on the burned land, and people said that he’d started it. He blamed a small new group, the Christians, and had them burned alive.'],
      ['He sings and acts in public', 'Nero sang, acted and drove chariots in public, and nobody was allowed to leave while he was on. In Greece he won every prize, even in a race where he fell off. To Romans of good family it was like having a clown for an emperor.'],
    ],
    fits: 'In 68 the armies in Gaul and Spain turned against him, and then his guards. He hid in a villa outside Rome, and stabbed himself with a servant’s help. “What an artist dies in me!” he said. Nobody was left from Augustus’s family. Four men were emperor in the next year. The Colosseum was built on the lake of his palace.',
    know: ['Boudica’s revolt in Britain was in his time.'],
    born: 'AD 37, Antium', died: 'AD 68, near Rome', how: 'Stepson of Claudius', end: 'Killed himself as his enemies closed in',
  },
  galba: {
    text: 'Galba was an old soldier who took over when Nero fell. He was the first of four emperors in just over a year.',
    stories: [
      ['The army in Spain makes him emperor', 'Galba was 71, from a very old family, and the governor of part of Spain. In 68 he joined the rising against Nero, who killed himself, and the Senate accepted him. It taught everyone a dangerous secret, the historian Tacitus wrote: an emperor could be made somewhere other than Rome.'],
      ['He refuses to pay the guards', 'The guards had been promised a large sum of money for coming over to him. He said that he chose his soldiers and didn’t buy them. He also killed people without trial, and let greedy friends run things. On 1 January 69 the legions on the Rhine wouldn’t swear to be loyal to him.'],
      ['He is murdered in the Forum', 'Galba chose a worthy young man as his heir. Otho, a friend who’d expected it to be him, went straight to the guards with money. On 15 January Galba was carried into the Forum in a chair, and killed. A soldier couldn’t get hold of his head to carry it, because he was bald, and put his thumb in the mouth.'],
    ],
    fits: 'Tacitus said that everybody would have thought him fit to rule, if only he hadn’t ruled. After him came Otho, Vitellius and Vespasian, all in AD 69, the Year of the Four Emperors.',
    born: '3 BC, near Terracina', died: 'AD 69, Rome', how: 'Backed by the army against Nero', end: 'Murdered in the Forum by the guards',
    remember: 'The four of AD 69 were Galba, Otho, Vitellius and Vespasian.',
  },
  otho: {
    text: 'Otho was the second of the four emperors of AD 69. He got the throne by murder, and gave it up more nobly than anyone expected.',
    stories: [
      ['Nero takes his wife', 'He’d been one of the young men who went out drinking with Nero. Nero fell for his beautiful wife, Poppaea, took her, and sent Otho to govern Lusitania, now Portugal. He was there for ten years, and did it well. He was one of the first to join Galba, and when Galba chose somebody else as his heir, he had him killed.'],
      ['He fights Vitellius for the throne', 'The army on the Rhine had already picked its own man, Vitellius, and was marching on Italy. Otho was rather vain, and wore a wig, but he went north on foot in front of his men. In April his army was beaten near Cremona.'],
      ['He kills himself to end the war', 'Otho had more troops on the way, and they begged him to go on. He said that it was better for one man to die for all than for all to die for one. He gave away his money, burned letters that could get his friends into trouble, slept well, and stabbed himself at dawn.'],
    ],
    fits: 'Some of his soldiers killed themselves beside his funeral fire. Vitellius marched into Rome. But the armies of the east hadn’t had their say yet, and they chose Vespasian.',
    born: 'AD 32, Ferento', died: 'AD 69, Brescello', how: 'Had Galba killed', end: 'Stabbed himself, to stop the war',
  },
  vitellius: {
    text: 'Vitellius was the third of the four emperors of AD 69. He’s remembered mostly for how much he ate.',
    stories: [
      ['His soldiers make him emperor', 'Vitellius had been a friend of Caligula, Claudius and Nero, and Galba sent him to command on the Rhine because he didn’t seem dangerous. The soldiers there liked him, and within weeks they made him emperor. His generals won the war for him. He came to look at the battlefield 40 days later, and is supposed to have said that a dead enemy smelled sweet.'],
      ['His huge meals', 'He’s said to have eaten three or four feasts a day, and to have made himself sick in between. He’d invite himself to a different house for each. One dish had pike livers, pheasant brains and flamingo tongues in it. His 60,000 soldiers lived in Rome as if they’d conquered it.'],
      ['He is dragged through the streets and killed', 'In July the armies in Egypt and Judaea chose Vespasian. By December his men had broken into Rome, and were fighting in the streets while people watched and cheered. Vitellius tried to give up, and his soldiers wouldn’t let him. He was found hiding in a doorkeeper’s room, dragged through the Forum, killed and thrown in the Tiber.'],
    ],
    fits: 'Vitellius had lasted eight months. The year of the four emperors was over, and the winner, Vespasian, would bring in a new family and a long spell of order.',
    born: 'AD 15, Nuceria or Rome', died: 'AD 69, Rome', how: 'Chosen by the army on the Rhine', end: 'Dragged through the streets, killed and thrown in the Tiber',
  },
  vespasian: {
    text: 'Vespasian came out on top of the four emperors of AD 69. He was a plain, funny soldier, and he started the Colosseum.',
    stories: [
      ['A soldier who once sold mules', 'Vespasian’s father was a tax collector. He had commanded a legion in the invasion of Britain, and taken the Isle of Wight. He was once in disgrace for falling asleep while Nero was singing, and was so short of money that he traded in mules. Then the Jews of Judaea rebelled, and Nero needed a good general who was too humble to be a danger.'],
      ['The armies in the east make him emperor', 'When Vitellius took over in Rome, the armies in the east chose Vespasian. He cut off Rome’s grain from Egypt, and let others fight for him. He left his son Titus to finish the war in Judaea.'],
      ['He taxes everything, even urine', 'Nero and the wars had emptied the treasury. Vespasian taxed everything, even the urine that was collected from toilets to clean cloth. Titus said that it was disgusting. He held a coin under his nose, and asked if it smelled. With the money and the loot from Jerusalem, he gave Rome a huge arena, on the site of Nero’s private lake.'],
    ],
    fits: 'Vespasian was the first emperor whose own son followed him. As he lay dying in 79 he made a joke about how emperors were turned into gods: “Oh dear, I think I’m becoming a god.” He stood up to die, because an emperor should die on his feet. His sons, Titus and Domitian, were the next two.',
    born: 'AD 9, Falacrina', died: 'AD 79, Aquae Cutiliae', how: 'Won the civil war of AD 69', end: 'Natural causes',
  },
  titus: {
    text: 'Titus was the elder son of Vespasian. He destroyed Jerusalem, and was then a kind and popular emperor for only two years.',
    stories: [
      ['He destroys Jerusalem', 'In AD 70 his father left him to end the Jewish revolt. After months of hunger the city was taken and the Temple was burned. All that is left of it is the Western Wall, where Jews still pray. The Arch of Titus in Rome shows his men carrying off its great gold candlestick. While he was there he fell in love with a Jewish queen, Berenice. The Romans wouldn’t have it, and he sent her away.'],
      ['Vesuvius buries Pompeii', 'On a day in the autumn of 79 Mount Vesuvius blew up, and buried Pompeii and Herculaneum. The writer Pliny the Elder died trying to help. The next year Rome burned for three days, and then there was plague. Titus paid for repairs himself.'],
      ['He opens the Colosseum', 'Titus opened his father’s arena in 80, with 100 days of games. Some 9,000 animals were killed, and the floor was flooded for a sea battle.'],
    ],
    fits: 'People had been afraid that he’d be another Nero. Instead he said one evening that he’d wasted a day, because he hadn’t done anybody a favour. He died of a fever at 41. Some said that his brother, Domitian, had helped it along.',
    born: 'AD 39, Rome', died: 'AD 81, Aquae Cutiliae', how: 'Son of Vespasian', end: 'A fever',
  },
  domitian: {
    text: 'Domitian was the younger son of Vespasian, and brother of Titus. He ran the empire well, but ruled by fear.',
    stories: [
      ['Nobody gave him anything to do', 'Domitian grew up in the shadow of Titus, and wasn’t given anything to do. When he was emperor, he’s said to have spent hours alone, catching flies and stabbing them with a pen. He didn’t pretend, as others had, that the Senate mattered, and liked to be called “lord and god”.'],
      ['A dinner that frightened his guests', 'Domitian once invited senators to a dinner where everything was black: the room, the food and the boys who served it. Beside each place was a gravestone with the guest’s name. He talked about nothing but death. They went home sure that they’d be killed, and then a messenger knocked, with their gravestone, made of silver, as a gift.'],
      ['He is afraid of plots, and is murdered', 'Domitian saw plots everywhere, and after a real one in 89 had many senators killed. He lined the walk where he took exercise with stone polished like a mirror. In 96 his own staff, with his wife perhaps in on it, sent in a man with a bandaged arm. There was a dagger in the bandage.'],
    ],
    fits: 'He’d paid the soldiers well and looked after the borders and the money, and the good emperors who followed kept many of his men. The Senate was so happy that it had his name chipped off every building. It chose the next emperor itself: old, safe Nerva. Rome’s Piazza Navona keeps the shape of a stadium that Domitian built.',
    born: 'AD 51, Rome', died: 'AD 96, Rome', how: 'Brother of Titus', end: 'Stabbed by his own staff',
  },
  nerva: {
    text: 'Nerva was an elderly senator who was picked to calm things down after Domitian was murdered. His one great act was to choose the right man to follow him.',
    stories: [
      ['Why the Senate chose him', 'Nerva was 65, with no children, and had got on with every emperor from Nero to Domitian. He let people out of exile, lent money to farmers, and swore that he’d never kill a senator. One consul muttered that it was bad to have an emperor under whom nobody could do anything, but worse to have one under whom everybody could do everything.'],
      ['The guards lock him in his palace', 'The army had liked Domitian. In 97 the Praetorian Guard, who protected the emperor, shut Nerva in his palace and made him hand over the men who had killed him. He offered them his own neck instead, and they took no notice. He was even made to thank them.'],
      ['He adopts Trajan', 'Nerva knew that he needed somebody strong. He adopted Trajan, who commanded the armies on the Rhine, and died three months later, after a reign of 16 months.'],
    ],
    fits: 'Nerva was the first of what are called the Five Good Emperors. None of the first four had a son who lived, so each adopted the best man he could find. It gave Rome over 80 years of good rule. The fifth, Marcus Aurelius, did have a son, and that ended it.',
    born: 'AD 30, Narni', died: 'AD 98, Rome', how: 'Chosen by the Senate', end: 'A stroke and a fever',
    remember: 'The Five Good Emperors were Nerva, Trajan, Hadrian, Antoninus Pius and Marcus Aurelius.',
  },
  trajan: {
    text: 'Trajan was a soldier from Spain, and the first emperor born outside Italy to a family from the provinces. The Roman Empire was never bigger than in his time.',
    stories: [
      ['A fair and popular emperor', 'Nerva had adopted him because the army trusted him. He walked into Rome on foot, and treated senators as his friends. He had money given out to feed poor children. The Senate gave him the title Optimus, “the best”. When Pliny, one of his governors, wrote to ask what to do about Christians, he answered that they shouldn’t be hunted down, and that nobody should be charged because of a letter without a name.'],
      ['He conquers Dacia, now Romania', 'In two hard wars he conquered Dacia, now Romania. Its king, Decebalus, had hidden his treasure under a river, and killed himself. It paid for a new forum, a great market and roads. A column 30 metres high tells the story, in a strip of carving that winds up it 23 times, with over 2,500 figures.'],
      ['He reaches the Persian Gulf', 'When he was 60 he attacked Parthia, in what is now Iraq and Iran. He got to the Gulf, saw a ship leaving for India, and wept because he was too old to follow Alexander the Great there. The new lands were rebelling behind him already.'],
    ],
    fits: 'Trajan died on the way home in 117. His cousin Hadrian became emperor, and gave back much of the east at once. For 200 years the Senate wished each new emperor to be “luckier than Augustus and better than Trajan”. Romanian still comes from the Latin of his settlers.',
    born: 'AD 53, Italica, Spain', died: 'AD 117, Selinus, now in Türkiye', how: 'Adopted by Nerva', end: 'A stroke',
  },
  hadrian: {
    text: 'Hadrian was a cousin of Trajan, and followed him. He stopped the empire from growing, and built walls to guard it. The one in Britain has his name.',
    stories: [
      ['Did Trajan really choose him?', 'Trajan’s wife said that he’d adopted Hadrian on his deathbed, and not everybody believed her. Four senators who might have been against him were killed at once, and the Senate never forgave him. He gave up Trajan’s conquests in the east, because they couldn’t be held.'],
      ['He travels and builds a wall in Britain', 'Hadrian spent more than half of his 21 years on the road, and visited almost every province. He marched with the soldiers, bareheaded, and ate what they did. In 122 he came to Britain, and had a wall built from sea to sea, 73 miles long, “to separate the Romans from the barbarians”.'],
      ['The death of Antinous', 'Hadrian loved everything Greek, and wore a beard like a Greek philosopher, which started a fashion. He loved a Greek youth, Antinous. In 130 Antinous drowned in the Nile, and nobody knows how. Hadrian wept in front of everyone, built a city where it happened, and had him made a god. More statues of him have been found than of almost anyone else from ancient Rome.'],
      ['The Jews rebel', 'Hadrian planned a Roman city on the ruins of Jerusalem. The Jews rose up under Simon Bar Kokhba, and it took three years to beat them. Hundreds of thousands died, and Jews were banned from the city.'],
    ],
    fits: 'Hadrian built the Pantheon as we see it now, and its dome is still the largest in the world made of plain concrete. He chose the next two emperors at once: Antoninus Pius, who had to adopt the young Marcus Aurelius. It worked perfectly.',
    born: 'AD 76, Italica, Spain, or Rome', died: 'AD 138, Baiae', how: 'Adopted by Trajan, on his deathbed', end: 'Heart failure, probably',
  },
  'antoninus-pius': {
    text: 'Antoninus Pius was emperor for 23 years, and almost nothing went wrong. He was adopted by Hadrian, as one of the Five Good Emperors.',
    stories: [
      ['Why he was called Pius', 'Hadrian had been hated by the end, and the Senate wanted to forget him. Antoninus insisted that he be made a god like the others. That’s probably why he was called Pius, which means dutiful. He had also been seen helping his old father-in-law into the Senate.'],
      ['He never leaves Italy', 'Antoninus Pius never left Italy in all his time. He said that an emperor’s visit cost people too much, even a careful one. He let slaves who were badly treated go to law. When there was a new border to build, in Scotland, others did it. The Antonine Wall ran from the Forth to the Clyde, 37 miles of turf, and was given up after about 20 years.'],
      ['He dies calmly', 'Antoninus Pius died in his sleep in 161, at 74, two days after he’d eaten too much Alpine cheese. An officer came to ask for the password for the night, and he said: “Equanimity.” It means keeping calm.'],
    ],
    fits: 'The historian Edward Gibbon thought that this was about the happiest time that people had ever known. But tribes were gathering beyond the Danube, and Parthia was getting ready for war. Marcus Aurelius, his adopted son, had to deal with it all.',
    born: 'AD 86, Lanuvium', died: 'AD 161, Lorium', how: 'Adopted by Hadrian', end: 'A fever, after too much Alpine cheese',
  },
  'marcus-aurelius': {
    text: 'Marcus Aurelius was a philosopher who had to spend his life at war. He was the last of the Five Good Emperors, and his private notes are still read all over the world.',
    stories: [
      ['A boy who studied philosophy', 'At 12 he took up the Stoics, Greek thinkers who said that you can’t control what happens to you, only how you take it. He slept on the ground until his mother made him use a bed. Hadrian noticed him, and had Antoninus Pius adopt him. He waited for 23 years, and then insisted on sharing the throne with his adopted brother, Lucius Verus.'],
      ['Plague and war', 'Soldiers brought a plague back from the east that went on for 15 years and killed millions. Then German tribes crossed the Danube, and got as far as Italy. He sold the palace’s gold plates and his wife’s silk clothes to pay for the army. He was in camp for most of his last 12 years.'],
      ['He writes notes to himself', 'There, in the evenings, he wrote notes in Greek to keep himself going. We call them the Meditations. “When you wake up in the morning,” he told himself, “say: today I shall meet people who are meddling, ungrateful, arrogant, and dishonest.” Nobody was meant to read them.'],
    ],
    fits: 'Four emperors in a row had chosen the best man to follow them. He had a son who lived, and chose him: Commodus. “Our history now falls from a kingdom of gold to one of iron and rust,” wrote a man who lived through it. Marcus is the old emperor at the start of the film Gladiator.',
    know: ['His statue on a horse survived because people later thought it was Constantine, a Christian.'],
    born: 'AD 121, Rome', died: 'AD 180, on the Danube', how: 'Adopted by Antoninus Pius', end: 'Illness, probably the plague',
  },
  'lucius-verus': {
    text: 'Lucius Verus was the adopted brother of Marcus Aurelius. They were the first two men to be emperor at the same time.',
    stories: [
      ['Two brothers share the throne', 'Hadrian had picked his father as heir, and the father died. So Hadrian had Antoninus Pius adopt both Marcus and the boy, who was seven. When Antoninus died in 161, the Senate wanted only Marcus, and he refused unless Lucius could be emperor as well. Lucius was easy-going and good-looking, did what his brother told him, and there was no quarrel.'],
      ['He lets others win a war for him', 'Parthia, the empire in what is now Iran, had attacked. Marcus sent Lucius, perhaps hoping that it would make him grow up. He spent much of the war at Antioch, with a mistress called Panthea, and had the results of the chariot races sent to him. He was wise enough to let good generals win it.'],
      ['His soldiers bring home a plague', 'In 166 he came home in triumph. His soldiers had caught something in the east, probably smallpox. It spread across the empire, and may have killed five million people or more.'],
    ],
    fits: 'Lucius Verus died suddenly in 169, on the way back from the Danube with Marcus, who had him made a god. The idea of sharing the job came back a century later, when the empire had become too big for one man.',
    know: ['He is said to have sprinkled gold dust on his blond hair.', 'He fed his favourite horse on raisins and nuts.'],
    born: 'AD 130, Rome', died: 'AD 169, Altinum', how: 'Adopted by Antoninus Pius', end: 'A stroke, or the plague',
  },
  commodus: {
    text: 'Commodus was the son of Marcus Aurelius, and nothing like him. He wanted to be a gladiator.',
    stories: [
      ['His sister tries to have him killed', 'Commodus was the first emperor born while his father was ruling. He was 18 when Marcus died in 180. He made a quick peace on the Danube and hurried back to Rome. Two years later his own sister, Lucilla, had someone attack him. The man wasted time by shouting “The Senate sends you this!”, and was caught. After that Commodus trusted nobody, and left the work to one favourite after another.'],
      ['He fights as a gladiator', 'Commodus dressed in a lion skin, carried a club, and said that he was Hercules come back. He fought in the Colosseum hundreds of times. The men he met had wooden or blunt swords, and knew better than to win. He shot ostriches with special arrows, and held up a head to the senators, to show that theirs could be next. One of them, Dio, chewed leaves from his garland so as not to laugh.'],
      ['He names Rome after himself', 'Commodus called the city Colonia Commodiana, and renamed all 12 months after himself.'],
    ],
    fits: 'On the last night of 192 his mistress, Marcia, found her name on a list of people to be killed, and gave him poisoned wine. He was sick, so a wrestler strangled him in his bath. Nobody was ready to follow him. In 193 five men said that they were emperor. Many people date the decline of Rome from him. He’s the villain of Gladiator.',
    born: 'AD 161, Lanuvium', died: 'AD 192, Rome', how: 'Son of Marcus Aurelius', end: 'Poisoned, then strangled in his bath by a wrestler',
  },
  pertinax: {
    text: 'Pertinax was a freed slave’s son who worked his way up to be emperor. He lasted 87 days.',
    stories: [
      ['A teacher who became a soldier', 'Pertinax started out teaching grammar, found that it didn’t pay, and joined the army. He was a good soldier, strict and honest. Marcus Aurelius noticed him. In Britain, where he was governor, a legion that didn’t like his discipline rioted and left him for dead among the bodies.'],
      ['He makes the guards angry', 'On the night that Commodus was strangled, men came to his house. He thought that they’d come to kill him. They took him to the guards’ camp and made him emperor. He sold off Commodus’s gold chariots and silk clothes, tried to make the guards behave, and paid them only half of what they’d been promised.'],
      ['The guards kill him', 'On 28 March 193 about 200 or 300 of them marched into the palace with swords. He could have hidden. He came out, and spoke to them so well that they put their swords away, until one shouted: “The soldiers have sent you this!” They put his head on a spear.'],
    ],
    fits: 'Then they did something that Rome never forgot, and sold the empire to the highest bidder, Didius Julianus. The general who took it from him, Septimius Severus, said that he’d come to avenge Pertinax, and gave him a grand funeral.',
    born: 'AD 126, Alba', died: 'AD 193, Rome', how: 'Chosen after Commodus’s murder', end: 'Killed by the Praetorian Guard',
  },
  'didius-julianus': {
    text: 'Didius Julianus was a rich senator who bought the Roman Empire at an auction. He had it for nine weeks.',
    stories: [
      ['The guards sell the empire', 'The guards had just murdered Pertinax. They stood on the wall of their camp, and shouted that the throne was for sale. Pertinax’s father-in-law was inside, making an offer. Julianus was at dinner, and his wife and daughter told him to hurry. He stood outside and bid with his fingers. He won with 25,000 sesterces for each guard, about what they’d earn in eight years.'],
      ['The people don’t want him', 'When he came out, crowds called him a thief and threw stones. They shouted for the generals in the provinces to come and save them. Three did, in Syria, Britain and on the Danube, and each was made emperor by his own men. Septimius Severus was the nearest.'],
      ['He is killed after nine weeks', 'Julianus tried to train elephants to fight, and barred the palace doors. The guards were no use. The Senate voted for his death on 1 June 193. A soldier found him alone, crying. “But what evil have I done? Whom have I killed?” he said.'],
    ],
    fits: 'Severus sacked all of the guards, and put his own soldiers in their place. But the lesson was plain: whoever paid the army owned the empire. It got worse over the next century.',
    born: 'AD 133, Milan', died: 'AD 193, Rome', how: 'Outbid Pertinax’s father-in-law', end: 'Killed in the palace by a soldier',
  },
  'septimius-severus': {
    text: 'Septimius Severus was the first emperor from Africa. He won a civil war against four rivals, and died in York.',
    stories: [
      ['He marches on Rome and takes power', 'Septimius Severus was born in Leptis Magna, a rich city in what is now Libya, and is said to have kept his African accent. He commanded the army on the Danube when Pertinax was murdered in 193. He marched to Rome, tricked the guards into coming out without weapons, and sent them away. Then he beat the generals of Syria and of Britain, one after the other. It took four years.'],
      ['He makes the army stronger', 'Septimius Severus raised the soldiers’ pay, let them marry, and took their officers into government. He killed 29 senators. He made his home town one of the most beautiful in the empire, and its ruins are still there. His clever Syrian wife, Julia Domna, gathered thinkers round her.'],
      ['He tries to conquer Scotland', 'In 208 he came to Britain with some 40,000 men, to conquer the north. The people there hid in the bogs, and picked off his soldiers. He had gout, and was carried in a chair. His elder son, Caracalla, rode up behind him one day with his sword out, in front of the army, and lost his nerve.'],
    ],
    fits: 'Septimius Severus died in York in February 211. He told his two sons: “Get on with each other, make the soldiers rich, and don’t care about anybody else.” Caracalla made the soldiers rich, but he hated his brother. He had this brother, Geta, killed before the year was out.',
    born: 'AD 145, Leptis Magna, now in Libya', died: 'AD 211, York', how: 'Marched on Rome with the army of the Danube', end: 'Illness, while on campaign',
    know: ['His arch still stands in the Forum in Rome.'],
  },
  caracalla: {
    text: 'Caracalla was the elder son of Septimius Severus. He murdered his brother, and made nearly everyone in the empire a Roman citizen.',
    stories: [
      ['He has his brother murdered', 'Caracalla and his brother Geta were to rule together, and couldn’t stand each other. In December 211 he asked their mother, Julia Domna, to call them to her room to make peace. His officers were waiting. Geta died in her lap, and she wasn’t allowed to cry. Then Caracalla had perhaps 20,000 of Geta’s friends killed.'],
      ['He makes nearly everyone a Roman citizen', 'In 212 he said that every free person in the empire was a Roman citizen. It had been a prize for centuries. A senator who hated him thought that he only wanted more people to pay the tax on wills. Even so, a farmer in Syria or Wales was now as Roman as anyone.'],
      ['He thinks he is Alexander the Great', 'Caracalla believed that he was Alexander the Great come back, and had an army copy its old weapons. When people in Alexandria made fun of him, he had thousands of them killed. He lived like a common soldier, and wore the hooded cloak, a caracalla, that gave him his name.'],
    ],
    fits: 'In 217, on the way to fight Parthia, he stopped by the road to relieve himself, and one of his own guards stabbed him. The head of the guard, Macrinus, had planned it. The ruins of his great baths, for 1,600 people at a time, are still used for opera.',
    born: 'AD 188, Lyon', died: 'AD 217, near Carrhae, now in Türkiye', how: 'Son of Septimius Severus', end: 'Stabbed by a soldier while he was relieving himself',
  },
  geta: {
    text: 'Geta was the younger son of Septimius Severus. He shared the throne with his brother, Caracalla, for ten months, and was then murdered by him.',
    stories: [
      ['He and his brother hate each other', 'Geta and Caracalla had fought about everything since they were boys, from quails to chariots. Once they raced so wildly that Caracalla broke his leg. Their father brought them to Britain, partly to get them away from Rome’s bad company. After he died they came home with separate guards, and divided the palace, and blocked up every door between. They even talked about splitting the empire, until their mother asked if they’d like to split her as well.'],
      ['He is killed in his mother’s arms', 'In December 211 Caracalla said that he wanted to make peace, in their mother’s room. When Geta came in, soldiers attacked him. He ran to her, and was killed as she held him. He was 22.'],
      ['His name is cut from every stone', 'Caracalla had his name cut from every stone, and his face from every picture. It was a crime to write the name. A round painting in Berlin shows the family, with a smudge where one boy’s face should be.'],
    ],
    fits: 'The Romans sometimes tried to wipe out all memory of an enemy like this. In Geta’s case it had the opposite effect, because it’s the thing that he’s now remembered for. Septimius had hoped to start a long line of emperors. Within six years of his death both of his sons had been murdered. But his wife’s sister, Julia Maesa, soon made two of her own grandsons emperor.',
    born: 'AD 189, Rome', died: 'AD 211, Rome', how: 'Son of Septimius Severus', end: 'Killed by his brother’s men in his mother’s arms',
  },
  macrinus: {
    text: 'Macrinus had Caracalla murdered, and took his place. He was the first emperor who had never been a senator, and he never saw Rome while he ruled.',
    stories: [
      ['A letter makes him kill Caracalla', 'Macrinus was a lawyer from what is now Algeria, with a pierced ear, who had become head of the guard. A fortune teller in Africa said that he’d be emperor. That sort of thing got people killed. The letter that warned Caracalla of it came with a pile of others, and Caracalla told Macrinus to open the post. He read it, and knew that he had to act first. In April 217 he found a soldier with a grudge.'],
      ['He cuts the soldiers’ pay', 'For three days he pretended to be upset. Then the army chose him, as nobody else was there. He lost to Parthia and paid for peace. Next he cut the pay of new soldiers. It saved money, but it made the army hate him.'],
      ['Caracalla’s aunt finds a rival', 'Caracalla’s aunt, Julia Maesa, had been sent home to Syria. She was rich and angry. She smuggled her grandson, who was 14, into an army camp, and let it be known that he was Caracalla’s son. The soldiers came over to him.'],
    ],
    fits: 'Macrinus was beaten near Antioch in June 218. He shaved off his beard and ran, and got nearly as far as Europe before he was caught. The new emperor was the boy, Elagabalus, and Rome was run by his grandmother.',
    born: 'AD 165, Caesarea, now in Algeria', died: 'AD 218, Cappadocia', how: 'Had Caracalla killed', end: 'Caught and executed on the run',
  },
  elagabalus: {
    text: 'Elagabalus was a boy from Syria who became emperor at 14, because his grandmother said that he was Caracalla’s son. He shocked Rome in every way he could.',
    stories: [
      ['He brings his god to Rome', 'Elagabalus was the priest of a sun god in the city of Emesa, now Homs, and took the god’s name. He brought its sacred stone to Rome, in a chariot that nobody drove, and walked backwards in front of it. He told the Romans that it came before Jupiter, and built it a temple on the Palatine Hill. Senators had to stand and watch while he danced round it.'],
      ['His marriages', 'Elagabalus married four or five women in under four years. One was a Vestal Virgin, a priestess who could be buried alive for breaking her vow. He also called a slave, a chariot driver, his husband, wore make-up, and is said to have asked doctors whether they could make him a woman. Some people today think of Elagabalus as transgender. Those who wrote about it at the time hated him, so it’s hard to be sure.'],
      ['The story of the rose petals', 'In one story he let so many flowers fall from the ceiling at a dinner that some of the guests were smothered.'],
    ],
    fits: 'Elagabalus’s grandmother, Julia Maesa, saw that it couldn’t last, and had him adopt his sensible cousin, Alexander. When he tried to have the boy killed, in March 222, the guards killed him instead, with his mother, and threw him in the Tiber. He was about 18.',
    born: 'About AD 204, probably in Emesa, Syria', died: 'AD 222, Rome', how: 'Said to be Caracalla’s son', end: 'Killed by the guards, with his mother',
  },
  'severus-alexander': {
    text: 'Severus Alexander was the cousin of Elagabalus, and emperor at 13. He was the last of the family that Septimius Severus had begun. After him came 50 years of chaos.',
    stories: [
      ['His mother rules for him', 'Severus Alexander’s grandmother, Julia Maesa, and then his mother, Julia Mamaea, ran things for him, with a council of 16 senators and the best lawyers in Rome. After Elagabalus everyone was thankful. He was polite, liked a quiet life, and is said to have had statues of Jesus, Abraham and Orpheus in his private chapel. But the soldiers thought that he did what his mother told him, and that she was mean with money.'],
      ['Wars in the east and on the Rhine', 'In the east a new Persian family, the Sasanians, had overthrown Parthia and wanted back everything that had been Persian. He fought them to a draw. Then Germans crossed the Rhine, where many of his men had their homes.'],
      ['His own soldiers kill him', 'In 235 he offered the Germans money instead of fighting them. It was too much for the army. A huge soldier called Maximinus, once a shepherd, was made emperor. Alexander and his mother were killed in their tent. He’s said to have clung to her, and blamed her.'],
    ],
    fits: 'In the next 50 years Rome had more than 20 emperors, and nearly all of them were killed. There was plague, money became worthless, and parts broke away. In 284 Diocletian put it together again, by dividing the work among four rulers. That’s why this quiz stops here.',
    born: 'AD 208, Arca Caesarea, now in Lebanon', died: 'AD 235, near Mainz', how: 'Cousin and heir of Elagabalus', end: 'Killed by his troops, with his mother',
  },
};
