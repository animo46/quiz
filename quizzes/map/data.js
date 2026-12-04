// World Geography regions. Each region is drawn from a generated map file in maps/ (see
// tools/build-map.mjs) and lists the countries to find on it. Its other games (rivers, lakes, states…)
// are put together in games.js.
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
// A region can set maxZoom (default 40) when its smallest countries need closer zooming.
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

const NORTH_AMERICA = [
  c('ag', 'ATG', 'Antigua and Barbuda|Antigua', "St John's|St Johns|Saint Johns", [17.1274, -61.8468]),
  c('bs', 'BHS', 'Bahamas|The Bahamas', 'Nassau', [25.0443, -77.3504]),
  c('bb', 'BRB', 'Barbados', 'Bridgetown', [13.0975, -59.6167]),
  c('bz', 'BLZ', 'Belize', 'Belmopan', [17.251, -88.759]),
  c('ca', 'CAN', 'Canada', 'Ottawa', [45.4215, -75.6972]),
  c('cr', 'CRI', 'Costa Rica', 'San José|San Jose', [9.9281, -84.0907]),
  c('cu', 'CUB', 'Cuba', 'Havana|La Habana|Habana', [23.1136, -82.3666]),
  c('dm', 'DMA', 'Dominica', 'Roseau', [15.3092, -61.3794]),
  c('do', 'DOM', 'Dominican Republic|DR', 'Santo Domingo', [18.4861, -69.9312]),
  c('sv', 'SLV', 'El Salvador|Salvador', 'San Salvador', [13.6929, -89.2182]),
  c('gd', 'GRD', 'Grenada', "St George's|St Georges|Saint Georges", [12.0561, -61.7488]),
  c('gt', 'GTM', 'Guatemala', 'Guatemala City|Guatemala|Ciudad de Guatemala', [14.6349, -90.5069]),
  c('ht', 'HTI', 'Haiti|Haïti', 'Port-au-Prince|Port au Prince', [18.5944, -72.3074]),
  c('hn', 'HND', 'Honduras', 'Tegucigalpa', [14.0723, -87.1921]),
  c('jm', 'JAM', 'Jamaica', 'Kingston', [17.9712, -76.7936]),
  c('mx', 'MEX', 'Mexico|México', 'Mexico City|Ciudad de México|Ciudad de Mexico|CDMX', [19.4326, -99.1332]),
  c('ni', 'NIC', 'Nicaragua', 'Managua', [12.1364, -86.2514]),
  c('pa', 'PAN', 'Panama|Panamá', 'Panama City|Panama|Panamá|Ciudad de Panamá', [8.9824, -79.5199]),
  c('kn', 'KNA', 'St Kitts and Nevis|Saint Kitts and Nevis|St Kitts|St Christopher and Nevis', 'Basseterre', [17.3026, -62.7177]),
  c('lc', 'LCA', 'St Lucia|Saint Lucia', 'Castries', [14.0101, -60.9875]),
  c('vc', 'VCT', 'St Vincent and the Grenadines|Saint Vincent and the Grenadines|St Vincent', 'Kingstown', [13.16, -61.2248]),
  c('tt', 'TTO', 'Trinidad and Tobago|Trinidad', 'Port of Spain|Port-of-Spain', [10.6549, -61.5019]),
  c('us', 'USA', 'United States|United States of America|USA|US|America', 'Washington, D.C.|Washington|Washington DC|DC', [38.8951, -77.0364]),
];

const SOUTH_AMERICA = [
  c('ar', 'ARG', 'Argentina', 'Buenos Aires', [-34.6037, -58.3816]),
  // Sucre is the constitutional capital; La Paz, the seat of government, is accepted too.
  c('bo', 'BOL', 'Bolivia', 'Sucre|La Paz', [-19.0196, -65.2619]),
  c('br', 'BRA', 'Brazil|Brasil', 'Brasília|Brasilia', [-15.7939, -47.8828]),
  c('cl', 'CHL', 'Chile', 'Santiago|Santiago de Chile', [-33.4489, -70.6693]),
  c('co', 'COL', 'Colombia', 'Bogotá|Bogota', [4.711, -74.0721]),
  c('ec', 'ECU', 'Ecuador', 'Quito', [-0.1807, -78.4678]),
  c('gy', 'GUY', 'Guyana', 'Georgetown', [6.8013, -58.1551]),
  c('py', 'PRY', 'Paraguay', 'Asunción|Asuncion', [-25.2637, -57.5759]),
  c('pe', 'PER', 'Peru|Perú', 'Lima', [-12.0464, -77.0428]),
  c('sr', 'SUR', 'Suriname|Surinam', 'Paramaribo', [5.852, -55.2038]),
  c('uy', 'URY', 'Uruguay', 'Montevideo', [-34.9011, -56.1645]),
  c('ve', 'VEN', 'Venezuela', 'Caracas', [10.4806, -66.9036]),
];

const ASIA = [
  c('af', 'AFG', 'Afghanistan', 'Kabul', [34.5553, 69.2075]),
  c('am', 'ARM', 'Armenia', 'Yerevan', [40.1792, 44.4991]),
  c('az', 'AZE', 'Azerbaijan', 'Baku', [40.4093, 49.8671]),
  c('bh', 'BHR', 'Bahrain', 'Manama', [26.2285, 50.586]),
  c('bd', 'BGD', 'Bangladesh', 'Dhaka|Dacca', [23.8103, 90.4125]),
  c('bt', 'BTN', 'Bhutan', 'Thimphu', [27.4728, 89.639]),
  c('bn', 'BRN', 'Brunei|Brunei Darussalam', 'Bandar Seri Begawan', [4.9031, 114.9398]),
  c('kh', 'KHM', 'Cambodia', 'Phnom Penh', [11.5564, 104.9282]),
  c('cn', 'CHN', 'China', 'Beijing|Peking', [39.9042, 116.4074]),
  c('cy', 'CYP', 'Cyprus', 'Nicosia|Lefkosia', [35.17, 33.36]),
  c('ge', 'GEO', 'Georgia', 'Tbilisi', [41.7151, 44.8271]),
  c('in', 'IND', 'India', 'New Delhi|Delhi', [28.6139, 77.209]),
  c('id', 'IDN', 'Indonesia', 'Jakarta', [-6.2088, 106.8456]),
  c('ir', 'IRN', 'Iran', 'Tehran|Teheran', [35.6892, 51.389]),
  c('iq', 'IRQ', 'Iraq', 'Baghdad', [33.3152, 44.3661]),
  c('il', 'ISR', 'Israel', 'Jerusalem', [31.7767, 35.2054]),
  c('jp', 'JPN', 'Japan', 'Tokyo', [35.6762, 139.6503]),
  c('jo', 'JOR', 'Jordan', 'Amman', [31.9454, 35.9284]),
  c('kz', 'KAZ', 'Kazakhstan', 'Astana|Nur-Sultan', [51.1605, 71.4704]),
  c('kw', 'KWT', 'Kuwait', 'Kuwait City|Kuwait', [29.3759, 47.9774]),
  c('kg', 'KGZ', 'Kyrgyzstan|Kyrgyz Republic', 'Bishkek', [42.8746, 74.5698]),
  c('la', 'LAO', 'Laos|Lao', 'Vientiane', [17.9757, 102.6331]),
  c('lb', 'LBN', 'Lebanon', 'Beirut', [33.8938, 35.5018]),
  // Kuala Lumpur is the capital; Putrajaya, the seat of government, is accepted too.
  c('my', 'MYS', 'Malaysia', 'Kuala Lumpur|KL|Putrajaya', [3.139, 101.6869]),
  c('mv', 'MDV', 'Maldives|The Maldives', 'Malé|Male', [4.1755, 73.5093]),
  c('mn', 'MNG', 'Mongolia', 'Ulaanbaatar|Ulan Bator|Ulaan Baatar', [47.8864, 106.9057]),
  c('mm', 'MMR', 'Myanmar|Burma', 'Naypyidaw|Nay Pyi Taw|Naypyitaw', [19.7633, 96.0785]),
  c('np', 'NPL', 'Nepal', 'Kathmandu', [27.7172, 85.324]),
  c('kp', 'PRK', 'North Korea|DPRK', 'Pyongyang', [39.0392, 125.7625]),
  c('om', 'OMN', 'Oman', 'Muscat', [23.588, 58.3829]),
  c('pk', 'PAK', 'Pakistan', 'Islamabad', [33.6844, 73.0479]),
  c('ph', 'PHL', 'Philippines|The Philippines', 'Manila', [14.5995, 120.9842]),
  c('qa', 'QAT', 'Qatar', 'Doha', [25.2854, 51.531]),
  c('sa', 'SAU', 'Saudi Arabia', 'Riyadh', [24.7136, 46.6753]),
  c('sg', 'SGP', 'Singapore', 'Singapore', [1.2903, 103.8519]),
  c('kr', 'KOR', 'South Korea|Korea|Republic of Korea', 'Seoul', [37.5665, 126.978]),
  // Sri Jayawardenepura Kotte is the official capital; Colombo, the commercial capital, is accepted too.
  c('lk', 'LKA', 'Sri Lanka', 'Sri Jayawardenepura Kotte|Kotte|Colombo', [6.9022, 79.9142]),
  c('sy', 'SYR', 'Syria', 'Damascus', [33.5138, 36.2765]),
  c('tw', 'TWN', 'Taiwan', 'Taipei', [25.033, 121.5654]),
  c('tj', 'TJK', 'Tajikistan', 'Dushanbe', [38.5598, 68.787]),
  c('th', 'THA', 'Thailand', 'Bangkok', [13.7563, 100.5018]),
  c('tl', 'TLS', 'Timor-Leste|East Timor', 'Dili', [-8.5569, 125.5603]),
  c('tr', 'TUR', 'Türkiye|Turkey', 'Ankara', [39.934, 32.86]),
  c('tm', 'TKM', 'Turkmenistan', 'Ashgabat|Ashkhabad', [37.9601, 58.3261]),
  c('ae', 'ARE', 'United Arab Emirates|UAE|Emirates', 'Abu Dhabi', [24.4539, 54.3773]),
  c('uz', 'UZB', 'Uzbekistan', 'Tashkent|Toshkent', [41.2995, 69.2401]),
  c('vn', 'VNM', 'Vietnam|Viet Nam', 'Hanoi|Ha Noi', [21.0278, 105.8342]),
  c('ye', 'YEM', 'Yemen', "Sanaa|Sana'a|Sana", [15.3694, 44.191]),
];

const OCEANIA = [
  c('au', 'AUS', 'Australia', 'Canberra', [-35.2809, 149.13]),
  c('fj', 'FJI', 'Fiji', 'Suva', [-18.1416, 178.4419]),
  c('ki', 'KIR', 'Kiribati', 'South Tarawa|Tarawa', [1.3291, 172.979]),
  c('mh', 'MHL', 'Marshall Islands', 'Majuro', [7.0897, 171.3803]),
  c('fm', 'FSM', 'Micronesia|Federated States of Micronesia|FSM', 'Palikir', [6.9248, 158.161]),
  // Nauru has no official capital; government offices are in Yaren.
  c('nr', 'NRU', 'Nauru', 'Yaren', [-0.5477, 166.9209]),
  c('nz', 'NZL', 'New Zealand|Aotearoa', 'Wellington', [-41.2865, 174.7762]),
  c('pw', 'PLW', 'Palau', 'Ngerulmud|Melekeok', [7.5006, 134.6242]),
  c('pg', 'PNG', 'Papua New Guinea|PNG', 'Port Moresby', [-9.4438, 147.1803]),
  c('ws', 'WSM', 'Samoa', 'Apia', [-13.8333, -171.7667]),
  c('sb', 'SLB', 'Solomon Islands|Solomons', 'Honiara', [-9.4456, 159.9729]),
  c('to', 'TON', 'Tonga', "Nuku'alofa|Nukualofa|Nukuʻalofa", [-21.1394, -175.2044]),
  c('tv', 'TUV', 'Tuvalu', 'Funafuti', [-8.5211, 179.1983]),
  c('vu', 'VUT', 'Vanuatu', 'Port Vila', [-17.7334, 168.3273]),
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
  {
    id: 'north-america',
    title: 'North America',
    short: 'N. America', // on the setup screen's tabs
    map: 'north-america',
    // Guantánamo Bay is drawn as part of Cuba.
    merge: { CUB: ['USG'] },
    maxZoom: 60, // the smallest Caribbean islands need it
    countries: NORTH_AMERICA,
  },
  {
    id: 'south-america',
    title: 'South America',
    short: 'S. America',
    map: 'south-america',
    countries: SOUTH_AMERICA,
  },
  {
    id: 'asia',
    title: 'Asia',
    map: 'asia',
    // Northern Cyprus and the UN buffer zone with Cyprus (as for Europe); Baikonur with Kazakhstan.
    merge: { CYP: ['CYN', 'CNM'], KAZ: ['KAB'] },
    countries: ASIA,
  },
  {
    id: 'oceania',
    title: 'Oceania',
    map: 'oceania',
    maxZoom: 100, // Pacific atolls are specks at the scale of the whole ocean
    countries: OCEANIA,
  },
];
