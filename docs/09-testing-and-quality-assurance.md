# 09. Testing and Quality Assurance

## 9.1 Verification Matrix
- **TypeScript Strict Compilation:** `npx tsc --noEmit` must pass with zero errors.
- **Static Linting:** `npm run lint` (ESLint) must pass without errors.
- **Static Export Build:** `npm run build` (`output: "export"`) must generate all static HTML pages in `out/` without runtime/build failures.
- **Functional QA:**
  - All navigation links, dropdowns, mobile drawer, and search modal operate cleanly.
  - Project directory search, province/category/status filters, and pagination work accurately.
  - News category filters, search, pagination, and article detail pages render.
  - Donation checkout simulation validates inputs and outputs clearly labelled simulated receipts.
  - Volunteer, Partnership, Contact, and Newsletter forms validate and return fallback confirmations.
  - CMS Demo (`/admin/`) allows switching across all 18 modules, editing statistics, creating/toggling/deleting articles, and previewing media.
- **Accessibility QA (WCAG 2.2 AA):**
  - Skip-to-content link, keyboard tab order, visible focus outlines, semantic headings, form labels, and `prefers-reduced-motion` support.
