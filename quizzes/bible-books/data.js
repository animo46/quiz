// The 66 books of the Bible, in the order of the Protestant canon (the books Catholic and Orthodox
// Bibles add are left out). The Old Testament's 39 and the New Testament's 27 are each split into
// the usual sections.
//
// An entry: { id, name, n, forms }: n is the book's place in the Bible, shown as the clue.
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

const COLOURS = ['blue', 'red', 'teal', 'yellow', 'pink', 'orange', 'lilac', 'mint'];
let n = 0;

export const PAGES = SECTIONS.map((s, k) => {
  const first = n + 1;
  const entries = s.books.map(name => {
    n++;
    return { id: name.toLowerCase().replace(/ /g, '-'), name, n, forms: [name, ...(ALSO[name] || [])] };
  });
  return { id: s.id, title: s.title, group: s.group, about: s.about, colour: COLOURS[k], years: `Books ${first}–${n}`, entries };
});
