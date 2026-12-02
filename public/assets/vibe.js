/* SARA VIA Vibe Matcher - rule-based mood cards. No backend, no tracking. */
(() => {
  'use strict';

  const UI = {
    en: { title: 'Match your vibe', sub: 'Pick a mood. We suggest where it takes you.', again: 'Pick another vibe', go: 'Explore matches' },
    ar: { title: 'طابق مزاجك', sub: 'اختر مزاجاً. ونقترح عليك الوجهة المناسبة.', again: 'اختر مزاجاً آخر', go: 'استكشف المطابقات' },
    tr: { title: 'Tarzını seç', sub: 'Bir ruh hali seçin, nereye götüreceğini önerelim.', again: 'Başka bir tarz seç', go: 'Eşleşmeleri keşfet' },
    es: { title: 'Encuentra tu vibe', sub: 'Elige un mood. Te sugerimos a dónde te lleva.', again: 'Elige otro vibe', go: 'Explorar coincidencias' },
    de: { title: 'Finde deinen Vibe', sub: 'Wähle eine Stimmung. Wir schlagen dir das Ziel vor.', again: 'Anderen Vibe wählen', go: 'Treffer entdecken' },
    hi: { title: 'अपना मूड चुनें', sub: 'एक मूड चुनें। हम बताएंगे कि वह आपको कहाँ ले जाता है।', again: 'दूसरा मूड चुनें', go: 'मैच देखें' },
    zh: { title: '匹配你的心情', sub: '选一种心情，我们为你推荐目的地。', again: '换个心情', go: '探索匹配' },
    ja: { title: '気分で選ぶ', sub: 'ムードを選んでください。行き先を提案します。', again: '別の気分を選ぶ', go: 'マッチを見る' },
    fr: { title: 'Trouvez votre vibe', sub: 'Choisissez une ambiance. Nous suggérons la destination.', again: 'Choisir une autre vibe', go: 'Explorer les suggestions' },
    pt: { title: 'Encontre seu vibe', sub: 'Escolha um clima. Sugerimos para onde ele leva você.', again: 'Escolher outro vibe', go: 'Explorar sugestões' },
    ru: { title: 'Подберите настроение', sub: 'Выберите настроение. Мы подскажем, куда оно ведёт.', again: 'Другое настроение', go: 'Смотреть подборку' },
    it: { title: 'Trova il tuo mood', sub: 'Scegli un mood. Ti suggeriamo dove ti porta.', again: 'Scegli un altro mood', go: 'Esplora i suggerimenti' },
    id: { title: 'Temukan suasana Anda', sub: 'Pilih suasana hati. Kami sarankan tujuannya.', again: 'Pilih suasana lain', go: 'Jelajahi kecocokan' },
    ur: { title: 'اپنا موڈ منتخب کریں', sub: 'ایک موڈ چنیں۔ ہم منزل تجویز کرتے ہیں۔', again: 'کوئی اور موڈ چنیں', go: 'مماثلتیں دیکھیں' },
    bn: { title: 'আপনার মুড বেছে নিন', sub: 'একটি মুড বেছে নিন। আমরা গন্তব্যের পরামর্শ দেব।', again: 'অন্য মুড বাছুন', go: 'ম্যাচ দেখুন' },
    fa: { title: 'حس‌وحال خود را پیدا کنید', sub: 'یک حال‌وهوا انتخاب کنید. ما مقصد را پیشنهاد می‌دهیم.', again: 'حس‌وحال دیگری انتخاب کنید', go: 'دیدن پیشنهادها' },
    ko: { title: '분위기로 찾기', sub: '기분을 선택하세요. 어울리는 여행지를 추천해 드립니다.', again: '다른 분위기 선택', go: '추천 보기' },
    vi: { title: 'Chọn tâm trạng của bạn', sub: 'Chọn một tâm trạng. Chúng tôi gợi ý điểm đến.', again: 'Chọn tâm trạng khác', go: 'Khám phá gợi ý' },
    nl: { title: 'Vind je vibe', sub: 'Kies een stemming. Wij suggereren waar die je brengt.', again: 'Kies een andere vibe', go: 'Ontdek matches' },
    pl: { title: 'Znajdź swój klimat', sub: 'Wybierz nastrój. Podpowiemy, dokąd zaprowadzi.', again: 'Wybierz inny klimat', go: 'Zobacz propozycje' }
  };

  const MOODS = [
    { id: 'relax', icon: '🌅', name: { en: 'Deep relaxation', ar: 'استرخاء تام' }, picks: [
      { d: { en: 'Maldives', ar: 'المالديف' }, why: { en: 'Overwater villas, silent lagoons, spa days.', ar: 'فلل فوق الماء، بحيرات هادئة، أيام سبا.' } },
      { d: { en: 'Bali', ar: 'بالي' }, why: { en: 'Jungle retreats and slow mornings.', ar: 'منتجعات وسط الغابة وصباحات هادئة.' } },
      { d: { en: 'Santorini', ar: 'سانتوريني' }, why: { en: 'Caldera views at golden hour.', ar: 'إطلالات الكالديرا وقت الغروب.' } } ] },
    { id: 'adventure', icon: '🏔️', name: { en: 'Adrenaline', ar: 'مغامرة وإثارة' }, picks: [
      { d: { en: 'Swiss Alps', ar: 'جبال الألب السويسرية' }, why: { en: 'Peaks, paragliding, glacier trails.', ar: 'قمم وطيران شراعي ودروب جليدية.' } },
      { d: { en: 'Patagonia', ar: 'باتاغونيا' }, why: { en: 'Wild hikes at the edge of the map.', ar: 'مسارات برية على أطراف الخريطة.' } },
      { d: { en: 'Queenstown', ar: 'كوينزتاون' }, why: { en: 'Bungee, jets and alpine lakes.', ar: 'بنجي وقوارب نفاثة وبحيرات جبلية.' } } ] },
    { id: 'romance', icon: '💞', name: { en: 'Romance', ar: 'رومانسية' }, picks: [
      { d: { en: 'Paris', ar: 'باريس' }, why: { en: 'Seine evenings and candlelit bistros.', ar: 'أمسيات السين ومطاعم على ضوء الشموع.' } },
      { d: { en: 'Venice', ar: 'البندقية' }, why: { en: 'Gondolas through quiet canals.', ar: 'جندول في قنوات هادئة.' } },
      { d: { en: 'Kyoto', ar: 'كيوتو' }, why: { en: 'Lantern lanes and temple gardens.', ar: 'أزقة الفوانيس وحدائق المعابد.' } } ] },
    { id: 'family', icon: '👨‍👩‍👧‍👦', name: { en: 'Family time', ar: 'وقت العائلة' }, picks: [
      { d: { en: 'Dubai', ar: 'دبي' }, why: { en: 'Theme parks, beaches, easy logistics.', ar: 'مدن ملاهٍ وشواطئ وتنقل سهل.' } },
      { d: { en: 'Orlando', ar: 'أورلاندو' }, why: { en: 'The world capital of theme parks.', ar: 'عاصمة مدن الملاهي في العالم.' } },
      { d: { en: 'Antalya', ar: 'أنطاليا' }, why: { en: 'All-inclusive resorts on the Turquoise Coast.', ar: 'منتجعات شاملة على الساحل الفيروزي.' } } ] },
    { id: 'culture', icon: '🏛️', name: { en: 'Culture & history', ar: 'ثقافة وتاريخ' }, picks: [
      { d: { en: 'Cairo', ar: 'القاهرة' }, why: { en: 'Pyramids, museums, Khan el-Khalili.', ar: 'الأهرامات والمتاحف وخان الخليلي.' } },
      { d: { en: 'Rome', ar: 'روما' }, why: { en: 'Every street is an open-air museum.', ar: 'كل شارع متحف مفتوح.' } },
      { d: { en: 'Istanbul', ar: 'إسطنبول' }, why: { en: 'Two continents, layers of empires.', ar: 'قارتان وطبقات من الإمبراطوريات.' } } ] },
    { id: 'luxury', icon: '💎', name: { en: 'Ultra luxury', ar: 'فخامة مطلقة' }, picks: [
      { d: { en: 'Dubai', ar: 'دبي' }, why: { en: 'Seven-star service and skyline suites.', ar: 'خدمة سبع نجوم وأجنحة مطلة على الأفق.' } },
      { d: { en: 'Monaco', ar: 'موناكو' }, why: { en: 'Yachts, casinos, Riviera glamour.', ar: 'يخوت وكازينوهات وسحر الريفييرا.' } },
      { d: { en: 'Bora Bora', ar: 'بورا بورا' }, why: { en: 'Private decks over a blue impossible.', ar: 'شرفات خاصة فوق زرقة لا تُصدَّق.' } } ] }
  ];

  const lang = () => (document.documentElement.lang || 'en').split('-')[0];
  const L = (o) => o[lang()] || o.en;
  const ui = () => UI[lang()] || UI.en;
  const el = (tag, cls, text) => { const d = document.createElement(tag); if (cls) d.className = cls; if (text != null) d.textContent = text; return d; };

  let root, results;

  function renderMoods() {
    const grid = root.querySelector('.vb-grid');
    grid.innerHTML = '';
    MOODS.forEach((m) => {
      const card = el('button', 'vb-card'); card.type = 'button';
      card.appendChild(el('span', 'vb-icon', m.icon));
      card.appendChild(el('span', 'vb-name', L(m.name)));
      card.addEventListener('click', () => {
        root.querySelectorAll('.vb-card').forEach((c) => c.classList.remove('vb-active'));
        card.classList.add('vb-active');
        renderResults(m);
      });
      grid.appendChild(card);
    });
  }

  function renderResults(m) {
    const u = ui();
    results.innerHTML = '';
    m.picks.forEach((p) => {
      const card = el('div', 'vb-pick');
      card.appendChild(el('h3', 'vb-dest', L(p.d)));
      card.appendChild(el('p', 'vb-why', L(p.why)));
      const go = el('a', 'vb-go', u.go + ' →');
      go.href = '#destinations';
      card.appendChild(go);
      results.appendChild(card);
    });
    const again = el('button', 'vb-again', u.again); again.type = 'button';
    again.addEventListener('click', () => { results.innerHTML = ''; root.querySelectorAll('.vb-card').forEach((c) => c.classList.remove('vb-active')); });
    results.appendChild(again);
  }

  function build() {
    if (document.getElementById('vibeMatcher')) return;
    const u = ui();
    root = el('section', 'vb-section');
    root.id = 'vibeMatcher';
    root.setAttribute('aria-label', u.title);
    root.appendChild(el('h2', 'vb-title', u.title));
    root.appendChild(el('p', 'vb-sub', u.sub));
    root.appendChild(el('div', 'vb-grid'));
    results = el('div', 'vb-results');
    root.appendChild(results);
    const footer = document.querySelector('footer');
    if (footer) footer.parentNode.insertBefore(root, footer); else document.body.appendChild(root);
    renderMoods();
  }

  const start = () => build();
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
  new MutationObserver(() => { if (!root) return; root.querySelector('.vb-title').textContent = ui().title; root.querySelector('.vb-sub').textContent = ui().sub; renderMoods(); results.innerHTML = ''; }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
})();
