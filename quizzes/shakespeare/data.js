// Shakespeare's plays: the 36 in the First Folio of 1623, grouped as it groups them, with Pericles and The Two
// Noble Kinsmen (both written with other people, and left out of the Folio) added to the comedies. The clue is the plot, and the
// line underneath is about when it was written, which nobody knows exactly.
//
// An entry: item(title, clue, about when, other accepted answers).
import { item } from '../../js/shared/clues.js';

// The two and three part histories, however the part is written: "Henry IV, Part 1", "1 Henry IV", "Henry 4 Part One"
const part = (king, number, n, word, roman) => [king, `Henry ${number}`]
  .flatMap(k => [`${k}, Part ${n}`, `${k} Part ${word}`, `${k} Part ${roman}`, `${k} ${n}`, `${n} ${k}`, `Part ${n} ${k}`])
  .map(form => `=${form}`);

export const PAGES = [
  {
    id: 'comedies', title: 'Comedies', years: '', colour: 'yellow',
    entries: [
      item('The Tempest', 'A deposed duke raises a storm to bring his enemies ashore', 'About 1611', ['Tempest']),
      item('The Two Gentlemen of Verona', 'Proteus drops his girlfriend for his best friend’s; there’s a dog called Crab', 'About 1590', ['Two Gentlemen of Verona', '2 Gentlemen of Verona']),
      item('The Merry Wives of Windsor', 'Falstaff courts two women and is dumped in the river with the laundry', 'About 1597', ['Merry Wives of Windsor', 'Merry Wives']),
      item('Measure for Measure', 'A strict deputy cracks down on vice in Vienna, then breaks his own law', 'About 1604'),
      item('The Comedy of Errors', 'Two pairs of identical twins are mixed up in Ephesus', 'About 1594', ['Comedy of Errors']),
      item('Much Ado About Nothing', 'Beatrice and Benedick are tricked into falling in love', 'About 1598', ['Much Ado']),
      item('Love’s Labour’s Lost', 'A king and three lords swear off women, then a princess arrives', 'About 1595', ['Loves Labours Lost', 'Love’s Labor’s Lost', 'Love’s Labour Lost']),
      item('A Midsummer Night’s Dream', 'A weaver is given a donkey’s head in a wood near Athens', 'About 1595', ['Midsummer Night’s Dream', 'Midsummer Nights Dream', 'Midsummer Night Dream']),
      item('The Merchant of Venice', 'A moneylender demands a pound of flesh', 'About 1596', ['Merchant of Venice']),
      item('As You Like It', 'Rosalind goes into the Forest of Arden dressed as a boy', 'About 1599'),
      item('The Taming of the Shrew', 'Petruchio marries Katherina for her money and sets out to break her will', 'About 1591', ['Taming of the Shrew']),
      item('All’s Well That Ends Well', 'Helena cures a king and picks a husband, who runs away', 'About 1604', ['Alls Well That Ends Well', 'All’s Well']),
      item('Twelfth Night', 'Viola, shipwrecked, serves Orsino as a boy; Malvolio puts on yellow stockings', 'About 1601', ['12th Night', 'Twelfth Night, or What You Will', 'What You Will']),
      item('The Winter’s Tale', 'A jealous king, a lost daughter and an exit pursued by a bear', 'About 1610', ['Winter’s Tale', 'A Winter’s Tale', 'Winters Tale']),
      item('Pericles, Prince of Tyre', 'A prince flees a king’s riddle, and loses his wife and daughter at sea', 'About 1608, written with George Wilkins', ['Pericles']),
      item('The Two Noble Kinsmen', 'Palamon and Arcite, cousins in prison, fall for the same woman', 'About 1613, written with John Fletcher', ['Two Noble Kinsmen', '2 Noble Kinsmen']),
    ],
  },
  {
    id: 'histories', title: 'Histories', years: '', colour: 'red',
    entries: [
      item('King John', 'Prince Arthur jumps from a castle wall, and England’s king is poisoned by a monk', 'About 1596', ['The Life and Death of King John', '=John']),
      item('Richard II', 'A king gives up his crown to Bolingbroke; “this scepter’d isle”', 'About 1595', ['=Richard II', '=Richard 2', '=Richard the Second', '=King Richard II', '=King Richard the Second']),
      item('Henry IV, Part 1', 'Prince Hal drinks with Falstaff, then kills Hotspur at Shrewsbury', 'About 1597', part('Henry IV', 4, 1, 'One', 'I')),
      item('Henry IV, Part 2', 'Hal is crowned, and turns his back on Falstaff', 'About 1598', part('Henry IV', 4, 2, 'Two', 'II')),
      item('Henry V', '“Once more unto the breach”, on the way to Agincourt', 'About 1599', ['=Henry V', '=Henry 5', '=Henry the Fifth', '=King Henry V', '=King Henry the Fifth']),
      item('Henry VI, Part 1', 'Joan of Arc fights the English, and roses are picked in a garden', 'About 1592', part('Henry VI', 6, 1, 'One', 'I')),
      item('Henry VI, Part 2', 'Jack Cade’s rebels: “The first thing we do, let’s kill all the lawyers”', 'About 1591', part('Henry VI', 6, 2, 'Two', 'II')),
      item('Henry VI, Part 3', 'York is given a paper crown and killed, and his son Edward takes the throne', 'About 1591', part('Henry VI', 6, 3, 'Three', 'III')),
      item('Richard III', 'Now is the winter of our discontent; and two princes in the Tower', 'About 1593', ['=Richard III', '=Richard 3', '=Richard the Third', '=King Richard III', '=King Richard the Third']),
      item('Henry VIII', 'Katherine of Aragon is divorced and Wolsey falls; a performance burned down the Globe', 'About 1613, written with John Fletcher', ['=Henry VIII', '=Henry 8', '=Henry the Eighth', '=King Henry VIII', '=King Henry the Eighth', 'All Is True']),
    ],
  },
  {
    id: 'tragedies', title: 'Tragedies', years: '', colour: 'blue',
    entries: [
      item('Troilus and Cressida', 'Lovers are parted during the siege of Troy', 'About 1602'),
      item('Coriolanus', 'A proud Roman general is banished and joins the enemy, until his mother begs him to stop', 'About 1608'),
      item('Titus Andronicus', 'A Roman general bakes two brothers in a pie and serves it to their mother', 'About 1592', ['=Titus']),
      item('Romeo and Juliet', 'Two teenagers from feuding families in Verona', 'About 1595'),
      item('Timon of Athens', 'A generous man runs out of money and friends, and goes to live in a cave', 'About 1606, written with Thomas Middleton', ['=Timon']),
      item('Julius Caesar', 'Brutus joins a plot, and Mark Antony asks Romans to lend him their ears', 'About 1599', ['=Caesar']),
      item('Macbeth', 'Three witches, a dagger and a wood that moves', 'About 1606', ['The Scottish Play']),
      item('Hamlet', 'A prince of Denmark sees his father’s ghost and puts off his revenge', 'About 1600', ['Hamlet, Prince of Denmark']),
      item('King Lear', 'An old man divides his kingdom between his daughters', 'About 1605', ['=Lear']),
      item('Othello', 'Iago uses a handkerchief to make a general jealous of his wife', 'About 1603'),
      item('Antony and Cleopatra', 'A Roman loves an Egyptian queen, who dies by the bite of an asp', 'About 1606', ['Anthony and Cleopatra']),
      item('Cymbeline', 'Imogen, a British princess, wakes beside a headless body', 'About 1610', ['Cymbeline, King of Britain']),
    ],
  },
];
