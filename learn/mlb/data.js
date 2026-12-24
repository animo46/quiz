// The MLB learning page: what to say about each team in the quiz (quizzes/mlb/data.js), by its id.
//
//   text      a short summary, in our own words
//   home      its ground and where that is
//   began     when it was founded
//   titles    World Series won, up to December 2026
//   at        latitude and longitude of its ground
//   know      a fact or two worth knowing
//   remember  a way to remember it, if there's a good one
//
// After a change: npm run check-learn

export const MLB_TEAMS = {
  'baltimore-orioles': {
    text: 'They were the hopeless St Louis Browns until 1954. In Baltimore, with Brooks and Frank Robinson and Cal Ripken, they won three World Series.',
    home: 'Camden Yards, Baltimore, Maryland', began: '1894, in the minor leagues', titles: '3, the last in 1983', at: [39.28, -76.62],
    know: ['Ripken played 2,632 games without missing one.', 'Camden Yards, opened in 1992, started the fashion for old-looking grounds.'],
    remember: 'The Baltimore oriole is Maryland’s state bird, orange and black.',
  },
  'boston-red-sox': {
    text: 'They sold Babe Ruth to the Yankees after the 1919 season, and didn’t win again until 2004. People called it the Curse of the Bambino.',
    home: 'Fenway Park, Boston, Massachusetts', began: '1901', titles: '9, the last in 2018', at: [42.35, -71.10],
    know: ['Fenway Park, from 1912, is the oldest ground in the league. Its left wall, the Green Monster, is 11 metres high.', 'In 2004 they were three games down to the Yankees, and won the next four.'],
  },
  'new-york-yankees': {
    text: 'The most successful team in American sport. Babe Ruth, Lou Gehrig, Joe DiMaggio, Mickey Mantle and Derek Jeter all played here.',
    home: 'Yankee Stadium, The Bronx, New York', began: '1903', titles: '27, the last in 2009', at: [40.83, -73.93],
    know: ['For almost 50 years they banned beards, and let players grow them only from 2025.', 'The numbers from 1 to 10 have all been retired, in honour of players and managers.'],
  },
  'tampa-bay-rays': {
    text: 'A small club with little money that wins by being clever. They’ve been to three World Series and lost them all, the last to Milwaukee in 2026.',
    home: 'Tropicana Field, St. Petersburg, Florida', began: '1998, as the Devil Rays', titles: 'None: three lost', at: [27.77, -82.65],
    know: ['A hurricane tore the roof off their ground in 2024.', 'There’s a tank of real rays beyond the outfield.'],
    remember: 'They dropped the Devil in 2008, and reached the World Series that year.',
  },
  'toronto-blue-jays': {
    text: 'The only team outside the United States. They won two World Series running, the second with a home run by Joe Carter on the last ball.',
    home: 'Rogers Centre, Toronto, Ontario', began: '1977', titles: '2, the last in 1993', at: [43.64, -79.39],
    know: ['They lost the World Series of 2025 to the Dodgers in extra innings of the last game.', 'The stadium was the first with a roof that opens all the way.'],
    remember: 'Blue is the colour of Toronto’s other teams too, such as the Maple Leafs.',
  },
  'chicago-white-sox': {
    text: 'Eight of their players were banned for life for losing the World Series of 1919 for money. They’re known as the Black Sox.',
    home: 'Rate Field, Chicago, Illinois', began: '1894, in Sioux City', titles: '3, the last in 2005', at: [41.83, -87.63],
    know: ['In 2024 they lost 121 games, the most of any team since 1900.', 'In 1979 a crowd that came to blow up disco records wrecked the pitch, and they lost the match.'],
  },
  'cleveland-guardians': {
    text: 'They haven’t won the World Series since 1948, the longest wait in baseball. They dropped their old name, the Indians, after the 2021 season.',
    home: 'Progressive Field, Cleveland, Ohio', began: '1896, in Grand Rapids', titles: '2, the last in 1948', at: [41.50, -81.685],
    know: ['Larry Doby played for them in 1947, the first black player in the American League.', 'In 1974 they sold beer at 10 cents a cup, and the crowd rioted.'],
    remember: 'The Guardians are giant statues on a bridge near the ground.',
  },
  'detroit-tigers': {
    text: 'The team of Ty Cobb, whose batting average is still among the best ever, though most of his other records are gone.',
    home: 'Comerica Park, Detroit, Michigan', began: '1894', titles: '4, the last in 1984', at: [42.34, -83.05],
    know: ['In 1984 they won 35 of their first 40 games.', 'In 2003 they lost 119.'],
    remember: 'Detroit has Tigers and Lions.',
  },
  'kansas-city-royals': {
    text: 'They reached two World Series running in 2014 and 2015, and won the second. George Brett is their greatest player.',
    home: 'Kauffman Stadium, Kansas City, Missouri', began: '1969', titles: '2, the last in 2015', at: [39.05, -94.48],
    know: ['There’s a row of fountains behind the outfield.', 'The song Royals, by Lorde, was inspired by a photo of Brett in his shirt.'],
    remember: 'They’re named after a livestock show, the American Royal.',
  },
  'minnesota-twins': {
    text: 'They came from Washington, where they were the Senators, in 1961. They won two World Series, in both by winning every game at home and losing every one away.',
    home: 'Target Field, Minneapolis, Minnesota', began: '1894, in Kansas City', titles: '3, the last in 1991', at: [44.98, -93.28],
    know: ['The World Series of 1991 is often called the best ever.'],
    remember: 'The Twin Cities are Minneapolis and St Paul.',
  },
  athletics: {
    text: 'They’ve no city in their name while they wait to move from Oakland to Las Vegas, and play in a small ground in Sacramento.',
    home: 'Sutter Health Park, West Sacramento, California', began: '1901, in Philadelphia', titles: '9, the last in 1989', at: [38.58, -121.51],
    know: ['The book and film Moneyball are about how they found good players cheaply.', 'Their badge is an elephant, after a rival called them a white elephant in 1902.'],
  },
  'houston-astros': {
    text: 'They won the World Series in 2017, then were found to have stolen the other teams’ signs with a camera and passed them on by banging a bin. They won again in 2022.',
    home: 'Daikin Park, Houston, Texas', began: '1962, as the Colt .45s', titles: '2, the last in 2022', at: [29.76, -95.36],
    know: ['Their old home, the Astrodome, was the first indoor baseball ground. Astroturf was made for it.'],
    remember: 'Astros for the astronauts: NASA’s Mission Control is in Houston.',
  },
  'los-angeles-angels': {
    text: 'Shohei Ohtani and Mike Trout, the two best players in the game, played here together for six seasons, and never reached the play-offs.',
    home: 'Angel Stadium, Anaheim, California', began: '1961', titles: '1, in 2002', at: [33.80, -117.88],
    know: ['Their first owner was Gene Autry, the singing cowboy.', 'They play not in Los Angeles but in Anaheim, near Disneyland.'],
    remember: 'Los Angeles is Spanish for the angels.',
  },
  'seattle-mariners': {
    text: 'The only team never to have played in a World Series. In 2001 they won 116 games, and still didn’t get there.',
    home: 'T-Mobile Park, Seattle, Washington', began: '1977', titles: 'None: never in one', at: [47.59, -122.33],
    know: ['Ichiro Suzuki, from Japan, had 262 hits in 2004, a record.', 'Ken Griffey and his son of the same name played for them together, and hit home runs one after the other.'],
    remember: 'A mariner is a sailor, and Seattle is a port.',
  },
  'texas-rangers': {
    text: 'They were one strike from winning the World Series of 2011, twice in one night, and lost it. They finally won in 2023.',
    home: 'Globe Life Field, Arlington, Texas', began: '1961, as the Washington Senators', titles: '1, in 2023', at: [32.75, -97.08],
    know: ['George W. Bush was one of the owners before he became governor of Texas.'],
    remember: 'The Texas Rangers are the state’s own police.',
  },
  'atlanta-braves': {
    text: 'They finished top of their division every full season from 1991 to 2005, but only one World Series in that time. Hank Aaron broke Babe Ruth’s home run record here in 1974.',
    home: 'Truist Park, Cumberland, Georgia', began: '1871, in Boston', titles: '4, the last in 2021', at: [33.89, -84.47],
    know: ['They’re the only team to have won the World Series in three cities: Boston, Milwaukee and Atlanta.'],
  },
  'miami-marlins': {
    text: 'They’ve never finished top of their division, but they’ve won the World Series twice. Each time they sold most of the winning team soon afterwards.',
    home: 'LoanDepot Park, Miami, Florida', began: '1993, as the Florida Marlins', titles: '2, the last in 2003', at: [25.78, -80.22],
    know: ['A fan reached out for a ball in Chicago in 2003, and the Cubs, who were nearly through, fell apart against them.'],
    remember: 'Marlin are big game fish, caught off Miami.',
  },
  'new-york-mets': {
    text: 'One of the worst teams ever in 1962, when they lost 120 games. Seven years later, the Miracle Mets won the World Series.',
    home: 'Citi Field, Queens, New York', began: '1962', titles: '2, the last in 1986', at: [40.76, -73.85],
    know: ['In 1986 they were one strike from losing, until the ball rolled through a Boston player’s legs.', 'Their orange and blue come from the two teams that had left New York, the Giants and the Dodgers.'],
    remember: 'Mets is short for the Metropolitans.',
  },
  'philadelphia-phillies': {
    text: 'They’ve lost more games than any other professional team in any sport: over 11,000. They’ve won the World Series twice.',
    home: 'Citizens Bank Park, Philadelphia, Pennsylvania', began: '1883', titles: '2, the last in 2008', at: [39.91, -75.17],
    know: ['They waited 97 years for the first one, in 1980.', 'Their mascot, a big green creature, is called the Phillie Phanatic.'],
  },
  'washington-nationals': {
    text: 'They began as the Montreal Expos, and moved in 2005. In 2019 they won the World Series, and all four of their wins were away from home.',
    home: 'Nationals Park, Washington, D.C.', began: '1969, as the Montreal Expos', titles: '1, in 2019', at: [38.87, -77.01],
    know: ['People dressed as presidents run a race during each home game.', 'Teddy Roosevelt lost it more than 500 times before he won.'],
    remember: 'Washington is the nation’s capital.',
  },
  'chicago-cubs': {
    text: 'They won in 1908 and then not until 2016, the longest wait in American sport. A man who was turned away with his goat in 1945 was said to have cursed them.',
    home: 'Wrigley Field, Chicago, Illinois', began: '1870, as the White Stockings', titles: '3, the last in 2016', at: [41.95, -87.66],
    know: ['Ivy grows on the wall of the outfield, and balls get lost in it.', 'The ground had no floodlights until 1988.'],
    remember: 'Cubs are baby bears: Chicago has both.',
  },
  'cincinnati-reds': {
    text: 'The city had the first openly professional team, in 1869. In the 1970s the Reds, with Pete Rose and Johnny Bench, were called the Big Red Machine.',
    home: 'Great American Ball Park, Cincinnati, Ohio', began: '1881', titles: '5, the last in 1990', at: [39.10, -84.51],
    know: ['Rose, who has more hits than anyone, was banned for betting on his own team.', 'They called themselves the Redlegs in the 1950s, when reds meant communists.'],
  },
  'milwaukee-brewers': {
    text: 'They waited until 2026 for their first World Series, when they beat Tampa Bay. They had lost the only other one they reached, in 1982.',
    home: 'American Family Field, Milwaukee, Wisconsin', began: '1969, as the Seattle Pilots', titles: '1, in 2026', at: [43.03, -87.97],
    know: ['They spent one season in Seattle, went bankrupt, and moved six days before the next.', 'People dressed as sausages race round the field in every home game.'],
    remember: 'Milwaukee was the beer capital of America.',
  },
  'pittsburgh-pirates': {
    text: 'They played in the first World Series, in 1903. Roberto Clemente, who won two with them, died in 1972 in a plane taking help to an earthquake in Nicaragua.',
    home: 'PNC Park, Pittsburgh, Pennsylvania', began: '1882', titles: '5, the last in 1979', at: [40.45, -80.01],
    know: ['The World Series of 1960 is the only one won with a home run in the last inning of the last game.', 'They once had 20 losing seasons in a row.'],
    remember: 'They were called pirates in 1890 for taking another club’s player.',
  },
  'st-louis-cardinals': {
    text: 'Second only to the Yankees. In 2011 they were twice one strike from losing the World Series, and won it.',
    home: 'Busch Stadium, St. Louis, Missouri', began: '1882', titles: '11, the last in 2011', at: [38.62, -90.19],
    know: ['Stan Musial had exactly as many hits at home as away: 1,815 of each.', 'The name came from the red of their uniforms, and the bird followed later.'],
  },
  'arizona-diamondbacks': {
    text: 'Champions in only their fourth season, faster than any other new team. They beat the Yankees with a hit in the last inning.',
    home: 'Chase Field, Phoenix, Arizona', began: '1998', titles: '1, in 2001', at: [33.45, -112.07],
    know: ['There’s a swimming pool beyond the outfield.', 'Randy Johnson hit a bird with the ball by accident in 2001.'],
    remember: 'The diamondback is a desert rattlesnake, and baseball is played on a diamond.',
  },
  'colorado-rockies': {
    text: 'They play so high up, in thin air, that the ball flies further and there are more runs. They reached one World Series, in 2007, by winning 21 of 22 games.',
    home: 'Coors Field, Denver, Colorado', began: '1993', titles: 'None: one lost', at: [39.76, -104.99],
    know: ['They keep the balls in a damp store so that they don’t fly so far.', 'A row of purple seats marks one mile above sea level.', 'They’ve never won their division.'],
  },
  'los-angeles-dodgers': {
    text: 'They came from Brooklyn in 1958. Jackie Robinson, who played for them from 1947, was the first black player in the major leagues in modern times. Shohei Ohtani has won two World Series with them.',
    home: 'Dodger Stadium, Los Angeles, California', began: '1883, in Brooklyn', titles: '9, the last in 2025', at: [34.07, -118.24],
    know: ['Robinson’s number, 42, isn’t used by any team.', 'In 2025 they were the first team in 25 years to win two years running.'],
    remember: 'People in Brooklyn had to dodge the trams.',
  },
  'san-diego-padres': {
    text: 'Two World Series, and both lost. Tony Gwynn, one of the best hitters ever, spent all 20 seasons here.',
    home: 'Petco Park, San Diego, California', began: '1969', titles: 'None: two lost', at: [32.71, -117.16],
    know: ['The corner of an old warehouse is one of the posts of their ground.'],
    remember: 'Padres are Spanish priests, who founded the first mission in California at San Diego.',
  },
  'san-francisco-giants': {
    text: 'They won three World Series in five years, from 2010 to 2014. They came from New York in 1958, along with Willie Mays.',
    home: 'Oracle Park, San Francisco, California', began: '1883, in New York', titles: '8, the last in 2014', at: [37.78, -122.39],
    know: ['Barry Bonds hit 73 home runs in 2001, a record, and 762 in all.', 'Some home runs land in the bay, where people wait in kayaks.'],
  },
};
