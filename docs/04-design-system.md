# 04. Design System

## 4.1 Brand Identity & Colour Palette
The design preserves Habitat for Humanity's visual identity with accessible contrast ratios (WCAG 2.2 AA):
- **Primary Habitat Blue:** `#005596` (headers, primary buttons, key metrics)
- **Deep Navy:** `#003A68` / `#002847` (hero overlays, section banners, footer)
- **Accent Cyan:** `#00AEEF` (highlights, focus rings, secondary accents)
- **Action Orange:** `#F37021` (Donate CTA and high-priority actions)
- **Neutral Surfaces:** `#FFFFFF` (background), `#F8FAFC` (muted cards), `#0F172A` (primary text)

## 4.2 Typography
- **Display Headings:** `Manrope` (weights 700–800)
- **Body & UI:** `Inter` (weights 400–600)

## 4.3 Motion & Accessibility
- Subtle entrance transitions powered by `motion/react` with `useReducedMotion()` support and CSS `prefers-reduced-motion: reduce` overrides.
- High-visibility `#00AEEF` focus outlines (`3px solid`) on all interactive controls.
