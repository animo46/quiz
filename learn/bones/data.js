// The bones learning page: what to say about each bone in the quiz (quizzes/bones/games.js), by its code.
//
//   text      a short summary, in our own words
//   count     how many you have
//   means     where the name comes from
//   meets     the bones it touches
//   know      a fact or two worth knowing
//   remember  a way to remember it, if there’s a good one
//
// After a change: npm run check-learn

export const BONES = {
  mandible: {
    text: 'Your lower jaw, and the strongest bone in the face. It holds the bottom teeth, and swings on two hinges just in front of your ears.',
    count: '1', means: 'Latin for a jaw, from chew', meets: 'The temporal bones',
    know: ['Put a finger in front of your ear and open your mouth, and you can feel the hinge.', 'It starts as two halves, which join before you’re two.'],
  },
  vertebrae: {
    text: 'The small bones that make up your spine. They protect the spinal cord, and let you bend and twist.',
    count: '24: 7 in the neck, 12 in the chest and 5 in the lower back', means: 'Latin for something that turns', meets: 'The skull, the ribs and the sacrum',
    know: ['A giraffe has seven in its neck too, only longer.', 'You’re about a centimetre taller in the morning, because the discs between them squash during the day.'],
  },
  clavicle: {
    text: 'It holds your shoulder out to the side, and is the only bone in the body that lies flat across it.',
    count: '2', means: 'Latin for a little key', meets: 'The sternum and the scapula',
    know: ['It’s the first bone to start hardening before birth, and one of the last to finish, in your twenties.', 'Cats’ ones are tiny and joined to nothing, so they can squeeze through gaps.'],
  },
  scapula: {
    text: 'A flat triangle that slides over your back as you move your arm. The arm hangs from its corner.',
    count: '2', means: 'Probably from a word for shovel', meets: 'The clavicle and the humerus',
    know: ['Seventeen muscles are fixed to it.', 'People once told the future from the cracks in a sheep’s one.'],
  },
  sternum: {
    text: 'A flat bone like a tie, down the front of the chest. It guards the heart.',
    count: '1, in three parts', means: 'From the Greek for chest', meets: 'The clavicles and the ribs',
    know: ['Ancient writers saw it as a sword: the parts are the handle, the blade and the tip.', 'In flying birds it has a deep keel for the wing muscles. It’s the big flat bone in a roast chicken.'],
  },
  ribs: {
    text: 'They make a cage that protects your heart and lungs, and lifts each time you breathe in.',
    count: '24, in 12 pairs', means: 'Old English', meets: 'The vertebrae, and most of them the sternum',
    know: ['The bottom two pairs are called floating ribs, as they don’t reach the front.', 'Men and women have the same number, whatever Genesis says.', 'About one person in 200 has an extra one.'],
  },
  humerus: {
    text: 'The one bone of your upper arm, with a ball at the top that fits the shoulder.',
    count: '2', means: 'Latin for shoulder', meets: 'The scapula, the radius and the ulna',
    know: ['The funny bone isn’t a bone: it’s a nerve that runs behind the elbow.'],
  },
  radius: {
    text: 'The forearm bone on the thumb side. It rolls over the other one when you turn your palm down.',
    count: '2', means: 'Latin for a spoke or a ray', meets: 'The humerus, the ulna and the wrist',
    know: ['It’s the one that people most often break when they put out a hand in a fall.'],
    remember: 'It turns, like the radius of a circle.',
  },
  ulna: {
    text: 'The forearm bone on the little finger side. It makes the hinge of the elbow, and the point of it.',
    count: '2', means: 'Latin for elbow', meets: 'The humerus and the radius',
    know: ['An ell, an old measure for cloth, comes from the same word.'],
    remember: 'The ulna is under the little finger’s side.',
  },
  carpals: {
    text: 'Eight little bones like pebbles, in two rows, that let the wrist bend every way.',
    count: '16, 8 in each wrist', means: 'From the Greek for wrist', meets: 'The radius and the metacarpals',
    know: ['A baby is born with none of them hardened, so doctors can tell a child’s age from an X-ray of the wrist.', 'The carpal tunnel runs between them.'],
  },
  metacarpals: {
    text: 'The long bones inside your palm. Their ends are your knuckles.',
    count: '10, 5 in each hand', means: 'Greek for beyond the wrist', meets: 'The carpals and the phalanges',
    know: ['A break just below the little finger is called a boxer’s fracture.'],
    remember: 'Meta means after: after the carpals.',
  },
  phalanges: {
    text: 'The bones of the fingers and toes.',
    count: '56: 3 in each finger and toe, but 2 in thumbs and big toes', means: 'From the phalanx, a Greek block of soldiers in rows', meets: 'The metacarpals or the metatarsals',
    know: ['A bat’s wing is held up by very long ones.', 'There are no muscles in your fingers. They’re worked by cords from the forearm.'],
    remember: 'Phalanges for fingers.',
  },
  sacrum: {
    text: 'Five bones of the spine that join into one, wedged between the hips.',
    count: '1', means: 'Latin for holy', meets: 'The vertebrae, the hip bones and the coccyx',
    know: ['Nobody’s sure why it’s holy. It may have been used in sacrifices.', 'Its parts join up between about 18 and 30.'],
  },
  coccyx: {
    text: 'The end of your spine: three to five little bones, mostly joined.',
    count: '1', means: 'Greek for cuckoo, as it looks like the beak', meets: 'The sacrum',
    know: ['We all have a small tail for a few weeks before we’re born.'],
    remember: 'Cuckoo and coccyx.',
  },
  ilium: {
    text: 'The big, wide top of the hip bone. The edge is what you feel when you put your hands on your hips.',
    count: '2', means: 'Latin for the side of the body', meets: 'The sacrum, the ischium and the pubis',
    know: ['It’s one of three bones that join up in your teens to make each hip.'],
    remember: 'It isn’t the ileum with an e, which is part of the gut.',
  },
  ischium: {
    text: 'The lowest part of the hip bone. You’re sitting on two of them.',
    count: '2', means: 'From the Greek for hip', meets: 'The ilium and the pubis',
    know: ['Bike saddles are sold to fit the distance between them.', 'Sciatica comes from the same word.'],
    remember: 'You sit on the ischium.',
  },
  pubis: {
    text: 'The front of the hip bone. The two sides meet in the middle, at a joint of gristle.',
    count: '2', means: 'Latin for grown-up', meets: 'The ilium and the ischium',
    know: ['The joint loosens before a baby’s born.', 'The angle under it is wider in women, which is one way to tell whose skeleton it is.'],
  },
  femur: {
    text: 'The thigh bone, about a quarter of your height. It can hold up many times your weight.',
    count: '2', means: 'Latin for thigh', meets: 'The hip bone, the tibia and the patella',
    know: ['The ball at the top is what’s replaced in a new hip.', 'The skull and crossbones usually has two of these.'],
  },
  patella: {
    text: 'A small shield in front of the knee, inside the cord of the thigh muscle. It helps you straighten your leg.',
    count: '2', means: 'Latin for a little dish', meets: 'The femur',
    know: ['Babies seem to have none: it’s gristle until they’re about three.', 'A tap just under it makes your leg jump.'],
  },
  tibia: {
    text: 'The shin bone, which carries your weight below the knee. Its front edge is just under the skin.',
    count: '2', means: 'Latin for shin, and for a flute', meets: 'The femur, the fibula and the ankle',
    know: ['The Romans did make flutes from animals’ ones.', 'The lump on the inside of your ankle is the end of it.'],
    remember: 'The tibia is the thick one, and the fibula the fine one.',
  },
  fibula: {
    text: 'The thin bone beside the shin. It carries little weight, and gives muscles something to hold.',
    count: '2', means: 'Latin for a brooch pin', meets: 'The tibia and the ankle',
    know: ['Surgeons take pieces of it to mend other bones, and you can manage without.', 'The lump on the outside of your ankle is the end of it.'],
    remember: 'It looks like the pin of a brooch whose other side is the tibia.',
  },
  tarsals: {
    text: 'The seven bones of the ankle, heel and arch.',
    count: '14, 7 in each foot', means: 'From the Greek for the flat of the foot', meets: 'The tibia, the fibula and the metatarsals',
    know: ['A quarter of all your bones are in your feet.'],
    remember: 'Tarsals for the toes, and carpals for the hands.',
  },
  metatarsals: {
    text: 'The five long bones in the middle of the foot.',
    count: '10, 5 in each foot', means: 'Greek for beyond the tarsals', meets: 'The tarsals and the phalanges',
    know: ['David Beckham broke one just before the World Cup of 2002, and the whole country learned the word.', 'Soldiers get cracks in them from long marches.'],
  },
  frontal: {
    text: 'Your forehead, and the roof over your eyes.',
    count: '1', means: 'From the Latin for forehead', meets: 'The parietal bones and the nose',
    know: ['It’s two bones in a baby, and they join by about the age of two.', 'The hollows in it are the sinuses that ache with a cold.'],
    remember: 'At the front.',
  },
  parietal: {
    text: 'The two large, curved bones that make the top and sides of your head.',
    count: '2', means: 'From the Latin for wall', meets: 'The frontal, temporal and occipital bones',
    know: ['A baby’s soft spot is where they meet the frontal bone. It closes by about 18 months.'],
    remember: 'They’re the walls of the skull.',
  },
  temporal: {
    text: 'The side of the head, round the ear. The inner ear is inside it, in the hardest bone there is.',
    count: '2', means: 'From the Latin for time', meets: 'The mandible, the parietal bones and the sphenoid',
    know: ['It’s the temple of your head. Hair goes grey there first, which may be why it’s named after time.', 'The bump behind your ear is part of it.'],
  },
  occipital: {
    text: 'The back and base of your skull. The spinal cord comes out through a big hole in it.',
    count: '1', means: 'Latin for the back of the head', meets: 'The parietal bones and the atlas',
    know: ['You can feel a bump at the back, which is bigger in some people than others.', 'Scientists look at where the hole is to tell if a fossil ape walked upright.'],
  },
  sphenoid: {
    text: 'A bone shaped like a butterfly in the middle of the head. It touches nearly all the others in the skull.',
    count: '1', means: 'Greek for like a wedge', meets: 'Nearly every bone of the skull',
    know: ['It has a dip called the Turkish saddle, where the pituitary gland sits.'],
  },
  ethmoid: {
    text: 'A light bone full of tiny holes, between the eyes and behind the nose.',
    count: '1', means: 'Greek for like a sieve', meets: 'The frontal bone, the sphenoid and the vomer',
    know: ['The nerves for smell go up through its holes to the brain.'],
  },
  zygomatic: {
    text: 'Your cheekbones. They hold the shape of the face and the outer edge of the eye socket.',
    count: '2', means: 'From the Greek for yoke', meets: 'The maxilla, the temporal and the frontal bones',
    know: ['The big muscle that makes you smile is fixed to it.'],
    remember: 'A yoke joins two things, and it joins the face to the side of the head.',
  },
  nasal: {
    text: 'Two small oblongs that make the bridge of your nose.',
    count: '2', means: 'From the Latin for nose', meets: 'The frontal bone and the maxilla',
    know: ['They’re the bones of the face that are broken most often.', 'Below them the nose is gristle, which is why a skull has a hole there.'],
  },
  lacrimal: {
    text: 'Thin and small as a fingernail, at the inside corner of each eye.',
    count: '2', means: 'From the Latin for tear', meets: 'The maxilla, the ethmoid and the frontal bone',
    know: ['Tears run down a groove in it into your nose, and that’s why your nose runs when you cry.'],
    remember: 'Lacrimosa, in a Requiem, is the weeping part.',
  },
  maxilla: {
    text: 'The upper jaw. It holds the top teeth and makes the floor of the eyes and most of the roof of the mouth.',
    count: '2, joined in the middle', means: 'Latin for jaw', meets: 'The zygomatic, nasal and lacrimal bones',
    know: ['If the two halves don’t join before birth, a baby has a cleft palate.', 'It’s hollow, with the largest of the sinuses.'],
    remember: 'The mandible moves, and the maxilla doesn’t.',
  },
  vomer: {
    text: 'The thin plate that divides your nose in two.',
    count: '1', means: 'Latin for ploughshare', meets: 'The sphenoid, the ethmoid and the maxilla',
    know: ['It isn’t quite straight in most people.'],
  },
  malleus: {
    text: 'The first of three tiny bones that pass sound through the ear. It’s fixed to the eardrum.',
    count: '2', means: 'Latin for hammer', meets: 'The eardrum and the incus',
    know: ['Reptiles have it as part of the jaw.'],
    remember: 'Hammer, anvil, stirrup, from the outside in.',
  },
  incus: {
    text: 'The middle one of the three. It passes the shaking on to the next.',
    count: '2', means: 'Latin for anvil', meets: 'The malleus and the stapes',
    know: ['All three are full size when you’re born.'],
    remember: 'The hammer hits the anvil.',
  },
  stapes: {
    text: 'The smallest bone you have, about 3 millimetres long. It knocks on a little window into the inner ear.',
    count: '2', means: 'Latin for stirrup', meets: 'The incus',
    know: ['The three between them make sound about 20 times stronger.', 'If it sticks, you go deaf, and it can be swapped for a tiny piston.'],
    remember: 'It does look just like a stirrup.',
  },
  hyoid: {
    text: 'A little horseshoe under your chin that doesn’t touch another bone. It holds up the tongue.',
    count: '1', means: 'Greek for shaped like a U', meets: 'None, only muscles',
    know: ['If it’s broken, police suspect that someone has been strangled.', 'One from a Neanderthal, just like ours, hints that they could talk.'],
  },
  atlas: {
    text: 'The top of the spine. It’s a ring that the skull rests on, and lets you nod.',
    count: '1', means: 'After the Titan who held up the sky', meets: 'The occipital bone and the axis',
    know: ['It’s the only one in the spine without a solid middle.'],
    remember: 'Atlas holds up your globe.',
  },
  axis: {
    text: 'The second one down. It has a peg that the ring above turns round, so that you can shake your head.',
    count: '1', means: 'Latin for axle', meets: 'The atlas and the next one down',
    know: ['The peg was once the middle of the bone above.'],
    remember: 'You say yes with the atlas and no with the axis.',
  },
  scaphoid: {
    text: 'A small bone shaped like a boat at the bottom of the thumb.',
    count: '2', means: 'Greek for like a boat', meets: 'The radius, the lunate and the trapezium',
    know: ['A break may not show on an X-ray for a week or more.', 'Blood reaches it from the far end, so it can be slow to mend.'],
  },
  lunate: {
    text: 'A half-moon in the middle of the wrist.',
    count: '2', means: 'Latin for shaped like a crescent', meets: 'The radius, the scaphoid and the capitate',
    know: ['It’s the one most often knocked out of place.'],
  },
  triquetrum: {
    text: 'A little pyramid on the little finger side.',
    count: '2', means: 'Latin for three-cornered', meets: 'The lunate, the pisiform and the hamate',
    know: ['It’s the one that breaks second most often, after the scaphoid.'],
    remember: 'Tri, as in triangle.',
  },
  pisiform: {
    text: 'A little round bone that sits on top of another. You can feel it, and wiggle it, at the bottom of your palm.',
    count: '2', means: 'Latin for like a pea', meets: 'The triquetrum',
    know: ['It’s the last in the wrist to harden, at about 9 to 12.'],
    remember: 'Pea-shaped.',
  },
  trapezium: {
    text: 'The bone under the thumb. The saddle-shaped joint on it is what lets your thumb reach every finger.',
    count: '2', means: 'Greek for a little table', meets: 'The scaphoid and the thumb’s metacarpal',
    know: ['It’s where arthritis of the thumb sets in.'],
    remember: 'Trapezium goes with the thumb.',
  },
  trapezoid: {
    text: 'A small wedge under the first finger, held tightly by the others.',
    count: '2', means: 'Greek for like a little table', meets: 'The trapezium, the capitate and the second metacarpal',
    know: ['It’s the wrist bone that people hardly ever break.'],
    remember: 'Trapezoid is inside, next to the trapezium.',
  },
  capitate: {
    text: 'The largest in the wrist, in the middle, with all the rest round it.',
    count: '2', means: 'From the Latin for head', meets: 'The lunate, the hamate and the third metacarpal',
    know: ['It’s one of the first of them to harden, soon after birth.'],
    remember: 'It has a head, and it’s the head of the wrist.',
  },
  hamate: {
    text: 'A wedge with a hook on it, on the little finger side.',
    count: '2', means: 'From the Latin for hook', meets: 'The triquetrum, the capitate and the last two metacarpals',
    know: ['Golfers and baseball players break the hook when the handle knocks on it.'],
  },
  cuneiforms: {
    text: 'Three wedges in a row across the foot. They help to make its arch.',
    count: '6, 3 in each foot', means: 'Latin for wedge-shaped', meets: 'The navicular and the first three metatarsals',
    know: ['Babylonian writing is called cuneiform too, because it was made with a wedge-shaped reed.'],
  },
  navicular: {
    text: 'The top of the arch on the inside of the foot.',
    count: '2', means: 'Latin for little ship', meets: 'The talus and the cuneiforms',
    know: ['Runners and footballers can crack it.', 'Horses have one that often goes lame.'],
    remember: 'Navy and navicular.',
  },
  cuboid: {
    text: 'A block on the outside of the foot, between the heel and the little toe.',
    count: '2', means: 'Greek for like a cube', meets: 'The calcaneus and the last two metatarsals',
    know: ['It has a groove for a cord that runs right under the foot.'],
  },
  talus: {
    text: 'The bone that joins your foot to your leg. All your weight goes through it.',
    count: '2', means: 'Latin for ankle', meets: 'The tibia, the fibula and the calcaneus',
    know: ['No muscles are fixed to it.', 'The Romans played dice with those of sheep. The game is called knucklebones.'],
  },
  calcaneus: {
    text: 'Your heel, and the biggest bone in the foot.',
    count: '2', means: 'From the Latin for heel', meets: 'The talus and the cuboid',
    know: ['The Achilles tendon pulls on the back of it.', 'You land on it with every step, and harder when you run.'],
  },
};
