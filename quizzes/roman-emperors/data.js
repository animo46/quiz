// Roman emperors of the Principate: from Augustus to the murder of Severus Alexander in 235, which began
// fifty years of crisis and some two dozen short-lived emperors. Co-emperors who reigned in their own
// right (Lucius Verus, Geta) have boxes; usurpers and rival claimants (Pescennius Niger, Clodius
// Albinus) don't. All dates are AD unless marked BC.
//
// An entry: { id, name, dates, forms, note? }. `note` is shown under the dates (co-emperor, not of the
// dynasty). Little words are optional when typing ("Antoninus Pius" = "Antoninus the Pious").

export const PAGES = [
  {
    id: 'julio-claudian', title: 'Julio-Claudians', years: '27 BC – AD 68', colour: 'blue',
    about: 'Augustus founds the empire; his family holds it until Nero.',
    entries: [
      { id: 'augustus', name: 'Augustus', dates: '27 BC – AD 14', forms: ['Augustus', 'Octavian', 'Octavius', 'Caesar Augustus', 'Gaius Octavius'] },
      { id: 'tiberius', name: 'Tiberius', dates: '14–37', forms: ['Tiberius', 'Tiberius Caesar'] },
      { id: 'caligula', name: 'Caligula', dates: '37–41', forms: ['Caligula', 'Gaius', 'Gaius Caesar'] },
      { id: 'claudius', name: 'Claudius', dates: '41–54', forms: ['Claudius', 'Claudius Caesar'] },
      { id: 'nero', name: 'Nero', dates: '54–68', forms: ['Nero', 'Nero Caesar'] },
    ],
  },
  {
    id: 'flavian', title: 'Four emperors and the Flavians', years: '68–96', colour: 'red',
    about: 'Civil war in 69, then Vespasian and his sons: the Colosseum and Pompeii.',
    entries: [
      { id: 'galba', name: 'Galba', dates: '68–69', note: 'Year of the Four Emperors', forms: ['Galba'] },
      { id: 'otho', name: 'Otho', dates: '69', note: 'Year of the Four Emperors', forms: ['Otho'] },
      { id: 'vitellius', name: 'Vitellius', dates: '69', note: 'Year of the Four Emperors', forms: ['Vitellius'] },
      { id: 'vespasian', name: 'Vespasian', dates: '69–79', forms: ['Vespasian', 'Vespasianus'] },
      { id: 'titus', name: 'Titus', dates: '79–81', forms: ['Titus'] },
      { id: 'domitian', name: 'Domitian', dates: '81–96', forms: ['Domitian', 'Domitianus'] },
    ],
  },
  {
    id: 'antonine', title: 'Nerva–Antonines', years: '96–192', colour: 'teal',
    about: 'The “five good emperors”, Hadrian’s Wall and the empire at its greatest extent.',
    entries: [
      { id: 'nerva', name: 'Nerva', dates: '96–98', forms: ['Nerva'] },
      { id: 'trajan', name: 'Trajan', dates: '98–117', forms: ['Trajan', 'Traianus', 'Trajanus'] },
      { id: 'hadrian', name: 'Hadrian', dates: '117–138', forms: ['Hadrian', 'Hadrianus'] },
      { id: 'antoninus-pius', name: 'Antoninus Pius', dates: '138–161', forms: ['Antoninus Pius', 'Antoninus'] },
      { id: 'marcus-aurelius', name: 'Marcus Aurelius', dates: '161–180', forms: ['Marcus Aurelius', 'Aurelius'] },
      { id: 'lucius-verus', name: 'Lucius Verus', dates: '161–169', note: 'Co-emperor', forms: ['Lucius Verus', 'Verus'] },
      { id: 'commodus', name: 'Commodus', dates: '180–192', forms: ['Commodus'] },
    ],
  },
  {
    id: 'severan', title: 'The Severans', years: '193–235', colour: 'yellow',
    about: 'The Year of the Five Emperors, then an African-born dynasty.',
    entries: [
      { id: 'pertinax', name: 'Pertinax', dates: '193', note: 'Year of the Five Emperors', forms: ['Pertinax'] },
      { id: 'didius-julianus', name: 'Didius Julianus', dates: '193', note: 'Year of the Five Emperors', forms: ['Didius Julianus', 'Julianus', 'Didius'] },
      { id: 'septimius-severus', name: 'Septimius Severus', dates: '193–211', forms: ['Septimius Severus', 'Severus', 'Septimius'] },
      { id: 'caracalla', name: 'Caracalla', dates: '211–217', forms: ['Caracalla'] },
      { id: 'geta', name: 'Geta', dates: '211', note: 'Co-emperor', forms: ['Geta'] },
      { id: 'macrinus', name: 'Macrinus', dates: '217–218', note: 'Not a Severan', forms: ['Macrinus'] },
      { id: 'elagabalus', name: 'Elagabalus', dates: '218–222', forms: ['Elagabalus', 'Heliogabalus'] },
      { id: 'severus-alexander', name: 'Severus Alexander', dates: '222–235', forms: ['Severus Alexander', 'Alexander Severus', 'Alexander'] },
    ],
  },
];
