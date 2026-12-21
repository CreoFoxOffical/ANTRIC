# ANTRIC

ANTRIC is a fashion e-commerce storefront built with Creofox's standard stack. The first milestone includes the responsive homepage, campaign carousel, searchable and filterable catalog, product details, variant selection, browser-persisted guest wishlist and shopping bag, and a Neon Auth account foundation.

## Local development

Use Node.js 22 or newer and npm.

```sh
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The sample catalog works without credentials. To connect account access, copy `.env.example` to `.env.local` and configure a Neon Auth branch URL and secure cookie secret. Enable email/password signup and configure trusted origins in Neon. Never commit the actual environment file.

## Checks

```sh
npm run typecheck
npm run build
npx playwright install chromium
npm test
```

The tests exercise browsing, search, variant selection, cart persistence, wishlist, and responsive layout in desktop and mobile Chromium.

## Deploy

Connect this repository to Netlify using the existing `netlify.toml`. Set environment variables in the corresponding Netlify deployment context when the Neon services are available.

## Milestone status

- Storefront preview with six illustrative products and original generated campaign/catalog photography in `public/images/`.
- Guest browsing, navigation, campaign carousel, catalog filters, size states, wishlist and bag.
- Neon Auth integration is ready for configuration and live authentication testing. Checkout intentionally stops before collecting payment while commerce services are pending.
- Next milestone: move the catalog and stock into Neon PostgreSQL, build the admin and customer order flows, then connect payments, shipping, and transactional email with approved business settings.

Product names, prices, imagery and brand direction are sample content for review. Replace them with approved ANTRIC catalog and brand assets before opening the store for orders.
