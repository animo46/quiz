// The 30 NBA teams, by conference and division (2026–27 season).
// Each team accepts its full name and nickname, its city where no other team shares it (so not
// Los Angeles), and a few common short names.
import { team, pagesOf } from '../../js/shared/teams.js';

export const PAGES = pagesOf([
  { title: 'Atlantic', group: 'Eastern Conference', teams: [
    team('Boston Celtics', 'Celtics', ['Boston']),
    team('Brooklyn Nets', 'Nets', ['Brooklyn']),
    team('New York Knicks', 'Knicks', ['New York', 'NY Knicks', 'Knickerbockers']),
    team('Philadelphia 76ers', '76ers', ['Philadelphia', 'Sixers', 'Philly']),
    team('Toronto Raptors', 'Raptors', ['Toronto']),
  ] },
  { title: 'Central', group: 'Eastern Conference', teams: [
    team('Chicago Bulls', 'Bulls', ['Chicago']),
    team('Cleveland Cavaliers', 'Cavaliers', ['Cleveland', 'Cavs']),
    team('Detroit Pistons', 'Pistons', ['Detroit']),
    team('Indiana Pacers', 'Pacers', ['Indiana']),
    team('Milwaukee Bucks', 'Bucks', ['Milwaukee']),
  ] },
  { title: 'Southeast', group: 'Eastern Conference', teams: [
    team('Atlanta Hawks', 'Hawks', ['Atlanta']),
    team('Charlotte Hornets', 'Hornets', ['Charlotte']),
    team('Miami Heat', 'Heat', ['Miami']),
    team('Orlando Magic', 'Magic', ['Orlando']),
    team('Washington Wizards', 'Wizards', ['Washington']),
  ] },
  { title: 'Northwest', group: 'Western Conference', teams: [
    team('Denver Nuggets', 'Nuggets', ['Denver']),
    team('Minnesota Timberwolves', 'Timberwolves', ['Minnesota', 'Wolves']),
    team('Oklahoma City Thunder', 'Thunder', ['Oklahoma City', 'OKC', 'OKC Thunder', 'Oklahoma']),
    team('Portland Trail Blazers', 'Trail Blazers', ['Portland', 'Blazers']),
    team('Utah Jazz', 'Jazz', ['Utah']),
  ] },
  { title: 'Pacific', group: 'Western Conference', teams: [
    team('Golden State Warriors', 'Warriors', ['Golden State']),
    team('LA Clippers', 'Clippers', ['Los Angeles Clippers']),
    team('Los Angeles Lakers', 'Lakers', ['LA Lakers']),
    team('Phoenix Suns', 'Suns', ['Phoenix']),
    team('Sacramento Kings', 'Kings', ['Sacramento']),
  ] },
  { title: 'Southwest', group: 'Western Conference', teams: [
    team('Dallas Mavericks', 'Mavericks', ['Dallas', 'Mavs']),
    team('Houston Rockets', 'Rockets', ['Houston']),
    team('Memphis Grizzlies', 'Grizzlies', ['Memphis']),
    team('New Orleans Pelicans', 'Pelicans', ['New Orleans']),
    team('San Antonio Spurs', 'Spurs', ['San Antonio']),
  ] },
]);
