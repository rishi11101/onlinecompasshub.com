# Online Compass — Design System

A calm, premium, mobile-first design system for a single-purpose web tool.
Reference mood: warm paper canvas, one confident brand color, an instrument-grade
compass as the hero. No gradients-as-decoration, no neon accents, no clutter.

---

## 1. Principles

1. **The tool is the hero.** The compass is the largest, most finished object on the page. Everything else supports it.
2. **Calm over loud.** Warm neutrals do the heavy lifting; color is used sparingly and with intent.
3. **Mobile-first.** Design for a 390px phone first, then let layout relax on wider screens via flex-wrap + `clamp()`. No behaviour depends on a media query.
4. **Honest & private.** Say plainly that nothing is uploaded. The compass uses device orientation, never location.
5. **Instrument, not illustration.** Ticks, brass ring, needle read like a real device — precise, not cartoonish.

---

## 2. Color

Warm, low-saturation palette. Whites/blacks are tinted warm (never pure #FFF / #000).

### Neutrals (surfaces & text)
| Token | Hex | Use |
|---|---|---|
| `bg` | `#F1EADD` | Page canvas |
| `surface` | `#FBF7EF` | Cards, buttons-secondary, chips |
| `surface-raised` | `#FFFDF8` | Dial face highlight |
| `ink` | `#26251F` | Primary text, headlines |
| `ink-2` | `#57534A` | Body copy |
| `ink-3` | `#6E6A60` | Nav, secondary labels |
| `ink-4` | `#8A8478` | Overline / meta labels |
| `ink-5` | `#A29C8E` | Faintest labels, fine print |
| `hairline` | `rgba(38,37,31,.08–.14)` | Borders, dividers |

### Accents — use only two
| Token | Hex | Use |
|---|---|---|
| `accent` (brand green) | `#1E7A54` | CTAs, links, logo mark, eyebrow, live-status dot, N cardinal in readout |
| `accent-hover` | `color-mix(accent 86%, #000)` | Hover/pressed |
| `brass` (instrument) | `#A97F3D` | Compass ring, major ticks, north-pointer, logo ring |

**North needle** defaults to `brass`; alternates are `green #1E7A54` or the traditional `red #B23A2E` (tweakable).

**Status colors:** live `= accent`, waiting/preview `#C9A227`, blocked `#B23A2E`.

> Rule of thumb: brand green owns the *UI chrome*, brass owns the *instrument*. Don't mix them into a rainbow.

---

## 3. Typography

Two families, both Google Fonts, both non-cliché.

- **Display / numerals — Schibsted Grotesk** (700–800). Headlines, the compass wordmark, cardinal letters, the big heading number.
- **Text / UI — Hanken Grotesk** (400–700). Body, buttons, labels, nav.

### Scale (fluid, mobile→desktop)
| Role | Size | Weight | Family |
|---|---|---|---|
| H1 | `clamp(44px, 8.5vw, 74px)` | 800 | Schibsted |
| Heading numeral | `clamp(42px, 15vw, 58px)` | 800 | Schibsted |
| Body / lead | `clamp(16px, 2.1vw, 18.5px)` | 400 | Hanken |
| Button | 16px | 700 | Hanken |
| Nav / secondary | 15px | 500 | Hanken |
| Overline | 12.5px · `.12–.18em` tracking · UPPERCASE | 600 | Hanken |
| Fine print | 12.5px | 400–600 | Hanken |

Headline line-height `1.02`, letter-spacing `-.025em`. Body line-height `1.6`. Use `text-wrap: balance` on headlines, `pretty` on paragraphs.

---

## 4. Space, radius, elevation

- **Spacing:** 4px base — 4 / 8 / 12 / 16 / 22 / 30 / 44 / 68. Section gutters `clamp(18px, 4vw, 28px)`; column gap `clamp(30px, 5vw, 68px)`.
- **Radius:** buttons/inputs `14px`, chips/pills `999px`, cards `28–30px`, dial `50%`.
- **Shadow (one recipe, used sparingly):**
  - Card: `0 1px 0 rgba(255,255,255,.8) inset, 0 40px 80px -46px rgba(38,37,31,.55)`
  - Button: `0 16px 30px -16px <accent 90% + black>`
  - Dial face: `inset 0 3px 7px rgba(255,255,255,.85), inset 0 -14px 34px rgba(38,37,31,.10), 0 0 0 1px rgba(38,37,31,.05)`
- **Canvas texture:** 46px warm grid `rgba(38,37,31,.045)` + a soft top radial highlight. Toggleable.

---

## 5. Components

**Buttons** — Primary: green fill, `#FBF7EF` text, radius 14, lifts 1px on hover. Secondary: `surface` fill, hairline border that darkens on hover. Pill nav-CTA: green, radius 999, 10×18 padding.

**Chips / eyebrow** — pill, tinted `color-mix(accent 12%, surface)`, hairline of `accent 22%`, leading dot, tracked uppercase label.

**Card** — `surface` fill, hairline border, 28–30 radius, the card shadow above. Holds a label row (overline + status pill) at top.

**Status pill** — `bg`-filled pill: colored dot (pulses when live) + short label (Live / Waiting / Tap enable / Blocked / Preview).

**Trust row** — flex-wrap, `✓` in accent + `ink-2` label. Keep to 4 items.

---

## 6. The compass (hero anatomy)

Build it as a real instrument, not a graphic. Layers, outside-in:

1. **Fixed bearing marker** — small charcoal (`#3A382F`) triangle pinned just above the dial, pointing down. This is *where the device is facing* and never rotates.
2. **Dial face** — warm radial (`#FFFDF8 → #F1EADD`) with the dial shadow recipe; a thin inset brass ring at `inset 8px`.
3. **Rotating rose** (rotates by `-heading`, `transition: transform .18s`):
   - Minor ticks — `repeating-conic-gradient` every 6°, masked to a thin ring (44–48%).
   - Major ticks — brass, every 30°, ring 40–48%.
   - North pointer — brass triangle near the top edge.
   - Cardinal letters — Schibsted: **N in brass/north-color**, E/S/W in `ink-4`.
4. **Center readout** (fixed, above rose): small tracked cardinal (`accent`) · big degree numeral (`ink`) · `HEADING` overline (`ink-5`).

### States
- **Preview / idle (desktop, no sensor):** rose drifts slowly (~0.55°/frame demo) so it feels alive; status = *Preview*; show the figure-8 calibration note.
- **Needs permission (iOS 13+):** status = *Tap enable*; show the green **Enable compass** button (permission must be requested from a user gesture).
- **Waiting:** listeners attached, first reading pending; status = *Waiting…*.
- **Active:** real heading; status dot pulses green; hide the note.
- **Blocked / unsupported:** red/amber dot, keep preview drifting, offer re-enable.

### Motion
- Rose rotation: `.18s cubic-bezier(.2,.7,.2,1)`, `will-change: transform`.
- Update the needle/number **imperatively via refs** at sensor rate — never re-render React per frame.
- Live-dot pulse: `ocPulse 1.6s ease-in-out infinite`. That's the only ambient animation.

### Heading math
```
webkitCompassHeading (iOS)  →  use directly
else                         →  (360 - event.alpha) % 360
cardinal = ['N','NE','E','SE','S','SW','W','NW'][ round(h/45) % 8 ]
```

---

## 7. Layout

- Root: `max-width 1180px`, centered, gutter `clamp(18px,4vw,28px)`.
- Hero: single flex row, `flex-wrap: wrap`, gap `clamp(30px,5vw,68px)`. Copy column `flex: 1 1 400px`, tool column `flex: 1 1 380px`. On phones they stack (copy first for hierarchy + SEO); side-by-side ≥ ~800px.
- Compass card caps at `430px`; dial is `min(76vw, 306px)` so it never overflows a phone.

---

## 8. Voice

Plain, confident, unhyped. Short sentences. Lead with the value ("Find true north"), back it with honesty ("your location never leaves the device"). Avoid exclamation marks and growth-hacky superlatives. Overlines are functional signposts, not slogans.

---

## 9. Do / Don't

**Do** — one accent + brass; warm neutrals; big calm type; imperative sensor updates; request permission on tap; say what's private.
**Don't** — decorative gradients; saturated/neon accent; pure white or black; more than two accent colors; per-frame React re-renders; cartoon compass; media-query-dependent layout.
