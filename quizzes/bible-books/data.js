// The 66 books of the Bible, in the order of the Protestant canon (the books Catholic and Orthodox
// Bibles add are left out). The Old Testament's 39 and the New Testament's 27 are each split into
// the usual sections.
//
// An entry: { id, name, n, clue, forms }: the clue is shown beside the box, with n (the book's place
// in the Bible) under it.
// Numbered books accept "1", "First" or "I" ("1 Kings", "First Kings", "I Kings") and the number
// must be right.

const SECTIONS = [
  { id: 'law', title: 'The Law', group: 'Old Testament', about: 'The five books of Moses: the Torah or Pentateuch.',
    books: ['Genesis', 'Exodus', 'Leviticus', 'Numbers', 'Deuteronomy'] },
  { id: 'history', title: 'History', group: 'Old Testament', about: 'From the conquest of Canaan to the return from exile.',
    books: ['Joshua', 'Judges', 'Ruth', '1 Samuel', '2 Samuel', '1 Kings', '2 Kings', '1 Chronicles', '2 Chronicles', 'Ezra', 'Nehemiah', 'Esther'] },
  { id: 'wisdom', title: 'Poetry and wisdom', group: 'Old Testament', about: 'Songs, sayings and the problem of suffering.',
    books: ['Job', 'Psalms', 'Proverbs', 'Ecclesiastes', 'Song of Songs'] },
  { id: 'major-prophets', title: 'Major prophets', group: 'Old Testament', about: 'The longer books of prophecy.',
    books: ['Isaiah', 'Jeremiah', 'Lamentations', 'Ezekiel', 'Daniel'] },
  { id: 'minor-prophets', title: 'Minor prophets', group: 'Old Testament', about: 'The Twelve: shorter books of prophecy.',
    books: ['Hosea', 'Joel', 'Amos', 'Obadiah', 'Jonah', 'Micah', 'Nahum', 'Habakkuk', 'Zephaniah', 'Haggai', 'Zechariah', 'Malachi'] },
  { id: 'gospels', title: 'Gospels and Acts', group: 'New Testament', about: 'The life of Jesus, and the early church.',
    books: ['Matthew', 'Mark', 'Luke', 'John', 'Acts'] },
  { id: 'paul', title: 'Letters of Paul', group: 'New Testament', about: 'Paul’s letters to churches and to friends.',
    books: ['Romans', '1 Corinthians', '2 Corinthians', 'Galatians', 'Ephesians', 'Philippians', 'Colossians', '1 Thessalonians', '2 Thessalonians', '1 Timothy', '2 Timothy', 'Titus', 'Philemon'] },
  { id: 'letters', title: 'Other letters and Revelation', group: 'New Testament', about: 'Letters to the wider church, and the apocalypse.',
    books: ['Hebrews', 'James', '1 Peter', '2 Peter', '1 John', '2 John', '3 John', 'Jude', 'Revelation'] },
];

// Other names people use for a book.
const ALSO = {
  Psalms: ['Psalm', 'Book of Psalms'],
  'Song of Songs': ['Song of Solomon', 'Canticles', 'Canticle of Canticles', 'Song'],
  Ecclesiastes: ['Qoheleth', 'Koheleth'],
  Acts: ['Acts of the Apostles'],
  Revelation: ['Revelations', 'Apocalypse', 'Revelation of John', 'Revelation of Saint John'],
  Matthew: ['Gospel of Matthew', 'Saint Matthew'],
  Mark: ['Gospel of Mark', 'Saint Mark'],
  Luke: ['Gospel of Luke', 'Saint Luke'],
  John: ['Gospel of John', 'Saint John'],
  Obadiah: ['Abdias'],
  Hosea: ['Osee'],
};

// What happens in each book, or a line it's known for, shown as the clue. Never the book's own name.
const CLUES = {
  Genesis: 'Creation, the Flood, Abraham and Joseph',
  Exodus: 'Moses leads Israel out of Egypt; the Ten Commandments',
  Leviticus: 'Laws for priests, sacrifices and holy living',
  Numbers: 'Forty years in the wilderness, and a census of the tribes',
  Deuteronomy: 'Moses’ farewell speeches before Israel enters Canaan',
  Joshua: 'The walls of Jericho fall; the conquest of Canaan',
  Judges: 'Deborah, Gideon and Samson lead Israel',
  Ruth: 'A Moabite widow stays loyal to her mother-in-law: “Where you go, I will go”',
  '1 Samuel': 'Hannah’s son anoints Saul; David kills Goliath',
  '2 Samuel': 'David’s reign: Bathsheba, and Absalom’s revolt',
  '1 Kings': 'Solomon builds the Temple; Elijah defeats the prophets of Baal',
  '2 Kings': 'Elijah is taken up in a whirlwind; Jerusalem falls to Babylon',
  '1 Chronicles': 'Family trees from Adam, then David’s reign retold',
  '2 Chronicles': 'From Solomon to the exile, retold from Judah’s side',
  Ezra: 'Exiles return from Babylon and rebuild the Temple',
  Nehemiah: 'A Persian king’s cupbearer rebuilds the walls of Jerusalem',
  Esther: 'A Jewish queen of Persia foils a plot to destroy her people',
  Job: 'A righteous man loses everything and questions God',
  Psalms: '150 songs and prayers: “The Lord is my shepherd”',
  Proverbs: 'Short sayings: “Train up a child in the way he should go”',
  Ecclesiastes: '“Vanity of vanities”; “To every thing there is a season”',
  'Song of Songs': 'Love poetry between a bride and her beloved',
  Isaiah: '“For unto us a child is born”',
  Jeremiah: 'The weeping prophet warns that Babylon will conquer Judah',
  Lamentations: 'Five poems of grief for fallen Jerusalem',
  Ezekiel: 'A vision of a valley of dry bones coming to life',
  Daniel: 'The lions’ den and the writing on the wall',
  Hosea: 'A prophet’s unfaithful wife stands for unfaithful Israel',
  Joel: 'A plague of locusts: “I will pour out my spirit on all people”',
  Amos: 'A shepherd demands justice: “Let justice roll down like waters”',
  Obadiah: 'The shortest book of the Old Testament: judgement on Edom',
  Jonah: 'A prophet runs from God and is swallowed by a great fish',
  Micah: 'A ruler from Bethlehem; “Do justly, love mercy, walk humbly”',
  Nahum: 'Foretells the fall of Nineveh, the Assyrian capital',
  Habakkuk: 'A prophet asks why God lets the wicked prosper',
  Zephaniah: 'Warns of the coming “day of the Lord” over Judah',
  Haggai: 'Urges the returned exiles to finish rebuilding the Temple',
  Zechariah: 'Night visions, and a king riding on a donkey',
  Malachi: 'The last book of the Old Testament: Elijah will return',
  Matthew: 'The Sermon on the Mount and the visit of the wise men',
  Mark: 'The shortest gospel, opening with John the Baptist',
  Luke: 'The Good Samaritan, the Prodigal Son, and shepherds at the manger',
  John: '“In the beginning was the Word”; water turned into wine',
  Acts: 'Pentecost, then Paul’s journeys and shipwreck',
  Romans: '“The wages of sin is death”; saved by faith',
  '1 Corinthians': '“Love is patient, love is kind”',
  '2 Corinthians': 'Paul’s “thorn in the flesh”; “God loves a cheerful giver”',
  Galatians: 'The fruit of the Spirit: love, joy, peace…',
  Ephesians: '“Put on the whole armour of God”',
  Philippians: 'Written from prison: “Rejoice in the Lord always”',
  Colossians: 'Christ as “the image of the invisible God”',
  '1 Thessalonians': 'At Christ’s return, “the dead in Christ will rise first”',
  '2 Thessalonians': '“If anyone will not work, let him not eat”',
  '1 Timothy': '“The love of money is the root of all evil”',
  '2 Timothy': 'Paul’s last letter: “I have fought the good fight”',
  Titus: 'Advice for a young church leader on Crete',
  Philemon: 'A plea for Onesimus, a runaway slave',
  Hebrews: '“Faith is the substance of things hoped for”',
  James: '“Faith without works is dead”',
  '1 Peter': '“Cast all your anxiety on him”; suffering for the faith',
  '2 Peter': '“With the Lord one day is as a thousand years”',
  '1 John': '“God is love”',
  '2 John': 'To “the elect lady and her children”: walk in love',
  '3 John': 'To Gaius, for his hospitality: the shortest book by words',
  Jude: 'The archangel Michael disputes with the devil over Moses’ body',
  Revelation: 'Four horsemen, the number 666, and a new Jerusalem',
};

const COLOURS = ['blue', 'red', 'teal', 'yellow', 'pink', 'orange', 'lilac', 'mint'];
let n = 0;

export const PAGES = SECTIONS.map((s, k) => {
  const first = n + 1;
  const entries = s.books.map(name => {
    n++;
    return { id: name.toLowerCase().replace(/ /g, '-'), name, n, clue: CLUES[name], forms: [name, ...(ALSO[name] || [])] };
  });
  return { id: s.id, title: s.title, group: s.group, about: s.about, colour: COLOURS[k], years: `Books ${first}–${n}`, entries };
});
