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
import { useState } from 'react';
import agentBrain from './assets/agent-brain-visual.jpg';
import cardCode from './assets/card-code-agent.jpg';
import cardOps from './assets/card-ops-agent.jpg';
import cardResearch from './assets/card-research-agent.jpg';
import limeAsterisk from './assets/lime-asterisk-3d.jpg';
import ribbonCover from './assets/ribbon-3d-cover.jpg';

const FONT_HREF =
  'https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap';
const FONT_LINK_ID = 'osd-webfont-agentic-ai-visual';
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

const STYLE_ID = 'osd-styles-agentic-ai-visual';
const MOTION_CSS = `
@keyframes aiv-word-in {
  from { opacity: 0; filter: blur(10px); transform: translateY(8px); }
  to   { opacity: 1; filter: blur(0);    transform: translateY(0); }
}
@keyframes aiv-baseline {
  from { opacity: 0; transform: translateY(105%); }
  to   { opacity: 1; transform: translateY(0); }
}
@keyframes aiv-breathe {
  0%, 100% { transform: scale(1) translateY(0); }
  50%      { transform: scale(1.035) translateY(-6px); }
}
@keyframes aiv-wave-flow {
  from { stroke-dashoffset: 260; }
  to   { stroke-dashoffset: 0; }
}
@keyframes aiv-spin {
  to { transform: rotate(360deg); }
}
.aiv-deck [data-osd-step] {
  height: 100%;
  transition: opacity 320ms cubic-bezier(0.22, 1, 0.36, 1), transform 380ms cubic-bezier(0.22, 1, 0.36, 1) !important;
}
.aiv-deck [data-osd-step="pending"] {
  transform: translateY(16px) scale(0.98);
}
.aiv-deck [data-osd-step="revealed"] {
  transform: translateY(0) scale(1);
}
.aiv-node-btn {
  transition: transform 200ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 200ms ease, background 200ms ease;
  cursor: pointer;
}
.aiv-node-btn:hover {
  transform: translateY(-4px) scale(1.06);
}
@media (prefers-reduced-motion: reduce) {
  .aiv-deck * {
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
  palette: { bg: '#090B08', text: '#FFFFFF', accent: '#B5E550' },
  fonts: {
    display: '"Syne", "Plus Jakarta Sans", system-ui, sans-serif',
    body: '"Plus Jakarta Sans", system-ui, sans-serif',
  },
  typeScale: { hero: 146, body: 30 },
  radius: 24,
};

const K = {
  obsidian: '#090B08',
  panel: '#121510',
  border: '#23291E',
  lime: '#B5E550',
  limeSoft: 'rgba(181, 229, 80, 0.14)',
  muted: '#8B9482',
  inkDark: '#0D0F0C',
};

const Asterisk = ({ size = 28, color = K.lime }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none" style={{ flexShrink: 0 }}>
    <rect x="14" y="2" width="4" height="28" rx="2" fill={color} />
    <rect x="2" y="14" width="28" height="4" rx="2" fill={color} />
    <rect
      x="14"
      y="2"
      width="4"
      height="28"
      rx="2"
      fill={color}
      transform="rotate(45 16 16)"
    />
    <rect
      x="14"
      y="2"
      width="4"
      height="28"
      rx="2"
      fill={color}
      transform="rotate(-45 16 16)"
    />
  </svg>
);

const TextGenerate = ({
  text,
  active,
  startDelayMs = 40,
  staggerMs = 55,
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
          marginRight: '0.24em',
          animation: active
            ? `aiv-word-in 420ms ${EASE_OUT} ${startDelayMs + i * staggerMs}ms both`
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
  delayMs = 200,
}: {
  children: React.ReactNode;
  active: boolean;
  delayMs?: number;
}) => (
  <span style={{ display: 'inline-block', overflow: 'hidden', verticalAlign: 'bottom' }}>
    <span
      style={{
        display: 'inline-block',
        animation: active ? `aiv-baseline 480ms ${EASE_OUT} ${delayMs}ms both` : undefined,
      }}
    >
      {children}
    </span>
  </span>
);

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
        transition: 'transform 180ms cubic-bezier(0.22, 1, 0.36, 1)',
        willChange: 'transform',
        ...style,
      }}
    >
      {children}
    </div>
  );
};

const MovingBorderButton = ({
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
    }}
  >
    <div
      style={{
        position: 'absolute',
        inset: -120,
        background:
          'conic-gradient(from 0deg, transparent 0deg, transparent 275deg, #B5E550 335deg, transparent 360deg)',
        animation: active ? 'aiv-spin 3s linear infinite' : undefined,
      }}
    />
    <div
      style={{
        position: 'relative',
        zIndex: 1,
        background: K.lime,
        color: K.inkDark,
        padding: '18px 38px',
        borderRadius: 999,
        fontSize: 22,
        fontWeight: 700,
        letterSpacing: '0.04em',
        display: 'inline-flex',
        alignItems: 'center',
        gap: 14,
      }}
    >
      {children}
    </div>
  </div>
);

const PageBadge = ({ dark = true }: { dark?: boolean }) => {
  const { current, total } = useSlidePageNumber();
  return (
    <div
      style={{
        position: 'absolute',
        top: 52,
        right: 84,
        fontSize: 16,
        fontWeight: 600,
        letterSpacing: '0.12em',
        fontVariantNumeric: 'tabular-nums',
        color: dark ? K.muted : 'rgba(13,15,12,0.55)',
        zIndex: 5,
      }}
    >
      {String(current).padStart(2, '0')} / {String(total).padStart(2, '0')}
    </div>
  );
};

const SectionHeader = ({
  num,
  title,
  dark = true,
  active,
}: {
  num: string;
  title: string;
  dark?: boolean;
  active: boolean;
}) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
    <div
      style={{
        fontFamily: 'var(--osd-font-display)',
        fontSize: 54,
        fontWeight: 700,
        lineHeight: 1,
        color: dark ? 'rgba(181,229,80,0.42)' : 'rgba(13,15,12,0.30)',
        fontVariantNumeric: 'tabular-nums',
      }}
    >
      {num}
    </div>
    <h2
      style={{
        fontFamily: 'var(--osd-font-display)',
        fontSize: 60,
        fontWeight: 700,
        lineHeight: 1.05,
        letterSpacing: '-0.02em',
        margin: 0,
        color: dark ? '#FFFFFF' : K.inkDark,
      }}
    >
      <TextGenerate text={title} active={active} startDelayMs={30} staggerMs={50} />
    </h2>
    <div style={{ marginTop: 6 }}>
      <Asterisk size={26} color={dark ? K.lime : K.inkDark} />
    </div>
  </div>
);

const CoverSculpture: Page = () => {
  const animate = useIsActivePage();

  return (
    <div
      className="aiv-deck"
      style={{
        width: '100%',
        height: '100%',
        position: 'relative',
        overflow: 'hidden',
        background: 'var(--osd-bg)',
        color: 'var(--osd-text)',
        fontFamily: 'var(--osd-font-body)',
        padding: '64px 96px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        boxSizing: 'border-box',
      }}
    >
      <PageBadge />

      <img
        src={ribbonCover}
        alt="3D sculpted olive-lime metallic ribbon"
        style={{
          position: 'absolute',
          right: 40,
          top: -30,
          width: 980,
          height: 1140,
          objectFit: 'cover',
          pointerEvents: 'none',
          animation: animate ? 'aiv-breathe 14s ease-in-out infinite' : undefined,
        }}
      />

      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(90deg, #090B08 0%, #090B08 42%, rgba(9,11,8,0.18) 68%, rgba(9,11,8,0.05) 100%)',
          pointerEvents: 'none',
        }}
      />

      <div
        style={{
          position: 'relative',
          zIndex: 2,
          display: 'flex',
          alignItems: 'center',
          gap: 14,
          fontSize: 22,
          fontWeight: 600,
          letterSpacing: '0.02em',
        }}
      >
        <span>AGENTIC LAB</span>
        <Asterisk size={22} />
      </div>

      <div style={{ position: 'relative', zIndex: 2, maxWidth: 960 }}>
        <h1
          style={{
            fontFamily: 'var(--osd-font-display)',
            fontSize: 'var(--osd-size-hero)',
            fontWeight: 800,
            lineHeight: 0.94,
            letterSpacing: '-0.03em',
            margin: 0,
          }}
        >
          <span style={{ display: 'block', color: '#FFFFFF' }}>
            <TextGenerate text="AGENTIC" active={animate} startDelayMs={60} />
          </span>
          <span style={{ display: 'block', color: 'var(--osd-accent)' }}>
            <TextGenerate text="AI CLASS" active={animate} startDelayMs={180} />
          </span>
        </h1>

        <div
          style={{
            marginTop: 32,
            fontSize: 28,
            fontWeight: 500,
            letterSpacing: '0.18em',
            color: '#D5DDD0',
          }}
        >
          <BaselineReveal active={animate} delayMs={300}>
            AUTONOMOUS SYSTEMS
          </BaselineReveal>
        </div>
      </div>

      <div
        style={{
          position: 'relative',
          zIndex: 2,
          display: 'flex',
          alignItems: 'center',
          gap: 44,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, fontSize: 22, color: K.muted }}>
          <span style={{ color: K.lime, fontWeight: 700 }}>↗</span>
          <span>Think. Act. Verify.</span>
        </div>
        <div style={{ fontSize: 20, fontWeight: 600, letterSpacing: '0.14em', color: '#5D6656' }}>
          MODULE 01 — 2026
        </div>
      </div>
    </div>
  );
};

CoverSculpture.transition = {
  duration: 300,
  exit: { duration: 300, easing: EASE_IN, keyframes: HOLD },
  enter: {
    duration: 300,
    easing: EASE_OUT,
    keyframes: [
      { opacity: 0, transform: 'scale(0.985)', filter: 'blur(4px)' },
      { opacity: 1, transform: 'scale(1)', filter: 'blur(0)' },
    ],
  },
};

const PillarCell = ({
  icon,
  title,
  sub,
}: {
  icon: string;
  title: string;
  sub: string;
}) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
    <div
      style={{
        width: 48,
        height: 48,
        borderRadius: 999,
        background: K.limeSoft,
        border: `1.5px solid ${K.lime}`,
        color: K.lime,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: 22,
        fontWeight: 700,
        flexShrink: 0,
      }}
    >
      {icon}
    </div>
    <div>
      <div style={{ fontSize: 19, fontWeight: 700, letterSpacing: '0.08em', color: '#FFFFFF' }}>
        {title}
      </div>
      <div style={{ fontSize: 18, color: K.muted, marginTop: 4 }}>{sub}</div>
    </div>
  </div>
);

const WhatIsAnAgent: Page = () => {
  const animate = useIsActivePage();

  return (
    <div
      className="aiv-deck"
      style={{
        width: '100%',
        height: '100%',
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        fontFamily: 'var(--osd-font-body)',
        background: K.obsidian,
        boxSizing: 'border-box',
      }}
    >
      <PageBadge dark={false} />

      <div
        style={{
          flex: 1,
          background: 'linear-gradient(135deg, #C7F065 0%, #B5E550 55%, #9ED13B 100%)',
          color: K.inkDark,
          padding: '64px 96px 56px',
          display: 'grid',
          gridTemplateColumns: '1fr 780px',
          gap: 64,
          alignItems: 'center',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
          <SectionHeader num="01" title="WHAT IS AN AGENT" dark={false} active={animate} />
          <p
            style={{
              fontSize: 38,
              fontWeight: 500,
              lineHeight: 1.32,
              letterSpacing: '-0.02em',
              margin: 0,
              maxWidth: 740,
            }}
          >
            <BaselineReveal active={animate} delayMs={240}>
              An AI that sees a goal, chooses tools, and finishes the job on its own.
            </BaselineReveal>
          </p>
        </div>

        <TiltCard>
          <div
            style={{
              height: 590,
              borderRadius: 'var(--osd-radius)',
              overflow: 'hidden',
              background: '#0C0F0B',
              boxShadow: '0 28px 64px rgba(10,14,7,0.28)',
              position: 'relative',
            }}
          >
            <img
              src={agentBrain}
              alt="3D sculptural AI agent core with orbiting lime glass rings"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                display: 'block',
                animation: animate ? 'aiv-breathe 12s ease-in-out infinite' : undefined,
              }}
            />
          </div>
        </TiltCard>
      </div>

      <div
        style={{
          height: 220,
          background: K.obsidian,
          padding: '0 96px',
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: 32,
          alignItems: 'center',
        }}
      >
        <Steps>
          <Step duration={240}>
            <PillarCell icon="◎" title="GOAL" sub="Understands intent" />
          </Step>
          <Step duration={240}>
            <PillarCell icon="⌘" title="TOOLS" sub="Calls live APIs" />
          </Step>
          <Step duration={240}>
            <PillarCell icon="◈" title="MEMORY" sub="Retains context" />
          </Step>
          <Step duration={240}>
            <PillarCell icon="✓" title="VERIFY" sub="Checks every result" />
          </Step>
        </Steps>
      </div>
    </div>
  );
};

const LOOP_NODES = [
  {
    num: '01',
    title: 'OBSERVE',
    sub: 'Reads task & state',
    signal: 'Input: "Fix failing checkout test"',
    icon: '◎',
  },
  {
    num: '02',
    title: 'PLAN',
    sub: 'Splits into steps',
    signal: 'Plan: Read error → inspect diff → patch',
    icon: '✦',
  },
  {
    num: '03',
    title: 'ACT',
    sub: 'Runs real tools',
    signal: 'Tool: edit_file() + run_tests()',
    icon: '⚡',
  },
  {
    num: '04',
    title: 'VERIFY',
    sub: 'Confirms outcome',
    signal: 'Result: 18/18 tests passing ✓',
    icon: '✓',
  },
] as const;

const TheAgentLoop: Page = () => {
  const animate = useIsActivePage();
  const [selected, setSelected] = useState(0);

  return (
    <div
      className="aiv-deck"
      style={{
        width: '100%',
        height: '100%',
        position: 'relative',
        overflow: 'hidden',
        background:
          'radial-gradient(ellipse 65% 55% at 72% 46%, rgba(181,229,80,0.14) 0%, rgba(9,11,8,0) 70%), #090B08',
        color: '#FFFFFF',
        fontFamily: 'var(--osd-font-body)',
        padding: '64px 96px 76px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        boxSizing: 'border-box',
      }}
    >
      <PageBadge />
      <SectionHeader num="02" title="THE AGENT LOOP" active={animate} />

      <div style={{ position: 'relative', flex: 1, display: 'flex', alignItems: 'center' }}>
        <svg
          viewBox="0 0 1728 240"
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: '50%',
            transform: 'translateY(-64%)',
            width: '100%',
            height: 240,
            pointerEvents: 'none',
          }}
        >
          <path
            d="M 0 130 C 220 40, 380 210, 620 120 C 860 30, 1020 210, 1280 120 C 1480 50, 1600 160, 1728 110"
            fill="none"
            stroke="rgba(181,229,80,0.22)"
            strokeWidth="3"
          />
          <path
            d="M 0 130 C 220 40, 380 210, 620 120 C 860 30, 1020 210, 1280 120 C 1480 50, 1600 160, 1728 110"
            fill="none"
            stroke="#B5E550"
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray="64 196"
            style={{ animation: animate ? 'aiv-wave-flow 3.2s linear infinite' : undefined }}
          />
        </svg>

        <div
          style={{
            position: 'relative',
            zIndex: 2,
            width: '100%',
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: 44,
            alignItems: 'start',
          }}
        >
          <Steps>
            <Step duration={260}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
                <button
                  type="button"
                  className="aiv-node-btn"
                  onClick={() => setSelected(0)}
                  style={{
                    width: 112,
                    height: 112,
                    borderRadius: 999,
                    background: selected === 0 ? K.lime : '#12160F',
                    color: selected === 0 ? K.inkDark : K.lime,
                    border: `2.5px solid ${K.lime}`,
                    boxShadow:
                      selected === 0
                        ? '0 0 42px rgba(181,229,80,0.45)'
                        : '0 0 22px rgba(181,229,80,0.16)',
                    fontSize: 42,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {LOOP_NODES[0].icon}
                </button>
                <div>
                  <div style={{ fontSize: 34, fontWeight: 700, color: K.lime }}>01</div>
                  <div style={{ fontSize: 28, fontWeight: 700, letterSpacing: '0.06em', marginTop: 6 }}>
                    {LOOP_NODES[0].title}
                  </div>
                  <div style={{ fontSize: 23, color: K.muted, marginTop: 8 }}>{LOOP_NODES[0].sub}</div>
                </div>
              </div>
            </Step>

            <Step duration={260}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
                <button
                  type="button"
                  className="aiv-node-btn"
                  onClick={() => setSelected(1)}
                  style={{
                    width: 112,
                    height: 112,
                    borderRadius: 999,
                    background: selected === 1 ? K.lime : '#12160F',
                    color: selected === 1 ? K.inkDark : K.lime,
                    border: `2.5px solid ${K.lime}`,
                    boxShadow:
                      selected === 1
                        ? '0 0 42px rgba(181,229,80,0.45)'
                        : '0 0 22px rgba(181,229,80,0.16)',
                    fontSize: 42,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {LOOP_NODES[1].icon}
                </button>
                <div>
                  <div style={{ fontSize: 34, fontWeight: 700, color: K.lime }}>02</div>
                  <div style={{ fontSize: 28, fontWeight: 700, letterSpacing: '0.06em', marginTop: 6 }}>
                    {LOOP_NODES[1].title}
                  </div>
                  <div style={{ fontSize: 23, color: K.muted, marginTop: 8 }}>{LOOP_NODES[1].sub}</div>
                </div>
              </div>
            </Step>

            <Step duration={260}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
                <button
                  type="button"
                  className="aiv-node-btn"
                  onClick={() => setSelected(2)}
                  style={{
                    width: 112,
                    height: 112,
                    borderRadius: 999,
                    background: selected === 2 ? K.lime : '#12160F',
                    color: selected === 2 ? K.inkDark : K.lime,
                    border: `2.5px solid ${K.lime}`,
                    boxShadow:
                      selected === 2
                        ? '0 0 42px rgba(181,229,80,0.45)'
                        : '0 0 22px rgba(181,229,80,0.16)',
                    fontSize: 42,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {LOOP_NODES[2].icon}
                </button>
                <div>
                  <div style={{ fontSize: 34, fontWeight: 700, color: K.lime }}>03</div>
                  <div style={{ fontSize: 28, fontWeight: 700, letterSpacing: '0.06em', marginTop: 6 }}>
                    {LOOP_NODES[2].title}
                  </div>
                  <div style={{ fontSize: 23, color: K.muted, marginTop: 8 }}>{LOOP_NODES[2].sub}</div>
                </div>
              </div>
            </Step>

            <Step duration={260}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
                <button
                  type="button"
                  className="aiv-node-btn"
                  onClick={() => setSelected(3)}
                  style={{
                    width: 112,
                    height: 112,
                    borderRadius: 999,
                    background: selected === 3 ? K.lime : '#12160F',
                    color: selected === 3 ? K.inkDark : K.lime,
                    border: `2.5px solid ${K.lime}`,
                    boxShadow:
                      selected === 3
                        ? '0 0 42px rgba(181,229,80,0.45)'
                        : '0 0 22px rgba(181,229,80,0.16)',
                    fontSize: 42,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {LOOP_NODES[3].icon}
                </button>
                <div>
                  <div style={{ fontSize: 34, fontWeight: 700, color: K.lime }}>04</div>
                  <div style={{ fontSize: 28, fontWeight: 700, letterSpacing: '0.06em', marginTop: 6 }}>
                    {LOOP_NODES[3].title}
                  </div>
                  <div style={{ fontSize: 23, color: K.muted, marginTop: 8 }}>{LOOP_NODES[3].sub}</div>
                </div>
              </div>
            </Step>
          </Steps>
        </div>
      </div>

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          background: K.panel,
          border: `1px solid ${K.border}`,
          borderRadius: 999,
          padding: '16px 32px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <span
            style={{
              background: K.lime,
              color: K.inkDark,
              padding: '6px 16px',
              borderRadius: 999,
              fontSize: 16,
              fontWeight: 700,
              letterSpacing: '0.06em',
            }}
          >
            LIVE TRACE · {LOOP_NODES[selected].title}
          </span>
          <span style={{ fontSize: 22, fontWeight: 500, color: '#E8EFE2' }}>
            {LOOP_NODES[selected].signal}
          </span>
        </div>
        <span style={{ fontSize: 17, color: K.muted }}>Click any circle above to inspect</span>
      </div>
    </div>
  );
};

const GalleryPoster = ({
  src,
  title,
  sub,
}: {
  src: string;
  title: string;
  sub: string;
}) => (
  <TiltCard>
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', gap: 22 }}>
      <div
        style={{
          flex: 1,
          borderRadius: 'var(--osd-radius)',
          overflow: 'hidden',
          border: `1px solid ${K.border}`,
          background: K.panel,
        }}
      >
        <img
          src={src}
          alt={title}
          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
        />
      </div>
      <div>
        <div style={{ fontSize: 24, fontWeight: 700, letterSpacing: '0.04em', color: '#FFFFFF' }}>
          {title}
        </div>
        <div style={{ fontSize: 20, color: K.muted, marginTop: 4 }}>{sub}</div>
      </div>
    </div>
  </TiltCard>
);

const WhereAgentsShine: Page = () => {
  const animate = useIsActivePage();

  return (
    <div
      className="aiv-deck"
      style={{
        width: '100%',
        height: '100%',
        position: 'relative',
        background: K.obsidian,
        color: '#FFFFFF',
        fontFamily: 'var(--osd-font-body)',
        padding: '64px 96px 68px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        gap: 40,
        boxSizing: 'border-box',
      }}
    >
      <PageBadge />
      <SectionHeader num="03" title="WHERE AGENTS SHINE" active={animate} />

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: 28,
          flex: 1,
          minHeight: 0,
        }}
      >
        <Steps>
          <Step duration={260}>
            <GalleryPoster src={cardCode} title="CODE AGENT" sub="Writes, runs & fixes" />
          </Step>
          <Step duration={260}>
            <GalleryPoster src={cardResearch} title="RESEARCH AGENT" sub="Reads & synthesizes" />
          </Step>
          <Step duration={260}>
            <GalleryPoster src={cardOps} title="OPS AGENT" sub="Automates workflows" />
          </Step>
          <Step duration={260}>
            <GalleryPoster src={agentBrain} title="DATA AGENT" sub="Queries & audits" />
          </Step>
        </Steps>
      </div>
    </div>
  );
};

const LetsBuildAnAgent: Page = () => {
  const animate = useIsActivePage();

  return (
    <div
      className="aiv-deck"
      style={{
        width: '100%',
        height: '100%',
        position: 'relative',
        overflow: 'hidden',
        background: K.obsidian,
        color: '#FFFFFF',
        fontFamily: 'var(--osd-font-body)',
        padding: '64px 96px',
        display: 'grid',
        gridTemplateColumns: '1.05fr 0.95fr',
        alignItems: 'center',
        gap: 48,
        boxSizing: 'border-box',
      }}
    >
      <PageBadge />

      <div style={{ display: 'flex', flexDirection: 'column', gap: 36, position: 'relative', zIndex: 2 }}>
        <div
          style={{
            fontFamily: 'var(--osd-font-display)',
            fontSize: 54,
            fontWeight: 700,
            color: 'rgba(181,229,80,0.42)',
            lineHeight: 1,
          }}
        >
          04
        </div>

        <h2
          style={{
            fontFamily: 'var(--osd-font-display)',
            fontSize: 104,
            fontWeight: 800,
            lineHeight: 0.96,
            letterSpacing: '-0.03em',
            margin: 0,
          }}
        >
          <span style={{ display: 'block', color: '#FFFFFF' }}>
            <TextGenerate text="LET'S BUILD" active={animate} startDelayMs={40} />
          </span>
          <span style={{ display: 'block', color: K.lime }}>
            <TextGenerate text="AN AGENT!" active={animate} startDelayMs={160} />
          </span>
        </h2>

        <Asterisk size={32} />

        <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
          <span
            style={{
              padding: '12px 22px',
              borderRadius: 999,
              border: `1.5px solid ${K.border}`,
              background: K.panel,
              fontSize: 20,
              fontWeight: 600,
            }}
          >
            01 · Pick a Goal
          </span>
          <span
            style={{
              padding: '12px 22px',
              borderRadius: 999,
              border: `1.5px solid ${K.border}`,
              background: K.panel,
              fontSize: 20,
              fontWeight: 600,
            }}
          >
            02 · Add 2 Tools
          </span>
          <span
            style={{
              padding: '12px 22px',
              borderRadius: 999,
              border: `1.5px solid ${K.border}`,
              background: K.panel,
              fontSize: 20,
              fontWeight: 600,
            }}
          >
            03 · Run the Loop
          </span>
        </div>

        <div style={{ marginTop: 8 }}>
          <MovingBorderButton active={animate}>
            <span>START HANDS-ON LAB</span>
            <span>→</span>
          </MovingBorderButton>
        </div>
      </div>

      <div
        style={{
          height: 820,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
        }}
      >
        <img
          src={limeAsterisk}
          alt="Giant 3D chartreuse-lime asterisk sculpture"
          style={{
            width: 780,
            height: 780,
            objectFit: 'contain',
            animation: animate ? 'aiv-breathe 10s ease-in-out infinite' : undefined,
          }}
        />
      </div>
    </div>
  );
};

export const notes: (string | undefined)[] = [
  'Welcome to Agentic AI Class. Notice how simple the core shift is: Think, Act, Verify.',
  'An agent is simply an AI with four ingredients: a clear goal, real tools, memory, and a verification loop.',
  'Click through each circle along the glowing wave to walk through how an agent solves a real coding bug step by step.',
  'Here are the four highest-impact places agents shine today: coding, deep research, operations, and data auditing.',
  'Now it is your turn — pick a goal, wire two tools, and run your first autonomous loop.',
];

export const meta: SlideMeta = {
  title: 'Agentic AI — Visual Edition',
  createdAt: '2026-12-27T13:23:35.439Z',
};

export default [
  CoverSculpture,
  WhatIsAnAgent,
  TheAgentLoop,
  WhereAgentsShine,
  LetsBuildAnAgent,
] satisfies Page[];

