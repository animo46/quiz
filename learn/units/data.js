// The units learning page: what to say about each unit in the quiz (quizzes/units/data.js), by its id.
//
//   text      a short summary, in our own words
//   about     something about that size
//   equals    what it’s the same as
//   stories   what to know about it, in full: [title, text]
//   fits      how it goes with the other units, and what came before it
//   know      facts worth knowing that the stories leave out (optional)
//   remember  a way to remember it, if there’s a good one
//
// After a change: npm run check-learn

export const UNITS = {
  metre: {
    text: 'France brought in the metre during the Revolution, as a ten-millionth of the way from the North Pole to the Equator. Now it’s set by the speed of light.',
    stories: [
      ['How the first metre was measured', 'In 1792, in the middle of the French Revolution, two astronomers set out to measure the distance from Dunkirk to Barcelona. From that they could work out the distance from the North Pole to the Equator, and a ten-millionth of it would be the new metre. Jean-Baptiste Delambre went north and Pierre Méchain went south. They were arrested as spies, and their towers were pulled down. It took them seven years. Méchain found a mistake in his figures, told nobody, and was tormented by it until he died.'],
      ['From a metal bar to the speed of light', 'The metre was then a platinum bar in Paris, and later a better one with two scratches on it. In 1960 it became a number of waves of orange light. Since 1983 it’s been how far light goes in one 299,792,458th of a second. So the speed of light can’t be measured any more: it’s fixed, and the metre depends on it.'],
    ],
    fits: 'Before the metre there were about 800 names for measures in France, and a pound or a foot changed from town to town. The metre was meant to be “for all people, for all time”. Litres and kilograms were built from it: a litre is a cube a tenth of a metre each way, and a litre of water weighs a kilogram. Only a handful of countries, America among them, don’t use it every day.',
    about: 'A bit more than a yard; a long step', equals: '1 metre = 3.28 feet',
    remember: 'The first of all metric units.',
  },
  kilogram: {
    text: 'The kilogram was the last unit to depend on an object, a cylinder of platinum and iridium in a vault outside Paris. Since 2019 it’s been worked out from a constant of nature.',
    stories: [
      ['The metal cylinder near Paris', 'From 1889 the kilogram was a cylinder of platinum and iridium about as big as a golf ball. It was kept near Paris under glass covers, in a safe with three keys held by three people. Copies went to other countries. When they were brought back to be compared, about once in 40 years, they no longer matched. The one in the vault had probably changed its weight very slightly, but as it was the kilogram, it counted as right whatever it weighed.'],
      ['How it’s set today', 'Scientists wanted to stop using a metal cylinder, which could be lost or scratched, to say what a kilogram is. They used a balance that weighs a thing against an electric force, and that links it to the Planck constant, a tiny number from the physics of atoms. In November 2018 countries voted for the new method at Versailles, and stood up and clapped. It began on 20 May 2019. The kilogram stayed the same size, so nothing in the shops had to change.'],
    ],
    fits: 'The kilogram started in the French Revolution as the weight of a litre of water. It was the last of the seven base units to depend on a thing made by people. The newton, the joule and the watt are all built on it. It’s odd that it already has kilo in it: a gram was thought too small to be the main unit.',
    about: 'A litre of water, or a bag of sugar', equals: '1 kilogram = 2.2 pounds',
  },
  second: {
    text: 'A second used to be a slice of a day. Since 1967 it’s been 9,192,631,770 ticks of a caesium atom.',
    stories: [
      ['Why there are 60 seconds in a minute', 'The Babylonians, in what’s now Iraq, counted in sixties about 4,000 years ago. Sixty divides neatly by 2, 3, 4, 5 and 6. The Greeks used that to divide circles and hours, first into 60 small parts, minutes, and then a second time into 60 more. Clocks good enough to show seconds weren’t made until the 1600s.'],
      ['Why clocks are set by atoms', 'For a long time a second was one part in 86,400 of a day. But the Earth is slowing down, because of the tides, and wobbles as well. In 1955 Louis Essen built a caesium clock near London that was steadier than the planet. In 1967 the second became a number of ticks of a caesium atom, and the Earth is now corrected to fit the clocks.'],
    ],
    fits: 'The second is the most exactly known of all the units, and the metre, the ampere and most of the others now depend on it. Leap seconds, added 27 times since 1972 to keep noon in the middle of the day, cause trouble for computers, and are due to be dropped by 2035.',
    about: 'About one heartbeat', equals: '86,400 seconds = 1 day',
    remember: 'It’s the second division of the hour. The minute is the first.',
  },
  ampere: {
    text: 'The ampere is how much electricity is flowing past.',
    stories: [
      ['The man it’s named after', 'In September 1820 André-Marie Ampère, a French professor, heard that a Dane, Hans Christian Ørsted, had seen a wire with a current in it move a compass needle. Within a week Ampère had shown that two wires with currents in them pull or push each other. He was very absent-minded. It’s said that he once did sums on the back of a cab and ran after it when it drove off.'],
      ['How much current is dangerous', 'When you get an electric shock, it isn’t the volts that hurt you but the current that goes through you, measured in amps. A thousandth of an amp is a tingle. At a hundredth your muscles lock and you can’t let go. A tenth can stop your heart. A fuse in a British plug is a thin wire that melts when too many amps go through, 3 for a lamp and 13 for a kettle.'],
    ],
    fits: 'The ampere is one of the seven base units, and the only one for electricity. The coulomb, volt, ohm, farad and the rest are worked out from it. Since 2019 it’s been set by counting electrons: about 6.24 million million million of them go past every second. If electricity were water in a pipe, amps would be the flow and volts the pressure.',
    about: 'A phone charger uses 1 to 3 amps', equals: '1 ampere = 1 coulomb a second',
    know: ['It’s named after André-Marie Ampère, whose name is on the Eiffel Tower.'],
  },
  kelvin: {
    text: 'The kelvin scale starts from absolute zero, the coldest anything can be. One kelvin is the same step as one degree Celsius.',
    stories: [
      ['What absolute zero is', 'Things are hot because their atoms jiggle. Cool them and the jiggling slows. William Thomson, a professor in Glasgow, worked out in 1848 that there must be a point where it can’t get any slower, and that a scale of temperature should start from there. It’s about –273°C. Nobody can ever quite reach it, but scientists have come within a tiny fraction of a billionth of a degree.'],
      ['The man it’s named after', 'William Thomson went to university at 10. He made a fortune from the first telegraph cable to work across the Atlantic, bought a yacht and was made a lord. He took his title from the little River Kelvin, which runs past the university. He could be wrong too: he said that the Earth was much too young for Darwin to be right.'],
    ],
    fits: 'The kelvin is one of the seven base units. The sizes of a kelvin and a degree Celsius are the same, only the starting points are different, so to change one to the other you add or take away 273.15. Space, away from the stars, is at about 2.7 kelvins, the last of the heat of the Big Bang. The surface of the Sun is about 5,800.',
    about: 'Water freezes at 273.15', equals: '0 kelvin = −273.15 °C',
  },
  mole: {
    text: 'A mole is a way of counting atoms, which are too small and too many to count one by one.',
    stories: [
      ['Why chemists count in moles', 'A baker counts eggs in dozens, and a chemist counts atoms in moles. A mole of anything is the same number of particles, 602 thousand million million million. The clever part is that a mole of carbon-12 weighs 12 grams and a mole of water about 18. So you can count atoms by putting them on a scale.'],
      ['How big a number it is', 'A mole of water is a mouthful. A mole of peas would cover the whole of Britain, and all the other land on Earth, many metres deep. If you’d been counting a million a second since the Big Bang you still wouldn’t be there. The number is named after Amedeo Avogadro, an Italian count who said in 1811 that equal amounts of any gas have the same number of particles in them. Nobody believed him for 50 years.'],
    ],
    fits: 'The mole is one of the seven base units, added in 1971. The name has nothing to do with the animal: it’s short for molecule. Since 2019 it’s been an exact number, and doesn’t depend on weighing carbon any more. Mole Day is on 23 October, because Americans write that 10/23.',
    about: '18 grams of water', equals: '1 mole = 602,214,076 thousand million million particles',
  },
  candela: {
    text: 'The candela says how bright a light looks to us from one direction.',
    stories: [
      ['Measuring light with candles', 'In 1860 a British law about gas lights said that they should be tested against a candle made of whale fat, burning at a certain speed. France had an oil lamp for it, and Germany had another. They didn’t agree. In 1948 countries settled on the glow of platinum as it sets hard, and gave it the Latin name for a candle.'],
      ['Why it’s based on green light', 'Your eyes see green best and red and violet badly. So a green light and a red light with the same power don’t look the same. The candela allows for that. Since 1979 it’s been tied to a green light of one exact colour, near the middle of what we can see. For a cat or a bee it would have to be different.'],
    ],
    fits: 'The candela is the seventh of the base units, and the only one that has to do with people. The lumen, which you see on boxes of light bulbs, is made from it, and says how much light comes out in all directions. An old 60-watt bulb gives about 800 lumens, and a new LED does it with 8 or 9 watts.',
    about: 'About one candle', equals: '1 candela = 1/683 of a watt of green light, in one direction',
    remember: 'Candela, candle.',
  },
  newton: {
    text: 'A newton is the force that speeds one kilogram up by a metre a second, every second.',
    stories: [
      ['Isaac Newton and the apple', 'Hold a small apple in your hand, and it’s pushing down with a force of about one newton. Isaac Newton said that he’d got the idea of gravity from watching an apple fall in his mother’s garden in Lincolnshire, in about 1666. His second law says that force is how heavy a thing is times how fast it speeds up, and the unit is just that law put into numbers.'],
      ['The difference between weight and mass', 'A bag of sugar has a mass of 1 kilogram anywhere. Its weight is the pull on it. On Earth that’s nearly 10 newtons, on the Moon it’s 1.6, and in orbit it feels like none. Bathroom scales really measure newtons and then print kilograms, so they’d be wrong on the Moon. A jet engine on a big plane pushes with about 400,000 newtons.'],
    ],
    fits: 'The newton was given its name in 1948, more than 200 years after Isaac Newton died. The pascal is a newton spread over a square metre, and the joule is the work of a newton pushing for a metre. In 1999 NASA lost a Mars craft because one team had used pounds of force and the other had taken them for newtons.',
    about: 'The weight of a small apple', equals: '1 newton = the weight of about 102 grams',
    remember: 'Newton’s apple weighs about a newton.',
  },
  pascal: {
    text: 'The pascal measures pressure, which is how much force presses on an area. One pascal is a very small pressure.',
    stories: [
      ['Blaise Pascal’s mountain experiment', 'Blaise Pascal, a Frenchman, was often ill and lived in Paris. In 1648 he asked his brother-in-law, Florin Périer, to carry a tube of mercury up the Puy de Dôme, a mountain of nearly 1,500 metres in the middle of France. The mercury dropped by about 8 centimetres on the way up. So the air presses less the higher you go. Pascal saw that it must run out in the end, with empty space beyond.'],
      ['How hard the air presses on you', 'The air above you presses on every square metre with the weight of about ten tonnes. You don’t notice, as you’re pushing back just as hard. At the top of Everest it’s a third as much. On Venus it’s 90 times more. A car tyre is at about 220,000 pascals above the air outside, and a stiletto heel can press harder than an elephant’s foot.'],
    ],
    fits: 'A pascal is one newton on a square metre, so it’s tiny, and people use hundreds or thousands of them. Weather maps use hectopascals, which are the same as the old millibars, and about 1,013 is normal. Blaise Pascal also built one of the first calculators, for his father, who was a tax collector, and began the study of chance to help a gambler.',
    about: 'A banknote lying flat on a table', equals: '101,325 pascals = the normal air pressure at sea level',
  },
  joule: {
    text: 'A joule is the energy you use to lift an apple a metre.',
    stories: [
      ['The brewer who measured heat', 'James Joule was the son of a rich brewer in Salford and did his science at home. In the 1840s he let falling weights turn a paddle in a tub of water and measured how much warmer it got, to a fraction of a degree. Work turned into heat, always at the same rate. Professors didn’t think that a brewer could measure so finely.'],
      ['Testing it at a waterfall', 'Joule reasoned that a waterfall should be a little warmer at the bottom. William Thomson, later Lord Kelvin, said that he met him in the Alps in 1847, on his honeymoon, with a huge thermometer, on his way to a waterfall. It was all spray, and he couldn’t get a good reading. For Niagara he worked out about a fifth of a degree.'],
    ],
    fits: 'A joule is the work done when a force of one newton pushes for one metre. What Joule showed is one of the great laws: energy is never made or lost, only changed from one kind to another. One joule every second is a watt. Food is measured in kilojoules or in calories, and a chocolate bar has about a million joules.',
    about: 'One heartbeat', equals: '4,184 joules = 1 food calorie',
  },
  watt: {
    text: 'The watt is how fast energy is used. A 60-watt bulb uses 60 joules every second.',
    stories: [
      ['James Watt and horsepower', 'James Watt, a Scottish instrument maker, made the steam engine three or four times better in the 1760s and 70s, when he was asked to mend a model of an old one. To sell his engines he had to tell mine owners how many horses each could replace. He watched ponies at a mill, worked out what they did and added a good bit, so that no buyer could complain. That’s 746 watts.'],
      ['How many watts things use', 'A phone charger takes about 5 or 10 watts, a television 100 and a kettle 3,000. Your body runs on about 100, the same as an old bright light bulb. A good cyclist can keep up 200 or 300 for an hour. A kilowatt-hour, the “unit” on an electricity bill, is a thousand watts for an hour, and a power station makes a thousand million watts or more.'],
    ],
    fits: 'A watt is one joule each second, so it’s how fast energy is used, while a joule is how much. Volts times amps gives watts. It was named in 1882, the first unit to be called after someone who worked with engines. Watt’s machines drove the Industrial Revolution, and he’s on the old £50 note with his partner, Matthew Boulton.',
    about: 'An LED bulb is about 10 watts', equals: '746 watts = 1 horsepower',
  },
  hertz: {
    text: 'The hertz is how many times something happens each second. Sound, light, radio and computers are all measured in it.',
    stories: [
      ['How radio waves were found', 'James Clerk Maxwell, a Scot, had worked out that there must be invisible waves of electricity and magnetism that go at the speed of light. In 1887 Heinrich Hertz, a German of 30, made a spark jump in one loop of wire and saw a tiny spark in another across the room. Asked what it was good for, he said “Nothing, I guess.” He died at 36, just before Guglielmo Marconi turned it into radio.'],
      ['What’s measured in hertz', 'The mains in Britain hums at 50 hertz. You can hear from about 20 to 20,000, though the top goes as you get older. Whales sing below that and bats squeak above it. FM radio is at about 100 million hertz. A phone’s chip ticks 3,000 million times a second, or 3 gigahertz.'],
    ],
    fits: 'One hertz is once a second. People used to say cycles per second, and changed in the 1960s. Heinrich Hertz’s radio waves were the proof that light, radio and heat rays are all the same thing at different speeds of shaking, and X-rays were added a year after he died. His nephew Gustav won a Nobel Prize. The car hire firm is no relation.',
    about: 'A heart beats at about 1 hertz', equals: '440 hertz = the A that orchestras tune to',
  },
  volt: {
    text: 'The volt is the push behind electricity, like the pressure in a pipe.',
    stories: [
      ['The first battery', 'In the 1780s Luigi Galvani, in Bologna, saw a dead frog’s leg kick when two metals touched it, and thought that there was electricity in the animal. Alessandro Volta, from Como, thought that it came from the metals. To prove it he piled up discs of zinc and copper, or silver, with salty cardboard in between. In 1800 he had the first battery. Napoleon made him a count.'],
      ['How many volts things use', 'A battery for a torch is 1.5 volts, a car’s is 12 and a British socket is 230. America uses 120, so their kettles are slow. Pylons carry up to 400,000, as higher volts lose less on the way. A shock from a door handle is thousands of volts and does you no harm, because hardly any current flows.'],
    ],
    fits: 'The volt is the push, the ampere is the flow and the ohm is what holds it back, and the three are tied together by Ohm’s law. Volta’s battery changed science. For the first time there was a steady current, and Humphry Davy used one to find sodium, potassium and four more elements within a year or two.',
    about: 'An AA battery is 1.5 volts', equals: '230 volts = a British socket',
    know: ['Lightning is hundreds of millions of volts.'],
    remember: 'Volta, volt.',
  },
  ohm: {
    text: 'The ohm is how hard it is for electricity to get through.',
    stories: [
      ['The man it’s named after', 'Georg Ohm was a locksmith’s son who taught at a school in Cologne. He made his own wires and tested them, and in 1827 he published a simple rule: double the volts and you double the current. German professors called it a web of naked fancies. He gave up his job and was poor for years. London gave him a medal in 1841, and he got a proper post in Munich only two years before he died.'],
      ['Why wires get hot', 'A wire that’s thin or long lets less through, as a narrow pipe does. The energy it holds back turns into heat. That’s bad in a power cable and just what you want in a toaster or an electric fire. Dry skin is about 100,000 ohms and wet skin perhaps 1,000, which is why you mustn’t touch switches with wet hands.'],
    ],
    fits: 'One ohm lets one ampere through for each volt of push. Turn it upside down and you get the siemens, which says how easily the current passes. The symbol is the Greek letter omega, Ω, because a capital O would look like a nought. If something has no ohms at all, it’s a superconductor.',
    about: 'An old kettle’s element is about 20 ohms', equals: '1 ohm = 1 volt for each ampere',
    remember: 'Volts divided by amps gives ohms.',
  },
  coulomb: {
    text: 'A coulomb is an amount of electricity: what one ampere carries in one second.',
    stories: [
      ['How he measured electric force', 'Charles-Augustin de Coulomb was a French army engineer who built a fort in Martinique and came home ill. In 1785 he hung a tiny rod from a thread as fine as a hair, put electric charges near its end, and saw how far the thread twisted. Twice as far apart, the force was a quarter as strong. Isaac Newton had found that gravity follows the same rule.'],
      ['How big a coulomb is', 'A coulomb is a lot of electricity to have standing still. When you rub a balloon on your jumper you move about a millionth of one. If you could put a coulomb on each of two balls a metre apart, they’d push each other with the force of nearly a million tonnes. In a wire it’s nothing special, as a kettle takes about 13 every second.'],
    ],
    fits: 'The coulomb is an amount, like a litre, and the ampere is a flow, like litres each second. Batteries use ampere-hours instead, and one of those is 3,600 coulombs. Electric force is so much stronger than gravity that it holds together everything you can touch.',
    about: 'A lightning bolt carries about 15 coulombs', equals: '1 coulomb = about 6.24 million million million electrons',
  },
  farad: {
    text: 'The farad measures capacitors, which hold electricity for a moment.',
    stories: [
      ['The man it’s named after', 'The unit was named in 1861 after Michael Faraday, who was still alive. He was a blacksmith’s son who learned science from the books he was given to bind, and found out how to make electricity by moving a magnet. He also found that what’s between two metal plates changes how much charge they hold. He turned down a knighthood, and twice said no to being president of the Royal Society.'],
      ['What capacitors are used for', 'A capacitor stores electric charge for a short time. The first one was a jar of water with foil on it, made in the Dutch town of Leiden in 1745. The man who touched it said that he wouldn’t do it again for the whole kingdom of France. Real ones are usually millionths of a farad, or less. A phone has hundreds of them. New “supercapacitors” of thousands of farads can power a bus from one stop to the next.'],
    ],
    fits: 'A farad holds one coulomb for each volt. A capacitor fills and empties much faster than a battery but doesn’t hold much, and that’s just right for a camera flash. When you touch a phone’s screen, your finger changes how many farads there are at that spot, and that’s how it knows.',
    about: 'Most capacitors are a millionth of a farad or less', equals: '1 farad = 1 coulomb for each volt',
    remember: 'Faraday with the end cut off.',
  },
  tesla: {
    text: 'The tesla is how strong a magnet is.',
    stories: [
      ['The man it’s named after', 'Nikola Tesla, a Serb born in what’s now Croatia, came to New York in 1884 with four cents in his pocket. He worked for Thomas Edison and fell out with him. His motors ran on current that goes to and fro, which can be sent a long way, and that’s what comes out of our sockets. He tore up a contract that would have made him very rich. He died alone in a hotel in 1943, where he’d spent his last years feeding the pigeons.'],
      ['How strong different magnets are', 'The Earth’s field turns a compass, though it’s only about 50 millionths of a tesla. A hospital scanner is 1.5 or 3, enough to pull a chair across the room. In 1997 scientists floated a live frog in 16. The strongest field ever kept steady is about 45, and some dead stars, called magnetars, have fields of a hundred thousand million teslas.'],
    ],
    fits: 'The tesla measures how strong magnetism is at one place, and the weber measures the total of it. It got its name in 1960. An older unit, the gauss, is ten thousand times smaller, and is still used for fridge magnets. The car company took Tesla’s name in 2003 because its first car used the kind of motor he’d invented.',
    about: 'A fridge magnet is about 0.005', equals: '1 tesla = 10,000 gauss',
  },
  weber: {
    text: 'The weber is the total amount of magnetism passing through something.',
    stories: [
      ['The man it’s named after', 'Wilhelm Weber was a German professor at Göttingen. In 1833 he and his friend Carl Friedrich Gauss, the great mathematician, strung a wire about a kilometre over the roofs of the town so that they could send each other messages. In 1837 the king of Hanover tore up the constitution. Weber and six others protested, two of the Brothers Grimm among them, and they were all sacked.'],
      ['What it measures', 'Think of a magnet’s field as threads running through a loop of wire. The tesla says how close together they are, and the weber counts them all. If the number changes, a current is pushed round the loop: one weber lost in a second gives one volt. That’s how every dynamo works, from a bicycle’s to a power station’s.'],
    ],
    fits: 'The weber goes with the tesla and the henry, the three units for magnetism. In the 1850s Weber and a colleague measured a number that links electricity with magnetism, and it came out at about the speed of light. James Clerk Maxwell saw what that meant: light is made of both. Say it “vay-ber”.',
    equals: '1 weber = 1 tesla over 1 square metre',
  },
  henry: {
    text: 'The henry is how strongly a coil fights a change in the current through it.',
    stories: [
      ['The man it’s named after', 'Joseph Henry was a poor boy from Albany, in New York State. The story is that he followed a rabbit under a church, came up through the floor into a library, and began to read. Later he wound the strongest electromagnets in the world, with silk torn from his wife’s petticoats round the wires. He found how magnetism makes a current at about the same time as Michael Faraday, and published it later.'],
      ['What a coil does', 'When you switch off the current in a coil, the coil tries to keep it going, and can throw out a spark of thousands of volts. That’s what fires the spark plugs in a petrol car. The more turns and the more iron, the more henries. A phone on a wireless charging pad and a card at a shop’s till both work through a pair of coils.'],
    ],
    fits: 'The henry measures coils as the farad measures capacitors, and with one of each you can tune a radio. It’s the only unit of the main system that’s named after an American, apart from Nikola Tesla, who became one. Henry was the first head of the Smithsonian in Washington, and started its weather reports.',
    about: 'Most coils are thousandths of a henry', equals: '1 henry = 1 volt when the current changes by 1 ampere a second',
    remember: 'Henrys, not Henries.',
  },
  siemens: {
    text: 'The siemens is how easily electricity gets through something. It’s the opposite of the ohm, which is how hard it is for electricity to get through.',
    stories: [
      ['Why it used to be called the mho', 'Lord Kelvin suggested in 1883 that the opposite of an ohm should be called a mho, which is ohm spelled backwards, with an upside-down omega, ℧, as its sign. Engineers loved it, and some still use it. In 1971 it was officially replaced by the siemens. If a wire has a resistance of 2 ohms, it lets through half a siemens.'],
      ['The man it’s named after', 'Werner von Siemens was one of 14 children of a poor German farmer, and joined the army to learn engineering. In 1847 he started a firm in a Berlin back yard to make telegraphs. His brother William ran things in London, and laid cables under the Atlantic. The firm built the first electric railway, in 1879, and is still one of the biggest in the world.'],
    ],
    fits: 'The siemens is one ampere for each volt, so it’s the ohm turned the other way up. It’s used to test how clean water is: pure water hardly conducts at all, and salt lets the current through. Doctors also use it for how nerves and skin let electricity pass. It never loses its last s, as that’s part of the name.',
    equals: '1 siemens = 1 divided by 1 ohm',
    remember: 'It keeps its s, even when there’s only one.',
  },
  becquerel: {
    text: 'A becquerel is one atom breaking up each second, which is hardly anything.',
    stories: [
      ['How radioactivity was found', 'Henri Becquerel, a French physicist, put some uranium away in a drawer in 1896, on a wrapped photographic plate. The plate went dark with no light at all. The atoms were breaking up by themselves. Later he carried a little radium in his waistcoat pocket and it burned him. He told Marie and Pierre Curie, who had given it to him, that he loved radium but was cross with it.'],
      ['Why the numbers are so big', 'One atom breaking up in a second is nothing, so the numbers are always huge and sound frightening. A banana is about 15 becquerels, because of the potassium in it. A kilogram of granite may be 1,000. You yourself are about 7,000. A smoke alarm has 37,000. What matters is which kind of radiation it is, and whether the source gets inside your body.'],
    ],
    fits: 'The becquerel took over in 1975 from the curie, which was named after Marie and Pierre Curie and is 37 thousand million times larger. It says only how many atoms are breaking up each second. The harm it might do to a person is measured in sieverts. It’s a sister to the hertz, as both just mean “each second”.',
    about: 'A banana is about 15', equals: '37,000 million becquerels = 1 curie, the old unit',
  },
  sievert: {
    text: 'The sievert is how much harm radiation could do to someone.',
    stories: [
      ['The man it’s named after', 'Rolf Sievert was a Swede whose father had left him a cable factory, and he used his money to build a laboratory. In the 1920s doctors were using X-rays and radium with no idea how much was too much. He measured what came out of the machines all over Sweden and worked out how to keep people safe. He charged nothing for years.'],
      ['How much radiation is dangerous', 'A flight to New York gives you about 0.04 thousandths of a sievert, from space. A chest X-ray is half that, and a full scan is about 10 thousandths. Workers in power stations are allowed 20 thousandths a year. The firemen at Chernobyl in 1986 took 4 to 16 whole sieverts in a night, and 28 of them died within months.'],
    ],
    fits: 'The becquerel counts atoms breaking up, and the sievert says what that does to you. It allows for the kind of radiation and which part of the body it hits. An older unit, the rem, is a hundred times smaller and is still used in America. Most people get about 2 or 3 thousandths a year, half of it from radon in the ground.',
    about: 'A chest X-ray is about 0.00002', equals: '1 sievert = 1,000 millisieverts',
    know: ['Four or five sieverts at once would kill half the people who got it.'],
  },
  'degree-celsius': {
    text: 'On the Celsius scale water freezes at 0 and boils at 100.',
    stories: [
      ['Why the scale was turned upside down', 'Anders Celsius, a Swedish astronomer, made his scale in 1742 with 0 for boiling water and 100 for ice. He’d shown that ice always melts at the same point, but that water boils at a lower one up a mountain. He died of tuberculosis two years later, at 42. Soon after that it was turned the right way up, perhaps by Carl Linnaeus, who named the plants.'],
      ['How Fahrenheit is different', 'Daniel Fahrenheit, a German glassblower in the Netherlands, had made the first good mercury thermometers in 1714. His nought was the coldest mixture of ice and salt that he could make, and he put a healthy person at 96. Water then froze at 32 and boiled at 212. America and a few islands still use it. The two scales meet at 40 degrees below zero.'],
    ],
    fits: 'The Celsius scale was called centigrade, a hundred steps, until 1948, when it was named after Celsius to avoid a muddle. Britain’s weather forecasts changed over in 1962. It’s now set by the kelvin, which has steps of the same size and starts from absolute zero, at –273.15°C. The lowest natural temperature measured on Earth is –89.2, in Antarctica, and the highest 56.7, in California.',
    about: 'A warm room is 20', equals: '°C × 1.8 + 32 = °F',
  },
  'light-year': {
    text: 'A light-year is how far light goes in a year. It’s for the distances to the stars.',
    stories: [
      ['Seeing the stars as they used to be', 'Light takes just over eight minutes to come from the Sun, so you see it as it was eight minutes ago. The light of the Pole Star left it more than 400 years ago, at about the time of Queen Elizabeth I. The Andromeda galaxy, the furthest thing most people can see with no telescope, is 2.5 million light-years off. Its light set out before there were any people like us.'],
      ['The first distance to a star', 'In 1838 Friedrich Bessel, a German who’d begun as a clerk, was the first to measure how far away a star is. It was 61 Cygni, and his answer was about 10 light-years. Newspapers needed a way to put such numbers, and light-year turned up in German in 1851. The fastest craft we’ve made would take about 7,000 years to go one light-year.'],
    ],
    fits: 'A light-year is about 63,000 astronomical units, the distance from here to the Sun. Astronomers mostly use the parsec, which is a bit over three light-years, but everyone else likes this one. Our galaxy is about 100,000 light-years across. In spite of the name, it’s never a time.',
    about: 'The nearest star beyond the Sun is 4.2 light-years away', equals: '1 light-year = 9.46 million million kilometres',
    remember: 'A distance, not a time.',
  },
  'astronomical-unit': {
    text: 'An astronomical unit is the distance from the Earth to the Sun, for measuring the solar system.',
    stories: [
      ['Captain Cook and the planet Venus', 'Astronomers knew how far apart the planets were compared with one another, but not in miles. Edmond Halley saw that if people on opposite sides of the Earth timed Venus crossing the Sun, they could work it out. It happened in 1761 and 1769. James Cook was sent to Tahiti to watch, and then went on to New Zealand and Australia. The answer was within a few per cent.'],
      ['The unlucky astronomer', 'Guillaume Le Gentil left France in 1760 to see Venus cross the Sun from India. War got in the way, and he was at sea on the day. He waited eight years for the next one, and it was cloudy. When he got home, after 11 years, he’d been declared dead, his wife had remarried and his relations were sharing out his things.'],
    ],
    fits: 'An astronomical unit is the distance from the Earth to the Sun, about 93 million miles, and since 2012 it’s been an exact number. Mercury’s about 0.4 and Neptune’s 30. Beyond the solar system it’s far too small, and the light-year and the parsec take over. Radar bounced off Venus in 1961 gave the first really good value.',
    about: 'Neptune is 30 away', equals: '1 astronomical unit = 149,597,870.7 kilometres',
    know: ['Voyager 1, the furthest thing people have sent, is about 170 away.'],
  },
  parsec: {
    text: 'The parsec comes from the way near stars seem to shift as the Earth goes round the Sun. Astronomers like it better than the light-year.',
    stories: [
      ['How the distance to a star is measured', 'Hold up a thumb and look at it with one eye and then the other, and it seems to jump. Stars do the same as the Earth goes from one side of the Sun to the other, six months apart. The nearer the star, the bigger the jump. If the jump is one second of arc, the width of a coin seen from about 3 miles, the star is one parsec away.'],
      ['Where the name comes from', 'Herbert Turner, an Oxford astronomer, squashed parallax and second together to make the word in 1913. Other astronomers had suggested the names siriometer and astron. He also helped to name Pluto: in 1930 he passed on the idea of an 11-year-old Oxford girl, Venetia Burney, to the American astronomers who had found it. No star but the Sun is within one parsec of us. The nearest is 1.3 away.'],
    ],
    fits: 'A parsec is 3.26 light-years, or about 206,000 astronomical units, and it’s what astronomers really use. The Gaia spacecraft has measured nearly two billion stars this way. Fans of Star Wars say that when Han Solo boasted of 12 parsecs he meant that he’d found a shorter way, past some black holes.',
    about: 'The nearest star is 1.3 away', equals: '1 parsec = 3.26 light-years',
    remember: 'Parallax and second of arc: par-sec.',
  },
  knot: {
    text: 'To find a ship’s speed in knots, sailors let out a rope with knots in it behind the ship, and counted how many went by while a sandglass ran.',
    stories: [
      ['Why ships’ speed is in knots', 'A sailor threw a flat piece of wood, the log, off the back of the ship on a long rope. It stayed more or less still in the water as the ship sailed on. The rope had knots in it about 47 feet apart. Another sailor turned over a sandglass that ran for 28 seconds and counted how many knots went through his fingers. Five knots meant five nautical miles an hour.'],
      ['How fast things go in knots', 'A sailing ship like HMS Victory made about 8 or 9 knots. The Titanic was doing about 22 when it hit the ice. A big container ship goes at 20, and the fastest sailing boat reached 65 in 2012. Planes use knots too: a jumbo jet cruises at about 490. So do weather forecasters, for the wind.'],
    ],
    fits: 'A knot is one nautical mile in an hour, and a nautical mile is a sixtieth of a degree round the Earth. So knots fit neatly on a chart. The speed was written down in a book, the logbook, and that’s where a log of anything comes from, including logging in to a computer.',
    about: 'A fast walk is 3 or 4 knots', equals: '1 knot = 1.15 miles an hour',
    know: ['“Knots an hour” is wrong, as the hour’s already in it.'],
  },
  'nautical-mile': {
    text: 'A nautical mile is one minute of latitude, so it’s easy to measure off on a chart.',
    stories: [
      ['How it fits the globe', 'Cut a circle right round the Earth through the poles. Divide it into 360 degrees, and each degree into 60 minutes. One minute is a nautical mile. A sailor who’s gone one degree north has gone 60 of them, and can read it off the side of the chart with a pair of dividers. No other mile will do that.'],
      ['How its length was agreed', 'The Earth is a little squashed, so a minute is longer near the poles than at the Equator. Britain used 6,080 feet and America something else. In 1929 a meeting in Monaco chose exactly 1,852 metres. Britain didn’t change until 1970. A country’s sea used to go out three miles, as that was about as far as a cannon could shoot.'],
    ],
    fits: 'A nautical mile is about 15% longer than a mile on land, which comes from the Roman soldiers’ thousand paces and has nothing to do with the size of the Earth. A ship that does one in an hour is going at one knot. Pilots use them too. A country’s own waters now go out 12, and its fishing rights 200.',
    about: 'From pole to Equator is 5,400', equals: '1 nautical mile = 1.15 miles',
    remember: 'It’s longer than a mile on land.',
  },
  fathom: {
    text: 'The fathom was how sailors measured the depth, with a lead weight on a line.',
    stories: [
      ['Measured by stretching your arms', 'In Old English fæthm meant to put your arms round something. A sailor hauled in a wet rope by stretching his arms out, and each stretch was about six feet. So the depth was counted in armfuls. In 1954 a law about the navy had it as a thousandth of a nautical mile, and in practice it was always six feet.'],
      ['How sailors measured the depth', 'A lead weight on a line was thrown over the side to find how deep it was. There was a hollow in the bottom with tallow in it, so that sand or shells stuck and showed what the bed was like. It was cold, wet work, and “swinging the lead” came to mean pretending to be busy. On the Mississippi the call for two fathoms was “mark twain”. The American writer Samuel Clemens, who had been a pilot on the river, took that as his pen name, Mark Twain.'],
    ],
    fits: 'Two yards make a fathom, and a cable is about 100 of them, or a tenth of a nautical mile. Charts changed to metres in the 1960s and 70s, though America still uses fathoms. To fathom something meant to get your arms round it, and then to get to the bottom of it. Burying someone “six feet under” is one fathom too.',
    about: 'As wide as your arms can stretch', equals: '1 fathom = 6 feet',
    know: ['“Full fathom five thy father lies” is from Shakespeare’s play The Tempest.'],
    remember: 'To fathom something is to get to the bottom of it.',
  },
  decibel: {
    text: 'The decibel goes up by multiplying: 10 more decibels is ten times the power, and sounds about twice as loud.',
    stories: [
      ['Named after Alexander Graham Bell', 'Alexander Graham Bell was a Scot who taught deaf people, as his father did. His mother was deaf, and so was his wife. He made the first telephone in Boston in 1876. In the 1920s the telephone company needed a way to say how much a signal faded in a long wire, and called its unit the bel after him. A bel was too big, so everyone uses tenths.'],
      ['How the scale works', 'Decibels multiply instead of adding. A second lawnmower beside the first makes 3 decibels more, not twice as many. Going from 60 to 90 is a thousand times the power, though it sounds about eight times as loud. Leaves rustle at 20. A rock concert is 110, and at 130 it hurts. When Krakatoa blew up in 1883 it was heard 3,000 miles away.'],
    ],
    fits: 'Decibels compare one thing with another, so they need a starting point. For sound that’s the quietest thing a young person can hear, and the quietest sounds a dog can hear are below nought. Radio engineers use them for signals. The scale for earthquakes works in much the same way, by multiplying.',
    about: 'Talking is about 60, and a jet taking off about 140', equals: '1 decibel = a tenth of a bel',
    know: ['Noise above 85 can harm your hearing over time.'],
    remember: 'Bel is from Alexander Graham Bell.',
  },
  hectare: {
    text: 'The hectare is for land: farms, forests and parks.',
    stories: [
      ['Where it comes from', 'When the French made the metre in the 1790s they needed something to measure fields with. They took a square ten metres each way and called it an are. It was too small for farmers, so they used a hundred of them, a hectare, from the Greek for a hundred. The are has nearly died out, though it’s still used for gardens in parts of Europe.'],
      ['What a hectare looks like', 'Imagine a square with sides as long as a 100-metre running track. Trafalgar Square is a bit over one hectare. A football pitch is about 0.7. The Amazon has been losing something like a million hectares or more of forest a year. A square kilometre is 100 hectares, and an average farm in England is under 90.'],
    ],
    fits: 'A hectare is about two and a half acres, and the acre is the old British measure for land. Farmers here have to use hectares for official forms, and many still talk in acres. It isn’t quite a proper part of the metric system, but it’s allowed because it’s so handy.',
    about: 'A rugby pitch, more or less', equals: '1 hectare = 2.47 acres',
    know: ['Hyde Park is about 140.'],
  },
  litre: {
    text: 'A litre is a cube 10 centimetres each way.',
    stories: [
      ['A cube of water', 'The litre came in with the metre in France, in 1795. It’s a cube ten centimetres along each side. The litre and the kilogram were made to fit each other, as a litre of cold water weighs a kilogram. In 1901 they were made to fit exactly, and that put the litre out by 28 parts in a million. It was put right in 1964.'],
      ['The joke about Mr Litre', 'In 1978 Ken Woolner, a Canadian teacher, wrote a story for a chemistry magazine. It said that the litre was named after Claude Émile Jean-Baptiste Litre, a wine bottle maker, who had a daughter called Millie. Some people took it as true, and it was printed as fact. The name really comes from litron, an old French measure for grain.'],
    ],
    fits: 'A litre is 1.76 pints. Petrol in Britain has been sold in litres since the 1980s, but milk and beer are often still in pints, and cars’ thirst is still given in miles to the gallon. A cubic metre is a thousand litres, and that much water weighs a tonne. We each use about 140 litres a day.',
    about: 'A carton of juice', equals: '1 litre = 1.76 pints',
    know: ['Its symbol can be a capital L, so that it isn’t taken for a 1.'],
    remember: '“A litre of water’s a pint and three-quarters.”',
  },
  tonne: {
    text: 'A tonne is a thousand kilograms, or a cubic metre of water.',
    stories: [
      ['Named after barrels of wine', 'A tun was a huge barrel of wine, and holds about 250 gallons. In the Middle Ages ships were taxed on how many tuns they could carry, so the size of a ship was its tonnage. A full tun weighed about 2,000 pounds or a bit more, and that became a weight. The French spelled it tonne, and used it for 1,000 kilograms.'],
      ['Three different tons', 'There’s the metric tonne, at 1,000 kilograms, the old British long ton of 2,240 pounds, 1,016 kilograms, and the American short ton of 2,000 pounds, 907. An elephant’s about 5 tonnes, a double-decker bus 12, and a blue whale 150. The Eiffel Tower’s iron is 7,300 tonnes, and people burn enough coal, oil and gas to give out nearly 40 thousand million tonnes of carbon dioxide a year.'],
    ],
    fits: 'A tonne is a cubic metre of water, just as a kilogram’s a litre. Strictly it ought to be a megagram, and nobody says that. The old British ton was 20 hundredweight, and there were 160 stone in one. The tonne and the ton are so close that in conversation it hardly matters.',
    about: 'A small car', equals: '1 tonne = 0.98 of an old British ton',
    remember: 'The French spelling is the metric one.',
  },
  calorie: {
    text: 'The calorie on food packets warms a kilogram of water by a degree. In science that’s a kilocalorie, a thousand small ones.',
    stories: [
      ['How counting calories began', 'Wilbur Atwater, an American chemist, shut people in a sealed room in the 1890s and measured the heat they gave out while they ate, slept and rode a bicycle. He burned foods to see what was in them, and his numbers are still on packets. In 1918 Lulu Hunt Peters, a doctor from California, told women to count calories. Her book on it sold two million copies.'],
      ['Two kinds of calorie', 'A scientist’s calorie warms one gram of water by one degree. The one on food is a thousand of those. It should be written with a capital C, or as kcal, and mostly isn’t. A person needs about 2,000 to 2,500 a day. Running a mile uses only about 100, so it’s much easier not to eat the biscuit than to run it off.'],
    ],
    fits: 'The calorie came from France in the 1820s and is really a measure of heat. Then James Joule showed that heat and work are the same thing, so the joule can do for both, and scientists gave the calorie up. European packets have to show kilojoules as well, and almost nobody looks at them.',
    about: 'A banana is about 100', equals: '1 food calorie = 4,184 joules',
    remember: 'Calor is Latin for heat.',
  },
  byte: {
    text: 'A byte is eight bits, each a 1 or a 0. It’s enough to store one letter.',
    stories: [
      ['Who made up the word', 'Werner Buchholz, a German-born engineer at IBM, made up the word in 1956 while he was working on a computer called Stretch. A bit is a single 1 or 0, and he wanted a name for a mouthful of them. At first a byte could be any size up to six. IBM’s big machines of 1964 used eight, and everybody copied them.'],
      ['How many bytes things take up', 'Eight bits can be set in 256 ways, which is plenty for the letters, numbers and marks of English. Apollo 11 went to the Moon with about 74 thousand bytes. One photo on your phone is about 3 million. A film’s a few thousand million, or gigabytes. It’s said that people now make more than 400 million million million bytes a day.'],
    ],
    fits: 'A thousand bytes is a kilobyte, or it’s 1,024, as computers count in twos. So a new disk always looks smaller on the screen than on the box. After mega and giga come tera, peta and exa, and in 2022 two more prefixes were agreed, ronna and quetta, because the numbers had outgrown the names. Internet speeds are in bits, eight to the byte.',
    about: 'One letter of the alphabet', equals: '1 byte = 8 bits',
    know: ['It was spelled with a y so that nobody would mistake it for bit.'],
    remember: 'Bits make a bite.',
  },
  inch: {
    text: 'An inch is one twelfth of a foot. An English law of about 1300 made it three grains of barley, end to end.',
    stories: [
      ['Three grains of barley', 'A law from about 1300 said that three dry, round grains of barley make an inch, and 12 inches make a foot. British and American shoe sizes still go up by one barleycorn, a third of an inch, for each size. King David I of Scotland is said to have used the thumbs of three men, a big one, a middling one and a little one, and taken the average.'],
      ['When British and American inches differed', 'An American inch used to be a hair longer than a British one, and it caused trouble in the Second World War, when the two made parts for each other’s engines. Carl Edvard Johansson, a Swede who made very exact steel blocks, had already just called it 25.4 millimetres. In 1959 America, Britain and others agreed to do the same.'],
    ],
    fits: 'An inch is a twelfth of a foot, and there are 36 in a yard. Its name comes from the Latin uncia, a twelfth, and so does ounce. Screens of televisions and phones are measured in it all over the world, corner to corner, even in countries that have had metres for 200 years. In many languages inch and thumb are the same word.',
    about: 'The top joint of a thumb', equals: '1 inch = 2.54 centimetres',
    remember: 'In French, inch and thumb are the same word.',
  },
  foot: {
    text: 'A foot is twelve inches. The Romans used it, and it’s been a bit different nearly everywhere.',
    stories: [
      ['Different feet in different places', 'The Roman foot was about 29.6 centimetres. Paris had one of 32.5, and nearly every town in Europe had its own. That’s one reason why people think that Napoleon, the French emperor, was tiny. He was five feet two in French feet, which is about five feet six or seven in ours, quite usual for the time. A man’s bare foot is really nearer ten inches than twelve.'],
      ['A fair way to measure a foot', 'A German book of about 1535 says how to do it fairly. Stop 16 men as they come out of church on Sunday, tall ones and short ones, and have them put their left feet one behind the other. That’s a rod, and a sixteenth of it is a foot. The picture shows them standing there in their hats, looking patient.'],
    ],
    fits: 'Twelve inches make a foot and three feet make a yard. Most people in Britain still know their height in feet and inches. Pilots nearly everywhere, metric countries too, give their height in feet, so that nobody makes a deadly mistake. China and a few others use metres.',
    about: 'A man’s shoe, size 11 or so', equals: '1 foot = 30.48 centimetres',
  },
  yard: {
    text: 'Henry I is said to have made the yard the distance from his nose to his thumb.',
    stories: [
      ['Henry I’s arm', 'William of Malmesbury, a monk writing in the 1100s, said that Henry I made the yard as long as his own arm. The story grew that it was from the tip of his nose to his thumb. Drapers measured cloth just like that, holding it to the nose and stretching out an arm. The word’s older, and meant a stick or a twig, as in the yards of a ship.'],
      ['The official yard that burned', 'The official yard was a brass rod kept at the Houses of Parliament. In October 1834 workmen burned some old wooden tally sticks in a stove under the House of Lords, and the whole place went up. The yard was ruined. A new one was made and copies were hidden about, one of them built into a wall at Parliament. There are brass ones that you can still check yours against at Greenwich.'],
    ],
    fits: 'A yard is three feet, and since 1959 it’s been exactly 0.9144 metres. A chain is 22 of them and a mile’s 1,760. Cricket pitches, the penalty spot at 12, and all of American football are in yards. British road signs still use them, but the distances have really been measured in metres.',
    about: 'A long stride', equals: '1 yard = 0.9144 metres',
    remember: 'Three feet make a yard.',
  },
  chain: {
    text: 'Edmund Gunter made a real chain of 100 links in 1620, to measure land.',
    stories: [
      ['Edmund Gunter’s real chain', 'Edmund Gunter was an English clergyman and mathematician. In 1620 he made a real chain, 66 feet long, with 100 links. Two people could drag it across a field. It was clever, because it joined the old measures to counting in tens: ten square chains are one acre. George Washington used one when he was a young surveyor.'],
      ['Where you can still see it used', 'Surveyors carried chains across America, Canada and Australia. Streets there are often exactly 66 feet wide, and city blocks are so many chains long. The squares of farmland you see from a plane over Kansas were laid out with them. In Britain a railway bridge usually has a small plate with two numbers, the miles and the chains from the start of the line.'],
    ],
    fits: 'A chain is 22 yards, and there are 10 in a furlong and 80 in a mile. It’s best known as the length of a cricket pitch between the wickets, set down in the laws of 1744. An acre is a chain wide and a furlong long.',
    about: 'A cricket pitch', equals: '1 chain = 22 yards',
  },
  furlong: {
    text: 'A furlong is the length of a furrow that oxen could plough before they needed a rest.',
    stories: [
      ['How far an ox could plough', 'Furlong is from furrow-long. A team of eight oxen pulling a heavy plough could go about 220 yards before they had to stop for breath. Turning them was hard work, so fields were cut into long, thin strips. In some English villages you can still see the ridges in the grass, with a slight S-bend where the team began to swing round.'],
      ['How it changed the mile', 'The Roman mile was 5,000 feet. In England land was measured in furlongs, and eight of them didn’t fit. In 1593 Queen Elizabeth’s Parliament made the mile eight furlongs, 5,280 feet, instead of changing the furlong, because that would have upset who owned what. It was a law to stop building near London.'],
    ],
    fits: 'A furlong is ten chains, or an eighth of a mile, and a furlong by a chain is an acre. Only horse racing keeps it alive now. Two of the most famous English races are the Derby, at 12 furlongs, and the St Leger, at about 14 and a half. In Burma, road signs had furlongs on them until not long ago. For a joke, scientists give the speed of light in furlongs a fortnight.',
    about: 'About 200 metres', equals: '1 furlong = 220 yards',
    remember: 'Furrow-long.',
  },
  mile: {
    text: 'A mile was once a thousand paces of a Roman soldier. Parliament changed it to eight furlongs in 1593, which is why it’s such an odd number.',
    stories: [
      ['A thousand Roman paces', 'A Roman pace was two steps, left and right, about five feet. A thousand, mille passus, made a mile. Soldiers put up stones along the roads to mark them, and over 100 of these are known in Britain. In 1593 the English mile was made a bit longer so that eight furlongs would fit, which is why it’s 5,280 feet.'],
      ['The first four-minute mile', 'Many people thought that nobody could run a mile in under four minutes. On 6 May 1954, on a windy evening in Oxford, Roger Bannister, a medical student who’d been at work that morning, did it in 3 minutes 59.4 seconds. The man with the microphone got as far as “three…” and the cheering drowned the rest. The record lasted for only 46 days. It’s now 3 minutes 43.'],
    ],
    fits: 'A mile is 1,760 yards or about 1.6 kilometres. Britain planned to change its road signs to kilometres in the 1970s and gave up, and America tried and gave up as well. The nautical mile, at sea, is something else and is longer. The London Marathon is 26 miles 385 yards, because of where the royal box was at the Olympics of 1908.',
    about: '20 minutes’ walk', equals: '1 mile = 1.61 kilometres',
    know: ['Britain, the United States and Liberia are among the few countries with miles on their road signs.'],
    remember: 'Mille is Latin for a thousand.',
  },
  hand: {
    text: 'A hand is the width of a hand, thumb and all, and only used for horses.',
    stories: [
      ['How it became four inches', 'The Egyptians used the width of a hand 5,000 years ago, and seven of them made a royal cubit. In England a hand might be anything from three to five inches. In 1541 Henry VIII wanted bigger horses for his wars, and ordered that small ones shouldn’t be bred. His law said that a hand is four inches, and it still is.'],
      ['How a horse is measured', 'A horse is measured to the top of its shoulders, the withers, because it keeps moving its head. The number after the point is inches, so 15.3 is one inch short of 16. Shire horses are often 17 or 18. The tallest ever was Sampson, a Shire born in 1846, who’s said to have been 21.2½, over seven feet at the shoulder.'],
    ],
    fits: 'There are three hands in a foot. It’s one of the many old measures that came from the body, with the foot itself, the inch from a thumb, the yard from an arm and the fathom from both. It lives on in Britain, Ireland, America, Canada and Australia. Most of Europe measures its horses in centimetres.',
    about: 'A Shetland pony is 9 or 10', equals: '1 hand = 4 inches',
    know: ['A horse under 14.2 is a pony.'],
  },
  acre: {
    text: 'An acre is one chain by one furlong.',
    stories: [
      ['A day’s ploughing', 'An acre was what one man with a team of eight oxen could plough in a day. Acre is simply an Old English word for a field, like the German Acker. How big it was depended on how heavy the soil was. Edward I fixed it in about 1300 at 40 rods long and 4 rods wide, which is a furlong by a chain.'],
      ['Forty acres and a mule', 'In January 1865, near the end of the American Civil War, General William Sherman ordered that land taken from slave owners should go to freed families, up to 40 acres each. Some got army mules as well. About 40,000 people settled. Before the year was out the new president, Andrew Johnson, gave the land back to the old owners. “Forty acres and a mule” still means a broken promise.'],
    ],
    fits: 'There are 640 acres in a square mile and about two and a half in a hectare. The Domesday Book of 1086 counted land in hides, enough for one family, and a hide was usually reckoned as 120 acres. A football pitch is a little under two acres. Winnie-the-Pooh, the bear in the children’s stories, lives in the Hundred Acre Wood.',
    about: 'A bit over half a football pitch', equals: '1 acre = 0.4 hectares',
    know: ['A long, thin acre was easier to plough, as the oxen didn’t have to turn so often.'],
  },
  pint: {
    text: 'A pint is an eighth of a gallon. Pubs can sell beer only by the pint, or a third, a half or two thirds of one.',
    stories: [
      ['Beer glasses and the law', 'It’s against the law in Britain to sell draught beer in anything but a pint or a third, half or two thirds of one. The glass has a mark to prove that it’s big enough. For three centuries it was a crown, and then the European CE mark from 2006, and now the crown can be used again. A pint of milk in a returnable bottle is protected by law as well.'],
      ['British and American pints', 'In 1824 Britain threw out its old gallons, one for wine and one for ale, and made a new one. America had already gone its own way and kept the old wine gallon. So an American pint is 473 millilitres and a British one 568. In George Orwell’s novel Nineteen Eighty-Four an old man complains that he can’t get a pint any more: a half litre isn’t enough, and a whole one’s too much.'],
    ],
    fits: 'A pint is an eighth of a gallon and a bit over half a litre. It’s 20 fluid ounces in Britain and 16 in America. “A pint’s a pound the world around,” Americans say, but a British pint of water is a pound and a quarter. The word may come from the Latin for painted, after a line painted on a jug.',
    about: 'A glass of beer', equals: '1 pint = 568 millilitres',
    know: ['“Mind your Ps and Qs” may or may not be about pints and quarts.'],
  },
  gallon: {
    text: 'A gallon is eight pints. It was fixed in 1824 as ten pounds of water.',
    stories: [
      ['Why the American gallon is smaller', 'Until 1824 there was a wine gallon, a bigger ale gallon and a corn gallon that was something in between. The Weights and Measures Act swept them away. The new Imperial gallon was what ten pounds of water fills. America had been independent for nearly 50 years and took no notice. It still has Queen Anne’s wine gallon, of 1707.'],
      ['The plane that ran out of fuel', 'In July 1983 an Air Canada jet ran out of fuel at 41,000 feet. Canada was changing from gallons and pounds to litres and kilograms, and somebody had used the wrong number. The plane had less than half of what it needed. The captain, Bob Pearson, flew gliders for fun. He brought it down on an old airfield at Gimli where a car race was going on. Nobody was badly hurt.'],
    ],
    fits: 'Eight pints make a gallon, or about four and a half litres. A British car’s “50 miles to the gallon” would be under 42 in America, for the same car, as the gallon there is smaller. Petrol pumps here changed to litres in the 1980s. A firkin of beer is 9 gallons and a barrel is 36.',
    about: 'A big bottle for a water cooler is about four', equals: '1 gallon = 4.55 litres',
  },
  ounce: {
    text: 'An ounce is a sixteenth of a pound.',
    stories: [
      ['Why gold has its own ounce', 'Gold is weighed in troy ounces, named after the fair at Troyes, in France. There are 12 of them in a troy pound, and each is 31.1 grams. The ordinary kitchen ounce is 28.35, and there are 16 to the pound. So an ounce of gold is heavier than an ounce of feathers, and yet a pound of gold is lighter than a pound of feathers.'],
      ['Why it’s written oz', 'The Roman uncia was a twelfth of a pound. In old Italian it was onza, and that’s where oz comes from. The Wizard of Oz probably isn’t named after it. The writer, L. Frank Baum, said that he looked at his filing cabinet and saw a drawer marked O to Z.'],
    ],
    fits: 'Ounce and inch are the same Latin word, a twelfth, and only the inch still is one. The snow leopard’s old name, ounce, is a different word altogether. A fluid ounce is an amount of liquid, about what an ounce of water fills. Sixteen ounces are a pound, and 14 pounds are a stone.',
    about: 'A slice of bread', equals: '1 ounce = 28.35 grams',
    remember: 'Oz is from the old Italian onza.',
  },
  pound: {
    text: 'A pound is sixteen ounces. The money was once a pound of silver.',
    stories: [
      ['Why it’s written lb', 'The Romans weighed with a libra, which was also a pair of scales, as in the star sign. A libra pondo was a pound by weight. English kept the second word as pound, and the first as lb. The £ is also an L, for libra, with a line through it. In Italy the lira came from the same place, and so did the livre in France.'],
      ['How a weight became money', 'In Saxon England 240 silver pennies weighed a pound, and that was a pound of money. It stayed at 240 pence until 1971, when it went to 100. The pound is the oldest money still in use. A pound of silver would now cost several hundred of them. In Shakespeare’s The Merchant of Venice, the moneylender Shylock demands a pound of a man’s flesh when a loan isn’t paid back.'],
    ],
    fits: 'A pound is 16 ounces, and there are 14 in a stone. Since 1959 it’s been exactly 0.45359237 of a kilogram. Shops here have had to use kilograms on their labels since 2000. Steve Thoburn, a greengrocer in Sunderland, was convicted in 2001 for selling bananas by the pound, and the papers called him the Metric Martyr.',
    about: 'A loaf is nearly two', equals: '1 pound = 453.6 grams',
  },
  stone: {
    text: 'A stone is fourteen pounds, and hardly used outside Britain and Ireland.',
    stories: [
      ['When people weighed with real stones', 'People weighed things against a stone kept for the purpose, and each town and trade had its own. A stone of glass was 5 pounds, of meat 8, and of cheese 16. The Bible says that you shouldn’t carry two kinds in your bag, a big one and a small one. For wool it was 14, and England was rich from wool, so that was the one that won.'],
      ['Who still uses it', 'The British and Irish are nearly the only people who say that they weigh eleven stone. Americans say 154 pounds, and everyone else says 70 kilograms. Trade in stones was ended by law in 1985, but nobody minds what you do at home. Boxers and jockeys are still weighed in stones and pounds.'],
    ],
    fits: 'A stone is 14 pounds, and eight of them make a hundredweight. The plural is stone too: you say ten stone, not ten stones. Edward III fixed the wool stone in the 1300s, so that it could be taxed properly. The word carat, for diamonds, has a similar history, and comes from the seed of the carob tree.',
    about: 'A big dog is five', equals: '1 stone = 6.35 kilograms',
    remember: 'A fortnight of pounds: fourteen.',
  },
  hundredweight: {
    text: 'A hundredweight is eight stone, or 112 pounds.',
    stories: [
      ['Why it isn’t a hundred pounds', 'A hundredweight was once 100 pounds. Then people selling wool and other goods gave a bit over, and the hundred crept up to 108 and then to 112 pounds, which is eight stone of 14. Edward III set it down in the 1300s. The Americans thought that this was silly and went back to 100. So their ton, of 20 hundredweight, is 2,000 pounds and ours was 2,240.'],
      ['Sacks of coal and Big Ben', 'Until the 1980s and later, coal came to British houses in sacks of a hundredweight, 50 kilograms. The coalman carried them on his back, with a leather pad, and tipped them down a hole in the pavement. Church bells are still weighed in hundredweights. Big Ben is about 270 of them, or 13.7 tonnes.'],
    ],
    fits: 'A hundredweight is written cwt: the c is the Roman number for a hundred, and wt is short for weight. Twenty of them are a ton, and a quarter of one is 28 pounds, or two stone. A sack of cement used to be a hundredweight. It’s now 25 kilograms, about half as much, to save people’s backs.',
    about: 'A big sack of coal', equals: '1 hundredweight = 50.8 kilograms',
  },
};
