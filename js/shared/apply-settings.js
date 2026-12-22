// Applies the player's settings (settings.html) to the page. A plain script in the head of every page, not a module,
// so a chosen appearance or text size is there from the first paint. js/shared/settings.js reads and changes them.
(() => {
  const root = document.documentElement;
  const THEME_COLOUR = { light: '#ffffff', dark: '#0d0d0d' };

  window.applySettings = () => {
    let s = {};
    try { s = JSON.parse(localStorage.getItem('quiz:settings')) || {}; } catch { /* the defaults */ }
    const set = (key, value) => (value ? root.setAttribute(key, value) : root.removeAttribute(key));
    set('data-theme', THEME_COLOUR[s.theme] ? s.theme : null); // none: match the phone
    set('data-text', s.text === 'large' ? 'large' : null);
    set('data-clock', s.clock === false ? 'off' : null);
    // The browser's own bars follow a chosen appearance too
    document.querySelectorAll('meta[name="theme-color"]').forEach(meta => {
      meta.content = THEME_COLOUR[s.theme] || (/dark/.test(meta.media) ? THEME_COLOUR.dark : THEME_COLOUR.light);
    });
  };

  window.applySettings();
  document.addEventListener('DOMContentLoaded', window.applySettings); // once the theme-color tags have been read
  // A page kept in memory (the back button) or open in another tab picks up a change too
  window.addEventListener('pageshow', window.applySettings);
  window.addEventListener('storage', window.applySettings);
})();
