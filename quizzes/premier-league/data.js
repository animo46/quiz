// Every club to have played in the Premier League since it began in 1992–93: 51, up to and including
// the 2026–27 season (Coventry, Ipswich and Hull came up in 2026, all for a second spell or more).
// When a club plays its first Premier League season, add it here.
//
// Grouped by region to give each page a manageable list. Each club accepts its full name and the
// usual short names ("Man Utd", "Spurs", "Wolves"); "FC", "AFC" and "&" are optional.
import { team, pagesOf } from '../../js/shared/teams.js';

export const PAGES = pagesOf([
  { title: 'London', teams: [
    team('Arsenal', 'Gunners', ['Arsenal FC', 'Woolwich Arsenal']),
    team('Brentford', 'Bees'),
    team('Charlton Athletic', 'Charlton', ['Addicks']),
    team('Chelsea', 'Chelsea FC'),
    team('Crystal Palace', 'Palace'),
    team('Fulham', 'Cottagers'),
    team('Queens Park Rangers', 'QPR', ['Queens Park']),
    team('Tottenham Hotspur', 'Spurs', ['Tottenham', 'Tottenham Hotspurs']),
    team('West Ham United', 'West Ham', ['Hammers', 'West Ham Utd']),
    team('Wimbledon', 'Dons', ['Wimbledon FC', 'Crazy Gang']),
  ] },
  { title: 'South and Wales', teams: [
    team('AFC Bournemouth', 'Bournemouth', ['Cherries']),
    team('Brighton & Hove Albion', 'Brighton', ['Brighton and Hove', 'Seagulls']),
    team('Cardiff City', 'Cardiff', ['Bluebirds']),
    team('Portsmouth', 'Pompey'),
    team('Reading', 'Royals'),
    team('Southampton', 'Saints'),
    team('Swansea City', 'Swansea', ['Swans']),
    team('Swindon Town', 'Swindon'),
  ] },
  { title: 'East of England', teams: [
    team('Ipswich Town', 'Ipswich', ['Tractor Boys']),
    team('Luton Town', 'Luton', ['Hatters']),
    team('Norwich City', 'Norwich', ['Canaries']),
    team('Watford', 'Hornets'),
  ] },
  { title: 'Midlands', teams: [
    team('Aston Villa', 'Villa'),
    team('Birmingham City', 'Birmingham', ['Brum']),
    team('Coventry City', 'Coventry', ['Sky Blues']),
    team('Derby County', 'Derby', ['Rams']),
    team('Leicester City', 'Leicester', ['Foxes']),
    team('Nottingham Forest', 'Forest', ["Nott'm Forest", 'Notts Forest', 'Nottingham']),
    team('Stoke City', 'Stoke', ['Potters']),
    team('West Bromwich Albion', 'West Brom', ['WBA', 'Baggies', 'West Bromwich']),
    team('Wolverhampton Wanderers', 'Wolves', ['Wolverhampton']),
  ] },
  { title: 'North West', teams: [
    team('Blackburn Rovers', 'Blackburn'),
    team('Blackpool', 'Seasiders', ['Tangerines']),
    team('Bolton Wanderers', 'Bolton', ['Trotters']),
    team('Burnley', 'Clarets'),
    team('Everton', 'Toffees'),
    team('Liverpool', 'LFC'),
    team('Manchester City', 'Man City', ['Citizens']),
    team('Manchester United', 'Man United', ['Man Utd', 'Man U', 'Manchester Utd', 'Red Devils']),
    team('Oldham Athletic', 'Oldham', ['Latics']),
    team('Wigan Athletic', 'Wigan'),
  ] },
  { title: 'Yorkshire and the North East', teams: [
    team('Barnsley', 'Tykes'),
    team('Bradford City', 'Bradford', ['Bantams']),
    team('Huddersfield Town', 'Huddersfield', ['Terriers']),
    team('Hull City', 'Hull', ['Tigers']),
    team('Leeds United', 'Leeds', ['Leeds Utd']),
    team('Sheffield United', '=Sheffield Utd', ['=Sheff Utd', 'Sheff United', 'Blades']),
    team('Sheffield Wednesday', '=Sheff Wed', ['=Sheffield Wed', 'Wednesday', 'Owls']),
    team('Middlesbrough', 'Boro', ['Middlesborough']),
    team('Newcastle United', 'Newcastle', ['Magpies', 'Toon', 'Newcastle Utd']),
    team('Sunderland', 'Black Cats'),
  ] },
], 'clubs');
