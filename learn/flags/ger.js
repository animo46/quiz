// What to say about the flag of each German state in the Flags quiz (quizzes/flags/data.js), by its code.
//
//   text      what’s on it, in our own words
//   adopted   the year it was adopted, left out if nobody chose it
//   know      something worth knowing
//   remember  a way to remember it, if there’s a good one
//   like      flags in the same set that it’s easily confused with, by code, and how each of those is different
//   wiki      its Wikipedia article, if that isn’t “Flag of” and its name
//
// After a change: npm run check-learn

export const FLAGS = {
  'germany-baden-wrttemberg': {
    text: 'Black over gold.',
    adopted: '1953',
    know: ['The state was put together from Baden and Württemberg in 1952, and the colours are from its coat of arms: black lions on gold.'],
    remember: 'It’s Germany’s flag with the red left out.',
    like: { 'germany-saxony-anhalt': 'yellow at the top' },
  },
  'germany-bavaria': {
    text: 'Blue and white diamonds.',
    know: ['They were the arms of the Wittelsbachs, who ruled Bavaria from 1180 to 1918. There have to be at least 21 of them.'],
    remember: 'The tablecloths at the Oktoberfest, and the BMW badge.',
  },
  'germany-berlin': {
    text: 'A black bear on white, between two red stripes.',
    adopted: '1954',
    know: ['It was West Berlin’s flag at first. The bear is probably there because its name sounds like Berlin.'],
    remember: 'The Berlin bear.',
  },
  'germany-brandenburg': {
    text: 'Red over white, with a red eagle on a shield.',
    adopted: '1991',
    know: ['The red eagle has been its sign since the Middle Ages, and is in a song that serves as its anthem.'],
    remember: 'The red eagle of Brandenburg.',
    like: { 'germany-hesse': 'no eagle', 'germany-berlin': 'a bear' },
  },
  'germany-bremen': {
    text: 'Red and white stripes, with squares down the side.',
    know: ['It’s called the bacon flag, as it looks like rashers of it.'],
    remember: 'The bacon flag.',
  },
  'germany-hamburg': {
    text: 'A white castle with three towers, on red.',
    adopted: '1834',
    know: ['The castle has been on the city’s seal since the 1200s. In German the name ends in Burg, which means castle.'],
    remember: 'The castle in Hamburg.',
  },
  'germany-hesse': {
    text: 'Red over white.',
    adopted: '1948',
    know: ['The colours come from the red and white striped lion on the state’s arms.'],
    remember: 'Hesse and Thuringia mirror each other. Hesse is red on top.',
    like: { 'germany-thuringia': 'white at the top', 'germany-brandenburg': 'an eagle' },
  },
  'germany-lower-saxony': {
    text: 'Black, red and gold stripes, with a white horse on a red shield.',
    adopted: '1951',
    know: ['It’s the horse of the old Saxons. There’s one very like it on the flag of Kent.'],
    remember: 'The horse of the Saxons.',
    like: { 'germany-saarland': 'four pictures on its shield', 'germany-rhineland-palatinate': 'its shield is in the corner' },
  },
  'germany-mecklenburg-vorpommern': {
    text: 'Blue, white, yellow, white and red stripes, with a thin yellow one.',
    adopted: '1991',
    know: ['It joins blue and white, for Pomerania, to blue, yellow and red, for Mecklenburg. The blue is the Baltic, and the yellow the fields.'],
    remember: 'The only one with five stripes.',
    like: { 'germany-schleswig-holstein': 'no yellow' },
  },
  'germany-north-rhine-westphalia': {
    text: 'Green, white and red stripes.',
    adopted: '1953',
    know: ['It joins green and white, for the Rhineland, to white and red, for Westphalia.'],
    remember: 'Hungary’s flag upside down.',
  },
  'germany-rhineland-palatinate': {
    text: 'Black, red and gold stripes, with a shield in the corner.',
    adopted: '1948',
    know: ['The shield has the cross of Trier, the wheel of Mainz and the lion of the Palatinate.'],
    remember: 'The shield is up in the corner.',
    like: { 'germany-saarland': 'its shield is in the middle', 'germany-lower-saxony': 'a horse' },
  },
  'germany-saarland': {
    text: 'Black, red and gold stripes, with a shield in four parts.',
    adopted: '1957',
    know: ['The state joined West Germany only in 1957. The parts of the shield are four lands that once ruled there.'],
    remember: 'Four pictures in the middle.',
    like: { 'germany-rhineland-palatinate': 'its shield is in the corner', 'germany-lower-saxony': 'a horse' },
  },
  'germany-saxony': {
    text: 'White over green.',
    adopted: '1991',
    know: ['It was used before the Second World War, and came back when Germany was reunited.'],
    remember: 'Snow on the hills, over green valleys.',
  },
  'germany-saxony-anhalt': {
    text: 'Yellow over black.',
    adopted: '1991',
    know: ['The old order was black over yellow, but it was turned round so as not to be the same as Baden-Württemberg’s.'],
    remember: 'Upside down from Baden-Württemberg.',
    like: { 'germany-baden-wrttemberg': 'black at the top' },
  },
  'germany-schleswig-holstein': {
    text: 'Blue, white and red stripes.',
    adopted: '1957',
    know: ['It first appeared in 1843, as people here wanted to be free of Denmark.'],
    remember: 'The Netherlands’ flag upside down.',
    like: { 'germany-mecklenburg-vorpommern': 'a thin yellow stripe' },
  },
  'germany-thuringia': {
    text: 'White over red.',
    adopted: '1991',
    know: ['The colours are those of the rulers of the Middle Ages, who held Hesse as well. It’s only by chance that it’s like Poland’s.'],
    remember: 'Thuringia and Hesse mirror each other. Thuringia is white on top.',
    like: { 'germany-hesse': 'red at the top' },
  },
};
