import {
  type DesignSystem,
  type Page,
  type SlideMeta,
  type SlideTransition,
  Step,
  Steps,
  useIsActivePage,
  useSlidePageNumber,
} from '@open-slide/core';
import { useEffect, useState } from 'react';
import aiCore from './assets/ai-core-monochrome.jpg';
import bwArchitecture from './assets/bw-architecture-grid.jpg';
import bwHardware from './assets/bw-hardware-minimal.jpg';
import limeWave from './assets/lime-organic-wave.jpg';
import limeHero from './assets/lime-spheres-hero.jpg';
import obsidianWave from './assets/obsidian-silk-wave.jpg';

const FONT_HREF =
  'https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap';
const FONT_LINK_ID = 'osd-webfont-agentic-ai-class';
if (typeof document !== 'undefined') {
  let link = document.getElementById(FONT_LINK_ID) as HTMLLinkElement | null;
  if (!link) {
    link = document.createElement('link');
    link.id = FONT_LINK_ID;
    link.rel = 'stylesheet';
    document.head.appendChild(link);
  }
  if (link.href !== FONT_HREF) link.href = FONT_HREF;
}

const STYLE_ID = 'osd-styles-agentic-ai-class';
const MOTION_CSS = `
@keyframes aic-fade-up {
  from { opacity: 0; transform: translateY(14px); }
  to   { opacity: 1; transform: translateY(0); }
}
@keyframes aic-word-in {
  from { opacity: 0; filter: blur(10px); transform: translateY(7px); }
  to   { opacity: 1; filter: blur(0);    transform: translateY(0); }
}
@keyframes aic-baseline-up {
  from { opacity: 0; transform: translateY(105%); }
  to   { opacity: 1; transform: translateY(0); }
}
@keyframes aic-highlight-sweep {
  from { background-size: 0% 100%; }
  to   { background-size: 100% 100%; }
}
@keyframes aic-breathe {
  0%, 100% { transform: scale(1); }
  50%      { transform: scale(1.04); }
}
@keyframes aic-spin {
  to { transform: rotate(360deg); }
}
@keyframes aic-beam-flow {
  from { stroke-dashoffset: 180; }
  to   { stroke-dashoffset: 0; }
}
@keyframes aic-ambient-float {
  0%, 100% { transform: scale(1.02) translate3d(0, 0, 0); }
  50%      { transform: scale(1.045) translate3d(-8px, -6px, 0); }
}
@keyframes aic-core-pulse {
  0%, 100% { opacity: 0.35; transform: scale(0.96); }
  50%      { opacity: 0.72; transform: scale(1.05); }
}
.aic-deck [data-osd-step] {
  height: 100%;
  transition: opacity 320ms cubic-bezier(0.22, 1, 0.36, 1), transform 380ms cubic-bezier(0.22, 1, 0.36, 1) !important;
}
.aic-deck [data-osd-step="pending"] {
  transform: translateY(14px) scale(0.985);
}
.aic-deck [data-osd-step="revealed"] {
  transform: translateY(0) scale(1);
}
.aic-card-btn {
  transition: transform 200ms cubic-bezier(0, 0, 0.2, 1), box-shadow 200ms cubic-bezier(0, 0, 0.2, 1), border-color 200ms ease;
  cursor: pointer;
}
.aic-card-btn:hover {
  transform: translateY(-3px);
}
@media (prefers-reduced-motion: reduce) {
  .aic-deck * {
    animation: none !important;
    transition: none !important;
  }
}
`;
if (typeof document !== 'undefined') {
  let style = document.getElementById(STYLE_ID);
  if (!style) {
    style = document.createElement('style');
    style.id = STYLE_ID;
    document.head.appendChild(style);
  }
  if (style.textContent !== MOTION_CSS) style.textContent = MOTION_CSS;
}

const EASE_OUT = 'cubic-bezier(0.22, 1, 0.36, 1)';
const EASE_IN = 'cubic-bezier(0.4, 0, 1, 1)';
const HOLD: Keyframe[] = [{ opacity: 1 }, { opacity: 1 }];

export const transition: SlideTransition = {
  duration: 280,
  exit: { duration: 280, easing: EASE_IN, keyframes: HOLD },
  enter: {
    duration: 280,
    easing: EASE_OUT,
    keyframes: [
      { opacity: 0, transform: 'translateX(calc(var(--osd-dir, 1) * 12px)) scale(0.992)' },
      { opacity: 1, transform: 'translateX(0) scale(1)' },
    ],
  },
};

export const design: DesignSystem = {
  palette: { bg: '#FFFFFF', text: '#0B0C0E', accent: '#C7F938' },
  fonts: {
    display: '"Plus Jakarta Sans", "Inter", system-ui, sans-serif',
    body: '"Plus Jakarta Sans", "Inter", system-ui, sans-serif',
  },
  typeScale: { hero: 92, body: 28 },
  radius: 30,
};

const C = {
  obsidian: '#08090A',
  charcoal: '#131518',
  charcoalBorder: '#24272D',
  mist: '#F2F3F6',
  border: '#E5E7EB',
  muted: '#5E626A',
  mutedDark: '#9CA3AF',
  highlight: '#EAE8F9',
};

const Highlight = ({
  children,
  active = false,
  delayMs = 260,
}: {
  children: React.ReactNode;
  active?: boolean;
  delayMs?: number;
}) => (
  <span
    style={{
      backgroundImage: `linear-gradient(${C.highlight}, ${C.highlight})`,
      backgroundRepeat: 'no-repeat',
      backgroundPosition: 'left center',
      backgroundSize: active ? '0% 100%' : '100% 100%',
      color: '#0B0C0E',
      padding: '2px 20px 7px',
      borderRadius: 16,
      display: 'inline-block',
      lineHeight: 1.04,
      animation: active
        ? `aic-highlight-sweep 520ms ${EASE_OUT} ${delayMs}ms forwards`
        : undefined,
    }}
  >
    {children}
  </span>
);

const TextGenerate = ({
  text,
  active,
  startDelayMs = 40,
  staggerMs = 48,
}: {
  text: string;
  active: boolean;
  startDelayMs?: number;
  staggerMs?: number;
}) => (
  <>
    {text.split(' ').map((word, i) => (
      <span
        key={`${word}-${i}`}
        style={{
          display: 'inline-block',
          marginRight: '0.26em',
          animation: active
            ? `aic-word-in 420ms ${EASE_OUT} ${startDelayMs + i * staggerMs}ms both`
            : undefined,
        }}
      >
        {word}
      </span>
    ))}
  </>
);

const BaselineReveal = ({
  children,
  active,
  delayMs = 220,
}: {
  children: React.ReactNode;
  active: boolean;
  delayMs?: number;
}) => (
  <span style={{ display: 'inline-block', overflow: 'hidden', verticalAlign: 'bottom' }}>
    <span
      style={{
        display: 'inline-block',
        animation: active
          ? `aic-baseline-up 480ms ${EASE_OUT} ${delayMs}ms both`
          : undefined,
      }}
    >
      {children}
    </span>
  </span>
);

const FlipWords = ({
  words,
  active,
  intervalMs = 2600,
}: {
  words: readonly string[];
  active: boolean;
  intervalMs?: number;
}) => {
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
        background: C.highlight,
        color: '#0B0C0E',
        padding: '2px 22px 7px',
        borderRadius: 16,
        display: 'inline-block',
        lineHeight: 1.04,
        minWidth: 340,
        textAlign: 'center',
        animation: active ? `aic-word-in 380ms ${EASE_OUT} both` : undefined,
      }}
    >
      {words[idx]}
    </span>
  );
};

const MovingBorderPill = ({
  children,
  active,
}: {
  children: React.ReactNode;
  active: boolean;
}) => (
  <div
    style={{
      position: 'relative',
      display: 'inline-flex',
      padding: 2.5,
      borderRadius: 999,
      overflow: 'hidden',
      boxShadow: '0 14px 34px rgba(11,12,14,0.16)',
    }}
  >
    <div
      style={{
        position: 'absolute',
        inset: -140,
        background:
          'conic-gradient(from 0deg, transparent 0deg, transparent 275deg, #C7F938 335deg, transparent 360deg)',
        animation: active ? 'aic-spin 3.2s linear infinite' : undefined,
      }}
    />
    <div
      style={{
        position: 'relative',
        zIndex: 1,
        display: 'inline-flex',
        alignItems: 'center',
        gap: 14,
        background: '#0B0C0E',
        color: '#FFFFFF',
        padding: '16px 32px',
        borderRadius: 999,
        fontSize: 22,
        fontWeight: 500,
      }}
    >
      {children}
    </div>
  </div>
);

const SpotlightCard = ({
  children,
  glow = 'rgba(199, 249, 56, 0.16)',
  style,
  className,
  onClick,
}: {
  children: React.ReactNode;
  glow?: string;
  style?: React.CSSProperties;
  className?: string;
  onClick?: () => void;
}) => {
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null);
  return (
    <div
      className={className}
      onClick={onClick}
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        setPos({
          x: ((e.clientX - r.left) / r.width) * 100,
          y: ((e.clientY - r.top) / r.height) * 100,
        });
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
            zIndex: 2,
            background: `radial-gradient(420px circle at ${pos.x}% ${pos.y}%, ${glow}, transparent 65%)`,
          }}
        />
      )}
      <div
        style={{
          position: 'relative',
          zIndex: 3,
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        {children}
      </div>
    </div>
  );
};

const TiltCard = ({
  children,
  style,
}: {
  children: React.ReactNode;
  style?: React.CSSProperties;
}) => {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  return (
    <div
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        setTilt({ rx: -py * 5, ry: px * 5 });
      }}
      onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
      style={{
        height: '100%',
        transform: `perspective(1200px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        transition: 'transform 180ms cubic-bezier(0, 0, 0.2, 1)',
        willChange: 'transform',
        ...style,
      }}
    >
      {children}
    </div>
  );
};

const CircleBadge = ({
  children,
  bg = '#0B0C0E',
  color = '#FFFFFF',
  size = 42,
}: {
  children: React.ReactNode;
  bg?: string;
  color?: string;
  size?: number;
}) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: 999,
      background: bg,
      color,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: Math.round(size * 0.45),
      fontWeight: 600,
      flexShrink: 0,
    }}
  >
    {children}
  </div>
);

const Pill = ({
  children,
  bg = '#0B0C0E',
  color = '#FFFFFF',
}: {
  children: React.ReactNode;
  bg?: string;
  color?: string;
}) => (
  <span
    style={{
      display: 'inline-flex',
      alignItems: 'center',
      padding: '8px 18px',
      borderRadius: 999,
      background: bg,
      color,
      fontSize: 18,
      fontWeight: 600,
      letterSpacing: '-0.01em',
      lineHeight: 1,
    }}
  >
    {children}
  </span>
);

const TopNav = ({ active, dark = false }: { active: string; dark?: boolean }) => {
  const { current, total } = useSlidePageNumber();
  const activeColor = dark ? '#FFFFFF' : '#0B0C0E';
  const inactiveColor = dark ? '#6B7280' : '#9AA0A8';

  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        width: '100%',
        position: 'relative',
        zIndex: 4,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <div
          style={{
            width: 32,
            height: 32,
            borderRadius: 8,
            background: dark ? '#FFFFFF' : '#0B0C0E',
            color: dark ? '#0B0C0E' : '#FFFFFF',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 17,
            fontWeight: 700,
          }}
        >
          ↗
        </div>
        <span
          style={{
            fontSize: 21,
            fontWeight: 600,
            letterSpacing: '-0.02em',
            color: activeColor,
          }}
        >
          Agentic AI
        </span>
      </div>

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 34,
          fontSize: 13,
          fontWeight: 600,
          letterSpacing: '0.09em',
          textTransform: 'uppercase',
        }}
      >
        <span style={{ color: active === 'INTRO' ? activeColor : inactiveColor }}>INTRO</span>
        <span style={{ color: active === 'WHY AGENTS' ? activeColor : inactiveColor }}>
          WHY AGENTS
        </span>
        <span style={{ color: active === 'ARCHITECTURE' ? activeColor : inactiveColor }}>
          ARCHITECTURE
        </span>
        <span style={{ color: active === 'IMPACT' ? activeColor : inactiveColor }}>IMPACT</span>
        <span style={{ color: active === 'BUILD LAB' ? activeColor : inactiveColor }}>
          BUILD LAB
        </span>
        <span
          style={{
            marginLeft: 12,
            padding: '5px 12px',
            borderRadius: 999,
            background: dark ? '#1A1D22' : '#F2F3F6',
            color: activeColor,
            fontVariantNumeric: 'tabular-nums',
            fontSize: 13,
          }}
        >
          {String(current).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </span>
      </div>
    </div>
  );
};

const StatTile = ({
  metric,
  label,
  lime = false,
}: {
  metric: string;
  label: string;
  lime?: boolean;
}) => (
  <SpotlightCard
    glow={lime ? 'rgba(255, 255, 255, 0.34)' : 'rgba(199, 249, 56, 0.24)'}
    style={{
      height: '100%',
      boxSizing: 'border-box',
      background: lime ? 'var(--osd-accent)' : C.mist,
      color: '#0B0C0E',
      borderRadius: 28,
      padding: '32px 34px',
    }}
  >
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
      <div
        style={{
          fontSize: 74,
          fontWeight: 500,
          letterSpacing: '-0.035em',
          lineHeight: 1,
          fontVariantNumeric: 'tabular-nums',
        }}
      >
        {metric}
      </div>
      <CircleBadge bg="#0B0C0E" color="#FFFFFF" size={38}>
        +
      </CircleBadge>
    </div>
    <p
      style={{
        fontSize: 25,
        fontWeight: 500,
        lineHeight: 1.32,
        color: lime ? '#0B0C0E' : '#32363E',
        margin: 0,
        maxWidth: 320,
      }}
    >
      {label}
    </p>
  </SpotlightCard>
);

const PhotoTile = ({
  src,
  alt,
  active = false,
}: {
  src: string;
  alt: string;
  active?: boolean;
}) => (
  <div
    style={{
      height: '100%',
      borderRadius: 28,
      overflow: 'hidden',
      position: 'relative',
      background: '#111',
    }}
  >
    <img
      src={src}
      alt={alt}
      style={{
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        display: 'block',
        animation: active ? 'aic-breathe 14s ease-in-out infinite' : undefined,
      }}
    />
  </div>
);

const HERO_FLIP_WORDS = ['autonomous', 'adaptive', 'verifiable'] as const;

const LOOP_DESCRIPTIONS: Record<string, string> = {
  Plan: 'Breaks an ambiguous objective into ordered, testable sub-steps.',
  'Use Tools': 'Calls live APIs, runs code, and queries databases safely.',
  Remember: 'Carries working context and retrieves relevant SOPs & history.',
  'Self-Correct': 'Checks every output against constraints and retries on errors.',
};

const CoverHero: Page = () => {
  const animate = useIsActivePage();
  const [selectedLoop, setSelectedLoop] = useState<'Plan' | 'Use Tools' | 'Remember' | 'Self-Correct'>('Plan');

  const rise = (delayMs: number) =>
    animate ? { animation: `aic-fade-up 460ms ${EASE_OUT} ${delayMs}ms both` } : undefined;

  return (
    <div
      className="aic-deck"
      style={{
        width: '100%',
        height: '100%',
        position: 'relative',
        overflow: 'hidden',
        background: '#F7F8FA',
        color: 'var(--osd-text)',
        fontFamily: 'var(--osd-font-body)',
        padding: '46px 80px 52px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        boxSizing: 'border-box',
      }}
    >
      <img
        src={limeHero}
        alt=""
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          pointerEvents: 'none',
          animation: animate ? 'aic-ambient-float 14s ease-in-out infinite' : undefined,
        }}
      />

      <TopNav active="INTRO" />

      <div
        style={{
          position: 'relative',
          zIndex: 2,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          maxWidth: 1200,
          margin: '0 auto',
        }}
      >
        <div
          style={{
            ...rise(40),
            display: 'inline-flex',
            alignItems: 'center',
            gap: 10,
            background: '#FFFFFF',
            border: '1px solid #E5E7EB',
            borderRadius: 999,
            padding: '10px 22px',
            fontSize: 17,
            fontWeight: 600,
            letterSpacing: '0.06em',
            textTransform: 'uppercase',
            color: '#374151',
            marginBottom: 34,
            boxShadow: '0 6px 24px rgba(0,0,0,0.04)',
          }}
        >
          <span
            style={{
              width: 10,
              height: 10,
              borderRadius: 999,
              background: 'var(--osd-accent)',
              border: '1.5px solid #0B0C0E',
            }}
          />
          MODULE 01 · AGENTIC AI CLASS
        </div>

        <h1
          style={{
            fontFamily: 'var(--osd-font-display)',
            fontSize: 'var(--osd-size-hero)',
            fontWeight: 500,
            lineHeight: 1.08,
            letterSpacing: '-0.035em',
            margin: 0,
            color: 'var(--osd-text)',
          }}
        >
          <TextGenerate text="Agentic AI — the shift to" active={animate} startDelayMs={60} />
          <FlipWords words={HERO_FLIP_WORDS} active={animate} />{' '}
          <TextGenerate text="systems" active={animate} startDelayMs={380} />
        </h1>

        <p
          style={{
            fontSize: 30,
            fontWeight: 400,
            lineHeight: 1.45,
            color: C.muted,
            maxWidth: 860,
            margin: '32px 0 42px',
          }}
        >
          <BaselineReveal active={animate} delayMs={320}>
            Move beyond single-turn chatbots into AI systems that reason, invoke real tools, retain
            memory, and complete multi-step goals.
          </BaselineReveal>
        </p>

        <div style={rise(280)}>
          <MovingBorderPill active={animate}>
            <span>Press → to step through</span>
            <span
              style={{
                width: 28,
                height: 28,
                borderRadius: 999,
                background: 'var(--osd-accent)',
                color: '#0B0C0E',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 16,
                fontWeight: 700,
              }}
            >
              →
            </span>
          </MovingBorderPill>
        </div>
      </div>

      <div
        style={{
          ...rise(340),
          position: 'relative',
          zIndex: 2,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 24,
          background: 'rgba(255,255,255,0.92)',
          border: '1px solid #E5E7EB',
          borderRadius: 999,
          padding: '10px 28px 10px 10px',
          boxShadow: '0 8px 24px rgba(0,0,0,0.05)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <Pill bg="#0B0C0E" color="#FFFFFF">
            Core Loop →
          </Pill>
          <button
            type="button"
            onClick={() => setSelectedLoop('Plan')}
            style={{
              border: 'none',
              cursor: 'pointer',
              padding: '8px 16px',
              borderRadius: 999,
              fontSize: 18,
              fontWeight: 600,
              fontFamily: 'inherit',
              background: selectedLoop === 'Plan' ? 'var(--osd-accent)' : 'transparent',
              color: '#0B0C0E',
            }}
          >
            Plan
          </button>
          <button
            type="button"
            onClick={() => setSelectedLoop('Use Tools')}
            style={{
              border: 'none',
              cursor: 'pointer',
              padding: '8px 16px',
              borderRadius: 999,
              fontSize: 18,
              fontWeight: 600,
              fontFamily: 'inherit',
              background: selectedLoop === 'Use Tools' ? 'var(--osd-accent)' : 'transparent',
              color: '#0B0C0E',
            }}
          >
            Use Tools
          </button>
          <button
            type="button"
            onClick={() => setSelectedLoop('Remember')}
            style={{
              border: 'none',
              cursor: 'pointer',
              padding: '8px 16px',
              borderRadius: 999,
              fontSize: 18,
              fontWeight: 600,
              fontFamily: 'inherit',
              background: selectedLoop === 'Remember' ? 'var(--osd-accent)' : 'transparent',
              color: '#0B0C0E',
            }}
          >
            Remember
          </button>
          <button
            type="button"
            onClick={() => setSelectedLoop('Self-Correct')}
            style={{
              border: 'none',
              cursor: 'pointer',
              padding: '8px 16px',
              borderRadius: 999,
              fontSize: 18,
              fontWeight: 600,
              fontFamily: 'inherit',
              background: selectedLoop === 'Self-Correct' ? 'var(--osd-accent)' : 'transparent',
              color: '#0B0C0E',
            }}
          >
            Self-Correct
          </button>
        </div>
        <span style={{ fontSize: 18, fontWeight: 500, color: C.muted }}>
          {LOOP_DESCRIPTIONS[selectedLoop]}
        </span>
      </div>
    </div>
  );
};

CoverHero.transition = {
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

const WhyAutonomy: Page = () => {
  const animate = useIsActivePage();

  return (
    <div
      className="aic-deck"
      style={{
        width: '100%',
        height: '100%',
        background: 'var(--osd-bg)',
        color: 'var(--osd-text)',
        fontFamily: 'var(--osd-font-body)',
        padding: '46px 80px 64px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        boxSizing: 'border-box',
      }}
    >
      <TopNav active="WHY AGENTS" />

      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          marginTop: 28,
          marginBottom: 36,
        }}
      >
        <h2
          style={{
            fontFamily: 'var(--osd-font-display)',
            fontSize: 68,
            fontWeight: 500,
            lineHeight: 1.12,
            letterSpacing: '-0.03em',
            margin: 0,
            maxWidth: 960,
          }}
        >
          <TextGenerate text="Why autonomy is the" active={animate} startDelayMs={30} />
          <Highlight active={animate} delayMs={260}>
            missing
          </Highlight>{' '}
          <TextGenerate text="link" active={animate} startDelayMs={290} />
        </h2>
        <p
          style={{
            fontSize: 26,
            lineHeight: 1.4,
            color: C.muted,
            margin: 0,
            maxWidth: 520,
            textAlign: 'right',
          }}
        >
          <BaselineReveal active={animate} delayMs={240}>
            Traditional automation and single-turn prompts stall the moment real-world ambiguity
            hits.
          </BaselineReveal>
        </p>
      </div>

    <div
      style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr 1.12fr',
        gap: 24,
        flex: 1,
        minHeight: 0,
      }}
    >
      <Steps>
        <Step duration={260}>
          <TiltCard>
            <div
              style={{
                height: '100%',
                boxSizing: 'border-box',
                position: 'relative',
                borderRadius: 'var(--osd-radius)',
                overflow: 'hidden',
                background: C.obsidian,
                color: '#FFFFFF',
                padding: 42,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <img
                src={obsidianWave}
                alt=""
                style={{
                  position: 'absolute',
                  inset: 0,
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  opacity: 0.72,
                  pointerEvents: 'none',
                }}
              />
              <div
                style={{
                  position: 'relative',
                  zIndex: 2,
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <CircleBadge bg="#FFFFFF" color="#0B0C0E" size={46}>
                  1
                </CircleBadge>
                <Pill bg="rgba(255,255,255,0.14)" color="#FFFFFF">
                  Single-Turn LLM
                </Pill>
              </div>
              <div style={{ position: 'relative', zIndex: 2 }}>
                <h3 style={{ fontSize: 38, fontWeight: 500, lineHeight: 1.2, margin: '0 0 18px' }}>
                  Chatbots stop at text generation
                </h3>
                <p style={{ fontSize: 25, lineHeight: 1.42, color: '#D1D5DB', margin: 0 }}>
                  They answer questions in isolation without checking live state, calling APIs, or
                  verifying outcomes.
                </p>
              </div>
            </div>
          </TiltCard>
        </Step>

        <Step duration={260}>
          <TiltCard>
            <div
              style={{
                height: '100%',
                boxSizing: 'border-box',
                borderRadius: 'var(--osd-radius)',
                background: C.mist,
                color: '#0B0C0E',
                padding: 42,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <CircleBadge bg="#0B0C0E" color="#FFFFFF" size={46}>
                  2
                </CircleBadge>
                <Pill bg="#FFFFFF" color="#0B0C0E">
                  Rigid Scripts / RPA
                </Pill>
              </div>
              <div>
                <h3 style={{ fontSize: 38, fontWeight: 500, lineHeight: 1.2, margin: '0 0 18px' }}>
                  Brittle rules break on edge cases
                </h3>
                <p style={{ fontSize: 25, lineHeight: 1.42, color: C.muted, margin: 0 }}>
                  If a schema shifts or an unexpected error appears, hardcoded branches halt until a
                  human intervenes.
                </p>
              </div>
            </div>
          </TiltCard>
        </Step>

        <Step duration={280}>
          <TiltCard>
            <div
              style={{
                height: '100%',
                boxSizing: 'border-box',
                position: 'relative',
                borderRadius: 'var(--osd-radius)',
                overflow: 'hidden',
                background: 'var(--osd-accent)',
                color: '#0B0C0E',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div style={{ position: 'relative', height: 250, overflow: 'hidden' }}>
                <img
                  src={limeWave}
                  alt="Abstract flowing lime glass waves"
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                />
                <div style={{ position: 'absolute', top: 28, right: 28 }}>
                  <CircleBadge bg="#FFFFFF" color="#0B0C0E" size={48}>
                    ↗
                  </CircleBadge>
                </div>
                <div style={{ position: 'absolute', top: 28, left: 28 }}>
                  <Pill bg="#0B0C0E" color="#C7F938">
                    Agentic AI
                  </Pill>
                </div>
              </div>

              <div
                style={{
                  padding: '32px 42px 42px',
                  flex: 1,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'flex-end',
                }}
              >
                <h3 style={{ fontSize: 40, fontWeight: 600, lineHeight: 1.18, margin: '0 0 16px' }}>
                  Adaptive goal execution
                </h3>
                <p
                  style={{
                    fontSize: 25,
                    fontWeight: 500,
                    lineHeight: 1.4,
                    color: '#1A2405',
                    margin: 0,
                  }}
                >
                Agents observe feedback, choose tools dynamically, and iterate until the objective
                is verified complete.
              </p>
            </div>
          </div>
        </TiltCard>
      </Step>
    </Steps>
  </div>
</div>
  );
};

const CORE_SIGNALS: Record<'reasoning' | 'memory' | 'tools' | 'reflection', string> = {
  reasoning: 'Reasoning → Decomposing objective into 4 ordered sub-tasks',
  memory: 'Memory → Loaded 3 prior traces + workspace SOP context',
  tools: 'Tools → Executing query_db() & sandbox_run() via MCP',
  reflection: 'Reflection → Output validated against schema (100% pass)',
};

const AgentAnatomy: Page = () => {
  const animate = useIsActivePage();
  const [activeNode, setActiveNode] = useState<'reasoning' | 'memory' | 'tools' | 'reflection'>('reasoning');

  return (
    <div
      className="aic-deck"
      style={{
        width: '100%',
        height: '100%',
        position: 'relative',
        overflow: 'hidden',
        background: C.obsidian,
        color: '#FFFFFF',
        fontFamily: 'var(--osd-font-body)',
        padding: '46px 80px 58px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        boxSizing: 'border-box',
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: -140,
          left: '50%',
          transform: 'translateX(-50%)',
          width: 1120,
          height: 440,
          background:
            'conic-gradient(from 180deg at 50% 0%, transparent 115deg, rgba(199,249,56,0.20) 180deg, transparent 245deg)',
          filter: 'blur(42px)',
          pointerEvents: 'none',
        }}
      />

      <TopNav active="ARCHITECTURE" dark />

      <div style={{ textAlign: 'center', marginTop: 18, position: 'relative', zIndex: 2 }}>
        <h2
          style={{
            fontFamily: 'var(--osd-font-display)',
            fontSize: 66,
            fontWeight: 500,
            lineHeight: 1.14,
            letterSpacing: '-0.03em',
            margin: 0,
            color: '#FFFFFF',
          }}
        >
          <TextGenerate text="An AI Agent driven by" active={animate} startDelayMs={40} />
          <Highlight active={animate} delayMs={280}>
            memory
          </Highlight>{' '}
          <TextGenerate text="and tool autonomy" active={animate} startDelayMs={300} />
        </h2>
      </div>

      <div
        style={{
          position: 'relative',
          display: 'grid',
          gridTemplateColumns: '1fr 560px 1fr',
          gap: 34,
          alignItems: 'center',
          flex: 1,
          marginTop: 28,
          zIndex: 2,
        }}
      >
        <svg
          viewBox="0 0 1760 600"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            pointerEvents: 'none',
            zIndex: 0,
          }}
        >
          <path d="M 555 155 C 600 155, 600 265, 630 265" fill="none" stroke="#24272D" strokeWidth="2.5" />
          <path
            d="M 555 155 C 600 155, 600 265, 630 265"
            fill="none"
            stroke="#C7F938"
            strokeWidth={activeNode === 'reasoning' ? '4' : '2.5'}
            strokeLinecap="round"
            strokeDasharray="34 146"
            opacity={activeNode === 'reasoning' ? 1 : 0.4}
            style={{ animation: animate ? 'aic-beam-flow 2s linear infinite' : undefined }}
          />

          <path d="M 555 445 C 600 445, 600 335, 630 335" fill="none" stroke="#24272D" strokeWidth="2.5" />
          <path
            d="M 555 445 C 600 445, 600 335, 630 335"
            fill="none"
            stroke="#C7F938"
            strokeWidth={activeNode === 'memory' ? '4' : '2.5'}
            strokeLinecap="round"
            strokeDasharray="34 146"
            opacity={activeNode === 'memory' ? 1 : 0.4}
            style={{ animation: animate ? 'aic-beam-flow 2.3s linear infinite' : undefined }}
          />

          <path d="M 1130 265 C 1160 265, 1160 155, 1205 155" fill="none" stroke="#24272D" strokeWidth="2.5" />
          <path
            d="M 1130 265 C 1160 265, 1160 155, 1205 155"
            fill="none"
            stroke="#C7F938"
            strokeWidth={activeNode === 'tools' ? '4' : '2.5'}
            strokeLinecap="round"
            strokeDasharray="34 146"
            opacity={activeNode === 'tools' ? 1 : 0.4}
            style={{ animation: animate ? 'aic-beam-flow 1.9s linear infinite' : undefined }}
          />

          <path d="M 1130 335 C 1160 335, 1160 445, 1205 445" fill="none" stroke="#24272D" strokeWidth="2.5" />
          <path
            d="M 1130 335 C 1160 335, 1160 445, 1205 445"
            fill="none"
            stroke="#C7F938"
            strokeWidth={activeNode === 'reflection' ? '4' : '2.5'}
            strokeLinecap="round"
            strokeDasharray="34 146"
            opacity={activeNode === 'reflection' ? 1 : 0.4}
            style={{ animation: animate ? 'aic-beam-flow 2.1s linear infinite' : undefined }}
          />
        </svg>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 24, position: 'relative', zIndex: 2 }}>
          <Steps>
            <Step duration={260}>
              <SpotlightCard
                className="aic-card-btn"
                glow="rgba(199, 249, 56, 0.24)"
                onClick={() => setActiveNode('reasoning')}
                style={{
                  background: '#FFFFFF',
                  color: '#0B0C0E',
                  borderRadius: 28,
                  padding: 34,
                  border:
                    activeNode === 'reasoning' ? '3px solid #C7F938' : '3px solid transparent',
                  boxShadow:
                    activeNode === 'reasoning' ? '0 0 0 6px rgba(199,249,56,0.16)' : 'none',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: 18,
                  }}
                >
                  <CircleBadge bg="#0B0C0E" color="#C7F938" size={40}>
                    ✓
                  </CircleBadge>
                  <Pill bg={C.mist} color="#0B0C0E">
                    Click to inspect
                  </Pill>
                </div>
                <div>
                  <div style={{ fontSize: 30, fontWeight: 600, marginBottom: 10 }}>
                    Reasoning Core
                  </div>
                  <p style={{ fontSize: 23, lineHeight: 1.4, color: C.muted, margin: 0 }}>
                    Breaks open-ended goals into ordered sub-tasks and decides the next best action.
                  </p>
                </div>
              </SpotlightCard>
            </Step>

            <Step duration={260}>
              <SpotlightCard
                className="aic-card-btn"
                glow="rgba(199, 249, 56, 0.20)"
                onClick={() => setActiveNode('memory')}
                style={{
                  background: C.charcoal,
                  border:
                    activeNode === 'memory'
                      ? '2px solid #C7F938'
                      : `2px solid ${C.charcoalBorder}`,
                  boxShadow:
                    activeNode === 'memory' ? '0 0 0 6px rgba(199,249,56,0.14)' : 'none',
                  color: '#FFFFFF',
                  borderRadius: 28,
                  padding: 34,
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: 18,
                  }}
                >
                  <Pill bg="#1F2329" color="#C7F938">
                    Short + Long Term
                  </Pill>
                </div>
                <div>
                  <div style={{ fontSize: 30, fontWeight: 600, marginBottom: 10 }}>
                    Context & Memory
                  </div>
                  <p style={{ fontSize: 23, lineHeight: 1.4, color: C.mutedDark, margin: 0 }}>
                    Learns from documents, SOPs, conversation state, and past execution traces.
                  </p>
                </div>
              </SpotlightCard>
            </Step>
          </Steps>
        </div>

        <div
          style={{
            height: 580,
            borderRadius: 34,
            overflow: 'hidden',
            position: 'relative',
            zIndex: 2,
            border: '1px solid #262A32',
            background: '#050607',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <div
            style={{
              position: 'absolute',
              width: 340,
              height: 340,
              borderRadius: 999,
              background: 'radial-gradient(circle, rgba(199,249,56,0.28) 0%, transparent 70%)',
              pointerEvents: 'none',
              animation: animate ? 'aic-core-pulse 4.5s ease-in-out infinite' : undefined,
            }}
          />
          <img
            src={aiCore}
            alt="Autonomous AI Neural Core"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              display: 'block',
              position: 'relative',
              zIndex: 1,
            }}
          />
          <div
            style={{
              position: 'absolute',
              bottom: 22,
              left: 22,
              right: 22,
              zIndex: 2,
              background: 'rgba(11,12,14,0.88)',
              border: '1px solid rgba(199,249,56,0.4)',
              borderRadius: 999,
              padding: '12px 22px',
              fontSize: 16,
              fontWeight: 600,
              color: '#FFFFFF',
              textAlign: 'center',
            }}
          >
            {CORE_SIGNALS[activeNode]}
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 24, position: 'relative', zIndex: 2 }}>
          <Steps>
            <Step duration={260}>
              <SpotlightCard
                className="aic-card-btn"
                glow="rgba(199, 249, 56, 0.24)"
                onClick={() => setActiveNode('tools')}
                style={{
                  background: '#FFFFFF',
                  color: '#0B0C0E',
                  borderRadius: 28,
                  padding: 34,
                  border: activeNode === 'tools' ? '3px solid #C7F938' : '3px solid transparent',
                  boxShadow: activeNode === 'tools' ? '0 0 0 6px rgba(199,249,56,0.16)' : 'none',
                }}
              >
                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 20 }}>
                  <Pill bg="#0B0C0E" color="#FFFFFF">
                    APIs
                  </Pill>
                  <Pill bg="#0B0C0E" color="#FFFFFF">
                    Code
                  </Pill>
                  <Pill bg="#0B0C0E" color="#C7F938">
                    MCP
                  </Pill>
                </div>
                <div>
                  <div style={{ fontSize: 30, fontWeight: 600, marginBottom: 10 }}>
                    Connects & Acts
                  </div>
                  <p style={{ fontSize: 23, lineHeight: 1.4, color: C.muted, margin: 0 }}>
                    Calls external functions, queries databases, and runs code inside sandboxed tools.
                  </p>
                </div>
              </SpotlightCard>
            </Step>

            <Step duration={260}>
              <SpotlightCard
                className="aic-card-btn"
                glow="rgba(255, 255, 255, 0.35)"
                onClick={() => setActiveNode('reflection')}
                style={{
                  background: 'var(--osd-accent)',
                  color: '#0B0C0E',
                  borderRadius: 28,
                  padding: 34,
                  border:
                    activeNode === 'reflection' ? '3px solid #FFFFFF' : '3px solid transparent',
                  boxShadow:
                    activeNode === 'reflection' ? '0 0 0 6px rgba(255,255,255,0.22)' : 'none',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: 16,
                  }}
                >
                  <div style={{ fontSize: 30, fontWeight: 600 }}>Self-Reflection</div>
                  <CircleBadge bg="#FFFFFF" color="#0B0C0E" size={40}>
                    ✓
                  </CircleBadge>
                </div>
                <p
                  style={{
                    fontSize: 23,
                    fontWeight: 500,
                    lineHeight: 1.4,
                    color: '#1A2405',
                    margin: 0,
                  }}
                >
                  Critiques tool outputs, detects errors, and retries cleanly within safety
                  guardrails.
                </p>
              </SpotlightCard>
            </Step>
          </Steps>
        </div>
      </div>
    </div>
  );
};

const RealWorldImpact: Page = () => {
  const animate = useIsActivePage();

  return (
    <div
      className="aic-deck"
      style={{
        width: '100%',
        height: '100%',
        background: 'var(--osd-bg)',
        color: 'var(--osd-text)',
        fontFamily: 'var(--osd-font-body)',
        padding: '46px 80px 60px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        boxSizing: 'border-box',
      }}
    >
      <TopNav active="IMPACT" />

      <h2
        style={{
          fontFamily: 'var(--osd-font-display)',
          fontSize: 64,
          fontWeight: 500,
          lineHeight: 1.12,
          letterSpacing: '-0.03em',
          margin: '26px 0 32px',
          maxWidth: 1120,
        }}
      >
        <TextGenerate text="Built for" active={animate} startDelayMs={30} />
        <Highlight active={animate} delayMs={180}>
          complex
        </Highlight>{' '}
        <TextGenerate text="workflows across every discipline" active={animate} startDelayMs={200} />
      </h2>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gridTemplateRows: '1fr 1fr',
          gap: 20,
          flex: 1,
          minHeight: 0,
        }}
      >
        <Steps>
          <PhotoTile src={bwArchitecture} alt="Minimalist monochrome glass architecture" active={animate} />
          <Step duration={240}>
            <StatTile metric="10×" label="faster research, coding & synthesis cycles" lime />
          </Step>
          <Step duration={240}>
            <StatTile metric="4 Core" label="primitives: Plan, Tools, Memory & Evals" />
          </Step>
          <PhotoTile src={bwHardware} alt="Monochrome AI server hardware macro" active={animate} />

        <Step duration={240}>
          <StatTile metric="24/7" label="continuous background workflow execution" />
        </Step>
        <div style={{ height: '100%', borderRadius: 28, overflow: 'hidden', position: 'relative' }}>
          <img
            src={limeWave}
            alt="Sculpted lime wave"
            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
          />
          <div style={{ position: 'absolute', top: 22, right: 22 }}>
            <CircleBadge bg="#FFFFFF" color="#0B0C0E" size={40}>
              ↗
            </CircleBadge>
          </div>
        </div>
        <Step duration={240}>
          <StatTile metric="85%" label="routine multi-step tasks automated end-to-end" />
        </Step>
        <Step duration={260}>
          <SpotlightCard
            glow="rgba(199, 249, 56, 0.22)"
            style={{
              height: '100%',
              boxSizing: 'border-box',
              background: C.obsidian,
              color: '#FFFFFF',
              borderRadius: 28,
              padding: '30px 30px',
            }}
          >
            <div style={{ fontSize: 22, fontWeight: 500, color: '#9CA3AF' }}>Core Patterns</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              <Pill bg="#C7F938" color="#0B0C0E">
                ReAct Loop
              </Pill>
              <Pill bg="#1D2026" color="#FFFFFF">
                Tool Calling
              </Pill>
              <Pill bg="#1D2026" color="#FFFFFF">
                Multi-Agent
              </Pill>
              <Pill bg="#C7F938" color="#0B0C0E">
                Guardrails
              </Pill>
            </div>
          </SpotlightCard>
        </Step>
      </Steps>
    </div>
  </div>
  );
};

const CYCLE_TRACES = [
  {
    step: '1. Observe',
    trace: 'Input: "Audit Q3 cloud spend & flag spikes > 20%"',
  },
  {
    step: '2. Reason',
    trace: 'Plan: Fetch billing CSV → group by service → detect outliers',
  },
  {
    step: '3. Act',
    trace: 'Tool: sql_query("SELECT service, delta FROM q3_spend")',
  },
  {
    step: '4. Verify',
    trace: 'Check: 3 anomalies confirmed · report formatted ✓',
  },
] as const;

const BuildRoadmap: Page = () => {
  const animate = useIsActivePage();
  const [cycleIndex, setCycleIndex] = useState(0);
  const progressWidth = ((cycleIndex + 1) / CYCLE_TRACES.length) * 100;

  return (
    <div
      className="aic-deck"
      style={{
        width: '100%',
        height: '100%',
        background: 'var(--osd-bg)',
        color: 'var(--osd-text)',
        fontFamily: 'var(--osd-font-body)',
        padding: '46px 80px 60px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        boxSizing: 'border-box',
      }}
    >
      <TopNav active="BUILD LAB" />

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr 1fr',
          gap: 24,
          flex: 1,
          marginTop: 34,
          alignItems: 'end',
        }}
      >
        <Steps>
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              height: '100%',
              justifyContent: 'space-between',
            }}
          >
            <h2
              style={{
                fontFamily: 'var(--osd-font-display)',
                fontSize: 64,
                fontWeight: 500,
                lineHeight: 1.1,
                letterSpacing: '-0.03em',
                margin: 0,
              }}
            >
              <TextGenerate text="From prompt to" active={animate} startDelayMs={30} />
              <Highlight active={animate} delayMs={210}>
                agent
              </Highlight>{' '}
              <TextGenerate text="in three steps" active={animate} startDelayMs={240} />
            </h2>

            <SpotlightCard
              glow="rgba(255, 255, 255, 0.34)"
              style={{
                background: 'var(--osd-accent)',
                color: '#0B0C0E',
                borderRadius: 'var(--osd-radius)',
                padding: 40,
                height: 440,
                boxSizing: 'border-box',
              }}
            >
              <div>
                <div style={{ fontSize: 34, fontWeight: 600, marginBottom: 16 }}>
                  Define Goal & Tools
                </div>
                <p
                  style={{
                    fontSize: 25,
                    fontWeight: 500,
                    lineHeight: 1.42,
                    color: '#1A2405',
                    margin: 0,
                  }}
                >
                  Write a crisp system prompt and declare typed function schemas for every external
                  action the agent can invoke.
                </p>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Pill bg="#0B0C0E" color="#FFFFFF">
                  Schemas + Specs
                </Pill>
                <CircleBadge bg="#0B0C0E" color="#FFFFFF" size={44}>
                  1
                </CircleBadge>
              </div>
            </SpotlightCard>
          </div>

          <Step duration={280}>
            <div
              style={{
                background: C.mist,
                color: '#0B0C0E',
                borderRadius: 'var(--osd-radius)',
                padding: 40,
                height: 670,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                boxSizing: 'border-box',
              }}
            >
              <div>
                <div style={{ fontSize: 34, fontWeight: 600, marginBottom: 16 }}>
                  Wire the Loop & Memory
                </div>
                <p style={{ fontSize: 25, lineHeight: 1.44, color: C.muted, margin: 0 }}>
                  Connect the ReAct reasoning loop so the model inspects tool results, updates its
                  scratchpad, and retrieves context.
                </p>
              </div>

              <div
                style={{
                  background: '#FFFFFF',
                  borderRadius: 22,
                  padding: 24,
                  border: `1px solid ${C.border}`,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 14,
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}
                >
                  <span
                    style={{
                      fontSize: 14,
                      fontWeight: 700,
                      letterSpacing: '0.08em',
                      color: C.muted,
                    }}
                  >
                    INTERACTIVE TRACE
                  </span>
                  <button
                    type="button"
                    onClick={() => setCycleIndex((i) => (i + 1) % CYCLE_TRACES.length)}
                    style={{
                      border: 'none',
                      cursor: 'pointer',
                      background: '#0B0C0E',
                      color: '#C7F938',
                      borderRadius: 999,
                      padding: '6px 14px',
                      fontSize: 14,
                      fontWeight: 600,
                      fontFamily: 'inherit',
                    }}
                  >
                    Next Beat →
                  </button>
                </div>

                <div
                  style={{
                    height: 5,
                    borderRadius: 999,
                    background: '#EAECEF',
                    overflow: 'hidden',
                  }}
                >
                  <div
                    style={{
                      height: '100%',
                      width: `${progressWidth}%`,
                      background: 'linear-gradient(90deg, #0B0C0E 0%, #8FD41A 60%, #C7F938 100%)',
                      borderRadius: 999,
                      transition: 'width 260ms cubic-bezier(0, 0, 0.2, 1)',
                    }}
                  />
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  <button
                    type="button"
                    onClick={() => setCycleIndex(0)}
                    style={{
                      border: 'none',
                      cursor: 'pointer',
                      padding: '7px 14px',
                      borderRadius: 999,
                      fontSize: 16,
                      fontWeight: 600,
                      fontFamily: 'inherit',
                      background: cycleIndex === 0 ? '#0B0C0E' : C.mist,
                      color: cycleIndex === 0 ? '#C7F938' : '#0B0C0E',
                    }}
                  >
                    1. Observe
                  </button>
                  <button
                    type="button"
                    onClick={() => setCycleIndex(1)}
                    style={{
                      border: 'none',
                      cursor: 'pointer',
                      padding: '7px 14px',
                      borderRadius: 999,
                      fontSize: 16,
                      fontWeight: 600,
                      fontFamily: 'inherit',
                      background: cycleIndex === 1 ? '#0B0C0E' : C.mist,
                      color: cycleIndex === 1 ? '#C7F938' : '#0B0C0E',
                    }}
                  >
                    2. Reason
                  </button>
                  <button
                    type="button"
                    onClick={() => setCycleIndex(2)}
                    style={{
                      border: 'none',
                      cursor: 'pointer',
                      padding: '7px 14px',
                      borderRadius: 999,
                      fontSize: 16,
                      fontWeight: 600,
                      fontFamily: 'inherit',
                      background: cycleIndex === 2 ? '#0B0C0E' : C.mist,
                      color: cycleIndex === 2 ? '#C7F938' : '#0B0C0E',
                    }}
                  >
                    3. Act
                  </button>
                  <button
                    type="button"
                    onClick={() => setCycleIndex(3)}
                    style={{
                      border: 'none',
                      cursor: 'pointer',
                      padding: '7px 14px',
                      borderRadius: 999,
                      fontSize: 16,
                      fontWeight: 600,
                      fontFamily: 'inherit',
                      background: cycleIndex === 3 ? '#0B0C0E' : C.mist,
                      color: cycleIndex === 3 ? '#C7F938' : '#0B0C0E',
                    }}
                  >
                    4. Verify
                  </button>
                </div>

                <div
                  key={cycleIndex}
                  style={{
                    background: '#F7F8FA',
                    borderRadius: 14,
                    padding: '12px 16px',
                    fontSize: 17,
                    fontWeight: 500,
                    color: '#111827',
                    lineHeight: 1.35,
                    animation: animate ? `aic-fade-up 240ms ${EASE_OUT} both` : undefined,
                  }}
                >
                  {CYCLE_TRACES[cycleIndex].trace}
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Pill bg="#FFFFFF" color="#0B0C0E">
                  ReAct + RAG
                </Pill>
                <CircleBadge bg="#0B0C0E" color="#FFFFFF" size={44}>
                  2
                </CircleBadge>
              </div>
            </div>
          </Step>

          <Step duration={280}>
            <SpotlightCard
              glow="rgba(199, 249, 56, 0.22)"
              style={{
                background: C.obsidian,
                color: '#FFFFFF',
                borderRadius: 'var(--osd-radius)',
                padding: 40,
                height: '100%',
                boxSizing: 'border-box',
              }}
            >
              <img
                src={obsidianWave}
                alt=""
                style={{
                  position: 'absolute',
                  inset: -40,
                  width: 'calc(100% + 80px)',
                  height: 'calc(100% + 80px)',
                  objectFit: 'cover',
                  opacity: 0.56,
                  pointerEvents: 'none',
                  zIndex: -1,
                }}
              />
              <div>
                <div style={{ fontSize: 34, fontWeight: 600, marginBottom: 16 }}>
                  Evaluate & Guardrail
                </div>
                <p style={{ fontSize: 25, lineHeight: 1.44, color: '#D1D5DB', margin: 0 }}>
                  Instrument every step with trace logs, permission boundaries, human-in-the-loop
                  approvals, and automated eval suites before shipping to production.
                </p>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                <Pill bg="#C7F938" color="#0B0C0E">
                  Trace Logs
                </Pill>
                <Pill bg="#1E2228" color="#FFFFFF">
                  Automated Evals
                </Pill>
                <Pill bg="#1E2228" color="#FFFFFF">
                  Human Approval
                </Pill>
                <Pill bg="#C7F938" color="#0B0C0E">
                  Safe Sandboxes
                </Pill>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Pill bg="rgba(255,255,255,0.14)" color="#FFFFFF">
                  Production Ready
                </Pill>
                <CircleBadge bg="#FFFFFF" color="#0B0C0E" size={44}>
                  3
                </CircleBadge>
              </div>
            </SpotlightCard>
          </Step>
        </Steps>
      </div>
    </div>
  );
};

export const notes: (string | undefined)[] = [
  'Welcome everyone to Module 1 of our Agentic AI class. Click any pill in the bottom Core Loop bar to preview what each stage does before we press right-arrow to advance.',
  'Step through each column with right-arrow: first why chatbots stall at text, second why brittle RPA breaks on edge cases, and third how Agentic AI closes the gap with adaptive goal execution.',
  'Press right-arrow to assemble the four pillars around the AI Core one by one. Click any card live during Q&A to illuminate its live signal beam and runtime readout underneath the core.',
  'Press right-arrow to reveal each impact metric across the bento grid—10x synthesis speed, 4 core primitives, 24/7 execution, 85% automation, and the core architectural patterns.',
  'Step through the 3-stage lab roadmap, and click Next Beat inside Stage 2 to walk students live through an Observe → Reason → Act → Verify execution trace.',
];

export const meta: SlideMeta = {
  title: 'Agentic AI Class',
  theme: 'lime-obsidian-bento',
  createdAt: '2026-12-27T12:36:40.567Z',
};

export default [
  CoverHero,
  WhyAutonomy,
  AgentAnatomy,
  RealWorldImpact,
  BuildRoadmap,
] satisfies Page[];
