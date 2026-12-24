// The NBA learning page: what to say about each team in the quiz (quizzes/nba/data.js), by its id.
//
//   text      a short summary, in our own words
//   home      its ground and where that is
//   began     when it was founded
//   titles    Titles won, up to December 2026
//   at        latitude and longitude of its ground
//   know      a fact or two worth knowing
//   remember  a way to remember it, if there's a good one
//
// After a change: npm run check-learn

export const NBA_TEAMS = {
  'boston-celtics': {
    text: 'More titles than any other team. Bill Russell won 11 of them in 13 seasons, and Larry Bird three more in the 1980s.',
    home: 'TD Garden, Boston, Massachusetts', began: '1946', titles: '18, the last in 2024', at: [42.37, -71.06],
    know: ['They play on a floor made of oak squares.', 'They won eight titles in a row, from 1959 to 1966.'],
    remember: 'Boston is America’s most Irish city: green, and a shamrock.',
  },
  'brooklyn-nets': {
    text: 'They were the New Jersey Nets until 2012, and before that played on Long Island, where Julius Erving won them two titles in the ABA, a rival league.',
    home: 'Barclays Center, Brooklyn, New York', began: '1967, as the New Jersey Americans', titles: 'None in the NBA, but two in the ABA', at: [40.68, -73.975],
    know: ['The rapper Jay-Z owned a small part of them, and helped to design the black and white badge.'],
    remember: 'They rhyme with the Jets and the Mets.',
  },
  'new-york-knicks': {
    text: 'One of the most valuable teams in the game, in its most famous arena. They won in 1970 and 1973, then waited 53 years to win again.',
    home: 'Madison Square Garden, New York', began: '1946', titles: '3, the last in 2026', at: [40.75, -73.99],
    know: ['Knicks is short for Knickerbockers, a name for the Dutch settlers of New York and their baggy trousers.', 'The film director Spike Lee sits by the court.'],
  },
  'philadelphia-76ers': {
    text: 'Wilt Chamberlain, Julius Erving and Allen Iverson all starred here. They lost on purpose for years to get better young players, a plan they called the Process.',
    home: 'Xfinity Mobile Arena, Philadelphia, Pennsylvania', began: '1946, as the Syracuse Nationals', titles: '3, the last in 1983', at: [39.90, -75.17],
    know: ['In 1973 they won only nine games of 82, the fewest in a full season.'],
    remember: 'Independence was declared in Philadelphia in 1776.',
  },
  'toronto-raptors': {
    text: 'The only NBA team outside the United States. They won the title in 2019, with Kawhi Leonard in his one season there.',
    home: 'Scotiabank Arena, Toronto, Ontario', began: '1995', titles: '1, in 2019', at: [43.64, -79.38],
    know: ['They were named soon after the film Jurassic Park, and fans outside the arena stand in Jurassic Park.'],
    remember: 'Jurassic Park came out in 1993, the year Toronto was given its team.',
  },
  'chicago-bulls': {
    text: 'Michael Jordan’s team. He won six finals out of six with them in the 1990s, with Scottie Pippen beside him and Phil Jackson as coach.',
    home: 'United Center, Chicago, Illinois', began: '1966', titles: '6, the last in 1998', at: [41.88, -87.67],
    know: ['The badge has hardly changed since 1966.', 'In 1995–96 they won 72 games and lost 10.'],
    remember: 'Chicago was the centre of America’s cattle and meat trade.',
  },
  'cleveland-cavaliers': {
    text: 'LeBron James grew up nearby, left for Miami, and came home to win them the title in 2016. They were 3–1 down in the final, which nobody had ever come back from.',
    home: 'Rocket Arena, Cleveland, Ohio', began: '1970', titles: '1, in 2016', at: [41.50, -81.69],
    know: ['They lost 26 games in a row in the first season after he left.'],
  },
  'detroit-pistons': {
    text: 'Tough teams with few big stars. The Bad Boys of Isiah Thomas won two titles running, and Detroit beat a Lakers side full of famous names in 2004.',
    home: 'Little Caesars Arena, Detroit, Michigan', began: '1937, in Fort Wayne, Indiana', titles: '3, the last in 2004', at: [42.34, -83.055],
    know: ['In 2004 a fight with Indiana’s players spread into the crowd. It’s called the Malice at the Palace.', 'They were named after the piston factory of their first owner, before they came to Detroit.'],
    remember: 'Pistons for the Motor City.',
  },
  'indiana-pacers': {
    text: 'From the state most in love with basketball. They won three titles in the ABA, a rival league, and lost the NBA final in seven games in 2025.',
    home: 'Gainbridge Fieldhouse, Indianapolis, Indiana', began: '1967', titles: 'None in the NBA, but three in the ABA', at: [39.76, -86.16],
    know: ['Reggie Miller once scored eight points in about nine seconds, in New York.', 'In 1977 they raised money with a television show to stay in business.'],
    remember: 'The name comes partly from the pace car of the Indianapolis 500.',
  },
  'milwaukee-bucks': {
    text: 'Kareem Abdul-Jabbar won them a title in only their third season. The second took 50 years, when Giannis Antetokounmpo scored 50 points in the last game.',
    home: 'Fiserv Forum, Milwaukee, Wisconsin', began: '1968', titles: '2, the last in 2021', at: [43.05, -87.92],
    know: ['Antetokounmpo, from Greece, sold watches and sunglasses on the streets of Athens as a boy.'],
    remember: 'Bucks are deer, which are hunted all over Wisconsin.',
  },
  'atlanta-hawks': {
    text: 'They won their only title in 1958, in St Louis. In the 1980s Dominique Wilkins, the Human Highlight Film, thrilled crowds in Atlanta.',
    home: 'State Farm Arena, Atlanta, Georgia', began: '1946, as the Buffalo Bisons', titles: '1, in 1958', at: [33.76, -84.395],
    know: ['They drafted Bill Russell, then traded him to Boston. He won 11 titles there.'],
  },
  'charlotte-hornets': {
    text: 'They have never got as far as a conference final. Michael Jordan owned most of the team from 2010 to 2023.',
    home: 'Spectrum Center, Charlotte, North Carolina', began: '1988', titles: 'None', at: [35.23, -80.84],
    know: ['The first Hornets moved to New Orleans in 2002. Charlotte got a new team, the Bobcats, which took the old name back in 2014.', 'They drafted Kobe Bryant in 1996, and traded him at once.'],
    remember: 'A British general called Charlotte a hornets’ nest in the War of Independence.',
  },
  'miami-heat': {
    text: 'They won with Dwyane Wade and Shaquille O’Neal, then twice with Wade, LeBron James and Chris Bosh, who reached four finals in four years.',
    home: 'Kaseya Center, Miami, Florida', began: '1988', titles: '3, the last in 2013', at: [25.78, -80.19],
    know: ['Ray Allen’s three-pointer with five seconds left saved them in the final of 2013.', 'They reached the final of 2023 from the last play-off place.'],
  },
  'orlando-magic': {
    text: 'Shaquille O’Neal took them to the final at 23, and Dwight Howard in 2009. They lost both.',
    home: 'Kia Center, Orlando, Florida', began: '1989', titles: 'None: two finals lost', at: [28.54, -81.38],
    know: ['They won just one of the nine games they’ve played in finals.'],
    remember: 'Magic for the Magic Kingdom at Disney World, close by.',
  },
  'washington-wizards': {
    text: 'They were the Bullets until 1997, when the owner decided the name was wrong for a city with so many shootings. They won their one title in 1978.',
    home: 'Capital One Arena, Washington, D.C.', began: '1961, as the Chicago Packers', titles: '1, in 1978', at: [38.90, -77.02],
    know: ['Michael Jordan played his last two seasons here, at nearly 40.'],
    remember: 'Wizards and Washington both begin with W.',
  },
  'denver-nuggets': {
    text: 'Nikola Jokić, a centre from Serbia who was picked 41st, made them champions in 2023.',
    home: 'Ball Arena, Denver, Colorado', began: '1967, as the Denver Rockets', titles: '1, in 2023', at: [39.75, -105.01],
    know: ['Jokić was picked during a television advert for tacos.', 'When they beat Seattle in 1994, it was the first time the last team in the play-offs had knocked out the first.'],
    remember: 'Gold nuggets, from Colorado’s gold rush.',
  },
  'minnesota-timberwolves': {
    text: 'Kevin Garnett came straight from school and stayed 12 years. They reached the last four in 2004, 2024 and 2025.',
    home: 'Target Center, Minneapolis, Minnesota', began: '1989', titles: 'None: never in the final', at: [44.98, -93.28],
    know: ['Minnesota has more wolves than any other state but Alaska.', 'The city’s first team, the Lakers, had left in 1960.'],
  },
  'oklahoma-city-thunder': {
    text: 'They were the Seattle SuperSonics until 2008. Shai Gilgeous-Alexander led a very young team to the title in 2025.',
    home: 'Paycom Center, Oklahoma City, Oklahoma', began: '1967, in Seattle', titles: '2, the last in 2025', at: [35.46, -97.52],
    know: ['Kevin Durant, Russell Westbrook and James Harden were all young players here together, and lost the final of 2012.'],
    remember: 'Oklahoma is in Tornado Alley, where the storms are.',
  },
  'portland-trail-blazers': {
    text: 'Champions once, in 1977, with Bill Walton. They’re also known for picking Sam Bowie in 1984, one place before Chicago took Michael Jordan.',
    home: 'Moda Center, Portland, Oregon', began: '1970', titles: '1, in 1977', at: [45.53, -122.67],
    know: ['They sold out every home game from 1977 to 1995.'],
    remember: 'Settlers followed the Oregon Trail to get there.',
  },
  'utah-jazz': {
    text: 'Karl Malone and John Stockton played together here for 18 years and reached two finals. Michael Jordan’s Bulls won both.',
    home: 'Delta Center, Salt Lake City, Utah', began: '1974, in New Orleans', titles: 'None: two finals lost', at: [40.77, -111.90],
    know: ['Stockton holds the records for passes that set up baskets and for steals.'],
    remember: 'Jazz is New Orleans music: the name moved with the team.',
  },
  'golden-state-warriors': {
    text: 'Stephen Curry changed the game by scoring from far out. He won four titles here between 2015 and 2022, along with Klay Thompson and Draymond Green.',
    home: 'Chase Center, San Francisco, California', began: '1946, in Philadelphia', titles: '7, the last in 2022', at: [37.77, -122.39],
    know: ['They won 73 games in 2015–16, a record, and then lost the final.', 'Wilt Chamberlain scored 100 points in a game for them in 1962, when they were in Philadelphia.'],
    remember: 'They’re the only team named after a state’s nickname: California is the Golden State.',
  },
  'la-clippers': {
    text: 'For years the poor neighbours of the Lakers, whose arena they shared until 2024. They’ve still never reached a final.',
    home: 'Intuit Dome, Inglewood, California', began: '1970, as the Buffalo Braves', titles: 'None: never in the final', at: [33.945, -118.34],
    know: ['They got their name in San Diego, after the sailing ships in its harbour.', 'Steve Ballmer, who used to run Microsoft, bought them for 2 billion dollars in 2014.'],
  },
  'los-angeles-lakers': {
    text: 'The most glamorous team in the game, from Magic Johnson and Kareem Abdul-Jabbar to Shaquille O’Neal, Kobe Bryant and LeBron James.',
    home: 'Crypto.com Arena, Los Angeles, California', began: '1946, as the Detroit Gems', titles: '17, the last in 2020', at: [34.04, -118.27],
    know: ['In 1971–72 they won 33 games in a row, still the record.', 'Bryant scored 81 points in a game in 2006.'],
    remember: 'There aren’t many lakes in Los Angeles: they came from Minneapolis, in the Land of 10,000 Lakes.',
  },
  'phoenix-suns': {
    text: 'Three finals, and three defeats. The first, in 1976, had a game with three periods of extra time that some call the greatest ever.',
    home: 'Mortgage Matchup Center, Phoenix, Arizona', began: '1968', titles: 'None: three finals lost', at: [33.45, -112.07],
    know: ['They lost a coin toss in 1969 for the first pick, who was Kareem Abdul-Jabbar.'],
    remember: 'Phoenix has about 300 sunny days a year.',
  },
  'sacramento-kings': {
    text: 'One of the oldest teams, and long one of the least lucky. They went 16 years without reaching the play-offs, until 2023.',
    home: 'Golden 1 Center, Sacramento, California', began: '1923, in Rochester, New York', titles: '1, in 1951', at: [38.58, -121.50],
    know: ['They light a purple beam into the sky each time they win.', 'They were the Cincinnati Royals, then the Kansas City Kings.'],
    remember: 'They were the Royals before they were the Kings.',
  },
  'dallas-mavericks': {
    text: 'Dirk Nowitzki, from Germany, stayed for 21 seasons and beat LeBron James’s Miami for the title in 2011.',
    home: 'American Airlines Center, Dallas, Texas', began: '1980', titles: '1, in 2011', at: [32.79, -96.81],
    know: ['In 2025 they shocked everyone by trading Luka Dončić, their young star, to the Lakers.'],
    remember: 'A maverick is a calf with no brand, a Texan word.',
  },
  'houston-rockets': {
    text: 'Hakeem Olajuwon, from Nigeria, won them two titles running, while Michael Jordan was mostly away playing baseball.',
    home: 'Toyota Center, Houston, Texas', began: '1967, in San Diego', titles: '2, the last in 1995', at: [29.75, -95.36],
    know: ['Yao Ming, who was 2.29 metres tall, made them the best-known team in China.'],
    remember: 'Houston has NASA’s Mission Control, though they brought the name from San Diego.',
  },
  'memphis-grizzlies': {
    text: 'They began in Vancouver, where there are bears, and kept the name in Tennessee, where there are no grizzlies.',
    home: 'FedExForum, Memphis, Tennessee', began: '1995, in Vancouver', titles: 'None: never in the final', at: [35.14, -90.05],
    know: ['In 2021 they beat Oklahoma City by 73 points, the biggest win in the NBA.'],
    remember: 'They came from Canada, and so did the bear.',
  },
  'new-orleans-pelicans': {
    text: 'They were the Hornets, who came from Charlotte, and took a new name in 2013. They’ve twice had the first pick of the best young players: Anthony Davis and Zion Williamson.',
    home: 'Smoothie King Center, New Orleans, Louisiana', began: '2002', titles: 'None: never in the final', at: [29.95, -90.08],
    know: ['After Hurricane Katrina they played for two seasons in Oklahoma City.'],
    remember: 'The brown pelican is Louisiana’s state bird.',
  },
  'san-antonio-spurs': {
    text: 'Five titles between 1999 and 2014, all with Tim Duncan as the star and Gregg Popovich as coach. They reached the final again in 2026, with Victor Wembanyama.',
    home: 'Frost Bank Center, San Antonio, Texas', began: '1967, as the Dallas Chaparrals', titles: '5, the last in 2014', at: [29.43, -98.44],
    know: ['Popovich coached them for 29 seasons and won more games than any other coach.', 'Every February the rodeo takes over their arena, and they go away for weeks.'],
    remember: 'Spurs for cowboys.',
  },
};
