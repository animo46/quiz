// Bond Films: the 25 official James Bond films made by Eon Productions, in order. The clue is the year, the actor
// playing Bond, and something from the film that doesn't name it. Casino Royale (1967) and Never Say Never Again
// (1983) weren't made by Eon, so they're left out.
//
// An entry: bond(year, title, clue, other accepted answers). The actor comes from the page.
import { item } from '../../js/shared/clues.js';

const bond = actor => (year, title, clue, forms = []) => ({ ...item(title, clue, actor, forms), year: String(year) });
const connery = bond('Sean Connery');
const lazenby = bond('George Lazenby');
const moore = bond('Roger Moore');
const dalton = bond('Timothy Dalton');
const brosnan = bond('Pierce Brosnan');
const craig = bond('Daniel Craig');

export const PAGES = [
  {
    id: 'connery-lazenby', title: 'Connery and Lazenby', years: '1962 to 1971', colour: 'slate',
    entries: [
      connery(1962, 'Dr. No', 'Ursula Andress walks out of the sea; a villain with metal hands in Jamaica', ['Dr No', 'Doctor No']),
      connery(1963, 'From Russia with Love', 'Rosa Klebb’s poisoned shoe, and a fight on the Orient Express', ['From Russia With Love']),
      connery(1964, 'Goldfinger', 'Oddjob’s hat, a laser, a woman painted gold, and Fort Knox', ['Gold Finger']),
      connery(1965, 'Thunderball', 'Two atom bombs are stolen, and there’s a battle underwater off Nassau', ['Thunder Ball']),
      connery(1967, 'You Only Live Twice', 'Blofeld’s base inside a Japanese volcano', []),
      lazenby(1969, 'On Her Majesty’s Secret Service', 'Bond marries Tracy; Piz Gloria in the Swiss Alps', ['On Her Majestys Secret Service', 'OHMSS']),
      { ...connery(1971, 'Diamonds Are Forever', 'Las Vegas, Mr Wint and Mr Kidd, and a moon buggy', ['Diamonds Are For Ever']), sub: 'Sean Connery, back again' },
    ],
  },
  {
    id: 'moore', title: 'Roger Moore', years: '1973 to 1985', colour: 'sand',
    entries: [
      moore(1973, 'Live and Let Die', 'Paul McCartney and Wings sing; Bond runs across the backs of crocodiles', ['Live And Let Die']),
      moore(1974, 'The Man with the Golden Gun', 'Scaramanga, Nick Nack, and a car that does a corkscrew jump in Thailand', ['Man with the Golden Gun']),
      moore(1977, 'The Spy Who Loved Me', 'A ski jump off a cliff with a Union Jack parachute; a Lotus that turns into a submarine', ['Spy Who Loved Me']),
      moore(1979, 'Moonraker', 'Bond goes into space, and Jaws falls in love', ['Moon Raker']),
      moore(1981, 'For Your Eyes Only', 'Sheena Easton sings; a chase in a 2CV, and a climb up a cliff in Greece', []),
      moore(1983, 'Octopussy', 'A Fabergé egg, a circus in East Germany, and Bond dressed as a clown', []),
      moore(1985, 'A View to a Kill', 'Duran Duran sing; Christopher Walken and Grace Jones on the Golden Gate Bridge', ['View to a Kill']),
    ],
  },
  {
    id: 'dalton-brosnan', title: 'Dalton and Brosnan', years: '1987 to 2002', colour: 'pink',
    entries: [
      dalton(1987, 'The Living Daylights', 'a-ha sing; Bond and a cellist slide down a mountain in her cello case', ['Living Daylights']),
      dalton(1989, 'Licence to Kill', 'Bond goes rogue to get revenge on a drug lord, Sanchez, for Felix Leiter', ['License to Kill']),
      brosnan(1995, 'GoldenEye', 'Sean Bean is 006; a tank through St Petersburg; Tina Turner sings', ['Golden Eye']),
      brosnan(1997, 'Tomorrow Never Dies', 'A media baron wants to start a war to sell newspapers', []),
      brosnan(1999, 'The World Is Not Enough', 'Elektra King, and a boat chase down the Thames to the Millennium Dome', ['World Is Not Enough']),
      brosnan(2002, 'Die Another Day', 'Madonna sings; a palace made of ice in Iceland, and a car you can’t see', []),
    ],
  },
  {
    id: 'craig', title: 'Daniel Craig', years: '2006 to 2021', colour: 'yellow',
    entries: [
      craig(2006, 'Casino Royale', 'A poker game in Montenegro; Vesper Lynd, and Le Chiffre, who weeps blood', []),
      craig(2008, 'Quantum of Solace', 'A shoot-out at an opera on a lake stage, and a plot to control Bolivia’s water', ['Quantum']),
      craig(2012, 'Skyfall', 'Adele sings; Javier Bardem’s Silva goes after M, and the old house in Scotland burns', ['Sky Fall']),
      craig(2015, 'Spectre', 'The Day of the Dead in Mexico City, and Blofeld returns; Sam Smith sings', ['Specter']),
      craig(2021, 'No Time to Die', 'Billie Eilish sings; Bond has a daughter, and doesn’t get away this time', []),
    ],
  },
];
