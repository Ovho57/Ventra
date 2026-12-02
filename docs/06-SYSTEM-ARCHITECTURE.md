# VENTRA — System Architecture Direction

**Document ID:** VEN-DOC-006  
**Version:** 0.1  
**Status:** Concept draft  
**Last updated:** 2026-12-02

## 1. Purpose

Record the architectural principles and major system areas to consider before implementation. This document is not a final technology selection.

## 2. High-level areas

A first version is expected to contain:

- **Client application:** responsive web interface for mobile and desktop.
- **Authentication:** sign-in, session management, and account recovery.
- **Application services:** validated business operations and workflow rules.
- **Database:** persistent records for businesses, users, orders, stock, and financial activity.
- **File storage:** optional storage for user-provided documents or images, subject to access controls.
- **Observability:** error reporting and operational logs that avoid exposing sensitive information.

## 3. Multi-business data model

VENTRA may serve multiple businesses from one application. Every business-owned record must be associated with a business workspace.

The server must verify workspace membership and permissions for every protected operation. Hiding a button in the interface is not an access-control mechanism.

## 4. Core entities to investigate

- User
- Business
- BusinessMembership
- Role or Permission
- Customer
- Product or ServiceItem
- Order
- OrderLine
- StockMovement
- Sale
- Expense
- AuditEvent

Relationships, fields, constraints, and deletion behaviour will be specified in the database design before implementation.

## 5. Security principles

- Enforce authorisation on the server.
- Isolate business data at the database and service layers.
- Use secure authentication and session practices.
- Validate all input on trusted server-side boundaries.
- Keep secrets out of source control and client-side code.
- Use least-privilege access for staff and administrators.
- Record important changes without logging passwords, tokens, or unnecessary personal data.
- Plan backups, restoration tests, and incident handling.

## 6. Data integrity

- Use stable identifiers for records.
- Store timestamps consistently and display them in the business's configured timezone.
- Store currency explicitly with monetary values.
- Use appropriate decimal or integer minor-unit representations for money; avoid floating-point arithmetic for financial totals.
- Use transactions for operations that update related records.
- Preserve a traceable history for important stock and financial corrections.

## 7. Technology choices

Frontend framework, backend services, database provider, hosting, authentication provider, and file storage provider are **TBD**.

Selection criteria:
- Security and access-control capabilities.
- Cost at prototype and early-user scale.
- Exportability and portability.
- Reliability and backup options.
- Mobile performance.
- Maintainability and developer experience.

## 8. Architecture decisions still required

- Single application or separate service boundaries.
- Database schema and tenant-isolation strategy.
- Authentication and role model.
- Audit-event design.
- Backup and restore process.
- Data export and account deletion process.
- Hosting region and privacy obligations.
