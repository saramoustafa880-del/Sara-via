/* SARA VIA Stays & Hotels - curated demo accommodation, Pi-only demo prices. No provider calls, no external redirects, no data collected.
   Every listing below is illustrative sample data: nothing is actually booked. Photos are free-licence Pexels images, credited on /credits. */
(() => {
  'use strict';

  const NIGHT_OPTIONS = [2, 3, 5, 7];
  const PH = '/assets/photos/';

  /* Place names use the English source strings as translation keys (see assets/lang/*.js). */
  const PLACES = [
    { c: 'Türkiye', cities: ['Istanbul', 'Antalya'] },
    { c: 'United Arab Emirates', cities: ['Dubai'] },
    { c: 'France', cities: ['Paris'] },
    { c: 'Japan', cities: ['Tokyo', 'Kyoto'] },
    { c: 'Maldives', cities: ['Maldives'] },
    { c: 'Egypt', cities: ['Cairo'] },
    { c: 'Italy', cities: ['Rome', 'Venice'] },
    { c: 'Greece', cities: ['Santorini'] },
    { c: 'Indonesia', cities: ['Bali'] }
  ];

  const H = (id, name, city, country, stars, rate, img, alt, w, h, blurb) => ({ id: 'hotel-' + id, type: 'stay', name, title: name, city, country, stars, rate, img, alt, w, h, blurb });
  const HOTELS = [
    H('istanbul', 'Bosphorus Palace Hotel', 'Istanbul', 'Türkiye', 5, 18, '2-hotel-istanbul-1-960.webp', 'Ciragan Palace Kempinski Hotel near Sea Coast in Istanbul', 960, 640, 'Waterfront palace stay on the Bosphorus, marble halls and a sunset terrace.'),
    H('antalya', 'Turquoise Coast Resort', 'Antalya', 'Türkiye', 5, 16, '3-hotel-antalya-1-960.webp', 'Modern Hotel Pool in Antalya at Dusk', 960, 1440, 'Pool-lined resort minutes from the old town, with a private beach club.'),
    H('dubai', 'Marina View Suites', 'Dubai', 'United Arab Emirates', 5, 26, '4-hotel-dubai-1-960.webp', 'Stunning Night View of Dubai Marina from Hotel Room', 960, 640, 'Skyline suite above the Marina, floor-to-ceiling windows and a rooftop pool.'),
    H('paris', 'Seine Boutique Hotel', 'Paris', 'France', 4, 22, '5-hotel-paris-1-960.webp', 'Luxurious Hotel Room with Bath and Bed', 960, 1280, 'Left Bank boutique rooms, morning croissants and a five-minute walk to the Seine.'),
    H('tokyo', 'Shibuya Sky Hotel', 'Tokyo', 'Japan', 4, 24, '6-hotel-tokyo-1-960.webp', 'Modern Hotel Room with City View', 960, 640, 'Calm, modern rooms above Shibuya crossing with city-view baths.'),
    H('kyoto', 'Gion Lantern Ryokan', 'Kyoto', 'Japan', 4, 19, '7-hotel-kyoto-1-960.webp', 'Serene Japanese Garden View from Kyoto Room', 960, 1440, 'Tatami rooms opening onto a lantern-lit garden, tea at dusk.'),
    H('maldives', 'Coral Lagoon Overwater Villas', 'Maldives', 'Maldives', 5, 40, '8-hotel-maldives-1-960.webp', 'Luxury Overwater Villa with Private Pool in Maldives', 960, 640, 'Glass-floor villa over the lagoon with a private plunge pool.'),
    H('cairo', 'Nile View Grand', 'Cairo', 'Egypt', 4, 14, '9-hotel-cairo-1-960.webp', 'Historic Nile River Hotel with Scenic View', 960, 1434, 'Historic riverside grand hotel with palm gardens and felucca views.'),
    H('rome', 'Palazzo Roma Suites', 'Rome', 'Italy', 4, 20, '10-hotel-rome-1-960.webp', 'Charming Hotel Facade with Ivy in Rome', 960, 1280, 'Ivy-covered palazzo suites two streets from the Pantheon.'),
    H('venice', 'Canal Grande Palazzo', 'Venice', 'Italy', 4, 24, '11-hotel-venice-1-960.webp', 'Boat on the Canal by the Hotel al Sole, Venice, Italy', 960, 640, 'Frescoed rooms on the Grand Canal, water-taxi arrival.'),
    H('santorini', 'Caldera View Suites', 'Santorini', 'Greece', 5, 30, '12-hotel-santorini-1-960.webp', 'Luxurious Resort in Santorini, Greece', 960, 720, 'Cave suites with plunge pools hanging over the caldera.'),
    H('bali', 'Ubud Jungle Retreat', 'Bali', 'Indonesia', 4, 16, '13-hotel-bali-1-960.webp', 'Serene Tropical Rainforest and Infinity Pool in Bali', 960, 640, 'Infinity pool above the rainforest, open-air spa and rice-terrace walks.')
  ];

  const lang = () => (document.documentElement.lang || 'en').slice(0, 2);
  const T = (k) => { const d = window.SARAVIA_LANG && window.SARAVIA_LANG[lang()]; return (d && d[k]) || k; };
  const el = (tag, cls, text) => { const d = document.createElement(tag); if (cls) d.className = cls; if (text != null) d.textContent = text; return d; };
  const fmt = (n) => (Math.round(n * 100) / 100).toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 2 }) + ' π';
  /* Same demo-price curve as the trips catalog: per person 0.1 to 0.3 Pi, rising with stay length. */
  const demoPi = (units) => Math.round((0.1 + 0.2 * Math.pow(Math.min(units, 693) / 693, 0.8)) * 100) / 100;
  const discount = (n) => (n >= 7 ? 0.9 : n >= 5 ? 0.95 : 1);

  let wrap = null;
  const state = { country: 0, city: 0, all: false, guests: 2 };

  function addStyle() {
    if (document.getElementById('svhStyle')) return;
    const s = document.createElement('style'); s.id = 'svhStyle';
    s.textContent = [
      '.svh-wrap{max-width:1160px;margin:0 auto;padding:72px 20px 10px;scroll-margin-top:90px}',
      '.svh-head{text-align:center;margin-bottom:22px}',
      '.svh-kick{display:block;font:700 12px/1 "DM Sans",system-ui,sans-serif;letter-spacing:.22em;color:#d9bd68;margin-bottom:10px}',
      '.svh-head h2{margin:0 0 10px;font:600 clamp(28px,4.5vw,42px)/1.15 "Playfair Display",Georgia,serif;color:#f7f1df;letter-spacing:-.3px}',
      '.svh-head p{margin:0 auto;max-width:680px;color:#b9c4d2;font:400 15px/1.65 "DM Sans",system-ui,sans-serif}',
      '.svh-picker{display:flex;flex-direction:column;gap:10px;align-items:center;margin:6px 0 4px}',
      '.svh-row{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;align-items:center}',
      '.svh-chip{border:1px solid rgba(217,189,104,.45);background:transparent;color:#d9bd68;border-radius:999px;padding:8px 16px;font:600 13px "DM Sans",system-ui,sans-serif;cursor:pointer;transition:background .18s,color .18s}',
      '.svh-chip:hover,.svh-chip:focus-visible{background:rgba(217,189,104,.14)}',
      '.svh-chip.svh-country{font-size:14px;padding:9px 20px}',
      '.svh-chip[aria-pressed="true"]{background:#d9bd68;color:#05101d;border-color:#d9bd68}',
      '.svh-guests-wrap{display:inline-flex;align-items:center;gap:10px;margin-top:2px;color:#8fa3b8;font:600 13px "DM Sans",system-ui,sans-serif}',
      '.svh-guests{min-height:42px;border-radius:999px;border:1px solid rgba(217,189,104,.4);background:#0a1626;color:#edf2f7;padding:0 14px;font:600 14px "DM Sans",system-ui,sans-serif;color-scheme:dark;cursor:pointer}',
      '.svh-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(320px,1fr));gap:20px;margin-top:24px}',
      '.svh-grid.few{grid-template-columns:repeat(auto-fill,minmax(320px,380px));justify-content:center}',
      '.svh-card{display:flex;flex-direction:column;border-radius:20px;background:rgba(8,20,36,.92);border:1px solid rgba(217,189,104,.28);color:#edf2f7;overflow:hidden;transition:transform .22s,border-color .22s,box-shadow .22s}',
      '.svh-card:hover{transform:translateY(-3px);border-color:rgba(217,189,104,.55);box-shadow:0 18px 40px rgba(2,6,12,.5)}',
      '.svh-card.lead{grid-column:1/-1;display:grid;grid-template-columns:1.15fr 1fr}',
      '.svh-fig{position:relative;margin:0;overflow:hidden;background:#0a1626}',
      '.svh-fig img{display:block;width:100%;height:100%;aspect-ratio:3/2;object-fit:cover;transition:transform .5s ease}',
      '.svh-card:hover .svh-fig img{transform:scale(1.04)}',
      '.svh-card.lead .svh-fig img{aspect-ratio:auto;min-height:320px}',
      '.svh-badge{position:absolute;top:12px;inset-inline-start:12px;padding:6px 12px;border-radius:999px;background:rgba(5,16,29,.82);border:1px solid rgba(217,189,104,.55);color:#e7cf86;font:700 10px/1 "DM Sans",system-ui,sans-serif;letter-spacing:.14em;backdrop-filter:blur(4px)}',
      '.svh-body{display:flex;flex-direction:column;gap:9px;padding:18px 18px 16px;flex:1;text-align:start}',
      '.svh-card h3,.svh-blurb{direction:ltr;text-align:left}',
      '.svh-topline{display:flex;justify-content:space-between;align-items:center;gap:8px;font:700 11px/1 "DM Sans",system-ui,sans-serif;letter-spacing:.14em}',
      '.svh-type{color:#8fa3b8}',
      '.svh-stars{color:#d9bd68;font-size:13px;letter-spacing:2px}',
      '.svh-stars .off{color:#42536a}',
      '.svh-card h3{margin:0;font:600 22px/1.2 "Playfair Display",Georgia,serif;color:#f7f1df;letter-spacing:-.2px}',
      '.svh-card.lead h3{font-size:26px}',
      '.svh-meta{color:#8fa3b8;font:500 13px/1.4 "DM Sans",system-ui,sans-serif}',
      '.svh-blurb{margin:0;color:#b9c4d2;font:400 14px/1.55 "DM Sans",system-ui,sans-serif;min-height:44px}',
      '.svh-nights{display:flex;flex-wrap:wrap;gap:6px}',
      '.svh-n{min-width:44px;min-height:36px;border:1px solid rgba(217,189,104,.4);background:transparent;color:#edf2f7;border-radius:10px;font:600 13px "DM Sans",system-ui,sans-serif;cursor:pointer;padding:0 12px}',
      '.svh-n[aria-pressed="true"]{background:#d9bd68;color:#05101d;border-color:#d9bd68}',
      '.svh-price{margin-top:auto;font:700 24px/1.15 "DM Sans",system-ui,sans-serif;color:#d9bd68}',
      '.svh-price small{display:block;font:500 12px/1.5 "DM Sans",system-ui,sans-serif;color:#8fa3b8;margin-top:2px}',
      '.svh-reserve{min-height:46px;border:0;border-radius:12px;background:linear-gradient(135deg,#e7cf86,#c9a645);color:#05101d;font:700 15px "DM Sans",system-ui,sans-serif;cursor:pointer;padding:0 16px;transition:filter .18s}',
      '.svh-reserve:hover{filter:brightness(1.07)}',
      '.svh-note{font:500 12px/1.5 "DM Sans",system-ui,sans-serif;color:#8fa3b8}',
      '.svh-msg{font:600 13px/1.5 "DM Sans",system-ui,sans-serif;color:#d9bd68;word-break:break-word}',
      '.svh-empty{grid-column:1/-1;text-align:center;color:#b9c4d2;font:500 15px/1.6 "DM Sans",system-ui,sans-serif;padding:36px 12px;border:1px dashed rgba(217,189,104,.35);border-radius:16px}',
      '.svh-foot{margin:22px 0 0;text-align:center;color:#8fa3b8;font:500 13px/1.6 "DM Sans",system-ui,sans-serif}',
      '.svh-foot a{color:#d9bd68;text-decoration:none}',
      '.svh-foot a:hover{text-decoration:underline}',
      '@media(max-width:900px){.svh-card.lead{display:flex;flex-direction:column}.svh-card.lead .svh-fig img{aspect-ratio:3/2;min-height:0}}',
      '@media(max-width:560px){.svh-wrap{padding:56px 14px 8px}.svh-grid{grid-template-columns:1fr}.svh-card.lead h3{font-size:22px}}'
    ].join('\n');
    document.head.appendChild(s);
  }

  function perPerson(hotel, nights) { return demoPi(hotel.rate * nights * discount(nights)); }

  function cardFor(hotel, lead) {
    const card = el('article', 'svh-card' + (lead ? ' lead' : ''));
    const fig = el('figure', 'svh-fig');
    const im = document.createElement('img');
    im.src = PH + hotel.img; im.width = hotel.w; im.height = hotel.h;
    im.loading = 'lazy'; im.decoding = 'async'; im.alt = hotel.alt; im.referrerPolicy = 'no-referrer';
    fig.appendChild(im);
    fig.appendChild(el('span', 'svh-badge', T('DEMO SAMPLE')));
    card.appendChild(fig);

    const body = el('div', 'svh-body');
    const top = el('div', 'svh-topline');
    const stars = el('span', 'svh-stars');
    stars.setAttribute('aria-label', hotel.stars + ' / 5');
    stars.appendChild(document.createTextNode('★'.repeat(hotel.stars)));
    const off = el('span', 'off', '★'.repeat(Math.max(0, 5 - hotel.stars)));
    stars.appendChild(off);
    top.appendChild(stars);
    top.appendChild(el('span', 'svh-type', T('HOTEL')));
    body.appendChild(top);
    body.appendChild(el('h3', null, hotel.name));
    body.appendChild(el('div', 'svh-meta', T(hotel.city) + (hotel.country !== hotel.city ? ', ' + T(hotel.country) : '')));
    body.appendChild(el('p', 'svh-blurb', hotel.blurb));

    const price = el('div', 'svh-price');
    const st = { n: NIGHT_OPTIONS[1] };
    const paint = () => {
      const per = perPerson(hotel, st.n);
      price.textContent = '';
      price.appendChild(document.createTextNode(fmt(Math.round(per * state.guests * 100) / 100)));
      const small = el('small', null, T('Sample total for') + ' ' + state.guests + ' ' + (state.guests === 1 ? T('guest') : T('guests')) + ' (' + fmt(per) + ' ' + T('per person') + ', ' + st.n + ' ' + (st.n === 1 ? T('night') : T('nights')) + ')');
      price.appendChild(small);
    };

    const row = el('div', 'svh-nights');
    row.setAttribute('role', 'group');
    row.setAttribute('aria-label', T('nights'));
    NIGHT_OPTIONS.forEach((n) => {
      const b = el('button', 'svh-n', n + ' ' + (n === 1 ? T('night') : T('nights')));
      b.type = 'button';
      b.setAttribute('aria-pressed', n === st.n ? 'true' : 'false');
      b.addEventListener('click', () => {
        st.n = n;
        row.querySelectorAll('.svh-n').forEach((x) => x.setAttribute('aria-pressed', x === b ? 'true' : 'false'));
        paint();
      });
      row.appendChild(b);
    });
    body.appendChild(row);
    paint();
    body.appendChild(price);

    const btn = el('button', 'svh-reserve', 'π  ' + T('Reserve with Pi'));
    btn.type = 'button';
    const msg = el('div', 'svh-msg');
    msg.setAttribute('role', 'status');
    btn.addEventListener('click', () => {
      const total = Math.round(perPerson(hotel, st.n) * state.guests * 100) / 100;
      if (window.SaraViaTrips && typeof window.SaraViaTrips.book === 'function') {
        const item = { id: hotel.id, type: 'stay', title: hotel.name, city: T(hotel.city), country: T(hotel.country), blurb: hotel.blurb };
        window.SaraViaTrips.book(item, st.n, state.guests, total, btn);
      } else {
        msg.textContent = T('To connect your Pi account or pay, open SARA VIA in Pi Browser. Outside Pi these actions cannot run.');
      }
    });
    body.appendChild(btn);
    body.appendChild(el('div', 'svh-note', T('Payments use Test-Pi on the Pi Testnet only. No real Pi or money moves. Prices are demo prices for illustration only and nothing is booked.')));
    body.appendChild(msg);
    card.appendChild(body);
    card._repaint = paint;
    return card;
  }

  function render() {
    addStyle();
    if (!wrap) {
      wrap = el('section', 'svh-wrap');
      wrap.id = 'accommodation';
      wrap.setAttribute('aria-live', 'polite');
      const anchor = document.querySelector('.destinations-section');
      if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(wrap, anchor.nextSibling);
      else document.body.appendChild(wrap);
    }
    if (!PLACES[state.country]) { state.country = 0; state.city = 0; }
    if (!PLACES[state.country].cities[state.city]) state.city = 0;
    wrap.textContent = '';

    const head = el('div', 'svh-head');
    head.appendChild(el('span', 'svh-kick', T('STAYS & HOTELS')));
    head.appendChild(el('h2', null, T('Sleep somewhere unforgettable.')));
    head.appendChild(el('p', null, T('Handpicked demo hotels and stays, priced in Pi. Sample listings with demo prices in Pi, for illustration only. Nothing here is a real booking.')));
    wrap.appendChild(head);

    const picker = el('div', 'svh-picker');
    const cRow = el('div', 'svh-row');
    cRow.setAttribute('role', 'group');
    PLACES.forEach((p, ci) => {
      const b = el('button', 'svh-chip svh-country', T(p.c));
      b.type = 'button';
      b.setAttribute('aria-pressed', !state.all && ci === state.country ? 'true' : 'false');
      b.addEventListener('click', () => { state.country = ci; state.city = 0; state.all = false; render(); });
      cRow.appendChild(b);
    });
    picker.appendChild(cRow);

    const tRow = el('div', 'svh-row');
    tRow.setAttribute('role', 'group');
    PLACES[state.country].cities.forEach((c, i) => {
      const b = el('button', 'svh-chip', T(c));
      b.type = 'button';
      b.setAttribute('aria-pressed', !state.all && i === state.city ? 'true' : 'false');
      b.addEventListener('click', () => { state.city = i; state.all = false; render(); });
      tRow.appendChild(b);
    });
    const allB = el('button', 'svh-chip', T('Show all sample stays'));
    allB.type = 'button';
    allB.setAttribute('aria-pressed', state.all ? 'true' : 'false');
    allB.addEventListener('click', () => { state.all = true; render(); });
    tRow.appendChild(allB);
    picker.appendChild(tRow);

    const gWrap = el('div', 'svh-guests-wrap');
    const gLab = el('label', null, T('Guests'));
    gLab.setAttribute('for', 'svhGuests');
    const gSel = document.createElement('select');
    gSel.className = 'svh-guests'; gSel.id = 'svhGuests';
    for (let i = 1; i <= 6; i++) {
      const o = el('option', null, String(i) + ' ' + (i === 1 ? T('guest') : T('guests')));
      o.value = String(i);
      if (i === state.guests) o.selected = true;
      gSel.appendChild(o);
    }
    gSel.addEventListener('change', () => {
      state.guests = Math.max(1, Math.min(6, Number(gSel.value) || 2));
      wrap.querySelectorAll('.svh-card').forEach((c) => { if (c._repaint) c._repaint(); });
    });
    gWrap.appendChild(gLab); gWrap.appendChild(gSel);
    picker.appendChild(gWrap);
    wrap.appendChild(picker);

    const list = state.all ? HOTELS : HOTELS.filter((h) => h.country === PLACES[state.country].c && h.city === PLACES[state.country].cities[state.city]);
    const grid = el('div', 'svh-grid' + (!state.all && list.length <= 2 ? ' few' : ''));
    if (!list.length) grid.appendChild(el('div', 'svh-empty', T('No sample stays in this city yet. Try another city.')));
    list.forEach((h, i) => grid.appendChild(cardFor(h, i === 0)));
    wrap.appendChild(grid);

    const foot = el('p', 'svh-foot');
    foot.appendChild(document.createTextNode(T('Hotel photos are free-licence images from Pexels, credited on the Photo credits page.') + ' '));
    const a = el('a', null, T('Photo credits'));
    a.href = '/credits';
    foot.appendChild(a);
    wrap.appendChild(foot);
  }

  function start() {
    render();
    new MutationObserver(() => render()).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
    window.SaraViaStays = { hotels: HOTELS, render };
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
