// Which countries share a land border, for Overland. Each pair is listed once, under whichever comes first, by the codes
// used for the maps and flags. Checked against Natural Earth's borders in December 2026.
//
// Only land counts, so no bridges, tunnels or causeways (Denmark and Sweden, Malaysia and Singapore). Two borders
// that are easy to miss: Botswana and Zambia meet for about 150 m on the Zambezi, and Türkiye touches Azerbaijan's
// Nakhchivan. Namibia and Zimbabwe don't quite meet. Morocco and Mauritania are apart, as Western Sahara is between them.
export const BORDERS = {
  europe: {
    al: 'gr me mk xk', // Albania: Greece, Montenegro, North Macedonia, Kosovo
    ad: 'es fr', // Andorra: Spain, France
    at: 'ch cz de hu it li si sk', // Austria: Switzerland, Czechia, Germany, Hungary, Italy, Liechtenstein, Slovenia, Slovakia
    by: 'lt lv pl ru ua', // Belarus: Lithuania, Latvia, Poland, Russia, Ukraine
    be: 'de fr lu nl', // Belgium: Germany, France, Luxembourg, Netherlands
    ba: 'hr me rs', // Bosnia and Herzegovina: Croatia, Montenegro, Serbia
    bg: 'gr mk ro rs tr', // Bulgaria: Greece, North Macedonia, Romania, Serbia, Türkiye
    hr: 'hu me rs si', // Croatia: Hungary, Montenegro, Serbia, Slovenia
    cz: 'de pl sk', // Czechia: Germany, Poland, Slovakia
    dk: 'de', // Denmark: Germany
    ee: 'lv ru', // Estonia: Latvia, Russia
    fi: 'no ru se', // Finland: Norway, Russia, Sweden
    fr: 'ch de es it lu mc', // France: Switzerland, Germany, Spain, Italy, Luxembourg, Monaco
    de: 'ch lu nl pl', // Germany: Switzerland, Luxembourg, Netherlands, Poland
    gr: 'mk tr', // Greece: North Macedonia, Türkiye
    hu: 'ro rs si sk ua', // Hungary: Romania, Serbia, Slovenia, Slovakia, Ukraine
    ie: 'gb', // Ireland: United Kingdom
    it: 'ch si sm va', // Italy: Switzerland, Slovenia, San Marino, Vatican City
    xk: 'me mk rs', // Kosovo: Montenegro, North Macedonia, Serbia
    lv: 'lt ru', // Latvia: Lithuania, Russia
    li: 'ch', // Liechtenstein: Switzerland
    lt: 'pl ru', // Lithuania: Poland, Russia
    md: 'ro ua', // Moldova: Romania, Ukraine
    me: 'rs', // Montenegro: Serbia
    mk: 'rs', // North Macedonia: Serbia
    no: 'ru se', // Norway: Russia, Sweden
    pl: 'ru sk ua', // Poland: Russia, Slovakia, Ukraine
    pt: 'es', // Portugal: Spain
    ro: 'rs ua', // Romania: Serbia, Ukraine
    ru: 'ua', // Russia: Ukraine
    sk: 'ua', // Slovakia: Ukraine
  },
  africa: {
    dz: 'ly ma ml mr ne tn', // Algeria: Libya, Morocco, Mali, Mauritania, Niger, Tunisia
    ao: 'cd cg na zm', // Angola: Democratic Republic of the Congo, Republic of the Congo, Namibia, Zambia
    bj: 'bf ne ng tg', // Benin: Burkina Faso, Niger, Nigeria, Togo
    bw: 'na za zm zw', // Botswana: Namibia, South Africa, Zambia, Zimbabwe
    bf: 'ci gh ml ne tg', // Burkina Faso: Ivory Coast, Ghana, Mali, Niger, Togo
    bi: 'cd rw tz', // Burundi: Democratic Republic of the Congo, Rwanda, Tanzania
    cm: 'cf cg ga gq ng td', // Cameroon: Central African Republic, Republic of the Congo, Gabon, Equatorial Guinea, Nigeria, Chad
    cf: 'cd cg sd ss td', // Central African Republic: Democratic Republic of the Congo, Republic of the Congo, Sudan, South Sudan, Chad
    td: 'ly ne ng sd', // Chad: Libya, Niger, Nigeria, Sudan
    cg: 'cd ga', // Republic of the Congo: Democratic Republic of the Congo, Gabon
    cd: 'rw ss tz ug zm', // Democratic Republic of the Congo: Rwanda, South Sudan, Tanzania, Uganda, Zambia
    dj: 'er et so', // Djibouti: Eritrea, Ethiopia, Somalia
    eg: 'ly sd', // Egypt: Libya, Sudan
    gq: 'ga', // Equatorial Guinea: Gabon
    er: 'et sd', // Eritrea: Ethiopia, Sudan
    sz: 'mz za', // Eswatini: Mozambique, South Africa
    et: 'ke sd so ss', // Ethiopia: Kenya, Sudan, Somalia, South Sudan
    gm: 'sn', // Gambia: Senegal
    gh: 'ci tg', // Ghana: Ivory Coast, Togo
    gn: 'ci gw lr ml sl sn', // Guinea: Ivory Coast, Guinea-Bissau, Liberia, Mali, Sierra Leone, Senegal
    gw: 'sn', // Guinea-Bissau: Senegal
    ci: 'lr ml', // Ivory Coast: Liberia, Mali
    ke: 'so ss tz ug', // Kenya: Somalia, South Sudan, Tanzania, Uganda
    ls: 'za', // Lesotho: South Africa
    lr: 'sl', // Liberia: Sierra Leone
    ly: 'ne sd tn', // Libya: Niger, Sudan, Tunisia
    mw: 'mz tz zm', // Malawi: Mozambique, Tanzania, Zambia
    ml: 'mr ne sn', // Mali: Mauritania, Niger, Senegal
    mr: 'sn', // Mauritania: Senegal
    mz: 'tz za zm zw', // Mozambique: Tanzania, South Africa, Zambia, Zimbabwe
    na: 'za zm', // Namibia: South Africa, Zambia
    ne: 'ng', // Niger: Nigeria
    rw: 'tz ug', // Rwanda: Tanzania, Uganda
    za: 'zw', // South Africa: Zimbabwe
    ss: 'sd ug', // South Sudan: Sudan, Uganda
    tz: 'ug zm', // Tanzania: Uganda, Zambia
    zm: 'zw', // Zambia: Zimbabwe
  },
  asia: {
    af: 'cn ir pk tj tm uz', // Afghanistan: China, Iran, Pakistan, Tajikistan, Turkmenistan, Uzbekistan
    am: 'az ge ir tr', // Armenia: Azerbaijan, Georgia, Iran, Türkiye
    az: 'ge ir tr', // Azerbaijan: Georgia, Iran, Türkiye
    bd: 'in mm', // Bangladesh: India, Myanmar
    bt: 'cn in', // Bhutan: China, India
    bn: 'my', // Brunei: Malaysia
    kh: 'la th vn', // Cambodia: Laos, Thailand, Vietnam
    cn: 'in kg kp kz la mm mn np pk tj vn', // China: India, Kyrgyzstan, North Korea, Kazakhstan, Laos, Myanmar, Mongolia, Nepal, Pakistan, Tajikistan, Vietnam
    ge: 'tr', // Georgia: Türkiye
    'in': 'mm np pk', // India: Myanmar, Nepal, Pakistan
    id: 'my tl', // Indonesia: Malaysia, Timor-Leste
    ir: 'iq pk tm tr', // Iran: Iraq, Pakistan, Turkmenistan, Türkiye
    iq: 'jo kw sa sy tr', // Iraq: Jordan, Kuwait, Saudi Arabia, Syria, Türkiye
    il: 'jo lb ps sy', // Israel: Jordan, Lebanon, Palestine, Syria
    jo: 'ps sa sy', // Jordan: Palestine, Saudi Arabia, Syria
    kz: 'kg tm uz', // Kazakhstan: Kyrgyzstan, Turkmenistan, Uzbekistan
    kw: 'sa', // Kuwait: Saudi Arabia
    kg: 'tj uz', // Kyrgyzstan: Tajikistan, Uzbekistan
    la: 'mm th vn', // Laos: Myanmar, Thailand, Vietnam
    lb: 'sy', // Lebanon: Syria
    my: 'th', // Malaysia: Thailand
    mm: 'th', // Myanmar: Thailand
    kp: 'kr', // North Korea: South Korea
    om: 'ae sa ye', // Oman: United Arab Emirates, Saudi Arabia, Yemen
    qa: 'sa', // Qatar: Saudi Arabia
    sa: 'ae ye', // Saudi Arabia: United Arab Emirates, Yemen
    sy: 'tr', // Syria: Türkiye
    tj: 'uz', // Tajikistan: Uzbekistan
    tm: 'uz', // Turkmenistan: Uzbekistan
  },
};
