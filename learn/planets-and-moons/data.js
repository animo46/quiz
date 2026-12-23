// The Planets and Moons learning page: what to say about each planet and dwarf planet in the quiz
// (quizzes/planets-and-moons/data.js), by its id. Their moons in the quiz are listed on their page.
//
//   order    where it comes, under the name
//   moons    how many are known. New ones are found all the time: these are Wikipedia's numbers in December 2026
//   across, day, year, type, sun    the key facts. `day` is how long it takes to spin round once
//   text     a short summary, in our own words
//   know     a few facts worth knowing
//   visits   spacecraft that have been: [year, what]
//   known    the quiz's moons that go round it, by id
//
//   size, colour, x    how it's drawn on the line of planets: its radius, its colour and how far along (0 to 390)
//
// After a change: npm run check-learn

export const WORLDS = {
  mercury: {
    order: 'First from the Sun', moons: 'None', across: '3,032 miles, not much bigger than our Moon', day: '59 Earth days', year: '88 Earth days', type: 'Rocky planet', sun: '36 million miles away',
    text: 'The smallest planet, and the closest to the Sun. With almost no air to hold the heat, it swings from about 430°C in the day to –180°C at night. It looks a lot like the Moon, grey and full of craters.',
    know: ['It’s named after the Roman messenger of the gods, because it moves so fast across the sky.', 'There’s ice in craters at its poles that never see the Sun.', 'It isn’t the hottest planet. Venus is.'],
    visits: [['1974', 'Mariner 10 flies past'], ['2011', 'Messenger goes into orbit, and crashes on purpose in 2015']],
    known: [], size: 4, colour: '#a59c94', x: 62,
  },
  venus: {
    order: 'Second from the Sun', moons: 'None', across: '7,521 miles, nearly as wide as Earth', day: '243 Earth days', year: '225 Earth days', type: 'Rocky planet', sun: '67 million miles away',
    text: 'Almost the same size as Earth, but with crushing air made of carbon dioxide, which traps the heat like a blanket. The surface is about 465°C, hot enough to melt lead.',
    know: ['It’s the brightest thing in the night sky after the Moon, seen near sunset or sunrise.', 'It takes longer to spin once than to go round the Sun.', 'It’s the only planet named after a goddess.'],
    visits: [['1970', 'Venera 7, from the Soviet Union, makes the first soft landing on another planet'], ['1975', 'Venera 9 sends back the first picture from the ground'], ['1990', 'Magellan begins mapping it by radar, through the clouds']],
    known: [], size: 7, colour: '#e6c27a', x: 84,
  },
  earth: {
    order: 'Third from the Sun', moons: '1', across: '7,918 miles', day: '23 hours 56 minutes', year: '365¼ days', type: 'Rocky planet', sun: '93 million miles away',
    text: 'The only place we know of with life, and the only planet with seas of water on its surface, which cover about 71% of it. It’s the biggest of the four rocky planets.',
    know: ['Light from the Sun takes just over eight minutes to get here.', 'The seasons happen because it leans over by about 23 degrees, not because it gets closer to the Sun.', 'It’s about 4.5 billion years old.'],
    visits: [['1957', 'Sputnik 1 is the first satellite in orbit'], ['1961', 'Yuri Gagarin is the first person in space'], ['1969', 'Apollo 11 lands the first people on the Moon']],
    known: ['the-moon'], size: 7.5, colour: '#3f8fd2', x: 110,
  },
  mars: {
    order: 'Fourth from the Sun', moons: '2', across: '4,212 miles, about half as wide as Earth', day: '24 hours 37 minutes', year: '687 Earth days', type: 'Rocky planet', sun: '142 million miles away',
    text: 'The red planet, cold and dry, with thin air and giant dust storms. Water once ran over it, and left river valleys and lake beds behind. It’s the planet we know best after our own.',
    know: ['Olympus Mons is more than twice as high as Everest.', 'The Valles Marineris canyon would stretch across the United States.', 'It’s named after the Roman god of war, for its colour.'],
    visits: [['1965', 'Mariner 4 takes the first close-up pictures'], ['1976', 'Viking 1 lands and looks for life'], ['2012', 'The Curiosity rover lands'], ['2021', 'The Perseverance rover lands, with a small helicopter, Ingenuity']],
    known: ['phobos', 'deimos'], size: 5, colour: '#d0603b', x: 136,
  },
  jupiter: {
    order: 'Fifth from the Sun', moons: '115 known', across: '86,900 miles, eleven times as wide as Earth', day: 'Under 10 hours, the shortest of any planet', year: '11.9 Earth years', type: 'Gas giant', sun: '484 million miles away',
    text: 'The biggest planet, with more than twice the mass of all the others put together. It’s a ball of hydrogen and helium with no solid ground to stand on. Its stripes are bands of cloud, blown along by fierce winds.',
    know: ['The Great Red Spot is a storm that has been going for at least 190 years.', 'Galileo saw its four biggest moons in 1610, which helped to show that not everything goes round the Earth.', 'It has faint rings too.'],
    visits: [['1973', 'Pioneer 10 flies past'], ['1979', 'Voyager 1 and 2 fly past, and see volcanoes on Io'], ['1995', 'The Galileo probe drops into its clouds'], ['2016', 'Juno goes into orbit']],
    known: ['io', 'europa', 'ganymede', 'callisto'], size: 24, colour: '#d9a878', x: 180,
  },
  saturn: {
    order: 'Sixth from the Sun', moons: '293 known, more than all the other planets together', across: '72,400 miles, nine times as wide as Earth', day: 'About 10 hours 40 minutes', year: '29 Earth years', type: 'Gas giant', sun: '890 million miles away',
    text: 'A giant ball of hydrogen and helium with bright rings of ice and rock. Although it is the second-biggest planet, it is so light for its size that it would float on water.',
    know: ['The main rings are about 170,000 miles across and, in most places, only tens of metres thick.', 'There’s a storm at its north pole in the shape of a hexagon.', 'It’s the furthest planet that’s easy to see without a telescope. Saturday is named after it.'],
    visits: [['1979', 'Pioneer 11 flies past'], ['1980', 'Voyager 1 flies past, then Voyager 2 the next year'], ['2004', 'Cassini arrives and stays for 13 years'], ['2005', 'The Huygens probe lands on Titan']],
    known: ['mimas', 'enceladus', 'tethys', 'dione', 'rhea', 'titan', 'iapetus'], size: 20, colour: '#e3c98d', x: 242,
  },
  uranus: {
    order: 'Seventh from the Sun', moons: '29 known', across: '31,500 miles, four times as wide as Earth', day: '17 hours 14 minutes', year: '84 Earth years', type: 'Ice giant', sun: '1.8 billion miles away',
    text: 'A pale blue-green planet of icy slush under a thick, freezing atmosphere. It lies on its side, perhaps because something huge crashed into it, so each pole has about 42 years of light and then 42 of dark.',
    know: ['It was the first planet to be found with a telescope. Herschel wanted to name it after George III.', 'It’s the only planet with a Greek god’s name rather than a Roman one.', 'It has 13 known rings.'],
    visits: [['1986', 'Voyager 2 flies past, still the only visit']],
    known: ['miranda', 'ariel', 'umbriel', 'titania', 'oberon'], size: 13, colour: '#9ad7de', x: 297,
  },
  neptune: {
    order: 'Eighth from the Sun', moons: '16 known', across: '30,600 miles, almost four times as wide as Earth', day: 'About 16 hours', year: '165 Earth years', type: 'Ice giant', sun: '2.8 billion miles away',
    text: 'The furthest planet from the Sun, cold, dark and stormy. Astronomers saw that something was pulling Uranus off course, worked out where it must be, and found it in one night.',
    know: ['Winds there blow at more than 1,200 miles an hour.', 'It finished its first trip round the Sun since it was discovered in 2011.', 'It can’t be seen without a telescope or binoculars. It’s named after the Roman god of the sea.'],
    visits: [['1989', 'Voyager 2 flies past, still the only visit']],
    known: ['triton'], size: 12.5, colour: '#4a6fe0', x: 337,
  },
  ceres: {
    order: 'Between Mars and Jupiter', moons: 'None', across: 'About 590 miles', day: 'About 9 hours', year: '4.6 Earth years', type: 'Dwarf planet', sun: '257 million miles away',
    text: 'The biggest thing in the asteroid belt, and the only dwarf planet in the inner solar system. It was called a planet when it was found in 1801, then an asteroid, and has been a dwarf planet since 2006.',
    know: ['It holds about a third of all the mass in the asteroid belt.', 'Bright spots in one of its craters are salt, left by salty water.', 'The word cereal comes from the same goddess.'],
    visits: [['2015', 'Dawn goes into orbit, the first spacecraft to reach a dwarf planet']],
    known: [], size: 2.5, colour: '#bdbdbd', x: 153,
  },
  pluto: {
    order: 'Beyond Neptune', moons: '5 known', across: '1,477 miles, about two thirds as wide as our Moon', day: '6.4 Earth days', year: '248 Earth years', type: 'Dwarf planet', sun: '3.7 billion miles away, on average',
    text: 'A small icy world at the edge of the solar system. When others like it were found, astronomers had to decide what a planet was, and in 2006 Pluto lost its place. It has a great pale plain in the shape of a heart.',
    know: ['Clyde Tombaugh found it in 1930. An 11-year-old girl in Oxford, Venetia Burney, suggested the name.', 'For 20 years of each trip round the Sun it’s closer than Neptune, as it was from 1979 to 1999.', 'Pluto was the Roman god of the underworld.'],
    visits: [['2015', 'New Horizons flies past, after nine years on the way']],
    known: ['charon'], size: 3, colour: '#d8b99a', x: 354,
  },
  haumea: {
    order: 'Beyond Neptune', moons: '2 known', across: 'About 1,300 miles at its longest', day: 'About 4 hours', year: '284 Earth years', type: 'Dwarf planet', sun: '4 billion miles away, on average',
    text: 'It turns so fast that it has been pulled out into the shape of an egg. It was probably hit by something long ago, which set it spinning and knocked its moons off.',
    know: ['It has a ring, the first found round anything beyond Neptune.', 'Its moons, Hiʻiaka and Namaka, are named after the goddess’s daughters.', 'Two teams, in California and Spain, both claim to have found it.'],
    visits: [], known: [], size: 2.5, colour: '#e8e8e8', x: 364,
  },
  makemake: {
    order: 'Beyond Neptune', moons: '1 known', across: 'About 890 miles', day: 'About 23 hours', year: '306 Earth years', type: 'Dwarf planet', sun: '4.2 billion miles away, on average',
    text: 'A reddish, icy world, and one of the brightest things beyond Neptune after Pluto. It’s so cold there that methane is frozen on the ground.',
    know: ['Because of when it was found, its first nickname was “Easterbunny”. Its real name keeps the link, from Easter Island.', 'Say it “MAH-kay MAH-kay”.'],
    visits: [], known: [], size: 2.5, colour: '#c98f6b', x: 374,
  },
  eris: {
    order: 'Beyond Neptune', moons: '1 known', across: 'About 1,445 miles, a little smaller than Pluto', day: 'About 16 Earth days', year: '559 Earth years', type: 'Dwarf planet', sun: '6.3 billion miles away, on average',
    text: 'It’s heavier than Pluto, and was thought at first to be bigger. If Pluto was a planet then Eris had to be one too, so astronomers changed the rules, and both became dwarf planets.',
    know: ['Its nickname at first was Xena, after the television warrior princess.', 'In myth, Eris threw the golden apple that led to the Trojan War.', 'Its moon is called Dysnomia, after her daughter, the spirit of lawlessness.'],
    visits: [], known: [], size: 3, colour: '#f1f1f1', x: 384,
  },
};
