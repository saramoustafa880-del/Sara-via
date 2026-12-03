/* SARA VIA community reviews. Real Pi users only, owner approves every review. No seeded content. */
(function () {
  'use strict';
  if (document.getElementById('communityReviews')) return;

  const T = {
    en: {
      title: 'Traveler reviews',
      sub: 'Written by real Pi users. Every review is checked by the owner before it appears.',
      empty: 'No reviews yet. Be the first to write one.',
      closed: 'Reviews are not open yet.',
      rating: 'Your rating', ph: 'Share your experience (10 to 500 characters, no links)',
      post: 'Post review', signin: 'Sign in with Pi to post',
      needPi: 'To post, open SARA VIA in Pi Browser and sign in with Pi.',
      pick: 'Please choose a star rating.', short: 'Please write at least 10 characters.',
      sending: 'Sending...', fail: 'Your review could not be sent. Please try again later.',
      owner: 'Owner moderation', none: 'Nothing waiting for approval.', notOwner: 'Only the owner can moderate.',
      approve: 'Approve', reject: 'Reject', by: 'by', stars: 'stars', note: 'Sign in with Pi is required. Your Pi username and user ID are stored with your review (see the privacy page).'
    },
    ar: {
      title: 'آراء المسافرين',
      sub: 'مكتوبة من مستخدمي Pi الحقيقيين. كل رأي بيراجعه صاحب الموقع قبل ما يظهر.',
      empty: 'لسه مفيش آراء. كوني أول واحدة تكتب.',
      closed: 'الآراء لسه مش مفتوحة.',
      rating: 'تقييمك', ph: 'احكي تجربتك (من 10 إلى 500 حرف، من غير روابط)',
      post: 'انشر الرأي', signin: 'سجّلي دخول بـ Pi للنشر',
      needPi: 'للنشر افتحي SARA VIA في Pi Browser وسجّلي دخول بـ Pi.',
      pick: 'من فضلك اختاري تقييم بالنجوم.', short: 'من فضلك اكتبي 10 حروف على الأقل.',
      sending: 'جاري الإرسال...', fail: 'تعذّر إرسال رأيك. حاولي مرة أخرى بعد قليل.',
      owner: 'مراجعة المالكة', none: 'مفيش حاجة مستنية الموافقة.', notOwner: 'المراجعة للمالكة فقط.',
      approve: 'قبول', reject: 'رفض', by: 'من', stars: 'نجوم', note: 'تسجيل الدخول بـ Pi مطلوب. اسم مستخدم Pi ومعرّفك بيتخزنوا مع رأيك (شوفي صفحة الخصوصية).'
    }
  };
  const lang = () => ((document.documentElement.lang || 'en').split('-')[0] === 'ar' ? 'ar' : 'en');
  const t = () => T[lang()];

  const el = (tag, cls, text) => { const d = document.createElement(tag); if (cls) d.className = cls; if (text != null) d.textContent = text; return d; };

  const style = document.createElement('style');
  style.textContent = [
    '.cr-section{max-width:880px;margin:0 auto;padding:56px 22px;color:#e6edf5}',
    '.cr-section h2{font-family:"Playfair Display",Georgia,serif;font-weight:500;font-size:32px;margin:0 0 8px;color:#fff;text-align:center}',
    '.cr-sub{text-align:center;color:#9fb0c3;margin:0 0 24px;font-size:15px}',
    '.cr-list{display:grid;gap:12px;margin-bottom:26px}',
    '.cr-card{border:1px solid rgba(217,189,104,.28);border-radius:16px;padding:14px 16px;background:rgba(255,255,255,.03)}',
    '.cr-top{display:flex;justify-content:space-between;gap:10px;align-items:baseline}',
    '.cr-stars{color:#d9bd68;letter-spacing:2px}',
    '.cr-meta{color:#8da0b4;font-size:12px;margin-top:2px}',
    '.cr-text{margin:8px 0 0;white-space:pre-wrap;word-break:break-word}',
    '.cr-empty{text-align:center;color:#9fb0c3;padding:14px}',
    '.cr-form{border:1px solid rgba(217,189,104,.28);border-radius:18px;padding:16px;background:rgba(5,15,28,.6)}',
    '.cr-rate{display:flex;gap:6px;align-items:center;margin-bottom:10px;flex-wrap:wrap}',
    '.cr-rate button{background:none;border:0;font-size:28px;line-height:1;cursor:pointer;color:#4b5b6e;padding:2px}',
    '.cr-rate button.on{color:#d9bd68}',
    '.cr-form textarea{width:100%;min-height:96px;border-radius:12px;border:1px solid rgba(255,255,255,.18);background:rgba(255,255,255,.04);color:#fff;padding:10px;font:inherit;box-sizing:border-box;resize:vertical}',
    '.cr-row{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-top:10px;flex-wrap:wrap}',
    '.cr-btn{border:0;border-radius:999px;padding:10px 20px;font-weight:700;cursor:pointer;background:#e9d28b;color:#1b1405}',
    '.cr-btn.ghost{background:transparent;color:#d9bd68;border:1px solid rgba(217,189,104,.5)}',
    '.cr-btn:disabled{opacity:.5;cursor:default}',
    '.cr-msg{min-height:20px;font-size:14px;color:#d9bd68;margin-top:8px}',
    '.cr-note{font-size:12px;color:#8da0b4;margin-top:8px}',
    '.cr-owner{margin-top:18px;text-align:center}',
    '.cr-mod{margin-top:12px;display:grid;gap:10px;text-align:start}'
  ].join('');
  document.head.appendChild(style);

  const root = el('section', 'cr-section');
  root.id = 'communityReviews';
  root.setAttribute('aria-labelledby', 'crTitle');
  const h = el('h2'); h.id = 'crTitle';
  const sub = el('p', 'cr-sub');
  const list = el('div', 'cr-list');
  const form = el('form', 'cr-form');
  form.noValidate = true;
  const rateLabel = el('div', 'cr-rate');
  const rateText = el('span');
  const starBtns = [];
  let rating = 0;
  rateLabel.appendChild(rateText);
  for (let i = 1; i <= 5; i++) {
    const b = el('button', null, '\u2605'); b.type = 'button'; b.dataset.v = String(i);
    b.addEventListener('click', () => { rating = i; paint(); });
    starBtns.push(b); rateLabel.appendChild(b);
  }
  function paint() { starBtns.forEach((b, i) => { b.classList.toggle('on', i < rating); b.setAttribute('aria-label', (i + 1) + ' ' + t().stars); b.setAttribute('aria-pressed', i < rating ? 'true' : 'false'); }); }
  const ta = el('textarea'); ta.maxLength = 500; ta.rows = 4;
  const row = el('div', 'cr-row');
  const counter = el('span', 'cr-note', '0 / 500');
  const send = el('button', 'cr-btn'); send.type = 'submit';
  row.appendChild(counter); row.appendChild(send);
  const msg = el('div', 'cr-msg'); msg.setAttribute('role', 'status'); msg.setAttribute('aria-live', 'polite');
  const note = el('div', 'cr-note');
  form.appendChild(rateLabel); form.appendChild(ta); form.appendChild(row); form.appendChild(msg); form.appendChild(note);
  const ownerWrap = el('div', 'cr-owner');
  const ownerBtn = el('button', 'cr-btn ghost'); ownerBtn.type = 'button';
  const mod = el('div', 'cr-mod');
  ownerWrap.appendChild(ownerBtn); ownerWrap.appendChild(mod);
  root.appendChild(h); root.appendChild(sub); root.appendChild(list); root.appendChild(form); root.appendChild(ownerWrap);

  let configured = true;

  function labels() {
    const u = t();
    h.textContent = u.title; sub.textContent = u.sub; rateText.textContent = u.rating + ':';
    ta.placeholder = u.ph; send.textContent = (window.SaraVia && window.SaraVia.accessToken) ? u.post : u.signin;
    note.textContent = u.note; ownerBtn.textContent = u.owner; paint();
    root.setAttribute('dir', lang() === 'ar' ? 'rtl' : 'ltr');
  }

  function card(r, extra) {
    const c = el('article', 'cr-card');
    const top = el('div', 'cr-top');
    top.appendChild(el('span', 'cr-stars', '\u2605'.repeat(r.rating) + '\u2606'.repeat(5 - r.rating)));
    c.appendChild(top);
    c.appendChild(el('div', 'cr-meta', t().by + ' ' + (r.author || r.pi_username || 'Pi user') + (r.date ? ' \u00b7 ' + r.date : '')));
    c.appendChild(el('p', 'cr-text', r.body));
    if (extra) c.appendChild(extra);
    return c;
  }

  async function load() {
    list.textContent = '';
    try {
      const res = await fetch('/api/reviews', { headers: { Accept: 'application/json' } });
      const data = await res.json();
      configured = !!data.configured;
      if (!configured) { list.appendChild(el('div', 'cr-empty', t().closed)); send.disabled = true; return; }
      send.disabled = false;
      if (!data.reviews || !data.reviews.length) { list.appendChild(el('div', 'cr-empty', t().empty)); return; }
      data.reviews.forEach((r) => list.appendChild(card(r)));
    } catch (e) { list.appendChild(el('div', 'cr-empty', t().closed)); }
  }

  async function ensureSignedIn() {
    if (window.SaraVia && window.SaraVia.accessToken) return true;
    if (typeof window.Pi === 'undefined' || typeof window.connectPi !== 'function') { msg.textContent = t().needPi; return false; }
    msg.textContent = t().sending;
    const r = await window.connectPi();
    if (!r || !r.success) { msg.textContent = t().needPi; return false; }
    labels();
    return !!(window.SaraVia && window.SaraVia.accessToken);
  }

  ta.addEventListener('input', () => { counter.textContent = ta.value.length + ' / 500'; });

  form.addEventListener('submit', async (ev) => {
    ev.preventDefault();
    if (!configured) { msg.textContent = t().closed; return; }
    msg.textContent = '';
    if (!(await ensureSignedIn())) return;
    if (!rating) { msg.textContent = t().pick; return; }
    if (ta.value.trim().length < 10) { msg.textContent = t().short; return; }
    send.disabled = true; msg.textContent = t().sending;
    try {
      const res = await fetch('/api/reviews', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + window.SaraVia.accessToken }, body: JSON.stringify({ rating, body: ta.value }) });
      const data = await res.json().catch(() => ({}));
      msg.textContent = data.success ? data.message : (data.error || t().fail);
      if (data.success) { ta.value = ''; rating = 0; paint(); counter.textContent = '0 / 500'; }
    } catch (e) { msg.textContent = t().fail; }
    send.disabled = !configured;
  });

  ownerBtn.addEventListener('click', async () => {
    mod.textContent = '';
    if (!(await ensureSignedIn())) { mod.appendChild(el('div', 'cr-empty', t().needPi)); return; }
    try {
      const res = await fetch('/api/reviews/pending', { headers: { Authorization: 'Bearer ' + window.SaraVia.accessToken } });
      const data = await res.json().catch(() => ({}));
      if (res.status === 403) { mod.appendChild(el('div', 'cr-empty', t().notOwner)); return; }
      if (!data.success) { mod.appendChild(el('div', 'cr-empty', data.error || t().fail)); return; }
      if (!data.pending.length) { mod.appendChild(el('div', 'cr-empty', t().none)); return; }
      data.pending.forEach((r) => {
        const actions = el('div', 'cr-row');
        ['approve', 'reject'].forEach((a) => {
          const b = el('button', a === 'approve' ? 'cr-btn' : 'cr-btn ghost', t()[a]); b.type = 'button';
          b.addEventListener('click', async () => {
            b.disabled = true;
            const rr = await fetch('/api/reviews/' + encodeURIComponent(r.id) + '/moderate', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + window.SaraVia.accessToken }, body: JSON.stringify({ action: a }) });
            if (rr.ok) { actions.parentNode.remove(); if (a === 'approve') load(); } else b.disabled = false;
          });
          actions.appendChild(b);
        });
        mod.appendChild(card({ rating: r.rating, body: r.body, author: r.pi_username, date: String(r.created_at || '').slice(0, 10) }, actions));
      });
    } catch (e) { mod.appendChild(el('div', 'cr-empty', t().fail)); }
  });

  function mount() {
    const footer = document.querySelector('footer');
    if (footer && footer.parentNode) footer.parentNode.insertBefore(root, footer); else document.body.appendChild(root);
    labels(); load();
  }
  new MutationObserver(labels).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else mount();
})();
