// The page's title and description, for a page that shows different things at different addresses (?c=, ?s=, ?of=), so
// that each has its own in search results. The ones in the HTML are for the address on its own (tools/descriptions.mjs).
export function describePage(title, description) {
  document.title = `${title} – Triv-ia`;
  document.querySelector('meta[name="description"]')?.setAttribute('content', description);
}
