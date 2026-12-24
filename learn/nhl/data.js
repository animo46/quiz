// The NHL learning page: what to say about each team in the quiz (quizzes/nhl/data.js), by its id.
//
//   text      a short summary, in our own words
//   home      its ground and where that is
//   began     when it was founded
//   titles    Stanley Cups won, up to December 2026
//   at        latitude and longitude of its ground
//   know      a fact or two worth knowing
//   remember  a way to remember it, if there's a good one
//
// After a change: npm run check-learn

export const NHL_TEAMS = {
  'boston-bruins': {
    text: 'The first American team in the league. Bobby Orr won them two cups, scoring the winning goal in both, and changed how defenders play.',
    home: 'TD Garden, Boston, Massachusetts', began: '1924', titles: '6, the last in 2011', at: [42.37, -71.06],
    know: ['The photo of Orr flying through the air after his winner in 1970 is the most famous in the sport.', 'In 2022–23 they won 65 games, a record, and went out in the first round.'],
    remember: 'Bruin is an old word for a bear.',
  },
  'buffalo-sabres': {
    text: 'They reached two finals and lost both. The second ended in 1999 with a goal in the third period of extra time that Buffalo still says shouldn’t have counted.',
    home: 'KeyBank Center, Buffalo, New York', began: '1970', titles: 'None: two finals lost', at: [42.87, -78.88],
    know: ['They went 14 seasons without reaching the play-offs, the longest run in the league’s history.', 'In 1974 they drafted a Japanese player who didn’t exist, as a joke.'],
  },
  'detroit-red-wings': {
    text: 'More cups than any other American team. Gordie Howe played here for 25 seasons, and Steve Yzerman was captain for 20.',
    home: 'Little Caesars Arena, Detroit, Michigan', began: '1926, as the Detroit Cougars', titles: '11, the last in 2008', at: [42.34, -83.055],
    know: ['Fans throw octopuses on the ice: eight legs, for the eight wins that a cup once took.'],
    remember: 'A wing on a wheel, for the Motor City.',
  },
  'florida-panthers': {
    text: 'Cup winners two years running, in 2024 and 2025, after losing the final of 2023.',
    home: 'Amerant Bank Arena, Sunrise, Florida', began: '1993', titles: '2, the last in 2025', at: [26.16, -80.33],
    know: ['In 1996 a player killed a rat in the dressing room, then scored twice. Fans threw plastic rats on the ice all season.'],
    remember: 'The Florida panther is a rare big cat of the state’s swamps.',
  },
  'montreal-canadiens': {
    text: 'The oldest team, and the one with most cups. They won five in a row in the 1950s, and four in a row in the 1970s.',
    home: 'Bell Centre, Montreal, Quebec', began: '1909', titles: '24, the last in 1993', at: [45.50, -73.57],
    know: ['They’re older than the league itself.', 'No Canadian team has won the cup since they did in 1993.'],
    remember: 'Their nickname, the Habs, is from “habitants”, the early French settlers.',
  },
  'ottawa-senators': {
    text: 'The name of an old Ottawa team that won the cup many times and folded in the 1930s. The new one has reached one final, in 2007.',
    home: 'Canadian Tire Centre, Ottawa, Ontario', began: '1992', titles: 'None: one final lost', at: [45.30, -75.93],
    know: ['The badge is a Roman soldier, though the name is for Canada’s parliament.'],
    remember: 'Ottawa is the capital, where the senators sit.',
  },
  'tampa-bay-lightning': {
    text: 'Three cups in Florida, two of them in a row in 2020 and 2021. In 2019 the best team in the league lost all four games of its first round.',
    home: 'Benchmark International Arena, Tampa, Florida', began: '1992', titles: '3, the last in 2021', at: [27.94, -82.45],
    know: ['Manon Rhéaume played in goal for them in a practice match in 1992, the first woman to play for an NHL team.', 'Real lightning sparks from the roof when they score.'],
    remember: 'Tampa Bay has more thunderstorms than almost anywhere in America.',
  },
  'toronto-maple-leafs': {
    text: 'The richest team, and the one with the longest wait: they last won the cup, and last reached a final, in 1967.',
    home: 'Scotiabank Arena, Toronto, Ontario', began: '1917', titles: '13, the last in 1967', at: [43.64, -79.38],
    know: ['It’s Leafs, not Leaves, because they were named after a Canadian regiment, whose badge was a maple leaf.', 'Darryl Sittler had a hand in ten goals in one game in 1976, still the record.'],
  },
  'carolina-hurricanes': {
    text: 'They were the Hartford Whalers, from Connecticut, until 1997. They won their first cup in 2006, and their second in 2026.',
    home: 'Lenovo Center, Raleigh, North Carolina', began: '1972, as the New England Whalers', titles: '2, the last in 2026', at: [35.80, -78.72],
    know: ['In 2020 a man of 42 who drove their ice machine for a living came on in goal against them, and won.'],
    remember: 'Hurricanes often hit the Carolina coast.',
  },
  'columbus-blue-jackets': {
    text: 'One of the few teams never to have won more than one round of the play-offs. In 2019 it was against Tampa Bay, the best team that season, in four games out of four.',
    home: 'Nationwide Arena, Columbus, Ohio', began: '2000', titles: 'None: never in the final', at: [39.97, -83.01],
    know: ['A cannon is fired whenever they score at home.'],
    remember: 'Blue was the colour of the Union army in the Civil War, which many Ohio men joined.',
  },
  'new-jersey-devils': {
    text: 'Three cups between 1995 and 2003, with Martin Brodeur in goal. He holds most of the records for goalkeepers.',
    home: 'Prudential Center, Newark, New Jersey', began: '1974, as the Kansas City Scouts', titles: '3, the last in 2003', at: [40.73, -74.17],
    know: ['Wayne Gretzky once called them a Mickey Mouse team, and fans turned up in Mickey Mouse ears.'],
    remember: 'The Jersey Devil is a monster said to live in the state’s pine woods.',
  },
  'new-york-islanders': {
    text: 'Four cups in a row at the start of the 1980s. They won 19 rounds of the play-offs running, which no team in any big American sport has matched.',
    home: 'UBS Arena, Elmont, New York', began: '1972', titles: '4, the last in 1983', at: [40.71, -73.73],
    know: ['Edmonton, with a young Wayne Gretzky, ended the run in the final of 1984.'],
    remember: 'The island is Long Island.',
  },
  'new-york-rangers': {
    text: 'The cup of 1994 ended a wait of 54 years. Mark Messier, the captain, had promised they would win the game that kept them in it, then scored three goals.',
    home: 'Madison Square Garden, New York', began: '1926', titles: '4, the last in 1994', at: [40.75, -73.99],
    know: ['They won the cup in only their second season.', 'Their 44-year-old coach had to go in goal in the final of 1928.'],
    remember: 'They were called Tex’s Rangers, after the owner Tex Rickard, like the Texas Rangers.',
  },
  'philadelphia-flyers': {
    text: 'They fought their way to two cups in the 1970s, and were called the Broad Street Bullies.',
    home: 'Xfinity Mobile Arena, Philadelphia, Pennsylvania', began: '1967', titles: '2, the last in 1975', at: [39.90, -75.17],
    know: ['They once went 35 games without losing, the longest run in American professional sport.', 'Their mascot is a wild-eyed orange creature called Gritty.'],
  },
  'pittsburgh-penguins': {
    text: 'Mario Lemieux, then Sidney Crosby: two of the best players ever, and five cups. Lemieux later bought the club to save it.',
    home: 'PPG Paints Arena, Pittsburgh, Pennsylvania', began: '1967', titles: '5, the last in 2017', at: [40.44, -79.99],
    know: ['Their first arena was called the Igloo, for its white dome.', 'They had a real penguin, Pete, who died of pneumonia.'],
    remember: 'An igloo for a rink, so a penguin.',
  },
  'washington-capitals': {
    text: 'Their first season is the worst on record: they won 8 games of 80. Alex Ovechkin took them to the cup in 2018.',
    home: 'Capital One Arena, Washington, D.C.', began: '1974', titles: '1, in 2018', at: [38.90, -77.02],
    know: ['In April 2025 Ovechkin passed Wayne Gretzky’s record of 894 goals.'],
    remember: 'They play in the capital.',
  },
  'chicago-blackhawks': {
    text: 'Three cups in six seasons, from 2010 to 2015, after waiting 49 years.',
    home: 'United Center, Chicago, Illinois', began: '1926', titles: '6, the last in 2015', at: [41.88, -87.67],
    know: ['The first owner named them after his army unit, which was named after Black Hawk, a chief of the Sauk people.', 'Nobody saw the winning goal go in when they won the cup in 2010, except the man who scored it.'],
  },
  'colorado-avalanche': {
    text: 'They were the Quebec Nordiques, and won the cup in their very first season in Denver.',
    home: 'Ball Arena, Denver, Colorado', began: '1972, as the Quebec Nordiques', titles: '3, the last in 2022', at: [39.75, -105.01],
    know: ['Joe Sakic stayed for his whole career, as player, then manager.', 'In 2001 he handed the cup straight to Ray Bourque, who had waited 22 seasons for it.'],
    remember: 'Snow in the Rockies.',
  },
  'dallas-stars': {
    text: 'They came from Minnesota, where they were the North Stars. Their cup was won in the third period of extra time in 1999, by Brett Hull.',
    home: 'American Airlines Center, Dallas, Texas', began: '1967, as the Minnesota North Stars', titles: '1, in 1999', at: [32.79, -96.81],
    know: ['They were the first team of the league in Texas.'],
    remember: 'Minnesota is the North Star State and Texas the Lone Star State: they only had to drop a word.',
  },
  'minnesota-wild': {
    text: 'From the state that loves hockey most, which was angry when its first team left for Dallas.',
    home: 'Grand Casino Arena, Saint Paul, Minnesota', began: '2000', titles: 'None: never in the final', at: [44.94, -93.10],
    know: ['They keep the number 1 shirt for their fans.', 'The badge is a forest at sunset that makes the head of a bear.'],
  },
  'nashville-predators': {
    text: 'Their one final came in 2017, when country music stars sang the anthem and the streets outside were packed.',
    home: 'Bridgestone Arena, Nashville, Tennessee', began: '1998', titles: 'None: one final lost', at: [36.16, -86.78],
    know: ['Fans throw catfish on the ice.'],
    remember: 'A sabre-toothed cat’s bones were found under the city when a bank was being built.',
  },
  'st-louis-blues': {
    text: 'They were bottom of the whole league in January 2019, and won the cup in June.',
    home: 'Enterprise Center, St. Louis, Missouri', began: '1967', titles: '1, in 2019', at: [38.63, -90.20],
    know: ['They reached the final in each of their first three seasons, and didn’t win a game in any of them.', 'Their song that year was Gloria, by Laura Branigan.'],
    remember: 'St Louis Blues is a famous song by W. C. Handy.',
  },
  'utah-mammoth': {
    text: 'The newest name in the league. The players came from Arizona’s Coyotes in 2024, and fans voted for the name a year later.',
    home: 'Delta Center, Salt Lake City, Utah', began: '2024, as the Utah Hockey Club', titles: 'None', at: [40.77, -111.90],
    know: ['Mammoth bones have been found in Utah.'],
  },
  'winnipeg-jets': {
    text: 'The first Jets left for Arizona in 1996. The city got a team again in 2011, when Atlanta’s moved north, and gave it the old name.',
    home: 'Canada Life Centre, Winnipeg, Manitoba', began: '1999, as the Atlanta Thrashers', titles: 'None: never in the final', at: [49.89, -97.14],
    know: ['Fans dress all in white for the play-offs.'],
  },
  'anaheim-ducks': {
    text: 'Disney started them, and named them after its film The Mighty Ducks. They won the cup soon after it sold them, and dropped the Mighty.',
    home: 'Honda Center, Anaheim, California', began: '1993, as the Mighty Ducks', titles: '1, in 2007', at: [33.81, -117.88],
    know: ['It was the first cup for a team from California.'],
    remember: 'Disney’s film, and Disneyland is down the road.',
  },
  'calgary-flames': {
    text: 'They won the cup in 1989, in Montreal, the only visiting team to win it on Montreal’s own ice.',
    home: 'Scotiabank Saddledome, Calgary, Alberta', began: '1972, as the Atlanta Flames', titles: '1, in 1989', at: [51.04, -114.05],
    know: ['Their games with Edmonton are called the Battle of Alberta.'],
    remember: 'They were named in Atlanta, for the burning of the city in the Civil War.',
  },
  'edmonton-oilers': {
    text: 'Wayne Gretzky and Mark Messier won here in the 1980s. Gretzky was sold to Los Angeles in 1988, and people wept in the streets. Connor McDavid took them to two finals, in 2024 and 2025, and lost both.',
    home: 'Rogers Place, Edmonton, Alberta', began: '1972', titles: '5, the last in 1990', at: [53.55, -113.50],
    know: ['Gretzky scored 92 goals in 1981–82, still the record.'],
    remember: 'Alberta is where Canada’s oil is.',
  },
  'los-angeles-kings': {
    text: 'Wayne Gretzky’s move here in 1988 made ice hockey popular in California. The cups came long afterwards, in 2012 and 2014.',
    home: 'Crypto.com Arena, Los Angeles, California', began: '1967', titles: '2, the last in 2014', at: [34.04, -118.27],
    know: ['In 2012 they won the cup from the last play-off place.', 'In 1982 they beat Edmonton after being 5–0 down, called the Miracle on Manchester.'],
  },
  'san-jose-sharks': {
    text: 'They were one of the best teams for 15 years, and reached only one final, in 2016.',
    home: 'SAP Center, San Jose, California', began: '1991', titles: 'None: one final lost', at: [37.33, -121.90],
    know: ['The players skate out through the mouth of a giant shark.'],
    remember: 'The Pacific off San Francisco is full of sharks.',
  },
  'seattle-kraken': {
    text: 'The league’s newest team until Utah’s. In their second season they knocked out Colorado, who held the cup.',
    home: 'Climate Pledge Arena, Seattle, Washington', began: '2021', titles: 'None: never in the final', at: [47.62, -122.35],
    know: ['A Seattle team won the cup in 1917, the first in the United States to do so.', 'Their arena makes its ice from rainwater.'],
    remember: 'The kraken is a sea monster like a giant octopus or squid, for a city by the sea.',
  },
  'vancouver-canucks': {
    text: 'Three finals, two of them lost in the seventh and last game. After the one in 2011, there were riots.',
    home: 'Rogers Arena, Vancouver, British Columbia', began: '1945, and in the NHL since 1970', titles: 'None: three finals lost', at: [49.28, -123.11],
    know: ['Fans have waved white towels since 1982, when a coach held one up on a stick to surrender to the referee.'],
    remember: 'Canuck is slang for a Canadian.',
  },
  'vegas-golden-knights': {
    text: 'They reached the final in their very first season, in 2018, and won it in their sixth.',
    home: 'T-Mobile Arena, Paradise, Nevada', began: '2017', titles: '1, in 2023', at: [36.10, -115.18],
    know: ['They were the first big professional team in Las Vegas.', 'Their first home game came nine days after a mass shooting in the city, and honoured the people who had helped.'],
  },
};
