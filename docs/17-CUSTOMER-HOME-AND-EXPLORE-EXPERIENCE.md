# VENTRA Customer Home and Explore Experience

**Status:** Product and interface specification  
**Release:** VENTRA v1  
**Scope:** Customer landing experience, product discovery, regional relevance, and navigation

## 1. Purpose

The Customer Home and Explore experience helps people discover useful products and businesses without making the platform feel complicated. It must work for first-time shoppers, small local sellers, and larger brands.

The interface is mobile-first, responsive, accessible, and designed around clear product information rather than visual clutter.

## 2. Customer navigation

Primary customer navigation:

- **Home** — personalised overview and useful shortcuts.
- **Explore** — search and browse businesses, categories, and products.
- **Feed** — updates from followed businesses and relevant discovery posts.
- **Saved** — saved products and businesses.
- **Cart** — items selected for purchase.
- **Orders** — purchases, order details, and tracking.
- **Account** — profile, addresses, preferences, security, and settings.

On mobile, use a compact bottom navigation for the most-used destinations and place secondary account actions within the Account area. On desktop, use a clear top or side navigation appropriate to the layout.

## 3. Home screen

The Home screen should contain:

1. A clear greeting and account entry point.
2. A prominent search field.
3. The active shopping region with an easy change action.
4. A small set of product categories.
5. Relevant products and businesses available in the selected region.
6. Recent updates from followed businesses.
7. Useful shortcuts to saved items, cart, and orders.

The page must not overwhelm the customer with too many sections. Prioritise relevance and clarity over endless scrolling.

## 4. Explore screen

Explore supports discovery beyond the customer's followed businesses.

Core features:
- Search products, businesses, and categories.
- Browse category collections.
- Filter by price range, availability, business, product type, and supported fulfilment.
- Sort by relevance and other meaningful options.
- Open product details and business storefronts.
- Save or share products.
- Clearly distinguish promoted placements if advertising is introduced later.

Search results must respect product publication state, seller status, market availability, and visibility rules.

## 5. Regional discovery

During onboarding, customers can select a shopping country and, where applicable, a state, province, region, or city. They can change this preference later.

Home, Explore, and Discover feed use this preference to prioritise relevant local businesses and products. Customers can also deliberately explore other regions or worldwide listings.

The shopping region is a discovery preference, not a delivery address. Delivery addresses are managed separately and selected during checkout.

A product being visible does not mean it can be delivered to the customer. Product details and checkout must check the seller's configured service coverage and show whether delivery, collection, or another supported fulfilment option is available for the selected destination.

The first release only offers fulfilment routes actually configured and enabled for the relevant market. International shipping is deferred until the required carriers, taxes, customs, payments, returns, support, and legal operations are ready.

Manual region selection must always be available. Precise device location must not be required; any location permission must be optional and clearly explained.

## 6. Product cards

A product card should show:
- Product image.
- Product name.
- Current price and currency.
- Sale price only when a real sale is configured.
- Business name.
- A clear availability indicator where known.
- A concise fulfilment availability hint when relevant.
- Save action.

Cards must not invent ratings, reviews, discounts, stock scarcity, or delivery promises. Avoid displaying delivery estimates unless the seller or fulfilment system can support them.

## 7. Business discovery cards

A business card may show:
- Logo or suitable cover image.
- Business name and category.
- Short description.
- Verified status only after successful verification.
- Region or location at an appropriate level.
- Follow action.
- Link to storefront.

Public business information must be intentionally published. Private staff, customer, financial, and operational information must never appear in discovery.

## 8. Feed integration

The Feed has two clear views:

- **Following** — updates from businesses the customer follows, including businesses outside the selected shopping region.
- **Discover** — relevant public updates prioritised by region and customer interests.

Feed posts may announce new products, demonstrate products, share promotions, publish company updates, or announce events. Linked product information must come from the catalogue source of truth; posts cannot silently change product prices or stock.

Customers can follow, unfollow, save, share, hide, and report content. Sponsored posts, if introduced, must be clearly labelled.

## 9. Search and ranking principles

Initial search can use PostgreSQL search capabilities with suitable indexes and server-side filtering. A separate search engine should be introduced only when scale and measured needs justify it.

Ranking should consider relevance, selected region, product availability, freshness, and trustworthy business information. Paid placement must not be disguised as organic ranking.

Provide helpful empty states, spelling-tolerant search where practical, loading states, and clear error recovery.

## 10. Responsive and accessible interface

- Design mobile layouts intentionally rather than shrinking desktop layouts.
- Use readable text, clear hierarchy, and comfortable touch targets.
- Avoid horizontal scrolling for primary content.
- Support keyboard navigation and visible focus on desktop.
- Provide alt text for meaningful images.
- Do not rely on colour alone to communicate status.
- Respect text scaling and reduced-motion preferences.
- Provide loading, empty, offline, and error states.
- Use plain language and consistent navigation.

## 11. Privacy, safety, and trust

- Enforce visibility and access rules on the server.
- Show only published and approved content.
- Provide report and moderation pathways.
- Protect customer addresses, contact details, and order information.
- Avoid exposing precise customer location in public discovery.
- Prevent misleading product claims, fake reviews, impersonation, and deceptive promotions.
- Keep business verification indicators tied to a real verification process.

## 12. VENTRA v1 scope

The first usable version should prioritise:
- Customer account and basic onboarding.
- Manual country/region selection.
- Home and Explore screens.
- Product and business search.
- Product cards and product detail pages.
- Business storefronts.
- Following businesses and a basic feed.
- Saved products.
- Cart and checkout interface.
- Simulated payment flow.
- Basic order history and status.

Advanced recommendation algorithms, paid advertising, worldwide shipping, and complex personalisation are later-stage features.
