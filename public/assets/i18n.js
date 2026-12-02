(() => {
  'use strict';
  const LANGS = { en: 'English', ar: 'العربية', tr: 'Türkçe', es: 'Español', de: 'Deutsch', hi: 'हिन्दी', zh: '中文', ja: '日本語', fr: 'Français', pt: 'Português', ru: 'Русский', it: 'Italiano', id: 'Bahasa Indonesia', ur: 'اردو', bn: 'বাংলা', fa: 'فارسی', ko: '한국어', vi: 'Tiếng Việt', nl: 'Nederlands', pl: 'Polski' };
  const RTL = ['ar', 'ur', 'fa'];
  const STORE = 'sara-via-language';
  const nodeOrig = new WeakMap();
  const attrOrig = new WeakMap();
  let heroHtml = null;
  let current = 'en';
  window.SARAVIA_LANG = window.SARAVIA_LANG || {};

  const norm = (s) => s.replace(/\s+/g, ' ').trim();
  const skip = (el) => !el || /^(SCRIPT|STYLE|NOSCRIPT)$/.test(el.tagName) || el.closest('.language-control, .language-selector, .mobile-language');

  function setLeadTrail(raw, text) {
    const lead = raw.match(/^\s*/)[0];
    const trail = raw.match(/\s*$/)[0];
    return lead + text + trail;
  }

  function translate(lang, dict) {
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let n;
    while ((n = walker.nextNode())) {
      if (skip(n.parentElement)) continue;
      let o = nodeOrig.get(n);
      if (!o) {
        const key = norm(n.nodeValue);
        if (!key) continue;
        o = { raw: n.nodeValue, key };
        nodeOrig.set(n, o);
      }
      const tr = lang !== 'en' && dict ? dict[o.key] : null;
      n.nodeValue = tr ? setLeadTrail(o.raw, tr) : o.raw;
    }
    document.querySelectorAll('[placeholder],[aria-label]').forEach((el) => {
      if (skip(el)) return;
      let o = attrOrig.get(el);
      if (!o) {
        o = {};
        ['placeholder', 'aria-label'].forEach((a) => { if (el.getAttribute(a)) o[a] = el.getAttribute(a); });
        attrOrig.set(el, o);
      }
      Object.keys(o).forEach((a) => {
        const tr = lang !== 'en' && dict ? dict[norm(o[a])] : null;
        el.setAttribute(a, tr || o[a]);
      });
    });
    const hero = document.querySelector('.hero-title');
    if (hero) {
      if (heroHtml === null) heroHtml = hero.innerHTML;
      const t = lang !== 'en' && dict ? dict['Travel Beyond Boundaries.'] : null;
      if (t) hero.textContent = t; else hero.innerHTML = heroHtml;
    }
  }

  function chrome(lang) {
    document.documentElement.lang = lang;
    document.documentElement.dir = RTL.includes(lang) ? 'rtl' : 'ltr';
    document.querySelectorAll('select.language-selector').forEach((s) => { s.value = lang; });
    document.querySelectorAll('.mobile-language button').forEach((b) => { b.textContent = LANGS[lang]; });
    try { localStorage.setItem(STORE, lang); } catch (_) {}
  }

  function load(lang, cb) {
    if (lang === 'en' || window.SARAVIA_LANG[lang]) return cb();
    const s = document.createElement('script');
    s.src = '/assets/lang/' + lang + '.js';
    s.onload = cb;
    s.onerror = cb;
    document.head.appendChild(s);
  }

  function apply(lang) {
    if (!LANGS[lang]) lang = 'en';
    load(lang, () => {
      const dict = window.SARAVIA_LANG[lang];
      if (lang !== 'en' && !dict) lang = 'en';
      current = lang;
      translate(lang, dict);
      chrome(lang);
    });
  }

  let started = false;
  function init() {
    if (started) return;
    started = true;
    document.querySelectorAll('select.language-selector').forEach((s) => {
      s.innerHTML = '';
      Object.keys(LANGS).forEach((code) => {
        const o = document.createElement('option');
        o.value = code;
        o.textContent = LANGS[code];
        s.appendChild(o);
      });
      s.addEventListener('change', () => apply(s.value));
    });
    document.querySelectorAll('.mobile-language button').forEach((b) => {
      b.addEventListener('click', () => {
        const codes = Object.keys(LANGS);
        apply(codes[(codes.indexOf(current) + 1) % codes.length]);
      });
    });
    let saved = 'en';
    try { saved = localStorage.getItem(STORE) || 'en'; } catch (_) {}
    apply(saved);
  }

  /* Mobile navigation toggle: wires the header button to the menu panel. */
  function initMobileMenu() {
    const btn = document.getElementById('mobileMenuButton');
    const nav = document.getElementById('mobileNavigation');
    if (!btn || !nav) return;
    const setOpen = (open) => {
      nav.classList.toggle('open', open);
      btn.setAttribute('aria-expanded', String(open));
      nav.setAttribute('aria-hidden', String(!open));
    };
    btn.addEventListener('click', () => setOpen(!nav.classList.contains('open')));
    nav.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setOpen(false)));
  }

  window.SaraViaI18n = { init, apply };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => { init(); initMobileMenu(); });
  else { init(); initMobileMenu(); }
})();
