// The Premier League learning page: what to say about each club in the quiz (quizzes/premier-league/data.js), by its id.
//
//   text      a short summary, in our own words
//   home      its ground and where that is
//   began     when it was founded
//   titles    League titles won, up to December 2026
//   at        latitude and longitude of its ground
//   stories   [title, text], each a story that makes sense on its own
//   fits      where the club fits in: what came before and after, and its rivals
//   know      something that the stories leave out (optional)
//   remember  a way to remember it, if there's a good one
//
// After a change: npm run check-learn

export const CLUBS = {
  arsenal: {
    text: 'Arsenal are a north London club, and one of the most successful in England. They’re the only club to have gone through a whole Premier League season without losing.',
    stories: [
      ['The season without a defeat', 'Arsène Wenger, a Frenchman, was Arsenal’s manager for 22 years from 1996. He changed what his players ate and how they trained, and brought in stars such as Thierry Henry and Patrick Vieira. In 2003–04 his team played all 38 league games without losing one, winning 26 and drawing 12. They were called the Invincibles.'],
      ['Why they moved to north London', 'Arsenal began in 1886 at Woolwich, in south-east London, with workers from the Royal Arsenal, a weapons factory. In 1913 they moved to Highbury in north London, looking for bigger crowds. That put them a few miles from Tottenham, and the two have been fierce rivals ever since. In 1932 the nearby Tube station was renamed Arsenal.'],
    ],
    fits: 'Arsenal first ruled English football in the 1930s, under Herbert Chapman, who had come from Huddersfield. After the Invincibles they went 22 years without the title. Mikel Arteta, who had played for them, rebuilt the team and finished second three times running before they won it in 2026. Only Liverpool and Manchester United have won more titles.',
    know: ['They’ve won the FA Cup 14 times, more than anyone.'],
    home: 'Emirates Stadium, Holloway', began: '1886, in Woolwich, by workers at an arms factory', titles: '14, the last in 2026', at: [51.555, -0.108],
    remember: 'An arsenal is where weapons are made and kept, so they’re the Gunners, with a cannon on the badge.',
  },
  brentford: {
    text: 'Brentford are a west London club, called the Bees. They rose from the fourth tier to the Premier League by being clever with numbers.',
    stories: [
      ['How they used statistics to win', 'Matthew Benham, a Brentford fan who made his money from betting, put his cash into the club from 2007 and then took it over. His firm uses statistics to work out how good players and teams really are. Brentford bought players other clubs had overlooked, sold them for far more, and bought again. Ollie Watkins and Ivan Toney both made their names there.'],
      ['Their old ground and their new one', 'Brentford’s old ground, Griffin Park, was famous for having a pub at every corner. They left it in 2020 for a new stadium near Kew Bridge, and won promotion in their first full season there. In their first Premier League match, in August 2021, they beat Arsenal 2–0.'],
    ],
    fits: 'Brentford had last been in the top tier in 1947, so their return in 2021 ended a wait of 74 years. Brighton, whose owner Tony Bloom also made his money from betting, have done much the same on the south coast. Fulham, Chelsea and Queens Park Rangers are their neighbours in west London.',
    home: 'Brentford Community Stadium, Brentford', began: '1889, by a rowing club', titles: 'None', at: [51.491, -0.289],
    remember: 'A mishearing of the shout “Buck up, B’s” is said to have made them the Bees.',
  },
  'charlton-athletic': {
    text: 'Charlton Athletic are a south-east London club who spent eight seasons in the Premier League, seven of them running, from 2000 to 2007.',
    stories: [
      ['The fans who stood for election', 'Charlton had to leave their ground, the Valley, in 1985, and shared with other clubs. The council turned down plans to go back. So in 1990 the fans formed the Valley Party and stood in the local elections. They won 14,838 votes, about 11 in every 100. The council gave way, and Charlton came home in 1992.'],
      ['How Alan Curbishley took them up', 'Alan Curbishley managed Charlton for 15 years, until 2006. He took them up in 1998 after a play-off final against Sunderland at Wembley that ended 4–4, in which Clive Mendonca, a Sunderland fan, scored three for Charlton. They won 7–6 on penalties. Curbishley then kept a small club in the Premier League, finishing as high as seventh. The year after he left, Charlton went down.'],
    ],
    fits: 'Charlton’s best days before that were in the 1930s, when they went from the third tier to second in the first within three years. They won the FA Cup in 1947, a year after losing the final. Since 2007 they have moved between the second and third tiers. Crystal Palace and Millwall are their south London rivals.',
    know: ['The ball burst in the FA Cup finals of both 1946 and 1947, and Charlton played in both.'],
    home: 'The Valley, Charlton', began: '1905', titles: 'None', at: [51.486, 0.036],
    remember: '“Addicks” is probably from the haddock that a local fishmonger gave the team.',
  },
  chelsea: {
    text: 'Chelsea are a west London club, called the Blues, who became one of the richest and most successful in the world after 2003.',
    stories: [
      ['How a rich owner made them champions', 'Roman Abramovich, a Russian who had become rich from oil, bought Chelsea in 2003 and spent more on players than anyone had before. José Mourinho, a Portuguese manager who called himself a special one, won the league in his first two seasons. There were five titles in all by 2017. Abramovich had to sell in 2022, after Russia invaded Ukraine and the British government froze his money.'],
      ['How the club began', 'Stamford Bridge was built before Chelsea existed. Gus Mears, a businessman, had bought the old athletics ground and offered it to Fulham, who said no. So in 1905 he started a club of his own to use it. That’s how a club called Chelsea came to play in Fulham.'],
      ['How they first became champions of Europe', 'Chelsea reached the Champions League final of 2012 against Bayern Munich, who were playing in their own stadium. Bayern scored with seven minutes left. Didier Drogba, Chelsea’s striker from Ivory Coast, headed in a corner five minutes later, and then scored the winning penalty in the shoot-out.'],
    ],
    fits: 'Before 2003 Chelsea had been champions only once, in 1955. Manchester City followed the same path when a rich owner bought them in 2008. Chelsea are the only London club to have been champions of Europe, which they did in 2012 and 2021. Arsenal were beaten in that final in 2006, and Tottenham in 2019.',
    home: 'Stamford Bridge, Fulham', began: '1905', titles: '6, the last in 2017', at: [51.482, -0.191],
    remember: 'They play not in Chelsea but in Fulham.',
  },
  'crystal-palace': {
    text: 'Crystal Palace are a south London club, called the Eagles. They won their first big trophy in 2025.',
    stories: [
      ['Their first big trophy', 'Crystal Palace had lost two FA Cup finals, both to Manchester United. In May 2025 they met Manchester City at Wembley, and Eberechi Eze scored the only goal. Dean Henderson, their goalkeeper, saved a penalty. Oliver Glasner, from Austria, was the manager. A year later Palace won the Conference League, their first trophy in Europe.'],
      ['Named after a glass hall', 'The Crystal Palace was a huge hall of iron and glass, built in Hyde Park for the Great Exhibition of 1851 and then moved to a hill in south London. The FA Cup final was played in its grounds for 20 years. The people who ran the site started the football club in 1905. The building burned down in 1936, but its name lives on in the club and the area.'],
    ],
    fits: 'Palace went up and down between the divisions for years, and nearly went out of business in 2010, when fans with money saved them. They have been in the Premier League since 2013. Their great rivals are Brighton, though the two are 40 miles apart: it began in the 1970s, when their managers couldn’t stand each other.',
    know: ['A real eagle called Kayla used to fly over the pitch before games.'],
    home: 'Selhurst Park, South Norwood', began: '1905', titles: 'None', at: [51.398, -0.086],
  },
  fulham: {
    text: 'Fulham are London’s oldest professional club, and play beside the Thames at Craven Cottage.',
    stories: [
      ['Craven Cottage, their ground', 'Craven Cottage was a hunting lodge, which had burned down by the time Fulham came to the site in 1896. Archibald Leitch, who designed many of Britain’s football grounds, built them a brick stand and a small pavilion in the corner, still used as the changing rooms. The players’ families can watch from its balcony.'],
      ['How they reached a European final', 'Roy Hodgson was Fulham’s manager when they reached the Europa League final in 2010. On the way they lost 3–1 away to Juventus, one of the giants of Italy, and let in another early on at home, but won that night 4–1. Clint Dempsey, an American, chipped in the winner. They lost the final in Hamburg to Atlético Madrid, near the end of extra time.'],
    ],
    fits: 'Mohamed Al-Fayed, who owned the shop Harrods, bought Fulham in 1997 when they were near the bottom of the league, and they were in the Premier League four years later. Shahid Khan, who also owns the Jacksonville Jaguars, bought them in 2013. Chelsea, who play in the same borough, are their nearest rivals.',
    know: ['A statue of Michael Jackson stood outside the ground for two years, because Al-Fayed was a friend of his.'],
    home: 'Craven Cottage, Fulham', began: '1879, by a church Sunday school', titles: 'None', at: [51.475, -0.222],
    remember: 'The Cottagers, after Craven Cottage.',
  },
  'queens-park-rangers': {
    text: 'Queens Park Rangers, known as QPR, are a west London club who play in blue and white hoops at Loftus Road.',
    stories: [
      ['How they won the League Cup from the third tier', 'Queens Park Rangers met West Bromwich Albion of the top tier in the League Cup final of 1967, the first to be played at Wembley. Rangers were in the third tier, and were 2–0 down at half-time. Rodney Marsh, their star, ran through the defence to level, and they won 3–2. It’s still their only big trophy.'],
      ['How they nearly won the league', 'Queens Park Rangers came second in the league in 1975–76, one point behind Liverpool, with Gerry Francis, Stan Bowles and Dave Thomas. They finished their games first, and then had to wait ten days for Liverpool to play their last one, at Wolves. Wolves led until 14 minutes from the end, but Liverpool won 3–1.'],
    ],
    fits: 'Rangers were in the Premier League when it began in 1992, and finished fifth, the best of the London clubs. They went down in 1996, and have been back for only three seasons since, the last in 2014–15. Their neighbours are Chelsea, Fulham and Brentford.',
    know: ['They’ve had more home grounds than any other league club.'],
    home: 'Loftus Road, Shepherd’s Bush', began: '1882', titles: 'None', at: [51.509, -0.232],
  },
  'tottenham-hotspur': {
    text: 'Tottenham Hotspur, or Spurs, are a north London club known for attractive football, and for making their fans wait.',
    stories: [
      ['The league and cup double of 1961', 'Bill Nicholson managed the Tottenham team that won the league and the FA Cup in the same season, 1960–61. Nobody had done that since 1897. Danny Blanchflower, from Northern Ireland, was the captain, and said that the game was about glory. Two years later Spurs won the Cup Winners’ Cup, and were the first British club to win a trophy in Europe.'],
      ['How they won in Europe but finished 17th', 'Ange Postecoglou, an Australian, was Tottenham’s manager in 2024–25. He had said that he always wins something in his second season. Spurs finished 17th in the league, one place above the relegation spots. But they won the Europa League, beating Manchester United 1–0 in Bilbao, for their first trophy in 17 years. He was sacked 16 days later.'],
    ],
    fits: 'Tottenham were a club of the cups in the 1980s, with Glenn Hoddle and the Argentinian Ossie Ardiles. In the Premier League they have come second once, in 2017. Harry Kane, their record scorer, left in 2023 without winning anything. Arsenal, who moved in nearby in 1913, are their great rivals.',
    know: ['They won the FA Cup in 1901 without being in the Football League.', 'Their pitch slides away, with one for American football underneath.'],
    home: 'Tottenham Hotspur Stadium, Tottenham', began: '1882', titles: '2, the last in 1961', at: [51.604, -0.066],
    remember: 'They’re named after Harry Hotspur, the medieval knight, who’s said to have fought with spurs on. A cockerel wears them on the badge.',
  },
  'west-ham-united': {
    text: 'West Ham United are an east London club, called the Hammers, who grew out of a shipyard on the Thames.',
    stories: [
      ['Their three players in England’s World Cup team', 'Three West Ham players were in England’s team in the World Cup final of 1966. Bobby Moore was the captain, Geoff Hurst scored three goals and Martin Peters scored the other. Ron Greenwood, West Ham’s manager, had brought all three through. Fans still say that West Ham won the World Cup.'],
      ['How they won a European trophy', 'David Moyes was the manager when West Ham reached the final of the Conference League in 2023, in Prague. They met Fiorentina of Italy. Jarrod Bowen ran clear to score the winner in the last minute, and slid towards the fans in tears. It was West Ham’s first big trophy for 43 years.'],
    ],
    fits: 'West Ham began in 1895 as the team of the Thames Ironworks, which is why there are hammers on the badge. They’ve won the FA Cup three times, the last in 1980, but never the league. In 2016 they left Upton Park, their home for 112 years, for the stadium of the 2012 Olympics. Millwall are their bitter rivals.',
    know: ['Their song is I’m Forever Blowing Bubbles.'],
    home: 'London Stadium, Stratford', began: '1895, by workers at an ironworks', titles: 'None', at: [51.539, -0.017],
    remember: 'The Hammers and the Irons, from Thames Ironworks.',
  },
  wimbledon: {
    text: 'Wimbledon were a small south London club who rose from outside the league to the top tier in nine years.',
    stories: [
      ['How they won the FA Cup', 'Wimbledon joined the league only in 1977, and were in the top tier by 1986. The players, among them Vinnie Jones and Dennis Wise, were known as the Crazy Gang, for rough play and rougher jokes, such as setting fire to each other’s clothes. In 1988 they beat Liverpool, the champions, 1–0 in the FA Cup final. Dave Beasant was the first goalkeeper to save a penalty in one.'],
      ['How the club was moved to Milton Keynes', 'Wimbledon had left their old ground, Plough Lane, in 1991 and never had one of their own again. In 2002 they were allowed to move to Milton Keynes, about 60 miles away, and in 2004 they became MK Dons. Many fans refused to follow. They held trials on Wimbledon Common and started a new club, AFC Wimbledon, in the ninth tier.'],
    ],
    fits: 'Wimbledon were in the Premier League from its start in 1992 until 2000, and once finished sixth. The new AFC Wimbledon were back in the league by 2011, after five promotions in nine seasons, and since 2020 have played at a new Plough Lane near the old one. No other English league club has been moved to another town since.',
    home: 'Plough Lane, then shared grounds', began: '1889', titles: 'None', at: [51.431, -0.186],
    remember: 'The Wombles of Wimbledon Common gave them another nickname.',
  },
  'afc-bournemouth': {
    text: 'AFC Bournemouth are a club from the south coast, called the Cherries. They went from nearly dropping out of the league to the Premier League in six years.',
    stories: [
      ['How Eddie Howe took them to the Premier League', 'Bournemouth were in the fourth tier in 2009, had been docked 17 points for money troubles, and looked certain to drop out of the league. They gave the manager’s job to Eddie Howe, a former player, who was 31. He kept them up. Apart from a short spell at Burnley he stayed until 2020, and took them up through three divisions, reaching the Premier League in 2015.'],
      ['Their 9–0 defeat, and what followed', 'Bournemouth came back to the Premier League in 2022, and lost 9–0 at Liverpool in their fourth game. The manager, Scott Parker, was sacked three days later. Gary O’Neil took over and kept them up. By 2024–25, under the Spanish manager Andoni Iraola, they finished ninth, their best season until then.'],
    ],
    fits: 'Bournemouth had spent nearly all their history in the third tier, and never been in the first before 2015. Their ground is one of the smallest the Premier League has seen, with room for about 11,000. Eddie Howe went on to win a trophy with Newcastle in 2025. Southampton are their biggest neighbours.',
    home: 'Dean Court, Bournemouth', began: '1899, as Boscombe', titles: 'None', at: [50.735, -1.838],
    remember: 'The Cherries, perhaps from the cherry orchards near the ground.',
  },
  'brighton-hove-albion': {
    text: 'Brighton and Hove Albion are a club from the Sussex coast, called the Seagulls. They were nearly lost in 1997, and are now a regular Premier League team.',
    stories: [
      ['How they lost their ground', 'Brighton’s owners sold their ground, the Goldstone, to developers in 1995 without a new one to go to. In 1997 the team had to draw at Hereford on the last day of the season to stay in the league, and did, 1–1. For two years they played in Gillingham, 70 miles away, and then at an athletics track with no roof. The new stadium at Falmer opened only in 2011.'],
      ['The missed chance to win the FA Cup', 'Brighton reached the FA Cup final in 1983, against Manchester United. In the last minute of extra time, with the score 2–2, Gordon Smith had only the goalkeeper to beat. The radio commentator said that Smith must score. Gary Bailey saved it. Brighton lost the replay 4–0, and had been relegated the same month.'],
    ],
    fits: 'Tony Bloom, a fan who made his money from betting and property, paid for the new stadium and took over in 2009. Brighton reached the Premier League in 2017, and played in Europe for the first time in 2023. Like Brentford, they’re known for finding young players early and selling them for huge sums. Crystal Palace are their great rivals.',
    home: 'Falmer Stadium, Falmer', began: '1901', titles: 'None', at: [50.862, -0.084],
    remember: 'The Seagulls, for the seaside, and as an answer to the shout of “Eagles” from Crystal Palace.',
  },
  'cardiff-city': {
    text: 'Cardiff City are the club of the Welsh capital, called the Bluebirds. They’re the only club from outside England to have won the FA Cup.',
    stories: [
      ['How they won the FA Cup', 'Cardiff City met Arsenal in the FA Cup final of 1927. A weak shot by Hughie Ferguson of Cardiff slipped under the arm of the goalkeeper, Dan Lewis, who was himself Welsh. It was the only goal. Lewis blamed his new shirt for being too slippery. It was the first final broadcast on the radio.'],
      ['When their shirts were changed to red', 'Vincent Tan, a businessman from Malaysia who owned Cardiff, changed the team’s blue shirts to red in 2012, because he thought red was luckier and would sell better in Asia. The bluebird on the badge was shrunk below a dragon. Cardiff did reach the Premier League in 2013, but fans protested until the blue came back in 2015.'],
    ],
    fits: 'Cardiff missed the league title in 1924 by the narrowest margin ever: they were level on points with Huddersfield, and lost out on goals by a tiny fraction. They have had two seasons in the Premier League, 2013–14 and 2018–19. Swansea City, 40 miles to the west, are their fierce rivals.',
    home: 'Cardiff City Stadium, Cardiff', began: '1899, as Riverside', titles: 'None', at: [51.473, -3.203],
    remember: 'The Bluebirds: the blue shirts came first.',
  },
  portsmouth: {
    text: 'Portsmouth, called Pompey, are the club of the navy’s city on the south coast. They were champions twice running after the war.',
    stories: [
      ['How they won the FA Cup and then went bankrupt', 'Harry Redknapp was the manager when Portsmouth won the FA Cup in 2008, beating Cardiff City 1–0. The team was full of players the club couldn’t afford. Within two years Portsmouth were the first Premier League club to go bankrupt in mid-season, and by 2013 they had dropped to the fourth tier. The fans clubbed together to buy the club and save it.'],
      ['Why they kept the FA Cup for seven years', 'Portsmouth beat Wolves 4–1 in the FA Cup final of 1939. Four months later war broke out, and the cup wasn’t played for again until 1946, so Portsmouth kept it for seven years. It spent part of the war being moved about for safety, and there are stories of it being kept in a pub.'],
    ],
    fits: 'Portsmouth were champions in 1949 and 1950, with a team led by Jimmy Dickinson, who played 764 league games for them. They were in the Premier League from 2003 to 2010. They came back to the second tier in 2024. Southampton, 17 miles away, are their great rivals.',
    home: 'Fratton Park, Portsmouth', began: '1898', titles: '2, the last in 1950', at: [50.796, -1.064],
    know: ['Fans owned the club from 2013 to 2017.'],
    remember: 'Portsmouth is the home of the Royal Navy, and sailors call the city Pompey.',
  },
  reading: {
    text: 'Reading, called the Royals, are one of the oldest clubs in the league. They’ve had three seasons in the Premier League.',
    stories: [
      ['Their record 106 points', 'Steve Coppell managed the Reading team that won the second tier in 2005–06 with 106 points, which is still the record for any season in the four divisions. They lost only two of their 46 games. The next year, in the club’s first season ever at the top, they finished eighth.'],
      ['The match with 11 goals', 'Reading lost 7–4 at Portsmouth in September 2007, still the most goals in any Premier League match. Benjani, a striker from Zimbabwe, scored three of Portsmouth’s. Reading let in more goals than almost anyone else that season, and were relegated on the last day on goal difference.'],
    ],
    fits: 'Reading were founded in 1871, a year before the first FA Cup final, but had never been in the top tier until 2006. John Madejski, a local businessman, paid for the climb and the new stadium. Later owners ran out of money, and Reading dropped to the third tier in 2023. They were sold in 2025 after long protests by fans.',
    home: 'Madejski Stadium, Reading', began: '1871', titles: 'None', at: [51.422, -0.983],
    remember: 'They used to be the Biscuitmen, after the Huntley and Palmers factory, and became the Royals for Royal Berkshire.',
  },
  southampton: {
    text: 'Southampton, called the Saints because they began as a church team, are a south coast club known for bringing on young players.',
    stories: [
      ['How they won the FA Cup', 'Southampton were in the second tier when they met Manchester United in the FA Cup final of 1976, and hardly anyone gave them a chance. With seven minutes left Bobby Stokes hit a low shot into the corner, and they won 1–0. It’s still their only big trophy. Lawrie McMenemy was the manager.'],
      ['Matt Le Tissier, who never left', 'Matt Le Tissier, from Guernsey, spent his whole career at Southampton, though bigger clubs wanted him. He scored spectacular goals, kept the club in the Premier League year after year, and missed only one of his 48 penalties. He also scored the last goal at the Dell, their old ground, in 2001.'],
      ['The stars they trained', 'Southampton have trained some of Britain’s best players. Alan Shearer, Theo Walcott, Gareth Bale, Luke Shaw and Alex Oxlade-Chamberlain all came through as boys, and were sold to bigger clubs. The money helped to bring the club back from the third tier to the first in two years, by 2012.'],
    ],
    fits: 'Southampton were in the top tier for 27 years up to 2005, then again from 2012 to 2023. Their season of 2024–25 was one of the worst in the Premier League: they got 12 points, one more than Derby County’s record low in 2008. Portsmouth, 17 miles away, are their great rivals.',
    know: ['Sadio Mané scored three goals in under three minutes for them in 2015.'],
    home: 'St Mary’s Stadium, Southampton', began: '1885, by a church', titles: 'None', at: [50.906, -1.391],
    remember: 'The Saints, because they began at St Mary’s church.',
  },
  'swansea-city': {
    text: 'Swansea City, called the Swans, were the first Welsh club in the Premier League, and stayed for seven seasons.',
    stories: [
      ['How they stayed in the league in 2003', 'Swansea City had been sold for £1 in 2001, and in 2003 were nearly out of the league. They had to win their last game, against Hull. They were 2–1 down, and won 4–2, with three goals by James Thomas, a local man who supported them. Eight years later they were in the Premier League.'],
      ['How they reached the Premier League', 'Roberto Martínez, who had played for Swansea, became manager in 2007 and taught the team to keep the ball and pass. Brendan Rodgers took them up in 2011 with the same style. In 2013, under the great Danish player Michael Laudrup, they beat Bradford City 5–0 in the League Cup final, their first big trophy.'],
    ],
    fits: 'Swansea had made an even faster climb before. John Toshack took them from the fourth tier to the first between 1978 and 1981, and they finished sixth, but they were back in the fourth by 1986. They left the Premier League in 2018. Cardiff City are their fierce rivals.',
    home: 'Swansea.com Stadium, Swansea', began: '1912, as Swansea Town', titles: 'None', at: [51.642, -3.935],
    remember: 'Swans for Swansea.',
  },
  'swindon-town': {
    text: 'Swindon Town, called the Robins, are a Wiltshire club who had just one season in the Premier League, in 1993–94.',
    stories: [
      ['Their one season in the Premier League', 'Swindon Town went up in 1993 by winning a play-off final 4–3 against Leicester, after leading 3–0. Glenn Hoddle, their manager and best player, left at once for Chelsea. In the Premier League Swindon won only five games of 42 and let in 100 goals. They did draw 2–2 with Manchester United, the champions, in a match remembered for Eric Cantona being sent off.'],
      ['How they won the League Cup', 'Swindon Town were in the third tier when they met Arsenal in the League Cup final of 1969. The pitch at Wembley was a bog, after a horse show and days of rain. Don Rogers, Swindon’s winger, scored twice in extra time, the second after running half the length of the pitch, and Swindon won 3–1.'],
    ],
    fits: 'Swindon should have been in the top tier in 1990, when Ossie Ardiles managed them to promotion, but they were kept down for paying players in secret. Since their one season at the top they have slid down to the fourth tier. Reading and Oxford United are their rivals along the railway that made the town.',
    home: 'County Ground, Swindon', began: '1879', titles: 'None', at: [51.565, -1.771],
    remember: 'The only league club with none of the letters of the word “mackerel” in its name.',
  },
  'ipswich-town': {
    text: 'Ipswich Town, called the Tractor Boys, are a Suffolk club who won the league in their first ever season in the top tier.',
    stories: [
      ['How Alf Ramsey made them champions', 'Alf Ramsey took over Ipswich in 1955, when they were in the third tier. He brought them up to the first in 1961, and they won the title the next year with a team of players that others had let go. Ramsey then became England’s manager, and won the World Cup in 1966.'],
      ['What they won under Bobby Robson', 'Bobby Robson managed Ipswich for 13 years. They won the FA Cup in 1978, beating Arsenal 1–0, and the UEFA Cup in 1981, with two Dutch players, Arnold Mühren and Frans Thijssen, who were among the first foreign stars in England. They came second in the league twice. Robson, too, left to manage England. There are statues of him and Ramsey outside the ground.'],
    ],
    fits: 'Ipswich were in the Premier League from 1992, and once lost 9–0 at Manchester United. In 2001 they came fifth, and the next year they went down. They fell as low as the third tier before Kieran McKenna took them up twice running, to reach the Premier League in 2024. They went straight down, and came back in 2026. Norwich are their great rivals.',
    home: 'Portman Road, Ipswich', began: '1878', titles: '1, in 1962', at: [52.055, 1.145],
    remember: 'Tractor Boys, for the farms of Suffolk.',
  },
  'luton-town': {
    text: 'Luton Town, called the Hatters, are a Bedfordshire club who climbed from outside the league to the Premier League in nine years.',
    stories: [
      ['Out of the league and back', 'Luton Town were docked 30 points in 2008 for money troubles, more than any English club before, and dropped out of the league. They needed five years to get back in. In 2023 they beat Coventry on penalties in a play-off to reach the Premier League. Pelly-Ruddock Mpanzu had played for them all the way from the fifth tier to the first.'],
      ['Their ground among the houses', 'Kenilworth Road, Luton’s old ground, is squeezed between streets of terraced houses. Visiting fans go in through a gap under the bedrooms of the houses, and climb steps from which they can look down into the back gardens. The club had to rebuild a stand in a hurry in 2023 to make it fit for the Premier League. A new stadium is planned.'],
    ],
    fits: 'Luton were in the top tier for ten years up to 1992, and were relegated just before the Premier League began. They won the League Cup in 1988, beating Arsenal 3–2. Their one season in the Premier League was 2023–24, and they then fell two divisions in two years. Watford are their great rivals.',
    home: 'Kenilworth Road, Luton', began: '1885', titles: 'None', at: [51.884, -0.432],
    remember: 'Luton made straw hats, so they’re the Hatters.',
  },
  'norwich-city': {
    text: 'Norwich City, called the Canaries, are a Norfolk club in yellow and green. They came third in the first season of the Premier League.',
    stories: [
      ['How they beat Bayern Munich', 'Norwich City played in Europe for the first time in 1993, and drew Bayern Munich, one of the biggest clubs in the world. Jeremy Goss hit a volley from the edge of the area to put Norwich ahead, and they won 2–1. No other English club ever beat Bayern in their old Olympic Stadium. Norwich lost to Inter Milan in the next round.'],
      ['Delia Smith, the cook who owned the club', 'Delia Smith, who taught much of Britain to cook on television, and her husband Michael Wynn-Jones owned most of the club from the 1990s. In 2005, at half-time in a match, she took a microphone onto the pitch and shouted at the crowd to make more noise. She’d become a hero to the fans by saving the club from money troubles.'],
    ],
    fits: 'Norwich led the Premier League for much of 1992–93, and Manchester United won it. They were relegated two years later. Since then they’ve gone up and down so often that they’re called a yo-yo club, and nobody has been relegated from the Premier League more often. Ipswich, 40 miles away, are their great rivals.',
    know: ['Their song, On the Ball, City, is thought to be the oldest football song still sung.'],
    home: 'Carrow Road, Norwich', began: '1902', titles: 'None', at: [52.622, 1.309],
    remember: 'Weavers from Flanders brought canaries to Norwich, so the club wear yellow.',
  },
  watford: {
    text: 'Watford, called the Hornets, are a club from just north of London, who rose to second in the country with a pop star as chairman.',
    stories: [
      ['How Elton John changed the club', 'Elton John, the singer, had supported Watford as a boy. He became chairman in 1976, when they were in the fourth tier, and hired Graham Taylor as manager. Taylor took them to the first tier in five years. In 1983, their first season there, they came second to Liverpool, and in 1984 they reached the FA Cup final.'],
      ['The save and the goal in 20 seconds', 'Watford met Leicester in a play-off in 2013. In the last minute Leicester had a penalty that would have put them through. Manuel Almunia, Watford’s goalkeeper, saved it, and then saved the second shot. Watford ran up the pitch, and Troy Deeney scored at the other end about 20 seconds later. Fans poured onto the pitch. They lost the final, though.'],
    ],
    fits: 'Graham Taylor went on to manage England, then came back and took Watford to the Premier League in 1999. The Pozzo family from Italy bought the club in 2012, and have changed the manager more often than anyone. Watford reached the FA Cup final of 2019, and lost 6–0 to Manchester City. Luton are their great rivals.',
    home: 'Vicarage Road, Watford', began: '1881', titles: 'None', at: [51.650, -0.402],
    remember: 'The Hornets are yellow and black.',
  },
  'aston-villa': {
    text: 'Aston Villa are a Birmingham club, among the oldest and grandest in England. They were champions of Europe in 1982.',
    stories: [
      ['How a Villa man started the football league', 'William McGregor was a Scottish draper who kept a shop in Birmingham and helped to run Aston Villa. Clubs in the 1880s played friendlies and cup matches, which were often called off. In 1888 he wrote to other clubs to suggest fixed matches, home and away, between the best teams. Twelve joined, Villa among them. It was the first football league in the world.'],
      ['How they became champions of Europe', 'Aston Villa met Bayern Munich in the European Cup final of 1982, in Rotterdam. Their goalkeeper, Jimmy Rimmer, was hurt after nine minutes. Nigel Spink came on, though he had played only one game for the first team before, and kept out everything Bayern tried. Peter Withe scored the only goal, off his shin and the post.'],
    ],
    fits: 'Villa won five of their seven titles before 1901, and their last in 1981. They were a big club that had gone quiet until Unai Emery, a Spanish manager, took over in 2022 and got them into the Champions League. They won the Europa League in 2026, their first trophy for 30 years. Birmingham City are their great rivals.',
    know: ['Prince William is a fan.'],
    home: 'Villa Park, Birmingham', began: '1874, by a church cricket team', titles: '7, the last in 1981', at: [52.509, -1.885],
    remember: 'They beat Bayern Munich in the final of 1982.',
  },
  'birmingham-city': {
    text: 'Birmingham City, called the Blues, are the other big club in Birmingham besides Aston Villa. They began as Small Heath.',
    stories: [
      ['The year they won a cup and went down', 'Birmingham City met Arsenal in the League Cup final of 2011. With the score 1–1 and a minute left, Arsenal’s goalkeeper and a defender got in each other’s way, and the ball fell to Obafemi Martins, who tapped it in. It was Birmingham’s first big trophy since 1963. Less than three months later they were relegated, and they haven’t been back in the Premier League.'],
      ['Trevor Francis, the first £1 million player', 'Trevor Francis made his name at Birmingham at 16, when he scored four goals in one game against Bolton. Fans called him Superboy. In 1979 he was sold to Nottingham Forest for £1 million, the first British player to cost so much. He came back in 1996 as Birmingham’s manager.'],
    ],
    fits: 'Birmingham were the first English club to play in a European final, in 1960, and lost to Barcelona. They had seven seasons in the Premier League between 2002 and 2011. American owners, with the former quarterback Tom Brady as a partner, took over in 2023. The club dropped to the third tier, then won it with 111 points in 2025, a record for any division.',
    home: 'St Andrew’s, Birmingham', began: '1875, as Small Heath', titles: 'None', at: [52.476, -1.868],
    know: ['The people of Birmingham knew them as Small Heath until 1905.'],
  },
  'coventry-city': {
    text: 'Coventry City, called the Sky Blues, are a club from the car-making city of the Midlands. They came back to the Premier League in 2026, after 25 years away.',
    stories: [
      ['How they won the FA Cup', 'Coventry City had never won a big trophy when they met Tottenham in the FA Cup final of 1987. Tottenham had won all seven of the finals they’d played. They scored after two minutes. Coventry came back twice, the second time with a diving header by Keith Houchen, and won 3–2 in extra time when a cross bounced in off the knee of Gary Mabbutt, Tottenham’s captain.'],
      ['The years without a ground of their own', 'Coventry left their old ground, Highfield Road, in 2005 for a new stadium that they didn’t own. Quarrels over the rent meant they played home games in Northampton for a season, and later in Birmingham for two. Meanwhile the team sank to the fourth tier. Mark Robins, the manager, led them back up.'],
    ],
    fits: 'Jimmy Hill, later famous on television, made Coventry modern in the 1960s, with sky blue shirts and a club song, and took them to the top tier for the first time in 1967. They stayed for 34 years. Frank Lampard, the former Chelsea and England player, was the manager who brought them back in 2026, as champions of the second tier.',
    home: 'Coventry Building Society Arena, Coventry', began: '1883, by workers at Singer’s bicycle factory', titles: 'None', at: [52.448, -1.496],
    remember: 'The Sky Blues play in sky blue.',
  },
  'derby-county': {
    text: 'Derby County, called the Rams, are an East Midlands club who were champions twice in the 1970s.',
    stories: [
      ['How Brian Clough made them champions', 'Brian Clough and his assistant Peter Taylor took over Derby in 1967, when they were in the second tier. They signed Dave Mackay, a Tottenham star near the end of his career, to lead the team, and won the title in 1972. Clough fell out with the directors the next year and resigned. The players wanted to strike to get him back. Mackay replaced him as manager, and won the title again in 1975.'],
      ['The worst Premier League season ever', 'Derby County won one game in the whole Premier League season of 2007–08, against Newcastle in September. They finished with 11 points, still the lowest ever, and were relegated in March, earlier than anyone before. Fans from all over the country came to feel sorry for them.'],
    ],
    fits: 'Derby were one of the 12 clubs that started the league in 1888, and won the FA Cup in 1946. They were in the Premier League from 1996 to 2002, then for that one bad season. Money troubles dropped them to the third tier in 2022, and a local fan bought the club and saved it. Nottingham Forest are their great rivals, not least because Clough went there next.',
    home: 'Pride Park, Derby', began: '1884, by a cricket club', titles: '2, the last in 1975', at: [52.915, -1.447],
    remember: 'The Derby Ram is an old song about an enormous sheep.',
  },
  'leicester-city': {
    text: 'Leicester City, called the Foxes, won the Premier League in 2016, when the odds against it had been 5,000 to 1.',
    stories: [
      ['How they won the Premier League', 'Leicester City had been bottom of the league for months in 2014–15, and just escaped. Claudio Ranieri, an Italian manager who had never won a league title, took over that summer. The next season Jamie Vardy scored in 11 games running, a record, Riyad Mahrez made goals from nothing and N’Golo Kanté ran everywhere. They won the title by ten points. Bookmakers had thought Elvis more likely to be found alive.'],
      ['How Jamie Vardy rose from non-league football', 'Jamie Vardy was let go by Sheffield Wednesday at 16 for being too small. He played for non-league teams while he worked in a factory making medical splints. Leicester bought him from Fleetwood in 2012 for £1 million, a record for a player from outside the league. Four years later he was champion of England.'],
      ['The owner who died at the stadium', 'Vichai Srivaddhanaprabha, a Thai businessman, bought Leicester in 2010, and was loved for his kindness, buying drinks and doughnuts for the fans. In October 2018 his helicopter crashed just outside the stadium after a match, killing him and four other people. His son took over. In 2021 Leicester won the FA Cup for the first time, after losing four finals.'],
    ],
    fits: 'Leicester had never been champions before 2016, and had been in the third tier seven years earlier. They stayed near the top for a few seasons, were relegated in 2023, came straight back, and went down again in 2025. Nottingham Forest and Derby are their neighbours.',
    home: 'King Power Stadium, Leicester', began: '1884, as Leicester Fosse', titles: '1, in 2016', at: [52.620, -1.142],
    remember: 'The Foxes: Leicestershire is fox-hunting country.',
  },
  'nottingham-forest': {
    text: 'Nottingham Forest are an East Midlands club who won the European Cup twice running, under Brian Clough.',
    stories: [
      ['How Brian Clough made them champions of Europe', 'Brian Clough had won the title with Derby and been sacked by Leeds after 44 days when he came to Forest, in the second tier, in 1975. Peter Taylor, his old partner, joined him. They went up in 1977, won the league in 1978, and were champions of Europe in 1979 and 1980. No other club has won the European Cup more often than its own league.'],
      ['Trevor Francis, the first £1 million player', 'Trevor Francis joined Forest from Birmingham in 1979 for £1 million, the first time a British club had paid that. Clough greeted him in his squash clothes, with a racket in his hand. Three months later, in his first European match, Francis headed the winner in the final against Malmö of Sweden.'],
    ],
    fits: 'Forest were in the Premier League when it began, and were relegated in 1993, the year Clough retired. They left it again in 1999, and were away for 23 years, some of them in the third tier. They came back in 2022, and in 2024–25 finished seventh and got into Europe. Derby are their great rivals.',
    know: ['They gave Arsenal their first red shirts.'],
    home: 'City Ground, West Bridgford', began: '1865', titles: '1, in 1978', at: [52.940, -1.133],
    remember: 'Nottingham is near Sherwood Forest, the home of Robin Hood in the stories.',
  },
  'stoke-city': {
    text: 'Stoke City, called the Potters after the city’s trade, are one of the oldest professional clubs in the world.',
    stories: [
      ['Stanley Matthews, who played until he was 50', 'Stanley Matthews, a winger from Stoke, was the best English player of his time, with a swerve that everyone knew was coming and nobody could stop. He began at Stoke in 1932, was sold to Blackpool, and came back at 46. He played his last league game in 1965, five days after he turned 50. He had just been knighted.'],
      ['Delap’s long throws', 'Rory Delap had thrown the javelin as a boy, and could throw a football from the touchline into the goalmouth as hard as a corner. When Stoke reached the Premier League in 2008, under Tony Pulis, their tall players scored goal after goal from it. Teams from the south dreaded a trip there on a cold night.'],
    ],
    fits: 'Stoke helped to start the league in 1888, and finished bottom. Their only big trophy is the League Cup of 1972, with Gordon Banks, England’s goalkeeper in 1966, in goal. They had ten seasons in the Premier League from 2008, and lost the FA Cup final of 2011 to Manchester City. They’ve been in the second tier since 2018.',
    home: 'bet365 Stadium, Stoke-on-Trent', began: '1863', titles: 'None', at: [52.988, -2.175],
    know: ['They may be the oldest professional club in the world after Notts County.'],
    remember: 'Stoke is the city of potteries, so they’re the Potters.',
  },
  'west-bromwich-albion': {
    text: 'West Bromwich Albion, called the Baggies, are a club from just outside Birmingham, and one of the 12 that started the league in 1888.',
    stories: [
      ['How they stayed up in 2005', 'West Bromwich Albion were bottom of the Premier League at Christmas in 2004, and no team in that place had ever stayed up. On the last day of the season four clubs could still go down. Albion, under Bryan Robson, beat Portsmouth 2–0, then waited on the pitch for the other results. All went their way, and they survived with 34 points.'],
      ['Their three black players of the 1970s', 'Ron Atkinson’s Albion team of the late 1970s had three black players, Cyrille Regis, Laurie Cunningham and Brendon Batson, when that was very rare in England. They were abused by crowds almost everywhere. They were also brilliant, and beat Manchester United 5–3 at Old Trafford in 1978. There’s a statue of the three in West Bromwich.'],
    ],
    fits: 'Albion were champions once, in 1920, and have won the FA Cup five times, the last in 1968 with a goal by Jeff Astle. They’ve had 13 seasons in the Premier League, going up and down from 2002, and were last in it in 2021. Wolves, a few miles away, are their fiercest rivals, ahead of Aston Villa.',
    know: ['The Hawthorns is the highest ground in the league, at 168 metres above the sea.'],
    home: 'The Hawthorns, West Bromwich', began: '1878, by factory workers', titles: '1, in 1920', at: [52.509, -1.964],
  },
  'wolverhampton-wanderers': {
    text: 'Wolverhampton Wanderers, or Wolves, play in old gold and black. They were the team of the 1950s in England.',
    stories: [
      ['How they led to the European Cup', 'Stan Cullis managed Wolves to three titles in the 1950s, with Billy Wright, the England captain. They put up floodlights and invited the best foreign teams to play at night. In December 1954 they beat Honvéd of Hungary 3–2, and an English paper called them champions of the world. A French journalist, Gabriel Hanot, disagreed, and proposed a proper competition. It became the European Cup.'],
      ['How Steve Bull helped to save them', 'Wolves went down three divisions in three years in the 1980s and nearly went out of business. In 1986 they bought Steve Bull from West Bromwich Albion, their rivals, who didn’t rate him. He scored 306 goals for Wolves, 50 or more in each of two seasons running, and played for England while he was still in the third tier.'],
    ],
    fits: 'Wolves helped to start the league in 1888, and were the first club to have won all four of its divisions. Fosun, a Chinese firm, bought them in 2016, and with a team full of Portuguese players they came seventh twice running after going up in 2018. That spell in the Premier League ended with relegation in 2026. West Bromwich Albion are their great rivals.',
    home: 'Molineux, Wolverhampton', began: '1877, by a school', titles: '3, the last in 1959', at: [52.590, -2.130],
    remember: 'Old gold and black, with a wolf’s head.',
  },
  'blackburn-rovers': {
    text: 'Blackburn Rovers are a Lancashire club who won the Premier League in 1995, with a local man’s money.',
    stories: [
      ['How a local man’s money made them champions', 'Jack Walker had made a fortune from steel in Blackburn, and spent it on the club he’d supported as a boy. Kenny Dalglish, who had won the league with Liverpool, came as manager in 1991, when Blackburn were in the second tier. They paid a British record for Alan Shearer in 1992, and another for Chris Sutton. Three years later they were champions.'],
      ['The last day of the title race', 'Blackburn went to Liverpool on the last day of the 1994–95 season, two points ahead of Manchester United. Blackburn lost 2–1 to a goal in the last minute, and their fans thought it was gone. Then the news came that United had only drawn at West Ham. Even the Liverpool fans cheered, because it was Dalglish’s team, and United had missed out.'],
    ],
    fits: 'Blackburn helped to start the league in 1888, and won the FA Cup five times before 1892. They were also champions in 1912 and 1914. They’re one of only seven clubs to have won the Premier League. They were relegated four years after the title, went down again in 2012, and have not been back. Burnley are their great rivals.',
    home: 'Ewood Park, Blackburn', began: '1875', titles: '3, the last in 1995', at: [53.729, -2.489],
    know: ['They won the FA Cup three years running in the 1880s.'],
  },
  blackpool: {
    text: 'Blackpool are a seaside club from Lancashire who play in bright orange, called the Seasiders.',
    stories: [
      ['How they won the FA Cup', 'Stanley Matthews, the best winger in England, was 38 and had lost two FA Cup finals with Blackpool. In 1953 they were 3–1 down to Bolton with just over 20 minutes left. Matthews ran the Bolton defence ragged, and Blackpool won 4–3, with a last-minute goal by Bill Perry. Stan Mortensen scored three, but it’s always been called the Matthews Final.'],
      ['Their one season in the Premier League', 'Ian Holloway, a manager with a gift for odd sayings, took Blackpool up through the play-offs in 2010 with one of the smallest budgets around. They beat Liverpool twice and played as if they didn’t care about defending. They scored 55 goals and were still relegated on the last day, at Manchester United.'],
    ],
    fits: 'Blackpool were one of the best teams in England in the 1950s, and came second in the league in 1956. After their one Premier League season, fans fell out with the Oyston family, who owned the club, and thousands stayed away for years until a court forced a sale in 2019. Preston are their great rivals.',
    home: 'Bloomfield Road, Blackpool', began: '1887', titles: 'None', at: [53.805, -3.048],
    remember: 'Seasiders in tangerine.',
  },
  'bolton-wanderers': {
    text: 'Bolton Wanderers are a Lancashire club who helped to start the league, and were in the Premier League for 13 seasons.',
    stories: [
      ['The first cup final at Wembley', 'Bolton Wanderers met West Ham in the first FA Cup final at Wembley, in 1923. There were no tickets, and perhaps 200,000 people got in, spilling all over the pitch. Mounted police pushed them back, among them George Scorey on a pale horse called Billie. The match began 45 minutes late, with fans standing along the touchlines. Bolton won 2–0.'],
      ['How they signed famous players', 'Sam Allardyce, once a Bolton defender, took over as manager in 1999. He used science and hard work, and talked great players into coming for a last contract: Youri Djorkaeff, who had won the World Cup with France, Fernando Hierro of Real Madrid, and Jay-Jay Okocha of Nigeria, said to be so good they named him twice. Bolton finished in the top eight four seasons running.'],
    ],
    fits: 'Bolton won the FA Cup three times in the 1920s, and again in 1958, when Nat Lofthouse scored both goals. They’ve never won the league. They left the Premier League in 2012, and money troubles took them down to the fourth tier by 2020, though they soon came back up to the third. Bury and Wigan are their nearest neighbours.',
    home: 'Toughsheet Community Stadium, Horwich', began: '1874, by a church', titles: 'None', at: [53.581, -2.536],
    remember: 'They were called Wanderers because they had no ground.',
  },
  burnley: {
    text: 'Burnley, called the Clarets, come from one of the smallest towns ever to have had the champions of England.',
    stories: [
      ['How they became champions', 'Burnley won the league in 1960, on the last day, without having been top once all season until then. The town had about 80,000 people. The team was built by the chairman, Bob Lord, a butcher, and the manager, Harry Potts, and was one of the first clubs to have its own training ground. Jimmy McIlroy, from Northern Ireland, was the star.'],
      ['The match that kept them in the league', 'Burnley were at the bottom of the whole league on the last day of the 1986–87 season, the first when the bottom club would drop out. They had to beat Orient, and hope that others lost. They won 2–1 in front of more than 15,000 people, and Lincoln went down instead.'],
    ],
    fits: 'Burnley helped to start the league in 1888, and had also been champions in 1921. They first reached the Premier League in 2009. Sean Dyche, their manager for nearly ten years, got them up twice and once into Europe. They have gone up and down since, the last time down in 2026. Blackburn are their great rivals.',
    know: ['King Charles is said to be a fan.'],
    home: 'Turf Moor, Burnley', began: '1882', titles: '2, the last in 1960', at: [53.789, -2.230],
    remember: 'They wear claret, copied from Aston Villa, so they’re the Clarets.',
  },
  everton: {
    text: 'Everton, called the Toffees, are the older of Liverpool’s two big clubs. They’ve played more seasons in the top tier than anyone.',
    stories: [
      ['How a quarrel led to Liverpool’s start', 'Everton played at Anfield from 1884, and were champions there in 1891. They fell out with John Houlding, a brewer who owned the ground, over the rent, and in 1892 most of the club left to build Goodison Park across the park. Houlding was left with an empty ground, and started a new club to play in it. He called it Liverpool.'],
      ['Dixie Dean’s 60 goals in a season', 'William Dean, whom everybody but himself called Dixie, was a striker from Birkenhead. With one game of the 1927–28 season left he had 57 league goals, and the record was 59. He scored three against Arsenal in the last match to reach 60. Nobody has come near it since. He died in 1980 at Goodison Park, watching Everton play Liverpool.'],
    ],
    fits: 'Everton were one of the 12 clubs that started the league in 1888. They’ve won it nine times, the last in 1987 under Howard Kendall, their best manager. The FA Cup of 1995 was their last trophy. After some narrow escapes from relegation, they left Goodison Park in 2025, after 133 years, for a new stadium by the river.',
    home: 'Hill Dickinson Stadium, Liverpool', began: '1878, by a church', titles: '9, the last in 1987', at: [53.425, -3.003],
    remember: 'The Toffees, from a sweet shop near the ground.',
  },
  liverpool: {
    text: 'Liverpool, called the Reds, are one of the two most successful clubs in England. They’ve been champions 20 times, and champions of Europe six.',
    stories: [
      ['The managers who made them great', 'Bill Shankly, from a Scottish mining village, took over Liverpool in 1959, when they were in the second tier. He gave the team its all-red strip and won three titles. When he retired in 1974, his quiet assistant Bob Paisley took over, and won even more: six titles and three European Cups in nine years. Liverpool ruled English football until 1990.'],
      ['How they came back to win in Istanbul', 'Liverpool were 3–0 down at half-time to Milan in the Champions League final of 2005, in Istanbul. Steven Gerrard, their captain, headed one in, and two more goals followed within six minutes. The match finished 3–3, and Jerzy Dudek, the goalkeeper, wobbled his legs on the line to put the Italians off in the shoot-out. Liverpool won it.'],
      ['The disaster at Hillsborough', 'Ninety-seven Liverpool fans died because of a crush at an FA Cup semi-final at Hillsborough, in Sheffield, in April 1989. The police blamed the fans, and a newspaper printed lies about them. The families fought for 27 years to have the truth told. In 2016 a jury found that the fans had been unlawfully killed, and had done nothing wrong.'],
    ],
    fits: 'Liverpool were started in 1892, when Everton left Anfield. After 1990 they went 30 years without the title, until Jürgen Klopp, a German manager, won it in 2020, and Arne Slot, from the Netherlands, won it in his first season, in 2025. That put them level with Manchester United, their great rivals, on 20.',
    know: ['Their song, You’ll Never Walk Alone, comes from the musical Carousel.'],
    home: 'Anfield, Liverpool', began: '1892', titles: '20, the last in 2025', at: [53.431, -2.961],
  },
  'manchester-city': {
    text: 'Manchester City, called the Blues or the Citizens, were a much-loved, unlucky club until 2008. They’ve since won the league eight times.',
    stories: [
      ['The last-minute goal that won the title', 'Manchester City had to beat Queens Park Rangers on the last day of the 2011–12 season to win their first title for 44 years. After 90 minutes they were losing 2–1, and Manchester United were about to be champions. Edin Džeko scored in the 92nd minute. In the 94th Sergio Agüero, from Argentina, got the winner. City took the title from United on goal difference.'],
      ['What they won under Pep Guardiola', 'Pep Guardiola, from Catalonia, came as manager in 2016 after winning everything with Barcelona. His City team got 100 points in 2017–18, the most ever. They won four titles running up to 2024, which nobody else in England has done. In 2023 they won the league, the FA Cup and the Champions League in one season.'],
    ],
    fits: 'Abu Dhabi’s ruling family bought City in 2008. Ten years before that they were in the third tier, and needed two goals in added time to win a play-off at Wembley. City had two earlier titles, in 1937 and 1968. The Premier League charged them in 2023 with breaking its money rules many times, which they denied. Manchester United are their great rivals.',
    home: 'Etihad Stadium, Manchester', began: '1880, by a church', titles: '10, the last in 2024', at: [53.483, -2.200],
  },
  'manchester-united': {
    text: 'Manchester United, called the Red Devils, are one of the most famous clubs in the world. They’ve been champions 20 times, level with Liverpool.',
    stories: [
      ['The Munich air crash', 'Matt Busby had built a team of young players at Manchester United, the Busby Babes, who won the league twice. In February 1958 their plane crashed in the snow on take-off at Munich. Twenty-three people died, eight of them players, among them Duncan Edwards, who was 21. Busby himself nearly died. Ten years later his new team, with George Best and Bobby Charlton, who had survived the crash, won the European Cup.'],
      ['What they won under Alex Ferguson', 'Alex Ferguson came from Scotland in 1986 and won nothing for more than three years. Then he won 13 league titles in 21 years, with young players from the club such as David Beckham, Ryan Giggs and Paul Scholes, and Eric Cantona from France. In 1999 United were losing the Champions League final to Bayern Munich after 90 minutes. Teddy Sheringham and Ole Gunnar Solskjær both scored in added time.'],
    ],
    fits: 'United began in 1878 as Newton Heath, a team of railway workers, and nearly went bankrupt in 1902 before taking the new name. Ferguson retired after the title of 2013, and they haven’t won it since, though a run of managers have won cups. The American Glazer family has owned most of the club since 2005. Manchester City and Liverpool are their great rivals.',
    home: 'Old Trafford, Stretford', began: '1878, as Newton Heath, by railway workers', titles: '20, the last in 2013', at: [53.463, -2.291],
    know: ['They were the first English club to win the European Cup, in 1968.'],
  },
  'oldham-athletic': {
    text: 'Oldham Athletic, called the Latics, come from a cotton town near Manchester. They were among the 22 clubs that began the Premier League in 1992.',
    stories: [
      ['How they reached the top tier', 'Joe Royle managed Oldham for 12 years from 1982. They played on a plastic pitch, high on the edge of the moors, and hardly ever lost there. In 1990 they reached the League Cup final and took Manchester United to a replay in an FA Cup semi-final, while still in the second tier. A year later they went up to the first, after 68 years away.'],
      ['How they stayed up in 1993', 'Oldham had to win their last three games of the first Premier League season to survive. They beat Aston Villa, who were second, then Liverpool, then Southampton by 4–3. They stayed up on goal difference, ahead of Crystal Palace. The next year they were not so lucky, and they have never been back.'],
    ],
    fits: 'Oldham had nearly been champions in 1915, when they finished a point behind Everton. After 1994 they sank slowly, and in 2022 became the first club that had been in the Premier League to drop out of the league altogether. They won their place back in 2025, in a play-off at Wembley.',
    home: 'Boundary Park, Oldham', began: '1895, as Pine Villa', titles: 'None', at: [53.555, -2.129],
  },
  'wigan-athletic': {
    text: 'Wigan Athletic, also called the Latics, are a small club from a rugby league town. They won the FA Cup in 2013, and were relegated the same week.',
    stories: [
      ['The week they won the cup and went down', 'Wigan Athletic met Manchester City, the champions of 2012, in the FA Cup final in May 2013. Ben Watson, who had only just come back from a broken leg, headed the winner in added time from a corner. Three days later Wigan lost at Arsenal and went down. No other club has won the cup and been relegated in the same season.'],
      ['The owner who took them to the top', 'Dave Whelan broke his leg playing for Blackburn in the FA Cup final of 1960. He started a market stall, and built it into a chain of sports shops. He bought Wigan in 1995, when they were in the fourth tier, and said that he would take them to the Premier League. People laughed. They got there in 2005, and Whelan led the team out at Wembley in 2013.'],
    ],
    fits: 'Wigan were voted into the league only in 1978, after trying more than 30 times. They had eight seasons in the Premier League, up to 2013, and also reached the League Cup final in 2006. Since then they’ve been in the second and third tiers, and nearly went out of business in 2020. They share their ground with Wigan Warriors, the rugby league team.',
    home: 'Brick Community Stadium, Wigan', began: '1932', titles: 'None', at: [53.548, -2.654],
  },
  barnsley: {
    text: 'Barnsley, called the Tykes, are a Yorkshire club who had one season in the Premier League, in 1997–98.',
    stories: [
      ['Their one season in the Premier League', 'Barnsley were promoted in 1997 for the first time in 110 years, under Danny Wilson, and their fans sang that it was just like watching Brazil. The Premier League was hard: they lost 6–0 to Chelsea and 7–0 at Manchester United. But they won at Liverpool, and knocked Manchester United out of the FA Cup. They were relegated in 19th place.'],
      ['How they won the FA Cup', 'Barnsley won the FA Cup in 1912, from the second tier. They drew 0–0 so often on the way that they were called Battling Barnsley, and the final against West Bromwich Albion had to be replayed in Sheffield. With two minutes of extra time left, Harry Tufnell ran from the halfway line and scored the only goal.'],
    ],
    fits: 'Barnsley have played more seasons in the second tier than any other club, though they’ve spent much of this century in the third. They were founded in 1887 by a clergyman, Tiverton Preedy, as Barnsley St Peter’s. The two Sheffield clubs, Leeds and Huddersfield are their bigger neighbours.',
    home: 'Oakwell, Barnsley', began: '1887, by a clergyman', titles: 'None', at: [53.552, -1.467],
    remember: 'Tyke is a word for a Yorkshireman.',
  },
  'bradford-city': {
    text: 'Bradford City, called the Bantams, are a Yorkshire club who had two seasons in the Premier League, from 1999 to 2001.',
    stories: [
      ['The fire of 1985', 'Bradford City were celebrating promotion on 11 May 1985 when a fire started under the old wooden main stand at Valley Parade. Rubbish had piled up beneath the seats for years. The whole stand was burning within a few minutes. Fifty-six people died, and more than 250 were hurt. Football grounds in Britain were made safer as a result, and the city still remembers it every year.'],
      ['How they reached a cup final from the fourth tier', 'Bradford City were in the fourth tier in 2012–13 when they knocked three Premier League teams, Wigan, Arsenal and Aston Villa, out of the League Cup. They were the first team from that level to reach a big final at Wembley. They lost it 5–0 to Swansea. Two years later they came from 2–0 down to win 4–2 at Chelsea in the FA Cup.'],
    ],
    fits: 'Bradford won the FA Cup in 1911, when the trophy itself was new and had been made in Bradford. In the Premier League they stayed up in 2000 by beating Liverpool on the last day. They then spent far too much on players, went down, and fell to the fourth tier by 2007. They went up to the third in 2025. Leeds and Huddersfield are their neighbours.',
    home: 'Valley Parade, Bradford', began: '1903', titles: 'None', at: [53.804, -1.759],
    remember: 'The Bantams: the claret and amber are like a bantam’s feathers.',
  },
  'huddersfield-town': {
    text: 'Huddersfield Town, called the Terriers, are a Yorkshire club who were the first to win three league titles in a row.',
    stories: [
      ['How they won three titles in a row', 'Herbert Chapman, a mining engineer from Yorkshire, took over Huddersfield in 1921. They won the league in 1924 and 1925. Arsenal then hired him away, and Huddersfield won a third in 1926 without him. Chapman went on to build an Arsenal team that also won three in a row, though he died in the middle of it. Only Liverpool, Manchester United and Manchester City have done it since.'],
      ['How they reached the Premier League', 'David Wagner, a German friend of Jürgen Klopp, managed Huddersfield in 2016–17. They finished fifth in the second tier, though they’d let in more goals than they’d scored, and won the play-offs without scoring a goal in open play: they got through on penalties twice. They stayed in the Premier League for two seasons.'],
    ],
    fits: 'The title of 1924 was the closest ever: Huddersfield and Cardiff were level on points, and it was decided by a tiny fraction of a goal. Huddersfield had left the top tier in 1972, and by 1975 were the first former champions to be playing in the fourth. Leeds are their nearest big rivals.',
    home: 'Accu Stadium, Huddersfield', began: '1908', titles: '3, the last in 1926', at: [53.654, -1.768],
    remember: 'The Terriers are Yorkshire terriers.',
  },
  'hull-city': {
    text: 'Hull City, called the Tigers for their amber and black stripes, came back to the Premier League in 2026.',
    stories: [
      ['How they first reached the top tier', 'Dean Windass was born in Hull, had been let go by the club as a boy, and had come back near the end of his career. In the play-off final of 2008, at Wembley, he was 39. He hit a volley from the edge of the area for the only goal, against Bristol City, and Hull were in the top tier for the first time in 104 years.'],
      ['The owner who wanted to change the name', 'Assem Allam, a businessman from Egypt who had lived in Hull for decades, saved the club from ruin in 2010. In 2013 he asked to change its name to Hull Tigers, to sell it better abroad. Fans marched against it under the slogan City till we die. The Football Association said no, twice.'],
    ],
    fits: 'Hull was long known as the biggest city in Europe never to have had a team in its country’s top tier. They have been up four times since 2008, and led Arsenal 2–0 in the FA Cup final of 2014 before losing 3–2. The city is as keen on rugby league, with two big clubs of its own. Their nearest big rivals are in Leeds and Sheffield.',
    home: 'MKM Stadium, Hull', began: '1904', titles: 'None', at: [53.746, -0.368],
    remember: 'The Tigers wear black and amber stripes.',
  },
  'leeds-united': {
    text: 'Leeds United, called the Whites, are a Yorkshire club who were among the best, and least liked, in Europe around 1970.',
    stories: [
      ['What they won under Don Revie', 'Don Revie took over in 1961, when Leeds were near the bottom of the second tier. He put them in all white like Real Madrid, and built a team round Billy Bremner, Jack Charlton and Norman Hunter that was as hard as it was good. They won the league in 1969 and 1974, and came second five times. When Revie left to manage England in 1974, Brian Clough, who had always criticised Leeds, took his place, and lasted 44 days.'],
      ['How they spent too much and fell', 'Leeds reached the last four of the Champions League in 2001 with a young team under David O’Leary. Peter Ridsdale, the chairman, had borrowed about £60 million on the hope that they’d be in it every year. They weren’t. The players had to be sold, and by 2007 Leeds were in the third tier. “Doing a Leeds” now means spending yourself to ruin.'],
    ],
    fits: 'Leeds won the last title before the Premier League began, in 1992, with Howard Wilkinson as manager and Eric Cantona as a substitute. After 16 years away they came back in 2020 under Marcelo Bielsa, an Argentinian whom the fans adored. They went down in 2023 and up again in 2025. Manchester United are their great rivals.',
    home: 'Elland Road, Leeds', began: '1919', titles: '3, the last in 1992', at: [53.778, -1.572],
  },
  'sheffield-united': {
    text: 'Sheffield United, called the Blades after the city’s steel, are one of the two big clubs in Sheffield. They were champions in 1898.',
    stories: [
      ['The first Premier League goal', 'Brian Deane of Sheffield United headed in the first goal of the Premier League, five minutes into its first afternoon, on 15 August 1992. It was against Manchester United, who lost 2–1 and went on to win the title. Dave Bassett, Sheffield United’s manager, used to hold a Christmas party in August, because his team always played better after Christmas.'],
      ['Bill Foulke, the enormous goalkeeper', 'Bill Foulke, Sheffield United’s goalkeeper from 1894, was over six feet tall and grew to more than 20 stone. He helped to win the title and two FA Cups. He’s said to have picked up forwards who annoyed him and dropped them in the mud, and to have chased a referee naked after the final of 1902. Crowds came just to see him.'],
    ],
    fits: 'United play at Bramall Lane, the oldest big ground still used for football, which opened for cricket in 1855. They won the FA Cup four times up to 1925 and no big trophy since. In 2019–20 Chris Wilder, a fan of the club, took them to ninth, but in 2023–24 they let in 104 goals, a Premier League record for 38 games. Sheffield Wednesday are their great rivals.',
    home: 'Bramall Lane, Sheffield', began: '1889', titles: '1, in 1898', at: [53.370, -1.471],
    remember: 'Sheffield makes knives, so they’re the Blades.',
  },
  'sheffield-wednesday': {
    text: 'Sheffield Wednesday, called the Owls, are the older of Sheffield’s two big clubs. They began as a cricket club that met on Wednesdays.',
    stories: [
      ['Why they’re called Wednesday', 'Sheffield’s craftsmen in the 1800s often had Wednesday afternoon off, and some of them formed a cricket club called the Wednesday. In 1867 they started a football team to keep fit in the winter. It soon mattered more than the cricket. They were champions four times, the last in 1930.'],
      ['The player who pushed a referee', 'Paolo Di Canio, a brilliant and hot-tempered Italian, was sent off against Arsenal in September 1998. He pushed the referee, Paul Alcock, who staggered backwards and fell over in slow motion. Di Canio was banned for 11 matches and never played for Wednesday again. He went to West Ham, and became a hero there.'],
      ['How they won the League Cup', 'Sheffield Wednesday were in the second tier when they beat Manchester United 1–0 in the League Cup final of 1991, with a goal by John Sheridan. Ron Atkinson, their manager, had been sacked by United. They went up the same season. In 1993 they reached the finals of both cups, and lost both to Arsenal.'],
    ],
    fits: 'Wednesday’s ground, Hillsborough, was the scene in 1989 of the crush that led to the deaths of 97 Liverpool fans. The club left the Premier League in 2000 and hasn’t been back. In 2025 its owner stopped paying the players on time, the club was docked points, and it was relegated to the third tier in 2026. Sheffield United are their great rivals.',
    home: 'Hillsborough, Sheffield', began: '1867, by a cricket club', titles: '4, the last in 1930', at: [53.411, -1.501],
    remember: 'The cricketers had Wednesday afternoons off. The Owls come from Owlerton, where their ground is.',
  },
  middlesbrough: {
    text: 'Middlesbrough, called Boro, are a club from Teesside, in the north-east. They won their only big trophy in 2004.',
    stories: [
      ['How they reached a European final', 'Steve McClaren managed Middlesbrough in the UEFA Cup of 2005–06. In the quarter-final against Basel, and again in the semi-final against Steaua Bucharest, they fell three goals behind and needed four. Both times they got them, and both times Massimo Maccarone, an Italian, scored the winner in the last minute. They lost the final 4–0 to Sevilla.'],
      ['Juninho, and the season of three lost points', 'Juninho, a small Brazilian playmaker, joined Middlesbrough in 1995, and children on Teesside took to wearing Brazil shirts. In 1996–97 the club called off a match because so many players were ill, and lost three points for it. They reached both cup finals, lost both, and went down by two points. Juninho wept on the pitch.'],
    ],
    fits: 'Steve Gibson, a local man, saved the club from closing in 1986, and still owns it. In 1905 Middlesbrough had been the first to pay £1,000 for a player, Alf Common. The League Cup of 2004, against Bolton, was their first big trophy in 128 years. They’ve spent only one season in the Premier League since 2009. Newcastle and Sunderland are their north-eastern rivals.',
    home: 'Riverside Stadium, Middlesbrough', began: '1876', titles: 'None', at: [54.578, -1.217],
  },
  'newcastle-united': {
    text: 'Newcastle United, called the Magpies for their black and white stripes, are the biggest club in the north-east.',
    stories: [
      ['How they nearly won the league', 'Kevin Keegan, a former England captain, took over Newcastle in 1992, near the bottom of the second tier. By January 1996 his attacking team led the Premier League by 12 points. Manchester United caught them. Near the end Keegan lost his temper on live television and said he’d love it if Newcastle beat them. They finished second, and that summer broke the world record to buy Alan Shearer.'],
      ['Alan Shearer, their record scorer', 'Alan Shearer grew up in Newcastle and stood on the terraces as a boy. He turned down Manchester United to join in 1996, for £15 million. In ten years he scored 206 goals for the club, passing the record of Jackie Milburn, and he still holds the Premier League record, with 260. He never won a trophy with them.'],
      ['Their first trophy at home for 70 years', 'Newcastle met Liverpool in the League Cup final of 2025. Dan Burn, a defender from nearby Blyth who had been let go by the club at 11, headed the first goal. Alexander Isak got the second, and they won 2–1. It was Newcastle’s first trophy at home since the FA Cup of 1955. Hundreds of thousands of people came out to see the cup.'],
    ],
    fits: 'Newcastle won three titles before the First World War and the last in 1927, and three FA Cups in the 1950s. For 14 years they were owned by Mike Ashley, who ran sports shops and whom the fans disliked. In 2021 Saudi Arabia’s state fund bought most of the club, and Eddie Howe became manager. Sunderland are their great rivals.',
    home: 'St James’ Park, Newcastle upon Tyne', began: '1892', titles: '4, the last in 1927', at: [54.976, -1.622],
    remember: 'The Magpies wear black and white.',
  },
  sunderland: {
    text: 'Sunderland, called the Black Cats, are a north-eastern club who have been champions six times, though not since 1936.',
    stories: [
      ['How they won the FA Cup', 'Sunderland, in the second tier, met Leeds, the best team in England, in the FA Cup final of 1973. Ian Porterfield scored. Then Jim Montgomery, Sunderland’s goalkeeper, made two saves within a second or so, pushing the second shot onto the bar. At the end Bob Stokoe, the manager, ran across the pitch in his raincoat and trilby to hug him. There’s a statue of that run at the ground.'],
      ['The television series about them', 'Sunderland went down from the Premier League in 2017, and from the second tier the next year. A television crew had come to film their return to the top, and filmed a disaster instead. The series, Sunderland ’Til I Die, made the club famous round the world. They got out of the third tier only at the fourth try, in 2022.'],
      ['How they got back to the Premier League', 'Sunderland met Sheffield United in the play-off final of 2025, for a place in the Premier League. With the score 1–1 in added time, Tommy Watson, who was 19 and came through at the club, hit the winner from 20 yards. It was his last game for them: he’d already been sold to Brighton.'],
    ],
    fits: 'Sunderland were called the Team of All the Talents in the 1890s, when they won three of their titles. Their home since 1997 is the Stadium of Light, built on the site of Wearmouth colliery and named after the miners’ lamps. Newcastle, 12 miles away, are their great rivals, and Middlesbrough are close by too.',
    home: 'Stadium of Light, Sunderland', began: '1879, by a schoolteacher', titles: '6, the last in 1936', at: [54.914, -1.388],
    remember: 'The Black Cats, after an old gun battery on the river.',
  },
};
