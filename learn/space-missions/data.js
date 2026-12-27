// The space missions learning page: what to say about each mission in the quiz (quizzes/space-missions/data.js), by its id.
//
//   text      a short summary, in our own words
//   launched  when it left
//   ended     when it landed, arrived or stopped
//   stories   what to know about it, in full: [title, text]
//   fits      what came before it and what it led to
//   know      facts worth knowing that the stories leave out (optional)
//   remember  a way to remember it, if there’s a good one
//
// After a change: npm run check-learn

export const MISSIONS = {
  'sputnik-1': {
    text: 'Sputnik 1 was the first satellite, a ball the size of a beach ball, with four aerials. It went round the Earth in 96 minutes, and anyone with a radio could hear it beep. America got a terrible fright.',
    stories: [
      ['How it was built in a hurry', 'Sergei Korolev, who ran the Soviet rocket programme, had been working on a big satellite full of instruments. It was late, and he was afraid that the Americans would be first. So his team put together a polished ball with a radio and batteries in a few weeks. Korolev’s name was a state secret until he died. When the Nobel committee asked who had built Sputnik, the Soviet leader said that it was the whole people.'],
      ['Why it frightened America', 'People stood in their gardens to look for it, though what most of them saw was the rocket behind it. The beep was on every radio news. Americans had thought that they were far ahead, and now a Soviet rocket had gone over their heads. If it could carry a satellite it could carry a bomb. Schools were told to teach more science, and NASA was set up the next year.'],
    ],
    fits: 'Sputnik 1 was the start of the Space Age. Sputnik 2, with a dog on board, followed only a month later. The first American try, in December 1957, blew up on the launch pad and was called Flopnik. The race that Sputnik began went on for 12 years, until Apollo 11 landed on the Moon.',
    launched: '4 October 1957', ended: 'Burned up after three months',
    remember: 'Sputnik means travelling companion.',
  },
  'sputnik-2': {
    text: 'Sputnik 2 carried Laika, a stray from the streets of Moscow and the first animal to go round the Earth. There was no plan to bring her back.',
    stories: [
      ['Why it was built in four weeks', 'The Soviet leader, Nikita Khrushchev, had been delighted by the fuss over Sputnik 1 and wanted another surprise for the 40th birthday of the Russian Revolution, on 7 November 1957. That left Sergei Korolev’s team under four weeks. They worked from rough sketches. There was no time to work out how to get a spacecraft home.'],
      ['Laika, the dog on board', 'Strays were chosen because they were used to cold and hunger. Laika, whose name means Barker, was small, calm and about three. One of the scientists took her home to play with his children before the flight, as he wanted to do something nice for her. The Soviets said that she had lived for days. In 2002 it came out that she had died of heat and fear within hours. “We shouldn’t have done it,” one of them said later.'],
    ],
    fits: 'Sputnik 2 showed that a living thing could survive the launch, which was the step before sending a person. In 1960 two other dogs, Belka and Strelka, went up and came home safely, and one of Strelka’s puppies was given to President Kennedy’s daughter. Yuri Gagarin flew the next year. A small statue of Laika on a rocket stands in Moscow.',
    launched: '3 November 1957', ended: 'Burned up in April 1958',
  },
  'luna-2': {
    text: 'Luna 2 was a Soviet craft that flew for a day and a half and hit the Moon near the Sea of Serenity, the first thing from Earth ever to reach another world.',
    stories: [
      ['How it hit the Moon', 'Luna 1 had been aimed at the Moon in January 1959 and missed by about 3,700 miles. Luna 2 didn’t. On the way it let out a cloud of orange gas so that astronomers could see it. Its radio stopped dead on 14 September at the very moment that the Soviets had said it would. Jodrell Bank, the big radio telescope near Manchester, had listened all the way and could prove it.'],
      ['The Soviet badges it carried', 'Inside Luna 2 was a metal ball made of small five-sided badges with the Soviet arms on them, meant to scatter over the ground. Nikita Khrushchev, the Soviet leader, flew to America the next day for a visit, and smiled as he gave President Eisenhower a copy. It’s now in a museum in Kansas.'],
    ],
    fits: 'Luna 2 came two years after Sputnik 1, the first satellite. Three weeks later Luna 3 went behind the Moon and sent back the first blurred pictures of the far side. Landing gently was much harder, and wasn’t done until Luna 9 in 1966. The Americans didn’t hit the Moon until 1962.',
    launched: '12 September 1959', ended: 'Hit the Moon on 14 September',
  },
  'vostok-1': {
    text: 'Vostok 1 carried Yuri Gagarin, a Soviet pilot, the first person in space. He went once round the Earth, in 108 minutes, and landed by parachute in a field. He was 27.',
    stories: [
      ['Gagarin’s launch', 'Gagarin was a carpenter’s son from a village that the Germans had occupied in the war. He was short, which helped, as the capsule was tiny. On 12 April 1961, as the rocket left the ground, he called out “Poyekhali!”, off we go. Nobody knew if a person could think in space, so the controls were locked, and the code was in an envelope. He’d been told it anyway.'],
      ['How he landed', 'On the way back part of the craft didn’t come away, and it tumbled wildly until the straps burned through. At 7 kilometres Gagarin was thrown out and came down on his own parachute. The Soviets kept that quiet, because the rules for records said that a pilot had to land with his craft. Anna Takhtarova, a farmer, and her granddaughter saw a figure in orange and began to back away. “Don’t be afraid,” he said, “I’m a Soviet citizen like you.”'],
    ],
    fits: 'Vostok 1 flew three and a half years after Sputnik 1, the first satellite. The Americans sent Alan Shepard up for 15 minutes three weeks later, and John Glenn went into orbit the next year. In between, President Kennedy promised to put a man on the Moon. Gagarin was the most famous man in the world, too precious to risk again. He died in a plane crash in 1968, aged 34.',
    launched: '12 April 1961', ended: 'Landed the same day',
    remember: 'Yuri Gagarin was the first person in space, and John Glenn the first American in orbit.',
  },
  'friendship-7': {
    text: 'Friendship 7 carried John Glenn, the first American to go into orbit. He went round three times. A warning light said that his heat shield was loose, and he had to come down without knowing if it was true. It wasn’t.',
    stories: [
      ['The woman who checked the sums', 'A computer had worked out the path of the flight, but computers were new and Glenn didn’t trust them. “Get the girl to check the numbers,” he said. The girl was Katherine Johnson, a black mathematician of 43 who worked in a separate office because of her colour. She did it all by hand in a day and a half. The film Hidden Figures tells the story.'],
      ['The heat shield scare', 'On the second time round a signal said that the heat shield might be coming off. Without it he’d burn. Glenn wasn’t told at first, but he guessed from the questions. They had him keep the rockets strapped on over the shield, in the hope that they’d hold it. He saw burning lumps fly past the window. “That’s a real fireball outside,” he said. The signal had been a faulty switch.'],
    ],
    fits: 'Yuri Gagarin, from the Soviet Union, had been the first person in orbit ten months before, and this flight made Americans feel that they were back in the race. Four million people came to Glenn’s parade in New York. He became a senator, and in 1998 he went up again on a space shuttle at 77, the oldest person in orbit until then. The Moon landings came seven years after his first flight.',
    launched: '20 February 1962', ended: 'Landed the same day',
  },
  'vostok-6': {
    text: 'Vostok 6 carried Valentina Tereshkova, the first woman in space. She was a Soviet textile worker who parachuted for fun, and spent nearly three days up there, longer than all the Americans until then put together.',
    stories: [
      ['Who Valentina Tereshkova was', 'Tereshkova’s father, a tractor driver, was killed in the war, and she went to work in a mill. She was chosen from more than 400 women because she could use a parachute and came from the right sort of family. She wasn’t allowed to tell her mother, who thought she was at a parachute camp and heard about it on the radio. Her call sign was Chaika, Seagull.'],
      ['What went wrong on the flight', 'Soon after she went up in June 1963 Tereshkova saw that the craft had been set to climb away from the Earth instead of coming down. She told the ground, and they sent new numbers. She was asked to keep it to herself, and did for more than 40 years. She was sick and sore, and hit her nose when she landed. Villagers gave her a meal of potatoes and onions.'],
    ],
    fits: 'Valentina Tereshkova flew two years after Yuri Gagarin, and at 26 is still the youngest woman to have been in orbit, and the only one to go alone. It was 19 years before another woman went, Svetlana Savitskaya, also Soviet. Sally Ride was the first American woman, in 1983. Helen Sharman, the first Briton in space, went to the Soviet space station Mir in 1991.',
    launched: '16 June 1963', ended: 'Landed on 19 June',
    remember: 'Her call sign was Seagull.',
  },
  'voskhod-2': {
    text: 'Voskhod 2 was the flight on which Alexei Leonov, a Soviet cosmonaut, made the first spacewalk. He floated outside for 12 minutes. His suit blew up like a balloon, and he had to let air out to get back in.',
    stories: [
      ['The first spacewalk', 'On 18 March 1965 Leonov pushed off on the end of a five-metre line, high over the Black Sea. When it was time to go back his suit had swelled so much that his hands had come out of the gloves and he didn’t fit in the hatch. Without telling anyone he opened a valve and let half the air out. He felt the first pins and needles of the bends, and went in head first. He’d lost 6 kilograms in sweat.'],
      ['Lost in a snowy forest', 'When it was time to come home, the automatic landing failed. Leonov and his commander, Pavel Belyayev, brought it down by hand, 240 miles off course, in thick forest in the Urals. It was well below freezing, the hatch had blown off, and there were wolves and bears about. Rescuers dropped brandy, an axe and warm clothes. They spent two nights there, and then skied out.'],
    ],
    fits: 'Ed White, an American, made a spacewalk less than three months later and enjoyed it so much that he had to be ordered in. The Soviets had few great firsts with people on board after this, until they put up the first space station in 1971. Leonov was picked to be the first Soviet on the Moon, and never went. In 1975 he shook hands with American astronauts in orbit, on the joint flight called Apollo-Soyuz.',
    know: ['He took crayons with him, and drew the sunrise.'],
    launched: '18 March 1965', ended: 'Landed the next day',
  },
  'luna-9': {
    text: 'Luna 9 was a Soviet craft that made the first soft landing on the Moon. It bounced down in an airbag and opened like a flower. It showed that a spacecraft wouldn’t sink into the dust.',
    stories: [
      ['How it landed softly', 'Eleven Soviet craft had tried to land gently and failed. Some missed the Moon and some hit it. Some scientists thought that it was covered in dust so deep that anything would sink out of sight. On 3 February 1966 Luna 9 dropped a ball about the size of a big football, padded with airbags. It rolled to a stop, and four petals opened and set it upright.'],
      ['How a British newspaper got the first picture', 'Jodrell Bank, the radio telescope near Manchester, was listening. Somebody noticed that the signals sounded like the machines newspapers used to send pictures by wire. They borrowed one from the Daily Express. Out came a view of the ground on the Moon, stones and all. The paper printed it before the Soviets had shown it to their own people, and they weren’t pleased.'],
    ],
    fits: 'An earlier Soviet craft, Luna 2, had been crashed on the Moon in 1959. Four months after Luna 9 the Americans landed Surveyor 1, which was better and sent back 11,000 pictures. Now both sides knew that the ground would hold. Three years later Neil Armstrong stood on it. The trick of landing in airbags was used again on Mars in 1997, with the American rover Sojourner.',
    launched: '31 January 1966', ended: 'Landed on 3 February',
  },
  'apollo-8': {
    text: 'Apollo 8 took three Americans, Frank Borman, Jim Lovell and Bill Anders, ten times round the Moon at Christmas in 1968. They were the first people to see the far side, and the whole Earth at once.',
    stories: [
      ['Why it was sent to the Moon early', 'Apollo 8 was meant to be a test close to the Earth. But the lander was late, and the CIA had heard that the Soviets might send men round the Moon first. In August 1968 NASA decided to go all the way. The rocket had flown only twice, and the second time it had shaken badly. Borman’s wife had quietly begun to write his funeral speech.'],
      ['The famous photo of the Earth', 'On the fourth time round, Bill Anders looked up and saw the Earth coming over the grey edge of the Moon. “Oh my God, look at that picture over there!” he said, and called for colour film. The photo has been on stamps and posters ever since, and helped to start the first Earth Day. “We came all this way to explore the Moon,” Anders said, “and the most important thing is that we discovered the Earth.”'],
      ['The broadcast on Christmas Eve', 'On Christmas Eve 1968, as they went round the Moon, about a billion people heard the crew read the start of Genesis, “In the beginning God created the heaven and the earth”. It had been a terrible year for America, with the murders of Martin Luther King and Robert Kennedy and the war in Vietnam. Somebody sent the crew a telegram: “You saved 1968.”'],
    ],
    fits: 'Three astronauts had died in a fire on the ground in Apollo 1, less than two years before. Apollo 8 won the race to the Moon in all but name, and Apollo 11 landed seven months later. Jim Lovell went back on the unlucky Apollo 13. Nobody had ever left the pull of the Earth behind until this flight.',
    launched: '21 December 1968', ended: 'Splashed down on 27 December',
    remember: 'Eight went round it, and Eleven landed.',
  },
  'apollo-11': {
    text: 'On Apollo 11 the Americans Neil Armstrong and Buzz Aldrin became the first people to walk on the Moon, for two and a half hours, while Michael Collins went round above them.',
    stories: [
      ['How they landed', 'On 20 July 1969 alarms went off as the lander, the Eagle, went down. The computer had too much to do. Then Armstrong saw that it was taking them into a crater full of boulders. He took over and flew on, looking for somewhere flat, with less than a minute’s fuel left. “Houston, Tranquility Base here. The Eagle has landed.” His heart was beating at 150 a minute.'],
      ['The first steps on the Moon', 'About 600 million people were watching when Armstrong stepped off the ladder. “That’s one small step for man,” he said, “one giant leap for mankind.” He always said that he’d meant “a man”. Aldrin called the view “magnificent desolation”. They put up a flag, set out some experiments and picked up 21 kilograms of rock. Nearly every photo is of Aldrin, because Armstrong had the camera.'],
      ['How they nearly couldn’t leave', 'When Armstrong and Aldrin got back into the lander they found that the switch for the engine that would take them home had snapped off. Aldrin pushed it in with a felt-tip pen. Meanwhile Michael Collins had been going round behind the Moon, further from other people than anyone had ever been. President Nixon had a speech ready in case they never came back.'],
    ],
    fits: 'President Kennedy had promised in 1961 to land a man on the Moon before the end of the 1960s, when America had spent 15 minutes in space, and it was done with five months to spare. The Soviet Union’s own Moon rocket had blown up less than three weeks before. Five more landings followed, and the last was Apollo 17 in 1972. The plaque they left says: “We came in peace for all mankind.”',
    launched: '16 July 1969', ended: 'Landed on 20 July, home on 24 July',
    know: ['The famous photo of a bootprint in the dust shows Buzz Aldrin’s, and he’s also the astronaut in the best-known picture from the Moon.'],
  },
  'apollo-13': {
    text: 'Apollo 13 was meant to land three Americans on the Moon. A tank blew up on the way. The three lived in the lander, meant for two, went round the Moon and got home alive.',
    stories: [
      ['The explosion', 'Two days out, on 13 April 1970, Jack Swigert was asked to stir the oxygen tanks. There was a bang. A bare wire had set light to one of them. Jim Lovell, the commander, looked out of the window and saw their oxygen streaming off into space. “Houston, we’ve had a problem,” he said. The Moon landing was off, and now it was a matter of getting home.'],
      ['How they kept the air safe to breathe', 'After the explosion the three men moved into the lander and switched off nearly everything. It was close to freezing, and wet, and they had a cup of water a day each. The air was slowly filling with the carbon dioxide they breathed out, and the spare filters were square when the holes were round. Engineers on the ground made something that fitted, from plastic bags, a sock, cardboard and tape, and told them how.'],
      ['The journey back to Earth', 'Coming down through the air always cuts off the radio for about three minutes. This time it went on for more than four. Nobody in Houston spoke. Then the parachutes came out on the screens. Fred Haise, the third man, had a fever, and all of them had lost weight. NASA called it a successful failure.'],
    ],
    fits: 'Apollo 13 was to have been the third landing, after Apollo 11 and Apollo 12, and hardly any television stations had bothered to show it until things went wrong. It held the record for the furthest that people had been from Earth until Artemis II in 2026. Tom Hanks played Lovell in the film of 1995, and Lovell himself has a tiny part in it.',
    launched: '11 April 1970', ended: 'Splashed down on 17 April',
    remember: 'Unlucky 13, launched at 13:13 in Houston.',
  },
  'apollo-17': {
    text: 'Apollo 17 was the last of the six landings on the Moon. The Americans Gene Cernan and Harrison Schmitt, the only scientist to go, drove about in a car for three days, while Ron Evans stayed above.',
    stories: [
      ['The only scientist to walk on the Moon', 'All the others who went to the Moon had been pilots. Harrison Schmitt was a geologist who’d taught them about rocks, and scientists fought to get him on the last trip. He was like a child in a sweet shop. On the second day he shouted that he’d found orange soil. It turned out to be tiny beads of glass from a volcano, 3.6 billion years old.'],
      ['Driving about on the Moon', 'Gene Cernan knocked off part of the car’s mudguard with a hammer, and the wheels threw sharp dust over everything. They mended it with four maps and some tape. They drove about 22 miles in all, further than anyone else on the Moon, and brought home 110 kilograms of rock. The two of them sang as they skipped about.'],
      ['The last person to leave', 'Before he climbed the ladder on 14 December 1972 Cernan knelt and wrote his daughter’s initials, TDC, in the dust, where they’ll last for thousands of years. “We leave as we came and, God willing, as we shall return, with peace and hope for all mankind,” he said. He’d expected others to follow within a few years.'],
    ],
    fits: 'Three more landings had been planned and were cancelled to save money. Twelve people have walked on the Moon, all of them American men, all between 1969 and 1972. Nobody went near it again until Artemis II flew round it in 2026. On the way out this crew took the Blue Marble, the famous photo of the whole Earth.',
    launched: '7 December 1972', ended: 'Splashed down on 19 December',
  },
  'chang-e-4': {
    text: 'Chang’e 4 was a Chinese craft, and the first to land on the far side of the Moon. The far side never faces the Earth, so China first had to put a satellite beyond the Moon to pass on messages.',
    stories: [
      ['How to land on the far side', 'The Moon turns once each time it goes round us, so the same face is always towards us. The far side isn’t dark, only hidden from us. Radio can’t get there, so landing on it was something no one had dared to try. China sent up a satellite called Queqiao, magpie bridge, after a story in which magpies make a bridge across the sky for two lovers. Then it landed in a huge old crater on 3 January 2019.'],
      ['The rover and the first plant', 'A rover called Yutu-2, Jade Rabbit, rolled out and went on working for years, far longer than any other on the Moon. In the lander was a small sealed tin with cotton, potato and other seeds, yeast and fly eggs. A cotton seed sprouted, the first green shoot on another world. The night came, at –190°C, and it died after nine days.'],
    ],
    fits: 'Chang’e 4 was the fourth in a line of Chinese Moon craft named after the goddess Chang’e, who drank a magic potion and floated up to the Moon. Chang’e 5 brought rock home in 2020 and Chang’e 6 brought some from the far side in 2024, both firsts for this century. China plans to land people there by 2030.',
    launched: '7 December 2018', ended: 'Landed on 3 January 2019',
    remember: 'Chang’e is the Chinese goddess of the Moon.',
  },
  'chandrayaan-3': {
    text: 'Chandrayaan-3 made India the fourth country to land on the Moon, days after a Russian craft had crashed trying. It came down nearer to the south pole than anyone had before.',
    stories: [
      ['Why this landing mattered so much', 'In 2019 Chandrayaan-2’s lander had crashed in its last minutes, and the head of the space agency had wept on the prime minister’s shoulder. This time engineers looked at everything that could go wrong, with stronger legs, more fuel and a bigger place to land in. On 23 August 2023 more than eight million people watched on YouTube at once. The control room, full of women in bright saris, went wild.'],
      ['What the rover did', 'A rover called Pragyan, wisdom, rolled down a ramp. It found sulfur in the ground near the pole and measured the heat just under the surface. Then the Sun went down for two weeks, and at –200°C neither it nor the lander, Vikram, woke up again. Nobody had expected them to. The whole thing cost about 75 million dollars, less than many films about space.'],
    ],
    fits: 'The Soviet Union, the United States and China had landed before India. The first Chandrayaan, in 2008, had helped to find water on the Moon. Everyone wants the south pole, because there’s ice in its dark craters that could be turned into water, air and fuel for people who live there. Japan became the fifth country to land, in January 2024, though its craft tipped on its nose.',
    launched: '14 July 2023', ended: 'Landed on 23 August 2023',
    remember: 'Chandrayaan means Moon craft.',
  },
  'artemis-ii': {
    text: 'On Artemis II four people flew round the Moon and back in ten days, further from Earth than anyone before. They were the first to go near it since 1972.',
    stories: [
      ['Who was on board', 'Reid Wiseman was the commander. Victor Glover was the first black person to go so far, and Christina Koch, who had already spent 328 days in space, was the first woman. Jeremy Hansen, a Canadian on his first flight, was the first person who wasn’t American. They called their craft Integrity.'],
      ['The flight round the Moon', 'The four went up from Florida on 1 April 2026, after leaks and repairs had put it off more than once. They didn’t go into orbit round the Moon or land. They swung behind it and let its pull throw them back towards home, much as the American craft Apollo 13 had done in 1970. That took them further from Earth than Apollo 13 had been, which was the record until then. They came down in the Pacific on 10 April.'],
    ],
    fits: 'In Greek myth Artemis is the twin sister of Apollo, whose name was on the flights that took 24 people to the Moon between 1968 and 1972. Artemis I had made the same trip with nobody on board in 2022. This flight tested everything with people in it, as Apollo 8 did, and landings are meant to follow. China hopes to have people on the Moon by 2030.',
    launched: '1 April 2026', ended: 'Splashed down on 10 April 2026',
    remember: 'Artemis is Apollo’s twin sister.',
  },
  'salyut-1': {
    text: 'Salyut 1, built by the Soviet Union, was the first home in space. One crew couldn’t get in, and the next stayed 23 days, a record. A valve opened on their way down, and all three died.',
    stories: [
      ['The crew who lived there', 'The Americans had won the race to the Moon, so the Soviets turned to living in space. The first crew came to the door in April 1971 and couldn’t open it. In June Georgy Dobrovolsky, Vladislav Volkov and Viktor Patsayev got in. They’d been the reserves, until a doctor found a spot on someone’s lung. They grew plants, ran on a treadmill and were on television nearly every night.'],
      ['How the crew died', 'On 30 June they came home. The capsule came down perfectly, and the ground crew knocked on the side and got no answer. Inside, the three sat dead in their seats. A small valve had shaken open as they left the station, and the air had gone in under a minute. They’d worn no spacesuits, as three men didn’t fit in with them on. A huge crowd came to the funeral.'],
    ],
    fits: 'The three men of Salyut 1 are the only people to have died in space itself, and since then crews have worn suits for the journey up and down. Salyut 1 was brought down that October. Six more Salyuts followed, some of them secretly for spying, and they led on to Mir. America’s first station, Skylab, came two years later.',
    launched: '19 April 1971', ended: 'Brought down in October 1971',
    remember: 'Salyut means salute.',
  },
  skylab: {
    text: 'Skylab was America’s first space station. It was damaged as it went up, and its first crew had to put up a sunshade to save it. Three crews lived there, the last for 84 days.',
    stories: [
      ['How the crew repaired it', 'Skylab was made out of the top of a leftover Moon rocket and was as big as a house. As it went up, on 14 May 1973, a shield tore off and took one of the solar panels with it, and jammed the other. Inside it got to 52°C. Pete Conrad, who’d walked on the Moon, and his crew went up 11 days later. They pushed a sort of parasol out through a hatch, and cut the stuck panel free.'],
      ['How it fell to Earth', 'After 1974 it was left empty. The space shuttle was supposed to push it higher, but it wasn’t ready, and Skylab sank faster than expected. In July 1979 the world wondered where it would land. People wore T-shirts with targets on them. Pieces came down near Esperance, in Western Australia, and the council fined NASA 400 dollars for littering. A radio station finally paid it, in 2009.'],
    ],
    fits: 'Salyut 1 had been the first station, two years before. The crews of Skylab showed that people could stay up for months if they exercised, and took wonderful pictures of the Sun. The last crew grumbled that they were given too much to do. America had no station of its own after it, and next lived in space for long on the Russians’ Mir.',
    know: ['It had a shower, which took over two hours to use and clean up.'],
    launched: '14 May 1973', ended: 'Fell to Earth on 11 July 1979',
  },
  'apollo-soyuz': {
    text: 'On Apollo-Soyuz, in the middle of the Cold War, an American craft and a Soviet one joined up, and Tom Stafford and Alexei Leonov shook hands in space.',
    stories: [
      ['The handshake in space', 'The American and Soviet craft were built so differently that they needed a special room in between, so that the crews could get used to the different air pressure. On 17 July 1975 the hatch opened and Leonov, who’d made the first spacewalk, said “Glad to see you” in English. The first idea had been to do it above Bognor Regis. They were late, and it happened over France.'],
      ['How the crews became friends', 'Each crew had learned the other’s language, and spoke that and not their own. Leonov said that Stafford’s Russian had an Oklahoma accent, and called it Oklahomski. He handed round tubes marked vodka. They were really beetroot soup. The two men became friends for life, and Stafford spoke at Leonov’s funeral in Moscow in 2019, in Russian.'],
    ],
    fits: 'The Americans had been in a race with the Soviets since Sputnik 1 in 1957, and this was where it ended. It was the last flight of an Apollo craft, and there wouldn’t be another American in space until Columbia in 1981. The two countries didn’t work together up there again until the 1990s, on Mir and then on the International Space Station.',
    know: ['Deke Slayton, one of the first seven American astronauts, got his first flight here at 51, after a heart problem had kept him on the ground for ten years.'],
    launched: '15 July 1975', ended: 'Undocked on 19 July',
  },
  columbia: {
    text: 'Columbia was the first space shuttle to fly, and the first spacecraft that could be used again. It took off like a rocket and landed like a glider.',
    stories: [
      ['The first flight', 'On 12 April 1981 John Young, who’d walked on the Moon, and Robert Crippen sat on top of a rocket that had never been tried. Every other new American craft had been flown first with nobody in it. Young’s heart stayed at 90. He joked that it was too old to go any faster. Two days later he landed it on a dry lake in California, and was so excited that he jumped about on the runway.'],
      ['The accident in 2003', 'On 16 January 2003, on Columbia’s 28th flight, a piece of foam the size of a suitcase fell off the fuel tank and hit the left wing. Some engineers asked for pictures from a spy satellite and were turned down. On 1 February it came home over Texas, hot gas got in through the hole, and it broke apart. All seven of the crew died. Among them was Ilan Ramon, the first Israeli in space.'],
    ],
    fits: 'Columbia first flew 20 years to the day after Yuri Gagarin became the first person in space. Four more shuttles followed: Challenger, which blew up in 1986 with seven people on board, Discovery, Atlantis and Endeavour. They put up the Hubble Space Telescope and built most of the International Space Station. After Columbia was lost, America decided to stop flying shuttles, and the last one landed in 2011.',
    launched: '12 April 1981', ended: 'Broke up on 1 February 2003',
  },
  mir: {
    text: 'Mir was a Soviet space station, and then a Russian one. It was built in space, piece by piece, and lived in for most of 15 years. Later Russians and Americans shared it.',
    stories: [
      ['The man who was left up there', 'Sergei Krikalev went up to Mir in May 1991 for five months. While he was there the Soviet Union fell apart, and there was no money to fetch him. The place he’d taken off from was now in another country, Kazakhstan. He stayed for 311 days. When he came down in March 1992, in a suit with USSR on it, there was no such place, and his home city had changed its name.'],
      ['The year of the fire and the crash', 'By 1997 Mir was old, damp and mouldy. In February an oxygen can caught fire and shot out flames for minutes, with an American, Jerry Linenger, among those on board. In June a cargo ship missed the dock and hit it. Air began to hiss out. The crew, with the British-born American Michael Foale among them, cut the cables and slammed the hatch on the damaged part.'],
    ],
    fits: 'The first space station was the Soviet Salyut 1, in 1971. Mir was the first station put together in space from parts, which is how the International Space Station was built. Mir was the world’s guest house: Helen Sharman, a chemist from Sheffield who’d worked for a sweet maker, went there in 1991. It was brought down into the Pacific in 2001.',
    know: ['Valeri Polyakov, a doctor, stayed 437 days in 1994 and 1995, still the longest single flight.'],
    launched: '20 February 1986', ended: 'Brought down on 23 March 2001',
    remember: 'Mir can mean peace or world.',
  },
  'international-space-station': {
    text: 'The International Space Station is as big as a football pitch, and the brightest thing in the night sky after the Moon and Venus. It goes round 16 times a day, and is shared by America, Russia, Europe, Japan and Canada.',
    stories: [
      ['How it was built', 'The first piece, a Russian one paid for by America, went up on 20 November 1998. It took more than 40 flights and over 160 spacewalks to finish. There were people on it from 2 November 2000, and there have been ever since, so nobody under 25 has ever lived while everyone was on the Earth. It has cost over 100 billion dollars, and is probably the most expensive thing ever built.'],
      ['What living there is like', 'The Sun rises every 90 minutes. The crew sleep in bags tied to the wall. They exercise for two hours a day, or their bones and muscles would waste away. Their water is made from their own sweat and urine: “yesterday’s coffee is tomorrow’s coffee”. Chris Hadfield, a Canadian, sang David Bowie’s Space Oddity up there, and Tim Peake, from Sussex, ran the London Marathon strapped to a treadmill.'],
    ],
    fits: 'America had planned a station of its own and Russia had plans for a second Mir. After the Cold War ended they put the two together. They’ve gone on working together there even since Russia attacked Ukraine in 2022. China wasn’t allowed to join and built Tiangong. The station is due to be steered down into the Pacific in about 2030.',
    launched: '20 November 1998', ended: 'Still up; due to come down in about 2030',
  },
  tiangong: {
    text: 'Tiangong is China’s own space station, as it isn’t allowed to work with NASA. It’s about a fifth of the weight of the International Space Station.',
    stories: [
      ['Why China built its own', 'In 2011 the American Congress banned NASA from working with China, because it was afraid of spying. So China went ahead by itself. It tried things out on two small stations, Tiangong-1 and Tiangong-2. The first piece of the real one, Tianhe, went up on 29 April 2021, and two laboratories joined it in 2022. It was finished in 19 months.'],
      ['What living there is like', 'Three people live there at a time, for six months. They have a proper oven, and in 2025 one crew baked chicken wings. There are fish, fruit flies and mice for experiments, and lettuce to eat. In November 2025 a crew had to wait for a fresh ride home, because something had cracked a window of theirs. An empty ship was sent up in 16 days to replace it.'],
    ],
    fits: 'China sent its first person into space, Yang Liwei, only in 2003, 42 years after Yuri Gagarin. Now it’s one of only two places where people live in space, and when the International Space Station comes down in about 2030 it may be the only one for a while. China has asked other countries to send visitors.',
    launched: '29 April 2021', ended: 'Still up',
    remember: 'Heavenly palace.',
  },
  'hubble-space-telescope': {
    text: 'The Hubble Space Telescope is an American and European telescope that goes round the Earth, above the air. Its first pictures were blurred, because its mirror was wrong by a fiftieth of the width of a hair. Astronauts gave it what were nearly spectacles in 1993.',
    stories: [
      ['The faulty mirror', 'The telescope had cost 1.5 billion dollars. When the first pictures came down in 1990 they were fuzzy. A mirror had been polished perfectly to the wrong shape, because of a chip of paint on a measuring tool. Comedians loved it. In December 1993 seven astronauts on the shuttle Endeavour spent five days of spacewalks putting in little mirrors to correct it. The next pictures were as sharp as anyone had dreamed.'],
      ['What it saw in an empty patch of sky', 'In 1995 Robert Williams, who was in charge, pointed it at a patch of sky that looked empty, no bigger than a grain of sand at arm’s length. People said that it was a waste. After ten days it had found about 3,000 galaxies, some of them over 12 billion light-years away. Wherever you look, there they are.'],
    ],
    fits: 'The telescope is named after Edwin Hubble, an American astronomer who showed that there are other galaxies and that they’re moving away. The telescope helped to fix the age of the universe at 13.8 billion years, and to show that it’s growing ever faster. Its last visit from a shuttle was in 2009, and it’s slowly wearing out. The James Webb telescope sees further, but not in the same light.',
    launched: '24 April 1990', ended: 'Still working',
    remember: 'Edwin Hubble showed that there are other galaxies, moving away from us.',
  },
  kepler: {
    text: 'Kepler was an American space telescope that looked for planets round other stars. It stared at 150,000 stars, waiting for them to dim a little as a planet went across. It showed that there are more planets than stars.',
    stories: [
      ['How it found planets', 'William Borucki, of NASA, had the idea in the 1980s: if a planet passes in front of its star, the star gets a tiny bit dimmer. For a planet like ours it’s like a flea crawling over a headlight, seen from miles away. NASA said no four times. He built a model star field in a laboratory to prove that it would work, and in 2009 it flew.'],
      ['How engineers kept it going', 'Two of the four wheels that kept it steady had failed by 2013, and it seemed to be finished. Then engineers thought of balancing it against the gentle push of sunlight, like a boat leaning on the wind. It went on for five more years and found hundreds more planets. When the fuel ran out in 2018 the last command sent to it was called goodnight.'],
    ],
    fits: 'The first planet round a star like the Sun was found in 1995. Kepler found more than 2,700, over half of all that were known when it stopped. Some are rocky, about the size of the Earth and not too hot or cold. TESS, which followed in 2018, looks at nearer stars, and the James Webb telescope can now test the air of a few.',
    launched: '7 March 2009', ended: 'Switched off in 2018',
    remember: 'It’s named after Johannes Kepler, the German who worked out in the 1600s how planets move.',
  },
  gaia: {
    text: 'Gaia was a European spacecraft that measured where the stars are and how they move, and made the best map there is of our galaxy.',
    stories: [
      ['How it measured two billion stars', 'Gaia spun slowly, a million miles from Earth, with two telescopes and the biggest digital camera that had ever been in space. It measured nearly two billion stars, about 70 times each. To tell how far away one is you watch it seem to shift a little as the Earth goes round the Sun. Gaia was so exact that it could have measured a coin on the Moon.'],
      ['What it told us about our galaxy', 'Gaia showed which way each star is moving, so astronomers can work out where the stars used to be. One big crowd of stars moves the wrong way from the rest. They came from a smaller galaxy that ran into ours about 10 billion years ago and was swallowed. Astronomers nicknamed it the Sausage. They can also work out where the stars will be, and how the constellations will slowly lose their shapes.'],
    ],
    fits: 'Hipparchus, a Greek, listed about 850 stars by eye in the 2nd century BC, and a European satellite named after him, Hipparcos, measured 118,000 in the 1990s. Gaia did ten thousand times more. It was switched off in March 2025. The names of its team were written into its memory before the end, and its full results are still being worked out.',
    launched: '19 December 2013', ended: 'Switched off in March 2025',
  },
  'james-webb-space-telescope': {
    text: 'The James Webb Space Telescope is an American, European and Canadian telescope. It sees heat, not light, so it can look through dust and further back in time than any other: to the first few hundred million years.',
    stories: [
      ['How it unfolded in space', 'The mirror is six and a half metres wide, too big for any rocket, so it’s made of 18 gold-coated pieces that fold. Under it is a sunshade as big as a tennis court, in five layers as thin as foil. It all had to open by itself in space, with 344 things that could each have ended it. It went up on Christmas Day 2021, 14 years late and at about 20 times the first price. Everything worked.'],
      ['What it has seen', 'The telescope sits a million miles away, so astronauts couldn’t go and mend it if it broke, as they did with the Hubble Space Telescope. The side towards the Sun is hot enough to boil water, and the side in the shade is colder than –230°C. The first pictures came out in July 2022, with President Biden showing one himself. They had galaxies that seem far too big and bright to have grown so early, and nobody quite knows why.'],
    ],
    fits: 'The Hubble Space Telescope sees mostly the light that we do. The light of the very first galaxies has been stretched by the growing universe until it’s infrared, which William Herschel found in 1800, and that’s what the James Webb was made to see. It also reads the air of planets round other stars. James Webb ran NASA in the 1960s, when it was getting ready for the Moon.',
    launched: '25 December 2021', ended: 'Still working',
    know: ['It cost about 10 billion dollars.'],
    remember: 'James Webb ran NASA when it was getting ready for the Moon.',
  },
  'viking-1': {
    text: 'Viking 1 was an American craft that took the first clear pictures from the ground on Mars, and looked for life in the soil. Most people think that it found none.',
    stories: [
      ['Choosing a safe place to land', 'Viking 1 was going to land on 4 July 1976, America’s 200th birthday. When it got to Mars and looked down, the chosen place was full of craters, so they took two more weeks to find a better one. It landed on 20 July, seven years to the day after Apollo 11. The first photo was of its own foot. The sky was shown as blue at first, and then somebody saw that it should be pink.'],
      ['The search for life', 'An arm scooped up soil for three tests for life. In one of them the soil gave off gas when it was fed, just as if something was eating. But another found no sign of the stuff that living things are made of. Most scientists decided that it was only chemistry. Gilbert Levin, who’d made the first test, said until he died in 2021 that he’d found life.'],
    ],
    fits: 'Soviet craft had reached the ground in 1971, and the best of them lasted under two minutes. Viking 1 worked for more than six years, and a twin, Viking 2, landed two months after it. Nobody went back to the ground on Mars for over 20 years, until Sojourner in 1997. The ship above it took the picture of a hill that looks like a face, which kept the cranks happy for years.',
    launched: '20 August 1975', ended: 'Landed on 20 July 1976, worked until 1982',
  },
  sojourner: {
    text: 'Sojourner was the first rover on Mars, sent by America. It came down in airbags and bounced at least 15 times. Then a little six-wheeled car rolled out.',
    stories: [
      ['The bouncy landing', 'NASA had lost a billion-dollar craft on the way to Mars in 1993. This one was done for about 265 million dollars, by a small and young team. There were no legs and no careful landing, only a parachute and a ball of airbags. On 4 July 1997 it hit the ground, bounced as high as a four-storey house, and rolled to a stop the right way up.'],
      ['The little rover', 'Sojourner weighed about 11 kilograms and crept along at a centimetre a second. It was meant to last a week and lasted 83 days. The rocks were given names like Barnacle Bill, Yogi and Scooby-Doo. The web was new, and NASA put the pictures straight on it. So many people looked that it was the biggest thing the internet had ever seen.'],
    ],
    fits: 'Nothing had worked on the ground on Mars since Viking 1 fell silent in 1982. This little car showed that wheels were the way to go, and Spirit, Opportunity, Curiosity and Perseverance each got bigger. Valerie Ambroise, aged 12, named it after Sojourner Truth, who was born a slave and spoke against slavery.',
    know: ['In the film The Martian an astronaut stranded on Mars, played by Matt Damon, digs up the lander that carried it, Pathfinder.'],
    launched: '4 December 1996', ended: 'Landed on 4 July 1997, worked for 83 days',
  },
  opportunity: {
    text: 'Opportunity was an American rover that drove 45 kilometres, further than anything else on another world, and found that Mars once had water.',
    stories: [
      ['The lucky landing', 'Opportunity landed on 25 January 2004, in its airbags, and rolled right into a small crater. When it opened its eyes there were layers of bare rock in front of it, just what the scientists had hoped to find after months of driving. In the rock were little round grey stones, nicknamed blueberries. That kind of stone forms in water.'],
      ['How it lasted nearly 15 years', 'Opportunity was meant to work for 90 days. Dust should have covered its solar panels, but the wind kept cleaning them. It got stuck in sand for five weeks, lost the use of an arm joint, and began to forget things. On it went. In June 2018 a storm wrapped the whole planet and the sky went black. NASA called it more than 800 times. The last thing they played to it, in February 2019, was Billie Holiday’s I’ll Be Seeing You.'],
    ],
    fits: 'Opportunity was one of twins. The other rover, Spirit, had landed three weeks before on the other side of Mars and lasted until 2010, stuck in sand. Before them there had been only one rover on Mars, the little Sojourner in 1997. They showed that Mars had once been wet, and Curiosity and Perseverance were sent to ask the next question, whether anything had lived there.',
    know: ['Its last message has been put as “My battery is low and it’s getting dark”.'],
    launched: '7 July 2003', ended: 'Landed on 25 January 2004, worked until June 2018',
  },
  curiosity: {
    text: 'Curiosity is an American rover, a laboratory on wheels as big as a car, looking for places on Mars where life could once have been. It found the bed of an old lake.',
    stories: [
      ['The landing by flying crane', 'Curiosity weighs almost a tonne, far too much for airbags. The plan looked mad: a parachute, then a crane with rockets that would hover and let the rover down on ropes, then cut them and fly off to crash. It takes about 14 minutes for a signal to get here, so by the time they heard that it had started, it was already down, alive or dead. On 6 August 2012 grown engineers cried and hugged.'],
      ['The lake it found', 'Curiosity landed in Gale Crater, near a mountain three miles high made of layers of old mud. Within a year Curiosity had drilled into rock that was once the bottom of a lake, with water that you could have drunk. It has found the kinds of carbon that life is made of, which isn’t proof of life. It has been climbing the mountain ever since, back through time.'],
    ],
    fits: 'An earlier rover, Opportunity, had shown that Mars was once wet, but the water there would have been like battery acid. This was the first good sign of somewhere fit to live. Perseverance, which came down the same way in 2021, was built from much of the same design and looks for signs of life itself. Curiosity runs on the heat of plutonium, so dust doesn’t stop it.',
    know: ['It hummed Happy Birthday to itself after its first year.'],
    launched: '26 November 2011', ended: 'Landed on 6 August 2012, still working',
  },
  perseverance: {
    text: 'Perseverance is an American rover that landed in an old river delta on Mars and is filling tubes with rock, in case there are signs of life in them.',
    stories: [
      ['The secret message in the parachute', 'Perseverance landed on 18 February 2021, let down on ropes by a flying crane, as the rover Curiosity had been, and this time there were cameras to film it. The parachute had a strange pattern of red and white. Someone at NASA hinted that there was a message in it, and within hours people on the internet had worked it out: “Dare mighty things”, and where the laboratory is on the map.'],
      ['The rock that might show signs of life', 'More than three billion years ago a river ran into Jezero Crater and left a fan of mud. In July 2024 the rover drilled a rock there with pale spots ringed in black, like a leopard’s. On Earth, tiny living things can leave marks like that. In 2025 NASA said that it was the nearest anyone had come to finding life on Mars. To be sure they’d need the rock here, and the plan to fetch it has been in trouble because of the cost.'],
    ],
    fits: 'Viking 1 looked for living things in 1976 and Curiosity looked for places they could have lived. This rover looks for traces of them, long dead. It carried a small helicopter, Ingenuity, and a box that made oxygen out of the air on Mars, enough to keep a small dog going for ten hours, which people will need if they ever go. It has microphones too, so we can hear the wind there.',
    launched: '30 July 2020', ended: 'Landed on 18 February 2021, still working',
  },
  ingenuity: {
    text: 'Ingenuity was a small American helicopter on Mars. It weighed less than two bags of sugar and was meant to fly five times. It flew 72 times.',
    stories: [
      ['The first flight on Mars', 'The air on Mars is about a hundredth as thick as ours, like the air at three times the height of Everest. So the blades had to be long, very light, and spin at 2,400 times a minute, five times faster than a helicopter’s here. On 19 April 2021 it rose three metres, hung there for half a minute and came down. It was carrying a scrap of cloth from the Wright brothers’ first plane.'],
      ['Working as a scout', 'Ingenuity rode to Mars under the belly of the rover Perseverance. After its five tests it was asked to go on ahead and look for the best way. It had an ordinary phone chip for a brain. It got through dust, winter nights that froze it solid, and once two months of silence. In January 2024 a rotor broke as it landed on a bare stretch of sand, and it couldn’t fly again.'],
    ],
    fits: 'Ingenuity made the first powered flight on another world, 118 years after the Wright brothers made the first on Earth. It has changed what people plan to send next. Dragonfly, an American drone as big as a car, is due to leave for Saturn’s moon Titan in 2028, where the air is so thick that flying is easy.',
    launched: '30 July 2020', ended: 'First flew on 19 April 2021, last on 18 January 2024',
  },
  'venera-7': {
    text: 'Venera 7 was a Soviet craft that made the first soft landing on another planet. Venus is hot enough to melt lead. The craft fell over when it landed, and its weak signal was found on the tapes weeks later.',
    stories: [
      ['How it was built to survive', 'The first Veneras had been crushed on the way down, like tins. Nobody knew how thick the air on Venus was. So for the seventh the Soviets made a ball of titanium that could stand 180 times the pressure of our air. They cooled it to –8°C before it went in, to give it more time. On 15 December 1970 its parachute tore, and it hit the ground at about 38 miles an hour.'],
      ['The signal nobody noticed', 'The signal seemed to stop as it landed, and everyone thought that it had died. Weeks later Oleg Rzhiga, a radio expert, went through the tapes and found 23 minutes of very faint signal in the hiss. It must have been lying on its side with its aerial pointing the wrong way. It was sending just one number, the temperature: 475°C.'],
    ],
    fits: 'Venera 7 landed on Venus four years after another Soviet craft, Luna 9, had landed on the Moon. Venus was the Soviets’ planet, as Mars was the Americans’. Venera 9 sent the first picture from the ground in 1975, and Venera 13 sent colour ones in 1982 and lasted for two hours. Nobody has landed there since the 1980s.',
    launched: '17 August 1970', ended: 'Landed on 15 December 1970',
    remember: 'Venera is Russian for Venus.',
  },
  'pioneer-10': {
    text: 'Pioneer 10 was an American craft, the first to go through the asteroid belt, which people had feared would wreck it, and the first to Jupiter.',
    stories: [
      ['Through the asteroid belt to Jupiter', 'Beyond Mars is a wide ring of rocks, and nobody knew whether a spacecraft could get through. Pioneer 10 went in in July 1972 and came out seven months later without a scratch, as the rocks are very far apart. In December 1973 it passed Jupiter. The radiation there was a thousand times what would kill a person, and it almost finished off the instruments.'],
      ['The message for aliens', 'Pioneer 10 would leave the solar system in the end, so the astronomer Carl Sagan thought that it should carry a note. On a small gold plate his wife, Linda Salzman Sagan, drew a man and a woman, with a map of where we are. People wrote in to complain that they were naked. NASA’s last whisper from it came in January 2003, when it was more than 7 billion miles away.'],
    ],
    fits: 'Pioneer 10 cleared the way for the two Voyager craft, which were built to stand Jupiter’s radiation because of what it had found. Its twin, Pioneer 11, was the first to Saturn, in 1979. It’s one of five craft on their way out of the solar system, with Pioneer 11, the two Voyagers and New Horizons. It’s heading for the star Aldebaran, and will take about two million years.',
    launched: '3 March 1972', ended: 'Passed Jupiter in December 1973, last heard in January 2003',
  },
  'voyager-2': {
    text: 'Voyager 2 is an American craft, and the only one to have been to all four giant planets, using the pull of each to swing on to the next.',
    stories: [
      ['How it could visit four planets', 'In 1965 Gary Flandro, a student with a summer job at NASA, saw that the four giant planets would be lined up at the end of the 1970s, as they are only once in about 175 years. A craft could be flung from one to the next like a stone from a sling. NASA said that it was too dear and paid for only Jupiter and Saturn. The engineers quietly built it to last much longer.'],
      ['What it saw at Uranus and Neptune', 'Voyager 2 passed Uranus in January 1986 and found ten new moons. In August 1989 it skimmed over the clouds of Neptune, and saw geysers on the moon Triton. No one has been back to either. Everything we’ve ever seen of them close up came from this one craft, through a camera and computer from the 1970s that are far weaker than a car key.'],
    ],
    fits: 'Voyager 2 left two weeks before its twin, Voyager 1, which took a quicker path and overtook it. In 2018 Voyager 2 became the second craft, after Voyager 1, to leave the bubble of particles that the Sun blows round itself. Both are still sending, on less power each year, and engineers switch off one instrument after another to keep them going. In 2023 a wrong command turned its aerial away from the Earth, and they shouted at it from Australia until it turned back.',
    launched: '20 August 1977', ended: 'Passed Uranus in 1986 and Neptune in 1989, still sending',
    remember: 'Two saw the last two: Uranus and Neptune.',
  },
  'voyager-1': {
    text: 'Voyager 1 is an American craft that passed Jupiter and Saturn, then kept going, out of the Sun’s bubble in 2012 and into the space between the stars. It’s the furthest thing that people have ever sent.',
    stories: [
      ['The record for aliens', 'Both Voyagers carry a gold-plated record in case anyone finds them. Carl Sagan and his team had a few months to choose. There’s Bach, Chuck Berry, a Bulgarian folk song, a kiss, a whale and hello in 55 languages. Ann Druyan recorded her own brainwaves while she thought about being in love. She and Sagan had just decided to marry, after one phone call.'],
      ['The photo of Earth from far away', 'In February 1990, with Voyager 1’s work done, the astronomer Carl Sagan talked NASA into turning the camera round for one last look. From nearly 4 billion miles the Earth is less than one dot in the picture, caught in a ray of sunlight. “That’s here. That’s home. That’s us,” Sagan wrote. A little later the cameras were switched off for good.'],
    ],
    fits: 'An earlier craft, Pioneer 10, had set off for the outer planets first. Voyager 1 overtook it in 1998. At Jupiter it found volcanoes on the moon Io, the first ever seen anywhere but here. It took a sharp turn at Saturn to look at the moon Titan, so Uranus and Neptune were left to Voyager 2. In about 40,000 years it’ll pass within two light-years of another star.',
    know: ['Its signal takes about a day to reach us.'],
    launched: '5 September 1977', ended: 'Passed Saturn in 1980, still sending',
  },
  galileo: {
    text: 'Galileo was an American craft that went to live at Jupiter. It dropped a probe into the clouds, and found signs of a salty ocean under the ice of the moon Europa.',
    stories: [
      ['The aerial that got stuck', 'The loss of the shuttle Challenger in 1986 kept it on the ground for years, and it was carried across America by lorry and back. When its big aerial was told to open in 1991, it stuck. Engineers turned it to the Sun and away, and hammered it with its own motors. Nothing worked. They had to send everything through one that was thousands of times slower, and they rewrote its software to squeeze the pictures small.'],
      ['The probe that went into Jupiter', 'In December 1995 its probe hit Jupiter’s air at 106,000 miles an hour, the fastest entry ever, and slowed down under 230 times the force of gravity. It sent for 58 minutes as it sank under a parachute, before the heat and pressure ended it. Galileo itself stayed for eight years. Then in 2003 it was crashed into Jupiter, so that it could never carry germs to Europa.'],
    ],
    fits: 'The craft is named after Galileo Galilei, the Italian who found Jupiter’s four big moons in 1610. Earlier craft, such as the two Voyagers, had only flown past Jupiter. On the way there it was the first to visit an asteroid, and it had the only direct view of a comet hitting Jupiter in 1994. Juno took over at Jupiter in 2016, and Europa Clipper, launched in 2024, is on its way to look at the ocean.',
    launched: '18 October 1989', ended: 'Reached Jupiter in December 1995, ended in 2003',
    remember: 'Galileo found Jupiter’s four big moons.',
  },
  'cassini-huygens': {
    text: 'Cassini-Huygens was an American craft that went to Saturn with a European lander on board. It found water spraying out of the little moon Enceladus, and lakes of gas on Titan.',
    stories: [
      ['The landing on Titan', 'Titan is bigger than Mercury and wrapped in orange smog, so nobody knew what was under it. On 14 January 2005 the lander, Huygens, came down for two and a half hours on a parachute. It saw hills and what looked like rivers running to a shore. It landed on something like wet sand, among pebbles of ice. It’s still the furthest landing ever made.'],
      ['The moon with a hidden sea', 'Enceladus is only 300 miles across, and ought to be frozen solid. In 2005 Cassini saw jets of water shooting from cracks at its south pole. It flew right through them and tasted salt and the stuff that life is made from. There’s a warm sea under the ice, and it’s now one of the likeliest places to find something alive.'],
      ['How the mission ended', 'By 2017 the fuel was nearly gone. If Cassini hit Enceladus it might take germs there. So it was sent between Saturn and its rings, where nothing had been before, 22 times, and then into the planet on 15 September. It kept its aerial on the Earth until the last second. Some of the team had worked on it for 30 years.'],
    ],
    fits: 'Voyager 1 and 2 had flown past Saturn in 1980 and 1981, and this was the first craft to stay. It’s named after two astronomers of the 1600s: Christiaan Huygens, a Dutchman, found Titan, and Giovanni Cassini, an Italian in Paris, found the widest gap in Saturn’s rings. The next to go will be Dragonfly, which will fly about on Titan in the 2030s.',
    launched: '15 October 1997', ended: 'Reached Saturn in July 2004, ended in September 2017',
    remember: 'It’s named after two astronomers of the 1600s: Huygens found Titan, and Cassini the widest gap in the rings.',
  },
  rosetta: {
    text: 'Rosetta was a European craft that chased a comet for ten years and went into orbit round it. Its lander, Philae, bounced twice and ended up on its side in the shade.',
    stories: [
      ['Reaching the comet', 'To save power Rosetta was put to sleep for 31 months. On 20 January 2014 it was due to wake and call. It was 18 minutes late, and the control room in Germany was in agony. Then a small spike came up on the screen. When it reached the comet that August everyone had expected a sort of potato. It was two lumps stuck together, like a rubber duck.'],
      ['The lander that bounced', 'On 12 November 2014 Philae, a box as big as a washing machine, was let go. Harpoons should have held it down, and they didn’t fire. It bounced half a mile up, came down, bounced again and ended up in a dark crack. It did as much as it could for about 60 hours, until the battery ran out. “I’m feeling a bit tired,” its Twitter account said. It was found again in photos just before the end.'],
    ],
    fits: 'Another European craft, Giotto, had flown past Halley’s Comet in 1986. Rosetta was the first to stay with one and to land. The comet’s water isn’t quite like ours, so our seas probably didn’t come from comets like that. Like the stone it’s named after, which unlocked Egyptian writing, it was meant to be a key to the past. It was put gently down on the comet in 2016 to finish.',
    launched: '2 March 2004', ended: 'Reached the comet in August 2014, ended in September 2016',
    remember: 'It’s named after the Rosetta Stone, the carved stone that helped people to read ancient Egyptian writing.',
  },
  'new-horizons': {
    text: 'New Horizons is an American craft that took nine years to get to Pluto, flew past in a day, and showed us mountains of ice and a plain shaped like a heart.',
    stories: [
      ['Why it was sent to Pluto', 'A set of American stamps in 1991 had one for each planet and its spacecraft. Pluto’s said “Not yet explored”. Alan Stern spent years getting NASA to put that right. It left in January 2006, faster than anything before it, and passed the Moon in nine hours. Seven months later Pluto was told that it wasn’t a planet any more. Stern has never agreed.'],
      ['The fault just before it got there', 'On 4 July 2015, ten days before it got there, the signal went dead. The computer had been given too much to do at once and had shut down. It takes nine hours for a message to go there and back. The team slept on office floors and had it all put back with four hours to spare. On 14 July it saw a great pale plain shaped like a heart, which has been named after Clyde Tombaugh, who found Pluto.'],
    ],
    fits: 'Pioneer 10 and the Voyagers had passed all the big planets by 1989, but not Pluto. Once New Horizons had been there, all nine of the worlds that used to be called planets had been visited. It carries some of Tombaugh’s ashes. On 1 January 2019 it passed Arrokoth, a red rock shaped like a snowman, the furthest thing ever seen close up.',
    launched: '19 January 2006', ended: 'Passed Pluto on 14 July 2015, still sending',
  },
  juno: {
    text: 'Juno is an American craft that goes round Jupiter. It dips close to the planet, then swings far out, to stay away from the worst of the radiation.',
    stories: [
      ['How it survives the radiation', 'Jupiter’s radiation would kill most electronics within days. So Juno’s brain is in a box of titanium with walls a centimetre thick. It’s also the furthest craft from the Sun ever to run on sunlight, and its three panels are each as long as a bus. It arrived on 4 July 2016. It was supposed to go round once every 14 days, but some valves stuck, so it stayed on a 53-day loop.'],
      ['What it found at Jupiter', 'Nobody had seen Jupiter’s poles. Juno found rings of cyclones there, eight round one in the north, each as wide as a country and packed together without joining up. It found that the stripes go down nearly 2,000 miles. And in the middle there isn’t a hard core but a fuzzy one, half dissolved, perhaps because something as big as ten Earths once hit it.'],
    ],
    fits: 'The craft Galileo had lived at Jupiter from 1995 to 2003. In Roman myth Jupiter wrapped himself in clouds to hide his affairs, and his wife Juno could see through them. It carries three aluminium Lego figures: Jupiter, Juno and Galileo. Its camera is mostly for the public, who turn the raw pictures into something like paintings.',
    launched: '5 August 2011', ended: 'Reached Jupiter in July 2016',
    remember: 'In the myth, Juno could see through Jupiter’s clouds.',
  },
  'parker-solar-probe': {
    text: 'The Parker Solar Probe is an American craft that has come within about 6 million kilometres of the Sun, at 690,000 kilometres an hour. Nothing people have made has ever gone faster.',
    stories: [
      ['The man it’s named after', 'In 1958 Eugene Parker, a young physicist in Chicago, said that a wind blows out from the Sun all the time. Two experts told the journal to turn his paper down. The editor printed it anyway, and four years later a spacecraft felt the wind. In 2018, at 91, Parker watched the rocket go up with his name on it. He was the first living person that NASA had named a mission after. “Wow, here we go,” he said.'],
      ['How it gets so close to the Sun', 'The craft swings past Venus to get closer each time. A shield of carbon foam, 11 centimetres thick, faces more than 900°C, and behind it the instruments are at about room temperature. In April 2021 it went into the Sun’s outer air for the first time. On 24 December 2024 it made its closest pass, out of touch with everyone. A beep two days later said that it was fine.'],
    ],
    fits: 'The great puzzle is why the Sun’s outer air is a million degrees or more when its surface is only about 5,500. It ought to get cooler as you go away from a fire. Knowing more matters here too, as storms from the Sun can knock out satellites and power lines. A European craft, Solar Orbiter, is watching at the same time from further off.',
    launched: '12 August 2018', ended: 'Closest to the Sun in December 2024',
    know: ['It would get from London to New York in under half a minute.'],
    remember: 'Eugene Parker, who predicted the solar wind, watched it go.',
  },
  'osiris-rex': {
    text: 'OSIRIS-REx was an American craft that touched an asteroid for a few seconds, scooped up 121 grams of it, and dropped them in the desert in Utah as it flew by.',
    stories: [
      ['Touching the asteroid', 'The asteroid, Bennu, is about as wide as the Empire State Building is tall. Everyone had expected smooth patches like a beach, and it was all boulders. It took two years to find a spot the size of a few parking spaces. In October 2020 an arm reached down and touched it. It sank in nearly half a metre, as if into a pit of plastic balls, and would have gone on sinking if the engines hadn’t fired.'],
      ['What it brought home', 'The scoop was so full that the lid wouldn’t shut and bits were floating away, so they packed it up in a hurry. On 24 September 2023 a capsule came down by parachute in Utah, a few minutes early. Two screws were stuck, and it took three months to make a tool for them. The dust had salts from old water in it, and 14 of the 20 building blocks that life here uses for proteins.'],
    ],
    fits: 'Japan had brought home the first asteroid dust, a few grains in 2010 and then 5 grams in 2020. This was far more. Bennu is older than the Earth, and things like it may have brought us our water. It has about a 1 in 2,700 chance of hitting us in the year 2182. The craft has gone on to another asteroid, Apophis, with a new name, OSIRIS-APEX.',
    know: ['Brian May of Queen, who has a doctorate in astronomy, helped to choose where it touched down.'],
    launched: '8 September 2016', ended: 'Dust home on 24 September 2023',
  },
  dart: {
    text: 'DART was an American craft that was flown on purpose into a small asteroid that goes round a larger one. The hit cut half an hour off its orbit, and showed that we might push one away.',
    stories: [
      ['Hitting the asteroid', 'The target was Dimorphos, a rock about as big as the Great Pyramid, going round a larger one called Didymos, 7 million miles away. DART was about the size of a fridge with wings. For the last four hours it steered itself. On 26 September 2022 its camera sent a picture every second: a dot, a pebble, a heap of boulders, and then half a frame. The control room cheered because they’d lost their spacecraft.'],
      ['What the hit did', 'Dimorphos used to go round in 11 hours and 55 minutes. The team would have been happy to change that by 73 seconds. In fact it was cut by 33 minutes. So much rubble flew off that it pushed the asteroid like a jet, and left a tail thousands of miles long. A small Italian satellite was following to take the photos.'],
    ],
    fits: 'An asteroid ended the dinosaurs 66 million years ago, and in 2013 one the size of a house blew up over Chelyabinsk in Russia and hurt about 1,500 people. This was the first time that anyone had moved something in space on purpose. It works only if you have years of warning. A European craft, Hera, left in 2024 to look at the damage.',
    launched: '24 November 2021', ended: 'Hit Dimorphos on 26 September 2022',
    know: ['The asteroid was never a danger to us.'],
  },
};
