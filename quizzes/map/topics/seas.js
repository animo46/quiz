// Oceans and seas, for the World tab's oceans and seas game.
//
// Which: the five oceans and the seas, gulfs and bays Natural Earth ranks most prominent (scale rank 1),
// plus the North Sea, Baltic and Bering Sea, which are famous though ranked a step lower. The Caspian is
// left to the lakes games, and the seas off Antarctica (Weddell, Ross) are off the bottom of the map.
// Outlines come from Natural Earth's marine areas (public domain); they're drawn under the land.
//
// An entry: code, the shown name and other accepted answers, then `ne`, Natural Earth's names for the
// areas that make it up (the Atlantic and Pacific come in north and south halves).

const w = (code, names, ne) => {
  const forms = names.split('|');
  return { code, name: forms[0], forms, ne: ne.split('|') };
};

export const SEAS = {
  world: [
    w('pacific', 'Pacific Ocean|Pacific', 'North Pacific Ocean|South Pacific Ocean'),
    w('atlantic', 'Atlantic Ocean|Atlantic', 'North Atlantic Ocean|South Atlantic Ocean'),
    w('indian', 'Indian Ocean|Indian', 'Indian Ocean'),
    w('arctic', 'Arctic Ocean|Arctic', 'Arctic Ocean'),
    w('southern', 'Southern Ocean|Antarctic Ocean|Southern', 'Southern Ocean'),
    w('mediterranean', 'Mediterranean Sea|Mediterranean|The Med', 'Mediterranean Sea'),
    w('black', 'Black Sea', 'Black Sea'),
    w('red', 'Red Sea', 'Red Sea'),
    w('persian-gulf', 'Persian Gulf|Arabian Gulf|The Gulf', 'Persian Gulf'),
    w('arabian', 'Arabian Sea', 'Arabian Sea'),
    w('bengal', 'Bay of Bengal', 'Bay of Bengal'),
    w('south-china', 'South China Sea', 'South China Sea'),
    w('philippine', 'Philippine Sea', 'Philippine Sea'),
    w('japan', 'Sea of Japan|East Sea|Japan Sea', 'Sea of Japan'),
    w('okhotsk', 'Sea of Okhotsk|Okhotsk Sea|Okhotsk', 'Sea of Okhotsk'),
    w('bering', 'Bering Sea', 'Bering Sea'),
    w('coral', 'Coral Sea', 'Coral Sea'),
    w('tasman', 'Tasman Sea', 'Tasman Sea'),
    w('gulf-of-alaska', 'Gulf of Alaska', 'Gulf of Alaska'),
    w('beaufort', 'Beaufort Sea', 'Beaufort Sea'),
    w('baffin', 'Baffin Bay', 'Baffin Bay'),
    w('hudson', 'Hudson Bay', 'Hudson Bay'),
    w('labrador', 'Labrador Sea', 'Labrador Sea'),
    w('gulf-of-mexico', 'Gulf of Mexico|Golfo de México|Golfo de Mexico', 'Gulf of Mexico'),
    w('caribbean', 'Caribbean Sea|Caribbean', 'Caribbean Sea'),
    w('north-sea', 'North Sea|German Ocean', 'North Sea'),
    w('baltic', 'Baltic Sea|Baltic', 'Baltic Sea'),
  ],
};
