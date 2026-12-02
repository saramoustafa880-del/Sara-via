/* SARA VIA Accessibility - filter chips on stays/experiences (front-end demo matching)
   and accessibility feature fields on the partner application form. */
(() => {
  'use strict';

  const UI = {
    en: { label: 'Accessibility', note: 'Preference saved on this device - live matching arrives with provider data (preview).', fields: 'Accessibility features you offer', wheelchair: 'Wheelchair accessible', stepfree: 'Step-free access', hearing: 'Hearing support', visual: 'Visual support', family: 'Family friendly' },
    ar: { label: 'سهولة الوصول', note: 'تم حفظ التفضيل على هذا الجهاز - المطابقة الفعلية تأتي مع بيانات المزودين (معاينة).', fields: 'مزايا سهولة الوصول التي توفرها', wheelchair: 'مناسب للكراسي المتحركة', stepfree: 'دخول بدون درجات', hearing: 'دعم لضعاف السمع', visual: 'دعم لضعاف البصر', family: 'مناسب للعائلات' },
    tr: { label: 'Erişilebilirlik', note: 'Tercih bu cihazda kaydedildi - canlı eşleştirme sağlayıcı verileriyle gelir (önizleme).', fields: 'Sunduğunuz erişilebilirlik özellikleri', wheelchair: 'Tekerlekli sandalye uyumlu', stepfree: 'Basamaksız erişim', hearing: 'İşitme desteği', visual: 'Görme desteği', family: 'Aile dostu' },
    es: { label: 'Accesibilidad', note: 'Preferencia guardada en este dispositivo - el filtrado real llegará con datos de proveedores (vista previa).', fields: 'Funciones de accesibilidad que ofrece', wheelchair: 'Accesible en silla de ruedas', stepfree: 'Acceso sin escalones', hearing: 'Apoyo auditivo', visual: 'Apoyo visual', family: 'Apto para familias' },
    de: { label: 'Barrierefreiheit', note: 'Präferenz auf diesem Gerät gespeichert - echtes Matching folgt mit Anbieterdaten (Vorschau).', fields: 'Angebotene Barrierefreiheit', wheelchair: 'Rollstuhlgerecht', stepfree: 'Stufenloser Zugang', hearing: 'Hör-Unterstützung', visual: 'Seh-Unterstützung', family: 'Familienfreundlich' },
    hi: { title: '', label: 'सुलभता', note: 'प्राथमिकता इस डिवाइस पर सहेजी गई - वास्तविक मिलान प्रदाता डेटा के साथ आएगा (पूर्वावलोकन)।', fields: 'आपकी ओर से दी जाने वाली सुलभता सुविधाएँ', wheelchair: 'व्हीलचेयर सुलभ', stepfree: 'बिना सीढ़ियों की पहुँच', hearing: 'श्रवण सहायता', visual: 'दृश्य सहायता', family: 'परिवार के अनुकूल' },
    zh: { label: '无障碍', note: '偏好已保存在此设备 - 真实匹配将随供应商数据上线（预览）。', fields: '您提供的无障碍设施', wheelchair: '轮椅可通行', stepfree: '无台阶通道', hearing: '听力支持', visual: '视觉支持', family: '适合家庭' },
    ja: { label: 'アクセシビリティ', note: '設定はこのデバイスに保存されました - 実際のマッチングはプロバイダーデータとともに提供されます（プレビュー）。', fields: '提供するアクセシビリティ機能', wheelchair: '車椅子対応', stepfree: '段差なし', hearing: '聴覚サポート', visual: '視覚サポート', family: 'ファミリー向け' },
    fr: { label: 'Accessibilité', note: 'Préférence enregistrée sur cet appareil - le filtrage réel arrivera avec les données des prestataires (aperçu).', fields: 'Fonctions d\'accessibilité proposées', wheelchair: 'Accessible en fauteuil roulant', stepfree: 'Accès sans marches', hearing: 'Soutien auditif', visual: 'Soutien visuel', family: 'Adapté aux familles' },
    pt: { label: 'Acessibilidade', note: 'Preferência salva neste dispositivo - a correspondência real chegará com dados dos fornecedores (prévia).', fields: 'Recursos de acessibilidade oferecidos', wheelchair: 'Acessível a cadeira de rodas', stepfree: 'Acesso sem degraus', hearing: 'Suporte auditivo', visual: 'Suporte visual', family: 'Ideal para famílias' },
    ru: { label: 'Доступность', note: 'Предпочтение сохранено на этом устройстве - реальный подбор появится с данными поставщиков (превью).', fields: 'Предлагаемые функции доступности', wheelchair: 'Доступно для колясок', stepfree: 'Без ступеней', hearing: 'Поддержка слуха', visual: 'Поддержка зрения', family: 'Подходит семьям' },
    it: { label: 'Accessibilità', note: 'Preferenza salvata su questo dispositivo - il filtraggio reale arriverà con i dati dei fornitori (anteprima).', fields: 'Funzioni di accessibilità offerte', wheelchair: 'Accessibile in sedia a rotelle', stepfree: 'Accesso senza gradini', hearing: 'Supporto uditivo', visual: 'Supporto visivo', family: 'Adatto alle famiglie' },
    id: { label: 'Aksesibilitas', note: 'Preferensi tersimpan di perangkat ini - pencocokan nyata hadir dengan data penyedia (pratinjau).', fields: 'Fitur aksesibilitas yang Anda tawarkan', wheelchair: 'Akses kursi roda', stepfree: 'Akses tanpa tangga', hearing: 'Dukungan pendengaran', visual: 'Dukungan penglihatan', family: 'Ramah keluarga' },
    ur: { label: 'رسائی', note: 'ترجیح اس ڈیوائس پر محفوظ ہو گئی - اصل مماثلت فراہم کنندگان کے ڈیٹا کے ساتھ آئے گی (پیش منظر)۔', fields: 'آپ کی پیش کردہ رسائی سہولیات', wheelchair: 'وہیل چیئر قابل رسائی', stepfree: 'بغیر سیڑھیوں کی رسائی', hearing: 'سماعت کی سہولت', visual: 'بصری سہولت', family: 'خاندان کے لیے موزوں' },
    bn: { label: 'অ্যাক্সেসিবিলিটি', note: 'পছন্দ এই ডিভাইসে সংরক্ষিত - প্রকৃত মিলানো প্রদানকারীর ডেটার সাথে আসবে (প্রিভিউ)।', fields: 'আপনার প্রদত্ত অ্যাক্সেসিবিলিটি বৈশিষ্ট্য', wheelchair: 'হুইলচেয়ার উপযোগী', stepfree: 'ধাপবিহীন প্রবেশ', hearing: 'শ্রবণ সহায়তা', visual: 'দৃষ্টি সহায়তা', family: 'পরিবার বান্ধব' },
    fa: { label: 'دسترس‌پذیری', note: 'ترجیح روی همین دستگاه ذخیره شد - تطبیق واقعی با داده‌های ارائه‌دهندگان می‌آید (پیش‌نمایش).', fields: 'امکانات دسترس‌پذیری که ارائه می‌دهید', wheelchair: 'مناسب ویلچر', stepfree: 'دسترسی بدون پله', hearing: 'پشتیبانی شنوایی', visual: 'پشتیبانی بینایی', family: 'مناسب خانواده' },
    ko: { label: '접근성', note: '이 기기에 선호도가 저장되었습니다 - 실제 매칭은 제공업체 데이터와 함께 제공됩니다 (미리보기).', fields: '제공하는 접근성 기능', wheelchair: '휠체어 이용 가능', stepfree: '계단 없는 접근', hearing: '청각 지원', visual: '시각 지원', family: '가족 친화' },
    vi: { label: 'Khả năng tiếp cận', note: 'Tùy chọn đã lưu trên thiết bị này - lọc thực tế sẽ có khi có dữ liệu nhà cung cấp (xem trước).', fields: 'Tính năng tiếp cận bạn cung cấp', wheelchair: 'Phù hợp xe lăn', stepfree: 'Lối vào không bậc', hearing: 'Hỗ trợ thính giác', visual: 'Hỗ trợ thị giác', family: 'Thân thiện gia đình' },
    nl: { label: 'Toegankelijkheid', note: 'Voorkeur opgeslagen op dit apparaat - echte matching volgt met aanbiedersdata (preview).', fields: 'Aangeboden toegankelijkheidsfuncties', wheelchair: 'Rolstoeltoegankelijk', stepfree: 'Drempelloos', hearing: 'Gehoorondersteuning', visual: 'Visuele ondersteuning', family: 'Gezinsvriendelijk' },
    pl: { label: 'Dostępność', note: 'Preferencja zapisana na tym urządzeniu - prawdziwe dopasowanie pojawi się z danymi dostawców (podgląd).', fields: 'Oferowane udogodnienia dostępności', wheelchair: 'Dostępne dla wózków', stepfree: 'Dostęp bez schodów', hearing: 'Wsparcie słuchu', visual: 'Wsparcie wzroku', family: 'Przyjazne rodzinom' }
  };

  const FILTERS = ['wheelchair', 'stepfree', 'hearing', 'visual', 'family'];
  const KEY = 'sara-via-a11y-filters';
  let active;
  try { active = JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { active = []; }

  const lang = () => (document.documentElement.lang || 'en').split('-')[0];
  const ui = () => UI[lang()] || UI.en;
  const el = (tag, cls, text) => { const d = document.createElement(tag); if (cls) d.className = cls; if (text != null) d.textContent = text; return d; };
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(active)); } catch (e) {} };

  function buildBar(section) {
    if (!section || section.querySelector('.ax-bar')) return;
    const bar = el('div', 'ax-bar');
    bar.setAttribute('role', 'group');
    const lab = el('span', 'ax-label', ui().label + ':');
    bar.appendChild(lab);
    FILTERS.forEach((f) => {
      const chip = el('button', 'ax-chip' + (active.includes(f) ? ' ax-on' : ''), ui()[f]);
      chip.type = 'button';
      chip.setAttribute('aria-pressed', active.includes(f) ? 'true' : 'false');
      chip.dataset.filter = f;
      chip.addEventListener('click', () => {
        if (active.includes(f)) active = active.filter((x) => x !== f); else active.push(f);
        save();
        document.querySelectorAll('.ax-chip').forEach((c) => {
          const on = active.includes(c.dataset.filter);
          c.classList.toggle('ax-on', on);
          c.setAttribute('aria-pressed', on ? 'true' : 'false');
        });
        document.querySelectorAll('.ax-note').forEach((n) => { n.textContent = ui().note; n.style.display = active.length ? '' : 'none'; });
      });
      bar.appendChild(chip);
    });
    const note = el('p', 'ax-note', ui().note);
    if (!active.length) note.style.display = 'none';
    const anchor = section.querySelector('h2') || section.firstChild;
    if (anchor && anchor.parentNode === section) { anchor.after(bar); bar.after(note); }
    else { section.prepend(note); section.prepend(bar); }
  }

  function buildPartnerFields() {
    const form = document.getElementById('providerApplicationForm');
    if (!form || form.querySelector('.ax-fieldset')) return;
    const fs = el('fieldset', 'ax-fieldset');
    const legend = el('legend', 'ax-legend', ui().fields);
    fs.appendChild(legend);
    FILTERS.forEach((f) => {
      const lab = el('label', 'ax-check');
      const cb = el('input'); cb.type = 'checkbox'; cb.name = 'a11y_' + f;
      lab.appendChild(cb);
      lab.appendChild(el('span', null, ui()[f]));
      fs.appendChild(lab);
    });
    const status = form.querySelector('.provider-form-status');
    const submit = form.querySelector('[type="submit"]');
    const anchor = (status && status.parentNode === form) ? status : (submit && submit.parentNode === form ? submit : null);
    if (anchor) form.insertBefore(fs, anchor); else form.appendChild(fs);
  }

  function build() {
    buildBar(document.getElementById('stays'));
    buildBar(document.getElementById('experiences'));
    buildPartnerFields();
  }

  const start = () => build();
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
  new MutationObserver(() => build()).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
})();
