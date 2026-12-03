# VENTRA Identity and Access Architecture

**Status:** Architecture planned; not yet implemented  
**Scope:** Unified identity, workspace membership, role-based access, and workspace switching across the VENTRA Ecosystem.

## 1. Purpose

VENTRA uses one identity system across its connected workspaces. A person should not need separate accounts to shop, own a business, work for another business, or serve as an authorized member of VENTRA's internal team.

A single account does not mean universal access. Every workspace and action is authorized independently.

## 2. Identity model

- Every person has one permanent, unique internal user ID.
- Email addresses are verified login and contact identifiers, not the permanent identity key; users may change their email through a secure process.
- Authentication proves who the person is. Authorization determines what that person may access and do.
- A user may hold several roles at once, including customer, business owner, business member, platform administrator, or VENTRA HQ personnel.
- Roles are represented through explicit memberships and grants, not by trusting client-side profile fields.
- Account recovery, session management, and authentication controls follow the authentication and security architecture documents.

## 3. Workspaces

### Customer Workspace
Available to registered customers. Supports profile and address management, product discovery, carts, orders, reviews, and customer payment records. Access to any wallet or stored-value feature is subject to a separately approved compliant financial arrangement.

### Business Workspace
Available only to users who have an active membership in a business. Each membership carries a role and granular permissions scoped to that business and, where applicable, a branch or other organizational unit.

### Administration Workspace
Available only to explicitly appointed platform administrators. Platform-wide privileges are separated by duty; support, finance, security, and general administration do not automatically receive identical access.

### VENTRA HQ
A private internal workspace for the founder and personnel explicitly authorized by the founder or delegated appointing authority. HQ is not listed or exposed to ordinary customers or business users. Access is enforced server-side, requires strong authentication, and is logged. It is private from ordinary users, not an unlogged backdoor.

HQ departments may include Engineering, Security, Finance and Administration, Research and Development, Support, and Business Operations. Department membership grants only the permissions required for that person's assigned responsibilities. Department names alone never grant access.

## 4. Membership and authorization

- Business access is granted through an invitation or an authorized owner/administrator action.
- HQ and platform-administration access require an explicit appointment and a recorded approval.
- Memberships can be pending, active, suspended, revoked, or expired.
- Every authorization decision is checked by trusted backend services on every protected request.
- Apply least privilege and deny by default.
- Scope business data by business ID and, where required, branch ID. Never rely solely on a workspace identifier supplied by the browser or mobile app.
- Use role-based permissions with narrowly scoped grants for exceptional duties.
- Revoking membership or a grant takes effect promptly and invalidates relevant sessions or cached authorization state.
- High-risk actions require recent re-authentication and, where appropriate, a second authorized approver.

## 5. Workspace switching

The interface may offer a workspace switcher showing only workspaces the signed-in user is authorized to access.

When a user switches workspace:
1. The client requests the selected workspace context.
2. The server verifies the user's active membership and required permissions.
3. The server establishes the authorized context for subsequent requests.
4. The UI refreshes navigation and data according to the newly authorized context.

Switching context never elevates privileges. Directly entering a URL, modifying a request, or changing a client-side role must not bypass authorization. Unauthorized workspaces should not expose private names, records, or existence details.

## 6. Suggested permission domains

Permissions should be granular and grouped by responsibility, for example:

- Customer: manage own profile, addresses, carts, orders, and support requests.
- Business: manage products, inventory, orders, customers, reports, branches, and team membership.
- Platform administration: manage platform configuration, business onboarding, customer support cases, subscriptions, and platform-level operations.
- Security: review security alerts, investigate incidents, and manage security controls.
- Finance: view authorized financial operations and reconcile platform records.
- HQ department: access only the projects, documents, and tools assigned to that department.
- Founder: appoint senior personnel, approve reserved company decisions, and oversee platform governance.

A permission matrix must be finalized before implementation. Sensitive financial data, authentication secrets, and private customer content require additional field-level and purpose-based restrictions.

## 7. Internal personnel governance

- The founder selects and appoints authorized VENTRA HQ personnel.
- Department heads may manage only the team and resources delegated to them.
- Appointment, role changes, access reviews, suspension, and removal are recorded.
- Privileged access is reviewed periodically and after role changes.
- Emergency access is time-limited, justified, approved where practical, and audited.
- Personnel accounts must use strong authentication; privileged roles require stronger authentication such as passkeys or multi-factor authentication.
- Staff must use individual accounts. Shared administrator accounts are prohibited.

## 8. Audit and privacy

Record security-relevant events including sign-in and recovery events, workspace switches involving privileged areas, membership changes, permission grants, sensitive data access, administrative actions, and failed authorization attempts.

Audit records should include actor, action, target, scope, timestamp, outcome, and a reason or ticket reference where appropriate. Protect logs from alteration by ordinary administrators. Do not place passwords, authentication tokens, or unnecessary sensitive content in logs.

Private HQ discussions and internal company records are accessible only to authorized personnel with a legitimate work need. Access is logged and governed by retention rules.

## 9. Data and service boundaries

The identity service is the source of truth for users and authentication identities. Membership and authorization services manage workspace access and grants. Business data remains tenant-isolated using the data architecture's business-level boundaries. The frontend may hide unavailable features for usability, but backend authorization is the security boundary.

Recommended core records include:
- users
- authentication identities and credentials
- workspaces and workspace types
- business memberships
- platform appointments
- HQ department memberships
- roles and permissions
- scoped permission grants
- invitations
- sessions and device records
- audit events

Exact tables, constraints, indexes, and service boundaries will be finalized during detailed implementation design.

## 10. Delivery sequence

1. Implement unified user identity and secure authentication.
2. Implement business memberships, invitations, roles, and permissions.
3. Add customer workspace access and workspace switching.
4. Add platform administration with separation of duties.
5. Add VENTRA HQ appointments, departments, and restricted internal resources.
6. Add privileged-access reviews, audit dashboards, and automated security tests.

## 11. Required verification

Before launch, test cross-business isolation, branch scoping, unauthorized workspace switching, direct API access, revoked memberships, expired invitations, privilege escalation attempts, administrator separation of duties, audit integrity, and session revocation.

## 12. Important implementation boundary

This document records the intended architecture. It does not mean the identity system, workspace switcher, administrative controls, or HQ have already been built. Any payment wallet, custody of customer funds, or regulated financial activity requires separate legal, regulatory, and provider review before implementation.
