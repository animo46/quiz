// The NFL learning page: what to say about each team in the quiz (quizzes/nfl/data.js), by its id.
//
//   text      a short summary, in our own words
//   home      its ground and where that is
//   began     when it was founded
//   titles    Super Bowls won, up to December 2026
//   at        latitude and longitude of its ground
//   stories   [title, text], each a story that makes sense on its own
//   fits      where the team fits in: what came before and after, and its rivals
//   know      something that the stories leave out (optional)
//   remember  a way to remember it, if there's a good one
//
// After a change: npm run check-learn

export const NFL_TEAMS = {
  'buffalo-bills': {
    text: 'The Buffalo Bills are an American football team from upstate New York. They’re the only team to have reached four Super Bowls in a row, and they lost all four. The Super Bowl is the final of the season in the NFL, the top American league.',
    stories: [
      ['The missed kick that lost a Super Bowl', 'The Bills reached the Super Bowl in January 1991 with Jim Kelly as quarterback (the player who runs the attack and throws the ball). They were a point behind the New York Giants with eight seconds left when Scott Norwood tried a long kick to win it. It went just past the right-hand post. The Bills came back to the final in each of the next three years, and lost all three heavily.'],
      ['Their fans, the Bills Mafia', 'Bills fans call themselves the Bills Mafia. They’re known for jumping onto folding tables in the car park before games, in any weather, and for giving. When players or even opponents have trouble, thousands of fans send small sums to a children’s hospital or a charity of theirs.'],
    ],
    fits: 'The Bills began in 1959 in the AFL, a rival league, and won it twice in the 1960s before it joined the NFL. After the four lost finals they went 17 seasons without reaching the play-offs (the knockout rounds). Josh Allen, their quarterback since 2018, made them one of the best teams again, often beaten in the end by Kansas City. New England, Miami and the Jets are in their division.',
    know: ['The name is a pun on Buffalo Bill, the Wild West showman, who had nothing to do with the city.', 'O. J. Simpson ran for 2,003 yards for them in 1973, the first player to pass 2,000 in a season.'],
    home: 'Highmark Stadium, Orchard Park, New York', began: '1959', titles: 'None: four finals lost', at: [42.77, -78.79],
    remember: 'Buffalo Bill gives you both halves of the name.',
  },
  'miami-dolphins': {
    text: 'The Miami Dolphins are an American football team from Florida. In 1972 they won every game they played, which no other team has done through to the Super Bowl. The Super Bowl is the final of the season in the NFL, the top American league.',
    stories: [
      ['The season they won every game', 'Don Shula coached the Dolphins of 1972. Bob Griese, their quarterback (the player who runs the attack and throws the ball), broke his leg in the fifth game, and Earl Morrall, who was 38, took over and kept on winning. They won all 14 games of the season and three more in the play-offs (the knockout rounds), the last of them the Super Bowl against Washington. Players from that team are said to open champagne each year when the last unbeaten team loses.'],
      ['Dan Marino, who never won the title', 'Dan Marino joined the Dolphins in 1983, after 26 other players had been picked before him. In his second season he threw for 5,084 yards and 48 touchdowns (the main way to score, by getting the ball over the line), numbers nobody had come near. He went to the Super Bowl that year, at 23, and lost to San Francisco. Everyone thought he’d be back. He played 15 more seasons and never was.'],
    ],
    fits: 'The Dolphins won the Super Bowl again the year after the perfect season, in January 1974, and haven’t won it since. New England came closest to matching them, in 2007, when they won 18 games running and then lost the last. Buffalo, New England and the Jets are in Miami’s division.',
    home: 'Hard Rock Stadium, Miami Gardens, Florida', began: '1965', titles: '2, the last in January 1974', at: [25.96, -80.24],
  },
  'new-england-patriots': {
    text: 'The New England Patriots are an American football team from near Boston. They won six Super Bowls between 2002 and 2019, with Tom Brady and coach Bill Belichick. The Super Bowl is the final of the season in the NFL, the top American league.',
    stories: [
      ['How Tom Brady became their star', 'Tom Brady was picked 199th when the teams chose new players in 2000. He was thought too slow and too thin. The next year the Patriots’ quarterback (the player who runs the attack and throws the ball), Drew Bledsoe, was badly hurt, and Brady came in. Five months later he had won the Super Bowl. He won five more here, and is usually called the best quarterback ever.'],
      ['The biggest comeback in a Super Bowl', 'The Patriots were 28–3 down to Atlanta in the third quarter of the Super Bowl in February 2017. No team had ever come back from more than ten points behind in the final. Tom Brady led them to 25 points in a row to level the game, and they won in the first extra time a Super Bowl had seen.'],
    ],
    fits: 'The Patriots had been one of the weaker teams until the 1990s, and began in 1959 in Boston, in the rival AFL. Brady left for Tampa Bay in 2020 and won a seventh title there. Mike Vrabel, who had played beside him, came back as coach in 2025 and took them to the Super Bowl in his first season, where they lost to Seattle in February 2026.',
    know: ['Brady was banned for four games over footballs that were too soft, in the affair called Deflategate.'],
    home: 'Gillette Stadium, Foxborough, Massachusetts', began: '1959, as the Boston Patriots', titles: '6, the last in February 2019', at: [42.09, -71.26],
    remember: 'Patriots, because the American Revolution began near Boston.',
  },
  'new-york-jets': {
    text: 'The New York Jets are an American football team who play in New Jersey. They’ve won one Super Bowl, in January 1969, and it was one of the biggest surprises in the sport. The Super Bowl is the final of the season in the NFL, the top American league.',
    stories: [
      ['How they won their only Super Bowl', 'Joe Namath, the Jets’ quarterback (the player who runs the attack and throws the ball), was a star off the pitch too, in a fur coat, and was called Broadway Joe. The Jets came from the AFL, a newer league that people looked down on, and Baltimore were expected to crush them. Three days before the game Namath told a heckler that the Jets would win, and that he guaranteed it. They won 16–7.'],
      ['How Aaron Rodgers was hurt at once', 'Aaron Rodgers, one of the best quarterbacks of his time, joined the Jets in 2023 at the age of 39. Fans believed that the long wait was over. In his first game he ran out carrying an American flag, on the anniversary of the attacks of 11 September. He tore the tendon in his heel on his fourth play and missed the whole season.'],
    ],
    fits: 'The win of 1969 showed that the AFL was as good as the NFL, and the two joined up the next year. The Jets haven’t been in a Super Bowl since, and their wait to reach the play-offs (the knockout rounds), since 2010, is the longest in American team sport. They share a stadium with the New York Giants, who have won four.',
    know: ['They were named the Jets when they moved near LaGuardia airport, in the jet age.'],
    home: 'MetLife Stadium, East Rutherford, New Jersey', began: '1959, as the Titans of New York', titles: '1, in January 1969', at: [40.81, -74.07],
    remember: 'Jets rhymes with Mets, who shared their old ground.',
  },
  'baltimore-ravens': {
    text: 'The Baltimore Ravens are an American football team from Maryland. They were made in 1996 out of the old Cleveland Browns, and have won two Super Bowls. The Super Bowl is the final of the season in the NFL, the top American league.',
    stories: [
      ['How they won their first Super Bowl', 'Ray Lewis was a linebacker, one of the defenders who read the game and make the tackles, and he led the Ravens for 17 seasons. In 2000 they let in only 165 points in 16 games, a record. The attack was so poor that it once went five games without a touchdown (the main way to score, by getting the ball over the line). The Ravens still won the Super Bowl, 34–7 against the New York Giants.'],
      ['The Super Bowl between two brothers', 'The Super Bowl of February 2013 was between the Ravens, coached by John Harbaugh, and San Francisco, coached by his younger brother Jim. The Ravens were 28–6 up when half the lights in the stadium in New Orleans went out, for 34 minutes. San Francisco nearly caught up afterwards, but the Ravens held on by three points. It was Ray Lewis’s last game.'],
    ],
    fits: 'Baltimore had lost its first team, the Colts, to Indianapolis in 1984, so its people knew how Cleveland felt when the Browns came. Lamar Jackson, quarterback (the player who runs the attack and throws the ball) since 2018, has twice been voted the best player in the league, but hasn’t yet reached a Super Bowl. Pittsburgh are the Ravens’ fiercest rivals.',
    know: ['They’re named after The Raven, by Edgar Allan Poe, who died in Baltimore. Their mascots were called Edgar, Allan and Poe.'],
    home: 'M and T Bank Stadium, Baltimore, Maryland', began: '1996', titles: '2, the last in February 2013', at: [39.28, -76.62],
    remember: 'Poe’s poem: Poe died in Baltimore, so it’s the Ravens.',
  },
  'cincinnati-bengals': {
    text: 'The Cincinnati Bengals are an American football team from Ohio. They’ve been to three Super Bowls and lost them all by small margins. The Super Bowl is the final of the season in the NFL, the top American league.',
    stories: [
      ['How the team began', 'Paul Brown was the great coach of the Cleveland Browns, who were named after him, and he was sacked by their owner in 1963. In 1967 he started a new team at the other end of Ohio, the Bengals. He gave them orange helmets much like Cleveland’s. His family still owns them.'],
      ['How they lost the Super Bowl of 1989', 'The Bengals led San Francisco by three points near the end of the Super Bowl of January 1989. Joe Montana, San Francisco’s quarterback (the player who runs the attack and throws the ball), took his team 92 yards down the field and threw the winning touchdown (the main way to score, by getting the ball over the line) with 34 seconds left. It was the second time that Cincinnati had lost the final to San Francisco, after 1982.'],
    ],
    fits: 'The Bengals went 31 years without winning a play-off (a knockout tie), until Joe Burrow, a quarterback from Ohio, took them to the Super Bowl of 2022 in his second season. They lost it to the Los Angeles Rams by three points. Cleveland, Pittsburgh and Baltimore are in their division, so they meet twice a season.',
    know: ['They wear tiger stripes on their helmets.', 'Fans chant “Who dey think gonna beat dem Bengals?”'],
    home: 'Paycor Stadium, Cincinnati, Ohio', began: '1967', titles: 'None: three finals lost', at: [39.10, -84.52],
  },
  'cleveland-browns': {
    text: 'The Cleveland Browns are an American football team from Ohio. They were the best in the country after the Second World War, but have never played in a Super Bowl. The Super Bowl is the final of the season in the NFL, the top American league.',
    stories: [
      ['Paul Brown, their first coach', 'Paul Brown was the first coach of the Browns, and the team is named after him. He was the first to study film of games and to send in each play from the side. With Otto Graham as quarterback (the player who runs the attack and throws the ball) the Browns reached their league’s final ten years running from 1946, and won seven. Brown also signed black players when most teams wouldn’t.'],
      ['How the team left, and a new one began', 'Art Modell, who owned the Browns, said in the middle of the 1995 season that he was taking the team to Baltimore. Fans wept, and tore out their seats at the last home game. After a fight in the courts the city was allowed to keep the name, the colours and the records. A new Browns team started in 1999. The old players had become the Baltimore Ravens.'],
    ],
    fits: 'The Browns’ last title was in 1964, before the Super Bowl began. They came within a game of it three times in the 1980s, and lost each time to Denver. The new Browns have had a new quarterback nearly every year. Pittsburgh are their old rivals, and Cleveland fans still resent Baltimore for taking their team.',
    know: ['They have no badge on their helmets, which are plain orange.'],
    home: 'Huntington Bank Field, Cleveland, Ohio', began: '1944', titles: 'None: never in the final', at: [41.51, -81.70],
    remember: 'Brown is a person here, which is why the helmets are orange.',
  },
  'pittsburgh-steelers': {
    text: 'The Pittsburgh Steelers are an American football team from Pennsylvania’s old steel city. They’ve won six Super Bowls, four of them in the 1970s. The Super Bowl is the final of the season in the NFL, the top American league.',
    stories: [
      ['How they won four Super Bowls in six seasons', 'Chuck Noll became coach in 1969, and chose young players better than anyone. Joe Greene, called Mean Joe, led a defence known as the Steel Curtain. The Steelers had won nothing in 40 years. They won four Super Bowls in six seasons, from January 1975 to January 1980.'],
      ['The most famous catch in the sport', 'The Steelers were losing a play-off (a knockout tie) to Oakland in December 1972, with 22 seconds left. Terry Bradshaw threw a pass that bounced back when two players crashed into each other. Franco Harris scooped it up just above the ground and ran for the winning touchdown (the main way to score, by getting the ball over the line). People still argue over whether the play was allowed. It was the first play-off the Steelers had ever won.'],
    ],
    fits: 'The Rooney family have owned the Steelers since they began in 1933. They pushed for the rule that teams must interview black candidates for coaching jobs, which is named after them. The Steelers won again in 2006 and 2009. New England are the only other team with six Super Bowls. Baltimore, Cleveland and Cincinnati are in their division, so they meet twice a season.',
    know: ['Their badge comes from the American steel industry’s, and is on only one side of the helmet.', 'Fans wave yellow Terrible Towels.'],
    home: 'Acrisure Stadium, Pittsburgh, Pennsylvania', began: '1933, as the Pirates', titles: '6, the last in February 2009', at: [40.45, -80.02],
    remember: 'Pittsburgh made America’s steel.',
  },
  'houston-texans': {
    text: 'The Houston Texans are the newest team in American football’s top league. They played their first season in 2002. The Super Bowl is the final of the season in the NFL, the top American league.',
    stories: [
      ['How the team began', 'Houston’s first team, the Oilers, left for Tennessee in 1997 after a row over a new stadium. Bob McNair, a businessman, paid 700 million dollars to bring the league back. The Texans’ first game was against Dallas, the grandest team in Texas, on national television, and they won 19–10.'],
      ['The season a new coach and quarterback changed them', 'C. J. Stroud, a new quarterback (the player who runs the attack and throws the ball), and DeMeco Ryans, a new coach who had once played for the team, both started in 2023. The Texans had won only 11 games in the three years before. They won their division at once, and beat Cleveland 45–14 in the play-offs (the knockout rounds). Stroud was 22, the youngest quarterback ever to win one.'],
    ],
    fits: 'The Texans have won their division many times, but have never got past the second weekend of the play-offs, and are one of four teams never to have reached a Super Bowl. The others are Cleveland, Detroit and Jacksonville. J. J. Watt, a huge defender, was their star of the 2010s, and raised millions for the city after the floods of 2017.',
    home: 'Reliant Stadium, Houston, Texas', began: '1999, first season 2002', titles: 'None: never in the final', at: [29.68, -95.41],
  },
  'indianapolis-colts': {
    text: 'The Indianapolis Colts are an American football team who came from Baltimore in 1984. They’ve won two Super Bowls, one for each city. The Super Bowl is the final of the season in the NFL, the top American league.',
    stories: [
      ['How the team left Baltimore in one night', 'Robert Irsay, who owned the Colts, wanted a better stadium than Baltimore’s. The state of Maryland was about to pass a law to seize the team. On the snowy night of 28 March 1984 he had everything loaded into 15 removal vans, which drove off by different roads to Indianapolis. By morning the Colts were gone.'],
      ['How Peyton Manning won the Super Bowl', 'Peyton Manning was the Colts’ quarterback (the player who runs the attack and throws the ball) from 1998, and waved his arms and shouted changes until the last second before each play. He kept losing in the play-offs (the knockout rounds) to New England and Tom Brady. In January 2007 the Colts were 21–3 down to them and came back to win 38–34. Two weeks later they beat Chicago in the Super Bowl, in the rain.'],
    ],
    fits: 'In Baltimore the Colts had won the league final of 1958 with Johnny Unitas, in a game that made the sport popular on television, and they lost the famous Super Bowl of 1969 to the Jets. Baltimore got a new team, the Ravens, in 1996. Manning finished his career with Denver, and won the title there too.',
    home: 'Lucas Oil Stadium, Indianapolis, Indiana', began: '1953, in Baltimore', titles: '2, the last in February 2007', at: [39.76, -86.16],
    remember: 'The horseshoe on the helmet is for a colt.',
  },
  'jacksonville-jaguars': {
    text: 'The Jacksonville Jaguars are an American football team from the north of Florida. They play a game in London nearly every year. The Super Bowl is the final of the season in the NFL, the top American league.',
    stories: [
      ['How they nearly reached the Super Bowl in their second season', 'The Jaguars started in 1995. In only their second season they sneaked into the play-offs (the knockout rounds) when another team’s kicker missed an easy kick. They then beat Buffalo away, and Denver away, though Denver were the best team in their half of the league. They lost the game before the Super Bowl to New England.'],
      ['Why they play in London', 'Shahid Khan, who came to America from Pakistan with almost nothing and got rich from car parts, bought the Jaguars in 2012. The next year they began to play a home game each season at Wembley, in London. Khan also owns Fulham, the London football club. No other team has built up such a following in Britain.'],
    ],
    fits: 'The Jaguars have been one game from the Super Bowl three times, after the seasons of 1996, 1999 and 2017, and never got there. Cleveland, Detroit and Houston haven’t either. They joined the league with the Carolina Panthers. Miami and Tampa Bay are the other teams in Florida.',
    know: ['Fans can watch from swimming pools inside the stadium.'],
    home: 'EverBank Stadium, Jacksonville, Florida', began: '1993, first season 1995', titles: 'None: never in the final', at: [30.32, -81.64],
    remember: 'They share a name with the British car, and play in London every year.',
  },
  'tennessee-titans': {
    text: 'The Tennessee Titans are an American football team from Nashville. They were the Houston Oilers until 1997. The Super Bowl is the final of the season in the NFL, the top American league.',
    stories: [
      ['How they lost the Super Bowl by one yard', 'The Titans were seven points behind the St Louis Rams on the last play of the Super Bowl of January 2000. Kevin Dyson caught the ball near the line, and Mike Jones, a defender, caught hold of his legs. Dyson stretched out his arm with the ball. It touched the ground one yard short, and the game was over.'],
      ['The trick that took them to the Super Bowl', 'The Titans had reached that Super Bowl through a trick. They were a point behind Buffalo in a play-off (a knockout tie), with 16 seconds left. Buffalo kicked the ball to them, Frank Wycheck threw it right across the field to Kevin Dyson, and he ran 75 yards to score. Buffalo said that the throw went forwards, which isn’t allowed. The officials looked at the film and disagreed.'],
    ],
    fits: 'As the Houston Oilers they were in the AFL, a rival league, from its start, and won its first two titles. Houston got a new team, the Texans, in 2002, and the two are now in the same division. Derrick Henry, a huge runner, carried the Titans to within a game of the Super Bowl in 2020.',
    know: ['Nashville is called the Athens of the South, and has a full-size Parthenon, so its team are Titans.'],
    home: 'Nissan Stadium, Nashville, Tennessee', began: '1959, as the Houston Oilers', titles: 'None: one final lost', at: [36.17, -86.77],
    remember: 'Titans are Greek, and Nashville has a Parthenon.',
  },
  'denver-broncos': {
    text: 'The Denver Broncos are an American football team from Colorado, who play a mile above sea level. They’ve won three Super Bowls. The Super Bowl is the final of the season in the NFL, the top American league.',
    stories: [
      ['John Elway’s 98-yard drive', 'John Elway was Denver’s quarterback (the player who runs the attack and throws the ball) for 16 seasons. In January 1987, in a play-off (a knockout tie) in Cleveland, he had five and a half minutes left and 98 yards to go, in a freezing wind. He took his team all the way down the field to level the game, and Denver won in extra time. It’s still called the Drive.'],
      ['How John Elway won the Super Bowl at last', 'John Elway had lost three Super Bowls, all heavily, when he reached a fourth in January 1998, at 37. Near the end of the third quarter he ran for the line himself, was hit by three Green Bay players and spun through the air like a helicopter blade. Denver won. They won the next one as well, and he retired.'],
    ],
    fits: 'Denver had never had a winning season before 1973. They beat Cleveland three times in four years for a place in the Super Bowl. Elway later ran the team and signed Peyton Manning, who won the title of 2016 in his last game. The Raiders and Kansas City are Denver’s great rivals.',
    know: ['The ground is a mile above sea level, where the ball flies further and visitors get out of breath.'],
    home: 'Empower Field at Mile High, Denver, Colorado', began: '1959', titles: '3, the last in February 2016', at: [39.74, -105.02],
    remember: 'Broncos for the Wild West.',
  },
  'kansas-city-chiefs': {
    text: 'The Kansas City Chiefs are an American football team from Missouri. They were the team of the early 2020s, with Patrick Mahomes and coach Andy Reid. The Super Bowl is the final of the season in the NFL, the top American league.',
    stories: [
      ['The game they saved in 13 seconds', 'Patrick Mahomes is a quarterback (the player who runs the attack and throws the ball) who can throw from any angle, even without looking. In January 2022 Buffalo went three points ahead of the Chiefs in a play-off (a knockout tie) with 13 seconds left. It should have been over. Mahomes needed only two throws to get close enough for a kick to level it, and the Chiefs won in extra time. The rules on extra time were changed soon afterwards.'],
      ['How they won three Super Bowls in five years', 'The Chiefs won the Super Bowl in 2020, their first for 50 years, coming back from ten points down in the last quarter. They won again in 2023 and 2024, and came from ten points behind in both of those too. In 2025 they tried to be the first team to win three in a row, and lost heavily to Philadelphia.'],
    ],
    fits: 'The Chiefs began as the Dallas Texans in the AFL, whose founder, Lamar Hunt, owned them. He also thought up the name Super Bowl. They lost the first one, in 1967, and won the fourth. The Raiders and Denver are their old rivals.',
    know: ['Arrowhead holds the record for the loudest stadium crowd, at 142.2 decibels.', 'Their Travis Kelce met Taylor Swift after she played there.'],
    home: 'Arrowhead Stadium, Kansas City, Missouri', began: '1959, as the Dallas Texans', titles: '4, the last in February 2024', at: [39.05, -94.48],
    remember: 'The city is in Missouri, not Kansas.',
  },
  'las-vegas-raiders': {
    text: 'The Las Vegas Raiders are an American football team in silver and black, with a one-eyed pirate on the badge. They made their name in Oakland, California. The Super Bowl is the final of the season in the NFL, the top American league.',
    stories: [
      ['Al Davis, the owner who broke the rules', 'Al Davis was coach, then owner, of the Raiders for nearly 50 years, until he died in 2011. He signed players other teams had given up on, wore white tracksuits, fought the league in court and had the motto “Just win, baby”. He also hired the first Latino head coach to win a title, and the first black head coach of modern times.'],
      ['How John Madden won the Super Bowl', 'John Madden became the Raiders’ coach in 1969, at 32, and never had a losing season in ten years. They kept losing late in the play-offs (the knockout rounds), once to Pittsburgh’s lucky catch in 1972. In January 1977 they won it at last, against Minnesota. Madden went on to be a much-loved commentator, and gave his name to the computer games.'],
    ],
    fits: 'The Raiders won the Super Bowl three times by 1984, but haven’t since. They left Oakland for Los Angeles in 1982, came back in 1995, and moved to Las Vegas in 2020. They last reached the final in 2003 and lost it to Tampa Bay, whose coach had been theirs a year before. Kansas City and Denver are their great rivals.',
    home: 'Allegiant Stadium, Paradise, Nevada', began: '1960, in Oakland', titles: '3, the last in January 1984', at: [36.09, -115.18],
  },
  'los-angeles-chargers': {
    text: 'The Los Angeles Chargers are an American football team who spent 56 years in San Diego, and came back to Los Angeles in 2017. The Super Bowl is the final of the season in the NFL, the top American league.',
    stories: [
      ['The coach who made passing popular', 'Don Coryell coached the Chargers from 1978, when most teams still ran with the ball. He sent his players out in every direction and had Dan Fouts throw it to them, again and again. It was called Air Coryell, and most teams play something like it now. In January 1982 they beat Miami 41–38 in a play-off (a knockout tie) in the heat, and Kellen Winslow, who had caught 13 passes and blocked a kick, had to be carried off.'],
      ['Why they left San Diego', 'The people of San Diego voted in 2016 against paying for a new stadium. Dean Spanos, the owner, moved the team to Los Angeles, though few people there had asked for it. For three years they played in a small soccer stadium with 27,000 seats, often with more fans of the visitors than their own. They now share a new stadium with the Rams.'],
    ],
    fits: 'The Chargers won the AFL in 1963, but have been to only one Super Bowl, in 1995, which they lost 49–26 to San Francisco. Philip Rivers and then Justin Herbert, both fine quarterbacks, had little luck in the play-offs. In January 2023 they lost one after leading Jacksonville 27–0.',
    know: ['They wear a lightning bolt.'],
    home: 'SoFi Stadium, Inglewood, California', began: '1959', titles: 'None: one final lost', at: [33.95, -118.34],
    remember: 'The badge is a lightning bolt, for electricity, which charges things.',
  },
  'dallas-cowboys': {
    text: 'The Dallas Cowboys are an American football team from Texas. They’re the most valuable team in any sport, and call themselves America’s Team. The Super Bowl is the final of the season in the NFL, the top American league.',
    stories: [
      ['Tom Landry, coach for 29 years', 'Tom Landry coached the Cowboys for their first 29 seasons, always in a suit and hat. After six years without a winning season they had 20 winning ones in a row. With Roger Staubach, a former navy officer, as quarterback (the player who runs the attack and throws the ball), they won the Super Bowl in 1972 and 1978. A film about them called them America’s Team, and the name stuck.'],
      ['How they won three Super Bowls in the 1990s', 'Jerry Jones, who had made money from oil, bought the Cowboys in 1989 and sacked Tom Landry the same day. In the first season they won one game out of 16. But they’d found Troy Aikman, Emmitt Smith and Michael Irvin, and won three Super Bowls in four years, from 1993 to 1996. Smith still holds the record for yards run with the ball.'],
    ],
    fits: 'The Cowboys have won five Super Bowls, as many as San Francisco. They haven’t reached one since 1996, though Jones still runs everything himself. Philadelphia, Washington and the New York Giants, all far away on the east coast, are in their division and are their great rivals.',
    know: ['They’ve played at home every Thanksgiving Day but two since 1966.', 'Their stadium has a video screen about 50 metres long.'],
    home: 'AT and T Stadium, Arlington, Texas', began: '1960', titles: '5, the last in January 1996', at: [32.75, -97.09],
    remember: 'One star, like Texas, the Lone Star State.',
  },
  'new-york-giants': {
    text: 'The New York Giants are an American football team who play in New Jersey. They’ve won four Super Bowls, two of them against Tom Brady’s Patriots. The Super Bowl is the final of the season in the NFL, the top American league.',
    stories: [
      ['The catch that won a Super Bowl', 'The New England Patriots had won all 18 of their games when they met the Giants in the Super Bowl of February 2008. With just over a minute left the Giants were four points behind. Eli Manning, their quarterback (the player who runs the attack and throws the ball), pulled free of two defenders and threw the ball high. David Tyree jumped and held it against his helmet with one hand as he fell. The winning touchdown (the main way to score, by getting the ball over the line) came four plays later.'],
      ['Lawrence Taylor, who changed defending', 'Lawrence Taylor joined the Giants in 1981 and changed how the game is played. He was a defender who came round the edge so fast that quarterbacks were hit before they saw him. Teams started to pay huge wages to the players who had to stop him. With him, and Bill Parcells as coach, the Giants won the Super Bowl in 1987 and 1991.'],
    ],
    fits: 'The Giants were started in 1925 by Tim Mara, a bookmaker, for 500 dollars, and his family still helps to run them. They won four championships before there was a Super Bowl. The second win over New England came in 2012, again with Eli Manning, whose brother Peyton won titles with Indianapolis and Denver. Philadelphia and Dallas are their great rivals.',
    know: ['They took their name from the baseball Giants, who later went to San Francisco.'],
    home: 'MetLife Stadium, East Rutherford, New Jersey', began: '1925', titles: '4, the last in February 2012', at: [40.81, -74.08],
  },
  'philadelphia-eagles': {
    text: 'The Philadelphia Eagles are an American football team from Pennsylvania. They’ve won two Super Bowls, in 2018 and 2025. The Super Bowl is the final of the season in the NFL, the top American league.',
    stories: [
      ['The trick play that helped to win a Super Bowl', 'Nick Foles, the stand-in quarterback (the player who runs the attack and throws the ball), was playing for the Eagles in the Super Bowl of February 2018 only because Carson Wentz had been hurt. Just before half-time, near the line, Foles asked his coach for a trick play. The ball went to a runner, then to Trey Burton, who threw it to Foles himself for a touchdown (the main way to score, by getting the ball over the line). The Eagles beat New England 41–33. There’s a statue of Foles and the coach, Doug Pederson.'],
      ['How they won their second Super Bowl', 'The Eagles lost the Super Bowl of 2023 to Kansas City by three points. Two years later they met again. The Eagles’ defence never let Patrick Mahomes settle, and they were 34–0 up before Kansas City scored. Cooper DeJean caught one of Mahomes’s throws and scored on his 22nd birthday. Jalen Hurts, the Eagles’ quarterback, was the best player on the field.'],
    ],
    fits: 'The Eagles had won championships in 1948, 1949 and 1960, before the Super Bowl began, and waited 57 years for the next. Their fans are known as the hardest to please in the league, and once threw snowballs at a man dressed as Father Christmas. Dallas and the New York Giants are their great rivals.',
    know: ['They’re named after the blue eagle, the sign of Roosevelt’s New Deal.', 'Their old ground had its own court, for unruly fans.'],
    home: 'Lincoln Financial Field, Philadelphia, Pennsylvania', began: '1933', titles: '2, the last in February 2025', at: [39.90, -75.17],
    remember: 'An eagle for the city where independence was declared.',
  },
  'washington-commanders': {
    text: 'The Washington Commanders are an American football team from the capital. They won three Super Bowls between 1983 and 1992, as the Redskins. The Super Bowl is the final of the season in the NFL, the top American league.',
    stories: [
      ['How they won three Super Bowls', 'Joe Gibbs coached Washington to three Super Bowl wins, each with a different quarterback (the player who runs the attack and throws the ball): Joe Theismann, Doug Williams and Mark Rypien. Nobody else has done that. The strength was in the huge men who protected them, called the Hogs, whose fans came to games in dresses and pig noses. In the final of 1988 Williams, the first black quarterback to win one, threw four touchdowns (the main way to score, by getting the ball over the line) in a quarter of an hour.'],
      ['Why they changed their name', 'The old name, the Redskins, is an insulting word for Native Americans. People had asked for it to go for decades, and Dan Snyder, the owner, had said that it never would. In 2020, after the murder of George Floyd, big sponsors threatened to leave. The name was dropped, and for two seasons they were just the Washington Football Team. They became the Commanders in 2022.'],
    ],
    fits: 'The team began in Boston in 1932 and moved to Washington five years later. In 1962 they were the last team to sign a black player, after the government told them they’d lose their stadium if they didn’t. Snyder sold them in 2023. The next year Jayden Daniels, a new quarterback, took them to within a game of the Super Bowl. Dallas are their great rivals.',
    home: 'Northwest Stadium, Landover, Maryland', began: '1932, as the Boston Braves', titles: '3, the last in January 1992', at: [38.91, -76.86],
    remember: 'The president is commander-in-chief, and lives in Washington.',
  },
  'chicago-bears': {
    text: 'The Chicago Bears are an American football team, and one of two still playing from the league’s first season, in 1920. They won the Super Bowl in January 1986. The Super Bowl is the final of the season in the NFL, the top American league.',
    stories: [
      ['How they won the Super Bowl', 'Mike Ditka was the coach, and Buddy Ryan ran a defence that attacked from everywhere. The Bears lost one game all season, and let nobody score a point against them in their first two games of the play-offs (the knockout rounds). They made a rap record, The Super Bowl Shuffle, weeks before they’d got there, and then won the final 46–10. William Perry, a defender of about 24 stone known as the Refrigerator, scored a touchdown (the main way to score, by getting the ball over the line).'],
      ['Walter Payton, their greatest runner', 'Walter Payton, called Sweetness, ran with the ball for the Bears for 13 seasons and missed only one game. He ran up a steep hill until he was sick to get fit, and he’d rather hit a defender than step out of play. He was the leading runner of all time when he retired. The league’s prize for good works is named after him.'],
    ],
    fits: 'George Halas played for the Bears, coached them for 40 seasons and owned them until he died in 1983. He was one of the men who met in a car showroom in 1920 to start the league. The Bears won eight championships before the Super Bowl. They lost the final of 2007 to Indianapolis. Green Bay, 200 miles north, are their great rivals.',
    home: 'Soldier Field, Chicago, Illinois', began: '1920, as the Decatur Staleys', titles: '1, in January 1986', at: [41.86, -87.62],
    remember: 'Chicago already had the baseball Cubs, and a bear is bigger than a cub.',
  },
  'detroit-lions': {
    text: 'The Detroit Lions are an American football team from the car-making city of Michigan. They’ve never been to a Super Bowl. The Super Bowl is the final of the season in the NFL, the top American league.',
    stories: [
      ['Why their best player stopped at 31', 'Barry Sanders was a small, quick runner who could turn past three men in the space of a table. In 1997 he ran for more than 2,000 yards. In 1999, when he was 31 and close to the record for a whole career, he sent a fax to his home-town newspaper to say that he was giving up. He had grown tired of losing.'],
      ['How they almost reached the Super Bowl', 'Dan Campbell, a former player who said that his team would bite opponents’ kneecaps, became coach in 2021. Detroit won three games that year. In January 2024 they won their first play-off (a knockout tie) for 32 years, with Jared Goff, a quarterback (the player who runs the attack and throws the ball) whom the Rams had let go, against the Rams. They led San Francisco 24–7 at half-time a fortnight later, one game from the Super Bowl, and lost by three points.'],
    ],
    fits: 'The Lions won three championships in the 1950s, the last in 1957. Then they traded away their quarterback, Bobby Layne, who’s said to have told them they wouldn’t win again for 50 years. In 2008 they became the first team to lose all 16 games. Green Bay, Chicago and Minnesota are in their division, so they meet twice a season.',
    know: ['They’ve played at home on Thanksgiving Day since 1934.'],
    home: 'Ford Field, Detroit, Michigan', began: '1928, as the Portsmouth Spartans', titles: 'None: never in the final', at: [42.34, -83.05],
    remember: 'Detroit has Lions and Tigers.',
  },
  'green-bay-packers': {
    text: 'The Green Bay Packers are an American football team from a small city in Wisconsin. They’ve been champions 13 times, more than any other team, and their fans own them. The Super Bowl is the final of the season in the NFL, the top American league.',
    stories: [
      ['The freezing game that led to a title', 'Vince Lombardi coached the Packers to five titles in seven years in the 1960s. The last of them was won in two steps. The first was on 31 December 1967, against Dallas, when it was minus 25 and the referees’ whistles froze to their lips. With 16 seconds left Bart Starr, the quarterback (the player who runs the attack and throws the ball), decided to run the last yard himself, and scored. The Packers won the Super Bowl two weeks later. The Super Bowl trophy is named after Lombardi.'],
      ['How the fans came to own the team', 'The Packers were nearly bankrupt in 1923, so they sold shares to local people. They still belong to more than half a million shareholders, who get no money and can’t sell. It’s why a city of about 107,000 has a team in a league of giants. Every home game since 1960 has been sold out, and people leave places in the queue for season tickets in their wills.'],
    ],
    fits: 'The Packers won nine titles before the Super Bowl, then the first two Super Bowls, in 1967 and 1968. For 30 years from 1992 they had two of the best quarterbacks ever, Brett Favre and then Aaron Rodgers, who won one title each. Chicago are their great rivals: they’ve played each other more than 200 times.',
    know: ['Fans wear foam cheeses on their heads.', 'The Packers were named after a meat-packing company that paid for the first shirts.'],
    home: 'Lambeau Field, Green Bay, Wisconsin', began: '1919', titles: '4, the last in February 2011', at: [44.50, -88.06],
  },
  'minnesota-vikings': {
    text: 'The Minnesota Vikings are an American football team from Minneapolis. They reached four Super Bowls in eight seasons, and lost them all. The Super Bowl is the final of the season in the NFL, the top American league.',
    stories: [
      ['Their famous defence', 'The Vikings’ defence around 1970 was named the Purple People Eaters, after a pop song and the colour of their shirts. Alan Page, one of them, studied law while he played, and later became a judge of the state’s highest court. Bud Grant, the coach, wouldn’t allow heaters by the pitch in the snow, so that his men looked tougher than the visitors.'],
      ['The last-second win over New Orleans', 'The Vikings were a point behind New Orleans in a play-off (a knockout tie) in January 2018, with ten seconds left and 61 yards to go. Case Keenum threw the ball towards the side. Stefon Diggs caught it, and the only defender near him dived and missed. Diggs ran on alone to score as time ran out. A week later Philadelphia beat them 38–7.'],
    ],
    fits: 'The Vikings’ four lost finals came between 1970 and 1977. They’ve been one game away six times since, and lost each time. In January 1999 their kicker, who hadn’t missed all season, missed the one that mattered. Many people in Minnesota have Scandinavian ancestors, which explains the name. Green Bay are their great rivals.',
    know: ['A great horn is blown before each home game.'],
    home: 'U.S. Bank Stadium, Minneapolis, Minnesota', began: '1960', titles: 'None: four finals lost', at: [44.97, -93.26],
    remember: 'Many Scandinavians settled in Minnesota.',
  },
  'atlanta-falcons': {
    text: 'The Atlanta Falcons are an American football team from Georgia. They’re remembered for the Super Bowl they threw away in 2017. The Super Bowl is the final of the season in the NFL, the top American league.',
    stories: [
      ['How they lost the Super Bowl from 28–3 up', 'The Falcons were 28–3 up against New England in the third quarter of the Super Bowl of February 2017. Matt Ryan, their quarterback (the player who runs the attack and throws the ball), had been voted the best player in the league. Close to a kick that would have settled it, he was tackled behind the line and lost the chance. New England scored 31 points in a row, and won in extra time. Rival fans still shout the score at Atlanta.'],
      ['How they first reached the Super Bowl', 'The Falcons won 14 games out of 16 in 1998, with Jamal Anderson doing a flapping dance, the Dirty Bird, each time he scored. They beat Minnesota, the best team that year, to reach their first Super Bowl. The night before it, one of their best defenders was arrested. They lost 34–19 to Denver, in John Elway’s last game.'],
    ],
    fits: 'The Falcons began in 1966, the season of the first Super Bowl, and have never won it. Michael Vick, the fastest quarterback anyone had seen, was their star until he was jailed in 2007 for running dog fights. New Orleans are their great rivals.',
    know: ['A schoolteacher won the contest to name them, because the falcon is “proud and dignified”.'],
    home: 'Mercedes-Benz Stadium, Atlanta, Georgia', began: '1965', titles: 'None: two finals lost', at: [33.76, -84.40],
  },
  'carolina-panthers': {
    text: 'The Carolina Panthers are an American football team who play in Charlotte, and stand for both North and South Carolina. They’ve lost both of their Super Bowls. The Super Bowl is the final of the season in the NFL, the top American league.',
    stories: [
      ['Cam Newton’s great season', 'Cam Newton was a quarterback (the player who runs the attack and throws the ball) as big as the men who tried to tackle him. In 2015 he led Carolina to 15 wins out of 16, struck a Superman pose when he scored, and gave the ball to a child in the crowd. In the Super Bowl of 2016 Denver’s defence tore into him, and Von Miller twice knocked the ball out of his hands. Carolina lost 24–10.'],
      ['Where their motto comes from', 'Sam Mills, a linebacker who had been told that he was too short, played for the Panthers in their first seasons and then coached there. In 2003, while he was being treated for cancer, he told the team before a play-off (a knockout tie) to keep pounding. They went on to reach the Super Bowl. Mills died in 2005. The words are sewn inside every shirt.'],
    ],
    fits: 'The Panthers joined the league with Jacksonville in 1995, and got within a game of the Super Bowl in their second season. Their first final, in 2004, was one of the best ever played, and New England won it with a kick with four seconds left. Atlanta, New Orleans and Tampa Bay are in their division, so they meet twice a season.',
    home: 'Bank of America Stadium, Charlotte, North Carolina', began: '1993, first season 1995', titles: 'None: two finals lost', at: [35.23, -80.85],
  },
  'new-orleans-saints': {
    text: 'The New Orleans Saints are an American football team from Louisiana. They won the Super Bowl in 2010, less than five years after a hurricane had wrecked their city. The Super Bowl is the final of the season in the NFL, the top American league.',
    stories: [
      ['The night the Superdome opened again', 'Hurricane Katrina flooded most of New Orleans in August 2005. Thousands of people sheltered in the Superdome, the Saints’ stadium, in terrible conditions, and the team had to play elsewhere all season. When it opened again in September 2006, Steve Gleason of the Saints charged down a kick in the first two minutes, and it became a touchdown (the main way to score, by getting the ball over the line). There’s a statue of him doing it, called Rebirth.'],
      ['How they won the Super Bowl', 'Drew Brees came as quarterback (the player who runs the attack and throws the ball) in 2006, when other teams were afraid that his injured shoulder wouldn’t heal. In the Super Bowl of February 2010 the Saints were behind at half-time. Sean Payton, the coach, began the second half with a short kick that the Saints could grab themselves, which nobody expected. It worked, and they beat Indianapolis 31–17.'],
    ],
    fits: 'The Saints had been a joke: it took them 21 seasons to win more games than they lost, and fans wore paper bags on their heads and called them the Aints. They won their first play-off (a knockout tie) only in 2000. Brees stayed until 2021 and broke most passing records, though Tom Brady later passed them. Atlanta are their great rivals.',
    know: ['When the Saints Go Marching In is a jazz tune of the city.'],
    home: 'Caesars Superdome, New Orleans, Louisiana', began: '1966', titles: '1, in February 2010', at: [29.95, -90.08],
    remember: 'When the Saints Go Marching In, a New Orleans tune.',
  },
  'tampa-bay-buccaneers': {
    text: 'The Tampa Bay Buccaneers are an American football team from Florida. They lost their first 26 games, and later won two Super Bowls. The Super Bowl is the final of the season in the NFL, the top American league.',
    stories: [
      ['How they lost their first 26 games', 'The Buccaneers started in 1976 and lost all 14 games of their first season, then the first 12 of the next. Their coach, John McKay, had a dry wit. Asked about his team’s execution, he said that he was in favour of it. They won at last in New Orleans, and thousands of fans met the plane.'],
      ['How Tom Brady won a title for them', 'Tom Brady had won six Super Bowls with New England when he left for Tampa Bay in 2020, and people thought him too old. He brought his friend Rob Gronkowski out of retirement. In February 2021 the Buccaneers became the first team to play a Super Bowl in their own stadium, and beat Kansas City 31–9. Brady threw two of his touchdowns (the main way to score, by getting the ball over the line) to Gronkowski.'],
    ],
    fits: 'The Buccaneers’ first title came in January 2003, with a great defence, over the Raiders. Jon Gruden, their coach, had been the Raiders’ coach the season before, and seemed to know every play they’d try. The Glazer family, who own the team, also bought Manchester United in 2005. Atlanta, Carolina and New Orleans are in the division.',
    know: ['There’s a pirate ship in the stadium, which fires its cannons when they score.'],
    home: 'Raymond James Stadium, Tampa, Florida', began: '1974, first season 1976', titles: '2, the last in February 2021', at: [27.98, -82.50],
    remember: 'Pirates sailed the Florida coast.',
  },
  'arizona-cardinals': {
    text: 'The Arizona Cardinals are the oldest professional American football team still playing. They began in Chicago in 1898, and last won a championship in 1947. The Super Bowl is the final of the season in the NFL, the top American league.',
    stories: [
      ['How they nearly won the Super Bowl', 'The Cardinals were one of the worst teams in the league for most of a century. Then Kurt Warner, a 37-year-old quarterback (the player who runs the attack and throws the ball) whom others had given up on, and Larry Fitzgerald, a great catcher of the ball, took them to the Super Bowl of February 2009. Fitzgerald ran 64 yards to put them ahead with under three minutes left. Pittsburgh won it with 35 seconds to go.'],
      ['Pat Tillman, the player who joined the army', 'Pat Tillman was a Cardinals defender who turned down millions of dollars to join the army after the attacks of 11 September 2001. He was killed in Afghanistan in 2004. The army said that the enemy had shot him, and his family found out weeks later that it was his own side, by mistake. There’s a statue of him outside the stadium.'],
    ],
    fits: 'The Cardinals left Chicago for St Louis in 1960, and St Louis for Arizona in 1988. Their championship of 1947 is so long ago that no other team in American sport has waited so long. The Bears, who also began in Chicago’s early days, are the only other team left from the league’s first season.',
    know: ['The pitch is rolled outside on wheels to grow in the sun.', 'They’re named after the colour of their shirts, not the bird.'],
    home: 'State Farm Stadium, Glendale, Arizona', began: '1898, in Chicago', titles: 'None: one final lost', at: [33.53, -112.26],
  },
  'los-angeles-rams': {
    text: 'The Los Angeles Rams are an American football team who have been champions in three cities: Cleveland, St Louis and Los Angeles. The Super Bowl is the final of the season in the NFL, the top American league.',
    stories: [
      ['How a shelf-stacker won them the Super Bowl', 'Kurt Warner stacked supermarket shelves in Iowa for a few dollars an hour after no team wanted him. In 1999 he was the Rams’ reserve quarterback (the player who runs the attack and throws the ball), in St Louis, when the first choice was hurt. He was voted the best player in the league. The Rams’ attack was called the Greatest Show on Turf, and they won the Super Bowl of January 2000 on its last play.'],
      ['How they won the Super Bowl in their own stadium', 'Sean McVay became coach in 2017 at 30, the youngest in modern times. The Rams gave away years of future picks to get stars at once, among them the quarterback Matthew Stafford, who had spent 12 seasons losing with Detroit. In February 2022, in their own stadium, he threw the winning touchdown (the main way to score, by getting the ball over the line) to Cooper Kupp with under two minutes left. Cincinnati were beaten 23–20.'],
    ],
    fits: 'The Rams moved from Cleveland to Los Angeles in 1946, and signed two black players, Kenny Washington and Woody Strode, a year before Jackie Robinson played in baseball’s top league. They left for St Louis in 1995 and came back in 2016. Aaron Donald, who retired in 2024, was one of the best defenders ever. San Francisco are their great rivals.',
    know: ['They were the first team with a badge on their helmets, painted by one of the players, in 1948.'],
    home: 'SoFi Stadium, Inglewood, California', began: '1936, in Cleveland', titles: '2, the last in February 2022', at: [33.96, -118.34],
    remember: 'Ram’s horns curl round the helmet.',
  },
  'san-francisco-49ers': {
    text: 'The San Francisco 49ers are an American football team from California. They won five Super Bowls between 1982 and 1995. The Super Bowl is the final of the season in the NFL, the top American league.',
    stories: [
      ['The catch that took them to their first Super Bowl', 'The 49ers were six points behind Dallas in January 1982, with less than a minute left, for a place in the Super Bowl. Joe Montana, their quarterback (the player who runs the attack and throws the ball), ran to his right with three men chasing him and threw the ball so high that it seemed to be going out. Dwight Clark jumped and caught it with his fingertips. It ended Dallas’s time at the top and began San Francisco’s.'],
      ['Their three greatest players', 'Bill Walsh, the coach, built an attack of short, quick passes that half the league copied. Joe Montana won four Super Bowls with it. Steve Young waited behind him for years, then won one himself in 1995, with six touchdown passes. Jerry Rice caught the ball for both. He holds records so far ahead of everyone else that they may never be broken.'],
    ],
    fits: 'The 49ers didn’t lose a Super Bowl until 2013. They’ve since lost two more, both to Kansas City, in 2020 and 2024, after leading by ten points in each. Pittsburgh and New England, with six wins, are the only teams ahead of them. The Rams, Seattle and Dallas are their great rivals.',
    know: ['They’re named after the people who came for the gold rush of 1849.'],
    home: 'Levi’s Stadium, Santa Clara, California', began: '1944', titles: '5, the last in January 1995', at: [37.40, -121.97],
    remember: 'Gold rush, 1849: hence the 49ers, and the gold.',
  },
  'seattle-seahawks': {
    text: 'The Seattle Seahawks are an American football team from the north-west corner of the United States. They’ve won two Super Bowls, in 2014 and 2026. The Super Bowl is the final of the season in the NFL, the top American league.',
    stories: [
      ['How they won their first Super Bowl', 'Seattle’s defence in the 2010s was called the Legion of Boom, for the way its players hit people. Richard Sherman and Earl Thomas were among them, and Pete Carroll was the coach. In the Super Bowl of February 2014 they met Denver, whose attack had just broken every scoring record. Seattle scored after 12 seconds and won 43–8.'],
      ['How they lost the Super Bowl from one yard', 'Seattle were a yard from winning a second Super Bowl running in February 2015, with 26 seconds left and Marshawn Lynch, one of the hardest men in the game to stop, ready to run. Pete Carroll chose a pass instead. Malcolm Butler, an unknown New England player, stepped in front and caught it. It’s often called the worst decision in the sport.'],
    ],
    fits: 'Seattle had lost their first Super Bowl, in 2006, to Pittsburgh. In February 2026 they met New England again, with a new coach, Mike Macdonald, and Sam Darnold, a quarterback (the player who runs the attack and throws the ball) whom four teams had let go. Another great defence won it for them. San Francisco and the Rams are their great rivals.',
    know: ['Their fans are called the 12th Man, and once shook the ground enough to show on an earthquake detector.'],
    home: 'Lumen Field, Seattle, Washington', began: '1974, first season 1976', titles: '2, the last in February 2026', at: [47.60, -122.33],
    remember: 'A seahawk is another name for an osprey, from the coast.',
  },
};
