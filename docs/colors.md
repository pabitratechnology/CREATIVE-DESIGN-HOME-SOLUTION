# Color System — CREATIVE DESIGN & HOME SOLUTION

The site uses a **Midnight Ink + Architectural Slate + Warm Ivory + Champagne Gold** palette with accessible **WCAG AA (≥ 4.5:1)** contrast across dark and light sections.

## Tokens (`src/index.css` & `tailwind.config.js`)

| Token | Hex / Value | Usage |
| :--- | :--- | :--- |
| `--ink` | `#0B1220` | Primary dark surface (Hero, Projects, 3D View, Footer, Header glass base) |
| `--slate` | `#131D33` | Elevated dark cards, Testimonials section, 3D viewer control panel |
| `--slate-line` | `#26324D` | Crisp structural borders & dividers on dark surfaces |
| `--ivory` | `#F6F1E7` | Primary light section surface (Services, About, Process, Why Choose Us) |
| `--white` | `#FFFFFF` | Cards, panels, and form containers on Ivory sections |
| `--gold` | `#E0A93B` | Buttons, icons, thin hairline dividers, focus rings, single heading highlight on dark |
| `--champagne` | `#F3D58B` | Gold gradient midpoint, subtle dark-surface highlights |
| `--bronze` | `#8A6420` | **Mandatory text accent on Ivory/White** (gold text is never used on light surfaces) |
| `--terracotta` | `#C4673D` | Category/editorial tags & warm accent badges |
| `--sage` | `#6F9482` | `"Vastu Verified"` status badges & positive sustainability accents |
| `--gold-gradient` | `linear-gradient(135deg, #C98B1E, #F3D58B 50%, #E0A93B)` | Primary CTAs, active nav pill, CTA bands, scroll progress bar |
| `--text-dark-bg` | `#F7F4EC` | Primary body & heading text on `--ink` and `--slate` |
| `--muted-dark-bg` | `#B7BFD1` | Secondary/muted text on dark surfaces |
| `--text-light-bg` | `#141A2B` | Primary text on `--ivory`, `--white`, and `--gold-gradient` CTA bands |
| `--muted-light-bg` | `#566079` | Secondary/muted text on `--ivory` and `--white` |

## Usage Rules

1. **Section Rhythm:** Alternate **Midnight Ink** (`#0B1220`) and **Ivory** (`#F6F1E7`).
   - Ink: Hero, Projects, 3D View, Footer
   - Ivory (with White cards): Services, About, Process, Why Choose Us
   - Slate: Testimonials
   - Gold Gradient (with `--text-light-bg` text): Final CTA Band
2. **Gold Restraint:** Reserve `--gold` for buttons, icons, thin lines, active pills, focus rings, and **one** highlighted word per heading.
3. **No Gold Text on Light Backgrounds:** On `--ivory` or `--white`, always use `--bronze` (`#8A6420`) for accent text/links/eyebrows.
4. **Focus & Contrast:** Every interactive element uses a visible `2px solid var(--gold)` focus ring. All body and secondary copy meets WCAG AA contrast.
5. **Semantic Badges:** Use `--sage` for `"Vastu Verified"` indicators and `--terracotta` for category/editorial tags.
