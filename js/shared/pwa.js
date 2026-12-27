/**
 * Registers the service worker at the site root (works from any page depth). It waits until the page has loaded and
 * settled: installing fetches the whole site for playing offline, and that would slow down the page on screen.
 */
export function registerServiceWorker() {
  if (!('serviceWorker' in navigator)) return;
  if (!/^https?:$/.test(location.protocol)) return;
  const register = () => setTimeout(() => navigator.serviceWorker
    .register(new URL('../../sw.js', import.meta.url))
    .catch(err => console.warn('Service worker not registered:', err)), 2000);
  if (document.readyState === 'complete') register();
  else window.addEventListener('load', register, { once: true });
}
