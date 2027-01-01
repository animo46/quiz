// The page's title, description and main address, for a page that shows different things at different addresses (?c=,
// ?s=, ?g=, ?of=), so that each has its own in search results. The ones in the HTML are for the address on its own
// (tools/descriptions.mjs, and the canonical link that tools/build-pages.mjs adds).
const OWN_PARAMS = ['c', 's', 'g', 'of'];

export function describePage(title, description) {
  document.title = `${title} – Triv-ia`;
  document.querySelector('meta[name="description"]')?.setAttribute('content', description);
  const here = new URLSearchParams(location.search);
  const kept = new URLSearchParams(OWN_PARAMS.filter(k => here.get(k)).map(k => [k, here.get(k)]));
  const query = kept.toString();
  document.querySelector('link[rel="canonical"]')?.setAttribute('href', `https://triv-ia.app${location.pathname.replace(/index\.html$/, '')}${query ? `?${query}` : ''}`);
}
