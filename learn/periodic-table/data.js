// The Periodic Table learning page: what to say about each element in the quiz (quizzes/periodic-table/data.js), by id.
//
//   type    what kind of element it is
//   found   when it was found or first made, and by whom
//   melts   its melting point, rounded (left out where it isn't known, or is only predicted)
//   text    a short summary, in our own words, which follows the quiz's own line about it
//   know    a fact worth knowing
//
// Facts are from each element's Wikipedia article, linked at the foot of its page. After a change: npm run check-learn

export const ELEMENTS = {
  hydrogen: {
    type: 'Nonmetal, a gas', found: '1766, by Henry Cavendish', melts: '–259°C',
    text: 'Stars, including the Sun, shine by squeezing it together into helium. With oxygen it makes water, and its name means “water maker”.',
    know: 'It lifted the Hindenburg airship, which burned in 1937.',
  },
  helium: {
    type: 'Noble gas', found: '1868, in light from the Sun', melts: 'Never, unless it’s squeezed: it stays liquid however cold it gets',
    text: 'It is named after Helios, the Greek god of the Sun. It is lighter than air and doesn’t burn, so it fills balloons and airships.',
    know: 'It makes your voice squeaky because sound travels faster in it. It’s also used to cool MRI scanners.',
  },
  lithium: {
    type: 'Alkali metal', found: '1817, by Johan August Arfwedson', melts: '181°C',
    text: 'It is so light that it floats on water, fizzing as it goes, and soft enough to cut with a knife. Chile and Australia have a great deal of it.',
    know: 'It has been used as a medicine for bipolar disorder since the 1940s.',
  },
  beryllium: {
    type: 'Alkaline earth metal', found: '1798, by Louis-Nicolas Vauquelin', melts: '1,287°C',
    text: 'A stiff, very light metal used in spacecraft and missiles. X-rays go straight through it, so it makes the windows of X-ray machines. The dust is poisonous.',
    know: 'Its salts taste sweet, and it was once called glucinium.',
  },
  boron: {
    type: 'Metalloid', found: '1808, in London and Paris', melts: '2,076°C',
    text: 'It comes mostly from borax, dug up in Turkey and California. Tough borosilicate glass, such as Pyrex, is made with it, and so are fibreglass and some washing powders.',
    know: 'Plants need a little of it to grow.',
  },
  carbon: {
    type: 'Nonmetal', found: 'Known since ancient times', melts: 'It turns straight into gas, at about 3,640°C',
    text: 'Every living thing is built round it, because its atoms join up in long chains and rings. It’s also in coal, oil and natural gas, which is why burning them makes carbon dioxide.',
    know: 'Carbon-14, which decays slowly, is used to work out the age of old bones and wood.',
  },
  nitrogen: {
    type: 'Nonmetal, a gas', found: '1772, by Daniel Rutherford', melts: '–210°C',
    text: 'Plants can’t use it straight from the air. In the early 1900s Fritz Haber and Carl Bosch found a way to make it into fertiliser, which now helps to feed about half the world.',
    know: 'Liquid nitrogen, at –196°C, is used to freeze food and warts.',
  },
  oxygen: {
    type: 'Nonmetal, a gas', found: '1770s, by Carl Wilhelm Scheele and Joseph Priestley', melts: '–219°C',
    text: 'Nearly all animals need to breathe it, and plants give it out. It makes up almost half the weight of the Earth’s crust, locked up in rocks.',
    know: 'Ozone, high in the air, is oxygen with three atoms instead of two. It blocks harmful rays from the Sun.',
  },
  fluorine: {
    type: 'Halogen, a pale yellow gas', found: '1886, by Henri Moissan', melts: '–220°C',
    text: 'It reacts with nearly everything, and several chemists were hurt or killed trying to get hold of it. In safe forms it’s in toothpaste, and in the non-stick coating Teflon.',
    know: 'Moissan won the Nobel Prize for it in 1906.',
  },
  neon: {
    type: 'Noble gas', found: '1898, by William Ramsay and Morris Travers', melts: '–249°C',
    text: 'It was found by cooling air until it turned liquid, then letting it slowly boil away. It reacts with almost nothing. Signs in other colours use other gases.',
    know: 'Its name is Greek for “new”.',
  },
  sodium: {
    type: 'Alkali metal', found: '1807, by Humphry Davy', melts: '98°C',
    text: 'A soft metal that catches fire in water. Joined with chlorine it’s ordinary salt. Your nerves need it to send signals.',
    know: 'It gave old street lamps their orange glow.',
  },
  magnesium: {
    type: 'Alkaline earth metal', found: '1755, by Joseph Black', melts: '650°C',
    text: 'A light metal used in cars, laptops and aircraft. It sits at the centre of chlorophyll, the green in plants.',
    know: 'It was burned in old camera flashes, and is still used in flares and fireworks.',
  },
  aluminium: {
    type: 'Metal', found: '1825, by Hans Christian Ørsted', melts: '660°C',
    text: 'It is so hard to get out of its ore that it was once worth more than gold. Electricity made it cheap in the 1880s, and now it’s in cans, foil and planes.',
    know: 'The tip of the Washington Monument is made of it. Recycling a can takes about 5% of the energy of making a new one.',
  },
  silicon: {
    type: 'Metalloid', found: '1824, by Jöns Jacob Berzelius', melts: '1,414°C',
    text: 'After oxygen, it’s the most common element in the Earth’s crust. Sand is mostly silicon and oxygen, and is melted to make glass.',
    know: 'Silicon Valley, in California, is named after it. Silicone, with an e, is a rubbery material made from it.',
  },
  phosphorus: {
    type: 'Nonmetal', found: '1669, by Hennig Brand', melts: '44°C, for the white kind',
    text: 'The German who found it was looking for a way to make gold. White phosphorus glows in the dark and catches fire in air. Red phosphorus is on the side of matchboxes.',
    know: 'It’s in DNA and bones, and most of what’s dug up goes into fertiliser.',
  },
  sulfur: {
    type: 'Nonmetal', found: 'Known since ancient times', melts: '115°C',
    text: 'A yellow solid found round volcanoes. It’s in gunpowder, and in the bad smells of rotten eggs, skunks and garlic. Most of it is made into sulfuric acid.',
    know: 'Jupiter’s moon Io is yellow and orange because of it. Chemists now spell it with an f, even in Britain.',
  },
  chlorine: {
    type: 'Halogen, a greenish gas', found: '1774, by Carl Wilhelm Scheele', melts: '–102°C',
    text: 'It’s poisonous, and was the first gas used on a large scale as a weapon, at Ypres in 1915. In tiny amounts it makes drinking water safe.',
    know: 'Half of ordinary salt is chlorine. It’s also in PVC plastic.',
  },
  argon: {
    type: 'Noble gas', found: '1894, by Lord Rayleigh and William Ramsay', melts: '–189°C',
    text: 'It makes up almost 1% of the air, much more than carbon dioxide. Because it won’t react, it’s used to fill light bulbs and double glazing, and to protect metal while it’s welded.',
    know: 'It was the first of the noble gases to be found on Earth.',
  },
  potassium: {
    type: 'Alkali metal', found: '1807, by Humphry Davy', melts: '64°C',
    text: 'It bursts into lilac flames in water. The body needs it for nerves and muscles, and plants need it too, so most of it goes into fertiliser.',
    know: 'A little of it is radioactive, which makes bananas very slightly radioactive as well.',
  },
  calcium: {
    type: 'Alkaline earth metal', found: '1808, by Humphry Davy', melts: '842°C',
    text: 'The most common metal in the human body, at about a kilogram in each adult. Shells, coral, marble and cement are all made of its compounds.',
    know: 'Limelight, once used in theatres, came from heating lime, which is calcium and oxygen.',
  },
  scandium: {
    type: 'Transition metal', found: '1879, by Lars Fredrik Nilson', melts: '1,541°C',
    text: 'A light metal that makes aluminium stronger. It’s used in aircraft, bike frames and baseball bats, but very little is made each year.',
    know: 'Mendeleev had left a gap for it in his table ten years before it was found.',
  },
  titanium: {
    type: 'Transition metal', found: '1791, by William Gregor', melts: '1,668°C',
    text: 'A Cornish vicar found it in black sand from a stream. It doesn’t rust, and the body doesn’t reject it. Most of it is used as a white powder in paint, sun cream and toothpaste.',
    know: 'It’s named after the Titans of Greek myth. The Guggenheim Museum in Bilbao is covered in it.',
  },
  vanadium: {
    type: 'Transition metal', found: '1801, by Andrés Manuel del Río', melts: '1,910°C',
    text: 'A little of it makes steel much tougher, for springs and tools. Henry Ford used it in the Model T. Some sea creatures collect it in their blood.',
    know: 'It was found twice. Its first finder was talked out of it, and a Swede found it again in 1830.',
  },
  chromium: {
    type: 'Transition metal', found: '1797, by Louis-Nicolas Vauquelin', melts: '1,907°C',
    text: 'The shiny coating on old cars and bathroom taps. Its name comes from the Greek for colour, because its compounds are so bright.',
    know: 'It makes emeralds green as well as rubies red.',
  },
  manganese: {
    type: 'Transition metal', found: '1774, by Johan Gottlieb Gahn', melts: '1,246°C',
    text: 'A hard, brittle metal. It’s in ordinary batteries, and there are lumps rich in it all over the floor of the deep sea.',
    know: 'Cave painters used its black ore more than 15,000 years ago. Don’t mix it up with magnesium.',
  },
  iron: {
    type: 'Transition metal', found: 'Known since ancient times', melts: '1,538°C',
    text: 'The metal the modern world is built on, mostly as steel, which is iron with a little carbon. It carries oxygen in your blood and makes it red.',
    know: 'The first iron people used fell from the sky, as meteorites. A dagger of it was buried with Tutankhamun.',
  },
  cobalt: {
    type: 'Transition metal', found: 'About 1735, by Georg Brandt', melts: '1,495°C',
    text: 'It has coloured glass and pottery blue for thousands of years. Now it’s wanted for rechargeable batteries. Most of it comes from the Democratic Republic of the Congo.',
    know: 'It’s in vitamin B12.',
  },
  nickel: {
    type: 'Transition metal', found: '1751, by Axel Fredrik Cronstedt', melts: '1,455°C',
    text: 'Most of it goes into stainless steel. It’s also in coins, guitar strings and batteries, and with iron it makes up the Earth’s core.',
    know: 'Its name comes from “Old Nick”, a demon that German miners blamed for ore that looked like copper but wasn’t.',
  },
  copper: {
    type: 'Transition metal', found: 'Known since ancient times', melts: '1,085°C',
    text: 'One of the first metals people worked, about 10,000 years ago. It carries electricity so well that most wiring is made of it.',
    know: 'It’s named after Cyprus, where the Romans got it. An octopus has blue blood, because it uses copper instead of iron.',
  },
  zinc: {
    type: 'Transition metal', found: 'Known in India by the Middle Ages', melts: '420°C',
    text: 'Mixed with copper it makes brass. People need a little in their food to heal and to fight off illness.',
    know: 'American cents are nearly all zinc, under a thin layer of copper.',
  },
  gallium: {
    type: 'Metal', found: '1875, by Paul-Émile Lecoq de Boisbaudran', melts: '30°C',
    text: 'It melts at just under 30°C, so a spoon made of it disappears in a cup of tea. With arsenic or nitrogen it makes LEDs, lasers and fast chargers.',
    know: 'Mendeleev had predicted it, and most of its properties. It’s named after Gaul, the old name for France.',
  },
  germanium: {
    type: 'Metalloid', found: '1886, by Clemens Winkler', melts: '938°C',
    text: 'A shiny grey element a lot like silicon. It’s now used in fibre-optic cables and the lenses of night-vision cameras.',
    know: 'Mendeleev had predicted this one as well, and called it “ekasilicon”.',
  },
  arsenic: {
    type: 'Metalloid', found: 'Known since the Middle Ages', melts: 'It turns straight into gas, at about 615°C',
    text: 'It has no taste and was easy to buy, and was called “inheritance powder”. A test invented in 1836 made it much easier to catch poisoners.',
    know: 'It was in a bright green dye used on Victorian wallpaper and dresses, which made people ill.',
  },
  selenium: {
    type: 'Nonmetal', found: '1817, by Jöns Jacob Berzelius', melts: '221°C',
    text: 'It carries electricity better when light shines on it, so it was used in early solar cells, light meters and photocopiers.',
    know: 'People need a tiny amount in their food, but too much is poisonous.',
  },
  bromine: {
    type: 'Halogen, a red-brown liquid', found: '1826, by Antoine Jérôme Balard', melts: '–7°C',
    text: 'Its name is Greek for “stench”. It’s taken from very salty water, such as the Dead Sea, and used to stop furniture and electronics catching fire.',
    know: 'The purple dye worn by Roman emperors, made from sea snails, has bromine in it.',
  },
  krypton: {
    type: 'Noble gas', found: '1898, by William Ramsay and Morris Travers', melts: '–157°C',
    text: 'Its name is Greek for “hidden”. It’s a rare gas in the air, used in some lights and lasers.',
    know: 'From 1960 to 1983 the metre was defined by the light it gives out.',
  },
  rubidium: {
    type: 'Alkali metal', found: '1861, by Robert Bunsen and Gustav Kirchhoff', melts: '39°C',
    text: 'A soft metal that catches fire in air. It was found from two red lines in its light, with the spectroscope its finders had just invented.',
    know: 'It’s used in small, cheap atomic clocks, like those in GPS satellites.',
  },
  strontium: {
    type: 'Alkaline earth metal', found: '1790, by Adair Crawford', melts: '777°C',
    text: 'The village is Strontian, in the Highlands, where lead miners dug up the rock it was found in. It was also used in the glass of old television screens.',
    know: 'Strontium-90, from nuclear bomb tests, gets into bones in place of calcium.',
  },
  yttrium: {
    type: 'Transition metal', found: '1794, by Johan Gadolin', melts: '1,526°C',
    text: 'It made the red in old colour televisions, and is in lasers, LEDs and some cancer drugs.',
    know: 'A material made with it, in 1987, was the first to lose all electrical resistance at a temperature that liquid nitrogen can reach.',
  },
  zirconium: {
    type: 'Transition metal', found: '1789, by Martin Heinrich Klaproth', melts: '1,852°C',
    text: 'It doesn’t rust and hardly stops neutrons, so it holds the fuel in nuclear reactors. The fake diamonds are cubic zirconia.',
    know: 'Crystals of zircon from Australia, 4.4 billion years old, are the oldest bits of the Earth ever found.',
  },
  niobium: {
    type: 'Transition metal', found: '1801, by Charles Hatchett', melts: '2,477°C',
    text: 'It’s added to steel for pipelines, cars and jet engines. Almost all of it comes from Brazil.',
    know: 'Its finder called it columbium, after America, and some Americans went on using that name until recently. In myth, Niobe was the daughter of Tantalus.',
  },
  molybdenum: {
    type: 'Transition metal', found: '1778, by Carl Wilhelm Scheele', melts: '2,623°C',
    text: 'It has one of the highest melting points of any element, and makes steel hard even when it’s hot. Its ore is a slippery black powder used as a lubricant.',
    know: 'Bacteria need it to turn nitrogen from the air into something plants can use.',
  },
  technetium: {
    type: 'Transition metal, radioactive', found: '1937, by Carlo Perrier and Emilio Segrè', melts: '2,157°C',
    text: 'Its name is Greek for “artificial”. It’s the lightest element with no stable form, so there’s hardly any on Earth. Hospitals inject it to take pictures of bones and organs.',
    know: 'It was found in a piece of a machine for smashing atoms, sent to Sicily by post.',
  },
  ruthenium: {
    type: 'Transition metal', found: '1844, by Karl Ernst Claus', melts: '2,334°C',
    text: 'A rare, hard metal like platinum. It makes electrical contacts last longer, and thin layers of it are used in hard disks.',
    know: 'It was found in ore from the Ural mountains.',
  },
  rhodium: {
    type: 'Transition metal', found: '1804, by William Hyde Wollaston', melts: '1,964°C',
    text: 'A silvery metal that never tarnishes, so it’s used to coat jewellery. It can be the most expensive precious metal of all.',
    know: 'Its name is from the Greek for rose, after its pink salts. Paul McCartney was once given a rhodium-plated disc for his record sales.',
  },
  palladium: {
    type: 'Transition metal', found: '1802, by William Hyde Wollaston', melts: '1,555°C',
    text: 'It can soak up hundreds of times its own volume of hydrogen. Most of it goes into catalytic converters, which clean car exhausts.',
    know: 'Its finder put it on sale without a name attached, and people thought it was a fake.',
  },
  silver: {
    type: 'Transition metal', found: 'Known since ancient times', melts: '962°C',
    text: 'It’s been made into coins and jewellery for thousands of years. It also reflects light better than any other metal, and photographs used to depend on it.',
    know: 'Argentina is named after it, from the Latin argentum. So is its symbol, Ag.',
  },
  cadmium: {
    type: 'Transition metal', found: '1817, by Friedrich Stromeyer', melts: '321°C',
    text: 'A soft, poisonous metal that builds up in the body. It was used in rechargeable batteries until safer ones came along. Monet liked its yellows.',
    know: 'Waste from a mine in Japan gave people “itai-itai”, or “ouch-ouch”, disease.',
  },
  indium: {
    type: 'Metal', found: '1863, by Ferdinand Reich and Theodor Richter', melts: '157°C',
    text: 'It’s so soft that you can mark it with a fingernail. It’s named after the bright indigo line in its light, not after India.',
    know: 'One of its finders was colour-blind, so he had to ask the other what colour the line was.',
  },
  tin: {
    type: 'Metal', found: 'Known since ancient times', melts: '232°C',
    text: 'The Bronze Age depended on it, and Cornwall was a great source. Food “tins” are really steel, with a thin layer of tin to stop rust.',
    know: 'A bar of tin makes a crying sound when it’s bent.',
  },
  antimony: {
    type: 'Metalloid', found: 'Known since ancient times', melts: '631°C',
    text: 'A brittle, silvery element used to make lead harder and plastics safer from fire. Its compounds were medicines for centuries, though they’re poisonous.',
    know: 'Some people think Mozart was killed by a dose of it.',
  },
  tellurium: {
    type: 'Metalloid', found: '1782, by Franz-Joseph Müller von Reichenstein', melts: '450°C',
    text: 'It’s about as rare as platinum in the Earth’s crust. It’s used in solar panels, and in rewritable DVDs.',
    know: 'It’s one of the few elements that gold joins up with in nature. There’s a town called Telluride in Colorado.',
  },
  iodine: {
    type: 'Halogen, a dark solid', found: '1811, by Bernard Courtois', melts: '114°C',
    text: 'It was found in seaweed ash, by a Frenchman making gunpowder for Napoleon’s armies. The body needs it for the thyroid gland, so it’s often added to salt.',
    know: 'It turns starch blue-black, and was dabbed on cuts to kill germs.',
  },
  xenon: {
    type: 'Noble gas', found: '1898, by William Ramsay and Morris Travers', melts: '–112°C',
    text: 'A rare, heavy gas in the air. Spacecraft such as Dawn, which went to the asteroid belt, use it in their engines.',
    know: 'It was thought not to react with anything until 1962, when Neil Bartlett made a compound of it.',
  },
  caesium: {
    type: 'Alkali metal', found: '1860, by Robert Bunsen and Gustav Kirchhoff', melts: '29°C',
    text: 'A soft gold-coloured metal that melts on a warm day and explodes in water. It’s named after the sky-blue lines in its light.',
    know: 'A second is 9,192,631,770 of the vibrations it’s known for. Clocks that use them would lose less than a second in millions of years.',
  },
  barium: {
    type: 'Alkaline earth metal', found: '1808, by Humphry Davy', melts: '727°C',
    text: 'A heavy metal, named from the Greek for heavy. X-rays can’t get through it, so it shows up the stomach and gut. It makes fireworks green.',
    know: 'The form used for X-rays is safe only because it doesn’t dissolve. Others are poisonous, and one is used to kill rats.',
  },
  lanthanum: {
    type: 'Lanthanide, a rare earth metal', found: '1839, by Carl Gustaf Mosander', melts: '920°C',
    text: 'Its name is Greek for “to lie hidden”, because it was hiding in another element’s ore. It’s in camera lenses, and there are several kilograms in the battery of an older hybrid car.',
    know: 'It’s used in ponds to stop algae growing.',
  },
  cerium: {
    type: 'Lanthanide, a rare earth metal', found: '1803, by Jöns Jacob Berzelius and Wilhelm Hisinger', melts: '795°C',
    text: 'It’s more common than tin. It’s used to polish glass, and in self-cleaning ovens and catalytic converters.',
    know: 'It’s named after Ceres, which had been found two years before and is now called a dwarf planet.',
  },
  praseodymium: {
    type: 'Lanthanide, a rare earth metal', found: '1885, by Carl Auer von Welsbach', melts: '931°C',
    text: 'It was one half of a “twin” element that turned out to be two. It’s in strong magnets and aircraft engines, and colours glass and enamel yellow.',
    know: 'It’s in the goggles that welders and glassblowers wear.',
  },
  neodymium: {
    type: 'Lanthanide, a rare earth metal', found: '1885, by Carl Auer von Welsbach', melts: '1,022°C',
    text: 'The other half of the same pair as praseodymium. Its magnets, made with iron and boron, are in headphones, electric cars and wind turbines.',
    know: 'Its name means “new twin”. Glass coloured with it looks purple in daylight and blue under some lamps.',
  },
  promethium: {
    type: 'Lanthanide, radioactive', found: '1945, in the United States', melts: '1,042°C',
    text: 'All its forms are radioactive, and there’s only about half a kilogram of it in the whole of the Earth’s crust at any time. It was found in the waste from a nuclear reactor.',
    know: 'It has been used in glow-in-the-dark paint and in batteries for spacecraft.',
  },
  samarium: {
    type: 'Lanthanide, a rare earth metal', found: '1879, by Paul-Émile Lecoq de Boisbaudran', melts: '1,072°C',
    text: 'Its magnets, made with cobalt, keep working when they’re very hot. They were in the first Sony Walkman headphones.',
    know: 'It was the first element to be named after a person, even if only through a mineral.',
  },
  europium: {
    type: 'Lanthanide, a rare earth metal', found: '1901, by Eugène-Anatole Demarçay', melts: '826°C',
    text: 'It glows red or blue under ultraviolet light, which helps to show up forged euro notes. It also made the red in colour televisions.',
    know: 'It’s the most reactive of the rare earths.',
  },
  gadolinium: {
    type: 'Lanthanide, a rare earth metal', found: '1880, by Jean Charles Galissard de Marignac', melts: '1,312°C',
    text: 'It’s magnetic when it’s cold, and stops being so at about 20°C, close to room temperature. It’s also very good at soaking up neutrons, so it’s used in nuclear reactors.',
    know: 'It’s named, through a mineral, after Johan Gadolin, who found the first rare earth.',
  },
  terbium: {
    type: 'Lanthanide, a rare earth metal', found: '1843, by Carl Gustaf Mosander', melts: '1,356°C',
    text: 'A soft, silvery metal. An alloy of it changes shape in a magnetic field, and can turn a window or a table into a loudspeaker.',
    know: 'It and erbium had their names swapped by mistake in the 1860s, and they’ve stayed that way.',
  },
  dysprosium: {
    type: 'Lanthanide, a rare earth metal', found: '1886, by Paul-Émile Lecoq de Boisbaudran', melts: '1,407°C',
    text: 'Its finder needed more than 30 tries to separate it. It helps magnets keep their strength when they’re hot, as in electric cars and wind turbines.',
    know: 'Most of it is mined in China and Myanmar.',
  },
  holmium: {
    type: 'Lanthanide, a rare earth metal', found: '1878, by Jacques-Louis Soret and Marc Delafontaine', melts: '1,461°C',
    text: 'It has the strongest magnetism of any element, so it’s used to concentrate the field in powerful magnets. Lasers made with it break up kidney stones.',
    know: 'A Swede, Per Teodor Cleve, found it as well, and named it after his home city.',
  },
  erbium: {
    type: 'Lanthanide, a rare earth metal', found: '1843, by Carl Gustaf Mosander', melts: '1,529°C',
    text: 'Light that has travelled a long way through a fibre-optic cable is given a boost by a piece of glass with erbium in it. It also colours glass pink.',
    know: 'Dentists and skin doctors use erbium lasers.',
  },
  thulium: {
    type: 'Lanthanide, a rare earth metal', found: '1879, by Per Teodor Cleve', melts: '1,545°C',
    text: 'One of the rarest of the rare earths, though there’s still far more of it than gold. It’s used in small X-ray machines and in lasers for surgery.',
    know: 'An American chemist purified it about 15,000 times over to get a pure sample.',
  },
  ytterbium: {
    type: 'Lanthanide, a rare earth metal', found: '1878, by Jean Charles Galissard de Marignac', melts: '824°C',
    text: 'A soft metal used to strengthen steel and in lasers. Clocks made with it are so steady that they would lose or gain less than a second in the age of the universe.',
    know: 'The others of the four are yttrium, terbium and erbium.',
  },
  lutetium: {
    type: 'Transition metal, a rare earth', found: '1907, by Georges Urbain and others', melts: '1,652°C',
    text: 'The hardest and densest of the rare earths, and one of the dearest. A radioactive form is used to treat some cancers.',
    know: 'Three people found it at about the same time, and argued over the name for years.',
  },
  hafnium: {
    type: 'Transition metal', found: '1923, by Dirk Coster and George de Hevesy', melts: '2,233°C',
    text: 'It’s so like zirconium that it hid inside it for more than a century. It soaks up neutrons, so it’s used in the control rods of reactors, and it’s in modern computer chips.',
    know: 'Hafnia is the Latin name. Niels Bohr, who worked in the city, had said where to look for it.',
  },
  tantalum: {
    type: 'Transition metal', found: '1802, by Anders Gustaf Ekeberg', melts: '3,017°C',
    text: 'It hardly reacts with anything, so it’s used in surgery to mend bones. In phones it makes tiny parts that store electric charge.',
    know: 'In myth, Tantalus stood in water he could never drink. The metal can stand in acid without taking any in.',
  },
  tungsten: {
    type: 'Transition metal', found: '1783, by Juan José and Fausto Elhuyar', melts: '3,422°C',
    text: 'It was the glowing wire in old light bulbs. It’s nearly as hard as anything when it’s joined with carbon, and is used for drills and cutting tools.',
    know: 'Its name is Swedish for “heavy stone”. It’s about as heavy as gold, so gold-plated tungsten has been passed off as gold bars.',
  },
  rhenium: {
    type: 'Transition metal', found: '1925, by Walter Noddack, Ida Tacke and Otto Berg', melts: '3,186°C',
    text: 'One of the rarest elements in the Earth’s crust, and one of the last stable ones to be found. It has the highest boiling point of all.',
    know: 'A Japanese chemist found it in 1908, but put it in the wrong place in the table.',
  },
  osmium: {
    type: 'Transition metal', found: '1803, by Smithson Tennant', melts: '3,033°C',
    text: 'A hard, bluish metal, about twice as heavy as lead. A piece the size of a brick would weigh over 30 kilograms. It was used for the tips of fountain pens.',
    know: 'It’s named after the Greek for smell, because one of its compounds stinks, and is very poisonous.',
  },
  iridium: {
    type: 'Transition metal', found: '1803, by Smithson Tennant', melts: '2,446°C',
    text: 'Almost as dense as osmium, and the metal that stands up best to rust and acid. It’s used in spark plugs.',
    know: 'It’s named after Iris, goddess of the rainbow, for its many-coloured salts. The kilogram was a lump of platinum and iridium in Paris until 2019.',
  },
  platinum: {
    type: 'Transition metal', found: 'Known in South America before Columbus', melts: '1,768°C',
    text: 'Spanish gold miners in Colombia thought it was a nuisance. It’s rarer than gold, and is used in jewellery, catalytic converters and cancer drugs.',
    know: 'A record goes “platinum” after it goes gold.',
  },
  gold: {
    type: 'Transition metal', found: 'Known since ancient times', melts: '1,064°C',
    text: 'A soft, heavy yellow metal that never rusts or tarnishes. That is why gold from ancient tombs still shines, and why it has been used for coins and jewellery for thousands of years.',
    know: 'It can be beaten so thin that light shines through it. It carries electricity well, so there is a little in most phones.',
  },
  mercury: {
    type: 'Metal, a liquid', found: 'Known since ancient times', melts: '–39°C',
    text: 'Its other name is quicksilver, and its symbol is from the Greek for “water-silver”. It was in thermometers and barometers, but it’s poisonous and is being phased out.',
    know: 'Hat makers used it and got ill, which is where “mad as a hatter” is often said to come from.',
  },
  thallium: {
    type: 'Metal', found: '1861, by William Crookes', melts: '304°C',
    text: 'A soft, very poisonous metal, once sold to kill rats. It’s named after the Greek for a green shoot, for the green line in its light.',
    know: 'A nurse who had read The Pale Horse recognised the signs of it in a sick child in 1977, and saved her.',
  },
  lead: {
    type: 'Metal', found: 'Known since ancient times', melts: '327°C',
    text: 'A soft, heavy metal. The Romans made water pipes of it. It was added to petrol and paint until people saw how much it harmed children’s brains.',
    know: 'Pencils have never had lead in them. It’s graphite, which is carbon.',
  },
  bismuth: {
    type: 'Metal', found: 'Known since ancient times', melts: '272°C',
    text: 'It’s heavy, but so safe that it’s used in medicine for upset stomachs, such as Pepto-Bismol. It often takes the place of lead.',
    know: 'It’s very slightly radioactive, but would take over a billion times the age of the universe for half of it to decay.',
  },
  polonium: {
    type: 'Radioactive', found: '1898, by Marie and Pierre Curie', melts: '254°C',
    text: 'They found it in uranium ore before they found radium. A speck too small to see can kill. It was used in 2006 to murder Alexander Litvinenko, a former Russian spy, in London.',
    know: 'There are traces of it in tobacco smoke.',
  },
  astatine: {
    type: 'Halogen, radioactive', found: '1940, in California',
    text: 'Its name is Greek for “unstable”. There’s less than 30 grams of it in the Earth’s crust at any moment, and no one has ever seen a piece.',
    know: 'Doctors hope that it can be used to kill cancer cells.',
  },
  radon: {
    type: 'Noble gas, radioactive', found: '1899, by Ernest Rutherford and Robert Owens', melts: '–71°C',
    text: 'It comes from uranium in the ground, and can collect in cellars and houses, above all in Cornwall and Devon. It’s the second biggest cause of lung cancer, after smoking.',
    know: 'It’s one of the heaviest gases there is.',
  },
  francium: {
    type: 'Alkali metal, radioactive', found: '1939, by Marguerite Perey',
    text: 'Half of any amount of it is gone in 22 minutes. There’s less than 30 grams of it in the Earth’s crust at any moment.',
    know: 'Perey had started as a lab assistant for Marie Curie. It was the last element to be found in nature rather than made.',
  },
  radium: {
    type: 'Alkaline earth metal, radioactive', found: '1898, by Marie and Pierre Curie', melts: 'About 700°C',
    text: 'They boiled down tonnes of ore to get a fraction of a gram. It was sold as a health tonic before people understood the danger.',
    know: 'The “Radium Girls”, who painted the watch dials and licked their brushes to a point, fell ill, and won a famous court case.',
  },
  actinium: {
    type: 'Actinide, radioactive', found: '1899, by André-Louis Debierne',
    text: 'It was found in what the Curies had left over from their ore. It gives its name to the actinides, the bottom row of the table.',
    know: 'It’s being tried as a treatment for cancer.',
  },
  thorium: {
    type: 'Actinide, radioactive', found: '1829, by Jöns Jacob Berzelius', melts: '1,750°C',
    text: 'It’s about three times as common as uranium, and could be used to fuel nuclear reactors. India has a lot of it.',
    know: 'It made the bright white light of old gas lamps.',
  },
  protactinium: {
    type: 'Actinide, radioactive', found: '1913, by Kasimir Fajans and Oswald Göhring', melts: '1,568°C',
    text: 'A rare, very poisonous metal with no uses outside the laboratory. Its name means “before actinium”.',
    know: 'Lise Meitner and Otto Hahn found a longer-lasting form of it in 1917.',
  },
  uranium: {
    type: 'Actinide, radioactive', found: '1789, by Martin Heinrich Klaproth', melts: '1,132°C',
    text: 'It powers nuclear reactors, and was in the bomb dropped on Hiroshima. Only about 0.7% of it, uranium-235, splits easily, which is why it has to be “enriched”.',
    know: 'Henri Becquerel discovered radioactivity in 1896 when it fogged a photographic plate in a drawer. It was once used to make glass that glows green.',
  },
  neptunium: {
    type: 'Actinide, radioactive', found: '1940, by Edwin McMillan and Philip Abelson', melts: '639°C',
    text: 'The first element after uranium in the table, and the first of them to be made. It’s left over in used nuclear fuel.',
    know: 'It’s in tiny amounts in some smoke detectors, because americium slowly turns into it.',
  },
  plutonium: {
    type: 'Actinide, radioactive', found: '1940, in California', melts: '639°C',
    text: 'It was named after Pluto, next after Neptune. It was in the bomb dropped on Nagasaki. A lump of it feels warm to the touch.',
    know: 'Glenn Seaborg chose the symbol Pu as a joke, for how a child would say something stinks. It powers rovers on Mars too.',
  },
  americium: {
    type: 'Actinide, radioactive', found: '1944, in Chicago', melts: '1,176°C',
    text: 'It’s named after the Americas, to match europium above it in the table. It was made as part of the wartime project to build the atomic bomb.',
    know: 'Its discovery was first told to the world on a children’s radio show, in 1945.',
  },
  curium: {
    type: 'Actinide, radioactive', found: '1944, in California', melts: '1,340°C',
    text: 'A silvery metal that glows purple in the dark. It was made by firing helium atoms at plutonium.',
    know: 'Rovers on Mars have carried it, to find out what the rocks are made of.',
  },
  berkelium: {
    type: 'Actinide, radioactive', found: '1949, in California', melts: '986°C',
    text: 'Only about a gram of it has been made since 1967. It’s used to make still heavier elements, such as tennessine.',
    know: 'Its name matches terbium, above it in the table, which is also called after a town.',
  },
  californium: {
    type: 'Actinide, radioactive', found: '1950, in California', melts: '900°C',
    text: 'It gives off so many neutrons that it’s used to start up nuclear reactors and to look for gold, oil and water underground.',
    know: 'It’s one of the most expensive materials there is, at millions of pounds a gram.',
  },
  einsteinium: {
    type: 'Actinide, radioactive', found: '1952, by Albert Ghiorso’s team', melts: '860°C',
    text: 'It was found on filter papers flown through the cloud of a test in the Pacific, and kept secret for years.',
    know: 'Albert Einstein was still alive when the name was suggested, but had died by the time it was announced.',
  },
  fermium: {
    type: 'Actinide, radioactive', found: '1952, by Albert Ghiorso’s team',
    text: 'It was found in the same bomb debris as einsteinium. It’s the heaviest element that can be made in a reactor. Those after it have to be made an atom at a time.',
    know: 'Enrico Fermi built his reactor under a sports stadium in Chicago, in 1942.',
  },
  mendelevium: {
    type: 'Actinide, radioactive', found: '1955, in California',
    text: 'The first element to be made one atom at a time. The first experiments made only 17 atoms.',
    know: 'Naming it after a Russian at the height of the Cold War was a bold choice, and the US government had to agree.',
  },
  nobelium: {
    type: 'Actinide, radioactive', found: '1966, in the Soviet Union',
    text: 'Teams in Sweden, the United States and the Soviet Union all said they had made it first, and argued about it for decades.',
    know: 'It’s named after Alfred Nobel, who left his fortune for the Nobel Prizes.',
  },
  lawrencium: {
    type: 'Transition metal, radioactive', found: '1961, in California',
    text: 'Its longest-lasting form is half gone in about 11 hours. The machine Ernest Lawrence invented, which spins atoms up to huge speeds, was used to make many of the elements round it.',
    know: 'Its symbol was Lw at first.',
  },
  rutherfordium: {
    type: 'Transition metal, radioactive', found: '1960s, in the Soviet Union and California',
    text: 'Only a few thousand atoms of it have ever been made. Soviet scientists wanted to call it kurchatovium, after the man behind their atomic bomb.',
    know: 'Ernest Rutherford is on New Zealand’s $100 note.',
  },
  dubnium: {
    type: 'Transition metal, radioactive', found: 'About 1970, in the Soviet Union and California',
    text: 'Dubna is north of Moscow. The Americans had wanted to call it hahnium, and the row over names was only settled in 1997.',
    know: 'Its longest-lasting form is half gone in little more than a day.',
  },
  seaborgium: {
    type: 'Transition metal, radioactive', found: '1974, in California',
    text: 'Glenn Seaborg helped to find ten elements, plutonium among them. He called having one named after him the greatest honour he ever had.',
    know: 'He could have had letters sent to him with an address made only of elements: Sg, Lr, Bk, Cf, Am.',
  },
  bohrium: {
    type: 'Transition metal, radioactive', found: '1981, in Darmstadt, Germany',
    text: 'Niels Bohr worked out how electrons are arranged round an atom, which explains why the periodic table has the shape it does.',
    know: 'It was made by firing chromium atoms at bismuth.',
  },
  hassium: {
    type: 'Transition metal, radioactive', found: '1984, in Darmstadt, Germany',
    text: 'It was made by firing iron at lead. Chemists have shown that it behaves like osmium, the element above it, with only a handful of atoms.',
    know: 'It is expected to be one of the densest elements of all, if anyone could make enough to weigh.',
  },
  meitnerium: {
    type: 'Radioactive', found: '1982, in Darmstadt, Germany',
    text: 'Lise Meitner fled from the Nazis in 1938, and worked out that winter how a uranium atom could split. Her partner Otto Hahn won the Nobel Prize for it. She didn’t.',
    know: 'It began with a single atom.',
  },
  darmstadtium: {
    type: 'Radioactive', found: '1994, in Darmstadt, Germany',
    text: 'The laboratory there has made six elements. It’s below platinum in the table, and probably a metal like it, but it doesn’t last long enough for anyone to know.',
    know: 'One joke suggestion for its name was policium, because 110 is the German police’s emergency number.',
  },
  roentgenium: {
    type: 'Radioactive', found: '1994, in Darmstadt, Germany',
    text: 'It’s below gold in the table, but nobody has been able to test whether it’s like it. Only a few atoms were made at first.',
    know: 'Wilhelm Röntgen won the first Nobel Prize in Physics, in 1901.',
  },
  copernicium: {
    type: 'Radioactive', found: '1996, in Darmstadt, Germany',
    text: 'It’s below mercury in the table, and seems to be even easier to turn into a gas. It was made by firing zinc at lead.',
    know: 'Its name was announced on Copernicus’s birthday, 19 February, in 2010.',
  },
  nihonium: {
    type: 'Radioactive', found: '2004, in Japan',
    text: 'The first element to be found in Asia. It took a Japanese team nine years to see it three times.',
    know: 'Nihon means “land of the rising sun”.',
  },
  flerovium: {
    type: 'Radioactive', found: '1999, in Dubna, Russia',
    text: 'It’s named after the laboratory started by Georgy Flyorov. He had written to Stalin in 1942 to say that other countries must be working on an atomic bomb.',
    know: 'He had noticed that they’d stopped publishing anything about it.',
  },
  moscovium: {
    type: 'Radioactive', found: '2003, in Dubna, Russia',
    text: 'It was made by firing calcium at americium, by a team of Russians and Americans. It’s half gone in less than a second.',
    know: 'A man who claimed to have worked on alien spacecraft talked about “element 115” years before it was made.',
  },
  livermorium: {
    type: 'Radioactive', found: '2000, in Dubna, Russia',
    text: 'American scientists from the Livermore laboratory worked with the Russian team on it. It’s below polonium in the table.',
    know: 'An earlier claim to have made it, in 1999, turned out to be based on made-up results.',
  },
  tennessine: {
    type: 'Radioactive', found: '2009, in Dubna, Russia',
    text: 'It took 22 milligrams of berkelium, which was made in Tennessee and had to be flown to Russia before it decayed. The first six atoms were seen in 2010.',
    know: 'It’s one of the halogens’ column, but is unlikely to behave like them.',
  },
  oganesson: {
    type: 'Radioactive', found: '2002, in Dubna, Russia',
    text: 'Only about five atoms of it have ever been seen, and they last less than a thousandth of a second. It’s in the noble gases’ column, but is probably a solid.',
    know: 'Oganessian and Seaborg are the only two people to have had an element named after them while they were alive.',
  },
};
