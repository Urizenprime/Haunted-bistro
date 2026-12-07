// Haunted Bistro app shell: installable app + offline play. Loaded by index.html after the game script.
// Does nothing when the page is opened straight from a file.
(function () {
  if (!/^https?:$/.test(location.protocol)) return;
  const head = document.head;
  const add = (tag, attrs) => { const el = document.createElement(tag); for (const k in attrs) el.setAttribute(k, attrs[k]); head.appendChild(el); };
  add('link', { rel: 'manifest', href: 'manifest.webmanifest' });
  add('meta', { name: 'theme-color', content: '#0b0710' });
  add('link', { rel: 'icon', href: 'icon-192.png' });
  // short landscape screens (phones with a clip-on controller): tighter menus so nothing needs scrolling
  const st = document.createElement('style');
  st.textContent = '@media (max-height:520px){#ui{padding:1%}#ui .panel{padding:8px 16px}#ui .controls{display:none}#ui h1{font-size:30px;margin:0}#ui p{margin:.25em 0}#ui button{padding:6px 12px;margin:3px}}';
  head.appendChild(st);
  if (!('serviceWorker' in navigator)) return;

  let reg = null, ready = false;
  const inGame = () => typeof mode !== 'undefined' && ['dungeon', 'kitchen', 'dsum', 'crew', 'intro'].includes(mode);
  const atStart = () => typeof mode !== 'undefined' && (mode === 'splash' || mode === 'splashwait');
  const applyUpdate = () => {
    if (!reg || !reg.waiting) { location.reload(); return; }
    navigator.serviceWorker.addEventListener('controllerchange', () => location.reload(), { once: true });
    reg.waiting.postMessage('SKIP_WAITING');
  };
  window.hbApplyUpdate = applyUpdate;
  const noteHTML = () => `<p class="hb-update" style="margin:6px auto 0;padding:6px 12px;border:1px solid #c8f27a;border-radius:8px;background:#1d2a12;color:#c8f27a;max-width:460px">✨ New version ready - restart to update <button onclick="hbApplyUpdate()">Restart</button></p>`;
  const showNote = () => {
    if (typeof mode === 'undefined' || mode !== 'title') return;
    const panel = document.querySelector('#ui .panel');
    if (panel && !panel.querySelector('.hb-update')) { const h = panel.querySelector('h1'); (h || panel.firstChild).insertAdjacentHTML('afterend', noteHTML()); }
  };
  const found = () => {
    ready = true;
    // nobody is playing yet (splash screen): switch straight away, so a reload always gives the new version
    if (atStart() && navigator.serviceWorker.controller) { applyUpdate(); return; }
    showNote(); // otherwise only on the title screen; never mid-game
  };
  // show the note whenever the title screen is drawn
  if (typeof showTitle === 'function') { const orig = showTitle; showTitle = function () { const r = orig.apply(this, arguments); if (ready) showNote(); return r; }; }

  navigator.serviceWorker.register('sw.js').then(r => {
    reg = r;
    if (r.waiting && navigator.serviceWorker.controller) found();
    r.addEventListener('updatefound', () => {
      const w = r.installing; if (!w) return;
      w.addEventListener('statechange', () => { if (w.state === 'installed' && navigator.serviceWorker.controller) found(); });
    });
    setInterval(() => { if (!inGame()) r.update().catch(() => {}); }, 20 * 60 * 1000);
  }).catch(() => {});
})();
