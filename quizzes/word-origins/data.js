// Word origins: English words borrowed from other languages, or named after people. The clue is where the word came
// from and what it first meant; the answer is the English word. Checked against the Oxford English Dictionary's
// and Etymonline's accounts; where an origin is disputed, it's left out.
//
// An entry: item(the word, where it came from, a hint, other accepted answers).
import { item } from '../../js/shared/clues.js';

export const PAGES = [
  {
    id: 'arabic', title: 'From Arabic, Persian and Turkish', years: '8 words', colour: 'yellow',
    entries: [
      item('Algebra', 'Arabic al-jabr, the putting back together of broken parts', 'From the title of a 9th-century book on solving equations'),
      item('Alcohol', 'Arabic al-kuḥl, a fine powder used to darken the eyelids', 'It came to mean any refined essence, then the spirit in drinks'),
      item('Zero', 'Arabic ṣifr, empty', 'The same Arabic word gave us cipher'),
      item('Admiral', 'Arabic amīr al-, commander of the', 'A rank at sea'),
      item('Magazine', 'Arabic makhāzin, storehouses', 'First a store for goods or gunpowder, then a store of articles'),
      item('Checkmate', 'Persian shāh māt, the king is helpless', 'The end of a game', ['Check mate', 'Mate']),
      item('Paradise', 'Old Persian for a walled enclosure, such as a royal park', 'In the Bible, the Garden of Eden'),
      item('Tulip', 'Turkish tülbent, a turban, which its flower was thought to look like', 'It set off a buying frenzy in the Netherlands in the 1630s', ['Tulips']),
    ],
  },
  {
    id: 'india', title: 'From India', years: '8 words', colour: 'red',
    entries: [
      item('Shampoo', 'Hindi chāmpo, press! A head massage', 'Brought back by an Indian entrepreneur who opened baths in Brighton', ['Shampooing']),
      item('Bungalow', 'Hindi banglā, a house in the style of Bengal', 'A house all on one floor', ['Bungalows']),
      item('Jungle', 'Hindi jaṅgal, from the Sanskrit for dry, rough ground', 'Now it means the opposite: thick, wet forest'),
      item('Pyjamas', 'Persian and Urdu pāy, leg, and jāma, a garment', 'Loose trousers, worn in bed in Britain', ['Pajamas', 'Pyjama', 'Pajama']),
      item('Thug', 'Hindi ṭhag, a swindler; a gang of robbers who strangled travellers', 'A violent criminal', ['Thugs']),
      item('Juggernaut', 'Jagannath, a form of the god Krishna, whose huge temple cart is pulled through Puri', 'A huge lorry, or an unstoppable force'),
      item('Khaki', 'Urdu khākī, dusty, from the Persian for dust', 'The colour of army uniforms since the 19th century'),
      item('Loot', 'Hindi lūṭ, stolen goods', 'What a robber takes'),
    ],
  },
  {
    id: 'east', title: 'From East Asia and the Pacific', years: '8 words', colour: 'green',
    entries: [
      item('Ketchup', 'Hokkien Chinese kê-tsiap, a sauce of fermented fish', 'Tomatoes were added in America'),
      item('Tycoon', 'Japanese taikun, great lord, the title foreigners used for the shogun', 'A rich and powerful business person'),
      item('Tsunami', 'Japanese tsu, harbour, and nami, wave', 'Once called a tidal wave, though it has nothing to do with tides'),
      item('Orangutan', 'Malay orang, person, and hutan, forest', 'A red-haired great ape of Borneo and Sumatra', ['Orang-utan', 'Orangutang', 'Orang-outang', 'Orangutans']),
      item('Amok', 'Malay amuk, rushing in a frenzy', 'You run it', ['Amuck', 'Run amok', 'Running amok']),
      item('Taboo', 'Tongan tapu, set apart or forbidden', 'Recorded by Captain Cook in 1777', ['Tabu']),
      item('Tattoo', 'Tahitian tatau, to mark', 'Also recorded on Cook’s voyages; the military tattoo is a different word, from Dutch', ['Tatoo', 'Tattoos']),
      item('Kowtow', 'Chinese kòutóu, knock the head, as in bowing to the floor before the emperor', 'To be very humble to someone', ['Kow tow', 'Kow-tow']),
    ],
  },
  {
    id: 'americas', title: 'From the Americas', years: '8 words', colour: 'sand',
    entries: [
      item('Chocolate', 'Nahuatl, the Aztecs’ language; perhaps from a word for a bitter drink', 'The Aztecs drank it with chilli'),
      item('Tomato', 'Nahuatl tomatl', 'Europeans were wary of it for a long time, as it’s related to deadly nightshade', ['Tomatoes']),
      item('Avocado', 'Nahuatl āhuacatl, which also meant testicle', 'Spanish speakers changed it to sound like their word for a lawyer', ['Avocados']),
      item('Hurricane', 'Taíno hurakán, from the Caribbean', 'A storm with winds of at least 74 miles an hour', ['Hurricanes']),
      item('Barbecue', 'Taíno barbacoa, a wooden frame on posts', 'Cooking outdoors', ['Barbeque', 'BBQ']),
      item('Hammock', 'Taíno hamaka, a bed slung between trees', 'Sailors slept in them for centuries'),
      item('Canoe', 'Taíno canoa, a boat dug out of a tree trunk', 'Paddled with a single blade', ['Canoes']),
      item('Raccoon', 'Powhatan, from Virginia: one that scratches with its hands', 'A masked animal that raids bins', ['Racoon', 'Raccoons']),
    ],
  },
  {
    id: 'europe', title: 'From elsewhere in Europe', years: '8 words', colour: 'blue',
    entries: [
      item('Robot', 'Czech robota, forced labour', 'First used in a play by Karel Čapek, written in 1920', ['Robots']),
      item('Berserk', 'Old Norse for bear shirt', 'Viking warriors who fought in a frenzy', ['Berserker', 'Berserkers']),
      item('Ombudsman', 'Swedish for a representative', 'Someone who looks into complaints against public bodies'),
      item('Kindergarten', 'German for children’s garden', 'A school for the youngest, begun by Friedrich Fröbel in 1840'),
      item('Doppelgänger', 'German for double-goer', 'Someone’s exact double', ['Doppelganger', 'Doppelgaenger']),
      item('Cookie', 'Dutch koekje, a little cake', 'A biscuit, in America', ['Cookies']),
      item('Whisky', 'Scottish Gaelic uisge beatha, water of life', 'Spelt with an e in Ireland and America', ['Whiskey']),
      item('Slogan', 'Scottish Gaelic sluagh-ghairm, the battle cry of a clan', 'Now a catchy line in an advert', ['Slogans']),
    ],
  },
  {
    id: 'people', title: 'Named after people', years: '10 words', colour: 'lilac',
    entries: [
      item('Sandwich', 'An 18th-century earl, said to have eaten his beef between bread so as not to leave the gambling table', 'A Kent town gave him his title', ['Sandwiches']),
      item('Cardigan', 'The 7th Earl who led the Charge of the Light Brigade', 'His soldiers wore knitted wool jackets in the Crimean cold', ['Cardigans']),
      item('Boycott', 'An English land agent in County Mayo whom the locals all refused to deal with in 1880', 'To refuse to buy from or deal with someone', ['Boycotting']),
      item('Leotard', 'A French acrobat, the first to perform on the flying trapeze', 'Worn by gymnasts and dancers', ['Leotards']),
      item('Silhouette', 'A French finance minister of 1759, mocked for his penny-pinching', 'An outline filled in with black', ['Silhouettes']),
      item('Saxophone', 'A Belgian instrument maker who patented it in 1846', 'Made of brass, but played with a reed like a clarinet', ['Sax', 'Saxophones']),
      item('Guillotine', 'A French doctor who asked for a more humane way of executing people in 1789', 'It was used in France until 1977'),
      item('Diesel', 'A German engineer who patented his engine in 1892', 'A fuel'),
      item('Sideburns', 'A bushy-whiskered Union general in the American Civil War', 'Hair down the side of the face', ['Burnsides', 'Sideburn']),
      item('Nachos', 'A Mexican head waiter who made a snack for American visitors in 1943', 'Tortilla chips with melted cheese', ['Nacho']),
    ],
  },
];
