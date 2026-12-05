/* SARA VIA language bar: every language visible in the header, one tap to switch.
   Uses the site's own switcher (SaraViaI18n.apply). No data stored or sent. */
(() => {
  'use strict';
  const NAMES = { en: 'English', ar: 'العربية', tr: 'Türkçe', es: 'Español', de: 'Deutsch', hi: 'हिन्दी', zh: '中文', ja: '日本語', fr: 'Français', pt: 'Português', ru: 'Русский', it: 'Italiano', id: 'Bahasa Indonesia', ur: 'اردو', bn: 'বাংলা', fa: 'فارسی', ko: '한국어', vi: 'Tiếng Việt', nl: 'Nederlands', pl: 'Polski' };
  const LONG = { en: 1, ar: 1 };
  let bar;

  function css() {
    const s = document.createElement('style');
    s.textContent = [
      '.language-control.sv-langbar-wrap{display:none}',
      '.header-actions>label.language-control{display:none!important}',
      '#svLangBar{display:flex;align-items:center;gap:6px;width:min(var(--container,1200px),calc(100% - 32px));margin:0 auto;padding:0 0 8px;overflow-x:auto;scrollbar-width:none;-webkit-overflow-scrolling:touch;justify-content:center}',
      '#svLangBar::-webkit-scrollbar{display:none}',
      '#svLangBar svg{flex:none;opacity:.75;color:#D6B56D}',
      '#svLangBar button{flex:none;cursor:pointer;min-height:30px;padding:0 11px;border-radius:999px;border:1px solid rgba(214,181,109,.28);background:rgba(255,255,255,.04);color:#e9e2d2;font:600 12px/1 system-ui,-apple-system,"Segoe UI",Tahoma,sans-serif;letter-spacing:.04em;white-space:nowrap}',
      '#svLangBar button:hover{border-color:rgba(214,181,109,.7);color:#fff}',
      '#svLangBar button:focus-visible{outline:2px solid #f6e7b0;outline-offset:2px}',
      '#svLangBar button[aria-pressed="true"]{background:linear-gradient(135deg,#f0dc9a,#d3b25f);border-color:transparent;color:#0b1626}',
      '@media (max-width:900px){#svLangBar{justify-content:flex-start}}'
    ].join('\n');
    document.head.appendChild(s);
  }

  function sync() {
    if (!bar) return;
    const cur = (document.documentElement.lang || 'en').toLowerCase();
    let active = null;
    bar.querySelectorAll('button').forEach((b) => {
      const on = b.dataset.lang === cur;
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
      if (on) active = b;
    });
    if (active && bar.scrollWidth > bar.clientWidth) {
      const target = active.offsetLeft - (bar.clientWidth - active.offsetWidth) / 2;
      bar.scrollLeft = target;
    }
  }

  function build() {
    const header = document.querySelector('.site-header');
    if (!header || document.getElementById('svLangBar')) return;
    css();
    bar = document.createElement('div');
    bar.id = 'svLangBar';
    bar.className = 'language-control';
    bar.setAttribute('role', 'group');
    bar.setAttribute('aria-label', 'Language');
    bar.setAttribute('dir', 'ltr');
    bar.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18"/></svg>';
    Object.keys(NAMES).forEach((code) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.dataset.lang = code;
      b.textContent = LONG[code] ? NAMES[code] : code.toUpperCase();
      b.title = NAMES[code];
      b.setAttribute('aria-label', NAMES[code]);
      b.setAttribute('lang', code);
      b.addEventListener('click', () => { if (window.SaraViaI18n && window.SaraViaI18n.apply) window.SaraViaI18n.apply(code); });
      bar.appendChild(b);
    });
    header.appendChild(bar);
    new MutationObserver(sync).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
    sync();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build); else build();
})();
