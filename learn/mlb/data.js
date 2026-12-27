// The MLB learning page: what to say about each team in the quiz (quizzes/mlb/data.js), by its id.
//
//   text      a short summary, in our own words
//   home      its ground and where that is
//   began     when it was founded
//   titles    World Series won, up to December 2026
//   at        latitude and longitude of its ground
//   stories   [title, text], each a story that makes sense on its own
//   fits      where the team fits in: what came before and after, and its rivals
//   know      something that the stories leave out (optional)
//   remember  a way to remember it, if there's a good one
//
// After a change: npm run check-learn

export const MLB_TEAMS = {
  'baltimore-orioles': {
    text: 'The Baltimore Orioles are a baseball team from Maryland. They were the St Louis Browns until 1954, and have won the World Series three times. The World Series is the final of the American season, played over up to seven games.',
    stories: [
      ['Cal Ripken, who never missed a game', 'Cal Ripken grew up in Maryland, where his father worked for the Orioles, and played for them for all of his 21 seasons. From 1982 he didn’t miss a game for more than 16 years. In September 1995 he passed Lou Gehrig’s record of 2,130 in a row, which people had thought would never be beaten. The game stopped for 22 minutes while he ran round the ground shaking hands. He got to 2,632.'],
      ['How two Robinsons won them the World Series', 'Brooks Robinson, a white man from Arkansas, was the best fielder at third base there has been. Frank Robinson, a black man who had been traded by Cincinnati because he was thought to be getting old, came in 1966 and was the best hitter in the league that very year. The Orioles won their first World Series that autumn, four games to none, and another in 1970.'],
    ],
    fits: 'In St Louis the Browns were usually near the bottom, and once sent a man 1.09 metres tall in to bat. In Baltimore they were one of the best teams for 20 years, with Earl Weaver, a small, furious manager. They haven’t won since 1983. Their ground, Camden Yards, opened in 1992 and started the fashion for old-looking ones. The Yankees and Boston are their great rivals.',
    home: 'Camden Yards, Baltimore, Maryland', began: '1894, in the minor leagues', titles: '3, the last in 1983', at: [39.28, -76.62],
    remember: 'The Baltimore oriole is Maryland’s state bird, orange and black.',
  },
  'boston-red-sox': {
    text: 'The Boston Red Sox are a baseball team from Massachusetts. They play at Fenway Park, the oldest ground in the league, and once waited 86 years to win. The World Series is the final of the American season, played over up to seven games.',
    stories: [
      ['Why they waited 86 years to win', 'Babe Ruth, nicknamed the Bambino, helped the Red Sox to win three World Series as a young pitcher. After the 1919 season Harry Frazee, the owner, who also put on plays in New York, sold him to the Yankees for 100,000 dollars and a loan. The Yankees had never won anything and became the best team in the world. The Red Sox didn’t win again until 2004. People blamed a curse.'],
      ['How they won at last', 'The Red Sox had lost the first three games to the Yankees in October 2004, one round from the final, and no baseball team had ever come back from that. In the last inning (a turn at batting for each team) of the fourth game they were a run behind. Dave Roberts stole a base by inches, and they levelled. David Ortiz won it, and won the next game too. They won all four, and then the World Series without losing.'],
    ],
    fits: 'Boston won five of the first 15 World Series. During the long wait they lost four finals, each in the seventh game, among them one against the Mets in 1986 when the ball rolled through Bill Buckner’s legs. Since 2004 they’ve won three more, in 2007, 2013 and 2018. The Yankees are their great rivals.',
    know: ['Fenway Park’s left wall, the Green Monster, is 11 metres high.'],
    home: 'Fenway Park, Boston, Massachusetts', began: '1901', titles: '9, the last in 2018', at: [42.35, -71.10],
  },
  'new-york-yankees': {
    text: 'The New York Yankees are the most successful team in American sport. They’ve won the World Series 27 times. The World Series is the final of the American season, played over up to seven games.',
    stories: [
      ['How Babe Ruth changed baseball', 'Babe Ruth came to the Yankees from Boston in 1920 and changed baseball. Players had tried to hit the ball along the ground and run. Ruth tried to hit it out of the park. He hit 54 home runs (hits out of the field of play) that year, more than nearly every whole team, and 60 in 1927. So many people came to see him that the club built Yankee Stadium, which was called the house that Ruth built.'],
      ['Lou Gehrig’s farewell', 'Lou Gehrig, who batted after Babe Ruth, played 2,130 games in a row for the Yankees. In 1939 he took himself out of the team, because he could hardly hold the bat. He had a disease of the nerves that is now often called by his name. On 4 July he told a full stadium that he considered himself the luckiest man on the face of the earth. He died two years later, at 37.'],
    ],
    fits: 'The Yankees had stars in every age: Joe DiMaggio, who hit safely in 56 games running in 1941, then Mickey Mantle, Derek Jeter and Aaron Judge. They won five World Series in a row from 1949. The last was in 2009, and they lost the final of 2024 to the Dodgers, who had once been their neighbours in Brooklyn. Boston are their great rivals.',
    know: ['For almost 50 years they banned beards, and let players grow them only from 2025.', 'The numbers from 1 to 10 have all been retired, in honour of players and managers.'],
    home: 'Yankee Stadium, The Bronx, New York', began: '1903', titles: '27, the last in 2009', at: [40.83, -73.93],
  },
  'tampa-bay-rays': {
    text: 'The Tampa Bay Rays are a baseball team from the west coast of Florida. They have little money and win by being clever, but have lost all three of their World Series. The World Series is the final of the American season, played over up to seven games.',
    stories: [
      ['How they went from last place to the World Series', 'The Rays began in 1998 as the Devil Rays, and finished last in nine of their first ten seasons. Then two young men from Wall Street, Stuart Sternberg and Andrew Friedman, took over and looked for players whom richer teams had judged wrongly. In 2008 they dropped the word Devil from the name, and in the same year went from last place to the World Series. They lost it to Philadelphia.'],
      ['How a hurricane wrecked their stadium', 'The Rays’ home, Tropicana Field, is an indoor stadium whose roof was made of cloth. In October 2024 Hurricane Milton tore it to ribbons. The team had to play the whole of the next season in Tampa, across the bay, at a small ground that the Yankees use for training. The roof was mended in time for 2026, and the Rays reached the World Series that autumn.'],
    ],
    fits: 'The Rays play against the Yankees, Boston and Toronto, all far richer, and often finish above them. They pay about a quarter of what the biggest teams do. They lost the World Series of 2020 to the Dodgers, after taking off a pitcher who was doing well because the numbers said so, and that of 2026 to Milwaukee, another small club. Miami are the other team in Florida.',
    know: ['There’s a tank of real rays beyond the outfield.'],
    home: 'Tropicana Field, St. Petersburg, Florida', began: '1998, as the Devil Rays', titles: 'None: three lost', at: [27.77, -82.65],
    remember: 'They dropped the Devil in 2008, and reached the World Series that year.',
  },
  'toronto-blue-jays': {
    text: 'The Toronto Blue Jays are a baseball team from Canada, the only one in the league from outside the United States. They won the World Series in 1992 and 1993. The World Series is the final of the American season, played over up to seven games.',
    stories: [
      ['The home run that won the World Series of 1993', 'Joe Carter came in to bat for the Blue Jays in the sixth game of the World Series of 1993, against Philadelphia. They were a run behind in the last inning (a turn at batting for each team), with two men on base. He hit the ball over the left-field wall, and jumped all the way round the bases. Only one other World Series has ended with a home run (a hit out of the field of play). The commentator told him to touch them all, since he’d never hit a bigger one.'],
      ['How they nearly won in 2025', 'The Blue Jays had finished last in 2024. A year later they were in the World Series against the Dodgers, the richest team in the game. One game lasted 18 innings. In the seventh and last they were two outs from winning when Miguel Rojas, who hardly ever hit home runs, hit one. In the bottom of the same inning a Toronto runner was out at the plate by inches. The Dodgers won in the 11th.'],
    ],
    fits: 'The Blue Jays joined the league in 1977, and played their first game in snow. Montreal had the first Canadian team, the Expos, who left for Washington in 2005, so the whole of Canada now follows Toronto. José Bautista’s huge home run, and the way he flung his bat, in 2015 ended a wait of 22 years for a play-off (a knockout tie) win. The Yankees and Boston are their rivals.',
    know: ['The stadium was the first with a roof that opens all the way.'],
    home: 'Rogers Centre, Toronto, Ontario', began: '1977', titles: '2, the last in 1993', at: [43.64, -79.39],
    remember: 'Blue is the colour of Toronto’s other teams too, such as the Maple Leafs.',
  },
  'chicago-white-sox': {
    text: 'The Chicago White Sox are a baseball team from the south side of the city. They’ve won the World Series three times, and are remembered for the one they lost on purpose. The World Series is the final of the American season, played over up to seven games.',
    stories: [
      ['The players who lost on purpose', 'The White Sox were the best team in the world in 1919, and badly paid by Charles Comiskey, their owner. Gamblers offered some of the players money to lose the World Series to Cincinnati. Eight men were charged, and a jury let them off. The new head of baseball, a judge called Kenesaw Mountain Landis, banned them all for life anyway. One was Shoeless Joe Jackson, who had hit better than anyone in the final.'],
      ['The night they blew up disco records', 'Steve Dahl, a disc jockey who hated disco, asked people to bring records to a White Sox game in July 1979, to be blown up between two matches. About 50,000 came, many with no interest in baseball. The explosion made a hole in the outfield. Thousands of people ran onto the pitch, tore up the grass and lit fires. The second match couldn’t be played, and Chicago lost it.'],
    ],
    fits: 'After 1917 the White Sox didn’t win another World Series for 88 years. They did it in 2005, losing only one game in the whole of the play-offs (the knockout rounds), but Boston’s wait had got all the attention the year before. In 2024 they lost 121 games, the most of any team since 1900. The Cubs, on the north side, are their rivals. The Pope, Leo XIV, who grew up nearby, is a White Sox fan.',
    home: 'Rate Field, Chicago, Illinois', began: '1894, in Sioux City', titles: '3, the last in 2005', at: [41.83, -87.63],
  },
  'cleveland-guardians': {
    text: 'The Cleveland Guardians are a baseball team from Ohio. They were the Indians until 2021, and haven’t won the World Series since 1948, the longest wait in the game. The World Series is the final of the American season, played over up to seven games.',
    stories: [
      ['Larry Doby, one of the first black players', 'Larry Doby played his first game for Cleveland in July 1947, 11 weeks after Jackie Robinson had become the first black player in modern major-league baseball. Doby was the first in the American League, one of its two halves. Some of his own teammates wouldn’t shake his hand. The next year he hit a home run (a hit out of the field of play) that won a game of the World Series. A photograph of him hugging Steve Gromek, a white pitcher, went round the country.'],
      ['The night that cheap beer caused a riot', 'Cleveland were short of fans in 1974, so they sold beer at ten cents a cup for one night in June. Some 25,000 people came and drank a great deal. By the last inning (a turn at batting for each team) they were running onto the pitch and throwing things, and they surrounded a player of the visiting Texas team. Both teams fought their way out together with bats. The match was given to Texas.'],
    ],
    fits: 'Cleveland have come very close since 1948. In 1997 they were two outs from winning and lost to the Marlins, and in 2016 they led the Cubs by three games to one, and lost the last in extra innings after a stop for rain. The name comes from the stone figures called the Guardians of Traffic, on a bridge near the ground. Detroit are their rivals.',
    home: 'Progressive Field, Cleveland, Ohio', began: '1896, in Grand Rapids', titles: '2, the last in 1948', at: [41.50, -81.685],
    remember: 'The Guardians are giant statues on a bridge near the ground.',
  },
  'detroit-tigers': {
    text: 'The Detroit Tigers are a baseball team from Michigan. They’ve won the World Series four times, the last in 1984. The World Series is the final of the American season, played over up to seven games.',
    stories: [
      ['Ty Cobb, the great and angry hitter', 'Ty Cobb, from Georgia, played for Detroit from 1905 to 1926, and hit the ball safely more than a third of the times he batted, for 24 years. He was also one of the angriest men in sport. He slid into bases with his spikes up, fought with teammates, and once climbed into the crowd to beat a man who had insulted him. He was among the first five players chosen for the Hall of Fame, with more votes than Babe Ruth.'],
      ['How they won the World Series of 1984', 'The Tigers of 1984 won 35 of their first 40 games, the best start any team has had, and were top all season. Alan Trammell and Lou Whitaker played side by side in the middle of the field for 19 years, longer than any other pair. Kirk Gibson, from Michigan, hit two home runs (hits out of the field of play) in the last game of the World Series, against San Diego.'],
    ],
    fits: 'The Tigers have been in Detroit since the league began in 1901. Hank Greenberg, one of the first great Jewish players, starred for them in the 1930s, and Miguel Cabrera, from Venezuela, in this century. In 2003 they lost 119 games, and three years later were in the World Series. Tarik Skubal, a pitcher, was their star of the mid-2020s. Cleveland and Chicago are their rivals.',
    home: 'Comerica Park, Detroit, Michigan', began: '1894', titles: '4, the last in 1984', at: [42.34, -83.05],
    remember: 'Detroit has Tigers and Lions.',
  },
  'kansas-city-royals': {
    text: 'The Kansas City Royals are a baseball team from Missouri. They won the World Series in 1985 and 2015. The World Series is the final of the American season, played over up to seven games.',
    stories: [
      ['The argument over a sticky bat', 'George Brett, the Royals’ greatest player, hit a home run (a hit out of the field of play) in New York in July 1983 to put them ahead. The Yankees’ manager complained that the sticky pine tar on the bat went too far up, and the umpire gave Brett out. He ran at the umpire with his arms waving and his eyes bulging, and had to be held back. The league decided later that the home run should count, and the end of the game was played 25 days afterwards.'],
      ['How they lost a World Series, then won one', 'The Royals hadn’t been in the play-offs (the knockout rounds) for 29 years when they got to the World Series of 2014. In the last inning (a turn at batting for each team) of the last game they were a run behind San Francisco, with Alex Gordon on third base, 90 feet from levelling it. He was left there. The next year they came back, beat the New York Mets, and kept on scoring in the last innings. About 800,000 people came to the parade.'],
    ],
    fits: 'The Royals began in 1969, after the Athletics had left the city for Oakland. Their name comes from a cattle show, the American Royal, and perhaps also from the Monarchs, the city’s great team in the leagues for black players, where Jackie Robinson once played. Bobby Witt Jr. is their star now. St Louis, at the other end of the state, are their rivals.',
    know: ['There’s a row of fountains behind the outfield.', 'The song Royals, by Lorde, was inspired by a photo of Brett in his shirt.'],
    home: 'Kauffman Stadium, Kansas City, Missouri', began: '1969', titles: '2, the last in 2015', at: [39.05, -94.48],
    remember: 'They’re named after a livestock show, the American Royal.',
  },
  'minnesota-twins': {
    text: 'The Minnesota Twins are a baseball team named after the twin cities of Minneapolis and Saint Paul. They’ve won two World Series there, in 1987 and 1991. The World Series is the final of the American season, played over up to seven games.',
    stories: [
      ['How they won the World Series of 1991', 'The Twins and Atlanta had both finished last in 1990, and met in the World Series of 1991. Five of the seven games were won by a single run. In the sixth, Kirby Puckett, a small, round, much-loved man, made a leaping catch against the wall and then won it with a home run (a hit out of the field of play). In the seventh Jack Morris pitched ten innings (a turn at batting for each team) without letting in a run, and the Twins won 1–0.'],
      ['Why they were so hard to beat at home', 'The Twins used to play indoors, at the Metrodome, where the roof was white, balls got lost against it, and the noise was as loud as a jet plane. They won all eight of their World Series games there, in 1987 and 1991, and lost all six of the games away. In 2010 they moved to an open ground, in one of the coldest cities in the league. That December the old roof fell in under the snow.'],
    ],
    fits: 'As the Washington Senators they had been so bad that people joked that Washington was first in war, first in peace and last in the American League. They won just once there, in 1924, and moved in 1961. They then had an awful record against the Yankees, and lost 18 play-off (knockout) games running until 2023. Chicago and Cleveland are their rivals.',
    home: 'Target Field, Minneapolis, Minnesota', began: '1894, in Kansas City', titles: '3, the last in 1991', at: [44.98, -93.28],
    remember: 'The Twin Cities are Minneapolis and St Paul.',
  },
  athletics: {
    text: 'The Athletics are a baseball team on their way from Oakland to Las Vegas. They play in Sacramento while they wait, and use no city in their name. The World Series is the final of the American season, played over up to seven games.',
    stories: [
      ['How they used statistics to win', 'Billy Beane ran the Athletics from 1997 with one of the smallest budgets in baseball. He and his assistant Paul DePodesta used statistics to find players whom others had missed, such as men who were good at not getting out but looked wrong. In 2002 the team won 20 games running, more than any team in its half of the league had won before. Michael Lewis wrote a book about it, Moneyball, and Brad Pitt played Beane in the film.'],
      ['The owner who paid players to grow moustaches', 'Charlie Finley, who owned the Athletics in the 1970s, dressed them in green and gold with white shoes, and paid the players 300 dollars each to grow a moustache. He kept a mule as a mascot, and they all hated him. They won three World Series running, from 1972, with Reggie Jackson, Rollie Fingers and Catfish Hunter. Then he let nearly all of them go.'],
    ],
    fits: 'The team began in Philadelphia in 1901, where Connie Mack managed them for 50 years, in a suit. They won five of their nine World Series there. They moved to Kansas City in 1955 and Oakland in 1968. By 2024 Oakland had lost its basketball, American football and baseball teams within five years or so. San Francisco, across the bay, were their rivals.',
    know: ['Their badge is an elephant, after a rival called them a white elephant in 1902.'],
    home: 'Sutter Health Park, West Sacramento, California', began: '1901, in Philadelphia', titles: '9, the last in 1989', at: [38.58, -121.51],
  },
  'houston-astros': {
    text: 'The Houston Astros are a baseball team from Texas. They won the World Series in 2017 and 2022, but the first was spoiled by cheating. The World Series is the final of the American season, played over up to seven games.',
    stories: [
      ['How they cheated in 2017', 'The Astros used a camera in 2017 to watch the signs that the other team’s catcher makes to tell the pitcher what to throw. Someone near the dugout then banged on a rubbish bin to warn the batter. Mike Fiers, who had pitched for them, told reporters two years later. The manager was banned for a year and sacked. The players weren’t punished, and the title was left standing, which made other teams furious.'],
      ['How they won again in 2022', 'The Astros went on being booed wherever they went. In 2022 they reached the World Series for the fourth time in six years, against Philadelphia. Four of their pitchers together went through a whole game without letting anyone hit safely, which had been done only once before in a World Series. Dusty Baker, their manager, was 73, loved by everyone, and had waited 25 seasons to win.'],
    ],
    fits: 'The team began in 1962 as the Colt .45s, and changed their name three years later for the city’s astronauts. Their old home, the Astrodome, was the first indoor baseball ground. The grass inside died for lack of light, so a plastic kind was laid and named AstroTurf. José Altuve, one of the smallest men in the game, has been their star. The Texas Rangers are their great rivals.',
    home: 'Daikin Park, Houston, Texas', began: '1962, as the Colt .45s', titles: '2, the last in 2022', at: [29.76, -95.36],
    remember: 'Astros for the astronauts: NASA’s Mission Control is in Houston.',
  },
  'los-angeles-angels': {
    text: 'The Los Angeles Angels are a baseball team who play not in Los Angeles but in Anaheim, near Disneyland. They won the World Series in 2002. The World Series is the final of the American season, played over up to seven games.',
    stories: [
      ['How they won the World Series', 'The Angels were a game from losing the World Series of 2002, five runs behind San Francisco with eight outs left. On the big screen they showed a film of a monkey jumping up and down, as they did whenever they needed runs. The crowd banged plastic sticks together. Scott Spiezio hit a home run (a hit out of the field of play) that brought in three, Troy Glaus hit the ball to the wall to put them ahead, and they won the next game as well.'],
      ['The two stars who never won together', 'Mike Trout was the best player in the game for most of the 2010s. Shohei Ohtani came from Japan in 2018, and was a top pitcher and a top hitter at once, which nobody had been since Babe Ruth. They played together here for six seasons, and the Angels didn’t win more games than they lost in any of them. Their one great meeting was as opponents: Ohtani got Trout out to win the World Baseball Classic for Japan in 2023.'],
    ],
    fits: 'Gene Autry, the singing cowboy of films, was the first owner, in 1961. The team has been called after Los Angeles, California and Anaheim, and at one time after two of them together. Ohtani left in 2023 for the Dodgers, 30 miles up the road, and won the World Series in his first two seasons there. The Angels haven’t been in the play-offs (the knockout rounds) since 2014, the longest wait in the league.',
    home: 'Angel Stadium, Anaheim, California', began: '1961', titles: '1, in 2002', at: [33.80, -117.88],
    remember: 'Los Angeles is Spanish for the angels.',
  },
  'seattle-mariners': {
    text: 'The Seattle Mariners are a baseball team from the north-west of the United States. They’re the only one never to have played in a World Series. The World Series is the final of the American season, played over up to seven games.',
    stories: [
      ['The hit that saved the team', 'The Mariners had never won a thing, and the owners wanted to leave, when they reached the play-offs (the knockout rounds) of 1995. In the last game against the Yankees they were a run behind in the 11th inning (a turn at batting for each team). Edgar Martínez hit the ball into the left corner. Ken Griffey ran all the way from first base and slid home to win it, and grinned from under the pile of teammates. The city soon agreed to build a new ground.'],
      ['Ichiro Suzuki, their star from Japan', 'Ichiro Suzuki was already a star in Japan when he came to Seattle in 2001, at 27, as the first hitter from there to play every day in the top American league. He hit the ball where nobody was standing, and ran like the wind. He was the league’s best player in his first season. In 2004 he had 262 hits, a record. In 2025 he was the first Japanese player in the Hall of Fame, one vote short of everyone.'],
    ],
    fits: 'The Mariners won 116 games in 2001, which equalled the record, and still lost to the Yankees a round short of the World Series. They then missed the play-offs for 20 years. In 2025, when Cal Raleigh, their catcher, hit 60 home runs (hits out of the field of play), they were eight outs from the World Series, and Toronto beat them. Houston and Texas are in their division.',
    know: ['Ken Griffey and his son of the same name played for them together, and hit home runs one after the other.'],
    home: 'T-Mobile Park, Seattle, Washington', began: '1977', titles: 'None: never in one', at: [47.59, -122.33],
    remember: 'A mariner is a sailor, and Seattle is a port.',
  },
  'texas-rangers': {
    text: 'The Texas Rangers are a baseball team from Arlington, between Dallas and Fort Worth. They won their first World Series in 2023. The World Series is the final of the American season, played over up to seven games.',
    stories: [
      ['How they lost the World Series of 2011', 'The Rangers led St Louis by two runs in the last inning (a turn at batting for each team) of the sixth game of the World Series of 2011, and needed one more strike. David Freese of St Louis hit the ball over Nelson Cruz’s head to level it. In the next inning Texas went two ahead again, and again were one strike away, and again St Louis levelled. Freese then won it with a home run (a hit out of the field of play). Texas lost the next night.'],
      ['How they won the World Series of 2023', 'Bruce Bochy had won three World Series with San Francisco and had retired when the Rangers talked him into coming back for 2023, at 67. They had lost 102 games two years before. They only just got into the play-offs (the knockout rounds), and then won all 11 of the games they played away from home, which nobody had ever done. Corey Seager was the best player of the final, against Arizona.'],
    ],
    fits: 'The team began in 1961 as the second Washington Senators, after the first had left for Minnesota, and moved to Texas in 1972. Nolan Ryan, who threw faster than anyone, finished his career here at 46, and once punched a much younger man who ran at him. George W. Bush was one of the owners before he became governor of Texas. Houston are their great rivals.',
    home: 'Globe Life Field, Arlington, Texas', began: '1961, as the Washington Senators', titles: '1, in 2023', at: [32.75, -97.08],
    remember: 'The Texas Rangers are the state’s own police.',
  },
  'atlanta-braves': {
    text: 'The Atlanta Braves are a baseball team from Georgia, and the oldest in the country to have played without a break. They’ve won the World Series in three different cities. The World Series is the final of the American season, played over up to seven games.',
    stories: [
      ['How Hank Aaron broke Babe Ruth’s record', 'Hank Aaron had 713 home runs (hits out of the field of play) at the end of 1973, one behind Babe Ruth’s record, which many white Americans thought sacred. All winter he got letters threatening to kill him because he was black. On 8 April 1974, in Atlanta, he hit number 715. Two students ran on and patted his back as he went round, and his mother hugged him at the end as if to shield him. He finished with 755.'],
      ['How they finished top 14 times in a row', 'The Braves finished top of their division every full season from 1991 to 2005. Greg Maddux, Tom Glavine and John Smoltz, three of the best pitchers of their time, were all in the team at once, and Bobby Cox was the manager. Yet they won the World Series only once in those years, in 1995. They won again in 2021, after losing Ronald Acuña, their best player, halfway through.'],
    ],
    fits: 'The Braves began in Boston in 1871, moved to Milwaukee in 1953 and to Atlanta in 1966, when they were the first big team of any sport in the Deep South. They won in Boston in 1914, after being last in July, and in Milwaukee in 1957. They now play in the suburbs, in a ground with a small town built round it. The Mets and Philadelphia are their great rivals.',
    home: 'Truist Park, Cumberland, Georgia', began: '1871, in Boston', titles: '4, the last in 2021', at: [33.89, -84.47],
  },
  'miami-marlins': {
    text: 'The Miami Marlins are a baseball team from Florida. They’ve never finished top of their division, but have won the World Series twice, in 1997 and 2003. The World Series is the final of the American season, played over up to seven games.',
    stories: [
      ['The champions who were sold at once', 'Wayne Huizenga, who had made a fortune from video shops and rubbish lorries, spent heavily on stars for the Marlins in 1997. In only their fifth season they won the World Series, when Édgar Rentería, a young shortstop from Colombia, drove in the winning run in the 11th inning (a turn at batting for each team) of the last game against Cleveland. Huizenga then sold nearly the whole team. The next year they lost 108 games.'],
      ['The fan who got in the way of a catch', 'The Marlins were five outs from being knocked out in Chicago in October 2003. A ball drifted towards the front row, and Steve Bartman, a Cubs fan in headphones, reached for it, as others did, and stopped a Cubs player from catching it. The Marlins then scored eight runs. They won the next night, and went on to beat the Yankees in the World Series. Bartman had to be led out by guards, and went into hiding.'],
    ],
    fits: 'The Marlins joined the league in 1993 with Colorado. After 2003 they again let their best players go, among them Miguel Cabrera. José Fernández, a young pitcher who had escaped from Cuba by boat and jumped in to save his mother, died in a boat crash in 2016, at 24. They reached the play-offs (the knockout rounds) in 2020 and 2023. Tampa Bay are the other team in Florida.',
    home: 'LoanDepot Park, Miami, Florida', began: '1993, as the Florida Marlins', titles: '2, the last in 2003', at: [25.78, -80.22],
    remember: 'Marlin are big game fish, caught off Miami.',
  },
  'new-york-mets': {
    text: 'The New York Mets are a baseball team from Queens. They’ve won the World Series twice, in 1969 and 1986, both times when it looked very unlikely. The World Series is the final of the American season, played over up to seven games.',
    stories: [
      ['How the worst team won the World Series', 'The Mets lost 120 games in 1962, their first season. Casey Stengel, their old and funny manager, asked whether anybody there could play the game. They finished last or next to last for years. In 1969, with Tom Seaver, a young pitcher from California, they came from far behind to pass Chicago, and beat Baltimore in the World Series by four games to one. They’re still called the Miracle Mets.'],
      ['How they won the World Series of 1986', 'The Mets were two runs behind Boston in the tenth inning (a turn at batting for each team) of the sixth game of the World Series of 1986, with two out and nobody on base. The scoreboard had already flashed its congratulations to Boston. Three hits and a wild pitch brought them level. Then Mookie Wilson hit a gentle ball along the ground, and it rolled between the legs of Bill Buckner of Boston. The Mets won, and won the last game too.'],
    ],
    fits: 'New York had lost two teams, the Dodgers and the Giants, to California after 1957. The Mets were started in 1962 to fill the gap, and took their blue from one and their orange from the other. They lost the World Series of 2000 to the Yankees, and that of 2015 to Kansas City. In 2024 they gave Juan Soto the biggest contract in sport, 765 million dollars. Philadelphia and Atlanta are their rivals.',
    home: 'Citi Field, Queens, New York', began: '1962', titles: '2, the last in 1986', at: [40.76, -73.85],
    remember: 'Mets is short for the Metropolitans.',
  },
  'philadelphia-phillies': {
    text: 'The Philadelphia Phillies are a baseball team from Pennsylvania. They’ve lost more games than any other professional team in any sport, over 11,000, and won the World Series twice. The World Series is the final of the American season, played over up to seven games.',
    stories: [
      ['How they won after 97 years', 'The Phillies began in 1883 and had won nothing at all by 1980. That year they had Mike Schmidt, the best third baseman of his time, and Steve Carlton, a pitcher who never spoke to reporters. Tug McGraw, another pitcher, got the last man of the World Series out against Kansas City with the bases full. Police on horses and with dogs stood round the pitch to keep the crowd off it.'],
      ['The home run that took them to the World Series', 'Bryce Harper, one of the best players in the game, joined the Phillies in 2019 for 13 years. In October 2022 they were a run behind San Diego in the eighth inning (a turn at batting for each team), in the rain, one win from the World Series. Harper hit a home run (a hit out of the field of play) to left field, and the noise was heard across the city. They’d been the last team into the play-offs (the knockout rounds). Houston beat them in the World Series.'],
    ],
    fits: 'In 1964 the Phillies led by six and a half games with 12 to play, and lost ten in a row to miss the World Series. Older fans have never got over it. They won in 2008 as well, with Chase Utley, Ryan Howard and Cole Hamels, in a last game that was stopped by rain for two days. The Mets and Atlanta are their great rivals.',
    know: ['Their mascot, a big green creature, is called the Phillie Phanatic.'],
    home: 'Citizens Bank Park, Philadelphia, Pennsylvania', began: '1883', titles: '2, the last in 2008', at: [39.91, -75.17],
  },
  'washington-nationals': {
    text: 'The Washington Nationals are a baseball team from the American capital. They were the Montreal Expos until 2005, and won the World Series in 2019. The World Series is the final of the American season, played over up to seven games.',
    stories: [
      ['How they won the World Series', 'The Nationals had lost 31 of their first 50 games in 2019. Gerardo Parra, a new player who wasn’t hitting, chose the children’s song Baby Shark as the music for when he came in to bat, because his small daughter loved it. Soon the whole crowd was clapping along like jaws. They reached the World Series against Houston, and won all four of their games in Houston and none at home, which had never happened before.'],
      ['The race between four presidents', 'People in giant foam heads of George Washington, Thomas Jefferson, Abraham Lincoln and Theodore Roosevelt run round the pitch in the fourth inning (a turn at batting for each team) of every home game. Roosevelt always lost. He’d fall over, go the wrong way or stop for a rest, more than 500 times in all, from 2006. Fans, and even some senators, campaigned for him. He won at last in October 2012, on the last day of the season.'],
    ],
    fits: 'Washington had already lost two teams called the Senators, to Minnesota in 1960 and to Texas in 1971, and had to wait 33 years for another. In Montreal the Expos had the best record in the game in 1994 when a strike ended the season, and they never recovered. Since 2019 the Nationals have let their stars go, Juan Soto among them, and started again. Baltimore are their neighbours.',
    home: 'Nationals Park, Washington, D.C.', began: '1969, as the Montreal Expos', titles: '1, in 2019', at: [38.87, -77.01],
    remember: 'Washington is the nation’s capital.',
  },
  'chicago-cubs': {
    text: 'The Chicago Cubs are a baseball team from the north side of the city. They won the World Series in 1908 and then not until 2016, the longest wait in American sport. The World Series is the final of the American season, played over up to seven games.',
    stories: [
      ['Why people said that they were cursed', 'Billy Sianis, who kept a bar in Chicago, bought two tickets for a game of the World Series of 1945, one for himself and one for his goat, Murphy. They were turned away, because the goat smelled. Sianis is said to have declared that the Cubs would never win again. They lost that World Series, and weren’t in another for 71 years. Fans brought goats to the ground to try to lift the curse.'],
      ['How they won after 108 years', 'The Cubs were three games to one down to Cleveland in the World Series of 2016, and got back to 3–3. In the last game they led 6–3 in the eighth inning (a turn at batting for each team), and Cleveland levelled. Then it rained for 17 minutes. Jason Heyward called the team together in a weights room and told them that they were the best in the game. They scored two in the tenth inning and won 8–7. About five million people came to the parade.'],
    ],
    fits: 'The Cubs began in 1870 as the White Stockings, and are one of two teams left from the first season of the National League, in 1876. Atlanta are the other. In 1908 they’d won two World Series running. Ernie Banks, called Mr Cub, played here for 19 seasons without ever being in a play-off (a knockout tie). St Louis are their great rivals, and the White Sox their neighbours.',
    know: ['Ivy grows on the wall of the outfield, and balls get lost in it.', 'The ground had no floodlights until 1988.'],
    home: 'Wrigley Field, Chicago, Illinois', began: '1870, as the White Stockings', titles: '3, the last in 2016', at: [41.95, -87.66],
    remember: 'Cubs are baby bears: Chicago has both.',
  },
  'cincinnati-reds': {
    text: 'The Cincinnati Reds are a baseball team from Ohio, from the city that had the first openly professional team. They’ve won the World Series five times. The World Series is the final of the American season, played over up to seven games.',
    stories: [
      ['Their great team of the 1970s', 'The Reds of the 1970s were called the Big Red Machine. Johnny Bench was perhaps the best catcher ever, Joe Morgan could hit, run and field, and Pete Rose never stopped running. In 1975 they beat Boston in one of the greatest World Series, and in 1976 they won all seven of their games in the play-offs (the knockout rounds), which no team had done before.'],
      ['Why Pete Rose was banned', 'Pete Rose was born in Cincinnati, and had more hits than anyone in the history of the game, 4,256. In 1989, when he was the Reds’ manager, he was banned for life for betting on baseball. He denied it for 15 years and then admitted it. He was kept out of the Hall of Fame, and died in 2024. The next year the ban was lifted for players who have died.'],
    ],
    fits: 'The Red Stockings of 1869, all paid, travelled the country and won every game. Today’s club began in 1881. It won the World Series of 1919, which Chicago’s players had been bribed to lose, and that of 1990, to everyone’s surprise, against Oakland. In the 1950s they called themselves the Redlegs, when reds meant communists. St Louis and Pittsburgh are their old rivals.',
    home: 'Great American Ball Park, Cincinnati, Ohio', began: '1881', titles: '5, the last in 1990', at: [39.10, -84.51],
  },
  'milwaukee-brewers': {
    text: 'The Milwaukee Brewers are a baseball team from Wisconsin, from a city known for its beer. They won their first World Series in 2026. The World Series is the final of the American season, played over up to seven games.',
    stories: [
      ['How they won their first World Series', 'The Brewers come from the smallest market in the league, and spend far less than teams in New York or Los Angeles. For years they won plenty of games from April to September and then went out early. They had the best record in the league in 2025, and the Dodgers beat them without losing a game. In 2026 they got to the World Series again, and beat Tampa Bay, who have even less money.'],
      ['How the team came to Milwaukee in six days', 'The team began in 1969 as the Seattle Pilots, in a ground so poor that the toilets stopped working when the crowd was big. It went bankrupt after one season. Bud Selig, a car dealer in Milwaukee, bought it in court six days before the first game of 1970. The lorries with the kit were waiting in Utah to be told which way to drive. The name of the Pilots was unpicked from the shirts.'],
    ],
    fits: 'Milwaukee had lost its first team, the Braves, to Atlanta after the season of 1965. The Brewers’ one earlier World Series was in 1982, with Robin Yount and Paul Molitor, and St Louis beat them in seven games. Selig later became the head of all baseball. Hank Aaron, who had been a star here with the Braves, finished his career as a Brewer. The Cubs, 90 miles south, are their great rivals.',
    know: ['People dressed as sausages race round the field in every home game.'],
    home: 'American Family Field, Milwaukee, Wisconsin', began: '1969, as the Seattle Pilots', titles: '1, in 2026', at: [43.03, -87.97],
    remember: 'Milwaukee was the beer capital of America.',
  },
  'pittsburgh-pirates': {
    text: 'The Pittsburgh Pirates are a baseball team from Pennsylvania. They played in the first World Series, in 1903, and have won it five times since. The World Series is the final of the American season, played over up to seven games.',
    stories: [
      ['Roberto Clemente, who died taking aid', 'Roberto Clemente, from Puerto Rico, played for the Pirates for 18 seasons, threw better than anyone and won two World Series. He spoke up for players from Latin America. In December 1972 an earthquake destroyed much of Managua, in Nicaragua. Clemente heard that aid was being stolen, and went along with it himself on New Year’s Eve. The plane, old and overloaded, crashed into the sea. He’d made exactly 3,000 hits.'],
      ['The home run that won the World Series of 1960', 'Bill Mazeroski was known for his fielding, not his hitting. The Pirates and the Yankees were level at 9–9 in the last inning (a turn at batting for each team) of the last game of the World Series of 1960. The Yankees had scored more than twice as many runs in the seven games. Mazeroski hit the second ball over the wall, and ran home waving his cap. It’s still the only World Series won with a home run (a hit out of the field of play) in the last inning of the seventh game.'],
    ],
    fits: 'The Pirates got their name in 1891 when another club accused them of stealing a player. Honus Wagner was their first great star, and a card with his picture is worth millions of dollars. In 1979 they won to the sound of the disco song We Are Family. They then had 20 losing seasons in a row, from 1993. Paul Skenes, a young pitcher, is their star now. Philadelphia, at the other end of the state, are old rivals.',
    home: 'PNC Park, Pittsburgh, Pennsylvania', began: '1882', titles: '5, the last in 1979', at: [40.45, -80.01],
    remember: 'They were called pirates in 1890 for taking another club’s player.',
  },
  'st-louis-cardinals': {
    text: 'The St Louis Cardinals are a baseball team from Missouri. They’ve won the World Series 11 times, second only to the Yankees. The World Series is the final of the American season, played over up to seven games.',
    stories: [
      ['How they won the World Series of 2011', 'The Cardinals were ten and a half games behind in late August 2011, and got into the play-offs (the knockout rounds) on the last night. In the sixth game of the World Series Texas needed only one more strike to win. David Freese, who grew up in St Louis, hit the ball over the fielder’s head to level. In the next inning (a turn at batting for each team) the same thing happened again, with Lance Berkman. Freese then hit the winning home run (a hit out of the field of play), and the Cardinals won the next night.'],
      ['Stan Musial, their greatest player', 'Stan Musial played for the Cardinals for 22 seasons and was never once sent off. Fans in Brooklyn, whom he kept beating, called him the Man. He had 1,815 hits at home and 1,815 away. He played the harmonica for anyone who asked, for the rest of his long life. His statue outside the ground calls him baseball’s perfect knight.'],
    ],
    fits: 'The Cardinals grew strong in the 1920s, when Branch Rickey, who ran them, had the idea of owning smaller clubs to train young players. The same man later signed Jackie Robinson for Brooklyn. Bob Gibson was so hard to hit in 1968 that the rules were changed to help batters. For years no team played further south or west, so half of America listened to them on the radio. The Cubs are their great rivals.',
    know: ['The name came from the red of their uniforms, and the bird followed later.'],
    home: 'Busch Stadium, St. Louis, Missouri', began: '1882', titles: '11, the last in 2011', at: [38.62, -90.19],
  },
  'arizona-diamondbacks': {
    text: 'The Arizona Diamondbacks are a baseball team from Phoenix, named after a rattlesnake. They won the World Series in 2001, in only their fourth season. The World Series is the final of the American season, played over up to seven games.',
    stories: [
      ['How they won the World Series', 'The Diamondbacks met the Yankees in the World Series of 2001, seven weeks after the attacks on New York, and much of the country wanted the Yankees to win. In the last inning (a turn at batting for each team) of the last game Arizona were a run behind, and facing Mariano Rivera, the best closing pitcher ever. They levelled. Then Luis Gonzalez hit a soft ball that just cleared the fielders, and Arizona had won.'],
      ['Randy Johnson, the giant pitcher', 'Randy Johnson, called the Big Unit, was 2.08 metres tall and threw at almost 100 miles an hour. He and Curt Schilling won all four of Arizona’s games in the World Series of 2001 between them. Johnson won the last after pitching the night before as well. That spring one of his throws had hit a dove that flew across, in a puff of feathers. The pitch didn’t count.'],
    ],
    fits: 'The Diamondbacks joined the league in 1998, along with Tampa Bay. The owners spent money they didn’t have on the team of 2001, and three years later it lost 111 games. In 2023 they sneaked into the play-offs (the knockout rounds), got all the way to the World Series, and lost to Texas. The Dodgers are their great rivals.',
    know: ['There’s a swimming pool beyond the outfield.'],
    home: 'Chase Field, Phoenix, Arizona', began: '1998', titles: '1, in 2001', at: [33.45, -112.07],
    remember: 'The diamondback is a desert rattlesnake, and baseball is played on a diamond.',
  },
  'colorado-rockies': {
    text: 'The Colorado Rockies are a baseball team from Denver, a mile above sea level. They’ve reached one World Series, in 2007, and lost it. The World Series is the final of the American season, played over up to seven games.',
    stories: [
      ['Why the ball flies further in Denver', 'The air in Denver is so thin that a baseball flies about a tenth further there, and curves less. When the ground opened in 1995 so many home runs (hits out of the field of play) were hit that games looked like a different sport. Since 2002 the Rockies have kept the balls in a damp store, so that they don’t dry out and fly even more. It helps a little. Pitchers still hate coming.'],
      ['How they reached the World Series', 'The Rockies were in the middle of the table in the middle of September 2007. Then they won 14 of their last 15 games, the last of them in 13 innings (turns at batting for each team) against San Diego, when Matt Holliday slid home head first. They won their first seven games in the play-offs (the knockout rounds) as well: 21 out of 22. After that they had to wait eight days for the World Series. Boston won it without losing a game.'],
    ],
    fits: 'The Rockies joined the league in 1993 with Florida’s Marlins, and nearly 4.5 million people came to see them that year, still a record. They’ve never finished top of their division. Todd Helton, who played nowhere else for 17 seasons, was their best player. In 2025 they lost 119 games. The Dodgers, Arizona, San Diego and San Francisco are in their division.',
    know: ['A row of purple seats marks one mile above sea level.'],
    home: 'Coors Field, Denver, Colorado', began: '1993', titles: 'None: one lost', at: [39.76, -104.99],
  },
  'los-angeles-dodgers': {
    text: 'The Los Angeles Dodgers are a baseball team who moved from Brooklyn in 1958. They won the World Series in 2024 and 2025. The World Series is the final of the American season, played over up to seven games.',
    stories: [
      ['Jackie Robinson, who broke the colour bar', 'No black player had been allowed in the major leagues since the 1880s. Branch Rickey, who ran the Brooklyn Dodgers, chose Jackie Robinson to change that, and asked him not to hit back for three years, whatever was done to him. Robinson played his first game on 15 April 1947. He was threatened, spat at and spiked, and was voted the best new player of the year. Every player in the league now wears his number, 42, on that date.'],
      ['Shohei Ohtani’s greatest game', 'Shohei Ohtani, from Japan, is the only man of modern times to be a great pitcher and a great hitter at once. He signed for the Dodgers in 2023 for 700 million dollars. In October 2025, in the game that took them to the World Series, he struck out ten Milwaukee batters and hit three home runs (hits out of the field of play). It’s been called the best game anyone has ever played.'],
    ],
    fits: 'In Brooklyn the Dodgers lost the World Series to the Yankees again and again, and beat them just once, in 1955. Two years later the owner, Walter O’Malley, took them to California, and Brooklyn never forgave him. Sandy Koufax was the great pitcher of the 1960s. In 2025 they were the first team in 25 years to win two years running, beating Toronto. San Francisco, who left New York at the same time, are their great rivals.',
    home: 'Dodger Stadium, Los Angeles, California', began: '1883, in Brooklyn', titles: '9, the last in 2025', at: [34.07, -118.24],
    remember: 'People in Brooklyn had to dodge the trams.',
  },
  'san-diego-padres': {
    text: 'The San Diego Padres are a baseball team from the south of California. They’ve played in two World Series and lost both. The World Series is the final of the American season, played over up to seven games.',
    stories: [
      ['Tony Gwynn, called Mr Padre', 'Tony Gwynn, called Mr Padre, spent all 20 of his seasons in San Diego, though he could have earned far more elsewhere. He was round and cheerful, and among the first players to film himself batting and study it. He was the league’s best hitter eight times. In 1994 he was hitting better than anyone had for 53 years when a strike ended the season. He died in 2014, and thousands came to say goodbye.'],
      ['When the head of McDonald’s owned them', 'Ray Kroc, who had made McDonald’s into a giant, bought the Padres in 1974, when they were about to move to Washington. At his first home game they played so badly that he took the microphone and told the crowd he had never seen such stupid ball playing in his life. The fans cheered. The team went on losing for years, but reached the World Series of 1984, months after his death.'],
    ],
    fits: 'The Padres are named after the Spanish priests who started a mission in San Diego in 1769, and began exactly 200 years later. They lost the World Series of 1984 to Detroit and that of 1998 to the Yankees. In the 2020s, with Manny Machado and Fernando Tatís Jr., they spent like a big club and filled the ground every night. The Dodgers are their great rivals.',
    know: ['The corner of an old warehouse is one of the posts of their ground.'],
    home: 'Petco Park, San Diego, California', began: '1969', titles: 'None: two lost', at: [32.71, -117.16],
    remember: 'Padres are Spanish priests, who founded the first mission in California at San Diego.',
  },
  'san-francisco-giants': {
    text: 'The San Francisco Giants are a baseball team who moved from New York in 1958. They’ve won the World Series eight times, three of them between 2010 and 2014. The World Series is the final of the American season, played over up to seven games.',
    stories: [
      ['Willie Mays’s famous catch', 'Willie Mays, from Alabama, could do everything on a baseball field, and laughed while he did it. In the first game of the World Series of 1954, in New York, a Cleveland batter hit the ball about 460 feet. Mays ran with his back to it, caught it over his shoulder, spun round and threw. It’s known simply as the Catch. The Giants won that World Series. Mays died in 2024, at 93, two days before a game in his honour.'],
      ['How they won the World Series of 2014', 'Madison Bumgarner, a big farm boy from North Carolina, had already won two games of the World Series of 2014 against Kansas City. Pitchers normally need four days to recover. After two he came into the last game in the fifth inning (a turn at batting for each team), with the Giants a run ahead, and pitched to the end without letting in a run. It was the Giants’ third title in five years, all under Bruce Bochy.'],
    ],
    fits: 'In New York the Giants won five World Series. In 1951 Bobby Thomson’s last-minute home run (a hit out of the field of play) beat Brooklyn for a place in another, and was called the “shot heard round the world”. Barry Bonds hit 762 home runs, more than anyone, 73 of them in 2001, but was suspected of taking drugs, and has been kept out of the Hall of Fame. The Dodgers have been their great rivals on both coasts.',
    know: ['Some home runs land in the bay, where people wait in kayaks.'],
    home: 'Oracle Park, San Francisco, California', began: '1883, in New York', titles: '8, the last in 2014', at: [37.78, -122.39],
  },
};
