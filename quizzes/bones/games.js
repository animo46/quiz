// Bones of the Body: tap a bone on a drawing and name it. The page is World Geography's (quizzes/map/map-quiz.js) with these
// games, and with drawings from maps/ (tools/build-bones.py) in place of maps.
//
// Everyday names count as well as the proper ones (shin bone for tibia). Bones that come in sets (ribs, metacarpals)
// are one answer. After changing anything, run npm run check-map.
//
// A bone: b(code, names, where it is and what it does, Wikipedia article).
//   names    the shown name, then other accepted answers
//   the line about it is shown with the results

const b = (code, names, detail, wiki) => {
  const forms = names.split('|');
  return { code, name: forms[0], forms, detail, wiki: wiki || forms[0] };
};

const MANDIBLE = b('mandible', 'Mandible|Jawbone|Jaw|Lower jaw|Lower jawbone|Jaw bone', 'The only part of the skull that moves to chew.');
const RADIUS = b('radius', 'Radius|Radii|Radial bone', 'In the forearm, on the thumb side. It turns when the palm turns.', 'Radius (bone)');
const ULNA = b('ulna', 'Ulna|Ulnae|Ulnar bone', 'In the forearm, on the little finger side. Its top end is the point of the elbow.');
const METACARPALS = b('metacarpals', 'Metacarpals|Metacarpal|Metacarpal bones|Metacarpal bone|Palm bones', 'Across the palm, five in each hand.', 'Metacarpal bones');
const METATARSALS = b('metatarsals', 'Metatarsals|Metatarsal|Metatarsal bones|Metatarsal bone', 'Between the ankle and the toes, five in each foot. Footballers often break one.', 'Metatarsal bones');
const TIBIA = b('tibia', 'Tibia|Tibiae|Shin bone|Shinbone|Shin', 'The thicker of the two below the knee.');
const FIBULA = b('fibula', 'Fibula|Fibulae|Calf bone', 'The thin one on the outside, below the knee.');

const SKELETON = [
  MANDIBLE,
  b('vertebrae', 'Vertebrae|Vertebra|Spine|Backbone|Spinal column|Vertebral column|Spinal bones', 'The spine: 24 of them, above the sacrum.', 'Vertebra'),
  b('clavicle', 'Clavicle|Clavicles|Collarbone|Collarbones|Collar bone', 'Runs from the shoulder to the top of the chest, and is often broken in a fall.'),
  b('scapula', 'Scapula|Scapulae|Scapulas|Shoulder blade|Shoulder blades|Shoulderblade', 'The flat triangle at the back of the shoulder.'),
  b('sternum', 'Sternum|Breastbone|Breast bone', 'Down the middle of the chest.'),
  b('ribs', 'Ribs|Rib|Ribcage|Rib cage', 'Twelve pairs, around the heart and lungs.', 'Rib'),
  b('humerus', 'Humerus|Humeri|Upper arm bone|Funny bone', 'From the shoulder to the elbow. Knock the nerve behind its lower end and it tingles.'),
  RADIUS,
  ULNA,
  b('carpals', 'Carpals|Carpal|Carpal bones|Wrist bones|Wrist bone|Wrist', 'Eight small ones in each wrist, in two rows of four.', 'Carpal bones'),
  METACARPALS,
  b('phalanges', 'Phalanges|Phalanx|Finger bones|Toe bones|Fingers|Toes', '14 in each hand and 14 in each foot.', 'Phalanx bone'),
  b('sacrum', 'Sacrum|Sacral bone', 'Five vertebrae fused at the back of the pelvis.'),
  b('coccyx', 'Coccyx|Tailbone|Tail bone', 'All that’s left of a tail.'),
  b('ilium', 'Ilium|Ilia|Iliac bone|Hip bone|Hipbone', 'The wide wing of the pelvis, where hands rest.', 'Ilium (bone)'),
  b('ischium', 'Ischium|Ischia|Sit bone|Sitting bone|Sit bones', 'The part of the pelvis you sit on.'),
  b('pubis', 'Pubis|Pubic bone|Pubic bones', 'The part of the pelvis at the front.', 'Pubis'),
  b('femur', 'Femur|Femora|Femurs|Thigh bone|Thighbone', 'The longest and strongest in the body.'),
  b('patella', 'Patella|Patellae|Kneecap|Knee cap|Kneecaps', 'Slides in front of the joint as the leg bends.'),
  TIBIA,
  FIBULA,
  b('tarsals', 'Tarsals|Tarsal|Tarsal bones|Ankle bones|Ankle bone|Ankle', 'Seven in each foot, from the heel to the arch.', 'Tarsus (skeleton)'),
  METATARSALS,
];

const SKULL = [
  b('frontal', 'Frontal bone|Frontal|Forehead', 'The forehead, and the roofs of the eye sockets.'),
  b('parietal', 'Parietal bones|Parietal|Parietal bone', 'A pair, at the top and sides of the skull.', 'Parietal bone'),
  b('temporal', 'Temporal bones|Temporal|Temporal bone', 'A pair, around the ears.', 'Temporal bone'),
  b('occipital', 'Occipital bone|Occipital|Occiput', 'The back of the head, with the hole for the spinal cord.'),
  b('sphenoid', 'Sphenoid|Sphenoid bone', 'Shaped like a butterfly, behind the eyes.', 'Sphenoid bone'),
  b('ethmoid', 'Ethmoid|Ethmoid bone', 'Light and spongy, between the eyes.', 'Ethmoid bone'),
  b('zygomatic', 'Zygomatic bones|Zygomatic|Zygomatic bone|Zygoma|Cheekbone|Cheekbones|Cheek bone|Cheek bones|Malar', 'A pair, giving the face its width.', 'Zygomatic bone'),
  b('nasal', 'Nasal bones|Nasal bone|Nasal|Nose bone|Nose', 'A pair, forming the bridge of the nose. The rest of it is cartilage.', 'Nasal bone'),
  b('lacrimal', 'Lacrimal bones|Lacrimal|Lacrimal bone|Lachrymal bone|Tear bone', 'A pair, the smallest in the face, where tears drain from the eyes.', 'Lacrimal bone'),
  b('maxilla', 'Maxilla|Maxillae|Upper jaw|Upper jawbone', 'Two halves, joined, that hold the top teeth.'),
  b('vomer', 'Vomer|Vomer bone', 'The thin blade between the nostrils, named after a ploughshare.'),
  MANDIBLE,
  b('malleus', 'Malleus|Hammer', 'In the ear, fixed to the eardrum.'),
  b('incus', 'Incus|Anvil', 'In the ear, the middle one of three.'),
  b('stapes', 'Stapes|Stirrup', 'In the ear, and the smallest in the body.'),
  b('hyoid', 'Hyoid|Hyoid bone', 'In the throat, joined to no other bone. It holds up the tongue.', 'Hyoid bone'),
  b('atlas', 'Atlas|C1|Atlas vertebra', 'The top of the spine, holding up the head. Named after a Titan.', 'Atlas (anatomy)'),
  b('axis', 'Axis|C2|Axis vertebra', 'The second one down. The head turns on a peg at the top of it.', 'Axis (anatomy)'),
];

const HAND = [
  b('phalanges', 'Phalanges|Phalanx|Finger bones|Finger bone|Fingers', 'Three in each finger and two in the thumb.', 'Phalanx bone'),
  METACARPALS,
  b('scaphoid', 'Scaphoid|Scaphoid bone', 'Below the thumb, and the one in the wrist most often broken. Named after a boat.', 'Scaphoid bone'),
  b('lunate', 'Lunate|Lunate bone', 'In the middle of the row nearest the arm. Named after the crescent moon.', 'Lunate bone'),
  b('triquetrum', 'Triquetrum|Triquetral|Triquetral bone', 'Three-cornered, under the pea-shaped one.', 'Triquetral bone'),
  b('pisiform', 'Pisiform|Pisiform bone', 'The size and shape of a pea: the bump at the base of the palm.', 'Pisiform bone'),
  b('trapezium', 'Trapezium|Trapezium bone', 'At the base of the thumb.', 'Trapezium (bone)'),
  b('trapezoid', 'Trapezoid|Trapezoid bone', 'At the base of the index finger.', 'Trapezoid bone'),
  b('capitate', 'Capitate|Capitate bone', 'The biggest in the wrist, in the centre.', 'Capitate bone'),
  b('hamate', 'Hamate|Hamate bone', 'It has a hook on it, on the little finger side.', 'Hamate bone'),
  RADIUS,
  ULNA,
];

const FOOT = [
  b('phalanges', 'Phalanges|Phalanx|Toe bones|Toe bone|Toes', 'Three in each toe, but two in the big one.', 'Phalanx bone'),
  METATARSALS,
  b('cuneiforms', 'Cuneiforms|Cuneiform|Cuneiform bones|Cuneiform bone', 'Three wedges, which share their name with ancient writing.', 'Cuneiform bones'),
  b('navicular', 'Navicular|Navicular bone', 'In the arch of the foot, on the inside. Named after a boat.', 'Navicular bone'),
  b('cuboid', 'Cuboid|Cuboid bone', 'On the outside of the foot, shaped like a box.', 'Cuboid bone'),
  b('talus', 'Talus|Tali|Ankle bone|Anklebone|Ankle|Astragalus', 'In the ankle, passing the body’s weight to the foot.', 'Talus bone'),
  b('calcaneus', 'Calcaneus|Heel bone|Heel|Calcaneum', 'The biggest in the foot, and the first to hit the ground.'),
  TIBIA,
  FIBULA,
];

const base = {
  region: 'bones', section: 'bones', noun: 'bone', nouns: 'bones', kind: 'area', layer: 'country', folder: 'bones',
  whole: true, noDots: true, choose: 'Tap a bone to choose it', place: 'bone',
};
const game = (id, title, items) => ({ ...base, id, learn: `../../learn/bones/?of=${id}`, map: id, title, name: `Bones of the Body · ${title}`, items });
export const GAMES = [
  game('skeleton', 'The Skeleton', SKELETON),
  game('skull', 'The Skull and Neck', SKULL),
  game('hand', 'The Hand and Wrist', HAND),
  game('foot', 'The Foot and Ankle', FOOT),
];
export const SECTIONS = [{ id: 'bones', title: 'Bones of the Body' }];
