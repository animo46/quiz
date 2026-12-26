// What to say about the flag of each German state in the Flags quiz (quizzes/flags/data.js), by its code.
//
//   text      what’s on it, in our own words
//   adopted   the year it was adopted, left out if nobody chose it
//   stories   [title, text], each about the flag or its people: name people and places afresh, and say who they are
//   fits      the flags it’s like or comes from, and what it has meant since
//   know      something that the stories leave out (optional)
//   remember  a way to remember it, if there’s a good one
//   like      flags in the same set that it’s easily confused with, by code, and how each of those is different
//   wiki      its Wikipedia article, if that isn’t “Flag of” and its name
//
// After a change: npm run check-learn

export const FLAGS = {
  'germany-baden-wrttemberg': {
    text: 'The flag of Baden-Württemberg has black over gold.',
    stories: [
      ['The state that voted itself in', 'After the war the French and Americans had cut up the south-west of Germany into three. On 9 December 1951 people voted on joining them up. Baden wanted to be by itself, and by how the votes were counted, lost. In 1970 it was allowed to vote again, and by then 82 in 100 were happy with it.'],
    ],
    fits: 'The three black lions on gold were those of the Staufer family, who had two emperors called Frederick and castles all over. Baden’s old colours were yellow and red, and Württemberg’s black and red. Now the state’s known for Mercedes, Porsche and saving money. Saxony-Anhalt has the same two colours the other way up.',
    adopted: '1953',
    know: ['The state was put together from Baden and Württemberg in 1952, and the colours are from its coat of arms: black lions on gold.'],
    remember: 'It’s Germany’s flag with the red left out.',
    like: { 'germany-saxony-anhalt': 'yellow at the top' },
  },
  'germany-bavaria': {
    text: 'The flag of Bavaria has blue and white diamonds.',
    stories: [
      ['The blue and white sky', 'Bavarians like to say that the colours are those of their sky, blue with white clouds. The Wittelsbachs got them by marrying: in 1242 or so they had them from the counts of Bogen. The last king, Ludwig III, was told of the revolution in 1918 by a man in the park while he was out for a walk, and left Munich that night by car.'],
    ],
    fits: 'Either stripes or diamonds will do in law. If there are diamonds, the ones at the edge have to be cut off, so that it looks as if they’d go on for ever. BMW has the two colours in its badge, and beer tents are hung with them in October. Bavaria calls itself a free state, and has the Alps. Its party isn’t in any other state.',
    know: ['They were the arms of the Wittelsbachs, who ruled Bavaria from 1180 to 1918. There have to be at least 21 of them.'],
    remember: 'The tablecloths at the Oktoberfest, and the BMW badge.',
  },
  'germany-berlin': {
    text: 'The flag of Berlin has a black bear on white, between two red stripes.',
    stories: [
      ['The bear under the crown', 'A bear first came on to Berlin’s seal in 1280. After 1701 it had to put up with two eagles, Prussia’s and Brandenburg’s, over its head, and by 1920 they were gone. In 1948 the Russians cut off all the roads to West Berlin, and planes brought in food and coal, one a minute at the end. The flag with a bear was made for that half of the city.'],
    ],
    fits: 'The name probably comes from a Slavic word for swamp, and has nothing to do with bears. East Berlin had the bear too. When the wall fell on 9 November 1989 the two had been apart for 28 years. Berlin’s one of three cities that are states by themselves, with Hamburg and Bremen. Brandenburg, all round it, has an eagle.',
    adopted: '1954',
    know: ['It was West Berlin’s flag at first. The bear is probably there because its name sounds like Berlin.'],
    remember: 'The Berlin bear.',
  },
  'germany-brandenburg': {
    text: 'The flag of Brandenburg has red over white, with a red eagle on a shield.',
    stories: [
      ['The Red Eagle song', '“Rise high, you red eagle, over swamp and sand,” goes a song that Gustav Büchsenschütz, who was 21, wrote in a youth hostel in 1923. He was out hiking. The Nazis liked it, and the communists banned it. After 1990 everyone sang it again. The eagle’s meant to be that of the count Gero, or of Albert the Bear, who took the land from the Slavs in 1157.'],
    ],
    fits: 'Brandenburg’s rulers got Prussia by marriage, and the king of Prussia became the emperor of Germany in 1871. So what’s now a quiet place of lakes and pines was where it began. The Nazis’ camps at Ravensbrück and Sachsenhausen were there too. Tyrol, in Austria, has the same red eagle. Poland’s is white on red.',
    adopted: '1991',
    know: ['The red eagle has been its sign since the Middle Ages, and is in a song that serves as its anthem.'],
    remember: 'The red eagle of Brandenburg.',
    like: { 'germany-hesse': 'no eagle', 'germany-berlin': 'a bear' },
  },
  'germany-bremen': {
    text: 'The flag of Bremen has red and white stripes, with squares down the side.',
    stories: [
      ['Four animals that never got there', 'In the tale by the Brothers Grimm a donkey, a dog, a cat and a cockerel, too old to work, set off for Bremen to be musicians. On the way they scare robbers out of a house and like it so much that they stay. There’s a statue of them by the town hall, and you rub the donkey’s legs for luck. None of it’s on the flag.'],
    ],
    fits: 'Red and white were the colours of the Hanseatic League, the trading towns of the north, so Hamburg and Lübeck have them too. The flag must have at least eight stripes. On the state’s bigger flag there’s a key, for Saint Peter, the cathedral’s saint. Bremen’s the smallest state, and has a statue of a knight, Roland, from 1404: as long as he stands, it’s free.',
    know: ['It’s called the bacon flag, as it looks like rashers of it.'],
    remember: 'The bacon flag.',
  },
  'germany-hamburg': {
    text: 'The flag of Hamburg has a white castle with three towers, on red.',
    stories: [
      ['The gate to the world', 'Hamburg’s old arms had the gate shut, or open, and people still argue over which it ought to be. “The gate to the world” is what the city calls itself, and five million people went through it to America, between 1850 and 1939. On the night of 27 July 1943 British bombers made a storm of fire there that killed about 35,000. The flag’s from 1834.'],
    ],
    fits: 'The middle tower has a cross on it for the cathedral, and the two stars may be for Mary. In 1189 the emperor Barbarossa is said to have let it trade without tolls, though the paper’s a fake. It’s still officially the Free and Hanseatic City. The Beatles learned their trade there. Bremen has the same red and white, in stripes.',
    adopted: '1834',
    know: ['The castle has been on the city’s seal since the 1200s. In German the name ends in Burg, which means castle.'],
    remember: 'The castle in Hamburg.',
  },
  'germany-hesse': {
    text: 'The flag of Hesse has red over white.',
    stories: [
      ['The child of a saint', 'Elizabeth of Hungary married the ruler of Thuringia at 14, and gave bread to the poor. In 1248 her daughter Sophie stood in the market at Marburg and held up her little boy, Henry, to be prince of Hesse, which broke away. He took his family’s lion along. That’s why Hesse and Thuringia have the same animal, with red and white stripes.'],
    ],
    fits: 'In 1776 a prince of Hesse sold 17,000 soldiers or so to Britain to fight the Americans. The state was put together by the Americans in 1945. The Brothers Grimm came from Hanau. Its colours are Austria’s or Poland’s, by chance: Thuringia has white on top. Frankfurt has the banks, and its eagle’s white on red.',
    adopted: '1948',
    know: ['The colours come from the red and white striped lion on the state’s arms.'],
    remember: 'Hesse and Thuringia mirror each other. Hesse is red on top.',
    like: { 'germany-thuringia': 'white at the top', 'germany-brandenburg': 'an eagle' },
  },
  'germany-lower-saxony': {
    text: 'The flag of Lower Saxony has black, red and gold stripes, with a white horse on a red shield.',
    stories: [
      ['The horse that turned white', 'Widukind, a leader of the Saxons, fought Charlemagne for years, and in one story rode a black horse until he was baptized in 785, and a white one ever after. The kings of Hanover had a white horse, and so it was on British coins, too, in the time of the Georges. In 1946 the state was made from Hanover and three smaller ones.'],
    ],
    fits: 'The black, red and gold are Germany’s, as in Saarland and Rhineland-Palatinate, which the western states began with. The Saxons who went to England took the horse to Kent. North Rhine-Westphalia has it as well, on its arms, looking the other way.',
    adopted: '1951',
    know: ['It’s the horse of the old Saxons. There’s one very like it on the flag of Kent.'],
    remember: 'The horse of the Saxons.',
    like: { 'germany-saarland': 'four pictures on its shield', 'germany-rhineland-palatinate': 'its shield is in the corner' },
  },
  'germany-mecklenburg-vorpommern': {
    text: 'The flag of Mecklenburg-Vorpommern has blue, white, yellow, white and red stripes, with a thin yellow one.',
    stories: [
      ['The flag argument', 'In 1990 Mecklenburg and Western Pomerania, which had been apart for most of history, were one state again after the communists had cut them into districts. It took a year to agree. Seven designs were turned down. In the end they laid the two flags on top of each other, blue and white from the one and blue, yellow and red from the other.'],
    ],
    fits: 'On the bigger state flag are a bull’s head with a crown for Mecklenburg and a griffin for Pomerania. The rest of Pomerania’s now in Poland. The ship people of Rostock and Wismar had flags of their own in the Middle Ages. Schleswig-Holstein, on the same coast to the west, has blue, white and red.',
    adopted: '1991',
    remember: 'The only one with five stripes.',
    like: { 'germany-schleswig-holstein': 'no yellow' },
  },
  'germany-north-rhine-westphalia': {
    text: 'The flag of North Rhine-Westphalia has green, white and red stripes.',
    stories: [
      ['Operation Marriage', 'In 1946 the British, who had this part of Germany, joined two bits of land that didn’t care for each other, the Rhineland, which likes carnival, and Westphalia, which doesn’t talk much. They called it Operation Marriage. It was done so that Russia wouldn’t get a say in the coal of the Ruhr. The flag’s from 10 March 1953.'],
    ],
    fits: 'On the arms are a silver river, for the Rhine, a white horse, for Westphalia, and a rose, for tiny Lippe, which joined in 1947. Hungary has the same colours upside down, and it’s easy to mix them up. It’s got more people than any other state, about 18 million. Lower Saxony, next to it, also has the horse.',
    adopted: '1953',
    remember: 'Hungary’s flag upside down.',
  },
  'germany-rhineland-palatinate': {
    text: 'The flag of Rhineland-Palatinate has black, red and gold stripes, with a shield in the corner.',
    stories: [
      ['A shield of three', 'The state was made by the French in 1946, from pieces of Prussia, Bavaria and Hesse that had never been together. “The state from the test tube,” people said. So a shield was made from the three great lords who’d had the land: the archbishop of Trier, with a red cross, the archbishop of Mainz, with a wheel, and the count of the Palatinate, with a gold lion.'],
    ],
    fits: 'The wheel’s said to be for an archbishop called Willigis, whose father made carts. All three of them helped to choose the emperor. On top is a crown of vine leaves, as two thirds of Germany’s wine is grown there. The black, red and gold came from Hambach, in this state, where 30,000 marched in 1832. Saarland’s is very like it.',
    adopted: '1948',
    remember: 'The shield is up in the corner.',
    like: { 'germany-saarland': 'its shield is in the middle', 'germany-lower-saxony': 'a horse' },
  },
  'germany-saarland': {
    text: 'The flag of Saarland has black, red and gold stripes, with a shield in four parts.',
    stories: [
      ['The country that played football', 'After the war France held Saarland and ran it as a small country, with its own stamps and Olympic team. In 1954 it played West Germany in the World Cup’s qualifying games, and lost both. In October 1955 two thirds of the people voted no to staying apart. On 1 January 1957 it was German, and the flag was ready that day.'],
    ],
    fits: 'The four parts of the shield are for Saarbrücken, with a white lion, Trier, with a cross, Lorraine, with three small eagles, and the Palatinate, with a lion. The coal and steel are why everyone wanted it. The last pit shut in 2012. Rhineland-Palatinate next door has a shield of three on the same stripes.',
    adopted: '1957',
    know: ['The state joined West Germany only in 1957. The parts of the shield are four lands that once ruled there.'],
    remember: 'Four pictures in the middle.',
    like: { 'germany-rhineland-palatinate': 'its shield is in the corner', 'germany-lower-saxony': 'a horse' },
  },
  'germany-saxony': {
    text: 'The flag of Saxony has white over green.',
    stories: [
      ['The king with 354 children', 'Augustus the Strong, who ruled Saxony from 1694, could break a horseshoe with his hands, and was said to have had 354 children. He filled Dresden with art and china, and got himself made king of Poland. White and green came in 1815, after Saxony had backed Napoleon and lost half its land. They were on the soldiers’ hats.'],
    ],
    fits: 'In the autumn of 1989 crowds in Leipzig and Dresden marched against the communists on Monday nights, and people had made white and green flags at home. That’s how it came back. The state’s arms, with black and gold bars and a green crown, are far older. Saxony-Anhalt and Lower Saxony aren’t part of it. The colours are said to be Bavaria’s rival.',
    adopted: '1991',
    know: ['It was used before the Second World War, and came back when Germany was reunited.'],
    remember: 'Snow on the hills, over green valleys.',
  },
  'germany-saxony-anhalt': {
    text: 'The flag of Saxony-Anhalt has yellow over black.',
    stories: [
      ['The bear on the wall', 'Saxony-Anhalt was put together after the war, taken apart in 1952 and put together again in 1990. On its arms are the black and gold bars of Saxony, Prussia’s eagle, and a black bear that walks along a red wall. He’s Anhalt’s, and is for Albert the Bear, who ruled there in the 1100s, and for his castle at Bernburg.'],
    ],
    fits: 'Yellow and black are from those bars. Baden-Württemberg, at the other end of Germany, had black over yellow first, so this was turned over in 1991. Martin Luther nailed up his complaints at Wittenberg, in this state, in 1517, and the Bauhaus was at Dessau. The Nebra disc, the oldest picture of the sky, came out of the ground there.',
    adopted: '1991',
    know: ['The old order was black over yellow, but it was turned round so as not to be the same as Baden-Württemberg’s.'],
    remember: 'Upside down from Baden-Württemberg.',
    like: { 'germany-baden-wrttemberg': 'black at the top' },
  },
  'germany-schleswig-holstein': {
    text: 'The flag of Schleswig-Holstein has blue, white and red stripes.',
    stories: [
      ['Up ever undivided', 'In 1460 a Danish king promised that Schleswig and Holstein would be “up ewig ungedeelt”, for ever undivided. On 24 July 1844 a choir at a song festival in Schleswig sang a new song about it, and everyone cried, and waved blue, white and red. There were two wars over it. Lord Palmerston said that only three men had ever understood the question, and one was dead, one mad, and he’d forgotten.'],
    ],
    fits: 'The blue’s from Schleswig’s lions, on yellow, and the red and white from Holstein’s nettle leaf. Prussia took it in 1864. In 1920 the north of Schleswig voted to be Danish, and a Danish party still sits in the state’s parliament. The Netherlands have the same stripes the other way up. It lies between two seas.',
    adopted: '1957',
    know: ['It first appeared in 1843, as people here wanted to be free of Denmark.'],
    remember: 'The Netherlands’ flag upside down.',
    like: { 'germany-mecklenburg-vorpommern': 'a thin yellow stripe' },
  },
  'germany-thuringia': {
    text: 'The flag of Thuringia has white over red.',
    stories: [
      ['Eight stars for eight lands', 'Until 1920 Thuringia was a jigsaw of eight tiny states, some so small that you’d go through three on a morning’s walk. One prince of Saxe-Weimar had Goethe for his minister. Two of them, from Coburg, gave Queen Victoria her husband and Belgium its king. They were joined on 1 May 1920. The arms have a striped lion with eight stars round it.'],
    ],
    fits: 'The lion’s the same as Hesse’s, for they were one land until 1247. So their flags are the same upside down. After 1952 the communists did away with the state, and it was back in 1990. The Wartburg, where Luther hid and put the New Testament into German, is there. Monaco and Poland have the same colours.',
    adopted: '1991',
    know: ['The colours are those of the rulers of the Middle Ages, who held Hesse as well. It’s only by chance that it’s like Poland’s.'],
    remember: 'Thuringia and Hesse mirror each other. Thuringia is white on top.',
    like: { 'germany-hesse': 'red at the top' },
  },
};
