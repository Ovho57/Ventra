# VENTRA Data Architecture

**Status:** Architecture planned; implementation not started  
**Database:** PostgreSQL  
**Primary identifier strategy:** UUIDv7  
**Multi-tenancy:** Shared database with business-level isolation  
**Last updated:** 2026-12-03

## 1. Purpose

This document defines how VENTRA stores, relates, protects and maintains application data. It is the design baseline for the first database implementation. It is not a claim that these controls or tables have already been implemented.

VENTRA must be simple to use while maintaining reliable business records. The data model therefore prioritises tenant isolation, financial correctness, traceability, recoverability and the ability to grow from a single-location business to a multi-branch operation.

## 2. Core architecture decisions

- Use one PostgreSQL relational database for the initial platform.
- Give every business-owned record a `business_id` tenant boundary.
- Use UUIDv7 primary keys for application records. Do not expose sequential database IDs as public identifiers.
- Use foreign keys, unique constraints, check constraints and transactions to enforce data integrity.
- Use `NUMERIC` for money, exchange rates and fractional quantities; never use floating-point types for financial arithmetic.
- Store event timestamps as `TIMESTAMPTZ` in UTC. Store each business's IANA time-zone name for display and business-calendar calculations.
- Keep uploaded file bytes in private object storage; keep metadata and ownership references in PostgreSQL.
- Use version-controlled database migrations.
- Use PostgreSQL Row-Level Security (RLS) as a defence-in-depth tenant boundary, alongside server-side authorization.
- Use server-side pagination and measured indexes for large data sets.
- Use append-only records for posted accounting entries, stock movements and security/audit events.
- Make critical write endpoints idempotent so retries do not create duplicate orders, payments or stock movements.

## 3. Tenant and identity model

### Users and businesses

A person has one VENTRA user account and can belong to multiple businesses. Membership is the relationship between a user and a business. A user's role and permissions are scoped to each membership; being an owner or manager in one business grants no access to another business.

Every business has:
- A permanent UUIDv7 business ID.
- A unique business username/handle.
- A base currency.
- An IANA time-zone identifier.
- Its own customers, products, orders, branches, warehouses and financial records.

A business username can change through a controlled workflow. The permanent business ID does not change.

### Tenant ownership

All tenant-owned tables must include `business_id`, including tables whose parent record already contains it. Composite foreign keys should be used where practical to ensure that a child record and its referenced parent belong to the same business. The application must never trust a client-supplied `business_id` without checking the authenticated membership and permissions.

### Proposed identity tables

| Table | Purpose | Important fields |
|---|---|---|
| `users` | Individual accounts | `id`, name fields, verified email reference, status, created/updated timestamps |
| `businesses` | Tenant/business profile | `id`, `username`, legal/display name, base currency, time zone, status |
| `business_memberships` | User-to-business relationship | `id`, `business_id`, `user_id`, role, status |
| `membership_permissions` | Optional permission overrides | `membership_id`, permission key, allowed flag |
| `business_invitations` | Invitations to join a business | `id`, `business_id`, invited email, role, token hash, expiry, status |
| `user_sessions` | Active session metadata | `id`, `user_id`, device metadata, created/last-seen/expiry timestamps |
| `passkey_credentials` | WebAuthn credential metadata | `id`, `user_id`, credential identifier, public key, counter and metadata |

Authentication secrets and passkey private material must not be stored in application-readable form. Password hashing and authentication flows are handled by the selected authentication system; VENTRA stores only the necessary account references and credential metadata.

## 4. Business structure and locations

| Table | Purpose | Important fields |
|---|---|---|
| `branches` | Physical or operational business locations | `id`, `business_id`, name, code, address, status |
| `warehouses` | Stock-holding locations | `id`, `business_id`, optional `branch_id`, name, code, status |
| `business_settings` | Extensible business preferences | `business_id`, setting key/value, updated timestamp |

A warehouse belongs to one business and may be attached to a branch or operate as a central warehouse. Branch and warehouse access must be checked in addition to business membership when a business configures location-restricted staff permissions.

## 5. Products and inventory

### Product catalogue

| Table | Purpose | Important fields |
|---|---|---|
| `product_categories` | Business-specific categories | `id`, `business_id`, name, optional parent category |
| `products` | Parent product or standalone product | `id`, `business_id`, category, name, description, tracking settings, status |
| `product_variants` | Sellable variant/SKU | `id`, `business_id`, `product_id`, SKU, barcode, attributes, price, status |
| `units_of_measure` | Standard and custom units | `id`, `business_id`, name, symbol, dimension |
| `unit_conversions` | Valid conversion factors | `id`, `business_id`, from-unit, to-unit, conversion factor |
| `product_media` | Product image/document references | `id`, `business_id`, `product_id`, file reference |

A product can have one or more variants. A standalone product is represented by a product with a default sellable variant, so stock and order lines always reference a sellable variant. SKU uniqueness is enforced within a business. Barcodes should be unique within a business where supplied; support for globally duplicated supplier barcodes must be handled deliberately rather than silently accepted.

### Inventory

| Table | Purpose | Important fields |
|---|---|---|
| `stock_levels` | Current quantity projection per variant/location | `business_id`, `warehouse_id`, `variant_id`, on-hand, reserved, updated timestamp |
| `stock_movements` | Immutable stock movement history | `id`, `business_id`, warehouse, variant, movement type, quantity delta, source reference, actor, timestamp |
| `stock_transfers` | Transfer header between locations | `id`, `business_id`, source warehouse, destination warehouse, status |
| `stock_transfer_items` | Variants and quantities in a transfer | `id`, `business_id`, transfer, variant, quantity |
| `inventory_cost_layers` | Cost layers required for FIFO | `id`, `business_id`, warehouse, variant, remaining quantity, unit cost, received date |
| `inventory_cost_events` | Cost calculation and adjustment history | `id`, `business_id`, variant, costing method, source movement, quantity and cost values |

Stock movements are the historical source of truth. `stock_levels` is a transactional projection used for fast reads and must be reconcilable against movements. A stock change and its corresponding projection update must commit in the same database transaction.

Support FIFO and weighted-average costing as business-level accounting configuration. Costing method changes require a controlled, documented transition and must not rewrite historical posted transactions.

Reservations reduce available-to-sell quantity without pretending that physical stock has left the warehouse. Transfers need explicit states so stock is not counted as available in both locations while in transit.

## 6. Customers and orders

| Table | Purpose | Important fields |
|---|---|---|
| `customers` | Business-specific customer profile | `id`, `business_id`, display name, contact fields, status |
| `customer_addresses` | Optional customer addresses | `id`, `business_id`, `customer_id`, address fields, type |
| `customer_notes` | Restricted internal notes | `id`, `business_id`, `customer_id`, author, content, timestamp |
| `orders` | Order header | `id`, `business_id`, branch, customer, readable order number, status, currency, totals |
| `order_items` | Immutable-at-confirmation item snapshots | `id`, `business_id`, `order_id`, variant reference, product/SKU/name snapshot, quantity, unit price, discounts, tax snapshot, line total |
| `order_status_history` | Order state transitions | `id`, `business_id`, `order_id`, old/new status, actor, timestamp, reason |

Order IDs are UUIDv7. Readable order numbers are generated per business using a concurrency-safe sequence mechanism. The order number is unique within its business and is not the database primary key.

Order lines preserve the product description, SKU, unit price, discount and tax information applicable when the order was confirmed. Later edits to a product must not rewrite historical orders. Draft orders may be edited under controlled rules; confirmed orders use amendment, cancellation or refund workflows.

Customer records belong to a business. The same real-world person may have separate customer records in different businesses unless a future, explicitly consented cross-business identity feature is designed.

## 7. Payments, refunds and accounting

| Table | Purpose | Important fields |
|---|---|---|
| `payment_methods` | Business payment method configuration | `id`, `business_id`, name, type, active |
| `payments` | Payment received or recorded | `id`, `business_id`, `order_id`, amount, currency, method, status, external reference |
| `refunds` | Refund records | `id`, `business_id`, payment, amount, reason, status |
| `accounts` | Chart of accounts | `id`, `business_id`, account code, name, account type |
| `journal_entries` | Accounting journal header | `id`, `business_id`, reference, source type/id, status, effective date, posted timestamp |
| `journal_lines` | Debit/credit lines | `id`, `business_id`, `journal_entry_id`, account, debit, credit, currency and optional dimensions |
| `exchange_rates` | Rate used for a currency conversion | `id`, `business_id`, base currency, quote currency, rate, effective timestamp, source |
| `financial_periods` | Optional closed accounting periods | `id`, `business_id`, start/end date, status, closed by |

Payments are separate from orders. An order can have multiple partial payments, and a payment can be refunded through explicit refund records. Do not store raw payment-card numbers or security codes. If online card payments are later supported, use a compliant payment provider's hosted/tokenised flow and store only provider references and safe metadata.

Every posted journal entry must balance: total debits equal total credits in the entry's accounting currency. Enforce this at posting time through a controlled database transaction or posting service; a normal row-level CHECK constraint alone cannot validate totals across multiple lines.

Posted journal entries and lines are immutable to ordinary application operations. Correct errors using linked reversing and replacement entries. Draft entries can be edited before posting. Period closing and reopening require restricted permissions and an audit record.

Use PostgreSQL `NUMERIC` with documented precision and scale for monetary values and exchange rates. Store ISO 4217 currency codes. Preserve original transaction currency and amount alongside the business base-currency equivalent and the exact rate used.

## 8. Tax configuration

| Table | Purpose | Important fields |
|---|---|---|
| `tax_profiles` | Business tax configuration | `id`, `business_id`, jurisdiction, effective dates |
| `tax_rates` | Named tax rates | `id`, `business_id`, name, rate, tax type, effective dates |
| `tax_rule_assignments` | Assign tax rules to products or transactions | `id`, `business_id`, tax rate, target type/id |
| `transaction_tax_lines` | Tax snapshot for a transaction line | `id`, `business_id`, source type/id, taxable amount, rate snapshot, tax amount |

Support tax-inclusive and tax-exclusive pricing, exemptions and multiple tax components. Applied tax details must be snapshotted on order/financial records so a later tax-rate change does not alter historical transactions. Country-specific rules must be reviewed for each launch market; the schema is configurable and does not itself guarantee legal tax compliance.

## 9. Files and documents

| Table | Purpose | Important fields |
|---|---|---|
| `files` | Private object metadata | `id`, `business_id`, storage key, original filename, detected MIME type, size, checksum, uploaded by |
| `file_links` | Link files to supported records | `id`, `business_id`, `file_id`, entity type/id, purpose |

Object storage must be private by default. Validate file type, actual format and size; scan uploads where supported; use generated storage keys rather than trusting user filenames; and issue short-lived download URLs only after server-side authorization. Never expose permanent public object URLs for private business documents.

## 10. Audit, notifications and system operations

| Table | Purpose | Important fields |
|---|---|---|
| `audit_events` | Business and account audit trail | `id`, optional `business_id`, actor, action, entity type/id, timestamp, request ID, safe change summary |
| `security_events` | Security-related events | `id`, user/business reference where relevant, event type, severity, timestamp, safe metadata |
| `notifications` | In-app notification records | `id`, `user_id`, type, payload reference, read timestamp |
| `idempotency_keys` | Deduplicate retried writes | `id`, scope, key, request hash, response reference, expiry |
| `outbox_events` | Reliable asynchronous event delivery | `id`, `business_id`, event type, payload, created/delivered timestamps |

Audit events must not contain passwords, authentication tokens, full payment credentials or unnecessary customer personal information. Restrict access to audit and security records. Protect audit history from ordinary modification and deletion. Retention periods must be set according to operational needs and applicable law.

Use an outbox pattern for important asynchronous side effects, such as sending order notifications after the database transaction commits. This avoids sending a notification for a transaction that later rolls back.

## 11. Key relationships

- `users` many-to-many `businesses` through `business_memberships`.
- `businesses` one-to-many `branches`, `warehouses`, `products`, `customers`, `orders`, and financial records.
- `branches` one-to-many `warehouses`; a warehouse may have no branch when it is a central location.
- `products` one-to-many `product_variants`.
- `warehouses` and `product_variants` connect through `stock_levels` and `stock_movements`.
- `customers` one-to-many `orders`.
- `orders` one-to-many `order_items` and `payments`.
- `payments` one-to-many `refunds`.
- `journal_entries` one-to-many `journal_lines`.
- `files` connect to supported business records through `file_links`.

Where a child table references a parent, enforce tenant consistency with composite keys or equivalent database constraints. Do not rely solely on application code for cross-tenant referential integrity.

## 12. Data types and constraints

- Primary keys: UUID.
- Currency codes: fixed-length character field validated against supported ISO 4217 codes.
- Monetary amounts: `NUMERIC`, never `REAL` or `DOUBLE PRECISION`.
- Quantities: `NUMERIC` to support weight, volume and fractional units.
- Exchange rates and conversion factors: `NUMERIC` with sufficient documented precision.
- Timestamps: `TIMESTAMPTZ`.
- Dates for business-effective dates: `DATE`.
- Status values: constrained values or reference tables with explicit transition rules.
- Optional flexible attributes: `JSONB` with validation and size limits; do not put core relationships or security rules only in JSON.
- Text fields: length limits and validation appropriate to their purpose.

Add unique constraints for business usernames, membership pairs, business-scoped SKUs, business-scoped order numbers and other natural keys. Add check constraints for non-negative quantities where appropriate, valid amount signs, and debit/credit line shape. Define carefully where negative values are valid, such as signed stock movement deltas or reversals.

## 13. Indexing and query strategy

Create indexes based on actual access patterns and validate them with query plans. Expected initial indexes include:
- Every foreign-key column used in joins.
- Tenant-scoped lookup keys such as `(business_id, created_at)`.
- `(business_id, status, created_at)` for common order and workflow lists.
- `(business_id, sku)` and `(business_id, barcode)` where applicable.
- `(business_id, warehouse_id, variant_id)` for stock levels.
- `(business_id, customer_id, created_at)` for customer order history.
- `(business_id, effective_date)` for financial reporting.
- Unique indexes for business usernames, membership pairs and order numbers.

Use cursor-based pagination for large or frequently changing lists. Avoid unbounded queries. Start with PostgreSQL full-text or indexed search for the initial product/customer search needs; evaluate a dedicated search service only when measured scale or relevance requirements justify it. Add caching only for suitable read-heavy data after correctness and invalidation rules are clear.

## 14. Security and row-level isolation

Enable and force RLS on tenant-owned tables where supported by the chosen connection and transaction model. Set tenant context safely for each transaction using server-controlled values derived from the authenticated session. Never accept tenant context directly from an untrusted browser request.

Use a restricted application database role. Do not run the normal application as a superuser, table owner with RLS bypass, or role with `BYPASSRLS`. Use separate migration and runtime credentials. Ensure pooled connections cannot leak one request's tenant context into another request; use transaction-scoped settings and reset/rollback correctly.

RLS complements, but does not replace, server-side permission checks. Test direct-object access, cross-business ID substitution, branch restrictions and background jobs. Security tests must prove that a member of Business A cannot read or alter Business B's data.

## 15. Transactions and consistency rules

Use database transactions for multi-record operations, including:
- Confirming an order and reserving or deducting stock.
- Recording a payment and posting its accounting entries.
- Processing a refund and its reversing entries.
- Completing a warehouse transfer.
- Posting a journal entry and marking its source transaction as posted.

Use consistent lock ordering and retry handling for concurrency conflicts. Idempotency keys must be scoped to the authenticated user/business and operation. A repeated request with the same key and same request body should return the original result; reuse with a different request body should be rejected.

Use an outbox for external side effects. Do not hold database transactions open while waiting for slow external services.

## 16. Deletion, retention and privacy

Use archive or soft-delete states for ordinary operational records where restoration and historical context are useful. Financial postings, stock movements and audit events must not be silently deleted. Corrections use explicit reversals or adjustments.

Define data retention schedules before launch. Account deletion and business closure must account for ownership transfer, member access, active subscriptions, financial/legal retention obligations, file deletion and backup expiry. Do not promise immediate physical erasure from immutable backups; document the backup expiry process and legal exceptions.

Collect only customer and employee information needed for the business purpose. Restrict sensitive notes and contact information by role. Provide appropriate access, correction and deletion workflows after reviewing the legal requirements of each launch market.

## 17. Backup, recovery and operations

- Encrypt backups and store them separately from production credentials and infrastructure.
- Automate backups and monitor completion and failure.
- Test restoration on a schedule, including point-in-time recovery if supported by the hosting plan.
- Document recovery procedures and assign operational responsibility.
- Proposed initial recovery objectives for validation: RPO 24 hours and RTO 8 hours. These are planning targets, not guarantees, and must be matched to the selected provider and backup configuration.
- Separate development, test/staging and production environments.
- Never use real customer data in development unless it is appropriately minimised and protected.
- Keep secrets out of source control and logs.

## 18. Migration and testing strategy

Every schema change must be a reviewed, version-controlled migration. Prefer backward-compatible expand-and-contract changes for production updates. Test migrations against representative data and provide a rollback or forward-recovery plan.

Required automated test categories:
- Schema constraints and referential integrity.
- Tenant isolation and RLS behaviour.
- Role and permission enforcement.
- Concurrent order and stock updates.
- Duplicate request/idempotency behaviour.
- Double-entry balancing and posting rules.
- Currency precision and rounding.
- Inventory costing and reconciliation.
- Migration upgrade paths and recovery.
- Backup restoration.
- File authorization and business separation.

## 19. Implementation sequence

1. Identity, businesses, memberships and tenant security.
2. Branches, warehouses, product catalogue and units.
3. Customers, orders and order snapshots.
4. Stock movements, reservations and transfers.
5. Chart of accounts, payments, journal entries and refunds.
6. Tax configuration and transaction tax snapshots.
7. Files, audit events, notifications and outbox processing.
8. Reporting projections, performance tuning and operational hardening.

Build and test each layer before adding the next. Do not launch with accounting, tax, inventory or tenant-isolation controls only partially implemented.

## 20. Decisions reserved for implementation validation

The architecture is planned, but several details depend on selected infrastructure and market requirements:
- Exact PostgreSQL version and hosting provider.
- Object-storage provider and malware-scanning service.
- Supported currency and country list.
- Legal retention and tax requirements for each launch country.
- Exact numeric precision/scale after validating currencies and inventory units.
- Backup provider capabilities and final RPO/RTO.
- RLS implementation details under the production connection pool.
- Whether/when a dedicated search engine is justified.

These are implementation validations, not reasons to weaken the architecture principles above.
