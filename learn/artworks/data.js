// The Famous Artworks learning page: what to say about each picture in the quiz (quizzes/artworks/data.js), by id.
//
//   text   what it shows and how it came about, in our own words
//   look   things to look for in it
//   know   a fact or two worth knowing
//
// The artist, date, materials and place come from the quiz's list. After a change: npm run check-learn

export const ARTWORKS = {
  'the-bayeux-tapestry': {
    text: 'The story of the Norman Conquest, sewn on a strip of linen almost 70 metres long. It runs like a comic, from King Edward sending Harold abroad to the English running away at Hastings. It’s really embroidery, not a tapestry.',
    look: ['This is one small part of it. Bishop Odo, his name above him, waves a club and urges the Normans on.', 'Further along, a man has an arrow in his eye, under the words “Harold the King is killed”.', 'Earlier on, people point up at Halley’s Comet.'],
    know: ['It was probably made for Odo, who was William the Conqueror’s half-brother and keeps turning up in it.'],
  },
  'the-arnolfini-portrait': {
    text: 'A rich Italian merchant and his wife at home in Bruges, painted in amazing detail. Nobody is sure what is going on: a wedding, a contract, or a memorial to a wife who had died.',
    look: ['The round mirror on the back wall, which shows the whole room from behind, and two more people in the doorway.', 'The words above it: “Jan van Eyck was here, 1434”.'],
    know: ['She probably isn’t expecting. She’s holding up a very full, very expensive dress.'],
  },
  primavera: {
    text: 'Nine figures from Roman myth in an orange grove, with Venus in the middle. The title means “spring”. It was made for the Medici family, and there are hundreds of plants in it, painted well enough to name.',
    look: ['On the right, the blue-green wind god Zephyr grabs a nymph, who turns into Flora, in the flowery dress.', 'The Three Graces dancing in see-through robes.'],
    know: ['People have argued for centuries about what it means.'],
  },
  'the-birth-of-venus': {
    text: 'The goddess of love, born from the sea and fully grown, is blown ashore on a giant shell. It was one of the first big paintings of a naked goddess since ancient Rome.',
    look: ['Her neck is too long and her shoulder slopes too much. He cared more about grace than anatomy.', 'A nymph on the right, ready with a cloak covered in flowers.'],
    know: ['It was hardly known for centuries, until the Victorians rediscovered Botticelli.'],
  },
  'the-last-supper': {
    text: 'The moment after Jesus tells his disciples that one of them will betray him. Leonardo painted it on the wall of a monks’ dining room, with an experimental method that started to flake off within a few years.',
    look: ['Judas, fourth from the left as you see it, leaning back into the shadow and holding a small bag.', 'All the lines of the room meet at Jesus’s head.'],
    know: ['A doorway was cut through the bottom, taking away Jesus’s feet. In 1943 bombs destroyed much of the building, but the wall stood.'],
  },
  'vitruvian-man': {
    text: 'A drawing of a man in two positions at once, fitting inside a circle and a square. Leonardo was testing the ideas of Vitruvius, a Roman architect, who said that a well-built temple should have the proportions of a body.',
    look: ['The writing is backwards. Leonardo was left-handed, and often wrote in mirror writing.', 'The centre of the circle is the navel, and the centre of the square is lower down.'],
    know: ['It’s on Italy’s one-euro coin. It’s rarely shown, because light would fade it.'],
  },
  'lady-with-an-ermine': {
    text: 'Cecilia Gallerani, who was about 16 and the mistress of the Duke of Milan, Leonardo’s employer. She turns as if someone has just come into the room, which was a new way to paint a portrait.',
    look: ['The ermine was the duke’s badge, and its Greek name, galê, plays on hers.', 'Her hand is as tense as the animal is.'],
    know: ['It’s one of only four portraits of women by Leonardo. The Nazis stole it from Poland, and it was found in Bavaria in 1945.'],
  },
  'the-garden-of-earthly-delights': {
    text: 'Three panels, packed with tiny figures. On the left is the Garden of Eden, in the middle a crowd of naked people with giant fruit and birds, and on the right is Hell. It may be a warning, or a dream of paradise.',
    look: ['In Hell, a man whose body is a broken egg on tree trunks, and a pair of ears with a knife.', 'Musical instruments used for torture.'],
    know: ['When the side panels are closed they show the world being created, in grey. Philip II of Spain bought it.'],
  },
  'salvator-mundi': {
    text: 'Christ as “saviour of the world”, giving a blessing with one hand and holding a glass ball in the other. It was sold for under £50 in 1958 as a copy. After it was cleaned, some experts said it was by Leonardo himself.',
    look: ['The crystal ball doesn’t bend the cloth behind it, as a real one would.', 'The hand giving the blessing is in better condition than the face.'],
    know: ['In 2017 it became the most expensive painting ever sold at auction, for $450 million. It hasn’t been seen in public since.'],
  },
  'young-hare': {
    text: 'A hare in watercolour, with every hair and whisker in place. Dürer made it as a study, and it has been copied ever since.',
    look: ['The reflection of a window in its eye.', 'The date and his famous monogram, a D inside an A.'],
    know: ['Nobody knows if he drew it from a live hare or a dead one, or some of each.'],
  },
  'mona-lisa': {
    text: 'Probably Lisa Gherardini, the wife of a Florentine silk merchant. Leonardo never handed it over. He kept working on it for years, and took it with him to France, where the king bought it.',
    look: ['The corners of her mouth and eyes are blurred, which is why her smile seems to come and go.', 'The landscape on the left is lower than on the right.'],
    know: ['It was stolen in 1911 by a man who had worked at the Louvre, and was missing for two years. That made it the most famous painting in the world.', 'It’s smaller than people expect, at 77 by 53 centimetres.'],
  },
  'the-tempest': {
    text: 'A nearly naked woman feeds a baby, a young man looks on, and lightning flashes over a town. No one has ever worked out what the story is. It was one of the first paintings where the landscape matters as much as the people.',
    look: ['The storm light on the buildings.', 'X-rays show that there was once a second woman where the man is.'],
    know: ['Giorgione died young, probably of plague, and only a handful of paintings are certainly his.'],
  },
  'the-school-of-athens': {
    text: 'The great thinkers of ancient Greece, all together in a huge hall that never existed. Raphael was in his twenties when he painted it on a wall of the Pope’s rooms.',
    look: ['In the middle, Plato points up to the world of ideas, and Aristotle holds his hand out over the real one.', 'Raphael put himself in, on the far right, looking at us.'],
    know: ['Plato has the face of Leonardo, and gloomy Heraclitus, at the front, is thought to be Michelangelo, who was painting the Sistine Chapel nearby.'],
  },
  'the-creation-of-adam': {
    text: 'God reaches out to give life to the first man, and their fingers almost touch. It’s one of nine scenes from the Book of Genesis down the middle of the Sistine Chapel ceiling.',
    look: ['The tiny gap between the fingers.', 'The cloak round God is shaped a lot like a human brain. That may or may not be on purpose.'],
    know: ['The ceiling took four years. Michelangelo painted it standing up, not lying down, and complained about his neck.'],
  },
  'the-sistine-madonna': {
    text: 'Mary walks towards us on the clouds with the baby Jesus, between two saints, as green curtains open. It was made for a church in Piacenza, and Pope Julius II paid for it.',
    look: ['The two bored little angels at the bottom, who are now more famous than the rest of it.', 'The clouds behind are full of faint angels’ faces.'],
    know: ['Soviet soldiers took it to Moscow after the Second World War. It went back to Dresden in 1955.'],
  },
  'the-ugly-duchess': {
    text: 'An old woman in a dress and horned headdress that were long out of fashion. She holds a rosebud, as if she hopes to be courted. It’s probably a joke about vanity.',
    look: ['The rosebud hasn’t opened, and isn’t likely to.', 'She was one of a pair, with an old man who holds up his hand to say no.'],
    know: ['John Tenniel is thought to have used her for the Duchess in Alice’s Adventures in Wonderland.'],
  },
  'the-rhinoceros': {
    text: 'Dürer never saw a rhino. One had been sent from India to Lisbon, and he drew this from a letter and a rough sketch. It looks as if it’s wearing armour, but for more than 200 years people in Europe thought this was right.',
    look: ['The small extra horn on its back, which isn’t real.', 'The scales on its legs.'],
    know: ['The real one drowned in a shipwreck on its way to the Pope.'],
  },
  'bacchus-and-ariadne': {
    text: 'Theseus has left Ariadne on the island of Naxos, and his ship is sailing off. Then Bacchus, the god of wine, arrives with his noisy followers. He sees her, falls in love and leaps out of his chariot.',
    look: ['His jump: he’s caught in mid-air.', 'The ring of stars at the top left, a crown he’ll turn into a constellation for her.'],
    know: ['The bright blue sky is ultramarine, made from a stone, lapis lazuli, that came from Afghanistan and cost more than gold.'],
  },
  'the-ambassadors': {
    text: 'Two young Frenchmen at the court of Henry VIII, with globes, instruments and books that show how much they know. Under it all runs a reminder that they’ll die.',
    look: ['The strange smear across the floor. Seen from the side, it’s a skull.', 'A lute with a broken string, and a crucifix half hidden by the curtain.'],
    know: ['Holbein also painted the portrait of Henry VIII that everyone knows.'],
  },
  'venus-of-urbino': {
    text: 'A naked young woman lies on a couch and looks straight at us, while maids search a chest for her clothes. She has the name of a goddess but is clearly in a real house in Venice.',
    look: ['The little dog asleep at her feet, a sign of faithfulness.', 'The roses in her hand.'],
    know: ['Manet copied her pose for Olympia. Mark Twain called this “the foulest, the vilest, the obscenest picture the world possesses”.'],
  },
  'the-last-judgement': {
    text: 'The end of the world, on the wall behind the altar of the Sistine Chapel. Christ raises an arm, the saved float up on the left and the damned are dragged down on the right. There are more than 300 figures.',
    look: ['St Bartholomew, below Christ, holding his own flayed skin. The face on it is Michelangelo’s.', 'Charon beating people out of his boat with an oar.'],
    know: ['A church official complained about all the nudity, so he was painted into Hell with donkey’s ears. After Michelangelo died, another artist added loincloths.'],
  },
  'landscape-with-the-fall-of-icarus': {
    text: 'Icarus flew too near the Sun, and his wings melted. Here he has just fallen into the sea, and nobody notices. A man ploughs, a shepherd looks the other way, and a ship sails on.',
    look: ['His legs, kicking in the water near the ship at the bottom right.'],
    know: ['W. H. Auden wrote a poem about it, “Musée des Beaux Arts”. This is probably a good early copy of a lost painting by Bruegel.'],
  },
  'the-triumph-of-death': {
    text: 'An army of skeletons sweeps across a burned land, killing everyone: a king, a cardinal, lovers, card players. Nobody can fight them off, rich or poor.',
    look: ['The couple making music at the bottom right, who haven’t noticed the skeleton playing along behind them.', 'A cart full of skulls.'],
    know: ['Plague and war were part of life when it was painted.'],
  },
  'the-tower-of-babel': {
    text: 'In the Bible, people try to build a tower up to heaven, and God stops them by making them all speak different languages. Bruegel sets it by a busy port like Antwerp, and makes it look like the Colosseum, which he had seen in Rome.',
    look: ['The tower leans, and parts of it are falling down while others are still going up.', 'King Nimrod visiting at the bottom left, as stonecutters kneel.'],
    know: ['He painted at least two more. A smaller one is in Rotterdam.'],
  },
  'the-wedding-at-cana': {
    text: 'Jesus’s first miracle, turning water into wine, as a huge Venetian feast with about 130 people. It was painted for the dining room of a monastery in Venice.',
    look: ['Jesus is in the middle, quite still, while hardly anyone looks at him.', 'The musicians in front are said to be Venetian painters, with Veronese himself in white.'],
    know: ['It’s the biggest painting in the Louvre, nearly ten metres wide, and hangs across the room from the Mona Lisa. Napoleon’s soldiers cut it up to carry it off.'],
  },
  'the-hunters-in-the-snow': {
    text: 'Hunters and their tired dogs trudge home over a hill with only one fox to show for it. Below, a whole valley of people skate and play on the ice.',
    look: ['The bird gliding over the valley, which leads your eye into the distance.', 'The sharp mountains, which he had seen in the Alps. There are none in the Low Countries.'],
    know: ['It was one of a set about the seasons. Five of them are left.'],
  },
  'the-peasant-wedding': {
    text: 'A wedding feast in a barn, with bowls of porridge or soup carried in on a door. Bruegel is said to have dressed up as a peasant to get into parties like this one.',
    look: ['The bride sits in front of a green cloth with a paper crown over her. It isn’t clear which one is the groom.', 'The man in red carrying the tray seems to have three feet.'],
    know: ['His sons, Pieter the Younger and Jan, were famous painters too.'],
  },
  vertumnus: {
    text: 'A portrait of the Holy Roman Emperor Rudolf II made completely of fruit, flowers and vegetables. He’s shown as the Roman god of the changing seasons. Luckily he liked it.',
    look: ['A pear for a nose, apples and peaches for cheeks, and pea pods for eyelids.', 'The ear of corn, a new plant from America.'],
    know: ['The Swedish army carried it off from Prague in 1648. Arcimboldo was rediscovered by the Surrealists.'],
  },
  medusa: {
    text: 'The monster with snakes for hair, whose look turned people to stone, at the moment her head is cut off. It’s painted on a real shield, for a Medici duke.',
    look: ['She isn’t looking at us, but down, perhaps at her own reflection.', 'The snakes are ordinary water snakes, painted from life.'],
    know: ['The face is thought to be Caravaggio’s own.'],
  },
  'the-calling-of-st-matthew': {
    text: 'Jesus comes into a dark room where a tax collector is counting money, and points: follow me. Everyone is in the clothes of Caravaggio’s own time, as if it were happening down the road.',
    look: ['The beam of light, which follows Jesus’s hand.', 'The hand itself, copied from Adam’s in Michelangelo’s ceiling.'],
    know: ['People still argue about which man is Matthew: the bearded one, or the young one with his head down.'],
  },
  'the-supper-at-emmaus': {
    text: 'After he has risen from the dead, Jesus eats with two disciples who haven’t recognised him. As he blesses the bread, they suddenly do. One is about to jump out of his chair and the other throws his arms wide.',
    look: ['The basket of fruit, balanced right on the edge of the table.', 'The innkeeper, who has no idea what’s happening.'],
    know: ['Caravaggio killed a man in 1606, and spent the last four years of his life on the run.'],
  },
  'judith-slaying-holofernes': {
    text: 'In the Bible, Judith saves her city by getting an enemy general drunk and cutting off his head. Artemisia Gentileschi shows it as hard, bloody work for two strong women.',
    look: ['The maid holding him down. In most versions she only waits with a bag.', 'Judith leaning back to keep the blood off her dress.'],
    know: ['Artemisia had been raped by another painter as a teenager, and was tortured with cords on her fingers at the trial to test her story. She became one of the most successful painters of her day.'],
  },
  'the-laughing-cavalier': {
    text: 'A cheerful 26-year-old Dutchman in very expensive clothes. He isn’t laughing, and there’s nothing to say he was a cavalier. The Victorians gave him the name.',
    look: ['The sleeve, embroidered with bees, arrows, flames and lovers’ knots, all signs of love.', 'His eyes seem to follow you.'],
    know: ['Nobody knows who he was. Two rich bidders drove his price up six times over in 1865.'],
  },
  'the-anatomy-lesson-of-dr-nicolaes-tulp': {
    text: 'A public lesson in Amsterdam, with a dead criminal on the table. The men had each paid to be in it. Rembrandt, who was 25, made it a scene instead of a row of faces, and it made his name.',
    look: ['Dr Tulp holds up the muscles of the arm with tweezers, and shows with his other hand what they do.', 'Several of the men are looking at the book, not the body.'],
    know: ['The dead man was Aris Kindt, hanged that day for stealing a coat.'],
  },
  'the-storm-on-the-sea-of-galilee': {
    text: 'Jesus has been asleep in the boat, and the terrified disciples wake him so that he can calm the storm. It was Rembrandt’s only painting of the sea.',
    look: ['There are 14 people in the boat, not 13. The extra one, holding a rope and looking at us, is Rembrandt.', 'One man being sick over the side.'],
    know: ['Two thieves dressed as policemen took it in 1990, with 12 other works. None has been found, and the empty frames still hang in the museum.'],
  },
  'the-night-watch': {
    text: 'A company of Amsterdam’s part-time guards sets off, led by Captain Frans Banninck Cocq in black. Group portraits usually showed people in rows. Rembrandt made it all movement, light and noise.',
    look: ['A girl in gold with a dead chicken hanging from her belt, the company’s mascot.', 'The captain’s hand casts a shadow on his lieutenant’s coat.'],
    know: ['It isn’t night. The varnish had gone dark. It was cut down on all four sides in 1715 to fit a wall.'],
  },
  'the-rokeby-venus': {
    text: 'Venus lies with her back to us and looks into a mirror held up by her son, Cupid. Nudes were very rare in Spain, where the Church frowned on them.',
    look: ['Her blurred face in the mirror. At that angle she would be looking at us, not at herself.'],
    know: ['A suffragette, Mary Richardson, slashed it with a meat chopper in 1914, in protest at the arrest of Emmeline Pankhurst. It’s named after Rokeby Park in Yorkshire, where it used to hang.'],
  },
  'portrait-of-innocent-x': {
    text: 'A tough, suspicious Pope of about 75, painted without flattery when Velázquez was visiting Rome. He is supposed to have said that it was “too true”.',
    look: ['How many reds there are: the cape, the cap, the chair, the curtain and his face.', 'The paper in his hand, with Velázquez’s name on it.'],
    know: ['Francis Bacon painted dozens of screaming popes based on it, but said he had avoided seeing the real one.'],
  },
  'the-goldfinch': {
    text: 'A small pet bird, chained to its feeding box, against a bare wall. It’s life-size, and may have been meant to fool people into thinking it was real.',
    look: ['The few quick strokes of yellow that make the wing.', 'The thin chain on its leg.'],
    know: ['Fabritius was killed that same year, at 32, when a gunpowder store blew up in Delft. Donna Tartt’s novel is named after the painting.'],
  },
  'las-meninas': {
    text: 'The five-year-old Spanish princess Margarita with her maids, a dog and a tall canvas that Velázquez himself is painting. The king and queen are in the mirror at the back. So are we standing where they are?',
    look: ['The man on the stairs, in the bright doorway.', 'The red cross on Velázquez’s chest, which was added after he was made a knight, three years later.'],
    know: ['The title means “the maids of honour”. Picasso painted 58 versions of it in 1957.'],
  },
  'the-milkmaid': {
    text: 'A kitchen maid pours milk, slowly and carefully, by a window. There’s nothing grand about her, but Vermeer gives her as much attention as a queen.',
    look: ['The dots of light on the bread.', 'A broken pane in the window, and nail holes in the wall.'],
    know: ['She is probably making bread pudding out of stale bread.'],
  },
  'view-of-delft': {
    text: 'Vermeer’s home town across the water, early in the morning, after rain. It was very unusual then to paint a town for its own sake.',
    look: ['The sunlit tower of the New Church, while the front is in shadow.', 'The patch of yellow on the right that Marcel Proust made famous in his novel.'],
    know: ['Only about 35 paintings by Vermeer are known, and just two of them are outdoors.'],
  },
  'girl-with-a-pearl-earring': {
    text: 'A girl in a blue and yellow turban looks over her shoulder, as if you’ve just called her. It isn’t a portrait of anyone, but a study of a face, which the Dutch called a “tronie”.',
    look: ['The pearl is just two strokes of white, with no hook. It’s so big that it may be glass or tin.', 'The wet spots of light on her lips and eyes.'],
    know: ['It was bought for just over two guilders in 1881. Tracy Chevalier’s novel, and the film with Scarlett Johansson, made up a story for her.'],
  },
  'the-art-of-painting': {
    text: 'An artist, seen from behind, paints a girl dressed as Clio, the Muse of history. It may be what Vermeer thought about his own job. He kept it, even when he was in debt.',
    look: ['The heavy curtain on the left, pulled back as if to let us in.', 'The map of the Netherlands, with every crease.'],
    know: ['Hitler bought it in 1940, and it was found in a salt mine at the end of the war.'],
  },
  'the-lacemaker': {
    text: 'A young woman bends over her pins and bobbins, completely absorbed. It’s Vermeer’s smallest painting, only 24 by 21 centimetres.',
    look: ['The red and white threads spilling out of the cushion in front are a blur, like something out of focus in a photo.', 'The one thread that’s sharp is the one she’s working on.'],
    know: ['Van Gogh loved its colours. Salvador Dalí was obsessed with it, and painted it as rhino horns.'],
  },
  'mr-and-mrs-andrews': {
    text: 'A young couple on their land in Suffolk, not long after their wedding. Half portrait and half landscape, it shows off their fields, their clothes and how pleased they are with both.',
    look: ['The gap in her lap, which was never finished. Perhaps a dead pheasant or a baby was meant to go there.', 'The neat rows of corn, the latest thing in farming.'],
    know: ['Gainsborough preferred painting landscapes, but portraits paid. The tree is still there.'],
  },
  'gin-lane': {
    text: 'London falling to pieces because of cheap gin. Hogarth made it to support a law against it, along with a happier partner, Beer Street, where everyone is healthy.',
    look: ['The drunken mother letting her baby fall.', 'The only people doing well are the pawnbroker, the distiller and the undertaker.'],
    know: ['It’s set in the slum of St Giles, near where Centre Point stands now. The Gin Act was passed the same year.'],
  },
  whistlejacket: {
    text: 'A racehorse, life-size, rearing up against a plain background. Stubbs knew horses better than anyone. He had spent 18 months cutting up dead ones to draw how they worked.',
    look: ['There’s no rider, no ground and no sky, only two small shadows.', 'The veins under the skin.'],
    know: ['It was painted for the Marquess of Rockingham, later prime minister. The horse is supposed to have tried to attack the picture when he saw it.'],
  },
  'the-swing': {
    text: 'A young woman in pink flies through the air and kicks off a shoe. An older man pushes her from the shadows, while her lover hides in the bushes with a view up her skirt.',
    look: ['The shoe, in mid-air.', 'The statue of Cupid with a finger to his lips.'],
    know: ['Another painter turned the job down as indecent. A version of it is in Disney’s Frozen.'],
  },
  'an-experiment-on-a-bird-in-the-air-pump': {
    text: 'A travelling lecturer is sucking the air out of a glass bowl with a cockatoo inside. If he doesn’t turn the valve, it’ll die. By the light of one candle, each person watches in a different way.',
    look: ['One girl can’t look, and the other can’t look away. The couple on the left only look at each other.', 'The lecturer’s eyes, asking us what he should do.'],
    know: ['Wright came from Derby, at the heart of the Industrial Revolution, and was the first great painter of science.'],
  },
  'the-blue-boy': {
    text: 'A boy in a blue satin suit from more than a century before, as if painted by van Dyck, whom Gainsborough admired. He was probably Gainsborough’s nephew, or the son of a hardware merchant.',
    look: ['How many colours there are in the blue.', 'X-rays show that a dog was painted out, at the bottom.'],
    know: ['Britain was upset when it was sold to an American in 1921 for a record price. It came back to London for a visit in 2022, exactly a hundred years after it left.'],
  },
  'the-nightmare': {
    text: 'A woman lies asleep, or worse, with an ugly little demon sitting on her chest. People thought that bad dreams came from spirits that crushed you in your sleep. It shocked London, and made Fuseli famous.',
    look: ['The horse’s head with blind, glowing eyes, pushing through the curtain.', 'The demon looks straight at us.'],
    know: ['Mary Shelley, whose mother had been in love with Fuseli, seems to have borrowed the pose for a scene in Frankenstein.'],
  },
  'oath-of-the-horatii': {
    text: 'Three brothers swear to fight for Rome, to the death. One of their sisters is engaged to a man on the other side. David painted it for the king of France, but it came to stand for the Revolution, five years later.',
    look: ['The men are all straight lines and the women all curves.', 'Everything leads to the three swords.'],
    know: ['David voted for the king’s execution, and later became Napoleon’s painter.'],
  },
  'the-skating-minister': {
    text: 'The Reverend Robert Walker glides across a frozen loch in Edinburgh, perfectly calm, with his arms folded. He belonged to the oldest skating club in the world.',
    look: ['The scratches in the ice from other skaters.', 'The pink ribbons on his skates.'],
    know: ['It was hardly known until 1949, and is now one of Scotland’s favourite pictures. Some experts think that a Frenchman, Henri-Pierre Danloux, painted it.'],
  },
  'the-death-of-marat': {
    text: 'Jean-Paul Marat, a leader of the French Revolution, lies murdered in his bath. He had a skin disease, and worked there. His friend David made him look like a saint.',
    look: ['The letter in his hand from his killer, Charlotte Corday, asking to see him.', 'The box with David’s message: “To Marat, David”.'],
    know: ['Corday was guillotined four days later. The knife was left in Marat’s chest, but David put it on the floor.'],
  },
  'the-ancient-of-days': {
    text: 'An old man leans out of the Sun and measures the darkness below with a pair of compasses. He’s Urizen, from William Blake’s own mythology, who stands for reason and law. Blake didn’t entirely approve of him.',
    look: ['The light coming from his fingers, as the compasses.', 'His beard and hair, blown sideways by a wind from nowhere.'],
    know: ['Blake said he had seen the vision at the top of his stairs. He was still colouring a copy in the last days of his life.'],
  },
  'the-sleep-of-reason-produces-monsters': {
    text: 'An artist has fallen asleep at his desk, and owls and bats swarm out of the dark behind him. It comes from a set of 80 prints, Los Caprichos, that made fun of the foolish side of Spain.',
    look: ['The title, written on the side of the desk.', 'The wide-eyed lynx on the floor, the only one keeping watch.'],
    know: ['Goya took the prints off sale after a few days, probably afraid of the Inquisition.'],
  },
  'the-naked-maja': {
    text: 'A woman lies back on cushions with her hands behind her head and looks at us, not at all embarrassed. She isn’t meant to be a goddess, which was shocking.',
    look: ['Her head doesn’t quite fit her neck. Some think it was changed to hide who she was.'],
    know: ['There’s a matching one with her clothes on. The Inquisition called Goya in to explain. It was probably painted for the prime minister, Manuel Godoy, to hang in a private room.'],
  },
  'napoleon-crossing-the-alps': {
    text: 'Napoleon on a rearing horse, pointing the way over the mountains into Italy in 1800. In fact he crossed on a mule, a few days after his army, in good weather.',
    look: ['The names cut in the rocks: Bonaparte, with Hannibal and Charlemagne, who crossed before him.', 'The soldiers dragging a cannon behind.'],
    know: ['Napoleon wouldn’t sit for it, so David’s son stood in for him on a ladder. There are five versions.'],
  },
  'the-coronation-of-napoleon': {
    text: 'Napoleon had already crowned himself emperor in Notre-Dame. Here he lifts a crown to put on his wife Josephine, while the Pope sits behind and watches. It’s almost ten metres wide.',
    look: ['Napoleon’s mother, in the centre of the balcony. She wasn’t really there.', 'Josephine was 41, but looks much younger.'],
    know: ['Napoleon walked up and down in front of it for an hour, then took off his hat to David.'],
  },
  'the-third-of-may-1808': {
    text: 'French soldiers shoot people from Madrid who had risen up against Napoleon the day before. Goya painted it six years later, after the French had gone. It was one of the first pictures to show war with no glory in it.',
    look: ['The man in white with his arms up like Christ on the cross. There’s a mark on his hand, too.', 'The soldiers have no faces.'],
    know: ['Manet and Picasso both based paintings on it.'],
  },
  'la-grande-odalisque': {
    text: 'A woman of a Turkish harem, looking back over her shoulder. Ingres had never been to the East. It was ordered by Napoleon’s sister, Caroline Murat, the queen of Naples.',
    look: ['Her back, which is impossibly long. Critics said that she had three extra bones in her spine.', 'The peacock feathers and the pipe.'],
    know: ['In 1989 the Guerrilla Girls put a gorilla mask on her for a poster asking if women have to be naked to get into a museum.'],
  },
  'wanderer-above-the-sea-of-fog': {
    text: 'A man in a green coat stands on a rock and looks out over mountains lost in mist. We see only his back, so we look with him. It has become the picture of the Romantic age.',
    look: ['The lines of the hills on each side meet at his chest.', 'The rocks are real, sketched in hills near Dresden, then put together in the studio.'],
    know: ['It turns up on a great many book covers, Frankenstein among them.'],
  },
  'the-raft-of-the-medusa': {
    text: 'In 1816 a French ship ran aground off Africa because of a useless captain. About 147 people were put on a raft and cut loose. After 13 days, 15 were alive, and some had eaten the dead. Géricault shows them seeing a sail.',
    look: ['The tiny ship on the horizon, at the right.', 'The man at the top, waving a cloth. He’s Black, which was a bold choice for the hero of the picture.'],
    know: ['Géricault talked to survivors, had a model of the raft built, and studied bodies in a morgue. His friend Delacroix posed for one of the figures.'],
  },
  'saturn-devouring-his-son': {
    text: 'The Titan had been told that one of his children would overthrow him, so he ate them. Goya painted it on the wall of his own house near Madrid, when he was old, deaf and sick of the world.',
    look: ['The eyes, wide with horror at what he’s doing.', 'The body is a grown-up’s, not a baby’s.'],
    know: ['It’s one of 14 “Black Paintings”. He never gave them names or, as far as we know, spoke about them.'],
  },
  'the-hay-wain': {
    text: 'A horse-drawn cart stands in the river Stour, on a summer’s day near Constable’s home. Nobody in London would buy it. It won a gold medal in Paris, and changed French painting.',
    look: ['The dog on the bank.', 'The flecks of white on the leaves and water, which people called “Constable’s snow”.'],
    know: ['The house on the left was lived in by Willy Lott, a farmer who hardly ever spent a night away from it. It’s still there, at Flatford in Suffolk.'],
  },
  'liberty-leading-the-people': {
    text: 'A woman who stands for freedom leads a crowd over a barricade with the French flag. It’s about the July Revolution of 1830, which got rid of King Charles X, not the one of 1789.',
    look: ['The towers of Notre-Dame, with a tiny flag on top.', 'People of every class: a man in a top hat, a worker, and a boy with two pistols.'],
    know: ['The boy may have given Victor Hugo the idea for Gavroche in Les Misérables. Coldplay used it for the cover of Viva la Vida.'],
  },
  'the-great-wave': {
    text: 'A huge wave curls over three boats, with Mount Fuji tiny in the distance. It’s a print, so thousands were made, and each cost about as much as a bowl or two of noodles.',
    look: ['The foam, like claws.', 'The rowers, lying flat in the boats and holding on.'],
    know: ['It’s from a set, Thirty-Six Views of Mount Fuji. Hokusai was about 70. When Japan opened up to trade, prints like it amazed Monet and van Gogh.'],
  },
  'the-fighting-temeraire': {
    text: 'An old warship that had fought at Trafalgar is pulled up the Thames by a steam tug, to be broken up. It’s about the end of an age, with a blazing sunset to match.',
    look: ['How pale and ghostly the old ship is, next to the dark, dirty tug.', 'The new moon at the top left.'],
    know: ['Turner called it his “darling”, and wouldn’t sell it. It’s on the £20 note, behind his portrait.'],
  },
  'rain-steam-and-speed': {
    text: 'A train rushes towards us through the rain, over Brunel’s bridge at Maidenhead. Railways were new, and most artists thought them ugly. Turner, who was nearly 70, painted how it felt.',
    look: ['A hare running for its life along the track, now hard to see.', 'A small boat on the river, and a man ploughing, both slow.'],
    know: ['He’s said to have put his head out of a train window in a storm for about ten minutes to see what it was like.'],
  },
  'the-ninth-wave': {
    text: 'After a night of storm, a few people cling to a broken mast as the sun comes up. Sailors said that waves got bigger and bigger until the ninth, the worst of all.',
    look: ['The light shining through the top of the wave.', 'The mast looks a little like a cross.'],
    know: ['Aivazovsky, an Armenian born in Crimea, painted about 6,000 pictures, most of them of the sea, and mostly from memory.'],
  },
  'washington-crossing-the-delaware': {
    text: 'On Christmas night in 1776, George Washington led his army over an icy river to surprise the enemy at Trenton. It was painted in Germany, by a German-American who wanted to cheer up Europe’s own revolutionaries.',
    look: ['The flag, which hadn’t been designed yet.', 'The mix of people in the boat: a Scot, a Black man, farmers and perhaps a woman.'],
    know: ['Standing up like that would probably have tipped the boat over. The first version was destroyed by a British bomb in Bremen, in 1942.'],
  },
  'the-monarch-of-the-glen': {
    text: 'A magnificent stag with misty Highland mountains behind him. The Victorians had fallen in love with Scotland, as Queen Victoria had, and Landseer was her favourite painter.',
    look: ['The twelve points on his antlers. Such a stag is called a “royal”. A real monarch has 16.'],
    know: ['It was meant for the House of Lords, which didn’t pay. It was used to sell whisky, soap and shortbread. Landseer also made the lions in Trafalgar Square.'],
  },
  ophelia: {
    text: 'In Hamlet, Ophelia goes mad, falls into a stream with her flowers, and floats, singing, until she drowns. Millais painted the riverbank outdoors in Surrey, for months, and put her in later.',
    look: ['Every flower means something. The poppy is for death, and the violets round her neck are for faithfulness.', 'The robin in the branches.'],
    know: ['The model, Lizzie Siddal, lay in a bath warmed by lamps. They went out, and she caught a bad cold. Her father sent Millais the doctor’s bill.'],
  },
  'the-gleaners': {
    text: 'Three poor women pick up the stalks left over after the harvest, which they were allowed to keep. Behind them is a rich farmer’s huge crop. Well-off people in Paris found it threatening.',
    look: ['Each woman is at a different stage: reaching, picking up and half straightening her back.', 'The man on the horse, keeping watch.'],
    know: ['Millet came from a farming family himself.'],
  },
  'the-angelus': {
    text: 'A couple stop digging potatoes to say a prayer as the evening bell rings. Millet remembered his grandmother stopping work for it, to pray for the dead.',
    look: ['The church spire on the horizon.', 'The basket of potatoes between them.'],
    know: ['Salvador Dalí was sure they were mourning a child. An X-ray did find a dark box shape under the basket.'],
  },
  'le-dejeuner-sur-lherbe': {
    text: 'A naked woman has a picnic with two men in modern clothes, and looks straight at us. The title means “lunch on the grass”. The official exhibition turned it down, and crowds came to laugh at it in the show for rejected pictures.',
    look: ['The woman bathing behind is much too big for how far away she is.', 'The spilled basket of fruit and bread.'],
    know: ['The poses come from a print after Raphael. It’s often called the start of modern painting.'],
  },
  olympia: {
    text: 'A Paris prostitute, naked but for a ribbon, a bracelet and slippers, stares coolly back. Her maid brings flowers from a customer. When it was shown, guards had to protect it from angry visitors.',
    look: ['The black cat at the end of the bed, with its back arched.', 'Her hand, held firmly in place.'],
    know: ['The pose is from Titian’s Venus of Urbino. The model, Victorine Meurent, was a painter too, and is also in Le Déjeuner sur l’herbe. The maid’s name was Laure.'],
  },
  'whistlers-mother': {
    text: 'Anna Whistler, sitting sideways in her black dress. Her son’s real title was Arrangement in Grey and Black No. 1. He wanted people to see shapes and colours, not a mother.',
    look: ['The framed print on the wall, one of Whistler’s own of the Thames.', 'The curtain, with his butterfly signature near the top.'],
    know: ['One story is that she stood in for a model who didn’t turn up, and was allowed to sit. It travelled America in the Depression, and was on a stamp for Mother’s Day.'],
  },
  'impression-sunrise': {
    text: 'The port of Le Havre, Monet’s home town, in a misty dawn, painted quickly from a window. A critic used the title to make fun of the whole group of painters, and the name stuck: the Impressionists.',
    look: ['The orange sun is exactly as bright as the grey sky. In a black and white photo, it disappears.', 'The cranes and chimneys, just blue smudges.'],
    know: ['It was stolen in 1985, and found in Corsica five years later.'],
  },
  'barge-haulers-on-the-volga': {
    text: 'Eleven exhausted men in rags drag a boat up the river Volga by hand. Repin had seen them on a trip and got to know them. It was a protest, but also shows each man as a person.',
    look: ['The boy in the middle, in lighter clothes, the only one standing up straight.', 'A steamship far off, which could have done the work.'],
    know: ['Kanin, the man at the front, had been a priest.'],
  },
  'the-dance-class': {
    text: 'Ballet dancers wait, stretch and scratch as an old teacher, Jules Perrot, watches one of them try a step. Degas made about 1,500 works of dancers, and liked them best when they weren’t performing.',
    look: ['The girl sitting on the piano, scratching her back.', 'A small dog by the feet of the dancer at the front, and a watering can for keeping the dust down.'],
    know: ['Many dancers at the Paris Opera were poor girls, whose mothers came to keep an eye on them. You can see some at the back.'],
  },
  'woman-with-a-parasol': {
    text: 'Monet’s wife Camille and their son Jean, out for a walk on a windy day. We look up at them from below, against the sky. It was probably painted in a few hours.',
    look: ['Her veil, blown across her face.', 'The green on the parasol, reflected from the grass.'],
    know: ['Camille died four years later, at 32. He painted her on her deathbed too.'],
  },
  'bal-du-moulin-de-la-galette': {
    text: 'A Sunday afternoon at an open-air dance hall in Montmartre, in Paris. Working people dress up, dance, drink and eat the flat cakes, galettes, that gave the place its name. Renoir’s friends posed for it.',
    look: ['The patches of sun coming through the trees. Critics said they looked like stains.'],
    know: ['A smaller version was sold in 1990 for $78 million, to a Japanese businessman who joked about having it burned with him when he died.'],
  },
  labsinthe: {
    text: 'A man and a woman sit side by side in a Paris café, not talking. She has a glass of absinthe, a strong green drink that was blamed for ruining people. When it was shown in London in 1893, some called it disgusting.',
    look: ['The empty space in front of them, and the tables with no legs.', 'Their shadows in the mirror behind.'],
    know: ['They were really actors. Ellen Andrée was an actress, and Marcellin Desboutin an artist. Degas had to say in public that they weren’t alcoholics.'],
  },
  'paris-street-rainy-day': {
    text: 'Smart Parisians with umbrellas on one of the city’s new wide streets. Paris had just been knocked down and rebuilt by Baron Haussmann. It’s as crisp as a photograph.',
    look: ['You can’t see any rain, only wet cobbles.', 'The lamp post, which cuts the picture in half.'],
    know: ['Caillebotte was rich, and bought his Impressionist friends’ work. He left it to France, which wasn’t sure that it wanted it.'],
  },
  'isle-of-the-dead': {
    text: 'A small boat carries a figure in white and a coffin to a rocky island with tall, dark cypress trees. A widow had asked Böcklin for “a picture to dream over”.',
    look: ['The tomb doors cut into the cliffs.', 'How still the water is.'],
    know: ['He painted five versions. Hitler owned one, Rachmaninoff wrote music about it, and copies hung in homes all over Germany.'],
  },
  'luncheon-of-the-boating-party': {
    text: 'Renoir’s friends after lunch on a balcony over the Seine, at the Maison Fournaise restaurant. It still exists. He makes it look easy, but it took him months.',
    look: ['The woman with the little dog is Aline Charigot, who became his wife.', 'The glasses and bottles, made with a few dabs of white.'],
    know: ['The man in the straw hat on the right is Gustave Caillebotte, who was a painter too.'],
  },
  'a-bar-at-the-folies-bergere': {
    text: 'A tired barmaid at a noisy Paris music hall, with a huge mirror behind her. Manet was dying when he painted it, and it was his last big picture. The barmaid, Suzon, really worked there.',
    look: ['The reflection doesn’t match. She should be right in front of the mirror, but her back is off to the right, with a man we can’t see.', 'The green boots of a trapeze artist, at the top left.'],
    know: ['The bottles with a red triangle are Bass, an English beer.'],
  },
  'bathers-at-asnieres': {
    text: 'Workers from the factories rest by the Seine on a hot day. Seurat was 24. He gave ordinary people the size and stillness of figures on an ancient temple. The official exhibition turned it down.',
    look: ['The boy in the red hat, calling through his hands.', 'The dots on the hat, which he added later when he had worked out his new method.'],
    know: ['The island across the river is La Grande Jatte, where his next big picture is set.'],
  },
  'portrait-of-madame-x': {
    text: 'Virginie Gautreau, an American famous in Paris for her looks. Sargent hoped it would make his name. It caused such a scandal that he moved to London.',
    look: ['The strap on her right shoulder. At first it had slipped down, and he repainted it.', 'Her pale skin. She used lavender-coloured powder.'],
    know: ['Her mother begged him to take it down. He kept it for over 30 years, and said it was the best thing he had done.'],
  },
  'the-potato-eaters': {
    text: 'A poor Dutch family eat potatoes and drink coffee by the light of one lamp. Van Gogh wanted to show that they had “tilled the earth themselves with these hands they are putting in the dish”.',
    look: ['The rough, bony hands.', 'How dark it is. He hadn’t been to Paris, or found his bright colours.'],
    know: ['He thought it was his first real picture. A friend, the artist Anthon van Rappard, wrote such a rude letter about it that they fell out.'],
  },
  'a-sunday-on-la-grande-jatte': {
    text: 'Parisians on an island in the Seine, as stiff as toys. Seurat built it out of tiny dots of pure colour, which mix in your eye instead of on the palette. It took him two years.',
    look: ['The monkey on a lead.', 'The little girl in white, in the middle, the only one looking at us.'],
    know: ['The method is called pointillism. Sondheim’s musical Sunday in the Park with George is about it.'],
  },
  'carnation-lily-lily-rose': {
    text: 'Two girls light paper lanterns in an English garden at dusk. Sargent painted it outdoors, and could only work for a few minutes each evening while the light was right. It took him two autumns.',
    look: ['The glow of the lanterns on their faces.', 'When the real flowers died, he had fake ones tied on.'],
    know: ['The title is from a popular song. The girls, Dolly and Polly Barnard, were the daughters of an illustrator friend. It was painted at Broadway, in Worcestershire.'],
  },
  sunflowers: {
    text: 'Fifteen sunflowers in a pot, in almost nothing but yellow. Van Gogh painted them in Arles to decorate a room for his friend Paul Gauguin, who was coming to stay.',
    look: ['Flowers at every stage, from full bloom to dead.', 'The paint is so thick that it stands up like the seeds.'],
    know: ['He made several versions. One sold in 1987 for nearly £25 million, three times the record for any painting. Gauguin’s visit ended with van Gogh cutting off his ear.'],
  },
  'cafe-terrace-at-night': {
    text: 'A café in Arles, lit up yellow under a deep blue sky. Van Gogh painted it on the spot, in the dark. He said that night was “more alive and more richly coloured than the day”.',
    look: ['There’s no black in the night sky.', 'The stars are in the right places for the middle of September 1888.'],
    know: ['It was the first of his pictures with a starry sky. The café is still there, painted yellow to match.'],
  },
  'the-lady-of-shalott': {
    text: 'In Tennyson’s poem, a lady is cursed to see the world only in a mirror, and to weave what she sees. She looks out at Sir Lancelot, and knows that she’ll die. She floats down the river to Camelot, singing.',
    look: ['Three candles, two of them already blown out.', 'The tapestry she wove, trailing in the water.'],
    know: ['Waterhouse painted her three times. It was given to the nation by Henry Tate, the sugar merchant who founded the gallery.'],
  },
  'the-bedroom': {
    text: 'Van Gogh’s own room in the Yellow House in Arles. He wanted the colours to say “rest”. The furniture is simple, and the walls lean in oddly, partly because the room really wasn’t square.',
    look: ['Two of everything: two chairs, two pillows, two portraits. He was hoping for company.', 'There are no shadows.'],
    know: ['There are three versions. The walls were purple, but the red in the paint has faded and left them blue.'],
  },
  'the-starry-night': {
    text: 'The view from his window in an asylum in the south of France, painted from memory in June 1889. The village is partly made up. The sky turns in great swirls round the moon and stars.',
    look: ['The dark cypress tree, which reaches from the ground to the top of the picture.', 'The brightest “star”, low down next to the tree. It is Venus, which he saw before sunrise.'],
    know: ['He thought it was one of his failures. He died a year later, and had sold very few paintings.'],
  },
  irises: {
    text: 'The first thing van Gogh painted in the garden of the asylum at Saint-Rémy, within a week of arriving. He called painting “the lightning conductor for my illness”.',
    look: ['The single white iris among the blue ones.', 'The strong outlines, which he took from Japanese prints.'],
    know: ['It was sold for $54 million in 1987, the most ever paid for a painting at the time.'],
  },
  'almond-blossoms': {
    text: 'White blossom against a blue sky, painted for his newborn nephew. The baby was named after him, Vincent Willem. Almond trees flower early, so they stood for new life.',
    look: ['We look up into the branches, with no ground and no trunk, as in a Japanese print.'],
    know: ['That nephew grew up to found the Van Gogh Museum, where it hangs. The flowers were once pinker.'],
  },
  'wheatfield-with-crows': {
    text: 'A stormy sky, a yellow field, three paths and a flock of black birds. It was painted in van Gogh’s last month, at Auvers near Paris. People like to say it was his last picture, but it wasn’t.',
    look: ['The path in the middle, which goes nowhere.', 'The crows, each just a stroke or two.'],
    know: ['He wrote that he wanted these fields to show “sadness, extreme loneliness”, but also what was healthy about the country. He shot himself on 27 July 1890.'],
  },
  'at-the-moulin-rouge': {
    text: 'Regulars at the famous Paris dance hall, by the artist who was there almost every night. Toulouse-Lautrec painted himself, the very short man at the back beside his tall cousin.',
    look: ['The green-lit face of the singer May Milton, cut off by the edge of the picture.', 'The dancer La Goulue at the back, fixing her hair.'],
    know: ['Somebody once cut off the right-hand side, probably because that face put buyers off. It was sewn back on by 1914.'],
  },
  'tiger-in-a-tropical-storm': {
    text: 'A tiger crouches in a jungle lashed by wind and rain. Rousseau never left France. He got his jungles from the botanical gardens in Paris, and from books. It’s also called Surprised!',
    look: ['The silvery streaks of rain, painted right across the picture.', 'We can’t see what the tiger is after.'],
    know: ['He taught himself to paint, and worked collecting tolls, so he was nicknamed “the customs officer”. Critics laughed at him, but Picasso gave a dinner in his honour.'],
  },
  'the-scream': {
    text: 'Munch was walking at sunset when the sky turned blood red, and he felt “an infinite scream passing through nature”. The figure is holding its ears against the scream, not making it.',
    look: ['The two people walking on, who notice nothing.', 'A tiny pencil note in the sky, in Munch’s writing: “Can only have been painted by a madman!”'],
    know: ['There are four versions, and two have been stolen. One was taken on the first day of the 1994 Winter Olympics, by thieves who left a note: “Thanks for the poor security.” Both came back.'],
  },
  'the-card-players': {
    text: 'Two men in hats play cards at a small table, without a word. Cézanne used workers from his family’s farm near Aix. Other artists painted card games as rowdy and drunk. His are like statues.',
    look: ['The bottle in the middle, dividing the picture.', 'The table and the figures lean a little.'],
    know: ['There are five versions. One was sold to the royal family of Qatar in about 2011, for more than $250 million.'],
  },
  'flaming-june': {
    text: 'A woman sleeps in the heat in a see-through orange dress. Leighton painted it in the last year of his life. It went out of fashion so completely that it was sold cheaply in the 1960s.',
    look: ['The oleander by her arm. It’s poisonous, so sleep and death are close.', 'The strip of blazing sea behind her.'],
    know: ['Andrew Lloyd Webber wanted it when it was £50 in a London shop, but his grandmother wouldn’t lend him the money. In 1963 it went to a museum founder from Puerto Rico, for under $1,000.'],
  },
  'the-sleeping-gypsy': {
    text: 'A woman with a mandolin has fallen asleep in the desert, and a lion comes to sniff at her. Rousseau said that, by an effect of moonlight, it doesn’t eat her.',
    look: ['The lion’s tail, sticking straight out.', 'The stripes of her dress, like the strings of the instrument.'],
    know: ['He offered it to his home town, Laval, which said no. A Paris charcoal merchant had it until 1924, when an art critic found it.'],
  },
  'where-do-we-come-from-what-are-we-where-are-we-going': {
    text: 'Gauguin’s biggest painting, made in Tahiti, about the whole of a life. He said that he meant it to be his last, and that he had tried to poison himself after finishing it.',
    look: ['Read it from right to left: a baby, a young person picking fruit, and an old woman waiting for death.', 'The blue idol, with its hands raised.'],
    know: ['He left his wife, five children and a job as a stockbroker to paint. In Tahiti he took girls of about 13 and 14 as partners, which has changed how people see him.'],
  },
  'a-friend-in-need': {
    text: 'Seven dogs play poker round a table late at night. It’s one of a set that Coolidge made to advertise cigars. Critics have never liked it, and nearly everyone else does.',
    look: ['The bulldog at the front, passing an ace to his friend under the table with his foot.', 'The clock: it’s after one in the morning.'],
    know: ['Two others in the set sold for $590,400 in 2005.'],
  },
  'water-lilies': {
    text: 'Monet dug his own pond at Giverny, planted it with lilies, and painted little else for almost 30 years. In this one there’s no bank and no sky, only the surface with the sky reflected in it.',
    look: ['The pale patch in the middle is the sky, and the dark parts are trees, all upside down in the water.', 'The flowers are just a few dabs of thick pink and white.'],
    know: ['He made about 250 of them. He had cataracts, and the later ones turn red and brown. The biggest fill two oval rooms at the Orangerie in Paris.'],
  },
  'portrait-of-adele-bloch-bauer-i': {
    text: 'The wife of a rich Jewish sugar maker in Vienna, almost lost in gold. Klimt used real gold leaf, and took ideas from Byzantine mosaics that he had seen in Ravenna. It took him three years.',
    look: ['Eyes all over her dress, like ones from ancient Egypt.', 'Her hands, folded to hide a finger she didn’t like.'],
    know: ['The Nazis stole it. Her niece, Maria Altmann, took Austria to court and won it back in 2006. The film Woman in Gold tells the story.'],
  },
  'the-kiss': {
    text: 'A couple wrapped in one golden cloak, on the edge of a flowery meadow. It comes from Klimt’s “Golden Period”. His father had been a gold engraver. Austria bought it before it was finished.',
    look: ['His side has black and white blocks, and hers has round flowers.', 'Her toes, curled over the edge of a cliff.'],
    know: ['The couple may be Klimt and his friend Emilie Flöge, a fashion designer.'],
  },
  dance: {
    text: 'Five red figures dance in a ring on a green hill under a blue sky. That’s all, and there are only three colours. It was made for the staircase of a Russian businessman, Sergei Shchukin.',
    look: ['The two hands that have come apart, at the front left.', 'How hard the two on the left are pulling.'],
    know: ['People hated it at first. A paler first version is in New York. This one has a partner, Music, and the Soviet government took both after the Revolution.'],
  },
  'black-square': {
    text: 'A black square on white. Malevich wanted to free art from having to show things, and called it the “zero of form”. He first hung it high in the corner of a room, where Russian homes keep a holy icon.',
    look: ['It isn’t quite a square, and it isn’t all black. The paint has cracked, and older colours show through.'],
    know: ['X-rays found two other pictures underneath. He made four versions, and one was hung over his coffin.'],
  },
  gassed: {
    text: 'A line of soldiers blinded by mustard gas is led to a dressing station, each with a hand on the shoulder of the man in front. Sargent had seen it for himself, near Arras in 1918. It’s over six metres wide.',
    look: ['The man lifting his leg too high for a step he can’t see.', 'Behind them, others are playing football.'],
    know: ['It echoes a painting by Bruegel of the blind leading the blind. Most of the men hurt by gas got their sight back.'],
  },
  'american-gothic': {
    text: 'A stern farmer with a pitchfork and a woman in front of a small white house in Iowa. Wood saw the house first, and imagined the sort of people who would live there. She was meant to be his daughter, not his wife.',
    look: ['The shape of the pitchfork is repeated in his overalls and his shirt.', 'The pointed, church-like window, a style called Carpenter Gothic, which gave it its name.'],
    know: ['The models were Wood’s sister Nan and his dentist, who never posed together. The house is still there, in Eldon.'],
  },
  'composition-with-red-blue-and-yellow': {
    text: 'Black lines, white space and three blocks of colour. Mondrian wanted to boil the world down to straight lines and the simplest colours, to show a balance that he thought lay under everything.',
    look: ['The big red square is balanced by a small blue one, right across the picture.', 'The black lines aren’t all the same thickness.'],
    know: ['He began by painting trees and windmills. Yves Saint Laurent turned pictures like this one into dresses in 1965.'],
  },
};
