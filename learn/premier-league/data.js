// The Premier League learning page: what to say about each club in the quiz (quizzes/premier-league/data.js), by its id.
//
//   text      a short summary, in our own words
//   home      its ground and where that is
//   began     when it was founded
//   titles    League titles won, up to December 2026
//   at        latitude and longitude of its ground
//   know      a fact or two worth knowing
//   remember  a way to remember it, if there's a good one
//
// After a change: npm run check-learn

export const CLUBS = {
  arsenal: {
    text: 'The club that went through a whole league season without losing, in 2003–04, under Arsène Wenger. They won the title again in 2026, after waiting 22 years.',
    home: 'Emirates Stadium, Holloway', began: '1886, in Woolwich, by workers at an arms factory', titles: '14, the last in 2026', at: [51.555, -0.108],
    know: ['They’ve won the FA Cup 14 times, more than anyone.', 'Arsenal is the only Tube station in London named after a football club.'],
    remember: 'An arsenal is where weapons are made and kept, so they’re the Gunners, with a cannon on the badge.',
  },
  brentford: {
    text: 'A small club that rose from the fourth tier by using numbers to find good players cheaply. They reached the Premier League in 2021, their first season at the top since 1947.',
    home: 'Brentford Community Stadium, Brentford', began: '1889, by a rowing club', titles: 'None', at: [51.491, -0.289],
    know: ['Their old ground, Griffin Park, had a pub at every corner.'],
    remember: 'A mishearing of the shout “Buck up, B’s” is said to have made them the Bees.',
  },
  'charlton-athletic': {
    text: 'They’ve had three spells in the Premier League, the last from 2000 to 2007. Alan Curbishley was their manager for 15 years.',
    home: 'The Valley, Charlton', began: '1905', titles: 'None', at: [51.486, 0.036],
    know: ['They won the FA Cup in 1947, and the ball burst in the final for the second year running.', 'Fans formed their own political party to get the club back to its old ground, and won 14,838 votes.'],
    remember: '“Addicks” is probably from the haddock that a local fishmonger gave the team.',
  },
  chelsea: {
    text: 'Bought by the Russian Roman Abramovich in 2003, they won five league titles in 13 years, two of them under José Mourinho in his first spell.',
    home: 'Stamford Bridge, Fulham', began: '1905', titles: '6, the last in 2017', at: [51.482, -0.191],
    know: ['They’re the only London club to have won the Champions League, in 2012 and 2021.', 'The ground was built first, and offered to Fulham. When they said no, a new club was started to use it.'],
    remember: 'They play not in Chelsea but in Fulham.',
  },
  'crystal-palace': {
    text: 'They’d never won a big trophy until 2025, when they beat Manchester City in the FA Cup final. A year later they won the Conference League in Europe.',
    home: 'Selhurst Park, South Norwood', began: '1905', titles: 'None', at: [51.398, -0.086],
    know: ['They’re named after the giant glass hall of the Great Exhibition, which was moved to south London and burned down in 1936.', 'A real eagle called Kayla used to fly over the pitch before games.'],
  },
  fulham: {
    text: 'London’s oldest professional club, in a ground beside the Thames with a brick cottage in the corner. They reached a European final in 2010.',
    home: 'Craven Cottage, Fulham', began: '1879, by a church Sunday school', titles: 'None', at: [51.475, -0.222],
    know: ['A statue of Michael Jackson stood outside the ground for two years, because the owner, Mohamed Al-Fayed, was a friend of his.'],
    remember: 'The Cottagers, after Craven Cottage.',
  },
  'queens-park-rangers': {
    text: 'In the first season of the Premier League they were the best team in London, in fifth place. They last played in it in 2015.',
    home: 'Loftus Road, Shepherd’s Bush', began: '1882', titles: 'None', at: [51.509, -0.232],
    know: ['They’ve had more home grounds than any other league club.', 'In 1967 they won the League Cup while in the third tier.'],
  },
  'tottenham-hotspur': {
    text: 'The first English club to do the league and cup double in the 20th century, in 1961, and the first to win a European trophy, in 1963. They won another in 2025.',
    home: 'Tottenham Hotspur Stadium, Tottenham', began: '1882', titles: '2, the last in 1961', at: [51.604, -0.066],
    know: ['They won the FA Cup in 1901 without being in the Football League.', 'Their pitch slides away, with one for American football underneath.'],
    remember: 'They’re named after Harry Hotspur, the medieval knight, who’s said to have fought with spurs on. A cockerel wears them on the badge.',
  },
  'west-ham-united': {
    text: 'The club of Bobby Moore, Geoff Hurst and Martin Peters, who all won the World Cup with England in 1966. They won a European trophy in 2023.',
    home: 'London Stadium, Stratford', began: '1895, by workers at an ironworks', titles: 'None', at: [51.539, -0.017],
    know: ['They moved into the stadium of the 2012 Olympics in 2016.', 'Their song is I’m Forever Blowing Bubbles.'],
    remember: 'The Hammers and the Irons, from Thames Ironworks.',
  },
  wimbledon: {
    text: 'They climbed from outside the league to the top tier in nine years, and beat Liverpool in the FA Cup final of 1988. The players were known as the Crazy Gang.',
    home: 'Plough Lane, then shared grounds', began: '1889', titles: 'None', at: [51.431, -0.186],
    know: ['The club was moved to Milton Keynes in 2003 and became MK Dons. Fans had already started a new one, AFC Wimbledon, which is now in the league too.'],
    remember: 'The Wombles of Wimbledon Common gave them another nickname.',
  },
  'afc-bournemouth': {
    text: 'Nearly out of the league altogether in 2009, and in the Premier League six years later. Eddie Howe was the manager both times.',
    home: 'Dean Court, Bournemouth', began: '1899, as Boscombe', titles: 'None', at: [50.735, -1.838],
    know: ['It’s one of the smallest grounds the Premier League has had, with room for about 11,000.', 'In 2022 they lost 9–0 at Liverpool.'],
    remember: 'The Cherries, perhaps from the cherry orchards near the ground.',
  },
  'brighton-hove-albion': {
    text: 'They sold their ground in 1997 with nowhere to go, and nearly dropped out of the league. Twenty years later they were in the Premier League, and they’ve played in Europe since.',
    home: 'Falmer Stadium, Falmer', began: '1901', titles: 'None', at: [50.862, -0.084],
    know: ['In 1983 they nearly won the FA Cup in the last minute, but Gordon Smith’s shot was saved. “And Smith must score” were the words on the radio.'],
    remember: 'The Seagulls, for the seaside, and as an answer to the shout of “Eagles” from Crystal Palace.',
  },
  'cardiff-city': {
    text: 'The only club from outside England to win the FA Cup, in 1927. They’ve had two single seasons in the Premier League.',
    home: 'Cardiff City Stadium, Cardiff', began: '1899, as Riverside', titles: 'None', at: [51.473, -3.203],
    know: ['The owner, Vincent Tan, changed their blue shirts to red in 2012. It took three seasons of protest to change them back.'],
    remember: 'The Bluebirds: the blue shirts came first.',
  },
  portsmouth: {
    text: 'Champions twice in a row just after the war. They won the FA Cup in 2008, then ran out of money and were in the fourth tier five years later.',
    home: 'Fratton Park, Portsmouth', began: '1898', titles: '2, the last in 1950', at: [50.796, -1.064],
    know: ['They held the FA Cup for seven years, because of the war.', 'Fans owned the club from 2013 to 2017.'],
    remember: 'The Navy’s port, with a naval nickname, Pompey.',
  },
  reading: {
    text: 'In 2005–06 they won promotion with 106 points, still the record for any league season. They’ve had three seasons in the Premier League.',
    home: 'Madejski Stadium, Reading', began: '1871', titles: 'None', at: [51.422, -0.983],
    know: ['They’re one of the oldest clubs in the league.', 'In 2007 they lost 7–4 to Portsmouth, the most goals in any Premier League game.'],
    remember: 'They used to be the Biscuitmen, after the Huntley and Palmers factory, and became the Royals for Royal Berkshire.',
  },
  southampton: {
    text: 'They beat Manchester United in the FA Cup final of 1976 from the second tier. They’re known for bringing on young players, Gareth Bale and Alan Shearer among them.',
    home: 'St Mary’s Stadium, Southampton', began: '1885, by a church', titles: 'None', at: [50.906, -1.391],
    know: ['Matt Le Tissier took 48 penalties for them and scored 47.', 'Sadio Mané scored three goals in under three minutes for them in 2015.'],
    remember: 'The Saints, because they began at St Mary’s church.',
  },
  'swansea-city': {
    text: 'They nearly fell out of the league in 2003, and were the first Welsh team in the Premier League in 2011. They stayed for seven seasons.',
    home: 'Swansea.com Stadium, Swansea', began: '1912, as Swansea Town', titles: 'None', at: [51.642, -3.935],
    know: ['They won the League Cup in 2013, beating Bradford City 5–0.', 'From 1978 to 1981 they rose from the fourth tier to the first.'],
    remember: 'Swans for Swansea.',
  },
  'swindon-town': {
    text: 'One season in the Premier League, 1993–94, and it’s one of the worst on record: they let in 100 goals.',
    home: 'County Ground, Swindon', began: '1879', titles: 'None', at: [51.565, -1.771],
    know: ['They won the League Cup in 1969 from the third tier, beating Arsenal.', 'They were promoted in 1990, but kept down for paying players in secret.'],
    remember: 'The only league club with none of the letters of the word “mackerel” in its name.',
  },
  'ipswich-town': {
    text: 'Alf Ramsey made them champions in 1962, in their first ever season in the top tier. Bobby Robson won the FA Cup and a European trophy with them.',
    home: 'Portman Road, Ipswich', began: '1878', titles: '1, in 1962', at: [52.055, 1.145],
    know: ['Ramsey and Robson both went on to manage England.', 'They’ve gone up to the Premier League twice in the 2020s.'],
    remember: 'Tractor Boys, for the farms of Suffolk.',
  },
  'luton-town': {
    text: 'They fell out of the league in 2009, and nine years after coming back they were in the Premier League, for one season, in 2023–24.',
    home: 'Kenilworth Road, Luton', began: '1885', titles: 'None', at: [51.884, -0.432],
    know: ['Visiting fans get into Kenilworth Road through a passage under people’s houses.', 'They won the League Cup in 1988.'],
    remember: 'Luton made straw hats, so they’re the Hatters.',
  },
  'norwich-city': {
    text: 'They came third in the first season of the Premier League, and beat Bayern Munich in Germany the next year. Since then they’ve gone up and down again and again.',
    home: 'Carrow Road, Norwich', began: '1902', titles: 'None', at: [52.622, 1.309],
    know: ['The cook Delia Smith owned most of the club for years.', 'Their song, On the Ball, City, is thought to be the oldest football song still sung.'],
    remember: 'Weavers from Flanders brought canaries to Norwich, so the club wear yellow.',
  },
  watford: {
    text: 'Elton John bought them in 1976, and with Graham Taylor as manager they rose from the fourth tier to second place in the first.',
    home: 'Vicarage Road, Watford', began: '1881', titles: 'None', at: [51.650, -0.402],
    know: ['They’ve lost two FA Cup finals, the second 6–0 to Manchester City in 2019.', 'Troy Deeney scored 20 seconds after his goalkeeper had saved a penalty, to win a play-off in 2013.'],
    remember: 'The Hornets are yellow and black.',
  },
  'aston-villa': {
    text: 'One of the 12 clubs that started the league in 1888, and European champions in 1982. They won the Europa League in 2026, their first trophy for 30 years.',
    home: 'Villa Park, Birmingham', began: '1874, by a church cricket team', titles: '7, the last in 1981', at: [52.509, -1.885],
    know: ['Their chairman William McGregor thought of the Football League.', 'Prince William is a fan.'],
    remember: 'They beat Bayern Munich in the final of 1982.',
  },
  'birmingham-city': {
    text: 'They were the first English club to play in a European cup final, in 1960. They won the League Cup in 2011, and were relegated the same season.',
    home: 'St Andrew’s, Birmingham', began: '1875, as Small Heath', titles: 'None', at: [52.476, -1.868],
    know: ['Trevor Francis scored four goals for them in one game at 16.', 'The people of Birmingham knew them as Small Heath until 1905.'],
  },
  'coventry-city': {
    text: 'In the top tier for 34 years until 2001, they fell as far as the fourth. In 2026 they came back up as champions of the second.',
    home: 'Coventry Building Society Arena, Coventry', began: '1883, by workers at Singer’s bicycle factory', titles: 'None', at: [52.448, -1.496],
    know: ['They beat Tottenham 3–2 in the FA Cup final of 1987.', 'They’ve had more than one home while they couldn’t use their ground, in Northampton and in Birmingham.'],
    remember: 'The Sky Blues play in sky blue.',
  },
  'derby-county': {
    text: 'Brian Clough brought them up and made them champions in 1972. Their Premier League season of 2007–08 is the worst ever: they won one game and got 11 points.',
    home: 'Pride Park, Derby', began: '1884, by a cricket club', titles: '2, the last in 1975', at: [52.915, -1.447],
    know: ['They were one of the 12 clubs that started the league.'],
    remember: 'The Derby Ram is an old song about an enormous sheep.',
  },
  'leicester-city': {
    text: 'Champions in 2016, when the odds against it had been 5,000 to 1. Claudio Ranieri was the manager, and Jamie Vardy the star.',
    home: 'King Power Stadium, Leicester', began: '1884, as Leicester Fosse', titles: '1, in 2016', at: [52.620, -1.142],
    know: ['They lost four FA Cup finals before they won one, in 2021.', 'Vardy had been playing outside the league four years before the title.', 'The owner died when his helicopter crashed outside the ground in 2018.'],
    remember: 'The Foxes: Leicestershire is fox-hunting country.',
  },
  'nottingham-forest': {
    text: 'Brian Clough took them from the second tier to champions of England, and then of Europe, twice running. No other club has won the European Cup more often than its own league.',
    home: 'City Ground, West Bridgford', began: '1865', titles: '1, in 1978', at: [52.940, -1.133],
    know: ['They were the first to pay £1 million for a player, Trevor Francis, who scored the winner in the European final of 1979.', 'They gave Arsenal their first red shirts.'],
    remember: 'Robin Hood’s forest is Sherwood.',
  },
  'stoke-city': {
    text: 'Stanley Matthews played for them until he was 50. They won the League Cup in 1972, their only big trophy, and had ten seasons in the Premier League from 2008.',
    home: 'bet365 Stadium, Stoke-on-Trent', began: '1863', titles: 'None', at: [52.988, -2.175],
    know: ['Rory Delap’s long throws brought them so many goals that other teams didn’t know what to do.', 'They may be the oldest professional club in the world after Notts County.'],
    remember: 'Stoke is the city of potteries, so they’re the Potters.',
  },
  'west-bromwich-albion': {
    text: 'One of the 12 clubs that started the league. In 2005 they were bottom at Christmas and stayed up on the last day, the first team ever to do that.',
    home: 'The Hawthorns, West Bromwich', began: '1878, by factory workers', titles: '1, in 1920', at: [52.509, -1.964],
    know: ['They’ve won the FA Cup five times, the last in 1968.', 'The Hawthorns is the highest ground in the league, at 168 metres above the sea.'],
  },
  'wolverhampton-wanderers': {
    text: 'The team of the 1950s, who beat great teams from Europe under new floodlights and called themselves champions of the world. That helped to start the European Cup.',
    home: 'Molineux, Wolverhampton', began: '1877, by a school', titles: '3, the last in 1959', at: [52.590, -2.130],
    know: ['They were the first club to have won all four tiers of the league.'],
    remember: 'Old gold and black, with a wolf’s head.',
  },
  'blackburn-rovers': {
    text: 'Champions in 1995, with the money of Jack Walker, a local steel millionaire, and the goals of Alan Shearer. They’re one of only seven clubs to have won the Premier League.',
    home: 'Ewood Park, Blackburn', began: '1875', titles: '3, the last in 1995', at: [53.729, -2.489],
    know: ['They won the FA Cup three years running in the 1880s.', 'In 1995 they lost on the last day, and won the title anyway.'],
  },
  blackpool: {
    text: 'The club of Stanley Matthews, who won the FA Cup with them in 1953, when he was 38. They had one season in the Premier League, 2010–11.',
    home: 'Bloomfield Road, Blackpool', began: '1887', titles: 'None', at: [53.805, -3.048],
    know: ['The final of 1953 is called the Matthews Final, though Stan Mortensen scored three goals in it.', 'They were relegated in 2011 though they’d scored 55 goals.'],
    remember: 'Seasiders in tangerine.',
  },
  'bolton-wanderers': {
    text: 'Nat Lofthouse scored both goals when they won the FA Cup in 1958. Under Sam Allardyce, stars such as Jay-Jay Okocha came to play for them near the end of their careers.',
    home: 'Toughsheet Community Stadium, Horwich', began: '1874, by a church', titles: 'None', at: [53.581, -2.536],
    know: ['They won the first FA Cup final played at Wembley, in 1923, when a policeman on a white horse cleared the crowd off the pitch.'],
    remember: 'They were called Wanderers because they had no ground.',
  },
  burnley: {
    text: 'One of the smallest towns to have had a champion team. They won the title in 1960, and have gone up to and down from the Premier League again and again.',
    home: 'Turf Moor, Burnley', began: '1882', titles: '2, the last in 1960', at: [53.789, -2.230],
    know: ['In 1987 they had to win their last game to stay in the league, and did.', 'King Charles is said to be a fan.'],
    remember: 'They wear claret, copied from Aston Villa, so they’re the Clarets.',
  },
  everton: {
    text: 'More seasons in the top tier than any other club. They moved in 2025 from Goodison Park, their home for 133 years, to a new ground on the docks.',
    home: 'Hill Dickinson Stadium, Liverpool', began: '1878, by a church', titles: '9, the last in 1987', at: [53.425, -3.003],
    know: ['They played at Anfield until 1892, when they fell out with its owner. He started Liverpool to fill it.', 'Dixie Dean scored 60 league goals in 1927–28, still the record.'],
    remember: 'The Toffees, from a sweet shop near the ground.',
  },
  liverpool: {
    text: 'Six European Cups, more than any other English club, and 20 league titles, level with Manchester United. Bill Shankly built the club up, and Bob Paisley won the most.',
    home: 'Anfield, Liverpool', began: '1892', titles: '20, the last in 2025', at: [53.431, -2.961],
    know: ['In 2005 they were 3–0 down to Milan at half-time in the Champions League final, and won.', 'Ninety-seven fans died because of the crush at Hillsborough in 1989.', 'Their song, You’ll Never Walk Alone, comes from the musical Carousel.'],
  },
  'manchester-city': {
    text: 'Rich since 2008, when they were bought from Abu Dhabi. Under Pep Guardiola they won four titles in a row, and everything in 2023.',
    home: 'Etihad Stadium, Manchester', began: '1880, by a church', titles: '10, the last in 2024', at: [53.483, -2.200],
    know: ['They won the title of 2012 with a goal by Sergio Agüero in the 94th minute of the last game.', 'In 1998 they were in the third tier.', 'In 2017–18 they got 100 points, a record.'],
  },
  'manchester-united': {
    text: 'Alex Ferguson won 13 of the first 21 Premier League titles with them. Matt Busby had rebuilt the team after eight players died in a plane crash in Munich in 1958.',
    home: 'Old Trafford, Stretford', began: '1878, as Newton Heath, by railway workers', titles: '20, the last in 2013', at: [53.463, -2.291],
    know: ['In 1999 they won the Champions League with two goals in added time.', 'They were the first English club to win the European Cup, in 1968.'],
  },
  'oldham-athletic': {
    text: 'Among the clubs that started the Premier League in 1992. They went down in 1994 and kept falling, to become the first of its clubs to drop out of the league altogether.',
    home: 'Boundary Park, Oldham', began: '1895, as Pine Villa', titles: 'None', at: [53.555, -2.129],
    know: ['They came within a point of the title in 1915.', 'They came back into the league in 2025.'],
  },
  'wigan-athletic': {
    text: 'They joined the league only in 1978. In 2013 they beat Manchester City in the FA Cup final, and were relegated three days later.',
    home: 'Brick Community Stadium, Wigan', began: '1932', titles: 'None', at: [53.548, -2.654],
    know: ['They’re the only club to win the FA Cup and go down in the same season.', 'They share their ground with the town’s rugby league team, who are better known.'],
  },
  barnsley: {
    text: 'One season in the Premier League, 1997–98. No club has played more seasons in the second tier.',
    home: 'Oakwell, Barnsley', began: '1887, by a clergyman', titles: 'None', at: [53.552, -1.467],
    know: ['They won the FA Cup in 1912.', 'Fans sang “It’s just like watching Brazil”.'],
    remember: 'Tyke is a word for a Yorkshireman.',
  },
  'bradford-city': {
    text: 'Two seasons in the Premier League, saved on the last day of the first. In 2013 they reached the League Cup final from the fourth tier.',
    home: 'Valley Parade, Bradford', began: '1903', titles: 'None', at: [53.804, -1.759],
    know: ['They won the FA Cup in 1911, with a new trophy made in Bradford.', 'Fifty-six people died in a fire in the main stand in 1985.'],
    remember: 'The Bantams: the claret and amber are like a bantam’s feathers.',
  },
  'huddersfield-town': {
    text: 'The first club to win three league titles in a row, in the 1920s. They had two seasons in the Premier League, from 2017.',
    home: 'Accu Stadium, Huddersfield', began: '1908', titles: '3, the last in 1926', at: [53.654, -1.768],
    know: ['Herbert Chapman won two of the three, then left to do the same at Arsenal.', 'They came up in 2017 without scoring more goals than they let in, which had never been done.'],
    remember: 'The Terriers are Yorkshire terriers.',
  },
  'hull-city': {
    text: 'They reached the top tier for the first time in 2008, and the FA Cup final in 2014. They came back to the Premier League in 2026.',
    home: 'MKM Stadium, Hull', began: '1904', titles: 'None', at: [53.746, -0.368],
    know: ['Dean Windass, who came from Hull, scored the goal that took them up in 2008, aged 39.', 'The owner wanted to rename them Hull Tigers, and the FA said no.'],
    remember: 'The Tigers wear black and amber stripes.',
  },
  'leeds-united': {
    text: 'Don Revie made them one of the best and most feared teams in Europe. They won the last title before the Premier League began, in 1992.',
    home: 'Elland Road, Leeds', began: '1919', titles: '3, the last in 1992', at: [53.778, -1.572],
    know: ['Revie changed their shirts to all white, like Real Madrid’s.', 'They reached the last four of the Champions League in 2001, then ran out of money and fell to the third tier.', 'Brian Clough lasted 44 days as manager in 1974.'],
  },
  'sheffield-united': {
    text: 'They scored the first goal of the Premier League, by Brian Deane, in 1992. They were champions once, in 1898.',
    home: 'Bramall Lane, Sheffield', began: '1889', titles: '1, in 1898', at: [53.370, -1.471],
    know: ['Bramall Lane is the oldest big ground still used for football: it opened in 1855.', 'In 2023–24 they let in 104 goals, a Premier League record for 38 games.'],
    remember: 'Sheffield makes knives, so they’re the Blades.',
  },
  'sheffield-wednesday': {
    text: 'Eight seasons in the Premier League, up to 2000, with players such as Chris Waddle and Paolo Di Canio, who once pushed over a referee.',
    home: 'Hillsborough, Sheffield', began: '1867, by a cricket club', titles: '4, the last in 1930', at: [53.411, -1.501],
    know: ['They won the League Cup in 1991 from the second tier.'],
    remember: 'The cricketers had Wednesday afternoons off. The Owls come from Owlerton, where their ground is.',
  },
  middlesbrough: {
    text: 'They won their first big trophy in 2004, the League Cup, and reached a European final two years later by coming back from three goals down, twice.',
    home: 'Riverside Stadium, Middlesbrough', began: '1876', titles: 'None', at: [54.578, -1.217],
    know: ['In 1996–97 they lost both cup finals and were relegated, after having three points taken away for missing a game.', 'Alf Common became the first £1,000 player when they bought him in 1905.'],
  },
  'newcastle-united': {
    text: 'Kevin Keegan’s team nearly won the title in 1996, after leading by 12 points. They won the League Cup in 2025, their first trophy at home for 70 years.',
    home: 'St James’ Park, Newcastle upon Tyne', began: '1892', titles: '4, the last in 1927', at: [54.976, -1.622],
    know: ['Alan Shearer scored 206 goals for them, and 260 in the Premier League, a record.', 'Saudi Arabia’s state fund bought most of the club in 2021.'],
    remember: 'The Magpies wear black and white.',
  },
  sunderland: {
    text: 'Six titles, five of them before the First World War. After two relegations running they were in the third tier for four years, and came back to the Premier League in 2025.',
    home: 'Stadium of Light, Sunderland', began: '1879, by a schoolteacher', titles: '6, the last in 1936', at: [54.914, -1.388],
    know: ['They won the FA Cup from the second tier in 1973, beating Leeds.', 'Bob Murray named the ground for the miners’ lamps: it stands on an old pit.'],
    remember: 'The Black Cats, after an old gun battery on the river.',
  },
};
