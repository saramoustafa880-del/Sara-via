/* SARA VIA: bottom tab bar (mobile), Past trips and Profile sheets. Demo data stays on this device. */
(function () {
  'use strict';
  if (window.__svMobileNav) return;
  window.__svMobileNav = true;
  var BOOK_KEY = 'sara-via-demo-bookings';
  var TX = {
    en: { home: 'Home', trips: 'Trips', group: 'Group', past: 'Past trips', me: 'Profile', close: 'Close',
      pastT: 'Past trips', pastSub: 'Demo reservations saved on this device only. Nothing here is a real booking and no real Pi was spent.',
      none: 'No demo trips yet. Reserve a sample trip and it will appear here.', browse: 'Browse trips', repeat: 'Repeat this trip',
      repeatNote: 'Opens the trip again so you can choose dates and reserve a new demo.', ref: 'Ref', guests: 'guests', guest: 'guest', nights: 'nights',
      demo: 'Demo, Test-Pi', clear: 'Clear past trips from this device', cleared: 'Past trips cleared on this device.', del: 'Remove',
      meT: 'Profile', signed: 'Signed in with Pi as', notSigned: 'Not signed in yet.', connect: 'Connect Pi', openPi: 'Sign-in works inside Pi Browser.',
      points: 'Demo points', pointsNote: 'No value, cannot be transferred.', tripsN: 'Demo trips on this device', legal: 'Privacy', terms: 'Terms', safety: 'Safety', credits: 'Credits',
      note: 'Testnet demo. Payments use Test-Pi with no monetary value.',
      winOpen: 'Demo change window: free changes and cancellation end in', winShut: 'Demo change window closed (48 h before the trip). Changes are no longer possible.', winNote: 'Example rule for this demo only. Real windows are set by each provider and shown before payment.', cancel: 'Cancel demo reservation', cancelledT: 'Cancelled (demo). Nothing was charged or refunded.' },
    ar: { home: 'الرئيسية', trips: 'الرحلات', group: 'المجموعة', past: 'رحلاتي', me: 'حسابي', close: 'إغلاق',
      pastT: 'رحلاتي السابقة', pastSub: 'حجوزات تجريبية محفوظة على هذا الجهاز فقط. ليست حجوزات حقيقية ولم يُصرف أي Pi حقيقي.',
      none: 'لا توجد رحلات تجريبية بعد. احجزي رحلة تجريبية وستظهر هنا.', browse: 'تصفحي الرحلات', repeat: 'كرري هذه الرحلة',
      repeatNote: 'تفتح الرحلة من جديد لتختاري التاريخ وتحجزي نسخة تجريبية جديدة.', ref: 'رقم', guests: 'ضيوف', guest: 'ضيف', nights: 'ليالٍ',
      demo: 'تجريبي، Test-Pi', clear: 'امسحي الرحلات السابقة من هذا الجهاز', cleared: 'تم مسح الرحلات السابقة من هذا الجهاز.', del: 'حذف',
      meT: 'حسابي', signed: 'مسجلة الدخول عبر Pi باسم', notSigned: 'لم يتم تسجيل الدخول بعد.', connect: 'اربطي Pi', openPi: 'تسجيل الدخول يعمل داخل Pi Browser.',
      points: 'نقاط تجريبية', pointsNote: 'بدون قيمة ولا يمكن تحويلها.', tripsN: 'رحلات تجريبية على هذا الجهاز', legal: 'الخصوصية', terms: 'الشروط', safety: 'الأمان', credits: 'الحقوق',
      note: 'نسخة تجريبية على Testnet. الدفع بـ Test-Pi بلا قيمة مالية.',
      winOpen: 'نافذة التعديل التجريبية: التعديل والإلغاء المجاني ينتهيان بعد', winShut: 'انتهت نافذة التعديل التجريبية (قبل الرحلة بـ 48 ساعة). لا يمكن التعديل الآن.', winNote: 'قاعدة مثال لهذه النسخة التجريبية فقط. كل مزوّد يحدد نوافذه الحقيقية وتظهر قبل الدفع.', cancel: 'ألغي الحجز التجريبي', cancelledT: 'أُلغي (تجريبي). لم يُخصم أو يُسترد أي مبلغ.' }
  };
  function T() { var l = (document.documentElement.lang || 'en').slice(0, 2); return TX[l] || TX.en; }
  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  function bookings() { try { var l = JSON.parse(localStorage.getItem(BOOK_KEY) || '[]'); return Array.isArray(l) ? l : []; } catch (_) { return []; } }
  function saveBookings(l) { try { localStorage.setItem(BOOK_KEY, JSON.stringify(l)); } catch (_) {} }

  var css = [
    '.svn-bar{display:none}',
    '@media(max-width:820px){',
    'body{padding-bottom:78px}',
    '.svn-bar{display:flex;position:fixed;left:0;right:0;bottom:0;z-index:70;background:rgba(6,17,31,.96);backdrop-filter:blur(12px);border-top:1px solid rgba(217,189,104,.28);padding:6px 6px calc(6px + env(safe-area-inset-bottom));justify-content:space-around}',
    '.svn-tab{flex:1;min-width:0;min-height:52px;background:none;border:0;color:#aab7c8;font:600 11px "DM Sans",system-ui,sans-serif;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;border-radius:12px;cursor:pointer}',
    '.svn-tab svg{width:22px;height:22px;stroke:currentColor;fill:none;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}',
    '.svn-tab[aria-current="true"],.svn-tab:active{color:#d9bd68}',
    '.svn-tab:focus-visible{outline:2px solid #d9bd68;outline-offset:-2px}',
    '.svc-fab{bottom:88px!important}.svc-panel{bottom:152px!important}.pi-status{bottom:88px!important}',
    '}',
    '.svn-ov{position:fixed;inset:0;z-index:90;background:rgba(3,8,16,.7);display:flex;align-items:flex-end;justify-content:center}',
    '.svn-sheet{width:100%;max-width:560px;max-height:86vh;overflow:auto;background:#0b1a2d;color:#edf2f7;border:1px solid rgba(217,189,104,.3);border-radius:22px 22px 0 0;padding:20px 18px calc(24px + env(safe-area-inset-bottom));font-family:"DM Sans",system-ui,sans-serif}',
    '.svn-h{display:flex;justify-content:space-between;align-items:center;gap:10px}',
    '.svn-h h2{font:600 22px "Playfair Display",Georgia,serif;margin:0}',
    '.svn-x{min-width:44px;min-height:44px;border-radius:12px;border:1px solid rgba(255,255,255,.15);background:none;color:#edf2f7;font-size:18px;cursor:pointer}',
    '.svn-sub{color:#aab7c8;font-size:14px;line-height:1.5;margin:6px 0 14px}',
    '.svn-card{border:1px solid rgba(255,255,255,.1);border-radius:16px;padding:14px;margin-bottom:12px;background:rgba(255,255,255,.03)}',
    '.svn-card h3{margin:0 0 4px;font-size:16px}',
    '.svn-meta{color:#aab7c8;font-size:13px;line-height:1.5}',
    '.svn-badge{display:inline-block;margin-top:6px;padding:2px 9px;border-radius:999px;background:rgba(217,189,104,.14);color:#d9bd68;font-size:11px;font-weight:700}',
    '.svn-row{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}',
    '.svn-btn{min-height:44px;padding:0 16px;border-radius:12px;border:0;background:linear-gradient(135deg,#e7cf86,#c9a645);color:#05101d;font:700 14px "DM Sans",system-ui,sans-serif;cursor:pointer}',
    '.svn-btn.alt{background:none;border:1px solid rgba(217,189,104,.5);color:#d9bd68}',
    '.svn-note{color:#718096;font-size:12px;margin-top:6px;line-height:1.5}',
    '.svn-links{display:flex;gap:14px;flex-wrap:wrap;margin:14px 0 4px}.svn-links a{color:#d9bd68;font-size:14px;min-height:32px;display:inline-flex;align-items:center}',
    '.svn-stat{display:flex;justify-content:space-between;padding:10px 0;border-bottom:1px solid rgba(255,255,255,.08);font-size:14px}'
  ].join('\n');
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  var ICON = {
    home: '<path d="M3 20.5h18"/><path d="M5 20.5V10l7-5.5 7 5.5v10.5"/><path d="M9.5 20.5V15a2.5 2.5 0 015 0v5.5"/>',
    trips: '<circle cx="12" cy="12" r="9"/><path d="M15.8 8.2l-2.1 5.5-5.5 2.1 2.1-5.5z"/>',
    group: '<circle cx="12" cy="8.5" r="2.8"/><path d="M6.5 19c0-3 2.5-5 5.5-5s5.5 2 5.5 5"/><circle cx="5" cy="10.5" r="1.9"/><circle cx="19" cy="10.5" r="1.9"/><path d="M2 17.5c.2-1.8 1.4-3 3-3M22 17.5c-.2-1.8-1.4-3-3-3"/>',
    past: '<path d="M4 12a8 8 0 102.4-5.7"/><path d="M4 4.5v4h4"/><path d="M12 8v4.2l3 1.8"/>',
    me: '<circle cx="12" cy="8.5" r="3.5"/><path d="M5 20c0-3.9 3.1-6.5 7-6.5s7 2.6 7 6.5"/>'
  };
  var bar, tabs = {};
  function tabBtn(key, onClick) {
    var b = el('button', 'svn-tab'); b.type = 'button'; b.dataset.k = key;
    var s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('aria-hidden', 'true'); s.innerHTML = ICON[key];
    b.appendChild(s); b.appendChild(el('span', null, T()[key])); b.addEventListener('click', onClick); tabs[key] = b; return b;
  }
  function goto(id) {
    closeSheet();
    var n = document.getElementById(id);
    if (n) n.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  function mark(k) { Object.keys(tabs).forEach(function (x) { tabs[x].setAttribute('aria-current', x === k ? 'true' : 'false'); }); }

  var ov = null, lastFocus = null;
  function closeSheet() { if (winTimer) { clearInterval(winTimer); winTimer = null; } if (ov) { ov.remove(); ov = null; document.removeEventListener('keydown', onKey); if (lastFocus && lastFocus.focus) lastFocus.focus(); } }
  function onKey(e) { if (e.key === 'Escape') closeSheet(); }
  function openSheet(title, build, k) {
    closeSheet(); lastFocus = document.activeElement; mark(k);
    ov = el('div', 'svn-ov'); var sh = el('div', 'svn-sheet'); sh.setAttribute('role', 'dialog'); sh.setAttribute('aria-modal', 'true'); sh.setAttribute('aria-label', title);
    var h = el('div', 'svn-h'); h.appendChild(el('h2', null, title));
    var x = el('button', 'svn-x', '\u00d7'); x.type = 'button'; x.setAttribute('aria-label', T().close); x.addEventListener('click', closeSheet); h.appendChild(x);
    sh.appendChild(h); build(sh); ov.appendChild(sh);
    ov.addEventListener('click', function (e) { if (e.target === ov) closeSheet(); });
    document.body.appendChild(ov); document.addEventListener('keydown', onKey); x.focus();
  }

  var DEADLINE_H = 48, winTimer = null;
  function deadlineOf(r) { var d = new Date(String(r.date || '') + 'T00:00:00'); return isNaN(d.getTime()) ? null : d.getTime() - DEADLINE_H * 3600000; }
  function leftText(ms) { var m = Math.floor(ms / 60000), d = Math.floor(m / 1440), h = Math.floor((m % 1440) / 60), mm = m % 60; return (d ? d + 'd ' : '') + h + 'h ' + mm + 'm'; }
  function tickWin() { [].forEach.call(document.querySelectorAll('.svn-win'), function (w) { if (w._u) w._u(); }); }
  function repeatTrip(rec) {
    closeSheet();
    var S = window.SaraViaTrips;
    var ok = false;
    try { if (S && S.repeat) ok = S.repeat(rec.item, rec.guests); } catch (_) {}
    if (!ok && S && S.open) { try { S.open(rec.title); ok = true; } catch (_) {} }
    if (!ok) goto('svTrips');
  }
  function pastSheet() {
    var t = T();
    openSheet(t.pastT, function (sh) {
      sh.appendChild(el('p', 'svn-sub', t.pastSub));
      var list = bookings();
      if (!list.length) {
        sh.appendChild(el('p', 'svn-sub', t.none));
        var b = el('button', 'svn-btn', t.browse); b.type = 'button'; b.addEventListener('click', function () { goto('svTrips'); mark('trips'); }); sh.appendChild(b);
        return;
      }
      list.forEach(function (r, i) {
        var c = el('div', 'svn-card'); c.appendChild(el('h3', null, String(r.title || r.item || '')));
        var parts = [];
        if (r.date) parts.push(String(r.date));
        if (r.guests) parts.push(r.guests + ' ' + (r.guests === 1 ? t.guest : t.guests));
        if (r.nights) parts.push(r.nights + ' ' + t.nights);
        if (r.ref) parts.push(t.ref + ' ' + r.ref);
        c.appendChild(el('div', 'svn-meta', parts.join(' \u00b7 ')));
        c.appendChild(el('span', 'svn-badge', t.demo));
        var dlMs = deadlineOf(r), open = false;
        if (r.status === 'cancelled') { c.appendChild(el('div', 'svn-note', t.cancelledT)); }
        else if (dlMs != null) {
          var w = el('div', 'svn-win'); w.style.cssText = 'margin-top:8px;font-size:13px;color:#d9bd68;font-weight:600';
          w._u = function () { var ms = dlMs - Date.now(); w.textContent = ms > 0 ? t.winOpen + ' ' + leftText(ms) : t.winShut; };
          w._u(); open = dlMs - Date.now() > 0; c.appendChild(w); c.appendChild(el('div', 'svn-note', t.winNote));
        }
        var row = el('div', 'svn-row');
        var rp = el('button', 'svn-btn', t.repeat); rp.type = 'button'; rp.addEventListener('click', function () { repeatTrip(r); }); row.appendChild(rp);
        if (open) { var cb = el('button', 'svn-btn alt', t.cancel); cb.type = 'button'; cb.addEventListener('click', function () { var l = bookings(); if (l[i]) { l[i].status = 'cancelled'; l[i].cancelledAt = new Date().toISOString(); saveBookings(l); } pastSheet(); }); row.appendChild(cb); }
        var dl = el('button', 'svn-btn alt', t.del); dl.type = 'button'; dl.addEventListener('click', function () { var l = bookings(); l.splice(i, 1); saveBookings(l); pastSheet(); }); row.appendChild(dl);
        c.appendChild(row); c.appendChild(el('div', 'svn-note', t.repeatNote)); sh.appendChild(c);
      });
      if (!winTimer) winTimer = setInterval(tickWin, 30000);
      var cl = el('button', 'svn-btn alt', t.clear); cl.type = 'button'; cl.addEventListener('click', function () { saveBookings([]); pastSheet(); }); sh.appendChild(cl);
    }, 'past');
  }
  function meSheet() {
    var t = T();
    openSheet(t.meT, function (sh) {
      var pb = document.getElementById('connectPiButton');
      var on = pb && pb.classList.contains('pi-connected');
      var name = on ? (pb.textContent || '').replace('\u03c0', '').trim() : '';
      var c = el('div', 'svn-card');
      if (on && name) { c.appendChild(el('div', 'svn-meta', t.signed)); c.appendChild(el('h3', null, name)); }
      else {
        c.appendChild(el('h3', null, t.notSigned)); c.appendChild(el('div', 'svn-meta', t.openPi));
        var b = el('button', 'svn-btn', '\u03c0 ' + t.connect); b.type = 'button'; b.style.marginTop = '10px';
        b.addEventListener('click', function () { closeSheet(); if (pb) pb.click(); }); c.appendChild(b);
      }
      sh.appendChild(c);
      var pts = 0; try { pts = window.SaraViaTrips && window.SaraViaTrips.points ? window.SaraViaTrips.points() : 0; } catch (_) {}
      var s1 = el('div', 'svn-stat'); s1.appendChild(el('span', null, t.points)); s1.appendChild(el('strong', null, String(pts))); sh.appendChild(s1);
      var s2 = el('div', 'svn-stat'); s2.appendChild(el('span', null, t.tripsN)); s2.appendChild(el('strong', null, String(bookings().length))); sh.appendChild(s2);
      sh.appendChild(el('div', 'svn-note', t.pointsNote));
      var links = el('div', 'svn-links');
      [['/privacy.html', t.legal], ['/terms.html', t.terms], ['/safety.html', t.safety], ['/credits.html', t.credits]].forEach(function (p) { var a = el('a', null, p[1]); a.href = p[0]; links.appendChild(a); });
      sh.appendChild(links); sh.appendChild(el('div', 'svn-note', t.note));
    }, 'me');
  }

  function build() {
    if (bar) return;
    bar = el('nav', 'svn-bar'); bar.setAttribute('aria-label', 'SARA VIA');
    bar.appendChild(tabBtn('home', function () { closeSheet(); window.scrollTo({ top: 0, behavior: 'smooth' }); mark('home'); }));
    bar.appendChild(tabBtn('trips', function () { goto(document.getElementById('svTrips') ? 'svTrips' : 'discover'); mark('trips'); }));
    bar.appendChild(tabBtn('group', function () { goto('groupTripBoard'); mark('group'); }));
    bar.appendChild(tabBtn('past', pastSheet));
    bar.appendChild(tabBtn('me', meSheet));
    document.body.appendChild(bar); mark('home');
    new MutationObserver(function () { Object.keys(tabs).forEach(function (k) { tabs[k].lastChild.textContent = T()[k]; }); }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build); else build();
})();
