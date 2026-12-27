---
name: slide-motion-craft
description: Zero-dependency Aceternity-UI-inspired visual effects, animated SVG diagrams, page transitions, Magic-Move morphs, and explainer-video motion primitives engineered specifically for open-slide (pure React + CSS + SVG, no Framer Motion or Tailwind required). Use whenever the user asks for premium animations, Aceternity-style spotlights/beams/moving borders/flip-words/3D cards, or explainer-video interactivity in a presentation.
---

# Slide Motion Craft (Aceternity-Inspired + Explainer Motion for open-slide)

`open-slide` pages run on **pure React, `@open-slide/core`, and standard Web/SVG/CSS APIs** (no Framer Motion, GSAP, or Tailwind). This skill translates the highest-impact **Aceternity UI** effects and GitHub presentation-skill motion patterns (`frontend-slides`, `anim-slides`, `slidev-transitions`) into **zero-dependency, copy-ready React + CSS + SVG primitives** that work flawlessly on the `1920 × 1080` canvas, thumbnails, presenter view, and PDF export.

## Core Rules (Always Enforce)

1. **Gate all entrance & looping animations behind `useIsActivePage()`** from `@open-slide/core`. Thumbnails, overview grids, and PDF print roots mount pages with `useIsActivePage() === false` — they must immediately render the clean, settled final state.
2. **Respect `prefers-reduced-motion: reduce`** inside the slide's single `<style id="osd-styles-<slide-id>">` tag.
3. **One Transition DNA per deck** (see `slide-authoring/references/transitions.md`): 200–280 ms, held exit, opacity + subtle 6–12 px nudge on enter. Never mix 6 different slide transitions.
4. **Never put `transform` directly on a `<MorphElement>` node** — wrap it in a positioned container if needed.

---

## 1. Canva Page Transitions Mapped to `open-slide`

Canva's 8 signature page transitions translate cleanly into `open-slide`'s `SlideTransition` and `MorphElement` primitives (always using held exits so backgrounds never flash):

| Canva Transition | `open-slide` Implementation | Best Used For |
| --- | --- | --- |
| **Match & Move** | `<MorphElement id="...">` + `morph: { duration: 760, easing: 'cubic-bezier(0.4, 0, 0.2, 1)' }` | Shared object gliding/resizing between adjacent slides |
| **Flow** | Held exit + `opacity: 0 → 1`, `scale(0.985) → 1`, `blur(4px) → 0` (`300ms`, `cubic-bezier(0.22, 1, 0.36, 1)`) | Hero/cover & smooth chapter entries |
| **Slide (Directional)** | Held exit + `opacity: 0 → 1`, `translateX(calc(var(--osd-dir, 1) * 12px)) → 0` (`280ms`) | Forward/backward narrative continuity |
| **Dissolve** | Held exit + pure `opacity: 0 → 1` (`240ms`) | Quiet editorial cuts |
| **Stack** | Held exit + `opacity: 0 → 1`, `translateY(10px) scale(0.98) → 0, 1` (`280ms`) | Card-like step progression |
| **Line / Circle Wipe** | `clip-path: inset(0 100% 0 0) → inset(0 0 0 0)` (`320ms`) | Rare 1× dramatic light↔dark chapter break |

### Canva Element & Text Animations + Aceternity Text Appear

| Effect | Origin | Pure CSS / React Mechanic |
| --- | --- | --- |
| **Text Generate (Clarify)** | Aceternity + Canva *Clarify* | Word-by-word `opacity: 0 → 1`, `filter: blur(10px) → blur(0px)`, `translateY(6px) → 0`, `55ms` stagger |
| **Hero Highlight Sweep** | Aceternity `HeroHighlight` | Lavender/lime highlight pill sweeps left→right (`background-size: 0% 100% → 100% 100%`, `520ms`, `cubic-bezier(0.22, 1, 0.36, 1)`) |
| **Baseline** | Canva *Baseline* | Masked container (`overflow: hidden`) with inner text sliding up `translateY(105%) → 0` |
| **Breathe** | Canva *Breathe* | Ultra-slow `scale(1) → scale(1.04)` ambient image drift (`12–16s ease-in-out infinite`) |
| **Pop / Rise** | Canva *Rise* / *Pop* | Crisp `<Step>` entrance with `translateY(14px) scale(0.985) → 0, 1` (`cubic-bezier(0.22, 1, 0.36, 1)`) |

### A. House Transition (Direction-Aware Canva `Slide + Flow`) + Cover (`SETTLE`)
```tsx
const EASE_OUT = 'cubic-bezier(0, 0, 0.2, 1)';
const EASE_IN = 'cubic-bezier(0.4, 0, 1, 1)';
const HOLD: Keyframe[] = [{ opacity: 1 }, { opacity: 1 }];

export const transition: SlideTransition = {
  duration: 260,
  exit: { duration: 260, easing: EASE_IN, keyframes: HOLD },
  enter: {
    duration: 260,
    easing: EASE_OUT,
    keyframes: [
      { opacity: 0, transform: 'translateY(8px)' },
      { opacity: 1, transform: 'translateY(0)' },
    ],
  },
};

Cover.transition = {
  duration: 280,
  exit: { duration: 280, easing: EASE_IN, keyframes: HOLD },
  enter: {
    duration: 280,
    easing: EASE_OUT,
    keyframes: [
      { opacity: 0, transform: 'translateY(12px)', filter: 'blur(4px)' },
      { opacity: 1, transform: 'translateY(0)', filter: 'blur(0)' },
    ],
  },
};
```

### B. Magic-Move Shared Element Morph (`MorphElement`)
Use when the same object (a hero pill, logo, diagram node, or spotlight card) carries across two adjacent pages:
```tsx
const morphTransition: SlideTransition = {
  duration: 280,
  exit: { duration: 300, easing: EASE_IN, keyframes: HOLD },
  enter: { duration: 300, easing: EASE_OUT, keyframes: [{ opacity: 0 }, { opacity: 1 }] },
  morph: { duration: 760, easing: 'cubic-bezier(0.4, 0, 0.2, 1)' },
};
// Assign to BOTH adjacent pages so forward & backward morph smoothly.
```

---

## 2. Aceternity-Style Zero-Dependency Primitives

### A. Cursor Spotlight / Glowing Bento Card (`glowing-effect` / `spotlight`)
Tracks pointer coordinates on hover and illuminates the card surface with a soft radial light (ideal on dark `#08090A` / `#131518` bento cards):
```tsx
const SpotlightCard = ({
  children,
  glow = 'rgba(199, 249, 56, 0.16)',
  style,
}: {
  children: React.ReactNode;
  glow?: string;
  style?: React.CSSProperties;
}) => {
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null);
  return (
    <div
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        setPos({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 });
      }}
      onMouseLeave={() => setPos(null)}
      style={{ position: 'relative', overflow: 'hidden', ...style }}
    >
      {pos && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            pointerEvents: 'none',
            background: `radial-gradient(420px circle at ${pos.x}% ${pos.y}%, ${glow}, transparent 65%)`,
          }}
        />
      )}
      <div style={{ position: 'relative', zIndex: 1, height: '100%' }}>{children}</div>
    </div>
  );
};
```

### B. Moving Border Beam (`moving-border`)
A continuous luminous beam orbiting a pill CTA or hero card using pure CSS conic rotation (zero JS loops):
```css
@keyframes smc-spin {
  to { transform: rotate(360deg); }
}
```
```tsx
const MovingBorderPill = ({
  children,
  accent = '#C7F938',
  active = true,
}: {
  children: React.ReactNode;
  accent?: string;
  active?: boolean;
}) => (
  <div style={{ position: 'relative', display: 'inline-flex', padding: 2, borderRadius: 999, overflow: 'hidden' }}>
    <div
      style={{
        position: 'absolute',
        inset: -120,
        background: `conic-gradient(from 0deg, transparent 0deg, transparent 290deg, ${accent} 340deg, transparent 360deg)`,
        animation: active ? 'smc-spin 3.2s linear infinite' : undefined,
      }}
    />
    <div
      style={{
        position: 'relative',
        zIndex: 1,
        background: '#0B0C0E',
        color: '#FFFFFF',
        borderRadius: 999,
        padding: '16px 32px',
        fontSize: 21,
        fontWeight: 600,
      }}
    >
      {children}
    </div>
  </div>
);
```

### C. Text Generate Blur-to-Focus (`text-generate-effect`)
Reveals headline words sequentially with a soft blur-to-sharp pull when active; renders instantly on thumbnails/PDF:
```css
@keyframes smc-word-in {
  from { opacity: 0; filter: blur(8px); transform: translateY(8px); }
  to   { opacity: 1; filter: blur(0);   transform: translateY(0); }
}
```
```tsx
const TextGenerate = ({ text, active }: { text: string; active: boolean }) => (
  <>
    {text.split(' ').map((word, i) => (
      <span
        key={`${word}-${i}`}
        style={{
          display: 'inline-block',
          marginRight: '0.28em',
          animation: active ? `smc-word-in 420ms cubic-bezier(0,0,0.2,1) ${i * 55}ms both` : undefined,
        }}
      >
        {word}
      </span>
    ))}
  </>
);
```

### D. Flip Words Highlight Pill (`flip-words`)
Rotates focal keywords smoothly inside a highlight pill while the slide is active:
```tsx
const FlipWords = ({ words, active, intervalMs = 2600 }: { words: string[]; active: boolean; intervalMs?: number }) => {
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    if (!active) return;
    const t = setInterval(() => setIdx((i) => (i + 1) % words.length), intervalMs);
    return () => clearInterval(t);
  }, [active, words.length, intervalMs]);

  return (
    <span
      key={words[idx]}
      style={{
        background: '#EAE8F9',
        color: '#0B0C0E',
        padding: '2px 20px 7px',
        borderRadius: 16,
        display: 'inline-block',
        lineHeight: 1.04,
        animation: active ? 'smc-word-in 360ms cubic-bezier(0,0,0.2,1) both' : undefined,
      }}
    >
      {words[idx]}
    </span>
  );
};
```

### E. 3D Perspective Tilt Card (`3d-card`)
Subtle tactile depth (`max 5°` tilt) on pointer hover:
```tsx
const TiltCard = ({ children, style }: { children: React.ReactNode; style?: React.CSSProperties }) => {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  return (
    <div
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        setTilt({ rx: -py * 8, ry: px * 8 });
      }}
      onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
      style={{
        transform: `perspective(1100px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        transition: 'transform 180ms cubic-bezier(0,0,0.2,1)',
        willChange: 'transform',
        ...style,
      }}
    >
      {children}
    </div>
  );
};
```

### F. Animated SVG Signal Beams (`background-beams` / `tracing-beam` / `anim-slides`)
Draws glowing data packets flowing between architecture nodes using SVG `stroke-dasharray` + `stroke-dashoffset` keyframes:
```css
@keyframes smc-beam-flow {
  from { stroke-dashoffset: 180; }
  to   { stroke-dashoffset: 0; }
}
```
```tsx
<svg viewBox="0 0 400 80" style={{ width: '100%', height: 80, overflow: 'visible' }}>
  <path d="M 10 40 C 120 40, 140 10, 200 40 S 280 70, 390 40" fill="none" stroke="#24272D" strokeWidth="2" />
  <path
    d="M 10 40 C 120 40, 140 10, 200 40 S 280 70, 390 40"
    fill="none"
    stroke="#C7F938"
    strokeWidth="3"
    strokeLinecap="round"
    strokeDasharray="36 144"
    style={{ animation: active ? 'smc-beam-flow 2.2s linear infinite' : undefined }}
  />
</svg>
```

### G. Studio Lamp / Conical Glow (`lamp`)
For dark obsidian divider/chapter slides — a crisp top-down conical light wash behind the headline:
```tsx
<div
  style={{
    position: 'absolute',
    top: -120,
    left: '50%',
    transform: 'translateX(-50%)',
    width: 980,
    height: 460,
    background: 'conic-gradient(from 180deg at 50% 0%, transparent 120deg, rgba(199,249,56,0.22) 180deg, transparent 240deg)',
    filter: 'blur(36px)',
    pointerEvents: 'none',
  }}
/>
```

---

## 3. Restraint Checklist (Avoid "AI Slop")

- Pick **1–2 signature effects per slide** (e.g. Flip Words + Moving Border on Cover; Spotlight + SVG Beams on Architecture) — never stack all 7 on one page.
- Keep hover tilt under `6°`, step vertical rise under `14px`, and beam opacity subtle (`0.15–0.35`).
- Always verify thumbnails & PDF export look 100% settled (never stuck at `opacity: 0` or mid-blur).
