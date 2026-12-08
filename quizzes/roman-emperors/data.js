// Roman emperors of the Principate: from Augustus to the murder of Severus Alexander in 235, which began
// fifty years of crisis and some two dozen short-lived emperors. Co-emperors who reigned in their own
// right (Lucius Verus, Geta) have boxes; usurpers and rival claimants (Pescennius Niger, Clodius
// Albinus) don't. All dates are AD unless marked BC.
//
// An entry: { id, name, dates, clue, forms, note? }. `note` (co-emperor, not of the dynasty) and then
// `clue` (what they're known for, never the name) are shown under the dates.
// Little words are optional when typing ("Antoninus Pius" = "Antoninus the Pious").

export const PAGES = [
  {
    id: 'julio-claudian', title: 'Julio-Claudians', years: '27 BC – AD 68', colour: 'blue',
    about: 'The first emperor founds the empire; his family holds it for a century.',
    entries: [
      { id: 'augustus', name: 'Augustus', dates: '27 BC – AD 14', clue: 'Won at Actium; “found Rome brick and left it marble”', forms: ['Augustus', 'Octavian', 'Octavius', 'Caesar Augustus', 'Gaius Octavius'] },
      { id: 'tiberius', name: 'Tiberius', dates: '14–37', clue: 'Ruled from Capri in his last years; Jesus was crucified in his reign', forms: ['Tiberius', 'Tiberius Caesar'] },
      { id: 'caligula', name: 'Caligula', dates: '37–41', clue: 'Said to have planned to make his horse a consul; killed by his guard', forms: ['Caligula', 'Gaius', 'Gaius Caesar'] },
      { id: 'claudius', name: 'Claudius', dates: '41–54', clue: 'Conquered Britain; poisoned, it was said, by his wife', forms: ['Claudius', 'Claudius Caesar'] },
      { id: 'nero', name: 'Nero', dates: '54–68', clue: 'Rome burned, and he blamed the Christians', forms: ['Nero', 'Nero Caesar'] },
    ],
  },
  {
    id: 'flavian', title: 'Four emperors and the Flavians', years: '68–96', colour: 'red',
    about: 'Civil war in 69, then a general and his two sons: the Colosseum and Pompeii.',
    entries: [
      { id: 'galba', name: 'Galba', dates: '68–69', clue: 'An old general who rose against the last of the dynasty', note: 'Year of the Four Emperors', forms: ['Galba'] },
      { id: 'otho', name: 'Otho', dates: '69', clue: 'Took his own life after losing at Bedriacum', note: 'Year of the Four Emperors', forms: ['Otho'] },
      { id: 'vitellius', name: 'Vitellius', dates: '69', clue: 'A notorious glutton, dragged through Rome and killed', note: 'Year of the Four Emperors', forms: ['Vitellius'] },
      { id: 'vespasian', name: 'Vespasian', dates: '69–79', clue: 'Began the Colosseum; taxed urine: “money doesn’t stink”', forms: ['Vespasian', 'Vespasianus'] },
      { id: 'titus', name: 'Titus', dates: '79–81', clue: 'Destroyed the Temple in Jerusalem; Vesuvius erupted in his reign', forms: ['Titus'] },
      { id: 'domitian', name: 'Domitian', dates: '81–96', clue: 'A paranoid autocrat, murdered in a palace plot', forms: ['Domitian', 'Domitianus'] },
    ],
  },
  {
    id: 'antonine', title: 'Nerva–Antonines', years: '96–192', colour: 'teal',
    about: 'The “five good emperors”, Hadrian’s Wall and the empire at its greatest extent.',
    entries: [
      { id: 'nerva', name: 'Nerva', dates: '96–98', clue: 'An elderly senator who adopted a great general as heir', forms: ['Nerva'] },
      { id: 'trajan', name: 'Trajan', dates: '98–117', clue: 'Conquered Dacia; the empire at its greatest extent', forms: ['Trajan', 'Traianus', 'Trajanus'] },
      { id: 'hadrian', name: 'Hadrian', dates: '117–138', clue: 'Built a wall across Britain and rebuilt the Pantheon', forms: ['Hadrian', 'Hadrianus'] },
      { id: 'antoninus-pius', name: 'Antoninus Pius', dates: '138–161', clue: 'Twenty-three peaceful years; never left Italy as emperor', forms: ['Antoninus Pius', 'Antoninus'] },
      { id: 'marcus-aurelius', name: 'Marcus Aurelius', dates: '161–180', clue: 'The philosopher emperor who wrote the Meditations', forms: ['Marcus Aurelius', 'Aurelius'] },
      { id: 'lucius-verus', name: 'Lucius Verus', dates: '161–169', clue: 'Fought the Parthians; his troops brought back a plague', note: 'Co-emperor', forms: ['Lucius Verus', 'Verus'] },
      { id: 'commodus', name: 'Commodus', dates: '180–192', clue: 'Fought as a gladiator; strangled by a wrestler', forms: ['Commodus'] },
    ],
  },
  {
    id: 'severan', title: 'The Severans', years: '193–235', colour: 'yellow',
    about: 'The Year of the Five Emperors, then an African-born dynasty.',
    entries: [
      { id: 'pertinax', name: 'Pertinax', dates: '193', clue: 'Killed by the Praetorian Guard after 87 days', note: 'Year of the Five Emperors', forms: ['Pertinax'] },
      { id: 'didius-julianus', name: 'Didius Julianus', dates: '193', clue: 'Bought the throne when the Guard auctioned it off', note: 'Year of the Five Emperors', forms: ['Didius Julianus', 'Julianus', 'Didius'] },
      { id: 'septimius-severus', name: 'Septimius Severus', dates: '193–211', clue: 'Born in Libya; died at York campaigning in Scotland', forms: ['Septimius Severus', 'Severus', 'Septimius'] },
      { id: 'caracalla', name: 'Caracalla', dates: '211–217', clue: 'Made all free men citizens; built vast baths; killed his brother', forms: ['Caracalla'] },
      { id: 'geta', name: 'Geta', dates: '211', clue: 'Murdered by his brother in their mother’s arms', note: 'Co-emperor', forms: ['Geta'] },
      { id: 'macrinus', name: 'Macrinus', dates: '217–218', clue: 'The first emperor who wasn’t a senator: a Guard commander', note: 'Not a Severan', forms: ['Macrinus'] },
      { id: 'elagabalus', name: 'Elagabalus', dates: '218–222', clue: 'A teenage priest of a Syrian sun god, famed for excess', forms: ['Elagabalus', 'Heliogabalus'] },
      { id: 'severus-alexander', name: 'Severus Alexander', dates: '222–235', clue: 'Killed by his own troops, starting fifty years of chaos', forms: ['Severus Alexander', 'Alexander Severus', 'Alexander'] },
    ],
  },
];
