// The Norse Mythology learning page: what to say about each answer in the quiz (quizzes/norse-gods/data.js), by its id.
//
//   text      a short summary, in our own words
//   family    who they were related to
//   where     or where they live, or where it is
//   signs     how to tell them in pictures, if there’s a way
//   kin       the ids of others in the quiz it’s linked with
//   stories   the stories: [title, text] for each. Say who everyone is: people read these one at a time
//   fits      where that comes in the wider story
//   know      a fact or two worth knowing, if there’s more to say
//   remember  a way to remember it, if there’s a good one
//
// After a change: npm run check-learn

export const MYTHS = {
  odin: {
    family: 'Husband of Frigg, father of Thor and Baldr', signs: 'One eye, wide hat, spear, two ravens', kin: ['frigg', 'thor', 'baldr', 'hodr', 'vidar', 'sleipnir', 'huginn-and-muninn', 'valhalla'],
    text: 'Odin is the chief of the Norse gods, called the All-father. He is the god of wisdom, war, poetry and the dead. He is the husband of Frigg, and the father of Thor, Baldr and several others. He has one eye, two ravens and a horse with eight legs.',
    stories: [
      ['How he made the world', 'Odin and his two brothers, Vili and Ve, killed Ymir, the first giant, and built the world from his body. Later the three of them found two trees on a beach and made them into the first man and woman, Ask and Embla. Odin gave them breath.'],
      ['What he paid for wisdom', 'Odin always wants to know more. He gave one of his eyes for a drink from the well of Mimir, which holds all wisdom. To learn the runes, the magic letters, he hung himself on the world tree, Yggdrasil, for nine nights, stabbed with his own spear, with nothing to eat or drink.'],
      ['How he prepares for the last battle', 'Odin knows from a prophecy that the gods will be destroyed in a last battle, Ragnarök. So his valkyries bring him the best of the warriors who die in battle. They live in his hall, Valhalla, and will fight beside him. It won’t be enough: the wolf Fenrir will swallow him.'],
    ],
    fits: 'Odin is in the Norse story from beginning to end. He makes the world, spends its whole life trying to put off its end, and dies in the last battle. His son Vidar avenges him.',
    know: ['Wednesday is Woden’s day.', 'He wanders the world as an old man in a cloak and a wide hat, which gave Tolkien the idea for Gandalf.'],
    remember: 'One eye, two ravens, eight-legged horse.',
  },
  frigg: {
    family: 'Wife of Odin, mother of Baldr', signs: 'Spindle', kin: ['odin', 'baldr', 'hodr'],
    text: 'Frigg is the queen of the Norse gods, the wife of Odin and the mother of Baldr, whom everyone loved. She knows what is going to happen, but doesn’t say.',
    stories: [
      ['How she tried to keep her son safe', 'Frigg’s son Baldr began to dream that he would die. Frigg went to everything in the world, fire, iron, stones, trees, animals and poisons, and made each one swear not to hurt him. The gods then had fun throwing things at him, since nothing could do him harm. Loki, the trickster, came to her dressed as an old woman and got her to admit that she had missed one plant, the mistletoe, because it looked too young. He had a dart made from it, and Baldr was killed.'],
      ['How she tried to get him back', 'After her son Baldr was killed, Frigg asked who would ride to the land of the dead to fetch him. Hel, its ruler, said that he could go if everything in the world wept for him. Everything did, except one giantess, who was probably Loki in disguise.'],
    ],
    fits: 'Frigg’s failure to save Baldr is the point where the Norse story turns towards its end. After his death Loki is caught and tied up, and Ragnarök, the last battle, is on its way. In that battle her husband Odin is killed too.',
    know: ['Friday is most likely named after her.', 'She and Freyja may once have been the same goddess.'],
    remember: 'Frigg’s day is Friday.',
  },
  thor: {
    family: 'Son of Odin and the Earth, husband of Sif', signs: 'Hammer, chariot pulled by goats', kin: ['odin', 'sif', 'mjolnir', 'jormungandr'],
    text: 'Thor is the Norse god of thunder, and the strongest of the gods. He is a son of Odin and of Jord, the earth, and the husband of Sif. He guards gods and people against the giants with his hammer, Mjölnir. Ordinary people loved him more than any other god.',
    stories: [
      ['How he got his stolen hammer back', 'A giant called Thrym stole Thor’s hammer and wanted the goddess Freyja as his wife in return. She refused. So Thor went himself, in a bridal dress and veil, with Loki as his maid. At the feast he ate an ox and eight salmon. Loki explained that the bride hadn’t eaten for eight nights from excitement. When the hammer was laid in the bride’s lap to bless the wedding, Thor picked it up and killed them all.'],
      ['How a giant king tricked him', 'Thor and Loki were guests of a giant king, Utgarda-Loki, who set them contests. Thor couldn’t empty a drinking horn, lift a cat, or beat an old woman at wrestling. Next day the king told him the truth. The horn had been joined to the sea, and he had made the tides. The cat was the world serpent. The old woman was Old Age, and nobody beats her.'],
      ['How he nearly caught the world serpent', 'Thor once went fishing with an ox’s head as bait and hooked Jörmungandr, the serpent that goes round the world. They stared at each other, until the giant with him in the boat was frightened and cut the line.'],
    ],
    fits: 'Most of the lighter Norse stories are Thor’s. They take place in the long years when the gods still win. At Ragnarök, the last battle, he meets the serpent again and kills it, then walks nine steps and dies of its poison.',
    know: ['Thursday is his day.', 'He can eat the goats that pull his chariot at night, and bring them back to life in the morning.'],
    remember: 'Thunder and Thursday go with Thor.',
  },
  loki: {
    family: 'Son of a giant, father of Hel, Fenrir and Jörmungandr', kin: ['hel', 'fenrir', 'jormungandr', 'sleipnir', 'baldr'],
    text: 'Loki is the trickster of the Norse gods, who can change into any shape. He is the son of a giant, but lives with the gods as the sworn brother of Odin. He gets them into trouble, and often out of it again, until he goes too far.',
    stories: [
      ['His children', 'With a giantess, Angrboda, Loki had three terrible children: the wolf Fenrir, the serpent Jörmungandr, and Hel, who rules the dead. He was also the mother of a horse. To stop a giant builder finishing a wall on time, he turned himself into a mare and led the builder’s stallion away. He came back with a foal, Sleipnir, which had eight legs.'],
      ['How he had Baldr killed', 'Loki found out that Odin’s son Baldr could be hurt only by mistletoe. The gods were throwing things at Baldr for fun. Loki put a dart of mistletoe in the hand of Hodr, Baldr’s blind brother, and helped him to aim.'],
      ['His punishment', 'Loki turned into a salmon to hide, and was caught in a net. The gods tied him to three rocks under the ground, with a snake dripping poison over his face. His wife Sigyn sits beside him and catches it in a bowl. When she goes to empty it, the poison hits him, and he shakes. That’s what makes earthquakes.'],
    ],
    fits: 'Loki is behind much of what happens to the gods, good and bad: Thor’s hammer, Sif’s golden hair and Odin’s horse all come from his tricks. Killing Baldr turns him from a nuisance into their enemy. At Ragnarök, the last battle, he breaks free and leads the giants against them, and he and Heimdall kill each other.',
  },
  baldr: {
    family: 'Son of Odin and Frigg', kin: ['odin', 'frigg', 'hodr', 'loki', 'hel'],
    text: 'Baldr was the best and brightest of the Norse gods, a son of Odin and Frigg. Everyone loved him. His death is the saddest story in Norse myth, and the start of the end.',
    stories: [
      ['The bad dreams', 'Baldr dreamed that he would die. His father Odin rode to the land of the dead to ask a dead prophetess, who said that the benches there were already being got ready for him. His mother Frigg made everything in the world swear not to hurt him, except the mistletoe, which she thought was too young.'],
      ['How he was killed', 'The gods made a game of throwing weapons at Baldr, as nothing could harm him. Loki gave a dart of mistletoe to Hodr, Baldr’s blind brother, who had been left out, and guided his hand. Baldr fell dead. His wife Nanna died of grief and was laid beside him on his burning ship.'],
      ['How he was nearly brought back', 'A brother, Hermod, rode Odin’s horse for nine nights down to Hel, who rules the dead. She said that Baldr could go if everything in the world, alive or dead, wept for him. Everything did but one giantess, and he had to stay.'],
    ],
    fits: 'Until Baldr’s death the gods have always got out of trouble. This time they can’t. Loki is punished for it, a terrible winter comes, and then Ragnarök, the last battle, in which most of the gods die. But Baldr returns after it to live in the new world, together with Hodr.',
  },
  tyr: {
    family: 'Son of Odin, or of a giant', signs: 'One hand', kin: ['fenrir'],
    text: 'Tyr is the Norse god of war and of keeping one’s word, and has only one hand. He is called a son of Odin in some stories and of a giant in others.',
    stories: [
      ['How he lost his hand', 'The gods were bringing up Fenrir, a wolf and a child of Loki, and only Tyr was brave enough to feed him. When they saw how fast he was growing, and heard that he would destroy them, they decided to tie him up. He broke two great chains. Then they brought a thin ribbon made by dwarfs. Fenrir smelt a trick, and said that he’d let them put it on only if someone laid a hand in his mouth as a promise. Tyr did. The ribbon held. All the gods laughed, except Tyr, who lost his hand.'],
    ],
    fits: 'Tying up Fenrir buys the gods time until Ragnarök, the last battle, when the wolf breaks loose. Tyr pays for it with his sword hand, and with his good name, since he had made a promise that he knew was false. In the last battle he and Garm, the hound of the dead, kill each other.',
    know: ['Tuesday is named after him.', 'He may once have been the chief god, as his name just means god.'],
    remember: 'Two hands less one: Tyr’s day is Tuesday.',
  },
  heimdall: {
    family: 'Son of nine mothers, all sisters', signs: 'Horn', kin: ['bifrost', 'loki', 'ragnarok'],
    text: 'Heimdall is the watchman of the Norse gods. He lives beside Bifröst, the rainbow bridge to Asgard, their home, and looks out for giants. He can see for hundreds of miles by night or day and hear grass growing, and he needs less sleep than a bird.',
    stories: [
      ['His nine mothers', 'Heimdall was born of nine sisters, who may be the waves of the sea. That’s all that the surviving poems say about it.'],
      ['The three kinds of people', 'Calling himself Rig, Heimdall once walked along the shore and stayed three nights each with three couples, poor, comfortable and rich. Each wife later had a child. From them came the three classes of people: slaves, farmers and nobles.'],
      ['His fight with Loki over a necklace', 'Loki stole Freyja’s famous necklace, Brisingamen. Heimdall chased him, and the two fought in the sea in the shape of seals until he got it back.'],
    ],
    fits: 'Heimdall’s whole life is a wait for one moment. When the giants set out for Ragnarök, the last battle, he’ll blow his horn, Gjallarhorn, so loudly that it is heard in every world, and wake the gods. Then he meets his old enemy, Loki, and they kill each other.',
  },
  freyja: {
    family: 'Daughter of Njord, twin of Freyr', signs: 'Chariot pulled by cats, gold necklace', kin: ['freyr', 'njord'],
    text: 'Freyja is the Norse goddess of love, beauty, gold and magic, and of war as well. She is the daughter of the sea god Njord, and the twin sister of Freyr. Cats pull her chariot, and she has a cloak of feathers that lets her fly as a falcon.',
    stories: [
      ['How she got her necklace', 'Freyja saw four dwarfs making a gold necklace more beautiful than anything in the world. They wouldn’t sell it. The price was that she spend a night with each of them, and she paid it. The necklace is called Brisingamen.'],
      ['Her lost husband', 'Freyja’s husband, Od, went away on long journeys and was lost. She looked for him all over the world under different names, and wept tears of red gold.'],
      ['Why the giants want her', 'Giants are always asking for Freyja. The builder of Asgard’s wall wanted her with the Sun and the Moon as his pay, and the giant Thrym stole Thor’s hammer to get her. When Loki suggested that she might go, she snorted so hard that her necklace broke.'],
    ],
    fits: 'Freyja comes from the Vanir, a second tribe of gods. They fought a war with Odin’s tribe, the Æsir, early in the world, and she came to live with them when peace was made. She taught Odin her kind of magic. She takes half of those who die in battle to her own hall, and he gets the rest.',
    remember: 'Cats pull her chariot.',
  },
  freyr: {
    family: 'Son of Njord, twin of Freyja', signs: 'Golden boar', kin: ['freyja', 'njord', 'surtr'],
    text: 'Freyr is the Norse god of sunshine, rain and good harvests. He is the son of the sea god Njord, and the twin brother of Freyja. He rides a boar with golden bristles that light up the dark.',
    stories: [
      ['Why he gave up his sword', 'One day Freyr sat on Odin’s high seat, from which you can see every world. Far off he saw a giant’s daughter, Gerd, whose arms were so bright that they lit up the sea and the sky. He was sick with love. He sent his servant Skirnir to win her, and the price for going was his sword, which could fight by itself. Skirnir offered her golden apples, then threatened her with curses, and she agreed to meet Freyr in nine nights. He complained that even one was too long.'],
      ['His treasures', 'Dwarfs made Freyr the golden boar, and a ship, Skidbladnir, that always has a fair wind. It holds all the gods, and folds up like a cloth to go in a pocket.'],
    ],
    fits: 'Like his sister Freyja, Freyr came from the Vanir, the second tribe of gods, to live with Odin’s after their war. Giving up the sword matters at the very end. At Ragnarök, the last battle, he has to fight Surtr, the fire giant, without it, and is the first of the great gods to fall.',
    know: ['The kings of Sweden said that he was their ancestor.'],
  },
  njord: {
    family: 'Father of Freyr and Freyja, husband of Skadi', kin: ['freyr', 'freyja', 'skadi'],
    text: 'Njord is the Norse god of the sea, the wind and wealth. Sailors and fishermen prayed to him. He is the father of the twins Freyr and Freyja.',
    stories: [
      ['Why he came to live in Asgard', 'There were two tribes of gods, the Æsir, led by Odin, and the Vanir. They fought a war that neither could win. When they made peace they swapped hostages, and Njord and his children went from the Vanir to live with the Æsir in Asgard.'],
      ['Why Skadi married him', 'The gods had killed the father of Skadi, a giantess, and to make up for it they let her choose a husband. She had to pick by looking only at their feet. She chose the most beautiful pair, sure that they were those of Baldr, Odin’s handsome son. They were Njord’s, washed clean by the sea.'],
      ['Why the marriage failed', 'Njord and Skadi couldn’t agree on where to live. He hated the howling of the wolves in her mountains. She couldn’t sleep for the gulls by his sea. They tried nine nights in each, then lived apart.'],
    ],
    fits: 'Njord links the two halves of the family of gods. The war that brought him to Asgard was the first in the world. After Ragnarök, the end of the world, one poem says, he will go home to the Vanir.',
  },
  bragi: {
    family: 'Husband of Idun', signs: 'Harp, long beard', kin: ['idun', 'valhalla'],
    text: 'Bragi is the Norse god of poetry, with a long beard and runes carved on his tongue. He is the husband of Idun, who keeps the apples that stop the gods growing old. In some lists he is a son of Odin.',
    stories: [
      ['The drink that makes people poets', 'Bragi tells this story at a feast. Two dwarfs killed Kvasir, the wisest of men, and brewed mead from his blood. Whoever drinks it becomes a poet. A giant hid it in a mountain with his daughter Gunnlod on guard. Odin drilled a hole in the rock, crawled through as a snake, and spent three nights with her. She let him have three sips. He drained the lot, turned into an eagle and flew home, with the giant behind him. The drops that he spilled on the way are what bad poets get.'],
      ['His quarrel with Loki', 'In one poem Loki bursts into a feast and insults all the gods in turn. Bragi offers him a horse, a sword and a ring to be quiet. Loki calls him a coward who is good only at sitting on benches.'],
    ],
    fits: 'Bragi has few adventures. He is more often the one who tells the stories: in the Prose Edda, the Icelandic book from the 1220s that most of them come from, whole chapters are put into his mouth. He also welcomes dead heroes to Valhalla, Odin’s hall.',
    know: ['He may have been a real man, a poet of the 9th century called Bragi Boddason.'],
  },
  idun: {
    family: 'Wife of Bragi', signs: 'Apples', kin: ['bragi', 'loki'],
    text: 'Idun is the Norse goddess who keeps the apples of youth. When the gods feel old they eat one, and are young again. She is the wife of Bragi, the god of poetry.',
    stories: [
      ['How a giant carried her off', 'The giant Thjazi, in the shape of an eagle, had caught Loki, and would let him go only if he brought him Idun and her apples. Loki told her that he had found some even better apples in a wood outside Asgard, and that she should bring hers to compare. Thjazi swooped down and carried her off to his mountain.'],
      ['How she was brought home', 'Without Idun the gods grew grey and bent. They found out who had last been seen with her, and told Loki to fetch her back or die. He borrowed Freyja’s falcon cloak, flew to the giant’s house, turned Idun into a nut and flew off with her in his claws. Thjazi came after them as an eagle. The gods lit a great fire on the walls. It burned his wings, and they killed him.'],
    ],
    fits: 'What happens to Idun leads to another story. The giant Thjazi’s daughter, Skadi, comes to Asgard in armour to avenge him, and ends up married to Njord. It also shows that the Norse gods, unlike the Greek ones, can grow old and die.',
  },
  sif: {
    family: 'Wife of Thor', signs: 'Golden hair', kin: ['thor', 'loki', 'mjolnir'],
    text: 'Sif is the wife of Thor, the god of thunder, and is famous for her golden hair. She has a son, Ull, the god of archery, from before she married Thor.',
    stories: [
      ['How she lost her hair', 'Loki, the trickster, cut off all Sif’s hair one night while she slept. Thor was going to break every bone in his body. Loki promised to get her something better, and went to the dwarfs. They made a head of hair out of real gold, so fine that it moved in the wind, and it grew on her head like her own.'],
      ['The treasures the dwarfs made', 'Loki was so pleased with the golden hair that he bet his head with two other dwarfs, Brokk and Eitri, that they couldn’t do as well. They made Odin a gold ring that drips eight more like it every ninth night, Freyr a golden boar, and Thor his hammer. The gods judged the hammer the best thing of all. Loki had lost. He said that they could have his head, but not his neck, so they sewed up his mouth instead.'],
    ],
    fits: 'Sif has a small part, but her haircut is why the gods have their greatest treasures, among them the hammer that keeps the giants away until Ragnarök, the last battle. Her hair is often taken to stand for ripe corn, with Thor as the god who brings the rain.',
    remember: 'Her golden hair may stand for ripe corn.',
  },
  hel: {
    family: 'Daughter of Loki', kin: ['loki', 'fenrir', 'jormungandr', 'baldr'],
    text: 'Hel rules the Norse land of the dead, which is called Hel too. She is a daughter of Loki, the trickster, and the giantess Angrboda. Half of her is the colour of flesh and half is blue-black, like a corpse.',
    stories: [
      ['How she came to rule the dead', 'A prophecy told the gods that Loki’s three children by Angrboda would bring disaster. Odin had them fetched. He threw the serpent Jörmungandr into the sea, kept the wolf Fenrir in Asgard, and sent Hel down to the cold world of Niflheim. He gave her power over everyone who dies of sickness or old age. Those who die in battle go to Odin or Freyja.'],
      ['The bargain to free Baldr', 'When Odin’s son Baldr was killed and came to Hel, his brother Hermod rode down to ask for him back. Hel said that she would let him go if everything in the world wept for him, to prove that he was as well loved as people said. One giantess refused, and Hel kept him.'],
    ],
    fits: 'Hel’s is not a place of punishment, just a grey one where most people go. She holds on to Baldr until after Ragnarök, the last battle. By then her father, Loki, has led an army of her dead against the gods.',
    know: ['The English word hell comes from the same root.', 'Her dish was called Hunger, and her knife Famine.'],
  },
  hodr: {
    family: 'Son of Odin, brother of Baldr', kin: ['baldr', 'loki', 'odin'],
    text: 'Hodr is a blind Norse god, a son of Odin. He killed his own brother, Baldr, without meaning to.',
    stories: [
      ['How he was tricked into killing his brother', 'Baldr’s mother, Frigg, had made everything in the world promise not to hurt Baldr, so the gods were amusing themselves by throwing things at him. Hodr stood at the edge, because he couldn’t see and had nothing to throw. Loki, the trickster, came up and asked why he wasn’t joining in. He put a dart of mistletoe in his hand, the one thing that hadn’t promised, and pointed him in the right direction. Baldr fell dead.'],
      ['How Baldr was avenged', 'The gods couldn’t take revenge on the spot, because they were in a holy place. Odin had another son, Vali, for that purpose. He grew to full size in a day, and killed Hodr when he was one night old, before he had washed his hands or combed his hair.'],
    ],
    fits: 'Hodr throws the dart, but Loki is to blame. It is the first time that one god kills another, and it leads to Ragnarök, the last battle. After the world has been burned and made new, Hodr and Baldr come back from the dead and live side by side in peace.',
  },
  vidar: {
    family: 'Son of Odin and a giantess', signs: 'Thick shoe', kin: ['odin', 'fenrir'],
    text: 'Vidar is a son of Odin and a giantess, Grid. He is called the silent god, and is nearly as strong as Thor. He has one great job to do, at the end of the world.',
    stories: [
      ['How he avenges Odin', 'At Ragnarök, the last battle, the wolf Fenrir swallows Odin. Vidar comes forward, puts one foot on the wolf’s lower jaw, takes hold of the upper one, and tears its mouth apart. In another version he stabs it to the heart. His shoe has been in the making since the world began: it’s put together from the scraps that people cut from the toes and heels when they make their own. So anyone who wants to help the gods should throw those scraps away.'],
    ],
    fits: 'Vidar says and does almost nothing in the earlier stories. He is waiting. He avenges his father, as Vali avenged Baldr, and is one of the few gods who live through the fire. With Vali, and Thor’s two sons, who have their father’s hammer, he makes his home in the new world.',
  },
  skadi: {
    family: 'A giant’s daughter, wife of Njord', signs: 'Skis, bow', kin: ['njord', 'loki'],
    text: 'Skadi is a Norse giantess of the mountains, who hunts on skis with a bow. She came to live among the gods, and was married for a time to Njord, the god of the sea.',
    stories: [
      ['How she came to choose a husband', 'Skadi’s father, the giant Thjazi, had carried off Idun and her apples of youth, and the gods had killed him. Skadi put on her helmet and armour and came to Asgard alone to avenge him. They offered her terms. She could have a husband, but must choose by looking only at the feet. She thought that she had picked Baldr, the most handsome, and it was Njord. They also had to make her laugh, which she thought impossible. Loki tied one end of a rope to a goat’s beard and the other to his own private parts. They pulled and squealed, he fell into her lap, and she laughed. Last, Odin threw her father’s eyes into the sky as two stars.'],
      ['Why the marriage failed', 'Skadi married Njord, the sea god, but it failed, because Skadi couldn’t sleep for the gulls and Njord couldn’t stand the wolves. She went back to her mountains.'],
    ],
    fits: 'Skadi’s story begins when her father carries off the goddess Idun and is killed for it. Later, when Loki is tied up for killing Baldr, it is she who hangs the poisonous snake over his face. He had once made her laugh, but he had also led her father to his death.',
    know: ['Scandinavia may be named after her.'],
  },
  fenrir: {
    family: 'Son of Loki', kin: ['loki', 'tyr', 'odin', 'vidar'],
    text: 'Fenrir is a giant wolf, a son of Loki, the trickster, and the giantess Angrboda. His sister is Hel, who rules the dead, and his brother is the serpent Jörmungandr. He will kill Odin, the chief of the gods.',
    stories: [
      ['Growing up in Asgard', 'The gods had been warned about Loki’s children, so they kept the wolf where they could watch him. He grew bigger every day, and only the god Tyr dared to feed him.'],
      ['How the gods tied him up', 'The gods asked Fenrir to test his strength against a chain, and he snapped it. He snapped a second, twice as strong. Then they had dwarfs make a ribbon out of six impossible things: the sound of a cat’s step, a woman’s beard, the roots of a mountain, a bear’s sinews, a fish’s breath and a bird’s spit. Fenrir didn’t trust it. He agreed only if one of them put a hand in his mouth, and Tyr did. The ribbon held, and he bit off the hand. They wedged his jaws open with a sword.'],
    ],
    fits: 'Fenrir lies tied up through all the later stories, and everyone knows that it won’t last. At Ragnarök, the last battle, he breaks loose, his lower jaw on the ground and his upper one against the sky, and swallows Odin. Odin’s son Vidar kills him at once. The gods’ own fear and trickery had helped to make him their enemy.',
  },
  jormungandr: {
    family: 'Child of Loki', kin: ['loki', 'thor'],
    text: 'Jörmungandr is the serpent that lies in the sea all the way round Midgard, the world of people, with its tail in its mouth. It is a child of Loki, the trickster, and the giantess Angrboda. Fenrir the wolf and Hel are its brother and sister. Its great enemy is Thor.',
    stories: [
      ['How it came to live in the sea', 'Odin had been told that Loki’s children would bring disaster. He threw the serpent into the ocean, where it grew until it could go round the whole world.'],
      ['How Thor nearly caught it', 'Thor went out in a boat with a giant, Hymir, and used the head of the giant’s best ox as bait. The serpent took it. Thor pulled so hard that his feet went through the bottom of the boat and stood on the sea bed. He had its head out of the water and his hammer raised when Hymir, white with fear, cut the line.'],
      ['How Thor tried to lift it', 'Before that, a giant king had asked Thor to pick up his cat. He could lift only one paw. It was the serpent in disguise, and the giants had been terrified that he’d moved it at all.'],
    ],
    fits: 'Thor and the serpent meet three times, and the third is at Ragnarök, the last battle. The serpent comes on to the land, spitting poison over the sky and the sea. Thor kills it at last, walks back nine steps, and falls dead from the poison.',
  },
  sleipnir: {
    family: 'Child of Loki and a giant’s stallion', kin: ['odin', 'loki'],
    text: 'Sleipnir is Odin’s horse, grey, with eight legs, and the best of all horses. He can run over the sea and through the air, and even to the land of the dead. His mother is Loki.',
    stories: [
      ['How he was born', 'When the gods had just settled in Asgard, a builder offered to put up a wall round it in a single winter. For pay he wanted the goddess Freyja, the Sun and the Moon. Loki talked the gods into agreeing, as nobody could do it in the time. But the builder had a stallion, Svadilfari, who hauled huge rocks all night, and three days before summer it was nearly finished. The gods told Loki to put it right or die. He turned himself into a mare and galloped off into the woods, with the stallion after him. The wall wasn’t done. The builder flew into a rage and showed himself to be a giant, and Thor killed him. Months later Loki came home with a foal that had eight legs, and gave him to Odin.'],
      ['His ride to the land of the dead', 'When Odin’s son Baldr was killed, another son, Hermod, rode Sleipnir for nine nights through dark valleys and jumped the gates of Hel to ask for him back.'],
    ],
    fits: 'Sleipnir comes from the first days of Asgard, and carries Odin in all the later stories, to his last ride at Ragnarök, the final battle. He shows Loki at his most useful, getting the gods out of a mess that he had got them into.',
    know: ['Ásbyrgi, a horseshoe-shaped canyon in Iceland, is said to be his hoofprint.'],
  },
  'huginn-and-muninn': {
    where: 'With Odin, in Asgard', kin: ['odin'],
    text: 'Huginn and Muninn are two ravens who belong to Odin, the chief of the Norse gods. Their names mean Thought and Memory, or Mind.',
    stories: [
      ['What they do each day', 'Odin sends them out at dawn to fly over the whole world. They come back by breakfast, sit on his shoulders and tell him everything they have seen and heard. That is why he is called the raven god. In a poem he says that he is afraid each day that Thought won’t come back, but that he fears even more for Memory.'],
      ['Why Vikings watched for ravens', 'Ravens feed on the dead after a battle, so a raven overhead was a sign that Odin was near. Viking leaders flew banners with a raven on them. If its wings seemed to flap, they would win.'],
    ],
    fits: 'The two ravens are part of Odin’s endless search for knowledge, along with the eye he gave for a drink from the well of wisdom and his nine nights on the world tree. He is collecting news because he knows that Ragnarök, the end of the gods, is coming and wants to be ready.',
    remember: 'Hug sounds like the Norse word for mind, and Muninn is like memory.',
  },
  valkyries: {
    where: 'With Odin, in Valhalla', kin: ['odin', 'valhalla'],
    text: 'The valkyries are women who ride over battlefields for Odin, the chief of the Norse gods, and decide who will die. Their name means choosers of the slain.',
    stories: [
      ['Where they take the dead', 'The valkyries take the best of the dead warriors to Valhalla, Odin’s great hall, and there they bring them mead to drink. Freyja, the goddess of love and war, gets the other half of the dead.'],
      ['The valkyrie who slept in a ring of fire', 'Odin told the valkyrie Brynhild, or Sigrdrifa, to give victory to one king, and she gave it to the other. He pricked her with a sleep thorn and laid her in a ring of fire on a mountain. She swore to marry only a man who knew no fear. The hero Sigurd, who had killed the dragon Fafnir, rode through the flames and woke her. Later he was given a drink that made him forget her, and helped another man to win her by a trick. When she found out she had him killed, then died on his funeral fire.'],
    ],
    fits: 'The valkyries link the world of people to that of the gods. Every warrior they choose is one more for Odin’s army at Ragnarök, the last battle. That’s why the best men seem to die young: he needs them.',
    know: ['Wagner’s Ride of the Valkyries is about them, and his opera Siegfried has Brynhild’s rescue.'],
  },
  ymir: {
    family: 'The first of the giants', kin: ['odin', 'niflheim', 'muspelheim', 'midgard'],
    text: 'Ymir was the first giant, and the first living thing in Norse myth. All the frost giants come from him, and the world is made from his body.',
    stories: [
      ['How he came from ice', 'Before there was a world there was only a gap, Ginnungagap, with the ice of Niflheim on one side and the fire of Muspelheim on the other. Where the heat met the ice it melted, and the drops became Ymir. As he slept, a man and a woman grew from the sweat of his armpit, and one of his legs had a son with the other. He lived on the milk of a cow, Audhumla.'],
      ['How the first god appeared', 'The cow licked the salty ice. On the first day a man’s hair came out, on the second his head, and on the third all of him. He was Buri, the grandfather of Odin.'],
      ['How the world was made from his body', 'Odin and his brothers Vili and Ve killed Ymir. So much blood ran out that all the giants drowned except one couple. The brothers made the earth from his flesh, the sea from his blood, the mountains from his bones, the sky from his skull and the clouds from his brains.'],
    ],
    fits: 'Ymir’s story comes first in Norse mythology, and it explains the rest. The giants never forgive the gods for the killing, and the feud goes on until Ragnarök, the last battle, when they destroy each other and the earth sinks back into the sea.',
  },
  'ni-hoggr': {
    where: 'Under a root of Yggdrasil, the world tree', kin: ['yggdrasil', 'ratatoskr', 'niflheim'],
    text: 'Níðhöggr is a dragon who lies under Yggdrasil, the world tree, and gnaws at one of its roots. He also chews the bodies of the dead.',
    stories: [
      ['His quarrel with the eagle', 'An eagle sits at the top of the tree and hates the dragon at the bottom. The two never meet. A squirrel, Ratatoskr, runs up and down the trunk carrying their insults, and makes sure that neither forgets.'],
      ['The hall where he chews the dead', 'Among the dead there is a hall whose walls are woven from snakes, with poison dripping through the roof. Murderers and people who broke their oaths wade there through heavy streams. It’s there that Níðhöggr sucks the bodies of the dead.'],
    ],
    fits: 'The dragon stands for the slow damage that is always being done to the world. The tree is eaten from above by deer and from below by him, and the Norns, who decide everyone’s fate, have to water it every day. In the poem that tells of Ragnarök, the end of the world, he is there at the end, flying up over the new world with dead bodies in his wings. Nobody is sure what that means.',
  },
  ratatoskr: {
    where: 'On Yggdrasil, the world tree', kin: ['yggdrasil', 'ni-hoggr'],
    text: 'Ratatoskr is a squirrel who lives on Yggdrasil, the great ash tree that holds up the Norse worlds. His name probably means drill-tooth.',
    stories: [
      ['The insults he carries', 'At the top of the tree sits an eagle, with a hawk between its eyes. At the bottom the dragon Níðhöggr gnaws at a root. They can’t hear one another, so Ratatoskr runs up and down all day and tells each of them the rude things the other has said.'],
    ],
    fits: 'Ratatoskr is in only two short passages of the old books, but he makes the tree a living place. It has deer eating its leaves, a dragon at its roots, women watering it, and gossip going up and down. All of them carry on until Ragnarök, the end of the world, when the tree shakes.',
    know: ['Some people think that the scolding noise of a red squirrel gave the Norse the idea.'],
  },
  surtr: {
    family: 'A giant of Muspelheim', where: 'Muspelheim, the land of fire', kin: ['muspelheim', 'freyr', 'ragnarok'],
    text: 'Surtr is a giant who guards Muspelheim, the land of fire. His name means the black one. He has a sword of flame, brighter than the sun.',
    stories: [
      ['How he burns the world', 'At the end of the world the sky splits open and Surtr rides out at the head of the sons of Muspel, with fire before and behind him. Bifröst, the rainbow bridge to the home of the gods, breaks under their weight. On the battlefield he meets Freyr, the god of sunshine and harvests. Freyr once gave away a sword that could fight by itself, to win the giantess Gerd, and now has only an antler. Surtr kills him. When most of the gods and monsters are dead, he throws fire over the earth and burns everything.'],
    ],
    fits: 'Surtr is there at both ends of the story. His land of fire was one of the two places that existed before the world, and its heat melted the ice that became Ymir, the first giant. He waits at its border all through the age of the gods, and at Ragnarök, the last battle, he burns up the world that his fire helped to begin.',
    know: ['The island of Surtsey, which rose out of the sea off Iceland in 1963, is named after him.'],
  },
  norns: {
    where: 'By a well under Yggdrasil, the world tree', kin: ['yggdrasil'],
    text: 'The Norns are three women who decide the fate of everyone, gods as well as people. They live by the well of Urd, under one of the roots of Yggdrasil, the world tree. Their names are Urd, Verdandi and Skuld.',
    stories: [
      ['How they look after the world tree', 'Every day the Norns take water and white clay from the well and pour it over the tree, so that its branches don’t rot. They carve on wood how long each life will be. The gods ride there each day to hold their court.'],
      ['The boy whose life was tied to a candle', 'There were lesser Norns too, who came when a child was born. An Icelandic story tells of three at the cradle of a boy called Nornagest. Two gave him good fortune. The third, who had been pushed off her seat, said that he’d live no longer than the candle burning beside him. The oldest blew it out and told his mother to hide it. He lived for 300 years, until he let a king light it.'],
    ],
    fits: 'When the Norns arrive, early in the world, the gods’ carefree time is over. Not even Odin can change what they have decided, which is why he can prepare for Ragnarök, the last battle, but not prevent it.',
    know: ['Their names are often taken as what has been, what is and what shall be.', 'The “weird sisters” in Macbeth are cousins of theirs: weird is the Old English word for fate.'],
  },
  yggdrasil: {
    where: 'At the centre of the nine worlds', kin: ['odin', 'norns', 'ni-hoggr', 'ratatoskr', 'asgard', 'midgard'],
    text: 'Yggdrasil is a giant ash tree at the centre of the Norse universe. The nine worlds of gods, giants, people and the dead are all held in it or round it.',
    stories: [
      ['Where its three roots go', 'One root goes to the gods, where the Norns, who decide fate, sit beside the well of Urd. One goes to the frost giants, where the well of Mimir holds all wisdom. One goes down to Niflheim, the land of ice, where the dragon Níðhöggr gnaws at it.'],
      ['Why Odin hung himself on it', 'Odin, the chief of the gods, hung on it for nine nights, wounded with a spear, as a sacrifice “of myself to myself”. He looked down, saw the runes, and took them up with a scream. That is how he learned the secret of writing and magic. The tree’s name probably means Odin’s horse, because the gallows was called a horse.'],
    ],
    fits: 'Everything in Norse myth happens somewhere in this tree. It suffers all the time, bitten by deer, snakes and the dragon, and the Norns keep it alive. At Ragnarök, the end of the world, it shakes and groans but isn’t said to fall. Two people, Lif and Lifthrasir, live through the fire by hiding in a wood that is probably the tree itself, and everyone after comes from them.',
  },
  asgard: {
    where: 'Joined to Midgard by Bifröst, the rainbow bridge', kin: ['bifrost', 'valhalla', 'odin'],
    text: 'Asgard is the home of the Æsir, the main tribe of Norse gods, led by Odin. Each has a hall there. Odin’s Valhalla, for warriors killed in battle, is the most famous. It is joined to Midgard, the world of people, by the rainbow bridge, Bifröst.',
    stories: [
      ['How its wall was built', 'Asgard’s first wall was knocked down in the war between the two tribes of gods, the Æsir and the Vanir. A builder offered to make a new one that no giant could climb. He asked for the goddess Freyja, the Sun and the Moon if he finished by the first day of summer. With his horse Svadilfari he very nearly did. Loki, the trickster, turned himself into a mare and led the horse away. The builder lost his temper, and the gods saw that he was a giant. They had sworn that he’d be safe, but Thor killed him.'],
    ],
    fits: 'Asgard is where most of the stories start and finish. The gods built it after they had made the world from the body of Ymir, the first giant. Getting the wall by breaking an oath is one of the first wrongs they do. In the end it doesn’t help: at Ragnarök, the last battle, the giants come over the bridge, and Asgard burns.',
    remember: 'The -gard is like garden or yard: a place with a fence.',
  },
  midgard: {
    where: 'In the middle, inside a wall made from Ymir’s eyebrows', kin: ['ymir', 'jormungandr', 'asgard'],
    text: 'Midgard is the world of people, in the middle of the Norse universe. It is a round land with the sea all the way round, and in the sea lies the serpent Jörmungandr.',
    stories: [
      ['How it was made', 'When Odin and his brothers killed Ymir, the first giant, they made the earth from his flesh and the sea from his blood. They used his eyebrows to make a fence round the middle of it, to keep people safe from the other giants.'],
      ['The first people', 'Walking along the shore, the three gods found two trees, or pieces of driftwood. They made them into a man, Ask, and a woman, Embla. One gave them breath and life, one gave them minds and movement, and one gave them faces, speech, hearing and sight. All people come from them.'],
    ],
    fits: 'Midgard is between Asgard, the home of the gods, above it, and Jotunheim, the land of the giants, outside. Thor’s main job is to keep the giants out. At Ragnarök, the end of the world, it burns and sinks into the sea. Then it rises again, green, and two people who had been hidden begin the human race once more.',
    know: ['The same word in Old English gave Tolkien his Middle-earth.'],
  },
  jotunheim: {
    where: 'Beyond Midgard, to the east', kin: ['thor', 'skadi'],
    text: 'Jotunheim is the land of the giants, the enemies and also the relations of the Norse gods. It is cold, wild and mountainous, and lies beyond the edge of the world of people. Its main stronghold is called Utgard.',
    stories: [
      ['Thor’s visit to the giants', 'Thor went there with Loki and two servants. On the way they slept in an odd-shaped house, which turned out to be the glove of a giant. In Utgard the king set them contests. Loki lost an eating match to someone who ate the plates too: he was Fire. Thor’s servant lost a race to Thought. Thor himself lost a wrestling match to an old woman, who was Old Age.'],
      ['The giant who got drunk in Asgard', 'Odin once raced a giant, Hrungnir, back to Asgard. Hrungnir got drunk there and threatened to kill everyone. Thor fought him, and smashed him with his hammer. A piece of the giant’s whetstone stuck in Thor’s head and is there still.'],
    ],
    fits: 'The giants come from Ymir, whom the gods killed to make the world, so there is a feud from the start. But the two sides also marry and have children: Thor’s mother, Freyr’s wife, Skadi and Loki are all from giant families. At Ragnarök, the last battle, the giants set out from here for the last time.',
    know: ['Norway’s highest mountains are called Jotunheimen.'],
  },
  muspelheim: {
    where: 'The far south', kin: ['surtr', 'niflheim', 'ymir'],
    text: 'Muspelheim is the land of fire, in the south. It is so hot that only those who were born there can bear it. The giant Surtr guards its border with a flaming sword.',
    stories: [
      ['How its heat began the world', 'Before the world was made there were only two places, Muspelheim, all flames, and Niflheim, all ice, with an empty gap between them. Heat from one melted the ice from the other. The drops came to life as Ymir, the first giant.'],
      ['How it made the stars', 'After Odin and his brothers had made the world from Ymir’s body, they caught sparks flying out of Muspelheim and set them in the sky as the stars. The Sun was made from one of the sparks as well.'],
    ],
    fits: 'Muspelheim gives life at the beginning and takes it away at the end. At Ragnarök, the last battle, Surtr leads its people out, the rainbow bridge breaks under them, and his fire burns up the earth.',
  },
  niflheim: {
    where: 'The far north', kin: ['muspelheim', 'hel', 'ymir', 'ni-hoggr'],
    text: 'Niflheim is the land of ice, cold and mist, in the north. Its name means home of mist. It is one of the two places that were there before the world.',
    stories: [
      ['How its ice began the world', 'In the middle of it is a spring, Hvergelmir, and eleven rivers flow from that. In the beginning their water froze as it ran into the empty gap to the south. Where it met the heat of Muspelheim, the land of fire, it dripped and became Ymir, the first giant.'],
      ['How it became the land of the dead', 'Odin sent Hel, the daughter of Loki, here, and gave her the people who died of illness or old age. Her kingdom is in it or below it. When Odin’s son Baldr was killed, his brother Hermod rode for nine nights through valleys so dark that he couldn’t see, to reach her gate.'],
    ],
    fits: 'Niflheim is at the start of everything, and later becomes the lowest place in the Norse universe. One of the roots of Yggdrasil, the world tree, goes down to it, and the dragon Níðhöggr gnaws there.',
    remember: 'The first part means mist, like nebula.',
  },
  valhalla: {
    where: 'Asgard', kin: ['odin', 'valkyries', 'asgard'],
    text: 'Valhalla is Odin’s great hall in Asgard, the home of the gods. Its name means hall of the slain. Half of the warriors who die in battle go there, chosen by the valkyries, and the goddess Freyja has the rest.',
    stories: [
      ['A day in Valhalla', 'The hall is roofed with shields and has spears for rafters. Every morning the warriors arm themselves, go outside and fight each other to the death. By evening their wounds have healed, and they ride in to dinner together. They eat a boar that is cooked each day and alive again next morning. They drink mead from the udder of a goat that feeds on the tree over the roof. Odin eats nothing. He gives his meat to his two wolves, and lives on wine.'],
    ],
    fits: 'Going to Valhalla sounds like a reward, but it has a purpose. Odin knows that Ragnarök, the last battle, is coming, and is building an army. On that day the warriors will march out through the 540 doors, 800 from each. The gods lose all the same. A person who died of old age or illness went instead to Hel, in the cold world below.',
  },
  bifrost: {
    where: 'Between Midgard and Asgard', kin: ['heimdall', 'asgard', 'midgard'],
    text: 'Bifröst is the rainbow bridge between Asgard, the home of the Norse gods, and Midgard, the world of people. Its red band is fire, to keep the giants off.',
    stories: [
      ['Who uses it', 'The gods built it with great skill. They ride over it every day to hold their court by the well of Urd, under the world tree. Thor has to walk and wade through rivers, because his thunder might set the bridge on fire.'],
      ['Who guards it', 'Heimdall lives at the Asgard end. He sees for hundreds of miles, hardly sleeps, and has a horn, Gjallarhorn, to blow if the giants come.'],
    ],
    fits: 'Bifröst is the way in to Asgard, so it’s where the last battle, Ragnarök, begins. The giants of fire, led by Surtr, ride up it from the south, and it breaks under them. By then Heimdall has blown his horn, and the gods are putting on their armour.',
  },
  mjolnir: {
    where: 'With Thor, in Asgard', kin: ['thor', 'sif', 'loki'],
    text: 'Mjölnir is the hammer of Thor, the Norse god of thunder. It never misses, and always comes back to his hand. It protects the gods and people from the giants, and was used to bless weddings and funerals too.',
    stories: [
      ['How it was made', 'Loki, the trickster, had cut off the hair of Thor’s wife, Sif, and had to get dwarfs to make her new hair of gold. Then he bet his own head that two other dwarfs, Brokk and Eitri, couldn’t make anything as good. While they worked, Loki turned into a fly and bit them. He stung Brokk on the eyelid, and for a moment the bellows stopped. So the handle came out a little short. The gods still said that the hammer was the best of all their treasures.'],
      ['How it was stolen', 'The giant Thrym hid it eight miles under the ground and wanted the goddess Freyja in exchange. Thor went to him dressed as the bride, got the hammer back when it was laid in his lap, and killed the whole wedding party.'],
    ],
    fits: 'As long as Thor has the hammer, the giants can’t win. Many of the stories in the middle of Norse myth are about keeping it or using it. At Ragnarök, the last battle, he kills the world serpent, Jörmungandr, with it, and dies. His sons Modi and Magni pick it up in the new world.',
    know: ['Vikings wore little hammers round their necks. One mould has been found that made both hammers and Christian crosses.'],
  },
  ragnarok: {
    where: 'The last battle is on a plain called Vigrid', kin: ['odin', 'fenrir', 'thor', 'jormungandr', 'heimdall', 'loki', 'surtr', 'vidar'],
    text: 'Ragnarök is the end of the Norse gods and the world: a last battle against the giants and monsters. The name means the fate of the gods.',
    stories: [
      ['The signs that it’s coming', 'First comes Fimbulwinter, three winters with no summer between them, when brothers kill each other for greed. Wolves swallow the Sun and the Moon. The earth shakes, and everything that was tied up breaks loose, including Loki and his son, the wolf Fenrir. Heimdall, the watchman, blows his horn.'],
      ['Who kills whom', 'Loki sails in with the dead, the serpent Jörmungandr comes out of the sea, and Surtr leads the fire giants. Fenrir swallows Odin, and Odin’s son Vidar tears the wolf’s jaws apart. Thor kills the serpent and dies from its poison. Surtr kills Freyr. Tyr and the hound Garm, and Heimdall and Loki, kill each other. Then Surtr burns the world, and it sinks into the sea.'],
      ['What happens afterwards', 'A new earth comes up, green, with corn that grows without being sown. Vidar and Vali, and Thor’s sons with his hammer, are alive. Baldr and Hodr come back from the dead. In the grass they find the golden chess pieces that the old gods used to play with. A man and a woman, Lif and Lifthrasir, have hidden from the fire and start the human race again.'],
    ],
    fits: 'Ragnarök is the end of Norse mythology, and the other stories lead to it: the gods kill Ymir, the first giant, tie up the wolf Fenrir, lose Odin’s son Baldr, and punish Loki for his death. The gods have known it all along from a prophecy, and fight anyway.',
    know: ['Wagner’s opera about it is called Götterdämmerung, or Twilight of the Gods.'],
  },
};
