// What to say about each ocean and sea in the World Geography quizzes (quizzes/map/topics/seas.js), by its code.
//
//   text      a short summary, in our own words
//   area      in square kilometres
//   deepest   its deepest point
//   shores    the lands round it
//   stories   [title, text], each about the place itself: name people and places afresh, and say who they are
//   fits      where it is among its neighbours, and what it has meant to the people round it
//   know      a fact or two that the stories leave out (optional)
//   remember  a way to remember it, if there’s a good one
//
// After a change: npm run check-learn

export const SEAS = {
  pacific: {
    text: 'The Pacific Ocean is the largest and deepest ocean. It covers about a third of the Earth, more than all the land put together.',
    stories: [
      ['The star paths', 'People from the islands of South-east Asia spread over the Pacific in canoes with two hulls, and by about 1250 they’d found nearly every island in it. They had no compass. They knew which stars rise where, and could feel in the swell that there was land behind the horizon. In 1976 Mau Piailug, one of the last who knew how, took the canoe Hōkūleʻa from Hawaii to Tahiti, 2,500 miles, without a map.'],
      ['The bottom of the world', 'In January 1960 Jacques Piccard, a Swiss, and Don Walsh, an American, went down in a steel ball to the deepest place in the sea, the Challenger Deep in the Mariana Trench. It took nearly five hours. On the way a window cracked with a bang. They had 20 minutes on the bottom, almost seven miles down. The film director James Cameron was the next to go, alone, in 2012.'],
    ],
    fits: 'The Pacific goes from the Arctic to the Southern Ocean, and from Asia to America. Ferdinand Magellan’s men, the first Europeans over it, took over three months in 1520 and 1521 and ate rats and leather. In the Second World War Japan and America fought for its islands one at a time. In some years its warm water moves east, and that’s El Niño, which changes the weather all over the world. The Atlantic is about half as big.',
    area: 165250000, deepest: '10,935 metres, in the Mariana Trench', shores: 'Asia, Oceania and the Americas',
    know: ['Magellan named it for being calm: pacific means peaceful.', 'Most of the world’s earthquakes and volcanoes are round its edge, in the Ring of Fire.'],
  },
  atlantic: {
    text: 'The Atlantic Ocean is the second largest ocean. It’s getting wider by an inch or so a year, as the Americas drift away from Europe and Africa.',
    stories: [
      ['Over the ocean', 'Norse people went over the Atlantic from Greenland in about 1000, and Christopher Columbus in 1492. After him over 12 million Africans were taken across in chains, and nearly two million of them died on the way. In the hundred years after 1820 more than 30 million Europeans went of their own will. On 15 April 1912 the Titanic, the biggest ship there was, sank on her first trip, and about 1,500 people died.'],
      ['The cable', 'In August 1858 Queen Victoria sent a message to the president of the United States on a wire along the bottom of the Atlantic. It was 98 words long and took 16 hours, and three weeks later the wire died. In 1866 the Great Eastern, a ship so big that nobody else had a use for her, laid one that worked. Nearly all of the internet still goes on cables down there.'],
    ],
    fits: 'The Atlantic opened up when America came away from Africa and Europe, from about 180 million years ago, and the coasts still fit like a jigsaw. The Gulf Stream carries warm water over it, and that’s why there are palm trees in Cornwall. In the Second World War German submarines nearly starved Britain by sinking the ships that crossed it. The Caribbean, the Mediterranean, the North Sea and the Baltic are all joined on to it.',
    area: 85133000, deepest: '8,376 metres, in the Puerto Rico Trench', shores: 'The Americas, Europe and Africa',
  },
  indian: {
    text: 'The Indian Ocean is the third largest ocean, and the warmest.',
    stories: [
      ['The treasure ships', 'Between 1405 and 1433 Zheng He, a Chinese admiral who was a Muslim and a eunuch, took seven fleets over the Indian Ocean, with up to 300 ships and 27,000 men. They went as far as Africa and brought home a giraffe. Then a new emperor had it all stopped, and the records were burned. In 1498 Vasco da Gama came the other way round Africa with four small Portuguese ships.'],
      ['The fish that time forgot', 'On 22 December 1938 Marjorie Courtenay-Latimer, who ran a little museum in South Africa, found a big blue fish on the quay with fins like legs. She took it home in a taxi and drew it. It was a coelacanth, thought to have died out with the dinosaurs. The scientist J. L. B. Smith spent 14 years looking for a second one, and got it from the Comoros in 1952.'],
    ],
    fits: 'The Indian Ocean has land on three sides and none to the south until Antarctica. Traders crossed it with the monsoon in both directions 2,000 years ago, and so there are Arab words in Swahili and Hindu temples in Bali. Pepper, tea, and now most of Asia’s oil have gone over it. The Arabian Sea and the Bay of Bengal are the two halves of its north, with India between them. The Pacific starts at Indonesia.',
    area: 70560000, deepest: '7,290 metres, in the Sunda Trench', shores: 'Africa, Asia and Australia',
    know: ['The tsunami of December 2004 crossed it in a few hours.'],
  },
  arctic: {
    text: 'The Arctic Ocean is the smallest and shallowest ocean, round the North Pole. Much of it is covered by sea ice, which is shrinking.',
    stories: [
      ['Frozen in on purpose', 'Fridtjof Nansen, a Norwegian, thought that the ice of the Arctic moved. In 1893 he let his round-bottomed ship, the Fram, be frozen into it off Siberia, and three years later she came out near Spitsbergen. He’d been right. He and Hjalmar Johansen had meanwhile set off for the Pole on skis, missed it, and spent a winter in a hole eating bears. He later won the Nobel Peace Prize for helping refugees.'],
      ['The lost ships', 'In 1845 Sir John Franklin took the Erebus and the Terror to find the North-West Passage, with 129 men, 1,000 books and a hand organ. None came back. The Inuit said that they’d seen them starving, and had eaten each other. London was shocked, and didn’t believe it. The ships were found in 2014 and 2016, just where the Inuit had said, with plates still on the shelves.'],
    ],
    fits: 'The Arctic Ocean is an ocean with land round it, while the Antarctic is land with ocean round it. Polar bears live on the ice in the north, and penguins in the south. Russia has most of its coast, and in 2007 stuck a flag on the sea bed at the Pole. As the ice melts, ships can go over the top of Asia in summer, and countries argue about the oil. The Beaufort Sea is one of its edges.',
    area: 14060000, deepest: '5,550 metres, in the Molloy Deep', shores: 'Russia, Norway, Greenland, Canada and Alaska',
    know: ['The submarine Nautilus sailed under the ice to the North Pole in 1958.', 'Its name is from the Greek for bear, after the constellation of the Great Bear.'],
    remember: 'Bears in the Arctic, no bears in the Antarctic: that’s what the names mean.',
  },
  southern: {
    text: 'The Southern Ocean goes all the way round Antarctica, and is usually counted as everything south of 60° south.',
    stories: [
      ['Shackleton’s boat', 'In 1915 the ice crushed Ernest Shackleton’s ship, the Endurance. His 28 men camped on the floes for months, and rowed to Elephant Island. Then he and five others went for help in a lifeboat 22 feet long, over 800 miles of the worst sea in the world, with the sun showing four times. He got every one of them out alive. In 2022 the ship was found, 3,000 metres down, with her name still on the stern.'],
      ['Krill', 'Krill are pink things like shrimps, no longer than your finger, and there may be 500 million million of them in the Southern Ocean. Everything eats them: penguins, seals and fish. A blue whale, the biggest animal there’s ever been, takes four tonnes a day. In the 1900s whalers killed over a million whales down here, 99 of every 100 blue ones. They’re slowly coming back.'],
    ],
    fits: 'The Southern Ocean goes all the way round Antarctica with no land to stop the wind, and keeps the warm water away, so the ice stays. James Cook sailed round it in the 1770s without ever seeing land. The Atlantic, the Pacific and the Indian Ocean all run into it, and mapmakers have fought about whether it’s an ocean of its own. The makers of National Geographic’s maps agreed in 2021.',
    area: 21960000, deepest: '7,432 metres, in the South Sandwich Trench', shores: 'Antarctica',
    know: ['Its current is the strongest in the world, and the only one that goes all the way round the globe.', 'Sailors call its latitudes the roaring forties, furious fifties and screaming sixties.'],
  },
  mediterranean: {
    text: 'The Mediterranean Sea is an almost closed sea between three continents. At its western end, the Strait of Gibraltar is only about 9 miles wide.',
    stories: [
      ['The bull and the volcano', 'More than 3,500 years ago the Minoans of Crete had ships, running water and paintings of people jumping over bulls. In about 1600 BC the island of Thera, now Santorini, blew up. The waves and ash may be behind the story of Atlantis. After the Minoans came Phoenicians, Greeks and Carthaginians in their turn, and then Rome, the only power that has ever ruled the whole shore.'],
      ['The boats', 'In the 1500s pirates from North Africa took people from villages on every coast, some even from Cornwall and Iceland. The writer of Don Quixote, Cervantes, was their slave for five years. Now the boats go the other way. Since 2014 over 30,000 people have drowned trying to get from Africa to Europe. In September 2015 a photo of one of them, Alan Kurdi, a boy of two, went round the world.'],
    ],
    fits: 'The Mediterranean means the sea in the middle of the land, and it has 21 countries round it. Three religions began near its eastern end. It has almost no tides, since so little water can get in at Gibraltar, and it’s saltier than the ocean. When the Portuguese found the way round Africa it became a backwater, and then in 1869 the Suez Canal opened. The Black Sea and the Red Sea lie on the other sides of it.',
    area: 2500000, deepest: '5,109 metres, in the Calypso Deep', shores: 'Europe, Africa and Asia',
    know: ['About six million years ago it dried up almost completely, until the Atlantic broke back in.', 'The Romans called it Mare Nostrum, our sea.'],
    remember: 'Its name means in the middle of the land.',
  },
  black: {
    text: 'The Black Sea is a deep inland sea between Europe and Asia, joined to the Mediterranean by the narrow strait at Istanbul.',
    stories: [
      ['The golden fleece', 'Jason and the Argonauts sailed over the Black Sea to Colchis, now in Georgia, in Greek myth, to fetch the fleece of a golden ram. There may be something in it, as people there laid sheepskins in the rivers to catch gold dust. In 2018 a camera two kilometres down found a Greek ship of about 400 BC with her mast up and the benches in place, just like one on a vase in the British Museum.'],
      ['Potemkin', 'In June 1905 sailors on the Russian battleship Potemkin were given meat with maggots in it. One was shot, and they threw their officers into the sea and sailed to Odesa with a red flag. The film that Sergei Eisenstein made of it in 1925, with a pram bouncing down the great steps, is one of the most famous ever. In April 2022 Ukraine sank the Moskva, the flagship of Russia’s fleet here.'],
    ],
    fits: 'The Black Sea has Turkey, Bulgaria, Romania, Ukraine, Russia and Georgia round it, and the only way out is past Istanbul. So whoever holds that city can shut Russia in, and wars have been fought over it. The Danube, the Dnieper and the Don all end here. Greek towns on its shore fed Athens with grain. Some think that the sea broke in about 7,600 years ago and that this was Noah’s flood.',
    area: 436400, deepest: '2,212 metres', shores: 'Bulgaria, Romania, Ukraine, Russia, Georgia and Türkiye',
    know: ['Below about 200 metres there’s no oxygen in it, so ancient wooden ships lie almost perfectly preserved.'],
  },
  red: {
    text: 'The Red Sea is a long, narrow sea between Africa and Arabia, and one of the warmest and saltiest. The Suez Canal joins it to the Mediterranean.',
    stories: [
      ['Out of Egypt', 'In the Bible Moses holds out his hand, and the sea opens to let the Israelites out of Egypt, and then closes on Pharaoh’s chariots. The Hebrew may mean Sea of Reeds, a marsh further north. About 1470 BC Queen Hatshepsut of Egypt sent ships down the real one to the land of Punt, and had pictures of them carved on her temple. They came back with incense trees with their roots in baskets.'],
    ],
    fits: 'The Red Sea is where Arabia is coming away from Africa, and it may be named after an algae that turns it that colour. Since the Suez Canal was opened in 1869 it’s been the short way from Europe to Asia. The Houthis of Yemen began to fire at ships in it in 2023, and most went round Africa again. Jacques Cousteau filmed under it and lived on its bed for a month. The Arabian Sea is at the other end.',
    area: 438000, deepest: '3,040 metres', shores: 'Egypt, Sudan, Eritrea, Saudi Arabia and Yemen',
    know: ['It’s slowly getting wider, and may one day be an ocean.', 'Its coral stands heat better than most.'],
  },
  'persian-gulf': {
    text: 'The Persian Gulf is a shallow sea between Iran and Arabia. Much of the world’s oil leaves through its narrow mouth, the Strait of Hormuz.',
    stories: [
      ['The pearl divers', 'Until the 1930s men went down for pearls from Bahrain, Kuwait and Dubai every summer. They’d a clip on their nose, a stone on one foot, and a rope to be pulled up by. They did it up to 50 or more times a day, and many went deaf or blind. They were always in debt to the captain. Then Kokichi Mikimoto in Japan learned to make oysters grow pearls, and in a few years it was over. Oil came just in time.'],
    ],
    fits: 'The Persian Gulf was a river valley until the sea came in at the end of the ice age. The world’s first cities, in Iraq, traded down it to India 4,500 years ago. A fifth of the world’s oil has gone out through the Strait of Hormuz, 21 miles wide, and that’s why navies watch it so closely. In 1991 Iraq’s army let oil run into it, in the largest spill ever. It opens on the Arabian Sea.',
    area: 251000, deepest: '90 metres', shores: 'Iran, Iraq, Kuwait, Saudi Arabia, Bahrain, Qatar, the United Arab Emirates and Oman',
    know: ['Arab countries call it the Arabian Gulf.'],
  },
  arabian: {
    text: 'The Arabian Sea is the north-west part of the Indian Ocean, between India and Arabia.',
    stories: [
      ['Sindbad', 'Sindbad the Sailor, from Baghdad, goes to sea seven times in the Thousand and One Nights, and is wrecked each time. He lands on an island that’s really a whale, and a giant bird carries him to a valley of diamonds. The stories come from what real Arab and Persian sailors said in port. In 1980 Tim Severin had a ship built in Oman, sewn together with coconut rope and no nails, and sailed her to China.'],
    ],
    fits: 'The Arabian Sea is between India and Arabia, and the monsoon blows over it one way in summer and the other in winter. A Greek called Hippalus got the credit for noticing, though Indians and Arabs had known. Roman gold went out to India for pepper. Somali pirates took over 40 ships in 2010. The Persian Gulf and the Red Sea both open into it, and the Bay of Bengal is on the other side of India.',
    area: 3862000, deepest: '5,395 metres', shores: 'India, Pakistan, Iran, Oman, Yemen and Somalia',
    remember: 'It’s on the west of India. The Bay of Bengal is on the east.',
  },
  bengal: {
    text: 'The Bay of Bengal is the largest bay in the world, on the eastern side of India. The Ganges and many other great rivers empty into it.',
    stories: [
      ['The deadliest storm', 'On the night of 12 November 1970 a cyclone came up the Bay of Bengal at high tide, and at least 300,000 people were drowned in what was then East Pakistan. The government in West Pakistan did little to help. Months later the East rose, and became Bangladesh. George Harrison put on a concert for it. The country now has thousands of shelters and volunteers with megaphones, and storms like it kill very few.'],
    ],
    fits: 'The Bay of Bengal gets the mud of the Ganges and Brahmaputra, and it lies on the bottom ten miles thick. Tamil kings sent fleets over it to Sumatra in 1025, and Buddhism went by it to Burma and Java. On the Andaman Islands in the middle the people of North Sentinel shoot arrows at anyone who lands. The Rohingya, Muslims from Myanmar, set out on it in small boats. The Arabian Sea is India’s other coast.',
    area: 2600000, deepest: '4,694 metres', shores: 'India, Bangladesh, Myanmar and Sri Lanka',
    remember: 'It’s on the east of India. The Arabian Sea is on the west.',
  },
  'south-china': {
    text: 'The South China Sea is one of the busiest seas in the world: about a third of all shipping goes through it.',
    stories: [
      ['The pirate queen', 'In 1807 Zheng Yi Sao, who’d worked in a floating brothel in Canton, took over her dead husband’s pirates. She had more than 400 junks, and perhaps 70,000 men, with strict rules: anyone who harmed a woman prisoner lost his head. The emperor, the Portuguese and the British couldn’t beat her. In 1810 she went to the governor’s house without any weapons and made a deal, kept her money and opened a gambling house.'],
    ],
    fits: 'The South China Sea goes from Taiwan to Singapore, and China says that nearly all of it is its own, inside a line of nine dashes on its maps. Vietnam, the Philippines, Malaysia and Brunei don’t agree. A court said in 2016 that China had no right to it. China has made islands out of reefs there, with runways. Ships loaded with Chinese pots sank in it for 1,000 years. The Philippine Sea is to the east.',
    area: 3500000, deepest: '5,559 metres', shores: 'China, Taiwan, Vietnam, Malaysia, Brunei and the Philippines',
  },
  philippine: {
    text: 'The Philippine Sea is the largest sea in the world, east of the Philippines. The Pacific’s deepest trenches are at its edge.',
    stories: [
      ['The Great Turkey Shoot', 'On 19 June 1944 Japan sent nearly all its carrier planes at an American fleet in the Philippine Sea. Its good pilots were dead by then, and the new ones had had a few weeks of lessons. Over 300 were shot down in a day. An American said that it was like an old-time turkey shoot. The last American planes came back in the dark with no fuel, and Admiral Mitscher had every ship put its lights on.'],
    ],
    fits: 'The Philippine Sea is a piece of the Pacific, between the Philippines, Japan and the Mariana Islands, and has the deepest trenches in the world round it. Eels from the rivers of Japan and China swim all the way there to breed, and nobody found out where until 2009. Most of the typhoons that hit Asia are born over it. The South China Sea is on the other side of the islands.',
    area: 5695000, deepest: '10,540 metres, in the Philippine Trench', shores: 'Philippines, Taiwan, Japan, Palau and the Northern Marianas',
    remember: 'It’s on the ocean side of the Philippines. The South China Sea is on the other.',
  },
  japan: {
    text: 'The Sea of Japan is a sea almost closed in by Japan, Korea and Russia, with hardly any tide.',
    stories: [
      ['The divine wind', 'In 1274 and 1281 Kublai Khan, the Mongol emperor of China, sent huge fleets over the sea to take Japan, and each time a storm wrecked them. The Japanese called it kamikaze, the wind of the gods. In 1905 Admiral Tōgō sank nearly the whole Russian Baltic fleet in the strait at the south end. It had come 18,000 miles, and had shot at British fishing boats on the way, taking them for the Japanese.'],
    ],
    fits: 'The Sea of Japan was made when Japan came away from Asia about 15 million years ago, and Koreans call it the East Sea. Cold wind from Siberia picks up water over it and drops metres of snow on the Japanese coast. In the 1970s North Korean agents came over it by night and kidnapped people from the beaches, one a girl of 13, Megumi Yokota. The Sea of Okhotsk is to the north.',
    area: 978000, deepest: '3,742 metres', shores: 'Japan, Russia, North Korea and South Korea',
  },
  okhotsk: {
    text: 'The Sea of Okhotsk is a cold sea in Russia’s far east, closed off by Kamchatka and the Kuril Islands.',
    stories: [
      ['The hut at the end of the world', 'In 1639 a Cossack, Ivan Moskvitin, was the first Russian to see the Pacific, here, just 60 years or so after they’d set out over the Urals. The port of Okhotsk, a row of huts, was where Vitus Bering had to build his ships, with every nail brought 2,000 miles on horses. In the 1930s Stalin’s prisoners were shipped over the sea to Magadan and the gold mines of Kolyma, and many never came back.'],
    ],
    fits: 'The Sea of Okhotsk is nearly all inside Russia, with Kamchatka, Sakhalin and the Kuril Islands round it. It has more ice in winter than any other sea so far south, and some drifts down to Japan, where people go out to look at it. Crab and pollock make it one of the richest places to fish. Russia hides its nuclear submarines in it. The Bering Sea is on the other side of Kamchatka.',
    area: 1583000, deepest: '3,372 metres', shores: 'Russia and Japan',
  },
  bering: {
    text: 'The Bering Sea is the northernmost part of the Pacific, between Siberia and Alaska.',
    stories: [
      ['Steller’s sea cow', 'In November 1741 Vitus Bering, a Dane who worked for Russia, was wrecked on an island on the way back from Alaska, and died there. His doctor, Georg Steller, kept the men alive. He wrote about a gentle sea cow, eight metres long, that came to be stroked, and when one was hurt the others tried to pull the hook out. It tasted like veal. Twenty-seven years later there were none.'],
    ],
    fits: 'The Bering Sea is between Siberia and Alaska, and at the narrow end the two are only 53 miles apart. In the ice age you could walk over, and that’s how the first Americans came. In 1987 Lynne Cox, an American, swam between two islands in the middle, from one country to the other, in water of 6°C. Crab fishing here is one of the most dangerous jobs in the world. The Pacific is to the south.',
    area: 2000000, deepest: '4,097 metres', shores: 'Russia and Alaska',
    remember: 'It’s named after Vitus Bering, a Dane who explored for Russia.',
  },
  coral: {
    text: 'The Coral Sea lies off north-east Australia, home of the Great Barrier Reef.',
    stories: [
      ['Cook hits the reef', 'At eleven at night on 11 June 1770 James Cook’s ship, the Endeavour, struck the Great Barrier Reef. They threw six guns, ballast and firewood over the side, and got her off after 23 hours, with a lump of coral stuck in the hole. A sail with wool and dung was pulled under her to stop the leak. While she was mended they saw their first kangaroo, and asked the Guugu Yimithirr people its name.'],
    ],
    fits: 'The Coral Sea is off the north-east of Australia, and the reef along its edge is 1,400 miles long, the largest thing that living creatures have ever made. In May 1942 American and Japanese carriers fought here without ever seeing each other, a first, and the Japanese turned back. Warm summers have bleached the coral white again and again since 1998. The Tasman Sea is to the south.',
    area: 4791000, deepest: '9,140 metres', shores: 'Australia, Papua New Guinea, the Solomon Islands, Vanuatu and New Caledonia',
  },
  tasman: {
    text: 'The Tasman Sea lies between Australia and New Zealand, about 1,200 miles across.',
    stories: [
      ['Two men in a rowing boat', 'In 1977 Colin Quincey rowed over the Tasman alone in 63 days. Thirty-three years later his son, Shaun, did it the other way. In 2007 Andrew McAuley, an Australian, tried in a kayak. He got to within a day of New Zealand and could see the mountains. The coastguard found his kayak, with the camera in it, and not him. Two friends, James Castrission and Justin Jones, did it a year later in 62 days.'],
    ],
    fits: 'The Tasman Sea is what Australians and New Zealanders call the Ditch. Abel Tasman, a Dutchman, crossed it in 1642, was attacked by Māori in the first bay that he came to, and never landed. In 1928 Charles Kingsford Smith was the first to fly over. Yachts race from Sydney to Hobart in it every year after Christmas. In 1998 six sailors were killed. The Coral Sea is to the north.',
    area: 2300000, deepest: '5,943 metres', shores: 'Australia and New Zealand',
  },
  'gulf-of-alaska': {
    text: 'The Gulf of Alaska is the great curve of the Pacific under southern Alaska.',
    stories: [
      ['The highest wave ever', 'On 9 July 1958 an earthquake threw 30 million cubic metres of rock into Lituya Bay, on this coast. The wave went 524 metres up the hill on the other side and took off every tree. Three fishing boats were at anchor. Howard Ulrich, with his son of seven, rode over the top of it. Bill and Vivian Swanson were carried over the trees and out to sea, and lived. The third was never seen again.'],
    ],
    fits: 'The Gulf of Alaska is where many of the storms that hit California and Canada are made. In places brown water from the glaciers and blue ocean water run side by side, and people think that it’s two oceans that won’t mix. The Tlingit have lived on its coast for 10,000 years. The Russians came for sea otters, and sold it all in 1867. The Bering Sea is beyond the Aleutian Islands.',
    area: 1533000, shores: 'Alaska and Canada',
    know: ['Glaciers still reach the sea along it.'],
  },
  beaufort: {
    text: 'The Beaufort Sea is part of the Arctic Ocean, north of Alaska and Canada. The Mackenzie flows into it.',
    stories: [
      ['Beaufort and his scale', 'Francis Beaufort, an Irish captain in the British navy, wrote down in 1806 a scale of the wind from 0, calm, to 12, “that which no canvas could withstand”. He measured it by what sails a ship could carry. It’s still used. He was also the man who found Charles Darwin his place on the Beagle. He wrote in his diary in code, and it had some dark secrets. He never came to this sea.'],
    ],
    fits: 'The Beaufort Sea lies north of Alaska and the Yukon, and the ice in it goes round and round like a slow wheel. American whalers wintered at Herschel Island in the 1890s and played baseball in fancy dress at –30°C. Bowhead whales go through it, and may live 200 years. Oil was found at Prudhoe Bay on its coast in 1968. Canada and America don’t agree on the border. It’s part of the Arctic Ocean.',
    area: 476000, deepest: '4,683 metres', shores: 'Canada and Alaska',
  },
  baffin: {
    text: 'Baffin Bay is an icy sea between Greenland and Baffin Island.',
    stories: [
      ['The sea unicorn', 'In 1577 Martin Frobisher, an English captain, found a dead narwhal on this coast. He gave its twisted horn, two metres long, to Queen Elizabeth, as a sea unicorn’s, and such things were worth more than a castle. It’s a tooth. Frobisher also dug up over 1,000 tons of black rock that he thought was gold. It was used to mend roads in Kent. He’d taken three Inuit to England too, and they soon died.'],
    ],
    fits: 'Baffin Bay is between Greenland and Canada. William Baffin got to the top of it in 1616 and found the way to the North-West Passage, but nobody believed him, and mapmakers rubbed the bay out for 200 years. In 1819 over 100 whaling ships came. There’s a patch in the north that never freezes, and little auks nest there in millions. The Labrador Sea is to the south.',
    area: 689000, deepest: '2,136 metres', shores: 'Greenland and Canada',
    know: ['It’s where most of the North Atlantic’s icebergs set out from, among them probably the one that sank the Titanic.'],
  },
  hudson: {
    text: 'Hudson Bay is a huge, shallow inland sea in the north-east of Canada, frozen in winter.',
    stories: [
      ['Cast adrift', 'Henry Hudson, an Englishman, sailed into this bay in 1610, sure that it was the Pacific. The ship was frozen in for the winter. When the ice broke in June 1611 he wanted to go on, and the crew thought that he was hiding food. They put him in a small boat with his son John, who was in his teens, and seven others, and sailed off home. Nobody knows what became of him. None of the crew was punished.'],
    ],
    fits: 'Hudson Bay was where the English got at the furs of Canada behind the back of the French. In 1670 King Charles II gave the Hudson’s Bay Company all the land whose rivers run into it, more than a third of what’s now Canada. The company sold its last shops in 2025. Polar bears wait at Churchill each autumn for it to freeze. The land under it is still rising after the ice age.',
    area: 1230000, deepest: '270 metres', shores: 'Canada',
  },
  labrador: {
    text: 'The Labrador Sea lies between Labrador and Greenland.',
    stories: [
      ['The big engine of the ocean', 'In winter wind off Canada makes the top of the Labrador Sea so cold and heavy that it sinks two kilometres or so. That pulls more warm water up from the south, and it’s part of what keeps Europe mild. Scientists are watching to see if melt water from Greenland will slow it down. In the war a German crew landed on this coast in secret to set up a weather station.'],
    ],
    fits: 'The Labrador Sea opened when Greenland came away from Canada, over 60 million years ago. Leif Erikson, a Norseman from Greenland, came over it in about 1000 and landed at a place with wild grapes, or so he said. Basque whalers had a station at Red Bay in the 1500s, and one of their ships is still on the bottom. Baffin Bay is to the north, and the Atlantic to the south.',
    area: 841000, deepest: '4,316 metres', shores: 'Canada and Greenland',
    know: ['Icebergs drift south down it each spring, along what’s called Iceberg Alley.'],
  },
  'gulf-of-mexico': {
    text: 'The Gulf of Mexico is an almost closed sea between the United States, Mexico and Cuba. The Mississippi empties into it.',
    stories: [
      ['The rock that killed the dinosaurs', 'About 66 million years ago an asteroid six miles or more across hit the edge of this gulf, near what’s now Chicxulub in Mexico. The sky glowed like a grill, and then went dark for years. Three quarters of all species died. In 1980 Luis and Walter Alvarez, a father and son, worked out that it must have happened from a thin line in the rock. Oil geologists had already found the crater, and hadn’t said what they thought.'],
      ['Galveston', 'On 8 September 1900 a hurricane hit Galveston, the richest town in Texas, on a sandbank three metres high. Between 6,000 and 12,000 people were killed, more than in any other disaster in American history. The nuns of an orphanage tied the children to themselves with clothes line. The town then built a wall and lifted 2,000 buildings on jacks, a church among them, and pumped sand under.'],
    ],
    fits: 'The Gulf of Mexico has the United States, Mexico and Cuba round it, and the Mississippi brings half a continent’s water and dirt. Hernán Cortés landed at Veracruz in 1519. The Gulf Stream starts here, and hurricanes get stronger on the warm water, as Katrina did in 2005. An oil rig, Deepwater Horizon, blew up in 2010. The American government began to call it the Gulf of America in 2025. The Caribbean is next door.',
    area: 1550000, deepest: '4,384 metres', shores: 'United States, Mexico and Cuba',
  },
  caribbean: {
    text: 'The Caribbean Sea is a warm sea closed in by a long curve of islands.',
    stories: [
      ['Blackbeard and friends', 'Edward Teach, who’s thought to have come from Bristol, stuck slow-burning matches in his beard to look like the devil. Blackbeard held a whole town to ransom in 1718 for a chest of medicine. He was killed that November with five bullets and 20 cuts. Anne Bonny and Mary Read, who fought in men’s clothes, were caught off Jamaica in 1720 and said that they were pregnant, so they weren’t hanged.'],
    ],
    fits: 'The Caribbean is named after the Caribs, or Kalinago, who fought off the Spanish for longer than others. Nearly all of the first peoples were killed by work and disease, and the islands were filled with African slaves to grow sugar. For a time they made Europe more money than anywhere. Reggae, salsa, calypso and rum came of it. It was hit by the end of a plate that sinks, so there are volcanoes. The Gulf of Mexico is to the north-west.',
    area: 2754000, deepest: '7,686 metres, in the Cayman Trough', shores: 'Central America, South America and the islands from Cuba to Trinidad',
    know: ['Its reef off Belize and Mexico is the second largest barrier reef in the world.'],
    remember: 'It’s named after the Caribs, or Kalinago, who live on some of its islands.',
  },
  'north-sea': {
    text: 'The North Sea is a shallow sea between Britain and the rest of northern Europe, full of oil rigs, gas fields and wind farms.',
    stories: [
      ['The great flood', 'On the night of 31 January 1953 a storm from the north-west pushed the North Sea up at high tide. In the Netherlands dykes broke in hundreds of places, and 1,836 people died, and in England 307. At one gap a captain, Arie Evegroen, steered his barge into the hole and plugged it. The Dutch then spent over 40 years on dams and gates, and London built its barrier.'],
    ],
    fits: 'The North Sea was dry land until about 8,000 years ago, called Doggerland, and trawlers still bring up mammoth teeth and spears. The Angles, the Saxons and the Vikings all came over it to Britain. In 1916 the British and German fleets met off Jutland. In 1969 oil and gas were found, and Norway put its share in the bank. Now there are more wind turbines than anywhere. The Baltic is on the other side of Denmark.',
    area: 570000, deepest: '700 metres', shores: 'United Kingdom, Norway, Denmark, Germany, the Netherlands, Belgium and France',
  },
  baltic: {
    text: 'The Baltic Sea is a shallow, closed-in sea in northern Europe. So many rivers run into it that it’s one of the least salty seas in the world.',
    stories: [
      ['The Vasa', 'On 10 August 1628 the king of Sweden’s new warship, the Vasa, went out from Stockholm with 64 guns, painted lions and flags. She’d been built too tall. After 1,300 metres a puff of wind tipped her over and she sank in front of the crowd. In 1961 she was lifted, almost whole, because the worms that eat wood don’t live in the Baltic. There was still butter in a tin.'],
    ],
    fits: 'The Baltic Sea was a lake of melted ice that got joined to the ocean, and nine countries are on it. In the Middle Ages German merchants, the Hansa, ran its trade in herring, wax and fur. Amber, resin from forests 40 million years ago, washes up on the south side. In January 1945 a submarine sank the Wilhelm Gustloff, full of people running from the Russians, and about 9,000 died, the worst loss of any ship. The North Sea is to the west.',
    area: 377000, deepest: '459 metres', shores: 'Sweden, Finland, Russia, Estonia, Latvia, Lithuania, Poland, Germany and Denmark',
  },
};
