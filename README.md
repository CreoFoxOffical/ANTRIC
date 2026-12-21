# ANTRIC

ANTRIC is a fashion e-commerce storefront built with Creofox's standard stack. The first milestone includes the responsive homepage, campaign carousel, searchable and filterable catalog, product details, variant selection, browser-persisted guest wishlist and shopping bag, and a Neon Auth account foundation.

## Local development

Use Node.js 22 or newer and npm.

```sh
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The sample catalog works without credentials. To connect account access, copy `.env.example` to `.env.local` and configure a Neon Auth branch URL and secure cookie secret. Enable email/password signup and configure trusted origins in Neon. Never commit the actual environment file.

### Mobile OTP sign-in

ANTRIC supports email-based registration and mobile OTP sign-in for returning customers with a linked, verified number. The account profile includes phone verification when mobile sign-in is enabled. The browser uses the Neon Auth SDK to request and verify codes.

To enable live SMS, turn on the Phone Authentication plugin in the Neon project and connect a verified `send.otp` webhook to the selected SMS provider. The webhook must also deliver any email OTP events it subscribes to. Once delivery is configured and tested, set `NEON_AUTH_PHONE_ENABLED=true` in the deployment environment. The provider and webhook integration remain to be selected and connected. See [Neon Phone Number](https://neon.com/docs/auth/guides/plugins/phone-number) and [Neon Auth webhooks](https://neon.com/docs/auth/guides/webhooks).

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

### Preview imagery

The campaign and catalog images were created with the built-in image generation tool and exported as compressed WebP files. The campaign prompt called for two South Asian fashion models in ivory and charcoal streetwear, staggered poses, a sunlit textured concrete studio, warm neutrals, natural textile detail, models on the right and space for the storefront headline on the left. The catalog prompt called for a six-frame studio contact sheet of an ivory oversized tee, black wide-leg jeans, olive cargo pants, white linen shirt, charcoal hoodie and brown ribbed top, using consistent warm-gray backgrounds and soft directional light. Both prompts excluded text, logos and watermarks.
