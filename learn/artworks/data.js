// The Famous Artworks learning page: what to say about each picture in the quiz (quizzes/artworks/data.js), by id.
//
//   text   what it shows and how it came about, in our own words
//   look   things to look for in it
//   stories [title, text], …: the stories behind it, each under its own title
//   fits   where it comes in the wider story
//   know   facts worth knowing that the stories leave out (optional)
//
// The artist, date, materials and place come from the quiz's list. After a change: npm run check-learn

export const ARTWORKS = {
  'the-bayeux-tapestry': {
    text: 'The story of the Norman Conquest, sewn on a strip of linen almost 70 metres long. It runs like a comic, from King Edward sending Harold abroad to the English running away at Hastings. It’s really embroidery, not a tapestry.',
    stories: [
      ['Harold swears an oath to William', 'Edward the Confessor, King of England, was old and had no children. The strip begins with him sending Harold, his most powerful lord, abroad. Harold is captured, and ends up with William, Duke of Normandy. He’s shown with a hand on each of two holy boxes, swearing something. The Normans said that he’d promised to help William become king.'],
      ['The Battle of Hastings', 'Edward dies, and Harold is crowned. Halley’s Comet goes over, a bad sign. William builds ships and crosses the Channel. At Hastings, on 14 October 1066, horses tumble and Harold falls. The bottom edge fills up with bodies being robbed of their armour.'],
      ['Who made it', 'William’s half-brother, Bishop Odo, probably paid for it, as he keeps turning up looking important. The sewing was probably done in Kent, by Englishwomen who were very good at it. So the people who’d lost the war may have had to sew the winners’ story.'],
    ],
    fits: 'Nothing else like it has survived from that time, and it’s one of our main sources for how people dressed, cooked and fought. It hung in Bayeux Cathedral for centuries. In the French Revolution it was nearly cut up to cover wagons, and in 1944 the Nazis tried to take it to Berlin. The last piece, probably showing William’s coronation, is missing.',
    look: ['This is one small part of it. Bishop Odo, his name above him, waves a club and urges the Normans on.', 'Further along, a man has an arrow in his eye, under the words “Harold the King is killed”.', 'Earlier on, people point up at Halley’s Comet.'],
  },
  'the-ghent-altarpiece': {
    text: 'A huge altarpiece of twelve painted oak panels in St Bavo’s Cathedral in Ghent, in Belgium. Opened up, it shows a lamb on an altar in a green meadow, with crowds of saints, angels, hermits and knights coming from every side to worship it.',
    stories: [
      ['Two brothers, one painting', 'A rich Ghent couple, Joos Vijd and Lysbeth Borluut, paid for it. A verse painted on the frame says that Hubert van Eyck began it and his younger brother Jan finished it, in 1432. Hubert had died in 1426. Nobody can say for sure which parts each brother painted.'],
      ['The most stolen work of art', 'Napoleon’s armies took the middle panels to Paris. Some side panels were sold and ended up in Berlin, and after the First World War the Germans had to give them back. In 1934 a thief took one panel, The Just Judges, and asked for a ransom. It has never been found, and a copy hangs in its place. In the Second World War the Nazis hid the whole altarpiece in an Austrian salt mine, where the Allies found it in 1945.'],
      ['The lamb with a strange face', 'In 2020 a cleaning took off paint that had been added in the 1500s. Under it was the lamb’s first face, with big, staring, almost human eyes. People online laughed at it, but it’s what the Van Eycks painted.'],
    ],
    fits: 'It is one of the first great oil paintings. Its tiny, exact detail, from jewels to plants that can be named, amazed painters all over Europe. The lamb stands for Jesus, who Christians call the Lamb of God, and the blood running into a cup stands for his sacrifice.',
    look: ['The lamb on the altar in the middle, with blood flowing from its chest into a gold cup.', 'Adam and Eve, nearly life size and naked, on the far left and right of the top row.'],
  },
  'the-arnolfini-portrait': {
    text: 'A rich Italian merchant and his wife at home in Bruges, painted in amazing detail. Nobody is sure what is going on: a wedding, a contract, or a memorial to a wife who had died.',
    stories: [
      ['Who the couple are', 'He’s probably Giovanni di Nicolao Arnolfini, a merchant from Lucca in Italy who sold silk in Bruges. She may be a wife who had died a year before, which would explain why only the candle over his head is lit. She isn’t expecting a baby. She’s holding up a huge, fashionable dress with a fur lining.'],
      ['Expensive things, and a mirror', 'Everything in the room cost a lot: the brass lamp, the bed hangings, the oranges from the south, and the coloured glass. Van Eyck painted it all as if he were counting it. In the mirror, about as wide as your thumb is long, are the backs of the couple and two people coming in. One may be Van Eyck himself.'],
    ],
    fits: 'Jan van Eyck worked for the Duke of Burgundy, one of the richest men in Europe. He didn’t invent oil paint, as people used to say, but showed what it could do. Its slow drying let him build up thin layers that glow. Nobody had painted light on brass or fur like this. Italian painters saw work like his and copied it.',
    look: ['The round mirror on the back wall, which shows the whole room from behind, and two more people in the doorway.', 'The words above it: “Jan van Eyck was here, 1434”.'],
  },
  'the-battle-of-san-romano': {
    text: 'Knights in armour charge on horses that look like rocking horses, with broken lances lying on the ground. It shows a battle in 1432 between Florence and Siena, in Italy, and is one of three panels of the same battle.',
    stories: [
      ['The battle', 'In June 1432 the army of Florence, led by the soldier Niccolò da Tolentino, met the army of Siena near the tower of San Romano, in Tuscany. It was a small fight that ended with no clear winner, but the people of Florence said that they had won. Niccolò is the man on the white horse, in a huge red and gold hat.'],
      ['Three panels, three cities', 'A rich Florentine family, the Bartolini Salimbeni, paid for the three panels for their house. Lorenzo de’ Medici, the ruler of Florence, wanted them so much that he got hold of them, probably by force, and hung them in his own bedroom. Today one is in the National Gallery in London, one in the Uffizi in Florence and one in the Louvre in Paris.'],
    ],
    fits: 'Paolo Uccello was fascinated by perspective, the new way of making things seem to go back into the distance. He laid the broken lances on the ground and a fallen knight in neat lines leading into the picture. Some of the armour was once covered in real silver leaf, which has turned dark.',
    look: ['The broken lances on the ground, which all point into the distance.', 'Niccolò da Tolentino on a white horse, wearing a huge red and gold hat instead of a helmet.'],
  },
  'the-baptism-of-christ': {
    text: 'John the Baptist pours water over the head of Jesus in a calm river. A white dove hovers over them, three angels watch from beside a tree, and the landscape behind is the Tuscan countryside where the painter lived.',
    stories: [
      ['Painted for his home town', 'Piero della Francesca came from Sansepolcro, a small town in Tuscany, in Italy. He probably painted this around 1450 for a church there. The town’s name means Holy Sepulchre, and its own hills and roads are in the background.'],
      ['The man taking off his shirt', 'Behind Jesus, a man is pulling his shirt over his head, ready to be baptised next. He is caught at a clumsy, everyday moment, in the middle of a very solemn scene.'],
    ],
    fits: 'Piero was also a mathematician who wrote about geometry and perspective, and his pictures are calm, still and carefully measured. He was nearly forgotten for centuries. The National Gallery in London bought this in 1861, and in the 1900s painters and writers came to see him as one of the greatest of the Renaissance.',
    look: ['The white dove over Jesus’s head, which stands for the Holy Spirit.', 'The man pulling his shirt over his head behind Jesus.'],
  },
  primavera: {
    text: 'Nine figures from Roman myth in an orange grove, with Venus in the middle. The title means “spring”. It was made for the Medici family, and there are hundreds of plants in it, painted well enough to name.',
    stories: [
      ['Who the figures are', 'Zephyr, the cold spring wind, grabs a nymph called Chloris. Flowers come out of her mouth, and she turns into Flora, goddess of spring, who scatters roses. Venus stands in the middle, with blind Cupid firing an arrow above her. The Three Graces dance, and Mercury, on the left, pushes away the last clouds with his stick.'],
      ['It was made for the Medici family', 'It was made in about 1480 for a member of the Medici, the banking family who ran Florence, perhaps for a wedding. The oranges may be a joke on their name. Clever men at their court were trying to join up old myths and Christian ideas, and the picture may be a puzzle for them to talk about. There are about 500 plants of nearly 200 kinds.'],
    ],
    fits: 'Before Primavera, big paintings in Italy were nearly always for churches. Botticelli painted old gods for a rich man’s house, at the size of an altarpiece. He painted another famous picture of a goddess, The Birth of Venus, a few years later. Then the preacher Savonarola turned Florence against such things, and Botticelli’s last pictures were gloomy and religious. He was forgotten for about 300 years.',
    look: ['On the right, the blue-green wind god Zephyr grabs a nymph, who turns into Flora, in the flowery dress.', 'The Three Graces dancing in see-through robes.'],
    know: ['People have argued for centuries about what it means.'],
  },
  'the-lamentation-of-christ': {
    text: 'The dead body of Jesus lies on a marble slab, seen from his feet, with three mourners weeping beside him. The view from the end makes the body look short and heavy, as if you were standing right at the foot of the slab.',
    stories: [
      ['A body seen from the feet', 'Andrea Mantegna, an Italian painter, painted this around 1480. Drawing something pointing straight at you, called foreshortening, is very hard, and he made it look real. He also cheated a little: the feet are drawn smaller than they would really look, so that they don’t hide the body.'],
      ['The wounds and the mourners', 'You can see the holes left by the nails in Jesus’s hands and feet. On the left, the Virgin Mary, St John and Mary Magdalene weep. The picture was still in Mantegna’s studio when he died, and his sons sold it to pay his debts.'],
    ],
    fits: 'In the Bible, after Jesus died on the cross, his followers took the body down and mourned over it before burying it. Painters call this scene the Lamentation. Most showed it from the side. Mantegna’s bold view from the feet is still copied by photographers and film makers.',
    look: ['The soles of Jesus’s feet, with the holes left by the nails.', 'The weeping faces squeezed into the left edge.'],
  },
  'virgin-of-the-rocks': {
    text: 'The Virgin Mary kneels in a dark, rocky cave with the baby Jesus, the baby John the Baptist and an angel. Leonardo painted two versions. This one, the first, is in the Louvre in Paris. The second is in the National Gallery in London.',
    stories: [
      ['A row over money', 'In 1483 a religious group in Milan, the Confraternity of the Immaculate Conception, asked Leonardo da Vinci and two brothers, the De Predis, to paint an altarpiece. There was a long quarrel about how much they should be paid. The first version probably went to someone else, possibly the King of France, and Leonardo and his helpers painted a second one for the church.'],
      ['Who is who', 'On the left the baby John the Baptist kneels and prays. On the right the baby Jesus blesses him. Mary reaches out a hand over Jesus, and the angel Uriel points at John. In the London version the angel doesn’t point, and the figures have haloes.'],
    ],
    fits: 'Leonardo was interested in rocks, plants and water as a scientist, and painted them as he’d seen them. The soft shadows, which blur the edges, are called sfumato, an Italian word meaning smoky. He used them again in the Mona Lisa.',
    look: ['The angel on the right, pointing at the baby John the Baptist.', 'The real kinds of plants growing out of the rocks.'],
  },
  'the-birth-of-venus': {
    text: 'The goddess of love, born from the sea and fully grown, is blown ashore on a giant shell. It was one of the first big paintings of a naked goddess since ancient Rome.',
    stories: [
      ['The myth of how Venus was born', 'In Greek myth the god Uranus was cut to pieces by his son, and a part of him fell in the sea. Venus grew from the foam. Here two winds blow her ashore, probably on Cyprus, with roses falling round her, and one of the Hours, goddesses of the seasons, runs to cover her up.'],
      ['Why a naked goddess was something new', 'Christian artists had painted naked women mostly as Eve, who was ashamed. Botticelli copied the pose of an ancient statue. She couldn’t really stand like that, with all of her weight off to one side. It’s on canvas, which was cheaper than wood and used for country houses, so it may have hung in a Medici villa.'],
    ],
    fits: 'Botticelli also painted Primavera, a picture of Venus and spring, for the Medici, the family who ruled Florence. Both pictures are in the Uffizi gallery there. Botticelli was out of fashion by the time he died in 1510, with Leonardo and Michelangelo painting people who seemed solid and alive. The Victorians brought him back, and now this is one of the most copied pictures there is.',
    look: ['Her neck is too long and her shoulder slopes too much. He cared more about grace than anatomy.', 'A nymph on the right, ready with a cloak covered in flowers.'],
    know: ['It was hardly known for centuries, until the Victorians rediscovered Botticelli.'],
  },
  'the-last-supper': {
    text: 'The moment after Jesus tells his disciples that one of them will betray him. Leonardo painted it on the wall of a monks’ dining room, with an experimental method that started to flake off within a few years.',
    stories: [
      ['Jesus says that one of them will betray him', 'Jesus has just said that one of his 12 disciples will betray him. The shock runs down the table like a wave. They’re in groups of three. Peter leans over with a knife. Thomas points a finger up. Judas, who has already been paid, pulls back. Other painters had put Judas on his own side of the table. Leonardo put him among the others.'],
      ['Why the paint began to fall off', 'On a wall you should paint fast, on wet plaster, so that the colour sinks in. Leonardo liked to take his time. He’d come and stare at it for hours, put in one stroke, and go. So he painted on a dry wall, and the paint began to come off while he was still alive. When the head of the monastery complained, he said that he might use his face for Judas.'],
      ['How it has survived', 'Monks cut a door through Jesus’s feet. Napoleon’s soldiers kept horses in the room. In 1943 a bomb took off the roof, and the wall stood behind sandbags. A repair that ended in 1999 took over 20 years, much longer than the painting.'],
    ],
    fits: 'Leonardo made it in Milan, for its duke, between about 1495 and 1498. It showed other artists how to tell a story through faces and hands, at the one moment when everything changes. He finished very few big paintings. This and the Mona Lisa are the best known in the world, though so little of the original paint of this one is left.',
    look: ['Judas, fourth from the left as you see it, leaning back into the shadow and holding a small bag.', 'All the lines of the room meet at Jesus’s head.'],
  },
  'vitruvian-man': {
    text: 'A drawing of a man in two positions at once, fitting inside a circle and a square. Leonardo was testing the ideas of Vitruvius, a Roman architect, who said that a well-built temple should have the proportions of a body.',
    stories: [
      ['A man in a circle and a square', 'Vitruvius, a Roman builder, wrote that a man with his arms and legs out fits in a circle and in a square. Several people had tried to draw it, with odd results, because they gave both shapes the same centre. Leonardo measured real young men, and saw that the centre of the square has to be lower. That’s why his works.'],
      ['The notes on the page', 'Above and below he wrote, backwards, how the parts compare: a man’s height is the same as his outstretched arms, and his foot is a seventh of it. He used the same pages of his notebooks for everything, from flying machines to shopping lists, and filled thousands of them.'],
    ],
    fits: 'For people in the Renaissance it said that the human body was a model for the whole universe. Leonardo didn’t see art and science as different things: he cut up over 30 bodies to see how they worked. It’s from about 1490, before The Last Supper. Now it’s on Italy’s one-euro coin, though the drawing itself, in Venice, is hardly ever on show because light would fade it.',
    look: ['The writing is backwards. Leonardo was left-handed, and often wrote in mirror writing.', 'The centre of the circle is the navel, and the centre of the square is lower down.'],
  },
  'lady-with-an-ermine': {
    text: 'Cecilia Gallerani, who was about 16 and the mistress of the Duke of Milan, Leonardo’s employer. She turns as if someone has just come into the room, which was a new way to paint a portrait.',
    stories: [
      ['Who Cecilia Gallerani was', 'Cecilia Gallerani came from an ordinary family in Milan, wrote poetry and spoke Latin. By about 16 she was the lover of the duke, Ludovico Sforza, who employed Leonardo. The next year he married somebody else, and Cecilia had a baby. The duke found her a count to marry, and she took the picture with her. Years later she said that she didn’t look like that any more.'],
      ['A new kind of portrait', 'Until then, portraits in Italy showed people from the side, like heads on a coin. She turns, and so does the ermine, as if both had heard the same voice. The ermine stood for purity, and for the duke, who had been given the Order of the Ermine.'],
      ['It is stolen by the Nazis', 'A Polish prince bought it in Italy in about 1800 for his mother. The Nazis took it, and it hung in the office of Hans Frank, who ran occupied Poland. In 1945 American soldiers found it in his house in Bavaria.'],
    ],
    fits: 'Leonardo’s four portraits of women run from stiff Ginevra de’ Benci, through this one, to the Mona Lisa. You can watch him learn to paint not just a face, but someone thinking. The black background isn’t his, and was added much later. She’s back in Kraków, and is Poland’s most famous picture.',
    look: ['The ermine was the duke’s badge, and its Greek name, galê, plays on hers.', 'Her hand is as tense as the animal is.'],
  },
  'the-garden-of-earthly-delights': {
    text: 'Three panels, packed with tiny figures. On the left is the Garden of Eden, in the middle a crowd of naked people with giant fruit and birds, and on the right is Hell. It may be a warning, or a dream of paradise.',
    stories: [
      ['What the three panels show', 'On the left God gives Eve to Adam, and a cat already has a mouse in its mouth. In the middle crowds of naked people ride animals, eat strawberries as big as themselves, and climb into eggs and shells. On the right it’s night. Cities burn, a bird-headed monster eats people and drops them down a hole, and sinners are crucified on a harp.'],
      ['What it might mean', 'Most people think that it’s a sermon: pleasure is as sweet as a strawberry, lasts as long, and leads to Hell. Others see the middle as how the world would have been without sin. It looks like a church altarpiece, but it was made for a palace in Brussels, where guests probably stood round it and argued.'],
    ],
    fits: 'Bosch lived in a small Dutch town, belonged to a religious club, and is hardly known apart from his pictures. At the same time in Italy Leonardo and Michelangelo were painting perfect bodies. Philip II of Spain, a very strict Catholic, had it taken to his monastery, and it’s now in the Prado. The Surrealists, 400 years later, thought that he was one of them.',
    look: ['In Hell, a man whose body is a broken egg on tree trunks, and a pair of ears with a knife.', 'Musical instruments used for torture.'],
    know: ['When the side panels are closed they show the world being created, in grey. Philip II of Spain bought it.'],
  },
  'salvator-mundi': {
    text: 'Christ as “saviour of the world”, giving a blessing with one hand and holding a glass ball in the other. It was sold for under £50 in 1958 as a copy. After it was cleaned, some experts said it was by Leonardo himself.',
    stories: [
      ['It is lost, then sold for £45', 'Leonardo is thought to have painted Christ like this in about 1500, perhaps for the King of France. Charles I of England owned one. Then it vanished. In 1958 a dark, damaged picture was sold in London for £45. In 2005 two dealers bought it in New Orleans for just over $1,000.'],
      ['Is it really by Leonardo?', 'It was cleaned, and old overpaint came off. Under it was a second position for the thumb, the sort of change that somebody makes who’s thinking and not copying. The National Gallery showed it as a Leonardo in 2011. Some experts agree, others think that his pupils did most of it. A good deal of what we see was painted by the woman who repaired it.'],
      ['It becomes the most expensive painting ever sold', 'In November 2017 it was sold in New York for $450.3 million, the most that has ever been paid for a work of art. The buyer was reported to be acting for the Crown Prince of Saudi Arabia. Nobody has seen it in public since.'],
    ],
    fits: 'Fewer than 20 paintings are generally agreed to be by Leonardo, and none had turned up for a century. So it matters a great deal whose hand it was, and the same boards and paint can be worth £45 or a fortune. It tells you more about the art market now than about 1500.',
    look: ['The crystal ball doesn’t bend the cloth behind it, as a real one would.', 'The hand giving the blessing is in better condition than the face.'],
  },
  'self-portrait-at-twenty-eight': {
    text: 'Albrecht Dürer looks straight out at you, with long curled hair and a fur collar. Portraits then were usually painted from the side or at an angle. Facing straight on like this, he looks like pictures of Jesus.',
    stories: [
      ['A painter who looks like Christ', 'Dürer painted this in 1500, when he was 28, in Nuremberg in Germany. Painters usually only showed Jesus face on like this. Dürer seems to be saying that an artist’s gift to create comes from God. Some people think that it was simply showing off.'],
      ['What the writing says', 'On the right, in Latin, gold letters say: “I, Albrecht Dürer of Nuremberg, painted myself like this, in lasting colours, at the age of 28.” On the left are the year 1500 and his initials, A above D, which he used as a sign on all his work.'],
    ],
    fits: 'Dürer was one of the first artists to make many pictures of himself, and he became famous all over Europe through his prints. He had visited Italy and wanted German painters to be respected like Italian ones, as thinkers, not just craftsmen.',
    look: ['His right hand, touching the fur of his collar.', 'The monogram, a big A with a D under it, on the left.'],
  },
  'young-hare': {
    text: 'A hare in watercolour, with every hair and whisker in place. Dürer made it as a study, and it has been copied ever since.',
    stories: [
      ['How he painted the fur', 'Dürer painted a brown wash first, to give the shape and the light, and then put in the fur a hair at a time, with brown, black and white. Each patch goes a different way. In the hare’s eye is a tiny window, so he probably had it in his workshop in Nuremberg. It looks ready to run.'],
      ['He was one of the first artists to sign everything', 'Dürer put the date, 1502, and his famous AD at the bottom, though it was only a drawing for practice. He was one of the first artists to sign everything. When someone in Venice copied his prints, initials and all, he went to law about it.'],
    ],
    fits: 'Dürer was a goldsmith’s son who went twice to Italy, and brought the Renaissance back to Germany. Artists in the north had always been good at detail. He thought that the smallest things in nature were worth a picture of their own, and he also painted a clump of weeds. The hare is in the Albertina in Vienna, and is kept in the dark for years between showings.',
    look: ['The reflection of a window in its eye.', 'The date and his famous monogram, a D inside an A.'],
    know: ['Nobody knows if he drew it from a live hare or a dead one, or some of each.'],
  },
  'mona-lisa': {
    text: 'Probably Lisa Gherardini, the wife of a Florentine silk merchant. Leonardo never handed it over. He kept working on it for years, and took it with him to France, where the king bought it.',
    stories: [
      ['Who she was', 'She’s almost certainly Lisa Gherardini, whose husband, Francesco del Giocondo, sold silk in Florence. In Italy the picture is called La Gioconda. Francesco asked for it in about 1503, perhaps because they had a new baby or a new house. Francesco never got it. Leonardo kept it with him and worked on it for years, and took it to France, where he died in 1519. King Francis I had it.'],
      ['How Leonardo painted the smile', 'Leonardo built the face up from dozens of layers, some thinner than a hair. There are no lines, only shadows that melt, which Italians call sfumato, or “smoky”. Look at her eyes and she seems to smile. Look at her mouth and it goes away.'],
      ['It is stolen from the Louvre', 'On 21 August 1911 Vincenzo Peruggia, a glazier who had worked at the Louvre, walked out with it under his smock. Nobody noticed until the next day. Picasso was questioned. People queued to see the empty space on the wall. Two years later Peruggia tried to sell it in Florence, and said that he was taking it home to Italy.'],
    ],
    fits: 'Until it was stolen from the Louvre in 1911, it had been one great picture among many. The theft put it in every newspaper in the world. About eight million people a year come to see it now, behind bulletproof glass, and are often surprised that it’s only 77 centimetres high. Hardly any portrait before it showed so much of the person’s inner life, and nearly every one since owes it something.',
    look: ['The corners of her mouth and eyes are blurred, which is why her smile seems to come and go.', 'The landscape on the left is lower than on the right.'],
  },
  'the-tempest': {
    text: 'A nearly naked woman feeds a baby, a young man looks on, and lightning flashes over a town. No one has ever worked out what the story is. It was one of the first paintings where the landscape matters as much as the people.',
    stories: [
      ['Nobody knows what the story is', 'A man with a staff stands on the left, a woman with only a cloth round her feeds a baby on the right, and a stream runs between. They don’t look at each other. He has been called a soldier and a gypsy, they’ve been called Adam and Eve, and at least 50 theories have been written down. An X-ray found another naked woman where the man is, so perhaps Giorgione made it up as he went.'],
      ['The weather is the main subject', 'Behind them the light has turned green and strange, as it does just before the rain. A bolt of lightning hangs over the town. It was one of the first pictures ever painted where the weather is the main thing in it.'],
    ],
    fits: 'Giorgione was the most exciting young painter in Venice, taught Titian, and died in 1510, in his early thirties, probably of the plague. He may have been the first to paint pictures that are about a mood, and not a story. Only a handful are certainly by him. Venice went on being the home of colour and soft light, while Florence was the home of drawing.',
    look: ['The storm light on the buildings.', 'X-rays show that there was once a second woman where the man is.'],
  },
  'praying-hands': {
    text: 'A drawing of two hands pressed together in prayer, in grey and white on blue paper. It’s one of the most copied pictures in the world, on cards, plaques and gravestones.',
    stories: [
      ['A study for an altarpiece', 'Albrecht Dürer drew it around 1508, in Nuremberg in Germany, as a practice drawing for the hands of an apostle in a large altarpiece. He made several such studies of heads, feet and hands. The altarpiece itself was destroyed in a fire in 1729, so drawings like this are what is left of it.'],
      ['The story of the brother', 'There’s a popular story that Dürer’s brother worked in the mines to pay for Albrecht’s training, and ruined his hands, and that these are his hands. It isn’t true. It was made up long after Dürer died.'],
    ],
    fits: 'Paper was expensive, and blue paper that was coloured by hand was a luxury. Dürer drew in dark ink with a brush, then added the white highlights, so that the hands seem to stand out from the page. It’s in the Albertina in Vienna, with his drawing of a young hare.',
    look: ['The white highlights on the fingertips and knuckles.', 'The sleeves, which show the drawing was of a real person kneeling.'],
  },
  'the-school-of-athens': {
    text: 'The great thinkers of ancient Greece, all together in a huge hall that never existed. Raphael was in his twenties when he painted it on a wall of the Pope’s rooms.',
    stories: [
      ['Which thinkers are in it', 'Plato, with the white beard, points up. He thought that the real world was one of ideas. Aristotle, his pupil, holds his hand flat: look at what’s in front of you. On the left Socrates counts off points on his fingers. Pythagoras writes in a book, and on the right Euclid bends down with a compass. Diogenes, who owned nothing, sprawls on the steps.'],
      ['He used the faces of artists he knew', 'Plato has the face of Leonardo da Vinci. Euclid is the architect Bramante, who had got Raphael the job. The gloomy man on his own at the front, Heraclitus, is thought to be Michelangelo. He was painting the Sistine Chapel ceiling a few yards away. Raphael saw it before it was finished, came back, and added him.'],
    ],
    fits: 'Raphael painted it for Pope Julius II’s own library, between 1509 and 1511, facing a picture of the Church’s great thinkers. That a Pope wanted pagans on his wall says a lot about the Renaissance. It shows what the age wanted: calm, balance and clear thinking. Raphael died at 37, on Good Friday 1520, and the time that we call the High Renaissance is often said to end with him.',
    look: ['In the middle, Plato points up to the world of ideas, and Aristotle holds his hand out over the real one.', 'Raphael put himself in, on the far right, looking at us.'],
  },
  'the-creation-of-adam': {
    text: 'God reaches out to give life to the first man, and their fingers almost touch. It’s one of nine scenes from the Book of Genesis down the middle of the Sistine Chapel ceiling.',
    stories: [
      ['God is about to give Adam life', 'Adam lies on the earth, strong and limp. God rushes in from the right with a crowd of angels, stretching out his arm. The gap between the fingers is where all the life is. The girl under God’s arm may be Eve, waiting to be made.'],
      ['Michelangelo didn’t want to paint the ceiling', 'Michelangelo said that he was a sculptor, not a painter. Pope Julius II made him do it. He worked from 1508 to 1512 on a platform that he had designed, standing with his head back and paint dripping in his eyes. He wrote a poem to a friend about it: “My beard toward Heaven, I feel the back of my brain upon my neck.” When the Pope asked when it would be done, he said: “When I can.”'],
    ],
    fits: 'There are over 300 figures on the ceiling, from the making of the world to Noah drunk. Michelangelo painted God as a powerful old man with a beard, and most people have pictured him that way since. More than 20 years later he came back to the same chapel, older and darker, to paint The Last Judgement on the end wall.',
    look: ['The tiny gap between the fingers.', 'The cloak round God is shaped a lot like a human brain. That may or may not be on purpose.'],
  },
  'the-sistine-madonna': {
    text: 'Mary walks towards us on the clouds with the baby Jesus, between two saints, as green curtains open. It was made for a church in Piacenza, and Pope Julius II paid for it.',
    stories: [
      ['Mary walks on the clouds', 'Two green curtains are drawn back, and Mary comes barefoot down towards us with a big, serious baby. Neither of them is smiling. The Pope’s saint, Sixtus, on the left, has his crown on the ledge, and he points out at the people in the church. St Barbara looks down. They may have been looking across the church at a crucifix, which would explain the fear in their eyes.'],
      ['The two famous little angels', 'At the bottom two small angels lean on the ledge, looking bored. They were added to fill the space. Now they’re on mugs, socks and birthday cards all over the world, and people are surprised to find that they belong to something bigger.'],
      ['Sold, hidden in a tunnel and taken to Moscow', 'Monks in Piacenza sold it in 1754 to the King of Saxony. In the Second World War it was hidden in a tunnel, and in 1945 the Red Army took it to Moscow, and gave it back ten years later.'],
    ],
    fits: 'Raphael painted it in about 1512. He was known all over Italy for his gentle Madonnas, and this was one of the last, and the grandest. For the Germans it became the picture of all pictures. The writer Dostoevsky kept a print of it over his desk, and died beneath it.',
    look: ['The two bored little angels at the bottom, who are now more famous than the rest of it.', 'The clouds behind are full of faint angels’ faces.'],
    know: ['Soviet soldiers took it to Moscow after the Second World War. It went back to Dresden in 1955.'],
  },
  'the-ugly-duchess': {
    text: 'An old woman in a dress and horned headdress that were long out of fashion. She holds a rosebud, as if she hopes to be courted. It’s probably a joke about vanity.',
    stories: [
      ['An old woman dressed as a young one', 'She’s wearing her best, but the dress shows far too much, and the headdress was in fashion when she was a girl. The rosebud is an invitation. Opposite her hung a picture of an old man, holding up a hand to say no thank you. The two together were a laugh at people who won’t act their age.'],
      ['Was she ill?', 'Some doctors think that she had a rare bone disease, Paget’s, which makes bones swell. Others say that it’s only a cruel cartoon. Massys had seen copies of drawings by Leonardo, who used to follow odd-looking people about to sketch them, and one of them looks just like her.'],
    ],
    fits: 'Massys was the leading painter in Antwerp in about 1513, when it was becoming the busiest port in Europe, and most of his work was religious. Renaissance painters were in love with beauty, and he went looking for the opposite. Three and a half centuries later John Tenniel, who drew the pictures for Alice’s Adventures in Wonderland, seems to have borrowed her for the Duchess.',
    look: ['The rosebud hasn’t opened, and isn’t likely to.', 'She was one of a pair, with an old man who holds up his hand to say no.'],
  },
  'melencolia-i': {
    text: 'A gloomy winged woman sits with her head on her hand, surrounded by tools she isn’t using. It’s an engraving, a print made from a copper plate, and one of the most argued about pictures ever made.',
    stories: [
      ['A puzzle full of objects', 'Albrecht Dürer made it in 1514 in Nuremberg, in Germany. Around the woman lie a saw, nails, a plane, a ball, a big stone shape with odd sides, a ladder, scales, an hourglass and a bell. A bat-like creature flies over the sea carrying the title. Writers have been trying to explain it for five hundred years.'],
      ['The magic square', 'On the wall is a square of sixteen numbers. Each row, each column and each diagonal adds up to 34. The two middle numbers in the bottom row make 1514, the year it was made. Dürer’s mother had died that year.'],
    ],
    fits: 'In those days doctors believed in four moods, each caused by a fluid in the body. Melancholy, the gloomy one, was thought to be the mood of thinkers and artists. So she may be the artist who has run out of ideas. It’s one of Dürer’s three greatest engravings.',
    look: ['The square of numbers on the wall behind her, with 1514 in the bottom row.', 'The bat-like creature in the sky, holding up the title.'],
  },
  'sacred-and-profane-love': {
    text: 'Two women who look alike sit on either side of a stone fountain in the countryside. One is richly dressed, the other is almost naked. A little Cupid stirs the water between them.',
    stories: [
      ['A wedding present', 'Titian painted it in Venice, around 1514, probably for the wedding of Niccolò Aurelio, an important official, to a young widow called Laura Bagarotto. His coat of arms is carved on the fountain. The dressed woman wears white, like a bride, with myrtle leaves, a sign of marriage.'],
      ['A title added later', 'The name Sacred and Profane Love was only given to it about 150 years later. Nobody is sure what Titian meant. One idea is that the two women stand for love on Earth and love in Heaven, both of them good.'],
    ],
    fits: 'It’s in the Borghese Gallery in Rome. In 1899 a member of the Rothschild family, the bankers, offered more for it than the whole gallery and its park were said to be worth. The offer was turned down. Titian became the greatest painter in Venice, famous for his colour.',
    look: ['Cupid in the middle, stirring the water in the fountain.', 'The carving on the side of the fountain, with a horse being led and a man being beaten.'],
  },
  'the-rhinoceros': {
    text: 'Dürer never saw a rhino. One had been sent from India to Lisbon, and he drew this from a letter and a rough sketch. It looks as if it’s wearing armour, but for more than 200 years people in Europe thought this was right.',
    stories: [
      ['A rhino is sent to Portugal', 'In 1514 an Indian sultan gave a rhino, called Ganda, to a Portuguese governor, who sent it home by ship. Nobody in Europe had seen one for over 1,000 years. The King of Portugal set it against a young elephant, to see whether they were really enemies, as the Romans had said. The elephant ran away.'],
      ['Dürer draws an animal he has never seen', 'A letter about it reached Nuremberg, with a sketch. Dürer had never seen the animal, and he turned its folds of skin into plates of armour with rivets, gave it scaly legs, and put a small twisted horn on its shoulders. He cut it as a print, so that it could be sold cheaply in thousands.'],
      ['The rhino drowns', 'The king decided to send Ganda on to the Pope, with a green velvet collar. The ship sank in a storm off Italy. It was chained to the deck, and drowned.'],
    ],
    fits: 'Dürer’s version was so convincing that schoolbooks in Germany were still using it in the 20th century, long after real rhinos had been seen. It shows how powerful the new art of printing was. For the first time, people everywhere could have the same picture in their heads, whether it was right or wrong.',
    look: ['The small extra horn on its back, which isn’t real.', 'The scales on its legs.'],
  },
  'bacchus-and-ariadne': {
    text: 'Theseus has left Ariadne on the island of Naxos, and his ship is sailing off. Then Bacchus, the god of wine, arrives with his noisy followers. He sees her, falls in love and leaps out of his chariot.',
    stories: [
      ['Bacchus falls in love with Ariadne', 'Ariadne had helped Theseus to kill the Minotaur and escape from the maze on Crete. He took her as far as Naxos, and left while she was asleep. His white sail is on the left. She’s waving to him when she hears cymbals. Bacchus, god of wine, comes round the trees with a drunken crowd, and jumps down to her. He promises her the sky, and her crown turns into stars.'],
      ['It was painted for the Duke of Ferrara', 'The Duke of Ferrara wanted a private room of pictures about love and wine by the best artists in Italy. Raphael was to do this one, and died. Titian took over in 1520, and kept the duke waiting. The two cheetahs that pull the chariot may come from the duke’s own zoo. A man wrestles with snakes, and a small goat-legged boy drags a calf’s head like a toy.'],
    ],
    fits: 'Titian was the greatest painter in Venice for 60 years. The city was where the best colours came in by sea, and he used them all, with a blue from Afghanistan that cost more than gold. When the National Gallery cleaned it in the 1960s, people were shocked at how bright it was. Rubens and Velázquez both learned from him.',
    look: ['His jump: he’s caught in mid-air.', 'The ring of stars at the top left, a crown he’ll turn into a constellation for her.'],
  },
  'the-ambassadors': {
    text: 'Two young Frenchmen at the court of Henry VIII, with globes, instruments and books that show how much they know. Under it all runs a reminder that they’ll die.',
    stories: [
      ['Who the two men are', 'On the left is Jean de Dinteville, the French ambassador in London, who was 29. On the right is his friend Georges de Selve, a bishop, who was 25. It was the spring of 1533. Henry VIII was breaking with the Pope to marry Anne Boleyn, and they were there to watch, and to keep the peace.'],
      ['What the objects on the shelves mean', 'On top are instruments for measuring the sky, and below are things from the earth: a globe, a book on arithmetic, flutes and a lute. One of its strings has snapped, which was a sign of quarrelling. The hymn book is by Martin Luther, whose ideas were splitting the Church.'],
      ['The hidden skull', 'Stand by the right-hand wall and look along the picture, and the grey streak at the bottom turns into a skull. When you can see it, you can’t see the men. In the top corner, half behind the curtain, is Christ on the cross.'],
    ],
    fits: 'Holbein was a German who came to England for work, because the new Protestants at home didn’t want paintings in churches. He became the king’s painter, and nearly everything that we think we know about how Henry VIII and his court looked comes from him. He died in London in 1543, probably of plague.',
    look: ['The strange smear across the floor. Seen from the side, it’s a skull.', 'A lute with a broken string, and a crucifix half hidden by the curtain.'],
    know: ['Holbein also painted the portrait of Henry VIII that everyone knows.'],
  },
  'venus-of-urbino': {
    text: 'A naked young woman lies on a couch and looks straight at us, while maids search a chest for her clothes. She has the name of a goddess but is clearly in a real house in Venice.',
    stories: [
      ['Is she really a goddess?', 'She’s called Venus, but there’s no Cupid, no sea and no shell. She’s in a Venetian bedroom, awake, with a ring and a bracelet on, and she knows that we’re there. At the back two maids look for something for her to wear. It was painted in 1538 for the Duke of Urbino, who had recently married a very young wife. It may be about marriage, with roses for love and a dog for faithfulness, though the dog is asleep.'],
      ['Mark Twain is shocked by it', 'Twain saw it in Florence in 1880, and called it “the foulest, the vilest, the obscenest picture the world possesses”. He was partly joking. His point was that a painter was allowed to show what a writer couldn’t describe.'],
    ],
    fits: 'Titian had begun as the pupil or friend of Giorgione, who painted a sleeping Venus in a landscape. Titian brought her indoors and woke her up. In 1863 Manet turned her into a Paris prostitute in Olympia, and there was an uproar. The line of reclining women goes on through Goya and Ingres to the photographs in magazines.',
    look: ['The little dog asleep at her feet, a sign of faithfulness.', 'The roses in her hand.'],
  },
  'the-last-judgement': {
    text: 'The end of the world, on the wall behind the altar of the Sistine Chapel. Christ raises an arm, the saved float up on the left and the damned are dragged down on the right. There are more than 300 figures.',
    stories: [
      ['The saved and the damned', 'Christ, without a beard and built like an athlete, lifts his arm, and even Mary looks away. The dead climb out of the ground on the left, and are pulled up. On the right the damned are dragged down, and one man covers an eye in horror. At the bottom Charon, from Greek myth, beats them out of his boat.'],
      ['Michelangelo paints his own face on a skin', 'St Bartholomew was skinned alive, and is holding his skin. The sagging face on it is Michelangelo’s own. He was over 60, tired, and worried about his soul.'],
      ['The Church covers up the naked bodies', 'The Pope’s master of ceremonies said that so many naked people belonged in a bath house. Michelangelo painted his face on a devil in Hell, with donkey’s ears and a snake biting him. The man complained to the Pope, who said that he had no power over Hell. In 1564 the Church had cloths painted on, and the painter who did it was known as “the breeches maker” ever after.'],
    ],
    fits: 'Michelangelo had painted the ceiling of the same chapel 25 years before, when everything seemed possible. Since then the Protestants had broken away, and in 1527 soldiers had sacked Rome. The calm of the Renaissance was gone, and you can feel it here. Every Pope is still elected underneath it.',
    look: ['St Bartholomew, below Christ, holding his own flayed skin. The face on it is Michelangelo’s.', 'Charon beating people out of his boat with an oar.'],
  },
  'netherlandish-proverbs': {
    text: 'A Flemish village is crowded with people acting out more than a hundred sayings, word for word. A man bangs his head against a brick wall, a woman puts a blue cloak on her husband, and someone fills in a well after the calf has drowned.',
    stories: [
      ['A picture full of sayings', 'Pieter Bruegel the Elder painted it in 1559, in Antwerp, in what is now Belgium. People have found well over a hundred proverbs in it. Many are about foolishness, like throwing roses before pigs, which is wasting good things on people who can’t value them. Some, like banging your head against a brick wall, are still used in English.'],
      ['The blue cloak', 'The woman in red in the middle is putting a blue cloak on her husband. The saying meant that she was cheating on him. The picture was once called The Blue Cloak because of her.'],
    ],
    fits: 'People in Bruegel’s time loved books of sayings. He painted ordinary country people rather than saints or kings, and seems to laugh at their silliness while being fond of them. It’s in the Gemäldegalerie in Berlin.',
    look: ['The man in armour banging his head against a brick wall, on the left.', 'The world upside down, a globe with its cross at the bottom, hanging on the house at the left.'],
  },
  'landscape-with-the-fall-of-icarus': {
    text: 'Icarus flew too near the Sun, and his wings melted. Here he has just fallen into the sea, and nobody notices. A man ploughs, a shepherd looks the other way, and a ship sails on.',
    stories: [
      ['The myth of Icarus', 'Icarus’s father, Daedalus, made wings from feathers and wax so that they could escape from Crete. He told him not to fly too high. Icarus did, and the Sun melted the wax. You have to hunt for him: two white legs in the water, by the ship. In the poem by Ovid the ploughman, the shepherd and the fisherman look up, amazed. Here nobody does.'],
      ['Why nobody is looking', 'There was a saying in the Low Countries: “No plough stops for a dying man.” There seems to be a dead body in the bushes on the left, too. It may be a warning about ambition, or simply how things are.'],
    ],
    fits: 'Nobody is quite sure that Bruegel painted this one. It’s on canvas, and he usually used wood, so it’s probably an early copy of a picture that’s lost. But the idea is like him: he often hid the main event in a crowd of people getting on with their lives. In 1938, with war coming, the poet W. H. Auden saw it in Brussels. “About suffering they were never wrong, the Old Masters,” he wrote.',
    look: ['His legs, kicking in the water near the ship at the bottom right.'],
  },
  'childrens-games': {
    text: 'A town square swarming with over 200 children playing more than 80 games: leapfrog, hoops, stilts, blind man’s buff, piggyback fights and spinning tops. There isn’t a single grown-up having fun.',
    stories: [
      ['Every game in town', 'Pieter Bruegel the Elder painted it in 1560, in Antwerp, in what is now Belgium. People have named more than 80 games in it. Some are still played, like leapfrog and tag. Others, like playing with knucklebones or blowing up a pig’s bladder as a balloon, have gone.'],
      ['Little adults', 'The children have plain faces, and are dressed like small grown-ups. Some think that Bruegel was saying that grown-ups are just as silly as children. Others think that he simply enjoyed showing all the games.'],
    ],
    fits: 'It’s a picture without a story, saints or kings, which was very unusual then. Bruegel painted crowds of ordinary people that you can look at for hours. It’s in the Kunsthistorisches Museum in Vienna, with his Hunters in the Snow and The Peasant Wedding.',
    look: ['The children playing leapfrog, and the one walking on stilts.', 'The boy blowing up a pig’s bladder like a balloon.'],
  },
  'the-triumph-of-death': {
    text: 'An army of skeletons sweeps across a burned land, killing everyone: a king, a cardinal, lovers, card players. Nobody can fight them off, rich or poor.',
    stories: [
      ['Death takes rich and poor', 'Skeletons march in ranks behind coffin lids. One rides a thin horse and swings a scythe, driving people into a huge box. A king holds out his hand, while another skeleton helps itself to his gold. A cardinal is helped along by one in a matching hat. A dog sniffs at a baby. On the hills there’s nothing left but gallows and fires.'],
      ['A dinner party is interrupted', 'At the bottom right a meal has been interrupted. A man draws his sword, and a fool in a chequered suit tries to hide under the table. Two lovers are still singing to each other, and don’t see who is playing the violin behind them.'],
    ],
    fits: 'Plague came back every few years, and Bruegel’s country was ruled by Spain, which was burning people for their religion. A few years after this was painted, in about 1562, a war broke out there that went on for 80 years. The idea goes back to pictures of the Dance of Death after the Black Death. Bruegel had learned a lot from Hieronymus Bosch, a Dutch painter of Hell and monsters. This picture is like his, but without God or the Devil anywhere.',
    look: ['The couple making music at the bottom right, who haven’t noticed the skeleton playing along behind them.', 'A cart full of skulls.'],
    know: ['Plague and war were part of life when it was painted.'],
  },
  'the-tower-of-babel': {
    text: 'In the Bible, people try to build a tower up to heaven, and God stops them by making them all speak different languages. Bruegel sets it by a busy port like Antwerp, and makes it look like the Colosseum, which he had seen in Rome.',
    stories: [
      ['The Bible story', 'In the Book of Genesis everyone on Earth spoke one language. They began to build a tower that would reach heaven. God saw it, and mixed up their words so that they couldn’t understand each other, and they gave up. That was how the Bible explained why there are so many languages.'],
      ['Why the tower will never be finished', 'Bruegel had seen the Colosseum in Rome, and used its arches. But his tower winds up like a snail shell round a hill, so the arches lean, and the higher it gets the worse it is. The bottom isn’t finished, while people are already living in the middle, with washing hung out. Tiny men work huge cranes, all painted correctly.'],
    ],
    fits: 'Bruegel was living in Antwerp, the busiest port in the world, where you’d hear a dozen languages in a morning. Protestants and Catholics there no longer understood each other either. It’s from 1563, and he painted another, smaller and darker, which is in Rotterdam. The European Parliament’s building in Strasbourg reminds a lot of people of it.',
    look: ['The tower leans, and parts of it are falling down while others are still going up.', 'King Nimrod visiting at the bottom left, as stonecutters kneel.'],
  },
  'the-wedding-at-cana': {
    text: 'Jesus’s first miracle, turning water into wine, as a huge Venetian feast with about 130 people. It was painted for the dining room of a monastery in Venice.',
    stories: [
      ['Jesus turns water into wine', 'At a wedding in Galilee the wine ran out, and Jesus told the servants to fill six stone jars with water. On the right a man is pouring it out, red. Another, in a green coat, holds up a glass to look. Jesus sits in the very middle, the only one looking straight at us. Above his head servants are cutting up meat, probably lamb, because Jesus, who would later be killed, was called the Lamb of God.'],
      ['It looks like a party in Venice', 'Everyone else is dressed as if for a feast in Venice in 1563, with Turks, dwarfs, dogs and a parrot. It hung in the dining room of monks, who had to eat in silence. The four musicians are said to be Veronese himself, Tintoretto, Bassano and Titian.'],
      ['Napoleon’s soldiers take it to Paris', 'Napoleon’s soldiers cut it from the wall in 1797. After his defeat it was said to be too fragile to go back, and France sent another painting. The monks’ room now has a perfect digital copy.'],
    ],
    fits: 'Veronese loved crowds and fine clothes. Ten years later he put so many of them into a Last Supper that the Inquisition called him in to explain the drunkards and the man with a nosebleed. He just changed its title. This is the biggest painting in the Louvre, nearly ten metres wide, and most people have their backs to it, looking at the Mona Lisa.',
    look: ['Jesus is in the middle, quite still, while hardly anyone looks at him.', 'The musicians in front are said to be Venetian painters, with Veronese himself in white.'],
  },
  'the-hunters-in-the-snow': {
    text: 'Hunters and their tired dogs trudge home over a hill with only one fox to show for it. Below, a whole valley of people skate and play on the ice.',
    stories: [
      ['Hunters come home with one fox', 'Three hunters come over the hill with their heads down. They’ve caught one thin fox. The dogs are just as tired. At the inn on the left the sign is hanging by one hook, and people are singeing a pig over a fire. Then the hill drops away, and there’s the whole valley, with skaters, curlers and someone who has fallen over.'],
      ['He used only a few colours', 'It’s all done in white, brown, black and a greenish blue, for ice and sky. The row of trees pulls you down the hill, and the bird pushes you out into the air. The mountains come from a trip that Bruegel had made over the Alps. A friend said that he’d swallowed them there, and spat them out again when he got home.'],
    ],
    fits: 'It’s from 1565, for a rich man in Antwerp, one of six pictures of the year. That winter was one of the worst that anyone could remember, in what’s now called the Little Ice Age. It’s one of the first real pictures of winter, and Dutch painters made hundreds after it. It turned into the snow scene on Christmas cards.',
    look: ['The bird gliding over the valley, which leads your eye into the distance.', 'The sharp mountains, which he had seen in the Alps. There are none in the Low Countries.'],
    know: ['It was one of a set about the seasons. Five of them are left.'],
  },
  'the-harvesters': {
    text: 'Farm workers cut and stack golden wheat on a hot summer day. In the front, a group eat lunch under a pear tree and one man sleeps sprawled on his back. The land stretches far away to the sea.',
    stories: [
      ['One of six pictures of the year', 'In 1565 a rich merchant in Antwerp, Niclaes Jonghelinck, asked Pieter Bruegel the Elder for a set of six paintings of the seasons. Five survive. Hunters in the Snow is winter. The Harvesters is late summer. Of the other three, two are in Vienna and one is in Prague. The sixth is lost.'],
      ['Lunch in the field', 'The workers in the front are taking a break. They eat bread, porridge and pears, and drink from jugs. The man sleeping under the tree has his legs apart and his trousers undone. Further off, villagers play a game and swim in a pond.'],
    ],
    fits: 'Before Bruegel, farm work in paintings was usually a small part of a calendar picture in a prayer book. He made it the whole subject, and gave it a huge landscape. It’s in the Metropolitan Museum of Art in New York.',
    look: ['The man asleep under the pear tree.', 'A woman carrying jugs of drink along the path cut through the wheat.'],
  },
  'the-peasant-wedding': {
    text: 'A wedding feast in a barn, with bowls of porridge or soup carried in on a door. Bruegel is said to have dressed up as a peasant to get into parties like this one.',
    stories: [
      ['Which man is the groom?', 'The bride sits still with her hands folded and a silly smile, under a paper crown. Custom said that she did nothing all day. Nobody can agree on which is her husband. He may be the man pouring beer, because the groom had to serve the guests. A child in a hat far too big for it licks a plate.'],
      ['What is happening at the feast', 'The food is only bowls of porridge or soup, carried on a door that has been taken off its hinges. One bagpiper has stopped playing to stare at it. The man in red seems to have one foot too many. The friar and the man with a sword, on the right, may be the landlord.'],
    ],
    fits: 'Writers of the time say that Bruegel used to dress up as a peasant and go to weddings with a friend, bringing presents and pretending to be a relation. He was really an educated man from the city. Before him ordinary country people were only small figures at the edge of a picture. He made them as big as saints. It’s from about 1567, two years before he died, and his two small sons grew up to be painters as well.',
    look: ['The bride sits in front of a green cloth with a paper crown over her. It isn’t clear which one is the groom.', 'The man in red carrying the tray seems to have three feet.'],
  },
  'the-burial-of-the-count-of-orgaz': {
    text: 'Two saints in gold robes lower a dead knight in armour into his grave, watched by a row of Spanish gentlemen in black. Above them, Heaven opens, and an angel carries his soul up to Jesus.',
    stories: [
      ['A miracle in Toledo', 'Don Gonzalo Ruiz, lord of the town of Orgaz, gave money to the church of Santo Tomé in Toledo, in Spain. When he was buried in 1323, people said that St Stephen and St Augustine came down from Heaven and laid him in the tomb themselves. In 1586 the parish priest asked El Greco to paint the story for the church.'],
      ['The painter’s son', 'The boy at the front, pointing at the body, is probably El Greco’s son, Jorge Manuel. A handkerchief in his pocket has 1578 written on it, the year the boy was born. The men in black were real people of Toledo in El Greco’s day, not of 1323.'],
    ],
    fits: 'El Greco means The Greek. Domenikos Theotokopoulos was born on Crete, trained in Venice and Rome, and settled in Toledo. The stretched, flickering figures in Heaven are typical of him. It still hangs in the church it was painted for, over the Count’s tomb.',
    look: ['The boy at the front, pointing down at the dead knight.', 'The two saints in gold, one young and one old with a white beard, holding the body.'],
  },
  'the-armada-portrait': {
    text: 'Queen Elizabeth I in a dress covered with pearls and bows, with her hand on a globe. Through the windows behind her, the English fleet faces the Spanish Armada on one side, and Spanish ships are wrecked in a storm on the other.',
    stories: [
      ['The Armada', 'In 1588 King Philip II of Spain sent a huge fleet, the Armada, to invade England. English fire ships broke up its formation off Calais, and the English attacked it at sea. The Armada sailed home round Scotland and Ireland, and storms wrecked many of its ships. The portrait was painted to celebrate the victory.'],
      ['Her hand on the Americas', 'Elizabeth’s right hand rests on a globe, with her fingers over the Americas. It says that England was now a power at sea, with a claim to the New World. Behind her, on the right, is a crown.'],
    ],
    fits: 'Elizabeth controlled how she was painted, and portraits made her look young and magnificent, like a goddess. There are three versions of this one, by an unknown English painter. One belongs to the Dukes of Bedford at Woburn Abbey, one is in the National Portrait Gallery, and the third was bought for the nation in 2016 for over 10 million pounds.',
    look: ['Her hand on the globe, over the Americas.', 'The two windows: calm sea and English ships on the left, a storm and Spanish wrecks on the right.'],
  },
  vertumnus: {
    text: 'A portrait of the Holy Roman Emperor Rudolf II made completely of fruit, flowers and vegetables. He’s shown as the Roman god of the changing seasons. Luckily he liked it.',
    stories: [
      ['An emperor made of fruit and vegetables', 'Rudolf II ruled from Prague, and collected everything: clocks, stuffed animals, magicians and paintings. Arcimboldo had worked for his family for 25 years, designing parties as well as painting. He showed him with a pear nose, cherries for lips, hair of grapes and corn, and a marrow for a chest.'],
      ['What the fruit means', 'Vertumnus was the Roman god who could change shape, and looked after the seasons. All the plants are from different times of the year, so the picture says that under Rudolf it’s harvest all year round, and he rules nature itself. A poem came with it, to explain. Some of the plants, such as sweetcorn, had only just come from America.'],
    ],
    fits: 'It was painted in Milan in about 1590, when Arcimboldo had retired, and he died a few years later. In 1648 Swedish soldiers robbed the castle in Prague, and it’s still in Sweden. He was forgotten for 300 years, until the Surrealists found him. Dalí thought that he was the father of them all.',
    look: ['A pear for a nose, apples and peaches for cheeks, and pea pods for eyelids.', 'The ear of corn, a new plant from America.'],
  },
  'boy-bitten-by-a-lizard': {
    text: 'A young man with a rose behind his ear jerks back in shock, because a lizard hidden in a bowl of fruit has just bitten his finger. In front of him is a glass vase, with the window reflected in the water.',
    stories: [
      ['Two versions', 'Caravaggio painted it in Rome, in the mid 1590s, when he was young, poor and selling pictures on the street. There are two versions. One is in the National Gallery in London. This one is at the Roberto Longhi Foundation in Florence.'],
      ['A moment caught', 'The boy’s shoulders jump and his face twists. Painters had rarely tried to catch a split second of a sudden feeling before. The flower and the fruit, and the bite, may stand for the pains that come with love.'],
    ],
    fits: 'Caravaggio was soon the most talked about painter in Rome. He painted from real models, with strong light and deep shadow. He was also always in trouble, and in 1606 he killed a man in a fight and had to flee.',
    look: ['The little lizard biting his finger.', 'The window reflected in the glass vase of water.'],
  },
  medusa: {
    text: 'The monster with snakes for hair, whose look turned people to stone, at the moment her head is cut off. It’s painted on a real shield, for a Medici duke.',
    stories: [
      ['Medusa’s head has just been cut off', 'Anyone who looked at Medusa turned to stone. Perseus got near enough to cut off her head by watching her in his shiny shield. She has just seen herself. The head is off, the blood is spurting, and she’s still screaming.'],
      ['Why it’s painted on a shield', 'It’s painted on a round, bulging piece of wood, as if it really were a shield. Cardinal del Monte, who looked after Caravaggio in Rome, gave it to the Grand Duke of Tuscany, who had it in his armoury beside suits of armour. Caravaggio was so clever with the shadow that it seems to sink in when it really sticks out. He used his own face, in a mirror. The snakes are from the River Tiber.'],
    ],
    fits: 'Caravaggio painted it in about 1597, when he was 25 or so and just getting known. Leonardo was said to have painted a monster on a shield as a boy, and Caravaggio may have wanted to beat him. Heads that have been cut off turn up again and again in his work. In one of his last pictures, David holds up the head of the giant Goliath, which has Caravaggio’s own face. By then he had killed a man, and there was a reward for anyone who killed him.',
    look: ['She isn’t looking at us, but down, perhaps at her own reflection.', 'The snakes are ordinary water snakes, painted from life.'],
    know: ['The face is thought to be Caravaggio’s own.'],
  },
  'view-of-toledo': {
    text: 'The Spanish city of Toledo on its hill, under a dark, stormy sky. The green hills and grey buildings look almost lit by lightning.',
    stories: [
      ['A landscape with no people in it', 'El Greco painted it in about 1598, in Toledo, where he lived. It’s one of very few landscapes in Spanish painting from that time. Pictures of places were usually only backgrounds for religious scenes.'],
      ['He moved the buildings', 'El Greco changed things to suit the picture. The great cathedral is on the wrong side of the Alcázar, the castle on the top of the hill. He left out much of the city and made the hill steeper.'],
    ],
    fits: 'El Greco means The Greek. He was born on Crete and settled in Toledo, then one of the richest cities in Spain. His strange colours and stretched shapes were forgotten for centuries, then admired by modern painters in the 1900s. It’s in the Metropolitan Museum of Art in New York.',
    look: ['The bridge over the River Tagus, at the bottom left.', 'The Alcázar, the big square castle, at the top of the hill.'],
  },
  'basket-of-fruit': {
    text: 'A wicker basket of grapes, figs, apples and pears, on the edge of a ledge, against a plain pale background. Some fruit is bruised and wormy, and some leaves are dry and curling.',
    stories: [
      ['A picture with nothing but fruit', 'Caravaggio painted it in Rome, in about 1599. Cardinal Federico Borromeo, the Archbishop of Milan, owned it and left it to the library and gallery that he founded in Milan, the Ambrosiana. It’s one of the first paintings in Italy of just fruit, with nobody in it.'],
      ['Fruit that is going off', 'Look closely and an apple has a wormhole, and some leaves are spotted and dying. Things that look lovely now will rot. The basket juts over the ledge, as if it might fall out of the picture.'],
    ],
    fits: 'Pictures of fruit, flowers or objects are called still lifes. Caravaggio said that it took as much skill to paint good flowers as to paint people. He painted from what he could see, and the bad bits too.',
    look: ['The wormhole in the apple at the front.', 'The dry, curling leaves on the right.'],
  },
  'the-calling-of-st-matthew': {
    text: 'Jesus comes into a dark room where a tax collector is counting money, and points: follow me. Everyone is in the clothes of Caravaggio’s own time, as if it were happening down the road.',
    stories: [
      ['Jesus asks a tax collector to follow him', 'Matthew collected taxes for the Romans, and everyone hated him for it. Jesus came in, said “Follow me”, and he got up and went. Caravaggio puts it in a bare back room in Rome. Five men in feathered hats are round a table with coins on it. Jesus is at the far right, half in the dark, with only his face and hand lit up.'],
      ['Which man is Matthew?', 'Most people think that Matthew is the man with a beard, who points at himself: who, me? Others say that he’s pointing at the boy at the end, who hasn’t looked up from his money. In a second he will.'],
    ],
    fits: 'It was Caravaggio’s first big job for a church, San Luigi dei Francesi in Rome, in 1600, and it’s still there. Rome was full of ideal saints floating on clouds. He took people off the street, and lit them like a stage. Painters came from all over Europe to look, and the Dutch painter Rembrandt, who never went there, learned it from others who had. Six years later Caravaggio killed a man, and had to run.',
    look: ['The beam of light, which follows Jesus’s hand.', 'The hand itself, copied from Adam’s in Michelangelo’s ceiling.'],
  },
  'the-supper-at-emmaus': {
    text: 'After he has risen from the dead, Jesus eats with two disciples who haven’t recognised him. As he blesses the bread, they suddenly do. One is about to jump out of his chair and the other throws his arms wide.',
    stories: [
      ['Jesus is recognised by his friends', 'Two of Jesus’s followers were walking home from Jerusalem, sad that he’d been killed. A stranger joined them, and they asked him to stay to supper. When he broke the bread they saw who it was, and he vanished. Caravaggio paints the second before that.'],
      ['How he makes us feel that we are there', 'One man’s elbow, in a torn sleeve, seems to poke out of the picture. The other has a pilgrim’s shell on his coat, and his hand comes straight at us. The basket is about to fall off the table. There’s a space on our side, as if we could sit down. Jesus is young and has no beard, which might be why they didn’t know him, and people complained.'],
    ],
    fits: 'It’s from 1601, at the height of his fame in Rome. He painted the same story again five years later, just after he’d killed a man called Tomassoni in a fight. That one is darker and quiet, and Jesus looks tired. Caravaggio had to leave Rome after the killing. He died in 1610, aged 38, on his way back to ask the Pope to forgive him.',
    look: ['The basket of fruit, balanced right on the edge of the table.', 'The innkeeper, who has no idea what’s happening.'],
  },
  'judith-slaying-holofernes': {
    text: 'In the Bible, Judith saves her city by getting an enemy general drunk and cutting off his head. Artemisia Gentileschi shows it as hard, bloody work for two strong women.',
    stories: [
      ['The Bible story', 'The Assyrian general Holofernes was besieging a town called Bethulia. Judith, a widow, put on her best clothes and went to his camp. He wanted to sleep with her, drank too much and passed out. She and her maid cut off his head, and took it home in a food bag. The army ran away.'],
      ['How it differs from Caravaggio’s picture', 'Caravaggio had painted it about ten years before, with a dainty Judith who seems to hold the sword by its edge. In Artemisia’s the maid is young, and leans on him with all her weight. Judith has her sleeves rolled up and a knee on the bed. They could be butchers.'],
      ['The painter is attacked, and has to prove it in court', 'At 17 Artemisia was raped by Agostino Tassi, a painter who worked with her father. At the trial in 1612 cords were tightened round her fingers, to test whether she was telling the truth. “It is true, it is true,” she said. He was found guilty, and hardly punished. She painted the first version soon afterwards. This one is from about 1620.'],
    ],
    fits: 'People often see it as her revenge, though it was a popular subject that would sell. She was the first woman to be let into the academy of art in Florence. She had patrons all over Europe, and worked for Charles I in London. “I will show Your Lordship what a woman can do,” she wrote to one. For 300 years many of her pictures were said to be by men.',
    look: ['The maid holding him down. In most versions she only waits with a bag.', 'Judith leaning back to keep the blood off her dress.'],
  },
  'the-laughing-cavalier': {
    text: 'A cheerful 26-year-old Dutchman in very expensive clothes. He isn’t laughing, and there’s nothing to say he was a cavalier. The Victorians gave him the name.',
    stories: [
      ['Who is he?', 'Writing on the picture says that he’s 26, and it’s 1624. His name isn’t there. He may be Tieleman Roosterman, a rich cloth merchant in Haarlem, or somebody sending a picture of himself to a girl. The bees, arrows, flaming hearts and knots on his sleeve were all signs of love, with its sweetness and stings.'],
      ['Hals’s quick way of painting', 'Stand near it, and the lace and the gold thread fall apart into quick dabs. Step back, and they’re there. Hals put paint straight on, fast, and left it. The low view and the elbow stuck out at us make him look very pleased with himself.'],
      ['Two rich men fight to buy it', 'In 1865 Lord Hertford and Baron Rothschild both wanted it, and it went for 51,000 francs, more than six times what was expected. When it was shown in London, the newspapers gave him his name.'],
    ],
    fits: 'Holland had won its freedom from Spain, and was getting rich. Its merchants wanted pictures of themselves, not of saints. Hals had plenty of work and was always in debt, with more than ten children. He died poor, in 1666. Two centuries later Manet and van Gogh came to look at his brushwork. Van Gogh said that he had 27 different blacks.',
    look: ['The sleeve, embroidered with bees, arrows, flames and lovers’ knots, all signs of love.', 'His eyes seem to follow you.'],
    know: ['Nobody knows who he was. Two rich bidders drove his price up six times over in 1865.'],
  },
  'the-anatomy-lesson-of-dr-nicolaes-tulp': {
    text: 'A public lesson in Amsterdam, with a dead criminal on the table. The men had each paid to be in it. Rembrandt, who was 25, made it a scene instead of a row of faces, and it made his name.',
    stories: [
      ['Surgeons cut up a criminal in public', 'Once a year, in winter so that it didn’t smell, the surgeons of Amsterdam cut up an executed criminal in front of people who had bought tickets. The body is Aris Kindt, a thief hanged on that day, 31 January 1632, for stealing a coat. His face is in shadow. Dr Tulp has lifted up the muscles that bend the fingers, and does it with his own left hand.'],
      ['Rembrandt makes a group portrait interesting', 'Each man had paid to be in the picture, and usually they’d have been lined up. Rembrandt leaned them over one another, and gave each a different thought. Real lessons began with the stomach, which rots first. He started with the arm, because it made a better picture, and an expert would see that some of it is wrong.'],
    ],
    fits: 'Rembrandt was 25, and had just come from Leiden. It made him the most fashionable portrait painter in the city. Ten years later he did the same thing on a grand scale with The Night Watch. It also belongs to the history of science: people were beginning to trust their own eyes more than old books, though there is a very large book at the dead man’s feet.',
    look: ['Dr Tulp holds up the muscles of the arm with tweezers, and shows with his other hand what they do.', 'Several of the men are looking at the book, not the body.'],
  },
  'the-storm-on-the-sea-of-galilee': {
    text: 'Jesus has been asleep in the boat, and the terrified disciples wake him so that he can calm the storm. It was Rembrandt’s only painting of the sea.',
    stories: [
      ['Jesus sleeps through a storm', 'Jesus had told his disciples to cross the lake, and gone to sleep in the back of the boat. A storm came up. They woke him, and asked whether he didn’t care that they were drowning. He told the wind to be quiet, and it was. Rembrandt paints the worst moment. At the front, in the light, men fight with a torn sail. At the back it’s dark, and Jesus is just waking up.'],
      ['Rembrandt put himself in the boat', 'There were 12 disciples and Jesus, but there are 14 people. The one in blue, holding his cap and looking at us, has Rembrandt’s face. A man next to him is being sick.'],
      ['It is stolen from a museum in Boston', 'On the night of 18 March 1990 two men in police uniform rang the bell of the Gardner Museum in Boston. They tied up the guards and stayed for 81 minutes. They cut this out of its frame, and took a Vermeer as well. It was worth about $500 million, the biggest art theft ever. Nobody has been caught.'],
    ],
    fits: 'Rembrandt was 27, and at his most dramatic. As he got older his pictures of the Bible became quieter and quieter. Mrs Gardner’s will said that nothing in her museum could be moved, so the empty frames still hang there. There’s a reward of ten million dollars.',
    look: ['There are 14 people in the boat, not 13. The extra one, holding a rope and looking at us, is Rembrandt.', 'One man being sick over the side.'],
  },
  'belshazzars-feast': {
    text: 'A king in a turban turns in shock from a feast as a glowing hand writes on the wall in Hebrew. His guests drop their cups and spill their wine.',
    stories: [
      ['The writing on the wall', 'In the Bible’s Book of Daniel, Belshazzar, King of Babylon, holds a great feast and drinks from gold cups taken from the Temple in Jerusalem. A hand appears and writes on the wall. Only the prophet Daniel can read it. It says that God has judged the king and found him wanting. That night, Belshazzar is killed.'],
      ['Help with the Hebrew', 'Rembrandt painted it in about 1636, in Amsterdam. He probably got the letters from his neighbour, Menasseh ben Israel, a Jewish scholar. They are written in columns, read downwards, not from right to left, which may be why nobody but Daniel could read them.'],
    ],
    fits: 'The saying “the writing is on the wall”, meaning that something bad is about to happen, comes from this story. Rembrandt was young and successful in Amsterdam, and painted big, dramatic scenes in a strong light. It’s in the National Gallery in London.',
    look: ['The glowing hand and the Hebrew letters on the wall.', 'The wine spilling from a cup held by a woman on the right.'],
  },
  'equestrian-portrait-of-charles-i': {
    text: 'King Charles I of England rides a huge horse through a wood, in armour, holding a baton. He looks calm and noble, like a Roman emperor.',
    stories: [
      ['A short king on a tall horse', 'Anthony van Dyck, a painter from Antwerp, worked for Charles I in London. He painted this in about 1637. Charles was short, about 5 feet 4 inches. On a huge horse, seen from below, he looks tall and grand. The horse’s head is oddly small, which makes the horse look even bigger.'],
      ['From the king to the nation', 'In 1649 Charles lost the Civil War and was beheaded. His art collection was sold. This painting went abroad, came back, and was owned by the Dukes of Marlborough at Blenheim Palace. The National Gallery bought it in 1885.'],
    ],
    fits: 'Charles loved art, and gave Van Dyck a knighthood and a house. Van Dyck’s portraits made the king and his court look elegant and relaxed, and English portrait painters copied his style for more than a hundred years.',
    look: ['The small head of the big horse.', 'The sign hanging from the tree, with the king’s name in Latin.'],
  },
  'et-in-arcadia-ego': {
    text: 'Three shepherds and a woman find a tomb in the countryside. One kneels and traces the words carved on it with his finger: Et in Arcadia ego.',
    stories: [
      ['What the words mean', 'The Latin words are usually read as Death saying “Even in Arcadia, I am here.” Arcadia was a part of Greece that poets turned into a perfect land of shepherds. So even in paradise, people die.'],
      ['Two versions', 'Nicolas Poussin, a French painter who lived in Rome, painted the subject twice. In the first, now at Chatsworth House in England, the shepherds rush up excitedly. In this one, from about 1638, they are calm and thoughtful. King Louis XIV of France bought it, and it’s in the Louvre in Paris.'],
    ],
    fits: 'Poussin painted careful, calm scenes of ancient stories, worked out like a stage set. French painters were taught to follow his example for two hundred years. The tomb and its words have been used in novels and conspiracy theories, including the book The Holy Blood and the Holy Grail.',
    look: ['The kneeling shepherd’s shadow on the tomb, cast by his arm as he traces the words.', 'The calm woman on the right with her hand on a shepherd’s shoulder.'],
  },
  'the-night-watch': {
    text: 'A company of Amsterdam’s part-time guards sets off, led by Captain Frans Banninck Cocq in black. Group portraits usually showed people in rows. Rembrandt made it all movement, light and noise.',
    stories: [
      ['A company of guards sets off', 'Captain Frans Banninck Cocq, in black with a red sash, is telling his lieutenant to get the company moving. Guns are being loaded, a drummer drums and a dog barks. Eighteen men had paid to be in it, and it’s said that some complained, because they were stuck in the shadows. Later their names were put on a shield at the back.'],
      ['Who the girl is', 'In the middle of all this is a small girl shining with light. The chicken’s claws on her belt were the company’s badge. She has the face of Rembrandt’s wife, Saskia, who died in the year that he finished it, 1642.'],
      ['It has been cut, slashed and sprayed with acid', 'The varnish went so dark that people thought that it was night. In 1715 it was too big for a wall in the town hall, so they cut it, and lost two men on the left. It has been slashed with knives twice and sprayed with acid once. In the Second World War it was rolled up and kept in a cave.'],
    ],
    fits: 'In real life these were rich men who liked a parade and a dinner. Rembrandt gave them the energy that the new Dutch country felt it had. His own luck was turning. He spent too much, went bankrupt, and died in a rented house. His late pictures are among the greatest there are. The museum in Amsterdam was built round this one.',
    look: ['A girl in gold with a dead chicken hanging from her belt, the company’s mascot.', 'The captain’s hand casts a shadow on his lieutenant’s coat.'],
  },
  'the-rokeby-venus': {
    text: 'Venus lies with her back to us and looks into a mirror held up by her son, Cupid. Nudes were very rare in Spain, where the Church frowned on them.',
    stories: [
      ['The face in the mirror', 'Venus has her back to us, and Cupid, her son, holds up the glass. You’d think that she was admiring herself. But if we can see her face in it, then she can see ours. The face is only a blur, much bigger than it should be, so nobody can say who she was.'],
      ['Naked women were forbidden in Spanish art', 'In Spain the Church could fine an artist or have him banished for painting a naked woman. Velázquez had the king to protect him, and it may have been done while he was in Rome, in about 1650. It’s the only one of his nudes that has survived. The first owner was a rich young man with a bad name.'],
      ['A suffragette attacks it', 'On 10 March 1914 Mary Richardson walked into the National Gallery with a meat chopper in her sleeve, and cut the picture seven times. Emmeline Pankhurst, the leader of the suffragettes, had been arrested the day before. She had tried, she said, to destroy the picture of the most beautiful woman in myth because the government was destroying the most beautiful character in modern history.'],
    ],
    fits: 'The cuts were mended, and you can hardly see them. In 2023 climate protesters hit its glass. Velázquez had seen Titian’s Venuses in the king’s collection, and turned her round. The next great Spanish nude was Goya’s Naked Maja, 150 years later, and the Inquisition was still asking questions.',
    look: ['Her blurred face in the mirror. At that angle she would be looking at us, not at herself.'],
    know: ['A suffragette, Mary Richardson, slashed it with a meat chopper in 1914, in protest at the arrest of Emmeline Pankhurst. It’s named after Rokeby Park in Yorkshire, where it used to hang.'],
  },
  'portrait-of-innocent-x': {
    text: 'A tough, suspicious Pope of about 75, painted without flattery when Velázquez was visiting Rome. He is supposed to have said that it was “too true”.',
    stories: [
      ['The Pope thinks that it’s too honest', 'Giovanni Battista Pamphilj became Pope in 1644, and wasn’t trusted or loved. Velázquez came to Rome in 1650 to buy art for the King of Spain, and asked to paint him. The Pope wasn’t sure that he was good enough, so he practised on his own assistant, Juan de Pareja, an enslaved man whom he later freed. That portrait amazed Rome. When the Pope saw his own, he’s supposed to have said: “Troppo vero”, too true.'],
      ['How he looks', 'The Pope sits in a red chair in front of a red curtain, in a red cape, with a red face. He’s looking at you sideways, and has already decided. The family kept it out of sight for years, and it’s still in their palace in Rome.'],
    ],
    fits: 'Popes had been painted sitting like this since Raphael. Nobody had looked at one so hard. Three centuries later Francis Bacon painted the same Pope about 45 times, screaming, as if in a glass cage. He said that he was obsessed with it, and that he hadn’t gone to see it when he was in Rome because he was afraid of it.',
    look: ['How many reds there are: the cape, the cap, the chair, the curtain and his face.', 'The paper in his hand, with Velázquez’s name on it.'],
  },
  'the-goldfinch': {
    text: 'A small pet bird, chained to its feeding box, against a bare wall. It’s life-size, and may have been meant to fool people into thinking it was real.',
    stories: [
      ['A pet on a chain', 'Goldfinches were popular pets, because you could teach them to pull up water from a glass with a tiny bucket. This one is on its box, on a chain as thin as a hair. The wall behind is only plaster, with a crack and a nail hole. Hung up high, it might have made people think for a second that it was alive.'],
      ['The painter is killed in an explosion', 'Fabritius painted it in 1654. That October a store with 40 tons of gunpowder blew up in Delft. A quarter of the town was flattened and over 100 people were killed. He was found in the ruins of his house, and died within the hour. He was 32, and most of his work was lost with him. Only about a dozen of his pictures are left.'],
    ],
    fits: 'Fabritius had been Rembrandt’s best pupil, and did the opposite of his teacher: a dark figure on a light wall. Vermeer, who lived close by and was 21, must have known him, and he owned three of his pictures. Vermeer’s own pictures, such as The Milkmaid, have the same sort of pale walls. Donna Tartt built a novel around this picture, in which a boy takes it from a museum after a bomb.',
    look: ['The few quick strokes of yellow that make the wing.', 'The thin chain on its leg.'],
  },
  'las-meninas': {
    text: 'The five-year-old Spanish princess Margarita with her maids, a dog and a tall canvas that Velázquez himself is painting. The king and queen are in the mirror at the back. So are we standing where they are?',
    stories: [
      ['Who’s in the room', 'Princess Margarita stands in the middle, with a maid on each side. One is offering her a drink. On the right are Maribárbola, a court dwarf from Germany, and Nicolasito, who has his foot on a sleepy dog. On the left Velázquez looks out from behind a huge canvas. A man has stopped on the stairs at the back.'],
      ['Where the king and queen are', 'In the mirror are the king, Philip IV, and his wife, Mariana. So perhaps they’re standing where we are, having their picture painted, and Margarita has come in to watch. Or perhaps the mirror shows what’s on the canvas. Everyone has a theory, and the picture won’t settle it.'],
      ['Velázquez becomes a knight', 'Velázquez had worked for the king for over 30 years, and wanted to be a knight. But a man who worked with his hands couldn’t be one. He got it at last in 1659, a year before he died. The red cross was painted on his chest afterwards, and people say that the king did it himself.'],
    ],
    fits: 'It’s from 1656, when Spain was losing its power and its money. Velázquez put himself in the same room as the royal family, and as big as they were, to say that painting was a noble thing. Goya, who came next, copied it as a print, and used the idea when he painted his own king’s family. Picasso painted 58 versions.',
    look: ['The man on the stairs, in the bright doorway.', 'The red cross on Velázquez’s chest, which was added after he was made a knight, three years later.'],
  },
  'the-milkmaid': {
    text: 'A kitchen maid pours milk, slowly and carefully, by a window. There’s nothing grand about her, but Vermeer gives her as much attention as a queen.',
    stories: [
      ['A maid pours milk', 'A kitchen maid pours milk into a bowl, and everything else has stopped. She’s probably going to soak the old bread to make a pudding. Vermeer put in every crumb as a tiny dot of light. The wall behind her has nail holes and stains, and he took out a map and a basket that had been there, to leave it bare.'],
      ['The most expensive blue there was', 'The maid’s apron is painted in ultramarine, made from a stone that was mined in Afghanistan and cost as much as gold. Other painters kept it for the Virgin Mary. He gave it to a servant. A foot-warmer on the floor, and a tile with Cupid on it, may be a hint that she’s thinking about somebody.'],
    ],
    fits: 'It’s from about 1658, and unusual for Vermeer, whose women mostly write letters or play music in smart rooms. Dutch painters often made maids lazy or flirty, to get a laugh. He gave this one dignity. He worked slowly, perhaps two or three pictures a year, and it was always one of his most admired. The Dutch parliament paid to stop it being sold to America in 1908.',
    look: ['The dots of light on the bread.', 'A broken pane in the window, and nail holes in the wall.'],
  },
  'the-little-street': {
    text: 'The front of an old brick house in Delft, in the Netherlands, with a woman sewing in the doorway and children playing on the pavement. Through an alleyway beside it, a woman bends over a barrel.',
    stories: [
      ['Where it is', 'Johannes Vermeer lived all his life in Delft. For years people argued about which street this is. In 2015 a historian, Frans Grijzenhout, found the answer in old tax records about the town’s canals. The houses stood on the Vlamingstraat, where Vermeer’s aunt had lived and sold tripe. They’re gone now.'],
      ['A picture of everyday life', 'Vermeer painted it in about 1658. Almost nothing happens. People get on with their work, and he paints the bricks, the whitewash and the cracks with great care. It’s one of only two views of the town by him, with View of Delft.'],
    ],
    fits: 'Only about 35 paintings by Vermeer are known. Most show quiet rooms with one or two people. He was almost forgotten after he died, then made famous in the 1860s. It’s in the Rijksmuseum in Amsterdam.',
    look: ['The woman sewing in the doorway.', 'The children kneeling on the pavement, playing a game.'],
  },
  'view-of-delft': {
    text: 'Vermeer’s home town across the water, early in the morning, after rain. It was very unusual then to paint a town for its own sake.',
    stories: [
      ['Delft early in the morning', 'It’s just after seven in the morning, by the clock on the gate. A dark cloud is passing over, and the front of the town is still in shadow, while the sun has reached the roofs behind. The brightest thing is the tower of the New Church, where William of Orange, the hero who led the Dutch against Spain, was buried. A few people stand and chat by the water.'],
      ['A famous patch of yellow wall', 'Vermeer mixed sand into the paint for the roofs, so that they’d be rough. In Marcel Proust’s long novel a dying writer goes to see the picture, notices a small piece of yellow wall, and thinks that he should have written like that. Then he collapses. People have been arguing about which bit of wall he meant ever since.'],
    ],
    fits: 'Six years before it was painted, part of Delft had been destroyed when a gunpowder store blew up, which killed the painter Carel Fabritius. Here it’s whole and at peace. Pictures of towns were usually like maps. Vermeer painted weather, light and time. The Impressionists did the same two centuries later, about when he was being rediscovered.',
    look: ['The sunlit tower of the New Church, while the front is in shadow.', 'The patch of yellow on the right that Marcel Proust made famous in his novel.'],
    know: ['Only about 35 paintings by Vermeer are known, and just two of them are outdoors.'],
  },
  'girl-with-a-pearl-earring': {
    text: 'A girl in a blue and yellow turban looks over her shoulder, as if you’ve just called her. It isn’t a portrait of anyone, but a study of a face, which the Dutch called a “tronie”.',
    stories: [
      ['She isn’t a real person', 'The Dutch loved a “tronie”, a picture of a type or an expression, in fancy dress. Nobody there wore a turban like this. We don’t know who sat for it, and Vermeer probably didn’t mean us to ask. She has no eyebrows or lashes that you can see, though a scan in 2020 found faint ones, and a green curtain behind her that has turned black.'],
      ['It is sold for almost nothing', 'Vermeer died in 1675, aged 43, with 11 children at home and big debts. People forgot about him. In 1881 a collector called des Tombe bought this at a sale in The Hague for two guilders and 30 cents. It was so dirty that it was hard to see. He left it to the Mauritshuis museum.'],
    ],
    fits: 'The girl has been called the Mona Lisa of the North, but that’s recent. Tracy Chevalier’s novel, in 1999, made her a maid called Griet, and the film with Scarlett Johansson came in 2003. No such maid is known. It’s from about 1665, when Vermeer was at his best, and there are only about 35 paintings by him in the world.',
    look: ['The pearl is just two strokes of white, with no hook. It’s so big that it may be glass or tin.', 'The wet spots of light on her lips and eyes.'],
  },
  'the-jewish-bride': {
    text: 'A man in gold puts his hand tenderly on the chest of a young woman in red, and she rests her hand on his. Rembrandt laid on the paint so thickly in places that it stands up from the canvas.',
    stories: [
      ['Who they are', 'The title came from a collector in the 1800s, who thought it showed a Jewish father giving his daughter a necklace on her wedding day. Today most people think that they are Isaac and Rebecca from the Bible, a husband and wife. The faces may be those of a real couple in Amsterdam, who wanted to be painted as them.'],
      ['Van Gogh in the museum', 'In 1885 Vincent van Gogh visited the new Rijksmuseum in Amsterdam and sat in front of it for a long time. He wrote to his brother that he would give ten years of his life to sit in front of it for two weeks with only a crust of bread to eat.'],
    ],
    fits: 'Rembrandt painted it near the end of his life, in the late 1660s, when he was poor and his wife and son had died. In his late work he used thick paint, sometimes laid on with a knife, and broad strokes. It’s in the Rijksmuseum in Amsterdam.',
    look: ['The man’s gold sleeve, painted in thick lumps of paint.', 'Her hand gently touching his.'],
  },
  'the-art-of-painting': {
    text: 'An artist, seen from behind, paints a girl dressed as Clio, the Muse of history. It may be what Vermeer thought about his own job. He kept it, even when he was in debt.',
    stories: [
      ['A painter and the Muse of history', 'A curtain has been pulled aside, as if we’d just come in. A painter sits with his back to us, in old-fashioned clothes. He’s painting a girl in a blue robe with a trumpet, a book and a laurel wreath. They belong to Clio, the Muse of history. So it’s about fame: art makes things last.'],
      ['What the map shows', 'It shows all the provinces of the Netherlands, north and south, as they’d been before the war with Spain split them. The crease down the middle runs along the border. The gold lamp has no candles in it, and a two-headed eagle on top, the badge of the old Catholic rulers. Vermeer had become a Catholic when he married.'],
      ['Hitler buys it', 'Vermeer never sold it. When he died his widow gave it to her mother, to keep it from the people he owed. Hitler bought it in 1940 from an Austrian count, who was under pressure. American soldiers found it in a salt mine in 1945.'],
    ],
    fits: 'It’s from about 1666, the largest picture of Vermeer’s later years, and the nearest that he came to telling us what he thought. For a long time it was said to be by Pieter de Hooch, a painter who lived in Delft at the same time, and had a fake signature. It’s in Vienna.',
    look: ['The heavy curtain on the left, pulled back as if to let us in.', 'The map of the Netherlands, with every crease.'],
  },
  'the-return-of-the-prodigal-son': {
    text: 'A son in rags kneels in front of his father, who leans over and lays his hands on his back. Others watch from the shadows. It’s one of Rembrandt’s last paintings.',
    stories: [
      ['The story in the Bible', 'In a story Jesus told, a son takes his share of his father’s money, wastes it all, and ends up feeding pigs. He comes home, ashamed, to ask to work as a servant. His father runs to him and forgives him, and throws a feast. His older brother, who stayed and worked, is angry.'],
      ['The two hands', 'The father’s hands rest on his son’s back. Many people think that one looks like a man’s, strong and broad, and the other like a woman’s, more delicate, as if the father were a mother as well. The man standing on the right may be the older brother.'],
    ],
    fits: 'Rembrandt painted it in his last years, in the 1660s, in Amsterdam, when he had lost his money and most of his family. Catherine the Great, Empress of Russia, bought it in 1766. It’s in the Hermitage in St Petersburg.',
    look: ['The son’s worn-out shoes, one fallen off, showing the sole of his foot.', 'The father’s two hands on his son’s back.'],
  },
  'the-lacemaker': {
    text: 'A young woman bends over her pins and bobbins, completely absorbed. It’s one of Vermeer’s smallest paintings, only 24 by 21 centimetres.',
    stories: [
      ['A small picture of careful work', 'A young woman in yellow leans over a cushion and holds two bobbins apart. Lace was made by crossing dozens of threads over pins, and it was very hard on the eyes. The picture is no bigger than a sheet of paper, so you have to lean in just as she does.'],
      ['Some of it is blurred on purpose', 'The threads that spill from the box in front look like wet red and white paint, which is what they are. That’s how a lens sees something too near. Vermeer may have used a camera obscura, a dark box with a lens that throws an image on a screen. Nobody has proved it. The thread that she’s working on is as sharp as a needle.'],
    ],
    fits: 'Lace was a rich country’s luxury, and making it was thought of as good, quiet work for women. Other painters used it as a lesson. Vermeer made it about paying attention. It’s from about 1670, near the end of his life, when the French were about to invade and nobody was buying pictures. Renoir thought that it was one of the two most beautiful in the Louvre.',
    look: ['The red and white threads spilling out of the cushion in front are a blur, like something out of focus in a photo.', 'The one thread that’s sharp is the one she’s working on.'],
    know: ['Van Gogh loved its colours. Salvador Dalí was obsessed with it, and painted it as rhino horns.'],
  },
  'the-embarkation-for-cythera': {
    text: 'Elegant couples in silk stroll down a hill to a golden boat, with little winged Cupids flying overhead. They are going to, or leaving, Cythera, the island of Venus, the goddess of love.',
    stories: [
      ['A new kind of picture', 'Antoine Watteau handed this in to the French Royal Academy of Painting in 1717, to become a member. It didn’t fit any of the Academy’s kinds of painting, so they made up a new one for him: the fête galante, a picture of well-dressed people enjoying themselves in a park.'],
      ['Coming or going?', 'People still argue whether the couples are setting off to the island of love, or sadly leaving it at the end of the day. The couples on the right are still lingering, and the ones on the left are almost at the boat.'],
    ],
    fits: 'Watteau died young, of tuberculosis, in 1721. His dreamy, delicate scenes started the style called Rococo, which loved light colours, curves and flirting. There is a second version in Berlin, made for King Frederick the Great of Prussia. This one is in the Louvre in Paris.',
    look: ['The statue of Venus, covered in roses, on the right.', 'The Cupids swirling round the mast of the golden boat.'],
  },
  'the-stonemasons-yard': {
    text: 'A sunny square in Venice with stonemasons cutting blocks of stone, a woman at a window, chickens, and a mother picking up a fallen child. Across the Grand Canal stands a white church.',
    stories: [
      ['A Venice of working people', 'Canaletto painted it in about 1725, in his home city, Venice. The masons are working on a new church in Campo San Vidal. Across the Grand Canal is the church of Santa Maria della Carità. Most of his later pictures show the famous sights for rich tourists, but this one shows a quiet, everyday corner.'],
      ['The fallen child', 'On the left, a small boy has fallen over, and his mother rushes out of a doorway towards him. A woman leans out of a window to watch. You can find little scenes like this all over the picture.'],
    ],
    fits: 'Rich young Englishmen visited Venice on the Grand Tour, and took home Canaletto’s views as souvenirs. He later lived in London for about ten years. Many think that this is his best painting. It was given to the National Gallery in London in 1828.',
    look: ['The mother rushing to the child who has fallen over.', 'The blocks of white stone being cut in the square.'],
  },
  'mr-and-mrs-andrews': {
    text: 'A young couple on their land in Suffolk, not long after their wedding. Half portrait and half landscape, it shows off their fields, their clothes and how pleased they are with both.',
    stories: [
      ['A couple show off their land', 'Robert Andrews was about 22, and Frances Carter about 16, when they married in 1748. He leans on a bench with his gun and his dog. She sits very straight in a blue hooped dress and little pink shoes that have never been near a field. All that you can see on the right is theirs, including the rows of corn left by a new seed drill.'],
      ['Why part of her skirt is unfinished', 'There’s a patch of bare canvas on her skirt. Maybe Gainsborough was waiting for him to shoot a pheasant, or for her to have a baby. Nobody knows why he never went back to it. He had grown up nearby, in Sudbury, and had been to the same school as Robert.'],
    ],
    fits: 'It’s from about 1750, when rich landowners were putting fences round land that villagers had once shared, and farming was getting more modern. The critic John Berger pointed out in 1972 that they look like people who own the view. It stayed in the family, and hardly anybody saw it until 1927. Gainsborough moved to Bath, painted lords and ladies, and always said that he would rather be out in the country.',
    look: ['The gap in her lap, which was never finished. Perhaps a dead pheasant or a baby was meant to go there.', 'The neat rows of corn, the latest thing in farming.'],
    know: ['Gainsborough preferred painting landscapes, but portraits paid. The tree is still there.'],
  },
  'gin-lane': {
    text: 'London falling to pieces because of cheap gin. Hogarth made it to support a law against it, along with a happier partner, Beer Street, where everyone is healthy.',
    stories: [
      ['What gin did to London', 'Gin was cheaper than beer, and by the 1740s London was drinking it by the pint. In the print a woman with sores on her legs takes some snuff, and doesn’t notice that her baby is falling over the rail. A man shares a bone with a dog. A barber has hanged himself, as nobody can pay for a shave. A mother pours gin into her child.'],
      ['Its partner, Beer Street', 'It was sold with a partner, in which plump, happy people drink good English beer, and the only one going broke is the pawnbroker. Hogarth cut them simply, and sold them at a shilling, so that more people could see them. His friend, the writer and judge Henry Fielding, had just written about the same thing.'],
    ],
    fits: 'The Gin Act of 1751 made it harder to sell, and people drank less, partly because bad harvests put up the price. The baby probably came from a real case, a mother who killed her child to sell its clothes for gin. Hogarth was the first to tell stories about modern life in sets of pictures, and cartoonists still borrow this one, with different drugs.',
    look: ['The drunken mother letting her baby fall.', 'The only people doing well are the pawnbroker, the distiller and the undertaker.'],
    know: ['It’s set in the slum of St Giles, near where Centre Point stands now. The Gin Act was passed the same year.'],
  },
  whistlejacket: {
    text: 'A racehorse, life-size, rearing up against a plain background. Stubbs knew horses better than anyone. He had spent 18 months cutting up dead ones to draw how they worked.',
    stories: [
      ['A bad-tempered racehorse', 'Whistlejacket was named after a cold cure made with gin and treacle. He was a chestnut stallion with a bad temper, and won a famous race at York in 1759. His owner, the Marquess of Rockingham, asked Stubbs to paint him life-size. The story goes that the horse saw the picture leaning on a wall and tried to attack it.'],
      ['Why the background is empty', 'There’s no rider and no landscape, only two small shadows to say that there’s a floor. People used to say that a king was going to be put on his back, but it’s more likely that Rockingham liked it as it was. Stubbs had rented a farmhouse and spent 18 months cutting up dead horses, hung from the ceiling, to see how they were made.'],
    ],
    fits: 'Pictures of horses were thought of as a low sort of art, like signs for pubs. Stubbs, the son of a leather worker, taught himself, and made this one as noble as a statue. It’s from about 1762. The National Gallery paid 11 million pounds for it in 1997, and hung it where you can see it from several rooms away.',
    look: ['There’s no rider, no ground and no sky, only two small shadows.', 'The veins under the skin.'],
    know: ['It was painted for the Marquess of Rockingham, later prime minister. The horse is supposed to have tried to attack the picture when he saw it.'],
  },
  'the-swing': {
    text: 'A young woman in pink flies through the air and kicks off a shoe. An older man pushes her from the shadows, while her lover hides in the bushes with a view up her skirt.',
    stories: [
      ['A rich man orders a cheeky picture', 'A rich man, whose name we don’t know for sure, asked a painter called Doyen for a picture of his girlfriend on a swing. A bishop was to push her, and he wanted to be put where he could see her legs. Doyen was shocked, and suggested Fragonard, who changed the bishop to an ordinary older man, and took the job.'],
      ['What to notice in it', 'The girl flies up in a ray of sun, and her shoe comes off towards a statue of Cupid, who’s telling us to keep quiet. A little white dog barks a warning. Her lover has fallen back into the roses with his arm up. The older man at the ropes, in the dark, has no idea.'],
    ],
    fits: 'It’s from about 1767, and is one of the best-known pictures in the Rococo style, which was pink, playful and made for the rich. Twenty years later came the French Revolution. Fragonard’s customers lost their heads or ran away, and the serious pictures of Jacques-Louis David were in fashion. Fragonard, who lived until 1806, died forgotten. Now it’s one of the most loved pictures in the Wallace Collection in London.',
    look: ['The shoe, in mid-air.', 'The statue of Cupid with a finger to his lips.'],
    know: ['Another painter turned the job down as indecent. A version of it is in Disney’s Frozen.'],
  },
  'an-experiment-on-a-bird-in-the-air-pump': {
    text: 'A travelling lecturer is sucking the air out of a glass bowl with a cockatoo inside. If he doesn’t turn the valve, it’ll die. By the light of one candle, each person watches in a different way.',
    stories: [
      ['A science show in somebody’s home', 'In the 1760s lecturers went from town to town with machines, showing science to families who paid. This one has long grey hair like a wizard. He has pumped the air out of a glass bowl, and the bird inside is dying. His hand is on the valve at the top. If he opens it, the bird will live. He looks at us.'],
      ['How each person reacts', 'A father explains it to his daughters. One hides her eyes. A boy at the window is holding the cage, and may be about to bring it down, or to put it away. A man with a watch counts the seconds. An old man stares at the candle, thinking. The two lovers haven’t noticed any of it.'],
    ],
    fits: 'Usually lecturers used a bladder, as a real bird was thought too cruel, and never a rare white cockatoo. Wright did it for the drama. He lived in Derby, and knew the men of the Lunar Society, who met at full moon to talk about steam, gases and electricity. He took the candlelight that Caravaggio had used for miracles, and lit up science with it.',
    look: ['One girl can’t look, and the other can’t look away. The couple on the left only look at each other.', 'The lecturer’s eyes, asking us what he should do.'],
    know: ['Wright came from Derby, at the heart of the Industrial Revolution, and was the first great painter of science.'],
  },
  'the-blue-boy': {
    text: 'A boy in a blue satin suit from more than a century before, as if painted by van Dyck, whom Gainsborough admired. He was probably Gainsborough’s nephew, or the son of a hardware merchant.',
    stories: [
      ['Why he’s in old-fashioned clothes', 'The boy’s suit is of a kind worn 140 years before, in the days of Charles I. Gainsborough had it as a costume in his studio. He was showing how well he could paint like van Dyck, his hero. People used to say that the boy was Jonathan Buttall, whose father sold ironware. He may be Gainsborough’s nephew and helper, Gainsborough Dupont.'],
      ['Britain says goodbye to it', 'In 1921 the Duke of Westminster, who was short of money, sold it to an American railway millionaire, Henry Huntington, for about 728,000 dollars, a record. Before it left, 90,000 people came to the National Gallery to say goodbye. Someone wrote “Au revoir” on the back.'],
    ],
    fits: 'It’s from 1770, when Gainsborough and Sir Joshua Reynolds were rivals. Reynolds said that blue should never be the main colour of a picture, and people like to think that this was the answer, though he only said it later. It hangs in California, opposite a girl in pink by Thomas Lawrence, called Pinkie. It came to London for a few months in 2022, and will probably never travel again.',
    look: ['How many colours there are in the blue.', 'X-rays show that a dog was painted out, at the bottom.'],
  },
  'the-death-of-general-wolfe': {
    text: 'The British general James Wolfe lies dying on the battlefield outside Quebec, in Canada, in 1759, surrounded by his officers. A messenger runs up with news that the French are beaten.',
    stories: [
      ['The battle for Quebec', 'In September 1759, during the Seven Years’ War, Wolfe’s army climbed the cliffs outside the French city of Quebec at night, and beat the French on the Plains of Abraham. Wolfe was shot three times and died on the field, hearing that he had won. The French general, Montcalm, died too. Britain went on to take all of Canada.'],
      ['Modern clothes', 'Benjamin West, an American painter in London, painted it in 1770. Great heroes were supposed to be painted in Roman robes, and Sir Joshua Reynolds, head of the Royal Academy, told him not to use the uniforms of the day. West did anyway, and the picture was a huge hit. Most of the men around Wolfe weren’t really there.'],
    ],
    fits: 'West posed Wolfe like Jesus taken down from the cross, so that a modern soldier became a kind of saint. Prints of it sold in their thousands. West later became President of the Royal Academy. It’s in the National Gallery of Canada in Ottawa.',
    look: ['The Native American warrior on the left, sitting with his chin on his hand.', 'The messenger running in from the left with a captured French flag.'],
  },
  'watson-and-the-shark': {
    text: 'A naked boy struggles in the water as a shark comes at him for the third time. Sailors in a rowing boat reach out to him, and one stands with a harpoon.',
    stories: [
      ['What happened to Brook Watson', 'In 1749 Brook Watson, a 14 year old orphan working on a ship, was swimming in the harbour of Havana, in Cuba. A shark attacked him twice, and took off his right leg below the knee. His shipmates rowed out and pulled him in before it could come back. He lived, and went on to be a rich merchant, Lord Mayor of London and a baronet.'],
      ['He asked for the painting', 'Watson asked John Singleton Copley, an American painter in London, to paint the attack. It was shown at the Royal Academy in 1778 and caused a sensation. It was unusual to make a big, heroic painting of an ordinary person and a real event of this kind.'],
    ],
    fits: 'There are three versions. This one is in the National Gallery of Art in Washington, and a full-size copy that Copley made is in Boston. The man at the back holding a rope is Black, and in the middle of the picture. That was rare for a painting of that time.',
    look: ['The harpoon raised over the shark’s head.', 'The rope trailing towards the boy in the water.'],
  },
  'the-nightmare': {
    text: 'A woman lies asleep, or worse, with an ugly little demon sitting on her chest. People thought that bad dreams came from spirits that crushed you in your sleep. It shocked London, and made Fuseli famous.',
    stories: [
      ['A demon sits on a sleeping woman', 'A woman lies with her head hanging back off the bed. An ugly imp crouches on her, and a horse with white eyes pushes in through the curtains. The “mare” in nightmare isn’t a horse, but an old word for a spirit that sat on sleepers and stopped them breathing. Doctors now call it sleep paralysis.'],
      ['The painter had been turned down in love', 'There’s a picture of a young woman on the back of the canvas. Fuseli was Swiss, and had been madly in love with a girl called Anna Landolt, whose father sent him away. He wrote to a friend about his dreams of her. Some people think that the imp is him.'],
    ],
    fits: 'Fuseli showed it in London in 1782, in the Age of Reason, when art was meant to improve you. This had no story from the Bible, history or a book. It was a hit, and prints of it sold for years. It points ahead to Gothic novels like Frankenstein, and much later Sigmund Freud, who wrote a book on what dreams mean, had a copy in his flat in Vienna.',
    look: ['The horse’s head with blind, glowing eyes, pushing through the curtain.', 'The demon looks straight at us.'],
    know: ['Mary Shelley, whose mother had been in love with Fuseli, seems to have borrowed the pose for a scene in Frankenstein.'],
  },
  'oath-of-the-horatii': {
    text: 'Three brothers swear to fight for Rome, to the death. One of their sisters is engaged to a man on the other side. David painted it for the king of France, but it came to stand for the Revolution, five years later.',
    stories: [
      ['Three brothers fight three brothers', 'Rome and its neighbour, Alba, decided to settle a war with a fight between three brothers from each side. The Horatii swear to their father that they’ll win or die. On the right the women weep. One of them comes from the other family, and one of the brothers’ sisters is to marry one of the enemy. Only one brother came back. When his sister cried for the man he’d killed, he killed her too.'],
      ['Straight lines and strong shapes', 'David, who was French, painted it in Rome in 1784, so that it would feel right. There are three arches, three groups and three swords, against a bare wall. The men are stiff and lit like statues. When it was shown in Paris the next year, people queued to see it.'],
    ],
    fits: 'French painting before this had been playful and full of pink, as in Fragonard’s The Swing. This was plain and serious. Louis XVI’s own officials had paid for it, to teach people to love their country. Four years later the Revolution began, and it looked as if it had been a call to arms. David voted to have the king’s head cut off, organised the new republic’s festivals, and ended up painting Napoleon.',
    look: ['The men are all straight lines and the women all curves.', 'Everything leads to the three swords.'],
  },
  'the-skating-minister': {
    text: 'The Reverend Robert Walker glides across a frozen loch in Edinburgh, perfectly calm, with his arms folded. He belonged to the oldest skating club in the world.',
    stories: [
      ['Who he was', 'Robert Walker was the minister of the Canongate church in Edinburgh. He’d learned to skate as a boy in Holland, where his father was a minister. He’s on Duddingston Loch, just below Arthur’s Seat, all in black, with his arms crossed and one leg out behind him. He belonged to the Edinburgh Skating Club, where you had to skate a full circle on each foot and jump over three hats to get in.'],
      ['Did Raeburn really paint it?', 'Raeburn mostly painted big, bold portraits. This is small and neat. In 2005 an expert at the gallery said that it was by Henri-Pierre Danloux, a Frenchman who had fled the Revolution and was in Edinburgh then. Others don’t agree. Walker’s family always said that it was by Raeburn.'],
    ],
    fits: 'It’s from about 1795, when Edinburgh was full of thinkers, scientists and writers, and was called the Athens of the North. Walker looks like all of that: serious, clever and enjoying himself. Hardly anyone knew about the picture until it was sold in 1949. Now it’s on mugs and shortbread tins, and the architect of the Scottish Parliament said that its windows came from his shape.',
    look: ['The scratches in the ice from other skaters.', 'The pink ribbons on his skates.'],
  },
  'the-death-of-marat': {
    text: 'Jean-Paul Marat, a leader of the French Revolution, lies murdered in his bath. He had a skin disease, and worked there. His friend David made him look like a saint.',
    stories: [
      ['Marat is murdered in his bath', 'Jean-Paul Marat ran a newspaper that called for more and more heads. He had a painful skin disease, and worked in the bath with a cloth round his head. On 13 July 1793 Charlotte Corday, who was 24, came to see him and said that she had the names of traitors. He said that they’d all be guillotined. She took out a kitchen knife and stabbed him. “I killed one man to save a hundred thousand,” she said at her trial.'],
      ['David makes him look like a saint', 'David had seen him the day before. He cleaned him up, left out the disease, and gave him the pose of the dead Christ. The wooden box looks like a gravestone. The knife that had been left in his chest is on the floor. The letter in his hand says that she is unhappy, and that this is enough to deserve his kindness.'],
    ],
    fits: 'The Terror got worse, and in the next year thousands were killed. David signed hundreds of the orders. When it was over he went to prison himself, and the picture was hidden. Later he worked for Napoleon. It’s now in Brussels, where he died in exile. It’s often called the first great political painting, and people still argue about whether a lie can be so beautiful.',
    look: ['The letter in his hand from his killer, Charlotte Corday, asking to see him.', 'The box with David’s message: “To Marat, David”.'],
  },
  'the-ancient-of-days': {
    text: 'An old man leans out of the Sun and measures the darkness below with a pair of compasses. He’s Urizen, from William Blake’s own mythology, who stands for reason and law. Blake didn’t entirely approve of him.',
    stories: [
      ['Who the old man is', 'William Blake made up his own myths. In them Urizen, whose name sounds like “your reason”, is the one who sets limits on everything. He leans out of a burning sun, and holds a pair of golden compasses over the dark. It comes from the Bible, where God draws a circle on the face of the deep. To Blake that was a sort of prison. He thought that imagination mattered more than rules.'],
      ['Blake had seen him in a vision', 'Blake saw visions all his life. As a child he’d seen a tree full of angels in Peckham. He said that this one floated above his head at the top of the stairs in Lambeth. He printed it himself in 1794 as the first page of a book, Europe a Prophecy, and coloured each copy by hand.'],
    ],
    fits: 'In 1827 Blake was paid to colour one more. He worked on it in bed, until he threw it down and said that he could do no more. Then he drew his wife, Catherine, and died the same day. Most people had thought him mad, and few bought anything. The Victorians rediscovered him. The hymn Jerusalem is by him too.',
    look: ['The light coming from his fingers, as the compasses.', 'His beard and hair, blown sideways by a wind from nowhere.'],
  },
  'the-sleep-of-reason-produces-monsters': {
    text: 'An artist has fallen asleep at his desk, and owls and bats swarm out of the dark behind him. It comes from a set of 80 prints, Los Caprichos, that made fun of the foolish side of Spain.',
    stories: [
      ['What’s in the picture', 'A man has put his head down on his desk, among his pens. It’s probably Goya himself. Owls, which in Spain stood for stupidity, come up behind him, and one is holding out a pen. The bats stand for the dark. A lynx, which can see at night, lies there wide awake.'],
      ['Two meanings of the title', 'In Spanish “sueño” is both sleep and dream. So it might be that monsters come when reason goes to sleep. Or it might be that reason itself dreams them up. Goya wrote that imagination without reason makes monsters, and that the two together are the mother of the arts.'],
    ],
    fits: 'It’s number 43 of 80 prints, Los Caprichos, from 1799, that laughed at bad marriages, greedy priests and belief in witches. A few years before, an illness had left Goya completely deaf. He had been painting cheerful scenes for palaces. From then on he looked at the dark. Later he made even darker pictures, about the war against Napoleon and then on the walls of his own house.',
    look: ['The title, written on the side of the desk.', 'The wide-eyed lynx on the floor, the only one keeping watch.'],
    know: ['Goya took the prints off sale after a few days, probably afraid of the Inquisition.'],
  },
  'the-naked-maja': {
    text: 'A woman lies back on cushions with her hands behind her head and looks at us, not at all embarrassed. She isn’t meant to be a goddess, which was shocking.',
    stories: [
      ['A real woman, not a goddess', 'A “maja” was a stylish, cheeky girl from the poor parts of Madrid. This one lies on a green couch with her hands behind her head and looks straight at us. She isn’t Venus, or anyone from a book. It’s one of the first big paintings of a naked woman who’s only herself.'],
      ['There is another with her clothes on', 'There’s another, just the same, with her clothes on. They belonged to Manuel Godoy, the queen’s favourite, who had been prime minister at 25. People say that he had them on a hinge, so that he could show the respectable one to visitors. She may be his girlfriend, Pepita Tudó. The old story that she’s the Duchess of Alba is probably wrong.'],
    ],
    fits: 'It’s from about 1800. When Godoy fell from power, his things were seized, and in 1815 the Inquisition called Goya in to say who had asked for it. We don’t know what he answered. In 1930 Spain put it on a stamp, and the American post office sent back letters that had it on. Manet had seen what Goya did before he painted Olympia.',
    look: ['Her head doesn’t quite fit her neck. Some think it was changed to hide who she was.'],
  },
  'napoleon-crossing-the-alps': {
    text: 'Napoleon on a rearing horse, pointing the way over the mountains into Italy in 1800. In fact he crossed on a mule, a few days after his army, in good weather.',
    stories: [
      ['What really happened', 'In May 1800 Napoleon took an army over the Great St Bernard Pass to surprise the Austrians in Italy. He came a few days after the soldiers, in fine weather, in a grey coat, on a mule led by a local guide. The mule slipped, and the guide saved him. He gave the man enough money for a house.'],
      ['Napoleon wanted to look like a hero', 'The King of Spain asked for the picture. Napoleon told David to show him “calm on a fiery horse”. He wouldn’t sit for it, and said that nobody cared if portraits of great men were like them. So David put his own son on top of a ladder, in the real uniform. He carved the name Bonaparte on the rocks, over those of Hannibal and Charlemagne, who had led armies across the Alps too.'],
    ],
    fits: 'David had painted the martyrs of the Revolution. Now he’d found a hero who was going to end it. There are five versions, and the horse changes colour. In 1850 Paul Delaroche painted the real thing, with a tired man on a mule. It’s a very good picture, and hardly anyone knows it.',
    look: ['The names cut in the rocks: Bonaparte, with Hannibal and Charlemagne, who crossed before him.', 'The soldiers dragging a cannon behind.'],
  },
  'the-coronation-of-napoleon': {
    text: 'Napoleon had already crowned himself emperor in Notre-Dame. Here he lifts a crown to put on his wife Josephine, while the Pope sits behind and watches. It’s almost ten metres wide.',
    stories: [
      ['Napoleon crowns his own wife', 'On 2 December 1804, in Notre-Dame, Pope Pius VII had come all the way from Rome to crown Napoleon emperor. Napoleon took the crown and put it on himself. David sketched that, and then thought better of it. He painted the next moment, in which Napoleon crowns Josephine. The Pope just sits there. At first he had his hands on his knees, and Napoleon said that he hadn’t brought him so far to do nothing. So David lifted one in a blessing.'],
      ['What David changed', 'Napoleon’s mother is on her throne in the best place. She’d stayed away, because she’d quarrelled with him over Josephine. The church, which was a bit shabby, is splendid. Napoleon is taller. There are about 200 people in it, and many came to David’s studio to sit for it.'],
    ],
    fits: 'It took David two years. He’d voted for a king’s death, and now he was First Painter to an emperor. Napoleon looked at it for an hour, said that you could walk into it, and lifted his hat. Five years after the coronation he divorced Josephine, because they had no son. When he fell, David was sent into exile, and painted the whole thing again from memory.',
    look: ['Napoleon’s mother, in the centre of the balcony. She wasn’t really there.', 'Josephine was 41, but looks much younger.'],
  },
  'the-third-of-may-1808': {
    text: 'French soldiers shoot people from Madrid who had risen up against Napoleon the day before. Goya painted it six years later, after the French had gone. It was one of the first pictures to show war with no glory in it.',
    stories: [
      ['French soldiers shoot the people of Madrid', 'Napoleon had taken over Spain by a trick. On 2 May 1808 the people of Madrid attacked his soldiers in the street, with knives and stones. That night and the next morning the French shot hundreds of them. Goya painted it in 1814, when the French had gone and a Spanish king was coming back.'],
      ['The man in the white shirt', 'The soldiers have their backs to us, all in line, like a machine. A lantern lights up a labourer on his knees with his arms flung out. He’s as big as the rest of them would be standing up. There’s a mark on his right hand, like Christ’s. One friar prays, one man can’t look. More are coming up the hill, and at the front are those who’ve been shot already.'],
    ],
    fits: 'War had always been painted with generals on horses. Here nobody is winning. Goya made 82 prints as well, The Disasters of War, so terrible that they weren’t published until 35 years after he died. Manet used this picture for the shooting of the Emperor Maximilian of Mexico, and Picasso for Guernica and a picture about Korea. In the Spanish Civil War its van crashed, and you could see the tear for years.',
    look: ['The man in white with his arms up like Christ on the cross. There’s a mark on his hand, too.', 'The soldiers have no faces.'],
    know: ['Manet and Picasso both based paintings on it.'],
  },
  'la-grande-odalisque': {
    text: 'A woman of a Turkish harem, looking back over her shoulder. Ingres had never been to the East. It was ordered by Napoleon’s sister, Caroline Murat, the queen of Naples.',
    stories: [
      ['Why her back is too long', 'An odalisque was a servant or slave in a Turkish harem. This one looks at us over her shoulder without any expression. Critics in 1819 said that she had three vertebrae too many. Doctors who measured her in 2004 thought that it was five. Her right arm is much longer than the left. Ingres knew quite well how a body goes. He wanted one long, smooth curve.'],
      ['He was never paid for it', 'Ingres painted it in Rome in 1814 for Caroline Murat, Napoleon’s sister, who was Queen of Naples. Napoleon fell from power, she lost her throne, and he was never paid. He had to draw tourists for a living.'],
    ],
    fits: 'Ingres was a pupil of Jacques-Louis David, who painted serious scenes from history, and thought that he was defending clean lines and Raphael against wild young men like Delacroix. But this picture is really a daydream about the East, where he’d never been, and just as romantic as theirs. Westerners painted many like it, which said more about them than about Turkey. Matisse and Picasso both loved the way that he bent the body to suit himself.',
    look: ['Her back, which is impossibly long. Critics said that she had three extra bones in her spine.', 'The peacock feathers and the pipe.'],
    know: ['In 1989 the Guerrilla Girls put a gorilla mask on her for a poster asking if women have to be naked to get into a museum.'],
  },
  'wanderer-above-the-sea-of-fog': {
    text: 'A man in a green coat stands on a rock and looks out over mountains lost in mist. We see only his back, so we look with him. It has become the picture of the Romantic age.',
    stories: [
      ['Why we only see his back', 'Friedrich put people with their backs to us in many of his pictures. We don’t see what the man’s face is doing. We see what he sees. Is he the master of it all, or has he just noticed how small he is? He’s on the edge, and can’t go any further.'],
      ['The view isn’t a real place', 'Friedrich went walking in the sandstone mountains south of Dresden and drew single rocks and trees. At home he worked in a bare room, and put them together as he liked. He told a friend to close his eyes and see the picture first. The man’s green coat may be the uniform of volunteers who’d fought against Napoleon, so he might be a friend who had died.'],
    ],
    fits: 'It’s from about 1818. Romantic artists believed that feelings were as true as facts, and that you met God in wild places and not only in church. When Friedrich was 13 his brother had drowned saving him from under the ice, and he had been gloomy ever since. He died poor and forgotten in 1840. The Nazis liked him, which put people off for a while. Now this is the picture of Romanticism.',
    look: ['The lines of the hills on each side meet at his chest.', 'The rocks are real, sketched in hills near Dresden, then put together in the studio.'],
    know: ['It turns up on a great many book covers, Frankenstein among them.'],
  },
  'declaration-of-independence': {
    text: 'Thomas Jefferson and four others hand the Declaration of Independence to John Hancock in Philadelphia, in 1776. Most of the men who would sign it sit and stand around the room.',
    stories: [
      ['Not the signing', 'People often call it the signing, but it shows the moment the five men who wrote the Declaration handed in the first version, on 28 June 1776. They are John Adams, Roger Sherman, Robert Livingston, Thomas Jefferson in the middle, and Benjamin Franklin. Nobody is signing anything.'],
      ['Real faces', 'John Trumbull had been an officer in the American war. He painted 42 of the 56 men who signed, and made sure that each face was a real likeness, painting many of the men from life. He painted a small version first, then in 1817 Congress asked him for big ones for the Capitol in Washington.'],
    ],
    fits: 'The large version, finished in 1818, hangs in the round hall, the Rotunda, of the US Capitol. It is on the back of the American two dollar bill. A politician once laughed that it looked like a row of legs, and called it the shin piece.',
    look: ['Jefferson, tall, in the middle, holding the Declaration.', 'The flags and drums hanging on the back wall.'],
  },
  'the-raft-of-the-medusa': {
    text: 'In 1816 a French ship ran aground off Africa because of a useless captain. About 147 people were put on a raft and cut loose. After 13 days, 15 were alive, and some had eaten the dead. Géricault shows them seeing a sail.',
    stories: [
      ['The shipwreck', 'In July 1816 the French ship Medusa ran on to a sandbank off West Africa. Her captain had got the job because he was a nobleman, and hadn’t sailed for 20 years. There weren’t enough boats, so 147 people were put on a raft, and the boats were meant to tow it. They cut the rope. On the first night 20 people died. There were fights with axes. On the fourth day they began to eat the dead. After 13 days a ship found 15 alive.'],
      ['How Géricault painted it', 'Géricault was 27. He shaved his head so that he wouldn’t go out, and talked to two of the survivors, a doctor and a map-maker, who had written a book. The ship’s carpenter made him a model of the raft. He kept arms and legs from a hospital in his studio, to see how dead flesh changed colour.'],
      ['The survivors see a ship', 'It’s the moment when they saw a ship, and it sailed off again. The bodies pile up into a pyramid, from a father with his dead son to Jean Charles, a Black soldier, waving at the top. The ship is only a dot. It did come back.'],
    ],
    fits: 'The government had tried to hush it all up. It was shown in 1819 as just “Scene of a Shipwreck”, but everyone knew. In London 40,000 people paid to see it. It’s huge, as big as pictures of kings and battles, and it’s about ordinary people who’d been abandoned. Géricault died at 32, after falling off a horse. His friend Delacroix took up where he had left off.',
    look: ['The tiny ship on the horizon, at the right.', 'The man at the top, waving a cloth. He’s Black, which was a bold choice for the hero of the picture.'],
  },
  'saturn-devouring-his-son': {
    text: 'The Titan had been told that one of his children would overthrow him, so he ate them. Goya painted it on the wall of his own house near Madrid, when he was old, deaf and sick of the world.',
    stories: [
      ['The myth of the god who ate his children', 'Saturn, or Cronus to the Greeks, had overthrown his own father. He was told that one of his children would do the same to him, and so he ate each one as it was born. His wife gave him a stone in place of the last, Jupiter, who grew up and beat him. Rubens had painted it too, with a cold old god. Goya’s is out of his mind, and seems frightened of himself.'],
      ['Goya painted it on his own wall', 'In 1819, when he was 72, deaf, and had just been very ill, Goya bought a house outside Madrid. It was already called the Deaf Man’s House. He painted 14 pictures straight on the walls, with witches, an old man eating soup, and a dog up to its neck in sand. This one was downstairs, and may have been in the dining room.'],
    ],
    fits: 'Goya didn’t tell anyone what they meant, or give them names. Spain had a cruel king again, and people who thought like Goya were being put in prison. He left for France in 1824, and died there. Fifty years later a banker had them cut off the walls. Some people doubt that he painted them all. Nothing as raw as this was made again until the 20th century.',
    look: ['The eyes, wide with horror at what he’s doing.', 'The body is a grown-up’s, not a baby’s.'],
    know: ['It’s one of 14 “Black Paintings”. He never gave them names or, as far as we know, spoke about them.'],
  },
  'the-hay-wain': {
    text: 'A horse-drawn cart stands in the river Stour, on a summer’s day near Constable’s home. Nobody in London would buy it. It won a gold medal in Paris, and changed French painting.',
    stories: [
      ['The place in the picture', 'It’s noon in summer. An empty cart has stopped in the River Stour, perhaps to cool the horses’ legs, on the way to a field where people are cutting hay. Constable’s father owned the mill at Flatford, just out of sight. The house is Willy Lott’s, who was said to have spent only four nights away from it in over 80 years.'],
      ['He painted it in London', 'Constable made it in his studio in the winter of 1820 to 1821, from sketches that he’d done outdoors, some of them years before. He had to write home to ask someone to draw a hay cart for him. It’s nearly two metres wide, a size that was kept for gods and battles. He called it Landscape: Noon.'],
      ['It wins a gold medal in Paris', 'It was shown in London, and nobody bought it. A French dealer did, and in Paris in 1824 the king gave it a gold medal. Delacroix is said to have repainted the background of one of his own pictures after he saw it.'],
    ],
    fits: '“Painting is but another word for feeling,” Constable said. He looked at clouds as a scientist would, and wrote the time and the wind on the back. The countryside really wasn’t so peaceful: farm workers were hungry, and riots followed. For people in towns, though, it became what England ought to look like. Turner, a year older, went the other way, into fire and steam.',
    look: ['The dog on the bank.', 'The flecks of white on the leaves and water, which people called “Constable’s snow”.'],
    know: ['The house on the left was lived in by Willy Lott, a farmer who hardly ever spent a night away from it. It’s still there, at Flatford in Suffolk.'],
  },
  'the-sea-of-ice': {
    text: 'Huge slabs of broken ice pile up like a mountain under a clear, cold sky. Half hidden on the right, a ship has been crushed and is sinking.',
    stories: [
      ['A ship crushed in the ice', 'Caspar David Friedrich painted it in about 1824, in Dresden, in Germany. Ships exploring the Arctic were in the news. He had never been there, so he studied the ice floes on the River Elbe in winter. You can just see the stern of the wrecked ship on the right, almost buried.'],
      ['Nobody bought it', 'Friedrich couldn’t sell it, and it was still in his studio when he died in 1840. Its jagged, frozen look seemed odd and bleak. Today it is one of the most famous German paintings, in the Kunsthalle in Hamburg.'],
    ],
    fits: 'Friedrich painted people small and lonely in front of nature, which is huge and silent. Many see this as a picture of hopelessness, or of Germany frozen under strict rulers after Napoleon. He also painted Wanderer above the Sea of Fog.',
    look: ['The stern of the crushed ship on the right.', 'The sharp slabs of ice piled up like a tower in the middle.'],
  },
  'the-death-of-sardanapalus': {
    text: 'An ancient king lies on a huge red bed, calmly watching as his servants kill his women and his horse around him, before his palace is burned.',
    stories: [
      ['The story', 'Sardanapalus was said to be the last king of Assyria, in what is now Iraq, a lazy king who cared only for pleasure. When his enemies surrounded his city, he had his treasures, women and horses destroyed so that the enemy couldn’t have them, then died in the fire. Eugène Delacroix took it from a play by the English poet Lord Byron.'],
      ['Hated at first', 'It was shown in Paris in 1827. Critics hated its wild colours, its cruelty and its jumble of bodies with no clear space. Delacroix was told that he wouldn’t get government work if he went on like that. The Louvre bought it in 1921.'],
    ],
    fits: 'Delacroix was the leader of the Romantic painters in France, who wanted strong feeling and colour instead of calm and order. Later painters admired how freely he used colour. He also painted Liberty Leading the People.',
    look: ['The king lying on the bed, leaning on his elbow, watching.', 'The servant stabbing a naked woman at the front.'],
  },
  'liberty-leading-the-people': {
    text: 'A woman who stands for freedom leads a crowd over a barricade with the French flag. It’s about the July Revolution of 1830, which got rid of King Charles X, not the one of 1789.',
    stories: [
      ['The revolution of July 1830', 'In July 1830 King Charles X shut down the newspapers and took the vote away from most of those who had it. Paris built barricades. After three days of fighting he ran away. Delacroix didn’t fight. “If I have not fought for my country, at least I will paint for her,” he wrote to his brother.'],
      ['Who’s in the crowd', 'Liberty isn’t a real woman, though she’s barefoot and has dirty skin. She wears a red cap, the sign of freed slaves in Rome. With her are a man in a top hat, a worker with a sword, and a boy with two pistols. They’re climbing over the dead. One of those at the front has had his trousers stolen.'],
      ['The king hides it away', 'The new king, Louis-Philippe, bought it, and then thought that it might give people ideas. It went back to the painter, and was in his aunt’s attic for years.'],
    ],
    fits: 'Many people think that it shows the great Revolution of 1789, but that was 41 years earlier. It isn’t Les Misérables either, which is about a smaller rising in 1832, though the boy may have given Victor Hugo his Gavroche. Liberty became Marianne, the woman who stands for France on its stamps and coins. The Statue of Liberty is her calmer sister.',
    look: ['The towers of Notre-Dame, with a tiny flag on top.', 'People of every class: a man in a top hat, a worker, and a boy with two pistols.'],
  },
  'the-great-wave': {
    text: 'A huge wave curls over three boats, with Mount Fuji tiny in the distance. It’s a print, so thousands were made, and each cost about as much as a bowl or two of noodles.',
    stories: [
      ['Three boats under a huge wave', 'The wave is about to fall on three fast boats, the kind that took fresh fish to Edo, now called Tokyo. The men are crouching down and holding on. The wave has fingers of foam like claws. Mount Fuji, a holy mountain, sits in the dip, and you might take it for another wave.'],
      ['How the print was made', 'An artist drew it, a craftsman cut it in blocks of cherry wood, one for each colour, and a printer rubbed the paper down on them. About 8,000 may have been made, and each cost about as much as a bowl of noodles. The dark blue, Prussian blue, was new and came from Europe. So did the way that Fuji looks small because it’s far away.'],
      ['Hokusai was still learning at 70', 'Hokusai was about 70, and broke, because a grandson had gambled his money away. He used about 30 names in his life, and moved house 93 times. He said that nothing he’d done before he was 70 was worth much, and that at 110 every dot would be alive. He died at 88, asking for five more years.'],
    ],
    fits: 'It’s from about 1831, when Japan was closed to nearly all foreigners. When it opened, in the 1850s, prints like this came to Paris, some of them, people say, as wrapping paper. Monet had one on his wall. Van Gogh wrote to his brother about the claws. The composer Debussy put it on the cover of La Mer. It’s now on Japan’s 1,000-yen note.',
    look: ['The foam, like claws.', 'The rowers, lying flat in the boats and holding on.'],
  },
  'fine-wind-clear-morning': {
    text: 'Mount Fuji, turned red by the early morning sun, against a blue sky with rows of small clouds. Its lower slopes are covered in dark green forest.',
    stories: [
      ['One of the Thirty-Six Views', 'Katsushika Hokusai made it in about 1831, in Edo, now Tokyo, in Japan, as part of his series Thirty-Six Views of Mount Fuji. The Great Wave is from the same series. People call this one Red Fuji. It shows the mountain in late summer or early autumn, when the first sun at dawn turns it red.'],
      ['How a woodblock print is made', 'Hokusai drew the picture, and craftsmen carved it into wooden blocks, one for each colour. Printers inked the blocks and pressed paper on them. Thousands were printed and sold cheaply, so there are many in museums all over the world. Early prints are the best, as the blocks wore down.'],
    ],
    fits: 'Mount Fuji is Japan’s highest mountain and a holy place. The series used a new blue, Prussian blue, brought from Europe. Japanese prints were a big influence on European painters such as Van Gogh and Monet.',
    look: ['The rows of small white clouds in the blue sky.', 'The snow in streaks near the top of the red mountain.'],
  },
  'the-fighting-temeraire': {
    text: 'An old warship that had fought at Trafalgar is pulled up the Thames by a steam tug, to be broken up. It’s about the end of an age, with a blazing sunset to match.',
    stories: [
      ['An old warship goes to be broken up', 'The Temeraire was the second ship in the line at Trafalgar in 1805, and saved Nelson’s own ship, the Victory. By 1838 she was a wreck, and was sold for her wood. Two tugs towed her up the Thames from Sheerness to Rotherhithe to be broken up.'],
      ['What Turner changed', 'Turner probably didn’t see it. In fact her masts had already been taken out, and there were two tugs. The Sun sets in the west, which was the way that she was going, so it couldn’t be behind her. He gave her masts back and made her white and gold, like a ghost. The tug is small, black and puffing fire. The flag that she’d fought under is gone.'],
    ],
    fits: 'Turner was 64, a barber’s son, and may have been thinking of himself. Steam was replacing sail, and the war with Napoleon was turning into a story that old men told. He called the picture “my darling”, never lent it again, and left it to the nation. In 2005 radio listeners voted it Britain’s favourite painting. It’s on the £20 note.',
    look: ['How pale and ghostly the old ship is, next to the dark, dirty tug.', 'The new moon at the top left.'],
  },
  'the-slave-ship': {
    text: 'A blazing red sunset over a stormy sea. In the front, among the waves, hands and chained legs sink, and fish and sea birds gather. A sailing ship heads into the storm.',
    stories: [
      ['A real crime', 'In 1781 the crew of a British slave ship, the Zong, threw more than 130 enslaved Africans into the sea. They had run short of water, and the owners hoped to claim the insurance money on them as lost cargo. J. M. W. Turner had probably read about the Zong. His title says: Slavers Throwing Overboard the Dead and Dying, Typhoon Coming On.'],
      ['Too painful to keep', 'Turner showed it in London in 1840, the year of a great meeting against slavery there. The writer John Ruskin was given it by his father, and called it Turner’s greatest painting. Later he sold it, saying that it was too painful to live with. It’s in the Museum of Fine Arts in Boston.'],
    ],
    fits: 'Britain had ended its slave trade in 1807 and slavery in most of its empire in 1834, but it went on in the United States and elsewhere. Turner was famous for storms and light, and this is one of his angriest pictures.',
    look: ['A chained leg sinking among the waves at the bottom right.', 'The fish and birds gathering round the bodies.'],
  },
  'rain-steam-and-speed': {
    text: 'A train rushes towards us through the rain, over Brunel’s bridge at Maidenhead. Railways were new, and most artists thought them ugly. Turner, who was nearly 70, painted how it felt.',
    stories: [
      ['A train crosses the Thames', 'A Great Western train is crossing the Thames on Brunel’s new bridge at Maidenhead. Its brick arches were so flat that people had said that it would fall down. The front of the engine is a black smear with a glowing patch, as if you could see the fire inside. Everything else has melted in the rain.'],
      ['A hare runs in front of it', 'In front of the train, on the track, a hare is running for its life. It has faded, and is hard to find. A boat drifts on the river, and a man is ploughing, at the speed that people had always lived. A lady called Jane Simon said that she’d shared a carriage with an old man who put his head out of the window in a storm for nearly ten minutes, and that she later saw this picture, and knew what he had been looking at.'],
    ],
    fits: 'It was shown in 1844. The line from London to Bristol had been open for only three years, and trains went faster than anybody had ever gone. Most artists looked the other way. Turner was 69, and painted what it was like and not what it looked like. Monet saw it when he was in London in 1870, and later painted a whole set of steam in a Paris station.',
    look: ['A hare running for its life along the track, now hard to see.', 'A small boat on the river, and a man ploughing, both slow.'],
  },
  'the-ninth-wave': {
    text: 'After a night of storm, a few people cling to a broken mast as the sun comes up. Sailors said that waves got bigger and bigger until the ninth, the worst of all.',
    stories: [
      ['Six people cling to a broken mast', 'Six people cling to a broken mast. Behind them a wave as high as a house is lit up green by the Sun. It might drown them, or they might live. Warm light is spreading over the water. The mast has the shape of a cross, and the people hold on to it.'],
      ['He painted the sea from memory', 'Aivazovsky grew up in Feodosia, a port on the Black Sea. He thought that you couldn’t paint moving water by looking at it, as by the time you’d made a stroke it had gone. So he looked hard, and then painted in a room facing a blank wall. He could finish a picture in a day or two, and made about 6,000.'],
    ],
    fits: 'Aivazovsky was 33 when he made this one, in 1850, and it’s the best known. He was the Russian navy’s official painter. Turner had met him in Rome, and was so amazed by one of his moonlit seas that he wrote him a poem. In Russia people still say that something is “worthy of Aivazovsky’s brush”. Russia, Ukraine, Armenia and Turkey all think of him as partly theirs.',
    look: ['The light shining through the top of the wave.', 'The mast looks a little like a cross.'],
  },
  'washington-crossing-the-delaware': {
    text: 'On Christmas night in 1776, George Washington led his army over an icy river to surprise the enemy at Trenton. It was painted in Germany, by a German-American who wanted to cheer up Europe’s own revolutionaries.',
    stories: [
      ['Washington surprises the enemy at Christmas', 'By the end of 1776 the Americans were losing. Half of George Washington’s army had gone home. On Christmas night he took 2,400 men over the Delaware River in a snowstorm. In the morning they surprised the Hessians, German soldiers hired by the British, at Trenton, and captured about 900. It saved the Revolution.'],
      ['What’s wrong with the picture', 'The soldiers crossed at night, in big flat cargo boats, probably standing up to keep out of the icy water in the bottom. The ice is wrong, because Leutze used the Rhine as his model. The flag with the stars and stripes didn’t exist until the next year. The man holding it is James Monroe, who later became president.'],
    ],
    fits: 'Leutze had grown up in America, and painted it in Düsseldorf in 1851. In 1848 there’d been revolutions all over Europe, and they had failed. He wanted to tell the Germans not to give up. It was a sensation in New York. The first version stayed in Bremen, and was destroyed by a British air raid in 1942, which people have called Britain’s last revenge for the war.',
    look: ['The flag, which hadn’t been designed yet.', 'The mix of people in the boat: a Scot, a Black man, farmers and perhaps a woman.'],
  },
  'the-monarch-of-the-glen': {
    text: 'A magnificent stag with misty Highland mountains behind him. The Victorians had fallen in love with Scotland, as Queen Victoria had, and Landseer was her favourite painter.',
    stories: [
      ['A stag in the Highlands', 'The stag stands against the mist, and looks over our heads as if we weren’t there. You can almost see his breath. He has 12 points on his antlers, which makes him a “royal”. Landseer went to the Highlands every year to shoot and to draw. He’s supposed to have been able to draw a horse with one hand while he did a stag with the other.'],
      ['It has been used to sell soap and whisky', 'It was one of three pictures for the dining room of the House of Lords, and the House of Commons wouldn’t pay the £150. It passed from one private owner to another, and one of them was a soap company. It has sold Pears soap, whisky, butter and biscuits. In 2017 the National Galleries of Scotland paid four million pounds to keep it.'],
    ],
    fits: 'It’s from 1851. Thirty years before, Sir Walter Scott had made the Highlands romantic. Queen Victoria had just bought Balmoral. At the same time landowners were turning thousands of families off the land, to make way for sheep and then for deer. So the empty glen has a sadder side. Landseer was the queen’s favourite, but suffered from bad depression, and drank. The lions in Trafalgar Square are his too.',
    look: ['The twelve points on his antlers. Such a stag is called a “royal”. A real monarch has 16.'],
  },
  ophelia: {
    text: 'In Hamlet, Ophelia goes mad, falls into a stream with her flowers, and floats, singing, until she drowns. Millais painted the riverbank outdoors in Surrey, for months, and put her in later.',
    stories: [
      ['How Ophelia dies in Hamlet', 'In Hamlet, the prince has killed Ophelia’s father and turned against her. She goes mad, and gives everybody flowers. Then a branch breaks as she’s hanging garlands on a willow. She floats, singing old songs, until her clothes pull her down. It isn’t shown on the stage. The queen comes in and tells us.'],
      ['The model gets ill in a cold bath', 'Millais painted the bank of the Hogsmill River in Surrey, for up to 11 hours a day, from July to November, with flies biting him. He said that it would be a greater punishment for a murderer than hanging. In the winter Lizzie Siddal, who was 19, lay in a tin bath in his studio, in an old silver dress. The lamps under it went out, and he was so busy that he didn’t see. She was very ill, and her father made him pay the doctor.'],
    ],
    fits: 'Millais was 22, and had helped to start the Pre-Raphaelites, young men who thought that art had gone wrong with Raphael, and wanted every leaf to be true. Lizzie Siddal married one of them, Dante Gabriel Rossetti, and painted too. She died at 32 of too much laudanum. Millais went on to be rich and respectable, and painted a boy blowing bubbles that ended up selling soap.',
    look: ['Every flower means something. The poppy is for death, and the violets round her neck are for faithfulness.', 'The robin in the branches.'],
    know: ['The model, Lizzie Siddal, lay in a bath warmed by lamps. They went out, and she caught a bad cold. Her father sent Millais the doctor’s bill.'],
  },
  'the-light-of-the-world': {
    text: 'Jesus, wearing a crown of thorns and carrying a lantern, knocks at an overgrown door in a dark garden at night.',
    stories: [
      ['A verse from the Bible', 'It comes from the Book of Revelation, where Jesus says: “Behold, I stand at the door, and knock: if any man hear my voice, and open the door, I will come in.” The door has no handle on the outside. It can only be opened from inside, meaning that each person has to choose to let him in.'],
      ['Painted by moonlight', 'William Holman Hunt painted much of it at night, outdoors, to get the light right, by the light of the Moon and a lamp. He finished it in 1853. It now hangs in Keble College, Oxford. He later painted a bigger version, which toured the world and hangs in St Paul’s Cathedral in London.'],
    ],
    fits: 'Hunt was one of the Pre-Raphaelite Brotherhood, young painters who wanted sharp detail and bright colour. Prints of it hung in homes all over Britain and the Empire, and it may have been the best-known religious picture of its day.',
    look: ['The door with no handle, overgrown with weeds.', 'The patterned lantern, lighting his robe from below.'],
  },
  'the-last-of-england': {
    text: 'A worried husband and wife sit huddled on a ship leaving England for ever. They hold hands under her shawl, and you can just see the tiny hand of a baby. Behind them, the white cliffs are disappearing.',
    stories: [
      ['Emigrants', 'In the 1850s many British people sailed to Australia, America and elsewhere to find a better life. In 1852 Ford Madox Brown saw his friend, the sculptor Thomas Woolner, leave for Australia to look for gold. Brown was poor himself, and thought about going to India. He painted himself and his wife Emma as the couple.'],
      ['Painted outdoors in winter', 'He painted much of it outdoors, to get the cold, dull light of a grey day at sea right, and had Emma sit for him in the cold. The cabbages hanging on the rail are food for the long voyage.'],
    ],
    fits: 'Brown was close to the Pre-Raphaelites, who painted in sharp detail and bright colours. The picture is oval. Finished in 1855, it’s in the Birmingham Museum and Art Gallery.',
    look: ['The tiny baby’s hand, held by its mother under the shawl.', 'The cabbages hanging on the ship’s rail.'],
  },
  'the-gleaners': {
    text: 'Three poor women pick up the stalks left over after the harvest, which they were allowed to keep. Behind them is a rich farmer’s huge crop. Well-off people in Paris found it threatening.',
    stories: [
      ['Poor women collect leftover corn', 'After the harvest the poor were allowed to pick up any corn that had been missed. It was an ancient right that’s in the Bible. You could bend down all day, and get enough for one loaf. Three women do it here, close to us and heavy. Far away, in golden light, are carts piled high and a man on a horse to see that nobody takes too much.'],
      ['Why rich people didn’t like it', 'It was shown in 1857, nine years after a revolution. Smart people in Paris didn’t like seeing poor people painted as big as goddesses. One critic said that behind them he could see the pikes and scaffolds of the Terror. Millet had little money, and sold it for 3,000 francs, less than he’d asked.'],
    ],
    fits: 'Millet came from a farm in Normandy, and lived in the village of Barbizon with other painters who wanted to show the real country. He said that he only painted what he’d seen. After his death the prices went wild. Van Gogh copied his pictures over and over, and thought of him as a sort of father. In 2000 the film-maker Agnès Varda made a film about people who live on what others throw away, and began with this.',
    look: ['Each woman is at a different stage: reaching, picking up and half straightening her back.', 'The man on the horse, keeping watch.'],
  },
  'sudden-shower-over-shin-ohashi-bridge-and-atake': {
    text: 'People hurry across a wooden bridge in Edo, now Tokyo, as a sudden heavy shower sweeps down. The rain is drawn as fine dark lines, and a lone raft floats on the river.',
    stories: [
      ['One Hundred Famous Views of Edo', 'Hiroshige made it in 1857 for his series One Hundred Famous Views of Edo. The bridge, Shin-Ōhashi, crosses the Sumida River. Atake is the far bank, which is blurred in the rain. It’s a woodblock print. Craftsmen carved his drawing into wooden blocks, one for each colour, so that many copies could be printed.'],
      ['Van Gogh copied it', 'Vincent van Gogh collected Japanese prints. In 1887, in Paris, he copied this one in oil paint, with bright colours and a border of Japanese writing. It’s called Bridge in the Rain, and it’s in the Van Gogh Museum in Amsterdam.'],
    ],
    fits: 'Japanese prints reached Europe in large numbers after Japan opened up to trade in the 1850s. Their flat colours, high views and unusual cropping inspired Impressionists and others. Hiroshige died in 1858, the year after this.',
    look: ['The rain drawn as straight lines across the picture.', 'People sheltering under umbrellas and straw mats on the bridge.'],
  },
  'the-derby-day': {
    text: 'A huge crowd at the Derby, the horse race at Epsom Downs in Surrey. Acrobats, gypsies, gamblers, pickpockets, rich families and policemen all mix together. The racehorses are only just visible in the background.',
    stories: [
      ['The crowd, not the race', 'William Powell Frith first went to the Derby in 1856 and decided to paint the crowd. He spent 15 months on it, using models, and photographs of the course. There are dozens of little stories: an acrobat’s hungry son staring at a picnic, a man losing at a con trick called thimblerig, a gypsy reading palms.'],
      ['The rail at the Royal Academy', 'When it was shown at the Royal Academy in London in 1858, so many people crowded round it that a rail had to be put in front to protect it. It was only the second time that had been needed. Frith did the same again with The Railway Station.'],
    ],
    fits: 'People in Victorian Britain loved pictures that told stories about modern life. Critics thought it was too ordinary to be great art, but the public adored it. It’s in Tate Britain in London.',
    look: ['The small acrobat boy, staring at the food being unpacked for a picnic.', 'The man in the top hat losing money at a gambling table on the left.'],
  },
  'the-angelus': {
    text: 'A couple stop digging potatoes to say a prayer as the evening bell rings. Millet remembered his grandmother stopping work for it, to pray for the dead.',
    stories: [
      ['Farm workers stop to pray', 'At six in the evening a church bell rang for the prayer that begins “Angelus”, “the angel”. Work stopped. A man has taken his hat off and holds it, and a woman bows her head over her hands. Their fork is stuck in the ground. “I thought of how my grandmother never failed to make us stop, and say the prayer for the poor dead,” wrote Millet.'],
      ['It is sold for a fortune after his death', 'An American had asked for it, and never came to fetch it. Millet sold it for about 1,000 francs. In 1889, when he’d been dead for 14 years, the Louvre and some Americans bid against each other, and it went for 553,000. His family still had very little. That helped to bring in a French law that artists get a share when their work is sold again.'],
    ],
    fits: 'It hung as a print in half the kitchens of France, and in schools. Salvador Dalí had seen it at school, and it frightened him. He was sure that they were burying a child, and wrote a book about it. When the Louvre X-rayed it there was a dark shape by the basket, like a small coffin. It may only be a box that Millet changed his mind about.',
    look: ['The church spire on the horizon.', 'The basket of potatoes between them.'],
  },
  'le-dejeuner-sur-lherbe': {
    text: 'A naked woman has a picnic with two men in modern clothes, and looks straight at us. The title means “lunch on the grass”. The official exhibition turned it down, and crowds came to laugh at it in the show for rejected pictures.',
    stories: [
      ['A naked woman at a picnic', 'Two men in smart black jackets are talking on the grass. Beside them a woman, with nothing on, turns and looks straight at us. Another washes in a stream behind. Nobody explains. The men look like students. She was Victorine Meurent, a model known in Paris, and anyone could see that she wasn’t a nymph.'],
      ['The show for rejected pictures', 'In 1863 the Salon, the big official show, turned down more than half of what was sent in. There was such a row that Napoleon III let the rejects have a show of their own. Thousands came to laugh, and this was what they laughed at most. The emperor is supposed to have called it indecent.'],
    ],
    fits: 'Manet hadn’t meant to be a rebel. He’d borrowed the group from a print after Raphael, and the idea from an old Venetian picture in the Louvre. What upset people as much as the nakedness was the paint: flat, bright, with hard edges and hardly any shadow. Young painters such as Monet were thrilled, and 11 years later they put on a show of their own. That’s why it’s often called the first modern painting.',
    look: ['The woman bathing behind is much too big for how far away she is.', 'The spilled basket of fruit and bread.'],
  },
  olympia: {
    text: 'A Paris prostitute, naked but for a ribbon, a bracelet and slippers, stares coolly back. Her maid brings flowers from a customer. When it was shown, guards had to protect it from angry visitors.',
    stories: [
      ['A real woman, not a goddess', 'Manet took Titian’s Venus of Urbino, which he’d copied in Florence, and made her a working prostitute in Paris. Olympia was a name that such women used. In place of a sleepy dog there’s a black cat with its tail up. She isn’t shy or dreamy. A customer has sent flowers, and she hardly looks at them. We might be the customer.'],
      ['People were furious', 'At the Salon of 1865 people shouted and pointed umbrellas at it. Two guards had to protect it, and then it was hung so high that it was hard to see. Critics called her a gorilla and a corpse. Manet wrote to his friend, the poet Baudelaire, that insults were raining on him like hail.'],
    ],
    fits: 'Everybody had been painting naked women for years, and the Salon was full of them, so long as they were called Venus. Manet painted a real person and a real trade. After his death Monet collected the money to buy it for France. Laure, the maid, was a real model as well, and people have begun to look at her at last. Victorine Meurent became a painter, and showed at the Salon herself.',
    look: ['The black cat at the end of the bed, with its back arched.', 'Her hand, held firmly in place.'],
  },
  'the-boyhood-of-raleigh': {
    text: 'Two boys sit on a sea wall, listening to an old sailor who points out to sea as he tells them stories. One of them is the young Walter Raleigh, who grew up to be an explorer.',
    stories: [
      ['Who the boys are', 'Walter Raleigh was a courtier, soldier and explorer under Queen Elizabeth I. He sent colonists to North America and searched for a city of gold in South America. John Everett Millais painted him as a boy, dreaming of adventure. The models were Millais’s own sons, Everett and George.'],
      ['Where it was painted', 'Millais painted it in 1870 at Budleigh Salterton, a seaside town in Devon, near where Raleigh was born. The wall is still there, with a plaque, and the town has a statue of Raleigh.'],
    ],
    fits: 'It hung in many schools as a print. It showed the sea and exploring as the way to glory, which fitted the age of the British Empire. Millais began as a Pre-Raphaelite, painting Ophelia, and later became the richest painter in Britain. It’s in Tate Britain in London.',
    look: ['The sailor’s arm, pointing out to sea.', 'The model ship and the strange things on the ground, brought back from distant lands.'],
  },
  'whistlers-mother': {
    text: 'Anna Whistler, sitting sideways in her black dress. Her son’s real title was Arrangement in Grey and Black No. 1. He wanted people to see shapes and colours, not a mother.',
    stories: [
      ['His mother stands in for a model', 'Anna Whistler was 67, very religious, and had come from America to London to escape the Civil War. She lived with her son James in Chelsea. One day in 1871 a model didn’t turn up. “Mother, I want you to stand for me,” he said. She stood for days, until she was too tired, and then he let her sit.'],
      ['He said that it was about shapes, not his mother', 'Whistler called it Arrangement in Grey and Black No. 1, like a piece of music. “What can or ought the public to care about the identity of the portrait?” he said. The picture frame, the footstool, the curtain and she are all shapes, put exactly where they balance. The Royal Academy nearly turned it down, and he never sent them anything again.'],
    ],
    fits: 'Whistler thought that art should be for its own sake, and not tell a story or teach a lesson. In 1878 he took a critic, John Ruskin, to court for saying that he had thrown a pot of paint in the public’s face. He won a farthing, and went bankrupt. France bought the picture in 1891. America made it into just what he hadn’t wanted, a symbol of motherhood, with a stamp in 1934.',
    look: ['The framed print on the wall, one of Whistler’s own of the Thames.', 'The curtain, with his butterfly signature near the top.'],
  },
  'impression-sunrise': {
    text: 'The port of Le Havre, Monet’s home town, in a misty dawn, painted quickly from a window. A critic used the title to make fun of the whole group of painters, and the name stuck: the Impressionists.',
    stories: [
      ['He painted it in one morning', 'Monet painted it in Le Havre, the port where he’d grown up, from a hotel window, on a misty morning in November 1872. It was done very fast. The orange Sun is one round dab, and the light on the water a few more. Out of the blue come some small boats, and behind them cranes and smoke.'],
      ['How the Impressionists got their name', 'Monet and his friends, tired of being turned down by the Salon, put on their own show in 1874. The list needed a title, and he said: “Put Impression.” The journalist Louis Leroy wrote a funny article in which an old painter goes mad in front of it. “Wallpaper in its early stages is more finished than that,” he says. He called the lot of them Impressionists. They kept the word.'],
    ],
    fits: 'France had just lost a war with Prussia, and the busy port may be saying that it was coming back to life. The Impressionists wanted to catch what the eye sees in a moment, before the mind has tidied it up. Paint in tubes and trains to the seaside made it possible. Monet did it all his life, until his Water Lilies, 50 years later, were hardly pictures of anything.',
    look: ['The orange sun is exactly as bright as the grey sky. In a black and white photo, it disappears.', 'The cranes and chimneys, just blue smudges.'],
    know: ['It was stolen in 1985, and found in Corsica five years later.'],
  },
  'barge-haulers-on-the-volga': {
    text: 'Eleven exhausted men in rags drag a boat up the river Volga by hand. Repin had seen them on a trip and got to know them. It was a protest, but also shows each man as a person.',
    stories: [
      ['Men who pulled ships up the river', 'Ships going up the Volga against the stream were pulled by gangs of men with straps round their chests. Repin first saw them on a trip by steamer near St Petersburg, beside a party of ladies in summer dresses, and couldn’t forget it. He was an art student in his twenties. He went to live on the Volga for a summer, and got to know them.'],
      ['Who the men were', 'The one at the front, with a rag round his head, is Kanin, who had been a priest. Repin thought that he had the face of a Greek philosopher. Each of the others is different: one smokes, one wipes his face, one glares at us. Only the boy, Larka, is trying to pull his strap off.'],
    ],
    fits: 'It’s from 1873. Russia had freed its serfs, who had belonged to landowners, only 12 years before, and many were no better off. Dostoevsky had been afraid that it’d be a sermon, and was glad to find just men. The tsar’s son bought it, and hung it in his billiard room. Repin became Russia’s greatest painter of real life, and the Soviets loved him for it.',
    look: ['The boy in the middle, in lighter clothes, the only one standing up straight.', 'A steamship far off, which could have done the work.'],
  },
  'the-dance-class': {
    text: 'Ballet dancers wait, stretch and scratch as an old teacher, Jules Perrot, watches one of them try a step. Degas made about 1,500 works of dancers, and liked them best when they weren’t performing.',
    stories: [
      ['The end of a ballet lesson', 'Old Jules Perrot, who’d been one of the best dancers in Europe, leans on his stick in the middle. One girl is trying a step, and about 20 others aren’t watching. One scratches her back, one plays with her earring, one fixes her sash. Mothers sit at the far end. The floorboards slope up like a stage.'],
      ['It took him two years', 'It looks as if Degas had just put his head round the door. In fact he worked on it for more than two years, from drawings that he’d made of single dancers in his studio. “No art was ever less spontaneous than mine,” he said. The singer Jean-Baptiste Faure had ordered it, and was tired of waiting.'],
    ],
    fits: 'Ballet girls were called “little rats”. Most were poor, and began at about seven or eight, and rich men with season tickets were allowed backstage to meet them. Degas saw how hard they worked. He showed with the Impressionists, but didn’t paint outdoors, and laughed at those who did. His eyes got worse and worse, and at the end he made dancers in wax, by touch.',
    look: ['The girl sitting on the piano, scratching her back.', 'A small dog by the feet of the dancer at the front, and a watering can for keeping the dust down.'],
  },
  'woman-with-a-parasol': {
    text: 'Monet’s wife Camille and their son Jean, out for a walk on a windy day. We look up at them from below, against the sky. It was probably painted in a few hours.',
    stories: [
      ['His wife and son on a windy day', 'Camille has turned round to look at Monet, and her skirt is still swinging the other way. Their son, Jean, who was about eight, stands further back in a round hat. Monet was sitting low down in the grass, so they’re both against the sky. He probably did it in one go, in a few hours, in the summer of 1875 at Argenteuil, near Paris.'],
      ['What happened to his wife, Camille', 'She’d been a model, and his family had never thought her good enough. They’d been so poor that he’d once written begging letters for bread. She died in 1879, at 32, after a long illness. He painted her as she lay dead, and was shocked to catch himself looking at how the colours changed in her face.'],
    ],
    fits: 'Usually a portrait shows you who someone is. In this one her face is hidden by a veil, and it’s really about wind and light. It was in the second Impressionist show, in 1876. Eleven years later he painted another woman with a parasol on a hill, his stepdaughter Suzanne. He gave her no face at all.',
    look: ['Her veil, blown across her face.', 'The green on the parasol, reflected from the grass.'],
  },
  'nocturne-in-black-and-gold-the-falling-rocket': {
    text: 'Fireworks burst and fall as golden sparks through a dark, foggy night over a London pleasure garden. It is almost all darkness and smudges of light.',
    stories: [
      ['A painter sues a critic', 'James McNeill Whistler, an American painter living in London, showed it in 1877. The famous critic John Ruskin wrote that Whistler was asking 200 guineas for “flinging a pot of paint in the public’s face”. Whistler sued him for libel.'],
      ['The trial', 'In court in 1878, Ruskin’s lawyer asked whether he really asked 200 guineas for two days’ work. Whistler said no, he asked it “for the knowledge I have gained in the work of a lifetime”. He won, but the jury gave him just one farthing, the smallest coin, and no costs. The costs made him bankrupt.'],
    ],
    fits: 'Whistler thought that a picture should be like music, about colour and mood, not about telling a story. That’s why he called his paintings nocturnes, symphonies and arrangements. The fireworks were at Cremorne Gardens in Chelsea. It’s in the Detroit Institute of Arts.',
    look: ['The golden sparks falling through the dark sky.', 'The dim crowd watching at the bottom.'],
  },
  'the-gross-clinic': {
    text: 'A famous surgeon, Dr Samuel Gross, stops in the middle of an operation to speak to his students, with blood on his fingers and scalpel. In the shadows, a woman covers her face in horror.',
    stories: [
      ['A real operation', 'Thomas Eakins painted it in Philadelphia in 1875. Dr Gross is removing a piece of diseased bone from a patient’s thigh, in front of students in a lecture theatre at Jefferson Medical College. The woman is probably the patient’s mother. Eakins himself is among the students on the right, sketching.'],
      ['Too bloody to show', 'Eakins hoped to show it at the great exhibition in Philadelphia in 1876, for America’s hundredth birthday. The art judges turned it down as too shocking. It was hung in a model army hospital at the fair instead. In 2006 the college sold it, and the people of Philadelphia raised 68 million dollars to keep it in the city.'],
    ],
    fits: 'Eakins studied anatomy himself and believed that painters should know the body inside out. Today it is seen as one of the greatest American paintings. It belongs jointly to the Philadelphia Museum of Art and the Pennsylvania Academy of the Fine Arts.',
    look: ['The blood on Dr Gross’s hand and scalpel.', 'The woman in black at the left, hiding her face.'],
  },
  'the-floor-scrapers': {
    text: 'Three shirtless men kneel on the floor of an empty Paris apartment, scraping the old wooden floor with blades. Curls of shaved wood lie around them, and light pours in from the window.',
    stories: [
      ['Turned down by the Salon', 'Gustave Caillebotte painted it in 1875. He sent it to the Salon, the big official exhibition in Paris, which turned it down. Workers were supposed to be shown as noble country peasants, not half-naked men doing ordinary jobs in town. The next year he showed it with the Impressionists instead.'],
      ['A rich man and the Impressionists', 'Caillebotte came from a wealthy family. As well as painting, he bought his friends’ pictures when nobody else would, and paid for their shows. When he died in 1894 he left his collection to the French nation. It’s why the Musée d’Orsay in Paris has so many Impressionist paintings, including this one.'],
    ],
    fits: 'It was one of the first paintings of city workers in France. Caillebotte painted modern Paris, with its new streets, flats and bridges, often from unusual, steep angles. He also painted Paris Street; Rainy Day.',
    look: ['The curls of wood shaved off the floor.', 'The wine bottle and glass beside the men.'],
  },
  'bal-du-moulin-de-la-galette': {
    text: 'A Sunday afternoon at an open-air dance hall in Montmartre, in Paris. Working people dress up, dance, drink and eat the flat cakes, galettes, that gave the place its name. Renoir’s friends posed for it.',
    stories: [
      ['An open-air dance on a Sunday', 'Montmartre was still a village on a hill, with windmills. At one of them you could dance from three in the afternoon until midnight, for a few pence, and eat flat cakes. Seamstresses, clerks and artists came. Renoir rented a studio nearby, and his friends carried the canvas over every day. The girl in the striped dress is Estelle, and her sister Jeanne was his model as well.'],
      ['How he painted the sunlight', 'The sun comes through the leaves, and leaves pink and blue patches on jackets, hats and faces. Everything seems to move. One critic saw only spots, and said that the dancers looked as if they were on clouds before a storm.'],
    ],
    fits: 'It was shown in 1877. Six years earlier Montmartre had been the centre of the Paris Commune, a rising of the city’s workers, and thousands had been shot. There’s no sign of it here. Renoir, a tailor’s son, said that there were enough ugly things in life. Toulouse-Lautrec came to the same streets a few years later, and painted what it was like after dark.',
    look: ['The patches of sun coming through the trees. Critics said they looked like stains.'],
    know: ['A smaller version was sold in 1990 for $78 million, to a Japanese businessman who joked about having it burned with him when he died.'],
  },
  labsinthe: {
    text: 'A man and a woman sit side by side in a Paris café, not talking. She has a glass of absinthe, a strong green drink that was blamed for ruining people. When it was shown in London in 1893, some called it disgusting.',
    stories: [
      ['Two lonely people in a café', 'It’s morning in the Café de la Nouvelle Athènes, where the Impressionists used to meet. A woman stares at nothing, with a glass of cloudy green absinthe in front of her. The man beside her, with a pipe, has something for a hangover. They’re pushed up in one corner, and the empty tables come at us like ice.'],
      ['They were really acting', 'The woman was Ellen Andrée, an actress who hardly drank. He was Marcellin Desboutin, an artist. People who saw it thought that they really were like that, and Degas had to say that they weren’t. “My glass was filled with absinthe,” she said years later, “and I was made to look an idiot.”'],
    ],
    fits: 'It’s from about 1876. In London in 1893 it set off a storm. One critic, George Moore, said that the tale wasn’t a pleasant one, but was a lesson. Absinthe was blamed for murder and madness, and France banned it in 1915. Degas’s idea of putting two people side by side and showing how lonely they are is still used in films and photographs.',
    look: ['The empty space in front of them, and the tables with no legs.', 'Their shadows in the mirror behind.'],
  },
  'paris-street-rainy-day': {
    text: 'Smart Parisians with umbrellas on one of the city’s new wide streets. Paris had just been knocked down and rebuilt by Baron Haussmann. It’s as crisp as a photograph.',
    stories: [
      ['Paris had just been rebuilt', 'Until the 1850s this was a hill on the edge of Paris. Then Baron Haussmann cut wide, straight streets through the city, and lined them with buildings all of one height. A couple come towards us under an umbrella, looking at something that we can’t see. Everybody is well dressed, and everybody is on their own. They all seem to have the same umbrella.'],
      ['It looks like a photograph', 'The front is sharp and the back is soft, and a man on the right is cut in half. Caillebotte planned it carefully, with a drawing for every line. It’s two metres high and nearly three wide, so the people are life-size, and you feel that you should step out of their way.'],
    ],
    fits: 'It was the star of the Impressionists’ show in 1877, which Caillebotte had organised and paid for. He was rich, and bought his friends’ pictures when nobody else would. He died at 45, and left France 67 of them. It took years of argument, and only 38 were accepted at first. They’re the heart of the Musée d’Orsay. People thought of him as the man with the money. Only in the last 50 years has he been seen as a great painter too.',
    look: ['You can’t see any rain, only wet cobbles.', 'The lamp post, which cuts the picture in half.'],
  },
  'isle-of-the-dead': {
    text: 'A small boat carries a figure in white and a coffin to a rocky island with tall, dark cypress trees. A widow had asked Böcklin for “a picture to dream over”.',
    stories: [
      ['A boat brings a coffin to an island', 'A boat comes in to a small rocky island. Someone in white stands in front of a coffin with flowers on it. There are tombs in the cliffs, and black cypresses, the trees of graveyards. There’s no wind and no sound. Böcklin said that a picture should be so quiet that a knock on the door would make you jump.'],
      ['A widow asks for a picture to dream over', 'Böcklin made the first one in 1880, in Florence. A young widow, Marie Berna, saw it on the easel and asked for one too, and he added the coffin and the white figure for her. He lived close to the English cemetery, where a baby daughter of his own was buried. He lost eight of his 14 children. His dealer gave it the name.'],
    ],
    fits: 'Böcklin painted five versions, and one was burned in the Second World War. Copies hung everywhere in Germany. The writer Nabokov said that you’d find one in every Berlin home. Rachmaninoff wrote music about it after he’d seen a black and white print, and Hitler bought the third. Dalí and the Surrealists learned from it how to make something calm frightening.',
    look: ['The tomb doors cut into the cliffs.', 'How still the water is.'],
  },
  'luncheon-of-the-boating-party': {
    text: 'Renoir’s friends after lunch on a balcony over the Seine, at the Maison Fournaise restaurant. It still exists. He makes it look easy, but it took him months.',
    stories: [
      ['Who’s at lunch', 'Rowing on the Seine was the new way to spend a Sunday, and people hired boats and ate at the Maison Fournaise, on an island at Chatou. The owner’s son leans on the rail in a straw hat. The girl kissing the little dog is Aline Charigot, a seamstress, whom Renoir married ten years later. The man sitting back to front on his chair is Gustave Caillebotte, a rich painter who had paid for many of the shows.'],
      ['It took him months', 'Renoir had bragged that he could do it, and then found that he had 14 people who didn’t turn up on the same day. One woman annoyed him so much that he painted Aline over her. It took him from the summer of 1880 into the winter. The leftover grapes and wine on the white tablecloth are a masterpiece on their own.'],
    ],
    fits: 'A few years earlier Renoir had painted another crowd enjoying themselves, at a dance in Paris, in Bal du moulin de la Galette. The people in this one look more solid. Soon afterwards he went to Italy, looked at Raphael, and thought that Impressionism was a dead end. An American collector, Duncan Phillips, paid 125,000 dollars for it in 1923, and it’s in Washington. The restaurant was saved, and you can still have lunch there.',
    look: ['The woman with the little dog is Aline Charigot, who became his wife.', 'The glasses and bottles, made with a few dabs of white.'],
  },
  'a-bar-at-the-folies-bergere': {
    text: 'A tired barmaid at a noisy Paris music hall, with a huge mirror behind her. Manet was dying when he painted it, and it was his last big picture. The barmaid, Suzon, really worked there.',
    stories: [
      ['A barmaid at a music hall', 'The Folies-Bergère had singers, acrobats, a smell of cigars, and barmaids who, people said, were sometimes for sale too. Suzon worked there. She stands in front of her bottles, very straight, and her eyes are far away. She’s the only still thing in the place.'],
      ['Why the reflection is in the wrong place', 'Behind her is a huge mirror, and in it is the crowd. But her own back should be straight behind her, and it’s off to the right. There she’s leaning towards a man in a top hat. He ought to be standing where we are. Perhaps we see what she looks like, and the mirror shows what’s going on. X-rays show that Manet moved it further and further over, so he meant it.'],
    ],
    fits: 'Manet was dying of syphilis, and could hardly stand. He had a bar set up in his studio, and painted it sitting down. It was shown in 1882, and the next year he had a leg cut off, and died, aged 51. It’s in the Courtauld Gallery in London, with its bottles of English beer.',
    look: ['The reflection doesn’t match. She should be right in front of the mirror, but her back is off to the right, with a man we can’t see.', 'The green boots of a trapeze artist, at the top left.'],
  },
  'el-jaleo': {
    text: 'A Spanish flamenco dancer in a white dress leans back in the middle of a dance, lit from below. Behind her, men play guitars, clap and shout against a wall.',
    stories: [
      ['A trip to Spain', 'John Singer Sargent, an American painter based in Paris, travelled in Spain in 1879 and saw flamenco dancing. He painted this when he got back, and showed it in Paris in 1882. It’s more than three and a half metres wide. Jaleo is the clapping and shouting that cheers dancers on.'],
      ['A room built for it', 'Isabella Stewart Gardner, a rich collector in Boston, built a museum in her house. She got the painting in 1914 and built a Spanish-style room for it, with an arch, so that it’s seen as if on a stage. It has stayed there since.'],
    ],
    fits: 'Sargent became the most fashionable portrait painter of his time, in Paris, London and America. He later painted Madame X, Carnation, Lily, Lily, Rose and Gassed. This early painting shows his love of Spain and of the painter Velázquez.',
    look: ['The orange shawls and hats hanging on the chairs.', 'The dancer’s shadow thrown up the wall by lights at her feet.'],
  },
  'bathers-at-asnieres': {
    text: 'Workers from the factories rest by the Seine on a hot day. Seurat was 24. He gave ordinary people the size and stillness of figures on an ancient temple. The official exhibition turned it down.',
    stories: [
      ['Workers rest by the river', 'Boys and men sit by the Seine in the heat, on a grassy bank. Bowler hats and boots lie beside them. At the back are the chimneys of the factories where people like them worked. Nobody talks. They all face the same way, like people on an Egyptian wall. A boy in the water calls or whistles to somebody across the river.'],
      ['The official exhibition turns it down', 'Seurat was 24, and it was his first big painting. It’s three metres wide, the size for heroes. He’d made more than a dozen little oil sketches on cigar-box lids. The Salon said no, and so he and others began a show with no judges in 1884. It was hung by the bar.'],
    ],
    fits: 'Seurat is famous for painting in tiny dots. This picture isn’t made of them, though he added a few to the red hat later. He was reading about how colours work side by side, and next he painted the people on the other bank, in A Sunday on La Grande Jatte. Those are smart and stiff, and in the shade. These workers are in the sun. He died at 31, and had made only seven big pictures.',
    look: ['The boy in the red hat, calling through his hands.', 'The dots on the hat, which he added later when he had worked out his new method.'],
  },
  'portrait-of-madame-x': {
    text: 'Virginie Gautreau, an American famous in Paris for her looks. Sargent hoped it would make his name. It caused such a scandal that he moved to London.',
    stories: [
      ['Who she was', 'Virginie Gautreau came from Louisiana, had married a French banker, and was famous for her white skin, her nose and her love affairs. She put on lavender powder, and reddened her ears. Sargent was an American of 28 who wanted to be noticed. She hated sitting still, and he drew her about 30 times.'],
      ['The strap that caused a scandal', 'At the Salon in 1884 one of the jewelled straps had fallen off her shoulder. Everybody knew who she was, though the title didn’t say. They laughed and were horrified. Her mother came to him in tears, and said that her daughter was ruined. He painted the strap back up, and kept the picture in his studio.'],
    ],
    fits: 'Paris stopped asking him for portraits, so he moved to London, and became the most wanted portrait painter in the English-speaking world. When she had died he sold it to the Metropolitan Museum in New York, in 1916. “I suppose it is the best thing I have done,” he wrote. She’d had others paint her, trying to get the glory back, but it’s this one that people remember.',
    look: ['The strap on her right shoulder. At first it had slipped down, and he repainted it.', 'Her pale skin. She used lavender-coloured powder.'],
  },
  'the-potato-eaters': {
    text: 'A poor Dutch family eat potatoes and drink coffee by the light of one lamp. Van Gogh wanted to show that they had “tilled the earth themselves with these hands they are putting in the dish”.',
    stories: [
      ['A poor family share a meal', 'Five people in the village of Nuenen share a dish of potatoes that they’ve dug up themselves. Van Gogh used the de Groot family, and painted about 40 heads for practice, in the winter of 1884 to 1885. He wanted them ugly. He said that they were the colour of a dusty potato, with the skin still on.'],
      ['Nobody liked it', 'Van Gogh sent it to his brother Theo, an art dealer in Paris, who said that it was too dark. His friend Anthon van Rappard asked him how he dared to mention Millet, who had painted peasants before him. Vincent sent the letter back. When one of the girls had a baby people said that it was his, and the priest told his flock not to pose for him.'],
    ],
    fits: 'Van Gogh was 32, and had been painting for only four years. He’d failed as an art dealer, a teacher and a preacher to miners. In 1886 he went to Paris, saw the Impressionists and Japanese prints, and the brown went out of his work. The bright pictures that everyone knows were made in the four years after that. He still thought of this one as the best that he’d done.',
    look: ['The rough, bony hands.', 'How dark it is. He hadn’t been to Paris, or found his bright colours.'],
  },
  'ivan-the-terrible-and-his-son-ivan': {
    text: 'Tsar Ivan the Terrible of Russia, with wild eyes, holds his dying son in his arms on a carpet. Blood runs from the son’s head. Ivan has just struck him in a rage.',
    stories: [
      ['What happened', 'In November 1581 Ivan the Terrible, the Tsar of Russia, quarrelled with his son and heir, also called Ivan. He hit him on the head with his iron-tipped staff, and the son died a few days later. The story usually told is that the row started when he beat his son’s pregnant wife. Ilya Repin finished the painting in 1885.'],
      ['Attacked twice', 'Tsar Alexander III disliked it, and it was banned for a time. In 1913 a visitor to the Tretyakov Gallery in Moscow slashed it with a knife. Repin repainted the faces. In 2018 a man smashed the glass with a metal post and tore it again. It took years to repair.'],
    ],
    fits: 'Repin was the greatest Russian painter of his time, and painted Russian history and everyday life with great realism. It was painted after Tsar Alexander II had been murdered, at a time of violence. Some say that its message was about rulers who kill.',
    look: ['The tsar’s terrified eyes.', 'The iron-tipped staff lying on the carpet.'],
  },
  'a-sunday-on-la-grande-jatte': {
    text: 'Parisians on an island in the Seine, as stiff as toys. Seurat built it out of tiny dots of pure colour, which mix in your eye instead of on the palette. It took him two years.',
    stories: [
      ['A day off on an island', 'La Grande Jatte was a long, thin island in the Seine where Parisians went on their day off. There are about 48 people, three dogs, eight boats and a monkey. A smart woman on the right has the monkey on a lead, and it was a hint, in slang, that she wasn’t respectable. Another is fishing, and may be fishing for men. Everyone is as stiff as a toy soldier.'],
      ['How he painted with dots', 'Seurat had read scientists who said that two colours side by side mix in your eye, and look brighter than if you’d mixed them with a brush. So he put orange next to blue, and never blended. He went to the island for months, and made about 60 sketches. It took him two years, and the frame is made of dots too.'],
    ],
    fits: 'It was shown in 1886 at the last Impressionist exhibition. Renoir and Monet wouldn’t take part. A critic called it Neo-Impressionism. It made light into a science, where Monet had trusted his eyes. It faces Bathers at Asnières, his earlier picture, across the water. Seurat died five years later, at 31. Some of the yellow paint has gone brown, and he saw it start.',
    look: ['The monkey on a lead.', 'The little girl in white, in the middle, the only one looking at us.'],
    know: ['The method is called pointillism. Sondheim’s musical Sunday in the Park with George is about it.'],
  },
  'carnation-lily-lily-rose': {
    text: 'Two girls light paper lanterns in an English garden at dusk. Sargent painted it outdoors, and could only work for a few minutes each evening while the light was right. It took him two autumns.',
    stories: [
      ['He could only paint for ten minutes a day', 'Sargent had seen Chinese lanterns hung in trees by the Thames. In 1885 he was staying with friends in the village of Broadway, in Worcestershire, and wanted to paint two girls lighting them just as the day ended. The right mauve light lasted for about ten minutes. Every evening they stopped their tennis, and he ran at the canvas and back again.'],
      ['He tied fake roses to the bushes', 'It went on into November, with the girls in woollies under their white dresses, and roses made of cloth tied to the bushes. Then he did it all again the next year. The girls were Polly and Dolly Barnard, who were 11 and 7. He’d started with another child, but she had dark hair.'],
    ],
    fits: 'Two years before, Sargent’s portrait called Madame X had caused such a scandal that he left Paris, and he was thinking of giving up painting. This was a great success at the Royal Academy in 1887, and was bought at once for the nation. He’d learned to paint outside from his friend Monet, but this is dreamier, and English. Its name comes from a song of the day about a shepherd. A friend joked that it was called Darnation, Silly, Silly, Pose.',
    look: ['The glow of the lanterns on their faces.', 'When the real flowers died, he had fake ones tied on.'],
  },
  'the-sick-child': {
    text: 'A pale girl with red hair sits up in bed, propped on a big white pillow, and turns her head towards a woman in black. The woman bows her head and holds the girl’s hand.',
    stories: [
      ['His sister Sophie', 'When Edvard Munch was 14, in 1877, his older sister Sophie died of tuberculosis, a lung disease. She was 15. His mother had died of it too, when he was five. He painted this in 1885 and 1886, in Norway, remembering her. A girl called Betzy Nielsen was the model.'],
      ['Scratched paint', 'Munch worked on it for a year, painting, scraping off and painting again. You can see the scratches. Critics in Oslo laughed at it, and called it unfinished. He said it was the start of his own style, and painted the same scene again and again for 40 years.'],
    ],
    fits: 'Munch said that illness, madness and death were the black angels around his cradle. He painted feelings rather than how things looked, which led to the art called Expressionism. He also painted The Scream. This first version is in the National Museum in Oslo.',
    look: ['The scratches in the paint across the picture.', 'The two hands joined in the middle.'],
  },
  bubbles: {
    text: 'A little boy with blond curls in a green velvet suit gazes up at a soap bubble he has just blown, holding a bowl of soap and a clay pipe.',
    stories: [
      ['His grandson', 'John Everett Millais painted his grandson, William James, in 1886. He was about five. Millais first called it A Child’s World. A soap bubble only lasts a moment, and old pictures often used them to say that life is short.'],
      ['A soap advert', 'The painting was sold and ended up with Pears, the soap makers, who added a bar of their soap and used it to advertise. It became one of the most famous adverts ever. Some thought that a great painter had sold himself to selling soap. The boy grew up to be an admiral, and was nicknamed Bubbles all his life.'],
    ],
    fits: 'Millais began as a rebel Pre-Raphaelite, painting Ophelia, and became the best-known painter in Victorian Britain. It’s in the Lady Lever Art Gallery in Port Sunlight, built by Lever Brothers, another soap company, which later bought Pears.',
    look: ['The soap bubble floating above him.', 'The broken flowerpot beside him, and the plant, symbols that things end.'],
  },
  hope: {
    text: 'A young woman in pale blue sits blindfolded on a globe, bending her head to listen to a lyre, a harp with only one string left. Above her, one star shines in a dark, misty sky.',
    stories: [
      ['A strange kind of hope', 'George Frederic Watts painted it in 1886. Hope isn’t shown with an anchor, as usual, but as someone who can’t see, playing the last string of a broken instrument. Hope is what is left when almost everything is gone. Some people found it so sad that they said it should be called Despair.'],
      ['Two versions and a speech', 'Watts sold the first version, then he and his helpers painted a second, which he gave to the nation. It’s in Tate Britain. In 1990 a sermon about it, called The Audacity of Hope, inspired a young Barack Obama, who used the phrase for a famous speech and a book.'],
    ],
    fits: 'Watts painted big ideas, like love, death and hope, as people, and wanted his art to make people better. Prints of Hope were sold all over the world. Martin Luther King preached about it, and Nelson Mandela was said to have had a copy in his prison cell.',
    look: ['The one string left on the lyre.', 'The single star shining at the top.'],
  },
  sunflowers: {
    text: 'Fifteen sunflowers in a pot, in almost nothing but yellow. Van Gogh painted them in Arles to decorate a room for his friend Paul Gauguin, who was coming to stay.',
    stories: [
      ['He painted them for his friend Gauguin', 'In August 1888 van Gogh was in Arles, in the south of France, waiting for Paul Gauguin. He wanted to start a house for artists. He painted sunflowers for his friend’s bedroom, fast, before they drooped. “I am painting with the gusto of a Marseillais eating bouillabaisse,” he wrote to his brother. This one has 15 flowers, and is nearly all yellow. He’d shown that you could make a picture out of one colour.'],
      ['The friendship ends badly', 'Gauguin came in October, and loved them. They argued about everything. On 23 December, after a row, van Gogh cut off his ear and gave it to a girl at a brothel. Gauguin left, and they never met again. Later he wrote and asked for a Sunflowers.'],
    ],
    fits: 'There are five big versions left, in London, Munich, Amsterdam, Philadelphia and Tokyo. A sixth was burned in Japan in the war. In 1987 the Tokyo one went for nearly 25 million pounds, and prices for art have never been the same since. At his funeral, less than two years after he’d painted them, his friends brought sunflowers. He’d said that the flower was his, in a way.',
    look: ['Flowers at every stage, from full bloom to dead.', 'The paint is so thick that it stands up like the seeds.'],
    know: ['He made several versions. One sold in 1987 for nearly £25 million, three times the record for any painting. Gauguin’s visit ended with van Gogh cutting off his ear.'],
  },
  'cafe-terrace-at-night': {
    text: 'A café in Arles, lit up yellow under a deep blue sky. Van Gogh painted it on the spot, in the dark. He said that night was “more alive and more richly coloured than the day”.',
    stories: [
      ['He painted it outside in the dark', 'On a September night in 1888 van Gogh set up his easel in the Place du Forum in Arles. “Here you have a night picture without any black in it,” he wrote to his sister. The café’s awning blazes yellow, and spills on the cobbles. Beyond it the street is blue, and people go off into it. He enjoyed it hugely.'],
      ['The stars are in the right places', 'Astronomers have looked at the sky in it, and worked out that it was painted on about 16 or 17 September. It was the first time that he’d painted stars. Two weeks or so later he did them again, over the Rhône, and the next summer came The Starry Night.'],
    ],
    fits: 'Gas lamps had made evenings in town into something new, and other artists had painted that in Paris. Van Gogh was the first to make the night itself so bright. He’d been in Arles for seven months, and it was the happiest time of his life. Three months after this he was in hospital. The café was later painted yellow to look like the picture, though its walls had only been lit by the lamp.',
    look: ['There’s no black in the night sky.', 'The stars are in the right places for the middle of September 1888.'],
    know: ['It was the first of his pictures with a starry sky. The café is still there, painted yellow to match.'],
  },
  'the-lady-of-shalott': {
    text: 'In Tennyson’s poem, a lady is cursed to see the world only in a mirror, and to weave what she sees. She looks out at Sir Lancelot, and knows that she’ll die. She floats down the river to Camelot, singing.',
    stories: [
      ['The lady’s curse', 'In Tennyson’s poem she lives alone in a tower on an island near Camelot. She weaves all day, and sees the world only in a mirror, because a curse will fall on her if she looks out. Then Sir Lancelot rides past, singing. She goes to the window. “The mirror crack’d from side to side; ‘The curse is come upon me,’ cried the Lady of Shalott.”'],
      ['She floats down the river to Camelot', 'The Lady finds a boat, writes her name on it, and lets go of the chain. Waterhouse shows that moment. The tapestry that she wove trails in the water. There are three candles for her life, and two have gone out. By the time that she gets to Camelot she’s dead, and Lancelot only says that she has a lovely face.'],
    ],
    fits: 'It’s from 1888, when the Pre-Raphaelites had been in fashion for 40 years, and Waterhouse was almost the last of them. He painted her loosely, as if outdoors, which he’d learned from the French. Sir Henry Tate, who’d made his money from sugar, gave it to the nation, and it was there when his gallery opened. The Victorians liked beautiful dead women rather too much, but she did choose to look.',
    look: ['Three candles, two of them already blown out.', 'The tapestry she wove, trailing in the water.'],
  },
  'the-bedroom': {
    text: 'Van Gogh’s own room in the Yellow House in Arles. He wanted the colours to say “rest”. The furniture is simple, and the walls lean in oddly, partly because the room really wasn’t square.',
    stories: [
      ['His room in the Yellow House', 'Van Gogh had rented the Yellow House in Arles, and for the first time in years he had somewhere of his own. He’d been ill in bed for two days in October 1888, and when he got up he painted what he’d been looking at. “Looking at the picture ought to rest the mind,” he wrote to his brother.'],
      ['He was waiting for his friend Gauguin', 'There are two chairs, two pillows and two portraits on the wall. Paul Gauguin was about to arrive. The bed is big and solid, like a promise. It feels a bit seasick, because the floor tips up. The room really did have a crooked corner. The walls were meant to be lilac, and the doors too. The red has faded over the years, so they’re blue.'],
    ],
    fits: 'Two months later Gauguin had gone, and van Gogh was in hospital. The first version was damaged by a flood while he was there. He copied it in the asylum, for himself, and then made a small one for his mother and sister. The three are in Amsterdam, Chicago and Paris. The house was bombed in 1944.',
    look: ['Two of everything: two chairs, two pillows, two portraits. He was hoping for company.', 'There are no shadows.'],
  },
  'the-roses-of-heliogabalus': {
    text: 'Guests at a Roman feast are buried under a shower of pink rose petals falling from the ceiling, while the young emperor watches from behind.',
    stories: [
      ['A deadly joke', 'Heliogabalus, or Elagabalus, was a Roman emperor from 218 to 222. He became emperor at 14 and was murdered at 18. An old Roman book of emperors’ lives says that he dropped so many petals on his guests that some suffocated. It may well not be true.'],
      ['Roses in winter', 'Lawrence Alma-Tadema painted it in London in 1888. It was winter, so he had roses sent from the French Riviera every week for four months, so that he could paint each petal from life. He became famous for scenes of the ancient world in marble and flowers.'],
    ],
    fits: 'Alma-Tadema was Dutch and settled in Britain. His pictures of Romans looked like Victorians in togas, and were hugely popular. After his death his style went out of fashion, and in the 1960s this one was sold cheaply. It is privately owned.',
    look: ['The emperor in a gold robe on the couch at the back.', 'The statue of the god Dionysus at the top right.'],
  },
  'the-night-cafe': {
    text: 'Inside a café at night, under gas lamps glowing yellow, a few people slump over tables. The walls are blood red, the ceiling green, and a billiard table stands in the middle.',
    stories: [
      ['Three nights awake', 'Vincent van Gogh painted it in Arles, in the south of France, in September 1888. It was the Café de la Gare, near where he lived. He stayed up three nights to paint it, sleeping in the day. The man in the white coat is probably the owner, Joseph Ginoux.'],
      ['A place to go mad', 'Van Gogh wrote to his brother Theo that he’d tried to show that the café was “a place where one can ruin oneself, go mad, or commit a crime”. He used red and green, colours that clash, to show “the terrible passions of humanity”. He thought it one of his ugliest pictures.'],
    ],
    fits: 'He painted it the same month as Café Terrace at Night, of another café in Arles. Later it belonged to a Russian collector. The Soviet government took it and sold it in 1933. It’s now in the Yale University Art Gallery in New Haven, in the United States.',
    look: ['The halos of yellow light round the lamps.', 'The billiard table and its long shadow.'],
  },
  'vision-after-the-sermon': {
    text: 'Women from Brittany, in France, in white bonnets, have a vision after church. In a field of bright red, the Bible story of Jacob wrestling an angel happens in front of them.',
    stories: [
      ['Jacob and the angel', 'In the Bible, Jacob wrestles all night with a mysterious stranger, an angel, and won’t let go until he is blessed. Paul Gauguin painted it in 1888 at Pont-Aven, a village in Brittany. The women have just heard a sermon about the story, and see it as if it were real.'],
      ['A church said no', 'Gauguin offered the painting to a local church. The priest turned it down, probably thinking that it was a joke, or too strange. It’s now in the National Gallery of Scotland in Edinburgh.'],
    ],
    fits: 'Gauguin didn’t try to copy nature. He used flat, bold colours and dark outlines, like Japanese prints and stained glass. That was a break with the Impressionists. The same year he went to stay with Van Gogh in Arles, and it ended in disaster.',
    look: ['The tree trunk that cuts across the picture.', 'The cow, small, in the red field.'],
  },
  'the-starry-night': {
    text: 'The view from his window in an asylum in the south of France, painted from memory in June 1889. The village is partly made up. The sky turns in great swirls round the moon and stars.',
    stories: [
      ['He painted it in an asylum', 'In December 1888 van Gogh had a breakdown and cut off his ear. The next spring he asked to go into an asylum at Saint-Rémy, in the south of France. He had a room to sleep in with bars on the window, and another to paint in. “This morning I saw the countryside from my window a long time before sunrise, with nothing but the morning star, which looked very big,” he wrote in June 1889. That’s Venus, the white one by the tree.'],
      ['What he made up', 'The village wasn’t in the view. Its church has a spire like one in Holland, his home. He brought the cypress closer, so that it goes up like a black flame. In the south cypresses are for graveyards. And the sky rolls like the sea. He’d said once that we take a train to get to Rouen, and take death to reach a star.'],
    ],
    fits: 'Van Gogh didn’t think much of it, and told his brother Theo that he’d gone too far. In the next year he painted about 150 more pictures, moved to Auvers near Paris, and shot himself, in July 1890. Theo died six months later. It was Theo’s widow, Jo, who kept the pictures and the letters, and made the world look. New York has had it since 1941, and it may now be the best-loved picture there is.',
    look: ['The dark cypress tree, which reaches from the ground to the top of the picture.', 'The brightest “star”, low down next to the tree. It is Venus, which he saw before sunrise.'],
  },
  irises: {
    text: 'The first thing van Gogh painted in the garden of the asylum at Saint-Rémy, within a week of arriving. He called painting “the lightning conductor for my illness”.',
    stories: [
      ['He painted it in the asylum garden', 'Van Gogh came to the asylum at Saint-Rémy on 8 May 1889. He wasn’t allowed out at first, so he painted the garden. The irises were in flower. He got down low, and filled the whole canvas with them, with no sky. Each one is different, as if they were people. One is white, and stands on its own.'],
      ['It becomes the most expensive painting in the world', 'Van Gogh’s brother Theo sent it to a show in Paris that September, and wrote that it was full of air and life. The first owner was a critic, who paid 300 francs. In 1987 an Australian businessman, Alan Bond, bid 54 million dollars, more than anybody had ever paid. He had borrowed half of it from the people who were selling it, and couldn’t pay it back. The Getty Museum has it now.'],
    ],
    fits: 'Van Gogh made about 130 paintings in his year at Saint-Rémy, between attacks when he couldn’t work. He thought that this was only a study. A month later he painted The Starry Night. The clear outlines and flat colours come from Japanese prints. He had hundreds of them, and said that all his work was based on them to some extent.',
    look: ['The single white iris among the blue ones.', 'The strong outlines, which he took from Japanese prints.'],
  },
  'self-portrait-with-bandaged-ear': {
    text: 'Vincent van Gogh in a green coat and a fur hat, with a bandage over the ear he had cut. Behind him are an easel and a Japanese print on the wall.',
    stories: [
      ['The night he cut his ear', 'In 1888 Van Gogh was living in Arles, in the south of France, and Paul Gauguin came to stay. They quarrelled. On 23 December, after a row, Van Gogh cut off his left ear with a razor, or most of it, and took it to a woman at a brothel. He was taken to hospital, and Gauguin left for Paris.'],
      ['Painted in a mirror', 'He painted this in January 1889, soon after he came home from hospital. He was looking in a mirror, so the bandage seems to be on his right ear. Showing the easel and the print says that he was well enough to paint again.'],
    ],
    fits: 'Van Gogh painted more than 35 self-portraits, partly because he couldn’t pay models. He loved Japanese prints and collected them. He spent much of the next year in a mental hospital at Saint-Rémy, where he painted The Starry Night. This is in the Courtauld Gallery in London.',
    look: ['The Japanese print of women and Mount Fuji on the wall.', 'The easel with a nearly blank canvas on the left.'],
  },
  'almond-blossoms': {
    text: 'White blossom against a blue sky, painted for his newborn nephew. The baby was named after him, Vincent Willem. Almond trees flower early, so they stood for new life.',
    stories: [
      ['A present for a new baby', 'On 31 January 1890 Theo, Vincent’s younger brother, had a son. He wrote that they’d call him Vincent, and hoped that he’d be as determined and as brave. Van Gogh was in the asylum, and had been ill again. He started at once on a picture to hang over their bed: big branches of white almond blossom against a blue sky.'],
      ['Blossom against a blue sky', 'Almond trees flower in February, when it’s still cold. We look up through them, as a baby lying on its back would. He painted it slowly and calmly, and wrote that it was perhaps the best thing he’d done. The next day he collapsed, and by the time that he was better the blossom was over.'],
    ],
    fits: 'Van Gogh saw the baby twice, and died in July, and Theo followed six months later. Jo, the baby’s mother, hung it over his cot. She sold many of the others to make Vincent’s name, but never that one. The baby became an engineer, and in 1973 opened the Van Gogh Museum in Amsterdam. The petals used to be pink.',
    look: ['We look up into the branches, with no ground and no trunk, as in a Japanese print.'],
    know: ['That nephew grew up to found the Van Gogh Museum, where it hangs. The flowers were once pinker.'],
  },
  'wheatfield-with-crows': {
    text: 'A stormy sky, a yellow field, three paths and a flock of black birds. It was painted in van Gogh’s last month, at Auvers near Paris. People like to say it was his last picture, but it wasn’t.',
    stories: [
      ['He paints fields in his last weeks', 'In May 1890 van Gogh moved to Auvers, a village north of Paris, near a doctor called Gachet. He made about 75 paintings in 70 days. This one is twice as wide as it’s high. The corn is wild, the sky is nearly black, and crows go up, or come down. Three paths lead off, and none of them gets anywhere.'],
      ['It wasn’t his last picture', 'On 27 July he walked out to the fields and shot himself in the chest. He got back to the inn, and died two days later with Theo beside him. “The sadness will last for ever,” Theo said he’d told him. A film in 1956 showed him painting the crows and then firing. But it was done around 10 July, and others came after. The last one was probably of tree roots.'],
    ],
    fits: 'Van Gogh was 37, and had been painting for ten years. He’d sold very little, though critics were just starting to notice. He wrote that he wanted these fields to show sadness and extreme loneliness, and also what’s healthy about the country. We can’t help seeing the end in it. But he’d liked crows, and storms, and wheat, all his life.',
    look: ['The path in the middle, which goes nowhere.', 'The crows, each just a stroke or two.'],
  },
  'at-the-moulin-rouge': {
    text: 'Regulars at the famous Paris dance hall, by the artist who was there almost every night. Toulouse-Lautrec painted himself, the very short man at the back beside his tall cousin.',
    stories: [
      ['Who’s in the picture', 'The Moulin Rouge opened in 1889, with a red windmill on the roof and the can-can inside. Toulouse-Lautrec had his own table. Here are his friends: a writer, a photographer, a dancer called La Macarona, and a woman with orange hair who may be Jane Avril, a star. La Goulue, “the Glutton”, is doing her hair at the mirror. He’s at the back himself, tiny, next to his very tall cousin.'],
      ['The woman who was cut off', 'On the right a woman’s face jumps out at us, lit from below, green like a mask. She was probably May Milton, an English dancer. After his death somebody cut that strip off. It may be that a dealer thought that no one would buy it with her in it. By 1914 it was back.'],
    ],
    fits: 'Toulouse-Lautrec came from one of the oldest noble families in France. He broke both his legs as a boy, and they stopped growing, probably because his parents were first cousins. He was at home among people who were also stared at. His posters made the dance hall famous, and made posters into art. Drink and syphilis killed him at 36. It’s from the 1890s, 15 years after Renoir’s sunny dance on the same hill.',
    look: ['The green-lit face of the singer May Milton, cut off by the edge of the picture.', 'The dancer La Goulue at the back, fixing her hair.'],
  },
  'portrait-of-dr-gachet': {
    text: 'A sad-looking doctor in a blue coat leans his head on his hand, at a red table with two yellow books and a sprig of foxglove. Behind him are blue hills.',
    stories: [
      ['Van Gogh’s last doctor', 'In May 1890 Van Gogh moved to Auvers-sur-Oise, near Paris, where Dr Paul Gachet could keep an eye on him. Gachet was a doctor who loved art and painted himself. Van Gogh painted him in June, and wrote that he wanted to show “the heartbroken expression of our time”. Van Gogh shot himself the next month, and died.'],
      ['The most expensive painting', 'There are two versions. In 1990 this one was sold in New York for 82.5 million dollars, then the highest price ever paid for a painting. The buyer was Ryoei Saito, a Japanese businessman. He died in 1996, and the painting was sold privately. Nobody has said publicly where it is now.'],
    ],
    fits: 'The foxglove is the plant that gave doctors digitalis, a heart medicine. Some think that Van Gogh had been given it, and that it made him see the world yellow. The second version, owned by Gachet himself, is in the Musée d’Orsay in Paris.',
    look: ['The sprig of foxglove on the table.', 'The two yellow books, novels about life in Paris.'],
  },
  'tiger-in-a-tropical-storm': {
    text: 'A tiger crouches in a jungle lashed by wind and rain. Rousseau never left France. He got his jungles from the botanical gardens in Paris, and from books. It’s also called Surprised!',
    stories: [
      ['A tiger in a storm', 'A tiger with staring eyes crouches in the long grass, as lightning flashes and everything bends in the wind. Rousseau called it Surprised! It may be about to jump on some explorers. Or maybe the thunder has frightened it. He put in the rain with thin grey stripes of varnish all over.'],
      ['The painter had never seen a jungle', 'Rousseau said that he’d learned about jungles as a soldier in Mexico. He’d never left France. He used to go to the Paris botanical gardens, where he said that he felt as if he were in a dream, and to the stuffed animals there. The tiger may come from a drawing by Delacroix. He worked for the city, collecting tolls on goods, and painted on Sundays.'],
    ],
    fits: 'It was the first of his jungles, from 1891, shown at the exhibition without judges that Seurat had helped to start. Most people laughed, but one young artist wrote that it was the alpha and omega of painting. He didn’t paint another jungle for ten years. In 1908 Picasso gave him a party that was half a joke. Rousseau told him that they were the two greatest painters of the time.',
    look: ['The silvery streaks of rain, painted right across the picture.', 'We can’t see what the tiger is after.'],
  },
  'the-scream': {
    text: 'Munch was walking at sunset when the sky turned blood red, and he felt “an infinite scream passing through nature”. The figure is holding its ears against the scream, not making it.',
    stories: [
      ['The evening that gave him the idea', 'Munch was on a road above Oslo with two friends at sunset. “Suddenly the sky turned blood-red,” he wrote. “I stood there trembling with anxiety, and I sensed an infinite scream passing through nature.” His friends walked on. So the figure isn’t screaming. It has its hands over its ears. There was a slaughterhouse and a mental hospital nearby, and his sister was in it.'],
      ['He made four versions', 'Munch made two in paint and two in pastel, between 1893 and 1910, and a print. On the first, in tiny letters, he wrote that it could only have been painted by a madman, perhaps after hearing somebody say so. A pastel was sold in 2012 for nearly 120 million dollars.'],
      ['It is stolen twice', 'In 1994, on the day the Winter Olympics opened in Norway, two men put a ladder up to a window, and were out in 50 seconds. In 2004 masked men with guns took another one in daylight. Both came back.'],
    ],
    fits: 'Munch’s mother and one sister had died of tuberculosis when he was a child. “Illness, insanity and death were the black angels that kept watch over my cradle,” he said. He wanted to paint what it’s like inside. Van Gogh had begun to do it, and German Expressionists went on with it. Now it’s a mask in a horror film and an emoji, probably because everyone has felt it.',
    look: ['The two people walking on, who notice nothing.', 'A tiny pencil note in the sky, in Munch’s writing: “Can only have been painted by a madman!”'],
  },
  'the-childs-bath': {
    text: 'A woman washes the feet of a little girl in her lap, over a basin of water. We look down on them from above, and their heads lean together as they both look at the water.',
    stories: [
      ['An American in Paris', 'Mary Cassatt was from Pennsylvania, and lived in Paris. She was the only American to show with the Impressionists. Women painters couldn’t easily go to cafés and dance halls like the men, and she often painted women and children at home. She painted this in 1893.'],
      ['Japanese prints', 'In 1890 Cassatt saw a big show of Japanese prints in Paris. You can see their influence in the high view, the flat patterns of the stripes and the carpet, and the strong outlines.'],
    ],
    fits: 'Cassatt never married and had no children, but she is famous for pictures of mothers and children, which are tender but not sentimental. She also advised rich Americans on what to buy, which is why there are so many Impressionist paintings in American museums. This is in the Art Institute of Chicago.',
    look: ['The striped dress, seen from above.', 'The water jug on the floor beside the basin.'],
  },
  'the-card-players': {
    text: 'Two men in hats play cards at a small table, without a word. Cézanne used workers from his family’s farm near Aix. Other artists painted card games as rowdy and drunk. His are like statues.',
    stories: [
      ['Two farm workers play cards', 'Two men from the farm that belonged to Cézanne’s family sit across a small table. One has a pipe. They might have been there for a hundred years. There’s no money, no drink being poured, nobody watching. He had one of them, Paulin Paulet the gardener, sit for him again and again. The man was paid, and told his daughter that he was scared of the artist, who stared so hard.'],
      ['He painted it five times, simpler each time', 'There are five versions, from the 1890s. The first has five people in it, and a picture frame on the wall. He kept taking things away. In the end there were only two men, a bottle and a cloth. He built them up in patches of colour, like bricks. If you look, the table tilts, and one man is made taller than he should be.'],
    ],
    fits: 'Cézanne had been with the Impressionists, but wanted to make something “solid and durable, like the art of the museums”. He’d gone home to Provence, and hardly anybody saw his work until he was 56. He died in 1906. A big show the next year amazed Picasso and Matisse, and a few months later Cubism was on its way. “He was the father of us all,” Picasso is supposed to have said.',
    look: ['The bottle in the middle, dividing the picture.', 'The table and the figures lean a little.'],
    know: ['There are five versions. One was sold to the royal family of Qatar in about 2011, for more than $250 million.'],
  },
  'flaming-june': {
    text: 'A woman sleeps in the heat in a see-through orange dress. Leighton painted it in the last year of his life. It went out of fashion so completely that it was sold cheaply in the 1960s.',
    stories: [
      ['A woman asleep in the heat', 'A woman is curled up on a marble bench beside the sea, in a thin orange dress. She’s folded into a circle. The pose came to Leighton when he saw a model of his who was tired. He made a small one in it first, as a carving on a bath in another picture. In her sleep she’s close to the pink oleander, which is poisonous.'],
      ['It is lost behind a chimney', 'It was shown in 1895, when he was the president of the Royal Academy and dying of heart disease. People loved it. Then Victorian art went right out of fashion. In 1962 a builder found it boxed in over a chimney in a house in Battersea. A teenager who loved such things, Andrew Lloyd Webber, asked his grandmother for £50 to buy it. She said that she wouldn’t have Victorian junk in her flat.'],
    ],
    fits: 'Luis Ferré, who was starting a museum in Ponce, in Puerto Rico, and later became the island’s governor, bought it for about £2,000. She’s called the Mona Lisa of the Southern Hemisphere there, although the island isn’t in it. Leighton was made a lord on 24 January 1896, the first painter ever to be one. He died the next day.',
    look: ['The oleander by her arm. It’s poisonous, so sleep and death are close.', 'The strip of blazing sea behind her.'],
  },
  'hylas-and-the-nymphs': {
    text: 'A young man in a blue tunic leans over a lily pond to fill his jug, and seven pale water nymphs rise out of the water to pull him in.',
    stories: [
      ['The Greek myth', 'Hylas was the companion of the hero Heracles, and sailed with Jason and the Argonauts. When they stopped on the way, he went to fetch water from a spring. The nymphs who lived there fell in love with him and pulled him under. Heracles searched and shouted for him, but he was never seen again.'],
      ['Taken down for a week', 'John William Waterhouse painted it in 1896, and it hangs in Manchester Art Gallery. In 2018 the gallery took it down for a week, as part of an artist’s work about how women are shown in art. Many people were angry, and it was soon put back.'],
    ],
    fits: 'Waterhouse painted myths and poems, with beautiful, dangerous women, in a style that followed the Pre-Raphaelites. The nymphs all look alike, as if painted from one model. He also painted The Lady of Shalott.',
    look: ['The jug Hylas was filling.', 'The yellow water lilies around the nymphs.'],
  },
  'the-sleeping-gypsy': {
    text: 'A woman with a mandolin has fallen asleep in the desert, and a lion comes to sniff at her. Rousseau said that, by an effect of moonlight, it doesn’t eat her.',
    stories: [
      ['A lion finds a sleeping woman', 'A woman lies in the sand with her mandolin and a jar of water. A lion has come up and is smelling her shoulder. She doesn’t wake up. “There is a moonlight effect, very poetic,” wrote Rousseau. The lion’s tail sticks out, and its mane has been combed. It’s as quiet as a dream.'],
      ['His home town doesn’t want it', 'Rousseau painted it in 1897, and wrote to the mayor of Laval, where he was born, offering it for a low price. The mayor turned it down. It disappeared, and turned up in 1924 at the shop of a man who sold charcoal, or a plumber’s, depending on who tells it. Picasso saw it, and some people thought that he’d faked it.'],
    ],
    fits: 'By then Rousseau had been dead for 14 years. The Surrealists had just started, and wanted pictures that looked like dreams, and here was one by a retired toll collector who thought that he was painting quite realistically. He’d never had a lesson. New York’s Museum of Modern Art has had it since 1939, and it has been in cartoons and The Simpsons.',
    look: ['The lion’s tail, sticking straight out.', 'The stripes of her dress, like the strings of the instrument.'],
    know: ['He offered it to his home town, Laval, which said no. A Paris charcoal merchant had it until 1924, when an art critic found it.'],
  },
  'where-do-we-come-from-what-are-we-where-are-we-going': {
    text: 'Gauguin’s biggest painting, made in Tahiti, about the whole of a life. He said that he meant it to be his last, and that he had tried to poison himself after finishing it.',
    stories: [
      ['It shows a life, from right to left', 'A baby lies asleep on the right. In the middle somebody reaches up to pick a fruit, a bit like Eve. On the left an old woman holds her head and waits to die. A white bird by her, with a lizard in its claw, shows how useless words are, he said. Behind them is a blue idol.'],
      ['He said that it would be his last picture', 'It was 1897. Gauguin was ill, in debt, and had just heard that his favourite daughter, Aline, had died at 19. He painted it in a month, on sacking, nearly four metres wide. Then, he said, he went up a mountain and took arsenic, but took too much and was sick. He was fond of a good story, so it may not be true.'],
    ],
    fits: 'Gauguin had been a stockbroker with a wife and five children, and left them to paint. He stayed with van Gogh in France in 1888, but they quarrelled. He went to Tahiti in 1891 to find a paradise. The French had got there before him, and he painted the one that he wanted. He lived with girls of 13 and 14. His strong flat colours led on to Matisse and Picasso. The questions in the title came from his catechism class at school.',
    look: ['Read it from right to left: a baby, a young person picking fruit, and an old woman waiting for death.', 'The blue idol, with its hands raised.'],
  },
  'the-gulf-stream': {
    text: 'A Black sailor lies on the deck of a small boat that has lost its mast, in a rough, blue sea. Sharks circle the boat, a waterspout rises behind, and a ship sails far off.',
    stories: [
      ['Alone in the storm', 'Winslow Homer painted it in 1899. He had often sailed to the Bahamas and Florida, and the Gulf Stream is the current that flows between them. The sailor has lost his mast and his rudder. There are sugar canes on the deck. He looks calm, or worn out, not afraid.'],
      ['He doesn’t say', 'People wrote to Homer asking whether the man would be saved. He replied, half joking, that the sailor would be rescued, and that those who asked could tell the worried ladies that. The Metropolitan Museum of Art in New York bought it in 1906.'],
    ],
    fits: 'Homer was one of the greatest American painters. He lived on the coast of Maine and painted the sea’s power again and again. A painting with a Black man as its hero was very unusual in America in 1899. In 2003 the artist Kerry James Marshall painted his own version.',
    look: ['The sharks circling the boat, with blood in the water.', 'The tiny ship far off on the horizon.'],
  },
  'a-friend-in-need': {
    text: 'Seven dogs play poker round a table late at night. It’s one of a set that Coolidge made to advertise cigars. Critics have never liked it, and nearly everyone else does.',
    stories: [
      ['A bulldog cheats at cards', 'Seven dogs are playing poker under a lamp, with cigars and whisky. The big ones haven’t noticed, but the small bulldog at the front is passing an ace to his friend with his back paw. He has most of the chips. It’s ten past one in the morning.'],
      ['It was made to sell cigars', 'Cassius Marcellus Coolidge had painted signs, run a bank and started a newspaper. He’s said to have invented the seaside boards with a hole that you put your face through. In 1903 a printing firm in Minnesota signed him up to draw pictures for calendars that sold cigars. He made 16 of dogs, and nine were at the card table.'],
    ],
    fits: 'It hung in dens, garages and bars all over America, and became the joke picture of all time. But the group round the table, lit from above, is really like card players by Caravaggio and Cézanne. Coolidge died in 1934, and the newspaper said only that he’d “painted many pictures of dogs”. No museum wanted him. In 2015 the first of the set was sold for over 650,000 dollars.',
    look: ['The bulldog at the front, passing an ace to his friend under the table with his foot.', 'The clock: it’s after one in the morning.'],
    know: ['Two others in the set sold for $590,400 in 2005.'],
  },
  'woman-with-a-hat': {
    text: 'A woman in a huge hat looks at you, but her face is painted in green, mauve, orange and yellow, in rough, quick brush strokes. It’s Henri Matisse’s wife, Amélie.',
    stories: [
      ['The wild beasts', 'Matisse showed it at an exhibition in Paris in 1905, the Salon d’Automne. Crowds laughed at its wild colours. A critic, Louis Vauxcelles, called Matisse and his friends les fauves, the wild beasts. The name stuck, and the style is called Fauvism.'],
      ['The Steins buy it', 'Gertrude Stein, an American writer, and her brother Leo bought it. They became some of the first collectors of Matisse and Picasso, and held gatherings at their Paris apartment for artists and writers. It’s now in the San Francisco Museum of Modern Art.'],
    ],
    fits: 'Matisse thought that colour could show feeling, and didn’t need to match what you see. Fauvism only lasted a few years, but it changed modern art. He later painted Dance and The Red Studio.',
    look: ['The green and mauve shadows on her face.', 'The huge hat, a jumble of bright colours.'],
  },
  'water-lilies': {
    text: 'Monet dug his own pond at Giverny, planted it with lilies, and painted little else for almost 30 years. In this one there’s no bank and no sky, only the surface with the sky reflected in it.',
    stories: [
      ['Monet makes a pond in his garden', 'Monet moved to Giverny, in Normandy, in 1883. When he had the money he bought the land across the road, turned a stream into a pond, and put in lilies from Egypt and South America. The locals were afraid that they’d poison the water. He had a gardener whose job was to row out every morning and wash the leaves.'],
      ['He paints only the water', 'At first he painted the bridge and the banks. Then he came nearer, until there was nothing but water, with the clouds in it. “I am the prisoner of my visual experiences,” he’d say. He slashed or burned a lot of them. His wife and his son Jean died, and cataracts turned everything brown and red.'],
      ['A gift to France after the war', 'The day after the First World War ended he offered France some huge ones as a monument. He went on until he died in 1926, at 86. They opened the next year in two oval rooms in Paris, so that you stand in the middle of the pond.'],
    ],
    fits: 'Monet was one of the first Impressionists, who painted quickly to catch the light, and he went on for longer than any of the others. By the 1920s it seemed old-fashioned, and people hardly came. After the Second World War American painters who had given up painting things, like Jackson Pollock, saw what he’d been doing. There are about 250 of them.',
    look: ['The pale patch in the middle is the sky, and the dark parts are trees, all upside down in the water.', 'The flowers are just a few dabs of thick pink and white.'],
  },
  'portrait-of-adele-bloch-bauer-i': {
    text: 'The wife of a rich Jewish sugar maker in Vienna, almost lost in gold. Klimt used real gold leaf, and took ideas from Byzantine mosaics that he had seen in Ravenna. It took him three years.',
    stories: [
      ['Who Adele was', 'Adele Bloch-Bauer gave parties for the cleverest people in Vienna, was often ill, and smoked like a chimney. Her husband made sugar. He asked Klimt for her portrait in 1903. Klimt made over 100 drawings, and took three years. Only her face, shoulders and hands are painted in the ordinary way. The rest is gold and silver, with eyes, squares and her initials.'],
      ['The Nazis steal it', 'Adele died in 1925. The Nazis came in 1938, and her husband, who was Jewish, escaped with nothing. They called it “the Lady in Gold”, because her name was Jewish. After the war it hung in a palace in Vienna, and Austria said that she’d left it to them.'],
      ['Her niece gets it back', 'Adele’s niece had got away to California, and had a dress shop. At 82 she started a case, with a young lawyer. It went as far as the Supreme Court. In 2006 Austria had to hand it over. Ronald Lauder, whose family makes cosmetics, bought it for his museum in New York for 135 million dollars, the most paid for a painting at that time.'],
    ],
    fits: 'It’s from 1907, the height of Klimt’s Golden Period, just before The Kiss. Vienna was the city of Freud and Mahler, and in a few years it was all gone. He’d been to Ravenna to see the Empress Theodora in mosaic, and made Adele into another. He painted her once more, without the gold.',
    look: ['Eyes all over her dress, like ones from ancient Egypt.', 'Her hands, folded to hide a finger she didn’t like.'],
  },
  'the-kiss': {
    text: 'A couple wrapped in one golden cloak, on the edge of a flowery meadow. It comes from Klimt’s “Golden Period”. His father had been a gold engraver. Austria bought it before it was finished.',
    stories: [
      ['A couple in a golden cloak', 'A man bends down and holds a woman’s face. She has her eyes closed. You can’t tell where one cloak stops and the other starts, only that his has blocks and hers has circles. They’re kneeling in flowers, and her feet are at the very edge. There may be a drop. They aren’t thinking about it.'],
      ['He used real gold', 'Klimt’s father was an engraver who worked in gold, and his family had been poor. He used leaves of gold, silver and platinum, like a painter of icons. He wore a long blue robe with nothing under it, and had at least 14 children by different women. The woman may be Emilie Flöge, who designed dresses, and was his friend all his life.'],
    ],
    fits: 'Some years before, Klimt had painted three ceilings for the university, and was told that they were filth. He said that he’d never work for the state again. But in 1908 the state bought this one before it was dry, for five times the usual price. It’s in Vienna and never travels. He died in 1918, in the flu epidemic. It’s the best-known kiss in art, and you’ll find it on a lot of umbrellas.',
    look: ['His side has black and white blocks, and hers has round flowers.', 'Her toes, curled over the edge of a cliff.'],
  },
  dance: {
    text: 'Five red figures dance in a ring on a green hill under a blue sky. That’s all, and there are only three colours. It was made for the staircase of a Russian businessman, Sergei Shchukin.',
    stories: [
      ['Five dancers in a ring', 'The dancers hold hands and stamp round on a hill. Matisse had seen fishermen dance like this on a beach near Spain. He used one blue, one green and one red. The bodies hardly have faces. One dancer is stretching to catch a hand that has slipped away, and it pulls the ring out of shape and keeps it going.'],
      ['The buyer cancels, then changes his mind', 'Sergei Shchukin was a Moscow cloth merchant who owned dozens of pictures by Matisse and Picasso. He wanted two big ones for his stairs. When Paris saw them in 1910 the papers were so rude that he lost his nerve and cancelled. On the train home he changed his mind. He was worried about the naked people, as he’d just taken in some young girls to bring up.'],
    ],
    fits: 'After the Revolution Lenin signed a paper that took his house and all of his pictures. Stalin thought that they were rotten, and they were hidden for years. It’s in St Petersburg now. Five years before, Matisse and his friends had been called “wild beasts” for their colours. While Picasso was cutting things to pieces in Cubism, he made them simpler and happier. In old age, in a wheelchair, he did it with scissors and paper.',
    look: ['The two hands that have come apart, at the front left.', 'How hard the two on the left are pulling.'],
    know: ['People hated it at first. A paler first version is in New York. This one has a partner, Music, and the Soviet government took both after the Revolution.'],
  },
  'the-dream': {
    text: 'A naked woman lies on a red velvet sofa in the middle of a moonlit jungle, full of huge leaves, flowers, lions, birds, monkeys and an elephant. A dark figure plays a flute.',
    stories: [
      ['A sofa in the jungle', 'Henri Rousseau wrote a short poem for it. It says that Yadwigha, asleep on her sofa, dreams that she is taken to the jungle, where she hears a snake charmer play. Rousseau said that the sofa was there for its red colour.'],
      ['He never saw a jungle', 'Rousseau was a customs officer in Paris and taught himself to paint. People said that he’d seen jungles in Mexico, but he never left France. He drew the plants in the hothouses of the Paris botanic gardens, and the animals from the zoo and picture books. He painted this in 1910, and died that year.'],
    ],
    fits: 'People laughed at Rousseau’s simple style for years, but young artists like Picasso admired him. Painting the huge jungle leaf by leaf, he used more than 50 shades of green. It’s in the Museum of Modern Art in New York.',
    look: ['The lions’ round eyes peeping out of the leaves.', 'The snake charmer playing his flute in the shadows.'],
  },
  'death-and-life': {
    text: 'On the left, Death, a skeleton in a dark robe covered with crosses, holds a club and watches. On the right, a heap of sleeping people of all ages, babies, mothers, lovers and an old woman, are wrapped in bright patterns.',
    stories: [
      ['A prize in Rome', 'Gustav Klimt began it in 1910 in Vienna. In 1911 it won first prize at a big international exhibition in Rome. He kept working on it for years. Most of the people are asleep, and don’t see Death. Only one young woman has her eyes open.'],
      ['From gold to grey', 'At first the background was gold, like The Kiss. In about 1915 Klimt painted it over in dark grey and blue, perhaps because his style was changing, or because the First World War had begun. His mother died that year too.'],
    ],
    fits: 'Klimt was the leading painter in Vienna around 1900. He is famous for gold, and for decorative patterns around his figures. He died in 1918 of a stroke and the flu. It’s in the Leopold Museum in Vienna.',
    look: ['The crosses on Death’s robe.', 'The one young woman with her eyes open.'],
  },
  'the-red-studio': {
    text: 'Henri Matisse’s studio, with everything flooded in a deep red: the walls, the floor and the furniture. His paintings, sculptures and a vase are drawn in colour, and the furniture is just thin outlines.',
    stories: [
      ['Painted over in red', 'Matisse painted his new studio at Issy-les-Moulineaux, near Paris, in 1911. At first the walls were blue-grey, as they really were. Then he covered almost everything with red, leaving the furniture as lines where the paint underneath shows through.'],
      ['Nobody wanted it', 'Matisse painted it for Sergei Shchukin, a Russian collector, who didn’t want it. For years it was in Matisse’s studio. Then it hung in a London nightclub, the Gargoyle Club, in the 1920s and 1930s. The Museum of Modern Art in New York bought it in 1949.'],
    ],
    fits: 'Many of Matisse’s own paintings and sculptures are in it, and the real ones have been found and shown together. Its flat red changed how painters thought about colour. The American painter Mark Rothko said he looked at it for hours.',
    look: ['The clock on the left, which has no hands.', 'The small paintings by Matisse leaning against the wall.'],
  },
  'the-large-blue-horses': {
    text: 'Three bright blue horses huddle together, their bodies curving in front of red and yellow hills. Their heads are bent, as if they were one animal.',
    stories: [
      ['Why blue?', 'Franz Marc painted it in Germany, in 1911. He gave colours meanings. Blue, to him, was strong and spiritual, yellow gentle and happy, and red violent and heavy. He painted animals because he thought that they were purer than people.'],
      ['The Blue Rider', 'In 1911 Marc and Wassily Kandinsky founded a group of painters called the Blue Rider. They showed this painting at their first exhibition, in Munich. Marc was killed by a shell at Verdun in 1916, in the First World War. He was 36.'],
    ],
    fits: 'The Blue Rider painters were Expressionists. They used bold colours to show feelings and ideas rather than what things look like. The Nazis later called Marc’s work degenerate. This is in the Walker Art Center in Minneapolis, in the United States.',
    look: ['The red and yellow hills that echo the horses’ curves.', 'The horse heads bending down together.'],
  },
  'composition-vii': {
    text: 'A storm of colour, lines and shapes, with no objects you can name. Wassily Kandinsky thought it the most complicated picture he ever painted.',
    stories: [
      ['Painted in four days', 'Kandinsky, a Russian painter living in Munich, made more than 30 drawings, watercolours and oil sketches for it. Then, in November 1913, he painted the final picture in about four days. It’s two metres high and three metres wide.'],
      ['Stories hidden in it', 'It looks abstract, but it grew out of Bible stories: the Flood, the Garden of Eden, the Resurrection and the Last Judgement. In his earlier pictures you can still see horses, boats and people. Here they have melted away.'],
    ],
    fits: 'Kandinsky was one of the first to paint pictures of nothing you can recognise. He loved music, and named his works like pieces of music: Compositions, Improvisations and Impressions. He thought that colours could be heard, like notes. It’s in the Tretyakov Gallery in Moscow.',
    look: ['The dark swirl near the middle, where many lines meet.', 'The black lines that cross over patches of colour.'],
  },
  'black-square': {
    text: 'A black square on white. Malevich wanted to free art from having to show things, and called it the “zero of form”. He first hung it high in the corner of a room, where Russian homes keep a holy icon.',
    stories: [
      ['A picture of nothing', 'Malevich showed it in Petrograd in December 1915, at a show called 0,10. He put it up high across a corner, where Russians hang their holy pictures. He said that he’d made the “face of the new art”. It wasn’t a picture of anything. He called this Suprematism, because pure feeling was supreme.'],
      ['There are two pictures under it', 'It was done in a hurry, on top of two other pictures, and the paint cracked. You can see colours through it. In 2015 X-rays also found some writing, which seems to go back to an old French joke about a black rectangle. None of its sides is quite straight or the same as another.'],
    ],
    fits: 'Russia was in the middle of a war, with a revolution two years off, and many young artists wanted to start again from nothing. For a few years they ran the art schools. Then Stalin wanted pictures of happy workers, and it was locked away until the 1980s. When he died in 1935 it hung over his bed, and there was one on the front of the train that carried him. Every plain canvas in a modern museum goes back to it.',
    look: ['It isn’t quite a square, and it isn’t all black. The paint has cracked, and older colours show through.'],
  },
  'death-and-the-maiden': {
    text: 'A man in a dark robe and a woman with red hair cling to each other on a crumpled white sheet, in a bare, rocky landscape. He is the artist, Egon Schiele, and she is Wally Neuzil, his girlfriend.',
    stories: [
      ['A painting about a break-up', 'Schiele painted it in 1915, in Vienna. For four years he had lived with Wally Neuzil, who was also his model. That year he decided to marry Edith Harms, a more respectable young woman, and suggested that he and Wally could still go on holiday together each year. Wally left him.'],
      ['What happened to them', 'Wally trained as a nurse, and died of scarlet fever in 1917, in the First World War. Schiele was called up to the army soon after his wedding. In 1918 Edith died of the Spanish flu, and Schiele died of it three days later. He was 28.'],
    ],
    fits: 'Schiele was a pupil and friend of Gustav Klimt. His art is harsh and twisted, with thin, bony bodies and sharp lines, and it shocked people. He was even jailed for a few weeks in 1912. It’s in the Belvedere in Vienna.',
    look: ['Her thin arms holding on round his back.', 'The crumpled white sheet under them, like a shroud.'],
  },
  gassed: {
    text: 'A line of soldiers blinded by mustard gas is led to a dressing station, each with a hand on the shoulder of the man in front. Sargent had seen it for himself, near Arras in 1918. It’s over six metres wide.',
    stories: [
      ['Soldiers blinded by gas', 'It was August 1918. Sargent, who was 62, had been sent to France by the British government to paint something big about the British and the Americans working together. He couldn’t find it. One evening, near Arras, he came across hundreds of men who’d been caught by mustard gas. An orderly led them in a line, each holding on to the one in front.'],
      ['What’s happening in the picture', 'There’s a duckboard, and they’ve been told to lift their feet. One man lifts his far too high. More lie on the ground with bandaged eyes. Another line is coming, with the Sun going down behind it. Between their legs you can see other soldiers in bright shirts playing football.'],
    ],
    fits: 'Mustard gas burned the skin and the lungs, and blinded people for days or weeks. Most got their sight back. Sargent had made his name painting the rich in silk. This was picture of the year at the Royal Academy in 1919. Virginia Woolf thought that it was too much, and tried too hard to make you feel. It’s over six metres wide, and fills a wall at the Imperial War Museum.',
    look: ['The man lifting his leg too high for a step he can’t see.', 'Behind them, others are playing football.'],
    know: ['It echoes a painting by Bruegel of the blind leading the blind. Most of the men hurt by gas got their sight back.'],
  },
  'american-gothic': {
    text: 'A stern farmer with a pitchfork and a woman in front of a small white house in Iowa. Wood saw the house first, and imagined the sort of people who would live there. She was meant to be his daughter, not his wife.',
    stories: [
      ['He saw the house first', 'In August 1930 Grant Wood saw a little white farmhouse in Eldon, Iowa. It had one grand, pointed window upstairs, as if it wanted to be a cathedral. He drew it on an envelope, and imagined “the kind of people I fancied should live in that house”. It has a style called Carpenter Gothic, which is where the title comes from.'],
      ['The models were his sister and his dentist', 'Wood dressed up his sister, Nan, who was 30, and his dentist, Dr McKeeby, who was 62. They never stood there together, or in front of the house. He copied the apron out of a mail-order catalogue. They’re supposed to be a farmer and his daughter. Nan was cross that everyone took her for the wife of a man twice her age.'],
      ['People in Iowa are offended', 'It won 300 dollars in Chicago, and got into the papers. Farmers’ wives in Iowa thought that he was making fun of them, and one said that she’d bite his ear off. He said that he wasn’t.'],
    ],
    fits: 'Soon came the worst of the Depression, and people began to see them as the tough, honest Americans who’d get through it. Wood had studied in Europe, and liked Jan van Eyck’s sharp detail. While others went abstract, he and his friends painted the Midwest. After the Mona Lisa it’s probably the picture that’s been made fun of most often, from the Muppets to presidents.',
    look: ['The shape of the pitchfork is repeated in his overalls and his shirt.', 'The pointed, church-like window, a style called Carpenter Gothic, which gave it its name.'],
  },
  'composition-with-red-blue-and-yellow': {
    text: 'Black lines, white space and three blocks of colour. Mondrian wanted to boil the world down to straight lines and the simplest colours, to show a balance that he thought lay under everything.',
    stories: [
      ['Only straight lines and three colours', 'Mondrian used black, white, grey and three colours, and lines that go up or across. He never had a diagonal, and fell out with a friend, Theo van Doesburg, partly because of one. He moved the lines about for weeks until it felt right. The big red square nearly fills the picture, and a small blue one in the far corner is enough to balance it.'],
      ['Who Mondrian was', 'Mondrian had begun with Dutch windmills and trees, and the trees had got simpler and simpler. In Paris he lived in one room, white, with coloured squares pinned to the walls, and a fake tulip with its leaf painted white, because he didn’t like green. But he loved jazz, and danced the Charleston, rather stiffly.'],
    ],
    fits: 'It’s from 1930. After the First World War he believed that if art could find perfect balance, life might follow. The Nazis called his work degenerate, and he went to London and then to New York, where the lines started to dance too, in Broadway Boogie Woogie. He died in 1944. You can see him in chairs, in blocks of flats, in Yves Saint Laurent’s dresses and on shampoo bottles.',
    look: ['The big red square is balanced by a small blue one, right across the picture.', 'The black lines aren’t all the same thickness.'],
    know: ['He began by painting trees and windmills. Yves Saint Laurent turned pictures like this one into dresses in 1965.'],
  },
};
