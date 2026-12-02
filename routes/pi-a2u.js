'use strict';

const express = require('express');

const router = express.Router();

/*
| SARA VIA - Pi A2U (app to user) TEST payment, Pi TESTNET ONLY.
|
| POST /api/payments/a2u/test   (Bearer Pi access token required)
| GET  /api/payments/a2u/status
|
| Sends a fixed small amount of Test-Pi from the SARA VIA Testnet app wallet to
| the signed-in Pi user. Needs PI_API_KEY, PI_WALLET_ADDRESS and PI_WALLET_SEED
| as server environment variables. The seed is never logged, returned or stored
| in the repository. The chain host and network are fixed to Pi Testnet.
*/

const PI_API_BASE = process.env.PI_API_BASE || 'https://api.minepi.com/v2';
const PI_API_KEY = process.env.PI_API_KEY || '';
const PI_WALLET_ADDRESS = process.env.PI_WALLET_ADDRESS || '';
const PI_WALLET_SEED = process.env.PI_WALLET_SEED || '';
const APP_ENV = process.env.APP_ENV || 'testnet';

const HORIZON_TESTNET_URL = 'https://api.testnet.minepi.com';
const TESTNET_PASSPHRASE = 'Pi Testnet';
const TEST_AMOUNT = 0.1;
const COOLDOWN_MS = 60 * 1000;
const HOURLY_MAX = 20;

const lastByUid = new Map();
let recentSends = [];

function fail(res, status, code, message) {
  return res.status(status).json({ success: false, error: message, code });
}

async function readJson(response) {
  const type = response.headers.get('content-type') || '';
  if (type.includes('application/json')) return response.json();
  return { message: await response.text() };
}

async function callPi(endpoint, method, body) {
  const headers = { Authorization: `Key ${PI_API_KEY}`, Accept: 'application/json' };
  const options = { method, headers };
  if (body) {
    headers['Content-Type'] = 'application/json';
    options.body = JSON.stringify(body);
  }
  const response = await fetch(`${PI_API_BASE}${endpoint}`, options);
  return { ok: response.ok, status: response.status, data: await readJson(response) };
}

async function verifyUser(authorization) {
  if (typeof authorization !== 'string' || !authorization.startsWith('Bearer ')) return null;
  const token = authorization.slice('Bearer '.length).trim();
  if (!token || token.length > 2000) return null;
  try {
    const response = await fetch(`${PI_API_BASE}/me`, {
      method: 'GET',
      headers: { Authorization: `Bearer ${token}`, Accept: 'application/json' }
    });
    if (!response.ok) return null;
    const user = await readJson(response);
    return user && user.uid ? user : null;
  } catch (error) {
    return null;
  }
}

function loadStellar() {
  try {
    return require('@stellar/stellar-sdk');
  } catch (error) {
    return null;
  }
}

function configState() {
  return {
    apiKey: Boolean(PI_API_KEY),
    wallet: Boolean(PI_WALLET_ADDRESS),
    seed: Boolean(PI_WALLET_SEED),
    testnet: APP_ENV === 'testnet'
  };
}

router.get('/status', (req, res) => {
  const c = configState();
  let seedMatchesWallet = null;
  try {
    const S = loadStellar();
    if (S && PI_WALLET_SEED && S.StrKey.isValidEd25519SecretSeed(PI_WALLET_SEED)) {
      seedMatchesWallet = S.Keypair.fromSecret(PI_WALLET_SEED).publicKey() === PI_WALLET_ADDRESS;
    } else if (PI_WALLET_SEED) {
      seedMatchesWallet = false;
    }
  } catch (error) { seedMatchesWallet = false; }
  res.status(200).json({
    success: true,
    service: 'SARA VIA Pi A2U test payment',
    environment: APP_ENV,
    network: TESTNET_PASSPHRASE,
    amount: TEST_AMOUNT,
    ready: c.apiKey && c.wallet && c.seed && c.testnet && Boolean(loadStellar()) && seedMatchesWallet === true,
    seedMatchesWallet,
    sdkInstalled: Boolean(loadStellar()),
    apiConfigured: c.apiKey,
    walletConfigured: c.wallet,
    seedConfigured: c.seed
  });
});

router.post('/test', async (req, res) => {
  let createdPaymentId = null;
  let submitted = false;
  try {
    const c = configState();
    if (!c.testnet) return fail(res, 403, 'A2U_TESTNET_ONLY', 'A2U test payments are only available on Testnet.');
    if (!c.apiKey || !c.wallet) return fail(res, 503, 'A2U_NOT_CONFIGURED', 'Pi API key or app wallet address is not configured.');
    if (!c.seed) return fail(res, 503, 'A2U_SEED_MISSING', 'The app wallet secret is not configured on the server.');

    const user = await verifyUser(req.headers.authorization);
    if (!user) return fail(res, 401, 'PI_USER_AUTH_REQUIRED', 'Valid Pi user authentication is required.');

    const now = Date.now();
    recentSends = recentSends.filter((t) => now - t < 60 * 60 * 1000);
    if (recentSends.length >= HOURLY_MAX) return fail(res, 429, 'A2U_RATE_LIMIT', 'Test payment limit reached. Try again later.');
    const last = lastByUid.get(user.uid) || 0;
    if (now - last < COOLDOWN_MS) return fail(res, 429, 'A2U_COOLDOWN', 'Please wait a minute between test payments.');

    const StellarSdk = loadStellar();
    if (!StellarSdk) return fail(res, 503, 'A2U_SDK_MISSING', 'Stellar library is not installed on the server.');

    let keypair;
    try {
      if (!StellarSdk.StrKey.isValidEd25519SecretSeed(PI_WALLET_SEED)) throw new Error('bad seed');
      keypair = StellarSdk.Keypair.fromSecret(PI_WALLET_SEED);
    } catch (error) {
      return fail(res, 503, 'A2U_SEED_INVALID', 'The app wallet secret on the server is not valid.');
    }
    if (keypair.publicKey() !== PI_WALLET_ADDRESS) {
      return fail(res, 503, 'A2U_SEED_WALLET_MISMATCH', 'The app wallet secret does not match PI_WALLET_ADDRESS.');
    }

    lastByUid.set(user.uid, now);
    recentSends.push(now);

    // 1. Create the A2U payment on the Pi platform.
    const created = await callPi('/payments', 'POST', {
      payment: {
        amount: TEST_AMOUNT,
        memo: 'SARA VIA Testnet A2U test',
        metadata: { purpose: 'a2u_test' },
        uid: user.uid
      }
    });

    if (!created.ok) {
      const err = created.data || {};
      if (err.error === 'ongoing_payment_found' && err.payment && err.payment.identifier) {
        // Clear a stuck earlier payment so the next try can work.
        const old = err.payment;
        if (old.transaction && old.transaction.txid) {
          await callPi(`/payments/${encodeURIComponent(old.identifier)}/complete`, 'POST', { txid: old.transaction.txid });
        } else {
          await callPi(`/payments/${encodeURIComponent(old.identifier)}/cancel`, 'POST');
        }
        return fail(res, 409, 'A2U_PREVIOUS_PAYMENT_CLEARED', 'An earlier unfinished test payment was cleared. Tap the button again.');
      }
      console.error('[SARA VIA] A2U create failed:', created.status, err.error || '');
      return fail(res, created.status || 502, 'A2U_CREATE_FAILED', 'Pi could not create the test payment: ' + (err.error_message || err.error || err.message || created.status));
    }

    const payment = created.data;
    createdPaymentId = payment.identifier;

    if (payment.direction !== 'app_to_user' || payment.network !== TESTNET_PASSPHRASE || payment.from_address !== keypair.publicKey()) {
      await callPi(`/payments/${encodeURIComponent(createdPaymentId)}/cancel`, 'POST');
      return fail(res, 409, 'A2U_PAYMENT_MISMATCH', 'The payment did not match the Testnet app wallet. It was cancelled.');
    }

    // 2. Build, sign and submit the transaction on Pi Testnet.
    const horizon = new StellarSdk.Horizon.Server(HORIZON_TESTNET_URL);
    const account = await horizon.loadAccount(keypair.publicKey());
    const baseFee = await horizon.fetchBaseFee();
    const transaction = new StellarSdk.TransactionBuilder(account, {
      fee: String(baseFee),
      networkPassphrase: TESTNET_PASSPHRASE,
      timebounds: await horizon.fetchTimebounds(180)
    })
      .addOperation(StellarSdk.Operation.payment({
        destination: payment.to_address,
        asset: StellarSdk.Asset.native(),
        amount: String(payment.amount)
      }))
      .addMemo(StellarSdk.Memo.text(payment.identifier))
      .build();
    transaction.sign(keypair);

    const result = await horizon.submitTransaction(transaction);
    submitted = true;
    const txid = result && (result.hash || result.id);
    if (!txid) throw new Error('No transaction id returned.');

    // 3. Tell Pi the transaction is done.
    const done = await callPi(`/payments/${encodeURIComponent(createdPaymentId)}/complete`, 'POST', { txid });
    if (!done.ok) {
      console.error('[SARA VIA] A2U complete failed:', done.status);
      return res.status(502).json({ success: false, code: 'A2U_COMPLETE_FAILED', error: 'Sent on Testnet but Pi completion failed.', paymentId: createdPaymentId, txid });
    }

    console.log('[SARA VIA] A2U test payment sent', createdPaymentId, txid);
    return res.status(200).json({ success: true, paymentId: createdPaymentId, txid, amount: TEST_AMOUNT });
  } catch (error) {
    const codes = error && error.response && error.response.data && error.response.data.extras && error.response.data.extras.result_codes;
    console.error('[SARA VIA] A2U error:', (error && error.message) || error, codes ? JSON.stringify(codes) : '');
    if (createdPaymentId && !submitted) {
      try { await callPi(`/payments/${encodeURIComponent(createdPaymentId)}/cancel`, 'POST'); } catch (cancelError) { /* best effort */ }
    }
    return res.status(500).json({
      success: false,
      code: 'A2U_ERROR',
      error: 'Unable to send the test payment' + (codes ? ' (' + JSON.stringify(codes) + ')' : '') + '.'
    });
  }
});

module.exports = router;
