// Every winner of the Academy Award for Best Picture. The year is the one the film is listed under at the
// Oscars, so the award itself was given early the next year. After each ceremony, add the new winner to the
// last page here, with its article in wiki.js, and raise the size in tools/check-rounds.mjs.
//
// Each has five clues, the hardest first: four here, and the year and director, which come third. No clue contains
// the title.
//
// An entry: film(year, title, [four clues], director, other accepted answers).
import { withClues } from '../../js/shared/clues.js';

const film = (year, title, [a, b, c, last], director, forms) => {
  const made = `${year}, directed by ${director}`;
  return withClues(title, [a, b, made, c, last], made, forms);
};

export const PAGES = [
  {
    id: '1920s-30s', title: 'The first years', years: '1927 to 1939', colour: 'slate',
    entries: [
      film('1927/28', 'Wings', ['The US Army lent it thousands of soldiers, and planes', 'Gary Cooper is in it for a couple of minutes', 'Clara Bow is the girl next door', 'Two First World War pilots love the same woman; silent'], 'William A. Wellman'),
      film('1928/29', 'The Broadway Melody', ['It won nothing else at the Oscars', 'Charles King, Anita Page and Bessie Love starred', '“You Were Meant for Me” is one of its songs', 'Two sisters take their act to New York; the first musical to win'], 'Harry Beaumont'),
      film('1929/30', 'All Quiet on the Western Front', ['Nazis let off stink bombs and let mice loose at a showing in Berlin', 'Its last scene has a hand reaching for a butterfly', 'It’s from Erich Maria Remarque’s novel', 'German schoolboys join up, and find out what the trenches are like'], 'Lewis Milestone'),
      film('1930/31', 'Cimarron', ['It lost money, though the critics liked it', 'Irene Dunne starred, in a story by Edna Ferber', 'It was the first western to win', 'A family in the Oklahoma land rush'], 'Wesley Ruggles'),
      film('1931/32', 'Grand Hotel', ['It wasn’t nominated for any other Oscar', 'A jewel thief, a dying bookkeeper and a ballerina cross paths', 'Joan Crawford and two Barrymores star in it too', 'Greta Garbo wants to be alone, in Berlin'], 'Edmund Goulding'),
      film('1932/33', 'Cavalcade', ['A honeymoon couple in it turn out to be on the Titanic', 'It’s about the Marryots upstairs and the Bridges downstairs', 'It starts on New Year’s Eve in 1899', 'A London family from the Boer War on, from Noël Coward’s play'], 'Frank Lloyd'),
      film(1934, 'It Happened One Night', ['Its leading lady was about to catch a train when she was told she’d won', 'It was the first film to win all five of the biggest Oscars', 'Claudette Colbert stops a car by showing her leg to the driver, as Clark Gable looks on', 'A runaway heiress, a reporter and a blanket hung between the beds'], 'Frank Capra'),
      film(1935, 'Mutiny on the Bounty', ['Three of its actors were up for Best Actor, and none of them won', 'It won only the one Oscar', 'Clark Gable is Fletcher Christian, and Charles Laughton his captain', 'Captain Bligh is put off his ship'], 'Frank Lloyd', ['The Mutiny on the Bounty']),
      film(1936, 'The Great Ziegfeld', ['One of its sets was a huge spiral like a wedding cake', 'Luise Rainer won an Oscar for it, helped by one telephone call', 'William Powell and Myrna Loy star, but not as detectives this time', 'The life of the showman behind the Follies'], 'Robert Z. Leonard', ['Ziegfeld']),
      film(1937, 'The Life of Emile Zola', ['It’s about anti-Semitism, but nobody says the word “Jew”', 'Paul Muni starred, a year after an Oscar for playing Louis Pasteur', '“J’accuse…!”', 'The French writer who defended Captain Dreyfus'], 'William Dieterle', ['Emile Zola']),
      film(1938, 'You Can’t Take It with You', ['It’s from a play by Kaufman and Hart', 'People in it make fireworks in the cellar', 'James Stewart and Jean Arthur are the couple', 'A banker’s son falls for the daughter of a very odd family'], 'Frank Capra'),
      film(1939, 'Gone with the Wind', ['Three directors worked on it', 'Old film sets were burned for one of its biggest scenes', 'Hattie McDaniel was the first Black person to win an Oscar, for this', 'Scarlett and Rhett, in the American Civil War'], 'Victor Fleming'),
    ],
  },
  {
    id: '1940s', title: 'The 1940s', years: '1940 to 1949', colour: 'sand',
    entries: [
      film(1940, 'Rebecca', ['It was its director’s first Hollywood film', 'We’re never told its heroine’s name', 'Joan Fontaine and Laurence Olivier star', 'A second wife is haunted by the first, at Manderley'], 'Alfred Hitchcock'),
      film(1941, 'How Green Was My Valley', ['Its village was built in California, because of the war', 'Roddy McDowall plays the youngest son', 'Maureen O’Hara loves the minister, but marries the mine owner’s son', 'A Welsh mining family; it beat Citizen Kane'], 'John Ford'),
      film(1942, 'Mrs. Miniver', ['Churchill thought that it did a lot for the war effort', 'There’s a rose with the same name as its heroine', 'Greer Garson finds a German airman in her garden', 'An English housewife gets through the Blitz'], 'William Wyler', ['Mrs Miniver', 'Miniver']),
      film(1943, 'Casablanca', ['It was based on a play that nobody had put on', 'Many of its cast had fled from the Nazis', 'Humphrey Bogart and Ingrid Bergman will always have Paris', 'Rick’s bar, letters of transit and As Time Goes By'], 'Michael Curtiz'),
      film(1944, 'Going My Way', ['One of its actors was up for two Oscars for the same part', '“Swinging on a Star” is one of its songs', 'A young man is sent to sort out a New York parish and its street boys', 'Bing Crosby as a singing priest'], 'Leo McCarey'),
      film(1945, 'The Lost Weekend', ['The drinks trade is said to have offered millions to stop it coming out', 'Its music uses a theremin', 'Ray Milland tries to pawn his typewriter', 'Four days in the life of an alcoholic writer'], 'Billy Wilder'),
      film(1946, 'The Best Years of Our Lives', ['One of its cast won two Oscars for the same part', 'Harold Russell, who had lost both hands in the army, plays a sailor', 'Fredric March, Myrna Loy and Dana Andrews star', 'Three men come home from the Second World War'], 'William Wyler'),
      film(1947, 'Gentleman’s Agreement', ['Its star’s agent told him not to do it', 'Celeste Holm won an Oscar for it', 'It’s about hotels and clubs that quietly turn some people away', 'Gregory Peck pretends to be Jewish to write about prejudice'], 'Elia Kazan'),
      film(1948, 'Hamlet', ['It was the first film not made in America to win', 'Jean Simmons was nominated for it', 'It leaves out Rosencrantz and Guildenstern', 'Laurence Olivier as the prince of Denmark'], 'Laurence Olivier'),
      film(1949, 'All the King’s Men', ['Mercedes McCambridge won an Oscar with her first film', 'It was remade in 2006, with Sean Penn', 'Broderick Crawford’s Willie Stark is a lot like Huey Long', 'The rise and fall of a Southern politician'], 'Robert Rossen'),
    ],
  },
  {
    id: '1950s', title: 'The 1950s', years: '1950 to 1959', colour: 'pink',
    entries: [
      film(1950, 'All About Eve', ['It had 14 nominations, a record at the time', 'Marilyn Monroe has a small part', 'An ageing stage star takes in a fan, who wants her life', 'Bette Davis: “Fasten your seatbelts, it’s going to be a bumpy night”'], 'Joseph L. Mankiewicz'),
      film(1951, 'An American in Paris', ['It ends with a ballet about 17 minutes long', 'It was Leslie Caron’s first film', '“I Got Rhythm” and “’S Wonderful” are in it', 'Gene Kelly paints, and dances to Gershwin'], 'Vincente Minnelli', ['American in Paris']),
      film(1952, 'The Greatest Show on Earth', ['It was the first film that Steven Spielberg saw', 'James Stewart never takes off his make-up', 'Betty Hutton and Cornel Wilde are rivals on the trapeze', 'Life in a travelling circus'], 'Cecil B. DeMille', ['Greatest Show on Earth']),
      film(1953, 'From Here to Eternity', ['Its title goes back to a poem by Kipling', 'Frank Sinatra got his career going again with it', 'Montgomery Clift is a bugler who won’t box, and Burt Lancaster is his sergeant', 'A kiss in the surf in Hawaii, just before Pearl Harbor'], 'Fred Zinnemann'),
      film(1954, 'On the Waterfront', ['It was filmed in Hoboken, New Jersey', 'Its director had named names to Congress, and some saw it as his defence', 'A former boxer keeps pigeons, and stands up to a crooked union boss', 'Marlon Brando: “I coulda been a contender”'], 'Elia Kazan'),
      film(1955, 'Marty', ['It’s the shortest film to win', 'It was a television play first', 'Ernest Borgnine starred, and won Best Actor', 'A lonely butcher from the Bronx finds love'], 'Delbert Mann'),
      film(1956, 'Around the World in 80 Days', ['Frank Sinatra is in it for a moment, playing the piano', 'There’s a balloon in it that isn’t in the book', 'David Niven and Cantinflas star', 'Phileas Fogg takes a bet'], 'Michael Anderson', ['Around the World in Eighty Days']),
      film(1957, 'The Bridge on the River Kwai', ['Its writers were blacklisted, so someone else was given their Oscar', 'It was filmed in what is now Sri Lanka', 'Alec Guinness is so proud of his work that he forgets who it helps', 'British prisoners of war build a railway crossing, and whistle'], 'David Lean', ['Bridge on the River Kwai', 'Bridge over the River Kwai', 'River Kwai']),
      film(1958, 'Gigi', ['It won all nine of the Oscars it was up for', 'It’s from a story by Colette', 'Leslie Caron, Louis Jourdan and Maurice Chevalier star', 'A Paris girl is trained for a life she doesn’t want; Thank Heaven for Little Girls'], 'Vincente Minnelli'),
      film(1959, 'Ben-Hur', ['It was the first film to win 11 Oscars', 'It was a remake of a silent film from 1925', 'A Jewish prince is sent to the galleys by his old friend Messala', 'Charlton Heston and a chariot race'], 'William Wyler', ['Ben Hur']),
    ],
  },
  {
    id: '1960s', title: 'The 1960s', years: '1960 to 1969', colour: 'yellow',
    entries: [
      film(1960, 'The Apartment', ['It was the last winner all in black and white for 51 years', 'Its hero strains spaghetti through a tennis racket', '“Shut up and deal,” says Shirley MacLaine', 'Jack Lemmon lends his home to his bosses for their affairs'], 'Billy Wilder'),
      film(1961, 'West Side Story', ['It won ten Oscars, more than any other musical', 'Some of it was filmed on streets that were about to be knocked down', 'Rita Moreno sings that she likes to be in America', 'The Jets, the Sharks, and a love story from Shakespeare'], 'Robert Wise and Jerome Robbins'),
      film(1962, 'Lawrence of Arabia', ['No woman speaks in it', 'A match is blown out, and the sun comes up', 'Omar Sharif rides out of a mirage on a camel', 'Peter O’Toole in the desert'], 'David Lean'),
      film(1963, 'Tom Jones', ['Its director was never happy with it', 'Three of its cast were up for the same Oscar, and lost', 'Two people eat a very suggestive supper, in the eighteenth century', 'Albert Finney as Henry Fielding’s foundling'], 'Tony Richardson'),
      film(1964, 'My Fair Lady', ['Its leading lady wasn’t nominated, and most of her singing was dubbed', 'Rex Harrison sang live, with a microphone hidden in his tie', '“The rain in Spain stays mainly in the plain”', 'A professor teaches a flower seller to speak'], 'George Cukor'),
      film(1965, 'The Sound of Music', ['Its leading man couldn’t stand it for years', 'It took the box office record from Gone with the Wind', 'The real family left by train, not over the mountains', 'A nun, a captain and seven children, in Salzburg'], 'Robert Wise', ['Sound of Music']),
      film(1966, 'A Man for All Seasons', ['Robert Bolt wrote it from his own play', 'Orson Welles plays a cardinal', 'Paul Scofield won an Oscar as a man who won’t swear an oath', 'Thomas More stands up to Henry VIII'], 'Fred Zinnemann', ['Man for All Seasons']),
      film(1967, 'In the Heat of the Night', ['It was mostly filmed in Illinois, as its star didn’t feel safe in the South', 'Ray Charles sings the title song', 'Rod Steiger is a gum-chewing police chief in Mississippi', 'Sidney Poitier: “They call me Mister Tibbs!”'], 'Norman Jewison', ['Heat of the Night']),
      film(1968, 'Oliver!', ['It was the last musical to win until Chicago', 'Ron Moody and Jack Wild were nominated for it', '“Food, Glorious Food” and “Consider Yourself” are in it', 'A boy asks for more, in song'], 'Carol Reed', ['Oliver']),
      film(1969, 'Midnight Cowboy', ['Bob Dylan wrote “Lay Lady Lay” for it, but too late', 'Its song is “Everybody’s Talkin’”', '“I’m walkin’ here!” Dustin Hoffman shouts at a taxi', 'A Texan and a conman scrape by in New York; the only X-rated winner'], 'John Schlesinger'),
    ],
  },
  {
    id: '1970s', title: 'The 1970s', years: '1970 to 1979', colour: 'orange',
    entries: [
      film(1970, 'Patton', ['Its star turned down his Oscar', 'President Nixon watched it several times', 'It opens with a speech in front of a giant American flag', 'George C. Scott as an American tank general'], 'Franklin J. Schaffner'),
      film(1971, 'The French Connection', ['Some of its driving was filmed in real traffic, without permission', 'It’s based on a real drugs case in New York', 'Gene Hackman wears a pork pie hat', 'Popeye Doyle chases a train, by car'], 'William Friedkin', ['French Connection']),
      film(1972, 'The Godfather', ['The word “Mafia” was taken out of its script', 'The cat in its first scene was a stray', 'A film producer finds a horse’s head in his bed', 'Marlon Brando makes an offer he can’t refuse'], 'Francis Ford Coppola', ['Godfather', '=The Godfather Part I', 'The Godfather 1']),
      film(1973, 'The Sting', ['Robert Shaw’s limp in it was real', 'It’s set in 1936, mostly in Chicago', 'It brought Scott Joplin’s ragtime back into fashion', 'Paul Newman and Robert Redford con a gangster'], 'George Roy Hill'),
      film(1974, 'The Godfather Part II', ['Lee Strasberg, the acting teacher, plays a gangster', 'One of its cast won an Oscar for speaking mostly Sicilian', 'Robert De Niro is young Vito, and Al Pacino is his son Michael', 'The only sequel to a winner to win as well'], 'Francis Ford Coppola', ['=The Godfather Part II', '=Godfather II', '=Godfather Part Two', 'Godfather 2', 'Godfather Part 2']),
      film(1975, 'One Flew Over the Cuckoo’s Nest', ['The head of the real hospital where it was filmed plays a doctor', 'Michael Douglas was one of its producers', 'Chief Bromden throws a sink through a window', 'Jack Nicholson takes on Nurse Ratched'], 'Miloš Forman', ['One Flew Over the Cuckoos Nest', 'Cuckoo’s Nest']),
      film(1976, 'Rocky', ['Its star wrote the first draft in about three and a half days', 'It cost about a million dollars, and was shot in 28 days', 'Its hero drinks raw eggs, and runs up the steps of a museum', 'A Philadelphia boxer gets a shot at the title'], 'John G. Avildsen'),
      film(1977, 'Annie Hall', ['It was nearly called Anhedonia', 'Sigourney Weaver is in it for a few seconds', '“La-di-da”, says a woman in a tie and waistcoat', 'Diane Keaton, a neurotic comedian and a lobster'], 'Woody Allen'),
      film(1978, 'The Deer Hunter', ['It was John Cazale’s last film', 'Much of its first hour is a wedding', 'Robert De Niro, Christopher Walken and Meryl Streep star', 'Steelworkers go to Vietnam, and Russian roulette'], 'Michael Cimino', ['Deer Hunter']),
      film(1979, 'Kramer vs. Kramer', ['A boy of eight became the youngest person ever nominated for an Oscar', 'A row about ice cream was made up by the actors', 'Dustin Hoffman learns to make French toast', 'Divorced parents fight over their son'], 'Robert Benton', ['Kramer versus Kramer', 'Kramer v Kramer']),
    ],
  },
  {
    id: '1980s', title: 'The 1980s', years: '1980 to 1989', colour: 'teal',
    entries: [
      film(1980, 'Ordinary People', ['It was its director’s first film', 'It made Pachelbel’s Canon popular', 'Timothy Hutton won an Oscar at 20, and Mary Tyler Moore plays his cold mother', 'A family after the drowning of a son; it beat Raging Bull'], 'Robert Redford'),
      film(1981, 'Chariots of Fire', ['Its writer held up his Oscar and said “The British are coming!”', 'Its title goes back to a poem by William Blake', 'One man won’t run on a Sunday', 'British runners at the 1924 Olympics, on a beach in slow motion'], 'Hugh Hudson'),
      film(1982, 'Gandhi', ['About 300,000 extras turned up for one scene', 'Its director had been trying to make it for about 20 years', 'It beat E.T., and its director thought that E.T. should have won', 'Ben Kingsley leads India to independence'], 'Richard Attenborough'),
      film(1983, 'Terms of Endearment', ['Burt Reynolds turned down a part in it', 'Jack Nicholson is a retired astronaut, who isn’t in the book', 'A mother screams at the nurses to give her daughter an injection', 'Shirley MacLaine and Debra Winger as mother and daughter'], 'James L. Brooks'),
      film(1984, 'Amadeus', ['It was mostly filmed in Prague', 'Both its leads were up for Best Actor', 'Tom Hulce has a terrible giggle', 'Salieri says he killed Mozart'], 'Miloš Forman'),
      film(1985, 'Out of Africa', ['Its leading man didn’t try an English accent', 'It’s about a Danish writer', 'Robert Redford washes a woman’s hair by a river', 'Meryl Streep had a farm at the foot of the Ngong Hills'], 'Sydney Pollack'),
      film(1986, 'Platoon', ['Johnny Depp has a small part', 'The cast were put through army training in the Philippines', 'Willem Dafoe dies with his arms in the air', 'Charlie Sheen in Vietnam, between two sergeants'], 'Oliver Stone'),
      film(1987, 'The Last Emperor', ['It won all nine of the Oscars it was up for', 'David Byrne, of Talking Heads, was one of three people behind its music', 'It was filmed inside the Forbidden City', 'Puyi, who ruled China at two'], 'Bernardo Bertolucci', ['Last Emperor']),
      film(1988, 'Rain Man', ['Some airlines cut a scene from it when they showed it on flights', 'A real man, Kim Peek, helped to inspire it', 'Dustin Hoffman won’t fly, except with Qantas', 'Two brothers on the road, one of them counting cards'], 'Barry Levinson', ['Rainman']),
      film(1989, 'Driving Miss Daisy', ['Its director wasn’t nominated', 'Its leading lady won an Oscar at 80', 'Dan Aykroyd plays a son who hires a chauffeur', 'Morgan Freeman at the wheel, Jessica Tandy in the back'], 'Bruce Beresford'),
    ],
  },
  {
    id: '1990s', title: 'The 1990s', years: '1990 to 1999', colour: 'blue',
    entries: [
      film(1990, 'Dances with Wolves', ['People in Hollywood made jokes about it before it came out', 'Its big hunt used a herd of about 3,500 buffalo', 'Its hero makes friends with an animal he calls Two Socks', 'A Union soldier joins the Lakota'], 'Kevin Costner'),
      film(1991, 'The Silence of the Lambs', ['It came out on Valentine’s Day', 'It was the third film to win all five of the biggest Oscars', '“I ate his liver with some fava beans and a nice Chianti”', 'Clarice asks Hannibal Lecter for help'], 'Jonathan Demme', ['Silence of the Lambs']),
      film(1992, 'Unforgiven', ['Its star kept the script for years, until he was old enough', 'It’s dedicated to two other directors, “Sergio and Don”', 'Gene Hackman is a cruel sheriff in a town called Big Whiskey', 'An old gunslinger takes one last job'], 'Clint Eastwood', ['The Unforgiven']),
      film(1993, 'Schindler’s List', ['Its director wouldn’t take a fee', 'Robin Williams used to phone its director with jokes to cheer him up', 'A girl’s red coat is almost the only colour in it', 'A factory owner saves more than a thousand Jews'], 'Steven Spielberg'),
      film(1994, 'Forrest Gump', ['Its star took a share of the takings instead of his usual fee', 'It starts and ends with a feather', 'Tom Hanks meets three presidents, and runs across America', 'Life is like a box of chocolates'], 'Robert Zemeckis'),
      film(1995, 'Braveheart', ['Irish army reservists played both sides in it', 'Its battle at a bridge has no bridge', '“They may take our lives, but they’ll never take our freedom!”', 'William Wallace, with a blue face'], 'Mel Gibson'),
      film(1996, 'The English Patient', ['It’s from a novel that shared the Booker Prize', 'Elaine can’t stand it in an episode of Seinfeld', 'Ralph Fiennes, Juliette Binoche and Kristin Scott Thomas star', 'A burned man in an Italian villa remembers the desert'], 'Anthony Minghella', ['English Patient']),
      film(1997, 'Titanic', ['It was the most expensive film ever made at the time', 'Someone drugged the crew’s chowder during filming', '“I’m the king of the world!”', 'Jack, Rose and an iceberg'], 'James Cameron'),
      film(1998, 'Shakespeare in Love', ['One of its cast won an Oscar for about eight minutes on screen', 'It beat Saving Private Ryan', 'Judi Dench is Elizabeth I', 'Gwyneth Paltrow dresses as a man to act in Romeo and Juliet'], 'John Madden'),
      film(1999, 'American Beauty', ['It was its director’s first film', 'Alan Ball, who made Six Feet Under, wrote it', 'A man in a midlife crisis dreams of rose petals', 'Kevin Spacey, a suburb and a plastic bag in the wind'], 'Sam Mendes'),
    ],
  },
  {
    id: '2000s', title: 'The 2000s', years: '2000 to 2009', colour: 'mint',
    entries: [
      film(2000, 'Gladiator', ['One of its stars died during filming, and was finished by computer', 'Filming began without a finished script', 'Russell Crowe is Maximus, and Joaquin Phoenix the emperor', 'Are you not entertained?'], 'Ridley Scott'),
      film(2001, 'A Beautiful Mind', ['Jennifer Connelly won an Oscar for it', 'Its hero writes on the windows of his college', 'Its hero breaks codes for a man who isn’t there', 'Russell Crowe as the mathematician John Nash'], 'Ron Howard', ['Beautiful Mind']),
      film(2002, 'Chicago', ['It goes back to two real murder trials in 1924', 'Queen Latifah was nominated for it', 'Renée Zellweger and Catherine Zeta-Jones star, with Richard Gere as their lawyer', 'Murder, fame and all that jazz'], 'Rob Marshall'),
      film(2003, 'The Lord of the Rings: The Return of the King', ['It won every Oscar it was up for', 'People like to joke about how many endings it has', '“For Frodo”', 'Eleven Oscars, and the end of the ring'], 'Peter Jackson', ['The Return of the King', 'Return of the King', 'Lord of the Rings', 'The Lord of the Rings', 'Lord of the Rings Return of the King', 'LOTR']),
      film(2004, 'Million Dollar Baby', ['It was shot in under 40 days', 'It’s from a story by a man who used to patch up fighters’ cuts', 'Clint Eastwood is an old trainer, and Morgan Freeman tells the story', 'Hilary Swank trains as a boxer'], 'Clint Eastwood'),
      film(2005, 'Crash', ['Its director got the idea after his own car was stolen', 'Jack Nicholson looked surprised when he read out its name', 'Sandra Bullock, Don Cheadle and Matt Dillon are among its many stars', 'Los Angeles strangers collide; it beat Brokeback Mountain'], 'Paul Haggis'),
      film(2006, 'The Departed', ['Its director won at last, after losing five times', 'It’s a remake of a film from Hong Kong', 'Leonardo DiCaprio and Matt Damon are each pretending to be on the other side', 'A mole in the police and a mole in the Boston mob'], 'Martin Scorsese', ['Departed']),
      film(2007, 'No Country for Old Men', ['It has hardly any music', 'Its title is from a poem by W. B. Yeats', 'Josh Brolin finds two million dollars in the Texas desert', 'A killer who tosses a coin, and has a terrible haircut'], 'Joel and Ethan Coen'),
      film(2008, 'Slumdog Millionaire', ['It nearly went straight to DVD', 'About a third of it is in Hindi', 'Dev Patel starred, and it ends with a dance at a railway station', 'A boy from Mumbai knows every answer'], 'Danny Boyle'),
      film(2009, 'The Hurt Locker', ['Few people had seen it at the cinema when it won', 'It was filmed in Jordan', 'Jeremy Renner’s soldier can’t settle down at home', 'A bomb disposal team in Iraq; the first winner made by a woman'], 'Kathryn Bigelow', ['Hurt Locker']),
    ],
  },
  {
    id: '2010s', title: 'The 2010s', years: '2010 to 2019', colour: 'lilac',
    entries: [
      film(2010, 'The King’s Speech', ['Its writer waited until the Queen Mother had died, as she’d asked', 'Old notebooks turned up just before filming, and lines from them went in', 'Geoffrey Rush is an Australian who isn’t really a doctor', 'Colin Firth has a stammer'], 'Tom Hooper', ['King’s Speech']),
      film(2011, 'The Artist', ['It was shot in colour', 'A dog called Uggie stole the show', 'Jean Dujardin is a Hollywood star who’s ruined by the talkies', 'Black and white, French and nearly silent'], 'Michel Hazanavicius'),
      film(2012, 'Argo', ['Its director wasn’t nominated', 'Canada felt that it left out a lot of what Canadians did', 'Alan Arkin and John Goodman play the men from Hollywood', 'A fake film gets six Americans out of Iran'], 'Ben Affleck'),
      film(2013, '12 Years a Slave', ['It was the first winner by a Black director', 'Lupita Nyong’o won an Oscar for it', 'Chiwetel Ejiofor starred, with Michael Fassbender as a cruel planter', 'Solomon Northup, a free man, is kidnapped and sold'], 'Steve McQueen', ['Twelve Years a Slave']),
      film(2014, 'Birdman', ['Its music is mostly drums', 'It’s made to look like one long shot', 'Its star walks through Times Square in his underpants', 'Michael Keaton, once a superhero, tries Broadway'], 'Alejandro G. Iñárritu', ['Birdman or The Unexpected Virtue of Ignorance']),
      film(2015, 'Spotlight', ['It won only one other Oscar, for its script', 'The real people in it helped the actors to play them', 'Mark Ruffalo, Michael Keaton and Rachel McAdams are reporters', 'The Boston Globe uncovers abuse in the Catholic Church'], 'Tom McCarthy'),
      film(2016, 'Moonlight', ['It was shot in 25 days', 'Three actors share the main part, and didn’t meet during filming', 'Mahershala Ali teaches a boy called Little to swim', 'Three chapters of a life in Miami; La La Land was read out first'], 'Barry Jenkins'),
      film(2017, 'The Shape of Water', ['Its heroine lives over a cinema', 'Its heroine can’t speak', 'Sally Hawkins brings boiled eggs to someone in a tank', 'A cleaner falls in love with an amphibious man'], 'Guillermo del Toro', ['Shape of Water']),
      film(2018, 'Green Book', ['The son of one of its main characters helped to write it', 'Its leading man put on about 20 kg for it', 'Viggo Mortensen folds a whole pizza in half, and Mahershala Ali tries fried chicken', 'A pianist and his driver tour the South in 1962'], 'Peter Farrelly', ['The Green Book']),
      film(2019, 'Parasite', ['The smart house in it was a set, built for it', 'Its director said that he was ready to drink until next morning', 'Someone is living in the cellar', 'A poor Seoul family moves in on a rich one; the first winner not in English'], 'Bong Joon-ho'),
    ],
  },
  {
    id: '2020s', title: 'The 2020s', years: '2020 to present day', colour: 'green',
    entries: [
      film(2020, 'Nomadland', ['Many of its cast play themselves', 'It’s based on a book by a journalist, Jessica Bruder', 'A widow works at Amazon for the Christmas rush, then drives on', 'Frances McDormand lives in a van'], 'Chloé Zhao'),
      film(2021, 'CODA', ['It was the first winner from a streaming service', 'It’s a remake of a French film, La Famille Bélier', 'Troy Kotsur won an Oscar as a fisherman in Massachusetts', 'The only hearing person in a deaf family wants to sing'], 'Sian Heder'),
      film(2022, 'Everything Everywhere All at Once', ['Its visual effects were made by a team of about five', 'The lead was first written for Jackie Chan', 'There are people with hot dogs for fingers, and two rocks having a talk', 'A launderette owner jumps between universes'], 'Daniel Kwan and Daniel Scheinert', ['Everything Everywhere']),
      film(2023, 'Oppenheimer', ['Black-and-white IMAX film was made specially for it', 'The scenes in colour are its hero’s view', 'It came out on the same day as Barbie', 'The father of the atomic bomb'], 'Christopher Nolan'),
      film(2024, 'Anora', ['Its director won four Oscars in one night', 'It won the Palme d’Or at Cannes', 'Mikey Madison won Best Actress for it', 'A Brooklyn stripper marries a Russian oligarch’s son'], 'Sean Baker'),
      film(2025, 'One Battle After Another', ['It’s inspired by a Thomas Pynchon novel, Vineland', 'It was shot in VistaVision, a format from the 1950s', 'Sean Penn plays a colonel called Lockjaw', 'Leonardo DiCaprio as a washed-up revolutionary looking for his daughter'], 'Paul Thomas Anderson'),
    ],
  },
];
