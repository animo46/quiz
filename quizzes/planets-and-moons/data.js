// The solar system: the eight planets in order from the Sun, the five dwarf planets the International
// Astronomical Union recognises, and the moons most worth knowing, each planet's from the inside out.
//
// An entry: item(name, clue, a second fact, other accepted spellings).
import { item } from '../../js/shared/clues.js';

export const PAGES = [
  {
    id: 'planets', title: 'The planets', years: 'From the Sun outwards', colour: 'yellow',
    about: 'Eight of them, four rocky and four giant.',
    entries: [
      item('Mercury', 'The smallest, with a year of just 88 days', 'No moons'),
      item('Venus', 'The hottest, under thick clouds of sulphuric acid', 'Spins backwards, and slower than it orbits'),
      item('Earth', 'The only one known to have life', 'One moon', ['The Earth', 'Terra']),
      item('Mars', 'Red with rust, and home to the tallest known volcano', 'Two small moons'),
      item('Jupiter', 'The biggest, with a storm wider than our whole world', 'The Great Red Spot'),
      item('Saturn', 'Famous for its rings, and light enough to float on water', 'More known moons than any other'),
      item('Uranus', 'Tipped over so far that it rolls round the Sun on its side', 'Found by William Herschel in 1781'),
      item('Neptune', 'Found in 1846 by working out where it had to be', 'The strongest winds in the solar system'),
    ],
  },
  {
    id: 'dwarf-planets', title: 'The dwarf planets', years: 'From the Sun outwards', colour: 'slate',
    about: 'Round, but not big enough to have cleared their own path.',
    entries: [
      item('Ceres', 'The biggest thing in the asteroid belt', 'Named after the Roman goddess of crops'),
      item('Pluto', 'Counted as the ninth planet until 2006', 'Visited by New Horizons in 2015'),
      item('Haumea', 'Spins so fast that it’s stretched into an egg shape', 'Named after a Hawaiian goddess'),
      item('Makemake', 'Found just after Easter 2005', 'Named after the creator god of Rapa Nui'),
      item('Eris', 'Its discovery in 2005 cost a planet its place', 'Named after the Greek goddess of strife'),
    ],
  },
  {
    id: 'near-moons', title: 'Moons of Earth and Mars', years: '3 moons', colour: 'red',
    entries: [
      item('The Moon', 'Twelve people have walked on it', 'Orbits Earth', ['Moon', 'Luna']),
      item('Phobos', 'Named after Greek fear, and slowly falling towards its planet', 'Orbits Mars'),
      item('Deimos', 'Named after Greek terror; the smaller of its pair', 'Orbits Mars'),
    ],
  },
  {
    id: 'jupiter-moons', title: 'Moons of Jupiter', years: 'The four Galileo saw', colour: 'orange',
    entries: [
      item('Io', 'More volcanoes erupting than anywhere else', 'The closest in of the four'),
      item('Europa', 'A smooth shell of ice, probably with an ocean beneath', 'The smallest of the four'),
      item('Ganymede', 'The biggest moon of all, bigger than a planet', 'Named after Zeus’s cupbearer'),
      item('Callisto', 'Covered in more craters than anywhere known', 'The furthest out of the four', ['Kallisto']),
    ],
  },
  {
    id: 'saturn-moons', title: 'Moons of Saturn', years: '7 moons', colour: 'sand',
    entries: [
      item('Mimas', 'One huge crater makes it look like the Death Star', 'The closest in of these seven'),
      item('Enceladus', 'Sprays jets of water from cracks near its south pole', 'One of the whitest things in the solar system'),
      item('Tethys', 'A canyon runs three quarters of the way round it', 'Named after the wife of Oceanus'),
      item('Dione', 'Bright ice cliffs streak one side of it', 'Named after the mother, in Homer, of Aphrodite'),
      item('Rhea', 'Saturn’s second biggest moon', 'Named after the mother of Zeus'),
      item('Titan', 'Thick orange air, with lakes of liquid methane', 'The Huygens probe landed there in 2005'),
      item('Iapetus', 'One side as black as coal, the other as white as snow', 'A ridge runs round its middle', ['Japetus']),
    ],
  },
  {
    id: 'outer-moons', title: 'Moons of Uranus, Neptune and Pluto', years: '7 moons', colour: 'teal',
    about: 'Most of Uranus’s moons are named after Shakespeare’s characters.',
    entries: [
      item('Miranda', 'A patchwork surface, with a cliff about 20 km high', 'Orbits Uranus; named from The Tempest'),
      item('Ariel', 'The brightest of its planet’s moons', 'Orbits Uranus; shares its name with a mermaid'),
      item('Umbriel', 'The darkest of its planet’s big moons', 'Orbits Uranus; named from a poem by Alexander Pope'),
      item('Titania', 'The biggest of its planet’s moons', 'Orbits Uranus; named after the queen of the fairies'),
      item('Oberon', 'The furthest out of its planet’s big moons', 'Orbits Uranus; named after the king of the fairies'),
      item('Triton', 'The only big moon that goes round its planet backwards', 'Orbits Neptune'),
      item('Charon', 'Half as wide as the world it circles', 'Orbits Pluto; named after the ferryman of the dead'),
    ],
  },
];
