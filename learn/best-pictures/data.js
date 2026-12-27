// The Best Picture winners learning page: what to say about each film in the quiz (quizzes/best-pictures/data.js), by its id.
//
//   text      a short summary, in our own words
//   stars     who’s in it
//   oscars    how many it won
//   stories   [title, text], …: the stories, each under its own title
//   fits      where it comes in the wider story
//   know      facts worth knowing that the stories leave out (optional)
//   remember  a way to remember it, if there’s a good one
//
// After a change: npm run check-learn

export const FILMS = {
  wings: {
    text: 'Two young Americans, in love with the same girl, become fighter pilots in the First World War. The flying is real, with the actors up in the planes.',
    stories: [
      ['The story', 'Jack and David come from the same town and love the same girl, Sylvia. Mary, next door, loves Jack, and he hasn’t noticed. The boys train together and become friends and flying aces. In the last big battle David is shot down, steals a German plane to get home, and Jack, who doesn’t know, shoots him down.'],
      ['Making it', 'The director, William Wellman, had flown in the war. The army lent him thousands of soldiers and hundreds of planes in Texas. The actors learned to fly, and worked the cameras themselves. Wellman would wait days for the right clouds.'],
    ],
    fits: 'It came out in 1927, the year that sound arrived with The Jazz Singer. The first Oscars, in May 1929, took about 15 minutes, and tickets were five dollars. Wings won the prize for the outstanding picture. Next year’s winner, The Broadway Melody, had sound, and silent films were finished.',
    stars: 'Clara Bow, Charles Rogers, Richard Arlen', oscars: '2',
    know: ['At the first Oscars there were two top prizes, and Sunrise won the other one.', 'It was lost for years, until a copy turned up in Paris.'],
    remember: 'The only silent winner until The Artist.',
  },
  'the-broadway-melody': {
    text: 'Two sisters come to New York to get into a show, and both fall for the same songwriter. It was one of the first films to sing and talk all the way through.',
    stories: [
      ['The story', 'Hank and Queenie Mahoney, a sister act, come to New York to be in a show with Hank’s boyfriend, Eddie. Eddie falls for Queenie. She starts seeing a rich playboy, so as not to hurt her sister. Hank works it out, gives Eddie up, and goes back on the road.'],
      ['Making it', 'It was the first musical that MGM made. Nobody had done one before, so they worked it out as they went. For one number they threw away the sound, and had the dancers do it again to a recording. That’s how musicals have been filmed ever since.'],
    ],
    fits: 'It came out in 1929, when every cinema was putting in loudspeakers, and it was a huge hit. It seems stiff now, because the cameras had to be shut in boxes so that they wouldn’t be heard. Within a year there were so many musicals that people were sick of them. Many films since have told stories about people putting on a show, such as Chicago.',
    stars: 'Charles King, Anita Page, Bessie Love', oscars: '1',
    know: ['It had a scene in early colour, now lost.'],
    remember: 'The first with sound to win.',
  },
  'all-quiet-on-the-western-front': {
    text: 'German schoolboys are talked into joining the army by their teacher, and find out what war is.',
    stories: [
      ['The story', 'A teacher tells Paul and his class that dying for Germany is glorious, and they all join up. In the trenches they find rats, hunger and shells. Paul stabs a Frenchman in a hole, and has to spend the night with him as he dies. One by one his friends go. At the end he reaches out for a butterfly, and a sniper shoots him.'],
      ['Making it', 'Lewis Milestone filmed it in California with real old soldiers as extras. His camera ran along the trenches on a crane, which was new. The hand reaching for the butterfly is his own.'],
    ],
    fits: 'Erich Maria Remarque, who’d fought in the war himself, had published the book in 1929. When the film was shown in Berlin the Nazis let off stink bombs and let mice loose, and it was banned. It was the first great film to say that war is a waste, and many have followed it, such as Platoon, about the war in Vietnam.',
    stars: 'Lew Ayres, Louis Wolheim', oscars: '2',
    know: ['Lew Ayres refused to fight in the Second World War, and served as a medic instead.', 'A German version won four Oscars in 2023.'],
  },
  cimarron: {
    text: 'A family joins the rush for free land in Oklahoma, and 40 years of the state’s history go by.',
    stories: [
      ['The story', 'Yancey Cravat, a lawyer and gunman, takes his wife, Sabra, to Oklahoma in 1889, when settlers raced for land that had been the home of Native Americans. They start a newspaper. He gets bored and goes off for years at a time. She runs the paper, and ends up in Congress.'],
      ['Making it', 'The land rush at the start had about 5,000 extras and 28 cameras, and took a week. It’s still exciting. The film cost so much that it lost money in the Depression, although people liked it.'],
    ],
    fits: 'It came from a best-seller by Edna Ferber, and won Best Picture for 1931. It means to be fair to Native Americans, and its hero stands up for them, but some of its other jokes are hard to watch. Westerns were soon thought of as cheap films, and it was nearly 60 years before another one won, Dances with Wolves.',
    stars: 'Richard Dix, Irene Dunne', oscars: '3',
  },
  'grand-hotel': {
    text: 'One hotel in Berlin, and a crowd of guests whose lives get mixed up. Greta Garbo says “I want to be alone”.',
    stories: [
      ['The story', '“Grand Hotel. People come, people go. Nothing ever happens,” says a doctor in the lobby. In fact a baron who’s broke comes to steal a dancer’s pearls, and falls in love with her. A dying clerk is spending his savings on one good time. A typist has to choose between him and a brutal boss. By the end there’s been a murder, and the dancer goes off happy, because nobody has told her.'],
      ['Making it', 'Usually a film had one star, or two. MGM put in five of its biggest. Joan Crawford knew that she and Greta Garbo would never be in the same scene, and is said to have played Marlene Dietrich records to annoy her.'],
    ],
    fits: 'It’s from 1932, from a novel by Vicki Baum, who’d worked in a hotel. Many later films have put a crowd of stars in one place in the same way, such as a ship, a plane or a tower. It’s the only film to have won Best Picture and not been up for anything else at all.',
    stars: 'Greta Garbo, John Barrymore, Joan Crawford', oscars: '1',
  },
  cavalcade: {
    text: 'Thirty years of British history, from the Boer War, seen through a rich London family and their servants.',
    stories: [
      ['The story', 'It begins at midnight as 1900 comes in. Robert and Jane Marryot see their sons and their servants through the Boer War, Queen Victoria’s funeral, and the first plane over the Channel. One son is on his honeymoon, and as the couple walk away from the rail you see the name on a lifebelt: Titanic. The other is killed in the last hours of the First World War.'],
      ['Making it', 'Noël Coward’s play at Drury Lane had hundreds of people, and a stage that went up and down. Hollywood sent a crew to film it so as to get it right, and used mostly British actors.'],
    ],
    fits: 'It came out in 1933, in the worst of the Depression, when people wanted to look back. It was one of the first times that Hollywood gave its top prize to a British story, and there have been plenty since, from Mrs Miniver to The King’s Speech. It’s one of the least seen winners now. The television series Upstairs, Downstairs later told the same kind of story, and is better remembered.',
    stars: 'Diana Wynyard, Clive Brook', oscars: '3',
    know: ['Noël Coward wrote the play, with a cast of hundreds.'],
    remember: 'Upstairs, Downstairs and Downton Abbey, long before.',
  },
  'it-happened-one-night': {
    text: 'A rich girl runs away from her father, and a reporter goes with her for the story.',
    stories: [
      ['The story', 'Ellie, a millionaire’s daughter, has married a man her father can’t stand. She jumps off his yacht and takes a night bus to New York. Peter, a reporter who’s just been sacked, recognises her. He’ll help her, if he can have the story. They share a cabin with a blanket hung between the beds, which he calls the walls of Jericho. He shows her how to hitch-hike, and it doesn’t work. She shows a leg, and it does.'],
      ['Making it', 'Hardly anybody wanted to be in it. Clark Gable was lent to a small studio, some say as a punishment. Claudette Colbert told friends that she’d just finished the worst picture in the world. On Oscar night she was about to get on a train, and was fetched to collect her prize in her travelling suit.'],
    ],
    fits: 'Frank Capra’s film came out in 1934, and it was the first to win all five of the top awards. One Flew over the Cuckoo’s Nest and The Silence of the Lambs are the only others. Its story, of two people who argue until they fall in love, is still the pattern for most romantic comedies.',
    stars: 'Clark Gable, Claudette Colbert', oscars: '5',
    know: ['It won Best Picture, Director, Actor, Actress and Screenplay. Only two others have.', 'Sales of vests are said to have dropped because Gable wasn’t wearing one.'],
  },
  'mutiny-on-the-bounty': {
    text: 'Sailors on a British ship in the Pacific turn on their cruel captain in 1789. It’s based on what really happened.',
    stories: [
      ['The story', 'In 1787 the Bounty sails from England to Tahiti to fetch breadfruit plants. Captain Bligh flogs men for next to nothing. Fletcher Christian, his officer, can stand it until they’ve had five months in paradise. On the way home he takes the ship and puts Bligh in an open boat. Bligh sails it over 5,000 kilometres to safety, and comes after them.'],
      ['Making it', 'Clark Gable had to shave off his moustache, and thought that he’d look silly in breeches. He and Charles Laughton didn’t get on. The film-makers built two ships, and a cameraman was drowned.'],
    ],
    fits: 'The real Bligh was bad-tempered, but no crueller than other captains, and Laughton gave him a bad name for good. Descendants of the mutineers still live on Pitcairn Island. It came out in 1935, and there were other versions with Marlon Brando and with Mel Gibson, who later made Braveheart.',
    stars: 'Charles Laughton, Clark Gable', oscars: '1',
    know: ['It’s the last film to win Best Picture and nothing else.', 'The supporting actor prizes were started the year after, partly because its three stars had split the vote.'],
  },
  'the-great-ziegfeld': {
    text: 'The life of Florenz Ziegfeld, who put on the biggest and glitziest shows on Broadway.',
    stories: [
      ['The story', 'Florenz Ziegfeld starts at a fair, with a strong man called Sandow, and ends up with his own Follies, full of girls in feathers. He makes fortunes and loses them. He marries a French star, Anna Held, and leaves her. In the famous scene she rings to congratulate him on his new marriage, smiling with her voice, and crying.'],
      ['Making it', 'One number, A Pretty Girl Is Like a Melody, has a turning tower like a wedding cake, with 175 steps and about 180 people on it. It cost more than the real Ziegfeld had ever spent on a whole show.'],
    ],
    fits: 'Ziegfeld had died in 1932, owing money, and his widow, Billie Burke, sold the story to clear the debts. She was later the good witch in The Wizard of Oz. It won Best Picture for 1936. Hollywood often gives the prize to films about show business, from The Broadway Melody to The Artist.',
    stars: 'William Powell, Luise Rainer, Myrna Loy', oscars: '3',
    know: ['It’s three hours long.', 'Luise Rainer won Best Actress the next year, too, the first person to win two running.'],
  },
  'the-life-of-emile-zola': {
    text: 'The French novelist risks everything to defend Alfred Dreyfus, a Jewish officer sent to prison for something he hadn’t done.',
    stories: [
      ['The story', 'Émile Zola starts out in a freezing attic with his friend Cézanne, gets rich by writing about the poor, and gets comfortable. Then Madame Dreyfus comes to see him. Her husband, an army officer, is on Devil’s Island for spying, and the army knows that it has the wrong man. Zola writes “I Accuse” in a newspaper. He’s tried, and has to run away to London.'],
      ['Making it', 'Paul Muni spent hours each day having a beard put on. He was known for disappearing into famous people, and had won the year before as Louis Pasteur, the scientist.'],
    ],
    fits: 'Dreyfus was picked on because he was a Jew, and it split France for years. The film came out in 1937, with the Nazis in power, and says the word “Jew” just once, on a piece of paper, and never aloud. Studios were still selling films in Germany. Ten years later Gentleman’s Agreement did say it.',
    stars: 'Paul Muni, Joseph Schildkraut', oscars: '3',
    know: ['It was the first film to get ten nominations.'],
  },
  'you-can-t-take-it-with-you': {
    text: 'A family who do only what they like meet a banker who has only ever worked, when their children fall in love.',
    stories: [
      ['The story', 'Grandpa Vanderhof walked out of his office one day 35 years ago, and never went back. His family make fireworks in the cellar, dance, and write plays that never end. His granddaughter Alice works for Tony Kirby, and his father, a banker, wants to knock down the house. The Kirbys come to dinner on the wrong night, and they all end up in jail.'],
      ['Making it', 'It had been a hit play. Frank Capra added the banker’s change of heart, with a duet on the harmonica. He’d won with It Happened One Night, and this was his third Best Director prize in five years.'],
    ],
    fits: 'It came out in 1938, when many had lost everything, and it said that money wasn’t worth much anyway. Capra had come from Sicily in the bottom of a ship at five, and he believed in America. He put James Stewart in Mr Smith Goes to Washington next, and then in It’s a Wonderful Life, which didn’t win.',
    stars: 'Jean Arthur, James Stewart, Lionel Barrymore', oscars: '2',
    know: ['Barrymore was on crutches, so his part was written that way.'],
    remember: 'The title’s about money.',
  },
  'gone-with-the-wind': {
    text: 'Scarlett O’Hara, a planter’s daughter, will do anything to keep her home through the American Civil War.',
    stories: [
      ['The story', 'Scarlett O’Hara loves Ashley Wilkes, who marries his cousin Melanie. Rhett Butler sees right through her. The war comes, Atlanta burns, and she drags everyone home and swears that she’ll never be hungry again. She marries twice for money and spite, and then Rhett. By the time she knows that she loves him, he frankly doesn’t give a damn.'],
      ['Making it', 'David O. Selznick spent three years and got through three directors. The search for Scarlett went on for two years, and 1,400 women were seen. They burned old film sets for the fire of Atlanta, and Vivien Leigh, who was English, turned up that night. Clark Gable was afraid of crying on screen, and Olivia de Havilland, who played Melanie, talked him into it.'],
      ['Hattie McDaniel', 'Hattie McDaniel played Mammy, and was the first Black person to win an Oscar. She hadn’t been allowed to go to the premiere in Atlanta. “I’d rather play a maid and make 700 dollars a week than be one for 7,” she said.'],
    ],
    fits: 'It won Best Picture for 1939, often called Hollywood’s best year, when it beat The Wizard of Oz and Stagecoach. It shows slaves as happy and the old South as a lovely dream. It’s now usually shown with an explanation. 12 Years a Slave, which won 74 years later, shows what slavery was really like.',
    stars: 'Vivien Leigh, Clark Gable', oscars: '8, and 2 special ones',
    know: ['Allowing for the rise in prices, no film has made more money.', 'Hattie McDaniel had to sit at a separate table at the Oscars.', 'Its rosy picture of slavery is much criticised now.'],
  },
  rebecca: {
    text: 'A shy young woman marries a rich widower. His housekeeper, Mrs Danvers, won’t let her forget his first wife.',
    stories: [
      ['The story', 'A nervous girl marries Maxim de Winter in Monte Carlo after a few days. At his house, Manderley, his dead wife Rebecca’s initials are on everything. Mrs Danvers, the housekeeper, never seems to walk in, but is just there. She shows the girl Rebecca’s furs and nightdress, and an open window. Then Rebecca’s boat is found.'],
      ['Making it', 'It was Alfred Hitchcock’s first film in America. The producer, David O. Selznick, had just made Gone with the Wind, and sent him endless notes. Laurence Olivier wanted his girlfriend, Vivien Leigh, for the part, and was unkind to Joan Fontaine. Hitchcock told her that nobody liked her, so that she’d look scared.'],
    ],
    fits: 'In Daphne du Maurier’s book Maxim shot Rebecca. Under the film rules of 1940 a killer had to be punished, so here she falls and hits her head. Hitchcock was up for Best Director five times, and never won. Vertigo and Psycho weren’t even up for Best Picture.',
    stars: 'Laurence Olivier, Joan Fontaine', oscars: '2',
  },
  'how-green-was-my-valley': {
    text: 'A man remembers growing up in a Welsh mining village, as the coal and the family slowly come apart.',
    stories: [
      ['The story', 'Huw Morgan is packing to leave his valley, and remembers it when it was green. His father and five brothers all went down the pit. His sister Angharad loves the preacher, who’s too poor and too proud to ask her. Wages are cut, the brothers go abroad one by one, and the slag heap creeps up on the houses.'],
      ['Making it', 'It was meant to be filmed in Wales, in colour. The war stopped that, so a whole Welsh village was built in California. The hills were the wrong colour, so it was in black and white. Hardly any of the cast were Welsh, and nor was Richard Llewellyn, who wrote the book, although he said he was.'],
    ],
    fits: 'John Ford came from a big Irish family, and put it all in. He won Best Director four times, more than anybody. It won Best Picture for 1941, a week or two after America’s first weeks in the war had turned to bad news. People say that Citizen Kane was robbed. It was, but this one still makes you cry.',
    stars: 'Walter Pidgeon, Maureen O’Hara, Roddy McDowall', oscars: '5',
    know: ['Citizen Kane, often called the greatest film ever, lost to it.'],
  },
  'mrs-miniver': {
    text: 'An English family lives through Dunkirk and the bombing. It was made to win Americans over to the war.',
    stories: [
      ['The story', 'Kay Miniver has bought a hat that she can’t afford, and her husband a car. Then it’s September 1939. He takes his small boat to Dunkirk. She finds a German airman in her garden, and gives him milk. They read Alice in Wonderland to the children in the shelter as the bombs come down. There’s a flower show, and a death that you don’t expect.'],
      ['Making it', 'It began when America wasn’t in the war. The director, William Wyler, made the German airman nastier as he went on, and after Pearl Harbor nobody minded. The vicar’s speech at the end, in a church with no roof, was rewritten the night before.'],
    ],
    fits: 'Churchill said that it was worth more than a fleet of ships. President Roosevelt had it rushed into cinemas in 1942. It’s a Hollywood idea of an English village, and Londoners laughed at the size of the house. Wyler then flew on real bombing raids, and said that he’d got the war too soft. He put that right in The Best Years of Our Lives.',
    stars: 'Greer Garson, Walter Pidgeon', oscars: '6',
    know: ['Its last speech was printed on leaflets and dropped over Europe.', 'Garson’s speech of thanks is still the longest there’s been.'],
  },
  casablanca: {
    text: 'A bar owner in Morocco meets the woman who left him, and could help her husband escape the Nazis.',
    stories: [
      ['The story', 'Rick Blaine has a bar in Casablanca in December 1941, full of refugees trying to get to America. “I stick my neck out for nobody,” he says. Then Ilsa walks in. She’d left him at the station in Paris, in the rain. Her husband, Victor Laszlo, whom she’d thought was dead, is a hero of the resistance. Rick has two passes that could get them out, or him and her.'],
      ['Making it', 'The writers were still at work as they filmed. Ingrid Bergman asked which man she was going to end up with, and nobody could tell her. Many of the actors had really escaped from the Nazis. When they sing the Marseillaise to drown out the Germans, some of those tears aren’t acting. Conrad Veidt, who plays the Nazi major, had fled because his wife was Jewish.'],
    ],
    fits: 'It was one of about 50 films that the studio made that year, and nobody expected much. Allied troops landed in the real Casablanca weeks before it came out. America had been staying out of the war as well, and like Rick had changed its mind. It won Best Picture for 1943, and it probably has more famous lines than any other film.',
    stars: 'Humphrey Bogart, Ingrid Bergman', oscars: '3',
    know: ['Bogart stood on blocks to look taller than Bergman.'],
  },
  'going-my-way': {
    text: 'An easy-going young priest is sent to rescue a church in debt from the old one who runs it.',
    stories: [
      ['The story', 'Father O’Malley, who plays golf and writes songs, is sent to a New York church that’s about to lose its building. Father Fitzgibbon has been there for 45 years, and nobody dares tell him that he’s being replaced. O’Malley turns the local gang into a choir, and sells a song to pay the debt. As he leaves on Christmas Eve, the old man’s mother, who’s over 90, comes from Ireland.'],
      ['Making it', 'Leo McCarey, the director, had made Laurel and Hardy films. He let his actors make things up as they went. He showed the Pope the script, and gave some of his own money to have a church like that repaired.'],
    ],
    fits: 'It was the biggest film of 1944. Bing Crosby was the best-loved singer in the world, and in the last full year of the war people wanted to be told that things would be all right. The next year he played the same priest in The Bells of St Mary’s, with Ingrid Bergman as a nun. The winner that year, The Lost Weekend, was as dark as this is sunny.',
    stars: 'Bing Crosby, Barry Fitzgerald', oscars: '7',
    know: ['Fitzgerald was up for both Best Actor and Best Supporting Actor for the same part, so the rules were changed.', 'He knocked the head off his plaster Oscar playing golf at home.'],
  },
  'the-lost-weekend': {
    text: 'Four days in the life of a writer who can’t stop drinking.',
    stories: [
      ['The story', 'Don Birnam’s brother is taking him to the country to keep him sober. Don has a bottle hanging out of the window on a string. He gets rid of everyone, and spends four days going from bar to bar. He walks miles to sell his typewriter, and every pawnshop is shut for a Jewish holiday. He wakes up in a ward for drunks, and sees a bat eat a mouse in the wall.'],
      ['Making it', 'Billy Wilder read the book on a train. Ray Milland had only done light parts, and lost weight for it. He spent a night in the real ward at Bellevue Hospital, and ran away. For the street scenes the camera was hidden in a van, and some people thought that he really was drunk.'],
    ],
    fits: 'Drunks in films had always been funny. It came out in 1945, as millions of men were coming home, and drinking. At test screenings people laughed, until new music was put on it, with a whining electronic instrument, the theremin. Wilder was an Austrian Jew who’d lost his mother to the Nazis. He won again with The Apartment, a comedy with a sad side.',
    stars: 'Ray Milland, Jane Wyman', oscars: '4',
    know: ['It also won the top prize at the first Cannes festival.', 'The drinks industry is said to have offered millions to have it destroyed.'],
  },
  'the-best-years-of-our-lives': {
    text: 'Three men come home from the war to the same town, and find it hard to fit in.',
    stories: [
      ['The story', 'Three men get a lift home on a bomber. Al, a sergeant, is a banker, and his children have grown up without him. Fred was a captain, and all he can get is his old job selling ice cream. Homer, a sailor, lost his hands, and has hooks. He’s sure that his girl, Wilma, only pities him. He shows her how he can’t even button his pyjamas, and she does it for him.'],
      ['Making it', 'Harold Russell, who plays Homer, had lost his hands when some TNT went off in training. He’d never acted. The Academy gave him a special Oscar for bringing hope to other veterans, as they thought that he couldn’t win the real one. He won that too.'],
    ],
    fits: 'William Wyler had come back from flying with bombers, deaf in one ear. The last shot of Fred, among hundreds of scrapped planes, was real. It came out in 1946, and was the biggest hit since Gone with the Wind. It beat It’s a Wonderful Life. The Deer Hunter asked the same question after Vietnam.',
    stars: 'Fredric March, Myrna Loy, Dana Andrews', oscars: '7, and a special one',
  },
  'gentleman-s-agreement': {
    text: 'A journalist pretends to be Jewish to see how he’ll be treated.',
    stories: [
      ['The story', 'Phil Green, a writer, is asked for articles on hatred of Jews, and can’t think how to begin. He tells people that he’s Jewish. A hotel suddenly has no rooms. His son is called names. His secretary says that she’s Jewish, and had to change her name to get the job. His fiancée, Kathy, is horrified by it all, but wishes that he’d stop, and that’s what it’s really about.'],
      ['Making it', 'Darryl Zanuck, who ran Fox, wasn’t Jewish. Other studio bosses, who were, asked him to leave it alone. Elia Kazan directed it, though he later said that it was too polite.'],
    ],
    fits: 'It won Best Picture for 1947, two years after the Nazis’ death camps had been found. The same autumn a committee in Washington began hunting communists in Hollywood. Some of the people in it were soon out of work, and one, John Garfield, died of a heart attack. Kazan gave the committee names, and then made On the Waterfront.',
    stars: 'Gregory Peck, Dorothy McGuire', oscars: '3',
    remember: 'A gentleman’s agreement is one that nobody writes down.',
  },
  hamlet: {
    text: 'Shakespeare’s prince of Denmark, cut to two and a half hours and filmed in shadowy black and white.',
    stories: [
      ['The story', 'Hamlet’s father, the King of Denmark, is dead, and his uncle has married his mother. His father’s ghost says that it was murder. Hamlet waits, talks to himself, and has some actors put on a play to catch the king. He kills the wrong man. His girl, Ophelia, drowns. It ends with a sword fight, poison and four bodies.'],
      ['Making it', 'Laurence Olivier cut the play almost in half. Rosencrantz and Guildenstern are gone. He’s heard thinking “To be or not to be”, with his mouth shut. In the last scene he jumped from four metres up on to the man playing Claudius, and knocked out his teeth. The camera creeps about the castle as if it were a horror film.'],
    ],
    fits: 'Olivier had filmed Henry V in bright colour to cheer people up in 1944. This came out in 1948, cold and grey. American studios weren’t pleased that a foreign film had won. It’s the only film of a Shakespeare play to do so, though West Side Story and Shakespeare in Love borrowed him.',
    stars: 'Laurence Olivier, Jean Simmons', oscars: '4',
    know: ['It was the first British film to win.', 'Olivier is the first person to have directed himself to Best Actor.'],
  },
  'all-the-king-s-men': {
    text: 'An honest country lawyer goes into politics, and becomes as crooked as the men he fought.',
    stories: [
      ['The story', 'Willie Stark, a farmer who has taught himself law, runs for office against a crooked machine, and finds that they’re only using him. He tears up his dull speech, and tells the crowd that he’s a hick like them. He builds roads and hospitals. He also takes bribes, blackmails a judge, and lets people be beaten up. A reporter, Jack Burden, watches it all and goes along.'],
      ['Making it', 'Robert Rossen filmed it in real small towns in California, with local people as the crowds. He used first takes, before anybody was too good. Broderick Crawford had mostly played thugs, and won Best Actor.'],
    ],
    fits: 'Robert Penn Warren’s novel had won the Pulitzer prize, and his model was Huey Long, who ran Louisiana in the Depression. It won Best Picture for 1949. Rossen had been a communist, and was thrown out of the party over it. Then he couldn’t work until he gave the committee names, like Kazan. It’s still brought up whenever a loud man says that he speaks for the people.',
    stars: 'Broderick Crawford, Mercedes McCambridge', oscars: '3',
    remember: 'Humpty Dumpty: he’s going to have a great fall.',
  },
  'all-about-eve': {
    text: 'An ageing star of the stage takes in a fan, who turns out to want her whole life.',
    stories: [
      ['The story', 'Margo Channing, a star of 40, takes pity on Eve Harrington, who has seen her play every night, standing in the rain. Eve makes herself useful. Bit by bit she takes over Margo’s clothes, her part, and tries for her man. Addison DeWitt, a critic with a cigarette holder, sees what she is, and owns her. At the end Eve finds a girl in her own flat, trying on her cloak.'],
      ['Making it', 'Bette Davis got the part because another actress hurt her back. She was past 40, and between jobs, and in love with her leading man, whom she married. Both she and Anne Baxter were up for Best Actress, and people say that they split the vote.'],
    ],
    fits: 'Joseph L. Mankiewicz wrote and directed it, and won for both, as he had the year before. It came out in 1950, as television was starting to take the audience away. Sunset Boulevard, about an old film star, came out that same year. Only Titanic and La La Land have equalled its 14 nominations, and in 2025 Sinners passed them all with 16.',
    stars: 'Bette Davis, Anne Baxter, George Sanders', oscars: '6',
    know: ['“Fasten your seatbelts, it’s going to be a bumpy night.”', 'Marilyn Monroe has a small part.'],
  },
  'an-american-in-paris': {
    text: 'An American painter in Paris falls for a girl, and dances to Gershwin.',
    stories: [
      ['The story', 'Jerry stayed on in Paris after the war to paint. A rich woman wants to buy his pictures, and him. He falls for Lise, who works in a perfume shop, and she’s engaged to his friend, who hid her from the Nazis. Between that there’s I Got Rhythm with some children, and at the end a dream, in which he dances through pictures by Dufy, Renoir, Rousseau and Toulouse-Lautrec.'],
      ['Making it', 'Gene Kelly made up the dances. He’d seen Leslie Caron in a ballet in Paris when she was 17. She’d been half-starved in the war, and could only work every other day. The ballet took a month, and it shows her in his arms at a fountain, to Gershwin’s music.'],
    ],
    fits: 'Everyone thought that A Streetcar Named Desire would win for 1951. It was the peak of MGM’s musicals. Singin’ in the Rain, with Kelly as well, came out weeks after this won, and was hardly noticed at the Oscars. Many people think that it’s better. La La Land’s last dream is a love letter to this one.',
    stars: 'Gene Kelly, Leslie Caron', oscars: '6',
    know: ['It ends with a ballet that lasts 17 minutes and cost half a million dollars.', 'All but a few shots were filmed in California.'],
  },
  'the-greatest-show-on-earth': {
    text: 'Love, jealousy and a train crash in a travelling circus, with a real circus taking part.',
    stories: [
      ['The story', 'Brad, who runs the circus, thinks of nothing else. Holly has to give the middle ring to the Great Sebastian, a handsome show-off, and she and he try to outdo each other on the trapeze, until he falls. An elephant trainer is jealous. A clown, Buttons, never takes off his make-up, because the police want him. Then two trains crash, with lions loose, and the show goes on.'],
      ['Making it', 'Cecil B. DeMille had been making films since 1914. He followed the Ringling Brothers circus, and used about 1,400 of its people and animals. Betty Hutton really learned to swing. He speaks the introduction himself.'],
    ],
    fits: 'It won Best Picture for 1952, and High Noon was expected to. High Noon was seen as an attack on the hunt for communists in Hollywood, which DeMille supported. He’d also never won, and he was 70. Steven Spielberg says that it was the first film he ever saw, and that the train crash made him want to do it too.',
    stars: 'Betty Hutton, Charlton Heston, James Stewart', oscars: '2',
    know: ['It’s often named as one of the weakest winners. High Noon and Singin’ in the Rain came out the same year.'],
  },
  'from-here-to-eternity': {
    text: 'Soldiers in Hawaii drink, fight and fall in love in the weeks before Pearl Harbor.',
    stories: [
      ['The story', 'Private Prewitt, a bugler, won’t box for his company, because he once blinded a man. They make his life a misery. His friend Maggio, small, Italian and cheeky, ends up in the stockade with a sergeant who likes hitting people. Sergeant Warden is having an affair with his captain’s wife. Prewitt plays the Last Post for Maggio, crying. It’s early December 1941, and planes come over.'],
      ['Making it', 'The novel, by James Jones, was full of swearing and sex, and people said that it could never be filmed. Fred Zinnemann got it past the army and the censors. Frank Sinatra had lost his voice and his contract, begged for the part, and took a tiny fee. The horse’s head in The Godfather is a joke about how he’s supposed to have got it.'],
    ],
    fits: 'It won eight Oscars for 1953, as many as Gone with the Wind. The war had been over long enough to say that the army could be cruel. Burt Lancaster and Deborah Kerr in the surf has been copied in everything from Airplane! to Shrek 2. Zinnemann won again with A Man for All Seasons.',
    stars: 'Burt Lancaster, Deborah Kerr, Frank Sinatra', oscars: '8',
    know: ['The kiss in the waves is one of the most copied scenes ever.', 'Sinatra’s career was in trouble, and this rescued it.'],
  },
  'on-the-waterfront': {
    text: 'A docker who used to box has to choose whether to speak up against the gangsters who run the port.',
    stories: [
      ['The story', 'Terry Malloy keeps pigeons and runs errands for Johnny Friendly, who runs the docks. He calls a friend up to the roof, and the friend is thrown off, because he was going to talk. Terry falls in love with the dead man’s sister, Edie. His brother Charley, who’s Friendly’s lawyer, is sent to shut him up, or else. In the back of a taxi Terry tells him that he could have been somebody.'],
      ['Making it', 'It was filmed on the docks in Hoboken in the freezing winter, with real dockers. Marlon Brando picks up Edie’s glove when she drops it, and puts it on. That wasn’t in the script. He’d leave at four every day to see his psychiatrist.'],
    ],
    fits: 'The story came from real articles about the New York docks. The director, Elia Kazan, and the writer, Budd Schulberg, had both named communists to Congress, and many think that they were explaining themselves. When Kazan got an honorary Oscar in 1999 half the room didn’t clap. Actors date everything from before and after Brando here. Rocky, a later film about a boxer, tells a similar story with a happy ending.',
    stars: 'Marlon Brando, Eva Marie Saint', oscars: '8',
    know: ['“I coulda been a contender.”'],
  },
  marty: {
    text: 'A shy butcher of 34 meets a shy teacher at a dance.',
    stories: [
      ['The story', 'Marty lives with his mother in the Bronx, and all of his brothers and sisters are married. “What do you feel like doing tonight?” “I don’t know, what do you feel like doing?” he and his friend say every Saturday. At a dance a man offers him five dollars to take his plain date off his hands. He’s shocked. He finds her crying, and they talk all night. The next day everyone tells him that she’s a dog.'],
      ['Making it', 'Paddy Chayefsky had written it for live television. The story goes that the producers made it as a film hoping to lose money for the tax man. Ernest Borgnine had been the sergeant who kills Sinatra in From Here to Eternity, and people were amazed that he could be so gentle. Betsy Blair was nearly kept out for her politics.'],
    ],
    fits: 'It won Best Picture for 1955, and won the top prize at Cannes too, just as it was renamed the Palme d’Or. Only The Lost Weekend before it, and Parasite and Anora since, have won both. Films were getting wider and louder to fight television, and here was one from television about nothing much. It cost less than the advertising did.',
    stars: 'Ernest Borgnine, Betsy Blair', oscars: '4',
    know: ['At 90 minutes, it’s the shortest winner.', 'It began as a television play.'],
  },
  'around-the-world-in-80-days': {
    text: 'Phileas Fogg bets that he can go round the world in 80 days, and sets off with his servant.',
    stories: [
      ['The story', 'Phileas Fogg, a very exact Englishman, bets his club that he can go round the world in 80 days. Passepartout, his servant, fights a bull in Spain. They save a princess in India from her husband’s funeral pyre. A detective thinks that he’s a bank robber. There are Sioux, a burning ship, and one day that nobody had counted.'],
      ['Making it', 'Mike Todd had never made a film, and ran out of money again and again. He used 13 countries, thousands of extras, and nearly 8,000 animals. He invented the “cameo”, and got Frank Sinatra, Marlene Dietrich, Noël Coward and Buster Keaton to do one. The balloon was his idea.'],
    ],
    fits: 'It won Best Picture for 1956, the age of the huge screen. Todd married Elizabeth Taylor the next year, and was killed in a plane crash a year after that. People now find it long. It beat The Ten Commandments and Giant, and Cantinflas, who was Mexico’s Charlie Chaplin, is the best thing in it.',
    stars: 'David Niven, Cantinflas', oscars: '5',
    know: ['About 40 famous people pop up in tiny parts, and the word cameo was made popular by it.', 'The balloon isn’t in Jules Verne’s book.'],
  },
  'the-bridge-on-the-river-kwai': {
    text: 'A British colonel, held by the Japanese, builds them a railway bridge and becomes far too proud of it.',
    stories: [
      ['The story', 'Colonel Nicholson won’t let his officers do manual work for the Japanese, and is shut in an iron hut in the sun until Colonel Saito gives in. Then he looks at the bridge that his men have been messing up, and decides to show the Japanese how it’s done. He puts sick men to work. An American who had escaped is sent back to blow it up. “What have I done?” says Nicholson.'],
      ['Making it', 'David Lean filmed it in Sri Lanka, and really did blow up a bridge with a train on it. He and Alec Guinness argued for months. Guinness said later that he’d copied his walk from the hut from his own small son, who’d been ill.'],
    ],
    fits: 'About 13,000 prisoners and perhaps 100,000 Asian workers died on the real railway. The real British colonel, Philip Toosey, did all that he could to slow it down, and his men hated the film. The writers, who’d been banned as communists, got their Oscars in 1984, when both were dead. Lean next made Lawrence of Arabia, about another man who loses himself.',
    stars: 'Alec Guinness, William Holden', oscars: '7',
    know: ['Its two writers were banned in Hollywood, so the Oscar went to the author of the book, who hardly spoke English.', 'The tune they whistle is Colonel Bogey.'],
  },
  gigi: {
    text: 'A girl in Paris is brought up to be a rich man’s mistress, but he falls in love with her.',
    stories: [
      ['The story', 'Gigi lives in Paris in about 1900 with a grandmother and a great-aunt, who teaches her how to eat small birds, choose cigars and tell real jewels. She’s to be a rich man’s mistress, as they were. Gaston, who’s rich and bored by everything, comes round to play cards with them, and suddenly sees that she’s grown up. She tells him that she’d rather be miserable with him than without him.'],
      ['Making it', 'It came from a story by Colette, who had known that world. Alan Jay Lerner and Frederick Loewe had just done My Fair Lady on Broadway, and this is really the same story. They filmed in the real Maxim’s. Cecil Beaton did all the clothes.'],
    ],
    fits: 'It won nine Oscars for 1958, a record that lasted for one year, until Ben-Hur. It was almost the last great MGM musical. Maurice Chevalier singing Thank Heaven for Little Girls makes people squirm now. The Last Emperor and The Return of the King have also won everything that they were up for.',
    stars: 'Leslie Caron, Louis Jourdan, Maurice Chevalier', oscars: '9',
    know: ['The next day, MGM’s telephone operators answered “M-Gigi-M”.'],
  },
  'ben-hur': {
    text: 'A Jewish prince, made a slave by an old friend, takes his revenge in a chariot race.',
    stories: [
      ['The story', 'Judah Ben-Hur, a rich Jew in Jerusalem, meets his old friend Messala, now a Roman officer, who wants him to inform on his people. A tile falls on the new governor. Messala sends Judah to row in the galleys, and his mother and sister to prison. On the way a carpenter gives him water. He saves a Roman’s life, is adopted, and comes back to race Messala. All the while the story of Jesus goes on in the corner of the picture.'],
      ['Making it', 'The set for the race was the biggest ever built, with sand brought from the beach. Charlton Heston learned to drive the four horses, and was thrown half out of the chariot in one shot. It was really his stuntman, and they kept it in. William Wyler had been an assistant on the silent version in 1925.'],
    ],
    fits: 'MGM was nearly broke, and spent 15 million dollars. It took ten times that. The author, Lew Wallace, had been a general in the American Civil War. It won 11 Oscars for 1959, and for 38 years nobody matched it. The race in Star Wars: The Phantom Menace is this one with engines.',
    stars: 'Charlton Heston, Stephen Boyd', oscars: '11',
    know: ['It was the first to win 11. Titanic and The Return of the King have matched it.', 'The race took five weeks to film, and nobody was killed.'],
  },
  'the-apartment': {
    text: 'An office worker gets on by lending his flat to his bosses for their affairs. Then he falls for one of the women.',
    stories: [
      ['The story', 'C. C. Baxter is one of 31,259 people at an insurance company. Four managers borrow his key, and he walks the streets till they’ve finished. He gets promoted. He likes Fran, who works the lift. The big boss, Sheldrake, wants the key too. On Christmas Eve Baxter finds Fran in his bed, and she’s taken all of his sleeping pills. He strains spaghetti through a tennis racket, and keeps her playing cards.'],
      ['Making it', 'Billy Wilder got the idea from Brief Encounter: what about the friend whose flat it is? The rules wouldn’t have let him make it in the 1940s. He and I. A. L. Diamond were still writing it as they filmed. They noticed Shirley MacLaine learning to play gin rummy, and put it in.'],
    ],
    fits: 'It won Best Picture for 1960. A woman is said to have hit Fred MacMurray, who plays Sheldrake, with her handbag outside Disneyland. Wilder had won with The Lost Weekend, and was the first to win for producing, directing and writing one film. American Beauty and Mad Men owe it a lot. “Shut up and deal” is one of the best last lines.',
    stars: 'Jack Lemmon, Shirley MacLaine', oscars: '5',
    know: ['It was the last all black and white winner until The Artist.', 'The desks at the back of the office were tiny, with children at them, to make it look bigger.'],
  },
  'west-side-story': {
    text: 'Romeo and Juliet among the street gangs of New York, with songs by Leonard Bernstein and Stephen Sondheim.',
    stories: [
      ['The story', 'The Jets are white, and the Sharks have come from Puerto Rico. Tony, who used to be a Jet, meets Maria, whose brother Bernardo leads the Sharks, at a dance. They sing to each other on a fire escape. He tries to stop a fight, and his friend Riff is killed, and he kills Bernardo. By the next night he’s dead as well, and the gangs carry him away together.'],
      ['Making it', 'The opening was filmed in streets that were about to be knocked down to build the Lincoln Center. Jerome Robbins, who’d made the dances, had them done over and over until people burned their knee pads. He was sacked for being slow, and shared the Oscar for Best Director. Rita Moreno, who really was Puerto Rican, had to wear dark make-up.'],
    ],
    fits: 'It moves the story of Romeo and Juliet to the poor streets of New York. It won ten Oscars for 1961. Only Ben-Hur, Titanic and The Return of the King have more. It showed that a musical could be about violence and real city life. In 2021 Steven Spielberg made it again, with Rita Moreno, who was nearly 90, in a new part.',
    stars: 'Natalie Wood, Richard Beymer, Rita Moreno', oscars: '10',
    know: ['Someone else sang for Natalie Wood.', 'Ariana DeBose won for the same part as Rita Moreno, 60 years later.'],
  },
  'lawrence-of-arabia': {
    text: 'A British officer leads an Arab revolt across the desert in the First World War, and loses himself in it.',
    stories: [
      ['The story', 'T. E. Lawrence, a young officer who can’t salute properly, is sent to find Prince Faisal. He crosses the Nefud desert, which can’t be done, goes back for a man who’s fallen behind, and takes the port of Aqaba from the land side. Later he has to shoot that same man. He finds out that he enjoyed it. The Arabs take Damascus, and politicians have already divided it up.'],
      ['Making it', 'David Lean spent over a year in Jordan and other deserts, with King Hussein’s army. Omar Sharif’s arrival, a dot that turns into a man on a camel, was done with a special lens. Peter O’Toole was thrown under the camels, and his own stood over him. “If you’d been any prettier it would have been Florence of Arabia,” Noël Coward told him.'],
    ],
    fits: 'The real Lawrence was much shorter, and didn’t look like that. Britain and France had made a secret deal, and the borders that they drew are still being fought over. It won seven Oscars for 1962. Spielberg watches it before he starts a film. Lean had already won with The Bridge on the River Kwai. People who’ve only seen it on television haven’t seen it.',
    stars: 'Peter O’Toole, Omar Sharif, Alec Guinness', oscars: '7',
    know: ['It’s nearly four hours long, and no woman speaks in it.', 'O’Toole was up for eight Oscars and never won.', 'He sat on foam rubber on his camel.'],
  },
  'tom-jones': {
    text: 'A cheerful young man, found in a squire’s bed as a baby, eats and loves his way across 18th-century England.',
    stories: [
      ['The story', 'Squire Allworthy finds a baby in his bed. He brings up Tom, who’s kind, handsome and can’t say no. He loves Sophie Western, the girl next door, and she’s to marry sly Blifil, Allworthy’s nephew. Tom is turned out, and goes to London by way of several beds. One lady turns out, he’s told, to be his mother. They get him down from the gallows just in time.'],
      ['Making it', 'Albert Finney thought that it was a silly part, and asked for a share of the profits, and it made him rich. The director, Tony Richardson, used every trick: speeding it up, freezing it, and having people talk to the camera. Half the cast drank, and one day an actor passed out in the hunt. The dinner took three hours and made them ill.'],
    ],
    fits: 'British films had been about angry young men in back streets, and Finney had been one of them. This was in colour, and rude, and it came out as the Beatles did. It won Best Picture for 1963. The next year’s James Bond and A Hard Day’s Night went on with the fun. Henry Fielding’s book, from 1749, was one of the first novels in English, and was blamed for an earthquake.',
    stars: 'Albert Finney, Susannah York', oscars: '4',
    know: ['A meal eaten without a word is its most famous scene.'],
    remember: 'From Henry Fielding’s novel, not the singer, who took his name from it.',
  },
  'my-fair-lady': {
    text: 'A professor bets that he can pass off a flower seller as a duchess by teaching her to speak.',
    stories: [
      ['The story', 'Eliza Doolittle sells violets outside the opera. Professor Higgins, who can tell what street you’re from by your voice, bets Colonel Pickering that he can pass her off as a duchess at a ball. “The rain in Spain stays mainly in the plain.” At Ascot she sounds perfect, and shouts at a horse to move its arse. When he’s won, she asks what’s to become of her.'],
      ['Making it', 'Jack Warner paid over five million dollars for the rights. He thought that Julie Andrews, who’d done it on the stage, wasn’t famous enough. Audrey Hepburn trained her voice for weeks, and then heard that somebody else would sing. She walked off, and came back the next day to say sorry. Rex Harrison couldn’t sing, and talked it, with a microphone in his tie.'],
    ],
    fits: 'Bernard Shaw’s play Pygmalion, from 1913, was about class and women’s freedom, and he hated the idea that they’d marry. The play’s name comes from a Greek who made a statue and fell in love with it. It won eight Oscars for 1964. When Andrews won for Mary Poppins she thanked Jack Warner. The next year she had The Sound of Music.',
    stars: 'Audrey Hepburn, Rex Harrison', oscars: '8',
    know: ['Marni Nixon did most of Hepburn’s singing.'],
    remember: 'From Shaw’s play Pygmalion.',
  },
  'the-sound-of-music': {
    text: 'A young nun is sent to look after seven children in Austria, and marries their father, as the Nazis arrive.',
    stories: [
      ['The story', 'Maria is always late for prayers, so the nuns send her to look after Captain von Trapp’s seven children. He calls them with a whistle. She makes them clothes from the curtains and teaches them to sing. She falls in love with him, runs back to the convent, and is told to climb every mountain. They come home from their honeymoon, and there’s a Nazi flag on the house.'],
      ['Making it', 'It rained in Salzburg for weeks. The helicopter that films Julie Andrews at the start kept knocking her flat. Christopher Plummer called it “The Sound of Mucus”, and drank. In the boat scene she was supposed to catch the smallest girl, who couldn’t swim, and fell the other way.'],
    ],
    fits: 'The critics called it sugar. It took more money than Gone with the Wind had, and in some towns more people saw it than lived there. The real Maria was stricter, married him in 1927, and didn’t love him at first, she said. She’d sold the rights for about 9,000 dollars. It won Best Picture for 1965, and five years later the big musical was dead.',
    stars: 'Julie Andrews, Christopher Plummer', oscars: '5',
    know: ['It rescued its studio, which Cleopatra had nearly ruined.', 'The real von Trapps left by train, not over the mountains.'],
  },
  'a-man-for-all-seasons': {
    text: 'Thomas More won’t say that Henry VIII is right to leave his wife, and goes to the block for it.',
    stories: [
      ['The story', 'Henry VIII comes up the river to see his friend Thomas More, and tells him that he’s getting a new wife. More won’t argue, and won’t agree. He resigns, and says nothing. The law says that silence means yes. Thomas Cromwell needs more than that. Richard Rich, who wanted a job, lies on oath, and gets Wales. “It profits a man nothing to give his soul for the whole world,” says More. “But for Wales?”'],
      ['Making it', 'Fred Zinnemann had little money, and people worked for low pay because they liked it. Orson Welles is Cardinal Wolsey, huge, in red, in a tiny red room. They needed snow for a scene, and it came.'],
    ],
    fits: 'Robert Bolt’s play was about a man who knows where he stops. The studios had been full of people who’d given names to a committee, and those who wouldn’t, and Zinnemann had been one of the ones who stood up. It won six Oscars for 1966. The real More had Protestants burned, and Hilary Mantel’s Wolf Hall takes Cromwell’s side. Paul Scofield didn’t go to the Oscars, and was found mending his shed.',
    stars: 'Paul Scofield, Robert Shaw, Orson Welles', oscars: '6',
    know: ['Scofield had played the part on stage, and was hardly known in films.'],
  },
  'in-the-heat-of-the-night': {
    text: 'A black detective from Philadelphia has to work with a white police chief on a murder in Mississippi.',
    stories: [
      ['The story', 'A rich man is found dead in Sparta, Mississippi. The police arrest a Black stranger at the station, with money in his wallet. He’s Virgil Tibbs, the best murder detective in Philadelphia. Chief Gillespie, who chews gum and is lonely, needs him, and hates it. A planter slaps Tibbs, and Tibbs slaps him straight back.'],
      ['Making it', 'Sidney Poitier had been chased by the Klan in Mississippi, and wouldn’t film there. They did a few days in Tennessee, and he slept with a gun under his pillow. He had the slap put in his contract, so that no cinema could cut it out. The director, Norman Jewison, got Rod Steiger to chew over 200 packs of gum.'],
    ],
    fits: 'It came out in August 1967, a summer of riots. Black audiences cheered at that slap, and white ones gasped. It beat The Graduate and Bonnie and Clyde. Poitier had three hits that year, and wasn’t up for any of them. It was the first winner about race with a Black man in the lead. Driving Miss Daisy and Green Book, which won much later, are a good deal gentler.',
    stars: 'Sidney Poitier, Rod Steiger', oscars: '5',
    know: ['It was mostly filmed in Illinois, because Poitier wasn’t safe in the South.', 'The Oscars were put off for two days after Martin Luther King was killed.'],
  },
  oliver: {
    text: 'Dickens’s orphan asks for more, runs away to London and falls in with Fagin’s gang of thieves.',
    stories: [
      ['The story', 'Oliver Twist asks for more, and is sold to an undertaker. He runs off to London, and the Artful Dodger tells him to consider himself at home. Fagin teaches the boys to pick a pocket or two. Nancy loves Bill Sikes as long as he needs her, and tries to get Oliver back to his family. Sikes kills her for it. Fagin loses his jewels in the mud, and dances off with the Dodger.'],
      ['Making it', 'Carol Reed, who’d made The Third Man, had never done a musical. A whole London was built at Shepperton. Consider Yourself has hundreds of people in it, and butchers, newsboys and a milkman who all dance. Mark Lester was so tone deaf that they had to give up on his singing. Oliver Reed, the director’s nephew, scared the children for real.'],
    ],
    fits: 'Lionel Bart had written the show, and couldn’t read music. He sold the rights to pay for a flop, and it cost him a fortune. It won Best Picture for 1968, when students were on the streets, and 2001: A Space Odyssey wasn’t even nominated for Best Picture. The next year an X-rated film won, Midnight Cowboy, and it was a different world.',
    stars: 'Ron Moody, Mark Lester, Oliver Reed', oscars: '5, and a special one',
    know: ['It was the last musical to win until Chicago, 34 years on.'],
    remember: 'It has an exclamation mark, as musicals do.',
  },
  'midnight-cowboy': {
    text: 'A Texan comes to New York to make money out of rich women, and ends up sharing a condemned flat with a sick conman.',
    stories: [
      ['The story', 'Joe Buck, who washes dishes in Texas, puts on a fringed jacket and takes the bus to New York, sure that rich women will pay him. The first one gets 20 dollars out of him. Ratso Rizzo, who limps and coughs, cheats him, and then takes him in. They steal food, and dream of Florida. Ratso is ill. On the bus to Miami he dies, with the sun coming up, in a new shirt with palm trees on it.'],
      ['Making it', 'John Schlesinger was English, and saw New York with fresh eyes. Dustin Hoffman had just been the clean boy in The Graduate, and met a producer on a street corner in a dirty raincoat to show that he could do it. He put pebbles in his shoe for the limp. Jon Voight got next to nothing.'],
    ],
    fits: 'The writer, Waldo Salt, had been banned for his politics in the 1950s. It won Best Picture for 1969, weeks after the last of a run of family musicals. An X then only meant for adults. It was a love story of a kind that couldn’t be called one. Hollywood had been taken over by the young, and The French Connection and The Godfather were on their way.',
    stars: 'Jon Voight, Dustin Hoffman', oscars: '3',
    know: ['It’s the only winner to have been given an X certificate.', '“I’m walking here!” was shouted at a real taxi, by most accounts.'],
  },
  patton: {
    text: 'The American general, brave, brilliant and impossible, in the Second World War.',
    stories: [
      ['The story', 'General George Patton thinks that he fought at Carthage in another life. He beats Rommel’s men in Tunisia, and races his rival, Montgomery, across Sicily. In a hospital he slaps a soldier with shell shock and calls him a coward. He has to say sorry to the whole army. Eisenhower gives him another go, and he tears across France. When the war’s over there’s nothing for him.'],
      ['Making it', 'Francis Ford Coppola wrote the script, and was sacked, partly because of the odd opening, where Patton talks to us in front of the flag. They used it in the end. George C. Scott hadn’t wanted it to come first, as he was afraid that nothing else would live up to it. The Spanish army played everyone.'],
    ],
    fits: 'It won seven Oscars for 1970, with the war in Vietnam going on. Those who were for it saw a hero, and those who were against it saw a madman, and both bought tickets. President Nixon watched it again and again, around the time that he sent troops into Cambodia. The real Patton died after a car crash in December 1945. Coppola used his Oscar to get The Godfather.',
    stars: 'George C. Scott, Karl Malden', oscars: '7',
    know: ['Scott turned down his Oscar. He called the awards a meat parade.'],
  },
  'the-french-connection': {
    text: 'Two rough New York detectives go after a gang bringing in heroin from Marseille.',
    stories: [
      ['The story', 'Popeye Doyle, who’s rude, racist and never stops, and his partner, Cloudy Russo, follow a small-time gangster because he’s spending too much. It leads to a smooth Frenchman, Charnier, with a car full of heroin. He gets off an underground train, waves, and leaves Doyle on it. A killer takes a train over the street, and Doyle chases it in a car underneath.'],
      ['Making it', 'The real policemen, Eddie Egan and Sonny Grosso, were on the set. They took the car apart and couldn’t find the drugs either, until they weighed it. The chase was driven by a stuntman, Bill Hickman, for 26 blocks, and one of the crashes was with a man on his way to work. William Friedkin was in the back with a camera. Gene Hackman nearly gave up, because he couldn’t stand Doyle.'],
    ],
    fits: 'It won Best Picture for 1971. Policemen in films had been heroes. This one shoots the wrong man, and the ending just stops. New York was falling to bits, and it looks it. Friedkin made The Exorcist next. After it came 20 years of cops who don’t follow the rules, and car chases that all try to be this one.',
    stars: 'Gene Hackman, Roy Scheider', oscars: '5',
    know: ['The car chase under the railway was partly shot in real traffic, without permission.'],
  },
  'the-godfather': {
    text: 'A Mafia boss’s youngest son, who wanted nothing to do with it, takes over the family.',
    stories: [
      ['The story', 'At his daughter’s wedding Don Vito Corleone grants favours. His son Michael, back from the war, tells his girlfriend: “That’s my family, Kay. It’s not me.” His father says no to drugs, and is shot. Michael offers to kill the men who did it, in a restaurant, with a gun taped behind the toilet. He hides in Sicily. At the end, as he stands godfather in church, his enemies are killed, one after another. A door closes on Kay.'],
      ['Making it', 'The studio didn’t want Marlon Brando, who was trouble, or Al Pacino, who was unknown and short. Francis Ford Coppola was nearly sacked several times. Brando stuffed his cheeks for his test, and read his lines off cards. The cat was a stray. The real Mafia had the word “Mafia” taken out, and some of them were extras.'],
    ],
    fits: 'Coppola hadn’t wanted to do it. He thought that Mario Puzo’s book was cheap. Then he saw that it was about a king with three sons, and about America. It won Best Picture for 1972, and was the biggest hit there’d been. Part II won as well. Real gangsters began to talk like it, and The Sopranos never stops quoting it.',
    stars: 'Marlon Brando, Al Pacino, James Caan', oscars: '3',
    know: ['Brando sent a Native American actress, Sacheen Littlefeather, to refuse his Oscar.', 'The horse’s head was real.', '“I’m gonna make him an offer he can’t refuse.”'],
  },
  'the-sting': {
    text: 'Two conmen in Chicago in the 1930s set up a fake betting shop to rob a gangster.',
    stories: [
      ['The story', 'Johnny Hooker cons a man out of 11,000 dollars, and it belongs to Doyle Lonnegan, a gangster, who has his old partner killed. Hooker finds Henry Gondorff, the best there is, asleep and drunk. They build a betting shop with fake phones and dozens of actors, so that Lonnegan will put half a million on a horse. Gondorff beats him at cards on a train, cheating better than he does. There’s one last trick at the end, and it fools the audience too.'],
      ['Making it', 'David S. Ward read up on real conmen. George Roy Hill gave it title cards like an old magazine. The hands that shuffle the cards belong to an expert, John Scarne. Robert Shaw had hurt his leg, and so Lonnegan limps.'],
    ],
    fits: 'It won seven Oscars for 1973, and beat The Exorcist. It was a rest from The Godfather, with nice crooks and proper hats. One of its producers, Julia Phillips, was the first woman to win Best Picture. Scott Joplin, whose music it is, had died poor in 1917. Everything from Ocean’s Eleven to Hustle uses the same trick of not telling you quite everything.',
    stars: 'Paul Newman, Robert Redford', oscars: '7',
    know: ['It made Scott Joplin’s piano rags popular again, 70 years after he wrote them.'],
    remember: 'Newman and Redford also made Butch Cassidy and the Sundance Kid.',
  },
  'the-godfather-part-ii': {
    text: 'Michael Corleone goes from bad to worse, while we see how his father began.',
    stories: [
      ['Two stories', 'Michael Corleone lives at Lake Tahoe, and somebody shoots at his bedroom. He goes to Cuba, just as the revolution comes, and finds out that it was his brother Fredo. “I know it was you, Fredo. You broke my heart.” In between we see their father, Vito, come to New York as a boy who doesn’t speak, and become the man whom people go to for help. One builds a family, and the other destroys it.'],
      ['Making it', 'Francis Ford Coppola only did it if he could have his own way. Robert De Niro had tried out for the first one. He went to Sicily for months to learn how they speak. Lee Strasberg, who’d taught Al Pacino, plays the old gangster. It went from 1901 to 1959 and back so often that test audiences were lost, and it was cut again in a few weeks.'],
    ],
    fits: 'It won six Oscars for 1974, and beat Chinatown and Coppola’s own The Conversation. Sequels had mostly been cheap, and hardly any had “Part II” in the title. Now they all do. The third, in 1990, isn’t as good. People still argue over which of the first two is better.',
    stars: 'Al Pacino, Robert De Niro, Diane Keaton', oscars: '6',
    know: ['De Niro and Brando both won Oscars for the same person, Vito Corleone.'],
  },
  'one-flew-over-the-cuckoo-s-nest': {
    text: 'A prisoner fakes madness to get out of work, and takes on the nurse who runs his ward.',
    stories: [
      ['The story', 'R. P. McMurphy thinks that he can get out of prison work by acting mad. On Nurse Ratched’s ward there’s quiet music, pills, and a meeting every day where she picks at people. He gets the men betting, takes them fishing, and pretends to watch the baseball when she won’t turn it on. He finds out that most of them could leave. After a party she shames young Billy, who kills himself. McMurphy goes for her throat, and they cut a piece out of his brain. A silent giant, Chief Bromden, sets him free.'],
      ['Making it', 'Kirk Douglas had played it on the stage, and tried for years to have it filmed. By then he was too old, so his son Michael did it, with Jack Nicholson. The head of the real hospital plays the doctor. Milos Forman often didn’t tell the actors when they were being filmed.'],
    ],
    fits: 'Ken Kesey wrote the book in 1962, after he’d worked nights on such a ward, and the Chief tells it. He was so cross that he wouldn’t watch it. Forman had left Czechoslovakia when the Russians came. “The Communist Party was my Nurse Ratched,” he said. It won the five biggest Oscars, including Best Picture, for 1975, and beat Jaws. He won again with Amadeus.',
    stars: 'Jack Nicholson, Louise Fletcher', oscars: '5',
    know: ['It was the second to win all five of the biggest Oscars.'],
  },
  rocky: {
    text: 'A nobody from Philadelphia gets a chance to fight the heavyweight champion of the world.',
    stories: [
      ['The story', 'Rocky Balboa collects debts for a gangster, and boxes for 40 dollars. He has two turtles. The champion, Apollo Creed, wants to give a nobody a chance for the 200th birthday of America, and likes his nickname, the Italian Stallion. Rocky drinks raw eggs, punches sides of beef, and runs up the steps. He courts Adrian, who’s shy and works in the pet shop. He only wants to go the distance. He loses, and shouts for her.'],
      ['Making it', 'Sylvester Stallone was broke, and had sold his dog. He’d seen a boxer called Chuck Wepner last 15 rounds with Muhammad Ali, and wrote it in three and a half days. He was offered a fortune for it if he’d stay out of it. It was shot in 28 days, for about a million dollars. For the ice rink they couldn’t pay for extras, so Rocky talks the man into letting them in alone. He bought the dog back, and it’s in the film.'],
    ],
    fits: 'It won Best Picture for 1976, against Taxi Driver, Network and All the President’s Men, all of them bleak. People had had enough of bleak. Someone runs up those steps in Philadelphia every minute of the day. There are many sequels, and Creed, in 2015, is a very good one. Million Dollar Baby begins just like it.',
    stars: 'Sylvester Stallone, Talia Shire', oscars: '3',
    know: ['Stallone wrote it in a few days, and wouldn’t sell it unless he could star.'],
  },
  'annie-hall': {
    text: 'A comedian looks back on how he and Annie fell in love, and out of it.',
    stories: [
      ['The story', 'Alvy Singer, a comedian who worries about death, tells us that he and Annie broke up. He goes back over it: the lobsters that got away, the spider in the bath as big as a car, the tennis match where she drove him home. “La-di-da,” she says. He gives her books about dying. She gets better at everything, and moves to Los Angeles. He writes a play in which she comes back.'],
      ['Making it', 'It was going to be a murder mystery called Anhedonia, which means not being able to enjoy anything. In the cutting room they saw that the bits with Annie were the best, and threw the rest away. When a cinema queue bore talks rubbish about the writer Marshall McLuhan, Alvy pulls out the real one. “Boy, if life were only like this,” he says.'],
    ],
    fits: 'Woody Allen and Diane Keaton had once been a couple. On the night that it won, for 1977, he was playing his clarinet in a pub in New York, as he did every Monday. It beat Star Wars, and hardly any comedy has won since. When Harry Met Sally comes straight from it. Many people have gone off his films, because his daughter Dylan says that he abused her, which he denies.',
    stars: 'Woody Allen, Diane Keaton', oscars: '4',
    know: ['Allen didn’t go to the Oscars.', 'Keaton’s real surname was Hall, and the clothes were mostly her own.'],
  },
  'the-deer-hunter': {
    text: 'Three friends from a steel town in Pennsylvania go to Vietnam, and come back changed or not at all.',
    stories: [
      ['The story', 'Michael, Nick and Steven work in a steel mill. Steven gets married in a Russian church, they all dance, and they go up in the mountains to shoot deer. Then they’re in a cage in a river in Vietnam, and their guards make them play Russian roulette. Michael gets them out. Steven loses his legs. Nick stays in Saigon, and plays it for money. Michael goes back for him as the city’s falling.'],
      ['Making it', 'The wedding was meant to take 20 minutes and lasts for nearly an hour. Michael Cimino wanted us to know what they’d lose. John Cazale, who’d been Fredo in The Godfather, had cancer, and was engaged to Meryl Streep. Robert De Niro is said to have paid for his insurance. He died before it came out.'],
    ],
    fits: 'It won Best Picture for 1978, and was one of the first big films about Vietnam. Many who had been there said that the roulette was a racist lie. Others said that it was how it had felt. At the end they sing God Bless America, and nobody can agree on how it’s meant. Cimino’s next, Heaven’s Gate, sank a studio. Platoon, eight years on, was by somebody who’d fought.',
    stars: 'Robert De Niro, Christopher Walken, Meryl Streep', oscars: '5',
    know: ['Its scenes of Russian roulette caused a great argument, as there’s no record of it in the war.'],
  },
  'kramer-vs-kramer': {
    text: 'A father who’s never been home has to bring up his son alone, then fight to keep him.',
    stories: [
      ['The story', 'Ted Kramer comes home from work with good news, and his wife, Joanna, is leaving. He doesn’t know what class his son Billy is in, or how to make French toast. Billy eats ice cream to see what he’ll do. They learn. Billy falls off a climbing frame, and Ted runs with him through the streets. After over a year Joanna wants him back, and they go to court.'],
      ['Making it', 'Dustin Hoffman was getting divorced himself. He threw a glass at the wall without warning Meryl Streep. He also slapped her, and talked about her fiancé, who’d just died, to upset her, and she hasn’t forgotten. She rewrote her own speech in court, because she thought that Joanna sounded like a monster. She left her Oscar on the back of a toilet that night.'],
    ],
    fits: 'It won Best Picture for 1979, and beat Apocalypse Now. Half of American marriages were ending, and courts nearly always gave the child to the mother. It helped to change that. At the time people cheered for Ted, and now they’re more likely to see hers as well. Marriage Story, 40 years later, is the same fight.',
    stars: 'Dustin Hoffman, Meryl Streep', oscars: '5',
    know: ['Justin Henry, who was 8, is still the youngest person nominated for an acting Oscar.', 'It was Streep’s first Oscar.'],
  },
  'ordinary-people': {
    text: 'A well-off family can’t talk about the death of its older son.',
    stories: [
      ['The story', 'Conrad Jarrett is 17, and has just come out of hospital, where he was put after he tried to kill himself. His brother, Buck, drowned when their boat went over, and Conrad held on. His father, Calvin, wants everyone to be happy. His mother, Beth, wants everything to look right. She can’t have her photo taken with him. A psychiatrist in a baggy cardigan gets him to say what he’s angry about.'],
      ['Making it', 'Robert Redford was the handsomest man in films, and wanted to do something small. He’d seen Mary Tyler Moore, whom all America loved on television, walking alone on a beach, and thought that there was something else there. Timothy Hutton’s own father had just died.'],
    ],
    fits: 'It won Best Picture for 1980. Raging Bull lost, and it always comes up when people list Oscar mistakes, which isn’t fair on this one. It got people talking about going to a therapist. It also made Pachelbel’s Canon famous. Redford started the Sundance festival the next year, for small films like this. American Beauty went back to the nice suburb where nobody says anything.',
    stars: 'Donald Sutherland, Mary Tyler Moore, Timothy Hutton', oscars: '4',
    know: ['Hutton, at 20, is the youngest to win Best Supporting Actor.'],
  },
  'chariots-of-fire': {
    text: 'Two British runners at the Olympics of 1924: a Jew who runs to prove himself, and a Christian who won’t run on a Sunday.',
    stories: [
      ['The story', 'Harold Abrahams, at Cambridge, is Jewish, and runs as if it were a weapon. He hires a coach, Sam Mussabini, which gentlemen don’t do. Eric Liddell, a Scot whose parents are missionaries, says that God made him fast, and that when he runs he feels God’s pleasure. In Paris in 1924 the 100 metres heats are on a Sunday. The Prince of Wales himself asks him, and he says no. Each of them wins something.'],
      ['Making it', 'David Puttnam found the story in a book when he was ill in a rented house. The actors trained for three months. For the first race the Liverpool crowd was mostly people who’d come for a raffle. Vangelis did the music on a synthesizer, though it’s the 1920s, and nobody minded.'],
    ],
    fits: 'Liddell really knew about the Sunday months before. He switched to the 400 metres, and broke the world record. He went to China as a missionary, and died in a Japanese camp in 1945. When it won, for 1981, the writer Colin Welland held up his Oscar and shouted: “The British are coming!” Gandhi did win the next year, and then they mostly didn’t for a while.',
    stars: 'Ben Cross, Ian Charleson', oscars: '4',
    know: ['The run along the beach was filmed at St Andrews.', 'The title is from Blake’s poem Jerusalem.'],
    remember: 'Vangelis’s music, in slow motion.',
  },
  gandhi: {
    text: 'The life of the man who led India to freedom without violence.',
    stories: [
      ['The story', 'It begins with his murder in 1948. Then it goes back to 1893, when Gandhi, a young lawyer in a good suit, is thrown off a train in South Africa for not being white. He goes home, gives up the suit, and takes on the British Empire by not hitting back. He walks to the sea to make salt. At Dharasana men go up in rows to be beaten. India is free in 1947, and it’s cut in two, and he fasts to stop the killing.'],
      ['Making it', 'Richard Attenborough first had the idea in 1962, and sold his house and his pictures to keep it going. Ben Kingsley, whose father’s family was from the same part of India, lost weight, learned to spin and slept on the floor. When he came out on the set in costume some old people fell at his feet. For the funeral, on the anniversary of the real one, most of the crowd came for nothing.'],
    ],
    fits: 'It won eight Oscars for 1982, and beat E.T. Attenborough said that E.T. should have had it. Critics in India and Pakistan said that it was too kind to Gandhi, and unfair to Jinnah, who founded Pakistan. Martin Luther King had learned from Gandhi, and the film sent a lot of people back to both. Kingsley was in Schindler’s List as well.',
    stars: 'Ben Kingsley', oscars: '8',
  },
  'terms-of-endearment': {
    text: 'Thirty years of a mother and daughter who can’t live with or without each other.',
    stories: [
      ['The story', 'Aurora Greenway climbs into her baby’s cot to make sure that she’s breathing. Thirty years on she won’t go to Emma’s wedding, but rings her every morning. Emma has three children and a husband who cheats. Aurora takes up with Garrett, an old astronaut next door who drinks, and he drives his car along the beach. Then Emma has cancer. “Give my daughter the shot!” Aurora screams at the nurses.'],
      ['Making it', 'James L. Brooks had made comedies for television. The studios told him that nobody would see a comedy about cancer. Shirley MacLaine and Debra Winger couldn’t stand each other, which was just what it needed. Garrett isn’t in Larry McMurtry’s book.'],
    ],
    fits: 'It won five Oscars for 1983. MacLaine had been up for it four times, the first in 1959. It’s funny right up to the point where it isn’t, and Brooks put it together from things that people really say. Many films have tried to do it since, and mostly people cry too soon. Jack Nicholson and Brooks did it again in As Good as It Gets.',
    stars: 'Shirley MacLaine, Debra Winger, Jack Nicholson', oscars: '5',
    know: ['“I deserve this!” said MacLaine when she won.'],
  },
  amadeus: {
    text: 'Salieri, a court composer, can’t forgive God for giving such talent to a giggling boy called Mozart.',
    stories: [
      ['The story', 'Old Antonio Salieri has cut his throat in an asylum, and tells a priest that he killed Mozart. As a boy he promised God everything if he could write music. He’s got to the top in Vienna when he meets a young man rolling on the floor with a girl, giggling. He reads his pages, with no crossing out, and it’s the voice of God. He plans to make him write a Requiem, steal it, and play it at his funeral. In the end he writes it down for him as he dies.'],
      ['Making it', 'Milos Forman went back to Prague, which he’d left in 1968, and the secret police followed him. There were streets with hardly any aerials to take down. Tom Hulce practised the piano for hours a day. F. Murray Abraham was hardly known. He wouldn’t be friends with the others, so that he’d feel left out.'],
    ],
    fits: 'It’s from Peter Shaffer’s play, and he said that it wasn’t history. The real Salieri taught Beethoven and Schubert, and Mozart’s own son. It won eight Oscars for 1984. The record of the music sold millions, and people who’d never been to an opera went. It’s about being good enough to know that you’re not good enough. Forman had won with One Flew over the Cuckoo’s Nest.',
    stars: 'F. Murray Abraham, Tom Hulce', oscars: '8',
    know: ['It was filmed in Prague, in the theatre where Don Giovanni was first played.'],
    remember: 'Amadeus, Mozart’s middle name, means love of God.',
  },
  'out-of-africa': {
    text: 'A Danish woman runs a coffee farm in Kenya and falls in love with a hunter.',
    stories: [
      ['The story', 'Karen Blixen, who’s Danish, marries a baron, goes to Kenya in 1913, and finds that he’s bought a coffee farm and not a dairy. He gives her syphilis. She meets Denys Finch Hatton, a hunter, who likes her stories, and brings Mozart on a gramophone and plays it to baboons. He takes her flying. He won’t be anyone’s. The coffee burns, and his plane crashes, and lions come to sit on his grave.'],
      ['Making it', 'Sydney Pollack filmed near where it had happened, and the suburb there is called Karen. The lions had to be flown in from California. Robert Redford tried an English accent, and Pollack thought that it put people off. Meryl Streep learned hers from Blixen’s own recordings.'],
    ],
    fits: 'Karen Blixen went home with nothing in 1931, and wrote it all down as Isak Dinesen. It won seven Oscars for 1985. The Color Purple had 11 nominations and won none, and there was a row about that. It sent a lot of tourists to Kenya. The Africans in it, as in Blixen’s book, are mostly there to serve and be wise, and that’s harder to miss now. The English Patient has another plane and another desert.',
    stars: 'Meryl Streep, Robert Redford', oscars: '7',
    remember: '“I had a farm in Africa.”',
  },
  platoon: {
    text: 'A young soldier in Vietnam is torn between two sergeants, one good and one bad.',
    stories: [
      ['The story', 'Chris Taylor has left university to go to Vietnam in 1967, because poor boys were going. He’s bitten by ants, and falls asleep on watch. There are two sergeants. Elias still cares, and Barnes, with a scarred face, has stopped. In a village Barnes shoots a woman. Later he shoots Elias in the jungle, and as the helicopters leave Elias comes out, with his arms up to heaven, and the enemy behind him.'],
      ['Making it', 'Oliver Stone wrote it in 1976, and nobody would touch it for ten years. He filmed it in the Philippines, with nearly no money. A marine captain, Dale Dye, had the actors dig holes and sleep in them, and let off bangs all night. They called each other by their names in the film.'],
    ],
    fits: 'Stone had been wounded twice. He said that he wrote it to tell the truth, and old soldiers came out of the cinema in tears. It won Best Picture for 1986, more than ten years after the war had ended. The Deer Hunter and Apocalypse Now were like bad dreams. Platoon tried to show the war as it really was, with mud and leeches. He went on with Born on the Fourth of July. “We did not fight the enemy, we fought ourselves,” says Chris.',
    stars: 'Charlie Sheen, Willem Dafoe, Tom Berenger', oscars: '4',
    know: ['He put the cast through two weeks in the jungle before filming.', 'Johnny Depp has a small part.'],
  },
  'the-last-emperor': {
    text: 'Puyi, crowned Emperor of China at two, ends his days as a gardener.',
    stories: [
      ['The story', 'Puyi is carried into the Forbidden City at two, in the middle of the night. He’s Emperor of China, and thousands of eunuchs serve him, and he can’t go out. By six he isn’t really emperor of anything. An English tutor, Reginald Johnston, gives him a bicycle and glasses. He’s thrown out in 1924. The Japanese make him a puppet emperor in Manchuria. The communists lock him up for ten years. At the end he buys a ticket to see his own throne.'],
      ['Making it', 'Bernardo Bertolucci had 19,000 extras, many of them soldiers, who shaved their heads. The Queen was on a visit, and couldn’t see the Forbidden City because they were filming. John Lone was once left as a child himself, and brought up in an opera school. Ryuichi Sakamoto and David Byrne were among those who did the music.'],
    ],
    fits: 'It won nine out of nine for 1987. China had only just opened up, and two years later came the shootings in Tiananmen Square, which is right outside. The film leaves out how cruel Puyi was to his servants. He’d died in 1967, a gardener, as the Red Guards were on the streets. The Qing dynasty that ended with him had begun in 1644.',
    stars: 'John Lone, Joan Chen, Peter O’Toole', oscars: '9',
    know: ['It was the first Western film allowed to be shot in the Forbidden City.'],
  },
  'rain-man': {
    text: 'A selfish car dealer finds that he has an autistic brother, and drives across America with him.',
    stories: [
      ['The story', 'Charlie Babbitt, who sells sports cars, gets a rose bush from his dead father, and somebody else has got three million dollars. It’s a brother he’d never heard of, Raymond, who has lived in a home for years. Charlie kidnaps him. Raymond won’t fly, must have his programme at the right time, and can count 246 spilled toothpicks. So they drive. In Las Vegas he counts the cards. In a motel Charlie finds out who the Rain Man was.'],
      ['Making it', 'It went through four directors, and Barry Levinson took it. Bill Murray was first thought of. Dustin Hoffman spent a year with autistic people, and three weeks in told the director to get somebody else, because it was the worst thing that he’d ever done. Airlines cut the scene about which one has never crashed. Qantas didn’t.'],
    ],
    fits: 'It won four Oscars for 1988, and was the biggest film of the year. Most people had never heard of autism, and it did a lot of good. It also left them thinking that every autistic person can do sums like that, and hardly any can. Kim Peek, who was one of the models, used to go round schools with Hoffman’s Oscar.',
    stars: 'Dustin Hoffman, Tom Cruise', oscars: '4',
    know: ['The people Hoffman studied include Kim Peek, who knew thousands of books by heart.'],
    remember: 'He’d heard Raymond as Rain Man when he was little.',
  },
  'driving-miss-daisy': {
    text: 'An old Jewish lady in Atlanta doesn’t want a chauffeur. Twenty-five years later he’s her best friend.',
    stories: [
      ['The story', 'Daisy Werthan, who’s 72, puts her car into the neighbour’s garden, in Atlanta in 1948. Her son, Boolie, hires Hoke Colburn. For six days she won’t get in. She says that he stole a tin of salmon. She teaches him to read. The police stop them in Alabama. Someone bombs her synagogue, and he tells her about a friend’s father who was hanged. When her mind has gone, she takes his hand. “You’re my best friend,” she says.'],
      ['Making it', 'Alfred Uhry wrote it about his grandmother and her driver, for a theatre with 74 seats. Morgan Freeman had played it there. No studio wanted a film about old people. Dan Aykroyd took a big cut in pay to be Boolie.'],
    ],
    fits: 'It won Best Picture for 1989, and Bruce Beresford wasn’t nominated for directing it, which hadn’t happened to a winner since Grand Hotel. Do the Right Thing, Spike Lee’s angry film about race in Brooklyn, wasn’t up for the top prize. Lee has never got over it, and when Green Book won, 29 years later, he tried to walk out. “Every time somebody’s driving somebody, I lose,” he said.',
    stars: 'Jessica Tandy, Morgan Freeman', oscars: '4',
    know: ['Tandy was 80, the oldest winner of Best Actress.'],
  },
  'dances-with-wolves': {
    text: 'A soldier alone on the frontier makes friends with the Lakota Sioux and joins them.',
    stories: [
      ['The story', 'Lieutenant John Dunbar tries to get himself killed in the Civil War, and is made a hero. He asks for a post on the frontier, before it’s gone. There’s nobody there but a wolf that he calls Two Socks. The Lakota try to steal his horse. They act out the word “buffalo”. He hunts with them, marries Stands With A Fist, a white woman whom they brought up, and is given a name. Then the army comes, and shoots the wolf.'],
      ['Making it', 'Kevin Costner put in his own money, and Hollywood called it “Kevin’s Gate”. He filmed in South Dakota. A teacher, Doris Leader Charge, turned the lines into Lakota, and played a chief’s wife. The buffalo hunt had 3,500 real ones, and one was lured with biscuits.'],
    ],
    fits: 'Westerns were dead, and Native Americans had mostly been there to fall off horses. It was the first western to win since Cimarron, for 1990. The Sioux made Costner a member of the tribe. Some people said that it still needed a white man to be the hero, and Avatar is the same story in space. GoodFellas lost, and Scorsese had to wait for The Departed.',
    stars: 'Kevin Costner, Mary McDonnell', oscars: '7',
  },
  'the-silence-of-the-lambs': {
    text: 'A trainee at the FBI asks a brilliant murderer, Hannibal Lecter, to help her catch another.',
    stories: [
      ['The story', 'Clarice Starling isn’t out of FBI school. She’s sent to see Dr Hannibal Lecter, a psychiatrist who ate his patients. He’s behind glass, standing quite still. A man called Buffalo Bill is skinning women, and he’s just taken a senator’s daughter. Lecter will help if she tells him things. She tells him about the lambs that she heard screaming as a child. He gets out, wearing somebody’s face. She goes down into a cellar in the dark.'],
      ['Making it', 'Jodie Foster had to fight for it. The director, Jonathan Demme, has men stare straight into the camera, so that we feel what she does. Anthony Hopkins copied a cat, and a spider, and never seems to blink. He made up the slurping noise about the liver and the Chianti as a joke.'],
    ],
    fits: 'It came out on Valentine’s Day 1991, and more than a year later won the five biggest Oscars, as only It Happened One Night and One Flew over the Cuckoo’s Nest had. Horror films don’t win. Gay and trans people protested, because the killer dresses as a woman. It gave us 30 years of clever murderers and the women who catch them, right up to Killing Eve.',
    stars: 'Jodie Foster, Anthony Hopkins', oscars: '5',
    know: ['It was the third to win all five of the biggest Oscars.', 'It’s often called the only horror film to have won.'],
  },
  unforgiven: {
    text: 'An old killer who has given it up takes one last job, for the money.',
    stories: [
      ['The story', 'A cowboy cuts a prostitute’s face in Big Whiskey, and the sheriff, Little Bill, fines him some ponies. The women put up a reward. William Munny, who once killed women and children, is a pig farmer now, and can hardly get on his horse. He goes, with his friend Ned and a boy who can’t see far. Killing turns out to be slow and sad. When Ned is tortured to death, Munny takes his first drink in 11 years.'],
      ['Making it', 'Clint Eastwood had had the script since the early 1980s, and said that he was waiting to be old enough. His mother told him that it was a good film. Gene Hackman turned it down at first, because of the violence. The boots are the ones that Eastwood had worn on television in Rawhide, which began in 1959.'],
    ],
    fits: 'He’d been the Man with No Name, killing people without a thought, and this film asks what killing really costs. “It’s a hell of a thing, killing a man,” says Munny. “You take away all he’s got, and all he’s ever gonna have.” It won Best Picture for 1992, two years after Dances with Wolves, and is often called the last word on westerns. He won again with Million Dollar Baby.',
    stars: 'Clint Eastwood, Gene Hackman, Morgan Freeman', oscars: '4',
    know: ['He dedicated it to two directors who’d made him: Sergio Leone and Don Siegel.'],
  },
  'schindler-s-list': {
    text: 'A German businessman saves more than 1,000 Jews by giving them jobs in his factory.',
    stories: [
      ['The story', 'Oskar Schindler comes to Kraków in 1939 to get rich. He drinks with the SS, and has Jews work in his factory because they’re cheap. Itzhak Stern, his accountant, starts to slip in people who’d die otherwise. From a hill he sees a little girl in a red coat go through the massacre in the ghetto. Amon Göth, who runs the camp, shoots people from his balcony before breakfast. When it’s to close, Schindler buys them all, one by one. “I could have got more out,” he says at the end.'],
      ['Making it', 'Leopold Pfefferberg, one of those saved, had a shop in Beverly Hills, and told everyone who came in. The writer Thomas Keneally came in for a briefcase. Steven Spielberg had the story for ten years, and thought that he wasn’t ready. He filmed next to Auschwitz in the winter. In the evenings he worked on dinosaurs, and Robin Williams rang up to make him laugh.'],
    ],
    fits: 'Schindler saved about 1,200 people, went broke, and is buried in Jerusalem. More than 8,000 people are alive because of him. Spielberg had never won, and he won Best Director for 1993. He used the money to record over 50,000 survivors. At the end the real ones put stones on the grave, beside the actors. For many people it’s how they know about the Holocaust.',
    stars: 'Liam Neeson, Ben Kingsley, Ralph Fiennes', oscars: '7',
    know: ['It’s in black and white but for a few things, such as a girl’s red coat.', 'He made it in the same year as Jurassic Park.'],
  },
  'forrest-gump': {
    text: 'A simple, kind man from Alabama runs through 30 years of American history without quite noticing.',
    stories: [
      ['The story', 'Forrest sits at a bus stop with a box of chocolates, and tells whoever’s there. He had braces on his legs, and ran them off. He taught Elvis to dance, shook hands with Kennedy, saved his lieutenant in Vietnam, played ping-pong in China, caught shrimps, and bought some shares in “some kind of fruit company”. He’s loved Jenny since they were six, and she keeps going. He runs across America for three years, and doesn’t know why.'],
      ['Making it', 'Tom Hanks was put into real newsreels by computer. He copied the voice of the boy who plays him as a child, who really came from Mississippi. He gave up his fee for a share, and made about 40 million dollars. Gary Sinise’s legs were wrapped in blue cloth and rubbed out. The bench was only put there for the film.'],
    ],
    fits: 'It won six Oscars for 1994. Pulp Fiction and The Shawshank Redemption lost, and people still argue about it. Some say that it tells you to do as you’re told, as Jenny, who protests, dies, and Forrest, who doesn’t think, gets rich. Others just cry. The song that plays as he runs through the 1970s could be about the whole country trying to forget.',
    stars: 'Tom Hanks, Robin Wright, Gary Sinise', oscars: '6',
    know: ['Hanks won Best Actor two years running.', '“My mama always said life was like a box of chocolates.”'],
  },
  braveheart: {
    text: 'William Wallace leads the Scots against Edward I after his wife is killed.',
    stories: [
      ['The story', 'Edward Longshanks rules Scotland, and lets his lords have any bride on her wedding night. William Wallace marries Murron in secret, and an English sheriff cuts her throat. Wallace burns the fort. He beats an army at Stirling, with his face painted blue. “They may take our lives, but they’ll never take our freedom!” The Scottish nobles sell him out, and Robert the Bruce, one of them, can’t look him in the eye. He’s cut to pieces in London, and shouts one word.'],
      ['Making it', 'Mel Gibson only meant to direct, and the studio wanted him in it. The Irish army lent him soldiers, who changed kilts at lunch to be the other side. A mechanical horse was so real that he was investigated for cruelty.'],
    ],
    fits: 'Wallace, who died in 1305, wasn’t a poor farmer, kilts came 300 years later, and the blue paint was 1,000 years out of date. Princess Isabella was a child in France. Stirling Bridge was won because of the bridge. It won Best Picture for 1995, and two years on Scotland voted for its own parliament. Some people gave the film a bit of the credit. A statue of Wallace near Stirling had Gibson’s face, and people threw paint at it.',
    stars: 'Mel Gibson, Sophie Marceau', oscars: '5',
    know: ['Historians have picked out dozens of mistakes. The Battle of Stirling Bridge has no bridge.', 'Most of it was filmed in Ireland.'],
  },
  'the-english-patient': {
    text: 'A burned man in an Italian villa, at the end of the war, remembers a love affair in the desert.',
    stories: [
      ['The story', 'In a ruined monastery in Italy in 1945 a nurse, Hana, looks after a man burned beyond knowing. He has a copy of Herodotus, the Greek historian, stuffed with notes. He was a map-maker in the Sahara, and loved Katharine, who was married. Her husband crashed his plane at them. He left her in a cave with painted swimmers on the wall, and walked for three days to get help, and nobody believed who he was.'],
      ['Making it', 'Michael Ondaatje’s novel jumps about like a memory, and people said that it couldn’t be filmed. The studio wanted Demi Moore, and pulled out ten weeks before. Miramax stepped in. Anthony Minghella and his editor, Walter Murch, moved scenes round again and again. The sandstorm was done by a wind machine and flour.'],
    ],
    fits: 'The real Almásy helped the Germans, was probably gay, and died of dysentery in 1951. There really is a Cave of Swimmers, in Egypt. It won nine Oscars for 1996. In the comedy Seinfeld Elaine says that she hates it, and loses her friends and nearly her job. It’s the sort of big, slow, sad film that David Lean had made in Lawrence of Arabia. The Hollywood that could pay for them was about to end with Titanic.',
    stars: 'Ralph Fiennes, Kristin Scott Thomas, Juliette Binoche', oscars: '9',
    know: ['He isn’t really English. He’s based on a Hungarian explorer, László Almásy.'],
  },
  titanic: {
    text: 'A rich girl and a poor boy fall in love on a ship that’s going to sink.',
    stories: [
      ['The story', 'Rose is 17, in first class, and engaged to Cal, who’s rich and owns her. She climbs over the rail at the back of the ship. Jack, who won his ticket at cards, talks her down. He draws her wearing nothing but a blue diamond. The ship hits the ice at 11.40 on 14 April 1912. The band plays. There aren’t enough boats. She lets go of his hand, and blows a whistle. She’s telling all this 84 years later, to treasure hunters.'],
      ['Making it', 'James Cameron went down to the real wreck 12 times. He built most of a ship, in Mexico, nearly as big as the real one. The water was cold, and people were ill. Someone put a drug in the soup, and 80 of the crew saw things. It cost 200 million dollars, more than the ship had, even after inflation. Newspapers were waiting for it to sink.'],
    ],
    fits: 'It was number one in America for 15 weeks, and teenagers went ten times. It took more than any film before it, until Cameron’s own Avatar. It won 11 Oscars for 1997, like Ben-Hur. “I’m the king of the world!” he shouted. About 1,500 people died on the real night, and most in third class. Everyone still wants to know if there was room for two on that door. Cameron did tests, and he says no.',
    stars: 'Leonardo DiCaprio, Kate Winslet', oscars: '11',
    know: ['It lasts longer than the sinking did.', 'It had 14 nominations, but none for DiCaprio.'],
  },
  'shakespeare-in-love': {
    text: 'Young Will can’t write his new play, until he falls in love with a girl who dresses as a boy to be in it.',
    stories: [
      ['The story', 'Will Shakespeare has a play to write for Philip Henslowe, called Romeo and Ethel the Pirate’s Daughter, and he’s stuck. Viola de Lesseps, who’s rich, dresses up as a boy to act, because women can’t. He falls in love with her, and it all goes in the play. She has to marry Lord Wessex. On the day, the boy who’s Juliet has lost his voice. The queen is in the audience.'],
      ['Making it', 'Julia Roberts was going to do it with Daniel Day-Lewis, sent him roses, and left when he said no. It was stopped for years. Tom Stoppard put in the jokes. There’s a nasty boy who likes blood and feeds mice to cats, and he’s John Webster, who grew up to write horrible plays. They built a whole theatre, and Judi Dench asked to keep it.'],
    ],
    fits: 'None of it is true, and the plot of Romeo and Juliet was from a poem. It won seven Oscars for 1998. Harvey Weinstein ran a campaign for it such as nobody had seen, with parties and phone calls, and Saving Private Ryan lost. Oscar campaigns have been like that ever since. He was later sent to prison for rape. The film’s still a joy.',
    stars: 'Joseph Fiennes, Gwyneth Paltrow', oscars: '7',
    know: ['Judi Dench won for about eight minutes as Elizabeth I.', 'It beat Saving Private Ryan, which many still think was wrong.'],
  },
  'american-beauty': {
    text: 'A bored father in the suburbs falls for his daughter’s friend, gives up his job and starts again.',
    stories: [
      ['The story', '“In less than a year, I’ll be dead,” says Lester Burnham. His wife, Carolyn, sells houses, and prunes her roses in matching clogs. His daughter, Jane, can’t stand him. He sees her friend Angela cheerleading, and starts to lift weights. He blackmails his boss, gets a job selling burgers, and buys the car that he always wanted. The boy next door films everything, and his father, a colonel, has got it all wrong.'],
      ['Making it', 'Alan Ball had written for television and was miserable. Sam Mendes had only worked in the theatre, and asked to do his first two days again. The petals were blown about by computers. The hand on the poster isn’t Mena Suvari’s.'],
    ],
    fits: 'It won five Oscars for 1999, the end of the long boom, when a lot of films were about men in offices who’d had enough, such as Fight Club and The Matrix. It was partly modelled on The Apartment, a film from 1960 about an unhappy office worker. Kevin Spacey was later accused by several men, and cleared in court, and it’s hard to watch him in it now.',
    stars: 'Kevin Spacey, Annette Bening', oscars: '5',
    know: ['A plastic bag dancing in the wind is its best-known scene.'],
  },
  gladiator: {
    text: 'A Roman general is made a slave, and fights his way back to the emperor who killed his family.',
    stories: [
      ['The story', 'Maximus beats the Germans for the old emperor, Marcus Aurelius, and only wants to go home. Marcus wants him to give Rome back to the people. His son Commodus strangles him, and has Maximus’s wife and son killed. Maximus is sold to Proximo, who trains gladiators. In the Colosseum he takes off his helmet, and says that he’ll have his vengeance, in this life or the next.'],
      ['Making it', 'The film-makers started with about 30 pages of script. Russell Crowe argued with everyone, and wrote some of it himself. A third of the Colosseum was built in Malta, and computers did the rest. Oliver Reed, who was Proximo, went to a pub, drank with some sailors, beat them at arm-wrestling and dropped dead. His last scene was made with his face on somebody else.'],
    ],
    fits: 'Films with sandals had been dead since the 1960s. Ridley Scott was shown a Victorian painting of a gladiator with the crowd’s thumbs down, and said yes. The real Commodus did fight in the arena, and was strangled in his bath by a wrestler. It won Best Picture for 2000, and brought in 300, Troy and the rest. Gladiator II came in 2024.',
    stars: 'Russell Crowe, Joaquin Phoenix', oscars: '5',
    know: ['Oliver Reed died while making it, and the last of his scenes were done with a computer.', '“Are you not entertained?”'],
  },
  'a-beautiful-mind': {
    text: 'John Nash, a brilliant mathematician, is told that some of the people he knows aren’t there.',
    stories: [
      ['The story', 'John Nash comes to Princeton in 1947, and can’t be bothered to go to classes. He gets an idea, about how people act when they each want to win, that’ll change economics. He marries Alicia, his student. A man from the Pentagon has him looking for Russian codes in magazines. Then men drag him off, and it’s a psychiatrist. Some of the people that we’ve been watching have never been there.'],
      ['Making it', 'Ron Howard filmed it more or less in order, so that Russell Crowe could get older. A real mathematician’s hand is writing on the windows. The pens that the professors give him were made up.'],
    ],
    fits: 'Nash heard voices and didn’t see people, had a son whom he left, and was divorced from Alicia for nearly 40 years. She took him in all the same, and they married again in 2001. He was given the Nobel in 1994. It won Best Picture for 2001, and beat the first Lord of the Rings. In 2015 they were both killed in a taxi, on the way home from being given another great prize.',
    stars: 'Russell Crowe, Jennifer Connelly', oscars: '4',
  },
  chicago: {
    text: 'Two murderers in the 1920s fight for the front page and the best lawyer in town.',
    stories: [
      ['The story', 'Roxie Hart shoots her lover in 1924, and her husband, dull Amos, is meant to say that he did it. In jail she meets Velma Kelly, a star who shot her husband and her sister. Billy Flynn, who’s never lost a case, turns Roxie into a sweet girl who’s going to have a baby. He works her like a puppet for the newspapers. Then someone else shoots somebody, and they’ve all gone.'],
      ['Making it', 'People had been trying since the 1970s, and stars from Liza Minnelli to Madonna were talked about. Rob Marshall saw how: the songs are all in Roxie’s head. Catherine Zeta-Jones was expecting a baby. Richard Gere learned to tap for three months.'],
    ],
    fits: 'Maurine Watkins was a reporter who covered two real cases in 1924, and wrote a play about them. She got religion, and thought that she’d helped guilty women to go free, and wouldn’t sell it for a musical. Bob Fosse could only do it when she’d died. It won Best Picture for 2002. After it came Dreamgirls, Mamma Mia! and La La Land. Its story, of criminals who become famous through the newspapers, still seems true today.',
    stars: 'Renée Zellweger, Catherine Zeta-Jones, Richard Gere', oscars: '6',
    know: ['It was the first musical to win since Oliver!, 34 years before.'],
  },
  'the-lord-of-the-rings-the-return-of-the-king': {
    text: 'Frodo and Sam reach the mountain where the ring must be destroyed, as everyone else fights to give them time.',
    stories: [
      ['The story', 'Frodo and Sam are climbing into Mordor with the ring, and Gollum, who used to own it, is leading them to a giant spider. Gandalf rides to Minas Tirith, which is about to be attacked by everything. Aragorn, who’s the rightful king, calls up an army of the dead. Éowyn, who’s been told that she can’t fight, kills the Witch-king. “I can’t carry it for you, but I can carry you,” Sam says. On the edge of the fire, Frodo can’t let it go.'],
      ['Making it', 'Peter Jackson made all three at once in New Zealand, which nobody had done. It took 274 days. They made tens of thousands of bits of armour and hairy feet. Andy Serkis did Gollum in a suit with dots on, and changed how it’s done. The computer that ran the battles gave each fighter a brain, and at first some of them ran away.'],
    ],
    fits: 'J. R. R. Tolkien had been at the Somme, and started on his world in the trenches. The book came out in 1954 and 1955, and people said that you couldn’t film it. It won all 11 for 2003, really for the whole trilogy. Fantasy had been for children, and then came Game of Thrones. It has about five endings, and fans want them all.',
    stars: 'Elijah Wood, Ian McKellen, Viggo Mortensen', oscars: '11',
    know: ['It won all 11 Oscars that it was up for, the biggest clean sweep.'],
    remember: 'The third part of three.',
  },
  'million-dollar-baby': {
    text: 'An old trainer agrees, in the end, to teach a waitress to box.',
    stories: [
      ['The story', 'Frankie Dunn, who reads Yeats and goes to church to annoy the priest, runs a gym, and doesn’t train girls. Maggie Fitzgerald, who’s 31, eats what customers leave in the café where she works. Scrap, who lost an eye in the ring, lets her stay late. Frankie gives in. She wins and wins. In the big fight she’s hit after the bell, and falls on a stool. She can never move again, and asks him for something.'],
      ['Making it', 'Hilary Swank trained for five hours a day, and put on nearly nine kilos of muscle. She had a blister that nearly poisoned her, and told nobody, because Maggie wouldn’t have. Clint Eastwood filmed it in 37 days, and wrote the music. He’d never let the studio call it a boxing film.'],
    ],
    fits: 'It came from stories by F. X. Toole, an old cut man, the person who stops the blood in the corner. He was over 70 when his first book was out. It won Best Picture for 2004, and beat Scorsese’s The Aviator. The first half could be Rocky. Church groups and disabled people were angry about the second. Eastwood had won with Unforgiven, and both are about an old man who does something that he can’t be forgiven for.',
    stars: 'Hilary Swank, Clint Eastwood, Morgan Freeman', oscars: '4',
    know: ['Eastwood, at 74, was the oldest winner of Best Director.', 'It was Swank’s second Best Actress in five years.'],
  },
  crash: {
    text: 'Strangers of all colours in Los Angeles run into each other, and into their own prejudice, over two days.',
    stories: [
      ['The story', 'A district attorney’s car is stolen by two young Black men who’ve been talking about prejudice. A policeman puts his hands on a Black woman while her husband has to watch. The next day he pulls her from a burning car. An Iranian shopkeeper blames the locksmith for a break-in, and goes to his house with a gun. A detective’s brother is missing. It snows in Los Angeles.'],
      ['Making it', 'Paul Haggis had had his own car taken at gunpoint, and years later wondered about the men. He had a heart attack during the filming. Stars worked for next to nothing. The shopkeeper’s daughter had bought blanks, and he doesn’t know.'],
    ],
    fits: 'It won Best Picture for 2005, the year of Brokeback Mountain, about two cowboys in love, which had won everything else. Many people said that older voters couldn’t face it. Haggis himself has said that it wasn’t the best film of the year. In polls it comes near the bottom of the winners. Still, people came out of it talking about race, and that’s what he’d wanted. Grand Hotel had crossed strangers’ lives in the same way.',
    stars: 'Sandra Bullock, Don Cheadle, Matt Dillon', oscars: '3',
    know: ['Brokeback Mountain was expected to win. Jack Nicholson, who read out the name, looked as surprised as anyone.'],
    remember: 'Not the one about car crashes, which is from 1996.',
  },
  'the-departed': {
    text: 'A policeman hides in a gang, and a gangster hides in the police. Each is told to find the other.',
    stories: [
      ['The story', 'Frank Costello runs the Irish mob in Boston. He’s brought up Colin Sullivan since he was a boy, and puts him in the state police. Billy Costigan, from a family of crooks, wants to be a policeman, and is sent to join Costello’s gang. Only two people know who he is. Each side finds out that it has a rat. They fall for the same woman. It ends with a lift, and hardly anyone gets out of it alive.'],
      ['Making it', 'Jack Nicholson made things up all the time, and pulled a gun on Leonardo DiCaprio without telling him. Costello is based on Whitey Bulger, who really was an informer for the FBI. When somebody’s about to die there’s an X in the picture, on a window or a floor. It’s a joke from the old Scarface.'],
    ],
    fits: 'Martin Scorsese hadn’t won for Taxi Driver, Raging Bull or GoodFellas, and lost five times as director. When Coppola, Spielberg and Lucas came on together to read out the name everyone knew. “Could you double-check the envelope?” he said. It won Best Picture for 2006. Infernal Affairs, from 2002, which it comes from, is an hour shorter, and has a lot less swearing.',
    stars: 'Leonardo DiCaprio, Matt Damon, Jack Nicholson', oscars: '4',
    know: ['It was Martin Scorsese’s first Oscar, after 30 years.'],
  },
  'no-country-for-old-men': {
    text: 'A man finds two million dollars in the Texas desert, and a killer who tosses a coin comes after him.',
    stories: [
      ['The story', 'Llewelyn Moss is out hunting in Texas in 1980, and finds dead men, dead dogs and a case with two million dollars in it. He goes back with water for one who was still alive. That’s his mistake. Anton Chigurh, with a pageboy haircut and a gun for killing cattle, asks a man in a garage to call heads or tails, and doesn’t tell him what for. Sheriff Bell is always a bit too late.'],
      ['Making it', 'Joel and Ethan Coen took it almost straight from Cormac McCarthy’s novel. One brother typed while the other held the book open. The haircut came from an old photo of a man in a brothel. “Now I won’t get laid for two months,” said Javier Bardem. Another crew were filming There Will Be Blood nearby, and their smoke held things up for a day.'],
    ],
    fits: 'It won Best Picture for 2007, and There Will Be Blood, a film about an oilman, was its main rival. The hero dies when we’re not looking, the villain walks off, and the sheriff tells his wife a dream. People were cross. But it’s about how there may always have been this much evil, and you’re only getting old. Bell’s uncle tells him that thinking that it’s all waiting on you is vanity. The Coens had made Fargo, which should have won and didn’t.',
    stars: 'Tommy Lee Jones, Javier Bardem, Josh Brolin', oscars: '4',
    know: ['There’s almost no music in it.', 'Bardem was the first Spanish actor to win.'],
    remember: 'The title’s from a poem by Yeats.',
  },
  'slumdog-millionaire': {
    text: 'A boy from the slums of Mumbai is one question from winning a quiz, and the police want to know how.',
    stories: [
      ['The story', 'Jamal, who makes tea at a call centre, has got every question right, and the police hang him up by the wrists to make him say how he cheated. He tells them. He knows who’s on a 100-dollar note because a blind boy told him. He knows about a gun from his brother, Salim. Their mother was killed in a riot. He jumped in a toilet to get an autograph. He only went on the show so that Latika would see him.'],
      ['Making it', 'Danny Boyle filmed in the real slums with small cameras, and a third of it in Hindi. The toilet was peanut butter and chocolate. Dev Patel was 17, from London, and only known for Skins. The trust fund for the slum children who are in it pays for their school. Everyone dances at the station at the end.'],
    ],
    fits: 'It came from a novel by Vikas Swarup, a diplomat. The American company that owned it closed, and it nearly went straight to disc. It won eight Oscars for 2008. Some people in India were hurt by the name and by the poverty, and others were proud of A. R. Rahman, who did the music and won two. Boyle put on the opening of the London Olympics after that.',
    stars: 'Dev Patel, Freida Pinto', oscars: '8',
    remember: '“Who Wants to Be a Millionaire?”',
  },
  'the-hurt-locker': {
    text: 'A bomb disposal team in Baghdad gets a new leader who seems to enjoy it.',
    stories: [
      ['The story', 'In Baghdad in 2004 Sergeant William James takes over a team that makes bombs safe. The last leader has been blown up. James takes off his helmet, and turns off his radio. He’s done 873, and keeps bits of them in a box under his bed. Sanborn and Eldridge, who have to cover him, think that he’ll get them killed. At home he stands in front of a whole aisle of cereal. He goes back.'],
      ['Making it', 'Mark Boal had been out with a real team as a reporter. They filmed in Jordan, near the border, with four cameras, in 50 degrees. Jeremy Renner’s suit weighed 45 kilos. Famous actors, such as Ralph Fiennes and Guy Pearce, get killed quickly, so that you never feel safe.'],
    ],
    fits: 'Films about Iraq had all flopped, and this one hardly made its money back either. It won Best Picture for 2009 against Avatar, the biggest hit ever made. In 81 years only three other women had even been up for Best Director. Soldiers said that nobody would let someone like James near a bomb. It starts with a line that says that war is a drug.',
    stars: 'Jeremy Renner, Anthony Mackie', oscars: '6',
    know: ['Kathryn Bigelow was the first woman to win Best Director. She beat her former husband, James Cameron, with Avatar.', 'It’s one of the lowest-earning winners.'],
  },
  'the-king-s-speech': {
    text: 'George VI, who stammers, learns to speak in public with the help of an odd Australian.',
    stories: [
      ['The story', 'Bertie, the Duke of York, has to give a speech at Wembley in 1925, and nothing comes out. His wife finds Lionel Logue, an Australian with a shabby room and no letters after his name, who calls him Bertie. He has him roll on the floor and swear. His brother, Edward VIII, gives up the throne for Mrs Simpson, and he’s king. On 3 September 1939 he has to tell the country that it’s at war. Lionel stands in front of him and conducts.'],
      ['Making it', 'David Seidler had stammered, and George VI was his hero. He wrote to the Queen Mother in the 1980s. “Please, not during my lifetime,” she said. He wrote it as a play. Someone pushed the script through Geoffrey Rush’s door. Logue’s grandson had his diaries, and some of the jokes are from them.'],
    ],
    fits: 'The real treatment started in 1926, and he got better quite quickly. It won four Oscars for 2010, and beat The Social Network, about the start of Facebook. Many people thought that the Academy had picked the past over the future. Colin Firth had been Mr Darcy. People who stammer said that somebody had got it right at last.',
    stars: 'Colin Firth, Geoffrey Rush', oscars: '4',
    know: ['The writer had stammered as a boy. He waited until the Queen Mother had died, as she’d asked.', 'Lionel Logue’s notes were found in a cupboard just before filming.'],
  },
  'the-artist': {
    text: 'A star of silent films is ruined when sound comes in, as a girl he helped becomes famous.',
    stories: [
      ['The story', 'George Valentin is the king of silent films in 1927, with his dog. Peppy Miller bumps into him, and gets her picture in the paper. He laughs at sound. She’s the voice of the new age. He puts all his money into one last silent film, and it opens on the same day as hers, just after the Crash. He burns his old reels. She has secretly bought all his furniture. At the end we hear him breathe.'],
      ['Making it', 'Everyone told Michel Hazanavicius that nobody would pay for a silent film in 2011. He filmed it in colour, in Hollywood, in 35 days, and took the colour out. Peppy’s house had belonged to Mary Pickford. In one dream George can hear everything except himself. Some people in Liverpool asked for their money back because there was no talking.'],
    ],
    fits: 'It won Best Picture for 2011, the first silent winner since Wings, and the first from France. The end of silent films had really ruined people like that, and Singin’ in the Rain and Sunset Boulevard had told it too. Hollywood loves a film about Hollywood. Uggie, the dog, got a prize at Cannes, and wrote his memoirs, more or less.',
    stars: 'Jean Dujardin, Bérénice Bejo', oscars: '5',
    know: ['It’s black and white and nearly silent, made in 2011.', 'Uggie the dog stole the show.'],
  },
  argo: {
    text: 'The CIA gets six Americans out of Iran in 1980 by pretending that they’re making a film.',
    stories: [
      ['The story', 'In November 1979 a crowd takes over the American embassy in Tehran, and six people get out of a back door to the Canadian ambassador’s house. Tony Mendez, of the CIA, sees Planet of the Apes on television. He’ll say that they’re Canadians looking for places to film a science-fiction story. He gets a real Hollywood make-up man, a poster and an advert. He has two days to teach them who they are.'],
      ['Making it', 'Ben Affleck grew a beard, and cut the actors off together in a house for a week, with no phones. It was filmed in Turkey. The chase down the runway at the end is all invented, and really they got on the plane without any trouble, but for a delay with the engine.'],
    ],
    fits: 'It had been a secret until 1997. Jimmy Carter, who was president then, said that Canada had done nine-tenths of it, and Canadians weren’t happy. John Chambers, the make-up man, really had done Planet of the Apes, and won a medal from the CIA. It won Best Picture for 2012. Affleck and Matt Damon had won 15 years before, for writing Good Will Hunting. Iran said that it’d make its own version.',
    stars: 'Ben Affleck, Bryan Cranston, Alan Arkin', oscars: '3',
    know: ['It really happened, though Canada did more of it than the film says.', 'Affleck wasn’t nominated for Best Director.'],
  },
  '12-years-a-slave': {
    text: 'Solomon Northup, a free black man from New York, is kidnapped in 1841 and sold in the South.',
    stories: [
      ['The story', 'Solomon Northup plays the violin, and lives in New York State with his wife and children. In 1841 two men offer him work with a circus, and he wakes up in chains. He’s called Platt now. If he says that he can read, he’ll be killed. One man strings him up, and he stands for hours on tiptoe in the mud, while children play behind him. Edwin Epps makes him whip Patsey, who picks more cotton than any man. A Canadian carpenter says that he’ll post a letter.'],
      ['Making it', 'Steve McQueen is a British artist. He’d wanted to do a story about a free man who’s taken, and his wife found the book. He couldn’t believe that nobody knew it. Michael Fassbender fainted during one scene. Lupita Nyong’o had just left drama school, and won an Oscar.'],
    ],
    fits: 'Northup’s book sold 30,000 copies in 1853, and then was forgotten until a historian, Sue Eakin, who’d found it as a girl, brought it out again in 1968. He took the men who’d sold him to court, and lost, because a Black man couldn’t speak against a white one there. Nobody knows how he died. It won Best Picture for 2013, the first by a Black director, and it shows the cruelty that older films about the South, such as Gone with the Wind, left out.',
    stars: 'Chiwetel Ejiofor, Lupita Nyong’o, Michael Fassbender', oscars: '3',
  },
  birdman: {
    text: 'An actor who once played a superhero tries to win some respect with a play on Broadway.',
    stories: [
      ['The story', 'Riggan Thomson was a superhero 20 years ago. Now he’s put everything into a play on Broadway. He hears Birdman’s voice, telling him that he’s better than this. Mike, a brilliant actor, is impossible. Riggan’s daughter, Sam, just out of rehab, tells him that he doesn’t matter. He’s locked out of the theatre, and walks through Times Square in his pants. On the first night he takes a real gun.'],
      ['Making it', 'Alejandro Iñárritu wanted it to feel like one long shot. There are hidden joins, about 16 of them. Actors had to do up to 15 pages without a mistake, and Michael Keaton and Edward Norton kept a score of who’d messed up. The music is nearly all drums. Emmanuel Lubezki filmed it, and won three years running.'],
    ],
    fits: 'Keaton had been Batman in 1989, and gave it up. By 2014 you could hardly find a film that didn’t have a cape in it, and it’s about that. It won Best Picture for 2014, and Boyhood, which took 12 years to film, lost. Iñárritu was Mexican, and so had the year before’s director been, and so were three more of the next four. Hitchcock tried one long shot in Rope, and 1917 did it later.',
    stars: 'Michael Keaton, Emma Stone, Edward Norton', oscars: '4',
    know: ['It’s made to look like one shot from start to finish.'],
  },
  spotlight: {
    text: 'Reporters in Boston find that the Catholic Church has been hiding priests who abused children.',
    stories: [
      ['The story', 'A new editor, Marty Baron, comes to The Boston Globe in 2001, and asks why nobody has followed up a story about a priest. The Spotlight team, four people, start to look. There was one bad priest, and then 13, and then nearly 90. The Church moved them on and paid people to keep quiet. The team find that somebody had sent the paper a list years before, and it had been put on an inside page. Then comes 11 September, and it has to wait.'],
      ['Making it', 'The writers, Tom McCarthy and Josh Singer, interviewed everyone, and found out about that list themselves. The real reporters were on the set. Michael Keaton had Walter Robinson’s voice so right that Robinson said that if he robbed a bank they’d arrest him. The offices were copied down to the mess on the desks.'],
    ],
    fits: 'The first story was printed on 6 January 2002. At the end there’s a list of other places where it happened, and it goes on and on. Cardinal Law, who’d covered it up, was moved to Rome. It won Best Picture for 2015, and beat Mad Max and The Revenant. It’s often compared with All the President’s Men, the film about the reporters who uncovered the Watergate scandal. Local papers don’t have the money for teams like that any more.',
    stars: 'Mark Ruffalo, Michael Keaton, Rachel McAdams', oscars: '2',
    know: ['It won the first and last Oscars of the night, and nothing in between.'],
  },
  moonlight: {
    text: 'A boy grows up poor, black and gay in Miami, played by three actors at three ages.',
    stories: [
      ['The story', 'Little hides from other boys in an empty house in Miami, and Juan finds him, feeds him, and teaches him to swim. Juan sells the drugs that Little’s mother takes. At 16 he’s Chiron, and a friend, Kevin, kisses him on the beach, and next day is made to beat him up. Grown up, he calls himself Black, with gold teeth and a gun in his car. Kevin rings. He’s a cook now. “Who is you, Chiron?” he asks.'],
      ['Making it', 'Barry Jenkins and Tarell Alvin McCraney, who wrote the story, grew up streets apart in Liberty City, and both had mothers on crack. They’d never met. The three who play him weren’t allowed to see each other. Naomie Harris did all of her part, over 15 years or so, in three days. It cost about a million and a half dollars.'],
    ],
    fits: 'At the Oscars, the actor Warren Beatty was given the wrong envelope to open for Best Picture. He stopped, and showed it to Faye Dunaway, who read out La La Land. It took over two minutes. “Moonlight, you guys won Best Picture,” said its producer, Jordan Horowitz. “This is not a joke.” It was the first winner about a gay man, and the first with an all-Black cast, for 2016, a year after people had complained that Oscars were so white.',
    stars: 'Mahershala Ali, Naomie Harris, Trevante Rhodes', oscars: '3',
    know: ['La La Land was read out as the winner, and its makers were on stage giving thanks before the mistake was put right.'],
  },
  'the-shape-of-water': {
    text: 'A cleaner who can’t speak falls in love with a creature kept in a tank in a secret laboratory.',
    stories: [
      ['The story', 'Elisa was found by a river as a baby, with scars on her neck, and can’t speak. She mops floors in a laboratory in Baltimore in 1962. They’ve brought in a creature from the Amazon, and Colonel Strickland likes to hurt it. She gives it boiled eggs, and plays it records. Her friends Giles, a gay artist, and Zelda help her to get it out, and it lives in the bath. A Russian spy helps too.'],
      ['Making it', 'Guillermo del Toro wrote it for Sally Hawkins, and it took years. Doug Jones, inside the creature, took three hours to get ready. Some of the underwater scenes were done dry, on wires, with smoke. The green is everywhere, from the pies to the walls, and red comes only with love.'],
    ],
    fits: 'At six del Toro saw Creature from the Black Lagoon in Mexico, and hoped that the monster and the girl would get together. They didn’t, and he said that it took him 50 years to put that right. Everyone who helps her is someone whom America had no room for in 1962. It won Best Picture for 2017. Monster films hardly ever win. He has said that he believes in them the way other people believe in Jesus.',
    stars: 'Sally Hawkins, Doug Jones, Michael Shannon', oscars: '4',
  },
  'green-book': {
    text: 'An Italian-American bouncer drives a black pianist round the South in 1962.',
    stories: [
      ['The story', 'Tony Lip, a bouncer from the Bronx who can eat 26 hot dogs, is hired to drive Dr Don Shirley, who lives over Carnegie Hall on a sort of throne. Shirley is going to play in the South. He’s cheered on the stage, and isn’t allowed to use the toilet. Tony writes letters home, and Shirley makes them beautiful. He teaches Shirley to eat fried chicken. The police stop them, and it’s Christmas Eve.'],
      ['Making it', 'Nick Vallelonga is Tony’s son, and he had tapes of his father and of Shirley. Peter Farrelly had made comedies like Dumb and Dumber. Viggo Mortensen put on 20 kilos. Mahershala Ali rang Shirley’s family to say sorry, when he found out that nobody had asked them.'],
    ],
    fits: 'Victor Hugo Green, a postman, brought out his guide from 1936 to 1966. Shirley’s family said that he’d never been cut off from his own people, and that he’d been an employer and not a friend. It won Best Picture for 2018, and beat Roma and BlacKkKlansman, and there was a row. Many thought that it was too much like Driving Miss Daisy, an older film about a Black driver and his white employer. Audiences loved it.',
    stars: 'Viggo Mortensen, Mahershala Ali', oscars: '3',
    know: ['The Green Book was a real guide to places that would serve black travellers.'],
  },
  parasite: {
    text: 'A poor family in Seoul get jobs, one by one, in a rich family’s house, and there’s someone else there already.',
    stories: [
      ['The story', 'The Kims live half under the ground in Seoul, and fold pizza boxes. The son gets work teaching a rich girl, by faking a letter. He brings in his sister, as an art teacher. They get rid of the driver and the housekeeper, with a pair of pants and a peach. The Parks go camping, and the Kims drink their whisky. It’s pouring. The old housekeeper rings the bell. She’s left something in the cellar.'],
      ['Making it', 'Bong Joon-ho had taught in a rich boy’s house as a student. He draws every shot like a comic. The house was four sets, and he built it for where the sun would fall. The poor street was in a tank, so that it could be flooded. Everything goes up or down stairs, and the smell of the basement goes with them.'],
    ],
    fits: 'It won at Cannes and then for 2019. No film with subtitles had ever won in 92 years. He told people to get over “the one-inch-tall barrier” of subtitles, and that he was going to drink until the next morning. Koreans had been making great films for 20 years. Squid Game came next. Who the parasite is, he leaves to you.',
    stars: 'Song Kang-ho, Lee Sun-kyun, Cho Yeo-jeong', oscars: '4',
    know: ['It was the first winner not in English.'],
  },
  nomadland: {
    text: 'A woman who has lost her job and her town lives in a van, and drives from one bit of work to the next.',
    stories: [
      ['The story', 'Fern’s husband is dead, and so is Empire, Nevada, which was closed when its factory was, and lost its postcode. She lives in a van called Vanguard, packs boxes for Amazon at Christmas, cleans toilets in a park, and digs beet. “I’m not homeless,” she says. “I’m just houseless.” Dave, whom she likes, offers her a room. She sleeps in it once, and goes back to the van.'],
      ['Making it', 'Jessica Bruder had followed people like that for three years for a book. Linda May, Swankie and Bob Wells, who are in it, are in the film as themselves. Chloé Zhao lived in vans with about 25 people. Frances McDormand really did the jobs, and a shop offered her one. They filmed mostly at dawn and dusk.'],
    ],
    fits: 'After the crash of 2008 a lot of people in their sixties found that they couldn’t stop working and couldn’t pay rent. Many lived in vans and moved from job to job. It won Best Picture for 2020, when cinemas were closed and the show was in a station. Zhao was born in Beijing. China was proud at first, until somebody found an old interview, and her name vanished from the internet there.',
    stars: 'Frances McDormand', oscars: '3',
    know: ['Zhao was the second woman to win Best Director, and the first who wasn’t white.'],
  },
  coda: {
    text: 'The only hearing person in a deaf family of fishermen wants to go off and sing.',
    stories: [
      ['The story', 'Ruby Rossi is 17, and up at three to fish with her father and brother in Gloucester, Massachusetts. She’s the only one who can hear, and she does their talking for them, even at the doctor’s, which is awful. She joins the choir because of a boy. The teacher says that she could go to music college. At the concert the sound goes off, and we hear what her parents do. Later her father puts his hands on her throat as she sings.'],
      ['Making it', 'It’s from a French film, in which the deaf parents were hearing actors. Marlee Matlin, who’s deaf and had won an Oscar in 1987, said that she’d leave if they did that again. Siân Heder learned to sign. Emilia Jones, who’s English, had nine months to learn that, singing and fishing.'],
    ],
    fits: 'Apple paid 25 million dollars for it at Sundance, a record. It came out on television and in a few cinemas, and won Best Picture for 2021 against The Power of the Dog, which everyone had expected. It was the night when Will Smith hit Chris Rock. When Troy Kotsur won, the whole room put their hands up and waved them, which is how you clap in sign language.',
    stars: 'Emilia Jones, Troy Kotsur, Marlee Matlin', oscars: '3',
    know: ['It was the first winner from a streaming service, Apple’s.'],
    remember: 'Child of deaf adults: CODA.',
  },
  'everything-everywhere-all-at-once': {
    text: 'A woman with a launderette, and tax trouble, finds that she must save every universe there is.',
    stories: [
      ['The story', 'Evelyn Wang is behind with everything. Her father’s come from China, the tax lady wants to see her, her husband, Waymond, has divorce papers, and she can’t tell her father that her daughter, Joy, has a girlfriend. In a lift another Waymond tells her that she’s the only one who can save the multiverse. She learns kung fu from a self who’s a film star. The great evil is Joy, who’s seen it all and doesn’t care. It’s in the shape of a bagel.'],
      ['Making it', 'Daniel Kwan and Daniel Scheinert wrote it for Jackie Chan, and then saw that it should be the wife. Michelle Yeoh thought that nobody would ever ask her. Five people did the effects, and learned from videos. In one world Evelyn and Joy are two rocks, with a view. Ke Huy Quan had given up acting because there weren’t any parts.'],
    ],
    fits: 'It won seven Oscars for 2022, with three of the four acting prizes. It came out as Marvel’s universes were running out of steam, and did it for a tenth of the money. Under the hot dog fingers it’s about a mother and daughter, and about being kind when nothing makes sense. “Ladies, don’t let anybody tell you you are ever past your prime,” said Yeoh, who was 60.',
    stars: 'Michelle Yeoh, Ke Huy Quan, Jamie Lee Curtis', oscars: '7',
    know: ['Yeoh was the first Asian to win Best Actress.', 'Quan had been a child star in Indiana Jones and The Goonies, then hardly acted for 20 years.'],
  },
  oppenheimer: {
    text: 'The scientist who led the making of the atomic bomb, and what he thought of it afterwards.',
    stories: [
      ['The story', 'J. Robert Oppenheimer is a brilliant physicist who’s been close to communists. In 1942 General Groves asks him to build a bomb before Hitler does. He builds a town in the desert, at Los Alamos. On 16 July 1945 they try it, not quite sure that it won’t set fire to the sky. Then there’s Hiroshima. “I feel that I have blood on my hands,” he tells President Truman, who gives him a handkerchief. In 1954 a small room full of men takes away his good name. Lewis Strauss, whom he once made fun of, is behind it.'],
      ['Making it', 'Christopher Nolan wrote the script as “I”, which nobody does. The scenes in colour are Oppenheimer’s, and the black and white ones are how others saw it. They did the test with real explosions and no computers. The film for the biggest screens is 18 kilometres long. His own daughter is the girl whose face peels off.'],
    ],
    fits: 'It came out on 21 July 2023, the same day as Barbie, and people dressed up and went to both. It won seven, and he’d never won before. The book, American Prometheus, took 25 years. Prometheus stole fire from the gods, and was chained to a rock. The film was criticised for not showing the dead of Hiroshima. In 2022 the government had said that what was done to Oppenheimer was wrong.',
    stars: 'Cillian Murphy, Robert Downey Jr., Emily Blunt', oscars: '7',
    know: ['Murphy was the first Irish-born winner of Best Actor.'],
  },
  anora: {
    text: 'A dancer in a New York strip club marries the son of a Russian oligarch, and his parents send men to undo it.',
    stories: [
      ['The story', 'Ani dances at a club in Brooklyn, and speaks some Russian. Vanya, who’s 21, throws money about, slides across the floor in his socks, and asks her to be his girlfriend for a week. They get married in Las Vegas. His father’s an oligarch. Three men come to the house, and Vanya runs off in his pants. They spend all night looking for him, with Ani biting. One of them, Igor, hardly speaks, and offers her a scarf.'],
      ['Making it', 'Sean Baker wrote it, directed it and cut it. Mikey Madison learned Russian and pole dancing, and lived near Brighton Beach. She did the fight herself, and it takes nearly half an hour. It was filmed on real film for six million dollars. Baker’s others are about people on the edge too, and one was made on a phone.'],
    ],
    fits: 'It begins like Pretty Woman, a romantic film about a prostitute and a rich man, but then shows what might really happen next. It won at Cannes, and then won five for 2024. Only The Lost Weekend, Marty and Parasite had won both. Baker got four on one night, as Walt Disney had done in 1954, but for one film. He used his speech to beg people to go to the cinema. In the last scene, in a car in the snow, she stops acting at last.',
    stars: 'Mikey Madison, Mark Eydelshteyn', oscars: '5',
  },
  'one-battle-after-another': {
    text: 'A burnt-out revolutionary has to find his daughter when an old enemy comes back for them.',
    stories: [
      ['The story', 'Bob Ferguson used to make bombs for a group called the French 75, which freed people held at the border. His partner, Perfidia, was caught, and gave names. Sixteen years on he’s hiding in a small town with his daughter, Willa, and he’s stoned in his dressing gown. Colonel Lockjaw wants to join a secret club of racists, and Willa may be the proof that he shouldn’t be let in. She’s taken. Bob rings the old number, and can’t remember the password.'],
      ['Making it', 'Paul Thomas Anderson had been thinking about it for some 20 years. He took the father and daughter from Thomas Pynchon’s Vineland, about hippies in the 1980s, and moved them to now. It was filmed with an old kind of wide film called VistaVision, that had hardly been used since the 1950s. The car chase is over a road like a roller coaster, where you can’t see what’s in the next dip.'],
    ],
    fits: 'It won six Oscars for 2025, and beat Sinners, which had more nominations than any film ever. Anderson had been up for 11, for films such as Boogie Nights and There Will Be Blood, and had never won. Troops were really on the streets in some American cities when it came out, and people saw it as the film of the moment. It’s also a comedy about a dad who can’t keep up.',
    stars: 'Leonardo DiCaprio, Teyana Taylor, Sean Penn', oscars: '6',
  },
};
