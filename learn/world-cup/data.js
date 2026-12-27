// The World Cup learning page: what to say about each tournament in the quiz (quizzes/world-cup/data.js), by its year.
//
//   text      a short summary, in our own words
//   place     where the final was
//   day       when it was
//   final     the score
//   scorer    who scored the most goals, and how many
//   stories   [title, text], each a story that makes sense on its own
//   fits      where the tournament fits in: what came before and after, and its winners
//   know      something that the stories leave out (optional)
//   remember  a way to remember it, if there's a good one
//
// After a change: npm run check-learn

export const CUPS = {
  1930: {
    text: 'The World Cup of 1930, in Uruguay, was the first. Thirteen teams played, all of them invited, and the hosts won it.',
    stories: [
      ['Why only four teams came from Europe', 'FIFA, which runs world football, gave the first World Cup to Uruguay, the Olympic champions, whose country was 100 years old. Getting there from Europe took about a fortnight by sea, and most teams said no. Only France, Belgium, Romania and Yugoslavia went. The first three sailed on the same ship, the Conte Verde, which picked up Brazil’s team on the way, and the players trained on deck.'],
      ['How Uruguay won the final', 'Uruguay met Argentina, their neighbours across the River Plate, in Montevideo on 30 July 1930. Thousands of Argentinian fans came over by boat. Argentina led 2–1 at half-time, but Uruguay won 4–2. The last goal was by Héctor Castro, who had lost part of an arm in an accident as a boy. The next day was a public holiday in Uruguay.'],
    ],
    fits: 'Before 1930 the Olympic Games were the nearest thing to a world championship in football, and Uruguay had won the last two, in 1924 and 1928. Uruguay stayed away from the next World Cup, in 1934, because so few European teams had come to theirs. They won again in 1950.',
    place: 'Montevideo', day: '30 July 1930', final: 'Uruguay 4, Argentina 2', scorer: 'Guillermo Stábile, Argentina, 8',
    know: ['The two teams couldn’t agree on a ball, so they used Argentina’s in the first half and Uruguay’s in the second.'],
    remember: 'Uruguay were the first hosts and the first winners.',
  },
  1934: {
    text: 'The World Cup of 1934, in Italy, was the second, and the first in Europe. Italy won it at home, in front of their dictator, Benito Mussolini.',
    stories: [
      ['How Mussolini used the World Cup', 'Benito Mussolini, the Fascist leader of Italy, wanted the tournament to show off his country. He went to Italy’s matches, and had a trophy of his own made for the winners, far bigger than the real one. People have argued ever since over whether the referees were leaned on, above all in Italy’s rough win over Spain, which took two matches to settle.'],
      ['How Italy won the final', 'The final, on 10 June 1934, was between Italy and Czechoslovakia. The Czechs scored first, with about 20 minutes left. Raimundo Orsi of Italy, who had been born in Argentina and had played for that country too, levelled late on with a shot that swerved past the goalkeeper. Angelo Schiavio scored the winner in extra time.'],
    ],
    fits: 'The World Cup of 1934 was the first that teams had to qualify for, and it was a straight knockout from the first match, so some teams travelled across the world to play once. Uruguay, the winners of 1930, stayed at home. Italy went on to win again in 1938, with the same manager, Vittorio Pozzo.',
    place: 'Rome', day: '10 June 1934', final: 'Italy 2, Czechoslovakia 1, after extra time', scorer: 'Oldřich Nejedlý, Czechoslovakia, 5',
    know: ['It’s the only one the holders have missed.'],
  },
  1938: {
    text: 'The World Cup of 1938, in France, was the third, and the last before the Second World War. Italy won it for the second time running.',
    stories: [
      ['Why Austria didn’t play', 'Austria had one of the best teams in Europe and had qualified. In March 1938 Nazi Germany took over the country, and Austria’s players were told to play for Germany instead. The mixed team never settled, and lost to Switzerland in the first round. Austria’s empty place meant that Sweden went through without playing.'],
      ['Italy win again under Vittorio Pozzo', 'Vittorio Pozzo, Italy’s manager, had rebuilt his team since the win of 1934, and only a few players were left from it. Italy were jeered by crowds in France who hated Mussolini’s government. They beat the hosts, then Brazil, then Hungary by 4–2 in the final in Paris, with two goals each from Silvio Piola and Gino Colaussi.'],
    ],
    fits: 'Argentina and Uruguay both stayed away in 1938, partly because the tournament was in Europe for a second time running. War stopped the World Cups planned for 1942 and 1946, so Italy were the holders for 12 years. The next was in 1950, in Brazil. No other manager but Vittorio Pozzo has won two World Cups.',
    know: ['In the war, an Italian official hid the trophy in a shoebox under his bed.'],
    place: 'Paris', day: '19 June 1938', final: 'Italy 4, Hungary 2', scorer: 'Leônidas, Brazil, 7',
    remember: 'Italy won the last two before the war.',
  },
  1950: {
    text: 'The World Cup of 1950, in Brazil, was the first after the Second World War. Brazil had built the biggest stadium in the world for it, and Uruguay beat them there.',
    stories: [
      ['How Uruguay beat Brazil', 'There was no final in 1950, only a last group of four teams. In the deciding match Brazil needed just a draw against Uruguay, at the new Maracanã stadium in Rio de Janeiro. Brazil scored first. Uruguay’s Juan Schiaffino levelled, and Alcides Ghiggia scored the winner with 11 minutes left. The crowd of about 200,000 fell almost silent.'],
      ['The goalkeeper who was blamed', 'Moacir Barbosa was Brazil’s goalkeeper, and many Brazilians blamed him for letting in Alcides Ghiggia’s winning goal at his near post. The blame followed Barbosa all his life, though he was one of the best goalkeepers of his time. Brazil also gave up their white shirts after the defeat, and changed to the yellow ones they wear today.'],
      ['How the United States beat England', 'England played in their first World Cup in 1950, and were among the favourites. On 29 June, in Belo Horizonte, they lost 1–0 to the United States, a team of part-time players. Joe Gaetjens, who came from Haiti and washed dishes in New York, scored the goal with his head.'],
    ],
    fits: 'Italy had held the cup since 1938, but most of their best players had died in 1949, when a plane carrying the Torino team crashed. Uruguay had now won both of the World Cups they had played in, 1930 and 1950, and have not won since. Brazil lost badly at home again in 2014, by 7–1 to Germany.',
    know: ['Officially 173,850 people paid to get in.'],
    place: 'Rio de Janeiro', day: '16 July 1950', final: 'Uruguay 2, Brazil 1, in the deciding game', scorer: 'Ademir, Brazil, 9',
    remember: 'Brazilians still call it the Maracanazo, after the stadium.',
  },
  1954: {
    text: 'The World Cup of 1954, in Switzerland, was won by West Germany, who beat Hungary in one of the biggest surprises in football.',
    stories: [
      ['How West Germany beat Hungary', 'Hungary hadn’t lost for four years, and had beaten England 6–3 at Wembley. They had also beaten West Germany 8–3 two weeks before the final. In Bern, in the rain, Hungary were 2–0 up after eight minutes. West Germany were level ten minutes later, and Helmut Rahn scored the winner with six minutes left. Germans call the match the Miracle of Bern.'],
      ['The goal that wasn’t given', 'Ferenc Puskás, Hungary’s captain, was one of the best players in the world. He was hurt in the first match against West Germany and came back only for the final, not fully fit. He scored first, and put the ball in the net again near the end to make it 3–3, but the goal was ruled offside. Hungarians have argued about that decision ever since.'],
    ],
    fits: 'West Germany had been banned from the World Cup of 1950 after the Second World War. For many West Germans, the win of 1954 was the first thing they could cheer since the war. Hungary’s great team broke up two years later, after a revolution against the Soviet Union was crushed. West Germany won again in 1974.',
    know: ['Austria beat Switzerland 7–5, the most goals in any World Cup match.'],
    place: 'Bern', day: '4 July 1954', final: 'West Germany 3, Hungary 2', scorer: 'Sándor Kocsis, Hungary, 11',
    remember: 'The Miracle of Bern, in Switzerland.',
  },
  1958: {
    text: 'The World Cup of 1958, in Sweden, was the first that Brazil won, and the first for Pelé, who was 17.',
    stories: [
      ['How Pelé became a star at 17', 'Pelé went to Sweden with a bad knee, and missed Brazil’s first two matches. Once he was in the team he scored the only goal against Wales, three against France in the semi-final and two in the final. The first of those two is still shown: he flicked the ball over a defender’s head and hit it before it landed. He wept when the match ended.'],
      ['Just Fontaine’s 13 goals', 'Just Fontaine of France scored 13 goals in six matches, which is still the most by anyone at one World Cup. His own boots had split, and he played in a pair lent to him by a teammate. France came third, their best result until they won in 1998.'],
      ['Four teams from the United Kingdom', 'England, Scotland, Wales and Northern Ireland all reached the World Cup of 1958, the only time that has happened. Wales and Northern Ireland did best, and got to the last eight. England had lost several players in the Munich air crash that February, which killed eight of the Manchester United team.'],
    ],
    fits: 'Brazil had never got over losing the World Cup of 1950 to Uruguay at home, and winning in 1958 made up for it. They are still one of the few teams to have won a World Cup on another continent. Most of the same players won again in Chile in 1962.',
    place: 'Solna, near Stockholm', day: '29 June 1958', final: 'Brazil 5, Sweden 2', scorer: 'Just Fontaine, France, 13',
    remember: 'Pelé at 17.',
  },
  1962: {
    text: 'The World Cup of 1962, in Chile, was won by Brazil for the second time running. Garrincha, their winger, was the star.',
    stories: [
      ['How Garrincha won it for Brazil', 'Pelé, already the most famous player in the world, tore a muscle in Brazil’s second match and played no more. Garrincha took over. He had been born with bent legs, one shorter than the other, and defenders couldn’t tell which way he’d go. He scored twice against England and twice against Chile. He was sent off in the semi-final, but was allowed to play in the final anyway.'],
      ['The violent match between Chile and Italy', 'Chile, the hosts, met Italy after Italian journalists had written rudely about their country. The match in Santiago was so violent that it’s called the Battle of Santiago. Two Italians were sent off, one after refusing to leave the pitch, and the police came on several times. Ken Aston, the English referee, later came up with the idea of yellow and red cards.'],
    ],
    fits: 'Chile had been hit in 1960 by the strongest earthquake ever recorded, and had to rebuild some of its plans, but the tournament went ahead. Brazil were the second team to win twice running, after Italy in 1934 and 1938, and nobody has done it since. England took the cup in 1966.',
    place: 'Santiago', day: '17 June 1962', final: 'Brazil 3, Czechoslovakia 1', scorer: 'Six players, with 4 each',
  },
  1966: {
    text: 'The World Cup of 1966, in England, is the only one that England have won. They beat West Germany 4–2 after extra time at Wembley.',
    stories: [
      ['Geoff Hurst’s three goals in the final', 'Geoff Hurst, who had only got into the team during the tournament, scored three goals in the final. The second of them, in extra time, hit the bar and bounced down. Tofiq Bahramov, the linesman, from Azerbaijan, said it had crossed the line, and it was given. People still argue about it. Hurst’s third came in the last seconds, as some of the crowd ran onto the pitch.'],
      ['The dog that found the stolen cup', 'The trophy was stolen from a stamp exhibition in London four months before the tournament. A week later a dog called Pickles found it, wrapped in newspaper, under a hedge in south London, while he was out for a walk with his owner. Pickles became famous, and was invited to the winners’ dinner.'],
      ['How North Korea beat Italy', 'North Korea were expected to lose every match. In Middlesbrough, where the local people had taken to them, they beat Italy 1–0 with a goal by Pak Doo-ik. In the next round they were 3–0 up on Portugal within 25 minutes. Then Eusébio, Portugal’s great striker, scored four goals, and Portugal won 5–3.'],
    ],
    fits: 'England were managed by Alf Ramsey, who had won the league with Ipswich in 1962, and the captain was Bobby Moore of West Ham. West Germany had their revenge in 1970, when they knocked England out. England’s women won the European title in 2022 and 2025, but the men have not won a big tournament since 1966.',
    know: ['“They think it’s all over. It is now” was said on television as the last goal went in.'],
    place: 'London', day: '30 July 1966', final: 'England 4, West Germany 2, after extra time', scorer: 'Eusébio, Portugal, 9',
    remember: '1066 and 1966.',
  },
  1970: {
    text: 'The World Cup of 1970, in Mexico, was won by Brazil for the third time, with a team that many people call the best ever.',
    stories: [
      ['Why Brazil’s team is so admired', 'Brazil won all six of their matches, with Pelé, Jairzinho, Tostão, Gérson and Rivellino all attacking. Jairzinho scored in every one. In the final they beat Italy 4–1. The fourth goal passed through most of the team before Pelé rolled the ball, almost without looking, into the path of the captain, Carlos Alberto, who hit it into the corner.'],
      ['Gordon Banks’s famous save', 'Brazil met England, the holders, in the heat of Guadalajara. Pelé headed the ball down hard towards the corner, and thought he had scored. Gordon Banks, England’s goalkeeper, threw himself across and scooped it over the bar. It’s often called the greatest save ever made. Brazil still won 1–0, and Pelé and Bobby Moore, England’s captain, swapped shirts at the end.'],
      ['What happened to the first trophy', 'The first trophy was called the Jules Rimet Cup, after the Frenchman who had started the tournament. Brazil were allowed to keep it for good, as the first team to win three. It was stolen in Rio de Janeiro in 1983 and has never been found. The thieves probably melted it down.'],
    ],
    fits: 'Pelé had now won three World Cups, in 1958, 1962 and 1970, more than any other player. It was the first to be shown in colour, and the first with yellow and red cards. Brazil then waited 24 years to win again, in 1994, and that time too they beat Italy.',
    place: 'Mexico City', day: '21 June 1970', final: 'Brazil 4, Italy 1', scorer: 'Gerd Müller, West Germany, 10',
  },
  1974: {
    text: 'The World Cup of 1974 was played in West Germany and won by West Germany. They beat the Netherlands, who had played the best football of the tournament.',
    stories: [
      ['How West Germany won the final', 'Johan Cruyff was the star of the Dutch team, whose players swapped places all over the pitch in a style called total football. In the final, in Munich, the Dutch passed the ball from the start until Cruyff was tripped in the penalty area. Johan Neeskens scored from the spot, before a German had touched the ball. Paul Breitner levelled with another penalty, and Gerd Müller scored the winner.'],
      ['When East Germany beat West Germany', 'West Germany and East Germany met in Hamburg in the first round. It was the only match the two countries ever played against each other as full national teams. East Germany won 1–0, with a goal by Jürgen Sparwasser. The defeat helped West Germany, who ended up in the easier half of the draw.'],
    ],
    fits: 'West Germany’s captain was Franz Beckenbauer, who won the cup again as manager in 1990. The Dutch lost the next final too, in 1978, and a third in 2010, and have still never won. In 1974 the winners were given a new trophy, the one still used, because Brazil had kept the old one in 1970.',
    place: 'Munich', day: '7 July 1974', final: 'West Germany 2, Netherlands 1', scorer: 'Grzegorz Lato, Poland, 7',
    remember: 'The Netherlands lost two finals running, both to the hosts.',
  },
  1978: {
    text: 'The World Cup of 1978 was held in Argentina while the army ruled the country, and Argentina won it for the first time.',
    stories: [
      ['How the army used the World Cup', 'Generals had seized power in Argentina in 1976. They used the World Cup to look good, while thousands of people who opposed them were taken away and killed. One of the prisons where people were tortured was about a mile from the stadium in Buenos Aires where the final was played. Prisoners said later that they could hear the crowd cheer.'],
      ['The 6–0 win that people doubted', 'Argentina had to beat Peru by four goals to reach the final instead of Brazil. They knew this before they started, because Brazil had already played. Argentina won 6–0. People have wondered ever since whether the match was fixed, and nothing has been proved.'],
      ['How Argentina won the final', 'Mario Kempes, the only player in Argentina’s squad who played abroad, scored twice in the final against the Netherlands, on a pitch covered in torn paper thrown by the crowd. In the last minute of normal time, with the score 1–1, Rob Rensenbrink of the Netherlands hit the post. Argentina won 3–1 in extra time.'],
    ],
    fits: 'Argentina had lost the first final, in 1930. This was their first win, and the second came in 1986 with Diego Maradona, who had been left out in 1978 because he was only 17. For the Dutch it was a second final lost in a row, after 1974. The generals fell from power in 1983.',
    place: 'Buenos Aires', day: '25 June 1978', final: 'Argentina 3, Netherlands 1, after extra time', scorer: 'Mario Kempes, Argentina, 6',
  },
  1982: {
    text: 'The World Cup of 1982, in Spain, was won by Italy for the third time. Paolo Rossi, their striker, scored six goals in the last three matches.',
    stories: [
      ['How Paolo Rossi won it for Italy', 'Paolo Rossi had been banned for two years over a scandal about fixed matches, and always said he was innocent. He came back only weeks before the World Cup, and didn’t score in his first four matches. Then he scored three against Brazil, the favourites, two in the semi-final against Poland, and the first in the final against West Germany.'],
      ['West Germany against France', 'West Germany and France drew 3–3 in the semi-final in Seville. France had led 3–1 in extra time. The German goalkeeper, Harald Schumacher, had crashed into Patrick Battiston of France and knocked him out, with teeth lost, and wasn’t even given a free kick against him. West Germany won on penalties. It was the first World Cup match settled that way.'],
      ['Northern Ireland beat the hosts', 'Northern Ireland, one of the smallest countries there, beat Spain 1–0 in Valencia, with a goal by Gerry Armstrong. They won their group, though they had a man sent off in that match. Norman Whiteside, who was 17, had already become the youngest player at any World Cup, younger than Pelé in 1958.'],
    ],
    fits: 'Italy had won twice in the 1930s, so this was their first cup for 44 years, and it put them level with Brazil on three. There were 24 teams for the first time, up from 16. Italy’s next win came in 2006, also soon after a scandal over fixed matches.',
    know: ['Italy’s captain, Dino Zoff, was 40, the oldest winner.'],
    place: 'Madrid', day: '11 July 1982', final: 'Italy 3, West Germany 1', scorer: 'Paolo Rossi, Italy, 6',
  },
  1986: {
    text: 'The World Cup of 1986, in Mexico, belonged to Diego Maradona, who led Argentina to their second title.',
    stories: [
      ['Maradona’s two goals against England', 'Diego Maradona, Argentina’s captain, scored twice against England in the quarter-final in Mexico City. For the first he punched the ball over the goalkeeper, Peter Shilton, and the referee didn’t see. He said it was scored partly by the hand of God. Four minutes later he ran from his own half past five English players and scored what was voted the goal of the century.'],
      ['How Argentina won the final', 'West Germany came back from 2–0 down in the final to make it 2–2, with ten minutes left. Three minutes later Diego Maradona, with several Germans round him, slid a pass through to Jorge Burruchaga, who ran on and scored the winner. Maradona had scored or made more than two thirds of Argentina’s goals.'],
    ],
    fits: 'Argentina and Britain had fought a war over the Falkland Islands in 1982, which gave the match with England an extra edge. Argentina lost the next final to West Germany, in 1990, and had to wait until 2022, and Lionel Messi, for a third cup. Mexico had stepped in as hosts when Colombia pulled out.',
    know: ['The Mexican wave got its name here.'],
    place: 'Mexico City', day: '29 June 1986', final: 'Argentina 3, West Germany 2', scorer: 'Gary Lineker, England, 6',
    remember: 'Mexico had it twice in 16 years: Pelé’s last, then Maradona’s.',
  },
  1990: {
    text: 'The World Cup of 1990, in Italy, was won by West Germany, in the last months before Germany became one country again.',
    stories: [
      ['How England lost, and Gazza cried', 'Paul Gascoigne, known as Gazza, was England’s young star. In the semi-final against West Germany in Turin he was given a yellow card, which meant that he would miss the final if England got there. He cried on the pitch. It ended 1–1, and England lost on penalties, when Stuart Pearce and Chris Waddle missed. The match helped to make football fashionable in England again.'],
      ['Cameroon shock the holders', 'Argentina, the holders, with Diego Maradona, lost the opening match 1–0 to Cameroon, who finished with nine men. Roger Milla, who was 38 and had been talked out of retirement by Cameroon’s president, then scored four goals as a substitute, and danced by the corner flag after each. Cameroon were the first African team to reach the last eight.'],
      ['How West Germany won the final', 'Argentina had got to the final by winning twice on penalties, and lost it 1–0 to West Germany. Two of their players were sent off, the first ever in a final. Andreas Brehme scored with a penalty five minutes from the end. Diego Maradona was in tears.'],
    ],
    fits: 'The same two teams had met in the final of 1986, which Argentina won. Franz Beckenbauer, their manager, had been captain in 1974. East and West Germany were united three months later, and the united team won in 2014. So few goals were scored in 1990 that goalkeepers were soon stopped from picking up passes from their own team.',
    know: ['Nessun Dorma, sung by Pavarotti, was the BBC’s theme.'],
    place: 'Rome', day: '8 July 1990', final: 'West Germany 1, Argentina 0', scorer: 'Salvatore Schillaci, Italy, 6',
  },
  1994: {
    text: 'The World Cup of 1994, in the United States, was won by Brazil, in the first final to be settled on penalties.',
    stories: [
      ['How Italy lost the shoot-out', 'Roberto Baggio, Italy’s best player, had scored five goals to get his team to the final, near Los Angeles. Neither side scored in two hours of great heat. In the shoot-out Baggio had to score to keep Italy in it, and he hit the ball over the bar. He said later that it stayed with him for years.'],
      ['Why Maradona was sent home', 'Diego Maradona, Argentina’s captain in 1986 and 1990, was back at 33, and scored against Greece with a shot that he celebrated by shouting into a camera. A few days later he failed a drugs test and was sent home. He never played for Argentina again.'],
      ['The player killed after an own goal', 'Andrés Escobar, a defender for Colombia, put the ball into his own net against the United States, and Colombia were knocked out. Ten days later he was shot dead outside a nightclub in Medellín, back at home. His death shocked the whole of football.'],
    ],
    fits: 'Brazil had last won in 1970, also against Italy, so this ended a wait of 24 years. The United States had been given the tournament partly to help football grow there, and a new league began in 1996. Brazil reached the next two finals as well, losing in 1998 and winning in 2002.',
    know: ['Salenko scored five in one match, a record.', 'More people went to it than to any other until 2026, though there were only 24 teams.'],
    place: 'Pasadena, near Los Angeles', day: '17 July 1994', final: 'Brazil 0, Italy 0. Brazil won 3–2 on penalties', scorer: 'Hristo Stoichkov, Bulgaria, and Oleg Salenko, Russia, 6 each',
  },
  1998: {
    text: 'The World Cup of 1998, in France, was won by the hosts, for the first time. Zinedine Zidane scored twice in the final.',
    stories: [
      ['How France won the final', 'Zinedine Zidane, the son of Algerian parents, had been sent off early in the tournament for stamping on an opponent, and had missed two matches. In the final, in Paris, he scored two headers from corners before half-time, and France beat Brazil 3–0. That night more than a million people filled the Champs-Élysées, and his face was lit up on the Arc de Triomphe.'],
      ['What happened to Ronaldo?', 'Ronaldo of Brazil, who was 21, was the best striker in the world. On the afternoon of the final he had a fit in his hotel room. His name was left off the team sheet, then put back shortly before the match. He played, but was hardly in it. There were inquiries in Brazil, and nobody has fully explained it.'],
      ['How England went out', 'England met Argentina in the last 16. Michael Owen, who was 18, ran from the halfway line to score one of England’s best goals. Then David Beckham, lying on the ground after a foul, kicked out at Diego Simeone and was sent off. England lost on penalties, and Beckham was blamed for months.'],
    ],
    fits: 'The World Cup was a French idea, thought up by Jules Rimet in the 1920s, but France had never won it. The team’s mix of backgrounds was praised as a picture of modern France. France won the European title too in 2000, then went out of the World Cup of 2002 without scoring. They won their second cup in 2018.',
    know: ['It was the first with 32 teams.'],
    place: 'Saint-Denis, near Paris', day: '12 July 1998', final: 'France 3, Brazil 0', scorer: 'Davor Šuker, Croatia, 6',
  },
  2002: {
    text: 'The World Cup of 2002, in Japan and South Korea, was the first in Asia and the first shared by two countries. Brazil won it for the fifth time.',
    stories: [
      ['How Ronaldo won it for Brazil', 'Ronaldo, Brazil’s striker, had been ill on the day of the final in 1998, and had then missed most of two years with a wrecked knee. In 2002 he scored eight goals. Both of Brazil’s in the final were his, against Germany in Yokohama. The first came when Oliver Kahn, the German goalkeeper, who had been the best in the tournament, dropped the ball at his feet.'],
      ['How South Korea reached the last four', 'South Korea had never won a World Cup match before 2002. At home, coached by Guus Hiddink from the Netherlands, they beat Poland, Portugal, Italy and Spain and reached the last four. Millions of people in red filled the streets. Italy and Spain both complained bitterly about the referees.'],
    ],
    fits: 'The tournament opened with a shock: France, the holders, lost to Senegal, who were playing in their first World Cup, and went home without scoring. Brazil had now been in three finals running, 1994, 1998 and 2002. It was their fifth win, more than anyone else, and they haven’t been back to a final since.',
    know: ['Hakan Şükür of Turkey scored after 11 seconds, the fastest goal there’s been.'],
    place: 'Yokohama, Japan', day: '30 June 2002', final: 'Brazil 2, Germany 0', scorer: 'Ronaldo, Brazil, 8',
    remember: 'Five wins for Brazil, more than anyone.',
  },
  2006: {
    text: 'The World Cup of 2006, in Germany, was won by Italy on penalties. It’s remembered most for Zinedine Zidane, the French captain, who was sent off in the final.',
    stories: [
      ['Why Zidane was sent off', 'Zinedine Zidane had said he would retire after the World Cup, and he had led France to the final almost on his own. He scored early on, with a cheeky penalty chipped in off the bar. Then in extra time Marco Materazzi, an Italian defender, said something about his sister. Zidane turned and butted him in the chest, was sent off, and walked past the trophy on his way out.'],
      ['How Italy won it after a scandal', 'In the weeks before the World Cup, some of Italy’s biggest clubs were found to have leaned on referees, and Juventus were later put down a division. Several of Italy’s players came from those clubs. The team pulled together under Marcello Lippi, let in only two goals all tournament, and won the shoot-out in Berlin 5–3. Fabio Grosso scored the last penalty.'],
    ],
    fits: 'Italy had lost a World Cup final on penalties in 1994, so this put that right, and gave them a fourth cup, one behind Brazil. They have hardly been back since: they went out early in 2010 and 2014, and then failed to qualify for the next three. Germany, as hosts, came third, and won in 2014.',
    know: ['Portugal and the Netherlands had four players sent off in one match, called the Battle of Nuremberg.'],
    place: 'Berlin', day: '9 July 2006', final: 'Italy 1, France 1. Italy won 5–3 on penalties', scorer: 'Miroslav Klose, Germany, 5',
  },
  2010: {
    text: 'The World Cup of 2010, in South Africa, was the first in Africa. Spain won it for the first time.',
    stories: [
      ['How Spain won it', 'Spain lost their first match, to Switzerland, and people wrote them off. Then they won each of their four knockout matches 1–0, passing the ball until the other team tired. In the final, in Johannesburg, the Dutch tried to kick them out of their rhythm, and one Dutchman was sent off. Andrés Iniesta scored four minutes from the end of extra time.'],
      ['Nelson Mandela and the World Cup', 'South Africa had been shut out of world football for decades because of apartheid, the system that kept black and white people apart. Nelson Mandela, who had become its first black president in 1994, helped to win the tournament for his country. He was 91, and was driven round the pitch before the final, wrapped up against the cold. Siphiwe Tshabalala had scored the first goal of the tournament for South Africa.'],
      ['The handball that stopped Ghana', 'Ghana were on the point of becoming the first African team to reach the last four. In the last minute of extra time Luis Suárez of Uruguay stopped a certain goal with his hands, and was sent off. Asamoah Gyan hit the bar with the penalty, and Uruguay won the shoot-out.'],
    ],
    fits: 'Spain had been known for failing at World Cups. They were European champions in 2008, world champions in 2010 and European champions again in 2012, which no team had done before. In 2014 they went out in the first round. They won their second World Cup in 2026.',
    know: ['The noise of plastic trumpets called vuvuzelas went on all through.', 'An octopus called Paul guessed the winner of all eight matches he was asked about.'],
    place: 'Johannesburg', day: '11 July 2010', final: 'Spain 1, Netherlands 0, after extra time', scorer: 'Four players, with 5 each',
    remember: 'Spain were European champions before and after it, too.',
  },
  2014: {
    text: 'The World Cup of 2014, in Brazil, was won by Germany, who beat the hosts 7–1 in the semi-final.',
    stories: [
      ['How Germany beat Brazil 7–1', 'Brazil met Germany in the semi-final in Belo Horizonte without Neymar, their star, who had broken a bone in his back, and Thiago Silva, their captain, who was banned. Germany were 5–0 up after 29 minutes, with four of the goals in six minutes. People in the crowd wept. It was Brazil’s worst defeat ever at home, and Brazilians still say “seven–one” for a disaster.'],
      ['How Germany won the final', 'Mario Götze came on as a substitute near the end of the final against Argentina in Rio de Janeiro. Joachim Löw, Germany’s manager, is said to have told him to show the world he was better than Lionel Messi. In extra time Götze took a cross on his chest and scored the only goal. Messi was named the best player of the tournament, and looked miserable as he collected the prize.'],
      ['Why Luis Suárez was banned', 'Luis Suárez of Uruguay bit Giorgio Chiellini, an Italian defender, on the shoulder in a group match. The referee missed it, but the cameras didn’t. It was the third time Suárez had bitten an opponent, and he was banned from all football for four months.'],
    ],
    fits: 'The World Cup of 2014 was Germany’s fourth, and the first since East and West were united in 1990. No European team had won in the Americas before. For Brazil it was a second World Cup lost at home, after 1950. Germany, like several holders before them, went out in the first round of the next, in 2018.',
    know: ['Miroslav Klose scored his 16th World Cup goal, then a record.'],
    place: 'Rio de Janeiro', day: '13 July 2014', final: 'Germany 1, Argentina 0, after extra time', scorer: 'James Rodríguez, Colombia, 6',
    remember: 'Germany beat Brazil 7–1, a score that nobody in Brazil forgets.',
  },
  2018: {
    text: 'The World Cup of 2018, in Russia, was won by France, with a young team led by the 19-year-old Kylian Mbappé.',
    stories: [
      ['How Kylian Mbappé became a star', 'Kylian Mbappé, who had grown up in a suburb of Paris, ran past Argentina’s whole defence to win a penalty in the last 16, and then scored twice. He scored again in the final, in Moscow, where France beat Croatia 4–2. Only Pelé, in 1958, had scored in a final as a teenager before him.'],
      ['How Croatia reached the final', 'Croatia, a country of about four million people, reached the final by playing extra time three times running, and winning two of those matches on penalties. Luka Modrić, their captain, had grown up as a refugee during the war of the 1990s. He was named the best player of the tournament.'],
      ['How England did', 'England, managed by Gareth Southgate, won a World Cup shoot-out for the first time, against Colombia. Southgate had missed the penalty that knocked England out of the European Championship in 1996. England reached the last four, for the first time since 1990, and lost to Croatia. Harry Kane was the tournament’s top scorer.'],
    ],
    fits: 'Didier Deschamps, who managed France, had been their captain when they won in 1998. Only Mário Zagallo of Brazil and Franz Beckenbauer of Germany had won it both as player and as manager. France reached the next final too, in 2022, and lost to Argentina on penalties.',
    know: ['Germany, the holders, finished last in their group.', 'Video referees were used for the first time.'],
    place: 'Moscow', day: '15 July 2018', final: 'France 4, Croatia 2', scorer: 'Harry Kane, England, 6',
    remember: 'France won 20 years apart: 1998 and 2018.',
  },
  2022: {
    text: 'The World Cup of 2022, in Qatar, was the one that Lionel Messi won at last. Argentina beat France on penalties, in a final often called the best ever.',
    stories: [
      ['How Argentina won the final', 'Lionel Messi, Argentina’s captain, was 35 and in his fifth World Cup. With ten minutes of the final left, Argentina led 2–0. Then Kylian Mbappé of France scored twice in under two minutes. In extra time Messi scored, and Mbappé made it 3–3 with his third. Emiliano Martínez, Argentina’s goalkeeper, saved with his leg in the last seconds, and Argentina won the shoot-out.'],
      ['How Morocco reached the last four', 'Morocco beat Belgium, Spain and Portugal, and were the first team from Africa, and from the Arab world, to reach the last four. Players danced on the pitch with their mothers. They lost to France in the semi-final.'],
      ['Why it was played in winter', 'Qatar, a small, rich country in the Gulf, was a much argued-over choice. It’s so hot in summer that the tournament was moved to November and December, for the first time. Many of the migrant workers who built the stadiums and roads had been badly treated, and some had died. It was the first World Cup in an Arab country.'],
    ],
    fits: 'Argentina had last won in 1986 with Diego Maradona, who died in 2020, two years before this third cup. They had started badly, losing their first match to Saudi Arabia. France had been trying to be the first team since Brazil in 1962 to win twice running. Argentina tried the same in 2026, and lost the final to Spain.',
    place: 'Lusail', day: '18 December 2022', final: 'Argentina 3, France 3. Argentina won 4–2 on penalties', scorer: 'Kylian Mbappé, France, 8',
  },
  2026: {
    text: 'The World Cup of 2026 was shared by the United States, Canada and Mexico. Spain won it for the second time, beating Argentina in extra time.',
    stories: [
      ['The biggest World Cup so far', 'This World Cup had 48 teams, up from 32, and was the first to be held in three countries. There were 104 matches, 40 more than in 2022, spread over 16 cities from Vancouver to Mexico City. The Azteca stadium in Mexico City, used in 1970 and 1986, became the first to be part of three World Cups.'],
      ['How Spain won the final', 'Spain and Argentina met in the final on 19 July 2026, near New York. Argentina had won the last World Cup, in 2022, and were trying to win twice running, which nobody has done since Brazil in 1962. There were no goals in normal time. Spain scored the only one in extra time, just as they had in their first final, in 2010.'],
    ],
    fits: 'Spain had won the European title in 2024, so they now held both. Only a few teams have managed that, and Spain themselves did it first with their wins of 2008 and 2010. Kylian Mbappé of France was the top scorer, as he had been in 2022. The next World Cup, in 2030, is to be held mainly in Spain, Portugal and Morocco, 100 years after the first.',
    place: 'East Rutherford, near New York', day: '19 July 2026', final: 'Spain 1, Argentina 0, after extra time', scorer: 'Kylian Mbappé, France, 10',
    remember: 'Spain’s two wins were both 1–0, after extra time.',
  },
};
