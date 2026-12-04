// The six wives of Henry VIII, in order of marriage. The clue is the fate in the rhyme:
// divorced, beheaded, died; divorced, beheaded, survived. (Catherine of Aragon's and Anne of Cleves's
// marriages were in fact annulled.) Spellings vary in the sources: Catherine, Katherine, Kateryn.
//
// An entry: { id, name, dates (of the marriage), fate, forms }.

const kat = surname => ['Catherine', 'Katherine', 'Katharine', 'Catharine', 'Kateryn', 'Katheryn', 'Kathryn'].map(n => `${n} ${surname}`);

export const PAGES = [
  {
    id: 'wives', title: 'The six wives', years: '1509–1547', colour: 'red',
    entries: [
      { id: 'aragon', name: 'Catherine of Aragon', dates: '1509–1533', fate: 'Divorced', forms: [...kat('of Aragon'), 'Aragon'] },
      { id: 'boleyn', name: 'Anne Boleyn', dates: '1533–1536', fate: 'Beheaded', forms: ['Anne Boleyn', 'Anne Bullen', 'Boleyn'] },
      { id: 'seymour', name: 'Jane Seymour', dates: '1536–1537', fate: 'Died', forms: ['Jane Seymour', 'Seymour'] },
      { id: 'cleves', name: 'Anne of Cleves', dates: '1540', fate: 'Divorced', forms: ['Anne of Cleves', 'Cleves'] },
      { id: 'howard', name: 'Catherine Howard', dates: '1540–1542', fate: 'Beheaded', forms: [...kat('Howard'), 'Howard'] },
      { id: 'parr', name: 'Catherine Parr', dates: '1543–1547', fate: 'Survived', forms: [...kat('Parr'), 'Parr'] },
    ],
  },
];
