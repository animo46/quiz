// The Egyptian Gods learning page: what to say about each answer in the quiz (quizzes/egyptian-gods/data.js), by its id.
//
//   text      a short summary, in our own words
//   family    who they were related to
//   kin       the ids of others in the quiz it’s linked with
//   stories   the stories: [title, text] for each. Say who everyone is: people read these one at a time
//   fits      where that comes in the wider story
//   know      a fact or two worth knowing, if there’s more to say
//   remember  a way to remember it, if there’s a good one
//
// After a change: npm run check-learn

export const GODS = {
  ra: {
    family: 'The first of the gods, or a son of Nut', kin: ['apep', 'khepri', 'atum', 'amun', 'sekhmet', 'nut'],
    text: 'Ra was the Egyptian god of the Sun, and for much of Egypt’s history the greatest of the gods. He is usually shown with a falcon’s head and the disc of the Sun on it.',
    stories: [
      ['The voyage of the Sun', 'Each day Ra crossed the sky in a boat. Each evening he went down into the underworld, and sailed through its twelve hours of night in another one. Set, the god of storms, stood at the front to fight off Apep, a huge serpent who tried to swallow the Sun. In the deepest hour Ra joined with Osiris, the king of the dead, and got back his strength. Then he rose again as the beetle Khepri.'],
      ['The day he nearly wiped people out', 'When Ra grew old, people laughed at him and plotted against him. He sent his daughter, as the lioness Sekhmet, to punish them. She enjoyed the killing so much that she wouldn’t stop. Ra had beer dyed red and poured over the fields. She thought that it was blood, drank it all and fell asleep. Tired of the world, he went to live in the sky.'],
      ['The secret name', 'Isis, the goddess of magic, wanted Ra’s power. She made a snake out of earth and his own spit, and it bit him. She would cure him only if he told her his secret name. In the end he did, and she became the greatest of magicians.'],
    ],
    fits: 'Ra ruled the earth himself in the first age, before Osiris and the kings. After he left for the sky, the throne passed down through the gods to Horus, and then to the pharaohs, who called themselves the Son of Ra. He was often joined with other gods: Atum in the evening, Khepri in the morning, and later Amun, as Amun-Ra.',
    know: ['People were said to have been made from his tears.'],
    remember: 'Ra for rays.',
  },
  osiris: {
    family: 'Son of Geb and Nut, husband of Isis, father of Horus', kin: ['isis', 'set', 'horus', 'nephthys', 'anubis', 'geb', 'nut'],
    text: 'Osiris was the Egyptian god of the dead, and of plants that grow again each year. He was the son of Geb, the earth, and Nut, the sky. His wife was his sister Isis, their son was Horus, and his brother Set was his murderer. He is shown wrapped as a mummy, with green or black skin.',
    stories: [
      ['How his brother killed him', 'Osiris was a good king, who taught the Egyptians to farm. Set was jealous. At a party he brought out a beautiful chest, and promised it to anyone who fitted inside. It had been made to Osiris’s measurements. When he lay down in it, Set nailed the lid shut and threw it into the Nile.'],
      ['How he became the first mummy', 'Isis found the body, but Set got hold of it again, cut it up and scattered the pieces all over Egypt. Isis and her sister Nephthys gathered them. Anubis, the jackal-headed god, bandaged them together and made the first mummy. Isis breathed life into Osiris for long enough to have a child, Horus.'],
      ['Judge of the dead', 'Osiris couldn’t come back to the living, so he became king of those who had died. Everyone who died hoped to be led before his throne, have their heart weighed and be let into his kingdom.'],
    ],
    fits: 'The death of Osiris is the most important story in Egyptian religion. It leads on to Horus’s long fight with Set for the throne. It explains kingship too: each living king was Horus, and when he died he became Osiris. In time ordinary people hoped to become an Osiris as well.',
    know: ['The fullest version we have was written by a Greek, Plutarch, in about AD 100.'],
  },
  isis: {
    family: 'Daughter of Geb and Nut, wife of Osiris, mother of Horus', kin: ['osiris', 'horus', 'set', 'nephthys'],
    text: 'Isis was the Egyptian goddess of magic and motherhood. She was the wife and sister of Osiris and the mother of Horus. Her parents were Geb, the earth, and Nut, the sky. She wears a throne on her head, which is how her name was written.',
    stories: [
      ['Searching for Osiris', 'Isis’s brother Set murdered her husband, Osiris, to take his throne. Isis searched the country for the body. In the version told by the Greek writer Plutarch she followed it all the way to Byblos, in Lebanon, where a tree had grown round it. When Set cut it into pieces she went out again in a boat made of papyrus, and found every piece but one.'],
      ['How she kept her son safe', 'As a bird, Isis beat her wings over Osiris to bring him back for long enough to have a son. She hid the baby, Horus, from Set in the marshes of the Nile delta. When a scorpion stung him, she cried out so loudly that the Sun stopped in the sky until Thoth, the god of wisdom, came to heal him.'],
      ['How she tricked Set', 'Horus and Set argued before the gods over the throne. Isis turned herself into a beautiful young woman and told Set that a stranger had stolen her son’s cattle. Set said that this was wrong, and so judged his own case against himself.'],
    ],
    fits: 'Isis holds the whole story together: without her there would be no mummy, no Horus and no rightful king. Her worship later spread all over the Roman empire, as far as London, and her last temple, at Philae, went on into the 6th century.',
    know: ['Statues of her with Horus on her knee look very like later ones of Mary and Jesus.'],
    remember: 'Isis, Osiris, and their son is Horus.',
  },
  horus: {
    family: 'Son of Isis and Osiris', kin: ['isis', 'osiris', 'set', 'hathor', 'thoth'],
    text: 'Horus was the Egyptian god of the sky and of kings, shown as a falcon or a man with a falcon’s head. He was the son of Isis and Osiris. His uncle Set had murdered his father and taken the throne.',
    stories: [
      ['His long fight for the throne', 'When Horus grew up he went before a court of the gods to claim his father’s throne. Ra, the Sun, preferred Set, who was older and stronger. So the two had contests for eighty years. They turned into hippos to see who could stay under water longest. They raced in boats of stone, and Horus won by painting a wooden one to look like stone. In the end Osiris wrote from the land of the dead to complain, and the gods gave Horus the throne.'],
      ['How he lost an eye', 'In one of the fights Set tore out Horus’s eye. Thoth, the god of wisdom, or in some versions Hathor, made it whole again. Horus gave it to his dead father to help to bring him to life. The Eye of Horus became one of the most popular lucky charms in Egypt.'],
    ],
    fits: 'Horus’s fight with Set is the second half of the story that begins with the murder of Osiris. It ends with things as they should be: the son on his father’s throne, Set in his place beside Ra, and Osiris ruling the dead. Every living king of Egypt was thought of as Horus.',
    know: ['The double crown on his head is for Upper and Lower Egypt.'],
  },
  set: {
    family: 'Son of Geb and Nut, husband of Nephthys', kin: ['osiris', 'horus', 'nephthys', 'isis', 'apep'],
    text: 'Set was the Egyptian god of storms, the desert and disorder. He was a son of Geb, the earth, and Nut, the sky, and a brother of Osiris, Isis and Nephthys, who was also his wife. He murdered Osiris to take his throne.',
    stories: [
      ['How he murdered his brother', 'Osiris was a good king and well loved. Set had a fine chest made in exactly his size, and got him to lie down in it at a party. Then he shut the lid, sealed it and threw it into the Nile. When Isis, Osiris’s wife, found the body, Set cut it up and scattered the pieces.'],
      ['The fight for the throne', 'Set was king for years. Then Osiris’s son Horus came to claim his place, and they fought for eighty years. Set tore out one of Horus’s eyes, and Horus castrated Set. In the end the gods chose Horus.'],
      ['How he protected the Sun', 'Set wasn’t only a villain. Every night, when the boat of Ra, the Sun, sailed through the underworld, he stood at the front and speared Apep, the serpent of chaos. Nobody else was strong enough. After he lost the throne, Ra took him to live with him, to be the thunder.'],
    ],
    fits: 'Set is the cause of the great story of Osiris, Isis and Horus. The Egyptians saw the world as a balance between order and disorder, and he was the part that couldn’t be done without. Late in Egypt’s history, after foreign rulers, he was hated, and his statues were smashed.',
    know: ['Nobody knows what animal his head is. It has square ears and a forked tail.', 'Kings named Seti were called after him.'],
  },
  anubis: {
    family: 'Often a son of Nephthys and Osiris', kin: ['nephthys', 'osiris', 'ammit', 'maat'],
    text: 'Anubis was the Egyptian god of mummies and graves, a black jackal or a man with a jackal’s head. He looked after the dead on their way to the next world. He is often called a son of Nephthys and Osiris.',
    stories: [
      ['How he made the first mummy', 'When Set had murdered his brother Osiris and cut him up, Osiris’s wife Isis and her sister Nephthys brought the pieces to Anubis. He put them together, washed them, and wrapped them in linen. That was the first mummy. Priests who made mummies later were doing what Anubis had done.'],
      ['Who his parents were', 'As the Greek writer Plutarch told it, Nephthys was married to Set, but had a child with Osiris. She was afraid of Set and left the baby in the desert. Isis found him with the help of dogs and brought him up, though he was her husband’s son by her sister. He became her guard.'],
      ['Weighing the heart', 'Anubis led each dead person into the hall of judgement. Anubis put their heart on one side of a pair of scales and the feather of Maat, or truth, on the other, and checked the balance. If they matched, the person went on to meet Osiris. If not, the monster Ammit ate the heart.'],
    ],
    fits: 'Anubis had been the chief god of the dead before Osiris was. When Osiris took that place, Anubis was given a new part in his story, as the one who made his mummy and guards his kingdom.',
    know: ['Jackals were seen around graves, which may be why he has the head of one.'],
  },
  thoth: {
    family: 'Born from Ra, or from Set’s head', kin: ['maat', 'horus', 'nut'],
    text: 'Thoth was the Egyptian god of writing, wisdom and the Moon. He is shown as a man with the head of an ibis, a bird with a curved beak, or as a baboon. He kept the records of the gods, and settled their quarrels.',
    stories: [
      ['How he added five days to the year', 'Ra, the Sun, was told that the sky goddess, Nut, would have a child who would replace him. He said that she couldn’t give birth on any day of the year, which then had 360. Thoth played a board game against the Moon and won a little of its light each time, until he had enough for five more days. On them Nut had her children, among them Osiris, Set, Isis and Nephthys.'],
      ['Healer and judge', 'When Set tore out the eye of his nephew Horus in their fight for the throne, Thoth put it back together. He kept the peace in the long court case between them.'],
      ['His work judging the dead', 'In the hall of the dead, Thoth stands beside the scales where each heart is weighed against the feather of truth, and writes down the result.'],
    ],
    fits: 'Thoth isn’t the hero of the great Egyptian stories, but few of them could happen without him. He makes it possible for Osiris and the others to be born, helps Isis with her magic, and sees that justice is done at the end.',
    know: ['Millions of mummies of ibises were left for him.', 'The Greeks matched him with Hermes.'],
  },
  amun: {
    family: 'Husband of Mut, father of Khonsu', kin: ['ra', 'aten'],
    text: 'Amun was the king of the Egyptian gods when Egypt was at its most powerful. His name means the hidden one. He is shown as a man in a crown with two tall feathers. His wife was Mut, and their son was Khonsu, a god of the Moon.',
    stories: [
      ['How a local god became king', 'At first Amun was a small god of the town of Thebes, in the south. In about 1550 BC princes from Thebes drove out foreign rulers, the Hyksos, and united Egypt. They thanked Amun, and every victory made him richer. He was joined with the Sun god, as Amun-Ra.'],
      ['The queen who said he was her father', 'Queen Hatshepsut, one of the few women to rule as king, had a story carved on her temple to show that she had the right to. In it, Amun came to her mother in the shape of her husband, and told her that their daughter would rule Egypt.'],
      ['The king who banned him', 'In about 1350 BC King Akhenaten had Amun’s name cut off walls all over the country, and worshipped only the Aten, the Sun’s disc. After he died the old gods came back. The boy king Tutankhaten changed his name to Tutankhamun, the living image of Amun.'],
    ],
    fits: 'Amun has few myths, because he’s meant to be a mystery. His story is part of Egypt’s history: he rose with Thebes, and his priests in the end were nearly as strong as the kings. His temple at Karnak is one of the largest anywhere.',
    know: ['Alexander the Great was told in the desert that he was Amun’s son.'],
  },
  ptah: {
    family: 'Husband of Sekhmet', kin: ['sekhmet'],
    text: 'Ptah was the Egyptian god of craftsmen and builders, and the chief god of Memphis, the old capital. He is shown wrapped like a mummy, with a tight cap and a straight beard. His wife was the lioness Sekhmet, and their son was Nefertem, the lotus.',
    stories: [
      ['Making the world with words', 'Other cities told how the first god came out of the water. The priests of Memphis said that Ptah was there before him. He thought of each thing in his heart, then said its name, and it was there: the gods, the towns, the animals and all the crafts. The story was carved on a block of stone in about 700 BC, copied, it says, from an old scroll eaten by worms. The stone was later used as a millstone, and is now in the British Museum.'],
      ['The mice that saved Egypt', 'The Greek writer Herodotus was told that when the Assyrians came to attack Egypt, a priest of Ptah prayed for help. That night field mice ate the enemy’s bowstrings and the handles of their shields, and they fled.'],
    ],
    fits: 'Ptah’s is one of several Egyptian stories about how the world began, along with those of Atum, who rose from the waters, and Khnum, who shaped people out of clay. Nobody minded that they were different. Each city put its own god first.',
    know: ['The name of his temple, Hut-ka-Ptah, came through Greek to give us the word Egypt.', 'The Apis bull, a living animal kept at Memphis, was treated as his spirit.'],
  },
  hathor: {
    family: 'Daughter of Ra, wife or mother of Horus', kin: ['ra', 'horus', 'sekhmet'],
    text: 'Hathor was the Egyptian goddess of love, music, dancing, make-up and beer: nearly everything pleasant. She is shown as a cow, or as a woman with a cow’s horns and the Sun between them. She was called the daughter of Ra, the Sun, and the wife, or sometimes the mother, of Horus.',
    stories: [
      ['How she became a fierce lioness', 'In the story of how Ra punished people for plotting against him, it is Hathor whom he sends. She turns into the lioness Sekhmet and wades in blood, until he tricks her into drinking red beer. She wakes up as herself again, gentle and happy. At her festivals people got drunk to remember it.'],
      ['How she made the Sun laugh', 'While the gods were arguing over whether Horus or Set should be king, one of them insulted Ra, who lay on his back and sulked. Hathor danced in front of him and showed him her private parts. He laughed, got up and went back to work.'],
      ['Her yearly visit to her husband', 'Every year Hathor’s statue was taken from her temple at Dendera by boat up the Nile to Edfu, to spend two weeks with her husband, Horus.'],
    ],
    fits: 'Hathor is one of the oldest Egyptian gods, and has a place in both great groups of stories, about the Sun and about Horus. When Isis became more popular, she took over Hathor’s horns and disc, so the two can look the same.',
    know: ['Her temple at Dendera is one of the best kept in Egypt.', 'She looked after miners, far off in Sinai.'],
  },
  bastet: {
    family: 'Daughter of Ra', kin: ['sekhmet', 'ra'],
    text: 'Bastet was the Egyptian goddess of cats, the home and protection. She is shown as a cat, or a woman with a cat’s head, often holding a rattle. She was a daughter of Ra, the Sun.',
    stories: [
      ['How she changed from lioness to cat', 'In early pictures Bastet is a fierce lioness who guards the king. Over the centuries, as cats became loved in Egyptian homes, she became a gentler animal. The fierce side was left to Sekhmet. A saying went that the goddess raged like Sekhmet and was friendly like Bastet.'],
      ['Her festival at Bubastis', 'Bastet’s city was Bubastis, in the Nile delta. The Greek writer Herodotus describes her festival in the 5th century BC. People came by boat, men and women together, singing, clapping and shouting jokes at everyone on the banks. He says that 700,000 came, and that they drank more wine than in all the rest of the year.'],
    ],
    fits: 'Bastet is one of a group of daughters of the Sun, called the Eye of Ra, who go out to protect him and come home. Sekhmet, Hathor and Tefnut are others, and their stories are often told of one another. She also helps Ra against the serpent Apep: pictures show a cat cutting off its head.',
    know: ['Hundreds of thousands of cat mummies were left at her temples.'],
  },
  sekhmet: {
    family: 'Daughter of Ra, wife of Ptah', kin: ['ra', 'ptah', 'bastet', 'hathor'],
    text: 'Sekhmet was the Egyptian goddess of war, disease and healing. She has the head of a lioness, and her name means the powerful one. She was a daughter of Ra, the Sun, and the wife of Ptah, the god of craftsmen.',
    stories: [
      ['How she nearly killed everyone', 'When Ra was old, people plotted against him. He sent his daughter to punish them as Sekhmet. She killed all day, and meant to go on in the morning until nobody was left. Ra felt sorry for them. In the night he had 7,000 jars of beer mixed with red ochre and poured over the fields. At dawn she saw what looked like blood, drank it all, and was too drunk to remember what she had come for.'],
      ['Her hundreds of statues', 'King Amenhotep III had hundreds of statues of Sekhmet made in black stone, perhaps two for each day of the year, to keep her in a good mood. Many museums have one.'],
    ],
    fits: 'Sekhmet’s story tells how people were nearly destroyed, as the story of Noah’s flood does in the Bible. After it Ra leaves the earth for the sky, and the world becomes the one we know. The goddess Hathor is her gentle side, and in some versions it is Hathor who turns into her.',
    know: ['Because she could send plagues she could also stop them, so her priests were doctors.'],
  },
  sobek: {
    family: 'Son of Neith',
    text: 'Sobek was the Egyptian god of crocodiles, of the Nile and of the king’s strength. He is shown as a crocodile, or a man with a crocodile’s head. His mother was Neith, an old goddess of war and weaving.',
    stories: [
      ['How he fished Horus’s hands out of the river', 'In the long quarrel between Horus and Set over the throne, Isis once cut off the hands of her son Horus, because Set had made them unclean, and threw them in the river. Ra called for Sobek to fetch them. They kept slipping through his fingers, until he invented the fish trap and caught them in that.'],
      ['How he helped Osiris', 'When Osiris had been cut up and thrown into the Nile, Sobek was said in some places to have carried him to the shore on his back.'],
      ['The crocodiles kept in his honour', 'At Sobek’s city in the Fayum, which the Greeks called Crocodilopolis, priests kept a live crocodile as the god. It had gold in its ears and bracelets on its feet, and visitors fed it cakes, meat and wine. When it died it was made into a mummy.'],
    ],
    fits: 'Sobek is a helper in the stories of Osiris and Horus, but he was feared as well. People who lived beside crocodiles did well to be polite to them. At Kom Ombo he shares a double temple with Horus, one half for each.',
  },
  nephthys: {
    family: 'Daughter of Geb and Nut, wife of Set', kin: ['isis', 'osiris', 'set', 'anubis'],
    text: 'Nephthys was an Egyptian goddess who protected the dead. She was the youngest child of Geb, the earth, and Nut, the sky. Her sister was Isis, and her brothers were Osiris and Set, who was also her husband.',
    stories: [
      ['How she helped Isis', 'When Set murdered Osiris, Nephthys left her husband and went to help Isis. The two of them turned into kites, birds with a sad cry, and flew over the country looking for the pieces of the body. They sat at his head and feet and mourned for him. Their song was sung at funerals.'],
      ['Her son Anubis', 'As the Greek writer Plutarch told it Nephthys had once made Osiris think that she was Isis, and the god Anubis was their child. She was so afraid of Set that she left the baby in the wild, and Isis brought him up.'],
    ],
    fits: 'Nephthys makes up the set of four brothers and sisters at the heart of Egyptian myth: Osiris and Isis on one side, Set and Nephthys on the other. She has hardly a story apart from theirs. She stands for the edge of things, dusk and death, where Isis stands for life.',
    know: ['She and Isis are often shown at either end of a coffin, with their wings out.'],
  },
  nun: {
    family: 'None: he was there first', kin: ['atum'],
    text: 'Nun was the endless dark water that was there before anything else in Egyptian myth. He is more a place than a person, but is sometimes shown as a man standing in the water, lifting the boat of the Sun.',
    stories: [
      ['How the world began in his water', 'In the beginning there was only Nun: deep, dark and still. Then a hill of earth rose out of the water, as mud does when the Nile flood goes down. Atum, the first god, appeared on it and began to make the others.'],
      ['His advice to the Sun', 'Nun was the oldest of all, so Ra, the Sun, called him father. When people plotted against Ra, he asked Nun what to do, and Nun told him to send his daughter to punish them.'],
    ],
    fits: 'The Egyptian story of the world begins with Nun, and he never goes away. His water is still all round the sky and under the ground. The Sun is washed in it every night, and wells and the Nile come up from it. At the end of time, one text says, everything will sink back into it, except Atum and Osiris.',
    know: ['Every Nile flood looked like the start of the world again.', 'Temples had a lake that stood for him.'],
    remember: 'Don’t mix him up with Nut, the sky.',
  },
  atum: {
    family: 'Father of Shu and Tefnut', kin: ['nun', 'shu', 'tefnut', 'ra', 'khepri'],
    text: 'Atum was the first of the gods in the story told at Heliopolis, the city of the Sun. He made himself, and then began the world. He is shown as a man in the double crown of Egypt, and is the Sun in the evening, old and ready to set.',
    stories: [
      ['How he made the first gods', 'There was only dark water, Nun. Atum rose out of it on the first hill. He was alone, so he made two children from his own body, by sneezing and spitting, or by using his hand: Shu, the air, and Tefnut, wetness.'],
      ['How people were made from his tears', 'Shu and Tefnut went off into the dark water and were lost. Atum sent out his eye to look for them. When it brought them back he wept for joy, and his tears became people.'],
    ],
    fits: 'Atum is at the top of the Egyptian gods’ family tree. Shu and Tefnut had Geb, the earth, and Nut, the sky. Their children were Osiris, Isis, Set and Nephthys. The nine of them are called the Ennead, and nearly every great Egyptian story is about them. He was so close to Ra that the two were often one god, Ra-Atum.',
    know: ['He was the evening Sun, with Khepri for the morning and Ra for noon.'],
  },
  shu: {
    family: 'Son of Atum, father of Geb and Nut', kin: ['tefnut', 'geb', 'nut', 'atum'],
    text: 'Shu was the Egyptian god of air and sunlight. He was a child of Atum, the first god. Tefnut was his sister and wife, and Geb, the earth, and Nut, the sky, were their children.',
    stories: [
      ['How he holds up the sky', 'Geb and Nut loved each other so much that they lay pressed together, and there was no room for anything between them. Shu stood on Geb and lifted Nut up over his head. He has to stay there for ever, or everything will fall in. It’s one of the most common pictures in Egypt: the sky bending over, the earth lying down and the air in between.'],
      ['How he fetched his sister home', 'Tefnut once quarrelled with their father, the Sun, and went off to Nubia as a wild lioness. Shu was sent with Thoth, the god of wisdom, to bring her home.'],
    ],
    fits: 'Shu makes the world a place where people can live. He is the second step in the Egyptian story of how it began: first Atum alone, then air and wetness, then earth and sky, then Osiris and the others. In some lists he followed his father as king of Egypt.',
    remember: 'Shu is like a whoosh of air.',
  },
  tefnut: {
    family: 'Daughter of Atum, wife of Shu', kin: ['shu', 'atum', 'geb', 'nut'],
    text: 'Tefnut was the Egyptian goddess of wetness, such as rain and dew. She is shown with the head of a lioness. She was a child of Atum, the first god, and the wife and twin sister of Shu, the air. Geb, the earth, and Nut, the sky, were their children.',
    stories: [
      ['How she was lost as a child', 'Soon after they were born, Tefnut and Shu wandered off into the endless water that was there before the world. Their father sent out his eye to find them, and wept for joy when it did. People were made from his tears.'],
      ['How she left Egypt, and came back', 'Later Tefnut quarrelled with her father, the Sun, and went off to Nubia, in the south, as an angry lioness. Without her Egypt dried up. Thoth, the god of wisdom, went after her disguised as a baboon. He told her stories and reminded her of home until she calmed down and came back, and there was music and dancing all along the river.'],
    ],
    fits: 'Tefnut and Shu were the first couple, and everyone in the family of gods after them comes from their children. The story of the angry goddess who goes away is told of Hathor and Sekhmet too. It explains the dry season, and the flood that ends it.',
  },
  geb: {
    family: 'Son of Shu and Tefnut, husband of Nut', kin: ['nut', 'shu', 'osiris', 'isis', 'set', 'nephthys'],
    text: 'Geb was the Egyptian god of the earth. He is shown lying on his side with plants growing on him, sometimes with a goose on his head. He was the son of Shu, the air, and Tefnut, wetness. His wife was his sister Nut, the sky.',
    stories: [
      ['Kept from his wife', 'Geb and Nut were locked in each other’s arms, and nothing could live between them. Their father Shu lifted Nut up and has stood between them ever since. Mountains are Geb’s knees and elbows as he tries to reach her.'],
      ['How he chose the next king', 'Geb was king of the earth, then gave the throne to his eldest son, Osiris. When Osiris was murdered by his brother Set, Geb had to judge between Set and Osiris’s son Horus. At first he gave each of them half of Egypt. Then he thought better of it and gave it all to Horus, because he was the son of the eldest.'],
    ],
    fits: 'Geb and Nut are in the middle of the gods’ family tree, between the gods who are parts of nature and the ones who have adventures. The throne of Egypt was called the throne of Geb.',
    know: ['Earthquakes were his laughter.', 'In Egypt the earth is a god and the sky a goddess, the other way round from most places.'],
  },
  nut: {
    family: 'Daughter of Shu and Tefnut, wife of Geb', kin: ['geb', 'shu', 'osiris', 'isis', 'set', 'nephthys', 'ra'],
    text: 'Nut was the Egyptian goddess of the sky. She is shown as a woman covered in stars, bending over the earth on her hands and feet. She was the daughter of Shu, the air, and Tefnut, wetness. Geb, the earth, was her brother and husband.',
    stories: [
      ['How she makes day and night', 'Every evening Nut swallowed the Sun. All night it went through her body, and every morning she gave birth to it again. She did the same with the stars, the other way about.'],
      ['How she had her children', 'Ra, the Sun, had been warned that a child of Nut’s would take his place. He ordered that she couldn’t give birth on any day of the year. Thoth, the god of wisdom, won five extra days from the Moon at a board game. On them she had Osiris, an older Horus, Set, Isis and Nephthys, one a day.'],
      ['Why she is painted inside coffins', 'Nut’s picture is inside the lids of many coffins, so that the dead person lies in her arms. She takes them in like the Sun and will give birth to them again.'],
    ],
    fits: 'Nut’s children are the main characters of the best-known Egyptian story: Set murders Osiris, and Isis and Nephthys bring him back. She is also there each day in the story of Ra, whose boat sails along her body.',
    remember: 'Nut is up at night.',
  },
  aten: {
    family: 'None', kin: ['ra', 'amun'],
    text: 'The Aten was the disc of the Sun itself. For less than twenty years, in about 1350 BC, it was the only god that Egypt’s king would worship. It has no human shape: it’s a circle with rays that end in little hands.',
    stories: [
      ['The king who worshipped only the Aten', 'King Amenhotep IV changed his name to Akhenaten, which means something like useful to the Aten. He closed the temples of Amun, king of the gods, had his name cut off the walls, and built a new capital in the desert at Amarna. Only he and his wife Nefertiti could speak to the god, and everybody else had to worship through them. A hymn from the time praises the Aten for making chicks in the egg and fish in the river.'],
      ['How Egypt went back to the old gods', 'After Akhenaten’s death the new city was left empty. Tutankhaten, a boy of about nine who was probably his son, moved back, opened the old temples and became Tutankhamun. Later kings pulled down Akhenaten’s buildings and left his name out of the lists.'],
    ],
    fits: 'The Aten isn’t in the myths. It was a break from them: this religion had no Osiris, king of the dead, and no boat carrying the Sun past a serpent each night. The old stories came straight back afterwards.',
    know: ['Some say that it was the first belief in only one god.'],
  },
  maat: {
    family: 'Daughter of Ra', kin: ['thoth', 'anubis', 'ammit', 'ra'],
    text: 'Maat was the Egyptian goddess of truth, justice and the right order of things. She is shown as a woman with an ostrich feather on her head. She was a daughter of Ra, the Sun. The same word meant truth itself.',
    stories: [
      ['How her feather was used to judge the dead', 'After death each person came into a hall with 42 judges, and swore to each of them that they hadn’t done a certain wrong: “I have not stolen. I have not told lies.” Then their heart was put on the scales against Maat’s feather. Anubis, the jackal-headed god, checked the balance, and Thoth wrote it down. If the heart was as light as the feather, they went on to Osiris, king of the dead, and lived for ever. If it was heavy with bad deeds, the monster Ammit ate it, and that was the end of them.'],
    ],
    fits: 'Maat came into being at the same time as the world, and stands at the front of the Sun’s boat to keep it on course. She is the opposite of Apep, the serpent of chaos. The king’s first duty was to keep Maat, so in temples he holds out a little figure of her to the gods to show that he has ruled well.',
    know: ['The chief judge of Egypt wore her picture round his neck.'],
    remember: 'The heart had to be as light as a feather.',
  },
  khepri: {
    family: 'A form of Ra', kin: ['ra', 'atum'],
    text: 'Khepri was the Egyptian god of the Sun in the morning. He is shown as a scarab beetle, or as a man with a beetle for a head. He is a form of Ra, the Sun.',
    stories: [
      ['Why he is a beetle', 'The Egyptians watched scarab beetles roll balls of dung along the ground, and thought of something pushing the Sun up over the edge of the world. Young beetles came out of the ball as if from nothing. So the beetle stood for something that makes itself, and his name comes from the word for coming into being.'],
      ['How the Sun is reborn as Khepri', 'At sunset Ra goes into the underworld as an old man. All night his boat has to get past the serpent Apep. In the last hour he is pulled through the body of a giant snake, from the tail to the mouth, and comes out young again, as Khepri.'],
    ],
    fits: 'Khepri is the first of the Sun’s three shapes: Khepri at dawn, Ra at noon and Atum in the evening. Each morning is a small copy of the first one, when the Sun rose from the water and the world began.',
    know: ['Stone scarabs were laid on the hearts of mummies, with a spell that told the heart not to speak against its owner.'],
  },
  khnum: {
    family: 'God of the first rapids on the Nile', kin: ['hapi'],
    text: 'Khnum was an Egyptian god with the head of a ram. He was the potter who made people out of clay, and the guardian of the source of the Nile flood. He lived at Elephantine, an island by the river’s first rapids, on the southern border.',
    stories: [
      ['How he made people from clay', 'Khnum shaped each child on his potter’s wheel out of mud from the Nile, along with its ka, or spirit, which looked just the same. Then he put them in the mother. A temple picture shows him making Queen Hatshepsut like this. In one version he grew tired of the work, so he broke the wheel and put a piece of it inside every woman.'],
      ['How he ended a famine', 'An inscription on a rock near Elephantine says that in the time of King Djoser, who built the first pyramid, the Nile hadn’t flooded for seven years, and people were starving. The king dreamed that Khnum came to him and promised to let the water out. He gave the god’s temple the land all around.'],
    ],
    fits: 'Egypt had several stories of how the world and its people were made. In others people come from the tears of Atum, the first god, or the god Ptah makes everything by speaking. The seven years were carved on the rock some 2,500 years after Djoser. The priests of Khnum probably wanted to show that the land was theirs.',
    know: ['His temple at Esna still has its colours.'],
  },
  hapi: {
    family: 'Lived in a cave near the first rapids', kin: ['khnum'],
    text: 'Hapi was the Egyptian god of the Nile’s yearly flood. He is shown as a fat man with blue or green skin and a woman’s breasts, because he feeds everyone, with water plants on his head.',
    stories: [
      ['How he fed Egypt', 'Each summer the river rose, covered the fields and went down again, leaving fresh black mud to grow corn in. The Egyptians called it the arrival of Hapi. They thought that he lived in a cave near the first rapids, with Khnum, the ram-headed god, who let the water out. Offerings and little figures were thrown into the river so that he would come. Too little meant hunger, and too much washed away the villages. A hymn says that when he is slow, everyone is poor, and when he rises the whole land shouts for joy.'],
      ['Why he is carved on kings’ thrones', 'On the thrones of kings two Hapis are often carved, one for the north and one for the south, tying their plants together in a knot. It stands for the two halves of Egypt made one by the river.'],
    ],
    fits: 'Hapi isn’t in the great family stories, but without him there would have been no Egypt to tell them. Other people explained the flood through those stories. Some said that it was the tears of the goddess Isis for her murdered husband Osiris. Others said that it came when Tefnut, the goddess of wetness, came home after leaving Egypt in anger.',
    know: ['The Aswan High Dam ended the flood in the 1960s.'],
    remember: 'He’s happy, fat and full of food.',
  },
  taweret: {
    family: 'Sometimes called Set’s wife', kin: ['bes', 'set'],
    text: 'Taweret was the Egyptian goddess who protected mothers and babies. She is a hippo standing up, with a lion’s paws and a crocodile’s back. Her name means the great one.',
    stories: [
      ['Why she looks so fierce', 'A female hippo will fight anything to protect her young, and childbirth was dangerous. So a hippo with her teeth showing was put on beds, headrests, jars and charms to keep evil away from the mother.'],
      ['Why she left the god Set', 'Male hippos were animals of Set, who had murdered his brother Osiris and was fighting Osiris’s son Horus for the throne. As the Greek writer Plutarch told it Taweret was Set’s partner and left him to join Horus. A snake chased after her, and Horus’s men cut it to pieces.'],
      ['Her place in the stars', 'On the ceilings of royal tombs a hippo goddess like her holds the northern stars on a chain. They are the leg of Set, and she keeps it tied up so that he can’t get down to the underworld and harm Osiris.'],
    ],
    fits: 'Taweret belonged to ordinary homes, not great temples, like her partner in looking after families, the dwarf Bes. But she has a small part in the great story of Horus and Set too, on the side of Horus.',
    know: ['People carried charms of her, even as far away as Crete.'],
  },
  bes: {
    family: 'Probably from the south, or from the home', kin: ['taweret'],
    text: 'Bes was the Egyptian god who protected homes, children and sleep. He is a dwarf with a beard, a lion’s ears and mane, and his tongue out. Other gods are drawn from the side, and he looks straight at you.',
    stories: [
      ['How he scared away evil', 'Bes danced, banged a drum and shook a rattle to scare away evil spirits and snakes. If a baby laughed for no reason, people said that Bes was pulling faces at it. His face was put on beds, mirrors, make-up pots and jars for milk. Dancers had him tattooed on their legs.'],
      ['How people asked him for good dreams', 'People who slept badly drew Bes on their left hand in ink and wrapped it in a black cloth that was sacred to Isis. Then they went to bed without speaking.'],
    ],
    fits: 'Bes has no place in the stories of the great gods, except that he guards the birth of Horus and of the Sun each morning. He shows the other side of Egyptian religion, the one that people lived with at home. He outlasted most of the others: Roman soldiers carried him, and Phoenicians took him as far as Ibiza, which may be named after him.',
  },
  ammit: {
    family: 'A demon more than a goddess', kin: ['anubis', 'maat', 'thoth', 'osiris'],
    text: 'Ammit was a monster who ate the hearts of people who had lived badly. She has the head of a crocodile, the front of a lion or leopard and the back of a hippo. Her name means the eater of the dead. She is a demon more than a goddess, and nobody worshipped her.',
    stories: [
      ['How she ate the hearts of the wicked', 'When someone died, Anubis, the jackal-headed god, led them into the hall of judgement. Their heart was put on the scales against the feather of Maat, or truth. Ammit crouched beside it with her eyes on the heart, while Thoth, the god of writing, stood ready with his pen. If the heart was too heavy, she ate it. The person had no second life and wasn’t sent to be punished: they simply stopped.'],
      ['How people tried to get past her', 'People were buried with the Book of the Dead, a roll of spells for the journey. It had the right answers for the judges, and a spell to stop the heart from giving its owner away. In the pictures Ammit always goes hungry, because nobody paid for a scroll in which they failed.'],
    ],
    fits: 'Ammit is at the point where the story of each Egyptian joins that of the gods. Those who got past her were taken by Horus to his father, Osiris, the king of the dead, who had been through death himself.',
    know: ['She was made of the three most dangerous animals that the Egyptians knew.'],
  },
  apep: {
    family: 'None: he was always there', kin: ['ra', 'set'],
    text: 'Apep was a giant serpent, the enemy of Ra, the Sun, and of everything that is right and in order. The Greeks called him Apophis. Nobody worshipped him.',
    stories: [
      ['How he attacks the Sun every night', 'Each night Ra’s boat sailed through the underworld, and Apep lay in wait. He drank the river so that the boat would run aground, or put its crew to sleep with his stare. Set, the god of storms, was the only one who could stand against him, and speared him from the front of the boat. Isis used her magic, and others tied him up and cut him to pieces. By the next night he was whole again. Stormy weather, or an eclipse, meant that he had nearly won.'],
      ['How priests helped to fight him', 'Priests did their part in the temples. They made snakes of wax or drew them on papyrus, then spat on them, trod on them with the left foot, stabbed them and burned them. The instructions are in a scroll called the Book of Overthrowing Apep.'],
    ],
    fits: 'Apep is the opposite of Maat, truth and order. He wasn’t made with the world but was left over from the darkness before it. Greek and Norse myths have one great battle at the beginning or the end. For the Egyptians it had to be won again every night.',
    know: ['The asteroid Apophis, which passes close to the Earth in 2029, has his Greek name.'],
  },
};
