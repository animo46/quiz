// The World Cup learning page: what to say about each tournament in the quiz (quizzes/world-cup/data.js), by its year.
//
//   text      a short summary, in our own words
//   place     where the final was
//   day       when it was
//   final     the score
//   scorer    who scored the most goals, and how many
//   know      a fact or two worth knowing
//   remember  a way to remember it, if there's a good one
//
// After a change: npm run check-learn

export const CUPS = {
  1930: {
    text: 'The first World Cup, with 13 teams, all of them invited. Only four came from Europe, by ship. Uruguay beat their neighbours in Montevideo, and the next day was a holiday.',
    place: 'Montevideo', day: '30 July 1930', final: 'Uruguay 4, Argentina 2', scorer: 'Guillermo Stábile, Argentina, 8',
    know: ['The two teams couldn’t agree on a ball, so they used Argentina’s in the first half and Uruguay’s in the second.'],
    remember: 'Uruguay were first at everything: hosts and winners.',
  },
  1934: {
    text: 'Mussolini wanted a show for his Fascist Italy, and he got a win. The winners of 1930 didn’t come, because so few teams from Europe had gone to theirs.',
    place: 'Rome', day: '10 June 1934', final: 'Italy 2, Czechoslovakia 1, after extra time', scorer: 'Oldřich Nejedlý, Czechoslovakia, 5',
    know: ['It’s the only one the holders have missed.', 'Even Italy, the hosts, had to qualify.'],
  },
  1938: {
    text: 'Italy won again under the same manager, Vittorio Pozzo. No other manager has won two.',
    place: 'Paris', day: '19 June 1938', final: 'Italy 4, Hungary 2', scorer: 'Leônidas, Brazil, 7',
    know: ['Austria had qualified, but Germany took over the country and most of its best players three months before.', 'In the war, an Italian official hid the trophy in a shoebox under his bed.'],
    remember: 'Italy won the last two before the war.',
  },
  1950: {
    text: 'There was no final, only a last group of four. Brazil needed just a draw in the last game, in front of the biggest crowd ever, and Uruguay beat them.',
    place: 'Rio de Janeiro', day: '16 July 1950', final: 'Uruguay 2, Brazil 1, in the deciding game', scorer: 'Ademir, Brazil, 9',
    know: ['Officially 173,850 people paid to get in.', 'The United States beat England 1–0.', 'Brazil stopped wearing white after it, and changed to yellow.'],
    remember: 'Brazilians still call it the Maracanazo, after the stadium.',
  },
  1954: {
    text: 'West Germany beat a Hungary team that hadn’t lost for four years, and had beaten them 8–3 two weeks before. Germans call it the Miracle of Bern.',
    place: 'Bern', day: '4 July 1954', final: 'West Germany 3, Hungary 2', scorer: 'Sándor Kocsis, Hungary, 11',
    know: ['Hungary were 2–0 up after eight minutes.', 'Austria beat Switzerland 7–5, the most goals in any World Cup match.'],
    remember: 'The Miracle of Bern, in Switzerland.',
  },
  1958: {
    text: 'Brazil’s first, and the first for Pelé, who was 17 and scored twice in the final.',
    place: 'Solna, near Stockholm', day: '29 June 1958', final: 'Brazil 5, Sweden 2', scorer: 'Just Fontaine, France, 13',
    know: ['Fontaine’s 13 goals in one World Cup are still the record.', 'It’s the only one that all four nations of the United Kingdom have reached.'],
    remember: 'Pelé at 17.',
  },
  1962: {
    text: 'Pelé was hurt in the second match, so Garrincha won it for them instead.',
    place: 'Santiago', day: '17 June 1962', final: 'Brazil 3, Czechoslovakia 1', scorer: 'Six players, with 4 each',
    know: ['The match between Chile and Italy was so violent it’s called the Battle of Santiago. The police came onto the pitch four times.', 'Chile had been hit by the strongest earthquake ever recorded two years before.'],
  },
  1966: {
    text: 'England’s only win, at home. Geoff Hurst scored three goals in the final. One hit the bar and bounced down, and people still argue over whether it went in.',
    place: 'London', day: '30 July 1966', final: 'England 4, West Germany 2, after extra time', scorer: 'Eusébio, Portugal, 9',
    know: ['The trophy was stolen before the tournament and found in a hedge by a dog called Pickles.', '“They think it’s all over. It is now” was said on television as the last goal went in.'],
    remember: '1066 and 1966.',
  },
  1970: {
    text: 'Pelé’s third, with a team often called the best ever. It was the first in colour on television, and their fourth goal in the final is the most admired.',
    place: 'Mexico City', day: '21 June 1970', final: 'Brazil 4, Italy 1', scorer: 'Gerd Müller, West Germany, 10',
    know: ['Brazil kept the trophy for good, for winning three. It was stolen in 1983 and never found.', 'Yellow and red cards were used for the first time.'],
  },
  1974: {
    text: 'The Dutch, with Johan Cruyff, played the best football, and scored in the final before a German had touched the ball. West Germany came back to win.',
    place: 'Munich', day: '7 July 1974', final: 'West Germany 2, Netherlands 1', scorer: 'Grzegorz Lato, Poland, 7',
    know: ['West Germany lost to East Germany, in the only match the two ever played.', 'It was the first time the trophy used today was won.'],
    remember: 'The Netherlands lost two finals running, both to the hosts.',
  },
  1978: {
    text: 'Argentina won at home, under a military government that was making thousands of its people disappear. The Dutch lost their second final running.',
    place: 'Buenos Aires', day: '25 June 1978', final: 'Argentina 3, Netherlands 1, after extra time', scorer: 'Mario Kempes, Argentina, 6',
    know: ['Argentina had to beat Peru by four goals to reach the final, and won 6–0. People have wondered about it ever since.', 'The pitches were covered in torn paper thrown by the crowd.'],
  },
  1982: {
    text: 'Paolo Rossi had only just come back from a two-year ban. He scored three against Brazil, two in the semi-final and one in the final.',
    place: 'Madrid', day: '11 July 1982', final: 'Italy 3, West Germany 1', scorer: 'Paolo Rossi, Italy, 6',
    know: ['Italy’s captain, Dino Zoff, was 40, the oldest winner.', 'The semi-final between West Germany and France was the first World Cup match settled on penalties.'],
  },
  1986: {
    text: 'Diego Maradona’s World Cup. Against England he scored one goal with his hand and, four minutes later, one that was voted the best ever.',
    place: 'Mexico City', day: '29 June 1986', final: 'Argentina 3, West Germany 2', scorer: 'Gary Lineker, England, 6',
    know: ['He said the first goal was scored “a little with the head of Maradona and a little with the hand of God”.', 'The Mexican wave got its name here.'],
    remember: 'Mexico had it twice in 16 years: Pelé’s last, then Maradona’s.',
  },
  1990: {
    text: 'A tournament with few goals, won by a penalty five minutes from the end. England lost the semi-final to the Germans on penalties, and Paul Gascoigne cried.',
    place: 'Rome', day: '8 July 1990', final: 'West Germany 1, Argentina 0', scorer: 'Salvatore Schillaci, Italy, 6',
    know: ['It was West Germany’s last tournament: the country was united three months later.', 'Cameroon beat Argentina, the holders, in the first match.', 'Nessun Dorma, sung by Pavarotti, was the BBC’s theme.'],
  },
  1994: {
    text: 'The first final settled on penalties, after no goals in two hours. Roberto Baggio, who had got Italy there, put the last one over the bar.',
    place: 'Pasadena, near Los Angeles', day: '17 July 1994', final: 'Brazil 0, Italy 0. Brazil won 3–2 on penalties', scorer: 'Hristo Stoichkov, Bulgaria, and Oleg Salenko, Russia, 6 each',
    know: ['Salenko scored five in one match, a record.', 'More people went to it than to any other until 2026, though there were only 24 teams.'],
  },
  1998: {
    text: 'The hosts’ first, with two headed goals by Zinedine Zidane in the final. Ronaldo, Brazil’s star, had a fit that day, but played.',
    place: 'Saint-Denis, near Paris', day: '12 July 1998', final: 'France 3, Brazil 0', scorer: 'Davor Šuker, Croatia, 6',
    know: ['It was the first with 32 teams.', 'Michael Owen scored a famous goal against Argentina at 18, and David Beckham was sent off.'],
  },
  2002: {
    text: 'The first in Asia, and the first shared by two countries. Ronaldo scored both goals in the final, four years after his illness. It was Brazil’s fifth.',
    place: 'Yokohama, Japan', day: '30 June 2002', final: 'Brazil 2, Germany 0', scorer: 'Ronaldo, Brazil, 8',
    know: ['South Korea beat Italy and Spain and reached the last four.', 'Hakan Şükür of Turkey scored after 11 seconds, the fastest goal there’s been.'],
    remember: 'Five wins for Brazil, more than anyone.',
  },
  2006: {
    text: 'Remembered for the end of Zinedine Zidane’s career. He scored in the final, then was sent off for butting Marco Materazzi in the chest.',
    place: 'Berlin', day: '9 July 2006', final: 'Italy 1, France 1. Italy won 5–3 on penalties', scorer: 'Miroslav Klose, Germany, 5',
    know: ['Portugal and the Netherlands had four players sent off in one match, called the Battle of Nuremberg.'],
  },
  2010: {
    text: 'Africa’s first. Spain lost their first match, then won every one after the group by a single goal to nil. Andrés Iniesta scored four minutes from the end of extra time.',
    place: 'Johannesburg', day: '11 July 2010', final: 'Spain 1, Netherlands 0, after extra time', scorer: 'Four players, with 5 each',
    know: ['The noise of plastic trumpets called vuvuzelas went on all through.', 'An octopus called Paul guessed the winner of all eight matches he was asked about.'],
    remember: 'Spain were European champions before and after it, too.',
  },
  2014: {
    text: 'Germany beat Brazil, the hosts, 7–1 in the semi-final, with four of the goals in six minutes. Mario Götze, who had come on as a substitute, scored the only goal of the final.',
    place: 'Rio de Janeiro', day: '13 July 2014', final: 'Germany 1, Argentina 0, after extra time', scorer: 'James Rodríguez, Colombia, 6',
    know: ['Miroslav Klose scored his 16th World Cup goal, then a record.', 'Luis Suárez of Uruguay was banned for biting an opponent.', 'No European team had won in the Americas before.'],
    remember: 'Seven–one: the score nobody in Brazil forgets.',
  },
  2018: {
    text: 'A young France with Kylian Mbappé, who scored in the final at 19, as only Pelé had done as a teenager. England reached the last four.',
    place: 'Moscow', day: '15 July 2018', final: 'France 4, Croatia 2', scorer: 'Harry Kane, England, 6',
    know: ['Didier Deschamps won it as manager 20 years after winning it as captain.', 'Germany, the holders, finished last in their group.', 'Video referees were used for the first time.'],
    remember: 'France won 20 years apart: 1998 and 2018.',
  },
  2022: {
    text: 'Lionel Messi’s, at last, in his fifth try. The final is often called the best ever. Mbappé scored three goals and still lost.',
    place: 'Lusail', day: '18 December 2022', final: 'Argentina 3, France 3. Argentina won 4–2 on penalties', scorer: 'Kylian Mbappé, France, 8',
    know: ['It was held in November and December, because of Qatar’s summer heat.', 'Argentina lost their first match, to Saudi Arabia.', 'Morocco were the first African team to reach the last four.'],
  },
  2026: {
    text: 'The first with 48 teams and the first in three countries. Spain beat Argentina, the holders, in extra time to win their second.',
    place: 'East Rutherford, near New York', day: '19 July 2026', final: 'Spain 1, Argentina 0, after extra time', scorer: 'Kylian Mbappé, France, 10',
    know: ['It had 104 matches, 40 more than the one before.', 'Mexico City’s Azteca is the first stadium to have been used in three World Cups.'],
    remember: 'Spain’s two wins were both 1–0, after extra time.',
  },
};
