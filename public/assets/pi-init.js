/* SARA VIA - Pi SDK init and payment button wiring (externalized for CSP).
   Mainnet sign-in: sandbox:false. Payments stay switched off (gated below) until the Mainnet payments wallet is approved. */
(function initializePiSdk() {
  'use strict';
  /* Inside the Pi Sandbox (sandbox.minepi.com frames the site) the SDK must run in sandbox mode.
     Everywhere else (Pi Browser, direct visits) stays on Mainnet: sandbox false. */
  function isPiSandbox() {
    try {
      if (window.self === window.top) return false;
      /* Only minepi.com may frame this site (CSP frame-ancestors). If the browser tells us the ancestors, require sandbox.minepi.com;
         if it does not (no ancestorOrigins or referrer), a framed page here can only be the Pi Sandbox. */
      var o = (window.location.ancestorOrigins && window.location.ancestorOrigins.length) ? Array.prototype.slice.call(window.location.ancestorOrigins) : [];
      if (document.referrer) o.push(document.referrer);
      if (!o.length) return true;
      return o.some(function (u) { return /^https:\/\/sandbox\.minepi\.com(\/|$)/.test(u); });
    } catch (e) { return false; }
  }
  const initialize = () => {
    if (!window.Pi || typeof window.Pi.init !== 'function') {
      window.__piSdkReady = Promise.resolve(false);
      return;
    }
    try {
      window.__piSdkReady = Promise.resolve(
        window.Pi.init({ version: '2.0', sandbox: (window.__svSandbox = isPiSandbox()) })
      ).then(() => {
        console.info('[SARA VIA] Pi SDK initialised, sandbox mode:', window.__svSandbox);
        document.documentElement.classList.add('pi-sdk-ready');
        return true;
      }).catch((error) => {
        console.error('[SARA VIA] Pi SDK initialization failed:', error);
        return false;
      });
    } catch (error) {
      console.error('[SARA VIA] Pi SDK initialization failed:', error);
      window.__piSdkReady = Promise.resolve(false);
    }
  };
  if (window.Pi) initialize();
  else window.addEventListener('load', initialize, { once: true });


  /* Payments gate: createPiPayment is replaced by a notice. Set PAYMENTS_LIVE to true only after the Mainnet payments wallet is approved. */
  var PAYMENTS_LIVE = isPiSandbox() || window.location.hostname === 'testnet--saravia2.netlify.app'; /* Testnet only: Pi Sandbox frame or the testnet branch host. The Mainnet host stays locked. */
  var NOTICE = {en: "Payments are not live yet.", ar: "المدفوعات غير مفعّلة بعد.", tr: "Ödemeler henüz aktif değil.", es: "Los pagos aún no están activos.", de: "Zahlungen sind noch nicht aktiv.", hi: "भुगतान अभी सक्रिय नहीं हैं.", zh: "支付尚未开通.", ja: "支払いはまだ利用できません.", fr: "Les paiements ne sont pas encore actifs.", pt: "Pagamentos ainda não estão ativos.", ru: "Платежи пока не активны.", it: "I pagamenti non sono ancora attivi.", id: "Pembayaran belum aktif.", ur: "ادائیگیاں ابھی فعال نہیں.", bn: "পেমেন্ট এখনও চালু হয়নি.", fa: "پرداخت‌ها هنوز فعال نیستند.", ko: "결제는 아직 활성화되지 않았습니다.", vi: "Thanh toán chưa hoạt động.", nl: "Betalingen zijn nog niet actief.", pl: "Płatności nie są jeszcze aktywne."};
  function notify() {
    var l = (document.documentElement.lang || 'en').split('-')[0];
    var msg = NOTICE[l] || NOTICE.en;
    var old = document.getElementById('svPayNotice');
    if (old) old.remove();
    var n = document.createElement('div');
    n.id = 'svPayNotice';
    n.setAttribute('role', 'status');
    n.textContent = msg;
    n.style.cssText = 'position:fixed;left:50%;bottom:90px;transform:translateX(-50%);z-index:80;max-width:min(92vw,420px);padding:12px 18px;border-radius:14px;background:rgba(5,16,29,.97);color:#edf2f7;border:1px solid rgba(217,189,104,.4);font:500 14px/1.4 system-ui,sans-serif;text-align:center;box-shadow:0 12px 40px rgba(0,0,0,.5)';
    document.body.appendChild(n);
    setTimeout(function () { if (n.parentNode) n.remove(); }, 4500);
  }
  var realCreate = null;
  Object.defineProperty(window, 'createPiPayment', {
    configurable: true,
    get: function () {
      if (PAYMENTS_LIVE && realCreate) return realCreate;
      return function () { notify(); return Promise.resolve({ success: false, disabled: true }); };
    },
    set: function (fn) { realCreate = fn; }
  });

  const bind = () => {
    const btn = document.getElementById('piPaymentButton');
    if (!btn || btn.dataset.wired) return;
    btn.dataset.wired = '1';
    if (PAYMENTS_LIVE && !document.getElementById('svSandboxNote')) {
      const note = document.createElement('p');
      note.id = 'svSandboxNote';
      note.textContent = 'Pi Testnet test: this pays 1 Test-Pi for a demo travel booking. No real money moves.';
      note.style.cssText = 'margin:12px 0 0;font:500 13px/1.5 system-ui,sans-serif;color:#d9bd68';
      btn.insertAdjacentElement('afterend', note);
      const rbtn = document.createElement('button');
      rbtn.id = 'svReceiveBtn';
      rbtn.type = 'button';
      rbtn.textContent = 'Receive 0.1 Test-Pi (Testnet test)';
      rbtn.style.cssText = 'display:block;margin:10px 0 0;padding:10px 16px;border-radius:12px;border:1px solid rgba(217,189,104,.5);background:transparent;color:#d9bd68;font:600 14px system-ui,sans-serif;cursor:pointer';
      note.insertAdjacentElement('afterend', rbtn);
      rbtn.addEventListener('click', () => {
        if (typeof window.receiveTestPi !== 'function') return;
        rbtn.disabled = true;
        let d = document.getElementById('svPayDebug');
        if (!d) { d = document.createElement('p'); d.id = 'svPayDebug'; d.style.cssText = 'margin:8px 0 0;font:500 12px/1.5 system-ui,sans-serif;color:#d9bd68;word-break:break-word;direction:ltr;text-align:left'; rbtn.insertAdjacentElement('afterend', d); }
        d.textContent = 'Sending...';
        window.receiveTestPi().then(function (r) { d.textContent = 'Test-Pi sent. Payment ID: ' + r.paymentId + ' TX: ' + r.txid; }).catch(function (e) { d.textContent = 'Test payment debug: ' + ((e && e.message) || String(e)); }).then(function () { rbtn.disabled = false; });
      });
    }
    btn.addEventListener('click', () => {
      if (typeof window.createPiPayment === 'function') {
        Promise.resolve(window.createPiPayment({
          amount: 1,
          memo: 'SARA VIA demo travel booking (Pi Testnet test)',
          metadata: { purpose: 'testnet_test_payment' }
        })).then(function (r) {
          var d = document.getElementById('svPayDebug');
          if (!d) { d = document.createElement('p'); d.id = 'svPayDebug'; d.style.cssText = 'margin:8px 0 0;font:500 12px/1.5 system-ui,sans-serif;color:#d9bd68;word-break:break-word;direction:ltr;text-align:left'; btn.insertAdjacentElement('afterend', d); }
          d.textContent = r && r.success ? 'Payment complete. Payment ID: ' + r.paymentId : '';
        }).catch(function (e) {
          var d = document.getElementById('svPayDebug');
          if (!d) { d = document.createElement('p'); d.id = 'svPayDebug'; d.style.cssText = 'margin:8px 0 0;font:500 12px/1.5 system-ui,sans-serif;color:#d9bd68;word-break:break-word;direction:ltr;text-align:left'; btn.insertAdjacentElement('afterend', d); }
          d.textContent = 'Payment debug: ' + ((e && e.message) || String(e));
        });
      }
    });
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bind);
  else bind();
})();
