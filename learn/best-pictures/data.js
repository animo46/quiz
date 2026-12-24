// The Best Picture winners learning page: what to say about each film in the quiz (quizzes/best-pictures/data.js), by its id.
//
//   text      a short summary, in our own words
//   stars     who’s in it
//   oscars    how many it won
//   know      a fact or two worth knowing
//   remember  a way to remember it, if there’s a good one
//
// After a change: npm run check-learn

export const FILMS = {
  wings: {
    text: 'Two young Americans, in love with the same girl, become fighter pilots in the First World War. The flying is real, with the actors up in the planes.',
    stars: 'Clara Bow, Charles Rogers, Richard Arlen', oscars: '2',
    know: ['At the first Oscars there were two top prizes, and Sunrise won the other one.', 'It was lost for years, until a copy turned up in Paris.'],
    remember: 'The only silent winner until The Artist.',
  },
  'the-broadway-melody': {
    text: 'Two sisters come to New York to get into a show, and both fall for the same songwriter. It was one of the first films to sing and talk all the way through.',
    stars: 'Charles King, Anita Page, Bessie Love', oscars: '1',
    know: ['It had a scene in early colour, now lost.'],
    remember: 'The first with sound to win.',
  },
  'all-quiet-on-the-western-front': {
    text: 'German schoolboys are talked into joining the army by their teacher, and find out what war is.',
    stars: 'Lew Ayres, Louis Wolheim', oscars: '2',
    know: ['Lew Ayres refused to fight in the Second World War, and served as a medic instead.', 'A German version won four Oscars in 2023.'],
  },
  cimarron: {
    text: 'A family joins the rush for free land in Oklahoma, and 40 years of the state’s history go by.',
    stars: 'Richard Dix, Irene Dunne', oscars: '3',
    know: ['No other western won until Dances with Wolves, 59 years later.'],
  },
  'grand-hotel': {
    text: 'One hotel in Berlin, and a crowd of guests whose lives get mixed up. Greta Garbo says “I want to be alone”.',
    stars: 'Greta Garbo, John Barrymore, Joan Crawford', oscars: '1',
    know: ['It’s the only winner that wasn’t nominated for anything else.'],
  },
  cavalcade: {
    text: 'Thirty years of British history, from the Boer War, seen through a rich London family and their servants.',
    stars: 'Diana Wynyard, Clive Brook', oscars: '3',
    know: ['Noël Coward wrote the play, with a cast of hundreds.'],
    remember: 'Upstairs, Downstairs and Downton Abbey, long before.',
  },
  'it-happened-one-night': {
    text: 'A rich girl runs away from her father, and a reporter goes with her for the story.',
    stars: 'Clark Gable, Claudette Colbert', oscars: '5',
    know: ['It won Best Picture, Director, Actor, Actress and Screenplay. Only two others have.', 'Sales of vests are said to have dropped because Gable wasn’t wearing one.'],
  },
  'mutiny-on-the-bounty': {
    text: 'Sailors on a British ship in the Pacific turn on their cruel captain in 1789. It’s based on what really happened.',
    stars: 'Charles Laughton, Clark Gable', oscars: '1',
    know: ['It’s the last film to win Best Picture and nothing else.', 'The supporting actor prizes were started the year after, partly because its three stars had split the vote.'],
  },
  'the-great-ziegfeld': {
    text: 'The life of Florenz Ziegfeld, who put on the biggest and glitziest shows on Broadway.',
    stars: 'William Powell, Luise Rainer, Myrna Loy', oscars: '3',
    know: ['It’s three hours long.', 'Luise Rainer won Best Actress the next year, too, the first person to win two running.'],
  },
  'the-life-of-emile-zola': {
    text: 'The French novelist risks everything to defend Alfred Dreyfus, a Jewish officer sent to prison for something he hadn’t done.',
    stars: 'Paul Muni, Joseph Schildkraut', oscars: '3',
    know: ['It was the first film to get ten nominations.'],
  },
  'you-can-t-take-it-with-you': {
    text: 'A family who do only what they like meet a banker who has only ever worked, when their children fall in love.',
    stars: 'Jean Arthur, James Stewart, Lionel Barrymore', oscars: '2',
    know: ['Barrymore was on crutches, so his part was written that way.'],
    remember: 'The title’s about money.',
  },
  'gone-with-the-wind': {
    text: 'Scarlett O’Hara, a planter’s daughter, will do anything to keep her home through the American Civil War.',
    stars: 'Vivien Leigh, Clark Gable', oscars: '8, and 2 special ones',
    know: ['Allowing for the rise in prices, no film has made more money.', 'Hattie McDaniel had to sit at a separate table at the Oscars.', 'Its rosy picture of slavery is much criticised now.'],
  },
  rebecca: {
    text: 'A shy young woman marries a rich widower. His housekeeper, Mrs Danvers, won’t let her forget his first wife.',
    stars: 'Laurence Olivier, Joan Fontaine', oscars: '2',
    know: ['It’s Hitchcock’s only Best Picture winner, and he never won Best Director.'],
  },
  'how-green-was-my-valley': {
    text: 'A man remembers growing up in a Welsh mining village, as the coal and the family slowly come apart.',
    stars: 'Walter Pidgeon, Maureen O’Hara, Roddy McDowall', oscars: '5',
    know: ['Citizen Kane, often called the greatest film ever, lost to it.'],
  },
  'mrs-miniver': {
    text: 'An English family lives through Dunkirk and the bombing. It was made to win Americans over to the war.',
    stars: 'Greer Garson, Walter Pidgeon', oscars: '6',
    know: ['Its last speech was printed on leaflets and dropped over Europe.', 'Garson’s speech of thanks is still the longest there’s been.'],
  },
  casablanca: {
    text: 'A bar owner in Morocco meets the woman who left him, and could help her husband escape the Nazis.',
    stars: 'Humphrey Bogart, Ingrid Bergman', oscars: '3',
    know: ['Nobody says “Play it again, Sam”.', 'Bogart stood on blocks to look taller than Bergman.'],
  },
  'going-my-way': {
    text: 'An easy-going young priest is sent to rescue a church in debt from the old one who runs it.',
    stars: 'Bing Crosby, Barry Fitzgerald', oscars: '7',
    know: ['Fitzgerald was up for both Best Actor and Best Supporting Actor for the same part, so the rules were changed.', 'He knocked the head off his plaster Oscar playing golf at home.'],
  },
  'the-lost-weekend': {
    text: 'Four days in the life of a writer who can’t stop drinking.',
    stars: 'Ray Milland, Jane Wyman', oscars: '4',
    know: ['It also won the top prize at the first Cannes festival.', 'The drinks industry is said to have offered millions to have it destroyed.'],
  },
  'the-best-years-of-our-lives': {
    text: 'Three men come home from the war to the same town, and find it hard to fit in.',
    stars: 'Fredric March, Myrna Loy, Dana Andrews', oscars: '7, and a special one',
    know: ['Harold Russell, who had lost both hands in the army, won two Oscars for the same part.'],
  },
  'gentleman-s-agreement': {
    text: 'A journalist pretends to be Jewish to see how he’ll be treated.',
    stars: 'Gregory Peck, Dorothy McGuire', oscars: '3',
    know: ['The studio’s Jewish bosses hadn’t wanted it made.'],
    remember: 'A gentleman’s agreement is one that nobody writes down.',
  },
  hamlet: {
    text: 'Shakespeare’s prince of Denmark, cut to two and a half hours and filmed in shadowy black and white.',
    stars: 'Laurence Olivier, Jean Simmons', oscars: '4',
    know: ['It was the first British film to win.', 'Olivier is the first person to have directed himself to Best Actor.'],
  },
  'all-the-king-s-men': {
    text: 'An honest country lawyer goes into politics, and becomes as crooked as the men he fought.',
    stars: 'Broderick Crawford, Mercedes McCambridge', oscars: '3',
    know: ['It’s based on Huey Long, the governor of Louisiana, who was shot in 1935.'],
    remember: 'Humpty Dumpty: he’s going to have a great fall.',
  },
  'all-about-eve': {
    text: 'An ageing star of the stage takes in a fan, who turns out to want her whole life.',
    stars: 'Bette Davis, Anne Baxter, George Sanders', oscars: '6',
    know: ['“Fasten your seatbelts, it’s going to be a bumpy night.”', 'It had 14 nominations, a record until 2025.', 'Marilyn Monroe has a small part.'],
  },
  'an-american-in-paris': {
    text: 'An American painter in Paris falls for a girl, and dances to Gershwin.',
    stars: 'Gene Kelly, Leslie Caron', oscars: '6',
    know: ['It ends with a ballet that lasts 17 minutes and cost half a million dollars.', 'All but a few shots were filmed in California.'],
  },
  'the-greatest-show-on-earth': {
    text: 'Love, jealousy and a train crash in a travelling circus, with a real circus taking part.',
    stars: 'Betty Hutton, Charlton Heston, James Stewart', oscars: '2',
    know: ['It’s often named as one of the weakest winners. High Noon and Singin’ in the Rain came out the same year.', 'James Stewart plays a clown who never takes his make-up off.'],
  },
  'from-here-to-eternity': {
    text: 'Soldiers in Hawaii drink, fight and fall in love in the weeks before Pearl Harbor.',
    stars: 'Burt Lancaster, Deborah Kerr, Frank Sinatra', oscars: '8',
    know: ['The kiss in the waves is one of the most copied scenes ever.', 'Sinatra’s career was in trouble, and this rescued it.'],
  },
  'on-the-waterfront': {
    text: 'A docker who used to box has to choose whether to speak up against the gangsters who run the port.',
    stars: 'Marlon Brando, Eva Marie Saint', oscars: '8',
    know: ['“I coulda been a contender.”', 'Its director, Elia Kazan, had given names to the committee that hunted communists.'],
  },
  marty: {
    text: 'A shy butcher of 34 meets a shy teacher at a dance.',
    stars: 'Ernest Borgnine, Betsy Blair', oscars: '4',
    know: ['At 90 minutes, it’s the shortest winner.', 'It began as a television play.', 'It won at Cannes too.'],
  },
  'around-the-world-in-80-days': {
    text: 'Phileas Fogg bets that he can go round the world in 80 days, and sets off with his servant.',
    stars: 'David Niven, Cantinflas', oscars: '5',
    know: ['About 40 famous people pop up in tiny parts, and the word cameo was made popular by it.', 'The balloon isn’t in Jules Verne’s book.'],
  },
  'the-bridge-on-the-river-kwai': {
    text: 'A British colonel, held by the Japanese, builds them a railway bridge and becomes far too proud of it.',
    stars: 'Alec Guinness, William Holden', oscars: '7',
    know: ['Its two writers were banned in Hollywood, so the Oscar went to the author of the book, who hardly spoke English.', 'The tune they whistle is Colonel Bogey.'],
  },
  gigi: {
    text: 'A girl in Paris is brought up to be a rich man’s mistress, but he falls in love with her.',
    stars: 'Leslie Caron, Louis Jourdan, Maurice Chevalier', oscars: '9',
    know: ['It won all nine Oscars that it was up for.', 'The next day, MGM’s telephone operators answered “M-Gigi-M”.'],
  },
  'ben-hur': {
    text: 'A Jewish prince, made a slave by an old friend, takes his revenge in a chariot race.',
    stars: 'Charlton Heston, Stephen Boyd', oscars: '11',
    know: ['It was the first to win 11. Titanic and The Return of the King have matched it.', 'The race took five weeks to film, and nobody was killed.'],
  },
  'the-apartment': {
    text: 'An office worker gets on by lending his flat to his bosses for their affairs. Then he falls for one of the women.',
    stars: 'Jack Lemmon, Shirley MacLaine', oscars: '5',
    know: ['It was the last all black and white winner until The Artist.', 'The desks at the back of the office were tiny, with children at them, to make it look bigger.'],
  },
  'west-side-story': {
    text: 'Romeo and Juliet among the street gangs of New York, with songs by Leonard Bernstein and Stephen Sondheim.',
    stars: 'Natalie Wood, Richard Beymer, Rita Moreno', oscars: '10',
    know: ['No musical has won more.', 'Someone else sang for Natalie Wood.', 'Ariana DeBose won for the same part as Rita Moreno, 60 years later.'],
  },
  'lawrence-of-arabia': {
    text: 'A British officer leads an Arab revolt across the desert in the First World War, and loses himself in it.',
    stars: 'Peter O’Toole, Omar Sharif, Alec Guinness', oscars: '7',
    know: ['It’s nearly four hours long, and no woman speaks in it.', 'O’Toole was up for eight Oscars and never won.', 'He sat on foam rubber on his camel.'],
  },
  'tom-jones': {
    text: 'A cheerful young man, found in a squire’s bed as a baby, eats and loves his way across 18th-century England.',
    stars: 'Albert Finney, Susannah York', oscars: '4',
    know: ['A meal eaten without a word is its most famous scene.'],
    remember: 'From Henry Fielding’s novel, not the singer, who took his name from it.',
  },
  'my-fair-lady': {
    text: 'A professor bets that he can pass off a flower seller as a duchess by teaching her to speak.',
    stars: 'Audrey Hepburn, Rex Harrison', oscars: '8',
    know: ['Julie Andrews, who’d been a hit in it on stage, was passed over. She won Best Actress that year for Mary Poppins.', 'Marni Nixon did most of Hepburn’s singing.'],
    remember: 'From Shaw’s play Pygmalion.',
  },
  'the-sound-of-music': {
    text: 'A young nun is sent to look after seven children in Austria, and marries their father, as the Nazis arrive.',
    stars: 'Julie Andrews, Christopher Plummer', oscars: '5',
    know: ['It rescued its studio, which Cleopatra had nearly ruined.', 'The real von Trapps left by train, not over the mountains.', 'Plummer couldn’t stand it for years.'],
  },
  'a-man-for-all-seasons': {
    text: 'Thomas More won’t say that Henry VIII is right to leave his wife, and goes to the block for it.',
    stars: 'Paul Scofield, Robert Shaw, Orson Welles', oscars: '6',
    know: ['Scofield had played the part on stage, and was hardly known in films.'],
  },
  'in-the-heat-of-the-night': {
    text: 'A black detective from Philadelphia has to work with a white police chief on a murder in Mississippi.',
    stars: 'Sidney Poitier, Rod Steiger', oscars: '5',
    know: ['“They call me Mister Tibbs!”', 'It was mostly filmed in Illinois, because Poitier wasn’t safe in the South.', 'The Oscars were put off for two days after Martin Luther King was killed.'],
  },
  oliver: {
    text: 'Dickens’s orphan asks for more, runs away to London and falls in with Fagin’s gang of thieves.',
    stars: 'Ron Moody, Mark Lester, Oliver Reed', oscars: '5, and a special one',
    know: ['It was the last musical to win until Chicago, 34 years on.', 'Oliver’s singing was done by a girl, the music director’s daughter.'],
    remember: 'It has an exclamation mark, as musicals do.',
  },
  'midnight-cowboy': {
    text: 'A Texan comes to New York to make money out of rich women, and ends up sharing a condemned flat with a sick conman.',
    stars: 'Jon Voight, Dustin Hoffman', oscars: '3',
    know: ['It’s the only winner to have been given an X certificate.', '“I’m walking here!” was shouted at a real taxi, by most accounts.'],
  },
  patton: {
    text: 'The American general, brave, brilliant and impossible, in the Second World War.',
    stars: 'George C. Scott, Karl Malden', oscars: '7',
    know: ['Scott turned down his Oscar. He called the awards a meat parade.', 'It opens with a speech in front of a huge American flag.'],
  },
  'the-french-connection': {
    text: 'Two rough New York detectives go after a gang bringing in heroin from Marseille.',
    stars: 'Gene Hackman, Roy Scheider', oscars: '5',
    know: ['The car chase under the railway was partly shot in real traffic, without permission.'],
  },
  'the-godfather': {
    text: 'A Mafia boss’s youngest son, who wanted nothing to do with it, takes over the family.',
    stars: 'Marlon Brando, Al Pacino, James Caan', oscars: '3',
    know: ['Brando sent a Native American actress, Sacheen Littlefeather, to refuse his Oscar.', 'The horse’s head was real.', '“I’m gonna make him an offer he can’t refuse.”'],
  },
  'the-sting': {
    text: 'Two conmen in Chicago in the 1930s set up a fake betting shop to rob a gangster.',
    stars: 'Paul Newman, Robert Redford', oscars: '7',
    know: ['It made Scott Joplin’s piano rags popular again, 70 years after he wrote them.'],
    remember: 'Newman and Redford also made Butch Cassidy and the Sundance Kid.',
  },
  'the-godfather-part-ii': {
    text: 'Michael Corleone goes from bad to worse, while we see how his father began.',
    stars: 'Al Pacino, Robert De Niro, Diane Keaton', oscars: '6',
    know: ['It was the first sequel to win.', 'De Niro and Brando both won Oscars for the same person, Vito Corleone.'],
  },
  'one-flew-over-the-cuckoo-s-nest': {
    text: 'A prisoner fakes madness to get out of work, and takes on the nurse who runs his ward.',
    stars: 'Jack Nicholson, Louise Fletcher', oscars: '5',
    know: ['It was the second to win all five of the biggest Oscars.', 'It was filmed in a real mental hospital in Oregon, with some patients in it.'],
  },
  rocky: {
    text: 'A nobody from Philadelphia gets a chance to fight the heavyweight champion of the world.',
    stars: 'Sylvester Stallone, Talia Shire', oscars: '3',
    know: ['Stallone wrote it in a few days, and wouldn’t sell it unless he could star.', 'There’s a statue of Rocky by the steps he runs up.'],
  },
  'annie-hall': {
    text: 'A comedian looks back on how he and Annie fell in love, and out of it.',
    stars: 'Woody Allen, Diane Keaton', oscars: '4',
    know: ['It beat Star Wars.', 'Allen didn’t go to the Oscars.', 'Keaton’s real surname was Hall, and the clothes were mostly her own.'],
  },
  'the-deer-hunter': {
    text: 'Three friends from a steel town in Pennsylvania go to Vietnam, and come back changed or not at all.',
    stars: 'Robert De Niro, Christopher Walken, Meryl Streep', oscars: '5',
    know: ['Its scenes of Russian roulette caused a great argument, as there’s no record of it in the war.', 'John Cazale was dying as he made it.'],
  },
  'kramer-vs-kramer': {
    text: 'A father who’s never been home has to bring up his son alone, then fight to keep him.',
    stars: 'Dustin Hoffman, Meryl Streep', oscars: '5',
    know: ['Justin Henry, who was 8, is still the youngest person nominated for an acting Oscar.', 'It was Streep’s first Oscar.'],
  },
  'ordinary-people': {
    text: 'A well-off family can’t talk about the death of its older son.',
    stars: 'Donald Sutherland, Mary Tyler Moore, Timothy Hutton', oscars: '4',
    know: ['It was the first film that Robert Redford directed, and it beat Raging Bull.', 'Hutton, at 20, is the youngest to win Best Supporting Actor.'],
  },
  'chariots-of-fire': {
    text: 'Two British runners at the Olympics of 1924: a Jew who runs to prove himself, and a Christian who won’t run on a Sunday.',
    stars: 'Ben Cross, Ian Charleson', oscars: '4',
    know: ['The run along the beach was filmed at St Andrews.', 'The title is from Blake’s poem Jerusalem.'],
    remember: 'Vangelis’s music, in slow motion.',
  },
  gandhi: {
    text: 'The life of the man who led India to freedom without violence.',
    stars: 'Ben Kingsley', oscars: '8',
    know: ['About 300,000 people were in the funeral scene, the most ever in a film.', 'Attenborough had tried for 20 years to make it.'],
  },
  'terms-of-endearment': {
    text: 'Thirty years of a mother and daughter who can’t live with or without each other.',
    stars: 'Shirley MacLaine, Debra Winger, Jack Nicholson', oscars: '5',
    know: ['“I deserve this!” said MacLaine when she won.'],
  },
  amadeus: {
    text: 'Salieri, a court composer, can’t forgive God for giving such talent to a giggling boy called Mozart.',
    stars: 'F. Murray Abraham, Tom Hulce', oscars: '8',
    know: ['There’s no good evidence that Salieri harmed him.', 'It was filmed in Prague, in the theatre where Don Giovanni was first played.'],
    remember: 'Amadeus, Mozart’s middle name, means love of God.',
  },
  'out-of-africa': {
    text: 'A Danish woman runs a coffee farm in Kenya and falls in love with a hunter.',
    stars: 'Meryl Streep, Robert Redford', oscars: '7',
    know: ['It’s based on the life of Karen Blixen, who wrote as Isak Dinesen.'],
    remember: '“I had a farm in Africa.”',
  },
  platoon: {
    text: 'A young soldier in Vietnam is torn between two sergeants, one good and one bad.',
    stars: 'Charlie Sheen, Willem Dafoe, Tom Berenger', oscars: '4',
    know: ['Oliver Stone had fought there himself.', 'He put the cast through two weeks in the jungle before filming.', 'Johnny Depp has a small part.'],
  },
  'the-last-emperor': {
    text: 'Puyi, crowned Emperor of China at two, ends his days as a gardener.',
    stars: 'John Lone, Joan Chen, Peter O’Toole', oscars: '9',
    know: ['It won all nine Oscars that it was up for.', 'It was the first Western film allowed to be shot in the Forbidden City.'],
  },
  'rain-man': {
    text: 'A selfish car dealer finds that he has an autistic brother, and drives across America with him.',
    stars: 'Dustin Hoffman, Tom Cruise', oscars: '4',
    know: ['The people Hoffman studied include Kim Peek, who knew thousands of books by heart.'],
    remember: 'He’d heard Raymond as Rain Man when he was little.',
  },
  'driving-miss-daisy': {
    text: 'An old Jewish lady in Atlanta doesn’t want a chauffeur. Twenty-five years later he’s her best friend.',
    stars: 'Jessica Tandy, Morgan Freeman', oscars: '4',
    know: ['Tandy was 80, the oldest winner of Best Actress.', 'Its director wasn’t nominated.'],
  },
  'dances-with-wolves': {
    text: 'A soldier alone on the frontier makes friends with the Lakota Sioux and joins them.',
    stars: 'Kevin Costner, Mary McDonnell', oscars: '7',
    know: ['Much of it is in Lakota.', 'Costner directed it too, his first time, and beat Goodfellas.'],
  },
  'the-silence-of-the-lambs': {
    text: 'A trainee at the FBI asks a brilliant murderer, Hannibal Lecter, to help her catch another.',
    stars: 'Jodie Foster, Anthony Hopkins', oscars: '5',
    know: ['It was the third to win all five of the biggest Oscars.', 'Hopkins is on screen for about 16 minutes.', 'It’s often called the only horror film to have won.'],
  },
  unforgiven: {
    text: 'An old killer who has given it up takes one last job, for the money.',
    stars: 'Clint Eastwood, Gene Hackman, Morgan Freeman', oscars: '4',
    know: ['Eastwood kept the script for years, until he was old enough for the part.', 'He dedicated it to two directors who’d made him: Sergio Leone and Don Siegel.'],
  },
  'schindler-s-list': {
    text: 'A German businessman saves more than 1,000 Jews by giving them jobs in his factory.',
    stars: 'Liam Neeson, Ben Kingsley, Ralph Fiennes', oscars: '7',
    know: ['It’s in black and white but for a few things, such as a girl’s red coat.', 'Spielberg took no pay for it.', 'He made it in the same year as Jurassic Park.'],
  },
  'forrest-gump': {
    text: 'A simple, kind man from Alabama runs through 30 years of American history without quite noticing.',
    stars: 'Tom Hanks, Robin Wright, Gary Sinise', oscars: '6',
    know: ['Hanks won Best Actor two years running.', '“My mama always said life was like a box of chocolates.”', 'It beat Pulp Fiction and The Shawshank Redemption.'],
  },
  braveheart: {
    text: 'William Wallace leads the Scots against Edward I after his wife is killed.',
    stars: 'Mel Gibson, Sophie Marceau', oscars: '5',
    know: ['Historians have picked out dozens of mistakes. The Battle of Stirling Bridge has no bridge.', 'Most of it was filmed in Ireland.'],
  },
  'the-english-patient': {
    text: 'A burned man in an Italian villa, at the end of the war, remembers a love affair in the desert.',
    stars: 'Ralph Fiennes, Kristin Scott Thomas, Juliette Binoche', oscars: '9',
    know: ['He isn’t really English. He’s based on a Hungarian explorer, László Almásy.'],
  },
  titanic: {
    text: 'A rich girl and a poor boy fall in love on a ship that’s going to sink.',
    stars: 'Leonardo DiCaprio, Kate Winslet', oscars: '11',
    know: ['It was the first film to take a billion dollars.', 'It lasts longer than the sinking did.', 'It had 14 nominations, but none for DiCaprio.'],
  },
  'shakespeare-in-love': {
    text: 'Young Will can’t write his new play, until he falls in love with a girl who dresses as a boy to be in it.',
    stars: 'Joseph Fiennes, Gwyneth Paltrow', oscars: '7',
    know: ['Judi Dench won for about eight minutes as Elizabeth I.', 'It beat Saving Private Ryan, which many still think was wrong.'],
  },
  'american-beauty': {
    text: 'A bored father in the suburbs falls for his daughter’s friend, gives up his job and starts again.',
    stars: 'Kevin Spacey, Annette Bening', oscars: '5',
    know: ['It was the first film of its director, Sam Mendes, who’d worked in the theatre.', 'A plastic bag dancing in the wind is its best-known scene.'],
  },
  gladiator: {
    text: 'A Roman general is made a slave, and fights his way back to the emperor who killed his family.',
    stars: 'Russell Crowe, Joaquin Phoenix', oscars: '5',
    know: ['Oliver Reed died while making it, and the last of his scenes were done with a computer.', '“Are you not entertained?”'],
  },
  'a-beautiful-mind': {
    text: 'John Nash, a brilliant mathematician, is told that some of the people he knows aren’t there.',
    stars: 'Russell Crowe, Jennifer Connelly', oscars: '4',
    know: ['Nash really did win the Nobel prize for economics, in 1994.'],
  },
  chicago: {
    text: 'Two murderers in the 1920s fight for the front page and the best lawyer in town.',
    stars: 'Renée Zellweger, Catherine Zeta-Jones, Richard Gere', oscars: '6',
    know: ['It was the first musical to win since Oliver!, 34 years before.', 'It’s from a play by a reporter who covered the real trials.'],
  },
  'the-lord-of-the-rings-the-return-of-the-king': {
    text: 'Frodo and Sam reach the mountain where the ring must be destroyed, as everyone else fights to give them time.',
    stars: 'Elijah Wood, Ian McKellen, Viggo Mortensen', oscars: '11',
    know: ['It won all 11 Oscars that it was up for, the biggest clean sweep.', 'It was the first fantasy film to win.'],
    remember: 'The third part of three.',
  },
  'million-dollar-baby': {
    text: 'An old trainer agrees, in the end, to teach a waitress to box.',
    stars: 'Hilary Swank, Clint Eastwood, Morgan Freeman', oscars: '4',
    know: ['Eastwood, at 74, was the oldest winner of Best Director.', 'It was Swank’s second Best Actress in five years.'],
  },
  crash: {
    text: 'Strangers of all colours in Los Angeles run into each other, and into their own prejudice, over two days.',
    stars: 'Sandra Bullock, Don Cheadle, Matt Dillon', oscars: '3',
    know: ['Brokeback Mountain was expected to win. Jack Nicholson, who read out the name, looked as surprised as anyone.'],
    remember: 'Not the one about car crashes, which is from 1996.',
  },
  'the-departed': {
    text: 'A policeman hides in a gang, and a gangster hides in the police. Each is told to find the other.',
    stars: 'Leonardo DiCaprio, Matt Damon, Jack Nicholson', oscars: '4',
    know: ['It was Martin Scorsese’s first Oscar, after 30 years.', 'It’s a remake of a film from Hong Kong, Infernal Affairs.'],
  },
  'no-country-for-old-men': {
    text: 'A man finds two million dollars in the Texas desert, and a killer who tosses a coin comes after him.',
    stars: 'Tommy Lee Jones, Javier Bardem, Josh Brolin', oscars: '4',
    know: ['There’s almost no music in it.', 'Bardem was the first Spanish actor to win.'],
    remember: 'The title’s from a poem by Yeats.',
  },
  'slumdog-millionaire': {
    text: 'A boy from the slums of Mumbai is one question from winning a quiz, and the police want to know how.',
    stars: 'Dev Patel, Freida Pinto', oscars: '8',
    know: ['It nearly went straight to DVD in America.', 'A third of it is in Hindi.'],
    remember: '“Who Wants to Be a Millionaire?”',
  },
  'the-hurt-locker': {
    text: 'A bomb disposal team in Baghdad gets a new leader who seems to enjoy it.',
    stars: 'Jeremy Renner, Anthony Mackie', oscars: '6',
    know: ['Kathryn Bigelow was the first woman to win Best Director. She beat her former husband, James Cameron, with Avatar.', 'It’s one of the lowest-earning winners.'],
  },
  'the-king-s-speech': {
    text: 'George VI, who stammers, learns to speak in public with the help of an odd Australian.',
    stars: 'Colin Firth, Geoffrey Rush', oscars: '4',
    know: ['The writer had stammered as a boy. He waited until the Queen Mother had died, as she’d asked.', 'Lionel Logue’s notes were found in a cupboard just before filming.'],
  },
  'the-artist': {
    text: 'A star of silent films is ruined when sound comes in, as a girl he helped becomes famous.',
    stars: 'Jean Dujardin, Bérénice Bejo', oscars: '5',
    know: ['It’s black and white and nearly silent, made in 2011.', 'Uggie the dog stole the show.'],
  },
  argo: {
    text: 'The CIA gets six Americans out of Iran in 1980 by pretending that they’re making a film.',
    stars: 'Ben Affleck, Bryan Cranston, Alan Arkin', oscars: '3',
    know: ['It really happened, though Canada did more of it than the film says.', 'Affleck wasn’t nominated for Best Director.'],
  },
  '12-years-a-slave': {
    text: 'Solomon Northup, a free black man from New York, is kidnapped in 1841 and sold in the South.',
    stars: 'Chiwetel Ejiofor, Lupita Nyong’o, Michael Fassbender', oscars: '3',
    know: ['It’s from his own book of 1853.', 'It was the first winner made by a black director.'],
  },
  birdman: {
    text: 'An actor who once played a superhero tries to win some respect with a play on Broadway.',
    stars: 'Michael Keaton, Emma Stone, Edward Norton', oscars: '4',
    know: ['It’s made to look like one shot from start to finish.', 'Keaton had been Batman.'],
  },
  spotlight: {
    text: 'Reporters in Boston find that the Catholic Church has been hiding priests who abused children.',
    stars: 'Mark Ruffalo, Michael Keaton, Rachel McAdams', oscars: '2',
    know: ['It won the first and last Oscars of the night, and nothing in between.', 'Spotlight is the name of the newspaper’s team.'],
  },
  moonlight: {
    text: 'A boy grows up poor, black and gay in Miami, played by three actors at three ages.',
    stars: 'Mahershala Ali, Naomie Harris, Trevante Rhodes', oscars: '3',
    know: ['La La Land was read out as the winner, and its makers were on stage giving thanks before the mistake was put right.'],
  },
  'the-shape-of-water': {
    text: 'A cleaner who can’t speak falls in love with a creature kept in a tank in a secret laboratory.',
    stars: 'Sally Hawkins, Doug Jones, Michael Shannon', oscars: '4',
    know: ['Del Toro got the idea from Creature from the Black Lagoon, which he saw as a boy.'],
  },
  'green-book': {
    text: 'An Italian-American bouncer drives a black pianist round the South in 1962.',
    stars: 'Viggo Mortensen, Mahershala Ali', oscars: '3',
    know: ['The Green Book was a real guide to places that would serve black travellers.', 'The pianist, Don Shirley, had a family who said that much of it was wrong.'],
  },
  parasite: {
    text: 'A poor family in Seoul get jobs, one by one, in a rich family’s house, and there’s someone else there already.',
    stars: 'Song Kang-ho, Lee Sun-kyun, Cho Yeo-jeong', oscars: '4',
    know: ['It was the first winner not in English.', 'The house was built for the film.'],
  },
  nomadland: {
    text: 'A woman who has lost her job and her town lives in a van, and drives from one bit of work to the next.',
    stars: 'Frances McDormand', oscars: '3',
    know: ['Many of the people in it play themselves.', 'Zhao was the second woman to win Best Director, and the first who wasn’t white.'],
  },
  coda: {
    text: 'The only hearing person in a deaf family of fishermen wants to go off and sing.',
    stars: 'Emilia Jones, Troy Kotsur, Marlee Matlin', oscars: '3',
    know: ['It won all three it was up for.', 'It was the first winner from a streaming service, Apple’s.', 'Kotsur was the first deaf man to win for acting.'],
    remember: 'Child of deaf adults: CODA.',
  },
  'everything-everywhere-all-at-once': {
    text: 'A woman with a launderette, and tax trouble, finds that she must save every universe there is.',
    stars: 'Michelle Yeoh, Ke Huy Quan, Jamie Lee Curtis', oscars: '7',
    know: ['Yeoh was the first Asian to win Best Actress.', 'Quan had been a child star in Indiana Jones and The Goonies, then hardly acted for 20 years.', 'In one universe people have hot dogs for fingers.'],
  },
  oppenheimer: {
    text: 'The scientist who led the making of the atomic bomb, and what he thought of it afterwards.',
    stars: 'Cillian Murphy, Robert Downey Jr., Emily Blunt', oscars: '7',
    know: ['It came out on the same day as Barbie, and people went to see both.', 'Murphy was the first Irish-born winner of Best Actor.'],
  },
  anora: {
    text: 'A dancer in a New York strip club marries the son of a Russian oligarch, and his parents send men to undo it.',
    stars: 'Mikey Madison, Mark Eydelshteyn', oscars: '5',
    know: ['Sean Baker won four Oscars himself for it, a record for one film.', 'It cost about 6 million dollars.'],
  },
  'one-battle-after-another': {
    text: 'A burnt-out revolutionary has to find his daughter when an old enemy comes back for them.',
    stars: 'Leonardo DiCaprio, Teyana Taylor, Sean Penn', oscars: '6',
    know: ['It’s loosely based on Thomas Pynchon’s novel Vineland.', 'It was Paul Thomas Anderson’s first Oscar after years of nominations.'],
  },
};
