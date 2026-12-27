# Fizzi-inspired 3D storefront starter

A customised, responsive four-section demo storefront based on the publicly available Fizzi project architecture.

## What is included
- Immersive 3D product hero (React Three Fiber)
- Interactive product-story stage with two selectable products
- Exactly two product cards and a working front-end cart drawer with quantity controls
- Brand story section
- Responsive mobile navigation and layouts

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Customise the demo

1. Edit `src/data/products.ts` to replace the two sample product names, descriptions, prices and accent colours.
2. Replace the sample brand mark and copy in `src/app/page.tsx`.
3. Edit colours and typography in `src/app/globals.css`.
4. Connect the cart's checkout button to your actual commerce backend (WooCommerce, Shopify, or a custom checkout). The included cart is front-end demo functionality only and does not process payments or save orders.

## Upstream inspiration and attribution

This starter takes architectural and visual inspiration from [bsilvers64/Fizzi](https://github.com/bsilvers64/Fizzi), a public Next.js / React Three Fiber / Three.js / GSAP project. The upstream repository declares Apache License 2.0. This adaptation is a separately written storefront scaffold and does not include the upstream repository's original assets or source files. If you bring upstream files or assets into this project, retain the upstream licence notices and verify rights for any third-party media.

## Important

This is a working front-end prototype, not a production checkout. Add payment processing, order creation, inventory validation, tax/shipping calculation, analytics and privacy/consent handling before taking real orders.
