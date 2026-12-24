// The Greek Myths learning page: what to say about each answer in the quiz (quizzes/greek-myths/data.js), by its id.
//
//   text      a short summary, in our own words
//   family    who they were, or were related to
//   kin       the ids of others in the quiz it’s linked with
//   know      a fact or two worth knowing
//   remember  a way to remember it, if there’s a good one
//
// After a change: npm run check-learn

export const MYTHS = {
  heracles: {
    text: 'The strongest man there ever was. Hera drove him mad and he killed his own children, and he did twelve labours to make up for it.',
    family: 'Son of Zeus and Alcmene', kin: ['hydra', 'cerberus', 'centaurs'],
    know: ['He strangled two snakes in his cradle.', 'The labours include the lion of Nemea, the Hydra, cleaning a king’s stables, and fetching Cerberus.', 'A poisoned shirt killed him, and he became a god.'],
  },
  perseus: {
    text: 'He looked at Medusa only in his polished shield, so that he wasn’t turned to stone. On his way home he saved the princess Andromeda from a sea monster.',
    family: 'Son of Zeus and Danaë', kin: ['medusa', 'pegasus'],
    know: ['He used her head as a weapon afterwards.', 'He, Andromeda and her parents are all constellations.'],
  },
  theseus: {
    text: 'Every few years Athens had to send young people to feed the Minotaur. He went with them, killed it, and found his way out with a ball of thread.',
    family: 'Son of the king of Athens, or of Poseidon', kin: ['minotaur', 'daedalus'],
    know: ['The thread came from Ariadne, the king’s daughter, and he left her behind on an island.', 'He forgot to change his black sail to white, and his father, thinking him dead, jumped into the sea. It’s called the Aegean, after him.'],
  },
  jason: {
    text: 'He gathered the best heroes in Greece in a ship called the Argo, to bring back a golden ram’s skin guarded by a dragon.',
    family: 'Heir to the throne of Iolcus', kin: ['heracles', 'orpheus', 'atalanta', 'harpies'],
    know: ['Medea, a princess who knew magic, did much of the work. He left her, and she killed their children.', 'He died when a piece of the rotten Argo fell on him.'],
  },
  bellerophon: {
    text: 'He caught Pegasus with a golden bridle and shot the Chimera from the air. Then he tried to fly up to join the gods, and was thrown off.',
    family: 'Grandson of Sisyphus', kin: ['pegasus', 'chimera', 'sisyphus'],
    know: ['He had carried a letter that asked the king he gave it to to kill him.'],
  },
  orpheus: {
    text: 'He sang so well that Hades let him take his dead wife home, if he didn’t look back at her until they were out. He looked.',
    family: 'Son of the muse Calliope', kin: ['cerberus', 'jason', 'sirens'],
    know: ['On the Argo he drowned out the Sirens with his own playing.', 'He was torn to pieces, and his head went on singing down the river.'],
  },
  atalanta: {
    text: 'She was brought up by a bear and could run faster than any man. She would marry only one who beat her, and Hippomenes did it by dropping golden apples.',
    family: 'Left on a mountain by her father, who wanted a son', kin: ['jason'],
    know: ['She was first to wound the great boar of Calydon.', 'The couple were turned into lions.'],
  },
  cadmus: {
    text: 'He killed a dragon and sowed its teeth, and armed men grew out of the ground. The last five of them helped him to build Thebes.',
    family: 'Brother of Europa', kin: ['oedipus', 'sphinx'],
    know: ['The Greeks said he brought them the alphabet from Phoenicia, which is about right.', 'He and his wife were turned into snakes.'],
  },
  medusa: {
    text: 'One of three sisters with snakes for hair, and the only one who could die.',
    family: 'Daughter of sea gods', kin: ['perseus', 'pegasus'],
    know: ['In later versions she had been a beautiful girl, whom Athena punished.', 'Pegasus sprang out of her neck.', 'Her face is the badge of Versace.'],
  },
  minotaur: {
    text: 'The queen of Crete fell in love with a bull that her husband should have sacrificed. Their son was kept in a maze and fed on people from Athens.',
    family: 'Son of Queen Pasiphaë and a bull', kin: ['theseus', 'daedalus'],
    know: ['His name was Asterion, or starry.', 'The palace of Knossos, with its hundreds of rooms, may have started the idea of the labyrinth.'],
    remember: 'Minos’s bull: Minotaur.',
  },
  cerberus: {
    text: 'He let the dead in and nobody out. Heracles dragged him up to the daylight as his last labour, then took him back.',
    family: 'Child of Typhon and Echidna', kin: ['heracles', 'orpheus', 'hydra', 'chimera'],
    know: ['A cake would calm him, so “a sop to Cerberus” is a small bribe.', 'Fluffy, in Harry Potter, is based on him.'],
  },
  hydra: {
    text: 'A water snake with nine heads or so. Heracles won only when his nephew burned each neck as he cut it, so that nothing could grow back.',
    family: 'Child of Typhon and Echidna', kin: ['heracles', 'cerberus', 'chimera'],
    know: ['He dipped his arrows in its poison, which killed him in the end.', 'A small creature that can grow back any part of itself is named after it.'],
  },
  chimera: {
    text: 'Lion in front, goat in the middle and snake behind, breathing fire. Bellerophon killed it from the back of Pegasus.',
    family: 'Child of Typhon and Echidna', kin: ['bellerophon', 'pegasus', 'cerberus', 'hydra'],
    know: ['A chimera now means a wild idea, or an animal with cells from two different ones.', 'On a hillside in Turkey, flames of natural gas have burned for thousands of years. They may be where it came from.'],
  },
  pegasus: {
    text: 'The winged horse who carried Bellerophon, then went up to the stars to carry Zeus’s thunderbolts.',
    family: 'Child of Poseidon and Medusa', kin: ['medusa', 'bellerophon', 'chimera', 'perseus'],
    know: ['A spring came out of the ground where he stamped. Poets who drank from it were inspired.', 'The great square of Pegasus is easy to see in autumn.'],
  },
  polyphemus: {
    text: 'He shut Odysseus and his men in his cave and ate them two by two. They got him drunk, put out his one eye with a stake, and rode out under his sheep.',
    family: 'Son of Poseidon', kin: ['odysseus'],
    know: ['Odysseus had said that his name was Nobody, so when Polyphemus shouted that Nobody was hurting him, no one came.'],
  },
  sphinx: {
    text: 'She asked what goes on four feet in the morning, two at noon and three in the evening, and ate those who didn’t know. The answer is a man.',
    family: 'Child of Typhon or of the Chimera', kin: ['oedipus', 'cadmus'],
    know: ['When Oedipus got it right, she threw herself off a cliff.', 'The Greek one is a woman with wings. The Egyptian one is much older, and usually a man.'],
    remember: 'A baby crawls, and an old man has a stick.',
  },
  scylla: {
    text: 'She sat in a cliff above a narrow strait and snatched six men from Odysseus’s ship, one for each head.',
    family: 'Once a sea nymph', kin: ['charybdis', 'circe', 'odysseus'],
    know: ['Circe turned her into a monster out of jealousy.', 'The strait is said to be the one between Italy and Sicily.'],
  },
  charybdis: {
    text: 'She swallowed the sea three times a day and spat it out again, right across from Scylla. Ships that kept clear of one were in reach of the other.',
    family: 'Daughter of Poseidon and the Earth', kin: ['scylla', 'odysseus'],
    know: ['“Between Scylla and Charybdis” is a grander way to say between a rock and a hard place.'],
  },
  sirens: {
    text: 'Nobody who heard them could sail on. Odysseus had himself tied to the mast to listen, with his men’s ears blocked with wax.',
    family: 'Daughters of a river god', kin: ['odysseus', 'orpheus'],
    know: ['They were part bird, not part fish.', 'The noisy kind of siren is named after them.'],
  },
  harpies: {
    text: 'They stole or fouled Phineus’s food every time he sat down to eat, until two of the Argonauts chased them off.',
    family: 'Daughters of a sea god, sisters of Iris', kin: ['jason'],
    know: ['Their name means snatchers, and began as a word for sudden winds.'],
  },
  centaurs: {
    text: 'A wild and drunken people of the mountains, who ruined a wedding by trying to carry off the bride.',
    family: 'Children of Ixion and a cloud', kin: ['heracles', 'achilles', 'jason'],
    know: ['Chiron was the wise one. He taught Achilles, Jason and Asclepius.', 'The fight at the wedding is carved on the Parthenon.', 'Another of them, Nessus, gave the poisoned blood that killed Heracles.'],
  },
  pandora: {
    text: 'The first woman, sent by Zeus to punish people for having fire. She opened a jar with every evil in it, and shut it again with only hope inside.',
    family: 'Made of clay by Hephaestus',
    know: ['It was a jar until the 16th century, when Erasmus mistranslated the word as box.', 'Her name means all gifts.'],
  },
  daedalus: {
    text: 'He built the labyrinth in Crete, then was locked up so that he couldn’t tell its secret. He made wings of feathers and wax and flew away.',
    family: 'Father of Icarus', kin: ['icarus', 'minotaur', 'theseus'],
    know: ['He had killed his nephew, who was a better inventor than he was.', 'King Minos found him by asking who could pass a thread through a spiral shell. He tied it to an ant.'],
    remember: 'James Joyce called his hero Stephen Dedalus.',
  },
  icarus: {
    text: 'His father told him to fly neither too low nor too high. He went up towards the sun, the wax melted, and he fell into the sea.',
    family: 'Son of Daedalus', kin: ['daedalus'],
    know: ['The sea and an island there, Icaria, are named after him.', 'In Bruegel’s painting all you see of him is a pair of legs, and nobody notices.'],
  },
  narcissus: {
    text: 'He turned everyone down until he saw a beautiful face in a pool. He couldn’t leave it, and wasted away there.',
    family: 'Son of a river god and a nymph', kin: ['echo'],
    know: ['The flower grew where he had been.', 'Narcissism is named after him.'],
  },
  echo: {
    text: 'Hera took away her voice for chattering while Zeus went after other nymphs. When she fell in love with Narcissus, all she could do was repeat him.',
    family: 'A mountain nymph', kin: ['narcissus'],
    know: ['She faded away until only her voice was left.'],
  },
  midas: {
    text: 'Dionysus gave him one wish. His food and drink turned to gold as well, and he had to beg to be cured.',
    family: 'King of Phrygia, now in Turkey',
    know: ['He washed the gift off in a river, which had gold in its sand ever after.', 'Apollo gave him donkey’s ears for preferring Pan’s music. Only his barber knew.', 'There was a real King Midas, in the 8th century BC.'],
  },
  sisyphus: {
    text: 'The cleverest of men, who tricked Death twice. As a punishment he pushes a rock up a hill, and it always rolls down again just before the top.',
    family: 'King of Corinth', kin: ['tantalus', 'bellerophon'],
    know: ['He once tied Death up, and for a time nobody could die.', 'Albert Camus wrote that we must imagine Sisyphus happy.'],
  },
  tantalus: {
    text: 'He served the gods his own son, cooked, to see whether they’d notice. Now he stands in water that drains away when he bends to drink, under fruit that lifts out of reach.',
    family: 'Son of Zeus, ancestor of Agamemnon', kin: ['sisyphus', 'agamemnon', 'menelaus'],
    know: ['The gods put the boy back together, with an ivory shoulder, because Demeter had eaten a bit.'],
    remember: 'Tantalise comes from his name.',
  },
  oedipus: {
    text: 'A prophecy said he’d kill his father and marry his mother, and everything his family did to avoid it made it happen. When he found out, he put out his own eyes.',
    family: 'Son of the king and queen of Thebes', kin: ['sphinx', 'cadmus'],
    know: ['His name means swollen foot, from being left on a hillside with his ankles pinned.', 'He became king for beating the Sphinx.', 'Freud named a complex after him.'],
  },
  arachne: {
    text: 'She said she could weave better than Athena, and in a contest she did, with pictures of the gods behaving badly. Athena tore it up and turned her into a spider.',
    family: 'Daughter of a dyer in Lydia, now in Turkey',
    know: ['Spiders and their relations are called arachnids after her.'],
    remember: 'Arachnophobia is a fear of spiders.',
  },
  helen: {
    text: 'The most beautiful woman in the world, and the wife of Menelaus. Paris took her to Troy, or she went, and the Greeks came after her with an army.',
    family: 'Daughter of Zeus and Leda, wife of Menelaus', kin: ['menelaus', 'paris', 'agamemnon'],
    know: ['Zeus had come to her mother as a swan, so she was born from an egg.', '“The face that launched a thousand ships” is from Christopher Marlowe’s play Doctor Faustus.'],
  },
  paris: {
    text: 'Three goddesses asked him which was the most beautiful. He chose Aphrodite, who had promised him Helen, and that began the war.',
    family: 'Son of Priam, brother of Hector', kin: ['helen', 'hector', 'priam', 'achilles', 'cassandra', 'menelaus'],
    know: ['He was left on a mountain as a baby, because his mother had dreamed he’d burn down Troy.', 'It was his arrow that killed Achilles.'],
    remember: 'The city in France isn’t named after him.',
  },
  menelaus: {
    text: 'All Helen’s suitors had sworn to help whoever she married, so when she was gone he could call on the whole of Greece.',
    family: 'Brother of Agamemnon, husband of Helen', kin: ['helen', 'agamemnon', 'paris', 'tantalus'],
    know: ['He would have killed Paris in single combat, but Aphrodite carried Paris off in a mist.', 'He took Helen home again, and they lived on in Sparta.'],
  },
  agamemnon: {
    text: 'He killed his own daughter for a wind to sail to Troy. Ten years later he came home, and his wife killed him in the bath.',
    family: 'King of Mycenae, brother of Menelaus', kin: ['menelaus', 'cassandra', 'achilles', 'tantalus'],
    know: ['The Iliad begins with his quarrel with Achilles over a captured girl.', 'A gold mask found at Mycenae is called the Mask of Agamemnon, but it’s about 300 years too old.'],
  },
  achilles: {
    text: 'He could have a long life or a famous one, and chose fame. He stayed out of the fighting in a rage until his friend Patroclus was killed, then took revenge on Hector.',
    family: 'Son of Peleus and the sea nymph Thetis', kin: ['patroclus', 'hector', 'agamemnon', 'paris', 'centaurs'],
    know: ['His mother dipped him in the River Styx, holding him by the heel.', 'The tendon above the heel is named after him.', 'His mother had hidden him among girls to keep him out of the war.'],
  },
  patroclus: {
    text: 'When the Greeks were losing, he put on Achilles’s armour and drove the Trojans back. He went too far, and Hector killed him.',
    family: 'Closest friend of Achilles', kin: ['achilles', 'hector'],
    know: ['Achilles held games at his funeral, and their ashes were put in one urn.'],
  },
  hector: {
    text: 'The best of the Trojans, fighting a war he hadn’t started for a city he knew would fall. Achilles killed him and dragged his body behind a chariot.',
    family: 'Son of Priam, brother of Paris', kin: ['achilles', 'patroclus', 'priam', 'paris', 'cassandra'],
    know: ['The Iliad ends with his funeral.', 'He took off his helmet because its plume had frightened his baby son.'],
    remember: 'To hector someone means to bully them, which is unfair on him.',
  },
  priam: {
    text: 'An old king who lost nearly all his 50 sons in the war. He went alone to Achilles’s tent to beg for Hector’s body, and kissed the hands that had killed him.',
    family: 'Father of Hector, Paris and Cassandra', kin: ['hector', 'paris', 'cassandra', 'achilles'],
    know: ['He was killed at an altar on the night that Troy fell.', 'Treasure that Heinrich Schliemann found at Troy was named after him, but it’s 1,000 years too old.'],
  },
  cassandra: {
    text: 'Apollo gave her the power to see the future. When she turned him down, he made sure nobody would ever believe her.',
    family: 'Daughter of Priam', kin: ['priam', 'hector', 'paris', 'agamemnon'],
    know: ['She warned them about the wooden horse.', 'Agamemnon took her home as a slave, and she was killed with him.'],
    remember: 'A Cassandra is someone whose warnings are right and ignored.',
  },
  aeneas: {
    text: 'He carried his old father out of the burning city on his back. After years at sea he settled in Italy, where his family would found Rome.',
    family: 'Son of Aphrodite, whom the Romans called Venus', kin: ['priam', 'hector'],
    know: ['On the way he left Dido, Queen of Carthage, who killed herself. Purcell’s opera is about her.', 'Virgil’s Aeneid tells the story.'],
    remember: 'The Aeneid does for Rome what the Odyssey does for Greece.',
  },
  odysseus: {
    text: 'The cleverest of the Greeks, who thought of the wooden horse. He was ten years at the war and ten more getting home, and arrived alone, dressed as a beggar.',
    family: 'King of Ithaca, husband of Penelope', kin: ['penelope', 'polyphemus', 'circe', 'sirens', 'scylla', 'charybdis'],
    know: ['Only his old dog Argos knew him, wagged his tail and died.', 'Ulysses, his Roman name, is the title of James Joyce’s novel.'],
    remember: 'An odyssey is any long journey.',
  },
  circe: {
    text: 'She turned half of Odysseus’s crew into pigs. A herb from Hermes kept him safe, and he made her turn them back, then stayed a year.',
    family: 'Daughter of the Sun', kin: ['odysseus', 'scylla', 'sirens'],
    know: ['She told him how to get past the Sirens and Scylla.', 'She was the aunt of Medea, another witch.'],
  },
  penelope: {
    text: 'For three years she told her suitors that she’d choose one when she had finished her weaving, and every night she undid what she’d done. There were 108 of them.',
    family: 'Wife of Odysseus, cousin of Helen', kin: ['odysseus', 'helen'],
    know: ['She tested Odysseus by asking for their bed to be moved. He knew it couldn’t be: he’d built it round a living tree.'],
  },
};
