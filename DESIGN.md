# DESIGN.md — Unified Design System & Token Specification

> **Active System**: **Google Material Design 3 (M3)** (with 4px precision spacing alignment)
> **Scope**: Cross-platform Modern Web Application (Desktop, Tablet, Mobile)
> **Status**: Canonical Source of Truth — **Read before developing or modifying any UI page or component.**

---

## 1. Official Design Systems Evaluation & Selection

We evaluated the 4 official industry design systems against this workspace's positioning (greenfield cross-platform modern web application), target users (broad prosumer & productivity users across desktop, tablet, and mobile browsers), and tech stack (HTML5, CSS Custom Properties, TypeScript/JavaScript, Node.js 22):

| Dimension | 01 · Apple HIG | 02 · Google Material Design 3 | 03 · Microsoft Fluent 2 | 04 · IBM Carbon |
| :--- | :--- | :--- | :--- | :--- |
| **Official Reference** | `developer.apple.com/design/human-interface-guidelines` | `m3.material.io/foundations/layout` | `fluent2.microsoft.design/layout` | `carbondesignsystem.com/building-blocks/foundations/2x-grid` |
| **Core Philosophy** | Clarity, deference, generous whitespace, depth via translucency & materials | Adaptive cross-device layout, semantic tonal color roles, expressive shape & hierarchy | 4px spacing precision, 3-tier token architecture, calm productivity density | 2x Grid (8px mini-unit), high information density, enterprise data rigor |
| **Grid & Breakpoints** | Size classes (Compact / Regular), layout guides & safe areas | 5 adaptive breakpoints: `<600`, `600–839`, `840–1199`, `1200–1599`, `>=1600` px | 12-col grid, 6 breakpoints: `320`, `480`, `640`, `1024`, `1366`, `1920` px | 2x Grid (4/8/16 cols), 5 breakpoints: `320`, `672`, `1056`, `1312`, `1584` px |
| **Spacing Base** | 8pt rhythm, 16pt margins, 44×44pt hit targets | 4dp/8dp grid, 48×48dp touch targets | 4px base ramp (+2/6/10px icon offsets), 44/48px touch targets | 8px mini-unit, `spacing-01` (2px) → `spacing-13` (160px) |
| **Color Architecture** | Dynamic semantic system colors, Display P3 wide gamut | HCT tonal palettes mapped to semantic roles (`primary`, `surface-container-*`, `outline`) | 16-shade brand ramp injected into Global → Alias → Component tokens | 4 layered themes (White, G10, G90, G100) with strict contrast layers |
| **Best Product Fit** | Apple-native consumer & creative apps, editorial brand sites | Cross-platform web + mobile apps, modern SaaS, multi-device consumer/prosumer apps | Collaborative productivity suites, B2B React/Web workspaces | Complex enterprise consoles, analytics, financial & DevOps tables |

### Selected Design System: **Google Material Design 3 (M3)**

**Why Material Design 3 fits best here:**
1. **Cross-Device Adaptivity**: M3's 5 canonical breakpoints (Compact, Medium, Expanded, Large, Extra-large) provide explicit rules for transitioning navigation (Bottom Bar → Navigation Rail → Expanded Drawer) and panes (1-pane → 2-pane → 3-pane) across mobile, tablet, and desktop.
2. **Semantic Color Roles**: Designing by role (`--md-sys-color-primary`, `--md-sys-color-surface-container`, `--md-sys-color-on-surface-variant`) instead of raw hex values guarantees WCAG AA contrast in both Light and Dark themes.
3. **Open Web-Native Tokens**: Every typography role, shape radius, elevation level, and spacing token translates cleanly to standard CSS Custom Properties without proprietary platform dependencies.
4. **Clear Visual Hierarchy**: M3's 15-style type scale (Display, Headline, Title, Body, Label) and tonal surface hierarchy prevent cluttered layouts and ambiguous primary actions.

---

## 2. Design Tokens Specification

All tokens are implemented in [`tokens.css`](./tokens.css). **Never hardcode hex colors, pixel spacings, font sizes, or border radii in component styles—always reference a token.**

### 2.1 Color Roles (Light & Dark Themes)

| Role Token | Light Value | Dark Value | Usage |
| :--- | :--- | :--- | :--- |
| `--md-sys-color-primary` | `#1A56DB` | `#A8C7FA` | Primary actions, active nav indicator, key focus accents |
| `--md-sys-color-on-primary` | `#FFFFFF` | `#062E6F` | Text & icons on primary fill |
| `--md-sys-color-primary-container` | `#DCE7FF` | `#0842A0` | Tonal buttons, active pills, highlighted KPI badges |
| `--md-sys-color-on-primary-container` | `#0B2C6F` | `#D3E3FD` | Text & icons inside primary container |
| `--md-sys-color-secondary` | `#4E5D78` | `#BDC7DC` | Secondary controls, filter chips, supporting accents |
| `--md-sys-color-on-secondary` | `#FFFFFF` | `#243146` | Text & icons on secondary fill |
| `--md-sys-color-secondary-container` | `#E3E9F5` | `#39465D` | Secondary tonal containers, selected nav rail pill |
| `--md-sys-color-on-secondary-container` | `#1D2A40` | `#DFE6F5` | Text & icons inside secondary container |
| `--md-sys-color-tertiary` | `#0E7490` | `#7DD3FC` | Complementary data accent, info highlights |
| `--md-sys-color-error` | `#BA1A1A` | `#FFB4AB` | Destructive actions, validation errors |
| `--md-sys-color-on-error` | `#FFFFFF` | `#690005` | Text on error fill |
| `--md-sys-color-error-container` | `#FFDAD6` | `#93000A` | Error banner backgrounds |
| `--md-sys-color-success` | `#146C2E` | `#6DD58C` | Positive status badges, passing checks |
| `--md-sys-color-success-container` | `#D7F5DF` | `#0F5223` | Success pill/banner surface |
| `--md-sys-color-warning` | `#9A5B00` | `#FFB951` | Warning states, attention indicators |
| `--md-sys-color-warning-container` | `#FFF0D6` | `#5C3800` | Warning pill/banner surface |
| `--md-sys-color-surface` | `#F8F9FC` | `#111318` | Base page background |
| `--md-sys-color-surface-container-lowest` | `#FFFFFF` | `#0C0E13` | Elevated cards, inputs, clean content canvas |
| `--md-sys-color-surface-container-low` | `#F2F4F9` | `#191C22` | Navigation drawer/rail, secondary panels |
| `--md-sys-color-surface-container` | `#ECEFF6` | `#1E222A` | Default grouped containers, table headers |
| `--md-sys-color-surface-container-high` | `#E4E8F1` | `#282C36` | Hover containers, search bars, dialogs |
| `--md-sys-color-on-surface` | `#181C24` | `#E3E7F0` | Primary body & heading text (Contrast >= 12:1) |
| `--md-sys-color-on-surface-variant` | `#4A5365` | `#B8C0D0` | Secondary text, captions, icons (Contrast >= 5.5:1) |
| `--md-sys-color-outline` | `#747E91` | `#8C95A8` | Input borders, outlined buttons |
| `--md-sys-color-outline-variant` | `#D5DBE6` | `#363C4A` | Hairline dividers, card borders |

### 2.2 Typography Scale (M3 15-Style Role Scale)

- **Primary Sans**: `'Inter', 'Roboto', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif`
- **Monospace**: `'JetBrains Mono', 'IBM Plex Mono', ui-monospace, SFMono-Regular, monospace`
- **Body Readability**: Max line length `60–75ch` for prose paragraphs.

| Role Token | Size | Line Height | Weight | Tracking | Usage |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `display-small` | `36px` (`2.25rem`) | `44px` (`1.22`) | `600` | `-0.02em` | Hero display headlines |
| `headline-large` | `32px` (`2rem`) | `40px` (`1.25`) | `600` | `-0.015em` | Page titles on desktop |
| `headline-medium` | `28px` (`1.75rem`) | `36px` (`1.29`) | `600` | `-0.01em` | Section primary titles |
| `headline-small` | `24px` (`1.5rem`) | `32px` (`1.33`) | `600` | `-0.005em` | Sub-section headers, KPI hero numbers |
| `title-large` | `22px` (`1.375rem`) | `28px` (`1.27`) | `500` | `0` | Top app bar title, dialog headers |
| `title-medium` | `16px` (`1rem`) | `24px` (`1.5`) | `600` | `0.005em` | Card titles, nav group headings |
| `title-small` | `14px` (`0.875rem`) | `20px` (`1.43`) | `600` | `0.005em` | Compact card headers, table column headers |
| `body-large` | `16px` (`1rem`) | `24px` (`1.5`) | `400` | `0` | Primary prose copy |
| `body-medium` | `14px` (`0.875rem`) | `20px` (`1.43`) | `400` | `0` | Default UI body text, table cells |
| `body-small` | `12px` (`0.75rem`) | `16px` (`1.33`) | `400` | `0.01em` | Helper text, timestamps, metadata |
| `label-large` | `14px` (`0.875rem`) | `20px` (`1.43`) | `500` | `0.005em` | Buttons, tabs, primary nav items |
| `label-medium` | `12px` (`0.75rem`) | `16px` (`1.33`) | `500` | `0.02em` | Chips, badges, secondary nav labels |
| `label-small` | `11px` (`0.6875rem`) | `16px` (`1.45`) | `500` | `0.04em` | Overlines, micro-labels, uppercase tags |

### 2.3 Spacing Scale (4px Base Unit)

| Token | Value | Usage |
| :--- | :--- | :--- |
| `--space-1` | `4px` | Micro gaps (icon-to-badge, tight inline elements) |
| `--space-2` | `8px` | Element-to-element gap inside compact controls |
| `--space-3` | `12px` | Inline button groups, compact card padding |
| `--space-4` | `16px` | Standard component padding, mobile page margin, grid gutter |
| `--space-5` | `20px` | Medium card internal padding |
| `--space-6` | `24px` | Standard card padding, desktop grid gutter, tablet/desktop page margin |
| `--space-8` | `32px` | Section-to-section vertical separation |
| `--space-10` | `40px` | Major layout block separation |
| `--space-12` | `48px` | Page hero vertical rhythm |

### 2.4 Responsive Breakpoints & Grid System (M3 Adaptive)

| Breakpoint Class | Viewport Width | Columns | Gutter | Page Margin | Navigation Pattern | Pane Layout |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Compact (Mobile)** | `< 600px` | `4` | `16px` | `16px` | Bottom Navigation Bar (height `64px` + safe area) | 1 pane |
| **Medium (Tablet Portrait)** | `600px – 839px` | `8` | `20px` | `24px` | Navigation Rail (`80px` wide) | 1–2 panes |
| **Expanded (Tablet Landscape / Small Desktop)** | `840px – 1199px` | `12` | `24px` | `24px` | Navigation Rail (`80px`) or Drawer (`260px`) | 2 panes |
| **Large (Desktop)** | `1200px – 1599px` | `12` | `24px` | `32px` | Persistent Navigation Drawer (`260px`) | 2 panes |
| **Extra-Large (Wide Desktop)** | `>= 1600px` | `12` (max `1440px` content) | `24px` | `32px` | Persistent Navigation Drawer (`260px`) | 2–3 panes |

### 2.5 Border Radii (M3 7-Step Shape Scale)

| Token | Value | Usage |
| :--- | :--- | :--- |
| `--radius-none` | `0px` | Full-bleed bars, dividers |
| `--radius-xs` | `4px` | Text inputs, tooltips, compact tags |
| `--radius-sm` | `8px` | Filter chips, menu items, code blocks |
| `--radius-md` | `12px` | Cards, alert banners, small containers |
| `--radius-lg` | `16px` | Floating Action Buttons (FAB), prominent panels, nav rail active pill |
| `--radius-xl` | `28px` | Dialogs, bottom sheets, hero feature containers |
| `--radius-full` | `9999px` | Buttons (M3 pill buttons), search bars, avatars, status pills |

### 2.6 Elevation & Shadows

M3 pairs **tonal surface shifts** (`surface-container-lowest` → `high`) with subtle ambient/key shadows:

| Token | Elevation | Shadow Value | Usage |
| :--- | :--- | :--- | :--- |
| `--elevation-0` | `0dp` | `none` | Flat surfaces, outlined cards |
| `--elevation-1` | `1dp` | `0 1px 2px rgba(16, 24, 40, 0.08), 0 1px 3px 1px rgba(16, 24, 40, 0.04)` | Elevated cards, KPI tiles |
| `--elevation-2` | `3dp` | `0 2px 6px 2px rgba(16, 24, 40, 0.08), 0 1px 2px rgba(16, 24, 40, 0.06)` | Top app bar (scrolled), dropdown menus |
| `--elevation-3` | `6dp` | `0 4px 12px 3px rgba(16, 24, 40, 0.10), 0 2px 4px rgba(16, 24, 40, 0.06)` | FAB, sticky action bars, popovers |
| `--elevation-4` | `8dp` | `0 8px 20px 4px rgba(16, 24, 40, 0.12), 0 3px 6px rgba(16, 24, 40, 0.08)` | Modals, dialogs, drawers |

### 2.7 Component Dimensions & Accessibility Standards

- **Touch / Click Targets**: Minimum `44×44px` on Web/iOS (`48×48px` for primary mobile nav & FAB), with `>= 8px` spacing between adjacent targets.
- **Buttons**: Height `40px` (standard) / `48px` (large) / `32px` (compact desktop-only), horizontal padding `20px` (filled/outlined) or `12px` (text), radius `--radius-full`.
- **Top App Bar**: Height `64px` (`--space-4` horizontal padding on mobile, `--space-6` on desktop).
- **Inputs / Search**: Height `44px`, radius `--radius-xs` (form fields) or `--radius-full` (search bar), border `1px solid var(--md-sys-color-outline)`.
- **Focus Ring**: `2px solid var(--md-sys-color-primary)` with `2px` offset (`outline-offset: 2px`) on `:focus-visible`.
- **Contrast**: WCAG 2.2 AA minimum `4.5:1` for normal text, `3:1` for large text and non-text UI boundaries.
- **Motion**: Standard transition `200ms cubic-bezier(0.2, 0, 0, 1)`; respect `@media (prefers-reduced-motion: reduce)`.

---

## 3. Mandatory Quality Gate (Pre-Merge Visual Verification)

Every UI change MUST pass runtime verification across 3 canonical viewports:
- **Desktop**: `1440 × 900`
- **Tablet**: `768 × 1024`
- **Mobile**: `390 × 844`

**Zero-Tolerance Checklist**:
1. Zero horizontal overflow (`scrollWidth <= clientWidth`).
2. Zero overlapping or clipped text/controls.
3. Consistent alignment on the 4px/8px spacing grid.
4. Clear visual hierarchy (one obvious primary CTA per view; distinct heading/body/label contrast).
5. Balanced whitespace (no cramped edges, no awkward giant empty voids).
6. Proper navigation adaptation (Drawer on Desktop, Rail on Tablet, Bottom Bar on Mobile).
