/* SARA VIA Booking Wizard - guides the existing search form step by step.
   Progressive enhancement: moves the original fields into steps, keeps app.js submit behavior. */
(() => {
  'use strict';

  const I18N = {
    en: { route: 'Your route', when: 'Date and guests', review: 'Review and search', next: 'Next', back: 'Back', recent: 'Recent searches', ready: 'Ready when you are', need: 'Please add both a departure and a destination.', type: 'Trip type' },
    ar: { route: 'خط سير رحلتك', when: 'التاريخ والضيوف', review: 'المراجعة والبحث', next: 'التالي', back: 'رجوع', recent: 'عمليات بحث سابقة', ready: 'جاهزين وقت ما تحبي', need: 'من فضلك أضيفي نقطة الانطلاق والوجهة.', type: 'نوع الرحلة' },
    tr: { route: 'Rotanız', when: 'Tarih ve misafirler', review: 'İncele ve ara', next: 'İleri', back: 'Geri', recent: 'Son aramalar', ready: 'Hazır olduğunuzda', need: 'Lütfen kalkış ve varış noktası ekleyin.', type: 'Seyahat türü' },
    es: { route: 'Tu ruta', when: 'Fecha y huéspedes', review: 'Revisar y buscar', next: 'Siguiente', back: 'Atrás', recent: 'Búsquedas recientes', ready: 'Cuando estés listo', need: 'Añade un origen y un destino.', type: 'Tipo de viaje' },
    de: { route: 'Ihre Route', when: 'Datum und Gäste', review: 'Prüfen und suchen', next: 'Weiter', back: 'Zurück', recent: 'Letzte Suchen', ready: 'Bereit, wenn Sie es sind', need: 'Bitte Abfahrtsort und Ziel angeben.', type: 'Reiseart' },
    hi: { route: 'आपका मार्ग', when: 'तारीख और मेहमान', review: 'समीक्षा और खोज', next: 'आगे', back: 'पीछे', recent: 'हाल की खोजें', ready: 'जब आप तैयार हों', need: 'कृपया प्रस्थान और गंतव्य दोनों डालें.', type: 'यात्रा का प्रकार' },
    zh: { route: '您的路线', when: '日期和人数', review: '确认并搜索', next: '下一步', back: '返回', recent: '最近搜索', ready: '随时可以出发', need: '请填写出发地和目的地。', type: '旅行类型' },
    ja: { route: 'ルート', when: '日付と人数', review: '確認して検索', next: '次へ', back: '戻る', recent: '最近の検索', ready: '準備ができたら', need: '出発地と目的地を入力してください。', type: '旅行タイプ' },
    fr: { route: 'Votre itinéraire', when: 'Date et voyageurs', review: 'Vérifier et rechercher', next: 'Suivant', back: 'Retour', recent: 'Recherches récentes', ready: 'Prêt quand vous l\'êtes', need: 'Ajoutez un départ et une destination.', type: 'Type de voyage' },
    pt: { route: 'Sua rota', when: 'Data e hóspedes', review: 'Revisar e pesquisar', next: 'Avançar', back: 'Voltar', recent: 'Pesquisas recentes', ready: 'Pronto quando você estiver', need: 'Adicione uma origem e um destino.', type: 'Tipo de viagem' },
    ru: { route: 'Ваш маршрут', when: 'Дата и гости', review: 'Проверить и найти', next: 'Далее', back: 'Назад', recent: 'Недавние поиски', ready: 'Всё готово', need: 'Укажите пункт отправления и назначения.', type: 'Тип поездки' },
    it: { route: 'Il tuo itinerario', when: 'Data e ospiti', review: 'Rivedi e cerca', next: 'Avanti', back: 'Indietro', recent: 'Ricerche recenti', ready: 'Pronto quando vuoi', need: 'Aggiungi partenza e destinazione.', type: 'Tipo di viaggio' },
    id: { route: 'Rute Anda', when: 'Tanggal dan tamu', review: 'Tinjau dan cari', next: 'Lanjut', back: 'Kembali', recent: 'Pencarian terakhir', ready: 'Siap kapan saja', need: 'Mohon isi kota asal dan tujuan.', type: 'Jenis perjalanan' },
    ur: { route: 'آپ کا راستہ', when: 'تاریخ اور مہمان', review: 'جائزہ اور تلاش', next: 'آگے', back: 'پیچھے', recent: 'حالیہ تلاشیں', ready: 'جب آپ تیار ہوں', need: 'براہ کرم روانگی اور منزل دونوں درج کریں۔', type: 'سفر کی قسم' },
    bn: { route: 'আপনার রুট', when: 'তারিখ ও অতিথি', review: 'পর্যালোচনা ও অনুসন্ধান', next: 'পরবর্তী', back: 'পেছনে', recent: 'সাম্প্রতিক অনুসন্ধান', ready: 'আপনি প্রস্তুত হলেই', need: 'অনুগ্রহ করে যাত্রার শুরু ও গন্তব্য উভয়ই দিন।', type: 'ভ্রমণের ধরন' },
    fa: { route: 'مسیر شما', when: 'تاریخ و مسافران', review: 'بازبینی و جستجو', next: 'بعدی', back: 'قبلی', recent: 'جستجوهای اخیر', ready: 'هر وقت آماده بودید', need: 'لطفاً مبدا و مقصد را وارد کنید.', type: 'نوع سفر' },
    ko: { route: '여정', when: '날짜와 인원', review: '확인 후 검색', next: '다음', back: '이전', recent: '최근 검색', ready: '준비되셨으면', need: '출발지와 목적지를 모두 입력해 주세요.', type: '여행 유형' },
    vi: { route: 'Lộ trình của bạn', when: 'Ngày và khách', review: 'Xem lại và tìm kiếm', next: 'Tiếp', back: 'Quay lại', recent: 'Tìm kiếm gần đây', ready: 'Sẵn sàng khi bạn sẵn sàng', need: 'Vui lòng nhập điểm đi và điểm đến.', type: 'Loại chuyến đi' },
    nl: { route: 'Je route', when: 'Datum en gasten', review: 'Controleren en zoeken', next: 'Volgende', back: 'Terug', recent: 'Recente zoekopdrachten', ready: 'Klaar wanneer jij dat bent', need: 'Vul een vertrek- en bestemmingsplaats in.', type: 'Reistype' },
    pl: { route: 'Twoja trasa', when: 'Data i goście', review: 'Sprawdź i szukaj', next: 'Dalej', back: 'Wstecz', recent: 'Ostatnie wyszukiwania', ready: 'Gotowe, gdy Ty jesteś', need: 'Podaj miejsce wyjazdu i cel.', type: 'Rodzaj podróży' }
  };

  const STORE = 'sara-via-recent-searches';
  const lang = () => (document.documentElement.lang || 'en').split('-')[0];
  const ui = () => I18N[lang()] || I18N.en;
  const dict = () => (window.SARAVIA_LANG && window.SARAVIA_LANG[lang()]) || {};
  const t = (k) => dict()[k] || k;

  let form, steps, nav, dots, errBox, summaryBox, step = 0;

  const fields = () => ({
    from: document.getElementById('departure'),
    to: document.getElementById('destination'),
    date: document.getElementById('travelDate'),
    guests: document.getElementById('guests')
  });

  function saveRecent() {
    const f = fields();
    if (!f.from || !f.to || !f.from.value.trim() || !f.to.value.trim()) return;
    let list = [];
    try { list = JSON.parse(localStorage.getItem(STORE) || '[]'); } catch (_) {}
    const item = { from: f.from.value.trim(), to: f.to.value.trim() };
    list = [item].concat(list.filter((x) => !(x.from === item.from && x.to === item.to))).slice(0, 3);
    try { localStorage.setItem(STORE, JSON.stringify(list)); } catch (_) {}
  }

  function getRecent() {
    try { return JSON.parse(localStorage.getItem(STORE) || '[]'); } catch (_) { return []; }
  }

  function renderSummary() {
    const f = fields();
    const u = ui();
    const tab = document.querySelector('.travel-type-tab.active');
    const rows = [
      [u.type, tab ? tab.textContent.trim().replace(/\s+/g, ' ') : ''],
      [t('From'), f.from ? f.from.value : ''],
      [t('To'), f.to ? f.to.value : ''],
      [t('Date'), f.date && f.date.value ? f.date.value : '—'],
      [t('Guests'), f.guests ? f.guests.options[f.guests.selectedIndex].textContent.trim() : '']
    ];
    summaryBox.innerHTML = '<div class="wiz-ready">' + u.ready + '</div>' + rows.map((r) =>
      '<div class="wiz-row"><span>' + r[0] + '</span><strong>' + (r[1] || '—') + '</strong></div>').join('');
  }

  function show(n) {
    step = n;
    steps.forEach((s, i) => s.classList.toggle('wiz-on', i === n));
    dots.forEach((d, i) => d.classList.toggle('on', i <= n));
    nav.querySelector('.wiz-back').hidden = n === 0;
    nav.querySelector('.wiz-next').hidden = n === steps.length - 1;
    errBox.textContent = '';
    if (n === steps.length - 1) renderSummary();
    const first = steps[n].querySelector('input, select');
    if (first && n < steps.length - 1) { try { first.focus({ preventScroll: true }); } catch (_) { first.focus(); } }
  }

  function valid(n) {
    const f = fields();
    if (n === 0 && (!f.from.value.trim() || !f.to.value.trim())) { errBox.textContent = ui().need; return false; }
    return true;
  }

  function build() {
    form = document.getElementById('travelSearchForm');
    if (!form || form.dataset.wiz) return;
    form.dataset.wiz = '1';
    const u = ui();
    const kids = Array.from(form.children);
    const fromF = kids.find((k) => k.querySelector && k.querySelector('#departure'));
    const swapB = kids.find((k) => k.id === 'swapLocations');
    const toF = kids.find((k) => k.querySelector && k.querySelector('#destination'));
    const dateF = kids.find((k) => k.querySelector && k.querySelector('#travelDate'));
    const guestF = kids.find((k) => k.querySelector && k.querySelector('#guests'));
    const submitB = kids.find((k) => k.classList && k.classList.contains('search-button'));
    if (!fromF || !toF || !dateF || !guestF || !submitB) return;

    form.classList.add('wiz-form');

    const mk = (label) => {
      const s = document.createElement('div');
      s.className = 'wiz-step';
      const h = document.createElement('div');
      h.className = 'wiz-label';
      h.textContent = label;
      s.appendChild(h);
      return s;
    };

    const s1 = mk(u.route);
    const recentWrap = document.createElement('div');
    recentWrap.className = 'wiz-recent';
    s1.appendChild(recentWrap);
    s1.appendChild(fromF); if (swapB) s1.appendChild(swapB); s1.appendChild(toF);

    const s2 = mk(u.when);
    s2.appendChild(dateF); s2.appendChild(guestF);

    const s3 = mk(u.review);
    summaryBox = document.createElement('div');
    summaryBox.className = 'wiz-summary';
    s3.appendChild(summaryBox);
    s3.appendChild(submitB);

    errBox = document.createElement('div');
    errBox.className = 'wiz-error';
    errBox.setAttribute('role', 'alert');

    nav = document.createElement('div');
    nav.className = 'wiz-nav';
    const back = document.createElement('button');
    back.type = 'button'; back.className = 'wiz-back'; back.textContent = u.back;
    back.addEventListener('click', () => show(Math.max(0, step - 1)));
    const next = document.createElement('button');
    next.type = 'button'; next.className = 'wiz-next'; next.textContent = u.next + ' →';
    next.addEventListener('click', () => { if (valid(step)) show(Math.min(steps.length - 1, step + 1)); });
    nav.appendChild(back); nav.appendChild(next);

    const prog = document.createElement('div');
    prog.className = 'wiz-progress';
    dots = [0, 1, 2].map(() => { const d = document.createElement('span'); prog.appendChild(d); return d; });

    form.textContent = '';
    form.appendChild(prog);
    steps = [s1, s2, s3];
    steps.forEach((s) => form.appendChild(s));
    form.appendChild(errBox);
    form.appendChild(nav);

    const f = fields();
    if (f.date) f.date.min = new Date().toISOString().slice(0, 10);
    form.addEventListener('submit', saveRecent);

    function renderRecent() {
      const list = getRecent();
      recentWrap.innerHTML = '';
      if (!list.length) return;
      const lab = document.createElement('div');
      lab.className = 'wiz-recent-label';
      lab.textContent = ui().recent;
      recentWrap.appendChild(lab);
      list.forEach((r) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.textContent = r.from + ' → ' + r.to;
        b.addEventListener('click', () => { fields().from.value = r.from; fields().to.value = r.to; errBox.textContent = ''; });
        recentWrap.appendChild(b);
      });
    }
    renderRecent();
    form.addEventListener('submit', () => setTimeout(renderRecent, 50));

    new MutationObserver(() => {
      const uu = ui();
      steps[0].querySelector('.wiz-label').textContent = uu.route;
      steps[1].querySelector('.wiz-label').textContent = uu.when;
      steps[2].querySelector('.wiz-label').textContent = uu.review;
      nav.querySelector('.wiz-back').textContent = uu.back;
      nav.querySelector('.wiz-next').textContent = uu.next + ' →';
      if (step === steps.length - 1) renderSummary();
      renderRecent();
    }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });

    show(0);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build);
  else build();
})();
