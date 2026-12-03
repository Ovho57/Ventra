# VENTRA Payment Experience and Provider Architecture

**Status:** Product and architecture specification  
**Release:** VENTRA v1 foundation  
**Scope:** Payment interface, simulated payment flow, and future provider integrations

## 1. Purpose

VENTRA will build its payment experience before enabling live payment processing. The first release can demonstrate the complete checkout journey using clearly labelled test-mode payments. Real payment integrations will be enabled only after the platform, merchant eligibility, provider approvals, and required legal and operational checks are ready.

The payment architecture must support multiple providers and markets without tying the platform to one payment company.

## 2. Planned providers

The initial integration priorities are:

1. **Paystack** — first integration candidate for Ghana and other markets where the merchant and service are eligible.
2. **PayPal** — international payment option where supported for the relevant merchant, customer, and transaction.
3. **Card payments** — Visa, Mastercard, and other supported card networks through an approved processor. Card payments may already be provided by Paystack or another selected provider; VENTRA must avoid duplicate methods where they represent the same processing route.

Provider availability is country-, merchant-, currency-, and product-dependent. These are planned integrations, not claims of current VENTRA payment support.

## 3. Customer payment interface

The checkout payment step will:

- Display the final payable amount and currency.
- List only payment methods enabled for the merchant's market and transaction.
- Explain the selected method in plain language.
- Show a clear secure-payment indicator without making absolute security claims.
- Provide a review step before the customer confirms.
- Show pending, successful, failed, cancelled, and action-required states.
- Offer a safe retry path without creating duplicate charges.
- Provide a confirmation screen and order reference after verified payment completion.

Payment methods unavailable for a transaction must not be displayed as selectable options. If no supported method is available, checkout must explain that payment cannot currently be completed.

## 4. Payment lifecycle

1. The backend validates the cart, seller order groups, prices, stock, destination, fees, taxes, and currency.
2. The backend creates a pending order/payment attempt with an idempotency key.
3. The backend requests a payment session from the selected provider.
4. The customer completes payment on the provider's approved flow.
5. VENTRA receives a provider webhook and verifies its authenticity.
6. The backend verifies the transaction with the provider where appropriate.
7. A transaction-safe update records the payment result and advances the order state.
8. The customer sees the confirmed result and can view the order.

The browser redirect alone is not proof of payment. Only verified server-side provider confirmation can mark an order as paid.

## 5. Provider-independent design

Use a common internal payment contract with provider-specific adapters. The core application should not depend on provider-specific response formats.

The internal model should distinguish:

- Payment provider and provider account.
- Payment attempt and idempotency key.
- Order and seller order group.
- Amount and currency.
- Provider transaction reference.
- Payment status and timestamps.
- Refund records and refund status.
- Verified webhook event identifiers.
- Reconciliation and audit information.

Provider credentials must remain server-side in managed secrets. Never expose secret keys in browser code, mobile apps, logs, or public repositories.

## 6. Security and reliability requirements

- Do not store raw card numbers, CVV/CVC values, or other sensitive card authentication data.
- Use provider-hosted or provider-approved payment components.
- Verify webhook signatures and reject invalid events.
- Make webhook processing idempotent and safe against replay.
- Validate amounts, currency, order ownership, and transaction references on the server.
- Prevent duplicate payment attempts and duplicate order fulfilment.
- Keep immutable or append-only payment event history, with controlled corrections.
- Apply least-privilege access to payment operations.
- Log security-relevant events without recording secrets or full payment credentials.
- Support refunds, partial refunds where available, failed payments, cancellations, and reconciliation.
- Never treat a client-side success message as authoritative.

## 7. Test mode for the first version

VENTRA v1 will include a simulated payment provider for development and demonstrations.

Test mode must:
- Be visibly labelled as a simulation.
- Use fictional test outcomes and references.
- Never contact a live payment provider or move real money.
- Never collect real card details or credentials.
- Exercise success, failure, cancellation, pending, and retry states.
- Be impossible to mistake for a live payment in customer-facing production.

Live payment processing must remain disabled until a deployment explicitly enables an approved provider configuration.

## 8. Currency and market rules

- Use exact decimal numeric values for money; never binary floating-point for financial calculations.
- Store the currency code with every amount.
- Calculate and display seller-specific totals, delivery fees, and taxes transparently.
- Preserve price, tax, currency, and exchange-rate snapshots on confirmed orders.
- Do not imply that every currency or payment method is supported in every country.
- Apply provider-specific country, settlement, and merchant eligibility rules.

## 9. Multi-seller checkout

A customer may have items from multiple businesses in one cart. VENTRA may provide one checkout journey, but it must create separate seller order groups. Each seller group has its own fulfilment, delivery charge, tax calculation, status, and seller responsibility.

Payment allocation, split settlement, platform fees, and seller payouts require provider capability and legal/commercial review before live use. VENTRA must not hold or pool customer funds as an unlicensed wallet or payment institution.

## 10. Rollout

**Stage A — Interface:** Build payment selection, order review, result screens, and transaction history.

**Stage B — Simulation:** Add a mock provider and test all payment states.

**Stage C — Provider integration:** Integrate Paystack first, then evaluate PayPal and additional card routes based on eligibility and market coverage.

**Stage D — Controlled launch:** Complete provider approval, legal and operational review, security testing, reconciliation procedures, support processes, and staged production rollout.

**Stage E — Expansion:** Add more providers and markets only when local availability and compliance requirements are verified.

## 11. Explicit exclusions

The first version does not include a VENTRA stored-value wallet, custody of customer funds, cryptocurrency payments, automatic cross-border settlement, or a promise of worldwide payment availability. These require separate product, provider, legal, and regulatory assessment.
