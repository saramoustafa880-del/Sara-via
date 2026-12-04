/* SARA VIA Desktop design layer: dimensional hero extras, floating destination cards,
   subtle parallax, scroll reveal. CSS/SVG only; respects prefers-reduced-motion; desktop-first. */
(() => {
  'use strict';

  const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const lang = () => (document.documentElement.lang || 'en').split('-')[0];
  const el = (tag, cls, text) => { const d = document.createElement(tag); if (cls) d.className = cls; if (text != null) d.textContent = text; return d; };

  const I18N = {
    en: { from: 'sample from', stats: [['20', 'languages'], ['Anytime', 'guided assistant'], ['Pi', 'works with Pi (Testnet demo)']] },
    ar: { from: 'مثال ابتداءً من', stats: [['20', 'لغة'], ['أي وقت', 'مساعد موجّه'], ['Pi', 'يعمل مع Pi (تجربة Testnet)']] }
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
      const price = el('span', 'hfc-price', u.from + ' π ' + c.price.toLocaleString('en-US'));
      card.appendChild(icon); card.appendChild(name); card.appendChild(price);
      orbit.appendChild(card);
      cards.push({ node: card, name: c.name, price: c.price });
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
    cards.forEach(({ node, name, price }) => {
      node.querySelector('.hfc-name').textContent = name[lang()] || name.en;
      node.querySelector('.hfc-price').textContent = u.from + ' π ' + price.toLocaleString('en-US');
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


  /* Tasteful flight-path animation across the hero (desktop, reduced-motion off). */
  function buildFlight() {
    if (reduced || !hero || hero.querySelector('.sv-flight')) return;
    const layer = document.createElement('div');
    layer.className = 'sv-flight';
    layer.setAttribute('aria-hidden', 'true');
    layer.innerHTML =
      '<svg class="sv-trail" viewBox="0 0 100 100" preserveAspectRatio="none" focusable="false">' +
      '<path d="M -4 74 C 22 58, 38 62, 55 40 S 86 16, 106 6" fill="none"/></svg>' +
      '<svg class="sv-plane" viewBox="0 0 24 24" focusable="false">' +
      '<path d="M2.7 12.8 21.3 3.2c.6-.3 1.3.5.9 1l-6.8 8.3 2.6 6.7c.2.6-.5 1.1-1 .7l-3.5-3.2-4.4 3.4c-.6.4-1.4-.2-1.2-.9l.8-4.5-5.7-.6c-.6-.1-.8-.9-.3-1.3Z" fill="currentColor"/></svg>';
    hero.appendChild(layer);
  }


  /* Honest demo banner in the footer, in all 20 languages. Self-styled to stay one file. */
  const BANNER = {
    en: 'Demo preview · Payments are not live yet · No real travel services are sold yet',
    ar: 'نسخة تجريبية · المدفوعات غير مفعّلة بعد · لا تُباع خدمات سفر حقيقية بعد',
    tr: 'Demo önizleme · Ödemeler henüz aktif değil · Henüz gerçek seyahat hizmeti satılmıyor',
    es: 'Vista previa demo · Los pagos aún no están activos · Aún no se venden servicios de viaje reales',
    de: 'Demo-Vorschau · Zahlungen sind noch nicht aktiv · Es werden noch keine echten Reiseleistungen verkauft',
    hi: 'डेमो पूर्वावलोकन · भुगतान अभी सक्रिय नहीं हैं · अभी कोई वास्तविक यात्रा सेवा नहीं बेची जाती',
    zh: '演示预览 · 支付尚未开通 · 暂未出售真实旅行服务',
    ja: 'デモプレビュー · 支払いはまだ利用できません · 実際の旅行サービスはまだ販売していません',
    fr: 'Aperçu démo · Les paiements ne sont pas encore actifs · Aucun service de voyage réel n’est encore vendu',
    pt: 'Prévia demo · Pagamentos ainda não estão ativos · Nenhum serviço de viagem real é vendido ainda',
    ru: 'Демо-версия · Платежи пока не активны · Реальные туристические услуги пока не продаются',
    it: 'Anteprima demo · I pagamenti non sono ancora attivi · Nessun servizio di viaggio reale è ancora in vendita',
    id: 'Pratinjau demo · Pembayaran belum aktif · Belum ada layanan perjalanan nyata yang dijual',
    ur: 'ڈیمو پیش منظر · ادائیگیاں ابھی فعال نہیں · ابھی کوئی حقیقی سفری خدمات فروخت نہیں ہوتیں',
    bn: 'ডেমো প্রিভিউ · পেমেন্ট এখনও চালু হয়নি · এখনও কোনো প্রকৃত ভ্রমণ সেবা বিক্রি হয় না',
    fa: 'پیش‌نمایش دمو · پرداخت‌ها هنوز فعال نیستند · هنوز خدمات سفر واقعی فروخته نمی‌شود',
    ko: '데모 미리보기 · 결제는 아직 활성화되지 않았습니다 · 실제 여행 서비스는 아직 판매되지 않습니다',
    vi: 'Bản xem trước demo · Thanh toán chưa hoạt động · Chưa bán dịch vụ du lịch thật',
    nl: 'Demo-preview · Betalingen zijn nog niet actief · Er worden nog geen echte reisdiensten verkocht',
    pl: 'Wersja demo · Płatności nie są jeszcze aktywne · Prawdziwe usługi podróżnicze nie są jeszcze sprzedawane'
  };

  function buildBanner() {
    if (document.getElementById('svTestnetBanner')) return;
    const style = document.createElement('style');
    style.textContent =
      '#svTestnetBanner{display:flex;justify-content:center;align-items:center;gap:8px;padding:10px 16px;text-align:center;' +
      'color:#9aa4b2;font-size:12px;letter-spacing:.02em;border-top:1px solid rgba(217,189,104,.16);background:rgba(3,10,20,.5)}' +
      '#svTestnetBanner::before{content:"";width:6px;height:6px;border-radius:50%;background:#d9bd68;flex:none}';
    document.head.appendChild(style);
    const bar = document.createElement('div');
    bar.id = 'svTestnetBanner';
    bar.setAttribute('role', 'note');
    bar.textContent = BANNER[lang()] || BANNER.en;
    const footer = document.querySelector('footer');
    if (footer) footer.prepend(bar); else document.body.appendChild(bar);
  }

  function relabelBanner() {
    const bar = document.getElementById('svTestnetBanner');
    if (bar) bar.textContent = BANNER[lang()] || BANNER.en;
  }

  function init() {
    hero = document.querySelector('.hero-section');
    orbit = document.querySelector('.hero-destination-orbit');
    buildCards();
    buildStats();
    buildFlight();
    buildBanner();
    parallax();
    scrollReveal();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
  new MutationObserver(() => { relabel(); relabelBanner(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
})();
