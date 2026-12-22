# 03. System Architecture

## 3.1 Dual-Mode Architecture (Static Demo vs. Production)
This codebase is engineered to run cleanly as a **Static Site Export (`output: "export"`)** for GitHub Pages demonstration while remaining ready for **full-stack production deployment** (Node.js/Docker/Vercel + PostgreSQL + Object Storage) without redesigning the UI or component tree.

```
[Browser / Mobile Client]
         │
         ├── Static Demo Mode (GitHub Pages)
         │     ├── Pre-rendered HTML/CSS/JS (Next.js App Router SSG)
         │     ├── Simulated Payment Abstraction (SimulatedDemoPaymentProvider)
         │     ├── Form Fallback Adapter (submitFormWithFallback)
         │     └── Browser-local CMS Demo State (localStorage for stats)
         │
         └── Production Mode (Recommended Target)
               ├── CDN + WAF + TLS 1.3 + Security Headers (CSP, HSTS)
               ├── Next.js App Server / API Layer
               ├── PostgreSQL Database (Programmes, Projects, Donations, Audit Logs)
               ├── Object Storage (S3-compatible for verified PDFs & photos)
               └── Approved Payment Gateway (Card + Airtel/MTN Mobile Money)
```

## 3.2 Directory Structure
- `src/app/` — App Router pages (`about`, `our-work`, `programmes/[slug]`, `projects`, `impact`, `stories`, `news`, `news/[slug]`, `resources`, `get-involved`, `donate`, `contact`, `admin`, `privacy`, `safeguarding`, `terms`).
- `src/components/` — Modular UI components (`layout`, `navigation`, `homepage`, `ui`).
- `src/data/` — Structured domain datasets (`site.ts`, `programmes.ts`, `projects.ts`, `stories.ts`, `news.ts`, `resources.ts`, `statistics.ts`, `cmsDemoData.ts`).
- `src/lib/` — Utilities (`paths.ts`, `seo.ts`, `validation.ts`, `api.ts`, `payments/provider.ts`).
- `src/types/` — Strict TypeScript interfaces.
- `public/` — Static assets (`images/`, `branding/`, `documents/`, `icons/`).
