/* SARA VIA Assistant: scripted, on-device Q&A. No AI service, no keys, no backend, no data stored or sent.
   Answers come from the live trip catalog (window.SaraViaTrips) and from strings already used on the site. */
(() => {
  'use strict';
  if (window.__svAssistant) return;
  window.__svAssistant = true;

  const T = {
    en: {
      title: 'SARA VIA Assistant', sub: 'Trips, booking and Pi payments', open: 'Open the assistant', close: 'Close the assistant', ph: 'Ask about trips, booking or Pi...', send: 'Send',
      hi: 'Welcome to SARA VIA. Ask me about trips and prices, how booking works, paying with Pi, or how to reach the team.',
      chips: ['How much is a trip to Paris?', 'How does booking work?', 'How do I pay with Pi?', 'What is SARA VIA?', 'How do I contact you?'],
      greet: 'Hi! I\'m your assistant. Ask me about trips and Pi.', gclose: 'Dismiss', show: 'Show these trips', browse: 'Browse all trips', contactBtn: 'Go to contact', partnerBtn: 'Apply as a partner',
      pi: 'To connect your Pi account or pay, open SARA VIA in Pi Browser. Outside Pi these actions cannot run.\n\nPayments use Test-Pi on the Pi Testnet only. No real Pi or money moves. Prices are demo prices for illustration only and nothing is booked.\n\nWe never ask for wallet seeds, passwords or API keys.',
      book: 'Pick a trip with the search box or the trip cards, choose nights and guests, then tap "Reserve with Pi" and follow the short steps.\n\nPayments use Test-Pi on the Pi Testnet only. No real Pi or money moves. Prices are demo prices for illustration only and nothing is booked.',
      about: (n) => 'SARA VIA is a premium global travel platform connecting flights, hotels, cruises, experiences and Web3. You can browse ' + n + ' sample trips and try a demo reservation with Pi.\n\nThis is a demo: prices are samples and nothing is booked.',
      contact: 'Questions about a trip, a partnership or this demo? Use the contact section of this page. Partners can apply through the partner form.',
      trips: (n, cities) => 'There are ' + n + ' sample trips: stays, flights, cruises, experiences and transfers. Stays include ' + cities + '. Ask me the price of any city, for example Paris.',
      price: 'Prices are demo prices for illustration only and nothing is booked. Tell me a city and I will show its sample price, for example Paris, Dubai or Tokyo.',
      found: (name, price, note) => name + '\n' + price + '  ·  ' + note,
      foundMore: 'Prices are demo prices. Nothing is booked.',
      thanks: 'You are welcome. Anything else about trips, booking or Pi?',
      fallback: 'I am not sure about that one. I can help with trips and prices, how booking works, paying with Pi, what SARA VIA is, and how to contact the team. Try one of these:',
      fchips: ['Trip prices', 'How does booking work?', 'How do I pay with Pi?', 'How do I contact you?']
    },
    ar: {
      title: 'مساعد SARA VIA', sub: 'الرحلات والحجز والدفع بـ Pi', open: 'افتحي المساعد', close: 'إغلاق المساعد', ph: 'اسألي عن الرحلات أو الحجز أو Pi...', send: 'إرسال',
      hi: 'أهلاً بك في SARA VIA. اسأليني عن الرحلات والأسعار، وطريقة الحجز، والدفع بـ Pi، أو التواصل مع الفريق.',
      chips: ['كام سعر رحلة باريس؟', 'ازاي الحجز بيتم؟', 'ازاي أدفع بـ Pi؟', 'إيه هو SARA VIA؟', 'ازاي أتواصل معاكم؟'],
      greet: 'أهلاً! أنا مساعدك. اسأليني عن الرحلات وPi.', gclose: 'إخفاء', show: 'اعرضي الرحلات', browse: 'تصفح كل الرحلات', contactBtn: 'اذهبي إلى التواصل', partnerBtn: 'قدّمي كشريك',
      pi: 'لربط حساب Pi أو الدفع افتحي SARA VIA داخل متصفح Pi. خارج Pi لا تعمل هذه الأزرار.\n\nعربون تجريبي: 0.1 Pi. الدفع غير مفعّل بعد فلا يُخصم أي مبلغ. الأسعار تجريبية للعرض فقط ولا يتم حجز أي شيء.\n\nلا نطلب أبدًا عبارات استرداد المحفظة أو كلمات المرور أو مفاتيح API.',
      book: 'اختاري رحلة من خانة البحث أو من بطاقات الرحلات، حددي عدد الليالي والضيوف، ثم اضغطي "احجز بـ Pi" وتابعي الخطوات القصيرة.\n\nعربون تجريبي: 0.1 Pi. الدفع غير مفعّل بعد فلا يُخصم أي مبلغ. الأسعار تجريبية للعرض فقط ولا يتم حجز أي شيء.',
      about: (n) => 'SARA VIA منصة سفر عالمية فاخرة تجمع الطيران والفنادق والرحلات البحرية والتجارب وWeb3. تقدري تتصفحي ' + n + ' رحلة تجريبية وتجربي حجزًا تجريبيًا بـ Pi.\n\nهذا عرض تجريبي: الأسعار أمثلة ولا يتم حجز أي شيء.',
      contact: 'عندك سؤال عن رحلة أو شراكة أو هذا العرض التجريبي؟ استخدمي قسم التواصل في هذه الصفحة. ويمكن للشركاء التقديم من نموذج الشراكة.',
      trips: (n, cities) => 'يوجد ' + n + ' رحلة تجريبية: إقامات وطيران ورحلات بحرية وتجارب وتنقلات. الإقامات تشمل ' + cities + '. اسأليني عن سعر أي مدينة، مثل باريس.',
      price: 'الأسعار تجريبية للعرض فقط ولا يتم حجز أي شيء. اكتبي اسم مدينة وأعرض لك سعرها التجريبي، مثل باريس أو دبي أو طوكيو.',
      found: (name, price, note) => name + '\n' + price + '  ·  ' + note,
      foundMore: 'الأسعار تجريبية. لا يتم حجز أي شيء.',
      thanks: 'العفو. أي شيء آخر عن الرحلات أو الحجز أو Pi؟',
      fallback: 'مش متأكد من الإجابة دي. أقدر أساعد في الرحلات والأسعار، وطريقة الحجز، والدفع بـ Pi، وتعريف SARA VIA، والتواصل مع الفريق. جربي واحدة من دول:',
      fchips: ['أسعار الرحلات', 'ازاي الحجز بيتم؟', 'ازاي أدفع بـ Pi؟', 'ازاي أتواصل معاكم؟']
    }
  };

  const lang = () => (document.documentElement.lang || 'en').toLowerCase().indexOf('ar') === 0 ? 'ar' : 'en';
  const L = () => T[lang()];
  const norm = (s) => String(s || '').toLowerCase().replace(/[\u064b-\u065f\u0670]/g, '').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').replace(/[؟?!.,،]/g, ' ');
  const has = (q, words) => words.some((w) => (/^[a-z0-9 ]+$/.test(w) ? new RegExp('(^|\\s)' + w + '(\\s|$)').test(q) : q.indexOf(norm(w)) >= 0));

  const AR_CITIES = { 'اسطنبول': 'istanbul', 'استانبول': 'istanbul', 'دبي': 'dubai', 'باريس': 'paris', 'طوكيو': 'tokyo', 'المالديف': 'maldives', 'القاهره': 'cairo' };
  function findDestination(q) {
    const cat = (window.SaraViaTrips && window.SaraViaTrips.catalog) || [];
    for (const k in AR_CITIES) if (q.indexOf(norm(k)) >= 0) return AR_CITIES[k];
    const seen = {};
    for (const it of cat) {
      const names = [it.city, it.country].concat(it.alias || []).filter(Boolean);
      for (const n of names) {
        const nn = norm(n).trim();
        if (nn.length < 3 || seen[nn]) continue;
        seen[nn] = 1;
        if (new RegExp('(^|\\s)' + nn.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(\\s|$)').test(q)) return it.city;
      }
      if (it.ar && q.indexOf(norm(it.ar)) >= 0) return it.city;
    }
    return null;
  }

  function priceAnswer(city) {
    const t = L(), api = window.SaraViaTrips;
    if (!api || typeof api.search !== 'function') return { text: t.price };
    const guests = Math.max(1, Number((document.getElementById('guests') || {}).value) || 2);
    try { api.search('all', city, guests, { noScroll: true }); } catch (_) { return { text: t.price }; }
    const cards = Array.from(document.querySelectorAll('#svTrips .svt-card')).slice(0, 3);
    const lines = cards.map((c) => {
      const h = c.querySelector('h3'), p = c.querySelector('.svt-price');
      if (!h || !p) return null;
      const small = p.querySelector('small');
      const main = (p.childNodes[0] && p.childNodes[0].textContent || '').trim();
      return t.found(h.textContent.trim(), main, small ? small.textContent.trim() : '');
    }).filter(Boolean);
    if (!lines.length) return { text: t.price };
    return { text: lines.join('\n\n') + '\n\n' + t.foundMore, actions: [{ label: t.show, go: '#svTrips' }] };
  }

  function answer(raw) {
    const t = L(), q = ' ' + norm(raw).replace(/\s+/g, ' ').trim() + ' ';
    const qq = q.trim();
    const dest = findDestination(qq);
    const catalog = (window.SaraViaTrips && window.SaraViaTrips.catalog) || [];
    if (has(qq, ['thanks', 'thank you', 'شكرا', 'تسلم', 'متشكر'])) return { text: t.thanks };
    if (has(qq, ['pay', 'payment', 'pi', 'wallet', 'seed', 'pi browser', 'ادفع', 'دفع', 'الدفع', 'محفظه', 'عمله', 'بي اي']) && !has(qq, ['price', 'cost', 'how much', 'سعر', 'كام', 'بكام'])) return { text: t.pi };
    if (dest) return priceAnswer(dest);
    if (has(qq, ['book', 'booking', 'reserve', 'reservation', 'حجز', 'احجز', 'الحجز', 'احجزي', 'بيتم'])) return { text: t.book, actions: [{ label: t.browse, go: '#svTrips' }] };
    if (has(qq, ['contact', 'reach', 'email', 'support', 'team', 'partner', 'اتواصل', 'تواصل', 'التواصل', 'ايميل', 'فريق', 'شريك', 'شراكه', 'دعم'])) return { text: t.contact, actions: [{ label: t.contactBtn, go: '#contact' }, { label: t.partnerBtn, go: '#providers' }] };
    if (has(qq, ['what is', 'who', 'about', 'sara via', 'saravia', 'ايه هو', 'ايش', 'مين', 'تعريف'])) return { text: t.about(catalog.length || 0) };
    if (has(qq, ['price', 'prices', 'cost', 'how much', 'cheap', 'سعر', 'اسعار', 'أسعار', 'كام', 'بكام', 'تكلفه', 'تكلفة'])) return { text: t.price, chips: t.chips.slice(0, 1) };
    if (has(qq, ['trip', 'trips', 'flight', 'flights', 'hotel', 'hotels', 'stay', 'stays', 'cruise', 'cruises', 'experience', 'experiences', 'transfer', 'رحله', 'رحلات', 'طيران', 'فنادق', 'فندق', 'اقامه', 'سفر', 'رحلات بحريه', 'تجارب'])) {
      const cities = Array.from(new Set(catalog.filter((i) => i.type === 'stay').map((i) => i.city))).slice(0, 8).join(', ');
      return { text: t.trips(catalog.length || 0, cities), actions: [{ label: t.browse, go: '#svTrips' }] };
    }
    if (has(qq, ['hi', 'hello', 'hey', 'مرحبا', 'اهلا', 'السلام عليكم', 'هاي'])) return { text: t.hi };
    return { text: t.fallback, chips: t.fchips };
  }

  let root, panel, log, input, openState = false;

  function css() {
    const s = document.createElement('style');
    s.textContent = [
      '#svConcierge{display:none!important}',
      '#svAsst{position:fixed;inset-inline-end:16px;bottom:16px;z-index:90;font-family:system-ui,-apple-system,"Segoe UI",Tahoma,sans-serif}',
      '#svAsst .sva-fab{width:56px;height:56px;border-radius:50%;border:0;cursor:pointer;display:flex;align-items:center;justify-content:center;background:radial-gradient(circle at 32% 28%,#f6e7b0,#d9bd68 62%,#b8963f);box-shadow:0 8px 30px rgba(0,0,0,.45),inset 0 0 0 1px rgba(255,255,255,.35);transition:transform .2s ease}',
      '#svAsst .sva-fab:hover{transform:scale(1.06)}#svAsst .sva-fab:focus-visible,#svAsst button:focus-visible,#svAsst input:focus-visible{outline:2px solid #f6e7b0;outline-offset:2px}',
      '#svAsst .sva-panel{position:absolute;inset-inline-end:0;bottom:70px;width:min(380px,calc(100vw - 24px));height:min(540px,calc(100vh - 110px));display:none;flex-direction:column;border-radius:20px;overflow:hidden;background:linear-gradient(180deg,#0f1d33,#07111f);border:1px solid rgba(214,181,109,.35);box-shadow:0 24px 60px rgba(0,0,0,.55);color:#f4eee2}',
      '#svAsst.open .sva-panel{display:flex}',
      '#svAsst .sva-head{display:flex;align-items:center;gap:10px;padding:14px 16px;border-bottom:1px solid rgba(214,181,109,.22)}',
      '#svAsst .sva-head div{flex:1;min-width:0}#svAsst .sva-head strong{display:block;font:500 18px/1.2 "Playfair Display",Georgia,serif;color:#D6B56D}#svAsst .sva-head small{display:block;font-size:12px;color:#b9c4d2;margin-top:2px}',
      '#svAsst .sva-x{background:none;border:0;color:#f4eee2;font-size:24px;line-height:1;cursor:pointer;padding:4px 8px}',
      '#svAsst .sva-log{flex:1;overflow-y:auto;padding:14px;display:flex;flex-direction:column;gap:10px}',
      '#svAsst .sva-m{max-width:86%;padding:10px 13px;border-radius:16px;font-size:14px;line-height:1.55;white-space:pre-line;overflow-wrap:anywhere}',
      '#svAsst .sva-b{align-self:flex-start;background:#101E33;border:1px solid rgba(214,181,109,.22);border-end-start-radius:4px}',
      '#svAsst .sva-u{align-self:flex-end;background:linear-gradient(135deg,#f0dc9a,#d3b25f);color:#0b1626;font-weight:500;border-end-end-radius:4px}',
      '#svAsst .sva-row{display:flex;flex-wrap:wrap;gap:6px;margin-top:2px}',
      '#svAsst .sva-chip{cursor:pointer;font:500 13px/1.3 inherit;font-family:inherit;color:#D6B56D;background:transparent;border:1px solid rgba(214,181,109,.45);border-radius:999px;padding:7px 12px;text-align:start}',
      '#svAsst .sva-chip:hover{background:rgba(214,181,109,.12)}',
      '#svAsst .sva-form{display:flex;gap:8px;padding:10px;border-top:1px solid rgba(214,181,109,.22)}',
      '#svAsst .sva-form input{flex:1;min-width:0;border-radius:999px;border:1px solid rgba(214,181,109,.3);background:#0b1626;color:#f4eee2;padding:10px 14px;font:inherit;font-size:14px}',
      '#svAsst .sva-form button{border:0;border-radius:999px;padding:0 16px;cursor:pointer;font:600 14px inherit;font-family:inherit;color:#0b1626;background:linear-gradient(135deg,#f0dc9a,#d3b25f)}',
      '#svAsst .sva-fab{position:relative;animation:svaPop .9s cubic-bezier(.34,1.56,.64,1) 1s both}',
      '#svAsst .sva-fab::before{content:"";position:absolute;inset:0;border-radius:50%;border:2px solid rgba(240,220,154,.8);opacity:0;animation:svaRing 3.2s ease-out 2.2s 6}',
      '#svAsst.open .sva-fab::before{animation:none}',
      '#svAsst .sva-dot{position:absolute;top:2px;inset-inline-end:2px;width:12px;height:12px;border-radius:50%;background:#3ecf8e;border:2px solid #07111f}',
      '#svAsst .sva-tip{position:absolute;width:max-content;min-width:190px;box-sizing:border-box;inset-inline-end:0;bottom:70px;max-width:min(250px,calc(100vw - 32px));padding:10px 32px 10px 14px;padding-inline:14px 32px;border-radius:16px;border-end-end-radius:4px;background:linear-gradient(135deg,#f6e7b0,#d9bd68);color:#0b1626;font-size:14px;font-weight:600;line-height:1.45;box-shadow:0 10px 30px rgba(0,0,0,.4);display:none;cursor:pointer;animation:svaTip .5s ease both}',
      '#svAsst .sva-tip.on{display:block}#svAsst.open .sva-tip{display:none}',
      '#svAsst .sva-tip button{position:absolute;top:4px;inset-inline-end:6px;border:0;background:none;color:#0b1626;font-size:18px;line-height:1;cursor:pointer;padding:2px 4px}',
      '@keyframes svaPop{0%{transform:translateY(40px) scale(.4);opacity:0}100%{transform:none;opacity:1}}',
      '@keyframes svaRing{0%{transform:scale(1);opacity:.85}70%,100%{transform:scale(1.7);opacity:0}}',
      '@keyframes svaTip{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}',
      '@media (prefers-reduced-motion:reduce){#svAsst .sva-fab,#svAsst .sva-fab::before,#svAsst .sva-tip{animation:none}#svAsst .sva-fab{transition:none}}'
    ].join('\n');
    document.head.appendChild(s);
  }

  function addMsg(text, who, extra) {
    const m = document.createElement('div');
    m.className = 'sva-m ' + (who === 'u' ? 'sva-u' : 'sva-b');
    m.textContent = text;
    log.appendChild(m);
    if (extra && ((extra.actions && extra.actions.length) || (extra.chips && extra.chips.length))) {
      const row = document.createElement('div');
      row.className = 'sva-row';
      (extra.actions || []).forEach((a) => {
        const b = document.createElement('button'); b.type = 'button'; b.className = 'sva-chip'; b.textContent = a.label;
        b.addEventListener('click', () => {
          const el = document.querySelector(a.go);
          if (el) { setOpen(false); el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
        });
        row.appendChild(b);
      });
      (extra.chips || []).forEach((c) => {
        const b = document.createElement('button'); b.type = 'button'; b.className = 'sva-chip'; b.textContent = c;
        b.addEventListener('click', () => ask(c));
        row.appendChild(b);
      });
      log.appendChild(row);
    }
    log.scrollTop = log.scrollHeight;
  }

  function ask(text) {
    const v = String(text || '').trim().slice(0, 200);
    if (!v) return;
    addMsg(v, 'u');
    const a = answer(v);
    setTimeout(() => addMsg(a.text, 'b', a), 250);
  }

  function reset() {
    const t = L();
    root.setAttribute('dir', document.documentElement.dir || (lang() === 'ar' ? 'rtl' : 'ltr'));
    root.setAttribute('lang', lang());
    panel.querySelector('.sva-head strong').textContent = t.title;
    panel.querySelector('.sva-head small').textContent = t.sub;
    panel.querySelector('.sva-x').setAttribute('aria-label', t.close);
    root.querySelector('.sva-fab').setAttribute('aria-label', t.open);
    root.querySelector('.sva-tt').textContent = t.greet; root.querySelector('.sva-tx').setAttribute('aria-label', t.gclose);
    input.placeholder = t.ph; input.setAttribute('aria-label', t.ph);
    panel.querySelector('.sva-form button').textContent = t.send;
    log.innerHTML = '';
    addMsg(t.hi, 'b', { chips: t.chips });
  }

  function setOpen(v) {
    openState = v;
    root.classList.toggle('open', v);
    if (v) hideTip();
    root.querySelector('.sva-fab').setAttribute('aria-expanded', v ? 'true' : 'false');
    if (v) setTimeout(() => input.focus(), 50);
  }

  function hideTip() { if (!root) return; const tip = root.querySelector('.sva-tip'); tip.classList.remove('on'); try { sessionStorage.setItem('svaTip', '1'); } catch (_) {} }

  function build() {
    if (document.getElementById('svAsst')) return;
    css();
    root = document.createElement('div');
    root.id = 'svAsst';
    root.innerHTML = '<button type="button" class="sva-fab" aria-expanded="false"><svg width="26" height="26" viewBox="0 0 32 32" aria-hidden="true" focusable="false"><path d="M6 8h20a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H15l-6 5v-5H6a2 2 0 0 1-2-2V10a2 2 0 0 1 2-2z" fill="#0b1626"/><circle cx="11" cy="15" r="1.7" fill="#e9d089"/><circle cx="16" cy="15" r="1.7" fill="#e9d089"/><circle cx="21" cy="15" r="1.7" fill="#e9d089"/></svg><span class="sva-dot"></span></button><div class="sva-tip" role="status"><span class="sva-tt"></span><button type="button" class="sva-tx">\u00d7</button></div>' +
      '<div class="sva-panel" role="dialog" aria-modal="false"><div class="sva-head"><div><strong></strong><small></small></div><button type="button" class="sva-x">\u00d7</button></div><div class="sva-log" role="log" aria-live="polite"></div><form class="sva-form"><input type="text" maxlength="200" autocomplete="off"><button type="submit"></button></form></div>';
    document.body.appendChild(root);
    panel = root.querySelector('.sva-panel'); log = root.querySelector('.sva-log'); input = root.querySelector('input');
    root.querySelector('.sva-fab').addEventListener('click', () => setOpen(!openState));
    root.querySelector('.sva-x').addEventListener('click', () => { setOpen(false); root.querySelector('.sva-fab').focus(); });
    root.querySelector('form').addEventListener('submit', (e) => { e.preventDefault(); const v = input.value; input.value = ''; ask(v); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && openState) setOpen(false); });
    /* Existing "Ask the concierge" buttons click the old widget's button: open this assistant instead. */
    document.addEventListener('click', (e) => {
      const f = e.target.closest && e.target.closest('#svConcierge .svc-fab');
      if (f) { e.stopImmediatePropagation(); e.preventDefault(); setOpen(true); }
    }, true);
    new MutationObserver(reset).observe(document.documentElement, { attributes: true, attributeFilter: ['lang', 'dir'] });
    reset();
    root.querySelector('.sva-tx').addEventListener('click', (e) => { e.stopPropagation(); hideTip(); });
    root.querySelector('.sva-tip').addEventListener('click', () => setOpen(true));
    let seen = false; try { seen = sessionStorage.getItem('svaTip') === '1'; } catch (_) {}
    if (!seen) { setTimeout(() => { if (!openState) root.querySelector('.sva-tip').classList.add('on'); }, 2600); setTimeout(hideTip, 15000); }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build); else build();
})();
