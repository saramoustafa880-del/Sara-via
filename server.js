'use strict';

require('dotenv').config();

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const path = require('path');

const piAuthRouter = require('./routes/pi-auth');
const piPaymentsRouter = require('./routes/pi-payments');
const piA2uRouter = require('./routes/pi-a2u');
const reviewsRouter = require('./routes/reviews');
const travelRouter = require('./routes/travel');
const bookingsRouter = require('./routes/bookings');
const providerApplicationsRouter = require('./routes/provider-applications');

const app = express();

const PORT = Number(process.env.PORT) || 3000;
const HOST = process.env.HOST || '0.0.0.0';

const PI_API_BASE =
  process.env.PI_API_BASE || 'https://api.minepi.com/v2';

const PI_API_KEY =
  process.env.PI_API_KEY || '';

/*
|--------------------------------------------------------------------------
| SARA VIA
| Premium Web3 Travel Platform
| Pi Network TESTNET Backend
|--------------------------------------------------------------------------
*/

app.disable('x-powered-by');

app.set('trust proxy', 1);

/*
|--------------------------------------------------------------------------
| Security
|--------------------------------------------------------------------------
*/

app.use(
  helmet({
    contentSecurityPolicy: {
      useDefaults: false,
      directives: { defaultSrc: ["'none'"], frameAncestors: ["'none'"], baseUri: ["'none'"], formAction: ["'none'"] }
    },
    strictTransportSecurity: { maxAge: 63072000, includeSubDomains: true, preload: true },
    referrerPolicy: { policy: 'no-referrer' },
    crossOriginResourcePolicy: { policy: 'same-origin' }
  })
);

/* API responses are never cached or shared. */
app.use('/api', (req, res, next) => {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('Pragma', 'no-cache');
  next();
});

/*
|--------------------------------------------------------------------------
| Abuse protection (API only)
|--------------------------------------------------------------------------
| Best-effort in-memory rate limit per client IP. On serverless hosting each
| warm instance keeps its own counters, so this slows abuse but is not a
| global limit. A shared store (for example Redis or a database) or a CDN/WAF
| rule is needed for a hard limit before real sales.
*/
const RATE_BUCKETS = new Map();
function rateLimit(name, max, windowMs) {
  return (req, res, next) => {
    const ip = String(req.headers['x-nf-client-connection-ip'] || req.ip || 'unknown').slice(0, 64);
    const key = name + ':' + ip;
    const now = Date.now();
    let b = RATE_BUCKETS.get(key);
    if (!b || now > b.reset) { b = { count: 0, reset: now + windowMs }; RATE_BUCKETS.set(key, b); }
    b.count += 1;
    if (RATE_BUCKETS.size > 5000) { for (const [k, v] of RATE_BUCKETS) { if (now > v.reset) RATE_BUCKETS.delete(k); } }
    if (b.count > max) {
      res.setHeader('Retry-After', String(Math.max(1, Math.ceil((b.reset - now) / 1000))));
      return res.status(429).json({ success: false, error: 'Too many requests. Please wait and try again.', code: 'RATE_LIMITED' });
    }
    next();
  };
}

/* Browsers always send Origin on cross-site writes: reject a write whose Origin is not ours. */
function sameOriginGuard(req, res, next) {
  if (req.method === 'GET' || req.method === 'HEAD' || req.method === 'OPTIONS') return next();
  const origin = req.headers.origin;
  if (origin) {
    let host = '';
    try { host = new URL(origin).host; } catch (e) { host = ''; }
    const own = String(req.headers['x-forwarded-host'] || req.headers.host || '');
    const extra = (process.env.CORS_ORIGIN || '').split(',').map((v) => v.trim()).filter(Boolean);
    const ok = host && (host === own || extra.indexOf(origin) !== -1);
    if (!ok) return res.status(403).json({ success: false, error: 'Origin not allowed.', code: 'ORIGIN_NOT_ALLOWED' });
  }
  if (req.method === 'POST' && !/json|urlencoded/i.test(String(req.headers['content-type'] || '')) && Number(req.headers['content-length'] || 0) > 0) {
    return res.status(415).json({ success: false, error: 'Unsupported content type.', code: 'UNSUPPORTED_MEDIA_TYPE' });
  }
  next();
}
app.use('/api', rateLimit('api', 120, 60 * 1000), sameOriginGuard);
app.use('/api/payments', rateLimit('pay', 20, 60 * 1000));
app.use('/api/auth', rateLimit('auth', 30, 60 * 1000));
app.use('/api/payments/a2u', rateLimit('a2u', 5, 60 * 1000));
app.use('/api/bookings', rateLimit('book', 20, 60 * 1000));
app.use('/api/providers', rateLimit('prov', 10, 60 * 1000));
app.use('/api/reviews', rateLimit('rev', 15, 60 * 1000));

const allowedOrigins = (process.env.CORS_ORIGIN || '').split(',').map(value => value.trim()).filter(Boolean);
app.use(cors({ origin: allowedOrigins.length ? allowedOrigins : false, credentials: true }));

app.use(
  express.json({
    limit: '100kb'
  })
);

app.use(
  express.urlencoded({
    extended: false,
    limit: '100kb'
  })
);

/* Netlify/serverless: express.json can leave req.body empty, so read the original event body when that happens. */
app.use((req, res, next) => {
  const ev = req.apiGateway && req.apiGateway.event;
  const parsed = req.body && typeof req.body === 'object' && !Buffer.isBuffer(req.body) && Object.keys(req.body).length;
  if (!parsed && ev && ev.body) {
    try {
      const raw = typeof ev.body === 'string'
        ? (ev.isBase64Encoded ? Buffer.from(ev.body, 'base64').toString('utf8') : ev.body)
        : (Buffer.isBuffer(ev.body) ? ev.body.toString('utf8') : '');
      if (raw.length > 100000) {
        return res.status(413).json({ success: false, error: 'Request too large.', code: 'BODY_TOO_LARGE' });
      }
      const ct = String(req.headers['content-type'] || '');
      if (/json/i.test(ct) || /^\s*[\[{]/.test(raw)) req.body = JSON.parse(raw);
      else if (/urlencoded/i.test(ct)) req.body = Object.fromEntries(new URLSearchParams(raw));
    } catch (e) {
      return res.status(400).json({ success: false, error: 'Invalid request body.', code: 'INVALID_BODY' });
    }
  }
  next();
});

/*
|--------------------------------------------------------------------------
| Request logging
|--------------------------------------------------------------------------
*/

app.use((req, res, next) => {
  const started = Date.now();

  res.on('finish', () => {
    const duration = Date.now() - started;

    console.log(
      `[SARA VIA] ${req.method} ${req.originalUrl} ${res.statusCode} ${duration}ms`
    );
  });

  next();
});

/*
|--------------------------------------------------------------------------
| Root / API information
|--------------------------------------------------------------------------
*/

app.get('/api', (req, res) => {
  res.status(200).json({
    success: true,
    app: 'SARA VIA',
    environment: 'testnet',
    service: 'api',
    status: 'online',
    version: '1.0.0'
  });
});

/*
|--------------------------------------------------------------------------
| Health Check
|--------------------------------------------------------------------------
*/

app.get('/health', (req, res) => {
  res.status(200).json({
    success: true,
    app: 'SARA VIA',
    environment: 'testnet',
    status: 'online',
    timestamp: new Date().toISOString()
  });
});

/*
|--------------------------------------------------------------------------
| Public configuration
|--------------------------------------------------------------------------
|
| NEVER expose PI_API_KEY here.
|--------------------------------------------------------------------------
*/

app.get('/api/config', (req, res) => {
  res.status(200).json({
    success: true,
    app: 'SARA VIA',
    environment: 'testnet',
    pi: {
      sandbox: true,
      apiConfigured: Boolean(PI_API_KEY)
    }
  });
});

/*
|--------------------------------------------------------------------------
| Pi Authentication
|--------------------------------------------------------------------------
|
| /api/auth/me
| /api/auth/status
|--------------------------------------------------------------------------
*/

app.use(
  '/api/auth',
  piAuthRouter
);

/*
|--------------------------------------------------------------------------
| Pi Payments
|--------------------------------------------------------------------------
|
| /api/payments/approve
| /api/payments/complete
| /api/payments/cancel
|--------------------------------------------------------------------------
*/

app.use('/api/payments/a2u', piA2uRouter);

app.use(
  '/api/payments',
  piPaymentsRouter
);

app.use('/api/travel', travelRouter);
app.use('/api/bookings', bookingsRouter);
app.use('/api/providers', providerApplicationsRouter);
app.use('/api/reviews', reviewsRouter);

/*
|--------------------------------------------------------------------------
| SARA VIA Website
|--------------------------------------------------------------------------
|
| Frontend files are served from the project root.
|--------------------------------------------------------------------------
*/

if (!process.env.NETLIFY) {
  app.use(express.static(path.join(__dirname, 'dist'), { extensions: ['html'], index: 'index.html', dotfiles: 'deny' }));
}

/*
|--------------------------------------------------------------------------
| Explicit homepage
|--------------------------------------------------------------------------
*/

app.get('/', (req, res) => {
  res.sendFile(
    path.join(__dirname, 'dist', 'index.html')
  );
});

/*
|--------------------------------------------------------------------------
| 404
|--------------------------------------------------------------------------
*/

app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: 'Resource not found.',
    code: 'NOT_FOUND'
  });
});

/*
|--------------------------------------------------------------------------
| Global Error Handler
|--------------------------------------------------------------------------
*/

app.use((error, req, res, next) => {
  console.error(
    '[SARA VIA] Unhandled server error:',
    error
  );

  if (res.headersSent) {
    return next(error);
  }

  res.status(500).json({
    success: false,
    error: 'Internal server error.',
    code: 'INTERNAL_SERVER_ERROR'
  });
});

/*
|--------------------------------------------------------------------------
| Start Server
|--------------------------------------------------------------------------
*/

if (require.main === module) {
app.listen(PORT, HOST, () => {
  console.log('');
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  console.log('          SARA VIA');
  console.log('       WEB3 TRAVEL PLATFORM');
  console.log('          PI TESTNET');
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  console.log(`Environment : TESTNET`);
  console.log(`Host        : ${HOST}`);
  console.log(`Port        : ${PORT}`);
  console.log(`Pi API      : ${PI_API_BASE}`);
  console.log(
    `Pi API Key  : ${PI_API_KEY ? 'CONFIGURED' : 'NOT CONFIGURED'}`
  );
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  console.log('');
});
}

module.exports = app;
