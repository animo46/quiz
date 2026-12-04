// Winners of the men's FIFA World Cup, from 1930. The clue is the host. 1942 and 1946 weren't held.
// West Germany's wins also accept "Germany".
//
// An entry: { id, name, dates (the year), host, forms }.

const WIN = {
  uruguay: ['Uruguay'],
  italy: ['Italy'],
  'west-germany': ['West Germany', 'Germany', 'FRG'],
  germany: ['Germany'],
  brazil: ['Brazil', 'Brasil'],
  england: ['England'],
  argentina: ['Argentina'],
  france: ['France'],
  spain: ['Spain', 'España'],
};

/** Accepted for both West Germany and Germany; the checker allows it. */
export const SHARED = ['germany'];

const cup = (year, winner, host) => ({ id: String(year), name: WIN[winner][0], dates: String(year), host, forms: WIN[winner] });

export const PAGES = [
  {
    id: 'early', title: 'The early tournaments', years: '1930–1966', colour: 'blue',
    entries: [
      cup(1930, 'uruguay', 'Uruguay'),
      cup(1934, 'italy', 'Italy'),
      cup(1938, 'italy', 'France'),
      { gap: true, id: 'war', dates: '1942, 1946', title: 'Not held', text: 'Cancelled because of the Second World War.' },
      cup(1950, 'uruguay', 'Brazil'),
      cup(1954, 'west-germany', 'Switzerland'),
      cup(1958, 'brazil', 'Sweden'),
      cup(1962, 'brazil', 'Chile'),
      cup(1966, 'england', 'England'),
    ],
  },
  {
    id: 'middle', title: 'Colour television', years: '1970–1994', colour: 'red',
    entries: [
      cup(1970, 'brazil', 'Mexico'),
      cup(1974, 'west-germany', 'West Germany'),
      cup(1978, 'argentina', 'Argentina'),
      cup(1982, 'italy', 'Spain'),
      cup(1986, 'argentina', 'Mexico'),
      cup(1990, 'west-germany', 'Italy'),
      cup(1994, 'brazil', 'USA'),
    ],
  },
  {
    id: 'modern', title: 'The modern era', years: '1998–2026', colour: 'teal',
    entries: [
      cup(1998, 'france', 'France'),
      cup(2002, 'brazil', 'South Korea and Japan'),
      cup(2006, 'italy', 'Germany'),
      cup(2010, 'spain', 'South Africa'),
      cup(2014, 'germany', 'Brazil'),
      cup(2018, 'france', 'Russia'),
      cup(2022, 'argentina', 'Qatar'),
      cup(2026, 'spain', 'USA, Canada and Mexico'),
    ],
  },
];
