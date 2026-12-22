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
  art('The Bayeux Tapestry', 'Embroiderers in England, probably', '1070s', 'Wool on linen', 'Bayeux', null, { forms: ['Bayeux Tapestry'], wiki: 'Bayeux Tapestry' }),
  art('The Arnolfini Portrait', 'Jan van Eyck', '1434', 'Oil on oak', 'National Gallery, London', null, { forms: ['Arnolfini Wedding', 'The Arnolfini Marriage', 'Arnolfini', 'Giovanni Arnolfini and His Wife', 'The Arnolfini Wedding Portrait'], wiki: 'Arnolfini Portrait' }),
  art('Primavera', 'Sandro Botticelli', 'About 1480', 'Tempera on panel', 'Uffizi, Florence', null, { forms: ['Spring', 'La Primavera', 'Allegory of Spring'], wiki: 'Primavera (Botticelli)' }),
  art('The Birth of Venus', 'Sandro Botticelli', 'About 1485', 'Tempera on canvas', 'Uffizi, Florence', null, { forms: ['Birth of Venus', 'Venus'] }),
  art('The Last Supper', 'Leonardo da Vinci', '1490s', 'Tempera on a plaster wall', 'Santa Maria delle Grazie, Milan', null, { wiki: 'The Last Supper (Leonardo)' }),
  art('Mona Lisa', 'Leonardo da Vinci', 'From 1503', 'Oil on poplar', 'Louvre, Paris', null, { forms: ['La Gioconda', 'La Joconde', 'The Mona Lisa'] }),
  art('The Garden of Earthly Delights', 'Hieronymus Bosch', 'About 1500', 'Oil on oak', 'Prado, Madrid', null, { forms: ['Garden of Delights', 'Earthly Delights', 'Garden of Earthly Delights'] }),
  art('The School of Athens', 'Raphael', '1509 to 1511', 'Fresco', 'Vatican', null),
  art('The Creation of Adam', 'Michelangelo', 'About 1511', 'Fresco', 'Sistine Chapel, Vatican', null, { forms: ['Creation of Adam', 'Creation of Man', 'Sistine Chapel ceiling', 'Sistine Chapel'] }),
  art('The Ambassadors', 'Hans Holbein the Younger', '1533', 'Oil on oak', 'National Gallery, London', null, { wiki: 'The Ambassadors (Holbein)' }),
  art('The Tower of Babel', 'Pieter Bruegel the Elder', '1563', 'Oil on oak', 'Kunsthistorisches Museum, Vienna', null, { forms: ['Babel', 'Building the Tower of Babel'], wiki: 'The Tower of Babel (Bruegel)' }),
  art('The Hunters in the Snow', 'Pieter Bruegel the Elder', '1565', 'Oil on oak', 'Kunsthistorisches Museum, Vienna', null, { forms: ['Hunters in the Snow', 'Return of the Hunters'] }),
  art('The Laughing Cavalier', 'Frans Hals', '1624', 'Oil on canvas', 'Wallace Collection, London', null, { forms: ['Laughing Cavalier'], wiki: 'Laughing Cavalier' }),
  art('The Night Watch', 'Rembrandt', '1642', 'Oil on canvas', 'Rijksmuseum, Amsterdam', null, { forms: ['Night Watch', 'The Nightwatch'] }),
  art('Las Meninas', 'Diego Velázquez', '1656', 'Oil on canvas', 'Prado, Madrid', null, { forms: ['The Ladies-in-Waiting', 'The Maids of Honour', 'Meninas'] }),
  art('The Milkmaid', 'Johannes Vermeer', 'About 1658', 'Oil on canvas', 'Rijksmuseum, Amsterdam', null, { forms: ['The Kitchen Maid', 'Milkmaid'], wiki: 'The Milkmaid (Vermeer)' }),
  art('Girl with a Pearl Earring', 'Johannes Vermeer', 'About 1665', 'Oil on canvas', 'Mauritshuis, The Hague', null, { forms: ['The Girl with the Pearl Earring', 'Pearl Earring', 'Girl with the Pearl Earring'] }),
  art('Mr and Mrs Andrews', 'Thomas Gainsborough', 'About 1750', 'Oil on canvas', 'National Gallery, London', null, { forms: ['Mr & Mrs Andrews'] }),
  art('The Swing', 'Jean-Honoré Fragonard', 'About 1768', 'Oil on canvas', 'Wallace Collection, London', null, { forms: ['The Happy Accidents of the Swing'], wiki: 'The Swing (Fragonard)' }),
  art('The Blue Boy', 'Thomas Gainsborough', '1770', 'Oil on canvas', 'Huntington Library, California', null, { forms: ['Blue Boy'] }),
  art('The Death of Marat', 'Jacques-Louis David', '1793', 'Oil on canvas', 'Royal Museums of Fine Arts, Brussels', null, { forms: ['Death of Marat', 'Marat Assassinated', 'The Dead Marat'] }),
  art('Napoleon Crossing the Alps', 'Jacques-Louis David', '1801', 'Oil on canvas', 'Château de Malmaison', null, { forms: ['Bonaparte Crossing the Alps', 'Napoleon at the Saint-Bernard Pass', 'Napoleon Crossing the St Bernard Pass'] }),
  art('The Third of May 1808', 'Francisco Goya', '1814', 'Oil on canvas', 'Prado, Madrid', null, { forms: ['Third of May', 'The Third of May', '3rd of May 1808', 'The 3rd of May', 'The Executions', '3 May 1808', 'The 3rd of May 1808'] }),
  art('Wanderer above the Sea of Fog', 'Caspar David Friedrich', 'About 1818', 'Oil on canvas', 'Kunsthalle, Hamburg', null, { forms: ['Wanderer above the Mist', 'Wanderer above the Sea of Mist', 'The Wanderer', 'Wanderer over the Sea of Fog', 'Wanderer in the Mist', 'Traveller above the Sea of Fog'] }),
  art('The Raft of the Medusa', 'Théodore Géricault', '1819', 'Oil on canvas', 'Louvre, Paris', null, { forms: ['Raft of the Medusa', 'The Raft of Medusa'] }),
  art('Saturn Devouring His Son', 'Francisco Goya', 'About 1820', 'Oil on plaster, moved to canvas', 'Prado, Madrid', null, { forms: ['Saturn Eating His Son', 'Saturn Devouring One of His Sons', 'Saturn', 'Saturn Eating His Children'] }),
  art('The Hay Wain', 'John Constable', '1821', 'Oil on canvas', 'National Gallery, London', null, { forms: ['The Haywain', 'Hay Wain', 'Haywain'] }),
  art('Liberty Leading the People', 'Eugène Delacroix', '1830', 'Oil on canvas', 'Louvre, Paris', null, { forms: ['La Liberté guidant le peuple', 'Liberty', 'Liberty Guiding the People'] }),
  art('The Great Wave', 'Hokusai', 'About 1831', 'Woodblock print', 'Many museums', null, { forms: ['The Great Wave off Kanagawa', 'Great Wave off Kanagawa', 'The Wave', 'Under the Wave off Kanagawa', 'Great Wave'], wiki: 'The Great Wave off Kanagawa' }),
  art('The Fighting Temeraire', 'J. M. W. Turner', '1839', 'Oil on canvas', 'National Gallery, London', null, { forms: ['Fighting Temeraire', 'The Temeraire', 'The Fighting Temeraire Tugged to Her Last Berth to Be Broken Up'] }),
  art('Ophelia', 'John Everett Millais', '1852', 'Oil on canvas', 'Tate Britain, London', null, { forms: ['The Death of Ophelia'], wiki: 'Ophelia (painting)' }),
  art('The Gleaners', 'Jean-François Millet', '1857', 'Oil on canvas', 'Musée d’Orsay, Paris', null, { forms: ['Gleaners', 'Des glaneuses'] }),
  art('Whistler’s Mother', 'James McNeill Whistler', '1871', 'Oil on canvas', 'Musée d’Orsay, Paris', null, { forms: ['Arrangement in Grey and Black No. 1', 'Arrangement in Grey and Black', 'Portrait of the Artist’s Mother'], wiki: "Whistler's Mother" }),
  art('Impression, Sunrise', 'Claude Monet', '1872', 'Oil on canvas', 'Musée Marmottan Monet, Paris', null, { forms: ['Impression Sunrise', 'Impression', 'Sunrise', 'Impression, soleil levant'] }),
  art('Bal du moulin de la Galette', 'Pierre-Auguste Renoir', '1876', 'Oil on canvas', 'Musée d’Orsay, Paris', null, { forms: ['Dance at Le moulin de la Galette', 'Moulin de la Galette', 'Dance at the Moulin de la Galette'] }),
  art('A Bar at the Folies-Bergère', 'Édouard Manet', '1882', 'Oil on canvas', 'Courtauld Gallery, London', null, { forms: ['Bar at the Folies-Bergère', 'Folies-Bergère', 'Bar at the Folies Bergere', 'The Bar at the Folies-Bergère'] }),
  art('A Sunday on La Grande Jatte', 'Georges Seurat', '1886', 'Oil on canvas', 'Art Institute of Chicago', null, { forms: ['A Sunday Afternoon on the Island of La Grande Jatte', 'La Grande Jatte', 'Sunday Afternoon on the Island of La Grande Jatte', 'Sunday Afternoon on La Grande Jatte', 'A Sunday Afternoon on La Grande Jatte', 'Sunday on La Grande Jatte', 'Sunday in the Park'], wiki: 'A Sunday Afternoon on the Island of La Grande Jatte' }),
  art('Sunflowers', 'Vincent van Gogh', '1888', 'Oil on canvas', 'National Gallery, London', null, { forms: ['Van Gogh’s Sunflowers', 'Vase with Fifteen Sunflowers', 'Fifteen Sunflowers'], wiki: 'Sunflowers (Van Gogh series)', file: 'Vincent Willem van Gogh 127.jpg' }),
  art('Café Terrace at Night', 'Vincent van Gogh', '1888', 'Oil on canvas', 'Kröller-Müller Museum, Otterlo', null, { forms: ['The Café Terrace', 'Café Terrace', 'Café at Night', 'The Café Terrace on the Place du Forum', 'Cafe Terrace on the Place du Forum'] }),
  art('The Starry Night', 'Vincent van Gogh', '1889', 'Oil on canvas', 'Museum of Modern Art, New York', null, { forms: ['Starry Night'] }),
  art('The Scream', 'Edvard Munch', '1893', 'Oil, tempera and pastel on cardboard', 'National Museum, Oslo', null, { forms: ['Scream', 'The Scream of Nature', 'Skrik'] }),
  art('The Card Players', 'Paul Cézanne', 'About 1895', 'Oil on canvas', 'Musée d’Orsay, Paris', null, { forms: ['Card Players'], file: 'Les Joueurs de cartes, par Paul Cézanne.jpg' }),
  art('The Sleeping Gypsy', 'Henri Rousseau', '1897', 'Oil on canvas', 'Museum of Modern Art, New York', null, { forms: ['Sleeping Gypsy', 'La Bohémienne endormie'] }),
  art('Portrait of Adele Bloch-Bauer I', 'Gustav Klimt', '1907', 'Oil, silver and gold on canvas', 'Neue Galerie, New York', null, { forms: ['Adele Bloch-Bauer', 'Portrait of Adele Bloch-Bauer', 'Woman in Gold', 'The Woman in Gold', 'The Lady in Gold', 'Lady in Gold', 'Adele Bloch-Bauer I'] }),
  art('The Kiss', 'Gustav Klimt', '1908', 'Oil and gold leaf on canvas', 'Belvedere, Vienna', null, { forms: ['Kiss'], wiki: 'The Kiss (Klimt)' }),
  art('American Gothic', 'Grant Wood', '1930', 'Oil on beaverboard', 'Art Institute of Chicago', null),
];
