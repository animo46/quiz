// The entries of the quizzes that name something from a photo (Name the Bird, Name the Fish, Name the Plant), in each
// one's data.js. photo(name, where it's found, how to tell it, crop, { forms, wiki, file }):
//   crop   the close-up shown first: [left, top, width, height] as shares of the whole photo
//   forms  other accepted answers. A guess that's only the end of one ("Owl", "Eagle") is asked which kind
//   wiki   the Wikipedia article, if it isn't the name
//   file   the photo on Wikimedia Commons, if the article's main picture isn't the one to use
// The photos are fetched and cut by tools/build-photos.mjs, which runs in GitHub Actions and writes who took each one
// in photos.js, beside data.js.

const slug = s => s.toLowerCase().normalize('NFD').replace(/[^a-z0-9 -]/g, '').trim().replace(/[ -]+/g, '-');

export const photo = (title, where, look, crop, { forms = [], wiki = title, file } = {}) => ({
  id: slug(title), title, where, look, crop, wiki, ...(file && { file }), forms: [title, ...forms],
});
