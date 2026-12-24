// The composers learning page: what to say about each composer in the quiz (quizzes/composers/data.js), by its id.
//
//   text      a short summary, in our own words
//   born      where
//   works     what to listen to
//   know      a fact or two worth knowing
//   remember  a way to remember it, if there’s a good one
//
// After a change: npm run check-learn

export const COMPOSERS = {
  'hildegard-of-bingen': {
    text: 'A nun who ran her own convent, wrote about medicine and nature, gave advice to popes and kings, and made up a language.',
    born: 'Near Mainz, Germany', works: 'Ordo Virtutum, Symphonia',
    know: ['Her play with music, about a soul and the Devil, is the oldest of its kind that we have. The Devil can’t sing.', 'She was made a saint only in 2012.'],
  },
  'thomas-tallis': {
    text: 'He wrote music for the church under four monarchs, in Latin or English as the religion changed, and kept his job and his head.',
    born: 'Probably Kent', works: 'Spem in alium, If Ye Love Me',
    know: ['He and William Byrd were given the only licence to print music in England.', 'Vaughan Williams’s Fantasia is on a tune of his.'],
  },
  'claudio-monteverdi': {
    text: 'He took the new idea of a play that’s sung all through, and turned it into opera.',
    born: 'Cremona, Italy', works: 'L’Orfeo, Vespers of 1610, The Coronation of Poppea',
    know: ['He was in charge of music at St Mark’s in Venice for 30 years.', 'Half his operas are lost.'],
    remember: 'Cremona is also where Stradivarius made violins.',
  },
  'henry-purcell': {
    text: 'The finest English composer for 200 years. He wrote for the king, the church and the theatre, and died at 36.',
    born: 'London', works: 'Dido and Aeneas, The Fairy-Queen, Come Ye Sons of Art',
    know: ['A tune of his is the one in Britten’s Young Person’s Guide to the Orchestra.', 'He’s buried beside the organ in Westminster Abbey.'],
  },
  'antonio-vivaldi': {
    text: 'A red-haired priest who taught music at a home for orphan girls in Venice, and wrote about 500 concertos.',
    born: 'Venice', works: 'The Four Seasons, Gloria',
    know: ['He was forgotten for 200 years, until piles of his music were found in the 1920s.', 'He hardly ever said Mass, because of his chest.'],
    remember: 'He’s called the Red Priest.',
  },
  'george-frideric-handel': {
    text: 'A German who wrote Italian operas in London, then found that the English would rather hear the Bible in their own language.',
    born: 'Halle, Germany', works: 'Messiah, Water Music, Music for the Royal Fireworks',
    know: ['He wrote Messiah in 24 days.', 'Zadok the Priest has been sung at every coronation since 1727.', 'Jimi Hendrix lived next door to his house, 200 years later.'],
    remember: 'He and Bach were born in the same year, 1685, and never met.',
  },
  'johann-sebastian-bach': {
    text: 'He was known in his own day as an organist. After he died his music was hardly played for 80 years, and now many think it the greatest there is.',
    born: 'Eisenach, Germany', works: 'St Matthew Passion, Brandenburg Concertos, Goldberg Variations',
    know: ['He had 20 children, and four of his sons became composers.', 'He once spent a month in jail for wanting to leave his job.', 'His name spells out notes: in German, B flat, A, C and B are B, A, C, H.'],
  },
  'johann-pachelbel': {
    text: 'An organist who taught Bach’s older brother. He wrote hundreds of pieces, and almost everyone knows just one.',
    born: 'Nuremberg, Germany', works: 'Canon in D',
    know: ['The cellos play the same eight notes 28 times.', 'Nobody played it until about 1970, and dozens of pop songs have borrowed its chords since.'],
  },
  'joseph-haydn': {
    text: 'He worked for one rich family for nearly 30 years, and, cut off from the world, as he said, had to be original.',
    born: 'Rohrau, Austria', works: 'Surprise Symphony, The Creation, Trumpet Concerto',
    know: ['He’s called the father of the symphony, and of the string quartet.', 'His tune for the Austrian emperor is now Germany’s national anthem.', 'His skull was stolen, and didn’t get back to his body until 1954.'],
    remember: 'Papa Haydn, who taught Beethoven.',
  },
  'wolfgang-amadeus-mozart': {
    text: 'He was writing music at five, and playing to kings at six. He wrote more than 600 pieces and died at 35.',
    born: 'Salzburg, Austria', works: 'The Marriage of Figaro, Don Giovanni, The Magic Flute, Requiem',
    know: ['He wrote down a secret piece from the Vatican after hearing it once.', 'He was still writing the Requiem when he died, and nobody knows for sure what killed him.'],
  },
  'ludwig-van-beethoven': {
    text: 'He made music bigger, louder and more personal than it had ever been, and wrote much of his best when he couldn’t hear it.',
    born: 'Bonn, Germany', works: 'Symphonies 5 and 9, Moonlight Sonata, Für Elise',
    know: ['At the first night of the Ninth he had to be turned round to see the clapping.', 'He’d named his Third Symphony after Napoleon, and scratched it out when Napoleon made himself emperor.', 'Ode to Joy is Europe’s anthem.'],
    remember: 'The Fifth starts with three short notes and a long one, which is V in Morse code.',
  },
  'gioachino-rossini': {
    text: 'He wrote 39 operas by the age of 37, then stopped, and spent the rest of his life eating well.',
    born: 'Pesaro, Italy', works: 'The Barber of Seville, William Tell, The Thieving Magpie',
    know: ['He wrote The Barber of Seville in about three weeks.', 'A steak, tournedos Rossini, is named after him.', 'He was born on 29 February.'],
    remember: 'The Lone Ranger rides to William Tell.',
  },
  'franz-schubert': {
    text: 'He wrote about 600 songs, some of them several in a day. Almost nobody outside his friends knew it, and he died at 31.',
    born: 'Vienna', works: 'Unfinished Symphony, Trout Quintet, Winterreise, Ave Maria',
    know: ['He’d finished only two movements of the Unfinished, six years before he died.', 'He’s buried near Beethoven, as he’d asked.'],
  },
  'hector-berlioz': {
    text: 'A doctor’s son who fainted at the sight of the dissecting room, and wrote music on a huge scale.',
    born: 'La Côte-Saint-André, France', works: 'Symphonie fantastique, Requiem, The Trojans',
    know: ['He wrote the symphony about an Irish actress he’d never met, Harriet Smithson. She heard it, and married him.', 'He could play only the flute and guitar well.'],
  },
  'felix-mendelssohn': {
    text: 'A happy, rich and gifted child who had written a masterpiece at 16. He brought Bach’s music back to life.',
    born: 'Hamburg, Germany', works: 'A Midsummer Night’s Dream, The Hebrides, Violin Concerto, Elijah',
    know: ['Queen Victoria sang for him, and chose a song that turned out to be by his sister, Fanny.', 'Hark! The Herald Angels Sing uses a tune of his.'],
    remember: 'The Wedding March is his. Here Comes the Bride is Wagner’s.',
  },
  'frederic-chopin': {
    text: 'Nearly everything he wrote was for the piano. He left Poland at 20 and never went back.',
    born: 'Żelazowa Wola, near Warsaw', works: 'Nocturnes, Études, Minute Waltz, Funeral March',
    know: ['He gave only about 30 public concerts in his life.', 'He lived for nine years with the writer George Sand, a woman.', 'His body’s in Paris, and his heart’s in a church in Warsaw.'],
  },
  'robert-schumann': {
    text: 'He hurt his hand trying to become a great pianist, so he wrote for the piano instead. He ended his life in an asylum.',
    born: 'Zwickau, Germany', works: 'Carnaval, Scenes from Childhood, Dichterliebe',
    know: ['He went to court to be allowed to marry Clara Wieck, one of the best pianists of the age.', 'In 1840 he wrote well over 100 songs.'],
    remember: 'Schumann, with an m, wrote for Clara. Schubert came first.',
  },
  'franz-liszt': {
    text: 'The first star of the piano. Women fought over his broken strings and coffee grounds.',
    born: 'Raiding, now in Austria', works: 'Hungarian Rhapsodies, Liebestraum, La Campanella',
    know: ['The fuss was called Lisztomania, long before the Beatles.', 'His daughter Cosima married Wagner.', 'He became a sort of priest, and taught for nothing.'],
  },
  'richard-wagner': {
    text: 'He wrote the words as well as the music of his operas, and built a theatre at Bayreuth just for them.',
    born: 'Leipzig, Germany', works: 'The Ring, Tristan and Isolde, Parsifal',
    know: ['The Ring lasts about 15 hours, over four nights.', 'He hated Jews, and wrote about it. Hitler loved his music, and it’s hardly ever played in Israel.', 'Here Comes the Bride is from Lohengrin.'],
  },
  'giuseppe-verdi': {
    text: 'An innkeeper’s son whose operas made him the hero of a country that was just being born.',
    born: 'Le Roncole, near Parma', works: 'La traviata, Rigoletto, Aida, Nabucco',
    know: ['People shouted “Viva Verdi” in the street because it also stood for Victor Emmanuel, King of Italy.', 'He told singers to keep La donna è mobile secret, so that nobody would be whistling it before the first night.', 'He wrote Falstaff at nearly 80.'],
    remember: 'Giuseppe Verdi is Joe Green.',
  },
  'johann-strauss-ii': {
    text: 'The Waltz King of Vienna. His father, also a composer, wanted him to work in a bank.',
    born: 'Vienna', works: 'The Blue Danube, Die Fledermaus, Tales from the Vienna Woods',
    know: ['In Boston in 1872 he conducted about 1,000 players and many more singers.', 'Vienna plays his music every New Year’s Day.', 'Brahms signed a fan with the start of The Blue Danube and “unfortunately not by Brahms”.'],
    remember: 'He isn’t related to Richard Strauss.',
  },
  'johannes-brahms': {
    text: 'He took over 20 years to finish his first symphony, because he could hear Beethoven marching behind him.',
    born: 'Hamburg, Germany', works: 'A German Requiem, Hungarian Dances, Violin Concerto',
    know: ['He loved Clara Schumann for 40 years, and never married.', 'He burned far more music than he let anyone see.'],
    remember: 'The third of the three Bs: Bach, Beethoven and Brahms.',
  },
  'camille-saint-saens': {
    text: 'He could play any of Beethoven’s piano sonatas from memory at ten. He lived long enough to write for the cinema.',
    born: 'Paris', works: 'The Carnival of the Animals, Danse macabre, Organ Symphony',
    know: ['He wouldn’t let the Carnival be played while he was alive, but for The Swan, because he thought it would make him look silly.', 'The film Babe uses the tune of the Organ Symphony.'],
  },
  'georges-bizet': {
    text: 'Carmen shocked people and did badly. He died three months after it opened, at 36, and never knew what it became.',
    born: 'Paris', works: 'Carmen, The Pearl Fishers, L’Arlésienne',
    know: ['He’d never been to Spain.', 'The duet from The Pearl Fishers is often voted Britain’s favourite.'],
  },
  'modest-mussorgsky': {
    text: 'An army officer who drank himself to death, and left most of his music unfinished. Friends tidied it up, perhaps too much.',
    born: 'Karevo, Russia', works: 'Pictures at an Exhibition, Boris Godunov, Night on Bald Mountain',
    know: ['The pictures were by a friend who’d died, Viktor Hartmann. He wrote it for the piano, and Ravel made it into the version that orchestras play.', 'Repin painted him in hospital, days before he died.'],
  },
  'pyotr-ilyich-tchaikovsky': {
    text: 'He wrote the best-loved ballets there are, and symphonies full of feeling.',
    born: 'Votkinsk, Russia', works: 'Swan Lake, The Nutcracker, 1812 Overture, Romeo and Juliet',
    know: ['He didn’t think much of The Nutcracker, or the 1812, which has real cannons in it.', 'A rich widow paid him for 13 years, as long as they never met.', 'He died nine days after conducting his Sixth Symphony.'],
  },
  'antonin-dvorak': {
    text: 'A butcher’s son from a village in Bohemia. He put the songs and dances of his country into his music.',
    born: 'Nelahozeves, now in the Czech Republic', works: 'New World Symphony, Rusalka, Cello Concerto',
    know: ['He wrote the New World in New York, where he ran a music school.', 'Neil Armstrong took a recording of it to the Moon.', 'He was mad about trains.'],
    remember: 'The Hovis advert, with the boy and his bicycle, used the slow movement.',
  },
  'edvard-grieg': {
    text: 'He put Norway’s mountains, trolls and folk tunes into music.',
    born: 'Bergen, Norway', works: 'Peer Gynt, Piano Concerto, Holberg Suite',
    know: ['Morning, from Peer Gynt, is set in Morocco, not Norway.', 'His great-grandfather was a Scot.', 'His ashes are in a rock face above a fjord.'],
    remember: 'Morecambe and Wise played his concerto: all the right notes, but not in the right order.',
  },
  'nikolai-rimsky-korsakov': {
    text: 'A naval officer who taught himself out of the textbooks after he’d been made a professor of music.',
    born: 'Tikhvin, Russia', works: 'Scheherazade, Flight of the Bumblebee, Capriccio espagnol',
    know: ['He was one of the Five, who wanted Russian music to sound Russian.', 'He taught Stravinsky.', 'He saw notes as colours.'],
  },
  'edward-elgar': {
    text: 'A shopkeeper’s son who taught himself, and was over 40 before he was famous.',
    born: 'Broadheath, near Worcester', works: 'Enigma Variations, Cello Concerto, Pomp and Circumstance',
    know: ['Nobody’s ever solved the enigma, a hidden tune that he said goes with the main one.', 'American students get their degrees to Land of Hope and Glory.', 'He was on the £20 note.'],
    remember: 'Nimrod, one of his Variations, is played at the Cenotaph.',
  },
  'giacomo-puccini': {
    text: 'He wrote about love, poverty and early deaths, with tunes that everyone can hum.',
    born: 'Lucca, Italy', works: 'La bohème, Tosca, Madama Butterfly, Turandot',
    know: ['He died before he’d finished Turandot. At the first night the conductor stopped where he had stopped, and put down his baton.', 'Nessun dorma, sung by Pavarotti, was the tune of the 1990 World Cup.'],
  },
  'gustav-mahler': {
    text: 'He was famous as a conductor, and wrote his enormous symphonies in his summer holidays.',
    born: 'Kaliště, now in the Czech Republic', works: 'Symphonies 2, 5 and 8, Das Lied von der Erde',
    know: ['He was afraid of a ninth symphony, because Beethoven had died after his. He wrote one, and died before his tenth was done.', 'He once went for a four-hour walk with Sigmund Freud.'],
    remember: '“My time will come,” he said, and it did, 50 years later.',
  },
  'claude-debussy': {
    text: 'He threw out the old rules and wrote music like light on water.',
    born: 'Saint-Germain-en-Laye, near Paris', works: 'Clair de lune, La mer, Prélude à l’après-midi d’un faune',
    know: ['He finished La mer in Eastbourne.', 'He hated being called an Impressionist.', 'Golliwog’s Cakewalk makes fun of Wagner.'],
    remember: 'Clair de lune is French for moonlight.',
  },
  'richard-strauss': {
    text: 'He wrote huge, brilliant pieces for the orchestra, and operas that shocked people.',
    born: 'Munich, Germany', works: 'Also sprach Zarathustra, Salome, Der Rosenkavalier, Four Last Songs',
    know: ['For a time he worked for the Nazis’ music office. He had a Jewish daughter-in-law to protect.', 'He told American soldiers at his door in 1945: “I am the composer of Rosenkavalier.”'],
    remember: 'He isn’t related to the Waltz King.',
  },
  'jean-sibelius': {
    text: 'His music stood for Finland while it was still ruled by Russia.',
    born: 'Hämeenlinna, Finland', works: 'Finlandia, Violin Concerto, Symphonies 2 and 5',
    know: ['He hardly wrote anything in his last 30 years, and burned what he had of his Eighth Symphony.', 'The great tune of the Fifth came to him as he saw 16 swans fly over.', 'Finland flies its flag on his birthday.'],
  },
  'erik-satie': {
    text: 'An odd man who dressed in grey velvet, lived in one room that he let nobody into, and wrote music with jokes all over it.',
    born: 'Honfleur, France', works: 'Gymnopédies, Gnossiennes, Parade',
    know: ['One piece, Vexations, is to be played 840 times, which takes about 18 hours.', 'When he died, friends found 100 umbrellas in his room.'],
  },
  'ralph-vaughan-williams': {
    text: 'He went round villages writing down folk songs before they were forgotten, and they run all through his music.',
    born: 'Down Ampney, Gloucestershire', works: 'The Lark Ascending, Fantasia on a Theme by Thomas Tallis, nine symphonies',
    know: ['He was Charles Darwin’s great-nephew.', 'He joined up at 41, and drove ambulances in the First World War.', 'Ralph is said to rhyme with safe.'],
    remember: 'The Lark Ascending is often top of Classic FM’s Hall of Fame.',
  },
  'sergei-rachmaninoff': {
    text: 'A very tall man with very big hands, one of the best pianists there’s been. He left Russia after the Revolution.',
    born: 'Near Novgorod, Russia', works: 'Piano Concerto No. 2, Rhapsody on a Theme of Paganini, Vocalise',
    know: ['His first symphony was such a flop that he couldn’t write for three years. A doctor hypnotised him, and he dedicated the Second Concerto to him.', 'All by Myself is based on that concerto.'],
    remember: 'He could stretch over 12 white notes.',
  },
  'gustav-holst': {
    text: 'He taught at a girls’ school in Hammersmith for nearly 30 years, and wrote The Planets at weekends.',
    born: 'Cheltenham', works: 'The Planets, St Paul’s Suite, In the Bleak Midwinter',
    know: ['There’s no Earth in it, and no Pluto, which hadn’t been found.', 'I Vow to Thee, My Country uses the tune from Jupiter.', 'The planets are the ones in astrology, not astronomy.'],
    remember: 'Mars is the bringer of war, and Jupiter of jollity.',
  },
  'maurice-ravel': {
    text: 'A small, neat, private man who polished every note.',
    born: 'Ciboure, near Biarritz', works: 'Boléro, Daphnis et Chloé, Piano Concerto for the Left Hand',
    know: ['He thought it a pity that his most famous piece had no music in it.', 'He wrote the concerto for Paul Wittgenstein, who had lost his right arm in the war.'],
    remember: 'Boléro is one tune, over and over, getting louder.',
  },
  'igor-stravinsky': {
    text: 'He changed the course of music with three ballets for Diaghilev in Paris, and then kept changing his own.',
    born: 'Oranienbaum, near St Petersburg', works: 'The Firebird, Petrushka, The Rite of Spring',
    know: ['People shouted so loudly at the first night of The Rite, in 1913, that the dancers couldn’t hear the orchestra.', 'He was arrested in Boston for his version of The Star-Spangled Banner, or so the story goes.'],
  },
  'sergei-prokofiev': {
    text: 'He left Russia after the Revolution, went home in 1936, and had a hard time of it.',
    born: 'Sontsovka, now in Ukraine', works: 'Peter and the Wolf, Romeo and Juliet, Lieutenant Kijé',
    know: ['He died on the same day as Stalin, and there were no flowers left for his funeral.', 'The Dance of the Knights, from Romeo and Juliet, is the tune of The Apprentice.'],
  },
  'george-gershwin': {
    text: 'He wrote hit songs with his brother Ira, then put jazz into the concert hall. He died of a brain tumour at 38.',
    born: 'Brooklyn, New York', works: 'Rhapsody in Blue, An American in Paris, Porgy and Bess',
    know: ['He’d forgotten about the Rhapsody until he read in the paper that he was writing it, five weeks before.', 'Summertime, from Porgy and Bess, is one of the most recorded songs ever.'],
  },
  'aaron-copland': {
    text: 'The son of Jewish immigrants in Brooklyn, who gave America the sound of its wide open spaces.',
    born: 'Brooklyn, New York', works: 'Appalachian Spring, Fanfare for the Common Man, Rodeo',
    know: ['He named Appalachian Spring after he’d written it.', 'Emerson, Lake and Palmer had a hit with the Fanfare.'],
  },
  'dmitri-shostakovich': {
    text: 'Stalin walked out of his opera, and the papers attacked it. For years he slept in his clothes by the door, waiting to be arrested.',
    born: 'St Petersburg', works: 'Symphonies 5 and 7, String Quartet No. 8, Jazz Suites',
    know: ['The Leningrad was played in the city itself in 1942, by starving musicians, with loudspeakers turned towards the Germans.', 'He put his own initials into his music as four notes.'],
  },
  'samuel-barber': {
    text: 'He told his mother at nine that he was meant to be a composer. He wrote the Adagio at 26.',
    born: 'West Chester, Pennsylvania', works: 'Adagio for Strings, Violin Concerto, Knoxville: Summer of 1915',
    know: ['The Adagio was played on the radio after the deaths of Roosevelt and Kennedy.', 'It’s in the film Platoon.'],
  },
  'benjamin-britten': {
    text: 'He gave Britain its first great operas since Purcell, and started a festival in his home town, Aldeburgh.',
    born: 'Lowestoft, Suffolk', works: 'Peter Grimes, War Requiem, A Ceremony of Carols',
    know: ['He wrote nearly all his tenor parts for the man he lived with, Peter Pears.', 'He was a pacifist, and the War Requiem was for the new cathedral at Coventry.', 'He was born on St Cecilia’s Day. She’s the patron saint of music.'],
  },
  'leonard-bernstein': {
    text: 'A conductor, pianist, teacher and composer of musicals, and the best-known musician in America.',
    born: 'Lawrence, Massachusetts', works: 'West Side Story, Candide, Chichester Psalms',
    know: ['He became famous overnight at 25, when he stood in for a conductor who was ill.', 'In Berlin, just after the Wall came down, he changed the word joy in Beethoven’s Ninth to freedom.'],
    remember: 'Bradley Cooper played him in Maestro.',
  },
  'philip-glass': {
    text: 'He builds music out of small patterns that repeat and slowly change. He doesn’t like the word minimalist.',
    born: 'Baltimore, Maryland', works: 'Einstein on the Beach, Koyaanisqatsi, The Hours',
    know: ['He drove a taxi and fixed plumbing until he was past 40.', 'He’s written symphonies based on albums by David Bowie.'],
  },
};
