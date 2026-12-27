// The Greek Gods learning page: what to say about each god in the quiz (quizzes/greek-gods/data.js), by id.
//
//   of        what they were god of
//   roman     their Roman name, if they had a well-known one
//   parents   what the page says about them. `from` has the ids of those in the quiz, for the lines in the family tree
//   text      a short summary, in our own words
//   stories   the stories: [title, text] for each. Say who everyone is: people read these one at a time
//   fits      where that comes in the wider story
//   know      a fact or two worth knowing, if there’s more to say
//
// Greek myths come in many versions. These follow Hesiod's Theogony and Homer where they can, and say so where there's
// another well-known one. ROWS is the family tree. Parents always go in a row above their children. After a change: npm run check-learn

export const ROWS = [
  { title: 'The first beings', ids: ['chaos'] },
  { title: 'The first beings', ids: ['gaia', 'nyx', 'tartarus'] },
  { title: 'Uranus and the children of Night', ids: ['uranus', 'hypnos', 'thanatos', 'nemesis'] },
  { title: 'The Titans', ids: ['cronus', 'rhea', 'themis', 'mnemosyne', 'hyperion', 'oceanus'] },
  { title: 'Children and grandchildren of Titans', ids: ['prometheus', 'atlas', 'helios', 'selene', 'eos'] },
  { title: 'Children and grandchildren of Titans', ids: ['hecate', 'nike', 'iris', 'tyche'] },
  { title: 'Zeus, his brothers and his sisters', ids: ['hestia', 'poseidon', 'hades', 'demeter', 'zeus', 'hera'] },
  { title: 'The younger gods', ids: ['aphrodite', 'persephone', 'athena', 'artemis', 'hebe'] },
  { title: 'The younger gods', ids: ['dionysus', 'hermes', 'apollo', 'hephaestus', 'ares'] },
  { title: 'The younger gods', ids: ['pan', 'asclepius', 'eros', 'morpheus'] },
];

export const GODS = {
  zeus: {
    of: 'The sky, thunder, law and order', roman: 'Jupiter', parents: 'Cronus and Rhea', from: ['cronus', 'rhea'],
    text: 'Zeus is the king of the Greek gods and the ruler of the sky. He is the youngest son of the Titans Cronus and Rhea, the husband of Hera, and the father of many of the other gods and heroes.',
    stories: [
      ['How he was hidden as a baby', 'Zeus’s father, Cronus, had been told that one of his children would overthrow him, so he swallowed each of them at birth. When Zeus was born, his mother Rhea hid him in a cave on Crete and gave Cronus a stone wrapped in baby clothes instead. Zeus grew up in secret, came back and made Cronus bring up his five brothers and sisters, alive and fully grown.'],
      ['The war with the Titans', 'Zeus and his brothers and sisters fought Cronus and the other Titans for ten years. They won with the help of the one-eyed Cyclopes, who made Zeus his thunderbolt. The beaten Titans were locked in Tartarus, the pit below the underworld. Zeus and his two brothers then drew lots: Zeus got the sky, Poseidon the sea and Hades the underworld.'],
      ['His many affairs', 'Zeus was married to his sister Hera, but was always chasing others, often in disguise. He came to Leda, Queen of Sparta, as a swan, to the princess Europa as a white bull, and to Danaë, who was locked in a bronze room, as a shower of gold. The children of these affairs include Helen of Troy, King Minos of Crete and the hero Perseus.'],
    ],
    fits: 'Zeus is the turning point of Greek mythology. Before him the world was ruled by Uranus, the sky, and then by Cronus, king of the Titans, and each was overthrown by his own son. After that nobody overthrows him, and nearly every later story, from Heracles to the Trojan War, happens under his rule.',
    know: ['His statue at Olympia was one of the seven wonders of the ancient world, and the Olympic Games were held there in his honour.'],
  },
  hera: {
    of: 'Marriage, women and the family', roman: 'Juno', parents: 'Cronus and Rhea', from: ['cronus', 'rhea'],
    text: 'Hera is the queen of the gods, and the goddess of marriage. She is both the wife and the sister of Zeus. In most stories she is taking revenge on the women Zeus loved, or on their children.',
    stories: [
      ['Why she hated Heracles', 'Heracles was the son of Zeus and a mortal woman, Alcmene, so Hera hated him from birth. She sent two snakes to kill him in his cradle, but the baby strangled them. When he was grown she sent him mad, and he killed his own children. To make up for it he had to do his famous twelve labours.'],
      ['Io and the peacock’s eyes', 'Zeus fell for Io, one of Hera’s own priestesses, and turned her into a white cow to hide her. Hera wasn’t fooled. She set Argus, a giant with a hundred eyes, to guard the cow. Zeus sent Hermes to kill him, and Hera put Argus’s eyes on the tail of her favourite bird, the peacock.'],
      ['The golden apple', 'Hera, Athena and Aphrodite all claimed a golden apple marked “for the fairest”. Paris, a prince of Troy, was asked to judge. Hera offered him power over kingdoms, but he gave the apple to Aphrodite. Hera never forgave him, and backed the Greeks against Troy all through the war.'],
    ],
    fits: 'Hera’s father, Cronus, king of the Titans, swallowed her and four of her brothers and sisters. Her youngest brother, Zeus, freed them. Once Zeus is king, her anger drives many of the great stories: the labours of Heracles, the wanderings of Io and the fall of Troy.',
  },
  poseidon: {
    of: 'The sea, earthquakes and horses', roman: 'Neptune', parents: 'Cronus and Rhea', from: ['cronus', 'rhea'],
    text: 'Poseidon is the god of the sea, of earthquakes and of horses. He is a brother of Zeus and Hades. Sailors prayed to him for calm water, and people blamed him when the ground shook.',
    stories: [
      ['The contest for Athens', 'Poseidon and his niece Athena both wanted to be the patron of the same city. Each offered it a gift. Poseidon struck the rock of the Acropolis with his trident and a spring came out, but the water was salty. Athena planted the first olive tree. Hers was judged the better gift, and the city was named Athens.'],
      ['Why Odysseus took ten years to get home', 'On the way back from Troy, the Greek hero Odysseus was trapped by the Cyclops Polyphemus, and blinded him to escape. Polyphemus was Poseidon’s son. He prayed to his father for revenge, and Poseidon sent storms that kept Odysseus from his home, Ithaca, for years.'],
      ['How he caused the Minotaur', 'King Minos of Crete asked Poseidon for a sign that he should rule, and Poseidon sent a white bull out of the sea. Minos was meant to sacrifice it, but kept it. As a punishment, Poseidon made the king’s wife, Pasiphaë, fall in love with the bull. Their child was the Minotaur.'],
    ],
    fits: 'Poseidon was swallowed as a baby by his father Cronus, king of the Titans, then freed by his brother Zeus. After they had beaten the Titans, Zeus, Poseidon and Hades drew lots to share out the world, and Poseidon got the sea. His grudges shape the Odyssey, the poem about Odysseus’s journey home from the Trojan War, and his bull begins the story of Theseus and the Minotaur.',
  },
  demeter: {
    of: 'The harvest, grain and fertile earth', roman: 'Ceres', parents: 'Cronus and Rhea', from: ['cronus', 'rhea'],
    text: 'Demeter is the goddess of the harvest, who makes crops grow. She is a sister of Zeus, and the mother of Persephone. Her great story explains why there is winter.',
    stories: [
      ['The search for Persephone', 'Hades, king of the underworld and Demeter’s own brother, carried off her daughter Persephone to be his queen. Demeter searched the earth for nine days with burning torches. Helios, the Sun, who sees everything, told her what had happened, and that Zeus had agreed to it.'],
      ['Why there is winter', 'In her grief Demeter let nothing grow, and people began to starve. Zeus gave in and sent Hermes to fetch Persephone. But she had eaten pomegranate seeds in the underworld, so she had to go back for part of every year. While she is below, Demeter mourns and the fields are bare. When she returns, it is spring.'],
      ['The baby prince at Eleusis', 'While she was searching, Demeter disguised herself as an old woman and nursed a baby prince at Eleusis, near Athens. Each night she put him in the fire to burn away his mortal part. His mother saw and screamed, and the spell was broken. Demeter showed who she was, and had a temple built there.'],
    ],
    fits: 'Demeter was a daughter of Cronus, the king of the Titans, so she belongs to the same generation as Zeus. Her story comes after the gods have shared out the world, and shows what happens when one brother’s kingdom, the underworld, takes from another’s.',
    know: ['Secret rites called the Eleusinian Mysteries were held for her and Persephone at Eleusis for well over a thousand years.'],
  },
  athena: {
    of: 'Wisdom, crafts and strategy in war', roman: 'Minerva', parents: 'Zeus and Metis', from: ['zeus'],
    text: 'Athena is the goddess of wisdom, crafts and clever fighting. She is a daughter of Zeus, and his favourite. She gave her name to Athens, and helps more heroes than any other god.',
    stories: [
      ['Born from her father’s head', 'Zeus’s first wife was Metis, whose name means cunning. He was warned that she would have a son stronger than he was, so he swallowed her while she was expecting. Later he had a terrible headache. Hephaestus, the blacksmith god, split his head open with an axe, and Athena stepped out, fully grown and in armour.'],
      ['Arachne the weaver', 'Arachne, an ordinary girl from Lydia, boasted that she could weave better than Athena, who had invented weaving. They held a contest. Arachne’s cloth was perfect, but it showed the gods behaving badly. Athena tore it up in a rage, then turned Arachne into a spider, to weave for ever.'],
      ['How she helped heroes', 'Athena lent Perseus the polished shield he used to kill the Gorgon Medusa, and set Medusa’s head on her own shield afterwards. She helped Heracles with his labours. In the Odyssey, the poem about Odysseus’s journey home from the Trojan War, she is always beside Odysseus, whose cleverness she likes, and she persuades Zeus to let him go home.'],
    ],
    fits: 'Athena is one of the first of Zeus’s children, the generation after the war with the Titans. When Paris, a prince of Troy, was asked to choose the fairest goddess, he chose Aphrodite and not Athena, so in the Trojan War she fights for the Greeks. After the war she guides the Greek hero Odysseus home.',
    know: ['The Parthenon in Athens was her temple. Its name means the place of the maiden.'],
  },
  apollo: {
    of: 'Music, poetry, healing, prophecy and light', roman: 'Apollo, the same', parents: 'Zeus and Leto', from: ['zeus'],
    text: 'Apollo is the god of music, poetry, healing, prophecy and light. He is the son of Zeus and Leto, a Titan’s daughter, and the twin brother of Artemis.',
    stories: [
      ['Born on a floating island', 'Hera, furious that Leto was expecting Zeus’s children, forbade any land to take her in. Only Delos, a small floating island, dared to. Artemis was born first, and in some versions helped to deliver her brother Apollo.'],
      ['How he won Delphi', 'Delphi, thought to be the centre of the world, was guarded by a huge snake called Python. Apollo killed it with his arrows and made the place his own. From then on his priestess there answered questions about the future, usually in riddles. Oedipus is one of the many whose lives she changed.'],
      ['Daphne and the laurel', 'Apollo laughed at Eros, the god of love, for playing with a bow. Eros shot him with a golden arrow so that he fell for the nymph Daphne, and shot her with a lead one so that she hated him. As he caught up with her she begged her father, a river god, for help and became a laurel tree. Apollo has worn a laurel wreath ever since.'],
      ['Cassandra’s curse', 'Apollo gave the Trojan princess Cassandra the power to see the future, hoping to win her. When she turned him down, he couldn’t take back the gift, so he made sure that no one would ever believe her.'],
    ],
    fits: 'Apollo is one of Zeus’s children, the younger Olympians. He takes the side of Troy in the Trojan War: his plague opens the Iliad, the great poem about the Trojan War, and he guides the arrow that kills Achilles. Later writers mixed him up with Helios, the Sun.',
  },
  artemis: {
    of: 'The hunt, wild animals, childbirth and, later, the Moon', roman: 'Diana', parents: 'Zeus and Leto', from: ['zeus'],
    text: 'Artemis is the goddess of the hunt, of wild animals and of childbirth, and later of the Moon. She is the daughter of Zeus and Leto, and the twin sister of Apollo. She asked her father never to make her marry, and lives in the woods with her nymphs.',
    stories: [
      ['Actaeon and his dogs', 'Actaeon, a young prince of Thebes, was out hunting when he came across Artemis bathing in a pool. She splashed him with water and he turned into a stag. His own fifty dogs didn’t know him, and tore him to pieces.'],
      ['The sacrifice of Agamemnon’s daughter', 'When the Greek army was about to sail to Troy, its leader, King Agamemnon, offended Artemis by killing a sacred deer. She held back the wind so that the ships couldn’t leave. Her price was his daughter Iphigenia. Agamemnon sent for the girl, saying that she was to marry Achilles. In some versions Artemis swaps her for a deer at the last moment and carries her away to safety.'],
      ['Niobe’s children', 'Niobe, a queen of Thebes, boasted that she had fourteen children while the twins’ mother Leto had only two. Apollo shot Niobe’s sons and Artemis her daughters. Niobe wept until she turned to stone.'],
    ],
    fits: 'Artemis is one of Zeus’s children, born just after his rule begins. The sacrifice she demands comes at the start of the Trojan War, and has a long echo: Agamemnon’s wife never forgives him, and murders him when he comes home ten years later.',
    know: ['Her temple at Ephesus, now in Turkey, was one of the seven wonders of the ancient world.'],
  },
  ares: {
    of: 'War, violence and bloodshed', roman: 'Mars', parents: 'Zeus and Hera', from: ['zeus', 'hera'],
    text: 'Ares is the god of war at its worst: the noise, the anger and the killing. He is the son of Zeus and Hera. The other gods don’t like him much, and neither did the Greeks.',
    stories: [
      ['Caught with Aphrodite', 'Ares was having an affair with Aphrodite, the goddess of love, who was married to his brother Hephaestus, the blacksmith. Helios, the Sun, saw them and told. Hephaestus made a net too fine to see and hung it over the bed. It fell on the pair, and he called all the gods in to laugh at them.'],
      ['Wounded at Troy', 'Ares fought for the Trojans in the Trojan War. Athena, who was on the Greek side, guided the spear of a mortal, Diomedes, into his stomach. Ares bellowed like ten thousand men and fled to Olympus to complain. Zeus told him that he was the most hateful of all the gods.'],
      ['Kept in a jar by giants', 'Two giant brothers, Otus and Ephialtes, once caught Ares and kept him in a bronze jar for thirteen months. He would have died there if their stepmother hadn’t told Hermes, who got him out.'],
    ],
    fits: 'Ares is one of the few children Zeus had with his wife Hera. He is the opposite of his half-sister Athena, who stands for winning by clever planning, and in the stories she always beats him. With Aphrodite he is the father of Eros. The Romans thought far more of him, as Mars.',
  },
  aphrodite: {
    of: 'Love, beauty and desire', roman: 'Venus', parents: 'Born from the sea, after Cronus threw Uranus’s severed parts into it. In Homer, the daughter of Zeus and Dione', from: ['uranus'],
    text: 'Aphrodite is the goddess of love and beauty. Even the gods can’t resist her. She is married to Hephaestus, the blacksmith god, but loves Ares, the god of war.',
    stories: [
      ['Born from the sea', 'When Cronus attacked his father Uranus, the sky, with a sickle, he threw what he had cut off into the sea. Foam gathered round it, and Aphrodite rose out of the foam and came ashore on Cyprus. The poet Homer has a simpler story, in which she is a daughter of Zeus.'],
      ['The judgement of Paris', 'At a wedding, Eris, the goddess of quarrels, threw in a golden apple marked “for the fairest”. Hera, Athena and Aphrodite all claimed it, and Zeus made Paris, a prince of Troy, decide. Aphrodite promised him the most beautiful woman in the world. He gave her the apple, and took his prize: Helen, who was already married to King Menelaus of Sparta. That began the Trojan War.'],
      ['Her love for Adonis', 'Aphrodite loved Adonis, a beautiful young hunter. He was killed by a wild boar, sent in some versions by jealous Ares. Red anemones grew where his blood fell.'],
    ],
    fits: 'By birth Aphrodite is older than Zeus, from the time when the Titans took power. But her best-known story comes much later, when her bribe to Paris starts the Trojan War. Her son by a mortal, Aeneas, survives the war and becomes the ancestor of the Romans.',
  },
  hephaestus: {
    of: 'Fire, the forge and metalwork', roman: 'Vulcan', parents: 'Zeus and Hera, or Hera alone', from: ['zeus', 'hera'],
    text: 'Hephaestus is the god of fire and metalwork, and the blacksmith of the gods. He is a son of Hera, and in most versions of Zeus. He is lame, and the only one of the gods with a disability.',
    stories: [
      ['Thrown off Olympus', 'In one story Hera threw Hephaestus out of heaven as a baby, because he was lame, and he was brought up by sea nymphs. In another Zeus threw him out for taking Hera’s side in a quarrel. He fell for a whole day and landed on the island of Lemnos.'],
      ['The trick throne he sent Hera', 'To pay his mother back, Hephaestus sent her a beautiful golden throne. As soon as she sat down, it held her fast. No one else could free her, and he refused to come. In the end Dionysus, the god of wine, got him drunk and brought him back to Olympus on a mule.'],
      ['The things he made', 'Nearly every wonderful object in the myths comes from Hephaestus’s forge: Hermes’s winged sandals, the armour of Achilles, and women of gold who could walk and talk and helped him to work. On Zeus’s orders he also shaped Pandora, the first woman, out of clay.'],
    ],
    fits: 'Hephaestus is one of the younger Olympians. He turns up at key moments in other people’s stories: he splits Zeus’s head so that Athena can be born, chains Prometheus to his rock for giving people fire, and makes the new shield that Achilles carries when he goes to kill Hector.',
  },
  hermes: {
    of: 'Messengers, travellers, trade and thieves', roman: 'Mercury', parents: 'Zeus and the nymph Maia', from: ['zeus'],
    text: 'Hermes is the messenger of the gods, and looks after travellers, traders and thieves. He is the son of Zeus and Maia, a nymph who was a daughter of Atlas. He wears winged sandals and a traveller’s hat.',
    stories: [
      ['How he stole Apollo’s cattle', 'On the day he was born, Hermes climbed out of his cradle, killed a tortoise and made the first lyre out of its shell. That evening he stole fifty cattle from his half-brother Apollo, and made them walk backwards to hide the trail. Apollo was furious, until he heard the lyre. Hermes gave it to him, and they became friends.'],
      ['How he killed the giant Argus', 'Zeus had turned the priestess Io, whom he loved, into a cow. Zeus’s wife Hera set the giant Argus, who had a hundred eyes, to guard her. Hermes sat down beside him, played his pipes and told him long stories until every eye had closed. Then he cut off his head.'],
      ['How he helped Odysseus', 'When the witch Circe had turned half of Odysseus’s crew into pigs, Hermes met Odysseus on the path and gave him a herb that protected him from her magic. Later he took the order from Zeus that made the nymph Calypso let Odysseus go home.'],
    ],
    fits: 'Hermes is one of the youngest of Zeus’s children to join the Olympians. He links the parts of the Greek world: he carries messages between gods and people, leads the souls of the dead down to Hades, and brings Persephone back up to her mother in spring.',
  },
  dionysus: {
    of: 'Wine, revelry and the theatre', roman: 'Bacchus', parents: 'Zeus and Semele, a mortal princess', from: ['zeus'],
    text: 'Dionysus is the god of wine, wild parties and the theatre. He is the son of Zeus and Semele, a mortal princess of Thebes, which makes him the only one of the great gods with a human mother.',
    stories: [
      ['Born from Zeus’s thigh', 'Hera, jealous as ever, disguised herself and told Semele to ask Zeus to show himself as he really was. Zeus had sworn to give Semele anything she asked, so he had to appear in all his lightning, and she was burned to death. Zeus saved the baby she was carrying and sewed him into his own thigh until he was ready to be born.'],
      ['The pirates he turned into dolphins', 'Pirates once kidnapped Dionysus, thinking that he was a rich young prince. Vines grew up the mast, the oars turned into snakes and the god became a lion. The pirates jumped overboard, and he turned them into dolphins.'],
      ['The king who wouldn’t worship him', 'Pentheus, King of Thebes and Dionysus’s own cousin, refused to worship him. Dionysus drove the women of the city mad and led Pentheus out to spy on them. His own mother took him for a lion and tore him apart. Euripides’s play The Bacchae tells the story.'],
    ],
    fits: 'Dionysus is the last of the great gods to reach Olympus. His mother’s father was Cadmus, who founded Thebes, so he belongs to the same family as Oedipus. He also marries Ariadne, after Theseus has left her on the island of Naxos, and gives King Midas his golden touch.',
    know: ['The great plays of Athens were put on at his festival.'],
  },
  hades: {
    of: 'The underworld and the dead', roman: 'Pluto', parents: 'Cronus and Rhea', from: ['cronus', 'rhea'],
    text: 'Hades is the king of the underworld, where the dead live. He is the eldest brother of Zeus and Poseidon. He is stern but fair, and isn’t the god of death himself: that is Thanatos. His kingdom came to be called Hades too.',
    stories: [
      ['How he got the underworld', 'After Hades, Zeus and Poseidon had beaten the Titans they drew lots for the world. Zeus got the sky, Poseidon the sea, and Hades the land of the dead. He hardly ever leaves it. His helmet, made by the Cyclopes, makes whoever wears it invisible, and Perseus borrowed it to escape from the Gorgons.'],
      ['How he took Persephone', 'Hades fell in love with his niece Persephone, the daughter of Demeter, the harvest goddess. With Zeus’s agreement he burst out of the ground in his chariot and carried her off. When he was told to give her back, he offered her a pomegranate. She ate a few of the seeds, and so has to return to him for part of every year.'],
      ['The living people who visited him', 'Few living people came to Hades’s kingdom and left. The musician Orpheus played so well that Hades let him take his dead wife Eurydice home, as long as he didn’t look back. He did, and lost her. Heracles, for his last labour, was allowed to borrow Hades’s three-headed dog, Cerberus, if he could catch him without weapons.'],
    ],
    fits: 'Hades was swallowed as a baby by his father Cronus, king of the Titans, and freed by his brother Zeus. He counts as one of the great gods, but isn’t usually listed among the twelve Olympians, because he lives below. Heroes such as Heracles, Orpheus and Odysseus all have to face his kingdom.',
  },
  hestia: {
    of: 'The hearth and the home', roman: 'Vesta', parents: 'Cronus and Rhea', from: ['cronus', 'rhea'],
    text: 'Hestia is the goddess of the hearth, the fire at the centre of every home. She is the eldest child of Cronus and Rhea, so a sister of Zeus, and the gentlest of the gods.',
    stories: [
      ['Both the eldest and the youngest', 'Cronus, her father, swallowed each of his children at birth. Hestia was the first, so she was the last to come out when Zeus made him bring them back up. That made her both the eldest and the youngest. Families gave her the first and last share of every feast for the same reason.'],
      ['Why she never married', 'Both Poseidon and Apollo wanted to marry Hestia. To stop them quarrelling she put her hand on Zeus’s head and swore that she would never marry anyone. Zeus gave her the place of honour at the centre of the house instead.'],
    ],
    fits: 'Hestia belongs to the same generation as Zeus, Hera, Poseidon, Demeter and Hades. She stays at home on Olympus, so she is in hardly any of the adventures. Lists of the twelve Olympians sometimes have her and sometimes Dionysus, and a modern retelling says that she gave up her seat to him.',
    know: ['When Greeks founded a new town, they took fire from the hearth of the old one.', 'In Rome, as Vesta, she had a sacred fire tended by the Vestal Virgins.'],
  },
  persephone: {
    of: 'Spring, and the underworld as its queen', roman: 'Proserpina', parents: 'Zeus and Demeter', from: ['zeus', 'demeter'],
    text: 'Persephone is the goddess of spring and also the queen of the underworld. She is the daughter of Zeus and Demeter, the harvest goddess, and the wife of Hades, who rules the dead.',
    stories: [
      ['How Hades carried her off', 'Persephone was picking flowers in a meadow with her friends when she reached for a beautiful narcissus. The ground opened, and Hades drove out in his chariot and took her down to be his wife. Zeus, her father, had agreed to it. Nobody had asked her or her mother.'],
      ['The pomegranate seeds', 'Persephone’s mother, Demeter, stopped every crop from growing until Zeus sent Hermes down to bring Persephone back. But anyone who eats in the underworld belongs to it, and she had eaten some pomegranate seeds. So she spends part of each year with Hades and the rest with her mother. When she comes up, spring comes with her.'],
      ['The fight over Adonis', 'Aphrodite, the goddess of love, hid the baby Adonis in a chest and gave it to Persephone to look after. Persephone opened it and wouldn’t give him back. Zeus ruled that Adonis should spend a third of the year with each of them, and a third as he liked.'],
    ],
    fits: 'Persephone’s story comes once Zeus and his brothers have shared out the world. After it she is on her throne beside Hades whenever a hero visits the dead. When the musician Orpheus comes to fetch his dead wife Eurydice, it’s Persephone who is moved by his song, and lets him try to lead her home.',
  },
  eros: {
    of: 'Love and desire', roman: 'Cupid', parents: 'Aphrodite and, usually, Ares. In Hesiod, one of the very first beings', from: ['aphrodite', 'ares'],
    text: 'Eros is the god of love and desire. His arrows make gods and people fall in love, whether they want to or not. He is usually the son of Aphrodite, the goddess of love, and Ares, the god of war. The Romans called him Cupid.',
    stories: [
      ['Eros and Psyche', 'Psyche was a mortal princess so beautiful that people began to worship her instead of Aphrodite. Aphrodite sent Eros to make her fall for a monster, but he fell in love with her himself. He visited her only in the dark, and told her never to look at him. When she lit a lamp to see, a drop of hot oil woke him, and he flew away.'],
      ['Psyche’s tasks', 'To win him back, Psyche had to do a set of impossible jobs for Aphrodite, such as sorting a mountain of seeds and bringing back a box from the underworld. She opened the box and fell into a deadly sleep. Eros woke her, and Zeus made her a goddess so that they could marry.'],
    ],
    fits: 'There are two versions of Eros. In the work of Hesiod, a poet of about 700 BC who wrote the earliest account of the gods, he is one of the first beings, there at the start with Chaos and Gaia, because nothing could be born without him. Later he becomes a mischievous boy with wings, who starts other people’s stories, such as Apollo’s chase after Daphne.',
    know: ['The story of Psyche comes from a Roman novel, The Golden Ass by Apuleius. Her name means soul.'],
  },
  nike: {
    of: 'Victory', roman: 'Victoria', parents: 'The Titan Pallas and the river goddess Styx', from: [],
    text: 'Nike is the goddess of victory, a woman with wings who flies over battlefields and games to crown the winner. Her parents are Pallas, a Titan, and Styx, the river that runs round the underworld.',
    stories: [
      ['How she came to stand beside Zeus', 'When Zeus called for help against the Titans, he promised that whoever joined him would keep their honours for ever. Styx was the first to come, and brought her four children: Nike, or victory, and Strength, Force and Rivalry. Zeus kept them beside him from then on. That is why Nike is often shown next to his throne, or standing in Athena’s hand.'],
    ],
    fits: 'Nike comes from the family of the Titans but fights against them, in the ten-year war that puts Zeus in charge. After that she has no adventures of her own. She turns up wherever somebody wins.',
    know: ['The Winged Victory of Samothrace, in the Louvre, is a statue of her.', 'The sports company is named after her, and its “swoosh” stands for her wing.'],
  },
  hecate: {
    of: 'Magic, crossroads and ghosts', roman: 'Trivia', parents: 'The Titans Perses and Asteria', from: [],
    text: 'Hecate is the goddess of magic, ghosts and crossroads. She is the daughter of two Titans, Perses and Asteria, and a cousin of Apollo and Artemis. She walks at night with torches and dogs, and is often shown with three bodies, looking down three roads at once.',
    stories: [
      ['Why Zeus let her keep her power', 'Most of the Titans lost their power when Zeus beat them. Hecate kept hers, and he gave her a share in the earth, the sea and the sky. She could give people victory, wealth or a good catch of fish, or take it away.'],
      ['How she helped to find Persephone', 'When Hades carried off Persephone, Hecate heard the girl’s cries from her cave. She went to Persephone’s mother Demeter with a torch in her hand and took her to Helios, the Sun, who had seen who did it. Afterwards Hecate became Persephone’s companion in the underworld.'],
      ['The goddess Medea prayed to', 'Medea, the princess who helped the hero Jason to win the Golden Fleece, was a priestess of Hecate. She called on her for the spells that protected Jason from fire-breathing bulls and sent the dragon to sleep.'],
    ],
    fits: 'Hecate is one of the older gods, from the generation of the Titans’ children, who carried on under Zeus. She is a helper in the stories of Persephone and of Jason rather than the heroine of her own.',
    know: ['Her Roman name, Trivia, means “of the three ways”.', 'She appears with the witches in Shakespeare’s Macbeth.'],
  },
  helios: {
    of: 'The Sun', roman: 'Sol', parents: 'The Titans Hyperion and Theia', from: ['hyperion'],
    text: 'Helios is the Sun. Every day he drives a chariot with four horses across the sky from east to west, and at night he sails back round the world in a golden cup. He is the son of the Titan Hyperion, and the brother of Selene, the Moon, and Eos, the dawn.',
    stories: [
      ['The son who drove his chariot', 'Phaethon, a boy with a human mother, wanted to prove that Helios was his father. Helios swore to give him anything he asked, and he asked to drive the chariot. He couldn’t hold the horses. They plunged so low that the earth caught fire, and Zeus had to strike the boy down with a thunderbolt.'],
      ['The god who sees everything', 'Because he sees everything from above, Helios is the one who tells. He told Demeter that Hades had taken her daughter Persephone. He also told the blacksmith god Hephaestus that his wife Aphrodite was seeing Ares.'],
      ['The cattle of the Sun', 'Helios kept sacred cattle on an island. On the way home from Troy, Odysseus’s hungry men killed and ate some of them, though they had been warned. Helios demanded revenge, and Zeus smashed the ship. Only Odysseus lived.'],
    ],
    fits: 'Helios is a grandson of Uranus and Gaia, the same generation as Zeus. He didn’t fight in the war between Zeus and the Titans, and kept his job. The witch Circe is his daughter, and Medea his granddaughter. Later writers often gave his chariot to Apollo.',
    know: ['The Colossus of Rhodes, one of the seven wonders of the ancient world, was a statue of him.'],
  },
  selene: {
    of: 'The Moon', roman: 'Luna', parents: 'The Titans Hyperion and Theia', from: ['hyperion'],
    text: 'Selene is the Moon. She drives a silver chariot across the night sky. She is the daughter of the Titan Hyperion, and the sister of Helios, the Sun, and Eos, the dawn.',
    stories: [
      ['Selene and Endymion', 'Selene fell in love with Endymion, a handsome shepherd, when she saw him asleep on a hillside. She couldn’t bear that he would grow old and die. Zeus gave him a sleep that lasts for ever, in which he never ages, and every night Selene comes down to his cave to look at him. In some versions they had fifty daughters.'],
    ],
    fits: 'Selene is one of the Titans’ children who carried on under Zeus, doing the same job every night. Over time people began to give the Moon to Artemis, just as they gave the Sun to Artemis’s twin, Apollo.',
    know: ['The element selenium is named after her, because it was found alongside tellurium, which is named after the Earth.'],
  },
  eos: {
    of: 'The dawn', roman: 'Aurora', parents: 'The Titans Hyperion and Theia', from: ['hyperion'],
    text: 'Eos is the dawn. Every morning she opens the gates of heaven so that her brother Helios, the Sun, can drive out. She is the daughter of the Titan Hyperion, and the sister of Selene, the Moon. The poet Homer calls her “rosy-fingered”.',
    stories: [
      ['Tithonus, who couldn’t die', 'Eos fell in love with Tithonus, a prince of Troy, and asked Zeus to let him live for ever. She forgot to ask that he stay young. He grew older and older, until he was only a voice, and in the end she turned him into a cicada.'],
      ['The death of Memnon', 'Eos and Tithonus had a son, Memnon, the King of Ethiopia. He brought an army to help Troy near the end of the Trojan War, and Achilles killed him. The dew is said to be the tears she still sheds for him.'],
    ],
    fits: 'Eos belongs to the older gods, the Titans’ children, who kept their work when Zeus took over. Through Tithonus, a brother of King Priam, she is tied to the royal family of Troy, so the war there costs her a son.',
    know: ['The northern lights, the aurora borealis, take her Roman name.'],
  },
  pan: {
    of: 'Shepherds, flocks and wild places', roman: 'Faunus', parents: 'Usually Hermes and a nymph', from: ['hermes'],
    text: 'Pan is the god of shepherds and wild places. He is half man and half goat, and lives in the hills of Arcadia, in southern Greece. He is usually the son of Hermes, the messenger god, and a nymph.',
    stories: [
      ['A baby with horns', 'When Pan was born with goat’s legs, horns and a beard, his nurse ran away. His father Hermes wrapped him in a hare skin and took him up to Olympus, where the gods were delighted with him, Dionysus most of all.'],
      ['How he made the first pan pipes', 'Pan chased a nymph called Syrinx, who didn’t want him. When she came to a river and couldn’t get across, she begged for help and was turned into reeds. Pan sighed over them, heard the sound his breath made, and cut them to different lengths to make his pipes.'],
      ['The contest with Apollo', 'Pan dared to say that his pipes were better than Apollo’s lyre. The judge chose Apollo, and everyone agreed except King Midas of Phrygia. Apollo gave Midas the ears of a donkey for having no taste.'],
    ],
    fits: 'Pan is one of the youngest gods, a grandson of Zeus. He never joins the family on Olympus, but follows Dionysus with the nymphs and satyrs. His sudden shout made flocks and armies run in terror, which gave us the word “panic”.',
    know: ['A story from Roman times says that a sailor heard a voice call out: “Great Pan is dead!”'],
  },
  iris: {
    of: 'The rainbow', roman: 'Iris, the same', parents: 'Thaumas, a sea god, and the ocean nymph Electra', from: [],
    text: 'Iris is the goddess of the rainbow, and a messenger of the gods, who runs between heaven and earth along it. Her father is the sea god Thaumas and her mother Electra, a nymph of the ocean.',
    stories: [
      ['Her messages in the Trojan War', 'In the Iliad, Homer’s poem about the Trojan War, it is Iris who carries Zeus’s orders. She tells the Trojans that the Greek army is coming, and sends the sea god Poseidon away from the battle. Near the end she tells old King Priam to go and ask Achilles for the body of his son Hector.'],
      ['How she saved the Harpies', 'Iris’s sisters are the Harpies, winged women who snatch food and people. When two of the Argonauts (the heroes who sailed with Jason), the sons of the North Wind, were chasing the Harpies to kill them, Iris stopped them. She promised that her sisters would leave their victim, the blind king Phineus, alone.'],
    ],
    fits: 'Iris is a cousin of the older sea gods, from outside Zeus’s family. In the Iliad she is the gods’ main messenger. In the Odyssey, the poem about Odysseus’s journey home from the Trojan War, that job has gone to Hermes, and later writers make her the servant of Hera.',
    know: ['The flower, the coloured part of the eye and the word “iridescent” are all named after her.'],
  },
  hebe: {
    of: 'Youth', roman: 'Juventas', parents: 'Zeus and Hera', from: ['zeus', 'hera'],
    text: 'Hebe is the goddess of youth. She is the daughter of Zeus and Hera, and a sister of Ares. She pours nectar, the drink of the gods, at their feasts on Olympus.',
    stories: [
      ['The wife of Heracles', 'When the hero Heracles died, he was taken up to Olympus and made a god. Hera had hated him all his life, because he was Zeus’s son by another woman. Now they made peace, and he married Hebe, Hera’s own daughter.'],
      ['Making an old man young', 'Heracles’s nephew Iolaus had helped him with his labours. Years later, as an old man, he wanted to fight the king who was hunting Heracles’s children. Hebe made him young again for a single day, and he won.'],
    ],
    fits: 'Hebe’s marriage is the happy ending of the longest hero story in Greek myth: it settles the quarrel between Heracles and Hera. Her job of pouring the drinks passed to Ganymede, a Trojan prince whom Zeus had carried off in the shape of an eagle.',
    know: ['The hebe, a garden shrub, is named after her.'],
  },
  asclepius: {
    of: 'Medicine and healing', roman: 'Aesculapius', parents: 'Apollo and Coronis, a mortal princess', from: ['apollo'],
    text: 'Asclepius is the god of medicine. He began as a human doctor, the son of the god Apollo and Coronis, a mortal princess, and was made a god after his death.',
    stories: [
      ['Saved from the fire', 'Coronis was unfaithful to Apollo while she was carrying his child, and a crow told him. She was killed for it. As she lay on her funeral fire, Apollo snatched the baby out and gave him to Chiron, the wise centaur, who brought him up and taught him medicine.'],
      ['Why Zeus killed him', 'Athena gave Asclepius blood from the Gorgon Medusa, and with it he could bring back the dead. Hades complained that his kingdom was being robbed. Zeus killed Asclepius with a thunderbolt. Apollo was so angry that he killed the Cyclopes who had made it, and was made to work as a herdsman for a year.'],
    ],
    fits: 'Asclepius is a grandson of Zeus, and comes from the age of heroes: Chiron, his teacher, also brought up Achilles and Jason. His two sons are the doctors of the Greek army in the Trojan War.',
    know: ['Sick people slept in his temples, such as the one at Epidaurus, hoping that he would cure them in a dream.', 'His staff with one snake is still the sign of medicine.', 'Two of his daughters were Hygieia, or health, and Panacea, or cure-all.'],
  },
  nemesis: {
    of: 'Payback for pride and undeserved luck', roman: 'Invidia, sometimes', parents: 'Nyx, on her own', from: ['nyx'],
    text: 'Nemesis is the goddess who punishes pride. She makes sure that nobody has more good luck than they deserve. She is a daughter of Nyx, the night.',
    stories: [
      ['Narcissus and the pool', 'Narcissus was a beautiful young man who cruelly turned away everyone who loved him, including the nymph Echo. One of them prayed that he might love someone he couldn’t have. Nemesis heard, and led him to a clear pool. He fell in love with his own reflection and wasted away beside it.'],
      ['The egg that Helen of Troy came from', 'In one early story Zeus chased Nemesis, who changed from one animal to another to get away. When she was a goose he became a swan. She laid an egg, which was given to Leda, Queen of Sparta, and Helen of Troy hatched out of it.'],
    ],
    fits: 'Nemesis comes from the dark side of the family tree: Nyx had her without a father, along with Sleep, Death and the Fates. She has few stories of her own, but the idea behind her runs through nearly all of them: people who think themselves as good as the gods are brought down.',
    know: ['Her name has come to mean an enemy you can’t beat.'],
  },
  tyche: {
    of: 'Fortune and luck', roman: 'Fortuna', parents: 'Oceanus and Tethys, or Zeus', from: ['oceanus'],
    text: 'Tyche is the goddess of luck, good and bad. She decides what happens to people and cities, without any reason. She is usually a daughter of the Titans Oceanus and Tethys, so a nymph of the ocean.',
    stories: [
      ['What her pictures mean', 'Tyche has almost no stories, because she is more an idea than a character. Her pictures tell you about her instead. She holds a horn of plenty, for the good things she gives, and a ship’s rudder, because she steers people’s lives. Sometimes she stands on a ball, because luck never keeps still.'],
      ['Why cities had their own Tyche', 'After Alexander the Great, when kingdoms rose and fell quickly, Tyche became one of the most popular gods of all. Many cities had a Tyche of their own, wearing a crown in the shape of the city’s walls. The most famous was at Antioch, now in Turkey.'],
    ],
    fits: 'Tyche is in the oldest lists of the Titans’ daughters, and is one of the girls picking flowers with Persephone when Hades takes her. She matters more in the history of the Greeks than in their myths: as belief in the old gods faded, luck took their place.',
  },
  hypnos: {
    of: 'Sleep', roman: 'Somnus', parents: 'Nyx, on her own', from: ['nyx'],
    text: 'Hypnos is the god of sleep. He is a son of Nyx, the night, and the gentle twin brother of Thanatos, or death. He lives in a dark cave with poppies at the door, and the river of forgetfulness runs through it.',
    stories: [
      ['How he sent Zeus to sleep', 'In the Trojan War, Zeus had forbidden the other gods to take part. His wife Hera wanted to help the Greeks, so she asked Hypnos to send Zeus to sleep. Hypnos was afraid, as he had done it once before and only just got away. He agreed when she promised him one of the Graces as his wife. While Zeus slept, the Greeks drove the Trojans back.'],
      ['The dead warrior he carried home', 'Sarpedon, a son of Zeus who fought for Troy, was killed by Patroclus, the friend of Achilles. Zeus sent Hypnos and Thanatos to carry the body gently home to Lycia. It’s a favourite scene on Greek vases.'],
    ],
    fits: 'Hypnos belongs to the children of Night, who are older than Zeus’s family and stand for things that nobody can escape. Morpheus, who brings dreams, is his son in the poems of the Roman writer Ovid.',
    know: ['The word hypnosis comes from him.'],
  },
  thanatos: {
    of: 'Death', roman: 'Mors', parents: 'Nyx, on her own', from: ['nyx'],
    text: 'Thanatos is death itself. He is a son of Nyx, the night, and the twin brother of Hypnos, or sleep. He comes for people when their time is up and takes them away. Hades, whom he is often mixed up with, is the king who rules them afterwards.',
    stories: [
      ['Tied up by Sisyphus', 'Zeus sent Thanatos to take Sisyphus, the crafty king of Corinth, down to the underworld. Sisyphus asked him to show how his chains worked, and locked him up in them. Nobody anywhere could die. Ares, the god of war, was so annoyed that his battles had no dead that he set Thanatos free.'],
      ['Beaten by Heracles', 'Queen Alcestis offered to die in place of her husband, Admetus. Heracles happened to be staying with them. He waited by her tomb, wrestled Thanatos when he came for her, and brought her back alive.'],
    ],
    fits: 'Thanatos is one of the children of Night, older than Zeus’s family. He is only a small part in other people’s stories. Violent death belonged to his sisters, the Keres, who hover over the battlefield at Troy.',
  },
  morpheus: {
    of: 'Dreams', roman: 'He comes from a Roman poem, by Ovid', parents: 'Somnus, the Roman Hypnos', from: ['hypnos'],
    text: 'Morpheus is the god who brings dreams. He appears in them in the shape of someone the dreamer knows, copying their walk, voice and clothes. He is a son of Sleep, whom the Greeks called Hypnos and the Romans Somnus.',
    stories: [
      ['The drowned husband', 'King Ceyx was lost in a shipwreck, but his wife Alcyone didn’t know, and prayed every day for him to come home. The goddess Juno, who is the Greek Hera, couldn’t bear to listen any longer. She had Morpheus sent to Alcyone in her sleep, as Ceyx, pale and dripping wet, to tell her that he was dead. Alcyone found his body on the shore next morning. The gods turned the two of them into kingfishers.'],
    ],
    fits: 'Morpheus is much newer than most of the Greek gods. He comes from the Metamorphoses, a Latin poem that Ovid finished in about AD 8, some 700 years after the first Greek poems about the gods. In it he is one of a thousand sons of Sleep, and his brothers play the animals and the things in dreams.',
    know: ['The painkiller morphine is named after him.'],
  },
  chaos: {
    of: 'The gap before anything existed', parents: 'None. Chaos came first', from: [],
    text: 'Chaos was the first thing of all. It wasn’t a mess, as the word means now, but a gap: a dark, yawning emptiness, before there was any earth, sky or gods.',
    stories: [
      ['How everything began', 'The poet Hesiod, who lived in about 700 BC, tells it like this. First there was Chaos. Then came Gaia, the Earth, Tartarus, the pit beneath her, and Eros, or desire, which makes things come together. Out of Chaos itself came Erebus, or darkness, and Nyx, the night. Nyx and Erebus together had their opposites: Day, and the bright air of heaven.'],
    ],
    fits: 'Greek mythology begins with Chaos. Two families come from the first beings. Night’s children are things nobody can avoid, such as Sleep, Death and the Fates. Gaia’s family goes through Uranus and the Titans to Zeus, who puts the world in order.',
    know: ['The meaning changed to disorder with the Roman poet Ovid, who called Chaos a shapeless heap.', 'The word “gas” was made up from it, in the 1600s.'],
  },
  gaia: {
    of: 'The Earth', roman: 'Terra, or Tellus', parents: 'None. She came after Chaos', from: [],
    text: 'Gaia is the Earth, the mother of nearly everything. She was one of the first beings, and came after Chaos, the emptiness before the world. She is the grandmother of Zeus.',
    stories: [
      ['Mother of the Titans', 'Gaia had Uranus, the sky, by herself, to cover her on every side. Then she had children with him: the twelve Titans, the three one-eyed Cyclopes, and three giants with a hundred hands. Uranus hated them, and pushed them back inside her as each was born.'],
      ['How she ended Uranus’s rule', 'Gaia’s husband Uranus, the sky, kept pushing their children back inside her as they were born. In pain, she made a great sickle and asked her children for help. Only Cronus, the youngest Titan, was brave enough. He hid and cut his father as he came near, and became king in his place.'],
      ['Why she turned against Zeus', 'Gaia helped to hide the baby Zeus from Cronus, who was swallowing his children. But when Zeus won and locked up the Titans, who were her sons and daughters, she was angry with him too. She bore the monster Typhon to fight him. Zeus beat Typhon and buried him, some say under Mount Etna.'],
    ],
    fits: 'Gaia is at the start of the story and behind each change of ruler: she helps Cronus to beat Uranus, and Zeus to beat Cronus, then tries to have Zeus beaten too. The heavens change kings, but the Earth is always there.',
    know: ['The idea that the whole Earth works like one living thing is called the Gaia hypothesis.'],
  },
  uranus: {
    of: 'The sky', roman: 'Caelus', parents: 'Gaia, on her own', from: ['gaia'],
    text: 'Uranus is the sky, and was the first ruler of the world. Gaia, the Earth, had him by herself, and then had the Titans with him. He is the grandfather of Zeus.',
    stories: [
      ['How his son overthrew him', 'Uranus hated his children and pushed each of them back into the Earth, their mother. Gaia made a sickle and asked them to stop him. The youngest Titan, Cronus, lay in wait and cut off his father’s private parts. The sky drew back from the earth, and has stayed apart from it ever since.'],
      ['The goddesses born from his blood', 'Giants and the Furies, the goddesses of revenge, grew where drops of Uranus’s blood fell on the ground. What Cronus threw into the sea turned to foam, and Aphrodite, the goddess of love, rose out of it.'],
      ['His warning to Cronus', 'Uranus told Cronus that he would be overthrown by his own child in turn. That is why Cronus swallowed his children, and why Zeus had to be hidden.'],
    ],
    fits: 'Uranus is the first of three kings of heaven: Uranus, then his son Cronus, then Cronus’s son Zeus. Each of the first two is beaten by his youngest son. Zeus is the one who breaks the pattern.',
    know: ['The planet is named after him. It’s the only one with a Greek god’s name and not a Roman one.'],
  },
  tartarus: {
    of: 'The deepest pit, below the underworld', parents: 'None. He came after Chaos', from: [],
    text: 'Tartarus is the deepest pit in the world, far below the underworld. He is also one of the first beings, who came after Chaos. The gods use the pit as a prison.',
    stories: [
      ['How deep it is', 'The early Greek poet Hesiod says that a bronze anvil dropped from heaven would fall for nine days and land on the earth on the tenth. It would take as long again to fall from there to Tartarus. A bronze wall and three layers of night go round it.'],
      ['The Titans’ prison', 'After the ten-year war between Zeus and the Titans, the losers were thrown into Tartarus, with the hundred-handed giants to guard them. When Gaia, the Earth, wanted revenge for them, she had a child with Tartarus: Typhon, a monster with a hundred snakes’ heads, who nearly beat Zeus.'],
      ['People punished there', 'Later it became the place where people who had offended the gods were punished. Sisyphus, who cheated death, pushes a rock uphill for ever. Tantalus, who served the gods his own son, stands in water he can’t drink, under fruit he can’t reach.'],
    ],
    fits: 'Tartarus is one of the first things to exist. In turn Uranus, Cronus and Zeus, the three kings of the gods, all shut their enemies inside it. In time it was thought of as the part of Hades’s kingdom for the wicked.',
  },
  nyx: {
    of: 'The night', roman: 'Nox', parents: 'Chaos', from: ['chaos'],
    text: 'Nyx is the night. She came out of Chaos, the emptiness before the world, and is one of the oldest of the gods. Even Zeus is afraid to cross her.',
    stories: [
      ['Her children', 'Nyx had many children without a father, and most are things that people can’t escape: Hypnos, or sleep, Thanatos, or death, Nemesis, or payback, the three Fates, Old Age and Strife. With Erebus, the darkness, she had their opposites, Day and the bright upper air.'],
      ['Why even Zeus was afraid of her', 'Hypnos once put Zeus to sleep so that Hera could send a storm against the hero Heracles. Zeus woke up furious and went after him. Hypnos ran to his mother, Nyx, and Zeus stopped, because he didn’t want to offend her.'],
      ['How night and day take turns', 'Night and her daughter Day share a house, but are never in it together. As one comes home, the other goes out, and they greet each other at the bronze doorstep.'],
    ],
    fits: 'There are two great families of gods in Greek myth. One comes from Gaia, the Earth, and leads to the Titans and Zeus. The other comes from Nyx. Her children stand for things such as sleep and death, which even Zeus can’t control.',
  },
  cronus: {
    of: 'The Titans, as their king. The harvest too', roman: 'Saturn', parents: 'Gaia and Uranus', from: ['gaia', 'uranus'],
    text: 'Cronus was the king of the Titans, the gods who ruled before Zeus. He is the youngest son of Uranus, the sky, and Gaia, the Earth. His wife was his sister Rhea, and Zeus is their son.',
    stories: [
      ['Taking the throne', 'Cronus’s father Uranus was keeping his children shut up inside the Earth. Their mother, Gaia, gave Cronus a sickle, and he attacked his father and took his place. But he left the Cyclopes and the hundred-handed giants locked up, which turned Gaia against him too.'],
      ['Swallowing his children', 'Uranus and Gaia had warned Cronus that his own child would overthrow him. So as each was born he swallowed it: Hestia, Demeter, Hera, Hades and Poseidon. When the sixth, Zeus, arrived, Rhea gave him a stone wrapped in baby clothes, and he swallowed that.'],
      ['How Zeus overthrew him', 'Zeus grew up, had Cronus given a drink that made him bring up the other five, and went to war with him. After ten years the Titans lost and were shut in Tartarus, the pit below the underworld.'],
    ],
    fits: 'Cronus is the middle of the three kings of heaven. He overthrows his father Uranus, and his son Zeus overthrows him. Even so, the time when he ruled was remembered as a golden age, when nobody had to work or grow old.',
    know: ['He is often mixed up with Chronos, or time, which is why Father Time carries a scythe.'],
  },
  rhea: {
    of: 'Mothers and fertility', roman: 'Ops', parents: 'Gaia and Uranus', from: ['gaia', 'uranus'],
    text: 'Rhea is a Titan, the wife and sister of Cronus, who ruled before Zeus. She is the mother of six of the great gods: Hestia, Demeter, Hera, Hades, Poseidon and Zeus.',
    stories: [
      ['How she saved Zeus', 'Cronus swallowed each of Rhea’s first five children, because he had been told that one of them would overthrow him. When she was expecting the sixth, she asked her parents, Gaia and Uranus, for help. They sent her to Crete, where she had Zeus in secret. She wrapped a stone in baby clothes and gave it to Cronus, who swallowed it without looking.'],
      ['How Zeus was kept hidden', 'Zeus was brought up in a cave and fed on goat’s milk. Young warriors called the Curetes danced round him, clashing their spears and shields, so that Cronus wouldn’t hear him cry.'],
    ],
    fits: 'Rhea’s trick is what makes the rest of Greek mythology possible. Without it there would be no Zeus, no war with the Titans and no Olympians. She does what her mother Gaia had done a generation earlier: she turns against a husband who is harming her children.',
    know: ['She was often seen as the same as Cybele, a great goddess from what is now Turkey, with lions beside her.'],
  },
  oceanus: {
    of: 'The great river round the edge of the world', roman: 'Oceanus, the same', parents: 'Gaia and Uranus', from: ['gaia', 'uranus'],
    text: 'Oceanus is a Titan, and also a river: the great stream that the Greeks thought ran all the way round the edge of the flat earth. He is the eldest son of Uranus, the sky, and Gaia, the Earth.',
    stories: [
      ['Father of all rivers', 'With his sister Tethys he had 3,000 sons, the rivers of the world, and 3,000 daughters, the ocean nymphs. One daughter is Styx, the river that runs round the underworld. Another is Metis, the first wife of Zeus and the mother of Athena.'],
      ['Why he wasn’t punished', 'Oceanus took no part when his brother Cronus attacked their father Uranus. He also kept out of the war between the Titans and Zeus, and sent his daughter Styx to help Zeus. So he wasn’t locked in Tartarus with the rest, and his river ran on as before.'],
    ],
    fits: 'Oceanus is of the generation of the Titans, a brother of Zeus’s parents. His river is the border of the known world, which heroes cross only at the limits of their journeys: Heracles on his way to the far west, and Odysseus to talk to the dead.',
    know: ['The word “ocean” comes from him.'],
  },
  hyperion: {
    of: 'Light from the sky', parents: 'Gaia and Uranus', from: ['gaia', 'uranus'],
    text: 'Hyperion is a Titan, a son of Uranus, the sky, and Gaia, the Earth. His name means “the one above”, and he is linked with the light of heaven. He is known mostly for his children.',
    stories: [
      ['His children: Sun, Moon and dawn', 'With his sister Theia, Hyperion had three children, who light the world in turn. Eos, the dawn, opens the gates in the morning. Helios, the Sun, drives across the sky by day. Selene, the Moon, follows at night.'],
    ],
    fits: 'Hyperion is one of the twelve Titans, the family that ruled before Zeus. He is a brother of Cronus, and ancient writers tell no adventures of his own. The poet Homer sometimes uses the name for the Sun himself. His children kept their work after the Titans fell.',
    know: ['Keats’s unfinished poem Hyperion is about the fall of the Titans.', 'One of Saturn’s moons is named after him, and so is the tallest living tree, a redwood in California.'],
  },
  themis: {
    of: 'Divine law, order and custom', roman: 'Justitia', parents: 'Gaia and Uranus', from: ['gaia', 'uranus'],
    text: 'Themis is the Titan of divine law and good order: how things ought to be done. She is a daughter of Uranus, the sky, and Gaia, the Earth, and was the second wife of Zeus.',
    stories: [
      ['Her children with Zeus', 'Zeus married Themis after his first wife, Metis, and before Hera. Their daughters were the Hours, who look after the seasons, justice and peace. In one version they also had the three Fates, who spin, measure and cut the thread of each life.'],
      ['How she helped after the great flood', 'Zeus once sent a flood to wash away the wicked people of the earth. Only one couple, Deucalion and Pyrrha, were left. They went to Themis’s temple to ask how to fill the world again. She told them to throw their mother’s bones over their shoulders. They worked out that their mother was the Earth and her bones the stones. Each stone became a person.'],
    ],
    fits: 'Themis is one of the few Titans who side with Zeus, and she sits beside his throne as his adviser. She stands for the change from the old rulers, who won by force, to one who rules by law. In some versions she is also the mother of Prometheus, and told him secrets about the future that he kept from Zeus.',
  },
  mnemosyne: {
    of: 'Memory', roman: 'Moneta', parents: 'Gaia and Uranus', from: ['gaia', 'uranus'],
    text: 'Mnemosyne is the Titan of memory. She is a daughter of Uranus, the sky, and Gaia, the Earth. With Zeus she is the mother of the nine Muses, who inspire poets, musicians and thinkers.',
    stories: [
      ['How the nine Muses were born', 'After the war with the Titans, the gods asked Zeus for someone to sing of their victory. He went to Mnemosyne for nine nights, and she had nine daughters. Each Muse has her own art: Calliope has epic poetry, Clio history, Terpsichore dancing, Urania the stars.'],
      ['The dead who wanted to remember', 'Some Greeks were buried with little gold sheets that told them what to do in the underworld. They must not drink from the spring of Lethe, or forgetting, but ask for water from the lake of Memory, so that they would keep hold of who they were.'],
    ],
    fits: 'Mnemosyne is one of the older generation, the Titans, but her daughters belong to Zeus’s new world. The poet Homer begins both his great poems, the Iliad and the Odyssey, by calling on a Muse. Before people could write, poets had to learn everything by heart, so it made sense for Memory to be the mother of poetry.',
    know: ['Words such as mnemonic, a trick for remembering, come from the same root.'],
  },
  prometheus: {
    of: 'Forethought, and a friend to people', parents: 'The Titan Iapetus and an ocean nymph', from: [],
    text: 'Prometheus is a Titan who took the side of people against the gods. He is the son of the Titan Iapetus, a brother of Atlas and a cousin of Zeus. His name means forethought.',
    stories: [
      ['The trick at the feast', 'People and gods met to decide which parts of a sacrificed ox each should have. Prometheus made two piles: the good meat hidden under a stomach, and bare bones covered with shining fat. Zeus chose the fat. So people kept the meat ever after, and burned the bones for the gods. In his anger, Zeus took fire away from them.'],
      ['Stealing fire', 'Prometheus stole fire back from heaven, hidden in a hollow stalk of fennel, and gave it to people. Zeus punished both people and Prometheus. He sent people Pandora, the first woman, with her jar full of troubles. Prometheus he chained to a rock in the Caucasus mountains, where an eagle came each day to eat his liver. It grew again every night.'],
      ['How he was set free', 'After many years Heracles, Zeus’s own son, came by on one of his labours, shot the eagle and broke Prometheus’s chains.'],
    ],
    fits: 'Prometheus fought for Zeus in the war with the Titans, so he wasn’t locked up with the rest. His story comes just after it, when Zeus is new on the throne, and explains how people came to have fire, sacrifices and trouble. In some versions he made people too, out of clay.',
    know: ['Mary Shelley’s Frankenstein has the second title The Modern Prometheus.'],
  },
  atlas: {
    of: 'Holding up the sky', parents: 'The Titan Iapetus and an ocean nymph', from: [],
    text: 'Atlas is a Titan who was made to hold up the sky for ever. He is the son of the Titan Iapetus and a brother of Prometheus. It’s the sky on his shoulders, not the earth.',
    stories: [
      ['Why he has to hold up the sky', 'In the ten-year war between the Titans and Zeus, Atlas was one of the leaders on the Titans’ side. When they lost, most were shut in Tartarus. Atlas had to stand at the western edge of the world and keep heaven and earth apart.'],
      ['How Heracles tricked him', 'For one of his labours, Heracles had to fetch golden apples from a garden kept by Atlas’s daughters, the Hesperides. Atlas offered to go if Heracles would hold the sky. He came back with the apples, and said that he’d deliver them himself. Heracles agreed, but asked him to take the sky back for a moment while he put a cushion on his shoulders. Then he picked up the apples and left.'],
      ['How he became a mountain', 'In another story, Atlas refused to let the hero Perseus rest in his country. Perseus held up the head of the Gorgon Medusa, and Atlas turned into the Atlas Mountains of north Africa.'],
    ],
    fits: 'Atlas ties the oldest stories to the age of heroes. His crime belongs to the war that brought Zeus to power, and he is still standing there when Heracles comes. His daughter Maia is the mother of Hermes, and another, Calypso, keeps Odysseus on her island for seven years.',
    know: ['A book of maps is called an atlas because Mercator, a 16th-century mapmaker, used the name for his. He said he meant a king called Atlas, who made the first globe.'],
  },
};
