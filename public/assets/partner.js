/* SARA VIA Partner onboarding - enriches the existing provider section with
   steps, benefits, requirements, FAQ, and guides the application form itself
   through three steps. The form's own submit (Pi auth + API) is unchanged. */
(() => {
  'use strict';

  const UI = {
    en: { steps: 'HOW IT WORKS', s1t: 'Apply', s1d: 'Tell us about your service in the form below.', s2t: 'Review', s2d: 'The creator reviews each application personally.', s3t: 'Integrate', s3d: 'Approved partners receive secure integration instructions.', ben: 'WHY PARTNER WITH US', b1t: 'Global reach', b1d: 'Your service shown to testers in 20 languages (demo).', b2t: 'Pi payments (Testnet demo)', b2d: 'Planned: get paid in Pi once payments go live.', b3t: 'Free to apply', b3d: 'Applying is free during the demo.', b4t: 'Personal review', b4d: 'The creator reviews each application personally.', req: 'WHAT YOU NEED', r1: 'Details about your service', r2: 'A way for travelers to reach you (email or website)', r3: 'A Pi wallet for payouts after approval', faq: 'PARTNER QUESTIONS', f1: 'Your business', f2: 'Contact and details', f3: 'Review and apply', next: 'Next', back: 'Back', need: 'Please complete the required fields in this step.', ready: 'Everything looks good. Connect Pi and send when ready.' },
    ar: { steps: 'إزاي بتتم', s1t: 'قدمي', s1d: 'حكيلنا عن خدمتك في النموذج تحت.', s2t: 'مراجعة', s2d: 'صاحبة الموقع بتراجع كل طلب بنفسها.', s3t: 'تكامل', s3d: 'الشركاء المعتمدين بيوصلهم تعليمات تكامل آمنة.', ben: 'ليه تشاركي معانا', b1t: 'انتشار عالمي', b1d: 'خدمتك بتظهر للمختبرين بـ 20 لغة (تجريبي).', b2t: 'مدفوعات Pi (تجربة Testnet)', b2d: 'مخطط: استلمي فلوسك بـ Pi لما المدفوعات تتفعّل.', b3t: 'التقديم مجاني', b3d: 'التقديم مجاني خلال التجربة.', b4t: 'مراجعة شخصية', b4d: 'صاحبة الموقع بتراجع كل طلب بنفسها.', req: 'إيه اللي محتاجاه', r1: 'بيانات عن خدمتك', r2: 'طريقة يوصلك بيها المسافرين (إيميل أو موقع)', r3: 'محفظة Pi لاستلام المدفوعات بعد الموافقة', faq: 'أسئلة الشركاء', f1: 'نشاطك التجاري', f2: 'التواصل والتفاصيل', f3: 'المراجعة والتقديم', next: 'التالي', back: 'رجوع', need: 'من فضلك كمّلي الحقول المطلوبة في الخطوة دي.', ready: 'كل حاجة تمام. وصّلي Pi وابعتي الطلب لما تكوني جاهزة.' },
    tr: { f1: 'İşletmeniz', f2: 'İletişim ve detaylar', f3: 'İncele ve başvur', next: 'İleri', back: 'Geri', need: 'Lütfen bu adımdaki zorunlu alanları doldurun.', ready: 'Her şey hazır. Pi bağlayıp gönderebilirsiniz.' },
    es: { f1: 'Tu negocio', f2: 'Contacto y detalles', f3: 'Revisar y aplicar', next: 'Siguiente', back: 'Atrás', need: 'Completa los campos obligatorios de este paso.', ready: 'Todo listo. Conecta Pi y envía cuando quieras.' },
    de: { f1: 'Ihr Unternehmen', f2: 'Kontakt und Details', f3: 'Prüfen und bewerben', next: 'Weiter', back: 'Zurück', need: 'Bitte füllen Sie die Pflichtfelder dieses Schritts aus.', ready: 'Alles bereit. Verbinden Sie Pi und senden Sie ab.' },
    hi: { f1: 'आपका व्यवसाय', f2: 'संपर्क और विवरण', f3: 'समीक्षा और आवेदन', next: 'आगे', back: 'पीछे', need: 'कृपया इस चरण के आवश्यक फ़ील्ड भरें।', ready: 'सब तैयार है। Pi कनेक्ट करें और भेजें।' },
    zh: { f1: '您的企业', f2: '联系方式和详情', f3: '确认并申请', next: '下一步', back: '返回', need: '请填写此步骤的必填项。', ready: '一切就绪。连接 Pi 后即可提交。' },
    ja: { f1: '事業内容', f2: '連絡先と詳細', f3: '確認して申請', next: '次へ', back: '戻る', need: 'このステップの必須項目を入力してください。', ready: '準備完了です。Piを接続して送信してください。' },
    fr: { f1: 'Votre entreprise', f2: 'Contact et détails', f3: 'Vérifier et postuler', next: 'Suivant', back: 'Retour', need: 'Veuillez remplir les champs requis de cette étape.', ready: 'Tout est prêt. Connectez Pi et envoyez.' },
    pt: { f1: 'Seu negócio', f2: 'Contato e detalhes', f3: 'Revisar e enviar', next: 'Avançar', back: 'Voltar', need: 'Preencha os campos obrigatórios desta etapa.', ready: 'Tudo certo. Conecte o Pi e envie.' },
    ru: { f1: 'Ваша компания', f2: 'Контакты и детали', f3: 'Проверить и отправить', next: 'Далее', back: 'Назад', need: 'Заполните обязательные поля этого шага.', ready: 'Всё готово. Подключите Pi и отправляйте.' },
    it: { f1: 'La tua attività', f2: 'Contatti e dettagli', f3: 'Rivedi e candidati', next: 'Avanti', back: 'Indietro', need: 'Completa i campi obbligatori di questo passaggio.', ready: 'Tutto pronto. Connetti Pi e invia.' },
    id: { f1: 'Bisnis Anda', f2: 'Kontak dan detail', f3: 'Tinjau dan kirim', next: 'Lanjut', back: 'Kembali', need: 'Lengkapi kolom wajib pada langkah ini.', ready: 'Semua siap. Hubungkan Pi dan kirim.' },
    ur: { f1: 'آپ کا کاروبار', f2: 'رابطہ اور تفصیلات', f3: 'جائزہ اور درخواست', next: 'آگے', back: 'پیچھے', need: 'براہ کرم اس مرحلے کے مطلوبہ خانے پور کریں۔', ready: 'سب تیار ہے۔ Pi جوڑیں اور بھیجیں۔' },
    bn: { f1: 'আপনার ব্যবসা', f2: 'যোগাযোগ ও বিবরণ', f3: 'পর্যালোচনা ও আবেদন', next: 'পরবর্তী', back: 'পেছনে', need: 'অনুগ্রহ করে এই ধাপের প্রয়োজনীয় ঘরগুলি পূরণ করুন।', ready: 'সব প্রস্তুত। Pi সংযুক্ত করে পাঠান।' },
    fa: { f1: 'کسب‌وکار شما', f2: 'تماس و جزئیات', f3: 'بازبینی و ارسال', next: 'بعدی', back: 'قبلی', need: 'لطفاً فیلدهای الزامی این مرحله را کامل کنید.', ready: 'همه چیز آماده است. Pi را وصل کنید و ارسال کنید.' },
    ko: { f1: '비즈니스 정보', f2: '연락처 및 세부 정보', f3: '확인 후 신청', next: '다음', back: '이전', need: '이 단계의 필수 항목을 입력해 주세요.', ready: '모든 준비 완료. Pi를 연결하고 제출하세요.' },
    vi: { f1: 'Doanh nghiệp của bạn', f2: 'Liên hệ và chi tiết', f3: 'Xem lại và gửi', next: 'Tiếp', back: 'Quay lại', need: 'Vui lòng điền các trường bắt buộc ở bước này.', ready: 'Mọi thứ đã sẵn sàng. Kết nối Pi và gửi.' },
    nl: { f1: 'Je bedrijf', f2: 'Contact en details', f3: 'Controleren en versturen', next: 'Volgende', back: 'Terug', need: 'Vul de verplichte velden van deze stap in.', ready: 'Alles staat klaar. Verbind Pi en verstuur.' },
    pl: { f1: 'Twoja firma', f2: 'Kontakt i szczegóły', f3: 'Sprawdź i wyślij', next: 'Dalej', back: 'Wstecz', need: 'Uzupełnij wymagane pola w tym kroku.', ready: 'Wszystko gotowe. Połącz Pi i wyślij.' }
  };

  const FAQ = [
    { q: { en: 'Who can apply?', ar: 'مين يقدر يقدم؟' },
      a: { en: 'Airlines, hotels, cruise operators, tour professionals, transfer and logistics providers - any travel service that meets our quality bar.', ar: 'شركات الطيران والفنادق ومشغلي الكروز والمحترفين في الجولات ومقدمي الانتقالات واللوجستيات - أي خدمة سفر بمستوى الجودة بتاعنا.' } },
    { q: { en: 'Does applying cost anything?', ar: 'التقديم بفلوس؟' },
      a: { en: 'No. Applying is free, and we never ask for API keys, passwords, wallet seeds or webhook secrets in the form.', ar: 'لأ. التقديم مجاني، واحنا أبداً مش بنطلب مفاتيح API أو كلمات سر أو سييد المحفظة أو أسرار الويب هوك في النموذج.' } },
    { q: { en: 'What happens after I apply?', ar: 'بعد ما أقدم بيحصل إيه؟' },
      a: { en: 'Our team reviews your application. Approved providers receive secure integration instructions - only then is anything switched on.', ar: 'فريقنا بيراجع طلبك. المقدمين المعتمدين بيوصلهم تعليمات تكامل آمنة - وساعتها بس أي حاجة بتتفعل.' } }
  ];

  const lang = () => (document.documentElement.lang || 'en').split('-')[0];
  const base = () => UI[lang()] || UI.en;
  const u = () => Object.assign({}, UI.en, base());
  const L = (p) => p[lang()] || p.en;

  let wrap;

  function render() {
    const uu = u();
    const step = (n, t2, d) => '<div class="svp-step"><span class="svp-num">0' + n + '</span><h4>' + t2 + '</h4><p>' + d + '</p></div>';
    const ben = (t2, d) => '<div class="svp-ben"><h4>' + t2 + '</h4><p>' + d + '</p></div>';
    wrap.innerHTML =
      '<div class="svp-block"><div class="section-kicker">' + uu.steps + '</div><div class="svp-steps">' +
        step(1, uu.s1t, uu.s1d) + step(2, uu.s2t, uu.s2d) + step(3, uu.s3t, uu.s3d) + '</div></div>' +
      '<div class="svp-block"><div class="section-kicker">' + uu.ben + '</div><div class="svp-bens">' +
        ben(uu.b1t, uu.b1d) + ben(uu.b2t, uu.b2d) + ben(uu.b3t, uu.b3d) + ben(uu.b4t, uu.b4d) + '</div></div>' +
      '<div class="svp-block"><div class="section-kicker">' + uu.req + '</div><ul class="svp-req">' +
        '<li>' + uu.r1 + '</li><li>' + uu.r2 + '</li><li>' + uu.r3 + '</li></ul></div>' +
      '<div class="svp-block"><div class="section-kicker">' + uu.faq + '</div><div class="svp-faq"></div></div>';
    const f = wrap.querySelector('.svp-faq');
    FAQ.forEach((x) => {
      const d = document.createElement('details');
      const s = document.createElement('summary');
      s.textContent = L(x.q);
      const p = document.createElement('p');
      p.textContent = L(x.a);
      d.appendChild(s); d.appendChild(p);
      f.appendChild(d);
    });
  }

  /* ---- Guided application flow ---- */
  let form, fSteps, fNav, fDots, fErr, fSum, fStep = 0;

  function fFields() {
    return {
      legalName: form.querySelector('[name=legalName]'),
      serviceType: form.querySelector('[name=serviceType]'),
      countryCode: form.querySelector('[name=countryCode]'),
      contactEmail: form.querySelector('[name=contactEmail]'),
      websiteUrl: form.querySelector('[name=websiteUrl]'),
      description: form.querySelector('[name=description]')
    };
  }

  function labelText(input) {
    const lb = input.closest('label');
    if (!lb) return input.name;
    return (lb.childNodes[0].textContent || input.name).trim();
  }

  function renderSum() {
    const ff = fFields();
    const uu = u();
    const rows = [ff.legalName, ff.serviceType, ff.countryCode, ff.contactEmail, ff.websiteUrl, ff.description].map((i) => {
      const v = i.tagName === 'SELECT' ? (i.value ? i.options[i.selectedIndex].textContent : '') : i.value;
      return '<div class="wiz-row"><span>' + labelText(i) + '</span><strong>' + ((v || '').trim().slice(0, 80) || '—') + '</strong></div>';
    });
    fSum.innerHTML = '<div class="wiz-ready">' + uu.ready + '</div>' + rows.join('');
  }

  function fShow(n) {
    fStep = n;
    fSteps.forEach((s, i) => s.classList.toggle('wiz-on', i === n));
    fDots.forEach((d, i) => d.classList.toggle('on', i <= n));
    fNav.querySelector('.wiz-back').hidden = n === 0;
    fNav.querySelector('.wiz-next').hidden = n === fSteps.length - 1;
    fErr.textContent = '';
    if (n === fSteps.length - 1) renderSum();
  }

  function fValid(n) {
    const stepInputs = Array.from(fSteps[n].querySelectorAll('input, select, textarea'));
    for (const i of stepInputs) {
      if (i.required) {
        const empty = !i.value.trim();
        const badMail = i.type === 'email' && i.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(i.value);
        const badCode = i.name === 'countryCode' && i.value && !/^[A-Za-z]{2}$/.test(i.value);
        if (empty || badMail || badCode) { fErr.textContent = u().need; i.focus(); return false; }
      }
    }
    return true;
  }

  function buildFlow() {
    form = document.getElementById('providerApplicationForm');
    if (!form || form.dataset.wiz) return;
    form.dataset.wiz = '1';
    const uu = u();
    const lbl = Array.from(form.querySelectorAll('label'));
    const note = form.querySelector('.provider-security-note');
    const submit = form.querySelector('[type=submit]');
    const status = form.querySelector('#providerApplicationStatus');
    if (lbl.length < 6 || !submit) return;

    const mk = (t2) => {
      const s = document.createElement('div');
      s.className = 'wiz-step';
      const h = document.createElement('div');
      h.className = 'wiz-label';
      h.textContent = t2;
      s.appendChild(h);
      return s;
    };
    const s1 = mk(uu.f1); s1.appendChild(lbl[0]); s1.appendChild(lbl[1]); s1.appendChild(lbl[2]);
    const s2 = mk(uu.f2); s2.appendChild(lbl[3]); s2.appendChild(lbl[4]); s2.appendChild(lbl[5]);
    const s3 = mk(uu.f3);
    fSum = document.createElement('div'); fSum.className = 'wiz-summary';
    s3.appendChild(fSum);
    if (note) s3.appendChild(note);
    s3.appendChild(submit);
    if (status) s3.appendChild(status);

    fErr = document.createElement('div'); fErr.className = 'wiz-error'; fErr.setAttribute('role', 'alert');
    fNav = document.createElement('div'); fNav.className = 'wiz-nav';
    const back = document.createElement('button');
    back.type = 'button'; back.className = 'wiz-back'; back.textContent = uu.back;
    back.addEventListener('click', () => fShow(Math.max(0, fStep - 1)));
    const next = document.createElement('button');
    next.type = 'button'; next.className = 'wiz-next'; next.textContent = uu.next + ' →';
    next.addEventListener('click', () => { if (fValid(fStep)) fShow(Math.min(fSteps.length - 1, fStep + 1)); });
    fNav.appendChild(back); fNav.appendChild(next);

    const prog = document.createElement('div'); prog.className = 'wiz-progress';
    fDots = [0, 1, 2].map(() => { const d = document.createElement('span'); prog.appendChild(d); return d; });

    form.textContent = '';
    form.appendChild(prog);
    fSteps = [s1, s2, s3];
    fSteps.forEach((s) => form.appendChild(s));
    form.appendChild(fErr);
    form.appendChild(fNav);
    form.classList.add('wiz-form');
    fShow(0);
  }

  function build() {
    const sec = document.getElementById('providers');
    if (!sec) return;
    if (!document.getElementById('svPartner')) {
      const formEl = sec.querySelector('#providerApplicationForm');
      wrap = document.createElement('div');
      wrap.id = 'svPartner';
      if (formEl) formEl.parentNode.insertBefore(wrap, formEl);
      else sec.appendChild(wrap);
      render();
      new MutationObserver(render).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
    }
    buildFlow();
    new MutationObserver(() => {
      const uu = u();
      if (!fSteps) return;
      fSteps[0].querySelector('.wiz-label').textContent = uu.f1;
      fSteps[1].querySelector('.wiz-label').textContent = uu.f2;
      fSteps[2].querySelector('.wiz-label').textContent = uu.f3;
      fNav.querySelector('.wiz-back').textContent = uu.back;
      fNav.querySelector('.wiz-next').textContent = uu.next + ' →';
      if (fStep === fSteps.length - 1) renderSum();
    }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build);
  else build();
})();
