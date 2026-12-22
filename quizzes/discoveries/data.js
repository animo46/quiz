// Great discoveries in science, in the order they were made within each part. Each is named from what happened;
// the line underneath has who and when. Dates are the year it was announced or first seen.
//
// An entry: item(name, clue, who and when, other accepted answers).
import { item } from '../../js/shared/clues.js';

export const PAGES = [
  {
    id: 'universe', title: 'Forces and the universe', years: '1543 to 2016', colour: 'blue',
    entries: [
      item('The Earth goes round the Sun', 'Our world isn’t at the centre of everything after all', 'Nicolaus Copernicus, 1543', ['Heliocentrism', 'Heliocentric model', 'Heliocentric theory', 'The Earth orbits the Sun', 'Earth goes around the Sun', 'Earth moves around the Sun', 'Earth revolves around the Sun', 'The Sun is at the centre', 'Sun at the centre of the solar system', 'Heliocentric solar system']),
      item('Moons of Jupiter', 'Four new worlds, seen through a home-made telescope', 'Galileo Galilei, 1610', ['Jupiter’s moons', 'Galilean moons', 'The moons of Jupiter', 'Jupiter’s four largest moons']),
      item('Gravity', 'What makes an apple fall also holds the Moon in its orbit', 'Isaac Newton, 1687', ['Universal gravitation', 'Gravitation', 'Law of gravity', 'Laws of gravity', 'Theory of gravity']),
      item('Infrared', 'A thermometer placed beyond the red end of a rainbow warmed up the most', 'William Herschel, 1800', ['Infra-red', 'Infrared light', 'Infrared radiation', 'Infrared rays']),
      item('Electromagnetic induction', 'A moving magnet makes a current flow in a coil, as in every power station', 'Michael Faraday, 1831', ['Induction', 'Electric generator', 'Generator', 'Electromagnetism', 'Magnetic induction']),
      item('X-rays', 'His wife’s hand, with every bone showing and her ring', 'Wilhelm Röntgen, 1895', ['X-ray', 'Röntgen rays']),
      item('Radioactivity', 'Uranium left in a drawer fogged a photographic plate', 'Henri Becquerel, 1896', ['Radiation', 'Radioactive decay', 'Nuclear radiation']),
      item('Electron', 'The first known piece of an atom', 'J. J. Thomson, 1897', ['Electrons', 'The electron']),
      item('Relativity', 'Time runs slower for the traveller, and light bends round the Sun', 'Albert Einstein, 1905 and 1915', ['Special relativity', 'General relativity', 'Theory of relativity', 'Special theory of relativity', 'General theory of relativity']),
      item('Atomic nucleus', 'Particles fired at gold foil sometimes bounced straight back', 'Ernest Rutherford, 1911', ['Nucleus', 'Nucleus of the atom', 'The nucleus', 'Nuclei']),
      item('Superconductivity', 'Mercury, cooled almost to absolute zero, lost all its electrical resistance', 'Heike Kamerlingh Onnes, 1911', ['Superconductors', 'Superconductor', 'Superconduction']),
      item('Expanding universe', 'The further away a galaxy is, the faster it’s leaving', 'Edwin Hubble, 1929', ['Expansion of the universe', 'The universe is expanding', 'Universe expanding', 'Hubble’s law']),
      item('Neutron', 'A particle in the heart of the atom with no charge', 'James Chadwick, 1932', ['Neutrons', 'The neutron']),
      item('Nuclear fission', 'Hit with a tiny particle, a uranium atom splits in two', 'Otto Hahn, Fritz Strassmann, Lise Meitner and Otto Frisch, 1938', ['Fission', 'Splitting the atom', 'Atomic fission']),
      item('Cosmic microwave background', 'A hiss from the whole sky, first blamed on pigeon droppings', 'Arno Penzias and Robert Wilson, 1965', ['CMB', 'Cosmic background radiation', 'Cosmic microwave background radiation', 'Background radiation', 'CMBR', 'Echo of the Big Bang']),
      item('Pulsars', 'A radio signal so regular it was nicknamed Little Green Men', 'Jocelyn Bell Burnell, 1967', ['Pulsar', 'Neutron stars', 'Neutron star']),
      item('Planets around other stars', 'The first one found circling a star like ours was as big as Jupiter', 'Michel Mayor and Didier Queloz, 1995', ['Exoplanets', 'Exoplanet', 'Extrasolar planets', 'Extrasolar planet', 'Planets orbiting other stars']),
      item('Higgs boson', 'Predicted in 1964, and found in a tunnel under the Swiss border', 'CERN, 2012', ['Higgs', 'Higgs particle', 'God particle', 'The Higgs']),
      item('Gravitational waves', 'Two black holes collided, and space itself shook by less than the width of a proton', 'LIGO, 2015, announced in 2016', ['Gravitational wave', 'Gravity waves', 'Ripples in space-time']),
    ],
  },
  {
    id: 'matter', title: 'Chemistry and the Earth', years: '1766 to 2004', colour: 'orange',
    entries: [
      item('Hydrogen', '“Inflammable air”, which burned to make water', 'Henry Cavendish, 1766'),
      item('Oxygen', 'A gas that made a candle blaze and a mouse live longer', 'Carl Wilhelm Scheele and Joseph Priestley, 1770s'),
      item('Periodic table', 'It left gaps for elements nobody had found yet', 'Dmitri Mendeleev, 1869', ['Periodic law', 'Table of elements', 'Periodic table of elements', 'Periodic table of the elements']),
      item('Radium', 'Tonnes of ore boiled down to a speck that glowed in the dark', 'Marie and Pierre Curie, 1898'),
      item('Continental drift', 'Africa and South America look as if they once fitted together', 'Alfred Wegener, 1912', ['Plate tectonics', 'Moving continents', 'Pangaea', 'Pangea', 'Tectonic plates', 'Continents move']),
      item('Hole in the ozone layer', 'Something missing above Antarctica, blamed on fridges and spray cans', 'British Antarctic Survey, 1985', ['Ozone hole', 'The ozone hole', 'Ozone layer hole', 'Ozone depletion', 'The hole in the ozone layer']),
      item('Graphene', 'Peeled off a pencil’s graphite with sticky tape, one atom thick', 'Andre Geim and Konstantin Novoselov, 2004'),
    ],
  },
  {
    id: 'life', title: 'Life and medicine', years: '1628 to 2012', colour: 'mint',
    entries: [
      item('Circulation of the blood', 'The heart is a pump, sending it round and round', 'William Harvey, 1628', ['Blood circulation', 'Circulation', 'Circulatory system', 'Blood circulates']),
      item('Cells', 'A slice of cork under a microscope looked like rows of monks’ rooms', 'Robert Hooke, 1665', ['Cell', 'The cell', 'Plant cells']),
      item('Bacteria', '“Little animals” in the plaque from his own teeth', 'Antonie van Leeuwenhoek, 1670s and 1680s', ['Microbes', 'Micro-organisms', 'Microorganisms', 'Bacterium', 'Microscopic life']),
      item('Cure for scurvy', 'Oranges and lemons, tried on twelve sick sailors', 'James Lind, 1747', ['Scurvy cure', 'Scurvy', 'Scurvy treatment', 'Treatment for scurvy', 'Citrus cures scurvy']),
      item('Vaccination', 'Milkmaids who’d had cowpox didn’t catch smallpox', 'Edward Jenner, 1796', ['Vaccine', 'Vaccines', 'Smallpox vaccine', 'Vaccinations', 'Smallpox vaccination']),
      item('Evolution', 'Finches’ beaks helped show how species change', 'Charles Darwin and Alfred Russel Wallace, 1858', ['Natural selection', 'Evolution by natural selection', 'Theory of evolution', 'Survival of the fittest']),
      item('Germ theory', 'Broth in a swan-necked flask never went off', 'Louis Pasteur, 1860s', ['Germs', 'Germ theory of disease', 'Germs cause disease']),
      item('Laws of inheritance', 'A friar counted wrinkled and smooth peas', 'Gregor Mendel, 1866', ['Genetics', 'Inheritance', 'Heredity', 'Mendelian inheritance', 'Genes', 'Genetic inheritance', 'Law of inheritance']),
      item('Blood groups', 'Why some transfusions saved people and others killed them', 'Karl Landsteiner, 1901', ['Blood types', 'Blood group', 'Blood type', 'ABO blood groups', 'ABO']),
      item('Insulin', 'A dog, then a dying 14-year-old boy, saved from diabetes', 'Frederick Banting and Charles Best, 1921'),
      item('Penicillin', 'Mould on a dish left out over the summer holiday', 'Alexander Fleming, 1928', ['Antibiotics', 'Antibiotic']),
      item('Structure of DNA', 'A double helix, worked out with help from Photo 51', 'Francis Crick, James Watson, Rosalind Franklin and Maurice Wilkins, 1953', ['DNA', 'DNA structure', 'DNA’s structure', 'The structure of DNA', 'Shape of DNA']),
      item('HIV', 'The virus behind AIDS', 'Françoise Barré-Sinoussi and Luc Montagnier, 1983', ['Human immunodeficiency virus']),
      item('CRISPR gene editing', 'Bacteria’s own scissors, used to cut and change living instructions', 'Emmanuelle Charpentier and Jennifer Doudna, 2012', ['CRISPR', 'Gene editing', 'Genome editing', 'CRISPR-Cas9', 'Genetic scissors']),
    ],
  },
];
