// The 32 NHL teams, by conference and division (2026–27 season).
// Each team accepts its full name and nickname, its city where no other team shares it (so not
// New York), and a few common short names.
import { team, pagesOf } from '../../js/shared/teams.js';

export const PAGES = pagesOf([
  { title: 'Atlantic', group: 'Eastern Conference', teams: [
    team('Boston Bruins', 'Bruins', ['Boston']),
    team('Buffalo Sabres', 'Sabres', ['Buffalo']),
    team('Detroit Red Wings', 'Red Wings', ['Detroit', '=Wings']),
    team('Florida Panthers', 'Panthers', ['Florida']),
    team('Montréal Canadiens', 'Canadiens', ['Montreal', 'Habs']),
    team('Ottawa Senators', 'Senators', ['Ottawa', 'Sens']),
    team('Tampa Bay Lightning', 'Lightning', ['Tampa Bay', 'Tampa', 'Bolts']),
    team('Toronto Maple Leafs', 'Maple Leafs', ['Toronto', 'Leafs']),
  ] },
  { title: 'Metropolitan', group: 'Eastern Conference', teams: [
    team('Carolina Hurricanes', 'Hurricanes', ['Carolina', 'Canes']),
    team('Columbus Blue Jackets', 'Blue Jackets', ['Columbus']),
    team('New Jersey Devils', 'Devils', ['New Jersey']),
    team('New York Islanders', 'Islanders', ['NY Islanders', 'Isles']),
    team('New York Rangers', 'Rangers', ['NY Rangers']),
    team('Philadelphia Flyers', 'Flyers', ['Philadelphia', 'Philly']),
    team('Pittsburgh Penguins', 'Penguins', ['Pittsburgh', 'Pens']),
    team('Washington Capitals', 'Capitals', ['Washington', 'Caps']),
  ] },
  { title: 'Central', group: 'Western Conference', teams: [
    team('Chicago Blackhawks', 'Blackhawks', ['Chicago']),
    team('Colorado Avalanche', 'Avalanche', ['Colorado', 'Avs']),
    team('Dallas Stars', 'Stars', ['Dallas']),
    team('Minnesota Wild', 'Wild', ['Minnesota']),
    team('Nashville Predators', 'Predators', ['Nashville', 'Preds']),
    team('St. Louis Blues', 'Blues', ['St Louis']),
    team('Utah Mammoth', 'Mammoth', ['Utah', 'Utah Hockey Club']),
    team('Winnipeg Jets', 'Jets', ['Winnipeg']),
  ] },
  { title: 'Pacific', group: 'Western Conference', teams: [
    team('Anaheim Ducks', 'Ducks', ['Anaheim']),
    team('Calgary Flames', 'Flames', ['Calgary']),
    team('Edmonton Oilers', 'Oilers', ['Edmonton']),
    team('Los Angeles Kings', '=Kings', ['LA Kings', 'Los Angeles']),
    team('San Jose Sharks', 'Sharks', ['San Jose']),
    team('Seattle Kraken', 'Kraken', ['Seattle']),
    team('Vancouver Canucks', 'Canucks', ['Vancouver']),
    team('Vegas Golden Knights', 'Golden Knights', ['Vegas', 'Las Vegas', 'Knights']),
  ] },
]);
