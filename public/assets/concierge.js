/* SARA VIA Concierge - client-side travel assistant. No backend, no keys. */
(() => {
  'use strict';

  const UI = {
    en: { title: 'SARA VIA Concierge', sub: 'Your personal travel assistant', ph: 'Ask about trips, Pi payments, partnerships...', send: 'Send', open: 'Chat with the concierge', close: 'Close chat' },
    ar: { title: 'كونسيرج SARA VIA', sub: 'مساعدك الشخصي للسفر', ph: 'اسأل عن الرحلات، مدفوعات Pi، الشراكات...', send: 'إرسال', open: 'تحدث مع الكونسيرج', close: 'إغلاق المحادثة' },
    tr: { title: 'SARA VIA Concierge', sub: 'Kişisel seyahat asistanınız', ph: 'Geziler, Pi ödemeleri, ortaklıklar hakkında sorun...', send: 'Gönder', open: 'Concierge ile sohbet et', close: 'Sohbeti kapat' },
    es: { title: 'Concierge SARA VIA', sub: 'Tu asistente personal de viajes', ph: 'Pregunta sobre viajes, pagos Pi, alianzas...', send: 'Enviar', open: 'Chatear con el concierge', close: 'Cerrar chat' },
    de: { title: 'SARA VIA Concierge', sub: 'Ihr persönlicher Reiseassistent', ph: 'Fragen zu Reisen, Pi-Zahlungen, Partnerschaften...', send: 'Senden', open: 'Mit dem Concierge chatten', close: 'Chat schließen' },
    hi: { title: 'SARA VIA कंसीयज', sub: 'आपका निजी यात्रा सहायक', ph: 'यात्रा, Pi भुगतान, साझेदारी के बारे में पूछें...', send: 'भेजें', open: 'कंसीयज से चैट करें', close: 'चैट बंद करें' },
    zh: { title: 'SARA VIA 礼宾', sub: '您的私人旅行助手', ph: '询问旅行、Pi 支付、合作事宜...', send: '发送', open: '与礼宾聊天', close: '关闭聊天' },
    ja: { title: 'SARA VIA コンシェルジュ', sub: 'あなた専用のトラベルアシスタント', ph: '旅行、Pi決済、パートナーシップについて聞く...', send: '送信', open: 'コンシェルジュとチャット', close: 'チャットを閉じる' },
    fr: { title: 'Concierge SARA VIA', sub: 'Votre assistant de voyage personnel', ph: 'Questions sur les voyages, paiements Pi, partenariats...', send: 'Envoyer', open: 'Discuter avec le concierge', close: 'Fermer le chat' },
    pt: { title: 'Concierge SARA VIA', sub: 'Seu assistente pessoal de viagens', ph: 'Pergunte sobre viagens, pagamentos Pi, parcerias...', send: 'Enviar', open: 'Conversar com o concierge', close: 'Fechar chat' },
    ru: { title: 'Консьерж SARA VIA', sub: 'Ваш личный помощник в путешествиях', ph: 'Спросите о поездках, платежах Pi, партнёрстве...', send: 'Отправить', open: 'Чат с консьержем', close: 'Закрыть чат' },
    it: { title: 'Concierge SARA VIA', sub: 'Il tuo assistente di viaggio personale', ph: 'Chiedi di viaggi, pagamenti Pi, partnership...', send: 'Invia', open: 'Chatta con il concierge', close: 'Chiudi chat' },
    id: { title: 'Konsierge SARA VIA', sub: 'Asisten perjalanan pribadi Anda', ph: 'Tanya tentang perjalanan, pembayaran Pi, kemitraan...', send: 'Kirim', open: 'Chat dengan konsierge', close: 'Tutup chat' },
    ur: { title: 'SARA VIA کونسیئرج', sub: 'آپ کا ذاتی سفری معاون', ph: 'سفر، Pi ادائیگیوں، شراکتوں کے بارے میں پوچھیں...', send: 'بھیجیں', open: 'کونسیئرج سے بات کریں', close: 'چیٹ بند کریں' },
    bn: { title: 'SARA VIA কনসিয়ার্জ', sub: 'আপনার ব্যক্তিগত ভ্রমণ সহকারী', ph: 'ভ্রমণ, Pi পেমেন্ট, পার্টনারশিপ নিয়ে জিজ্ঞাসা করুন...', send: 'পাঠান', open: 'কনসিয়ার্জের সাথে চ্যাট করুন', close: 'চ্যাট বন্ধ করুন' },
    fa: { title: 'کنسیرژ SARA VIA', sub: 'دستیار شخصی سفر شما', ph: 'درباره سفر، پرداخت Pi، شراکت بپرسید...', send: 'ارسال', open: 'گفتگو با کنسیرژ', close: 'بستن گفتگو' },
    ko: { title: 'SARA VIA 컨시어지', sub: '당신의 개인 여행 도우미', ph: '여행, Pi 결제, 파트너십에 대해 물어보세요...', send: '보내기', open: '컨시어지와 채팅', close: '채팅 닫기' },
    vi: { title: 'Concierge SARA VIA', sub: 'Trợ lý du lịch cá nhân của bạn', ph: 'Hỏi về chuyến đi, thanh toán Pi, đối tác...', send: 'Gửi', open: 'Trò chuyện với concierge', close: 'Đóng trò chuyện' },
    nl: { title: 'SARA VIA Concierge', sub: 'Je persoonlijke reisassistent', ph: 'Vragen over reizen, Pi-betalingen, partnerschappen...', send: 'Versturen', open: 'Chat met de concierge', close: 'Chat sluiten' },
    pl: { title: 'Konsjerż SARA VIA', sub: 'Twój osobisty asystent podróży', ph: 'Zapytaj o podróże, płatności Pi, partnerstwa...', send: 'Wyślij', open: 'Czat z konsjerżem', close: 'Zamknij czat' }
  };


  const PLAN = {
    en: { plan: 'Build my plan', none: 'Fill the booking form (route, dates, travelers) and tap this again - I will summarize your bookable plan here.', route: 'Route', when: 'Dates', who: 'Travelers', book: 'Review and book' },
    ar: { plan: 'ابنِ خطتي', none: 'املأ نموذج الحجز (المسار، التواريخ، المسافرون) ثم اضغط هنا مجدداً - سألخص خطتك القابلة للحجز هنا.', route: 'المسار', when: 'التواريخ', who: 'المسافرون', book: 'راجع واحجز' }
  };

  const KB = [
    { id: 'greet', kw: ['hello', 'hi', 'hey', 'salam', 'merhaba', 'hola', 'bonjour', 'hallo', 'ciao', 'привет', 'مرحبا', 'اهلا', 'أهلا', 'السلام', 'selam', 'namaste', 'こんにちは', '你好', '안녕'],
      a: { en: "Welcome to SARA VIA. I can help with flights, hotels, cruises, experiences, transfers, Pi payments and partner applications. What are you dreaming of?",
           ar: "أهلاً بيكي في SARA VIA. أقدر أساعدك في الرحلات الجوية والفنادق والرحلات البحرية والتجارب والانتقالات ومدفوعات Pi وطلبات الشراكة. بتحلمي بإيه؟" } },
    { id: 'flights', kw: ['flight', 'fly', 'airline', 'plane', 'ticket', 'رحلة', 'رحلات', 'طيران', 'طيارة', 'طائرة', 'حجز طيران', 'uçuş', 'uçak', 'vuelo', 'flug', 'vol', 'volo', 'penerbangan', 'پرواز', 'ফ্লাইট', 'پروازیں', '항공', 'chuyến bay', 'vlucht', 'lot'],
      a: { en: "You can search premium flight routes right from the booking panel at the top of the page. Pick Flights, add your route, date and guests, and search. I can take you there now.",
           ar: "تقدري تدوري على رحلات طيران مميزة من نموذج الحجز فوق في الصفحة. اختاري «الرحلات الجوية»، ضيفي خط السير والتاريخ وعدد الضيوف وابحثي. أقدر آخدك هناك دلوقتي.", },
      act: '#discover' },
    { id: 'hotels', kw: ['hotel', 'stay', 'resort', 'room', 'accommodation', 'فندق', 'فنادق', 'إقامة', 'اقامة', 'غرفة', 'otel', 'konaklama', 'hôtel', 'unterkunft', 'hoteli', 'هتل', 'होटल', 'ホテル', '酒店', '호텔', 'khách sạn'],
      a: { en: "From iconic city hotels to private island retreats: pick Hotels in the booking panel, enter your destination and dates, and we will surface premium stays.",
           ar: "من فنادق المدن الشهيرة لحد المنتجعات على الجزر الخاصة: اختاري «الفنادق» في نموذج الحجز، واكتبي وجهتك وتواريخك، وهنظهرلك أماكن إقامة مميزة." },
      act: '#discover' },
    { id: 'cruises', kw: ['cruise', 'ship', 'sail', 'كروز', 'رحلة بحرية', 'رحلات بحرية', 'باخرة', 'سفينة', 'gemi', 'kruvaziyer', 'crucero', 'kreuzfahrt', 'croisière', 'crociera', 'kapal pesiar', 'کروز', 'ক্রুজ', 'کروزها', '크루즈', 'du thuyền'],
      a: { en: "Our curated cruises sail across extraordinary destinations. Choose Cruises in the booking panel and tell us where the sea should take you.",
           ar: "رحلاتنا البحرية المختارة بتبحر لوجهات استثنائية. اختاري «الرحلات البحرية» في نموذج الحجز وقوليلنا البحر يوديكي فين." },
      act: '#discover' },
    { id: 'experiences', kw: ['experience', 'tour', 'activity', 'adventure', 'gastronomy', 'تجربة', 'تجارب', 'جولة', 'مغامرة', 'أنشطة', 'انشطة', 'deneyim', 'tur', 'aktivite', 'experiencia', 'aktivität', 'expérience', 'esperienza', 'pengalaman', 'تجربه', 'অভিজ্ঞতা', '체험', 'trải nghiệm', 'ervaring', 'atrakcj'],
      a: { en: "Private tours, culture, adventure and gastronomy: the Experiences tab in the booking panel is your door to unforgettable moments.",
           ar: "جولات خاصة وثقافة ومغامرات وأكل: تبويب «التجارب» في نموذج الحجز هو بابك للحظات مش بتتنسى." },
      act: '#discover' },
    { id: 'transfers', kw: ['transfer', 'airport', 'chauffeur', 'driver', 'taxi', 'car', 'انتقال', 'انتقالات', 'مطار', 'سواق', 'سائق', 'توصيل', 'ترانسفر', 'havalimanı', 'şoför', 'traslado', 'flughafen', 'transfert', 'bandara', 'ترانسفر', 'ট্রান্সফার', '공항', 'sân bay'],
      a: { en: "Seamless airport transfers and chauffeur services: pick Transfers in the booking panel and travel door to door in comfort.",
           ar: "انتقالات مطار سلسة وخدمات سائق خاص: اختاري «الانتقالات» في نموذج الحجز ومسافري من الباب للباب براحة." },
      act: '#discover' },
    { id: 'pi', kw: ['pi ', ' pi', 'pi?', 'pi.', 'payment', 'pay', 'wallet', 'web3', 'crypto', 'باي', ' Pi', 'pi شبكة', 'محفظة', 'دفع', 'مدفوعات', 'عملة', 'ödeme', 'cüzdan', 'pago', 'zahlung', 'paiement', 'pagamento', 'pembayaran', 'ادائیگی', 'পেমেন্ট', 'پرداخت', '결제', 'thanh toán', 'betaling', 'płatnoś', 'płatności'],
      a: { en: "SARA VIA is built for Web3 travel: you connect your Pi wallet and pay with Pi in a secure flow. The app currently runs on Pi Testnet, so no real funds move while we perfect the experience.",
           ar: "SARA VIA معمولة لسفر Web3: بتوصلي محفظة Pi وتدفعي بـ Pi في عملية آمنة. التطبيق حالياً شغال على شبكة Pi التجريبية (Testnet)، فمفيش فلوس حقيقية بتتحرك لحد ما نكمّل التجربة." },
      act: '#web3' },
    { id: 'testnet', kw: ['testnet', 'test', 'demo', 'تجريبي', 'تجربة تشغيل', 'اختبار', 'testnet'],
      a: { en: "Yes, we are on Pi Testnet. Everything works end to end, but payments are test payments. Mainnet readiness is part of our roadmap.",
           ar: "أيوه، إحنا على شبكة Pi التجريبية. كل حاجة شغالة من الأول للآخر، بس المدفوعات تجريبية. الجاهزية للشبكة الرئيسية جزء من خطتنا." } },
    { id: 'partner', kw: ['partner', 'provider', 'business', 'apply', 'join', 'airline', 'operator', 'شراكة', 'شريك', 'شركاء', 'مقدم خدمة', 'مزود', 'تقديم', 'طلب شراكة', 'انضمام', 'iş ortağı', 'başvuru', 'socio', 'partner worden', 'mitra', 'شریک', 'পার্টনার', '파트너', 'đối tác'],
      a: { en: "Airlines, hotels, cruise operators, tour professionals and logistics providers can apply in the Partner section below. Every application is reviewed before integration, and we never ask for API keys, passwords, wallet seeds or webhook secrets in that form.",
           ar: "شركات الطيران والفنادق ومشغلي الكروز والمحترفين في الجولات ومقدمي اللوجستيات يقدروا يقدموا طلب من قسم الشراكة تحت. كل طلب بيتراجع قبل التفعيل، واحنا أبداً مش بنطلب مفاتيح API أو كلمات سر أو سييد المحفظة أو أسرار الويب هوك في النموذج ده." },
      act: '#providers' },
    { id: 'security', kw: ['safe', 'secure', 'scam', 'trust', 'seed', 'password', 'phish', 'أمان', 'آمن', 'نصب', 'احتيال', 'كلمة سر', 'باسورد', 'سييد', 'güvenli', 'seguro', 'sicher', 'aman', 'امن', 'নিরাপদ', 'امان', '안전', 'an toàn'],
      a: { en: "Your safety first: SARA VIA never asks for wallet seeds, passwords or API keys in any form. Payments happen only through the official Pi SDK flow. If anyone asks for your seed phrase elsewhere, it is not us.",
           ar: "أمانك أولاً: SARA VIA أبداً مش بتطلب سييد المحفظة أو كلمات السر أو مفاتيح API في أي نموذج. المدفوعات بتحصل بس من خلال مسار Pi SDK الرسمي. لو حد طلب منك السييد في أي مكان تاني، يبقى مش إحنا." } },
    { id: 'languages', kw: ['language', 'translate', 'arabic', 'english', 'لغة', 'لغات', 'عربي', 'انجليزي', 'ترجمة', 'dil', 'idioma', 'sprache', 'langue', 'bahasa', 'زبان', 'ভাষা', '언어', 'ngôn ngữ', 'taal', 'język'],
      a: { en: "SARA VIA speaks 20 languages. Use the language selector in the header (or the language button in the mobile menu) to switch instantly.",
           ar: "SARA VIA بتتكلم 20 لغة. استخدمي اختيار اللغة في الهيدر (أو زرار اللغة في قائمة الموبايل) عشان تبدلي فوراً." } },
    { id: 'contact', kw: ['contact', 'email', 'support', 'help', 'human', 'agent', 'تواصل', 'اتصال', 'دعم', 'مساعدة', 'ايميل', 'إيميل', 'بريد', 'iletişim', 'destek', 'kontakt', 'kontaktieren', 'contacto', 'contatto', 'kontak', 'رابطہ', 'যোগাযোগ', 'تماس', '문의', 'liên hệ'],
      a: { en: "You will find our support section just above the footer, with answers to common questions and how to reach the team. Let me scroll you there.",
           ar: "هتلاقي قسم الدعم فوق الفوتر مباشرة، فيه إجابات للأسئلة الشائعة وطريقة التواصل مع الفريق. خليني أوديكي هناك." },
      act: '#support' },
    { id: 'thanks', kw: ['thank', 'thanks', 'shukran', 'شكرا', 'شكراً', 'متشكرة', 'تسلم', 'teşekkür', 'sağ ol', 'gracias', 'danke', 'merci', 'grazie', 'terima kasih', 'شکریہ', 'ধন্যবাদ', 'متشکرم', '감사', 'cảm ơn', 'dank', 'dzięk'],
      a: { en: "Always a pleasure. Safe travels, and I am here whenever you need me.",
           ar: "دايماً تحت أمرك. سفرة سعيدة، وأنا موجودة وقت ما تحتاجيني." } }
  ];

  const FALLBACK = {
    en: "I want to make sure I answer well. Try asking about flights, hotels, cruises, experiences, transfers, Pi payments or becoming a partner, or tap a suggestion below.",
    ar: "عايزة أتأكد إني بجاوب صح. جربي تسألي عن الرحلات أو الفنادق أو الكروز أو التجارب أو الانتقالات أو مدفوعات Pi أو الشراكة، أو دوسي على اقتراح من تحت."
  };

  const CHIPS = ['Flights', 'Hotels', 'Cruises', 'Pay with Pi', 'Become a Partner'];

  const lang = () => (document.documentElement.lang || 'en').split('-')[0];
  const ui = () => UI[lang()] || UI.en;
  const dict = () => (window.SARAVIA_LANG && window.SARAVIA_LANG[lang()]) || {};
  const t = (key) => dict()[key] || key;

  function match(text) {
    const q = ' ' + text.toLowerCase().trim() + ' ';
    let best = null, bestScore = 0;
    for (const item of KB) {
      let score = 0;
      for (const k of item.kw) if (q.includes(k.toLowerCase())) score += k.length > 3 ? 2 : 1;
      if (score > bestScore) { bestScore = score; best = item; }
    }
    return best;
  }

  let root, panel, log, input;

  function bubble(text, who) {
    const d = document.createElement('div');
    d.className = 'svc-msg svc-' + who;
    d.textContent = text;
    log.appendChild(d);
    log.scrollTop = log.scrollHeight;
  }

  function answer(text) {
    const m = match(text);
    const l = lang();
    if (!m) { bubble(FALLBACK[l] || FALLBACK.en, 'bot'); return; }
    bubble((m.a[l] || m.a.en), 'bot');
    if (m.act) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'svc-goto';
      b.textContent = '→';
      b.setAttribute('aria-label', m.act);
      b.addEventListener('click', () => {
        const el = document.querySelector(m.act);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      });
      const wrap = document.createElement('div');
      wrap.className = 'svc-msg svc-bot svc-goto-wrap';
      wrap.appendChild(b);
      log.appendChild(wrap);
      log.scrollTop = log.scrollHeight;
    }
  }

  function greet() {
    const l = lang();
    const g = KB[0];
    bubble(g.a[l] || g.a.en, 'bot');
  }


  function planSummary() {
    const p = PLAN[lang()] || PLAN.en;
    const val = (id) => { const e = document.querySelector(id); return e && e.value ? e.value.trim() : ''; };
    const from = val('#departure'), to = val('#destination'), date = val('#travelDate'), guests = val('#guests');
    if (!from && !to && !date) { bubble(p.none, 'bot'); return; }
    const lines = ['✈ ' + p.route + ': ' + (from || '?') + ' → ' + (to || '?'), '📅 ' + p.when + ': ' + (date || '?'), '👥 ' + p.who + ': ' + (guests || '1')];
    bubble(lines.join(String.fromCharCode(10)), 'bot');
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'svc-goto';
    b.textContent = p.book + ' →';
    b.addEventListener('click', () => {
      const el = document.querySelector('#travelSearchForm');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    });
    const wrap = document.createElement('div');
    wrap.className = 'svc-msg svc-bot svc-goto-wrap';
    wrap.appendChild(b);
    log.appendChild(wrap);
    log.scrollTop = log.scrollHeight;
  }

  function renderChrome() {
    const u = ui();
    panel.querySelector('.svc-title').textContent = u.title;
    panel.querySelector('.svc-sub').textContent = u.sub;
    input.placeholder = u.ph;
    panel.querySelector('.svc-send').textContent = u.send;
    const chips = panel.querySelector('.svc-chips');
    chips.innerHTML = '';
    CHIPS.forEach((c) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = t(c);
      b.addEventListener('click', () => { bubble(b.textContent, 'user'); answer(c); });
      chips.appendChild(b);
    });
    const planBtn = panel.querySelector('.svc-plan');
    if (planBtn) planBtn.textContent = (PLAN[lang()] || PLAN.en).plan;
  }

  function build() {
    if (document.getElementById('svConcierge')) return;
    root = document.createElement('div');
    root.id = 'svConcierge';
    root.innerHTML =
      '<button type="button" class="svc-fab" aria-expanded="false">✦</button>' +
      '<div class="svc-panel" hidden>' +
        '<div class="svc-head"><div><div class="svc-title"></div><div class="svc-sub"></div></div>' +
        '<button type="button" class="svc-close" aria-label="close">×</button></div>' +
        '<div class="svc-log"></div>' +
        '<div class="svc-chips"></div>' +
        '<button type="button" class="svc-plan"></button>' +
        '<form class="svc-form"><input type="text" class="svc-input" autocomplete="off"><button type="submit" class="svc-send"></button></form>' +
      '</div>';
    document.body.appendChild(root);
    const u = ui();
    const fab = root.querySelector('.svc-fab');
    fab.setAttribute('aria-label', u.open);
    panel = root.querySelector('.svc-panel');
    log = panel.querySelector('.svc-log');
    input = panel.querySelector('.svc-input');
    root.querySelector('.svc-close').setAttribute('aria-label', u.close);
    let opened = false;
    fab.addEventListener('click', () => {
      const show = panel.hidden;
      panel.hidden = !show;
      fab.setAttribute('aria-expanded', String(show));
      if (show && !opened) { opened = true; renderChrome(); greet(); }
      if (show) { const pb = panel.querySelector('.svc-plan'); if (pb && !pb.dataset.wired) { pb.dataset.wired = '1'; pb.addEventListener('click', planSummary); } }
      if (show) input.focus();
    });
    root.querySelector('.svc-close').addEventListener('click', () => { panel.hidden = true; fab.setAttribute('aria-expanded', 'false'); });
    panel.querySelector('.svc-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const v = input.value.trim();
      if (!v) return;
      bubble(v, 'user');
      input.value = '';
      setTimeout(() => answer(v), 250);
    });
    new MutationObserver(() => { if (!panel.hidden) renderChrome(); })
      .observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build);
  else build();
})();
