/* SARA VIA Traveler Stories - review cards with Verified Pi traveler badge.
   DESIGN PREVIEW: sample cards to show the badge UI; not real customer reviews yet. */
(() => {
  'use strict';

  const UI = {
    en: { title: 'Traveler stories', sub: 'Trips planned and paid with Pi.', badge: 'Verified Pi traveler', preview: 'Design preview - sample cards, real reviews arrive with the first bookings.' },
    ar: { title: 'قصص المسافرين', sub: 'رحلات خُطط لها ودُفعت بـ Pi.', badge: 'مسافر Pi موثّق', preview: 'معاينة تصميم - بطاقات تجريبية، والتقييمات الحقيقية تأتي مع أول الحجوزات.' },
    tr: { title: 'Gezgin hikayeleri', sub: 'Pi ile planlanan ve ödenen geziler.', badge: 'Doğrulanmış Pi gezgini', preview: 'Tasarım önizlemesi - örnek kartlar.' },
    es: { title: 'Historias de viajeros', sub: 'Viajes planeados y pagados con Pi.', badge: 'Viajero Pi verificado', preview: 'Vista previa de diseño - tarjetas de muestra.' },
    de: { title: 'Reisende Geschichten', sub: 'Mit Pi geplante und bezahlte Reisen.', badge: 'Verifizierter Pi-Reisender', preview: 'Design-Vorschau - Beispielkarten.' },
    hi: { title: 'यात्रियों की कहानियाँ', sub: 'Pi से योजित और भुगतान की गई यात्राएँ।', badge: 'सत्यापित Pi यात्री', preview: 'डिज़ाइन पूर्वावलोकन - नमूना कार्ड।' },
    zh: { title: '旅行者故事', sub: '用 Pi 规划和支付的旅行。', badge: '已验证 Pi 旅行者', preview: '设计预览 - 示例卡片。' },
    ja: { title: '旅行者のストーリー', sub: 'Piで計画・支払いされた旅行。', badge: '認証済みPi旅行者', preview: 'デザインプレビュー - サンプルカード。' },
    fr: { title: 'Récits de voyageurs', sub: 'Voyages planifiés et payés en Pi.', badge: 'Voyageur Pi vérifié', preview: 'Aperçu design - cartes d\'exemple.' },
    pt: { title: 'Histórias de viajantes', sub: 'Viagens planejadas e pagas com Pi.', badge: 'Viajante Pi verificado', preview: 'Prévia de design - cartões de exemplo.' },
    ru: { title: 'Истории путешественников', sub: 'Путешествия, спланированные и оплаченные в Pi.', badge: 'Проверенный Pi-путешественник', preview: 'Дизайн-превью - примеры карточек.' },
    it: { title: 'Storie di viaggiatori', sub: 'Viaggi pianificati e pagati con Pi.', badge: 'Viaggiatore Pi verificato', preview: 'Anteprima design - schede di esempio.' },
    id: { title: 'Kisah pelancong', sub: 'Perjalanan yang direncanakan dan dibayar dengan Pi.', badge: 'Pelancong Pi terverifikasi', preview: 'Pratinjau desain - kartu contoh.' },
    ur: { title: 'مسافروں کی کہانیاں', sub: 'Pi سے منصوبہ بند اور ادا کی گئی سفریں۔', badge: 'تصدیق شدہ Pi مسافر', preview: 'ڈیزائن پیش منظر - نمونہ کارڈ۔' },
    bn: { title: 'ভ্রমণকারীদের গল্প', sub: 'Pi দিয়ে পরিকল্পিত ও পরিশোধিত ভ্রমণ।', badge: 'যাচাইকৃত Pi ভ্রমণকারী', preview: 'ডিজাইন প্রিভিউ - নমুনা কার্ড।' },
    fa: { title: 'داستان‌های مسافران', sub: 'سفرهای برنامه‌ریزی‌شده و پرداخت‌شده با Pi.', badge: 'مسافر تأییدشده Pi', preview: 'پیش‌نمایش طراحی - کارت‌های نمونه.' },
    ko: { title: '여행자 이야기', sub: 'Pi로 계획하고 결제한 여행.', badge: '인증된 Pi 여행자', preview: '디자인 미리보기 - 샘플 카드.' },
    vi: { title: 'Câu chuyện du khách', sub: 'Chuyến đi được lên kế hoạch và thanh toán bằng Pi.', badge: 'Du khách Pi đã xác minh', preview: 'Xem trước thiết kế - thẻ mẫu.' },
    nl: { title: 'Verhalen van reizigers', sub: 'Reizen gepland en betaald met Pi.', badge: 'Geverifieerde Pi-reiziger', preview: 'Ontwerppreview - voorbeeldkaarten.' },
    pl: { title: 'Historie podróżnych', sub: 'Podróże zaplanowane i opłacone w Pi.', badge: 'Zweryfikowany podróżny Pi', preview: 'Podgląd projektu - przykładowe karty.' }
  };

  const REVIEWS = [
    { name: 'Layla M.', trip: { en: 'Maldives · 6 nights', ar: 'المالديف · 6 ليالٍ' }, stars: 5, text: { en: 'Booked the whole honeymoon in one evening. The split-cost board saved our group chat.', ar: 'حجزنا شهر العسل كله في أمسية واحدة. لوحة تقسيم التكلفة أنقذت مجموعتنا.' } },
    { name: 'Omar K.', trip: { en: 'Istanbul · 4 nights', ar: 'إسطنبول · 4 ليالٍ' }, stars: 5, text: { en: 'Paying in Pi felt like the future. The concierge answered in Arabic at 2 AM.', ar: 'الدفع بـ Pi أحساس من المستقبل. الكونسيرج رد عليّ بالعربية الساعة الثانية فجراً.' } },
    { name: 'Sofia R.', trip: { en: 'Swiss Alps · 5 nights', ar: 'جبال الألب السويسرية · 5 ليالٍ' }, stars: 4, text: { en: 'The vibe matcher picked the Alps for me. It was right.', ar: 'مطابق المزاج اختار لي جبال الألب. وكان محقاً.' } }
  ];

  const lang = () => (document.documentElement.lang || 'en').split('-')[0];
  const L = (o) => o[lang()] || o.en;
  const ui = () => UI[lang()] || UI.en;
  const el = (tag, cls, text) => { const d = document.createElement(tag); if (cls) d.className = cls; if (text != null) d.textContent = text; return d; };

  let root;

  function render() {
    const u = ui();
    root.querySelector('.rv-title').textContent = u.title;
    root.querySelector('.rv-sub').textContent = u.sub;
    root.querySelector('.rv-preview').textContent = u.preview;
    const grid = root.querySelector('.rv-grid');
    grid.innerHTML = '';
    REVIEWS.forEach((r) => {
      const card = el('article', 'rv-card');
      const top = el('div', 'rv-top');
      top.appendChild(el('strong', 'rv-name', r.name));
      top.appendChild(el('span', 'rv-stars', '★'.repeat(r.stars) + '☆'.repeat(5 - r.stars)));
      card.appendChild(top);
      card.appendChild(el('p', 'rv-trip', L(r.trip)));
      card.appendChild(el('p', 'rv-text', '“' + L(r.text) + '”'));
      const badge = el('span', 'rv-badge', '✓ ' + u.badge);
      card.appendChild(badge);
      grid.appendChild(card);
    });
  }

  function build() {
    if (document.getElementById('travelerStories')) return;
    const u = ui();
    root = el('section', 'rv-section');
    root.id = 'travelerStories';
    root.setAttribute('aria-label', u.title);
    root.appendChild(el('h2', 'rv-title', u.title));
    root.appendChild(el('p', 'rv-sub', u.sub));
    root.appendChild(el('div', 'rv-grid'));
    root.appendChild(el('p', 'rv-preview', u.preview));
    const footer = document.querySelector('footer');
    if (footer) footer.parentNode.insertBefore(root, footer); else document.body.appendChild(root);
    render();
  }

  const start = () => build();
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
  new MutationObserver(() => { if (root) render(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
})();
