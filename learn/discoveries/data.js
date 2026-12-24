// The discoveries learning page: what to say about each discovery in the quiz (quizzes/discoveries/data.js), by its id.
//
//   text      a short summary, in our own words
//   where     where it was made
//   know      a fact or two worth knowing
//
// After a change: npm run check-learn

export const STORIES = {
  'the-earth-goes-round-the-sun': {
    text: 'Everyone believed that the Sun, the Moon and the planets went round us. Copernicus put the Sun in the middle, and the planets’ strange loops made sense at last.',
    where: 'Poland',
    know: ['He held it back for about 30 years, and is said to have seen the printed book on the day he died.', 'Aristarchus, a Greek, had said the same 1,800 years before.', 'The Church put the book on its banned list in 1616.'],
  },
  'moons-of-jupiter': {
    text: 'Galileo turned a new invention, the telescope, on the sky. He saw four moons going round Jupiter, and drew them night by night.',
    where: 'Padua, Italy',
    know: ['He named them after the Medici family, hoping for a job, and got it.', 'He spent his last years locked in his house for saying that the Earth moves.', 'We now know of about a hundred moons of Jupiter.'],
  },
  gravity: {
    text: 'Newton saw that one force does it all: it pulls an apple down, holds the Moon up and keeps the planets going round the Sun.',
    where: 'Woolsthorpe, Lincolnshire, and Cambridge',
    know: ['He did much of the thinking at home, when Cambridge was shut because of the plague.', 'He told the story of the apple himself. The tree’s still there.'],
  },
  infrared: {
    text: 'Herschel split sunlight with a prism and took the temperature of each colour. The thermometer beyond the red, where he could see nothing, was the hottest.',
    where: 'Slough',
    know: ['He was a musician who’d taken up astronomy, and had already found the planet Uranus.', 'The James Webb telescope sees in infrared.'],
  },
  'electromagnetic-induction': {
    text: 'Faraday knew that electricity could make magnetism, and wondered if it went the other way. It did, but only while the magnet was moving.',
    where: 'The Royal Institution, London',
    know: ['He was a blacksmith’s son who’d hardly been to school.', 'Joseph Henry found the same thing in America, but published later.'],
  },
  'x-rays': {
    text: 'Röntgen was working with a glass tube in the dark when a screen across the room began to glow. Something was going straight through the cardboard.',
    where: 'Würzburg, Germany',
    know: ['He called them X because he didn’t know what they were.', 'He won the first Nobel prize for physics, and never made any money from it.', 'His wife is said to have cried out: “I have seen my death!”'],
  },
  radioactivity: {
    text: 'Becquerel thought that uranium gave off rays after it had been in the sun. The weather was dull, he put it away in a drawer, and it did it anyway.',
    where: 'Paris',
    know: ['He shared the Nobel prize with Marie and Pierre Curie. The word radioactivity was Marie’s.', 'He got a burn from carrying radium in his pocket.'],
  },
  electron: {
    text: 'Atoms were supposed to be the smallest things there were. Thomson showed that they had something in them nearly 2,000 times lighter.',
    where: 'Cambridge',
    know: ['He thought that electrons sat in the atom like plums in a pudding.', 'He got a Nobel prize for showing that it’s a particle, and his son got one for showing that it’s a wave.'],
  },
  relativity: {
    text: 'Einstein worked out that time and space aren’t fixed, and that what we feel as gravity is the bending of them.',
    where: 'Bern, then Berlin',
    know: ['He was a clerk in the patent office in 1905, and had four great ideas in that year.', 'An eclipse in 1919 proved him right and made him famous overnight.', 'E = mc² comes from it.'],
  },
  'atomic-nucleus': {
    text: 'Rutherford’s assistants fired particles at a very thin sheet of gold. One in thousands came straight back, so there had to be something tiny and heavy in the middle of each atom.',
    where: 'Manchester',
    know: ['It was as if you’d fired a shell at tissue paper and it had bounced back, he said.', 'If an atom were a cathedral, the nucleus would be a fly.', 'He was from New Zealand.'],
  },
  superconductivity: {
    text: 'Onnes was the first to make liquid helium, the coldest thing on Earth. When he tried it on mercury, electricity flowed with nothing at all to stop it.',
    where: 'Leiden, the Netherlands',
    know: ['A current set going in a loop can go round for years.', 'Some materials now do it at much warmer temperatures, but still far below freezing.'],
  },
  'expanding-universe': {
    text: 'Hubble measured how far away other galaxies are, and how fast they’re moving. All but the nearest are leaving us, and the furthest are the fastest.',
    where: 'Mount Wilson, California',
    know: ['Georges Lemaître, a Belgian priest, had worked it out two years before.', 'In 1998 it was found that it’s speeding up, and nobody knows why.'],
  },
  neutron: {
    text: 'Atoms weighed more than they should have. Chadwick found the missing part, which has no charge and so had been hard to see.',
    where: 'Cambridge',
    know: ['He got the idea from an experiment in Paris that its makers had misunderstood.', 'He worked for days on about three hours’ sleep a night.'],
  },
  'nuclear-fission': {
    text: 'Hahn and Strassmann hit uranium and found barium, which made no sense. Meitner and her nephew Frisch saw, on a walk in the snow, that the atom had split in two.',
    where: 'Berlin and Sweden',
    know: ['Lise Meitner was Jewish, and had just had to run from Germany.', 'Hahn got the Nobel prize, and she didn’t.', 'Element 109, meitnerium, is named after her.'],
  },
  'cosmic-microwave-background': {
    text: 'Two engineers couldn’t get rid of a hiss in their aerial. It came from every part of the sky, day and night, and was the faint warmth left by the Big Bang.',
    where: 'New Jersey',
    know: ['The pigeons were sent away by post, came back, and were shot.', 'A team down the road had been getting ready to look for it.', 'A bit of the fuzz on an old television came from it.'],
  },
  pulsars: {
    text: 'Bell Burnell, a student, noticed a small mark on kilometres of paper from a radio telescope. It came every 1.3 seconds.',
    where: 'Cambridge',
    know: ['Her supervisor got the Nobel prize, and she didn’t.', 'In 2018 she won 3 million dollars for it, and gave it all to help students.', 'The cover of Joy Division’s Unknown Pleasures is a picture of one.'],
  },
  'planets-around-other-stars': {
    text: 'Mayor and Queloz saw a star wobble as something heavy went round it. It was a planet half as heavy as Jupiter, so close in that its year lasts four days.',
    where: 'Geneva, and an observatory in the south of France',
    know: ['The star is 51 Pegasi, about 50 light-years away.', 'About 6,000 of them are known now.', 'They won the Nobel prize in 2019.'],
  },
  'higgs-boson': {
    text: 'In 1964 Peter Higgs and others said there must be a field all through space that makes things heavy. It took 48 years, and the biggest machine ever made, to find its particle.',
    where: 'Geneva',
    know: ['Higgs, who was 83, wiped away a tear when it was announced.', 'He’d gone out without a phone when he won the Nobel prize, and heard it from a neighbour.'],
  },
  'gravitational-waves': {
    text: 'Einstein had said that when very heavy things crash, space itself should ripple. LIGO felt one from two black holes that had met over a billion years ago.',
    where: 'Louisiana and Washington State',
    know: ['Turned into sound, it’s a little chirp.', 'Three of its leaders won the Nobel prize in 2017.'],
  },
  hydrogen: {
    text: 'Cavendish collected the gas that comes off metal in acid, weighed it, and found that it burned to make water. So water wasn’t an element.',
    where: 'London',
    know: ['He was one of the richest men in England, and so shy that he left notes for his servants.', 'Its name means water-maker.'],
  },
  oxygen: {
    text: 'Two people found it separately. Priestley heated a red powder with a big lens, and a candle burned in the gas far more brightly than in air.',
    where: 'Uppsala, Sweden, and Wiltshire',
    know: ['Lavoisier, in Paris, saw what it meant and gave it its name. He lost his head in the Revolution.', 'Priestley also invented fizzy water.'],
  },
  'periodic-table': {
    text: 'Mendeleev was writing a textbook and wanted to put the 63 known elements in order. He saw that their habits came round again and again.',
    where: 'St Petersburg',
    know: ['He’s said to have seen it in a dream.', 'He foretold gallium, scandium and germanium, and all were found within 17 years.', 'Element 101 is named after him.'],
  },
  radium: {
    text: 'The ore was more radioactive than the uranium in it, so there had to be something else there. It took the Curies years to get a tenth of a gram.',
    where: 'Paris',
    know: ['Marie Curie is still the only person to have won Nobel prizes in two sciences.', 'Her notebooks are still radioactive, and kept in lead boxes.', 'They wouldn’t patent it.'],
  },
  'continental-drift': {
    text: 'Wegener, a weather scientist, saw how South America and Africa fit together, and said that all land had once been one. Geologists laughed at him.',
    where: 'Germany',
    know: ['He couldn’t say what moved them, and died in Greenland in 1930. He was proved right in the 1960s.', 'He called the one great land Pangaea, or all Earth.', 'They move at about the speed that your fingernails grow.'],
  },
  'hole-in-the-ozone-layer': {
    text: 'Three British scientists had been measuring ozone from Antarctica for nearly 30 years. In the 1980s a third of it was gone each spring.',
    where: 'Halley, Antarctica',
    know: ['They used an old instrument and checked for years, as American satellites hadn’t reported it.', 'The treaty of 1987 is the only one that every country in the world has signed.', 'It should be mended by about 2066.'],
  },
  graphene: {
    text: 'Geim’s laboratory had Friday evenings for silly experiments. One was to see how thin they could get graphite with sticky tape.',
    where: 'Manchester',
    know: ['They won the Nobel prize in 2010, six years later.', 'Geim had also won an Ig Nobel, for making a frog float in the air with magnets. He’s the only person with both.'],
  },
  'circulation-of-the-blood': {
    text: 'Harvey worked out how much blood the heart pumps in an hour: far more than a body could make. So it had to be the same blood, going round and round.',
    where: 'London',
    know: ['He was doctor to James I and Charles I.', 'He couldn’t see how the blood got from arteries to veins. The tiny vessels between were found, with a microscope, four years after he died.'],
  },
  cells: {
    text: 'Hooke looked at everything with his new microscope, from a flea to frost. In cork he saw rows of tiny boxes, and called them cells.',
    where: 'London',
    know: ['He’d seen only the empty walls of dead ones.', 'His book Micrographia had a fold-out flea as long as a cat. Samuel Pepys sat up until two in the morning reading it.'],
  },
  bacteria: {
    text: 'A Dutch cloth merchant made his own microscopes, better than any scientist’s, and was the first to see things too small to imagine.',
    where: 'Delft, the Netherlands',
    know: ['He never told anyone how he made his best lenses.', 'Peter the Great came to look.', 'There are about as many bacteria in you as there are cells of your own.'],
  },
  'cure-for-scurvy': {
    text: 'More sailors died of scurvy than of storms and battles. Lind tried six cures side by side on his ship, and oranges and lemons won.',
    where: 'HMS Salisbury, in the Bay of Biscay',
    know: ['The navy took 48 years to do anything about it.', 'Sailors were given lime juice, which is why the British are called limeys.', 'It’s a lack of vitamin C, found in the 1930s.'],
  },
  vaccination: {
    text: 'Country people knew that milkmaids didn’t get smallpox. Jenner tested it, on his gardener’s son.',
    where: 'Berkeley, Gloucestershire',
    know: ['The boy was James Phipps, aged 8, and the cow was called Blossom. Her hide’s in a London hospital.', 'Vacca is Latin for cow.', 'Smallpox was gone from the world by 1980.'],
  },
  evolution: {
    text: 'Living things differ, and those that suit their home best leave the most young. Over a very long time, that makes new kinds.',
    where: 'The Galápagos, Kent and Indonesia',
    know: ['Darwin had kept it to himself for 20 years. Then a letter came from Wallace, who had thought of the same thing in a fever.', 'On the Origin of Species came out the next year, and sold out in a day.'],
  },
  'germ-theory': {
    text: 'People thought that life could start by itself in rotting food. Pasteur showed that nothing grew in broth if dust couldn’t get in.',
    where: 'Paris',
    know: ['Some of his flasks are still clear today.', 'He went on to make a vaccine for rabies.', 'It led Joseph Lister to clean wounds and tools, and far fewer patients died.'],
  },
  'laws-of-inheritance': {
    text: 'A monk grew about 28,000 pea plants and counted what each was like. He showed that we get one instruction for each thing from each parent.',
    where: 'Brno, now in the Czech Republic',
    know: ['Nobody took any notice until 1900, 16 years after he had died.', 'He failed his exam to be a teacher, twice.'],
  },
  'blood-groups': {
    text: 'Landsteiner mixed blood from himself and five others, and found that it came in kinds that don’t all mix.',
    where: 'Vienna',
    know: ['He called them A, B and C. C is now O.', 'He helped to find rhesus groups, too, in 1940.', 'World Blood Donor Day is on his birthday, 14 June.'],
  },
  insulin: {
    text: 'Banting, a surgeon with no research behind him, borrowed a laboratory for the summer. He and Best, a student, kept a dog alive with an extract of pancreas.',
    where: 'Toronto',
    know: ['Leonard Thompson, who was 14, was the first person to be treated, in January 1922.', 'They sold the patent for a dollar each.', 'Banting shared his Nobel prize money with Best, who’d been left out.'],
  },
  penicillin: {
    text: 'Fleming came back from holiday to a messy bench, and saw a mould that killed the bacteria round it.',
    where: 'St Mary’s Hospital, London',
    know: ['He couldn’t turn it into a medicine. Howard Florey and Ernst Chain did, in Oxford, over ten years later.', 'They grew it in bedpans at first.', 'The best mould for it came from a melon in a market in Illinois.'],
  },
  'structure-of-dna': {
    text: 'Franklin’s X-ray photo gave it away. Watson and Crick built a model from metal plates: two chains, twisted round each other, with rungs of matching pairs.',
    where: 'Cambridge and London',
    know: ['Crick walked into a pub and is said to have told everyone they’d found the secret of life.', 'Franklin died at 37, before the Nobel prize was given to the three men.', 'The photo had been shown to Watson without her knowing.'],
  },
  hiv: {
    text: 'Healthy young men were dying of diseases that nobody should die of. A team in Paris found the virus that was wrecking their defences.',
    where: 'Paris',
    know: ['It came from chimpanzees, about a hundred years ago.', 'With today’s drugs, someone who has it can live as long as anyone else, and can’t pass it on.', 'The Nobel prize came in 2008.'],
  },
  'crispr-gene-editing': {
    text: 'Bacteria keep a record of viruses that have attacked them, and cut up any that come back. Charpentier and Doudna turned that into a tool that can cut any gene.',
    where: 'Umeå, Sweden, and Berkeley, California',
    know: ['They won the Nobel prize in 2020, the first time that two women had shared one alone.', 'A Chinese scientist used it on babies in 2018, and went to prison.'],
  },
};
