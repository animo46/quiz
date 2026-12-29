// Film Directors: name the director from three of their films. The line under the films says a little more, and
// never names them.
//
// An entry: director(name, three films, a line about them, other accepted answers).
import { item } from '../../js/shared/clues.js';

const director = (name, films, about, forms = []) => item(name, films, about, forms);

export const PAGES = [
  {
    id: 'classics', title: 'The classics', years: '1920s to 1960s', colour: 'slate',
    entries: [
      director('Charlie Chaplin', 'The Kid, Modern Times, The Great Dictator', 'British; he starred in them too, often as the Little Tramp', ['Charles Chaplin', 'Chaplin']),
      director('Fritz Lang', 'Metropolis, M, The Big Heat', 'Austrian; he left Germany after the Nazis came to power', ['Lang']),
      director('John Ford', 'Stagecoach, The Grapes of Wrath, The Searchers', 'American; he won four Oscars for directing, more than anyone', ['Ford']),
      director('Frank Capra', 'It Happened One Night, Mr. Smith Goes to Washington, It’s a Wonderful Life', 'Born in Sicily, raised in Los Angeles', ['Capra']),
      director('Alfred Hitchcock', 'The 39 Steps, Rear Window, The Birds', 'From Leytonstone; he can be spotted in most of his own films', ['Hitchcock']),
      director('Orson Welles', 'Citizen Kane, The Magnificent Ambersons, Touch of Evil', 'American; he frightened listeners with The War of the Worlds on the radio first', ['Welles']),
      director('Billy Wilder', 'Double Indemnity, Sunset Boulevard, The Apartment', 'Born in what is now Poland; he wrote his films too', ['Wilder']),
      director('David Lean', 'Brief Encounter, The Bridge on the River Kwai, Lawrence of Arabia', 'From Croydon; he started as a film editor', ['Lean']),
      director('Akira Kurosawa', 'Rashomon, Seven Samurai, Ran', 'Japanese; several of his films were remade as westerns', ['Kurosawa']),
      director('Ingmar Bergman', 'The Seventh Seal, Wild Strawberries, Persona', 'Swedish; he spent his last years on the island of Fårö', ['Bergman']),
      director('Federico Fellini', 'La Strada, La Dolce Vita, 8½', 'Italian; one of his characters gave us the word paparazzi', ['Fellini']),
      director('François Truffaut', 'The 400 Blows, Jules and Jim, Day for Night', 'French; a critic first, and one of the founders of the New Wave', ['Francois Truffaut', 'Truffaut']),
      director('Sergio Leone', 'A Fistful of Dollars, Once Upon a Time in the West, Once Upon a Time in America', 'Italian; he made the spaghetti western famous', ['Leone']),
    ],
  },
  {
    id: 'new-hollywood', title: 'New Hollywood', years: '1960s to 1980s', colour: 'sand',
    entries: [
      director('Stanley Kubrick', 'Dr. Strangelove, 2001: A Space Odyssey, The Shining', 'American; he lived and worked in England for almost 40 years', ['Kubrick']),
      director('Mel Brooks', 'The Producers, Blazing Saddles, Young Frankenstein', 'American; he won an Emmy, a Grammy, an Oscar and a Tony', ['Brooks']),
      director('Woody Allen', 'Annie Hall, Manhattan, Hannah and Her Sisters', 'American; he usually stars as a nervous New Yorker', ['Allen']),
      director('Francis Ford Coppola', 'The Godfather, The Conversation, Apocalypse Now', 'American; his daughter Sofia and nephew Nicolas Cage are in films too', ['Coppola', 'Francis Coppola']),
      director('Martin Scorsese', 'Taxi Driver, Raging Bull, The Departed', 'American; he’s made ten films with Robert De Niro', ['Scorsese']),
      director('Steven Spielberg', 'Jaws, E.T. the Extra-Terrestrial, Schindler’s List', 'American; he’s made more money at the cinema than any other director', ['Spielberg']),
      director('George Lucas', 'THX 1138, American Graffiti, Star Wars', 'American; he sold his film company to Disney in 2012', ['Lucas']),
      director('Ridley Scott', 'Alien, Blade Runner, Gladiator', 'From South Shields; his younger brother Tony made Top Gun', ['Ridley']),
      director('John Hughes', 'Sixteen Candles, The Breakfast Club, Ferris Bueller’s Day Off', 'American; the king of 1980s teenage films, set near Chicago', ['Hughes']),
      director('James Cameron', 'The Terminator, Titanic, Avatar', 'Canadian; he has dived to the deepest point in the ocean on his own', ['Cameron']),
      director('Clint Eastwood', 'Unforgiven, Million Dollar Baby, Gran Torino', 'American; he became famous as the Man with No Name', ['Eastwood']),
    ],
  },
  {
    id: 'modern', title: 'Since the 1990s', years: '1990s to present day', colour: 'pink',
    entries: [
      director('Joel and Ethan Coen', 'Fargo, The Big Lebowski, No Country for Old Men', 'American brothers from Minnesota, who write their films together', ['The Coen Brothers', 'Coen Brothers', 'The Coens', 'Coens', 'Joel Coen', 'Ethan Coen', 'Coen']),
      director('Tim Burton', 'Beetlejuice, Edward Scissorhands, Sweeney Todd', 'American; his films are gothic and often star Johnny Depp', ['Burton']),
      director('Spike Lee', 'Do the Right Thing, Malcolm X, BlacKkKlansman', 'American; his films are set in and around Brooklyn, mostly', []),
      director('Quentin Tarantino', 'Reservoir Dogs, Pulp Fiction, Django Unchained', 'American; he worked in a video shop first', ['Tarantino']),
      director('Peter Jackson', 'Heavenly Creatures, The Lord of the Rings, The Hobbit', 'From New Zealand, where he made all of them', []),
      director('Jane Campion', 'The Piano, Bright Star, The Power of the Dog', 'From New Zealand; the first woman to win the Palme d’Or', ['Campion']),
      director('Ang Lee', 'Sense and Sensibility, Brokeback Mountain, Life of Pi', 'Born in Taiwan; he has won the Oscar for directing twice', []),
      director('David Fincher', 'Se7en, Fight Club, The Social Network', 'American; he made music videos for Madonna first', ['Fincher']),
      director('Baz Luhrmann', 'Strictly Ballroom, Moulin Rouge!, The Great Gatsby', 'Australian; his films are big and full of music', ['Luhrmann', 'Baz Luhrman']),
      director('Wes Anderson', 'Rushmore, The Royal Tenenbaums, The Grand Budapest Hotel', 'American; his films are neat, symmetrical and pastel-coloured', []),
      director('Paul Thomas Anderson', 'Boogie Nights, There Will Be Blood, Phantom Thread', 'American; he grew up in the San Fernando Valley, where several are set', ['PT Anderson', 'P. T. Anderson']),
      director('Christopher Nolan', 'Memento, Inception, Oppenheimer', 'From London; he likes to film on film, not digital', ['Nolan']),
      director('Kathryn Bigelow', 'Point Break, The Hurt Locker, Zero Dark Thirty', 'American; the first woman to win the Oscar for Best Director', ['Bigelow']),
      director('Greta Gerwig', 'Lady Bird, Little Women, Barbie', 'American; she acted before she directed', ['Gerwig']),
      director('Jordan Peele', 'Get Out, Us, Nope', 'American; he was half of a TV comedy double act first', ['Peele']),
    ],
  },
  {
    id: 'britain-and-beyond', title: 'Britain and beyond', years: '1960s to present day', colour: 'teal',
    entries: [
      director('Ken Loach', 'Kes, Riff-Raff, The Wind That Shakes the Barley', 'From Nuneaton; he has won the Palme d’Or twice', ['Loach']),
      director('Mike Leigh', 'Secrets and Lies, Vera Drake, Mr. Turner', 'From Salford; his actors make up their parts in rehearsal', ['Leigh']),
      director('Danny Boyle', 'Trainspotting, 28 Days Later, Slumdog Millionaire', 'From Radcliffe; he directed the opening of the London Olympics', ['Boyle']),
      director('Richard Curtis', 'Love Actually, The Boat That Rocked, About Time', 'Born in New Zealand; he also wrote Four Weddings and a Funeral', ['Curtis']),
      director('Guy Ritchie', 'Snatch, Sherlock Holmes, The Gentlemen', 'English; his films are full of London gangsters', ['Ritchie']),
      director('Sam Mendes', 'American Beauty, Skyfall, 1917', 'From Reading; he ran the Donmar Warehouse theatre', ['Mendes']),
      director('Steve McQueen', 'Hunger, Shame, 12 Years a Slave', 'From London; an artist who won the Turner Prize, not the actor', ['McQueen']),
      director('Pedro Almodóvar', 'Women on the Verge of a Nervous Breakdown, All About My Mother, Volver', 'Spanish; his films are bright, and mostly about women', ['Pedro Almodovar', 'Almodovar', 'Almodóvar']),
      director('Hayao Miyazaki', 'My Neighbour Totoro, Spirited Away, The Boy and the Heron', 'Japanese; he started Studio Ghibli, and draws by hand', ['Miyazaki']),
      director('Guillermo del Toro', 'Pan’s Labyrinth, The Shape of Water, Crimson Peak', 'Mexican; his films are full of monsters', ['Del Toro']),
      director('Alfonso Cuarón', 'Y Tu Mamá También, Gravity, Roma', 'Mexican; he also made the third Harry Potter film', ['Alfonso Cuaron', 'Cuaron', 'Cuarón']),
      director('Bong Joon-ho', 'Memories of Murder, Snowpiercer, Parasite', 'South Korean; he won four Oscars in one night', ['Bong Joon Ho', 'Bong']),
      director('Denis Villeneuve', 'Arrival, Blade Runner 2049, Dune', 'Canadian, from Quebec', ['Villeneuve']),
    ],
  },
];
