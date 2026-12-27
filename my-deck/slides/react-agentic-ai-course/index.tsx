import {
  type DesignSystem,
  ImagePlaceholder,
  MorphElement,
  type Page,
  type SlideMeta,
  type SlideTransition,
  Step,
  Steps,
  useIsActivePage,
  useSlidePageNumber,
} from '@open-slide/core';
import { useState } from 'react';
import limeAsterisk from './assets/lime-asterisk-3d.jpg';

const FONT_HREF =
  'https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@500;600&display=swap';
const FONT_LINK_ID = 'osd-webfont-react-agentic-ai-course';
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

const STYLE_ID = 'osd-styles-react-agentic-ai-course';
const MOTION_CSS = `
@keyframes rac-word-in {
  from { opacity: 0; filter: blur(9px); transform: translateY(7px); }
  to   { opacity: 1; filter: blur(0);   transform: translateY(0); }
}
@keyframes rac-baseline {
  from { opacity: 0; transform: translateY(105%); }
  to   { opacity: 1; transform: translateY(0); }
}
@keyframes rac-fade-up {
  from { opacity: 0; transform: translateY(14px); }
  to   { opacity: 1; transform: translateY(0); }
}
@keyframes rac-breathe {
  0%, 100% { transform: scale(1) translateY(0); }
  50%      { transform: scale(1.035) translateY(-6px); }
}
@keyframes rac-beam {
  from { stroke-dashoffset: 220; }
  to   { stroke-dashoffset: 0; }
}
@keyframes rac-pulse-ring {
  0%, 100% { opacity: 0.35; transform: scale(0.95); }
  50%      { opacity: 0.85; transform: scale(1.08); }
}
@keyframes rac-spin {
  to { transform: rotate(360deg); }
}
.rac-deck [data-osd-step] {
  transition: opacity 300ms cubic-bezier(0.22, 1, 0.36, 1), transform 360ms cubic-bezier(0.22, 1, 0.36, 1) !important;
}
.rac-deck [data-osd-step="pending"] {
  transform: translateY(14px) scale(0.985);
}
.rac-deck [data-osd-step="revealed"] {
  transform: translateY(0) scale(1);
}
.rac-grid-steps [data-osd-step] {
  height: 100%;
}
@media (prefers-reduced-motion: reduce) {
  .rac-deck * {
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
  duration: 500,
  exit: {
    duration: 500,
    easing: EASE_OUT,
    keyframes: [
      { opacity: 1, transform: 'scale(1)', filter: 'blur(0px)' },
      { opacity: 1, transform: 'scale(1.035)', filter: 'blur(3px)' },
    ],
  },
  enter: {
    duration: 500,
    easing: EASE_OUT,
    keyframes: [
      {
        opacity: 0,
        transform: 'translateX(calc(var(--osd-dir, 1) * 96px)) scale(0.965)',
        filter: 'blur(5px)',
      },
      { opacity: 1, transform: 'translateX(0) scale(1)', filter: 'blur(0px)' },
    ],
  },
};

const morphTransition: SlideTransition = {
  duration: 300,
  exit: { duration: 300, easing: EASE_IN, keyframes: HOLD },
  enter: { duration: 300, easing: EASE_OUT, keyframes: [{ opacity: 0 }, { opacity: 1 }] },
  morph: { duration: 780, easing: 'cubic-bezier(0.4, 0, 0.2, 1)' },
};

export const design: DesignSystem = {
  palette: { bg: '#0B0D0A', text: '#FFFFFF', accent: '#B7E454' },
  fonts: {
    display: '"Outfit", "Plus Jakarta Sans", system-ui, sans-serif',
    body: '"Plus Jakarta Sans", system-ui, sans-serif',
  },
  typeScale: { hero: 112, body: 28 },
  radius: 22,
};

const T = {
  bg: '#0B0D0A',
  panel: '#131711',
  panelSoft: '#171C14',
  border: '#242B1F',
  lime: '#B7E454',
  limeMuted: 'rgba(183, 228, 84, 0.65)',
  limeTint: 'rgba(183, 228, 84, 0.12)',
  muted: '#939C8B',
  inkDark: '#0D100B',
  mono: '"JetBrains Mono", monospace',
  amber: '#F59E0B',
  coral: '#F87171',
};

const Asterisk = ({ size = 24, color = T.lime }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none" style={{ flexShrink: 0 }}>
    <rect x="14.2" y="2" width="3.6" height="28" rx="1.8" fill={color} />
    <rect x="2" y="14.2" width="28" height="3.6" rx="1.8" fill={color} />
    <rect
      x="14.2"
      y="2"
      width="3.6"
      height="28"
      rx="1.8"
      fill={color}
      transform="rotate(45 16 16)"
    />
    <rect
      x="14.2"
      y="2"
      width="3.6"
      height="28"
      rx="1.8"
      fill={color}
      transform="rotate(-45 16 16)"
    />
  </svg>
);

const CornerCubes = () => (
  <svg
    width="240"
    height="190"
    viewBox="0 0 240 190"
    fill="none"
    style={{ position: 'absolute', top: 0, right: 90, opacity: 0.42, pointerEvents: 'none' }}
  >
    <g transform="translate(80, -10)">
      <polygon points="50,0 100,26 50,52 0,26" fill="#23291E" />
      <polygon points="0,26 50,52 50,106 0,80" fill="#171B14" />
      <polygon points="100,26 50,52 50,106 100,80" fill="#11140E" />
    </g>
    <g transform="translate(24, 62) scale(0.76)">
      <polygon points="50,0 100,26 50,52 0,26" fill="#283022" />
      <polygon points="0,26 50,52 50,106 0,80" fill="#191E16" />
      <polygon points="100,26 50,52 50,106 100,80" fill="#10130E" />
    </g>
    <g transform="translate(132, 74) scale(0.64)">
      <polygon points="50,0 100,26 50,52 0,26" fill="#2A3323" />
      <polygon points="0,26 50,52 50,106 0,80" fill="#1A1F17" />
      <polygon points="100,26 50,52 50,106 100,80" fill="#10130E" />
    </g>
  </svg>
);

const TextGenerate = ({
  text,
  active,
  startDelayMs = 30,
  staggerMs = 45,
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
            ? `rac-word-in 380ms ${EASE_OUT} ${startDelayMs + i * staggerMs}ms both`
            : undefined,
        }}
      >
        {word}
      </span>
    ))}
  </>
);

const TopChrome = ({ part, dark = true }: { part: string; dark?: boolean }) => {
  const { current, total } = useSlidePageNumber();
  const fg = dark ? '#FFFFFF' : T.inkDark;
  const sub = dark ? T.muted : 'rgba(13,16,11,0.62)';
  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        width: '100%',
        position: 'relative',
        zIndex: 5,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <span
          style={{
            fontFamily: 'var(--osd-font-display)',
            fontSize: 20,
            fontWeight: 700,
            letterSpacing: '0.03em',
            color: fg,
          }}
        >
          REACT × AGENTIC AI
        </span>
        <Asterisk size={18} color={dark ? T.lime : T.inkDark} />
      </div>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 20,
          fontSize: 14,
          fontWeight: 600,
          letterSpacing: '0.12em',
          textTransform: 'uppercase',
          color: sub,
        }}
      >
        <span>{part}</span>
        <span
          style={{
            padding: '5px 12px',
            borderRadius: 999,
            background: dark ? T.panel : 'rgba(13,16,11,0.10)',
            border: dark ? `1px solid ${T.border}` : '1px solid rgba(13,16,11,0.16)',
            color: fg,
            fontVariantNumeric: 'tabular-nums',
          }}
        >
          {String(current).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </span>
      </div>
    </div>
  );
};

const SectionHead = ({
  num,
  title,
  sub,
  dark = true,
  active,
}: {
  num: string;
  title: string;
  sub?: string;
  dark?: boolean;
  active: boolean;
}) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
    <div
      style={{
        fontFamily: 'var(--osd-font-display)',
        fontSize: 48,
        fontWeight: 300,
        lineHeight: 1,
        color: dark ? T.limeMuted : 'rgba(13,16,11,0.45)',
        fontVariantNumeric: 'tabular-nums',
      }}
    >
      {num}
    </div>
    <h2
      style={{
        fontFamily: 'var(--osd-font-display)',
        fontSize: 52,
        fontWeight: 700,
        lineHeight: 1.06,
        letterSpacing: '-0.02em',
        textTransform: 'uppercase',
        margin: 0,
        color: dark ? '#FFFFFF' : T.inkDark,
      }}
    >
      <TextGenerate text={title} active={active} />
    </h2>
    <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginTop: 4 }}>
      <Asterisk size={22} color={dark ? T.lime : T.inkDark} />
      {sub && (
        <span style={{ fontSize: 22, color: dark ? T.muted : 'rgba(13,16,11,0.72)' }}>{sub}</span>
      )}
    </div>
  </div>
);

const SpotlightCard = ({
  children,
  style,
}: {
  children: React.ReactNode;
  style?: React.CSSProperties;
}) => {
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null);
  return (
    <div
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        setPos({
          x: ((e.clientX - r.left) / r.width) * 100,
          y: ((e.clientY - r.top) / r.height) * 100,
        });
      }}
      onMouseLeave={() => setPos(null)}
      style={{
        position: 'relative',
        overflow: 'hidden',
        background: T.panel,
        border: `1px solid ${T.border}`,
        borderRadius: 'var(--osd-radius)',
        ...style,
      }}
    >
      {pos && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            pointerEvents: 'none',
            background: `radial-gradient(380px circle at ${pos.x}% ${pos.y}%, rgba(183,228,84,0.14), transparent 65%)`,
          }}
        />
      )}
      <div style={{ position: 'relative', zIndex: 1, height: '100%' }}>{children}</div>
    </div>
  );
};

const Slide01WaitingScreen: Page = () => {
  const animate = useIsActivePage();

  return (
    <div
      className="rac-deck"
      style={{
        width: '100%',
        height: '100%',
        position: 'relative',
        overflow: 'hidden',
        background:
          'radial-gradient(ellipse 55% 55% at 74% 50%, rgba(183,228,84,0.11) 0%, rgba(11,13,10,0) 70%), var(--osd-bg)',
        color: '#FFFFFF',
        fontFamily: 'var(--osd-font-body)',
        padding: '52px 88px 56px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        boxSizing: 'border-box',
      }}
    >
      <TopChrome part="WELCOME · STARTING SOON" />

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1.05fr 0.95fr',
          gap: 56,
          alignItems: 'center',
          flex: 1,
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 12,
              alignSelf: 'flex-start',
              padding: '10px 22px',
              borderRadius: 999,
              background: T.limeTint,
              border: `1.5px solid ${T.lime}`,
              color: T.lime,
              fontSize: 17,
              fontWeight: 700,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
            }}
          >
            <span
              style={{
                width: 10,
                height: 10,
                borderRadius: 999,
                background: T.lime,
                animation: animate ? 'rac-pulse-ring 1.8s ease-in-out infinite' : undefined,
              }}
            />
            LIVE SESSION · STARTING IN A FEW MINUTES
          </div>

          <h1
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
              <TextGenerate text="REACT.JS" active={animate} startDelayMs={40} />
            </span>
            <span style={{ display: 'block', color: T.lime }}>
              <TextGenerate text="WITH AGENTIC AI" active={animate} startDelayMs={160} />
            </span>
          </h1>

          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <Asterisk size={26} />
            <span style={{ fontSize: 26, color: '#D7DFD0', fontWeight: 400 }}>
              Full-Stack Web Engineering + Autonomous AI Systems
            </span>
          </div>
        </div>

        <div
          style={{
            height: 520,
            background: T.panel,
            border: `1px solid ${T.border}`,
            borderRadius: 30,
            position: 'relative',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 36,
            boxSizing: 'border-box',
          }}
        >
          <svg viewBox="0 0 720 420" style={{ width: '100%', height: '100%' }}>
            <rect
              x="36"
              y="70"
              width="270"
              height="280"
              rx="20"
              fill="#0D100B"
              stroke="#2C3526"
              strokeWidth="2.5"
            />
            <circle cx="68" cy="100" r="6" fill="#3B4633" />
            <circle cx="88" cy="100" r="6" fill="#3B4633" />
            <circle cx="108" cy="100" r="6" fill="#B7E454" />
            <line x1="36" y1="124" x2="306" y2="124" stroke="#22291D" strokeWidth="2" />
            <rect x="64" y="152" width="140" height="20" rx="6" fill="#232B1E" />
            <rect x="64" y="188" width="214" height="58" rx="12" fill="#161B13" stroke="#2A3324" />
            <rect
              x="64"
              y="264"
              width="214"
              height="56"
              rx="12"
              fill="rgba(183,228,84,0.12)"
              stroke="#B7E454"
              strokeWidth="1.5"
            />
            <text
              x="171"
              y="298"
              textAnchor="middle"
              fill="#B7E454"
              fontSize="16"
              fontWeight="700"
              fontFamily="Plus Jakarta Sans, sans-serif"
            >
              &lt;ReactApp /&gt;
            </text>

            <path
              d="M 306 175 C 390 175, 420 130, 505 185"
              fill="none"
              stroke="#283122"
              strokeWidth="3"
            />
            <path
              d="M 306 210 C 395 210, 430 210, 505 210"
              fill="none"
              stroke="#283122"
              strokeWidth="3"
            />
            <path
              d="M 306 245 C 390 245, 420 290, 505 235"
              fill="none"
              stroke="#283122"
              strokeWidth="3"
            />

            <path
              d="M 306 175 C 390 175, 420 130, 505 185"
              fill="none"
              stroke="#B7E454"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeDasharray="36 184"
              style={{ animation: animate ? 'rac-beam 2.4s linear infinite' : undefined }}
            />
            <path
              d="M 306 210 C 395 210, 430 210, 505 210"
              fill="none"
              stroke="#B7E454"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeDasharray="44 176"
              style={{ animation: animate ? 'rac-beam 1.9s linear infinite' : undefined }}
            />
            <path
              d="M 306 245 C 390 245, 420 290, 505 235"
              fill="none"
              stroke="#B7E454"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeDasharray="36 184"
              style={{ animation: animate ? 'rac-beam 2.7s linear infinite' : undefined }}
            />

            <circle cx="404" cy="158" r="7" fill="#B7E454" />
            <circle cx="412" cy="210" r="7" fill="#B7E454" />
            <circle cx="404" cy="262" r="7" fill="#B7E454" />

            <circle
              cx="584"
              cy="210"
              r="92"
              fill="rgba(183,228,84,0.08)"
              stroke="rgba(183,228,84,0.32)"
              strokeWidth="1.5"
              style={{
                transformOrigin: '584px 210px',
                animation: animate ? 'rac-pulse-ring 3.2s ease-in-out infinite' : undefined,
              }}
            />
            <circle
              cx="584"
              cy="210"
              r="64"
              fill="#141A10"
              stroke="#B7E454"
              strokeWidth="3"
            />
            <g
              style={{
                transformOrigin: '584px 210px',
                animation: animate ? 'rac-spin 16s linear infinite' : undefined,
              }}
            >
              <rect x="581" y="176" width="6" height="68" rx="3" fill="#B7E454" />
              <rect x="550" y="207" width="68" height="6" rx="3" fill="#B7E454" />
              <rect
                x="581"
                y="176"
                width="6"
                height="68"
                rx="3"
                fill="#B7E454"
                transform="rotate(45 584 210)"
              />
              <rect
                x="581"
                y="176"
                width="6"
                height="68"
                rx="3"
                fill="#B7E454"
                transform="rotate(-45 584 210)"
              />
            </g>
            <text
              x="584"
              y="336"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="16"
              fontWeight="700"
              letterSpacing="2"
              fontFamily="Outfit, sans-serif"
            >
              AGENTIC AI
            </text>
          </svg>
        </div>
      </div>

      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          background: T.panel,
          border: `1px solid ${T.border}`,
          borderRadius: 999,
          padding: '16px 32px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, fontSize: 22 }}>
          <span
            style={{
              background: T.lime,
              color: T.inkDark,
              padding: '6px 16px',
              borderRadius: 999,
              fontSize: 15,
              fontWeight: 700,
              letterSpacing: '0.08em',
            }}
          >
            BEFORE WE BEGIN
          </span>
          <span style={{ color: '#EAEFE5', fontWeight: 500 }}>
            Grab a coffee, open your notes &amp; test your mic!
          </span>
        </div>
        <span style={{ fontSize: 18, color: T.muted, letterSpacing: '0.08em' }}>
          60-DAY COHORT
        </span>
      </div>
    </div>
  );
};

const InstructorBadge = ({
  icon,
  label,
  sub,
}: {
  icon: React.ReactNode;
  label: string;
  sub: string;
}) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
    <div
      style={{
        width: 46,
        height: 46,
        borderRadius: 999,
        background: T.limeTint,
        border: `1.5px solid ${T.lime}`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: T.lime,
        flexShrink: 0,
      }}
    >
      {icon}
    </div>
    <div>
      <div
        style={{
          fontFamily: 'var(--osd-font-display)',
          fontSize: 17,
          fontWeight: 700,
          letterSpacing: '0.08em',
          color: '#FFFFFF',
        }}
      >
        {label}
      </div>
      <div style={{ fontSize: 17, color: T.muted, marginTop: 2 }}>{sub}</div>
    </div>
  </div>
);

const Slide02Instructor: Page = () => {
  const animate = useIsActivePage();

  return (
    <div
      className="rac-deck"
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        background: T.bg,
        fontFamily: 'var(--osd-font-body)',
        boxSizing: 'border-box',
      }}
    >
      <div
        style={{
          flex: 1,
          background: 'linear-gradient(135deg, #CBEF72 0%, #B7E454 55%, #A0D23A 100%)',
          color: T.inkDark,
          padding: '44px 88px 44px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        <TopChrome part="PART 1 · WELCOME" dark={false} />

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1.1fr 520px',
            gap: 64,
            alignItems: 'center',
            flex: 1,
            marginTop: 12,
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
            <SectionHead num="01" title="MEET YOUR INSTRUCTOR" dark={false} active={animate} />

            <div>
              <div
                style={{
                  fontFamily: 'var(--osd-font-display)',
                  fontSize: 44,
                  fontWeight: 800,
                  letterSpacing: '-0.02em',
                }}
              >
                Your Instructor
              </div>
              <div
                style={{
                  fontSize: 22,
                  fontWeight: 600,
                  color: 'rgba(13,16,11,0.72)',
                  marginTop: 2,
                }}
              >
                Full-Stack Software Engineer &amp; Agentic AI Specialist
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginTop: 6 }}>
              <Steps>
                <Step duration={240}>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 16,
                      background: 'rgba(13,16,11,0.08)',
                      padding: '14px 22px',
                      borderRadius: 16,
                      fontSize: 24,
                      fontWeight: 600,
                    }}
                  >
                    <span>01</span>
                    <span>3+ years as a professional Software Engineer</span>
                  </div>
                </Step>
                <Step duration={240}>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 16,
                      background: 'rgba(13,16,11,0.08)',
                      padding: '14px 22px',
                      borderRadius: 16,
                      fontSize: 24,
                      fontWeight: 600,
                    }}
                  >
                    <span>02</span>
                    <span>Builds production full-stack web applications</span>
                  </div>
                </Step>
                <Step duration={240}>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 16,
                      background: T.inkDark,
                      color: T.lime,
                      padding: '14px 22px',
                      borderRadius: 16,
                      fontSize: 24,
                      fontWeight: 600,
                    }}
                  >
                    <span>03</span>
                    <span>Specializes in real-world Agentic AI automations</span>
                  </div>
                </Step>
              </Steps>
            </div>
          </div>

          <div
            style={{
              height: 520,
              borderRadius: 24,
              overflow: 'hidden',
              background: '#161A13',
              position: 'relative',
              boxShadow: '0 24px 56px rgba(13,16,11,0.24)',
              display: 'flex',
            }}
          >
            <ImagePlaceholder
              hint="Friendly high-contrast instructor portrait photo"
              width={520}
              height={520}
            />
            <div style={{ position: 'absolute', top: 22, right: 22, pointerEvents: 'none' }}>
              <Asterisk size={26} color="#FFFFFF" />
            </div>
          </div>
        </div>
      </div>

      <div
        style={{
          height: 196,
          background: T.bg,
          padding: '0 88px',
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: 28,
          alignItems: 'center',
        }}
      >
        <InstructorBadge
          icon={<span style={{ fontSize: 20, fontWeight: 700 }}>⚛</span>}
          label="FRONTEND"
          sub="React.js & Tailwind UI"
        />
        <InstructorBadge
          icon={<span style={{ fontSize: 18, fontWeight: 700 }}>&gt;_</span>}
          label="BACKEND"
          sub="Node.js & Express APIs"
        />
        <InstructorBadge
          icon={<Asterisk size={18} />}
          label="AGENTIC AI"
          sub="LLMs, Tools & RAG"
        />
        <InstructorBadge
          icon={<span style={{ fontSize: 19, fontWeight: 700 }}>✓</span>}
          label="EXPERIENCE"
          sub="3+ Years Production"
        />
      </div>
    </div>
  );
};

const Slide03StudentIntros: Page = () => {
  const animate = useIsActivePage();

  return (
    <div
      className="rac-deck"
      style={{
        width: '100%',
        height: '100%',
        position: 'relative',
        background: T.bg,
        color: '#FFFFFF',
        fontFamily: 'var(--osd-font-body)',
        padding: '52px 88px 64px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        boxSizing: 'border-box',
      }}
    >
      <CornerCubes />
      <TopChrome part="PART 1 · ICEBREAKER" />

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1.05fr 0.95fr',
          gap: 64,
          alignItems: 'center',
          flex: 1,
          marginTop: 20,
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
          <SectionHead
            num="02"
            title="YOUR TURN — QUICK INTROS"
            sub="30 seconds each · keep it relaxed!"
            active={animate}
          />

          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <Steps>
              <Step duration={250}>
                <SpotlightCard style={{ padding: '26px 32px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 22 }}>
                    <div
                      style={{
                        width: 52,
                        height: 52,
                        borderRadius: 999,
                        background: T.lime,
                        color: T.inkDark,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: 22,
                        fontWeight: 800,
                        flexShrink: 0,
                      }}
                    >
                      01
                    </div>
                    <div>
                      <div style={{ fontSize: 27, fontWeight: 700 }}>
                        Your Name &amp; Background
                      </div>
                      <div style={{ fontSize: 21, color: T.muted, marginTop: 4 }}>
                        Student, career switcher, designer, or developer
                      </div>
                    </div>
                  </div>
                </SpotlightCard>
              </Step>

              <Step duration={250}>
                <SpotlightCard style={{ padding: '26px 32px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 22 }}>
                    <div
                      style={{
                        width: 52,
                        height: 52,
                        borderRadius: 999,
                        background: T.limeTint,
                        border: `1.5px solid ${T.lime}`,
                        color: T.lime,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: 22,
                        fontWeight: 800,
                        flexShrink: 0,
                      }}
                    >
                      02
                    </div>
                    <div>
                      <div style={{ fontSize: 27, fontWeight: 700 }}>Coding Experience Level</div>
                      <div style={{ fontSize: 21, color: T.muted, marginTop: 4 }}>
                        Beginner · Some JavaScript · Working Dev
                      </div>
                    </div>
                  </div>
                </SpotlightCard>
              </Step>

              <Step duration={250}>
                <SpotlightCard style={{ padding: '26px 32px', borderColor: 'rgba(183,228,84,0.45)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 22 }}>
                    <div
                      style={{
                        width: 52,
                        height: 52,
                        borderRadius: 999,
                        background: T.limeTint,
                        border: `1.5px solid ${T.lime}`,
                        color: T.lime,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: 22,
                        fontWeight: 800,
                        flexShrink: 0,
                      }}
                    >
                      03
                    </div>
                    <div>
                      <div style={{ fontSize: 27, fontWeight: 700, color: T.lime }}>
                        One Repetitive Task to Automate
                      </div>
                      <div style={{ fontSize: 21, color: '#D5DDD0', marginTop: 4 }}>
                        What boring task do you wish an AI Agent did for you?
                      </div>
                    </div>
                  </div>
                </SpotlightCard>
              </Step>
            </Steps>
          </div>
        </div>

        <div
          style={{
            height: 620,
            borderRadius: 28,
            overflow: 'hidden',
            border: `1px solid ${T.border}`,
            background: T.panel,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 36,
            boxSizing: 'border-box',
          }}
        >
          <svg viewBox="0 0 660 540" style={{ width: '100%', height: '100%' }}>
            <circle cx="330" cy="270" r="210" fill="rgba(183,228,84,0.05)" />
            <circle
              cx="330"
              cy="270"
              r="150"
              fill="none"
              stroke="#242C1F"
              strokeWidth="2"
              strokeDasharray="8 8"
            />

            <line x1="210" y1="205" x2="330" y2="140" stroke="#B7E454" strokeWidth="2" strokeDasharray="6 6" />
            <line x1="450" y1="205" x2="330" y2="140" stroke="#B7E454" strokeWidth="2" strokeDasharray="6 6" />
            <line x1="220" y1="350" x2="440" y2="350" stroke="#2D3825" strokeWidth="2" />

            <rect x="255" y="76" width="150" height="54" rx="27" fill="#B7E454" />
            <text
              x="330"
              y="110"
              textAnchor="middle"
              fill="#0D100B"
              fontSize="20"
              fontWeight="800"
              fontFamily="Outfit, sans-serif"
            >
              👋 HELLO CLASS!
            </text>

            <g transform="translate(86, 185)">
              <rect x="0" y="0" width="180" height="190" rx="24" fill="#171D14" stroke="#2C3626" strokeWidth="2" />
              <circle cx="90" cy="58" r="26" fill="#EAEFE5" />
              <path d="M 48 124 C 48 98, 132 98, 132 124" fill="#2E3927" />
              <rect x="38" y="122" width="104" height="52" rx="10" fill="#0D100B" stroke="#B7E454" strokeWidth="2" />
              <circle cx="90" cy="148" r="5" fill="#B7E454" />
            </g>

            <g transform="translate(394, 185)">
              <rect x="0" y="0" width="180" height="190" rx="24" fill="#171D14" stroke="#2C3626" strokeWidth="2" />
              <circle cx="90" cy="58" r="26" fill="#B7E454" />
              <path d="M 48 124 C 48 98, 132 98, 132 124" fill="#2E3927" />
              <rect x="38" y="122" width="104" height="52" rx="10" fill="#0D100B" stroke="#EAEFE5" strokeWidth="2" />
              <circle cx="90" cy="148" r="5" fill="#EAEFE5" />
            </g>

            <g transform="translate(240, 326)">
              <rect x="0" y="0" width="180" height="176" rx="24" fill="#171D14" stroke="#B7E454" strokeWidth="2" />
              <circle cx="90" cy="52" r="24" fill="#EAEFE5" />
              <rect x="38" y="106" width="104" height="50" rx="10" fill="#0D100B" stroke="#B7E454" strokeWidth="2" />
              <text x="90" y="137" textAnchor="middle" fill="#B7E454" fontSize="15" fontWeight="700" fontFamily="JetBrains Mono, monospace">
                &lt;Dev /&gt;
              </text>
            </g>
          </svg>
        </div>
      </div>
    </div>
  );
};

const Slide04TraditionalSoftware: Page = () => {
  const animate = useIsActivePage();

  return (
    <div
      className="rac-deck"
      style={{
        width: '100%',
        height: '100%',
        position: 'relative',
        background: T.bg,
        color: '#FFFFFF',
        fontFamily: 'var(--osd-font-body)',
        padding: '52px 88px 60px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        boxSizing: 'border-box',
      }}
    >
      <CornerCubes />
      <TopChrome part="PART 2 · THE WHY" />
      <SectionHead
        num="03"
        title="HOW TRADITIONAL SOFTWARE WORKS (BEFORE)"
        sub="Rigid predefined steps — unexpected input breaks the flow"
        active={animate}
      />

      <div
        style={{
          background: T.panel,
          border: `1px solid ${T.border}`,
          borderRadius: 26,
          padding: '40px 44px',
        }}
      >
        <svg viewBox="0 0 1640 240" style={{ width: '100%', height: 230 }}>
          <rect
            x="20"
            y="60"
            width="360"
            height="120"
            rx="20"
            fill="#171C14"
            stroke="#36412E"
            strokeWidth="2"
          />
          <text
            x="200"
            y="112"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="26"
            fontWeight="700"
            fontFamily="Outfit, sans-serif"
          >
            1. USER INPUT
          </text>
          <text
            x="200"
            y="146"
            textAnchor="middle"
            fill="#939C8B"
            fontSize="20"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            Clicks button or types text
          </text>

          <line x1="380" y1="120" x2="540" y2="120" stroke="#939C8B" strokeWidth="3" />
          <polygon points="540,112 558,120 540,128" fill="#939C8B" />

          <rect
            x="560"
            y="60"
            width="440"
            height="120"
            rx="20"
            fill="#171C14"
            stroke="#B7E454"
            strokeWidth="2"
          />
          <text
            x="780"
            y="112"
            textAnchor="middle"
            fill="#B7E454"
            fontSize="26"
            fontWeight="700"
            fontFamily="JetBrains Mono, monospace"
          >
            2. FIXED if / else RULES
          </text>
          <text
            x="780"
            y="146"
            textAnchor="middle"
            fill="#D5DDD0"
            fontSize="20"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            Hardcoded branches only
          </text>

          <line x1="1000" y1="120" x2="1160" y2="120" stroke="#939C8B" strokeWidth="3" />
          <polygon points="1160,112 1178,120 1160,128" fill="#939C8B" />

          <rect
            x="1180"
            y="60"
            width="440"
            height="120"
            rx="20"
            fill="#171C14"
            stroke="#F87171"
            strokeWidth="2"
          />
          <text
            x="1400"
            y="112"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="26"
            fontWeight="700"
            fontFamily="Outfit, sans-serif"
          >
            3. PREDEFINED OUTPUT
          </text>
          <text
            x="1400"
            y="146"
            textAnchor="middle"
            fill="#F87171"
            fontSize="20"
            fontWeight="600"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            ✕ Fails on anything unexpected
          </text>
        </svg>
      </div>

      <Steps>
        <Step duration={260}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: 24,
            }}
          >
            <div
              style={{
                background: T.panel,
                border: `1px solid ${T.border}`,
                borderRadius: 22,
                padding: '26px 34px',
                display: 'flex',
                flexDirection: 'column',
                gap: 10,
              }}
            >
              <span
                style={{
                  fontSize: 14,
                  fontWeight: 700,
                  letterSpacing: '0.1em',
                  color: T.lime,
                }}
              >
                CLASSIC MENU BOT EXAMPLE
              </span>
              <div style={{ fontFamily: T.mono, fontSize: 22, color: '#EAEFE5' }}>
                &quot;Press 1 for Orders · Press 2 for Refunds&quot;
              </div>
            </div>

            <div
              style={{
                background: 'rgba(248, 113, 113, 0.08)',
                border: '1px solid rgba(248, 113, 113, 0.35)',
                borderRadius: 22,
                padding: '26px 34px',
                display: 'flex',
                flexDirection: 'column',
                gap: 10,
              }}
            >
              <span
                style={{
                  fontSize: 14,
                  fontWeight: 700,
                  letterSpacing: '0.1em',
                  color: T.coral,
                }}
              >
                REAL CUSTOMER MESSAGE → FLOW BREAKS
              </span>
              <div style={{ fontSize: 22, color: '#FFFFFF' }}>
                &quot;Order #402 arrived damaged — swap for Medium?&quot; →{' '}
                <strong style={{ color: T.coral }}>Invalid Option</strong>
              </div>
            </div>
          </div>
        </Step>
      </Steps>
    </div>
  );
};

const Slide05AgenticSoftware: Page = () => {
  const animate = useIsActivePage();

  return (
    <div
      className="rac-deck"
      style={{
        width: '100%',
        height: '100%',
        position: 'relative',
        background: T.bg,
        color: '#FFFFFF',
        fontFamily: 'var(--osd-font-body)',
        padding: '52px 88px 60px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        boxSizing: 'border-box',
      }}
    >
      <TopChrome part="PART 2 · THE WHY" />
      <SectionHead
        num="04"
        title="HOW AGENTIC AI APPS WORK (NOW)"
        sub="Injects a live Reasoning Loop into key workflows"
        active={animate}
      />

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '0.92fr 1.08fr',
          gap: 36,
          flex: 1,
          marginTop: 24,
          alignItems: 'center',
        }}
      >
        <div
          style={{
            height: 600,
            background: T.panel,
            border: `1px solid ${T.border}`,
            borderRadius: 28,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 24,
            boxSizing: 'border-box',
          }}
        >
          <svg viewBox="0 0 560 520" style={{ width: '100%', height: '100%' }}>
            <circle
              cx="280"
              cy="260"
              r="164"
              fill="none"
              stroke="#273021"
              strokeWidth="3"
            />
            <circle
              cx="280"
              cy="260"
              r="164"
              fill="none"
              stroke="#B7E454"
              strokeWidth="4"
              strokeLinecap="round"
              strokeDasharray="90 170"
              style={{ animation: animate ? 'rac-beam 2.8s linear infinite' : undefined }}
            />

            <circle cx="280" cy="260" r="64" fill="#171E13" stroke="#B7E454" strokeWidth="2" />
            <text
              x="280"
              y="256"
              textAnchor="middle"
              fill="#B7E454"
              fontSize="18"
              fontWeight="800"
              fontFamily="Outfit, sans-serif"
            >
              REASONING
            </text>
            <text
              x="280"
              y="280"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="17"
              fontWeight="600"
              fontFamily="Outfit, sans-serif"
            >
              LOOP
            </text>

            <rect x="190" y="42" width="180" height="64" rx="32" fill="#B7E454" />
            <text
              x="280"
              y="81"
              textAnchor="middle"
              fill="#0D100B"
              fontSize="20"
              fontWeight="800"
              fontFamily="Outfit, sans-serif"
            >
              1. ANALYZE
            </text>

            <rect
              x="368"
              y="228"
              width="180"
              height="64"
              rx="32"
              fill="#171C14"
              stroke="#B7E454"
              strokeWidth="2"
            />
            <text
              x="458"
              y="267"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="20"
              fontWeight="700"
              fontFamily="Outfit, sans-serif"
            >
              2. USE TOOLS
            </text>

            <rect
              x="190"
              y="414"
              width="180"
              height="64"
              rx="32"
              fill="#171C14"
              stroke="#B7E454"
              strokeWidth="2"
            />
            <text
              x="280"
              y="453"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="20"
              fontWeight="700"
              fontFamily="Outfit, sans-serif"
            >
              3. DECIDE
            </text>

            <rect
              x="12"
              y="228"
              width="180"
              height="64"
              rx="32"
              fill="#171C14"
              stroke="#B7E454"
              strokeWidth="2"
            />
            <text
              x="102"
              y="267"
              textAnchor="middle"
              fill="#B7E454"
              fontSize="20"
              fontWeight="700"
              fontFamily="Outfit, sans-serif"
            >
              4. ACT
            </text>
          </svg>
        </div>

        <div
          style={{
            height: 600,
            background: T.panel,
            border: `1px solid ${T.border}`,
            borderRadius: 28,
            padding: '34px 38px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            boxSizing: 'border-box',
          }}
        >
          <div>
            <div
              style={{
                fontSize: 14,
                fontWeight: 700,
                letterSpacing: '0.12em',
                color: T.lime,
                marginBottom: 12,
              }}
            >
              CAPSTONE E-COMMERCE SUPPORT AGENT
            </div>
            <div
              style={{
                background: '#0D100B',
                border: `1px solid ${T.border}`,
                borderRadius: 18,
                padding: '18px 22px',
                fontSize: 22,
                color: '#FFFFFF',
              }}
            >
              Customer: &quot;My order <strong>#402</strong> arrived damaged — can I swap it for a{' '}
              <strong style={{ color: T.lime }}>Medium</strong>?&quot;
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <Steps>
              <Step duration={220}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    padding: '14px 20px',
                    borderRadius: 14,
                    background: T.panelSoft,
                    fontSize: 21,
                  }}
                >
                  <span>1. Queries Order Database (#402)</span>
                  <span style={{ fontFamily: T.mono, color: T.lime }}>✓ Verified</span>
                </div>
              </Step>
              <Step duration={220}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    padding: '14px 20px',
                    borderRadius: 14,
                    background: T.panelSoft,
                    fontSize: 21,
                  }}
                >
                  <span>2. Checks Live Inventory (Size: Medium)</span>
                  <span style={{ fontFamily: T.mono, color: T.lime }}>✓ 14 in stock</span>
                </div>
              </Step>
              <Step duration={220}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    padding: '14px 20px',
                    borderRadius: 14,
                    background: T.panelSoft,
                    fontSize: 21,
                  }}
                >
                  <span>3. Verifies 30-Day Return Policy (RAG)</span>
                  <span style={{ fontFamily: T.mono, color: T.lime }}>✓ Eligible</span>
                </div>
              </Step>
              <Step duration={220}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    padding: '16px 20px',
                    borderRadius: 14,
                    background: T.lime,
                    color: T.inkDark,
                    fontSize: 21,
                    fontWeight: 700,
                  }}
                >
                  <span>4. Processes Free Swap (or Escalates Edge Case)</span>
                  <span>DONE →</span>
                </div>
              </Step>
            </Steps>
          </div>
        </div>
      </div>
    </div>
  );
};

const Slide06InsideSoftware: Page = () => {
  const animate = useIsActivePage();

  return (
    <div
      className="rac-deck"
      style={{
        width: '100%',
        height: '100%',
        position: 'relative',
        background: T.bg,
        color: '#FFFFFF',
        fontFamily: 'var(--osd-font-body)',
        padding: '52px 88px 60px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        boxSizing: 'border-box',
      }}
    >
      <TopChrome part="PART 2 · ARCHITECTURE MINDSET" />

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '0.9fr 1.1fr',
          gap: 56,
          alignItems: 'center',
          flex: 1,
          marginTop: 18,
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
          <SectionHead
            num="05"
            title="AGENTIC AI LIVES INSIDE SOFTWARE"
            active={animate}
          />

          <p style={{ fontSize: 30, lineHeight: 1.4, color: '#E2E9DC', margin: 0 }}>
            Agentic AI isn&apos;t a separate universe — it&apos;s the{' '}
            <strong style={{ color: T.lime }}>autopilot module</strong> plugged into a real web
            application.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <SpotlightCard style={{ padding: '22px 28px' }}>
              <div style={{ fontSize: 15, fontWeight: 700, letterSpacing: '0.1em', color: T.muted }}>
                THE CAR (FULL-STACK WEB APP)
              </div>
              <div style={{ fontSize: 24, fontWeight: 600, marginTop: 6 }}>
                React UI · Express API · Auth · Database
              </div>
            </SpotlightCard>

            <SpotlightCard
              style={{
                padding: '22px 28px',
                borderColor: T.lime,
                background: 'rgba(183,228,84,0.08)',
              }}
            >
              <div style={{ fontSize: 15, fontWeight: 700, letterSpacing: '0.1em', color: T.lime }}>
                THE AUTOPILOT (AGENTIC AI MODULE)
              </div>
              <div style={{ fontSize: 24, fontWeight: 600, marginTop: 6 }}>
                LLM Reasoning · Tool Calling · Vector Memory
              </div>
            </SpotlightCard>
          </div>
        </div>

        <div
          style={{
            height: 620,
            borderRadius: 28,
            overflow: 'hidden',
            border: `1px solid ${T.border}`,
            background: T.panel,
            position: 'relative',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            padding: 32,
            boxSizing: 'border-box',
          }}
        >
          <svg viewBox="0 0 880 480" style={{ width: '100%', flex: 1 }}>
            <rect
              x="70"
              y="220"
              width="740"
              height="140"
              rx="42"
              fill="#151A12"
              stroke="#EAEFE5"
              strokeWidth="2.5"
            />
            <path
              d="M 210 220 L 295 120 L 585 120 L 685 220 Z"
              fill="#11160F"
              stroke="#EAEFE5"
              strokeWidth="2.5"
            />
            <circle cx="230" cy="366" r="56" fill="#0B0D0A" stroke="#EAEFE5" strokeWidth="4" />
            <circle cx="230" cy="366" r="22" fill="#2A3323" />
            <circle cx="650" cy="366" r="56" fill="#0B0D0A" stroke="#EAEFE5" strokeWidth="4" />
            <circle cx="650" cy="366" r="22" fill="#2A3323" />

            <text
              x="160"
              y="272"
              fill="#939C8B"
              fontSize="16"
              fontWeight="700"
              fontFamily="Outfit, sans-serif"
            >
              REACT UI
            </text>
            <text
              x="640"
              y="272"
              fill="#939C8B"
              fontSize="16"
              fontWeight="700"
              fontFamily="Outfit, sans-serif"
            >
              EXPRESS + DB
            </text>

            <rect
              x="330"
              y="165"
              width="220"
              height="136"
              rx="24"
              fill="rgba(183,228,84,0.16)"
              stroke="#B7E454"
              strokeWidth="3"
            />
            <text
              x="440"
              y="225"
              textAnchor="middle"
              fill="#B7E454"
              fontSize="22"
              fontWeight="800"
              fontFamily="Outfit, sans-serif"
            >
              AGENTIC AI
            </text>
            <text
              x="440"
              y="256"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="17"
              fontWeight="600"
              fontFamily="Plus Jakarta Sans, sans-serif"
            >
              AUTOPILOT CORE
            </text>

            <line
              x1="330"
              y1="234"
              x2="180"
              y2="295"
              stroke="#B7E454"
              strokeWidth="3"
              strokeDasharray="18 14"
              style={{ animation: animate ? 'rac-beam 1.8s linear infinite' : undefined }}
            />
            <line
              x1="550"
              y1="234"
              x2="700"
              y2="295"
              stroke="#B7E454"
              strokeWidth="3"
              strokeDasharray="18 14"
              style={{ animation: animate ? 'rac-beam 1.8s linear infinite' : undefined }}
            />
          </svg>

          <div
            style={{
              background: '#0D100B',
              border: `1px solid ${T.border}`,
              borderRadius: 999,
              padding: '14px 26px',
              display: 'flex',
              justifyContent: 'space-between',
              fontSize: 18,
              fontWeight: 600,
            }}
          >
            <span>First we build the Car (React + Express)</span>
            <span style={{ color: T.lime }}>Then we plug in the Autopilot →</span>
          </div>
        </div>
      </div>
    </div>
  );
};

const Slide07FrontendReact: Page = () => {
  const animate = useIsActivePage();

  return (
    <div
      className="rac-deck"
      style={{
        width: '100%',
        height: '100%',
        position: 'relative',
        background: T.bg,
        color: '#FFFFFF',
        fontFamily: 'var(--osd-font-body)',
        padding: '52px 88px 60px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        boxSizing: 'border-box',
      }}
    >
      <CornerCubes />
      <TopChrome part="PART 2 · LAYER 1" />

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '0.82fr 1.18fr',
          gap: 56,
          alignItems: 'center',
          flex: 1,
          marginTop: 18,
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 26 }}>
          <SectionHead
            num="06"
            title="LAYER 1 — FRONTEND WITH REACT.JS"
            sub="Everything users see, click & experience"
            active={animate}
          />
          <p style={{ fontSize: 27, lineHeight: 1.45, color: '#D7DFD0', margin: 0 }}>
            Industry-standard library for fast <strong>Single Page Applications (SPAs)</strong>,
            built by snapping reusable UI blocks together like Lego.
          </p>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <span
              style={{
                padding: '10px 20px',
                borderRadius: 999,
                background: T.panel,
                border: `1px solid ${T.border}`,
                fontFamily: T.mono,
                fontSize: 18,
                color: T.lime,
              }}
            >
              &lt;Navbar /&gt;
            </span>
            <span
              style={{
                padding: '10px 20px',
                borderRadius: 999,
                background: T.panel,
                border: `1px solid ${T.border}`,
                fontFamily: T.mono,
                fontSize: 18,
                color: T.lime,
              }}
            >
              &lt;ProductCard /&gt;
            </span>
            <span
              style={{
                padding: '10px 20px',
                borderRadius: 999,
                background: T.lime,
                fontFamily: T.mono,
                fontSize: 18,
                fontWeight: 700,
                color: T.inkDark,
              }}
            >
              &lt;ChatWidget /&gt;
            </span>
          </div>
        </div>

        <div
          style={{
            height: 610,
            background: T.panel,
            border: `1px solid ${T.border}`,
            borderRadius: 28,
            padding: 32,
            display: 'flex',
            flexDirection: 'column',
            gap: 22,
            position: 'relative',
            boxSizing: 'border-box',
          }}
        >
          <div
            style={{
              height: 76,
              borderRadius: 16,
              border: '2px dashed #4E6137',
              background: '#0E120C',
              padding: '0 26px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <span style={{ fontFamily: T.mono, fontSize: 20, color: T.lime }}>
              &lt;Navbar /&gt;
            </span>
            <div style={{ display: 'flex', gap: 14 }}>
              <div style={{ width: 64, height: 14, borderRadius: 7, background: '#262F20' }} />
              <div style={{ width: 64, height: 14, borderRadius: 7, background: '#262F20' }} />
              <div style={{ width: 38, height: 26, borderRadius: 13, background: T.lime }} />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 20, flex: 1 }}>
            <div
              style={{
                borderRadius: 18,
                border: '2px dashed #394530',
                background: '#0E120C',
                padding: 22,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div style={{ height: 170, borderRadius: 12, background: '#1A2016' }} />
              <span style={{ fontFamily: T.mono, fontSize: 18, color: '#D7DFD0' }}>
                &lt;ProductCard /&gt;
              </span>
            </div>

            <div
              style={{
                borderRadius: 18,
                border: '2px dashed #394530',
                background: '#0E120C',
                padding: 22,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div style={{ height: 170, borderRadius: 12, background: '#1A2016' }} />
              <span style={{ fontFamily: T.mono, fontSize: 18, color: '#D7DFD0' }}>
                &lt;ProductCard /&gt;
              </span>
            </div>

            <div
              style={{
                borderRadius: 18,
                border: `2.5px solid ${T.lime}`,
                background: 'rgba(183,228,84,0.10)',
                padding: 22,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                boxShadow: '0 0 36px rgba(183,228,84,0.16)',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontFamily: T.mono, fontSize: 18, fontWeight: 700, color: T.lime }}>
                  &lt;ChatWidget /&gt;
                </span>
                <Asterisk size={18} />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <div
                  style={{
                    background: '#141911',
                    padding: '10px 14px',
                    borderRadius: 12,
                    fontSize: 16,
                    color: '#D7DFD0',
                  }}
                >
                  &quot;Swap Order #402?&quot;
                </div>
                <div
                  style={{
                    background: T.lime,
                    color: T.inkDark,
                    padding: '10px 14px',
                    borderRadius: 12,
                    fontSize: 16,
                    fontWeight: 700,
                  }}
                >
                  &quot;Medium reserved ✓&quot;
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const Slide08BackendExpress: Page = () => {
  const animate = useIsActivePage();

  return (
    <div
      className="rac-deck"
      style={{
        width: '100%',
        height: '100%',
        position: 'relative',
        background: T.bg,
        color: '#FFFFFF',
        fontFamily: 'var(--osd-font-body)',
        padding: '52px 88px 60px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        boxSizing: 'border-box',
      }}
    >
      <TopChrome part="PART 2 · LAYER 2" />
      <SectionHead
        num="07"
        title="LAYER 2 — BACKEND WITH EXPRESS.JS"
        sub="API keys, business logic & database live safely on the server"
        active={animate}
      />

      <div style={{ position: 'relative', width: 1744, height: 610 }}>
        <svg
          viewBox="0 0 1744 610"
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
        >
          <line x1="460" y1="275" x2="642" y2="275" stroke="#B7E454" strokeWidth="3.5" />
          <polygon points="638,267 656,275 638,283" fill="#B7E454" />
          <text x="550" y="255" textAnchor="middle" fill="#B7E454" fontSize="17" fontWeight="700">
            HTTP Request
          </text>

          <line x1="656" y1="325" x2="474" y2="325" stroke="#939C8B" strokeWidth="3" />
          <polygon points="478,317 460,325 478,333" fill="#939C8B" />
          <text x="550" y="354" textAnchor="middle" fill="#939C8B" fontSize="17" fontWeight="600">
            JSON Response
          </text>

          <line x1="1088" y1="275" x2="1270" y2="275" stroke="#B7E454" strokeWidth="3.5" />
          <polygon points="1266,267 1284,275 1266,283" fill="#B7E454" />
          <text x="1180" y="255" textAnchor="middle" fill="#B7E454" fontSize="17" fontWeight="700">
            Query
          </text>

          <line x1="1284" y1="325" x2="1102" y2="325" stroke="#939C8B" strokeWidth="3" />
          <polygon points="1106,317 1088,325 1106,333" fill="#939C8B" />
          <text x="1180" y="354" textAnchor="middle" fill="#939C8B" fontSize="17" fontWeight="600">
            Rows / Data
          </text>
        </svg>

        <MorphElement id="arch-react">
          <div
            style={{
              position: 'absolute',
              left: 40,
              top: 205,
              width: 420,
              height: 190,
              borderRadius: 24,
              background: T.panel,
              border: `2px solid ${T.border}`,
              padding: '32px 34px',
              boxSizing: 'border-box',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              gap: 10,
            }}
          >
            <span style={{ fontSize: 15, fontWeight: 700, letterSpacing: '0.1em', color: T.muted }}>
              BROWSER CLIENT
            </span>
            <div style={{ fontSize: 34, fontWeight: 700 }}>React.js UI</div>
            <div style={{ fontSize: 20, color: T.muted }}>Components &amp; Chat View</div>
          </div>
        </MorphElement>

        <MorphElement id="arch-express">
          <div
            style={{
              position: 'absolute',
              left: 656,
              top: 205,
              width: 432,
              height: 190,
              borderRadius: 24,
              background: '#161D12',
              border: `2.5px solid ${T.lime}`,
              padding: '32px 34px',
              boxSizing: 'border-box',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              gap: 10,
            }}
          >
            <span style={{ fontSize: 15, fontWeight: 700, letterSpacing: '0.1em', color: T.lime }}>
              SECURE BACKEND
            </span>
            <div style={{ fontSize: 34, fontWeight: 700 }}>Express.js Server</div>
            <div style={{ fontSize: 20, color: '#D7DFD0' }}>Routes, Auth &amp; Secret Keys</div>
          </div>
        </MorphElement>

        <MorphElement id="arch-db">
          <div
            style={{
              position: 'absolute',
              left: 1284,
              top: 205,
              width: 420,
              height: 190,
              borderRadius: 24,
              background: T.panel,
              border: `2px solid ${T.border}`,
              padding: '32px 34px',
              boxSizing: 'border-box',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              gap: 10,
            }}
          >
            <span style={{ fontSize: 15, fontWeight: 700, letterSpacing: '0.1em', color: T.muted }}>
              PERSISTENCE
            </span>
            <div style={{ fontSize: 34, fontWeight: 700 }}>App Database</div>
            <div style={{ fontSize: 20, color: T.muted }}>Users, Orders &amp; Inventory</div>
          </div>
        </MorphElement>
      </div>
    </div>
  );
};
Slide08BackendExpress.transition = morphTransition;

const Slide09AgenticLayer: Page = () => {
  const animate = useIsActivePage();

  return (
    <div
      className="rac-deck"
      style={{
        width: '100%',
        height: '100%',
        position: 'relative',
        background: T.bg,
        color: '#FFFFFF',
        fontFamily: 'var(--osd-font-body)',
        padding: '52px 88px 60px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        boxSizing: 'border-box',
      }}
    >
      <TopChrome part="PART 2 · LAYER 3" />
      <SectionHead
        num="08"
        title="LAYER 3 — MAKING IT SMART WITH AGENTIC AI"
        sub="Plug the Agentic AI Engine straight into Express"
        active={animate}
      />

      <div style={{ position: 'relative', width: 1744, height: 610 }}>
        <svg
          viewBox="0 0 1744 610"
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
        >
          <line x1="460" y1="125" x2="656" y2="125" stroke="#939C8B" strokeWidth="3" />
          <line x1="1088" y1="125" x2="1284" y2="125" stroke="#939C8B" strokeWidth="3" />

          <line x1="872" y1="220" x2="872" y2="336" stroke="#2D3825" strokeWidth="5" />
          <line
            x1="872"
            y1="220"
            x2="872"
            y2="336"
            stroke="#B7E454"
            strokeWidth="5"
            strokeLinecap="round"
            strokeDasharray="28 60"
            style={{ animation: animate ? 'rac-beam 1.6s linear infinite' : undefined }}
          />
        </svg>

        <MorphElement id="arch-react">
          <div
            style={{
              position: 'absolute',
              left: 40,
              top: 36,
              width: 420,
              height: 180,
              borderRadius: 24,
              background: T.panel,
              border: `2px solid ${T.border}`,
              padding: '28px 34px',
              boxSizing: 'border-box',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              gap: 8,
            }}
          >
            <span style={{ fontSize: 14, fontWeight: 700, letterSpacing: '0.1em', color: T.muted }}>
              BROWSER CLIENT
            </span>
            <div style={{ fontSize: 32, fontWeight: 700 }}>React.js UI</div>
            <div style={{ fontSize: 19, color: T.muted }}>Components &amp; Chat View</div>
          </div>
        </MorphElement>

        <MorphElement id="arch-express">
          <div
            style={{
              position: 'absolute',
              left: 656,
              top: 36,
              width: 432,
              height: 180,
              borderRadius: 24,
              background: '#161D12',
              border: `2.5px solid ${T.lime}`,
              padding: '28px 34px',
              boxSizing: 'border-box',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              gap: 8,
            }}
          >
            <span style={{ fontSize: 14, fontWeight: 700, letterSpacing: '0.1em', color: T.lime }}>
              ORCHESTRATOR
            </span>
            <div style={{ fontSize: 32, fontWeight: 700 }}>Express.js Server</div>
            <div style={{ fontSize: 19, color: '#D7DFD0' }}>Routes, Auth &amp; Agent Host</div>
          </div>
        </MorphElement>

        <MorphElement id="arch-db">
          <div
            style={{
              position: 'absolute',
              left: 1284,
              top: 36,
              width: 420,
              height: 180,
              borderRadius: 24,
              background: T.panel,
              border: `2px solid ${T.border}`,
              padding: '28px 34px',
              boxSizing: 'border-box',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              gap: 8,
            }}
          >
            <span style={{ fontSize: 14, fontWeight: 700, letterSpacing: '0.1em', color: T.muted }}>
              PERSISTENCE
            </span>
            <div style={{ fontSize: 32, fontWeight: 700 }}>App Database</div>
            <div style={{ fontSize: 19, color: T.muted }}>Users, Orders &amp; Inventory</div>
          </div>
        </MorphElement>

        <div
          style={{
            position: 'absolute',
            left: 310,
            top: 336,
            width: 1124,
            height: 246,
            borderRadius: 28,
            background: 'linear-gradient(135deg, rgba(183,228,84,0.18) 0%, rgba(20,26,16,0.96) 55%)',
            border: `2.5px solid ${T.lime}`,
            boxShadow: '0 0 60px rgba(183,228,84,0.18)',
            padding: '30px 42px',
            boxSizing: 'border-box',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <Asterisk size={24} />
              <span
                style={{
                  fontFamily: 'var(--osd-font-display)',
                  fontSize: 30,
                  fontWeight: 800,
                  color: T.lime,
                  letterSpacing: '0.02em',
                }}
              >
                AGENTIC AI ENGINE
              </span>
            </div>
            <span
              style={{
                background: T.lime,
                color: T.inkDark,
                padding: '6px 16px',
                borderRadius: 999,
                fontSize: 15,
                fontWeight: 800,
                letterSpacing: '0.08em',
              }}
            >
              PLUGGED INTO EXPRESS
            </span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 20 }}>
            <div
              style={{
                background: '#0D100B',
                border: `1px solid ${T.border}`,
                borderRadius: 18,
                padding: '18px 22px',
              }}
            >
              <div style={{ fontSize: 22, fontWeight: 700 }}>LLM Brain</div>
              <div style={{ fontSize: 18, color: T.muted, marginTop: 4 }}>
                Reasons, plans &amp; evaluates
              </div>
            </div>
            <div
              style={{
                background: '#0D100B',
                border: `1px solid ${T.border}`,
                borderRadius: 18,
                padding: '18px 22px',
              }}
            >
              <div style={{ fontSize: 22, fontWeight: 700, color: T.lime }}>Tool Calling</div>
              <div style={{ fontSize: 18, color: T.muted, marginTop: 4 }}>
                Queries orders &amp; catalog
              </div>
            </div>
            <div
              style={{
                background: '#0D100B',
                border: `1px solid ${T.border}`,
                borderRadius: 18,
                padding: '18px 22px',
              }}
            >
              <div style={{ fontSize: 22, fontWeight: 700 }}>Vector DB (Pinecone)</div>
              <div style={{ fontSize: 18, color: T.muted, marginTop: 4 }}>
                Semantic FAQ &amp; policy memory
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
Slide09AgenticLayer.transition = morphTransition;

const Slide10CapstoneShowcase: Page = () => {
  const animate = useIsActivePage();

  return (
    <div
      className="rac-deck"
      style={{
        width: '100%',
        height: '100%',
        position: 'relative',
        background: T.bg,
        color: '#FFFFFF',
        fontFamily: 'var(--osd-font-body)',
        padding: '48px 88px 54px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        boxSizing: 'border-box',
      }}
    >
      <TopChrome part="PART 3 · THE DESTINATION" />

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginTop: 10 }}>
        <SectionHead num="09" title="WHAT YOU WILL BUILD BY DAY 60" active={animate} />
        <div style={{ display: 'flex', gap: 12 }}>
          <span
            style={{
              padding: '10px 20px',
              borderRadius: 999,
              background: T.panel,
              border: `1px solid ${T.border}`,
              fontSize: 18,
              fontWeight: 600,
            }}
          >
            React Storefront
          </span>
          <span
            style={{
              padding: '10px 20px',
              borderRadius: 999,
              background: T.panel,
              border: `1px solid ${T.border}`,
              fontSize: 18,
              fontWeight: 600,
            }}
          >
            Express API
          </span>
          <span
            style={{
              padding: '10px 20px',
              borderRadius: 999,
              background: T.lime,
              color: T.inkDark,
              fontSize: 18,
              fontWeight: 800,
            }}
          >
            Autonomous Support Agent
          </span>
        </div>
      </div>

      <div
        style={{
          flex: 1,
          marginTop: 24,
          borderRadius: 26,
          border: `1.5px solid ${T.border}`,
          background: '#11150F',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          boxShadow: '0 28px 64px rgba(0,0,0,0.45)',
        }}
      >
        <div
          style={{
            height: 52,
            background: '#181D15',
            borderBottom: `1px solid ${T.border}`,
            padding: '0 24px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', gap: 9 }}>
            <span style={{ width: 12, height: 12, borderRadius: 999, background: '#3A4334' }} />
            <span style={{ width: 12, height: 12, borderRadius: 999, background: '#3A4334' }} />
            <span style={{ width: 12, height: 12, borderRadius: 999, background: T.lime }} />
          </div>
          <div
            style={{
              padding: '6px 28px',
              borderRadius: 999,
              background: '#0D100B',
              fontFamily: T.mono,
              fontSize: 15,
              color: T.muted,
            }}
          >
            https://capstone-store.app
          </div>
          <span style={{ fontSize: 14, color: T.lime, fontWeight: 700 }}>45–60s DEMO</span>
        </div>

        <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '1.35fr 0.65fr', minHeight: 0 }}>
          <div style={{ position: 'relative', display: 'flex', background: '#0D100B' }}>
            <ImagePlaceholder
              hint="Capstone 45–60s screen-recording video (.mp4) of Storefront + AI Agent"
            />
          </div>

          <div
            style={{
              borderLeft: `1px solid ${T.border}`,
              padding: '28px 30px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              background: '#131810',
            }}
          >
            <div>
              <div style={{ fontSize: 14, fontWeight: 700, letterSpacing: '0.1em', color: T.lime }}>
                LIVE AGENT CAPABILITIES
              </div>
              <div style={{ fontSize: 25, fontWeight: 700, marginTop: 8 }}>
                Smart Storefront Assistant
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div
                style={{
                  background: '#0D100B',
                  borderRadius: 16,
                  padding: '16px 18px',
                  fontSize: 18,
                  color: '#D7DFD0',
                }}
              >
                ✓ Answers grounded product &amp; FAQ queries via Pinecone RAG
              </div>
              <div
                style={{
                  background: '#0D100B',
                  borderRadius: 16,
                  padding: '16px 18px',
                  fontSize: 18,
                  color: '#D7DFD0',
                }}
              >
                ✓ Calls live catalog &amp; order tools on Express
              </div>
              <div
                style={{
                  background: T.limeTint,
                  border: `1px solid ${T.lime}`,
                  borderRadius: 16,
                  padding: '16px 18px',
                  fontSize: 18,
                  color: T.lime,
                  fontWeight: 600,
                }}
              >
                ✓ Evaluates confidence &amp; escalates tricky edge cases to a human
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const MilestoneNode = ({
  num,
  title,
  sub,
  highlight = false,
}: {
  num: string;
  title: string;
  sub: string;
  highlight?: boolean;
}) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
    <div
      style={{
        width: 96,
        height: 96,
        borderRadius: 999,
        background: highlight ? T.lime : '#12160F',
        color: highlight ? T.inkDark : T.lime,
        border: `2.5px solid ${T.lime}`,
        boxShadow: highlight
          ? '0 0 40px rgba(183,228,84,0.45)'
          : '0 0 18px rgba(183,228,84,0.14)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: 'var(--osd-font-display)',
        fontSize: 32,
        fontWeight: 800,
      }}
    >
      {num}
    </div>
    <div>
      <div
        style={{
          fontFamily: 'var(--osd-font-display)',
          fontSize: 27,
          fontWeight: 700,
          color: highlight ? T.lime : '#FFFFFF',
        }}
      >
        {title}
      </div>
      <div style={{ fontSize: 21, color: T.muted, marginTop: 8, lineHeight: 1.38 }}>{sub}</div>
    </div>
  </div>
);

const Slide11LearningByBuilding: Page = () => {
  const animate = useIsActivePage();

  return (
    <div
      className="rac-deck"
      style={{
        width: '100%',
        height: '100%',
        position: 'relative',
        background:
          'radial-gradient(ellipse 60% 50% at 75% 50%, rgba(183,228,84,0.11) 0%, transparent 70%), var(--osd-bg)',
        color: '#FFFFFF',
        fontFamily: 'var(--osd-font-body)',
        padding: '52px 88px 64px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        boxSizing: 'border-box',
      }}
    >
      <TopChrome part="PART 3 · HANDS-ON MILESTONES" />
      <SectionHead
        num="10"
        title="LEARNING BY BUILDING (2-MONTH JOURNEY)"
        sub="You won't wait 60 days — every module ends with a working mini-project"
        active={animate}
      />

      <div style={{ position: 'relative', flex: 1, display: 'flex', alignItems: 'center' }}>
        <svg
          viewBox="0 0 1744 200"
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: '50%',
            transform: 'translateY(-75%)',
            width: '100%',
            height: 200,
            pointerEvents: 'none',
          }}
        >
          <path
            d="M 48 110 C 260 30, 420 190, 660 110 C 900 30, 1080 190, 1320 110 C 1500 50, 1620 140, 1720 100"
            fill="none"
            stroke="rgba(183,228,84,0.24)"
            strokeWidth="3"
          />
          <path
            d="M 48 110 C 260 30, 420 190, 660 110 C 900 30, 1080 190, 1320 110 C 1500 50, 1620 140, 1720 100"
            fill="none"
            stroke="#B7E454"
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray="60 180"
            style={{ animation: animate ? 'rac-beam 3s linear infinite' : undefined }}
          />
        </svg>

        <div
          className="rac-grid-steps"
          style={{
            position: 'relative',
            zIndex: 2,
            width: '100%',
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: 40,
          }}
        >
          <Steps>
            <Step duration={240}>
              <MilestoneNode
                num="01"
                title="MINI-APP 1"
                sub="Interactive JS & Tailwind UI cards"
              />
            </Step>
            <Step duration={240}>
              <MilestoneNode
                num="02"
                title="MINI-APP 2"
                sub="Multi-page React SPA with live APIs"
              />
            </Step>
            <Step duration={240}>
              <MilestoneNode
                num="03"
                title="MINI-APP 3"
                sub="Express API + CLI Tool-Calling Agent"
              />
            </Step>
            <Step duration={260}>
              <MilestoneNode
                num="04"
                title="DAY 60 CAPSTONE"
                sub="Full E-Commerce Store + Autonomous Multi-Agent Support"
                highlight
              />
            </Step>
          </Steps>
        </div>
      </div>

      <div
        style={{
          background: T.panel,
          border: `1px solid ${T.border}`,
          borderRadius: 999,
          padding: '16px 32px',
          display: 'flex',
          justifyContent: 'space-between',
          fontSize: 20,
          color: '#D7DFD0',
        }}
      >
        <span>Small wins every week → zero blank-screen overwhelm</span>
        <span style={{ color: T.lime, fontWeight: 700 }}>4 Portfolio Projects Shipped ✓</span>
      </div>
    </div>
  );
};

const Slide12SectionDivider: Page = () => {
  const animate = useIsActivePage();

  return (
    <div
      className="rac-deck"
      style={{
        width: '100%',
        height: '100%',
        position: 'relative',
        overflow: 'hidden',
        background: T.bg,
        color: '#FFFFFF',
        fontFamily: 'var(--osd-font-body)',
        padding: '52px 88px 60px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        boxSizing: 'border-box',
      }}
    >
      <TopChrome part="PART 4 · COURSE SYLLABUS" />

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1.15fr 0.85fr',
          alignItems: 'center',
          flex: 1,
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
          <div
            style={{
              fontFamily: 'var(--osd-font-display)',
              fontSize: 24,
              fontWeight: 700,
              letterSpacing: '0.18em',
              color: T.lime,
            }}
          >
            THE COMPLETE SYLLABUS
          </div>
          <h2
            style={{
              fontFamily: 'var(--osd-font-display)',
              fontSize: 112,
              fontWeight: 800,
              lineHeight: 0.96,
              letterSpacing: '-0.03em',
              margin: 0,
            }}
          >
            <span style={{ display: 'block', color: '#FFFFFF' }}>
              <TextGenerate text="FROM DAY 1" active={animate} startDelayMs={40} />
            </span>
            <span style={{ display: 'block', color: T.lime }}>
              <TextGenerate text="TO DEMO DAY" active={animate} startDelayMs={160} />
            </span>
          </h2>
          <Asterisk size={34} />
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          <img
            src={limeAsterisk}
            alt="3D lime asterisk"
            style={{
              width: 640,
              height: 640,
              objectFit: 'contain',
              animation: animate ? 'rac-breathe 10s ease-in-out infinite' : undefined,
            }}
          />
        </div>
      </div>

      <div style={{ fontSize: 22, color: T.muted }}>
        3 Clear Phases · Step-by-Step Engineering Mastery
      </div>
    </div>
  );
};

const PhaseTrackCard = ({
  phase,
  title,
  sub,
  icon,
  highlight = false,
}: {
  phase: string;
  title: string;
  sub: string;
  icon: React.ReactNode;
  highlight?: boolean;
}) => (
  <SpotlightCard
    style={{
      height: '100%',
      padding: '38px 38px',
      boxSizing: 'border-box',
      borderColor: highlight ? T.lime : T.border,
      background: highlight ? 'rgba(183,228,84,0.08)' : T.panel,
    }}
  >
    <div
      style={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span
          style={{
            padding: '8px 18px',
            borderRadius: 999,
            background: highlight ? T.lime : T.limeTint,
            color: highlight ? T.inkDark : T.lime,
            fontSize: 16,
            fontWeight: 800,
            letterSpacing: '0.1em',
          }}
        >
          {phase}
        </span>
        <div style={{ color: T.lime }}>{icon}</div>
      </div>

      <div>
        <div
          style={{
            fontFamily: 'var(--osd-font-display)',
            fontSize: 36,
            fontWeight: 700,
            lineHeight: 1.15,
            color: '#FFFFFF',
            marginBottom: 14,
          }}
        >
          {title}
        </div>
        <div style={{ fontSize: 22, color: '#D0D9C8', lineHeight: 1.42 }}>{sub}</div>
      </div>
    </div>
  </SpotlightCard>
);

const Slide13ThreePhaseRoadmap: Page = () => {
  const animate = useIsActivePage();

  return (
    <div
      className="rac-deck"
      style={{
        width: '100%',
        height: '100%',
        position: 'relative',
        background: T.bg,
        color: '#FFFFFF',
        fontFamily: 'var(--osd-font-body)',
        padding: '52px 88px 60px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        boxSizing: 'border-box',
      }}
    >
      <CornerCubes />
      <TopChrome part="PART 4 · OVERVIEW" />
      <SectionHead
        num="11"
        title="THE 3-PHASE ROADMAP"
        sub="Each phase unlocks the next layer of full-stack AI engineering"
        active={animate}
      />

      <div
        className="rac-grid-steps"
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr 1fr',
          gap: 28,
          flex: 1,
          marginTop: 30,
        }}
      >
        <Steps>
          <Step duration={250}>
            <PhaseTrackCard
              phase="PHASE 01"
              title="Core Prerequisites"
              sub="Modern JavaScript (ES6+, Arrays, Async/Await) & Git / GitHub collaboration workflow."
              icon={
                <svg width="44" height="44" viewBox="0 0 44 44" fill="none">
                  <rect x="4" y="8" width="36" height="28" rx="6" stroke="#B7E454" strokeWidth="2.2" />
                  <path d="M14 18L19 22L14 26M23 26H30" stroke="#B7E454" strokeWidth="2.2" strokeLinecap="round" />
                </svg>
              }
            />
          </Step>
          <Step duration={250}>
            <PhaseTrackCard
              phase="PHASE 02"
              title="React.js & Express Backend"
              sub="Component architecture, Hooks, Router, Context, Axios & secure Node/Express REST APIs."
              icon={
                <svg width="44" height="44" viewBox="0 0 44 44" fill="none">
                  <circle cx="22" cy="22" r="4" fill="#B7E454" />
                  <ellipse cx="22" cy="22" rx="17" ry="7" stroke="#B7E454" strokeWidth="2" />
                  <ellipse
                    cx="22"
                    cy="22"
                    rx="17"
                    ry="7"
                    stroke="#B7E454"
                    strokeWidth="2"
                    transform="rotate(60 22 22)"
                  />
                  <ellipse
                    cx="22"
                    cy="22"
                    rx="17"
                    ry="7"
                    stroke="#B7E454"
                    strokeWidth="2"
                    transform="rotate(120 22 22)"
                  />
                </svg>
              }
            />
          </Step>
          <Step duration={270}>
            <PhaseTrackCard
              phase="PHASE 03"
              title="Agentic AI Engineering"
              sub="LLM loops, Tool Calling, Pinecone Vector RAG, Multi-Agent Routing, Evals & Production Chat UI."
              icon={<Asterisk size={38} />}
              highlight
            />
          </Step>
        </Steps>
      </div>
    </div>
  );
};

const IconTile = ({
  icon,
  title,
  desc,
  tags,
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
  tags: string;
}) => (
  <SpotlightCard style={{ height: '100%', padding: '38px 36px', boxSizing: 'border-box' }}>
    <div
      style={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
      }}
    >
      <div style={{ color: T.lime }}>{icon}</div>
      <div>
        <div
          style={{
            fontFamily: 'var(--osd-font-display)',
            fontSize: 30,
            fontWeight: 700,
            letterSpacing: '0.03em',
            marginBottom: 12,
          }}
        >
          {title}
        </div>
        <div style={{ fontSize: 22, color: T.muted, lineHeight: 1.42, marginBottom: 22 }}>
          {desc}
        </div>
        <div
          style={{
            fontFamily: T.mono,
            fontSize: 16,
            color: T.lime,
            padding: '8px 14px',
            borderRadius: 10,
            background: '#0D100B',
            display: 'inline-block',
          }}
        >
          {tags}
        </div>
      </div>
    </div>
  </SpotlightCard>
);

const Slide14Phase1Foundations: Page = () => {
  const animate = useIsActivePage();

  return (
    <div
      className="rac-deck"
      style={{
        width: '100%',
        height: '100%',
        position: 'relative',
        background: T.bg,
        color: '#FFFFFF',
        fontFamily: 'var(--osd-font-body)',
        padding: '52px 88px 60px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        boxSizing: 'border-box',
      }}
    >
      <CornerCubes />
      <TopChrome part="PHASE 1 · PREREQUISITES" />
      <SectionHead
        num="12"
        title="PHASE 1 — JAVASCRIPT & GIT FOUNDATIONS"
        sub="Fast practical refresher so everyone starts React with confidence"
        active={animate}
      />

      <div
        className="rac-grid-steps"
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr 1fr',
          gap: 28,
          flex: 1,
          marginTop: 30,
        }}
      >
        <Steps>
          <Step duration={240}>
            <IconTile
              icon={
                <svg width="54" height="54" viewBox="0 0 54 54" fill="none">
                  <rect x="6" y="10" width="42" height="34" rx="8" stroke="#B7E454" strokeWidth="2.2" />
                  <path d="M18 22L13 27L18 32M36 22L41 27L36 32M29 19L25 35" stroke="#B7E454" strokeWidth="2.2" strokeLinecap="round" />
                </svg>
              }
              title="DATA & ARRAY METHODS"
              desc="Objects, destructuring, and clean functional data transforms used everywhere in React."
              tags="map() · filter() · spread"
            />
          </Step>
          <Step duration={240}>
            <IconTile
              icon={
                <svg width="54" height="54" viewBox="0 0 54 54" fill="none">
                  <circle cx="27" cy="27" r="20" stroke="#B7E454" strokeWidth="2.2" />
                  <path d="M27 16V27L35 32" stroke="#B7E454" strokeWidth="2.2" strokeLinecap="round" />
                </svg>
              }
              title="SYNC VS. ASYNC JS"
              desc="Non-blocking API calls, Promises, and error handling for real network & LLM requests."
              tags="Promise · async / await"
            />
          </Step>
          <Step duration={240}>
            <IconTile
              icon={
                <svg width="54" height="54" viewBox="0 0 54 54" fill="none">
                  <circle cx="16" cy="14" r="5" stroke="#B7E454" strokeWidth="2.2" />
                  <circle cx="16" cy="40" r="5" stroke="#B7E454" strokeWidth="2.2" />
                  <circle cx="38" cy="22" r="5" stroke="#B7E454" strokeWidth="2.2" />
                  <path d="M16 19V35M16 26C16 22 38 28 38 27" stroke="#B7E454" strokeWidth="2.2" />
                </svg>
              }
              title="GIT & GITHUB WORKFLOW"
              desc="Version control, clean commits, branches, and pushing your portfolio apps live."
              tags="commit · branch · push"
            />
          </Step>
        </Steps>
      </div>
    </div>
  );
};

const ReactModuleSlide = ({
  moduleLabel,
  title,
  b1,
  b2,
  b3,
  b4,
  diagram,
  active,
}: {
  moduleLabel: string;
  title: string;
  b1: string;
  b2: string;
  b3: string;
  b4?: string;
  diagram: React.ReactNode;
  active: boolean;
}) => (
  <div
    className="rac-deck"
    style={{
      width: '100%',
      height: '100%',
      position: 'relative',
      background: T.bg,
      color: '#FFFFFF',
      fontFamily: 'var(--osd-font-body)',
      padding: '52px 88px 60px',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      boxSizing: 'border-box',
    }}
  >
    <CornerCubes />
    <TopChrome part="PHASE 2 · REACT.JS MASTERY" />

    <div
      style={{
        display: 'grid',
        gridTemplateColumns: '0.95fr 1.05fr',
        gap: 56,
        alignItems: 'center',
        flex: 1,
        marginTop: 18,
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
        <div>
          <span
            style={{
              display: 'inline-block',
              padding: '7px 18px',
              borderRadius: 999,
              background: T.limeTint,
              border: `1.5px solid ${T.lime}`,
              color: T.lime,
              fontSize: 15,
              fontWeight: 800,
              letterSpacing: '0.12em',
              marginBottom: 16,
            }}
          >
            {moduleLabel}
          </span>
          <h2
            style={{
              fontFamily: 'var(--osd-font-display)',
              fontSize: 54,
              fontWeight: 700,
              lineHeight: 1.08,
              textTransform: 'uppercase',
              margin: 0,
            }}
          >
            <TextGenerate text={title} active={active} />
          </h2>
          <div style={{ marginTop: 12 }}>
            <Asterisk size={22} />
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 16,
              background: T.panel,
              border: `1px solid ${T.border}`,
              borderRadius: 16,
              padding: '18px 24px',
              fontSize: 24,
              fontWeight: 500,
            }}
          >
            <span style={{ color: T.lime, fontWeight: 800 }}>01</span>
            <span>{b1}</span>
          </div>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 16,
              background: T.panel,
              border: `1px solid ${T.border}`,
              borderRadius: 16,
              padding: '18px 24px',
              fontSize: 24,
              fontWeight: 500,
            }}
          >
            <span style={{ color: T.lime, fontWeight: 800 }}>02</span>
            <span>{b2}</span>
          </div>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 16,
              background: T.panel,
              border: `1px solid ${T.border}`,
              borderRadius: 16,
              padding: '18px 24px',
              fontSize: 24,
              fontWeight: 500,
            }}
          >
            <span style={{ color: T.lime, fontWeight: 800 }}>03</span>
            <span>{b3}</span>
          </div>
          {b4 && (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 16,
                background: T.panel,
                border: `1px solid ${T.border}`,
                borderRadius: 16,
                padding: '18px 24px',
                fontSize: 24,
                fontWeight: 500,
              }}
            >
              <span style={{ color: T.lime, fontWeight: 800 }}>04</span>
              <span>{b4}</span>
            </div>
          )}
        </div>
      </div>

      <div
        style={{
          height: 580,
          background: T.panel,
          border: `1px solid ${T.border}`,
          borderRadius: 28,
          padding: 36,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxSizing: 'border-box',
        }}
      >
        {diagram}
      </div>
    </div>
  </div>
);

const Slide15Mod1Foundations: Page = () => {
  const animate = useIsActivePage();
  return (
    <ReactModuleSlide
      moduleLabel="PHASE 2 · MODULE 01"
      title="REACT FOUNDATIONS"
      b1="Instant project scaffolding with Vite"
      b2="Declarative UI markup with JSX syntax"
      b3="Composable, reusable function Components"
      active={animate}
      diagram={
        <svg viewBox="0 0 680 440" style={{ width: '100%', height: '100%' }}>
          <rect x="240" y="36" width="200" height="72" rx="18" fill="#B7E454" />
          <text
            x="340"
            y="80"
            textAnchor="middle"
            fill="#0D100B"
            fontSize="24"
            fontWeight="800"
            fontFamily="JetBrains Mono, monospace"
          >
            &lt;App /&gt;
          </text>

          <path d="M 340 108 V 180 M 120 180 H 560 M 120 180 V 230 M 340 180 V 230 M 560 180 V 230" stroke="#B7E454" strokeWidth="3" fill="none" />

          <rect x="30" y="230" width="180" height="80" rx="16" fill="#171D14" stroke="#B7E454" strokeWidth="2" />
          <text x="120" y="277" textAnchor="middle" fill="#FFFFFF" fontSize="20" fontWeight="700" fontFamily="JetBrains Mono, monospace">
            &lt;Navbar /&gt;
          </text>

          <rect x="250" y="230" width="180" height="80" rx="16" fill="#171D14" stroke="#B7E454" strokeWidth="2" />
          <text x="340" y="277" textAnchor="middle" fill="#FFFFFF" fontSize="20" fontWeight="700" fontFamily="JetBrains Mono, monospace">
            &lt;Shop /&gt;
          </text>

          <rect x="470" y="230" width="180" height="80" rx="16" fill="#171D14" stroke="#B7E454" strokeWidth="2" />
          <text x="560" y="277" textAnchor="middle" fill="#B7E454" fontSize="20" fontWeight="700" fontFamily="JetBrains Mono, monospace">
            &lt;Chat /&gt;
          </text>

          <line x1="340" y1="310" x2="340" y2="350" stroke="#394631" strokeWidth="2.5" />
          <rect x="240" y="350" width="200" height="60" rx="14" fill="#0D100B" stroke="#394631" strokeWidth="2" />
          <text x="340" y="387" textAnchor="middle" fill="#939C8B" fontSize="18" fontFamily="JetBrains Mono, monospace">
            &lt;ProductCard /&gt;
          </text>
        </svg>
      }
    />
  );
};

const Slide16Mod2UserInterfaces: Page = () => {
  const animate = useIsActivePage();
  return (
    <ReactModuleSlide
      moduleLabel="PHASE 2 · MODULE 02"
      title="BUILDING USER INTERFACES"
      b1="Passing dynamic data down via Props"
      b2="Functions, lists & JS expressions inside JSX"
      b3="Rapid modern styling with Tailwind CSS"
      active={animate}
      diagram={
        <svg viewBox="0 0 720 420" style={{ width: '100%', height: '100%' }}>
          <rect x="30" y="76" width="250" height="268" rx="8" fill="#0D100B" stroke="#3D4637" strokeWidth="2" strokeDasharray="8 6" />
          <text x="155" y="118" textAnchor="middle" fill="#939C8B" fontSize="16" fontFamily="JetBrains Mono, monospace">
            UNSTYLED HTML
          </text>
          <rect x="60" y="140" width="190" height="90" fill="#1B2018" />
          <rect x="60" y="250" width="130" height="16" fill="#2B3326" />
          <rect x="60" y="282" width="90" height="28" stroke="#3D4637" fill="none" />

          <line x1="305" y1="210" x2="395" y2="210" stroke="#B7E454" strokeWidth="4" />
          <polygon points="395,200 415,210 395,220" fill="#B7E454" />
          <text x="358" y="188" textAnchor="middle" fill="#B7E454" fontSize="15" fontWeight="700" fontFamily="JetBrains Mono, monospace">
            props +
          </text>
          <text x="358" y="242" textAnchor="middle" fill="#B7E454" fontSize="15" fontWeight="700" fontFamily="JetBrains Mono, monospace">
            Tailwind
          </text>

          <rect x="435" y="64" width="256" height="292" rx="24" fill="#171E13" stroke="#B7E454" strokeWidth="2.5" />
          <rect x="459" y="88" width="208" height="122" rx="16" fill="rgba(183,228,84,0.16)" />
          <text x="563" y="248" textAnchor="middle" fill="#FFFFFF" fontSize="22" fontWeight="700" fontFamily="Outfit, sans-serif">
            Studio Hoodie
          </text>
          <rect x="459" y="276" width="208" height="52" rx="26" fill="#B7E454" />
          <text x="563" y="309" textAnchor="middle" fill="#0D100B" fontSize="18" fontWeight="800" fontFamily="Outfit, sans-serif">
            Buy · $68 →
          </text>
        </svg>
      }
    />
  );
};

const Slide17Mod3HooksState: Page = () => {
  const animate = useIsActivePage();
  return (
    <ReactModuleSlide
      moduleLabel="PHASE 2 · MODULE 03"
      title="HOOKS & STATE"
      b1="Reactive component memory with useState"
      b2="Controlled inputs & live validation"
      b3="Handling real multi-field Forms in React"
      active={animate}
      diagram={
        <svg viewBox="0 0 680 440" style={{ width: '100%', height: '100%' }}>
          <circle
            cx="340"
            cy="220"
            r="142"
            fill="none"
            stroke="#2B3524"
            strokeWidth="3"
          />
          <circle
            cx="340"
            cy="220"
            r="142"
            fill="none"
            stroke="#B7E454"
            strokeWidth="4"
            strokeDasharray="70 150"
            style={{ animation: animate ? 'rac-beam 2.4s linear infinite' : undefined }}
          />

          <rect x="220" y="36" width="240" height="70" rx="35" fill="#171D14" stroke="#B7E454" strokeWidth="2.2" />
          <text x="340" y="79" textAnchor="middle" fill="#FFFFFF" fontSize="21" fontWeight="700">
            1. User Event / Form
          </text>

          <rect x="424" y="250" width="236" height="74" rx="37" fill="#B7E454" />
          <text x="542" y="294" textAnchor="middle" fill="#0D100B" fontSize="21" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            2. setState()
          </text>

          <rect x="20" y="250" width="236" height="74" rx="37" fill="#171D14" stroke="#B7E454" strokeWidth="2.2" />
          <text x="138" y="294" textAnchor="middle" fill="#B7E454" fontSize="21" fontWeight="700">
            3. UI Re-renders
          </text>
        </svg>
      }
    />
  );
};

const Slide18Mod4EffectsPersistence: Page = () => {
  const animate = useIsActivePage();
  return (
    <ReactModuleSlide
      moduleLabel="PHASE 2 · MODULE 04"
      title="SIDE EFFECTS & PERSISTENCE"
      b1="Synchronizing external effects with useEffect"
      b2="Saving cart & chat history in Local Storage"
      b3="DOM access & mutable refs via useRef"
      b4="How React stays fast: Virtual DOM, Fiber & Reconciliation"
      active={animate}
      diagram={
        <svg viewBox="0 0 700 440" style={{ width: '100%', height: '100%' }}>
          <text x="170" y="58" textAnchor="middle" fill="#939C8B" fontSize="17" fontWeight="700">
            PREV VIRTUAL DOM
          </text>
          <circle cx="170" cy="115" r="28" fill="#1A2016" stroke="#3E4B35" strokeWidth="2" />
          <line x1="170" y1="143" x2="105" y2="210" stroke="#3E4B35" strokeWidth="2" />
          <line x1="170" y1="143" x2="235" y2="210" stroke="#3E4B35" strokeWidth="2" />
          <circle cx="105" cy="232" r="24" fill="#1A2016" stroke="#3E4B35" strokeWidth="2" />
          <circle cx="235" cy="232" r="24" fill="#1A2016" stroke="#3E4B35" strokeWidth="2" />

          <text x="350" y="176" textAnchor="middle" fill="#B7E454" fontSize="18" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            DIFF →
          </text>

          <text x="530" y="58" textAnchor="middle" fill="#B7E454" fontSize="17" fontWeight="700">
            RECONCILED DOM
          </text>
          <circle cx="530" cy="115" r="28" fill="#1A2016" stroke="#3E4B35" strokeWidth="2" />
          <line x1="530" y1="143" x2="465" y2="210" stroke="#3E4B35" strokeWidth="2" />
          <line x1="530" y1="143" x2="595" y2="210" stroke="#B7E454" strokeWidth="3" />
          <circle cx="465" cy="232" r="24" fill="#1A2016" stroke="#3E4B35" strokeWidth="2" />
          <circle cx="595" cy="232" r="28" fill="#B7E454" />
          <text x="595" y="238" textAnchor="middle" fill="#0D100B" fontSize="15" fontWeight="800">
            PATCH
          </text>

          <rect x="120" y="330" width="460" height="72" rx="18" fill="#0D100B" stroke="#B7E454" strokeWidth="2" />
          <text x="350" y="373" textAnchor="middle" fill="#EAEFE5" fontSize="19" fontFamily="JetBrains Mono, monospace">
            localStorage.setItem(&apos;cart&apos;, state) ✓
          </text>
        </svg>
      }
    />
  );
};

const Slide19Mod5RoutingContext: Page = () => {
  const animate = useIsActivePage();
  return (
    <ReactModuleSlide
      moduleLabel="PHASE 2 · MODULE 05"
      title="ROUTING & GLOBAL STATE"
      b1="Multi-page navigation with React Router DOM"
      b2="Nested layouts, dynamic URLs & route guards"
      b3="App-wide user, theme & cart state via Context API"
      active={animate}
      diagram={
        <svg viewBox="0 0 700 440" style={{ width: '100%', height: '100%' }}>
          <rect x="170" y="42" width="360" height="78" rx="39" fill="#B7E454" />
          <text x="350" y="89" textAnchor="middle" fill="#0D100B" fontSize="22" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            &lt;Context.Provider /&gt;
          </text>

          <path d="M 350 120 L 120 250 M 350 120 L 350 250 M 350 120 L 580 250" stroke="#B7E454" strokeWidth="3" strokeDasharray="8 8" />

          <rect x="30" y="250" width="180" height="118" rx="20" fill="#171D14" stroke="#3A4631" strokeWidth="2" />
          <text x="120" y="302" textAnchor="middle" fill="#B7E454" fontSize="20" fontWeight="700" fontFamily="JetBrains Mono, monospace">
            /shop
          </text>
          <text x="120" y="336" textAnchor="middle" fill="#939C8B" fontSize="17">
            Catalog Route
          </text>

          <rect x="260" y="250" width="180" height="118" rx="20" fill="#171D14" stroke="#B7E454" strokeWidth="2" />
          <text x="350" y="302" textAnchor="middle" fill="#B7E454" fontSize="20" fontWeight="700" fontFamily="JetBrains Mono, monospace">
            /item/:id
          </text>
          <text x="350" y="336" textAnchor="middle" fill="#EAEFE5" fontSize="17">
            Dynamic Route
          </text>

          <rect x="490" y="250" width="180" height="118" rx="20" fill="#171D14" stroke="#3A4631" strokeWidth="2" />
          <text x="580" y="302" textAnchor="middle" fill="#B7E454" fontSize="20" fontWeight="700" fontFamily="JetBrains Mono, monospace">
            /support
          </text>
          <text x="580" y="336" textAnchor="middle" fill="#939C8B" fontSize="17">
            AI Chat Route
          </text>
        </svg>
      }
    />
  );
};

const Slide20Mod6ApisAxios: Page = () => {
  const animate = useIsActivePage();
  return (
    <ReactModuleSlide
      moduleLabel="PHASE 2 · MODULE 06"
      title="APIS IN REACT"
      b1="Fetching live external REST APIs"
      b2="Configuring Axios clients & base URLs"
      b3="Clean Loading, Empty & Error UI patterns"
      active={animate}
      diagram={
        <svg viewBox="0 0 700 420" style={{ width: '100%', height: '100%' }}>
          <rect x="30" y="130" width="210" height="160" rx="22" fill="#171D14" stroke="#B7E454" strokeWidth="2.2" />
          <text x="135" y="204" textAnchor="middle" fill="#FFFFFF" fontSize="24" fontWeight="700">
            React UI
          </text>
          <text x="135" y="236" textAnchor="middle" fill="#B7E454" fontSize="17" fontFamily="JetBrains Mono, monospace">
            axios.get()
          </text>

          <line x1="240" y1="185" x2="436" y2="185" stroke="#B7E454" strokeWidth="3.5" />
          <polygon points="436,177 454,185 436,193" fill="#B7E454" />

          <line x1="454" y1="235" x2="258" y2="235" stroke="#939C8B" strokeWidth="3" />
          <polygon points="258,227 240,235 258,243" fill="#939C8B" />

          <rect x="456" y="96" width="218" height="228" rx="22" fill="#0D100B" stroke="#36422E" strokeWidth="2" />
          <text x="565" y="146" textAnchor="middle" fill="#B7E454" fontSize="18" fontWeight="700" fontFamily="JetBrains Mono, monospace">
            200 OK · JSON
          </text>
          <text x="484" y="190" fill="#D7DFD0" fontSize="16" fontFamily="JetBrains Mono, monospace">
            &#123;
          </text>
          <text x="498" y="220" fill="#B7E454" fontSize="16" fontFamily="JetBrains Mono, monospace">
            &quot;id&quot;: 402,
          </text>
          <text x="498" y="250" fill="#EAEFE5" fontSize="16" fontFamily="JetBrains Mono, monospace">
            &quot;size&quot;: &quot;M&quot;
          </text>
          <text x="484" y="280" fill="#D7DFD0" fontSize="16" fontFamily="JetBrains Mono, monospace">
            &#125;
          </text>
        </svg>
      }
    />
  );
};

const Slide21ExpressBridge: Page = () => {
  const animate = useIsActivePage();

  return (
    <div
      className="rac-deck"
      style={{
        width: '100%',
        height: '100%',
        position: 'relative',
        background: T.bg,
        color: '#FFFFFF',
        fontFamily: 'var(--osd-font-body)',
        padding: '52px 88px 60px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        boxSizing: 'border-box',
      }}
    >
      <TopChrome part="PHASE 2 → PHASE 3 BRIDGE" />
      <SectionHead
        num="19"
        title="THE BRIDGE — EXPRESS.JS BACKEND"
        sub="Connecting our React UI to a real Node server — the launchpad for Agentic AI"
        active={animate}
      />

      <div
        style={{
          flex: 1,
          marginTop: 28,
          background: T.panel,
          border: `1px solid ${T.border}`,
          borderRadius: 28,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 36,
          boxSizing: 'border-box',
        }}
      >
        <svg viewBox="0 0 1620 420" style={{ width: '100%', height: '100%' }}>
          <rect x="40" y="120" width="380" height="190" rx="26" fill="#171D14" stroke="#3B4732" strokeWidth="2.5" />
          <text x="230" y="185" textAnchor="middle" fill="#939C8B" fontSize="16" fontWeight="700" letterSpacing="2">
            PHASE 2
          </text>
          <text x="230" y="232" textAnchor="middle" fill="#FFFFFF" fontSize="36" fontWeight="800" fontFamily="Outfit, sans-serif">
            REACT.JS UI
          </text>
          <text x="230" y="268" textAnchor="middle" fill="#939C8B" fontSize="20">
            Storefront &amp; Chat Interface
          </text>

          <path
            d="M 420 215 C 520 110, 1100 110, 1200 215"
            fill="none"
            stroke="#2E3A26"
            strokeWidth="6"
          />
          <path
            d="M 420 215 C 520 110, 1100 110, 1200 215"
            fill="none"
            stroke="#B7E454"
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray="70 160"
            style={{ animation: animate ? 'rac-beam 2.4s linear infinite' : undefined }}
          />

          <rect x="590" y="106" width="440" height="210" rx="28" fill="#B7E454" />
          <text x="810" y="172" textAnchor="middle" fill="#0D100B" fontSize="16" fontWeight="800" letterSpacing="2">
            THE LAUNCHPAD
          </text>
          <text x="810" y="224" textAnchor="middle" fill="#0D100B" fontSize="38" fontWeight="800" fontFamily="Outfit, sans-serif">
            EXPRESS.JS API
          </text>
          <text x="810" y="264" textAnchor="middle" fill="#1F2816" fontSize="21" fontWeight="600">
            REST Routes · API Keys · Tool Host
          </text>

          <rect x="1200" y="120" width="380" height="190" rx="26" fill="#171D14" stroke="#B7E454" strokeWidth="2.5" />
          <text x="1390" y="185" textAnchor="middle" fill="#B7E454" fontSize="16" fontWeight="700" letterSpacing="2">
            PHASE 3
          </text>
          <text x="1390" y="232" textAnchor="middle" fill="#B7E454" fontSize="36" fontWeight="800" fontFamily="Outfit, sans-serif">
            AGENTIC AI
          </text>
          <text x="1390" y="268" textAnchor="middle" fill="#EAEFE5" fontSize="20">
            Reasoning · RAG · Multi-Agent
          </text>
        </svg>
      </div>
    </div>
  );
};

const AgentStageRow = ({
  num,
  title,
  sub,
  highlight = false,
}: {
  num: string;
  title: string;
  sub: string;
  highlight?: boolean;
}) => (
  <div
    style={{
      display: 'flex',
      alignItems: 'center',
      gap: 20,
      background: highlight ? 'rgba(183,228,84,0.10)' : T.panel,
      border: `1px solid ${highlight ? T.lime : T.border}`,
      borderRadius: 18,
      padding: '18px 24px',
    }}
  >
    <div
      style={{
        width: 48,
        height: 48,
        borderRadius: 12,
        background: highlight ? T.lime : T.limeTint,
        color: highlight ? T.inkDark : T.lime,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: 'var(--osd-font-display)',
        fontSize: 20,
        fontWeight: 800,
        flexShrink: 0,
      }}
    >
      {num}
    </div>
    <div>
      <div style={{ fontSize: 23, fontWeight: 700, color: '#FFFFFF' }}>{title}</div>
      <div style={{ fontSize: 19, color: T.muted, marginTop: 2 }}>{sub}</div>
    </div>
  </div>
);

const Slide22Phase3AMechanics: Page = () => {
  const animate = useIsActivePage();

  return (
    <div
      className="rac-deck"
      style={{
        width: '100%',
        height: '100%',
        position: 'relative',
        background: T.bg,
        color: '#FFFFFF',
        fontFamily: 'var(--osd-font-body)',
        padding: '52px 88px 60px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        boxSizing: 'border-box',
      }}
    >
      <TopChrome part="PHASE 3A · MODULES 01–04" />
      <SectionHead
        num="20"
        title="PHASE 3A — CORE AGENT MECHANICS"
        sub="Building the autonomous engine from scratch in Node.js"
        active={animate}
      />

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 44,
          flex: 1,
          marginTop: 24,
          alignItems: 'center',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <Steps>
            <Step duration={220}>
              <AgentStageRow
                num="01"
                title="Foundations"
                sub="Single-turn Chatbot vs. Goal-driven Agent"
              />
            </Step>
            <Step duration={220}>
              <AgentStageRow
                num="02"
                title="LLM API & Memory"
                sub="Node CLI reasoning loop & conversation history"
              />
            </Step>
            <Step duration={220}>
              <AgentStageRow
                num="03"
                title="Tool Calling"
                sub="Live Product Catalog lookup & function execution"
              />
            </Step>
            <Step duration={220}>
              <AgentStageRow
                num="04"
                title="Embeddings & Vector DB"
                sub="Pinecone semantic index & instant FAQ search"
                highlight
              />
            </Step>
          </Steps>
        </div>

        <div
          style={{
            height: 550,
            background: T.panel,
            border: `1px solid ${T.border}`,
            borderRadius: 28,
            padding: 32,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxSizing: 'border-box',
          }}
        >
          <svg viewBox="0 0 740 460" style={{ width: '100%', height: '100%' }}>
            <rect x="240" y="40" width="260" height="110" rx="24" fill="#B7E454" />
            <text x="370" y="92" textAnchor="middle" fill="#0D100B" fontSize="26" fontWeight="800" fontFamily="Outfit, sans-serif">
              LLM AGENT
            </text>
            <text x="370" y="122" textAnchor="middle" fill="#1E2715" fontSize="17" fontWeight="700">
              Node Loop + Memory
            </text>

            <path d="M 300 150 L 180 280 M 440 150 L 560 280" stroke="#B7E454" strokeWidth="3.5" />

            <rect x="40" y="280" width="280" height="130" rx="22" fill="#171D14" stroke="#B7E454" strokeWidth="2.2" />
            <text x="180" y="336" textAnchor="middle" fill="#FFFFFF" fontSize="23" fontWeight="700">
              Catalog Tool
            </text>
            <text x="180" y="368" textAnchor="middle" fill="#B7E454" fontSize="17" fontFamily="JetBrains Mono, monospace">
              getProduct()
            </text>

            <rect x="420" y="280" width="280" height="130" rx="22" fill="#171D14" stroke="#B7E454" strokeWidth="2.2" />
            <text x="560" y="336" textAnchor="middle" fill="#FFFFFF" fontSize="23" fontWeight="700">
              Pinecone Vector DB
            </text>
            <text x="560" y="368" textAnchor="middle" fill="#B7E454" fontSize="17" fontFamily="JetBrains Mono, monospace">
              searchFAQ()
            </text>
          </svg>
        </div>
      </div>
    </div>
  );
};

const Slide23Phase3BMultiAgent: Page = () => {
  const animate = useIsActivePage();

  return (
    <div
      className="rac-deck"
      style={{
        width: '100%',
        height: '100%',
        position: 'relative',
        background: T.bg,
        color: '#FFFFFF',
        fontFamily: 'var(--osd-font-body)',
        padding: '52px 88px 60px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        boxSizing: 'border-box',
      }}
    >
      <TopChrome part="PHASE 3B · MODULES 05–08" />
      <SectionHead
        num="21"
        title="PHASE 3B — MULTI-AGENT ROUTING & EVALS"
        sub="Orchestrating specialized agents & automatic fact-checking"
        active={animate}
      />

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 44,
          flex: 1,
          marginTop: 24,
          alignItems: 'center',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <Steps>
            <Step duration={220}>
              <AgentStageRow
                num="05"
                title="Wiring RAG"
                sub="Zero-hallucination answers grounded in real docs"
              />
            </Step>
            <Step duration={220}>
              <AgentStageRow
                num="06"
                title="Router Agent"
                sub="Classifies intent: Auto-Answer vs. Human Handoff"
              />
            </Step>
            <Step duration={220}>
              <AgentStageRow
                num="07"
                title="Router → Responder Handoff"
                sub="Clean multi-agent context delegation"
              />
            </Step>
            <Step duration={220}>
              <AgentStageRow
                num="08"
                title="Evaluator Agent"
                sub="Independent judge fact-checking every response"
                highlight
              />
            </Step>
          </Steps>
        </div>

        <div
          style={{
            height: 550,
            background: T.panel,
            border: `1px solid ${T.border}`,
            borderRadius: 28,
            padding: 32,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxSizing: 'border-box',
          }}
        >
          <svg viewBox="0 0 740 480" style={{ width: '100%', height: '100%' }}>
            <rect x="270" y="20" width="200" height="62" rx="31" fill="#171D14" stroke="#3C4833" strokeWidth="2" />
            <text x="370" y="58" textAnchor="middle" fill="#FFFFFF" fontSize="20" fontWeight="700">
              User Query
            </text>

            <line x1="370" y1="82" x2="370" y2="124" stroke="#B7E454" strokeWidth="3" />

            <rect x="240" y="124" width="260" height="72" rx="20" fill="#B7E454" />
            <text x="370" y="168" textAnchor="middle" fill="#0D100B" fontSize="22" fontWeight="800" fontFamily="Outfit, sans-serif">
              ROUTER AGENT
            </text>

            <path d="M 310 196 L 175 268 M 430 196 L 565 268" stroke="#B7E454" strokeWidth="3" />

            <rect x="45" y="268" width="260" height="76" rx="18" fill="#171D14" stroke="#B7E454" strokeWidth="2" />
            <text x="175" y="313" textAnchor="middle" fill="#FFFFFF" fontSize="21" fontWeight="700">
              Responder + RAG
            </text>

            <rect x="435" y="268" width="260" height="76" rx="18" fill="#171D14" stroke="#F59E0B" strokeWidth="2" />
            <text x="565" y="313" textAnchor="middle" fill="#F59E0B" fontSize="21" fontWeight="700">
              Human Escalation
            </text>

            <line x1="175" y1="344" x2="175" y2="392" stroke="#B7E454" strokeWidth="3" />
            <rect x="45" y="392" width="260" height="68" rx="18" fill="rgba(183,228,84,0.14)" stroke="#B7E454" strokeWidth="2" />
            <text x="175" y="433" textAnchor="middle" fill="#B7E454" fontSize="20" fontWeight="800">
              ✓ Evaluator Agent
            </text>
          </svg>
        </div>
      </div>
    </div>
  );
};

const Slide24Phase3CDemoDay: Page = () => {
  const animate = useIsActivePage();

  return (
    <div
      className="rac-deck"
      style={{
        width: '100%',
        height: '100%',
        position: 'relative',
        background: T.bg,
        color: '#FFFFFF',
        fontFamily: 'var(--osd-font-body)',
        padding: '52px 88px 60px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        boxSizing: 'border-box',
      }}
    >
      <TopChrome part="PHASE 3C · MODULES 09–12" />
      <SectionHead
        num="22"
        title="PHASE 3C — PRODUCTION POLISH & DEMO DAY"
        sub="Guardrails, full-stack integration & shipping your Capstone live"
        active={animate}
      />

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 44,
          flex: 1,
          marginTop: 24,
          alignItems: 'center',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <Steps>
            <Step duration={220}>
              <AgentStageRow
                num="09"
                title="Evaluation as a Gate"
                sub="Auto-retry weak drafts or escalate safely"
              />
            </Step>
            <Step duration={220}>
              <AgentStageRow
                num="10"
                title="Robustness Pass"
                sub="Ambiguous inputs, guardrails & max-loop caps"
              />
            </Step>
            <Step duration={220}>
              <AgentStageRow
                num="11"
                title="Building the Chat UI"
                sub="Connecting Express multi-agent API to React"
              />
            </Step>
            <Step duration={240}>
              <AgentStageRow
                num="12"
                title="DEMO DAY!"
                sub="Present your finished Full-Stack Agentic AI App!"
                highlight
              />
            </Step>
          </Steps>
        </div>

        <div
          style={{
            height: 550,
            background: 'linear-gradient(145deg, #171E13 0%, #0E120C 100%)',
            border: `2px solid ${T.lime}`,
            borderRadius: 28,
            padding: 38,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            alignItems: 'center',
            textAlign: 'center',
            boxSizing: 'border-box',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              background: '#0B0D0A',
              border: `1px solid ${T.border}`,
              borderRadius: 999,
              padding: '10px 24px',
              fontSize: 17,
              fontWeight: 700,
              color: '#EAEFE5',
            }}
          >
            <span style={{ color: T.lime }}>QUALITY GATE</span>
            <span>→</span>
            <span>PASS · RETRY · ESCALATE</span>
          </div>

          <img
            src={limeAsterisk}
            alt="Demo Day 3D Lime Star"
            style={{
              width: 270,
              height: 270,
              objectFit: 'contain',
              animation: animate ? 'rac-breathe 9s ease-in-out infinite' : undefined,
            }}
          />

          <div>
            <div
              style={{
                display: 'inline-block',
                background: T.lime,
                color: T.inkDark,
                padding: '12px 32px',
                borderRadius: 999,
                fontFamily: 'var(--osd-font-display)',
                fontSize: 24,
                fontWeight: 800,
                letterSpacing: '0.06em',
              }}
            >
              DAY 60 · DEMO DAY READY →
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const notes: (string | undefined)[] = [
  'Keep this waiting screen up 5–10 minutes before we start so early joiners can settle in, grab coffee, and test their audio.',
  'Introduce yourself warmly—3+ years shipping production full-stack systems and now specializing in practical Agentic AI.',
  'Invite students to unmute or drop in chat: Name, coding background, and one repetitive task they wish AI handled.',
  'Start the Why: traditional apps are rigid railway tracks. Step off the hardcoded if/else path and the bot breaks.',
  'Now contrast with Agentic AI: walk through Order #402 step by step—checking the DB, stock, and policy before acting.',
  'Use the Car vs. Autopilot analogy so nobody wonders why we teach React and Express before LLMs: you need a car to put autopilot inside!',
  'Layer 1 is React.js—fast SPAs built out of snap-together Lego components like Navbar, ProductCard, and ChatWidget.',
  'Layer 2 is Express.js—where API keys, database credentials, and business logic stay safe.',
  'Watch the diagram morph! Layer 3 plugs the Agentic AI Engine right into Express—LLM, Tools, and Pinecone Vector DB.',
  'Play your 45–60s Capstone screen recording here and narrate how the store handles a real query and escalates an edge case.',
  'Reassure everyone: we ship 3 mini-apps along the way so Day 60 feels natural, not overwhelming.',
  'Pause for a 5-second breather before walking briskly through the 3-phase syllabus.',
  'Give the 30,000-foot view: Phase 1 Prerequisites, Phase 2 React & Express, Phase 3 Agentic AI Engineering.',
  'Phase 1 makes sure nobody gets tripped up by map/filter, async/await, or Git.',
  'Module 1 (~35s): Vite setup, JSX, and thinking in reusable components.',
  'Module 2 (~35s): Passing props and turning plain markup into polished Tailwind UI.',
  'Module 3 (~35s): Making interfaces interactive with useState and controlled forms.',
  'Module 4 (~40s): useEffect, localStorage persistence, useRef, and how Virtual DOM reconciliation keeps React fast.',
  'Module 5 (~35s): Multi-page SPAs with React Router DOM plus global state with Context API.',
  'Module 6 (~35s): Talking to real servers with Axios and handling loading/error states cleanly.',
  'Module 7 is our Bridge: spinning up Express.js so Phase 2 connects seamlessly into Phase 3.',
  'Phase 3A (Modules 01–04): From a Node CLI agent loop to live catalog tool calling and Pinecone vector search.',
  'Phase 3B (Modules 05–08): Grounded RAG, intent routing, multi-agent responder handoffs, and an Evaluator agent.',
  'Phase 3C (Modules 09–12): Quality gates, loop caps, wiring the React chat UI, and presenting live on Demo Day!',
];

export const meta: SlideMeta = {
  title: 'React.js with Agentic AI — Full Course Deck',
  createdAt: '2026-12-27T14:33:27.839Z',
};

export default [
  Slide01WaitingScreen,
  Slide02Instructor,
  Slide03StudentIntros,
  Slide04TraditionalSoftware,
  Slide05AgenticSoftware,
  Slide06InsideSoftware,
  Slide07FrontendReact,
  Slide08BackendExpress,
  Slide09AgenticLayer,
  Slide10CapstoneShowcase,
  Slide11LearningByBuilding,
  Slide12SectionDivider,
  Slide13ThreePhaseRoadmap,
  Slide14Phase1Foundations,
  Slide15Mod1Foundations,
  Slide16Mod2UserInterfaces,
  Slide17Mod3HooksState,
  Slide18Mod4EffectsPersistence,
  Slide19Mod5RoutingContext,
  Slide20Mod6ApisAxios,
  Slide21ExpressBridge,
  Slide22Phase3AMechanics,
  Slide23Phase3BMultiAgent,
  Slide24Phase3CDemoDay,
] satisfies Page[];
