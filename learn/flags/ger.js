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
    text: 'The flag of Baden-Württemberg has a black stripe above a gold one.',
    stories: [
      ['Three states become one', 'After the Second World War, the American and French armies divided south-west Germany into three small states. In December 1951 the people voted on whether to combine them. Most voters agreed, but many in Baden wanted their area to stay separate. The states were still joined, in 1952, to form Baden-Württemberg. People in Baden were given another vote in 1970, and 82% chose to stay in the larger state.'],
    ],
    fits: 'Baden-Württemberg is in the south-west corner of Germany, and its capital is Stuttgart. The car makers Mercedes-Benz and Porsche are based there. The flag was adopted in 1953.',
    adopted: '1953',
    know: ['The colours come from the state’s coat of arms, which has three black lions on gold. The lions were the symbol of the Staufer family, who ruled the area in the Middle Ages and produced several German emperors.'],
    remember: 'Germany’s flag is black, red and gold. Take out the red and you have Baden-Württemberg’s.',
    like: { 'germany-saxony-anhalt': 'the same two colours the other way round, with yellow on top' },
  },
  'germany-bavaria': {
    text: 'The flag of Bavaria is covered in a pattern of light blue and white diamonds, which slope slightly.',
    stories: [
      ['The family behind the diamonds', 'The blue and white diamonds were the badge of the Wittelsbach family, who ruled Bavaria for more than 700 years. They took the pattern from the counts of Bogen, whose lands they inherited in 1242. The last Wittelsbach king, Ludwig III, lost power in 1918, when Germany was in revolution at the end of the First World War. Bavaria kept the family’s colours.'],
    ],
    fits: 'Bavaria, in the south-east, is the largest German state by area. Its capital is Munich, where the Oktoberfest beer festival is held each year. Bavaria was an independent kingdom before it became part of Germany in 1871. It has a second official flag, with a plain white stripe above a blue one.',
    know: ['The rules say that the flag must show at least 21 diamonds, including the ones cut off at the edges. Bavarians often say that the colours stand for blue sky and white clouds.'],
    remember: 'The same blue and white are in the badge of BMW, the car maker from Bavaria.',
  },
  'germany-berlin': {
    text: 'The flag of Berlin has a wide white stripe between two narrow red ones. On the white is a black bear standing on its back legs, with a red tongue and claws.',
    stories: [
      ['A flag for half a city', 'After the Second World War, Berlin was divided. The Soviet Union controlled the east, and the United States, Britain and France controlled the west. This flag was chosen in 1954 for West Berlin only. The Berlin Wall separated the two halves from 1961 until 1989. When Germany was reunited in 1990, West Berlin’s flag became the flag of the whole city.'],
    ],
    fits: 'Berlin is Germany’s capital and largest city. It is also a state in its own right, as Hamburg and Bremen are. The state of Brandenburg completely surrounds it.',
    adopted: '1954',
    know: ['The bear has been a symbol of Berlin since the Middle Ages, probably because the first part of the city’s name sounds like the German word for bear, “Bär”. The name itself is thought to come from an old Slavic word for a swamp.'],
    remember: 'Berlin sounds like “bear”, and there is a bear on its flag.',
  },
  'germany-brandenburg': {
    text: 'The flag of Brandenburg has a red stripe above a white one. In the middle is a white shield with a red eagle.',
    stories: [
      ['The song about the red eagle', 'In 1923 Gustav Büchsenschütz, a 21-year-old on a hiking trip, wrote a song about Brandenburg’s countryside. Its chorus begins “Rise high, you red eagle”. The Nazis made use of the song, and the communist government of East Germany later discouraged it. After Germany was reunited in 1990 it became popular again, and it is now treated as the state’s anthem.'],
    ],
    fits: 'Brandenburg is the state that surrounds Berlin. From the 1400s it was ruled by the Hohenzollern family, who later became kings of Prussia and, in 1871, emperors of Germany. It was part of communist East Germany from 1949 to 1990, and adopted this flag in 1991.',
    adopted: '1991',
    know: ['The red eagle has been Brandenburg’s symbol since the Middle Ages.'],
    remember: 'Brandenburg has a red eagle on its red and white flag.',
    like: { 'germany-hesse': 'the same red and white stripes, but no eagle', 'germany-berlin': 'a black bear, and red stripes at the top and bottom' },
  },
  'germany-bremen': {
    text: 'The flag of Bremen has red and white stripes. Down the left side, two columns of red and white squares make a chequered pattern.',
    stories: [
      ['The Musicians of Bremen', 'Bremen is best known from a fairy tale by the Brothers Grimm. A donkey, a dog, a cat and a cockerel are too old to work, so they run away to become musicians in Bremen. On the way they frighten a gang of robbers out of a house, and they like the house so much that they stay there. They never reach Bremen, but the city has a statue of them beside its town hall.'],
    ],
    fits: 'Bremen is a city in north-west Germany. Together with the nearby port of Bremerhaven, it forms the smallest German state. In the Middle Ages it was a member of the Hanseatic League, a group of trading cities in northern Europe. Many of those cities used red and white, including Hamburg and Lübeck.',
    know: ['The flag must have at least eight stripes. Germans call it the “bacon flag”, because it looks like slices of bacon.'],
    remember: 'Bremen’s flag has red and white stripes, like bacon.',
  },
  'germany-hamburg': {
    text: 'The flag of Hamburg is red, with a white castle that has three towers. There is a cross on the middle tower and a star above each of the other two.',
    stories: [
      ['The port that millions left from', 'Hamburg is Germany’s largest port and calls itself “the gateway to the world”. Between 1850 and 1939 about five million people from across Europe boarded ships there to begin new lives overseas, most of them in America. The buildings where many of them stayed while they waited have been rebuilt as a museum.'],
    ],
    fits: 'Hamburg, in northern Germany, is the country’s second largest city and also a state in its own right. In the Middle Ages it was one of the leading cities of the Hanseatic League, a group of trading cities. Its official name is still the Free and Hanseatic City of Hamburg.',
    adopted: '1834',
    know: ['The castle has been on the city’s official seal since the 1200s. The cross on the middle tower stands for Hamburg’s cathedral.'],
    remember: '“Burg” is an old German word for a castle, so Hamburg has a castle on its flag.',
  },
  'germany-hesse': {
    text: 'The flag of Hesse has a red stripe above a white one.',
    stories: [
      ['The child who became Hesse’s first ruler', 'Hesse used to be ruled together with its neighbour Thuringia. When the ruling family died out in 1247, several relatives claimed the land. One was Sophie, a daughter of Saint Elizabeth of Hungary. She claimed Hesse for her young son, Henry, and after a long war he became its ruler. He kept the family’s old badge, a lion with red and white stripes.'],
    ],
    fits: 'Hesse is in the middle of Germany. Its largest city is Frankfurt, a centre of banking. The American army created the modern state in 1945, after the Second World War. The Brothers Grimm, who collected fairy tales, were born in Hesse.',
    adopted: '1948',
    know: ['The red and white come from the striped lion on Hesse’s coat of arms. Thuringia uses almost the same lion, because the two were once ruled by one family.'],
    remember: 'Hesse and Thuringia have opposite flags. Hesse has red on top.',
    like: { 'germany-thuringia': 'white on top and red below', 'germany-brandenburg': 'the same stripes, with a red eagle in the middle' },
  },
  'germany-lower-saxony': {
    text: 'The flag of Lower Saxony has black, red and gold stripes. In the middle is a red shield with a white horse rearing up on its back legs.',
    stories: [
      ['The legend of the white horse', 'The Saxons were a people who lived in northern Germany. In the late 700s their leader, Widukind, fought for years against Charlemagne, the ruler of the Franks. Widukind finally gave in and was baptised as a Christian in 785. According to legend, he had always ridden a black horse, and changed to a white one after his baptism.'],
    ],
    fits: 'Lower Saxony, in the north-west, was formed in 1946 from Hanover and three smaller states. Nobody could agree on using the flag of any one of them, so the new state used the black, red and gold of Germany’s flag and added the horse. The British kings George I to William IV also ruled Hanover, and the white horse was part of their coat of arms.',
    adopted: '1951',
    know: ['The English county of Kent, where people from northern Germany settled in the 400s, also has a white horse on its flag.'],
    remember: 'Lower Saxony has the white horse of the Saxons.',
    like: { 'germany-saarland': 'a shield divided into four different pictures', 'germany-rhineland-palatinate': 'a smaller shield, in the top left corner' },
  },
  'germany-mecklenburg-vorpommern': {
    text: 'The flag of Mecklenburg-Vorpommern has five stripes: blue, white, a thin yellow one, white and red.',
    stories: [
      ['Two flags combined', 'Mecklenburg and Vorpommern, or Western Pomerania, are two regions on Germany’s Baltic coast. When Germany was reunited in 1990 they became one state, and people disagreed about its flag for several months. The solution, adopted in January 1991, combined two older flags: the blue and white one of Pomerania and the blue, yellow and red one of Mecklenburg.'],
    ],
    fits: 'Mecklenburg-Vorpommern is in the north-east of Germany and was part of communist East Germany from 1949 to 1990. It has fewer people for its size than any other German state. The eastern part of the old region of Pomerania is now in Poland.',
    adopted: '1991',
    remember: 'It is the only German state flag with a thin yellow stripe in the middle.',
    like: { 'germany-schleswig-holstein': 'three equal stripes of blue, white and red, with no yellow' },
  },
  'germany-north-rhine-westphalia': {
    text: 'The flag of North Rhine-Westphalia has three equal stripes: green, white and red.',
    stories: [
      ['Operation Marriage', 'After the Second World War, Britain controlled north-west Germany. In 1946 it decided to join two neighbouring regions, the Rhineland and Westphalia, into a single state. One aim was to keep the Ruhr, with its valuable coal mines and steelworks, inside one strong state and out of Soviet influence. The two regions had different traditions, so the British gave the plan the code name Operation Marriage.'],
    ],
    fits: 'North Rhine-Westphalia, in the west, has more people than any other German state, about 18 million. Its cities include Cologne, Düsseldorf and Dortmund. The flag was formally adopted in 1953.',
    adopted: '1953',
    know: ['The colours combine those of the two regions: green and white for the Rhineland, and white and red for Westphalia.'],
    remember: 'Hungary’s flag is red, white and green from top to bottom. North Rhine-Westphalia’s is the same upside down.',
  },
  'germany-rhineland-palatinate': {
    text: 'The flag of Rhineland-Palatinate has black, red and gold stripes. In the top left corner is a shield with a red cross, a white wheel and a gold lion, under a gold crown.',
    stories: [
      ['A state with three histories', 'After the Second World War, France controlled this part of south-west Germany. In 1946 it created a new state from areas that had never been governed together. To give the state a shared symbol, its shield combined the badges of three rulers who had controlled the land in the Middle Ages: the archbishop of Trier, the archbishop of Mainz and the count of the Palatinate.'],
    ],
    fits: 'Rhineland-Palatinate is next to France, Belgium and Luxembourg, and its capital is Mainz. About two thirds of Germany’s wine comes from there. In 1832 up to 30,000 people gathered at Hambach Castle, in the south of the state, to call for a free and united Germany. They carried black, red and gold flags, which later became Germany’s national colours.',
    adopted: '1948',
    know: ['On the shield, the red cross is for Trier, the wheel for Mainz and the lion for the Palatinate. The gold crown on top is shaped like vine leaves, for the state’s wine.'],
    remember: 'Rhineland-Palatinate’s shield is in the top left corner. On Saarland’s flag it is in the middle.',
    like: { 'germany-saarland': 'a larger shield in the middle, divided into four', 'germany-lower-saxony': 'a white horse on a large red shield' },
  },
  'germany-saarland': {
    text: 'The flag of Saarland has black, red and gold stripes. In the middle is a shield divided into four pictures: a white lion, a red cross, three white eagles and a gold lion.',
    stories: [
      ['When Saarland was almost a country', 'After the Second World War, France separated Saarland from the rest of Germany. It had its own government and even its own Olympic and football teams. In 1955 its people voted on a plan to keep it separate from Germany, and about two thirds rejected it. Saarland joined West Germany on 1 January 1957, and this flag was introduced at the same time.'],
    ],
    fits: 'Saarland is a small state in south-west Germany, on the border with France. France and Germany both wanted it because of its coal mines and steelworks. The last coal mine closed in 2012.',
    adopted: '1957',
    know: ['The four pictures on the shield stand for four powers that once ruled parts of the area: Saarbrücken, Trier, Lorraine and the Palatinate.'],
    remember: 'Saarland’s shield is in the middle and has four pictures.',
    like: { 'germany-rhineland-palatinate': 'a smaller shield in the top left corner, with three pictures', 'germany-lower-saxony': 'a single white horse on a red shield' },
  },
  'germany-saxony': {
    text: 'The flag of Saxony has a white stripe above a green one.',
    stories: [
      ['The flag at the protests of 1989', 'Saxony was part of East Germany, whose communist government had abolished the old states in 1952. In the autumn of 1989 huge crowds in Leipzig and other cities in Saxony marched to demand freedom. Many people carried homemade white and green flags, which had been Saxony’s colours since 1815. The Berlin Wall opened that November. Saxony became a state again in 1990 and officially adopted the flag in 1991.'],
    ],
    fits: 'Saxony is in eastern Germany, on the border with the Czech Republic and Poland. Its main cities are Leipzig and Dresden. It was once a kingdom. One of its most famous rulers, Augustus the Strong, filled Dresden with art and grand buildings in the early 1700s.',
    adopted: '1991',
    know: ['Saxony introduced white and green in 1815, first on its soldiers’ hats.'],
    remember: 'Think of white snow on top of green hills.',
  },
  'germany-saxony-anhalt': {
    text: 'The flag of Saxony-Anhalt has a yellow stripe above a black one.',
    stories: [
      ['Why the stripes were turned round', 'Saxony-Anhalt existed as a state for only a few years after the Second World War, until communist East Germany abolished its states in 1952. Its flag then was black above yellow. When it became a state again in 1990, Baden-Württemberg, in south-west Germany, was already using black above yellow. In 1991 Saxony-Anhalt turned its stripes the other way round, to tell the two flags apart.'],
    ],
    fits: 'Saxony-Anhalt is in eastern Germany, and its capital is Magdeburg. In 1517 Martin Luther protested against the Catholic Church in Wittenberg, a town in the state, and this began the Protestant Reformation. The Nebra sky disc, a bronze object more than 3,500 years old that shows the sun, moon and stars, was also found there.',
    adopted: '1991',
    know: ['The colours come from the old coat of arms of Saxony, which has black and gold stripes.'],
    remember: 'Saxony-Anhalt’s flag is Baden-Württemberg’s upside down, with yellow on top.',
    like: { 'germany-baden-wrttemberg': 'the same two colours the other way round, with black on top' },
  },
  'germany-schleswig-holstein': {
    text: 'The flag of Schleswig-Holstein has three equal stripes: blue, white and red.',
    stories: [
      ['A song festival and a fight over borders', 'In the 1840s the king of Denmark also ruled two neighbouring regions, Schleswig and Holstein. Many German speakers there wanted to be free of Denmark and to keep the two regions together. At a song festival in 1844 crowds waved blue, white and red flags and sang a new song on that theme, which is now the state’s anthem. Two wars were fought over the regions, and Prussia and Austria took them from Denmark in 1864.'],
    ],
    fits: 'Schleswig-Holstein is the most northern German state, between the North Sea and the Baltic Sea. In 1920 the northern part of Schleswig voted to return to Denmark, which is where the border is today. A small Danish-speaking community still lives on the German side.',
    adopted: '1957',
    know: ['The colours come from the arms of the two regions. Schleswig had two blue lions on yellow, and Holstein had a white leaf shape on red.'],
    remember: 'The Netherlands’ flag is red, white and blue from top to bottom. Schleswig-Holstein’s is the same upside down.',
    like: { 'germany-mecklenburg-vorpommern': 'five stripes, with a thin yellow one in the middle' },
  },
  'germany-thuringia': {
    text: 'The flag of Thuringia has a white stripe above a red one.',
    stories: [
      ['Joining together the small states', 'Until 1920 the area that is now Thuringia was split into many small states, each with its own ruling family until 1918. One of the families, from Saxe-Coburg and Gotha, included Prince Albert, the husband of Queen Victoria. After the First World War the rulers lost power, and in 1920 the states joined together as Thuringia. A white and red flag was introduced for the new state.'],
    ],
    fits: 'Thuringia is in the middle of Germany, and its capital is Erfurt. Communist East Germany abolished it in 1952, and it became a state again in 1990. Martin Luther translated the New Testament into German at Wartburg Castle, near the town of Eisenach.',
    adopted: '1991',
    know: ['The colours come from the red and white striped lion of the family that ruled Thuringia in the Middle Ages. The same family ruled Hesse, so Hesse has the same colours.'],
    remember: 'Thuringia and Hesse have opposite flags. Thuringia has white on top.',
    like: { 'germany-hesse': 'red on top and white below' },
  },
};
