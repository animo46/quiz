// The NFL learning page: what to say about each team in the quiz (quizzes/nfl/data.js), by its id.
//
//   text      a short summary, in our own words
//   home      its ground and where that is
//   began     when it was founded
//   titles    Super Bowls won, up to December 2026
//   at        latitude and longitude of its ground
//   know      a fact or two worth knowing
//   remember  a way to remember it, if there's a good one
//
// After a change: npm run check-learn

export const NFL_TEAMS = {
  'buffalo-bills': {
    text: 'The only team to reach four Super Bowls in a row, from the 1990 season to 1993. They lost all four. Fans jump through folding tables in the car park, whatever the weather.',
    home: 'Highmark Stadium, Orchard Park, New York', began: '1959', titles: 'None: four finals lost', at: [42.77, -78.79],
    know: ['The name is a pun on Buffalo Bill, the Wild West showman, who had nothing to do with the city.', 'O. J. Simpson ran for 2,003 yards for them in 1973, the first player to pass 2,000 in a season.'],
    remember: 'Buffalo Bill gives you both halves of the name.',
  },
  'miami-dolphins': {
    text: 'In 1972 they won every game, including the Super Bowl, which no other team has done since. Dan Marino broke the passing records for them in the 1980s, but never won a title.',
    home: 'Hard Rock Stadium, Miami Gardens, Florida', began: '1965', titles: '2, the last in January 1974', at: [25.96, -80.24],
    know: ['The players of 1972 are said to open champagne each year when the last unbeaten team loses.', 'Their coach, Don Shula, won more games than any other in the NFL.'],
  },
  'new-england-patriots': {
    text: 'The team of the 2000s and 2010s. Tom Brady, picked 199th in the draft, and coach Bill Belichick won six Super Bowls together.',
    home: 'Gillette Stadium, Foxborough, Massachusetts', began: '1959, as the Boston Patriots', titles: '6, the last in February 2019', at: [42.09, -71.26],
    know: ['They came back from 28–3 down to beat Atlanta in the Super Bowl of 2017.', 'Brady was banned for four games over footballs that were too soft, in the affair called Deflategate.'],
    remember: 'Patriots, because the American Revolution began near Boston.',
  },
  'new-york-jets': {
    text: 'Joe Namath guaranteed they’d win the Super Bowl of 1969, against a Baltimore team that everyone expected to walk it. They won, and haven’t been back.',
    home: 'MetLife Stadium, East Rutherford, New Jersey', began: '1959, as the Titans of New York', titles: '1, in January 1969', at: [40.81, -74.07],
    know: ['They share a stadium with the Giants, and it isn’t in New York but in New Jersey.', 'They were named the Jets when they moved near LaGuardia airport, in the jet age.'],
    remember: 'Jets rhymes with Mets, who shared their old ground.',
  },
  'baltimore-ravens': {
    text: 'The old Cleveland Browns, moved to Baltimore in 1996 under a new name. They won their first Super Bowl five years later with one of the best defences ever.',
    home: 'M and T Bank Stadium, Baltimore, Maryland', began: '1996', titles: '2, the last in February 2013', at: [39.28, -76.62],
    know: ['They’re named after The Raven, by Edgar Allan Poe, who died in Baltimore. Their mascots were called Edgar, Allan and Poe.', 'In the Super Bowl of 2013 the lights went out for 34 minutes.'],
    remember: 'Poe’s poem: Poe died in Baltimore, so it’s the Ravens.',
  },
  'cincinnati-bengals': {
    text: 'Founded by Paul Brown, the great coach who had been sacked by Cleveland. They’ve been to three Super Bowls and lost them all.',
    home: 'Paycor Stadium, Cincinnati, Ohio', began: '1967', titles: 'None: three finals lost', at: [39.10, -84.52],
    know: ['They wear tiger stripes on their helmets.', 'Fans chant “Who dey think gonna beat dem Bengals?”'],
  },
  'cleveland-browns': {
    text: 'The best team in America just after the war, but one of four never to have played in a Super Bowl. The owner moved the team to Baltimore in 1996, and Cleveland got a new one, with the old name, in 1999.',
    home: 'Huntington Bank Field, Cleveland, Ohio', began: '1944', titles: 'None: never in the final', at: [41.51, -81.70],
    know: ['They’re named after their first coach, Paul Brown.', 'They have no badge on their helmets, which are plain orange.', 'In 2017 they lost all 16 games.'],
    remember: 'Brown is a person here, which is why the helmets are orange.',
  },
  'pittsburgh-steelers': {
    text: 'Four Super Bowls in six years in the 1970s, with a defence called the Steel Curtain. They’ve had only four head coaches since 1969.',
    home: 'Acrisure Stadium, Pittsburgh, Pennsylvania', began: '1933, as the Pirates', titles: '6, the last in February 2009', at: [40.45, -80.02],
    know: ['Their badge comes from the American steel industry’s, and is on only one side of the helmet.', 'Fans wave yellow Terrible Towels.'],
    remember: 'Pittsburgh made America’s steel.',
  },
  'houston-texans': {
    text: 'The newest team in the league, brought in after Houston lost the Oilers to Tennessee. They’ve won their division many times, but have never got past the second weekend of the play-offs.',
    home: 'Reliant Stadium, Houston, Texas', began: '1999, first season 2002', titles: 'None: never in the final', at: [29.68, -95.41],
    know: ['They won the first game they ever played, against Dallas.'],
  },
  'indianapolis-colts': {
    text: 'Peyton Manning’s team, who won the Super Bowl in the rain in 2007. They’d been the Baltimore Colts until one night in 1984, when the owner had everything loaded on lorries and driven away.',
    home: 'Lucas Oil Stadium, Indianapolis, Indiana', began: '1953, in Baltimore', titles: '2, the last in February 2007', at: [39.76, -86.16],
    know: ['They moved overnight because Maryland was passing a law to seize the team.', 'Johnny Unitas led them to win the 1958 final, often called the greatest game ever played.'],
    remember: 'The horseshoe on the helmet is for a colt.',
  },
  'jacksonville-jaguars': {
    text: 'A small city’s team, which got to the last four in only its second season. They’ve played a game in London nearly every year since 2013.',
    home: 'EverBank Stadium, Jacksonville, Florida', began: '1993, first season 1995', titles: 'None: never in the final', at: [30.32, -81.64],
    know: ['The owner, Shahid Khan, also owns Fulham.', 'Fans can watch from swimming pools inside the stadium.'],
    remember: 'London’s team, with a British car’s name.',
  },
  'tennessee-titans': {
    text: 'They were the Houston Oilers until 1997. In the Super Bowl of 2000 they were stopped one yard short of the line on the last play.',
    home: 'Nissan Stadium, Nashville, Tennessee', began: '1959, as the Houston Oilers', titles: 'None: one final lost', at: [36.17, -86.77],
    know: ['They won the first two championships of the AFL, the rival league that later joined the NFL.', 'Nashville is called the Athens of the South, and has a full-size Parthenon, so its team are Titans.'],
    remember: 'Titans are Greek, and Nashville has a Parthenon.',
  },
  'denver-broncos': {
    text: 'John Elway lost three Super Bowls for them, then won his last two. They won again in Peyton Manning’s last game, in 2016.',
    home: 'Empower Field at Mile High, Denver, Colorado', began: '1959', titles: '3, the last in February 2016', at: [39.74, -105.02],
    know: ['The ground is a mile above sea level, where the ball flies further and visitors get out of breath.'],
    remember: 'Broncos for the Wild West.',
  },
  'kansas-city-chiefs': {
    text: 'The team of the 2020s, with Patrick Mahomes throwing and coach Andy Reid. They won three Super Bowls in five seasons, and lost the final after that.',
    home: 'Arrowhead Stadium, Kansas City, Missouri', began: '1959, as the Dallas Texans', titles: '4, the last in February 2024', at: [39.05, -94.48],
    know: ['Arrowhead holds the record for the loudest stadium crowd, at 142.2 decibels.', 'Their Travis Kelce met Taylor Swift after she played there.'],
    remember: 'The city is in Missouri, not Kansas.',
  },
  'las-vegas-raiders': {
    text: 'Silver, black and proud of being the bad boys. They’ve moved three times: from Oakland to Los Angeles, back again, and to Las Vegas in 2020.',
    home: 'Allegiant Stadium, Paradise, Nevada', began: '1960, in Oakland', titles: '3, the last in January 1984', at: [36.09, -115.18],
    know: ['The owner Al Davis’s motto was “Just win, baby”.', 'The computer games are named after their coach John Madden, who won a Super Bowl with them.'],
  },
  'los-angeles-chargers': {
    text: 'They began in Los Angeles, spent 56 years in San Diego, and came back in 2017. They’ve been to one Super Bowl, and lost it heavily to San Francisco.',
    home: 'SoFi Stadium, Inglewood, California', began: '1959', titles: 'None: one final lost', at: [33.95, -118.34],
    know: ['They wear a lightning bolt.', 'They share a stadium with the Rams.'],
    remember: 'Chargers and a lightning bolt: electricity.',
  },
  'dallas-cowboys': {
    text: 'They call themselves America’s Team, and are the most valuable team in any sport. They won three Super Bowls in four years in the 1990s, and haven’t reached another since.',
    home: 'AT and T Stadium, Arlington, Texas', began: '1960', titles: '5, the last in January 1996', at: [32.75, -97.09],
    know: ['They’ve played at home every Thanksgiving Day but two since 1966.', 'Their stadium has a video screen about 50 metres long.'],
    remember: 'One star, like Texas, the Lone Star State.',
  },
  'new-york-giants': {
    text: 'Four Super Bowls, two of them won against Tom Brady’s Patriots. In the first of those, in 2008, New England had won all 18 games until then.',
    home: 'MetLife Stadium, East Rutherford, New Jersey', began: '1925', titles: '4, the last in February 2012', at: [40.81, -74.08],
    know: ['In 2008 David Tyree caught the ball against his helmet to keep the winning move alive.', 'They took their name from the baseball Giants, who later went to San Francisco.'],
  },
  'philadelphia-eagles': {
    text: 'They waited until 2018 for their first Super Bowl, won by a stand-in quarterback, Nick Foles, who caught a touchdown himself. They won again in 2025.',
    home: 'Lincoln Financial Field, Philadelphia, Pennsylvania', began: '1933', titles: '2, the last in February 2025', at: [39.90, -75.17],
    know: ['They’re named after the blue eagle, the sign of Roosevelt’s New Deal.', 'Their old ground had its own court, for unruly fans.'],
    remember: 'An eagle for the city where independence was declared.',
  },
  'washington-commanders': {
    text: 'Three Super Bowl wins between 1983 and 1992, each with a different quarterback. They dropped their old name, the Redskins, in 2020, and were just the Washington Football Team for two seasons.',
    home: 'Northwest Stadium, Landover, Maryland', began: '1932, as the Boston Braves', titles: '3, the last in January 1992', at: [38.91, -76.86],
    know: ['Doug Williams became the first black quarterback to win a Super Bowl with them, in 1988.'],
    remember: 'The president is commander-in-chief, and lives in Washington.',
  },
  'chicago-bears': {
    text: 'One of the two teams left from the league’s first year. Their side of 1985, with its fierce defence, is often called the best ever, and made a rap record before they’d won.',
    home: 'Soldier Field, Chicago, Illinois', began: '1920, as the Decatur Staleys', titles: '1, in January 1986', at: [41.86, -87.62],
    know: ['George Halas played for, coached and owned them, and helped to found the league.', 'A 24-stone defender called the Refrigerator scored in the final.'],
    remember: 'Bears are bigger than cubs: the baseball Cubs were there first.',
  },
  'detroit-lions': {
    text: 'Three titles in the 1950s, then more than 60 years with only one play-off win. They’ve never been to a Super Bowl.',
    home: 'Ford Field, Detroit, Michigan', began: '1928, as the Portsmouth Spartans', titles: 'None: never in the final', at: [42.34, -83.05],
    know: ['They’ve played at home on Thanksgiving Day since 1934.', 'In 2008 they lost all 16 games.', 'Barry Sanders, one of the best runners ever, retired at 30, near the record.'],
    remember: 'Detroit has Lions and Tigers.',
  },
  'green-bay-packers': {
    text: 'From a city of about 107,000, by far the smallest in the league, and owned by its fans. They’ve won 13 championships, more than anyone, and the first two Super Bowls.',
    home: 'Lambeau Field, Green Bay, Wisconsin', began: '1919', titles: '4, the last in February 2011', at: [44.50, -88.06],
    know: ['The Super Bowl trophy is named after their coach Vince Lombardi.', 'Fans wear foam cheeses on their heads.', 'The Packers were named after a meat-packing company that paid for the first shirts.'],
  },
  'minnesota-vikings': {
    text: 'Four Super Bowls in eight seasons, and all four lost. Their defence of those years was called the Purple People Eaters.',
    home: 'U.S. Bank Stadium, Minneapolis, Minnesota', began: '1960', titles: 'None: four finals lost', at: [44.97, -93.26],
    know: ['They won a play-off in 2018 with a 61-yard touchdown on the last play, called the Minneapolis Miracle.', 'A great horn is blown before each home game.'],
    remember: 'Many Scandinavians settled in Minnesota.',
  },
  'atlanta-falcons': {
    text: 'Known for the final they threw away. In 2017 they led New England 28–3 in the third quarter of the Super Bowl, and lost.',
    home: 'Mercedes-Benz Stadium, Atlanta, Georgia', began: '1965', titles: 'None: two finals lost', at: [33.76, -84.40],
    know: ['A schoolteacher won the contest to name them, because the falcon is “proud and dignified”.'],
  },
  'carolina-panthers': {
    text: 'They play in Charlotte, but stand for both North and South Carolina. In 2015, with Cam Newton, they won 15 of 16 games, then lost the Super Bowl.',
    home: 'Bank of America Stadium, Charlotte, North Carolina', began: '1993, first season 1995', titles: 'None: two finals lost', at: [35.23, -80.85],
    know: ['Jacksonville joined with them, so the league got two big cats in one year.'],
  },
  'new-orleans-saints': {
    text: 'They were so bad that fans wore paper bags on their heads. After Hurricane Katrina wrecked their city and stadium in 2005, Drew Brees came, and they won the Super Bowl.',
    home: 'Caesars Superdome, New Orleans, Louisiana', began: '1966', titles: '1, in February 2010', at: [29.95, -90.08],
    know: ['They were awarded to the city on All Saints’ Day.', 'When the Saints Go Marching In is a jazz tune of the city.'],
    remember: 'When the Saints Go Marching In, a New Orleans tune.',
  },
  'tampa-bay-buccaneers': {
    text: 'They lost the first 26 games they ever played. Then came two Super Bowls, the second with Tom Brady, who was 43, in their own stadium.',
    home: 'Raymond James Stadium, Tampa, Florida', began: '1974, first season 1976', titles: '2, the last in February 2021', at: [27.98, -82.50],
    know: ['There’s a pirate ship in the stadium, which fires its cannons when they score.', 'The Glazers, who own them, also bought Manchester United.'],
    remember: 'Pirates sailed the Florida coast.',
  },
  'arizona-cardinals': {
    text: 'The oldest professional football club in America, which began in Chicago. Their last championship was in 1947, the longest wait in American sport.',
    home: 'State Farm Stadium, Glendale, Arizona', began: '1898, in Chicago', titles: 'None: one final lost', at: [33.53, -112.26],
    know: ['The pitch is rolled outside on wheels to grow in the sun.', 'They’re named after the colour of their shirts, not the bird.'],
  },
  'los-angeles-rams': {
    text: 'They’ve won titles in three cities: Cleveland, Los Angeles and St Louis. The last was in their own stadium, in 2022.',
    home: 'SoFi Stadium, Inglewood, California', began: '1936, in Cleveland', titles: '2, the last in February 2022', at: [33.96, -118.34],
    know: ['They were the first team with a badge on their helmets, painted by one of the players, in 1948.', 'Kurt Warner, who won them the title in 2000, had been stacking supermarket shelves a few years before.'],
    remember: 'Ram’s horns curl round the helmet.',
  },
  'san-francisco-49ers': {
    text: 'Joe Montana and Jerry Rice made them the team of the 1980s. They won five Super Bowls, and didn’t lose one until 2013.',
    home: 'Levi’s Stadium, Santa Clara, California', began: '1944', titles: '5, the last in January 1995', at: [37.40, -121.97],
    know: ['They’re named after the people who came for the gold rush of 1849.', '“The Catch”, by Dwight Clark in January 1982, is one of the most famous plays in the sport.'],
    remember: 'Gold rush, 1849: hence the 49ers, and the gold.',
  },
  'seattle-seahawks': {
    text: 'They crushed Denver 43–8 for their first Super Bowl, and lost the next with the ball one yard from the line. They beat New England, who had won that one, for their second.',
    home: 'Lumen Field, Seattle, Washington', began: '1974, first season 1976', titles: '2, the last in February 2026', at: [47.60, -122.33],
    know: ['Their fans are called the 12th Man, and once shook the ground enough to show on an earthquake detector.'],
    remember: 'A seahawk is another name for an osprey, from the coast.',
  },
};
