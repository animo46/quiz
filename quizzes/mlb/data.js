// The 30 MLB teams, by league and division (2026 season). The Athletics play in Sacramento while
// their Las Vegas ballpark is built, under no city name.
// Each team accepts its full name and nickname, its city where no other team shares it (so not
// New York, Chicago or Los Angeles), and a few common short or former names.
import { team, pagesOf } from '../../js/shared/teams.js';

export const PAGES = pagesOf([
  { title: 'AL East', group: 'American League', teams: [
    team('Baltimore Orioles', 'Orioles', ['Baltimore', "O's"]),
    team('Boston Red Sox', 'Red Sox', ['Boston']),
    team('New York Yankees', 'Yankees', ['NY Yankees', 'Yanks']),
    team('Tampa Bay Rays', 'Rays', ['Tampa Bay', 'Tampa', 'Devil Rays']),
    team('Toronto Blue Jays', 'Blue Jays', ['Toronto', 'Jays']),
  ] },
  { title: 'AL Central', group: 'American League', teams: [
    team('Chicago White Sox', 'White Sox', ['Chisox']),
    team('Cleveland Guardians', 'Guardians', ['Cleveland', 'Cleveland Indians']),
    team('Detroit Tigers', 'Tigers', ['Detroit']),
    team('Kansas City Royals', 'Royals', ['Kansas City', 'KC Royals']),
    team('Minnesota Twins', 'Twins', ['Minnesota']),
  ] },
  { title: 'AL West', group: 'American League', teams: [
    team('Athletics', "A's", ['Oakland Athletics', "Oakland A's", 'Sacramento Athletics', 'Las Vegas Athletics', 'Oakland', 'Sacramento']),
    team('Houston Astros', 'Astros', ['Houston']),
    team('Los Angeles Angels', 'Angels', ['LA Angels', 'Anaheim Angels', 'Anaheim']),
    team('Seattle Mariners', 'Mariners', ['Seattle']),
    team('Texas Rangers', 'Rangers', ['Texas']),
  ] },
  { title: 'NL East', group: 'National League', teams: [
    team('Atlanta Braves', 'Braves', ['Atlanta']),
    team('Miami Marlins', 'Marlins', ['Miami', 'Florida Marlins']),
    team('New York Mets', 'Mets', ['NY Mets']),
    team('Philadelphia Phillies', 'Phillies', ['Philadelphia', 'Philly', 'Phils']),
    team('Washington Nationals', 'Nationals', ['Washington', 'Nats']),
  ] },
  { title: 'NL Central', group: 'National League', teams: [
    team('Chicago Cubs', 'Cubs', []),
    team('Cincinnati Reds', 'Reds', ['Cincinnati']),
    team('Milwaukee Brewers', 'Brewers', ['Milwaukee']),
    team('Pittsburgh Pirates', 'Pirates', ['Pittsburgh', 'Bucs']),
    team('St. Louis Cardinals', 'Cardinals', ['St Louis', 'Cards']),
  ] },
  { title: 'NL West', group: 'National League', teams: [
    team('Arizona Diamondbacks', 'Diamondbacks', ['Arizona', 'D-backs']),
    team('Colorado Rockies', 'Rockies', ['Colorado']),
    team('Los Angeles Dodgers', 'Dodgers', ['LA Dodgers']),
    team('San Diego Padres', 'Padres', ['San Diego']),
    team('San Francisco Giants', 'Giants', ['San Francisco', 'SF Giants']),
  ] },
]);
