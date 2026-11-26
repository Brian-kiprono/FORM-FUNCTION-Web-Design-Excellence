# FORM / FUNCTION — Design System Specification

## 1. Color Allocation (60-30-10)

| Role | Light Theme | Dark Theme | Purpose |
| :--- | :--- | :--- | :--- |
| Canvas (60%) | `#F8F6F1` | `#0E0F11` | Dominant reading background |
| Structural Surface (30%) | `#FFFFFF` / `#EFECE4` | `#16181C` / `#1F2227` | Cards, lab shells, hairline borders |
| Primary Ink | `#141413` | `#F2EFE9` | Headlines & primary body copy |
| Accent (10%) | `#B4431E` | `#E06338` | Primary CTAs, active indicators, focus rings |

## 2. Typography (2+1 Rule)

- **Display**: `Fraunces` (editorial serif, optical sizing)
- **Body & UI**: `Plus Jakarta Sans` (clean geometric-humanist sans, 68ch max prose width)
- **Code & Metrics**: `JetBrains Mono` (`font-variant-numeric: tabular-nums`)

## 3. Accessibility Baseline

- Target: **WCAG 2.2 Level AA**
- Normal text contrast $\ge 4.5:1$; large text and interactive UI contrast $\ge 3.0:1$.
- Visible `:focus-visible` outline and soft ring on every interactive control.
- Minimum `44px` height on mobile touch targets.
- `@media (prefers-reduced-motion: reduce)` honored across CSS, GSAP, and Three.js.
