// The Egyptian Gods learning page: what to say about each answer in the quiz (quizzes/egyptian-gods/data.js), by its id.
//
//   text      a short summary, in our own words
//   family    who they were related to
//   kin       the ids of others in the quiz it’s linked with
//   know      a fact or two worth knowing
//   remember  a way to remember it, if there’s a good one
//
// After a change: npm run check-learn

export const GODS = {
  ra: {
    text: 'He crossed the sky by day in one boat and the underworld by night in another, fighting the serpent Apep on the way. Kings called themselves the Son of Ra.',
    family: 'The first of the gods, or a son of Nut', kin: ['apep', 'khepri', 'atum', 'amun', 'sekhmet', 'nut'],
    know: ['People were said to have been made from his tears.', 'Late on he was joined with Amun, as Amun-Ra.'],
    remember: 'Ra for rays.',
  },
  osiris: {
    text: 'A good king killed by his brother Set, who cut him up and scattered the pieces. Isis put him together again, and he became king of the dead.',
    family: 'Son of Geb and Nut, husband of Isis, father of Horus', kin: ['isis', 'set', 'horus', 'nephthys', 'anubis', 'geb', 'nut'],
    know: ['He was the first mummy.', 'His green skin stands for plants growing back each year.'],
  },
  isis: {
    text: 'She searched for every piece of her husband, brought him back for long enough to have a son, and hid the boy in the marshes. She knew more magic than anyone.',
    family: 'Daughter of Geb and Nut, wife of Osiris, mother of Horus', kin: ['osiris', 'horus', 'set', 'nephthys'],
    know: ['Her worship spread all over the Roman empire, as far as London.', 'Her last temple, at Philae, went on into the 6th century.'],
    remember: 'Isis, Osiris, and their son is Horus.',
  },
  horus: {
    text: 'He fought his uncle Set for the throne for 80 years, and won. Every living king of Egypt was Horus, and every dead one Osiris.',
    family: 'Son of Isis and Osiris', kin: ['isis', 'osiris', 'set', 'hathor', 'thoth'],
    know: ['He lost an eye in the fight, and Thoth healed it. The Eye of Horus was a lucky charm.', 'The double crown on his head is for Upper and Lower Egypt.'],
  },
  set: {
    text: 'He murdered his brother to be king. But he was honoured too, and stood in the front of Ra’s boat to spear the serpent Apep.',
    family: 'Son of Geb and Nut, husband of Nephthys', kin: ['osiris', 'horus', 'nephthys', 'isis', 'apep'],
    know: ['Nobody knows what animal his head is. It has square ears and a forked tail.', 'Kings named Seti were called after him.'],
  },
  anubis: {
    text: 'He made the first mummy, of Osiris, and weighed the hearts of the dead against a feather.',
    family: 'Often a son of Nephthys and Osiris', kin: ['nephthys', 'osiris', 'ammit', 'maat'],
    know: ['Jackals were seen around graves, which may be why he has the head of one.', 'Priests may have worn a mask of him as they made mummies.'],
  },
  thoth: {
    text: 'He invented writing and wrote down the result when the hearts of the dead were weighed.',
    family: 'Born from Ra, or from Set’s head', kin: ['maat', 'horus', 'nut'],
    know: ['He won five extra days for the year from the Moon at a board game, so that Nut could have her children.', 'Millions of mummies of ibises were left for him.'],
  },
  amun: {
    text: 'A local god of Thebes who became king of them all when Thebes ruled Egypt. The temple built for him at Karnak is one of the largest anywhere.',
    family: 'Husband of Mut, father of Khonsu', kin: ['ra', 'aten'],
    know: ['Tutankhamun has his name in it: the living image of Amun.', 'Alexander the Great was told in the desert that he was Amun’s son.'],
  },
  ptah: {
    text: 'The craftsman who made the world by thinking of it and saying its name.',
    family: 'Husband of Sekhmet', kin: ['sekhmet'],
    know: ['The name of his temple at Memphis, Hut-ka-Ptah, came through Greek to give us the word Egypt.', 'The Apis bull, a living animal, was treated as his spirit.'],
  },
  hathor: {
    text: 'The goddess of nearly everything pleasant: love, music, dancing, make-up and beer. She was pictured as a cow, or a woman with a cow’s ears.',
    family: 'Daughter of Ra, wife or mother of Horus', kin: ['ra', 'horus', 'sekhmet'],
    know: ['Her temple at Dendera is one of the best kept in Egypt.', 'She looked after miners, far off in Sinai.'],
  },
  bastet: {
    text: 'At first she was a fierce lioness, then a gentler cat. Her city, Bubastis, held a great festival with music and wine.',
    family: 'Daughter of Ra', kin: ['sekhmet', 'ra'],
    know: ['Hundreds of thousands of cat mummies were left at her temple.', 'The Greek writer Herodotus says that 700,000 people came to the festival.'],
  },
  sekhmet: {
    text: 'Ra sent her to punish people, and she wouldn’t stop killing. He tricked her with beer dyed red like blood, and she fell asleep.',
    family: 'Daughter of Ra, wife of Ptah', kin: ['ra', 'ptah', 'bastet', 'hathor'],
    know: ['King Amenhotep III had hundreds of statues of her made.', 'Her priests were doctors.'],
  },
  sobek: {
    text: 'People who live beside crocodiles do well to be polite to them. He had temples at Crocodilopolis, in the Fayum, and at Kom Ombo.',
    family: 'Son of Neith',
    know: ['Real crocodiles were kept at his temples, with gold in their ears, and made into mummies.'],
  },
  nephthys: {
    text: 'She helped her sister Isis to find and mourn Osiris, though her own husband had killed him.',
    family: 'Daughter of Geb and Nut, wife of Set', kin: ['isis', 'osiris', 'set', 'anubis'],
    know: ['She and Isis are often shown as two kites, at either end of a coffin.'],
  },
  nun: {
    text: 'Not so much a god as the endless dark water that was there before anything else. The first land rose out of it.',
    family: 'None: he was there first', kin: ['atum'],
    know: ['Every Nile flood looked like the start of the world again.', 'Temples had a lake that stood for him.'],
    remember: 'Don’t mix him up with Nut, the sky.',
  },
  atum: {
    text: 'He came up out of the waters on the first hill, and made the first two gods, Shu and Tefnut, by himself.',
    family: 'Father of Shu and Tefnut', kin: ['nun', 'shu', 'tefnut', 'ra', 'khepri'],
    know: ['He was the evening Sun, with Khepri for the morning and Ra for noon.'],
  },
  shu: {
    text: 'He stands between his children, the earth and the sky, and holds them apart so that there’s room to live.',
    family: 'Son of Atum, father of Geb and Nut', kin: ['tefnut', 'geb', 'nut', 'atum'],
    know: ['He’s often shown with his arms up, holding up Nut.'],
    remember: 'Shu is like a whoosh of air.',
  },
  tefnut: {
    text: 'She once quarrelled with Ra and went off to Nubia as a lioness, and Egypt dried up until Thoth talked her into coming home.',
    family: 'Daughter of Atum, wife of Shu', kin: ['shu', 'atum', 'geb', 'nut'],
    know: ['She and Shu were the first couple.'],
  },
  geb: {
    text: 'The earth, lying on his side under the sky. Plants grew out of his back.',
    family: 'Son of Shu and Tefnut, husband of Nut', kin: ['nut', 'shu', 'osiris', 'isis', 'set', 'nephthys'],
    know: ['Earthquakes were his laughter.', 'In Egypt the earth is a god and the sky a goddess, the other way round from most places.'],
  },
  nut: {
    text: 'She bends over the earth on her hands and feet. She swallows the Sun every evening, and gives birth to it in the morning.',
    family: 'Daughter of Shu and Tefnut, wife of Geb', kin: ['geb', 'shu', 'osiris', 'isis', 'set', 'nephthys', 'ra'],
    know: ['Her picture is inside the lids of many coffins, looking down on the dead.'],
    remember: 'Nut is up at night.',
  },
  aten: {
    text: 'The disc of the Sun itself. The king Akhenaten closed the other gods’ temples and worshipped only this one, in a new city in the desert.',
    family: 'None', kin: ['ra', 'amun'],
    know: ['It lasted under 20 years. Akhenaten’s son changed his own name from Tutankhaten to Tutankhamun.', 'Some say it was the first belief in only one god.'],
  },
  maat: {
    text: 'Truth and right order, and the goddess who stood for them. The heart of each dead person was weighed against her feather.',
    family: 'Daughter of Ra', kin: ['thoth', 'anubis', 'ammit', 'ra'],
    know: ['Kings were shown holding out a little figure of her, to prove that they ruled well.'],
    remember: 'The heart had to be as light as a feather.',
  },
  khepri: {
    text: 'The Sun in the morning. The Egyptians saw beetles rolling balls of dung and thought of something pushing the Sun up over the horizon.',
    family: 'A form of Ra', kin: ['ra', 'atum'],
    know: ['Young beetles came out of the ball as if from nothing, which is why scarabs meant new life.'],
  },
  khnum: {
    text: 'He made each child and its spirit out of clay from the Nile, and put them in the mother.',
    family: 'God of the first rapids on the Nile', kin: ['hapi'],
    know: ['He was said to let the flood out from caves near Elephantine.', 'His temple at Esna still has its colours.'],
  },
  hapi: {
    text: 'The flood that left black mud on the fields each summer and fed the whole country.',
    family: 'Lived in a cave near the first rapids', kin: ['khnum'],
    know: ['He’s a man with breasts, to show how he feeds people.', 'One hymn says that if he’s slow to come, everyone goes hungry.'],
    remember: 'He’s happy, fat and full of food.',
  },
  taweret: {
    text: 'A hippo standing up, with a lion’s paws and a crocodile’s back, who frightened evil away from mothers and babies.',
    family: 'Sometimes called Set’s wife', kin: ['bes', 'set'],
    know: ['Female hippos fight anything to protect their young.', 'People carried charms of her, even as far away as Crete.'],
  },
  bes: {
    text: 'He danced, shook his rattle and stuck out his tongue to scare off evil spirits. Few temples had him, but most homes did.',
    family: 'Probably from the south, or from the home', kin: ['taweret'],
    know: ['Other gods are drawn from the side, and he’s drawn from the front.', 'His face was put on beds, mirrors and baby bottles.'],
  },
  ammit: {
    text: 'She waited beside the scales, and ate the hearts of those who had lived badly. That was the end of them.',
    family: 'A demon more than a goddess', kin: ['anubis', 'maat', 'thoth', 'osiris'],
    know: ['She was made of the three animals that Egyptians most feared.'],
  },
  apep: {
    text: 'He attacked Ra’s boat each night, and was beaten each time, but never for good. An eclipse meant that he had got close.',
    family: 'None: he was always there', kin: ['ra', 'set'],
    know: ['Priests made wax snakes, then spat on them and burned them, to help Ra.', 'The asteroid Apophis, which passes close to the Earth in 2029, has his Greek name.'],
  },
};
