/* SARA VIA Group Trip Board - front-end demo. State stays on the device (localStorage).
   The Pi button reuses the site's existing createPiPayment only; no new payment code. */
(() => {
  'use strict';

  const UI = {
    en: { title: 'Group Trip Board', sub: 'Plan together: vote on trip ideas, split the cost, pay your share in Pi.', ph: 'e.g. Maldives, 5 nights, beach villa', add: 'Add idea', vote: 'Vote', voted: 'Voted', votes: 'votes', travelers: 'Travelers', budget: 'Total budget (π Pi)', share: 'Share per traveler', pay: 'Pay my share in Pi', preview: 'Payments use Test-Pi on the Pi Testnet only. No real Pi or money moves.', reset: 'Reset board', empty: 'No ideas yet. Add the first one and share the board with your group.' },
    ar: { title: 'لوحة رحلة المجموعة', sub: 'خططوا معاً: صوّتوا على الأفكار، قسّموا التكلفة، وادفعوا حصتكم بـ Pi.', ph: 'مثال: المالديف، 5 ليالٍ، فيلا على الشاطئ', add: 'أضف فكرة', vote: 'صوّت', voted: 'صوّتت', votes: 'أصوات', travelers: 'المسافرون', budget: 'الميزانية الكلية (دولار)', share: 'الحصة لكل مسافر', pay: 'ادفع حصتي بـ Pi', preview: 'معاينة تجريبية - المدفوعات غير مفعّلة بعد، ولا يتحرك مال حقيقي.', reset: 'تصفير اللوحة', empty: 'لا أفكار بعد. أضف أول فكرة وشارك اللوحة مع مجموعتك.' },
    tr: { title: 'Grup Gezisi Panosu', sub: 'Birlikte planlayın: fikirlere oy verin, maliyeti bölüşün, payınızı Pi ile ödeyin.', ph: 'örn. Maldivler, 5 gece', add: 'Fikir ekle', vote: 'Oy ver', voted: 'Oy verildi', votes: 'oy', travelers: 'Gezginler', budget: 'Toplam bütçe (π Pi)', share: 'Kişi başı pay', pay: 'Payımı Pi ile öde', preview: 'Demo önizleme - ödemeler henüz canlı değil.', reset: 'Panoyu sıfırla', empty: 'Henüz fikir yok. İlkini ekleyin.' },
    es: { title: 'Tablero de viaje en grupo', sub: 'Planifiquen juntos: voten ideas, dividan el costo, paguen su parte en Pi.', ph: 'ej. Maldivas, 5 noches', add: 'Añadir idea', vote: 'Votar', voted: 'Votado', votes: 'votos', travelers: 'Viajeros', budget: 'Presupuesto total (π Pi)', share: 'Parte por viajero', pay: 'Pagar mi parte en Pi', preview: 'Vista previa de demostración - los pagos aún no están activos.', reset: 'Reiniciar tablero', empty: 'Aún no hay ideas. Añade la primera.' },
    de: { title: 'Gruppenreise-Board', sub: 'Gemeinsam planen: über Ideen abstimmen, Kosten teilen, Anteil in Pi zahlen.', ph: 'z. B. Malediven, 5 Nächte', add: 'Idee hinzufügen', vote: 'Abstimmen', voted: 'Abgestimmt', votes: 'Stimmen', travelers: 'Reisende', budget: 'Gesamtbudget (π Pi)', share: 'Anteil pro Person', pay: 'Meinen Anteil in Pi zahlen', preview: 'Demo-Vorschau - Zahlungen sind noch nicht aktiv.', reset: 'Board zurücksetzen', empty: 'Noch keine Ideen. Füge die erste hinzu.' },
    hi: { title: 'ग्रुप ट्रिप बोर्ड', sub: 'साथ मिलकर योजना बनाएं: विचारों पर वोट करें, लागत बाँटें, Pi में अपना हिस्सा चुकाएं।', ph: 'जैसे मालदीव, 5 रातें', add: 'विचार जोड़ें', vote: 'वोट', voted: 'वोट दिया', votes: 'वोट', travelers: 'यात्री', budget: 'कुल बजट (π Pi)', share: 'प्रति यात्री हिस्सा', pay: 'मेरा हिस्सा Pi में चुकाएं', preview: 'डेमो पूर्वावलोकन - भुगतान अभी चालू नहीं हैं।', reset: 'बोर्ड रीसेट करें', empty: 'अभी कोई विचार नहीं। पहला जोड़ें।' },
    zh: { title: '团体旅行板', sub: '一起规划：为旅行创意投票、分摊费用、用 Pi 支付您的份额。', ph: '例如：马尔代夫，5晚', add: '添加创意', vote: '投票', voted: '已投票', votes: '票', travelers: '旅行者', budget: '总预算 (π Pi)', share: '每人份额', pay: '用 Pi 支付我的份额', preview: '演示预览 - 支付尚未开通。', reset: '重置面板', empty: '还没有创意。添加第一个吧。' },
    ja: { title: 'グループ旅行ボード', sub: 'みんなで計画：アイデアに投票し、費用を割り勘し、Piで自分の分を支払う。', ph: '例：モルディブ、5泊', add: 'アイデアを追加', vote: '投票', voted: '投票済み', votes: '票', travelers: '旅行者', budget: '総予算 (π Pi)', share: '一人あたりの負担', pay: '自分の分をPiで支払う', preview: 'デモプレビュー - 支払いはまだ利用できません。', reset: 'ボードをリセット', empty: 'まだアイデアがありません。最初の一つを追加。' },
    fr: { title: 'Tableau de voyage en groupe', sub: 'Planifiez ensemble : votez pour des idées, partagez les frais, payez votre part en Pi.', ph: 'ex. Maldives, 5 nuits', add: 'Ajouter une idée', vote: 'Voter', voted: 'Voté', votes: 'votes', travelers: 'Voyageurs', budget: 'Budget total (π Pi)', share: 'Part par voyageur', pay: 'Payer ma part en Pi', preview: 'Aperçu démo - les paiements ne sont pas encore actifs.', reset: 'Réinitialiser', empty: 'Aucune idée pour le moment. Ajoutez la première.' },
    pt: { title: 'Quadro de viagem em grupo', sub: 'Planejem juntos: votem em ideias, dividam o custo, paguem sua parte em Pi.', ph: 'ex. Maldivas, 5 noites', add: 'Adicionar ideia', vote: 'Votar', voted: 'Votado', votes: 'votos', travelers: 'Viajantes', budget: 'Orçamento total (π Pi)', share: 'Parte por viajante', pay: 'Pagar minha parte em Pi', preview: 'Prévia de demonstração - os pagamentos ainda não estão ativos.', reset: 'Redefinir quadro', empty: 'Sem ideias ainda. Adicione a primeira.' },
    ru: { title: 'Доска группового путешествия', sub: 'Планируйте вместе: голосуйте за идеи, делите расходы, платите свою долю в Pi.', ph: 'напр. Мальдивы, 5 ночей', add: 'Добавить идею', vote: 'Голосовать', voted: 'Проголосовано', votes: 'голосов', travelers: 'Путешественники', budget: 'Общий бюджет (π Pi)', share: 'Доля на человека', pay: 'Оплатить мою долю в Pi', preview: 'Демо-превью - платежи ещё не активны.', reset: 'Сбросить доску', empty: 'Идей пока нет. Добавьте первую.' },
    it: { title: 'Bacheca viaggio di gruppo', sub: 'Pianificate insieme: votate le idee, dividete il costo, pagate la vostra quota in Pi.', ph: 'es. Maldive, 5 notti', add: 'Aggiungi idea', vote: 'Vota', voted: 'Votato', votes: 'voti', travelers: 'Viaggiatori', budget: 'Budget totale (π Pi)', share: 'Quota per persona', pay: 'Paga la mia quota in Pi', preview: 'Anteprima demo - i pagamenti non sono ancora attivi.', reset: 'Reimposta bacheca', empty: 'Nessuna idea ancora. Aggiungi la prima.' },
    id: { title: 'Papan Perjalanan Grup', sub: 'Rencanakan bersama: pilih ide, bagi biaya, bayar bagian Anda dengan Pi.', ph: 'mis. Maladewa, 5 malam', add: 'Tambah ide', vote: 'Pilih', voted: 'Dipilih', votes: 'suara', travelers: 'Pelancong', budget: 'Total anggaran (π Pi)', share: 'Bagian per orang', pay: 'Bayar bagian saya dengan Pi', preview: 'Pratinjau demo - pembayaran belum aktif.', reset: 'Atur ulang papan', empty: 'Belum ada ide. Tambahkan yang pertama.' },
    ur: { title: 'گروپ ٹرپ بورڈ', sub: 'مل کر منصوبہ بندی کریں: آئیڈیاز پر ووٹ دیں، لاگت تقسیم کریں، اپنا حصہ Pi میں ادا کریں۔', ph: 'مثلاً مالدیپ، 5 راتیں', add: 'آئیڈیا شامل کریں', vote: 'ووٹ', voted: 'ووٹ دے دیا', votes: 'ووٹ', travelers: 'مسافر', budget: 'کل بجٹ (π Pi)', share: 'فی مسافر حصہ', pay: 'میرا حصہ Pi میں ادا کریں', preview: 'ڈیمو پیش منظر - ادائیگیاں ابھی فعال نہیں ہیں۔', reset: 'بورڈ ری سیٹ کریں', empty: 'ابھی کوئی آئیڈیا نہیں۔ پہلا شامل کریں۔' },
    bn: { title: 'গ্রুপ ট্রিপ বোর্ড', sub: 'একসাথে পরিকল্পনা করুন: আইডিয়ায় ভোট দিন, খরচ ভাগ করুন, Pi-তে আপনার অংশ পরিশোধ করুন।', ph: 'যেমন মালদ্বীপ, ৫ রাত', add: 'আইডিয়া যোগ করুন', vote: 'ভোট', voted: 'ভোট দিয়েছেন', votes: 'ভোট', travelers: 'ভ্রমণকারী', budget: 'মোট বাজেট (π Pi)', share: 'জনপ্রতি অংশ', pay: 'আমার অংশ Pi-তে দেব', preview: 'ডেমো প্রিভিউ - পেমেন্ট এখনও চালু হয়নি।', reset: 'বোর্ড রিসেট', empty: 'এখনো কোনো আইডিয়া নেই। প্রথমটি যোগ করুন।' },
    fa: { title: 'بورد سفر گروهی', sub: 'با هم برنامه‌ریزی کنید: به ایده‌ها رأی دهید، هزینه را تقسیم کنید، سهم خود را با Pi بپردازید.', ph: 'مثلاً مالدیو، ۵ شب', add: 'افزودن ایده', vote: 'رأی', voted: 'رأی داده شد', votes: 'رأی', travelers: 'مسافران', budget: 'بودجه کل (دلار)', share: 'سهم هر مسافر', pay: 'پرداخت سهم من با Pi', preview: 'پیش‌نمایش آزمایشی - پرداخت‌ها هنوز فعال نیست.', reset: 'بازنشانی بورد', empty: 'هنوز ایده‌ای نیست. اولین را اضافه کنید.' },
    ko: { title: '그룹 여행 보드', sub: '함께 계획하세요: 아이디어에 투표하고, 비용을 나누고, Pi로 내 몫을 결제하세요.', ph: '예: 몰디브, 5박', add: '아이디어 추가', vote: '투표', voted: '투표함', votes: '표', travelers: '여행자', budget: '총 예산 (π Pi)', share: '1인당 몫', pay: '내 몫을 Pi로 결제', preview: '데모 미리보기 - 결제는 아직 활성화되지 않았습니다.', reset: '보드 초기화', empty: '아직 아이디어가 없습니다. 첫 번째를 추가하세요.' },
    vi: { title: 'Bảng chuyến đi nhóm', sub: 'Lên kế hoạch cùng nhau: bình chọn ý tưởng, chia chi phí, trả phần của bạn bằng Pi.', ph: 'vd. Maldives, 5 đêm', add: 'Thêm ý tưởng', vote: 'Bình chọn', voted: 'Đã bình chọn', votes: 'phiếu', travelers: 'Du khách', budget: 'Tổng ngân sách (π Pi)', share: 'Phần mỗi người', pay: 'Trả phần của tôi bằng Pi', preview: 'Bản xem thử demo - thanh toán chưa hoạt động.', reset: 'Đặt lại bảng', empty: 'Chưa có ý tưởng. Thêm ý tưởng đầu tiên.' },
    nl: { title: 'Groepsreis-bord', sub: 'Plan samen: stem op ideeën, verdeel de kosten, betaal je aandeel in Pi.', ph: 'bijv. Malediven, 5 nachten', add: 'Idee toevoegen', vote: 'Stemmen', voted: 'Gestemd', votes: 'stemmen', travelers: 'Reizigers', budget: 'Totaalbudget (π Pi)', share: 'Aandeel per persoon', pay: 'Betaal mijn aandeel in Pi', preview: 'Demo-preview - betalingen zijn nog niet actief.', reset: 'Bord resetten', empty: 'Nog geen ideeën. Voeg de eerste toe.' },
    pl: { title: 'Tablica podróży grupowej', sub: 'Planujcie razem: głosujcie na pomysły, dzielcie koszty, płaćcie swój udział w Pi.', ph: 'np. Malediwy, 5 nocy', add: 'Dodaj pomysł', vote: 'Głosuj', voted: 'Zagłosowano', votes: 'głosów', travelers: 'Podróżni', budget: 'Budżet całkowity (π Pi)', share: 'Udział na osobę', pay: 'Zapłać mój udział w Pi', preview: 'Podgląd demo - płatności nie są jeszcze aktywne.', reset: 'Resetuj tablicę', empty: 'Brak pomysłów. Dodaj pierwszy.' }
  };

  const lang = () => (document.documentElement.lang || 'en').split('-')[0];
  const ui = () => UI[lang()] || UI.en;
  const KEY = 'sara-via-group-trip';

  let state;
  try { state = JSON.parse(localStorage.getItem(KEY)) || null; } catch (e) { state = null; }
  if (!state || !Array.isArray(state.ideas)) state = { ideas: [], voted: [], travelers: 2, budget: 0 };

  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} };
  const share = () => Math.max(0, (+state.budget || 0)) / Math.max(1, state.travelers | 0);

  let root;
  const el = (tag, cls, text) => { const d = document.createElement(tag); if (cls) d.className = cls; if (text != null) d.textContent = text; return d; };

  function render() {
    const u = ui();
    root.querySelector('.gt-sub').textContent = u.sub;
    root.querySelector('.gt-add').textContent = u.add;
    root.querySelector('.gt-input').placeholder = u.ph;
    root.querySelector('.gt-trav-label').textContent = u.travelers;
    root.querySelector('.gt-bud-label').textContent = u.budget;
    root.querySelector('.gt-reset').textContent = u.reset;
    root.querySelector('.gt-preview').textContent = u.preview;
    root.querySelector('.gt-trav-count').textContent = state.travelers;
    const budgetInput = root.querySelector('.gt-budget');
    if (document.activeElement !== budgetInput) budgetInput.value = state.budget || '';

    const list = root.querySelector('.gt-list');
    list.innerHTML = '';
    if (!state.ideas.length) {
      list.appendChild(el('p', 'gt-empty', u.empty));
    } else {
      [...state.ideas].sort((a, b) => b.votes - a.votes).forEach((idea) => {
        const row = el('div', 'gt-idea');
        const has = state.voted.includes(idea.id);
        const btn = el('button', 'gt-vote' + (has ? ' gt-voted' : ''), (has ? u.voted : u.vote) + ' · ' + idea.votes + ' ' + u.votes);
        btn.type = 'button';
        btn.addEventListener('click', () => {
          if (state.voted.includes(idea.id)) { idea.votes = Math.max(0, idea.votes - 1); state.voted = state.voted.filter((x) => x !== idea.id); }
          else { idea.votes += 1; state.voted.push(idea.id); }
          save(); render();
        });
        row.appendChild(el('span', 'gt-name', idea.name));
        row.appendChild(btn);
        list.appendChild(row);
      });
    }

    const s = share();
    root.querySelector('.gt-share-val').textContent = s > 0 ? 'π ' + s.toFixed(2) : '—';
    const payBtn = root.querySelector('.gt-pay');
    payBtn.textContent = 'π ' + u.pay;
    payBtn.disabled = !(s > 0);
    root.querySelector('.gt-share-label').textContent = u.share;
  }

  function build() {
    if (document.getElementById('groupTripBoard')) return;
    const u = ui();
    root = el('section', 'gt-section');
    root.id = 'groupTripBoard';
    root.setAttribute('aria-label', u.title);

    const head = el('div', 'gt-head');
    head.appendChild(el('h2', 'gt-title', u.title));
    head.appendChild(el('p', 'gt-sub', u.sub));
    root.appendChild(head);

    const addRow = el('div', 'gt-add-row');
    const input = el('input', 'gt-input'); input.type = 'text'; input.maxLength = 80;
    const addBtn = el('button', 'gt-add', u.add); addBtn.type = 'button';
    const doAdd = () => {
      const name = input.value.trim();
      if (!name) return;
      state.ideas.push({ id: Date.now() + '', name, votes: 0 });
      input.value = ''; save(); render();
    };
    addBtn.addEventListener('click', doAdd);
    input.addEventListener('keydown', (e) => { if (e.key === 'Enter') doAdd(); });
    addRow.appendChild(input); addRow.appendChild(addBtn);
    root.appendChild(addRow);

    root.appendChild(el('div', 'gt-list'));

    const calc = el('div', 'gt-calc');
    const travWrap = el('div', 'gt-field');
    travWrap.appendChild(el('span', 'gt-trav-label', u.travelers));
    const stepper = el('div', 'gt-stepper');
    const minus = el('button', 'gt-step', '−'); minus.type = 'button';
    const plus = el('button', 'gt-step', '+'); plus.type = 'button';
    const count = el('span', 'gt-trav-count', String(state.travelers));
    minus.addEventListener('click', () => { state.travelers = Math.max(1, state.travelers - 1); save(); render(); });
    plus.addEventListener('click', () => { state.travelers = Math.min(30, state.travelers + 1); save(); render(); });
    stepper.appendChild(minus); stepper.appendChild(count); stepper.appendChild(plus);
    travWrap.appendChild(stepper);
    const budWrap = el('div', 'gt-field');
    budWrap.appendChild(el('span', 'gt-bud-label', u.budget));
    const budget = el('input', 'gt-budget'); budget.type = 'number'; budget.min = '0'; budget.step = '10';
    budget.addEventListener('input', () => { state.budget = Math.max(0, +budget.value || 0); save(); render(); });
    budWrap.appendChild(budget);
    calc.appendChild(travWrap); calc.appendChild(budWrap);
    root.appendChild(calc);

    const shareRow = el('div', 'gt-share-row');
    shareRow.appendChild(el('span', 'gt-share-label', u.share));
    shareRow.appendChild(el('strong', 'gt-share-val', '—'));
    root.appendChild(shareRow);

    const payBtn = el('button', 'gt-pay', 'π'); payBtn.type = 'button';
    payBtn.addEventListener('click', () => {
      const s = share();
      if (s <= 0) { budget.focus(); budget.style.outline = '2px solid #d9bd68'; setTimeout(() => { budget.style.outline = ''; }, 1500); return; }
      if (typeof window.createPiPayment === 'function') {
        Promise.resolve(window.createPiPayment({ amount: +s.toFixed(2), memo: 'SARA VIA Group Trip Share', metadata: { purpose: 'group_trip_share' } })).catch(() => {});
      }
    });
    root.appendChild(payBtn);
    root.appendChild(el('p', 'gt-preview', u.preview));

    const reset = el('button', 'gt-reset', u.reset); reset.type = 'button';
    reset.addEventListener('click', () => { state = { ideas: [], voted: [], travelers: 2, budget: 0 }; save(); render(); });
    root.appendChild(reset);

    const footer = document.querySelector('footer');
    if (footer) footer.parentNode.insertBefore(root, footer); else document.body.appendChild(root);
    render();
  }

  const start = () => { build(); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
  new MutationObserver(() => { if (root) render(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
})();
