# SARA VIA

<p align="center">
  <img src="assets/sara-via-symbol.webp" alt="SARA VIA globe and aircraft symbol" width="160">
</p>

<p align="center"><strong>Travel. Book. Explore. Deliver.</strong></p>

<p align="center">
  <img src="assets/sara-via-brand-hero.png" alt="SARA VIA brand artwork" width="100%">
</p>

SARA VIA is a travel and logistics platform prototype built for **Pi Testnet** verification.

> **Status: Testnet demo.**
> - It works with Pi. It is not endorsed by, affiliated with or sponsored by Pi Network.
> - Payments use Test-Pi only. No real-money payment is taken.
> - Trips, prices and reviews shown in the app are samples. Nothing is sold yet.
> - There is no live inventory unless a provider is configured and returns current results.
> - Mainnet is not enabled.

Testnet site: https://testnet--saravia2.netlify.app

## Contents

- [What is in this branch](#what-is-in-this-branch)
- [Brand](#brand)
- [Run locally](#run-locally)
- [Configuration](#configuration)
- [API](#api)
- [Languages](#languages)
- [Fonts, photos and third-party content](#fonts-photos-and-third-party-content)
- [Deploying on Netlify](#deploying-on-netlify)
- [Not built yet](#not-built-yet)
- [Mainnet readiness gate](#mainnet-readiness-gate)
- [Licence](#licence)

## What is in this branch

**Site**
- Single-page travel site with destination cards, a destination detail view with local time and weather (MET Norway), a mobile bottom tab bar, a sample "Past trips" view and a profile sheet.
- 20 interface languages, with right-to-left layout for Arabic.
- Policy pages: privacy, terms, safety, booking policy and photo credits. These are sample texts and are not legal advice.
- Fonts and the social-preview image are served from this site, not from third parties.

**Pi Testnet**
- Pi SDK started in sandbox mode.
- Pi sign-in checked on the server (`/api/auth/me`).
- Payment approval and completion are decided by the server and fail closed.
- Interrupted payments are recovered through the backend.
- An app-to-user Test-Pi route for testing only. It stays off unless the server wallet settings are provided.

**Server**
- Express API for local use and for Netlify Functions.
- Booking intents saved in Supabase when configured. An intent is not a confirmed reservation.
- Provider application form with review status. No API keys or wallet seeds are collected.
- Traveler reviews: Pi sign-in required, each review is held until the owner approves it.
- Flight offers from the Amadeus **test** API when credentials are supplied.
- Route calculation with Google Routes when a server key is supplied.

## Brand

- Mark: [globe and aircraft](assets/sara-via-mark.svg), used in the header and as the favicon.
- Artwork: [brand hero](assets/sara-via-brand-hero.png), used in this README and for social previews.
- Symbol: [compact raster](assets/sara-via-symbol.webp) for app tiles.
- Palette: deep navy with champagne-gold accents.
- Pi is named only where the app describes Pi sign-in or payment. The SARA VIA identity is independent and must not suggest Pi Network endorsement.

## Run locally

Requires Node.js 20 or later.

```bash
npm ci
cp .env.example .env
npm run check:syntax
npm test
npm run build
npm start
```

Open `http://localhost:3000`. Pi sign-in and payments only work in Pi Browser against a Testnet app with a Testnet Server API key. In a normal browser the Pi buttons show a short message instead.

## Configuration

Copy `.env.example` to `.env` and fill in values in your host's encrypted environment settings. Never commit a real `.env` file. Keys are read by server code only.

| Need | Variables |
|---|---|
| Pi Testnet | `PI_API_KEY`, `PI_WALLET_ADDRESS`, `PI_API_BASE`, `APP_ENV=testnet` |
| Bookings, provider applications, reviews | `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY` |
| Flight search (test) | `AMADEUS_CLIENT_ID`, `AMADEUS_CLIENT_SECRET` |
| Routes | `GOOGLE_ROUTES_API_KEY` |

Apply the three files in [`supabase/migrations/`](supabase/migrations) to your Supabase Testnet project before enabling bookings, provider applications or reviews. The [Testnet developer handoff](docs/DEVELOPER_HANDOFF_TESTNET.md) lists every credential, the secret-handling rules and the provider onboarding steps.

## API

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api` | API status |
| GET | `/health` | Health check |
| GET | `/api/config` | Public, non-secret environment status |
| GET | `/api/travel/status` | Provider readiness |
| POST | `/api/travel/flights/search` | Live Test API flight offers |
| POST | `/api/travel/routes/compute` | Google route calculation |
| POST | `/api/travel/providers/hotels/search` | Configured hotel provider search |
| POST | `/api/travel/providers/cruises/search` | Configured cruise provider search |
| POST | `/api/travel/providers/tours/search` | Configured tour/experience provider search |
| POST | `/api/travel/providers/logistics/quote` | Configured transfer/logistics quote |
| POST | `/api/travel/providers/logistics/track` | Configured carrier tracking |
| POST | `/api/bookings/intents` | Create a Pi-verified booking intent (not a reservation confirmation) |
| POST | `/api/providers/applications` | Submit a Pi-authenticated provider application |
| GET | `/api/providers/applications/me` | Read own provider applications |
| GET | `/api/bookings/intents/:id` | Read own booking intent |
| POST | `/api/bookings/intents/:id/cancel` | Cancel an unvalidated intent |
| GET | `/api/auth/me` | Verify Pi access token |
| POST | `/api/payments/approve` | Verify and approve Pi payment |
| POST | `/api/payments/complete` | Verify and complete Pi payment |
| GET | `/api/reviews` | Approved traveler reviews |
| POST | `/api/reviews` | Post a review (Pi sign-in required, held for owner approval) |
| GET | `/api/payments/a2u/status` | Test-Pi app-to-user test route status |
| POST | `/api/payments/a2u/test` | Send a small Test-Pi amount (needs a Pi token and server wallet settings) |


## Languages

The language choice is saved in the browser. Translation files are in `public/assets/lang/`, one file per language, loaded by `public/assets/i18n.js`.

## Fonts, photos and third-party content

- **Fonts:** DM Sans, Playfair Display and Instrument Serif, under the SIL Open Font License 1.1. Files and licence texts are in `public/assets/fonts/`.
- **Photos:** free-licensed images from Wikimedia Commons and Pexels, credited on the site at `/credits` and listed in [docs/IMAGE_CREDITS.md](docs/IMAGE_CREDITS.md).
- **Weather:** MET Norway Locationforecast (CC BY 4.0), requested by the visitor's browser.
- **Pi SDK:** loaded from `https://sdk.minepi.com/pi-sdk.js`. See the official [Pi developer docs](https://developers.minepi.com/docs/build-first-app/GettingStarted).

## Deploying on Netlify

Build command `npm run build`, publish directory `dist`, functions directory `netlify/functions`. Set environment variables in the Netlify site settings. Do not put secrets in `netlify.toml`.

Each push to a deployed branch starts a build. Group changes into one push when you can.

## Not built yet

- Provider-side offer checks and booking confirmation.
- Payment-to-booking reconciliation, refunds and durable idempotency.
- Hotel, cruise, tour and logistics adapters. They need real provider contracts and credentials.
- Subscription billing. The tables exist, the APIs do not.
- No SARA VIA token contract is deployed, and nothing in this repository gives a token any value.

Before any Mainnet review, run tests for Pi payments, recovery, cancellation, duplicate callbacks, provider outages and booking/payment reconciliation. Details are in [docs/TESTNET_IMPLEMENTATION_AND_VERIFICATION.md](docs/TESTNET_IMPLEMENTATION_AND_VERIFICATION.md).

## Mainnet readiness gate

This branch is Testnet only. Mainnet stays off until Pi platform permissions, production configuration, provider contracts, a security review, a privacy and data-retention review, financial reconciliation and monitoring are all verified. Testnet success does not mean Mainnet approval.

## Licence

No open-source licence has been chosen for this repository. Fonts and photos keep their own licences, listed above. Contact the owner before reusing any part of it.
