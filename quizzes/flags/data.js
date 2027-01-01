// Flag data. Each flag's `code` is the file name in /images/flags/ (code.svg).
// List format: "Name|Alias|Alias=code;Name=code". The first name is what is shown.

const parse = list => list.split(';').map(entry => {
  const [names, code] = entry.split('=');
  const forms = names.split('|');
  return { code, name: forms[0], forms };
});

/** URL of a flag image, relative to the site root regardless of page depth. */
export const flagUrl = code => new URL(`../../images/flags/${code}.svg`, import.meta.url).href;

// Flags whose writing gives the answer away. The quiz shows <code>-hidden.svg, with the writing covered
// (tools/hide-flag-text.mjs makes them); the results and the learning pages show the real flag.
export const HIDDEN = new Set(['org-fifa', 'org-osce', 'org-unesco', 'org-mercosur', 'org-ecowas', 'org-league-of-nations']);

/** The picture to show in the quiz itself. */
export const quizFlagUrl = code => flagUrl(HIDDEN.has(code) ? `${code}-hidden` : code);

const BRITISH = parse(
  'Anguilla=ai;Bermuda=bm;British Indian Ocean Territory|BIOT|Chagos Islands=io;' +
  'British Virgin Islands|BVI=vg;Cayman Islands|Caymans=ky;Falkland Islands|Falklands=fk;' +
  'Gibraltar=gi;Montserrat=ms;Pitcairn Islands|Pitcairn=pn;Saint Helena=sh;' +
  'South Georgia and the South Sandwich Islands|South Georgia=gs;' +
  'Turks and Caicos Islands|Turks and Caicos=tc;Ascension Island|Ascension=ac;Tristan da Cunha=ta'
);

const CROWN = parse('Isle of Man=im;Jersey=je;Guernsey=gg');

// French overseas territories that fly the plain French tricolour (Guadeloupe, French Guiana,
// Réunion, Mayotte, Wallis and Futuna, Saint Pierre and Miquelon, Saint Barthélemy, Saint Martin)
// are left out: their flag can't be told apart from France's.
const OVERSEAS = parse(
  'Martinique=mq;New Caledonia=nc;French Polynesia=pf;Puerto Rico=pr;Guam=gu;' +
  'US Virgin Islands|United States Virgin Islands|American Virgin Islands=vi;' +
  'American Samoa=as;Northern Mariana Islands=mp;Aruba=aw;Curaçao=cw;Sint Maarten=sx;' +
  'Greenland=gl;Faroe Islands|Faroes=fo;Cook Islands=ck;Niue=nu;Tokelau=tk;Norfolk Island=nf;' +
  'Christmas Island=cx;Cocos (Keeling) Islands|Cocos Islands|Keeling Islands=cc;' +
  'Hong Kong=hk;Macau|Macao=mo'
);

// Sovereign states: names come from the browser's region names, with extra accepted aliases.
// Keep the aliases in step with the World Geography countries (quizzes/map/data.js); check-flags compares them.
const SOVEREIGN_ALIASES = {
  us: 'United States|USA|America|United States of America|US',
  gb: 'United Kingdom|UK|Great Britain|Britain',
  cn: 'China|People’s Republic of China|PRC',
  cd: 'DR Congo|Democratic Republic of the Congo|Democratic Republic of Congo|Congo Kinshasa|DRC',
  cg: 'Republic of the Congo|Republic of Congo|Congo Brazzaville|Congo',
  cz: 'Czechia|Czech Republic',
  mm: 'Myanmar|Burma',
  tr: 'Türkiye|Turkey',
  ci: 'Côte d’Ivoire|Ivory Coast',
  ps: 'Palestine|Palestinian Territories|State of Palestine',
  va: 'Vatican City|Vatican|Holy See',
  ae: 'United Arab Emirates|UAE|Emirates',
  tl: 'Timor-Leste|East Timor',
  mk: 'North Macedonia|Macedonia',
  sz: 'Eswatini|Swaziland',
  cv: 'Cape Verde|Cabo Verde',
  ba: 'Bosnia and Herzegovina|Bosnia|Bosnia Herzegovina',
  fm: 'Micronesia|Federated States of Micronesia|FSM',
  tw: 'Taiwan',
  xk: 'Kosovo',
  kp: 'North Korea|DPRK',
  kr: 'South Korea|Korea|Republic of Korea',
  bs: 'Bahamas',
  gm: 'Gambia',
  ag: 'Antigua and Barbuda|Antigua',
  kn: 'St Kitts and Nevis|St Kitts|St Christopher and Nevis',
  lc: 'St Lucia',
  vc: 'St Vincent and the Grenadines|St Vincent|St Vincent and Grenadines',
  st: 'São Tomé and Príncipe|São Tomé',
  tt: 'Trinidad and Tobago|Trinidad',
  ie: 'Ireland|Republic of Ireland|Eire',
  nl: 'Netherlands|Holland',
  bn: 'Brunei|Brunei Darussalam',
  br: 'Brazil|Brasil',
  cf: 'Central African Republic|CAR',
  do: 'Dominican Republic|DR',
  kg: 'Kyrgyzstan|Kyrgyz Republic',
  la: 'Laos|Lao',
  md: 'Moldova|Republic of Moldova',
  nz: 'New Zealand|Aotearoa',
  pg: 'Papua New Guinea|PNG',
  ru: 'Russia|Russian Federation',
  sb: 'Solomon Islands|Solomons',
  sr: 'Suriname|Surinam',
  sv: 'El Salvador|Salvador',
  vn: 'Vietnam|Viet Nam',
};

const SOVEREIGN_CODES = (
  'ad ae af ag al am ao ar at au az ba bb bd be bf bg bh bi bj bn bo br bs bt bw by bz ca cd cf cg ch ci cl cm ' +
  'cn co cr cu cv cy cz de dj dk dm do dz ec ee eg er es et fi fj fm fr ga gb gd ge gh gm gn gq gr gt gw gy hn ' +
  'hr ht hu id ie il in iq ir is it jm jo jp ke kg kh ki km kn kp kr kw kz la lb lc li lk lr ls lt lu lv ly ma ' +
  'mc md me mg mh mk ml mm mn mr mt mu mv mw mx my mz na ne ng ni nl no np nr nz om pa pe pg ph pk pl pt pw py ' +
  'qa ro rs ru rw sa sb sc sd se sg si sk sl sm sn so sr ss st sv sy sz td tg th tj tl tm tn to tr tt tv tz ua ' +
  'ug us uy uz vc ve vn vu ws ye za zm zw va ps xk tw'
).split(' ');

let regionNames;
try { regionNames = new Intl.DisplayNames(['en'], { type: 'region' }); } catch { /* older browsers */ }

const SOVEREIGN = SOVEREIGN_CODES.map(code => {
  const official = regionNames ? regionNames.of(code.toUpperCase()) : code;
  const forms = SOVEREIGN_ALIASES[code] ? SOVEREIGN_ALIASES[code].split('|') : [official];
  if (SOVEREIGN_ALIASES[code] && regionNames) forms.push(official);
  return { code, name: forms[0], forms };
});

const US_STATES = parse(
  'Alabama=us-alabama;Alaska=us-alaska;Arizona=us-arizona;Arkansas=us-arkansas;California=us-california;Colorado=us-colorado;' +
  'Connecticut=us-connecticut;Delaware=us-delaware;Florida=us-florida;Georgia=us-georgia;Hawaii=us-hawaii;Idaho=us-idaho;' +
  'Illinois=us-illinois;Indiana=us-indiana;Iowa=us-iowa;Kansas=us-kansas;Kentucky=us-kentucky;Louisiana=us-louisiana;' +
  'Maine=us-maine;Maryland=us-maryland;Massachusetts=us-massachusetts;Michigan=us-michigan;Minnesota=us-minnesota;' +
  'Mississippi=us-mississippi;Missouri=us-missouri;Montana=us-montana;Nebraska=us-nebraska;Nevada=us-nevada;' +
  'New Hampshire=us-new-hampshire;New Jersey=us-new-jersey;New Mexico=us-new-mexico;New York=us-new-york;North Carolina=us-north-carolina;' +
  'North Dakota=us-north-dakota;Ohio=us-ohio;Oklahoma=us-oklahoma;Oregon=us-oregon;Pennsylvania=us-pennsylvania;' +
  'Rhode Island=us-rhode-island;South Carolina=us-south-carolina;South Dakota=us-south-dakota;Tennessee=us-tennessee;Texas=us-texas;' +
  'Utah=us-utah;Vermont=us-vermont;Virginia=us-virginia;Washington|Washington State=us-washington;' +
  'West Virginia=us-west-virginia;Wisconsin=us-wisconsin;Wyoming=us-wyoming'
);

const CANADIAN_PROVINCES = parse(
  'Alberta=canada-alberta;British Columbia=canada-british-columbia;Manitoba=canada-manitoba;New Brunswick=canada-new-brunswick;' +
  'Newfoundland and Labrador|Newfoundland=canada-newfoundland-and-labrador;Northwest Territories=canada-northwest-territories;Nova Scotia=canada-nova-scotia;' +
  'Nunavut=canada-nunavut;Ontario=canada-ontario;Prince Edward Island|PEI=canada-prince-edward-island;Quebec|Québec=canada-quebec;' +
  'Saskatchewan=canada-saskatchewan;Yukon=canada-yukon'
);

const GERMAN_STATES = parse(
  'Baden-Württemberg=germany-baden-wrttemberg;Bavaria|Bayern=germany-bavaria;Berlin=germany-berlin;Brandenburg=germany-brandenburg;Bremen=germany-bremen;' +
  'Hamburg=germany-hamburg;Hesse|Hessen=germany-hesse;Lower Saxony|Niedersachsen=germany-lower-saxony;' +
  'Mecklenburg-Vorpommern|Mecklenburg Western Pomerania=germany-mecklenburg-vorpommern;' +
  'North Rhine-Westphalia|Nordrhein-Westfalen|NRW=germany-north-rhine-westphalia;Rhineland-Palatinate|Rheinland-Pfalz=germany-rhineland-palatinate;' +
  'Saarland=germany-saarland;Saxony|Sachsen=germany-saxony;Saxony-Anhalt|Sachsen-Anhalt=germany-saxony-anhalt;' +
  'Schleswig-Holstein=germany-schleswig-holstein;Thuringia|Thüringen=germany-thuringia'
);

const AUSTRALIAN_STATES = parse(
  'New South Wales|NSW=australia-new-south-wales;Victoria=australia-victoria;Queensland=australia-queensland;South Australia=australia-south-australia;' +
  'Western Australia=australia-western-australia;Tasmania=australia-tasmania;Australian Capital Territory|ACT=australia-australian-capital-territory;' +
  'Northern Territory=australia-northern-territory'
);

// Ceremonial counties of England that have their own county flag. Left out: Greater London and the
// metropolitan counties (Greater Manchester, Merseyside, South/West Yorkshire, Tyne and Wear, West
// Midlands), which have none; and North Yorkshire, which has no flag of its own. East Sussex, West Sussex and
// Cumbria use their county council's flag.
const ENGLISH_COUNTIES = parse(
  'Bedfordshire=england-bedfordshire;Berkshire|Berks=england-berkshire;Bristol|City of Bristol=england-bristol;Buckinghamshire=england-buckinghamshire;' +
  'Cambridgeshire=england-cambridgeshire;Cheshire=england-cheshire;City of London|London City=england-city-of-london;' +
  'Cornwall|Kernow=england-cornwall;Cumbria=england-cumbria;Derbyshire=england-derbyshire;Devon=england-devon;' +
  'Dorset=england-dorset;Durham|County Durham=england-durham;' +
  'East Riding of Yorkshire|East Riding|East Yorkshire=england-east-riding-of-yorkshire;Essex=england-essex;' +
  'Gloucestershire=england-gloucestershire;Hampshire=england-hampshire;Herefordshire=england-herefordshire;' +
  'Hertfordshire=england-hertfordshire;Isle of Wight=england-isle-of-wight;Kent=england-kent;' +
  'Lancashire=england-lancashire;Leicestershire=england-leicestershire;Lincolnshire=england-lincolnshire;' +
  'Norfolk=england-norfolk;Northamptonshire=england-northamptonshire;Northumberland=england-northumberland;' +
  'Nottinghamshire=england-nottinghamshire;Oxfordshire=england-oxfordshire;Rutland=england-rutland;' +
  'Shropshire|Salop=england-shropshire;Somerset=england-somerset;Staffordshire=england-staffordshire;' +
  'Suffolk=england-suffolk;Surrey=england-surrey;East Sussex=england-east-sussex;West Sussex=england-west-sussex;Warwickshire=england-warwickshire;Wiltshire=england-wiltshire;' +
  'Worcestershire=england-worcestershire'
);

// International organisations whose flag most people could learn: political and regional groups, world bodies,
// sport and the Red Cross, then four that no longer exist. The EU and the Council of Europe share one flag, so
// either name is right. Flags that are only a logo or writing on a plain background are left out.
const ORGANISATIONS = parse(
  'United Nations|UN|United Nations Organization=org-un;' +
  'European Union|EU|Council of Europe|CoE|Europe=org-eu;' +
  'NATO|North Atlantic Treaty Organization|North Atlantic Treaty Organisation=org-nato;' +
  'Commonwealth of Nations|Commonwealth|The Commonwealth|British Commonwealth=org-commonwealth;' +
  'African Union|AU=org-au;' +
  'Arab League|League of Arab States=org-arab-league;' +
  'ASEAN|Association of Southeast Asian Nations|Association of South East Asian Nations=org-asean;' +
  'CARICOM|Caribbean Community=org-caricom;' +
  'Organization of American States|Organisation of American States|OAS=org-oas;' +
  'Gulf Cooperation Council|GCC|Cooperation Council for the Arab States of the Gulf=org-gcc;' +
  'Mercosur|Mercosul|Southern Common Market=org-mercosur;' +
  'La Francophonie|Francophonie|Organisation internationale de la Francophonie|International Organisation of La Francophonie|OIF=org-francophonie;' +
  'Organisation of Islamic Cooperation|Organization of Islamic Cooperation|OIC|Organisation of the Islamic Conference=org-oic;' +
  'Commonwealth of Independent States|CIS=org-cis;' +
  'OSCE|Organization for Security and Co-operation in Europe|Organisation for Security and Co-operation in Europe=org-osce;' +
  'Nordic Council=org-nordic-council;' +
  'ECOWAS|Economic Community of West African States|CEDEAO=org-ecowas;' +
  'UNESCO|United Nations Educational, Scientific and Cultural Organization=org-unesco;' +
  'International Criminal Court|ICC=org-icc;' +
  'Olympics|Olympic Games|International Olympic Committee|IOC|Olympic=org-olympics;' +
  'Paralympics|Paralympic Games|International Paralympic Committee|IPC|Paralympic=org-paralympics;' +
  'FIFA=org-fifa;' +
  'Commonwealth Games|Commonwealth Games Federation|Commonwealth Sport|CGF=org-commonwealth-games;' +
  'Red Cross|International Red Cross|International Committee of the Red Cross|ICRC=org-red-cross;' +
  'Red Crescent|International Red Crescent=org-red-crescent;' +
  'League of Nations=org-league-of-nations;' +
  'Organisation of African Unity|Organization of African Unity|OAU=org-oau;' +
  'SEATO|Southeast Asia Treaty Organization|South East Asia Treaty Organisation|Southeast Asia Treaty Organisation=org-seato;' +
  'Comecon|Council for Mutual Economic Assistance|CMEA=org-comecon'
);

export const CATEGORIES = [
  { id: 'sov', label: 'Sovereign States', items: SOVEREIGN },
  { id: 'terr', label: 'Territories and Dependencies', items: [...BRITISH, ...CROWN, ...OVERSEAS] },
  { id: 'eng', label: 'English Counties', items: ENGLISH_COUNTIES },
  { id: 'us', label: 'US States', items: US_STATES },
  { id: 'can', label: 'Canadian Provinces', items: CANADIAN_PROVINCES },
  { id: 'ger', label: 'German States', items: GERMAN_STATES },
  { id: 'aus', label: 'Australian States', items: AUSTRALIAN_STATES },
  { id: 'org', label: 'International Organisations', items: ORGANISATIONS },
];
