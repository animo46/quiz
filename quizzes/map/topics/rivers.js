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

// World tab: every river above, plus Siberia's three giants, which are north of what the Asia map shows.
RIVERS.world = worldList(RIVERS, [
  r('yenisei', 'Yenisei|Yenisey|Yenisei-Angara', 'Yenisey|Verkhniy Yenisey|Bol’shoy Yenisey|Malyy Yenisey'),
  r('ob', 'Ob|Ob-Irtysh', 'Ob'),
  r('lena', 'Lena', 'Lena'),
]);
