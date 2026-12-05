// Lakes for each region's lakes game.
//
// Which lakes: natural lakes ranked by surface area, down to a cut-off that gives each region about
// 12–22: over 500 km² in Europe, 2,500 km² in North America, 1,000 km² in Asia and Africa, 400 km² in South America
// and 250 km² in Oceania. Reservoirs are left out; salt lakes and coastal lagoons count.
// Outlines come from Natural Earth's lakes (public domain); the Caspian Sea, Lake Maracaibo and the
// Lagoa dos Patos come from its marine areas (`marine: true`), as it treats them as sea.
//
// A lake: code, the shown name and other accepted answers, then `ne`, the Natural Earth names of the
// outlines that make it up, and optionally `within` [west, south, east, north] to tell namesakes apart.
// "Lake" is optional when typing: "Ladoga" and "Lake Ladoga" are both right.

const l = (code, names, ne, opts) => {
  const forms = names.split('|');
  return { code, name: forms[0], forms: withLake(forms), ne: ne.split('|'), ...opts };
};
// "Lake Superior" also accepts "Superior" and "Superior Lake"; "Great Bear Lake" also "Great Bear".
function withLake(forms) {
  const out = new Set(forms);
  for (const f of forms) {
    if (/^Lake of /.test(f)) continue; // Lake of the Woods: not "of the Woods Lake"
    const bare = f.replace(/^Lake /, '').replace(/ Lake$/, '');
    if (bare !== f) { out.add(bare); out.add(`Lake ${bare}`); out.add(`${bare} Lake`); }
  }
  return [...out];
}

export const LAKES = {
  // World tab: the 22 largest, from the Caspian Sea down to Lake Athabasca (salt lakes and lagoons count,
  // as in the regions).
  world: [
    l('caspian', 'Caspian Sea|Caspian', 'Caspian Sea', { marine: true }),
    l('superior', 'Lake Superior', 'Superior'),
    l('victoria', 'Lake Victoria|Victoria|Nyanza|Victoria Nyanza|Lake Nalubaale', 'Nyanza|Victoria'),
    l('huron', 'Lake Huron', 'Huron|Georgian Bay|North Channel|Saginaw Bay'),
    l('michigan', 'Lake Michigan', 'Michigan'),
    l('tanganyika', 'Lake Tanganyika', 'Tanganyika'),
    l('baikal', 'Lake Baikal|Baykal', 'Baikal'),
    l('great-bear', 'Great Bear Lake', 'Great Bear'),
    l('malawi', 'Lake Malawi|Lake Nyasa|Lake Niassa|Nyasa', 'Malawi'),
    l('great-slave', 'Great Slave Lake', 'Great Slave|McLeod Bay'),
    l('erie', 'Lake Erie', 'Erie'),
    l('winnipeg', 'Lake Winnipeg', 'Winnipeg'),
    l('ontario', 'Lake Ontario', 'Ontario'),
    l('ladoga', 'Lake Ladoga|Ladozhskoye', 'Ladoga'),
    l('balkhash', 'Lake Balkhash|Balqash', 'Balkhash'),
    l('maracaibo', 'Lake Maracaibo|Lago de Maracaibo|Maracaibo', 'Lago de Maracaibo', { marine: true }),
    l('patos', 'Lagoa dos Patos|Patos Lagoon|Patos', 'Lagoa dos Patos', { marine: true }),
    l('onega', 'Lake Onega|Onezhskoye', 'Onega'),
    l('eyre', 'Lake Eyre|Kati Thanda|Kati Thanda-Lake Eyre', 'Eyre North|Eyre South'),
    l('titicaca', 'Lake Titicaca|Lago Titicaca', 'Titicaca'),
    l('nicaragua', 'Lake Nicaragua|Lago de Nicaragua|Cocibolca', 'Nicaragua'),
    l('athabasca', 'Lake Athabasca', 'Athabasca'),
  ],
  europe: [
    l('ladoga', 'Lake Ladoga|Ladozhskoye', 'Ladoga'),
    l('onega', 'Lake Onega|Onezhskoye', 'Onega'),
    l('vanern', 'Vänern|Vanern|Lake Vänern|Lake Vanern', 'Vänern'),
    l('saimaa', 'Saimaa|Lake Saimaa', 'Saimaa'),
    l('peipus', 'Lake Peipus|Peipsi|Lake Peipus-Pskov|Chudskoye', 'Peipus|Pihkva'),
    l('vattern', 'Vättern|Vattern|Lake Vättern|Lake Vattern', 'Vättern'),
    l('beloye', 'Lake Beloye|Beloye|Beloe|Beloye Ozero', 'Beloe'),
    l('malaren', 'Mälaren|Malaren|Lake Mälaren|Lake Malaren', 'Mälaren'),
    l('vygozero', 'Lake Vygozero|Vygozero', 'Vygozero'),
    l('inari', 'Lake Inari|Inarijärvi|Inarijarvi', 'Inari'),
    l('paijanne', 'Päijänne|Paijanne|Lake Päijänne|Lake Paijanne', 'Päijänne'),
    l('topozero', 'Lake Topozero|Topozero', 'Topozero'),
    l('ilmen', 'Lake Ilmen|Ilmen|Il\'men', 'Ilmen'),
    l('oulujarvi', 'Oulujärvi|Oulujarvi|Lake Oulu', 'Oulujärvi'),
    l('pielinen', 'Pielinen|Lake Pielinen', 'Pielinen'),
    l('imandra', 'Lake Imandra|Imandra', 'Imandra'),
    l('segozero', 'Lake Segozero|Segozero|Segozerskoye', 'Segozero'),
    l('pyaozero', 'Lake Pyaozero|Pyaozero|Pääjärvi', 'Pyaozero'),
    l('balaton', 'Lake Balaton|Balaton', 'Balaton'),
    l('geneva', 'Lake Geneva|Lac Léman|Lac Leman|Léman|Leman|Genfersee', 'Geneva'),
    l('constance', 'Lake Constance|Bodensee', 'Constance'),
  ],
  africa: [
    l('victoria', 'Lake Victoria|Victoria|Nyanza|Victoria Nyanza|Lake Nalubaale', 'Nyanza|Victoria'),
    l('tanganyika', 'Lake Tanganyika', 'Tanganyika'),
    l('malawi', 'Lake Malawi|Lake Nyasa|Lake Niassa|Nyasa', 'Malawi'),
    l('turkana', 'Lake Turkana|Lake Rudolf', 'Turkana'),
    l('albert', 'Lake Albert|Lake Mwitanzige', 'Albert'),
    l('mweru', 'Lake Mweru', 'Mweru'),
    l('chad', 'Lake Chad', 'Chad'),
    l('tana', 'Lake Tana', 'Tana'),
    l('kivu', 'Lake Kivu', 'Kivu'),
    l('edward', 'Lake Edward|Lake Rutanzige', 'Edward'),
    l('bangweulu', 'Lake Bangweulu', 'Bangweulu'),
    l('mai-ndombe', 'Lake Mai-Ndombe|Mai-Ndombe|Mai Ndombe|Lake Leopold II', 'Mai-Ndombe'),
    l('rukwa', 'Lake Rukwa', 'Rukwa'),
    l('kyoga', 'Lake Kyoga', 'Kyoga'),
    l('abaya', 'Lake Abaya', 'Abaya'),
  ],
  'north-america': [
    l('superior', 'Lake Superior', 'Superior'),
    l('huron', 'Lake Huron', 'Huron|Georgian Bay|North Channel|Saginaw Bay'),
    l('michigan', 'Lake Michigan', 'Michigan'),
    l('great-bear', 'Great Bear Lake', 'Great Bear'),
    l('great-slave', 'Great Slave Lake', 'Great Slave|McLeod Bay'),
    l('erie', 'Lake Erie', 'Erie'),
    l('winnipeg', 'Lake Winnipeg', 'Winnipeg'),
    l('ontario', 'Lake Ontario', 'Ontario'),
    l('nicaragua', 'Lake Nicaragua|Lago de Nicaragua|Cocibolca', 'Nicaragua'),
    l('athabasca', 'Lake Athabasca', 'Athabasca'),
    l('reindeer', 'Reindeer Lake', 'Reindeer'),
    l('nettilling', 'Nettilling Lake', 'Nettilling'),
    l('winnipegosis', 'Lake Winnipegosis', 'Winnipegosis'),
    l('nipigon', 'Lake Nipigon', 'Nipigon'),
    l('manitoba', 'Lake Manitoba', 'Manitoba'),
    l('great-salt', 'Great Salt Lake', 'Great Salt'),
    l('woods', 'Lake of the Woods|Woods', 'Woods'),
    l('dubawnt', 'Dubawnt Lake', 'Dubawnt'),
    l('amadjuak', 'Amadjuak Lake', 'Amadjuak'),
    l('wollaston', 'Wollaston Lake', 'Wollaston'),
    l('iliamna', 'Iliamna Lake|Lake Iliamna', 'Iliamna'),
  ],
  'south-america': [
    l('maracaibo', 'Lake Maracaibo|Lago de Maracaibo|Maracaibo', 'Lago de Maracaibo', { marine: true }),
    l('patos', 'Lagoa dos Patos|Patos Lagoon|Patos', 'Lagoa dos Patos', { marine: true }),
    l('titicaca', 'Lake Titicaca|Lago Titicaca', 'Titicaca'),
    l('mirim', 'Lagoa Mirim|Laguna Merín|Laguna Merin|Mirim|Merín|Merin', 'Lagoa Mirim'),
    l('mar-chiquita', 'Mar Chiquita|Laguna Mar Chiquita', 'Mar Chiquita'),
    l('general-carrera', 'General Carrera|Lake General Carrera|Lago General Carrera|Buenos Aires|Lake Buenos Aires|Lago Buenos Aires', 'General Carrera/Buenos Aires'),
    l('argentino', 'Lago Argentino|Lake Argentino|Argentino', 'Argentino'),
    l('viedma', 'Lago Viedma|Lake Viedma|Viedma', 'Viedma'),
    l('ohiggins', "O'Higgins|O'Higgins/San Martín|San Martín|San Martin|Lago O'Higgins|Lago San Martín|Lake O'Higgins", "O'Higgins/San Martín"),
    l('poopo', 'Lake Poopó|Lago Poopó|Poopó|Poopo', 'Poopó'),
    l('llanquihue', 'Lake Llanquihue|Lago Llanquihue|Llanquihue', 'Llanquihue'),
    l('nahuel-huapi', 'Nahuel Huapi|Lake Nahuel Huapi|Lago Nahuel Huapi', 'Nahuel Huapi'),
    l('colhue-huapi', 'Colhué Huapi|Colhue Huapi|Lago Colhué Huapi', 'Colhué Huapí'),
    l('musters', 'Lago Musters|Lake Musters|Musters', 'Musters'),
    l('ranco', 'Lago Ranco|Lake Ranco|Ranco', 'Ranco'),
  ],
  asia: [
    l('caspian', 'Caspian Sea|Caspian', 'Caspian Sea', { marine: true }),
    l('baikal', 'Lake Baikal|Baykal', 'Baikal'),
    l('balkhash', 'Lake Balkhash|Balqash', 'Balkhash'),
    l('aral', 'Aral Sea|Aral', 'North Aral Sea|South Aral Sea'),
    l('issyk-kul', 'Issyk-Kul|Issyk Kul|Ysyk-Köl|Ysyk Kol|Lake Issyk-Kul', 'Issyk-Kul'),
    l('tonle-sap', 'Tonlé Sap|Tonle Sap', 'Tonlé Sap'),
    l('qinghai', 'Qinghai Lake|Qinghai Hu|Koko Nor|Qinghai', 'Qinghai'),
    l('urmia', 'Lake Urmia|Urmia|Orumiyeh', 'Urmia'),
    l('van', 'Lake Van|Van|Van Gölü|Van Golu', 'Van'),
    l('tuz', 'Lake Tuz|Tuz Gölü|Tuz Golu|Tuz', 'Tuz'),
    l('khanka', 'Lake Khanka|Khanka|Xingkai', 'Khanka'),
    l('uvs', 'Uvs Lake|Uvs Nuur|Uvs', 'Uvs'),
    l('khovsgol', 'Khövsgöl|Khovsgol|Khövsgöl Nuur|Lake Khövsgöl|Hovsgol', 'Khövsgöl Nuur'),
    l('poyang', 'Poyang Lake|Poyang Hu|Poyang', 'Poyang|Poyang Lake'),
    l('hulun', 'Hulun Lake|Hulun Nuur|Hulun', 'Hulun'),
    l('tai', 'Lake Tai|Taihu|Tai Hu|Tai', 'Tai'),
    l('hongze', 'Hongze Lake|Hongze Hu|Hongze', 'Hongze Lake'),
    l('zaysan', 'Lake Zaysan|Zaysan|Zaisan', 'Zaysan'),
    l('alakol', 'Alakol|Lake Alakol', 'Alakol'),
    l('namtso', 'Namtso|Nam Co|Lake Namtso', 'Namtso'),
    l('siling', 'Siling Co|Siling|Selin Co', 'Siling'),
    l('sevan', 'Lake Sevan|Sevan', 'Sevan'),
  ],
  oceania: [
    l('eyre', 'Lake Eyre|Kati Thanda|Kati Thanda-Lake Eyre', 'Eyre North|Eyre South'),
    l('torrens', 'Lake Torrens', 'Torrens'),
    l('gairdner', 'Lake Gairdner', 'Gairdner'),
    l('mackay', 'Lake Mackay', 'Mackay'),
    l('frome', 'Lake Frome', 'Frome'),
    l('barlee', 'Lake Barlee', 'Barlee'),
    l('carnegie', 'Lake Carnegie', 'Carnegie'),
    l('moore', 'Lake Moore', 'Moore'),
    l('amadeus', 'Lake Amadeus', 'Amadeus'),
    l('murray', 'Lake Murray', 'Murray', { within: [140, -8, 142.5, -6] }),
    l('taupo', 'Lake Taupō|Lake Taupo|Taupō-nui-a-Tia', 'Taupō'),
    l('te-anau', 'Lake Te Anau', 'Te Anau'),
    l('wakatipu', 'Lake Wakatipu', 'Wakatipu'),
  ],
};
