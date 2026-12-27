// The novels learning page: what to say about each novel in the quiz (quizzes/novels/data.js), by its id.
//
//   text      a short summary, in our own words
//   who       the main characters
//   where     where it’s set
//   stories   [title, text], …: the stories, each under its own title
//   fits      where it comes in the wider story
//   know      facts worth knowing that the stories leave out (optional)
//   remember  a way to remember it, if there’s a good one
//
// After a change: npm run check-learn

export const NOVELS = {
  'don-quixote': {
    text: 'An old gentleman reads so many tales of knights that he decides to be one, and sets off to right wrongs on a bony horse. His squire Sancho Panza can see that the giants are windmills.',
    stories: [
      ['He thinks that windmills are giants', 'Alonso Quixano, a thin gentleman of about 50, has read so many stories about knights that his brain has dried up. He renames himself Don Quixote, puts on his great-grandfather’s armour, and chooses a farm girl to be his lady, though she doesn’t know it. Sancho Panza, a fat neighbour, goes with him on a donkey, because he has been promised an island to rule. They meet windmills that the Don takes for giants, inns that he takes for castles, and a great many sticks.'],
      ['He is beaten, and goes home', 'Ten years later Cervantes wrote a second part, after somebody else had brought out a fake one. In it people have read the first book, and play tricks on the pair for fun. At last a neighbour dressed as a knight beats Don Quixote, and makes him go home. He wakes up sane, says sorry and dies. Sancho begs him to get up and have one more adventure.'],
    ],
    fits: 'Miguel de Cervantes had lost the use of a hand in a sea battle, been a slave in Algiers for five years, and gone to prison over money. The two parts came out in 1605 and 1615. Before then, the main characters in stories were usually brave and perfect. These two are ordinary people who change as they talk to each other, and most novels since have had characters like that.',
    who: 'Don Quixote, Sancho Panza, his horse Rocinante', where: 'Spain',
    know: ['It’s often called the first modern novel.', 'Cervantes and Shakespeare died within a day or so of each other in 1616.'],
    remember: 'Quixotic, and “tilting at windmills”, both come from it.',
  },
  'robinson-crusoe': {
    text: 'A sailor is the only one to survive a shipwreck, and spends 28 years on an island, making everything he needs.',
    stories: [
      ['He lives alone on an island', 'Robinson Crusoe goes to sea against his father’s wishes. He’s captured by pirates, runs a plantation in Brazil, and is on his way to buy slaves when his ship is wrecked. He’s the only one left. He takes tools, guns and rum from the wreck. In 28 years he builds a fort, tames goats, grows corn, makes pots and keeps a diary, with a parrot to talk to.'],
      ['He rescues a man and names him Friday', 'One day Crusoe finds a man’s bare footprint in the sand, and hides for days. Cannibals come to the island to eat their prisoners. He rescues one, and names him Friday, after the day. He teaches him English and calls himself Master. In the end an English ship comes in, with a crew who have turned on their captain. He helps the captain, and sails home.'],
    ],
    fits: 'Daniel Defoe’s book came out in 1719, and is often called the first English novel. It was probably based on Alexander Selkirk, a Scottish sailor who had been alone on a Pacific island for four years. It’s a story about hard work and God, and also about a man who thinks that everything he sees is his. Gulliver’s Travels made fun of it seven years later.',
    who: 'Robinson Crusoe, Friday', where: 'An island off South America',
    know: ['Many readers took it for a true story.', 'Defoe was nearly 60, and had been a spy and a bankrupt.'],
    remember: 'A Man Friday is still a trusty helper.',
  },
  'gulliver-s-travels': {
    text: 'A ship’s surgeon is washed up among tiny people, then giants, then scientists on a flying island, and last among horses wiser than men.',
    stories: [
      ['A land of tiny people and a land of giants', 'Lemuel Gulliver wakes up on a beach, tied down by people 15 centimetres tall. In Lilliput he’s a giant, and wins a war by pulling the enemy’s ships away on strings. He puts out a fire in the palace by peeing on it, which isn’t forgiven. Next he comes to Brobdingnag, where the people are as tall as steeples, and he’s kept in a box as a pet. He tells their king proudly about England and its guns, and the king is disgusted.'],
      ['The flying island, and the wise horses', 'On the flying island of Laputa thinkers are lost in sums, and in a nearby city others try to get sunbeams out of cucumbers. The last country belongs to the Houyhnhnms, horses who never lie. Their Yahoos, filthy and greedy, turn out to be humans. Gulliver goes home, can’t stand the smell of his own family, and talks to his horses.'],
    ],
    fits: 'Jonathan Swift was a clergyman in Dublin, furious at how England treated Ireland. The book came out in 1726 without his name on it, and everybody read it, from the government to the nursery. People took out the rude and angry parts, and turned it into a children’s story. It’s still the model for attacking your own country by pretending to describe another.',
    who: 'Lemuel Gulliver', where: 'Lilliput, Brobdingnag, Laputa and beyond',
    know: ['It isn’t really for children: it’s an attack on politics and on people in general.', 'Lilliput went to war over which end of a boiled egg to break.'],
    remember: 'Yahoo is its word for the brutish humans.',
  },
  'sense-and-sensibility': {
    text: 'Two sisters lose their home and their money, and both fall in love with men who are hiding something.',
    stories: [
      ['The Dashwood sisters lose their home', 'When Mr Dashwood dies, his house goes to a son who has promised to look after his stepmother and sisters. His wife talks him out of it. So Mrs Dashwood and her girls move to a cottage in Devon. Elinor, who’s 19, keeps her feelings to herself. Marianne, who’s 16, thinks that hiding them is false. She falls down a hill, and handsome Willoughby carries her home.'],
      ['Both sisters are disappointed in love', 'Willoughby leaves without a proper goodbye, and marries for money. Marianne is so unhappy that she nearly dies. All that time Elinor has known that Edward, the man she loves, has been secretly engaged for years to somebody else, and she has told nobody. In the end that girl marries his brother, and he’s free. Marianne marries quiet Colonel Brandon, who has loved her from the start.'],
    ],
    fits: 'It was Jane Austen’s first book in print, in 1811, “By a Lady”. She was 35, and made £140 from it. She and her sister Cassandra had also lost their home, and depended on their brothers. She was laughing at the fashion for having huge feelings, but not at the feelings. Pride and Prejudice came two years later.',
    who: 'Elinor and Marianne Dashwood, Edward Ferrars, Willoughby, Colonel Brandon', where: 'Sussex, Devon and London',
    know: ['Emma Thompson won an Oscar for writing the film.'],
    remember: 'Elinor has the sense, and Marianne the sensibility, or feeling.',
  },
  'pride-and-prejudice': {
    text: 'Mr Darcy is rude about Elizabeth Bennet at a dance, and she decides to hate him. Both turn out to have been wrong.',
    stories: [
      ['Elizabeth and Mr Darcy dislike each other', 'Mr and Mrs Bennet have five daughters and no son, so when he dies a cousin will get the house. When rich Mr Bingley moves in nearby, Mrs Bennet can think of nothing else. He likes Jane, the eldest. His friend Mr Darcy says that Elizabeth isn’t handsome enough to tempt him, and she hears. Charming Mr Wickham tells her how badly Darcy has treated him.'],
      ['Elizabeth finds out that she was wrong', 'Darcy asks Elizabeth to marry him, and explains why he shouldn’t. She says that he’s the last man in the world she’d marry. He writes her a letter. Wickham is a liar, who tried to run off with Darcy’s 15-year-old sister. “Till this moment I never knew myself,” says Elizabeth. Then Wickham runs off with her silliest sister, Lydia. Darcy secretly pays him to marry her. When he asks Elizabeth again, she says yes.'],
    ],
    fits: 'Jane Austen wrote it first at about 21, as First Impressions, and a publisher turned it down without reading it. It came out in 1813. Women like the Bennets couldn’t earn, and had to marry or be poor, so the jokes have an edge. The rude man who turns out to be kind has been in love stories ever since, from Jane Eyre to Bridget Jones, which borrowed Darcy’s name.',
    who: 'Elizabeth Bennet, Mr Darcy, Jane, Mr Bingley, Mr Wickham', where: 'Hertfordshire, Kent and Derbyshire',
    know: ['It opens: “It is a truth universally acknowledged, that a single man in possession of a good fortune, must be in want of a wife.”', 'Colin Firth’s wet shirt isn’t in the book.'],
    remember: 'He’s the pride and she’s the prejudice, or the other way round.',
  },
  emma: {
    text: 'Emma Woodhouse is handsome, clever and rich, and has nothing to do but arrange other people’s marriages, badly.',
    stories: [
      ['Emma tries to arrange a marriage', 'Emma Woodhouse is 20, and lives with a father who’s scared of draughts and cake. She thinks that she arranged her governess’s marriage, and wants to do it again. She takes up Harriet Smith, a pretty girl who doesn’t know who her parents are. She makes her turn down a farmer whom she likes, and aims her at the vicar, Mr Elton. He thinks that it’s Emma he has been asked to love.'],
      ['Everything she guesses is wrong', 'Everything that Emma guesses is wrong. Frank Churchill, who flirts with her, is secretly engaged. On a picnic she makes a joke about poor, chattering Miss Bates, in front of everybody. Her neighbour Mr Knightley tells her that it was badly done. She cries all the way home. When Harriet says that she’s in love with Mr Knightley, Emma suddenly knows that nobody must marry him but herself.'],
    ],
    fits: 'It came out at the end of 1815, the last new novel that Jane Austen saw in print. She said that she was going to take a heroine whom no one but herself would much like. We see nearly everything through Emma’s eyes, mistakes and all, so we’re fooled too, and that way of writing has been used ever since. The film Clueless moved it to a school in Beverly Hills.',
    who: 'Emma, Mr Knightley, Harriet Smith', where: 'Highbury, a village in Surrey',
    know: ['The Prince Regent’s librarian had asked for the dedication, and she could hardly say no.'],
    remember: 'The only Austen novel named after its heroine.',
  },
  frankenstein: {
    text: 'A student makes a living creature out of dead bodies, is horrified, and leaves it. Lonely and hated, it takes its revenge.',
    stories: [
      ['Victor makes a living creature', 'Victor Frankenstein, a student from Geneva, finds the secret of life, and makes a man nearly two and a half metres tall from pieces of the dead. When it opens its yellow eyes he runs away. It has to learn everything by itself. It hides by a cottage, and learns to speak and read by watching the family through a crack. When it shows itself, they beat it.'],
      ['The creature takes revenge', 'The creature kills Victor’s little brother, and then finds Victor on a glacier and asks for one thing, a wife. Victor begins to make her, and tears her to pieces. “I shall be with you on your wedding night,” it says, and it is. Victor chases it to the Arctic, and dies on a ship there. The creature weeps over him, and goes off across the ice to burn itself.'],
      ['How Mary Shelley came to write it', 'Mary Shelley was 18. In the summer of 1816 she was at Lake Geneva with the poets Percy Shelley, whom she later married, and Lord Byron. It rained for days, and Byron said that they should each write a ghost story. She couldn’t think of one, until she had a waking dream of a pale student kneeling beside the thing he’d made.'],
    ],
    fits: 'It came out in 1818 without her name, and people thought that Percy had written it. Scientists had been making dead frogs twitch with electricity. It’s often called the first science fiction novel, and it asks what we still ask: if you can make something, what do you owe it? The film of 1931 gave the creature a flat head and bolts, and took away its long speeches.',
    who: 'Victor Frankenstein, the creature, Captain Walton', where: 'Geneva, Ingolstadt and the Arctic',
    know: ['The summer of 1816, when she began it, was dark and cold because a volcano had erupted in Indonesia.'],
  },
  'the-hunchback-of-notre-dame': {
    text: 'A deaf, bent bell-ringer in the great cathedral of Paris tries to save a dancer from the priest who is obsessed with her.',
    stories: [
      ['Quasimodo, the bell-ringer', 'Quasimodo was left at the cathedral as a small child because of how he looked. Claude Frollo, a priest, brought him up, and the bells made him deaf. Now Frollo is obsessed with Esmeralda, a dancer of 16, and tries to kidnap her with Quasimodo’s help. Quasimodo is caught, and whipped in public. When he cries out for water only Esmeralda brings him any.'],
      ['He tries to save Esmeralda', 'Esmeralda loves Phoebus, a handsome captain who doesn’t care about her. Frollo stabs him, and she’s blamed. As she’s about to be hanged, Quasimodo swings down on a rope and carries her into the church, where the law can’t touch her. It doesn’t last. Frollo gives her a choice between himself and the gallows, and she’s hanged. Quasimodo pushes him off the tower. Years later two skeletons are found in a grave, one with its arms round the other.'],
    ],
    fits: 'Victor Hugo wrote it in 1830, in a few months, shut up in his room with a bottle of ink and a big grey shawl. His real heroine is the building. Paris had stopped caring for its medieval churches, and was knocking them down. The book made people love them, and Notre-Dame got a new spire in the repairs that followed. That was the spire that fell in the fire of 2019. Thirty years later Hugo finished his other famous novel, Les Misérables.',
    who: 'Quasimodo, Esmeralda, Claude Frollo', where: 'Paris in 1482',
  },
  'oliver-twist': {
    text: 'An orphan from the workhouse runs away to London, where a gang teaches him to pick pockets.',
    stories: [
      ['Oliver asks for more food', 'Oliver Twist’s mother dies in a workhouse on the night that he’s born. At nine he’s picked to ask for more gruel. The board is horrified, and offers five pounds to anyone who’ll take him away. He’s sent to an undertaker, runs off to London, and meets Jack Dawkins, the Artful Dodger, who knows an old gentleman who’ll give him a bed for nothing.'],
      ['He falls in with a gang of thieves', 'Fagin teaches boys to pick pockets, as a game. On his first day out Oliver is caught, and then taken in by the man who was robbed, kind Mr Brownlow. The gang get him back. Nancy, who’s one of them, can’t bear it, and goes for help. Her lover, Bill Sikes, beats her to death. He runs from the crowd, slips on a roof, and hangs himself by accident. Oliver turns out to have a family.'],
    ],
    fits: 'Charles Dickens was 25, and it came out in monthly parts from 1837. A new law had just sent the poor to workhouses that were made as nasty as possible. At 12 he’d worked in a factory while his father was in prison for debt, and one of the boys who was kind to him there was called Bob Fagin. He calls Fagin “the Jew” hundreds of times. After a Jewish woman wrote to complain, he cut many of them, and later made up a good Jewish character, Riah.',
    who: 'Oliver, Fagin, the Artful Dodger, Bill Sikes, Nancy', where: 'London',
    know: ['“Please, sir, I want some more” got him sold to an undertaker.', 'Queen Victoria read it, and found it very interesting.'],
  },
  'a-christmas-carol': {
    text: 'A miser is shown his past, his present and his future by three ghosts in one night, and wakes up a different man.',
    stories: [
      ['Scrooge is visited by a ghost', 'Ebenezer Scrooge thinks that Christmas is humbug. He pays his clerk, Bob Cratchit, as little as he can, and tells people collecting for the poor that there are prisons. That night his partner, Jacob Marley, who’s been dead for seven years, comes through the door dragging a chain of cash boxes. Three more spirits will come, he says.'],
      ['Three spirits change his mind', 'The first spirit shows Scrooge himself as a lonely boy, and the girl who left him because he loved money more. The second takes him to the Cratchits’ dinner, where Tiny Tim, who’s lame, says: “God bless us, every one!” The third, in black, doesn’t speak. It points at an empty chair, and at a gravestone with Scrooge’s name on it. He wakes up on Christmas morning, light as a feather, and sends the Cratchits a prize turkey.'],
    ],
    fits: 'Charles Dickens had been to see a school for very poor children in 1843, and meant to write a pamphlet. He decided that a story would hit much harder. He walked for miles through London at night as he made it up, laughing and crying. It was out by 19 December. Christmas was changing in the new industrial towns. This helped to make it about family, food and being kind to people with less.',
    who: 'Ebenezer Scrooge, Bob Cratchit, Tiny Tim, Jacob Marley', where: 'London on Christmas Eve',
    know: ['Dickens wrote it in six weeks, and it sold out in days.'],
    remember: 'Bah! Humbug!',
  },
  'the-count-of-monte-cristo': {
    text: 'A young sailor is locked up for years for something he didn’t do. He escapes, finds a treasure, and gets even with the men who put him there.',
    stories: [
      ['Dantès is locked up for 14 years', 'Edmond Dantès is 19, about to be made captain and about to be married. Men who envy him write a letter to say that he’s helping Napoleon, and a lawyer with a secret of his own locks him up. He’s in a dungeon on an island for 14 years. The old priest in the next cell digs his way through to him, teaches him everything, and tells him about a treasure. When the priest dies, Dantès sews himself into the sack, and is thrown into the sea.'],
      ['He takes revenge', 'Years later a count nobody knows, as pale as a vampire and as rich as a king, arrives in Paris. The men are now a banker, a general and a judge. He makes friends with each, and lets their own crimes ruin them. But a child dies too, and he starts to wonder whether he has the right. “Wait and hope” are the last words that he leaves.'],
    ],
    fits: 'Alexandre Dumas published it in parts from 1844, just after The Three Musketeers, with a helper, Auguste Maquet, who planned a lot of the plot. The idea came from a police file about a real shoemaker. Dumas’s grandmother was an enslaved woman in Haiti, and his father, a general, had been left in a dungeon himself. Dumas made a fortune, built a castle called Monte Cristo, and spent it all.',
    who: 'Edmond Dantès, Mercédès, the Abbé Faria', where: 'Marseille, the Château d’If and Paris',
    know: ['It came out in a newspaper over a year and a half.', 'Cuban workers had it read to them as they rolled cigars, which is how the brand got its name.'],
  },
  'jane-eyre': {
    text: 'A poor, plain orphan becomes a governess, and falls in love with the master of a house where someone laughs in the attic.',
    stories: [
      ['Jane becomes a governess', 'Jane Eyre is an orphan whose aunt hates her. She’s sent to Lowood, a school where the porridge is burned and girls die of typhus. At 18 she goes as a governess to Thornfield Hall, and works for Mr Rochester, who is ugly, moody and clever. At night there’s a strange laugh. Somebody sets fire to his bed, and she puts it out.'],
      ['Mr Rochester’s secret', 'At the wedding a man stands up and says that Rochester has a wife already. Bertha, from Jamaica, is mad, he says, and shut up on the third floor. He begs Jane to live with him all the same. “I care for myself,” she says, and goes, with nothing. She nearly starves. A clergyman, St John, wants to marry her and take her to India. Then she hears Rochester’s voice calling, miles away. Bertha has burned the house down and died, and he’s blind. Jane marries him.'],
    ],
    fits: 'Charlotte Brontë was a clergyman’s daughter in Yorkshire. Two of her sisters had died after going to a school like Lowood. Her first novel was turned down everywhere. This one came out in October 1847, and it was a sensation. A plain heroine, telling her own story and saying that she was any man’s equal, was something new. Two months later came Wuthering Heights, by her sister Emily.',
    who: 'Jane, Mr Rochester, Bertha Mason, St John Rivers', where: 'Lowood School and Thornfield Hall',
    know: ['It came out under the name of Currer Bell, and people argued about whether that was a man.', 'Jean Rhys told the story of the woman in the attic in Wide Sargasso Sea.'],
    remember: '“Reader, I married him.”',
  },
  'wuthering-heights': {
    text: 'A boy found in the street grows up with Catherine on the moors. When she marries someone else, he sets out to ruin both families.',
    stories: [
      ['Heathcliff and Catherine grow up together', 'Mr Earnshaw comes home from Liverpool with a dirty, dark-skinned boy under his coat. His son Hindley hates the boy, and his daughter Catherine runs wild with him over the moors. When the father dies, Hindley makes Heathcliff a servant. Catherine says that it would degrade her to marry him. He hears that and goes. He doesn’t hear what comes next: “I am Heathcliff!”'],
      ['Heathcliff’s revenge', 'Heathcliff comes back rich. Catherine has married gentle Edgar Linton. She dies having a baby. Heathcliff begs her ghost to haunt him. He gets Hindley’s house by gambling, marries Edgar’s sister and is cruel to her, and brings up Hindley’s son like an animal. He wants everything that the two families have. Eighteen years later their children fall in love in spite of him, and he stops eating, and dies with the window open.'],
    ],
    fits: 'Emily Brontë hardly ever left home, and loved the moors, her dogs and being alone. It came out in December 1847 under the name Ellis Bell. People were shocked: there’s hardly anybody to like, and nobody says what’s right. She caught a cold at her brother’s funeral, refused to see a doctor for weeks, and died a year later. It’s told by a housekeeper, Nelly, who may not be fair. In films it’s a great love story, but they usually leave out the second half.',
    who: 'Heathcliff, Catherine Earnshaw, Edgar Linton, Nelly Dean', where: 'The Yorkshire moors',
    know: ['Kate Bush wrote her song about it at 18, and shares Emily’s birthday.'],
    remember: 'Wuthering is a Yorkshire word for a roaring wind.',
  },
  'vanity-fair': {
    text: 'Two girls leave school. One is sweet and dull, and the other, Becky Sharp, has no money and no scruples.',
    stories: [
      ['Becky Sharp looks for a rich husband', 'Becky Sharp leaves school by throwing its dictionary out of the coach window. She’s poor, funny, and has only her wits. She tries for her friend Amelia’s fat brother, Jos, and then secretly marries Rawdon Crawley, a cavalry officer. Then his old father asks to marry her as well, and she cries, because she has missed being a lady.'],
      ['What happens after the Battle of Waterloo', 'At the ball before Waterloo Becky flirts with Amelia’s husband, George, who’s killed in the battle. She and Rawdon live well in London for years on nothing a year, by not paying anyone. He comes home and finds her with Lord Steyne, in diamonds. Meanwhile Amelia cries over George’s picture, and doesn’t see that clumsy Dobbin has loved her for years. At last Becky shows her a letter that George wrote.'],
    ],
    fits: 'William Makepeace Thackeray brought it out in monthly parts from 1847, the same year as Jane Eyre and Wuthering Heights. Charlotte Brontë admired him so much that she dedicated the second edition of hers to him. It’s one of the first novels to show how a war looks to those who stay behind. He leaves it open whether Becky is a murderer. She thinks that she could be a good woman if she had five thousand a year.',
    who: 'Becky Sharp, Amelia Sedley, Captain Dobbin', where: 'London, Brighton and Brussels, about the time of Waterloo',
    know: ['Thackeray drew the pictures himself.', 'The name comes from a fair in The Pilgrim’s Progress.'],
    remember: 'A novel without a hero, he called it.',
  },
  'david-copperfield': {
    text: 'A boy with a cruel stepfather is sent to work in a factory, runs away to his aunt, and becomes a writer.',
    stories: [
      ['A hard childhood', 'David Copperfield’s father is dead before he’s born. His mother marries Mr Murdstone, who beats him. David bites him, and is sent away to school, and then, at ten, to work in a London warehouse full of bottles. He lodges with Mr Micawber, who’s always in debt and always sure that something will turn up. He runs away and walks to Dover, to an aunt, Betsey Trotwood, who chases donkeys off her lawn. She takes him in.'],
      ['He grows up and becomes a writer', 'David becomes a writer and marries Dora, who’s lovely and can’t keep house. She dies young. His school hero, Steerforth, runs away with a fisherman’s girl, Little Em’ly, and drowns in a storm. Uriah Heep, a clerk who keeps saying how humble he is, is stealing from his master, and it’s Micawber who catches him. In the end David sees that he has always loved Agnes.'],
    ],
    fits: 'Charles Dickens wrote it in 1849 and 1850, halfway through his career. It’s the first of his novels told by “I”. He’d begun a true story of his life, and couldn’t go on with it, so he put it in here, warehouse and all. Micawber is partly his father, who went to prison for debt. The early books are mostly funny, and the later ones, from Bleak House on, are darker.',
    who: 'David, Betsey Trotwood, Mr Micawber, Uriah Heep, Peggotty', where: 'Suffolk, London, Dover and Canterbury',
    know: ['He called it his favourite child.'],
    remember: 'David Copperfield has his author’s initials, back to front.',
  },
  'moby-dick': {
    text: 'A captain who lost his leg to a white whale chases it round the world, and doesn’t care who dies for it.',
    stories: [
      ['Ishmael joins a whaling ship', 'Ishmael, who goes to sea whenever he feels like knocking people’s hats off, shares a bed at an inn with Queequeg, a tattooed harpooner, and they become close friends. They sign on for a whaling trip. After some days at sea Captain Ahab comes on deck, on a leg made of whalebone. He nails a gold coin to the mast, for the first man who sees the white whale that bit off his leg.'],
      ['Captain Ahab hunts the white whale', 'Starbuck, the mate, says that it’s mad to take revenge on a dumb animal. Ahab won’t stop for anything, not even to help another captain look for his lost son. In between we hear all about whales, how to boil them, and the colour white. After three days’ chase the rope catches Ahab by the neck, and the whale sinks the ship. Ishmael floats away on Queequeg’s coffin.'],
    ],
    fits: 'Herman Melville had been on a whaler, and had lived among people in the Pacific who were said to be cannibals. His early adventure stories sold well. This one, in 1851, sold about 3,000 copies in his life. He worked in a customs office for 19 years. In the 1920s people read it again and called it the great American novel. Ahab is what we call anybody now who’ll wreck everything for one idea.',
    who: 'Ishmael, Captain Ahab, Queequeg, Starbuck', where: 'The whaling ship Pequod',
    know: ['It sold badly, and hardly anyone noticed when Melville died.', 'It’s based partly on a real ship, the Essex, which was sunk by a whale.'],
    remember: '“Call me Ishmael.”',
  },
  'bleak-house': {
    text: 'A lawsuit over a will has gone on for so long that nobody understands it. It eats up everyone who hopes to win.',
    stories: [
      ['A court case that never ends', 'It opens in fog, and the thickest is round the Court of Chancery. A case about a will has been going on for generations. Esther Summerson, who has been told all her life that it’d have been better if she hadn’t been born, goes to live with kind Mr Jarndyce and his two young cousins. One, Richard, begins to hope that the case will make him rich, and it eats him alive.'],
      ['Lady Dedlock’s secret', 'Lady Dedlock is bored, proud and beautiful. She sees some handwriting that she knows. It belongs to the man she once loved, and he has just died of opium. The family’s lawyer, Tulkinghorn, starts to dig. Esther is her daughter. Tulkinghorn is shot. Inspector Bucket goes after Lady Dedlock through the snow, and they find her at the gate of a paupers’ graveyard. The case ends as well, because the lawyers have spent all the money.'],
    ],
    fits: 'Charles Dickens published it in parts in 1852 and 1853. He’d been a clerk and a court reporter, and hated the law’s delays, which were being reformed. Half is told by Esther and half by a cold voice in the present tense, which was very daring. When Jo, the boy who sweeps the crossing, dies, Dickens turns to the queen and the gentlemen and says: “And dying thus around us every day.” Many people think it’s his best.',
    who: 'Esther Summerson, Lady Dedlock, Mr Tulkinghorn, Inspector Bucket', where: 'London, in the fog, and Lincolnshire',
    know: ['One man in it bursts into flames by himself.', 'Inspector Bucket was one of the first detectives in English fiction.'],
    remember: 'Jarndyce and Jarndyce is the case.',
  },
  'madame-bovary': {
    text: 'A doctor’s wife in a dull little town wants life to be like a novel. She has affairs, and buys things she can’t pay for.',
    stories: [
      ['Emma is bored with her marriage', 'Emma has grown up on a farm, and at a convent she read love stories in secret. She marries Charles Bovary, a kind, dull country doctor. They go to one ball at a grand house, and she never gets over it. She has a daughter, and had wanted a son. She’s bored. Rodolphe, who has a bit of land and plenty of practice, sees how bored she is. He leaves her with a letter that he has sprinkled with water, for tears.'],
      ['She gets into debt', 'Then there’s Léon, a clerk, and they drive round Rouen for hours in a cab with the blinds down. A shopkeeper keeps lending Emma money for curtains and scarves. One day it all has to be paid. She goes to everyone, and nobody helps. She takes arsenic. It isn’t romantic at all. Charles finds the letters, and says that it was the fault of fate. It’s the only grand thing that he ever says.'],
    ],
    fits: 'Gustave Flaubert spent five years on it, looking for the exact word, and shouting the sentences out loud. In 1857 he was tried for insulting public morals. He got off, and it sold and sold. He’d never told readers what to think of Emma, and that was the crime. It’s one of the starts of modern realistic fiction, and Anna Karenina, 20 years later, has something of her.',
    who: 'Emma Bovary, Charles, Rodolphe, Léon', where: 'Normandy',
    know: ['Flaubert was taken to court for it, and got off.', 'He could spend days on one page.'],
  },
  'a-tale-of-two-cities': {
    text: 'A French aristocrat who has given up his title goes back to Paris in the Revolution, and one man can save him from the guillotine.',
    stories: [
      ['Two men love the same woman', 'Dr Manette has been in the Bastille for 18 years for knowing too much about a nobleman’s crimes. His daughter Lucie brings him to London. Two men there look alike. Charles Darnay is a Frenchman who’s ashamed of his cruel, noble family. Sydney Carton is a clever lawyer who drinks. Both love Lucie. She marries Darnay, and Carton tells her that he’d give his life to keep someone she loves beside her.'],
      ['Sydney Carton gives his life', 'In 1789 the Bastille falls. Madame Defarge has been knitting a list of everyone who must die, because Darnay’s family destroyed hers. He goes back to save a servant, and is condemned. On the last night Carton drugs him, changes clothes with him, and has him carried out. Carton goes to the guillotine himself, holding the hand of a frightened little seamstress. “It is a far, far better thing that I do, than I have ever done.”'],
    ],
    fits: 'Charles Dickens published it in 1859, and it’s one of only two of his novels set far in the past. The other, Barnaby Rudge, is about riots. He got his facts from Thomas Carlyle’s history. He was afraid that if Britain went on treating the poor badly it would get a revolution as well. He’d just left his wife, and there’s hardly a joke in it. Great Expectations came next.',
    who: 'Sydney Carton, Charles Darnay, Lucie Manette, Madame Defarge', where: 'London and Paris',
    know: ['Madame Defarge knits the names of those who are to die.'],
    remember: '“It was the best of times, it was the worst of times.”',
  },
  'great-expectations': {
    text: 'A blacksmith’s boy comes into money, and thinks that he knows who sent it.',
    stories: [
      ['Pip helps a convict', 'Pip is an orphan, brought up by his bad-tempered sister and her husband, Joe, a blacksmith and the kindest man in the book. In a graveyard on Christmas Eve a convict grabs him, and he steals a pie for him. Later he’s sent to play at the house of Miss Havisham, who stopped the clocks on the day that she was jilted. She has brought up a girl, Estella, to break men’s hearts, and Pip’s is the first.'],
      ['A stranger gives him money', 'A lawyer tells Pip that somebody has left him money, and won’t say who. He goes to London, learns to dress, gets into debt, and is ashamed of Joe. He’s sure that it’s Miss Havisham, and that she means him to have Estella. One wet night a rough old man comes up the stairs. It’s Magwitch, the convict, who has made a fortune in Australia, and spent it on the boy who was kind to him. If he’s caught he’ll hang.'],
    ],
    fits: 'Charles Dickens wrote it in 1860 and 1861, because his weekly magazine was losing readers. Pip, like David Copperfield, tells his own story, but he’s much harder on himself. It’s about how money and class get between people. Dickens grew up near those marshes, with their prison ships. At first Pip and Estella were to part for ever, and a friend, the novelist Edward Bulwer-Lytton, begged him to give people some hope.',
    who: 'Pip, Estella, Miss Havisham, Magwitch, Joe Gargery', where: 'The marshes of Kent, and London',
    know: ['Miss Havisham has worn her wedding dress ever since she was jilted, and the cake is still on the table.'],
  },
  'les-miserables': {
    text: 'A man who did 19 years for stealing bread becomes a good one, hunted by a policeman who can’t believe it.',
    stories: [
      ['A bishop helps Jean Valjean', 'Jean Valjean stole a loaf for his sister’s children, and with his escapes got 19 years. When he’s let out, nobody will have him but a bishop, and he steals the bishop’s silver. The police bring him back. The bishop says that it was a present, and gives him two candlesticks as well. Valjean changes his name, and becomes a factory owner and a mayor. Fantine, who’s sacked from his factory, sells her hair, her teeth and herself to keep her little girl, Cosette.'],
      ['Inspector Javert hunts him', 'Inspector Javert, who was born in a prison, believes that a thief is always a thief. Valjean gives himself up to save another man, escapes, and brings up Cosette in hiding. In 1832 students build a barricade in Paris. Javert is caught there as a spy, and Valjean lets him go. He carries Marius, whom Cosette loves, through the sewers. Javert can’t live in a world where a convict is a good man, and drowns himself in the Seine.'],
    ],
    fits: 'Victor Hugo worked on it, on and off, for 17 years. By 1862 he was living on Guernsey, because he’d called Napoleon III a traitor. It’s enormous, with whole chapters on Waterloo and drains, and people love it all the same. He wanted to show what being poor does to people, and how the law makes it worse. The musical made its story known everywhere.',
    who: 'Jean Valjean, Javert, Fantine, Cosette, Marius', where: 'France, from 1815 to the Paris rising of 1832',
    know: ['It isn’t about the French Revolution of 1789.', 'One sentence in it is over 800 words long.'],
    remember: 'The musical opened in Paris in 1980, and in London in 1985.',
  },
  'alice-s-adventures-in-wonderland': {
    text: 'A girl follows a rabbit down a hole to a place where nothing makes sense and everyone’s rude.',
    stories: [
      ['Alice follows a rabbit down a hole', 'Alice, who’s seven, sees a White Rabbit take a watch out of its waistcoat, and follows it. She falls for a long time. She drinks from a bottle and shrinks, eats a cake and grows, and swims in her own tears. A caterpillar smoking a pipe asks who she is, and she isn’t sure. The Cheshire Cat tells her that everyone there is mad, and fades away until there’s only its grin.'],
      ['The tea party, and the Queen of Hearts', 'At the Mad Hatter’s tea party it’s always six o’clock, and there’s a riddle with no answer. The Queen of Hearts plays croquet with flamingos, and wants everybody’s head off. At a trial about some stolen tarts Alice grows and grows. “You’re nothing but a pack of cards!” she says, and they all fly up at her. She wakes up beside her sister.'],
    ],
    fits: 'Charles Dodgson, a shy Oxford mathematician with a stammer, made it up in July 1862, while rowing with Alice Liddell, who was ten, and her two sisters. She asked him to write it down. It came out in 1865 with John Tenniel’s drawings, under the name of Lewis Carroll. Children’s books had mostly been there to teach you to be good. This one makes fun of lessons, and Alice is the only sensible person in it. Through the Looking-Glass, with Tweedledum and the Jabberwock, came in 1871.',
    who: 'Alice, the White Rabbit, the Mad Hatter, the Cheshire Cat, the Queen of Hearts', where: 'Wonderland',
  },
  'crime-and-punishment': {
    text: 'A poor student kills an old moneylender to prove that he’s above the law, and falls to pieces.',
    stories: [
      ['Raskolnikov kills two women', 'Raskolnikov is a student in St Petersburg, too poor to study. He has an idea that great men, like Napoleon, may step over the law. An old woman who lends money does nobody any good. He goes up and kills her with an axe. Then her gentle sister walks in, and he kills her as well. He hides the money under a stone and never uses it.'],
      ['Guilt makes him confess', 'It begins at once. Raskolnikov is ill, faints in the police station, and gives his last coins away. Porfiry, the detective, has no proof, and just chats to him. Sonya, who works as a prostitute to feed her family, reads to him about Lazarus coming back from the dead. He tells her what he did. She says that he must kiss the ground and confess. He gets eight years in Siberia, and she goes with him.'],
    ],
    fits: 'Fyodor Dostoevsky had been arrested in 1849 for reading banned books. He was stood before a firing squad, and pardoned at the last minute, and spent four years in a prison camp among murderers. He gambled, and was epileptic. The book came out in a magazine in 1866. We know who did it from the start, and the mystery is why. He was looking inside minds before psychology had really begun.',
    who: 'Raskolnikov, Sonya, Porfiry', where: 'St Petersburg',
    know: ['He was writing another novel, The Gambler, in 26 days, to pay his debts.'],
  },
  'little-women': {
    text: 'Four sisters grow up without much money while their father is away at the American Civil War.',
    stories: [
      ['Four sisters during the Civil War', 'It’s Christmas in the American Civil War, and Mr March is away with the army. Meg is pretty and would like nice things. Jo is a tomboy with a temper who writes stories in the attic. Beth is shy, and plays the piano. Amy is the youngest and worries about her nose. Laurie, a rich, lonely boy, lives next door. Jo sells her hair to help when their father is ill. Beth catches scarlet fever from a poor family she’s helping.'],
      ['What becomes of the sisters', 'Three years on Meg gets married. Laurie asks Jo to marry him, and she says no. She goes to New York to write, and meets an untidy German professor. Beth has never got strong again, and she dies. Amy and Laurie meet in Europe, and get married. In the end Jo marries her professor, and they start a school for boys.'],
    ],
    fits: 'Louisa May Alcott had been a nurse in that war, and had been ill ever since. Her father was a thinker who earned very little, and she kept the family with her pen. A publisher asked for a book for girls in 1868. She wrote about her own sisters, and she’s Jo. Fans sent letters asking whom the girls would marry, and she wrote that she wouldn’t marry Jo to Laurie to please anyone. It was one of the first books for girls about real ones.',
    who: 'Meg, Jo, Beth and Amy March, Laurie', where: 'Massachusetts',
    know: ['She wanted Jo to stay single, but her readers wouldn’t have it.'],
    remember: 'Oldest to youngest: Meg, Jo, Beth, Amy.',
  },
  'war-and-peace': {
    text: 'Five Russian families live through Napoleon’s wars, up to the burning of Moscow.',
    stories: [
      ['Pierre, Andrei and Natasha', 'In 1805 Russians at a party are talking, in French, about Napoleon. Pierre, fat, kind and clumsy, is about to inherit a fortune and marry the wrong woman. His friend Prince Andrei is bored by his wife, and wants glory. He’s wounded at Austerlitz, looks up at the sky, and sees that none of it matters. Natasha Rostova is 13, and can’t sit still. Later she and Andrei get engaged. He makes her wait a year, and she nearly runs off with somebody else.'],
      ['Napoleon invades Russia in 1812', 'Napoleon invades. Pierre wanders round the battle of Borodino in a white hat. Moscow burns. Natasha’s family empty their carts of furniture and take wounded soldiers, and one of them is Andrei. She nurses him until he dies. Pierre is taken prisoner, and learns how to be happy from a peasant called Karataev. The French go home through the snow, and die. Pierre marries Natasha.'],
    ],
    fits: 'Leo Tolstoy, who was a count, had been a soldier in the Crimea. He wrote it in the 1860s, and his wife, Sophia, copied it out by hand again and again. He wanted to show that history isn’t made by great men like Napoleon, but by millions of small choices. He says so at length, and many people skip that part. He said himself that it wasn’t a novel. Anna Karenina, he thought, was his first.',
    who: 'Pierre Bezukhov, Natasha Rostova, Prince Andrei', where: 'Russia, from 1805 to 1820',
    know: ['It has over 500 characters, and about 580,000 words.'],
  },
  'twenty-thousand-leagues-under-the-seas': {
    text: 'A scientist hunting a sea monster finds that it’s a submarine, and is taken aboard by its strange captain.',
    stories: [
      ['The sea monster is a submarine', 'In 1866 ships keep meeting something huge that glows. Professor Aronnax, an expert on the sea, goes to hunt it on an American warship, with his servant Conseil and Ned Land, a harpooner. They end up in the water, and climb on to its back. It’s made of metal. It’s the Nautilus, a submarine that runs on electricity, with a library, an organ and an art gallery. Its captain calls himself Nemo, and they can never leave.'],
      ['What they see under the sea', 'They walk through forests on the sea bed, see the ruins of Atlantis, are stuck under the ice near the South Pole, and fight giant squid with axes. Nemo has turned his back on the human race, but gives gold to people who are fighting for their freedom. Then he sinks a warship with all its crew, and Aronnax sees him kneel and cry before a picture of a woman and two children. The three get away as the Nautilus is pulled into a whirlpool.'],
    ],
    fits: 'Jules Verne’s book came out in 1869 and 1870. Submarines existed, but were small and tended to drown people. He read all the science that he could get, and pushed it one step further, and so helped to invent a kind of story. He’d wanted Nemo to be a Pole whose family had been killed by the Russians, and his publisher was afraid of losing Russian readers. In a later book, The Mysterious Island, he’s an Indian prince who’d fought the British.',
    who: 'Captain Nemo, Professor Aronnax, Ned Land', where: 'The submarine Nautilus',
    know: ['The 20,000 leagues are how far they go, not how deep.', 'The first submarine to reach the North Pole was named Nautilus too.'],
    remember: 'Nemo is Latin for nobody.',
  },
  middlemarch: {
    text: 'A clever young woman marries a dry old scholar, and a clever young doctor marries a pretty face. Neither works out.',
    stories: [
      ['Dorothea marries the wrong man', 'Dorothea Brooke is 19, well off, and wants to do some great good in the world. She thinks that she can help Mr Casaubon, a dry clergyman well over 40, to finish his life’s work, The Key to All Mythologies. On her honeymoon in Rome she begins to see that it’ll never be finished. He’s jealous of his young cousin, Will Ladislaw. When he dies, his will says that she’ll lose his money if she marries Will.'],
      ['Dr Lydgate gets into debt', 'Tertius Lydgate, a new doctor with modern ideas, plans to do good work for Middlemarch and great work for the world. He marries Rosamond, the mayor’s pretty daughter, who wants fine furniture. They get into debt. He borrows from Bulstrode, a banker who’s very religious and has a nasty secret, and when it comes out Lydgate is ruined too. Dorothea is the one person who believes him. In the end she gives up the money for Will.'],
    ],
    fits: 'Mary Ann Evans used a man’s name, George Eliot, so as to be taken seriously. She also lived with a married man, and her own brother didn’t speak to her for over 20 years. It came out in 1871 and 1872, but is set 40 years before, when railways were coming and more men were getting the vote. It ends by saying that the world is better partly because of people “who lived faithfully a hidden life, and rest in unvisited tombs”. It’s often voted the best British novel.',
    who: 'Dorothea Brooke, Mr Casaubon, Tertius Lydgate, Will Ladislaw', where: 'A town in the Midlands about 1830',
    know: ['Virginia Woolf called it one of the few English novels written for grown-up people.'],
    remember: 'It’s probably based on Coventry.',
  },
  'around-the-world-in-eighty-days': {
    text: 'A man who lives by the clock bets his club that he can go round the world in 80 days, with a detective after him.',
    stories: [
      ['Phileas Fogg makes a bet', 'Phileas Fogg is so exact that he has sacked a servant for bringing water two degrees too cold. On 2 October 1872 he bets £20,000 at the Reform Club that he can go round the world in 80 days, and leaves that night with his new servant, Passepartout. A detective called Fix thinks that he has robbed the Bank of England, and follows him everywhere, waiting for a warrant.'],
      ['The journey round the world', 'In India the railway stops halfway, and Fogg buys an elephant. They save Aouda, a young widow who’s about to be burned with her husband’s body. Passepartout is drugged in Hong Kong. In America there’s an attack on a train, and a sledge with sails. Fogg burns his own ship’s woodwork for fuel. Fix arrests him in Liverpool, and he gets to London five minutes late. But they went east and gained a day. He walks into the club with seconds to go.'],
    ],
    fits: 'Jules Verne wrote it as a newspaper serial in 1872, and people are said to have bet on it. The Suez Canal, the railway across America and one across India had all opened in the last three years, so it could just be done. It isn’t really science fiction like Twenty Thousand Leagues, but is about how small the world was getting. In 1988 Michael Palin did it for television, without flying, and only just made it.',
    who: 'Phileas Fogg, Passepartout, Inspector Fix, Aouda', where: 'London, Suez, Bombay, Hong Kong, San Francisco, New York',
    know: ['A reporter, Nellie Bly, did it in 72 days in 1889, and met Verne on the way.', 'There’s no balloon: that’s from the film.'],
    remember: 'Passepartout is French for goes everywhere.',
  },
  'anna-karenina': {
    text: 'A married woman in high society leaves everything for a cavalry officer, and society shuts its doors on her.',
    stories: [
      ['Anna leaves her husband', 'Anna comes to Moscow to save her brother’s marriage, and meets Count Vronsky at the station, just as a railwayman is crushed by a train. She has a son she adores, and a husband, Karenin, whose ears have begun to annoy her. She and Vronsky become lovers. At a horse race he falls, and she cries out, and then she tells her husband. She has Vronsky’s child and goes away with him. She loses her son, and is insulted when she goes to the opera.'],
      ['Levin and Kitty, and how it ends for Anna', 'At the same time Levin, a landowner who hates cities, asks Kitty to marry him. She says no, because of Vronsky, and he goes home and mows hay with the peasants until he’s happy. They get another chance, and write to each other in chalk on a card table. They marry, row, have a son, and he’s still looking for something to live for. As he’s about to find it, Anna, sure that Vronsky no longer loves her, throws herself under a train.'],
    ],
    fits: 'Leo Tolstoy published it in parts from 1875 to 1877. A neighbour’s girlfriend had thrown herself under a train, and he had gone to see the body. He began by disliking Anna, and ended up understanding her better than anyone. Levin is very like himself, chalk and all. War and Peace is about a nation, and this is about families. Soon afterwards he turned away from novels to look for God. Dostoevsky called it perfect as a work of art.',
    who: 'Anna, Count Vronsky, Karenin, Levin, Kitty', where: 'Moscow, St Petersburg and the country',
    remember: '“All happy families are alike; each unhappy family is unhappy in its own way.”',
  },
  'treasure-island': {
    text: 'A boy finds a map in a dead man’s chest, and goes to sea with a crew that turns out to be pirates.',
    stories: [
      ['Jim finds a treasure map', 'An old sailor, Billy Bones, stays at the Admiral Benbow inn, and pays young Jim Hawkins to look out for a man with one leg. Blind Pew comes tapping up the road with the black spot, which is a threat. In Bones’s chest Jim finds a map. The squire and the doctor hire a ship, the Hispaniola, and a jolly one-legged cook, Long John Silver, helps to choose the crew.'],
      ['Long John Silver’s pirates turn on them', 'Jim climbs into a barrel to get an apple, and hears Silver planning to murder them all. On the island they fight from behind a fence. Jim meets Ben Gunn, who was left there three years ago and dreams of cheese. He steals the ship back on his own, and shoots a man. When the pirates dig, there’s nothing there. Ben Gunn had moved it. Silver, who keeps changing sides, slips away with a bag of coins.'],
    ],
    fits: 'Robert Louis Stevenson was a sickly Scot, on holiday in the rain at Braemar in 1881, when he and his stepson Lloyd drew a map. His father helped him with what was in the chest. It came out as a book in 1883, and it made his name. He based Silver partly on a friend, W. E. Henley, a big, loud poet who had lost a leg. Boys had been given adventure stories with a moral. In this one the villain is the best company in the book.',
    who: 'Jim Hawkins, Long John Silver, Billy Bones, Ben Gunn', where: 'The Admiral Benbow inn, and the island',
    know: ['Maps with an X, wooden legs and parrots all come from here.'],
  },
  'adventures-of-huckleberry-finn': {
    text: 'A boy running from his father, and Jim, running from slavery, go down the Mississippi on a raft.',
    stories: [
      ['Huck and Jim escape on a raft', 'Huck Finn’s father drinks, and locks him in a cabin. Huck fakes his own murder and goes. On an island he finds Jim, who has run away because he was about to be sold. They float down the Mississippi at night on a raft. But the river flows south, deeper into slave country. In a fog they miss the turning for the free states.'],
      ['Huck decides to help Jim, not his owner', 'Two crooks who say that they’re a duke and a king join them, and sell Jim for 40 dollars. Huck has always been taught that helping a slave is stealing, and that he’ll go to hell for it. He writes to tell Jim’s owner where he is. He thinks of Jim’s kindness on the raft, and tears it up. Then Tom Sawyer arrives and turns the rescue into a silly game, though he has known all along that Jim has already been freed.'],
    ],
    fits: 'Mark Twain, whose real name was Samuel Clemens, had grown up by that river in a family with slaves, and had been a pilot on it. The book came out in 1884, about 20 years after slavery had ended, when Black Americans were losing their rights again. Some libraries banned it at first because Huck was a bad example. Later it was because of the N-word, which it uses over 200 times. People still argue about how to teach it, and about that ending.',
    who: 'Huck, Jim, Tom Sawyer, the Duke and the King', where: 'The Mississippi',
    know: ['Ernest Hemingway said that all modern American literature comes from it.', 'It’s told in Huck’s own way of talking, which was new.', 'Percival Everett’s James tells it from Jim’s side.'],
  },
  'strange-case-of-dr-jekyll-and-mr-hyde': {
    text: 'A lawyer wonders why his respectable friend has left everything to a horrible little man.',
    stories: [
      ['Who is the horrible Mr Hyde?', 'Mr Utterson, a dry lawyer, hears about a small man who trampled over a little girl and paid for it with a cheque from a very respectable person. The man is Edward Hyde. People can’t say what’s wrong with him, only that they hate him. Utterson’s friend Dr Jekyll has left Hyde everything in his will. Then Hyde beats an old gentleman to death with a cane, and disappears.'],
      ['Dr Jekyll’s secret', 'One night Jekyll’s butler comes to say that whoever is shut in the laboratory isn’t his master. They break down the door with an axe. Hyde is on the floor, dead, in Jekyll’s clothes. A letter explains. Jekyll had always enjoyed things that he was ashamed of. He’d found a drug to split off his bad side, so that it could have its fun. But Hyde got stronger, and began to come without the drug, and then it ran out.'],
    ],
    fits: 'Robert Louis Stevenson dreamed part of it in Bournemouth in 1885, and was cross with his wife for waking him. It came out in January 1886, and sold 40,000 copies in six months. Many Victorians cared a great deal about looking respectable, whatever they did in private, and the book was about that. Two years later, when Jack the Ripper came to London, it was on the stage, and people thought of it. It’s hard now to imagine reading it without knowing the end.',
    who: 'Dr Jekyll, Edward Hyde, Mr Utterson', where: 'London',
    know: ['Stevenson is said to have written the first draft in three days, and burned it.', 'It was once a mystery: people didn’t know that the two were one.'],
    remember: 'Hyde is the one in hiding.',
  },
  'the-picture-of-dorian-gray': {
    text: 'A beautiful young man stays young while his portrait grows old and ugly for him, showing every bad thing he does.',
    stories: [
      ['Dorian wishes to stay young', 'Basil Hallward, a painter, has made his best picture, of a beautiful young man called Dorian Gray. His friend Lord Henry tells Dorian that youth is the only thing worth having. Dorian says that he’d give his soul if the picture could grow old, and not he. He falls in love with an actress, Sibyl, drops her cruelly, and she kills herself. That night there’s a new, hard line about the mouth in the picture.'],
      ['The picture shows how wicked he is', 'Dorian hides it in his old schoolroom. For 18 years he does whatever he likes, ruins his friends, goes to opium dens, and still looks 20. He shows Basil the picture, and stabs him. In the end he decides to be good, and hopes that it’ll show. The portrait only looks sly. He puts the knife through it. The servants find a lovely picture on the wall, and on the floor a withered old man whom they know by his rings.'],
    ],
    fits: 'Oscar Wilde wrote it in 1890 for an American magazine, after a dinner where the editor also asked Arthur Conan Doyle for a story. Reviewers called it poisonous. He made it longer, and cut out some of what the men said to each other. Five years later he was on trial for his love affairs with men. He got two years’ hard labour, and died in Paris at 46. It asks whether beauty is enough, and he usually said that it was.',
    who: 'Dorian Gray, Lord Henry Wotton, Basil Hallward', where: 'London',
    remember: '“The only way to get rid of a temptation is to yield to it.”',
  },
  'tess-of-the-d-urbervilles': {
    text: 'A poor girl’s family hears that it was once noble, and sends her to claim kin. A rich man ruins her, and a good one can’t forgive it.',
    stories: [
      ['Tess is sent to a rich family', 'John Durbeyfield, who’s poor and drinks, is told that he comes from the great d’Urbervilles. His daughter Tess, who’s about 16, is sent to a rich family of that name, who had only made it up for themselves. The son, Alec, forces himself on her. She has a baby, who dies. She names him Sorrow, and baptises him herself.'],
      ['Her husband leaves her on their wedding night', 'Tess finds work on a dairy farm in a green valley, and falls in love with Angel Clare, a clergyman’s son with modern ideas. She writes to tell him about Alec, and the letter slides under the carpet. On their wedding night he says that he has had an affair, and she forgives him. She tells him hers. He says that she’s not the woman he loved, and goes to Brazil. She digs turnips in the frost. Her family lose their home, and Alec offers to help. When Angel comes back she kills Alec. They have a few days, and the police find her asleep at Stonehenge.'],
    ],
    fits: 'Thomas Hardy, a builder’s son from Dorset, published it in 1891. Magazines wouldn’t print it until he took out the worst parts. By calling Tess “a pure woman” he was attacking the rule that a man could be forgiven and a woman couldn’t. As a boy he had seen a woman hanged. His next great novel, Jude the Obscure, was so hated that a bishop said he’d burned it, and Hardy wrote poems for the rest of his life. Machines and railways were ending the country life that he describes.',
    who: 'Tess Durbeyfield, Alec d’Urberville, Angel Clare', where: 'Wessex, Hardy’s name for the south-west',
    know: ['It ends at Stonehenge, or nearly.', 'Hardy called her “a pure woman” on the title page, which shocked people.'],
  },
  'the-time-machine': {
    text: 'A scientist goes to the year 802,701 and finds gentle, childlike people, and what lives under the ground.',
    stories: [
      ['A journey to the year 802,701', 'A man whom we know only as the Time Traveller tells his friends over dinner that he has been to the year 802,701. He found soft, pretty little people, the Eloi, living on fruit in huge ruined buildings. They laugh, forget, and don’t care when one of them, Weena, is drowning. He saves her. Then somebody takes his machine.'],
      ['What lives under the ground', 'There are wells with a hum coming up. Down there live the Morlocks, pale and ape-like, who work the machines. The Eloi are frightened of the dark. He finds out why. The Morlocks look after them as a farmer looks after cattle. The rich had lived above, and the workers below, for so long that they’d turned into different animals. He gets away, and goes on 30 million years, to a dying red Sun and giant crabs. Weena’s flowers are still in his pocket.'],
    ],
    fits: 'H. G. Wells was the son of a maid and a shopkeeper, and had been taught by T. H. Huxley, Darwin’s great defender. He was 28 when it came out in 1895. People in stories had gone to the future before by falling asleep. He gave them a machine with a seat and levers, so that they could choose. In the next three years he also wrote The Island of Doctor Moreau, The Invisible Man and The War of the Worlds. Nearly every time travel story starts from here.',
    who: 'The Time Traveller, Weena, the Eloi and the Morlocks', where: 'Richmond, in the far future',
    remember: 'The Morlocks are below, and the Eloi above.',
  },
  dracula: {
    text: 'A lawyer goes to a castle in Transylvania to sell a house to a count, who then comes to England for blood.',
    stories: [
      ['Jonathan Harker visits the castle', 'Jonathan Harker, a young lawyer, goes to Transylvania to help a count buy a house in London. The peasants cross themselves, and give him garlic. The count has cold hands, doesn’t eat, and isn’t there in the mirror. Harker sees him crawl head first down the wall. He’s a prisoner, and at night three women come to him.'],
      ['Dracula comes to England', 'A ship runs aground at Whitby with a dead man tied to the wheel, and a huge dog jumps off. Lucy, a friend of Harker’s fiancée, Mina, begins to walk in her sleep, and has two small marks on her neck. Four men give her their blood, and she dies anyway. Then children are found with bites. Professor Van Helsing takes the men to her tomb with a stake. When Dracula turns on Mina, they chase him home. They catch him as the Sun is going down.'],
    ],
    fits: 'Bram Stoker, an Irishman, ran the Lyceum theatre in London for the actor Henry Irving, who may have been part of the model for the count. It came out in 1897, after seven years’ work. He found the name in a library book at Whitby, and the count has little to do with the real Vlad the Impaler. There’d been vampires in stories before. This one is modern, with typewriters, trains and blood transfusions, against something very old. It made him little money. The films did the rest.',
    who: 'Count Dracula, Jonathan and Mina Harker, Van Helsing, Lucy', where: 'Transylvania, Whitby and London',
    know: ['It’s told in letters, diaries and newspaper cuttings.'],
  },
  'the-war-of-the-worlds': {
    text: 'Martians land in Surrey in cylinders, build walking machines and burn everything in their way.',
    stories: [
      ['The Martians land near Woking', 'Something falls on Horsell Common, near Woking. The top unscrews. Something grey, as big as a bear, with tentacles, struggles out. Men go up to it with a white flag, and a beam of heat burns them up. Then come machines on three legs, taller than houses. The army is brushed aside. Black smoke kills whatever it touches. The narrator’s brother joins the millions of people running away from London.'],
      ['What kills the Martians', 'The narrator hides in a ruined house with a curate who’s going mad, and sees the Martians feed. They take blood straight from living people. At last he walks into an empty London, hears a howl, “Ulla, ulla”, and hopes that they’ll kill him. But they’re dead, with birds pulling at them. They’d never met our germs. “Slain, after all man’s devices had failed, by the humblest things that God, in his wisdom, has put upon this earth.”'],
    ],
    fits: 'H. G. Wells published it in 1897 and 1898. An astronomer had said that there were canals on Mars. Wells had been talking with his brother about how the British wiped out the people of Tasmania, and he asks his readers how they’d like it. It’s one of the first stories of an invasion from space, and there have been hundreds since. Orson Welles’s radio play frightened Americans in 1938, though probably not as many as the papers said.',
    who: 'An unnamed writer, his brother, and the Martians', where: 'Woking, and London',
    know: ['Wells rode his bicycle round Woking picking out places to destroy.'],
    remember: '“The chances of anything coming from Mars are a million to one” is from the musical version.',
  },
  'heart-of-darkness': {
    text: 'A sailor goes up a river in Africa to fetch a trader called Kurtz, who has set himself up as a god.',
    stories: [
      ['Marlow travels up a river in Africa', 'Marlow, a sailor, tells some friends on a boat in the Thames about a job that he once had. A company sent him to Africa to captain a river steamer. He found a warship firing into the empty bush, and Africans chained by the neck or lying down under trees to die. All that anyone wanted was ivory. Everybody talked about Mr Kurtz, far up the river, who got more than all the rest together, and was full of fine ideas.'],
      ['He finds Mr Kurtz', 'Marlow gets there after months. Round Kurtz’s house are poles with heads on them. He’s dying, and people worship him. He’d written a report on how to bring light to the natives, and added at the end: “Exterminate all the brutes!” “The horror! The horror!” he says, and dies. In Europe the woman he was going to marry asks what his last words were. Marlow says that it was her name.'],
    ],
    fits: 'Joseph Conrad was born Józef Korzeniowski, in what’s now Ukraine, to a Polish family, and learned English in his twenties, as a sailor. He’d done the same journey in 1890, and it broke his health. The Congo then belonged to one man, King Leopold of Belgium, and millions died. It came out in a magazine in 1899. Chinua Achebe said in 1975 that it was racist, because the Africans in it are only scenery. He had already given his own answer, Things Fall Apart.',
    who: 'Marlow, Kurtz', where: 'The Congo',
    know: ['Apocalypse Now moved the story to Vietnam.'],
    remember: '“The horror! The horror!”',
  },
  'the-hound-of-the-baskervilles': {
    text: 'A baronet dies of fright beside the prints of a gigantic hound, and the next one’s just arrived.',
    stories: [
      ['The family curse', 'Dr Mortimer comes to Baker Street with an old story. A wicked Baskerville chased a girl over the moor, and a hound from hell tore out his throat. Now Sir Charles has been found dead in his garden, his face twisted with fear. There were footprints near him. “Mr Holmes, they were the footprints of a gigantic hound!” The heir, Sir Henry, has just come from Canada, and one of his boots has been stolen.'],
      ['Holmes and Watson on the moor', 'Sherlock Holmes says that he’s too busy, and sends Watson. There’s a convict loose, a light on the moor, a bog that swallows ponies, and a woman who sobs at night. Watson sees a man standing against the Moon. It’s Holmes, who has been living in a stone hut. The hound is real, painted with something that glows. A neighbour who collects butterflies is a secret Baskerville, and has trained it to follow the smell of the boot.'],
    ],
    fits: 'Arthur Conan Doyle had pushed Holmes off a waterfall in 1893, because he was tired of him. In 1901 a friend, Bertram Fletcher Robinson, told him about a ghostly dog. It needed a strong man in the middle, and he had one. He said that it had happened before the fall. People queued for the Strand magazine. Two years later he brought Holmes back for good. It’s the best known of the four long stories, a ghost story that common sense beats.',
    who: 'Sherlock Holmes, Dr Watson, Sir Henry Baskerville', where: 'Dartmoor',
    know: ['For much of it Watson’s on his own.'],
  },
  'a-room-with-a-view': {
    text: 'A young Englishwoman in Italy is kissed in a field of violets, goes home, and gets engaged to someone else.',
    stories: [
      ['Lucy is kissed in Italy', 'Lucy Honeychurch and her cousin Charlotte have been promised rooms with a view of the Arno, and they look out on a yard. Old Mr Emerson offers to swap his and his son’s. It isn’t done. In the square she sees one man stab another, and faints, and George Emerson catches her. On a trip to the hills she comes out on a bank covered with violets, and he kisses her. Charlotte takes her away.'],
      ['She has to choose between two men', 'At home Lucy gets engaged to Cecil Vyse, who treats her like a painting. He finds new tenants for a village house as a joke, and it’s the Emersons. George tells her that Cecil doesn’t want her to think. She sends Cecil away, and lies to everyone, herself too, about why. Old Mr Emerson sees through it. The last chapter is back in Florence, in the same boarding house, with the window open.'],
    ],
    fits: 'E. M. Forster had been to Italy with his mother in 1901, and stayed in just such a boarding house. He published it in 1908, his third and sunniest novel. Queen Victoria had been dead for seven years, and the young were beginning to ask why not. Howards End and A Passage to India followed. He was gay, and wrote a love story between men, Maurice, that wasn’t printed until he had died. The film of 1985, with Helena Bonham Carter, made this one famous again.',
    who: 'Lucy Honeychurch, George Emerson, Cecil Vyse, Charlotte Bartlett', where: 'Florence and Surrey',
  },
  ulysses: {
    text: 'One ordinary day in the lives of a few people in Dublin, 16 June 1904, matched with the adventures of Odysseus.',
    stories: [
      ['Leopold Bloom walks round Dublin', 'Leopold Bloom, who sells advertising in Dublin, fries himself a kidney, and takes his wife, Molly, her breakfast. He knows that a man called Boylan is coming at four, and what for. So he stays out. He goes to a funeral, a newspaper, a pub, and a library. In a bar a man throws a biscuit tin at him because he’s a Jew. He’s still grieving for a son who died as a baby.'],
      ['He looks after a young writer', 'Stephen Dedalus, a young writer, wouldn’t kneel at his mother’s deathbed, and has a father he can’t look up to. His path and Bloom’s keep crossing. Late at night Bloom looks after him when he’s drunk, and takes him home for cocoa. Then Molly, lying in bed, thinks about all of her men, and about the day on Howth Head when Bloom asked her to marry him. “and yes I said yes I will Yes.”'],
    ],
    fits: 'Each chapter goes with one in Homer’s Odyssey, which is about a man trying to get home, and each is written in a different way: like a newspaper, a play, or a cheap romance. James Joyce left Dublin in 1904, hardly went back, and remembered every shop. That June day was probably his first walk with Nora Barnacle, whom he married. An American bookseller, Sylvia Beach, published it in Paris in 1922. That year, with T. S. Eliot’s The Waste Land too, is when modern writing is often said to begin.',
    who: 'Leopold Bloom, Stephen Dedalus, Molly Bloom', where: 'Dublin',
    know: ['It was banned in Britain and America.', 'It ends with about 20,000 words of Molly’s thoughts, almost without a full stop.'],
    remember: 'Bloomsday, 16 June, is kept in Dublin every year.',
  },
  'the-great-gatsby': {
    text: 'A mysterious millionaire gives huge parties, all in the hope that one woman across the bay will come.',
    stories: [
      ['Gatsby’s parties', 'Nick Carraway rents a small house on Long Island in the summer of 1922. Next door Jay Gatsby gives parties for hundreds of people, most of whom have never met him. Some say that he killed a man. He hardly drinks. He stretches out his arms to a green light across the water. It’s on the dock of Daisy, Nick’s cousin. Five years ago Gatsby was a poor officer, and she loved him, and then married Tom Buchanan, who’s rich and a bully.'],
      ['How it all goes wrong', 'Nick asks them both to tea. Daisy cries over Gatsby’s beautiful shirts. “Can’t repeat the past?” says Gatsby. “Why of course you can!” In a hot hotel room Tom tells her that Gatsby’s money comes from selling illegal drink. Driving home in his car, she runs over Tom’s mistress and doesn’t stop. Gatsby says that he’ll take the blame. The dead woman’s husband shoots him in his pool. Hardly anybody comes to the funeral.'],
    ],
    fits: 'F. Scott Fitzgerald finished it in France, and it came out in April 1925. The girl he loved had turned him down when he was poor. Then his first book was a hit, and he and Zelda lived at parties. He called it the Jazz Age. Four years later came the Wall Street Crash. When he died, at 44, he thought that he’d failed, and there were still unsold copies in the warehouse. After the war it came to stand for the American dream, and what’s wrong with it.',
    who: 'Jay Gatsby, Daisy Buchanan, Nick Carraway', where: 'Long Island and New York, 1922',
    know: ['It sold badly. It took off after free copies were sent to soldiers in the Second World War.'],
  },
  'mrs-dalloway': {
    text: 'A woman gives a party in the evening. All day we’re in her thoughts, and those of a soldier who can’t get over the war.',
    stories: [
      ['Clarissa gets ready for her party', 'Clarissa Dalloway, who’s 51 and married to a politician, goes out to buy flowers for her party. Big Ben strikes. London is lovely in June, and the war’s over. Peter Walsh, whom she nearly married, is back from India, playing with his pocket knife. She thinks about Sally Seton, who kissed her once, long ago, and it was the happiest moment of her life.'],
      ['A soldier who can’t recover from the war', 'Septimus Warren Smith is in the park with his Italian wife. He was brave in the war, and when his friend Evans was killed he felt nothing. Now he hears birds sing in Greek, and sees Evans behind the trees. One doctor tells him to take up a hobby. Another, Sir William Bradshaw, will send him away. He jumps from a window. It’s mentioned at the party, and Clarissa, who has never met Septimus, goes off alone and thinks about him.'],
    ],
    fits: 'Virginia Woolf published it in 1925. She’d read Ulysses, also about one day in a city, and had mixed feelings about it. She goes in and out of people’s minds in the middle of a sentence, as hardly anybody had. She’d been ill herself, and had met doctors like those. She and her husband ran their own press. To the Lighthouse came next. She drowned herself in 1941, when she felt the illness coming back.',
    who: 'Clarissa Dalloway, Septimus Warren Smith, Peter Walsh', where: 'London, one day in June 1923',
    know: ['Michael Cunningham’s novel The Hours, and the film, are built on it.'],
    remember: '“Mrs Dalloway said she would buy the flowers herself.”',
  },
  'lady-chatterley-s-lover': {
    text: 'A woman whose husband came back from the war paralysed falls in love with his gamekeeper.',
    stories: [
      ['Lady Chatterley is lonely', 'Constance Chatterley’s husband, Sir Clifford, was smashed up in the war, and can’t walk or make love. He’s clever, owns a coal mine, and wants an heir, and he doesn’t mind much whose. She’s wasting away. In the wood she watches pheasant chicks hatch, and cries. The gamekeeper, Mellors, puts his hand on her.'],
      ['Her love affair with the gamekeeper', 'Mellors is a working man who has been an officer in India, and can talk posh or broad as he likes. They’re tender with each other, and they use the old words for things. Connie finds out that she’s having his child. His awful wife makes a scandal. Clifford says that he’ll never divorce Connie. At the end the lovers are waiting, miles apart, not sure what will come.'],
    ],
    fits: 'D. H. Lawrence, a miner’s son from Nottinghamshire, wrote it three times, in Italy, when he was dying of tuberculosis. He had it printed in Florence in 1928, by men who couldn’t read English. The whole book couldn’t be sold in Britain for 32 years. In 1960 Penguin was tried under a new law, and a bishop and professors spoke up for it. When the jury said not guilty, it seemed as if something had changed. It’s really about how cold machines and money have made us.',
    who: 'Constance Chatterley, Oliver Mellors, Sir Clifford', where: 'Nottinghamshire and Derbyshire',
    know: ['Penguin was taken to court for printing it whole in 1960, and won. It sold two million copies in months.', 'The prosecutor asked whether it was a book “you would even wish your wife or your servants to read”.'],
  },
  'brave-new-world': {
    text: 'In the year 2540 babies are made in bottles, everyone’s kept happy with a drug, and nobody’s free.',
    stories: [
      ['A world where everybody has to be happy', 'It’s the year 632 After Ford. Babies are grown in bottles, and made into Alphas, who think, down to Epsilons, who work lifts. They’re taught in their sleep. Nobody has a mother, which is a dirty word, and everybody belongs to everybody else. If you feel sad there’s soma, a drug. Bernard Marx is an Alpha who’s a bit too short, and he sometimes wants to be alone.'],
      ['An outsider called John sees it', 'On holiday in a reservation in New Mexico, Bernard and Lenina meet John. He was born there, the ordinary way, to a woman who’d been left behind. He has learned about life from Shakespeare. They take him to London, and he’s all the rage. He loves Lenina, and is horrified when she just takes off her clothes. His mother dies, full of soma. “I’m claiming the right to be unhappy,” he tells the Controller. He goes to live in a lighthouse, and the crowds come to watch.'],
    ],
    fits: 'Aldous Huxley wrote it in a few months in 1931, after he’d been to America and seen its factories, films and chewing gum. His grandfather was the scientist T. H. Huxley. He’d meant to make fun of H. G. Wells’s cheerful futures. Seventeen years later George Orwell wrote Nineteen Eighty-Four, where people are controlled by fear. Huxley wrote to him to say that his own version, in which people love it, was more likely. The argument is still going on.',
    who: 'Bernard Marx, Lenina Crowne, John the Savage', where: 'London, and a reservation in New Mexico',
    remember: 'The title is from Shakespeare’s The Tempest.',
  },
  'gone-with-the-wind': {
    text: 'A spoiled Southern girl does whatever she has to, to keep her land through the war and after it.',
    stories: [
      ['Scarlett lives through the Civil War', 'Scarlett O’Hara, who’s 16, has every boy in the county but the one she wants. Ashley Wilkes is going to marry his gentle cousin Melanie. She throws a china bowl, and finds that Rhett Butler has been lying on the sofa, listening. The Civil War begins. Within a year she’s a widow with a baby. When Atlanta burns, Rhett finds a horse, and she drives Melanie and her newborn child home. The house, Tara, has been stripped. Scarlett swears that she’ll never be hungry again.'],
      ['Scarlett and Rhett', 'Scarlett marries her sister’s fiancé to pay the taxes, runs a sawmill, is widowed again, and marries Rhett. He loves her and knows her. She still dreams of Ashley. Their little daughter falls off her pony and is killed. Melanie dies too, and Scarlett sees at last that it was Rhett she loved. He’s leaving. “My dear, I don’t give a damn.” In the film he starts with “Frankly”.'],
    ],
    fits: 'Margaret Mitchell, a journalist in Atlanta, began it when she hurt her ankle, and wrote the last chapter first. It came out in 1936, in the Depression, when people liked to read about someone who wouldn’t starve. She’d grown up on old soldiers’ stories, and was ten before she heard that the South had lost. It makes slavery look kind, and it’s on the side of the Ku Klux Klan. Alice Randall answered it in 2001 with The Wind Done Gone, told by a woman born into slavery there.',
    who: 'Scarlett O’Hara, Rhett Butler, Ashley Wilkes, Melanie', where: 'Georgia',
    know: ['It was the only novel that Mitchell published in her life, and it won the Pulitzer prize.', 'Scarlett was called Pansy until just before it was printed.'],
    remember: '“Tomorrow is another day.”',
  },
  'of-mice-and-men': {
    text: 'Two farm workers go from job to job, dreaming of a place of their own. One of them is huge, and doesn’t know his strength.',
    stories: [
      ['George and Lennie dream of a farm', 'George is small and quick. Lennie is huge, and has the mind of a child. He loves to stroke soft things, and kills them by mistake. They’ve had to run from their last job. George tells him again about the little farm that they’ll have one day, where Lennie can look after the rabbits. At the new ranch old Candy, who has lost a hand, offers his savings, and it looks as if it might come true.'],
      ['Lennie kills by accident', 'The boss’s son, Curley, picks fights with big men, and Lennie crushes his hand. Curley’s wife, who has no name in the book, is lonely, and wanted to be in films. She lets Lennie touch her hair. He won’t let go, she screams, and he breaks her neck. The men get guns. George finds Lennie first, by the river, tells him about the rabbits once more, and shoots him.'],
    ],
    fits: 'John Steinbeck had worked on farms in California. It came out in 1937, in the Depression, when huge numbers of people were on the road. It’s as short as a play, and he meant it to be put on almost as it was. The title is from Robert Burns, who ploughed up a mouse’s nest: “The best laid schemes o’ mice an’ men gang aft agley”, or often go wrong. The Grapes of Wrath, about a whole people on the move, came two years later. It was set for exams in Britain for so long that half the country has read it.',
    who: 'George, Lennie, Curley’s wife', where: 'California in the 1930s',
    know: ['Steinbeck’s dog ate the first draft.', 'The title comes from Burns’s poem To a Mouse.'],
  },
  rebecca: {
    text: 'A shy girl marries a widower with a great house by the sea, and finds that his first wife is everywhere.',
    stories: [
      ['A new wife at Manderley', 'A shy girl of 21, whose name we’re never told, is working for a rich, vulgar woman in Monte Carlo. Maxim de Winter, twice her age, asks her to marry him. He takes her home to Manderley. Everything there is as his first wife, Rebecca, had it, down to her writing paper with a big sloping R. Mrs Danvers, the housekeeper, worshipped her. She gets the new wife to wear a costume to the ball that Rebecca had worn. Then she stands her at an open window, and tells her how easy it would be to jump.'],
      ['What really happened to Rebecca', 'A ship runs aground in the bay, and a diver finds Rebecca’s boat, with a body in it. Maxim tells his wife the truth. He never loved Rebecca. She was cruel, and had lovers. He shot her, and sank it. All that the girl can think is that he didn’t love Rebecca. A cousin tries to blackmail him. A doctor in London says that Rebecca was dying of cancer, and so might have killed herself. They drive home through the night, and the sky is red. Manderley’s on fire.'],
    ],
    fits: 'Daphne du Maurier began it in Egypt in 1937, homesick for Cornwall and jealous of a woman whom her husband had once been engaged to. It has sold millions of copies since 1938. The story is a lot like Charlotte Brontë’s novel Jane Eyre: a poor girl, a great house, a secret about the first wife, and a fire. She said that it was a study in jealousy, and was cross when people called it a romance. Alfred Hitchcock filmed it in 1940, but the rules of the time said that a man couldn’t get away with murder.',
    who: 'The second Mrs de Winter, Maxim, Mrs Danvers', where: 'Monte Carlo, and Manderley in Cornwall',
    know: ['The house was based on Menabilly, which du Maurier later lived in.'],
    remember: '“Last night I dreamt I went to Manderley again.”',
  },
  'the-grapes-of-wrath': {
    text: 'A family loses its farm in Oklahoma to dust and the bank, and drives to California to pick fruit. There are thousands like them.',
    stories: [
      ['The Joads leave their farm for California', 'Tom Joad comes home from prison, and the house is empty. Dust has killed the crops, and the bank has sent tractors. His family have seen a leaflet that promises work picking fruit in California. A dozen of them go, with Casy, who used to be a preacher, on an old lorry down Route 66. The grandfather dies on the way, and the grandmother in the desert. Ma lies beside her all night, and says nothing, so that they’ll be let through.'],
      ['What they find in California', 'There are far too many people, and so wages fall. Locals call them Okies, and burn their camps. Fruit is destroyed to keep the price up, while children starve. Casy leads a strike, and is killed. Tom kills the man who did it, and has to go. “Wherever they’s a fight so hungry people can eat, I’ll be there,” he tells Ma. His sister’s baby is born dead, in a flood. In a barn she feeds a starving stranger with her own milk.'],
    ],
    fits: 'John Steinbeck had gone round the camps as a journalist in 1936, and he was so angry that he wrote it in five months. It came out in 1939, was the best-selling book of the year in America, and was banned in the county where the Joads end up. Farmers said that it was lies. The president’s wife, Eleanor Roosevelt, went to look, and said that it wasn’t. It won the Pulitzer prize, and he won the Nobel in 1962. Woody Guthrie put the whole story into a song, Tom Joad.',
    who: 'Tom Joad, Ma Joad, Jim Casy', where: 'Oklahoma, Route 66 and California',
    know: ['The title’s a line from The Battle Hymn of the Republic.'],
  },
  'animal-farm': {
    text: 'The animals throw out the farmer. Then the pigs take over, and little by little they become just like him.',
    stories: [
      ['The animals take over the farm', 'Old Major, a pig, tells the animals that man takes everything and gives nothing. Soon afterwards they chase Mr Jones off Manor Farm. They write seven commandments on the barn, and the last is that all animals are equal. The pigs can read, so they run things. The milk disappears. Two pigs, Snowball and Napoleon, argue about building a windmill. Napoleon has brought up nine puppies in secret. They’re now huge, and chase Snowball away.'],
      ['The pigs become as bad as the farmer', 'Everything that goes wrong is Snowball’s fault. Animals confess to crimes, and are killed. Whenever the pigs break a rule, the writing on the wall has changed a bit. They sleep in beds, drink whisky and trade with humans. Boxer, the carthorse, who says “I will work harder”, collapses, and is sold to the knacker. In the end the pigs walk on two legs. The animals look through the window from pig to man, and can’t tell which is which.'],
    ],
    fits: 'George Orwell was a socialist, had been shot in the neck in the Spanish Civil War, and had seen Stalin’s men there turn on their own side. He wrote it in 1943 and 1944. Britain and Russia were allies, and several publishers said no. It came out in August 1945, as the war was ending and the Cold War beginning. It made him famous, at last. Nineteen Eighty-Four was his next, and his last.',
    who: 'Napoleon, Snowball, Boxer, Squealer', where: 'Manor Farm',
    know: ['It’s about the Russian Revolution: Napoleon is Stalin, and Snowball is Trotsky.'],
    remember: '“All animals are equal, but some animals are more equal than others.”',
  },
  'nineteen-eighty-four': {
    text: 'A clerk whose job is to rewrite the past falls in love and starts to doubt the Party, which sees everything.',
    stories: [
      ['Winston lives under Big Brother', 'Winston Smith lives in London, in Oceania, which is always at war. A screen in his flat watches him. At the Ministry of Truth he rewrites old newspapers, so that the Party has always been right. A new language, Newspeak, is getting rid of words, so that bad thoughts won’t be possible. He buys a diary, and writes “Down with Big Brother”. A girl whom he thinks is a spy gives him a note. It says “I love you”.'],
      ['He falls in love, and is caught', 'Winston and Julia meet in the country, and then in a room over a junk shop. O’Brien, a senior man, tells them that he’s in the resistance. There was a screen behind the picture all the time. O’Brien tortures Winston himself, patiently, until he agrees that two and two make five. In Room 101 is the worst thing in the world, and for Winston it’s rats. “Do it to Julia!” he screams. They let him go. He sits in a café, and he loves Big Brother.'],
    ],
    fits: 'George Orwell, whose real name was Eric Blair, had worked for the BBC in the war, and it had a canteen like the one in the book. He’d seen what Hitler and Stalin did to the truth. He typed it himself, partly in bed, and it was published in June 1949. He died seven months later, at 46. In Brave New World people are kept quiet by pleasure, and here by pain. Whenever a government lies or a camera goes up, it sells again.',
    who: 'Winston Smith, Julia, O’Brien, Big Brother', where: 'London, chief city of Airstrip One',
    know: ['Big Brother, Room 101, thoughtcrime and doublethink all come from it.', 'Orwell wrote it on the island of Jura, dying of tuberculosis.'],
    remember: 'He finished it in 1948.',
  },
  'the-catcher-in-the-rye': {
    text: 'A boy who’s been thrown out of school wanders round New York for a few days, sick of phoneys.',
    stories: [
      ['Holden runs away to New York', 'Holden Caulfield, who’s 16, is thrown out of yet another school just before Christmas. He can’t face going home, so he goes to New York. He talks to nuns, gets drunk, wears a red hunting hat back to front, and asks taxi drivers where the ducks go when the lake freezes. A prostitute comes to his hotel room, and he only wants to talk. Nearly everyone’s a phoney, he says. He lies all the time himself, and he knows.'],
      ['He visits his little sister', 'Holden’s younger brother, Allie, died of leukaemia, and he has never got over it. He creeps in to see his little sister, Phoebe. She asks what he’d like to be. He thinks of children playing in a field of rye on the edge of a cliff, and he’d catch them. He says that he’s going out west. She turns up with a suitcase, to come too. He takes her to the zoo, and watches her go round on the carousel in the rain, so happy that he’s nearly crying.'],
    ],
    fits: 'J. D. Salinger had some of it with him when he landed on D-Day, and he saw a concentration camp. It came out in 1951. The word “teenager” was still new, and few people had written as they really talked. It was one of the most banned books in American schools, and one of the most taught. He couldn’t bear the fame. He moved to a hill in New Hampshire, and published nothing after 1965. It still sells hundreds of thousands of copies a year.',
    who: 'Holden Caulfield, his sister Phoebe', where: 'New York',
    know: ['Salinger hid from the world for the last 50 years of his life.', 'The man who shot John Lennon was carrying it.'],
    remember: 'Holden has a line of Burns wrong, about catching children before they fall off a cliff.',
  },
  'lord-of-the-flies': {
    text: 'Schoolboys on an island with no adults start by making rules, and end by hunting each other.',
    stories: [
      ['The boys choose a chief', 'A plane full of schoolboys has crashed on an island. Ralph finds a shell, a conch, and blows it. Whoever holds it can speak. They choose him as chief. Piggy, fat, short-sighted and clever, tells him to keep a fire going for ships. Jack, the head of the choir, wants to hunt. The little ones say that there’s a beast. Jack’s hunters let the fire go out, and a ship goes by.'],
      ['The boys start to kill', 'Jack leaves and starts his own tribe, with painted faces. They put a pig’s head on a stick for the beast, and flies cover it. Simon, the quiet one, understands that the beast is in them. He finds that what they’d seen was a dead parachutist, and comes down to say so in the middle of a wild dance. They kill him. Then a rock kills Piggy, and smashes the conch. They set the whole island on fire to hunt Ralph. He falls at the feet of a naval officer, who says that he’d have thought that British boys would put up a better show.'],
    ],
    fits: 'William Golding taught in Salisbury, and had seen in the navy what people could do to each other. He’d read The Coral Island, in which nice British boys have a lovely time, and he used some of the same names. It came out in 1954. He won the Nobel prize in 1983. In 1965 six real boys from Tonga were stuck on an island for over a year, and looked after each other very well.',
    who: 'Ralph, Piggy, Jack, Simon', where: 'A tropical island',
    know: ['More than 20 publishers turned it down.', 'Golding had been a schoolteacher, and commanded a landing craft on D-Day.'],
    remember: 'Lord of the flies is what Beelzebub means.',
  },
  'things-fall-apart': {
    text: 'A proud, strong man in an Igbo village sees his world change when missionaries and British officials come.',
    stories: [
      ['Okonkwo is afraid of seeming weak', 'Okonkwo is famous in nine villages for throwing the best wrestler. His father was lazy and owed everybody money, and he’s so afraid of being like him that he never shows any feeling but anger. A boy, Ikemefuna, is given to the village by another, to make peace, and lives with him for three years. When the oracle says that the boy must die, Okonkwo strikes the blow himself, so as not to seem weak.'],
      ['The missionaries arrive', 'A gun goes off by accident at a funeral and kills a boy, and Okonkwo is sent away for seven years. While he’s gone, missionaries come. His son Nwoye, who has never forgiven him, joins them. When Okonkwo gets back there’s a church, a court and a prison. He kills a messenger, and hopes for a war, and nobody moves. He hangs himself. The British official thinks that it might make a good paragraph for his book.'],
    ],
    fits: 'Chinua Achebe was the son of a Christian teacher in eastern Nigeria. At university he read books about Africa by Europeans, such as Joyce Cary and Joseph Conrad, and didn’t know the people in them. He sent his only copy to a typing agency in London, which nearly lost it. It came out in 1958, two years before Nigeria was independent. It showed a whole society, with its good and its bad, from inside. Most African novels in English owe it something.',
    who: 'Okonkwo, Ikemefuna, Nwoye', where: 'Nigeria in the 1890s',
    know: ['It’s sold about 20 million copies, in more than 50 languages.'],
    remember: 'The title’s from a poem by Yeats.',
  },
  'to-kill-a-mockingbird': {
    text: 'A little girl’s father, a lawyer, defends a black man who’s been wrongly accused in a small Southern town.',
    stories: [
      ['The mysterious neighbour, Boo Radley', 'Scout Finch is nearly six, and lives in a sleepy town in Alabama with her brother, Jem, and their father, Atticus, a lawyer. Boo Radley, who lives three doors down, hasn’t been seen for years. The children dare each other to touch his house. Someone leaves them chewing gum and pennies in a hole in a tree. When Scout stands in the cold watching a fire, someone puts a blanket on her shoulders.'],
      ['The trial of Tom Robinson', 'A white woman, Mayella Ewell, says that Tom Robinson, a Black farm worker, raped her. Atticus defends him. She was hit by a left-handed man, and Tom’s left arm is useless. Her father is left-handed. The jury say guilty anyway. Black people in the gallery stand up as Atticus goes out. Tom is shot trying to escape. One night Bob Ewell, her father, comes after the children with a knife. They’re saved by Boo Radley, who kills him and carries Jem home.'],
    ],
    fits: 'Harper Lee’s own father was a lawyer in Alabama, who once defended two Black men, and they were hanged. Friends gave her a year’s wages for Christmas so that she could write. It came out in 1960, as the fight for civil rights was growing, and won the Pulitzer prize. The film with Gregory Peck followed. She didn’t like fuss, and stopped there. Go Set a Watchman, an earlier version with a much less perfect Atticus, came out in 2015.',
    who: 'Scout and Jem Finch, Atticus Finch, Boo Radley, Tom Robinson', where: 'Maycomb, Alabama, in the 1930s',
    know: ['Their friend Dill is based on Truman Capote, who lived next door to Lee as a child.', 'It was her only novel for 55 years.'],
    remember: 'Mockingbirds do nothing but sing, so it’s a sin to kill one.',
  },
  'catch-22': {
    text: 'An airman wants to be sent home as mad. But anyone who asks not to fly must be sane.',
    stories: [
      ['Why Yossarian can’t go home', 'Yossarian drops bombs from an island off Italy, and thinks that everybody’s trying to kill him. They’re trying to kill everyone, he’s told. Whenever he gets near the number of missions that would let him go home, Colonel Cathcart puts it up. He could be let off if he’s mad. He only has to ask. But if he asks, then he isn’t mad. “That’s some catch, that Catch-22,” he says. “It’s the best there is.”'],
      ['The war gets more horrible', 'Milo Minderbinder, who runs the kitchens, trades eggs until he owns half of Europe, and bombs his own side for the Germans at a profit. A man who’s alive is dead according to the records. It gets less funny. We keep hearing about Snowden, a young gunner. Yossarian bandaged his leg, and then opened his jacket. At the end he hears that a friend has rowed a dinghy to Sweden, and he runs for it.'],
    ],
    fits: 'Joseph Heller had flown over Italy and France in the same sort of plane. He wrote it in the evenings for eight years, while he worked in advertising. It came out in 1961, and critics were divided. Then came Vietnam, and students wore badges that said “Yossarian lives”. It goes round and round in time, because that’s how he remembers. The phrase is in every dictionary.',
    who: 'Yossarian, Milo Minderbinder, Major Major', where: 'An island off Italy in the Second World War',
    know: ['It was Catch-18 until another novel came out with 18 in its name.'],
    remember: 'The catch is one you can’t get out of.',
  },
  'one-hundred-years-of-solitude': {
    text: 'Seven generations of one family in a town in the jungle, where the dead come back and it can rain for years.',
    stories: [
      ['The Buendías found a town', 'José Arcadio Buendía founds a village in the swamps, by a river with stones like eggs. His wife, Úrsula, is his cousin, and is afraid that they’ll have a child with a pig’s tail. Gypsies bring magnets, ice and a flying carpet. There’s a plague of forgetting, and people stick labels on cows. A girl goes up to heaven while folding the sheets. Úrsula lives to be well over 100. The names José Arcadio and Aureliano keep coming round.'],
      ['The wars, the massacre and the end of the town', 'Colonel Aureliano Buendía starts 32 wars and loses them all, has 17 sons, and ends up making little gold fish and melting them down. An American banana company comes. When its workers strike, soldiers shoot thousands, and soon nobody admits that it happened. It rains for nearly five years. The last Aureliano works out what a gypsy wrote down a century ago. It’s the story of his family, up to the moment when he reads it, as the wind takes the town.'],
    ],
    fits: 'Gabriel García Márquez grew up in Colombia with his grandparents. His grandmother told him impossible things with a straight face. In 1965 he was driving his family to the seaside when it came to him, and he wrote for 18 months while his wife sold and pawned things. It came out in 1967. There was a real massacre of banana workers, in 1928. Writers in Latin America, India and Africa saw that they could tell the truth this way, and Salman Rushdie and Isabel Allende are two of them.',
    who: 'The Buendías, Úrsula, Colonel Aureliano Buendía', where: 'Macondo, a made-up town in Colombia',
    know: ['He pawned the heater and hairdryer to post the second half to the publisher.', 'It’s the best-known novel of magical realism, and he won the Nobel prize in 1982.'],
  },
};
