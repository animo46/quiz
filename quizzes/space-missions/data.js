// Space missions: spacecraft, space stations and flights, in launch order within each part. Numbers must be
// right (Apollo 11, not Apollo 12); the number can be left off only for the first Sputnik.
//
// An entry: item(name, clue, when, other accepted answers).
import { item } from '../../js/shared/clues.js';

export const PAGES = [
  {
    id: 'first-steps', title: 'First steps', years: '1957 to 1965', colour: 'red',
    entries: [
      item('Sputnik 1', 'The first satellite, a beeping metal ball', 'Soviet Union, 1957', ['Sputnik']),
      item('Sputnik 2', 'Carried Laika the dog', 'Soviet Union, 1957'),
      item('Luna 2', 'The first thing from Earth to hit the Moon', 'Soviet Union, 1959', ['Lunik 2']),
      item('Vostok 1', 'Yuri Gagarin, the first person in space', 'Soviet Union, 1961'),
      item('Friendship 7', 'John Glenn, the first American in orbit', 'United States, 1962', ['Mercury-Atlas 6']),
      item('Vostok 6', 'Valentina Tereshkova, the first woman in space', 'Soviet Union, 1963'),
      item('Voskhod 2', 'The first spacewalk, by Alexei Leonov', 'Soviet Union, 1965'),
    ],
  },
  {
    id: 'moon', title: 'To the Moon', years: '1966 to 2026', colour: 'slate',
    entries: [
      item('Luna 9', 'The first soft landing there, and the first pictures from the ground', 'Soviet Union, 1966'),
      item('Apollo 8', 'The first people to go round it, who took Earthrise', 'United States, December 1968'),
      item('Apollo 11', 'One small step', 'United States, July 1969'),
      item('Apollo 13', '“Houston, we’ve had a problem”', 'United States, April 1970'),
      item('Apollo 17', 'The last people to walk there so far', 'United States, December 1972'),
      item('Chang’e 4', 'The first landing on the far side', 'China, landed January 2019', ['Change 4', 'Chang e 4']),
      item('Chandrayaan-3', 'The first landing near the south pole', 'India, landed August 2023', ['Chandrayaan 3']),
      item('Artemis II', 'The first people to go round it for more than 50 years', 'United States and Canada, April 2026', ['Artemis 2', 'Artemis two']),
    ],
  },
  {
    id: 'stations', title: 'Living and working in orbit', years: '1971 to present day', colour: 'teal',
    entries: [
      item('Salyut 1', 'The first space station', 'Soviet Union, 1971', ['Salyut']),
      item('Skylab', 'America’s first space station, which fell on Australia', 'United States, launched 1973'),
      item('Apollo–Soyuz', 'A handshake in orbit between two rival crews', 'United States and Soviet Union, 1975', ['Apollo Soyuz', 'Soyuz-Apollo', 'Apollo-Soyuz Test Project', 'ASTP', 'Soyuz 19']),
      item('Columbia', 'The first space shuttle to go into space', 'United States, first flight 1981', ['Space Shuttle Columbia', 'STS-1']),
      item('Mir', 'Its name means peace; a cosmonaut spent 14 months on board', 'Soviet Union, then Russia, 1986 to 2001'),
      item('International Space Station', 'Lived in without a break since November 2000', 'Fifteen countries, first part launched 1998', ['ISS', 'The ISS', 'The Space Station']),
      item('Tiangong', 'Its name means heavenly palace', 'China, first part launched 2021', ['Tiangong space station', 'Chinese space station', 'Tianhe']),
    ],
  },
  {
    id: 'telescopes', title: 'Telescopes', years: '1990 to 2021', colour: 'lilac',
    entries: [
      item('Hubble Space Telescope', 'Sent up with a faulty mirror, and fixed by astronauts', 'Launched 1990', ['Hubble', 'Hubble telescope', 'HST']),
      item('Kepler', 'Found more than 2,700 planets around other stars', 'Launched 2009', ['Kepler space telescope', 'Kepler telescope']),
      item('Gaia', 'Mapped nearly two billion stars', 'Launched 2013', ['Gaia spacecraft', 'Gaia telescope']),
      item('James Webb Space Telescope', 'A gold-coated mirror and a sunshield the size of a tennis court', 'Launched 25 December 2021', ['James Webb', 'Webb', 'JWST', 'James Webb telescope', 'Webb telescope', 'Webb Space Telescope']),
    ],
  },
  {
    id: 'mars', title: 'On Mars', years: '1976 to 2024', colour: 'orange',
    entries: [
      item('Viking 1', 'The first to land and carry on working', 'Landed 1976', ['Viking']),
      item('Sojourner', 'The first rover there, the size of a microwave oven', 'Landed 1997', ['Mars Pathfinder', 'Pathfinder', 'Sojourner rover']),
      item('Opportunity', 'A rover meant to last 90 days that kept going for 14 years', 'Landed 2004', ['Oppy', 'Opportunity rover', 'Mars Exploration Rover B']),
      item('Curiosity', 'A car-sized rover lowered on ropes from a hovering crane', 'Landed 2012', ['Curiosity rover', 'Mars Science Laboratory']),
      item('Perseverance', 'A rover collecting rocks to bring home one day', 'Landed 2021', ['Percy', 'Perseverance rover', 'Mars 2020']),
      item('Ingenuity', 'The first helicopter to fly on another planet', 'Flew from 2021 to 2024', ['Ingenuity helicopter', 'Ginny']),
    ],
  },
  {
    id: 'explorers', title: 'Across the solar system', years: '1970 to 2022', colour: 'yellow',
    entries: [
      item('Venera 7', 'The first to send back a signal from the surface of Venus', 'Landed 1970'),
      item('Pioneer 10', 'The first past Jupiter, carrying a plaque with a man and a woman', 'Launched 1972'),
      item('Voyager 2', 'The only visitor to Uranus and Neptune', 'Launched August 1977'),
      item('Voyager 1', 'The furthest thing people have ever sent into space', 'Launched September 1977'),
      item('Galileo', 'The first to orbit Jupiter', 'Arrived 1995', ['Galileo probe', 'Galileo spacecraft']),
      item('Cassini–Huygens', 'Orbited Saturn for 13 years and landed on Titan', 'Arrived 2004', ['Cassini', 'Huygens', 'Cassini Huygens', 'Cassini probe']),
      item('Rosetta', 'The first to orbit a comet, and drop a lander on it', 'Europe, arrived 2014', ['Philae', 'Rosetta probe']),
      item('New Horizons', 'The first past Pluto', 'Flew past in 2015'),
      item('Juno', 'Orbits Jupiter over its poles, and is named after his wife', 'Arrived 2016', ['Juno probe']),
      item('Parker Solar Probe', 'The fastest ever, and the first to fly through the Sun’s atmosphere', 'Launched 2018', ['Parker', 'Parker probe']),
      item('OSIRIS-REx', 'Brought back a sample from the asteroid Bennu', 'Samples landed in 2023', ['Osiris Rex', 'Osiris']),
      item('DART', 'Crashed into an asteroid on purpose, to nudge it', 'Hit in September 2022', ['Double Asteroid Redirection Test']),
    ],
  },
];
