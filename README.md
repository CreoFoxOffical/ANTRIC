# ANTRIC

ANTRIC is a fashion e-commerce portfolio showroom built with Creofox's standard stack. It demonstrates a full customer shopping journey and a store-management dashboard using interactive sample data. No live commerce account is required.

## Local development

Use Node.js 22 or newer and npm.

```sh
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The showroom works without credentials. To explore the customer journey, use the sample account at `/account`, or add a garment to the bag and choose the demo account at checkout. The mobile OTP demo uses code `123456`. The staff showroom is available at `/admin` and shares browser-local order, return, coupon, campaign and support-ticket state with the customer experience.

All checkout payments, delivery estimates, stock controls, ratings and orders shown in the showroom are examples. Sample email/password and phone fields are prefilled and no real payments or SMS are sent.

### Mobile OTP sign-in

The portfolio mode demonstrates email and mobile sign-in using a prefilled demo account. For a future production project, configure `.env.local` with the Neon Auth branch URL and cookie secret. The retained Neon SDK integration supports email-based registration and mobile OTP sign-in for returning customers with a linked, verified number.

To enable live SMS, turn on the Phone Authentication plugin in the Neon project and connect a verified `send.otp` webhook to the selected SMS provider. The webhook must also deliver any email OTP events it subscribes to. Once delivery is configured and tested, set `NEON_AUTH_PHONE_ENABLED=true` in the deployment environment. The provider and webhook integration remain to be selected and connected. See [Neon Phone Number](https://neon.com/docs/auth/guides/plugins/phone-number) and [Neon Auth webhooks](https://neon.com/docs/auth/guides/webhooks).

## Checks

```sh
npm run typecheck
npm run build
npx playwright install chromium
npm test
```

The tests exercise browsing, homepage image uniqueness, collection navigation, search, shareable filters, product galleries and color variants, quick-add, cart persistence, wishlist, sign-in options, demo checkout, admin product and campaign editing, fulfillment, returns, policy pages and responsive layout in desktop and mobile Chromium.

## Deploy

The Creofox preview project is [antric-creofox](https://antric-creofox.netlify.app). The existing `netlify.toml` configures the Next.js build. Set `NEXT_PUBLIC_SITE_URL` to the public site URL for canonical links, social previews and the sitemap. Configure the remaining environment variables when the Neon services are available.

## Portfolio features

- Responsive storefront with 21 illustrative garments, distinctive homepage campaign and collection photography, five curated collection pages, multi-select and shareable filters, budget-aware search, trending suggestions, quick-add size selection, product galleries and color variants, sample reviews, delivery estimate, wishlists, recently viewed items and persisted guest bag.
- Customer account showroom with email/mobile methods, saved addresses, offers and coupons, checkout, sample payment methods, order confirmation, order tracking, sample invoices, cancellation and return/exchange requests.
- Admin showroom with order metrics, fulfillment controls, sample product editing and stock previews, customers, coupons, editable and schedulable homepage campaigns, returns, support tickets and CSV reports. Catalog edits update the browser-local admin preview. Campaign, order, coupon, return and support state is shared with the customer journey.
- Sample shipping, returns, privacy and terms pages, branded site icon, social sharing preview, canonical links, robots.txt and sitemap.
- For a production client, the next stage is connecting Neon PostgreSQL and Neon Auth, real inventory, payment, shipping, email and operational services with approved business settings.

Product names, prices, imagery and brand direction are sample content for review. Replace them with approved ANTRIC catalog and brand assets before opening the store for orders.

### Preview imagery

The campaign and catalog images were created with the built-in image generation tool and exported as compressed WebP files. The campaign prompt called for two South Asian fashion models in ivory and charcoal streetwear, staggered poses, a sunlit textured concrete studio, warm neutrals, natural textile detail, models on the right and space for the storefront headline on the left. The catalog prompt called for a six-frame studio contact sheet of an ivory oversized tee, black wide-leg jeans, olive cargo pants, white linen shirt, charcoal hoodie and brown ribbed top, using consistent warm-gray backgrounds and soft directional light. Both prompts excluded text, logos and watermarks.

The expanded assortment adds two six-frame studio contact sheets with the same photographic direction: slate oversized tee, ecru and relaxed blue jeans, merlot long-sleeve top, beige canvas overshirt, black midi dress, charcoal pleated trousers, moss utility jacket, cocoa crewneck, pale-blue shirt, black city bomber and sand wide-leg trousers. The frames are saved individually under `public/images/` as WebP product assets.

The homepage refresh adds separate denim and hoodie campaign photographs, a six-frame outdoor editorial contact sheet for category and collection tiles, and a neutral-layer editorial feature. Image prompts specified distinct locations, poses and outfits, natural light, editorial fashion photography and no lettering or logos. Product-gallery prompts used the original studio contact sheets as references for coordinated alternate angles and a separate six-frame sheet for indigo denim, sand cargos and oatmeal hoodies. Homepage and gallery assets are optimized WebP files in `public/images/`.
