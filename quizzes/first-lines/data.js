// First Lines: name the novel or poem from how it begins. Each has three clues, the hardest first: the first line, what
// it's about, and who wrote it and when. No clue contains an accepted answer (checked).
//
// Every work here is out of copyright: published before 1930, by a writer who died more than 70 years ago. Works first
// written in another language are in the old English translations that are out of copyright too (named in `by`),
// apart from Kafka's two, which are translated here.
//
// A work: w(title, first line, what it's about, who and when, Wikipedia article, other accepted answers).
// `poem: true` for a poem, so the results can say which it was.

const slug = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const w = (title, line, about, by, wiki, forms = []) => ({ id: slug(title), title, clues: [line, about, by], wiki: wiki || title, forms: [title, ...forms] });
const poem = (...args) => ({ ...w(...args), poem: true });

export const WORKS = [
  // Novels in English
  w('Pride and Prejudice', 'It is a truth universally acknowledged, that a single man in possession of a good fortune, must be in want of a wife.', 'Five sisters, a mother keen to see them married, and a proud, rich man called Darcy', 'Jane Austen, 1813', '', ['Pride & Prejudice']),
  w('Sense and Sensibility', 'The family of Dashwood had long been settled in Sussex.', 'Two sisters, one cautious and one passionate, are left poor when their father dies', 'Jane Austen, 1811', '', ['Sense & Sensibility']),
  w('Northanger Abbey', 'No one who had ever seen Catherine Morland in her infancy would have supposed her born to be an heroine.', 'A young reader of Gothic novels visits Bath, then a gloomy old house', 'Jane Austen, 1817'),
  w('Persuasion', 'Sir Walter Elliot, of Kellynch Hall, in Somersetshire, was a man who, for his own amusement, never took up any book but the Baronetage…', 'Anne was talked out of marrying a naval officer. Eight years later, he’s back', 'Jane Austen, 1817'),
  w('Robinson Crusoe', 'I was born in the year 1632, in the city of York, of a good family, though not of that country…', 'A castaway spends 28 years on an island, joined at last by a man he calls Friday', 'Daniel Defoe, 1719'),
  w('Gulliver’s Travels', 'My father had a small estate in Nottinghamshire: I was the third of five sons.', 'A ship’s surgeon is washed up among people six inches tall, then giants, then talking horses', 'Jonathan Swift, 1726', 'Gulliver\'s Travels', ['Gullivers Travels']),
  w('Frankenstein', 'You will rejoice to hear that no disaster has accompanied the commencement of an enterprise which you have regarded with such evil forebodings.', 'A student brings a creature to life, and the creature takes revenge for being cast out', 'Mary Shelley, 1818', '', ['The Modern Prometheus']),
  w('Jane Eyre', 'There was no possibility of taking a walk that day.', 'An orphan becomes a governess at Thornfield Hall, and Mr Rochester has a secret in the attic', 'Charlotte Brontë, 1847'),
  w('Wuthering Heights', '1801.—I have just returned from a visit to my landlord—the solitary neighbour that I shall be troubled with.', 'Heathcliff and Cathy, on the Yorkshire moors', 'Emily Brontë, 1847'),
  w('Vanity Fair', 'While the present century was in its teens, and on one sunshiny morning in June, there drove up to the great iron gate of Miss Pinkerton’s academy for young ladies…', 'Becky Sharp climbs through society by any means she can, around the time of Waterloo', 'William Makepeace Thackeray, 1848', 'Vanity Fair (novel)'),
  w('David Copperfield', 'Whether I shall turn out to be the hero of my own life, or whether that station will be held by anybody else, these pages must show.', 'A boy sent to work in a bottle factory grows up to be a writer, meeting Mr Micawber and Uriah Heep', 'Charles Dickens, 1850'),
  w('Moby-Dick', 'Call me Ishmael.', 'Captain Ahab hunts the white whale that took his leg', 'Herman Melville, 1851', '', ['Moby Dick', 'The Whale']),
  w('Bleak House', 'London. Michaelmas term lately over, and the Lord Chancellor sitting in Lincoln’s Inn Hall.', 'A case about a will drags on in the courts for generations, in a London fog', 'Charles Dickens, 1853'),
  w('A Tale of Two Cities', 'It was the best of times, it was the worst of times…', 'London and Paris in the French Revolution; one man goes to the guillotine in another’s place', 'Charles Dickens, 1859'),
  w('Great Expectations', 'My father’s family name being Pirrip, and my Christian name Philip, my infant tongue could make of both names nothing longer or more explicit than Pip.', 'An orphan helps a convict on the marshes, and is later given money by a mystery benefactor', 'Charles Dickens, 1861'),
  w('Little Women', '“Christmas won’t be Christmas without any presents,” grumbled Jo, lying on the rug.', 'Four March sisters grow up in Massachusetts while their father is away at war', 'Louisa May Alcott, 1868'),
  w('Middlemarch', 'Miss Brooke had that kind of beauty which seems to be thrown into relief by poor dress.', 'Dorothea marries a dry old scholar, in a Midlands town around 1830', 'George Eliot, 1871'),
  w('Black Beauty', 'The first place that I can well remember was a large pleasant meadow with a pond of clear water in it.', 'A horse tells his own story, from a happy start to hard years pulling a London cab', 'Anna Sewell, 1877'),
  w('Adventures of Huckleberry Finn', 'You don’t know about me without you have read a book by the name of The Adventures of Tom Sawyer; but that ain’t no matter.', 'A boy and an escaped slave, Jim, go down the Mississippi on a raft', 'Mark Twain, 1884', '', ['Huckleberry Finn', 'Huck Finn', 'The Adventures of Huckleberry Finn']),
  w('Strange Case of Dr Jekyll and Mr Hyde', 'Mr. Utterson the lawyer was a man of a rugged countenance that was never lighted by a smile…', 'A respectable doctor takes a potion that turns him into his own evil side', 'Robert Louis Stevenson, 1886', 'Strange Case of Dr Jekyll and Mr Hyde', ['Dr Jekyll and Mr Hyde', 'Jekyll and Hyde', 'The Strange Case of Dr Jekyll and Mr Hyde', 'Doctor Jekyll and Mister Hyde']),
  w('The Picture of Dorian Gray', 'The studio was filled with the rich odour of roses…', 'A young man stays beautiful while his portrait ages and shows his sins', 'Oscar Wilde, 1890', '', ['Dorian Gray']),
  w('Tess of the d’Urbervilles', 'On an evening in the latter part of May a middle-aged man was walking homeward from Shaston to the village of Marlott…', 'A poor carter’s daughter is told her family descends from knights, and is sent to claim kinship', 'Thomas Hardy, 1891', 'Tess of the d\'Urbervilles', ['Tess', 'Tess of the dUrbervilles', 'Tess of the Durbervilles']),
  w('The Jungle Book', 'It was seven o’clock of a very warm evening in the Seeonee hills when Father Wolf woke up from his day’s rest…', 'A boy raised by wolves, taught by a bear and a panther, and hunted by a tiger', 'Rudyard Kipling, 1894'),
  w('The Time Machine', 'The Time Traveller (for so it will be convenient to speak of him) was expounding a recondite matter to us.', 'An inventor goes to the year 802,701, where the Eloi live above ground and the Morlocks below', 'H. G. Wells, 1895'),
  w('The War of the Worlds', 'No one would have believed in the last years of the nineteenth century that this world was being watched keenly and closely by intelligences greater than man’s…', 'Martians land in Surrey and lay waste to London', 'H. G. Wells, 1898'),
  w('Dracula', '3 May. Bistritz.—Left Munich at 8:35 P. M., on 1st May, arriving at Vienna early next morning…', 'A solicitor travels to a castle in Transylvania to sell a house in England to a count', 'Bram Stoker, 1897'),
  w('Heart of Darkness', 'The Nellie, a cruising yawl, swung to her anchor without a flutter of the sails, and was at rest.', 'A sailor tells of his journey up the Congo to find Mr Kurtz', 'Joseph Conrad, 1899'),
  w('The Hound of the Baskervilles', 'Mr. Sherlock Holmes, who was usually very late in the mornings, save upon those not infrequent occasions when he was up all night, was seated at the breakfast table.', 'A family curse and a spectral beast on Dartmoor', 'Arthur Conan Doyle, 1902', '', ['Hound of the Baskervilles']),
  w('The Call of the Wild', 'Buck did not read the newspapers, or he would have known that trouble was brewing…', 'A dog stolen from California pulls sleds in the Klondike gold rush', 'Jack London, 1903'),
  w('The Wind in the Willows', 'The Mole had been working very hard all the morning, spring-cleaning his little home.', 'Ratty, Badger and the boastful Mr Toad by the river', 'Kenneth Grahame, 1908'),
  w('Peter Pan', 'All children, except one, grow up.', 'Wendy and her brothers fly away to Neverland', 'J. M. Barrie, 1911, first called Peter and Wendy', 'Peter and Wendy', ['Peter and Wendy']),
  w('The Secret Garden', 'When Mary Lennox was sent to Misselthwaite Manor to live with her uncle everybody said she was the most disagreeable-looking child ever seen.', 'A spoilt orphan finds a locked, forgotten garden in Yorkshire', 'Frances Hodgson Burnett, 1911'),
  w('The Thirty-Nine Steps', 'I returned from the City about three o’clock on that May afternoon pretty well disgusted with life.', 'Richard Hannay goes on the run across Scotland after a spy is murdered in his flat', 'John Buchan, 1915', '', ['The 39 Steps', '39 Steps', 'Thirty Nine Steps']),
  w('Ulysses', 'Stately, plump Buck Mulligan came from the stairhead, bearing a bowl of lather on which a mirror and a razor lay crossed.', 'One day in Dublin, 16 June 1904, following Leopold Bloom', 'James Joyce, 1922', 'Ulysses (novel)'),
  w('The Great Gatsby', 'In my younger and more vulnerable years my father gave me some advice that I’ve been turning over in my mind ever since.', 'A mysterious millionaire throws lavish parties on Long Island, hoping Daisy will come', 'F. Scott Fitzgerald, 1925'),
  w('A Christmas Carol', 'Marley was dead: to begin with.', 'A miser is visited by three spirits in one night', 'Charles Dickens, 1843'),
  // Novels translated into English
  w('Don Quixote', 'In a village of La Mancha, the name of which I have no desire to call to mind, there lived not long since one of those gentlemen that keep a lance in the lance-rack…', 'An old gentleman reads so many tales of chivalry that he sets out as a knight, tilting at windmills', 'Miguel de Cervantes, 1605; translated by John Ormsby', '', ['Don Quijote', 'Don Quixote de la Mancha']),
  w('Madame Bovary', 'We were in class when the head-master came in, followed by a “new fellow,” not wearing the school uniform, and a school servant carrying a large desk.', 'A doctor’s wife in Normandy, bored with her marriage, falls into debt and affairs', 'Gustave Flaubert, 1856; translated by Eleanor Marx-Aveling'),
  w('Crime and Punishment', 'On an exceptionally hot evening early in July a young man came out of the garret in which he lodged in S. Place and walked slowly, as though in hesitation, towards K. bridge.', 'A poor student in St Petersburg kills a pawnbroker with an axe', 'Fyodor Dostoevsky, 1866; translated by Constance Garnett'),
  w('Anna Karenina', 'Happy families are all alike; every unhappy family is unhappy in its own way.', 'A married woman falls for Count Vronsky, and the ending comes at a railway station', 'Leo Tolstoy, 1878; translated by Constance Garnett'),
  w('The Metamorphosis', 'When Gregor Samsa woke one morning from troubled dreams, he found himself changed in his bed into a monstrous insect.', 'A travelling salesman can no longer support his family', 'Franz Kafka, 1915', '', ['Metamorphosis', 'Die Verwandlung']),
  w('The Trial', 'Someone must have slandered Josef K., for one morning, without having done anything wrong, he was arrested.', 'A bank clerk is prosecuted by a court he can never reach, for a crime he’s never told', 'Franz Kafka, 1925', 'The Trial', ['Der Process', 'Der Prozess']),
  // Poems
  poem('The Canterbury Tales', 'Whan that Aprill with his shoures soote…', 'Pilgrims on their way to a cathedral tell stories to win a free supper', 'Geoffrey Chaucer, about 1400', '', ['Canterbury Tales', 'General Prologue', 'The General Prologue']),
  poem('Inferno', 'Midway upon the journey of our life / I found myself within a forest dark…', 'The poet is led down through the circles of Hell by Virgil', 'Dante Alighieri, about 1320; translated by Henry Wadsworth Longfellow', 'Inferno (Dante)', ['The Inferno', 'Dante’s Inferno', 'Divine Comedy', 'The Divine Comedy']),
  poem('The Iliad', 'Sing, O goddess, the anger of Achilles son of Peleus, that brought countless ills upon the Achaeans.', 'The Greeks besiege Troy, and Hector is killed', 'Homer, about the 8th century BC; translated by Samuel Butler', 'Iliad', ['Iliad']),
  poem('The Odyssey', 'Tell me, O muse, of that ingenious hero who travelled far and wide after he had sacked the famous town of Troy.', 'Ten years getting home from the Trojan War, past the Cyclops and the Sirens', 'Homer, about the 8th century BC; translated by Samuel Butler', 'Odyssey', ['Odyssey']),
  poem('Sonnet 18', 'Shall I compare thee to a summer’s day?', 'Thou art more lovely and more temperate', 'William Shakespeare, 1609', 'Sonnet 18', ['Shakespeare’s Sonnet 18', 'Shakespeares Sonnet 18']),
  poem('Paradise Lost', 'Of Man’s first disobedience, and the fruit / Of that forbidden tree…', 'Satan’s rebellion, and the fall of Adam and Eve', 'John Milton, 1667'),
  poem('Elegy Written in a Country Churchyard', 'The curfew tolls the knell of parting day…', 'The poet thinks about the humble villagers buried around him', 'Thomas Gray, 1751', '', ['Elegy in a Country Churchyard', 'Gray’s Elegy', 'Grays Elegy', 'Elegy']),
  poem('Ozymandias', 'I met a traveller from an antique land…', 'A ruined statue of a king in the desert: “Look on my works, ye Mighty, and despair!”', 'Percy Bysshe Shelley, 1818'),
  poem('Ode to a Nightingale', 'My heart aches, and a drowsy numbness pains / My sense, as though of hemlock I had drunk…', 'The poet longs to fade away with a bird singing in the dark', 'John Keats, 1819'),
  poem('Ode on a Grecian Urn', 'Thou still unravish’d bride of quietness…', 'Beauty is truth, truth beauty', 'John Keats, 1819'),
  poem('To Autumn', 'Season of mists and mellow fruitfulness…', 'Ripening fruit, gleaners and swallows gathering', 'John Keats, 1819', '', ['Ode to Autumn']),
  poem('The Lady of Shalott', 'On either side the river lie / Long fields of barley and of rye…', 'A woman under a curse sees the world only in a mirror, until Sir Lancelot rides by', 'Alfred, Lord Tennyson, 1832 and 1842', '', ['Lady of Shalott']),
  poem('The Raven', 'Once upon a midnight dreary, while I pondered, weak and weary…', 'A bird taps at a grieving man’s door and will say only one word', 'Edgar Allan Poe, 1845'),
  poem('The Charge of the Light Brigade', 'Half a league, half a league, / Half a league onward…', 'Six hundred cavalrymen ride into the valley of death at Balaclava', 'Alfred, Lord Tennyson, 1854', '', ['Charge of the Light Brigade']),
  poem('Song of Myself', 'I celebrate myself, and sing myself…', 'A long, free-flowing hymn to the poet, America and everyone in it', 'Walt Whitman, 1855, in Leaves of Grass', '', ['Leaves of Grass']),
  poem('Dover Beach', 'The sea is calm to-night.', 'A man at a window hears the tide and thinks of faith ebbing away', 'Matthew Arnold, 1867'),
  poem('Jabberwocky', '’Twas brillig, and the slithy toves / Did gyre and gimble in the wabe…', 'A boy slays a monster with his vorpal sword', 'Lewis Carroll, 1871, in Through the Looking-Glass'),
  poem('Invictus', 'Out of the night that covers me, / Black as the pit from pole to pole…', 'I am the master of my fate, I am the captain of my soul', 'William Ernest Henley, 1888'),
  poem('The Soldier', 'If I should die, think only this of me…', 'There’s some corner of a foreign field that is for ever England', 'Rupert Brooke, 1914'),
  poem('Dulce et Decorum Est', 'Bent double, like old beggars under sacks…', 'A gas attack in the trenches, and the old lie told to children', 'Wilfred Owen, written 1917, published 1920'),
];
