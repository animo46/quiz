// The novels learning page: what to say about each novel in the quiz (quizzes/novels/data.js), by its id.
//
//   text      a short summary, in our own words
//   who       the main characters
//   where     where it’s set
//   know      a fact or two worth knowing
//   remember  a way to remember it, if there’s a good one
//
// After a change: npm run check-learn

export const NOVELS = {
  'don-quixote': {
    text: 'An old gentleman reads so many tales of knights that he decides to be one, and sets off to right wrongs on a bony horse. His squire Sancho Panza can see that the giants are windmills.',
    who: 'Don Quixote, Sancho Panza, his horse Rocinante', where: 'Spain',
    know: ['It’s often called the first modern novel.', 'Cervantes and Shakespeare died within a day or so of each other in 1616.'],
    remember: 'Quixotic, and “tilting at windmills”, both come from it.',
  },
  'robinson-crusoe': {
    text: 'A sailor is the only one to survive a shipwreck, and spends 28 years on an island, making everything he needs.',
    who: 'Robinson Crusoe, Friday', where: 'An island off South America',
    know: ['Many readers took it for a true story.', 'Defoe was nearly 60, and had been a spy and a bankrupt.'],
    remember: 'A Man Friday is still a trusty helper.',
  },
  'gulliver-s-travels': {
    text: 'A ship’s surgeon is washed up among tiny people, then giants, then scientists on a flying island, and last among horses wiser than men.',
    who: 'Lemuel Gulliver', where: 'Lilliput, Brobdingnag, Laputa and beyond',
    know: ['It isn’t really for children: it’s an attack on politics and on people in general.', 'Lilliput went to war over which end of a boiled egg to break.'],
    remember: 'Yahoo is its word for the brutish humans.',
  },
  'sense-and-sensibility': {
    text: 'Two sisters lose their home and their money, and both fall in love with men who are hiding something.',
    who: 'Elinor and Marianne Dashwood, Edward Ferrars, Willoughby, Colonel Brandon', where: 'Sussex, Devon and London',
    know: ['It was Austen’s first published novel, and she paid for it herself.', 'Emma Thompson won an Oscar for writing the film.'],
    remember: 'Elinor has the sense, and Marianne the sensibility, or feeling.',
  },
  'pride-and-prejudice': {
    text: 'Mr Darcy is rude about Elizabeth Bennet at a dance, and she decides to hate him. Both turn out to have been wrong.',
    who: 'Elizabeth Bennet, Mr Darcy, Jane, Mr Bingley, Mr Wickham', where: 'Hertfordshire, Kent and Derbyshire',
    know: ['It opens: “It is a truth universally acknowledged, that a single man in possession of a good fortune, must be in want of a wife.”', 'Colin Firth’s wet shirt isn’t in the book.'],
    remember: 'He’s the pride and she’s the prejudice, or the other way round.',
  },
  emma: {
    text: 'Emma Woodhouse is handsome, clever and rich, and has nothing to do but arrange other people’s marriages, badly.',
    who: 'Emma, Mr Knightley, Harriet Smith', where: 'Highbury, a village in Surrey',
    know: ['The Prince Regent’s librarian had asked for the dedication, and she could hardly say no.'],
    remember: 'The only Austen novel named after its heroine.',
  },
  frankenstein: {
    text: 'A student makes a living creature out of dead bodies, is horrified, and leaves it. Lonely and hated, it takes its revenge.',
    who: 'Victor Frankenstein, the creature, Captain Walton', where: 'Geneva, Ingolstadt and the Arctic',
    know: ['Frankenstein is the man. The creature has no name.', 'The summer of 1816, when she began it, was dark and cold because a volcano had erupted in Indonesia.'],
  },
  'the-hunchback-of-notre-dame': {
    text: 'A deaf, bent bell-ringer in the great cathedral of Paris tries to save a dancer from the priest who is obsessed with her.',
    who: 'Quasimodo, Esmeralda, Claude Frollo', where: 'Paris in 1482',
    know: ['The book made people care about the cathedral, which was falling down, and it was restored.', 'Its French title is just Notre-Dame de Paris.'],
  },
  'oliver-twist': {
    text: 'An orphan from the workhouse runs away to London, where a gang teaches him to pick pockets.',
    who: 'Oliver, Fagin, the Artful Dodger, Bill Sikes, Nancy', where: 'London',
    know: ['“Please, sir, I want some more” got him sold to an undertaker.', 'Queen Victoria read it, and found it very interesting.'],
  },
  'a-christmas-carol': {
    text: 'A miser is shown his past, his present and his future by three ghosts in one night, and wakes up a different man.',
    who: 'Ebenezer Scrooge, Bob Cratchit, Tiny Tim, Jacob Marley', where: 'London on Christmas Eve',
    know: ['Dickens wrote it in six weeks, and it sold out in days.', 'It did a lot to make Christmas what it is, and “Merry Christmas” popular.'],
    remember: 'Bah! Humbug!',
  },
  'the-count-of-monte-cristo': {
    text: 'A young sailor is locked up for years for something he didn’t do. He escapes, finds a treasure, and gets even with the men who put him there.',
    who: 'Edmond Dantès, Mercédès, the Abbé Faria', where: 'Marseille, the Château d’If and Paris',
    know: ['It came out in a newspaper over a year and a half.', 'Monte Cristo is a real island in Italy.', 'Cuban workers had it read to them as they rolled cigars, which is how the brand got its name.'],
  },
  'jane-eyre': {
    text: 'A poor, plain orphan becomes a governess, and falls in love with the master of a house where someone laughs in the attic.',
    who: 'Jane, Mr Rochester, Bertha Mason, St John Rivers', where: 'Lowood School and Thornfield Hall',
    know: ['It came out under the name of Currer Bell, and people argued about whether that was a man.', 'Jean Rhys told the story of the woman in the attic in Wide Sargasso Sea.'],
    remember: '“Reader, I married him.”',
  },
  'wuthering-heights': {
    text: 'A boy found in the street grows up with Catherine on the moors. When she marries someone else, he sets out to ruin both families.',
    who: 'Heathcliff, Catherine Earnshaw, Edgar Linton, Nelly Dean', where: 'The Yorkshire moors',
    know: ['It was Emily’s only novel. She died the next year, at 30.', 'Kate Bush wrote her song about it at 18, and shares Emily’s birthday.'],
    remember: 'Wuthering is a Yorkshire word for a roaring wind.',
  },
  'vanity-fair': {
    text: 'Two girls leave school. One is sweet and dull, and the other, Becky Sharp, has no money and no scruples.',
    who: 'Becky Sharp, Amelia Sedley, Captain Dobbin', where: 'London, Brighton and Brussels, about the time of Waterloo',
    know: ['Thackeray drew the pictures himself.', 'The name comes from a fair in The Pilgrim’s Progress.'],
    remember: 'A novel without a hero, he called it.',
  },
  'david-copperfield': {
    text: 'A boy with a cruel stepfather is sent to work in a factory, runs away to his aunt, and becomes a writer.',
    who: 'David, Betsey Trotwood, Mr Micawber, Uriah Heep, Peggotty', where: 'Suffolk, London, Dover and Canterbury',
    know: ['Dickens had worked in a factory at 12, and never told his family.', 'He called it his favourite child.'],
    remember: 'David Copperfield has his author’s initials, back to front.',
  },
  'moby-dick': {
    text: 'A captain who lost his leg to a white whale chases it round the world, and doesn’t care who dies for it.',
    who: 'Ishmael, Captain Ahab, Queequeg, Starbuck', where: 'The whaling ship Pequod',
    know: ['It sold badly, and hardly anyone noticed when Melville died.', 'It’s based partly on a real ship, the Essex, which was sunk by a whale.', 'Starbucks is named after the first mate.'],
    remember: '“Call me Ishmael.”',
  },
  'bleak-house': {
    text: 'A lawsuit over a will has gone on for so long that nobody understands it. It eats up everyone who hopes to win.',
    who: 'Esther Summerson, Lady Dedlock, Mr Tulkinghorn, Inspector Bucket', where: 'London, in the fog, and Lincolnshire',
    know: ['One man in it bursts into flames by himself.', 'Inspector Bucket was one of the first detectives in English fiction.'],
    remember: 'Jarndyce and Jarndyce is the case.',
  },
  'madame-bovary': {
    text: 'A doctor’s wife in a dull little town wants life to be like a novel. She has affairs, and buys things she can’t pay for.',
    who: 'Emma Bovary, Charles, Rodolphe, Léon', where: 'Normandy',
    know: ['Flaubert was taken to court for it, and got off.', 'He could spend days on one page.'],
  },
  'a-tale-of-two-cities': {
    text: 'A French aristocrat who has given up his title goes back to Paris in the Revolution, and one man can save him from the guillotine.',
    who: 'Sydney Carton, Charles Darnay, Lucie Manette, Madame Defarge', where: 'London and Paris',
    know: ['It’s said to be one of the best-selling novels ever.', 'Madame Defarge knits the names of those who are to die.'],
    remember: '“It was the best of times, it was the worst of times.”',
  },
  'great-expectations': {
    text: 'A blacksmith’s boy comes into money, and thinks that he knows who sent it.',
    who: 'Pip, Estella, Miss Havisham, Magwitch, Joe Gargery', where: 'The marshes of Kent, and London',
    know: ['Miss Havisham has worn her wedding dress ever since she was jilted, and the cake is still on the table.', 'Dickens changed the ending, because a friend thought it too sad.'],
  },
  'les-miserables': {
    text: 'A man who did 19 years for stealing bread becomes a good one, hunted by a policeman who can’t believe it.',
    who: 'Jean Valjean, Javert, Fantine, Cosette, Marius', where: 'France, from 1815 to the Paris rising of 1832',
    know: ['It isn’t about the French Revolution of 1789.', 'One sentence in it is over 800 words long.'],
    remember: 'The musical opened in Paris in 1980, and in London in 1985.',
  },
  'alice-s-adventures-in-wonderland': {
    text: 'A girl follows a rabbit down a hole to a place where nothing makes sense and everyone’s rude.',
    who: 'Alice, the White Rabbit, the Mad Hatter, the Cheshire Cat, the Queen of Hearts', where: 'Wonderland',
    know: ['Carroll was an Oxford mathematician called Charles Dodgson. He first told it to the real Alice Liddell in a rowing boat.', 'Tweedledum and the Jabberwock are in the second book, not this one.'],
  },
  'crime-and-punishment': {
    text: 'A poor student kills an old moneylender to prove that he’s above the law, and falls to pieces.',
    who: 'Raskolnikov, Sonya, Porfiry', where: 'St Petersburg',
    know: ['Dostoevsky had been in a prison camp in Siberia, and once in front of a firing squad.', 'He was writing another novel, The Gambler, in 26 days, to pay his debts.'],
  },
  'little-women': {
    text: 'Four sisters grow up without much money while their father is away at the American Civil War.',
    who: 'Meg, Jo, Beth and Amy March, Laurie', where: 'Massachusetts',
    know: ['Alcott didn’t want to write a book for girls, and thought it dull.', 'She wanted Jo to stay single, but her readers wouldn’t have it.'],
    remember: 'Oldest to youngest: Meg, Jo, Beth, Amy.',
  },
  'war-and-peace': {
    text: 'Five Russian families live through Napoleon’s wars, up to the burning of Moscow.',
    who: 'Pierre Bezukhov, Natasha Rostova, Prince Andrei', where: 'Russia, from 1805 to 1820',
    know: ['It has over 500 characters, and about 580,000 words.', 'Its first pages are mostly in French.'],
  },
  'twenty-thousand-leagues-under-the-seas': {
    text: 'A scientist hunting a sea monster finds that it’s a submarine, and is taken aboard by its strange captain.',
    who: 'Captain Nemo, Professor Aronnax, Ned Land', where: 'The submarine Nautilus',
    know: ['The 20,000 leagues are how far they go, not how deep.', 'The first submarine to reach the North Pole was named Nautilus too.'],
    remember: 'Nemo is Latin for nobody.',
  },
  middlemarch: {
    text: 'A clever young woman marries a dry old scholar, and a clever young doctor marries a pretty face. Neither works out.',
    who: 'Dorothea Brooke, Mr Casaubon, Tertius Lydgate, Will Ladislaw', where: 'A town in the Midlands about 1830',
    know: ['George Eliot was a woman, Mary Ann Evans.', 'Virginia Woolf called it one of the few English novels written for grown-up people.'],
    remember: 'It’s probably based on Coventry.',
  },
  'around-the-world-in-eighty-days': {
    text: 'A man who lives by the clock bets his club that he can go round the world in 80 days, with a detective after him.',
    who: 'Phileas Fogg, Passepartout, Inspector Fix, Aouda', where: 'London, Suez, Bombay, Hong Kong, San Francisco, New York',
    know: ['A reporter, Nellie Bly, did it in 72 days in 1889, and met Verne on the way.', 'There’s no balloon: that’s from the film.'],
    remember: 'Passepartout is French for goes everywhere.',
  },
  'anna-karenina': {
    text: 'A married woman in high society leaves everything for a cavalry officer, and society shuts its doors on her.',
    who: 'Anna, Count Vronsky, Karenin, Levin, Kitty', where: 'Moscow, St Petersburg and the country',
    know: ['Levin is a lot like Tolstoy himself.'],
    remember: '“All happy families are alike; each unhappy family is unhappy in its own way.”',
  },
  'treasure-island': {
    text: 'A boy finds a map in a dead man’s chest, and goes to sea with a crew that turns out to be pirates.',
    who: 'Jim Hawkins, Long John Silver, Billy Bones, Ben Gunn', where: 'The Admiral Benbow inn, and the island',
    know: ['It began with a map that Stevenson drew with his stepson on a wet holiday.', 'Maps with an X, wooden legs and parrots all come from here.'],
  },
  'adventures-of-huckleberry-finn': {
    text: 'A boy running from his father, and Jim, running from slavery, go down the Mississippi on a raft.',
    who: 'Huck, Jim, Tom Sawyer, the Duke and the King', where: 'The Mississippi',
    know: ['Ernest Hemingway said that all modern American literature comes from it.', 'It’s told in Huck’s own way of talking, which was new.', 'Percival Everett’s James tells it from Jim’s side.'],
  },
  'strange-case-of-dr-jekyll-and-mr-hyde': {
    text: 'A lawyer wonders why his respectable friend has left everything to a horrible little man.',
    who: 'Dr Jekyll, Edward Hyde, Mr Utterson', where: 'London',
    know: ['Stevenson is said to have written the first draft in three days, and burned it.', 'It was once a mystery: people didn’t know that the two were one.'],
    remember: 'Hyde is the one in hiding.',
  },
  'the-picture-of-dorian-gray': {
    text: 'A beautiful young man stays young while his portrait grows old and ugly for him, showing every bad thing he does.',
    who: 'Dorian Gray, Lord Henry Wotton, Basil Hallward', where: 'London',
    know: ['It was read out against Wilde at his trial.', 'It was his only novel.'],
    remember: '“The only way to get rid of a temptation is to yield to it.”',
  },
  'tess-of-the-d-urbervilles': {
    text: 'A poor girl’s family hears that it was once noble, and sends her to claim kin. A rich man ruins her, and a good one can’t forgive it.',
    who: 'Tess Durbeyfield, Alec d’Urberville, Angel Clare', where: 'Wessex, Hardy’s name for the south-west',
    know: ['It ends at Stonehenge, or nearly.', 'Hardy called her “a pure woman” on the title page, which shocked people.'],
  },
  'the-time-machine': {
    text: 'A scientist goes to the year 802,701 and finds gentle, childlike people, and what lives under the ground.',
    who: 'The Time Traveller, Weena, the Eloi and the Morlocks', where: 'Richmond, in the far future',
    know: ['It gave us the words time machine.', 'The two peoples come from the rich and the workers of his day.'],
    remember: 'The Morlocks are below, and the Eloi above.',
  },
  dracula: {
    text: 'A lawyer goes to a castle in Transylvania to sell a house to a count, who then comes to England for blood.',
    who: 'Count Dracula, Jonathan and Mina Harker, Van Helsing, Lucy', where: 'Transylvania, Whitby and London',
    know: ['Stoker never went to Romania. He did go to Whitby, where he found the name.', 'It’s told in letters, diaries and newspaper cuttings.'],
  },
  'the-war-of-the-worlds': {
    text: 'Martians land in Surrey in cylinders, build walking machines and burn everything in their way.',
    who: 'An unnamed writer, his brother, and the Martians', where: 'Woking, and London',
    know: ['Orson Welles’s radio version of 1938 frightened some Americans who thought it was the news.', 'Wells rode his bicycle round Woking picking out places to destroy.'],
    remember: '“The chances of anything coming from Mars are a million to one” is from the musical version.',
  },
  'heart-of-darkness': {
    text: 'A sailor goes up a river in Africa to fetch a trader called Kurtz, who has set himself up as a god.',
    who: 'Marlow, Kurtz', where: 'The Congo',
    know: ['Conrad had captained a steamer there himself. English was his third language.', 'Apocalypse Now moved the story to Vietnam.'],
    remember: '“The horror! The horror!”',
  },
  'the-hound-of-the-baskervilles': {
    text: 'A baronet dies of fright beside the prints of a gigantic hound, and the next one’s just arrived.',
    who: 'Sherlock Holmes, Dr Watson, Sir Henry Baskerville', where: 'Dartmoor',
    know: ['Doyle had killed Holmes off in 1893. This was set earlier, and it sold so well that he brought him back.', 'For much of it Watson’s on his own.'],
  },
  'a-room-with-a-view': {
    text: 'A young Englishwoman in Italy is kissed in a field of violets, goes home, and gets engaged to someone else.',
    who: 'Lucy Honeychurch, George Emerson, Cecil Vyse, Charlotte Bartlett', where: 'Florence and Surrey',
    know: ['It begins with an argument over who has the rooms that look out on the river Arno.'],
  },
  ulysses: {
    text: 'One ordinary day in the lives of a few people in Dublin, 16 June 1904, matched with the adventures of Odysseus.',
    who: 'Leopold Bloom, Stephen Dedalus, Molly Bloom', where: 'Dublin',
    know: ['It was banned in Britain and America.', 'It ends with about 20,000 words of Molly’s thoughts, almost without a full stop.'],
    remember: 'Bloomsday, 16 June, is kept in Dublin every year.',
  },
  'the-great-gatsby': {
    text: 'A mysterious millionaire gives huge parties, all in the hope that one woman across the bay will come.',
    who: 'Jay Gatsby, Daisy Buchanan, Nick Carraway', where: 'Long Island and New York, 1922',
    know: ['It sold badly. It took off after free copies were sent to soldiers in the Second World War.', 'Gatsby watches a green light at the end of her dock.'],
  },
  'mrs-dalloway': {
    text: 'A woman gives a party in the evening. All day we’re in her thoughts, and those of a soldier who can’t get over the war.',
    who: 'Clarissa Dalloway, Septimus Warren Smith, Peter Walsh', where: 'London, one day in June 1923',
    know: ['Michael Cunningham’s novel The Hours, and the film, are built on it.'],
    remember: '“Mrs Dalloway said she would buy the flowers herself.”',
  },
  'lady-chatterley-s-lover': {
    text: 'A woman whose husband came back from the war paralysed falls in love with his gamekeeper.',
    who: 'Constance Chatterley, Oliver Mellors, Sir Clifford', where: 'Nottinghamshire and Derbyshire',
    know: ['Penguin was taken to court for printing it whole in 1960, and won. It sold two million copies in months.', 'The prosecutor asked whether it was a book “you would even wish your wife or your servants to read”.'],
  },
  'brave-new-world': {
    text: 'In the year 2540 babies are made in bottles, everyone’s kept happy with a drug, and nobody’s free.',
    who: 'Bernard Marx, Lenina Crowne, John the Savage', where: 'London, and a reservation in New Mexico',
    know: ['They count years from Henry Ford, not from Christ.', 'Huxley had taught George Orwell French at Eton.'],
    remember: 'The title is from Shakespeare’s The Tempest.',
  },
  'gone-with-the-wind': {
    text: 'A spoiled Southern girl does whatever she has to, to keep her land through the war and after it.',
    who: 'Scarlett O’Hara, Rhett Butler, Ashley Wilkes, Melanie', where: 'Georgia',
    know: ['It was the only novel that Mitchell published in her life, and it won the Pulitzer prize.', 'Scarlett was called Pansy until just before it was printed.'],
    remember: '“Tomorrow is another day.”',
  },
  'of-mice-and-men': {
    text: 'Two farm workers go from job to job, dreaming of a place of their own. One of them is huge, and doesn’t know his strength.',
    who: 'George, Lennie, Curley’s wife', where: 'California in the 1930s',
    know: ['Steinbeck’s dog ate the first draft.', 'The title comes from Burns’s poem To a Mouse.'],
  },
  rebecca: {
    text: 'A shy girl marries a widower with a great house by the sea, and finds that his first wife is everywhere.',
    who: 'The second Mrs de Winter, Maxim, Mrs Danvers', where: 'Monte Carlo, and Manderley in Cornwall',
    know: ['The house was based on Menabilly, which du Maurier later lived in.'],
    remember: '“Last night I dreamt I went to Manderley again.”',
  },
  'the-grapes-of-wrath': {
    text: 'A family loses its farm in Oklahoma to dust and the bank, and drives to California to pick fruit. There are thousands like them.',
    who: 'Tom Joad, Ma Joad, Jim Casy', where: 'Oklahoma, Route 66 and California',
    know: ['It was burned and banned in parts of California.', 'The title’s a line from The Battle Hymn of the Republic.'],
  },
  'animal-farm': {
    text: 'The animals throw out the farmer. Then the pigs take over, and little by little they become just like him.',
    who: 'Napoleon, Snowball, Boxer, Squealer', where: 'Manor Farm',
    know: ['It’s about the Russian Revolution: Napoleon is Stalin, and Snowball is Trotsky.', 'Publishers turned it down while Russia was on our side.'],
    remember: '“All animals are equal, but some animals are more equal than others.”',
  },
  'nineteen-eighty-four': {
    text: 'A clerk whose job is to rewrite the past falls in love and starts to doubt the Party, which sees everything.',
    who: 'Winston Smith, Julia, O’Brien, Big Brother', where: 'London, chief city of Airstrip One',
    know: ['Big Brother, Room 101, thoughtcrime and doublethink all come from it.', 'Orwell wrote it on the island of Jura, dying of tuberculosis.'],
    remember: 'He finished it in 1948.',
  },
  'the-catcher-in-the-rye': {
    text: 'A boy who’s been thrown out of school wanders round New York for a few days, sick of phoneys.',
    who: 'Holden Caulfield, his sister Phoebe', where: 'New York',
    know: ['Salinger hid from the world for the last 50 years of his life.', 'The man who shot John Lennon was carrying it.'],
    remember: 'Holden has a line of Burns wrong, about catching children before they fall off a cliff.',
  },
  'lord-of-the-flies': {
    text: 'Schoolboys on an island with no adults start by making rules, and end by hunting each other.',
    who: 'Ralph, Piggy, Jack, Simon', where: 'A tropical island',
    know: ['More than 20 publishers turned it down.', 'Golding had been a schoolteacher, and commanded a landing craft on D-Day.', 'Piggy’s glasses couldn’t have lit a fire: he’s short-sighted.'],
    remember: 'Lord of the flies is what Beelzebub means.',
  },
  'things-fall-apart': {
    text: 'A proud, strong man in an Igbo village sees his world change when missionaries and British officials come.',
    who: 'Okonkwo, Ikemefuna, Nwoye', where: 'Nigeria in the 1890s',
    know: ['It’s sold about 20 million copies, in more than 50 languages.', 'Achebe wrote it partly to answer the way that Conrad and others wrote about Africa.'],
    remember: 'The title’s from a poem by Yeats.',
  },
  'to-kill-a-mockingbird': {
    text: 'A little girl’s father, a lawyer, defends a black man who’s been wrongly accused in a small Southern town.',
    who: 'Scout and Jem Finch, Atticus Finch, Boo Radley, Tom Robinson', where: 'Maycomb, Alabama, in the 1930s',
    know: ['Their friend Dill is based on Truman Capote, who lived next door to Lee as a child.', 'It was her only novel for 55 years.'],
    remember: 'Mockingbirds do nothing but sing, so it’s a sin to kill one.',
  },
  'catch-22': {
    text: 'An airman wants to be sent home as mad. But anyone who asks not to fly must be sane.',
    who: 'Yossarian, Milo Minderbinder, Major Major', where: 'An island off Italy in the Second World War',
    know: ['Heller had flown 60 missions himself.', 'It was Catch-18 until another novel came out with 18 in its name.'],
    remember: 'The catch is one you can’t get out of.',
  },
  'one-hundred-years-of-solitude': {
    text: 'Seven generations of one family in a town in the jungle, where the dead come back and it can rain for years.',
    who: 'The Buendías, Úrsula, Colonel Aureliano Buendía', where: 'Macondo, a made-up town in Colombia',
    know: ['He pawned the heater and hairdryer to post the second half to the publisher.', 'It’s the best-known novel of magical realism, and he won the Nobel prize in 1982.'],
  },
};
