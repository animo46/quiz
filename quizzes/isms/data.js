// Isms: name the movement or belief from what it holds. Several share an idea, so each clue says what sets it apart.
//
// An entry: item(name, what it holds, a hint, other accepted answers).
import { item } from '../../js/shared/clues.js';

export const PAGES = [
  {
    id: 'politics', title: 'Politics and economics', years: '12 isms', colour: 'red',
    entries: [
      item('Anarchism', 'Society can run itself with no state or rulers at all', 'Its symbol is a circled A'),
      item('Communism', 'A classless society where property is owned in common', 'Marx and Engels wrote its manifesto in 1848'),
      item('Fascism', 'A nation united under one all-powerful leader, opposed to liberals and the left', 'Named after the Roman bundle of rods carried as a sign of power'),
      item('Conservatism', 'Keep what works, and change things slowly', 'Edmund Burke is called its founder'),
      item('Libertarianism', 'The state should do as little as possible, leaving people free', 'Its American party has a porcupine as its emblem', ['Libertarian']),
      item('Feminism', 'Women should have the same rights and chances as men', 'Its waves: votes, then work and the home, then much more'),
      item('Totalitarianism', 'A state that controls every part of public and private life', 'Hannah Arendt wrote about its origins'),
      item('Isolationism', 'Keep out of other countries’ wars and alliances', 'The United States, until Pearl Harbor'),
      item('Pacifism', 'War and violence are never justified', 'Conscientious objectors refused to fight in the World Wars'),
      item('Mercantilism', 'A country grows rich by selling abroad and piling up gold', 'European trading powers of the 16th to 18th centuries'),
      item('Monetarism', 'Control the amount of money in circulation to control inflation', 'Milton Friedman, and early Thatcherism'),
      item('Protectionism', 'Shield home industries from foreign competition with tariffs', 'The opposite of free trade'),
    ],
  },
  {
    id: 'philosophy', title: 'Philosophy', years: '12 isms', colour: 'blue',
    entries: [
      item('Stoicism', 'Accept what you can’t control and keep calm', 'Taught in Athens from a painted porch'),
      item('Epicureanism', 'Live simply and seek pleasure, meaning peace of mind', 'Founded in a garden in Athens', ['Epicurianism']),
      item('Cynicism', 'Live by nature, and scorn wealth and convention', 'Its name comes from the Greek for dog-like'),
      item('Nihilism', 'Nothing has any meaning or value', 'From the Latin for nothing'),
      item('Existentialism', 'We aren’t born with a purpose; we make our own', 'Sartre: existence comes before essence'),
      item('Utilitarianism', 'The right act is the one that brings the greatest happiness to the most people', 'Jeremy Bentham and John Stuart Mill'),
      item('Empiricism', 'All knowledge comes from experience and the senses', 'Locke, Berkeley and Hume'),
      item('Rationalism', 'Reason, not the senses, is the source of knowledge', 'Descartes, Spinoza and Leibniz'),
      item('Solipsism', 'Only your own mind can be known to exist', 'From the Latin for oneself alone'),
      item('Determinism', 'Everything that happens was bound to happen, caused by what came before', 'It leaves little room for free will'),
      item('Hedonism', 'Pleasure is the highest good', 'From the Greek for pleasure'),
      item('Pragmatism', 'An idea is true if it works in practice', 'An American school: William James and John Dewey'),
    ],
  },
  {
    id: 'belief', title: 'Religion and belief', years: '7 isms', colour: 'yellow',
    entries: [
      item('Atheism', 'There is no god', 'From the Greek for without a god'),
      item('Agnosticism', 'Whether God exists can’t be known', 'Coined by T. H. Huxley in 1869'),
      item('Deism', 'God made the world, then left it to run by itself', 'Like a watchmaker, say its followers'),
      item('Pantheism', 'God and the universe are one and the same', 'Spinoza is its best-known thinker'),
      item('Monotheism', 'There is only one God', 'Judaism, Christianity and Islam'),
      item('Animism', 'Animals, plants, rivers and mountains all have spirits', 'From the Latin for soul'),
      item('Calvinism', 'God has already chosen who will be saved', 'A reformer in 16th-century Geneva'),
    ],
  },
  {
    id: 'art', title: 'Art and architecture', years: '10 isms', colour: 'lilac',
    entries: [
      item('Impressionism', 'Quick brushstrokes catching the light outdoors, in 1870s Paris', 'Named in mockery after Monet’s picture of Le Havre at sunrise', ['=Impressionism']),
      item('Pointillism', 'Pictures made of tiny dots of pure colour', 'Georges Seurat’s Sunday afternoon on an island in the Seine'),
      item('Fauvism', 'Wild, unnatural colours, around 1905', 'Its painters were called wild beasts; Matisse led them'),
      item('Expressionism', 'Distorted shapes to show feelings, not how things look', 'Munch’s The Scream led the way', ['=Expressionism']),
      item('Cubism', 'Objects broken up and shown from several angles at once', 'Picasso and Braque, around 1907'),
      item('Futurism', 'Speed, machines and the modern city, from Italy in 1909', 'Its manifesto called for museums to be destroyed'),
      item('Dadaism', 'Art as nonsense, in protest at the First World War', 'A urinal signed R. Mutt was sent in as a sculpture', ['Dada']),
      item('Surrealism', 'Dreams and the unconscious mind', 'Dalí’s melting clocks'),
      item('Brutalism', 'Buildings of raw, bare concrete', 'London’s Barbican and National Theatre'),
      item('Minimalism', 'As little as possible: plain shapes and nothing extra', 'Less is more'),
    ],
  },
];
