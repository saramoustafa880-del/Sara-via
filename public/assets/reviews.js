/* SARA VIA Traveler Stories - sample review cards (illustrative only, not real reviews).
   DESIGN PREVIEW: labeled as samples; not real customer reviews. */
(() => {
  'use strict';

  const UI = {
    en: { title: 'Sample reviews', sub: 'Illustrative examples of how traveler reviews will look.', badge: 'Sample', preview: 'Sample reviews for illustration only. They are not from real customers. Bookings are simulated.' },
    ar: { title: 'تقييمات نموذجية', sub: 'أمثلة توضيحية لشكل تقييمات المسافرين.', badge: 'نموذج', preview: 'تقييمات نموذجية للتوضيح فقط، وليست من عملاء حقيقيين. الحجوزات تجريبية.' },
    tr: { title: 'Örnek yorumlar', sub: 'Gezgin yorumlarının nasıl görüneceğini gösteren örnekler.', badge: 'Örnek', preview: 'Yalnızca örnek amaçlı yorumlardır, gerçek müşterilerden gelmez. Rezervasyonlar simülasyondur.' },
    es: { title: 'Reseñas de ejemplo', sub: 'Ejemplos ilustrativos de cómo se verán las reseñas.', badge: 'Ejemplo', preview: 'Reseñas de ejemplo solo para ilustrar. No son de clientes reales. Las reservas son simuladas.' },
    de: { title: 'Beispielbewertungen', sub: 'Illustrative Beispiele, wie Reisebewertungen aussehen werden.', badge: 'Beispiel', preview: 'Beispielbewertungen nur zur Veranschaulichung, nicht von echten Kunden. Buchungen sind simuliert.' },
    hi: { title: 'नमूना समीक्षाएँ', sub: 'यात्री समीक्षाएँ कैसी दिखेंगी, इसके उदाहरण।', badge: 'नमूना', preview: 'केवल उदाहरण के लिए नमूना समीक्षाएँ, असली ग्राहकों की नहीं। बुकिंग सिम्युलेटेड हैं।' },
    zh: { title: '示例评价', sub: '旅行者评价展示效果的示例。', badge: '示例', preview: '仅为示例评价，并非真实客户所写。预订为模拟。' },
    ja: { title: 'サンプルレビュー', sub: '旅行者レビューの表示例です。', badge: 'サンプル', preview: '説明用のサンプルレビューで、実際のお客様のものではありません。予約はシミュレーションです。' },
    fr: { title: 'Avis d\'exemple', sub: 'Exemples illustrant l\'apparence des avis voyageurs.', badge: 'Exemple', preview: 'Avis d\'exemple à titre d\'illustration uniquement, pas de vrais clients. Les réservations sont simulées.' },
    pt: { title: 'Avaliações de exemplo', sub: 'Exemplos ilustrativos de como as avaliações serão exibidas.', badge: 'Exemplo', preview: 'Avaliações de exemplo apenas para ilustração, não de clientes reais. As reservas são simuladas.' },
    ru: { title: 'Примеры отзывов', sub: 'Иллюстративные примеры того, как будут выглядеть отзывы.', badge: 'Пример', preview: 'Примеры отзывов только для иллюстрации, не от реальных клиентов. Бронирования имитируются.' },
    it: { title: 'Recensioni di esempio', sub: 'Esempi illustrativi di come appariranno le recensioni.', badge: 'Esempio', preview: 'Recensioni di esempio solo a scopo illustrativo, non di clienti reali. Le prenotazioni sono simulate.' },
    id: { title: 'Contoh ulasan', sub: 'Contoh ilustrasi tampilan ulasan pelancong.', badge: 'Contoh', preview: 'Contoh ulasan hanya untuk ilustrasi, bukan dari pelanggan nyata. Pemesanan bersifat simulasi.' },
    ur: { title: 'نمونہ جائزے', sub: 'مسافروں کے جائزے کیسے نظر آئیں گے، اس کی مثالیں۔', badge: 'نمونہ', preview: 'صرف وضاحت کے لیے نمونہ جائزے، اصل صارفین کے نہیں۔ بکنگز فرضی ہیں۔' },
    bn: { title: 'নমুনা রিভিউ', sub: 'ভ্রমণকারীদের রিভিউ কেমন দেখাবে তার উদাহরণ।', badge: 'নমুনা', preview: 'শুধু উদাহরণের জন্য নমুনা রিভিউ, প্রকৃত গ্রাহকের নয়। বুকিং সিমুলেটেড।' },
    fa: { title: 'نظرات نمونه', sub: 'نمونه‌هایی برای نشان دادن شکل نظرات مسافران.', badge: 'نمونه', preview: 'نظرات نمونه فقط برای توضیح هستند و از مشتریان واقعی نیستند. رزروها شبیه‌سازی شده‌اند.' },
    ko: { title: '샘플 리뷰', sub: '여행자 리뷰가 어떻게 보일지 보여주는 예시입니다.', badge: '샘플', preview: '설명용 샘플 리뷰이며 실제 고객의 리뷰가 아닙니다. 예약은 시뮬레이션입니다.' },
    vi: { title: 'Đánh giá mẫu', sub: 'Ví dụ minh họa cách hiển thị đánh giá của du khách.', badge: 'Mẫu', preview: 'Đánh giá mẫu chỉ để minh họa, không phải từ khách hàng thật. Việc đặt chỗ là mô phỏng.' },
    nl: { title: 'Voorbeeldbeoordelingen', sub: 'Illustratieve voorbeelden van hoe reizigersbeoordelingen eruitzien.', badge: 'Voorbeeld', preview: 'Voorbeeldbeoordelingen alleen ter illustratie, niet van echte klanten. Boekingen zijn gesimuleerd.' },
    pl: { title: 'Przykładowe opinie', sub: 'Przykłady pokazujące, jak będą wyglądać opinie podróżnych.', badge: 'Przykład', preview: 'Przykładowe opinie tylko w celach poglądowych, nie od prawdziwych klientów. Rezerwacje są symulowane.' }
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

  const start = () => {}; /* sample review cards hidden until real reviews exist */
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
  new MutationObserver(() => { if (root) render(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
})();
