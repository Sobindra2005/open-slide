---
name: lime-obsidian-bento-deck
description: Premium Swiss-modernist Bento presentation design system inspired by enterprise AI keynotes (crisp white and obsidian black alternating canvases, electric acid-lime #C7F938 accent, soft lavender headline highlight pills, refined medium-weight geometric typography, persistent top micro-nav, and curated monochrome + 3D lime visual assets). Use whenever the user asks for a premium presentation in this "Innovate AI / Lime-Obsidian Bento" style.
---

# Lime-Obsidian Bento Presentation System

Use this skill alongside `slide-authoring` whenever creating or styling a deck in the **Lime-Obsidian Bento** visual language.

## 1. Visual Identity & Core Philosophy

- **Aesthetic**: High-contrast Swiss-modernist Bento Enterprise Tech — crisp, tactile, luminous, zero clutter.
- **Canvas Rhythm**: Alternate between **crisp white (`#FFFFFF` / `#F7F8FA`)** and **deep obsidian (`#08090A`)** slides across the deck (roughly 70% light, 30% dark centerpiece slides) to create editorial pacing.
- **Signature Motifs** (use consistently across every slide):
  1. **Headline Highlight Pill**: Wrap 1–2 focal words in each slide's headline inside a soft rounded pill (`#EAE8F9` lavender-ice on light slides; `#EAE8F9` or `#FFFFFF` on dark slides, always with `#0B0C0E` ink, `border-radius: 14px`, `padding: 2px 18px 6px`).
  2. **Persistent Top Micro-Nav Bar**: Left side has a `30×30` rounded-square brand mark (`border-radius: 7px`) + compact wordmark; right side has 3–4 uppercase tracked section labels (`13px`, `letter-spacing: 0.08em`) where the current section is bold primary ink and others are muted.
  3. **Tri-Tone Bento Cards**: Rounded rectangles (`border-radius: 28px–34px`, gutter `20px–24px`) pairing three surface finishes:
     - **Soft Mist**: `#F2F3F6` with `#0B0C0E` ink
     - **Deep Obsidian**: `#0A0B0D` with `#FFFFFF` ink and subtle `#23262B` border or dark silk wave texture
     - **Electric Acid-Lime**: `#C7F938` with `#0A0B0C` ink (NEVER white text on acid-lime)
  4. **Tactile Micro-UI Chrome**: Small circular `+` or `↗` action badges (`36×36` or `40×40` circles) in card corners, dark capsule pills (`#0B0C0E` with `#FFFFFF` or `#C7F938` text) for technical tags, and crisp circular step badges (`1`, `2`, `3`).

## 2. Color System

| Role | Light Canvas | Dark Canvas | Notes |
| --- | --- | --- | --- |
| `bg` | `#FFFFFF` / `#F7F8FA` | `#08090A` | Primary slide background |
| `surface` | `#F2F3F6` | `#121417` | Bento card surface |
| `surfaceBorder` | `#E5E7EB` | `#23262B` | Subtle 1px hairline when needed |
| `text` | `#0B0C0E` | `#FFFFFF` | Primary headline & body ink |
| `muted` | `#5E626A` | `#9CA3AF` | Subtitles, secondary descriptions, inactive nav |
| `accent` | `#C7F938` | `#C7F938` | Hero KPI tiles, CTA accents, active tags (always pair with `#0B0C0E` text) |
| `accentDeep` | `#7CCB1E` | `#7CCB1E` | Depth/shadow tone for 3D lime visuals |
| `highlightPill` | `#EAE8F9` | `#EAE8F9` | Soft lavender-periwinkle pill behind focal headline words (`#0B0C0E` text) |
| `pillBg` | `#0B0C0E` | `#1F2227` | Technical badge capsules |

## 3. Typography System

- **Font Family**: `'Plus Jakarta Sans', 'Inter', system-ui, -apple-system, sans-serif` (load `Plus Jakarta Sans` weights `400;500;600;700` once in `<head>` per `references/webfonts.md`).
- **Key Secret — Restrained Weight**: Headlines use **weight `500` or `600`** (NOT `800`–`900`!). Tight negative tracking (`-0.03em`) and crisp leading (`1.08–1.14`) deliver the editorial agency look.
- **Scale on 1920 × 1080 Canvas**:
  - **Cover Hero Title**: `88–104px`, weight `500–600`, line-height `1.08`, letter-spacing `-0.035em`
  - **Slide Headline**: `64–74px`, weight `500–600`, line-height `1.12`, letter-spacing `-0.03em`
  - **KPI / Big Metric**: `68–88px`, weight `500`, line-height `1.0`, `font-variant-numeric: tabular-nums`
  - **Card Title**: `32–38px`, weight `600`, line-height `1.2`
  - **Body / Card Copy**: `26–30px`, weight `400–500`, line-height `1.42`
  - **Micro-Nav / Pill Tags**: `14–20px`, weight `600`, letter-spacing `0.06em` (nav) or `0.01em` (pills)

## 4. Layout Archetypes (Pick 1 per Slide)

Always respect safe canvas padding (`80px` horizontal, `48px` top nav, `72px` bottom margin) and verify vertical budget ≤ 1080px.

1. **Ambient Centered Hero (Cover)**:
   - Luminous `#F7F8FA` canvas with blurred floating 3D acid-lime spheres in the outer corners (`lime-spheres-hero`).
   - Center column: compact eyebrow pill/avatars → 2–3 line centered headline with highlight pill → concise 2-line subtitle → solid black pill button (`Learn more →`) → bottom floating capability strip.
2. **Tri-Tone 3-Column Bento Comparison**:
   - Asymmetric header (headline on left or right) + 3 tall vertical rounded cards (`border-radius: 32px`): Obsidian Dark (`1`), Soft Mist (`2`), Electric Acid-Lime (`3` with organic lime wave accent). Each card holds a crisp numbered badge, 1–2 line punchy thesis, and a bottom tag pill.
3. **Dark Obsidian Hub & Floating Callouts (Architecture / System)**:
   - Deep `#08090A` canvas, centered headline with `#EAE8F9` highlight pill.
   - Centerpiece visual (monochrome studio object or portrait) flanked left and right by 3–4 floating rounded bento callout cards (white card with checkmark, dark card with border, acid-lime highlight card, dark tag pills).
4. **4×2 Monochrome Photo & Stat Bento Grid (Proof / Impact)**:
   - Left-aligned headline with highlight pill.
   - 4-column × 2-row grid (`border-radius: 28px`, `20px` gap) alternating high-contrast B&W architectural/tech photos, crisp `#F2F3F6` metric tiles (with top-right black `+` circle), one hero `#C7F938` metric tile, and one organic lime wave or dark tag tile.
5. **Ascending 3-Stage Process / Evolution Flow**:
   - 3 columns creating a rising visual cadence:
     - Col 1: Headline at top + Acid-Lime Stage 1 card (`1`) below.
     - Col 2: Taller Soft Mist Stage 2 card (`2`) with visual/diagram.
     - Col 3: Full-height Obsidian Dark Stage 3 card (`3`) with subtle dark silk texture and lime pills.
6. **Split Spec List + Angled Monochrome Visual**:
   - Left 50%: Headline + clean horizontal hairline rows (`border-bottom: 1px solid #E5E7EB`) with left label and right black capsule tag (`B2A`, `ACC`, `MCP`).
   - Right 50%: Large rounded `#EFEFF2` container framing a high-contrast monochrome hardware/product visual.

## 5. Image & Asset Art Direction (Critical)

**Never drop random colorful stock photography onto these slides.** Every visual asset must belong to one of **4 curated visual families** so the acid-lime accent stays electric:

1. **Glossy Acid-Lime 3D Organic Forms** (generate via `image-generator`):
   - *Hero bokeh spheres*: Pure off-white `#F7F8FA` background, glossy translucent acid-lime `#C7F938` 3D spheres floating at the outer edges with cinematic depth-of-field blur, leaving the center 65% clean for text.
   - *Organic wave texture*: Sculpted glossy silk-like flowing diagonal ribbons in `#C7F938`, `#A3E635`, and `#4D7C0F` shadows with specular studio highlights.
2. **High-Contrast Monochrome (B&W) Photography**:
   - Crisp silver-and-obsidian architectural geometry, minimalist workspaces, or precision hardware. Always pure grayscale (`filter: grayscale(100%) contrast(1.08)` if using external photos) so zero competing hues enter the slide.
3. **Obsidian Dark Silk / Metallic Waves**:
   - Deep `#08090A` matte black fluid ribbons with subtle cool silver specular rim highlights for dark bento cards.
4. **Clean Studio Subject / Editorial Portrait**:
   - Soft neutral lighting, uncluttered dark or cool-gray backdrop, framed inside rounded containers.

## 6. Interactive Explainer-Video Motion System

When the user wants an interactive, explainer-video feel in `open-slide`, always pair this visual system with:

1. **Cohesive House Transition (`RISE` + `SETTLE` on Cover)**:
   - Module-level `export const transition: SlideTransition` with `260ms`, `cubic-bezier(0, 0, 0.2, 1)`, held exit (`[{ opacity: 1 }, { opacity: 1 }]`), and `8px` Y-rise + opacity enter.
   - Cover page override (`SETTLE`): `280ms`, `12px` Y-rise + `blur(4px) → blur(0)` focus pull.
2. **Beat-by-Beat Stepped Reveals (`<Steps>` / `<Step>`)**:
   - Keep headlines and anchor photography visible immediately; wrap comparison cards, architecture callouts, KPI tiles, and ascending process stages as direct `<Step>` children of `<Steps>` so pressing `→` builds the explanation like a narrated video.
   - Enhance `[data-osd-step="pending"]` / `[data-osd-step="revealed"]` with a subtle `12px` Y-settle (`height: 100%` so grid cards fill their cell cleanly).
3. **Live Interactive Explainers**:
   - Add clickable micro-inspectors inside key slides (e.g. clickable Core Loop pills, click-to-inspect Architecture cards that update a central status readout, or a clickable `Observe → Reason → Act → Verify` trace simulator).
4. **Gate Ambient & Intro Animations with `useIsActivePage()`**:
   - Always gate subtle ambient motion (floating hero spheres, core halo pulse, cover stagger) behind `useIsActivePage()` so thumbnails, overview grids, and PDF exports always render crisp and settled.

## 7. Anti-Patterns to Avoid

- ❌ White text on acid-lime `#C7F938` (fails contrast — always use `#0B0C0E`).
- ❌ Heavy 800–900 font weights on headlines (breaks the refined Swiss-editorial feel — use 500–600).
- ❌ Colorful/saturated stock photos that fight the `#C7F938` accent.
- ❌ Sharp 0px corners or tiny 4px radii on bento cards (commit to `28px–34px`).
- ❌ Dense walls of text (>35 words per card or >50 words per slide).
- ❌ Using `array.map` for repeated bento cards in open-slide (always instantiate explicit `<Card />` JSX nodes per `slide-authoring`).
