// Mountain ranges for each region's ranges game.
//
// Which ranges: those Natural Earth ranks as the most prominent (its scale rank, which sets how far out
// a range is still labelled on a world map): rank 3 or better in Asia, 4 in the Americas, 5 in Europe, Africa
// and Oceania, so each region has 7–24. Plateaus, ice caps and ranges drawn inside a bigger one are left out.
// Outlines come from Natural Earth's geography regions (public domain).
//
// A range: code, the shown name and other accepted answers, then `ne`, Natural Earth's names for the
// outlines that make it up, and optionally `within` [west, south, east, north] to tell apart namesakes.

import { worldList } from './world-list.js';

const m = (code, names, ne, within, detail) => {
  const forms = names.split('|');
  return { code, name: forms[0], forms, ne: ne.split('|'), ...(within && { within }), ...(detail && { detail }) };
};

export const RANGES = {
  europe: [
    m('alps', 'Alps|The Alps|Alpes|Alpen|Alpi', 'Alps'),
    m('pyrenees', 'Pyrenees|Pyrénées|Pirineos', 'Pyrenees'),
    m('apennines', 'Apennines|Appennini|Apennine Mountains', 'Appennino Ligure'),
    m('carpathians', 'Carpathians|Carpathian Mountains', 'Carpathian Mountains'),
    m('caucasus', 'Caucasus|Caucasus Mountains|Greater Caucasus', 'Caucasus Mountains'),
    m('ural', 'Urals|Ural Mountains|Ural', 'Ural Mountains'),
    m('scandinavian', 'Scandinavian Mountains|Scandes|Kjølen|Kjolen|Scandinavian Alps', 'Scandinavian Mountains'),
    m('dinaric-alps', 'Dinaric Alps|Dinarides', 'Dinaric Alps'),
    m('balkan', 'Balkan Mountains|Balkans|Stara Planina', 'Balkan Mountains'),
    m('pindus', 'Pindus|Pindus Mountains|Pindos', 'Pindus'),
    m('cantabrian', 'Cantabrian Mountains|Cordillera Cantábrica|Cordillera Cantabrica', 'Cantabrian Mountains'),
    m('sierra-nevada', 'Sierra Nevada', 'Sierra Nevada', [-5, 36, -1, 38]),
    m('sierra-morena', 'Sierra Morena', 'Sierra Morena'),
    m('jura', 'Jura|Jura Mountains', 'Jura Mountains'),
    m('vosges', 'Vosges|Vosges Mountains', 'Vosges Mountains'),
    m('ardennes', 'Ardennes', 'Ardennes'),
    m('harz', 'Harz', 'Harz'),
    m('ore', 'Ore Mountains|Erzgebirge|Krušné hory|Krusne hory', 'Ore Mountains'),
    m('bohemian-forest', 'Bohemian Forest|Böhmerwald|Bohmerwald|Šumava|Sumava', 'Böhmerwald'),
    m('sudetes', 'Sudetes|Sudeten|Sudety', 'Sudetes'),
    m('grampians', 'Grampians|Grampian Mountains', 'Cruach nam Miseag'),
    // Natural Earth's outline is the Cambrian Mountains in the older, wider sense: most of upland Wales, from
    // Snowdonia to the Brecon Beacons. Those are ranges within it, so they aren't accepted for the whole;
    // the note on the results says why.
    m('cambrian', 'Cambrian Mountains|Cambrians', 'Cambrian Mountains', null,
      'Most of upland Wales, taking in Snowdonia and the Brecon Beacons'),
  ],
  africa: [
    m('atlas', 'Atlas Mountains|Atlas', 'Atlas Mountains'),
    m('ahaggar', 'Ahaggar Mountains|Ahaggar|Hoggar|Hoggar Mountains', 'Ahag'),
    m('tibesti', 'Tibesti Mountains|Tibesti', 'Tibesti Mountains'),
    m('air', 'Aïr Mountains|Air Mountains|Aïr|Air', 'Aïr Mountains'),
    m('marrah', 'Marrah Mountains|Jebel Marra|Marra', 'Marrah Mountains'),
    m('ethiopian-highlands', 'Ethiopian Highlands|Abyssinian Highlands', 'Ethiopian Highlands'),
    m('guinea-highlands', 'Guinea Highlands', 'Guinea Highlands'),
    m('crystal', 'Crystal Mountains|Monts de Cristal', 'Crystal Mountain'),
    m('mitumba', 'Mitumba Mountains|Mitumba', 'Mitumba Mountains'),
    m('muchinga', 'Muchinga Mountains|Muchinga', 'Muchinga Mountains'),
    m('drakensberg', 'Drakensberg|uKhahlamba', 'Drakensberg'),
  ],
  'north-america': [
    m('rockies', 'Rocky Mountains|Rockies', 'Rocky Mountains'),
    m('appalachians', 'Appalachians|Appalachian Mountains', 'Appalachian Mountains'),
    m('sierra-nevada', 'Sierra Nevada', 'Sierra Nevada', [-123, 34, -117, 42]),
    m('cascades', 'Cascade Range|Cascades', 'Cascade Range'),
    m('coast-ranges', 'Pacific Coast Ranges|Coast Ranges', 'Pacific Coast Ranges'),
    m('coast-mountains', 'Coast Mountains', 'Coast Mountains'),
    m('alaska-range', 'Alaska Range', 'Alaska Range'),
    m('brooks', 'Brooks Range', 'Brooks Range'),
    m('chugach', 'Chugach Mountains', 'Chugach Mountains'),
    m('mackenzie', 'Mackenzie Mountains', 'Mackenzie Mountains'),
    m('torngat', 'Torngat Mountains', 'Torngat Mountains'),
    m('sierra-madre-occidental', 'Sierra Madre Occidental', 'Sierra Madre Occidental'),
    m('sierra-madre-oriental', 'Sierra Madre Oriental', 'Sierra Madre Oriental'),
    m('sierra-madre-del-sur', 'Sierra Madre del Sur', 'Sierra Madre del Sur'),
    m('sierra-madre-de-chiapas', 'Sierra Madre de Chiapas', 'Sierra Madre de Chiapas'),
  ],
  'south-america': [
    m('andes', 'Andes|Andes Mountains|Cordillera de los Andes', 'Andes'),
    m('guiana-highlands', 'Guiana Highlands|Guiana Shield', 'Guiana Highlands'),
    m('tumuc-humac', 'Tumuc-Humac Mountains|Tumuc Humac|Tumucumaque', 'Tumuc-Humac Mountains'),
    m('serra-do-mar', 'Serra do Mar', 'Serra do Mar'),
    m('serra-geral', 'Serra Geral', 'Serra Geral'),
    m('mantiqueira', 'Serra da Mantiqueira|Mantiqueira', 'Serra da Mantiquiera'),
    m('espinhaco', 'Serra do Espinhaço|Serra do Espinhaco|Espinhaço', 'Serra do Espinho'),
  ],
  asia: [
    m('himalayas', 'Himalayas|Himalaya', 'Himalayas'),
    m('karakoram', 'Karakoram', 'Karakoram'),
    m('hindu-kush', 'Hindu Kush', 'Hindu Kush'),
    m('pamirs', 'Pamirs|Pamir Mountains|Pamir', 'Pamir mountains'),
    m('tian-shan', 'Tian Shan|Tien Shan|Tianshan', 'Tian Shan'),
    m('kunlun', 'Kunlun Mountains|Kunlun|Kunlun Shan', 'Kunlun Mountains'),
    m('altyn-tagh', 'Altyn-Tagh|Altun Mountains|Altun Shan|Altyn Tagh', 'Altyn-Tagh'),
    m('qilian', 'Qilian Mountains|Qilian Shan|Qilian', 'Qilian Mountains'),
    m('altai', 'Altai Mountains|Altai|Altay', 'Altai Mountains'),
    m('tarbagatai', 'Tarbagatai Mountains|Tarbagatai|Tarbagatay', 'Tarbagatai Mountains'),
    m('greater-khingan', 'Greater Khingan|Greater Khingan Range|Da Hinggan', 'Greater Khingan'),
    m('lesser-khingan', 'Lesser Khingan|Lesser Khingan Range|Xiao Hinggan', 'Lesser Khingan'),
    m('sikhote-alin', 'Sikhote-Alin|Sikhote Alin', 'Sikhote-Alin'),
    m('dabie', 'Dabie Mountains|Dabie Shan|Dabie', 'Dabie Mountains'),
    m('nanling', 'Nanling Mountains|Nanling|Nan Ling', 'Nanling Mountains'),
    m('wuyi', 'Wuyi Mountains|Wuyi Shan|Wuyi', 'Wuyi Mountains'),
    m('annamite', 'Annamite Range|Annamites|Truong Son|Trường Sơn', 'Annamite Range'),
    m('western-ghats', 'Western Ghats|Sahyadri', 'Western Ghats'),
    m('eastern-ghats', 'Eastern Ghats', 'Eastern Ghats'),
    m('vindhya', 'Vindhya Range|Vindhyas|Vindhya', 'Vindhya Range'),
    m('zagros', 'Zagros Mountains|Zagros', 'Zagros Mountains'),
    m('elburz', 'Elburz Mountains|Elburz|Alborz', 'Elburz Mountains'),
    m('hejaz', 'Hejaz Mountains|Hejaz|Hijaz', 'Hejaz Mountains'),
    m('asir', 'Asir Mountains|Asir|Sarawat', 'Asir Mountains'),
  ],
  oceania: [
    m('great-dividing', 'Great Dividing Range|Eastern Highlands', 'Great Dividing Range'),
    m('southern-alps', 'Southern Alps|Kā Tiritiri o te Moana|Ka Tiritiri o te Moana', 'Southern Alps/Kā Tiritiri o te Moana'),
    m('new-guinea-highlands', 'New Guinea Highlands|Central Range', 'New Guinea Highlands'),
    m('flinders', 'Flinders Ranges|Flinders Range', 'Flinders Ranges'),
    m('macdonnell', 'MacDonnell Ranges|MacDonnell Range|Macdonnell', 'MacDonnell Ranges'),
    m('hamersley', 'Hamersley Range|Hamersley', 'Hamersley Range'),
    m('darling', 'Darling Range|Darling Scarp', 'Darling Range'),
    m('gregory', 'Gregory Range', 'Gregory Range'),
    m('selwyn', 'Selwyn Range|Selwyn Mountains', 'Selwyn Mountains', [137, -24, 143, -19]),
  ],
};

// The whole world: every range above, plus the Stanovoy Range, north of what the Asia map shows.
RANGES.world = worldList(RANGES, [
  m('stanovoy', 'Stanovoy Range|Stanovoy', 'Stanovoy Range'),
]);
