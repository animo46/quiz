// Latin phrases still used in English. The clue is what it means; the answer is the Latin.
//
// An entry: item(the Latin, what it means, where you'd meet it, other accepted spellings).
import { item } from '../../js/shared/clues.js';

export const PAGES = [
  {
    id: 'everyday', title: 'Everyday English', years: '16 phrases', colour: 'blue',
    entries: [
      item('Ad hoc', 'For this purpose', 'Arranged only when it’s needed'),
      item('Bona fide', 'In good faith', 'Genuine, the real thing', ['Bona fides']),
      item('Status quo', 'The state in which', 'Things as they are now'),
      item('Vice versa', 'The position having been turned', 'The other way round'),
      item('Per capita', 'By heads', 'For each person, as in income'),
      item('Et cetera', 'And the rest', 'Usually shortened to three letters', ['Etc', 'Etcetera', 'Et caetera']),
      item('Ad nauseam', 'To the point of sickness', 'Repeated far too often'),
      item('Alma mater', 'Nourishing mother', 'The school or university you went to'),
      item('Curriculum vitae', 'The course of life', 'A summary of your career, for a job', ['CV']),
      item('Magnum opus', 'Great work', 'An artist’s or writer’s finest piece'),
      item('Modus operandi', 'Way of operating', 'A criminal’s usual method', ['MO']),
      item('Persona non grata', 'An unwelcome person', 'Said of an expelled diplomat'),
      item('Terra firma', 'Firm ground', 'Dry land, after a voyage or a flight'),
      item('Quid pro quo', 'Something for something', 'A favour in return for a favour'),
      item('Tabula rasa', 'A scraped tablet', 'A blank slate'),
      item('Deus ex machina', 'A god from the machine', 'An unlikely ending that rescues a plot'),
    ],
  },
  {
    id: 'law', title: 'Law and argument', years: '10 phrases', colour: 'red',
    entries: [
      item('Habeas corpus', 'You should have the body', 'No one can be held without being brought before a court'),
      item('Caveat emptor', 'Let the buyer beware', 'It’s up to the buyer to check before paying'),
      item('Pro bono', 'For the public good', 'Legal work done for free', ['Pro bono publico']),
      item('In loco parentis', 'In the place of a parent', 'As a teacher is to a pupil'),
      item('Sub judice', 'Under a judge', 'Not to be discussed while a court is deciding it', ['Sub iudice']),
      item('Prima facie', 'At first sight', 'Evidence that’s enough unless it’s disproved'),
      item('Non sequitur', 'It does not follow', 'A conclusion that has nothing to do with what came before'),
      item('Sine qua non', 'Without which, not', 'Something that’s absolutely essential'),
      item('Alibi', 'Elsewhere', 'Proof that a suspect was somewhere else at the time'),
      item('Affidavit', 'He has declared on oath', 'A written statement sworn to be true'),
    ],
  },
  {
    id: 'sayings', title: 'Sayings and mottoes', years: '14 phrases', colour: 'yellow',
    entries: [
      item('Carpe diem', 'Seize the day', 'From the Roman poet Horace'),
      item('Veni, vidi, vici', 'I came, I saw, I conquered', 'Julius Caesar, on a quick victory in 47 BC', ['Veni vidi vici']),
      item('Alea iacta est', 'The die is cast', 'Said to be Caesar’s words as he crossed the Rubicon', ['Alea jacta est', 'Iacta alea est']),
      item('In vino veritas', 'In wine there is truth', 'Drink loosens tongues'),
      item('Tempus fugit', 'Time flees', 'Often written on clocks and sundials'),
      item('Memento mori', 'Remember that you will die', 'A skull in a painting, for instance'),
      item('Cogito, ergo sum', 'I think, therefore I am', 'René Descartes; the Latin is from 1644', ['Cogito ergo sum']),
      item('Mens sana in corpore sano', 'A healthy mind in a healthy body', 'From the Roman poet Juvenal'),
      item('Per ardua ad astra', 'Through adversity to the stars', 'The motto of the Royal Air Force'),
      item('E pluribus unum', 'Out of many, one', 'On the Great Seal of the United States'),
      item('Citius, altius, fortius', 'Faster, higher, stronger', 'The Olympic motto', ['Citius altius fortius']),
      item('Semper fidelis', 'Always faithful', 'The motto of the US Marine Corps', ['Semper fi']),
      item('Annus horribilis', 'A horrible year', 'Queen Elizabeth II’s words for 1992'),
      item('Ars longa, vita brevis', 'Art is long, life is short', 'From the Greek doctor Hippocrates, in Latin', ['Ars longa vita brevis']),
    ],
  },
];
