/* SARA VIA: live local time and current weather for the selected destination.
   Time is computed on the device (no network). Weather: MET Norway Locationforecast (CC BY 4.0, no key).
   If the weather call fails, only the time is shown. */
(function () {
  'use strict';
  if (window.__svLive) return;
  window.__svLive = true;
  // Order matches the country and city chips in "Explore by country": [tz, [[lat, lon], ...]]
  var D = [
    ['Europe/Istanbul', [[41.0082, 28.9784], [36.8969, 30.7133], [36.6214, 29.1164], [38.4237, 27.1428], [38.6431, 34.8289], [40.6197, 40.2943], [40.6908, 30.2692]]],
    ['Asia/Dubai', [[25.2048, 55.2708], [24.4539, 54.3773]]],
    ['Africa/Cairo', [[30.0444, 31.2357], [25.6872, 32.6396], [24.0889, 32.8998]]],
    ['Europe/Athens', [[36.3932, 25.4615], [37.9838, 23.7275], [37.4467, 25.3289]]],
    ['Asia/Tokyo', [[35.6762, 139.6503], [35.0116, 135.7681], [34.6937, 135.5023]]],
    ['Asia/Bangkok', [[13.7563, 100.5018], [7.8804, 98.3923], [18.7883, 98.9853]]],
    ['Europe/London', [[51.5072, -0.1276], [55.9533, -3.1883], [51.3811, -2.359]]],
    ['US', [[40.7128, -74.006, 'America/New_York'], [37.7749, -122.4194, 'America/Los_Angeles'], [36.1069, -112.1129, 'America/Phoenix']]],
    ['Europe/Berlin', [[52.52, 13.405], [48.1351, 11.582], [47.5576, 10.7498]]],
    ['Indian/Maldives', [[4.1755, 73.5093], [3.2028, 73.2207]]],
    ['ID', [[-8.4095, 115.1889, 'Asia/Makassar'], [-7.6079, 110.2038, 'Asia/Jakarta'], [-0.2333, 130.5167, 'Asia/Jayapura']]],
    ['Europe/Paris', [[48.8566, 2.3522], [43.7102, 7.262], [48.636, -1.5115]]],
    ['Europe/Rome', [[41.9028, 12.4964], [45.4408, 12.3155], [43.7696, 11.2558], [40.634, 14.6027]]],
    ['Europe/Madrid', [[41.3874, 2.1734], [40.4168, -3.7038], [37.3891, -5.9845]]],
    ['Europe/Amsterdam', [[52.3676, 4.9041], [51.9244, 4.4777], [52.0907, 5.1214], [52.4733, 4.8183], [52.7396, 6.0788]]]
  ];
  var TX = {
    en: { local: 'Local time', now: 'Now', wx: 'Weather', wind: 'wind', ms: 'm/s', diff: 'from your time', same: 'same as your time', h: 'h', wxFail: 'Weather unavailable right now.', src: 'Weather: MET Norway (CC BY 4.0). Time is exact for the destination.',
      c: { clearsky: 'Clear', fair: 'Fair', partlycloudy: 'Partly cloudy', cloudy: 'Cloudy', fog: 'Fog', rain: 'Rain', sleet: 'Sleet', snow: 'Snow', thunder: 'Thunder' } },
    ar: { local: 'الوقت المحلي', now: 'الآن', wx: 'الطقس', wind: 'رياح', ms: 'م/ث', diff: 'عن وقتك', same: 'نفس وقتك', h: 'س', wxFail: 'الطقس غير متاح الآن.', src: 'الطقس: MET Norway (CC BY 4.0). الوقت دقيق للوجهة.',
      c: { clearsky: 'صافٍ', fair: 'جميل', partlycloudy: 'غائم جزئياً', cloudy: 'غائم', fog: 'ضباب', rain: 'مطر', sleet: 'مطر متجمد', snow: 'ثلج', thunder: 'رعد' } }
  };
  function T() { var l = (document.documentElement.lang || 'en').slice(0, 2); return TX[l] || TX.en; }
  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  var css = '.svn-live{display:flex;flex-wrap:wrap;gap:10px 22px;align-items:center;margin:14px 0;padding:12px 16px;border:1px solid rgba(217,189,104,.28);border-radius:16px;background:rgba(217,189,104,.05);color:#edf2f7;font-family:"DM Sans",system-ui,sans-serif}' +
    '.svn-live .k{display:block;color:#aab7c8;font-size:11px;letter-spacing:.08em;text-transform:uppercase}' +
    '.svn-live .v{font-size:20px;font-weight:700;color:#d9bd68}.svn-live .s{font-size:12px;color:#aab7c8;display:block}' +
    '.svn-live .src{flex-basis:100%;font-size:11px;color:#718096}.svn-live a{color:#d9bd68}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  var strip = null, cur = null, timer = null;
  function selected() {
    var s = document.getElementById('svCountries'); if (!s) return null;
    var ccs = [].slice.call(s.querySelectorAll('.svc-cchip'));
    var ci = ccs.findIndex(function (b) { return b.classList.contains('on') || b.getAttribute('aria-pressed') === 'true'; });
    var cityChips = [].slice.call(s.querySelectorAll('.svt-chips:not(.svc-countries) .svt-chip'));
    var yi = cityChips.findIndex(function (b) { return b.classList.contains('on') || b.getAttribute('aria-pressed') === 'true'; });
    if (ci < 0 || !D[ci]) return null;
    if (yi < 0) yi = 0;
    var cd = D[ci][1][yi] || D[ci][1][0];
    var tz = cd[2] || D[ci][0];
    return { key: ci + ':' + yi, lat: cd[0], lon: cd[1], tz: tz };
  }
  function fmtTime(tz) {
    try { return new Intl.DateTimeFormat(document.documentElement.lang || 'en', { timeZone: tz, hour: '2-digit', minute: '2-digit', weekday: 'short' }).format(new Date()); } catch (_) { return ''; }
  }
  function offsetMin(tz) {
    try {
      var d = new Date(); var p = new Intl.DateTimeFormat('en-US', { timeZone: tz, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric' }).formatToParts(d).reduce(function (a, x) { a[x.type] = parseInt(x.value, 10); return a; }, {});
      var asUtc = Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute);
      return Math.round((asUtc - Math.floor(d.getTime() / 60000) * 60000) / 60000);
    } catch (_) { return null; }
  }
  function diffText(tz) {
    var t = T(); var o = offsetMin(tz); if (o == null) return '';
    var mine = -new Date().getTimezoneOffset(); var d = o - mine;
    if (d === 0) return t.same;
    var sign = d > 0 ? '+' : '-'; var a = Math.abs(d); var hh = Math.floor(a / 60), mm = a % 60;
    return sign + hh + (mm ? ':' + (mm < 10 ? '0' : '') + mm : '') + t.h + ' ' + t.diff;
  }
  function word(code) {
    var t = T().c, c = String(code || '').replace(/_(day|night|polartwilight)$/, '');
    if (/thunder/.test(c)) return t.thunder; if (/snow/.test(c)) return t.snow; if (/sleet/.test(c)) return t.sleet; if (/rain|drizzle/.test(c)) return t.rain;
    if (/fog/.test(c)) return t.fog; if (c === 'clearsky') return t.clearsky; if (c === 'fair') return t.fair; if (c === 'partlycloudy') return t.partlycloudy; if (c === 'cloudy') return t.cloudy; return '';
  }
  function getWeather(sel) {
    var key = 'sv-wx-' + sel.key;
    try { var c = JSON.parse(sessionStorage.getItem(key) || 'null'); if (c && Date.now() - c.t < 30 * 60000) return Promise.resolve(c.d); } catch (_) {}
    var ctl = typeof AbortController === 'function' ? new AbortController() : null;
    var to = setTimeout(function () { if (ctl) ctl.abort(); }, 6000);
    return fetch('https://api.met.no/weatherapi/locationforecast/2.0/compact?lat=' + sel.lat.toFixed(4) + '&lon=' + sel.lon.toFixed(4), { signal: ctl ? ctl.signal : undefined, headers: { Accept: 'application/json' } })
      .then(function (r) { clearTimeout(to); if (!r.ok) throw new Error('http'); return r.json(); })
      .then(function (j) {
        var n = j.properties.timeseries[0]; var det = n.data.instant.details;
        var d = { temp: det.air_temperature, wind: det.wind_speed, code: n.data.next_1_hours && n.data.next_1_hours.summary ? n.data.next_1_hours.summary.symbol_code : '' };
        if (typeof d.temp !== 'number') throw new Error('shape');
        try { sessionStorage.setItem(key, JSON.stringify({ t: Date.now(), d: d })); } catch (_) {}
        return d;
      });
  }
  function box(k, v, s) { var b = el('div'); b.appendChild(el('span', 'k', k)); b.appendChild(el('span', 'v', v)); if (s) b.appendChild(el('span', 's', s)); return b; }
  var wxData = null, wxFail = false;
  function paint() {
    if (!strip || !cur) return; var t = T();
    strip.textContent = '';
    strip.appendChild(box(t.local, fmtTime(cur.tz), diffText(cur.tz)));
    if (wxData) {
      var parts = []; var w = word(wxData.code); if (w) parts.push(w);
      parts.push(t.wind + ' ' + Math.round(wxData.wind) + ' ' + t.ms);
      strip.appendChild(box(t.wx + ' \u00b7 ' + t.now, Math.round(wxData.temp) + '\u00b0C', parts.join(' \u00b7 ')));
    } else if (wxFail) strip.appendChild(el('span', 's', t.wxFail));
    var src = el('div', 'src'); src.textContent = t.src + ' ';
    var a = el('a', null, 'Credits'); a.href = '/credits.html'; src.appendChild(a); strip.appendChild(src);
  }
  function refresh() {
    var s = document.getElementById('svCountries'); if (!s) return;
    var sel = selected(); if (!sel) return;
    if (!strip) { strip = el('div', 'svn-live'); strip.setAttribute('aria-label', 'Local time and weather'); }
    var grid = s.querySelector('.svc-grid');
    if (grid && grid.previousElementSibling !== strip) grid.parentNode.insertBefore(strip, grid);
    var changed = !cur || cur.key !== sel.key;
    cur = sel;
    if (changed) {
      wxData = null; wxFail = false; paint();
      var k = sel.key;
      getWeather(sel).then(function (d) { if (cur && cur.key === k) { wxData = d; paint(); } })
        .catch(function () { if (cur && cur.key === k) { wxFail = true; paint(); } });
    }
  }
  function start() {
    var s = document.getElementById('svCountries');
    if (!s) { setTimeout(start, 600); return; }
    refresh();
    new MutationObserver(function (recs) { if (strip && recs.every(function (r) { return strip.contains(r.target); })) return; refresh(); }).observe(s, { subtree: true, childList: true, attributes: true, attributeFilter: ['class', 'aria-pressed'] });
    timer = setInterval(function () { if (!document.hidden) paint(); }, 20000);
    new MutationObserver(paint).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
