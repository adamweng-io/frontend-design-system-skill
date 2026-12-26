# Frontend Design System & Visual Verification Skill

A reusable cross-agent Skill (`Antigravity`, `Claude Code`, `Codex`, `Muse`) and Design Token starter kit built from the **4 official design systems**:

1. **Apple Human Interface Guidelines (HIG)** — `developer.apple.com/design/human-interface-guidelines`
2. **Google Material Design 3 (M3)** — `m3.material.io/foundations/layout` *(Active reference implementation)*
3. **Microsoft Fluent 2** — `fluent2.microsoft.design/layout`
4. **IBM Carbon Design System** — `carbondesignsystem.com/building-blocks/foundations/2x-grid`

---

## What's Included

- **`.agents/skills/frontend-design-system/`** — Drop-in Agent Skill folder (`SKILL.md`, `DESIGN.md`, `tokens.css`, `scripts/visual-audit.mjs`).
- **`SKILL.md`** — Enforces the full workflow: *Select Design System → Read `DESIGN.md` → Develop with Tokens → Render Live Page → Capture Desktop/Tablet/Mobile Screenshots → Visual Review → Fix & Re-Verify*.
- **`DESIGN.md`** — Comparative evaluation matrix of all 4 systems + complete Material Design 3 token specification (color roles, 13-role typography scale, 4px spacing, 5 adaptive breakpoints, 7-step radii, elevation, WCAG 2.2 AA).
- **`tokens.css`** — Production-ready Light & Dark CSS Custom Properties synced with `DESIGN.md`.
- **`scripts/visual-audit.mjs`** — Zero-dependency Node.js + headless Chrome CDP runner that captures `desktop.png` (`1440×900`), `tablet.png` (`768×1024`), `mobile.png` (`390×844`), and `mobile-viewport.png`, plus automated checks for horizontal overflow, viewport clipping, touch target sizes, heading hierarchy, broken images, and console errors.
- **`demo/`** — Live Material Design 3 adaptive workbench app verified across all 3 viewports.

---

## Quick Start in Any VM or Project

### 1. Drop the Skill into any repository
```bash
git clone https://github.com/adamweng-io/frontend-design-system-skill.git
cp -r frontend-design-system-skill/.agents/skills/frontend-design-system /path/to/your-project/.agents/skills/
```

### 2. Or install globally on your machine
```bash
mkdir -p ~/.agents/skills ~/.gemini/antigravity/skills ~/.claude/skills
cp -r frontend-design-system-skill/.agents/skills/frontend-design-system ~/.agents/skills/
cp -r frontend-design-system-skill/.agents/skills/frontend-design-system ~/.gemini/antigravity/skills/
cp -r frontend-design-system-skill/.agents/skills/frontend-design-system ~/.claude/skills/
```

### 3. Run the automated multi-viewport visual audit
```bash
# Serve your app (e.g. demo/)
python3 -m http.server 4173 --bind 127.0.0.1 &
node scripts/visual-audit.mjs http://127.0.0.1:4173/demo/ ./audit-screenshots
```
