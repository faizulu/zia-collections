# Zia Collections

Premium modest-fashion ecommerce storefront for **Zia Collections** — abayas, hijabs, girls’ modestwear and accessories.

Stack: Next.js, TypeScript, Tailwind CSS, custom UI with Radix primitives.

## Getting started

```bash
cd zia-collections
cp .env.example .env.local
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Brand assets

Place the real logo files here when available. Do not replace them with a generated logo.

- `public/brand/logo.png`
- `public/brand/logo-light.png`
- `public/brand/logo-dark.png`
- `public/brand/favicon.png`

Until those files exist, the site uses a temporary **Zia** wordmark.

Product photography lives in `public/images/`. Product records in `lib/data/products.ts` accept optional `images[].src` paths so real photos can replace editorial placeholders without UI changes.

## Environment

See `.env.example`.

- `NEXT_PUBLIC_WHATSAPP_NUMBER` — digits only, no `+` required by `wa.me`
- `NEXT_PUBLIC_CURRENCY` — default `INR`
- `MONGODB_URI` — unused until the data services are switched from mock data

## Architecture

UI never reads product arrays directly. Pages call:

- `services/productService.ts`
- `services/categoryService.ts`
- `services/orderService.ts`

The first version uses `lib/data/products.ts`. Those services can later query MongoDB without rewriting components.

Cart and wishlist persist in the browser via Zustand.

Checkout is a mock flow that prepares a payload for a future payment gateway.

Policy, size-guide and fabric-composition fields are placeholders wherever the client has not supplied real information.
