/* SARA VIA Partner onboarding - enriches the existing provider section with
   steps, benefits, requirements and FAQ. The application form itself is unchanged. */
(() => {
  'use strict';

  const UI = {
    en: { steps: 'HOW IT WORKS', s1t: 'Apply', s1d: 'Tell us about your service in the form below.', s2t: 'Review', s2d: 'Our team reviews every application by hand.', s3t: 'Integrate', s3d: 'Approved partners receive secure integration instructions.', ben: 'WHY PARTNER WITH US', b1t: 'Global reach', b1d: 'Your service in front of travelers in 20 languages.', b2t: 'Web3 payments', b2d: 'Get paid in Pi through a secure, modern flow.', b3t: 'Zero listing fees', b3d: 'Applying is free while we grow the network.', b4t: 'Human review', b4d: 'A real person reads every application.', req: 'WHAT YOU NEED', r1: 'A registered business or professional practice', r2: 'A way for travelers to reach you (email or website)', r3: 'A Pi wallet for payouts after approval', faq: 'PARTNER QUESTIONS' },
    ar: { steps: 'إزاي بتتم', s1t: 'قدمي', s1d: 'حكيلنا عن خدمتك في النموذج تحت.', s2t: 'مراجعة', s2d: 'فريقنا بيراجع كل طلب بإيده.', s3t: 'تكامل', s3d: 'الشركاء المعتمدين بيوصلهم تعليمات تكامل آمنة.', ben: 'ليه تشاركي معانا', b1t: 'انتشار عالمي', b1d: 'خدمتك قدام مسافرين بـ 20 لغة.', b2t: 'مدفوعات Web3', b2d: 'استلمي فلوسك بـ Pi في مسار آمن وحديث.', b3t: 'مفيش رسوم اشتراك', b3d: 'التقديم مجاني طول ما بنكبّر الشبكة.', b4t: 'مراجعة بشرية', b4d: 'شخص حقيقي بيقرا كل طلب.', req: 'إيه اللي محتاجاه', r1: 'نشاط تجاري مسجل أو ممارسة مهنية', r2: 'طريقة يوصلك بيها المسافرين (إيميل أو موقع)', r3: 'محفظة Pi لاستلام المدفوعات بعد الموافقة', faq: 'أسئلة الشركاء' }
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
  const ui = () => UI[lang()] || UI.en;
  const L = (p) => p[lang()] || p.en;

  let wrap;

  function render() {
    const u = ui();
    const step = (n, t2, d) => '<div class="svp-step"><span class="svp-num">0' + n + '</span><h4>' + t2 + '</h4><p>' + d + '</p></div>';
    const ben = (t2, d) => '<div class="svp-ben"><h4>' + t2 + '</h4><p>' + d + '</p></div>';
    wrap.innerHTML =
      '<div class="svp-block"><div class="section-kicker">' + u.steps + '</div><div class="svp-steps">' +
        step(1, u.s1t, u.s1d) + step(2, u.s2t, u.s2d) + step(3, u.s3t, u.s3d) + '</div></div>' +
      '<div class="svp-block"><div class="section-kicker">' + u.ben + '</div><div class="svp-bens">' +
        ben(u.b1t, u.b1d) + ben(u.b2t, u.b2d) + ben(u.b3t, u.b3d) + ben(u.b4t, u.b4d) + '</div></div>' +
      '<div class="svp-block"><div class="section-kicker">' + u.req + '</div><ul class="svp-req">' +
        '<li>' + u.r1 + '</li><li>' + u.r2 + '</li><li>' + u.r3 + '</li></ul></div>' +
      '<div class="svp-block"><div class="section-kicker">' + u.faq + '</div><div class="svp-faq"></div></div>';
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

  function build() {
    const sec = document.getElementById('providers');
    if (!sec || document.getElementById('svPartner')) return;
    const form = sec.querySelector('#providerApplicationForm');
    wrap = document.createElement('div');
    wrap.id = 'svPartner';
    if (form) form.parentNode.insertBefore(wrap, form);
    else sec.appendChild(wrap);
    render();
    new MutationObserver(render).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build);
  else build();
})();
