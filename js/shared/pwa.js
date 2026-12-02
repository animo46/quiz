/** Registers the service worker at the site root (works from any page depth). */
export function registerServiceWorker() {
  if (!('serviceWorker' in navigator)) return;
  if (!/^https?:$/.test(location.protocol)) return;
  navigator.serviceWorker
    .register(new URL('../../sw.js', import.meta.url))
    .catch(err => console.warn('Service worker not registered:', err));
}
