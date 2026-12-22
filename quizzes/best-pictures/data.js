// Every winner of the Academy Award for Best Picture. The year is the one the film is listed under at the
// Oscars, so the award itself was given early the next year. After each ceremony, add the new winner to the
// last page here, with its article in wiki.js, and raise the size in tools/check-quizzes.mjs.
//
// An entry: film(year, title, clue, director, other accepted answers).
import { item } from '../../js/shared/clues.js';

const film = (year, title, clue, director, forms = []) => item(title, clue, `${year}, directed by ${director}`, forms);

export const PAGES = [
  {
    id: '1920s-30s', title: 'The first years', years: '1927 to 1939', colour: 'slate',
    entries: [
      film('1927/28', 'Wings', 'Two First World War pilots love the same woman; silent', 'William A. Wellman'),
      film('1928/29', 'The Broadway Melody', 'Two sisters take their act to New York; the first musical to win', 'Harry Beaumont'),
      film('1929/30', 'All Quiet on the Western Front', 'German schoolboys join up, and find out what the trenches are like', 'Lewis Milestone'),
      film('1930/31', 'Cimarron', 'A family in the Oklahoma land rush', 'Wesley Ruggles'),
      film('1931/32', 'Grand Hotel', 'Greta Garbo wants to be alone, in Berlin', 'Edmund Goulding'),
      film('1932/33', 'Cavalcade', 'A London family from the Boer War on, from Noël Coward’s play', 'Frank Lloyd'),
      film(1934, 'It Happened One Night', 'A runaway heiress, a reporter and a blanket hung between the beds', 'Frank Capra'),
      film(1935, 'Mutiny on the Bounty', 'Captain Bligh is put off his ship', 'Frank Lloyd', ['The Mutiny on the Bounty']),
      film(1936, 'The Great Ziegfeld', 'The life of the showman behind the Follies', 'Robert Z. Leonard', ['Ziegfeld']),
      film(1937, 'The Life of Emile Zola', 'The French writer who defended Captain Dreyfus', 'William Dieterle', ['Emile Zola']),
      film(1938, 'You Can’t Take It with You', 'A banker’s son falls for the daughter of a very odd family', 'Frank Capra'),
      film(1939, 'Gone with the Wind', 'Scarlett and Rhett, in the American Civil War', 'Victor Fleming'),
    ],
  },
  {
    id: '1940s', title: 'The 1940s', years: '1940 to 1949', colour: 'sand',
    entries: [
      film(1940, 'Rebecca', 'A second wife is haunted by the first, at Manderley', 'Alfred Hitchcock'),
      film(1941, 'How Green Was My Valley', 'A Welsh mining family; it beat Citizen Kane', 'John Ford'),
      film(1942, 'Mrs. Miniver', 'An English housewife gets through the Blitz', 'William Wyler', ['Mrs Miniver', 'Miniver']),
      film(1943, 'Casablanca', 'Rick’s bar, letters of transit and As Time Goes By', 'Michael Curtiz'),
      film(1944, 'Going My Way', 'Bing Crosby as a singing priest', 'Leo McCarey'),
      film(1945, 'The Lost Weekend', 'Four days in the life of an alcoholic writer', 'Billy Wilder'),
      film(1946, 'The Best Years of Our Lives', 'Three men come home from the Second World War', 'William Wyler'),
      film(1947, 'Gentleman’s Agreement', 'Gregory Peck pretends to be Jewish to write about prejudice', 'Elia Kazan'),
      film(1948, 'Hamlet', 'Laurence Olivier as the prince of Denmark', 'Laurence Olivier'),
      film(1949, 'All the King’s Men', 'The rise and fall of a Southern politician', 'Robert Rossen'),
    ],
  },
  {
    id: '1950s', title: 'The 1950s', years: '1950 to 1959', colour: 'pink',
    entries: [
      film(1950, 'All About Eve', 'Bette Davis: “Fasten your seatbelts, it’s going to be a bumpy night”', 'Joseph L. Mankiewicz'),
      film(1951, 'An American in Paris', 'Gene Kelly paints, and dances to Gershwin', 'Vincente Minnelli', ['American in Paris']),
      film(1952, 'The Greatest Show on Earth', 'Life in a travelling circus', 'Cecil B. DeMille', ['Greatest Show on Earth']),
      film(1953, 'From Here to Eternity', 'A kiss in the surf in Hawaii, just before Pearl Harbor', 'Fred Zinnemann'),
      film(1954, 'On the Waterfront', 'Marlon Brando: “I coulda been a contender”', 'Elia Kazan'),
      film(1955, 'Marty', 'A lonely butcher from the Bronx finds love', 'Delbert Mann'),
      film(1956, 'Around the World in 80 Days', 'Phileas Fogg takes a bet', 'Michael Anderson', ['Around the World in Eighty Days']),
      film(1957, 'The Bridge on the River Kwai', 'British prisoners of war build a railway crossing, and whistle', 'David Lean', ['Bridge on the River Kwai', 'Bridge over the River Kwai', 'River Kwai']),
      film(1958, 'Gigi', 'A Paris girl is trained for a life she doesn’t want; Thank Heaven for Little Girls', 'Vincente Minnelli'),
      film(1959, 'Ben-Hur', 'Charlton Heston and a chariot race', 'William Wyler', ['Ben Hur']),
    ],
  },
  {
    id: '1960s', title: 'The 1960s', years: '1960 to 1969', colour: 'yellow',
    entries: [
      film(1960, 'The Apartment', 'Jack Lemmon lends his home to his bosses for their affairs', 'Billy Wilder'),
      film(1961, 'West Side Story', 'The Jets, the Sharks, and a love story from Shakespeare', 'Robert Wise and Jerome Robbins'),
      film(1962, 'Lawrence of Arabia', 'Peter O’Toole in the desert', 'David Lean'),
      film(1963, 'Tom Jones', 'Albert Finney as Henry Fielding’s foundling', 'Tony Richardson'),
      film(1964, 'My Fair Lady', 'A professor teaches a flower seller to speak', 'George Cukor'),
      film(1965, 'The Sound of Music', 'A nun, a captain and seven children, in Salzburg', 'Robert Wise', ['Sound of Music']),
      film(1966, 'A Man for All Seasons', 'Thomas More stands up to Henry VIII', 'Fred Zinnemann', ['Man for All Seasons']),
      film(1967, 'In the Heat of the Night', 'Sidney Poitier: “They call me Mister Tibbs!”', 'Norman Jewison', ['Heat of the Night']),
      film(1968, 'Oliver!', 'A boy asks for more, in song', 'Carol Reed', ['Oliver']),
      film(1969, 'Midnight Cowboy', 'A Texan and a conman scrape by in New York; the only X-rated winner', 'John Schlesinger'),
    ],
  },
  {
    id: '1970s', title: 'The 1970s', years: '1970 to 1979', colour: 'orange',
    entries: [
      film(1970, 'Patton', 'George C. Scott as an American tank general', 'Franklin J. Schaffner'),
      film(1971, 'The French Connection', 'Popeye Doyle chases a train, by car', 'William Friedkin', ['French Connection']),
      film(1972, 'The Godfather', 'Marlon Brando makes an offer he can’t refuse', 'Francis Ford Coppola', ['Godfather', 'The Godfather Part I', 'The Godfather 1']),
      film(1973, 'The Sting', 'Paul Newman and Robert Redford con a gangster', 'George Roy Hill'),
      film(1974, 'The Godfather Part II', 'The only sequel to a winner to win as well', 'Francis Ford Coppola', ['The Godfather 2', 'Godfather 2', 'The Godfather Part 2', 'Godfather II', 'Godfather Part II', 'Godfather Part 2', 'The Godfather Part Two']),
      film(1975, 'One Flew Over the Cuckoo’s Nest', 'Jack Nicholson takes on Nurse Ratched', 'Miloš Forman', ['One Flew Over the Cuckoos Nest', 'Cuckoo’s Nest']),
      film(1976, 'Rocky', 'A Philadelphia boxer gets a shot at the title', 'John G. Avildsen'),
      film(1977, 'Annie Hall', 'Diane Keaton, a neurotic comedian and a lobster', 'Woody Allen'),
      film(1978, 'The Deer Hunter', 'Steelworkers go to Vietnam, and Russian roulette', 'Michael Cimino', ['Deer Hunter']),
      film(1979, 'Kramer vs. Kramer', 'Divorced parents fight over their son', 'Robert Benton', ['Kramer versus Kramer', 'Kramer v Kramer']),
    ],
  },
  {
    id: '1980s', title: 'The 1980s', years: '1980 to 1989', colour: 'teal',
    entries: [
      film(1980, 'Ordinary People', 'A family after the drowning of a son; it beat Raging Bull', 'Robert Redford'),
      film(1981, 'Chariots of Fire', 'British runners at the 1924 Olympics, on a beach in slow motion', 'Hugh Hudson'),
      film(1982, 'Gandhi', 'Ben Kingsley leads India to independence', 'Richard Attenborough'),
      film(1983, 'Terms of Endearment', 'Shirley MacLaine and Debra Winger as mother and daughter', 'James L. Brooks'),
      film(1984, 'Amadeus', 'Salieri says he killed Mozart', 'Miloš Forman'),
      film(1985, 'Out of Africa', 'Meryl Streep had a farm at the foot of the Ngong Hills', 'Sydney Pollack'),
      film(1986, 'Platoon', 'Charlie Sheen in Vietnam, between two sergeants', 'Oliver Stone'),
      film(1987, 'The Last Emperor', 'Puyi, who ruled China at two', 'Bernardo Bertolucci', ['Last Emperor']),
      film(1988, 'Rain Man', 'Two brothers on the road, one of them counting cards', 'Barry Levinson', ['Rainman']),
      film(1989, 'Driving Miss Daisy', 'Morgan Freeman at the wheel, Jessica Tandy in the back', 'Bruce Beresford'),
    ],
  },
  {
    id: '1990s', title: 'The 1990s', years: '1990 to 1999', colour: 'blue',
    entries: [
      film(1990, 'Dances with Wolves', 'A Union soldier joins the Lakota', 'Kevin Costner'),
      film(1991, 'The Silence of the Lambs', 'Clarice asks Hannibal Lecter for help', 'Jonathan Demme', ['Silence of the Lambs']),
      film(1992, 'Unforgiven', 'An old gunslinger takes one last job', 'Clint Eastwood', ['The Unforgiven']),
      film(1993, 'Schindler’s List', 'A factory owner saves more than a thousand Jews', 'Steven Spielberg'),
      film(1994, 'Forrest Gump', 'Life is like a box of chocolates', 'Robert Zemeckis'),
      film(1995, 'Braveheart', 'William Wallace, with a blue face', 'Mel Gibson'),
      film(1996, 'The English Patient', 'A burned man in an Italian villa remembers the desert', 'Anthony Minghella', ['English Patient']),
      film(1997, 'Titanic', 'Jack, Rose and an iceberg', 'James Cameron'),
      film(1998, 'Shakespeare in Love', 'Gwyneth Paltrow dresses as a man to act in Romeo and Juliet', 'John Madden'),
      film(1999, 'American Beauty', 'Kevin Spacey, a suburb and a plastic bag in the wind', 'Sam Mendes'),
    ],
  },
  {
    id: '2000s', title: 'The 2000s', years: '2000 to 2009', colour: 'mint',
    entries: [
      film(2000, 'Gladiator', 'Are you not entertained?', 'Ridley Scott'),
      film(2001, 'A Beautiful Mind', 'Russell Crowe as the mathematician John Nash', 'Ron Howard', ['Beautiful Mind']),
      film(2002, 'Chicago', 'Murder, fame and all that jazz', 'Rob Marshall'),
      film(2003, 'The Lord of the Rings: The Return of the King', 'Eleven Oscars, and the end of the ring', 'Peter Jackson', ['The Return of the King', 'Return of the King', 'Lord of the Rings', 'The Lord of the Rings', 'Lord of the Rings Return of the King', 'LOTR']),
      film(2004, 'Million Dollar Baby', 'Hilary Swank trains as a boxer', 'Clint Eastwood'),
      film(2005, 'Crash', 'Los Angeles strangers collide; it beat Brokeback Mountain', 'Paul Haggis'),
      film(2006, 'The Departed', 'A mole in the police and a mole in the Boston mob', 'Martin Scorsese', ['Departed']),
      film(2007, 'No Country for Old Men', 'A killer who tosses a coin, and has a terrible haircut', 'Joel and Ethan Coen'),
      film(2008, 'Slumdog Millionaire', 'A boy from Mumbai knows every answer', 'Danny Boyle'),
      film(2009, 'The Hurt Locker', 'A bomb disposal team in Iraq; the first winner made by a woman', 'Kathryn Bigelow', ['Hurt Locker']),
    ],
  },
  {
    id: '2010s', title: 'The 2010s', years: '2010 to 2019', colour: 'lilac',
    entries: [
      film(2010, 'The King’s Speech', 'Colin Firth has a stammer', 'Tom Hooper', ['King’s Speech']),
      film(2011, 'The Artist', 'Black and white, French and nearly silent', 'Michel Hazanavicius'),
      film(2012, 'Argo', 'A fake film gets six Americans out of Iran', 'Ben Affleck'),
      film(2013, '12 Years a Slave', 'Solomon Northup, a free man, is kidnapped and sold', 'Steve McQueen', ['Twelve Years a Slave']),
      film(2014, 'Birdman', 'Michael Keaton, once a superhero, tries Broadway', 'Alejandro G. Iñárritu', ['Birdman or The Unexpected Virtue of Ignorance']),
      film(2015, 'Spotlight', 'The Boston Globe uncovers abuse in the Catholic Church', 'Tom McCarthy'),
      film(2016, 'Moonlight', 'Three chapters of a life in Miami; La La Land was read out first', 'Barry Jenkins'),
      film(2017, 'The Shape of Water', 'A cleaner falls in love with an amphibious man', 'Guillermo del Toro', ['Shape of Water']),
      film(2018, 'Green Book', 'A pianist and his driver tour the South in 1962', 'Peter Farrelly', ['The Green Book']),
      film(2019, 'Parasite', 'A poor Seoul family moves in on a rich one; the first winner not in English', 'Bong Joon-ho'),
    ],
  },
  {
    id: '2020s', title: 'The 2020s', years: '2020 to present day', colour: 'green',
    entries: [
      film(2020, 'Nomadland', 'Frances McDormand lives in a van', 'Chloé Zhao'),
      film(2021, 'CODA', 'The only hearing person in a deaf family wants to sing', 'Sian Heder'),
      film(2022, 'Everything Everywhere All at Once', 'A launderette owner jumps between universes', 'Daniel Kwan and Daniel Scheinert', ['Everything Everywhere']),
      film(2023, 'Oppenheimer', 'The father of the atomic bomb', 'Christopher Nolan'),
      film(2024, 'Anora', 'A Brooklyn stripper marries a Russian oligarch’s son', 'Sean Baker'),
      film(2025, 'One Battle After Another', 'Leonardo DiCaprio as a washed-up revolutionary looking for his daughter', 'Paul Thomas Anderson'),
    ],
  },
];
