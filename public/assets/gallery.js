/* SARA VIA - destination photo galleries.
   Each destination card cross-fades through a few landmark photos (/assets/destinations/<city>/<n>.webp).
   Only the first photo loads up front; the rest load lazily when the card is on screen.
   Credits: /credits and docs/IMAGE_CREDITS.md. */
(function () {
  'use strict';
  var BASE = '/assets/destinations/';
  var CITIES = { paris: 7, dubai: 7, tokyo: 7, maldives: 7, istanbul: 7 };
  var LABEL = { paris: 'Paris', dubai: 'Dubai', tokyo: 'Tokyo', maldives: 'Maldives', istanbul: 'Istanbul' };
  var INTERVAL = 6000;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var css = '.dest-slides{position:absolute;inset:0;z-index:1;background:#07121f}' +
    '.dest-slides img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;transform:scale(1.04);transition:opacity 1100ms ease,transform 7000ms ease}' +
    '.dest-slides img.on{opacity:1;transform:scale(1.12)}' +
    '.dest-scrim{position:absolute;inset:0;z-index:2;pointer-events:none;background:linear-gradient(180deg,rgba(3,9,18,.10) 35%,rgba(3,9,18,.78) 100%)}' +
    '.destination-image.has-photos span{display:none}' +
    '.destination-image.has-photos::before{z-index:0}' +
    '@media (prefers-reduced-motion:reduce){.dest-slides img{transition:none;transform:none}.dest-slides img.on{transform:none}}';
  var st = document.createElement('style');
  st.textContent = css;
  document.head.appendChild(st);

  function city(el) {
    for (var k in CITIES) if (el.classList.contains(k + '-image')) return k;
    return null;
  }

  function build(el, idx) {
    var c = city(el);
    if (!c) return;
    var n = CITIES[c];
    var wrap = document.createElement('div');
    wrap.className = 'dest-slides';
    var imgs = [];
    for (var i = 1; i <= n; i++) {
      var im = document.createElement('img');
      im.alt = LABEL[c] + ' landmark photo ' + i;
      im.decoding = 'async';
      im.width = 1200; im.height = 800;
      im.setAttribute('data-src', BASE + c + '/' + i + '.webp');
      imgs.push(im);
      wrap.appendChild(im);
    }
    var scrim = document.createElement('div');
    scrim.className = 'dest-scrim';
    el.insertBefore(scrim, el.firstChild);
    el.insertBefore(wrap, el.firstChild);
    el.classList.add('has-photos');

    var cur = -1, timer = null, visible = false;
    function load(im) {
      if (im.getAttribute('data-src')) { im.src = im.getAttribute('data-src'); im.removeAttribute('data-src'); }
    }
    function show(i) {
      var im = imgs[i];
      load(im);
      var go = function () {
        if (cur >= 0) imgs[cur].classList.remove('on');
        im.classList.add('on');
        cur = i;
        load(imgs[(i + 1) % n]);
      };
      if (im.complete && im.naturalWidth) go();
      else im.addEventListener('load', go, { once: true });
    }
    function start() {
      if (timer || reduce) return;
      timer = setInterval(function () { if (!document.hidden) show((cur + 1) % n); }, INTERVAL + idx * 700);
    }
    function stop() { clearInterval(timer); timer = null; }
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) {
        visible = es[0].isIntersecting;
        if (visible) { if (cur < 0) show(0); start(); } else stop();
      }, { rootMargin: '200px 0px', threshold: 0.01 }).observe(el);
    } else { show(0); start(); }
  }

  function init() {
    var cards = document.querySelectorAll('.destination-image');
    for (var i = 0; i < cards.length; i++) build(cards[i], i);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
