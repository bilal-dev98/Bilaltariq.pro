# Billo.Pro UI & Theme Style Guide — Minimalist Studio Editorial + Glassmorphism

> **How to use this file:** Give this single file to any AI coding agent and say:
> *"Build the UI of my app using the exact theme, tokens, typography, glassmorphism surfaces, and layout rules defined in this file."*

---

## 1. Visual Aesthetic & Design Philosophy

**Theme Name:** Minimalist Studio Editorial + Frosted Glassmorphism
**Vibe:** Warm gallery-grade off-white canvas paired with translucent frosted glass cards, bold high-contrast `#050505` dark showcase panels, crisp editorial sans-serif headings (`Inter`), warm italic serif emphasis words (`Instrument Serif`), and restrained terracotta (`#D07759`) accents.

### Core Design Rules
1. **Light Studio Canvas, Dark Focal Cards:** Keep ~75% of the page airy off-white (`#F6F6F6` → `#EDEEEC`) with soft ambient radial glows, and anchor key showcases, forms, or feature cards in rich obsidian `#050505` (`--dark-card`) for dramatic contrast.
2. **Editorial Serif-Italic Contrast:** Highlight 1–2 emotional or action words inside major headings using italic `Instrument Serif` in terracotta (`#D07759`) — e.g. `Editing That *Elevates* Your Brand`.
3. **Layered Frosted Glass:** Use translucent white glass (`rgba(255,255,255,0.58–0.78)`) with `backdrop-filter: blur(22px) saturate(160%)`, crisp `1px` bright borders, and subtle top inner-edge specular highlights (`inset 0 1px 0 rgba(255,255,255,0.9)`).
4. **Tactile Print/Studio Motifs:** Separate major sections with `3px dotted rgba(17, 17, 17, 0.22)` horizontal rules, tiny 4-point sparkles, 8-point terracotta starbursts, and monospace/uppercase kickers (`letter-spacing: 0.14em`).
5. **Respect Accessibility:** Include `:focus-visible` outlines in `--terracotta` (`2px solid #D07759`) and `@media (prefers-reduced-motion: reduce)` fallbacks.

---

## 2. Design Tokens (`:root`)

```css
:root {
  /* Core Palette */
  --canvas-off-white: #F6F6F6;
  --studio-backdrop: #EDEEEC;
  --primary-ink: #0A0A0A;
  --muted-ink: #6B7280;
  --terracotta: #D07759;
  --terracotta-dark: #B65D3F;
  --dark-card: #050505;
  --warm-brown: #6E4B3A;

  /* Glassmorphism Surfaces */
  --glass-bg: rgba(255, 255, 255, 0.58);
  --glass-bg-strong: rgba(255, 255, 255, 0.78);
  --glass-border: rgba(255, 255, 255, 0.82);
  --glass-hairline: rgba(10, 10, 10, 0.08);
  --ambient-shadow: 0 24px 48px rgba(0, 0, 0, 0.12);
  --card-shadow: 0 24px 48px rgba(0, 0, 0, 0.22);

  /* Radii & Layout */
  --card-radius: 22px;
  --radius-md: 16px;
  --radius-sm: 12px;
  --container-max: 1200px;
  --header-height: 78px;
}
```

### Color Roles
| Token | Hex / Value | Usage |
|---|---|---|
| `--canvas-off-white` | `#F6F6F6` | Page gradient start/end, text on dark cards |
| `--studio-backdrop` | `#EDEEEC` | Page mid-gradient studio canvas tone |
| `--primary-ink` | `#0A0A0A` | Headings, primary buttons, body copy |
| `--muted-ink` | `#6B7280` | Subtitles, labels, nav links |
| `--terracotta` | `#D07759` | Accent words, kickers, CTA buttons, focus rings, active indicators |
| `--terracotta-dark` | `#B65D3F` | Hover state for terracotta buttons |
| `--dark-card` | `#050505` | High-contrast showcase cards, dark forms, active tabs, badges |
| `--warm-brown` | `#6E4B3A` | Secondary warm gradient accent & ambient orb |

---

## 3. Typography

### Font Loading (Google Fonts)
```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter:wght@400;500;600;700;800;900&display=swap" rel="stylesheet">
```

### Type Scale & Styles
* **Body / UI Sans:** `"Inter", "Helvetica Neue", Arial, sans-serif` (`line-height: 1.6`, `-webkit-font-smoothing: antialiased`)
* **Hero Display:** `clamp(2.8rem, 5.8vw, 4.5rem)`, `font-weight: 800`, `line-height: 1.02`, `letter-spacing: -0.04em`
* **Section Title:** `clamp(1.95rem, 3.8vw, 2.85rem)`, `font-weight: 700`, `line-height: 1.15`, `letter-spacing: -0.03em`
* **Section Kicker:** `0.78rem`, `font-weight: 700`, `text-transform: uppercase`, `letter-spacing: 0.14em`, `color: var(--terracotta)`
* **Editorial Italic Emphasis:**
  ```css
  .serif-italic {
    font-family: "Instrument Serif", Georgia, "Times New Roman", serif;
    font-style: italic;
    font-weight: 400;
    letter-spacing: -0.01em;
  }
  .accent-ink { color: var(--terracotta); }
  ```
* **Oversized Background Kinetic Watermark (optional behind Hero):** `Inter`, `font-weight: 800`, `text-transform: uppercase`, `letter-spacing: -0.04em`, `opacity: 0.045`.

---

## 4. Background & Surface Recipes

### Ambient Studio Backdrop (Fixed Behind Page)
* Gradient body: `linear-gradient(180deg, #F6F6F6 0%, #EDEEEC 55%, #F6F6F6 100%)`
* 3 blurred ambient orbs (`filter: blur(110px)`):
  * Top-right terracotta glow: `radial-gradient(circle, rgba(208, 119, 89, 0.24) 0%, transparent 72%)` (`520px`)
  * Mid-left warm brown glow: `radial-gradient(circle, rgba(110, 75, 58, 0.16) 0%, transparent 72%)` (`480px`)
  * Bottom-right soft white highlight: `radial-gradient(circle, rgba(255, 255, 255, 0.9) 0%, transparent 70%)` (`600px`)
* Subtle dot matrix grain (`32px × 32px`): `radial-gradient(rgba(10, 10, 10, 0.045) 1px, transparent 1px)` masked radially toward the center.

### Frosted Glass Utilities
* **`.glass-card`** (Feature cards, stat cards, contact strips):
  `background: rgba(255, 255, 255, 0.58); backdrop-filter: blur(22px) saturate(160%); border: 1px solid rgba(255, 255, 255, 0.82); border-radius: 22px; box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.9), 0 18px 40px rgba(0, 0, 0, 0.08);`
* **`.glass-panel`** (Large CTA containers, elevated panels):
  `background: rgba(255, 255, 255, 0.78); backdrop-filter: blur(26px) saturate(170%); border: 1px solid rgba(255, 255, 255, 0.92); border-radius: 26px; box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.95), 0 24px 48px rgba(0, 0, 0, 0.12);`
* **`.glass-pill`** (Status badges, tab switchers, filter groups):
  `background: rgba(255, 255, 255, 0.66); backdrop-filter: blur(16px) saturate(150%); border: 1px solid rgba(255, 255, 255, 0.9); border-radius: 999px; box-shadow: 0 8px 24px rgba(0, 0, 0, 0.06);`
* **Sticky Header (`.site-header`):**
  `height: 78px; background: rgba(246, 246, 246, 0.72); backdrop-filter: blur(20px) saturate(160%); border-bottom: 1px solid rgba(10, 10, 10, 0.08);`
* **Dark Contrast Card (`.dark-studio-card` / `.video-card` / `.dark-form`):**
  `background: #050505; color: #F6F6F6; border: 1px solid rgba(255, 255, 255, 0.1); border-radius: 22px; box-shadow: 0 24px 48px rgba(0, 0, 0, 0.22);`

---

## 5. UI Components & Interactions

### Buttons (`.btn`)
* Shared: `border-radius: 14px; font-weight: 600; letter-spacing: -0.02em; transition: transform 0.2s ease, box-shadow 0.2s ease;` — hover lifts `translateY(-2px)`.
* **Primary Dark (`.btn-primary`):** `background: #050505; color: #F6F6F6; box-shadow: 0 14px 30px rgba(5, 5, 5, 0.22);`
* **Frosted Glass (`.btn-glass`):** `background: rgba(255,255,255,0.65); backdrop-filter: blur(16px); border: 1px solid rgba(10,10,10,0.12); color: #0A0A0A;` (hover border turns `#D07759`)
* **Terracotta CTA (`.btn-terracotta`):** `background: #D07759; color: #fff; box-shadow: 0 10px 26px rgba(208, 119, 89, 0.35);` (hover `#B65D3F`)
* **Outline Light (`.btn-outline-light`, on dark cards):** `background: rgba(255,255,255,0.08); border: 1px solid rgba(255,255,255,0.24); color: #fff;`

### Editorial Decorative Motifs (SVGs & Dividers)
* **Dotted Section Divider:** `border-top: 3px dotted rgba(17, 17, 17, 0.22);`
* **Terracotta 8-Point Starburst (slow spin `24s linear infinite`):**
  ```svg
  <svg width="56" height="56" viewBox="0 0 64 64" fill="none">
    <path d="M32 2L36.5 23.5L56 14L40.5 29.5L62 32L40.5 34.5L56 50L36.5 40.5L32 62L27.5 40.5L8 50L23.5 34.5L2 32L23.5 29.5L8 14L27.5 23.5L32 2Z" fill="#D07759"/>
  </svg>
  ```
* **4-Point Sparkle:**
  ```svg
  <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
    <path d="M16 0L19.5 12.5L32 16L19.5 19.5L16 32L12.5 19.5L0 16L12.5 12.5L16 0Z" fill="#0A0A0A"/>
  </svg>
  ```
* **Status Pill Dot:** `8px` circle in `#D07759` with `box-shadow: 0 0 0 4px rgba(208, 119, 89, 0.24)`.

### Layout & Spacing
* **Container:** `width: min(100% - 2rem, 1200px); margin-inline: auto;`
* **Section Vertical Rhythm:** `padding-block: clamp(4rem, 6.5vw, 5.75rem);`
* **Grids:**
  * Hero & CTA split: `grid-template-columns: 1.05fr 0.95fr` (stacks at `<= 1024px`)
  * Feature / Service / Landscape cards: `2-column` grid (`<= 768px` → `1fr`)
  * Testimonial / Dashboard cards: `3-column` grid (`<= 1024px` → `2fr`, `<= 768px` → `1fr`)
  * Short-form / Portrait cards: `4-column` grid (`<= 1024px` → `3fr`, `<= 768px` → `2fr`)
* **Card Hover Motion:** `transform: translateY(-4px)` to `-6px` over `0.25s ease` with terracotta border highlight (`rgba(208, 119, 89, 0.45)`).

---

## 6. Copy-Paste Starter Base CSS (Drop Into Any New App)

```css
:root {
  --canvas-off-white: #F6F6F6;
  --studio-backdrop: #EDEEEC;
  --primary-ink: #0A0A0A;
  --muted-ink: #6B7280;
  --terracotta: #D07759;
  --terracotta-dark: #B65D3F;
  --dark-card: #050505;
  --warm-brown: #6E4B3A;
  --glass-bg: rgba(255, 255, 255, 0.58);
  --glass-bg-strong: rgba(255, 255, 255, 0.78);
  --glass-border: rgba(255, 255, 255, 0.82);
  --glass-hairline: rgba(10, 10, 10, 0.08);
  --ambient-shadow: 0 24px 48px rgba(0, 0, 0, 0.12);
  --card-shadow: 0 24px 48px rgba(0, 0, 0, 0.22);
  --card-radius: 22px;
  --radius-md: 16px;
  --radius-sm: 12px;
  --container-max: 1200px;
  --header-height: 78px;
}

*, *::before, *::after { box-sizing: border-box; }
html { scroll-behavior: smooth; color-scheme: light; }
body {
  margin: 0;
  font-family: "Inter", "Helvetica Neue", Arial, sans-serif;
  background: linear-gradient(180deg, var(--canvas-off-white) 0%, var(--studio-backdrop) 55%, var(--canvas-off-white) 100%);
  color: var(--primary-ink);
  line-height: 1.6;
  -webkit-font-smoothing: antialiased;
}
:focus-visible { outline: 2px solid var(--terracotta); outline-offset: 3px; }
.serif-italic { font-family: "Instrument Serif", Georgia, serif; font-style: italic; font-weight: 400; letter-spacing: -0.01em; }
.accent-ink { color: var(--terracotta); }
.editorial-rule { height: 0; border-top: 3px dotted rgba(17, 17, 17, 0.22); }
.container { width: min(100% - 2rem, var(--container-max)); margin-inline: auto; }

.glass-card {
  background: var(--glass-bg);
  backdrop-filter: blur(22px) saturate(160%);
  -webkit-backdrop-filter: blur(22px) saturate(160%);
  border: 1px solid var(--glass-border);
  border-radius: var(--card-radius);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.9), 0 18px 40px rgba(0, 0, 0, 0.08);
}

.glass-panel {
  background: var(--glass-bg-strong);
  backdrop-filter: blur(26px) saturate(170%);
  -webkit-backdrop-filter: blur(26px) saturate(170%);
  border: 1px solid rgba(255, 255, 255, 0.92);
  border-radius: 26px;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.95), var(--ambient-shadow);
}

.glass-pill {
  background: rgba(255, 255, 255, 0.66);
  backdrop-filter: blur(16px) saturate(150%);
  -webkit-backdrop-filter: blur(16px) saturate(150%);
  border: 1px solid rgba(255, 255, 255, 0.9);
  border-radius: 999px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.06);
}

.dark-card {
  background: var(--dark-card);
  color: var(--canvas-off-white);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: var(--card-radius);
  box-shadow: var(--card-shadow);
}

.btn {
  display: inline-flex; align-items: center; justify-content: center; gap: 0.55rem;
  font-weight: 600; letter-spacing: -0.02em; border-radius: 14px;
  border: 1px solid transparent; cursor: pointer;
  padding: 0.72rem 1.35rem;
  transition: transform 0.2s ease, box-shadow 0.2s ease, background-color 0.2s ease, border-color 0.2s ease;
}
.btn:hover { transform: translateY(-2px); }
.btn-primary { background: var(--dark-card); color: var(--canvas-off-white); box-shadow: 0 14px 30px rgba(5, 5, 5, 0.22); }
.btn-primary:hover { background: #1A1A1A; }
.btn-glass { background: rgba(255, 255, 255, 0.65); backdrop-filter: blur(16px); border-color: rgba(10, 10, 10, 0.12); color: var(--primary-ink); }
.btn-glass:hover { background: rgba(255, 255, 255, 0.9); border-color: var(--terracotta); }
.btn-terracotta { background: var(--terracotta); color: #fff; box-shadow: 0 10px 26px rgba(208, 119, 89, 0.35); }
.btn-terracotta:hover { background: var(--terracotta-dark); }
```
