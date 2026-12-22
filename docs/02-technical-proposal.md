# 02. Technical Proposal

## 2.1 Understanding of the Assignment
Habitat for Humanity Zambia requires a resilient, trustworthy, accessible, and easy-to-manage digital platform capable of communicating impact across urban and rural Zambia while supporting donor mobilisation, volunteer coordination, corporate partnerships, and transparent reporting.

## 2.2 Project Objectives
1. Deliver a fast, mobile-optimised, WCAG 2.2 AA compliant public website.
2. Centralise programme, project, story, news, and document publishing in an intuitive CMS.
3. Support secure multi-currency donations (ZMW & USD) via approved payment gateways without storing cardholder data on HFHZ servers.
4. Improve organic search visibility for key Zambian housing, WASH, and CSR search terms.
5. Ensure maintainable, vendor-neutral code with full documentation and staff handover.

## 2.3 Proposed Solution & Technical Approach
- **Frontend & SSG/SSR Framework:** Next.js (App Router) with React 19 and strict TypeScript.
- **Styling & Design System:** Tailwind CSS with a tailored HFHZ colour system (`#005596` Blue, `#00AEEF` Cyan, `#F37021` Orange, `#003A68` Navy), Manrope display typography, and Inter body typography.
- **Production Backend & CMS Option:** Headless CMS / PostgreSQL-backed REST API with Role-Based Access Control (RBAC), Multi-Factor Authentication (MFA), and audit logging.
- **Payment Integration Architecture:** Provider-agnostic `PaymentProvider` interface (`src/lib/payments/provider.ts`) supporting tokenised server-side handoff to approved card and Zambian mobile money aggregators.

## 2.4 Design & Implementation Methodology
- **Phase 1 – Discovery & Content Audit:** Stakeholder workshops, M&E statistics verification, media & policy inventory.
- **Phase 2 – UX/UI & Accessibility Design:** Wireframes, component library, contrast & keyboard navigation verification.
- **Phase 3 – Core Platform & CMS Engineering:** Public pages, searchable directories, form adapters, and CMS modules.
- **Phase 4 – Security Hardening & Gateway Integration:** CSP, rate limiting, RBAC, MFA, and sandbox-to-live payment testing.
- **Phase 5 – UAT, Training & Launch:** Staff training, DNS/SSL cutover, monitoring, and post-launch support.

## 2.5 Proposed Project Timeline (Indicative)
| Phase | Duration (Editable) | Key Milestones |
|---|---|---|
| Phase 1: Discovery & Content Audit | Weeks 1–2 | Approved IA, verified stats & assets |
| Phase 2: UX/UI & Prototype Sign-off | Weeks 3–4 | Design system & clickable sign-off |
| Phase 3: Development & CMS Integration | Weeks 5–8 | Public site, CMS, APIs |
| Phase 4: Payment, Security & Accessibility QA | Weeks 9–10 | Pen-test/security review, WCAG audit |
| Phase 5: Training, Handover & Go-Live | Weeks 11–12 | Staff training, production launch |

## 2.6 Deliverables
- Production-ready Next.js web application and source repository.
- Secured CMS & database schema (for production phase).
- Security & Data Protection compliance dossier.
- SEO, Analytics, and Core Web Vitals configuration.
- Staff User Guide, Technical Handover Manual, and Training Sessions.
