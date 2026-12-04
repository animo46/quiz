// The 32 NFL teams, by conference and division (2026 season).
// Each team accepts its full name and nickname, its city where no other team shares it (so not
// New York or Los Angeles), and a few common short or former names.
import { team, pagesOf } from '../../js/shared/teams.js';

export const PAGES = pagesOf([
  { title: 'AFC East', group: 'AFC', teams: [
    team('Buffalo Bills', 'Bills', ['Buffalo']),
    team('Miami Dolphins', 'Dolphins', ['Miami', 'Fins']),
    team('New England Patriots', 'Patriots', ['New England', 'Pats']),
    team('New York Jets', 'Jets', ['NY Jets']),
  ] },
  { title: 'AFC North', group: 'AFC', teams: [
    team('Baltimore Ravens', 'Ravens', ['Baltimore']),
    team('Cincinnati Bengals', 'Bengals', ['Cincinnati']),
    team('Cleveland Browns', 'Browns', ['Cleveland']),
    team('Pittsburgh Steelers', 'Steelers', ['Pittsburgh']),
  ] },
  { title: 'AFC South', group: 'AFC', teams: [
    team('Houston Texans', 'Texans', ['Houston']),
    team('Indianapolis Colts', 'Colts', ['Indianapolis', 'Indy']),
    team('Jacksonville Jaguars', 'Jaguars', ['Jacksonville', 'Jags']),
    team('Tennessee Titans', 'Titans', ['Tennessee']),
  ] },
  { title: 'AFC West', group: 'AFC', teams: [
    team('Denver Broncos', 'Broncos', ['Denver']),
    team('Kansas City Chiefs', 'Chiefs', ['Kansas City', 'KC Chiefs']),
    team('Las Vegas Raiders', 'Raiders', ['Las Vegas', 'Oakland Raiders', 'Vegas Raiders']),
    team('Los Angeles Chargers', 'Chargers', ['LA Chargers', 'San Diego Chargers']),
  ] },
  { title: 'NFC East', group: 'NFC', teams: [
    team('Dallas Cowboys', 'Cowboys', ['Dallas']),
    team('New York Giants', 'Giants', ['NY Giants']),
    team('Philadelphia Eagles', 'Eagles', ['Philadelphia', 'Philly']),
    team('Washington Commanders', 'Commanders', ['Washington', 'Washington Football Team']),
  ] },
  { title: 'NFC North', group: 'NFC', teams: [
    team('Chicago Bears', 'Bears', ['Chicago']),
    team('Detroit Lions', 'Lions', ['Detroit']),
    team('Green Bay Packers', 'Packers', ['Green Bay']),
    team('Minnesota Vikings', 'Vikings', ['Minnesota']),
  ] },
  { title: 'NFC South', group: 'NFC', teams: [
    team('Atlanta Falcons', 'Falcons', ['Atlanta']),
    team('Carolina Panthers', 'Panthers', ['Carolina']),
    team('New Orleans Saints', 'Saints', ['New Orleans']),
    team('Tampa Bay Buccaneers', 'Buccaneers', ['Tampa Bay', 'Bucs', 'Tampa']),
  ] },
  { title: 'NFC West', group: 'NFC', teams: [
    team('Arizona Cardinals', 'Cardinals', ['Arizona']),
    team('Los Angeles Rams', 'Rams', ['LA Rams', 'St Louis Rams']),
    team('San Francisco 49ers', '49ers', ['San Francisco', 'Niners', 'Forty Niners', 'Forty-Niners']),
    team('Seattle Seahawks', 'Seahawks', ['Seattle']),
  ] },
]);
