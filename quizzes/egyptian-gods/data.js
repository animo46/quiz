// The gods of ancient Egypt: the great gods of the state and the myths of Osiris, then the gods of
// creation and the many gods of everyday life. Egyptian names come down to us in several spellings
// (Ra or Re, Set or Seth); the common ones are accepted.
//
// An entry: item(name, clue, how they were shown, other accepted spellings).
import { item } from '../../js/shared/clues.js';

export const PAGES = [
  {
    id: 'great-gods', title: 'The great gods', years: 'Temples and myths', colour: 'yellow',
    about: 'The sun, kingship, death and the story of Osiris.',
    entries: [
      item('Ra', 'The sun, sailing across the sky by day', 'Falcon head, sun disc', ['Re', 'Amun-Ra', 'Ra-Horakhty']),
      item('Osiris', 'Lord of the dead and the afterlife', 'Green skin, crook and flail', ['Usir', 'Wesir']),
      item('Isis', 'Mother goddess of magic; wife of Osiris', 'Throne headdress', ['Aset', 'Iset']),
      item('Horus', 'The sky and kingship; avenged his father', 'Falcon', ['Hor', 'Heru']),
      item('Set', 'Chaos, storms and the desert; killed Osiris', 'Unknown animal with a curved snout', ['Seth', 'Sutekh']),
      item('Anubis', 'Embalming and the guarding of tombs', 'Jackal', ['Anpu', 'Inpu']),
      item('Thoth', 'Writing, wisdom and the moon', 'Ibis or baboon', ['Djehuty', 'Tehuti']),
      item('Amun', 'Hidden king of the gods, worshipped at Thebes', 'Tall double plumes', ['Amon', 'Amen']),
      item('Ptah', 'Creator god of Memphis; patron of craftsmen', 'Mummy-wrapped, skullcap'),
      item('Hathor', 'Love, music, dance and joy', 'Cow horns and sun disc', ['Hethert']),
      item('Bastet', 'Home, cats and protection', 'Cat', ['Bast']),
      item('Sekhmet', 'War, plague and healing', 'Lioness', ['Sakhmet']),
      item('Sobek', 'The Nile’s power and fertility', 'Crocodile', ['Sebek', 'Suchos']),
      item('Nephthys', 'Mourning and the protection of the dead; sister of Isis', 'House-and-basket headdress', ['Nebthet']),
    ],
  },
  {
    id: 'creation', title: 'Creation and everyday life', years: 'From the first waters', colour: 'orange',
    about: 'The gods who made the world, and those who watched over home and harvest.',
    entries: [
      item('Nun', 'The dark waters before creation', 'Waters of chaos', ['Nu']),
      item('Atum', 'First god, who created himself from the waters', 'Double crown', ['Tem', 'Temu']),
      item('Shu', 'Air, holding the sky above the earth', 'Ostrich feather'),
      item('Tefnut', 'Moisture and rain', 'Lioness head'),
      item('Geb', 'The earth', 'Lying beneath the sky', ['Keb', 'Seb']),
      item('Nut', 'The sky, arched over the earth', 'Body covered with stars'),
      item('Aten', 'The sun disc, worshipped alone under Akhenaten', 'Disc with rays ending in hands', ['Aton']),
      item('Maat', 'Truth, justice and cosmic order', 'Ostrich feather; weighed against the heart', ['Ma’at', 'Mayet']),
      item('Khepri', 'The rising sun', 'Scarab beetle', ['Khepera', 'Kheper']),
      item('Khnum', 'Shaped people on his potter’s wheel', 'Ram', ['Khenmu', 'Chnum']),
      item('Hapi', 'The yearly flood of the Nile', 'Full belly, papyrus', ['Hapy']),
      item('Taweret', 'Childbirth and fertility', 'Hippopotamus', ['Tawaret', 'Taurt', 'Thoeris']),
      item('Bes', 'Protector of homes, mothers and children', 'Dwarf with a lion’s mane'),
      item('Ammit', 'Devoured the hearts of the unworthy dead', 'Crocodile, lion and hippo', ['Ammut', 'Amemet']),
      item('Apep', 'Serpent of chaos, enemy of Ra', 'Giant snake', ['Apophis', 'Apepi']),
    ],
  },
];
