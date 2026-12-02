# VENTRA — Initial Product Requirements

**Document ID:** VEN-DOC-004  
**Version:** 0.1  
**Status:** Draft  
**Last updated:** 2026-12-02

## 1. Purpose

Define the initial functional and non-functional requirements for a focused VENTRA release. Requirements will be refined after the first customer segment is selected and researched.

## 2. User roles

Proposed roles:

- **Business owner:** manages business settings, team access, and business records.
- **Staff member:** performs permitted operational tasks.
- **Platform administrator:** supports the service and manages platform-level operations under controlled access.

Exact permissions are **TBD** and must follow least-privilege principles.

## 3. Functional requirements

### Account and business setup
- A user can create an account using a supported authentication method.
- A user can create or join a business workspace through an authorised process.
- A business can maintain basic profile and regional settings.
- A user can be assigned a role within a business.

### Orders
- Permitted users can create, view, and update orders.
- Orders have clear statuses and timestamps.
- Order changes are validated and recorded.
- Order totals are calculated from stored line items and pricing rules.

### Inventory
- Permitted users can create and update product or supply records.
- Stock movements are recorded with a reason and timestamp.
- The system can flag quantities below a business-defined threshold.
- The system must define how stock corrections and negative stock are handled.

### Sales and expenses
- Users can record sales and expenses with dates, amounts, and categories.
- Records identify their currency.
- The interface distinguishes recorded revenue, expenses, and calculated summaries.
- The product must not imply that a simple sales-minus-expenses figure is a complete accounting or tax statement.

### Customers
- Users can maintain customer records when needed for their workflow.
- Access to customer details is restricted to authorised users.
- Customers can be linked to relevant orders.

### Reports
- Users can filter basic summaries by date range.
- Reports clearly state the period and data included.
- Totals must be derived from underlying records and tested.

## 4. Non-functional requirements

- **Security:** protect accounts, sessions, and business data.
- **Tenant isolation:** one business must not access another business's records.
- **Usability:** common tasks should be understandable on a mobile screen.
- **Performance:** common views should load within an acceptable target to be defined during testing.
- **Reliability:** failures should be communicated without silently losing saved records.
- **Accessibility:** use readable contrast, labels, and keyboard-friendly controls where applicable.
- **Maintainability:** keep modules understandable and testable.
- **Portability:** provide reasonable export options for customer business data.

## 5. Acceptance criteria

A requirement is not complete merely because a screen exists. It must have:

- A clear user story.
- Validation and error behaviour.
- Permission checks.
- Relevant tests.
- Documentation where the workflow is not obvious.

## 6. Out of scope for the first release

Unless research changes the scope:

- Public business marketplace.
- Supplier discovery network.
- Advanced AI predictions.
- Payroll and statutory tax filing.
- Full double-entry accounting.
- Payment processing and payouts.

## 7. Open decisions

- Initial business segment.
- Supported currencies and regional settings.
- Authentication provider.
- Staff permission matrix.
- Data export format.
- Backup and retention policy.
