// The Greek Myths learning page: what to say about each answer in the quiz (quizzes/greek-myths/data.js), by its id.
//
//   text      a short summary, in our own words
//   family    who they were, or were related to
//   kin       the ids of others in the quiz it’s linked with
//   stories   the stories: [title, text] for each. Say who everyone is: people read these one at a time
//   fits      where that comes in the wider story
//   know      a fact or two worth knowing, if there’s more to say
//   remember  a way to remember it, if there’s a good one
//
// After a change: npm run check-learn

export const MYTHS = {
  heracles: {
    family: 'Son of Zeus and Alcmene', kin: ['hydra', 'cerberus', 'centaurs'],
    text: 'Heracles, whom the Romans called Hercules, was the strongest man there ever was. He was a son of Zeus, the king of the gods, and Alcmene, a mortal woman. Zeus’s wife Hera hated him for it all his life.',
    stories: [
      ['Why he had to do the labours', 'Hera sent two snakes to kill Heracles in his cradle, and the baby strangled them. When he was a married man in Thebes she sent him mad, and he killed his own children. The oracle at Delphi told him that to make up for it he must serve his cousin Eurystheus, a weak and cowardly king, and do whatever he asked.'],
      ['The twelve labours', 'Eurystheus set Heracles twelve impossible jobs. The first was to kill the lion of Nemea, whose skin no weapon could cut. Heracles strangled it and wore the skin from then on. He killed the many-headed Hydra, cleaned the filthy stables of King Augeas in a day by turning two rivers through them, and fetched the golden apples of the Hesperides while holding up the sky for Atlas. The last was to bring back Cerberus, the dog that guards the dead.'],
      ['How he died', 'Nessus, a centaur, tried to carry off Heracles’s second wife, Deianira, and Heracles shot him with an arrow dipped in the Hydra’s poison. The dying Nessus told her that his blood was a love charm. Years later, afraid of losing her husband, she put it on a shirt for him. It burned him so badly that he climbed on to his own funeral fire. Zeus took him up to Olympus and made him a god.'],
    ],
    fits: 'Heracles belongs to the generation before the Trojan War. He is a great-grandson of the hero Perseus, sailed for a time with Jason in the Argo, and freed Prometheus from his rock. His bow and poisoned arrows were later needed before Troy could fall.',
  },
  perseus: {
    family: 'Son of Zeus and Danaë', kin: ['medusa', 'pegasus'],
    text: 'Perseus was the hero who killed Medusa, the Gorgon whose look turned people to stone. He was a son of Zeus and Danaë, a princess of Argos.',
    stories: [
      ['Thrown into the sea as a baby', 'Danaë’s father, King Acrisius, was told that her son would kill him, so he locked her in a bronze room. Zeus came to her there as a shower of gold. When Perseus was born, the king put mother and baby in a wooden chest and threw it into the sea. It washed up on the island of Seriphos.'],
      ['How he killed Medusa', 'The king of Seriphos wanted Danaë, and sent Perseus away to fetch Medusa’s head, expecting him to die. The gods helped. Athena gave him a polished shield, Hermes a sickle, and nymphs lent him winged sandals, a bag and Hades’s helmet of invisibility. He crept up while Medusa slept, looked only at her reflection, and cut off her head.'],
      ['How he saved Andromeda', 'On the way home Perseus saw a princess, Andromeda, chained to a rock for a sea monster, because her mother had boasted of being more beautiful than the sea nymphs. He killed the monster and married her. Then he turned the king of Seriphos to stone with Medusa’s head.'],
    ],
    fits: 'Perseus is one of the first great heroes, three generations before Heracles, who is his great-grandson. His grandfather had been warned that Perseus would kill him, and it came true in the end: Perseus threw a discus at some games, and it hit an old man in the crowd and killed him. It was his grandfather, Acrisius.',
    know: ['He, Andromeda and her parents are all constellations.'],
  },
  theseus: {
    family: 'Son of the king of Athens, or of Poseidon', kin: ['minotaur', 'daedalus'],
    text: 'Theseus was the great hero of Athens, and later its king. He killed the Minotaur, a monster with a bull’s head that lived in a maze on Crete. His father was King Aegeus of Athens or, some said, the sea god Poseidon.',
    stories: [
      ['How he found his father', 'Theseus grew up with his mother, far from Athens. Aegeus had left a sword and sandals under a rock for the boy to find when he was strong enough to lift it. Theseus took them and walked to Athens, killing bandits on the way. One of them, Procrustes, stretched or cut his guests to fit his bed.'],
      ['How he killed the Minotaur', 'Athens had lost a war to King Minos of Crete, and had to send seven young men and seven young women every few years to be eaten by the Minotaur. Theseus went as one of them. Minos’s daughter Ariadne fell in love with him, and gave him a ball of thread to unwind behind him. He killed the monster and followed the thread out.'],
      ['The mistake that killed his father', 'Theseus took Ariadne with him, then left her asleep on the island of Naxos, where the god Dionysus found her. He had promised his father to change his black sail for a white one if he lived, and forgot. Aegeus saw the black sail, thought that his son was dead, and threw himself into the sea.'],
    ],
    fits: 'Theseus’s story follows on from that of Daedalus, who built the labyrinth, and Poseidon, whose bull was the Minotaur’s father. He lived at the same time as Heracles. As an old man he carried off Helen when she was still a girl, long before Paris did, and her brothers had to fetch her back.',
    know: ['The Aegean Sea is named after his father.'],
  },
  jason: {
    family: 'Heir to the throne of Iolcus', kin: ['heracles', 'orpheus', 'atalanta', 'harpies'],
    text: 'Jason was the captain of the Argonauts, the heroes who sailed to the far end of the Black Sea to bring back the Golden Fleece. He was the rightful king of Iolcus, in northern Greece.',
    stories: [
      ['Why he went', 'Jason’s uncle Pelias had stolen the throne. An oracle had warned Pelias to beware of a man with one sandal, and Jason turned up having lost one in a river. To get rid of him, Pelias promised him the kingdom if he could bring back the Golden Fleece, the skin of a flying ram, which hung in a wood in Colchis, guarded by a dragon.'],
      ['The voyage of the Argo', 'Jason had a ship built, the Argo, and gathered the best heroes in Greece, among them Heracles, Orpheus and, in some lists, Atalanta. They rescued the blind king Phineus from the Harpies. In return he told them how to get between the Clashing Rocks, which crushed any ship that sailed through.'],
      ['How Medea helped him', 'The king of Colchis set Jason deadly tasks: to plough a field with fire-breathing bulls, and fight the armed men who grew from a dragon’s teeth. The king’s daughter Medea, a witch, fell in love with him. Her magic kept him safe and put the dragon to sleep. He took the fleece, and her.'],
      ['How it ended', 'Years later in Corinth, Jason left Medea to marry a princess. Medea killed the bride and then her own two children by him. Jason ended up alone, and died when a piece of the rotten Argo fell on his head.'],
    ],
    fits: 'The voyage of the Argo comes a generation before the Trojan War. Several of the crew are fathers of men who fight there: Peleus is the father of Achilles, and Telamon of Ajax. Medea is a niece of Circe, the witch who turns men into pigs in the Odyssey, the poem about Odysseus’s journey home from the Trojan War.',
  },
  bellerophon: {
    family: 'Grandson of Sisyphus', kin: ['pegasus', 'chimera', 'sisyphus'],
    text: 'Bellerophon was a hero from Corinth who tamed the winged horse Pegasus and killed the Chimera, a fire-breathing monster. He was a grandson of Sisyphus.',
    stories: [
      ['The letter that said to kill him', 'Bellerophon was a guest of King Proetus of Argos. The queen fell in love with him, and when he refused her she told her husband that he had attacked her. Proetus didn’t want to kill a guest, so he sent him to the queen’s father in Lycia with a sealed letter. It said: “Kill the man who brings this.”'],
      ['How he killed the Chimera', 'The king of Lycia didn’t want to kill a guest either, so he sent Bellerophon to fight the Chimera instead: lion in front, goat in the middle and snake behind. The goddess Athena had given Bellerophon a golden bridle, and with it he had caught Pegasus. He shot the monster from the air. After more impossible tasks, the king gave up and let him marry his other daughter.'],
      ['How his pride brought him down', 'Success went to Bellerophon’s head, and he tried to ride Pegasus up to Olympus to join the gods. Zeus sent a fly to sting the horse. Bellerophon was thrown off, and spent the rest of his life lame and alone.'],
    ],
    fits: 'Bellerophon comes after Perseus, whose killing of Medusa brought Pegasus into the world, and two generations before the Trojan War. His grandsons Glaucus and Sarpedon fight for Troy, and Glaucus tells his story in the Iliad, the great poem about the Trojan War.',
  },
  orpheus: {
    family: 'Son of the muse Calliope', kin: ['cerberus', 'jason', 'sirens'],
    text: 'Orpheus was the greatest musician in the world. Animals, trees and even rocks followed him when he played the lyre. His mother was Calliope, the Muse of epic poetry.',
    stories: [
      ['Going to fetch Eurydice', 'On their wedding day, Orpheus’s wife Eurydice trod on a snake and died. He went down to the underworld to get her back. His music sent the guard dog Cerberus to sleep and made even the Furies cry. Hades and Persephone, the king and queen of the dead, said that she could follow him home, as long as he didn’t look back until they were both out.'],
      ['Why he lost her', 'Orpheus walked up in front, hearing nothing behind him. At the very edge of the daylight he couldn’t bear it, and turned round. Eurydice was there, but still in the dark, and she faded away. He wasn’t let in a second time.'],
      ['His own death', 'After losing Eurydice for the second time, Orpheus wouldn’t look at another woman. Some wild followers of Dionysus tore him to pieces, and his head floated down a river, still singing.'],
    ],
    fits: 'Before his wife died Orpheus had sailed with Jason in the Argo, where he drowned out the Sirens by playing louder. That puts him in the generation before the Trojan War. He is one of the few living people to visit the dead and return, with Heracles, Theseus, Odysseus and Aeneas.',
  },
  atalanta: {
    family: 'Left on a mountain by her father, who wanted a son', kin: ['jason'],
    text: 'Atalanta was a huntress who could run faster than any man. Her father had wanted a son and left her on a mountain as a baby, where a bear fed her until hunters took her in.',
    stories: [
      ['The boar of Calydon', 'A king had forgotten to give Artemis her share of a sacrifice, so she sent a huge boar to wreck his land. The best heroes in Greece came to hunt it. Some didn’t want a woman with them, but Atalanta was the first to wound it. Prince Meleager killed it and gave her the skin as a prize. His uncles took it from her, he killed them, and his own mother caused his death in revenge.'],
      ['The race to marry her', 'Atalanta didn’t want to marry. She said that she’d have only a man who could beat her in a race, and that the losers would die. Hippomenes asked Aphrodite, the goddess of love, for help, and she gave him three golden apples. Each time Atalanta drew ahead he rolled one off the track, and she ran to pick it up. He won by a step.'],
      ['Why she was turned into a lion', 'The couple forgot to thank Aphrodite. She made them so mad with love that they lay together in a temple, and the god it belonged to turned them into lions.'],
    ],
    fits: 'Atalanta lived at the time of Jason and the Argonauts, and in some versions sailed with them. The Calydonian boar hunt is one of the few stories that bring all the heroes of that generation together. Her son is one of the seven who later attack Thebes.',
  },
  cadmus: {
    family: 'Brother of Europa', kin: ['oedipus', 'sphinx'],
    text: 'Cadmus was a prince from Phoenicia, now Lebanon, who founded the Greek city of Thebes and was its first king.',
    stories: [
      ['The search for his sister Europa', 'Zeus, in the shape of a white bull, had carried off Cadmus’s sister Europa over the sea to Crete. Their father sent Cadmus to find her and told him not to come back without her. The oracle at Delphi told him to give up, to follow a cow, and to build a city where she lay down.'],
      ['The soldiers who grew from dragon’s teeth', 'At the spot was a spring guarded by a dragon, which belonged to the war god Ares. It killed Cadmus’s men, and he killed it. The goddess Athena told him to sow its teeth in the ground. Armed men sprang up. He threw a stone among them, and they fought one another until only five were left. Those five helped him to build Thebes.'],
      ['What happened to his family', 'Cadmus had to serve Ares for eight years, then married Harmonia, daughter of Ares and Aphrodite. All the gods came to the wedding. But their children and grandchildren had terrible ends: Semele was burned up by Zeus’s lightning, Actaeon was torn apart by his own dogs, and Pentheus by his own mother. In old age Cadmus and Harmonia were turned into snakes.'],
    ],
    fits: 'Cadmus is at the beginning of the stories about Thebes, one of the two great groups of Greek legends, along with Troy. Through Semele he is the grandfather of the god Dionysus. Oedipus, who solved the riddle of the Sphinx, is his great-great-grandson.',
    know: ['The Greeks said that he brought them the alphabet. They did get it from the Phoenicians, in about the 8th century BC.'],
  },
  medusa: {
    family: 'Daughter of sea gods', kin: ['perseus', 'pegasus'],
    text: 'Medusa was a Gorgon, a woman with snakes for hair, whose look turned people to stone. She had two sisters, Stheno and Euryale, who could never die. Medusa was the only one of the three who could.',
    stories: [
      ['Before she was a monster', 'In the oldest stories the Gorgons were born that way, the daughters of sea gods. The Roman poet Ovid tells it differently. In his version Medusa was a beautiful girl with lovely hair. The sea god Poseidon forced himself on her in a temple of Athena, and Athena punished Medusa for it by turning her hair into snakes.'],
      ['How Perseus killed her', 'Perseus, a young hero, was sent to bring back Medusa’s head by a king who wanted him dead. With gifts from the gods he found the sisters asleep. He looked only at Medusa’s reflection in his polished shield and cut off her head. The winged horse Pegasus and a giant, Chrysaor, sprang from her neck: she had been carrying Poseidon’s children.'],
      ['What happened to her head', 'Perseus used the head as a weapon. It turned to stone the king who had sent him and, in one version, the Titan Atlas. Then he gave it to Athena, who wore it on her shield.'],
    ],
    fits: 'Medusa is in the story of Perseus, one of the earliest of the heroes. Her death leads to others: Pegasus goes on to carry Bellerophon against the Chimera, and her blood lets the doctor Asclepius raise the dead.',
    know: ['Her face is the badge of Versace.'],
  },
  minotaur: {
    family: 'Son of Queen Pasiphaë and a bull', kin: ['theseus', 'daedalus'],
    text: 'The Minotaur was a monster with a man’s body and a bull’s head, kept in a maze called the labyrinth on the island of Crete. His real name was Asterion, or starry.',
    stories: [
      ['How he came to be born', 'King Minos of Crete had asked the sea god Poseidon for a bull, as a sign that he should be king, and had promised to sacrifice it. It was so beautiful that he kept it. To punish him, Poseidon made his wife, Queen Pasiphaë, fall in love with the bull. The inventor Daedalus built her a hollow wooden cow to hide in, and the Minotaur was born.'],
      ['Why people were fed to him', 'Minos was ashamed and had Daedalus build the labyrinth to hide the creature. When Minos’s son was killed in Athens, he made war on the city and won. From then on Athens had to send seven young men and seven young women every few years for the Minotaur to eat.'],
      ['How Theseus killed him', 'The third time, Theseus, the son of the king of Athens, went with them. Ariadne was Minos’s daughter, so the Minotaur’s half-sister, but she loved Theseus and gave him a ball of thread to find his way out. He killed the monster with his sword, or with his bare hands.'],
    ],
    fits: 'The Minotaur is in the middle of a set of stories about Crete. They start with Europa, Minos’s mother, whom Zeus carried off as a bull. They go on with Daedalus, the inventor, who is locked up for helping Theseus and escapes on wings with his son Icarus.',
    know: ['The palace of Knossos, with its hundreds of rooms, may have started the idea of the labyrinth.'],
    remember: 'Minos’s bull: Minotaur.',
  },
  cerberus: {
    family: 'Child of Typhon and Echidna', kin: ['heracles', 'orpheus', 'hydra', 'chimera'],
    text: 'Cerberus is the dog that guards the gates of the underworld, the land of the dead. He usually has three heads, with a snake for a tail. He belongs to Hades, the king of the dead. He lets everyone in and no one out.',
    stories: [
      ['How Heracles borrowed him', 'The hero Heracles had to do twelve labours for his cousin King Eurystheus, and the last was to bring Cerberus up from the dead. Hades said that he could take him if he used no weapons. Protected by his lion skin, Heracles squeezed the dog until he gave in, and dragged him up to the daylight. Eurystheus was so frightened that he hid in a jar. Then Heracles took Cerberus back.'],
      ['How others got past him', 'The musician Orpheus sent Cerberus to sleep with his lyre when he came to fetch his dead wife Eurydice. The Sibyl, the prophetess who guided the Trojan hero Aeneas, threw him a drugged cake.'],
    ],
    fits: 'Cerberus’s parents are Typhon, the monster who nearly beat Zeus, and Echidna, half woman and half snake. The Hydra and the Chimera are their children too. Each is killed by a hero, but Cerberus is only borrowed, because he has a job to do.',
    know: ['“A sop to Cerberus” is a small bribe to keep someone quiet.', 'Fluffy, the dog in Harry Potter, is based on him.'],
  },
  hydra: {
    family: 'Child of Typhon and Echidna', kin: ['heracles', 'cerberus', 'chimera'],
    text: 'The Hydra was a giant water snake with many heads, usually nine, which lived in the swamp of Lerna in southern Greece. Its breath and blood were poisonous.',
    stories: [
      ['How Heracles killed it', 'King Eurystheus sent the hero Heracles to kill the Hydra, as the second of his twelve labours. Every time he cut off a head, two more grew. His nephew Iolaus came to help: as Heracles cut, Iolaus burned each neck with a torch so that nothing could grow back. One head could never die, so Heracles buried it under a rock.'],
      ['Why the king said it didn’t count', 'Hera, Zeus’s wife, who had brought up the Hydra to kill Heracles, sent a crab to bite his foot during the fight. He crushed it. Eurystheus then said that the labour didn’t count, because he had had help. That is one reason why ten labours became twelve.'],
      ['How its poison killed Heracles', 'Heracles dipped his arrows in the Hydra’s poison. Years later he shot the centaur Nessus with one. Nessus’s blood, now poisoned as well, was put on a shirt that Heracles wore, and it killed him.'],
    ],
    fits: 'The Hydra was a child of the monsters Typhon and Echidna, and a sister of Cerberus and the Chimera. Its poison goes on to matter at Troy too: one of the arrows, shot by a Greek called Philoctetes, kills the Trojan prince Paris.',
    know: ['The crab was put among the stars as the constellation Cancer.', 'A small water creature that can grow back any part of itself is named after it.'],
  },
  chimera: {
    family: 'Child of Typhon and Echidna', kin: ['bellerophon', 'pegasus', 'cerberus', 'hydra'],
    text: 'The Chimera was a fire-breathing monster made of three animals: a lion in front, a goat in the middle and a snake for a tail. It burned the fields of Lycia, in what is now southern Turkey.',
    stories: [
      ['How Bellerophon killed it', 'The king of Lycia had been sent a letter asking him to kill his guest, the hero Bellerophon, who had been falsely accused of attacking a queen. He sent him to fight the Chimera instead. Nobody could get near it on foot. Bellerophon had tamed the winged horse Pegasus, and flew over it, shooting arrows. In one version he put a lump of lead on his spear and pushed it into the monster’s mouth. Its own breath melted the lead and choked it.'],
    ],
    fits: 'The Chimera was a child of Typhon and Echidna, the parents of most of the great monsters, and a sister of Cerberus and the Hydra. Some say that the Sphinx was its daughter. Its death is the high point of Bellerophon’s story, just before his pride brings him down.',
    know: ['A chimera now means a wild idea, or an animal with cells from two different ones.', 'On a hillside in Turkey, flames of natural gas have burned for thousands of years. They may be where the story came from.'],
  },
  pegasus: {
    family: 'Child of Poseidon and Medusa', kin: ['medusa', 'bellerophon', 'chimera', 'perseus'],
    text: 'Pegasus is the winged horse. His father was Poseidon, god of the sea and of horses, and his mother was Medusa, the Gorgon with snakes for hair.',
    stories: [
      ['How he was born', 'When the hero Perseus cut off Medusa’s head, Pegasus sprang out of her neck and flew away. It wasn’t Perseus who rode him in the Greek stories, though many paintings and films show that. Perseus had winged sandals.'],
      ['Bellerophon’s horse', 'The goddess Athena gave a golden bridle to Bellerophon, a hero from Corinth. With it he caught Pegasus as he drank at a spring, and rode him to kill the Chimera, a fire-breathing monster. When Bellerophon tried to fly up to join the gods, Zeus sent a fly to sting Pegasus, who threw him off.'],
      ['The poets’ spring', 'Where Pegasus struck Mount Helicon with his hoof, a spring came out. It was sacred to the Muses, and anyone who drank from it was inspired to write poetry.'],
    ],
    fits: 'Pegasus links two heroes: born in the story of Perseus and tamed in that of Bellerophon. After that he lives with the gods, and carries Zeus’s thunderbolts.',
    know: ['The great square of Pegasus is easy to see in the autumn sky.'],
  },
  polyphemus: {
    family: 'Son of Poseidon', kin: ['odysseus'],
    text: 'Polyphemus was a Cyclops, a giant with one eye. He was a son of the sea god Poseidon, and kept sheep on an island, alone in a cave.',
    stories: [
      ['How he trapped Odysseus', 'Odysseus, sailing home from the Trojan War, went into the cave with twelve men to see who lived there. Polyphemus came back with his sheep and closed the door with a rock that nobody else could move. He ate two of the men at each meal.'],
      ['How Odysseus escaped', 'Odysseus gave Polyphemus strong wine, and told him that his name was Nobody. When the giant was asleep, the men drove a burning stake into his eye. He shouted to the other Cyclopes that Nobody was hurting him, so they went away. In the morning the men escaped by hanging on underneath his sheep as he let them out to graze.'],
      ['Why Odysseus was cursed', 'Safe on his ship, Odysseus couldn’t resist shouting his real name. Polyphemus prayed to his father, Poseidon, that Odysseus should never get home or, if he did, late, alone and in trouble.'],
    ],
    fits: 'Polyphemus comes near the start of the Odyssey, the poem about Odysseus’s journey home, and he’s the reason for much of what follows. Poseidon grants his son’s prayer: Odysseus loses all his ships and men, and takes ten years to get back to Ithaca.',
    know: ['In another story he is a clumsy, lovesick shepherd who sings to the sea nymph Galatea.'],
  },
  sphinx: {
    family: 'Child of Typhon or of the Chimera', kin: ['oedipus', 'cadmus'],
    text: 'The Sphinx was a monster with a woman’s head, a lion’s body and wings. She sat on a rock outside the city of Thebes and killed everyone who couldn’t answer her riddle.',
    stories: [
      ['The riddle', 'The Sphinx asked: “What goes on four feet in the morning, two at noon and three in the evening?” Nobody knew, and she ate them one by one, including the queen’s nephew. Thebes had just lost its king, Laius, who had been killed on the road. The throne and the widowed queen, Jocasta, were promised to anyone who could beat her.'],
      ['How Oedipus solved it', 'Oedipus, a stranger who had been brought up in Corinth, said that it was a man: he crawls as a baby, walks upright when he’s grown, and leans on a stick when he’s old. The Sphinx threw herself off her rock. Oedipus became king and married Jocasta. He didn’t know that she was his mother, or that the man he had killed on the road was Laius, his father.'],
    ],
    fits: 'The Sphinx is part of the story of Thebes, the city that Cadmus founded. She was sent as a punishment, by Hera in most versions. Beating her looks like Oedipus’s great success, but it’s the step that ruins him.',
    know: ['The Egyptian sphinx is much older, and is usually a man with no wings.'],
    remember: 'A baby crawls, and an old man has a stick.',
  },
  scylla: {
    family: 'Once a sea nymph', kin: ['charybdis', 'circe', 'odysseus'],
    text: 'Scylla was a sea monster with six heads on long necks, and twelve feet. She lived in a cave high in a cliff, on one side of a narrow strait. The whirlpool Charybdis was on the other side.',
    stories: [
      ['How she caught six of Odysseus’s men', 'Odysseus had to sail through the strait on his way home from Troy. The witch Circe had warned him to keep to Scylla’s side: it was better to lose six men than the whole ship. He didn’t tell the crew. While they were all staring at the whirlpool, Scylla snatched six of them, one for each mouth. He said that their cries were the worst thing he met on all his travels.'],
      ['How she became a monster', 'Scylla had once been a beautiful sea nymph. Glaucus, a sea god, loved her, and asked Circe for a potion to win her. Circe wanted Glaucus for herself, so she poisoned the water where Scylla bathed, and she turned into a monster from the waist down.'],
    ],
    fits: 'In the Odyssey, the poem about Odysseus’s journey home from the Trojan War, Scylla comes straight after the Sirens and just before the island where the crew eat the cattle of the Sun, which costs them their lives. Jason and the Trojan Aeneas both had to pass or avoid the same strait.',
    know: ['The strait is said to be the one between Italy and Sicily.'],
  },
  charybdis: {
    family: 'Daughter of Poseidon and the Earth', kin: ['scylla', 'odysseus'],
    text: 'Charybdis was a monster in the shape of a whirlpool. She lay on one side of a narrow strait, across from the six-headed Scylla. Three times a day she sucked down the sea, and three times she spat it out again.',
    stories: [
      ['How Odysseus avoided her', 'Odysseus, sailing home from Troy, had been warned by the witch Circe that not even the sea god Poseidon could save a ship from Charybdis. He steered close to Scylla instead, and lost six men.'],
      ['How he met her again', 'Soon after, Odysseus’s crew killed the sacred cattle of the Sun, and Zeus smashed the ship with a thunderbolt. Everyone died except Odysseus. He was blown back to the strait on a piece of the wreck. As Charybdis swallowed it he jumped and caught hold of a fig tree above her. He hung on like a bat until she threw up the timber again, then dropped on to it and paddled away.'],
    ],
    fits: 'Charybdis is in the last part of Odysseus’s voyage. After her he has no ship and no men, and drifts to the island of the nymph Calypso, who keeps him for seven years. In later stories she was a daughter of Poseidon and Gaia, turned into a whirlpool by Zeus for being greedy.',
    know: ['“Between Scylla and Charybdis” is a grander way to say between a rock and a hard place.'],
  },
  sirens: {
    family: 'Daughters of a river god', kin: ['odysseus', 'orpheus'],
    text: 'The Sirens were singers on an island whose song was so beautiful that sailors who heard it could never leave. The shore was covered with the bones of men. They were part woman and part bird, not fish.',
    stories: [
      ['How Odysseus heard them and lived', 'The witch Circe told Odysseus how to pass the Sirens on his way home from Troy. He filled his men’s ears with wax. He wanted to hear the song himself, so he had them tie him to the mast and told them not to let him go, whatever he said. The Sirens promised to tell him everything that happened at Troy, and everything on earth. He begged to be freed, and the men tied him tighter.'],
      ['How Orpheus beat them', 'A generation earlier Jason and the Argonauts had passed the same island. The musician Orpheus played his lyre so loudly that he drowned out the song. Only one man jumped overboard.'],
    ],
    fits: 'The Sirens come after Circe’s island in the Odyssey, the poem about Odysseus’s journey home from the Trojan War, and just before Scylla and Charybdis. In one story they had been friends of Persephone, and were given wings to search for her when Hades carried her off.',
    know: ['The loud kind of siren is named after them.'],
  },
  harpies: {
    family: 'Daughters of a sea god, sisters of Iris', kin: ['jason'],
    text: 'The Harpies were winged women who snatched people and things away. Their name means snatchers, and they began as spirits of the sudden winds. They were sisters of Iris, the goddess of the rainbow.',
    stories: [
      ['The blind king they starved', 'Phineus, a king in Thrace, could see the future, and told people too much of it. As a punishment Zeus blinded him and sent the Harpies. Each time he sat down to eat they swooped down, stole his food and fouled what was left, so that he was always starving.'],
      ['How they were chased away', 'Jason and his crew, the Argonauts, stopped at Phineus’s home on their way to find the Golden Fleece. Two of them, Zetes and Calais, were sons of the North Wind and had wings. They chased the Harpies across the sea until Iris came and swore that her sisters would leave Phineus alone. He thanked Jason by telling him how to get through the Clashing Rocks.'],
    ],
    fits: 'The Harpies are on the outward voyage of the Argo, and they are why the Argonauts get the advice that saves them. Years later Aeneas, on his way from Troy to Italy, meets them too. Their leader tells him that he’ll be hungry enough to eat his tables before he finds his new home.',
  },
  centaurs: {
    family: 'Children of Ixion and a cloud', kin: ['heracles', 'achilles', 'jason'],
    text: 'The centaurs were a people who were men down to the waist and horses below. They lived in the mountains of Thessaly in northern Greece, and most were wild and drunken. Chiron was the wise one.',
    stories: [
      ['Where they came from', 'Ixion, a king, was invited to dine with the gods and tried to seduce Hera, Zeus’s wife. Zeus made a cloud in her shape, and Ixion slept with that. The centaurs came from it. Ixion was tied to a burning wheel that turns for ever.'],
      ['The wedding they ruined', 'The centaurs’ neighbours, the Lapiths, invited them to the wedding of their king, Pirithous. The guests weren’t used to wine, got drunk and tried to carry off the bride. In the battle that followed they were beaten, with the help of Theseus, the king’s best friend.'],
      ['Two famous centaurs: Chiron and Nessus', 'Chiron had a different father, the Titan Cronus, and was kind and learned. He taught Achilles, Jason and the doctor Asclepius. Heracles hit him by accident with a poisoned arrow, and he gave up his endless life to escape the pain. Another centaur, Nessus, tried to carry off Heracles’s wife, and caused the hero’s death with his poisoned blood.'],
    ],
    fits: 'The centaurs turn up all through the age of heroes, both as friends and as enemies. Chiron is the wise teacher of one hero after another, and the rest show what happens when people lose control.',
    know: ['The fight at the wedding is carved on the Parthenon.'],
  },
  pandora: {
    family: 'Made of clay by Hephaestus',
    text: 'Pandora was the first woman, made by the gods to punish people for having fire. Her name means all gifts, because each god gave her something.',
    stories: [
      ['Why she was made', 'The Titan Prometheus had stolen fire from the gods and given it to people, who were all men until then. Zeus had Hephaestus, the blacksmith god, shape a woman out of clay. Athena dressed her, Aphrodite made her beautiful, and Hermes gave her a cunning mind. Then she was sent to Prometheus’s brother, Epimetheus, whose name means afterthought. Prometheus had told him never to accept a present from Zeus. He took her anyway, and married her.'],
      ['The jar', 'Pandora had a great jar with her. When she lifted the lid, sickness, hard work, old age and every other trouble flew out into the world. She got the lid back on just in time to keep one thing in: hope. People have argued ever since whether that was a kindness or one more cruelty.'],
    ],
    fits: 'Pandora comes near the start, soon after Zeus has beaten the Titans, and explains why life is hard. Her daughter Pyrrha and Prometheus’s son Deucalion are the couple who live through the great flood, and all the Greeks were said to come from them.',
    know: ['It was a jar until the 16th century, when the scholar Erasmus translated the word as box.'],
  },
  daedalus: {
    family: 'Father of Icarus', kin: ['icarus', 'minotaur', 'theseus'],
    text: 'Daedalus was the greatest inventor and craftsman in the Greek stories. He came from Athens, but did his most famous work on Crete for King Minos. Icarus was his son.',
    stories: [
      ['Why he left Athens', 'Daedalus’s nephew was his pupil, and invented the saw by copying a fish’s backbone. Daedalus was so jealous that he pushed him off the Acropolis, and had to leave the city.'],
      ['What he made on Crete', 'Minos’s queen, Pasiphaë, had been made to fall in love with a bull. Daedalus built the hollow cow that she hid in to get near it. When her child, the Minotaur, was born with a bull’s head, he built the labyrinth to hold him. Later he told Ariadne, the king’s daughter, how Theseus could find his way out with a ball of thread.'],
      ['How he and Icarus escaped', 'Minos locked up Daedalus and Icarus for that. The king watched the sea, so Daedalus made wings out of feathers and wax. They flew away, but Icarus went too near the sun, the wax melted and he drowned. Daedalus went on to Sicily.'],
      ['How the king tracked him down', 'King Minos hunted for Daedalus by asking every king whether anyone could pass a thread through a spiral shell. In Sicily someone did, by tying it to an ant. Minos knew that it could only be Daedalus. But the king there wouldn’t give him up, and his daughters killed Minos in his bath with boiling water.'],
    ],
    fits: 'Daedalus holds the Cretan stories together: he has a hand in the birth of the Minotaur, his prison and his death. They all happen in the lifetime of Theseus, a generation or so before the Trojan War.',
    remember: 'The Irish writer James Joyce named his character Stephen Dedalus after him.',
  },
  icarus: {
    family: 'Son of Daedalus', kin: ['daedalus'],
    text: 'Icarus was the boy who flew too close to the sun. He was the son of Daedalus, the great inventor.',
    stories: [
      ['The flight', 'King Minos of Crete had locked the two of them up, because Daedalus had helped the hero Theseus to escape from the labyrinth. Daedalus made two pairs of wings from feathers and wax. He told his son to keep to the middle way: too low and the sea would make the feathers wet, too high and the sun would melt the wax. At first Icarus followed him. Then he began to enjoy it, and climbed higher and higher. The wax melted, the feathers fell out, and he dropped into the sea.'],
      ['What his father did', 'Daedalus called his name and then saw the feathers on the water. He buried him on the nearest island. The Roman poet Ovid adds that a partridge watched and was glad: it was the nephew whom Daedalus had once pushed off a cliff, turned into a bird.'],
    ],
    fits: 'Icarus’s death is the end of the family’s time on Crete. It comes after Theseus has killed the Minotaur, and leaves Daedalus to go on to Sicily alone. For the Greeks it was a lesson about keeping to the middle.',
    know: ['The island of Icaria and the sea round it are named after him.', 'In a famous painting of it, long said to be by Bruegel, all you can see of him is a pair of legs, and nobody notices.'],
  },
  narcissus: {
    family: 'Son of a river god and a nymph', kin: ['echo'],
    text: 'Narcissus was a young man so beautiful that everyone who saw him fell in love with him. He cared for none of them. His father was a river god and his mother a nymph.',
    stories: [
      ['What the prophet said about him', 'When Narcissus was born, his mother asked Tiresias, a blind prophet, whether he would live to be old. “If he never knows himself,” he said.'],
      ['How he fell in love with himself', 'When Narcissus was sixteen the nymph Echo fell in love with him. He pushed her away, as he had all the others. One of those he had hurt prayed that he might love and never be loved back. Nemesis, the goddess who punishes pride, heard it. Narcissus lay down to drink at a still pool, saw his own face and fell in love with it. Every time he reached out, it broke up. He couldn’t leave, and wasted away. A white and yellow flower was found where he had been.'],
    ],
    fits: 'The best-known version is by the Roman poet Ovid, who was the first to put Narcissus and Echo together. In his poem it comes among the stories about Thebes, and shows that Tiresias, who will later tell Oedipus the truth, is never wrong.',
    know: ['Narcissism, being in love with yourself, is named after him.'],
  },
  echo: {
    family: 'A mountain nymph', kin: ['narcissus'],
    text: 'Echo was a mountain nymph who could only repeat the last words that someone else had said.',
    stories: [
      ['How she lost her own words', 'Zeus used to visit the nymphs in the hills. When his wife Hera came looking for him, Echo kept her talking with long stories until the others had got away. Hera found out. She took away Echo’s power to speak first, and left her only the ends of other people’s sentences.'],
      ['Echo and Narcissus', 'Echo fell in love with Narcissus, a beautiful young man who was out hunting, and followed him through the woods. He heard something and called: “Is anyone here?” “Here!” she said. “Let us meet!” “Let us meet!” She ran to put her arms round him, and he told her that he would rather die. She hid in caves, and faded until only her bones and voice were left. The bones turned to stone.'],
      ['The end of Narcissus', 'Echo was there when Narcissus died beside the pool, in love with his own reflection. When he said goodbye to it, she said goodbye too.'],
    ],
    fits: 'Echo’s is one of many stories in which Hera punishes someone for Zeus’s affairs, such as Io and Semele. Another version has her chased by the god Pan. The Romans’ poet Ovid joined her story to that of Narcissus: she has no self but others, and he has no one but himself.',
  },
  midas: {
    family: 'King of Phrygia, now in Turkey',
    text: 'Midas was the king of Phrygia, in what is now Turkey. He is famous for turning everything he touched into gold.',
    stories: [
      ['The golden touch', 'Silenus, the fat old teacher of the wine god Dionysus, got drunk and was lost. Midas looked after him for ten days and took him back. Dionysus offered him any wish in return, and he asked that everything he touched should turn to gold. He was delighted, until his bread and wine turned to gold in his mouth. Starving, he begged for it to be taken back. Dionysus told him to wash in the River Pactolus, which had gold in its sand ever after.'],
      ['Why he had donkey’s ears', 'Later Midas heard a contest between Pan, who played his pipes, and Apollo, the god of music, with his lyre. Everyone chose Apollo except Midas. Apollo gave him the ears of a donkey. He hid them under a turban, and only his barber knew. The barber couldn’t keep it to himself, so he whispered it into a hole in the ground. Reeds grew there, and when the wind blew they said: “King Midas has donkey’s ears.”'],
    ],
    fits: 'Midas isn’t part of the long stories, such as the Trojan War. His two stories tie him to three gods, Dionysus, Apollo and Pan, and in both he makes a foolish choice. The daughter who turns to gold isn’t in the Greek story: Nathaniel Hawthorne made it popular in 1852.',
    know: ['There was a real King Midas of Phrygia, in the 8th century BC.'],
  },
  sisyphus: {
    family: 'King of Corinth', kin: ['tantalus', 'bellerophon'],
    text: 'Sisyphus was the first king of Corinth, and the craftiest of men. He is in the underworld, pushing a rock up a hill for ever.',
    stories: [
      ['How he cheated death', 'Zeus had carried off a river god’s daughter, and Sisyphus told her father where she was. Zeus sent Thanatos, or death, to fetch him. Sisyphus asked how the chains worked, and locked Thanatos up in them. Nobody could die until Ares, the god of war, set him free.'],
      ['How he cheated death a second time', 'Sisyphus was taken to the underworld, but he’d told his wife not to bury him. He complained to Persephone, the queen of the dead, about his wicked wife, and was allowed up to scold her. Once he was home he simply stayed, and lived to be old.'],
      ['The rock he has to push for ever', 'When Sisyphus died in the end, the gods made sure that he would be kept busy. He has to roll a huge rock to the top of a hill. Just before it gets there it always rolls down again.'],
    ],
    fits: 'Sisyphus comes early in the age of heroes: Bellerophon, who rode Pegasus, is his grandson. Some said that he was the real father of Odysseus too, and that Odysseus got his cunning from him. Odysseus sees him at his rock when he visits the dead, next to Tantalus.',
    know: ['The French writer Albert Camus said that we must imagine Sisyphus happy.'],
  },
  tantalus: {
    family: 'Son of Zeus, ancestor of Agamemnon', kin: ['sisyphus', 'agamemnon', 'menelaus'],
    text: 'Tantalus was a rich king, a son of Zeus, who was allowed to eat with the gods. He is in the underworld, for ever hungry and thirsty.',
    stories: [
      ['The son he served to the gods', 'Tantalus wanted to find out whether the gods really knew everything. He killed his own son, Pelops, cooked him and served him to them. They all knew at once except Demeter. She was grieving for her daughter Persephone, and ate a bit of the shoulder. The gods put Pelops back together and gave him a new shoulder made of ivory.'],
      ['How he was punished', 'Tantalus stands in a pool of water up to his chin. When he bends to drink, it drains away. Branches heavy with pears, apples and figs hang over him, and the wind blows them out of reach each time he puts out his hand.'],
    ],
    fits: 'Tantalus’s crime starts the curse on the most unlucky family in Greek myth. Pelops cheats to win his wife. His sons Atreus and Thyestes hate each other, and Atreus serves Thyestes his own children. Atreus’s sons are Agamemnon and Menelaus, who lead the Greeks to Troy, and Agamemnon is murdered by his wife.',
    remember: 'Tantalise comes from his name.',
  },
  oedipus: {
    family: 'Son of the king and queen of Thebes', kin: ['sphinx', 'cadmus'],
    text: 'Oedipus was a king of Thebes who killed his father and married his mother without knowing it. Everything that people did to stop it made it happen.',
    stories: [
      ['The prophecy', 'Laius and Jocasta, King and Queen of Thebes, were told that their son would kill his father. They had the baby’s ankles pinned and gave him to a shepherd to leave on a mountain. The shepherd felt sorry for him, and he was brought up by the king and queen of Corinth as their own. That’s how he got his name, which means swollen foot.'],
      ['How he killed his father', 'When Oedipus grew up, the oracle at Delphi told him that he would kill his father and marry his mother. He thought that it meant his parents in Corinth, so he never went back. On the road he quarrelled with an old man in a chariot and killed him. It was Laius.'],
      ['How he learned the truth', 'At Thebes Oedipus solved the riddle of the Sphinx, a monster that was eating the people. As a reward he was made king and married the widowed queen, Jocasta. They had four children. Years later a plague came, and the oracle said that Laius’s killer must be found. Oedipus swore to find him, and did. Jocasta hanged herself, and he put out his own eyes with the pins of her dress.'],
    ],
    fits: 'Oedipus is the centre of the stories about Thebes, the city founded by his ancestor Cadmus. After him his two sons kill each other fighting for the throne, and his daughter Antigone dies for burying one of them. Three plays by Sophocles tell the story.',
    know: ['Freud named the Oedipus complex after him.'],
  },
  arachne: {
    family: 'Daughter of a dyer in Lydia, now in Turkey',
    text: 'Arachne was a girl from Lydia, in what is now Turkey, who was so good at weaving that she thought herself better than Athena, the goddess who had invented it. Her father was a dyer of wool.',
    stories: [
      ['How she challenged Athena', 'People came from all over to watch Arachne work, and said that Athena must have taught her. She said that nobody had, and that she’d beat the goddess in a contest. Athena came disguised as an old woman to tell her to say sorry. Arachne laughed at her, and Athena showed who she was.'],
      ['How she became a spider', 'Athena wove the gods in their glory, and in the corners what happens to people who defy them. Arachne wove the gods behaving badly: Zeus tricking Leda as a swan, Europa as a bull and Danaë as a shower of gold. Athena could find no fault in it. She tore it to pieces and beat Arachne with her shuttle. Arachne tried to hang herself, and Athena, half sorry, turned her into a spider, hanging from a thread and weaving for ever.'],
    ],
    fits: 'Arachne’s story comes from the Metamorphoses, by the Roman poet Ovid. It’s one of a set about people who dared to compete with gods. The next one is Niobe, who boasted about her children and lost them all to Apollo and Artemis.',
    know: ['Spiders and their relations are called arachnids after her.'],
    remember: 'Arachnophobia is a fear of spiders.',
  },
  helen: {
    family: 'Daughter of Zeus and Leda, wife of Menelaus', kin: ['menelaus', 'paris', 'agamemnon'],
    text: 'Helen was the most beautiful woman in the world, and the reason for the Trojan War. She was a daughter of Zeus and Leda, Queen of Sparta, and the wife of King Menelaus.',
    stories: [
      ['Born from an egg', 'Zeus came to Leda as a swan, and Helen hatched from an egg. Her brothers were the twins Castor and Pollux, and her sister was Clytemnestra, who married Agamemnon.'],
      ['The promise the Greek kings made', 'Every king in Greece wanted to marry Helen. Odysseus thought of a way to stop them fighting: all of them swore to defend whichever man she chose. She married Menelaus, who became King of Sparta.'],
      ['How she went to Troy', 'Aphrodite, the goddess of love, had promised Helen to Paris, a prince of Troy, for judging her the fairest of the goddesses. He came to Sparta as a guest and left with Helen. Whether she wanted to go has been argued about ever since. Menelaus called on the others to keep their oath, and more than a thousand ships sailed to get her back.'],
      ['What happened to her afterwards', 'After ten years Troy fell. Menelaus meant to kill her, but when he saw her he dropped his sword. They went home, and in the Odyssey, the poem about Odysseus’s journey home from the Trojan War, they are living quietly in Sparta.'],
    ],
    fits: 'Helen is at the centre of the Trojan War, the biggest story in Greek myth. The kings and heroes of Greece and Troy are all drawn into it because of her.',
    know: ['“The face that launched a thousand ships” is from Christopher Marlowe’s play Doctor Faustus.'],
  },
  paris: {
    family: 'Son of Priam, brother of Hector', kin: ['helen', 'hector', 'priam', 'achilles', 'cassandra', 'menelaus'],
    text: 'Paris was a prince of Troy, the son of King Priam and Queen Hecuba, and a younger brother of Hector. By taking Helen from her husband he started the Trojan War.',
    stories: [
      ['The dream before he was born', 'Before Paris was born, his mother dreamed that she had given birth to a burning torch that set fire to Troy. The baby was left on Mount Ida to die, but a shepherd brought him up.'],
      ['How he chose between three goddesses', 'Eris, the goddess of quarrels, hadn’t been invited to a wedding, so she threw in a golden apple marked “for the fairest”. Hera, Athena and Aphrodite each claimed it, and Zeus told Paris to choose. Hera offered him power, and Athena victory in war. Aphrodite offered him the most beautiful woman in the world, and he gave her the apple. The woman was Helen, the wife of King Menelaus of Sparta. Paris went to stay with them, and took her home with him.'],
      ['What he did in the war', 'Paris wasn’t much of a fighter. When he fought Menelaus man to man he was losing, until Aphrodite hid him in a mist and carried him off to his bedroom. But it was his arrow, guided by the god Apollo, that killed Achilles.'],
    ],
    fits: 'Paris comes at the very start of the Trojan War, and dies shortly before its end, hit by one of the poisoned arrows that had belonged to Heracles. His mother’s dream came true: Troy burned because of him.',
    remember: 'The city in France isn’t named after him.',
  },
  menelaus: {
    family: 'Brother of Agamemnon, husband of Helen', kin: ['helen', 'agamemnon', 'paris', 'tantalus'],
    text: 'Menelaus was the king of Sparta and the husband of Helen, whom the Trojan prince Paris took away. His elder brother was Agamemnon, King of Mycenae.',
    stories: [
      ['How he raised an army', 'All the men who had wanted to marry Helen had sworn to help the one she chose. When Paris carried her off, Menelaus and Agamemnon went round Greece making them keep their word. That is why Odysseus, Ajax and the rest had to go to a war that wasn’t theirs.'],
      ['His fight with Paris', 'In the tenth year of the war the two sides agreed that Menelaus and Paris should fight for Helen, and save everyone else. Menelaus was dragging Paris off by the strap of his helmet when Aphrodite broke it and hid Paris in a mist. Then a Trojan shot an arrow at Menelaus, and the war went on.'],
      ['How he got Helen back', 'Menelaus was one of the men inside the wooden horse. He found Helen as Troy burned, and forgave her. They were blown off course to Egypt, and took eight years to get home.'],
    ],
    fits: 'Menelaus is the injured husband at the heart of the Trojan War, though his brother is in charge. They are grandsons of Pelops and great-grandsons of Tantalus. While Agamemnon goes home to be murdered, Menelaus gets his old life back. In the Odyssey, the poem about Odysseus’s journey home from the Trojan War, Odysseus’s son Telemachus visits him to ask for news of his father.',
  },
  agamemnon: {
    family: 'King of Mycenae, brother of Menelaus', kin: ['menelaus', 'cassandra', 'achilles', 'tantalus'],
    text: 'Agamemnon was the king of Mycenae and the leader of the whole Greek army in the Trojan War. He was the elder brother of Menelaus, whose wife Helen had been taken to Troy.',
    stories: [
      ['Why he sacrificed his daughter', 'The Greek fleet was ready to sail, but there was no wind, because Agamemnon had offended the goddess Artemis. He was told to sacrifice his eldest daughter, Iphigenia. He sent for her, saying that she was to marry Achilles, and had her killed at the altar. In some versions Artemis saved her. Her mother, Clytemnestra, never forgave him.'],
      ['His quarrel with Achilles', 'In the tenth year of the war Agamemnon had to give up a captured woman, so he took one, Briseis, from Achilles, his best fighter. Achilles refused to fight any more, and the Greeks nearly lost. The Iliad, the great poem about the Trojan War, is the story of that quarrel.'],
      ['How he was murdered', 'Agamemnon won the war and went home with the Trojan princess Cassandra as his slave. Clytemnestra had been living with his cousin Aegisthus. She welcomed him, threw a robe over him in his bath like a net, and killed him.'],
    ],
    fits: 'Agamemnon carries the curse of his family, which began when his great-grandfather Tantalus served his own son to the gods. After his death his son Orestes kills Clytemnestra in revenge and is hunted by the Furies, until a court in Athens sets him free. Aeschylus’s three plays, the Oresteia, tell it.',
    know: ['A gold mask found at Mycenae is called the Mask of Agamemnon, but it’s about 300 years older than the time of the war.'],
  },
  achilles: {
    family: 'Son of Peleus and the sea nymph Thetis', kin: ['patroclus', 'hector', 'agamemnon', 'paris', 'centaurs'],
    text: 'Achilles was the greatest of the Greek fighters in the Trojan War. His father was Peleus, a mortal king, and his mother was Thetis, a sea nymph.',
    stories: [
      ['Why only his heel could be hurt', 'Achilles’s mother, the sea nymph Thetis, wanted to make her baby safe from every wound, so she dipped him in the Styx, the river of the underworld. She held him by the heel, and it stayed dry. She knew that he would have either a long, quiet life or a short, famous one. When the war came she hid him on an island dressed as a girl, but Odysseus laid out jewels and weapons, and Achilles picked up the weapons.'],
      ['Why he stopped fighting, and why he began again', 'In the tenth year of the war the leader of the army, Agamemnon, took away Achilles’s captive, Briseis. Achilles stayed in his tent, and the Trojans pushed the Greeks back to their ships. His dearest friend, Patroclus, went out in Achilles’s armour and was killed by Hector, the best of the Trojans. Achilles went back to fight, killed Hector and dragged his body behind his chariot. Only when Hector’s old father, King Priam, came alone to his tent and begged did he give the body back.'],
      ['How he died', 'Not long afterwards Paris, Hector’s brother, shot an arrow. The god Apollo guided it to Achilles’s heel.'],
    ],
    fits: 'Achilles is the main character of the Iliad, the great poem about the Trojan War, which covers only a few weeks near the end of the ten-year war. The war has its beginnings at his parents’ wedding, where the goddess Eris threw in the golden apple that three goddesses quarrelled over. He dies before Troy falls, and Odysseus later meets his ghost, who says that he’d rather be a poor man’s slave alive than king of all the dead.',
    know: ['The tendon above the heel is named after him. The story of the heel isn’t in Homer: it was written down much later.'],
  },
  patroclus: {
    family: 'Closest friend of Achilles', kin: ['achilles', 'hector'],
    text: 'Patroclus was the closest friend of Achilles, the best of the Greek fighters in the Trojan War. They had grown up together, and many Greeks thought that they were lovers.',
    stories: [
      ['Why he wore Achilles’s armour', 'Achilles was refusing to fight, because the Greek leader, Agamemnon, had insulted him. The Trojans had reached the ships and were setting them on fire. Patroclus begged Achilles to let him wear his famous armour, so that the Trojans would think that he was back. Achilles agreed, but told him to go no further than the ships.'],
      ['How he was killed', 'The disguise worked, and Patroclus killed Sarpedon, a son of Zeus. Then he forgot the warning and chased the Trojans to the city walls. The god Apollo knocked off his helmet, a Trojan wounded him, and Hector, the son of the Trojan king, finished him off and took the armour.'],
      ['What it led to', 'Achilles was wild with grief. He gave up his quarrel, went out to kill Hector, and held great games at his friend’s funeral. When Achilles died, their ashes were put in the same urn.'],
    ],
    fits: 'Patroclus’s death is the turning point of the Iliad, the great poem about the Trojan War. Until Patroclus dies, Achilles is angry with his own side. Afterwards he is angry with Hector, and from there it leads to Hector’s death, his own, and the fall of Troy.',
  },
  hector: {
    family: 'Son of Priam, brother of Paris', kin: ['achilles', 'patroclus', 'priam', 'paris', 'cassandra'],
    text: 'Hector was the eldest son of King Priam of Troy, and the best fighter on the Trojan side. He was the brother of Paris, whose theft of Helen had started the war.',
    stories: [
      ['His goodbye to his wife and son', 'In the Iliad, the great poem about the Trojan War, Hector goes back into the city and meets his wife, Andromache, on the walls. She begs him not to go out again. He says that he knows Troy will fall one day, but that he’d be ashamed to stay behind. Their baby son is frightened by the plume on his helmet, so he takes it off, laughs and kisses him.'],
      ['How he killed Patroclus', 'Achilles, the best of the Greeks, was refusing to fight. His friend Patroclus came out wearing Achilles’s armour, and Hector killed him and took it. That brought Achilles back, in a rage.'],
      ['How Achilles killed him', 'Hector waited for Achilles alone outside the gate, then lost his nerve and ran. Achilles chased him three times round the city. The goddess Athena tricked Hector into stopping, by taking the shape of his brother. Achilles killed him, tied him to his chariot and dragged him through the dust. After twelve days old King Priam went to beg for his son’s body, and brought him home.'],
    ],
    fits: 'The Iliad ends with Hector’s funeral, before the war is over. With him gone, Troy has no real hope. After it falls, the Greeks throw his little son from the walls so that he can’t grow up to take revenge.',
    remember: 'To hector someone means to bully them, which is unfair on him.',
  },
  priam: {
    family: 'Father of Hector, Paris and Cassandra', kin: ['hector', 'paris', 'cassandra', 'achilles'],
    text: 'Priam was the old king of Troy during the Trojan War. He had fifty sons, among them Hector and Paris, and many daughters, including Cassandra. His queen was Hecuba.',
    stories: [
      ['His kindness to Helen', 'When his son Paris came back with Helen, the stolen wife of King Menelaus, Priam let her stay, and was always kind to her. In the Iliad, the great poem about the Trojan War, he says that he blames the gods for the war and not her.'],
      ['How he got his son’s body back', 'Achilles had killed Hector and wouldn’t give up his body. Priam drove to the Greek camp by night with a cart full of treasure, led by the god Hermes. He knelt and kissed Achilles’s hands, the hands that had killed his sons, and asked him to think of his own father. They wept together, and Achilles gave him the body and twelve days’ peace for the funeral.'],
      ['How he died', 'When the Greeks came out of the wooden horse, Priam put on his old armour. Achilles’s son Neoptolemus killed him at the altar of Zeus in his own palace.'],
    ],
    fits: 'Priam’s life covers the whole of Troy’s story. As a boy he lived through its first capture, by Heracles, who had been cheated by Priam’s father. He made it rich, then lost it all. His visit to Achilles is the end of the Iliad, and his death is told in the Aeneid, a later Roman poem by Virgil.',
    know: ['Treasure that Heinrich Schliemann found at Troy was named after him, but it’s about 1,000 years too old.'],
  },
  cassandra: {
    family: 'Daughter of Priam', kin: ['priam', 'hector', 'paris', 'agamemnon'],
    text: 'Cassandra was a princess of Troy, a daughter of King Priam and a sister of Hector and Paris. She could see the future, and nobody ever believed her.',
    stories: [
      ['Why nobody believed her', 'The god Apollo fell in love with Cassandra and gave her the power of prophecy. When she still said no, he couldn’t take back his gift, so he spat in her mouth: she would always be right, and always be ignored.'],
      ['Her warnings about Troy', 'Cassandra warned that Paris would destroy the city. She said that going to Sparta would end in fire. When the Greeks seemed to have left, and the Trojans were pulling the great wooden horse inside, she cried out that it was full of armed men. They thought that she was mad.'],
      ['What happened to her after the war', 'A Greek called Ajax, not the famous one, dragged Cassandra away from Athena’s altar, and for that the goddess wrecked much of the Greek fleet on its way home. Cassandra was given as a slave to Agamemnon, the Greek leader. At his palace she stood outside and described the murder that was about to happen, his and hers. Then she walked in, and his wife Clytemnestra killed them both.'],
    ],
    fits: 'Cassandra sees the whole of the Trojan story from start to end, and carries it over into the next one: the curse on Agamemnon’s family. Her scene outside the palace is the most famous part of Aeschylus’s play Agamemnon.',
    remember: 'A Cassandra is someone whose warnings are right and ignored.',
  },
  aeneas: {
    family: 'Son of Aphrodite, whom the Romans called Venus', kin: ['priam', 'hector'],
    text: 'Aeneas was a Trojan prince who escaped when Troy fell and became the ancestor of the Romans. His mother was Aphrodite, the goddess of love, whom the Romans called Venus. His father was Anchises, a cousin of King Priam.',
    stories: [
      ['How he escaped from Troy', 'On the night the Greeks came out of the wooden horse, the ghost of Hector told Aeneas to leave. He carried his old father on his back and led his small son by the hand. His wife Creusa was behind them, and was lost in the dark.'],
      ['His love for Queen Dido', 'After years at sea a storm drove Aeneas to Carthage, in north Africa. Its queen, Dido, fell in love with him, and he might have stayed. The gods sent Mercury to remind him that he was meant to go to Italy. He left without a proper goodbye, and she killed herself on a great fire. The Romans used this to explain why Rome and Carthage were enemies.'],
      ['How he won a new home in Italy', 'In Italy a prophetess, the Sibyl, took Aeneas down to the underworld, where his dead father showed him the great Romans who weren’t born yet. Then he had to fight Turnus, a local prince, for the king’s daughter, Lavinia. He won and married her.'],
    ],
    fits: 'Aeneas joins two worlds. He is a minor hero in the Iliad, the great poem about the Trojan War, on the losing side. The Roman poet Virgil made him the hero of the Aeneid, written in about 20 BC. Romulus and Remus, who founded Rome, are his descendants, and so, he said, was the emperor Augustus.',
    remember: 'The Aeneid does for Rome what the Odyssey does for Greece.',
  },
  odysseus: {
    family: 'King of Ithaca, husband of Penelope', kin: ['penelope', 'polyphemus', 'circe', 'sirens', 'scylla', 'charybdis'],
    text: 'Odysseus, whom the Romans called Ulysses, was the king of the small island of Ithaca, and the cleverest of the Greeks. He was the husband of Penelope and the father of Telemachus. The Odyssey is the story of his journey home from the Trojan War.',
    stories: [
      ['His idea of the wooden horse', 'Odysseus had tried to get out of the war by pretending to be mad. Once he was there, his ideas mattered more than his sword. After ten years he thought of building a hollow horse and hiding men inside. The rest of the army sailed out of sight, the Trojans pulled the horse in to celebrate, and that night the city fell.'],
      ['Ten years at sea', 'Odysseus set out with twelve ships and lost them all. He blinded the Cyclops Polyphemus, and so made an enemy of the giant’s father, the sea god Poseidon. He spent a year with the witch Circe, went to talk to the dead, heard the Sirens tied to his mast, and sailed between Scylla and Charybdis. His men ate the cattle of the Sun, and Zeus killed them all. The nymph Calypso kept him on her island for seven years.'],
      ['How he took back his home', 'Odysseus came home at last disguised as a beggar. His palace was full of men who wanted to marry his wife. Penelope said that she’d have the one who could string Odysseus’s great bow and shoot through twelve axes. Only the beggar could. With Telemachus he killed all 108 of them.'],
    ],
    fits: 'Odysseus has a part from the start of the Trojan story, when he suggests the oath that binds Helen’s suitors, to its very end: he is the last of the Greeks to get home, twenty years after he left.',
    know: ['Only his old dog, Argos, knew him at once, wagged his tail and died.', 'Ulysses is the title of James Joyce’s novel, set on one day in Dublin.'],
    remember: 'An odyssey is any long journey.',
  },
  circe: {
    family: 'Daughter of the Sun', kin: ['odysseus', 'scylla', 'sirens'],
    text: 'Circe was a goddess and witch who lived alone on an island, surrounded by tame lions and wolves. She was a daughter of Helios, the Sun, and the aunt of Medea, who helped Jason.',
    stories: [
      ['How she turned men into pigs', 'Odysseus, on his way home from Troy, sent half his crew to see who lived there. Circe gave them food with a drug in it, touched them with her wand, and they became pigs. Only one man, who had stayed outside, got away to tell.'],
      ['How Odysseus beat her magic', 'On his way to save them, Odysseus met the god Hermes, who gave him a herb called moly to protect him. When her magic failed, he drew his sword, and she knew who he must be. She turned his men back, and he stayed with her for a year, until the crew asked him to go.'],
      ['How she helped him', 'Circe told Odysseus what he had to do next: sail to the edge of the world and ask the dead prophet Tiresias how to get home. When he came back she warned him of the Sirens, Scylla and Charybdis, and the cattle of the Sun. Her advice saved his life.'],
    ],
    fits: 'Circe comes in the middle of Odysseus’s travels in the Odyssey, after he has escaped from the one-eyed giant Polyphemus, and changes from an enemy to a guide. In a later poem she has a son by Odysseus, Telegonus, who grows up, comes looking for his father and kills him by mistake.',
  },
  penelope: {
    family: 'Wife of Odysseus, cousin of Helen', kin: ['odysseus', 'helen'],
    text: 'Penelope was the wife of Odysseus, and waited twenty years for him to come home from the Trojan War. She was a cousin of Helen, and as clever as her husband.',
    stories: [
      ['How she kept her suitors waiting', 'When Odysseus didn’t come back, 108 young men moved into the palace on Ithaca. They ate up his wealth and told her to choose one of them. She said that she would when she had finished weaving a shroud for Odysseus’s old father, Laertes. She wove all day, and every night she undid it. It worked for three years, until a maid gave her away.'],
      ['The contest with the bow', 'At last Penelope said that she’d marry whoever could string Odysseus’s bow and shoot an arrow through twelve axe heads. None of them could. An old beggar in the hall did it easily. He was Odysseus, and he killed them all.'],
      ['How she tested Odysseus', 'Penelope wasn’t sure that the stranger was really Odysseus. So she told a servant to move their bed out of the bedroom. Odysseus was upset: it couldn’t be moved, because he had built it himself round a living olive tree. Nobody else knew that, and she ran to him.'],
    ],
    fits: 'Penelope is half of the story in the Odyssey, the poem about Odysseus’s journey home: while he fights his way home, she holds the home together. The Greeks set her against two other wives in the story of Troy: her cousins Helen, who left her husband, and Clytemnestra, who killed hers.',
  },
};
