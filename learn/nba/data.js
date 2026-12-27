// The NBA learning page: what to say about each team in the quiz (quizzes/nba/data.js), by its id.
//
//   text      a short summary, in our own words
//   home      its ground and where that is
//   began     when it was founded
//   titles    Titles won, up to December 2026
//   at        latitude and longitude of its ground
//   stories   [title, text], each a story that makes sense on its own
//   fits      where the team fits in: what came before and after, and its rivals
//   know      something that the stories leave out (optional)
//   remember  a way to remember it, if there's a good one
//
// After a change: npm run check-learn

export const NBA_TEAMS = {
  'boston-celtics': {
    text: 'The Boston Celtics are a basketball team from Massachusetts. They’ve been champions 18 times, more than any other team. The title goes to the winners of the NBA, the top league, which ends with a final of up to seven games.',
    stories: [
      ['Bill Russell, who won 11 titles', 'Bill Russell was a centre who changed the game by defending: he jumped to block shots, and tapped the ball to a teammate instead of knocking it out. He joined the Celtics in 1956 and won 11 titles in 13 seasons, eight of them in a row. For the last two he was the coach as well, the first black head coach in the league. No player in any big American sport has won more.'],
      ['Larry Bird and Magic Johnson', 'Larry Bird, from a small town in Indiana, and Magic Johnson of the Los Angeles Lakers came into the league in the same year, 1979. Bird was quiet and Johnson was all smiles. Their teams met in three finals in the 1980s, and people who had never watched basketball tuned in. Bird won three titles with Boston. The two became close friends.'],
    ],
    fits: 'Red Auerbach coached the Celtics to nine titles and then ran the club for decades, lighting a cigar each time a win was safe. After Bird they waited until 2008 for another title, and until 2024 for the one after that, with Jayson Tatum and Jaylen Brown. The Lakers, with 17, are their great rivals.',
    know: ['They play on a floor made of oak squares.'],
    home: 'TD Garden, Boston, Massachusetts', began: '1946', titles: '18, the last in 2024', at: [42.37, -71.06],
    remember: 'Boston is America’s most Irish city: green, and a shamrock.',
  },
  'brooklyn-nets': {
    text: 'The Brooklyn Nets are a basketball team from New York. They were the New Jersey Nets until 2012, and have never won the NBA title. The title goes to the winners of the NBA, the top league, which ends with a final of up to seven games.',
    stories: [
      ['Julius Erving, called Dr. J', 'Julius Erving, called Dr. J, played as if he could walk on air, and made the slam dunk (pushing the ball down through the hoop) an art. He won two titles for the Nets, in 1974 and 1976, in the ABA, a rival league with a red, white and blue ball. When the Nets joined the NBA in 1976 they had to pay so much to New York’s other team, the Knicks, that they sold Erving to Philadelphia.'],
      ['Why three stars won nothing', 'Kevin Durant and Kyrie Irving chose Brooklyn in 2019, and James Harden joined them in 2021. All three were among the best players in the world. They were hardly ever fit or allowed to play at the same time, and appeared together in only 16 games. In the play-offs (the knockout rounds) of 2021 Durant hit a shot that would have beaten Milwaukee, but his toe was on the line. All three had left by 2023.'],
    ],
    fits: 'In New Jersey the Nets had reached two finals running, in 2002 and 2003, with Jason Kidd, and lost both. The move to Brooklyn gave that part of the city its first big team since the baseball Dodgers left in 1957. The Knicks, across the river, are their neighbours.',
    know: ['The rapper Jay-Z owned a small part of them, and helped to design the black and white badge.'],
    home: 'Barclays Center, Brooklyn, New York', began: '1967, as the New Jersey Americans', titles: 'None in the NBA, but two in the ABA', at: [40.68, -73.975],
    remember: 'They rhyme with the Jets and the Mets.',
  },
  'new-york-knicks': {
    text: 'The New York Knicks are a basketball team who play at Madison Square Garden, the most famous arena in the game. They’ve won three titles, the last in 2026. The title goes to the winners of the NBA, the top league, which ends with a final of up to seven games.',
    stories: [
      ['The injured captain who won them a title', 'Willis Reed, the Knicks’ captain, had torn a muscle in his thigh, and nobody thought he could play in the last game of the final of 1970 against the Lakers. Just before the start he limped onto the court, and the crowd roared. He scored the first two baskets and hardly moved again. It was enough. Walt Frazier did the rest, and the Knicks won their first title.'],
      ['Their 53-year wait for a title', 'The Knicks won again in 1973 and then waited. Patrick Ewing took them to the final of 1994, which they lost in seven games. After that came years of bad luck and bad decisions. Jalen Brunson, a small guard whose father had played for the team, joined in 2022 and turned them round. In 2026 they beat San Antonio in the final, and won their first title for 53 years.'],
    ],
    fits: 'The Knicks have been in the league since it began in 1946, and only they and Boston have stayed in the same city all that time. In the 1990s Michael Jordan’s Chicago knocked them out again and again. Boston, Brooklyn and Philadelphia are their neighbours and rivals.',
    know: ['Knicks is short for Knickerbockers, a name for the Dutch settlers of New York and their baggy trousers.', 'The film director Spike Lee sits by the court.'],
    home: 'Madison Square Garden, New York', began: '1946', titles: '3, the last in 2026', at: [40.75, -73.99],
  },
  'philadelphia-76ers': {
    text: 'The Philadelphia 76ers are a basketball team from Pennsylvania, called the Sixers for short. They’ve won three titles, the last in 1983. The title goes to the winners of the NBA, the top league, which ends with a final of up to seven games.',
    stories: [
      ['How they won the title of 1983', 'Julius Erving had lost three finals with Philadelphia when Moses Malone, a giant centre, joined him in 1982. Before the play-offs (the knockout rounds) Malone was asked how they’d go, and said that they’d win every round in four games. They lost just one game on the way, and beat the Lakers 4–0 in the final.'],
      ['Why they lost games on purpose', 'The Sixers were neither good nor bad in 2013, and Sam Hinkie, who ran the team, thought that was the worst place to be. The worst teams get the first choice of new players. So he sold his best men and let the team lose, and in 2015–16 it won only ten games of 82. Fans chanted that they trusted the process. It brought Joel Embiid, who was voted the league’s best player in 2023, but no title.'],
    ],
    fits: 'The team began as the Syracuse Nationals, champions in 1955, and moved in 1963, after Philadelphia’s first team, the Warriors, had gone to California. The name marks 1776, when the Declaration of Independence was signed in the city. In 2001 Allen Iverson, one of the smallest stars in the game, carried them to the final. Boston are their old rivals.',
    know: ['In 1973 they won only nine games of 82, the fewest in a full season.'],
    home: 'Xfinity Mobile Arena, Philadelphia, Pennsylvania', began: '1946, as the Syracuse Nationals', titles: '3, the last in 1983', at: [39.90, -75.17],
    remember: 'Independence was declared in Philadelphia in 1776.',
  },
  'toronto-raptors': {
    text: 'The Toronto Raptors are a basketball team from Canada, the only one in the NBA from outside the United States. They won the title in 2019. The title goes to the winners of the NBA, the top league, which ends with a final of up to seven games.',
    stories: [
      ['The shot that bounced four times', 'Kawhi Leonard joined the Raptors in 2018 for what turned out to be one season. In the last game of a play-off (a knockout tie) with Philadelphia the score was level with four seconds left. Leonard ran to the corner and shot over a man more than seven feet tall. The ball hit the rim, bounced four times, and dropped in. No last game of a play-off had ever been won like that before.'],
      ['How they won the title', 'The Raptors reached the final of 2019 against Golden State, champions in three of the four years before. Golden State’s Kevin Durant and Klay Thompson were both hurt, and the Raptors won in six games. Crowds had filled the squares of cities right across Canada to watch. More than a million people came to the parade in Toronto.'],
    ],
    fits: 'The Raptors began in 1995 along with another Canadian team, Vancouver, who soon left for Memphis. Vince Carter, whose dunks (pushing the ball down through the hoop) made him famous, was their first star. LeBron James’s Cleveland knocked them out three years running before the title. Leonard left for Los Angeles three weeks after winning it.',
    know: ['They were named soon after the film Jurassic Park, and fans outside the arena stand in Jurassic Park.'],
    home: 'Scotiabank Arena, Toronto, Ontario', began: '1995', titles: '1, in 2019', at: [43.64, -79.38],
    remember: 'Jurassic Park came out in 1993, the year Toronto was given its team.',
  },
  'chicago-bulls': {
    text: 'The Chicago Bulls are a basketball team from Illinois, known all over the world as Michael Jordan’s team. They won six titles in the 1990s. The title goes to the winners of the NBA, the top league, which ends with a final of up to seven games.',
    stories: [
      ['How Michael Jordan won six titles', 'Michael Jordan joined the Bulls in 1984. With Scottie Pippen beside him and Phil Jackson as coach he won three titles running, from 1991. Then his father was murdered, and Jordan stopped playing to try baseball. He came back in 1995 with a two-word message, “I’m back”, and won three more titles in a row. The Bulls never lost a final with him.'],
      ['Michael Jordan’s last shot for Chicago', 'The Bulls were a point behind Utah near the end of the sixth game of the final of 1998. Michael Jordan took the ball from Karl Malone’s hands, went up the court, moved his man out of the way and scored with five seconds left. It was his last shot for Chicago. The owners broke up the team that summer.'],
    ],
    fits: 'The Bulls had won nothing before Jordan, whom two other teams had passed over when they chose new players in 1984. Detroit used to knock them out by being rough with him. Since 1998 they’ve come close only once, with Derrick Rose in 2011, before his knee gave way. The Knicks and Detroit are their old rivals.',
    know: ['The badge has hardly changed since 1966.'],
    home: 'United Center, Chicago, Illinois', began: '1966', titles: '6, the last in 1998', at: [41.88, -87.67],
    remember: 'Chicago was the centre of America’s cattle and meat trade.',
  },
  'cleveland-cavaliers': {
    text: 'The Cleveland Cavaliers are a basketball team from Ohio. They won their only title in 2016, with LeBron James, who grew up nearby. The title goes to the winners of the NBA, the top league, which ends with a final of up to seven games.',
    stories: [
      ['Why LeBron James left, and came back', 'LeBron James was born in Akron, half an hour from Cleveland, and joined the Cavaliers straight from school in 2003. In 2010 he said on live television, in a show called The Decision, that he was leaving for Miami. Fans burned his shirts in the street. Four years and two titles later he wrote that he was coming home.'],
      ['How they won the title of 2016', 'The Cavaliers were 3–1 down in the final of 2016 against Golden State, who had won a record 73 games. Nobody had ever come back from that in a final. They levelled at 3–3. With under two minutes left in the last game LeBron James ran the length of the court and blocked a certain basket against the board. Kyrie Irving then hit the winning shot. It was the city’s first title in any big sport for 52 years.'],
    ],
    fits: 'In the 1980s and 1990s the Cavaliers had a good team that kept running into Michael Jordan’s Chicago. They met Golden State in four finals running, from 2015 to 2018, and won one. James left again in 2018, for the Lakers. Detroit and Indiana are their neighbours.',
    know: ['They lost 26 games in a row in the first season after he left.'],
    home: 'Rocket Arena, Cleveland, Ohio', began: '1970', titles: '1, in 2016', at: [41.50, -81.69],
  },
  'detroit-pistons': {
    text: 'The Detroit Pistons are a basketball team from Michigan, known for tough defending. They’ve won three titles. The title goes to the winners of the NBA, the top league, which ends with a final of up to seven games.',
    stories: [
      ['The rough team that won two titles', 'Isiah Thomas was a small, smiling guard and a fierce competitor. With him the Pistons of the late 1980s knocked opponents about so much that they were called the Bad Boys. They had special rules for stopping Michael Jordan, most of which came down to pushing him over. They won the title in 1989 and 1990. When Chicago beat them at last, in 1991, most of them walked off without shaking hands.'],
      ['How they won the title of 2004', 'The Los Angeles Lakers had four famous names in the final of 2004, among them Shaquille O’Neal and Kobe Bryant. Detroit had none. But Ben Wallace, whom no team had chosen, ruled the space under the basket, and Chauncey Billups never missed when it mattered. Detroit won by four games to one. It’s still one of the biggest surprises in a final.'],
    ],
    fits: 'The team began in Fort Wayne, Indiana, where the owner, Fred Zollner, made pistons, and moved to the car-making city in 1957. The name suited it even better. In 2023–24 they lost 28 games in a row, but two years later, with Cade Cunningham, they were among the best again. Chicago, Cleveland and Indiana are their neighbours.',
    know: ['In 2004 a fight with Indiana’s players spread into the crowd. It’s called the Malice at the Palace.'],
    home: 'Little Caesars Arena, Detroit, Michigan', began: '1937, in Fort Wayne, Indiana', titles: '3, the last in 2004', at: [42.34, -83.055],
    remember: 'Pistons for the Motor City.',
  },
  'indiana-pacers': {
    text: 'The Indiana Pacers are a basketball team from the state that loves the game most. They’ve reached the NBA final twice and lost both times. The title goes to the winners of the NBA, the top league, which ends with a final of up to seven games.',
    stories: [
      ['Reggie Miller’s eight points in nine seconds', 'Reggie Miller was a thin man who could shoot from anywhere, and loved to be hated in New York. In a play-off (a knockout tie) there in May 1995 the Pacers were six points behind with less than 19 seconds to go. Miller scored a long shot, stole the ball, scored another, and then two free shots: eight points in about nine seconds. The Pacers won, and he argued with the film director Spike Lee across the court.'],
      ['How they nearly won in 2025', 'Tyrese Haliburton hit a winning or levelling shot in the last seconds in each of the four rounds of the play-offs of 2025. The Pacers, whom nobody had expected, took Oklahoma City to a seventh game in the final. Haliburton had been playing on a sore leg. Early in that last game his Achilles tendon snapped, and they lost.'],
    ],
    fits: 'The Pacers were the best team in the ABA, a rival league, and won it three times in the 1970s before they joined the NBA in 1976. They had to hold a television appeal in 1977 to stay alive. Their first NBA final was in 2000, with Miller, against the Lakers. The Knicks are their fiercest rivals, whom they beat again in 2024 and 2025.',
    home: 'Gainbridge Fieldhouse, Indianapolis, Indiana', began: '1967', titles: 'None in the NBA, but three in the ABA', at: [39.76, -86.16],
    remember: 'The name comes partly from the pace car of the Indianapolis 500.',
  },
  'milwaukee-bucks': {
    text: 'The Milwaukee Bucks are a basketball team from Wisconsin. They’ve won two titles, 50 years apart, in 1971 and 2021. The title goes to the winners of the NBA, the top league, which ends with a final of up to seven games.',
    stories: [
      ['The coin toss that made them champions', 'The Bucks and Phoenix, both new teams, had finished last in 1969, and tossed a coin for the first choice of new players. Phoenix called heads. It came down tails, and the Bucks took Kareem Abdul-Jabbar, then called Lew Alcindor. He could score with a hook shot from so high that nobody could block it. In only their third season the Bucks were champions.'],
      ['How Giannis Antetokounmpo won them a title', 'Giannis Antetokounmpo was born in Athens to parents from Nigeria, and sold watches and sunglasses in the street to help his family. The Bucks chose him in 2013, when he was 18 and hardly anyone had heard of him. In the last game of the final of 2021 he scored 50 points against Phoenix, days after he had seemed to wreck his knee.'],
    ],
    fits: 'Abdul-Jabbar asked to leave in 1975, because he missed the life of a big city, and won five more titles with the Lakers. The Bucks were good in the 1980s, but Boston and Philadelphia always stood in the way. The team they beat in 2021 was Phoenix, who had lost that coin toss. Chicago, 90 miles south, are their neighbours.',
    home: 'Fiserv Forum, Milwaukee, Wisconsin', began: '1968', titles: '2, the last in 2021', at: [43.05, -87.92],
    remember: 'Bucks are deer, which are hunted all over Wisconsin.',
  },
  'atlanta-hawks': {
    text: 'The Atlanta Hawks are a basketball team from Georgia. They won their only title in 1958, when they played in St Louis. The title goes to the winners of the NBA, the top league, which ends with a final of up to seven games.',
    stories: [
      ['The great player they gave away', 'The Hawks had the right to choose Bill Russell in 1956, when they were in St Louis. They traded him to Boston for two good players instead. Boston won 11 titles with him. The Hawks did beat them once, in the final of 1958, when Russell was hurt. Bob Pettit scored 50 points in the last game, 19 of his team’s last 21.'],
      ['Dominique Wilkins and his dunks', 'Dominique Wilkins played for the Hawks for 12 seasons from 1982, and dunked (pushed the ball down through the hoop) with such power that he was called the Human Highlight Film. In the last game of a play-off (a knockout tie) in Boston in 1988 he scored 47 points, and Larry Bird of Boston answered with 20 in the last quarter alone. Boston won by two. People still watch it.'],
    ],
    fits: 'The Hawks began in 1946 in Buffalo, and passed through the area called the Tri-Cities, which gave them the name of a Native American leader, Black Hawk. They went on to Milwaukee and St Louis, and reached Atlanta in 1968. They haven’t been in a final since 1961. In 2021 Trae Young took them to the last four.',
    home: 'State Farm Arena, Atlanta, Georgia', began: '1946, as the Buffalo Bisons', titles: '1, in 1958', at: [33.76, -84.395],
  },
  'charlotte-hornets': {
    text: 'The Charlotte Hornets are a basketball team from North Carolina. They’ve never got further than the second round of the play-offs. The title goes to the winners of the NBA, the top league, which ends with a final of up to seven games.',
    stories: [
      ['Two teams called the Hornets', 'The first Hornets started in 1988 and filled their arena night after night. George Shinn, the owner, fell out with the city, and moved them to New Orleans in 2002. Two years later Charlotte got a new team, the Bobcats. In 2013 New Orleans gave up the name, and Charlotte took it back, along with the records of the first team.'],
      ['When Michael Jordan owned the team', 'Michael Jordan, who grew up in North Carolina, bought most of the team in 2010, the first former player to do that. It didn’t go well at first. In 2011–12 the Bobcats won seven games and lost 59, the worst share of wins there has ever been. He sold in 2023 for about 3 billion dollars, more than ten times what he’d paid.'],
    ],
    fits: 'The first Hornets, with Larry Johnson, Alonzo Mourning and tiny Muggsy Bogues, were loved for their teal shirts as much as for their play. In 1996 they drafted Kobe Bryant for the Lakers, who had already agreed to trade for him. The name comes from the War of Independence, when a British general is said to have called Charlotte a hornets’ nest.',
    home: 'Spectrum Center, Charlotte, North Carolina', began: '1988', titles: 'None', at: [35.23, -80.84],
    remember: 'A British general called Charlotte a hornets’ nest in the War of Independence.',
  },
  'miami-heat': {
    text: 'The Miami Heat are a basketball team from Florida. They’ve won three titles, in 2006, 2012 and 2013. The title goes to the winners of the NBA, the top league, which ends with a final of up to seven games.',
    stories: [
      ['How three stars won two titles', 'LeBron James and Chris Bosh joined Dwyane Wade in Miami in 2010. At a party to greet them James said that they’d win not one title, not two, and went on counting. Everyone outside Miami wanted them to lose, and Dallas beat them in the first final. They then won two in a row, and lost a fourth to San Antonio in 2014. James went home to Cleveland.'],
      ['The shot that saved the final of 2013', 'The Heat were three points behind San Antonio in the sixth game of the final of 2013, and a defeat would end it. Yellow ropes were being put round the court for the winners. LeBron James missed, Bosh grabbed the ball and passed it to Ray Allen, who stepped back behind the line without looking and scored with five seconds left. Miami won that night, and the next game too.'],
    ],
    fits: 'The Heat began in 1988. Pat Riley, who had coached the Lakers of the 1980s, came in 1995 and has been in charge ever since. He won the title of 2006 with Wade and Shaquille O’Neal. Erik Spoelstra, who started at the club cutting up film, has been the coach since 2008. They reached the final again in 2020 and 2023. Boston and the Knicks are their great rivals.',
    know: ['They reached the final of 2023 from the last play-off place.'],
    home: 'Kaseya Center, Miami, Florida', began: '1988', titles: '3, the last in 2013', at: [25.78, -80.19],
  },
  'orlando-magic': {
    text: 'The Orlando Magic are a basketball team from Florida, near Walt Disney World. They’ve reached two finals and lost both. The title goes to the winners of the NBA, the top league, which ends with a final of up to seven games.',
    stories: [
      ['How they first reached the final', 'Shaquille O’Neal, who is 2.16 metres tall and so strong that he broke baskets, was the first choice of new players in 1992. Penny Hardaway joined him a year later. They were in the final by 1995, and lost it 4–0 to Houston after Nick Anderson missed four free shots at the end of the first game. A year later O’Neal left for the Lakers, and the club got nothing for him.'],
      ['How Dwight Howard took them to the final', 'Dwight Howard, another huge centre, joined Orlando straight from school in 2004, and once won a dunking contest (for pushing the ball down through the hoop) in a Superman cape. In 2009 he took them past LeBron James’s Cleveland to the final. The Lakers beat them by four games to one. Howard left for the Lakers too, in 2012.'],
    ],
    fits: 'The Magic started in 1989, a year after Miami, the other team in Florida. Their luck with centres has been good and their luck in keeping them bad. During the pandemic of 2020 the whole league finished its season at Disney World, shut off from everyone else. With Paolo Banchero and the German Franz Wagner they have been building again.',
    home: 'Kia Center, Orlando, Florida', began: '1989', titles: 'None: two finals lost', at: [28.54, -81.38],
    know: ['They won just one of the nine games they’ve played in finals.'],
    remember: 'Magic for the Magic Kingdom at Disney World, close by.',
  },
  'washington-wizards': {
    text: 'The Washington Wizards are a basketball team from the American capital. They were the Bullets until 1997, and won their one title in 1978. The title goes to the winners of the NBA, the top league, which ends with a final of up to seven games.',
    stories: [
      ['How they won their only title', 'Wes Unseld and Elvin Hayes were the stars of the Bullets of 1978, who had won only 44 games of 82. Dick Motta, their coach, told people who had written them off that the opera wasn’t over until the fat lady sang, and it became a national saying. They won the last game of the final in Seattle. No champions had ever had a worse record until then.'],
      ['Why they stopped being the Bullets', 'Abe Pollin owned the Bullets when Washington had one of the highest murder rates in the country. His friend Yitzhak Rabin, the prime minister of Israel, was shot dead in 1995. Pollin decided that he didn’t want a team called the Bullets any more. Fans voted on a new name, and it’s been the Wizards since 1997.'],
    ],
    fits: 'The team began as the Chicago Packers in 1961, moved to Baltimore, and reached Washington in 1973. They were in four finals in the 1970s. Michael Jordan played his last two seasons here, at nearly 40, and couldn’t get them into the play-offs (the knockout rounds). They haven’t been past the second round since 1979, and in 2023–24 and 2024–25 were among the worst teams there have been.',
    home: 'Capital One Arena, Washington, D.C.', began: '1961, as the Chicago Packers', titles: '1, in 1978', at: [38.90, -77.02],
    remember: 'Wizards and Washington both begin with W.',
  },
  'denver-nuggets': {
    text: 'The Denver Nuggets are a basketball team from Colorado. They won their first title in 2023, with Nikola Jokić. The title goes to the winners of the NBA, the top league, which ends with a final of up to seven games.',
    stories: [
      ['Nikola Jokić, who won them the title', 'Nikola Jokić was a plump teenager from Sombor, in Serbia, who loved horses more than basketball. Denver chose him 41st in 2014. The television channel was showing an advert for tacos, and he was asleep at home. He turned into the best passer of any big man in the game, and was voted the league’s best player three times in four years. After winning the title in 2023 he said that the job was done and he could go home.'],
      ['How the last team beat the first', 'The Nuggets of 1994 were the last team into the play-offs (the knockout rounds), and met Seattle, the best team in the league. They lost the first two games and won the next three. At the end Dikembe Mutombo, a centre from Congo who wagged his finger at everyone whose shot he blocked, lay on the floor holding the ball over his head with joy. No last team had ever beaten a first before.'],
    ],
    fits: 'Denver came from the ABA, a rival league, in 1976, and waited 47 seasons in the NBA for a title. Visitors get tired in the thin air, a mile above sea level. Carmelo Anthony was their star in the 2000s, and Jamal Murray, from Canada, is Jokić’s partner. Minnesota and the Lakers have been their rivals of late.',
    home: 'Ball Arena, Denver, Colorado', began: '1967, as the Denver Rockets', titles: '1, in 2023', at: [39.75, -105.01],
    remember: 'Gold nuggets, from Colorado’s gold rush.',
  },
  'minnesota-timberwolves': {
    text: 'The Minnesota Timberwolves are a basketball team from Minneapolis. They’ve never been in a final, though they’ve reached the last four three times. The title goes to the winners of the NBA, the top league, which ends with a final of up to seven games.',
    stories: [
      ['Kevin Garnett, who joined straight from school', 'Kevin Garnett joined the Timberwolves in 1995 at 19, the first player for 20 years to come straight from school. He was seven feet tall, could do everything, and shouted at himself, opponents and the post. They lost in the first round seven years running. In 2004 he was the league’s best player and they reached the last four. He left in 2007 and won the title at once, with Boston.'],
      ['Anthony Edwards, called Ant-Man', 'Anthony Edwards, whose nickname is Ant-Man, was the first choice of new players in 2020. He jumps higher than almost anyone, and says what he thinks. With Rudy Gobert, a tall Frenchman, defending behind him, the Timberwolves knocked out Denver, the champions, in 2024, after being 20 points down in the last game. They reached the last four that year and the next.'],
    ],
    fits: 'Minneapolis had the first great team in the league, the Lakers, who won five titles there and left for Los Angeles in 1960. The Timberwolves came in 1989, and spent most of their first 30 years near the bottom. Dallas in 2024 and Oklahoma City in 2025 stopped them a round short of the final.',
    know: ['Minnesota has more wolves than any other state but Alaska.'],
    home: 'Target Center, Minneapolis, Minnesota', began: '1989', titles: 'None: never in the final', at: [44.98, -93.28],
  },
  'oklahoma-city-thunder': {
    text: 'The Oklahoma City Thunder are a basketball team who were the Seattle SuperSonics until 2008. They won the title in 2025. The title goes to the winners of the NBA, the top league, which ends with a final of up to seven games.',
    stories: [
      ['How Seattle lost its team', 'The SuperSonics had played in Seattle for 41 years and won the title there in 1979. Clay Bennett, a businessman from Oklahoma, bought them in 2006 and asked the city for a new arena. When he didn’t get it, he moved the team to his home town. Oklahoma City had shown that it would fill an arena when the team from New Orleans played there after Hurricane Katrina.'],
      ['The trade that made champions', 'The Thunder sent Paul George, a star, to the Los Angeles Clippers in 2019. In return they got Shai Gilgeous-Alexander, a young Canadian, and a pile of future choices of players, one of which became Jalen Williams. In 2024–25 Gilgeous-Alexander was the league’s top scorer and its best player. They won 68 games, and beat Indiana in the final in seven.'],
    ],
    fits: 'The Thunder had been young and brilliant once before, with Kevin Durant, Russell Westbrook and James Harden, who all later became the league’s best player. They lost the final of 2012 to Miami, and one by one all three left. Sam Presti, who ran the club, started again from nothing. San Antonio, with Victor Wembanyama, have become their great rivals.',
    home: 'Paycom Center, Oklahoma City, Oklahoma', began: '1967, in Seattle', titles: '2, the last in 2025', at: [35.46, -97.52],
    remember: 'Oklahoma is in Tornado Alley, where the storms are.',
  },
  'portland-trail-blazers': {
    text: 'The Portland Trail Blazers are a basketball team from Oregon. They won their only title in 1977. The title goes to the winners of the NBA, the top league, which ends with a final of up to seven games.',
    stories: [
      ['How Bill Walton won them the title', 'Bill Walton was a red-haired centre with a beard, a Grateful Dead fan who cycled to games. In 1977 Portland had never even been in the play-offs (the knockout rounds) before. They lost the first two games of the final to Julius Erving’s Philadelphia and won the next four. Walton threw his shirt into the crowd at the end. The next year he broke his foot, and was never the same.'],
      ['How they missed Michael Jordan', 'Portland had the second choice of new players in 1984. They needed a centre, and already had Clyde Drexler in Michael Jordan’s position. So they took Sam Bowie, who had missed two years at college with a broken leg. Chicago took Jordan with the next choice. Bowie broke his leg again and again. In 2007 Portland chose Greg Oden, another centre with bad legs, ahead of Kevin Durant.'],
    ],
    fits: 'Clyde Drexler took Portland to the finals of 1990 and 1992, where they lost to Detroit and to Jordan’s Chicago. Damian Lillard was their star for 11 seasons from 2012, and twice won a play-off with a shot at the last second. Seattle were their neighbours until 2008. The name comes from the people who marked the way west across America to Oregon.',
    know: ['They sold out every home game from 1977 to 1995.'],
    home: 'Moda Center, Portland, Oregon', began: '1970', titles: '1, in 1977', at: [45.53, -122.67],
    remember: 'They’re named after the settlers who marked, or blazed, the Oregon Trail.',
  },
  'utah-jazz': {
    text: 'The Utah Jazz are a basketball team from Salt Lake City. They reached the finals of 1997 and 1998, and lost both to Michael Jordan’s Chicago. The title goes to the winners of the NBA, the top league, which ends with a final of up to seven games.',
    stories: [
      ['John Stockton and Karl Malone', 'John Stockton, a small guard in very short shorts, and Karl Malone, a huge forward called the Mailman because he always delivered, played together for 18 seasons. Stockton passed and Malone scored, thousands of times, in the same simple way, and nobody could stop it. Stockton holds the records for passes that lead to baskets and for steals, both by a long way. Neither ever won a title.'],
      ['The game Michael Jordan won while ill', 'Michael Jordan was so ill before the fifth game of the final of 1997, in Salt Lake City, that he could hardly stand. He said it was food poisoning, from a pizza. He scored 38 points, and had to be held up by Scottie Pippen at the end. Chicago won by two. A year later in the same arena he hit the shot that beat Utah for good.'],
    ],
    fits: 'The team is called the Jazz because it began in New Orleans, the home of jazz music, in 1974. They moved to Utah in 1979 and never changed it. Jerry Sloan coached them for 23 seasons. They had good teams again around 2021, with Donovan Mitchell and Rudy Gobert, and then traded both. Denver are their neighbours over the mountains.',
    home: 'Delta Center, Salt Lake City, Utah', began: '1974, in New Orleans', titles: 'None: two finals lost', at: [40.77, -111.90],
    remember: 'Jazz is New Orleans music: the name moved with the team.',
  },
  'golden-state-warriors': {
    text: 'The Golden State Warriors are a basketball team from San Francisco. They won four titles between 2015 and 2022 with Stephen Curry, who changed how the game is played. The title goes to the winners of the NBA, the top league, which ends with a final of up to seven games.',
    stories: [
      ['How Stephen Curry changed the game', 'Stephen Curry was thought too small and weak when Golden State chose him in 2009. He practised shots from further out than anyone had tried, and hit them. A shot from behind the line is worth three points instead of two, and soon every team in the world was shooting from there. He’s scored more of them than anyone, by far. Klay Thompson and Draymond Green were beside him.'],
      ['The night Wilt Chamberlain scored 100 points', 'Wilt Chamberlain was playing for the Warriors, then in Philadelphia, against the Knicks on 2 March 1962. He was 2.16 metres tall and nobody could stop him. His teammates kept giving him the ball, even fouling the other side to get it back. He scored 100 points. There was no film. There’s just a photograph of him holding a piece of paper with the number written on it.'],
    ],
    fits: 'The Warriors won the league’s first title, in 1947, moved to California in 1962 and won again in 1975. In 2015–16 they won a record 73 games, then lost the final to Cleveland from 3–1 up. Kevin Durant joined them and they won the next two. Cleveland and LeBron James were the rivals of those years. The Lakers are their neighbours.',
    home: 'Chase Center, San Francisco, California', began: '1946, in Philadelphia', titles: '7, the last in 2022', at: [37.77, -122.39],
    remember: 'They’re the only team named after a state’s nickname: California is the Golden State.',
  },
  'la-clippers': {
    text: 'The Los Angeles Clippers are a basketball team who have always lived in the shadow of the Lakers. They’ve never reached a final. The title goes to the winners of the NBA, the top league, which ends with a final of up to seven games.',
    stories: [
      ['The owner who was banned for life', 'Donald Sterling bought the Clippers in 1981 and moved them from San Diego to Los Angeles. He paid players late, wouldn’t spend money, and shouted at his own team from his seat. They had two winning seasons in his first 25 years. In 2014 a recording came out of him making racist remarks. The league banned him for life, and Steve Ballmer, who used to run Microsoft, paid 2 billion dollars for the team.'],
      ['The exciting team of the 2010s', 'Chris Paul, a clever passer, joined Blake Griffin and DeAndre Jordan in 2011. He threw the ball up near the basket and they flew in and dunked it (pushed it down through the hoop), over and over. It was called Lob City. In 2015 they were a game from the last four, leading Houston by three games to one and by 19 points, and still lost.'],
    ],
    fits: 'The team began as the Buffalo Braves in 1970. In 2019 they got Kawhi Leonard, who had just won the title with Toronto, and Paul George, but one or the other was nearly always hurt. In 2021 they reached the last four for the first time. They shared an arena with the Lakers until 2024, when Ballmer opened one of his own.',
    know: ['They got their name in San Diego, after the sailing ships in its harbour.'],
    home: 'Intuit Dome, Inglewood, California', began: '1970, as the Buffalo Braves', titles: 'None: never in the final', at: [33.945, -118.34],
  },
  'los-angeles-lakers': {
    text: 'The Los Angeles Lakers are the most glamorous basketball team in the world. They’ve won 17 titles, one fewer than Boston. The title goes to the winners of the NBA, the top league, which ends with a final of up to seven games.',
    stories: [
      ['How Magic Johnson’s team won five titles', 'Magic Johnson was 20 and in his first season in 1980 when Kareem Abdul-Jabbar, the Lakers’ great centre, was hurt before the sixth game of the final. Johnson, who usually passed the ball, played in his place, scored 42 points and won it. The Lakers of the 1980s ran and passed so fast that their game was called Showtime, with film stars in the front row. They won five titles in the decade.'],
      ['Shaquille O’Neal and Kobe Bryant', 'Shaquille O’Neal and Kobe Bryant won three titles running for the Lakers, from 2000, with Phil Jackson as coach, though they often couldn’t stand each other. O’Neal left in 2004, and Bryant won two more without him. He played for the Lakers for all of his 20 seasons, and scored 60 points in his last game. He died in a helicopter crash in 2020, with his daughter Gianna and seven others.'],
    ],
    fits: 'The Lakers won five titles in Minneapolis, with George Mikan, the first great big man, before they moved in 1960. In Los Angeles they then lost final after final to Boston, their great rivals. LeBron James came in 2018 and won the title of 2020 with them. In 2023 he passed Abdul-Jabbar as the top scorer of all time. Luka Dončić joined him in 2025.',
    know: ['In 1971–72 they won 33 games in a row, still the record.'],
    home: 'Crypto.com Arena, Los Angeles, California', began: '1946, as the Detroit Gems', titles: '17, the last in 2020', at: [34.04, -118.27],
    remember: 'There aren’t many lakes in Los Angeles: they came from Minneapolis, in the Land of 10,000 Lakes.',
  },
  'phoenix-suns': {
    text: 'The Phoenix Suns are a basketball team from Arizona. They’ve reached three finals and lost them all. The title goes to the winners of the NBA, the top league, which ends with a final of up to seven games.',
    stories: [
      ['The final game with three periods of extra time', 'The Suns reached the final of 1976 against Boston though they had won only 42 games of 82. The fifth game went to three periods of extra time. Boston’s fans ran on when they thought it was over, and one of them attacked the referee. Gar Heard of Phoenix then levelled with a high shot at the very last second. Boston won in the end, by two points. Some call it the greatest game ever played.'],
      ['The fast team that others copied', 'Steve Nash, a small Canadian who grew up playing football and hockey, came back to Phoenix in 2004. Mike D’Antoni, the coach, told the team to shoot within seven seconds of getting the ball. Nash was voted the league’s best player twice. Bad luck and San Antonio kept them from the final. Within ten years nearly every team was playing much as they had.'],
    ],
    fits: 'Phoenix lost a coin toss with Milwaukee in 1969 for the first choice of new players, who was Kareem Abdul-Jabbar. Charles Barkley took them to the final of 1993, which Michael Jordan’s Chicago won with a shot in the last seconds. In 2021 they led Milwaukee by two games to none in the final, and lost the next four. San Antonio and the Lakers are their old rivals.',
    home: 'Mortgage Matchup Center, Phoenix, Arizona', began: '1968', titles: 'None: three finals lost', at: [33.45, -112.07],
    remember: 'They’re named after the sunshine: Phoenix has about 300 sunny days a year.',
  },
  'sacramento-kings': {
    text: 'The Sacramento Kings are a basketball team from the capital of California. They’re one of the oldest teams, and long one of the least lucky. The title goes to the winners of the NBA, the top league, which ends with a final of up to seven games.',
    stories: [
      ['The defeat that fans still complain about', 'The Kings of 2002, with Chris Webber and Vlade Divac, were the best team in the league and passed the ball beautifully. They led the Lakers by three games to two for a place in the final. In the sixth game the Lakers were given 27 free shots in the last quarter. The Lakers won it, and then the seventh in extra time. Years later a banned referee claimed that it had been fixed. The league denied it.'],
      ['The purple beam that marks each win', 'The Kings missed the play-offs (the knockout rounds) for 16 years running, longer than any other team in the league’s history, and nearly moved to Seattle in 2013. In 2022–23, with De’Aaron Fox and Domantas Sabonis, they started to win. The club put purple lasers on the roof and fired them into the sky after every victory. Fans chanted for them to light the beam, and the team was back in the play-offs that spring.'],
    ],
    fits: 'The team began in Rochester, New York, as far back as 1923, and won the title of 1951 there as the Royals. They moved to Cincinnati, where Oscar Robertson was the star, then Kansas City, and reached Sacramento in 1985. They haven’t been in a final since 1951. The Lakers and Golden State are their rivals in California.',
    home: 'Golden 1 Center, Sacramento, California', began: '1923, in Rochester, New York', titles: '1, in 1951', at: [38.58, -121.50],
    remember: 'They were the Royals before they were the Kings.',
  },
  'dallas-mavericks': {
    text: 'The Dallas Mavericks are a basketball team from Texas. They won the title in 2011, with Dirk Nowitzki. The title goes to the winners of the NBA, the top league, which ends with a final of up to seven games.',
    stories: [
      ['How Dirk Nowitzki won them the title', 'Dirk Nowitzki, from Würzburg in Germany, was a seven-footer who could shoot like a small man, leaning back on one leg. Dallas had led Miami 2–0 in the final of 2006 and lost the next four. In 2011 they met Miami again, now with LeBron James. Nowitzki had a torn tendon in a finger, and played one game with a fever. Dallas won by four games to two. He went off to the dressing room so that nobody would see him cry.'],
      ['Why fans were angry about Luka Dončić', 'Luka Dončić, from Slovenia, joined Dallas in 2018 at 19, and took them to the final of 2024, which Boston won. In the middle of a night in February 2025 the news came that he’d been sent to the Lakers. People thought it was a hoax. Fans held a mock funeral outside the arena. A few months later Dallas won the lottery for the first choice of new players, and took Cooper Flagg.'],
    ],
    fits: 'The Mavericks came into the league in 1980, and were awful in the 1990s, until Mark Cuban, who had got rich from the internet, bought them in 2000. Nowitzki stayed for all of his 21 seasons, longer with one team than anyone. San Antonio and Houston are the other teams in Texas.',
    home: 'American Airlines Center, Dallas, Texas', began: '1980', titles: '1, in 2011', at: [32.79, -96.81],
    remember: 'A maverick is a calf with no brand, a Texan word.',
  },
  'houston-rockets': {
    text: 'The Houston Rockets are a basketball team from Texas. They won the title in 1994 and 1995, with Hakeem Olajuwon. The title goes to the winners of the NBA, the top league, which ends with a final of up to seven games.',
    stories: [
      ['How Hakeem Olajuwon won them two titles', 'Hakeem Olajuwon grew up in Lagos, in Nigeria, playing handball and football, and first picked up a basketball at about 15. His footwork under the basket was so quick that it was called the Dream Shake. In 1994 he blocked a shot in the last seconds of the sixth game of the final against New York, and Houston won the seventh. In 1995 they won again from sixth place, the lowest any champions have come from.'],
      ['Yao Ming, their star from China', 'Yao Ming, from Shanghai, was 2.29 metres tall when Houston took him as the first choice in 2002. Hundreds of millions of people in China got up early to watch his games. He was good as well as big, with a soft shot, and funny in interviews. His feet couldn’t carry him, and he had to stop at 30.'],
    ],
    fits: 'Houston’s two titles came while Michael Jordan was mostly away playing baseball, and fans still argue over whether they’d have won otherwise. In 2018, with James Harden, they led Golden State in the round before the final, and missed 27 long shots in a row in the last game. The name came from San Diego, their first home, but fits the city of NASA. San Antonio and Dallas are their neighbours.',
    home: 'Toyota Center, Houston, Texas', began: '1967, in San Diego', titles: '2, the last in 1995', at: [29.75, -95.36],
    remember: 'Houston has NASA’s Mission Control, though they brought the name from San Diego.',
  },
  'memphis-grizzlies': {
    text: 'The Memphis Grizzlies are a basketball team from Tennessee. They began in Vancouver, in Canada, in 1995. The title goes to the winners of the NBA, the top league, which ends with a final of up to seven games.',
    stories: [
      ['Why a team in Memphis is named after bears', 'The Grizzlies were named for the bears of western Canada. The team was hopeless, the players were paid in American dollars while the fans paid in Canadian ones, and in 2001 it was moved to Memphis. There are no grizzly bears within a thousand miles of the city, but the name stayed.'],
      ['How they first did well', 'Tony Allen, a defender, shouted in an interview in 2011 that his team was all heart, grit and grind. The Grizzlies had never won a play-off (knockout) game. That spring, with Zach Randolph and Marc Gasol, they knocked out San Antonio, the best team in their half of the league, from eighth place. Two years later they reached the last four, by playing slowly and hard while everyone else got faster.'],
    ],
    fits: 'Vancouver’s team came into the league with Toronto, who stayed and won a title. Memphis have never reached a final. Ja Morant, who jumps over far bigger men, made them one of the most exciting teams of the early 2020s, but was suspended twice for waving a gun on video. New Orleans and Dallas are their neighbours.',
    know: ['In 2021 they beat Oklahoma City by 73 points, the biggest win in the NBA.'],
    home: 'FedExForum, Memphis, Tennessee', began: '1995, in Vancouver', titles: 'None: never in the final', at: [35.14, -90.05],
    remember: 'They were named in western Canada, where grizzly bears live.',
  },
  'new-orleans-pelicans': {
    text: 'The New Orleans Pelicans are a basketball team from Louisiana. They came from Charlotte in 2002 as the Hornets, and took their own name in 2013. The title goes to the winners of the NBA, the top league, which ends with a final of up to seven games.',
    stories: [
      ['Why they played in Oklahoma City', 'New Orleans was flooded by Hurricane Katrina in August 2005. The team had to play nearly all its home games in Oklahoma City for two seasons. Chris Paul, who was in his first year, became a star there. The people of Oklahoma City liked having a team so much that they soon got one of their own.'],
      ['Their two stars, and what went wrong', 'The team won the lottery for the first choice of new players in 2012, and took Anthony Davis. He was one of the best in the world, but asked to leave in 2019. That year they won the lottery again, and got Zion Williamson, who weighed 20 stone and could jump like a dancer. He’s been hurt so often that he has missed about half of the team’s games.'],
    ],
    fits: 'Tom Benson, who owned the city’s American football team, the Saints, bought the club in 2012 and wanted a name that belonged to Louisiana. The brown pelican is the state bird. Charlotte then took the name Hornets back. New Orleans had an earlier team, the Jazz, who left for Utah in 1979. Memphis and the three Texan teams are their neighbours.',
    home: 'Smoothie King Center, New Orleans, Louisiana', began: '2002', titles: 'None: never in the final', at: [29.95, -90.08],
    remember: 'The brown pelican is Louisiana’s state bird.',
  },
  'san-antonio-spurs': {
    text: 'The San Antonio Spurs are a basketball team from Texas. They won five titles between 1999 and 2014, with Tim Duncan and coach Gregg Popovich. The title goes to the winners of the NBA, the top league, which ends with a final of up to seven games.',
    stories: [
      ['How they won five titles', 'Tim Duncan came from the US Virgin Islands, and swam until a hurricane wrecked the pool. San Antonio took him as the first choice in 1997. He never showed off, and was called the Big Fundamental. Gregg Popovich, a former air force officer, coached him for all of his 19 seasons. With Tony Parker from France and Manu Ginóbili from Argentina they won more games together than any other three players.'],
      ['Victor Wembanyama, their new star', 'Victor Wembanyama grew up near Paris, is about 2.24 metres tall, and can handle the ball like a small man. San Antonio won the first choice in 2023, and people compared him with LeBron James before he’d played a game. In his third season, 2025–26, he took them to the final. New York beat them, but he was only 22.'],
    ],
    fits: 'The Spurs came from the ABA, a rival league, in 1976, and hadn’t won anything before David Robinson, a navy officer, and then Duncan arrived. They lost the final of 2013 when Miami’s Ray Allen scored with five seconds left, and beat Miami easily the next year. Popovich stepped down in 2025 after 29 seasons, with more wins than any other coach. Dallas and Houston are their neighbours.',
    know: ['Every February the rodeo takes over their arena, and they go away for weeks.'],
    home: 'Frost Bank Center, San Antonio, Texas', began: '1967, as the Dallas Chaparrals', titles: '5, the last in 2014', at: [29.43, -98.44],
    remember: 'Spurs for cowboys.',
  },
};
