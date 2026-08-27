# MarshLand Outfitters — Stripe Checkout

This package contains the storefront plus a real Stripe Checkout backend.

## What you need
- A Stripe account
- A Stripe Secret Key (`sk_test_...` for testing, or `sk_live_...` when you are ready to sell)
- A host that can run Node.js (Render, Railway, Fly.io, or your own server)

## Run locally
1. Install Node.js.
2. Run `npm install`.
3. Set your Stripe secret key as an environment variable:
   - Windows PowerShell: `$env:STRIPE_SECRET_KEY="sk_test_..."`
   - macOS/Linux: `export STRIPE_SECRET_KEY="sk_test_..."`
4. Run `npm start`.
5. Open `http://localhost:4242/shop.html`.

## Going live
Deploy the whole folder to a Node-compatible host and set `STRIPE_SECRET_KEY` in that host's environment settings. Never put the secret key inside HTML or JavaScript sent to customers.

The checkout uses Stripe-hosted Checkout, collects a U.S. shipping address, accepts promotion codes, and sends customers back to the success/cancel pages.

Before selling, replace the sample product art/details with your real product photos, shipping policy, return policy, tax settings, and final prices.
