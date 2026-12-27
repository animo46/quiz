// The bones learning page: what to say about each bone in the quiz (quizzes/bones/games.js), by its code.
//
//   text      a short summary, in our own words
//   count     how many you have
//   means     where the name comes from
//   meets     the bones it touches
//   stories   what to know about it, in full: [title, text]
//   fits      what it joins, and where it comes in the whole skeleton
//   know      facts worth knowing that the stories leave out (optional)
//   remember  a way to remember it, if there’s a good one
//
// After a change: npm run check-learn

export const BONES = {
  mandible: {
    text: 'The mandible is your lower jaw, and the strongest bone in the face. It holds the bottom teeth, and swings on two hinges just in front of your ears.',
    stories: [
      ['How the jaw opens and shuts', 'The mandible is the only bone of the skull that moves, apart from the tiny ones in the ears. The muscle that shuts it, the masseter, is one of the strongest you have for its size: your back teeth can press together with more than 70 kilograms. Yawn too wide and the hinge can jump out of its socket, and a doctor has to push it back in.'],
      ['Why humans have a chin', 'Only our own kind of human has a mandible with a chin that sticks out. Neanderthals didn’t, and nor do apes. Nobody knows what it’s for. When we took to cooking and softer food our jaws got smaller, but the teeth didn’t shrink as fast. That’s why wisdom teeth so often have no room to come through.'],
    ],
    fits: 'The mandible hangs from the temporal bones at the sides of the skull, and carries the bottom teeth against the maxilla’s top ones. In our distant ancestors the hinge of the jaw was made of two other bones. Over millions of years those shrank and moved, and they’re now two of the tiny bones inside the ear.',
    count: '1', means: 'Latin for a jaw, from chew', meets: 'The temporal bones',
    know: ['It starts as two halves, which join before you’re two.'],
  },
  vertebrae: {
    text: 'The vertebrae are the small bones that make up your spine. They protect the spinal cord, and let you bend and twist.',
    stories: [
      ['The discs between the bones', 'Between the vertebrae are discs like jelly doughnuts, tough outside and soft inside. They take the shock when you walk and jump. If one bulges and presses on a nerve, that’s a slipped disc. With no weight to squash them, astronauts grow by up to five centimetres in space, and shrink back when they come home.'],
      ['How the spine protects the nerves', 'Each vertebra has a ring at the back, and the rings line up to make a tunnel for the spinal cord, the thick bundle of nerves from the brain. Nerves come out between each pair of bones. If the cord is cut in the lower back, the legs stop working. If it’s cut in the neck, the arms do as well.'],
    ],
    fits: 'The vertebrae hold up the skull at the top, carry the ribs in the middle and rest on the sacrum at the bottom. The first two are so unusual that they have names of their own, the atlas and the axis. Having a backbone is what puts us with fish, frogs, birds and lizards: all of us are vertebrates.',
    count: '24: 7 in the neck, 12 in the chest and 5 in the lower back', means: 'Latin for something that turns', meets: 'The skull, the ribs and the sacrum',
    know: ['A giraffe has seven in its neck too, only longer.', 'You’re about a centimetre taller in the morning, because the discs between them squash during the day.'],
  },
  clavicle: {
    text: 'The clavicle holds your shoulder out to the side, and is the only bone in the body that lies flat across it.',
    stories: [
      ['Why it breaks so often', 'The clavicle, or collarbone, is the bone that children break most often, and it’s common in cyclists and jockeys too. When you fall on your hand or shoulder, all the force goes up the arm and through this thin, curved bone. It usually mends by itself in a sling in about six weeks, with a bump to show for it.'],
      ['What the collarbone does', 'Put your fingers on your collarbone and lift your arm, and you can feel it swing. It props the shoulder out from the chest, so the arm hangs free and can reach all round. Animals that run, such as horses and dogs, have lost it or nearly lost it. Climbers and fliers, such as monkeys and bats, have kept it.'],
    ],
    fits: 'The clavicle joins the sternum to the scapula, and it’s the only bony link between your whole arm and the rest of the skeleton. Everything else there is held on by muscle. The wishbone in a chicken is its two collarbones joined into one.',
    count: '2', means: 'Latin for a little key', meets: 'The sternum and the scapula',
    know: ['It’s the first bone to start hardening before birth, and one of the last to finish, in your twenties.', 'A cat’s collarbones are tiny and joined to nothing, so they can squeeze through gaps.'],
  },
  scapula: {
    text: 'The scapula is a flat triangle that slides over your back as you move your arm. The arm hangs from its corner.',
    stories: [
      ['How the shoulder blade moves', 'The scapula, or shoulder blade, isn’t fixed to the ribs at all. It lies on them in a bed of muscle and slides about. Push against a wall and it’s pulled flat. When you lift your arm above your head, about a third of the movement is the shoulder blade turning.'],
      ['Why shoulders come out of joint', 'At its corner is a cup that the arm bone fits, and the cup is hardly deeper than a saucer. That lets your arm swing more freely than any other limb. The price is that the shoulder is the joint that’s most easily dislocated, which means knocked out of place. Four muscles called the rotator cuff hold the ball in place, and they’re what swimmers and bowlers tear.'],
    ],
    fits: 'The scapula joins the clavicle (the collarbone) in front and the humerus (the upper arm bone) at the side. It does for the arm what the hip bone does for the leg. But the hip is built to carry weight, and the shoulder to move. In China 3,000 years ago, questions to the gods were scratched on the shoulder blades of oxen, and that’s the oldest Chinese writing we have.',
    count: '2', means: 'Probably from a word for shovel', meets: 'The clavicle and the humerus',
  },
  sternum: {
    text: 'The sternum is a flat bone like a tie, down the front of the chest. It guards the heart.',
    stories: [
      ['Pressing on the chest to save a life', 'The sternum is the breastbone, and the heart lies just behind it. If someone’s heart stops, you push down hard on the lower half of it, about twice a second, to squeeze blood round. The beat of the Bee Gees’ song Stayin’ Alive is the right speed, and people are taught to press in time to it. Surgeons who need to reach the heart saw the bone down the middle and wire it together again afterwards.'],
      ['Finding the ridge on your breastbone', 'Run a finger down from the notch at the bottom of your throat and you’ll feel a ridge across the bone. That’s where the second ribs join, so doctors count from there to know where to listen. The tip at the bottom is still gristle, a tough and bendy material, in children, and may not turn to bone until about 40.'],
    ],
    fits: 'The sternum closes the front of the rib cage. Seven pairs of ribs join it directly, through gristle that bends when you breathe, and the two clavicles meet it at the top. Doctors take marrow from it, as it goes on making blood all your life.',
    count: '1, in three parts', means: 'From the Greek for chest', meets: 'The clavicles and the ribs',
    know: ['Ancient writers saw it as a sword: the parts are the handle, the blade and the tip.', 'In flying birds it has a deep keel for the wing muscles. It’s the big flat bone in a roast chicken.'],
  },
  ribs: {
    text: 'The ribs make a cage that protects your heart and lungs, and lifts each time you breathe in.',
    stories: [
      ['How the ribs help you breathe', 'Your ribs aren’t fixed: they swing like the handle of a bucket. When you breathe in, muscles between them lift them up and out, a big flat muscle under the lungs pulls down, and air rushes in. You do it about 20,000 times a day. That’s why a cracked rib hurts so much, and there’s nothing to be done but wait.'],
      ['Do men have one rib fewer?', 'In the Bible God makes Eve from one of Adam’s ribs. Many people have believed that men must have one fewer. In 1543 Andreas Vesalius, who made the first good book about the body, counted and said that they don’t, which caused a row. If a surgeon takes out most of a rib and leaves its skin, it can grow back.'],
    ],
    fits: 'The ribs run from the 12 vertebrae of the chest round towards the sternum. The top seven pairs reach it, the next three join on to the ones above, and the last two float. Together they guard the heart and lungs, and part of the liver and the kidneys as well.',
    know: ['About one person in 200 has an extra one, above the rest.'],
    count: '24, in 12 pairs', means: 'Old English', meets: 'The vertebrae, and most of them the sternum',
  },
  humerus: {
    text: 'The humerus is the one bone of your upper arm, with a ball at the top that fits the shoulder.',
    stories: [
      ['Why hitting your funny bone hurts', 'Knock the inside of your elbow and a jolt runs down to your little finger. It isn’t the bone that hurts. The ulnar nerve runs in a groove round the back of the humerus with only skin over it, and you’ve squashed it. The name “funny bone” may be a joke, as humerus sounds just like humorous.'],
      ['Why the shoulder can move so freely', 'The top of the humerus is a ball as big as a squash ball, sitting in a cup much too small for it. That’s why you can throw. When a good baseball pitcher throws, the arm turns at the shoulder faster than in any other movement people make. Throw hard for years while you’re growing and the bone itself ends up twisted, and stronger on that side.'],
    ],
    fits: 'The humerus hangs from the scapula at the shoulder and makes the elbow with the radius and ulna. It matches the femur in your leg. One bone, then two, then lots of little ones is the pattern in every arm, wing and flipper, from bats to whales, and it goes back to a fish of 375 million years ago.',
    count: '2', means: 'Latin for shoulder', meets: 'The scapula, the radius and the ulna',
  },
  radius: {
    text: 'The radius is the forearm bone on the thumb side. It rolls over the other one when you turn your palm down.',
    stories: [
      ['How you turn your hand over', 'Hold your elbow still and turn your palm up, then down. The radius has rolled right over the ulna, so the two bones make an X. Its top is a small round disc, held in a ring, that spins like a wheel. Without that you couldn’t use a screwdriver, open a door or tip soup into your mouth.'],
      ['The usual way to break a wrist', 'When you trip you put out a hand, and most of the force goes into the radius. It snaps just above the wrist, and the hand is pushed back like the curve of a fork. Abraham Colles, a surgeon in Dublin, described it in 1814, long before X-rays, and it still has his name. It’s most common in children and in older people with thin bones.'],
    ],
    fits: 'The radius and the ulna are partners. The ulna makes the elbow and the radius makes the wrist. In the leg the tibia and fibula are the same pair, but they can’t roll over each other, which is why you can’t turn your foot over as you can your hand.',
    count: '2', means: 'Latin for a spoke or a ray', meets: 'The humerus, the ulna and the wrist',
    remember: 'It turns round the other forearm bone, as the radius of a circle can turn round its centre.',
  },
  ulna: {
    text: 'The ulna is the forearm bone on the little finger side. It makes the hinge of the elbow, and the point of it.',
    stories: [
      ['The bone at the point of the elbow', 'What you lean on at the table is the top of the ulna. It’s shaped like the open end of a spanner and grips the end of the humerus, so the elbow opens and shuts like a door. When you straighten your arm the tip fits into a hollow at the back, and that’s what stops it from bending the wrong way.'],
      ['Measuring with the forearm', 'The Egyptian cubit, used to build the pyramids, was the length of the forearm from the elbow to the tip of the middle finger, about 52 centimetres with the extra that they added. In English the ell, for measuring cloth, came to be much longer. Elbow means the bend, or bow, of the ell.'],
    ],
    fits: 'The ulna is the thinner of the two forearm bones at the wrist and the thicker at the elbow. The radius is just the other way round, and rolls about it. If you hold up an arm to save yourself from a blow, this is the bone that takes it, so archaeologists look for old breaks in it as a sign of fighting.',
    count: '2', means: 'Latin for elbow', meets: 'The humerus and the radius',
    remember: 'The ulna is under the little finger’s side.',
  },
  carpals: {
    text: 'The carpals are eight little bones like pebbles, in two rows, that let the wrist bend every way.',
    stories: [
      ['The eight bones of the wrist', 'The carpals are the bones of the wrist, and they fit together like a dry stone wall. No one of them moves far, but together they let the hand bend, tilt and circle. Students learn their names, from the thumb side, with a silly sentence whose words start with the same letters as the bones: Some Lovers Try Positions That They Can’t Handle.'],
      ['What carpal tunnel syndrome is', 'The carpals make an arch, with a tough band across it. Nine cords and a nerve run through the gap. If it swells, the nerve is squeezed, and your thumb and first fingers tingle and go numb, mostly at night. That’s carpal tunnel syndrome. Cutting the band fixes it, in about ten minutes.'],
    ],
    fits: 'The first row joins the radius, and the second row carries the metacarpals of the palm. Each of the eight has a page of its own here: scaphoid, lunate, triquetrum and pisiform, then trapezium, trapezoid, capitate and hamate. The seven tarsals do the same job in the foot.',
    count: '16, 8 in each wrist', means: 'From the Greek for wrist', meets: 'The radius and the metacarpals',
  },
  metacarpals: {
    text: 'The metacarpals are the long bones inside your palm. Their ends are your knuckles.',
    stories: [
      ['The boxer’s fracture', 'Hit something hard with a badly made fist and the metacarpal of the little finger snaps near the knuckle. It’s called a boxer’s fracture, though good boxers don’t get it. They hit with the first two knuckles, whose bones are thicker and locked firmly to the wrist. The people who turn up at hospital with it have usually punched a wall.'],
      ['How the human thumb is special', 'The first metacarpal, at the bottom of the thumb, is the short, free one. It can swing right across the palm, so your thumb meets the tip of each finger. Chimpanzees have a shorter thumb and can’t do it well. It lets us hold a needle, a pen or a stone axe, and it had changed in our ancestors by about two million years ago.'],
    ],
    fits: 'The metacarpals join the carpals of the wrist to the phalanges of the fingers. When you make a fist, your knuckles are their ends. In a horse only the middle one is left, very long and thick, and people call it the cannon bone: a horse walks on the tip of one finger.',
    count: '10, 5 in each hand', means: 'Greek for beyond the wrist', meets: 'The carpals and the phalanges',
    remember: 'Meta means after: after the carpals.',
  },
  phalanges: {
    text: 'The phalanges are the bones of the fingers and toes.',
    stories: [
      ['How your fingers move without muscles', 'There are no muscles in your fingers. The ones that bend them are up in your forearm, and pull on long cords. Hold your arm and waggle your fingers, and you can feel them at work. The ring finger shares its cords with its neighbours, which is why it’s so hard to lift by itself.'],
      ['Bat wings, whale flippers and panda paws', 'Every animal with a backbone and four limbs has the same bones in its hands, put to different use. A bat’s wing is skin stretched between hugely long fingers. A whale has them inside its flipper, with extra ones. A giant panda has a sixth “thumb” for holding bamboo, but that isn’t a finger bone at all. It’s a swollen bone of the wrist.'],
    ],
    fits: 'The phalanges are the last bones in the hands and the feet, beyond the long bones of the palm (the metacarpals) and of the foot (the metatarsals). There are 56 of them, more than a quarter of all the bones in your body. The big toe has two, as the thumb does, and it does most of the pushing when you walk.',
    count: '56: 3 in each finger and toe, but 2 in thumbs and big toes', means: 'From the phalanx, a Greek block of soldiers in rows', meets: 'The metacarpals or the metatarsals',
    remember: 'Phalanges for fingers.',
  },
  sacrum: {
    text: 'The sacrum is five bones of the spine that join into one, wedged between the hips.',
    stories: [
      ['Why it’s called the holy bone', 'The Romans called it os sacrum, the holy bone, after the Greeks, and nobody is sure why. It may have been the part of an animal that was given to the gods. Some Jewish and Muslim stories tell of a small bone at the bottom of the spine that never rots, from which the whole body will be made again.'],
      ['How it carries your weight', 'The sacrum is a wedge, wider at the top, and it’s jammed between the two hip bones like the stone at the top of an arch. All the weight of your upper body goes through it and out to your legs. It’s five vertebrae that have joined up, and you can still see the holes where the nerves come out.'],
    ],
    fits: 'The sacrum has the last of the free vertebrae above it and the coccyx below. With the hip bones it makes the pelvis, the bowl that holds up your insides. In women it’s shorter, wider and less curved, which leaves more room for a baby to be born.',
    count: '1', means: 'Latin for holy', meets: 'The vertebrae, the hip bones and the coccyx',
  },
  coccyx: {
    text: 'The coccyx is the end of your spine: three to five little bones, mostly joined.',
    stories: [
      ['What’s left of a tail', 'Before you were born, at about five weeks, you had a tail with ten or so tiny bones in it. Most of it was soon taken back into the body. The coccyx is what stayed. Our ancestors lost theirs about 25 million years ago, and scientists found in 2024 which change to one gene probably did it. Very rarely a baby is born with a small soft one.'],
      ['What the tailbone still does', 'The coccyx, or tailbone, may be left over from a tail, but muscles and cords that hold up your bottom are fixed to it. It also takes some of the weight when you lean back in a chair. Fall hard on ice and you can bruise or break it, and then sitting is miserable for weeks. You can buy cushions with a hole for it.'],
    ],
    fits: 'The coccyx is the very end of the spine, below the sacrum. Apes, like us, have one and no tail. Monkeys still have the full set, and some can hang by it. The Greek doctor Herophilus is thought to have named it after the cuckoo, more than 2,200 years ago.',
    count: '1', means: 'Greek for cuckoo, as it looks like the beak', meets: 'The sacrum',
    remember: 'Cuckoo and coccyx.',
  },
  ilium: {
    text: 'The ilium is the big, wide top of the hip bone. The edge is what you feel when you put your hands on your hips.',
    stories: [
      ['The wide bone at your hips', 'The ilium is the big wing of bone that your belt sits on. The strongest muscles in the body, in your bottom, are fixed to the back of it, and keep you from tipping over at every step. In a chimpanzee it’s tall and flat. In us it’s short and curves round to the side like a bowl, because we walk upright.'],
      ['Where doctors take bone and marrow from', 'The top edge of the ilium is thick and full of marrow, the soft filling that makes blood, and it’s close to the skin. When surgeons need some bone to mend a break they often take a piece from here, and it grows back. A doctor who wants to test your marrow puts a needle into the back of it. It makes new blood for the whole of your life.'],
    ],
    fits: 'The ilium is one of three bones, with the ischium and the pubis, that meet in the cup of the hip and join up in your teens. A gristly joint fixes it to the sacrum. Lucy, the famous skeleton from Ethiopia, had one shaped like ours, so we know that her kind walked upright 3.2 million years ago.',
    count: '2', means: 'Latin for the side of the body', meets: 'The sacrum, the ischium and the pubis',
    remember: 'It isn’t the ileum with an e, which is part of the gut.',
  },
  ischium: {
    text: 'The ischium is the lowest part of the hip bone. You’re sitting on two of them.',
    stories: [
      ['The bones you sit on', 'Sit on your hands on a hard chair and you’ll feel two knobs. They’re the bottom of the two ischia, and they carry you when you sit up straight. Cyclists sometimes go to a shop and sit on a piece of foam that shows how far apart theirs are, so as to buy a saddle that fits.'],
      ['How a hamstring is pulled', 'The three hamstrings, the long muscles down the back of the thigh, all start from the ischium. When a sprinter pulls up clutching the back of a leg, one of them has torn, often close to this bone. In a teenager, whose bones are still growing, it can pull a piece of the bone right off.'],
    ],
    fits: 'The ischium is the lowest of the three parts of the hip bone, with the ilium above and the pubis in front. The sciatic nerve, the thickest in the body, runs just behind it. The pain called sciatica takes its name from the Greek word for the hip, as ischium does.',
    count: '2', means: 'From the Greek for hip', meets: 'The ilium and the pubis',
    remember: 'You sit on the ischium.',
  },
  pubis: {
    text: 'The pubis is the front of the hip bone. The two sides meet in the middle, at a joint of gristle.',
    stories: [
      ['The joint at the front of the hips', 'The left and right pubis meet at the front, low down, with a pad of gristle between. It hardly moves. Before a baby is born the body makes a hormone called relaxin that softens it, so that the ring can open by a few millimetres. For some women that makes walking very painful for a while.'],
      ['Telling whether a skeleton was a man or a woman', 'When a skeleton is found, the pubis is the first place an expert looks. In a woman the arch below the joint is wide, more like the angle between your thumb and first finger. In a man it’s narrow, like the one between your first two fingers. The faces of the joint also wear smooth with time, so they give a good guess at the age.'],
    ],
    fits: 'The pubis is the front part of the hip bone, joined to the ilium and the ischium. The muscles of your belly are fixed to the top of it, and the ones that pull your legs together to the bottom. Footballers strain it by kicking so often.',
    count: '2', means: 'Latin for grown-up', meets: 'The ilium and the ischium',
  },
  femur: {
    text: 'The femur is the thigh bone, about a quarter of your height. It can hold up many times your weight.',
    stories: [
      ['The strongest bone in the body', 'The femur is the longest, heaviest and strongest bone in the body. Along its length it can carry about 30 times your weight. It isn’t solid. It’s a tube, which is nearly as strong as a rod and much lighter, and the spongy bone at the top is laid out in curved lines just where the strain comes. Engineers noticed that it looks like the inside of a crane.'],
      ['Breaking a hip, and new hips', 'The top of the femur leans in on a narrow neck to meet the hip. That’s what breaks when an old person falls and “breaks a hip”. In 1962 the surgeon John Charnley, at Wrightington in Lancashire, put a small steel ball and a plastic cup in place of the joint, and it worked. About 100,000 people in Britain now get a new hip each year.'],
    ],
    fits: 'The femur fits into the cup of the hip bone at the top and rests on the tibia at the knee, with the patella in front. If you find one, you can work out how tall its owner was, as it’s about a quarter of a person’s height. Marrow in it makes blood in children, and turns to fat later.',
    know: ['The skull and crossbones usually has two of these.'],
    count: '2', means: 'Latin for thigh', meets: 'The hip bone, the tibia and the patella',
  },
  patella: {
    text: 'The patella is a small shield in front of the knee, inside the cord of the thigh muscle. It helps you straighten your leg.',
    stories: [
      ['What the kneecap does', 'The patella, or kneecap, isn’t joined to any other bone. It sits inside the cord that runs from the thigh muscle to the shin and holds that cord away from the knee. That gives the muscle better leverage, by about a third. Going downstairs, it’s pressed back with several times your weight, which is why sore knees hate stairs.'],
      ['The knee-jerk test', 'A doctor taps the cord just below your kneecap with a small rubber hammer, and your foot kicks. The message goes only as far as the spine and back, and doesn’t wait for the brain, so you can’t stop it. It takes about a twentieth of a second. It shows that the nerves in your lower back are working. The test has been used since 1875.'],
    ],
    fits: 'The patella is the biggest of the sesamoid bones, the ones that grow inside cords. The name is from sesame seeds, as most of them are tiny. The pisiform in the wrist is another. The patella lies in front of the femur, the thigh bone. In babies it’s still soft gristle, not bone.',
    count: '2', means: 'Latin for a little dish', meets: 'The femur',
  },
  tibia: {
    text: 'The tibia is the shin bone, which carries your weight below the knee. Its front edge is just under the skin.',
    stories: [
      ['Why a knocked shin hurts so much', 'Nothing covers the front of the shin but skin, and that’s why a knock there hurts so much and why footballers wear pads. When a tibia breaks it often comes through the skin. In the days before germs were understood that usually meant losing the leg. Joseph Lister’s first success with clean wounds, in 1865, was a boy of 11 with a broken tibia.'],
      ['Sore shins, and flutes made of bone', 'Run too much too soon and the tibia gets sore where the muscles pull on it, and may even crack. Given time it grows thicker. In Latin tibia was a flute as well as a shin, because the first flutes were made from animals’ leg bones. The oldest known, from Germany, are about 40,000 years old and made of bird bone and ivory.'],
    ],
    fits: 'The tibia is the second longest bone, after the femur, which stands on it at the knee. At the bottom it rests on the talus. The thin fibula runs down beside it. The two match the radius and ulna in the forearm, but here one does nearly all the work.',
    count: '2', means: 'Latin for shin, and for a flute', meets: 'The femur, the fibula and the ankle',
    know: ['The lump on the inside of your ankle is the end of it.'],
    remember: 'The tibia is the thick one, and the fibula the fine one.',
  },
  fibula: {
    text: 'The fibula is the thin bone beside the shin. It carries little weight, and gives muscles something to hold.',
    stories: [
      ['Why it’s named after a brooch', 'A Roman brooch, a fibula, was like a safety pin: a thick side and a thin pin that closed against it. Someone looked at the two bones of the lower leg side by side and saw the same thing. The tibia’s the solid part, and the fibula’s the pin. It carries only about a tenth of your weight or less.'],
      ['The bone surgeons can borrow', 'You can lose most of the middle of a fibula and still walk and run. So when a surgeon has to rebuild a jaw or an arm, this is where the bone comes from. It’s cut out with its own blood supply, shaped and wired in. Only the bottom end has to stay, because it holds the ankle together.'],
    ],
    fits: 'The fibula runs from just below the knee to the ankle, beside the tibia. The knob on the outside of your ankle is its end. When you “go over” on your ankle, that’s often the part that breaks. In a horse or a cow hardly any of it is left.',
    count: '2', means: 'Latin for a brooch pin', meets: 'The tibia and the ankle',
    remember: 'It looks like the pin of a brooch whose other side is the tibia.',
  },
  tarsals: {
    text: 'The tarsals are the seven bones of the ankle, heel and arch.',
    stories: [
      ['How the arch of the foot works', 'The seven tarsals and the bones in front of them make an arch like a bridge. When you put your weight on it, it flattens a little and stores energy, and gives it back as you push off. It saves nearly a fifth of the effort of running. Babies look flat-footed because there’s a pad of fat under the arch until they’re about three.'],
      ['Footprints 3.7 million years old', 'About 3.7 million years ago a volcano dropped ash in what’s now Tanzania, rain made it like wet cement, and two or three people walked across it. Mary Leakey’s team found the trail in 1978. The prints have a heel, an arch and a big toe in line with the rest. Our ancestors had feet like ours long before they had brains like ours.'],
    ],
    fits: 'The tarsals join the leg to the metatarsals. Each has a page here: the talus on top, the calcaneus at the heel, then the navicular, the cuboid and three cuneiforms. They match the carpals in the wrist, but they’re much bigger and hardly move, since they have to carry you.',
    count: '14, 7 in each foot', means: 'From the Greek for the flat of the foot', meets: 'The tibia, the fibula and the metatarsals',
    remember: 'Tarsals for the toes, and carpals for the hands.',
  },
  metatarsals: {
    text: 'The metatarsals are the five long bones in the middle of the foot.',
    stories: [
      ['David Beckham’s broken foot', 'In April 2002, seven weeks before the World Cup, David Beckham broke the second metatarsal in his left foot playing for Manchester United. Few people had heard of it. The Sun printed a life-size photo of the foot for its readers to touch and pray for. He was fit in time, just, and Wayne Rooney broke one before the next World Cup, in 2006.'],
      ['Soldiers’ sore feet', 'Doctors in the Prussian army noticed in 1855 that new recruits got swollen, painful feet after long marches. When X-rays came along they could see why: a fine crack in a metatarsal. Dancers and runners get it too. A bone gets stronger with use, but only if it has time to mend between one day and the next.'],
    ],
    fits: 'The metatarsals are to the foot what the metacarpals are to the hand. They run from the tarsals to the phalanges of the toes, and their front ends are the ball of your foot. The first, behind the big toe, is the thickest, and takes about a third of the load.',
    count: '10, 5 in each foot', means: 'Greek for beyond the tarsals', meets: 'The tarsals and the phalanges',
  },
  frontal: {
    text: 'The frontal is your forehead, and the roof over your eyes.',
    stories: [
      ['How the forehead grows', 'You were born with two frontal bones and a gap down the middle of your forehead. The gap lets the skull squeeze through at birth and then grow with the brain. They join up by about the age of two. In a few people the line never closes, and it can still be seen on the skull of a grown-up.'],
      ['Phineas Gage and the iron bar', 'In 1848 an explosion sent an iron bar longer than a cricket bat through the head of Phineas Gage, an American railway worker. It went in under the cheek and out through the frontal bone. He sat up and talked. He lived for 11 more years, but friends said that he was rude and unreliable and “no longer Gage”. It was an early clue that the front of the brain shapes who we are.'],
    ],
    fits: 'The frontal bone meets the two parietal bones across the top of the head, and the nasal, zygomatic and other face bones below. Neanderthals had a heavy ridge over the eyes and a low, sloping forehead. Our forehead goes straight up, to make room for a big front to the brain.',
    count: '1', means: 'From the Latin for forehead', meets: 'The parietal bones and the nose',
    know: ['The hollows in it are the sinuses that ache with a cold.'],
    remember: 'At the front.',
  },
  parietal: {
    text: 'The parietals are the two large, curved bones that make the top and sides of your head.',
    stories: [
      ['The soft spot on a baby’s head', 'Put a hand very gently on the top of a baby’s head and you can feel a pulse. The parietal bones haven’t yet met the frontal one, and there’s only tough skin over the brain. It looks alarming, but it’s quite strong. Doctors feel it: if it’s sunken the baby needs a drink, and if it bulges something’s wrong.'],
      ['Stone Age skull operations', 'People were cutting holes in each other’s skulls, most often in a parietal bone, at least 7,000 years ago, all over the world. Nobody knows quite why: for headaches, perhaps, or fits, or to let out a spirit. The edges of many of the holes have healed over, so the patients lived. It was done with a sharp stone and nothing for the pain.'],
    ],
    fits: 'The two parietal bones meet along the top of the head and are the walls and roof of the skull. The frontal bone is in front, the occipital behind and a temporal below on each side. They fit together along wiggly lines, like a jigsaw, which slowly close up as you get older.',
    count: '2', means: 'From the Latin for wall', meets: 'The frontal, temporal and occipital bones',
    remember: 'They’re the walls of the skull.',
  },
  temporal: {
    text: 'The temporal is the side of the head, round the ear. The inner ear is inside it, in the hardest bone there is.',
    stories: [
      ['The hardest bone in the body', 'A part of the temporal bone, deep inside, is so dense that it’s called the petrous part, from the Latin for stone. It holds the coils that you hear with and the loops that tell you which way is up. It lasts so well that it’s the best place in an ancient skeleton to look for DNA. Most of what we know about who moved where in the Stone Age comes from it.'],
      ['Why a blow to the temple is dangerous', 'Your temple, beside the eye, is where four bones of the skull meet, and the bone there is only a couple of millimetres thick. An artery runs just inside. A blow there can burst it. The person may get up and seem quite well, and then collapse hours later. The actress Natasha Richardson died after a small fall on a ski slope in 2009 from this kind of bleeding.'],
    ],
    fits: 'The temporal bones lie below the parietals, one on each side. Each has the socket for the mandible, and holds the malleus, incus and stapes of the ear. The knob behind your ear is hollow, like a honeycomb, and an ear infection could spread into it before there were antibiotics.',
    count: '2', means: 'From the Latin for time', meets: 'The mandible, the parietal bones and the sphenoid',
  },
  occipital: {
    text: 'The occipital is the back and base of your skull. The spinal cord comes out through a big hole in it.',
    stories: [
      ['Where the spinal cord leaves the skull', 'The spinal cord comes out of the skull through a hole in the occipital bone a bit wider than a £2 coin. In animals on four legs the hole is towards the back. In us it’s right underneath, so that the head balances on top. In 1924 Raymond Dart, in South Africa, saw that in the skull of a child from long ago, and knew that it had walked upright.'],
      ['The bump on the back of the head', 'Feel the back of your head, low down in the middle, and there may be a bump. A strong cord is fixed there that helps to hold up your head. It’s bigger in people and animals who run, and apes hardly have it. In 2019 newspapers said that young people were growing horns there from looking at their phones, but the study didn’t show that.'],
    ],
    fits: 'The occipital bone is the back and floor of the skull. It meets the parietals above and the temporals at the sides, and it rests on the atlas, the first bone of the spine. The part of the brain that deals with seeing is just inside it, and that’s why a bang on the back of the head can make you see stars.',
    count: '1', means: 'Latin for the back of the head', meets: 'The parietal bones and the atlas',
  },
  sphenoid: {
    text: 'The sphenoid is a bone shaped like a butterfly in the middle of the head. It touches nearly all the others in the skull.',
    stories: [
      ['A bone shaped like a butterfly', 'Hold the sphenoid up and it looks like a butterfly or a bat, with two pairs of wings and two legs hanging down. You can’t feel it except at the temples, where the big wings come to the surface. The nerves from your eyes pass through holes in it. It’s one of the hardest bones to draw, and medical students dread it.'],
      ['Where the pituitary gland sits', 'On top of the sphenoid is a dip the shape of a saddle, and doctors call it the sella turcica, Turkish saddle. In it sits the pituitary gland, as big as a pea, which tells your body when to grow. If a tumour grows there, surgeons can reach it by going up the nose and through this bone, with no cut to be seen.'],
    ],
    fits: 'The sphenoid is the keystone of the skull. It touches the frontal, parietal, temporal, occipital, ethmoid and vomer bones, and others in the face, and holds them all together. Its neighbour in front, the ethmoid, is just as hidden and even more delicate.',
    count: '1', means: 'Greek for like a wedge', meets: 'Nearly every bone of the skull',
  },
  ethmoid: {
    text: 'The ethmoid is a light bone full of tiny holes, between the eyes and behind the nose.',
    stories: [
      ['How you smell things', 'At the top of your nose is a small plate with about 40 tiny holes in it. Nerves as fine as threads go up through them from the nose straight into the brain. Smell is the only sense that reaches the brain so directly, and that may be why a smell can bring back a memory so sharply. A hard knock to the head can shear the threads, and then you smell nothing.'],
      ['The thinnest walls in the skull', 'The ethmoid weighs hardly anything, because it’s mostly air. The wall between it and the eye is so thin that it’s called the paper plate, lamina papyracea. If a ball hits someone in the eye, this wall can break and save the eyeball from bursting. Dogs have a far bigger and more folded one than ours, which is part of why they smell so well.'],
    ],
    fits: 'The ethmoid lies between the eyes, below the frontal bone and in front of the sphenoid. The vomer joins it from below, and the two of them make the wall down the middle of the nose. Curled shelves on its sides warm and wet the air as you breathe in.',
    count: '1', means: 'Greek for like a sieve', meets: 'The frontal bone, the sphenoid and the vomer',
  },
  zygomatic: {
    text: 'The zygomatics are your cheekbones. They hold the shape of the face and the outer edge of the eye socket.',
    stories: [
      ['The muscle that makes you smile', 'The muscle that pulls up the corners of your mouth is fixed to the zygomatic, the cheekbone. Guillaume Duchenne, a French doctor, tested it in the 1860s with electric wires on a man’s face. He found that a smile made that way looks false. A real one also uses the muscle round the eyes, and most people can’t do that on purpose.'],
      ['Broken cheekbones', 'The cheekbone sticks out to protect the eye, so it’s what gets broken in fights and falls, after the nose. It often cracks in three places at once, and is pushed in, so that the cheek looks flat. A surgeon can hook it out again through a small cut hidden in the hair. High cheekbones, the ones models have, are only a matter of how this bone is shaped.'],
    ],
    fits: 'The zygomatic is a sort of buttress. It joins the maxilla to the temporal and frontal bones, and takes the force of chewing up to the sides of the skull. Its thin arch runs back towards the ear, and you can feel it. One of the muscles that shut the mandible passes under it.',
    count: '2', means: 'From the Greek for yoke', meets: 'The maxilla, the temporal and the frontal bones',
    remember: 'Its name comes from the Greek for a yoke, the wooden bar that joins two oxen. This bone joins the face to the side of the head.',
  },
  nasal: {
    text: 'The nasals are two small oblongs that make the bridge of your nose.',
    stories: [
      ['Why noses break so easily', 'The two nasal bones are thin and stick out, so they break more often than any other bone in the face. A doctor who sees a broken nose straight away can push it back by hand. After two weeks it will have set crooked. Michelangelo had a flat nose all his life, because another young sculptor, Pietro Torrigiano, had punched him when they were students.'],
      ['Why a skull has no nose', 'Only the top of your nose is bone. Pinch it and move your fingers down, and you’ll feel where it turns to gristle. That rots away, and leaves the hole in the middle of a skull. It’s also why we can’t be sure what noses looked like in people from long ago, though Neanderthals’ nasal bones show that theirs were very big.'],
    ],
    fits: 'The nasal bones hang from the frontal bone, between the two maxillas. The wall that divides the inside of the nose is made of the ethmoid, the vomer and gristle. People whose ancestors lived in cold, dry places often have a long, narrow nose, which warms the air better.',
    count: '2', means: 'From the Latin for nose', meets: 'The frontal bone and the maxilla',
  },
  lacrimal: {
    text: 'The lacrimal is thin and small as a fingernail, at the inside corner of each eye.',
    stories: [
      ['Where tears go', 'Look in a mirror and pull down your lower eyelid. Near the nose there’s a tiny dot, which is a drain. Tears run into it, down a groove in the lacrimal bone and into the back of your nose. When you cry there’s too much for the drain, so some goes down your cheeks and the rest makes your nose run. Eye drops go the same way, and that’s why you can taste them.'],
      ['Why babies get sticky eyes', 'In about one baby in 20 the tube that drains tears into the nose hasn’t opened by the time they’re born, and the eye is always wet and sticky. Rubbing the side of the nose gently is often enough to clear it. Nearly all are open by the first birthday. If not, a doctor can slide a thin wire down.'],
    ],
    fits: 'The lacrimal is the smallest bone of the face. It’s wedged into the inside corner of the eye socket, between the maxilla, the ethmoid and the frontal bone. Seven different bones go to make each eye socket, and this is the one that nobody remembers.',
    count: '2', means: 'From the Latin for tear', meets: 'The maxilla, the ethmoid and the frontal bone',
    remember: 'Lacrima is Latin for a tear, and this bone has the drain for your tears.',
  },
  maxilla: {
    text: 'The maxilla is the upper jaw. It holds the top teeth and makes the floor of the eyes and most of the roof of the mouth.',
    stories: [
      ['How a cleft palate happens', 'The roof of your mouth starts as two shelves that grow towards each other and join at about ten weeks, when a baby in the womb is no bigger than a plum. If they don’t meet, the baby is born with a cleft palate, and sometimes a split lip too. It happens to about one in 700. Without an operation it’s hard to feed and to speak clearly. With one, there may be only a faint scar.'],
      ['Why a cold makes your teeth ache', 'Behind each cheek there’s a hollow in the maxilla as big as a walnut, the largest of the sinuses. It drains upwards, which is a bad design for something that stands on two legs. So it fills up when you have a cold, and your top teeth ache, because their roots nearly poke into it. It may be there to make the skull lighter.'],
    ],
    fits: 'The two maxillas are the middle of the face. They hold the top teeth against those of the mandible, and touch almost all the other face bones: the nasal, lacrimal and zygomatic, the ethmoid and the vomer. A baby’s first tooth is usually at the bottom, but the top front pair aren’t long after.',
    count: '2, joined in the middle', means: 'Latin for jaw', meets: 'The zygomatic, nasal and lacrimal bones',
    remember: 'The mandible moves, and the maxilla doesn’t.',
  },
  vomer: {
    text: 'The vomer is the thin plate that divides your nose in two.',
    stories: [
      ['Why it’s named after a plough', 'A vomer was the iron blade of a Roman plough, the part that cuts the soil. This bone is thin, flat and comes to an edge, so the name suits it. It stands upright at the bottom of the nose and splits it into left and right. Behind it the two halves join up again and lead to the throat.'],
      ['Noses that aren’t straight inside', 'Hardly anyone has a perfectly straight wall down the middle of the nose. In some people it bends so far that one side is nearly blocked, and they snore. Surgeons can straighten it. You also breathe mostly through one side at a time, and it swaps over every few hours without your noticing. That’s quite normal.'],
    ],
    fits: 'The vomer stands on the floor of the nose, which is the roof of the mouth, made by the maxilla. The ethmoid comes down to meet it from above, and the sphenoid sits behind. Gristle fills the space in front. Some animals, such as snakes and cats, have an extra organ for smells beside it that we’ve nearly lost.',
    count: '1', means: 'Latin for ploughshare', meets: 'The sphenoid, the ethmoid and the maxilla',
  },
  malleus: {
    text: 'The malleus is the first of three tiny bones that pass sound through the ear. It’s fixed to the eardrum.',
    stories: [
      ['How the eardrum passes on sound', 'Sound makes your eardrum shake, sometimes by less than the width of an atom. The handle of the malleus, or hammer, is fixed to the back of it and shakes too. Its head pushes the next bone along. A tiny muscle tightens the drum when there’s a loud noise, but it’s too slow to save you from a bang.'],
      ['How a jaw bone became an ear bone', 'In reptiles the malleus is part of the hinge of the jaw. Over about 100 million years, in the ancestors of mammals, the jaw changed to a new hinge and the old bones shrank and were taken over for hearing. Fossils from China show animals halfway through the change. You can still see it happen in a baby kangaroo or possum, whose ear bones start out joined to the jaw.'],
    ],
    fits: 'The malleus is the first of three bones in a chain, then the incus and the stapes. They sit in a small space full of air inside the temporal bone. A tube runs from there to the back of your throat, and when you swallow in a plane it opens, and your ears pop.',
    count: '2', means: 'Latin for hammer', meets: 'The eardrum and the incus',
    remember: 'The three ear bones are also called the hammer (malleus), the anvil (incus) and the stirrup (stapes). That’s their order from the eardrum inwards.',
  },
  incus: {
    text: 'The incus is the middle one of the three tiny bones of the ear. It passes the shaking on to the next.',
    stories: [
      ['How the anvil makes sound stronger', 'The incus, or anvil, has a hollow that fits the head of the malleus (the hammer), and a long thin arm that reaches to the stapes (the stirrup). The two arms are different lengths, so it works as a lever, and makes the push stronger. Air shakes easily and the liquid of the inner ear doesn’t, so without the three small bones nearly all the sound would bounce off.'],
      ['What happens when it wears away', 'The end of the incus’s long arm has a poor supply of blood. After years of ear infections it can wear away, and then the chain is broken and you go rather deaf in that ear. Surgeons can put in a tiny strut of titanium, working through a microscope. A blow to the head can also knock the incus out of place, as it’s held only by its neighbours.'],
    ],
    fits: 'The incus is the middle one of the three tiny bones of the ear, between the malleus and the stapes, and the heaviest of them, at about 25 thousandths of a gram. Like the malleus it was once a bone of the jaw, in our reptile-like ancestors. All three are as big in a newborn baby as they’ll ever be.',
    count: '2', means: 'Latin for anvil', meets: 'The malleus and the stapes',
    remember: 'The hammer hits the anvil.',
  },
  stapes: {
    text: 'The stapes is the smallest bone you have, about 3 millimetres long. It knocks on a little window into the inner ear.',
    stories: [
      ['How sound reaches the brain', 'The stapes, or stirrup, weighs about 3 thousandths of a gram. Its flat foot fits a small window into the inner ear, which is full of liquid. Each time it pushes, a wave runs along thousands of tiny hairs, and they send signals to the brain. The hairs don’t grow back, which is why loud music does harm that lasts.'],
      ['A bone that can stop moving', 'In some people, bone grows round the foot of the stapes until it can’t move, and they slowly go deaf. That may be what happened to Beethoven, though nobody can be sure. In 1956 John Shea, in Memphis, took the bone out of a woman’s ear and put in a tiny Teflon one. She could hear again. It’s now done in under an hour.'],
    ],
    fits: 'The stapes is the last of the three tiny bones that pass sound through the ear, after the malleus and the incus, and the smallest bone in the body. It’s also the oldest of the three: it was once part of a fish’s gill arch, then a prop for the jaw, and frogs and birds have it as their only ear bone. The smallest muscle in the body holds it steady.',
    count: '2', means: 'Latin for stirrup', meets: 'The incus',
    know: ['The three ear bones (malleus, incus and stapes) between them make sound about 20 times stronger.'],
    remember: 'It looks just like a stirrup, the metal loop that a rider’s foot goes in, and stapes is Latin for stirrup.',
  },
  hyoid: {
    text: 'The hyoid is a little horseshoe under your chin that doesn’t touch another bone. It holds up the tongue.',
    stories: [
      ['How it helps you to talk', 'The hyoid hangs in the throat from muscles and cords, and the tongue is rooted in it. It moves when you swallow, which you can feel under your chin. In 1989 one was found in Kebara cave, in Israel, from a Neanderthal who died about 60,000 years ago. It’s almost exactly like ours, which is one reason to think that they could speak.'],
      ['Why detectives look at this bone', 'It takes a hard squeeze to break the hyoid, and a fall won’t usually do it. So in detective stories, and in real life, a broken one makes the police think of strangling. But in young people it bends and may not break at all, so an unbroken one proves nothing.'],
    ],
    fits: 'The hyoid is the only bone in the body that doesn’t touch another. The mandible is above it and the voice box below. It began, like the bones of the ear, as part of the gill arches of a fish. Howler monkeys have one as big as a cup, and it makes their roar carry for three miles.',
    count: '1', means: 'Greek for shaped like a U', meets: 'None, only muscles',
  },
  atlas: {
    text: 'The atlas is the top of the spine. It’s a ring that the skull rests on, and lets you nod.',
    stories: [
      ['Named after the Titan who held up the sky', 'In Greek myth Atlas was a Titan who fought against Zeus, and for that he had to hold up the sky for ever. This bone holds up the round globe of your head, about 5 kilograms of it. Two smooth hollows on top fit two bumps on the bottom of the skull, like a rocking chair. That’s what lets you nod.'],
      ['A bone that’s only a ring', 'Every other vertebra has a solid drum in front. The atlas has none and is only a ring. When you were growing in the womb its drum came away and joined the bone below as a peg. If you dive into shallow water and hit your head, the ring can burst. Because it bursts outwards, the cord inside sometimes escapes harm.'],
    ],
    fits: 'The atlas is the first of the seven bones of the neck, with the occipital bone of the skull above and the axis below. Every mammal has seven, from mice to giraffes, except sloths and manatees. The big book of maps has the same name because the Titan was drawn on the front of early ones.',
    count: '1', means: 'After the Titan who held up the sky', meets: 'The occipital bone and the axis',
    remember: 'Atlas holds up your globe.',
  },
  axis: {
    text: 'The axis is the second bone of the neck, under the atlas. It has a peg that the ring above turns round, so that you can shake your head.',
    stories: [
      ['How you shake your head', 'The axis has a peg that sticks up through the ring of the atlas, and the ring turns round it. About half of all the turning that your neck can do happens here. A strong strap across the back of the peg keeps it away from the spinal cord. When you check over your shoulder in the car you’re using this joint.'],
      ['The hangman’s fracture', 'If the head is jerked back hard, the axis snaps at the sides. It was called the hangman’s fracture in 1965, by a doctor who saw that the X-rays of people hurt in car crashes looked just like the bones of men who had been hanged. In a crash it’s often not deadly, and it mends in a brace. Headrests in cars are there to prevent it.'],
    ],
    fits: 'The axis is the second bone of the neck, under the atlas and above five that are more or less alike. The two are different from all the others because they have to let the head move and still hold it on. Owls, which can turn their heads three quarters of the way round, have 14 bones in the neck.',
    count: '1', means: 'Latin for axle', meets: 'The atlas and the next one down',
    remember: 'You say yes with the atlas and no with the axis.',
  },
  scaphoid: {
    text: 'The scaphoid is a small bone shaped like a boat at the bottom of the thumb.',
    stories: [
      ['The break that X-rays can miss', 'You fall on your hand, the wrist is sore near the thumb, and the X-ray looks fine. Doctors will still put it in plaster if it hurts when they press the hollow at the bottom of the thumb. The scaphoid is known for cracks that don’t show for a week or more. It’s the wrist bone that’s broken most often, mainly by young men.'],
      ['Why it’s slow to mend', 'Blood gets into the scaphoid at the far end and has to run back. If the bone breaks across the middle, the near part is cut off and may die. It can take three months or longer to mend, and some never do without a screw. If it’s missed, the wrist wears out years later.'],
    ],
    fits: 'The scaphoid is the largest bone of the first row of the wrist, and joins the radius to the trapezium under the thumb. It ties the two rows together, so it takes a good deal of strain. The foot has a bone named after the same thing, the navicular. Scaphoid comes from the Greek for a boat and navicular from the Latin.',
    count: '2', means: 'Greek for like a boat', meets: 'The radius, the lunate and the trapezium',
  },
  lunate: {
    text: 'The lunate is a half-moon in the middle of the wrist.',
    stories: [
      ['A bone shaped like a half-moon', 'Seen from the side the lunate is a crescent, and it cups the round head of the capitate, the big bone in the middle of the wrist. In a very hard fall it can be squeezed out of its place like a pip, towards the palm, and press on the nerve there. On an X-ray it looks like a cup that’s been tipped over, and doctors are taught to look for the spilled teacup.'],
      ['When the bone loses its blood supply', 'In 1910 Robert Kienböck, an X-ray doctor in Vienna, described people whose lunate slowly crumbled. The lunate often has only one small blood vessel, and if that fails the bone dies. It happens mostly to men who work with their hands, and nobody is sure why. There’s an operation that takes the load off it by making the radius a little shorter.'],
    ],
    fits: 'The lunate is in the middle of the first of the wrist’s two rows of bones, between the scaphoid and the triquetrum. With the scaphoid it sits against the end of the radius and takes most of the push when you lean on your hand. Its name is from luna, the Moon, like lunar and lunatic.',
    count: '2', means: 'Latin for shaped like a crescent', meets: 'The radius, the scaphoid and the capitate',
  },
  triquetrum: {
    text: 'The triquetrum is a little pyramid on the little finger side of the wrist.',
    stories: [
      ['Where to find it', 'The triquetrum is a small three-sided bone on the little finger side of the wrist. Bend your hand towards your thumb and press just below the knob of the ulna, and you’ll find it. When someone falls with the hand bent back, a flake can be chipped off the back of it. That’s the second commonest break in the wrist, and it nearly always mends well.'],
      ['How it moves with its neighbours', 'A smaller bone, the pisiform, sits on the front of the triquetrum and can be pushed about. The triquetrum itself moves a surprising way. When you tilt your hand to the side it slides down the slope of the hamate like a screw, and that helps the two rows of the wrist to turn against each other.'],
    ],
    fits: 'The triquetrum is third in the first of the wrist’s two rows of bones, after the scaphoid and the lunate, and before the pisiform. It doesn’t touch the ulna: there’s a pad of gristle in between, and tennis players and gymnasts wear that out. Its old name was the cuneiform, but that’s now kept for three bones in the foot.',
    count: '2', means: 'Latin for three-cornered', meets: 'The lunate, the pisiform and the hamate',
    remember: 'Tri, as in triangle.',
  },
  pisiform: {
    text: 'The pisiform is a little round bone that sits on top of another, the triquetrum. You can feel it, and wiggle it, at the bottom of your palm.',
    stories: [
      ['The lump you can wiggle', 'Turn your palm up, and feel at the bottom of it, on the little finger side, for a hard lump. That’s the pisiform. If you relax your wrist you can wiggle it from side to side. It’s inside the cord of a muscle that bends the wrist, and acts as a pulley. It’s what you lean on when you write.'],
      ['Why ours is small and round', 'In nearly every other animal with hands the pisiform is long, like a little heel sticking out of the wrist, and gives the muscle more leverage for climbing or walking on all fours. Ours lost its growing end some time in the last few million years. Our relatives of about 3.2 million years ago, the same kind as the famous skeleton Lucy, still had the long kind.'],
    ],
    fits: 'The pisiform ends the first row of the wrist and sits on the triquetrum. Like the patella in the knee, it’s a sesamoid bone, one that grows inside a cord. It’s the last of the eight wrist bones to turn from gristle to bone, at about 9 to 12. The nerve to your little finger runs right beside it, and cyclists who lean on it for hours get a numb hand.',
    count: '2', means: 'Latin for like a pea', meets: 'The triquetrum',
    remember: 'Pea-shaped.',
  },
  trapezium: {
    text: 'The trapezium is the bone under the thumb. The saddle-shaped joint on it is what lets your thumb reach every finger.',
    stories: [
      ['How the thumb moves', 'The bottom of the thumb sits on the trapezium like a rider on a saddle. It can go forward and back, and side to side, and roll a little as well. So your thumb can swing over to touch each of the other fingers. Without that you couldn’t hold a pen, do up a button or pick up a coin. About 40% of what a hand can do is thanks to the thumb.'],
      ['Why the thumb joint wears out', 'Each time you pinch something, the force at the bottom of the thumb is about 12 times as great as at the tip. Over a lifetime the saddle wears down. By 80 most people have some arthritis there, and women more than men. If it gets too bad a surgeon can take the whole trapezium out, and the thumb still works.'],
    ],
    fits: 'The trapezium is the first bone in the second of the wrist’s two rows, on the thumb side, with the scaphoid behind it and the trapezoid beside it. To tell the two with nearly the same name apart, remember that the trapezium’s with the thumb. The circus trapeze comes from the same Greek word, for a small table.',
    count: '2', means: 'Greek for a little table', meets: 'The scaphoid and the thumb’s metacarpal',
    remember: 'Trapezium goes with the thumb.',
  },
  trapezoid: {
    text: 'The trapezoid is a small wedge under the first finger, held tightly by the others.',
    stories: [
      ['The wrist bone that hardly ever breaks', 'The trapezoid is a small wedge-shaped bone, held tightly on all sides, so it hardly moves and hardly ever breaks. In fact it’s the least often broken bone in the wrist, in well under one case in a hundred. It locks the bone of your first finger in place, and that gives the thumb something solid to press against.'],
      ['What it tells us about early humans', 'In apes the trapezoid is a narrow wedge, like a slice of cake. In us it’s shaped like a boot, wider on the palm side, which spreads the force when we grip hard with the thumb. The little people whose bones were found on Flores, in Indonesia, in 2003 still had the ape kind. It helped to show that they weren’t just small modern humans.'],
    ],
    fits: 'The trapezoid is in the second row of the wrist, between the trapezium and the capitate, behind the first finger. It’s the smallest bone in that row. It’s named after a shape with four sides, only two of them parallel, though in America that shape is called a trapezoid and in Britain a trapezium.',
    count: '2', means: 'Greek for like a little table', meets: 'The trapezium, the capitate and the second metacarpal',
    remember: 'The trapezium is under the thumb, and the trapezoid is next to it, further in.',
  },
  capitate: {
    text: 'The capitate is the largest bone in the wrist, in the middle, with all the rest round it.',
    stories: [
      ['The biggest bone in the wrist', 'The capitate is the biggest bone in the wrist and sits right in the middle. When you move your hand it turns round a point in the head of this bone. It has a round top, a narrow neck and a body, like a tiny person. The bone of your middle finger is fixed to it almost solidly.'],
      ['Telling a child’s age from an X-ray', 'The capitate is the first bone of the wrist to begin to harden, a month or two after birth, with the hamate close behind. The others follow, about one a year, until the pisiform at 9 or later. So a single X-ray of the hand shows how grown-up a child’s bones are, and doctors use it to see whether a small child still has growing to do.'],
    ],
    fits: 'The capitate’s head fits into the cup of the lunate. The trapezoid is on one side of it and the hamate on the other. Its name is from the Latin for head, caput, as are captain and capital.',
    count: '2', means: 'From the Latin for head', meets: 'The lunate, the hamate and the third metacarpal',
    remember: 'Caput is Latin for head: it has a round head, and it’s the biggest bone in the wrist.',
  },
  hamate: {
    text: 'The hamate is a wedge with a hook on it, on the little finger side of the wrist.',
    stories: [
      ['The hook in your palm', 'The hamate has a hook that sticks out into the palm. You may feel it if you press hard about two centimetres in from the pisiform. The cords of the little finger bend round it like a rope round a post. The end of a golf club, a bat or a racket rests right on it, and one bad swing into the ground can snap it off.'],
      ['A common baseball injury', 'When a baseball player “breaks the hamate” the hook is often simply taken out. It heals badly by itself, as it gets little blood. They can play again in about six weeks and don’t miss it. It happens to several players in the big leagues every year. An ordinary X-ray often doesn’t show it, so you need one from an odd angle.'],
    ],
    fits: 'The hamate is the last bone in the second of the wrist’s two rows, next to the capitate, and carries the bones of the ring and little fingers. Those two can move a little on it, which is why your palm can close round a hammer. The first two fingers’ bones can’t budge.',
    count: '2', means: 'From the Latin for hook', meets: 'The triquetrum, the capitate and the last two metacarpals',
  },
  cuneiforms: {
    text: 'The cuneiforms are three wedges in a row across the foot. They help to make its arch.',
    stories: [
      ['How they hold up the arch', 'A stone arch stands up because its stones are wedges, wider at the top. The three cuneiforms are just like that, side by side across the middle of the foot. They hold up the arch that runs from side to side. A study in 2020 found that this arch does more to stiffen the foot than the long one that everyone knows about.'],
      ['The surgeon who gave his name to an injury', 'Jacques Lisfranc was a surgeon in Napoleon’s army. He saw soldiers whose foot had caught in the stirrup as they fell, and found a quick way to take off the front of it where the cuneiforms meet the long bones. The place is still called after him. Footballers and people who miss a step can tear it, and it’s easy to take for a sprain.'],
    ],
    fits: 'The cuneiforms lie between the navicular and the first three metatarsals, with the cuboid on the outside. The inner one is the biggest, and the middle one is the shortest, so the second metatarsal is locked in between the others. Cuneiform writing has the same name because a reed made wedge-shaped marks in clay.',
    count: '6, 3 in each foot', means: 'Latin for wedge-shaped', meets: 'The navicular and the first three metatarsals',
  },
  navicular: {
    text: 'The navicular is the top of the arch on the inside of the foot.',
    stories: [
      ['The bump on the inside of your foot', 'Stand with your shoes off and feel for the bump on the inside of your foot, a bit below the ankle and in front of it. That’s the navicular. It’s at the highest point of the arch, and a strong muscle of the leg is fixed to it and holds it up. When that gives way, the foot goes flat. Some people have an extra little bone there, which rubs on their shoes.'],
      ['A crack that runners get', 'When you push off to run or jump, the navicular is squeezed between the heel side and the toe side, and its middle gets hardly any blood. In sprinters, jumpers and footballers it can crack from being used too much. The pain is vague, and it’s often months before anyone finds it. It takes many weeks with no weight on it to mend.'],
    ],
    fits: 'The navicular sits in front of the talus, with the three cuneiforms ahead of it. It means little ship, and so does scaphoid, the name of a bone in the wrist, but that one comes from Greek. In horses it’s a different small bone, inside the hoof, and a horse with trouble there goes lame.',
    count: '2', means: 'Latin for little ship', meets: 'The talus and the cuneiforms',
    remember: 'Navy and navicular.',
  },
  cuboid: {
    text: 'The cuboid is a block on the outside of the foot, between the heel and the little toe.',
    stories: [
      ['The bone on the outside of the foot', 'Wet your foot and step on some paper. The print has a gap on the inside, under the arch, and a solid strip along the outside. The cuboid is the bone in that strip. It takes your weight for a moment as your foot rolls forward from the heel. Ballet dancers can jar it slightly out of place, and a good physio can press it back.'],
      ['How it helps you stand on tiptoe', 'There’s a groove in the bottom of the cuboid. A long cord comes down the outside of the leg, turns sharply under this bone, and runs right across the sole to the base of the big toe. It helps you to push off, and to stand on tiptoe. The cuboid is the pulley that it turns round.'],
    ],
    fits: 'The cuboid has the calcaneus, the heel, behind it, and the last two metatarsals in front, with the cuneiforms and navicular on its inner side. It isn’t really a cube, as all its sides are different. In the wrist the hamate has the same job, and also carries two of the long bones.',
    count: '2', means: 'Greek for like a cube', meets: 'The calcaneus and the last two metatarsals',
  },
  talus: {
    text: 'The talus is the bone that joins your foot to your leg. All your weight goes through it.',
    stories: [
      ['The bone with no muscles', 'The talus carries your whole weight, and yet not one muscle is fixed to it. It’s gripped between the ends of the tibia and fibula like a nut in a spanner, and moves only when its neighbours push it. Most of it is covered in smooth gristle, so there’s little room for blood to get in. If it breaks, it can take a very long time to mend.'],
      ['The game of knucklebones', 'People in ancient Greece and Rome played with the talus of a sheep, which has four long sides that it can land on. They threw them like dice, or tossed them up and caught them on the back of the hand. Children still play it with metal or plastic ones, called jacks. In Mongolia it’s the real bones, and families keep bags of them.'],
    ],
    fits: 'The talus is the link between the leg and the foot. The tibia and fibula sit over it, the calcaneus is below and the navicular in front. The first joint lets your foot go up and down, and the one underneath lets it tip from side to side, which you need on rough ground. Broken ones used to be called aviator’s astragalus, from crashes in the First World War.',
    count: '2', means: 'Latin for ankle', meets: 'The tibia, the fibula and the calcaneus',
  },
  calcaneus: {
    text: 'The calcaneus is your heel, and the biggest bone in the foot.',
    stories: [
      ['Why it’s called the Achilles tendon', 'The thickest cord in the body, the Achilles tendon, is fixed to the back of the calcaneus. In the Greek story Achilles’ mother dipped him in a magic river as a baby and held him by the heel, so that was the only place where he could be hurt. Paris, the prince of Troy, shot him there. If the tendon snaps, people often think that somebody has kicked them.'],
      ['Broken heels', 'A roofer who falls and lands on his feet often breaks both heels, and doctors then check his back too, as the shock goes all the way up. It used to be called lover’s fracture, from jumping out of a bedroom window. When you run, about two or three times your weight comes down here at each step, on to a thick pad of fat.'],
    ],
    fits: 'The calcaneus is the biggest of the tarsals, below the talus and behind the cuboid. It sticks out at the back, which gives the calf muscles a lever to lift you on to your toes. A chimpanzee’s is much smaller. Ours got big because we walk, and land on it first.',
    count: '2', means: 'From the Latin for heel', meets: 'The talus and the cuboid',
  },
};
