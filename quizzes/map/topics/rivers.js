// Rivers for each region's rivers game.
//
// Which rivers: the biggest river systems in each region, measured by drainage basin (the standard
// measure of a river's size), plus the longest tributaries (Missouri, Madeira, Kama), plus famous rivers
// whose basins are too small to make that cut (Thames, Tiber, Hudson, Jordan), listed after the rest.
// Lines come from Natural Earth's rivers and lake centrelines (public domain), see tools/build-map.mjs.
//
// A river: code, then the shown name and other accepted answers ('Danube|Donau'), then `ne`, the
// Natural Earth names whose lines make up the river (its upper reaches often have their own names), and
// optionally `within`, a [west, south, east, north] box to tell apart rivers that share a name.

import { worldList } from './world-list.js';

const r = (code, names, ne, within) => {
  const forms = names.split('|');
  return { code, name: forms[0], forms, ne: ne.split('|'), ...(within && { within }) };
};

// Rivers of the UK, a game of its own on a map of the UK (maps/uk-nations.js, with its lines in maps/uk-features.js):
// every river of 60 miles or more on Wikipedia's list of major rivers of the UK, plus famous shorter ones, with some in
// every part of the country.
// The lines come from OpenStreetMap (tools/fetch-uk-rivers.py); `osm` is the names to look for there, in the box
// `within`. Several share a name: `detail` tells those apart on the results. "River Thames" is accepted as well as
// "Thames" for all of them.
const u = (code, names, osm, within, detail) => {
  const forms = names.split('|');
  return { code, name: forms[0], forms: [...forms, ...forms.map(f => `River ${f}`)], osm: osm.split('|'), within, ...(detail && { detail }) };
};

export const UK_RIVERS = [
  // England, and the borders with Wales and Scotland
  u('severn', 'Severn|Hafren', 'River Severn', [-3.8, 51.5, -2.1, 52.8]),
  u('thames', 'Thames|Isis', 'River Thames', [-2.1, 51.3, 0.7, 51.8]),
  u('trent', 'Trent', 'River Trent|Trent', [-2.3, 52.7, -0.6, 53.8]),
  u('great-ouse', 'Great Ouse', "River Great Ouse|Great Ouse (Old West River)|River Great Ouse or Ely Ouse|River Great Ouse (Sandy's Cut)|Great Ouse (Sandy's Cut)|Great Ouse or Ten Mile River|Eau Brink Cut - River Great Ouse", [-1.2, 51.9, 0.5, 52.9]),
  u('wye', 'Wye|Gwy', 'River Wye', [-3.8, 51.6, -2.5, 52.5]),
  u('nene', 'Nene', 'River Nene', [-1.3, 52.2, 0.3, 52.9]),
  u('avon-warwickshire', 'Avon|Warwickshire Avon', 'River Avon', [-2.2, 51.98, -0.9, 52.5], 'Warwickshire'),
  u('avon-bristol', 'Avon|Bristol Avon', 'River Avon|River Avon (Sherston Branch)', [-2.8, 51.3, -2, 51.6], 'Bristol'),
  u('avon-hampshire', 'Avon|Hampshire Avon|Salisbury Avon', 'River Avon', [-1.95, 50.7, -1.7, 51.29], 'Hampshire'),
  u('teme', 'Teme', 'River Teme', [-3.4, 52.1, -2.2, 52.5]),
  u('witham', 'Witham', 'River Witham', [-0.8, 52.7, 0.1, 53.3]),
  u('welland', 'Welland', 'River Welland', [-1.1, 52.4, 0.1, 53]),
  u('cam', 'Cam', 'River Cam', [0, 52.1, 0.3, 52.4]),
  u('yare', 'Yare', 'River Yare', [0.9, 52.5, 1.8, 52.7]),
  u('medway', 'Medway', 'River Medway|Medway', [-0.1, 51, 0.8, 51.5]),
  u('test', 'Test', 'River Test', [-1.6, 50.8, -1.2, 51.3]),
  u('stour', 'Stour|Dorset Stour', 'River Stour', [-2.4, 50.7, -1.7, 51.12], 'Dorset'),
  u('exe', 'Exe', 'River Exe', [-3.8, 50.5, -3.4, 51.2]),
  u('dart', 'Dart', 'River Dart|Dart', [-3.9, 50.3, -3.5, 50.6]),
  u('tamar', 'Tamar', 'River Tamar', [-4.6, 50.3, -4.1, 51]),
  u('mersey', 'Mersey', 'River Mersey', [-3.1, 53.2, -2.1, 53.5]),
  u('ribble', 'Ribble', 'River Ribble', [-3, 53.7, -2.2, 54.2]),
  u('lune', 'Lune', 'River Lune', [-2.9, 53.9, -2.4, 54.5]),
  u('eden', 'Eden', 'River Eden', [-3.1, 54.3, -2.3, 55]),
  u('derwent-derbyshire', 'Derwent|Derbyshire Derwent', 'River Derwent|Derwent', [-1.8, 52.8, -1.3, 53.5], 'Derbyshire'),
  u('derwent-yorkshire', 'Derwent|Yorkshire Derwent', 'River Derwent', [-1, 53.7, -0.4, 54.4], 'Yorkshire'),
  u('ouse', 'Ouse|Yorkshire Ouse', 'River Ouse|Ouse', [-1.3, 53.68, -0.6, 54.1]),
  u('don-yorkshire', 'Don', 'River Don', [-1.9, 53.3, -0.9, 53.75], 'Yorkshire'),
  u('aire', 'Aire', 'River Aire', [-2.2, 53.6, -0.8, 54.1]),
  u('wharfe', 'Wharfe', 'River Wharfe', [-2.2, 53.8, -1.1, 54.3]),
  u('ure', 'Ure', 'River Ure', [-2.4, 54, -1.2, 54.4]),
  u('swale', 'Swale', 'River Swale', [-2.3, 54, -1.3, 54.5]),
  u('tees', 'Tees', 'River Tees', [-2.5, 54.4, -1.1, 54.8]),
  u('wear', 'Wear', 'River Wear|Wear', [-2.3, 54.6, -1.3, 55]),
  u('tyne', 'Tyne', 'River Tyne|Tyne', [-2.2, 54.9, -1.4, 55.05]),
  u('tweed', 'Tweed', 'River Tweed', [-3.6, 55.4, -1.9, 55.8]),
  // Wales
  u('dee-wales', 'Dee|Dyfrdwy|Welsh Dee', 'River Dee|Afon Dyfrdwy', [-3.8, 52.8, -2.8, 53.3], 'Wales and Cheshire'),
  u('usk', 'Usk|Wysg', 'River Usk', [-3.8, 51.5, -2.8, 52]),
  u('towy', 'Towy|Tywi', 'River Towy', [-4.5, 51.7, -3.7, 52.3]),
  u('teifi', 'Teifi|Tivy', 'Afon Teifi', [-4.7, 52, -3.7, 52.3]),
  u('taff', 'Taff|Taf', 'River Taff', [-3.5, 51.4, -3.1, 51.8]),
  u('conwy', 'Conwy|Conway', 'Afon Conwy|River Conwy', [-3.9, 53, -3.7, 53.4]),
  // Scotland
  u('tay', 'Tay', 'River Tay', [-4.1, 56.3, -3.3, 56.7]),
  u('spey', 'Spey', 'River Spey', [-4.7, 57, -3, 57.7]),
  u('clyde', 'Clyde', 'River Clyde', [-4.6, 55.3, -3.5, 56]),
  u('dee-scotland', 'Dee|Aberdeenshire Dee', 'River Dee', [-3.8, 56.9, -2, 57.2], 'Aberdeenshire'),
  u('don-scotland', 'Don|Aberdeenshire Don', 'River Don', [-3.4, 57.1, -2, 57.3], 'Aberdeenshire'),
  u('forth', 'Forth', 'River Forth', [-4.5, 56, -3.7, 56.2]),
  u('nith', 'Nith', 'River Nith', [-4.3, 54.9, -3.5, 55.5]),
  u('findhorn', 'Findhorn', 'River Findhorn', [-4.3, 57.1, -3.5, 57.7]),
  u('ness', 'Ness', 'River Ness', [-4.4, 57.4, -4.2, 57.5]),
  // Northern Ireland
  u('bann', 'Bann|Upper Bann|Lower Bann', 'Upper Bann|Lower Bann', [-6.8, 54.1, -6, 55.2]),
  u('lagan', 'Lagan', 'Lagan', [-6.3, 54.3, -5.9, 54.7]),
  u('foyle', 'Foyle', 'Foyle', [-7.5, 54.8, -7.2, 55.1]),
  u('blackwater', 'Blackwater', 'Blackwater', [-7.2, 54.3, -6.5, 54.53]),
];

// The lakes they run through, drawn behind them
export const UK_LAKES = [
  { code: 'neagh', osm: ['Lough Neagh'] },
  { code: 'loch-ness', osm: ['Loch Ness'] },
  { code: 'loch-tay', osm: ['Loch Tay'] },
  { code: 'bala', osm: ['Llyn Tegid'] },
];

export const RIVERS = {
  europe: [
    r('volga', 'Volga', 'Volga'),
    r('danube', 'Danube|Donau|Duna|Dunav|Dunărea', 'Danube'),
    r('dnieper', 'Dnieper|Dnipro|Dnepr', 'Dnieper|Dnepre'),
    r('don', 'Don', 'Don', [33, 46, 45, 55]),
    r('kama', 'Kama', 'Kama'),
    r('northern-dvina', 'Northern Dvina|Severnaya Dvina', 'Severnaya Dvina|Sukhona'),
    r('pechora', 'Pechora', 'Pechora'),
    r('neva', 'Neva', 'Neva'),
    r('vistula', 'Vistula|Wisła|Wisla', 'Vistula'),
    r('rhine', 'Rhine|Rhein|Rhin|Rijn', 'Rhine|Rhein'),
    r('elbe', 'Elbe|Labe', 'Elbe'),
    r('oder', 'Oder|Odra', 'Oder'),
    r('loire', 'Loire', 'Loire'),
    r('rhone', 'Rhône|Rhone', 'Rhône'),
    r('seine', 'Seine', 'Seine'),
    r('po', 'Po', 'Po'),
    r('tagus', 'Tagus|Tajo|Tejo', 'Tajo|Tagus'),
    r('ebro', 'Ebro', 'Ebro'),
    r('douro', 'Douro|Duero', 'Duero'),
    r('daugava', 'Daugava|Western Dvina|Zapadnaya Dvina', 'Daugava|Zapadnaya Dvina'),
    r('neman', 'Neman|Nemunas|Memel|Niemen', 'Neman|Nemunas'),
    r('dniester', 'Dniester|Dnister|Nistru', 'Dniester'),
    // Famous, though their basins are smaller
    r('thames', 'Thames|River Thames', 'Thames'),
    r('severn', 'Severn|River Severn|Hafren', 'Severn', [-5, 51, -1.5, 53.5]),
    r('shannon', 'Shannon|River Shannon|Sionainn', 'Shannon'),
    r('tiber', 'Tiber|Tevere', 'Tiber'),
    r('garonne', 'Garonne', 'Garonne'),
    r('guadalquivir', 'Guadalquivir', 'Guadalquivir'),
    r('meuse', 'Meuse|Maas', 'Maas|Meuse', [2, 47, 7, 52.5]),
    r('moselle', 'Moselle|Mosel', 'Mosel'),
    r('vltava', 'Vltava|Moldau', 'Vltava'),
    r('tisza', 'Tisza|Tisa', 'Tisa'),
  ],
  africa: [
    r('nile', 'Nile|White Nile|River Nile', 'Nile|White Nile|Mountain Nile|Albert Nile|Victoria Nile|Rosetta Branch|Damietta Branch'),
    r('blue-nile', 'Blue Nile|Abay|Abbay', 'Blue Nile|Abay'),
    r('congo', 'Congo|Congo River|Zaire|Lualaba', 'Congo|Lualaba'),
    r('ubangi', 'Ubangi|Oubangui|Ubangui', 'Ubangi|Uele'),
    r('kasai', 'Kasai|Kassai|Cassai', 'Kasai'),
    r('niger', 'Niger', 'Niger'),
    r('benue', 'Benue|Bénoué|Benoue', 'Benue|Bénoué'),
    r('zambezi', 'Zambezi|Zambeze', 'Zambezi'),
    r('orange', 'Orange|Gariep|Senqu', 'Orange'),
    r('okavango', 'Okavango|Cubango|Kavango', 'Okavango|Cubango'),
    r('limpopo', 'Limpopo', 'Limpopo'),
    r('senegal', 'Senegal|Sénégal', 'Sénégal|Bafing'),
    r('volta', 'Volta|Black Volta', 'Volta|Black Volta'),
    r('chari', 'Chari|Shari', 'Chari'),
    r('juba', 'Juba|Jubba|Genale', 'Jubba|Genale'),
    r('shebelle', 'Shebelle|Shabelle|Shebele|Shabeelle', 'Shebele|Shabeelle'),
    // Famous, though their basins are smaller
    r('gambia', 'Gambia|Gambie', 'Gambia'),
    r('vaal', 'Vaal', 'Vaal'),
  ],
  'north-america': [
    r('mississippi', 'Mississippi', 'Mississippi'),
    r('missouri', 'Missouri', 'Missouri'),
    r('ohio', 'Ohio', 'Ohio'),
    r('arkansas', 'Arkansas', 'Arkansas'),
    r('red', 'Red|Red River of the South', 'Red', [-104, 30.5, -91, 36]),
    r('mackenzie', 'Mackenzie|Deh Cho', 'Mackenzie|Slave'),
    r('peace', 'Peace', 'Peace'),
    r('athabasca', 'Athabasca', 'Athabasca'),
    r('yukon', 'Yukon', 'Yukon'),
    r('nelson', 'Nelson', 'Nelson'),
    r('saskatchewan', 'Saskatchewan', 'Saskatchewan|North Saskatchewan'),
    r('churchill', 'Churchill', 'Churchill', [-110, 54, -93, 60]),
    r('st-lawrence', 'St Lawrence|Saint Lawrence|St Lawrence River|Saint-Laurent', 'St. Lawrence'),
    r('columbia', 'Columbia', 'Columbia'),
    r('snake', 'Snake', 'Snake'),
    r('fraser', 'Fraser', 'Fraser'),
    r('colorado', 'Colorado', 'Colorado', [-116, 31, -104, 41]),
    r('rio-grande', 'Rio Grande|Río Bravo|Rio Bravo|Río Bravo del Norte', 'Rio Grande'),
    r('usumacinta', 'Usumacinta', 'Usumacinta|Chixoy'),
    // Famous, though their basins are smaller
    r('hudson', 'Hudson|Hudson River', 'Hudson'),
    r('potomac', 'Potomac', 'Potomac'),
    r('delaware', 'Delaware', 'Delaware'),
    r('tennessee', 'Tennessee', 'Tennessee'),
    r('ottawa', 'Ottawa|Outaouais|Rivière des Outaouais', 'Ottawa|R. des Outaouais'),
    r('sacramento', 'Sacramento', 'Sacramento'),
  ],
  'south-america': [
    r('amazon', 'Amazon|Amazonas|Solimões|Solimoes', 'Amazonas'),
    r('parana', 'Paraná|Parana', 'Paraná'),
    r('orinoco', 'Orinoco', 'Orinoco'),
    r('sao-francisco', 'São Francisco|Sao Francisco', 'São Francisco'),
    r('tocantins', 'Tocantins', 'Tocantins'),
    r('araguaia', 'Araguaia', 'Araguaia'),
    r('uruguay', 'Uruguay|Uruguai', 'Uruguay'),
    r('madeira', 'Madeira', 'Madeira|Mamoré'),
    r('negro', 'Negro|Rio Negro|Río Negro', 'Negro', [-73, -4, -59, 4]),
    r('purus', 'Purus|Purús', 'Purús'),
    r('japura', 'Japurá|Japura|Caquetá|Caqueta', 'Japurá|Caquetá'),
    r('jurua', 'Juruá|Jurua', 'Juruá'),
    r('xingu', 'Xingu', 'Xingu|Culuene'),
    r('tapajos', 'Tapajós|Tapajos', 'Tapajós|Juruena'),
    r('ucayali', 'Ucayali', 'Ucayali'),
    r('maranon', 'Marañón|Maranon', 'Marañón'),
    r('magdalena', 'Magdalena', 'Magdalena'),
    r('parnaiba', 'Parnaíba|Parnaiba', 'Parnaíba'),
  ],
  asia: [
    r('yangtze', 'Yangtze|Chang Jiang|Changjiang|Yangzi', 'Yangtze|Tongtian|Tuotuo'),
    r('yellow', 'Yellow|Yellow River|Huang He|Huanghe|Huang', 'Huang|Yellow'),
    r('mekong', 'Mekong|Lancang', 'Mekong|Za'),
    r('ganges', 'Ganges|Ganga', 'Ganges'),
    r('brahmaputra', 'Brahmaputra|Yarlung Tsangpo|Jamuna', 'Brahmaputra|Dihang'),
    r('indus', 'Indus', 'Indus'),
    r('irrawaddy', 'Irrawaddy|Ayeyarwady', 'Irrawaddy|Nmai'),
    r('salween', 'Salween|Thanlwin|Nu', 'Salween|Nu'),
    r('amur', 'Amur|Heilong Jiang|Heilongjiang', 'Amur'),
    r('pearl', 'Pearl|Pearl River|Zhujiang|Xi|Xi Jiang', 'Xi|Hongshui|Nanpan'),
    r('red', 'Red|Red River|Hong|Song Hong|Yuan', 'Red|Yuan', [100, 20, 107.5, 25.5]),
    r('chao-phraya', 'Chao Phraya', 'Chao Phraya|Ping'),
    r('euphrates', 'Euphrates|Firat|Fırat|Al Furat', 'Euphrates|Firat|Al Furat|Shatt al Arab'),
    r('tigris', 'Tigris|Dicle|Dijla', 'Tigris|Dicle'),
    r('syr-darya', 'Syr Darya|Syrdarya', 'Syr Darya|Naryn'),
    r('amu-darya', 'Amu Darya|Amudarya|Oxus', 'Amu Darya|Panj'),
    r('irtysh', 'Irtysh|Ertis', 'Irtysh|Ertis'),
    r('ural', 'Ural|Zhayyq', 'Ural'),
    r('godavari', 'Godavari', 'Godävari'),
    r('krishna', 'Krishna', 'Krishna'),
    r('tarim', 'Tarim', 'Tarim|Yarkant'),
    // Famous, though their basins are smaller
    r('jordan', 'Jordan|River Jordan', 'Jordan'),
    r('yamuna', 'Yamuna|Jumna', 'Yamuna'),
    r('han', 'Han|Han River|Hangang', 'Han', [125.5, 36.5, 130, 38.5]),
    r('kura', 'Kura|Mtkvari|Kür', 'Kura'),
  ],
  oceania: [
    r('murray', 'Murray', 'Murray'),
    r('darling', 'Darling', 'Darling|Barwon'),
    r('lachlan', 'Lachlan', 'Lachlan'),
    r('fitzroy', 'Fitzroy', 'Fitzroy', [123, -19.5, 128, -15.5]),
    r('ord', 'Ord', 'Ord'),
    r('victoria', 'Victoria', 'Victoria', [129, -17.5, 132, -14.5]),
    r('burdekin', 'Burdekin', 'Burdekin'),
    r('mitchell', 'Mitchell', 'Mitchell', [141, -17.5, 145.5, -15]),
    r('fly', 'Fly', 'Fly'),
    r('sepik', 'Sepik', 'Sepik'),
    r('waikato', 'Waikato', 'Waikato'),
    r('clutha', 'Clutha|Mata-Au', 'Clutha'),
    // Famous, though their basins are smaller
    r('whanganui', 'Whanganui|Wanganui', 'Whanganui'),
    r('swan', 'Swan|Swan River', 'Swan'),
  ],
};

// The whole world: every river above, plus Siberia's three giants, which are north of what the Asia map shows.
RIVERS.world = worldList(RIVERS, [
  r('yenisei', 'Yenisei|Yenisey|Yenisei-Angara', 'Yenisey|Verkhniy Yenisey|Bol’shoy Yenisey|Malyy Yenisey'),
  r('ob', 'Ob|Ob-Irtysh', 'Ob'),
  r('lena', 'Lena', 'Lena'),
]);
