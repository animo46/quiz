// The NHL learning page: what to say about each team in the quiz (quizzes/nhl/data.js), by its id.
//
//   text      a short summary, in our own words
//   home      its ground and where that is
//   began     when it was founded
//   titles    Stanley Cups won, up to December 2026
//   at        latitude and longitude of its ground
//   stories   [title, text], each a story that makes sense on its own
//   fits      where the team fits in: what came before and after, and its rivals
//   know      something that the stories leave out (optional)
//   remember  a way to remember it, if there's a good one
//
// After a change: npm run check-learn

export const NHL_TEAMS = {
  'boston-bruins': {
    text: 'The Boston Bruins are an ice hockey team from Massachusetts, and were the first American team in the league. They’ve won the Stanley Cup six times. The Stanley Cup is the trophy for the champions of the NHL, the top league, and the final is up to seven games.',
    stories: [
      ['Bobby Orr’s flying goal', 'Bobby Orr was a defender who skated the length of the ice and scored like a forward, which nobody had done before him. In May 1970, in extra time, he scored the goal that won the Stanley Cup against St Louis, and was tripped as he shot. The photograph of him flying through the air with his arms out is the most famous in the sport. He scored the winner again in the final of 1972. Bad knees ended his career at 30.'],
      ['The record season that ended early', 'The Bruins won 65 games in 2022–23, more than any team ever had. In the first round of the play-offs (the knockout rounds) they led Florida, who had only just got in, by three games to one. They lost the next three, the last in extra time at home. Patrice Bergeron, their captain, retired soon afterwards.'],
    ],
    fits: 'The Bruins are one of the Original Six, the only teams in the league from 1942 to 1967. The others are Montreal, Toronto, Detroit, Chicago and the New York Rangers. After Orr, Boston waited 39 years for another cup, in 2011, with Zdeno Chára, who was 2.06 metres tall. Montreal are their great rivals.',
    home: 'TD Garden, Boston, Massachusetts', began: '1924', titles: '6, the last in 2011', at: [42.37, -71.06],
    remember: 'Bruin is an old word for a bear.',
  },
  'buffalo-sabres': {
    text: 'The Buffalo Sabres are an ice hockey team from upstate New York. They’ve reached two Stanley Cup finals and lost both. The Stanley Cup is the trophy for the champions of the NHL, the top league, and the final is up to seven games.',
    stories: [
      ['The goal that lost them the cup', 'The Sabres and Dallas were in the third period of extra time in the sixth game of the final of 1999, at nearly two in the morning. Brett Hull of Dallas scored, with a skate in the small blue area in front of the goal. All season goals like that had been ruled out. Officials said that this one was allowed, and Dallas had the cup. People in Buffalo still put “No goal” on their cars.'],
      ['The player they made up', 'Punch Imlach, who ran the Sabres in 1974, was bored by the slow telephone calls in which teams chose new players. In the 11th round he picked Taro Tsujimoto, of the Tokyo Katanas. It took the league weeks to find out that there was no such player, and no such team. Fans have worn shirts with his name ever since.'],
    ],
    fits: 'The Sabres joined the league in 1970 with Vancouver, and won the spin of a wheel for the first choice of new players, Gilbert Perreault. In the 1990s they had Dominik Hašek, a Czech goalkeeper who flopped about like a fish and was almost unbeatable. They then went 14 seasons without the play-offs (the knockout rounds), the longest run in the league’s history, until 2026. Toronto, 100 miles away, are their great rivals.',
    home: 'KeyBank Center, Buffalo, New York', began: '1970', titles: 'None: two finals lost', at: [42.87, -78.88],
  },
  'detroit-red-wings': {
    text: 'The Detroit Red Wings are an ice hockey team from Michigan. They’ve won the Stanley Cup 11 times, more than any other American team. The Stanley Cup is the trophy for the champions of the NHL, the top league, and the final is up to seven games.',
    stories: [
      ['Gordie Howe, called Mr Hockey', 'Gordie Howe, from the prairies of Canada, was called Mr Hockey. He could score with either hand and knock down anyone who annoyed him. He played for Detroit from 1946 to 1971 and won four cups. He then came back to play for another team beside two of his sons, and stopped in 1980, when he was 52.'],
      ['The five Russians who won them the cup', 'Scotty Bowman, the coach, put five Russian players on the ice together in 1995, and they passed the puck (the rubber disc they play with) in circles round everyone. Detroit won the cup in 1997, for the first time in 42 years. Six days later a car crash ended the career of one of them, Vladimir Konstantinov. When Detroit won again in 1998, Steve Yzerman, the captain, put the cup in Konstantinov’s lap, in his wheelchair.'],
    ],
    fits: 'Detroit are one of the Original Six, and call their city Hockeytown. They reached the play-offs (the knockout rounds) 25 years running, up to 2016, and then missed them for years. Colorado were their bitter enemies in the 1990s, when even the goalkeepers fought. Chicago and Toronto are older rivals.',
    know: ['Fans throw octopuses on the ice: eight legs, for the eight wins that a cup once took.'],
    home: 'Little Caesars Arena, Detroit, Michigan', began: '1926, as the Detroit Cougars', titles: '11, the last in 2008', at: [42.34, -83.055],
    remember: 'The badge is a wheel with a wing, because Detroit is the city of cars.',
  },
  'florida-panthers': {
    text: 'The Florida Panthers are an ice hockey team from near Miami. They won the Stanley Cup two years running, in 2024 and 2025. The Stanley Cup is the trophy for the champions of the NHL, the top league, and the final is up to seven games.',
    stories: [
      ['Why fans threw plastic rats', 'Scott Mellanby killed a rat in the Panthers’ dressing room before the first home game of 1995–96, by hitting it against the wall with his stick. He then went out and scored twice. Fans began to throw plastic rats on the ice after goals, thousands at a time. The team, in only its third season, got all the way to the final. The league had to make a rule against it.'],
      ['How they won two cups running', 'The Panthers led Edmonton by three games to none in the final of 2024, and lost the next three. No team had lost a final from there since 1942. They won the seventh game 2–1. A year later they met Edmonton in the final again, and beat them in six. Sam Bennett was the best player of those play-offs (the knockout rounds), and Matthew Tkachuk the loudest.'],
    ],
    fits: 'After reaching the final of 1996 the Panthers had 25 bad years, in which the Panthers didn’t win a single round of the play-offs. Trading for Tkachuk in 2022 changed them. They reached three finals running from 2023, when they lost to Vegas. Aleksander Barkov, from Finland, is their captain. Tampa Bay, across the state, are their great rivals.',
    home: 'Amerant Bank Arena, Sunrise, Florida', began: '1993', titles: '2, the last in 2025', at: [26.16, -80.33],
    remember: 'The Florida panther is a rare big cat of the state’s swamps.',
  },
  'montreal-canadiens': {
    text: 'The Montreal Canadiens are the oldest ice hockey team in the world’s top league, and the most successful. They’ve won the Stanley Cup 24 times. The Stanley Cup is the trophy for the champions of the NHL, the top league, and the final is up to seven games.',
    stories: [
      ['Maurice Richard, and the riot over his ban', 'Maurice Richard, called the Rocket, was the first player to score 50 goals in 50 games. To French-speaking people in Quebec, who were often poor and looked down on, he was a hero. In March 1955 he was banned for the rest of the season for hitting an official. When the head of the league came to the next game in Montreal, fans threw tomatoes at him, and a riot spread through the streets.'],
      ['How they won four cups running', 'Ken Dryden, the goalkeeper, a tall law student, and Guy Lafleur, a forward whose hair streamed behind him, led the Canadiens of the 1970s. In 1976–77 they lost only eight games of 80. They won four cups running, with Scotty Bowman as coach. Dryden stopped at 31, became a lawyer and writer, and later a member of the Canadian government.'],
    ],
    fits: 'The Canadiens began in 1909, eight years before the league itself, as a team for French-speaking players. They won five cups in a row in the 1950s. No Canadian team has won the cup since they did in 1993, with Patrick Roy in goal. Toronto and Boston are their great rivals, and Quebec City were until 1995.',
    home: 'Bell Centre, Montreal, Quebec', began: '1909', titles: '24, the last in 1993', at: [45.50, -73.57],
    remember: 'Their nickname, the Habs, is from “habitants”, the early French settlers.',
  },
  'ottawa-senators': {
    text: 'The Ottawa Senators are an ice hockey team from the capital of Canada. They’ve been in the league since 1992, and have reached one final. The Stanley Cup is the trophy for the champions of the NHL, the top league, and the final is up to seven games.',
    stories: [
      ['The first team called the Senators', 'An earlier team called the Senators, also known as the Silver Seven, won the Stanley Cup many times between 1903 and 1927. In 1905 they beat a team from Dawson City, who had come 4,000 miles by dog sled, ship and train from the Yukon. One Ottawa player scored 14 goals in a single game. The old team ran out of money and left in 1934.'],
      ['From last place to the final', 'The new Senators won only ten games of 84 in their first season, 1992–93. By 2007 they were in the final, with Daniel Alfredsson, their Swedish captain, but lost to Anaheim in five games. Alfredsson stayed 17 seasons and is the most loved player they’ve had. In 2017 they were one goal from another final, in the second period of extra time, when Pittsburgh scored.'],
    ],
    fits: 'Bruce Firestone, a local businessman, got the team back into the league in 1992, along with Tampa Bay. It came close to closing in 2003, when it went bankrupt, and Eugene Melnyk bought it. After seven years without the play-offs (the knockout rounds) they came back in 2025. Toronto are their great rivals, and knocked them out that year, as they had many times before.',
    know: ['The badge is a Roman soldier, though the name is for Canada’s parliament.'],
    home: 'Canadian Tire Centre, Ottawa, Ontario', began: '1992', titles: 'None: one final lost', at: [45.30, -75.93],
    remember: 'Ottawa is the capital, where the senators sit.',
  },
  'tampa-bay-lightning': {
    text: 'The Tampa Bay Lightning are an ice hockey team from the west coast of Florida. They’ve won the Stanley Cup three times, in 2004, 2020 and 2021. The Stanley Cup is the trophy for the champions of the NHL, the top league, and the final is up to seven games.',
    stories: [
      ['The first woman to play in a big league', 'Manon Rhéaume, from Quebec, was 20 when Phil Esposito, who had started the Lightning, asked her to come and try out as a goalkeeper in 1992. She played one period of a practice match against St Louis and saved seven shots of nine. No woman had played for a team in any of the big American leagues before. Esposito admitted that he’d done it partly to get noticed.'],
      ['How they went from failure to two cups', 'The Lightning won 62 games in 2018–19, as many as any team had until then. In the first round they met Columbus, who had never won a round, and lost four games out of four. The club didn’t sack Jon Cooper, the coach. They won the cup the next year, shut away in Edmonton with no fans because of the pandemic, and again the year after.'],
    ],
    fits: 'Few people thought that ice hockey would work in a place that hardly ever sees snow. Martin St. Louis, whom others had thought too small, and Vincent Lecavalier won the first cup in 2004. Steven Stamkos, Nikita Kucherov from Russia, and Andrei Vasilevskiy in goal won the next two. They lost the final of 2022 to Colorado. Florida are their great rivals.',
    know: ['Real lightning is made by machines in the roof when they score.'],
    home: 'Benchmark International Arena, Tampa, Florida', began: '1992', titles: '3, the last in 2021', at: [27.94, -82.45],
    remember: 'Tampa Bay has more thunderstorms than almost anywhere in America.',
  },
  'toronto-maple-leafs': {
    text: 'The Toronto Maple Leafs are the richest ice hockey team in the world. They’ve won the Stanley Cup 13 times, but not since 1967. The Stanley Cup is the trophy for the champions of the NHL, the top league, and the final is up to seven games.',
    stories: [
      ['How they came back from three games down', 'The Maple Leafs lost the first three games of the final of 1942 to Detroit. Hap Day, the coach, left out some of his best players and read the rest a letter from a girl of 14 who said that she still believed in them. They won the next four games and the cup. Nobody has ever done it again in a final.'],
      ['The player who vanished after winning the cup', 'Bill Barilko scored in extra time to win the cup for Toronto in 1951. That summer he went on a fishing trip in the north in a small plane, and never came back. Toronto didn’t win the cup again until 1962. The wreck, with his body, was found a few weeks after that. The Tragically Hip, a Canadian band, wrote a song about it.'],
    ],
    fits: 'Conn Smythe bought the team in 1927 and named it after a Canadian regiment, whose badge was a maple leaf. He built Maple Leaf Gardens in five months, in the Depression. Since 1967 the Leafs haven’t reached a single final, though in recent years, with Auston Matthews, they were often strong before the play-offs (the knockout rounds) began. Montreal, Ottawa and Boston are their great rivals.',
    know: ['Darryl Sittler had a hand in ten goals in one game in 1976, still the record.'],
    home: 'Scotiabank Arena, Toronto, Ontario', began: '1917', titles: '13, the last in 1967', at: [43.64, -79.38],
  },
  'carolina-hurricanes': {
    text: 'The Carolina Hurricanes are an ice hockey team from Raleigh, North Carolina. They won the Stanley Cup in 2006 and 2026. The Stanley Cup is the trophy for the champions of the NHL, the top league, and the final is up to seven games.',
    stories: [
      ['The driver who had to play in goal', 'David Ayres, who was 42 and had had a kidney transplant, drove the machine that cleans the ice at a rink in Toronto. He was also the spare goalkeeper on call for anyone in need. In February 2020 both of Carolina’s goalkeepers were hurt in a game at Toronto, and he had to go in. He let in the first two shots and stopped the next eight. Carolina won. He was sent home with his shirt and a few hundred dollars.'],
      ['The captain who came back as coach', 'Rod Brind’Amour was the captain when Carolina won the cup in 2006. He was so keen to lift it that he took it before the head of the league had finished speaking. He became the coach in 2018, and got the team into the play-offs (the knockout rounds) every single year, but they kept falling short of the final. In 2026 they won it at last, and he had done it as captain and as coach.'],
    ],
    fits: 'The team began as the New England Whalers, from Hartford in Connecticut, and came south in 1997. People in Hartford still wear the old badge, and the Hurricanes sometimes do too. North Carolina had hardly any ice, and loved college basketball, but the crowds came. Washington and the two New York teams are their rivals.',
    home: 'Lenovo Center, Raleigh, North Carolina', began: '1972, as the New England Whalers', titles: '2, the last in 2026', at: [35.80, -78.72],
    remember: 'Hurricanes often hit the Carolina coast.',
  },
  'columbus-blue-jackets': {
    text: 'The Columbus Blue Jackets are an ice hockey team from the capital of Ohio. They’ve never been in a final, and have won only one round of the play-offs. The Stanley Cup is the trophy for the champions of the NHL, the top league, and the final is up to seven games.',
    stories: [
      ['How they beat the best team in the league', 'Tampa Bay were the best team in the league, and had just finished the season of 2018–19 with 62 wins, and Columbus had scraped in. In the first game Columbus were 3–0 down after one period. John Tortorella, their fierce coach, told them to keep hitting. They won 4–3, and then won the next three games as well. No team with so good a record had ever been knocked out without winning a game.'],
      ['The death of Johnny Gaudreau', 'Johnny Gaudreau was a small, dazzling winger from New Jersey, called Johnny Hockey. In 2022 he could have gone almost anywhere, and surprised everyone by choosing Columbus. In August 2024 he and his brother Matthew were out cycling, the evening before their sister’s wedding, when a driver hit and killed them both. His shirt hung in the dressing room all the next season.'],
    ],
    fits: 'The Blue Jackets joined the league in 2000, along with Minnesota. The name is for the blue coats of the soldiers of the northern side in the Civil War: Ohio sent more than 300,000 men. Rick Nash was their first star, and Artemi Panarin a later one, who left for New York. Pittsburgh are their nearest rivals.',
    know: ['A cannon is fired whenever they score at home.'],
    home: 'Nationwide Arena, Columbus, Ohio', began: '2000', titles: 'None: never in the final', at: [39.97, -83.01],
    remember: 'Blue was the colour of the Union army in the Civil War, which many Ohio men joined.',
  },
  'new-jersey-devils': {
    text: 'The New Jersey Devils are an ice hockey team from Newark, across the river from New York. They won the Stanley Cup in 1995, 2000 and 2003. The Stanley Cup is the trophy for the champions of the NHL, the top league, and the final is up to seven games.',
    stories: [
      ['The goalkeeper who changed the rules', 'Martin Brodeur was the Devils’ goalkeeper for more than 20 years, and won more games, 691, than anyone else ever has. He passed the puck (the rubber disc they play with) so well that the league changed the rules, and marked out the parts behind the goal where goalkeepers may touch it. In front of him the Devils played a patient, defending style called the trap. It won cups, and wasn’t much fun to watch.'],
      ['How a star player insulted them', 'Wayne Gretzky, the best player in the world, saw his Edmonton team beat the Devils 13–4 in November 1983. He said that they were putting a Mickey Mouse operation on the ice. When Edmonton came to New Jersey that winter, fans turned up in Mickey Mouse ears. Gretzky was sorry, because a friend of his had been in goal.'],
    ],
    fits: 'The team started as the Kansas City Scouts in 1974, became the Colorado Rockies two years later, and moved to New Jersey in 1982. The Jersey Devil is a winged monster said to live in the woods in the south of the state. They last reached a final in 2012. The New York Rangers are their great rivals, and beat them in seven games in 1994.',
    home: 'Prudential Center, Newark, New Jersey', began: '1974, as the Kansas City Scouts', titles: '3, the last in 2003', at: [40.73, -74.17],
    remember: 'The Jersey Devil is a monster said to live in the state’s pine woods.',
  },
  'new-york-islanders': {
    text: 'The New York Islanders are an ice hockey team from Long Island. They won the Stanley Cup four years running, from 1980 to 1983. The Stanley Cup is the trophy for the champions of the NHL, the top league, and the final is up to seven games.',
    stories: [
      ['How they won 19 rounds in a row', 'Al Arbour, the coach, wore large glasses and hardly raised his voice. With Mike Bossy to score, Bryan Trottier to pass, Denis Potvin to defend and Billy Smith in goal, his Islanders won 19 rounds of the play-offs (the knockout rounds) one after another. No team in any big American sport has matched that. Edmonton, with a young Wayne Gretzky, stopped them in the final of 1984.'],
      ['What Wayne Gretzky learned from them', 'The Islanders beat Edmonton in the final of 1983 without losing a game. Wayne Gretzky and Kevin Lowe of Edmonton walked past the winners’ dressing room, expecting a party. They saw men with ice packs on their knees and shoulders, too sore to celebrate. Gretzky said that it taught him what winning cost. The next year Edmonton won.'],
    ],
    fits: 'The Islanders joined the league in 1972 and won only 12 games of 78 in their first season, so they rose fast. The years since the four cups have been lean, and they haven’t been back to a final. For a time they played in Brooklyn, in an arena built for basketball, and in 2021 they came home to a new one. The New York Rangers are their great rivals.',
    home: 'UBS Arena, Elmont, New York', began: '1972', titles: '4, the last in 1983', at: [40.71, -73.73],
    remember: 'The island is Long Island.',
  },
  'new-york-rangers': {
    text: 'The New York Rangers are an ice hockey team who play at Madison Square Garden. They’ve won the Stanley Cup four times, the last in 1994. The Stanley Cup is the trophy for the champions of the NHL, the top league, and the final is up to seven games.',
    stories: [
      ['The captain who promised a win', 'Mark Messier had won five cups with Edmonton before he came to be captain of the Rangers. In May 1994 they were losing three games to two to New Jersey, one round from the final, and he told reporters that they’d win the next one. The papers put it on their front pages. They were 2–0 down when Messier set up one goal and then scored three himself.'],
      ['The coach who had to play in goal', 'Lester Patrick was the Rangers’ coach in the final of 1928, white-haired and 44. His only goalkeeper was hit in the eye, and the other team wouldn’t let him borrow one from the crowd. So Patrick, who had been a defender, put on the pads himself. He let in just one goal, the Rangers won in extra time, and they went on to win the cup, in only their second season.'],
    ],
    fits: 'The Rangers are one of the Original Six. After the cup of 1940 they waited 54 years, and rival fans used to chant the date at them. People blamed a curse, from the time the cup had been used to burn the papers of the arena’s loan. Wayne Gretzky finished his career here in 1999. The Islanders and New Jersey are their great rivals.',
    home: 'Madison Square Garden, New York', began: '1926', titles: '4, the last in 1994', at: [40.75, -73.99],
    remember: 'They were called Tex’s Rangers, after the owner Tex Rickard, like the Texas Rangers.',
  },
  'philadelphia-flyers': {
    text: 'The Philadelphia Flyers are an ice hockey team from Pennsylvania. They won the Stanley Cup in 1974 and 1975, partly by frightening people. The Stanley Cup is the trophy for the champions of the NHL, the top league, and the final is up to seven games.',
    stories: [
      ['The rough team that won two cups', 'The Flyers of the 1970s were called the Broad Street Bullies, after the road where their arena stands, because they fought in nearly every game. Dave Schultz, called the Hammer, spent nearly eight hours of one season being punished. But they could play, too, with Bobby Clarke as captain and Bernie Parent in goal. In 1976 they beat the best team in the Soviet Union, who had walked off for a while in protest at the hitting.'],
      ['Gritty, their strange mascot', 'The Flyers brought out a mascot in 2018, a huge, orange, wild-eyed creature called Gritty. People hated him for about a day. Then he slipped over on the ice, shot a man with a T-shirt gun and threatened Pittsburgh’s penguin, and the whole city took him to its heart. The city council passed a resolution to welcome him.'],
    ],
    fits: 'The Flyers were one of six new teams in 1967, when the league doubled in size, and the first of them to win the cup. They’ve been in the final six times since 1975, and lost every one. Eric Lindros, a giant centre, was their star of the 1990s. Pittsburgh, at the other end of the state, and the Rangers are their great rivals.',
    know: ['They once went 35 games without losing, the longest run in American professional sport.'],
    home: 'Xfinity Mobile Arena, Philadelphia, Pennsylvania', began: '1967', titles: '2, the last in 1975', at: [39.90, -75.17],
  },
  'pittsburgh-penguins': {
    text: 'The Pittsburgh Penguins are an ice hockey team from Pennsylvania. They’ve won the Stanley Cup five times, with Mario Lemieux and then with Sidney Crosby. The Stanley Cup is the trophy for the champions of the NHL, the top league, and the final is up to seven games.',
    stories: [
      ['How Mario Lemieux saved the club', 'Mario Lemieux, from Montreal, scored with his first shot in his first game, in 1984. He won two cups, and in 1993 came back from treatment for cancer and was still the league’s top scorer that year. After he retired the club went bankrupt, and owed him millions. In 1999 he took it over instead of the money. Then he came back to play for the team he owned.'],
      ['How Sidney Crosby won three cups', 'Sidney Crosby, from Nova Scotia, learned by shooting pucks at his parents’ tumble dryer. The Penguins won the lottery for him in 2005, and he lived with Lemieux’s family at first. With Evgeni Malkin from Russia he won cups in 2009, 2016 and 2017. In 2010, for Canada, he scored the goal that won the Olympic final in Vancouver.'],
    ],
    fits: 'The Penguins joined the league in 1967. They missed the play-offs (the knockout rounds) in most of their early years, and came close to leaving the city more than once. Crosby and Malkin played together for about 20 years, one of the longest partnerships in American sport. Philadelphia and Washington are their great rivals.',
    know: ['Their first arena was called the Igloo, for its white dome.', 'They had a real penguin, Pete, who died of pneumonia.'],
    home: 'PPG Paints Arena, Pittsburgh, Pennsylvania', began: '1967', titles: '5, the last in 2017', at: [40.44, -79.99],
    remember: 'Their first rink was called the Igloo, so they took the name of a bird that lives on ice.',
  },
  'washington-capitals': {
    text: 'The Washington Capitals are an ice hockey team from the American capital. They won the Stanley Cup in 2018, with Alex Ovechkin. The Stanley Cup is the trophy for the champions of the NHL, the top league, and the final is up to seven games.',
    stories: [
      ['Their terrible first season', 'The Capitals began in 1974 with players no other team wanted. They won eight games of 80. Away from home they lost 37 in a row. When they won at last, in California, the players signed a dustbin and skated round the ice with it held high, as if it were the Stanley Cup.'],
      ['Alex Ovechkin, the record scorer', 'Alex Ovechkin, from Moscow, came in 2005 and scored more goals than anyone thought possible, many of them from the same spot on the left. For years his team failed in the play-offs (the knockout rounds), usually against Pittsburgh and Sidney Crosby. In 2018 they won the cup, and he took it swimming in a fountain. In April 2025 he scored his 895th goal, and passed Wayne Gretzky, whose record people had thought would last for ever.'],
    ],
    fits: 'The Capitals had reached one final before, in 1998, and lost it to Detroit. Until 2018 they had lost to Pittsburgh in nine play-offs out of ten, and beat them at last on the way to the cup. Their opponents in the final were Vegas, in their first season. Pittsburgh, Philadelphia and the Rangers are their great rivals.',
    home: 'Capital One Arena, Washington, D.C.', began: '1974', titles: '1, in 2018', at: [38.90, -77.02],
    remember: 'They play in the capital.',
  },
  'chicago-blackhawks': {
    text: 'The Chicago Blackhawks are an ice hockey team from Illinois. They won the Stanley Cup three times in six seasons, from 2010 to 2015. The Stanley Cup is the trophy for the champions of the NHL, the top league, and the final is up to seven games.',
    stories: [
      ['The winning goal that nobody saw', 'Patrick Kane of Chicago shot from a narrow angle in extra time in Philadelphia in June 2010, with the cup to be won. The puck (the rubber disc they play with) went in and stuck under the padding of the net. Kane threw down his gloves and raced up the ice. Everyone else stood and stared, because nobody had seen it go in. Then the officials found it. Chicago hadn’t won the cup for 49 years. The puck itself disappeared.'],
      ['The two goals in 17 seconds that won a cup', 'Chicago were losing to Boston in the sixth game of the final of 2013, with 76 seconds left. Bryan Bickell scored to make it level. Everyone got ready for extra time. Dave Bolland scored again 17 seconds after the first goal, and the cup was Chicago’s.'],
    ],
    fits: 'Chicago are one of the Original Six. Bobby Hull, who shot harder than anyone, and Stan Mikita won the cup with them in 1961. The good years ended around 2017, and in 2021 a report showed that the club had covered up a coach’s abuse of a player in 2010. Connor Bedard, the first choice of 2023, is their new star. Detroit and St Louis are their great rivals.',
    know: ['The first owner named them after his army unit, which was named after Black Hawk, a chief of the Sauk people.'],
    home: 'United Center, Chicago, Illinois', began: '1926', titles: '6, the last in 2015', at: [41.88, -87.67],
  },
  'colorado-avalanche': {
    text: 'The Colorado Avalanche are an ice hockey team from Denver. They were the Quebec Nordiques until 1995, and won the Stanley Cup in their first season after the move. The Stanley Cup is the trophy for the champions of the NHL, the top league, and the final is up to seven games.',
    stories: [
      ['How a refusal helped them to win the cup', 'The Quebec Nordiques chose Eric Lindros, the best young player in Canada, in 1991, and he refused to play for them. They sent him to Philadelphia for six players and a pile of money. One of the six was Peter Forsberg, from Sweden, who turned out better than Lindros. The team moved to Denver, added Patrick Roy, an angry goalkeeper from Montreal, and won the cup in 1996.'],
      ['How Ray Bourque won the cup at last', 'Ray Bourque had played 21 seasons for Boston, and was one of the best defenders ever, without winning a cup. He came to Colorado at 39 for a last try. They won the final of 2001 in the seventh game. The captain, Joe Sakic, is meant to lift the cup first. He took it and handed it straight to Bourque. Bourque retired that summer.'],
    ],
    fits: 'In the late 1990s Colorado and Detroit hated each other more than any two teams in the sport. The Avalanche fell to last place in 2017, and then rose with Nathan MacKinnon and Cale Makar. They won again in 2022, beating Tampa Bay, who had won the two before. Joe Sakic, by then, was running the team. Quebec City has never got another.',
    home: 'Ball Arena, Denver, Colorado', began: '1972, as the Quebec Nordiques', titles: '3, the last in 2022', at: [39.75, -105.01],
    remember: 'Snow in the Rockies.',
  },
  'dallas-stars': {
    text: 'The Dallas Stars are an ice hockey team from Texas. They were the Minnesota North Stars until 1993, and won the Stanley Cup in 1999. The Stanley Cup is the trophy for the champions of the NHL, the top league, and the final is up to seven games.',
    stories: [
      ['How they won the cup', 'Mike Modano, a fast, graceful centre from Michigan, was the team’s first choice in 1988 and came south with it. Few people in Dallas had ever seen the game, and he sold it to them. Ken Hitchcock, the coach, taught him to defend too. The Stars won the cup in the third period of extra time, with a goal by Brett Hull that Buffalo say should never have counted.'],
      ['The final played with no fans', 'The Stars reached the final of 2020, when all the play-offs (the knockout rounds) were held in two empty arenas in Canada because of the pandemic. The players spent about two months shut in hotels, away from their families. They’d beaten Colorado and Vegas on the way. Tampa Bay won the final in six games. Stars fans had to watch in a car park in Dallas.'],
    ],
    fits: 'The North Stars had been in Minnesota since 1967 and reached two finals there. Norm Green, the owner, moved them in 1993, and people in Minnesota still shout about it. They were the first team in the league from Texas, and are still the only one. From 2023 to 2025 they lost three years running one round short of the final. St Louis, Colorado and Minnesota are their rivals.',
    home: 'American Airlines Center, Dallas, Texas', began: '1967, as the Minnesota North Stars', titles: '1, in 1999', at: [32.79, -96.81],
    remember: 'Minnesota is the North Star State and Texas the Lone Star State: they only had to drop a word.',
  },
  'minnesota-wild': {
    text: 'The Minnesota Wild are an ice hockey team from Saint Paul. They began in 2000, seven years after the state had lost its first team. The Stanley Cup is the trophy for the champions of the NHL, the top league, and the final is up to seven games.',
    stories: [
      ['Their best season', 'The Wild were in only their third season when they reached the play-offs (the knockout rounds). They were 3–1 down to Colorado, one of the best teams in the league, and won the next three games. Andrew Brunette scored the last goal, in extra time, past Patrick Roy, who never played again. They were 3–1 down to Vancouver in the next round, and came back again. Anaheim stopped them one round from the final.'],
      ['Kirill Kaprizov, their star', 'Kirill Kaprizov, from Novokuznetsk in Siberia, was chosen by the Wild in 2015, when 134 others had gone first. He stayed in Russia for five more years. When he came, in 2020, he was the best player they’d ever had. In 2025 he agreed to stay for 136 million dollars, the biggest contract in the league’s history.'],
    ],
    fits: 'Minnesota calls itself the State of Hockey, and tens of thousands go to its school championship. Its first team, the North Stars, left for Dallas in 1993. The Wild have reached the play-offs in most years, but haven’t been past the second round since 2003. Dallas, Chicago and Winnipeg are their great rivals.',
    know: ['They keep the number 1 shirt for their fans.', 'The badge is a forest at sunset that makes the head of a bear.'],
    home: 'Grand Casino Arena, Saint Paul, Minnesota', began: '2000', titles: 'None: never in the final', at: [44.94, -93.10],
  },
  'nashville-predators': {
    text: 'The Nashville Predators are an ice hockey team from the home of country music, in Tennessee. They reached their one final in 2017. The Stanley Cup is the trophy for the champions of the NHL, the top league, and the final is up to seven games.',
    stories: [
      ['How they reached the final', 'The Predators were the last team into the play-offs (the knockout rounds) in 2017. They beat Chicago, the best team in their half of the league, in four games out of four, and kept going. A different country singer sang the anthem at each home game, tens of thousands of people filled the streets outside, and fans smashed up a car painted in the other team’s colours. Pittsburgh won the final in six games.'],
      ['How fans kept the team in Nashville', 'Craig Leipold, who owned the Predators, agreed in 2007 to sell them to a Canadian who wanted to move them to Ontario. Fans held a rally, and thousands bought season tickets to show that the team should stay. A group of local businesspeople bought it instead. David Poile, who had built the team from its start, stayed in charge until 2023.'],
    ],
    fits: 'The team began in 1998. The name and badge come from a sabre-toothed cat, whose bones were found in 1971 when a bank was being built in the city. Pekka Rinne, a goalkeeper from Finland, and Roman Josi, a defender from Switzerland, have been their greatest players. St Louis and Chicago are their rivals.',
    know: ['Fans throw catfish on the ice.'],
    home: 'Bridgestone Arena, Nashville, Tennessee', began: '1998', titles: 'None: one final lost', at: [36.16, -86.78],
    remember: 'A sabre-toothed cat’s bones were found under the city when a bank was being built.',
  },
  'st-louis-blues': {
    text: 'The St Louis Blues are an ice hockey team from Missouri. In 2019 they went from last place to the Stanley Cup in five months. The Stanley Cup is the trophy for the champions of the NHL, the top league, and the final is up to seven games.',
    stories: [
      ['How they went from last place to the cup', 'The Blues were bottom of the whole league on 3 January 2019. Craig Berube had just taken over as coach. Some of the players had been in a bar in Philadelphia where the people kept calling for Gloria, a song by Laura Branigan from 1982, and they took it up as their own. A young goalkeeper, Jordan Binnington, came into the team and hardly lost. In June they beat Boston in the seventh game of the final.'],
      ['The girl who kept them going', 'Laila Anderson was 11, and had a rare disease of the immune system, when the Blues got to know her in 2019. She came to games when her doctors allowed it, and the players said that she kept them going. They flew her to Boston for the last game of the final. She kissed the cup on the ice.'],
    ],
    fits: 'The Blues joined the league in 1967 and reached the final in each of their first three seasons, because the new teams had one half of the league to themselves. They didn’t win a game in any of them. The last ended with Bobby Orr’s famous flying goal in 1970, also against Boston. They then waited 49 years to be back. Chicago are their great rivals.',
    home: 'Enterprise Center, St. Louis, Missouri', began: '1967', titles: '1, in 2019', at: [38.63, -90.20],
    remember: 'St Louis Blues is a famous song by W. C. Handy.',
  },
  'utah-mammoth': {
    text: 'The Utah Mammoth are an ice hockey team from Salt Lake City, with the newest name in the league. Their players came from Arizona in 2024. The Stanley Cup is the trophy for the champions of the NHL, the top league, and the final is up to seven games.',
    stories: [
      ['How the team came to Utah', 'The Arizona Coyotes had been homeless since 2022, and played in a college rink with 5,000 seats while they looked for somewhere to build. In April 2024 the league gave up. Ryan and Ashley Smith, who own Utah’s basketball team, bought the players for 1.2 billion dollars. The Coyotes played their last game on a Wednesday, and a week later thousands of people met the team at the airport in Salt Lake City.'],
      ['How they chose their name', 'The team played its first season as the Utah Hockey Club, with only the word Utah on the shirts. Fans voted online, more than 850,000 times in all. Yeti was popular, but a company that makes cool boxes owned the name. Mammoth won in 2025. Mammoth bones have been found in Utah, one of them nearly complete, high in the mountains.'],
    ],
    fits: 'The Coyotes had themselves come from Winnipeg, where they were the Jets, in 1996. Arizona kept the name and the history in case it got another team, so in the records Utah began from nothing in 2024. Clayton Keller, who had come with the players, was the first captain. They share their arena with the Utah Jazz. Colorado are the nearest rivals.',
    home: 'Delta Center, Salt Lake City, Utah', began: '2024, as the Utah Hockey Club', titles: 'None', at: [40.77, -111.90],
  },
  'winnipeg-jets': {
    text: 'The Winnipeg Jets are an ice hockey team from Manitoba, in the middle of Canada. They’re the second team of that name in the city. The Stanley Cup is the trophy for the champions of the NHL, the top league, and the final is up to seven games.',
    stories: [
      ['How the city lost a team and got another', 'The first Jets left for Arizona in 1996, because the arena was old and the Canadian dollar was weak. Children had given their pocket money to try to keep them. The city spent 15 years without a team. In 2011 the Atlanta Thrashers were for sale, and Mark Chipman, a local man, bought them and brought them north. All 13,000 season tickets were gone within minutes.'],
      ['The goal in the last three seconds', 'Connor Hellebuyck, the Jets’ goalkeeper, was voted the best player in the league in 2025. But in the first round of the play-offs (the knockout rounds) St Louis led by two goals in the seventh game, with under two minutes left. The Jets scored, and then Cole Perfetti levelled in the last three seconds. Adam Lowry won it in the second period of extra time. Dallas knocked them out in the next round.'],
    ],
    fits: 'Bobby Hull, one of the biggest stars in the world, came from Chicago in 1972 to play for the first Jets, in a rival league, for a million dollars. Teemu Selänne scored 76 goals for them in 1992–93, still the most by anyone in his first season. The new Jets got to within a round of the final in 2018. Winnipeg is the smallest city in the league.',
    know: ['Fans dress all in white for the play-offs.'],
    home: 'Canada Life Centre, Winnipeg, Manitoba', began: '1999, as the Atlanta Thrashers', titles: 'None: never in the final', at: [49.89, -97.14],
  },
  'anaheim-ducks': {
    text: 'The Anaheim Ducks are an ice hockey team from near Disneyland, in California. They’re named after a film, and won the Stanley Cup in 2007. The Stanley Cup is the trophy for the champions of the NHL, the top league, and the final is up to seven games.',
    stories: [
      ['From a film to a team', 'The Walt Disney Company made The Mighty Ducks in 1992, a film about a hopeless children’s team and their coach. It did so well that Disney started a real one the next year, called the Mighty Ducks of Anaheim, with a duck-shaped goalkeeper’s mask as the badge. Serious fans groaned. Paul Kariya and Teemu Selänne, a fast and brilliant pair, soon won them round.'],
      ['How they won the cup', 'Disney sold the team in 2005, and the new owners shortened the name to the Ducks and changed the colours. They already had Scott Niedermayer, one of the best defenders in the world, who had come to play beside his brother Rob. In 2007 they beat Ottawa in five games. It was the first cup for any team from California. Scott handed it first to Rob, who had never won it.'],
    ],
    fits: 'The Ducks had lost the final of 2003 to New Jersey, whose defence included Scott Niedermayer. Teemu Selänne, who had left and come back, wept when they won in 2007, at 36. They won their division five years running up to 2017, but no more cups. Los Angeles and San Jose are their rivals in California.',
    home: 'Honda Center, Anaheim, California', began: '1993, as the Mighty Ducks', titles: '1, in 2007', at: [33.81, -117.88],
    remember: 'Disney’s film, and Disneyland is down the road.',
  },
  'calgary-flames': {
    text: 'The Calgary Flames are an ice hockey team from Alberta, in the west of Canada. They won the Stanley Cup in 1989. The Stanley Cup is the trophy for the champions of the NHL, the top league, and the final is up to seven games.',
    stories: [
      ['How they won the cup', 'The Flames met Montreal in the final of 1989, and won it in the sixth game, in Montreal. No visiting team had ever won the cup on that ice against the Canadiens. Lanny McDonald, whose red moustache was the biggest in the sport, was 36 and had never won it. He scored in that game, lifted the cup, and retired.'],
      ['How they nearly won in 2004', 'Jarome Iginla, whose father came from Nigeria, was the captain in 2004, when the Flames reached the final after seven years without even the play-offs (the knockout rounds). In extra time of the fifth game against Tampa Bay he won the puck (the rubber disc they play with) back again and again until his team scored. In the sixth Calgary thought that they’d put in the goal that won the cup, but it wasn’t given. They lost in seven.'],
    ],
    fits: 'The team began in Atlanta in 1972. Its name recalls the burning of that city in the Civil War. When they moved in 1980 they kept it, and it suited a city made rich by oil and gas. Their games with Edmonton, 180 miles north, are called the Battle of Alberta. In the 1980s one or the other was in the final every year from 1983 to 1990.',
    home: 'Scotiabank Saddledome, Calgary, Alberta', began: '1972, as the Atlanta Flames', titles: '1, in 1989', at: [51.04, -114.05],
    remember: 'They were named in Atlanta, for the burning of the city in the Civil War.',
  },
  'edmonton-oilers': {
    text: 'The Edmonton Oilers are an ice hockey team from Alberta, in the west of Canada. They won the Stanley Cup five times between 1984 and 1990. The Stanley Cup is the trophy for the champions of the NHL, the top league, and the final is up to seven games.',
    stories: [
      ['Why they sold Wayne Gretzky', 'Wayne Gretzky was the best player there has ever been. He was thin and not very fast, but always seemed to know where the puck (the rubber disc they play with) was going. He’d won four cups with Edmonton by 1988. That August Peter Pocklington, the owner, who needed money, sold him to Los Angeles. Gretzky cried in front of the cameras. A member of parliament asked the government to stop it. Edmonton won another cup without him.'],
      ['How Connor McDavid lost two finals', 'Connor McDavid, the fastest skater in the world, was the first choice of new players in 2015. In the final of 2024 Edmonton lost the first three games to Florida, won the next three and lost the last by a goal. McDavid was voted the best player of the play-offs (the knockout rounds), though he’d lost, and stayed in the dressing room instead of coming out for the prize. Florida beat them again in 2025.'],
    ],
    fits: 'Edmonton came from a rival league in 1979. Mark Messier, Jari Kurri, Paul Coffey and Grant Fuhr, the first black goalkeeper to win the cup, played beside Gretzky in one of the best teams ever. After 1990 they reached only one final, in 2006, before McDavid’s. Calgary are their great rivals.',
    know: ['Gretzky scored 92 goals in 1981–82, still the record.'],
    home: 'Rogers Place, Edmonton, Alberta', began: '1972', titles: '5, the last in 1990', at: [53.55, -113.50],
    remember: 'Alberta is where Canada’s oil is.',
  },
  'los-angeles-kings': {
    text: 'The Los Angeles Kings are an ice hockey team from California. They won the Stanley Cup in 2012 and 2014. The Stanley Cup is the trophy for the champions of the NHL, the top league, and the final is up to seven games.',
    stories: [
      ['What Wayne Gretzky did for them', 'Wayne Gretzky, the best player in the world, came to Los Angeles from Edmonton in 1988. Film stars started to turn up at games, and children in California started to play. He took the Kings to the final of 1993. They were winning in the second game when Montreal asked for Marty McSorley’s stick to be measured. It was curved too much. Montreal scored while he was off, and won the cup.'],
      ['How they won their first cup', 'The Kings only just got into the play-offs (the knockout rounds) of 2012, as the lowest team in their half. They then won the first three games of every round. Jonathan Quick, the goalkeeper, let in hardly anything. Anže Kopitar, their star, was the first player from Slovenia in the league. In 2014 they did it the hard way, and came back from 3–0 down in games against San Jose.'],
    ],
    fits: 'The Kings joined the league in 1967 and waited 45 years for a cup. Gretzky’s move brought two more teams to California, San Jose in 1991 and Anaheim in 1993. Edmonton knocked the Kings out of the play-offs four years running from 2022. Anaheim and San Jose are their great rivals.',
    know: ['In 1982 they beat Edmonton after being 5–0 down, called the Miracle on Manchester.'],
    home: 'Crypto.com Arena, Los Angeles, California', began: '1967', titles: '2, the last in 2014', at: [34.04, -118.27],
  },
  'san-jose-sharks': {
    text: 'The San Jose Sharks are an ice hockey team from northern California. They were one of the best teams for 15 years, but have reached only one final. The Stanley Cup is the trophy for the champions of the NHL, the top league, and the final is up to seven games.',
    stories: [
      ['The two stars who never won the cup', 'Joe Thornton, a big, bearded Canadian who loved to pass, came to San Jose from Boston in 2005 and was the league’s best player that season. Patrick Marleau was already there, and went on to play 1,779 games, more than anyone in the league’s history. They won game after game together. But something always went wrong in the play-offs (the knockout rounds), and neither ever won the cup.'],
      ['How they scored four goals in four minutes', 'The Sharks were 3–0 down to Vegas in the seventh game of a play-off in April 2019, with ten minutes left. Joe Pavelski, their captain, hit his head on the ice and was carried off bleeding. Vegas had a player sent off for five minutes. The Sharks scored four times in about four minutes. Vegas levelled, and Barclay Goodrow won it in extra time.'],
    ],
    fits: 'The Sharks joined the league in 1991, and the teal shirts were a hit all over America. In only their third season they knocked out Detroit. They lost the final of 2016 to Pittsburgh. After 2019 they fell to the bottom, and that brought them Macklin Celebrini, the first choice of 2024, whose father worked for Golden State, the basketball team nearby. Los Angeles are their great rivals.',
    know: ['The players skate out through the mouth of a giant shark.'],
    home: 'SAP Center, San Jose, California', began: '1991', titles: 'None: one final lost', at: [37.33, -121.90],
    remember: 'The Pacific off San Francisco is full of sharks.',
  },
  'seattle-kraken': {
    text: 'The Seattle Kraken are an ice hockey team from the north-west of the United States. They’ve been in the league only since 2021. The Stanley Cup is the trophy for the champions of the NHL, the top league, and the final is up to seven games.',
    stories: [
      ['How they knocked out the champions', 'The Kraken won only 27 games of 82 in their first season. In the second they reached the play-offs (the knockout rounds), and met Colorado, who held the Stanley Cup. The Kraken scored first in all seven games. Philipp Grubauer, their goalkeeper, had been let go by Colorado. They won the last game 2–1 in Denver. Dallas beat them in the next round, also in seven.'],
      ['The Seattle team that won the cup in 1917', 'The Seattle Metropolitans beat Montreal in 1917 to win the Stanley Cup, the first team from the United States to do it. Two years later the same teams met again. After five games so many players had caught the deadly flu of that time that the final was given up, and nobody won. One Montreal player died four days later. The Kraken have a banner for the Metropolitans in their arena.'],
    ],
    fits: 'The kraken is a sea monster from Scandinavian stories, and suits a port where many Scandinavians settled. Seattle had lost its basketball team in 2008, so people were quick to buy tickets. The team’s arena keeps the roof of 1962, which was held up while everything below was dug out and rebuilt. Vancouver, 140 miles north, are their natural rivals.',
    know: ['Their arena makes its ice from rainwater.'],
    home: 'Climate Pledge Arena, Seattle, Washington', began: '2021', titles: 'None: never in the final', at: [47.62, -122.35],
    remember: 'The kraken is a sea monster like a giant octopus or squid, for a city by the sea.',
  },
  'vancouver-canucks': {
    text: 'The Vancouver Canucks are an ice hockey team from the west coast of Canada. They’ve been in three finals and lost them all. The Stanley Cup is the trophy for the champions of the NHL, the top league, and the final is up to seven games.',
    stories: [
      ['Why their fans wave white towels', 'Roger Neilson was standing in as coach in the play-offs (the knockout rounds) of 1982, in Chicago. He was so annoyed with the referee that he put a white towel on the end of a stick and held it up, as if to surrender. He was sent off. At the next game in Vancouver thousands of fans waved towels, and teams all over the world now do the same. The Canucks got to the final, and lost to the New York Islanders.'],
      ['The twins who nearly won the cup', 'Daniel and Henrik Sedin are twins, and Vancouver traded to get both in 1999. They seemed to know where the other was without looking, and played together for 17 seasons. In 2011 they were one game from the cup, at home to Boston, and lost 4–0. Crowds in the streets then burned cars and smashed windows. The next morning thousands of people came out to clean up.'],
    ],
    fits: 'The Canucks joined the league in 1970, with Buffalo. They also lost in the seventh game in 1994, to the New York Rangers, when Pavel Bure, called the Russian Rocket, was their star. Canuck is an old slang word for a Canadian. Calgary, Edmonton and Seattle are their nearest rivals.',
    home: 'Rogers Arena, Vancouver, British Columbia', began: '1945, and in the NHL since 1970', titles: 'None: three finals lost', at: [49.28, -123.11],
    remember: 'Canuck is slang for a Canadian.',
  },
  'vegas-golden-knights': {
    text: 'The Vegas Golden Knights are an ice hockey team from Las Vegas. They reached the final in their first season, 2017–18, and won the Stanley Cup in their sixth. The Stanley Cup is the trophy for the champions of the NHL, the top league, and the final is up to seven games.',
    stories: [
      ['Their first home game, after the shooting', 'A gunman killed 58 people at a concert in Las Vegas on 1 October 2017, and two more died later of their wounds. The Golden Knights were to play their first home game nine days afterwards. Before it each player stood beside a police officer, nurse or firefighter who had helped. Deryk Engelland, a defender who lived in the city, spoke to the crowd. They scored four goals in 11 minutes, and won.'],
      ['How they reached the final in their first season', 'The Golden Knights had to be built from players the other teams didn’t protect. The players called themselves the Golden Misfits. Bookmakers thought they’d be among the worst in the league. Marc-André Fleury, a goalkeeper from Pittsburgh, and William Karlsson, who had scored six goals the year before and now scored 43, took them to the final. They lost it to Washington.'],
    ],
    fits: 'The Golden Knights were the first big professional team in Las Vegas, and showed that the city could support one. The football team, the Raiders, came in 2020. Six of the first players were still there when they beat Florida 9–3 in the last game of the final of 2023. Colorado and San Jose have been their great rivals.',
    home: 'T-Mobile Arena, Paradise, Nevada', began: '2017', titles: '1, in 2023', at: [36.10, -115.18],
  },
};
