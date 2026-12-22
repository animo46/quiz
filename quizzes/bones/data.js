// The bones of the body, from the head down. Everyday names count as well as the proper ones (shin bone for
// tibia), so the clues never use them. Bones that come in sets (ribs, metacarpals) are one answer.
//
// An entry: item(name, where it is and what it does, how many, other accepted names).
import { item } from '../../js/shared/clues.js';

export const PAGES = [
  {
    id: 'head', title: 'Head and neck', years: '15 bones', colour: 'blue',
    entries: [
      item('Frontal bone', 'The forehead, and the roofs of the eye sockets', 'One', ['Frontal']),
      item('Parietal bones', 'The top and sides of the skull', 'A pair', ['Parietal', 'Parietal bone']),
      item('Temporal bones', 'Around the ears, below the sides of the skull', 'A pair', ['Temporal', 'Temporal bone']),
      item('Occipital bone', 'The back of the head, with the hole for the spinal cord', 'One', ['Occipital', 'Occiput']),
      item('Sphenoid', 'Shaped like a butterfly, behind the eyes', 'One', ['Sphenoid bone']),
      item('Ethmoid', 'Light and spongy, between the eyes at the top of the nose', 'One', ['Ethmoid bone']),
      item('Zygomatic bones', 'They give the face its width, below the eyes', 'A pair', ['Zygomatic', 'Zygomatic bone', 'Zygoma', 'Cheekbone', 'Cheekbones', 'Malar']),
      item('Maxilla', 'Holds the top teeth', 'Two halves, joined', ['Maxillae', 'Upper jaw', 'Upper jawbone']),
      item('Mandible', 'The only part of the skull that moves to chew', 'One', ['Jawbone', 'Jaw', 'Lower jaw', 'Lower jawbone']),
      item('Vomer', 'The thin blade between the nostrils', 'One; named after a ploughshare', ['Vomer bone']),
      item('Malleus', 'In the ear, fixed to the eardrum', 'A pair', ['Hammer']),
      item('Incus', 'In the ear, the middle one of three', 'A pair', ['Anvil']),
      item('Stapes', 'In the ear, and the smallest in the body', 'A pair', ['Stirrup']),
      item('Hyoid', 'In the throat, joined to no other bone', 'One; it holds up the tongue', ['Hyoid bone']),
      item('Atlas', 'The top of the spine, holding up the head', 'Named after a Titan', ['C1', 'Atlas vertebra']),
    ],
  },
  {
    id: 'trunk', title: 'Chest, back and hips', years: '9 bones', colour: 'red',
    entries: [
      item('Clavicle', 'Runs from the shoulder to the top of the chest', 'A pair; often broken in a fall', ['Clavicles', 'Collarbone', 'Collarbones', 'Collar bone']),
      item('Scapula', 'The flat triangle at the back of the shoulder', 'A pair', ['Scapulae', 'Scapulas', 'Shoulder blade', 'Shoulder blades', 'Shoulderblade']),
      item('Sternum', 'Down the middle of the chest', 'One', ['Breastbone', 'Breast bone']),
      item('Ribs', 'The cage around the heart and lungs', 'Twelve pairs', ['Rib']),
      item('Sacrum', 'Five vertebrae fused at the back of the pelvis', 'One', ['Sacral bone']),
      item('Coccyx', 'All that’s left of a tail', 'One', ['Tailbone', 'Tail bone']),
      item('Ilium', 'The wide wing of the pelvis, where hands rest', 'A pair', ['Ilia', 'Iliac bone', 'Hip bone']),
      item('Ischium', 'The part of the pelvis you sit on', 'A pair', ['Ischia', 'Sit bone', 'Sitting bone', 'Sit bones']),
      item('Pubis', 'The part of the pelvis at the front', 'A pair, joined by cartilage', ['Pubic bone', 'Pubic bones']),
    ],
  },
  {
    id: 'arm', title: 'Arm and hand', years: '13 bones', colour: 'yellow',
    about: 'The eight small bones of the wrist sit in two rows of four.',
    entries: [
      item('Humerus', 'From the shoulder to the elbow', 'Knock the nerve behind its lower end and it tingles', ['Humeri', 'Upper arm bone', 'Funny bone']),
      item('Radius', 'In the forearm, on the thumb side', 'Turns when the palm turns', ['Radii', 'Radial bone']),
      item('Ulna', 'In the forearm, on the little finger side', 'Its top end is the point of the elbow', ['Ulnae', 'Ulnar bone']),
      item('Scaphoid', 'In the wrist, below the thumb, and the one most often broken', 'Named after a boat', ['Scaphoid bone']),
      item('Lunate', 'In the wrist, in the middle of the row nearest the arm', 'Named after the crescent moon', ['Lunate bone']),
      item('Triquetrum', 'In the wrist, with three corners', 'Under the pea-shaped one', ['Triquetral', 'Triquetral bone']),
      item('Pisiform', 'In the wrist, the size and shape of a pea', 'The bump at the base of the palm', ['Pisiform bone']),
      item('Trapezium', 'In the wrist, at the base of the thumb', 'Shares its name with a shape', ['Trapezium bone']),
      item('Trapezoid', 'In the wrist, at the base of the index finger', 'The least often broken there', ['Trapezoid bone']),
      item('Capitate', 'In the wrist, the biggest one and in the centre', 'Its name means having a head', ['Capitate bone']),
      item('Hamate', 'In the wrist, with a hook on it', 'On the little finger side', ['Hamate bone']),
      item('Metacarpals', 'Across the palm', 'Five in each hand', ['Metacarpal', '=Metacarpal bones']),
      item('Phalanges', 'In the fingers and the toes', '14 in each hand and each foot', ['Phalanx', 'Finger bones', 'Toe bones']),
    ],
  },
  {
    id: 'leg', title: 'Leg and foot', years: '10 bones', colour: 'mint',
    entries: [
      item('Femur', 'The longest and strongest in the body', 'A pair', ['Femora', 'Thigh bone', 'Thighbone']),
      item('Patella', 'Slides in front of the joint as the leg bends', 'A pair', ['Patellae', 'Kneecap', 'Knee cap']),
      item('Tibia', 'The thicker one below the knee, easily knocked', 'A pair', ['Tibiae', 'Shin bone', 'Shinbone', 'Shin']),
      item('Fibula', 'The thin one on the outside, below the knee', 'A pair', ['Fibulae', 'Calf bone']),
      item('Talus', 'In the ankle, passing the body’s weight to the foot', 'A pair', ['Tali', 'Ankle bone', 'Anklebone', 'Astragalus']),
      item('Calcaneus', 'The biggest in the foot, first to hit the ground', 'Joined to the Achilles tendon', ['Heel bone', 'Heel', 'Calcaneum']),
      item('Navicular', 'In the arch of the foot, on the inside', 'Like one in the wrist, named after a boat', ['Navicular bone']),
      item('Cuboid', 'In the foot, on the outside, shaped like a box', 'One in each foot', ['Cuboid bone']),
      item('Cuneiforms', 'Three wedges across the middle of the foot', 'Share their name with ancient writing', ['Cuneiform', 'Cuneiform bones']),
      item('Metatarsals', 'Between the ankle and the toes', 'Five in each foot; footballers often break one', ['Metatarsal', '=Metatarsal bones']),
    ],
  },
];
