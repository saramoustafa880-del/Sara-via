/* SARA VIA Desktop design layer: dimensional hero extras, floating destination cards,
   subtle parallax, scroll reveal. CSS/SVG only; respects prefers-reduced-motion; desktop-first. */
(() => {
  'use strict';

  const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const lang = () => (document.documentElement.lang || 'en').split('-')[0];
  const el = (tag, cls, text) => { const d = document.createElement(tag); if (cls) d.className = cls; if (text != null) d.textContent = text; return d; };

  const I18N = {
    en: { from: 'from', stats: [['20', 'languages'], ['24/7', 'concierge'], ['π', 'Pi Web3 native']] },
    ar: { from: 'ابتداءً من', stats: [['20', 'لغة'], ['24/7', 'كونسيرج'], ['π', 'Pi Web3 أصيل']] }
  };
  const ui = () => I18N[lang()] || I18N.en;

  const CARDS = [
    { name: { en: 'Santorini', ar: 'سانتوريني' }, price: 1240, cls: 'hfc-one' },
    { name: { en: 'Kyoto', ar: 'كيوتو' }, price: 980, cls: 'hfc-two' },
    { name: { en: 'Bora Bora', ar: 'بورا بورا' }, price: 2150, cls: 'hfc-three' }
  ];

  const PIN = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" aria-hidden="true"><path d="M12 21s-7-5.6-7-11a7 7 0 1 1 14 0c0 5.4-7 11-7 11Z" stroke="currentColor" stroke-width="1.6"/><circle cx="12" cy="10" r="2.6" stroke="currentColor" stroke-width="1.6"/></svg>';

  let hero, orbit, cards = [], statsRow;

  function buildCards() {
    if (!orbit || orbit.querySelector('.hfc')) return;
    const u = ui();
    CARDS.forEach((c, i) => {
      const card = el('div', 'hfc ' + c.cls);
      card.style.setProperty('--hfc-delay', (i * 1.4) + 's');
      const icon = el('span', 'hfc-pin'); icon.innerHTML = PIN;
      const name = el('span', 'hfc-name', (c.name[lang()] || c.name.en));
      const price = el('span', 'hfc-price', u.from + ' $' + c.price.toLocaleString('en-US'));
      card.appendChild(icon); card.appendChild(name); card.appendChild(price);
      orbit.appendChild(card);
      cards.push({ node: card, name: c.name });
    });
  }

  function buildStats() {
    const trust = document.querySelector('.hero-trust');
    if (!trust || document.querySelector('.hero-stats')) return;
    statsRow = el('div', 'hero-stats');
    ui().stats.forEach(([n, l]) => {
      const s = el('div', 'hero-stat');
      s.appendChild(el('strong', null, n));
      s.appendChild(el('span', null, l));
      statsRow.appendChild(s);
    });
    trust.after(statsRow);
  }

  function relabel() {
    const u = ui();
    cards.forEach(({ node, name }) => {
      node.querySelector('.hfc-name').textContent = name[lang()] || name.en;
      node.querySelector('.hfc-price').textContent = node.querySelector('.hfc-price').textContent.replace(/^[^$]+/, u.from + ' ');
    });
    if (statsRow) {
      const u2 = ui().stats;
      statsRow.querySelectorAll('.hero-stat').forEach((s, i) => {
        s.querySelector('strong').textContent = u2[i][0];
        s.querySelector('span').textContent = u2[i][1];
      });
    }
  }

  function parallax() {
    if (reduced || !hero || !orbit) return;
    let tx = 0, ty = 0, cx = 0, cy = 0, raf = null;
    const loop = () => {
      cx += (tx - cx) * 0.06; cy += (ty - cy) * 0.06;
      orbit.style.setProperty('--px', cx.toFixed(2) + 'px');
      orbit.style.setProperty('--py', cy.toFixed(2) + 'px');
      if (Math.abs(tx - cx) > 0.05 || Math.abs(ty - cy) > 0.05) raf = requestAnimationFrame(loop);
      else raf = null;
    };
    hero.addEventListener('mousemove', (e) => {
      const r = hero.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width - 0.5) * 18;
      ty = ((e.clientY - r.top) / r.height - 0.5) * 12;
      if (!raf) raf = requestAnimationFrame(loop);
    });
    hero.addEventListener('mouseleave', () => { tx = 0; ty = 0; if (!raf) raf = requestAnimationFrame(loop); });
  }

  function scrollReveal() {
    const main = document.querySelector('main');
    if (!main) return;
    const targets = main.querySelectorAll('section:not(.hero-section)');
    if (reduced || !('IntersectionObserver' in window)) return;
    targets.forEach((s) => s.classList.add('sv-reveal'));
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add('sv-in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.06, rootMargin: '0px 0px -40px 0px' });
    targets.forEach((s) => io.observe(s));
  }

  function init() {
    hero = document.querySelector('.hero-section');
    orbit = document.querySelector('.hero-destination-orbit');
    buildCards();
    buildStats();
    parallax();
    scrollReveal();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
  new MutationObserver(() => relabel()).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
})();
