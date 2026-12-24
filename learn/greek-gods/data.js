// The Greek Gods learning page: what to say about each god in the quiz (quizzes/greek-gods/data.js), by id.
//
//   of        what they were god of
//   roman     their Roman name, if they had a well-known one
//   parents   what the page says about them. `from` has the ids of those in the quiz, for the lines in the family tree
//   text      a short summary, in our own words
//   stories   the stories they're in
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
    text: 'He overthrew his father Cronus and shared out the world with his brothers. He got the sky, Poseidon the sea and Hades the underworld. He was married to Hera, but had children with a great many others.',
    stories: ['His mother hid him in a cave on Crete, and gave Cronus a stone to swallow instead.', 'He turned himself into a swan for Leda, a bull for Europa and a shower of gold for Danaë.', 'His statue at Olympia was one of the seven wonders of the ancient world.'],
  },
  hera: {
    of: 'Marriage, women and the family', roman: 'Juno', parents: 'Cronus and Rhea', from: ['cronus', 'rhea'],
    text: 'Zeus’s wife, and also his sister. She was the goddess of marriage with the worst husband of all, and in most stories she is taking revenge on the women he loved, or on their children.',
    stories: ['She sent two snakes to kill Heracles in his cradle, then drove him mad, which led to his twelve labours.', 'She set Argus, who had a hundred eyes, to watch a rival. When he was killed she put his eyes on the peacock’s tail.', 'She backed the Greeks at Troy, because Paris had given the golden apple to Aphrodite.'],
  },
  poseidon: {
    of: 'The sea, earthquakes and horses', roman: 'Neptune', parents: 'Cronus and Rhea', from: ['cronus', 'rhea'],
    text: 'Zeus’s brother, who ruled the sea from a palace under the waves. He was quick to anger. Sailors prayed to him for calm, and blamed him when the earth shook.',
    stories: ['He kept Odysseus from getting home for years, for blinding his son, the Cyclops Polyphemus.', 'He lost Athens to Athena, when his gift was only a salt spring.', 'A white bull he sent from the sea became the father of the Minotaur.'],
  },
  demeter: {
    of: 'The harvest, grain and fertile earth', roman: 'Ceres', parents: 'Cronus and Rhea', from: ['cronus', 'rhea'],
    text: 'She made the crops grow. When her daughter Persephone was taken to the underworld, she let the whole world go hungry until she got her back, for part of each year. That is why there is winter.',
    stories: ['She searched the earth for nine days with burning torches.', 'Disguised as an old woman, she looked after a baby prince at Eleusis, where her secret rites, the Mysteries, were held for centuries.'],
  },
  athena: {
    of: 'Wisdom, crafts and strategy in war', roman: 'Minerva', parents: 'Zeus and Metis', from: ['zeus'],
    text: 'Zeus swallowed her mother, Metis, while she was expecting. When his head began to ache, Hephaestus split it open and Athena stepped out, fully grown and in armour.',
    stories: ['She and Poseidon both wanted Athens. He gave it a salt spring and she gave it an olive tree. Hers was judged the better gift.', 'She looks after Odysseus on his long way home from Troy.', 'Arachne boasted that she was the better weaver, and was turned into a spider.'],
  },
  apollo: {
    of: 'Music, poetry, healing, prophecy and light', roman: 'Apollo, the same', parents: 'Zeus and Leto', from: ['zeus'],
    text: 'Artemis’s twin, and the picture of a handsome young man. At Delphi his priestess answered questions about the future, usually in riddles. Later he was mixed up with Helios, the Sun.',
    stories: ['He killed the great snake Python to take over Delphi.', 'Daphne ran from him and was turned into a laurel tree, so he wore a laurel wreath.', 'He gave Cassandra the power to see the future, then made sure no one would believe her.'],
  },
  artemis: {
    of: 'The hunt, wild animals, childbirth and, later, the Moon', roman: 'Diana', parents: 'Zeus and Leto', from: ['zeus'],
    text: 'Apollo’s twin sister. She asked her father never to make her marry, and lived in the woods with her nymphs, hunting with a silver bow.',
    stories: ['Actaeon saw her bathing. She turned him into a stag, and his own dogs tore him to pieces.', 'She held back the winds from the Greek fleet until Agamemnon offered up his daughter Iphigenia.', 'Her temple at Ephesus was one of the seven wonders.'],
  },
  ares: {
    of: 'War, violence and bloodshed', roman: 'Mars', parents: 'Zeus and Hera', from: ['zeus', 'hera'],
    text: 'The god of the horror of war, while Athena stood for its cleverness. The other gods didn’t like him much, and neither did the Greeks. The Romans thought far more of Mars.',
    stories: ['Hephaestus caught him in bed with Aphrodite, under a net too fine to see, and called the gods to laugh at them.', 'He was wounded at Troy by a mortal, Diomedes, with Athena’s help, and bellowed like ten thousand men.', 'Two giants once kept him shut in a bronze jar for thirteen months.'],
  },
  aphrodite: {
    of: 'Love, beauty and desire', roman: 'Venus', parents: 'Born from the sea, after Cronus threw Uranus’s severed parts into it. In Homer, the daughter of Zeus and Dione', from: ['uranus'],
    text: 'She rose out of the sea foam and came ashore on Cyprus. She was married to Hephaestus, but loved Ares, and had a magic belt that made anyone want her.',
    stories: ['She won the golden apple marked “for the fairest” by promising Paris the most beautiful woman in the world. That was Helen, and it started the Trojan War.', 'She loved Adonis, who was killed by a wild boar. Red anemones grew from his blood.', 'She brought Pygmalion’s statue to life for him.'],
  },
  hephaestus: {
    of: 'Fire, the forge and metalwork', roman: 'Vulcan', parents: 'Zeus and Hera, or Hera alone', from: ['zeus', 'hera'],
    text: 'The gods’ blacksmith, and the only one of them with a disability. He was thrown off Olympus, by one parent or the other, and was lame. He made nearly every wonderful thing in the stories.',
    stories: ['He made Achilles’ shield, Hermes’s sandals and robots of gold to help him.', 'He sent Hera a golden throne that trapped her as soon as she sat down.', 'He shaped Pandora, the first woman, out of clay.'],
  },
  hermes: {
    of: 'Messengers, travellers, trade and thieves', roman: 'Mercury', parents: 'Zeus and the nymph Maia', from: ['zeus'],
    text: 'The gods’ quick, cunning messenger, in winged sandals and a traveller’s hat. He also led the souls of the dead down to the underworld.',
    stories: ['On the day he was born he stole Apollo’s cattle, and made the first lyre from a tortoise shell. He gave Apollo the lyre to make up.', 'He sent the hundred-eyed Argus to sleep with stories, and killed him.', 'He gave Odysseus a herb to protect him from Circe’s magic.'],
  },
  dionysus: {
    of: 'Wine, revelry and the theatre', roman: 'Bacchus', parents: 'Zeus and Semele, a mortal princess', from: ['zeus'],
    text: 'His mother was burned up when she asked to see Zeus as he really was. Zeus sewed the baby into his own thigh until he was ready to be born. The great plays of Athens were put on at his festival.',
    stories: ['Pirates tried to kidnap him. He covered their ship in vines and turned them into dolphins.', 'He married Ariadne after Theseus left her on Naxos.', 'He gave King Midas the golden touch.'],
  },
  hades: {
    of: 'The underworld and the dead', roman: 'Pluto', parents: 'Cronus and Rhea', from: ['cronus', 'rhea'],
    text: 'Zeus’s eldest brother, who drew the underworld when the three shared out the world. He was stern but fair, and not the god of death himself. His home came to be called Hades too.',
    stories: ['He carried off Persephone to be his queen.', 'He let Orpheus lead Eurydice out, as long as he didn’t look back. He did.', 'Heracles borrowed his three-headed dog, Cerberus, as his last labour.'],
  },
  hestia: {
    of: 'The hearth and the home', roman: 'Vesta', parents: 'Cronus and Rhea', from: ['cronus', 'rhea'],
    text: 'The gentlest of the gods, and the eldest child of Cronus. She turned down both Poseidon and Apollo, and tended the fire on Olympus. Families gave her the first share of every offering.',
    stories: ['She is in very few stories. In a modern retelling she gave up her place among the twelve to Dionysus.', 'In Rome, the Vestal Virgins kept her fire burning.'],
  },
  persephone: {
    of: 'Spring, and the underworld as its queen', roman: 'Proserpina', parents: 'Zeus and Demeter', from: ['zeus', 'demeter'],
    text: 'She was picking flowers when the ground opened and Hades carried her off. She had eaten some pomegranate seeds down there, so she had to go back for part of every year.',
    stories: ['When she comes up, spring comes with her. When she goes down, the world turns cold.', 'She and Aphrodite both loved Adonis, and Zeus made them share him.'],
  },
  eros: {
    of: 'Love and desire', roman: 'Cupid', parents: 'Aphrodite and, usually, Ares. In Hesiod, one of the very first beings', from: ['aphrodite', 'ares'],
    text: 'His arrows make people, and gods, fall in love, whether they want to or not. The earliest writers saw him as a great force from the start of the world. Later he became a mischievous boy with wings.',
    stories: ['He fell in love with Psyche, a mortal, and visited her only in the dark. She lit a lamp to look at him, and lost him until she had done a set of impossible tasks.', 'He made Apollo fall for Daphne, and made Daphne hate Apollo.'],
  },
  nike: {
    of: 'Victory', roman: 'Victoria', parents: 'The Titan Pallas and the river goddess Styx', from: [],
    text: 'A winged woman who flew over battlefields and games, handing out glory. She was the first, with her mother and her brothers and sister, to join Zeus against the Titans. She’s often shown standing in Athena’s hand.',
    stories: ['The Winged Victory of Samothrace, in the Louvre, is a statue of her.', 'She’s on Olympic medals, and the sports company is named after her. Its “swoosh” stands for her wing.'],
  },
  hecate: {
    of: 'Magic, crossroads and ghosts', roman: 'Trivia', parents: 'The Titans Perses and Asteria', from: [],
    text: 'She had power in the sky, on land and in the sea, and Zeus honoured her above all others. She walked at night with torches and dogs, and was often shown with three bodies, looking down three roads at once.',
    stories: ['She heard Persephone’s cries, and helped Demeter to look for her.', 'The witch Medea called on her for help.', 'Her Roman name means “of the three ways”. She turns up with the witches in Macbeth.'],
  },
  helios: {
    of: 'The Sun', roman: 'Sol', parents: 'The Titans Hyperion and Theia', from: ['hyperion'],
    text: 'Every day he drove the chariot of the Sun across the sky, and at night he sailed back round the world in a golden cup. He saw everything that happened.',
    stories: ['His son Phaethon begged to drive the chariot, lost control and nearly burned the earth. Zeus struck him down.', 'He told Demeter who had taken Persephone.', 'The Colossus of Rhodes, one of the seven wonders, was a statue of him.'],
  },
  selene: {
    of: 'The Moon', roman: 'Luna', parents: 'The Titans Hyperion and Theia', from: ['hyperion'],
    text: 'Sister of the Sun and the dawn. She drove the Moon across the night sky, in a chariot pulled by two horses or by oxen.',
    stories: ['She loved a shepherd, Endymion, who sleeps for ever and never grows old, so that she can look at him each night.', 'The element selenium is named after her.'],
  },
  eos: {
    of: 'The dawn', roman: 'Aurora', parents: 'The Titans Hyperion and Theia', from: ['hyperion'],
    text: 'She opened the gates of heaven every morning for her brother, the Sun. Homer calls her “rosy-fingered”. She was always falling in love with mortals.',
    stories: ['She asked Zeus to let her lover Tithonus live for ever, but forgot to ask that he stay young. He shrivelled up into a cicada.', 'Her son Memnon was killed by Achilles at Troy, and her tears are the dew.', 'The northern lights, the aurora, take her Roman name.'],
  },
  pan: {
    of: 'Shepherds, flocks and wild places', roman: 'Faunus', parents: 'Usually Hermes and a nymph', from: ['hermes'],
    text: 'Half man and half goat, he lived in the hills of Arcadia, dancing with nymphs and napping at noon. His sudden shout could make a flock, or an army, run in terror, which gave us the word “panic”.',
    stories: ['The nymph Syrinx was turned into reeds to escape him. He cut them to make his pipes.', 'A sailor is said to have heard a voice cry: “Great Pan is dead!”'],
  },
  iris: {
    of: 'The rainbow', roman: 'Iris, the same', parents: 'Thaumas, a sea god, and the ocean nymph Electra', from: [],
    text: 'She carried the gods’ messages, running between heaven and earth along the rainbow. In the Iliad she is Zeus’s messenger. Later she worked mostly for Hera.',
    stories: ['Her sisters were the Harpies, who snatched away food and people.', 'The flower, the coloured part of the eye and the word “iridescent” are all named after her.'],
  },
  hebe: {
    of: 'Youth', roman: 'Juventas', parents: 'Zeus and Hera', from: ['zeus', 'hera'],
    text: 'She poured nectar for the gods at their feasts, and could make the old young again. Later the job went to Ganymede, a Trojan prince.',
    stories: ['She married Heracles when he was made a god.', 'The shrub is named after her, and so is one of the bigger asteroids.'],
  },
  asclepius: {
    of: 'Medicine and healing', roman: 'Aesculapius', parents: 'Apollo and Coronis, a mortal princess', from: ['apollo'],
    text: 'He learned medicine from Chiron, the wise centaur, and became so good that he could bring back the dead. Zeus killed him with a thunderbolt for it, then made him a god.',
    stories: ['Sick people slept in his temples, such as the one at Epidaurus, and hoped that he would cure them in a dream.', 'His staff with one snake is still the sign of medicine.', 'Two of his daughters were Hygieia and Panacea, for health and for a cure for everything.'],
  },
  nemesis: {
    of: 'Payback for pride and undeserved luck', roman: 'Invidia, sometimes', parents: 'Nyx, on her own', from: ['nyx'],
    text: 'She made sure that no one had more good luck than they deserved. People who boasted, or thought themselves as good as the gods, could expect a visit.',
    stories: ['She led the beautiful, heartless Narcissus to a pool, where he fell in love with his own reflection.', 'In one story, Helen of Troy hatched from an egg she had laid.', 'Her name has come to mean an enemy you can’t beat.'],
  },
  tyche: {
    of: 'Fortune and luck', roman: 'Fortuna', parents: 'Oceanus and Tethys, or Zeus', from: ['oceanus'],
    text: 'She decided the luck of people and cities, good or bad, without any reason. As old beliefs faded she became one of the most popular gods of all, and many cities had a Tyche of their own.',
    stories: ['She’s often shown with a horn of plenty, and a crown in the shape of city walls.', 'She has very few stories. She’s more of an idea than a character.'],
  },
  hypnos: {
    of: 'Sleep', roman: 'Somnus', parents: 'Nyx, on her own', from: ['nyx'],
    text: 'Death’s gentle twin. He lived in a dark cave where the sun never shone, with poppies at the door and the river of forgetfulness running through it.',
    stories: ['Hera got him to send Zeus to sleep, so that she could help the Greeks at Troy. She promised him one of the Graces as a wife.', 'He and Thanatos carried the dead hero Sarpedon home from Troy.', 'The word hypnosis comes from him.'],
  },
  thanatos: {
    of: 'Death', roman: 'Mors', parents: 'Nyx, on her own', from: ['nyx'],
    text: 'He came for people when their time was up, usually for a peaceful death. Violent ones belonged to his sisters, the Keres. Hesiod says he had a heart of iron.',
    stories: ['Sisyphus tricked him into his own chains, and nobody could die until Ares set him free.', 'Heracles wrestled him to win back Queen Alcestis.'],
  },
  morpheus: {
    of: 'Dreams', roman: 'He comes from a Roman poem, by Ovid', parents: 'Somnus, the Roman Hypnos', from: ['hypnos'],
    text: 'He appeared in people’s dreams in the shape of someone they knew, copying their walk, their voice and their clothes. His brothers played the animals and the things.',
    stories: ['He showed Alcyone her drowned husband, dripping wet, so that she would know he was dead.', 'The painkiller morphine is named after him.'],
  },
  chaos: {
    of: 'The gap before anything existed', parents: 'None. Chaos came first', from: [],
    text: 'Hesiod says that Chaos was the first thing of all. It wasn’t a mess, but a yawning emptiness. Gaia, Tartarus and Eros came after it, and Darkness and Night came out of it.',
    stories: ['Its meaning changed to disorder with the Roman poet Ovid, who called it a shapeless heap.', 'The word “gas” was made up from it, in the 1600s.'],
  },
  gaia: {
    of: 'The Earth', roman: 'Terra, or Tellus', parents: 'None. She came after Chaos', from: [],
    text: 'Mother Earth herself. She gave birth to the sky, Uranus, and then with him to the Titans, the Cyclopes and giants with a hundred hands.',
    stories: ['Uranus pushed some of their children back inside her, so she made a sickle and asked the others for help. Only Cronus dared.', 'Later she turned against Zeus as well, and bore the monster Typhon to fight him.', 'The idea that the whole Earth works like one living thing is called the Gaia hypothesis.'],
  },
  uranus: {
    of: 'The sky', roman: 'Caelus', parents: 'Gaia, on her own', from: ['gaia'],
    text: 'The sky, who lay over the Earth and was the first ruler of everything. He hated his children and wouldn’t let them out into the light, until one of them attacked him with a sickle.',
    stories: ['Giants and the Furies grew from the drops of his blood, and Aphrodite from the sea foam.', 'He warned that Cronus would be overthrown by his own child in turn.', 'The planet is named after him.'],
  },
  tartarus: {
    of: 'The deepest pit, below the underworld', parents: 'None. He came after Chaos', from: [],
    text: 'Both a place and a being. It was as far below the earth as the sky is above it: a bronze anvil would take nine days to fall there. The gods used it as a prison.',
    stories: ['The Titans were locked up there after they lost to Zeus.', 'Sisyphus pushes his rock there for ever, and Tantalus reaches for fruit and water that move away.', 'With Gaia, he was the father of the monster Typhon.'],
  },
  nyx: {
    of: 'The night', roman: 'Nox', parents: 'Chaos', from: ['chaos'],
    text: 'She was so powerful that even Zeus was afraid to cross her. With Darkness she had Day and the bright upper air. On her own she had Sleep, Death, Strife, Old Age, the Fates and more.',
    stories: ['When Hypnos had tricked Zeus, he ran to her, and Zeus let him be.', 'She and her daughter Day passed each other at the door of their house, and were never at home at the same time.'],
  },
  cronus: {
    of: 'The Titans, as their king. The harvest too', roman: 'Saturn', parents: 'Gaia and Uranus', from: ['gaia', 'uranus'],
    text: 'He cut down his father with a sickle and took his place. He’d been told that a child of his would do the same to him, so he swallowed each one as it was born, until his wife hid Zeus.',
    stories: ['Zeus grew up, made him bring the others back up, and beat him and the Titans after a ten-year war.', 'His rule was remembered as a golden age, when nobody had to work.', 'He’s often mixed up with Chronos, Time, which is why Father Time has a scythe.'],
  },
  rhea: {
    of: 'Mothers and fertility', roman: 'Ops', parents: 'Gaia and Uranus', from: ['gaia', 'uranus'],
    text: 'A Titan, and mother of Hestia, Demeter, Hera, Hades, Poseidon and Zeus. She lost five children to Cronus’s stomach before she found a way to save the sixth.',
    stories: ['She wrapped a stone in baby clothes and gave it to Cronus, who swallowed it.', 'Young warriors danced and clashed their shields to drown out the baby’s crying.', 'She was often seen as the same as Cybele, a great goddess from what is now Turkey, with lions beside her.'],
  },
  oceanus: {
    of: 'The great river round the edge of the world', roman: 'Oceanus, the same', parents: 'Gaia and Uranus', from: ['gaia', 'uranus'],
    text: 'The eldest Titan. The Greeks thought that a river ran all the way round the flat earth, and that every other river and spring came from it. With his sister Tethys he had 3,000 daughters and as many sons.',
    stories: ['He stayed out of the war between the Titans and Zeus, so he wasn’t locked up.', 'The word “ocean” comes from him.'],
  },
  hyperion: {
    of: 'Light from the sky', parents: 'Gaia and Uranus', from: ['gaia', 'uranus'],
    text: 'His name means “the one above”. He’s known mostly for his children with his sister Theia: Helios, the Sun, Selene, the Moon, and Eos, the dawn.',
    stories: ['Homer sometimes uses the name for the Sun himself.', 'Keats’s unfinished poem Hyperion is about the fall of the Titans.', 'One of Saturn’s moons is named after him, and so is the tallest living tree, a redwood in California.'],
  },
  themis: {
    of: 'Divine law, order and custom', roman: 'Justitia', parents: 'Gaia and Uranus', from: ['gaia', 'uranus'],
    text: 'A Titan who took Zeus’s side and became his second wife. She sat by his throne and gave him advice. With him she had the Seasons and, in one version, the Fates.',
    stories: ['She looked after the oracle at Delphi before Apollo.', 'After the great flood she told Deucalion and Pyrrha to throw their mother’s bones over their shoulders. They worked out that she meant stones, which turned into people.', 'The statues of Justice outside courts, with scales, come from her.'],
  },
  mnemosyne: {
    of: 'Memory', roman: 'Moneta', parents: 'Gaia and Uranus', from: ['gaia', 'uranus'],
    text: 'Before writing was common, poets had to remember everything, so memory came first. She spent nine nights with Zeus, and had the nine Muses, who look after poetry, music, dance and history.',
    stories: ['In the underworld the dead could drink from her pool instead of the river of forgetfulness, and remember their lives.', 'The word “mnemonic” is related to her name.'],
  },
  prometheus: {
    of: 'Forethought, and a friend to people', parents: 'The Titan Iapetus and an ocean nymph', from: [],
    text: 'He is said to have made the first people out of clay. When Zeus took fire away from them, he stole it back, hidden in a stalk of fennel.',
    stories: ['Zeus chained him to a rock, where an eagle ate his liver every day. It grew back every night, until Heracles shot the eagle.', 'He tricked Zeus into choosing the bones and fat from a sacrifice, so people could keep the meat.', 'The full title of Frankenstein is Frankenstein; or, The Modern Prometheus.'],
  },
  atlas: {
    of: 'Holding up the sky', parents: 'The Titan Iapetus and an ocean nymph', from: [],
    text: 'Prometheus’s brother. He led the Titans in the war against Zeus, and as a punishment he had to stand at the western edge of the world and hold up the sky for ever. It’s the heavens on his shoulders, not the Earth.',
    stories: ['Heracles held it for him while he fetched the golden apples, then tricked him into taking it back.', 'In another story Perseus showed him Medusa’s head and turned him into the Atlas mountains.', 'A book of maps is named after him, or after a king with the same name. The Atlantic is too.'],
  },
};
