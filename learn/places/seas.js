// What to say about each ocean and sea in the World Geography quizzes (quizzes/map/topics/seas.js), by its code.
//
//   text      a short summary, in our own words
//   area      in square kilometres
//   deepest   its deepest point
//   shores    the lands round it
//   know      a fact or two worth knowing
//   remember  a way to remember it, if there’s a good one
//
// After a change: npm run check-learn

export const SEAS = {
  pacific: {
    text: 'The largest and deepest ocean. It covers about a third of the Earth, more than all the land put together.',
    area: 165250000, deepest: '10,935 metres, in the Mariana Trench', shores: 'Asia, Oceania and the Americas',
    know: ['Magellan named it for being calm: pacific means peaceful.', 'Most of the world’s earthquakes and volcanoes are round its edge, in the Ring of Fire.'],
  },
  atlantic: {
    text: 'The second largest ocean. It’s getting wider by an inch or so a year, as the Americas drift away from Europe and Africa.',
    area: 85133000, deepest: '8,376 metres, in the Puerto Rico Trench', shores: 'The Americas, Europe and Africa',
    know: ['A chain of underwater mountains runs down the middle, and Iceland is where it comes above the water.', 'It’s named after Atlas.'],
  },
  indian: {
    text: 'The third largest ocean, and the warmest.',
    area: 70560000, deepest: '7,290 metres, in the Sunda Trench', shores: 'Africa, Asia and Australia',
    know: ['Its winds change direction with the monsoon, which carried trading ships to India and back for centuries.', 'The tsunami of December 2004 crossed it in a few hours.'],
  },
  arctic: {
    text: 'The smallest and shallowest ocean, round the North Pole. Much of it is covered by sea ice, which is shrinking.',
    area: 14060000, deepest: '5,550 metres, in the Molloy Deep', shores: 'Russia, Norway, Greenland, Canada and Alaska',
    know: ['The submarine Nautilus sailed under the ice to the North Pole in 1958.', 'Its name is from the Greek for bear, after the constellation of the Great Bear.'],
    remember: 'Bears in the Arctic, no bears in the Antarctic: that’s what the names mean.',
  },
  southern: {
    text: 'The ocean round Antarctica, usually counted as everything south of 60° south.',
    area: 21960000, deepest: '7,432 metres, in the South Sandwich Trench', shores: 'Antarctica',
    know: ['Its current is the strongest in the world, and the only one that goes all the way round the globe.', 'Sailors call its latitudes the roaring forties, furious fifties and screaming sixties.'],
  },
  mediterranean: {
    text: 'An almost closed sea between three continents. At its western end, the Strait of Gibraltar is only about 9 miles wide.',
    area: 2500000, deepest: '5,109 metres, in the Calypso Deep', shores: 'Europe, Africa and Asia',
    know: ['About six million years ago it dried up almost completely, until the Atlantic broke back in.', 'The Romans called it Mare Nostrum, our sea.'],
    remember: 'Its name means in the middle of the land.',
  },
  black: {
    text: 'A deep inland sea between Europe and Asia, joined to the Mediterranean by the narrow strait at Istanbul.',
    area: 436400, deepest: '2,212 metres', shores: 'Bulgaria, Romania, Ukraine, Russia, Georgia and Türkiye',
    know: ['Below about 200 metres there’s no oxygen in it, so ancient wooden ships lie almost perfectly preserved.'],
  },
  red: {
    text: 'A long, narrow sea between Africa and Arabia, and one of the warmest and saltiest. The Suez Canal joins it to the Mediterranean.',
    area: 438000, deepest: '3,040 metres', shores: 'Egypt, Sudan, Eritrea, Saudi Arabia and Yemen',
    know: ['It’s slowly getting wider, and may one day be an ocean.', 'Its coral stands heat better than most.'],
  },
  'persian-gulf': {
    text: 'A shallow sea between Iran and Arabia. Much of the world’s oil leaves through its narrow mouth, the Strait of Hormuz.',
    area: 251000, deepest: '90 metres', shores: 'Iran, Iraq, Kuwait, Saudi Arabia, Bahrain, Qatar, the United Arab Emirates and Oman',
    know: ['Before oil it was famous for its pearls.', 'Arab countries call it the Arabian Gulf.'],
  },
  arabian: {
    text: 'The north-west of the Indian Ocean, between India and Arabia.',
    area: 3862000, deepest: '5,395 metres', shores: 'India, Pakistan, Iran, Oman, Yemen and Somalia',
    know: ['Dhows have traded across it for well over a thousand years.', 'Sinbad the Sailor set out into it, from Basra.'],
    remember: 'It’s on the west of India. The Bay of Bengal is on the east.',
  },
  bengal: {
    text: 'The largest bay in the world, on the eastern side of India. The Ganges and many other great rivers empty into it.',
    area: 2600000, deepest: '4,694 metres', shores: 'India, Bangladesh, Myanmar and Sri Lanka',
    know: ['Its cyclones are among the deadliest anywhere: one in 1970 killed at least 300,000 people.'],
    remember: 'It’s on the east of India. The Arabian Sea is on the west.',
  },
  'south-china': {
    text: 'One of the busiest seas in the world: about a third of all shipping goes through it.',
    area: 3500000, deepest: '5,559 metres', shores: 'China, Taiwan, Vietnam, Malaysia, Brunei and the Philippines',
    know: ['Six governments claim islands in it, and China has built new ones on reefs.'],
  },
  philippine: {
    text: 'The largest sea in the world, east of the Philippines. The Pacific’s deepest trenches are at its edge.',
    area: 5695000, deepest: '10,540 metres, in the Philippine Trench', shores: 'Philippines, Taiwan, Japan, Palau and the Northern Marianas',
    know: ['A naval battle here in June 1944 was the largest ever between aircraft carriers.'],
    remember: 'It’s on the ocean side of the Philippines. The South China Sea is on the other.',
  },
  japan: {
    text: 'A sea almost closed in by Japan, Korea and Russia, with hardly any tide.',
    area: 978000, deepest: '3,742 metres', shores: 'Japan, Russia, North Korea and South Korea',
    know: ['Koreans call it the East Sea.', 'Cold winds pick up water crossing it and bury western Japan in snow each winter.'],
  },
  okhotsk: {
    text: 'A cold sea in Russia’s far east, closed off by Kamchatka and the Kuril Islands.',
    area: 1583000, deepest: '3,372 metres', shores: 'Russia and Japan',
    know: ['It’s the furthest south that the sea freezes in the Northern Hemisphere: ice drifts down to Hokkaido, in Japan.'],
  },
  bering: {
    text: 'The northernmost part of the Pacific, between Siberia and Alaska.',
    area: 2000000, deepest: '4,097 metres', shores: 'Russia and Alaska',
    know: ['The Bering Strait at its top is only about 50 miles wide. In the ice age it was dry land, and people walked across to America.', 'Its king crab fishing is known as one of the world’s most dangerous jobs.'],
    remember: 'It’s named after Vitus Bering, a Dane who explored for Russia.',
  },
  coral: {
    text: 'The sea off north-east Australia, home of the Great Barrier Reef.',
    area: 4791000, deepest: '9,140 metres', shores: 'Australia, Papua New Guinea, the Solomon Islands, Vanuatu and New Caledonia',
    know: ['The Battle of the Coral Sea in May 1942 was the first where the ships of the two sides never saw each other.'],
  },
  tasman: {
    text: 'The sea between Australia and New Zealand, about 1,200 miles across.',
    area: 2300000, deepest: '5,943 metres', shores: 'Australia and New Zealand',
    know: ['People on both sides call it the Ditch.', 'Abel Tasman crossed it in 1642, the first European to do it.'],
  },
  'gulf-of-alaska': {
    text: 'The great curve of the Pacific under southern Alaska.',
    area: 1533000, shores: 'Alaska and Canada',
    know: ['Many of the storms that reach western Canada and the United States begin here.', 'Glaciers still reach the sea along it.'],
  },
  beaufort: {
    text: 'Part of the Arctic Ocean, north of Alaska and Canada. The Mackenzie flows into it.',
    area: 476000, deepest: '4,683 metres', shores: 'Canada and Alaska',
    know: ['It’s named after Francis Beaufort, who also gave his name to the scale of wind strength.'],
  },
  baffin: {
    text: 'An icy sea between Greenland and Baffin Island.',
    area: 689000, deepest: '2,136 metres', shores: 'Greenland and Canada',
    know: ['It’s where most of the North Atlantic’s icebergs set out from, among them probably the one that sank the Titanic.', 'William Baffin sailed right round it in 1616.'],
  },
  hudson: {
    text: 'A huge, shallow inland sea in the north-east of Canada, frozen in winter.',
    area: 1230000, deepest: '270 metres', shores: 'Canada',
    know: ['Its crew left Henry Hudson adrift here in a small boat in 1611, and he was never seen again.', 'Polar bears gather at Churchill on its shore to wait for the ice.'],
  },
  labrador: {
    text: 'The sea between Labrador and Greenland.',
    area: 841000, deepest: '4,316 metres', shores: 'Canada and Greenland',
    know: ['Icebergs drift south down it each spring, along what’s called Iceberg Alley.', 'The Vikings crossed it to reach America about 1,000 years ago.'],
  },
  'gulf-of-mexico': {
    text: 'An almost closed sea between the United States, Mexico and Cuba. The Mississippi empties into it.',
    area: 1550000, deepest: '4,384 metres', shores: 'United States, Mexico and Cuba',
    know: ['The asteroid that ended the dinosaurs hit its southern edge 66 million years ago.', 'The Gulf Stream begins here, and helps to keep western Europe mild.', 'The United States government has called it the Gulf of America since 2025.'],
  },
  caribbean: {
    text: 'A warm sea closed in by a long curve of islands.',
    area: 2754000, deepest: '7,686 metres, in the Cayman Trough', shores: 'Central America, South America and the islands from Cuba to Trinidad',
    know: ['It was the hunting ground of pirates such as Blackbeard around 1700.', 'Its reef off Belize and Mexico is the second largest barrier reef in the world.'],
    remember: 'It’s named after the Caribs, or Kalinago, who live on some of its islands.',
  },
  'north-sea': {
    text: 'A shallow sea between Britain and the rest of northern Europe, full of oil rigs, gas fields and wind farms.',
    area: 570000, deepest: '700 metres', shores: 'United Kingdom, Norway, Denmark, Germany, the Netherlands, Belgium and France',
    know: ['About 8,000 years ago part of it was dry land, now called Doggerland, and people lived there.'],
  },
  baltic: {
    text: 'A shallow, closed-in sea in northern Europe. So many rivers run into it that it’s one of the least salty seas in the world.',
    area: 377000, deepest: '459 metres', shores: 'Sweden, Finland, Russia, Estonia, Latvia, Lithuania, Poland, Germany and Denmark',
    know: ['Much of the world’s amber washes up on its shores.', 'The warship Vasa, which sank in 1628, was preserved in it, because shipworms can’t live in such fresh water.'],
  },
};
