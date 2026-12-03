# VENTRA Storefront, Product Pages and Feed Experience

**Status:** Design specification; planned for implementation  
**Document:** 15  
**Related documents:** 13 — Ecosystem Navigation and Interface Architecture; 14 — Commerce and Marketplace Product Direction  
**Design principle:** Simple on the surface, powerful underneath.

## 1. Purpose

This document defines the customer-facing storefront, product detail and business-feed experiences, plus the corresponding business publishing tools. These experiences form one connected journey:

1. A customer discovers a business or post.
2. They open the business storefront or a product page.
3. They review product information, seller details and fulfilment options.
4. They save, enquire about or purchase the product.
5. The business manages the catalogue, publication and resulting order from its Business workspace.

This is a design specification, not a claim that these features are implemented.

## 2. Shared visual direction

Use the approved VENTRA dashboard reference and established visual direction:
- Professional, welcoming and human rather than overly futuristic.
- Clean white or warm-neutral content surfaces with navy and restrained blue accents.
- Clear typography, comfortable spacing and familiar controls.
- Real business photography and genuine product imagery rather than decorative AI-style graphics.
- Subtle transitions only when they clarify an action or state.
- Consistent buttons, cards, forms, labels, status indicators and empty states.
- Responsive layouts designed separately for desktop and mobile.

Avoid excessive gradients, glowing effects, floating decorations, robotic mascots and unnecessary animation. The interface should feel credible to a small local shop and a large established company.

## 3. Public business storefront

### 3.1 Page structure

The storefront should contain these areas in a clear order:

1. **Business header:** cover image, logo, business name, category and concise description.
2. **Trust and identity:** verified indicator only after verification; public business details and policies.
3. **Primary actions:** Follow, Share, Contact/Enquire and Shop or Browse products.
4. **Store navigation:** Overview, Products, Updates and About. Hide sections that have no published content where appropriate.
5. **Featured products:** selected products or current offers.
6. **Product catalogue:** searchable or filterable product grid with categories where useful.
7. **Latest updates:** selected recent public posts from the business.
8. **Business information:** locations, opening hours, contact details, delivery coverage, collection points and customer-facing policies.
9. **Reviews:** show only when the review feature and moderation process are available.

Do not overwhelm visitors with every business detail at once. Use clear sections, concise summaries and expandable details.

### 3.2 Business branding controls

Authorised business members can manage:
- Logo and cover image.
- Public business name and description, subject to identity rules.
- Brand accent colour within accessible contrast limits.
- Public contact details and links.
- Business locations and opening hours.
- Featured products and storefront section visibility.

Provide a live preview before publishing changes. Record who changed important public information. A staff member must not gain editing rights merely because they can access the business workspace; use explicit permissions.

### 3.3 Multiple locations and enterprise storefronts

An organisation with several branches can have one main storefront and clearly presented location pages or location selectors. Customers must be able to identify which branch provides a product, whether it is available there, and which pickup or delivery options apply. Avoid creating confusing duplicate business identities for branches of the same organisation.

## 4. Product catalogue management

### 4.1 Business product list

The Products area should open with a simple catalogue view:
- Product image and name.
- SKU or product code where available.
- Price and sale price where applicable.
- Stock/availability summary.
- Publication state.
- Branch availability where applicable.
- Quick actions to edit, preview, duplicate or archive, controlled by permissions.

Include search, category and status filters, sorting, and bulk actions for authorised users. On mobile, use readable product cards rather than forcing a wide desktop table.

### 4.2 Add or edit product flow

Use a guided form with sensible sections:

**Basic information**
- Product name.
- Description.
- Category and optional tags.
- Product images and optional video.

**Pricing**
- Price and currency.
- Optional sale price and its schedule.
- Applicable tax configuration, displayed clearly.

**Options and identifiers**
- Standalone product or product with variants.
- Variant attributes such as size, colour or model.
- SKU and optional barcode.

**Availability**
- Stock tracking choice.
- Quantity and branch/warehouse availability when applicable.
- Published, draft, archived or unavailable state.

**Fulfilment**
- Delivery, collection or seller-arranged options supported by the business.
- Relevant restrictions or service areas.

Allow users to save drafts and return later. Validate fields inline and explain errors in plain language. Product creation should not require advanced inventory configuration for a simple business.

### 4.3 Product publishing safeguards

The product record is the source of truth for price, options and availability. Feed posts may reference a product but must not silently override its catalogue price or stock. Show a preview before publication. If a product becomes unavailable or its price changes, product pages and linked posts should reflect the current product record, with clear handling for already-confirmed orders.

## 5. Customer product detail page

### 5.1 Page content

- Product image gallery and optional video.
- Product name and clear price.
- Sale price and discount details only when valid.
- Description and specifications.
- Variant selectors.
- Availability and relevant stock messaging.
- Quantity selector with sensible limits.
- Seller identity and link to storefront.
- Delivery and collection options, including fees and estimates where known.
- Save product and share actions.
- Add to cart or enquire action, depending on the seller's configuration.
- Relevant customer reviews when supported.

The purchase action should be visually prominent but not deceptive. Do not use fake scarcity, fabricated reviews or misleading countdowns.

### 5.2 Purchase behaviour

Before adding to cart, require selection of any mandatory variant. Validate quantity and availability. Explain if an item cannot be delivered to a selected destination. Do not request a delivery address on the product page unless it is needed for a delivery estimate; collect or confirm the destination during checkout.

For physical items, checkout must let customers enter or select a place where they can receive the goods, or choose an available pickup location. Support Ghana-friendly address details, optional digital address/location code and optional map pin. Never expose a customer's delivery address publicly.

## 6. VENTRA Feed

### 6.1 Purpose and content

The Feed is a moderated business publishing and discovery experience, not an unrestricted social network. It helps customers learn about businesses and discover products.

Supported post types:
- New product announcement.
- Product demonstration or update.
- Promotion or campaign.
- Company announcement.
- Event or public notice.
- General business update.

Posts can contain text, photos and video, and may link to one or more catalogue products where appropriate.

### 6.2 Customer feed layout

Each post should show:
- Business logo, name and verified status only where earned.
- Publication time.
- Post text and media.
- Linked product preview where applicable.
- A clear View product, Visit storefront or Learn more action.
- Follow, save, share and like controls where enabled.
- Report action in an accessible menu.

Keep the content readable and media appropriately sized. Avoid engagement bait and excessive controls. Make it obvious when content is sponsored if promoted placements are introduced.

### 6.3 Feed discovery and controls

The Feed may combine posts from followed businesses and relevant discovery content. Provide understandable controls such as Following and Discover, plus topic/category filters when useful. Users should be able to unfollow, hide or report content. Ranking should respect user controls and avoid misleading engagement mechanics. Do not imply that every post is guaranteed to reach every follower.

### 6.4 Business publishing flow

The business Feed area should support:
1. Create post.
2. Choose post type.
3. Write text and attach approved media.
4. Optionally link catalogue products.
5. Preview how the post will appear.
6. Save draft or publish.
7. Schedule publication when scheduling is supported.
8. View published posts and basic performance insights.
9. Edit or remove posts according to permissions and retention rules.

Show who authored or edited a post in the business activity history. A business must only publish from identities it is authorised to represent.

### 6.5 Moderation and media safety

- Validate media type, size and upload integrity.
- Scan uploads for malware where supported.
- Keep unpublished media private.
- Provide reporting and moderation queues.
- Support removal or restriction of fraudulent, prohibited, impersonating or misleading content.
- Keep moderation decisions reviewable and auditable.
- Clearly label sponsored placements if they are ever offered.

## 7. Mobile and desktop behaviour

### Desktop
- Use the established VENTRA application shell.
- Business workspace uses its navigation sidebar and a spacious content area.
- Storefronts and product pages use clear content columns and product grids.
- Feed may use a central content column with limited supporting context; do not fill the page with unnecessary side panels.

### Mobile
- Design a dedicated layout, not a compressed desktop page.
- Use a compact header, clear back navigation and easily reachable cart.
- Storefront header should prioritise business identity and Shop/Follow actions.
- Product images should be prominent, with purchase controls easy to reach.
- Feed should use a readable single-column stream.
- Use bottom navigation in the customer workspace according to the approved navigation plan.
- Use compact forms, large touch targets and clear validation.
- Avoid horizontal scrolling for primary content.

## 8. Accessibility and usability

- Maintain readable contrast and scalable text.
- Give images useful alternative text where appropriate.
- Ensure controls have accessible names and keyboard support.
- Do not rely on colour alone to communicate availability or status.
- Respect reduced-motion preferences.
- Provide loading, empty, offline and error states.
- Use plain language and explain business terms.
- Confirm destructive actions and provide recovery where possible.
- Keep common tasks short; progressively reveal advanced settings.

## 9. Permissions and privacy

- Only authorised members can create or edit products, storefront details and posts.
- Permissions must be checked by the backend on every protected action.
- Public pages expose only information the business intentionally publishes.
- Customer delivery addresses, phone numbers and private order details must not appear in storefronts or feed posts.
- Only the seller and authorised fulfilment participants should receive delivery information necessary to complete an order.
- Business and customer data must remain tenant-isolated.
- Important catalogue, publishing and moderation actions must be auditable.

## 10. Empty, loading and error states

Provide helpful states for:
- A new business with no products.
- A storefront with no public posts.
- Search with no results.
- A product that is draft, archived or unavailable.
- A failed media upload.
- A post awaiting moderation.
- A network interruption during editing or publishing.
- A product that becomes unavailable before checkout.

Where safe, preserve drafts and entered form data after recoverable errors. Clearly distinguish saved, published and unsaved changes.

## 11. Recommended delivery sequence

1. Shared design tokens and reusable interface components.
2. Public storefront shell and business profile editing.
3. Product catalogue list and add/edit product flow.
4. Customer product detail page.
5. Storefront catalogue and product navigation.
6. Feed post composer, preview and publishing.
7. Customer Feed and business-following experience.
8. Reporting, moderation and content controls.
9. Mobile refinement, accessibility and performance testing.
10. Connect cart, checkout, delivery, order status and notifications.
11. Add enterprise bulk catalogue tools and multi-location storefront controls.

## 12. Acceptance criteria

The experience is ready for implementation review when:
- A small business can create a clear storefront without enterprise setup.
- A larger organisation can manage authorised staff, catalogue content and multiple locations.
- A customer can understand who sells a product, what it costs and whether it is available.
- A feed post can link to the correct live product record.
- A customer can navigate from feed to product to storefront and back without losing context.
- Physical-product checkout provides a delivery destination or supported pickup alternative.
- Customer delivery details remain private.
- Core tasks work on both mobile and desktop.
- Loading, empty, error and permission-denied states are designed.
- All protected changes are enforced server-side and auditable.

**Implementation status:** Planned only. These designs and behaviours must be built, tested and reviewed before being described as available to customers.

## 13. International region-aware discovery

VENTRA is intended for international use. Storefront, product and Feed experiences must not assume the customer is in Ghana or that all markets use the same address structure.

- Customers choose a country and, where applicable, a state, province, region or equivalent area during onboarding.
- They may optionally choose a city or locality to make discovery more relevant.
- The selected shopping region prioritises nearby/relevant businesses, products and Feed posts.
- Customers can change the region later from a visible location selector.
- Customers can explore beyond their selected region, but delivery eligibility must be stated clearly on product pages and at checkout.
- Country-specific address fields and labels are required. GhanaPost GPS or similar country-specific location codes must be optional and shown only where relevant.
- The selected shopping region is not the customer's delivery address. Customers may browse one region and choose a different saved delivery address at checkout.
- Do not request precise device location without permission; manual location selection must remain available.

## 14. Initial shipping scope

International shipping is not required for the initial release. The first release should show products and businesses according to the customer's selected region while only offering fulfilment methods and destinations that VENTRA and the seller have actually enabled.

A seller may configure service coverage for a locality, city, multiple regions or a whole country, subject to available operations. A product can remain discoverable outside that coverage, but it must be marked as unavailable for delivery to the selected destination or show a supported alternative such as collection.

Do not promise cross-border delivery or present international shipping prices until carrier integrations, customs and duties, taxes, payment settlement, returns, customer support and legal requirements for the route are ready. Keep the architecture extensible so international shipping can be added later without redesigning customer accounts or product pages.

## 15. Region-aware experience acceptance criteria

- Customer onboarding captures country and relevant administrative area using country-aware fields.
- Customer can change shopping region without creating a new account.
- Explore and Feed prioritise the selected region.
- Broader discovery is possible and does not imply delivery eligibility.
- Storefronts and product pages explain seller coverage and available fulfilment.
- Checkout only offers enabled delivery and collection methods.
- Delivery address remains separate from shopping-region preference.
- No international shipping promise appears until the relevant route is operationally enabled.
