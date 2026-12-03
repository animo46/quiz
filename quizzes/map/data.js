// Map quiz regions. Each region is drawn from a generated map file in maps/ (see tools/build-map.mjs)
// and lists the countries to find on it.
//
// A country:
//   code          lower-case ISO code, as for the flag images; also the key in the map file
//   iso3          Natural Earth's ADM0_A3 code, used by the map build to find the outline
//   name, forms   the shown name and the accepted answers in the countries game
//   capital, capitalForms   the same for the capitals game
//   at            [latitude, longitude] of the capital, where its dot is drawn
//   callout       optional [dx, dy] direction: draws the dot a little way off in that direction, on a short
//                 line from the capital, for places whose dot would sit on top of another (Vatican City is in Rome)
//
// To add a region: add it here with its countries, add its frame and projection to tools/build-map.mjs,
// run the build, and add the map file to sw.js.

const c = (code, iso3, names, capitals, at, callout) => {
  const forms = names.split('|');
  const capitalForms = capitals.split('|');
  return { code, iso3, name: forms[0], forms, capital: capitalForms[0], capitalForms, at, ...(callout && { callout }) };
};

const EUROPE = [
  c('al', 'ALB', 'Albania', 'Tirana|Tiranë', [41.33, 19.82]),
  c('ad', 'AND', 'Andorra', 'Andorra la Vella', [42.507, 1.522]),
  c('at', 'AUT', 'Austria', 'Vienna|Wien', [48.208, 16.373]),
  c('by', 'BLR', 'Belarus', 'Minsk', [53.9, 27.567]),
  c('be', 'BEL', 'Belgium', 'Brussels|Bruxelles|Brussel', [50.85, 4.352]),
  c('ba', 'BIH', 'Bosnia and Herzegovina|Bosnia|Bosnia-Herzegovina', 'Sarajevo', [43.856, 18.413]),
  c('bg', 'BGR', 'Bulgaria', 'Sofia', [42.698, 23.322]),
  c('hr', 'HRV', 'Croatia', 'Zagreb', [45.815, 15.982]),
  c('cy', 'CYP', 'Cyprus', 'Nicosia|Lefkosia', [35.17, 33.36]),
  c('cz', 'CZE', 'Czechia|Czech Republic', 'Prague|Praha', [50.075, 14.437]),
  c('dk', 'DNK', 'Denmark', 'Copenhagen|København|Kobenhavn', [55.676, 12.568]),
  c('ee', 'EST', 'Estonia', 'Tallinn', [59.437, 24.754]),
  c('fi', 'FIN', 'Finland', 'Helsinki|Helsingfors', [60.17, 24.938]),
  c('fr', 'FRA', 'France', 'Paris', [48.857, 2.352]),
  c('de', 'DEU', 'Germany', 'Berlin', [52.52, 13.405]),
  c('gr', 'GRC', 'Greece', 'Athens|Athina|Athinai', [37.984, 23.728]),
  c('hu', 'HUN', 'Hungary', 'Budapest', [47.498, 19.04]),
  c('is', 'ISL', 'Iceland', 'Reykjavík|Reykjavik', [64.147, -21.942]),
  c('ie', 'IRL', 'Ireland|Republic of Ireland|Eire|Éire', 'Dublin|Baile Átha Cliath', [53.35, -6.26]),
  c('it', 'ITA', 'Italy', 'Rome|Roma', [41.893, 12.483]),
  c('xk', 'KOS', 'Kosovo', 'Pristina|Prishtina|Priština|Prishtinë', [42.663, 21.166]),
  c('lv', 'LVA', 'Latvia', 'Riga|Rīga', [56.949, 24.105]),
  c('li', 'LIE', 'Liechtenstein', 'Vaduz', [47.141, 9.521]),
  c('lt', 'LTU', 'Lithuania', 'Vilnius', [54.687, 25.28]),
  c('lu', 'LUX', 'Luxembourg', 'Luxembourg|Luxembourg City', [49.611, 6.13]),
  c('mt', 'MLT', 'Malta', 'Valletta', [35.899, 14.514]),
  c('md', 'MDA', 'Moldova|Republic of Moldova', 'Chișinău|Chisinau|Kishinev', [47.011, 28.863]),
  c('mc', 'MCO', 'Monaco', 'Monaco|Monaco City|Monaco-Ville', [43.731, 7.42]),
  c('me', 'MNE', 'Montenegro', 'Podgorica', [42.441, 19.263]),
  c('nl', 'NLD', 'Netherlands|The Netherlands|Holland', 'Amsterdam', [52.368, 4.904]),
  c('mk', 'MKD', 'North Macedonia|Macedonia', 'Skopje', [41.998, 21.426]),
  c('no', 'NOR', 'Norway', 'Oslo', [59.913, 10.752]),
  c('pl', 'POL', 'Poland', 'Warsaw|Warszawa', [52.23, 21.012]),
  c('pt', 'PRT', 'Portugal', 'Lisbon|Lisboa', [38.722, -9.139]),
  c('ro', 'ROU', 'Romania', 'Bucharest|București|Bucuresti', [44.427, 26.103]),
  c('ru', 'RUS', 'Russia|Russian Federation', 'Moscow|Moskva', [55.756, 37.617]),
  c('sm', 'SMR', 'San Marino', 'San Marino|City of San Marino', [43.936, 12.447]),
  c('rs', 'SRB', 'Serbia', 'Belgrade|Beograd', [44.787, 20.457]),
  c('sk', 'SVK', 'Slovakia', 'Bratislava', [48.149, 17.107]),
  c('si', 'SVN', 'Slovenia', 'Ljubljana', [46.056, 14.506]),
  c('es', 'ESP', 'Spain', 'Madrid', [40.417, -3.704]),
  c('se', 'SWE', 'Sweden', 'Stockholm', [59.329, 18.069]),
  c('ch', 'CHE', 'Switzerland', 'Bern|Berne', [46.948, 7.447]),
  c('tr', 'TUR', 'Türkiye|Turkey', 'Ankara', [39.934, 32.86]),
  c('ua', 'UKR', 'Ukraine', 'Kyiv|Kiev', [50.45, 30.523]),
  c('gb', 'GBR', 'United Kingdom|UK|Great Britain|Britain', 'London', [51.507, -0.128]),
  c('va', 'VAT', 'Vatican City|Vatican|Holy See', 'Vatican City|Vatican', [41.903, 12.453], [-9, 3]),
];

export const REGIONS = [
  {
    id: 'europe',
    title: 'Europe',
    map: 'europe',
    // Natural Earth pieces drawn as part of a quiz country: Åland with Finland; Northern Cyprus and the
    // UN buffer zone with Cyprus.
    merge: { FIN: ['ALD'], CYP: ['CYN', 'CNM'] },
    countries: EUROPE,
  },
];
