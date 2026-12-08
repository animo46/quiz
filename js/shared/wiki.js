// Links to English Wikipedia articles, used by the results screens.

// The article URL for a title ('Sierra Nevada (Spain)'), or null when there's no title.
export function wikiUrl(title) {
  if (!title) return null;
  return `https://en.wikipedia.org/wiki/${encodeURIComponent(title.replace(/ /g, '_')).replace(/%2F/g, '/')}`;
}
