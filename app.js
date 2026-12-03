'use strict';

/*
|--------------------------------------------------------------------------
| SARA VIA — Enterprise Frontend Application
| Pi Network TESTNET Integration
|--------------------------------------------------------------------------
*/

const SaraVia = Object.freeze({
    environment: 'testnet',
    travelType: 'flights',
    piConnected: false,
    piReady: false,
    accessToken: null,
    user: null,
    verifiedUser: null,
    activePayment: null
});

// State Container mutable reference
let appState = {
    ...SaraVia
};


/*
|--------------------------------------------------------------------------
| DOM Helpers & Utilities
|--------------------------------------------------------------------------
*/

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => Array.from(document.querySelectorAll(selector));  function capitalize(value) {     if (!value) return '';     return value.charAt(0).toUpperCase() + value.slice(1); }  function escapeHtml(value) {     return String(value)         .replaceAll('&', '&amp;')         .replaceAll('<', '&lt;')         .replaceAll('>', '&gt;')         .replaceAll('"', '&quot;')         .replaceAll("'", '&#039;'); }  function getErrorMessage(error) {     if (error && typeof error.message === 'string' && error.message.trim()) {         return error.message;     }     return 'Something went wrong. Please try again.'; }   /* \vert{}-------------------------------------------------------------------------- \vert{} Initialization Lifecycle \vert{}-------------------------------------------------------------------------- */  document.addEventListener('DOMContentLoaded', () => {     initializeEnterpriseApp(); });  async function initializeEnterpriseApp() {     try {         setMinimumDate();         initializeTravelTabs();         initializeSearch();
        initializeProviderApplication();         initializeNavigation();
        if (window.SaraViaI18n) window.SaraViaI18n.init();         initializePiButton();                  await waitForPiSDK();     } catch (error) {         console.error('[SARA VIA Enterprise] Initialization error:', error);     } }   /* \vert{}-------------------------------------------------------------------------- \vert{} Pi SDK Async Loader \vert{}-------------------------------------------------------------------------- */  async function waitForPiSDK(timeout = 10000) {     const started = Date.now();      while (typeof window.Pi === 'undefined' && Date.now() - started < timeout) {         await new Promise((resolve) => setTimeout(resolve, 100));     }      if (typeof window.Pi === 'undefined') {         console.warn('[SARA VIA Enterprise] Pi SDK unavailable in this environment.');         return false;     }      if (window.__piSdkReady && typeof window.__piSdkReady.then === 'function') { const initialized = await window.__piSdkReady; if (!initialized) return false; }
    appState.piReady = true;     console.info('[SARA VIA Enterprise] Pi SDK successfully initialized.');     return true; }   /* \vert{}-------------------------------------------------------------------------- \vert{} UI Components: Travel Tabs & Search Engine \vert{}-------------------------------------------------------------------------- */  function initializeTravelTabs() {     const tabs = Array.from(document.querySelectorAll('.travel-type-tab'));
    if (!tabs.length) return;

    tabs.forEach((tab) => {
        tab.addEventListener('click', () => {
            tabs.forEach((item) => {
                item.classList.remove('active');
                item.setAttribute('aria-selected', 'false');
            });

            tab.classList.add('active');
            tab.setAttribute('aria-selected', 'true');

            appState.travelType = tab.dataset.travelType || 'flights';
            updateSearchFields(appState.travelType);
        });
    });
}

function updateSearchFields(type) {
    const from = $('#departure');
    const to = $('#destination');
    const departure = $('#travelDate');
    const guests = $('#guests');

    if (!from || !to) return;

    const placeholders = {
        hotels: { from: 'City or destination', to: 'Hotel or area', checkin: 'Check-in date' },
        experiences: { from: 'City or destination', to: 'Experience' },
        cruises: { from: 'Departure port', to: 'Destination port' },
        transport: { from: 'Pickup location', to: 'Drop-off location' },
        flights: { from: 'Origin IATA code (e.g. AMM)', to: 'Destination IATA code (e.g. DXB)', departure: 'Departure date' }
    };

    const currentConfig = placeholders[type] || placeholders.flights;

    from.placeholder = currentConfig.from;
    to.placeholder = currentConfig.to;

    if (departure) {
        departure.setAttribute('aria-label', currentConfig.checkin || currentConfig.departure || 'Date');
    }

    if (guests) {
        guests.setAttribute(
            'aria-label',
            type === 'hotels' ? 'Number of guests' : 'Number of travelers'
        );
    }
}

async function initializeSearch() {
    const form = $('#travelSearchForm');
    if (!form) return;
    form.addEventListener('submit', async (event) => {
        event.preventDefault();
        const origin = $('#departure')?.value.trim() || '';
        const destination = $('#destination')?.value.trim() || '';
        const departureDate = $('#travelDate')?.value || '';
        const adults = Number($('#guests')?.value || 1);
        if (!origin || !destination) return showNotification('Enter an origin and destination.', 'warning');
        const type = appState.travelType;
        const providerRoutes = { flights: '/api/travel/flights/search', hotels: '/api/travel/providers/hotels/search', cruises: '/api/travel/providers/cruises/search', experiences: '/api/travel/providers/tours/search', transport: '/api/travel/providers/logistics/quote' };
        const endpoint = providerRoutes[type];
        if (!endpoint) return showNotification('This category has no configured provider adapter.', 'warning');
        const requestBody = type === 'flights'
            ? { origin, destination, departureDate, adults }
            : { origin, destination, departureDate, guests: adults, category: type };
        const button = form.querySelector('button[type="submit"]');
        if (button) button.disabled = true;
        try {
            const response = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(requestBody) });
            const payload = await response.json();
            if (!response.ok || !payload.success) throw new Error(payload.error || 'Flight search failed.');
            const results = payload.results ?? payload.quote ?? payload.tracking ?? [];
            const resultCount = Array.isArray(results) ? results.length : (results ? 1 : 0);
            const status = $('#piStatus');
            if (status) status.textContent = resultCount ? JSON.stringify(results, null, 2) : 'The configured provider returned no results.';
            showNotification(resultCount + ' provider result(s) retrieved.', 'success');
        } catch (error) { showNotification('Live search is not available in this demo. Try the sample trips below.', 'error'); }
        finally { if (button) button.disabled = false; }
    });
}



function initializeProviderApplication() {
    const form = $('#providerApplicationForm');
    const status = $('#providerApplicationStatus');
    if (!form) return;
    form.addEventListener('submit', async (event) => {
        event.preventDefault();
        if (!appState.piConnected || !appState.accessToken) {
            const auth = await connectPi();
            if (!auth.success) {
                if (status) status.textContent = 'Connect your Pi account before submitting.';
                return;
            }
        }
        const values = Object.fromEntries(new FormData(form).entries());
        values.countryCode = String(values.countryCode || '').trim().toUpperCase();
        const submit = form.querySelector('button[type="submit"]');
        if (submit) submit.disabled = true;
        if (status) status.textContent = 'Submitting your application securely…';
        try {
            const response = await fetch('/api/providers/applications', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + appState.accessToken },
                body: JSON.stringify(values)
            });
            const payload = await response.json();
            if (!response.ok || !payload.success) throw new Error(payload.error || 'Provider application could not be submitted.');
            if (status) status.textContent = 'Application received. Our team will review your business details and contact you.';
            form.reset();
            showNotification('Provider application submitted for review.', 'success');
        } catch (error) {
            if (status) status.textContent = getErrorMessage(error);
            showNotification(getErrorMessage(error), 'error');
        } finally {
            if (submit) submit.disabled = false;
        }
    });
}

/*
|--------------------------------------------------------------------------
| Enterprise Authentication Engine (Pi Network)
|--------------------------------------------------------------------------
*/

async function connectPi() {
    const button = $('#connectPiButton');

    if (typeof window.Pi === 'undefined') {
        showNotification('Pi Browser is required for Pi authentication.', 'warning');
        return { success: false, error: 'Pi SDK missing' };
    }

    setPiButtonLoading(true);

    try {
        const scopes = ['username'];
        const authResult = await window.Pi.authenticate(scopes, onIncompletePaymentFound);

        if (!authResult || !authResult.accessToken) {
            throw new Error('Pi authentication protocol failed to yield access token.');
        }

        const verification = await fetch('/api/auth/me', { headers: { Authorization: `Bearer ${authResult.accessToken}` } });
        const verified = await verification.json();
        if (!verification.ok || !verified.authenticated || !verified.user) throw new Error('Pi account could not be verified by SARA VIA server.');
        appState.accessToken = authResult.accessToken;
        appState.user = authResult.user || null;
        appState.verifiedUser = verified.user;
        appState.piConnected = true;

        updatePiButton();
        showNotification(`Welcome aboard, ${appState.verifiedUser.username || 'Traveler'}.`, 'success');
        
        console.info('[SARA VIA Enterprise] Authentication established:', appState.verifiedUser);
        return { success: true, user: appState.verifiedUser };

    } catch (error) {
        console.error('[SARA VIA Enterprise] Auth exception:', error, { name: error && error.name, message: error && error.message, detail: (function () { try { return JSON.stringify(error, Object.getOwnPropertyNames(Object(error))); } catch (e) { return String(error); } })() });
        appState.piConnected = false;
        try {
            let dbg = document.getElementById('svAuthDebug');
            const anchor = document.getElementById('connectPiButton');
            if (!dbg && anchor && anchor.parentNode) {
                dbg = document.createElement('p');
                dbg.id = 'svAuthDebug';
                dbg.style.cssText = 'margin:8px 0 0;font:500 12px/1.5 system-ui,sans-serif;color:#d9bd68;word-break:break-word;direction:ltr;text-align:left';
                anchor.parentNode.insertBefore(dbg, anchor.nextSibling);
            }
            if (dbg) dbg.textContent = 'Debug: ' + (error && error.name ? error.name + ': ' : '') + ((error && error.message) || String(error)) + ' | sandbox=' + String(window.__svSandbox) + ' | framed=' + String(window.self !== window.top);
        } catch (e) { /* debug line only */ }
        showNotification(getErrorMessage(error), 'error');
        return { success: false, error: getErrorMessage(error) };
    } finally {
        setPiButtonLoading(false);
    }
}

async function onIncompletePaymentFound(payment) {
    const paymentId = payment?.identifier || payment?.paymentId;
    const txid = payment?.transaction?.txid;
    if (paymentId && !txid) {
        /* Payment was created but never paid: cancel it so the user can start a new one. */
        try {
            await fetch('/api/payments/cancel', { method: 'POST', headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${appState.accessToken || ''}` }, body: JSON.stringify({ paymentId }) });
        } catch (cancelError) { console.warn('[SARA VIA] Could not cancel the unpaid payment.', cancelError); }
        return;
    }
    if (!paymentId || !txid) { console.warn('[SARA VIA] Incomplete payment requires manual review.', payment); return; }
    const response = await fetch('/api/payments/complete', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ paymentId, txid }) });
    const result = await response.json();
    if (!response.ok || !result.success || !result.completed) throw new Error(result.error || 'Incomplete payment recovery failed.');
    showNotification('An interrupted Pi payment was verified and recovered.', 'success');
}


/*
|--------------------------------------------------------------------------
| Enterprise Transaction Engine (Pi Payments - Testnet Sandbox)
|--------------------------------------------------------------------------
*/

async function createPiPayment({ amount, memo, metadata = {} }) {
    if (typeof window.Pi === 'undefined') {
        throw new Error('Pi SDK is unavailable in current runtime.');
    }

    if (!appState.piConnected) {
        const authResponse = await connectPi();
        if (!authResponse.success) {
            throw new Error('Authentication required prior to transaction execution.');
        }
    }

    if (!appState.paymentsScope) {
        try {
            const scoped = await window.Pi.authenticate(['username', 'payments'], onIncompletePaymentFound);
            if (scoped && scoped.accessToken) appState.accessToken = scoped.accessToken;
            appState.paymentsScope = true;
        } catch (scopeError) {
            console.error('[SARA VIA Enterprise] Payments permission request failed:', scopeError, scopeError && scopeError.message);
            throw scopeError;
        }
    }

    if (typeof amount !== 'number' || !Number.isFinite(amount) || amount <= 0) {
        throw new Error('Invalid monetary value designated for transaction.');
    }

    return new Promise((resolve, reject) => {
        try {
            window.Pi.createPayment(
                {
                    amount,
                    memo: memo || 'SARA VIA Luxury Travel Execution',
                    metadata: {
                        app: 'SARA VIA',
                        environment: (window.location.hostname === 'testnet--saravia2.netlify.app' || window.__svSandbox) ? 'testnet' : 'mainnet',
                        timestamp: Date.now(),
                        ...metadata
                    }
                },
                {
                    onReadyForServerApproval: async (paymentId) => {
                        console.info('[SARA VIA Enterprise] Phase 1 - Approval Hook Triggered:', paymentId);
                        try {
                            const response = await fetch('/api/payments/approve', {
                                method: 'POST',
                                headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${appState.accessToken}` },
                                body: JSON.stringify({ paymentId })
                            });
                            const payload = await response.json();
                            if (!response.ok || !payload.success || !payload.approved) throw new Error((payload.error || 'Server-side Pi approval failed.') + (payload.code ? ' [' + payload.code + ']' : ''));
                        } catch (approvalError) {
                            console.error('[SARA VIA Enterprise] Approval failed:', approvalError);
                            showNotification(getErrorMessage(approvalError), 'error');
                            reject(approvalError);
                        }
                    },

                    onReadyForServerCompletion: async (paymentId, txid) => {
                        try {
                            const response = await fetch('/api/payments/complete', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ paymentId, txid }) });
                            const payload = await response.json();
                            if (!response.ok || !payload.success || !payload.completed) throw new Error((payload.error || 'Server-side Pi completion failed.') + (payload.code ? ' [' + payload.code + ']' : ''));
                            const transactionResult = { paymentId, txid, success: true, timestamp: new Date().toISOString(), verifiedByServer: true };
                            appState.activePayment = transactionResult;
                            showNotification('Pi payment verified and completed by the server.', 'success');
                            resolve(transactionResult);
                        } catch (error) { showNotification(getErrorMessage(error), 'error'); reject(error); }
                    },

                    onCancel: (paymentId) => {
                        console.warn('[SARA VIA Enterprise] Transaction aborted by user:', paymentId);
                        showNotification('Payment session terminated by user.', 'info');
                        reject(new Error('User cancellation.'));
                    },

                    onError: (error) => {
                        console.error('[SARA VIA Enterprise] Critical payment fault:', error);
                        showNotification('Pi payment error: ' + ((error && error.message) || String(error)), 'error');
                        reject(error instanceof Error ? error : new Error('Pi payment gateway failure.'));
                    }
                }
            );
        } catch (initializationError) {
            reject(initializationError);
        }
    });
}


/*
|--------------------------------------------------------------------------
| UI Renderers & Event Binding
|--------------------------------------------------------------------------
*/

function initializePiButton() {
    const button = $('#connectPiButton');
    if (!button) return;

    button.addEventListener('click', connectPi);
}

function setPiButtonLoading(isLoading) {
    const button = $('#connectPiButton');
    if (!button) return;

    button.disabled = isLoading;

    if (isLoading) {
        button.dataset.originalText = button.textContent;
        button.innerHTML = '<span class="pi-icon">π</span><span>Authenticating…</span>';
    } else if (!appState.piConnected) {
        button.innerHTML = '<span class="pi-icon">π</span><span>Connect Pi</span>';
    }
}

function updatePiButton() {
    const button = $('#connectPiButton');
    if (!button) return;

    if (appState.piConnected) {
        const username = appState.verifiedUser?.username;
        button.classList.add('pi-connected');
        button.innerHTML = `<span class="pi-icon">π</span><span>${username ? escapeHtml(username) : 'Connected'}</span>`;
        button.setAttribute('aria-label', 'Pi account securely linked');
    } else {
        button.classList.remove('pi-connected');
        button.innerHTML = '<span class="pi-icon">π</span><span>Connect Pi</span>';
    }
}

function initializeNavigation() {
    $$('a[href^="#"]').forEach((link) => {
        link.addEventListener('click', (event) => {
            const targetId = link.getAttribute('href');
            if (!targetId || targetId === '#') return;

            const target = document.querySelector(targetId);
            if (!target) return;

            event.preventDefault();
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
    });
}

function setMinimumDate() {
    const input = $('#travelDate');
    if (!input) return;

    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');

    input.min = `${year}-${month}-${day}`;
}


/*
|--------------------------------------------------------------------------
| Enterprise Notification System
|--------------------------------------------------------------------------
*/

function showNotification(message, type = 'info') {
    const container = $('#notificationContainer');
    if (!container) {
        console.info(`[SARA VIA Notification - ${type.toUpperCase()}]: ${message}`);
        return;
    }

    const notification = document.createElement('div');
    notification.className = `sara-notification ${type}`;
    notification.innerHTML = `
        <span class="notification-icon">${notificationIcon(type)}</span>
        <span class="notification-message">${escapeHtml(message)}</span>
        <button type="button" class="notification-close" aria-label="Dismiss">×</button>
    `;

    container.appendChild(notification);

    const closeBtn = notification.querySelector('.notification-close');
    if (closeBtn) {
        closeBtn.addEventListener('click', () => dismissNotification(notification));
    }

    requestAnimationFrame(() => notification.classList.add('visible'));

    setTimeout(() => dismissNotification(notification), 6000);
}

function dismissNotification(notification) {
    if (!notification) return;
    notification.classList.remove('visible');
    setTimeout(() => notification.remove(), 300);
}

function notificationIcon(type) {
    switch (type) {
        case 'success': return '✓';
        case 'error': return '✕';
        case 'warning': return '⚠';
        default: return 'ℹ';
    }
}


/*
|--------------------------------------------------------------------------
| Global Namespace Exports (Enterprise Exposure)
|--------------------------------------------------------------------------
*/

window.SaraVia = appState;
window.connectPi = connectPi;
window.createPiPayment = createPiPayment;

/* Testnet only: the server sends 0.1 Test-Pi from the app wallet to the signed-in user (A2U test). */
async function receiveTestPi() {
    if (typeof window.Pi === 'undefined') throw new Error('Pi SDK is unavailable in current runtime.');
    if (!appState.piConnected) {
        const authResponse = await connectPi();
        if (!authResponse.success) throw new Error('Authentication required before the test payment.');
    }
    const scoped = await window.Pi.authenticate(['username', 'payments', 'wallet_address'], onIncompletePaymentFound);
    if (scoped && scoped.accessToken) appState.accessToken = scoped.accessToken;
    appState.paymentsScope = true;
    const response = await fetch('/api/payments/a2u/test', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${appState.accessToken}` },
        body: '{}'
    });
    const payload = await response.json();
    if (!response.ok || !payload.success) throw new Error((payload.error || 'Test payment failed.') + (payload.code ? ' [' + payload.code + ']' : ''));
    showNotification('Sent ' + payload.amount + ' Test-Pi to your wallet.', 'success');
    return payload;
}
window.receiveTestPi = receiveTestPi;
