// States, provinces and counties: each is a game with its own map (built by tools/build-map.mjs), shown
// under the region it's in.
//
// An entry: code, the shown name and other accepted answers, and `src`, how the map build finds its
// outline (an ISO 3166-2 code in Natural Earth's admin-1 states and provinces, or for the UK the county
// or council name in the boundary data; see tools/build-map.mjs).

const a = (code, names, src) => {
  const forms = names.split('|');
  return { code, name: forms[0], forms, src };
};

// The UK is four games on one map (maps/uk.js), one per nation: England's 48 ceremonial counties (the
// City of London is drawn as part of Greater London), Wales's 8 preserved counties, Northern Ireland's 6
// counties and Scotland's 32 council areas (Scotland's counties no longer have boundaries of their own).
const ENGLAND = [
  a('bedfordshire', 'Bedfordshire|Beds', 'Bedfordshire'),
  a('berkshire', 'Berkshire|Berks', 'Berkshire'),
  a('bristol', 'Bristol|City of Bristol', 'Bristol'),
  a('buckinghamshire', 'Buckinghamshire|Bucks', 'Buckinghamshire'),
  a('cambridgeshire', 'Cambridgeshire|Cambs', 'Cambridgeshire'),
  a('cheshire', 'Cheshire', 'Cheshire'),
  a('cornwall', 'Cornwall|Kernow', 'Cornwall'),
  a('cumbria', 'Cumbria', 'Cumbria'),
  a('derbyshire', 'Derbyshire', 'Derbyshire'),
  a('devon', 'Devon|Devonshire', 'Devon'),
  a('dorset', 'Dorset', 'Dorset'),
  a('durham', 'County Durham|Durham', 'Durham'),
  a('east-riding', 'East Riding of Yorkshire|East Riding|East Yorkshire', 'East Riding of Yorkshire'),
  a('east-sussex', 'East Sussex', 'East Sussex'),
  a('essex', 'Essex', 'Essex'),
  a('gloucestershire', 'Gloucestershire|Glos', 'Gloucestershire'),
  a('greater-london', 'Greater London|London', 'Greater London'),
  a('greater-manchester', 'Greater Manchester|Manchester', 'Greater Manchester'),
  a('hampshire', 'Hampshire|Hants', 'Hampshire'),
  a('herefordshire', 'Herefordshire', 'Herefordshire'),
  a('hertfordshire', 'Hertfordshire|Herts', 'Hertfordshire'),
  a('isle-of-wight', 'Isle of Wight', 'Isle of Wight'),
  a('kent', 'Kent', 'Kent'),
  a('lancashire', 'Lancashire|Lancs', 'Lancashire'),
  a('leicestershire', 'Leicestershire|Leics', 'Leicestershire'),
  a('lincolnshire', 'Lincolnshire|Lincs', 'Lincolnshire'),
  a('merseyside', 'Merseyside', 'Merseyside'),
  a('norfolk', 'Norfolk', 'Norfolk'),
  a('north-yorkshire', 'North Yorkshire', 'North Yorkshire'),
  a('northamptonshire', 'Northamptonshire|Northants', 'Northamptonshire'),
  a('northumberland', 'Northumberland', 'Northumberland'),
  a('nottinghamshire', 'Nottinghamshire|Notts', 'Nottinghamshire'),
  a('oxfordshire', 'Oxfordshire|Oxon', 'Oxfordshire'),
  a('rutland', 'Rutland', 'Rutland'),
  a('shropshire', 'Shropshire|Salop', 'Shropshire'),
  a('somerset', 'Somerset', 'Somerset'),
  a('south-yorkshire', 'South Yorkshire', 'South Yorkshire'),
  a('staffordshire', 'Staffordshire|Staffs', 'Staffordshire'),
  a('suffolk', 'Suffolk', 'Suffolk'),
  a('surrey', 'Surrey', 'Surrey'),
  a('tyne-and-wear', 'Tyne and Wear|Tyne & Wear', 'Tyne and Wear'),
  a('warwickshire', 'Warwickshire|Warks', 'Warwickshire'),
  a('west-midlands', 'West Midlands', 'West Midlands'),
  a('west-sussex', 'West Sussex', 'West Sussex'),
  a('west-yorkshire', 'West Yorkshire', 'West Yorkshire'),
  a('wiltshire', 'Wiltshire|Wilts', 'Wiltshire'),
  a('worcestershire', 'Worcestershire|Worcs', 'Worcestershire'),
];

const WALES = [
  a('clwyd', 'Clwyd', 'Clwyd'),
  a('dyfed', 'Dyfed', 'Dyfed'),
  a('gwent', 'Gwent', 'Gwent'),
  a('gwynedd', 'Gwynedd', 'Gwynedd'),
  a('mid-glamorgan', 'Mid Glamorgan|Morgannwg Ganol', 'Mid Glamorgan'),
  a('powys', 'Powys', 'Powys'),
  a('south-glamorgan', 'South Glamorgan|De Morgannwg', 'South Glamorgan'),
  a('west-glamorgan', 'West Glamorgan|Gorllewin Morgannwg', 'West Glamorgan'),
];

const NORTHERN_IRELAND = [
  a('antrim', 'County Antrim|Antrim', 'Antrim'),
  a('armagh', 'County Armagh|Armagh', 'Armagh'),
  a('down', 'County Down|Down', 'Down'),
  a('fermanagh', 'County Fermanagh|Fermanagh', 'Fermanagh'),
  a('londonderry', 'County Londonderry|Londonderry|Derry|County Derry', 'Londonderry'),
  a('tyrone', 'County Tyrone|Tyrone', 'Tyrone'),
];

const SCOTLAND = [
  a('aberdeen', 'Aberdeen City|Aberdeen', 'Aberdeen City'),
  a('aberdeenshire', 'Aberdeenshire', 'Aberdeenshire'),
  a('angus', 'Angus', 'Angus'),
  a('argyll-and-bute', 'Argyll and Bute|Argyll & Bute|Argyll', 'Argyll and Bute'),
  a('clackmannanshire', 'Clackmannanshire', 'Clackmannanshire'),
  a('dumfries-and-galloway', 'Dumfries and Galloway|Dumfries & Galloway', 'Dumfries and Galloway'),
  a('dundee', 'Dundee City|Dundee', 'Dundee City'),
  a('east-ayrshire', 'East Ayrshire', 'East Ayrshire'),
  a('east-dunbartonshire', 'East Dunbartonshire', 'East Dunbartonshire'),
  a('east-lothian', 'East Lothian', 'East Lothian'),
  a('east-renfrewshire', 'East Renfrewshire', 'East Renfrewshire'),
  a('edinburgh', 'City of Edinburgh|Edinburgh', 'City of Edinburgh'),
  a('falkirk', 'Falkirk', 'Falkirk'),
  a('fife', 'Fife', 'Fife'),
  a('glasgow', 'Glasgow City|Glasgow', 'Glasgow City'),
  a('highland', 'Highland|Highlands|The Highlands', 'Highland'),
  a('inverclyde', 'Inverclyde', 'Inverclyde'),
  a('midlothian', 'Midlothian', 'Midlothian'),
  a('moray', 'Moray', 'Moray'),
  a('western-isles', 'Na h-Eileanan Siar|Western Isles|Outer Hebrides|Eilean Siar', 'Na h-Eileanan Siar'),
  a('north-ayrshire', 'North Ayrshire', 'North Ayrshire'),
  a('north-lanarkshire', 'North Lanarkshire', 'North Lanarkshire'),
  a('orkney', 'Orkney|Orkney Islands', 'Orkney Islands'),
  a('perth-and-kinross', 'Perth and Kinross|Perth & Kinross|Perthshire', 'Perth and Kinross'),
  a('renfrewshire', 'Renfrewshire', 'Renfrewshire'),
  a('scottish-borders', 'Scottish Borders|Borders|The Borders', 'Scottish Borders'),
  a('shetland', 'Shetland|Shetland Islands', 'Shetland Islands'),
  a('south-ayrshire', 'South Ayrshire', 'South Ayrshire'),
  a('south-lanarkshire', 'South Lanarkshire', 'South Lanarkshire'),
  a('stirling', 'Stirling', 'Stirling'),
  a('west-dunbartonshire', 'West Dunbartonshire', 'West Dunbartonshire'),
  a('west-lothian', 'West Lothian', 'West Lothian'),
];

const US = [
  ['al', 'Alabama'], ['ak', 'Alaska'], ['az', 'Arizona'], ['ar', 'Arkansas'], ['ca', 'California'],
  ['co', 'Colorado'], ['ct', 'Connecticut'], ['de', 'Delaware'], ['fl', 'Florida'], ['ga', 'Georgia'],
  ['hi', 'Hawaii|Hawaiʻi'], ['id', 'Idaho'], ['il', 'Illinois'], ['in', 'Indiana'], ['ia', 'Iowa'],
  ['ks', 'Kansas'], ['ky', 'Kentucky'], ['la', 'Louisiana'], ['me', 'Maine'], ['md', 'Maryland'],
  ['ma', 'Massachusetts'], ['mi', 'Michigan'], ['mn', 'Minnesota'], ['ms', 'Mississippi'], ['mo', 'Missouri'],
  ['mt', 'Montana'], ['ne', 'Nebraska'], ['nv', 'Nevada'], ['nh', 'New Hampshire'], ['nj', 'New Jersey'],
  ['nm', 'New Mexico'], ['ny', 'New York|New York State'], ['nc', 'North Carolina'], ['nd', 'North Dakota'], ['oh', 'Ohio'],
  ['ok', 'Oklahoma'], ['or', 'Oregon'], ['pa', 'Pennsylvania'], ['ri', 'Rhode Island'], ['sc', 'South Carolina'],
  ['sd', 'South Dakota'], ['tn', 'Tennessee'], ['tx', 'Texas'], ['ut', 'Utah'], ['vt', 'Vermont'],
  ['va', 'Virginia'], ['wa', 'Washington|Washington State'], ['wv', 'West Virginia'], ['wi', 'Wisconsin'], ['wy', 'Wyoming'],
].map(([code, names]) => a(code, names, `US-${code.toUpperCase()}`));

const CANADA = [
  a('ab', 'Alberta', 'CA-AB'),
  a('bc', 'British Columbia|BC', 'CA-BC'),
  a('mb', 'Manitoba', 'CA-MB'),
  a('nb', 'New Brunswick|Nouveau-Brunswick', 'CA-NB'),
  a('nl', 'Newfoundland and Labrador|Newfoundland & Labrador|Newfoundland', 'CA-NL'),
  a('nt', 'Northwest Territories|North West Territories|NWT', 'CA-NT'),
  a('ns', 'Nova Scotia|Nouvelle-Écosse', 'CA-NS'),
  a('nu', 'Nunavut', 'CA-NU'),
  a('on', 'Ontario', 'CA-ON'),
  a('pe', 'Prince Edward Island|PEI|Île-du-Prince-Édouard', 'CA-PE'),
  a('qc', 'Quebec|Québec', 'CA-QC'),
  a('sk', 'Saskatchewan', 'CA-SK'),
  a('yt', 'Yukon|Yukon Territory', 'CA-YT'),
];

const GERMANY = [
  a('bw', 'Baden-Württemberg|Baden-Wurttemberg|Baden-Wuerttemberg', 'DE-BW'),
  a('by', 'Bavaria|Bayern', 'DE-BY'),
  a('be', 'Berlin', 'DE-BE'),
  a('bb', 'Brandenburg', 'DE-BB'),
  a('hb', 'Bremen|Free Hanseatic City of Bremen', 'DE-HB'),
  a('hh', 'Hamburg', 'DE-HH'),
  a('he', 'Hesse|Hessen', 'DE-HE'),
  a('ni', 'Lower Saxony|Niedersachsen', 'DE-NI'),
  a('mv', 'Mecklenburg-Western Pomerania|Mecklenburg-Vorpommern|Mecklenburg Vorpommern|Mecklenburg-West Pomerania|Mecklenburg', 'DE-MV'),
  a('nw', 'North Rhine-Westphalia|North Rhine Westphalia|Nordrhein-Westfalen|NRW', 'DE-NW'),
  a('rp', 'Rhineland-Palatinate|Rhineland Palatinate|Rheinland-Pfalz', 'DE-RP'),
  a('sl', 'Saarland', 'DE-SL'),
  a('sn', 'Saxony|Sachsen', 'DE-SN'),
  a('st', 'Saxony-Anhalt|Saxony Anhalt|Sachsen-Anhalt', 'DE-ST'),
  a('sh', 'Schleswig-Holstein|Schleswig Holstein', 'DE-SH'),
  a('th', 'Thuringia|Thüringen|Thuringen', 'DE-TH'),
];

// France's 18 regions: the 13 in Europe (Corsica included) and the 5 overseas, which the map shows in boxes.
// `src` is Natural Earth's region code; its departments are merged into regions (tools/build-map.mjs).
// English names where English has its own (Brittany, Normandy, Corsica, French Guiana); French accepted.
const FRANCE = [
  a('ara', 'Auvergne-Rhône-Alpes|Auvergne Rhone Alpes|Auvergne-Rhone-Alpes', 'FR-ARA'),
  a('bfc', 'Bourgogne-Franche-Comté|Burgundy-Franche-Comté|Bourgogne Franche Comte|Burgundy Franche Comte', 'FR-BFC'),
  a('bre', 'Brittany|Bretagne', 'FR-BRE'),
  a('cvl', 'Centre-Val de Loire|Centre Val de Loire|Centre', 'FR-CVL'),
  a('cor', 'Corsica|Corse', 'FR-COR'),
  a('ges', 'Grand Est', 'FR-GES'),
  a('hdf', 'Hauts-de-France|Hauts de France', 'FR-HDF'),
  a('idf', 'Île-de-France|Ile de France|Ile-de-France', 'FR-IDF'),
  a('nor', 'Normandy|Normandie', 'FR-NOR'),
  a('naq', 'Nouvelle-Aquitaine|Nouvelle Aquitaine|New Aquitaine', 'FR-NAQ'),
  a('occ', 'Occitanie|Occitania', 'FR-OCC'),
  a('pdl', 'Pays de la Loire', 'FR-PDL'),
  a('pac', "Provence-Alpes-Côte d'Azur|Provence Alpes Cote d Azur|Provence-Alpes-Cote d'Azur|PACA", 'FR-PAC'),
  a('gua', 'Guadeloupe', 'FR-GUA'),
  a('mtq', 'Martinique', 'FR-MTQ'),
  a('guf', 'French Guiana|Guyane|Guyane française|Guiana', 'FR-GUF'),
  a('lre', 'Réunion|La Réunion|Reunion', 'FR-LRE'),
  a('may', 'Mayotte', 'FR-MAY'),
];

const AUSTRALIA = [
  a('act', 'Australian Capital Territory|ACT', 'AU-ACT'),
  a('nsw', 'New South Wales|NSW', 'AU-NSW'),
  a('nt', 'Northern Territory|NT', 'AU-NT'),
  a('qld', 'Queensland|QLD', 'AU-QLD'),
  a('sa', 'South Australia|SA', 'AU-SA'),
  a('tas', 'Tasmania|Tas', 'AU-TAS'),
  a('vic', 'Victoria|Vic', 'AU-VIC'),
  a('wa', 'Western Australia|WA', 'AU-WA'),
];

// `id` is the key for saved scores; `map` the map file in maps/ (games can share one); `region` the tab it's
// listed under.
export const SUBDIVISIONS = [
  // `frame`: open zoomed to this game's places rather than the whole map (the UK nations share one map)
  { id: 'england-counties', region: 'europe', map: 'uk', frame: true, title: 'English Counties', noun: 'county', nouns: 'counties', items: ENGLAND },
  { id: 'scotland-council-areas', region: 'europe', map: 'uk', frame: true, title: 'Scottish Council Areas', noun: 'council area', nouns: 'council areas', items: SCOTLAND },
  { id: 'wales-counties', region: 'europe', map: 'uk', frame: true, title: 'Welsh Counties', noun: 'county', nouns: 'counties', items: WALES },
  { id: 'ni-counties', region: 'europe', map: 'uk', frame: true, title: 'Northern Irish Counties', noun: 'county', nouns: 'counties', items: NORTHERN_IRELAND },
  { id: 'fr-regions', region: 'europe', map: 'france', title: 'French Regions', noun: 'region', nouns: 'regions', items: FRANCE },
  { id: 'de-states', region: 'europe', map: 'germany', title: 'German States', noun: 'state', nouns: 'states', items: GERMANY },
  { id: 'us-states', region: 'north-america', map: 'us', title: 'US States', noun: 'state', nouns: 'states', items: US },
  { id: 'ca-provinces', region: 'north-america', map: 'canada', title: 'Canadian Provinces and Territories', noun: 'province or territory', nouns: 'provinces and territories', items: CANADA },
  { id: 'au-states', region: 'oceania', map: 'australia', title: 'Australian States and Territories', noun: 'state or territory', nouns: 'states and territories', items: AUSTRALIA },
];
