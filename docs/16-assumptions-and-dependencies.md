# 16. Assumptions and Dependencies

## 16.1 Organisational Dependencies
- **Content & Statistics Sign-Off:** Habitat for Humanity Zambia will provide verified impact statistics, approved leadership profiles, and signed beneficiary stories/photography prior to production launch.
- **Payment Gateway Onboarding:** HFHZ will supply official merchant accounts and API credentials (e.g., DPO/Flutterwave/bank/mobile money aggregator) for server-side integration.
- **Domain & DNS Access:** HFHZ IT/Communications will coordinate DNS updates for `habitatforhumanityzambia.org`.
- **Stakeholder Availability:** Timely feedback during Discovery, Design Sign-off, and UAT phases.

## 16.2 Technical Assumptions
- Production hosting will provide Node.js runtime (or container hosting), managed PostgreSQL, HTTPS/TLS termination, and object storage.
- Email notifications (donation receipts, volunteer confirmations) will connect to an approved SMTP/transactional email provider (e.g., Microsoft 365, SES, or Postmark).
