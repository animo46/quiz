// The Periodic Table learning page: what to say about each element in the quiz (quizzes/periodic-table/data.js), by id.
//
//   type    what kind of element it is
//   found   when it was found or first made, and by whom
//   melts   its melting point, rounded (left out where it isn't known, or is only predicted)
//   text    a short summary, in our own words, which follows the quiz's own line about it
//   stories what to know about it, in full: [title, text]
//   fits    where it sits in the table and the wider story
//   know    facts worth knowing that the stories leave out (optional)
//
// Facts are from each element's Wikipedia article, linked at the foot of its page. After a change: npm run check-learn

export const ELEMENTS = {
  hydrogen: {
    type: 'Nonmetal, a gas', found: '1766, by Henry Cavendish', melts: '–259°C',
    text: 'Stars, including the Sun, shine by squeezing hydrogen together into helium. With oxygen it makes water, and its name means “water maker”.',
    stories: [
      ['How it got its name', 'Henry Cavendish, a rich and very shy Englishman, collected the gas that fizzes off metal in acid and called it “inflammable air”. He found that when it burned it left water behind. People had thought since the Greeks that water was an element. Antoine Lavoisier, in Paris, saw that it wasn’t, and gave hydrogen its name in the 1780s.'],
      ['The Hindenburg airship disaster', 'Hydrogen is the lightest gas, so it lifts things. In May 1937 the German airship Hindenburg, full of it, caught fire as it came in to land in New Jersey. It was gone in about half a minute and 36 people died. A radio reporter’s cry of “Oh, the humanity!” was heard all over America, and airships never recovered.'],
    ],
    fits: 'Hydrogen is number 1, with a single proton and a single electron. It was the first element, made in the first minutes after the Big Bang, and about three quarters of the ordinary matter in the universe is still hydrogen. Stars have built all the heavier elements starting from it.',
  },
  helium: {
    type: 'Noble gas', found: '1868, in light from the Sun', melts: 'Never, unless it’s squeezed: it stays liquid however cold it gets',
    text: 'Helium is named after Helios, the Greek god of the Sun. It is lighter than air and doesn’t burn, so it fills balloons and airships.',
    stories: [
      ['Found in the Sun before on Earth', 'During an eclipse in 1868 astronomers saw a yellow line in the Sun’s light that matched nothing on Earth. The Englishman Norman Lockyer decided that it was a new element and named it after the Sun. Most chemists doubted him. In 1895 William Ramsay, a Scot, found the same line in a gas that came off a uranium rock, and Lockyer was proved right.'],
      ['Why it’s precious', 'Helium is so light that once it’s loose it drifts up and off into space. What we have was made underground, very slowly, by uranium and other radioactive rocks. It comes up with natural gas. Hospitals need it in liquid form, at –269°C, to cool the magnets in MRI scanners, so some scientists think it’s a waste to put it in balloons.'],
    ],
    fits: 'Helium is number 2, and the first of the noble gases, which hardly react with anything. Hydrogen and helium between them make up nearly all the ordinary matter in the universe. The Sun turns hydrogen into helium, about 600 million tonnes of it every second, and that’s what makes it shine.',
    know: ['It makes your voice squeaky because sound travels faster in it. It’s also used to cool MRI scanners.'],
  },
  lithium: {
    type: 'Alkali metal', found: '1817, by Johan August Arfwedson', melts: '181°C',
    text: 'Lithium is so light that it floats on water, fizzing as it goes, and soft enough to cut with a knife. Chile and Australia have a great deal of it.',
    stories: [
      ['How it was found in a stone', 'Johan August Arfwedson was a young Swede working in the laboratory of the great chemist Jöns Jacob Berzelius. In 1817 he was studying a rock from the island of Utö, and part of its weight was missing from his sums. The missing part was a new metal. They called it lithium, from the Greek for stone, because the others like it had been found in plants and animals.'],
      ['Why it’s in batteries', 'Lithium gives up an electron very easily, and it’s very light, which is just what you want in a battery. Sony sold the first rechargeable lithium-ion batteries in 1991. Now they’re in phones, laptops and electric cars. The three people who did most to invent them, John Goodenough, Stanley Whittingham and Akira Yoshino, shared the Nobel Prize in 2019. Goodenough was 97.'],
    ],
    fits: 'Lithium is number 3, and the lightest of all metals. It’s the first of the alkali metals, the soft and lively column that goes on to sodium and potassium. A little of it was made in the Big Bang, along with hydrogen and helium.',
    know: ['It has been used as a medicine for bipolar disorder since the 1940s.'],
  },
  beryllium: {
    type: 'Alkaline earth metal', found: '1798, by Louis-Nicolas Vauquelin', melts: '1,287°C',
    text: 'Beryllium is a stiff, very light metal used in spacecraft and missiles. X-rays go straight through it, so it makes the windows of X-ray machines. The dust is poisonous.',
    stories: [
      ['Found in emeralds', 'Beryllium was found because of a jewel. The French chemist Louis-Nicolas Vauquelin was asked in 1798 whether emerald and beryl were the same stone. They were, but for a trace of colour, and there was something new in both. Its salts tasted sweet, so it was first called glucinium. Nobody should try that, as beryllium is one of the most poisonous of the light elements.'],
      ['The mirror of a space telescope', 'The big mirror of the James Webb Space Telescope is made of beryllium, in 18 pieces with a thin coat of gold. Beryllium is very light, very stiff, and hardly changes its shape in the terrible cold, a million miles from Earth. Aluminium or glass would have been too heavy or would have bent.'],
    ],
    fits: 'Beryllium is number 4, and heads the column of alkaline earth metals, above magnesium and calcium. It’s rare in the universe, because stars use it up instead of making it. Most of it was made when fast particles in space broke heavier atoms apart.',
  },
  boron: {
    type: 'Metalloid', found: '1808, in London and Paris', melts: '2,076°C',
    text: 'Boron comes mostly from borax, dug up in Turkey and California. Tough borosilicate glass, such as Pyrex, is made with it, and so are fibreglass and some washing powders.',
    stories: [
      ['The mule trains of Death Valley', 'In the 1880s teams of 20 mules hauled wagons of borax, a white powder with boron in it, out of Death Valley in California. It was a journey of ten days across the desert. The picture of the mule team sold washing powder for a century, and borax is still used to clean clothes today.'],
      ['Glass that doesn’t crack', 'Pour boiling water into an ordinary glass and it may break. In the 1890s a German, Otto Schott, mixed boron into glass and found that it hardly grew when it was heated. That made it perfect for laboratories, for ovens (as Pyrex) and for the screens of phones. Boron is also used to slow down nuclear reactors, because it soaks up neutrons.'],
    ],
    fits: 'Boron is number 5, at the edge between the metals and the nonmetals, and has a bit of both in it. Its right-hand neighbour is carbon. Like lithium and beryllium before it, it’s rare in space, because stars skip over it when they build bigger atoms.',
    know: ['Plants need a little of it to grow.'],
  },
  carbon: {
    type: 'Nonmetal', found: 'Known since ancient times', melts: 'It turns straight into gas, at about 3,640°C',
    text: 'Every living thing is built round carbon, because its atoms join up in long chains and rings. It’s also in coal, oil and natural gas, which is why burning them makes carbon dioxide.',
    stories: [
      ['Why pencils and diamonds are so different', 'A pencil and a diamond are both pure carbon. In graphite the atoms lie in flat sheets that slide off on to the paper. In diamond each atom is locked to four others, and nothing in nature is harder. Diamonds formed more than 90 miles down, under huge pressure, and were carried up by volcanoes, most of them over a billion years ago.'],
      ['How carbon tells us how old things are', 'Everything alive takes in a little carbon-14, which is radioactive. When it dies the carbon-14 slowly fades, and half of it is gone in about 5,700 years. In the 1940s an American chemist, Willard Libby, saw that this made a clock. It has dated the wrappings of mummies and the Turin Shroud, and it won him a Nobel Prize.'],
    ],
    fits: 'Carbon is number 6, and the element that life is built on. It’s made inside old stars, out of three atoms of helium. Burning coal, oil and gas joins it to oxygen, and the extra carbon dioxide that makes is what’s warming the planet. Silicon, just below it, is its nearest relation.',
  },
  nitrogen: {
    type: 'Nonmetal, a gas', found: '1772, by Daniel Rutherford', melts: '–210°C',
    text: 'Plants can’t use nitrogen straight from the air. In the early 1900s Fritz Haber and Carl Bosch found a way to make it into fertiliser, which now helps to feed about half the world.',
    stories: [
      ['How it was found in the air', 'Nearly four fifths of the air is nitrogen, and we breathe it out again unchanged. Daniel Rutherford, a Scottish student, found it in 1772. He let a mouse use up the good part of some air, then burned a candle in what was left, and still had a gas in which nothing would live. He called it noxious air.'],
      ['Fertiliser and explosives', 'Plants need nitrogen but can’t take it from the air. In 1909 the German chemist Fritz Haber found out how to turn it into ammonia, and Carl Bosch made it work in factories. The fertiliser it gives now feeds billions of people. The same ammonia made explosives, and kept Germany going in the First World War. Haber also led the work on poison gas.'],
    ],
    fits: 'Nitrogen is number 7, between carbon and oxygen, and the four of them with hydrogen make up almost all of your body. It’s in every protein and in DNA. Most explosives work by letting nitrogen atoms go back to being pairs, which is what they’d much rather be.',
    know: ['Liquid nitrogen, at –196°C, is used to freeze food and warts.'],
  },
  oxygen: {
    type: 'Nonmetal, a gas', found: '1770s, by Carl Wilhelm Scheele and Joseph Priestley', melts: '–219°C',
    text: 'Nearly all animals need to breathe oxygen, and plants give it out. It makes up almost half the weight of the Earth’s crust, locked up in rocks.',
    stories: [
      ['Found by two people', 'Carl Wilhelm Scheele, a chemist in Sweden, made oxygen in about 1771, but his book came out late. Joseph Priestley, an English minister, heated a red powder in 1774 with a big lens. A candle burned fiercely in the gas, and a mouse lived twice as long as it should have. Priestley breathed it himself and felt light and easy. Antoine Lavoisier, in Paris, named it and explained what burning is.'],
      ['How it first got into the air', 'For the first two billion years there was almost no oxygen in Earth’s air. Then tiny living things in the sea began to give it off as waste. It was poison to most of what lived then. It rusted the iron in the sea, and later made a layer of ozone that shields the land. After that, animals could grow big.'],
    ],
    fits: 'Oxygen is number 8, and the third most common element in the universe, after hydrogen and helium. It’s most of the weight of water, and so most of the weight of you. Fluorine, next to it, is the only element that’s keener to react.',
    know: ['Ozone, high in the air, is oxygen with three atoms instead of two. It blocks harmful rays from the Sun.'],
  },
  fluorine: {
    type: 'Halogen, a pale yellow gas', found: '1886, by Henri Moissan', melts: '–220°C',
    text: 'Fluorine reacts with nearly everything, and several chemists were hurt or killed trying to get hold of it. In safe forms it’s in toothpaste, and in the non-stick coating Teflon.',
    stories: [
      ['The dangerous search for it', 'Chemists knew that there was an element in the mineral fluorspar but couldn’t get it out. It ate through everything they kept it in. Humphry Davy was poisoned trying, and others died of it. Henri Moissan, in Paris, did it at last on 26 June 1886, by passing electricity through a very cold liquid in a platinum tube. He won the Nobel Prize in 1906 and died a few months later.'],
      ['Teflon and “forever chemicals”', 'Once fluorine has hold of an atom it hardly ever lets go. That makes some of its compounds very stable. Teflon was found by accident in 1938, when Roy Plunkett, an American chemist, sawed open a gas bottle that seemed empty and found a slippery white wax. The same strength means that some of these “forever chemicals” now build up in water and in us.'],
    ],
    fits: 'Fluorine is number 9, and the most reactive element there is. It’s the top of the halogens, with chlorine, bromine and iodine below it, each a bit calmer than the last. In toothpaste it’s joined to sodium or tin, and helps to harden the outside of your teeth.',
  },
  neon: {
    type: 'Noble gas', found: '1898, by William Ramsay and Morris Travers', melts: '–249°C',
    text: 'Neon was found by cooling air until it turned liquid, then letting it slowly boil away. It reacts with almost nothing. Signs in other colours use other gases.',
    stories: [
      ['How it was found', 'William Ramsay and Morris Travers, in London, had already found krypton in 1898 by boiling away liquid air. A few weeks later they tried again and got a new gas. They put it in a tube and passed electricity through it. “The blaze of crimson light from the tube told its own story,” Travers wrote. Ramsay’s son, who was 13, suggested the Latin for new. His father liked the Greek better.'],
      ['How neon signs began', 'Georges Claude, a French engineer, had neon left over from making oxygen, and in 1910 he showed two glowing red tubes at the Paris motor show. By the 1920s his signs had reached America, where people stopped in the street to stare. Las Vegas and Times Square grew up around them. Only the orange-red ones are really neon.'],
    ],
    fits: 'Neon is number 10, and the end of the first full row of the table. Its outer shell of electrons is full, so it has no reason to react with anything, and it’s the least reactive element of all. The next one along, sodium, has one electron too many and is quite the opposite.',
  },
  sodium: {
    type: 'Alkali metal', found: '1807, by Humphry Davy', melts: '98°C',
    text: 'Sodium is a soft metal that catches fire in water. Joined with chlorine it’s ordinary salt. Your nerves need it to send signals.',
    stories: [
      ['How Humphry Davy found it', 'Humphry Davy, a woodcarver’s son from Penzance, had the biggest battery in Britain at the Royal Institution in London. In October 1807 he passed its current through melted potash and got a new metal, potassium. A few days later he did the same with caustic soda and got sodium. He danced round the laboratory for joy.'],
      ['Why salt mattered so much', 'Sodium joined to chlorine is salt, and salt was once precious, as it kept meat and fish from going bad. Cities such as Salzburg grew rich on it. In India in 1930 Mohandas Gandhi walked 240 miles to the sea and picked up a lump of salt, to break a British law that taxed it. Tens of thousands were arrested after him.'],
    ],
    fits: 'Sodium is number 11, and starts the third row of the table. Like all the alkali metals it has one spare electron, which it’s very eager to lose. Its symbol, Na, is from natron, the salt that the ancient Egyptians used to dry out mummies.',
    know: ['It gave old street lamps their orange glow.'],
  },
  magnesium: {
    type: 'Alkaline earth metal', found: '1755, by Joseph Black', melts: '650°C',
    text: 'Magnesium is a light metal used in cars, laptops and aircraft. It sits at the centre of chlorophyll, the green in plants.',
    stories: [
      ['Epsom salts', 'In 1618 a farmer at Epsom in Surrey found that his cows wouldn’t drink from a spring. The water was bitter, but it healed scratches, and people came from all over to take it. Epsom salts have magnesium in them. The Scottish chemist Joseph Black showed in 1755 that magnesium was something new, and Humphry Davy got the metal out in 1808.'],
      ['A very bright flame', 'Magnesium burns with a white light so fierce that it can hurt your eyes. It was used for early flash photographs, and for bombs that set cities alight in the Second World War. Water makes the fire worse. Mixed with aluminium, though, it’s quite safe, and makes light, strong parts for cars, cameras and laptops.'],
    ],
    fits: 'Magnesium is number 12, below beryllium and above calcium. It sits at the middle of chlorophyll, just as iron sits in the red of blood, so every green leaf depends on it. It’s named after Magnesia, a district in Greece, which gave its name to manganese and to magnets too.',
  },
  aluminium: {
    type: 'Metal', found: '1825, by Hans Christian Ørsted', melts: '660°C',
    text: 'Aluminium is so hard to get out of its ore that it was once worth more than gold. Electricity made it cheap in the 1880s, and now it’s in cans, foil and planes.',
    stories: [
      ['When it was dearer than gold', 'Aluminium is the most common metal in the ground, but it holds on to oxygen so hard that nobody could get it out cheaply. Napoleon III of France is said to have given his best guests aluminium forks, while the rest had to make do with gold. In 1884 a small pyramid of it was put on top of the Washington Monument.'],
      ['How it became cheap', 'In 1886 Charles Hall, in a woodshed in Ohio, and Paul Héroult, in France, found the same way to make aluminium with electricity, within weeks of each other. They were both 22, and both died in 1914. The price fell so far that it went from crowns to cooking pots. The Wright brothers used it in the engine of the first aeroplane in 1903.'],
    ],
    fits: 'Aluminium is number 13, under boron. It hardly rusts, because a thin skin of oxide forms at once and seals it. Making it takes so much power that the works are built next to dams, as in Iceland and Norway, and that’s why recycling cans is so worthwhile. Americans spell it aluminum.',
  },
  silicon: {
    type: 'Metalloid', found: '1824, by Jöns Jacob Berzelius', melts: '1,414°C',
    text: 'After oxygen, silicon is the most common element in the Earth’s crust. Sand is mostly silicon and oxygen, and is melted to make glass.',
    stories: [
      ['Sand and glass', 'Sand is mostly silicon and oxygen. People in the Middle East were melting it into glass more than 4,000 years ago. The Swedish chemist Jöns Jacob Berzelius was the first to get fairly pure silicon out of it, in 1824. It looks like a shiny metal, but it’s brittle and only half conducts electricity.'],
      ['How it runs computers', 'Silicon conducts electricity a little, but not as well as a metal, and that’s what makes it so useful. With tiny traces of other elements in it, it can be made to switch a current on and off. Texas Instruments made the first silicon transistor in 1954. A modern chip has tens of billions of them, on a slice of silicon that’s 99.9999999% pure. Nearly every computer in the world works this way.'],
    ],
    fits: 'Silicon is number 14, straight below carbon, and like it can join to four other atoms at once. Science fiction writers have imagined life made of it. In the real world it’s the stuff of rock: silicon and oxygen together make up about three quarters of the Earth’s crust.',
    know: ['Silicon Valley, in California, is named after it. Silicone, with an e, is a rubbery material made from it.'],
  },
  phosphorus: {
    type: 'Nonmetal', found: '1669, by Hennig Brand', melts: '44°C, for the white kind',
    text: 'Hennig Brand, the German who found phosphorus, was looking for a way to make gold. White phosphorus glows in the dark and catches fire in air. Red phosphorus is on the side of matchboxes.',
    stories: [
      ['How it was found in urine', 'Hennig Brand, a merchant in Hamburg, thought that there might be gold in urine, because of the colour. In 1669 he let about 1,500 gallons of it go bad, boiled it down and baked what was left. He got a white wax that glowed in the dark. It was the first element ever to be found by a person whose name we know.'],
      ['The match girls’ strike', 'The first matches that lit anywhere had white phosphorus on them. The girls who made them breathed in the fumes, and some got “phossy jaw”, which rotted the bone. In 1888 the match girls at Bryant and May’s in London went on strike and won. Red phosphorus, which is safe, is now on the side of the box.'],
    ],
    fits: 'Phosphorus is number 15, below nitrogen. It’s part of DNA and of your bones, so every living thing needs it. Farmers used to get it from bird droppings and crushed bones, and now it’s dug up, much of it in Morocco. Washed off fields into lakes, it turns them green with algae.',
  },
  sulfur: {
    type: 'Nonmetal', found: 'Known since ancient times', melts: '115°C',
    text: 'Sulfur is a yellow solid found round volcanoes. It’s in gunpowder, and in the bad smells of rotten eggs, skunks and garlic. Most of it is made into sulfuric acid.',
    stories: [
      ['Fire, gunpowder and wine', 'Sulfur is the brimstone of the Bible, the burning stone that rained down on Sodom. It lies about in yellow heaps near volcanoes. The Chinese mixed it with charcoal and saltpetre in about the 9th century, looking for a medicine to make them live for ever, and got gunpowder. The Greeks burned it to drive out pests, and wine makers still use it.'],
      ['Acid rain', 'More sulfuric acid is made than almost any other chemical, mostly for fertiliser. But burning coal with sulfur in it makes acid in the air too. In the 1970s and 80s acid rain from British and German power stations was killing fish and trees in Scandinavia. Laws made the power stations clean their smoke, and most of the lakes have recovered.'],
    ],
    fits: 'Sulfur is number 16, below oxygen, and often takes its place: some bacteria near volcanoes in the deep sea live on it instead. It holds proteins in shape, and hair has a lot of it, which is why it smells so bad when it burns. Heating rubber with it makes it tough enough for tyres.',
    know: ['Jupiter’s moon Io is yellow and orange because of it. Chemists now spell it with an f, even in Britain.'],
  },
  chlorine: {
    type: 'Halogen, a greenish gas', found: '1774, by Carl Wilhelm Scheele', melts: '–102°C',
    text: 'Chlorine is poisonous, and was the first gas used on a large scale as a weapon, at Ypres in 1915. In tiny amounts it makes drinking water safe.',
    stories: [
      ['The doctor who made others wash their hands', 'In a Vienna hospital in 1847, mothers were dying of fever in the ward where doctors came straight from cutting up bodies. Ignaz Semmelweis, a Hungarian doctor, made them wash their hands in chlorinated water. Deaths fell by about nine tenths. Other doctors were insulted, and he lost his job. Chlorine in tap water has saved millions of lives since.'],
      ['The first big gas attack', 'On 22 April 1915 the German army opened thousands of cylinders of chlorine near Ypres, in Belgium. A yellow-green cloud rolled over the French and Algerian trenches, and men choked to death. Fritz Haber, who planned it, had also found the way to make fertiliser from air. His wife, Clara, a chemist too, shot herself soon afterwards.'],
    ],
    fits: 'Chlorine is number 17, the second of the halogens, under fluorine. It wants one more electron, and sodium has one to spare. That’s why a poisonous gas and a metal that catches fire in water join up to make something as harmless as salt. Its name is from the Greek for pale green.',
  },
  argon: {
    type: 'Noble gas', found: '1894, by Lord Rayleigh and William Ramsay', melts: '–189°C',
    text: 'Argon makes up almost 1% of the air, much more than carbon dioxide. Because it won’t react, it’s used to fill light bulbs and double glazing, and to protect metal while it’s welded.',
    stories: [
      ['How it was found in the air', 'The English physicist Lord Rayleigh weighed nitrogen from the air and nitrogen made from chemicals, and the first was always a tiny bit heavier. In 1894 he and the Scottish chemist William Ramsay found out why. There was another gas in it. It wouldn’t react with anything, so they called it argon, Greek for lazy. Henry Cavendish had seen a bubble of it a century before and couldn’t explain it.'],
      ['What it’s used for', 'Because argon leaves everything alone, it’s used to keep oxygen away. It fills the gap in double glazing, blows round the metal as it’s welded, and tops up opened bottles of wine. The American Declaration of Independence is kept in a case filled with it, so that the ink and the parchment won’t fade.'],
    ],
    fits: 'Argon is number 18, and the end of the third row. Dmitri Mendeleev, the Russian chemist who drew up the periodic table in 1869, had no place in it for argon, and didn’t believe in it at first. Then Ramsay found helium, neon, krypton and xenon too, and a whole new column had to be added on the right-hand side.',
    know: ['It was the first of the noble gases to be found on Earth.'],
  },
  potassium: {
    type: 'Alkali metal', found: '1807, by Humphry Davy', melts: '64°C',
    text: 'Potassium bursts into lilac flames in water. The body needs it for nerves and muscles, and plants need it too, so most of it goes into fertiliser.',
    stories: [
      ['How it was found in wood ash', 'For centuries people soaked wood ash in water and boiled it dry in pots, and used what was left to make soap and glass. It was called potash. In October 1807 Humphry Davy, in London, passed electricity through it. Little silver beads broke out and burst into flame. Potassium was the first metal ever found by using a battery.'],
      ['Why your body needs it', 'Each time a nerve fires, potassium rushes out of the cell and sodium rushes in. Your heart needs the balance to be just right. Bananas, potatoes and beans are full of it. A tiny part of all potassium is radioactive, so you are too: about 4,000 of its atoms break up inside you every second.'],
    ],
    fits: 'Potassium is number 19, and starts the fourth row, below sodium and livelier than it. Its symbol, K, is from kalium, a Latin name taken from the Arabic for plant ash. With nitrogen and phosphorus it’s one of the three things in most bags of fertiliser.',
  },
  calcium: {
    type: 'Alkaline earth metal', found: '1808, by Humphry Davy', melts: '842°C',
    text: 'Calcium is the most common metal in the human body, at about a kilogram in each adult. Shells, coral, marble and cement are all made of its compounds.',
    stories: [
      ['Bones, shells and cliffs', 'About 99% of the calcium in you is in your bones and teeth. Sea creatures build their shells with it, and when they die the shells sink and pile up. Over millions of years they turned into chalk and limestone. The white cliffs of Dover are made of tiny shells, and so is much of the stone in the pyramids.'],
      ['Why famous people are “in the limelight”', 'A lump of lime, which is calcium and oxygen, glows a brilliant white when a very hot flame is turned on it. Thomas Drummond, a Scottish engineer, used it in the 1820s to map Ireland, from hilltops 60 miles apart. Theatres then took it up to light their stars, and we still say that famous people are in the limelight.'],
    ],
    fits: 'Calcium is number 20, under magnesium. The Romans were using lime to make concrete 2,000 years ago, and the Pantheon in Rome is still standing. Humphry Davy was the first to get the metal itself, in 1808, with magnesium, strontium and barium in the same few weeks.',
  },
  scandium: {
    type: 'Transition metal', found: '1879, by Lars Fredrik Nilson', melts: '1,541°C',
    text: 'Scandium is a light metal that makes aluminium stronger. It’s used in aircraft, bike frames and baseball bats, but very little is made each year.',
    stories: [
      ['The element Mendeleev predicted', 'When Dmitri Mendeleev, a Russian chemist, drew up his periodic table, he left a space after calcium and said that an element would be found to fill it. He called it ekaboron and guessed how heavy it would be. Lars Fredrik Nilson, a Swede, found it in 1879 in a rare rock from Scandinavia. The guess was 44, and the answer was 45.'],
      ['What it’s used for', 'A little scandium makes aluminium much stronger and easier to weld. The Soviet Union used it in MiG fighter planes. Later it turned up in expensive baseball bats, bike frames and handguns. Only about 15 to 40 tonnes a year are made in the whole world, so it’s costly.'],
    ],
    fits: 'Scandium is number 21, and the first of the transition metals, the wide block in the middle of the table. It was the second of Dmitri Mendeleev’s guesses about missing elements to come true, after gallium and before germanium, and between them they made people take the table seriously. It’s named after Scandinavia.',
  },
  titanium: {
    type: 'Transition metal', found: '1791, by William Gregor', melts: '1,668°C',
    text: 'A Cornish vicar found titanium in black sand from a stream. It doesn’t rust, and the body doesn’t reject it. Most of it is used as a white powder in paint, sun cream and toothpaste.',
    stories: [
      ['Found by a vicar in Cornwall', 'William Gregor, a clergyman in Cornwall who loved minerals, found an odd black sand in a stream at Manaccan in 1791, and saw that there was a new metal in it. A German, Martin Heinrich Klaproth, found it again four years later and named it after the Titans, the giants who were the children of the Earth in Greek myth.'],
      ['The spy plane made of it', 'Titanium is as strong as steel and little more than half as heavy. America needed a lot of it in the 1960s for the Blackbird, a spy plane that flew at three times the speed of sound. The best supply was in the Soviet Union, the very country it was going to spy on. So the CIA bought it through made-up companies.'],
    ],
    fits: 'Titanium is number 22. Bone grows on to it, so it makes good hips and pins for teeth. The metal is hard to get out of its ore, which keeps it dear, but the white powder it makes with oxygen is cheap and everywhere, from paint and paper to the lines on tennis courts.',
  },
  vanadium: {
    type: 'Transition metal', found: '1801, by Andrés Manuel del Río', melts: '1,910°C',
    text: 'A little vanadium makes steel much tougher, for springs and tools. Henry Ford used it in the Model T. Some sea creatures collect it in their blood.',
    stories: [
      ['Found twice', 'Andrés Manuel del Río, who taught in Mexico City, found a new element in 1801. A French chemist told him that he was wrong and that it was only chromium, and he believed it. In 1830 Nils Gabriel Sefström, a Swede, found it again in iron. It makes salts of every colour, so he named it after Vanadís, another name for Freyja, the Norse goddess of beauty.'],
      ['How Henry Ford used it', 'In 1905, the story goes, Henry Ford picked up a piece of a French racing car after a crash and was amazed at how light and strong it was. It was steel with vanadium in it. He found out how to make it, and used it in the axles and springs of the Model T, the car that put America on wheels.'],
    ],
    fits: 'Vanadium is number 23. A pinch of it in steel is enough for spanners, springs and skyscrapers. Its other new use is in giant batteries, tanks of vanadium in acid that store the power from wind and solar farms. Sea squirts gather it from the water, and nobody quite knows why.',
  },
  chromium: {
    type: 'Transition metal', found: '1797, by Louis-Nicolas Vauquelin', melts: '1,907°C',
    text: 'Chromium is the shiny coating on old cars and bathroom taps. Its name comes from the Greek for colour, because its compounds are so bright.',
    stories: [
      ['Bright colours for painters', 'Louis-Nicolas Vauquelin, in Paris, was sent a bright red mineral from Siberia and in 1797 got a new metal out of it. Every compound he made was a different colour: red, green, orange, yellow. Chrome yellow became a favourite paint. Van Gogh used it for his sunflowers, and some of them have been turning brown ever since.'],
      ['How stainless steel was found', 'Harry Brearley, the son of a Sheffield steelworker, was trying to make better gun barrels in 1913. He noticed that one of his bits of steel, with about 12% chromium in it, hadn’t gone rusty. The chromium makes a thin skin that heals itself when it’s scratched. He saw that it would be good for cutlery. His bosses weren’t interested at first.'],
    ],
    fits: 'Chromium is number 24. It’s what makes stainless steel stainless, and that’s where most of it goes. Traces of it colour rubies red and emeralds green. One form of it is harmful, and was the poison in the water in the film Erin Brockovich.',
  },
  manganese: {
    type: 'Transition metal', found: '1774, by Johan Gottlieb Gahn', melts: '1,246°C',
    text: 'Manganese is a hard, brittle metal. It’s in ordinary batteries, and there are lumps rich in it all over the floor of the deep sea.',
    stories: [
      ['Used in cave paintings', 'The black in the cave paintings at Lascaux, in France, is partly a manganese ore. It was ground up and used to draw bulls and horses about 17,000 years ago. The Romans used the same ore to take the green tint out of glass. Johan Gottlieb Gahn, a Swede, got the metal itself in 1774 by baking the ore with charcoal.'],
      ['The spy ship that said it was mining', 'In 1974 the rich American Howard Hughes was said to be sending a huge ship to pick lumps of manganese off the bed of the Pacific. That was a lie to hide what the ship was really for. The ship was the CIA’s, and was there to lift a sunken Soviet submarine. The lumps are real, though, and companies are now arguing for the right to mine them.'],
    ],
    fits: 'Manganese is number 25, between chromium and iron. Nearly all steel has some, because it takes out sulfur and makes the metal tougher. Its name comes from the same part of Greece as magnesium’s, so the two have been mixed up for as long as they’ve been known.',
  },
  iron: {
    type: 'Transition metal', found: 'Known since ancient times', melts: '1,538°C',
    text: 'Iron is the metal the modern world is built on, mostly as steel, which is iron with a little carbon. It carries oxygen in your blood and makes it red.',
    stories: [
      ['Iron from the sky', 'Before anyone could smelt iron, the only pieces to be had were meteorites. The Egyptians called it metal of heaven. Tutankhamun, the boy king who died in about 1323 BC, was buried with a dagger made of it, and it still wasn’t rusty when it was found. The Iron Age began when people learned to get it out of rock, from about 1200 BC.'],
      ['How Britain learned to make iron', 'Early iron makers used charcoal and ran short of trees. Abraham Darby, in Shropshire, found out in 1709 how to use coke, made from coal. His grandson built the first big iron bridge in 1779, at the place now called Ironbridge. In 1856 Henry Bessemer found a way to make steel in minutes by blowing air through melted iron, and railways and skyscrapers followed.'],
    ],
    fits: 'Iron is number 26, and where the furnaces of the stars stop. A big star builds heavier and heavier elements until it gets to iron, and then it can go no further, collapses and blows up. The Earth’s core is mostly iron, which gives us our magnetic field. Its symbol, Fe, is from the Latin ferrum.',
  },
  cobalt: {
    type: 'Transition metal', found: 'About 1735, by Georg Brandt', melts: '1,495°C',
    text: 'Cobalt has coloured glass and pottery blue for thousands of years. Now it’s wanted for rechargeable batteries. Most of it comes from the Democratic Republic of the Congo.',
    stories: [
      ['Named after goblins', 'Miners in Germany sometimes dug up an ore that looked like silver, but gave off poison when it was heated and had no silver in it. They blamed kobolds, mischievous goblins. Georg Brandt, a Swede, showed in about 1735 that there was a new metal in it. It was the first metal to be found by someone we can name.'],
      ['Blue glass, and batteries', 'Cobalt has made things blue for thousands of years. It’s in Egyptian glass, in the blue and white pots of Ming China, and in the windows of Chartres cathedral. Today most of it goes into batteries for phones and cars. More than two thirds comes from the Democratic Republic of the Congo, where some is still dug by hand, and by children.'],
    ],
    fits: 'Cobalt is number 27, next to iron and nickel, and those three are the only common metals that make strong magnets. It sits at the middle of vitamin B12. A radioactive form of it, cobalt-60, has been used since the 1950s to treat cancer.',
  },
  nickel: {
    type: 'Transition metal', found: '1751, by Axel Fredrik Cronstedt', melts: '1,455°C',
    text: 'Most nickel goes into stainless steel. It’s also in coins, guitar strings and batteries, and with iron it makes up the Earth’s core.',
    stories: [
      ['Named after a demon', 'German miners found a reddish ore that looked as if it must be full of copper, and got nothing from it. They called it kupfernickel, copper demon. In 1751 Axel Fredrik Cronstedt, a Swede, found a new white metal in it and kept the second half of the name. America’s five-cent coin is called a nickel, though it’s really three quarters copper.'],
      ['The crater full of nickel', 'About 1.8 billion years ago a rock the size of a city hit what is now Ontario, in Canada. The melted ground left behind one of the richest stores of nickel in the world, at Sudbury. A town grew up there after railway builders came on the ore in 1883. A giant five-cent coin, nine metres high, stands outside it.'],
    ],
    fits: 'Nickel is number 28, and closes the trio of magnetic metals with iron and cobalt. Two thirds of it is used for stainless steel. It also makes the hard alloys inside jet engines, which have to stay strong when they’re nearly white hot. Some people’s skin itches when they wear it in earrings.',
  },
  copper: {
    type: 'Transition metal', found: 'Known since ancient times', melts: '1,085°C',
    text: 'Copper is one of the first metals people worked, about 10,000 years ago. It carries electricity so well that most wiring is made of it.',
    stories: [
      ['The axe of Ötzi the Iceman', 'In 1991 walkers in the Alps found the frozen body of a man who had died about 5,300 years ago. Ötzi, as he’s called, had an axe with a blade of almost pure copper. Copper is one of the few metals that can be found lying about as metal, and was the first that people melted and poured. With tin added it became bronze.'],
      ['Why wires are made of it', 'Copper carries electricity better than any metal except silver, and it bends without breaking. The first telegraph cable to work across the Atlantic, laid in 1866, had a core of it. An electric car uses about three times as much as a petrol one. Chile digs up more than any other country.'],
    ],
    fits: 'Copper is number 29, at the top of a column with silver and gold below it, the three metals that people have always made coins of. It turns green in the rain, which is why the Statue of Liberty, with her thin copper skin, isn’t brown any more. Its symbol, Cu, is from Cyprus.',
  },
  zinc: {
    type: 'Transition metal', found: 'Known in India by the Middle Ages', melts: '420°C',
    text: 'Zinc mixed with copper makes brass. People need a little in their food to heal and to fight off illness.',
    stories: [
      ['Why it was so hard to make', 'Zinc is hard to make because it boils before the furnace is hot enough, and goes up the chimney. Workers at Zawar, in Rajasthan, had solved that by about the 12th century, with clay pots turned upside down. Europe learned the trick 500 years later. William Champion, in Bristol, took out a patent for it in 1738.'],
      ['How it stops steel rusting', 'About half of all zinc is used to coat steel. If the coat is scratched, the zinc rusts first and spares the steel underneath. Buckets, lamp posts and corrugated iron roofs are all done this way. Ships have lumps of zinc fixed to the hull for the same reason. They’re called sacrificial, and are changed when they’re used up.'],
    ],
    fits: 'Zinc is number 30, and the last of the first row of transition metals. With copper it makes brass, the metal of trumpets, and Romans made that without knowing that zinc was in it. White cream on a cricketer’s nose is zinc and oxygen, which blocks the sun.',
    know: ['American cents are nearly all zinc, under a thin layer of copper.'],
  },
  gallium: {
    type: 'Metal', found: '1875, by Paul-Émile Lecoq de Boisbaudran', melts: '30°C',
    text: 'Gallium melts at just under 30°C, so a spoon made of it disappears in a cup of tea. With arsenic or nitrogen it makes LEDs, lasers and fast chargers.',
    stories: [
      ['The element Mendeleev predicted', 'Dmitri Mendeleev, the Russian who drew up the periodic table, said in 1871 that there must be a metal under aluminium. In 1875 a Frenchman, Paul-Émile Lecoq de Boisbaudran, found it. Mendeleev wrote to say that he’d measured its density wrongly. He measured again, and Mendeleev was right. It was the moment when people began to believe in the table.'],
      ['Did he name it after himself?', 'Lecoq de Boisbaudran said that he’d named gallium after Gaul, the Latin name for France. But gallus is also Latin for a cockerel, and le coq is French for one. People said that he had sneakily named it after himself. He denied it. Gallium has been fun for others too: a spoon made of it is an old chemists’ trick on tea drinkers.'],
    ],
    fits: 'Gallium is number 31, in the column under aluminium. It’s never found alone, only as traces in other ores, and nearly all of it is made in China. Joined with nitrogen it gives the blue light that made white LED bulbs possible, and won three scientists the Nobel Prize in 2014.',
  },
  germanium: {
    type: 'Metalloid', found: '1886, by Clemens Winkler', melts: '938°C',
    text: 'Germanium is a shiny grey element a lot like silicon. It’s now used in fibre-optic cables and the lenses of night-vision cameras.',
    stories: [
      ['The element Mendeleev predicted', 'Dmitri Mendeleev left a gap under silicon in his table and said what would go there, down to its colour. In 1886 Clemens Winkler, a German, was puzzled by a silver ore from a mine near Freiberg. His sums kept coming out 7% short. After months of work he found the missing element, and it fitted Mendeleev’s description almost exactly. He named it after Germany.'],
      ['The first transistor', 'Germanium was a curiosity until 23 December 1947. That day, at Bell Labs in New Jersey, John Bardeen and Walter Brattain showed their bosses a scrap of it with two gold points pressed on to it. It made a weak signal stronger. It was the first transistor, and the start of modern electronics. Pocket radios of the 1950s ran on germanium.'],
    ],
    fits: 'Germanium is number 32, below silicon and above tin. Silicon took over from it in the 1960s, because it’s far cheaper and works at higher temperatures. Germanium lets heat rays through as if it were glass, so firefighters’ cameras, which can see through smoke, have lenses made of it.',
  },
  arsenic: {
    type: 'Metalloid', found: 'Known since the Middle Ages', melts: 'It turns straight into gas, at about 615°C',
    text: 'Arsenic has no taste and was easy to buy, and was called “inheritance powder”. A test invented in 1836 made it much easier to catch poisoners.',
    stories: [
      ['Why it was the poisoner’s favourite', 'White arsenic looks like flour, tastes of nothing, and gives its victims what seems like a bad stomach. For centuries it was the poisoner’s favourite. In 1833 an English chemist, James Marsh, saw a murderer go free because the jury couldn’t follow his test. He made a better one by 1836, which left a shiny black mirror of arsenic on glass for everyone to see.'],
      ['The poisonous green dye', 'Scheele’s green was a bright dye with arsenic in it, and Victorians loved it. It was in wallpaper, dresses, toys and even sweets. In 1861 a girl of 19 who dusted artificial leaves with it died, and the whites of her eyes had turned green. Napoleon’s wallpaper on St Helena had it too, though it probably didn’t kill him.'],
    ],
    fits: 'Arsenic is number 33, under phosphorus, and does its harm partly by taking phosphorus’s place in the body. It isn’t only history: millions of people in Bangladesh drink from wells with natural arsenic in them. With gallium it makes the chips in mobile phones that send and receive.',
  },
  selenium: {
    type: 'Nonmetal', found: '1817, by Jöns Jacob Berzelius', melts: '221°C',
    text: 'Selenium carries electricity better when light shines on it, so it was used in early solar cells, light meters and photocopiers.',
    stories: [
      ['Named after the Moon', 'Jöns Jacob Berzelius, a Swedish chemist, looked into a red sludge at the bottom of a tank in an acid works in 1817. He thought at first that it was tellurium, an element named after the Earth. When it turned out to be new, he called it after Selene, the Greek goddess of the Moon, because the two are so alike.'],
      ['How light led to the photocopier', 'In 1873 Willoughby Smith, an English engineer, was testing selenium rods for undersea cables. He found that they carried more electricity in sunshine than in the dark. That led to light meters, the first solar cells and, in 1938, the photocopier. Chester Carlson, who invented it, was turned down by more than 20 companies.'],
    ],
    fits: 'Selenium is number 34, under sulfur, and smells even worse. Brazil nuts are so full of it that a couple a day are plenty. In parts of China where the soil had none, children used to die of a heart disease, until it was added to their food.',
    know: ['People need a tiny amount in their food, but too much is poisonous.'],
  },
  bromine: {
    type: 'Halogen, a red-brown liquid', found: '1826, by Antoine Jérôme Balard', melts: '–7°C',
    text: 'Bromine’s name is Greek for “stench”. It’s taken from very salty water, such as the Dead Sea, and used to stop furniture and electronics catching fire.',
    stories: [
      ['Found by a 23-year-old', 'Antoine Jérôme Balard was 23 when he found bromine in 1826, in the salt marshes at Montpellier in the south of France. The famous German chemist Justus von Liebig already had a bottle of it. It had been sent to him to test, and he’d wrongly labelled it a compound of iodine, so he missed finding a new element. He kept the bottle afterwards to remind himself to be more careful.'],
      ['The purple dye of emperors', 'Tyrian purple was the dye of kings and emperors. It came from sea snails, and it took about 12,000 of them to dye the edge of one robe. In 1909 a German chemist, Paul Friedländer, found out what it was: a blue dye like indigo, with two atoms of bromine in it. Nero is said to have put people to death for wearing it.'],
    ],
    fits: 'Bromine is number 35, between chlorine and iodine, and is halfway in every sense: chlorine’s a gas, iodine’s a solid and bromine’s a liquid. It’s the only nonmetal that is liquid at room temperature. Old photographs relied on it, as silver bromide goes dark in the light.',
  },
  krypton: {
    type: 'Noble gas', found: '1898, by William Ramsay and Morris Travers', melts: '–157°C',
    text: 'Krypton’s name is Greek for “hidden”. It’s a rare gas in the air, used in some lights and lasers.',
    stories: [
      ['How it was found', 'William Ramsay and Morris Travers, in London, let a pint or so of liquid air boil almost away in May 1898 and looked at the last drops. There was a bright yellow line and a green one that nobody had seen before. They called the gas krypton, Greek for hidden. It was the first of three noble gases that the two found within a few weeks.'],
      ['Superman’s planet, and the metre', 'Krypton had been known for 40 years when two teenagers from Cleveland, Jerry Siegel and Joe Shuster, borrowed the name for Superman’s lost planet in 1938. The gas has nothing to do with it. It had a more serious part to play from 1960, when the metre was set as 1,650,763.73 waves of its orange light.'],
    ],
    fits: 'Krypton is number 36, and the end of the fourth row. There’s only about one part in a million of it in the air. Nuclear plants let out a radioactive form of it, and in the Cold War the Americans flew planes to sniff it out and work out how much plutonium the Soviet Union was making.',
  },
  rubidium: {
    type: 'Alkali metal', found: '1861, by Robert Bunsen and Gustav Kirchhoff', melts: '39°C',
    text: 'Rubidium is a soft metal that catches fire in air. It was found from two red lines in its light, with the spectroscope its finders had just invented.',
    stories: [
      ['Found by the colour of its light', 'Robert Bunsen, a German chemist, had made a burner with a clean flame. His friend Gustav Kirchhoff, a physicist, suggested looking at the light from it through a prism. Each element turned out to have lines of its own, like a fingerprint. In 1861 they saw two deep red lines that belonged to nothing known, and called it rubidium, from the Latin for the deepest red.'],
      ['Making atoms colder than space', 'In 1995 Eric Cornell and Carl Wieman, in Colorado, cooled about 2,000 atoms of rubidium to a few billionths of a degree above absolute zero. The atoms stopped acting separately and moved as one. Albert Einstein and Satyendra Nath Bose had said 70 years before that this would happen. It won the Americans a Nobel Prize in 2001.'],
    ],
    fits: 'Rubidium is number 37, below potassium, and livelier still: it catches fire just by touching air. It was the second element that Bunsen and Kirchhoff found with their new method, a year after caesium. Its steady ticks keep time in mobile phone networks and in satellites.',
  },
  strontium: {
    type: 'Alkaline earth metal', found: '1790, by Adair Crawford', melts: '777°C',
    text: 'Strontium’s village is Strontian, in the Highlands, where lead miners dug up the rock it was found in. It was also used in the glass of old television screens.',
    stories: [
      ['Named after a Scottish village', 'Strontium is the only element named after a place in Britain. The lead mines above Strontian, on the west coast of Scotland, turned up a mineral that puzzled everyone. Adair Crawford, an Irish doctor, said in 1790 that it had a new “earth” in it. Humphry Davy got the metal out in London in 1808.'],
      ['Fireworks and baby teeth', 'Strontium burns bright red, so it’s in flares and fireworks. A radioactive form of it falls from nuclear bomb tests, and bodies mistake it for calcium. In the 1950s and 60s people in St Louis collected about 320,000 baby teeth and showed that it was building up in children. It helped to persuade President Kennedy to sign a treaty against tests in the air in 1963.'],
    ],
    fits: 'Strontium is number 38, between calcium and barium, and behaves like both. That likeness is useful as well as dangerous. Plants and animals take it up from the soil, so the strontium in old teeth tells archaeologists where someone grew up. It has shown that people came to Stonehenge from far away.',
  },
  yttrium: {
    type: 'Transition metal', found: '1794, by Johan Gadolin', melts: '1,526°C',
    text: 'Yttrium made the red in old colour televisions, and is in lasers, LEDs and some cancer drugs.',
    stories: [
      ['One village, four elements', 'In 1787 Carl Axel Arrhenius, a Swedish army officer, found a heavy black stone in a quarry at Ytterby, near Stockholm. Johan Gadolin, a Finnish chemist, found a new substance in it in 1794. It took a century to sort out everything in that rock. Yttrium, terbium, erbium and ytterbium are all named after the one small village.'],
      ['Electricity with nothing lost', 'In 1987 two American teams, in Houston and Alabama, made a black ceramic with yttrium, barium and copper in it. At –180°C it carried electricity with nothing lost at all. Earlier materials had needed liquid helium, which is dear, but this one worked in liquid nitrogen, which is cheaper than milk. Physicists sat up most of the night in New York to hear about it.'],
    ],
    fits: 'Yttrium is number 39, below scandium. It isn’t one of the lanthanides, the row that’s usually drawn at the bottom of the table, but it’s always found with them and counts as a rare earth. It gave colour televisions their red, with europium.',
  },
  zirconium: {
    type: 'Transition metal', found: '1789, by Martin Heinrich Klaproth', melts: '1,852°C',
    text: 'Zirconium doesn’t rust and hardly stops neutrons, so it holds the fuel in nuclear reactors. The fake diamonds are cubic zirconia.',
    stories: [
      ['The oldest thing on Earth', 'Zircon, the mineral that zirconium comes from, is almost impossible to destroy. In the Jack Hills of Western Australia there are grains of it, smaller than a pinhead, that formed 4.4 billion years ago, when the Earth was very young. What’s trapped in them suggests that there was already water about. The rocks they came from are long gone.'],
      ['Why it’s used in nuclear reactors', 'Zirconium lets neutrons through and doesn’t rust, so nuclear fuel is packed in tubes of it. It has one bad habit. If it gets far too hot, it reacts with steam and gives off hydrogen. That’s what blew the roofs off the buildings at Fukushima, in Japan, after the tsunami of 2011.'],
    ],
    fits: 'Zirconium is number 40, under titanium. Its name goes back to a Persian word for gold-coloured. It’s nearly always found with hafnium, the element below it, and the two are so alike that hafnium wasn’t noticed until 1923. For a reactor every trace of hafnium has to be taken out.',
  },
  niobium: {
    type: 'Transition metal', found: '1801, by Charles Hatchett', melts: '2,477°C',
    text: 'Niobium is added to steel for pipelines, cars and jet engines. Almost all of it comes from Brazil.',
    stories: [
      ['The argument over its name', 'Charles Hatchett, a London coach-maker’s son, found niobium in 1801 in a black stone from Connecticut and called it columbium, after a poetic name for America. A better-known chemist then said that it was only tantalum. In 1844 a German, Heinrich Rose, showed that there were two elements after all and named this one after Niobe. The two names fought it out until 1949.'],
      ['Magnets for giant machines', 'Wires of niobium mixed with titanium or tin carry electricity with no loss at all when they’re very cold. They make the magnets in hospital scanners. The Large Hadron Collider, near Geneva, has 1,200 tonnes of them in a ring 27 kilometres round, to steer particles that move at nearly the speed of light.'],
    ],
    fits: 'Niobium is number 41, right above tantalum, and the two are named after a daughter and father in Greek myth, Niobe and Tantalus. They’re found in the same rocks. It’s used in very small amounts: a few hundred grams in a tonne of steel make it much stronger. One mine, at Araxá in Brazil, supplies most of the world.',
  },
  molybdenum: {
    type: 'Transition metal', found: '1778, by Carl Wilhelm Scheele', melts: '2,623°C',
    text: 'Molybdenum has one of the highest melting points of any element, and makes steel hard even when it’s hot. Its ore is a slippery black powder used as a lubricant.',
    stories: [
      ['Mistaken for lead', 'Molybdenum’s ore is soft, black and slippery, and was mixed up for centuries with lead and with the graphite in pencils. Its name comes from the Greek for lead. The Swedish chemist Carl Wilhelm Scheele showed in 1778 that it was something else. His friend Peter Jacob Hjelm got the metal out three years later.'],
      ['The mine everybody wanted in the war', 'In the First World War armies wanted molybdenum for guns and armour. The best supply was at Climax, high in the Rocky Mountains of Colorado, and belonged to a man who didn’t know what it was worth. Agents working for a German company bullied the owners into selling. They’re said to have thrown one of them off a bridge.'],
    ],
    fits: 'Molybdenum is number 42, under chromium and above tungsten, and like both of them it makes steel hard. It matters to life as well. The bacteria that turn nitrogen from the air into food for plants can’t do it without molybdenum, so in the end all of us depend on it.',
  },
  technetium: {
    type: 'Transition metal, radioactive', found: '1937, by Carlo Perrier and Emilio Segrè', melts: '2,157°C',
    text: 'Technetium’s name is Greek for “artificial”. It’s the lightest element with no stable form, so there’s hardly any on Earth. Hospitals inject it to take pictures of bones and organs.',
    stories: [
      ['The first element made by people', 'There was a gap in the table at number 43 and nobody could fill it. In 1937 Emilio Segrè, an Italian physicist in Sicily, was sent a strip of molybdenum that had been inside an atom smasher in Berkeley. The beam had turned some of it into a new element. It was the first that people had made rather than found.'],
      ['How hospitals use it', 'Technetium-99m gives off gentle rays for a few hours and then fades, so it shows up bones, hearts and kidneys on a scan and is soon gone. It’s used tens of millions of times a year. It’s made from molybdenum in a handful of old nuclear reactors. When two of them broke down at once in 2009, hospitals round the world had to put off scans.'],
    ],
    fits: 'Technetium is number 43, below manganese. It’s the lightest element that’s always radioactive, sitting oddly among steady neighbours. Any that was here when the Earth formed has long since decayed. In 1952 it was seen in the light of some old stars, which was proof that stars really do make elements.',
  },
  ruthenium: {
    type: 'Transition metal', found: '1844, by Karl Ernst Claus', melts: '2,334°C',
    text: 'Ruthenium is a rare, hard metal like platinum. It makes electrical contacts last longer, and thin layers of it are used in hard disks.',
    stories: [
      ['How long it took to find', 'Jędrzej Śniadecki, a Polish chemist, said in 1808 that he had found a new element in platinum ore, but others couldn’t repeat it and he gave up. In the 1820s Gottfried Osann thought he had three. Karl Ernst Claus, in Kazan in Russia, proved it in 1844. He tasted his chemicals to test them, and once burned his mouth badly.'],
      ['Pen nibs and hard disks', 'The Parker 51, one of the best-selling fountain pens ever made, had a tip of ruthenium with a little iridium, because it hardly wears down. Today most ruthenium goes into electronics. A layer just three atoms thick, which IBM’s engineers called pixie dust, let hard disks hold about four times as much from 2001.'],
    ],
    fits: 'Ruthenium is number 44, and the first of the six platinum metals, which are always found together. The others are rhodium, palladium, osmium, iridium and platinum. It’s named after Ruthenia, an old Latin name for the lands of Russia and Ukraine.',
  },
  rhodium: {
    type: 'Transition metal', found: '1804, by William Hyde Wollaston', melts: '1,964°C',
    text: 'Rhodium is a silvery metal that never tarnishes, so it’s used to coat jewellery. It can be the most expensive precious metal of all.',
    stories: [
      ['Found by a London doctor', 'William Hyde Wollaston was a London doctor who gave up medicine to study metals. In 1803 and 1804 he dissolved platinum ore from South America and found two new elements in what was left, palladium and then rhodium. He never said how he made his platinum so pure, and it earned him a fortune. He told the secret only when he was dying.'],
      ['Why it costs so much', 'Hardly any rhodium is mined, perhaps 30 tonnes a year, and most of it comes from South Africa as a by-product of platinum. So its price leaps about. In 2021 it went to nearly 30,000 dollars an ounce, more than 15 times the price of gold. Thieves saw catalytic converters off parked cars for the few grams inside.'],
    ],
    fits: 'Rhodium is number 45, between ruthenium and palladium in the platinum group. White gold rings are often dipped in it to make them shine. Its main job is cleaning up exhaust gas: it breaks nitrogen oxides, which make smog, back into plain nitrogen and oxygen.',
    know: ['Its name is from the Greek for rose, after its pink salts. Paul McCartney was once given a rhodium-plated disc for his record sales.'],
  },
  palladium: {
    type: 'Transition metal', found: '1802, by William Hyde Wollaston', melts: '1,555°C',
    text: 'Palladium can soak up hundreds of times its own volume of hydrogen. Most of it goes into catalytic converters, which clean car exhausts.',
    stories: [
      ['The secret sale in Soho', 'In 1803 a printed notice went round London offering a new metal, palladium, for sale in a shop in Soho. It didn’t say who had found it. Richard Chenevix, an Irish chemist, bought the lot and told the Royal Society that it was a fake. William Hyde Wollaston let him go on for a year or two before he owned up that he’d found it himself.'],
      ['How it soaks up gas', 'Palladium can hold about 900 times its own volume of hydrogen, like a sponge. In 1989 two chemists in Utah, Martin Fleischmann and Stanley Pons, said that they had made hydrogen atoms join together inside it, at room temperature, and got heat out. Endless cheap energy seemed to have arrived. Nobody else could make it work, and “cold fusion” became a joke.'],
    ],
    fits: 'Palladium is number 46, one of the platinum metals. It was named after Pallas, an asteroid that had been found the year before, and that was named after the goddess Athena. Most of it is used in petrol cars, to turn poisonous exhaust into carbon dioxide and water. Russia mines more of it than anywhere.',
  },
  silver: {
    type: 'Transition metal', found: 'Known since ancient times', melts: '962°C',
    text: 'Silver has been made into coins and jewellery for thousands of years. It also reflects light better than any other metal, and photographs used to depend on it.',
    stories: [
      ['The silver mountain of Potosí', 'In 1545 the Spanish found a mountain of silver at Potosí, high in what is now Bolivia. A city grew there as big as London. The silver paid for Spain’s wars and for silk from China. The miners were mostly local people forced to work, and later enslaved Africans, and very many thousands of them died. “Worth a Potosí” is still a Spanish way of saying priceless.'],
      ['How it made photographs possible', 'Compounds of silver go dark when light falls on them. Louis Daguerre, in Paris, used that in 1839 to make the first photographs that sold, on plates of silvered copper. Film worked in the same way for 150 years, and Kodak was one of the biggest users of silver in the world. Black and white photos are made of tiny specks of it.'],
    ],
    fits: 'Silver is number 47, between copper and gold in the table and in price. It carries electricity and heat better than any other metal, and more of it now goes into solar panels and electronics than into coins and jewellery. It kills germs, so it’s woven into plasters. It tarnishes because of sulfur in the air.',
    know: ['Argentina is named after it, from the Latin argentum. So is its symbol, Ag.'],
  },
  cadmium: {
    type: 'Transition metal', found: '1817, by Friedrich Stromeyer', melts: '321°C',
    text: 'Cadmium is a soft, poisonous metal that builds up in the body. It was used in rechargeable batteries until safer ones came along. Monet liked its yellows.',
    stories: [
      ['Yellow paint', 'Friedrich Stromeyer, a German, was inspecting chemists’ shops in 1817 when he found a zinc powder that turned yellow when it was heated, and there was nothing in it to explain that. It was a new metal. Cadmium yellows, oranges and reds were soon on painters’ palettes, and Claude Monet was one who wouldn’t be without them.'],
      ['The “ouch-ouch” disease', 'In the 1910s and later, people beside the Jinzū river in Japan began to suffer terrible pain, and their bones broke at a touch. They called it itai-itai, ouch-ouch. The cause was cadmium washing down from a zinc mine into the rice fields. In 1968 the government agreed, and the victims won in court. It was one of Japan’s four great pollution cases.'],
    ],
    fits: 'Cadmium is number 48, between zinc and mercury, and is poisonous, as mercury is. The body mistakes it for zinc, stores it in the kidneys and can’t get rid of it. Europe has banned it from most batteries. Tobacco plants draw it up from the soil, so smokers have about twice as much in them.',
  },
  indium: {
    type: 'Metal', found: '1863, by Ferdinand Reich and Theodor Richter', melts: '157°C',
    text: 'Indium is so soft that you can mark it with a fingernail. It’s named after the bright indigo line in its light, not after India.',
    stories: [
      ['Found by a colour-blind chemist', 'Ferdinand Reich, a German, was looking for the element thallium in some zinc ore in 1863. He was colour-blind, so he asked his assistant, Theodor Richter, to look through the prism for a green line. Richter saw a bright indigo one instead, and it was a new element. Later Richter claimed that he’d found it alone, which hurt Reich deeply.'],
      ['Why it’s in phone screens', 'Indium and tin oxide together make a layer that you can see through and that carries electricity. Nothing else does both so well. A film of it, far thinner than a hair, is on almost every phone, tablet and flat television. It’s how the screen knows where your finger is. Only about a thousand tonnes a year are mined.'],
    ],
    fits: 'Indium is number 49, under gallium, and like gallium it’s soft and melts easily. It squeals when it’s bent, as tin does, its neighbour on the other side. It’s found only as a trace in zinc ores, so if the world stopped mining zinc there’d be almost no indium for screens.',
  },
  tin: {
    type: 'Metal', found: 'Known since ancient times', melts: '232°C',
    text: 'The Bronze Age depended on tin, and Cornwall was a great source. Food “tins” are really steel, with a thin layer of tin to stop rust.',
    stories: [
      ['Cornish tin and the Bronze Age', 'Bronze is about nine parts copper and one part tin, and tin is hard to find. Cornwall had plenty. Traders from the Mediterranean came for it more than 3,000 years ago, and the Greeks wrote of the Tin Islands somewhere beyond the edge of the map. Cornish tin has been found in ingots off the coast of Israel. The last mine, South Crofty, closed in 1998.'],
      ['How tin cans began', 'A tin can is steel or iron with a skin of tin to keep out rust. Peter Durand, a London merchant, took out the patent in 1810, and the navy was eating canned beef within a few years. The first good can opener didn’t come until the 1850s. Before that the label told you to use a hammer and chisel.'],
    ],
    fits: 'Tin is number 50, between germanium and lead. Mixed with copper it made bronze, which people used for tools once the Stone Age ended. It’s still in every home, mostly as solder that joins the parts on circuit boards. Its symbol, Sn, is from the Latin stannum. In deep cold it can crumble to a grey powder, called tin pest.',
  },
  antimony: {
    type: 'Metalloid', found: 'Known since ancient times', melts: '631°C',
    text: 'Antimony is a brittle, silvery element used to make lead harder and plastics safer from fire. Its compounds were medicines for centuries, though they’re poisonous.',
    stories: [
      ['Egyptian eye make-up', 'The black powder that ancient Egyptians put round their eyes is called kohl, and it was often made from an antimony ore. The word alcohol comes from kohl: it meant a fine powder first, then the best part of anything. Antimony’s symbol, Sb, is from stibium, the Latin name for the same black make-up.'],
      ['The pill that was used again and again', 'Doctors once gave people antimony to make them sick, as they thought that got rid of illness. There was even a solid pill of it that went straight through you, was washed, and was used again. It was handed down in families. Some think that Mozart, who died in 1791, was dosed with too much of it.'],
    ],
    fits: 'Antimony is number 51, below arsenic, and nearly as poisonous. It helped to change the world by hardening lead: Johannes Gutenberg used the two with tin in the 1450s to make the letters for the first printed books in Europe. Now it’s mostly used to stop plastics and cloth catching fire.',
  },
  tellurium: {
    type: 'Metalloid', found: '1782, by Franz-Joseph Müller von Reichenstein', melts: '450°C',
    text: 'Tellurium is about as rare as platinum in the Earth’s crust. It’s used in solar panels, and in rewritable DVDs.',
    stories: [
      ['The gold in the road', 'In 1893 miners rushed to Kalgoorlie, in Western Australia, for gold. They threw away a heavy yellow stone that they took for fool’s gold, and used it to mend the roads. In 1896 someone found out that it was gold joined with tellurium. There was a second gold rush, and people dug up their own streets.'],
      ['Why it gives people bad breath', 'Even a tiny amount of tellurium in the body comes out as a smell of garlic, on the breath and through the skin, and it can last for months. Chemists who worked with it found that nobody would sit next to them. It isn’t used by itself much, but thin solar panels are made of it with cadmium.'],
    ],
    fits: 'Tellurium is number 52, under selenium. Its name is from the Latin for Earth, and selenium, found later and very like it, was named after the Moon to match. It puzzled Dmitri Mendeleev, who drew up the periodic table in 1869, because it’s heavier than iodine and yet has to come before it. The reason, the number of protons, wasn’t known until 1913.',
    know: ['It’s one of the few elements that gold joins up with in nature. There’s a town called Telluride in Colorado.'],
  },
  iodine: {
    type: 'Halogen, a dark solid', found: '1811, by Bernard Courtois', melts: '114°C',
    text: 'Iodine was found in seaweed ash, by a Frenchman making gunpowder for Napoleon’s armies. The body needs it for the thyroid gland, so it’s often added to salt.',
    stories: [
      ['Found in seaweed', 'Bernard Courtois made saltpetre, for Napoleon’s gunpowder, from seaweed ash. One day in 1811 he put in too much acid. A violet cloud rose up and turned to dark, shiny crystals on the cold metal. He didn’t have the money to follow it up, so others got the credit. It was named iodine after the Greek for violet.'],
      ['Why it’s added to salt', 'Without iodine the thyroid gland swells into a lump on the neck called a goitre, and babies can be born with damaged brains. Hill villages in the Alps were full of it. Switzerland began to add iodine to salt in 1922 and the lumps vanished. It costs a few pence for each person, and may have raised how clever whole countries are.'],
    ],
    fits: 'Iodine is number 53, under bromine, and the last of the halogens that most people meet. It’s the heaviest element that the body needs. The thyroid takes in radioactive iodine just as gladly, so after a nuclear accident such as Chernobyl people are given pills of the safe kind to fill it up first.',
    know: ['It turns starch blue-black, and was dabbed on cuts to kill germs.'],
  },
  xenon: {
    type: 'Noble gas', found: '1898, by William Ramsay and Morris Travers', melts: '–112°C',
    text: 'Xenon is a rare, heavy gas in the air. Spacecraft such as Dawn, which went to the asteroid belt, use it in their engines.',
    stories: [
      ['How it was found', 'William Ramsay and Morris Travers found xenon in July 1898, in what was left when they boiled krypton away. It was the third new gas they’d found that summer. They named it after the Greek for stranger. There’s less than one part in ten million of it in the air, so it’s dear, and almost nobody saw a use for it.'],
      ['The gas that wasn’t supposed to react', 'Every textbook said that the noble gases couldn’t react. On 23 March 1962 Neil Bartlett, an Englishman working in Canada, let xenon meet a fierce gas with platinum and fluorine in it. A yellow-orange solid formed at once. He was alone in the building and had nobody to tell. Dozens of xenon compounds have been made since.'],
    ],
    fits: 'Xenon is number 54, and the end of the fifth row. Its electrons are far enough from the middle for a very greedy element such as fluorine to pull at them, and neon’s aren’t. It’s the bright blue-white light in some car headlamps and cinema projectors, and doctors can use it to put people to sleep.',
  },
  caesium: {
    type: 'Alkali metal', found: '1860, by Robert Bunsen and Gustav Kirchhoff', melts: '29°C',
    text: 'Caesium is a soft gold-coloured metal that melts on a warm day and explodes in water. It’s named after the sky-blue lines in its light.',
    stories: [
      ['Found by the colour of its light', 'Robert Bunsen and Gustav Kirchhoff, in Heidelberg, boiled down 40 tonnes of spa water in 1860 and looked at the light from what was left. There were two sky-blue lines that belonged to nothing known. It was the first element ever found by its light. Its name is from the Latin for the blue of the sky.'],
      ['How it sets the length of a second', 'Louis Essen, an English physicist, built the first good caesium clock in 1955, at the National Physical Laboratory near London. Atoms of caesium tick at a rate that never changes, unlike the Earth, which wobbles. Since 1967 the second itself has been 9,192,631,770 of those ticks. The internet and satnavs would fail without clocks like it.'],
    ],
    fits: 'Caesium is number 55, below rubidium. It’s the most reactive metal you could hold a useful amount of, and it goes off like a small bomb in water. A radioactive form, caesium-137, was the worst of the fallout from Chernobyl. Sheep on some Welsh hills had to be tested for it for 26 years.',
  },
  barium: {
    type: 'Alkaline earth metal', found: '1808, by Humphry Davy', melts: '727°C',
    text: 'Barium is a heavy metal, named from the Greek for heavy. X-rays can’t get through it, so it shows up the stomach and gut. It makes fireworks green.',
    stories: [
      ['The stones that glowed in the dark', 'In about 1602 a shoemaker in Bologna, Vincenzo Casciarolo, baked some heavy stones he’d found on a hill, hoping for gold. They glowed in the dark after being left in the sun. People came from all over Europe to see them, and Galileo had some. The stones were a barium ore. Humphry Davy got the metal out in 1808.'],
      ['How it showed that atoms can split', 'In Berlin in December 1938 Otto Hahn and Fritz Strassmann fired neutrons at uranium and found barium in it, which made no sense. Barium is hardly more than half as heavy. Lise Meitner, Hahn’s old partner, who had fled to Sweden, worked out what it meant: the uranium atom had split in two.'],
    ],
    fits: 'Barium is number 56, under strontium. It’s too eager to react to be found by itself. The white liquid that patients drink before a stomach X-ray is one of its few harmless compounds. After it the table takes a detour, through 15 rare earths, before it goes on to hafnium.',
  },
  lanthanum: {
    type: 'Lanthanide, a rare earth metal', found: '1839, by Carl Gustaf Mosander', melts: '920°C',
    text: 'Lanthanum’s name is Greek for “to lie hidden”, because it was hiding in another element’s ore. It’s in camera lenses, and there are several kilograms in the battery of an older hybrid car.',
    stories: [
      ['The element hidden in another', 'Carl Gustaf Mosander, a Swedish chemist, lodged in the house of the great Jöns Jacob Berzelius and worked on a mineral that everyone thought was pure cerium. In 1839 he found a second element in it. Berzelius suggested the name, from the Greek for lying hidden. Mosander then found that what was left still wasn’t pure.'],
      ['Why it’s in camera lenses', 'George Morey, an American chemist, put lanthanum into glass in the 1930s and it bent light more sharply without splitting it into colours. Kodak was using it in lenses for spy planes by the Second World War. Most good camera lenses, and those in telescopes and phones, have it in them now.'],
    ],
    fits: 'Lanthanum is number 57, and gives its name to the lanthanides, the 15 elements from here to lutetium that are usually drawn in a row at the bottom. They’re so alike that it took chemists more than a century to pull them all apart. They’re called rare earths, though many aren’t rare.',
    know: ['It’s used in ponds to stop algae growing.'],
  },
  cerium: {
    type: 'Lanthanide, a rare earth metal', found: '1803, by Jöns Jacob Berzelius and Wilhelm Hisinger', melts: '795°C',
    text: 'Cerium is more common than tin. It’s used to polish glass, and in self-cleaning ovens and catalytic converters.',
    stories: [
      ['Named after a small world in space', 'In 1801 Giuseppe Piazzi, an Italian astronomer, found Ceres, a small world between Mars and Jupiter. People took it for a new planet, and everyone was talking about it. Two years later Jöns Jacob Berzelius and Wilhelm Hisinger, in Sweden, found a new element in a heavy rock from a mine that Hisinger’s family owned. They named it cerium. Martin Heinrich Klaproth found it in Berlin in the same year.'],
      ['Why cigarette lighters spark', 'If you’ve used a cigarette lighter, you’ve struck sparks from cerium. Carl Auer von Welsbach, an Austrian, found in 1903 that cerium mixed with iron throws off hot sparks when it’s scraped. He’d already used it with thorium to make gas lamps many times brighter. He sold both ideas and became very rich.'],
    ],
    fits: 'Cerium is number 58, and the most common of the rare earths: there’s about as much of it in the ground as copper. It was also the first of the lanthanides to be found, and most of the others turned out to be hiding inside its ore. A trace in fuel helps diesel engines to burn off soot.',
  },
  praseodymium: {
    type: 'Lanthanide, a rare earth metal', found: '1885, by Carl Auer von Welsbach', melts: '931°C',
    text: 'Praseodymium was one half of a “twin” element that turned out to be two. It’s in strong magnets and aircraft engines, and colours glass and enamel yellow.',
    stories: [
      ['One element that turned out to be two', 'In 1841 Carl Gustaf Mosander, a Swede, thought he’d found an element and named it didymium, Greek for twin, since it went about with lanthanum. It was in the textbooks for more than 40 years. In 1885 the Austrian Carl Auer von Welsbach showed that it was two. One made green salts, so he called it praseodymium, green twin.'],
      ['Goggles for glassblowers', 'Hot glass gives off a fierce yellow light that hides what the glassblower is doing. Glass with praseodymium and neodymium in it blocks just that yellow and lets the rest through. Glassblowers and welders wear goggles of it, so that they can watch the work itself.'],
    ],
    fits: 'Praseodymium is number 59, and neodymium, the other twin, is 60. They’re still often left mixed, because separating them is slow and most magnets work just as well with both. With magnesium it makes a very strong metal for aircraft engines, and it gives tiles a bright, clean yellow.',
  },
  neodymium: {
    type: 'Lanthanide, a rare earth metal', found: '1885, by Carl Auer von Welsbach', melts: '1,022°C',
    text: 'Neodymium is the other half of the same pair as praseodymium. Its magnets, made with iron and boron, are in headphones, electric cars and wind turbines.',
    stories: [
      ['The strongest magnets', 'In 1982 and 1983 two groups, Masato Sagawa’s in Japan and John Croat’s at General Motors in America, each found that neodymium, iron and boron make a magnet far stronger than any before. One the size of a coin can lift a couple of kilograms. They made small headphones, hard disks and cordless drills possible.'],
      ['Why countries compete for it', 'Each big wind turbine at sea can have more than half a tonne of neodymium in it, and each electric car has about a kilogram. China mines most of the world’s supply and refines nearly all of it. When China cut its exports in 2010, in a quarrel with Japan, the price went up many times over, and other countries began looking for their own.'],
    ],
    fits: 'Neodymium is number 60, the new twin that Carl Auer von Welsbach split from praseodymium in 1885. It’s the rare earth that matters most to modern life. Lasers made with it cut metal, remove tattoos and are used in green laser pointers.',
  },
  promethium: {
    type: 'Lanthanide, radioactive', found: '1945, in the United States', melts: '1,042°C',
    text: 'All forms of promethium are radioactive, and there’s only about half a kilogram of it in the whole of the Earth’s crust at any time. It was found in the waste from a nuclear reactor.',
    stories: [
      ['How the gap was filled', 'There was one gap among the rare earths, number 61, and people in Florence and Illinois both claimed to have filled it in the 1920s. They hadn’t. Jacob Marinsky, Lawrence Glendenin and Charles Coryell found it in 1945 in waste from the reactor at Oak Ridge, in Tennessee. They were too busy with war work to say so for two years.'],
      ['Named after Prometheus', 'Grace Mary Coryell, the wife of one of its finders, suggested the name. Prometheus stole fire from the gods to give to people, and was chained to a rock and punished for it. It seemed right for an element that came out of the atomic bomb project. It was a warning as well as a boast.'],
    ],
    fits: 'Promethium is number 61, and with technetium it’s one of only two elements before bismuth with no stable form. Half of any amount of it goes in 18 years or less. It’s been used in tiny batteries, and for the glowing paint on dials after radium was found to be so harmful.',
  },
  samarium: {
    type: 'Lanthanide, a rare earth metal', found: '1879, by Paul-Émile Lecoq de Boisbaudran', melts: '1,072°C',
    text: 'Samarium’s magnets, made with cobalt, keep working when they’re very hot. They were in the first Sony Walkman headphones.',
    stories: [
      ['Named after a Russian engineer', 'Vasili Samarsky-Bykhovets was a Russian mining engineer who let a German scientist study some rocks from the Urals. In thanks, one of them was called samarskite. In 1879 Paul-Émile Lecoq de Boisbaudran, a French chemist, found a new element in samarskite and named it after the stone. So an official nobody remembers was the first person with his name in the periodic table.'],
      ['Magnets that work when they’re hot', 'In the 1960s and 70s samarium and cobalt made the strongest magnets there were. They let Sony shrink headphones for the first Walkman in 1979. Neodymium magnets are stronger and cheaper, but lose their pull when they’re hot. Samarium ones keep it up to 700°C, so they’re still used in jets and guided missiles.'],
    ],
    fits: 'Samarium is number 62, in the rare earths. A radioactive form of it is injected to ease the pain of cancer in the bones. Another decays so slowly, half in 106 billion years, that it’s used to date the oldest rocks, and stones from the Moon.',
  },
  europium: {
    type: 'Lanthanide, a rare earth metal', found: '1901, by Eugène-Anatole Demarçay', melts: '826°C',
    text: 'Europium glows red or blue under ultraviolet light, which helps to show up forged euro notes. It also made the red in colour televisions.',
    stories: [
      ['How it helps to stop forgery', 'Shine an ultraviolet lamp on a euro note, and stars and little threads glow red, blue and green. The bank won’t say exactly what’s in the ink, but Dutch chemists tested it in 2002 and found that the red comes from europium. It would be hard to think of a better place for an element named after Europe.'],
      ['The red in colour televisions', 'Early colour televisions looked washed out because their reds were weak. In the 1960s engineers found that europium glows a pure, bright red when electrons hit it. So the blue and green could be turned up as well, and every set in the world wanted some. It’s still used in low-energy lamps.'],
    ],
    fits: 'Europium is number 63, and sits in the table above americium, which was named to match. It was found in 1901 by Eugène-Anatole Demarçay, in Paris, who also helped Marie Curie to prove that radium was new. It’s the softest and most reactive of the rare earths, and rusts right through in days.',
  },
  gadolinium: {
    type: 'Lanthanide, a rare earth metal', found: '1880, by Jean Charles Galissard de Marignac', melts: '1,312°C',
    text: 'Gadolinium is magnetic when it’s cold, and stops being so at about 20°C, close to room temperature. It’s also very good at soaking up neutrons, so it’s used in nuclear reactors.',
    stories: [
      ['How it helps doctors see inside you', 'About a third of MRI scans use an injection with gadolinium in it. It’s strongly drawn to magnets, so wherever the blood carries it shows up bright: a tumour, or a leaking blood vessel. It’s poisonous by itself, so each atom is wrapped up in a cage of other atoms that keeps it from doing harm.'],
      ['A magnet that stops working when warm', 'Gadolinium is magnetic on a cold day and not on a warm one: it changes at about 20°C. It also warms up when it’s put in a magnetic field and cools when it’s taken out. Engineers have built fridges that work this way, with no gas and very little noise, though they still cost too much for the kitchen.'],
    ],
    fits: 'Gadolinium is number 64, halfway along the lanthanides. It’s named after a mineral called gadolinite, which was named after Johan Gadolin, a Finn. He was the chemist who started the whole story of the rare earths in 1794 with the black stone from Ytterby in Sweden.',
  },
  terbium: {
    type: 'Lanthanide, a rare earth metal', found: '1843, by Carl Gustaf Mosander', melts: '1,356°C',
    text: 'Terbium is a soft, silvery metal. An alloy of it changes shape in a magnetic field, and can turn a window or a table into a loudspeaker.',
    stories: [
      ['How two names got swapped', 'Carl Gustaf Mosander, a Swedish chemist, split what everyone thought was pure yttrium into three in 1843. He called the pink one terbium and the yellow one erbium, both after the village of Ytterby. Other chemists muddled the two in the 1860s, and the names have been the wrong way round ever since.'],
      ['Turning a table into a loudspeaker', 'An alloy with terbium in it, called Terfenol-D, stretches and shrinks in a magnetic field. The US Navy worked it out in the 1970s for sonar. Fix some to a window or a table, feed it music, and the whole surface becomes a loudspeaker. Terbium also gives a bright green in screens and in old fluorescent lamps.'],
    ],
    fits: 'Terbium is number 65, one of the four elements named after Ytterby, a village near Stockholm with a quarry. Yttrium, erbium and ytterbium are the others. A little terbium goes into the magnets of electric cars to help them stand heat, and it’s one of the dearest of the rare earths.',
  },
  dysprosium: {
    type: 'Lanthanide, a rare earth metal', found: '1886, by Paul-Émile Lecoq de Boisbaudran', melts: '1,407°C',
    text: 'Dysprosium’s finder needed more than 30 tries to separate it. It helps magnets keep their strength when they’re hot, as in electric cars and wind turbines.',
    stories: [
      ['How hard it was to find', 'Paul-Émile Lecoq de Boisbaudran, a French chemist who worked at home, found dysprosium in 1886 on the marble top of his own fireplace. He’d been trying to purify holmium, and had to dissolve and settle it more than 30 times. He named it from the Greek for hard to get at. A really pure lump wasn’t made until the 1950s.'],
      ['Why electric cars need it', 'The motor of an electric car gets hot, and hot neodymium magnets lose their strength. Swap a few of the atoms for dysprosium and they don’t. So the world wants more and more of it, and there isn’t much. Most is dug from clay in southern China and in Myanmar, where the mining has ruined whole hillsides.'],
    ],
    fits: 'Dysprosium is number 66, between terbium and holmium. With holmium it’s more magnetic than anything else, once it’s cold enough. It was the third element that Lecoq de Boisbaudran found, after gallium and samarium, which puts him among the most successful element hunters.',
  },
  holmium: {
    type: 'Lanthanide, a rare earth metal', found: '1878, by Jacques-Louis Soret and Marc Delafontaine', melts: '1,461°C',
    text: 'Holmium has the strongest magnetism of any element, so it’s used to concentrate the field in powerful magnets. Lasers made with it break up kidney stones.',
    stories: [
      ['Named after Stockholm', 'Two Swiss chemists, Jacques-Louis Soret and Marc Delafontaine, saw the signs of a new element in 1878 and called it X. Per Teodor Cleve, in Uppsala, found it separately a year later while cleaning up some erbium. He was born in Stockholm, and he named it after the city’s Latin name, Holmia.'],
      ['Breaking up kidney stones', 'A holmium laser gives light that water soaks up very strongly. So it cuts where it’s pointed and doesn’t burn the flesh behind. Surgeons pass a thin fibre up to a kidney stone and turn the stone to dust, with no need for a knife. It’s now one of the commonest ways to treat them.'],
    ],
    fits: 'Holmium is number 67. Each of its atoms is a stronger magnet than an atom of any other element. In 2017 scientists at IBM stored a single 1 or 0 on one atom of holmium, the smallest memory there has ever been. A normal hard disk uses about 100,000 atoms for the same thing.',
  },
  erbium: {
    type: 'Lanthanide, a rare earth metal', found: '1843, by Carl Gustaf Mosander', melts: '1,529°C',
    text: 'Erbium boosts signals. Light that has travelled a long way through a fibre-optic cable is given a boost by a piece of glass with erbium in it. It also colours glass pink.',
    stories: [
      ['How it carries the internet under the sea', 'The internet crosses the oceans as light, in glass threads as thin as a hair. The light fades as it goes. In 1987 David Payne’s team at Southampton found that a stretch of glass with erbium in it, fed by a small laser, makes the light stronger as it passes. Cables now have one of these every 40 miles or so, and messages get from London to New York in a thirtieth of a second.'],
      ['Pink glass, and lasers', 'Erbium turns glass, glazes and cheap jewels a soft pink that doesn’t fade. Some sunglasses have it too. Its lasers give a light that water drinks in at once, so they can take off a thin layer of skin or drill a tooth with hardly any heat or pain.'],
    ],
    fits: 'Erbium is number 68, named after the village of Ytterby in Sweden, as yttrium, terbium and ytterbium are. Its name and terbium’s were swapped by mistake in the 1860s. For more than a century it had no real use, and now a pinch of it carries most of the world’s phone calls and web pages.',
  },
  thulium: {
    type: 'Lanthanide, a rare earth metal', found: '1879, by Per Teodor Cleve', melts: '1,545°C',
    text: 'Thulium is one of the rarest of the rare earths, though there’s still far more of it than gold. It’s used in small X-ray machines and in lasers for surgery.',
    stories: [
      ['The man who tried 15,000 times', 'Per Teodor Cleve, a Swede, found thulium in 1879, but nobody had a pure sample. Charles James, an Englishman at a small college in New Hampshire, set out to make one. The only way was to let its salts turn to crystals, dissolve them and start again. He did that about 15,000 times, and finished in 1911.'],
      ['X-ray machines you can carry', 'If thulium is left for a while in a nuclear reactor it gives off X-rays by itself, with no need for a plug. That makes it good for small machines that dentists and engineers can carry to places with no power. Thulium lasers are also taking over from holmium ones for some operations.'],
    ],
    fits: 'Thulium is number 69, and the rarest of the rare earths except for promethium, which hardly exists. Even so, there’s more of it in the ground than silver. It’s named after Thule, the place at the far north of the world in old Greek and Roman stories. Cleve may have meant Scandinavia.',
  },
  ytterbium: {
    type: 'Lanthanide, a rare earth metal', found: '1878, by Jean Charles Galissard de Marignac', melts: '824°C',
    text: 'Ytterbium is a soft metal used to strengthen steel and in lasers. Clocks made with it are so steady that they would lose or gain less than a second in the age of the universe.',
    stories: [
      ['The fourth element from one village', 'Jean Charles Galissard de Marignac, a Swiss chemist, was heating erbium salts in 1878 when some of them turned white instead of pink. He’d found another element from the stone of Ytterby. He named it ytterbium. Nearly 30 years later it too was split, and the part that came out was called lutetium.'],
      ['One of the best clocks in the world', 'Trap a few thousand ytterbium atoms in a web of laser light, cool them almost to nothing, and they tick more than 500 million million times a second. American scientists built a pair in 2018 that would be less than a second out after 14 billion years. Such a clock runs measurably faster if you lift it by a centimetre, because gravity slows time.'],
    ],
    fits: 'Ytterbium is number 70, the last but one of the lanthanides. It’s the fourth of the elements named after one Swedish village, with yttrium, terbium and erbium. Its lasers cut and weld metal in car factories. The second may one day be redefined with a clock like the ytterbium one.',
  },
  lutetium: {
    type: 'Transition metal, a rare earth', found: '1907, by Georges Urbain and others', melts: '1,652°C',
    text: 'Lutetium is the hardest and densest of the rare earths, and one of the dearest. A radioactive form is used to treat some cancers.',
    stories: [
      ['The quarrel over who found it', 'In 1907 Georges Urbain in Paris, Carl Auer von Welsbach in Austria and Charles James in New Hampshire all found that ytterbium had another element in it. James kept quiet when he saw that Urbain had printed first. Urbain and Auer accused each other of cheating. The Frenchman won, and the name is from Lutetia, the Roman town that became Paris.'],
      ['How it’s used to treat cancer', 'A radioactive form called lutetium-177 can be fixed to a molecule that seeks out certain cancers. It travels through the blood, sticks to the tumour and destroys it from close up, and hardly touches the rest. It was approved for one cancer of the gut in 2017 and for some prostate cancers in 2022.'],
    ],
    fits: 'Lutetium is number 71, and the end of the rare earths. Because the atoms shrink a little at each step along that row, it’s the hardest and densest of them. There’s more of it in the ground than silver, but getting it out is so hard that it costs far more.',
  },
  hafnium: {
    type: 'Transition metal', found: '1923, by Dirk Coster and George de Hevesy', melts: '2,233°C',
    text: 'Hafnium is so like zirconium that it hid inside it for more than a century. It soaks up neutrons, so it’s used in the control rods of reactors, and it’s in modern computer chips.',
    stories: [
      ['How Niels Bohr knew where to look', 'Everyone took number 72 for a rare earth, and in Paris Georges Urbain said that he’d found it among them. The Danish physicist Niels Bohr had a new theory of the atom, and it said that 72 should be like zirconium. In December 1922 Dirk Coster and George de Hevesy looked in zirconium ore in Copenhagen, and there it was. Bohr was in Stockholm to collect his Nobel Prize, and heard just in time to put it in his speech.'],
      ['Why it’s in computer chips', 'By 2007 the insulating layer inside computer chips was only five atoms thick, and electricity was leaking through. Intel replaced it with a layer made of hafnium. Gordon Moore, who founded the firm, called it the biggest change in transistors for 40 years. Nearly every fast chip has had some since.'],
    ],
    fits: 'Hafnium is number 72, the first element after the rare earths, and sits right under zirconium. The two are more alike than any other pair in the table. In a reactor they do opposite jobs, though: zirconium lets neutrons pass and hafnium stops them. It’s named after Copenhagen, Hafnia in Latin.',
  },
  tantalum: {
    type: 'Transition metal', found: '1802, by Anders Gustaf Ekeberg', melts: '3,017°C',
    text: 'Tantalum hardly reacts with anything, so it’s used in surgery to mend bones. In phones it makes tiny parts that store electric charge.',
    stories: [
      ['Named after a king who could never drink', 'Anders Gustaf Ekeberg, a Swede who was deaf and blind in one eye, found tantalum in 1802. It sat in acid and wouldn’t take any up. It made him think of Tantalus, a king in Greek myth who stood in water that drew away whenever he bent to drink. The word tantalise comes from him as well.'],
      ['Phones and the war in the Congo', 'Tantalum makes very small parts that hold an electric charge, and every phone has some. It comes from a black ore called coltan. When the price shot up in 2000, armed groups fighting in the east of the Congo seized the mines and forced people to dig. Makers now have to check where their tantalum is from, though it’s hard to be sure.'],
    ],
    fits: 'Tantalum is number 73, under niobium. In the myth Niobe is the daughter of Tantalus, and the two metals are nearly always found together. It melts at over 3,000°C. The body doesn’t mind it at all, so it’s been used for skull plates and for stitching up nerves.',
  },
  tungsten: {
    type: 'Transition metal', found: '1783, by Juan José and Fausto Elhuyar', melts: '3,422°C',
    text: 'Tungsten was the glowing wire in old light bulbs. It’s nearly as hard as anything when it’s joined with carbon, and is used for drills and cutting tools.',
    stories: [
      ['The wire in the light bulb', 'Thomas Edison’s light bulbs had a thread of carbon in them, which soon burned out. Tungsten has the highest melting point of any metal, but was too brittle to draw into wire. William Coolidge, at General Electric in America, found a way in 1910. For the next hundred years most of the world’s light came from hot tungsten.'],
      ['Why its symbol is W', 'Tungsten’s symbol is W, for wolfram, its name in German. Miners there said that its ore ate up their tin as a wolf eats sheep. The two brothers who first got the metal out, Juan José and Fausto Elhuyar, were from the Basque Country in Spain. In the Second World War both sides fought to buy it from Portugal and Spain, for shells that could go through armour.'],
    ],
    fits: 'Tungsten is number 74, below molybdenum. Joined with carbon it’s nearly as hard as diamond, and most of it now goes into drills and cutting tools. The tiny ball in a ballpoint pen is made of it. It’s as dense as gold, and that’s been handy for forgers.',
  },
  rhenium: {
    type: 'Transition metal', found: '1925, by Walter Noddack, Ida Tacke and Otto Berg', melts: '3,186°C',
    text: 'Rhenium is one of the rarest elements in the Earth’s crust, and one of the last stable ones to be found. It has the highest boiling point of all.',
    stories: [
      ['How it was found', 'Masataka Ogawa, a Japanese chemist working in London, found it in 1908 but thought it was number 43. He called it nipponium, and nobody could confirm it. In 1925 three Germans, Walter Noddack, Ida Tacke and Otto Berg, found number 75 for certain, and named it after the Rhine. They needed 660 kilograms of ore to get one gram.'],
      ['Why jet engines need it', 'The blades in a jet engine spin in gas that’s hotter than their own melting point. A few parts in a hundred of rhenium stop them from slowly stretching. About three quarters of the world’s supply goes into them. The world makes only about 50 tonnes a year, mostly from the smoke of copper works in Chile.'],
    ],
    fits: 'Rhenium is number 75, under manganese and technetium. It was the last stable element that people found by hunting for it in nature. Ida Tacke, who married Walter Noddack, also suggested in 1934 that uranium atoms might break into large pieces. She was right, and nobody listened for four years.',
  },
  osmium: {
    type: 'Transition metal', found: '1803, by Smithson Tennant', melts: '3,033°C',
    text: 'Osmium is a hard, bluish metal, about twice as heavy as lead. A piece the size of a brick would weigh over 30 kilograms. It was used for the tips of fountain pens.',
    stories: [
      ['Found in what others threw away', 'When platinum ore is dissolved in strong acid a black powder is left behind. Most chemists threw it away. In 1803 Smithson Tennant, a Yorkshireman, looked harder and found two new metals in it, osmium and iridium. Osmium’s fumes had such a sharp smell that he named it after the Greek for a smell. He died in 1815 when a bridge gave way under his horse.'],
      ['Record players and fingerprints', 'Osmium is so hard that it was used for the needles of early record players and the tips of fountain pens. Its fumes, which are poisonous, turn fat black. That’s how police once showed up fingerprints, and how scientists still stain cells so they can see them through an electron microscope.'],
    ],
    fits: 'Osmium is number 76, and the densest thing there is, by a hair’s breadth from iridium, next door. The two swapped places several times in the textbooks as they were measured better. It’s one of the platinum metals, and so rare that less than a tonne or two is made each year.',
  },
  iridium: {
    type: 'Transition metal', found: '1803, by Smithson Tennant', melts: '2,446°C',
    text: 'Iridium is almost as dense as osmium, and the metal that stands up best to rust and acid. It’s used in spark plugs.',
    stories: [
      ['How it showed what killed the dinosaurs', 'In the 1970s Walter Alvarez, an American geologist, found a thin layer of clay at Gubbio, in Italy, at just the level where the dinosaurs stop. His father Luis, who had won a Nobel Prize for physics, had it tested. It was full of iridium, which is rare on Earth and common in asteroids. In 1980 they said that a huge rock had hit us. The crater was found later, in Mexico.'],
      ['The metal that set the kilogram', 'For 130 years a kilogram was whatever a small cylinder of platinum and iridium in a vault near Paris weighed. It was so precious that it was brought out only about once in 40 years, under two or three glass covers. In 2019 the kilogram was tied to a constant of physics instead, and the cylinder retired.'],
    ],
    fits: 'Iridium is number 77, found by Smithson Tennant in 1803 in the same black powder as osmium. It’s almost the densest element and resists rust and acid better than any other metal. Spark plugs and the tips of good pens use it. There’s far more of it in the Earth’s core than we can ever reach.',
  },
  platinum: {
    type: 'Transition metal', found: 'Known in South America before Columbus', melts: '1,768°C',
    text: 'Spanish gold miners in Colombia thought platinum was a nuisance. It’s rarer than gold, and is used in jewellery, catalytic converters and cancer drugs.',
    stories: [
      ['Why the Spanish didn’t want it', 'The people of what are now Ecuador and Colombia were working platinum with gold long before the Spanish came. The Spanish called it platina, little silver, and hated it, because it got in with the gold and wouldn’t melt. Forgers mixed it with gold to cheat people, so the government is said to have had it thrown into the rivers. Now it’s one of the most valuable metals there is.'],
      ['How it became a cancer drug', 'In 1965 Barnett Rosenberg, an American scientist, was testing whether electricity stopped bacteria from dividing. It did, but the cause turned out to be platinum dissolving off his wires. That became cisplatin, a cancer drug. Before it nearly everyone with spread testicular cancer died. Now more than nine in ten are cured.'],
    ],
    fits: 'Platinum is number 78, between iridium and gold, and gives its name to the group of six metals that are found together. About three quarters of it comes from South Africa. It speeds up chemical reactions without being used up, which is why it’s in catalytic converters and in cells that run on hydrogen.',
    know: ['A record goes “platinum” after it goes gold.'],
  },
  gold: {
    type: 'Transition metal', found: 'Known since ancient times', melts: '1,064°C',
    text: 'Gold is a soft, heavy yellow metal that never rusts or tarnishes. That is why gold from ancient tombs still shines, and why it has been used for coins and jewellery for thousands of years.',
    stories: [
      ['How gold is made in space', 'Gold can’t be made by an ordinary star. In August 2017 astronomers felt space shake and saw a flash as two dead stars ran into each other, 130 million light-years away. In the light were the signs of heavy metals, gold among them. Most of the gold in any wedding ring was probably made in crashes like that, before the Earth was born.'],
      ['The gold rushes', 'James Marshall, a carpenter building a sawmill in California, saw something shine in the water in January 1848. Within a few years 300,000 people had come, and most of them found very little. The ones who got rich were those who sold them things, such as Levi Strauss. The same madness hit Australia in 1851, South Africa in 1886 and the Klondike in 1896.'],
    ],
    fits: 'Gold is number 79, under copper and silver. It reacts with almost nothing, so nearly all that’s ever been mined is still about: it would fit in a cube some 22 metres each way. Alchemists spent centuries trying to turn lead into gold. It can be done now, in an atom smasher, but it costs far more than it’s worth. Its symbol, Au, is from the Latin aurum.',
    know: ['It can be beaten so thin that light shines through it. It carries electricity well, so there is a little in most phones.'],
  },
  mercury: {
    type: 'Metal, a liquid', found: 'Known since ancient times', melts: '–39°C',
    text: 'Mercury’s other name is quicksilver, and its symbol is from the Greek for “water-silver”. It was in thermometers and barometers, but it’s poisonous and is being phased out.',
    stories: [
      ['The Chinese emperor’s tomb', 'Qin Shi Huang was the first emperor of China, and is guarded by the Terracotta Army. An old history says that rivers and seas of mercury ran through his tomb, moved by machines. He had also taken mercury pills to live for ever, and they may be what killed him in 210 BC. The tomb hasn’t been opened, but the soil above it does have a lot of mercury in it.'],
      ['The poisoned town of Minamata', 'From 1932 a chemical factory in the Japanese town of Minamata let mercury run into the bay. It built up in the fish. In the 1950s cats began to stagger and fall into the sea, and then people sickened, and babies were born badly damaged. The company hid what it knew. A world treaty to stop the use of mercury, signed in 2013, is named after the town.'],
    ],
    fits: 'Mercury is number 80, below cadmium, and the only metal that’s liquid at ordinary temperatures. It’s so dense that a cannonball floats on it. It has the same name as the planet and the Roman messenger god, because it runs about so fast. Its symbol, Hg, is from the Greek for water-silver.',
    know: ['Hat makers used it and got ill, which is where “mad as a hatter” is often said to come from.'],
  },
  thallium: {
    type: 'Metal', found: '1861, by William Crookes', melts: '304°C',
    text: 'Thallium is a soft, very poisonous metal, once sold to kill rats. It’s named after the Greek for a green shoot, for the green line in its light.',
    stories: [
      ['Found by the green in its light', 'William Crookes, a London chemist, was looking at waste from an acid works in 1861 when he saw a bright green line in its light. He’d found a new element, and named it after the Greek for a green shoot. Claude-Auguste Lamy, a Frenchman, made a bigger lump at almost the same time, and there was a quarrel over who came first.'],
      ['How a detective story saved a child', 'Thallium has no taste, and its victims seem to have something else, until their hair falls out. Agatha Christie used it in The Pale Horse in 1961. In 1977 a nurse in London who was reading the book saw the same signs in a small girl whom the doctors couldn’t help. She told them, and the child was saved.'],
    ],
    fits: 'Thallium is number 81, between mercury and lead, and about as poisonous as both. The body takes it for potassium and lets it straight in. It was once sold in creams and rat poison, and is now banned nearly everywhere. A radioactive form of it is used in tiny amounts to check how well blood gets to the heart.',
  },
  lead: {
    type: 'Metal', found: 'Known since ancient times', melts: '327°C',
    text: 'Lead is a soft, heavy metal. The Romans made water pipes of it. It was added to petrol and paint until people saw how much it harmed children’s brains.',
    stories: [
      ['Lead in ancient Rome', 'The Romans ran their water through lead pipes, and the word plumber comes from plumbum, the Latin for lead. They also boiled grape juice in lead pans to make a sweet syrup for wine. The sweetness came partly from the lead. How much harm it did them is still argued over, but Roman bones do have a lot of lead in them.'],
      ['How it was taken out of petrol', 'Clair Patterson, an American scientist, was using lead to work out how old the Earth is. He got the answer in the 1950s, 4.55 billion years, which still stands. But his samples kept getting dirty, and he found that lead from petrol was everywhere, in air, snow and people. The oil companies tried to stop him. America took lead out of petrol from the 1970s, and the last country, Algeria, did in 2021.'],
    ],
    fits: 'Lead is number 82, and the heaviest element with a truly stable form. It’s where uranium and thorium end up after billions of years of decay, which is what makes it a clock. It’s under tin in the table. Bullets, church roofs and car batteries are made of it, and X-rays can’t get through it.',
  },
  bismuth: {
    type: 'Metal', found: 'Known since ancient times', melts: '272°C',
    text: 'Bismuth is heavy, but so safe that it’s used in medicine for upset stomachs, such as Pepto-Bismol. It often takes the place of lead.',
    stories: [
      ['Its rainbow crystals', 'Melt some bismuth and let it cool slowly, and it grows into square spirals like tiny staircases, shining pink, gold, green and blue. The colours come from a film of rust so thin that it plays tricks with the light. It’s safe enough to do at home on a stove, and people sell the crystals. Like water, it swells as it turns solid.'],
      ['Why it isn’t quite stable', 'Bismuth was always listed as the heaviest stable element. Then in 2003 French scientists watched a piece of it for five days and saw 128 atoms fall apart. Half of it would take about 20 billion billion years to go. For any purpose you can think of it’s stable, but lead has the title now.'],
    ],
    fits: 'Bismuth is number 83, next to lead, and people took it for a kind of lead or tin for centuries. Its neighbours are deadly, and yet it’s in medicine for upset stomachs. It takes lead’s place in shot, solder and water pipes. After it, everything in the table is radioactive.',
  },
  polonium: {
    type: 'Radioactive', found: '1898, by Marie and Pierre Curie', melts: '254°C',
    text: 'Marie and Pierre Curie found polonium in uranium ore before they found radium. A speck too small to see can kill. It was used in 2006 to murder Alexander Litvinenko, a former Russian spy, in London.',
    stories: [
      ['Named after Poland', 'Marie Curie, born Maria Skłodowska in Warsaw, was working in Paris with her husband Pierre in 1898. An ore was giving off more radiation than the uranium in it could explain. In July they found a new element in it and named it after Poland. The country wasn’t on the map then, as Russia, Prussia and Austria had divided it up.'],
      ['The murder of Alexander Litvinenko', 'Alexander Litvinenko had been a Russian agent and had fled to Britain. On 1 November 2006 he drank green tea with two Russians in a London hotel. He died three weeks later. Only on the last day did scientists find that it was polonium. It had left a trail across London, in hotels, a stadium and planes. A British inquiry said that the Russian state was behind it.'],
    ],
    fits: 'Polonium is number 84, below tellurium. It was the first of the two elements the Curies found, and radium came five months later. It gives off so much energy that half a gram heats itself to over 500°C. The Soviet Union used it in the 1970s to keep its Moon rovers warm at night.',
    know: ['There are traces of it in tobacco smoke.'],
  },
  astatine: {
    type: 'Halogen, radioactive', found: '1940, in California',
    text: 'Astatine’s name is Greek for “unstable”. There’s less than 30 grams of it in the Earth’s crust at any moment, and no one has ever seen a piece.',
    stories: [
      ['How it was first made', 'Dale Corson, Kenneth MacKenzie and Emilio Segrè made astatine in Berkeley, California, in 1940, by firing helium at bismuth. Segrè was an Italian Jew who couldn’t go home, because of Mussolini’s laws. He’d already found technetium. Several people had claimed number 85 before that, and one had even named it alabamine.'],
      ['Why nobody has seen it', 'The longest-lived kind of astatine is half gone in about eight hours. If you could gather enough of it to look at, it would give off so much heat that it would turn to vapour at once. Chemists have worked out how it behaves from a few atoms at a time, dissolved in water.'],
    ],
    fits: 'Astatine is number 85, below iodine, and the rarest natural element in the Earth’s crust. Because it’s like iodine it can be fixed to molecules that seek out tumours. It gives off particles that travel only a few cells’ width, so it could kill a cancer and spare what’s next to it.',
  },
  radon: {
    type: 'Noble gas, radioactive', found: '1899, by Ernest Rutherford and Robert Owens', melts: '–71°C',
    text: 'Radon comes from uranium in the ground, and can collect in cellars and houses, above all in Cornwall and Devon. It’s the second biggest cause of lung cancer, after smoking.',
    stories: [
      ['The man whose house was radioactive', 'Stanley Watras worked at a new nuclear power station in Pennsylvania. In December 1984 he set off the radiation alarm on his way in to work, before the station had even been started. It wasn’t the plant. His house had radon in it at about 700 times the safe level. After that Americans began to test their homes.'],
      ['Radon in British homes', 'Radon seeps up from rocks with uranium in them, such as granite, and gathers in houses. You can’t see or smell it. Cornwall and Devon have the most in Britain, and it’s thought to cause about 1,100 deaths a year in the UK, most of them of smokers. A small fan under the floor is usually enough to get rid of it.'],
    ],
    fits: 'Radon is number 86, below xenon, and the last natural noble gas. It’s one step on the long road from uranium to lead, straight after radium, which was how it was found: Ernest Rutherford and the Curies noticed that things near thorium and radium became radioactive too. Half of it is gone in under four days.',
    know: ['It’s one of the heaviest gases there is.'],
  },
  francium: {
    type: 'Alkali metal, radioactive', found: '1939, by Marguerite Perey',
    text: 'Half of any amount of francium is gone in 22 minutes. There’s less than 30 grams of it in the Earth’s crust at any moment.',
    stories: [
      ['Found by Marie Curie’s assistant', 'Marguerite Perey went to work for Marie Curie at 19, to wash the glassware, and became her personal assistant. In 1939 she was purifying actinium when she saw radiation that shouldn’t have been there. It was number 87, which people had hunted for 70 years. She named it after France. In 1962 she became the first woman elected to the French Academy of Sciences, which had turned Curie down.'],
      ['The most that has ever been collected', 'Nobody has ever had enough francium to see. In the 1990s scientists in New York made it by firing oxygen at gold, and trapped about 10,000 atoms in a web of laser beams. They photographed the glow. That tiny ball, less than a millimetre wide, is the largest amount that has ever been held in one place at once.'],
    ],
    fits: 'Francium is number 87, at the bottom of the alkali metals, under caesium. It ought to be the most violent of them all in water, but there’s never been enough to try. It was the last element to be found in nature, and all those after uranium had to be made.',
  },
  radium: {
    type: 'Alkaline earth metal, radioactive', found: '1898, by Marie and Pierre Curie', melts: 'About 700°C',
    text: 'Marie and Pierre Curie boiled down tonnes of ore to get a fraction of a gram of radium. It was sold as a health tonic before people understood the danger.',
    stories: [
      ['How the Curies got it', 'Marie and Pierre Curie knew by December 1898 that there was radium in uranium ore. To prove it they had to get some. In a leaking shed in Paris, Marie stirred boiling ore with an iron rod nearly as tall as she was. From several tonnes she got a tenth of a gram, in 1902. At night the couple would go back to look at it glowing in the dark.'],
      ['The women who painted watch dials', 'In America in the 1910s and 20s young women painted watch dials with radium so that they’d glow. They were told to lick the brush to a point, and that it was harmless. Some painted their nails with it for fun. Then their jaws crumbled and they began to die. Five of them, led by Grace Fryer, took the company to court in 1927, and changed the law for all workers.'],
    ],
    fits: 'Radium is number 88, below barium. It was one of the first treatments for cancer, and was also put in face cream, chocolate and water. Marie Curie died in 1934 of an illness that her work had probably caused. Her notebooks are still kept in lead boxes.',
  },
  actinium: {
    type: 'Actinide, radioactive', found: '1899, by André-Louis Debierne',
    text: 'Actinium was found in what the Curies had left over from their ore. It gives its name to the actinides, the bottom row of the table.',
    stories: [
      ['Found in the Curies’ leftovers', 'André-Louis Debierne was a friend of Pierre and Marie Curie. They’d taken polonium and radium out of their ore, and in 1899 he went through what remained and found a third new element. After Pierre was killed by a cart in 1906, Debierne helped Marie with her work and her children. He never made much fuss about his discovery.'],
      ['How it may treat cancer', 'Actinium glows pale blue in the dark, because it makes the air round it glow. One form, actinium-225, gives off particles that do great harm over a very short distance. Fixed to a molecule that finds cancer cells, it has cleared tumours that nothing else would touch. There’s very little of it in the world, and laboratories are racing to make more.'],
    ],
    fits: 'Actinium is number 89, and starts the actinides, the last row at the bottom of the table, just as lanthanum starts the row above it. Glenn Seaborg, an American chemist, worked out in 1944 that they belonged there. Every one of them is radioactive, and it’s the row that holds uranium and plutonium.',
  },
  thorium: {
    type: 'Actinide, radioactive', found: '1829, by Jöns Jacob Berzelius', melts: '1,750°C',
    text: 'Thorium is about three times as common as uranium, and could be used to fuel nuclear reactors. India has a lot of it.',
    stories: [
      ['Named after the god Thor', 'Hans Morten Thrane Esmark, a Norwegian clergyman, found a black mineral on an island in 1828 and sent it to be tested. Jöns Jacob Berzelius, in Stockholm, found a new element in it, and named it after Thor, the Norse god of thunder. It was only in 1898 that Gerhard Schmidt and Marie Curie found that it was radioactive.'],
      ['Gas lamps and nuclear fuel', 'A cotton cap soaked in thorium gave gas lamps a white light, and by the 1900s streets all over Europe were lit that way. Now some engineers want to use it as nuclear fuel. It’s common, and its waste is less of a problem than uranium’s. India has big plans for it, and China has built a small test reactor in the Gobi desert.'],
    ],
    fits: 'Thorium is number 90, in the actinides, next but one to uranium. The two of them are the only elements in that row that have lasted since the Earth was made. Their slow decay, over billions of years, gives about half of the heat that keeps volcanoes and earthquakes going.',
  },
  protactinium: {
    type: 'Actinide, radioactive', found: '1913, by Kasimir Fajans and Oswald Göhring', melts: '1,568°C',
    text: 'Protactinium is a rare, very poisonous metal with no uses outside the laboratory. Its name means “before actinium”.',
    stories: [
      ['Lise Meitner’s work in the war', 'Kasimir Fajans and Oswald Göhring found a form of it in 1913 that lasts only a minute or so, and called it brevium, for brief. Lise Meitner and Otto Hahn, in Berlin, were looking for a longer-lasting one. Then the First World War came. Hahn was in the army, so Meitner did nearly all the work by herself, and announced it in 1918.'],
      ['How the world’s supply was made', 'In 1961 the British atomic energy authority worked through 60 tonnes of waste and got 125 grams of protactinium out of it. It was the world’s whole supply for years, and was given out to laboratories bit by bit. It cost about half a million dollars. It has never had a use except in research.'],
    ],
    fits: 'Protactinium is number 91, between thorium and uranium. The name means before actinium, because it turns into actinium as it decays. Dmitri Mendeleev, the Russian chemist who drew up the periodic table, had left a space for it in 1871. Scientists use what’s in mud on the sea floor to work out how the ocean currents have changed.',
  },
  uranium: {
    type: 'Actinide, radioactive', found: '1789, by Martin Heinrich Klaproth', melts: '1,132°C',
    text: 'Uranium powers nuclear reactors, and was in the bomb dropped on Hiroshima. Only about 0.7% of it, uranium-235, splits easily, which is why it has to be “enriched”.',
    stories: [
      ['How radioactivity was found', 'Martin Heinrich Klaproth found uranium in Berlin in 1789 and named it after the planet Uranus, which was new too. For a century it was used to make glass and pottery yellow and green. In 1896 Henri Becquerel, in Paris, left some in a drawer on a wrapped photographic plate, and the plate fogged. It was giving off rays by itself. That was how radioactivity was found.'],
      ['The bomb dropped on Hiroshima', 'In 1938 it was found that uranium atoms can be split, and that each split can set off more. Albert Einstein signed a letter to warn President Roosevelt that Hitler might make a bomb of it. The Americans got there first. On 6 August 1945 the bomb called Little Boy destroyed the Japanese city of Hiroshima. By the end of the year about 140,000 people had died.'],
    ],
    fits: 'Uranium is number 92, and the heaviest element that there’s much of in nature. Everything after it has to be made. It’s nearly as old as the solar system, and its decay is used to date rocks. One pellet the size of a fingertip gives as much energy in a power station as a tonne of coal.',
  },
  neptunium: {
    type: 'Actinide, radioactive', found: '1940, by Edwin McMillan and Philip Abelson', melts: '639°C',
    text: 'Neptunium is the first element after uranium in the table, and the first of them to be made. It’s left over in used nuclear fuel.',
    stories: [
      ['The first element after uranium', 'For 150 years uranium was the last element in the table. In 1940 Edwin McMillan, at Berkeley in California, saw something odd when he fired neutrons at it. Emilio Segrè, a famous Italian, looked and thought that it was only a rare earth. Philip Abelson came for a few days’ holiday and helped McMillan to prove that it was number 93.'],
      ['How it gets into smoke alarms', 'Most home smoke alarms of the old kind have a speck of americium in them. As it decays it turns into neptunium. So a very small amount of one of the rarest elements is probably sitting on your ceiling. A form of it was also used to make the fuel for some spacecraft, by turning it into plutonium.'],
    ],
    fits: 'Neptunium is number 93, and was named after Neptune, the next planet after Uranus. It was the first of the elements beyond uranium. The next, plutonium, came from the decay of neptunium itself, within a year. It turned out later that uranium ore has the faintest traces of both.',
  },
  plutonium: {
    type: 'Actinide, radioactive', found: '1940, in California', melts: '639°C',
    text: 'Plutonium was named after Pluto, next after Neptune. It was in the bomb dropped on Nagasaki. A lump of it feels warm to the touch.',
    stories: [
      ['Why it was kept secret', 'Glenn Seaborg and his team in California made plutonium at the end of 1940 and proved it was new in February 1941. They saw that it would split more easily than uranium. So they told nobody until after the war, and called it by a code name, copper. Real copper had to be called “honest-to-God copper”.'],
      ['The bomb dropped on Nagasaki', 'The first atomic bomb ever set off, in the desert of New Mexico on 16 July 1945, was made of plutonium. Three weeks later, on 9 August, another one, Fat Man, was dropped on Nagasaki in Japan. About 74,000 people had died by the end of the year. Most nuclear weapons since have had plutonium in them.'],
    ],
    fits: 'Plutonium is number 94, named after Pluto, as uranium and neptunium were named after Uranus and Neptune. A different form of it, no good for bombs, gives off steady heat for decades. It has kept the Voyager spacecraft going since 1977, and runs the rovers Curiosity and Perseverance on Mars.',
    know: ['Glenn Seaborg chose the symbol Pu as a joke, for how a child would say something stinks. It powers rovers on Mars too.'],
  },
  americium: {
    type: 'Actinide, radioactive', found: '1944, in Chicago', melts: '1,176°C',
    text: 'Americium is named after the Americas, to match europium above it in the table. It was made as part of the wartime project to build the atomic bomb.',
    stories: [
      ['Announced on a children’s radio show', 'Glenn Seaborg and his team made americium in Chicago in late 1944, but it was a wartime secret. On 11 November 1945 Seaborg was a guest on an American radio show called Quiz Kids. A boy asked whether any new elements had been found. Seaborg said that there were two. The proper announcement was due five days later.'],
      ['How it works in smoke alarms', 'The old kind of smoke alarm holds less than a millionth of a gram of americium. It gives off particles that let a tiny current cross a gap. When smoke gets in the way, the current drops and the alarm goes off. A boy in Michigan, David Hahn, collected hundreds of them in 1994 to try to build a reactor in his mother’s shed. The government had to clear it up.'],
    ],
    fits: 'Americium is number 95, right below europium in the table: one is named after Europe, so the other got the Americas. It was the third new element to come out of Seaborg’s laboratory. It was so hard to separate from curium, the next one, that the team called them pandemonium and delirium.',
  },
  curium: {
    type: 'Actinide, radioactive', found: '1944, in California', melts: '1,340°C',
    text: 'Curium is a silvery metal that glows purple in the dark. It was made by firing helium atoms at plutonium.',
    stories: [
      ['Named after Marie and Pierre Curie', 'Glenn Seaborg, Ralph James and Albert Ghiorso made curium in 1944, by firing helium at plutonium in California. They finished the work in Chicago. It sits below gadolinium, which was named after a pioneer of the rare earths. So it seemed right to name this one after Marie and Pierre Curie, the pioneers of radioactivity.'],
      ['Testing rocks on Mars', 'Spirit, Opportunity and Curiosity, three rovers on Mars, each carried a little curium in an instrument at the end of an arm. It fires particles and X-rays at a rock, and what comes back shows which elements are in it. That’s how Opportunity found out that some of the rocks round it had been soaked in water.'],
    ],
    fits: 'Curium is number 96, after americium, and more radioactive: it glows in the dark, and a few grams give off as much heat as a small lamp. It’s made in tiny amounts in every nuclear reactor. Curium is also the stuff that heavier elements, such as californium and livermorium, have been made from.',
  },
  berkelium: {
    type: 'Actinide, radioactive', found: '1949, in California', melts: '986°C',
    text: 'Only about a gram of berkelium has been made since 1967. It’s used to make still heavier elements, such as tennessine.',
    stories: [
      ['How little of it there was', 'Stanley Thompson, Albert Ghiorso and Glenn Seaborg made berkelium in December 1949 in the machine at Berkeley, near San Francisco. They had to collect enough americium first, and that took years. It was nine years more before there was any berkelium that could be seen, and even that was hardly a speck.'],
      ['The delivery to Russia', 'In 2009 the laboratory at Oak Ridge in Tennessee made 22 milligrams of berkelium in a reactor, and it took them most of a year to make and clean it. Half would be gone in 330 days. It was flown to Russia, and customs sent it back twice because the papers weren’t right. When it got there it was used to make a new element, tennessine.'],
    ],
    fits: 'Berkelium is number 97, under terbium. Terbium is named after Ytterby, a village where rare earths were found, and berkelium after the city where so many new elements were made. Asked about names, The New Yorker joked that they should have saved up for universitium, ofium, californium and berkelium.',
  },
  californium: {
    type: 'Actinide, radioactive', found: '1950, in California', melts: '900°C',
    text: 'Californium gives off so many neutrons that it’s used to start up nuclear reactors and to look for gold, oil and water underground.',
    stories: [
      ['How it was first made', 'Stanley Thompson and his team at Berkeley made californium in February 1950. The first try gave them about 5,000 atoms, far too few to see. They knew exactly how it would behave from its place in the table, and so they could pick it out. They named it after the university and the state.'],
      ['What it’s used for', 'Californium is one of the few elements this heavy that earns its keep. A millionth of a gram gives off millions of neutrons a second. That’s enough to start up a nuclear reactor, to look for oil and gold down a hole, to find hidden explosives in luggage and to check the fuel rods of power stations. Only the United States and Russia make it.'],
    ],
    fits: 'Californium is number 98, below dysprosium. The name dysprosium comes from the Greek for hard to get at. The makers of californium joked that their name matched it, because a century before it had been hard to get to California. It’s the heaviest element that’s used outside the laboratory. Oganesson, the last of all, was made by firing calcium at it.',
    know: ['It’s one of the most expensive materials there is, at millions of pounds a gram.'],
  },
  einsteinium: {
    type: 'Actinide, radioactive', found: '1952, by Albert Ghiorso’s team', melts: '860°C',
    text: 'Einsteinium was found on filter papers flown through the cloud of a test in the Pacific, and kept secret for years.',
    stories: [
      ['Found after a hydrogen bomb test', 'On 1 November 1952 the United States set off the first full hydrogen bomb, Ivy Mike, and an island in the Pacific disappeared. Planes flew through the cloud with paper filters. One pilot, Jimmy Robinson, ran out of fuel and was lost. Albert Ghiorso and his team, in California, found about 200 atoms of a new element on the filters.'],
      ['Why it was kept secret', 'Nobody was allowed to say where the new element had come from. Ghiorso’s team was afraid that others would make it and get the credit. So they made a little in a reactor and published that in 1954, with a hint that there was earlier work they couldn’t talk about. The truth came out in 1955.'],
    ],
    fits: 'Einsteinium is number 99, and the heaviest element that has ever been made in amounts you can see, though it destroys itself with its own radiation. It was found together with fermium. The two were named after the great physicists Albert Einstein and Enrico Fermi. In 2021 chemists managed to study it with less than a millionth of a gram.',
  },
  fermium: {
    type: 'Actinide, radioactive', found: '1952, by Albert Ghiorso’s team',
    text: 'Fermium was found in the same bomb debris as einsteinium. It’s the heaviest element that can be made in a reactor. Those after it have to be made an atom at a time.',
    stories: [
      ['Found after a hydrogen bomb test', 'After the hydrogen bomb test of November 1952, scientists in California sifted through hundreds of kilograms of coral from the islands nearby. They found about 200 atoms of element 100. Uranium in the bomb had swallowed as many as 17 neutrons at once, and had then changed, step by step, into something far heavier.'],
      ['Who Enrico Fermi was', 'Enrico Fermi was an Italian physicist whose friends called him the Pope, because he was never wrong. On 2 December 1942 he ran the first nuclear reactor, built of graphite blocks under a stadium in Chicago. A coded phone call said that “the Italian navigator has landed in the New World”. He died in 1954, before the name fermium was made public.'],
    ],
    fits: 'Fermium is number 100, and the end of the road for reactors. Pile more neutrons on to it and it falls apart in less than a thousandth of a second. Everything beyond has to be made by firing one atom at another. It was found together with einsteinium.',
  },
  mendelevium: {
    type: 'Actinide, radioactive', found: '1955, in California',
    text: 'Mendelevium was the first element to be made one atom at a time. The first experiments made only 17 atoms.',
    stories: [
      ['How the first 17 atoms were made', 'In 1955 Albert Ghiorso’s team at Berkeley had about a billion atoms of einsteinium, too few to see. They fired helium at it and then raced across the campus in Ghiorso’s Volkswagen with the sample, because it was fading. A fire bell was wired up to ring each time an atom decayed. It rang 17 times in all, and then the fire department made them stop.'],
      ['Who Dmitri Mendeleev was', 'Dmitri Mendeleev was the youngest of a very large family in Siberia. When his father died, his mother took him more than a thousand miles to find him a school. In 1869 he was writing a textbook and set out the elements in order, with gaps for the missing ones. He was considered for the Nobel Prize in 1906 and lost by one vote.'],
    ],
    fits: 'Mendelevium is number 101, the first past 100. It seemed only fair that the man who drew up the table should be in it. It was the height of the Cold War, and naming it after a Russian pleased scientists in Moscow a great deal. It has no use, and is made only a few million atoms at a time.',
  },
  nobelium: {
    type: 'Actinide, radioactive', found: '1966, in the Soviet Union',
    text: 'Teams in Sweden, the United States and the Soviet Union all said they had made nobelium first, and argued about it for decades.',
    stories: [
      ['Three teams who said they made it', 'In 1957 a team in Stockholm said that they’d made element 102 and named it after Alfred Nobel. They were wrong. In 1958 the Americans said that they had, and in the 1960s the Soviet team at Dubna showed that both had made mistakes. In 1992 a panel decided that the Soviets had been first. By then everyone was used to the name, and it stayed.'],
      ['Who Alfred Nobel was', 'Alfred Nobel was a Swede who got rich by inventing dynamite. In 1888 his brother died, and a French newspaper is said to have mixed them up and printed “The merchant of death is dead”. He’d seen how he would be remembered. When he died in 1896 he left nearly everything to prizes for those who had done the most good.'],
    ],
    fits: 'Nobelium is number 102, the last but one of the actinides. The longest-lasting form is half gone in under an hour. The quarrel over it was the first round of what became known as the Transfermium Wars, in which Americans, Soviets and later Germans argued for 30 years over who had made what.',
  },
  lawrencium: {
    type: 'Transition metal, radioactive', found: '1961, in California',
    text: 'Lawrencium’s longest-lasting form is half gone in about 11 hours. The machine Ernest Lawrence invented, which spins atoms up to huge speeds, was used to make many of the elements round it.',
    stories: [
      ['Who Ernest Lawrence was', 'Ernest Lawrence, the grandson of Norwegians who’d settled in America, had an idea in 1929. Instead of pushing particles down a very long tube, he’d bend them with a magnet and give them a kick each time they came round. His first cyclotron fitted in his hand. He won the Nobel Prize in 1939, and died in 1958, three years before he got his element.'],
      ['How it was first made', 'Albert Ghiorso’s team at Berkeley fired boron at a few millionths of a gram of californium in 1961. The new atoms landed on a tape that was pulled past a row of detectors. Each lasted only a few seconds. The Soviet team at Dubna pointed out mistakes, and the credit is now shared between them.'],
    ],
    fits: 'Lawrencium is number 103, and completes the actinides. Chemists still argue about whether it belongs at the end of that row or under lutetium, at the start of the next one. The machine that Lawrence invented led straight to the Large Hadron Collider, and hospitals use small ones to make medicines for scans.',
  },
  rutherfordium: {
    type: 'Transition metal, radioactive', found: '1960s, in the Soviet Union and California',
    text: 'Only a few thousand atoms of rutherfordium have ever been made. Soviet scientists wanted to call it kurchatovium, after the man behind their atomic bomb.',
    stories: [
      ['Why it had two names', 'In 1964 the Soviet laboratory at Dubna said that it had made element 104, and named it kurchatovium. The Berkeley team in California couldn’t repeat the work. They made it their own way in 1969 and named it after Ernest Rutherford. For nearly 30 years, tables printed in the East and in the West had different names in the same box.'],
      ['Who Ernest Rutherford was', 'Ernest Rutherford grew up on a farm in New Zealand. He’s said to have been digging potatoes when he heard that he’d won a place at Cambridge: “That’s the last potato I’ll dig.” In Manchester in 1911 he showed that an atom has a tiny, heavy centre, the nucleus. He’s buried in Westminster Abbey near Isaac Newton.'],
    ],
    fits: 'Rutherfordium is number 104, under hafnium. It’s the first of the superheavy elements, the ones past the actinides, and they last from hours down to thousandths of a second. The world body for chemistry settled its name in 1997, along with those of the next five.',
  },
  dubnium: {
    type: 'Transition metal, radioactive', found: 'About 1970, in the Soviet Union and California',
    text: 'Dubna, the town dubnium is named after, is north of Moscow. The Americans had wanted to call it hahnium, and the row over names was only settled in 1997.',
    stories: [
      ['How its name was settled', 'The Americans wanted to call element 105 hahnium, after Otto Hahn, the German who found that uranium could be split. The Soviets wanted nielsbohrium, after Niels Bohr. Many Americans used hahnium for 25 years. In 1997 it was settled as dubnium, after the Russian town, in thanks for all that had been done there.'],
      ['The town of Dubna', 'Dubna is on the Volga, about 75 miles north of Moscow. It was built in secret after the war, partly by prisoners, round a giant atom smasher. In 1956 it became a joint institute for the communist countries, to match the one that western Europe had started near Geneva. More of the last few elements were made there than anywhere else.'],
    ],
    fits: 'Dubnium is number 105, below tantalum. In 2003 the longest-lasting form of it was seen, as a leftover from the first atoms of moscovium. It lasts for more than a day, which is very long for something so heavy, and gives hope that still heavier elements might last longer still.',
  },
  seaborgium: {
    type: 'Transition metal, radioactive', found: '1974, in California',
    text: 'Glenn Seaborg, whom seaborgium is named after, helped to find ten elements, plutonium among them. He called having one named after him the greatest honour he ever had.',
    stories: [
      ['Named after someone still alive', 'Albert Ghiorso’s team, in California, made element 106 in 1974 and in 1994 named it after their old leader, Glenn Seaborg. He was 82. Some officials said that you couldn’t name an element after a living person. The Americans wouldn’t give way, and the name was agreed in 1997. Seaborg died in 1999.'],
      ['Who Glenn Seaborg was', 'Glenn Seaborg was the son of a Swedish machinist in Michigan. He helped to find plutonium when he was 28, and nine more elements after it. In 1944 he moved a whole row of the table, the actinides, to the bottom, though friends warned that it would ruin him. He advised ten presidents, from Truman to Clinton, and argued for banning bomb tests.'],
    ],
    fits: 'Seaborgium is number 106, under tungsten. With a few atoms made at a time, chemists have shown that it behaves as tungsten does, so the pattern of the table still holds this far down. It was the last new element that Berkeley made and could fully claim, and the lead then passed to Germany.',
  },
  bohrium: {
    type: 'Transition metal, radioactive', found: '1981, in Darmstadt, Germany',
    text: 'Niels Bohr, whom bohrium is named after, worked out how electrons are arranged round an atom, which explains why the periodic table has the shape it does.',
    stories: [
      ['How it was made in Germany', 'A new laboratory at Darmstadt, in Germany, had a cleverer way of making heavy atoms. Peter Armbruster and Gottfried Münzenberg hit a heavy target quite gently, so that the new atom didn’t break up at once. In 1981 they made element 107, one atom at a time, and it lasted for about a tenth of a second.'],
      ['Who Niels Bohr was', 'Niels Bohr was a Danish physicist who worked out in 1913 how electrons go round an atom at fixed levels. His mother was Jewish. In 1943 he heard that he was about to be arrested, crossed to Sweden in a fishing boat, and was flown to Britain in the bomb bay of a Mosquito. He passed out on the way for lack of oxygen, and lived.'],
    ],
    fits: 'Bohrium is number 107, below rhenium. The Germans had wanted nielsbohrium, with the first name in it, but no other element has one, so it was cut down. In 2000 chemists managed to test it with just six atoms, and found that it does act like rhenium.',
  },
  hassium: {
    type: 'Transition metal, radioactive', found: '1984, in Darmstadt, Germany',
    text: 'Hassium was made by firing iron at lead. Chemists have shown that it behaves like osmium, the element above it, with only a handful of atoms.',
    stories: [
      ['How it was first made', 'The team at Darmstadt, in Germany, led by Peter Armbruster and Gottfried Münzenberg, fired iron at lead in 1984 and got three atoms of element 108. They named it after Hesse, the state that the city is in, Hassia in Latin. A Soviet group at Dubna had said that they’d made it first, but had less proof.'],
      ['How seven atoms were tested', 'In 2001 scientists wanted to know how hassium behaves. They made it, let it meet oxygen, and sent it down a tube that got colder and colder. The metal above it, osmium, makes a gas with oxygen that sticks at about –80°C. The hassium one did much the same, a little sooner. They had seven atoms to go on.'],
    ],
    fits: 'Hassium is number 108, under osmium, the densest element. If you could make a lump of it it might be denser still. One form of it lasts for about ten seconds or more, which is long for its place in the table and fits an idea that certain numbers of protons and neutrons are steadier than others.',
    know: ['It is expected to be one of the densest elements of all, if anyone could make enough to weigh.'],
  },
  meitnerium: {
    type: 'Radioactive', found: '1982, in Darmstadt, Germany',
    text: 'Lise Meitner, whom meitnerium is named after, fled from the Nazis in 1938, and worked out that winter how a uranium atom could split. Her partner Otto Hahn won the Nobel Prize for it. She didn’t.',
    stories: [
      ['How Lise Meitner explained the split atom', 'Lise Meitner was an Austrian physicist, born Jewish, who’d worked in Berlin for 30 years. In July 1938 she slipped over the Dutch border with ten marks in her purse. That Christmas in Sweden her old partner Otto Hahn wrote to say that he’d found barium in uranium, and couldn’t see why. She and her nephew Otto Frisch sat on a log and worked out that the atom had split.'],
      ['Why she’s remembered', 'Otto Hahn alone got the Nobel Prize for splitting the atom. Meitner was put forward for a Nobel nearly 50 times and never won. She was asked to join the American bomb project and said: “I will have nothing to do with a bomb.” Her gravestone in Hampshire says that she was a physicist who never lost her humanity.'],
    ],
    fits: 'Meitnerium is number 109, below iridium, and was made in Darmstadt in 1982. It took a week of firing iron at bismuth to get one atom, which lasted for a few thousandths of a second. It’s the only element named after a real woman alone. Curium is shared between Marie Curie and her husband.',
  },
  darmstadtium: {
    type: 'Radioactive', found: '1994, in Darmstadt, Germany',
    text: 'The laboratory at Darmstadt, where darmstadtium was found, has made six elements. It’s below platinum in the table, and probably a metal like it, but it doesn’t last long enough for anyone to know.',
    stories: [
      ['How it was first made', 'After three new elements in four years, the laboratory at Darmstadt had none for a decade. It was rebuilt to give a stronger beam. On 9 November 1994, with nickel fired at lead, Sigurd Hofmann and his team saw one atom of element 110. They’d made 111 within a month, and 112 a little over a year later.'],
      ['Why it’s named after Darmstadt', 'The team could have called it after a scientist. They picked their city instead. It has been a place for science since long before: the drug company Merck started there in a chemist’s shop in 1668. Darmstadt is now one of the very few cities with an element, like Dubna, Berkeley, Paris, Copenhagen and Stockholm.'],
    ],
    fits: 'Darmstadtium is number 110, below platinum. Most kinds of it are gone in a tiny part of a second. The best lasts about 10 or 15 seconds. By now all six elements from 107 to 112 had come from this one laboratory, which was having the same run that Berkeley had enjoyed in the 1940s and 50s.',
    know: ['One joke suggestion for its name was policium, because 110 is the German police’s emergency number.'],
  },
  roentgenium: {
    type: 'Radioactive', found: '1994, in Darmstadt, Germany',
    text: 'Roentgenium is below gold in the table, but nobody has been able to test whether it’s like it. Only a few atoms were made at first.',
    stories: [
      ['How it was first made', 'Sigurd Hofmann’s team in Darmstadt fired nickel at bismuth for 17 days in December 1994 and saw three atoms of element 111. They saw three more in 2002, and only then was the world body for chemistry sure. In 2004 it was named after Wilhelm Conrad Röntgen, the German who found X-rays.'],
      ['How Wilhelm Röntgen found X-rays', 'On the evening of 8 November 1895 Wilhelm Röntgen was in his laboratory in Würzburg when a screen began to glow across the dark room. He ate and slept there for weeks. He had found X-rays. He took a picture of his wife Anna’s hand, bones, ring and all. Within a year doctors were using X-rays everywhere. He gave his prize money to the university, and took out no patent.'],
    ],
    fits: 'Roentgenium is number 111, under copper, silver and gold. Sums say that it would be a silvery metal, not a yellow one, and even less keen to react than gold. A longer-lasting form, half gone in a minute or two, has turned up in the decay of the heavier elements made in Russia.',
  },
  copernicium: {
    type: 'Radioactive', found: '1996, in Darmstadt, Germany',
    text: 'Copernicium is below mercury in the table, and seems to be even easier to turn into a gas. It was made by firing zinc at lead.',
    stories: [
      ['How it was first made', 'On 9 February 1996, after about a week of firing zinc at lead, the team in Darmstadt saw a single atom of element 112. It lived for less than a thousandth of a second. A second one was seen in 2000. It took until 2009 for the claim to be accepted, after a Japanese team had made some too.'],
      ['Who Nicolaus Copernicus was', 'Nicolaus Copernicus was a Polish church official who worked out that the Earth goes round the Sun, and not the other way about. He held back his book until 1543, the year he died. The team said that his picture, small things going round a big one, was also how people came to picture the atom.'],
    ],
    fits: 'Copernicium is number 112, below zinc, cadmium and mercury, and ends the transition metals. Its first symbol was going to be Cp, but lutetium had once had that, so it’s Cn. Tests on a couple of atoms suggest that it might be a liquid that boils very easily, or even a gas.',
    know: ['Its name was announced on Copernicus’s birthday, 19 February, in 2010.'],
  },
  nihonium: {
    type: 'Radioactive', found: '2004, in Japan',
    text: 'Nihonium is the first element to be found in Asia. It took a Japanese team nine years to see it three times.',
    stories: [
      ['Nine years for three atoms', 'Kosuke Morita’s team near Tokyo fired zinc at bismuth, day and night for months at a time. They got one atom of element 113 in July 2004, another in 2005, and then nothing for seven years. Morita used to leave 113 yen at shrines for luck. The third came in August 2012, and gave them the proof they needed.'],
      ['Why Japan chose the name', 'Russians and Americans had claimed element 113 too, but in 2015 the credit went to Japan. Morita said that he hoped the name would help people to trust in science again after the disaster at the Fukushima nuclear plant in 2011. It also made up for nipponium, which a Japanese chemist had thought that he’d found in 1908.'],
    ],
    fits: 'Nihonium is number 113, below thallium, and the only element found in Asia. Nihon is what the Japanese call Japan. It was the last to be made with the gentle method that the Germans had used. The Russians at Dubna had moved on to another one, firing calcium at heavier targets, and all the rest came from that.',
  },
  flerovium: {
    type: 'Radioactive', found: '1999, in Dubna, Russia',
    text: 'Flerovium is named after the laboratory started by Georgy Flyorov. He had written to Stalin in 1942 to say that other countries must be working on an atomic bomb.',
    stories: [
      ['Georgy Flyorov’s letter to Stalin', 'Georgy Flyorov was a young physicist in the Soviet air force. In early 1942 he went to a library to see who had replied to his work on splitting uranium, and saw that the Americans and the British had stopped publishing on it at all. He guessed why. In April he wrote to Stalin to say that they must be building a bomb, and that the Soviet Union should too.'],
      ['Why it lasts longer than its neighbours', 'Theory said that round about element 114 there might be an “island of stability”, where very heavy atoms last longer. In 1998 and 1999 Yuri Oganessian’s team at Dubna fired calcium at plutonium for 40 days and got one atom. It lasted for about 30 seconds, which was thousands of times longer than its neighbours. They haven’t been able to repeat that one, but others last a second or two.'],
    ],
    fits: 'Flerovium is number 114, below lead. The Livermore laboratory in California supplied the plutonium and shared the work, only ten years after the end of the Cold War. It’s named after the laboratory at Dubna, which is named after Flyorov. Tests hint that it isn’t much like lead, and may be close to being a gas.',
  },
  moscovium: {
    type: 'Radioactive', found: '2003, in Dubna, Russia',
    text: 'Moscovium was made by firing calcium at americium, by a team of Russians and Americans. It’s half gone in less than a second.',
    stories: [
      ['How it was first made', 'In the summer of 2003 Yuri Oganessian’s team at Dubna fired calcium at americium for about a month. The target came from the Livermore laboratory in California. They saw four atoms of element 115, and each one turned into nihonium in about a tenth of a second. It took until 2015 for the claim to be accepted.'],
      ['Element 115 and the flying saucer story', 'In 1989 a man called Bob Lazar said on television in Las Vegas that he had worked on flying saucers near Area 51, and that they ran on element 115. No one had made it then. When someone did, it turned out to vanish in under a second and had no strange powers. Fans of the story say that there must be another kind.'],
    ],
    fits: 'Moscovium is number 115, below bismuth. It’s named after the region round Moscow, where Dubna is. The names of 113, 115, 117 and 118 were all announced together in June 2016, and they finished off the seventh row of the table, the last that’s been filled.',
  },
  livermorium: {
    type: 'Radioactive', found: '2000, in Dubna, Russia',
    text: 'American scientists from the Livermore laboratory worked with the Russian team to make livermorium. It’s below polonium in the table.',
    stories: [
      ['The claim that was made up', 'In 1999 the laboratory at Berkeley in California said that it had made elements 116 and 118. Nobody could repeat it. In 2002 an inquiry found that one of the team, Victor Ninov, had made up the results, and he was dismissed. He denied it. The real element 116 had by then been made at Dubna in Russia, in July 2000.'],
      ['How rivals became partners', 'The Lawrence Livermore laboratory, near San Francisco, was set up in 1952 to design hydrogen bombs. Dubna was on the other side of the Cold War. From 1989 the two worked together: the Americans sent rare targets such as curium, and the Russians had the beam. Between them they made elements 114 to 118.'],
    ],
    fits: 'Livermorium is number 116, below polonium. The town of Livermore is named after Robert Livermore, an English sailor who became a rancher in California when it was still Mexican. The longest-lasting form is gone in less than a tenth of a second, and turns into flerovium.',
  },
  tennessine: {
    type: 'Radioactive', found: '2009, in Dubna, Russia',
    text: 'Tennessine took 22 milligrams of berkelium, which was made in Tennessee and had to be flown to Russia before it decayed. The first six atoms were seen in 2010.',
    stories: [
      ['The rush to make it', 'To make element 117 you need berkelium, and half of any berkelium is gone in 330 days. It was made at Oak Ridge in Tennessee in 2009, and crossed the Atlantic five times because of mistakes in the paperwork. The team at Dubna, in Russia, then fired calcium at it for 150 days, and saw six atoms.'],
      ['Why it’s named after Tennessee', 'Tennessee’s part in the story goes back to the war. Oak Ridge was a secret town built in 1942 to make uranium for the bomb, and by 1945 it had 75,000 people in it and wasn’t on any map. The laboratory there made the berkelium with Vanderbilt University and the University of Tennessee, so the state got the name.'],
    ],
    fits: 'Tennessine is number 117, and the newest element of all: it was made last, although 118 has a higher number. It’s under astatine, among the halogens, which is why its name ends in -ine like chlorine and iodine. It’s thought to be more like a metal than like them.',
  },
  oganesson: {
    type: 'Radioactive', found: '2002, in Dubna, Russia',
    text: 'Only about five atoms of oganesson have ever been seen, and they last less than a thousandth of a second. It’s in the noble gases’ column, but is probably a solid.',
    stories: [
      ['How it was first made', 'Yuri Oganessian’s team at Dubna, in Russia, fired calcium at californium in 2002 and saw what looked like one atom of element 118. They saw a few more in 2005. Each was gone in less than a thousandth of a second. It has 118 protons and is the heaviest atom that anyone has ever made.'],
      ['Who Yuri Oganessian is', 'Yuri Oganessian was born in 1933 in Russia, to an Armenian family, and wanted to be an architect. He worked out both of the ways that all the newest elements were made. When 118 was named after him in 2016 he was only the second person to have that honour while still alive, after Glenn Seaborg. Armenia put him on a stamp.'],
    ],
    fits: 'Oganesson is number 118, below radon in the column of noble gases, and the last box in the table for now. Sums say that it may be a solid, and could even react with things. Teams in Japan, Russia and California are trying for 119 and 120, which would start an eighth row.',
  },
};
