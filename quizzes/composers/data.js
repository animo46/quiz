// Great composers, in the order they were born within each period. The clue is the music they're best known for;
// the line underneath is where they were from and when they lived.
//
// An entry: item(shown name, clue, from and dates, other accepted answers). The surname is always enough, except
// for Strauss, where there are two.
import { item } from '../../js/shared/clues.js';

export const PAGES = [
  {
    id: 'early', title: 'Up to the Baroque', years: 'To about 1750', colour: 'sand',
    entries: [
      item('Hildegard of Bingen', 'An abbess who wrote chants about her visions', 'German, 1098 to 1179', ['Hildegard von Bingen', 'Hildegard']),
      item('Thomas Tallis', 'Spem in alium, for forty separate voices', 'English, about 1505 to 1585', ['Tallis']),
      item('Claudio Monteverdi', 'L’Orfeo, the oldest opera still often performed', 'Italian, 1567 to 1643', ['Monteverdi']),
      item('Henry Purcell', 'Dido and Aeneas, with its great lament', 'English, 1659 to 1695', ['Purcell']),
      item('Antonio Vivaldi', 'The Four Seasons', 'Italian, 1678 to 1741', ['Vivaldi']),
      item('George Frideric Handel', 'Messiah, the Water Music and Zadok the Priest', 'German, later British, 1685 to 1759', ['Handel', 'George Frederick Handel', 'George Handel', 'Händel']),
      item('Johann Sebastian Bach', 'The Brandenburg Concertos, and Toccata and Fugue in D minor', 'German, 1685 to 1750', ['Bach', 'JS Bach']),
      item('Johann Pachelbel', 'A canon in D, played at countless weddings', 'German, 1653 to 1706', ['Pachelbel']),
    ].sort((a, b) => born(a) - born(b)),
  },
  {
    id: 'classical', title: 'Classical', years: 'About 1750 to 1820', colour: 'blue',
    entries: [
      item('Joseph Haydn', 'More than a hundred symphonies, one with a loud surprise', 'Austrian, 1732 to 1809', ['Haydn', 'Franz Joseph Haydn']),
      item('Wolfgang Amadeus Mozart', 'The Magic Flute, Don Giovanni and an unfinished Requiem', 'Austrian, 1756 to 1791', ['Mozart', 'Amadeus Mozart', 'Wolfgang Mozart']),
      item('Ludwig van Beethoven', 'Für Elise, the Moonlight Sonata and Ode to Joy', 'German, 1770 to 1827', ['Beethoven', 'van Beethoven']),
    ],
  },
  {
    id: 'romantic', title: 'Romantic', years: 'About 1820 to 1900', colour: 'red',
    entries: [
      item('Gioachino Rossini', 'The Barber of Seville, and the gallop from William Tell', 'Italian, 1792 to 1868', ['Rossini', 'Gioacchino Rossini']),
      item('Franz Schubert', 'The Trout Quintet, 600 songs and a symphony left unfinished', 'Austrian, 1797 to 1828', ['Schubert']),
      item('Hector Berlioz', 'Symphonie fantastique, an artist’s opium dream', 'French, 1803 to 1869', ['Berlioz']),
      item('Felix Mendelssohn', 'A wedding march, and The Hebrides', 'German, 1809 to 1847', ['Mendelssohn']),
      item('Frédéric Chopin', 'Nocturnes, waltzes and mazurkas for the piano', 'Polish, 1810 to 1849', ['Chopin', 'Fryderyk Chopin']),
      item('Robert Schumann', 'Träumerei, from Scenes from Childhood', 'German, 1810 to 1856', ['Schumann']),
      item('Franz Liszt', 'Hungarian Rhapsodies, and fans who fought over his gloves', 'Hungarian, 1811 to 1886', ['Liszt']),
      item('Richard Wagner', 'Four operas about a ring, and the Ride of the Valkyries', 'German, 1813 to 1883', ['Wagner']),
      item('Giuseppe Verdi', 'La traviata, Rigoletto and Aida', 'Italian, 1813 to 1901', ['Verdi']),
      item('Johann Strauss II', 'The Blue Danube', 'Austrian, 1825 to 1899', ['Johann Strauss', 'Johann Strauss the Younger', 'Johann Strauss Jr', 'Strauss II', 'Johann Strauss 2']),
      item('Johannes Brahms', 'A famous lullaby, and A German Requiem', 'German, 1833 to 1897', ['Brahms']),
      item('Georges Bizet', 'Carmen', 'French, 1838 to 1875', ['Bizet']),
      item('Camille Saint-Saëns', 'The Carnival of the Animals, with its swan', 'French, 1835 to 1921', ['Saint-Saëns']),
      item('Pyotr Ilyich Tchaikovsky', 'Swan Lake, The Nutcracker and the 1812 Overture', 'Russian, 1840 to 1893', ['Tchaikovsky', 'Tchaikovski', 'Peter Tchaikovsky', 'Chaikovsky']),
      item('Antonín Dvořák', 'The New World Symphony', 'Czech, 1841 to 1904', ['Dvořák']),
      item('Edvard Grieg', 'In the Hall of the Mountain King, from Peer Gynt', 'Norwegian, 1843 to 1907', ['Grieg']),
      item('Nikolai Rimsky-Korsakov', 'Flight of the Bumblebee and Scheherazade', 'Russian, 1844 to 1908', ['Rimsky-Korsakov']),
      item('Modest Mussorgsky', 'Pictures at an Exhibition and Night on Bald Mountain', 'Russian, 1839 to 1881', ['Mussorgsky', 'Moussorgsky', 'Musorgsky']),
    ].sort((a, b) => born(a) - born(b)),
  },
  {
    id: 'modern', title: 'Into the modern age', years: 'About 1890 to present day', colour: 'yellow',
    entries: [
      item('Edward Elgar', 'The Enigma Variations, and Land of Hope and Glory', 'English, 1857 to 1934', ['Elgar']),
      item('Giacomo Puccini', 'La bohème, Tosca and Nessun dorma', 'Italian, 1858 to 1924', ['Puccini']),
      item('Gustav Mahler', 'A Symphony of a Thousand, and the Adagietto in Death in Venice', 'Austrian, 1860 to 1911', ['Mahler']),
      item('Claude Debussy', 'Clair de lune and La mer', 'French, 1862 to 1918', ['Debussy']),
      item('Richard Strauss', 'The sunrise in 2001: A Space Odyssey', 'German, 1864 to 1949', ['R Strauss']),
      item('Jean Sibelius', 'Finlandia', 'Finnish, 1865 to 1957', ['Sibelius']),
      item('Erik Satie', 'Three slow Gymnopédies', 'French, 1866 to 1925', ['Satie']),
      item('Ralph Vaughan Williams', 'The Lark Ascending', 'English, 1872 to 1958', ['Vaughan Williams']),
      item('Sergei Rachmaninoff', 'The piano concerto in Brief Encounter', 'Russian, 1873 to 1943', ['Rachmaninoff', 'Rachmaninov', 'Sergei Rachmaninov']),
      item('Gustav Holst', 'The Planets', 'English, 1874 to 1934', ['Holst']),
      item('Maurice Ravel', 'Boléro, which Torvill and Dean skated to', 'French, 1875 to 1937', ['Ravel']),
      item('Igor Stravinsky', 'The Rite of Spring, which caused an uproar in Paris', 'Russian, 1882 to 1971', ['Stravinsky', 'Stravinski']),
      item('Sergei Prokofiev', 'Peter and the Wolf, and the theme from The Apprentice', 'Russian, born in what is now Ukraine, 1891 to 1953', ['Prokofiev', 'Prokofieff']),
      item('George Gershwin', 'Rhapsody in Blue and Porgy and Bess', 'American, 1898 to 1937', ['Gershwin']),
      item('Aaron Copland', 'Fanfare for the Common Man and Appalachian Spring', 'American, 1900 to 1990', ['Copland', 'Copeland']),
      item('Dmitri Shostakovich', 'The Leningrad Symphony, written during the siege', 'Russian, 1906 to 1975', ['Shostakovich', 'Shostakovitch']),
      item('Samuel Barber', 'Adagio for Strings', 'American, 1910 to 1981', ['Barber']),
      item('Benjamin Britten', 'Peter Grimes and the War Requiem', 'English, 1913 to 1976', ['Britten']),
      item('Leonard Bernstein', 'West Side Story', 'American, 1918 to 1990', ['Bernstein']),
      item('Philip Glass', 'Koyaanisqatsi, Einstein on the Beach and a lot of repeats', 'American, born 1937', ['Glass']),
    ],
  },
];

// Used above to keep each period in order of birth
function born(e) { return Number(e.sub.match(/\d{4}/)[0]); }
