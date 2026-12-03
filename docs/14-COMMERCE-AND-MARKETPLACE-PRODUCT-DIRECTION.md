# VENTRA Commerce and Marketplace Product Direction

**Status:** Approved product direction; planned for implementation  
**Document:** 14  
**Guiding principle:** Simple on the surface, powerful underneath.

## 1. Product direction

VENTRA is a connected commerce and business ecosystem, not merely a back-office business-management tool. It brings businesses and customers together through public storefronts, product discovery, a business-publishing feed, shopping and order fulfilment, supported by business-management tools.

A participating company—whether a small shop, growing retailer or large enterprise—should be able to establish its presence, publish products and updates, reach customers, accept orders and manage operations in one connected platform.

The platform must support different company sizes without forcing every business through a complex enterprise setup. Common tasks should be simple; advanced controls should be available when needed and protected by permissions.

## 2. Core ecosystem experiences

### 2.1 VENTRA Business

A business workspace for managing its public presence and operations.

Primary navigation:
1. **Overview** — key business activity and next actions.
2. **Storefront** — public business profile, branding, contact details, locations and customer-facing information.
3. **Products** — catalogue, product variants, prices, availability and inventory.
4. **Feed** — publish product launches, announcements, promotions, photos, videos and company updates.
5. **Orders** — review and fulfil orders from VENTRA channels.
6. **Customers** — customer relationships and order history, subject to permissions.
7. **Insights** — sales, product and storefront performance.
8. **More** — finances, suppliers, deliveries, branches, warehouses, team, reports and settings.

Keep the primary navigation short. The More area must remain organised and searchable rather than becoming an unstructured list. Navigation and data must be filtered by the user's business and role permissions.

### 2.2 VENTRA Customer

A customer-facing experience for discovering businesses, exploring products and purchasing.

Primary navigation:
1. **Home** — relevant discovery and recently viewed content.
2. **Explore** — browse and search businesses, categories and products.
3. **Feed** — updates from followed and relevant businesses.
4. **Saved** — saved products and businesses.
5. **Orders** — purchases, fulfilment status, receipts and order details.
6. **Account** — profile, delivery addresses, preferences, payment history, notifications and security.

Keep the cart accessible from the header and checkout flow. On mobile, use a clear cart icon with item count. Do not make customers hunt through account settings to reach their cart.

### 2.3 Public website

Public navigation should make the marketplace easy to explore:
- Home
- Explore businesses
- Explore products
- Feed
- For Businesses
- About
- Help
- Sign in
- Get started

Public pages and search-engine-visible storefronts should expose only information a business has chosen to publish.

## 3. Business storefronts

Each participating business receives a public storefront with:
- Business name, logo and cover image.
- Description and business category.
- Verified status where verification has actually been completed.
- Public contact and location details chosen by the business.
- Opening hours where relevant.
- Product catalogue and categories.
- Latest public posts from the business feed.
- Delivery, collection and service-area information.
- Customer-facing policies, including returns where applicable.
- Follow and share actions.
- A clear route to view products and place an order.

Large businesses may manage multiple branches or storefront locations under one organisation. Their public presentation should make location and availability clear. A business must control which staff can edit public profile content, prices, products and posts.

## 4. Products and catalogue

Products should support:
- Product name, description, images and optional video.
- Categories, tags and search attributes.
- SKU and optional barcode.
- Standalone products and variants such as size, colour or model.
- Price, currency, discounts and applicable tax display.
- Availability and stock status.
- Product specifications and optional downloadable information.
- Product visibility: draft, published, archived or unavailable.
- Branch-specific availability where supported.

A business should be able to publish a product to its storefront and, when appropriate, feature it in a feed post. The product record remains the source of truth for price and availability; a post must not silently create a conflicting price.

## 5. VENTRA Feed

The Feed is a business publishing and customer discovery surface, not a general-purpose unmoderated social network.

Businesses with the relevant permission can publish:
- New product launches.
- Product updates and demonstrations.
- Photos and videos.
- Promotions and campaigns.
- Company announcements.
- Events and public notices.

Feed posts may include:
- Business identity and publication time.
- Text, images or video.
- Optional linked products.
- A clear **View product**, **Explore storefront** or **Shop** action.
- Like, save, share and follow interactions where enabled.

Customers can follow businesses and see posts from followed businesses alongside relevant discovery content. Feed ranking must be explainable at a product level, respect user controls and avoid deceptive engagement patterns.

### Publishing and moderation controls

- Businesses can draft, preview, schedule where supported, publish, edit and remove their own posts.
- Record the author and edit history for business accountability.
- Provide reporting and moderation workflows for prohibited, fraudulent or misleading content.
- Apply upload validation, file-size limits, malware scanning where supported, and private media storage until publication.
- Do not allow posts to impersonate another business or claim verification without evidence.
- Clearly label paid or promoted placements if introduced.

## 6. Shopping and checkout

Customers should be able to:
1. Discover a product from Explore, a storefront or the Feed.
2. Open the product page and review its description, price, options and availability.
3. Select a variant and quantity.
4. Add the item to the cart.
5. Review the cart, quantities, discounts, delivery/collection options and estimated charges.
6. Select or add a delivery address when physical delivery is required.
7. Choose an available fulfilment option.
8. Select a supported payment method.
9. Review the complete order before confirming.
10. Receive an order confirmation and track fulfilment.

The checkout must clearly separate product subtotal, discounts, taxes, delivery fees and total payable. Show which charges are estimates and which are final. Prices, product descriptions, selected variants and tax details must be snapshotted appropriately when an order is confirmed.

## 7. Delivery addresses and physical-product fulfilment

For a physical product that needs delivery, the customer must provide or select a place where they can receive it before the order is placed. A street address is not the only acceptable way to describe a Ghanaian delivery location; checkout should support practical local address details.

### 7.1 Address book

Customers can save multiple addresses and label them, for example:
- Home
- Work
- Other

An address record should support:
- Recipient's full name.
- Recipient phone number for delivery coordination.
- Region.
- City, town or district.
- Area, neighbourhood or community.
- Street name and house, building or landmark details, where available.
- Digital address or location code, where available and supplied by the customer.
- Optional map pin or coordinates, only with the customer's permission and suitable privacy controls.
- Delivery instructions, such as gate, building, floor or a safe handover note.
- A default-address setting.

Do not require a house number if the customer does not have one. Provide a clear free-text directions/landmark field and an optional map-pin flow. Validate required fields in a way that accommodates different local addressing practices.

### 7.2 Checkout fulfilment choices

The checkout should show only methods the business actually supports for that product and destination:
- **Deliver to an address** — customer selects or adds a delivery address.
- **Pick up from a location** — customer chooses an available business branch or collection point.
- **Arrange delivery with the seller** — where the seller confirms arrangements directly; disclose that details and charges may need confirmation.
- **Digital delivery / no physical delivery** — for digital goods or services that do not require a physical destination.

Do not ask for a delivery address when the order contains only digital items or a service that does not require physical delivery. For mixed carts, clearly identify which items require delivery and apply a coherent fulfilment plan.

### 7.3 Delivery coverage and charges

Each business should be able to configure:
- Delivery regions or service areas.
- Supported delivery methods.
- Delivery fees or fee rules.
- Free-delivery thresholds, if offered.
- Estimated delivery windows.
- Branch or warehouse dispatch locations.
- Collection availability and opening hours.

The system must not promise delivery to an unsupported location. If the destination is outside the service area, explain this before payment and offer available alternatives, such as collection, if the seller supports it.

Delivery fees and estimates must be shown before the customer confirms payment. If the seller must manually quote delivery, the checkout must clearly explain that the order is awaiting delivery confirmation and must not misrepresent an unconfirmed total as final.

### 7.4 Fulfilment and tracking

Order fulfilment should support:
- Awaiting confirmation.
- Confirmed.
- Preparing.
- Ready for pickup or dispatch.
- Dispatched / in transit.
- Delivered / collected.
- Delivery issue.
- Cancelled, returned or refunded where applicable.

Keep payment status separate from fulfilment status. Capture delivery provider or assigned courier details where applicable, dispatch time, tracking reference and proof-of-delivery event where supported. Share only necessary recipient information with the business and authorised fulfilment parties.

## 8. Order model and multi-business carts

A customer may discover products from multiple businesses. The cart may provide a unified shopping experience, but orders must preserve each seller's responsibility, fulfilment, pricing, taxes, delivery charges, payment allocation and refund handling.

If a cart contains products from multiple businesses:
- Clearly show which seller supplies each item.
- Split the checkout into seller-specific fulfilment groups where necessary.
- Calculate delivery fees and delivery estimates per seller or shipment.
- Do not imply that one seller is responsible for another seller's goods.
- Provide a unified customer order overview while retaining separate underlying seller orders.
- Define payment-provider settlement and marketplace fee handling before enabling multi-seller payments in production.

For the first release, it is acceptable to limit checkout to one business per transaction if multi-seller settlement and fulfilment are not ready. The product design should not promise a unified multi-seller checkout before the financial and operational model is implemented.

## 9. Enterprise and small-business flexibility

VENTRA should support:
- A simple setup for a sole trader or small shop.
- Multiple staff roles and approval workflows.
- Multiple branches and warehouses.
- Centralised product catalogues with branch-level availability.
- Organisation-level reporting and branch-level reporting.
- Permission-scoped access to finance, customer data, products, orders and publishing.
- Bulk product import/export and integrations when justified.
- Audit history for important business and staff actions.

Advanced tools should be progressively disclosed. Do not force a small business to configure branches, warehouses or enterprise approval rules if it does not need them.

## 10. Monetisation and financial boundaries

Potential revenue models may include business subscriptions, optional premium tools and clearly disclosed marketplace services. Pricing and marketplace fees remain subject to validation and should not be treated as final in this document.

Payments should initially use supported payment providers. VENTRA must not represent itself as holding customer funds or operating a wallet unless the required legal, regulatory and provider arrangements are in place. Payment processing, settlement, refunds, disputes, chargebacks and marketplace payouts require a separately reviewed operational and compliance design.

## 11. Trust, privacy and safety

- Verify businesses before displaying a verified badge.
- Provide reporting for suspicious listings, impersonation, counterfeit claims and abusive content.
- Protect customer addresses and phone numbers as personal data.
- Show delivery details only to the seller and authorised fulfilment participants who need them.
- Do not expose a customer's full address publicly or in feed content.
- Provide clear privacy notices and retention rules for order and delivery information.
- Enforce business and seller data isolation server-side.
- Audit access to sensitive customer and financial records.
- Provide clear cancellation, return, refund and dispute information.
- Keep moderation and support actions reviewable and auditable.

## 12. Revised implementation sequence

1. Shared design system, identity, account access and workspace shell.
2. Public business profiles and storefront foundation.
3. Business product catalogue and product pages.
4. Customer Explore, search and saved items.
5. Business Feed publishing and customer Feed discovery.
6. Single-business cart and checkout.
7. Customer address book, delivery/collection choices and seller delivery configuration.
8. Business order management and fulfilment lifecycle.
9. Customer order history, status updates and notifications.
10. Business insights and core operational tools.
11. Branches, warehouses, advanced roles, bulk tools and enterprise workflows.
12. Multi-seller cart, split orders and marketplace settlement only after the payment and fulfilment model is ready.
13. Administration, moderation, support, audits and HQ capabilities with their required access controls.
14. Usability, accessibility, privacy, security, payment and delivery testing.

## 13. Decisions captured

- VENTRA is a connected commerce and business ecosystem, not only business-management software.
- Businesses receive public storefronts and can publish product and company updates in a feed.
- Customers discover businesses and products through Explore, storefronts and Feed.
- Products in posts can link directly to product pages and shopping actions.
- Main business navigation is simplified to Overview, Storefront, Products, Feed, Orders, Customers, Insights and More.
- Customer navigation is centred on Home, Explore, Feed, Saved, Orders and Account, with the cart always accessible.
- Physical-product checkout requires a usable delivery destination unless the customer chooses an available collection option.
- Ghana-friendly address entry supports region, city/town/district, neighbourhood, landmarks, optional digital address/location code and optional map pin.
- Digital products and services do not require a physical delivery address.
- Delivery fees, coverage and estimated times must be disclosed before order confirmation.
- Small businesses get a simple default experience; larger companies can use advanced organisation, branch, warehouse and permission controls.
- Multi-seller checkout is not promised until payment settlement and fulfilment separation are ready.

**Implementation status:** These are product and architecture decisions, not claims that the features have been built. Each workflow must be implemented, tested and reviewed before release.

## 14. International availability and phased fulfilment

VENTRA is an international platform by product direction. Ghana is an example launch market, not a permanent geographic limit. Country selection, location preferences, business profiles, catalogues and address structures must support multiple countries.

### 14.1 Customer shopping region

- During account onboarding, customers select their country and, where applicable, state/province/region and optionally city/locality.
- Customers can change their shopping region at any time.
- The selected region personalises discovery, Explore, Feed and storefront recommendations.
- The shopping region is a discovery preference, not proof of residence and not a delivery address.
- Customers can browse beyond their selected region, but VENTRA must clearly show whether a seller serves their chosen delivery destination.
- Location fields and address labels must be country-aware rather than hard-coded to Ghana.

### 14.2 Initial shipping scope

International shipping does not need to be enabled in the first release. The initial release should support region-aware discovery and seller-configured fulfilment within the markets and service areas VENTRA has actually enabled. A business may serve one city, several regions, an entire country or other supported areas, depending on its operational capability.

Do not advertise cross-border delivery, calculate international shipping, collect customs duties or promise international delivery until carrier, tax, customs, returns, payment, currency, legal and operational arrangements have been designed and tested for the relevant routes.

### 14.3 Availability and checkout rules

- Product visibility and delivery eligibility are different concepts. A customer may discover a product that is not deliverable to their current destination.
- Show seller service coverage and fulfilment methods clearly on product pages and at checkout.
- Only offer delivery or collection methods configured and supported by the seller and enabled by VENTRA.
- If a product is outside the customer's delivery area, explain this and show a supported alternative if one exists.
- Keep collection locations distinct from delivery addresses.
- For physical goods, require a delivery destination unless the customer chooses a supported pickup/collection option or an explicitly seller-arranged method.
- Digital products and services that do not require physical fulfilment must not be forced to collect a physical address.

### 14.4 International readiness without premature launch promises

Design for country-specific address formats, currencies, time zones, languages, taxes, business verification requirements and payment-provider availability. Enable each market only after local operational, legal, payment, tax, privacy and customer-support requirements are reviewed. Do not imply every country or payment method is available at launch.
