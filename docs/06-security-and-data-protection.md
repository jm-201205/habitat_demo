# 06. Security and Data Protection

## 6.1 Implemented Controls (In This Static Demonstration)
- **Strict Input Validation & Sanitisation:** Email, phone, amount, and text sanitisation (`src/lib/validation.ts`) before any form submission.
- **Zero Secrets in Repository:** No API keys, payment credentials, database passwords, or real donor PII are stored in source code or client bundles.
- **Safe Payment Abstraction:** `SimulatedDemoPaymentProvider` never collects real card numbers, CVVs, or mobile money PINs.
- **Consent-First Forms:** Explicit privacy and safeguarding consent checkboxes on newsletter, donation, and volunteer forms.

## 6.2 Controls Requiring Production Infrastructure
The following controls **must** be implemented on the production server/hosting layer prior to go-live:
1. **Authentication & RBAC:** Server-side OIDC/OAuth2 or Argon2id password hashing with mandatory MFA for all CMS users and enforced role checks on every API endpoint.
2. **Session Management:** `HttpOnly`, `Secure`, `SameSite=Lax` cookies with short idle timeouts.
3. **HTTP Security Headers:** Strict `Content-Security-Policy` (CSP), `Strict-Transport-Security` (HSTS), `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, and `Referrer-Policy`.
4. **CSRF, Rate Limiting & Spam Protection:** Server-side CSRF tokens, IP/user rate limiting on form endpoints, and privacy-respecting bot protection (e.g., Turnstile/hCaptcha).
5. **Payment Gateway Webhooks:** Server-side HMAC signature verification for card/mobile money webhooks and idempotent transaction recording.
6. **File Upload Security:** Server-side MIME magic-byte verification, malware scanning, size limits, and EXIF metadata stripping.
7. **Database & Backups:** Encrypted PostgreSQL at rest, automated daily encrypted backups with tested restore drills, and immutable audit logs.
8. **Dependency Monitoring:** Automated `npm audit` / Dependabot alerts in CI/CD.
