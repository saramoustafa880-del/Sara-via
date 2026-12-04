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
      demo: 'DEMO SAMPLE', perPerson: 'sample, per person', nights: 'nights', night: 'night', total: 'Sample total for', guest: 'guest', guests: 'guests',
      reserve: 'Reserve with Pi', depositNote: 'Payments use Test-Pi on the Pi Testnet only. No real Pi or money moves. Prices are demo prices for illustration only and nothing is booked.',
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
  /* Demo prices: per person 0.1 to 0.3 Test-Pi, rising with trip length and category. The floor equals the flat 0.1 demo deposit, so a total is never below the deposit. */
  const demoPi = (units) => Math.round((0.1 + 0.2 * Math.pow(Math.min(units, 693) / 693, 0.8)) * 100) / 100;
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

  /* ---------- Booking flow (demo): stepper modal, validation, local rate limit ---------- */
  const BK = {
    en: {
      steps: ['Trip', 'Details', 'Price', 'Confirm'], title: 'Reserve (demo)', close: 'Close', back: 'Back', next: 'Continue', cancel: 'Cancel',
      demoBanner: 'Demo only. Payments use Test-Pi on the Pi Testnet only. No real Pi or money moves. This is not a real booking and nothing is reserved with any provider.',
      summary: 'Trip summary', guestsL: 'Guests', dateL: 'Preferred start date', dateHelp: 'Pick a date from today up to two years ahead.', nightsL: 'Nights',
      eGuests: 'Choose between 1 and 6 guests.', eDate: 'Choose a valid date from today up to two years ahead.', eAck: 'Please tick the box to continue.',
      priceT: 'Price breakdown (Test-Pi)', perPerson: 'Demo price per person', subtotal: 'Demo trip total', deposit: 'Demo deposit charged now', rest: 'Nothing else is charged. No real payment is ever due in this demo.',
      ack: 'I understand this is a demo: Test-Pi has no monetary value and no real booking is made.', policy: 'Booking and Refund Policy', safety: 'Safety note',
      pay: 'Pay 0.1 Test-Pi deposit', processing: 'Waiting for Pi to confirm. Please do not close this window.',
      okT: 'Demo reservation recorded', ref: 'Reference number', refNote: 'Keep this number if you want to talk about this demo reservation. It is stored only on this device.', earned: 'demo points earned', done: 'Done', pid: 'Pi payment ID',
      errT: 'Payment did not complete', tryAgain: 'Try again', cancelledT: 'Payment cancelled', cancelledB: 'You cancelled. Nothing was charged and no reservation was recorded.',
      needPi: 'To pay, open SARA VIA in Pi Browser (or the Pi Sandbox). Nothing was charged.', failed: 'Something went wrong and nothing was recorded. Nothing was charged on our side. Please try again in a moment.',
      wait: 'Too many attempts in a short time. Please wait a little and try again.', busy: 'A payment is already in progress.', from: 'From', date: 'Date', nights: 'nights', guests: 'guests', guest: 'guest'
    },
    ar: {
      steps: ['الرحلة', 'التفاصيل', 'السعر', 'التأكيد'], title: 'احجز (تجريبي)', close: 'إغلاق', back: 'رجوع', next: 'متابعة', cancel: 'إلغاء',
      demoBanner: 'تجربة فقط. العربون بعملة Test-Pi وليس لها قيمة مالية. هذا ليس حجزاً حقيقياً ولا يوجد أي حجز لدى أي مزود.',
      summary: 'ملخص الرحلة', guestsL: 'عدد الضيوف', dateL: 'تاريخ البدء المفضل', dateHelp: 'اختاري تاريخاً من اليوم حتى سنتين قادمتين.', nightsL: 'الليالي',
      eGuests: 'اختاري من 1 إلى 6 ضيوف.', eDate: 'اختاري تاريخاً صحيحاً من اليوم حتى سنتين قادمتين.', eAck: 'من فضلك فعّلي المربع للمتابعة.',
      priceT: 'تفاصيل السعر (Test-Pi)', perPerson: 'السعر التجريبي للشخص', subtotal: 'إجمالي الرحلة التجريبي', deposit: 'العربون التجريبي المدفوع الآن', rest: 'لا يُخصم أي مبلغ آخر. لا يوجد دفع حقيقي مستحق في هذه التجربة.',
      ack: 'أفهم أن هذه تجربة: Test-Pi ليس لها قيمة مالية ولا يتم أي حجز حقيقي.', policy: 'سياسة الحجز والاسترداد', safety: 'ملاحظة الأمان',
      pay: 'ادفع عربون 0.1 Test-Pi', processing: 'في انتظار تأكيد Pi. من فضلك لا تغلقي هذه النافذة.',
      okT: 'تم تسجيل حجز تجريبي', ref: 'الرقم المرجعي', refNote: 'احتفظي بهذا الرقم إن أردت الحديث عن هذا الحجز التجريبي. يُحفظ على هذا الجهاز فقط.', earned: 'نقطة تجريبية مكتسبة', done: 'تم', pid: 'معرّف دفع Pi',
      errT: 'لم تكتمل عملية الدفع', tryAgain: 'حاولي مرة أخرى', cancelledT: 'تم إلغاء الدفع', cancelledB: 'لقد ألغيتِ العملية. لم يُخصم شيء ولم يُسجَّل أي حجز.',
      needPi: 'للدفع افتحي SARA VIA في Pi Browser (أو Pi Sandbox). لم يُخصم شيء.', failed: 'حدث خطأ ولم يُسجَّل شيء. لم يُخصم أي مبلغ من جهتنا. حاولي مرة أخرى بعد قليل.',
      wait: 'محاولات كثيرة في وقت قصير. انتظري قليلاً ثم حاولي مرة أخرى.', busy: 'هناك عملية دفع قيد التنفيذ.', from: 'من', date: 'التاريخ', nights: 'ليالٍ', guests: 'ضيوف', guest: 'ضيف'
    }
  };
  const bk = () => { const l = (document.documentElement.lang || 'en').slice(0, 2); return BK[l] || BK.en; };
  const BOOK_KEY = 'sara-via-demo-bookings';
  let inFlight = false;
  const stamps = [];
  function rateOk() {
    const now = Date.now();
    while (stamps.length && now - stamps[0] > 60000) stamps.shift();
    if (stamps.length >= 6) return false;
    stamps.push(now);
    return true;
  }
  function refNo() {
    const abc = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
    const a = new Uint32Array(6);
    (window.crypto || window.msCrypto).getRandomValues(a);
    let s = '';
    for (let i = 0; i < 6; i++) s += abc[a[i] % abc.length];
    return 'SV-' + s;
  }
  function saveBooking(rec) {
    try { const list = JSON.parse(localStorage.getItem(BOOK_KEY) || '[]'); list.unshift(rec); localStorage.setItem(BOOK_KEY, JSON.stringify(list.slice(0, 20))); } catch (_) {}
  }
  const isoDay = (d) => { const z = new Date(d.getTime() - d.getTimezoneOffset() * 60000); return z.toISOString().slice(0, 10); };

  function openBooking(item, nights, guests, totalPi, trigger) {
    if (document.getElementById('svBk')) return;
    const t = bk();
    if (!rateOk()) { const m = trigger && trigger.parentNode && trigger.parentNode.querySelector('.svt-msg'); if (m) m.textContent = t.wait; return; }
    const per = Math.round((totalPi / Math.max(1, guests)) * 100) / 100;
    const S = { step: 1, guests: Math.min(6, Math.max(1, guests || 2)), date: '', ack: false };
    const today = new Date(); const max = new Date(); max.setFullYear(max.getFullYear() + 2);
    const ov = el('div', 'svb-ov'); ov.id = 'svBk';
    const box = el('div', 'svb-box'); box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-labelledby', 'svBkT');
    ov.appendChild(box);
    const prevFocus = document.activeElement;
    const close = () => { if (inFlight) return; document.removeEventListener('keydown', onKey, true); ov.remove(); document.body.style.overflow = ''; if (prevFocus && prevFocus.focus) prevFocus.focus(); };
    const onKey = (e) => {
      if (e.key === 'Escape') { e.stopPropagation(); close(); }
      if (e.key === 'Tab') {
        const f = box.querySelectorAll('button:not([disabled]),input,select,a[href]');
        if (!f.length) return;
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    ov.addEventListener('mousedown', (e) => { if (e.target === ov) close(); });
    document.addEventListener('keydown', onKey, true);
    document.body.style.overflow = 'hidden';

    const total = () => Math.round(per * S.guests * 100) / 100;
    function head(titleText, stepIdx) {
      box.textContent = '';
      const h = el('div', 'svb-h');
      const ti = el('h3', null, titleText); ti.id = 'svBkT'; h.appendChild(ti);
      const x = el('button', 'svb-x', '×'); x.type = 'button'; x.setAttribute('aria-label', t.close); x.addEventListener('click', close); h.appendChild(x);
      box.appendChild(h);
      if (stepIdx) {
        const ol = el('ol', 'svb-steps');
        t.steps.forEach((s, i) => { const li = el('li', i + 1 === stepIdx ? 'on' : (i + 1 < stepIdx ? 'done' : ''), (i + 1) + '. ' + s); if (i + 1 === stepIdx) li.setAttribute('aria-current', 'step'); ol.appendChild(li); });
        box.appendChild(ol);
      }
      box.appendChild(el('div', 'svb-demo', t.demoBanner));
    }
    function row(k, v, cls) { const r = el('div', 'svb-r' + (cls ? ' ' + cls : '')); r.appendChild(el('span', null, k)); r.appendChild(el('b', null, v)); return r; }
    function btns(list) { const d = el('div', 'svb-b'); list.forEach((b) => { const x = el('button', 'svb-btn' + (b.primary ? ' p' : ''), b.text); x.type = 'button'; if (b.id) x.id = b.id; x.addEventListener('click', b.fn); d.appendChild(x); }); box.appendChild(d); return d; }
    function links() {
      const p = el('p', 'svb-links');
      [['/booking-policy.html', t.policy], ['/safety.html', t.safety]].forEach((a, i) => { if (i) p.appendChild(document.createTextNode(' · ')); const l = el('a', null, a[1]); l.href = a[0]; l.target = '_blank'; l.rel = 'noopener'; p.appendChild(l); });
      box.appendChild(p);
    }
    function focusFirst() { const f = box.querySelector('input,select,.svb-btn.p,.svb-btn'); if (f) f.focus(); }

    function s1() {
      S.step = 1; head(t.title, 1);
      box.appendChild(el('h4', null, t.summary));
      box.appendChild(el('p', 'svb-big', item.title));
      const place = item.type === 'flight' ? t.from + ' ' + item.from + ' (' + item.fromIata + ')' : item.city + (item.country && item.country !== item.city ? ', ' + item.country : '');
      box.appendChild(el('p', 'svb-sub', place));
      if (nights) box.appendChild(row(t.nightsL, String(nights)));
      box.appendChild(el('p', 'svb-sub', item.blurb));
      btns([{ text: t.cancel, fn: close }, { text: t.next, primary: true, fn: s2 }]); focusFirst();
    }
    function s2() {
      S.step = 2; head(t.title, 2);
      const g = el('div', 'svb-f'); const gl = el('label', null, t.guestsL); gl.setAttribute('for', 'svBkG');
      const sel = el('select'); sel.id = 'svBkG';
      for (let i = 1; i <= 6; i++) { const o = el('option', null, String(i)); o.value = String(i); if (i === S.guests) o.selected = true; sel.appendChild(o); }
      g.appendChild(gl); g.appendChild(sel); box.appendChild(g);
      const ge = el('div', 'svb-e'); ge.setAttribute('role', 'alert'); box.appendChild(ge);
      const d = el('div', 'svb-f'); const dl = el('label', null, t.dateL); dl.setAttribute('for', 'svBkD');
      const inp = el('input'); inp.type = 'date'; inp.id = 'svBkD'; inp.min = isoDay(today); inp.max = isoDay(max); inp.value = S.date; inp.required = true;
      d.appendChild(dl); d.appendChild(inp); d.appendChild(el('small', null, t.dateHelp)); box.appendChild(d);
      const de = el('div', 'svb-e'); de.setAttribute('role', 'alert'); box.appendChild(de);
      btns([{ text: t.back, fn: s1 }, { text: t.next, primary: true, fn: () => {
        ge.textContent = ''; de.textContent = '';
        const gn = Number(sel.value); let ok = true;
        if (!(gn >= 1 && gn <= 6 && Number.isInteger(gn))) { ge.textContent = t.eGuests; ok = false; }
        const v = inp.value;
        if (!/^\d{4}-\d{2}-\d{2}$/.test(v) || v < isoDay(today) || v > isoDay(max) || isNaN(new Date(v + 'T00:00:00').getTime())) { de.textContent = t.eDate; ok = false; }
        if (!ok) return;
        S.guests = gn; S.date = v; s3();
      } }]); focusFirst();
    }
    function s3() {
      S.step = 3; head(t.title, 3);
      box.appendChild(el('h4', null, t.priceT));
      box.appendChild(row(t.perPerson, fmt(per)));
      box.appendChild(row(t.guestsL, String(S.guests)));
      box.appendChild(row(t.dateL, S.date));
      box.appendChild(row(t.subtotal, fmt(total())));
      box.appendChild(row(t.deposit, fmt(DEPOSIT_PI), 'hl'));
      box.appendChild(el('p', 'svb-sub', t.rest));
      const lab = el('label', 'svb-ack'); const cb = el('input'); cb.type = 'checkbox'; cb.checked = S.ack; lab.appendChild(cb); lab.appendChild(document.createTextNode(' ' + t.ack)); box.appendChild(lab);
      const er = el('div', 'svb-e'); er.setAttribute('role', 'alert'); box.appendChild(er);
      links();
      btns([{ text: t.back, fn: () => { S.ack = cb.checked; s2(); } }, { text: t.pay, primary: true, id: 'svBkPay', fn: () => { if (!cb.checked) { er.textContent = t.eAck; cb.focus(); return; } S.ack = true; pay(); } }]);
      cb.focus();
    }
    async function pay() {
      if (inFlight) return;
      if (typeof window.createPiPayment !== 'function' || typeof window.Pi === 'undefined') return fail(t.needPi);
      inFlight = true; head(t.title, 4);
      const p = el('p', 'svb-proc', t.processing); p.setAttribute('role', 'status'); box.appendChild(p);
      try {
        const memo = ('SARA VIA demo deposit: ' + item.title + (nights ? ', ' + nights + ' nights' : '') + ' (Pi Testnet)').slice(0, 120);
        const res = await window.createPiPayment({ amount: DEPOSIT_PI, memo, metadata: { purpose: 'testnet_demo_deposit', packageId: item.id, nights: nights || 0, guests: S.guests, startDate: S.date, displayPricePi: total() } });
        inFlight = false;
        if (res && res.success) return ok(res);
        if (res && res.disabled) return fail(t.needPi);
        fail(t.failed);
      } catch (e) {
        inFlight = false;
        console.warn('[SARA VIA] booking:', e && e.message);
        const m = String((e && e.message) || e || '');
        if (/cancel/i.test(m)) return cancelled();
        if (/sdk|unavailable|authenticat|pi browser|did not respond|permission/i.test(m)) return fail(t.needPi);
        fail(t.failed);
      }
    }
    function ok(res) {
      const ref = refNo(); const pts = earnFor(nights); addPoints(pts);
      saveBooking({ ref, item: item.id, title: item.title, guests: S.guests, date: S.date, nights: nights || 0, paymentId: String(res.paymentId || ''), at: new Date().toISOString(), demo: true });
      head(t.okT, 4); box.classList.add('ok');
      box.appendChild(el('div', 'svb-ref', ref));
      box.appendChild(el('p', 'svb-sub', t.ref));
      box.appendChild(row(t.summary, item.title));
      box.appendChild(row(t.guestsL, String(S.guests)));
      box.appendChild(row(t.dateL, S.date));
      box.appendChild(row(t.deposit, fmt(DEPOSIT_PI)));
      if (res.paymentId) box.appendChild(row(t.pid, String(res.paymentId).slice(0, 24)));
      box.appendChild(el('p', 'svb-sub', '+' + pts + ' ' + t.earned));
      box.appendChild(el('p', 'svb-sub', t.refNote));
      links(); btns([{ text: t.done, primary: true, fn: close }]); focusFirst();
    }
    function cancelled() { head(t.cancelledT, 0); box.appendChild(el('p', null, t.cancelledB)); btns([{ text: t.close, fn: close }, { text: t.tryAgain, primary: true, fn: s3 }]); focusFirst(); }
    function fail(msg) { head(t.errT, 0); const p = el('p', 'svb-err', msg); p.setAttribute('role', 'alert'); box.appendChild(p); btns([{ text: t.close, fn: close }, { text: t.tryAgain, primary: true, fn: s3 }]); focusFirst(); }

    document.body.appendChild(ov);
    s1();
  }

  function addBookingStyle() {
    if (document.getElementById('svBkStyle')) return;
    const s = document.createElement('style'); s.id = 'svBkStyle';
    s.textContent = [
      '.svb-ov{position:fixed;inset:0;z-index:100000;background:rgba(3,8,16,.78);backdrop-filter:blur(6px);display:flex;align-items:center;justify-content:center;padding:14px;overflow:auto}',
      '.svb-box{width:100%;max-width:520px;max-height:94vh;overflow:auto;background:linear-gradient(180deg,#0e2036,#08131f);border:1px solid rgba(217,189,104,.35);border-radius:20px;padding:22px 22px 18px;color:#edf2f7;font:400 15px/1.55 "DM Sans",system-ui,sans-serif;box-shadow:0 30px 80px rgba(0,0,0,.6)}',
      '.svb-h{display:flex;justify-content:space-between;align-items:center;gap:10px}',
      '.svb-h h3{font:400 26px/1.15 "Instrument Serif",Georgia,serif;margin:0}',
      '.svb-x{min-width:44px;min-height:44px;border:0;background:transparent;color:#aab7c8;font-size:28px;cursor:pointer;border-radius:12px}',
      '.svb-x:hover{color:#fff;background:rgba(255,255,255,.08)}',
      '.svb-steps{list-style:none;display:flex;gap:6px;margin:12px 0;padding:0;font-size:12px}',
      '.svb-steps li{flex:1;text-align:center;padding:6px 2px;border-radius:10px;background:rgba(255,255,255,.05);color:#718096}',
      '.svb-steps li.on{background:rgba(217,189,104,.2);color:#e7cf86;font-weight:700}.svb-steps li.done{color:#aab7c8}',
      '.svb-demo{border:1px solid rgba(217,189,104,.35);background:rgba(217,189,104,.07);color:#cdd6e2;border-radius:12px;padding:10px 12px;font-size:13px;margin:8px 0 14px}',
      '.svb-box h4{margin:6px 0 8px;font-size:13px;letter-spacing:.12em;text-transform:uppercase;color:#d9bd68}',
      '.svb-big{font-size:20px;font-weight:700;margin:0 0 2px}.svb-sub{color:#aab7c8;font-size:14px;margin:6px 0}',
      '.svb-r{display:flex;justify-content:space-between;gap:12px;padding:8px 0;border-bottom:1px solid rgba(255,255,255,.08)}.svb-r span{color:#aab7c8}.svb-r b{text-align:end}',
      '.svb-r.hl{color:#e7cf86;border-bottom:0}.svb-r.hl span{color:#e7cf86}',
      '.svb-f{display:flex;flex-direction:column;gap:6px;margin:10px 0 2px}.svb-f label{font-weight:700;font-size:14px}.svb-f small{color:#718096}',
      '.svb-f input,.svb-f select{min-height:46px;border-radius:12px;border:1px solid rgba(255,255,255,.2);background:#0a1626;color:#fff;padding:0 12px;font:inherit;color-scheme:dark}',
      '.svb-e{color:#ff9d9d;font-size:13px;min-height:0}.svb-err{color:#ffb4b4}',
      '.svb-ack{display:flex;gap:8px;align-items:flex-start;margin:12px 0 4px;font-size:14px;color:#cdd6e2}.svb-ack input{margin-top:4px;width:20px;height:20px;flex:none}',
      '.svb-links{font-size:13px;margin:8px 0 0}.svb-links a{color:#d9bd68}',
      '.svb-b{display:flex;gap:10px;justify-content:flex-end;margin-top:16px;flex-wrap:wrap}',
      '.svb-btn{min-height:46px;padding:0 18px;border-radius:12px;border:1px solid rgba(255,255,255,.22);background:transparent;color:#edf2f7;font:700 15px "DM Sans",system-ui,sans-serif;cursor:pointer}',
      '.svb-btn.p{border:0;background:linear-gradient(135deg,#e7cf86,#c9a645);color:#05101d}',
      '.svb-btn:focus-visible,.svb-x:focus-visible,.svb-f input:focus-visible,.svb-f select:focus-visible{outline:2px solid #e7cf86;outline-offset:2px}',
      '.svb-ref{font:700 30px/1.2 ui-monospace,Menlo,monospace;letter-spacing:.12em;color:#e7cf86;text-align:center;margin:10px 0 0}',
      '.svb-proc{text-align:center;padding:26px 0;color:#cdd6e2}',
      '@media(max-width:480px){.svb-box{padding:18px 16px 14px}.svb-b .svb-btn{flex:1}.svb-steps{font-size:11px}}'
    ].join('\n');
    document.head.appendChild(s);
  }

  function footerLinks() {
    if (document.getElementById('svPolicyLinks')) return;
    const f = document.querySelector('footer'); if (!f) return;
    const d = el('div'); d.id = 'svPolicyLinks'; d.style.cssText = 'padding:14px 20px;text-align:center;font-size:14px;color:#aab7c8';
    [['/booking-policy.html', 'Booking and Refund Policy'], ['/safety.html', 'Safety and scam awareness'], ['/terms', 'Terms'], ['/privacy', 'Privacy']].forEach((a, i) => {
      if (i) d.appendChild(document.createTextNode('  ·  '));
      const l = el('a', null, a[1]); l.href = a[0]; l.style.cssText = 'color:#d9bd68;text-decoration:none'; d.appendChild(l);
    });
    f.appendChild(d);
  }

  function reserve(item, nights, guests, totalPi, btn) { openBooking(item, nights, guests, totalPi, btn); }

  /* ---------- Country > city destinations with photos (Pexels, self-hosted WebP) ---------- */
  const COUNTRIES = [{ en: 'Türkiye', ar: 'تركيا', cities: [{"k":"istanbul","en":"Istanbul","ar":"إسطنبول","p":[{"a":"28-istanbul-1-480.webp","b":"27-istanbul-1-1200.webp","w":1200,"h":801,"t":"Cityscape of Istanbul with the View on Galata Tower","by":"Nesrin Öztürk","u":"https://www.pexels.com/photo/cityscape-of-istanbul-with-the-view-on-galata-tower-12122625/"},{"a":"30-istanbul-2-480.webp","b":"29-istanbul-2-1200.webp","w":1200,"h":746,"t":"Drone Shot of City Skyline under Cloudy Sky","by":"Özgür Sürmeli","u":"https://www.pexels.com/photo/drone-shot-of-city-skyline-under-cloudy-sky-11958968/"},{"a":"32-istanbul-3-480.webp","b":"31-istanbul-3-1200.webp","w":1200,"h":1800,"t":"Istanbul Cityscape with Bosphorus Bridge at Dusk","by":"Muhammed Şahin","u":"https://www.pexels.com/photo/istanbul-cityscape-with-bosphorus-bridge-at-dusk-34737531/"},{"a":"34-istanbul-4-480.webp","b":"33-istanbul-4-1200.webp","w":1200,"h":1800,"t":"Aerial View of Istanbul's Bosphorus and Cityscape","by":"Berna","u":"https://www.pexels.com/photo/aerial-view-of-istanbul-s-bosphorus-and-cityscape-28957808/"},{"a":"36-istanbul-5-480.webp","b":"35-istanbul-5-1200.webp","w":1200,"h":800,"t":"Istanbul Cityscape with Çamlıca Tower View","by":"Zülfü Demir","u":"https://www.pexels.com/photo/istanbul-cityscape-with-camlica-tower-view-40068115/"}]},{"k":"antalya","en":"Antalya","ar":"أنطاليا","p":[{"a":"4-antalya-1-480.webp","b":"3-antalya-1-1200.webp","w":1200,"h":800,"t":"Antalya Cityscape at Dusk Across the Sea","by":"Ahmet","u":"https://www.pexels.com/photo/antalya-cityscape-at-dusk-across-the-sea-30690755/"},{"a":"6-antalya-2-480.webp","b":"5-antalya-2-1200.webp","w":1200,"h":900,"t":"Coastal Cliffs and Cityscape in Antalya, Türkiye","by":"Yunus Terk","u":"https://www.pexels.com/photo/coastal-cliffs-and-cityscape-in-antalya-turkiye-39078259/"},{"a":"8-antalya-3-480.webp","b":"7-antalya-3-1200.webp","w":1200,"h":1600,"t":"Aerial View of Antalya Coastline at Day","by":"Afterglow","u":"https://www.pexels.com/photo/aerial-view-of-antalya-coastline-at-day-37793497/"},{"a":"10-antalya-4-480.webp","b":"9-antalya-4-1200.webp","w":1200,"h":801,"t":"Aerial View of Alanya City and Taurus Mountains","by":"Pho Tomass","u":"https://www.pexels.com/photo/aerial-view-of-alanya-city-and-taurus-mountains-33853256/"}]},{"k":"fethiye","en":"Fethiye","ar":"فتحية","p":[{"a":"22-fethiye-1-480.webp","b":"21-fethiye-1-1200.webp","w":1200,"h":800,"t":"Scenic View of Fethiye, Turkey Overlooking Aegean Sea","by":"Muzin Kahraman","u":"https://www.pexels.com/photo/scenic-view-of-fethiye-turkey-overlooking-aegean-sea-33466099/"},{"a":"24-fethiye-2-480.webp","b":"23-fethiye-2-1200.webp","w":1200,"h":798,"t":"Aerial View of the Shore in Oludeniz in Mugla Region, Turkey","by":"Ali Levlog","u":"https://www.pexels.com/photo/aerial-view-of-the-shore-in-oludeniz-in-mugla-region-turkey-17150969/"},{"a":"26-fethiye-3-480.webp","b":"25-fethiye-3-1200.webp","w":1200,"h":797,"t":"Aerial View of Oludeniz Beach in Fethiye","by":"Mahmut Yılmaz","u":"https://www.pexels.com/photo/aerial-view-of-oludeniz-beach-in-fethiye-39475568/"},{"a":"12-fethiye-4-480.webp","b":"11-fethiye-4-1200.webp","w":1200,"h":800,"t":"Aerial View of Fethiye Marina Filled with Boats","by":"Sami TÜRK","u":"https://www.pexels.com/photo/aerial-view-of-fethiye-marina-filled-with-boats-34129422/"},{"a":"14-fethiye-5-480.webp","b":"13-fethiye-5-1200.webp","w":1200,"h":1600,"t":"Breathtaking Aerial View of Ölüdeniz Beach, Türkiye","by":"Dudu Karaca","u":"https://www.pexels.com/photo/breathtaking-aerial-view-of-oludeniz-beach-turkiye-37426500/"}]},{"k":"izmir","en":"Izmir","ar":"إزمير","p":[{"a":"38-izmir-1-480.webp","b":"37-izmir-1-1200.webp","w":1200,"h":730,"t":"Panoramic View of Izmir Cityscape and Mountains","by":"Doğan Alpaslan Demir","u":"https://www.pexels.com/photo/panoramic-view-of-izmir-cityscape-and-mountains-38552603/"},{"a":"40-izmir-2-480.webp","b":"39-izmir-2-1200.webp","w":1200,"h":1800,"t":"Aerial View of Izmir Cityscape with Mountain Background","by":"Havvanur Akın","u":"https://www.pexels.com/photo/aerial-view-of-izmir-cityscape-with-mountain-background-34207737/"},{"a":"42-izmir-3-480.webp","b":"41-izmir-3-1200.webp","w":1200,"h":800,"t":"İzmir","by":"Ferhat Sezek","u":"https://www.pexels.com/photo/izmir-27419734/"},{"a":"44-izmir-4-480.webp","b":"43-izmir-4-1200.webp","w":1200,"h":800,"t":"View of Skyscrapers in Izmir, Turkey seen from the Sea","by":"","u":"https://www.pexels.com/photo/view-of-skyscrapers-in-izmir-turkey-seen-from-the-sea-14267679/"}]},{"k":"cappadocia","en":"Cappadocia","ar":"كابادوكيا","p":[{"a":"12-cappadocia-1-480.webp","b":"11-cappadocia-1-1200.webp","w":1200,"h":800,"t":"Stunning Landscapes of Cappadocia, Türkiye","by":"Cihan Çimen","u":"https://www.pexels.com/photo/stunning-landscapes-of-cappadocia-turkiye-34732692/"},{"a":"14-cappadocia-2-480.webp","b":"13-cappadocia-2-1200.webp","w":1200,"h":800,"t":"Aerial View of Göreme in Cappadocia, Turkey","by":"Hasan Yılmaz","u":"https://www.pexels.com/photo/aerial-view-of-goreme-in-cappadocia-turkey-34012265/"},{"a":"16-cappadocia-3-480.webp","b":"15-cappadocia-3-1200.webp","w":1200,"h":800,"t":"Landscape of Cappadocia with Uchisar Castle","by":"Mikhail Nilov","u":"https://www.pexels.com/photo/landscape-of-cappadocia-with-uchisar-castle-8321343/"},{"a":"18-cappadocia-4-480.webp","b":"17-cappadocia-4-1200.webp","w":1200,"h":800,"t":"Aerial View of Cappadocia's Unique Landscape","by":"","u":"https://www.pexels.com/photo/aerial-view-of-cappadocia-s-unique-landscape-37378759/"},{"a":"20-cappadocia-5-480.webp","b":"19-cappadocia-5-1200.webp","w":1200,"h":800,"t":"Aerial View of Goreme in Cappadocia, Turkey","by":"","u":"https://www.pexels.com/photo/aerial-view-of-goreme-in-cappadocia-turkey-14558156/"}]},{"k":"uzungol","en":"Uzungöl (Trabzon)","ar":"أوزونغول (طرابزون)","p":[{"a":"52-uzungol-1-480.webp","b":"51-uzungol-1-1200.webp","w":1200,"h":1800,"t":"Tranquil Uzungöl Lake Surrounded by Lush Forest in Trabzon","by":"Lidya Işık","u":"https://www.pexels.com/photo/tranquil-uzungol-lake-surrounded-by-lush-forest-in-trabzon-34148960/"},{"a":"54-uzungol-2-480.webp","b":"53-uzungol-2-1200.webp","w":1200,"h":2134,"t":"Aerial View of Uzungöl in Trabzon, Türkiye","by":"","u":"https://www.pexels.com/photo/aerial-view-of-uzungol-in-trabzon-turkiye-29512351/"},{"a":"56-uzungol-3-480.webp","b":"55-uzungol-3-1200.webp","w":1200,"h":795,"t":"Scenic Uzungol Village by Lake in Forest Mountain Valley","by":"Esra Kaya","u":"https://www.pexels.com/photo/scenic-uzungol-village-by-lake-in-forest-mountain-valley-27076572/"},{"a":"58-uzungol-4-480.webp","b":"57-uzungol-4-1200.webp","w":1200,"h":800,"t":"Snowy Lake Uzungöl in Winter Landscape","by":"İsmail Altın","u":"https://www.pexels.com/photo/snowy-lake-uzungol-in-winter-landscape-35701520/"},{"a":"60-uzungol-5-480.webp","b":"59-uzungol-5-1200.webp","w":1200,"h":800,"t":"Scenic View of Uzungöl Village in Trabzon, Türkiye","by":"","u":"https://www.pexels.com/photo/scenic-view-of-uzungol-village-in-trabzon-turkiye-38777190/"}]},{"k":"sapanca","en":"Sapanca (Sakarya)","ar":"سبانجا (سكاريا)","p":[{"a":"46-sapanca-1-480.webp","b":"45-sapanca-1-1200.webp","w":1200,"h":1599,"t":"Tranquil Lonely Boat on Foggy Sapanca Lake","by":"Tolga Ahmetler","u":"https://www.pexels.com/photo/tranquil-lonely-boat-on-foggy-sapanca-lake-35428555/"},{"a":"48-sapanca-2-480.webp","b":"47-sapanca-2-1200.webp","w":1200,"h":800,"t":"Serene Boat Ride on Foggy Lake in Türkiye","by":"Tolga Ahmetler","u":"https://www.pexels.com/photo/serene-boat-ride-on-foggy-lake-in-turkiye-35428558/"},{"a":"50-sapanca-3-480.webp","b":"49-sapanca-3-1200.webp","w":1200,"h":800,"t":"Scenic Autumn Landscape in Sakarya, Turkey","by":"Büşranur","u":"https://www.pexels.com/photo/scenic-autumn-landscape-in-sakarya-turkey-37271844/"},{"a":"36-sapanca-5-480.webp","b":"35-sapanca-5-1200.webp","w":1200,"h":1600,"t":"Serene Lake View in Sakarya, Türkiye","by":"İsmail ASLAN","u":"https://www.pexels.com/photo/serene-lake-view-in-sakarya-turkiye-28742650/"},{"a":"2-sapanca-6-480.webp","b":"1-sapanca-6-1200.webp","w":1200,"h":2131,"t":"Charming Lakeside House in Lush Sapanca","by":"Şevket Kazan","u":"https://www.pexels.com/photo/charming-lakeside-house-in-lush-sapanca-29908652/"},{"a":"4-sapanca-7-480.webp","b":"3-sapanca-7-1200.webp","w":1200,"h":1600,"t":"Picturesque Canal View in Sapanca, Turkey","by":"sevvalerol","u":"https://www.pexels.com/photo/picturesque-canal-view-in-sapanca-turkey-39050123/"}]}] },{"en":"United Arab Emirates","ar":"الإمارات","cities":[{"k":"dubai","en":"Dubai","ar":"دبي","p":[{"a":"1-dubai-1-480.webp","b":"2-dubai-1-1200.webp","w":1200,"h":691,"t":"Stunning Dubai Skyline Featuring Iconic Burj Khalifa · Free Stock Photo","by":"San Photography","u":"https://www.pexels.com/photo/stunning-dubai-skyline-featuring-iconic-burj-khalifa-35791378/"},{"a":"3-dubai-2-480.webp","b":"4-dubai-2-1200.webp","w":1200,"h":900,"t":"Stunning Dubai Skyline at Sunset with Burj Khalifa · Free Stock Photo","by":"Rasul Yarichev","u":"https://www.pexels.com/photo/stunning-dubai-skyline-at-sunset-with-burj-khalifa-36260007/"},{"a":"5-dubai-3-480.webp","b":"6-dubai-3-1200.webp","w":1200,"h":800,"t":"Skyline of Dubai featuring the Burj Khalifa · Free Stock Photo","by":"Ilana Gurshman","u":"https://www.pexels.com/photo/skyline-of-dubai-featuring-the-burj-khalifa-37172827/"},{"a":"7-dubai-4-480.webp","b":"8-dubai-4-1200.webp","w":1200,"h":800,"t":"Dubai Skyline at Sunset Featuring Burj Khalifa · Free Stock Photo","by":"Emre Koşak","u":"https://www.pexels.com/photo/dubai-skyline-at-sunset-featuring-burj-khalifa-36325070/"}]},{"k":"abudhabi","en":"Abu Dhabi","ar":"أبوظبي","p":[{"a":"9-abudhabi-1-480.webp","b":"10-abudhabi-1-1200.webp","w":1200,"h":800,"t":"Sheikh Zayed Grand Mosque in Abu Dhabi in UAE · Free Stock Photo","by":"Jackson Jacob","u":"https://www.pexels.com/photo/sheikh-zayed-grand-mosque-in-abu-dhabi-in-uae-20584925/"},{"a":"11-abudhabi-2-480.webp","b":"12-abudhabi-2-1200.webp","w":1200,"h":900,"t":"Sheikh Zayed Grand Mosque in Abu Dhabi · Free Stock Photo","by":"MAMADO UAE","u":"https://www.pexels.com/photo/sheikh-zayed-grand-mosque-in-abu-dhabi-29542599/"},{"a":"13-abudhabi-3-480.webp","b":"14-abudhabi-3-1200.webp","w":1200,"h":900,"t":"Sheikh Zayed Grand Mosque under Blue Skies · Free Stock Photo","by":"Frosa Katsis","u":"https://www.pexels.com/photo/sheikh-zayed-grand-mosque-under-blue-skies-35682044/"},{"a":"15-abudhabi-4-480.webp","b":"16-abudhabi-4-1200.webp","w":1200,"h":800,"t":"Sheikh Zayed Grand Mosque Reflected in Tranquil Pond · Free Stock Photo","by":"Akbar Tarakai","u":"https://www.pexels.com/photo/sheikh-zayed-grand-mosque-reflected-in-tranquil-pond-35725966/"}]}]},{"en":"Egypt","ar":"مصر","cities":[{"k":"giza","en":"Giza & Cairo","ar":"الجيزة والقاهرة","p":[{"a":"17-giza-1-480.webp","b":"18-giza-1-1200.webp","w":1200,"h":800,"t":"Pyramids of Giza at Sunset in Egypt · Free Stock Photo","by":"Sefa Demirtaş","u":"https://www.pexels.com/photo/pyramids-of-giza-at-sunset-in-egypt-38290618/"},{"a":"19-giza-2-480.webp","b":"20-giza-2-1200.webp","w":1200,"h":900,"t":"Stunning view of the Pyramids of Giza in Egypt · Free Stock Photo","by":"Catherine Harding Wiltshire","u":"https://www.pexels.com/photo/stunning-view-of-the-pyramids-of-giza-in-egypt-35709963/"},{"a":"21-giza-3-480.webp","b":"22-giza-3-1200.webp","w":1200,"h":800,"t":"Iconic View of the Great Pyramids of Giza · Free Stock Photo","by":"Tito Zzzz","u":"https://www.pexels.com/photo/iconic-view-of-the-great-pyramids-of-giza-35549794/"},{"a":"23-giza-4-480.webp","b":"24-giza-4-1200.webp","w":1200,"h":900,"t":"Iconic View of Giza Pyramids in Egypt · Free Stock Photo","by":"Pexels contributor","u":"https://www.pexels.com/photo/iconic-view-of-giza-pyramids-in-egypt-37662644/"}]},{"k":"luxor","en":"Luxor","ar":"الأقصر","p":[{"a":"25-luxor-1-480.webp","b":"26-luxor-1-1200.webp","w":1200,"h":1798,"t":"Pillars in Karnak Temple Complex, Luxor, Egypt · Free Stock Photo","by":"Diego F. Parra","u":"https://www.pexels.com/photo/pillars-in-karnak-temple-complex-luxor-egypt-15187798/"},{"a":"27-luxor-2-480.webp","b":"28-luxor-2-1200.webp","w":1200,"h":800,"t":"Monuments in Karnak Temple Complex in Luxor, Egypt · Free Stock Photo","by":"AXP Photography","u":"https://www.pexels.com/photo/monuments-in-karnak-temple-complex-in-luxor-egypt-18934722/"},{"a":"29-luxor-3-480.webp","b":"30-luxor-3-1200.webp","w":1200,"h":1436,"t":"Ancient Karnak Temple Columns in Egypt · Free Stock Photo","by":"AHAD HASAN","u":"https://www.pexels.com/photo/ancient-karnak-temple-columns-in-egypt-33169865/"},{"a":"31-luxor-4-480.webp","b":"32-luxor-4-1200.webp","w":1200,"h":1594,"t":"Karnak Temple Obelisk in Luxor, Egypt · Free Stock Photo","by":"Alexey K.","u":"https://www.pexels.com/photo/karnak-temple-obelisk-in-luxor-egypt-36336675/"}]},{"k":"aswan","en":"Aswan","ar":"أسوان","p":[{"a":"33-aswan-1-480.webp","b":"34-aswan-1-1200.webp","w":1200,"h":800,"t":"Scenic View of the Nile River in Aswan, Egypt · Free Stock Photo","by":"Tito Zzzz","u":"https://www.pexels.com/photo/scenic-view-of-the-nile-river-in-aswan-egypt-35556385/"},{"a":"35-aswan-2-480.webp","b":"36-aswan-2-1200.webp","w":1200,"h":801,"t":"Boats in Sea · Free Stock Photo","by":"Diego F. Parra","u":"https://www.pexels.com/photo/boats-in-sea-15131486/"},{"a":"37-aswan-3-480.webp","b":"38-aswan-3-1200.webp","w":1200,"h":800,"t":"A sailboat on the nile river in egypt · Free Stock Photo","by":"Osama Hamed","u":"https://www.pexels.com/photo/a-sailboat-on-the-nile-river-in-egypt-27730261/"},{"a":"39-aswan-4-480.webp","b":"40-aswan-4-1200.webp","w":1200,"h":800,"t":"Ancient Temple by the River in Egypt · Free Stock Photo","by":"AXP Photography","u":"https://www.pexels.com/photo/ancient-temple-by-the-river-in-egypt-18934581/"}]}]},{"en":"Greece","ar":"اليونان","cities":[{"k":"santorini","en":"Santorini","ar":"سانتوريني","p":[{"a":"41-santorini-1-480.webp","b":"42-santorini-1-1200.webp","w":1200,"h":800,"t":"Santorini, Greece · Free Stock Photo","by":"jimmy teoh","u":"https://www.pexels.com/photo/santorini-greece-1010648/"},{"a":"43-santorini-2-480.webp","b":"44-santorini-2-1200.webp","w":1200,"h":800,"t":"Scenic View of Oia, Santorini's Iconic Architecture · Free Stock Photo","by":"Wojciech Wyszkowski","u":"https://www.pexels.com/photo/scenic-view-of-oia-santorini-s-iconic-architecture-38464182/"},{"a":"45-santorini-3-480.webp","b":"46-santorini-3-1200.webp","w":1200,"h":800,"t":"Scenic View of Santorini's Iconic White Architecture · Free Stock Photo","by":"Wojciech Wyszkowski","u":"https://www.pexels.com/photo/scenic-view-of-santorini-s-iconic-white-architecture-38448178/"},{"a":"47-santorini-4-480.webp","b":"48-santorini-4-1200.webp","w":1200,"h":800,"t":"Seaside Village of Oia on a Mountainside at Dusk · Free Stock Photo","by":"AXP Photography","u":"https://www.pexels.com/photo/seaside-village-of-oia-on-a-mountainside-at-dusk-18774885/"}]},{"k":"athens","en":"Athens","ar":"أثينا","p":[{"a":"49-athens-1-480.webp","b":"50-athens-1-1200.webp","w":1200,"h":800,"t":"Historic Parthenon Temple at Acropolis, Athens · Free Stock Photo","by":"Irina Nesterenko","u":"https://www.pexels.com/photo/historic-parthenon-temple-at-acropolis-athens-33590031/"},{"a":"51-athens-2-480.webp","b":"52-athens-2-1200.webp","w":1200,"h":801,"t":"Parthenon Ancient Temple on Acropolis · Free Stock Photo","by":"Diego F. Parra","u":"https://www.pexels.com/photo/parthenon-ancient-temple-on-acropolis-15238798/"},{"a":"53-athens-3-480.webp","b":"54-athens-3-1200.webp","w":1200,"h":800,"t":"Parthenon in Athens, Greece under Clear Sky · Free Stock Photo","by":"K","u":"https://www.pexels.com/photo/parthenon-in-athens-greece-under-clear-sky-37844401/"},{"a":"55-athens-4-480.webp","b":"56-athens-4-1200.webp","w":1200,"h":800,"t":"Temple of Athena Nike on Acropolis · Free Stock Photo","by":"Uiliam Nörnberg","u":"https://www.pexels.com/photo/the-parthenon-in-athens-greece-28300842/"}]},{"k":"mykonos","en":"Mykonos","ar":"ميكونوس","p":[{"a":"57-mykonos-1-480.webp","b":"58-mykonos-1-1200.webp","w":1200,"h":798,"t":"Windmills of Mykonos · Free Stock Photo","by":"Xavier Messina","u":"https://www.pexels.com/photo/windmills-of-mykonos-24449030/"},{"a":"59-mykonos-2-480.webp","b":"60-mykonos-2-1200.webp","w":1200,"h":900,"t":"Iconic Windmills of Mykonos, Greece in Summer · Free Stock Photo","by":"Design Diva","u":"https://www.pexels.com/photo/iconic-windmills-of-mykonos-greece-in-summer-33728172/"},{"a":"61-mykonos-3-480.webp","b":"62-mykonos-3-1200.webp","w":1200,"h":800,"t":"White Windmills on Mykonos, Greece · Free Stock Photo","by":"ΧΡΗΣΤΟΣ ΜΙΧΑΛΑΙΝΑΣ","u":"https://www.pexels.com/photo/white-windmills-on-mykonos-greece-15455523/"},{"a":"63-mykonos-4-480.webp","b":"64-mykonos-4-1200.webp","w":1200,"h":900,"t":"Sunset View of Mykonos Windmill and Cruise Ship · Free Stock Photo","by":"Frosa Katsis","u":"https://www.pexels.com/photo/sunset-view-of-mykonos-windmill-and-cruise-ship-37613803/"}]}]},{"en":"Japan","ar":"اليابان","cities":[{"k":"tokyo","en":"Tokyo","ar":"طوكيو","p":[{"a":"65-tokyo-1-480.webp","b":"66-tokyo-1-1200.webp","w":1200,"h":797,"t":"Expansive Cityscape View of Tokyo Skyline · Free Stock Photo","by":"Artem Zhukov","u":"https://www.pexels.com/photo/expansive-cityscape-view-of-tokyo-skyline-31344755/"},{"a":"67-tokyo-2-480.webp","b":"68-tokyo-2-1200.webp","w":1200,"h":676,"t":"Cityscape of Tokyo in Japan · Free Stock Photo","by":"Rin Gakusho","u":"https://www.pexels.com/photo/cityscape-of-tokyo-in-japan-20378132/"},{"a":"69-tokyo-3-480.webp","b":"70-tokyo-3-1200.webp","w":1200,"h":800,"t":"Tokyo Skyline and Rainbow Bridge at Night · Free Stock Photo","by":"Andrea De Santis","u":"https://www.pexels.com/photo/tokyo-skyline-and-rainbow-bridge-at-night-31100419/"},{"a":"71-tokyo-4-480.webp","b":"72-tokyo-4-1200.webp","w":1200,"h":1800,"t":"Tokyo Skyline with Iconic Tokyo Tower · Free Stock Photo","by":"Emiliano Lara","u":"https://www.pexels.com/photo/tokyo-skyline-with-iconic-tokyo-tower-35896313/"}]},{"k":"kyoto","en":"Kyoto","ar":"كيوتو","p":[{"a":"73-kyoto-1-480.webp","b":"74-kyoto-1-1200.webp","w":1200,"h":1678,"t":"Kiyomizu-dera Temple Pagoda in Kyoto, Japan · Free Stock Photo","by":"Travel with Lenses","u":"https://www.pexels.com/photo/kiyomizu-dera-temple-pagoda-in-kyoto-japan-31193861/"},{"a":"75-kyoto-2-480.webp","b":"76-kyoto-2-1200.webp","w":1200,"h":1600,"t":"Traditional Pagoda in Kyoto's Kiyomizu-dera Temple · Free Stock Photo","by":"Mark Wade","u":"https://www.pexels.com/photo/traditional-pagoda-in-kyoto-s-kiyomizu-dera-temple-31255860/"},{"a":"77-kyoto-3-480.webp","b":"78-kyoto-3-1200.webp","w":1200,"h":1600,"t":"Kiyomizu-dera Pagoda in Kyoto, Japan · Free Stock Photo","by":"Erlan Shatmanov","u":"https://www.pexels.com/photo/kiyomizu-dera-pagoda-in-kyoto-japan-38586363/"},{"a":"79-kyoto-4-480.webp","b":"80-kyoto-4-1200.webp","w":1200,"h":851,"t":"A Temple Surrounded by Trees Under the Blue Sky · Free Stock Photo","by":"kuremo photos","u":"https://www.pexels.com/photo/a-temple-surrounded-by-trees-under-the-blue-sky-8660222/"}]},{"k":"osaka","en":"Osaka","ar":"أوساكا","p":[{"a":"81-osaka-1-480.webp","b":"82-osaka-1-1200.webp","w":1200,"h":800,"t":"Osaka Castle · Free Stock Photo","by":"Satoshi Hirayama","u":"https://www.pexels.com/photo/osaka-castle-4058521/"},{"a":"83-osaka-2-480.webp","b":"84-osaka-2-1200.webp","w":1200,"h":900,"t":"Majestic View of Historic Osaka Castle · Free Stock Photo","by":"Francesco Albanese","u":"https://www.pexels.com/photo/majestic-view-of-historic-osaka-castle-31486579/"},{"a":"85-osaka-3-480.webp","b":"86-osaka-3-1200.webp","w":1200,"h":801,"t":"Serene Reflection of Osaka Castle at Sunset · Free Stock Photo","by":"Luke Lawreszuk","u":"https://www.pexels.com/photo/serene-reflection-of-osaka-castle-at-sunset-35876862/"},{"a":"87-osaka-4-480.webp","b":"88-osaka-4-1200.webp","w":1200,"h":1264,"t":"Osaka Castle Main Tower, Osaka, Japan  · Free Stock Photo","by":"teyi 徐","u":"https://www.pexels.com/photo/osaka-castle-main-tower-osaka-japan-16636148/"}]}]},{"en":"Thailand","ar":"تايلاند","cities":[{"k":"bangkok","en":"Bangkok","ar":"بانكوك","p":[{"a":"89-bangkok-1-480.webp","b":"90-bangkok-1-1200.webp","w":1200,"h":797,"t":"Stunning View of Wat Arun Temple in Bangkok · Free Stock Photo","by":"Meaw Zara","u":"https://www.pexels.com/photo/stunning-view-of-wat-arun-temple-in-bangkok-28969346/"},{"a":"91-bangkok-2-480.webp","b":"92-bangkok-2-1200.webp","w":1200,"h":675,"t":"Wat Arun Temple in Bangkok · Free Stock Photo","by":"phiraphon srithakae","u":"https://www.pexels.com/photo/wat-arun-temple-in-bangkok-20680212/"},{"a":"93-bangkok-3-480.webp","b":"94-bangkok-3-1200.webp","w":1200,"h":1600,"t":"Wat Arun Temple in Bangkok · Free Stock Photo","by":"Sai zainalin ZN","u":"https://www.pexels.com/photo/wat-arun-temple-in-bangkok-20021403/"},{"a":"95-bangkok-4-480.webp","b":"96-bangkok-4-1200.webp","w":1200,"h":800,"t":"The Wat Arun by the Chao Phraya River During Sunset · Free Stock Photo","by":"Maksim Romashkin","u":"https://www.pexels.com/photo/the-wat-arun-by-the-chao-phraya-river-during-sunset-11104872/"}]},{"k":"phuket","en":"Phuket","ar":"بوكيت","p":[{"a":"97-phuket-1-480.webp","b":"98-phuket-1-1200.webp","w":1200,"h":800,"t":"Serene Sandy Beach with Ocean View in Phuket · Free Stock Photo","by":"Fernando B M","u":"https://www.pexels.com/photo/serene-sandy-beach-with-ocean-view-in-phuket-29437727/"},{"a":"99-phuket-2-480.webp","b":"100-phuket-2-1200.webp","w":1200,"h":1600,"t":"Tropical Beach in Phuket, Thailand with Scenic Views · Free Stock Photo","by":"anmarinina","u":"https://www.pexels.com/photo/tropical-beach-in-phuket-thailand-with-scenic-views-36687407/"},{"a":"101-phuket-3-480.webp","b":"102-phuket-3-1200.webp","w":1200,"h":800,"t":"People on Beach · Free Stock Photo","by":"Vladyslav Dushenkovsky","u":"https://www.pexels.com/photo/people-on-beach-4089905/"},{"a":"103-phuket-4-480.webp","b":"104-phuket-4-1200.webp","w":1200,"h":675,"t":"Aerial View of Patong Beach, Phuket, Thailand · Free Stock Photo","by":"Pimon Kumsri","u":"https://www.pexels.com/photo/aerial-view-of-patong-beach-phuket-thailand-39550233/"}]},{"k":"chiangmai","en":"Chiang Mai","ar":"شيانغ ماي","p":[{"a":"105-chiangmai-1-480.webp","b":"106-chiangmai-1-1200.webp","w":1200,"h":1798,"t":"Wat Chiang Man Thai Buddhist Temple · Free Stock Photo","by":"Gije Cho","u":"https://www.pexels.com/photo/wat-chiang-man-thai-buddhist-temple-16986823/"},{"a":"107-chiangmai-2-480.webp","b":"108-chiangmai-2-1200.webp","w":1200,"h":801,"t":"Wat Chiang Man in Summer · Free Stock Photo","by":"Gije Cho","u":"https://www.pexels.com/photo/wat-chiang-man-in-summer-16986827/"},{"a":"109-chiangmai-3-480.webp","b":"110-chiangmai-3-1200.webp","w":1200,"h":801,"t":"Wat Saen Muang Ma Luang in Chiang Mai, Thailand  · Free Stock Photo","by":"Gije Cho","u":"https://www.pexels.com/photo/wat-saen-muang-ma-luang-in-chiang-mai-thailand-16986825/"},{"a":"111-chiangmai-4-480.webp","b":"112-chiangmai-4-1200.webp","w":1200,"h":801,"t":"Wat Saen Muang Ma Luang in Chiang Mai, Thailand · Free Stock Photo","by":"Gije Cho","u":"https://www.pexels.com/photo/wat-saen-muang-ma-luang-in-chiang-mai-thailand-16986828/"}]}]},{"en":"United Kingdom","ar":"المملكة المتحدة","cities":[{"k":"london","en":"London","ar":"لندن","p":[{"a":"113-london-1-480.webp","b":"114-london-1-1200.webp","w":1200,"h":1600,"t":"Big Ben and Westminster Bridge in London · Free Stock Photo","by":"Mingyang LIU","u":"https://www.pexels.com/photo/big-ben-and-westminster-bridge-in-london-28684164/"},{"a":"115-london-2-480.webp","b":"116-london-2-1200.webp","w":1200,"h":900,"t":"London Tower Bridge · Free Stock Photo","by":"SevenStorm JUHASZIMRUS","u":"https://www.pexels.com/photo/london-tower-bridge-575410/"},{"a":"117-london-3-480.webp","b":"118-london-3-1200.webp","w":1200,"h":800,"t":"Westminster Bridge at Dusk with the Elizabeth Tower in the Background · Free Stock Photo","by":"Igor Passchier","u":"https://www.pexels.com/photo/westminster-bridge-at-dusk-with-the-elizabeth-tower-in-the-background-16634927/"},{"a":"119-london-4-480.webp","b":"120-london-4-1200.webp","w":1200,"h":800,"t":"Tower Bridge with London in the Background · Free Stock Photo","by":"Benni Fish","u":"https://www.pexels.com/photo/tower-bridge-with-london-in-the-background-24739980/"}]},{"k":"edinburgh","en":"Edinburgh","ar":"إدنبرة","p":[{"a":"121-edinburgh-1-480.webp","b":"122-edinburgh-1-1200.webp","w":1200,"h":800,"t":"Edinburgh Castle in Autumn with Foliage · Free Stock Photo","by":"Ludovic Delot","u":"https://www.pexels.com/photo/edinburgh-castle-in-autumn-with-foliage-40979346/"},{"a":"123-edinburgh-2-480.webp","b":"124-edinburgh-2-1200.webp","w":1200,"h":800,"t":"Majestic View of Edinburgh Castle in Scotland · Free Stock Photo","by":"A G","u":"https://www.pexels.com/photo/majestic-view-of-edinburgh-castle-in-scotland-39102845/"},{"a":"125-edinburgh-3-480.webp","b":"126-edinburgh-3-1200.webp","w":1200,"h":799,"t":"Edinburgh Castle in Scotland · Free Stock Photo","by":"Rosa Stone","u":"https://www.pexels.com/photo/edinburgh-castle-in-scotland-21235066/"},{"a":"127-edinburgh-4-480.webp","b":"128-edinburgh-4-1200.webp","w":1200,"h":800,"t":"Historic Edinburgh Castle on Castle Rock · Free Stock Photo","by":"Frederick Adegoke Snr.","u":"https://www.pexels.com/photo/historic-edinburgh-castle-on-castle-rock-38221583/"}]},{"k":"bath","en":"Bath","ar":"باث","p":[{"a":"129-bath-1-480.webp","b":"130-bath-1-1200.webp","w":1200,"h":900,"t":"Roman Baths in Bath, England - Architectural Marvel · Free Stock Photo","by":"Liam Hoban Thrush","u":"https://www.pexels.com/photo/roman-baths-in-bath-england-architectural-marvel-32963833/"},{"a":"131-bath-2-480.webp","b":"132-bath-2-1200.webp","w":1200,"h":1600,"t":"Historic Bath Architecture at Sunset · Free Stock Photo","by":"Jimmyk photos","u":"https://www.pexels.com/photo/historic-bath-architecture-at-sunset-40063385/"},{"a":"133-bath-3-480.webp","b":"134-bath-3-1200.webp","w":1200,"h":1813,"t":"Old temple facade reflecting in Roman Baths in England · Free Stock Photo","by":"Rachel Claire","u":"https://www.pexels.com/photo/old-temple-facade-reflecting-in-roman-baths-in-england-4577651/"},{"a":"135-bath-4-480.webp","b":"136-bath-4-1200.webp","w":1200,"h":800,"t":"The Abbey Church of Saint Peter and Saint Paul in England · Free Stock Photo","by":"Marvin Sacdalan","u":"https://www.pexels.com/photo/the-abbey-church-of-saint-peter-and-saint-paul-in-england-13020674/"}]}]},{"en":"United States","ar":"الولايات المتحدة","cities":[{"k":"newyork","en":"New York","ar":"نيويورك","p":[{"a":"137-newyork-1-480.webp","b":"138-newyork-1-1200.webp","w":1200,"h":800,"t":"Manhattan Skyline with the Empire State Building · Free Stock Photo","by":"Craig Adderley","u":"https://www.pexels.com/photo/manhattan-skyline-with-the-empire-state-building-6716427/"},{"a":"139-newyork-2-480.webp","b":"140-newyork-2-1200.webp","w":1200,"h":800,"t":"The New York Skyline  · Free Stock Photo","by":"Brendon Spring","u":"https://www.pexels.com/photo/the-new-york-skyline-8543160/"},{"a":"141-newyork-3-480.webp","b":"142-newyork-3-1200.webp","w":1200,"h":795,"t":"The Manhattan Skyline in New York City, United States of America · Free Stock Photo","by":"Evelyn Carvajal","u":"https://www.pexels.com/photo/the-manhattan-skyline-in-new-york-city-united-states-of-america-11013576/"},{"a":"143-newyork-4-480.webp","b":"144-newyork-4-1200.webp","w":1200,"h":800,"t":"Aerial View of Manhattan Skyline in New York City · Free Stock Photo","by":"Almir reis","u":"https://www.pexels.com/photo/aerial-view-of-manhattan-skyline-in-new-york-city-29029111/"}]},{"k":"sanfrancisco","en":"San Francisco","ar":"سان فرانسيسكو","p":[{"a":"145-sanfrancisco-1-480.webp","b":"146-sanfrancisco-1-1200.webp","w":1200,"h":800,"t":"The Golden Gate Bridge in San Francisco California · Free Stock Photo","by":"Robert So","u":"https://www.pexels.com/photo/the-golden-gate-bridge-in-san-francisco-california-11822961/"},{"a":"147-sanfrancisco-2-480.webp","b":"148-sanfrancisco-2-1200.webp","w":1200,"h":800,"t":"Golden Gate Bridge San Francisco California · Free Stock Photo","by":"KEHN HERMANO","u":"https://www.pexels.com/photo/golden-gate-bridge-san-francisco-california-7148917/"},{"a":"149-sanfrancisco-3-480.webp","b":"150-sanfrancisco-3-1200.webp","w":1200,"h":675,"t":"Golden Gate Bridge in San Francisco · Free Stock Photo","by":"Mylo Kaye","u":"https://www.pexels.com/photo/golden-gate-bridge-in-san-francisco-20129037/"},{"a":"151-sanfrancisco-4-480.webp","b":"152-sanfrancisco-4-1200.webp","w":1200,"h":674,"t":"Aerial View of Golden Gate Bridge San Francisco California · Free Stock Photo","by":"K","u":"https://www.pexels.com/photo/aerial-view-of-golden-gate-bridge-san-francisco-california-11815996/"}]},{"k":"grandcanyon","en":"Grand Canyon","ar":"جراند كانيون","p":[{"a":"153-grandcanyon-1-480.webp","b":"154-grandcanyon-1-1200.webp","w":1200,"h":800,"t":"Grand Canyon Arizona Desert Landscape View · Free Stock Photo","by":"Andres Daza","u":"https://www.pexels.com/photo/grand-canyon-arizona-desert-landscape-view-29476046/"},{"a":"155-grandcanyon-2-480.webp","b":"156-grandcanyon-2-1200.webp","w":1200,"h":800,"t":"Stunning View of the Grand Canyon in Arizona · Free Stock Photo","by":"Lindsey Willard","u":"https://www.pexels.com/photo/stunning-view-of-the-grand-canyon-in-arizona-38207134/"},{"a":"157-grandcanyon-3-480.webp","b":"158-grandcanyon-3-1200.webp","w":1200,"h":757,"t":"Landscape of the Grand Canyon at Sunset, Arizona, United States · Free Stock Photo","by":"Guy Seela","u":"https://www.pexels.com/photo/landscape-of-the-grand-canyon-at-sunset-arizona-united-states-16264306/"},{"a":"159-grandcanyon-4-480.webp","b":"160-grandcanyon-4-1200.webp","w":1200,"h":800,"t":"View of a Canyon · Free Stock Photo","by":"Angelica Reyn","u":"https://www.pexels.com/photo/view-of-a-canyon-12293439/"}]}]},{"en":"Germany","ar":"ألمانيا","cities":[{"k":"berlin","en":"Berlin","ar":"برلين","p":[{"a":"161-berlin-1-480.webp","b":"162-berlin-1-1200.webp","w":1200,"h":1200,"t":"Brandenburg Gate in Berlin, Germany · Free Stock Photo","by":"Jean Marc Bonnel","u":"https://www.pexels.com/photo/brandenburg-gate-in-berlin-germany-35404607/"},{"a":"163-berlin-2-480.webp","b":"164-berlin-2-1200.webp","w":1200,"h":900,"t":"Iconic Brandenburg Gate in Berlin, Germany · Free Stock Photo","by":"Mohamed B.","u":"https://www.pexels.com/photo/iconic-brandenburg-gate-in-berlin-germany-33661110/"},{"a":"165-berlin-3-480.webp","b":"166-berlin-3-1200.webp","w":1200,"h":800,"t":"Brandenburg Gate in Berlin, Iconic Landmark · Free Stock Photo","by":"Claudia Solano","u":"https://www.pexels.com/photo/brandenburg-gate-in-berlin-iconic-landmark-37120347/"},{"a":"167-berlin-4-480.webp","b":"168-berlin-4-1200.webp","w":1200,"h":956,"t":"Brandenburg Gate in Golden Evening Light · Free Stock Photo","by":"Emre Ozyemisci","u":"https://www.pexels.com/photo/brandenburg-gate-in-golden-evening-light-32239604/"}]},{"k":"munich","en":"Munich","ar":"ميونخ","p":[{"a":"169-munich-1-480.webp","b":"170-munich-1-1200.webp","w":1200,"h":800,"t":"Panorama of Marienplatz · Free Stock Photo","by":"Andrey Omelyanchuk","u":"https://www.pexels.com/photo/panorama-of-marienplatz-4074126/"},{"a":"171-munich-2-480.webp","b":"172-munich-2-1200.webp","w":1200,"h":1600,"t":"Aerial View of Munich's Marienplatz in Summer · Free Stock Photo","by":"Marlon Castor","u":"https://www.pexels.com/photo/aerial-view-of-munich-s-marienplatz-in-summer-39105195/"},{"a":"173-munich-3-480.webp","b":"174-munich-3-1200.webp","w":1200,"h":800,"t":"Aerial View of Marienplatz and New Town Hall in Munich · Free Stock Photo","by":"Ehsan Haque","u":"https://www.pexels.com/photo/aerial-view-of-marienplatz-and-new-town-hall-in-munich-30944546/"},{"a":"175-munich-4-480.webp","b":"176-munich-4-1200.webp","w":1200,"h":2133,"t":"Historic Architecture of Marienplatz, Munich · Free Stock Photo","by":"Ravjot Singh","u":"https://www.pexels.com/photo/historic-architecture-of-marienplatz-munich-33595115/"}]},{"k":"neuschwanstein","en":"Neuschwanstein","ar":"نويشفانشتاين","p":[{"a":"177-neuschwanstein-1-480.webp","b":"178-neuschwanstein-1-1200.webp","w":1200,"h":675,"t":"Neuschwanstein Castle, Bavaria, Germany · Free Stock Photo","by":"Lena Pielke","u":"https://www.pexels.com/photo/neuschwanstein-castle-bavaria-germany-4963634/"},{"a":"179-neuschwanstein-2-480.webp","b":"180-neuschwanstein-2-1200.webp","w":1200,"h":800,"t":"Neuschwanstein Castle Under Blue Sky  · Free Stock Photo","by":"Timo Volz","u":"https://www.pexels.com/photo/neuschwanstein-castle-under-blue-sky-13538477/"},{"a":"181-neuschwanstein-3-480.webp","b":"182-neuschwanstein-3-1200.webp","w":1200,"h":675,"t":"Neuschwanstein Castle in Schwangau, Germany · Free Stock Photo","by":"Victor Martinez","u":"https://www.pexels.com/photo/neuschwanstein-castle-in-schwangau-germany-14190653/"},{"a":"183-neuschwanstein-4-480.webp","b":"184-neuschwanstein-4-1200.webp","w":1200,"h":1500,"t":"Drone Shot of Neuschwanstein Castle · Free Stock Photo","by":"Justus Menke","u":"https://www.pexels.com/photo/drone-shot-of-neuschwanstein-castle-5213084/"}]}]},{"en":"Maldives","ar":"المالديف","cities":[{"k":"maldives","en":"Overwater Villas","ar":"فلل فوق الماء","p":[{"a":"185-maldives-1-480.webp","b":"186-maldives-1-1200.webp","w":1200,"h":900,"t":"Luxury Overwater Villas in Maldives at Sunset · Free Stock Photo","by":"Khitz Cabrera","u":"https://www.pexels.com/photo/luxury-overwater-villas-in-maldives-at-sunset-38530165/"},{"a":"187-maldives-2-480.webp","b":"188-maldives-2-1200.webp","w":1200,"h":675,"t":"Wooden Villas Along the Beach  · Free Stock Photo","by":"Ibrahim Bennett","u":"https://www.pexels.com/photo/wooden-villas-along-the-beach-10072847/"},{"a":"189-maldives-3-480.webp","b":"190-maldives-3-1200.webp","w":1200,"h":800,"t":"Bird's Eye View of Maldives Beach Resort · Free Stock Photo","by":"Asad Photo Maldives","u":"https://www.pexels.com/photo/bird-s-eye-view-of-maldives-beach-resort-9215867/"},{"a":"191-maldives-4-480.webp","b":"192-maldives-4-1200.webp","w":1200,"h":674,"t":"Villas located above sea water near boardwalk · Free Stock Photo","by":"Tholaal Mohamed","u":"https://www.pexels.com/photo/villas-located-above-sea-water-near-boardwalk-7832611/"}]},{"k":"male","en":"Atolls & Lagoons","ar":"الجزر والبحيرات","p":[{"a":"193-male-1-480.webp","b":"194-male-1-1200.webp","w":1200,"h":799,"t":"Stunning Aerial View of Maldives Lagoon · Free Stock Photo","by":"Asad Photo Maldives","u":"https://www.pexels.com/photo/stunning-aerial-view-of-maldives-lagoon-28859945/"},{"a":"195-male-2-480.webp","b":"196-male-2-1200.webp","w":1200,"h":674,"t":"Calm turquoise sea with island · Free Stock Photo","by":"Maahid Photos","u":"https://www.pexels.com/photo/calm-turquoise-sea-with-island-3927040/"},{"a":"197-male-3-480.webp","b":"198-male-3-1200.webp","w":1200,"h":799,"t":"A Photo Of Island Reef Of A Surrounding Lagoon · Free Stock Photo","by":"Asad Photo Maldives","u":"https://www.pexels.com/photo/a-photo-of-island-reef-of-a-surrounding-lagoon-3601450/"},{"a":"199-male-4-480.webp","b":"200-male-4-1200.webp","w":1200,"h":799,"t":"Aerial Photography of a Beautiful Island · Free Stock Photo","by":"Mikhail Nilov","u":"https://www.pexels.com/photo/aerial-photography-of-a-beautiful-island-8356060/"}]}]},{"en":"Indonesia","ar":"إندونيسيا","cities":[{"k":"bali","en":"Bali","ar":"بالي","p":[{"a":"201-bali-1-480.webp","b":"202-bali-1-1200.webp","w":1200,"h":1800,"t":"Scenic View of Bali Temple and Reflection · Free Stock Photo","by":"Evert jan Hoek","u":"https://www.pexels.com/photo/scenic-view-of-bali-temple-and-reflection-36832125/"},{"a":"203-bali-2-480.webp","b":"204-bali-2-1200.webp","w":1200,"h":900,"t":"Breathtaking View of Uluwatu Temple in Bali · Free Stock Photo","by":"Tom Fisk","u":"https://www.pexels.com/photo/breathtaking-view-of-uluwatu-temple-in-bali-36653750/"},{"a":"205-bali-3-480.webp","b":"206-bali-3-1200.webp","w":1200,"h":800,"t":"Ulun Danu Beratan Temple in Bali during Rain · Free Stock Photo","by":"Сергей Сергеев","u":"https://www.pexels.com/photo/ulun-danu-beratan-temple-in-bali-during-rain-35156152/"},{"a":"207-bali-4-480.webp","b":"208-bali-4-1200.webp","w":1200,"h":800,"t":"Rice Terraces · Free Stock Photo","by":"Guillaume Meurice","u":"https://www.pexels.com/photo/rice-terraces-1005473/"}]},{"k":"borobudur","en":"Borobudur","ar":"بوروبودور","p":[{"a":"209-borobudur-1-480.webp","b":"210-borobudur-1-1200.webp","w":1200,"h":800,"t":"Borobudur Buddhist Temple  · Free Stock Photo","by":"Mike van Schoonderwalt","u":"https://www.pexels.com/photo/borobudur-buddhist-temple-5505474/"},{"a":"211-borobudur-2-480.webp","b":"212-borobudur-2-1200.webp","w":1200,"h":900,"t":"Borobudur Temple: Ancient Buddhist Site in Java · Free Stock Photo","by":"Giant Asparagus","u":"https://www.pexels.com/photo/borobudur-temple-ancient-buddhist-site-in-java-38327413/"},{"a":"213-borobudur-3-480.webp","b":"214-borobudur-3-1200.webp","w":1200,"h":675,"t":"Borobodur Temple in Indonesia · Free Stock Photo","by":"Afif Ramdhasuma","u":"https://www.pexels.com/photo/borobodur-temple-in-indonesia-18553150/"},{"a":"215-borobudur-4-480.webp","b":"216-borobudur-4-1200.webp","w":1200,"h":920,"t":"Stone Stupas At Buddhist Temple  · Free Stock Photo","by":"Mike van Schoonderwalt","u":"https://www.pexels.com/photo/stone-stupas-at-buddhist-temple-5505487/"}]},{"k":"komodo","en":"Raja Ampat","ar":"راجا أمبات","p":[{"a":"217-komodo-1-480.webp","b":"218-komodo-1-1200.webp","w":1200,"h":820,"t":"Breathtaking Aerial View of Raja Ampat Islands · Free Stock Photo","by":"Angke Widya","u":"https://www.pexels.com/photo/breathtaking-aerial-view-of-raja-ampat-islands-32157316/"},{"a":"219-komodo-2-480.webp","b":"220-komodo-2-1200.webp","w":1200,"h":900,"t":"A View of the Raja Ampat Islands · Free Stock Photo","by":"greenwish _","u":"https://www.pexels.com/photo/a-view-of-the-raja-ampat-islands-10482395/"},{"a":"221-komodo-3-480.webp","b":"222-komodo-3-1200.webp","w":1200,"h":800,"t":"Tropical Islands in the Ocean · Free Stock Photo","by":"Ditras Family","u":"https://www.pexels.com/photo/tropical-islands-in-the-ocean-18619492/"},{"a":"223-komodo-4-480.webp","b":"224-komodo-4-1200.webp","w":1200,"h":800,"t":"Tropical Islands in the Ocean · Free Stock Photo","by":"Ditras Family","u":"https://www.pexels.com/photo/tropical-islands-in-the-ocean-18619494/"}]}]},{"en":"France","ar":"فرنسا","cities":[{"k":"paris","en":"Paris","ar":"باريس","p":[{"a":"50-paris-1-480.webp","b":"49-paris-1-1200.webp","w":1200,"h":443,"t":"Paris Skyline with Eiffel Tower in View","by":"Maximilian Orlowsky","u":"https://www.pexels.com/photo/paris-skyline-with-eiffel-tower-in-view-30133201/"},{"a":"52-paris-2-480.webp","b":"51-paris-2-1200.webp","w":1200,"h":675,"t":"Scenic Paris Skyline with Eiffel Tower at Dusk","by":"284K","u":"https://www.pexels.com/photo/scenic-paris-skyline-with-eiffel-tower-at-dusk-34207006/"},{"a":"54-paris-3-480.webp","b":"53-paris-3-1200.webp","w":1200,"h":800,"t":"Eiffel Tower and Parisian Skyline View","by":"Efrem Efre","u":"https://www.pexels.com/photo/eiffel-tower-and-parisian-skyline-view-38523203/"},{"a":"56-paris-4-480.webp","b":"55-paris-4-1200.webp","w":1200,"h":800,"t":"Eiffel Tower beside Seine River in Paris","by":"Efrem Efre","u":"https://www.pexels.com/photo/eiffel-tower-beside-seine-river-in-paris-38889427/"}]},{"k":"nice","en":"Nice","ar":"نيس","p":[{"a":"42-nice-1-480.webp","b":"41-nice-1-1200.webp","w":1200,"h":675,"t":"A City by the Sea ","by":"Lazar Krstić","u":"https://www.pexels.com/photo/a-city-by-the-sea-11775498/"},{"a":"44-nice-2-480.webp","b":"43-nice-2-1200.webp","w":1200,"h":800,"t":"A Bay in France","by":"Lucas Mota","u":"https://www.pexels.com/photo/a-bay-in-france-16584904/"},{"a":"46-nice-3-480.webp","b":"45-nice-3-1200.webp","w":1200,"h":800,"t":"Aerial View of the Old Port of Nice with Yachts, French Riviera, France ","by":"Laura Paredis","u":"https://www.pexels.com/photo/aerial-view-of-the-old-port-of-nice-with-yachts-french-riviera-france-21255282/"},{"a":"48-nice-4-480.webp","b":"47-nice-4-1200.webp","w":1200,"h":900,"t":"Turquoise Sea Water","by":"Willian Justen de Vasconcellos","u":"https://www.pexels.com/photo/turquoise-sea-water-17506367/"}]},{"k":"montsaint","en":"Mont Saint-Michel","ar":"مون سان ميشيل","p":[{"a":"34-montsaint-1-480.webp","b":"33-montsaint-1-1200.webp","w":1200,"h":801,"t":"Mont Saint Michel at Sunset","by":"Holger J. Bub","u":"https://www.pexels.com/photo/mont-saint-michel-at-sunset-18511571/"},{"a":"36-montsaint-2-480.webp","b":"35-montsaint-2-1200.webp","w":1200,"h":772,"t":"Aerial View of Mont Saint-Michel at Low Tide","by":"Marie-Claude Vergne","u":"https://www.pexels.com/photo/aerial-view-of-mont-saint-michel-at-low-tide-31949999/"},{"a":"38-montsaint-3-480.webp","b":"37-montsaint-3-1200.webp","w":1200,"h":805,"t":"Majestic View of Mont Saint-Michel, France","by":"Diego HG","u":"https://www.pexels.com/photo/majestic-view-of-mont-saint-michel-france-35257273/"},{"a":"40-montsaint-4-480.webp","b":"39-montsaint-4-1200.webp","w":1200,"h":800,"t":"Majestic Mont Saint-Michel at Sunset Reflection","by":"Lorenzo Castellino","u":"https://www.pexels.com/photo/majestic-mont-saint-michel-at-sunset-reflection-33453946/"}]}]},{"en":"Italy","ar":"إيطاليا","cities":[{"k":"rome","en":"Rome","ar":"روما","p":[{"a":"58-rome-1-480.webp","b":"57-rome-1-1200.webp","w":1200,"h":800,"t":"View of Rome with Colosseum","by":"Ignacio Pereira","u":"https://www.pexels.com/photo/view-of-rome-with-colosseum-12301063/"},{"a":"60-rome-2-480.webp","b":"59-rome-2-1200.webp","w":1200,"h":900,"t":"Scenic View of Rome with Colosseum in Background","by":"Paolo Bici","u":"https://www.pexels.com/photo/scenic-view-of-rome-with-colosseum-in-background-32199907/"},{"a":"62-rome-3-480.webp","b":"61-rome-3-1200.webp","w":1200,"h":800,"t":"Scenic View of the Colosseum in Rome, Italy","by":"Claudia Solano","u":"https://www.pexels.com/photo/scenic-view-of-the-colosseum-in-rome-italy-36825897/"},{"a":"64-rome-4-480.webp","b":"63-rome-4-1200.webp","w":1200,"h":1800,"t":"Colosseum in Rome","by":"Gonzalo Mendiola","u":"https://www.pexels.com/photo/colosseum-in-rome-17649402/"}]},{"k":"venice","en":"Venice","ar":"البندقية","p":[{"a":"74-venice-1-480.webp","b":"73-venice-1-1200.webp","w":1200,"h":800,"t":"Landscape Photography of Venice, Italy","by":"Pexels contributor","u":"https://www.pexels.com/photo/landscape-photography-of-venice-italy-11370199/"},{"a":"76-venice-2-480.webp","b":"75-venice-2-1200.webp","w":1200,"h":900,"t":"Sunset in the Grand Canal of Venice","by":"Jarod Barton","u":"https://www.pexels.com/photo/sunset-in-the-grand-canal-of-venice-16704326/"},{"a":"78-venice-3-480.webp","b":"77-venice-3-1200.webp","w":1200,"h":800,"t":"Charming View of Venice Grand Canal in Italy","by":"Simon","u":"https://www.pexels.com/photo/charming-view-of-venice-grand-canal-in-italy-30727553/"},{"a":"80-venice-4-480.webp","b":"79-venice-4-1200.webp","w":1200,"h":800,"t":"Scenic View of Grand Canal in Venice Italy","by":"Zak Mogel","u":"https://www.pexels.com/photo/scenic-view-of-grand-canal-in-venice-italy-39498394/"}]},{"k":"florence","en":"Florence","ar":"فلورنسا","p":[{"a":"18-florence-1-480.webp","b":"17-florence-1-1200.webp","w":1200,"h":675,"t":"Panoramic View from Piazzale Michelangelo, Florence, Italy ","by":"Wolfgang Weiser","u":"https://www.pexels.com/photo/panoramic-view-from-piazzale-michelangelo-florence-italy-17565270/"},{"a":"20-florence-2-480.webp","b":"19-florence-2-1200.webp","w":1200,"h":800,"t":"Stunning Panorama of Florence Skyline with Duomo","by":"Samual lim","u":"https://www.pexels.com/photo/stunning-panorama-of-florence-skyline-with-duomo-32647906/"},{"a":"22-florence-3-480.webp","b":"21-florence-3-1200.webp","w":1200,"h":800,"t":"Scenic View of Florence with Duomo Skyline","by":"Ch Jawad","u":"https://www.pexels.com/photo/scenic-view-of-florence-with-duomo-skyline-38495404/"},{"a":"24-florence-4-480.webp","b":"23-florence-4-1200.webp","w":1200,"h":800,"t":"Sunset over Florence and the Duomo Cathedral","by":"Ch Jawad","u":"https://www.pexels.com/photo/sunset-over-florence-and-the-duomo-cathedral-38495417/"}]},{"k":"amalfi","en":"Amalfi Coast","ar":"ساحل أمالفي","p":[{"a":"2-amalfi-1-480.webp","b":"1-amalfi-1-1200.webp","w":1200,"h":800,"t":"Amalfi Coast in Italy","by":"Greta Soave","u":"https://www.pexels.com/photo/amalfi-coast-in-italy-10436112/"},{"a":"4-amalfi-2-480.webp","b":"3-amalfi-2-1200.webp","w":1200,"h":800,"t":"Birds Eye View of Positano Spiaggia Beach ","by":"Mihaela Claudia Puscas","u":"https://www.pexels.com/photo/birds-eye-view-of-positano-spiaggia-beach-22703234/"},{"a":"6-amalfi-3-480.webp","b":"5-amalfi-3-1200.webp","w":1200,"h":800,"t":"Scenic View of the Amalfi Coastline and Mountains","by":"Magda Ehlers","u":"https://www.pexels.com/photo/scenic-view-of-the-amalfi-coastline-and-mountains-35456583/"},{"a":"8-amalfi-4-480.webp","b":"7-amalfi-4-1200.webp","w":1200,"h":800,"t":"Scenic View of Positano's Colorful Coastal Landscape","by":"Ahmet Yüksek ✪","u":"https://www.pexels.com/photo/scenic-view-of-positano-s-colorful-coastal-landscape-38046313/"}]}]},{"en":"Spain","ar":"إسبانيا","cities":[{"k":"barcelona","en":"Barcelona","ar":"برشلونة","p":[{"a":"10-barcelona-1-480.webp","b":"9-barcelona-1-1200.webp","w":1200,"h":796,"t":"Panoramic View of Barcelona with Sagrada Familia","by":"Anna Holodna","u":"https://www.pexels.com/photo/panoramic-view-of-barcelona-with-sagrada-familia-31244837/"},{"a":"12-barcelona-2-480.webp","b":"11-barcelona-2-1200.webp","w":1200,"h":1210,"t":"Sagrada Familia Towering over Buildings in Barcelona, Spain","by":"Amaury Michaux","u":"https://www.pexels.com/photo/sagrada-familia-towering-over-buildings-in-barcelona-spain-21357884/"},{"a":"14-barcelona-3-480.webp","b":"13-barcelona-3-1200.webp","w":1200,"h":800,"t":"Sagrada Familia Basilican Exterior in Daylight","by":"Regan Dsouza","u":"https://www.pexels.com/photo/sagrada-familia-basilican-exterior-in-daylight-33053352/"},{"a":"16-barcelona-4-480.webp","b":"15-barcelona-4-1200.webp","w":1200,"h":1801,"t":"Long Angle View of La Sagrada Familia ","by":"Aaron Porras","u":"https://www.pexels.com/photo/long-angle-view-of-la-sagrada-familia-10801099/"}]},{"k":"madrid","en":"Madrid","ar":"مدريد","p":[{"a":"26-madrid-1-480.webp","b":"25-madrid-1-1200.webp","w":1200,"h":800,"t":"Plaza Mayor in Madrid, Spain","by":"Luis Quintero","u":"https://www.pexels.com/photo/plaza-mayor-in-madrid-spain-14366474/"},{"a":"28-madrid-2-480.webp","b":"27-madrid-2-1200.webp","w":1200,"h":800,"t":"Plaza Mayor in Madrid","by":"Mikkel Kvist","u":"https://www.pexels.com/photo/plaza-mayor-in-madrid-15949260/"},{"a":"30-madrid-3-480.webp","b":"29-madrid-3-1200.webp","w":1200,"h":1600,"t":"Plaza Mayor in Madrid","by":"Kai Lago","u":"https://www.pexels.com/photo/plaza-mayor-in-madrid-16121408/"},{"a":"32-madrid-4-480.webp","b":"31-madrid-4-1200.webp","w":1200,"h":800,"t":"Ornate Façade of Plaza Mayor in Madrid","by":"Travel Photographer","u":"https://www.pexels.com/photo/ornate-facade-of-plaza-mayor-in-madrid-35417761/"}]},{"k":"seville","en":"Seville","ar":"إشبيلية","p":[{"a":"66-seville-1-480.webp","b":"65-seville-1-1200.webp","w":1200,"h":798,"t":"White and Brown Concrete Building Near Body of Water Under Blue Sky","by":"Anatolii Maks","u":"https://www.pexels.com/photo/white-and-brown-concrete-building-near-body-of-water-under-blue-sky-11572504/"},{"a":"68-seville-2-480.webp","b":"67-seville-2-1200.webp","w":1200,"h":1800,"t":"View of Plaza de España","by":"Elisa Giaccaglia","u":"https://www.pexels.com/photo/view-of-plaza-de-espana-18707278/"},{"a":"70-seville-3-480.webp","b":"69-seville-3-1200.webp","w":1200,"h":1600,"t":"Plaza de España Tower with Serene Canal in Seville","by":"Dirk Pothen","u":"https://www.pexels.com/photo/plaza-de-espana-tower-with-serene-canal-in-seville-34565520/"},{"a":"72-seville-4-480.webp","b":"71-seville-4-1200.webp","w":1200,"h":1800,"t":"Iconic Bell Tower of Plaza de España in Sevilla","by":"Emilio Sánchez Hernández","u":"https://www.pexels.com/photo/iconic-bell-tower-of-plaza-de-espana-in-sevilla-28573889/"}]}]},{"en":"Netherlands","ar":"هولندا","cities":[{"k":"amsterdam","en":"Amsterdam","ar":"أمستردام","p":[{"a":"2-amsterdam-1-480.webp","b":"1-amsterdam-1-1200.webp","w":1200,"h":1500,"t":"A Canal in Amsterdam, The Netherlands","by":"Enrique Oropeza","u":"https://www.pexels.com/photo/a-canal-in-amsterdam-the-netherlands-18844976/"},{"a":"4-amsterdam-2-480.webp","b":"3-amsterdam-2-1200.webp","w":1200,"h":901,"t":"Brick Townhouses Along a Canal in Amsterdam","by":"","u":"https://www.pexels.com/photo/brick-townhouses-along-a-canal-in-amsterdam-20434899/"},{"a":"6-amsterdam-3-480.webp","b":"5-amsterdam-3-1200.webp","w":1200,"h":800,"t":"Charming Amsterdam Canal Houses in Morning Light","by":"Maryia Babuchenka","u":"https://www.pexels.com/photo/charming-amsterdam-canal-houses-in-morning-light-29080478/"},{"a":"8-amsterdam-4-480.webp","b":"7-amsterdam-4-1200.webp","w":1200,"h":800,"t":"Amsterdam Canal Houses at Night","by":"Emre Gencer","u":"https://www.pexels.com/photo/amsterdam-canal-houses-at-night-36325213/"},{"a":"10-amsterdam-5-480.webp","b":"9-amsterdam-5-1200.webp","w":1200,"h":800,"t":"Scenic Amsterdam Canal with Rijksmuseum in Summer","by":"Vinicius A. Nascimento","u":"https://www.pexels.com/photo/scenic-amsterdam-canal-with-rijksmuseum-in-summer-38205811/"}]},{"k":"rotterdam","en":"Rotterdam","ar":"روتردام","p":[{"a":"26-rotterdam-1-480.webp","b":"25-rotterdam-1-1200.webp","w":1200,"h":679,"t":"Erasmus Bridge Overlooking Rotterdam Cityscape at Dusk","by":"Igor Passchier","u":"https://www.pexels.com/photo/erasmus-bridge-overlooking-rotterdam-cityscape-at-dusk-31602133/"},{"a":"28-rotterdam-2-480.webp","b":"27-rotterdam-2-1200.webp","w":1200,"h":900,"t":"Rotterdam Sunset Skyline with Modern Architecture","by":"Lal Toraman","u":"https://www.pexels.com/photo/rotterdam-sunset-skyline-with-modern-architecture-37196759/"},{"a":"30-rotterdam-3-480.webp","b":"29-rotterdam-3-1200.webp","w":1200,"h":1714,"t":"Erasmus Bridge and Skyline of Rotterdam","by":"Nino Keller","u":"https://www.pexels.com/photo/erasmus-bridge-and-skyline-of-rotterdam-37427966/"},{"a":"32-rotterdam-4-480.webp","b":"31-rotterdam-4-1200.webp","w":1200,"h":1800,"t":"Skyline View of Rotterdam with Modern Architecture","by":"Robin Heidrich","u":"https://www.pexels.com/photo/skyline-view-of-rotterdam-with-modern-architecture-39619436/"}]},{"k":"utrecht","en":"Utrecht","ar":"أوتريخت","p":[{"a":"38-utrecht-1-480.webp","b":"37-utrecht-1-1200.webp","w":1200,"h":675,"t":"Bicycle on Oudegracht Canal Bridge in Utrecht","by":"YL Lew","u":"https://www.pexels.com/photo/bicycle-on-oudegracht-canal-bridge-in-utrecht-37362433/"},{"a":"40-utrecht-2-480.webp","b":"39-utrecht-2-1200.webp","w":1200,"h":676,"t":"Scenic Canal View in Utrecht City Center","by":"YL Lew","u":"https://www.pexels.com/photo/scenic-canal-view-in-utrecht-city-center-37362442/"},{"a":"42-utrecht-3-480.webp","b":"41-utrecht-3-1200.webp","w":1200,"h":1500,"t":"Charming Autumn View of Utrecht Canal and Bridge","by":"Raoul Hoekman","u":"https://www.pexels.com/photo/charming-autumn-view-of-utrecht-canal-and-bridge-39979182/"},{"a":"44-utrecht-4-480.webp","b":"43-utrecht-4-1200.webp","w":1200,"h":2133,"t":"Charming Canal View in Utrecht City Center","by":"","u":"https://www.pexels.com/photo/charming-canal-view-in-utrecht-city-center-38802339/"}]},{"k":"zaanse-schans","en":"Zaanse Schans","ar":"زانسه سخانس","p":[{"a":"46-zaanse-schans-1-480.webp","b":"45-zaanse-schans-1-1200.webp","w":1200,"h":800,"t":"Green Windmill in Zaanse Schans","by":"ERIC POUSSIN","u":"https://www.pexels.com/photo/green-windmill-in-zaanse-schans-25338519/"},{"a":"48-zaanse-schans-2-480.webp","b":"47-zaanse-schans-2-1200.webp","w":1200,"h":1800,"t":"Picturesque Windmills at Zaanse Schans, Holland","by":"Ahmet AZAKLI","u":"https://www.pexels.com/photo/picturesque-windmills-at-zaanse-schans-holland-35819809/"},{"a":"50-zaanse-schans-3-480.webp","b":"49-zaanse-schans-3-1200.webp","w":1200,"h":800,"t":"Iconic Windmills at Zaanse Schans, Netherlands","by":"Vinicius A. Nascimento","u":"https://www.pexels.com/photo/iconic-windmills-at-zaanse-schans-netherlands-38524981/"},{"a":"52-zaanse-schans-4-480.webp","b":"51-zaanse-schans-4-1200.webp","w":1200,"h":1800,"t":"Traditional Dutch Windmill in Zaanse Schans","by":"Robin Heidrich","u":"https://www.pexels.com/photo/traditional-dutch-windmill-in-zaanse-schans-39602933/"}]},{"k":"giethoorn","en":"Giethoorn","ar":"خيثورن","p":[{"a":"18-giethoorn-1-480.webp","b":"17-giethoorn-1-1200.webp","w":1200,"h":1600,"t":"Charming Canal Scene in Giethoorn, Netherlands","by":"zeynep","u":"https://www.pexels.com/photo/charming-canal-scene-in-giethoorn-netherlands-37353680/"},{"a":"20-giethoorn-2-480.webp","b":"19-giethoorn-2-1200.webp","w":1200,"h":1800,"t":"Charming Giethoorn Canal with Thatched Cottage","by":"Dennis Kemmerling","u":"https://www.pexels.com/photo/charming-giethoorn-canal-with-thatched-cottage-34777398/"},{"a":"22-giethoorn-3-480.webp","b":"21-giethoorn-3-1200.webp","w":1200,"h":1600,"t":"Charming Thatch-Roof House in Giethoorn","by":"zeynep","u":"https://www.pexels.com/photo/charming-thatch-roof-house-in-giethoorn-37408895/"},{"a":"24-giethoorn-4-480.webp","b":"23-giethoorn-4-1200.webp","w":1200,"h":1594,"t":"Charming Canal-Side House in Giethoorn","by":"Miki Mema","u":"https://www.pexels.com/photo/charming-canal-side-house-in-giethoorn-33590275/"}]}]}];
  const PH = '/assets/photos/';
  const CT = {
    en: { kick: 'DESTINATIONS', title: 'Explore by country', sub: 'Pick a country, then a city. Photos are free-licence images, credited on the Photo credits page.', trips: 'See sample trips', credit: 'Photo', on: 'on Pexels', credits: 'Photo credits', demo: 'Sample trips are demo only.' },
    ar: { kick: 'الوجهات', title: 'استكشفي حسب الدولة', sub: 'اختاري دولة ثم مدينة. الصور بتراخيص مجانية ومذكورة في صفحة حقوق الصور.', trips: 'شاهدي رحلات تجريبية', credit: 'صورة', on: 'على Pexels', credits: 'حقوق الصور', demo: 'الرحلات تجريبية فقط.' }
  };
  const ctx = () => CT[(document.documentElement.lang || 'en').slice(0, 2)] || CT.en;
  const isAr = () => (document.documentElement.lang || 'en').slice(0, 2) === 'ar';
  let ctState = { country: 0, city: 0 };
  function buildCountries() {
    let sec = document.getElementById('svCountries');
    if (!sec) {
      sec = el('section', 'svc-wrap'); sec.id = 'svCountries';
      const anchor = document.getElementById('svTrips');
      if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(sec, anchor); else return;
    }
    const t = ctx(); const C = COUNTRIES[ctState.country]; const city = C.cities[ctState.city];
    sec.textContent = '';
    const head = el('div', 'svt-head'); head.appendChild(el('span', 'svt-kick', t.kick)); head.appendChild(el('h2', null, t.title)); head.appendChild(el('p', null, t.sub)); sec.appendChild(head);
    const cRow = el('div', 'svt-chips svc-countries'); cRow.setAttribute('role', 'group');
    COUNTRIES.forEach((k, ci) => { const b = el('button', 'svt-chip svc-cchip' + (ci === ctState.country ? ' on' : ''), isAr() ? k.ar : k.en); b.type = 'button'; b.setAttribute('aria-pressed', ci === ctState.country ? 'true' : 'false'); b.addEventListener('click', () => { ctState.country = ci; ctState.city = 0; buildCountries(); }); cRow.appendChild(b); });
    sec.appendChild(cRow);
    sec.appendChild(el('h3', 'svc-country', isAr() ? C.ar : C.en));
    const chipsRow = el('div', 'svt-chips'); chipsRow.setAttribute('role', 'group');
    C.cities.forEach((c, i) => { const b = el('button', 'svt-chip' + (i === ctState.city ? ' on' : ''), isAr() ? c.ar : c.en); b.type = 'button'; b.setAttribute('aria-pressed', i === ctState.city ? 'true' : 'false'); b.addEventListener('click', () => { ctState.city = i; buildCountries(); }); chipsRow.appendChild(b); });
    sec.appendChild(chipsRow);
    const g = el('div', 'svc-grid');
    city.p.forEach((p, i) => {
      const fig = el('figure', 'svc-fig' + (i === 0 ? ' big' : ''));
      const im = document.createElement('img');
      im.src = PH + p.a; im.srcset = PH + p.a + ' 480w, ' + PH + p.b + ' 1200w'; im.sizes = i === 0 ? '(max-width:700px) 100vw, 66vw' : '(max-width:700px) 100vw, 33vw';
      im.width = p.w; im.height = p.h; im.loading = 'lazy'; im.decoding = 'async'; im.alt = p.t + (isAr() ? '' : '') ; im.referrerPolicy = 'no-referrer';
      fig.appendChild(im);
      /* Photographer credits live on the Photo credits page, linked from the footer. */
      g.appendChild(fig);
    });
    sec.appendChild(g);
    const row = el('p', 'svc-actions');
    const tb = el('button', 'svb-btn p', t.trips); tb.type = 'button';
    tb.addEventListener('click', () => { const q = city.en.split(' ')[0]; try { if (window.SaraViaTrips) window.SaraViaTrips.open(q, true); } catch (_) {} });
    row.appendChild(tb);
    const a = el('a', 'svc-credit', t.credits); a.href = '/credits'; row.appendChild(a);
    sec.appendChild(row);
  }
  function addCountriesStyle() {
    if (document.getElementById('svcStyle')) return;
    const s = document.createElement('style'); s.id = 'svcStyle';
    s.textContent = [
      '.svc-wrap{margin:34px auto 0;max-width:1120px;padding:0 4px;scroll-margin-top:90px}',
      '.svc-country{font:500 32px/1.15 "Playfair Display",Georgia,serif;letter-spacing:-.4px;color:#fff;margin:6px 0 10px;text-align:center}',
      '.svc-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-top:14px}',
      '.svc-fig{margin:0;border-radius:16px;overflow:hidden;background:#0a1626;border:1px solid rgba(255,255,255,.08);position:relative}',
      '.svc-fig.big{grid-column:span 2;grid-row:span 2}',
      '.svc-fig img{display:block;width:100%;height:100%;min-height:180px;object-fit:cover;aspect-ratio:3/2}',
      '.svc-fig.big img{aspect-ratio:4/3;max-height:640px}',
      '.svc-fig figcaption{position:absolute;left:0;right:0;bottom:0;padding:18px 12px 8px;font-size:12px;color:#e6edf5;background:linear-gradient(transparent,rgba(3,8,16,.82))}',
      '.svc-actions{display:flex;gap:16px;align-items:center;justify-content:center;margin:18px 0 0;flex-wrap:wrap}',
      '.svc-credit{color:#d9bd68;font-size:14px}',
      '.svc-countries{margin-bottom:6px}.svc-cchip{font-size:15px;padding:9px 20px}',
      '@media(max-width:700px){.svc-grid{grid-template-columns:1fr}.svc-fig.big{grid-column:auto;grid-row:auto}.svc-fig img,.svc-fig.big img{aspect-ratio:3/2;min-height:0}}'
    ].join('\n');
    document.head.appendChild(s);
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
      if ((node.id === 'svPayDebug' || node.id === 'svAuthDebug') && /debug:/i.test(s)) {
        console.warn('[SARA VIA]', s);
        node.textContent = /cancel/i.test(s) ? t().cancelled : looksPiMissing(s) ? t().piNeeded : t().failed;
      }
    };
    new MutationObserver(() => { fix(document.getElementById('svPayDebug')); fix(document.getElementById('svAuthDebug')); }).observe(document.body, { childList: true, subtree: true, characterData: true });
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
    /* Outside Pi Browser, answer Pi actions at once with a friendly line instead of a long wait. */
    const fastFail = () => {
      if (inPi) return;
      const need = () => { ensureStatusToast(t().piNeeded); };
      if (typeof window.connectPi === 'function' && !window.connectPi.__svFast) { window.connectPi = () => { need(); return Promise.resolve({ success: false, error: 'pi_browser_required' }); }; window.connectPi.__svFast = true; }
      if (typeof window.createPiPayment === 'function' && !window.createPiPayment.__svFast) { window.createPiPayment = () => { need(); return Promise.reject(new Error(t().piNeeded)); }; window.createPiPayment.__svFast = true; }
      if (typeof window.receiveTestPi === 'function' && !window.receiveTestPi.__svFast) { window.receiveTestPi = () => { need(); return Promise.reject(new Error(t().piNeeded)); }; window.receiveTestPi.__svFast = true; }
    };
    const fastBtn = () => {
      if (inPi) return;
      const cb = document.getElementById('connectPiButton');
      if (cb && !document.documentElement.dataset.svFastBtn) { document.documentElement.dataset.svFastBtn = '1'; document.addEventListener('click', (ev) => { const x = ev.target.closest && ev.target.closest('#connectPiButton'); if (!x) return; ev.preventDefault(); ev.stopImmediatePropagation(); ensureStatusToast(t().piNeeded); }, true); }
    };
    fastFail(); fastBtn(); window.addEventListener('load', () => { fastFail(); fastBtn(); }); setTimeout(() => { fastFail(); fastBtn(); }, 1600);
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
    addBookingStyle();
    addCountriesStyle();
    setTimeout(buildCountries, 500);
    setTimeout(buildCountries, 1800);
    setTimeout(footerLinks, 400);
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
    new MutationObserver(() => { renderHead(); buildCountries(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
    window.SaraViaTrips = { catalog: ALL, search: runSearch, open: openDestination, points: getPoints, repeat: function (id, g) { const item = ALL.find((x) => x.id === id); if (!item) return false; ensureSection(); renderHead(); statusEl.textContent = item.title; chipsEl.innerHTML = ''; gridEl.innerHTML = ''; gridEl.appendChild(cardFor(item, Math.min(6, Math.max(1, parseInt(g, 10) || 2)))); wrap.scrollIntoView({ behavior: 'smooth', block: 'start' }); return true; } };
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
