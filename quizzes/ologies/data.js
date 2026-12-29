// Ologies: the names of fields of study, from what each one studies. Most are built from a Greek word and -logy,
// from logos, "word" or "account". British and American spellings both work.
//
// An entry: ology(name, what it studies, the Greek or Latin it comes from, other accepted answers). The person who
// studies it (ornithologist) is accepted too.
import { item } from '../../js/shared/clues.js';

const ology = (name, clue, sub, forms = []) =>
  item(name, clue, sub, [name, ...forms, ...[name, ...forms].map(f => f.replace(/y$/, 'ist'))]);

export const PAGES = [
  {
    id: 'living', title: 'Animals and plants', years: '12 subjects', colour: 'green',
    entries: [
      ology('Ornithology', 'Birds', 'From the Greek ornis, bird'),
      ology('Entomology', 'Insects', 'From the Greek entomon, cut into pieces, for their segmented bodies'),
      ology('Ichthyology', 'Fish', 'From the Greek ikhthus'),
      ology('Herpetology', 'Reptiles and amphibians', 'From the Greek herpeton, a creeping thing'),
      ology('Arachnology', 'Spiders and scorpions', 'Named after Arachne, turned into a spider by Athena'),
      ology('Mycology', 'Fungi', 'From the Greek mukēs, mushroom'),
      ology('Malacology', 'Molluscs', 'From the Greek malakos, soft'),
      ology('Cetology', 'Whales, dolphins and porpoises', 'From the Greek kētos, sea monster'),
      ology('Dendrology', 'Trees', 'From the Greek dendron'),
      ology('Lepidopterology', 'Butterflies and moths', 'From the Greek for scale wing'),
      ology('Myrmecology', 'Ants', 'From the Greek murmēx'),
      ology('Primatology', 'Monkeys and apes', 'From the Latin for first, as they were thought the highest animals'),
    ],
  },
  {
    id: 'body', title: 'The body', years: '10 subjects', colour: 'red',
    entries: [
      ology('Cardiology', 'The heart', 'From the Greek kardia'),
      ology('Dermatology', 'The skin', 'From the Greek derma'),
      ology('Neurology', 'The brain and nerves', 'From the Greek neuron, a sinew'),
      ology('Oncology', 'Cancer', 'From the Greek onkos, a mass or lump'),
      ology('Haematology', 'The blood', 'From the Greek haima', ['Hematology']),
      ology('Ophthalmology', 'The eyes', 'From the Greek ophthalmos', ['Opthalmology']),
      ology('Gerontology', 'Old age', 'From the Greek gerōn, an old man'),
      ology('Nephrology', 'The kidneys', 'From the Greek nephros'),
      ology('Toxicology', 'Poisons', 'From the Greek toxon, a bow, as arrows were poisoned'),
      ology('Endocrinology', 'Hormones and the glands that make them', 'From the Greek for to separate within'),
    ],
  },
  {
    id: 'earth', title: 'The Earth and the sky', years: '10 subjects', colour: 'blue',
    entries: [
      ology('Seismology', 'Earthquakes', 'From the Greek seismos, a shaking'),
      ology('Volcanology', 'Volcanoes', 'Named, like them, after Vulcan, the Roman god of fire', ['Vulcanology']),
      ology('Meteorology', 'Weather', 'From the Greek meteōros, high in the air'),
      ology('Glaciology', 'Ice and glaciers', 'From the Latin glacies, ice'),
      ology('Speleology', 'Caves', 'From the Greek spēlaion', ['Spelaeology']),
      ology('Palaeontology', 'Fossils and ancient life', 'From the Greek palaios, old, and onta, beings', ['Paleontology']),
      ology('Petrology', 'Rocks', 'From the Greek petra'),
      ology('Limnology', 'Lakes and rivers', 'From the Greek limnē, a pool'),
      ology('Hydrology', 'Water on and under the land', 'From the Greek hudōr'),
      ology('Cosmology', 'The universe as a whole', 'From the Greek kosmos, order'),
    ],
  },
  {
    id: 'people', title: 'People and pastimes', years: '12 subjects', colour: 'lilac',
    entries: [
      ology('Anthropology', 'Humankind and its cultures', 'From the Greek anthrōpos'),
      ology('Archaeology', 'The human past, from what’s dug up', 'From the Greek arkhaios, ancient', ['Archeology']),
      ology('Egyptology', 'Ancient Egypt', 'Champollion’s reading of hieroglyphs in 1822 helped start it'),
      ology('Theology', 'God and religious belief', 'From the Greek theos', ['Theologian']),
      ology('Criminology', 'Crime and criminals', 'From the Latin crimen'),
      ology('Etymology', 'Where words come from', 'From the Greek etumon, the true sense'),
      ology('Genealogy', 'Family history', 'From the Greek genea, generation'),
      ology('Graphology', 'Handwriting, as a key to character', 'From the Greek graphē, writing'),
      ology('Campanology', 'Bell-ringing', 'From the Latin campana, bell'),
      ology('Vexillology', 'Flags', 'From the Latin vexillum, a banner'),
      ology('Horology', 'Clocks and the measuring of time', 'From the Greek hōra, hour'),
      ology('Oenology', 'Wine', 'From the Greek oinos', ['Enology']),
    ],
  },
];
