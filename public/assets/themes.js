/* SARA VIA - Accent theme switcher (Gold / Ruby / Emerald / Sapphire)
   Dark luxury stays; only the accent palette changes. Choice persists in localStorage. */
(function () {
  'use strict';
  var KEY = 'sv-theme';
  var THEMES = ['gold', 'ruby', 'emerald', 'sapphire'];
  var SWATCH = { gold: '#d9bd68', ruby: '#dd5970', emerald: '#63d6a4', sapphire: '#7eb3f2' };
  var NAMES = {
    gold:     { en: 'Gold', ar: 'ذهبي', tr: 'Altın', es: 'Oro', de: 'Gold', hi: 'गोल्ड', zh: '金色', ja: 'ゴールド', fr: 'Or', pt: 'Ouro', ru: 'Золото', it: 'Oro', id: 'Emas', ur: 'سنہری', bn: 'গোল্ড', fa: 'طلایی', ko: '골드', vi: 'Vàng', nl: 'Goud', pl: 'Złoto' },
    ruby:     { en: 'Ruby', ar: 'ياقوتي', tr: 'Yakut', es: 'Rubí', de: 'Rubin', hi: 'रूबी', zh: '红宝石', ja: 'ルビー', fr: 'Rubis', pt: 'Rubi', ru: 'Рубин', it: 'Rubino', id: 'Ruby', ur: 'یاقوتی', bn: 'রুবি', fa: 'یاقوتی', ko: '루비', vi: 'Hồng ngọc', nl: 'Robijn', pl: 'Rubin' },
    emerald:  { en: 'Emerald', ar: 'زمردي', tr: 'Zümrüt', es: 'Esmeralda', de: 'Smaragd', hi: 'एमराल्ड', zh: '祖母绿', ja: 'エメラルド', fr: 'Émeraude', pt: 'Esmeralda', ru: 'Изумруд', it: 'Smeraldo', id: 'Zamrud', ur: 'زمردی', bn: 'এমারাল্ড', fa: 'زمردی', ko: '에메랄드', vi: 'Ngọc lục', nl: 'Smaragd', pl: 'Szmaragd' },
    sapphire: { en: 'Sapphire', ar: 'سفيري', tr: 'Safir', es: 'Zafiro', de: 'Saphir', hi: 'सैफायर', zh: '蓝宝石', ja: 'サファイア', fr: 'Saphir', pt: 'Safira', ru: 'Сапфир', it: 'Zaffiro', id: 'Safir', ur: 'نیلی', bn: 'স্যাফায়ার', fa: 'یاقوت کبود', ko: '사파이어', vi: 'Sapphire', nl: 'Saffier', pl: 'Szafir' }
  };
  var LABEL = { en: 'Theme', ar: 'السمة', tr: 'Tema', es: 'Tema', de: 'Farbschema', hi: 'थीम', zh: '主题', ja: 'テーマ', fr: 'Thème', pt: 'Tema', ru: 'Тема', it: 'Tema', id: 'Tema', ur: 'تھیم', bn: 'থিম', fa: 'پوسته', ko: '테마', vi: 'Chủ đề', nl: 'Thema', pl: 'Motyw' };

  function lang() { return (document.documentElement.lang || 'en').split('-')[0]; }
  function L(o) { return o[lang()] || o.en; }

  var root, fab, pop;

  function current() {
    try { return localStorage.getItem(KEY) || 'ruby'; } catch (_) { return 'ruby'; }
  }

  function apply(t, save) {
    if (THEMES.indexOf(t) < 0) t = 'gold';
    if (t === 'gold') document.documentElement.removeAttribute('data-theme');
    else document.documentElement.setAttribute('data-theme', t);
    if (save !== false) { try { localStorage.setItem(KEY, t); } catch (_) {} }
    if (fab) fab.style.setProperty('--svt-c', SWATCH[t]);
    if (pop) {
      var dots = pop.querySelectorAll('.svt-dot');
      for (var i = 0; i < dots.length; i++) dots[i].classList.toggle('on', dots[i].dataset.t === t);
    }
  }

  function renderLabels() {
    if (!pop || !fab) return;
    fab.setAttribute('aria-label', L(LABEL));
    fab.title = L(LABEL);
    var dots = pop.querySelectorAll('.svt-dot');
    for (var i = 0; i < dots.length; i++) {
      var t = dots[i].dataset.t;
      var nm = dots[i].querySelector('.svt-nm');
      if (nm) nm.textContent = L(NAMES[t]);
    }
  }

  function toggle(show) {
    if (!pop) return;
    pop.hidden = !show;
    if (fab) fab.setAttribute('aria-expanded', show ? 'true' : 'false');
  }

  function build() {
    if (document.getElementById('svThemes')) return;
    root = document.createElement('div');
    root.id = 'svThemes';
    root.innerHTML =
      '<button type="button" class="svt-fab" aria-haspopup="true" aria-expanded="false"><span class="svt-gem"></span></button>' +
      '<div class="svt-pop" hidden role="menu"></div>';
    document.body.appendChild(root);
    fab = root.querySelector('.svt-fab');
    pop = root.querySelector('.svt-pop');
    THEMES.forEach(function (t) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'svt-dot';
      b.dataset.t = t;
      b.setAttribute('role', 'menuitem');
      b.innerHTML = '<span class="svt-sw" style="background:' + SWATCH[t] + '"></span><span class="svt-nm"></span>';
      b.addEventListener('click', function () { apply(t); toggle(false); });
      pop.appendChild(b);
    });
    fab.addEventListener('click', function (e) { e.stopPropagation(); toggle(pop.hidden); });
    document.addEventListener('click', function (e) { if (!root.contains(e.target)) toggle(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') toggle(false); });
    renderLabels();
    apply(current(), false);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build);
  else build();

  // Re-render labels when the site language changes.
  new MutationObserver(function (muts) {
    for (var i = 0; i < muts.length; i++) {
      if (muts[i].attributeName === 'lang') { renderLabels(); break; }
    }
  }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
})();
