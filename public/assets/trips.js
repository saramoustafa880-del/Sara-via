/* SARA VIA Trips catalog - curated demo packages, Pi-only prices. No provider calls, no external redirects, no data collected.
   Replaces the provider-based search results: every sample below is illustrative, nothing is actually booked. */
(() => {
  'use strict';

  const DEPOSIT_PI = 0.1; /* flat Testnet demo deposit, in Test-Pi */
  const NIGHT_OPTIONS = [2, 3, 5, 7];
  const CRUISE_NIGHTS = [3, 5, 7];
  const CONTACT_EMAIL = ''; /* public support email: add here when confirmed */

  const UI = {
    en: {
      kick: 'SAMPLE TRIPS', title: 'Curated trips, priced in Pi', sub: 'Demo packages for illustration. These are demo prices in Test-Pi, scaled down for the demo. Nothing here is a real booking.',
      demo: 'DEMO SAMPLE', perPerson: 'per person', nights: 'nights', night: 'night', total: 'Total for', guest: 'guest', guests: 'guests',
      reserve: 'Reserve with Pi', depositNote: 'Testnet demo deposit: 0.1 Test-Pi. Prices are demo prices for illustration only. No real money moves and nothing is booked.',
      results: 'results for', all: 'Showing all samples in this category', none: 'No sample matches that search. Try one of these:', clear: 'Clear',
      fromLabel: 'From', stay: 'Flight + stay', flight: 'Flight', cruise: 'Cruise', experience: 'Experience', transfer: 'Transfer',
      paid: 'Demo deposit received on Pi Testnet. Payment ID', piNeeded: 'To connect your Pi account or pay, open SARA VIA in Pi Browser (or the Pi Sandbox). Outside Pi these actions cannot run.',
      cancelled: 'Payment cancelled. No Test-Pi was moved.', failed: 'The payment did not complete. Please try again.',
      sending: 'Waiting for Pi...', contactKick: 'CONTACT', contactTitle: 'Talk to the SARA VIA team',
      contactBody: 'Questions about a trip, a partnership or this demo? Ask the concierge any time. It answers instantly and can summarise your plan for the team.',
      contactAsk: 'Ask the concierge', contactPartner: 'Apply as a partner', contactNote: 'We never ask for wallet seeds, passwords or API keys.',
      more: 'Browse all trips', points: 'Demo points', pointsNote: 'Earn demo points with each reservation. Points are non-transferable, saved on this device only and have no value.', earned: 'points added', popular: 'Popular destinations', free: 'Search by city name, for example Istanbul, Paris or Maldives.'
    },
    ar: {
      kick: 'رحلات نموذجية', title: 'رحلات مختارة بسعر Pi', sub: 'باقات تجريبية للعرض فقط. هذه أسعار تجريبية بعملة Test-Pi مخفّضة للعرض. لا يوجد حجز حقيقي هنا.',
      demo: 'نموذج تجريبي', perPerson: 'للشخص', nights: 'ليالي', night: 'ليلة', total: 'الإجمالي لـ', guest: 'ضيف', guests: 'ضيوف',
      reserve: 'احجز بـ Pi', depositNote: 'عربون تجريبي على شبكة Testnet: 0.1 Test-Pi. الأسعار تجريبية للعرض فقط. لا تتحرك أموال حقيقية ولا يتم حجز أي شيء.',
      results: 'نتائج عن', all: 'عرض كل النماذج في هذه الفئة', none: 'لا يوجد نموذج مطابق لبحثك. جرّبي واحدًا من هذه:', clear: 'مسح',
      fromLabel: 'من', stay: 'طيران + إقامة', flight: 'طيران', cruise: 'رحلة بحرية', experience: 'تجربة', transfer: 'انتقال',
      paid: 'تم استلام العربون التجريبي على Pi Testnet. رقم الدفع', piNeeded: 'لربط حساب Pi أو الدفع افتحي SARA VIA داخل متصفح Pi (أو Pi Sandbox). خارج Pi لا تعمل هذه الأزرار.',
      cancelled: 'تم إلغاء الدفع. لم تتحرك أي عملات Test-Pi.', failed: 'لم تكتمل عملية الدفع. حاولي مرة أخرى.',
      sending: 'بانتظار Pi...', contactKick: 'تواصل', contactTitle: 'تحدثي مع فريق SARA VIA',
      contactBody: 'عندك سؤال عن رحلة أو شراكة أو هذا العرض التجريبي؟ اسألي المساعد في أي وقت. يرد فورًا ويقدر يلخّص خطتك للفريق.',
      contactAsk: 'اسألي المساعد', contactPartner: 'قدّمي كشريك', contactNote: 'لا نطلب أبدًا عبارات استرداد المحفظة أو كلمات المرور أو مفاتيح API.',
      more: 'تصفح كل الرحلات', points: 'نقاط تجريبية', pointsNote: 'اكسبي نقاطًا تجريبية مع كل حجز. النقاط غير قابلة للتحويل وتُحفظ على هذا الجهاز فقط وليس لها أي قيمة.', earned: 'نقطة أُضيفت', popular: 'وجهات شائعة', free: 'ابحثي باسم المدينة، مثل إسطنبول أو باريس أو المالديف.'
    }
  };

  /* Stay packages: nightly price per person in Pi, flight included in the sample. */
  const S = (id, city, ar, country, alias, night, blurb) => ({ id: 'stay-' + id, type: 'stay', city, ar, country, alias, night, title: city + ' escape', blurb });
  const STAYS = [
    S('paris', 'Paris', 'باريس', 'France', ['france', 'cdg', 'par'], 46, 'Boutique hotel near the Seine, Louvre morning, candlelit dinner.'),
    S('dubai', 'Dubai', 'دبي', 'United Arab Emirates', ['uae', 'dxb', 'emirates'], 52, 'Marina-view suite, desert sunset, skyline dining.'),
    S('tokyo', 'Tokyo', 'طوكيو', 'Japan', ['japan', 'nrt', 'hnd', 'tyo'], 49, 'Shibuya stay, Tsukiji breakfast, a quiet day at Meiji Shrine.'),
    S('maldives', 'Maldives', 'المالديف', 'Indian Ocean', ['male', 'mle', 'overwater'], 88, 'Overwater villa, lagoon snorkelling, sunset spa.'),
    S('istanbul', 'Istanbul', 'إسطنبول', 'Türkiye', ['turkey', 'turkiye', 'ist', 'saw', 'constantinople'], 34, 'Bosphorus-view room, Hagia Sophia walk, Grand Bazaar evening.'),
    S('bali', 'Bali', 'بالي', 'Indonesia', ['dps', 'indonesia', 'ubud'], 38, 'Jungle retreat in Ubud, rice terraces, a slow spa morning.'),
    S('santorini', 'Santorini', 'سانتوريني', 'Greece', ['jtr', 'greece', 'oia'], 64, 'Caldera-view suite in Oia, golden hour terrace.'),
    S('swiss-alps', 'Swiss Alps', 'جبال الألب السويسرية', 'Switzerland', ['switzerland', 'zrh', 'zermatt', 'alps', 'interlaken'], 72, 'Chalet stay, glacier trail, cable-car sunrise.'),
    S('patagonia', 'Patagonia', 'باتاغونيا', 'Chile and Argentina', ['chile', 'argentina', 'torres del paine', 'pat'], 58, 'Lodge stay with guided hikes at the edge of the map.'),
    S('queenstown', 'Queenstown', 'كوينزتاون', 'New Zealand', ['zqn', 'new zealand', 'nz'], 56, 'Lake-view lodge, alpine jet-boat, mountain-top dinner.'),
    S('venice', 'Venice', 'البندقية', 'Italy', ['vce', 'italy', 'venezia'], 54, 'Canal-side palazzo room, private gondola, glass-blowing visit.'),
    S('kyoto', 'Kyoto', 'كيوتو', 'Japan', ['kix', 'ukb', 'japan'], 47, 'Ryokan stay, lantern-lit lanes, temple gardens at dawn.'),
    S('orlando', 'Orlando', 'أورلاندو', 'United States', ['mco', 'usa', 'florida', 'united states'], 41, 'Family suite with theme-park transfers and a pool day.'),
    S('antalya', 'Antalya', 'أنطاليا', 'Türkiye', ['ayt', 'turkey', 'turkiye', 'turquoise coast'], 36, 'All-inclusive resort on the Turquoise Coast, old-town evening.'),
    S('cairo', 'Cairo', 'القاهرة', 'Egypt', ['cai', 'egypt', 'giza', 'pyramids'], 28, 'Nile-view hotel, Pyramids at sunrise, Khan el-Khalili walk.'),
    S('rome', 'Rome', 'روما', 'Italy', ['fco', 'rom', 'italy'], 44, 'Central hotel, Colosseum at opening, trattoria dinner.'),
    S('monaco', 'Monaco', 'موناكو', 'Monaco', ['nce', 'riviera', 'monte carlo', 'french riviera'], 96, 'Harbour-view suite, yacht afternoon, Riviera dinner.'),
    S('bora-bora', 'Bora Bora', 'بورا بورا', 'French Polynesia', ['bob', 'polynesia', 'tahiti'], 110, 'Private deck over the lagoon, reef snorkel, sunset sail.')
  ];

  const F = (id, from, fromIata, city, iata, country, price, dur, alias) => ({ id: 'flight-' + id, type: 'flight', from, fromIata, city, ar: '', country, alias: [iata.toLowerCase()].concat(alias || []), price, dur, title: from + ' to ' + city, blurb: 'Return fare, sample economy and premium cabin options. ' + dur + ' each way.' });
  const FLIGHTS = [
    F('cai-ist', 'Cairo', 'CAI', 'Istanbul', 'IST', 'Türkiye', 62, '2h 50m', ['turkey']),
    F('ist-dxb', 'Istanbul', 'IST', 'Dubai', 'DXB', 'United Arab Emirates', 78, '4h 30m', ['uae']),
    F('cai-par', 'Cairo', 'CAI', 'Paris', 'CDG', 'France', 94, '5h 15m', ['france']),
    F('ist-mle', 'Istanbul', 'IST', 'Maldives', 'MLE', 'Indian Ocean', 142, '7h 10m', ['male'])
  ];

  const C = (id, title, region, ports, night, alias, blurb) => ({ id: 'cruise-' + id, type: 'cruise', title, city: region, country: ports, ar: '', alias, night, blurb });
  const CRUISES = [
    C('med', 'Mediterranean classics', 'Mediterranean', 'Barcelona, Rome, Santorini, Istanbul', 40, ['greece', 'italy', 'spain', 'istanbul', 'rome', 'santorini', 'barcelona', 'turkey'], 'Balcony cabin, port days in four historic cities.'),
    C('maldives', 'Indian Ocean island hopper', 'Maldives', 'Male and the atolls', 52, ['maldives', 'male', 'mle', 'indian ocean'], 'Small-ship cruise between private atolls with snorkel stops.'),
    C('nile', 'Nile river voyage', 'Nile', 'Luxor to Aswan', 30, ['egypt', 'cairo', 'luxor', 'aswan', 'nile'], 'River suite, temple visits, sunset deck dinners.')
  ];

  const E = (id, title, city, country, price, dur, alias, blurb) => ({ id: 'exp-' + id, type: 'experience', title, city, country, ar: '', alias, price, dur, blurb });
  const EXPERIENCES = [
    E('bosphorus', 'Bosphorus sunset dinner cruise', 'Istanbul', 'Türkiye', 18, '3 hours', ['turkey', 'ist'], 'Private table on deck as two continents glide past.'),
    E('safari', 'Dubai desert safari and camp dinner', 'Dubai', 'United Arab Emirates', 22, '6 hours', ['uae', 'dxb'], 'Dune drive, falconry, stargazing and a camp dinner.'),
    E('pyramids', 'Private Pyramids sunrise tour', 'Cairo', 'Egypt', 16, '5 hours', ['egypt', 'giza', 'cai', 'pyramids'], 'Early entry with an Egyptologist guide, before the crowds.'),
    E('seine', 'Paris Seine evening and bistro table', 'Paris', 'France', 20, '4 hours', ['france', 'cdg'], 'Evening river cruise followed by a reserved bistro table.')
  ];

  const T = (id, title, city, country, price, alias, blurb) => ({ id: 'transfer-' + id, type: 'transfer', title, city, country, ar: '', alias, price, blurb });
  const TRANSFERS = [
    T('ist', 'Istanbul airport private transfer', 'Istanbul', 'Türkiye', 9, ['turkey', 'ist', 'saw', 'airport'], 'Meet-and-greet and a private car to your hotel.'),
    T('dxb', 'Dubai airport chauffeur', 'Dubai', 'United Arab Emirates', 11, ['uae', 'dxb', 'airport'], 'Chauffeur-driven sedan, water and Wi-Fi on board.'),
    T('cai', 'Cairo airport private transfer', 'Cairo', 'Egypt', 6, ['egypt', 'cai', 'airport'], 'Meet-and-greet and a private car to your hotel.')
  ];

  const CATALOG = { stay: STAYS, flight: FLIGHTS, cruise: CRUISES, experience: EXPERIENCES, transfer: TRANSFERS };
  const TAB_TYPE = { flights: 'flight', hotels: 'stay', cruises: 'cruise', experiences: 'experience', transport: 'transfer' };
  const ALL = [].concat(STAYS, FLIGHTS, CRUISES, EXPERIENCES, TRANSFERS);

  const lang = () => (document.documentElement.lang || 'en').split('-')[0];
  const u = () => Object.assign({}, UI.en, UI[lang()] || {});
  const norm = (s) => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9\u0600-\u06ff ]+/g, ' ').replace(/\s+/g, ' ').trim();
  const el = (tag, cls, text) => { const d = document.createElement(tag); if (cls) d.className = cls; if (text != null) d.textContent = text; return d; };
  const fmt = (n) => (Math.round(n * 100) / 100).toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 2 }) + ' π';
  /* Demo prices: per person 0.1 to 0.5 Test-Pi, rising with trip length and category (about 0.2 to 1 for 2 guests). */
  const demoPi = (units) => Math.round((0.1 + 0.4 * Math.pow(Math.min(units, 693) / 693, 0.8)) * 100) / 100;
  const discount = (n) => (n >= 7 ? 0.9 : n >= 5 ? 0.95 : 1);
  const stayPrice = (item, n) => Math.round(item.night * n * discount(n));
  const typeLabel = (t) => u()[{ stay: 'stay', flight: 'flight', cruise: 'cruise', experience: 'experience', transfer: 'transfer' }[t]];

  function haystack(item) { return norm([item.city, item.ar, item.country, item.title, item.from, item.fromIata].concat(item.alias || []).join(' ')); }
  function matches(item, q) {
    const nq = norm(q);
    if (!nq) return false;
    const h = haystack(item);
    if (h.indexOf(nq) !== -1) return true;
    return nq.split(' ').filter((w) => w.length > 2).some((w) => h.split(' ').indexOf(w) !== -1);
  }
  function destMatches(item, q) {
    const nq = norm(q);
    if (!nq) return false;
    const dest = norm([item.city, item.ar, item.country].concat(item.alias || []).join(' '));
    return dest.indexOf(nq) !== -1 || nq.split(' ').filter((w) => w.length > 2).some((w) => dest.split(' ').indexOf(w) !== -1);
  }

  function injectStyle() {
    if (document.getElementById('svTripsStyle')) return;
    const st = document.createElement('style');
    st.id = 'svTripsStyle';
    st.textContent = [
      '.svt-wrap{margin:28px auto 0;max-width:1120px;padding:0 4px;scroll-margin-top:90px}',
      '.svt-head{text-align:center;margin-bottom:18px}',
      '.svt-kick{display:block;font:700 12px/1 system-ui,sans-serif;letter-spacing:.2em;color:#d9bd68;margin-bottom:8px}',
      '.svt-head h2{margin:0 0 6px;font-size:clamp(24px,4vw,34px);color:#f7f1df}',
      '.svt-head p{margin:0 auto;max-width:640px;color:#b9c4d2;font:400 15px/1.6 system-ui,sans-serif}',
      '.svt-status{margin:14px 0;color:#d9bd68;font:600 14px/1.5 system-ui,sans-serif;text-align:center}',
      '.svt-chips{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:10px 0}',
      '.svt-chip{border:1px solid rgba(217,189,104,.45);background:transparent;color:#d9bd68;border-radius:999px;padding:7px 14px;font:600 13px system-ui,sans-serif;cursor:pointer}',
      '.svt-chip:hover,.svt-chip:focus-visible{background:rgba(217,189,104,.14)}',
      '.svt-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:16px}',
      '.svt-card{display:flex;flex-direction:column;gap:10px;padding:18px;border-radius:18px;background:rgba(8,20,36,.92);border:1px solid rgba(217,189,104,.28);color:#edf2f7}',
      '.svt-tag{display:flex;justify-content:space-between;gap:8px;font:700 11px/1 system-ui,sans-serif;letter-spacing:.12em;color:#d9bd68}',
      '.svt-tag span:last-child{color:#8fa3b8}',
      '.svt-card h3{margin:0;font-size:19px;color:#f7f1df}',
      '.svt-card p{margin:0;color:#b9c4d2;font:400 14px/1.55 system-ui,sans-serif}',
      '.svt-meta{color:#8fa3b8;font:500 13px/1.4 system-ui,sans-serif}',
      '.svt-nights{display:flex;flex-wrap:wrap;gap:6px}',
      '.svt-n{min-width:44px;min-height:36px;border:1px solid rgba(217,189,104,.4);background:transparent;color:#edf2f7;border-radius:10px;font:600 13px system-ui,sans-serif;cursor:pointer;padding:0 10px}',
      '.svt-n[aria-pressed="true"]{background:#d9bd68;color:#05101d;border-color:#d9bd68}',
      '.svt-price{font:700 22px/1.2 system-ui,sans-serif;color:#d9bd68}',
      '.svt-price small{display:block;font:500 12px/1.4 system-ui,sans-serif;color:#8fa3b8}',
      '.svt-reserve{margin-top:auto;min-height:44px;border:0;border-radius:12px;background:linear-gradient(135deg,#e7cf86,#c9a645);color:#05101d;font:700 15px system-ui,sans-serif;cursor:pointer;padding:0 16px}',
      '.svt-reserve:disabled{opacity:.6;cursor:wait}',
      '.svt-note{font:500 12px/1.5 system-ui,sans-serif;color:#8fa3b8}',
      '.svt-msg{font:600 13px/1.5 system-ui,sans-serif;color:#d9bd68;word-break:break-word}',
      '.svt-points{display:inline-flex;flex-direction:column;align-items:center;gap:2px;margin:14px auto 0;padding:10px 18px;border-radius:16px;border:1px solid rgba(217,189,104,.4);background:rgba(8,20,36,.8);max-width:460px}',
      '.svt-points strong{font:700 24px/1.1 system-ui,sans-serif;color:#d9bd68}',
      '.svt-pt-label{font:700 11px/1 system-ui,sans-serif;letter-spacing:.14em;color:#8fa3b8;text-transform:uppercase}',
      '.svt-pt-note{font:500 12px/1.5 system-ui,sans-serif;color:#8fa3b8;text-align:center}',
      '.svt-foot{margin:16px 0 0;text-align:center;color:#8fa3b8;font:500 13px/1.5 system-ui,sans-serif}',
      '.svt-contact{padding:56px 20px;text-align:center}',
      '.svt-contact .svt-actions{display:flex;flex-wrap:wrap;gap:12px;justify-content:center;margin:18px 0 10px}',
      '.svt-contact .svt-btn{min-height:44px;padding:0 20px;border-radius:12px;border:1px solid rgba(217,189,104,.55);background:transparent;color:#d9bd68;font:700 15px system-ui,sans-serif;cursor:pointer;text-decoration:none;display:inline-flex;align-items:center}',
      '.svt-contact .svt-btn.primary{background:linear-gradient(135deg,#e7cf86,#c9a645);color:#05101d;border-color:transparent}',
      '.destination-card{cursor:pointer}',
      '.destination-card:focus-visible{outline:2px solid #d9bd68;outline-offset:3px}',
      '#svAuthDebug{display:none!important}',
      '#svPayNotice,#svTripToast{white-space:normal}'
    ].join('');
    document.head.appendChild(st);
  }

  /* Demo loyalty points: non-transferable, stored on this device only, no value. */
  const PTS_KEY = 'sara-via-demo-points';
  const getPoints = () => { try { return Math.max(0, parseInt(localStorage.getItem(PTS_KEY) || '0', 10) || 0); } catch (_) { return 0; } };
  const earnFor = (nights) => 100 + (nights || 0) * 20;
  function addPoints(n) { try { localStorage.setItem(PTS_KEY, String(getPoints() + n)); } catch (_) {} paintPoints(); }
  function paintPoints() {
    const p = document.getElementById('svPoints');
    if (!p) return;
    const t = u();
    p.querySelector('strong').textContent = getPoints().toLocaleString('en-US');
    p.querySelector('.svt-pt-label').textContent = t.points;
    p.querySelector('.svt-pt-note').textContent = t.pointsNote;
  }

  let wrap, statusEl, gridEl, chipsEl, headEl, lastView = null;

  function ensureSection() {
    if (wrap) return;
    const discover = document.getElementById('discover');
    wrap = el('section', 'svt-wrap');
    wrap.id = 'svTrips';
    wrap.setAttribute('aria-live', 'polite');
    headEl = el('div', 'svt-head');
    statusEl = el('div', 'svt-status');
    chipsEl = el('div', 'svt-chips');
    gridEl = el('div', 'svt-grid');
    wrap.appendChild(headEl); wrap.appendChild(statusEl); wrap.appendChild(chipsEl); wrap.appendChild(gridEl);
    const foot = el('p', 'svt-foot');
    foot.id = 'svTripsFoot';
    wrap.appendChild(foot);
    const container = discover && discover.querySelector('.section-container');
    if (container) container.appendChild(wrap);
    else if (discover) discover.appendChild(wrap);
    else document.body.appendChild(wrap);
  }

  function renderHead() {
    const t = u();
    headEl.innerHTML = '';
    headEl.appendChild(el('span', 'svt-kick', t.kick));
    headEl.appendChild(el('h2', null, t.title));
    headEl.appendChild(el('p', null, t.sub));
    const pill = el('div', 'svt-points');
    pill.id = 'svPoints';
    pill.innerHTML = '<span class="svt-pt-label"></span><strong></strong><small class="svt-pt-note"></small>';
    headEl.appendChild(pill);
    paintPoints();
    const foot = document.getElementById('svTripsFoot');
    if (foot) foot.textContent = t.free;
  }

  function cardFor(item, guests) {
    const t = u();
    const card = el('article', 'svt-card');
    const tag = el('div', 'svt-tag');
    tag.appendChild(el('span', null, typeLabel(item.type).toUpperCase()));
    tag.appendChild(el('span', null, t.demo));
    card.appendChild(tag);
    card.appendChild(el('h3', null, item.title));
    const place = item.type === 'flight' ? t.fromLabel + ' ' + item.from + ' (' + item.fromIata + ')' : item.city + (item.country && item.country !== item.city ? ', ' + item.country : '');
    card.appendChild(el('div', 'svt-meta', place));
    card.appendChild(el('p', null, item.blurb));

    let nightsOpts = null;
    let state = { n: 0 };
    const price = el('div', 'svt-price');
    const calc = () => {
      let per;
      if (item.type === 'stay') per = stayPrice(item, state.n);
      else if (item.type === 'cruise') per = Math.round(item.night * state.n * discount(state.n));
      else per = item.price;
      return per;
    };
    const paintPrice = () => {
      const per = calc();
      price.textContent = '';
      const dper = demoPi(per);
      price.appendChild(document.createTextNode(fmt(dper * guests)));
      const small = el('small', null, t.total + ' ' + guests + ' ' + (guests === 1 ? t.guest : t.guests) + ' (' + fmt(dper) + ' ' + t.perPerson + ')' + (state.n ? ', ' + state.n + ' ' + t.nights : (item.dur ? ', ' + item.dur : '')));
      price.appendChild(small);
    };

    if (item.type === 'stay' || item.type === 'cruise') {
      nightsOpts = item.type === 'stay' ? NIGHT_OPTIONS : CRUISE_NIGHTS;
      state.n = nightsOpts[1];
      const row = el('div', 'svt-nights');
      row.setAttribute('role', 'group');
      row.setAttribute('aria-label', t.nights);
      nightsOpts.forEach((n) => {
        const b = el('button', 'svt-n', n + ' ' + (n === 1 ? t.night : t.nights));
        b.type = 'button';
        b.setAttribute('aria-pressed', n === state.n ? 'true' : 'false');
        b.addEventListener('click', () => {
          state.n = n;
          row.querySelectorAll('.svt-n').forEach((x) => x.setAttribute('aria-pressed', x === b ? 'true' : 'false'));
          paintPrice();
        });
        row.appendChild(b);
      });
      card.appendChild(row);
    }
    paintPrice();
    card.appendChild(price);

    const btn = el('button', 'svt-reserve', 'π  ' + t.reserve);
    btn.type = 'button';
    const msg = el('div', 'svt-msg');
    msg.setAttribute('role', 'status');
    btn.addEventListener('click', () => reserve(item, state.n, guests, Math.round(demoPi(calc()) * guests * 100) / 100, btn, msg));
    card.appendChild(btn);
    card.appendChild(el('div', 'svt-note', t.depositNote));
    card.appendChild(msg);
    return card;
  }

  function friendly(err) {
    const t = u();
    const m = String((err && err.message) || err || '');
    if (/cancel/i.test(m)) return t.cancelled;
    if (/sdk|unavailable|authenticat|pi browser|did not respond|permission/i.test(m)) return t.piNeeded;
    return t.failed;
  }

  async function reserve(item, nights, guests, totalPi, btn, msg) {
    const t = u();
    if (typeof window.createPiPayment !== 'function' || typeof window.Pi === 'undefined') { msg.textContent = t.piNeeded; return; }
    btn.disabled = true;
    msg.textContent = t.sending;
    try {
      const memo = ('SARA VIA demo deposit: ' + item.title + (nights ? ', ' + nights + ' nights' : '') + ' (Pi Testnet)').slice(0, 120);
      const res = await window.createPiPayment({ amount: DEPOSIT_PI, memo, metadata: { purpose: 'testnet_demo_deposit', packageId: item.id, nights: nights || 0, guests, displayPricePi: totalPi } });
      if (res && res.success) { const pts = earnFor(nights); addPoints(pts); msg.textContent = t.paid + ': ' + res.paymentId + '. +' + pts + ' ' + t.earned + '.'; }
      else msg.textContent = res && res.disabled ? '' : t.failed;
    } catch (e) {
      console.warn('[SARA VIA] reserve:', e && e.message);
      msg.textContent = friendly(e);
    } finally { btn.disabled = false; }
  }

  function chips(list, onPick) {
    chipsEl.innerHTML = '';
    list.forEach((name) => {
      const b = el('button', 'svt-chip', name);
      b.type = 'button';
      b.addEventListener('click', () => onPick(name));
      chipsEl.appendChild(b);
    });
  }

  function show(items, statusText, guests, scroll) {
    ensureSection();
    renderHead();
    statusEl.textContent = statusText || '';
    gridEl.innerHTML = '';
    items.forEach((it) => gridEl.appendChild(cardFor(it, guests)));
    if (scroll !== false) wrap.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function showFeatured() {
    const t = u();
    show(STAYS.slice(0, 8), t.popular, 2, false);
    const more = el('button', 'svt-chip', t.more + ' (' + ALL.length + ')');
    more.type = 'button';
    more.addEventListener('click', () => { show(ALL, t.all, guestsNow(), false); chipsEl.innerHTML = ''; });
    chipsEl.appendChild(more);
  }

  function currentType() {
    const tab = document.querySelector('.travel-type-tab.active');
    return TAB_TYPE[(tab && tab.dataset.travelType) || 'flights'] || 'flight';
  }
  function guestsNow() { const g = document.getElementById('guests'); return Math.max(1, Number(g && g.value) || 2); }

  function runSearch(type, query, guests, opts) {
    const t = u();
    ensureSection();
    const pool = type === 'all' ? ALL : (CATALOG[type] || []);
    let found = pool.filter((it) => destMatches(it, query));
    if (!found.length) found = pool.filter((it) => matches(it, query));
    let status;
    chipsEl.innerHTML = '';
    if (found.length) {
      status = found.length + ' ' + t.results + ' "' + query + '"';
      lastView = { type, query };
    } else {
      /* Fall back to the whole catalog for the destination across other categories, then to the whole category. */
      const cross = ALL.filter((it) => destMatches(it, query));
      if (cross.length) { found = cross; status = cross.length + ' ' + t.results + ' "' + query + '"'; }
      else { found = pool; status = t.none; chips(STAYS.slice(0, 8).map((s) => s.city), (name) => { const d = document.getElementById('destination'); if (d) d.value = name; runSearch('all', name, guestsNow()); }); }
    }
    show(found, status, guests, !(opts && opts.noScroll));
    if (!chipsEl.children.length && found.length) {
      const clear = el('button', 'svt-chip', t.clear);
      clear.type = 'button';
      clear.addEventListener('click', () => { show(pool, t.all, guestsNow(), false); chipsEl.innerHTML = ''; });
      chipsEl.appendChild(clear);
    }
  }

  function openDestination(name, scroll) {
    const d = document.getElementById('destination');
    if (d) d.value = name;
    runSearch('all', name, guestsNow(), { noScroll: scroll === false });
  }

  function interceptSearch() {
    const form = document.getElementById('travelSearchForm');
    if (!form) return;
    /* Capture on the document so we run before app.js and stop the old provider request. */
    document.addEventListener('submit', (ev) => {
      if (ev.target !== form) return;
      ev.preventDefault();
      ev.stopImmediatePropagation();
      const q = (document.getElementById('destination') || {}).value || '';
      const o = (document.getElementById('departure') || {}).value || '';
      const type = currentType();
      /* Remember recent searches the same way the wizard did. */
      try {
        const k = 'sara-via-recent-searches';
        const list = JSON.parse(localStorage.getItem(k) || '[]');
        const item = { from: o.trim(), to: q.trim() };
        if (item.from && item.to) localStorage.setItem(k, JSON.stringify([item].concat(list.filter((x) => !(x.from === item.from && x.to === item.to))).slice(0, 3)));
      } catch (_) {}
      if (!q.trim()) { show(CATALOG[type], u().all, guestsNow()); return; }
      runSearch(type, q, guestsNow());
    }, true);
  }

  function wireDestinationCards() {
    document.querySelectorAll('.destination-card').forEach((card) => {
      if (card.dataset.svt) return;
      const h = card.querySelector('h3');
      const name = h ? h.textContent.trim() : '';
      if (!name) return;
      card.dataset.svt = '1';
      card.setAttribute('role', 'link');
      card.setAttribute('tabindex', '0');
      card.setAttribute('aria-label', 'Open ' + name + ' trips');
      const go = () => openDestination(name);
      card.addEventListener('click', go);
      card.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
    });
    document.querySelectorAll('a.text-link[href="#discover"]').forEach((a) => {
      if (a.dataset.svt) return; a.dataset.svt = '1';
      a.addEventListener('click', () => { setTimeout(() => show(STAYS, u().all, guestsNow(), true), 50); });
    });
  }

  /* Vibe matcher: "Explore matches" opens the trips for that pick. */
  function interceptVibe() {
    document.addEventListener('click', (ev) => {
      const a = ev.target.closest && ev.target.closest('a.vb-go');
      if (!a) return;
      const pick = a.closest('.vb-pick');
      const h = pick && pick.querySelector('.vb-dest');
      if (!h) return;
      ev.preventDefault();
      ev.stopImmediatePropagation();
      const name = h.textContent.trim();
      const tab = document.querySelector('.travel-type-tab[data-travel-type="hotels"]');
      if (tab && !tab.classList.contains('active')) tab.click();
      openDestination(name);
    }, true);
  }

  /* Friendly text instead of raw debug lines when Pi actions run outside Pi Browser. */
  function friendlyPiMessages() {
    const t = () => u();
    const looksPiMissing = (s) => /sdk|unavailable|authenticat|pi browser|did not respond|permission|required/i.test(s);
    const fix = (node) => {
      if (!node || !node.id) return;
      const s = node.textContent || '';
      if (node.id === 'svPayDebug' && /debug:/i.test(s)) {
        console.warn('[SARA VIA]', s);
        node.textContent = /cancel/i.test(s) ? t().cancelled : looksPiMissing(s) ? t().piNeeded : t().failed;
      }
    };
    new MutationObserver(() => fix(document.getElementById('svPayDebug'))).observe(document.body, { childList: true, subtree: true, characterData: true });
    /* Do not hang forever on "Authenticating" outside Pi Browser. */
    const inPi = /PiBrowser/i.test(navigator.userAgent) || window.self !== window.top || window.__svSandbox;
    const wrap = () => {
      if (inPi || !window.Pi || typeof window.Pi.authenticate !== 'function' || window.Pi.__svWrapped) return;
      const orig = window.Pi.authenticate.bind(window.Pi);
      try {
        window.Pi.authenticate = (scopes, cb) => Promise.race([
          orig(scopes, cb),
          new Promise((_, rej) => setTimeout(() => rej(new Error(t().piNeeded)), 10000))
        ]);
        window.Pi.__svWrapped = true;
      } catch (_) {}
    };
    wrap(); window.addEventListener('load', wrap); setTimeout(wrap, 1500);
    /* Receive button: show a friendly line when Pi is missing. */
    document.addEventListener('click', (ev) => {
      const b = ev.target.closest && ev.target.closest('#svReceiveBtn, #piPaymentButton');
      if (b && typeof window.Pi === 'undefined') {
        ev.stopImmediatePropagation();
        ensureStatusToast(t().piNeeded);
      }
    }, true);
  }

  function ensureStatusToast(text) {
    const old = document.getElementById('svTripToast');
    if (old) old.remove();
    const n = el('div', null, text);
    n.id = 'svTripToast';
    n.setAttribute('role', 'status');
    n.style.cssText = 'position:fixed;left:50%;bottom:90px;transform:translateX(-50%);z-index:80;max-width:min(92vw,420px);padding:12px 18px;border-radius:14px;background:rgba(5,16,29,.97);color:#edf2f7;border:1px solid rgba(217,189,104,.4);font:500 14px/1.4 system-ui,sans-serif;text-align:center';
    document.body.appendChild(n);
    setTimeout(() => n.remove(), 5000);
  }

  /* Contact block: concierge and partner form, no data collected here. */
  function buildContact() {
    if (document.getElementById('contact')) return;
    const t = u();
    const sec = el('section', 'svt-contact');
    sec.id = 'contact';
    const box = el('div', 'section-container');
    box.appendChild(el('span', 'svt-kick', t.contactKick));
    const h = el('h2', null, t.contactTitle); h.style.color = '#f7f1df';
    box.appendChild(h);
    const p = el('p', null, t.contactBody); p.style.cssText = 'max-width:620px;margin:8px auto;color:#b9c4d2;font:400 15px/1.6 system-ui,sans-serif';
    box.appendChild(p);
    const act = el('div', 'svt-actions');
    const ask = el('button', 'svt-btn primary', '✦ ' + t.contactAsk); ask.type = 'button';
    ask.addEventListener('click', () => { const fab = document.querySelector('#svConcierge .svc-fab'); if (fab) fab.click(); else window.scrollTo({ top: 0, behavior: 'smooth' }); });
    const part = el('a', 'svt-btn', t.contactPartner); part.href = '#providers';
    act.appendChild(ask); act.appendChild(part);
    if (CONTACT_EMAIL) { const m = el('a', 'svt-btn', CONTACT_EMAIL); m.href = 'mailto:' + CONTACT_EMAIL; act.appendChild(m); }
    box.appendChild(act);
    box.appendChild(el('div', 'svt-note', t.contactNote));
    sec.appendChild(box);
    const support = document.getElementById('support');
    const footer = document.querySelector('footer');
    if (support && support.parentNode) support.parentNode.insertBefore(sec, support.nextSibling);
    else if (footer) footer.parentNode.insertBefore(sec, footer);
    else document.body.appendChild(sec);
    /* Footer and header "Contact" links go here. */
    document.querySelectorAll('a[href="#discover"],a[href="#support"]').forEach((a) => {
      if (/^(contact|اتصال|تواصل|iletişim|contacto|kontakt)/i.test((a.textContent || '').trim())) a.setAttribute('href', '#contact');
    });
  }

  function start() {
    injectStyle();
    interceptSearch();
    interceptVibe();
    friendlyPiMessages();
    ensureSection();
    renderHead();
    showFeatured();
    wireDestinationCards();
    setTimeout(buildContact, 300);
    setTimeout(buildContact, 1500);
    setTimeout(wireDestinationCards, 800);
    new MutationObserver(() => { renderHead(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
    window.SaraViaTrips = { catalog: ALL, search: runSearch, open: openDestination, points: getPoints };
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
