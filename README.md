# Jade Maison

Static Netlify-ready luxury jade jewelry website.

## Local Development

```bash
npm install
npm run dev
```

Open `http://127.0.0.1:5173`.

## Netlify Deploy Settings

The project includes `netlify.toml`.

- Build command: `npm run build`
- Publish directory: `dist`
- SPA fallback: `/* -> /index.html 200`

## Backend Removed

This version is static-only for Netlify. Appointment requests are saved in browser `localStorage` as a front-end demo, and checkout routes to a demo success page.

Before accepting real payments, use one of these options:

- Stripe Payment Links
- ECPay / NewebPay hosted payment links
- Netlify Functions for server-side checkout session creation
- A separate backend API

Never put payment provider secret keys in front-end code.
