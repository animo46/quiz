// The US Presidents learning page: what to say about each term in the quiz (quizzes/us-presidents/data.js), by its id.
//
//   text        a short summary, in our own words
//   before      the job they had before
//   vice        their vice president, or presidents
//   born, died  when and where
//   know        a fact or two worth knowing
//   remember    a way to remember them, if there's a good one
//
// After a change: npm run check-learn

export const PRESIDENTS = {
  'washington-1': {
    text: 'The general who won the war of independence against Britain, and the only president every elector voted for. He could have stayed for life, but went home after two terms, and nearly everyone after him did the same.',
    before: 'Commander of the Continental Army', vice: 'John Adams', born: '22 February 1732, Virginia', died: '14 December 1799, Mount Vernon, Virginia',
    know: ['His false teeth weren’t made of wood. They were made of ivory, metal and other people’s teeth.', 'He never lived in the White House, which wasn’t finished.', 'He owned slaves, and his will freed them after his wife’s death.'],
  },
  'j-adams-1': {
    text: 'A lawyer from Massachusetts who had pushed hard for independence. He kept the country out of a full war with France, which split his own party and cost him the next election.',
    before: 'Vice president', vice: 'Thomas Jefferson', born: '30 October 1735, Braintree, Massachusetts', died: '4 July 1826, Quincy, Massachusetts',
    know: ['He and Jefferson died on the same day, exactly 50 years after the Declaration of Independence.', 'He had once defended the British soldiers on trial for the Boston Massacre.', 'His wife Abigail told him to “remember the ladies” when he made the new laws.'],
  },
  'jefferson-1': {
    text: 'The main author of the Declaration of Independence. As president he bought the Louisiana Territory from Napoleon in 1803 for 15 million dollars, which doubled the size of the country.',
    before: 'Vice president', vice: 'Aaron Burr, then George Clinton', born: '13 April 1743, Shadwell, Virginia', died: '4 July 1826, Monticello, Virginia',
    know: ['He sent Lewis and Clark to find a way across the country to the Pacific.', 'He wrote that all men are created equal, but owned more than 600 slaves during his life, and had children with one of them, Sally Hemings.', 'He sold his own books to Congress to restart its library after the British burned it.'],
  },
  'madison-1': {
    text: 'The man who did most to shape the Constitution and the Bill of Rights. He took the country into the War of 1812 against Britain, and had to flee Washington when British troops set fire to it.',
    before: 'Secretary of state', vice: 'George Clinton, then Elbridge Gerry', born: '16 March 1751, Port Conway, Virginia', died: '28 June 1836, Montpelier, Virginia',
    know: ['He was the shortest president, at about 5 feet 4 inches.', 'His wife Dolley is said to have saved the portrait of Washington from the fire.', '“The Star-Spangled Banner” was written about a battle in this war.'],
  },
  'monroe-1': {
    text: 'The last of the founding generation to be president, in a calm time known as the Era of Good Feelings. In 1823 he warned the powers of Europe to keep out of the Americas, which became the Monroe Doctrine.',
    before: 'Secretary of state', vice: 'Daniel D. Tompkins', born: '28 April 1758, Monroe Hall, Virginia', died: '4 July 1831, New York',
    know: ['He was the third president to die on the Fourth of July.', 'Monrovia, the capital of Liberia, is named after him.', 'He bought Florida from Spain.'],
    remember: 'The Monroe Doctrine told Europe: hands off the Americas.',
  },
  'jq-adams-1': {
    text: 'The son of the second president. Andrew Jackson won more votes in 1824, but nobody had a majority, so the House of Representatives chose, and picked him. Jackson’s supporters called it a corrupt bargain.',
    before: 'Secretary of state', vice: 'John C. Calhoun', born: '11 July 1767, Braintree, Massachusetts', died: '23 February 1848, Washington',
    know: ['He went back to Congress afterwards for 17 years, fought against slavery, and collapsed at his desk there.', 'He liked to swim naked in the Potomac early in the morning.', 'A photograph of him from 1843 is one of the oldest of any president.'],
  },
  'jackson-1': {
    text: 'A rough, popular soldier from the frontier, and the first president to come from a poor family. He signed the Indian Removal Act of 1830. Thousands of Cherokee died on the forced march west, the Trail of Tears.',
    before: 'Senator for Tennessee', vice: 'John C. Calhoun, then Martin Van Buren', born: '15 March 1767, on the border of North and South Carolina', died: '8 June 1845, Nashville, Tennessee',
    know: ['A gunman tried to kill him in 1835, but both his pistols misfired, and Jackson went for him with his cane.', 'He killed a man in a duel in 1806.', 'He’s on the 20 dollar bill, though he hated paper money.'],
    remember: 'His nickname was Old Hickory, as he was as tough as the wood.',
  },
  'van-buren-1': {
    text: 'A clever party organiser from New York who had been Jackson’s right-hand man. Banks failed weeks after he took over, in the Panic of 1837, and he got the blame.',
    before: 'Vice president', vice: 'Richard Mentor Johnson', born: '5 December 1782, Kinderhook, New York', died: '24 July 1862, Kinderhook, New York',
    know: ['He’s the only president whose first language wasn’t English. He grew up speaking Dutch.', 'He was the first to be born a US citizen, and not a British subject.', 'He was nicknamed Old Kinderhook, which may have helped to spread the word “OK”.'],
  },
  'wh-harrison-1': {
    text: 'An old soldier who had fought a Native American alliance at Tippecanoe. He made the longest inaugural speech of any president on a cold, wet day, and died 31 days later.',
    before: 'Ambassador to Colombia, then retired', vice: 'John Tyler', born: '9 February 1773, Charles City County, Virginia', died: '4 April 1841, the White House',
    know: ['His slogan was “Tippecanoe and Tyler Too”.', 'He was the first president to die in office.', 'His grandson, Benjamin Harrison, was president as well.'],
  },
  'tyler-1': {
    text: 'The first vice president to take over because a president had died. Many called him His Accidency. He fell out with the Whigs, who threw him out of the party while he was still president.',
    before: 'Vice president', vice: 'Nobody', born: '29 March 1790, Charles City County, Virginia', died: '18 January 1862, Richmond, Virginia',
    know: ['He had 15 children, more than any other president. One of his grandsons lived until 2025.', 'He signed the bill to bring in Texas three days before he left.', 'He sided with the South in the Civil War.'],
  },
  'polk-1': {
    text: 'A little-known politician who promised to serve one term, and did. He went to war with Mexico and came away with California and most of the Southwest, and settled the Oregon border with Britain.',
    before: 'Governor of Tennessee', vice: 'George M. Dallas', born: '2 November 1795, Pineville, North Carolina', died: '15 June 1849, Nashville, Tennessee',
    know: ['The country grew by about a third in his four years, and reached the Pacific.', 'Gold was found in California in 1848, days before Mexico gave it up.', 'He died about three months after he left office.'],
  },
  'taylor-1': {
    text: 'A career soldier and hero of the war with Mexico, who had never voted or held any elected job before. He wanted to keep slavery out of the new lands in the west, but died before it was settled.',
    before: 'Major general in the army', vice: 'Millard Fillmore', born: '24 November 1784, Barboursville, Virginia', died: '9 July 1850, the White House',
    know: ['He fell ill after eating cherries and iced milk at a Fourth of July party.', 'His nickname was Old Rough and Ready.', 'His body was dug up in 1991 to see if he’d been poisoned with arsenic. He hadn’t.'],
  },
  'fillmore-1': {
    text: 'He took over when Zachary Taylor died, and signed the Compromise of 1850. It let California in as a free state, but also made people in the North send escaped slaves back.',
    before: 'Vice president', vice: 'Nobody', born: '7 January 1800, Moravia, New York', died: '8 March 1874, Buffalo, New York',
    know: ['He sent Commodore Perry to open up trade with Japan.', 'He and his wife set up the first permanent library in the White House.', 'He was the last Whig president.'],
  },
  'pierce-1': {
    text: 'A handsome, likeable northerner who sided with the South. He signed the Kansas–Nebraska Act, which let settlers vote on slavery. People rushed in to fight over it, and the place became known as Bleeding Kansas.',
    before: 'Lawyer and army officer', vice: 'William R. King', born: '23 November 1804, Hillsborough, New Hampshire', died: '8 October 1869, Concord, New Hampshire',
    know: ['His last living son was killed in a train crash in front of him, two months before he took office.', 'His vice president died after six weeks and never got to Washington.', 'His party didn’t choose him to run again.'],
  },
  'buchanan-1': {
    text: 'Often ranked as the worst president of all. As the country came apart over slavery, he said that states had no right to leave, but that he had no right to stop them. Seven had gone by the time he left.',
    before: 'Ambassador to Britain', vice: 'John C. Breckinridge', born: '23 April 1791, Cove Gap, Pennsylvania', died: '1 June 1868, Lancaster, Pennsylvania',
    know: ['He’s the only president who never married.', 'His niece, Harriet Lane, was his hostess at the White House.', 'He’s the only president from Pennsylvania, though Joe Biden was born there.'],
  },
  'lincoln-1': {
    text: 'Eleven southern states had left the Union, or soon did, rather than accept him. He led the North to victory in the Civil War and freed the slaves in the rebel states. An actor shot him days after the South’s main army gave up.',
    before: 'Lawyer in Illinois, and once a congressman', vice: 'Hannibal Hamlin, then Andrew Johnson', born: '12 February 1809, Hodgenville, Kentucky', died: '15 April 1865, Washington',
    know: ['The Gettysburg Address, in 1863, took about two minutes.', 'John Wilkes Booth shot him at Ford’s Theatre during a comedy, Our American Cousin.', 'He was the tallest president, at 6 feet 4 inches.', 'He was a good wrestler when he was young.'],
  },
  'a-johnson-1': {
    text: 'A southerner who had stayed loyal to the Union, and took over when Lincoln was shot. He let the southern states back in on easy terms, and fought Congress over rights for black people. It impeached him, and he survived by one vote.',
    before: 'Vice president', vice: 'Nobody', born: '29 December 1808, Raleigh, North Carolina', died: '31 July 1875, Elizabethton, Tennessee',
    know: ['He was a tailor who never went to school.', 'He was drunk when he was sworn in as vice president.', 'His government bought Alaska from Russia in 1867.'],
  },
  'grant-1': {
    text: 'The general who had won the war for the North. He sent troops against the Ku Klux Klan and backed the right of black men to vote, but several of the men round him turned out to be crooks.',
    before: 'Head of the army', vice: 'Schuyler Colfax, then Henry Wilson', born: '27 April 1822, Point Pleasant, Ohio', died: '23 July 1885, Wilton, New York',
    know: ['He finished his memoirs days before he died, to save his family from debt. They’re thought to be the best by any president.', 'He was once stopped for driving his horses too fast in Washington.', 'He’s on the 50 dollar bill.'],
    remember: 'He’s buried in Grant’s Tomb, in New York.',
  },
  'hayes-1': {
    text: 'His rival, Samuel Tilden, won more votes in 1876, but the result in several states was disputed. A deal gave it to Hayes, and he took the last troops out of the South, which left black people there without protection.',
    before: 'Governor of Ohio', vice: 'William A. Wheeler', born: '4 October 1822, Delaware, Ohio', died: '17 January 1893, Fremont, Ohio',
    know: ['He had the first telephone in the White House.', 'His wife was nicknamed Lemonade Lucy, as they served no alcohol.', 'He promised to serve only one term, and kept to it.'],
  },
  'garfield-1': {
    text: 'He was born in a log cabin and rose to lead a college and an army brigade. Charles Guiteau, who thought he was owed a job, shot him at a railway station. He died 11 weeks later.',
    before: 'Congressman for Ohio', vice: 'Chester A. Arthur', born: '19 November 1831, Moreland Hills, Ohio', died: '19 September 1881, Elberon, New Jersey',
    know: ['His doctors probably killed him, by poking for the bullet with dirty fingers.', 'Alexander Graham Bell tried to find the bullet with a metal detector.', 'He came up with his own proof of Pythagoras’s theorem.'],
  },
  'arthur-1': {
    text: 'A New York party man who owed his career to handing out jobs. After Garfield was killed by a man who wanted one, he surprised everyone and signed a law to give out government jobs by exam.',
    before: 'Vice president', vice: 'Nobody', born: '5 October 1829, Fairfield, Vermont', died: '18 November 1886, New York',
    know: ['He was said to own 80 pairs of trousers, and to change several times a day.', 'He signed the law of 1882 that kept Chinese workers out.', 'He hid the fact that he was dying of a kidney disease.'],
  },
  'cleveland-1': {
    text: 'The first Democrat to win since before the Civil War, known for being honest and stubborn. He won more votes in 1888 as well, but lost where it counted, in the electoral college.',
    before: 'Governor of New York', vice: 'Thomas A. Hendricks', born: '18 March 1837, Caldwell, New Jersey', died: '24 June 1908, Princeton, New Jersey',
    know: ['He’s the only president to have married in the White House. His wife, Frances Folsom, was 21.', 'The Statue of Liberty was unveiled by him in 1886.', 'As a sheriff he had hanged two men himself.'],
  },
  'b-harrison-1': {
    text: 'The grandson of William Henry Harrison. He won fewer votes than Cleveland, but more electors. He signed the Sherman Act, the first law against big business monopolies.',
    before: 'Senator for Indiana', vice: 'Levi P. Morton', born: '20 August 1833, North Bend, Ohio', died: '13 March 1901, Indianapolis, Indiana',
    know: ['Electric lights were put into the White House in his time, but he and his wife were afraid to touch the switches.', 'The six new states were North and South Dakota, Montana, Washington, Idaho and Wyoming.', 'He came between Cleveland’s two terms.'],
    remember: 'He’s the filling in a Cleveland sandwich.',
  },
  'cleveland-2': {
    text: 'The first president to come back after losing. Banks and railways failed in the Panic of 1893, and one worker in six or so lost their job. He sent in the army to break a big railway strike.',
    before: 'Lawyer in New York', vice: 'Adlai Stevenson', born: '18 March 1837, Caldwell, New Jersey', died: '24 June 1908, Princeton, New Jersey',
    know: ['He had an operation for cancer of the mouth in secret, on a friend’s yacht.', 'His last words are said to have been “I have tried so hard to do right”.'],
  },
  'mckinley-1': {
    text: 'He beat Spain in a war of a few months in 1898, which gave the United States Puerto Rico, Guam and the Philippines. It took over Hawaii in the same year. An anarchist shot him at an exhibition in Buffalo.',
    before: 'Governor of Ohio', vice: 'Garret Hobart, then Theodore Roosevelt', born: '29 January 1843, Niles, Ohio', died: '14 September 1901, Buffalo, New York',
    know: ['He was the last president to have fought in the Civil War.', 'He gave his lucky red carnation to a little girl just before he was shot.', 'The Alaskan mountain Denali was long called after him, and its official name was changed back in 2025.'],
  },
  't-roosevelt-1': {
    text: 'The youngest man ever to be president, at 42, full of energy and ideas. He broke up giant companies, protected huge areas of wild land, and got the Panama Canal started.',
    before: 'Vice president', vice: 'Charles W. Fairbanks, from 1905', born: '27 October 1858, New York', died: '6 January 1919, Oyster Bay, New York',
    know: ['The teddy bear is named after him. He had refused to shoot a bear that was tied up.', 'He won the Nobel Peace Prize for ending a war between Russia and Japan.', 'He was shot in the chest in 1912, and finished his speech before he went to hospital.', '“Speak softly and carry a big stick” was his motto.'],
  },
  'taft-1': {
    text: 'Theodore Roosevelt’s chosen successor, though the two fell out, and Roosevelt ran against him in 1912. He broke up more big companies than Roosevelt had.',
    before: 'Secretary of war', vice: 'James S. Sherman', born: '15 September 1857, Cincinnati, Ohio', died: '8 March 1930, Washington',
    know: ['He’s the only person to have been both president and Chief Justice, the job he had really wanted.', 'He was the heaviest president, at over 300 pounds.', 'He was the first to throw the opening pitch at a baseball game.'],
  },
  'wilson-1': {
    text: 'He kept the country out of the First World War until 1917, then helped to win it. His plan for a League of Nations was taken up by the world but turned down by his own Senate.',
    before: 'Governor of New Jersey', vice: 'Thomas R. Marshall', born: '28 December 1856, Staunton, Virginia', died: '3 February 1924, Washington',
    know: ['A stroke in 1919 left him very ill, and his wife Edith decided what he saw.', 'He had been head of Princeton University, and is the only president with a PhD.', 'Women won the vote across the country in 1920, near the end of his time.', 'He let government offices separate black and white workers.'],
  },
  'harding-1': {
    text: 'A newspaper owner who promised a “return to normalcy” after the war, and won by a landslide. After his sudden death it came out that friends he’d given jobs to had been taking bribes, over oil at Teapot Dome.',
    before: 'Senator for Ohio', vice: 'Calvin Coolidge', born: '2 November 1865, Blooming Grove, Ohio', died: '2 August 1923, San Francisco',
    know: ['He had a daughter with his lover Nan Britton, which a DNA test proved in 2015.', 'He played poker twice a week, and is said to have gambled away a set of White House china.'],
  },
  'coolidge-1': {
    text: 'A man of few words from New England, who believed that government should do as little as possible. He was president for most of the Roaring Twenties, and left before the crash.',
    before: 'Vice president', vice: 'Charles G. Dawes, from 1925', born: '4 July 1872, Plymouth Notch, Vermont', died: '5 January 1933, Northampton, Massachusetts',
    know: ['His father swore him in at the family home, in the middle of the night, by the light of a lamp.', 'A guest once bet she could get more than two words out of him. “You lose,” he said.', 'He had a pet raccoon called Rebecca.'],
    remember: 'His nickname was Silent Cal.',
  },
  'hoover-1': {
    text: 'A rich engineer who had fed millions of hungry people in Europe. The stock market crashed eight months after he took office, and the Great Depression followed. A quarter of workers had no job by the time he left.',
    before: 'Secretary of commerce', vice: 'Charles Curtis', born: '10 August 1874, West Branch, Iowa', died: '20 October 1964, New York',
    know: ['Shanty towns of homeless people were called Hoovervilles.', 'He and his wife spoke Mandarin when they didn’t want to be overheard.', 'The Hoover Dam is named after him, but the vacuum cleaner isn’t.'],
  },
  'f-roosevelt-1': {
    text: 'He took on the Depression with the New Deal, a huge programme of public works and help for the poor, and then led the country through most of the Second World War. He’s the only president to have won more than two elections.',
    before: 'Governor of New York', vice: 'John Nance Garner, Henry A. Wallace, then Harry S. Truman', born: '30 January 1882, Hyde Park, New York', died: '12 April 1945, Warm Springs, Georgia',
    know: ['Polio had paralysed his legs in 1921. Most people didn’t know how badly.', 'He talked to the country on the radio, in “fireside chats”.', '“The only thing we have to fear is fear itself” is from his first speech as president.', 'Theodore Roosevelt was his fifth cousin, and his wife Eleanor’s uncle.'],
  },
  'truman-1': {
    text: 'He’d been vice president for 82 days when Roosevelt died, and hadn’t been told about the atomic bomb. He used it on Japan four months later. After the war he paid to rebuild Europe and sent troops to Korea.',
    before: 'Vice president', vice: 'Alben W. Barkley, from 1949', born: '8 May 1884, Lamar, Missouri', died: '26 December 1972, Kansas City, Missouri',
    know: ['A sign on his desk said “The buck stops here”.', 'A newspaper printed “Dewey Defeats Truman” on the night he won in 1948.', 'The S in his name didn’t stand for anything.', 'He ended the separation of black and white soldiers in the forces.'],
  },
  'eisenhower-1': {
    text: 'The general who had led the D-Day landings. He ended the fighting in Korea, built the interstate highways, and sent troops to Little Rock, Arkansas, so that black children could go to a white school.',
    before: 'Head of NATO’s forces', vice: 'Richard Nixon', born: '14 October 1890, Denison, Texas', died: '28 March 1969, Washington',
    know: ['His slogan was “I Like Ike”.', 'In his last speech he warned of the power of the “military–industrial complex”.', 'He had a putting green made at the White House.', 'NASA was set up in his time, after the Soviet Union launched Sputnik.'],
  },
  'kennedy-1': {
    text: 'The youngest man to be elected president, at 43, and the first Catholic. He faced down the Soviet Union over its missiles in Cuba in 1962, and promised to put a man on the Moon. He was shot in Dallas in November 1963.',
    before: 'Senator for Massachusetts', vice: 'Lyndon B. Johnson', born: '29 May 1917, Brookline, Massachusetts', died: '22 November 1963, Dallas, Texas',
    know: ['“Ask not what your country can do for you” is from his first speech as president.', 'Lee Harvey Oswald, accused of killing him, was shot himself two days later.', 'He set up the Peace Corps.', 'His televised debates with Nixon in 1960 were the first of their kind.'],
  },
  'l-johnson-1': {
    text: 'A tough Texan who took over on the plane from Dallas. He pushed through the Civil Rights Act and the Voting Rights Act and set up health care for the old and the poor, but sank deeper and deeper into the war in Vietnam.',
    before: 'Vice president', vice: 'Hubert Humphrey, from 1965', born: '27 August 1908, Stonewall, Texas', died: '22 January 1973, Stonewall, Texas',
    know: ['He called his plans the Great Society.', 'He got his way by leaning right over people, which was called the Johnson Treatment.', 'He told the country in 1968 that he wouldn’t run again.'],
    remember: 'His initials were LBJ, and so were those of his wife, Lady Bird, and his daughters.',
  },
  'nixon-1': {
    text: 'He opened relations with Communist China and pulled American troops out of Vietnam. His men were caught breaking into the Democrats’ offices at the Watergate building, and he resigned over the cover-up, the only president to do so.',
    before: 'Lawyer, and vice president until 1961', vice: 'Spiro Agnew, then Gerald Ford', born: '9 January 1913, Yorba Linda, California', died: '22 April 1994, New York',
    know: ['He taped his own conversations, and the tapes finished him.', '“I am not a crook,” he said in 1973.', 'He spoke by telephone to the first men on the Moon.'],
  },
  'ford-1': {
    text: 'The only president who was never elected as either president or vice president. He took over from two men who had resigned. He pardoned Nixon a month later, which may have cost him the election in 1976.',
    before: 'Vice president', vice: 'Nelson Rockefeller', born: '14 July 1913, Omaha, Nebraska', died: '26 December 2006, Rancho Mirage, California',
    know: ['He turned down offers to play professional American football.', 'Two women tried to shoot him within three weeks in 1975.', 'He was born Leslie Lynch King Jr.'],
  },
  'carter-1': {
    text: 'A peanut farmer from Georgia who brought Egypt and Israel together to make peace at Camp David. Rising prices and the hostages held in Iran for 444 days lost him the next election.',
    before: 'Governor of Georgia', vice: 'Walter Mondale', born: '1 October 1924, Plains, Georgia', died: '29 December 2024, Plains, Georgia',
    know: ['He lived longer than any other president, to 100.', 'He won the Nobel Peace Prize in 2002 for his work after he left office.', 'He put solar panels on the White House roof.'],
  },
  'reagan-1': {
    text: 'A Hollywood actor who became the voice of the American right. He cut taxes and spent heavily on arms, then made deals with the Soviet leader Mikhail Gorbachev to get rid of some of them.',
    before: 'Actor, and governor of California until 1975', vice: 'George H. W. Bush', born: '6 February 1911, Tampico, Illinois', died: '5 June 2004, Los Angeles',
    know: ['He was shot in 1981 and told his wife, “Honey, I forgot to duck.”', 'He told Gorbachev to “tear down this wall” in Berlin in 1987. It fell two years later.', 'He once starred with a chimpanzee, in Bedtime for Bonzo.', 'He kept jelly beans on his desk.'],
  },
  'ghw-bush-1': {
    text: 'A former head of the CIA who was president as the Berlin Wall fell and the Soviet Union broke up. In 1991 he led 35 or so countries in driving Iraq out of Kuwait.',
    before: 'Vice president', vice: 'Dan Quayle', born: '12 June 1924, Milton, Massachusetts', died: '30 November 2018, Houston, Texas',
    know: ['He was shot down over the Pacific as a navy pilot in 1944.', '“Read my lips: no new taxes,” he said, and then put them up.', 'He jumped out of a plane on his 90th birthday.', 'He hated broccoli, and banned it from the White House.'],
  },
  'clinton-1': {
    text: 'He was president in a time of peace and growth, and left the government with money to spare. He was impeached for lying about his affair with Monica Lewinsky, a White House intern, but stayed in office.',
    before: 'Governor of Arkansas', vice: 'Al Gore', born: '19 August 1946, Hope, Arkansas',
    know: ['He played the saxophone on television during the 1992 campaign.', 'He helped to bring about the Good Friday Agreement in Northern Ireland.', 'His wife Hillary ran for president in 2016 and won more votes, but lost.'],
  },
  'gw-bush-1': {
    text: 'The son of the 41st president. He won in 2000 after a legal fight over a few hundred votes in Florida. After the attacks of 11 September 2001 he sent troops into Afghanistan, and then into Iraq.',
    before: 'Governor of Texas', vice: 'Dick Cheney', born: '6 July 1946, New Haven, Connecticut',
    know: ['Iraq turned out not to have the weapons that he went to war over.', 'He was reading with a class of children in Florida when he was told of the attacks.', 'He took up painting after he left office.', 'His programme against AIDS in Africa is thought to have saved millions of lives.'],
    remember: 'The W is for Walker. His father’s initials are H. W.',
  },
  'obama-1': {
    text: 'The first black president. He took over in the middle of a banking crisis, brought in a law to help millions more people get health insurance, and ordered the raid that killed Osama bin Laden.',
    before: 'Senator for Illinois', vice: 'Joe Biden', born: '4 August 1961, Honolulu, Hawaii',
    know: ['He’s the only president to have been born in Hawaii. His father was from Kenya.', 'He won the Nobel Peace Prize in his first year.', 'His campaign slogan was “Yes We Can”.', 'He has won two Grammys for reading his own books.'],
  },
  'trump-1': {
    text: 'A property developer and television star who had never held public office or served in the army. He cut taxes, put tariffs on China and chose three Supreme Court judges. His supporters stormed the Capitol after he lost in 2020.',
    before: 'Businessman, and host of The Apprentice', vice: 'Mike Pence', born: '14 June 1946, New York',
    know: ['Hillary Clinton won about 2.9 million more votes in 2016, but he won the electoral college.', 'He was the first president to be impeached twice. The Senate cleared him both times.', 'His slogan was “Make America Great Again”.'],
  },
  'biden-1': {
    text: 'He had been a senator for 36 years. He took over in the pandemic, spent heavily on roads and clean energy, and backed Ukraine against Russia. He pulled out of the 2024 election a few months before it, at 81.',
    before: 'Vice president until 2017', vice: 'Kamala Harris', born: '20 November 1942, Scranton, Pennsylvania',
    know: ['His vice president was the first woman, and the first black or Asian American person, in the job.', 'His first wife and baby daughter died in a car crash in 1972, weeks after he was first elected.', 'He’s known for his love of trains and ice cream.'],
  },
  'trump-2': {
    text: 'He beat Kamala Harris to become the second president to come back after losing, along with Grover Cleveland. He put high tariffs on goods from most of the world, and deported large numbers of migrants.',
    before: 'Businessman and candidate', vice: 'JD Vance', born: '14 June 1946, New York',
    know: ['He was the first president to have been convicted of a crime, over payments to hide an affair.', 'A gunman’s bullet hit his ear at a rally in Pennsylvania in July 2024.', 'He was the oldest person to be sworn in, at 78.'],
  },
};
