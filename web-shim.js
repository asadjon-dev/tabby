// Lets newtab.html run as a normal web page (the live demo).
// Inside the extension chrome.runtime exists, so this file does nothing there.
(function () {
  const inExtension = Boolean((window.browser && window.browser.runtime && window.browser.runtime.getManifest) || (window.chrome && window.chrome.runtime && window.chrome.runtime.getManifest));
  if (inExtension) return;

  window.chrome = window.chrome || {};
  window.chrome.runtime = {
    // The version label in newtab.html is the one source: no second version to keep in step.
    getManifest: () => ({
      version: (document.querySelector('.panel-subtitle .version')?.textContent || '').replace(/^v/i, '')
    })
  };

  // First visit to the live demo: fill the page with sample widgets and a Text Waves
  // background, so a visitor sees what Tabby can do before they change anything.
  try {
    if (localStorage.getItem('tabby-demo-seeded') !== '8') {
      const surface = { backgroundColor: '#10151f', opacity: 35, blur: 30 };
      const widgets = [
        { id: 'demo-favorites', type: 'favorites-v2', name: 'Favorites', enabled: true, shortcuts: [
          { name: 'YouTube', url: 'https://youtube.com' }, { name: 'Discord', url: 'https://discord.com' },
          { name: 'Gmail', url: 'https://mail.google.com' }, { name: 'Reddit', url: 'https://reddit.com' },
          { name: 'Wikipedia', url: 'https://wikipedia.org' }
        ], position: { x: 0.04, y: 0.085 }, size: null, appearance: surface },
        { id: 'demo-favorites-grid', type: 'favorites', name: 'Favorites', enabled: true, shortcuts: Array(9).fill(null), position: { x: 0.26, y: 0.075 }, size: null, appearance: surface },
        { id: 'demo-weather', type: 'weather', name: 'Weather', enabled: true, shortcuts: [], options: { city: 'Tashkent', lat: 41.2995, lon: 69.2401, units: 'c' }, position: { x: 0.97, y: 0.07 }, size: null, appearance: surface },
        { id: 'demo-quote', type: 'quote', name: 'Quote', enabled: true, shortcuts: [], options: { offset: 0 }, position: { x: 0.97, y: 0.24 }, size: null, appearance: surface }
      ];
      const seed = {
        'tabby-welcome-seen': '1', 'tabby-migrate-lavender-v1': 'done', 'tabby-default-stone-v1': 'done', 'tabby-sage-stone-v1': 'done', 'tabby-default-mono-v1': 'done',
        'tabby-support-seen': String(Date.now()),
        'tabby-water-background': '1',
        'tabby-water-style': 'text',
        'tabby-water-text': 'Tabby',
        'tabby-water-text-size': '27',
        'tabby-water-interactive': '1',
        'tabby-water-speed': '0.35',
        // White interface accent like the extension, blue water dots, white word.
        'tabby-interface-color': '#ffffff',
        'tabby-water-line-color': '#2b6bff',
        'tabby-water-text-color': '#ffffff',
        'tabby-ui-background-color': '#000000',
        'tabby-button-background-color': '#10151f',
        'tabby-widgets-v1': JSON.stringify(widgets)
      };
      for (const [key, value] of Object.entries(seed)) localStorage.setItem(key, value);
      localStorage.setItem('tabby-demo-seeded', '8');
    }
  } catch { /* private mode: the demo still opens with its empty canvas */ }

  // The demo has no Chrome favicon API, so the sample shortcuts get their real icons from a
  // public favicon service. The extension keeps using Chrome's own favicon cache.
  window.tabbyWebIcon = pageUrl => {
    try {
      const host = new URL(pageUrl).hostname;
      return host ? `https://icons.duckduckgo.com/ip3/${encodeURIComponent(host)}.ico` : '';
    } catch { return ''; }
  };

  // The demo page explains itself: settings stay in this browser, and the new tab does not change.
  window.addEventListener('DOMContentLoaded', () => {
    if (window.self !== window.top) return;
    const bar = document.createElement('div');
    bar.setAttribute('role', 'note');
    bar.innerHTML = '<span class="tabby-demo-dot" aria-hidden="true"></span>' +
      '<span>Live demo</span>' +
      '<span class="tabby-demo-sep" aria-hidden="true">·</span>' +
      '<span class="tabby-demo-note">Your new tab does not change.</span>' +
      '<a href="./#download">Get Tabby</a>';
    const style = document.createElement('style');
    style.textContent = `
      .tabby-demo-bar{position:fixed;top:14px;left:50%;transform:translateX(-50%);z-index:2147483647;
        display:flex;align-items:center;gap:10px;max-width:calc(100vw - 24px);box-sizing:border-box;
        padding:9px 16px 9px 14px;border-radius:999px;background:rgba(18,22,43,.82);color:#eef0ff;
        font:500 13px/1.2 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;
        box-shadow:0 10px 30px rgba(18,22,43,.28);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);
        white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
      .tabby-demo-dot{width:8px;height:8px;border-radius:50%;background:#4d8dff;flex:none}
      .tabby-demo-sep{opacity:.45}
      .tabby-demo-note{opacity:.72;font-weight:400}
      .tabby-demo-bar a{color:#9fc4ff;text-decoration:none;font-weight:600;margin-left:2px}
      .tabby-demo-bar a:hover{text-decoration:underline}
      @media (max-width:560px){.tabby-demo-note,.tabby-demo-sep{display:none}}
    `;
    document.head.appendChild(style);
    bar.className = 'tabby-demo-bar';
    document.body.appendChild(bar);
  });
})();
