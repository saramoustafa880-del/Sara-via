/* SARA VIA language menu: one globe button in the header, a popup list of every language when pressed.
   Uses the site's own switcher (SaraViaI18n.apply). No data stored or sent. */
(() => {
  'use strict';
  const NAMES = { en: 'English', ar: 'العربية', tr: 'Türkçe', es: 'Español', de: 'Deutsch', hi: 'हिन्दी', zh: '中文', ja: '日本語', fr: 'Français', pt: 'Português', ru: 'Русский', it: 'Italiano', id: 'Bahasa Indonesia', ur: 'اردو', bn: 'বাংলা', fa: 'فارسی', ko: '한국어', vi: 'Tiếng Việt', nl: 'Nederlands', pl: 'Polski' };
  let btn, btn2, trigger, pop, openState = false, ICON = '';


  /* Hero demo banner: translated here because it is a static line in the page. Edits the original text node so the site switcher can still restore English. */
  const DEMO_EN = 'Demo preview: sample trips and prices are illustrations. Nothing is sold yet.';
  const DEMO = {"ar": "نسخة تجريبية: الرحلات والأسعار أمثلة توضيحية. لا يُباع شيء حتى الآن.", "tr": "Demo önizleme: örnek geziler ve fiyatlar yalnızca gösterim amaçlıdır. Henüz hiçbir şey satılmamaktadır.", "es": "Vista previa de demostración: los viajes y precios de ejemplo son ilustrativos. Todavía no se vende nada.", "de": "Demo-Vorschau: Beispielreisen und Preise dienen nur der Veranschaulichung. Es wird noch nichts verkauft.", "hi": "डेमो प्रीव्यू: नमूना यात्राएँ और कीमतें केवल उदाहरण हैं। अभी कुछ भी बेचा नहीं जा रहा है।", "zh": "演示预览：示例行程和价格仅供说明。目前不出售任何商品。", "ja": "デモプレビュー：サンプルの旅行と価格は例示です。現在、販売は行っていません。", "fr": "Aperçu de démonstration : les voyages et les prix d'exemple sont des illustrations. Rien n'est encore vendu.", "pt": "Pré-visualização de demonstração: as viagens e os preços de exemplo são ilustrativos. Nada está à venda ainda.", "ru": "Демо-версия: примеры поездок и цен приведены для иллюстрации. Пока ничего не продаётся.", "it": "Anteprima dimostrativa: i viaggi e i prezzi di esempio sono solo illustrativi. Per ora non si vende nulla.", "id": "Pratinjau demo: contoh perjalanan dan harga hanya sebagai ilustrasi. Belum ada yang dijual.", "ur": "ڈیمو پیش نظارہ: نمونہ کے سفر اور قیمتیں صرف مثال کے لیے ہیں۔ ابھی کچھ فروخت نہیں ہو رہا۔", "bn": "ডেমো প্রিভিউ: নমুনা ভ্রমণ ও দাম শুধু উদাহরণের জন্য। এখনো কিছু বিক্রি হচ্ছে না।", "fa": "پیش‌نمایش آزمایشی: سفرها و قیمت‌های نمونه فقط برای نمایش هستند. هنوز چیزی فروخته نمی‌شود.", "ko": "데모 미리보기: 샘플 여행과 가격은 예시일 뿐입니다. 아직 판매되는 것은 없습니다.", "vi": "Bản xem thử: các chuyến đi và giá mẫu chỉ mang tính minh họa. Hiện chưa bán gì.", "nl": "Demo-voorbeeld: de voorbeeldreizen en prijzen zijn illustraties. Er wordt nog niets verkocht.", "pl": "Podgląd demo: przykładowe podróże i ceny służą wyłącznie jako ilustracja. Na razie nic nie jest sprzedawane."};
  function demoNote() {
    const p = document.querySelector('.hero-demo-note');
    if (!p) return;
    const n = Array.from(p.childNodes).find((c) => c.nodeType === 3 && c.nodeValue.trim());
    if (!n) return;
    if (!p.dataset.raw) p.dataset.raw = n.nodeValue;
    const lead = p.dataset.raw.match(/^\s*/)[0], trail = p.dataset.raw.match(/\s*$/)[0];
    const cur = (document.documentElement.lang || 'en').toLowerCase();
    n.nodeValue = lead + (DEMO[cur] || DEMO_EN) + trail;
  }

  function css() {
    const s = document.createElement('style');
    s.textContent = [
      '.header-actions>label.language-control{display:none!important}',
      '.mobile-language>button:not(.sv-lang-trigger){display:none!important}',
      '@media (max-width:780px){.header-actions>#svLangBtn{display:none!important}}',
      '@media (min-width:781px){.mobile-language #svLangBtn2{display:none}}',
      '#svLangBtn,#svLangBtn2{flex:none;width:40px;height:40px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;padding:0;border:1px solid rgba(214,181,109,.45);background:rgba(255,255,255,.05);color:#D6B56D;transition:background .2s,border-color .2s}',
      '#svLangBtn:hover,#svLangBtn2:hover,.sv-lang-trigger[aria-expanded="true"]{background:rgba(214,181,109,.16);border-color:#D6B56D}',
      '.sv-lang-trigger:focus-visible,#svLangPop button:focus-visible{outline:2px solid #f6e7b0;outline-offset:2px}',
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
    const r = trigger.getBoundingClientRect(), w = pop.offsetWidth, vw = document.documentElement.clientWidth;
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
    [btn, btn2].forEach((b) => { if (!b) return; b.setAttribute('title', NAMES[cur] || 'Language'); if (!b.querySelector('svg')) b.innerHTML = ICON; });
  }

  function setOpen(v) {
    openState = v;
    pop.classList.toggle('open', v);
    [btn, btn2].forEach((b) => b && b.setAttribute('aria-expanded', v && b === trigger ? 'true' : 'false'));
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
    ICON = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18"/></svg>';
    const mk = (id) => {
      const b = document.createElement('button');
      b.id = id; b.type = 'button';
      b.className = 'language-control sv-lang-trigger';
      b.setAttribute('aria-label', 'Language'); b.setAttribute('aria-haspopup', 'true'); b.setAttribute('aria-expanded', 'false');
      b.innerHTML = ICON;
      b.addEventListener('click', (e) => { e.stopPropagation(); if (trigger === b && openState) setOpen(false); else { trigger = b; setOpen(true); } });
      return b;
    };
    btn = mk('svLangBtn'); trigger = btn;
    const row = document.querySelector('.mobile-language');
    if (row) { btn2 = mk('svLangBtn2'); row.appendChild(btn2); }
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
        setOpen(false); trigger.focus();
      });
      pop.appendChild(b);
    });
    document.body.appendChild(pop);
    document.addEventListener('click', (e) => { if (openState && !pop.contains(e.target) && !e.target.closest('.sv-lang-trigger')) setOpen(false); });
    document.addEventListener('keydown', (e) => {
      if (!openState) return;
      if (e.key === 'Escape') { setOpen(false); trigger.focus(); return; }
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        const items = Array.from(pop.querySelectorAll('button')), i = items.indexOf(document.activeElement);
        items[(i + (e.key === 'ArrowDown' ? 1 : items.length - 1)) % items.length].focus(); e.preventDefault();
      }
    });
    window.addEventListener('resize', place); window.addEventListener('scroll', place, { passive: true });
    new MutationObserver(() => { sync(); place(); demoNote(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang', 'dir'] });
    sync(); demoNote();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build); else build();
})();
