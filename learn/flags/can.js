// What to say about the flag of each Canadian province and territory in the Flags quiz (quizzes/flags/data.js), by its code.
//
//   text      what’s on it, in our own words
//   adopted   the year it was adopted, left out if nobody chose it
//   stories   [title, text], each about the flag or its people: name people and places afresh, and say who they are
//   fits      the flags it’s like or comes from, and what it has meant since
//   know      something that the stories leave out (optional)
//   remember  a way to remember it, if there’s a good one
//   like      flags in the same set that it’s easily confused with, by code, and how each of those is different
//   wiki      its Wikipedia article, if that isn’t “Flag of” and its name
//
// After a change: npm run check-learn

export const FLAGS = {
  'canada-alberta': {
    text: 'The flag of Alberta is bright blue, with a shield in the middle. The shield shows a red cross on white at the top, then blue sky, snowy mountains, green hills and a field of yellow wheat.',
    stories: [
      ['A flag for Canada’s 100th birthday', 'Alberta had no flag of its own for its first 60 years as a province. As Canada prepared to celebrate its 100th birthday in 1967, a women’s organisation asked the province’s leader for a flag to use at the events. The government put Alberta’s existing shield on a blue background, and the flag became official in 1968.'],
    ],
    fits: 'Alberta is in western Canada and became a province in 1905. It is named after Princess Louise Caroline Alberta, a daughter of Queen Victoria, whose husband was then the queen’s representative in Canada. Large amounts of oil were found there in 1947, and oil is still its biggest industry.',
    adopted: '1968',
    know: ['The shield shows Alberta’s scenery from west to east: the Rocky Mountains, the hills below them, the grassland and the wheat fields. The red cross comes from the badge of the Hudson’s Bay Company, a fur-trading business that once controlled the area.'],
    remember: 'Alberta’s shield is a landscape, with wheat in front and the Rocky Mountains behind.',
  },
  'canada-british-columbia': {
    text: 'The flag of British Columbia has the Union Jack across the top half, with a gold crown in the middle. Below it, a gold sun with long rays sits on wavy blue and white stripes.',
    stories: [
      ['The sun that had to move', 'British Columbia’s coat of arms was designed in 1895 by Arthur Beanlands, a clergyman, with the sun at the top and the Union Jack underneath. Experts in London objected. People used to say that the sun never set on the British Empire, so they did not want a setting sun above the British flag. The design was turned the other way up in 1906, and the flag based on it was introduced in 1960.'],
    ],
    fits: 'British Columbia is Canada’s most western province, on the Pacific coast. It was a British colony until it joined Canada in 1871, on the promise that a railway would be built to connect it to the rest of the country. The line was finished in 1885.',
    adopted: '1960',
    know: ['The sun is setting over the Pacific Ocean, because British Columbia is in the far west. The crown in the middle of the Union Jack marks its past as a British colony.'],
    remember: 'The sun sets in the west, and British Columbia is Canada’s western edge.',
  },
  'canada-manitoba': {
    text: 'The flag of Manitoba is red, with the Union Jack in the top corner. On the right is a shield with a red cross on white above a brown bison on green.',
    stories: [
      ['Louis Riel and the start of Manitoba', 'The Métis are a people descended from both Indigenous Canadians and European fur traders. In 1869 Canada was taking over the land where they lived, and they feared losing their farms. Louis Riel led them in setting up their own government and bargaining with Canada. As a result, the area joined Canada in 1870 as a province, Manitoba, with some of the Métis’ rights protected. Riel led another uprising in 1885, further west, and was hanged for treason.'],
    ],
    fits: 'Manitoba is in the middle of Canada, and its capital is Winnipeg. In 1965 Canada replaced its unofficial national flag, a red one with the Union Jack, with the maple leaf. Many people were sorry to lose the old flag, so Manitoba and Ontario based their own flags on it. Some people in Manitoba now want a new design, because the two are so often confused.',
    adopted: '1965',
    know: ['Huge herds of bison once lived on Manitoba’s grasslands, and the Métis and other Indigenous peoples depended on them for food.'],
    remember: 'Manitoba’s red flag has a bison. Ontario’s has three maple leaves.',
    like: { 'canada-ontario': 'three gold maple leaves on the shield, not a bison' },
  },
  'canada-new-brunswick': {
    text: 'The flag of New Brunswick has a gold lion on red across the top. Below it, a black sailing ship with oars floats on blue and white waves, on a gold background.',
    stories: [
      ['The province that built ships', 'New Brunswick, on Canada’s Atlantic coast, was one of the world’s great shipbuilding centres in the 1800s. Its most famous ship was the Marco Polo, launched in the city of Saint John in 1851. The ship later sailed from England to Australia and back in under six months, and was advertised as the fastest in the world.'],
    ],
    fits: 'New Brunswick was separated from Nova Scotia in 1784, to give land to people who had stayed loyal to Britain during the American Revolution. It is the only Canadian province that has both English and French as official languages. Many of its French speakers are Acadians, descended from early French settlers, and they have their own flag.',
    adopted: '1965',
    know: ['The ship stands for shipbuilding, although real ones looked quite different: this is a galley, a type used in coats of arms. The lion stands for Brunswick, a German territory ruled by King George III of Britain, after which the province is named.'],
    remember: 'New Brunswick has a gold lion above a ship.',
    like: { 'canada-prince-edward-island': 'a gold lion above trees, not a ship' },
  },
  'canada-newfoundland-and-labrador': {
    text: 'The flag of Newfoundland and Labrador is white. On the left are four blue triangles. On the right are two triangles outlined in red, with a gold arrow between them pointing right.',
    stories: [
      ['An artist’s new design', 'Newfoundland and Labrador used the Union Jack as its flag until 1980. The government then asked Christopher Pratt, a well-known local painter, to design one that everyone in the province could feel was theirs. It was first flown on 24 June 1980. Blue stands for the sea, white for snow and ice, red for human effort and gold for confidence in the future.'],
    ],
    fits: 'Newfoundland is a large island off Canada’s east coast, and Labrador is part of the mainland. Newfoundland governed itself separately from Canada until 1949, when its people narrowly voted to join. That made it the last of Canada’s ten provinces.',
    adopted: '1980',
    know: ['The two red triangles stand for the island and the mainland, and the gold arrow points towards the future. When the flag is hung downwards the arrow looks like a sword, to honour people from the province who died in wars. The pattern of triangles is meant to remind people of the Union Jack.'],
    remember: 'The blue triangles look like half of a Union Jack, and a gold arrow points away from them.',
  },
  'canada-northwest-territories': {
    text: 'The flag of the Northwest Territories has a blue band on each side and a white one in the middle. On the white is a shield with a wavy blue line at the top, gold bars on green, and a white fox’s face on red.',
    stories: [
      ['The competition that chose the flag', 'In 1968 the Northwest Territories, in the far north of Canada, held a national competition to design a flag. There were more than 3,000 entries. The winner was Robert Bessant, a young man from Manitoba, who received 1,000 dollars. The flag was adopted in 1969.'],
    ],
    fits: 'The Northwest Territories once covered most of what is now Canada. New provinces and territories were gradually separated from it, including Alberta and Saskatchewan in 1905 and Nunavut in 1999. About 45,000 people live there today, around half of them Indigenous. Diamond mining has been its largest industry since the 1990s.',
    adopted: '1969',
    know: ['The blue bands stand for the lakes and rivers, and the white for snow and ice. On the shield, the gold bars stand for mining and the fox for the fur trade. The wavy line at the top is the Northwest Passage, the sea route through the Arctic ice.'],
    remember: 'The Northwest Territories have blue on both sides and a white fox on the shield.',
    like: { 'canada-yukon': 'green on the left and blue on the right, with pink flowers below the shield' },
  },
  'canada-nova-scotia': {
    text: 'The flag of Nova Scotia is white, with a blue cross running from corner to corner. In the middle is a gold shield with a red lion.',
    stories: [
      ['A colony paid for by selling titles', 'In 1621 King James, who ruled both Scotland and England, gave land on Canada’s Atlantic coast to Sir William Alexander, a Scottish poet. It was called Nova Scotia, which is Latin for New Scotland. To raise money for the colony, wealthy Scots were offered the title of baronet in return for a payment. The first settlements soon failed, but the coat of arms that the colony was given in 1625 is the one now shown on the flag.'],
    ],
    fits: 'Nova Scotia is a province in eastern Canada, almost surrounded by the sea. Many Scottish Highlanders moved there from the 1770s onwards, and Scottish Gaelic is still spoken by a small number of people. Before the British took control in the 1700s, it was part of a French colony called Acadia.',
    adopted: '1929',
    know: ['The flag has been used officially since 1929, but no law had ever been passed to adopt it. An 11-year-old girl, Regan Parker, noticed this during a school project, and a law was passed in 2013.'],
    remember: 'Nova Scotia means New Scotland. Its flag is Scotland’s with the colours swapped: a blue cross on white, not a white cross on blue.',
  },
  'canada-nunavut': {
    text: 'The flag of Nunavut is yellow on the left and white on the right. In the middle is a red figure made of stacked stones, and there is a blue star in the top right corner.',
    stories: [
      ['How the Inuit gained their own territory', 'The Inuit are the Indigenous people of the Canadian Arctic. From the 1970s, leaders such as John Amagoalik campaigned for a territory where the Inuit would form most of the population and could run their own affairs. After more than 20 years of negotiation, Nunavut was created on 1 April 1999. Its flag was introduced on the same day.'],
    ],
    fits: 'Nunavut, in the far north-east, covers about a fifth of Canada but has only about 40,000 people. It was separated from the Northwest Territories. Its name means “our land” in Inuktitut, the Inuit language, and its capital is Iqaluit.',
    adopted: '1999',
    know: ['The red figure is an inuksuk, a stone marker that the Inuit build to guide travellers and to mark important places. The blue star is the North Star, which also helps people to find their way. It stands for the leadership of older people in the community.'],
    remember: 'The stone figure is an inuksuk, which guides travellers across the Arctic.',
  },
  'canada-ontario': {
    text: 'The flag of Ontario is red, with the Union Jack in the top corner. On the right is a shield with a red cross on white above three gold maple leaves on green.',
    stories: [
      ['Keeping the old Canadian flag', 'Until 1965 Canada’s unofficial national flag was red, with the Union Jack in the corner and a shield on the right. When it was replaced by the maple leaf flag, many people were upset, including soldiers who had fought under the old one. John Robarts, the leader of Ontario’s government, decided that the province should have a similar flag with Ontario’s own shield. It was adopted in 1965.'],
    ],
    fits: 'Ontario has more people than any other Canadian province. It includes Toronto, the country’s largest city, and Ottawa, the capital. The colony that became Ontario was created in 1791, largely for people who had left the United States because they were loyal to Britain.',
    adopted: '1965',
    know: ['The shield dates from 1868. Its maple leaves were used almost a century before Canada put a single leaf on its national flag. The red cross is Saint George’s Cross, which is the flag of England.'],
    remember: 'Ontario’s red flag has three maple leaves. Manitoba’s has a bison.',
    like: { 'canada-manitoba': 'a bison on the shield, not maple leaves' },
  },
  'canada-prince-edward-island': {
    text: 'The flag of Prince Edward Island has a gold lion on red across the top. Below it, on white, are one large oak tree and three small ones on a green island. Red and white blocks run along three of the edges.',
    stories: [
      ['Where the plan for Canada began', 'In September 1864 leaders from several British colonies met in Charlottetown, the capital of Prince Edward Island. They discussed joining together as one country, and their talks led to the creation of Canada in 1867. Prince Edward Island itself decided not to join. It changed its mind in 1873, after running up large debts building a railway, which Canada agreed to take over.'],
    ],
    fits: 'Prince Edward Island, off the Atlantic coast, is the smallest Canadian province both in area and in population. It is named after a son of King George III who later became the father of Queen Victoria. The novel Anne of Green Gables is set there.',
    adopted: '1964',
    know: ['The large oak tree stands for Britain and the three small ones for the island’s three counties. They illustrate its Latin motto, “Parva sub ingenti”, which means “The small under the protection of the great”.'],
    remember: 'Three small trees stand beside a big one, for the island’s three counties and Britain.',
    like: { 'canada-new-brunswick': 'a gold lion above a ship, not trees' },
  },
  'canada-quebec': {
    text: 'The flag of Quebec is blue, with a white cross that reaches the edges. In each of the four blue corners is a white fleur-de-lis, a simple drawing of a lily.',
    stories: [
      ['The day the Union Jack was replaced', 'Most people in Quebec speak French, but the British flag flew over its parliament building until 1948. That January, politicians were pressing the province’s leader, Maurice Duplessis, to choose a flag for Quebec. On the afternoon of 21 January his government approved one, and it was raised within hours. It was based on a flag that a priest, Elphège Filiatrault, had designed in 1902.'],
    ],
    fits: 'Quebec, in eastern Canada, was a French colony until Britain captured it in 1759. It is the only province where French is the sole official language. It has held two votes on becoming independent from Canada, in 1980 and 1995. In the second, 50.6% voted to stay.',
    adopted: '1948',
    know: ['The fleur-de-lis was the symbol of the kings of France. Because of it the flag is called the Fleurdelisé.'],
    remember: 'The lilies are a French symbol, for the French-speaking province.',
  },
  'canada-saskatchewan': {
    text: 'The flag of Saskatchewan has a green stripe above a yellow one. A small shield is in the top left corner, and a red lily with green leaves is on the right.',
    stories: [
      ['The designer who had gone home', 'In 1969 Saskatchewan chose a flag from more than 4,000 entries in a competition. The winner, Anthony Drake, was an English teacher who had been working in the province. He had already moved back to England when his design was chosen, and missed the ceremony. It was almost 50 years before he returned and saw the flag flying in Saskatchewan.'],
    ],
    fits: 'Saskatchewan is in western Canada, between Alberta and Manitoba, and became a province in 1905. It grows much of Canada’s wheat. In 1962 it was the first place in North America to provide medical care paid for by the government for everyone, and the rest of Canada later followed.',
    adopted: '1969',
    know: ['Green stands for the forests in the north of the province and yellow for the grain fields in the south. The flower is the western red lily, the province’s official flower, which people are not allowed to pick.'],
    remember: 'Green forest is at the top, as it is on a map of Saskatchewan, with yellow wheat below it.',
  },
  'canada-yukon': {
    text: 'The flag of the Yukon has green, white and blue bands from left to right. On the white band is a coat of arms with a dog on top, and pink flowers around the bottom.',
    stories: [
      ['The Klondike gold rush', 'In August 1896 gold was found in a stream near the Klondike River in the Yukon, in the far north-west of Canada. The people who found it included Keish, an Indigenous man also known as Skookum Jim, and his brother-in-law, George Carmack. When the news spread, about 100,000 people set out to look for gold. Only around 30,000 completed the difficult journey, and few became rich.'],
    ],
    fits: 'So many miners arrived that Canada made the Yukon a separate territory in 1898, to keep better control of it. It borders Alaska, which belongs to the United States. About 45,000 people live there today.',
    adopted: '1968',
    know: ['Green stands for the forests, white for snow and blue for the rivers and lakes. The flowers are fireweed, one of the first plants to grow after a forest fire. The dog is a malamute, the kind that pulled sleds during the gold rush. Lynn Lambert, who lived in the territory, won a competition with the design.'],
    remember: 'A sled dog sits at the top, above pink flowers.',
    like: { 'canada-northwest-territories': 'blue on both sides, and a white fox on the shield' },
  },
};
