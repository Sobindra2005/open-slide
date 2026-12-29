---
name: Lime-Obsidian Bento
description: High-contrast Swiss-modernist enterprise AI theme pairing crisp white and deep obsidian canvases with electric acid-lime (#C7F938), soft lavender headline pills, and rounded bento cards.
mode: light
---

# Lime-Obsidian Bento

## Palette

| Role | Value | Notes |
| --- | --- | --- |
| bg | `#FFFFFF` | Primary light canvas (use `#08090A` on dark centerpiece slides) |
| text | `#0B0C0E` | Primary ink on light and acid-lime surfaces |
| accent | `#C7F938` | Electric acid-lime for hero cards, KPIs, and accent pills (always `#0B0C0E` ink) |
| muted | `#5E626A` | Secondary copy, subtitles, inactive top-nav labels |
| surface | `#F2F3F6` | Soft mist bento card fill on light slides (`#121417` on dark slides) |
| highlight | `#EAE8F9` | Soft lavender-periwinkle pill behind focal headline words |
| obsidian | `#08090A` | Deep obsidian dark canvas and dark bento cards |

## Typography

- Display font: `'Plus Jakarta Sans', 'Inter', system-ui, sans-serif` — weight `500`–`600` (refined, never ultra-heavy 900).
- Body font: `'Plus Jakarta Sans', 'Inter', system-ui, sans-serif` — weight `400`–`500`.
- Webfont import: `https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap`
- Type-scale overrides:
  - Hero title: `92px`, weight `500`, line-height `1.08`, letter-spacing `-0.035em`
  - Page heading: `68px`, weight `500`, line-height `1.12`, letter-spacing `-0.03em`
  - KPI metric: `76px`, weight `500`, `font-variant-numeric: tabular-nums`
  - Body text: `28px`, weight `400`, line-height `1.45`
  - Caption / nav: `15px`, weight `600`, letter-spacing `0.08em`

## Layout

- Content padding: `80px` horizontal, `48px` top (with persistent micro-nav), `68px` bottom on 1920 × 1080.
- Alignment: Left-aligned for bento/editorial pages; centered for ambient cover heroes and dark concept hubs.
- Grid notes: Rounded bento cards (`border-radius: 30px`, `22px` gap) in 2-col, 3-col, or 4×2 grids.

## Fixed components

### Title

```tsx
const Highlight = ({ children }: { children: React.ReactNode }) => (
  <span
    style={{
      background: '#EAE8F9',
      color: '#0B0C0E',
      padding: '2px 18px 6px',
      borderRadius: 16,
      display: 'inline-block',
      lineHeight: 1.05,
    }}
  >
    {children}
  </span>
);

const Title = ({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) => (
  <h1
    style={{
      fontFamily: 'var(--osd-font-display)',
      fontSize: 68,
      fontWeight: 500,
      lineHeight: 1.12,
      letterSpacing: '-0.03em',
      margin: 0,
      color: dark ? '#FFFFFF' : 'var(--osd-text)',
    }}
  >
    {children}
  </h1>
);
```

### Footer

```tsx
import { useSlidePageNumber } from '@open-slide/core';

const Footer = ({ dark = false }: { dark?: boolean }) => {
  const { current, total } = useSlidePageNumber();
  return (
    <div
      style={{
        position: 'absolute',
        left: 80,
        right: 80,
        bottom: 36,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        fontSize: 16,
        fontWeight: 500,
        letterSpacing: '0.04em',
        color: dark ? '#6B7280' : '#8C919A',
      }}
    >
      <span>LIME-OBSIDIAN BENTO</span>
      <span style={{ fontVariantNumeric: 'tabular-nums' }}>
        {String(current).padStart(2, '0')} / {String(total).padStart(2, '0')}
      </span>
    </div>
  );
};
```

### Eyebrow / accents

```tsx
const TopNav = ({
  brand,
  active,
  dark = false,
}: {
  brand: string;
  active: string;
  dark?: boolean;
}) => (
  <div
    style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      width: '100%',
    }}
  >
    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
      <div
        style={{
          width: 30,
          height: 30,
          borderRadius: 7,
          background: dark ? '#FFFFFF' : '#0B0C0E',
          color: dark ? '#0B0C0E' : '#FFFFFF',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 16,
          fontWeight: 700,
        }}
      >
        ↗
      </div>
      <span
        style={{
          fontSize: 20,
          fontWeight: 600,
          letterSpacing: '-0.02em',
          color: dark ? '#FFFFFF' : '#0B0C0E',
        }}
      >
        {brand}
      </span>
    </div>
    <div
      style={{
        display: 'flex',
        gap: 36,
        fontSize: 13,
        fontWeight: 600,
        letterSpacing: '0.09em',
        textTransform: 'uppercase',
      }}
    >
      <span style={{ color: active === 'OVERVIEW' ? (dark ? '#FFFFFF' : '#0B0C0E') : '#8C919A' }}>
        OVERVIEW
      </span>
      <span style={{ color: active === 'SYSTEM' ? (dark ? '#FFFFFF' : '#0B0C0E') : '#8C919A' }}>
        SYSTEM
      </span>
      <span style={{ color: active === 'IMPACT' ? (dark ? '#FFFFFF' : '#0B0C0E') : '#8C919A' }}>
        IMPACT
      </span>
    </div>
  </div>
);
```

## Classroom Timer

For teaching decks built with this theme, include the 4-mode `ClassTimerOverlay` (`start` · `break` · `research` · `solve`) documented in the `class-timer` skill — toggled via **`T`** or a live countdown pill in `TopNav`, with SVG progress ring, target clock time, quick minute presets, research/solve prompt input, Web Audio chime, and Web Speech API announcements.

## Motion

- Philosophy: subtle — crisp 220ms opacity + 8px vertical settle; never bouncy or theatrical.

## Aesthetic

Swiss-modernist bento enterprise aesthetic inspired by flagship AI keynotes. Relies on extreme contrast between pure white surfaces, deep obsidian cards, and electric acid-lime `#C7F938` highlights, softened by pale lavender headline pills and medium-weight geometric sans-serif typography. Avoid heavy 900 weights, colorful stock photos, sharp 0px corners, or white text on lime.

## Example usage

```tsx
const Cover: Page = () => (
  <div
    style={{
      width: '100%',
      height: '100%',
      background: 'var(--osd-bg)',
      color: 'var(--osd-text)',
      padding: '48px 80px 68px',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
    }}
  >
    <TopNav brand="Agentic AI" active="OVERVIEW" />
    <div style={{ textAlign: 'center', maxWidth: 1180, margin: '0 auto' }}>
      <Title>
        The new era of <Highlight>autonomous</Highlight> systems
      </Title>
    </div>
    <Footer />
  </div>
);
```
