# Light‑Mode Carousel “Ambient Widgets” Style Guide v1.0

*(Reference for designers & engineers building the photo‑backdrop, card‑carousel TV dashboard.)*

---

## 1 Design DNA

| Pillar | Manifestation |
|--------|---------------|
| **Cinematic Calm** | Full‑screen daylight backdrop blurred beneath a soft white scrim. |
| **Glanceable Essentials** | Clock & weather HUD fixed top‑left, always visible. |
| **Modular Discovery** | Horizontally scrollable card shelf; add/remove cards without shifting HUD. |
| **Quiet‑Luxury** | Single indigo accent, translucent “glass” cards, refined type pairing. |

---

## 2 Colour System

| Token | Value | Usage |
|-------|-------|-------|
| `backdrop.image` | context‑specific photo (object‑fit: cover) | Fills entire canvas |
| `backdrop.scrim` | `rgba(255,255,255,0.15)` | Overlay atop image for legibility |
| `surface.card` | `rgba(255,255,255,0.80)` + `backdrop‑filter: blur(8px)` | Carousel cards |
| `surface.rail` | `rgba(255,255,255,0.30)` + blur 12 px | 80 px nav rail |
| `accent.primary` | `#104EB2` | Numerals, icons, deltas, focus |
| `text.hud` | `#104EB2` | Clock + temp |
| `text.heading` | `#1E2B4C` | Shelf section titles |
| `text.body` | `#233659` | Card body copy |
| `text.meta` | `#6481B8` | Meta info / subtext |
| `shadow.card` | `0 4 12 0 rgba(18,35,77,.08)` | Hover / focus elevation |

> **Note:** No additional gradients; background photo provides colour richness.

---

## 3 Typography

| Context | Typeface / Weight | Size | Colour |
|---------|------------------|------|--------|
| HUD Clock (HH:MM) | **Inter Tight 700** | 96 px | `text.hud` |
| HUD Temp | Inter Tight 600 | 36 px | `text.hud` |
| Shelf Heading | **Canela Deck Book** | 32 px | `text.heading` |
| Card Title | Inter Tight 600 | 24 px | `text.body` |
| Card Meta | Inter Regular 400 | 18 px | `text.meta` |

*Baseline grid: 8 pt.*

---

## 4 Layout & Grid

| Element | Spec |
|---------|------|
| **Canvas** | 3840 × 2160 (4K); 12‑col grid, 24 px gutters, origin at x = 80 px (after nav rail) |
| **Nav Rail** | Left, 80 px width, full height. |
| **HUD** | Top‑left inside content grid; block height 96 px. |
| **Shelf** | Vertical center: top edge at 560 px (4K). |
| **Card** | 320 × 480 px (4 col × 10 row); 24 px gap horizontally. |
| **Heading Row** | 24 px above shelf; aligns with leftmost card edge. |

---

## 5 Components

### 5.1 Nav Rail
- Frosted white (`surface.rail`), blur 12 px.
- Icons 32 px line (Feather), active inside 48 px white pill + shadow `0 2 4 rgba(0,0,0,.06)`.

### 5.2 HUD
- Clock, date (Inter 400 24 px), weather glyph 48 px + temp.
- Colon blinks 1 Hz @ 60 % opacity.

### 5.3 Carousel Shelf
- Horizontal scrolling (`snap‑paging`); inertial scroll stops at card gutter.
- Section headings float; update when shelf index crosses category boundary.

### 5.4 Card
- Radius 16 px.
- Fill `surface.card`; backdrop blur 8 px.
- Inset edge `inset 0 0 1 px rgba(255,255,255,.6)`.
- Hover/Focus: elevate with `shadow.card`, scale 1 .03, duration 120 ms.

---

## 6 Depth & Motion

| Trigger | Animation | Timing | Curve |
|---------|-----------|--------|-------|
| Clock tick | Colon opacity 60 % ↔ 100 % | 1 Hz | linear |
| Shelf scroll | Parallax: HUD & backdrop stay static; cards translate x | default OS physics |
| Card focus | Scale 1 → 1.03 + shadow | 120 ms | `ease‑out‑cubic` |
| Data refresh | Fade‑in 0 → 100 %, rise +4 px | 140 ms | `cubic‑bezier(.33,.99,.69,1)` |

---

## 7 Iconography & Imagery

| Use | Style | Size | Colour |
|-----|-------|------|--------|
| Weather glyph | Rounded duotone | 48 px | `accent.primary` |
| Rail Icons | 1.5 px stroke | 32 px | Active = accent, Inactive = 30 % accent |
| Card Leading Icon | Filled silhouette | 56 px | accent (if monochrome) or content colour |

Images inside cards auto‑fill 100 % card width, 16 px radius matches card.

---

## 8 Accessibility

- Contrast: All text ≥ 4.5 : 1; HUD elements ≥ 7 : 1.  
- High‑Contrast voice toggle: scrim opacity 0.25, text colours darken by 15 %.  
- Zoom voice toggle: root font size +25 %, clock +25 %.  
- Colour‑blind: Up/down arrows for deltas; hue never sole signal.

---

## 9 Design Tokens _(excerpt)_

```jsonc
{
  "color": {
    "accent": { "primary": "#104EB2" },
    "text": {
      "hud": "#104EB2",
      "heading": "#1E2B4C",
      "body": "#233659",
      "meta": "#6481B8"
    },
    "shadowCard": "rgba(18,35,77,0.08)"
  },
  "surface": {
    "card": "rgba(255,255,255,0.80)",
    "rail": "rgba(255,255,255,0.30)"
  },
  "radius": { "card": 16 },
  "grid": { "columns": 12, "gutter": 24, "railOffset": 80 },
  "card": { "width": 320, "height": 480 },
  "typography": {
    "fontFamily": { "sans": "Inter Tight", "serif": "Canela Deck" },
    "clock": { "size": "96px", "weight": 700 }
  }
}
```

---

## 10 Deliverables

1. **Figma Library** – Colours, text styles, effects, grid template, nav rail & card components.  
2. **Prototype** – Horizontal scrolling shelf with inertia; HUD clock ticking.  
3. **Lottie Assets** – Weather glyph loop, card hover shadow.  
4. **Motion Spec** – PDF/MP4 showing card focus, shelf scroll parallax.  
5. **Token JSON** – Export via Style‑Dictionary.

---

### Ready‑for‑Dev Checklist

- Backdrop + scrim overlay implemented.  
- HUD fixed; remains static during shelf scroll.  
- All cards meet 4.5 : 1 contrast over backdrop.  
- Voice “high contrast” & “zoom” toggles wired.  
- Performance: 60 fps shelf scroll on reference hardware.

*Store this guide at `/design/style‑guide/ambient‑carousel‑light_v1.md`.*