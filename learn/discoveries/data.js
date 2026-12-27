// The discoveries learning page: what to say about each discovery in the quiz (quizzes/discoveries/data.js), by its id.
//
//   text      a short summary, in our own words
//   where     where it was made
//   stories   what to know about it, in full: [title, text]
//   fits      what came before it and what it led to
//   know      facts worth knowing that the stories leave out (optional)
//
// After a change: npm run check-learn

export const STORIES = {
  'the-earth-goes-round-the-sun': {
    text: 'Everyone believed that the Sun, the Moon and the planets went round us. Nicolaus Copernicus, a Polish church official, put the Sun in the middle, and the planets’ strange loops made sense at last.',
    stories: [
      ['Why people thought the Earth stood still', 'To the ancient Greeks it was plain that the Earth stood still. But some planets, Mars above all, seem to stop, go backwards and go on again. Ptolemy, in Egypt in the 2nd century, explained it with circles rolling on other circles, and people used his sums for 1,400 years. Copernicus thought that this was ugly and far too complicated. If the Earth moves too, Mars only seems to go backwards when we overtake it.'],
      ['How Copernicus published his idea', 'Copernicus looked after a cathedral’s business in Frombork, on the Baltic coast, and watched the sky from its walls. He worked out his idea by about 1514 and told only friends, as he was afraid of being laughed at. A young German, Georg Rheticus, talked him into printing it. The story is that the first copy was put into his hands on the day he died, in May 1543.'],
      ['Why the Church banned the book', 'Nobody was punished for the book at first, partly because a nervous editor had added a note saying it was only a way of doing sums. Then Galileo saw through a telescope that it was true, and said so. In 1616 the Catholic Church put the book on its list of banned ones. It stayed there for more than 200 years.'],
    ],
    fits: 'Aristarchus, a Greek, had said that the Earth goes round the Sun 1,800 years before Copernicus, and few had listened. After Copernicus came Johannes Kepler, a German who found in 1609 that the planets move in ovals, not circles, and Isaac Newton, who found out why. It was the start of what’s called the Scientific Revolution, and it moved us out of the middle of everything.',
    where: 'Poland',
  },
  'moons-of-jupiter': {
    text: 'Galileo Galilei, an Italian professor, turned a new invention, the telescope, on the sky. He saw four moons going round Jupiter, and drew them night by night.',
    stories: [
      ['What Galileo saw through his telescope', 'The telescope was invented in the Netherlands in 1608. Galileo, who taught mathematics at Padua, near Venice, heard about it and made his own, each one better than the last. On 7 January 1610 he saw three little stars in a line beside Jupiter. The next night they had moved. Within a week he had seen a fourth and knew that they weren’t stars at all.'],
      ['How the moons got their names', 'Galileo rushed out a small book in March 1610, The Starry Messenger. He named the moons after the Medici, the ruling family of Florence, and was given a job at their court. We call them Io, Europa, Ganymede and Callisto, names from a German, Simon Marius, who said that he’d seen them first.'],
      ['Why Galileo was put on trial', 'If moons could go round Jupiter, not everything went round the Earth. Galileo said more and more loudly that Copernicus had been right. In 1633 the Church put him on trial in Rome and made him kneel and take it back. He spent his last eight years shut up in his house near Florence. The Pope said in 1992 that the Church had been wrong.'],
    ],
    fits: 'Copernicus had put the Sun in the middle in 1543 with sums. Galileo was the first to see things in the sky that backed him up. He also saw mountains on the Moon and spots on the Sun, so the heavens weren’t perfect after all. Isaac Newton was born in the same year that Galileo died, by the old English calendar. More than a hundred moons of Jupiter are known now.',
    where: 'Padua, Italy',
  },
  gravity: {
    text: 'Isaac Newton, an English mathematician, saw that a single force, gravity, pulls an apple down, keeps the Moon going round the Earth and keeps the planets going round the Sun.',
    stories: [
      ['Newton and the apple', 'In 1665 plague shut the University of Cambridge, and Newton, who was 22, went home to his mother’s farm at Woolsthorpe in Lincolnshire. He later told friends that he’d seen an apple fall there and wondered how far up the pull went. Could it reach the Moon? The tree is still there. Nobody says that the apple hit him, apart from cartoonists.'],
      ['How the astronomer Edmond Halley helped', 'Newton did nothing much with the idea for 20 years. In 1684 Edmond Halley, the astronomer whom the comet is named after, came to ask him what path a planet would take if the Sun’s pull got weaker with distance. “An ellipse,” said Newton at once. He’d worked it out, and lost the paper. Halley made him write it all down, and paid for the printing himself.'],
      ['The book that explained gravity', 'Newton’s book about gravity, known as the Principia, came out in 1687, in Latin. It says that everything pulls on everything else, and that if you go twice as far away, the pull is a quarter as strong. From that Newton could explain the tides, the paths of comets and the shape of the Earth. He was a difficult man, and spent years in quarrels with Robert Hooke, who said that he’d thought of it first.'],
    ],
    fits: 'Copernicus and Kepler had shown how the planets move, and Newton showed why. His law was used to find Neptune in 1846 and to send people to the Moon. It’s a tiny bit wrong for Mercury, close to the Sun, and Albert Einstein’s relativity put that right in 1915. Newton himself said that he’d seen further by standing on the shoulders of giants.',
    where: 'Woolsthorpe, Lincolnshire, and Cambridge',
  },
  infrared: {
    text: 'William Herschel, a German-born astronomer in England, split sunlight with a prism and took the temperature of each colour. The thermometer beyond the red, where he could see nothing, was the hottest.',
    stories: [
      ['Taking the temperature of a rainbow', 'Herschel looked at the Sun through coloured glass, and noticed that some colours felt warmer than others. In February 1800 he made a rainbow on a table with a prism and put a thermometer in each colour, with others outside to compare. It got warmer from violet to red. The one lying past the red, in what looked like plain shadow, went up most of all.'],
      ['Who William Herschel was', 'Herschel had come from Hanover as a young man and earned his living as an organist in Bath. He built telescopes in his kitchen, and in 1781 he found the planet Uranus. After that King George III paid him to be an astronomer near Windsor. His sister Caroline worked with him, found eight comets, and was the first woman to be paid for science in Britain.'],
      ['What infrared is used for', 'Everything warm gives off infrared: you, a kettle, a sleeping cat. Cameras that see it find people in smoke and in the dark, and show where a house leaks heat. Remote controls blink it at the television. The James Webb Space Telescope sees in it, because light from the first galaxies has been stretched so far that it’s all infrared by now.'],
    ],
    fits: 'Finding infrared was the first proof that there’s light we can’t see. A year later Johann Ritter, a German, looked at the other end and found ultraviolet. Then came radio waves in the 1880s and X-rays in 1895. They’re all the same thing with different wavelengths, as the Scottish physicist James Clerk Maxwell had worked out in the 1860s.',
    where: 'Slough',
  },
  'electromagnetic-induction': {
    text: 'Michael Faraday, a self-taught Englishman, knew that electricity could make magnetism, and wondered if a magnet could make electricity. It could, but only while the magnet was moving.',
    stories: [
      ['Who Michael Faraday was', 'Faraday was a blacksmith’s son from south London who hardly went to school. At 14 he was sent to work for a bookbinder, and read the books that came in. A customer gave him tickets to hear Humphry Davy, the great chemist. Faraday wrote up the talks, bound them and sent them to Davy, who took him on at the Royal Institution to wash bottles.'],
      ['How he made electricity with a magnet', 'In 1820 Hans Christian Ørsted, a Dane, saw a current move a compass needle. Faraday tried for ten years to do the opposite and make a current with a magnet. On 29 August 1831 he wound two coils on an iron ring and switched on a current in one. The needle joined to the other jumped, and then went back. It took him a few weeks to see that it was the change that mattered.'],
      ['The first generator', 'By October 1831 Faraday was pushing a magnet in and out of a coil, and then he spun a copper disc between the ends of a magnet and got a steady current. It was the first generator. There’s a story that a politician asked what use it was, and Faraday said: “One day, sir, you may tax it.” He turned down a knighthood.'],
    ],
    fits: 'Almost all the world’s electricity, whether from coal, wind or falling water, comes from spinning magnets and coils. Joseph Henry had found out in America too that a magnet can make a current, but Faraday published first. James Clerk Maxwell turned Faraday’s ideas into mathematics in the 1860s, and that led to radio and then to Einstein, who kept a picture of Faraday on his wall.',
    where: 'The Royal Institution, London',
  },
  'x-rays': {
    text: 'Wilhelm Röntgen, a German physicist, was working with a glass tube in the dark when a screen across the room began to glow. Something was going straight through the cardboard.',
    stories: [
      ['A strange glow in a dark laboratory', 'On the evening of Friday 8 November 1895 Röntgen was in his laboratory in Würzburg, passing electricity through a glass tube with hardly any air in it. He’d wrapped it in black card. A screen painted with a special salt lit up several feet away. He put his hand in the way and saw the shadow of his own bones.'],
      ['The picture of his wife’s hand', 'For seven weeks Röntgen ate and slept in the laboratory and told nobody. He told his wife, Anna, that people would say he’d gone mad. Three days before Christmas he brought her down and took a picture of her hand, with the bones and her ring. She’s supposed to have said: “I have seen my death!” He called the rays X because he didn’t know what they were.'],
      ['How X-rays became a craze', 'The news went round the world in January 1896. Within weeks doctors were finding bullets and broken bones. People paid to see their own skeletons at fairs, and a London firm sold X-ray-proof underwear. Shoe shops had machines to look at your toes until the 1950s. Nobody knew that the rays did harm, and many of the first people to use them lost fingers, or died.'],
    ],
    fits: 'Röntgen won the very first Nobel Prize for physics, in 1901, gave the money away and wouldn’t take out a patent. His rays set off a run of discoveries: Henri Becquerel was looking for more of them when he found radioactivity in 1896, and J. J. Thomson was using the same kind of tube when he found the electron in 1897. X-rays later showed the shape of DNA.',
    where: 'Würzburg, Germany',
  },
  radioactivity: {
    text: 'Henri Becquerel, a French physicist, thought that uranium gave off rays after it had been in the sun. When the weather was dull he put some away in a dark drawer, and found that it gave off rays without any sunlight.',
    stories: [
      ['Why Becquerel was testing uranium', 'Becquerel, like his father and grandfather, was an expert on things that glow. Early in 1896 he heard about X-rays and wondered if glowing stones gave them off too. He left a uranium salt in the sun on a photographic plate wrapped in black paper, and it left a mark. Then it was cloudy in Paris for days, and he put the next plates away in a drawer with the uranium on top.'],
      ['What he found in the drawer', 'On 1 March Becquerel developed the plates anyway, and expected next to nothing. The marks were as strong as ever. The uranium had needed no sun at all. It was giving out energy by itself, and it never seemed to run down. That broke what everyone thought was a law of nature, but people were busy with X-rays, and few took any notice.'],
      ['What Marie Curie added', 'Marie Curie, a Polish student in Paris, chose Becquerel’s rays for her research. She found that thorium did it too, that it came from the atoms themselves, and that some ores were stronger than uranium. She made up the word radioactivity. She and her husband Pierre found polonium and radium in 1898, and shared the Nobel Prize of 1903 with Becquerel.'],
    ],
    fits: 'Radioactivity was found four months after X-rays, by someone who was looking for more of them. Ernest Rutherford then found that the rays were bits of atoms and that one element was turning into another, and used them to find the nucleus in 1911. Radioactivity gave us a way to date rocks, to treat cancer and, in the end, to make nuclear power and the bomb.',
    where: 'Paris',
    know: ['Becquerel got a burn from carrying radium in his pocket.'],
  },
  electron: {
    text: 'Atoms were supposed to be the smallest things there were. J. J. Thomson, an English physicist, showed that they had something in them nearly 2,000 times lighter.',
    stories: [
      ['The mystery of the glowing tube', 'If you pass electricity through a tube with almost no air in it, a ray comes off one end and makes the glass glow. German scientists thought that the ray was a kind of light. The British thought that it was a stream of particles. In 1897 Thomson, who ran the Cavendish Laboratory in Cambridge, got a better vacuum than anyone before him, and bent the ray with electric plates. Light doesn’t do that.'],
      ['Something smaller than an atom', 'From how much the ray bent, Thomson could work out how heavy the particles were for their charge. They were astonishingly light, and they were the same whatever metal they came from. So every atom must have them in it. When he said so at the Royal Institution, one well-known physicist thought that he was joking.'],
      ['How Thomson pictured the atom', 'Thomson was so clumsy that his assistants tried to keep him away from the apparatus. Thomson pictured the atom as a ball of positive stuff with electrons dotted about in it like the fruit in a pudding. It was wrong, and one of his own students, Ernest Rutherford, showed that in 1911. Seven of Thomson’s assistants won Nobel Prizes, and so did his son.'],
    ],
    fits: 'The electron was the first piece of an atom to be found. The nucleus came in 1911 and the neutron in 1932, the last by James Chadwick in the same laboratory. Everything electronic, from radios to phones, works by pushing electrons about. Thomson got the Nobel Prize for showing that it’s a particle, and his son George got one in 1937 for showing that it’s also a wave.',
    where: 'Cambridge',
  },
  relativity: {
    text: 'Albert Einstein, a German-born physicist, worked out that time and space aren’t fixed, and that what we feel as gravity is the bending of them.',
    stories: [
      ['Einstein’s first big idea: time can slow down', 'In 1905 Einstein was 26 and checking other people’s inventions in an office in Bern, in Switzerland, as he hadn’t been able to get a university job. In that one year he wrote four papers, and each changed physics. One said that light always goes at the same speed, however fast you’re moving. For that to be true, time itself has to slow down for someone who’s going fast.'],
      ['His second big idea: gravity bends space', 'In 1907, at his desk, Einstein thought about a man falling off a roof, and saw that the man wouldn’t feel his own weight. It took him eight more years to turn that into a theory of gravity. Heavy things bend space and time, and other things roll along the bend. In November 1915 his theory gave the right path for the planet Mercury, which Newton’s law never had. His heart raced for days.'],
      ['The eclipse that proved him right', 'If the theory was right, the Sun should bend starlight. On 29 May 1919 there was an eclipse, and the British astronomer Arthur Eddington photographed the stars near the Sun from an island off Africa. They had shifted. The result came out in November. “Lights all askew in the heavens,” said The New York Times. Einstein was the most famous scientist in the world by the end of the week.'],
    ],
    fits: 'Relativity took over from Isaac Newton’s gravity of 1687, though Newton’s is still good enough for nearly everything. It foretold black holes, the growing universe that Edwin Hubble saw in 1929 and the gravitational waves found in 2015. E = mc², from 1905, explains the Sun and the atomic bomb. Satnavs would be miles out in a day if they didn’t allow for it.',
    where: 'Bern, then Berlin',
  },
  'atomic-nucleus': {
    text: 'Ernest Rutherford’s assistants fired particles at a very thin sheet of gold. One in thousands came straight back, so there had to be something tiny and heavy in the middle of each atom.',
    stories: [
      ['The gold leaf experiment', 'Rutherford was a farmer’s son from New Zealand who ran the physics laboratory at Manchester. His assistants, Hans Geiger and the student Ernest Marsden, shot particles from radium at gold leaf. They sat in the dark for hours and counted tiny flashes on a screen. Rutherford suggested that Marsden should look for any that bounced back, just for practice. He didn’t expect any.'],
      ['What the experiment showed', 'About one in 8,000 did bounce back. Rutherford said that it was the most incredible thing that had ever happened to him: it was as if you’d fired a 15-inch shell at a piece of tissue paper and it had come back and hit you. He thought about it for more than a year. In 1911 he had the answer. Nearly all of the atom’s weight is in a speck at its centre, and the rest is empty.'],
      ['How empty an atom is', 'If an atom were as big as a cathedral, the nucleus would be about the size of a fly, and yet it would weigh thousands of times more than all the rest of the cathedral. If you squeezed all the empty space out of everybody on Earth, the whole human race would fit into a sugar lump. You don’t fall through the floor only because the electrons in it push yours away.'],
    ],
    fits: 'Before this, scientists used the picture that J. J. Thomson drew after he found the electron in 1897: a ball with electrons dotted about in it, like the fruit in a plum pudding. The nucleus showed that it was wrong. Niels Bohr, a young Dane who came to Manchester in 1912, worked out how the electrons go round. Rutherford later found the proton, and his colleague James Chadwick found the neutron in 1932. That opened the way to splitting the nucleus in 1938. Rutherford himself had called the idea of getting power from atoms “moonshine”, meaning nonsense.',
    where: 'Manchester',
  },
  superconductivity: {
    text: 'Heike Kamerlingh Onnes, a Dutch physicist, was the first to make liquid helium, the coldest thing on Earth. When he used it to cool some mercury, electricity flowed through the metal with nothing at all to stop it.',
    stories: [
      ['How to make things very cold', 'In the late 1800s scientists raced to turn each gas into a liquid, and each was colder than the last. Helium was the hardest, and nobody managed it for years. Onnes built his laboratory at Leiden like a factory, with its own school for technicians. On 10 July 1908 he made a small cup of liquid helium, at –269°C. For the next 15 years it was the coldest place on Earth and the only one of its kind.'],
      ['How superconductivity was found', 'Nobody knew what would happen to electricity near absolute zero. Some thought that it would stop. In April 1911 Onnes and his team cooled a thread of mercury, and at about –269°C its resistance vanished altogether. They thought that it was a fault in the wires. Then they saw that it happened every time. “Practically zero,” he wrote in his notebook.'],
      ['What superconductors are used for', 'Start a current in a ring of superconductor and take away the battery, and it’ll go on for years. A superconductor also pushes magnets away, so a train can float above its track. That’s how Japan’s fastest one, which has reached 375 miles an hour, works. The trouble is keeping it cold. Everyone would like one that worked at room temperature.'],
    ],
    fits: 'Nobody could explain superconductivity until 1957, when three Americans, John Bardeen, Leon Cooper and Robert Schrieffer, showed that the electrons pair up. In 1986 two scientists in Zurich found materials that do it at much higher temperatures, and why they do is still a puzzle. Hospital scanners and the machine that found the Higgs boson both depend on it.',
    where: 'Leiden, the Netherlands',
  },
  'expanding-universe': {
    text: 'Edwin Hubble, an American astronomer, measured how far away other galaxies are, and how fast they’re moving. All but the nearest are leaving us, and the furthest are the fastest.',
    stories: [
      ['Showing that there are other galaxies', 'In 1920 many astronomers thought that our own galaxy was the whole universe. Hubble had the use of the biggest telescope in the world, on Mount Wilson above Los Angeles. In October 1923 he found a certain kind of star in a smudge called Andromeda. Henrietta Leavitt, at Harvard, had shown how such stars could be used to measure distance. The star, and so Andromeda, turned out to be far outside our galaxy.'],
      ['The caretaker who helped to measure them', 'Milton Humason had left school at 14 and driven mules up the mountain with parts of the telescope. He became the caretaker, and then turned out to be better with the telescope than anyone. He measured the light of the faintest galaxies for Hubble, over whole nights in the cold. It was stretched towards the red, which meant that they were moving away. In 1929 they published the pattern.'],
      ['Why Einstein changed his mind', 'Albert Einstein’s own theory had said in 1917 that the universe couldn’t be still. He didn’t believe it, and added a number to hold it steady. In 1931 he went up Mount Wilson to see for himself and gave in. He’s said to have called that number his greatest blunder. Oddly, astronomers have brought it back since 1998, when they found that the universe is growing faster and faster.'],
    ],
    fits: 'Georges Lemaître, a Belgian priest, had worked out in 1927 that the universe is growing, and he drew the next conclusion too: if everything is flying apart it must once have been together. That’s the Big Bang. The proof of it, the faint glow it left, was found in 1964. In 2018 astronomers voted to call the rule the Hubble-Lemaître law. The space telescope is named after Hubble.',
    where: 'Mount Wilson, California',
  },
  neutron: {
    text: 'Atoms weighed more than they should have. James Chadwick, an English physicist, found the missing part, which has no charge and so had been hard to see.',
    stories: [
      ['Why scientists thought it must exist', 'A helium atom has two protons but weighs as much as four. Ernest Rutherford, in Cambridge, guessed in 1920 that there was another particle in there with no charge. James Chadwick, his right-hand man, looked for it for more than ten years. With no charge it leaves no trail, passes through almost anything and can’t be steered with a magnet.'],
      ['The clue from Paris', 'In January 1932 Chadwick read a paper by Irène Joliot-Curie, the daughter of Marie Curie, and her husband Frédéric. They’d seen strange rays knock protons out of wax, and said that the rays were a kind of light. Chadwick told Rutherford, who burst out: “I don’t believe it!” Light couldn’t knock out something as heavy as a proton. The rays had to be particles as heavy as protons themselves, and that meant the neutron.'],
      ['How Chadwick proved it', 'To prove it, Chadwick worked night and day for about three weeks, on some three hours’ sleep. He sent off a short letter headed “Possible Existence of a Neutron”. Then he gave a talk about it to friends and said: “Now I want to be chloroformed and put to bed for a fortnight.” He won the Nobel Prize in 1935. In the war he led the British team that worked on the atomic bomb.'],
    ],
    fits: 'With the electron of 1897 and the nucleus of 1911, the neutron finished the picture of the atom. Because nothing pushes it away, a neutron can walk straight into a nucleus. Enrico Fermi began firing them at every element in Rome in 1934, and in 1938 one of them split uranium. Chadwick said that when he saw a bomb was bound to be made, he began taking sleeping pills.',
    where: 'Cambridge',
  },
  'nuclear-fission': {
    text: 'Otto Hahn and Fritz Strassmann, two German chemists, hit uranium with neutrons and found barium, which made no sense. Lise Meitner and her nephew Otto Frisch saw, on a walk in the snow, that the atom had split in two.',
    stories: [
      ['Lise Meitner’s escape from Germany', 'Lise Meitner, a physicist from Vienna, had worked with Otto Hahn in Berlin since 1907. She was from a Jewish family. When Germany took over Austria in 1938 her passport was worthless, and that July friends smuggled her over the Dutch border. Otto Hahn gave her his mother’s diamond ring in case she had to bribe a guard. She got to Sweden with almost nothing.'],
      ['The puzzling letter', 'In December Hahn and Strassmann found barium in uranium they had hit with neutrons. Barium is not much more than half as heavy, and nobody thought that atoms could break. Hahn wrote to Meitner to ask what she made of it. She was in the Swedish countryside with her nephew Otto Frisch, also a physicist. They went out in the snow, sat on a tree trunk and did the sums on scraps of paper.'],
      ['How an atom splits', 'An atom of uranium is like a wobbly drop, Meitner and Frisch said, and one more neutron can make it stretch and snap. A little of the weight vanishes and comes out as energy, just as Einstein’s E = mc² says. Frisch asked a biologist what it’s called when a cell divides. “Fission,” he was told. Niels Bohr struck his forehead when he heard, and took the news to America.'],
    ],
    fits: 'The neutron, the particle used to split the atom, had been found only six years before. Each split lets out more neutrons, which can split more atoms, and Enrico Fermi ran the first reactor on that in Chicago in 1942. Three years later an atomic bomb destroyed the Japanese city of Hiroshima. Hahn got the Nobel Prize by himself. Meitner refused to work on the bomb, and element 109, meitnerium, is named after her.',
    where: 'Berlin and Sweden',
  },
  'cosmic-microwave-background': {
    text: 'Arno Penzias and Robert Wilson, two American radio engineers, couldn’t get rid of a hiss in their aerial. It came from every part of the sky, day and night, and was the faint warmth left by the Big Bang, the start of the universe.',
    stories: [
      ['A hiss that wouldn’t go away', 'In 1964 Penzias and Wilson were at Bell Labs in New Jersey with an aerial shaped like a giant ear trumpet. They wanted to measure radio waves from the Milky Way. Wherever they pointed it there was a faint hiss, in every season and every hour. They checked every joint and wire. They even blamed the city of New York.'],
      ['Were pigeons to blame?', 'Next Penzias and Wilson looked inside the aerial. A pair of pigeons had been nesting in it, and had coated it with what Penzias politely called “a white dielectric material”, which was their droppings. They cleaned it out and posted the birds to another town. The pigeons flew back. In the end somebody shot them. The hiss was still there.'],
      ['What the hiss turned out to be', 'Thirty miles away at Princeton, Robert Dicke’s team had worked out that the Big Bang should have left a faint glow, and were building an aerial to look for it. The telephone rang while they were at lunch. It was Penzias. Dicke put it down and said: “Well, boys, we’ve been scooped.” Penzias and Wilson won the Nobel Prize in 1978.'],
    ],
    fits: 'Edwin Hubble had shown in 1929 that the universe is growing, but some astronomers still said that it had always been there. This hiss ended the argument. It’s light from about 380,000 years after the beginning, stretched until it’s only microwaves. Satellites have since made maps of it, and the tiny ripples in them are the seeds of all the galaxies.',
    where: 'New Jersey',
  },
  pulsars: {
    text: 'Jocelyn Bell Burnell, a student at Cambridge, noticed a small mark on kilometres of paper from a radio telescope. It came every 1.3 seconds.',
    stories: [
      ['The mark on the paper', 'Bell Burnell, from Northern Ireland, spent two years helping to build the telescope, swinging a sledgehammer in a field. It was more than a thousand posts strung with wire. It printed about 30 metres of paper a day, and she read it all by eye. In August 1967 she saw what she called a bit of scruff, less than a centimetre long. It was there again when that part of the sky came round.'],
      ['Were they messages from aliens?', 'When she ran the paper faster, the scruff turned into a pulse, every 1.3 seconds, better than most clocks. Her supervisor, Antony Hewish, thought that it must be man-made. Half in fun they labelled it LGM-1, for little green men. Just before Christmas she found a second one in another part of the sky. It wasn’t likely that two lots of aliens would be calling at once.'],
      ['What a pulsar is, and who won the prize', 'A pulsar is what’s left when a big star blows up: a ball about 12 miles wide that weighs more than the Sun, and spins like a lighthouse. In 1974 the Nobel Prize for it went to Hewish and Martin Ryle, and not to Bell Burnell. Many people were angry. In 2018 she was given a prize of 3 million dollars, and used it all to help students who don’t usually get to be physicists.'],
    ],
    fits: 'James Chadwick found the neutron in 1932, and within two years astronomers guessed that a dead star might be made of nothing else. Pulsars proved it. They’ve been used since to test Einstein’s relativity, and the very first planets known round another star, found in 1992, go round one. The white zigzag lines on the cover of Unknown Pleasures, a famous album by the band Joy Division, are the pulses of the first one.',
    where: 'Cambridge',
  },
  'planets-around-other-stars': {
    text: 'Michel Mayor and Didier Queloz, two Swiss astronomers, saw a star wobble as something heavy went round it. It was a planet half as heavy as Jupiter, so close in that its year lasts four days.',
    stories: [
      ['How to find a planet you can’t see', 'A planet is far too faint to see beside its star, but it pulls on the star, which rocks to and fro a little. Mayor and his student Queloz, at Geneva, built an instrument that could spot a star moving at the speed of a jogger or a bit faster. They used it at an observatory in Provence, in the south of France, from 1994.'],
      ['The surprising first planet', 'Queloz was running things alone while Mayor was away. A star called 51 Pegasi, about 50 light-years off, was rocking every four days. He was sure that he had broken something. If it was a planet it was as big as Jupiter and eight times closer to its star than Mercury is to the Sun. Nobody thought that could happen. They waited for months, checked, and celebrated with cake.'],
      ['How many have been found since', 'Mayor and Queloz announced it on 6 October 1995, and Americans who had been looking for years found it within a week, and then more of their own in old records. The space telescope Kepler, sent up in 2009, found over 2,000 by watching stars dim as planets crossed them. About 6,000 are known now. There are probably more planets in the galaxy than stars.'],
    ],
    fits: 'People had wondered since the ancient Greeks if there were other worlds. In 1600 the Italian friar Giordano Bruno was burned at the stake, partly for saying that there were. Two planets had been found in 1992 round a dead star, a pulsar, but this was the first round a star like the Sun. Mayor and Queloz won the Nobel Prize in 2019. The next step is to look for signs of life.',
    where: 'Geneva, and an observatory in the south of France',
  },
  'higgs-boson': {
    text: 'In 1964 Peter Higgs, a British physicist, and others said there must be a field all through space that makes things heavy. It took 48 years, and the biggest machine ever made, to find its particle.',
    stories: [
      ['Why the idea was needed', 'The theory of particles worked beautifully, except that it said they should all weigh nothing and fly about at the speed of light. Higgs, a shy lecturer in Edinburgh, saw a way out in the summer of 1964. Space could be full of something that drags on most particles, as treacle would. Two Belgians, Robert Brout and François Englert, had the same idea a few weeks sooner.'],
      ['The machine built to find it', 'If the field was real there should be a particle that goes with it. To shake one loose, scientists from about 100 countries built the Large Hadron Collider in a ring 27 kilometres round, under the border of Switzerland and France. It smashes protons together about a billion times a second. The particle breaks up at once, so all they could look for was the pieces.'],
      ['The day it was announced', 'On 4 July 2012, at CERN near Geneva, two teams said that they had both found it. People had slept outside the hall to get in. Higgs, who was 83, took off his glasses and wiped his eyes. He won the Nobel Prize with Englert in 2013. He’d gone out for lunch to avoid the fuss, and a former neighbour stopped her car to congratulate him. “Oh, what prize?” he said.'],
    ],
    fits: 'The Higgs boson was the last missing piece of what’s called the Standard Model, which lists every known particle and began with the electron in 1897. It still leaves out gravity, and the dark matter that seems to hold galaxies together. A book by an American physicist called it the God particle. Higgs, who didn’t believe in God, wished that he hadn’t.',
    where: 'Geneva',
  },
  'gravitational-waves': {
    text: 'Einstein had said that when very heavy things crash, space itself should ripple. A detector in America called LIGO felt a ripple from two black holes that had met over a billion years ago.',
    stories: [
      ['Einstein’s prediction', 'Albert Einstein worked out in 1916 that moving weights should send ripples through space, and thought that they’d be too small for anyone ever to see. He changed his mind about them more than once. In 1969 an American, Joseph Weber, said that he’d caught some with a big metal bar. Nobody else could, and he went on insisting on it until he died.'],
      ['How the detector works', 'Rainer Weiss, whose family had fled from the Nazis, set his students a problem in 1967: how would you measure such a wave? The answer was to split a laser beam, send the halves down two long tubes, and see if one got longer. Kip Thorne and Ronald Drever joined him. LIGO is two of these, in Louisiana and Washington State. It can feel a change a thousand times smaller than a proton.'],
      ['The first wave', 'On 14 September 2015, in the early morning and before the first proper run had even begun, both detectors shook in the same way for a fifth of a second. Two black holes, each about 30 times as heavy as the Sun, had circled and crashed 1.3 billion years ago. Turned into sound it’s a rising chirp. The team checked for months in case somebody had faked it as a test.'],
    ],
    fits: 'Einstein’s theory of relativity of 1915 had made several big predictions. This was the last of them to be shown to be true, almost exactly a hundred years later. Weiss, Thorne and Barry Barish won the Nobel Prize in 2017. In August 2017 LIGO felt two dead stars collide, and telescopes saw the flash, with gold and platinum in it. Until then we had only ever seen the universe. Now we can hear it too.',
    where: 'Louisiana and Washington State',
  },
  hydrogen: {
    text: 'Henry Cavendish, an English scientist, collected the gas that comes off metal in acid, weighed it, and found that it burned to make water. So water wasn’t an element.',
    stories: [
      ['The gas that burns', 'Others had seen that metal in acid gives off a gas that goes off with a bang. Cavendish was the first to treat it as something of its own, in 1766. He caught it in bladders and weighed it, and it was about a tenth as heavy as air or less. He called it inflammable air, and thought that it came out of the metal. It really comes from the acid.'],
      ['Who Henry Cavendish was', 'Cavendish was one of the richest men in England and wore the same faded violet suit for years. He was so afraid of women that he ordered his dinner by leaving a note on the hall table, and had a back staircase built so that he wouldn’t meet the maids. He left dozens of discoveries in his papers without telling anybody. He also worked out how heavy the Earth is, and was right to about one per cent.'],
      ['How he showed what water is made of', 'In the 1780s Cavendish set light to this gas in air with a spark and got drops of pure water. Since the ancient Greeks, water had been one of the four elements. Antoine Lavoisier, in Paris, repeated the experiment and saw what it meant: water is made of two gases. He named this one hydrogen, water maker.'],
    ],
    fits: 'Joseph Priestley and Carl Wilhelm Scheele found oxygen a few years later, and between them the two gases overturned chemistry. By December 1783 people were flying over Paris in a balloon full of hydrogen. It turned out much later to be the first box in Mendeleev’s table of 1869, and what the Sun and most of the universe are made of.',
    where: 'London',
  },
  oxygen: {
    text: 'Two people found oxygen separately. Carl Wilhelm Scheele was a chemist in Sweden. Joseph Priestley, an English minister, heated a red powder with a big lens, and a candle burned in the gas far more brightly than in air.',
    stories: [
      ['Carl Wilhelm Scheele, who found it first', 'Scheele worked in a chemist’s shop in Uppsala, Sweden, and tested everything he made by tasting it. In about 1771 he heated various powders and got a gas in which a flame blazed up. He called it fire air. He wrote a book about it, but the printer was slow and it didn’t come out until 1777. By then someone else had the credit.'],
      ['Joseph Priestley, who found it separately', 'Joseph Priestley was a minister who also worked for Lord Shelburne at Bowood House in Wiltshire. On 1 August 1774 he turned a lens a foot wide on some red mercury powder. A candle flared up in the gas, and a mouse lived in it twice as long as he expected. Then he breathed it himself. “Hitherto only two mice and myself have had the privilege of breathing it,” he wrote.'],
      ['Antoine Lavoisier, who explained it', 'In October 1774 Joseph Priestley, the English minister who had just made oxygen, had dinner in Paris with the chemist Antoine Lavoisier and told him all about it. Everyone, Priestley too, believed that burning things gave out a substance called phlogiston. Lavoisier weighed everything and saw that they take something in instead. He named it oxygen. He had also been a tax collector, and in 1794, in the French Revolution, he was sent to the guillotine.'],
    ],
    fits: 'Hydrogen had been found in 1766, and oxygen was the missing half of water. Lavoisier’s idea of burning was the start of modern chemistry, and he drew up the first proper list of elements, which grew into Mendeleev’s table. Priestley, who’d also invented fizzy water, backed the French Revolution. A mob burned down his house in Birmingham in 1791 and he moved to America.',
    where: 'Uppsala, Sweden, and Wiltshire',
  },
  'periodic-table': {
    text: 'Dmitri Mendeleev, a Russian chemist, was writing a textbook and wanted to put the 63 known elements in order. He saw that elements that behave alike come round again and again, in a regular pattern.',
    stories: [
      ['How Mendeleev arranged the elements', 'Mendeleev taught chemistry in St Petersburg and couldn’t find a decent textbook, so he wrote one. He’d done a few families of elements and didn’t know what should come next. In February 1869 he’s said to have written each element on a card and laid them out like a game of patience, by weight and by kind. He later told a friend that he fell asleep and saw the table in a dream.'],
      ['Why he left gaps', 'Others had seen part of the pattern. John Newlands, in London, had said in 1865 that every eighth element was alike, as notes are in music. He was asked if he’d tried putting them in alphabetical order. What Mendeleev did differently was to trust the pattern. Where nothing fitted he left a gap, and said what would be found to fill it.'],
      ['How he was proved right', 'In 1871 Mendeleev described three missing elements in detail: how heavy, how dense, how they’d behave. Gallium turned up in France in 1875, scandium in Sweden in 1879 and germanium in Germany in 1886. They were almost exactly as he’d said. After that nobody doubted him. He lived to 1907, had his hair cut once a year, and never got a Nobel Prize.'],
    ],
    fits: 'Antoine Lavoisier had listed 33 elements in 1789, and Mendeleev had 63. There are 118 now. Mendeleev didn’t know why the pattern worked. The explanation came later, when scientists found out what’s inside an atom. Henry Moseley, a young Englishman, showed in 1913 that what counts is the number of protons, and he was killed in the First World War two years later. Element 101 is called mendelevium after Mendeleev.',
    where: 'St Petersburg',
  },
  radium: {
    text: 'Marie and Pierre Curie, working in Paris, saw that a uranium ore was more radioactive than the uranium in it, so there had to be something else there. It took them years to get a tenth of a gram.',
    stories: [
      ['How Marie Curie came to Paris', 'Maria Skłodowska wasn’t allowed to go to university in Warsaw, which was under Russian rule, because she was a woman. She worked as a governess to pay for her sister’s studies in Paris, and then her sister helped her in turn. She lived in an attic so cold that she slept under all her clothes. She married Pierre Curie, a physicist, in 1895, and they went off on bicycles.'],
      ['Four years of work in a shed', 'In 1898 the Curies worked out that there were two new elements in pitchblende, a uranium ore. They found polonium in July and radium in December. But nobody would believe it until they had some to show. They worked for four years in a shed with a leaking roof, and boiled down tonnes of ore by hand. By 1902 Marie had a tenth of a gram.'],
      ['Her Nobel Prizes, and the harm radiation did', 'The Curies won the Nobel Prize for physics in 1903, with Henri Becquerel. Pierre slipped in the rain in 1906 and was killed by a horse-drawn cart. Marie took over his job, the first woman to teach at the Sorbonne, and won a second Nobel Prize, for chemistry, in 1911. In the First World War she drove X-ray vans to the front. She died in 1934, probably because of all the radiation.'],
    ],
    fits: 'Becquerel had found radioactivity in 1896, and radium showed how strong it could be. Doctors used it against cancer, and Ernest Rutherford used it to find the nucleus. The Curies could have been rich, but they wouldn’t patent it, as they said that it belonged to the world. Marie is still the only person with Nobel Prizes in two sciences, and her daughter Irène won one as well.',
    where: 'Paris',
    know: ['Marie Curie’s notebooks are still radioactive, and kept in lead boxes.'],
  },
  'continental-drift': {
    text: 'Alfred Wegener, a German weather scientist, saw how South America and Africa fit together, and said that all land had once been one. Geologists laughed at him.',
    stories: [
      ['The clues that the continents had moved', 'Many people had seen that the coasts of South America and Africa match. In 1911 Wegener read that the same fossils had been found on both sides of the Atlantic, of animals that could never have swum across. The rocks matched too, like the lines of print on a torn newspaper. There were signs of ice in India, and coal from warm forests near the Arctic. In January 1912 he said that the lands had moved.'],
      ['Why nobody believed him', 'The experts were scathing. Wegener wasn’t even a geologist. He couldn’t say what force could push a continent, and his guesses were easily shown to be too weak. An American scientist called it utter, damned rot. Wegener went on adding proof in new editions of his book, one of them started in hospital after he’d been shot in the neck in the First World War.'],
      ['How Wegener died', 'Wegener loved Greenland and went there four times. In the autumn of 1930 he took supplies to two men in the middle of the ice cap, where it was –54°C. He set off for the coast with a Greenlander, Rasmus Villumsen, just after his 50th birthday. Wegener was found the next spring, sewn neatly into his sleeping bag. Villumsen was never seen again.'],
    ],
    fits: 'In the 1950s Marie Tharp, an American, mapped the floor of the Atlantic and found a long crack down the middle. New rock wells up there and pushes the sides apart, at about the speed that your fingernails grow. By the late 1960s everybody agreed that the Earth’s surface is made of moving plates. That explains earthquakes, volcanoes and mountains. Wegener’s one great land is called Pangaea.',
    where: 'Germany',
  },
  'hole-in-the-ozone-layer': {
    text: 'Three British scientists, Joe Farman, Brian Gardiner and Jonathan Shanklin, had records of the ozone over Antarctica that went back nearly 30 years. In the 1980s a third of it was gone each spring.',
    stories: [
      ['What the ozone layer does', 'Ozone is a kind of oxygen, high in the air, that stops most of the Sun’s harmful rays. In 1974 two chemists in California, Mario Molina and Sherwood Rowland, said that gases called CFCs, from spray cans and fridges, would drift up and destroy it. The makers said that it was science fiction. Rowland told his wife that the work was going well, but that it looked like the end of the world.'],
      ['How the hole was found', 'The British had measured the ozone at Halley, in Antarctica, since 1957. Joe Farman was asked now and then why he bothered. In the early 1980s his numbers began to plunge each October. He thought that the old instrument was broken and sent for a new one. It said the same. NASA’s satellites had seen it too, but the figures were so odd that they had been marked as doubtful.'],
      ['How the world fixed it', 'Joe Farman, Brian Gardiner and Jonathan Shanklin told the world about the hole in May 1985. The picture of a hole bigger than the United States frightened everybody. Only two years later, in Montreal, countries agreed to stop making CFCs. Margaret Thatcher, who had been a chemist, and Ronald Reagan, who’d had skin cancer, both backed it. In time every country in the world signed.'],
    ],
    fits: 'The ozone hole is the best example there is of the world finding a problem with the air and putting it right. The ozone is slowly mending, and should be back to what it was in 1980 by about 2066 over Antarctica. CFCs also trap heat, so banning them has slowed global warming too. Molina and Rowland shared the Nobel Prize in 1995 with Paul Crutzen, a Dutchman.',
    where: 'Halley, Antarctica',
  },
  graphene: {
    text: 'Andre Geim’s laboratory in Manchester had Friday evenings for silly experiments. He and Konstantin Novoselov used one to see how thin they could get graphite with sticky tape.',
    stories: [
      ['A Friday evening experiment', 'Geim, who was born in Russia, liked his team to spend a little of their time on things that probably wouldn’t work. In 2002 he gave a student a lump of graphite, the stuff in pencils, to polish as thin as it would go. It still came out far too thick. A colleague said that scientists clean graphite by pulling off the top with sticky tape. The used tape was in the bin.'],
      ['How they made it with sticky tape', 'Geim and Novoselov looked at the flakes on the tape, and they were thinner than anything they had polished. They folded the tape and pulled it apart over and over, until some flakes were a single layer of atoms. Theory said that a sheet so thin would crumple up and fall to bits. It didn’t. They published in October 2004, after a leading journal had turned them down twice.'],
      ['The man with two kinds of Nobel Prize', 'In 1997 Geim had floated a live frog in the air with a strong magnet. It won him an Ig Nobel, the prize for science that makes you laugh and then think. In 2010 he and Novoselov won the real Nobel for graphene, and Geim is the only person to have both. He once named his hamster, Tisha, as a co-author on a paper.'],
    ],
    fits: 'Graphite, diamond and graphene are all carbon, and only the way the atoms are arranged is different. Graphene is about 200 times stronger than steel for its weight, carries electricity better than copper and is almost perfectly clear. It’s in some tennis rackets, paints and batteries. The great things that were promised, such as new computer chips, are taking longer.',
    where: 'Manchester',
  },
  'circulation-of-the-blood': {
    text: 'William Harvey, an English doctor, worked out how much blood the heart pumps in an hour: far more than a body could make. So it had to be the same blood, going round and round.',
    stories: [
      ['What doctors used to believe', 'For 1,400 years doctors had followed Galen, who’d looked after gladiators in the Roman Empire. He said that the liver makes new blood from food all the time and the body uses it up, as a fire uses coal. Harvey had studied at Padua, in Italy, where his teacher showed him little doors inside the veins. They all opened one way, towards the heart.'],
      ['How Harvey worked it out', 'Harvey cut open snakes, eels, dogs and deer, and watched slow, cold hearts beat. A heart holds about two ounces, he said, and beats more than 2,000 times in half an hour. So it pumps more blood in that time than there is in the whole body. The same blood must be going round. Tie a cord round your arm and you can see which way the veins fill.'],
      ['What people thought of his idea', 'Harvey was doctor to two English kings, James I and then Charles I, who let him use the deer in the royal parks. His book came out in Frankfurt in 1628. He said that patients left him because they thought he was mad. At the battle of Edgehill, in 1642, he’s said to have sat under a hedge with the king’s two sons and read a book.'],
    ],
    fits: 'Ibn al-Nafis, a doctor in Cairo, had worked out in the 1200s how blood goes through the lungs, but Europe didn’t know of it. Harvey couldn’t see how it got from the arteries into the veins. Marcello Malpighi, an Italian, saw the tiny vessels between them in a frog, with a microscope, in 1661, four years after Harvey died. Everything from blood transfusions to heart surgery came out of it.',
    where: 'London',
  },
  cells: {
    text: 'Robert Hooke, an English scientist, looked at everything with his new microscope, from a flea to frost. In cork he saw rows of tiny boxes, and called them cells.',
    stories: [
      ['Who Robert Hooke was', 'Hooke came from the Isle of Wight, was bent and often ill, and was very good with his hands. He was paid by the new Royal Society, in London, to show it three or four experiments every week. He built his microscope with a lamp and a ball of water to throw light on things. He slept little and quarrelled with nearly everyone.'],
      ['Why he called them cells', 'In about 1663 he sliced a cork with a penknife and saw that it was full of holes, like a honeycomb. They made him think of the small rooms that monks live in, and he called them cells. He reckoned that there were more than a thousand million in a cubic inch. They were only the empty walls of dead cells, as the living part of the cork was long gone.'],
      ['The book that made him famous', 'Hooke’s book, Micrographia, came out in 1665 with huge drawings, a flea as long as a cat among them. It was a best-seller. Samuel Pepys, the diarist, sat up with it until two in the morning, and called it the most ingenious book that he had ever read in his life. Hooke later said that he’d told Isaac Newton about gravity. Newton never forgave him, and no portrait of Hooke is known.'],
    ],
    fits: 'Antonie van Leeuwenhoek, a Dutchman, was probably inspired by Hooke’s book, and found the first living single cells about ten years later. It took until the 1830s for two Germans, Matthias Schleiden and Theodor Schwann, to say that all living things are made of cells. Then came the discovery that every cell comes from another cell, and in 1953 of how it carries its instructions.',
    where: 'London',
  },
  bacteria: {
    text: 'Antonie van Leeuwenhoek, a Dutch cloth merchant, made his own microscopes, better than any scientist’s, and was the first person to see bacteria.',
    stories: [
      ['The cloth merchant who made microscopes', 'Leeuwenhoek sold cloth in Delft, and used lenses to check the threads. He began grinding his own, some no bigger than a pinhead, and set them between small metal plates. You had to hold one right up to your eye. The best made things look about 270 times bigger, far more than anyone else could do. He knew no Latin and had never been to a university.'],
      ['The first look at tiny living things', 'In 1674 he looked at water from a lake and saw it swarming with tiny creatures. In 1676 he wrote to the Royal Society in London about even smaller ones. They didn’t believe him. He sent letters from a vicar and other people who had looked. Robert Hooke tried it, and saw them too. In 1683 he scraped his teeth and found more little animals in his mouth than there were people in the Netherlands.'],
      ['The method he kept secret', 'Leeuwenhoek wrote about 190 letters to London over 50 years, about bees, blood, sperm and his own illnesses. Peter the Great of Russia came to look through his lenses. But he wouldn’t tell anyone how he made the best ones, or let them see. He died in 1723, aged 90, and nobody saw as much as he had for over a hundred years.'],
    ],
    fits: 'The English scientist Robert Hooke had seen the walls of dead cells in 1665, and Leeuwenhoek saw that there was a whole living world down there. For almost 200 years nobody guessed that these tiny creatures had anything to do with illness. Louis Pasteur, in France, and Robert Koch, in Germany, proved that some of them cause disease. There are about as many bacteria in and on you as there are cells of your own, and most of them do you good.',
    where: 'Delft, the Netherlands',
  },
  'cure-for-scurvy': {
    text: 'More sailors died of scurvy than of storms and battles. James Lind, a Scottish navy doctor, tried six cures side by side on his ship, and oranges and lemons won.',
    stories: [
      ['What scurvy did to sailors', 'On a long voyage sailors lived on salt meat and dry biscuit. After a couple of months their gums went black, their teeth fell out, old wounds opened and they died. In the 1740s George Anson sailed round the world with six British ships. He came home rich, with a captured Spanish treasure ship, and had lost about 1,400 of his 1,900 men, most of them to scurvy.'],
      ['How James Lind tested the cures', 'In May 1747 James Lind was the surgeon of HMS Salisbury, in the Bay of Biscay. He took 12 men who were all about as ill as one another and gave them the same food. Then he split them into pairs. One pair had cider, and others had weak acid, vinegar, sea water, a spicy paste, or two oranges and a lemon a day. After six days the fruit was gone, and one of that pair was fit for duty.'],
      ['Why it took the navy so long', 'Lind wrote about his test in a long book in 1753, on a few pages in the middle, and wasn’t sure himself what it meant. He also boiled the juice down, which spoiled it. The navy did nothing until 1795, the year after he died, when another Scottish doctor, Gilbert Blane, got lemon juice given to every sailor. It helped Britain to beat Napoleon at sea.'],
    ],
    fits: 'James Lind’s experiment is often called the first fair test of a medicine, with groups treated alike in all but one thing. Every new drug is still tried that way. The navy later changed to limes, which are weaker, and so the British were called limeys. The answer turned out in the 1930s to be vitamin C, found by the Hungarian Albert Szent-Györgyi. Most animals make their own, and we can’t.',
    where: 'HMS Salisbury, in the Bay of Biscay',
  },
  vaccination: {
    text: 'Country people knew that milkmaids didn’t get smallpox. Edward Jenner, a doctor in Gloucestershire, tested it, on his gardener’s son.',
    stories: [
      ['What smallpox was like', 'Smallpox killed about one in ten people in Britain, and more in the towns, and left many others scarred or blind. There was a way to protect people already. Lady Mary Wortley Montagu had seen in Turkey how a little pus from a mild case was scratched into the skin, and had it done to her own children. But some died, and it could start an outbreak. Jenner had it done as a boy.'],
      ['The first vaccination', 'On 14 May 1796 Jenner took pus from the hand of Sarah Nelmes, a milkmaid with cowpox, a mild disease she’d caught from a cow called Blossom. He scratched it into the arm of James Phipps, who was 8. James was a bit unwell for a day or two. In July Jenner gave him smallpox itself, which nobody would be allowed to do now. Nothing happened. Jenner later gave him a cottage.'],
      ['How people took to it', 'The Royal Society wouldn’t print it, so Jenner paid for a small book himself. Cartoons showed people sprouting cows’ heads after the jab. But it worked, and within a few years it had spread round the world. Napoleon, who was at war with Britain, had his army vaccinated and let two prisoners go because Jenner asked him to. Jenner didn’t try to get rich from it.'],
    ],
    fits: 'Vacca is Latin for cow, and Louis Pasteur used the word vaccine for all such treatments in Jenner’s honour. The last person to catch smallpox naturally was Ali Maow Maalin, a hospital cook in Somalia, in 1977. The world was declared free of it in 1980. It’s the only human disease that has ever been wiped out, and it had killed about 300 million people in the 20th century alone.',
    where: 'Berkeley, Gloucestershire',
  },
  evolution: {
    text: 'Living things differ, and those that suit their home best leave the most young. Over a very long time, that makes new kinds. Charles Darwin and Alfred Russel Wallace, both English, each thought of it.',
    stories: [
      ['Darwin’s voyage on the Beagle', 'Charles Darwin was 22 when he joined HMS Beagle in 1831, to keep the captain company and collect things. He was seasick for much of the next five years. In the Galápagos, islands in the Pacific, he shot some small dull birds and didn’t even note which island each came from. Back in London an expert told him that they were all finches, each with a beak for its own food.'],
      ['The letter from Alfred Russel Wallace', 'Darwin had the main idea by 1838, and told almost nobody. It was like confessing a murder, he said. He spent eight years on barnacles instead. In June 1858 a parcel came from Alfred Russel Wallace, who was collecting beetles and birds in what’s now Indonesia. He’d thought of the very same thing while he lay ill with a fever. Darwin was horrified. Friends had both men’s work read out at one meeting.'],
      ['The book, and the row about it', 'On the Origin of Species came out in November 1859, and the booksellers took every copy on the first day. The next summer, in Oxford, Bishop Wilberforce is said to have asked Thomas Huxley if it was on his grandfather’s side or his grandmother’s that he came from an ape. Huxley said that he’d rather have an ape for a grandfather than a man who used his brains to hide the truth.'],
    ],
    fits: 'Others had said that living things change, Darwin’s own grandfather among them, but not how. Darwin didn’t know how parents pass things on. The answer lay in a paper on peas that Gregor Mendel published in 1866, and nobody put the two together until much later. DNA then showed that we really are all related, and share about 98.8% of ours with chimpanzees.',
    where: 'The Galápagos, Kent and Indonesia',
  },
  'germ-theory': {
    text: 'People thought that life could start by itself in rotting food. Louis Pasteur, a French chemist, showed that nothing grew in broth if dust couldn’t get in.',
    stories: [
      ['The experiment with the bent flasks', 'In about 1860 Pasteur boiled broth in glass flasks and bent their necks into a long S. Air could get in, but dust stuck in the bend. The broth stayed clear for months. When he snapped off the neck or tipped the broth into the bend, it went bad within days. So it wasn’t air that spoiled it, and life didn’t just start. Germs rode in on the dust. Some of his flasks are still clear today.'],
      ['How Pasteur saved wine, beer and silk', 'Pasteur’s work began with a French brewer whose vats were going sour. He found that heating wine or beer gently killed what spoiled it, which we now call pasteurising. Then he saved the silk industry from a disease of silkworms. He did much of it after a stroke at 45 that left him half paralysed. Three of his five children had died young, two of them of typhoid.'],
      ['The boy bitten by a mad dog', 'In July 1885 a baker brought his boy Joseph Meister, aged 9, to Paris. Joseph had been bitten 14 times by a dog with rabies, which always kills. Pasteur had a vaccine that had been tried only on dogs, and he wasn’t a doctor. He took the risk, and Joseph lived. As a man he was the caretaker of the Pasteur Institute.'],
    ],
    fits: 'Leeuwenhoek had seen bacteria in 1676, but few thought that they caused illness. Joseph Lister, a surgeon in Glasgow, read Pasteur’s work and began to clean wounds with carbolic acid in 1865, and far fewer patients died. Robert Koch, a German, then showed which germs caused anthrax, tuberculosis and cholera. The next step was to find something to kill them, which was penicillin.',
    where: 'Paris',
  },
  'laws-of-inheritance': {
    text: 'Gregor Mendel, a monk in what’s now the Czech Republic, grew about 28,000 pea plants and counted what each was like. He showed that we get one instruction for each thing from each parent.',
    stories: [
      ['The monk who grew peas', 'Mendel was a farmer’s son who joined the abbey at Brno partly so that he could go on studying. He failed the exam to be a teacher, twice, probably because of nerves. The abbot let him have the garden. He’d wanted to breed mice, and the bishop is said to have thought that wasn’t decent. So he grew peas.'],
      ['What the peas showed', 'Mendel crossed plants with purple flowers and plants with white ones, brushing the pollen across by hand. All of the next generation were purple. But when he bred from those, about one in four was white again. The white hadn’t gone, it was only hidden. It was the same for wrinkled peas and short stems. Everybody had thought that parents mixed like paint.'],
      ['Why nobody noticed at first', 'Mendel read his work to the local science club in 1865 and sent it to experts all over Europe. Hardly anyone understood it. Then he became abbot and spent his last years arguing about taxes. “My time will come,” he told a friend. He died in 1884. In 1900 three scientists in three countries got the same results, looked in the library, and found that he’d been there first.'],
    ],
    fits: 'Charles Darwin had published his theory of evolution in 1859 and was badly stuck on how things pass from parents to children. Mendel had the answer, and Darwin never knew. The word gene came in 1909. By 1944 it was clear that genes are made of DNA, and in 1953 its shape showed how they can be copied. Now CRISPR can change them one at a time.',
    where: 'Brno, now in the Czech Republic',
  },
  'blood-groups': {
    text: 'Karl Landsteiner, an Austrian doctor, mixed blood from himself and five others, and found that it came in kinds that don’t all mix.',
    stories: [
      ['Why early transfusions killed people', 'Doctors had tried putting blood into people since the 1660s. The first try in England used a sheep, and the man lived. Often the patients died in agony, and nobody knew why. In the 1820s James Blundell, a London doctor, used human blood to save women who were bleeding after childbirth. It worked about half the time.'],
      ['How the groups were found', 'In 1900 Landsteiner was working in Vienna on bodies, thousands of them. He took blood from himself and five colleagues, split each into red cells and clear liquid, and mixed them in every way. Some mixtures stayed smooth. In others the cells clumped together. He saw that there were three kinds, and called them A, B and C. C became O, and the rarest, AB, was found in 1902.'],
      ['How it made transfusions safe', 'Landsteiner said that this would make transfusions safe, and hardly anyone noticed. In 1907 a doctor in New York first tested the blood before giving it. In the First World War it was found that a little citrate stops blood from clotting, so it could be stored. The first blood banks followed. Landsteiner won the Nobel Prize in 1930 and died at his bench in 1943, pipette in hand.'],
    ],
    fits: 'William Harvey had shown in 1628 that blood goes round, and it took nearly 300 years more to put it safely from one person into another. Landsteiner also helped to find the rhesus group in 1940, which saved many babies. Your group comes from your parents by Mendel’s rules. He found the polio virus as well, and World Blood Donor Day is on his birthday, 14 June.',
    where: 'Vienna',
  },
  insulin: {
    text: 'Frederick Banting, a Canadian surgeon with no research behind him, borrowed a laboratory for the summer. He and Charles Best, a student, kept a dog alive with an extract of pancreas.',
    stories: [
      ['What diabetes used to mean', 'Until 1922 a child with type 1 diabetes had a year or two to live. The only treatment was to eat almost nothing, so they starved slowly instead. Two Germans had found in 1889 that a dog with no pancreas gets diabetes, so something in the pancreas must prevent it. For 30 years people tried to get it out, and it was always destroyed on the way.'],
      ['The summer it was found', 'Banting’s surgery in Ontario had hardly any patients. One night in October 1920 he read an article and scribbled an idea at two in the morning. John Macleod, a Scottish professor in Toronto, let him have a room, some dogs and a student, Charles Best, who is said to have won the job on the toss of a coin. By August 1921 a dog called Marjorie was being kept alive.'],
      ['The first patients', 'Leonard Thompson, aged 14, weighed under five stone when he had the first injection on 11 January 1922. That first injection didn’t work well. James Collip, a chemist, made it purer, and the second did. There’s a story that the team went down a ward of children in comas, injecting one after another, and that the first had woken before they reached the last.'],
    ],
    fits: 'Banting and Macleod won the Nobel Prize in 1923. Banting was furious that Best had been left out and gave him half his money, and Macleod shared his with Collip. They sold the patent to the university for a dollar each. In 1955 Frederick Sanger, in Cambridge, worked out exactly how insulin is made, and since 1978 bacteria have been given the human gene and grow it for us.',
    where: 'Toronto',
  },
  penicillin: {
    text: 'Alexander Fleming, a Scottish doctor in London, came back from holiday to a messy bench, and saw a mould that killed the bacteria round it.',
    stories: [
      ['The mould on the dish', 'Fleming worked at St Mary’s Hospital in London and had seen soldiers die of infected wounds in the First World War. He was untidy. On 3 September 1928 he came back from holiday and went through a pile of old dishes with bacteria growing on them. One had a blob of mould, and round it the bacteria had vanished. “That’s funny,” he said. The mould had probably blown in from a laboratory downstairs.'],
      ['How Oxford made it into a medicine', 'Alexander Fleming couldn’t make enough penicillin to be of use and gave up. In 1939 Howard Florey, an Australian, and Ernst Chain, a refugee from the Nazis, took it up at Oxford. Norman Heatley grew the mould in bedpans and milk churns. In February 1941 they treated Albert Alexander, a policeman who was dying of an infected scratch. He got better. Then it ran out, and he died.'],
      ['How there came to be enough of it', 'Britain was at war and couldn’t make penicillin in large amounts, so Howard Florey and Norman Heatley, of the Oxford team, took some to America with mould rubbed into the lining of their coats. The best kind of all turned up on a melon in a market in Peoria, Illinois. By D-Day, in June 1944, there was enough for every wounded soldier. In 1940 there hadn’t been enough for one man.'],
    ],
    fits: 'Pasteur and Koch had shown that germs cause disease, and penicillin was the first really good way to kill them inside a person. Dorothy Hodgkin, in Oxford, worked out its shape with X-rays in 1945. Fleming, Florey and Chain won the Nobel Prize that year. In his speech Fleming warned that if it was used carelessly bacteria would get used to it, and they are.',
    where: 'St Mary’s Hospital, London',
  },
  'structure-of-dna': {
    text: 'An X-ray photo taken in Rosalind Franklin’s laboratory gave the clue to the shape of DNA. James Watson and Francis Crick built a model from metal plates: two chains, twisted round each other, with rungs of matching pairs.',
    stories: [
      ['The race to work it out', 'By 1950 it was known that genes are made of DNA, but not what it looked like. In Cambridge James Watson, an American of 23, and Francis Crick, an Englishman still working on his doctorate at 35, talked about it all day and did hardly any experiments. In America Linus Pauling, the best chemist in the world, was after it too, and made a simple mistake. Watson and Crick knew that he would soon see it, so they had only weeks.'],
      ['Rosalind Franklin’s photograph', 'Rosalind Franklin was an expert at King’s College London in taking X-ray pictures of tiny threads. She and her student Raymond Gosling got the clearest one in May 1952. In January 1953 her colleague Maurice Wilkins, whom she didn’t get on with, showed it to Watson without telling her. “My mouth fell open,” Watson wrote. The black X in the middle meant a spiral.'],
      ['How DNA copies itself', 'Watson cut the four bases out of cardboard and pushed them about on his desk. On 28 February 1953 he saw that A fits with T, and G with C, like rungs that are all the same length. Unzip the two sides, and each can build the other again. Crick went to the Eagle, the pub over the road, and is said to have told everyone that they’d found the secret of life.'],
    ],
    fits: 'The shape of DNA explained at last how Gregor Mendel’s instructions of 1866 are stored and copied. Watson, Crick and Wilkins won the Nobel Prize in 1962. Franklin had died of cancer in 1958, at 37, and few people knew how much had come from her. All three billion letters of the human set were read by 2003 or so, and with CRISPR we can now rewrite them.',
    where: 'Cambridge and London',
  },
  hiv: {
    text: 'Healthy young men were dying of diseases that nobody should die of. A team in Paris, led by Luc Montagnier and Françoise Barré-Sinoussi, found the virus that was wrecking their defences.',
    stories: [
      ['The first cases', 'In June 1981 American doctors reported that five young gay men had caught a rare kind of pneumonia. Soon there were hundreds with it, then people who’d had blood transfusions, and babies. It was named AIDS in 1982. Newspapers called it the gay plague, some nurses left food outside the doors, and governments were slow to do anything.'],
      ['How the virus was found', 'In January 1983 Françoise Barré-Sinoussi, at the Pasteur Institute, was given a piece of a sick man’s swollen gland. Every few days she tested it for signs of a certain kind of virus, and after about two weeks there they were. The virus was killing the very cells that fight disease. An American, Robert Gallo, claimed it as well, and in 1987 two presidents had to settle the quarrel.'],
      ['How the treatment changed', 'At first the diagnosis meant death within a few years. The singer Freddie Mercury died of it in 1991. In 1996 doctors found that three drugs taken together held the virus down, and people got up from their deathbeds. Someone who takes the pills now can live as long as anyone else and can’t pass it on. More than 40 million people have died of it, though, most of them in Africa.'],
    ],
    fits: 'The virus came from chimpanzees in central Africa about a hundred years ago, probably through a hunter’s cut. Louis Pasteur had founded the institute where it was found, nearly a century before. Montagnier and Barré-Sinoussi won the Nobel Prize in 2008. There’s still no vaccine, but a jab twice a year can now stop people from catching it.',
    where: 'Paris',
  },
  'crispr-gene-editing': {
    text: 'Bacteria keep a record of viruses that have attacked them, and cut up any that come back. Emmanuelle Charpentier, from France, and Jennifer Doudna, from America, turned that into a tool that can cut any gene.',
    stories: [
      ['Where the idea came from', 'In 1987 a Japanese scientist saw odd repeats in the DNA of a bacterium and had no idea what they were for. Francisco Mojica, in Spain, worked out in 2003 that they were bits of old viruses, kept like photos of wanted men. Scientists at a yoghurt company proved it in 2007, as they wanted bacteria that wouldn’t fall ill. When a virus comes back, the bacterium recognises it and cuts it up.'],
      ['How it was made into a tool', 'Emmanuelle Charpentier, who was working at Umeå in the north of Sweden, had found the parts of the bacterium that do the cutting. In 2011 she met Jennifer Doudna, of Berkeley in California, at a meeting in Puerto Rico. They strolled round the old town and agreed to work together. In June 2012 they showed that you could tell these “scissors” which piece of DNA to look for, and they’d cut there.'],
      ['The babies whose genes were changed', 'In November 2018 He Jiankui, a scientist in China, announced that twin girls had been born whose genes he’d changed as embryos, to protect them from HIV. The whole world was shocked, as nobody knew whether it was safe, and they’d pass it on to their own children. He went to prison for three years. Jennifer Doudna had been worried for years that the tool might be misused.'],
    ],
    fits: 'The shape of DNA was found in 1953, and all of ours could be read by the 2000s. CRISPR was the first cheap and easy way to change it. Charpentier and Doudna won the Nobel Prize in 2020. In 2023 Britain was the first country to approve a treatment that uses it, for sickle cell disease. A fight over the patent, with a team in Boston, has gone on for years.',
    where: 'Umeå, Sweden, and Berkeley, California',
  },
};
