// The US Presidents learning page: what to say about each term in the quiz (quizzes/us-presidents/data.js), by its id.
//
//   text        a short summary, in our own words
//   stories     what happened, each [title, story]
//   fits        what came before and after, and why it mattered
//   before      the job they had before
//   vice        their vice president, or presidents
//   born, died  when and where
//   know        a fact or two that the stories leave out (optional)
//   remember    a way to remember them, if there's a good one
//
// After a change: npm run check-learn

export const PRESIDENTS = {
  'washington-1': {
    text: 'George Washington was the general who won America’s war of independence against Britain, and then its first president. He’s the only one to win every vote in the electoral college, the group of people from all the states who formally choose the president.',
    stories: [
      ['He leads the American army', 'Washington, a rich farmer from Virginia, took command of the American army in 1775. He lost more battles than he won, but he never let the army fall apart, even through a freezing winter at Valley Forge. In 1781, with French help, he trapped the British at Yorktown. Then he gave up his command and went home, which astonished everyone.'],
      ['He decides how a president should behave', 'When the new Constitution made a president in 1789, nobody knew how one should behave. Some wanted to call him “His High Mightiness”. Washington chose plain “Mr President”. He picked a small group of advisers, the first cabinet, with two men in it who couldn’t stand each other, Thomas Jefferson and Alexander Hamilton. Their quarrel became the first two parties.'],
      ['He gives up power', 'Washington could have stayed for life. After two terms he wrote a farewell letter, warning the country against political parties and foreign alliances, and went back to his farm, Mount Vernon. King George III of Britain is said to have remarked that if Washington really gave up power, he would be the greatest man in the world.'],
    ],
    fits: 'Before Washington, countries were run by kings. He showed that a leader could hand over power peacefully. For almost 150 years no president served more than two terms, until Franklin Roosevelt won four elections in the 1930s and 1940s. After that, two terms became the limit in law. John Adams, his vice president, came next.',
    before: 'Commander of the Continental Army', vice: 'John Adams', born: '22 February 1732, Virginia', died: '14 December 1799, Mount Vernon, Virginia',
    know: ['His false teeth weren’t made of wood. They were made of ivory, metal and other people’s teeth.', 'He never lived in the White House, which wasn’t finished.', 'He owned slaves, and his will freed them after his wife’s death.'],
  },
  'j-adams-1': {
    text: 'John Adams was the second president, a blunt lawyer from Massachusetts who had done as much as anyone to talk America into independence.',
    stories: [
      ['He argues for independence', 'Adams was one of the leaders who pushed the 13 colonies to break with Britain in 1776, and he chose Thomas Jefferson to write the Declaration. Six years before, he had defended British soldiers who shot into a crowd in Boston, because he believed that everyone deserved a fair trial. His letters to and from his wife Abigail are some of the best records of the time.'],
      ['He avoids a war with France', 'Britain and revolutionary France were at war, and French ships were seizing American ones. Adams’s own party, the Federalists, wanted to fight. He built up a navy, but sent men to make peace instead. It was the right thing to do, and it split his party. He also signed the Sedition Act, which put people in prison for criticising the government.'],
    ],
    fits: 'Adams lost the election of 1800 to Jefferson, his old friend, and left Washington before dawn so as not to see him sworn in. But he did leave. It was the first time that power passed from one party to another. Years later the two made up and wrote to each other for the rest of their lives. His son, John Quincy, was the sixth president.',
    before: 'Vice president', vice: 'Thomas Jefferson', born: '30 October 1735, Braintree, Massachusetts', died: '4 July 1826, Quincy, Massachusetts',
    know: ['He and Jefferson died on the same day, exactly 50 years after the Declaration of Independence.', 'His wife Abigail told him to “remember the ladies” when he made the new laws.'],
  },
  'jefferson-1': {
    text: 'Thomas Jefferson, the third president, was the main author of the Declaration of Independence. As president he doubled the size of the country.',
    stories: [
      ['He writes the Declaration of Independence', 'Jefferson was 33 when he wrote in 1776 that “all men are created equal”, with a right to “life, liberty and the pursuit of happiness”. He was also an architect, an inventor and a collector of almost everything. But he owned more than 600 people over his life, and freed very few of these slaves. He had children with one of them, Sally Hemings, who was his dead wife’s half-sister.'],
      ['He buys the middle of the continent from France', 'Napoleon, ruler of France, needed money for war. In 1803 Jefferson’s men went to Paris to buy the port of New Orleans, and were offered the whole middle of the continent. They paid 15 million dollars, about 3 cents an acre. Jefferson wasn’t sure that the Constitution let him do it, but he did.'],
      ['He sends explorers to the Pacific', 'Jefferson sent his secretary, Meriwether Lewis, and William Clark to see what was out there. They were away for more than two years, and reached the ocean with the help of Sacagawea, a young Shoshone woman who carried her baby all the way.'],
    ],
    fits: 'Jefferson wanted a country of small farmers with a weak government, against Alexander Hamilton’s dream of banks and cities. Americans still argue about it. The new land opened the way west, and also a quarrel over whether slavery should go there too, which ended in the Civil War. His friend James Madison followed him.',
    before: 'Vice president', vice: 'Aaron Burr, then George Clinton', born: '13 April 1743, Shadwell, Virginia', died: '4 July 1826, Monticello, Virginia',
    know: ['He sold his own books to Congress to restart its library after the British burned it.'],
  },
  'madison-1': {
    text: 'James Madison, the fourth president, did more than anyone else to write the US Constitution. He then had to flee from the White House when the British burned it.',
    stories: [
      ['He plans the US Constitution', 'After independence the 13 states could hardly agree on anything. In 1787 Madison, small, shy and very well read, came to a meeting in Philadelphia with a plan. The government would be split into three parts, so that each could stop the others going too far. He then wrote the Bill of Rights, which protects free speech and religion among other things.'],
      ['The British burn the White House', 'Britain, at war with Napoleon, was stopping American ships and taking sailors for its own navy. In 1812 Madison went to war. An attack on Canada failed, and in August 1814 British soldiers marched into Washington. Madison’s wife Dolley stayed until the last minute, to save a portrait of George Washington. The soldiers ate the dinner that was on the table, and set fire to the house.'],
    ],
    fits: 'The war ended with nothing changed, but Americans came out of it feeling like one country. The words of their national anthem were written as the British shelled a fort at Baltimore. Madison was the third of four presidents from Virginia out of the first five. James Monroe, his secretary of state, was the next.',
    before: 'Secretary of state', vice: 'George Clinton, then Elbridge Gerry', born: '16 March 1751, Port Conway, Virginia', died: '28 June 1836, Montpelier, Virginia',
    know: ['He was the shortest president, at about 5 feet 4 inches.', '“The Star-Spangled Banner” was written about a battle in this war.'],
  },
  'monroe-1': {
    text: 'James Monroe, the fifth president, was the last of the men who had made the country. He’s remembered for telling the kings of Europe to keep out of the Americas.',
    stories: [
      ['A time of good feelings', 'Monroe had fought for independence as a teenager, and was wounded crossing the Delaware River with George Washington. When he became president the other party was fading away, and a newspaper called it the Era of Good Feelings. In 1820 nobody stood against him. He also bought Florida from Spain.'],
      ['North and South quarrel over slavery in Missouri', 'But not everything was peaceful. When Missouri wanted to join as a state with slavery, the North and South quarrelled bitterly. In 1820 Congress let it in, along with Maine without slavery, and drew a line across the map to the west. There’d be no slavery north of it. The old Thomas Jefferson said that the news woke him “like a fire bell in the night”.'],
      ['He tells Europe to stay out of the Americas', 'Countries all over Latin America were breaking free from Spain. In 1823 Monroe said that Europe must not make any new colonies in the Americas. The United States had no way to enforce it then. The British navy did, and it suited Britain too.'],
    ],
    fits: 'The Monroe Doctrine became one of the main ideas in American foreign policy, and later presidents used it to interfere in Latin America themselves. John Quincy Adams, who wrote most of it, was the next president, after an election in which he came second and was still chosen.',
    before: 'Secretary of state', vice: 'Daniel D. Tompkins', born: '28 April 1758, Monroe Hall, Virginia', died: '4 July 1831, New York',
    know: ['He was the third president to die on the Fourth of July.', 'Monrovia, the capital of Liberia, is named after him.'],
    remember: 'The Monroe Doctrine told Europe: hands off the Americas.',
  },
  'jq-adams-1': {
    text: 'John Quincy Adams, the sixth president, was the son of the second, John Adams. He got the job although another man, Andrew Jackson, had won more votes.',
    stories: [
      ['He becomes president without winning the most votes', 'Four men stood in 1824, and nobody got a majority. So the House of Representatives had to choose. Henry Clay, who had come fourth and led the House, gave his support to Adams, and was then made secretary of state. Jackson was furious, and called it a corrupt bargain. Adams spent four years with half of the country against him, and got very little done.'],
      ['He fights against slavery in Congress', 'Adams is the only president who went on to be elected to the House of Representatives, and was much better at it. For 17 years he fought against slavery. In 1841 he spoke in the Supreme Court for Africans who had taken over a slave ship, the Amistad, and won them their freedom. In 1848 he collapsed at his desk in the House, and died in the building.'],
    ],
    fits: 'Adams was the last president from the kind of rich, well-educated family that had led the country since independence. More and more ordinary white men could vote now, and in 1828 they threw him out for Jackson, a rough soldier from the frontier. American politics was never so polite again.',
    before: 'Secretary of state', vice: 'John C. Calhoun', born: '11 July 1767, Braintree, Massachusetts', died: '23 February 1848, Washington',
    know: ['He liked to swim naked in the Potomac early in the morning.', 'A photograph of him from 1843 is one of the oldest of any president.'],
  },
  'jackson-1': {
    text: 'Andrew Jackson, the seventh president, was a tough soldier from the frontier, and a hero to ordinary white Americans. He also drove Native Americans off their land.',
    stories: [
      ['A tough soldier becomes president', 'Jackson was an orphan at 14, and had a scar from a British officer whose boots he wouldn’t clean. In 1815 he beat the British at New Orleans, and was as famous as anyone in the country. He fought duels, and carried a bullet near his heart for the rest of his life. When he was sworn in, his supporters crowded into the White House and stood on the chairs in muddy boots.'],
      ['The Trail of Tears', 'In 1830 Jackson signed a law to move Native Americans to lands west of the Mississippi. The Cherokee, who had farms, a newspaper and a written constitution, went to the Supreme Court and won. He took no notice. In 1838, just after he left, soldiers marched some 16,000 of them west. About 4,000 died.'],
      ['He destroys the national bank', 'Jackson thought that the national bank worked for the rich, and he destroyed it. When South Carolina said that it could ignore the country’s laws, he threatened to send in the army, and it backed down.'],
    ],
    fits: 'Jackson made the president far more powerful, and his followers became the Democratic Party. South Carolina’s idea didn’t go away: in 1860 it was the first state to leave. Closing the bank helped to cause a crash, which hit the next president, his friend Martin Van Buren.',
    before: 'Senator for Tennessee', vice: 'John C. Calhoun, then Martin Van Buren', born: '15 March 1767, on the border of North and South Carolina', died: '8 June 1845, Nashville, Tennessee',
    know: ['A gunman tried to kill him in 1835, but both his pistols misfired, and Jackson went for him with his cane.', 'He killed a man in a duel in 1806.', 'He’s on the 20 dollar bill, though he hated paper money.'],
    remember: 'His nickname was Old Hickory, as he was as tough as the wood.',
  },
  'van-buren-1': {
    text: 'Martin Van Buren, the eighth president, was a small, well-dressed innkeeper’s son from New York who built the Democratic Party for Andrew Jackson, and was then blamed for a crash that Jackson had helped to cause.',
    stories: [
      ['He learns how to run a political party', 'Van Buren was the first president who was above all a politician. He had worked out how to run a party, with local branches, newspapers, parades and jobs for people who helped. It put Jackson into the White House in 1828, and in 1836 it put Van Buren there. He was so good at getting his way without seeming to that people called him the Little Magician.'],
      ['Banks fail and people lose their jobs', 'A few weeks after he took office, banks began to fail and hundreds of thousands of people lost their jobs. Van Buren believed that government shouldn’t interfere. His enemies called him Martin Van Ruin, and said that he ate off gold plates while people starved.'],
    ],
    fits: 'In 1840 the rival party, the Whigs, beat Van Buren using his own tricks: slogans, songs and huge rallies, all for an old soldier called William Henry Harrison. Later Van Buren turned against slavery, and ran again in 1848 for a new Free Soil party. He lost, but its ideas went into the Republican Party of Abraham Lincoln.',
    before: 'Vice president', vice: 'Richard Mentor Johnson', born: '5 December 1782, Kinderhook, New York', died: '24 July 1862, Kinderhook, New York',
    know: ['He’s the only president whose first language wasn’t English. He grew up speaking Dutch.', 'He was the first to be born a US citizen, and not a British subject.', 'He was nicknamed Old Kinderhook, which may have helped to spread the word “OK”.'],
  },
  'wh-harrison-1': {
    text: 'William Henry Harrison, the ninth president, had the shortest time in the job of anyone. He was dead in 31 days.',
    stories: [
      ['He fights the Shawnee at Tippecanoe', 'Harrison was the governor of the Indiana lands, and his job was to get them from the Native Americans. Tecumseh, a great Shawnee leader, was joining the tribes together to stop him. In 1811 Harrison attacked their town, near the Tippecanoe River, while Tecumseh was away. It made his name.'],
      ['How he won the election of 1840', 'In 1840 a newspaper sneered that he’d be happy with a barrel of cider in a log cabin. His party, the Whigs, turned it round. They handed out cider and pulled log cabins through the streets, and sold him as a simple man of the people. In fact he came from one of the richest families in Virginia.'],
      ['He makes a long speech and falls ill', 'On a cold March day in 1841 he spoke for nearly two hours, without a coat or hat. Three weeks later he fell ill. For years people said that he’d caught a chill. Doctors now think that it was more likely dirty water at the White House.'],
    ],
    fits: 'Nobody had died in the job before, and the Constitution wasn’t clear about what should happen next. The vice president, John Tyler, decided that for them. Harrison’s grandson Benjamin was president 48 years later.',
    before: 'Ambassador to Colombia, then retired', vice: 'John Tyler', born: '9 February 1773, Charles City County, Virginia', died: '4 April 1841, the White House',
  },
  'tyler-1': {
    text: 'John Tyler, the tenth president, was the first to get the job because somebody had died. He had been vice president for a month.',
    stories: [
      ['The first vice president to take over', 'When William Henry Harrison died in April 1841, some people thought that Tyler should only be an acting president. He said no: he was the president, and he sent back letters that didn’t call him that. Every vice president since has followed his example, and in 1967 the rule was put in the Constitution. His enemies called him His Accidency, because he was president only by accident.'],
      ['His own party throws him out', 'The Whigs had chosen Tyler as Harrison’s running mate just to win votes in the South. He didn’t agree with them about much. When he stopped their plans for a new national bank, nearly all of his cabinet resigned on the same day, and they threw him out of the party.'],
      ['He brings Texas into the United States', 'With nothing left to lose, Tyler worked to bring in Texas, which had broken away from Mexico and had slavery. He signed the bill three days before he left.'],
    ],
    fits: 'Texas led straight to war with Mexico under the next president, James K. Polk, and to a fight about slavery in the lands that were won. When the Civil War came, 16 years later, Tyler took the side of the South. He’s the only president whose death Washington didn’t officially mark.',
    before: 'Vice president', vice: 'Nobody', born: '29 March 1790, Charles City County, Virginia', died: '18 January 1862, Richmond, Virginia',
    know: ['He had 15 children, more than any other president. One of his grandsons lived until 2025.'],
  },
  'polk-1': {
    text: 'James K. Polk, the 11th president, promised to do four big things in four years and then go home. He did all of them, and took the United States to the Pacific Ocean.',
    stories: [
      ['Hardly anyone had heard of him', '“Who is James K. Polk?” his opponents asked in the election of 1844. The Democrats couldn’t agree on anyone famous, and picked him instead. He said that he’d lower taxes on imports, set up an independent treasury, settle the border of Oregon with Britain, and get California.'],
      ['War with Mexico', 'Mexico wouldn’t sell California. So Polk sent soldiers into land that both countries claimed. When they were fired on, he told Congress that American blood had been shed on American soil. A young congressman, Abraham Lincoln, asked him to show the exact spot. The Americans took Mexico City in 1847, and Mexico had to give up about half of its land.'],
    ],
    fits: 'Many Americans believed that it was their “manifest destiny” to fill the continent, and Polk made it happen. But each new piece of land raised the same question: slave or free? It was the road to the Civil War. Polk worked so hard that he died about three months after he left. General Zachary Taylor, a hero of his war, took over.',
    before: 'Governor of Tennessee', vice: 'George M. Dallas', born: '2 November 1795, Pineville, North Carolina', died: '15 June 1849, Nashville, Tennessee',
    know: ['The country grew by about a third in his four years, and reached the Pacific.', 'Gold was found in California in 1848, days before Mexico gave it up.'],
  },
  'taylor-1': {
    text: 'Zachary Taylor, the 12th president, was a general who had never voted in his life. He died after 16 months, just as the country was coming close to splitting.',
    stories: [
      ['A general who dressed like a farmer', 'Taylor had been a soldier for 40 years. He wore old farm clothes and a straw hat, and new recruits took him for a peasant. In the war with Mexico he beat an army four times the size of his at Buena Vista. Both parties wanted him to stand for president, and the Whigs got him.'],
      ['He warns the South not to rebel', 'Gold had been found in California, and thousands of people had rushed there. It wanted to be a state without slavery. Southern leaders talked about leaving the Union. Taylor owned over 100 slaves himself, but he told them that if they rebelled he’d lead the army and hang them.'],
      ['He dies after a hot Fourth of July', 'On 4 July 1850 he sat for hours in the heat, and then ate a lot of cherries and iced milk. Five days later he was dead, probably of a stomach infection.'],
    ],
    fits: 'Taylor might have faced down the South ten years before Lincoln did. His vice president, Millard Fillmore, went the other way and made a deal, the Compromise of 1850. It put off the war, and gave the North time to grow stronger.',
    before: 'Major general in the army', vice: 'Millard Fillmore', born: '24 November 1784, Barboursville, Virginia', died: '9 July 1850, the White House',
    know: ['His body was dug up in 1991 to see if he’d been poisoned with arsenic. He hadn’t.'],
  },
  'fillmore-1': {
    text: 'Millard Fillmore, the 13th president, took over when Zachary Taylor died, and signed a deal over slavery that made almost everyone angry.',
    stories: [
      ['He grows up poor', 'Fillmore was one of the few presidents who really did grow up poor in a log cabin. He was bound as a boy to a cloth maker, and bought his freedom for 30 dollars. He fell in love with his teacher, Abigail Powers, and married her.'],
      ['A deal over slavery', 'California came in as a free state, and the South got something in return: the Fugitive Slave Act. People in the North now had to help to catch anyone who had escaped, and could be sent to prison if they didn’t. It turned many who had never thought much about slavery against it. One, Harriet Beecher Stowe, wrote Uncle Tom’s Cabin.'],
    ],
    fits: 'Fillmore thought that he had saved the country. In fact he had only put off the Civil War by ten years. His own party, the Whigs, wouldn’t choose him again, and soon fell to pieces, the last party but the Democrats and Republicans to have a president. In 1856 he stood for the Know Nothings, who were against immigrants, and won one state.',
    before: 'Vice president', vice: 'Nobody', born: '7 January 1800, Moravia, New York', died: '8 March 1874, Buffalo, New York',
    know: ['He sent Commodore Perry to open up trade with Japan.', 'He and his wife set up the first permanent library in the White House.'],
  },
  'pierce-1': {
    text: 'Franklin Pierce, the 14th president, was a charming man from New Hampshire whose decisions pushed the country towards civil war. He came to the job in terrible grief.',
    stories: [
      ['His son is killed in a train crash', 'Pierce and his wife Jane had already lost two sons. In January 1853, two months before he took office, their train came off the rails. Their last child, Bennie, who was 11, was killed in front of them. Jane thought that it was God’s price for the presidency. She spent much of her time in the White House upstairs, writing letters to her dead boy.'],
      ['Fighting over slavery in Kansas', 'In 1820 a line had been drawn across the west, with no slavery north of it. In 1854 Pierce signed a law that wiped it out, and let the settlers in Kansas and Nebraska vote on it for themselves. People from both sides rushed into Kansas with guns. About 200 died, and John Brown and his sons dragged five supporters of slavery from their homes and killed them.'],
    ],
    fits: 'Pierce hoped that it would settle the question. Instead a new party was formed to stop slavery from spreading: the Republicans. His own party, the Democrats, wouldn’t have him again, and chose James Buchanan, who had been safely abroad.',
    before: 'Lawyer and army officer', vice: 'William R. King', born: '23 November 1804, Hillsborough, New Hampshire', died: '8 October 1869, Concord, New Hampshire',
    know: ['His vice president died after six weeks and never got to Washington.'],
  },
  'buchanan-1': {
    text: 'James Buchanan, the 15th president, stood by as the United States broke apart. He’s often called the worst American president of all.',
    stories: [
      ['The court case of Dred Scott', 'Two days after Buchanan took office in 1857, the Supreme Court ruled on Dred Scott, an enslaved man who had lived in free states and asked for his freedom. It said that Black people could never be citizens, and that Congress couldn’t ban slavery in new lands. Buchanan had secretly pushed one of the judges to agree. He thought that it would end the argument. The North was outraged.'],
      ['The southern states leave, and he does nothing', 'In November 1860 Abraham Lincoln, a Republican, was elected. By the time he took over the following March, seven southern states had left. Buchanan told them that they had no right to go, and that he had no right to stop them. They took forts and guns that belonged to the government.'],
    ],
    fits: 'On his last day Buchanan is said to have told Lincoln: “If you are as happy in entering the White House as I shall feel on returning to Wheatland, you are a happy man.” Wheatland was his home. The war began five weeks later.',
    before: 'Ambassador to Britain', vice: 'John C. Breckinridge', born: '23 April 1791, Cove Gap, Pennsylvania', died: '1 June 1868, Lancaster, Pennsylvania',
    know: ['His niece, Harriet Lane, was his hostess at the White House.', 'He’s the only president from Pennsylvania, though Joe Biden was born there.'],
  },
  'lincoln-1': {
    text: 'Abraham Lincoln, the 16th president, led the North to victory in the Civil War, kept the United States together and ended slavery. He was murdered just as he’d won.',
    stories: [
      ['From a log cabin to the White House', 'Lincoln was born in a one-room cabin in Kentucky, and had about a year of school. He taught himself law from borrowed books. In 1858 he argued over slavery with a famous senator, Stephen Douglas, in front of huge crowds. “A house divided against itself cannot stand,” he said. In 1860 he won, without a single vote in most of the South.'],
      ['The Civil War and the end of slavery', 'Eleven southern states left, and in April 1861 they fired on Fort Sumter. At first Lincoln said that he was fighting only to save the Union. On 1 January 1863 he declared that all slaves in the rebel states were free, and nearly 200,000 Black men joined his forces. At Gettysburg he spoke for two minutes about “government of the people, by the people, for the people”.'],
      ['Lincoln is murdered at the theatre', 'On 9 April 1865 the southern general Robert E. Lee surrendered. Five days later Lincoln went to see a comedy. John Wilkes Booth, a famous actor who supported the South, slipped into his box and shot him in the back of the head. He died in the morning, in a boarding house over the road.'],
    ],
    fits: 'The war had killed at least 620,000 people. That December slavery was banned everywhere, by the 13th Amendment. Lincoln had wanted to be gentle with the South and fair to the people he’d freed. His vice president, Andrew Johnson, wasn’t fair to them, and the struggle went on for another century, until Martin Luther King led the campaign for equal rights in the 1950s and 1960s, and after.',
    before: 'Lawyer in Illinois, and once a congressman', vice: 'Hannibal Hamlin, then Andrew Johnson', born: '12 February 1809, Hodgenville, Kentucky', died: '15 April 1865, Washington',
    know: ['He was the tallest president, at 6 feet 4 inches.', 'He was a good wrestler when he was young.'],
  },
  'a-johnson-1': {
    text: 'Andrew Johnson, the 17th president, took over when Abraham Lincoln was shot. He let the white South have its way again, and was the first president to be put on trial by Congress.',
    stories: [
      ['A tailor who became vice president', 'Johnson never went to school. He was bound to a tailor as a boy, and ran away. His wife Eliza taught him to write properly. He was the only senator from the South who stayed loyal in the Civil War, so Lincoln made him his running mate, to show that the country could come together.'],
      ['He pardons the leaders of the South', 'Johnson pardoned thousands of Southern leaders. Their states soon passed Black Codes, laws that kept freed people working for their old masters. Johnson tried to stop Congress from giving them rights. It overruled him 15 times, and made Black people citizens in the 14th Amendment.'],
      ['He keeps his job by one vote', 'In 1868 Congress impeached him, officially for sacking his secretary of war. The Senate needed two thirds to remove him, and fell short by one. A young senator from Kansas, Edmund Ross, voted for him against his own party.'],
    ],
    fits: 'Johnson’s four years threw away the best chance to rebuild the South fairly. Ulysses S. Grant, the general who had won the war, had to send soldiers to protect Black voters. Johnson was elected to the Senate again in 1875, and went back to the men who had tried him, with flowers on his desk.',
    before: 'Vice president', vice: 'Nobody', born: '29 December 1808, Raleigh, North Carolina', died: '31 July 1875, Elizabethton, Tennessee',
    know: ['He was drunk when he was sworn in as vice president.', 'His government bought Alaska from Russia in 1867.'],
  },
  'grant-1': {
    text: 'Ulysses S. Grant, the 18th president, was the general who won the Civil War for the North. As president he fought the Ku Klux Klan, and trusted too many crooks.',
    stories: [
      ['From failure to general', 'Before the war Grant had left the army, some said for drinking, and failed at farming and selling firewood. By 1861 he was working in his father’s leather shop. Four years later he commanded every Union army. When the southern general Robert E. Lee surrendered to him, Grant let his men keep their horses for the spring ploughing.'],
      ['He fights the Ku Klux Klan', 'In the South the Ku Klux Klan was murdering Black people who tried to vote. Grant sent troops, had thousands arrested, and broke it for a generation. For a few years there were Black congressmen and senators.'],
      ['His friends take bribes', 'Grant was honest himself. But men close to him took bribes and stole taxes on whiskey, and he stood up for them too long. A money panic in 1873 cost millions of people their work.'],
    ],
    fits: 'For a long time he was called one of the worst presidents, partly by writers who took the side of the South. He’s now thought much better of. The North was getting tired of the fight, though, and under the next president, Rutherford B. Hayes, it gave up.',
    before: 'Head of the army', vice: 'Schuyler Colfax, then Henry Wilson', born: '27 April 1822, Point Pleasant, Ohio', died: '23 July 1885, Wilton, New York',
    know: ['He finished his memoirs days before he died, to save his family from debt. They’re thought to be the best by any president.', 'He was once stopped for driving his horses too fast in Washington.', 'He’s on the 50 dollar bill.'],
    remember: 'He’s buried in Grant’s Tomb, in New York.',
  },
  'hayes-1': {
    text: 'Rutherford B. Hayes, the 19th president, got the job through a deal, after the most disputed election in American history. The price was paid by Black people in the South.',
    stories: [
      ['An election that nobody could agree on', 'In 1876 Samuel Tilden, a Democrat, got about 250,000 more votes than Hayes, a Republican. But three southern states each sent in two different results. Congress set up a group of 15 to decide, and it voted eight to seven for Hayes, along party lines. He was settled on two days before he was due to start. His enemies called him Rutherfraud.'],
      ['He takes the soldiers out of the South', 'The Democrats agreed not to fight it. In return, it’s thought, Hayes took away the last soldiers who were protecting freed people in the South. He believed promises that their rights would be respected. They weren’t.'],
      ['No alcohol at the White House', 'Hayes was honest, and tried to stop jobs from being handed out as favours. There was no alcohol at the White House, and his wife Lucy started the custom of rolling eggs on its lawn at Easter.'],
    ],
    fits: 'The southern states soon stopped Black people from voting, and passed laws to keep them apart from white people. That lasted until the 1960s. Hayes had promised to serve only one term, and James A. Garfield followed him.',
    before: 'Governor of Ohio', vice: 'William A. Wheeler', born: '4 October 1822, Delaware, Ohio', died: '17 January 1893, Fremont, Ohio',
    know: ['He had the first telephone in the White House.'],
  },
  'garfield-1': {
    text: 'James A. Garfield, the 20th president, was one of the most gifted people to have the job. He was shot after four months, and killed as much by his doctors as by the bullet.',
    stories: [
      ['From a poor boy to president', 'Garfield was the last president born in a log cabin. As a boy he drove the horses that pulled canal boats. He worked as a college cleaner, and was running the place at 26. He could speak to crowds in German as well as English. In 1880 he went to his party’s meeting to speak for somebody else, and after 36 votes they chose him.'],
      ['He is shot by a man who wanted a job', 'Charles Guiteau, who was mentally ill, thought that a speech he’d written had won the election, and that he should be sent to Paris as consul. When nobody agreed, he bought a gun with a pretty handle, because it would look good in a museum. On 2 July 1881 he shot Garfield at a railway station in Washington.'],
      ['His doctors make things worse', 'Doctors poked about in the wound without washing their hands. Many Americans didn’t believe in germs yet. Alexander Graham Bell, who had invented the telephone, tried to find the bullet with a metal detector, but the bed had metal springs. Garfield died of infection after 11 weeks.'],
    ],
    fits: 'Garfield’s death shocked people into changing how government jobs were given out. The man who did it was the last one anyone expected: Garfield’s vice president, Chester A. Arthur. It took a third murder, William McKinley’s, before presidents got proper guards.',
    before: 'Congressman for Ohio', vice: 'Chester A. Arthur', born: '19 November 1831, Moreland Hills, Ohio', died: '19 September 1881, Elberon, New Jersey',
    know: ['He came up with his own proof of Pythagoras’s theorem.'],
  },
  'arthur-1': {
    text: 'Chester A. Arthur, the 21st president, had spent his life in crooked politics. When James A. Garfield was murdered and he had to take over, he turned out to be honest.',
    stories: [
      ['He worked for a corrupt party boss', 'Arthur ran the customs house in New York, which handled most of the country’s trade. He gave the jobs there to friends of the party boss, Roscoe Conkling, and they paid part of their wages to the party. President Hayes sacked him. He was made vice president only to please Conkling, and nobody thought that it would matter.'],
      ['Letters from a stranger tell him to be honest', 'While Garfield lay dying, a woman called Julia Sand, who couldn’t leave her room, wrote to Arthur. “Great emergencies awaken generous traits,” she told him. “Reform!” He kept all of her 23 letters, and once turned up at her house to see her. In 1883 he signed the Pendleton Act, and people had to pass exams for government jobs.'],
    ],
    fits: '“He has done well by not doing anything bad,” one paper said. His party never forgave him, and picked someone else for the next election. He was already dying of a kidney disease, which he kept secret, and had his papers burned. Grover Cleveland, a Democrat, won.',
    before: 'Vice president', vice: 'Nobody', born: '5 October 1829, Fairfield, Vermont', died: '18 November 1886, New York',
    know: ['He was said to own 80 pairs of trousers, and to change several times a day.', 'He signed the law of 1882 that kept Chinese workers out.'],
  },
  'cleveland-1': {
    text: 'Grover Cleveland was the 22nd president, and later the 24th as well. He was a big, stubborn, honest man, and the first Democrat to win for 28 years.',
    stories: [
      ['He admits that he may have a child', 'Cleveland had gone from mayor of Buffalo to president in three years, because he couldn’t be bought. In the election of 1884 a newspaper said that he had a child with a woman he hadn’t married. He told his friends: “Tell the truth.” His opponents chanted “Ma, Ma, where’s my Pa?” When he won, his supporters added: “Gone to the White House, ha, ha, ha!”'],
      ['He refuses to spend public money', 'Cleveland used his power to stop laws more than all the presidents before him together. He refused hundreds of pensions for old soldiers that he thought were false, and seeds for farmers in a drought, because he said that people should support the government and not the other way round.'],
      ['He gets married in the White House', 'In 1886 he married Frances Folsom in the White House. She was 21 and he was 49, and the daughter of his late friend. The whole country was mad about her.'],
    ],
    fits: 'Cleveland wanted to cut the taxes on imported goods, and big business was against it. In 1888 he won more votes than Benjamin Harrison, but lost in the electoral college. Frances told the staff to look after the furniture, because they’d be back in four years. She was right.',
    before: 'Governor of New York', vice: 'Thomas A. Hendricks', born: '18 March 1837, Caldwell, New Jersey', died: '24 June 1908, Princeton, New Jersey',
    know: ['The Statue of Liberty was unveiled by him in 1886.', 'As a sheriff he had hanged two men himself.'],
  },
  'b-harrison-1': {
    text: 'Benjamin Harrison, the 23rd president, was the grandson of William Henry Harrison, the ninth. He came between Grover Cleveland’s two terms.',
    stories: [
      ['A cold man who gave warm speeches', 'Harrison was a lawyer from Indiana who had been a general in the Civil War. He could move a crowd to tears with a speech, and then freeze each person in it as they shook his hand. In 1888 Cleveland got about 90,000 more votes, but Harrison won the big states, and so the election.'],
      ['He spends a billion dollars', 'In his time Congress spent a billion dollars for the first time, much of it on pensions and new warships. He signed the Sherman Act, the first law against companies that crushed all their rivals. It was hardly used until Theodore Roosevelt. Six new states joined, more than under anybody since Washington.'],
      ['The killing at Wounded Knee', 'In December 1890 soldiers killed between 150 and 300 Lakota people, many of them women and children, at Wounded Knee in South Dakota. It’s seen as the end of the wars against Native Americans.'],
    ],
    fits: 'Prices had gone up under high import taxes, and voters blamed him. His wife Caroline was dying during the election of 1892, and he stopped campaigning. Cleveland did too, out of respect, and beat him easily.',
    before: 'Senator for Indiana', vice: 'Levi P. Morton', born: '20 August 1833, North Bend, Ohio', died: '13 March 1901, Indianapolis, Indiana',
    know: ['Electric lights were put into the White House in his time, but he and his wife were afraid to touch the switches.', 'The six new states were North and South Dakota, Montana, Washington, Idaho and Wyoming.'],
    remember: 'He came between the two terms of Grover Cleveland.',
  },
  'cleveland-2': {
    text: 'Grover Cleveland came back in 1893 as the 24th president, the first to return after losing. His second term was much harder than his first.',
    stories: [
      ['Banks fail in 1893', 'Weeks before he took over, a big railway company went bankrupt. Hundreds of banks followed. Cleveland thought that it wasn’t the government’s job to help people without work. Jacob Coxey led a march of unemployed men to Washington, and was arrested for walking on the grass. To keep up the country’s gold, Cleveland had to go to the richest banker, J. P. Morgan.'],
      ['A secret operation on a yacht', 'In the middle of it he found a lump in his mouth. If people knew that he had cancer, there might be a worse panic. So he said that he was going fishing. On a friend’s yacht doctors took out part of his jaw through his mouth, so that there’d be no scar, and gave him a rubber one. The truth didn’t come out for 24 years.'],
      ['The army ends a railway strike', 'In 1894 railway workers near Chicago stopped work over cuts to their pay, and trains halted across half of the country. Cleveland sent in the army, and about 30 people were killed.'],
    ],
    fits: 'By the end his own party had turned against him. It chose William Jennings Bryan, who spoke for poor farmers, and lost to William McKinley. Nobody else came back after losing until Donald Trump in 2025.',
    before: 'Lawyer in New York', vice: 'Adlai Stevenson', born: '18 March 1837, Caldwell, New Jersey', died: '24 June 1908, Princeton, New Jersey',
    know: ['His last words are said to have been “I have tried so hard to do right”.'],
  },
  'mckinley-1': {
    text: 'William McKinley, the 25th president, took the United States into a war with Spain and made it a power overseas. He was shot by an anarchist soon after he’d been elected again.',
    stories: [
      ['War with Spain over Cuba', 'Cuba was fighting for freedom from Spain. In February 1898 an American warship, the Maine, blew up in Havana harbour. Newspapers blamed Spain, though it was probably an accident. McKinley had seen the dead piled up in the Civil War, and didn’t want to fight, but he gave way. It was over in under four months.'],
      ['The United States takes the Philippines', 'America came out of it with Puerto Rico, Guam and the Philippines, and took Hawaii too. The people of the Philippines wanted to be independent, and fought back. At least 200,000 of them died, mostly of hunger and disease. Mark Twain was one of the Americans who thought that it was a disgrace.'],
      ['He is shot in Buffalo', 'On 6 September 1901 McKinley was shaking hands at an exhibition. Leon Czolgosz had a gun wrapped in a handkerchief. McKinley saw the crowd beating him, and said: “Go easy on him, boys.” He seemed to be getting better, and died eight days later.'],
    ],
    fits: 'McKinley’s old vice president had died, and the party had filled the place with a noisy war hero, Theodore Roosevelt, partly to keep him quiet. One of its leaders had warned them that there was “only one life between that madman and the presidency”. When McKinley died, Roosevelt became president.',
    before: 'Governor of Ohio', vice: 'Garret Hobart, then Theodore Roosevelt', born: '29 January 1843, Niles, Ohio', died: '14 September 1901, Buffalo, New York',
    know: ['He gave his lucky red carnation to a little girl just before he was shot.', 'The Alaskan mountain Denali was long called after him, and its official name was changed back in 2025.'],
  },
  't-roosevelt-1': {
    text: 'Theodore Roosevelt, the 26th president, was the youngest ever, at 42. He took over when William McKinley was shot, and filled the job with more energy than it had ever seen.',
    stories: [
      ['A weak boy becomes a war hero', 'Roosevelt was a sickly boy from a rich New York family who built himself up with boxing and climbing. In 1884 his wife and his mother died on the same day, and he went off to be a cowboy in Dakota. He came back to run the New York police, and in 1898 led a band of volunteers, the Rough Riders, up a hill in Cuba. It made him a hero.'],
      ['He takes on big companies and protects wild land', 'Roosevelt took giant companies to court, and in 1902 made mine owners settle a strike. After a novel showed what went into sausages, he signed laws on clean food. He protected about 230 million acres of forest and wild land, among them the Grand Canyon.'],
      ['He builds the Panama Canal and wins a peace prize', 'When Colombia wouldn’t let him build a canal in Panama, he backed a revolt there and got a deal with the new country. He sent the navy round the world, to show it off. For getting Russia and Japan to make peace, he was the first American to win a Nobel Prize.'],
    ],
    fits: 'Roosevelt made the president the centre of American politics, and showed that government could stand up to big business. He handed over to his friend William Howard Taft in 1909, regretted it, and ran against him in 1912. His distant cousin Franklin learned a lot from him.',
    before: 'Vice president', vice: 'Charles W. Fairbanks, from 1905', born: '27 October 1858, New York', died: '6 January 1919, Oyster Bay, New York',
    know: ['The teddy bear is named after him. He had refused to shoot a bear that was tied up.', 'He was shot in the chest in 1912, and finished his speech before he went to hospital.', '“Speak softly and carry a big stick” was his motto.'],
  },
  'taft-1': {
    text: 'William Howard Taft, the 27th president, never really wanted the job. He would rather have been a judge, and in the end he was.',
    stories: [
      ['Theodore Roosevelt chooses him', 'Taft was a large, kind, clever lawyer who had run the Philippines well for President McKinley. Theodore Roosevelt picked him to carry on his work. His wife, Nellie, had wanted to live in the White House since she was a girl. She had Washington’s cherry trees planted. Taft called it “the lonesomest place in the world”.'],
      ['The two friends quarrel', 'Taft took twice as many big companies to court as Roosevelt had. But he had none of his flair, and he sacked a man who looked after the forests, a friend of Roosevelt’s. Roosevelt came back from hunting in Africa, called him a “fathead”, and set up a party of his own. Taft was seen after one of the rows with his head in his hands, crying.'],
    ],
    fits: 'The two of them split the Republican vote in 1912, and so Woodrow Wilson, a Democrat, won easily. Taft came third, and won only two states. In 1921 he was made Chief Justice, head of the Supreme Court, and was as happy as could be. “I don’t remember that I ever was president,” he wrote.',
    before: 'Secretary of war', vice: 'James S. Sherman', born: '15 September 1857, Cincinnati, Ohio', died: '8 March 1930, Washington',
    know: ['He was the heaviest president, at over 300 pounds.', 'He was the first to throw the opening pitch at a baseball game.'],
  },
  'wilson-1': {
    text: 'Woodrow Wilson, the 28th president, took the United States into the First World War, and tried to build a lasting peace afterwards. His own country turned it down.',
    stories: [
      ['A professor becomes president', 'Wilson was the son of a minister in the South, and ran Princeton University before he went into politics. He set up the central bank, brought in income tax and banned most child labour. He also let his ministers separate Black and white people in government offices, and showed a film that praised the Ku Klux Klan at the White House.'],
      ['America joins the First World War', 'Wilson was elected again in 1916 with the slogan “He kept us out of war”. Then German submarines began to sink American ships, and Germany was caught offering Mexico part of the United States. In April 1917 he declared war, so that the world could “be made safe for democracy”. Two million Americans went to France.'],
      ['The League of Nations, and a stroke', 'Huge crowds cheered him in Paris in 1919. He got a League of Nations, in which countries would settle quarrels by talking. But the Senate wouldn’t join. He set off by train to win people over, and collapsed. A stroke left him half paralysed. For months his wife Edith decided what he saw, and hid how ill he was.'],
    ],
    fits: 'The League was weak without America, and couldn’t stop Hitler. After the next war Franklin Roosevelt and Harry Truman did better with the United Nations. In 1920 people were tired of great causes, and voted for Warren G. Harding, who promised them a quiet life.',
    before: 'Governor of New Jersey', vice: 'Thomas R. Marshall', born: '28 December 1856, Staunton, Virginia', died: '3 February 1924, Washington',
    know: ['He had been head of Princeton University, and is the only president with a PhD.', 'Women won the vote across the country in 1920, near the end of his time.'],
  },
  'harding-1': {
    text: 'Warren G. Harding, the 29th president, was a friendly newspaper owner who was very popular while he was alive. After he died, it came out how much his friends had stolen.',
    stories: [
      ['How he was chosen', 'Harding ran a paper in the small town of Marion, Ohio. In 1920 the Republicans couldn’t agree, and picked him late at night in a smoke-filled room. He promised “normalcy” after the war, and got about 60 per cent of the vote. It was the first election in which women all over the country could take part.'],
      ['His friends steal from the government', 'Harding made some good choices, but also brought his poker friends. One stole from hospitals for soldiers. His interior minister, Albert Fall, took bribes to let oil companies drill at Teapot Dome in Wyoming, and was the first cabinet minister to go to prison. “I have no trouble with my enemies,” Harding told a reporter. “But my friends, they’re the ones that keep me walking the floor nights!”'],
    ],
    fits: 'Harding died suddenly in San Francisco in August 1923, probably of a heart attack, before most of it was known. Millions stood by the tracks to see his funeral train. Calvin Coolidge, who was as quiet as Harding was jolly, cleaned things up. Teapot Dome was the worst scandal in American politics until Watergate.',
    before: 'Senator for Ohio', vice: 'Calvin Coolidge', born: '2 November 1865, Blooming Grove, Ohio', died: '2 August 1923, San Francisco',
    know: ['He had a daughter with his lover Nan Britton, which a DNA test proved in 2015.', 'He played poker twice a week, and is said to have gambled away a set of White House china.'],
  },
  'coolidge-1': {
    text: 'Calvin Coolidge, the 30th president, hardly spoke and did as little as he could. In the booming 1920s that was what people wanted.',
    stories: [
      ['He becomes president in the middle of the night', 'Coolidge was made vice president after he stopped a police strike in Boston. In August 1923 he was staying at his father’s farm in Vermont, which had no electricity. In the middle of the night a messenger came to say that Warren G. Harding was dead. His father, a local official, swore him in by an oil lamp. Then he went back to bed.'],
      ['A president who said little', '“The business of America is business” is how people remember his ideas. He cut taxes and spending. Radios, cars and fridges were selling as never before, and jazz was everywhere. He signed a law in 1924 that kept out most people from southern Europe and Asia, and another that made all Native Americans citizens. He slept about 11 hours a day.'],
      ['The death of his son', 'In 1924 his son Calvin, who was 16, got a blister playing tennis in shoes without socks. It became infected, and he died within a week. “When he went, the power and the glory of the presidency went with him,” Coolidge wrote.'],
    ],
    fits: 'In 1927 he handed reporters slips of paper that said he didn’t choose to run again. He left in March 1929. Seven months later the stock market crashed, and people wondered whether he should have done something. When she heard that he was dead, the writer Dorothy Parker joked about how quiet he had been, and asked: “How could they tell?”',
    before: 'Vice president', vice: 'Charles G. Dawes, from 1925', born: '4 July 1872, Plymouth Notch, Vermont', died: '5 January 1933, Northampton, Massachusetts',
    know: ['A guest once bet she could get more than two words out of him. “You lose,” he said.', 'He had a pet raccoon called Rebecca.'],
    remember: 'His nickname was Silent Cal.',
  },
  'hoover-1': {
    text: 'Herbert Hoover, the 31st president, was famous for feeding the hungry. Then the Great Depression came, and his name came to mean hunger.',
    stories: [
      ['He feeds millions of hungry people', 'Hoover was an orphan at nine who made a fortune in mining, from Australia to China. In the First World War he organised food for ten million people in Belgium, and then for much of Europe. Nobody seemed better prepared to be president. “We in America today are nearer to the final triumph over poverty than ever before,” he said in 1928.'],
      ['The Great Depression', 'In October 1929 the price of shares collapsed. Banks failed, factories shut, and by 1933 one worker in four had no job. Hoover did more than any president had before him, but thought that giving money straight to people would ruin their character. Those who lost their homes lived in shacks they called Hoovervilles.'],
      ['Old soldiers are driven out of Washington', 'In 1932 about 20,000 old soldiers camped in Washington to ask for a bonus that they’d been promised. General Douglas MacArthur drove them out with tanks and tear gas and burned their huts. The pictures finished Hoover.'],
    ],
    fits: 'Franklin D. Roosevelt beat him by a landslide. Hoover lived for 31 more years. After the Second World War Harry Truman asked for his help, and he fed Europe again.',
    before: 'Secretary of commerce', vice: 'Charles Curtis', born: '10 August 1874, West Branch, Iowa', died: '20 October 1964, New York',
    know: ['He and his wife spoke Mandarin when they didn’t want to be overheard.', 'The Hoover Dam is named after him, but the vacuum cleaner isn’t.'],
  },
  'f-roosevelt-1': {
    text: 'Franklin D. Roosevelt, the 32nd president, led the United States through the Great Depression and nearly all of the Second World War. He won four elections, more than anybody else.',
    stories: [
      ['He loses the use of his legs', 'Roosevelt was rich, handsome and a distant cousin of President Theodore Roosevelt. In 1921, when he was 39, he woke up one morning and couldn’t move his legs. He never walked again without help. He learned to seem to, with steel braces and his son’s arm. His wife, Eleanor, kept his name alive in politics, and became a great campaigner herself.'],
      ['The New Deal', 'Roosevelt took over in March 1933, with banks closing everywhere. “The only thing we have to fear is fear itself,” he said. In 100 days he reopened the banks and put people to work on roads, dams and forests. Later came old-age pensions and rights for trade unions. He explained it all on the radio, as if he were in your kitchen.'],
      ['The Second World War', 'Roosevelt helped Britain as much as he could while America was neutral. When Japan attacked Pearl Harbor in December 1941 he went to war, and planned it with Winston Churchill and the Soviet leader, Joseph Stalin. He also put about 120,000 Japanese Americans in camps, and set scientists to work on an atomic bomb.'],
    ],
    fits: 'Roosevelt died on 12 April 1945, less than a month before Germany surrendered. Because of him, Americans expect the government to help in hard times, and his United Nations still meets in New York. In 1951 the law was changed so that nobody could be elected more than twice again. Harry Truman had to finish the war.',
    before: 'Governor of New York', vice: 'John Nance Garner, Henry A. Wallace, then Harry S. Truman', born: '30 January 1882, Hyde Park, New York', died: '12 April 1945, Warm Springs, Georgia',
    know: ['Theodore Roosevelt was his fifth cousin, and his wife Eleanor’s uncle.'],
  },
  'truman-1': {
    text: 'Harry S. Truman, the 33rd president, took over when Franklin Roosevelt died. In his first four months he had to decide whether to use the atomic bomb.',
    stories: [
      ['He takes over with no warning', 'Truman told reporters that he felt as if the moon, the stars and all the planets had fallen on him. He was a farmer’s son from Missouri who had failed as a hat seller, and never went to university. He’d been vice president for 82 days, and Roosevelt had told him almost nothing. He learned about the bomb only after he was sworn in.'],
      ['The atomic bombs on Japan', 'In August 1945 American planes dropped one bomb on Hiroshima and another on Nagasaki. At least 150,000 people were killed, and Japan surrendered. Truman always said that it had saved lives by ending the war. People have argued about it ever since.'],
      ['The Cold War begins', 'The Soviet Union was taking control of eastern Europe. Truman promised to help any free country that was threatened. He paid billions to rebuild western Europe under the Marshall Plan, flew food into Berlin when it was cut off, and helped to set up NATO. In 1950 he sent troops to stop communist North Korea from taking the South.'],
    ],
    fits: 'The world that Truman made, with America and its allies facing the Soviet Union, lasted for 40 years. He was very unpopular when he left, with the war in Korea stuck. Dwight Eisenhower won by promising to end it. Historians now put Truman among the best.',
    before: 'Vice president', vice: 'Alben W. Barkley, from 1949', born: '8 May 1884, Lamar, Missouri', died: '26 December 1972, Kansas City, Missouri',
    know: ['A sign on his desk said “The buck stops here”.', 'A newspaper printed “Dewey Defeats Truman” on the night he won in 1948.', 'The S in his name didn’t stand for anything.', 'He ended the separation of black and white soldiers in the forces.'],
  },
  'eisenhower-1': {
    text: 'Dwight D. Eisenhower, the 34th president, known as Ike, was the general who had beaten Hitler in the west. He gave the country eight mostly calm years.',
    stories: [
      ['The general who planned D-Day', 'Eisenhower came from a poor family in Kansas. In the Second World War he commanded the Allied armies in Europe, and his real skill was getting proud generals to work together. Before D-Day he wrote a note taking all the blame in case it failed. Both parties wanted him to stand for president.'],
      ['Peace in Korea, and new motorways', 'Eisenhower ended the war in Korea within six months. He built the interstate highways, partly from what he’d seen in Germany. The CIA helped to overthrow governments in Iran and Guatemala. When the Soviet Union put Sputnik into space in 1957, he set up NASA.'],
      ['He sends soldiers to protect Black pupils', 'In 1954 the Supreme Court said that Black and white children must be allowed to go to the same schools. In 1957 the governor of Arkansas used soldiers to keep nine Black pupils out of a school in Little Rock. Eisenhower sent paratroopers to walk them in.'],
    ],
    fits: 'As he left, in January 1961, he warned people about the power of the army and the companies that made its weapons, which was surprising from a general. He was then the oldest man to have been president, at 70. The next was the youngest ever elected, John F. Kennedy.',
    before: 'Head of NATO’s forces', vice: 'Richard Nixon', born: '14 October 1890, Denison, Texas', died: '28 March 1969, Washington',
    know: ['His slogan was “I Like Ike”.', 'He had a putting green made at the White House.'],
  },
  'kennedy-1': {
    text: 'John F. Kennedy, the 35th president, known as JFK, was young, handsome and full of hope. He kept the world out of a nuclear war, and was murdered after less than three years.',
    stories: [
      ['He wins a debate on television', 'Kennedy came from a rich Irish Catholic family in Boston, and was a hero of the war at sea in the Pacific. In 1960 he debated with Richard Nixon on television. People who watched thought that Kennedy had won, and many who heard it on the radio weren’t so sure. “Ask not what your country can do for you,” he said when he took over. “Ask what you can do for your country.”'],
      ['The world comes close to nuclear war', 'In 1961 he backed an attack on communist Cuba at the Bay of Pigs, and it was a disaster. In October 1962 spy planes saw Soviet nuclear missiles there. His generals wanted to bomb them. He put ships round the island instead, and gave the Soviet leader, Nikita Khrushchev, a way to back down. It was the nearest that the world has come to nuclear war.'],
      ['He is murdered in Dallas', 'Kennedy promised to put a man on the Moon by 1970, and asked for a law to give Black Americans equal rights. On 22 November 1963 he was shot as he rode through Dallas in an open car, beside his wife Jackie. Lee Harvey Oswald was arrested, and shot dead by a nightclub owner two days later.'],
    ],
    fits: 'People still remember where they were, and still argue about who did it. His vice president, Lyndon B. Johnson, got the civil rights law passed in his memory. The first men walked on the Moon in 1969. Johnson also inherited the war in Vietnam.',
    before: 'Senator for Massachusetts', vice: 'Lyndon B. Johnson', born: '29 May 1917, Brookline, Massachusetts', died: '22 November 1963, Dallas, Texas',
    know: ['He set up the Peace Corps.', 'His televised debates with Nixon in 1960 were the first of their kind.'],
  },
  'l-johnson-1': {
    text: 'Lyndon B. Johnson, the 36th president, known as LBJ, was a tough Texan who did more for civil rights than anyone since Lincoln. The war in Vietnam destroyed him.',
    stories: [
      ['How he got people to agree with him', 'Johnson was sworn in on the plane that was carrying John F. Kennedy’s body, with Kennedy’s widow beside him in her stained suit. He had led the Senate, and knew what everyone in it wanted and feared. He’d lean over a man until their noses nearly touched, and begged, joked and threatened until he got his way.'],
      ['New laws on equal rights', 'Johnson used all his skill to pass the Civil Rights Act of 1964, which banned keeping people apart by race. The next year, after police beat marchers at Selma in Alabama, he got the Voting Rights Act. He’d taught poor Mexican American children as a young man, and never forgot it. He also brought in health care for old and poor people.'],
      ['The war in Vietnam', 'Communist North Vietnam was trying to take the South. Johnson was afraid to be the president who lost, and sent more and more soldiers, over half a million in the end. Students chanted: “Hey, hey, LBJ, how many kids did you kill today?” In March 1968 he told the country that he wouldn’t stand again.'],
    ],
    fits: 'When he signed the Civil Rights Act, he’s said to have told an aide that his party had lost the South for a generation. White southerners did go over to the Republicans, and it reshaped American politics. Richard Nixon won that autumn.',
    before: 'Vice president', vice: 'Hubert Humphrey, from 1965', born: '27 August 1908, Stonewall, Texas', died: '22 January 1973, Stonewall, Texas',
    know: ['He called his plans the Great Society.'],
    remember: 'His initials were LBJ, and so were those of his wife, Lady Bird, and his daughters.',
  },
  'nixon-1': {
    text: 'Richard Nixon, the 37th president, is the only one who has resigned. He made friends with China, and was brought down by a burglary called Watergate.',
    stories: [
      ['He loses twice before he wins', 'Nixon was a grocer’s son from California, clever, awkward and quick to feel slighted. He was Dwight Eisenhower’s vice president. He lost to Kennedy in 1960, then lost for governor of California. “You won’t have Nixon to kick around any more,” he told reporters. Six years later he was president.'],
      ['He visits China', 'Nixon had always been a fierce enemy of communism, so nobody could call him soft. In 1972 he flew to Beijing and shook hands with Mao Zedong, after more than 20 years of silence between the countries. He made a deal with the Soviet Union on missiles. He got American troops out of Vietnam in 1973, after more years of bombing.'],
      ['The Watergate scandal', 'In June 1972 five men were caught breaking into the Democrats’ offices in the Watergate building in Washington. Two young reporters, Bob Woodward and Carl Bernstein, followed the money. Nixon said that he knew nothing. But he had recorded his own conversations, and the Supreme Court made him hand over the tapes. They showed him planning the cover-up within a week.'],
    ],
    fits: 'Nixon left by helicopter on 9 August 1974, waving, before he could be thrown out. Vice president Gerald Ford took over, and pardoned him. Americans have trusted their leaders less since then, and every scandal gets “gate” on the end.',
    before: 'Lawyer, and vice president until 1961', vice: 'Spiro Agnew, then Gerald Ford', born: '9 January 1913, Yorba Linda, California', died: '22 April 1994, New York',
    know: ['He spoke by telephone to the first men on the Moon.'],
  },
  'ford-1': {
    text: 'Gerald Ford, the 38th president, was never elected as president or vice president. He took over when Richard Nixon resigned, and tried to calm the country down.',
    stories: [
      ['How he became president without an election', 'Ford was a decent, well-liked congressman from Michigan who had been a football star at university. In 1973 Nixon’s vice president, Spiro Agnew, resigned over bribes, and Ford was chosen in his place. Eight months later Nixon went too. “Our long national nightmare is over,” Ford said.'],
      ['He pardons Nixon', 'A month later he pardoned Nixon for anything that he’d done. He wanted people to move on. Many thought that there had been a secret deal, and his own press secretary quit in protest. His popularity never came back.'],
      ['The end of the war in Vietnam', 'In April 1975 North Vietnam took Saigon. The last Americans left by helicopter from rooftops. Prices were rising and there was little work. That September two different women tried to shoot him, 17 days apart.'],
    ],
    fits: 'In 1976 Ford lost narrowly to Jimmy Carter, a newcomer whom nobody could link to Washington. Years later many people decided that he’d been right. In 2001 he was given an award for courage, in the name of John F. Kennedy, for the pardon that had cost him his job.',
    before: 'Vice president', vice: 'Nelson Rockefeller', born: '14 July 1913, Omaha, Nebraska', died: '26 December 2006, Rancho Mirage, California',
    know: ['He turned down offers to play professional American football.', 'He was born Leslie Lynch King Jr.'],
  },
  'carter-1': {
    text: 'Jimmy Carter, the 39th president, was a peanut farmer from Georgia who promised never to lie to the American people. He made peace between Egypt and Israel, but lost after one term.',
    stories: [
      ['A farmer from outside Washington', 'Carter had been a navy engineer who worked on nuclear submarines, and governor of Georgia. After Vietnam and Watergate, people liked that he was an outsider. On his first day he got out of the car and walked to the White House. He pardoned men who had refused to fight in Vietnam.'],
      ['Peace between Egypt and Israel', 'In 1978 he shut himself away for 13 days with Anwar Sadat of Egypt and Menachem Begin of Israel, whose countries had fought four wars. When Begin was about to walk out, Carter brought him signed photographs for his grandchildren, with each of their names. He stayed, and they made a peace that has lasted.'],
      ['Americans are held hostage in Iran', 'In 1979 a revolution in Iran threw out the Shah, whom America had supported. Students took over the American embassy and held 52 people for 444 days. A rescue failed in the desert, and eight men died. At home there were queues for petrol, and prices were rising by more than ten per cent a year.'],
    ],
    fits: 'Ronald Reagan beat him easily. The hostages were let go minutes after Reagan was sworn in. Carter then did more than any former president: he watched over elections, nearly wiped out a disease called guinea worm, and built houses for the poor with his own hands into his nineties.',
    before: 'Governor of Georgia', vice: 'Walter Mondale', born: '1 October 1924, Plains, Georgia', died: '29 December 2024, Plains, Georgia',
    know: ['He lived longer than any other president, to 100.', 'He won the Nobel Peace Prize in 2002 for his work after he left office.', 'He put solar panels on the White House roof.'],
  },
  'reagan-1': {
    text: 'Ronald Reagan, the 40th president, had been a film star. He moved American politics to the right, and helped to bring the Cold War to an end.',
    stories: [
      ['From film star to president', 'Reagan was a shoe salesman’s son from Illinois who became a radio announcer and then an actor. He was governor of California for eight years. He was 69 when he won, and had an easy joke for everything. In March 1981 a man called John Hinckley, who wanted to impress the actress Jodie Foster, shot him. “I hope you’re all Republicans,” he told the surgeons.'],
      ['He cuts taxes and government spending', 'Reagan said that government was not the solution to people’s problems, but the problem. He cut taxes, mostly for the better off, cut help for the poor, and sacked 11,000 air traffic controllers who went on strike. The economy grew, and so did the gap between rich and poor, and the country’s debts. He was slow to speak about AIDS, which had killed thousands.'],
      ['He makes a deal with the Soviet Union', 'Reagan called the Soviet Union an “evil empire” and spent huge sums on weapons. But when Mikhail Gorbachev became its leader, the two got on. In 1987 they agreed to scrap a whole class of nuclear missiles. That year he stood in Berlin and said: “Mr Gorbachev, tear down this wall!”'],
    ],
    fits: 'Two years later the wall came down. In his second term it was found that his staff had sold weapons to Iran in secret, and given the money to rebels in Nicaragua. He’s still the hero of many Republicans. George H. W. Bush, his vice president, followed him.',
    before: 'Actor, and governor of California until 1975', vice: 'George H. W. Bush', born: '6 February 1911, Tampico, Illinois', died: '5 June 2004, Los Angeles',
    know: ['He was shot in 1981 and told his wife, “Honey, I forgot to duck.”', 'He once starred with a chimpanzee, in Bedtime for Bonzo.', 'He kept jelly beans on his desk.'],
  },
  'ghw-bush-1': {
    text: 'George H. W. Bush, the 41st president, was in charge as the Cold War ended. He won a quick war against Iraq, and then lost the next election.',
    stories: [
      ['His career before he was president', 'Bush was a senator’s son who joined the navy at 18, and was shot down in the Pacific at 20. He made money in Texas oil, and had been ambassador to the United Nations, envoy to China, head of the CIA and vice president for eight years under Ronald Reagan.'],
      ['The end of the Cold War', 'In November 1989 the Berlin Wall was opened. Bush was careful not to gloat, so that he didn’t make things harder for the Soviet leader, Gorbachev. He helped Germany to become one country again. At the end of 1991 the Soviet Union itself was gone.'],
      ['The war to free Kuwait', 'In August 1990 Saddam Hussein of Iraq invaded Kuwait, for its oil. Bush brought together about 35 countries. After six weeks of bombing, the war on the ground took 100 hours. He chose not to go on to Baghdad.'],
    ],
    fits: 'Nine out of ten Americans were behind him. But he’d said “Read my lips: no new taxes”, and then raised them, and jobs were being lost. In 1992 a young governor, Bill Clinton, beat him. Twelve years after Desert Storm his son, George W. Bush, did go to Baghdad.',
    before: 'Vice president', vice: 'Dan Quayle', born: '12 June 1924, Milton, Massachusetts', died: '30 November 2018, Houston, Texas',
    know: ['He jumped out of a plane on his 90th birthday.', 'He hated broccoli, and banned it from the White House.'],
  },
  'clinton-1': {
    text: 'Bill Clinton, the 42nd president, led the country through one of its longest booms. He was nearly thrown out for lying about an affair.',
    stories: [
      ['A poor boy from Arkansas', 'Clinton’s father died before he was born, in a town in Arkansas called Hope. He shook John F. Kennedy’s hand at 16 and made up his mind. He was governor of Arkansas at 32. In 1992 a sign in his office kept everyone to the point: “The economy, stupid”. He was a wonderful talker, who made people feel that he understood them.'],
      ['The economy grows', 'The internet was taking off, and 22 million jobs were created. He made the government’s books balance for the first time in 30 years. He got a trade deal with Mexico and Canada, but his plan for health care, led by his wife Hillary, failed. He helped to end wars in Bosnia and Northern Ireland, and later said that not acting to stop the killing in Rwanda was his greatest regret.'],
      ['He is put on trial for lying', 'In 1998 it came out that he had had an affair with a young woman who worked at the White House. “I did not have sexual relations with that woman, Miss Lewinsky,” he said. He’d said so under oath too, and Congress impeached him, only the second president after Andrew Johnson. The Senate let him stay.'],
    ],
    fits: 'Most people thought that he was doing a good job, and he left more popular than ever. But the parties now hated each other. His vice president, Al Gore, won more votes in 2000 and still lost, to George W. Bush. Hillary Clinton did the same in 2016.',
    before: 'Governor of Arkansas', vice: 'Al Gore', born: '19 August 1946, Hope, Arkansas',
    know: ['He played the saxophone on television during the 1992 campaign.'],
  },
  'gw-bush-1': {
    text: 'George W. Bush, the 43rd president, is the son of the 41st, George H. W. Bush. The attacks of 11 September 2001 came in his first year, and he led the country into two long wars.',
    stories: [
      ['He wins by 537 votes', 'The election of 2000 came down to Florida, where Bush was ahead of Al Gore by 537 votes out of nearly six million. For five weeks officials held ballot papers up to the light to see where holes had been punched. Then the Supreme Court stopped the count, by five to four.'],
      ['The attacks of 11 September 2001', 'Nineteen men from al-Qaeda, a group led by Osama bin Laden, took over four planes. They flew two into the World Trade Center in New York and one into the Pentagon. The passengers fought back on the fourth, and it crashed in a field. Nearly 3,000 people died. Bush was with a class of schoolchildren when an adviser whispered it in his ear. Within a month he had attacked Afghanistan, where bin Laden was hiding.'],
      ['The war in Iraq', 'In 2003 he invaded Iraq, saying that Saddam Hussein had terrible weapons. No such weapons were found. Saddam fell in three weeks, and years of killing followed. In 2005 Hurricane Katrina flooded New Orleans, and help was slow to come.'],
    ],
    fits: 'The war in Afghanistan lasted for 20 years, and ended with the Taliban back in power. Bush’s last months brought the worst banking crisis since 1929. His programme against AIDS in Africa has saved about 25 million lives. Barack Obama, who had been against the war in Iraq, came next.',
    before: 'Governor of Texas', vice: 'Dick Cheney', born: '6 July 1946, New Haven, Connecticut',
    know: ['He took up painting after he left office.'],
    remember: 'The W is for Walker. His father’s initials are H. W.',
  },
  'obama-1': {
    text: 'Barack Obama, the 44th president, was the first Black person to have the job. He took over in the middle of a financial crisis.',
    stories: [
      ['The first Black president is elected', 'Obama’s father was from Kenya and his mother from Kansas. He grew up in Hawaii and Indonesia, and worked with poor families in Chicago before he studied law. In 2004, hardly known, he gave a speech about there being not a red America or a blue America, but one United States. Four years later he was elected, and a quarter of a million people came to hear him in Chicago that night.'],
      ['Health insurance for millions more people', 'Obama spent heavily to stop the banking crisis from becoming another Depression, and saved the car companies. In 2010 he got a law that helped about 20 million more people to have health insurance. Presidents had been trying to do it for a century. After that the Republicans stopped most of what he wanted.'],
      ['The killing of Osama bin Laden', 'On 2 May 2011 special forces found and killed Osama bin Laden in Pakistan. Obama watched from a small, crowded room at the White House. He brought most troops home from Iraq, and used drones far more than anyone had before. He made a deal with Iran over nuclear weapons, and signed up to the Paris agreement on climate.'],
    ],
    fits: 'For many people his election was the end of a road that began with slavery. It also brought an angry reaction. Donald Trump, who had claimed that Obama wasn’t born in America, won in 2016 by promising to undo what he’d done. Obama’s vice president, Joe Biden, beat Trump in 2020.',
    before: 'Senator for Illinois', vice: 'Joe Biden', born: '4 August 1961, Honolulu, Hawaii',
    know: ['He won the Nobel Peace Prize in his first year.', 'He has won two Grammys for reading his own books.'],
  },
  'trump-1': {
    text: 'Donald Trump was the 45th president, and is now the 47th. He was a property developer and television star, and the first president who had never been a politician or a soldier.',
    stories: [
      ['He wins when few people expected it', 'Trump built towers and casinos in New York, some of which went bankrupt, and was famous for saying “You’re fired!” on The Apprentice. In 2016 he promised to build a wall on the border with Mexico and put “America First”. Almost nobody expected him to beat Hillary Clinton. He got fewer votes, but won three states in the industrial north by a hair.'],
      ['What he did as president', 'Trump cut taxes, put tariffs on China, and left the climate agreement and the nuclear deal with Iran. He met Kim Jong Un, the leader of North Korea. He told people what he thought on Twitter, day and night. He chose three Supreme Court judges, and in 2022 the court ended the national right to abortion. In 2020 Covid came, and about 400,000 Americans had died of it by the time he left.'],
      ['The attack on the Capitol', 'Trump lost to Joe Biden, and said without proof that the election had been stolen. On 6 January 2021 he told a crowd to “fight like hell”. Thousands of them broke into the Capitol to stop the result from being confirmed. He was impeached for the second time.'],
    ],
    fits: 'The Senate cleared him, as it had over Ukraine the year before. It was the first time in more than a century that a president hadn’t gone to see the next one sworn in. Most people thought that his career was over. Four years later he was back.',
    before: 'Businessman, and host of The Apprentice', vice: 'Mike Pence', born: '14 June 1946, New York',
    know: ['His slogan was “Make America Great Again”.'],
  },
  'biden-1': {
    text: 'Joe Biden, the 46th president, took over in the middle of the pandemic, at 78. He’d been in Washington for almost 50 years.',
    stories: [
      ['The deaths in his family', 'Biden was elected to the Senate at 29. Weeks later his wife Neilia and baby daughter were killed in a car crash, and he took his oath beside his sons’ hospital beds. He went home to them by train every night for years. His son Beau died of cancer in 2015. Biden stood for president twice and failed, and was Barack Obama’s vice president, before he beat Donald Trump in 2020.'],
      ['Vaccines, new spending and Afghanistan', 'Biden got most people vaccinated against Covid, and passed huge plans for roads, clean energy and making computer chips at home. Prices rose faster than they had for 40 years. In August 2021 the last soldiers left Afghanistan. The Taliban took over in days, and people clung to the planes as they left.'],
      ['War in Ukraine, and he drops out of the election', 'When Russia invaded Ukraine in 2022 he brought the West together to send it weapons. He also armed Israel in its war in Gaza, which split his party. In June 2024 he debated with Trump and kept losing his thread. Three weeks later he dropped out.'],
    ],
    fits: 'Biden’s vice president, Kamala Harris, had about 100 days to campaign, and lost to Trump. Biden had said that he’d be a bridge to a new generation. Many Democrats wished that he’d stepped aside sooner. In 2025 he said that he had cancer.',
    before: 'Vice president until 2017', vice: 'Kamala Harris', born: '20 November 1942, Scranton, Pennsylvania',
    know: ['His vice president was the first woman, and the first black or Asian American person, in the job.', 'He’s known for his love of trains and ice cream.'],
  },
  'trump-2': {
    text: 'Donald Trump, the 47th president, had also been the 45th. He’s only the second to come back after losing, after Grover Cleveland.',
    stories: [
      ['He is shot at, and wins again', 'In 2023 and 2024 Trump was charged in four criminal cases, and was found guilty in one, over money paid to an actress to keep quiet. It only made his supporters keener. On 13 July 2024 a gunman at a rally in Butler, Pennsylvania, clipped his ear and killed a man in the crowd. Trump got up with blood on his face, raised his fist and shouted: “Fight!” In November he won every closely fought state.'],
      ['His first months back in power', 'On his first day he pardoned about 1,500 people for the attack on the Capitol, and left the climate agreement and the World Health Organization. Elon Musk, the richest man in the world, was put in charge of cutting the government, until they fell out. Agents arrested large numbers of migrants.'],
      ['Taxes on goods from abroad', 'In April 2025 he put taxes on goods from nearly every country, higher than for about a century. Share prices fell, and he changed the rates again and again. That October he helped to get a ceasefire in Gaza.'],
    ],
    fits: 'Trump has tested how far a president’s power goes more than anyone since Richard Nixon, and the courts have been asked again and again to decide. The law says that nobody can be elected more than twice, so this should be his last term.',
    before: 'Businessman and candidate', vice: 'JD Vance', born: '14 June 1946, New York',
    know: ['He was the oldest person to be sworn in, at 78.'],
  },
};
