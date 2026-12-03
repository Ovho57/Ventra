# VENTRA Security Architecture

**Status:** Planning baseline  
**Project:** VENTRA  
**Purpose:** Define the security requirements and governance principles that must guide VENTRA's design, implementation, testing and operation.

> This document records planned requirements. It does not claim that controls have already been implemented, independently assessed or certified. VENTRA must not be described as unhackable.

## 1. Security principles

VENTRA will use defence in depth: multiple independent controls should reduce the likelihood and impact of compromise. Security must be designed into the product rather than added immediately before launch.

Core principles:

- Least privilege: users, services and administrators receive only the access they need.
- Secure by default: deny access unless identity, membership and permission checks succeed.
- Tenant isolation: one business must never access another business's private data.
- Data minimisation: collect and retain only information needed for defined purposes.
- Accountability: sensitive actions must produce protected audit records.
- Resilience: prepare to detect, contain, recover from and learn from incidents.
- Privacy: internal staff must not casually browse customer records.

## 2. Authentication and account protection

VENTRA's planned first-release authentication methods:

- Email and password, with verified email.
- Google sign-in.
- Passkeys using established WebAuthn/FIDO2 standards.

Passkey requirements:

- Allow users to register more than one passkey.
- Support secure passkey removal and replacement.
- Provide secure recovery for users who lose access to a device.
- Require appropriate reauthentication for sensitive credential changes.
- Do not collect or store the user's device biometric data; biometric verification remains on the authenticator/device.

Additional account protections:

- Secure password hashing using a modern password-hashing algorithm and appropriately configured parameters.
- Short-lived, single-use password-reset and verification tokens.
- Rate limiting and automated protection against credential stuffing and brute-force attempts.
- Optional two-factor authentication for customers, with secure recovery codes.
- Mandatory strong multi-factor authentication for internal administrators.
- New-device and suspicious-login notifications.
- Reauthentication for sensitive actions.
- Session inventory showing available device/browser information and last-active time.
- Ability to revoke individual sessions and sign out other sessions.
- Server-side session or refresh-token revocation.
- Login protections should be risk-based and avoid permanent lockouts caused by false positives.

Email changes require verification of the new address before it becomes primary. Stable internal User IDs must not change when an email address changes.

## 3. Identity, businesses, roles and authorization

Each person has an individual VENTRA account. A person may create a business or join one by invitation, and may belong to multiple businesses.

Business membership and permissions must be checked on the server for every protected operation. Hiding a button in the user interface is not authorization.

Initial roles:

- **Owner:** full business control, including ownership, billing, business settings and staff administration.
- **Administrator:** broad operational administration within owner-defined limits; cannot take ownership without explicit owner authorization.
- **Manager:** assigned management functions.
- **Staff:** assigned day-to-day functions.

Owners may customize individual member permissions. Permission areas include sales, expenses, inventory, orders, customer records, reports, employees/invitations and business settings.

Ownership transfer and owner removal require a protected workflow. Invitations must be tied to a business and intended recipient, expire, be revocable and single-use, and verify the recipient's email before acceptance.

## 4. Tenant and data isolation

- Every business-scoped request must verify the authenticated user, active business membership and required permission.
- Never trust a business ID supplied by the client without checking membership and authorization.
- Prevent insecure direct object reference (IDOR) vulnerabilities by authorizing access to each requested record.
- Use parameterized database queries and safe data-access patterns.
- Use least-privilege database and service accounts.
- Keep databases and private internal services off the public internet.
- Audit sensitive data operations.
- Apply request-size and rate limits.
- Test cross-business access boundaries as a dedicated security test category.

## 5. Network and application security

Planned request path:

1. Internet traffic.
2. DDoS protection and Web Application Firewall (WAF).
3. API gateway for request limits, authentication integration and validation.
4. Application services enforcing business logic and authorization.
5. Private data layer.

The database must not be directly accessible from the public internet.

Application protections must include:

- HTTPS/TLS for all connections.
- Input validation and safe output encoding.
- Content Security Policy and other appropriate browser security headers.
- CSRF protections where cookie-based authentication is used.
- Protection against injection, XSS, CSRF, SSRF and insecure deserialization as relevant to the chosen stack.
- Secure cookie and session settings.
- API authentication, authorization, rate limits and request validation.
- Safe error messages that do not expose secrets or internal implementation details.
- Secure CORS configuration; do not use permissive origins by default.

## 6. Encryption and secrets

- Encrypt data in transit using modern TLS.
- Encrypt databases, backups and sensitive stored files at rest.
- Apply additional field-level or application-level encryption to particularly sensitive data where justified by the threat model.
- Manage keys centrally using an appropriate key-management service or protected secret-management system.
- Keep encryption keys separate from the data they protect.
- Define key rotation, access, backup and recovery procedures.
- Never commit credentials, API keys, private keys, signing secrets or production configuration to GitHub.
- Never expose server secrets in frontend code, client bundles, logs or error messages.
- Use separate credentials and secrets for development, testing and production.

## 7. File and upload security

- Restrict file types and sizes according to business need.
- Validate actual file content, not only the filename or declared MIME type.
- Scan uploads for malware using suitable tooling.
- Store uploads privately and outside executable web roots.
- Use authorization checks and short-lived links for downloads.
- Enforce business-level file isolation.
- Log sensitive upload, download and deletion actions.
- Define retention and deletion rules for uploaded files.

## 8. Monitoring, alerts and security events

VENTRA will combine automatic protective responses with notifications.

Examples:

- Repeated failed logins: rate-limit, slow down or temporarily challenge further attempts.
- Unusual login: require step-up verification.
- Suspicious session: restrict or revoke when risk justifies it.
- Unauthorized request: deny and log.
- Privilege escalation attempt: reject and alert.
- Sensitive account or permission change: require appropriate reauthentication and notify affected users.

Notify affected users with role-appropriate information. Do not include passwords, tokens, private investigation details or sensitive customer records in notifications.

Planned notification channels: in-app and email initially; SMS may be considered later.

Events include new-device login, password/passkey or 2FA changes, suspicious activity, permission changes, emergency support access and incident resolution.

Use four severity levels: informational, warning, high risk and critical. Each level must have documented response targets, escalation and notification rules. New-device logins should always generate a notification; suspicious logins should receive stronger warnings and protective action.

## 9. Audit logging

Record important security and business events, including:

- Sign-in, sign-out and session revocation.
- Credential and account-security changes.
- Permission changes, invitations and staff removal.
- Order edits and inventory changes.
- Financial record edits.
- Ownership changes.
- Emergency support access and privileged administrative actions.

Audit records should capture the actor, timestamp, action and affected record, with before/after values where appropriate and safe. Avoid recording passwords, tokens or unnecessary sensitive data.

Ordinary application users must not be able to alter or delete audit records. Protect logs with restricted access, tamper-resistant storage, retention policies and monitoring.

## 10. Internal administrator and support access

Internal staff accounts must be separate from customer accounts. Shared administrator accounts are prohibited.

Controls:

- Mandatory multi-factor authentication for internal administrators.
- Least-privilege production access.
- Restricted production database access.
- Logging of every privileged action.
- Additional approval for particularly sensitive operations.
- Prompt access revocation when staff leave or change responsibilities.
- No default permission for VENTRA employees to browse customer records.

### Emergency support access

Emergency access is permitted only for a genuine serious incident and must not become a hidden backdoor.

Normal support workflow:

1. Customer contacts support.
2. Support requests a defined scope of temporary access.
3. The business owner approves the request.
4. Access is time-limited and least-privileged.
5. All actions are logged.

Exceptional emergency workflow:

- An authorized security administrator records the incident, reason and scope.
- Access is narrowly limited and time-bound.
- Another authorized person reviews the action.
- The customer is notified when safe and appropriate.
- An independent post-event review is required.

Emergency access must never bypass authentication silently, erase logs or create permanent access.

## 11. Account recovery and deletion

Account recovery must use secure, expiring, single-use verification. Sensitive recovery actions require additional checks, user notification and appropriate session revocation. Support staff must not manually reset passwords outside the approved secure workflow.

Account deletion requests will have a proposed 30-day recovery period. During that period the account is deactivated or marked pending deletion and the user may cancel through a secure recovery process. Business ownership and memberships must be resolved before permanent deletion. Some records may need to be retained where legally or financially required; retention must be limited, documented and disclosed.

## 12. Infrastructure, deployment and secure development

Environments must be separated into development, testing/staging and production. Production data must not be copied into development or testing environments.

Every change should pass an appropriate pipeline:

1. Code submission.
2. Automated tests, static analysis, dependency scanning and secret detection.
3. Review, with additional review for security-sensitive changes.
4. Staging deployment and verification.
5. Approved production deployment.
6. Post-deployment monitoring.

Additional requirements:

- Protected branches and controlled deployment permissions.
- Software dependency inventory (SBOM).
- Vulnerability monitoring and timely patching.
- Restricted access to deployment credentials.
- Infrastructure configuration review.
- Safe rollback procedures.
- Security review for material architecture and permission changes.

## 13. Backups and disaster recovery

Initial planning targets, to be validated against the selected infrastructure and business requirements:

| Measure | Proposed target |
|---|---|
| Backup frequency | At least every 24 hours |
| Recovery Point Objective (RPO) | No more than 24 hours of data loss |
| Recovery Time Objective (RTO) | Restore service within 8 hours |
| Backup encryption | Required |
| Backup access | Restricted and audited |
| Restore testing | Scheduled regularly |

Backups should be stored separately from primary production systems. Restoration must be tested; a backup that has never been restored is not a proven recovery plan.

## 14. Security testing and assurance

Independent security testing is required both before the first public launch and regularly after launch. Retesting is also required after major security-sensitive changes and after remediation of significant findings.

Testing should cover:

- Application penetration testing.
- Authentication, passkeys, account recovery and session handling.
- Authorization and privilege boundaries.
- Cross-business tenant isolation.
- API security.
- File upload and download handling.
- Infrastructure and deployment configuration.
- Logging, alerting and incident-response readiness.

Findings must be prioritized, assigned, remediated and retested. VENTRA should use OWASP ASVS Level 2 as an initial application verification target, with stronger controls for particularly sensitive components. This is a target, not a claim of certification.

A responsible vulnerability disclosure process should provide a safe way to report security issues.

## 15. Incident response

VENTRA's incident process:

1. Detect and assess.
2. Contain the affected account, service or system.
3. Investigate using protected evidence and logs.
4. Recover safely and verify system integrity.
5. Notify affected customers and other parties when required.
6. Review the incident and improve controls.

Containment may include revoking sessions, restricting accounts, disabling affected integrations or isolating services. Preserve evidence and avoid destructive actions that prevent investigation.

## 16. Security governance

VENTRA will use **combined approval**:

- A designated security lead reviews and approves technical security changes.
- The founder approves major security policies, risk acceptance and business-level security decisions.
- Particularly sensitive or high-impact changes require both security-lead review and founder approval, with documented rationale and rollback plans.
- No individual should be able to silently bypass controls or erase the evidence of privileged actions.

As the organization grows, responsibilities should be assigned to named roles with appropriate competence and independence.

## 17. Standards and reference frameworks

Use recognized security guidance as implementation references, including:

- OWASP Application Security Verification Standard (ASVS): https://owasp.org/www-project-application-security-verification-standard/
- OWASP Top 10: https://owasp.org/www-project-top-ten/
- NIST Cybersecurity Framework: https://www.nist.gov/cyberframework
- WebAuthn specifications: https://www.w3.org/TR/webauthn/

## 18. Open implementation decisions

The following remain implementation decisions and must be resolved during technical design:

- Hosting provider, network topology and WAF/DDoS service.
- Application framework, database and key-management provider.
- Exact session lifetimes and risk thresholds.
- Log retention periods and alert response service levels.
- Backup technology, storage region and restore procedures.
- Applicable privacy, data-protection and financial-record obligations in each launch market.
- Independent assessor, assessment scope and cadence.

## 19. Security release gate

VENTRA must not launch publicly until:

- Critical and high-risk security findings are resolved or formally assessed and approved for a documented reason.
- Authentication, recovery, authorization and tenant-isolation tests pass.
- Backups and restoration have been tested.
- Monitoring, alerting and incident-response procedures are operational.
- Production secrets and administrative access are properly controlled.
- An independent security assessment has been completed and material findings addressed.

**Final principle:** VENTRA will not promise perfect security. It will build layered safeguards, test them, monitor them and continuously improve them.
