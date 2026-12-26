---
name: frontend-design-system
description: Unifies UI development around the 4 official design systems (Apple HIG, Google Material Design 3, Microsoft Fluent 2, IBM Carbon), enforces DESIGN.md Design Tokens before coding, and runs an automated render -> screenshot -> visual review -> fix -> re-verify loop across desktop, tablet, and mobile viewports.
---

# Frontend Design System & Visual Verification Skill

Use this skill whenever designing, building, or modifying any frontend page, dashboard, or UI component.

---

## Phase 1: Select the Official Design System (Project Setup)

If the project does not yet have a `DESIGN.md`, evaluate the project's **product positioning**, **target users**, and **tech stack** against the 4 official design systems and select the best fit:

| Official System | Reference | Select When... | Core Technical Characteristics |
| :--- | :--- | :--- | :--- |
| **01 · Apple HIG** | `developer.apple.com/design/human-interface-guidelines` | Consumer-facing apps, Apple ecosystem (iOS/macOS/SwiftUI), creative/editorial tools prioritizing clarity, deference, and calm whitespace. | Dynamic Type, semantic system colors, Display P3, 44×44pt touch targets, layout guides & safe areas, translucency/glass materials. |
| **02 · Google Material Design 3** | `m3.material.io/foundations/layout` | Cross-platform web + mobile apps, modern SaaS, Android/Flutter/Web apps needing strong multi-device adaptive layouts and accessible semantic color roles. | 5 breakpoints (`<600`, `600–839`, `840–1199`, `1200–1599`, `>=1600`), tonal surface roles, 15-style type scale, 7-step shape scale, 48×48dp touch targets. |
| **03 · Microsoft Fluent 2** | `fluent2.microsoft.design/layout` | Collaborative productivity apps, B2B React/TypeScript web workspaces needing crisp information density and clear component interaction states. | 4px spacing ramp (+2/6/10px icon offsets), 12-col grid, 6 breakpoints (`320`–`1920+`), 3-tier tokens (Global → Alias → Component), paired key+ambient shadows. |
| **04 · IBM Carbon** | `carbondesignsystem.com/building-blocks/foundations/2x-grid` | Enterprise dashboards, cloud/DevOps consoles, data-heavy analytics, and information-dense multi-column tables. | 2x Grid (8px mini-unit, 4/8/16 cols), `spacing-01`..`spacing-13`, Productive vs. Expressive typography (IBM Plex), layered contrast themes. |

Create `DESIGN.md` and `tokens.css` (or theme token file) unifying:
1. **Color Roles** (Light & Dark semantic tokens — never raw hex in components)
2. **Typography Scale** (Font families, sizes, line heights, weights, tracking)
3. **Spacing Scale** (4px / 8px rhythm)
4. **Responsive Grid & Breakpoints** (Columns, gutters, margins, navigation adaptation)
5. **Border Radii & Elevation Shadows**
6. **Component Dimensions & Accessibility** (Touch target >= 44px, WCAG 2.2 AA contrast >= 4.5:1, `:focus-visible` rings)

---

## Phase 2: Pre-Development Mandatory Read

**Before creating or modifying ANY page or UI component:**
1. Read `DESIGN.md` and `tokens.css` in the project root.
2. Verify that every color, font size, spacing value, border radius, shadow, and breakpoint in your planned changes maps to an existing token.
3. Ensure the layout adapts cleanly across all 3 canonical viewports:
   - **Desktop**: `1440 × 900`
   - **Tablet**: `768 × 1024`
   - **Mobile**: `390 × 844`

---

## Phase 3: Develop with Token Discipline

- Import `tokens.css` (or the project's token layer) first.
- Use CSS Grid / Flexbox with responsive media queries aligned to the breakpoints in `DESIGN.md`.
- Maintain strict visual hierarchy: one clear primary CTA per view, scannable typographic scale, generous whitespace around distinct sections, and tight proximity within grouped items.
- Adapt navigation patterns by viewport (e.g., Desktop Drawer → Tablet Rail → Mobile Bottom Bar / Compact Header).
- Support `prefers-reduced-motion: reduce` and keyboard `:focus-visible` states.

---

## Phase 4: Render & Capture Responsive Screenshots

After completing implementation, **never stop at static code inspection**. Actually render the live page and capture screenshots + DOM geometry telemetry across Desktop, Tablet, and Mobile viewports:

1. Start the local server (e.g., `python3 -m http.server 4173` or `npm run dev`).
2. Run the automated visual audit script:
   ```bash
   node scripts/visual-audit.mjs http://127.0.0.1:4173 ./audit-screenshots
   ```
   This script uses headless Google Chrome over CDP to:
   - Render the page at **Desktop (`1440×900`)**, **Tablet (`768×1024`)**, and **Mobile (`390×844`)**.
   - Capture full-page PNG screenshots (`desktop.png`, `tablet.png`, `mobile.png`).
   - Run automated DOM checks for:
     - Horizontal overflow (`scrollWidth > clientWidth`)
     - Elements overflowing the viewport right edge
     - Interactive controls smaller than `44px` on touch viewports
     - Broken images, console errors, or uncaught exceptions
     - Text clipping / overlapping sibling cards

---

## Phase 5: Visual Inspection & Proactive Auto-Fix Loop

1. **Inspect every captured screenshot** (`desktop.png`, `tablet.png`, `mobile.png`) visually using an image viewer tool (`view_file`).
2. **Audit against the 5 Visual Quality Pillars**:
   - **Alignment**: Are cards, headers, baselines, icons, and grid columns cleanly aligned?
   - **Whitespace**: Are margins/paddings balanced (no cramped edges, no awkward empty voids)?
   - **Visual Hierarchy**: Is the primary action unmistakable? Do headings, subheadings, body text, and metadata have clear visual separation?
   - **Overflow & Clipping**: Is any text truncated awkwardly, wrapping into ugly orphans, or causing horizontal scrollbars?
   - **Responsive Adaptation**: Does navigation transform cleanly across Desktop, Tablet, and Mobile?
3. **If ANY issue is found**:
   - Document the exact defect (viewport, element, root cause).
   - Fix it directly in CSS/HTML/JS using tokens from `DESIGN.md`.
   - Re-run `scripts/visual-audit.mjs` and visually inspect the new screenshots to confirm the fix.
   - Repeat until all automated checks pass (`0` issues) AND all 3 viewport screenshots pass visual review.
