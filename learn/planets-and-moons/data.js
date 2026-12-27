// The Planets and Moons learning page: what to say about each planet and dwarf planet in the quiz
// (quizzes/planets-and-moons/data.js), by its id. Their moons in the quiz are listed on their page.
//
//   order    where it comes, under the name
//   moons    how many are known. New ones are found all the time: these are Wikipedia's numbers in December 2026
//   across, day, year, type, sun    the key facts. `day` is how long it takes to spin round once
//   text     a short summary, in our own words
//   stories  what to know about it, in full: [title, text]
//   fits     where it sits among the others and in the wider story
//   know     facts worth knowing that the stories leave out (optional)
//   visits   spacecraft that have been: [year, what]
//   known    the quiz's moons that go round it, by id
//
//   size, colour, x    how it's drawn on the line of planets: its radius, its colour and how far along (0 to 390)
//
// After a change: npm run check-learn

export const WORLDS = {
  mercury: {
    order: 'First from the Sun', moons: 'None', across: '3,032 miles, not much bigger than our Moon', day: '59 Earth days', year: '88 Earth days', type: 'Rocky planet', sun: '36 million miles away',
    text: 'Mercury is the smallest planet, and the closest to the Sun. With almost no air to hold the heat, it swings from about 430°C in the day to –180°C at night. It looks a lot like the Moon, grey and full of craters.',
    stories: [
      ['Why its day is longer than its year', 'Mercury spins so slowly, and goes round the Sun so quickly, that its day lasts longer than its year. It turns on itself once in 59 Earth days and goes round the Sun in 88. If you stood there, you’d wait 176 Earth days from one sunrise to the next, which is two of Mercury’s years. In some places the Sun would rise, stop, go back a little and then rise again.'],
      ['Why there’s ice near the Sun', 'The floors of some craters at Mercury’s poles never see the Sun, because the planet stands almost upright. They stay colder than –170°C. Radar from Earth picked out something bright in them in 1991, and the spacecraft Messenger later showed that it’s frozen water, probably brought by comets. So the planet nearest the Sun has ice on it.'],
      ['The puzzle Einstein solved', 'Mercury’s path round the Sun shifts a tiny bit more each century than Newton’s law of gravity says it should. In the 1850s the French astronomer Urbain Le Verrier, who had helped to find Neptune, blamed a hidden planet and called it Vulcan. People looked for it for 50 years. In 1915 Albert Einstein’s new theory gave exactly the right answer with no extra planet at all.'],
    ],
    fits: 'Mercury is the first of the four rocky planets, with Venus, Earth and Mars after it. It isn’t the hottest, even though it’s the closest: Venus is, because its thick air holds the heat in. Mercury has a huge iron core, about 85% of the way to its surface, and one idea is that a great crash long ago knocked most of its rock away.',
    know: ['It’s named after the Roman messenger of the gods, because it moves so fast across the sky.'],
    visits: [['1974', 'Mariner 10 flies past'], ['2011', 'Messenger goes into orbit, and crashes on purpose in 2015']],
    known: [], size: 4, colour: '#a59c94', x: 62,
  },
  venus: {
    order: 'Second from the Sun', moons: 'None', across: '7,521 miles, nearly as wide as Earth', day: '243 Earth days', year: '225 Earth days', type: 'Rocky planet', sun: '67 million miles away',
    text: 'Venus is almost the same size as Earth, but it has crushing air made of carbon dioxide, which traps the heat like a blanket. The surface is about 465°C, hot enough to melt lead.',
    stories: [
      ['Why it’s the hottest planet', 'Venus gets less sunlight on the ground than Earth does, because its clouds bounce most of it away. It’s hotter than Mercury all the same. Its air is about 96% carbon dioxide, which lets heat in and won’t let it out: the greenhouse effect, gone as far as it can go. The clouds are made of sulfuric acid, and the air presses down as hard as water nearly a kilometre deep in the sea.'],
      ['The spacecraft that landed there', 'People once pictured jungles under the clouds of Venus. The Soviet Union sent a string of craft called Venera to see. The early ones were crushed on the way down. Venera 7 landed in 1970 and Venera 9 sent back the first picture from the ground in 1975: flat, broken rocks under a dim orange sky. The longest any of them lasted was about two hours.'],
      ['Why it spins backwards', 'Venus turns the opposite way from nearly all the other planets, so the Sun there rises in the west. It’s also the slowest, taking 243 Earth days to turn once, which is longer than the 225 it takes to go round the Sun. Nobody is sure why. It may have been hit by something huge, or its thick air may have dragged it to a stop and then round the other way.'],
    ],
    fits: 'Venus sits between Mercury and Earth, and is often called Earth’s twin because the two are so close in size. It may even have had seas once. What went wrong there is one reason that scientists take carbon dioxide in our own air so seriously. New missions from NASA and Europe are planned to find out when it changed.',
    know: ['It’s the brightest thing in the night sky after the Moon, seen near sunset or sunrise.', 'It’s the only planet named after a goddess.'],
    visits: [['1970', 'Venera 7, from the Soviet Union, makes the first soft landing on another planet'], ['1975', 'Venera 9 sends back the first picture from the ground'], ['1990', 'Magellan begins mapping it by radar, through the clouds']],
    known: [], size: 7, colour: '#e6c27a', x: 84,
  },
  earth: {
    order: 'Third from the Sun', moons: '1', across: '7,918 miles', day: '23 hours 56 minutes', year: '365¼ days', type: 'Rocky planet', sun: '93 million miles away',
    text: 'Earth is the only place we know of with life, and the only planet with seas of water on its surface, which cover about 71% of it. It’s the biggest of the four rocky planets.',
    stories: [
      ['How it began', 'Earth formed about 4.5 billion years ago, from dust and rock left over when the Sun was made. Not long after, something about the size of Mars probably crashed into it. The bits thrown out by the crash gathered to make the Moon. Earth cooled, water collected in its hollows, and there are signs of life from at least 3.5 billion years ago.'],
      ['Why there’s life here', 'Earth is far enough from the Sun for its water not to boil, and near enough for it not to freeze. Its core of iron, some of it liquid, makes a magnetic field that turns away much of the harmful stream from the Sun. The oxygen in the air came later: tiny living things made it, over hundreds of millions of years, by using sunlight.'],
      ['Day, year and seasons', 'Earth turns once in 23 hours and 56 minutes, but it has also moved on round the Sun by then, so it takes four minutes more for the Sun to come back to the same place. The seasons happen because Earth leans over by about 23 degrees. When the north leans towards the Sun it’s summer in Britain and winter in Australia. Earth is actually closest to the Sun in January.'],
    ],
    fits: 'Earth is the third planet, between Venus, which is too hot for life as we know it, and Mars, which is too cold. Its Moon is unusually large for a planet this size, and it keeps Earth’s lean steady, which keeps the seasons steady too. It’s the measure we use for the others: a year, a day and an astronomical unit are all Earth’s.',
    know: ['It’s the only planet whose English name doesn’t come from a Roman or Greek god.'],
    visits: [['1957', 'Sputnik 1 is the first satellite in orbit'], ['1961', 'Yuri Gagarin is the first person in space'], ['1969', 'Apollo 11 lands the first people on the Moon']],
    known: ['the-moon'], size: 7.5, colour: '#3f8fd2', x: 110,
  },
  mars: {
    order: 'Fourth from the Sun', moons: '2', across: '4,212 miles, about half as wide as Earth', day: '24 hours 37 minutes', year: '687 Earth days', type: 'Rocky planet', sun: '142 million miles away',
    text: 'Mars is the red planet, cold and dry, with thin air and giant dust storms. Water once ran over it, and left river valleys and lake beds behind. It’s the planet we know best after our own.',
    stories: [
      ['Why it’s red, and its giant volcano', 'Mars is red because its dust is full of rusted iron. It’s only half as wide as Earth but has the tallest volcano known, Olympus Mons, more than twice as high as Everest and about as wide as France. Its canyon, Valles Marineris, would stretch across the United States. Some of its dust storms cover the whole planet for weeks.'],
      ['The canals that weren’t there', 'In 1877 the Italian astronomer Giovanni Schiaparelli drew straight lines on Mars and called them “canali”, meaning channels. In English it came out as canals. Percival Lowell, a rich American, built an observatory to study them, and told the world that they were dug by a dying race of Martians. H. G. Wells’s novel The War of the Worlds came out of that craze. Spacecraft showed that the lines were a trick of the eye.'],
      ['Looking for life', 'More than three billion years ago Mars had rivers, lakes and thicker air. Then it lost its magnetic field, and the Sun slowly stripped the air away. The American rover Curiosity has found the bed of an old lake, and another, Perseverance, is collecting rock from an old river delta. Nobody has found life there, living or long dead, but it’s the best place to look.'],
    ],
    fits: 'Mars is the last of the four rocky planets, with the asteroid belt beyond it and then giant Jupiter. A day there is only 37 minutes longer than ours, and it has seasons and ice at its poles. That makes it the most likely place for people to go after the Moon, though the trip takes about seven months each way.',
    know: ['It’s named after the Roman god of war, for its colour.'],
    visits: [['1965', 'Mariner 4 takes the first close-up pictures'], ['1976', 'Viking 1 lands and looks for life'], ['2012', 'The Curiosity rover lands'], ['2021', 'The Perseverance rover lands, with a small helicopter, Ingenuity']],
    known: ['phobos', 'deimos'], size: 5, colour: '#d0603b', x: 136,
  },
  jupiter: {
    order: 'Fifth from the Sun', moons: '115 known', across: '86,900 miles, eleven times as wide as Earth', day: 'Under 10 hours, the shortest of any planet', year: '11.9 Earth years', type: 'Gas giant', sun: '484 million miles away',
    text: 'Jupiter is the biggest planet, with more than twice the mass of all the others put together. It’s a ball of hydrogen and helium with no solid ground to stand on. Its stripes are bands of cloud, blown along by fierce winds.',
    stories: [
      ['The Great Red Spot', 'The Great Red Spot is a storm on Jupiter that’s wider than the whole Earth. It has been watched without a break since the 1830s, and an Italian astronomer may have seen it as early as 1665. Winds go round its edge at more than 250 miles an hour. It’s been shrinking for a century, and nobody knows whether it will die out.'],
      ['Galileo’s four moons', 'In January 1610 Galileo Galilei, the Italian astronomer, pointed his small telescope at Jupiter and saw little stars beside it that moved from night to night. They were going round it. Most people believed that everything went round the Earth, and here were four things that didn’t. Io, Europa, Ganymede and Callisto are still called the Galilean moons, and you can see them with good binoculars.'],
      ['What’s inside it', 'If you fell into Jupiter you’d never land. The gas gets thicker and hotter until it’s a liquid, and deep down hydrogen is squeezed so hard that it acts like a metal. That makes the strongest magnetic field of any planet. The spacecraft Juno, which has circled since 2016, found rings of cyclones round both poles.'],
    ],
    fits: 'Jupiter is the first of the giants, beyond the asteroid belt, and was probably the first planet to form. Its pull shaped the rest: it stopped the asteroids from ever joining up into a planet, and it swings comets about, some towards us and some away. Saturn, next out, is made of the same stuff.',
    know: ['It’s named after the king of the Roman gods.'],
    visits: [['1973', 'Pioneer 10 flies past'], ['1979', 'Voyager 1 and 2 fly past, and see volcanoes on Io'], ['1995', 'The Galileo probe drops into its clouds'], ['2016', 'Juno goes into orbit']],
    known: ['io', 'europa', 'ganymede', 'callisto'], size: 24, colour: '#d9a878', x: 180,
  },
  saturn: {
    order: 'Sixth from the Sun', moons: '293 known, more than all the other planets together', across: '72,400 miles, nine times as wide as Earth', day: 'About 10 hours 40 minutes', year: '29 Earth years', type: 'Gas giant', sun: '890 million miles away',
    text: 'Saturn is a giant ball of hydrogen and helium with bright rings of ice and rock. Although it’s the second-biggest planet, it is so light for its size that it would float on water.',
    stories: [
      ['What the rings are made of', 'Saturn’s main rings are about 170,000 miles across and, in most places, only tens of metres thick. They’re made of countless lumps of nearly pure ice, from grains to boulders the size of a house. They may be a moon or a comet that came too close and was pulled to bits, perhaps only a few hundred million years ago. They’re slowly raining down on the planet, and one day they’ll be gone.'],
      ['How the rings were found', 'Galileo saw Saturn through his telescope in 1610 and thought it was three planets in a row, or one with handles. Two years later the handles had vanished, because the rings were edge-on. “Has Saturn eaten his children?” he wrote. The Dutch astronomer Christiaan Huygens worked out in the 1650s that it was a flat ring, touching the planet nowhere.'],
      ['The spacecraft that stayed 13 years', 'The spacecraft Cassini reached Saturn in 2004 and stayed for 13 years. It dropped a lander, Huygens, on the big moon Titan, where there are rivers and lakes of liquid gas. It flew through jets of water that spray from the small moon Enceladus, out of a sea under the ice. When its fuel ran low it was sent into Saturn and burned up, so that it could never carry germs to those moons.'],
    ],
    fits: 'Saturn comes after Jupiter and is made in the same way, but it’s the last planet that people knew of from ancient times. Until William Herschel found Uranus in 1781, Saturn was the edge of the solar system. It has more known moons than all the other planets together, and two of them, Titan and Enceladus, are among the best places to look for life.',
    know: ['There’s a storm at its north pole in the shape of a hexagon.', 'Saturday is named after it.'],
    visits: [['1979', 'Pioneer 11 flies past'], ['1980', 'Voyager 1 flies past, then Voyager 2 the next year'], ['2004', 'Cassini arrives and stays for 13 years'], ['2005', 'The Huygens probe lands on Titan']],
    known: ['mimas', 'enceladus', 'tethys', 'dione', 'rhea', 'titan', 'iapetus'], size: 20, colour: '#e3c98d', x: 242,
  },
  uranus: {
    order: 'Seventh from the Sun', moons: '29 known', across: '31,500 miles, four times as wide as Earth', day: '17 hours 14 minutes', year: '84 Earth years', type: 'Ice giant', sun: '1.8 billion miles away',
    text: 'Uranus is a pale blue-green planet of icy slush under a thick, freezing atmosphere. It lies on its side, perhaps because something huge crashed into it, so each pole has about 42 years of light and then 42 of dark.',
    stories: [
      ['How it was found', 'William Herschel was a German musician who taught and played in Bath, and built his own telescopes at home. On 13 March 1781 he saw a star that looked like a small disc. He thought it was a comet. It turned out to be a planet, the first ever discovered, and it doubled the size of the solar system in one night. King George III gave him a salary, and he gave up music.'],
      ['How it got its name', 'Herschel wanted to call the new planet the Georgian Star, after George III. Astronomers in other countries weren’t keen. A German, Johann Bode, suggested Uranus, the Greek god of the sky and the father of Saturn, as Saturn was the father of Jupiter. British almanacs held out with George’s name until 1850.'],
      ['The only spacecraft to visit', 'Only one spacecraft has been to Uranus. Voyager 2 flew past in January 1986 and had just a few hours close by. It saw a plain, smooth ball, ten new moons and a lopsided magnetic field. Since then the James Webb telescope has shown bright rings and storms. American scientists have put a new mission to Uranus at the top of their list.'],
    ],
    fits: 'Uranus is the first of the two ice giants, with Neptune beyond it. They have far more water, ammonia and methane in them than Jupiter and Saturn, and the methane makes them blue. Uranus didn’t quite follow the path that the sums said it should, and that’s how Neptune was found, 65 years later.',
    know: ['Its moons are named after characters in Shakespeare and in a poem by Alexander Pope.'],
    visits: [['1986', 'Voyager 2 flies past, still the only visit']],
    known: ['miranda', 'ariel', 'umbriel', 'titania', 'oberon'], size: 13, colour: '#9ad7de', x: 297,
  },
  neptune: {
    order: 'Eighth from the Sun', moons: '16 known', across: '30,600 miles, almost four times as wide as Earth', day: 'About 16 hours', year: '165 Earth years', type: 'Ice giant', sun: '2.8 billion miles away',
    text: 'Neptune is the furthest planet from the Sun, cold, dark and stormy. Astronomers saw that something was pulling Uranus off course, worked out where it must be, and found it in one night.',
    stories: [
      ['How it was found with sums', 'In the 1840s Urbain Le Verrier in Paris and John Couch Adams in Cambridge each worked out, on paper, where an unseen planet must be to pull Uranus the way it did. Nobody in England looked hard enough. Le Verrier wrote to Johann Galle at the observatory in Berlin. Galle got the letter on 23 September 1846 and found Neptune that same night, almost exactly where Le Verrier had said. Britain and France quarrelled over the credit for years.'],
      ['The windiest planet', 'Neptune gets about 900 times less sunlight than Earth, and yet it has the fastest winds of any planet, more than 1,200 miles an hour. It gives out more than twice as much heat as it gets from the Sun, which may be what drives them. When Voyager 2 flew past in 1989 it saw a dark storm as big as the Earth. Five years later the storm had gone.'],
      ['The moon that goes round backwards', 'Neptune’s big moon, Triton, goes round the wrong way, against the planet’s spin. It must have been a small world like Pluto that strayed too close and was caught. It has geysers of nitrogen, and it’s slowly being drawn in. In about 3.6 billion years it’ll be torn apart, and Neptune may then have rings to match Saturn’s.'],
    ],
    fits: 'Neptune is the last of the eight planets, and the smaller but heavier twin of Uranus. Beyond it is a wide belt of icy worlds, the Kuiper Belt, where Pluto, Haumea and Makemake are. It was the first planet found by sums rather than by looking, and was a triumph for Newton’s law of gravity.',
    know: ['It finished its first trip round the Sun since it was discovered in 2011.', 'It can’t be seen without a telescope or binoculars.', 'It’s named after the Roman god of the sea.'],
    visits: [['1989', 'Voyager 2 flies past, still the only visit']],
    known: ['triton'], size: 12.5, colour: '#4a6fe0', x: 337,
  },
  ceres: {
    order: 'Between Mars and Jupiter', moons: 'None', across: 'About 590 miles', day: 'About 9 hours', year: '4.6 Earth years', type: 'Dwarf planet', sun: '257 million miles away',
    text: 'Ceres is the biggest thing in the asteroid belt, and the only dwarf planet in the inner solar system. It was called a planet when it was found in 1801, then an asteroid, and has been a dwarf planet since 2006.',
    stories: [
      ['How it was found, lost and found again', 'Astronomers thought the gap between Mars and Jupiter was too wide, and that there ought to be a planet in it. Giuseppe Piazzi, a priest who ran the observatory at Palermo in Sicily, found Ceres on 1 January 1801. Then he fell ill and lost it. A young German, Carl Friedrich Gauss, invented a new kind of sum to work out where it had gone, and it was found again at the end of the year.'],
      ['The bright spots', 'When the American spacecraft Dawn came near Ceres in 2015, two bright lights seemed to shine from a dark crater. People joked about cities. They’re salt, left behind when salty water came up from below and dried into space. So there was water under the ground not long ago, and there may still be some.'],
    ],
    fits: 'For about 50 years Ceres was listed among the planets. Then so many other things turned up near it that they were all called asteroids, meaning “like stars”. Exactly the same happened to Pluto two centuries later. Ceres holds about a third of all the mass in the asteroid belt, and is the only thing in it big enough to be round.',
    know: ['It’s named after the Roman goddess of the harvest, and the word cereal comes from her too.'],
    visits: [['2015', 'Dawn goes into orbit, the first spacecraft to reach a dwarf planet']],
    known: [], size: 2.5, colour: '#bdbdbd', x: 153,
  },
  pluto: {
    order: 'Beyond Neptune', moons: '5 known', across: '1,477 miles, about two thirds as wide as our Moon', day: '6.4 Earth days', year: '248 Earth years', type: 'Dwarf planet', sun: '3.7 billion miles away, on average',
    text: 'Pluto is a small icy world at the edge of the solar system. When others like it were found, astronomers had to decide what a planet was, and in 2006 Pluto lost its place. It has a great pale plain in the shape of a heart.',
    stories: [
      ['Who found it and who named it', 'Clyde Tombaugh was a farmer’s son from Kansas who had built his own telescopes. The Lowell Observatory in Arizona hired him to look for a ninth planet, by comparing photographs of the sky taken a few nights apart. In February 1930 he saw a dot that had moved. In Oxford, Venetia Burney, aged 11, said at breakfast that Pluto would be a good name for somewhere so dark. Her grandfather passed it on, and she got five pounds.'],
      ['Why it stopped being a planet', 'From 1992 astronomers began to find other icy worlds beyond Neptune. In 2005 one of them, Eris, looked bigger than Pluto. Either there would soon be dozens of planets, or Pluto wasn’t one. In Prague in August 2006 they voted that a planet must have cleared its path of other things. Pluto hasn’t, and became a dwarf planet. Plenty of people are still cross about it.'],
      ['The plain shaped like a heart', 'New Horizons, an American spacecraft, flew past Pluto on 14 July 2015 after nine years on the way. Everyone had expected a dead ball full of craters. It found mountains of ice as high as the Alps, blue haze, and a smooth plain of frozen nitrogen shaped like half of a heart. The plain is young, so something under it is still moving.'],
    ],
    fits: 'Pluto was the ninth planet for 76 years. It’s now the best known of the dwarf planets, and one of thousands of icy bodies in the Kuiper Belt, beyond Neptune. Its biggest moon, Charon, is half as wide as Pluto itself, so the two go round each other like a pair of dancers, always showing the same face.',
    know: ['Pluto was the Roman god of the underworld.'],
    visits: [['2015', 'New Horizons flies past, after nine years on the way']],
    known: ['charon'], size: 3, colour: '#d8b99a', x: 354,
  },
  haumea: {
    order: 'Beyond Neptune', moons: '2 known', across: 'About 1,300 miles at its longest', day: 'About 4 hours', year: '284 Earth years', type: 'Dwarf planet', sun: '4 billion miles away, on average',
    text: 'Haumea is a dwarf planet beyond Neptune. It turns so fast that it has been pulled out into the shape of an egg. It was probably hit by something long ago, which set it spinning and knocked its moons off.',
    stories: [
      ['The argument over who found it', 'Mike Brown’s team in California spotted Haumea in 2004 and nicknamed it Santa, as it was just after Christmas. Before they had told anyone, a team in Spain led by José Luis Ortiz announced it, in July 2005. It then came out that someone in the Spanish institute had looked at the Californians’ telescope records on the web. The Spanish said that they’d found it in their own pictures. The official list names a place, in Spain, but no person.'],
      ['Why it’s shaped like an egg', 'Haumea turns once in about four hours, faster than anything else its size. That has stretched it until it’s about twice as long as it is thick. In 2017 it passed in front of a star, and the star blinked just before and just after, which gave away a thin ring. No one had ever seen a ring round something so far out.'],
    ],
    fits: 'Haumea is one of the four dwarf planets beyond Neptune, with Pluto, Makemake and Eris. A whole family of icy lumps travels on much the same path, bits thrown off in the crash that set it spinning. The finds of Haumea, Makemake and Eris within about a year of each other are what cost Pluto its place as a planet.',
    know: ['Haumea is the Hawaiian goddess of childbirth. Its moons, Hiʻiaka and Namaka, are named after her daughters.'],
    visits: [], known: [], size: 2.5, colour: '#e8e8e8', x: 364,
  },
  makemake: {
    order: 'Beyond Neptune', moons: '1 known', across: 'About 890 miles', day: 'About 23 hours', year: '306 Earth years', type: 'Dwarf planet', sun: '4.2 billion miles away, on average',
    text: 'Makemake is a dwarf planet beyond Neptune: a reddish, icy world, and one of the brightest things out there after Pluto. It’s so cold that methane is frozen on the ground.',
    stories: [
      ['How it got its name', 'Mike Brown, an American astronomer, and his team found Makemake on 31 March 2005, just after Easter, and called it Easterbunny until it could have a proper name. The rule is that such worlds are named after gods of creation. Brown chose Makemake, who made people in the stories of Easter Island, so that the link with Easter would stay.'],
      ['Its dark little moon', 'For ten years Makemake seemed to be alone. Then the Hubble Space Telescope found a small moon beside it in pictures taken in 2015. Makemake is as bright as fresh snow and the moon is as dark as coal, which is why nobody had noticed it. It’s about 100 miles across, and still has only a number and a nickname, MK2.'],
    ],
    fits: 'Makemake is a little smaller than Pluto and a little further out, in the same belt of icy worlds beyond Neptune. It’s bright enough that Clyde Tombaugh, who found Pluto in 1930, might have caught it too, but it was then in front of the crowded stars of the Milky Way. It became a dwarf planet in 2008, two years after Pluto and Eris.',
    visits: [], known: [], size: 2.5, colour: '#c98f6b', x: 374,
  },
  eris: {
    order: 'Beyond Neptune', moons: '1 known', across: 'About 1,445 miles, a little smaller than Pluto', day: 'About 16 Earth days', year: '559 Earth years', type: 'Dwarf planet', sun: '6.3 billion miles away, on average',
    text: 'Eris is a dwarf planet far beyond Pluto, and heavier than it. It was thought at first to be bigger too. If Pluto was a planet then Eris had to be one as well, so astronomers changed the rules, and both became dwarf planets.',
    stories: [
      ['How it cost Pluto its place', 'Mike Brown and his team in California found Eris in January 2005, in pictures taken more than a year before. NASA called it the tenth planet. Brown’s daughter was born that same month. Astronomers now had to say what a planet was, and in August 2006 they voted for a rule that shut out both Eris and Pluto. Brown wrote a book about it called How I Killed Pluto and Why It Had It Coming.'],
      ['Named after the goddess of quarrels', 'Its first nickname was Xena, after the warrior princess on television. The real name fitted even better. Eris was the Greek goddess of quarrels. She wasn’t asked to a wedding, so she threw in a golden apple marked “for the fairest”. Three goddesses fought over it, and that led to the Trojan War. Eris’s moon is called Dysnomia, after her daughter, the spirit of lawlessness.'],
    ],
    fits: 'Eris is the furthest of the five dwarf planets, and takes 559 years to go round the Sun. At its furthest it’s about three times as far away as Pluto usually is. When New Horizons measured Pluto in 2015, Pluto turned out to be the wider of the two after all, by a few miles, but Eris still has more in it.',
    know: ['It’s covered in white frost, and is one of the shiniest things in the solar system.'],
    visits: [], known: [], size: 3, colour: '#f1f1f1', x: 384,
  },
};
