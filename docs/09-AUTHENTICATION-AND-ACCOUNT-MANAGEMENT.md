# VENTRA Authentication and Account Management

**Status:** Product design agreed; implementation not yet started.

This document records the current authentication and account-management decisions for VENTRA. It is a product specification, not a claim that these features are already implemented.

## 1. Account model

- Every person has an individual VENTRA account.
- A personal account can create a business or join one through an invitation.
- One person may belong to multiple businesses.
- A user's internal ID remains stable if their email address changes.
- Business data and permissions must remain isolated between businesses.

## 2. Registration and sign-in

VENTRA will support:
- Open self-registration.
- Invitations to join existing businesses.
- Email and password authentication.
- Google sign-in.
- Required email verification for email-based registration.
- Password reset through a verified email address.

Google sign-in and email/password should be linked safely so that one person does not accidentally create duplicate accounts for the same identity.

## 3. Registration profile

Initial profile fields:
- First name.
- Last name.
- Email address.
- Password when using email/password registration.
- Optional profile picture.

Do not require a phone number during initial registration unless a later feature establishes a clear need.

## 4. Post-registration experience

After registration and required verification, users enter their **Personal Dashboard**. They are not forced to create or join a business immediately.

The Personal Dashboard will provide:
- A list of businesses the user belongs to.
- Pending business invitations.
- Actions to create a business or join one.
- Personal profile and security settings.

The **Business Dashboard** is separate and contains the operational tools for the selected business. Users can switch between businesses without signing out, subject to their membership and permissions.

## 5. Business roles and permissions

Initial preset roles:
- **Owner:** Full business control, including ownership, business settings, billing and staff management.
- **Administrator:** Broad operational and administrative access, within limits set by the owner.
- **Manager:** Access to assigned management functions.
- **Staff:** Access to assigned day-to-day functions.

The owner can customize permissions for individual members. Initial permission areas to consider include:
- View and record sales.
- View and manage expenses.
- View and edit inventory.
- Create and manage orders.
- View and manage customer records.
- View reports.
- Manage employees and invitations.
- Change business settings.

Permissions must be enforced by the server/API, not merely hidden in the interface. Ownership transfer and removal of an owner require a protected, explicit workflow. An administrator must not be able to take ownership without the owner's authorization.

## 6. Business invitations

Proposed invitation flow:
1. An authorized business member enters the invitee's email and selects a role/permissions.
2. VENTRA sends an invitation tied to the intended business and recipient.
3. The recipient signs in or creates a personal account.
4. The recipient reviews and accepts the invitation.
5. Membership is activated with the assigned permissions.

Invitations should expire, be revocable, and be single-use. The recipient's identity/email must be checked before accepting.

## 7. Account security

Planned safeguards:
- Secure password hashing using a modern password-hashing algorithm.
- Email verification.
- Secure password-reset flow with short-lived, single-use tokens.
- Optional two-factor authentication for all users.
- Additional verification for sensitive actions.
- Secure session management and logout.
- Login notifications or alerts for suspicious activity where appropriate.
- Rate limiting and protections against automated login attempts.

Two-factor authentication is optional in the initial product design. The implementation should make it possible to strengthen requirements later, particularly for privileged accounts and sensitive operations.

## 8. Devices and active sessions

Users will have a **Devices & Active Sessions** page where they can:
- Review active sessions.
- See available device/browser details and last-active time.
- Revoke an individual session remotely.
- Sign out of all other sessions.

Session revocation must invalidate the corresponding server-side session or refresh token. Do not rely only on clearing browser storage.

## 9. Email and profile changes

Users can update their personal details and change their primary email address.

For an email change:
1. The user starts the change from account settings.
2. VENTRA verifies control of the new email address.
3. The new address becomes primary only after verification.
4. The stable internal user ID remains unchanged.

Re-authentication or additional verification may be required for sensitive account changes.

## 10. Account deletion and recovery

Users can request account deletion. The proposed recovery period is **30 days** before permanent deletion proceeds.

During the recovery period:
- The account is deactivated or placed in a clearly defined pending-deletion state.
- The user can cancel deletion through a secure recovery process.
- Business ownership and memberships must be resolved before deletion completes.

At the end of the period, personal data should be deleted or anonymized where appropriate, subject to applicable legal, financial, security and record-retention obligations. The exact deletion and retention policy requires legal and operational review before launch.

## 11. Important implementation requirements

- Enforce authentication and authorization on the server for every protected operation.
- Scope business records by business ID and verify membership and permission on every request.
- Use secure, appropriately protected session and token handling.
- Protect invitation, verification, password-reset and email-change tokens; make them time-limited and single-use.
- Record security-sensitive events in an audit log.
- Avoid exposing whether an email address has an account in public authentication responses.
- Provide accessible recovery paths without weakening account security.
- Never store passwords in plaintext.

## 12. Items to decide during technical design

The product direction is agreed, but these implementation details remain open:
- Authentication provider and backend architecture.
- Session lifetime, refresh strategy and inactivity timeout.
- Whether to support passkeys in a later release.
- Exact two-factor methods and recovery codes.
- Invitation expiry period.
- Exact permission matrix for each module.
- Data-retention and account-deletion rules for the markets where VENTRA operates.

---

*This document describes the planned VENTRA product. It will be revised as technical design, user research and legal review progress.*
