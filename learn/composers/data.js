// The composers learning page: what to say about each composer in the quiz (quizzes/composers/data.js), by its id.
//
//   text      a short summary, in our own words
//   born      where
//   works     what to listen to
//   stories   [title, text], …: the stories, each under its own title
//   fits      where it comes in the wider story
//   know      facts worth knowing that the stories leave out (optional)
//   remember  a way to remember it, if there’s a good one
//
// After a change: npm run check-learn

export const COMPOSERS = {
  'hildegard-of-bingen': {
    text: 'A nun who ran her own convent, wrote about medicine and nature, gave advice to popes and kings, and made up a language.',
    stories: [
      ['She saw visions', 'Hildegard was given to a small religious house when she was a child, as her parents’ tenth baby. Even when she was tiny she’d seen a bright light with voices in it. She kept it quiet until she was 42, when she said that God had told her to write it down. The Pope read some of it aloud to his bishops, and said that she should go on. Some doctors now think that she had migraines.'],
      ['She ran her own convent', 'Hildegard started a convent near Bingen, against the wishes of the monks she lived beside. At over 60 she went round preaching, which women weren’t supposed to do. She told an emperor off by letter. When her nuns were banned from singing, she wrote that the Devil hated music.'],
    ],
    fits: 'Hildegard lived from 1098 to 1179, when hardly any composer signed their work, so she’s one of the first in the world whom we know by name. Church singing then was one line, all together, and kept to a few notes. Hers leaps and soars. She was forgotten for about 800 years, until records in the 1980s sold in huge numbers. After her came composers who put two, three and forty voices together, such as Thomas Tallis.',
    born: 'Near Mainz, Germany', works: 'Ordo Virtutum, Symphonia',
    know: ['Her play with music, about a soul and the Devil, is the oldest of its kind that we have. The Devil can’t sing.', 'She was made a saint only in 2012.'],
  },
  'thomas-tallis': {
    text: 'He wrote music for the church under four monarchs, in Latin or English as the religion changed, and kept his job and his head.',
    stories: [
      ['He worked for four monarchs', 'Thomas Tallis worked at an abbey until Henry VIII closed it. Then he joined the king’s own chapel, and stayed for over 40 years. Under Henry he wrote in Latin. Edward VI wanted simple English, with one note for each part of a word. Mary brought Latin back. Elizabeth wanted English again, but liked a bit of both. Tallis was probably a Catholic all along, and wrote beautifully for each of them.'],
      ['He wrote a piece for 40 different voices', 'In about 1570 Tallis wrote Spem in alium, “Hope in any other”, for eight choirs of five, and all 40 parts are different. The story is that a duke had heard an Italian piece like it, and asked whether no Englishman could do as well. The sound goes round the room like a wave, and then they all come in at once.'],
    ],
    fits: 'Tallis is often called the father of English church music. He worked beside William Byrd, who was much younger, and the queen gave the two of them the only licence to print music, though it didn’t make them much. He died in 1585. In 1910 Vaughan Williams took one of his hymn tunes and wrote a Fantasia for strings, and that’s how many people first hear him.',
    born: 'Probably Kent', works: 'Spem in alium, If Ye Love Me',
  },
  'claudio-monteverdi': {
    text: 'He took the new idea of a play that’s sung all through, and turned it into opera.',
    stories: [
      ['He wrote the first great opera', 'Claudio Monteverdi, who came from Cremona, worked for the Duke of Mantua. In 1607 he wrote L’Orfeo for the court, about Orpheus, who goes down to the land of the dead to get his wife back by singing. A few people in Florence had tried plays with music all the way through. This was the first to really work, with a big orchestra, dances and songs that break your heart.'],
      ['He moved to Venice', 'Monteverdi’s wife died that same year, and he felt that the duke worked him too hard and paid him too little. When he got a new job at St Mark’s in Venice he was robbed on the way there. He stayed for 30 years. Venice opened the first opera houses where anyone could buy a ticket, and at 75 he wrote The Coronation of Poppea for one, in which the wicked Nero and his lover win.'],
    ],
    fits: 'Before Monteverdi, music was mostly smooth voices woven together. A critic complained that he broke the rules, and he said that the words should be master of the music. That was the end of the Renaissance and the start of the Baroque. Opera went from Venice all over Europe, to Purcell and to Handel. He was forgotten until about 1900, and he’s now put on everywhere.',
    born: 'Cremona, Italy', works: 'L’Orfeo, Vespers of 1610, The Coronation of Poppea',
    know: ['Half his operas are lost.'],
    remember: 'Cremona is also where Stradivarius made violins.',
  },
  'henry-purcell': {
    text: 'The finest English composer for 200 years. He wrote for the king, the church and the theatre, and died at 36.',
    stories: [
      ['He wrote for three monarchs', 'Henry Purcell was born in Westminster in 1659, sang in the king’s chapel as a boy, and was organist at Westminster Abbey at about 20. He wrote for three monarchs. When Queen Mary died of smallpox he wrote the music for her funeral, with a slow march for drums and trumpets. Less than a year later it was played at his own. A story says that his wife had locked him out in the cold after a night at the pub, but it was probably tuberculosis.'],
      ['His opera, Dido and Aeneas', 'Purcell’s one real opera is Dido and Aeneas, and the first performance we know of was at a girls’ school in Chelsea. Dido, Queen of Carthage, has been left by Aeneas. As she’s dying she sings over a bass line that goes down, step by step, again and again. “Remember me,” she says, “but ah! forget my fate.”'],
    ],
    fits: 'The Puritans had closed the theatres and got rid of church choirs, and Charles II had just brought them back, with a taste for French dances. Purcell joined all of that to an English way with words. After he died, at 36, there wasn’t another English composer as good for 200 years, until Elgar. The most important composer in England after him was a German, Handel. In the 20th century Benjamin Britten learned from him how to set English to music.',
    born: 'London', works: 'Dido and Aeneas, The Fairy-Queen, Come Ye Sons of Art',
    know: ['A tune of his is the one in Britten’s Young Person’s Guide to the Orchestra.', 'He’s buried beside the organ in Westminster Abbey.'],
  },
  'antonio-vivaldi': {
    text: 'A red-haired priest who taught music at a home for orphan girls in Venice, and wrote about 500 concertos.',
    stories: [
      ['A priest who taught orphan girls', 'Antonio Vivaldi was a priest with red hair, but said that he couldn’t say Mass because of a tight chest. He taught at the Pietà in Venice, a home for girls who’d been left there as babies. Those who were good at music had some of the best teaching in Europe. They played behind a grille, so that nobody could see them, and people came from far away to listen. He wrote hundreds of concertos for them.'],
      ['The Four Seasons', 'The Four Seasons, printed in 1725, came with four poems, perhaps by Vivaldi himself. You can hear a dog barking, a shepherd asleep, a summer storm, a drunk falling over and someone on the ice. A soloist against a group, fast, slow, fast, was a shape that he did more than anyone to fix.'],
    ],
    fits: 'Bach, whom Vivaldi never met, copied out his concertos and learned from them. Then Vivaldi went out of fashion. He moved to Vienna, and died there in 1741, and was given a poor man’s burial. In 1926 a boarding school wanted to sell some old books to mend its buildings, and there were 14 volumes of his music. Now you hear it in lifts, in adverts and when you’re on hold.',
    born: 'Venice', works: 'The Four Seasons, Gloria',
    know: ['He was forgotten for 200 years, until piles of his music were found in the 1920s.'],
    remember: 'He’s called the Red Priest.',
  },
  'george-frideric-handel': {
    text: 'A German who wrote Italian operas in London, then found that the English would rather hear the Bible in their own language.',
    stories: [
      ['He moved from Germany to London', 'George Frideric Handel’s father, a barber-surgeon in Halle, wanted him to be a lawyer, so the story goes that he practised in the attic. He learned opera in Italy, and came to London in 1710. He had a job with a German ruler, the Elector of Hanover, but stayed away from it. The Elector then became George I of England. In 1717 the king went up the Thames on a barge, with Handel’s Water Music on another, and had it played three times.'],
      ['He wrote Messiah in 24 days', 'Handel wrote about 40 Italian operas, for quarrelling stars, and lost a fortune. The English were tired of them. So he told Bible stories in English, with no costumes and big choruses. He wrote Messiah in 24 days in 1741, and it was first heard in Dublin, where ladies were asked not to wear hoops, to make more room. He gave a lot of the money from it to a home for abandoned children.'],
    ],
    fits: 'Handel was born in the same year as Bach, 1685, and only 130 kilometres away. Bach stayed at home with the church, and Handel went out into the world, and was rich and famous. He went blind at the end, and the same bad eye doctor had treated Bach. He’s in Westminster Abbey. Beethoven thought that he was the greatest of them all. The Champions League anthem is based on his Zadok the Priest.',
    born: 'Halle, Germany', works: 'Messiah, Water Music, Music for the Royal Fireworks',
    know: ['Zadok the Priest has been sung at every coronation since 1727.', 'Jimi Hendrix lived next door to his house, 200 years later.'],
    remember: 'He and Bach were born in the same year, 1685, and never met.',
  },
  'johann-sebastian-bach': {
    text: 'He was known in his own day as an organist. After he died his music was hardly played for 80 years, and now many think it the greatest there is.',
    stories: [
      ['He worked for the church in Leipzig', 'Johann Sebastian Bach came from a family with so many musicians that in some towns “Bach” meant musician. He was an orphan at ten. He once walked over 300 kilometres to hear an organist. He got into a fight with a bassoon player whom he’d insulted. In Leipzig he taught boys, ran the music in the main churches, and for years wrote a new piece nearly every week, about 20 minutes long.'],
      ['A king gave him a tune', 'In 1747 Frederick the Great gave Bach a tune, and asked him to make up a piece in three parts on it, on the spot. He did. Then the king asked for six. Bach went home and wrote a whole book. He could turn a tune upside down, or play it backwards against itself, and have it sound like the most natural thing in the world.'],
    ],
    fits: 'Bach never wrote an opera, and hardly travelled. By the time he died, in 1750, people thought of him as old-fashioned, and his own sons were better known. Mozart and Beethoven studied him. In 1829 Mendelssohn, who was 20, put on the St Matthew Passion, and the world found out. The Baroque age that began with Monteverdi ends with him. Three of his pieces are on the gold disc on the Voyager spacecraft, more than by anybody else.',
    born: 'Eisenach, Germany', works: 'St Matthew Passion, Brandenburg Concertos, Goldberg Variations',
    know: ['He had 20 children, and four of his sons became composers.', 'He once spent a month in jail for wanting to leave his job.', 'His name spells out notes: in German, B flat, A, C and B are B, A, C, H.'],
  },
  'johann-pachelbel': {
    text: 'An organist who taught Bach’s older brother. He wrote hundreds of pieces, and almost everyone knows just one.',
    stories: [
      ['How his Canon works', 'A canon is a round, like Frère Jacques. Johann Pachelbel’s is for three violins, each playing the same thing two bars after the last. Underneath the cello has eight notes, over and over. It starts simply, gets faster and fancier, and calms down. Nobody knows what it was for. It may have been for the wedding of Bach’s oldest brother, Johann Christoph, who was his pupil.'],
      ['The Canon became famous in 1968', 'A French conductor, Jean-François Paillard, recorded Pachelbel’s canon slowly, with a lot of strings, in 1968. American radio stations played it, and couldn’t stop. It was in a film, Ordinary People, and then at every wedding. Its chords are in songs like Go West, and cellists get very bored with it.'],
    ],
    fits: 'Pachelbel, who lived from 1653 to 1706, was one of the best organists in Germany. His first wife and baby died of plague. He was a friend of Bach’s father, and through Christoph, who taught little Johann Sebastian, some of his style went into the greatest composer of the next age. He’s the best known of music’s one-hit wonders, and it isn’t fair on the rest of his work.',
    born: 'Nuremberg, Germany', works: 'Canon in D',
    know: ['Nobody played it until about 1970, and dozens of pop songs have borrowed its chords since.'],
  },
  'joseph-haydn': {
    text: 'He worked for one rich family for nearly 30 years, and, cut off from the world, as he said, had to be original.',
    stories: [
      ['He worked for a prince', 'Joseph Haydn was a wheelwright’s son who sang so well that he was taken to Vienna at about eight. He was thrown out when his voice broke, and the story is that he’d cut off another boy’s pigtail. He then worked for the Esterházy princes for nearly 30 years, in uniform, at a palace in a swamp. When the prince kept his players there too long, he wrote a symphony in which they leave one by one, blowing out their candles. The prince got the hint.'],
      ['He became a star in London', 'At 58 Haydn was free, and came to London, and was a star. He put a huge bang in the quiet part of a symphony. He heard Handel’s Messiah, and went home to write The Creation, in which light arrives with one great chord.'],
    ],
    fits: 'Haydn wrote 104 symphonies and 68 string quartets, and more or less settled what both should be. Mozart was his friend, and they played together. Beethoven was his pupil, and said that he’d learned nothing from him, which wasn’t true. The three of them made what we call the Classical style, clear and balanced and full of jokes. He died in Vienna in 1809, just after Napoleon had taken the city, and Napoleon put a guard on his door out of respect.',
    born: 'Rohrau, Austria', works: 'Surprise Symphony, The Creation, Trumpet Concerto',
    know: ['He’s called the father of the symphony, and of the string quartet.', 'His tune for the Austrian emperor is now Germany’s national anthem.', 'His skull was stolen, and didn’t get back to his body until 1954.'],
    remember: 'Papa Haydn, who taught Beethoven.',
  },
  'wolfgang-amadeus-mozart': {
    text: 'He was writing music at five, and playing to kings at six. He wrote more than 600 pieces and died at 35.',
    stories: [
      ['He toured Europe as a child', 'Wolfgang Amadeus Mozart could play at four and compose at five. His father, Leopold, took him and his sister Nannerl, who was very gifted too, round the courts of Europe for years. He sat on an empress’s lap. At 14 he heard a secret piece in the Sistine Chapel, and went away and wrote it all out.'],
      ['He wrote his great operas in Vienna', 'Mozart hated working for the archbishop in Salzburg, and was thrown out, with a kick. In Vienna he married Constanze, played billiards, and earned a lot, and it all went. In five years he wrote The Marriage of Figaro, Don Giovanni and Così fan tutte, with words by Lorenzo Da Ponte, and his people sound like people.'],
      ['He died before he finished his Requiem', 'In 1791 a stranger asked for a mass for the dead. He’d come from a count who meant to say that he’d written it himself. Mozart fell ill, and is said to have thought that it was for him. He died on 5 December, aged 35, before he’d finished. A pupil, Süssmayr, did the rest. He was buried in an ordinary grave, as most people were, and nobody knows quite where.'],
    ],
    fits: 'The story that Salieri poisoned him is from a play by Pushkin, and the film Amadeus. “Before God, your son is the greatest composer known to me,” Haydn told his father. Mozart wrote every kind of music there was, and was among the best at all of them. Beethoven came to Vienna hoping to have lessons, and arrived for good a year too late. After him, music was going to be more about the person who wrote it.',
    born: 'Salzburg, Austria', works: 'The Marriage of Figaro, Don Giovanni, The Magic Flute, Requiem',
  },
  'ludwig-van-beethoven': {
    text: 'He made music bigger, louder and more personal than it had ever been, and wrote much of his best when he couldn’t hear it.',
    stories: [
      ['He began to go deaf', 'Ludwig van Beethoven’s father drank, and would drag him out of bed to practise. He moved to Vienna from Bonn at 21, and was known for playing so wildly that strings broke. At about 27 his ears began to buzz. In 1802 he wrote a letter to his brothers, which he never sent, saying that he’d thought of ending his life, and that only his art had held him back.'],
      ['The Third and Fifth Symphonies', 'After that came Beethoven’s Third Symphony, far longer than any before it. He’d called it after Napoleon, and scratched the name out so hard that he tore the paper. Then there was the Fifth, with its four notes like a fist on a door. When he couldn’t hear any more, people wrote what they wanted to say to him in notebooks.'],
      ['He couldn’t hear the Ninth Symphony', 'In 1824, stone deaf, Beethoven put a choir in a symphony, with a poem that says that all people will be brothers. When it was over he was still facing the players. One of the singers turned him round to see the hats in the air.'],
    ],
    fits: 'Beethoven began as Haydn’s and Mozart’s heir, and ended somewhere that nobody had been. They had worked for princes. He’s supposed to have told one that there were thousands of princes, and only one Beethoven. After him composers were artists, with something to say. It frightened them as well: Brahms took 20 years over his first symphony. When he died, in 1827, perhaps 20,000 people followed him, and Schubert carried a torch.',
    born: 'Bonn, Germany', works: 'Symphonies 5 and 9, Moonlight Sonata, Für Elise',
    know: ['Ode to Joy is Europe’s anthem.'],
    remember: 'The Fifth starts with three short notes and a long one, which is V in Morse code.',
  },
  'gioachino-rossini': {
    text: 'He wrote 39 operas by the age of 37, then stopped, and spent the rest of his life eating well.',
    stories: [
      ['He wrote The Barber of Seville in three weeks', 'Gioachino Rossini is supposed to have said: “Give me a laundry list and I’ll set it to music.” He wrote The Barber of Seville at 23, in three weeks or less, and used an overture that he’d used before. The first night was awful. People hissed, a singer tripped and had a nosebleed, and a cat got on the stage. The next night people came to his house with torches to cheer him.'],
      ['He stopped writing operas at 37', 'Rossini ended with William Tell in 1829, four hours long. Then, at 37 and very rich, he stopped writing operas, and lived for nearly 40 years more. He’d been ill, and tastes were changing. He gave dinners in Paris, loved truffles, and wrote little piano pieces called Sins of My Old Age. They have titles like Asthmatic Study.'],
    ],
    fits: 'After Mozart, Rossini was opera, all over Europe. The French writer Stendhal said that Napoleon was dead, but that a new conqueror was being talked of from Moscow to Naples. He knew how to build up a tune, over and over, louder and louder, until the audience couldn’t sit still. Verdi and others took over in Italy. The gallop from William Tell has gone with horses ever since the Lone Ranger.',
    born: 'Pesaro, Italy', works: 'The Barber of Seville, William Tell, The Thieving Magpie',
    know: ['A steak, tournedos Rossini, is named after him.', 'He was born on 29 February.'],
    remember: 'The Lone Ranger rides to William Tell.',
  },
  'franz-schubert': {
    text: 'He wrote about 600 songs, some of them several in a day. Almost nobody outside his friends knew it, and he died at 31.',
    stories: [
      ['He wrote hundreds of songs', 'Franz Schubert was a schoolmaster’s son, small and plump, with glasses that he’s said to have slept in. At 17 he wrote a song in which a girl thinks about her lover at a spinning wheel. At 18 he wrote The Erl-King, about a father riding through the night with a dying child, and over 140 others in the same year. He lived in friends’ spare rooms, and they met in the evenings to hear what was new.'],
      ['He died at 31', 'Schubert caught syphilis at about 25, and knew that he might not live long. He gave just one concert of his own work, in March 1828. That year he wrote three great piano sonatas and a quintet, and in bed he corrected the proofs of Winterreise, 24 songs about a man walking away through the snow. In November he was dead, at 31.'],
    ],
    fits: 'Schubert had carried a torch at Beethoven’s funeral the year before he died, and the two are buried near each other. He made the song, a voice and a piano telling a story together, into something as serious as a symphony. Schumann and Brahms went on from there. His music kept being found in cupboards. The Unfinished Symphony was first played 37 years after he died, and nobody knows why he left it.',
    born: 'Vienna', works: 'Unfinished Symphony, Trout Quintet, Winterreise, Ave Maria',
  },
  'hector-berlioz': {
    text: 'A doctor’s son who fainted at the sight of the dissecting room, and wrote music on a huge scale.',
    stories: [
      ['He wrote a symphony about a woman he hardly knew', 'Hector Berlioz’s father wanted him to be a doctor, and he jumped out of the window of the dissecting room. In 1827 he saw an Irish actress, Harriet Smithson, as Ophelia in Hamlet. He hardly knew any English, and he fell madly in love. She wouldn’t answer his letters. So he wrote a symphony, in which an artist takes opium, dreams that he has killed the woman he loves, and is taken to the guillotine. She comes to his funeral as a witch.'],
      ['He married her', 'Two years later Harriet heard the symphony, understood that it was about her, and in 1833 they were married. It didn’t go well. In between Berlioz had been engaged to someone else. When she threw him over, he set off from Italy with pistols and a maid’s dress as a disguise, to kill everyone, and calmed down in Nice.'],
    ],
    fits: 'The Symphonie fantastique came out in 1830, only three years after Beethoven died, and it sounds as if a century had gone by. It tells a story, and one tune stands for a person, an idea that Liszt and Wagner used too. He wanted hundreds of players, with four brass bands in the corners. Paris thought that he was mad, and he lived by writing reviews. The Trojans, his great opera, wasn’t put on whole until long after his death.',
    born: 'La Côte-Saint-André, France', works: 'Symphonie fantastique, Requiem, The Trojans',
    know: ['He could play only the flute and guitar well.'],
  },
  'felix-mendelssohn': {
    text: 'A happy, rich and gifted child who had written a masterpiece at 16. He brought Bach’s music back to life.',
    stories: [
      ['He wrote great music as a teenager', 'Felix Mendelssohn’s grandfather was a famous Jewish thinker, and his father was a banker who had the children baptised. There were concerts at home on Sundays, with a hired orchestra, for him and his sister Fanny. He wrote his Octet at 16, and the overture to A Midsummer Night’s Dream at 17, with a donkey braying in it. The Wedding March came 16 years later. In 1829 he went to Scotland, was seasick on the way to Fingal’s Cave, and sent the first bars of The Hebrides home in a letter.'],
      ['He brought back Bach, and his sister composed too', 'At 20 Mendelssohn put on Bach’s St Matthew Passion in Berlin, and a great composer came back from the dead. Fanny was as gifted as he was. Their father told her that music could only be an ornament for her. Queen Victoria once sang one of Felix’s songs to him, and he had to own up that Fanny had written it. Fanny died of a stroke in May 1847. He cried out when he heard, and died six months later, at 38.'],
    ],
    fits: 'Mendelssohn was more like Mozart than like wild Berlioz, clear and light in a Romantic age. In England he was loved like nobody since Handel, and wrote Elijah for Birmingham. After he died Wagner attacked him for being a Jew, and the Nazis pulled down his statue in Leipzig. A new one stands there now. When you walk out of church to the Wedding March, that’s thanks to Queen Victoria’s eldest daughter, who chose it in 1858.',
    born: 'Hamburg, Germany', works: 'A Midsummer Night’s Dream, The Hebrides, Violin Concerto, Elijah',
    know: ['Hark! The Herald Angels Sing uses a tune of his.'],
    remember: 'The Wedding March is his. Here Comes the Bride is Wagner’s.',
  },
  'frederic-chopin': {
    text: 'Nearly everything he wrote was for the piano. He left Poland at 20 and never went back.',
    stories: [
      ['He left Poland for Paris', 'Frédéric Chopin had a French father and a Polish mother, and played for princes in Warsaw as a small boy. He left at 20. Weeks later the Poles rose against Russia, and were crushed. It’s said that the Revolutionary study came from the news. In Paris he taught rich ladies, dressed very well, and played so quietly that you had to lean in.'],
      ['He lived with the novelist George Sand', 'Chopin lived for nine years with Aurore Dudevant, a novelist who wore trousers, smoked cigars and called herself George Sand. She was six years older, and looked after him. They spent a winter in Majorca, and it rained. He was coughing, and the locals were afraid of catching it. It was there that he finished his Preludes. It ended badly, over her children. He died, probably of tuberculosis, in 1849, at 39.'],
    ],
    fits: 'Pianos had just become louder and richer in sound, and nobody understood them better than Chopin. He took Polish dances, the mazurka and the polonaise, and Italian singing, and made something of his own. His friend Franz Liszt played with great force, but Chopin played softly. His sister smuggled his heart to Warsaw in a jar, probably of brandy. The Nazis banned his music in Poland. He’s their national hero, and there’s a piano competition named after him every five years.',
    born: 'Żelazowa Wola, near Warsaw', works: 'Nocturnes, Études, Minute Waltz, Funeral March',
    know: ['He gave only about 30 public concerts in his life.', 'His body’s in Paris, and his heart’s in a church in Warsaw.'],
  },
  'robert-schumann': {
    text: 'He hurt his hand trying to become a great pianist, so he wrote for the piano instead. He ended his life in an asylum.',
    stories: [
      ['He married the pianist Clara Wieck', 'Robert Schumann gave up law to be a pianist, and ruined a finger, perhaps with a gadget to make it stronger. He fell in love with his teacher’s daughter, Clara Wieck, who was a star as a child. Her father threatened to shoot him. They went to court, and married the day before she was 21, in 1840. That year he wrote over 130 songs. She had eight children, and went on playing all over Europe. She composed too.'],
      ['He became very ill', 'Schumann signed his reviews with two names, Florestan for his wild side and Eusebius for the dreamy one. With “Hats off, gentlemen, a genius!” he told Germany about Chopin. Then he began to hear one note in his head that wouldn’t stop, and angels, and then demons. In February 1854 he walked out of the house and threw himself into the Rhine. He was pulled out. He asked to be locked up, and died in an asylum two years later.'],
    ],
    fits: 'Schumann was the most Romantic of them all: short pieces like pages from a diary, with names, codes and secrets. The year before he went into the asylum a boy of 20 with long fair hair had knocked at the door, and played. Schumann wrote that this was the one everybody had been waiting for. It was Brahms, who helped Clara with the children, and loved her all his life.',
    born: 'Zwickau, Germany', works: 'Carnaval, Scenes from Childhood, Dichterliebe',
    remember: 'Schumann, with an m, wrote for Clara. Schubert came first.',
  },
  'franz-liszt': {
    text: 'The first star of the piano. Women fought over his broken strings and coffee grounds.',
    stories: [
      ['Crowds went wild for him', 'Franz Liszt’s father worked for the same Hungarian princes that Haydn had served. At 20 he heard the violinist Paganini, and decided to do that on the piano. He practised for up to 14 hours a day. He turned the piano sideways, so that people could see his face, and played whole concerts alone, which hardly anybody had. Women fought over his handkerchiefs and gloves.'],
      ['He gave up touring', 'At 35 Liszt gave up touring. He ran the music at Weimar, and put on other people’s work, such as Wagner’s Lohengrin, when nobody else would. A Polish princess left her husband for him, and the Church stopped them from marrying. He took minor holy orders, and wore black. In his seventies he was writing strange, bare little pieces that don’t seem to belong to any key.'],
    ],
    fits: 'Liszt more or less invented the solo recital, and the symphonic poem, a piece for orchestra that tells a story. He gave away most of what he earned, to flood victims, to Beethoven’s statue, and in free lessons to hundreds of people. One of his daughters, Cosima, left her husband for Wagner, and Liszt ended up in his son-in-law’s shadow. He died in Bayreuth in 1886, during Wagner’s festival. Debussy and Bartók both pointed back to him.',
    born: 'Raiding, now in Austria', works: 'Hungarian Rhapsodies, Liebestraum, La Campanella',
    know: ['The fuss was called Lisztomania, long before the Beatles.', 'He became a sort of priest, and taught for nothing.'],
  },
  'richard-wagner': {
    text: 'He wrote the words as well as the music of his operas, and built a theatre at Bayreuth just for them.',
    stories: [
      ['He was often on the run', 'Richard Wagner owed money all over Europe, and once left Riga over the border by night, with his wife and an enormous dog. A storm at sea helped to give him The Flying Dutchman. In 1849 he was in the rising in Dresden, and had to spend over ten years abroad. He began The Ring, about a cursed ring, gods, dwarfs and a dragon, and broke off in the middle for 12 years. In that time he wrote Tristan and Isolde, which begins with a chord that nobody can quite explain.'],
      ['The King of Bavaria paid for his operas', 'When Wagner was 50 and hiding from the people he owed, a message came from the new King of Bavaria. Ludwig II was 18, and wanted to pay for everything. He later built fairy-tale castles with scenes from the operas on the walls. In 1876 The Ring was put on whole at Bayreuth, in a theatre where the orchestra is out of sight and the lights go down. Both were new.'],
    ],
    fits: 'Before Wagner, the action in an opera stopped for songs. In his it hardly stops, and every person, sword and idea has its own tune, which film music still does. He was also vain, a cheat, and wrote a hateful pamphlet about Jews in music. Hitler was a friend of his family and came to Bayreuth every year. So people have never agreed on what to do about him. Verdi, born in the same year, 1813, was everything that he wasn’t. A lot of modern music starts with people trying to get away from Wagner.',
    born: 'Leipzig, Germany', works: 'The Ring, Tristan and Isolde, Parsifal',
    know: ['The Ring lasts about 15 hours, over four nights.', 'Here Comes the Bride is from Lohengrin.'],
  },
  'giuseppe-verdi': {
    text: 'An innkeeper’s son whose operas made him the hero of a country that was just being born.',
    stories: [
      ['His wife and children died, and then he was famous', 'Giuseppe Verdi, an innkeeper’s son, was turned down by the music college in Milan, which is now named after him. In two years his wife and both of his small children died. He said that he’d never write again. A manager pushed some words into his hand, and he said that it fell open at “Va, pensiero”, “Fly, thought, on golden wings”, sung by the Jews in exile. Nabucco, in 1842, made him famous.'],
      ['Three great operas in three years', 'Between 1851 and 1853 came Verdi’s Rigoletto, about a hunchbacked jester; Il trovatore, with its gypsies and anvils; and La traviata, about a courtesan dying of tuberculosis. He lived with a singer, Giuseppina, before they were married, and people talked, so he knew what that was like. Aida was written for Cairo, and is often put on with real animals.'],
    ],
    fits: 'Italy was a lot of small states, some ruled by Austria, and it became one country in 1861. People found their own feelings in his choruses, and he was put in the first parliament, though he’d rather have been on his farm. He’d stopped, when friends got him to write Otello at 73 and Falstaff at 79, and they’re perhaps his best. In 1901 huge crowds sang “Va, pensiero” as he was taken to his grave. Puccini, as a young man, had walked miles to hear Aida.',
    born: 'Le Roncole, near Parma', works: 'La traviata, Rigoletto, Aida, Nabucco',
    know: ['People shouted “Viva Verdi” in the street because it also stood for Victor Emmanuel, King of Italy.', 'He told singers to keep La donna è mobile secret, so that nobody would be whistling it before the first night.', 'He wrote Falstaff at nearly 80.'],
    remember: 'Giuseppe Verdi is Joe Green.',
  },
  'johann-strauss-ii': {
    text: 'The Waltz King of Vienna. His father, also a composer, wanted him to work in a bank.',
    stories: [
      ['His father didn’t want him to be a musician', 'Johann Strauss’s father, also Johann, ran the best dance band in Vienna, and wrote the Radetzky March. He wanted his son to be a banker, and is said to have whipped him when he heard him practising. The boy had lessons in secret from a man in his father’s orchestra. At 18 he put on his own concert, against his father’s wishes. “Good night, father Strauss. Good morning, son Strauss,” said one paper.'],
      ['The Blue Danube', 'Strauss wrote The Blue Danube in 1867 for a men’s choir, with silly words about the times. The orchestra version was a hit in Paris that summer. He’d play his violin and conduct with the bow. In Boston, in 1872, he had 100 assistants to help him lead a gigantic choir. Women asked for a bit of his hair, and the story is that his servant gave them some from his black dog.'],
    ],
    fits: 'The waltz had begun among country people, and was thought indecent, because you held each other. Strauss made it into something you could listen to as well. Austria had lost its wars, and Vienna danced. Brahms and Wagner both admired him. His operetta Die Fledermaus is put on every New Year’s Eve. In 1968 Stanley Kubrick had a space station turn to The Blue Danube, and it’s hard to hear it now without thinking of that.',
    born: 'Vienna', works: 'The Blue Danube, Die Fledermaus, Tales from the Vienna Woods',
    know: ['In Boston in 1872 he conducted about 1,000 players and many more singers.'],
    remember: 'He isn’t related to Richard Strauss.',
  },
  'johannes-brahms': {
    text: 'He took over 20 years to finish his first symphony, because he could hear Beethoven marching behind him.',
    stories: [
      ['He loved Clara Schumann', 'Johannes Brahms’s father played in the bars of Hamburg, and he earned money at the piano as a boy too. At 20 he met Robert and Clara Schumann. When Robert was taken to the asylum, he moved in to help with the children. He was in love with Clara, who was 14 years older. After Robert died, they went on holiday together, and decided something, and he left. They wrote to each other for 40 years. He died 11 months after her.'],
      ['He was afraid of being compared with Beethoven', 'Everybody was waiting for Brahms’s First Symphony. “You have no idea how it feels to hear behind you the footsteps of a giant like Beethoven,” he said. It took him until he was 43. When people said that the big tune in the last part sounded like the Ninth, he said that any fool could see that. He grew a huge beard, wore his trousers too short, and gave sweets to children, and help to people like Dvořák.'],
    ],
    fits: 'There was a war on in music. Wagner and Liszt thought that the symphony had had its day, and wanted stories and theatre. Brahms thought that there was still plenty to say in the old forms. A German Requiem, written around the time of his mother’s death, comforts the living and doesn’t frighten them. He seemed to be the last of a line, and then Schoenberg, the great modernist, said that he’d learned from him. His lullaby is in every musical box.',
    born: 'Hamburg, Germany', works: 'A German Requiem, Hungarian Dances, Violin Concerto',
    know: ['He burned far more music than he let anyone see.'],
    remember: 'The third of the three Bs: Bach, Beethoven and Brahms.',
  },
  'camille-saint-saens': {
    text: 'He could play any of Beethoven’s piano sonatas from memory at ten. He lived long enough to write for the cinema.',
    stories: [
      ['A child genius who knew about everything', 'Camille Saint-Saëns was playing the piano at two, and at ten gave a concert in Paris and offered to play any Beethoven sonata from memory. He also wrote about maths, stars, Roman theatres and much else. Berlioz said that he knew everything, but lacked inexperience. Both of his little sons died within six weeks of each other. A few years later he walked out of a hotel on holiday, and never lived with his wife again.'],
      ['The Carnival of the Animals was a joke', 'In February 1886 Saint-Saëns was on holiday in Austria, and should have been working on his great Organ Symphony. He wrote a joke for his friends. It has tortoises that dance the can-can very slowly, an elephant on the double bass, fossils, and pianists doing their scales. He wouldn’t have it printed until he’d died. Only The Swan got out.'],
    ],
    fits: 'Saint-Saëns had helped to give France its own concert music, when everything was opera. He taught Fauré, who taught Ravel. He was born when Chopin was 25, and died in 1921, when there was jazz in Paris. He couldn’t stand Debussy, and ended up as the grumpy old man of music. He wrote one of the first film scores, in 1908. He’d have been horrified to know that it’s the animals he’s remembered for.',
    born: 'Paris', works: 'The Carnival of the Animals, Danse macabre, Organ Symphony',
    know: ['He wouldn’t let the Carnival be played while he was alive, but for The Swan, because he thought it would make him look silly.'],
  },
  'georges-bizet': {
    text: 'Carmen shocked people and did badly. He died three months after it opened, at 36, and never knew what it became.',
    stories: [
      ['People were shocked by Carmen', 'Georges Bizet was asked for an opera for a theatre in Paris where families went, and where engaged couples met. He chose a story about a girl from a cigarette factory who smokes, fights, takes up with a soldier, throws him over for a bullfighter, and is stabbed. The chorus said that they couldn’t act and sing at once. The manager was worried about having a murder on his stage. On 3 March 1875 the last act was met with silence.'],
      ['He died three months later', 'Carmen wasn’t quite a flop, but the papers said that it was filthy, and that there were no tunes. Bizet, who had always had a bad throat, went for a swim in the Seine, and had two heart attacks. He died on the night of Carmen’s 33rd performance. The singer playing her is said to have felt something as she turned up the card for death. Within a few months Vienna had put it on, and the world followed.'],
    ],
    fits: 'Bizet was only 36, and had been brilliant since he was a child. He’d never been to Spain, and one of his best tunes, the Habanera, turned out to be by someone else. Opera had been about gods and duchesses. After Carmen, poor people with knives came in, and Puccini learned from it. Tchaikovsky said that in ten years it’d be the most popular opera in the world. It has never been far off.',
    born: 'Paris', works: 'Carmen, The Pearl Fishers, L’Arlésienne',
    know: ['The duet from The Pearl Fishers is often voted Britain’s favourite.'],
  },
  'modest-mussorgsky': {
    text: 'An army officer who drank himself to death, and left most of his music unfinished. Friends tidied it up, perhaps too much.',
    stories: [
      ['Pictures at an Exhibition', 'Modest Mussorgsky was a smart young officer who left the army for music, and then lost his money when the serfs were freed, and worked as a clerk. In 1873 his friend, the artist Viktor Hartmann, died at 39. He went to a show of his pictures, and in about three weeks wrote Pictures at an Exhibition. You hear him walking from one to the next. There’s an ox cart, chicks in their shells, a witch’s hut on hen’s legs, and the Great Gate of Kiev, which was never built.'],
      ['His opera about a guilty tsar', 'Mussorgsky’s Boris Godunov is an opera about a tsar who has killed a child to get the throne, and is going mad. The real hero is the crowd. The theatre turned it down at first, as there was no big part for a woman. He drank more and more. In 1881 Repin painted him in hospital, in a dressing gown, with wild hair and a red nose. He died days later, at 42.'],
    ],
    fits: 'Mussorgsky was one of the Five, with Balakirev, Borodin, Cui and Rimsky-Korsakov, who wanted Russian music to come from Russia and not from Germany. He thought that music should talk the way people do. Rimsky-Korsakov finished and smoothed out his work, and thought that he was putting mistakes right. Later people went back to what he’d written, and saw that the mistakes were the point. Debussy and Shostakovich learned a lot from him.',
    born: 'Karevo, Russia', works: 'Pictures at an Exhibition, Boris Godunov, Night on Bald Mountain',
  },
  'pyotr-ilyich-tchaikovsky': {
    text: 'He wrote the best-loved ballets there are, and symphonies full of feeling.',
    stories: [
      ['A bad marriage, and a rich widow', 'Pyotr Tchaikovsky was a clerk in the Ministry of Justice who went to music college at 22. In 1877 he had a strange year. A student whom he hardly knew wrote to say that she loved him. He was gay, and afraid of gossip, and he married her. He left her in weeks. At the same time a rich widow, Nadezhda von Meck, began to send him money, so long as they never met. They wrote over 1,000 letters. Once they passed each other by accident, and he raised his hat.'],
      ['Swan Lake and The Nutcracker', 'Dance music had been hack work. Tchaikovsky made it as good as a symphony. Swan Lake did badly in 1877, and only worked when it was done again after he’d died. Then came The Sleeping Beauty, and The Nutcracker, for which he had a new instrument, the celesta, brought from Paris in secret. He thought that it was much worse than The Sleeping Beauty.'],
      ['He died after his last symphony', 'Tchaikovsky’s last symphony, the Pathétique, ends by fading out into the dark. He conducted it on 28 October 1893, and nine days later he was dead, probably of cholera from a glass of water. People have wondered ever since.'],
    ],
    fits: 'A group of composers in St Petersburg, called the Five, thought that Tchaikovsky’s music wasn’t Russian enough. People in the West thought it too Russian. It has something of both, and wonderful tunes. Critics used to be sniffy about so much feeling. The public never minded. He came to New York for the opening of Carnegie Hall in 1891. Rachmaninoff was his heir, and Stravinsky, who saw him once as a boy, loved him too.',
    born: 'Votkinsk, Russia', works: 'Swan Lake, The Nutcracker, 1812 Overture, Romeo and Juliet',
    know: ['He didn’t think much of The Nutcracker, or the 1812, which has real cannons in it.'],
  },
  'antonin-dvorak': {
    text: 'A butcher’s son from a village in Bohemia. He put the songs and dances of his country into his music.',
    stories: [
      ['Brahms helped him to become known', 'Antonín Dvořák’s father was a butcher and innkeeper. He played the viola in a theatre in Prague for years, very poor. Three of his children died within two years. In the 1870s he won a state prize for young artists. Brahms was a judge. He told his own publisher about him, and later even corrected his proofs. The Slavonic Dances were a hit all over Europe.'],
      ['He went to America', 'In 1892 Dvořák was asked to run a music school in New York, for many times his old pay. A Black student, Harry Burleigh, sang him spirituals, and Dvořák told the papers that the future of American music lay in them. Some people were shocked. In the New World Symphony he used that sort of tune, though all of them are his own. He was homesick, too, and spent the summer in a Czech village in Iowa. When he got tired of New York he went to look at the trains.'],
    ],
    fits: 'The Czechs were ruled from Vienna, and their language was looked down on. With Smetana before him, he showed that their music could stand with anyone’s. The Cello Concerto was the last big thing that he wrote in America. “Why on earth didn’t I know that one could write a cello concerto like this?” said Brahms. Goin’ Home, which people think is an old spiritual, was made out of his slow tune by a pupil.',
    born: 'Nelahozeves, now in the Czech Republic', works: 'New World Symphony, Rusalka, Cello Concerto',
    know: ['Neil Armstrong took a recording of it to the Moon.'],
    remember: 'The Hovis advert, with the boy and his bicycle, used the slow movement.',
  },
  'edvard-grieg': {
    text: 'He put Norway’s mountains, trolls and folk tunes into music.',
    stories: [
      ['He wrote the music for the play Peer Gynt', 'Edvard Grieg was a small man from Bergen, with one good lung and a toy frog in his pocket for luck. The playwright Henrik Ibsen asked him for music for Peer Gynt, about a liar who runs off to the trolls, to the desert, and home to the girl who has waited all her life. In the Hall of the Mountain King, he said, “reeks of cow turds”, it was so Norwegian. It creeps up on you, and gets faster and faster.'],
      ['His only piano concerto', 'Grieg wrote his only piano concerto at 24, on holiday with his wife and baby girl, who died the next year. He took it to Liszt, who played it straight off from the page, and told him to keep going. Most of what he wrote was much smaller, 66 Lyric Pieces for the piano, many of them from a hut by the water.'],
    ],
    fits: 'Norway had been joined to Denmark and then Sweden for centuries, and became a country of its own in 1905, two years before he died. Grieg used the dances and fiddle tunes of its country people in his music. Debussy was rude about him, called his music a pink sweet full of snow, and learned from his chords. He refused to conduct in Paris, because of how it had treated the Jewish officer Dreyfus.',
    born: 'Bergen, Norway', works: 'Peer Gynt, Piano Concerto, Holberg Suite',
    know: ['His great-grandfather was a Scot.', 'His ashes are in a rock face above a fjord.'],
    remember: 'Morecambe and Wise played his concerto: all the right notes, but not in the right order.',
  },
  'nikolai-rimsky-korsakov': {
    text: 'A naval officer who taught himself out of the textbooks after he’d been made a professor of music.',
    stories: [
      ['A sailor who became a music professor', 'Nikolai Rimsky-Korsakov went into the navy at 12, and wrote part of his first symphony on a ship. At 27 he was asked to teach at St Petersburg, and said later that he hadn’t even known the names of the chords. So he kept one lesson ahead of his students, and ended up writing the textbook.'],
      ['Scheherazade and The Flight of the Bumblebee', 'In 1888 Rimsky-Korsakov wrote about the sultan who kills a new wife every morning, until one tells him a story, and stops at the best part. She’s the violin, and he’s the growling brass. You can hear Sinbad’s ship, and it’s done by a man who knew the sea. The Bumblebee comes from an opera in which a prince is turned into a bee so that he can go and sting his aunts.'],
    ],
    fits: 'Rimsky-Korsakov was the youngest of the Five, a group of composers who wanted Russian music to sound Russian, and outlived most of them. He finished what Mussorgsky and Borodin had left, and without him we mightn’t have it. In 1905 he backed his students when they rose against the tsar, and was sacked. His last opera, The Golden Cockerel, made fun of a stupid king, and got into trouble with the censors. He knew better than anyone how to make an orchestra glitter, and taught it to Stravinsky, whose Firebird is full of him.',
    born: 'Tikhvin, Russia', works: 'Scheherazade, Flight of the Bumblebee, Capriccio espagnol',
    know: ['He was one of the Five, who wanted Russian music to sound Russian.', 'He saw notes as colours.'],
  },
  'edward-elgar': {
    text: 'A shopkeeper’s son who taught himself, and was over 40 before he was famous.',
    stories: [
      ['He put his friends into the Enigma Variations', 'Edward Elgar’s father had a music shop in Worcester. He taught violin, and ran the band at a lunatic asylum. His wife, Alice, was a major-general’s daughter, whose family thought that he was beneath her. One evening in 1898 he was playing about at the piano, and she liked the tune. He did it as each of their friends would. There’s one who stammers, one who bangs the door, and a bulldog that falls in the river. Nimrod is his friend Jaeger, who talked him out of giving up.'],
      ['Land of Hope and Glory, and the Cello Concerto', 'Elgar said that he’d got a tune that would knock ’em flat. It’s from the first Pomp and Circumstance March, and Edward VII is said to have thought that it should have words. In the First World War Elgar came to dislike the words. In 1919 he wrote the Cello Concerto, sad and bare, and the first night went badly. Alice died the next year, and he hardly wrote again. Jacqueline du Pré’s record in 1965 made it famous.'],
    ],
    fits: 'Elgar was the first great English composer since Purcell, 200 years before, and was self-taught, a Catholic and a shopkeeper’s son. He looked like a colonel, and never stopped feeling like an outsider. He was one of the first to record his own work, and opened the studios at Abbey Road in 1931. Vaughan Williams and Holst came next, and went to folk songs, which he had no use for.',
    born: 'Broadheath, near Worcester', works: 'Enigma Variations, Cello Concerto, Pomp and Circumstance',
    know: ['Nobody’s ever solved the enigma, a hidden tune that he said goes with the main one.', 'He was on the £20 note.'],
    remember: 'Nimrod, one of his Variations, is played at the Cenotaph.',
  },
  'giacomo-puccini': {
    text: 'He wrote about love, poverty and early deaths, with tunes that everyone can hum.',
    stories: [
      ['Operas about ordinary people', 'Giacomo Puccini’s family had run the music in Lucca for generations. Then he heard Aida, and wanted to write operas. He’d been a poor student in Milan, and La bohème, in 1896, is about that sort of life. A seamstress and a poet meet when her candle goes out. She dies of tuberculosis, and he’s the last to notice. In Tosca a singer kills the chief of police and jumps off a castle.'],
      ['The first night of Madama Butterfly went badly', 'The first night of Puccini’s Madama Butterfly at La Scala, in 1904, was a disaster. People mooed and shouted. He cut it, changed it, and three months later it was a triumph. It’s about a girl of 15 in Nagasaki who marries an American sailor and waits three years for him to come back. He liked fast cars, fast boats and shooting ducks, and he liked other women. His wife wrongly accused a maid, who killed herself.'],
    ],
    fits: 'Puccini had smoked all his life, and died after treatment for throat cancer in Brussels in 1924. He hadn’t finished Turandot, about a cruel princess with three riddles. He couldn’t work out how to make her love anyone. He’s the last of the line that goes from Monteverdi through Rossini and Verdi, and hardly an opera since has been as popular. Musicals have learned a lot from him: Miss Saigon is Butterfly, and Rent is La bohème.',
    born: 'Lucca, Italy', works: 'La bohème, Tosca, Madama Butterfly, Turandot',
    know: ['He died before he’d finished Turandot. At the first night the conductor stopped where he had stopped, and put down his baton.', 'Nessun dorma, sung by Pavarotti, was the tune of the 1990 World Cup.'],
  },
  'gustav-mahler': {
    text: 'He was famous as a conductor, and wrote his enormous symphonies in his summer holidays.',
    stories: [
      ['He conducted all year and composed in summer', 'Gustav Mahler was one of 14 children of a Jewish distillery owner, and many of them died young. He became the most famous conductor in Europe. He turned Catholic so that he could run the Vienna opera, and ran it like a tyrant, and it was never better. That left the summer. He had huts built by lakes to compose in, and nobody was allowed to make a noise.'],
      ['The sad year of 1907', 'Mahler told Sibelius that a symphony must be like the world, and hold everything. His have cowbells, a hammer, nursery rhymes, and in the Eighth about 1,000 people. In 1907 he left Vienna, his daughter Maria died at four, and a doctor told him that his heart was bad. His wife, Alma, had given up composing because he asked her to. She fell for an architect. Mahler wrote cries to her all over the pages of his Tenth, and died in 1911, at 50.'],
    ],
    fits: 'Mahler stands at the end of the line of great Viennese symphonies, from Haydn on, and things are cracking. He said that he was three times without a home: as a Bohemian in Austria, as an Austrian among Germans, and as a Jew anywhere. The Nazis banned him. In the 1960s Leonard Bernstein recorded all of them, and people felt that he’d been writing about them. The film Death in Venice used the slow part of the Fifth.',
    born: 'Kaliště, now in the Czech Republic', works: 'Symphonies 2, 5 and 8, Das Lied von der Erde',
    know: ['He once went for a four-hour walk with Sigmund Freud.'],
    remember: '“My time will come,” he said, and it did, 50 years later.',
  },
  'claude-debussy': {
    text: 'He threw out the old rules and wrote music like light on water.',
    stories: [
      ['He broke the rules of music', 'Claude Debussy’s father kept a china shop, and went to prison after the Paris Commune. He was a nightmare at the music college. Asked what rule he followed, he’s said to have answered: “My own pleasure.” In 1889 he heard a gamelan from Java, all gongs, at the Paris exhibition where the Eiffel Tower was new. Five years later came the Prélude, about a faun on a hot afternoon, with a flute that slides down and up, and doesn’t seem to be in any key.'],
      ['His love affair, his daughter and La mer', 'Debussy left his first wife for a singer, Emma Bardac, and the wife shot herself, and lived. Many friends dropped him. He went to Eastbourne with Emma, and finished La mer there in 1905. They had a daughter, Chouchou, and he wrote Children’s Corner for her. He died of cancer in March 1918, as German shells were falling on Paris. She died the next year.'],
    ],
    fits: 'The German music of the time built up to loud, clear endings. Debussy’s seems to float. He’d loved Wagner, and then had to escape from him. The composer Pierre Boulez said that modern music was awakened by Debussy’s Prélude à l’après-midi d’un faune. He’s put with Monet and the Impressionists, and hated it. Ravel is always named with him. Jazz pianists like Bill Evans took his chords, and film composers took the rest.',
    born: 'Saint-Germain-en-Laye, near Paris', works: 'Clair de lune, La mer, Prélude à l’après-midi d’un faune',
    know: ['He hated being called an Impressionist.', 'Golliwog’s Cakewalk makes fun of Wagner.'],
    remember: 'Clair de lune is French for moonlight.',
  },
  'richard-strauss': {
    text: 'He wrote huge, brilliant pieces for the orchestra, and operas that shocked people.',
    stories: [
      ['His music shocked people', 'Richard Strauss’s father was one of the best horn players in Germany, and hated Wagner. By 25 Strauss was famous for Don Juan, a piece that tells a story with a huge orchestra. The sunrise that begins Also sprach Zarathustra, after the book by Nietzsche, is the music from the film 2001. In 1905 came Salome, who asks for John the Baptist’s head and kisses it. The Kaiser said that it would do him a lot of harm. Strauss said that the harm had paid for his villa.'],
      ['He worked for the Nazis, and protected his family', 'Strauss was nearly 70 when Hitler came to power, and let himself be put in charge of music. He had to go in 1935 over a letter to his Jewish writer, Stefan Zweig. His son’s wife, Alice, was Jewish. He used his name to keep her and his grandsons alive. He drove to the gates of a camp to ask for her grandmother, and was turned away.'],
    ],
    fits: 'Music went off in other directions with Schoenberg and Stravinsky, and he went back, to the waltzes and wigs of Der Rosenkavalier. When the opera houses had been bombed he wrote Metamorphosen for 23 strings, and then, at 84, the Four Last Songs. The last asks whether this is perhaps death. When he was dying he told Alice that it was just as he’d composed it 60 years before. After him nobody in Germany wrote like that again.',
    born: 'Munich, Germany', works: 'Also sprach Zarathustra, Salome, Der Rosenkavalier, Four Last Songs',
    know: ['For a time he worked for the Nazis’ music office. He had a Jewish daughter-in-law to protect.', 'He told American soldiers at his door in 1945: “I am the composer of Rosenkavalier.”'],
    remember: 'He isn’t related to the Waltz King.',
  },
  'jean-sibelius': {
    text: 'His music stood for Finland while it was still ruled by Russia.',
    stories: [
      ['Finlandia became a song of freedom', 'Finland had belonged to Russia since 1809. In 1899 the tsar took away more of its freedom. Jean Sibelius, a doctor’s son who had grown up speaking Swedish, wrote music for a show in aid of the newspapers. The last piece, with its growling brass and then a hymn, was so stirring that it sometimes had to be played under other names.'],
      ['He burned his last symphony', 'Sibelius drank and spent too much, and had to have a tumour cut from his throat. He moved to a house in the woods, Ainola, named after his wife, Aino, and there was no running water because the noise of the pipes would put him off. His seventh and last symphony is all in one piece. The Eighth was promised for years. One day in the 1940s he burned a basket of papers in the stove, and Aino said that he was calmer after that. He lived until 1957.'],
    ],
    fits: 'Sibelius told Mahler that what he liked in a symphony was its strictness, with everything growing out of a few notes, and Mahler said just the opposite. In Britain and America he was put next to Beethoven, and in Germany he was laughed at. Finland became independent in 1917, and he’d been part of it, along with the old poems in the Kalevala. Finnish composers have had the problem of coming after him ever since.',
    born: 'Hämeenlinna, Finland', works: 'Finlandia, Violin Concerto, Symphonies 2 and 5',
    know: ['The great tune of the Fifth came to him as he saw 16 swans fly over.', 'Finland flies its flag on his birthday.'],
  },
  'erik-satie': {
    text: 'An odd man who dressed in grey velvet, lived in one room that he let nobody into, and wrote music with jokes all over it.',
    stories: [
      ['He bought seven identical velvet suits', 'Erik Satie was thrown out of the music college in Paris, where a teacher called him the laziest student. He played the piano at a cabaret in Montmartre, the Chat Noir. At 22 he wrote three Gymnopédies, slow and bare, like nothing else at the time. He started a church with one member. He had one love affair, with the painter Suzanne Valadon, for six months. Then he bought seven identical velvet suits, and wore nothing else for years.'],
      ['His strange titles and rude postcard', 'Satie moved to a poor suburb, and walked ten kilometres into Paris and back, with a hammer in his pocket. At 39 he went back to school. His pieces have names like Three Pieces in the Shape of a Pear, and notes such as “like a nightingale with toothache”. In 1917 he worked on a ballet, Parade, with Picasso and Cocteau, for typewriter, siren and pistol. It ended in court, because he’d sent a critic a rude postcard.'],
    ],
    fits: 'Everyone else in Paris was in love with Wagner, and wanted more. Satie wanted something much simpler. Debussy was his friend, and orchestrated two of the Gymnopédies. He wrote what he called furniture music, not to be listened to, and was cross when people sat still for it. That was over 50 years before Brian Eno’s ambient music. He drank, and died of liver disease in 1925. John Cage and Philip Glass both learned from him.',
    born: 'Honfleur, France', works: 'Gymnopédies, Gnossiennes, Parade',
    know: ['One piece, Vexations, is to be played 840 times, which takes about 18 hours.'],
  },
  'ralph-vaughan-williams': {
    text: 'He went round villages writing down folk songs before they were forgotten, and they run all through his music.',
    stories: [
      ['He collected folk songs', 'In December 1903 Ralph Vaughan Williams went to tea in an Essex village, and a labourer called Mr Potiphar sang him Bushes and Briars. He felt as if he’d always known it. He went out on his bicycle and collected over 800 songs, from fishermen, travellers and people in workhouses, just as they were dying out. Some of the tunes are hymns now, because he edited the English Hymnal.'],
      ['The Lark Ascending, and the First World War', 'Vaughan Williams wrote The Lark Ascending in 1914, after a poem by George Meredith. That autumn he joined up, although he was nearly 42. He carried the wounded in France, and later was an artillery officer, and the guns made him deaf in old age. When it was played after the war people heard a world that had gone. His Third Symphony isn’t about lambs, he said, but about the evenings in France, with a bugler practising.'],
    ],
    fits: 'Vaughan Williams had had lessons from Ravel, who said that he was the only pupil who didn’t write Ravel’s music. With his friend Holst he gave England a sound of its own, from folk songs and the Tudors. Somebody rude called it cow-pat music. His Fourth Symphony, from the 1930s, is so angry that people were stunned. “I don’t know whether I like it, but it’s what I meant,” he said. He finished his Ninth at 85, and died just before it was to be recorded.',
    born: 'Down Ampney, Gloucestershire', works: 'The Lark Ascending, Fantasia on a Theme by Thomas Tallis, nine symphonies',
    know: ['He was Charles Darwin’s great-nephew.', 'He joined up at 41, and drove ambulances in the First World War.'],
    remember: 'The Lark Ascending is often top of Classic FM’s Hall of Fame.',
  },
  'sergei-rachmaninoff': {
    text: 'A very tall man with very big hands, one of the best pianists there’s been. He left Russia after the Revolution.',
    stories: [
      ['A doctor helped him to write again', 'Sergei Rachmaninoff’s father gambled and drank away the family’s estates. His first symphony, in 1897, was played so badly, perhaps by a drunk conductor, that he hid on the stairs. A critic said that it’d be admired in hell. He couldn’t write for three years. A Dr Dahl saw him every day, put him half asleep, and told him that he’d write an excellent concerto. He did.'],
      ['He left Russia after the Revolution', 'In December 1917, after the Revolution, Rachmaninoff took his family over the border into Finland on an open sledge, with a few suitcases. He’d composed most of what he was going to. In America he had to be a pianist to live, and did it for 25 years. He was nearly two metres tall and never smiled. Stravinsky called him a six-and-a-half-foot scowl. He built a house in Switzerland, with a garden, so that it’d be a little like Russia.'],
    ],
    fits: 'Rachmaninoff was the last of the Russian Romantics, after Tchaikovsky, who’d told him that he had a future. By the time he died, in Beverly Hills in 1943, critics thought that he’d been out of date for 40 years. A music dictionary said that he wouldn’t last. In 1945 the film Brief Encounter had the Second Concerto all through it, and he has never been away.',
    born: 'Near Novgorod, Russia', works: 'Piano Concerto No. 2, Rhapsody on a Theme of Paganini, Vocalise',
    remember: 'He could stretch over 12 white notes.',
  },
  'gustav-holst': {
    text: 'He taught at a girls’ school in Hammersmith for nearly 30 years, and wrote The Planets at weekends.',
    stories: [
      ['He wrote The Planets in his spare time', 'Gustav Holst had a bad arm and couldn’t play the piano for long, so he played the trombone in theatres and seaside bands. From 1905 he taught at St Paul’s Girls’ School, and it built him a soundproof room. He wrote The Planets there between 1914 and 1916. A friend had told him about horoscopes on holiday. Mars, with its marching five beats, was more or less done before the war broke out.'],
      ['The ending of The Planets', 'At the end of The Planets the women’s choir is in a room outside, and a door is closed very slowly, until you can’t tell if they’re still singing. The first time it was played, in September 1918, for friends, the cleaners danced in the corridors to Jupiter. It made Holst famous, and he hated that, and wouldn’t sign autographs.'],
    ],
    fits: 'Holst was a great friend of Vaughan Williams, and they showed each other everything. He collected folk songs, learned Sanskrit so that he could set Hindu poems, and never wrote anything like The Planets again. He thought that Egdon Heath was his best, and it’s hardly ever played. If you’ve seen Star Wars you’ll know something like Mars. He was born von Holst, and dropped the “von” in the war.',
    born: 'Cheltenham', works: 'The Planets, St Paul’s Suite, In the Bleak Midwinter',
    know: ['There’s no Earth in it, and no Pluto, which hadn’t been found.', 'I Vow to Thee, My Country uses the tune from Jupiter.', 'The planets are the ones in astrology, not astronomy.'],
    remember: 'Mars is the bringer of war, and Jupiter of jollity.',
  },
  'maurice-ravel': {
    text: 'A small, neat, private man who polished every note.',
    stories: [
      ['A perfectionist who drove a lorry in the war', 'Maurice Ravel’s father was a Swiss engineer, and his mother was Basque and sang him Spanish songs. Stravinsky called him the most perfect of Swiss watchmakers. He was very small, and dressed like a dandy. He failed to win the big student prize five times, and it was such a scandal that the head of the college had to go. He tried to be a pilot in the war, was turned down, and drove a lorry called Adélaïde near Verdun. In Le tombeau de Couperin each piece is for a friend who was killed.'],
      ['Boléro, and the illness that stopped him', 'In 1928 a dancer asked Ravel for a ballet. He took one tune, over a drum that never changes, and did it for 15 minutes with more and more instruments. The story is that a woman at the first night shouted that he was mad. “That lady understood,” he said. Torvill and Dean skated to it in 1984. A few years after he wrote it his brain began to go. He could hear music in his head, and couldn’t write it down. An operation in 1937 didn’t work.'],
    ],
    fits: 'Ravel’s name is usually put beside Debussy’s, but Debussy’s music is soft and blurred, and Ravel’s is clear and exact. He could take a piano piece and make an orchestra blaze with it, his own or other people’s, such as Mussorgsky’s Pictures. In America he went to hear jazz with Gershwin, who asked for lessons. Why be a second-rate Ravel, he’s said to have answered, when you’re a first-rate Gershwin?',
    born: 'Ciboure, near Biarritz', works: 'Boléro, Daphnis et Chloé, Piano Concerto for the Left Hand',
    know: ['He wrote the concerto for Paul Wittgenstein, who had lost his right arm in the war.'],
    remember: 'Boléro is one tune, over and over, getting louder.',
  },
  'igor-stravinsky': {
    text: 'He changed the course of music with three ballets for Diaghilev in Paris, and then kept changing his own.',
    stories: [
      ['His first ballets in Paris', 'Igor Stravinsky was a law student when Rimsky-Korsakov took him on. Sergei Diaghilev, who ran the Russian Ballet in Paris, heard a short piece, and asked for The Firebird, in 1910, because someone else had been too slow. “Mark him well,” he said. “He is a man on the eve of celebrity.” Petrushka, about a puppet with a broken heart, came the next year.'],
      ['People fought at The Rite of Spring', 'On 29 May 1913 the curtain went up on Stravinsky’s Rite of Spring, with girls stamping with their toes turned in, to a chord that’s hammered out again and again, with the beat in the wrong place. A girl has to dance herself to death so that spring will come. People laughed, then shouted, then hit each other. Nijinsky, who’d made the dances, stood on a chair in the wings screaming the counts. A year later the music was played in a concert, and Stravinsky was carried through the streets in triumph.'],
    ],
    fits: 'Stravinsky lost his home in the Revolution, and lived in Switzerland, France and Hollywood. Whenever people caught up with him he’d moved on. He went back to the 18th century for Pulcinella, wrote a polka for circus elephants, and at about 70 took up Schoenberg’s system of 12 notes. Picasso, who was a friend, was like that too. A lot of the rhythm in film scores comes from The Rite. He died in New York in 1971, and is buried in Venice, near Diaghilev.',
    born: 'Oranienbaum, near St Petersburg', works: 'The Firebird, Petrushka, The Rite of Spring',
    know: ['People shouted so loudly at the first night of The Rite, in 1913, that the dancers couldn’t hear the orchestra.', 'He was arrested in Boston for his version of The Star-Spangled Banner, or so the story goes.'],
  },
  'sergei-prokofiev': {
    text: 'He left Russia after the Revolution, went home in 1936, and had a hard time of it.',
    stories: [
      ['He left Russia, then went back', 'Sergei Prokofiev wrote an opera at nine, and shocked his teachers. He won a piano prize by playing his own concerto. He left after the Revolution, and went to America, where he wrote The Love for Three Oranges, and to Paris. But Stravinsky had Paris, and Rachmaninoff had America. In 1936 he moved home for good. Russia had promised him a lot.'],
      ['Peter and the Wolf, and trouble with Stalin', 'That year Prokofiev wrote Peter and the Wolf for a children’s theatre, very fast, with a tune and an instrument for everyone. The next year the theatre’s director was in a prison camp. Dancers said that you couldn’t dance to his Romeo and Juliet. Then he wasn’t allowed to leave. In 1948 much of his music was banned, and his first wife, Lina, who was Spanish, was sent to the camps for eight years. He died on 5 March 1953, less than an hour before Stalin.'],
    ],
    fits: 'Prokofiev had wit, and good tunes with a wrong note in just the right place. He died on the same day as Stalin, so the streets were full of soldiers and crowds, and the newspapers hardly mentioned his death. For Alexander Nevsky he worked beside the film-maker Eisenstein, and its battle on the ice has been copied by film composers ever since.',
    born: 'Sontsovka, now in Ukraine', works: 'Peter and the Wolf, Romeo and Juliet, Lieutenant Kijé',
  },
  'george-gershwin': {
    text: 'He wrote hit songs with his brother Ira, then put jazz into the concert hall. He died of a brain tumour at 38.',
    stories: [
      ['Rhapsody in Blue was written in a hurry', 'George Gershwin’s parents were Russian Jews who bought a piano for his brother Ira, and George sat down and played it. He left school at 15 to play songs for a publisher. At 20 he had a hit with Swanee. In January 1924 Ira read in the paper that George was writing a jazz concerto for Paul Whiteman’s band. He’d forgotten. He got the idea on a train to Boston, from the rattle. A clarinet player slid up the first notes as a joke, and he kept it.'],
      ['Porgy and Bess, and his early death', 'Gershwin and Ira wrote shows together, with songs like I Got Rhythm and Someone to Watch Over Me. In 1934 he spent the summer near Charleston to hear how people there sang. Porgy and Bess, about a Black fishing quarter, opened in 1935, and he said that the cast must be Black. It lost money. Two years later he kept smelling burning rubber. It was a brain tumour, and he was dead at 38.'],
    ],
    fits: 'Gershwin had gone from selling hit songs to Carnegie Hall, and people on both sides said that he didn’t belong. Dvořák had told Americans to look to Black music. Gershwin did, and people still argue about whether it was his to use. He asked Ravel for lessons, and played tennis with Schoenberg. “I don’t have to believe it if I don’t want to,” wrote the novelist John O’Hara when he died.',
    born: 'Brooklyn, New York', works: 'Rhapsody in Blue, An American in Paris, Porgy and Bess',
  },
  'aaron-copland': {
    text: 'The son of Jewish immigrants in Brooklyn, who gave America the sound of its wide open spaces.',
    stories: [
      ['He looked for an American kind of music', 'Aaron Copland grew up over his parents’ shop in Brooklyn, and went to Paris at 20 to learn from Nadia Boulanger. A conductor said of his first big piece that if he could write that at 23, in five years he’d be ready to commit murder. In the Depression he wondered who he was writing for. He used cowboy songs in Billy the Kid and in Rodeo, where the Hoe-Down was later used to sell beef.'],
      ['Appalachian Spring', 'The dancer Martha Graham asked Copland for a ballet, put on in 1944, about a young couple in Pennsylvania with a new farmhouse. He called it Ballet for Martha. She took the name from a poem not long before it opened. Near the end there’s an old song of the Shakers, Simple Gifts. People told him for the rest of his life that they could see the mountains in it. He’d never thought of them.'],
    ],
    fits: 'Copland put big gaps between the notes, and it sounds like space. Every western since has sounded like that. It’s a fine joke that the voice of the prairies was a gay, left-wing Jew from New York. In 1953 Senator McCarthy called him in, and Lincoln Portrait was dropped from the president’s concert. His friend Bernstein played nearly everything that he wrote. Fanfare for the Common Man was written in the war, and first played at tax time.',
    born: 'Brooklyn, New York', works: 'Appalachian Spring, Fanfare for the Common Man, Rodeo',
    know: ['Emerson, Lake and Palmer had a hit with the Fanfare.'],
  },
  'dmitri-shostakovich': {
    text: 'Stalin walked out of his opera, and the papers attacked it. For years he slept in his clothes by the door, waiting to be arrested.',
    stories: [
      ['Stalin hated his opera', 'Dmitri Shostakovich was famous at 19 for his First Symphony. In January 1936 Stalin came to his opera Lady Macbeth, and left before the end. Two days later the paper Pravda called it muddle, and said that things could end very badly. People were vanishing. He kept a bag packed, and is said to have waited by the lift at night so that they wouldn’t wake his family. The Fifth Symphony saved him. It ends in triumph, and nobody could tell if he meant it. The audience clapped for half an hour.'],
      ['His symphony for the city of Leningrad', 'In 1941 the Germans surrounded Shostakovich’s city, and people starved. He was a fireman on the roof of the college, and began his Seventh. He was flown out. On 9 August 1942 it was played there. Only about 15 of the orchestra had been able to turn up at first, and some died during the rehearsals. The Russian guns shelled the Germans to keep them quiet. In 1948 much of his work was banned again.'],
    ],
    fits: 'Shostakovich couldn’t say what he thought, so people have looked for it in the notes. The Eighth Quartet, from 1960, is full of his own initials, D, S, C, H, and he told a friend that it was in memory of himself. That was the year when he was made to join the Party. He followed Mahler, with a joke and a scream side by side. He died in 1975, a chain-smoker who loved football. For many people he’s the last great writer of symphonies.',
    born: 'St Petersburg', works: 'Symphonies 5 and 7, String Quartet No. 8, Jazz Suites',
  },
  'samuel-barber': {
    text: 'He told his mother at nine that he was meant to be a composer. He wrote the Adagio at 26.',
    stories: [
      ['He knew at nine that he was a composer', 'At nine Samuel Barber wrote a note to his mother. “I was not meant to be an athlet,” it said. “I was meant to be a composer, and will be I’m sure.” His aunt was a star of the Metropolitan Opera. At college he met Gian Carlo Menotti, another composer, and they lived together for 30 years, in a house called Capricorn.'],
      ['The Adagio for Strings', 'Barber wrote his Adagio in Europe in 1936 as the slow middle of a string quartet. “It is a knockout!” he told a friend. He sent it, for full strings, to the conductor Toscanini, who sent it back without a word. Barber was hurt. It turned out that he’d already learned it by heart. It was on the radio in November 1938, and millions heard it. It climbs, very slowly, to a chord you can hardly bear, and stops.'],
    ],
    fits: 'The Adagio was played when President Roosevelt died, and for Kennedy, to an empty hall, and after 11 September 2001 at the Proms. He came to wish that they’d play something else. Copland went for the sound of America, and others for 12 notes. He just wrote tunes, and people said that he was behind the times. In 1966 his opera Antony and Cleopatra opened the new Met, and the scenery went wrong. He never quite got over it. He died in 1981.',
    born: 'West Chester, Pennsylvania', works: 'Adagio for Strings, Violin Concerto, Knoxville: Summer of 1915',
    know: ['It’s in the film Platoon.'],
  },
  'benjamin-britten': {
    text: 'He gave Britain its first great operas since Purcell, and started a festival in his home town, Aldeburgh.',
    stories: [
      ['Peter Grimes brought him home', 'Benjamin Britten was a dentist’s son from Lowestoft, and wrote hundreds of pieces as a child. He was against all war, and in 1939 he went to America with the singer Peter Pears. There he read about George Crabbe, a poet from his own bit of coast, and saw that he had to go home. Peter Grimes, about a fisherman hounded by his village after boys who worked for him die, opened in London in June 1945, a month after the war in Europe ended.'],
      ['He started a festival in Aldeburgh', 'Britten and Pears lived together for nearly 40 years, and for most of them it could have sent them to prison. In 1948 they started a festival in their small town, and later turned an old malt house into a concert hall. In the War Requiem, for the new cathedral at Coventry in 1962, he put Wilfred Owen’s poems between the Latin. He wanted a Russian, a German and an Englishman to sing, though Moscow wouldn’t let the Russian come.'],
    ],
    fits: 'There’d been hardly a great English opera since Purcell, and now there were a dozen. He loved Purcell, and the Young Person’s Guide to the Orchestra is on a tune of his. He was the opposite of Vaughan Williams, neat and sharp. He wrote more for children than almost any other great composer, such as Noye’s Fludde, with mugs on a string for rain. He was the first composer to be made a lord, and died in 1976. The queen sent her sympathy to Pears.',
    born: 'Lowestoft, Suffolk', works: 'Peter Grimes, War Requiem, A Ceremony of Carols',
    know: ['He was born on St Cecilia’s Day. She’s the patron saint of music.'],
  },
  'leonard-bernstein': {
    text: 'A conductor, pianist, teacher and composer of musicals, and the best-known musician in America.',
    stories: [
      ['He became famous in one night', 'On 14 November 1943 Leonard Bernstein, who was 25 and an assistant, was told that the conductor had flu. The concert was that afternoon, live on the radio across America. By the next morning he was on the front page. His father sold beauty products, and hadn’t wanted him to be a musician. “How could I know he would grow up to be Leonard Bernstein?” he’s supposed to have said.'],
      ['West Side Story', 'West Side Story was first going to be about Jews and Catholics on the East Side. Then there were gang fights in the papers. It opened in 1957, with words by Stephen Sondheim, who was 27, and it had three deaths, and a fugue. Some people walked out. Bernstein was writing Candide at about the same time, and songs moved from one to the other.'],
    ],
    fits: 'Bernstein explained music on television to millions of children. He brought Mahler back. He jumped in the air as he conducted. He had a wife and three children, and love affairs with men, and never had enough time to compose. He wanted to be both Gershwin and Copland, who was his friend. On Christmas Day 1989, with the Berlin Wall open, he did Beethoven’s Ninth, with players from both sides, and died the next autumn. When his hearse went by, workmen are said to have taken off their hard hats and called: “Goodbye, Lenny!”',
    born: 'Lawrence, Massachusetts', works: 'West Side Story, Candide, Chichester Psalms',
    know: ['He became famous overnight at 25, when he stood in for a conductor who was ill.', 'In Berlin, just after the Wall came down, he changed the word joy in Beethoven’s Ninth to freedom.'],
    remember: 'Bradley Cooper played him in Maestro.',
  },
  'philip-glass': {
    text: 'He builds music out of small patterns that repeat and slowly change. He doesn’t like the word minimalist.',
    stories: [
      ['He drove a taxi while he composed', 'Philip Glass’s father had a record shop, and brought home what wouldn’t sell to find out what was wrong with it. In Paris he wrote down music for Ravi Shankar, the Indian sitar player, and saw that you could build it out of rhythm, by adding a note at a time. Back in New York he had his own group, with electric organs, and played in lofts. An art critic once found him mending his dishwasher, and couldn’t believe it.'],
      ['A five-hour opera about Einstein', 'Glass’s Einstein on the Beach, with the director Robert Wilson, was at the Metropolitan Opera in 1976. It lasts about five hours, with no break and no plot, and people sing numbers. You can come and go. It sold out, and still left them in debt. He went back to the taxi. Then he was asked for an opera on Gandhi, Satyagraha.'],
    ],
    fits: 'After the war serious music had got so difficult that hardly anyone went. In the 1960s Glass, Steve Reich, Terry Riley and La Monte Young, in New York and California, started again from the simplest things. It has a pulse, like pop, and it brought people back. David Bowie and Brian Eno came to hear him in the early 1970s, and he later made symphonies from their records. If a film shows time passing with a quick, rippling, sad piano, that’s Glass, or somebody who has heard him.',
    born: 'Baltimore, Maryland', works: 'Einstein on the Beach, Koyaanisqatsi, The Hours',
    know: ['He drove a taxi and fixed plumbing until he was past 40.', 'He’s written symphonies based on albums by David Bowie.'],
  },
};
