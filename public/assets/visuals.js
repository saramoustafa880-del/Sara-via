/* SARA VIA visuals - tasteful 3D-style decoration: landmarks, globe, plane, section backgrounds.
   Pure CSS and inline SVG, no external assets, no tracking. Decorative only (aria-hidden), behind content, low opacity.
   Respects prefers-reduced-motion and trims itself on small screens. */
(() => {
  'use strict';

  const GOLD_L = '#f0d98c', GOLD_M = '#d9bd68', GOLD_D = '#8d6f24', INK = '#05101d';

  const grad = (id) => '<defs><linearGradient id="' + id + 'a" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="' + GOLD_D + '"/><stop offset="1" stop-color="' + GOLD_M + '"/></linearGradient>' +
    '<linearGradient id="' + id + 'b" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="' + GOLD_M + '"/><stop offset="1" stop-color="' + GOLD_L + '"/></linearGradient></defs>';
  const A = (id) => 'url(#' + id + 'a)', B = (id) => 'url(#' + id + 'b)';

  const LANDMARKS = [
    { key: 'Paris', label: 'Eiffel Tower, Paris', svg: (i) => grad(i) +
      '<polygon points="50,6 42,44 33,92 44,92 50,64" fill="' + A(i) + '"/><polygon points="50,6 58,44 67,92 56,92 50,64" fill="' + B(i) + '"/>' +
      '<rect x="38" y="46" width="24" height="3" fill="' + GOLD_L + '"/><rect x="35" y="72" width="30" height="3" fill="' + GOLD_L + '"/><rect x="48.5" y="0" width="3" height="8" fill="' + GOLD_M + '"/>' },
    { key: 'Dubai', label: 'Sail-shaped hotel and skyline, Dubai', svg: (i) => grad(i) +
      '<path d="M22 88 L22 24 Q52 34 70 88 Z" fill="' + B(i) + '"/><path d="M22 88 L22 24 L28 30 L28 88 Z" fill="' + A(i) + '"/>' +
      '<rect x="20.5" y="10" width="3" height="16" fill="' + GOLD_L + '"/>' +
      '<rect x="74" y="62" width="9" height="26" fill="' + A(i) + '"/><rect x="84" y="50" width="8" height="38" fill="' + B(i) + '" opacity=".85"/><rect x="62" y="72" width="8" height="16" fill="' + A(i) + '" opacity=".7"/>' +
      '<ellipse cx="46" cy="91" rx="38" ry="4" fill="' + GOLD_D + '"/>' },
    { key: 'Cairo', label: 'Pyramids, Cairo', svg: (i) => grad(i) +
      '<polygon points="42,22 8,92 42,92" fill="' + A(i) + '"/><polygon points="42,22 76,92 42,92" fill="' + B(i) + '"/>' +
      '<polygon points="76,56 60,92 76,92" fill="' + A(i) + '" opacity=".8"/><polygon points="76,56 94,92 76,92" fill="' + B(i) + '" opacity=".8"/>' },
    { key: 'Istanbul', label: 'Domes and minarets, Istanbul', svg: (i) => grad(i) +
      '<path d="M26 66 A24 24 0 0 1 74 66 Z" fill="' + B(i) + '"/><rect x="22" y="66" width="56" height="26" fill="' + A(i) + '"/>' +
      '<rect x="10" y="30" width="6" height="62" fill="' + A(i) + '"/><polygon points="13,16 9,30 17,30" fill="' + GOLD_L + '"/>' +
      '<rect x="84" y="30" width="6" height="62" fill="' + B(i) + '"/><polygon points="87,16 83,30 91,30" fill="' + GOLD_L + '"/>' +
      '<rect x="49" y="34" width="2" height="8" fill="' + GOLD_L + '"/>' },
    { key: 'Kyoto', label: 'Pagoda, Kyoto', svg: (i) => grad(i) +
      '<polygon points="50,4 34,26 66,26" fill="' + B(i) + '"/><rect x="42" y="26" width="16" height="12" fill="' + A(i) + '"/>' +
      '<polygon points="50,34 26,54 74,54" fill="' + B(i) + '"/><rect x="40" y="54" width="20" height="12" fill="' + A(i) + '"/>' +
      '<polygon points="50,62 18,86 82,86" fill="' + B(i) + '"/><rect x="38" y="86" width="24" height="8" fill="' + A(i) + '"/>' },
    { key: 'Maldives', label: 'Overwater villa, Maldives', svg: (i) => grad(i) +
      '<path d="M30 90 C30 60 34 40 44 22" stroke="' + GOLD_M + '" stroke-width="4" fill="none" stroke-linecap="round"/>' +
      '<path d="M44 22 C30 14 18 18 10 30 C24 24 34 24 44 22 Z" fill="' + A(i) + '"/><path d="M44 22 C58 12 72 16 80 30 C66 24 54 24 44 22 Z" fill="' + B(i) + '"/>' +
      '<path d="M44 22 C44 8 52 4 60 6 C54 10 50 14 44 22 Z" fill="' + GOLD_L + '"/>' +
      '<polygon points="56,70 76,56 96,70" fill="' + B(i) + '"/><rect x="60" y="70" width="32" height="12" fill="' + A(i) + '"/><rect x="50" y="86" width="46" height="3" fill="' + GOLD_L + '"/>' }
  ];

  const PLANE_SVG = '<svg viewBox="0 0 120 60" aria-hidden="true"><defs><linearGradient id="svpl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f0d98c"/><stop offset="1" stop-color="#b8923a"/></linearGradient></defs>' +
    '<path d="M6 30 L40 24 L66 4 L76 4 L62 26 L100 22 C112 22 116 28 116 30 C116 32 112 38 100 38 L62 34 L76 56 L66 56 L40 36 L6 30 Z" fill="url(#svpl)"/>' +
    '<path d="M40 24 L66 4 L76 4 L62 26 Z" fill="#fff" opacity=".18"/><path d="M62 34 L76 56 L66 56 L40 36 Z" fill="#000" opacity=".2"/></svg>';

  function css() {
    return [
      '.sv-bgwrap{isolation:isolate}',
      '.sv-bg{position:absolute;inset:0;z-index:0;pointer-events:none;overflow:hidden}',
            '.sv-bg::before{content:"";position:absolute;inset:0;background:' +
        'radial-gradient(60% 50% at 12% 20%,rgba(217,189,104,.10),transparent 70%),' +
        'radial-gradient(50% 45% at 88% 78%,rgba(70,120,190,.14),transparent 70%)}',
      '.sv-bg::after{content:"";position:absolute;inset:0;opacity:.5;background-image:radial-gradient(rgba(217,189,104,.16) 1px,transparent 1.4px);background-size:34px 34px;' +
        '-webkit-mask-image:radial-gradient(70% 70% at 50% 50%,#000 20%,transparent 100%);mask-image:radial-gradient(70% 70% at 50% 50%,#000 20%,transparent 100%)}',
      '.sv-arc{position:absolute;left:-5%;right:-5%;top:18%;height:60%;opacity:.5}',
      '.sv-arc path{fill:none;stroke:rgba(217,189,104,.28);stroke-width:1.4;stroke-dasharray:3 9}',
      /* globe */
      '.sv-globe{position:absolute;width:var(--g,320px);height:var(--g,320px);right:var(--gx,-90px);top:var(--gy,40px);opacity:.34;perspective:900px}',
      '.sv-globe .orb{position:absolute;inset:0;border-radius:50%;background:radial-gradient(circle at 34% 30%,rgba(120,170,230,.45),rgba(20,50,95,.55) 55%,rgba(5,16,29,.8) 100%);box-shadow:inset -18px -14px 40px rgba(0,0,0,.55),0 0 60px rgba(217,189,104,.12)}',
      '.sv-globe .spin{position:absolute;inset:0;transform-style:preserve-3d;animation:svSpin 60s linear infinite}',
      '.sv-globe .mer{position:absolute;inset:0;border-radius:50%;border:1px solid rgba(217,189,104,.5)}',
      '.sv-globe .lat{position:absolute;left:4%;right:4%;border-top:1px solid rgba(217,189,104,.32)}',
      '@keyframes svSpin{to{transform:rotateY(360deg)}}',
      '.sv-globe .orbit{position:absolute;inset:-14%;border-radius:50%;border:1px dashed rgba(217,189,104,.4);transform:rotateX(72deg)}',
      '.sv-globe .orbit i{position:absolute;left:50%;top:-14px;width:34px;margin-left:-17px;animation:svOrbit 18s linear infinite;transform-origin:17px calc(var(--g,320px)*.64 + 14px)}',
      '@keyframes svOrbit{to{transform:rotate(360deg)}}',
      /* flying plane */
      '.sv-plane{position:absolute;width:84px;left:-120px;top:var(--py,30%);opacity:.5;transform:perspective(500px) rotateX(18deg) rotateZ(-8deg);animation:svFly 26s linear infinite;filter:drop-shadow(0 10px 14px rgba(0,0,0,.5))}',
      '.sv-plane svg{display:block;width:100%;height:auto}',
      '@keyframes svFly{0%{transform:translate3d(0,40px,0) perspective(500px) rotateX(18deg) rotateZ(-8deg)}50%{transform:translate3d(60vw,-30px,0) perspective(500px) rotateX(18deg) rotateZ(-12deg)}100%{transform:translate3d(115vw,-90px,0) perspective(500px) rotateX(18deg) rotateZ(-16deg)}}',
      /* landmark ribbon */
      '.sv-lm{position:relative;padding:54px 20px 64px;text-align:center}',
      '.sv-lm h2{margin:0 0 6px;font-size:clamp(24px,4vw,34px);color:#f7f1df}',
      '.sv-lm p{margin:0 auto 26px;max-width:560px;color:#b9c4d2;font:400 15px/1.6 system-ui,sans-serif}',
      '.sv-lm-row{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:16px;max-width:1080px;margin:0 auto;perspective:900px}',
      '.sv-lm-card{display:flex;flex-direction:column;align-items:center;gap:10px;padding:18px 8px 14px;border-radius:18px;background:linear-gradient(160deg,rgba(18,36,60,.9),rgba(5,16,29,.92));border:1px solid rgba(217,189,104,.28);color:#edf2f7;font:600 13px/1.3 system-ui,sans-serif;cursor:pointer;transform:rotateX(0) rotateY(0);transition:transform .35s ease,border-color .35s ease,box-shadow .35s ease}',
      '.sv-lm-card:hover,.sv-lm-card:focus-visible{transform:translateY(-6px) rotateX(8deg) rotateY(-6deg);border-color:rgba(217,189,104,.7);box-shadow:0 18px 30px rgba(0,0,0,.45),0 0 24px rgba(217,189,104,.15)}',
      '.sv-lm-card:focus-visible{outline:2px solid #d9bd68;outline-offset:3px}',
      '.sv-lm-card svg{width:64px;height:64px;filter:drop-shadow(0 8px 8px rgba(0,0,0,.55))}',
      '.sv-lm-card span{color:#d9bd68}',
      '@media (max-width:900px){.sv-lm-row{grid-template-columns:repeat(3,minmax(0,1fr))}}',
      '@media (max-width:520px){.sv-lm-row{grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}.sv-globe{--g:200px;--gx:-70px;opacity:.26}.sv-plane{width:58px}.sv-bg::after{opacity:.3}}',
      '@media (min-width:701px){.svc-fig:nth-child(4):last-child{grid-column:1/-1}.svc-fig:nth-child(5):last-child{grid-column:span 2}.svc-fig:nth-child(4):last-child img{aspect-ratio:21/9}}',
      /* phones: plane stays visible and a little livelier, still light on the GPU */
      '@media (max-width:520px){.sv-plane{width:74px;opacity:.78;animation-duration:19s;will-change:transform}.sv-globe{opacity:.34}.svc-fig figcaption{font-size:11px}.svt-wrap,.svc-wrap{padding:0 2px}}',
      /* large screens: wider content, bigger globe and plane */
      '@media (min-width:1600px){.sv-plane{width:124px;opacity:.6}.sv-globe{--g:440px;opacity:.38}.svt-wrap,.svc-wrap{max-width:1360px}.sv-lm-row{max-width:1320px}}',
      '@media (min-width:2200px){.sv-plane{width:170px}.sv-globe{--g:560px}.svt-wrap,.svc-wrap{max-width:1680px}.sv-lm-row{max-width:1560px}.svc-fig img{min-height:240px}}',
      '@media (prefers-reduced-motion:reduce){.sv-globe .spin,.sv-globe .orbit i,.sv-plane{animation:none!important}.sv-plane{left:60%}.sv-lm-card{transition:none}.sv-lm-card:hover,.sv-lm-card:focus-visible{transform:none}}'
    ].join('\n');
  }

  function mkGlobe(opts) {
    const g = document.createElement('div');
    g.className = 'sv-globe';
    g.setAttribute('aria-hidden', 'true');
    if (opts) Object.keys(opts).forEach((k) => g.style.setProperty(k, opts[k]));
    let m = '';
    for (let i = 0; i < 5; i++) m += '<div class="mer" style="transform:rotateY(' + (i * 36) + 'deg)"></div>';
    let l = '';
    [22, 38, 50, 62, 78].forEach((p) => { l += '<div class="lat" style="top:' + p + '%"></div>'; });
    g.innerHTML = '<div class="orb"></div><div class="spin">' + m + '</div>' + l +
      '<div class="orbit"><i>' + PLANE_SVG + '</i></div>';
    return g;
  }

  function mkBg(withGlobe, globeOpts, withArc) {
    const bg = document.createElement('div');
    bg.className = 'sv-bg';
    bg.setAttribute('aria-hidden', 'true');
    if (withArc) bg.innerHTML = '<svg class="sv-arc" viewBox="0 0 1000 300" preserveAspectRatio="none"><path d="M0 260 C250 40 500 10 1000 120"/><path d="M0 200 C300 260 650 220 1000 40"/></svg>';
    if (withGlobe) bg.appendChild(mkGlobe(globeOpts));
    return bg;
  }

  function decorate(sel, opts) {
    const s = document.querySelector(sel);
    if (!s || s.dataset.svv) return;
    s.dataset.svv = '1';
    s.classList.add('sv-bgwrap');
    if (getComputedStyle(s).position === 'static') s.style.position = 'relative';
    Array.prototype.forEach.call(s.children, (c) => { if (getComputedStyle(c).position === 'static') { c.style.position = 'relative'; c.style.zIndex = '1'; } });
    const bg = mkBg(opts && opts.globe, opts && opts.globeOpts, opts && opts.arc);
    s.insertBefore(bg, s.firstChild);
    if (opts && opts.plane) {
      const p = document.createElement('div');
      p.className = 'sv-plane';
      p.setAttribute('aria-hidden', 'true');
      p.style.setProperty('--py', opts.plane);
      p.innerHTML = PLANE_SVG;
      bg.appendChild(p);
    }
  }

  function buildLandmarks() {
    if (document.getElementById('svLandmarks')) return;
    const sec = document.createElement('section');
    sec.id = 'svLandmarks';
    sec.className = 'sv-lm sv-bgwrap';
    sec.appendChild(mkBg(false, null, true));
    const h = document.createElement('h2'); h.textContent = 'Icons worth the journey';
    const p = document.createElement('p'); p.textContent = 'Tap a landmark to see sample trips to its city.';
    const row = document.createElement('div'); row.className = 'sv-lm-row';
    LANDMARKS.forEach((lm, idx) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'sv-lm-card';
      b.setAttribute('aria-label', 'Show sample trips: ' + lm.label);
      b.innerHTML = '<svg viewBox="0 0 100 100" aria-hidden="true">' + lm.svg('lm' + idx) + '</svg><span>' + lm.key + '</span>';
      b.addEventListener('click', () => { if (window.SaraViaTrips) window.SaraViaTrips.open(lm.key); });
      row.appendChild(b);
    });
    h.style.cssText = 'position:relative;z-index:1'; p.style.position = 'relative'; p.style.zIndex = '1'; row.style.position = 'relative'; row.style.zIndex = '1'; sec.style.position = 'relative';
    sec.appendChild(h); sec.appendChild(p); sec.appendChild(row);
    const dest = document.getElementById('destinations');
    if (dest && dest.parentNode) dest.parentNode.insertBefore(sec, dest.nextSibling);
    else (document.querySelector('main') || document.body).appendChild(sec);
  }

  function start() {
    if (!document.getElementById('svVisualsStyle')) {
      const st = document.createElement('style'); st.id = 'svVisualsStyle'; st.textContent = css(); document.head.appendChild(st);
    }
    decorate('#discover', { arc: true, globe: true, globeOpts: { '--g': '300px', '--gx': '-110px', '--gy': '60px' } });
    decorate('#destinations', { arc: true, globe: true, globeOpts: { '--g': '340px', '--gx': '-120px', '--gy': '30%' }, plane: '22%' });
    decorate('#web3', { arc: true });
    decorate('#providers', { arc: true, globe: true, globeOpts: { '--g': '280px', '--gx': '-100px', '--gy': '10%' } });
    decorate('.final-cta', { arc: true, plane: '40%' });
    decorate('.promise-section', { arc: true });
    decorate('#support', { arc: true });
    decorate('#contact', { arc: true });
    buildLandmarks();
  }

  const go = () => { start(); setTimeout(start, 700); setTimeout(start, 1800); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
})();
