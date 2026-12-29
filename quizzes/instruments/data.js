// Instruments of the orchestra, section by section, in the order they're usually listed in a score. The clue says
// what it looks like or how it's played; the line underneath is something it's known for.
//
// An entry: item(name, clue, known for, other accepted answers).
import { item } from '../../js/shared/clues.js';

export const PAGES = [
  {
    id: 'woodwind', title: 'Woodwind', years: '9 instruments', colour: 'teal',
    entries: [
      item('Piccolo', 'Half the size of the flute, and an octave higher', 'The highest notes in the orchestra'),
      item('Flute', 'Held sideways, and played by blowing across a hole. It’s made of metal, but counts as woodwind', 'The bird in Peter and the Wolf', ['Concert flute', 'Transverse flute']),
      item('Oboe', 'A double reed and a narrow, cone-shaped wooden tube', 'It plays the note the orchestra tunes to; the duck in Peter and the Wolf'),
      item('Cor anglais', 'A larger, lower oboe with a bulb-shaped bell. It’s neither English nor a horn', 'The slow tune in Dvořák’s New World Symphony', ['English horn', 'Cor anglaise']),
      item('Clarinet', 'A single reed, and a tube the same width all the way down', 'The cat in Peter and the Wolf, and the swooping start of Rhapsody in Blue'),
      item('Bass clarinet', 'A long black body with a metal bell that turns up at the bottom, and a crook at the top', 'It plays an octave below the ordinary one'),
      item('Bassoon', 'A double reed on a curved metal pipe, and a wooden tube about eight feet long, folded in two', 'The grandfather in Peter and the Wolf', ['Fagott']),
      item('Contrabassoon', 'The lowest of the woodwind: about eighteen feet of tube, folded four times', 'The Beast, growling, in Ravel’s Mother Goose', ['Double bassoon', 'Contrafagotto']),
      item('Saxophone', 'A single reed on a brass body, invented in the 1840s by a Belgian instrument maker', 'A guest in the orchestra, as in Ravel’s Boléro', ['Sax', 'Alto saxophone', 'Tenor saxophone']),
    ],
  },
  {
    id: 'brass', title: 'Brass', years: '4 instruments', colour: 'yellow',
    entries: [
      item('French horn', 'A tube about twelve feet long, coiled in a circle. The player keeps a hand inside the bell', 'The wolf in Peter and the Wolf', ['Horn', 'Horns']),
      item('Trumpet', 'The highest of the usual brass, with three valves', 'Concertos by Haydn and Hummel', ['Trumpets']),
      item('Trombone', 'It changes note with a slide instead of valves', 'Beethoven brought it into the symphony, in the last movement of his Fifth', ['Trombones', 'Tenor trombone']),
      item('Tuba', 'The biggest and lowest of the brass, held upright with the bell pointing up', 'The bullock cart in Pictures at an Exhibition', ['Tubas']),
    ],
  },
  {
    id: 'percussion', title: 'Percussion', years: '11 instruments', colour: 'red',
    entries: [
      item('Timpani', 'Big copper bowls with skins that can be tuned, often with pedals', 'The guns in Peter and the Wolf', ['Kettledrums', 'Kettle drums', 'Kettledrum', 'Kettle drum', 'Timps', 'Timpano']),
      item('Snare drum', 'A drum with wires stretched across its bottom skin, which rattle', 'Keeps up the same rhythm all through Ravel’s Boléro', ['Side drum', 'Snare']),
      item('Bass drum', 'The biggest drum, often stood on its edge and hit with a soft beater', 'Its thuds in Verdi’s Requiem are the day of judgement', ['Gran cassa']),
      item('Cymbals', 'A pair of brass plates, crashed together', 'Struck just once in Dvořák’s New World Symphony, softly, in the last movement', ['Clash cymbals', 'Crash cymbals', 'Cymbal']),
      item('Triangle', 'A steel rod bent into three sides, hung from a loop and tapped with a metal beater', 'Liszt’s first piano concerto gave it a solo, and was teased for it'),
      item('Tam-tam', 'A large flat disc of bronze, hit with a soft beater. It has no definite note', 'Struck at the start of Rank Organisation films', ['Gong', 'Tam tam', 'Tamtam']),
      item('Tambourine', 'A small frame with a skin on one side and jingles around the edge', 'Shaken and struck in Spanish and gypsy dances', ['Tamborine']),
      item('Castanets', 'Two shells of hard wood, clicked together', 'Carmen’s dance for Don José', ['Castanet']),
      item('Xylophone', 'Wooden bars hit with hard beaters', 'The rattling bones in Saint-Saëns’s Danse macabre'),
      item('Glockenspiel', 'Small steel bars hit with hard beaters, high and bell-like', 'Papageno’s magic bells in The Magic Flute', ['Glock', 'Orchestral bells']),
      item('Tubular bells', 'Long metal tubes hung from a frame and struck near the top with a mallet', 'The bells in the 1812 Overture, when there aren’t real ones', ['Chimes', 'Tubular bell', 'Orchestral chimes']),
    ],
  },
  {
    id: 'keyboards', title: 'Harp and keyboards', years: '5 instruments', colour: 'blue',
    entries: [
      item('Harp', 'Forty-seven strings, and seven pedals to change their notes', 'Its sweeping glissandos', ['Concert harp', 'Pedal harp']),
      item('Celesta', 'A small keyboard whose hammers strike steel plates', 'The Dance of the Sugar Plum Fairy in The Nutcracker', ['Celeste']),
      item('Piano', 'A keyboard whose hammers strike strings; the soloist in a concerto, or part of the orchestra', 'Its full name says that it can play soft and loud', ['Pianoforte', 'Grand piano']),
      item('Harpsichord', 'A keyboard whose strings are plucked by quills', 'Keeping the Baroque orchestra together, before there were conductors', ['Cembalo']),
      item('Organ', 'A keyboard and pedals that let air into pipes', 'Saint-Saëns’s Third Symphony is named after it', ['Pipe organ']),
    ],
  },
  {
    id: 'strings', title: 'Strings', years: '4 instruments', colour: 'sand',
    entries: [
      item('Violin', 'The smallest and highest of the bowed strings, held under the chin', 'The leader of the orchestra plays one, and so did Paganini', ['Violins', 'Fiddle']),
      item('Viola', 'A little bigger and lower than its neighbour, and read from the alto clef', 'The butt of many orchestral jokes', ['Violas']),
      item('Cello', 'Played sitting down, held between the knees, resting on a spike', 'The swan in The Carnival of the Animals', ['Violoncello', 'Cellos']),
      item('Double bass', 'The biggest and lowest of the bowed strings. Its players stand, or perch on a high stool', 'The elephant in The Carnival of the Animals', ['Bass', 'Contrabass', 'String bass', 'Upright bass', 'Double basses']),
    ],
  },
];
