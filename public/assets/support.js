/* SARA VIA Support hub - FAQ + help section injected before the footer. No backend. */
(() => {
  'use strict';

  const UI = {
    en: { kick: 'SUPPORT', title: 'How can we help?', sub: 'Answers, guidance and a direct line to the team.', ask: 'Ask the concierge', trust: 'SARA VIA never asks for wallet seeds, passwords or API keys. Payments run only through the official Pi SDK.' },
    ar: { kick: 'الدعم', title: 'إزاي نقدر نساعدك؟', sub: 'إجابات وإرشادات وخط مباشر مع الفريق.', ask: 'اسألي الكونسيرج', trust: 'SARA VIA أبداً مش بتطلب سييد المحفظة أو كلمات السر أو مفاتيح API. المدفوعات بتتم بس من خلال Pi SDK الرسمي.' },
    tr: { kick: 'DESTEK', title: 'Size nasıl yardımcı olabiliriz?', sub: 'Yanıtlar, rehberlik ve ekibe doğrudan hat.', ask: "Concierge'e sorun", trust: 'SARA VIA asla cüzdan seed\'i, şifre veya API anahtarı istemez. Ödemeler yalnızca resmi Pi SDK üzerinden yapılır.' },
    es: { kick: 'SOPORTE', title: '¿Cómo podemos ayudarte?', sub: 'Respuestas, orientación y línea directa con el equipo.', ask: 'Preguntar al concierge', trust: 'SARA VIA nunca pide seeds de billetera, contraseñas ni claves API. Los pagos solo se hacen por el Pi SDK oficial.' },
    de: { kick: 'SUPPORT', title: 'Wie können wir helfen?', sub: 'Antworten, Hilfestellung und ein direkter Draht zum Team.', ask: 'Concierge fragen', trust: 'SARA VIA fragt niemals nach Wallet-Seeds, Passwörtern oder API-Schlüsseln. Zahlungen laufen nur über das offizielle Pi SDK.' },
    hi: { kick: 'सहायता', title: 'हम कैसे मदद कर सकते हैं?', sub: 'जवाब, मार्गदर्शन और टीम से सीधा संपर्क।', ask: 'कंसीयज से पूछें', trust: 'SARA VIA कभी भी वॉलेट सीड, पासवर्ड या API कुंजी नहीं मांगता। भुगतान केवल आधिकारिक Pi SDK से होता है।' },
    zh: { title: '我们能帮什么？', kick: '支持', sub: '解答、指引以及直达团队的渠道。', ask: '咨询礼宾', trust: 'SARA VIA 绝不索取钱包助记词、密码或 API 密钥。支付仅通过官方 Pi SDK 进行。' },
    ja: { kick: 'サポート', title: 'どのようなご用件ですか？', sub: '回答とガイド、チームへの直接窓口。', ask: 'コンシェルジュに聞く', trust: 'SARA VIA がウォレットのシード、パスワード、APIキーを求めることはありません。決済は公式Pi SDKのみです。' },
    fr: { kick: 'ASSISTANCE', title: 'Comment pouvons-nous aider ?', sub: 'Réponses, conseils et ligne directe avec l\'équipe.', ask: 'Demander au concierge', trust: 'SARA VIA ne demande jamais de seeds, mots de passe ou clés API. Les paiements passent uniquement par le Pi SDK officiel.' },
    pt: { kick: 'SUPORTE', title: 'Como podemos ajudar?', sub: 'Respostas, orientação e linha direta com a equipe.', ask: 'Perguntar ao concierge', trust: 'A SARA VIA nunca pede seeds de carteira, senhas ou chaves de API. Os pagamentos acontecem apenas pelo Pi SDK oficial.' },
    ru: { kick: 'ПОДДЕРЖКА', title: 'Чем мы можем помочь?', sub: 'Ответы, подсказки и прямая связь с командой.', ask: 'Спросить консьержа', trust: 'SARA VIA никогда не запрашивает сид-фразы, пароли или API-ключи. Платежи проходят только через официальный Pi SDK.' },
    it: { kick: 'ASSISTENZA', title: 'Come possiamo aiutarti?', sub: 'Risposte, guida e una linea diretta con il team.', ask: 'Chiedi al concierge', trust: 'SARA VIA non chiede mai seed del wallet, password o chiavi API. I pagamenti avvengono solo tramite il Pi SDK ufficiale.' },
    id: { kick: 'DUKUNGAN', title: 'Apa yang bisa kami bantu?', sub: 'Jawaban, panduan, dan jalur langsung ke tim.', ask: 'Tanya konsierge', trust: 'SARA VIA tidak pernah meminta seed dompet, kata sandi, atau kunci API. Pembayaran hanya melalui Pi SDK resmi.' },
    ur: { kick: 'معاونت', title: 'ہم کیسے مدد کر سکتے ہیں؟', sub: 'جوابات، رہنمائی اور ٹیم سے براہِ راست رابطہ۔', ask: 'کونسیئرج سے پوچھیں', trust: 'SARA VIA کبھی بھی والٹ سیڈ، پاس ورڈ یا API کلیدیں نہیں مانگتا۔ ادائیگیاں صرف سرکاری Pi SDK کے ذریعے ہوتی ہیں۔' },
    bn: { kick: 'সহায়তা', title: 'আমরা কীভাবে সাহায্য করতে পারি?', sub: 'উত্তর, নির্দেশনা এবং দলের সাথে সরাসরি যোগাযোগ।', ask: 'কনসিয়ার্জকে জিজ্ঞাসা করুন', trust: 'SARA VIA কখনও ওয়ালেট সিড, পাসওয়ার্ড বা API কী চায় না। পেমেন্ট শুধুমাত্র অফিসিয়াল Pi SDK-এর মাধ্যমে হয়।' },
    fa: { kick: 'پشتیبانی', title: 'چطور می‌توانیم کمک کنیم؟', sub: 'پاسخ‌ها، راهنمایی و ارتباط مستقیم با تیم.', ask: 'از کنسیرژ بپرسید', trust: 'SARA VIA هرگز سید کیف پول، رمز عبور یا کلید API نمی‌خواهد. پرداخت‌ها فقط از طریق Pi SDK رسمی انجام می‌شود.' },
    ko: { kick: '지원', title: '무엇을 도와드릴까요?', sub: '답변, 안내, 그리고 팀과의 직접 연결.', ask: '컨시어지에게 문의', trust: 'SARA VIA는 지갑 시드, 비밀번호, API 키를 절대 요구하지 않습니다. 결제는 공식 Pi SDK를 통해서만 진행됩니다.' },
    vi: { kick: 'HỖ TRỢ', title: 'Chúng tôi có thể giúp gì?', sub: 'Câu trả lời, hướng dẫn và kênh liên hệ trực tiếp với đội ngũ.', ask: 'Hỏi concierge', trust: 'SARA VIA không bao giờ yêu cầu seed ví, mật khẩu hay khóa API. Thanh toán chỉ qua Pi SDK chính thức.' },
    nl: { kick: 'SUPPORT', title: 'Hoe kunnen we helpen?', sub: 'Antwoorden, begeleiding en een directe lijn met het team.', ask: 'Vraag het de concierge', trust: 'SARA VIA vraagt nooit om wallet-seeds, wachtwoorden of API-sleutels. Betalingen verlopen alleen via de officiële Pi SDK.' },
    pl: { kick: 'POMOC', title: 'Jak możemy pomóc?', sub: 'Odpowiedzi, wskazówki i bezpośredni kontakt z zespołem.', ask: 'Zapytaj konsjerża', trust: 'SARA VIA nigdy nie prosi o frazy seed, hasła ani klucze API. Płatności odbywają się wyłącznie przez oficjalny Pi SDK.' }
  };

  const FAQ = [
    { q: { en: 'Is SARA VIA live?', ar: 'هل SARA VIA شغالة فعلاً؟' },
      a: { en: 'The platform runs on Pi Testnet today: the full journey works end to end with test payments, and Mainnet readiness is on our roadmap.',
           ar: 'المنصة شغالة على شبكة Pi التجريبية دلوقتي: كل الرحلة بتشتغل من الأول للآخر بمدفوعات تجريبية، والجاهزية للشبكة الرئيسية في خطتنا.' } },
    { q: { en: 'Do I need Pi to browse?', ar: 'محتاجة Pi عشان أتصفح؟' },
      a: { en: 'No. Browsing, searching and planning are open to everyone. Pi is only needed for payments and partner applications.',
           ar: 'لأ. التصفح والبحث والتخطيط متاحين للجميع. Pi مطلوب بس للمدفوعات وطلبات الشراكة.' } },
    { q: { en: 'Is my wallet safe here?', ar: 'محفظتي في أمان هنا؟' },
      a: { en: 'Yes. We never ask for seed phrases, passwords or API keys, in any form, ever. Payments happen only inside the official Pi SDK window.',
           ar: 'أيوه. إحنا أبداً مش بنطلب السييد أو كلمات السر أو مفاتيح API، في أي نموذج، أبداً. المدفوعات بتحصل بس جوه نافذة Pi SDK الرسمية.' } },
    { q: { en: 'How do I become a partner?', ar: 'أبقى شريكة إزاي؟' },
      a: { en: 'Apply in the Partner section: tell us about your service, and our team reviews every application before integration is enabled.',
           ar: 'قدمي من قسم الشراكة: حكيلنا عن خدمتك، وفريقنا بيراجع كل طلب قبل ما التكامل يتفعل.' } },
    { q: { en: 'Which languages does SARA VIA speak?', ar: 'SARA VIA بتتكلم كام لغة؟' },
      a: { en: 'Twenty. Use the language selector in the header, or the language button in the mobile menu, and the whole site follows.',
           ar: 'عشرين لغة. استخدمي اختيار اللغة في الهيدر، أو زرار اللغة في قائمة الموبايل، والموقع كله بيتحول.' } }
  ];

  const lang = () => (document.documentElement.lang || 'en').split('-')[0];
  const ui = () => UI[lang()] || UI.en;
  const L = (pair) => pair[lang()] || pair.en;

  let section;

  function render() {
    const u = ui();
    section.innerHTML =
      '<div class="section-container">' +
        '<div class="section-heading-centered">' +
          '<span class="section-kicker">' + u.kick + '</span>' +
          '<h2>' + u.title + '</h2>' +
          '<p>' + u.sub + '</p>' +
        '</div>' +
        '<div class="svs-faq"></div>' +
        '<div class="svs-trust">' + u.trust + '</div>' +
        '<div class="svs-cta"><button type="button" class="svs-ask">✦ ' + u.ask + '</button></div>' +
      '</div>';
    const faq = section.querySelector('.svs-faq');
    FAQ.forEach((f) => {
      const d = document.createElement('details');
      const s = document.createElement('summary');
      s.textContent = L(f.q);
      const p = document.createElement('p');
      p.textContent = L(f.a);
      d.appendChild(s); d.appendChild(p);
      faq.appendChild(d);
    });
    section.querySelector('.svs-ask').addEventListener('click', () => {
      const fab = document.querySelector('#svConcierge .svc-fab');
      if (fab) fab.click(); else window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  function build() {
    if (document.getElementById('support')) return;
    section = document.createElement('section');
    section.id = 'support';
    section.className = 'sv-support';
    const footer = document.querySelector('footer.site-footer, footer');
    if (footer) footer.parentNode.insertBefore(section, footer);
    else document.body.appendChild(section);
    render();
    document.querySelectorAll('a[href="#discover"]').forEach((a) => {
      if ((a.textContent || '').trim().length < 20 && /contact|اتصال|تواصل/i.test(a.textContent)) a.setAttribute('href', '#support');
    });
    new MutationObserver(render).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build);
  else build();
})();
