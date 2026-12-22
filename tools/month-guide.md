# Writing Quiz of the Month

Fifteen clues on the month's news, played by a general audience: mostly in the UK, so not US-centric, but with
stories from around the world. Each clue is one or two sentences describing a story from the month, and the player
types a short answer within a minute. Quiz of the Year (`quizzes/quiz-of-the-year/data.js`) is the model for the style.

## What makes a good question

- Distinct, surprising, memorable stories that people talk about: records and firsts in sport, science and space
  discoveries, remarkable places, animals and nature, technology, culture (films, books, music, art, TV), odd and
  quirky news, landmark moments. The best answers make players say "oh, I know this!".
- The answer is a specific, short, nameable thing: a place, a person, a work, an object, an animal, an organisation,
  a term. Never a number, a date or a vague phrase.
- Fair and gettable for someone who follows the news, with enough detail to pin down one answer, and a hint for those
  who missed the story (a well-known fact about the answer).
- The clue never contains the answer, any of its other names, or a giveaway word from them.
- One question per story and a spread of subjects: no more than two on war, conflict or disasters, and no more than
  three on any one subject. Mix places, things, works and people, spread through the month.

## What to avoid

- Election results, who became leader, appointments, resignations, routine politics and legislation, and court cases
  about politicians.
- Deaths as the story, and death tolls. Disasters are only fine where the answer is an interesting place or thing and
  the clue is respectful.
- "X happened again" (another strike, another summit), and stories of only local interest.
- Anything unsure: every fact in the clue must be in the news source or the Wikipedia article.

Write in British English, plainly: no puns, no "this week". Don't write every clue to the same pattern (two halves
joined by a semicolon, for example). A clue can end with a question ("Which territory?") when that makes it clearer.

## Steps

1. Read the month's news: `<month>.txt` on the `quiz-sources` branch. Then search news sites in many countries for
   stories it misses, especially science, culture, sport and offbeat ones.
2. Draft about 25 questions, noting the source of each.
3. Check each one against its source and its Wikipedia article: is every fact right, is the answer the only sensible
   one, does the clue give it away? Fix or drop it.
4. Pick the best 15, and keep about five spares.
5. On a branch from main named `quiz-of-the-month-<month>`, write `quizzes/quiz-of-the-month/data/<month>.js` and add
   the month to `months` in `data/index.json`. Leave each `"s"` empty and push: a workflow fills them in from
   Wikipedia. Pull its commit, and read the openings to be sure each page is the right one. An empty `"s"` means the
   page title is wrong. After changing a question's `"page"`, empty its `"s"` again.
6. `npm run check-month`, and play it with `?m=<month>&preview` on a phone-sized screen.

## The file

One question to a line, in date order, valid JSON:

```js
// Quiz of the Month: January 2027. Each question has its date, the clue, the answer and any other forms to accept,
// the Wikipedia page linked after the guess and its opening (Wikipedia, CC BY-SA 4.0).
// Fine to edit by hand: then run npm run check-month.
export const MONTH = '2027-01';

export const QUESTIONS = [
  {"d":"2027-01-04","q":"The clue","answer":"The answer","also":["Other form"],"page":"Exact Wikipedia title","s":""},
];
```

Be generous with `"also"`: other names, spellings, short forms and combined forms people might type ("Falklands",
"Malvinas"; a surname alone for a person), but nothing that could be another question's answer or a general word.
