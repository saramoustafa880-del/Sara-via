/* SARA VIA language menu: one globe button in the header, a popup list of every language when pressed.
   Uses the site's own switcher (SaraViaI18n.apply). No data stored or sent. */
(() => {
  'use strict';
  const NAMES = { en: 'English', ar: 'العربية', tr: 'Türkçe', es: 'Español', de: 'Deutsch', hi: 'हिन्दी', zh: '中文', ja: '日本語', fr: 'Français', pt: 'Português', ru: 'Русский', it: 'Italiano', id: 'Bahasa Indonesia', ur: 'اردو', bn: 'বাংলা', fa: 'فارسی', ko: '한국어', vi: 'Tiếng Việt', nl: 'Nederlands', pl: 'Polski' };
  let btn, pop, openState = false;

  function css() {
    const s = document.createElement('style');
    s.textContent = [
      '.header-actions>label.language-control{display:none!important}',
      '#svLangBtn{flex:none;width:40px;height:40px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;padding:0;border:1px solid rgba(214,181,109,.45);background:rgba(255,255,255,.05);color:#D6B56D;transition:background .2s,border-color .2s}',
      '#svLangBtn:hover,#svLangBtn[aria-expanded="true"]{background:rgba(214,181,109,.16);border-color:#D6B56D}',
      '#svLangBtn:focus-visible,#svLangPop button:focus-visible{outline:2px solid #f6e7b0;outline-offset:2px}',
      '#svLangPop{position:fixed;z-index:200;display:none;width:min(340px,calc(100vw - 24px));max-height:min(420px,calc(100vh - 90px));overflow-y:auto;padding:10px;border-radius:18px;background:linear-gradient(180deg,#0f1d33,#07111f);border:1px solid rgba(214,181,109,.35);box-shadow:0 24px 60px rgba(0,0,0,.55);grid-template-columns:1fr 1fr;gap:6px;font-family:system-ui,-apple-system,"Segoe UI",Tahoma,sans-serif}',
      '#svLangPop.open{display:grid}',
      '#svLangPop button{cursor:pointer;min-height:42px;padding:0 12px;border-radius:12px;border:1px solid transparent;background:rgba(255,255,255,.04);color:#f4eee2;font-size:15px;font-weight:500;text-align:start}',
      '#svLangPop button:hover{border-color:rgba(214,181,109,.55)}',
      '#svLangPop button[aria-checked="true"]{background:linear-gradient(135deg,#f0dc9a,#d3b25f);color:#0b1626;font-weight:700}'
    ].join('\n');
    document.head.appendChild(s);
  }

  function place() {
    if (!openState) return;
    const r = btn.getBoundingClientRect(), w = pop.offsetWidth, vw = document.documentElement.clientWidth;
    const rtl = document.documentElement.dir === 'rtl';
    let left = rtl ? r.left : r.right - w;
    left = Math.max(12, Math.min(left, vw - w - 12));
    pop.style.left = left + 'px';
    pop.style.top = Math.min(r.bottom + 8, window.innerHeight - 120) + 'px';
  }

  function sync() {
    const cur = (document.documentElement.lang || 'en').toLowerCase();
    pop.setAttribute('dir', document.documentElement.dir || 'ltr');
    pop.querySelectorAll('button').forEach((b) => b.setAttribute('aria-checked', b.dataset.lang === cur ? 'true' : 'false'));
    btn.setAttribute('title', NAMES[cur] || 'Language');
  }

  function setOpen(v) {
    openState = v;
    pop.classList.toggle('open', v);
    btn.setAttribute('aria-expanded', v ? 'true' : 'false');
    if (v) {
      sync(); place();
      const cur = pop.querySelector('[aria-checked="true"]');
      if (cur) { cur.focus({ preventScroll: true }); cur.scrollIntoView({ block: 'nearest' }); }
    }
  }

  function build() {
    const actions = document.querySelector('.header-actions');
    if (!actions || document.getElementById('svLangBtn')) return;
    css();
    btn = document.createElement('button');
    btn.id = 'svLangBtn'; btn.type = 'button';
    btn.className = 'language-control';
    btn.setAttribute('aria-label', 'Language'); btn.setAttribute('aria-haspopup', 'true'); btn.setAttribute('aria-expanded', 'false');
    btn.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18"/></svg>';
    actions.insertBefore(btn, actions.firstChild);
    pop = document.createElement('div');
    pop.id = 'svLangPop'; pop.className = 'language-control';
    pop.setAttribute('role', 'menu'); pop.setAttribute('aria-label', 'Language');
    Object.keys(NAMES).forEach((code) => {
      const b = document.createElement('button');
      b.type = 'button'; b.dataset.lang = code; b.textContent = NAMES[code];
      b.setAttribute('role', 'menuitemradio'); b.setAttribute('lang', code);
      b.addEventListener('click', () => {
        if (window.SaraViaI18n && window.SaraViaI18n.apply) window.SaraViaI18n.apply(code);
        setOpen(false); btn.focus();
      });
      pop.appendChild(b);
    });
    document.body.appendChild(pop);
    btn.addEventListener('click', (e) => { e.stopPropagation(); setOpen(!openState); });
    document.addEventListener('click', (e) => { if (openState && !pop.contains(e.target) && !btn.contains(e.target)) setOpen(false); });
    document.addEventListener('keydown', (e) => {
      if (!openState) return;
      if (e.key === 'Escape') { setOpen(false); btn.focus(); return; }
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        const items = Array.from(pop.querySelectorAll('button')), i = items.indexOf(document.activeElement);
        items[(i + (e.key === 'ArrowDown' ? 1 : items.length - 1)) % items.length].focus(); e.preventDefault();
      }
    });
    window.addEventListener('resize', place); window.addEventListener('scroll', place, { passive: true });
    new MutationObserver(() => { sync(); place(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang', 'dir'] });
    sync();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build); else build();
})();
