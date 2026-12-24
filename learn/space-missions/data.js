// The space missions learning page: what to say about each mission in the quiz (quizzes/space-missions/data.js), by its id.
//
//   text      a short summary, in our own words
//   launched  when it left
//   ended     when it landed, arrived or stopped
//   know      a fact or two worth knowing
//   remember  a way to remember it, if there’s a good one
//
// After a change: npm run check-learn

export const MISSIONS = {
  'sputnik-1': {
    text: 'A ball the size of a beach ball, with four aerials. It went round the Earth in 96 minutes, and anyone with a radio could hear it beep. America got a terrible fright.',
    launched: '4 October 1957', ended: 'Burned up after three months',
    know: ['Its batteries lasted three weeks.', 'What most people saw in the sky was the rocket behind it.', 'It led to NASA, which was founded the next year.'],
    remember: 'Sputnik means travelling companion.',
  },
  'sputnik-2': {
    text: 'Laika, a stray from the streets of Moscow, was the first animal to go round the Earth. There was no plan to bring her back.',
    launched: '3 November 1957', ended: 'Burned up in April 1958',
    know: ['It was built in under a month, for the 40th birthday of the Russian Revolution.', 'In 2002 it came out that she had died of heat within hours.'],
  },
  'luna-2': {
    text: 'It flew for a day and a half and hit the Moon near the Sea of Serenity, the first thing from Earth ever to reach another world.',
    launched: '12 September 1959', ended: 'Hit the Moon on 14 September',
    know: ['It carried metal balls made of little Soviet badges, which scattered.', 'Khrushchev gave President Eisenhower a copy the next day.'],
  },
  'vostok-1': {
    text: 'Yuri Gagarin went once round the Earth, in 108 minutes, and landed by parachute in a field. He was 27.',
    launched: '12 April 1961', ended: 'Landed the same day',
    know: ['He jumped out at 7 kilometres and came down apart from his capsule, which the Soviets kept quiet.', 'A farmer and her granddaughter were the first to meet him.', '“Poyekhali!” he said at the start: “Off we go!”'],
    remember: 'Gagarin was first in space, and Glenn the first American in orbit.',
  },
  'friendship-7': {
    text: 'John Glenn went round three times. A warning light said that his heat shield was loose, and he had to come down without knowing if it was true. It wasn’t.',
    launched: '20 February 1962', ended: 'Landed the same day',
    know: ['He asked for Katherine Johnson to check the computer’s sums by hand, as in the film Hidden Figures.', 'He went back in 1998, aged 77.'],
  },
  'vostok-6': {
    text: 'Valentina Tereshkova, a textile worker who parachuted for fun, spent nearly three days in space, longer than all the Americans until then put together.',
    launched: '16 June 1963', ended: 'Landed on 19 June',
    know: ['It was 19 years before another woman went.'],
    remember: 'Her call sign was Seagull.',
  },
  'voskhod-2': {
    text: 'Alexei Leonov floated outside for 12 minutes. His suit blew up like a balloon, and he had to let air out to get back in.',
    launched: '18 March 1965', ended: 'Landed the next day',
    know: ['They came down in a snowy forest, far off course, and spent two nights there with wolves and bears about.', 'He took crayons with him, and drew the sunrise.'],
  },
  'luna-9': {
    text: 'It bounced down on the Moon in an airbag and opened like a flower. It showed that a spacecraft wouldn’t sink into the dust.',
    launched: '31 January 1966', ended: 'Landed on 3 February',
    know: ['Jodrell Bank, near Manchester, picked up its pictures, and the Daily Express printed them before the Soviets did.'],
  },
  'apollo-8': {
    text: 'Three men went ten times round the Moon at Christmas in 1968. They were the first people to see the far side, and the whole Earth at once.',
    launched: '21 December 1968', ended: 'Splashed down on 27 December',
    know: ['They read from Genesis on television on Christmas Eve.', 'Bill Anders took Earthrise, one of the most famous photos ever.'],
    remember: 'Eight went round it, and Eleven landed.',
  },
  'apollo-11': {
    text: 'Neil Armstrong and Buzz Aldrin walked on the Moon for two and a half hours, while Michael Collins went round above them.',
    launched: '16 July 1969', ended: 'Landed on 20 July, home on 24 July',
    know: ['They landed with less than a minute’s fuel left.', 'Aldrin’s boot is in the famous print, and he’s the one in the famous photo.', 'They left a plaque: “We came in peace for all mankind.”'],
  },
  'apollo-13': {
    text: 'A tank blew up on the way. The three men lived in the lander, meant for two, went round the Moon and got home alive.',
    launched: '11 April 1970', ended: 'Splashed down on 17 April',
    know: ['They had to fit square filters into round holes with tape and cardboard to clean the air.', 'Tom Hanks played Jim Lovell in the film.', 'They went further from Earth than anyone until 2026.'],
    remember: 'Unlucky 13, launched at 13:13 in Houston.',
  },
  'apollo-17': {
    text: 'The last of the six landings. Gene Cernan and Harrison Schmitt, the only scientist to go, drove about in a car for three days.',
    launched: '7 December 1972', ended: 'Splashed down on 19 December',
    know: ['The Blue Marble, the photo of the whole Earth, was taken on the way.', 'Schmitt found orange soil.', 'Twelve people have walked on the Moon.'],
  },
  'chang-e-4': {
    text: 'The far side never faces the Earth, so China first had to put a satellite beyond the Moon to pass on messages.',
    launched: '7 December 2018', ended: 'Landed on 3 January 2019',
    know: ['A cotton seed sprouted on board, the first plant to grow on the Moon.', 'Its rover, Yutu-2, is named after the Jade Rabbit that lives there with the goddess Chang’e.'],
    remember: 'Chang’e is the Chinese goddess of the Moon.',
  },
  'chandrayaan-3': {
    text: 'It made India the fourth country to land on the Moon, days after a Russian craft had crashed trying.',
    launched: '14 July 2023', ended: 'Landed on 23 August 2023',
    know: ['Chandrayaan-2 had crashed there in 2019.', 'Its cost, about 75 million dollars, is less than that of many films about space.'],
    remember: 'Chandrayaan means Moon craft.',
  },
  'artemis-ii': {
    text: 'Four people flew round the Moon and back in ten days, further from Earth than anyone before.',
    launched: '1 April 2026', ended: 'Splashed down on 10 April 2026',
    know: ['The crew were Reid Wiseman, Victor Glover, Christina Koch and Jeremy Hansen, from Canada.', 'Koch was the first woman and Glover the first black person to go so far.'],
    remember: 'Artemis is Apollo’s twin sister.',
  },
  'salyut-1': {
    text: 'The first home in space. One crew couldn’t get in, and the next stayed 23 days, a record. A valve opened on their way down, and all three died.',
    launched: '19 April 1971', ended: 'Brought down in October 1971',
    know: ['They’re the only people to have died in space itself.', 'After it, cosmonauts wore spacesuits for the journey home.'],
    remember: 'Salyut means salute.',
  },
  skylab: {
    text: 'It was damaged as it went up, and its first crew had to put up a sunshade to save it. Three crews lived there, the last for 84 days.',
    launched: '14 May 1973', ended: 'Fell to Earth on 11 July 1979',
    know: ['Pieces landed in Western Australia, and the council of Esperance fined NASA 400 dollars for littering.', 'It had a shower.'],
  },
  'apollo-soyuz': {
    text: 'In the middle of the Cold War an American craft and a Soviet one joined up, and Tom Stafford and Alexei Leonov shook hands.',
    launched: '15 July 1975', ended: 'Undocked on 19 July',
    know: ['It was the last flight of an Apollo.', 'Each crew spoke the other’s language. Leonov said that Stafford’s Russian had an Oklahoma accent.'],
  },
  columbia: {
    text: 'The first spacecraft that could be used again. It took off like a rocket and landed like a glider.',
    launched: '12 April 1981', ended: 'Broke up on 1 February 2003',
    know: ['It flew 28 times.', 'Foam had knocked a hole in its wing on the way up, and all seven crew died as it came back.', 'The first flight was 20 years to the day after Gagarin’s.'],
  },
  mir: {
    text: 'It was built in space, piece by piece, and lived in for most of 15 years. Later Russians and Americans shared it.',
    launched: '20 February 1986', ended: 'Brought down on 23 March 2001',
    know: ['Valeri Polyakov stayed 437 days, still the longest single flight.', 'Helen Sharman, the first Briton in space, went there in 1991.', 'In 1997 a cargo ship crashed into it.'],
    remember: 'Mir can mean peace or world.',
  },
  'international-space-station': {
    text: 'As big as a football pitch, and the brightest thing in the night sky after the Moon and Venus. It goes round 16 times a day.',
    launched: '20 November 1998', ended: 'Still up; due to come down in about 2030',
    know: ['People have lived there since 2 November 2000.', 'They drink water made from their own sweat and urine.', 'Tim Peake ran the London Marathon there, strapped to a treadmill.'],
  },
  tiangong: {
    text: 'China’s own station, as it isn’t allowed to work with NASA. It’s about a fifth of the weight of the other one.',
    launched: '29 April 2021', ended: 'Still up',
    know: ['Three people live there at a time.', 'Two small stations with the same name tried things out first.'],
    remember: 'Heavenly palace.',
  },
  'hubble-space-telescope': {
    text: 'Its first pictures were blurred, because its mirror was wrong by a fiftieth of the width of a hair. Astronauts gave it what were nearly spectacles in 1993.',
    launched: '24 April 1990', ended: 'Still working',
    know: ['It helped to show that the universe is 13.8 billion years old, and growing ever faster.', 'It found thousands of galaxies in a patch of sky that looked empty.'],
    remember: 'Edwin Hubble showed that there are other galaxies, moving away from us.',
  },
  kepler: {
    text: 'It stared at 150,000 stars, waiting for them to dim a little as a planet went across. It showed that there are more planets than stars.',
    launched: '7 March 2009', ended: 'Switched off in 2018',
    know: ['When two of its wheels failed, engineers used the pressure of sunlight to keep it steady.'],
    remember: 'Johannes Kepler worked out how planets move.',
  },
  gaia: {
    text: 'It measured where the stars are and how they move, and made the best map there is of our galaxy.',
    launched: '19 December 2013', ended: 'Switched off in March 2025',
    know: ['It was so exact that it could have measured a coin on the Moon.', 'It showed that the galaxy swallowed a smaller one about 10 billion years ago.'],
  },
  'james-webb-space-telescope': {
    text: 'It sees heat, not light, so it can look through dust and further back in time than any other: to the first few hundred million years.',
    launched: '25 December 2021', ended: 'Still working',
    know: ['It works 1.5 million kilometres away, too far for anyone to go and mend.', 'It had to unfold itself, with 344 things that could each have ended it.', 'It cost about 10 billion dollars.'],
    remember: 'James Webb ran NASA when it was getting ready for the Moon.',
  },
  'viking-1': {
    text: 'It took the first clear pictures from the ground on Mars, and looked for life in the soil. Most people think that it found none.',
    launched: '20 August 1975', ended: 'Landed on 20 July 1976, worked until 1982',
    know: ['It landed seven years to the day after Apollo 11.', 'The ship above it photographed the hill that looks like a face.'],
  },
  sojourner: {
    text: 'It came down in airbags and bounced at least 15 times. Then a little six-wheeled car rolled out.',
    launched: '4 December 1996', ended: 'Landed on 4 July 1997, worked for 83 days',
    know: ['It was meant to last a week.', 'Matt Damon digs up its lander, Pathfinder, in The Martian.', 'A 12-year-old girl named it after Sojourner Truth, who fought against slavery.'],
  },
  opportunity: {
    text: 'It drove 45 kilometres, further than anything else on another world, and found that Mars once had water.',
    launched: '7 July 2003', ended: 'Landed on 25 January 2004, worked until June 2018',
    know: ['A dust storm covered its solar panels.', 'Its last message has been put as “My battery is low and it’s getting dark”.', 'Its twin, Spirit, landed three weeks before.'],
  },
  curiosity: {
    text: 'A laboratory on wheels, looking for places where life could once have been. It found the bed of an old lake.',
    launched: '26 November 2011', ended: 'Landed on 6 August 2012, still working',
    know: ['Landing was called the seven minutes of terror.', 'It hummed Happy Birthday to itself after its first year.', 'Its wheels print Morse code for JPL, the lab that built it.'],
  },
  perseverance: {
    text: 'It landed in an old river delta and is filling tubes with rock, in case there are signs of life in them.',
    launched: '30 July 2020', ended: 'Landed on 18 February 2021, still working',
    know: ['It made oxygen out of the air on Mars.', 'The parachute’s pattern was a code for “Dare mighty things”.', 'It has microphones, so we can hear the wind there.'],
  },
  ingenuity: {
    text: 'It weighed less than two bags of sugar and was meant to fly five times. It flew 72 times.',
    launched: '30 July 2020', ended: 'First flew on 19 April 2021, last on 18 January 2024',
    know: ['The air on Mars is about a hundredth as thick as ours, so its blades had to spin very fast.', 'It carried a scrap of cloth from the Wright brothers’ first plane.'],
  },
  'venera-7': {
    text: 'Venus is hot enough to melt lead. It fell over when it landed, and its weak signal was found on the tapes weeks later.',
    launched: '17 August 1970', ended: 'Landed on 15 December 1970',
    know: ['It lasted 23 minutes.'],
    remember: 'Venera is Russian for Venus.',
  },
  'pioneer-10': {
    text: 'The first to go through the asteroid belt, which people had feared would wreck it, and the first to Jupiter.',
    launched: '3 March 1972', ended: 'Passed Jupiter in December 1973, last heard in January 2003',
    know: ['Its plaque shows where the Earth is, for anyone who finds it.', 'It’s heading for the star Aldebaran, and will take about two million years.'],
  },
  'voyager-2': {
    text: 'The only craft to have been to all four giant planets, using the pull of each to swing on to the next.',
    launched: '20 August 1977', ended: 'Passed Uranus in 1986 and Neptune in 1989, still sending',
    know: ['It left two weeks before Voyager 1, which overtook it.', 'The planets line up like that only once in about 175 years.'],
    remember: 'Two saw the last two: Uranus and Neptune.',
  },
  'voyager-1': {
    text: 'It passed Jupiter and Saturn, then kept going, out of the Sun’s bubble in 2012 and into the space between the stars.',
    launched: '5 September 1977', ended: 'Passed Saturn in 1980, still sending',
    know: ['It carries a gold record with Bach, Chuck Berry, whale song and greetings in 55 languages.', 'It took the Pale Blue Dot, a picture of the Earth from 6 billion kilometres.', 'Its signal takes about a day to reach us.'],
  },
  galileo: {
    text: 'It dropped a probe into Jupiter’s clouds, and found signs of a salty ocean under the ice of the moon Europa.',
    launched: '18 October 1989', ended: 'Reached Jupiter in December 1995, ended in 2003',
    know: ['Its big aerial never opened, so it had to send everything through a small one.', 'It was crashed into Jupiter so that it wouldn’t carry germs to Europa.', 'It watched a comet hit Jupiter in 1994.'],
    remember: 'Galileo found Jupiter’s four big moons.',
  },
  'cassini-huygens': {
    text: 'An American craft that carried a European lander. It found water spraying out of the little moon Enceladus, and lakes of gas on Titan.',
    launched: '15 October 1997', ended: 'Reached Saturn in July 2004, ended in September 2017',
    know: ['Huygens made the furthest landing ever.', 'Cassini flew between Saturn and its rings 22 times, then dived in.'],
    remember: 'Huygens found Titan, and Cassini the gap in the rings.',
  },
  rosetta: {
    text: 'It chased a comet for ten years. Its lander, Philae, bounced twice and ended up on its side in the shade.',
    launched: '2 March 2004', ended: 'Reached the comet in August 2014, ended in September 2016',
    know: ['The comet is shaped like a rubber duck.', 'It was put gently down on the comet to finish.'],
    remember: 'Named after the Rosetta Stone, which unlocked the past.',
  },
  'new-horizons': {
    text: 'It took nine years to get to Pluto, flew past in a day, and showed us mountains of ice and a plain shaped like a heart.',
    launched: '19 January 2006', ended: 'Passed Pluto on 14 July 2015, still sending',
    know: ['When it left, Pluto was still a planet.', 'It has some of the ashes of Clyde Tombaugh, who found Pluto.', 'Later it passed a rock shaped like a snowman.'],
  },
  juno: {
    text: 'It dips close to Jupiter, then swings far out, to stay away from the worst of the radiation.',
    launched: '5 August 2011', ended: 'Reached Jupiter in July 2016',
    know: ['It carries three Lego figures: Jupiter, Juno and Galileo.', 'It found rings of cyclones round both poles.'],
    remember: 'In the myth, Juno could see through Jupiter’s clouds.',
  },
  'parker-solar-probe': {
    text: 'It has come within about 6 million kilometres of the Sun, at 690,000 kilometres an hour.',
    launched: '12 August 2018', ended: 'Closest to the Sun in December 2024',
    know: ['It would get from London to New York in under half a minute.', 'Its shield faces more than 900 degrees, while the instruments behind it stay at about room temperature.'],
    remember: 'Eugene Parker, who predicted the solar wind, watched it go.',
  },
  'osiris-rex': {
    text: 'It touched an asteroid for a few seconds, scooped up 121 grams of it, and dropped them in the desert in Utah as it flew by.',
    launched: '8 September 2016', ended: 'Dust home on 24 September 2023',
    know: ['The dust has the building blocks of life in it.', 'It’s gone on to another asteroid, Apophis, and got a new name, OSIRIS-APEX.', 'Brian May of Queen helped to choose where it touched down.'],
  },
  dart: {
    text: 'It was flown on purpose into a small asteroid that goes round a larger one. The hit cut half an hour off its orbit, and showed that we might push one away.',
    launched: '24 November 2021', ended: 'Hit Dimorphos on 26 September 2022',
    know: ['The asteroid was never a danger to us.', 'It sent back pictures until the second it hit.'],
  },
};
