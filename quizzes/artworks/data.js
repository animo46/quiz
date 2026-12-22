// Famous Artworks: paintings, frescoes, prints and one embroidery, all old enough to be out of copyright (the
// artist died before 1956). Each is shown first as a detail, `crop`: [left, top, width, height] as shares of the
// whole picture. The pictures are fetched and cut by tools/build-art.mjs, which runs in GitHub Actions; their
// sources are in images/art/CREDITS.txt.
//
// An entry: art(title, artist, date, what it's made of, where it is, crop, { forms, wiki, file }).
//   forms  other accepted answers. A leading "The" is always optional.
//   wiki   the Wikipedia article, if it isn't the title
//   file   the picture on Wikimedia Commons, if the article's main picture isn't the one to use

const slug = s => s.toLowerCase().normalize('NFD').replace(/[^a-z0-9 -]/g, '').trim().replace(/[ -]+/g, '-');
const art = (title, artist, date, medium, place, crop, { forms = [], wiki = title, file } = {}) => ({
  id: slug(title), title, artist, date, medium, place, crop, wiki, ...(file && { file }), forms: [title, ...forms],
});

export const ARTWORKS = [
  art('The Bayeux Tapestry', 'Embroiderers in England, probably', '1070s', 'Wool on linen', 'Bayeux', [0.42, 0.12, 0.34, 0.46], { forms: ['Bayeux Tapestry'], wiki: 'Bayeux Tapestry' }),
  art('The Arnolfini Portrait', 'Jan van Eyck', '1434', 'Oil on oak', 'National Gallery, London', [0.37, 0.2, 0.26, 0.19], { forms: ['Arnolfini Wedding', 'The Arnolfini Marriage', 'Arnolfini', 'Giovanni Arnolfini and His Wife', 'The Arnolfini Wedding Portrait'], wiki: 'Arnolfini Portrait' }),
  art('Primavera', 'Sandro Botticelli', 'About 1480', 'Tempera on panel', 'Uffizi, Florence', [0.6, 0.26, 0.22, 0.34], { forms: ['Spring', 'La Primavera', 'Allegory of Spring'], wiki: 'Primavera (Botticelli)' }),
  art('The Birth of Venus', 'Sandro Botticelli', 'About 1485', 'Tempera on canvas', 'Uffizi, Florence', [0.08, 0.02, 0.36, 0.55], { forms: ['Birth of Venus', 'Venus'] }),
  art('The Last Supper', 'Leonardo da Vinci', '1490s', 'Tempera on a plaster wall', 'Santa Maria delle Grazie, Milan', [0.25, 0.38, 0.2, 0.36], { wiki: 'The Last Supper (Leonardo)' }),
  art('Mona Lisa', 'Leonardo da Vinci', 'From 1503', 'Oil on poplar', 'Louvre, Paris', [0.12, 0.72, 0.56, 0.26], { forms: ['La Gioconda', 'La Joconde', 'The Mona Lisa'] }),
  art('The Garden of Earthly Delights', 'Hieronymus Bosch', 'About 1500', 'Oil on oak', 'Prado, Madrid', [0.77, 0.33, 0.2, 0.34], { forms: ['Garden of Delights', 'Earthly Delights', 'Garden of Earthly Delights'] }),
  art('The School of Athens', 'Raphael', '1509 to 1511', 'Fresco', 'Vatican', [0.43, 0.4, 0.16, 0.2]),
  art('The Creation of Adam', 'Michelangelo', 'About 1511', 'Fresco', 'Sistine Chapel, Vatican', [0.55, 0.08, 0.25, 0.5], { forms: ['Creation of Adam', 'Creation of Man', 'Sistine Chapel ceiling', 'Sistine Chapel'] }),
  art('The Ambassadors', 'Hans Holbein the Younger', '1533', 'Oil on oak', 'National Gallery, London', [0.3, 0.72, 0.44, 0.27], { wiki: 'The Ambassadors (Holbein)' }),
  art('The Tower of Babel', 'Pieter Bruegel the Elder', '1563', 'Oil on oak', 'Kunsthistorisches Museum, Vienna', [0.08, 0.72, 0.28, 0.28], { forms: ['Babel', 'Building the Tower of Babel'], wiki: 'The Tower of Babel (Bruegel)' }),
  art('The Hunters in the Snow', 'Pieter Bruegel the Elder', '1565', 'Oil on oak', 'Kunsthistorisches Museum, Vienna', [0.6, 0.42, 0.34, 0.42], { forms: ['Hunters in the Snow', 'Return of the Hunters'] }),
  art('The Laughing Cavalier', 'Frans Hals', '1624', 'Oil on canvas', 'Wallace Collection, London', [0.55, 0.5, 0.4, 0.33], { forms: ['Laughing Cavalier'], wiki: 'Laughing Cavalier' }),
  art('The Night Watch', 'Rembrandt', '1642', 'Oil on canvas', 'Rijksmuseum, Amsterdam', [0.26, 0.55, 0.2, 0.27], { forms: ['Night Watch', 'The Nightwatch'] }),
  art('Las Meninas', 'Diego Velázquez', '1656', 'Oil on canvas', 'Prado, Madrid', [0.66, 0.6, 0.34, 0.32], { forms: ['The Ladies-in-Waiting', 'The Maids of Honour', 'Meninas'] }),
  art('The Milkmaid', 'Johannes Vermeer', 'About 1658', 'Oil on canvas', 'Rijksmuseum, Amsterdam', [0.03, 0.52, 0.48, 0.32], { forms: ['The Kitchen Maid', 'Milkmaid'], wiki: 'The Milkmaid (Vermeer)' }),
  art('Girl with a Pearl Earring', 'Johannes Vermeer', 'About 1665', 'Oil on canvas', 'Mauritshuis, The Hague', [0.3, 0.1, 0.42, 0.32], { forms: ['The Girl with the Pearl Earring', 'Pearl Earring', 'Girl with the Pearl Earring'] }),
  art('Mr and Mrs Andrews', 'Thomas Gainsborough', 'About 1750', 'Oil on canvas', 'National Gallery, London', [0.08, 0.1, 0.2, 0.36], { forms: ['Mr & Mrs Andrews'] }),
  art('The Swing', 'Jean-Honoré Fragonard', 'About 1768', 'Oil on canvas', 'Wallace Collection, London', [0.06, 0.68, 0.38, 0.28], { forms: ['The Happy Accidents of the Swing'], wiki: 'The Swing (Fragonard)' }),
  art('The Blue Boy', 'Thomas Gainsborough', '1770', 'Oil on canvas', 'Huntington Library, California', [0.28, 0.2, 0.46, 0.3], { forms: ['Blue Boy'] }),
  art('The Death of Marat', 'Jacques-Louis David', '1793', 'Oil on canvas', 'Royal Museums of Fine Arts, Brussels', [0.4, 0.48, 0.46, 0.34], { forms: ['Death of Marat', 'Marat Assassinated', 'The Dead Marat'] }),
  art('Napoleon Crossing the Alps', 'Jacques-Louis David', '1801', 'Oil on canvas', 'Château de Malmaison', [0.32, 0.34, 0.36, 0.32], { forms: ['Bonaparte Crossing the Alps', 'Napoleon at the Saint-Bernard Pass', 'Napoleon Crossing the St Bernard Pass'], file: 'David - Napoleon crossing the Alps - Malmaison1.jpg' }),
  art('The Third of May 1808', 'Francisco Goya', '1814', 'Oil on canvas', 'Prado, Madrid', [0.6, 0.33, 0.35, 0.46], { forms: ['Third of May', 'The Third of May', '3rd of May 1808', 'The 3rd of May', 'The Executions', '3 May 1808', 'The 3rd of May 1808'] }),
  art('Wanderer above the Sea of Fog', 'Caspar David Friedrich', 'About 1818', 'Oil on canvas', 'Kunsthalle, Hamburg', [0.62, 0.26, 0.38, 0.3], { forms: ['Wanderer above the Mist', 'Wanderer above the Sea of Mist', 'The Wanderer', 'Wanderer over the Sea of Fog', 'Wanderer in the Mist', 'Traveller above the Sea of Fog'], wiki: 'Wanderer Above the Sea of Fog' }),
  art('The Raft of the Medusa', 'Théodore Géricault', '1819', 'Oil on canvas', 'Louvre, Paris', [0.6, 0.08, 0.28, 0.4], { forms: ['Raft of the Medusa', 'The Raft of Medusa'] }),
  art('Saturn Devouring His Son', 'Francisco Goya', 'About 1820', 'Oil on plaster, moved to canvas', 'Prado, Madrid', [0.16, 0.1, 0.58, 0.29], { forms: ['Saturn Eating His Son', 'Saturn Devouring One of His Sons', 'Saturn', 'Saturn Eating His Children'] }),
  art('The Hay Wain', 'John Constable', '1821', 'Oil on canvas', 'National Gallery, London', [0, 0.3, 0.24, 0.35], { forms: ['The Haywain', 'Hay Wain', 'Haywain'] }),
  art('Liberty Leading the People', 'Eugène Delacroix', '1830', 'Oil on canvas', 'Louvre, Paris', [0.65, 0.28, 0.24, 0.32], { forms: ['La Liberté guidant le peuple', 'Liberty', 'Liberty Guiding the People'] }),
  art('The Great Wave', 'Hokusai', 'About 1831', 'Woodblock print', 'Many museums', [0.5, 0.58, 0.28, 0.4], { forms: ['The Great Wave off Kanagawa', 'Great Wave off Kanagawa', 'The Wave', 'Under the Wave off Kanagawa', 'Great Wave'], wiki: 'The Great Wave off Kanagawa' }),
  art('The Fighting Temeraire', 'J. M. W. Turner', '1839', 'Oil on canvas', 'National Gallery, London', [0.62, 0.45, 0.36, 0.48], { forms: ['Fighting Temeraire', 'The Temeraire', 'The Fighting Temeraire Tugged to Her Last Berth to Be Broken Up'] }),
  art('Ophelia', 'John Everett Millais', '1852', 'Oil on canvas', 'Tate Britain, London', [0.55, 0.45, 0.3, 0.42], { forms: ['The Death of Ophelia'], wiki: 'Ophelia (Millais)', file: 'John Everett Millais - Ophelia - Google Art Project.jpg' }),
  art('The Gleaners', 'Jean-François Millet', '1857', 'Oil on canvas', 'Musée d’Orsay, Paris', [0.1, 0.2, 0.34, 0.3], { forms: ['Gleaners', 'Des glaneuses'] }),
  art('Whistler’s Mother', 'James McNeill Whistler', '1871', 'Oil on canvas', 'Musée d’Orsay, Paris', [0.5, 0.37, 0.26, 0.26], { forms: ['Arrangement in Grey and Black No. 1', 'Arrangement in Grey and Black', 'Portrait of the Artist’s Mother'], wiki: "Whistler's Mother" }),
  art('Impression, Sunrise', 'Claude Monet', '1872', 'Oil on canvas', 'Musée Marmottan Monet, Paris', [0.4, 0.55, 0.28, 0.32], { forms: ['Impression Sunrise', 'Impression', 'Sunrise', 'Impression, soleil levant'] }),
  art('Bal du moulin de la Galette', 'Pierre-Auguste Renoir', '1876', 'Oil on canvas', 'Musée d’Orsay, Paris', [0.02, 0.2, 0.3, 0.4], { forms: ['Dance at Le moulin de la Galette', 'Moulin de la Galette', 'Dance at the Moulin de la Galette'] }),
  art('A Bar at the Folies-Bergère', 'Édouard Manet', '1882', 'Oil on canvas', 'Courtauld Gallery, London', [0.56, 0.62, 0.36, 0.36], { forms: ['Bar at the Folies-Bergère', 'Folies-Bergère', 'Bar at the Folies Bergere', 'The Bar at the Folies-Bergère'] }),
  art('A Sunday on La Grande Jatte', 'Georges Seurat', '1886', 'Oil on canvas', 'Art Institute of Chicago', [0.58, 0.64, 0.26, 0.36], { forms: ['A Sunday Afternoon on the Island of La Grande Jatte', 'La Grande Jatte', 'Sunday Afternoon on the Island of La Grande Jatte', 'Sunday Afternoon on La Grande Jatte', 'A Sunday Afternoon on La Grande Jatte', 'Sunday on La Grande Jatte', 'Sunday in the Park'], wiki: 'A Sunday Afternoon on the Island of La Grande Jatte' }),
  art('Sunflowers', 'Vincent van Gogh', '1888', 'Oil on canvas', 'National Gallery, London', [0.3, 0.68, 0.42, 0.29], { forms: ['Van Gogh’s Sunflowers', 'Vase with Fifteen Sunflowers', 'Fifteen Sunflowers'], wiki: 'Sunflowers (Van Gogh series)', file: 'Vincent Willem van Gogh 127.jpg' }),
  art('Café Terrace at Night', 'Vincent van Gogh', '1888', 'Oil on canvas', 'Kröller-Müller Museum, Otterlo', [0.2, 0.55, 0.42, 0.32], { forms: ['The Café Terrace', 'Café Terrace', 'Café at Night', 'The Café Terrace on the Place du Forum', 'Cafe Terrace on the Place du Forum'] }),
  art('The Starry Night', 'Vincent van Gogh', '1889', 'Oil on canvas', 'Museum of Modern Art, New York', [0.42, 0.68, 0.32, 0.31], { forms: ['Starry Night'], file: 'Van Gogh - Starry Night - Google Art Project.jpg' }),
  art('The Scream', 'Edvard Munch', '1893', 'Oil, tempera and pastel on cardboard', 'National Museum, Oslo', [0, 0.3, 0.34, 0.26], { forms: ['Scream', 'The Scream of Nature', 'Skrik'] }),
  art('The Card Players', 'Paul Cézanne', 'About 1895', 'Oil on canvas', 'Musée d’Orsay, Paris', [0.4, 0.42, 0.26, 0.3], { forms: ['Card Players'], file: 'Les Joueurs de cartes, par Paul Cézanne.jpg' }),
  art('The Sleeping Gypsy', 'Henri Rousseau', '1897', 'Oil on canvas', 'Museum of Modern Art, New York', [0.62, 0.56, 0.36, 0.42], { forms: ['Sleeping Gypsy', 'La Bohémienne endormie'] }),
  art('Portrait of Adele Bloch-Bauer I', 'Gustav Klimt', '1907', 'Oil, silver and gold on canvas', 'Neue Galerie, New York', [0.5, 0.55, 0.3, 0.3], { forms: ['Adele Bloch-Bauer', 'Portrait of Adele Bloch-Bauer', 'Woman in Gold', 'The Woman in Gold', 'The Lady in Gold', 'Lady in Gold', 'Adele Bloch-Bauer I'] }),
  art('The Kiss', 'Gustav Klimt', '1908', 'Oil and gold leaf on canvas', 'Belvedere, Vienna', [0.42, 0.64, 0.42, 0.32], { forms: ['Kiss'], wiki: 'The Kiss (Klimt)' }),
  art('American Gothic', 'Grant Wood', '1930', 'Oil on beaverboard', 'Art Institute of Chicago', [0.29, 0.01, 0.34, 0.27]),
];
