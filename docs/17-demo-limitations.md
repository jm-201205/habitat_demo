# 17. Demonstration Limitations

To maintain complete transparency, the following items are **simulated or scoped for static demonstration** in this GitHub Pages build and require backend infrastructure for production:

1. **Simulated Payment Checkout (`/donate/`):** Uses `SimulatedDemoPaymentProvider`. No real card details are collected and no real funds are processed.
2. **CMS Persistence & Authentication (`/admin/`):** The 18-module CMS dashboard is a frontend demonstration. Impact statistic edits persist only in browser `localStorage`; article drafts and audit logs reset on page reload; no real authentication or server-side RBAC is active.
3. **Form Submissions (`/get-involved/`, `/contact/`, Newsletter):** Submissions use `submitFormWithFallback()` to validate inputs locally and display a demo reference ID unless `NEXT_PUBLIC_API_BASE_URL` is configured.
4. **Sample Records:** Project directory entries (`[Demo Sample]`), illustrative impact stories (`[Demo Story]`), and news articles (`[Demo]`) are demonstration placeholders awaiting HFHZ's verified content.
5. **Published Statistics:** Initial figures are drawn from publicly available Habitat for Humanity profiles and are marked for HFHZ M&E verification.
