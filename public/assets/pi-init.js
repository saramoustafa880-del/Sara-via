/* SARA VIA - Pi SDK init and payment button wiring (externalized for CSP).
   Testnet: sandbox:true. Production/Mainnet uses sandbox:false in the production app. */
(function initializePiSdk() {
  'use strict';
  const initialize = () => {
    if (!window.Pi || typeof window.Pi.init !== 'function') {
      window.__piSdkReady = Promise.resolve(false);
      return;
    }
    try {
      window.__piSdkReady = Promise.resolve(
        window.Pi.init({ version: '2.0', sandbox: true })
      ).then(() => {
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

  const bind = () => {
    const btn = document.getElementById('piPaymentButton');
    if (!btn || btn.dataset.wired) return;
    btn.dataset.wired = '1';
    btn.addEventListener('click', () => {
      if (typeof window.createPiPayment === 'function') {
        window.createPiPayment({
          amount: 0.1,
          memo: 'SARA VIA Testnet Travel Payment',
          metadata: { purpose: 'test_payment' }
        });
      }
    });
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bind);
  else bind();
})();
