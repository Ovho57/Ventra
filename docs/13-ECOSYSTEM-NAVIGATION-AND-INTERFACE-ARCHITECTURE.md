# VENTRA Ecosystem Navigation and Interface Architecture

**Status:** Planned  
**Document:** 13  
**Product principle:** One platform. Complete business control.

This document defines the navigation model and user-interface principles for the VENTRA public website and its four connected workspaces. It is a product and design specification, not a statement that the interfaces or features have already been implemented.

## 1. Design direction

The approved VENTRA dashboard reference image is the primary visual reference for the product interface. New screens should extend that visual language rather than introduce unrelated styles.

### 1.1 Experience goals

- Make common tasks understandable to people who are not technical.
- Keep navigation predictable across the ecosystem.
- Prioritise mobile usability without making desktop workflows feel cramped.
- Show each person only the workspaces, navigation items and actions they are authorised to use.
- Prefer clear labels and familiar patterns over internal technical terminology.
- Keep important information visible without overcrowding the screen.
- Make the interface accessible, responsive and consistent.

### 1.2 Visual system

The interface should use a clean, modern SaaS style based on the approved reference:

- A light workspace with a deep navy navigation area.
- Blue as the main action and navigation accent.
- Green for positive financial or operational status, and orange for attention states.
- Neutral surfaces, restrained borders and clear spacing.
- Consistent typography, icon style, button sizes, cards, tables and form controls.
- Colour must never be the only way a status is communicated; pair it with text or an icon.
- Avoid excessive gradients, animation, decorative clutter and unnecessary pop-ups.

The reference image guides the visual direction. Exact colours, spacing, typography and component tokens will be formalised during implementation.

## 2. Ecosystem entry and workspace switching

VENTRA has one identity system and multiple workspaces. A person may be a customer, belong to one or more businesses, hold a platform appointment, or work in VENTRA HQ.

After sign-in, the system should determine which workspaces the person is authorised to access and present a simple workspace switcher. It must not show a workspace as accessible merely because the user knows its URL.

The switcher may list:
- VENTRA Customer
- Each business workspace the person belongs to
- VENTRA Administration, only for appointed platform personnel
- VENTRA HQ, only for explicitly appointed internal personnel

Every workspace change and every protected operation must be authorised by the server. Hiding a menu item is a usability feature, not a security boundary.

## 3. Public VENTRA website

The public website introduces VENTRA and helps visitors discover businesses or begin using the platform.

### Primary navigation

1. **Home** — explain VENTRA and its main benefits.
2. **Explore businesses** — browse participating companies.
3. **Explore products** — discover products and categories.
4. **Feed** — public business updates and product announcements.
5. **For Businesses** — explain storefronts, selling and management tools.
6. **About** — company and product information.
7. **Help** — public help centre.
8. **Sign in** and **Get started** — account access and registration.

On smaller screens, use a compact header with a clear menu control and a prominent sign-in/get-started action.

### Public footer

- About VENTRA
- Help Centre
- Contact (official support contact details to be added near launch)
- Terms of Service
- Privacy Policy
- Security Information
- Refunds and Returns
- System Status

Do not publish invented contact details. The official company/support email is deliberately deferred until launch preparation.

## 4. VENTRA Customer workspace

The Customer workspace is for discovering businesses and products, placing orders and managing the customer relationship.

### Desktop navigation

1. **Home** — personalised discovery and recently viewed content.
2. **Explore** — browse and search businesses, categories and products.
3. **Feed** — updates from followed and relevant businesses.
4. **Saved** — saved products and businesses.
5. **Orders** — current and previous orders, fulfilment status and receipts.
6. **Account** — profile, delivery addresses, preferences, notifications and security.

Keep the cart accessible from the header and checkout flow, with an item count. The Feed is for business product launches, announcements, promotions and updates; posts may link directly to product pages.

### Customer account areas

- Personal details
- Delivery addresses
- Saved items
- Order history and order details
- Payment history and receipts
- Notification preferences
- Sign-in and security settings
- Help and support

A future VENTRA Wallet may appear in this workspace only after the necessary legal, regulatory and payment-partner arrangements are confirmed. The initial release should use supported payment providers and maintain clear transaction records; VENTRA should not present itself as holding customer funds without the required authorisation.

### Mobile navigation

Use five persistent bottom-navigation destinations:
- Home
- Explore
- Feed
- Saved
- Account

Keep the cart visible as a clearly marked header action with an item count, and make Orders easy to reach from Home and Account. Search should be prominent on Home and Explore.

## 5. VENTRA Business workspace

The Business workspace helps owners and their teams manage day-to-day operations.

### Desktop primary navigation

1. **Overview** — key business activity and next actions.
2. **Storefront** — public business profile, branding and customer-facing information.
3. **Products** — product catalogue, variants, prices and inventory.
4. **Feed** — publish product launches, promotions, photos, videos and company updates.
5. **Orders** — review and fulfil customer orders.
6. **Customers** — customer relationships and order history.
7. **Insights** — sales, product and storefront performance.
8. **More** — finances, suppliers, deliveries, branches, warehouses, team, reports and settings.

Keep advanced tools organised inside More and show only the features each user is authorised to access.

The business switcher should remain easy to find for people who belong to multiple businesses. A branch/location filter should appear only where it is relevant and should clearly show the active scope.

### Dashboard content

The dashboard should follow the approved reference image and prioritise:
- A friendly welcome and active business selector.
- Sales, orders, expenses and profit summary cards, subject to permissions and data availability.
- A readable sales trend chart with a date-range selector.
- Recent orders and their statuses.
- Low-stock or stock-attention notices.
- Recent business activity.
- Quick actions: Create order, Add product, Record expense and Add customer.

Do not show fabricated metrics. New or empty businesses should receive helpful setup prompts and clear empty states instead of misleading zero-heavy charts.

### Mobile navigation

Use five bottom destinations:
- Overview
- Products
- Feed
- Orders
- More

The **More** area contains Storefront, Customers, Insights, finances, suppliers, deliveries, branches, warehouses, team and settings. Keep quick actions easy to reach without covering content.

### Role-aware experience

Navigation and actions must reflect the member's assigned permissions. For example, a staff member who cannot view financial records must not see financial pages or retrieve their data through direct requests. Owners and administrators receive broader tools only within their authorised business scope.

## 6. VENTRA Administration workspace

This workspace is for appointed platform personnel who operate and protect the VENTRA platform. It is not part of ordinary customer or business navigation.

### Desktop navigation

1. **Overview** — platform health and operational summary.
2. **Businesses** — business accounts, onboarding and platform-level status.
3. **Customers** — customer account support and permitted account actions.
4. **Payments** — payment-provider operations, transaction monitoring and reconciliation views.
5. **Subscriptions** — plans, subscription status and billing operations.
6. **Support** — support queue, cases and escalation.
7. **Security Centre** — alerts, incidents, access reviews and security operations.
8. **Audit Logs** — searchable records of privileged and platform actions.
9. **Platform Settings** — controlled configuration and service settings.

### Administration safeguards

- Access is granted through an explicit platform appointment.
- Separate platform, security and support permissions.
- Require stronger authentication for privileged roles.
- Require re-authentication or additional approval for sensitive actions.
- Record privileged access and actions in protected audit logs.
- Restrict access to customer and business information to the minimum needed for an approved task.
- Provide a clear reason and scope for support access; do not create a hidden unrestricted support account.
- Use approval and separation-of-duties controls for high-impact operations.

### Mobile navigation

Administration is primarily an operational workspace. On mobile, provide a compact menu with Overview, Support, Security Centre and More. Sensitive actions should remain usable and secure, not be made easier to trigger accidentally.

## 7. VENTRA HQ — private internal workspace

VENTRA HQ is the restricted internal company workspace for the founder and personnel explicitly appointed to internal roles. It must not appear in public navigation or ordinary business/customer menus.

Its privacy comes from real identity and authorisation controls, not merely from an obscure URL. Every request must be checked by the server, and access must be logged and revocable.

### Founder navigation

1. **Command Centre** — founder overview of company operations, alerts and decisions.
2. **Departments** — Engineering, Security, Finance & Administration, Research & Development, Support and Business Operations.
3. **People & Appointments** — invite, appoint, transfer, suspend and revoke internal personnel.
4. **Projects & Tasks** — internal initiatives, assignments and progress.
5. **Internal Documents** — policies, technical documents and approved company records.
6. **Decisions** — proposals, approvals and decision history.
7. **Internal Support** — staff requests and internal issue handling.
8. **Security & Audit** — internal access reviews, security events and audit records.

### Department access

- Department membership does not automatically grant access to other departments.
- Department heads receive only the authority explicitly delegated to them.
- Founder authority and delegated appointment powers must be recorded.
- Personnel access must be reviewed and removed promptly when no longer needed.
- Sensitive finance, security and personnel records require narrower permissions.
- Internal documents should have access classifications and version history.

### Mobile navigation

Use Command Centre, Tasks, Departments and More as the primary destinations. People management, internal documents, decisions and audit tools belong in More unless the user's role makes one of them a frequent task.

## 8. Shared interface elements

The following elements should behave consistently across workspaces:

- **Workspace switcher:** only authorised destinations.
- **Global search:** searches only records the current user is allowed to access.
- **Notifications:** one notification centre with workspace context and clear read/unread status.
- **Profile menu:** account details, security, preferences, help and sign out.
- **Help Centre:** contextual help and searchable guidance.
- **Breadcrumbs:** show location in deeper sections and provide a simple way back.
- **Filters:** visible active filters and an easy way to clear them.
- **Tables and lists:** search, sorting, pagination and useful mobile layouts.
- **Forms:** plain-language labels, inline validation and clear save/cancel actions.
- **Confirmation:** destructive or high-impact actions require an appropriate confirmation.
- **Activity history:** show who did what and when where the user is authorised to see it.

Search results, notifications, shortcuts and recent items must never bypass permission checks.

## 9. Onboarding and first-use guidance

Each workspace should guide the user through the next useful step without overwhelming them.

### Business onboarding

1. Create the business profile.
2. Choose business type and basic preferences.
3. Set currency, timezone and relevant tax settings.
4. Add the first product or service.
5. Configure stock locations if needed.
6. Invite team members when ready.
7. Create the first order or record the first sale.

Allow users to skip optional steps and return later. Explain why important settings matter in plain language.

### Customer onboarding

1. Complete basic profile details.
2. Add an address when needed.
3. Discover businesses or products.
4. Save items or place an order.

### Internal onboarding

Internal staff should receive role-specific orientation, security guidance and access only to the tools required for their appointment.

## 10. Interaction and accessibility standards

- Use plain, consistent labels; avoid unexplained technical terms.
- Keep primary actions in predictable locations.
- Make touch targets comfortable on phones.
- Support keyboard navigation and visible focus states.
- Provide accessible labels for icon-only controls.
- Maintain readable contrast and scalable text.
- Support screen readers with semantic headings, labels and status announcements.
- Do not rely on colour alone to communicate success, warning or failure.
- Respect reduced-motion preferences.
- Use clear loading, success, empty, offline and error states.
- Preserve entered form data when safe to do so after recoverable errors.
- Explain how to correct validation errors.
- Use confirmation for irreversible or high-impact operations.
- Avoid unnecessary modals; prefer inline guidance or dedicated pages for complex tasks.

## 11. Responsive layout rules

### Desktop

- Business, Administration and HQ use a collapsible left sidebar.
- The main content area uses a consistent page header and content width.
- Dense operational tables may use horizontal scrolling only when a readable responsive alternative is not practical.

### Tablet

- Sidebars may collapse to icons or a drawer.
- Keep important actions and page titles visible.
- Avoid squeezing desktop tables into unreadable columns.

### Mobile

- Use the workspace-specific bottom navigation defined above.
- Put secondary destinations under More.
- Stack metric cards and forms vertically.
- Use cards or responsive rows for records where tables become too wide.
- Keep important actions reachable without covering content.
- Ensure dialogs and menus fit the viewport and can be dismissed accessibly.

## 12. System feedback and error states

Every important workflow should provide clear feedback.

- **Loading:** show progress or a lightweight skeleton where useful.
- **Success:** confirm what happened and what the user can do next.
- **Validation error:** identify the field and explain how to fix it.
- **Permission error:** explain that the user does not have access, without exposing restricted data.
- **Not found:** provide a safe way back.
- **Network/offline:** explain whether the action was saved; never imply a failed action succeeded.
- **Empty state:** explain why the section is empty and offer a relevant next step.
- **Session expiry:** preserve safe work where possible and guide the user through signing in again.

## 13. Recommended implementation sequence

1. Establish shared design tokens and reusable components from the approved dashboard reference.
2. Build responsive public website shell and account entry screens.
3. Build shared authenticated application shell, profile menu, workspace switcher and notifications.
4. Build the Business workspace navigation and dashboard, then its operational sections.
5. Build the Customer workspace and storefront discovery/checkout journeys.
6. Build Administration with role-based access and audit coverage.
7. Build VENTRA HQ after appointment, access-review and audit controls are ready.
8. Conduct usability, accessibility, responsive-layout, permission and security testing before release.

The implementation should be delivered in small, testable phases. A screen is not complete merely because it looks correct; its permissions, loading states, errors, mobile behaviour and data handling must also be tested.

## 14. Deferred launch-preparation items

The following should be completed near launch, not invented during early design:
- Official company and customer-support email addresses.
- Final contact details and support hours.
- Final legal documents reviewed for the actual operating jurisdictions.
- Confirmed payment-provider and subscription arrangements.
- Final language and regional settings.
- Production system-status and support links.

## 15. Decision summary

The VENTRA Ecosystem will use one consistent visual language with separate, role-appropriate navigation for the public website, Customer, Business, Administration and HQ workspaces. Desktop workspaces use a collapsible sidebar; mobile workspaces use focused bottom navigation and a More area. The approved dashboard image remains the primary visual reference. The interface is designed to be friendly, accessible, mobile-first and straightforward for nontechnical users.

**Important:** This is the approved planning direction. Features described here remain planned until implemented, reviewed and tested.

## International region-aware experience

VENTRA is designed for an international audience. The customer experience must not assume that every user lives in Ghana or uses Ghana-specific address formats.

- During customer onboarding, ask the user to choose a country and, where applicable, a state, province, region or equivalent first-level area. City or locality may be selected as an additional preference.
- Use country-aware location labels and address fields. Do not force a region field where a country does not use one.
- Let customers change their shopping location later from the location selector, without changing their account identity or saved delivery addresses.
- Use the selected shopping location to prioritise relevant businesses, products, feed posts, delivery options and collection locations.
- Provide a clear location selector and explain when changing it affects discovery results.
- Keep location preference separate from delivery address. A customer can browse one region while choosing a different saved delivery destination at checkout.
- Offer a broader discovery view so customers can explore businesses outside their selected area. Clearly identify items that cannot be delivered to their current destination.
- Do not use precise device location without permission. Manual country/region selection must always be available.

The initial experience should be region-aware and local-first, while the platform's data model, country configuration and interface remain international-ready.
