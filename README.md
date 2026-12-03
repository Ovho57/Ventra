# VENTRA

**One platform. Complete business control.**

VENTRA is an international-ready commerce and business platform in active development. It is being built to help customers discover businesses and products while giving businesses one connected place to present products, publish updates and manage orders.

## Project status

**Current stage:** V1 application foundation

The first customer-facing interface is now in the repository. It includes a responsive discovery page, sample products, category filtering, product search, saved-product interaction, a demo shopping-bag counter and a region selector.

These are early frontend demonstrations. Accounts, real business data, checkout, payments, order processing and administration are not connected yet.

## V1 development direction

The first working release is being developed in stages:

- Customer discovery, feed, storefronts, product pages, cart and order experience.
- Business workspace for products, updates and order management.
- Platform administration and moderation tools.
- Shared identity, permissions, database, file storage and notifications.
- A private, access-controlled VENTRA HQ workspace.

Payments will remain simulated until an approved payment provider is integrated and verified. International shipping, wallet services and advanced enterprise operations are later phases.

## Technology

- Next.js
- React
- TypeScript
- CSS
- PostgreSQL and managed authentication/storage will be introduced as the backend is built.

## Run locally

Requirements: Node.js 20.9 or newer and npm.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Product principles

- Make everyday tasks clear and straightforward.
- Design mobile-first and support desktop.
- Keep business data separated and access-controlled.
- Show accurate prices, availability and fulfilment information.
- Build in tested stages instead of pretending unfinished features are complete.
- Keep the architecture ready to grow without making the first release unnecessarily complicated.

## Documentation

Product and technical decisions are maintained in the [docs](docs/) directory.

## Important note

VENTRA is under active development. Sample products and business updates shown in the current interface are demonstration content, not live merchant listings. Features, supported countries, pricing and launch plans may change as the product is tested.

---

*Built incrementally. Improved continuously.*
