import {
  type DesignSystem,
  MorphElement as CoreMorphElement,
  type Page,
  type SlideMeta,
  type SlideTransition,
  Step,
  Steps,
  useIsActivePage,
  useSlidePageNumber,
} from '@open-slide/core';
import { useEffect, useState } from 'react';
import heroLoopVideo from './assets/Maintaining_detail_for_realistic…_7d02c4b8_1080p.mp4';
import aiCore from './assets/ai-core-monochrome.jpg';
import block1b from './assets/blocks/1-another.png';
import block1a from './assets/blocks/1.png';
import block2 from './assets/blocks/2.png';
import block3 from './assets/blocks/3.png';
import carBw from './assets/car-bw.jpg';
import demoCover from './assets/demo/image.png';
import instructorBw from './assets/instructor-bw.jpg';
import limeHero from './assets/lime-spheres-hero.jpg';
import obsidianWave from './assets/obsidian-silk-wave.jpg';
import roadmap1 from './assets/roadmap/1.png';
import roadmap2 from './assets/roadmap/2.png';
import roadmap3 from './assets/roadmap/3.png';
import studentsBw from './assets/students-bw.jpg';
import geminiGeneratedImageDc563ce03d8ff3af from './assets/Gemini_Generated_Image_dc563ce03d8ff3af.jpeg';
import geminiGeneratedImage46b5458c3fcad846 from './assets/Gemini_Generated_Image_46b5458c3fcad846.jpeg';



const DEMO_VIDEOS = [
  {
    num: '01',
    label: '1. Home & Storefront',
    src: new URL('./assets/demo/1.home.mp4', import.meta.url).href,
  },
  {
    num: '02',
    label: '2. Live Search & Filters',
    src: new URL('./assets/demo/2.search.mp4', import.meta.url).href,
  },
  {
    num: '03',
    label: '3. Product Details',
    src: new URL('./assets/demo/3.details.mp4', import.meta.url).href,
  },
  {
    num: '04',
    label: '4. Interactive Cart',
    src: new URL('./assets/demo/4.cart.mp4', import.meta.url).href,
  },
  {
    num: '05',
    label: '5. Autonomous AI Chatbot',
    src: new URL('./assets/demo/5.chatbot.mp4', import.meta.url).href,
  },
] as const;

const FONT_HREF =
  'https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@500;600&display=swap';
const FONT_LINK_ID = 'osd-webfont-react-agentic-ai-bento';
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

const STYLE_ID = 'osd-styles-react-agentic-ai-bento';
const MOTION_CSS = `
@keyframes rab-word-in {
  from { opacity: 0; filter: blur(8px); transform: translateY(6px); }
  to   { opacity: 1; filter: blur(0);   transform: translateY(0); }
}
@keyframes rab-highlight-sweep {
  from { background-size: 0% 100%; }
  to   { background-size: 100% 100%; }
}
@keyframes rab-spin {
  to { transform: rotate(360deg); }
}
@keyframes rab-beam-flow {
  from { stroke-dashoffset: 180; }
  to   { stroke-dashoffset: 0; }
}
@keyframes rab-ambient-float {
  0%, 100% { transform: scale(1.02) translate3d(0, 0, 0); }
  50%      { transform: scale(1.045) translate3d(-8px, -6px, 0); }
}
@keyframes rab-pulse {
  0%, 100% { opacity: 0.45; transform: scale(0.95); }
  50%      { opacity: 0.9;  transform: scale(1.06); }
}
@keyframes rab-zoom-in {
  from { opacity: 0; transform: scale(0.92); }
  to   { opacity: 1; transform: scale(1); }
}
@keyframes rab-celebrate-ring {
  0%   { opacity: 0.75; transform: scale(0.72); }
  100% { opacity: 0;    transform: scale(1.65); }
}
.rab-deck [data-osd-step] {
  transition: opacity 320ms cubic-bezier(0.22, 1, 0.36, 1), transform 380ms cubic-bezier(0.22, 1, 0.36, 1) !important;
}
.rab-deck [data-osd-step="pending"] {
  transform: translateY(14px) scale(0.985);
}
.rab-deck [data-osd-step="revealed"] {
  transform: translateY(0) scale(1);
}
.rab-grid-steps [data-osd-step] {
  height: 100%;
}
@media (prefers-reduced-motion: reduce) {
  .rab-deck * {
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

const EASE_FLOW = 'cubic-bezier(0.22, 1, 0.36, 1)';

// Only elements whose content stays identical across the cut may morph; morphing
// differing content (photos, diagrams) scales the clone and visibly stretches it.
const MORPH_IDS = new Set(['flow-brand', 'bento-react', 'bento-express', 'bento-db']);
const MorphElement = ({ id, children }: { id: string; children: React.ReactElement }) =>
  MORPH_IDS.has(id) ? <CoreMorphElement id={id}>{children}</CoreMorphElement> : children;

export const transition: SlideTransition = {
  duration: 520,
  exit: {
    duration: 520,
    easing: EASE_FLOW,
    keyframes: [
      { opacity: 1, transform: 'scale(1)', filter: 'blur(0px)' },
      { opacity: 1, transform: 'scale(1.035)', filter: 'blur(3px)' },
    ],
  },
  enter: {
    duration: 520,
    easing: EASE_FLOW,
    keyframes: [
      {
        opacity: 0,
        transform: 'translateX(calc(var(--osd-dir, 1) * 56px)) scale(0.975)',
        filter: 'blur(6px)',
      },
      { opacity: 1, transform: 'translateX(0) scale(1)', filter: 'blur(0px)' },
    ],
  },
  morph: {
    duration: 640,
    easing: EASE_FLOW,
  },
};

export const design: DesignSystem = {
  palette: { bg: '#FFFFFF', text: '#0B0C0E', accent: '#C7F938' },
  fonts: {
    display: '"Plus Jakarta Sans", "Inter", system-ui, sans-serif',
    body: '"Plus Jakarta Sans", "Inter", system-ui, sans-serif',
  },
  typeScale: { hero: 86, body: 25 },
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
  coral: '#EF4444',
  mono: '"JetBrains Mono", monospace',
};

const Highlight = ({
  children,
  active = false,
  delayMs = 220,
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
      padding: '2px 18px 6px',
      borderRadius: 15,
      display: 'inline-block',
      lineHeight: 1.05,
      animation: active
        ? `rab-highlight-sweep 480ms ${EASE_FLOW} ${delayMs}ms forwards`
        : undefined,
    }}
  >
    {children}
  </span>
);

const TextGenerate = ({
  text,
  active,
  startDelayMs = 60,
  staggerMs = 42,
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
            ? `rab-word-in 380ms ${EASE_FLOW} ${startDelayMs + i * staggerMs}ms both`
            : undefined,
        }}
      >
        {word}
      </span>
    ))}
  </>
);

const FlipWords = ({
  words,
  active,
  intervalMs = 2500,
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
        padding: '2px 20px 6px',
        borderRadius: 15,
        display: 'inline-block',
        lineHeight: 1.05,
        animation: active ? `rab-word-in 360ms ${EASE_FLOW} both` : undefined,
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
      boxShadow: '0 12px 28px rgba(11,12,14,0.12)',
    }}
  >
    <div
      style={{
        position: 'absolute',
        inset: -140,
        background:
          'conic-gradient(from 0deg, transparent 0deg, transparent 275deg, #C7F938 335deg, transparent 360deg)',
        animation: active ? 'rab-spin 3.2s linear infinite' : undefined,
      }}
    />
    <div
      style={{
        position: 'relative',
        zIndex: 1,
        display: 'inline-flex',
        alignItems: 'center',
        gap: 12,
        background: '#0B0C0E',
        color: '#FFFFFF',
        padding: '13px 26px',
        borderRadius: 999,
        fontSize: 18,
        fontWeight: 600,
      }}
    >
      {children}
    </div>
  </div>
);

const CircleBadge = ({
  children,
  bg = '#0B0C0E',
  color = '#FFFFFF',
  size = 40,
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
      fontSize: Math.round(size * 0.44),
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
      fontSize: 16,
      fontWeight: 600,
      letterSpacing: '-0.01em',
      lineHeight: 1,
    }}
  >
    {children}
  </span>
);

const NAV_SECTIONS = ['WELCOME', 'THE WHY', 'CAPSTONE', 'ROADMAP'] as const;

type TimerMode = 'start' | 'break';
type TimerStatus = 'idle' | 'running' | 'paused' | 'finished';

type ClassTimerState = {
  open: boolean;
  mode: TimerMode;
  status: TimerStatus;
  targetMs: number | null;
  totalDurationMs: number;
  pausedRemainingMs: number;
};

let timerState: ClassTimerState = {
  open: false,
  mode: 'start',
  status: 'idle',
  targetMs: null,
  totalDurationMs: 0,
  pausedRemainingMs: 0,
};

const timerListeners = new Set<() => void>();

function emitTimer() {
  for (const fn of timerListeners) fn();
}

function setTimerState(patch: Partial<ClassTimerState>) {
  timerState = { ...timerState, ...patch };
  emitTimer();
}

function playWelcomeChime() {
  if (typeof window === 'undefined') return;
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      const start = ctx.currentTime + i * 0.11;
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(0.14, start + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.55);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.6);
    });
  } catch {
    // Ignore autoplay-blocked audio
  }
}

function computeRemainingMs(s: ClassTimerState, now: number): number {
  if (s.status === 'running' && s.targetMs !== null) {
    return Math.max(0, s.targetMs - now);
  }
  if (s.status === 'paused') return Math.max(0, s.pausedRemainingMs);
  return 0;
}

function formatCountdown(ms: number): string {
  const totalSec = Math.ceil(ms / 1000);
  const hrs = Math.floor(totalSec / 3600);
  const mins = Math.floor((totalSec % 3600) / 60);
  const secs = totalSec % 60;
  if (hrs > 0) {
    return `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function formatClockTime(ms: number): string {
  return new Date(ms).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
}

function defaultTargetInputValue(offsetMinutes = 5): string {
  const d = new Date(Date.now() + offsetMinutes * 60_000);
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
}

function startTimerToClock(hhmm: string, mode: TimerMode) {
  const [hStr, mStr] = hhmm.split(':');
  const h = Number(hStr);
  const m = Number(mStr);
  if (!Number.isFinite(h) || !Number.isFinite(m)) return;
  const now = new Date();
  const target = new Date(now.getFullYear(), now.getMonth(), now.getDate(), h, m, 0, 0);
  if (target.getTime() <= now.getTime()) {
    target.setDate(target.getDate() + 1);
  }
  const duration = target.getTime() - now.getTime();
  setTimerState({
    mode,
    status: 'running',
    targetMs: target.getTime(),
    totalDurationMs: duration,
    pausedRemainingMs: duration,
  });
}

function addTimerMinutes(mins: number, fallbackMode: TimerMode) {
  if (!Number.isFinite(mins) || mins <= 0) return;
  const addMs = mins * 60_000;
  const now = Date.now();
  if (timerState.status === 'running' && timerState.targetMs !== null) {
    const newTarget = timerState.targetMs + addMs;
    setTimerState({
      targetMs: newTarget,
      totalDurationMs: Math.max(timerState.totalDurationMs + addMs, newTarget - now),
    });
  } else if (timerState.status === 'paused') {
    const nextRem = timerState.pausedRemainingMs + addMs;
    setTimerState({
      pausedRemainingMs: nextRem,
      totalDurationMs: Math.max(timerState.totalDurationMs + addMs, nextRem),
    });
  } else {
    setTimerState({
      mode: fallbackMode,
      status: 'running',
      targetMs: now + addMs,
      totalDurationMs: addMs,
      pausedRemainingMs: addMs,
    });
  }
}

function togglePauseTimer() {
  const now = Date.now();
  if (timerState.status === 'running' && timerState.targetMs !== null) {
    setTimerState({
      status: 'paused',
      pausedRemainingMs: Math.max(0, timerState.targetMs - now),
      targetMs: null,
    });
  } else if (timerState.status === 'paused' && timerState.pausedRemainingMs > 0) {
    setTimerState({
      status: 'running',
      targetMs: now + timerState.pausedRemainingMs,
    });
  }
}

function resetTimer() {
  setTimerState({
    status: 'idle',
    targetMs: null,
    totalDurationMs: 0,
    pausedRemainingMs: 0,
  });
}

function speakAnnouncement(mode: TimerMode) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
    const text =
      mode === 'start' ? "Let's start the class." : "Break is over. Let's resume the class.";
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'en-US';
    utter.rate = 0.96;
    utter.pitch = 1.0;
    const voices = window.speechSynthesis.getVoices();
    const preferred =
      voices.find((v) => /en[-_]US/i.test(v.lang) && /natural|google|samantha|aria|zira/i.test(v.name)) ||
      voices.find((v) => /^en/i.test(v.lang));
    if (preferred) utter.voice = preferred;
    window.speechSynthesis.speak(utter);
  } catch {
    // Ignore speech synthesis errors
  }
}

function useClassTimer(isActive: boolean) {
  const [state, setState] = useState<ClassTimerState>(timerState);
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const sync = () => setState(timerState);
    timerListeners.add(sync);
    sync();
    return () => {
      timerListeners.delete(sync);
    };
  }, []);

  useEffect(() => {
    if (!isActive || state.status !== 'running' || state.targetMs === null) return;
    const id = window.setInterval(() => {
      const t = Date.now();
      setNow(t);
      if (timerState.status === 'running' && timerState.targetMs !== null && t >= timerState.targetMs) {
        const finishedMode = timerState.mode;
        playWelcomeChime();
        window.setTimeout(() => speakAnnouncement(finishedMode), 420);
        setTimerState({
          status: 'finished',
          open: true,
          targetMs: null,
          pausedRemainingMs: 0,
        });
      }
    }, 250);
    return () => window.clearInterval(id);
  }, [isActive, state.status, state.targetMs]);

  const remainingMs = computeRemainingMs(state, now);
  return { state, remainingMs };
}

const PRESET_MINUTES = [2, 3, 4, 5, 10] as const;

const ClassTimerOverlay = ({
  defaultMode,
  isActive,
}: {
  defaultMode: TimerMode;
  isActive: boolean;
}) => {
  const { state, remainingMs } = useClassTimer(isActive);
  const [targetClock, setTargetClock] = useState(() => defaultTargetInputValue(5));
  const [customMin, setCustomMin] = useState('');

  useEffect(() => {
    if (!isActive) return;
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || (e.target as HTMLElement | null)?.isContentEditable) {
        return;
      }
      if ((e.key === 't' || e.key === 'T') && !e.metaKey && !e.ctrlKey && !e.altKey) {
        e.preventDefault();
        setTimerState({
          open: !timerState.open,
          mode: timerState.status === 'idle' ? defaultMode : timerState.mode,
        });
      } else if (e.key === 'Escape' && timerState.open) {
        e.stopPropagation();
        setTimerState({ open: false });
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isActive, defaultMode]);

  if (!isActive || !state.open) return null;

  const progress =
    state.totalDurationMs > 0
      ? Math.max(0, Math.min(1, remainingMs / state.totalDurationMs))
      : 0;
  const ringRadius = 152;
  const ringCirc = 2 * Math.PI * ringRadius;
  const ringOffset = ringCirc * (1 - progress);

  if (state.status === 'finished') {
    const isStart = state.mode === 'start';
    return (
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 60,
          background: 'rgba(8, 9, 10, 0.90)',
          backdropFilter: 'blur(16px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 48,
          boxSizing: 'border-box',
          animation: `rab-zoom-in 260ms ${EASE_FLOW} both`,
        }}
      >
        <div
          style={{
            width: 820,
            background: '#111317',
            border: '1px solid #262B34',
            borderRadius: 34,
            padding: '56px 64px',
            color: '#FFFFFF',
            textAlign: 'center',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 24,
            boxShadow: '0 32px 84px rgba(0,0,0,0.55)',
          }}
        >
          <Pill bg="#C7F938" color="#0B0C0E">
            {isStart ? 'Time is up' : 'Break over'}
          </Pill>
          <h2
            style={{
              fontFamily: 'var(--osd-font-display)',
              fontSize: 68,
              fontWeight: 600,
              letterSpacing: '-0.03em',
              lineHeight: 1.1,
              margin: 0,
            }}
          >
            {isStart ? "Let's start the class" : "Let's resume the class"}
          </h2>
          <p style={{ fontSize: 22, color: '#9CA3AF', margin: 0 }}>
            {isStart ? 'React.js with Agentic AI' : 'Picking up right where we left off.'}
          </p>
          <div style={{ display: 'flex', gap: 14, marginTop: 10 }}>
            <button
              type="button"
              onClick={() => speakAnnouncement(state.mode)}
              style={{
                border: '1px solid #2E3440',
                background: '#1A1E26',
                color: '#FFFFFF',
                padding: '16px 26px',
                borderRadius: 999,
                fontSize: 19,
                fontWeight: 600,
                cursor: 'pointer',
                fontFamily: 'inherit',
              }}
            >
              🔊 Replay Voice
            </button>
            <button
              type="button"
              onClick={() => {
                if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
                  window.speechSynthesis.cancel();
                }
                resetTimer();
                setTimerState({ open: false });
              }}
              style={{
                border: 'none',
                background: '#C7F938',
                color: '#0B0C0E',
                padding: '16px 36px',
                borderRadius: 999,
                fontSize: 20,
                fontWeight: 700,
                cursor: 'pointer',
                fontFamily: 'inherit',
              }}
            >
              Continue →
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      onClick={(e) => e.stopPropagation()}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 60,
        background: 'rgba(8, 9, 10, 0.88)',
        backdropFilter: 'blur(16px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 48,
        boxSizing: 'border-box',
        animation: `rab-zoom-in 260ms ${EASE_FLOW} both`,
      }}
    >
      <div
        style={{
          width: 1120,
          background: '#111317',
          border: '1px solid #262B34',
          borderRadius: 34,
          padding: '40px 48px',
          color: '#FFFFFF',
          boxShadow: '0 36px 96px rgba(0,0,0,0.6)',
          display: 'flex',
          flexDirection: 'column',
          gap: 32,
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', gap: 10 }}>
            <button
              type="button"
              onClick={() => setTimerState({ mode: 'start' })}
              style={{
                border: 'none',
                cursor: 'pointer',
                padding: '10px 22px',
                borderRadius: 999,
                fontSize: 16,
                fontWeight: 700,
                fontFamily: 'inherit',
                background: state.mode === 'start' ? '#C7F938' : '#1D2129',
                color: state.mode === 'start' ? '#0B0C0E' : '#9CA3AF',
              }}
            >
              Class Start Timer
            </button>
            <button
              type="button"
              onClick={() => setTimerState({ mode: 'break' })}
              style={{
                border: 'none',
                cursor: 'pointer',
                padding: '10px 22px',
                borderRadius: 999,
                fontSize: 16,
                fontWeight: 700,
                fontFamily: 'inherit',
                background: state.mode === 'break' ? '#C7F938' : '#1D2129',
                color: state.mode === 'break' ? '#0B0C0E' : '#9CA3AF',
              }}
            >
              Break Timer
            </button>
          </div>

          <button
            type="button"
            onClick={() => setTimerState({ open: false })}
            style={{
              border: '1px solid #2B303A',
              background: '#1A1E25',
              color: '#FFFFFF',
              padding: '10px 20px',
              borderRadius: 999,
              fontSize: 15,
              fontWeight: 600,
              cursor: 'pointer',
              fontFamily: 'inherit',
            }}
          >
            Hide (T / Esc) ✕
          </button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '380px 1fr', gap: 48, alignItems: 'center' }}>
          <div style={{ position: 'relative', width: 350, height: 350, margin: '0 auto' }}>
            <svg viewBox="0 0 350 350" style={{ width: '100%', height: '100%', transform: 'rotate(-90deg)' }}>
              <circle cx="175" cy="175" r={ringRadius} fill="none" stroke="#1E222A" strokeWidth="10" />
              <circle
                cx="175"
                cy="175"
                r={ringRadius}
                fill="none"
                stroke="#C7F938"
                strokeWidth="10"
                strokeLinecap="round"
                strokeDasharray={ringCirc}
                strokeDashoffset={state.status === 'idle' ? ringCirc : ringOffset}
                style={{ transition: 'stroke-dashoffset 260ms linear' }}
              />
            </svg>
            <div
              style={{
                position: 'absolute',
                inset: 0,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <div
                style={{
                  fontSize: 82,
                  fontWeight: 600,
                  letterSpacing: '-0.04em',
                  fontVariantNumeric: 'tabular-nums',
                  lineHeight: 1,
                }}
              >
                {formatCountdown(remainingMs)}
              </div>
              <div style={{ fontSize: 18, color: '#C7F938', fontWeight: 600, marginTop: 12 }}>
                {state.status === 'running' && state.targetMs
                  ? `${state.mode === 'start' ? 'Starts' : 'Resumes'} at ${formatClockTime(state.targetMs)}`
                  : state.status === 'paused'
                    ? 'Paused'
                    : 'Set a target time'}
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
            <div>
              <div style={{ fontSize: 34, fontWeight: 600, letterSpacing: '-0.02em' }}>
                {state.mode === 'start' ? 'Class starting soon' : 'Taking a short break'}
              </div>
              <div style={{ fontSize: 19, color: '#9CA3AF', marginTop: 6 }}>
                {state.mode === 'start'
                  ? 'Grab a coffee, open VS Code & test your mic.'
                  : 'Stretch, grab water, and be back before the chime.'}
              </div>
            </div>

            <div
              style={{
                background: '#171B22',
                border: '1px solid #262B34',
                borderRadius: 20,
                padding: '18px 22px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 14,
              }}
            >
              <div>
                <div style={{ fontSize: 13, fontWeight: 700, letterSpacing: '0.08em', color: '#9CA3AF' }}>
                  TARGET {state.mode === 'start' ? 'START' : 'RESUME'} TIME
                </div>
                <div style={{ fontSize: 15, color: '#6B7280', marginTop: 2 }}>
                  Auto-calculates from current time
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <input
                  type="time"
                  value={targetClock}
                  onChange={(e) => setTargetClock(e.target.value)}
                  style={{
                    background: '#0B0C0E',
                    color: '#FFFFFF',
                    border: '1px solid #303642',
                    borderRadius: 12,
                    padding: '10px 14px',
                    fontSize: 19,
                    fontWeight: 600,
                    fontFamily: C.mono,
                    colorScheme: 'dark',
                  }}
                />
                <button
                  type="button"
                  onClick={() => startTimerToClock(targetClock, state.mode)}
                  style={{
                    border: 'none',
                    background: '#C7F938',
                    color: '#0B0C0E',
                    padding: '12px 22px',
                    borderRadius: 12,
                    fontSize: 17,
                    fontWeight: 700,
                    cursor: 'pointer',
                    fontFamily: 'inherit',
                  }}
                >
                  Start →
                </button>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div style={{ fontSize: 13, fontWeight: 700, letterSpacing: '0.08em', color: '#9CA3AF' }}>
                ADD EXTRA TIME (MINUTES)
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center' }}>
                {PRESET_MINUTES.map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => addTimerMinutes(m, state.mode)}
                    style={{
                      border: '1px solid #2E3440',
                      background: '#1A1E26',
                      color: '#FFFFFF',
                      padding: '10px 18px',
                      borderRadius: 999,
                      fontSize: 17,
                      fontWeight: 600,
                      cursor: 'pointer',
                      fontFamily: 'inherit',
                    }}
                  >
                    +{m}m
                  </button>
                ))}
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    const n = Number(customMin);
                    if (n > 0) {
                      addTimerMinutes(n, state.mode);
                      setCustomMin('');
                    }
                  }}
                  style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}
                >
                  <input
                    type="number"
                    min={1}
                    max={180}
                    placeholder="Custom"
                    value={customMin}
                    onChange={(e) => setCustomMin(e.target.value)}
                    style={{
                      width: 96,
                      background: '#0B0C0E',
                      color: '#FFFFFF',
                      border: '1px solid #303642',
                      borderRadius: 999,
                      padding: '10px 14px',
                      fontSize: 16,
                      fontFamily: 'inherit',
                    }}
                  />
                  <button
                    type="submit"
                    style={{
                      border: 'none',
                      background: '#EAE8F9',
                      color: '#0B0C0E',
                      padding: '10px 16px',
                      borderRadius: 999,
                      fontSize: 16,
                      fontWeight: 700,
                      cursor: 'pointer',
                      fontFamily: 'inherit',
                    }}
                  >
                    + Add
                  </button>
                </form>
              </div>
            </div>

            <div style={{ display: 'flex', gap: 12 }}>
              <button
                type="button"
                disabled={state.status === 'idle'}
                onClick={togglePauseTimer}
                style={{
                  border: '1px solid #2E3440',
                  background: state.status === 'idle' ? '#14171D' : '#FFFFFF',
                  color: state.status === 'idle' ? '#4B5563' : '#0B0C0E',
                  padding: '12px 24px',
                  borderRadius: 999,
                  fontSize: 17,
                  fontWeight: 700,
                  cursor: state.status === 'idle' ? 'default' : 'pointer',
                  fontFamily: 'inherit',
                }}
              >
                {state.status === 'paused' ? 'Resume ▶' : 'Pause ⏸'}
              </button>
              <button
                type="button"
                onClick={resetTimer}
                style={{
                  border: '1px solid #2E3440',
                  background: '#1A1E26',
                  color: '#D1D5DB',
                  padding: '12px 24px',
                  borderRadius: 999,
                  fontSize: 17,
                  fontWeight: 600,
                  cursor: 'pointer',
                  fontFamily: 'inherit',
                }}
              >
                Reset
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const TopNav = ({
  section,
  dark = false,
}: {
  section: (typeof NAV_SECTIONS)[number];
  dark?: boolean;
}) => {
  const { current, total } = useSlidePageNumber();
  const isActive = useIsActivePage();
  const { state: tState, remainingMs } = useClassTimer(isActive);
  const activeColor = dark ? '#FFFFFF' : '#0B0C0E';
  const inactiveColor = dark ? '#6B7280' : '#9AA0A8';
  const defaultMode: TimerMode = current === 1 ? 'start' : 'break';
  const hasRunning = tState.status === 'running' || tState.status === 'paused';

  return (
    <>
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
          <MorphElement id="flow-brand">
            <div
              style={{
                width: 32,
                height: 32,
                borderRadius: 8,
                background: dark ? '#C7F938' : '#0B0C0E',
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
          </MorphElement>
          <span
            style={{
              fontSize: 20,
              fontWeight: 600,
              letterSpacing: '-0.02em',
              color: activeColor,
            }}
          >
            React.js × Agentic AI
          </span>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            fontSize: 13,
            fontWeight: 600,
            letterSpacing: '0.09em',
            textTransform: 'uppercase',
          }}
        >
          {NAV_SECTIONS.map((s) =>
            s === section ? (
              <MorphElement key={s} id="flow-nav-pill">
                <span
                  style={{
                    padding: '7px 16px',
                    borderRadius: 999,
                    background: dark ? '#C7F938' : '#0B0C0E',
                    color: dark ? '#0B0C0E' : '#FFFFFF',
                  }}
                >
                  {s}
                </span>
              </MorphElement>
            ) : (
              <span key={s} style={{ padding: '7px 12px', color: inactiveColor }}>
                {s}
              </span>
            ),
          )}
          <button
            type="button"
            onClick={() =>
              setTimerState({
                open: true,
                mode: tState.status === 'idle' ? defaultMode : tState.mode,
              })
            }
            title="Class / Break Timer (Press T)"
            style={{
              marginLeft: 6,
              border: 'none',
              cursor: 'pointer',
              padding: '6px 13px',
              borderRadius: 999,
              background: hasRunning ? '#C7F938' : dark ? '#1A1D22' : C.mist,
              color: hasRunning ? '#0B0C0E' : activeColor,
              fontVariantNumeric: 'tabular-nums',
              fontSize: 13,
              fontWeight: 700,
              fontFamily: 'inherit',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
            }}
          >
            <span>⏱</span>
            <span>{hasRunning ? formatCountdown(remainingMs) : 'Timer'}</span>
          </button>
          <span
            style={{
              padding: '6px 13px',
              borderRadius: 999,
              background: dark ? '#1A1D22' : C.mist,
              color: activeColor,
              fontVariantNumeric: 'tabular-nums',
              fontSize: 13,
            }}
          >
            {String(current).padStart(2, '0')} / {String(total).padStart(2, '0')}
          </span>
        </div>
      </div>

      <ClassTimerOverlay defaultMode={defaultMode} isActive={isActive} />
    </>
  );
};

const WAITING_WORDS = ['Agentic AI', 'Smart Tools', 'Real Apps'] as const;

const Slide01WaitingScreen: Page = () => {
  const animate = useIsActivePage();
  const { state: tState, remainingMs } = useClassTimer(animate);
  const timerActive = tState.status === 'running' || tState.status === 'paused';

  return (
    <div
      className="rab-deck"
      style={{ width: '100%', height: '100%', position: 'relative', overflow: 'hidden', color: 'var(--osd-text)', fontFamily: 'var(--osd-font-body)', padding: '44px 80px 48px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', boxSizing: 'border-box' }}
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
          animation: animate ? 'rab-ambient-float 14s ease-in-out infinite' : undefined,
        }}
      />

      <TopNav section="WELCOME" />

      <div
        style={{
          position: 'relative',
          zIndex: 2,
          display: 'grid',
          gridTemplateColumns: '1.05fr 0.95fr',
          gap: 48,
          alignItems: 'center',
          flex: 1,
          margin: '20px 0',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 26 }}>
          <div
            onClick={() => setTimerState({ open: true, mode: 'start' })}
            style={{ alignSelf: 'flex-start', cursor: 'pointer' }}
            title="Click to configure start timer (or press T)"
          >
            <MovingBorderPill active={animate}>
              <span
                style={{
                  width: 9,
                  height: 9,
                  borderRadius: 999,
                  background: 'var(--osd-accent)',
                  animation: animate ? 'rab-pulse 1.8s ease-in-out infinite' : undefined,
                }}
              />
              {timerActive ? (
                <span style={{ fontVariantNumeric: 'tabular-nums' }}>
                  {tState.targetMs
                    ? `Starting at ${formatClockTime(tState.targetMs)} · `
                    : 'Paused · '}
                  <strong style={{ color: '#C7F938' }}>{formatCountdown(remainingMs)}</strong>
                </span>
              ) : (
                <span>Starting in a few minutes · Set Timer ⏱</span>
              )}
            </MovingBorderPill>
          </div>

          <h1
            style={{
              fontFamily: 'var(--osd-font-display)',
              fontSize: 'var(--osd-size-hero)',
              fontWeight: 500,
              lineHeight: 1.08,
              letterSpacing: '-0.035em',
              margin: 0,
            }}
          >
            <TextGenerate text="React.js with" active={animate} />{' '}
            <FlipWords words={WAITING_WORDS} active={animate} />
          </h1>

          <p style={{ fontSize: 25, color: C.muted, margin: 0 }}>
            60-Day Full-Stack &amp; Autonomous AI Engineering Cohort
          </p>
        </div>

        <MorphElement id="flow-hero-card">
          <div
            style={{
              height: 480,
              borderRadius: 32,
              background: C.obsidian,
              overflow: 'hidden',
              border: '1px solid rgba(11,12,14,0.10)',
              boxShadow: '0 24px 60px rgba(11,12,14,0.14)',
              position: 'relative',
            }}
          >
            <video
              src={heroLoopVideo}
              autoPlay
              loop
              muted
              playsInline
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                display: 'block',
              }}
            />
          </div>
        </MorphElement>
      </div>

      <div
        style={{
          position: 'relative',
          zIndex: 2,
          display: 'flex',
          alignItems: 'center',
          gap: 14,
          background: 'rgba(255,255,255,0.92)',
          border: `1px solid ${C.border}`,
          borderRadius: 999,
          padding: '10px 26px 10px 10px',
          alignSelf: 'flex-start',
        }}
      >
        <Pill bg="#0B0C0E" color="#C7F938">
          Welcome →
        </Pill>
        <span style={{ fontSize: 18, fontWeight: 500 }}>Grab a coffee &amp; test your mic!</span>
      </div>
    </div>
  );
};

const Slide02Instructor: Page = () => {
  const animate = useIsActivePage();

  return (
    <div
      className="rab-deck"
      style={{
        width: '100%',
        height: '100%',
        background: 'var(--osd-bg)',
        color: 'var(--osd-text)',
        fontFamily: 'var(--osd-font-body)',
        padding: '44px 80px 56px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        boxSizing: 'border-box',
      }}
    >
      <TopNav section="WELCOME" />

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '480px 1fr',
          gap: 36,
          flex: 1,
          marginTop: 28,
          minHeight: 0,
        }}
      >
        <MorphElement id="flow-hero-card">
          <div style={{ height: '100%', borderRadius: 30, background: C.obsidian }}>
            <div
              style={{
                width: '100%',
                height: '100%',
                borderRadius: 30,
                overflow: 'hidden',
                position: 'relative',
              }}
            >
              <img
                src={geminiGeneratedImage46b5458c3fcad846}
                alt="Course Instructor"
                style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 50%', display: 'block', translate: '0px 0px', objectViewBox: 'inset(0% 21.08% 0% 17.49%)' }}
              />
              <div style={{ position: 'absolute', bottom: 22, left: 22, right: 22 }}>
                <div
                  style={{
                    background: 'rgba(255,255,255,0.96)',
                    borderRadius: 18,
                    padding: '18px 24px',
                  }}
                >
                  <div
                    style={{
                      fontSize: 22,
                      fontWeight: 700,
                      letterSpacing: '0.02em',
                      color: '#0B0C0E',
                    }}
                  >
                    SOBHINDRA BUDHATHOKI
                  </div>
                </div>
              </div>
            </div>
          </div>
        </MorphElement>

        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
            <h2
              style={{
                fontFamily: 'var(--osd-font-display)',
                fontSize: 64,
                fontWeight: 500,
                lineHeight: 1.12,
                letterSpacing: '-0.03em',
                margin: 0,
              }}
            >
              <TextGenerate text="Meet your" active={animate} />
              <Highlight active={animate} delayMs={180}>
                instructor
              </Highlight>
            </h2>

            <div style={{ marginTop: 18 }}>
              <div
                style={{
                  fontFamily: 'var(--osd-font-display)',
                  fontSize: 40,
                  fontWeight: 700,
                  letterSpacing: '-0.025em',
                  color: '#0B0C0E',
                  lineHeight: 1.15,
                }}
              >
                Full-Stack Developer with Applied AI
              </div>
              <p
                style={{
                  fontSize: 22,
                  color: C.muted,
                  lineHeight: 1.5,
                  margin: '14px 0 22px',
                  maxWidth: 940,
                }}
              >
                Full-Stack Developer at Mystic Code &amp; Instructor at Mystic Academy, building
                and teaching production-grade web applications with React, Node.js, and Agentic AI
                integrations.
              </p>
              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                <Pill bg={C.mist} color="#374151">
                  Full-Stack Developer @ Mystic Code
                </Pill>
                <Pill bg={C.mist} color="#374151">
                  Instructor @ Mystic Academy
                </Pill>
              </div>
            </div>
          </div>

          <div
            className="rab-grid-steps"
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr 1fr',
              gap: 20,
              height: 400,
            }}
          >
            <Steps>
              <Step duration={240}>
                <div
                  style={{
                    height: '100%',
                    boxSizing: 'border-box',
                    background: C.mist,
                    borderRadius: 28,
                    padding: 32,
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: 58, fontWeight: 500, letterSpacing: '-0.03em' }}>
                      3+ Yrs
                    </span>
                    <CircleBadge bg="#0B0C0E" color="#FFFFFF" size={38}>
                      +
                    </CircleBadge>
                  </div>
                  <div style={{ fontSize: 23, fontWeight: 500, lineHeight: 1.35 }}>
                    Software Engineer
                  </div>
                </div>
              </Step>

              <Step duration={240}>
                <div
                  style={{
                    height: '100%',
                    boxSizing: 'border-box',
                    background: C.obsidian,
                    color: '#FFFFFF',
                    borderRadius: 28,
                    padding: 32,
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Pill bg="#1D2026" color="#FFFFFF">
                      Production
                    </Pill>
                    <CircleBadge bg="#FFFFFF" color="#0B0C0E" size={38}>
                      ✓
                    </CircleBadge>
                  </div>
                  <div style={{ fontSize: 23, fontWeight: 500, lineHeight: 1.35 }}>
                    Full-Stack Web Apps
                  </div>
                </div>
              </Step>

              <Step duration={250}>
                <div
                  style={{
                    height: '100%',
                    boxSizing: 'border-box',
                    background: 'var(--osd-accent)',
                    color: '#0B0C0E',
                    borderRadius: 28,
                    padding: 32,
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Pill bg="#0B0C0E" color="#C7F938">
                      Specialty
                    </Pill>
                    <CircleBadge bg="#0B0C0E" color="#FFFFFF" size={38}>
                      ↗
                    </CircleBadge>
                  </div>
                  <div style={{ fontSize: 23, fontWeight: 600, lineHeight: 1.35 }}>
                    Agentic AI Automations
                  </div>
                </div>
              </Step>
            </Steps>
          </div>
        </div>
      </div>
    </div>
  );
};

const Slide03StudentIntros: Page = () => {
  const animate = useIsActivePage();

  return (
    <div
      className="rab-deck"
      style={{
        width: '100%',
        height: '100%',
        background: 'var(--osd-bg)',
        color: 'var(--osd-text)',
        fontFamily: 'var(--osd-font-body)',
        padding: '44px 80px 56px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        boxSizing: 'border-box',
      }}
    >
      <TopNav section="WELCOME" />

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 44,
          flex: 1,
          marginTop: 28,
          alignItems: 'center',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 26 }}>
          <h2
            style={{
              fontFamily: 'var(--osd-font-display)',
              fontSize: 64,
              fontWeight: 500,
              lineHeight: 1.12,
              letterSpacing: '-0.03em',
              margin: 0,
            }}
          >
            <TextGenerate text="Your turn —" active={animate} />
            <Highlight active={animate} delayMs={180}>
              intros
            </Highlight>
          </h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <Steps>
              <Step duration={230}>
                <div
                  style={{
                    background: C.mist,
                    borderRadius: 24,
                    padding: '24px 28px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 18,
                  }}
                >
                  <CircleBadge bg="#0B0C0E" color="#FFFFFF" size={44}>
                    1
                  </CircleBadge>
                  <div>
                    <div style={{ fontSize: 25, fontWeight: 600 }}>Name &amp; Background</div>
                    <div style={{ fontSize: 19, color: C.muted }}>What you do today</div>
                  </div>
                </div>
              </Step>

              <Step duration={230}>
                <div
                  style={{
                    background: C.mist,
                    borderRadius: 24,
                    padding: '24px 28px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 18,
                  }}
                >
                  <CircleBadge bg="#0B0C0E" color="#FFFFFF" size={44}>
                    2
                  </CircleBadge>
                  <div>
                    <div style={{ fontSize: 25, fontWeight: 600 }}>Coding Level</div>
                    <div style={{ fontSize: 19, color: C.muted }}>Beginner · Some JS · Dev</div>
                  </div>
                </div>
              </Step>

              <Step duration={240}>
              </Step>
            </Steps>
          </div>
        </div>

        <MorphElement id="flow-hero-card">
          <div style={{ height: 610, borderRadius: 32, background: C.obsidian }}>
            <div
              style={{
                width: '100%',
                height: '100%',
                borderRadius: 32,
                overflow: 'hidden',
                position: 'relative',
              }}
            >
              <img
                src={studentsBw}
                alt="Students collaborating on laptops"
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              />
              <div style={{ position: 'absolute', top: 24, right: 24 }}>
                <Pill bg="#C7F938" color="#0B0C0E">
                  30s Each 👋
                </Pill>
              </div>
            </div>
          </div>
        </MorphElement>
      </div>
    </div>
  );
};

const Slide04TraditionalSoftware: Page = () => {
  const animate = useIsActivePage();

  return (
    <div
      className="rab-deck"
      style={{
        width: '100%',
        height: '100%',
        background: 'var(--osd-bg)',
        color: 'var(--osd-text)',
        fontFamily: 'var(--osd-font-body)',
        padding: '44px 80px 56px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        boxSizing: 'border-box',
      }}
    >
      <TopNav section="THE WHY" />

      <div style={{ marginTop: 18 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 18, flexWrap: 'wrap' }}>
          <h2
            style={{
              fontFamily: 'var(--osd-font-display)',
              fontSize: 60,
              fontWeight: 600,
              lineHeight: 1.1,
              letterSpacing: '-0.03em',
              margin: 0,
            }}
          >
            <TextGenerate text="Traditional Applications: Predefined Workflows" active={animate} />
          </h2>
          <span
            style={{
              background: C.highlight,
              color: '#3B3486',
              padding: '10px 22px',
              borderRadius: 14,
              fontSize: 22,
              fontWeight: 600,
            }}
          >
            Deterministic States
          </span>
        </div>
      </div>

      <div
        style={{ flex: 1, marginTop: 28, background: '#F5F6F8', borderRadius: 34, padding: '42px 46px', display: 'grid', gridTemplateColumns: '1fr 74px 1.12fr 74px 1fr', alignItems: 'center', boxSizing: 'border-box', minWidth: '0px', minHeight: '0px', maxWidth: 'none', maxHeight: 'none', flexShrink: '0', flexGrow: '0', flexBasis: 'auto', width: '1760px', height: '788.51px', translate: '0px 0px' }}
      >
        <div
          style={{
            height: '100%',
            background: '#FFFFFF',
            borderRadius: 26,
            border: '1px solid #E5E7EB',
            padding: '38px 34px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'space-between',
            textAlign: 'center',
            boxSizing: 'border-box',
            boxShadow: '0 8px 24px rgba(11,12,14,0.03)',
          }}
        >
          <div>
            <div style={{ fontSize: 30, fontWeight: 600, color: '#0B0C0E' }}>Scenario / Input</div>
            <div
              style={{
                display: 'inline-block',
                marginTop: 14,
                background: '#EEF1F5',
                color: '#4B5563',
                padding: '7px 18px',
                borderRadius: 999,
                fontSize: 17,
                fontWeight: 600,
              }}
            >
              Unstructured Context
            </div>
          </div>

          <div
            style={{
              background: '#F9FAFB',
              border: '1px solid #E5E7EB',
              borderRadius: 16,
              padding: '22px 24px',
              fontSize: 21,
              fontWeight: 500,
              lineHeight: 1.42,
              color: '#1F2937',
              width: '100%',
              boxSizing: 'border-box',
            }}
          >
            &quot;Order #402 arrived damaged, can I get a replacement or refund?&quot;
          </div>

          <p style={{ fontSize: 20, color: C.muted, lineHeight: 1.42, margin: 0 }}>
            Real-world user scenarios are contextual, nuanced, and unmapped.
          </p>
        </div>

        <svg viewBox="0 0 74 40" style={{ width: '100%', height: 40 }}>
          <line x1="6" y1="20" x2="58" y2="20" stroke="#0B0C0E" strokeWidth="2.5" />
          <polygon points="56,12 70,20 56,28" fill="#0B0C0E" />
        </svg>

        <div
          style={{
            height: '100%',
            background: '#0B0C0E',
            color: '#FFFFFF',
            borderRadius: 26,
            padding: '38px 34px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'space-between',
            textAlign: 'center',
            boxSizing: 'border-box',
            boxShadow: '0 20px 44px rgba(11,12,14,0.16)',
          }}
        >
          <div>
            <div style={{ fontSize: 30, fontWeight: 600 }}>Predefined State Machine</div>
            <div
              style={{
                display: 'inline-block',
                marginTop: 14,
                background: 'var(--osd-accent)',
                color: '#0B0C0E',
                padding: '7px 20px',
                borderRadius: 999,
                fontSize: 17,
                fontWeight: 700,
              }}
            >
              Fixed If / Else Branching
            </div>
          </div>

          <div style={{ width: '100%' }}>
            <div style={{ fontSize: 19, color: '#9CA3AF', marginBottom: 16 }}>
              Rigid rule-based logic
            </div>
            <svg viewBox="0 0 460 116" style={{ width: '100%', height: 112 }}>
              <rect x="4" y="34" width="112" height="44" rx="10" fill="#171A1F" stroke="#2D323B" />
              <text x="60" y="61" textAnchor="middle" fill="#D1D5DB" fontSize="14" fontWeight="500">
                User Input
              </text>
              <line x1="116" y1="56" x2="146" y2="56" stroke="#6B7280" strokeWidth="1.8" />
              <polygon points="144,51 153,56 144,61" fill="#6B7280" />

              <rect x="154" y="34" width="166" height="44" rx="10" fill="#171A1F" stroke="#2D323B" />
              <text x="237" y="61" textAnchor="middle" fill="#E5E7EB" fontSize="14" fontWeight="500">
                Evaluates Fixed Rules
              </text>

              <path d="M 320 56 C 336 56, 336 28, 354 28" fill="none" stroke="#6B7280" strokeWidth="1.8" />
              <path d="M 320 56 C 336 56, 336 84, 354 84" fill="none" stroke="#6B7280" strokeWidth="1.8" />

              <rect x="356" y="8" width="98" height="40" rx="10" fill="#171A1F" stroke="#2D323B" />
              <text x="405" y="33" textAnchor="middle" fill="#D1D5DB" fontSize="14">
                Option 1
              </text>
              <rect x="356" y="64" width="98" height="40" rx="10" fill="#171A1F" stroke="#2D323B" />
              <text x="405" y="89" textAnchor="middle" fill="#D1D5DB" fontSize="14">
                Option 2
              </text>
            </svg>
            <div style={{ fontSize: 19, color: '#9CA3AF', marginTop: 14 }}>
              Executes pre-programmed pathways only
            </div>
          </div>

          <div
            style={{
              width: '100%',
              background: 'rgba(245, 158, 11, 0.14)',
              border: '1px solid rgba(245, 158, 11, 0.34)',
              color: '#FBBF24',
              borderRadius: 12,
              padding: '11px 16px',
              fontSize: 16,
              fontWeight: 600,
            }}
          >
            ⚠ No scenario analysis • Unable to reason on context
          </div>
        </div>

        <svg viewBox="0 0 74 40" style={{ width: '100%', height: 40 }}>
          <line x1="6" y1="20" x2="58" y2="20" stroke="#0B0C0E" strokeWidth="2.5" />
          <polygon points="56,12 70,20 56,28" fill="#0B0C0E" />
        </svg>

        <div
          style={{
            height: '100%',
            background: '#FFFFFF',
            borderRadius: 26,
            border: '2px solid #FBCACA',
            padding: '38px 34px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'space-between',
            textAlign: 'center',
            boxSizing: 'border-box',
          }}
        >
          <div>
            <div style={{ fontSize: 30, fontWeight: 600, color: '#0B0C0E' }}>Predefined Output</div>
            <div
              style={{
                display: 'inline-block',
                marginTop: 14,
                background: '#FEE2E2',
                color: '#B91C1C',
                padding: '7px 18px',
                borderRadius: 999,
                fontSize: 17,
                fontWeight: 600,
              }}
            >
              Static / Fallback State
            </div>
          </div>

          <p style={{ fontSize: 20, color: C.muted, lineHeight: 1.42, margin: 0 }}>
            Requires user input to match mapped states exactly.
          </p>

          <div
            style={{
              background: '#F9FAFB',
              border: '1px solid #E5E7EB',
              borderRadius: 16,
              padding: '20px 22px',
              fontSize: 20,
              fontWeight: 500,
              lineHeight: 1.4,
              color: '#374151',
              width: '100%',
              boxSizing: 'border-box',
            }}
          >
            Reverts to fallback menu or generic response
          </div>

          <div
            style={{
              width: '100%',
              background: '#FEE2E2',
              color: '#B91C1C',
              borderRadius: 12,
              padding: '11px 16px',
              fontSize: 16,
              fontWeight: 600,
            }}
          >
            ⓘ Unable to adapt to unmapped scenario
          </div>
        </div>
      </div>
    </div>
  );
};

const Slide05AgenticSoftware: Page = () => {
  const animate = useIsActivePage();
  const [completed, setCompleted] = useState(false);
  const isDone = !animate || completed;

  return (
    <div
      className="rab-deck"
      style={{
        width: '100%',
        height: '100%',
        background: C.obsidian,
        color: '#FFFFFF',
        fontFamily: 'var(--osd-font-body)',
        padding: '44px 80px 52px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        boxSizing: 'border-box',
      }}
    >
      <TopNav section="THE WHY" dark />

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginTop: 14 }}>
        <h2
          style={{
            fontFamily: 'var(--osd-font-display)',
            fontSize: 64,
            fontWeight: 500,
            lineHeight: 1.12,
            letterSpacing: '-0.03em',
            margin: 0,
          }}
        >
          <TextGenerate text="Agentic AI apps" active={animate} />
          <Highlight active={animate} delayMs={210}>
            now
          </Highlight>
        </h2>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <Pill bg="#C7F938" color="#0B0C0E">
            Analyze → Tools → Decide → Act
          </Pill>
        </div>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '0.78fr 1.22fr',
          gap: 32,
          flex: 1,
          marginTop: 24,
          alignItems: 'center',
        }}
      >
        <div
          style={{
            height: 640,
            background: '#101216',
            border: `1px solid ${C.charcoalBorder}`,
            borderRadius: 30,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 20,
            boxSizing: 'border-box',
          }}
        >
          <svg viewBox="0 0 560 520" style={{ width: '100%', height: '100%' }}>
            <circle cx="280" cy="260" r="162" fill="none" stroke="#252932" strokeWidth="3" />
            <circle
              cx="280"
              cy="260"
              r="162"
              fill="none"
              stroke="#C7F938"
              strokeWidth="4"
              strokeLinecap="round"
              strokeDasharray="88 168"
              style={{ animation: animate ? 'rab-beam-flow 2.2s linear infinite' : undefined }}
            />
            <circle cx="280" cy="260" r="64" fill="#0B0C0E" stroke="#C7F938" strokeWidth="2" />
            <text x="280" y="256" textAnchor="middle" fill="#C7F938" fontSize="18" fontWeight="700">
              AGENT
            </text>
            <text x="280" y="279" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="600">
              LOOP
            </text>

            <rect x="190" y="42" width="180" height="62" rx="31" fill="#C7F938" />
            <text x="280" y="80" textAnchor="middle" fill="#0B0C0E" fontSize="19" fontWeight="700">
              1. Analyze
            </text>

            <rect x="368" y="229" width="180" height="62" rx="31" fill="#FFFFFF" />
            <text x="458" y="267" textAnchor="middle" fill="#0B0C0E" fontSize="19" fontWeight="700">
              2. Tools
            </text>

            <rect x="190" y="416" width="180" height="62" rx="31" fill="#1E2229" stroke="#C7F938" strokeWidth="2" />
            <text x="280" y="454" textAnchor="middle" fill="#FFFFFF" fontSize="19" fontWeight="700">
              3. Decide
            </text>

            {!isDone && (
              <rect
                x="4"
                y="221"
                width="196"
                height="78"
                rx="39"
                fill="rgba(199,249,56,0.22)"
                stroke="rgba(199,249,56,0.55)"
                strokeWidth="2"
              />
            )}
            <rect
              x="12"
              y="229"
              width="180"
              height="62"
              rx="31"
              fill={isDone ? '#EAE8F9' : '#C7F938'}
            />
            <text x="102" y="267" textAnchor="middle" fill="#0B0C0E" fontSize="19" fontWeight="700">
              4. Act
            </text>
          </svg>
        </div>

        <div
          onClick={() => setCompleted((c) => !c)}
          style={{
            height: 640,
            background: '#FFFFFF',
            color: '#0B0C0E',
            borderRadius: 30,
            padding: '26px 32px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            boxSizing: 'border-box',
            cursor: 'pointer',
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              paddingBottom: 16,
              borderBottom: '1px solid #F1F3F5',
            }}
          >
            <div style={{ fontSize: 22, fontWeight: 700 }}>E-Commerce Support Agent</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7, fontSize: 16, fontWeight: 600, color: '#15803D' }}>
                <span style={{ width: 9, height: 9, borderRadius: 999, background: '#22C55E' }} />
                {isDone ? 'Workflow Completed' : 'Workflow Active'}
              </span>
              <span
                style={{
                  padding: '6px 14px',
                  borderRadius: 999,
                  background: '#F3F4F6',
                  fontSize: 15,
                  fontWeight: 600,
                  color: '#374151',
                }}
              >
                {isDone ? 'Agentic Loop ✓' : 'Click to Finish →'}
              </span>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginTop: 14 }}>
            <div
              style={{
                width: 42,
                height: 42,
                borderRadius: 999,
                background: '#0B0C0E',
                color: '#FFFFFF',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 18,
                fontWeight: 700,
                flexShrink: 0,
              }}
            >
              U
            </div>
            <div
              style={{
                background: '#F3F4F6',
                borderRadius: 16,
                padding: '12px 20px',
                fontSize: 19,
                fontWeight: 500,
              }}
            >
              Order #402 arrived damaged — swap for Medium?
            </div>
          </div>

          <div
            style={{
              background: '#F9FAFB',
              border: '1px solid #E5E7EB',
              borderRadius: 20,
              padding: '18px 24px',
              margin: '14px 0',
              display: 'flex',
              flexDirection: 'column',
              gap: 10,
              fontFamily: C.mono,
              fontSize: 15,
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                paddingBottom: 10,
                borderBottom: '1px solid #E5E7EB',
                fontFamily: 'var(--osd-font-body)',
              }}
            >
              <span style={{ fontSize: 14, fontWeight: 700, letterSpacing: '0.08em', color: C.muted }}>
                WORKFLOW EXECUTION
              </span>
              <span
                style={{
                  padding: '5px 14px',
                  borderRadius: 999,
                  background: isDone ? '#DCFCE7' : 'var(--osd-accent)',
                  color: isDone ? '#15803D' : '#0B0C0E',
                  fontSize: 14,
                  fontWeight: 700,
                }}
              >
                {isDone ? '✓ Completed in 1.4s' : 'Processing Act step'}
              </span>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>
                <strong>1. Analyze</strong> → Intent: Swap damaged item (#402) for Medium
              </span>
              <span style={{ color: '#15803D', fontWeight: 600 }}>✓ Verified</span>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>
                <strong>2. Tools</strong> · Order DB (#402)
              </span>
              <span style={{ color: '#15803D' }}>Verified purchase ✓</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', paddingLeft: 96 }}>
              <span>· Medium Stock</span>
              <span style={{ color: '#15803D' }}>14 Available ✓</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', paddingLeft: 96 }}>
              <span>· Return Policy</span>
              <span style={{ color: '#15803D' }}>Damage eligible ✓</span>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>
                <strong>3. Decide</strong> → Action approved: Exchange Order #402 for Medium
              </span>
              <span style={{ color: '#15803D', fontWeight: 600 }}>✓ Approved</span>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>
                <strong>4. Act</strong> · Create replacement order #402-B
              </span>
              <span style={{ color: '#15803D' }}>Created ✓</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', paddingLeft: 76 }}>
              <span>· Send response message</span>
              <span style={{ color: isDone ? '#15803D' : '#6B7280', fontWeight: 600 }}>
                {isDone ? 'Sent ✓' : '◌ Drafting message...'}
              </span>
            </div>
          </div>

          {isDone ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 14 }}>
                <div
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 999,
                    background: 'var(--osd-accent)',
                    color: '#0B0C0E',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 18,
                    fontWeight: 700,
                    flexShrink: 0,
                  }}
                >
                  ✦
                </div>
                <div
                  style={{
                    background: '#F3F4F6',
                    borderRadius: 16,
                    padding: '12px 18px',
                    fontSize: 17,
                    lineHeight: 1.42,
                    color: '#111827',
                  }}
                >
                  I&apos;ve verified your order #402 and processed the exchange. A Medium size
                  replacement (Order #402-B) has been created and is on its way to you!
                </div>
              </div>
              <div
                style={{
                  border: '1px solid #E5E7EB',
                  borderRadius: 14,
                  padding: '10px 18px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  color: '#9CA3AF',
                  fontSize: 16,
                }}
              >
                <span>Type a message or follow up...</span>
                <span>➤</span>
              </div>
            </div>
          ) : (
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <div
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 999,
                  background: '#F3F4F6',
                  color: '#6B7280',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 18,
                  fontWeight: 700,
                }}
              >
                •••
              </div>
              <div
                style={{
                  background: '#F3F4F6',
                  borderRadius: 16,
                  padding: '14px 20px',
                  fontSize: 18,
                  color: '#4B5563',
                }}
              >
                Agent is typing response... [Creating confirmation message]
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const Slide06InsideSoftware: Page = () => {
  const animate = useIsActivePage();

  return (
    <div
      className="rab-deck"
      style={{
        width: '100%',
        height: '100%',
        background: 'var(--osd-bg)',
        color: 'var(--osd-text)',
        fontFamily: 'var(--osd-font-body)',
        padding: '44px 80px 56px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        boxSizing: 'border-box',
      }}
    >
      <TopNav section="THE WHY" />

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '0.84fr 1.16fr',
          gap: 44,
          flex: 1,
          marginTop: 28,
          alignItems: 'center',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 26 }}>
          <h2
            style={{
              fontFamily: 'var(--osd-font-display)',
              fontSize: 64,
              fontWeight: 500,
              lineHeight: 1.12,
              letterSpacing: '-0.03em',
              margin: 0,
            }}
          >
            <TextGenerate text="AI lives" active={animate} />
            <Highlight active={animate} delayMs={160}>
              inside
            </Highlight>{' '}
            <TextGenerate text="real software" active={animate} startDelayMs={190} />
          </h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{ background: C.mist, borderRadius: 24, padding: '24px 28px' }}>
              <Pill bg="#0B0C0E" color="#FFFFFF">
                The Car · Web App
              </Pill>
              <div style={{ fontSize: 23, fontWeight: 600, marginTop: 12 }}>
                React UI · Express API · Database
              </div>
            </div>

            <div style={{ background: 'var(--osd-accent)', borderRadius: 24, padding: '24px 28px' }}>
              <Pill bg="#0B0C0E" color="#C7F938">
                The Autopilot · Agentic AI
              </Pill>
              <div style={{ fontSize: 23, fontWeight: 600, marginTop: 12 }}>
                LLM Brain · Tools · Vector Memory
              </div>
            </div>
          </div>
        </div>

        <MorphElement id="flow-hero-card">
          <div style={{ height: 610, borderRadius: 32, background: C.obsidian }}>
            <div
              style={{
                width: '100%',
                height: '100%',
                borderRadius: 32,
                overflow: 'hidden',
                position: 'relative',
              }}
            >
              <img
                src={carBw}
                alt="Minimalist monochrome electric vehicle"
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              />
              <div
                style={{
                  position: 'absolute',
                  top: 26,
                  right: 26,
                  background: 'var(--osd-accent)',
                  color: '#0B0C0E',
                  borderRadius: 22,
                  padding: '18px 24px',
                  boxShadow: '0 16px 38px rgba(0,0,0,0.18)',
                }}
              >
                <div style={{ fontSize: 13, fontWeight: 700, letterSpacing: '0.08em' }}>
                  PLUG-IN MODULE
                </div>
                <div style={{ fontSize: 22, fontWeight: 700, marginTop: 4 }}>
                  Agentic Autopilot ↗
                </div>
              </div>

              <div
                style={{
                  position: 'absolute',
                  bottom: 24,
                  left: 24,
                  right: 24,
                  background: 'rgba(11,12,14,0.90)',
                  color: '#FFFFFF',
                  borderRadius: 999,
                  padding: '14px 26px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontSize: 18,
                  fontWeight: 500,
                }}
              >
                <span>Build the Car first</span>
                <span style={{ color: '#C7F938', fontWeight: 600 }}>Then plug in Autopilot →</span>
              </div>
            </div>
          </div>
        </MorphElement>
      </div>
    </div>
  );
};

const Slide07FrontendReact: Page = () => {
  const animate = useIsActivePage();

  return (
    <div
      className="rab-deck"
      style={{
        width: '100%',
        height: '100%',
        background: 'var(--osd-bg)',
        color: 'var(--osd-text)',
        fontFamily: 'var(--osd-font-body)',
        padding: '44px 80px 56px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        boxSizing: 'border-box',
      }}
    >
      <TopNav section="THE WHY" />

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '0.8fr 1.2fr',
          gap: 48,
          flex: 1,
          marginTop: 28,
          alignItems: 'center',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <Pill bg={C.mist} color="#0B0C0E">
            Layer 01 · Frontend
          </Pill>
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
            <TextGenerate text="UI blocks with" active={animate} />
            <Highlight active={animate} delayMs={190}>
              React.js
            </Highlight>
          </h2>
          <p style={{ fontSize: 24, color: C.muted, margin: 0 }}>
            Fast Single Page Apps built from modular Lego components.
          </p>
        </div>

        <MorphElement id="flow-hero-card">
          <div
            style={{
              height: 600,
              background: C.mist,
              borderRadius: 32,
              padding: 32,
              display: 'flex',
              flexDirection: 'column',
              gap: 20,
              boxSizing: 'border-box',
            }}
          >
            <div
              style={{
                height: 74,
                borderRadius: 20,
                background: '#FFFFFF',
                border: '2px dashed #9CA3AF',
                padding: '0 26px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <span style={{ fontFamily: C.mono, fontSize: 19, fontWeight: 600 }}>
                &lt;Navbar /&gt;
              </span>
              <Pill bg="#0B0C0E" color="#FFFFFF">
                SPA Header
              </Pill>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1.05fr', gap: 20, flex: 1 }}>
              <div
                style={{
                  background: '#FFFFFF',
                  borderRadius: 22,
                  border: '2px dashed #D1D5DB',
                  padding: 22,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
              >
                <div style={{ height: 170, borderRadius: 14, background: C.mist }} />
                <span style={{ fontFamily: C.mono, fontSize: 18, fontWeight: 600 }}>
                  &lt;ProductCard /&gt;
                </span>
              </div>

              <div
                style={{
                  background: '#FFFFFF',
                  borderRadius: 22,
                  border: '2px dashed #D1D5DB',
                  padding: 22,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
              >
                <div style={{ height: 170, borderRadius: 14, background: C.mist }} />
                <span style={{ fontFamily: C.mono, fontSize: 18, fontWeight: 600 }}>
                  &lt;ProductCard /&gt;
                </span>
              </div>

              <div
                style={{
                  background: C.obsidian,
                  color: '#FFFFFF',
                  borderRadius: 22,
                  padding: 24,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
              >
                <span style={{ fontFamily: C.mono, fontSize: 18, color: '#C7F938', fontWeight: 600 }}>
                  &lt;ChatWidget /&gt;
                </span>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  <div style={{ background: '#1B1E24', padding: '10px 14px', borderRadius: 12, fontSize: 16 }}>
                    &quot;Swap #402?&quot;
                  </div>
                  <div style={{ background: '#C7F938', color: '#0B0C0E', padding: '10px 14px', borderRadius: 12, fontSize: 16, fontWeight: 600 }}>
                    &quot;Medium shipped ✓&quot;
                  </div>
                </div>
              </div>
            </div>
          </div>
        </MorphElement>
      </div>
    </div>
  );
};

const Slide08BackendExpress: Page = () => {
  const animate = useIsActivePage();

  return (
    <div
      className="rab-deck"
      style={{
        width: '100%',
        height: '100%',
        background: 'var(--osd-bg)',
        color: 'var(--osd-text)',
        fontFamily: 'var(--osd-font-body)',
        padding: '44px 80px 56px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        boxSizing: 'border-box',
      }}
    >
      <TopNav section="THE WHY" />

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginTop: 18 }}>
        <h2
          style={{
            fontFamily: 'var(--osd-font-display)',
            fontSize: 64,
            fontWeight: 500,
            lineHeight: 1.12,
            letterSpacing: '-0.03em',
            margin: 0,
          }}
        >
          <TextGenerate text="Layer 2 —" active={animate} />
          <Highlight active={animate} delayMs={170}>
            Express.js
          </Highlight>{' '}
          <TextGenerate text="backend" active={animate} startDelayMs={200} />
        </h2>
        <Pill bg={C.mist} color="#0B0C0E">
          Request ↔ Server ↔ Database
        </Pill>
      </div>

      <div style={{ position: 'relative', width: 1760, height: 600 }}>
        <svg viewBox="0 0 1760 600" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
          <line x1="460" y1="275" x2="646" y2="275" stroke="#0B0C0E" strokeWidth="3" />
          <polygon points="642,267 660,275 642,283" fill="#0B0C0E" />
          <text x="556" y="255" textAnchor="middle" fill="#0B0C0E" fontSize="17" fontWeight="600">
            Request
          </text>

          <line x1="660" y1="325" x2="474" y2="325" stroke="#9CA3AF" strokeWidth="3" />
          <polygon points="478,317 460,325 478,333" fill="#9CA3AF" />
          <text x="556" y="354" textAnchor="middle" fill="#5E626A" fontSize="17">
            Response
          </text>

          <line x1="1100" y1="275" x2="1286" y2="275" stroke="#0B0C0E" strokeWidth="3" />
          <polygon points="1282,267 1300,275 1282,283" fill="#0B0C0E" />
          <text x="1196" y="255" textAnchor="middle" fill="#0B0C0E" fontSize="17" fontWeight="600">
            Query
          </text>

          <line x1="1300" y1="325" x2="1114" y2="325" stroke="#9CA3AF" strokeWidth="3" />
          <polygon points="1118,317 1100,325 1118,333" fill="#9CA3AF" />
          <text x="1196" y="354" textAnchor="middle" fill="#5E626A" fontSize="17">
            Data
          </text>
        </svg>

        <MorphElement id="bento-react">
          <div
            style={{
              position: 'absolute',
              left: 30,
              top: 205,
              width: 430,
              height: 190,
              borderRadius: 28,
              background: C.mist,
              padding: '32px 36px',
              boxSizing: 'border-box',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              gap: 10,
            }}
          >
            <Pill bg="#FFFFFF" color="#0B0C0E">
              Frontend
            </Pill>
            <div style={{ fontSize: 32, fontWeight: 600 }}>React.js UI</div>
          </div>
        </MorphElement>

        <MorphElement id="bento-express">
          <div
            style={{
              position: 'absolute',
              left: 660,
              top: 205,
              width: 440,
              height: 190,
              borderRadius: 28,
              background: C.obsidian,
              color: '#FFFFFF',
              padding: '32px 36px',
              boxSizing: 'border-box',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              gap: 10,
            }}
          >
            <Pill bg="#C7F938" color="#0B0C0E">
              Secure Engine
            </Pill>
            <div style={{ fontSize: 32, fontWeight: 600 }}>Express.js API</div>
          </div>
        </MorphElement>

        <MorphElement id="bento-db">
          <div
            style={{
              position: 'absolute',
              left: 1300,
              top: 205,
              width: 430,
              height: 190,
              borderRadius: 28,
              background: C.mist,
              padding: '32px 36px',
              boxSizing: 'border-box',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              gap: 10,
            }}
          >
            <Pill bg="#FFFFFF" color="#0B0C0E">
              Storage
            </Pill>
            <div style={{ fontSize: 32, fontWeight: 600 }}>App Database</div>
          </div>
        </MorphElement>
      </div>
    </div>
  );
};

const Slide09AgenticLayer: Page = () => {
  const animate = useIsActivePage();

  return (
    <div
      className="rab-deck"
      style={{
        width: '100%',
        height: '100%',
        background: C.obsidian,
        color: '#FFFFFF',
        fontFamily: 'var(--osd-font-body)',
        padding: '44px 80px 56px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        boxSizing: 'border-box',
      }}
    >
      <TopNav section="THE WHY" dark />

      <div style={{ marginTop: 18 }}>
        <h2
          style={{
            fontFamily: 'var(--osd-font-display)',
            fontSize: 64,
            fontWeight: 500,
            lineHeight: 1.12,
            letterSpacing: '-0.03em',
            margin: 0,
          }}
        >
          <TextGenerate text="Layer 3 — plug in" active={animate} />
          <Highlight active={animate} delayMs={210}>
            Agentic AI
          </Highlight>
        </h2>
      </div>

      <div style={{ position: 'relative', width: 1760, height: 620 }}>
        <svg viewBox="0 0 1760 620" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
          <line x1="460" y1="125" x2="660" y2="125" stroke="#4B5563" strokeWidth="3" />
          <line x1="1100" y1="125" x2="1300" y2="125" stroke="#4B5563" strokeWidth="3" />
          <line x1="880" y1="215" x2="880" y2="330" stroke="#262A33" strokeWidth="5" />
          <line
            x1="880"
            y1="215"
            x2="880"
            y2="330"
            stroke="#C7F938"
            strokeWidth="5"
            strokeLinecap="round"
            strokeDasharray="28 60"
            style={{ animation: animate ? 'rab-beam-flow 1.5s linear infinite' : undefined }}
          />
        </svg>

        <MorphElement id="bento-react">
          <div
            style={{
              position: 'absolute',
              left: 30,
              top: 34,
              width: 430,
              height: 180,
              borderRadius: 28,
              background: C.charcoal,
              border: `1px solid ${C.charcoalBorder}`,
              color: '#FFFFFF',
              padding: '28px 34px',
              boxSizing: 'border-box',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              gap: 8,
            }}
          >
            <Pill bg="#1F232A" color="#FFFFFF">
              Frontend
            </Pill>
            <div style={{ fontSize: 30, fontWeight: 600 }}>React.js UI</div>
          </div>
        </MorphElement>

        <MorphElement id="bento-express">
          <div
            style={{
              position: 'absolute',
              left: 660,
              top: 34,
              width: 440,
              height: 180,
              borderRadius: 28,
              background: '#FFFFFF',
              color: '#0B0C0E',
              padding: '28px 34px',
              boxSizing: 'border-box',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              gap: 8,
            }}
          >
            <Pill bg="#0B0C0E" color="#C7F938">
              Orchestrator
            </Pill>
            <div style={{ fontSize: 30, fontWeight: 600 }}>Express.js API</div>
          </div>
        </MorphElement>

        <MorphElement id="bento-db">
          <div
            style={{
              position: 'absolute',
              left: 1300,
              top: 34,
              width: 430,
              height: 180,
              borderRadius: 28,
              background: C.charcoal,
              border: `1px solid ${C.charcoalBorder}`,
              color: '#FFFFFF',
              padding: '28px 34px',
              boxSizing: 'border-box',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              gap: 8,
            }}
          >
            <Pill bg="#1F232A" color="#FFFFFF">
              Storage
            </Pill>
            <div style={{ fontSize: 30, fontWeight: 600 }}>App Database</div>
          </div>
        </MorphElement>

        <div
          style={{
            position: 'absolute',
            left: 260,
            top: 330,
            width: 1240,
            height: 252,
            borderRadius: 32,
            background: 'var(--osd-accent)',
            color: '#0B0C0E',
            padding: '30px 40px',
            boxSizing: 'border-box',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            boxShadow: '0 0 64px rgba(199,249,56,0.22)',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ fontSize: 30, fontWeight: 700 }}>Agentic AI Engine</div>
            <Pill bg="#0B0C0E" color="#C7F938">
              Connected ↗
            </Pill>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 18 }}>
            <div style={{ background: '#FFFFFF', borderRadius: 20, padding: '18px 22px' }}>
              <div style={{ fontSize: 22, fontWeight: 700 }}>LLM Brain</div>
              <div style={{ fontSize: 17, color: C.muted }}>Reasoning &amp; Routing</div>
            </div>
            <div style={{ background: '#0B0C0E', color: '#FFFFFF', borderRadius: 20, padding: '18px 22px' }}>
              <div style={{ fontSize: 22, fontWeight: 700, color: '#C7F938' }}>Tool Calling</div>
              <div style={{ fontSize: 17, color: C.mutedDark }}>Catalog &amp; Orders</div>
            </div>
            <div style={{ background: '#FFFFFF', borderRadius: 20, padding: '18px 22px' }}>
              <div style={{ fontSize: 22, fontWeight: 700 }}>Pinecone DB</div>
              <div style={{ fontSize: 17, color: C.muted }}>Semantic FAQ Memory</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const Slide10CapstoneShowcase: Page = () => {
  const animate = useIsActivePage();
  const [videoIdx, setVideoIdx] = useState<number | null>(null);

  const openDemo = () => setVideoIdx(0);
  const nextVideo = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setVideoIdx((curr) => (curr === null ? 0 : (curr + 1) % DEMO_VIDEOS.length));
  };
  const prevVideo = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setVideoIdx((curr) =>
      curr === null ? 0 : (curr - 1 + DEMO_VIDEOS.length) % DEMO_VIDEOS.length,
    );
  };

  return (
    <div
      className="rab-deck"
      style={{
        width: '100%',
        height: '100%',
        position: 'relative',
        background: 'var(--osd-bg)',
        color: 'var(--osd-text)',
        fontFamily: 'var(--osd-font-body)',
        padding: '44px 80px 52px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        boxSizing: 'border-box',
      }}
    >
      <TopNav section="CAPSTONE" />

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginTop: 18 }}>
        <h2
          style={{
            fontFamily: 'var(--osd-font-display)',
            fontSize: 60,
            fontWeight: 500,
            lineHeight: 1.12,
            letterSpacing: '-0.03em',
            margin: 0,
          }}
        >
          <TextGenerate text="What you build by" active={animate} />
          <Highlight active={animate} delayMs={210}>
            Day 60
          </Highlight>
        </h2>

        <div style={{ display: 'flex', gap: 10 }}>
          <Pill bg={C.mist} color="#0B0C0E">React Storefront</Pill>
          <Pill bg={C.mist} color="#0B0C0E">Express API</Pill>
          <Pill bg="#0B0C0E" color="#C7F938">Autonomous Support Agent</Pill>
        </div>
      </div>

      <div
        onClick={openDemo}
        style={{
          height: 676,
          marginTop: 22,
          borderRadius: 30,
          background: C.mist,
          border: `1.5px solid ${C.border}`,
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          cursor: 'pointer',
          boxShadow: '0 22px 54px rgba(11,12,14,0.08)',
        }}
      >
        <div
          style={{
            height: 48,
            background: '#FFFFFF',
            borderBottom: `1px solid ${C.border}`,
            padding: '0 24px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', gap: 8 }}>
            <span style={{ width: 12, height: 12, borderRadius: 999, background: '#E5E7EB' }} />
            <span style={{ width: 12, height: 12, borderRadius: 999, background: '#E5E7EB' }} />
            <span style={{ width: 12, height: 12, borderRadius: 999, background: '#0B0C0E' }} />
          </div>
          <span style={{ fontFamily: C.mono, fontSize: 14, color: C.muted }}>
            vogue-storefront.app · Click to launch interactive demo
          </span>
          <Pill bg="#C7F938" color="#0B0C0E">5 Demo Clips ▶</Pill>
        </div>

        <div style={{ flex: 1, position: 'relative', overflow: 'hidden', background: '#0B0C0E' }}>
          <img
            src={demoCover}
            alt="VOGUE E-Commerce Storefront Capstone"
            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
          />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background:
                'linear-gradient(180deg, rgba(11,12,14,0.02) 55%, rgba(11,12,14,0.68) 100%)',
              display: 'flex',
              alignItems: 'flex-end',
              justifyContent: 'space-between',
              padding: '28px 34px',
            }}
          >
            <div style={{ display: 'flex', gap: 10 }}>
              <Pill bg="rgba(255,255,255,0.92)" color="#0B0C0E">1. Home</Pill>
              <Pill bg="rgba(255,255,255,0.92)" color="#0B0C0E">2. Search</Pill>
              <Pill bg="rgba(255,255,255,0.92)" color="#0B0C0E">3. Details</Pill>
              <Pill bg="rgba(255,255,255,0.92)" color="#0B0C0E">4. Cart</Pill>
              <Pill bg="#C7F938" color="#0B0C0E">5. AI Chatbot</Pill>
            </div>
            <div
              style={{
                background: '#0B0C0E',
                color: '#FFFFFF',
                padding: '14px 28px',
                borderRadius: 999,
                fontSize: 19,
                fontWeight: 600,
                display: 'inline-flex',
                alignItems: 'center',
                gap: 12,
                boxShadow: '0 14px 32px rgba(0,0,0,0.28)',
              }}
            >
              <span>Click to Zoom &amp; Play Demo</span>
              <span style={{ color: '#C7F938' }}>▶</span>
            </div>
          </div>
        </div>
      </div>

      {videoIdx !== null && (
        <div
          style={{
            position: 'absolute',
            inset: 28,
            zIndex: 30,
            borderRadius: 30,
            background: '#08090A',
            border: '2px solid #262A32',
            boxShadow: '0 32px 96px rgba(0,0,0,0.65)',
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
            animation: `rab-zoom-in 320ms ${EASE_FLOW} both`,
          }}
        >
          <div
            style={{
              height: 62,
              padding: '0 26px',
              background: '#111317',
              borderBottom: '1px solid #23272F',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <Pill bg="#C7F938" color="#0B0C0E">
                {DEMO_VIDEOS[videoIdx].num} / 05
              </Pill>
              <span style={{ color: '#FFFFFF', fontSize: 20, fontWeight: 600 }}>
                {DEMO_VIDEOS[videoIdx].label}
              </span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <button
                type="button"
                onClick={prevVideo}
                style={{
                  border: '1px solid #2E333D',
                  background: '#1A1D24',
                  color: '#FFFFFF',
                  padding: '8px 18px',
                  borderRadius: 999,
                  fontSize: 15,
                  fontWeight: 600,
                  cursor: 'pointer',
                  fontFamily: 'inherit',
                }}
              >
                ← Prev
              </button>
              <button
                type="button"
                onClick={nextVideo}
                style={{
                  border: 'none',
                  background: '#C7F938',
                  color: '#0B0C0E',
                  padding: '8px 20px',
                  borderRadius: 999,
                  fontSize: 15,
                  fontWeight: 700,
                  cursor: 'pointer',
                  fontFamily: 'inherit',
                }}
              >
                Next Clip →
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setVideoIdx(null);
                }}
                style={{
                  border: '1px solid #2E333D',
                  background: '#1A1D24',
                  color: '#FFFFFF',
                  width: 38,
                  height: 38,
                  borderRadius: 999,
                  fontSize: 18,
                  cursor: 'pointer',
                }}
              >
                ✕
              </button>
            </div>
          </div>

          <div style={{ flex: 1, position: 'relative', background: '#000000', minHeight: 0 }}>
            <video
              key={DEMO_VIDEOS[videoIdx].src}
              src={DEMO_VIDEOS[videoIdx].src}
              autoPlay
              controls
              playsInline
              style={{ width: '100%', height: '100%', objectFit: 'contain', display: 'block' }}
            />
            <div
              onClick={nextVideo}
              title="Click right side for next demo video"
              style={{
                position: 'absolute',
                top: 0,
                right: 0,
                bottom: 68,
                width: '22%',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'flex-end',
                paddingRight: 28,
                background: 'linear-gradient(90deg, transparent 0%, rgba(8,9,10,0.45) 100%)',
              }}
            >
              <div
                style={{
                  background: 'rgba(11,12,14,0.85)',
                  border: '1.5px solid #C7F938',
                  color: '#C7F938',
                  width: 56,
                  height: 56,
                  borderRadius: 999,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 26,
                  fontWeight: 700,
                }}
              >
                →
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const Slide11LearningByBuilding: Page = () => {
  const animate = useIsActivePage();

  return (
    <div
      className="rab-deck"
      style={{
        width: '100%',
        height: '100%',
        background: 'var(--osd-bg)',
        color: 'var(--osd-text)',
        fontFamily: 'var(--osd-font-body)',
        padding: '44px 80px 52px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        boxSizing: 'border-box',
      }}
    >
      <TopNav section="CAPSTONE" />

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginTop: 16 }}>
        <h2
          style={{
            fontFamily: 'var(--osd-font-display)',
            fontSize: 60,
            fontWeight: 500,
            lineHeight: 1.12,
            letterSpacing: '-0.03em',
            margin: 0,
          }}
        >
          <TextGenerate text="Building" active={animate} />
          <Highlight active={animate} delayMs={160}>
            block by block
          </Highlight>{' '}
          <TextGenerate text="as we learn" active={animate} startDelayMs={200} />
        </h2>
        <Pill bg={C.mist} color="#0B0C0E">
          Every Module Ships a Real Feature
        </Pill>
      </div>

      <div
        className="rab-grid-steps"
        style={{
          display: 'grid',
          gridTemplateColumns: '1.15fr 1fr 1fr',
          gap: 22,
          flex: 1,
          marginTop: 24,
          minHeight: 0,
        }}
      >
        <Steps>
          <Step duration={240}>
            <div
              style={{
                height: '100%',
                background: C.mist,
                borderRadius: 28,
                padding: 24,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: 16,
                boxSizing: 'border-box',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Pill bg="#0B0C0E" color="#C7F938">Block 01</Pill>
                <span style={{ fontSize: 16, fontWeight: 600, color: C.muted }}>
                  After Building UI with React
                </span>
              </div>

              <div style={{ flex: 1, display: 'grid', gridTemplateRows: '1fr 1fr', gap: 12, minHeight: 0 }}>
                <div style={{ borderRadius: 16, overflow: 'hidden', border: `1px solid ${C.border}`, background: '#FFFFFF' }}>
                  <img
                    src={block1a}
                    alt="Home Hero UI built with React"
                    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                  />
                </div>
                <div style={{ borderRadius: 16, overflow: 'hidden', border: `1px solid ${C.border}`, background: '#FFFFFF' }}>
                  <img
                    src={block1b}
                    alt="Product Detail UI built with React"
                    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                  />
                </div>
              </div>

              <div>
                <div style={{ fontSize: 24, fontWeight: 600 }}>Storefront &amp; Product UI</div>
                <div style={{ fontSize: 17, color: C.muted, marginTop: 2 }}>
                  Components, Props &amp; Tailwind CSS
                </div>
              </div>
            </div>
          </Step>

          <Step duration={240}>
            <div
              style={{
                height: '100%',
                background: C.obsidian,
                color: '#FFFFFF',
                borderRadius: 28,
                padding: 24,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: 16,
                boxSizing: 'border-box',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Pill bg="#1E2228" color="#C7F938">Block 02</Pill>
                <span style={{ fontSize: 16, fontWeight: 600, color: C.mutedDark }}>
                  After useState &amp; Hooks
                </span>
              </div>

              <div style={{ flex: 1, borderRadius: 18, overflow: 'hidden', border: '1px solid #262A32', background: '#FFFFFF', minHeight: 0 }}>
                <img
                  src={block2}
                  alt="Interactive Shopping Cart built with useState"
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                />
              </div>

              <div>
                <div style={{ fontSize: 24, fontWeight: 600 }}>Interactive Shopping Cart</div>
                <div style={{ fontSize: 17, color: C.mutedDark, marginTop: 2 }}>
                  Live quantity, totals &amp; state updates
                </div>
              </div>
            </div>
          </Step>

          <Step duration={260}>
            <div
              style={{
                height: '100%',
                background: 'var(--osd-accent)',
                color: '#0B0C0E',
                borderRadius: 28,
                padding: 24,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: 16,
                boxSizing: 'border-box',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Pill bg="#0B0C0E" color="#C7F938">Block 03</Pill>
                <span style={{ fontSize: 16, fontWeight: 700, color: '#1A2405' }}>
                  After APIs in React
                </span>
              </div>

              <div style={{ flex: 1, borderRadius: 18, overflow: 'hidden', border: '1px solid rgba(11,12,14,0.14)', background: '#FFFFFF', minHeight: 0 }}>
                <img
                  src={block3}
                  alt="Live Search and Filters connected to API"
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                />
              </div>

              <div>
                <div style={{ fontSize: 24, fontWeight: 700 }}>Live Search &amp; Filters</div>
                <div style={{ fontSize: 17, color: '#1A2405', fontWeight: 500, marginTop: 2 }}>
                  Axios API fetch + dynamic filtering
                </div>
              </div>
            </div>
          </Step>
        </Steps>
      </div>
    </div>
  );
};

const Slide12SectionDivider: Page = () => {
  const animate = useIsActivePage();

  return (
    <div
      className="rab-deck"
      style={{
        width: '100%',
        height: '100%',
        background: C.obsidian,
        color: '#FFFFFF',
        fontFamily: 'var(--osd-font-body)',
        padding: '44px 80px 56px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        boxSizing: 'border-box',
      }}
    >
      <TopNav section="ROADMAP" dark />

      <MorphElement id="flow-hero-card">
        <div
          style={{
            height: 680,
            borderRadius: 34,
            background: C.charcoal,
            border: `1px solid ${C.charcoalBorder}`,
          }}
        >
          <div
            style={{
              width: '100%',
              height: '100%',
              borderRadius: 34,
              overflow: 'hidden',
              position: 'relative',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              textAlign: 'center',
              padding: 48,
              boxSizing: 'border-box',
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
                opacity: 0.65,
                pointerEvents: 'none',
              }}
            />
            <div style={{ position: 'relative', zIndex: 2 }}>
              <Pill bg="#0B0C0E" color="#C7F938">
                COURSE SYLLABUS
              </Pill>
              <h2
                style={{
                  fontFamily: 'var(--osd-font-display)',
                  fontSize: 90,
                  fontWeight: 500,
                  lineHeight: 1.08,
                  letterSpacing: '-0.035em',
                  margin: '26px 0 22px',
                }}
              >
                <TextGenerate text="From Day 1 to" active={animate} />
                <Highlight active={animate} delayMs={210}>
                  Demo Day
                </Highlight>
              </h2>
              <div style={{ display: 'flex', justifyContent: 'center', gap: 12, marginTop: 12 }}>
                <Pill bg="#FFFFFF" color="#0B0C0E">Phase 1 · JS &amp; Git</Pill>
                <Pill bg="#1F232A" color="#FFFFFF">Phase 2 · React &amp; Express</Pill>
                <Pill bg="#C7F938" color="#0B0C0E">Phase 3 · Agentic AI</Pill>
              </div>
            </div>
          </div>
        </div>
      </MorphElement>

      <div />
    </div>
  );
};

const Slide13ThreePhaseRoadmap: Page = () => {
  const animate = useIsActivePage();

  return (
    <div
      className="rab-deck"
      style={{
        width: '100%',
        height: '100%',
        background:
          'radial-gradient(circle at 92% 90%, rgba(199,249,56,0.22), transparent 34%), #FBFBFD',
        color: 'var(--osd-text)',
        fontFamily: 'var(--osd-font-body)',
        padding: '44px 80px 44px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        boxSizing: 'border-box',
      }}
    >
      <TopNav section="ROADMAP" />

      <div style={{ marginTop: 12, marginBottom: 22 }}>
        <h2
          style={{
            fontFamily: 'var(--osd-font-display)',
            fontSize: 66,
            fontWeight: 600,
            lineHeight: 1.1,
            letterSpacing: '-0.03em',
            margin: 0,
          }}
        >
          <TextGenerate text="The 3-phase" active={animate} />
          <Highlight active={animate} delayMs={180}>
            roadmap
          </Highlight>
        </h2>
      </div>

      <div
        className="rab-grid-steps"
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr 1fr',
          gap: 24,
          flex: 1,
          minHeight: 0,
        }}
      >
        <Steps>
          <Step duration={240}>
            <div
              style={{
                height: '100%',
                borderRadius: 30,
                overflow: 'hidden',
                position: 'relative',
                background: '#EEF0F5',
                border: '1px solid #E5E7EB',
                padding: '34px 36px 38px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                boxSizing: 'border-box',
              }}
            >
              <img
                src={roadmap1}
                alt=""
                style={{
                  position: 'absolute',
                  inset: 0,
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  pointerEvents: 'none',
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background:
                    'linear-gradient(180deg, rgba(242,244,248,0.12) 0%, rgba(242,244,248,0.88) 72%, rgba(242,244,248,0.96) 100%)',
                  pointerEvents: 'none',
                }}
              />
              <div style={{ position: 'relative', zIndex: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <CircleBadge bg="#0B0C0E" color="#FFFFFF" size={44}>1</CircleBadge>
                <Pill bg="rgba(255,255,255,0.88)" color="#0B0C0E">Phase 01</Pill>
              </div>
              <div style={{ position: 'relative', zIndex: 2 }}>
                <h3 style={{ fontSize: 40, fontWeight: 600, letterSpacing: '-0.02em', margin: '0 0 14px' }}>
                  Core JS &amp; Git
                </h3>
                <div style={{ marginBottom: 16 }}>
                  <Pill bg="rgba(255,255,255,0.85)" color="#1F2937">
                    ◈ Foundation · Structure
                  </Pill>
                </div>
                <p style={{ fontSize: 21, color: '#4B5563', lineHeight: 1.42, margin: 0 }}>
                  Learn the basics and set up your development workflow.
                </p>
              </div>
            </div>
          </Step>

          <Step duration={240}>
            <div
              style={{
                height: '100%',
                borderRadius: 30,
                overflow: 'hidden',
                position: 'relative',
                background: C.obsidian,
                color: '#FFFFFF',
                padding: '34px 36px 38px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                boxSizing: 'border-box',
              }}
            >
              <img
                src={roadmap2}
                alt=""
                style={{
                  position: 'absolute',
                  inset: 0,
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  pointerEvents: 'none',
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background:
                    'linear-gradient(180deg, rgba(8,9,10,0.12) 0%, rgba(8,9,10,0.78) 72%, rgba(8,9,10,0.95) 100%)',
                  pointerEvents: 'none',
                }}
              />
              <div style={{ position: 'relative', zIndex: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <CircleBadge bg="#FFFFFF" color="#0B0C0E" size={44}>2</CircleBadge>
                <Pill bg="rgba(255,255,255,0.14)" color="#FFFFFF">Phase 02</Pill>
              </div>
              <div style={{ position: 'relative', zIndex: 2 }}>
                <h3 style={{ fontSize: 40, fontWeight: 600, letterSpacing: '-0.02em', margin: '0 0 14px' }}>
                  React &amp; Express
                </h3>
                <div style={{ marginBottom: 16 }}>
                  <Pill bg="rgba(255,255,255,0.14)" color="#E5E7EB">
                    ⚡ Development · Connection
                  </Pill>
                </div>
                <p style={{ fontSize: 21, color: '#D1D5DB', lineHeight: 1.42, margin: 0 }}>
                  Build full-stack applications with React and Express.
                </p>
              </div>
            </div>
          </Step>

          <Step duration={260}>
            <div
              style={{
                height: '100%',
                borderRadius: 30,
                overflow: 'hidden',
                position: 'relative',
                background: 'var(--osd-accent)',
                color: '#0B0C0E',
                padding: '34px 36px 38px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                boxSizing: 'border-box',
              }}
            >
              <img
                src={roadmap3}
                alt=""
                style={{
                  position: 'absolute',
                  inset: 0,
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  pointerEvents: 'none',
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background:
                    'linear-gradient(180deg, rgba(11,18,4,0.10) 0%, rgba(199,249,56,0.88) 64%, rgba(199,249,56,0.98) 100%)',
                  pointerEvents: 'none',
                }}
              />
              <div style={{ position: 'relative', zIndex: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Pill bg="rgba(11,12,14,0.78)" color="#C7F938">Phase 03</Pill>
                <CircleBadge bg="#FFFFFF" color="#0B0C0E" size={44}>→</CircleBadge>
              </div>
              <div style={{ position: 'relative', zIndex: 2 }}>
                <h3 style={{ fontSize: 40, fontWeight: 600, letterSpacing: '-0.02em', margin: '0 0 14px' }}>
                  Agentic AI
                </h3>
                <div style={{ marginBottom: 16 }}>
                  <Pill bg="rgba(11,12,14,0.12)" color="#0B0C0E">
                    ✦ Intelligence · Autonomy
                  </Pill>
                </div>
                <p style={{ fontSize: 21, color: '#1A2405', fontWeight: 500, lineHeight: 1.42, margin: 0 }}>
                  Create intelligent systems that can act and reason.
                </p>
              </div>
            </div>
          </Step>
        </Steps>
      </div>

      <div
        style={{
          marginTop: 26,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 24,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <CircleBadge bg="#F3F4F6" color="#0B0C0E" size={44}>◈</CircleBadge>
          <span style={{ fontSize: 21, fontWeight: 600 }}>Foundation</span>
        </div>
        <div style={{ width: 220, height: 2, background: '#E5E7EB' }} />
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <CircleBadge bg="#0B0C0E" color="#FFFFFF" size={44}>⚡</CircleBadge>
          <span style={{ fontSize: 21, fontWeight: 600 }}>Application</span>
        </div>
        <div style={{ width: 220, height: 2, background: '#E5E7EB' }} />
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <CircleBadge bg="#C7F938" color="#0B0C0E" size={44}>✦</CircleBadge>
          <span style={{ fontSize: 21, fontWeight: 600 }}>Intelligence</span>
        </div>
      </div>
    </div>
  );
};

const Slide14Phase1Foundations: Page = () => {
  const animate = useIsActivePage();

  return (
    <div
      className="rab-deck"
      style={{
        width: '100%',
        height: '100%',
        background: 'var(--osd-bg)',
        color: 'var(--osd-text)',
        fontFamily: 'var(--osd-font-body)',
        padding: '44px 80px 56px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        boxSizing: 'border-box',
      }}
    >
      <TopNav section="ROADMAP" />

      <div style={{ marginTop: 18 }}>
        <Pill bg={C.mist} color="#0B0C0E">Phase 01</Pill>
        <h2
          style={{
            fontFamily: 'var(--osd-font-display)',
            fontSize: 62,
            fontWeight: 500,
            lineHeight: 1.12,
            letterSpacing: '-0.03em',
            margin: '14px 0 0',
          }}
        >
          <TextGenerate text="JS & Git" active={animate} />
          <Highlight active={animate} delayMs={180}>foundations</Highlight>
        </h2>
      </div>

      <div
        className="rab-grid-steps"
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr 1fr',
          gap: 24,
          flex: 1,
          marginTop: 28,
        }}
      >
        <Steps>
          <Step duration={230}>
            <div style={{ height: '100%', boxSizing: 'border-box', background: C.mist, borderRadius: 28, padding: 36, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <CircleBadge bg="#0B0C0E" color="#C7F938" size={48}>&#123; &#125;</CircleBadge>
              <div>
                <div style={{ fontSize: 30, fontWeight: 600, marginBottom: 14 }}>Data &amp; Arrays</div>
                <Pill bg="#0B0C0E" color="#FFFFFF">map · filter · objects</Pill>
              </div>
            </div>
          </Step>

          <Step duration={230}>
            <div style={{ height: '100%', boxSizing: 'border-box', background: C.mist, borderRadius: 28, padding: 36, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <CircleBadge bg="#0B0C0E" color="#FFFFFF" size={48}>⏱</CircleBadge>
              <div>
                <div style={{ fontSize: 30, fontWeight: 600, marginBottom: 14 }}>Sync vs. Async</div>
                <Pill bg="#0B0C0E" color="#C7F938">Promises · async/await</Pill>
              </div>
            </div>
          </Step>

          <Step duration={250}>
            <MorphElement id="flow-hero-card">
              <div style={{ height: '100%', boxSizing: 'border-box', background: 'var(--osd-accent)', borderRadius: 28, padding: 36, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <CircleBadge bg="#0B0C0E" color="#FFFFFF" size={48}>⎇</CircleBadge>
                <div>
                  <div style={{ fontSize: 30, fontWeight: 600, marginBottom: 14 }}>Git &amp; GitHub</div>
                  <Pill bg="#0B0C0E" color="#C7F938">commit · branch · push</Pill>
                </div>
              </div>
            </MorphElement>
          </Step>
        </Steps>
      </div>
    </div>
  );
};

const BentoModuleSlide = ({
  modNum,
  titleLead,
  titleHighlight,
  r1,
  t1,
  r2,
  t2,
  r3,
  t3,
  r4,
  t4,
  diagram,
  active,
}: {
  modNum: string;
  titleLead: string;
  titleHighlight: string;
  r1: string;
  t1: string;
  r2: string;
  t2: string;
  r3: string;
  t3: string;
  r4?: string;
  t4?: string;
  diagram: React.ReactNode;
  active: boolean;
}) => (
  <div
    className="rab-deck"
    style={{
      width: '100%',
      height: '100%',
      background: 'var(--osd-bg)',
      color: 'var(--osd-text)',
      fontFamily: 'var(--osd-font-body)',
      padding: '44px 80px 56px',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      boxSizing: 'border-box',
    }}
  >
    <TopNav section="ROADMAP" />

    <div
      style={{
        display: 'grid',
        gridTemplateColumns: '0.92fr 1.08fr',
        gap: 48,
        flex: 1,
        marginTop: 28,
        alignItems: 'center',
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: 30 }}>
        <div>
          <MorphElement id="flow-mod-pill">
            <span
              style={{
                display: 'inline-flex',
                padding: '8px 18px',
                borderRadius: 999,
                background: C.mist,
                color: '#0B0C0E',
                fontSize: 16,
                fontWeight: 600,
              }}
            >
              {modNum}
            </span>
          </MorphElement>
          <h2
            style={{
              fontFamily: 'var(--osd-font-display)',
              fontSize: 58,
              fontWeight: 500,
              lineHeight: 1.12,
              letterSpacing: '-0.03em',
              margin: '16px 0 0',
            }}
          >
            <TextGenerate text={titleLead} active={active} />
            <Highlight active={active} delayMs={170}>
              {titleHighlight}
            </Highlight>
          </h2>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px 0', borderBottom: `1px solid ${C.border}`, fontSize: 24, fontWeight: 500 }}>
            <span>{r1}</span>
            <Pill bg="#0B0C0E" color="#FFFFFF">{t1}</Pill>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px 0', borderBottom: `1px solid ${C.border}`, fontSize: 24, fontWeight: 500 }}>
            <span>{r2}</span>
            <Pill bg="#0B0C0E" color="#FFFFFF">{t2}</Pill>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px 0', borderBottom: r4 ? `1px solid ${C.border}` : 'none', fontSize: 24, fontWeight: 500 }}>
            <span>{r3}</span>
            <Pill bg="#0B0C0E" color="#C7F938">{t3}</Pill>
          </div>
          {r4 && t4 && (
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px 0', fontSize: 24, fontWeight: 500 }}>
              <span>{r4}</span>
              <Pill bg={C.highlight} color="#0B0C0E">{t4}</Pill>
            </div>
          )}
        </div>
      </div>

      <MorphElement id="flow-hero-card">
        <div
          style={{
            height: 590,
            background: C.mist,
            borderRadius: 32,
            padding: 36,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxSizing: 'border-box',
          }}
        >
          {diagram}
        </div>
      </MorphElement>
    </div>
  </div>
);

const Slide15Mod1Foundations: Page = () => {
  const animate = useIsActivePage();
  return (
    <BentoModuleSlide
      modNum="Phase 02 · Module 01"
      titleLead="React"
      titleHighlight="foundations"
      r1="Project setup"
      t1="Vite"
      r2="UI markup"
      t2="JSX"
      r3="Modular blocks"
      t3="Components"
      active={animate}
      diagram={
        <svg viewBox="0 0 680 440" style={{ width: '100%', height: '100%' }}>
          <rect x="240" y="36" width="200" height="72" rx="20" fill="#0B0C0E" />
          <text x="340" y="80" textAnchor="middle" fill="#C7F938" fontSize="24" fontWeight="700" fontFamily="JetBrains Mono, monospace">&lt;App /&gt;</text>
          <path d="M 340 108 V 180 M 120 180 H 560 M 120 180 V 230 M 340 180 V 230 M 560 180 V 230" stroke="#0B0C0E" strokeWidth="2.5" fill="none" />
          <rect x="30" y="230" width="180" height="80" rx="18" fill="#FFFFFF" stroke="#E5E7EB" strokeWidth="2" />
          <text x="120" y="277" textAnchor="middle" fill="#0B0C0E" fontSize="20" fontWeight="600" fontFamily="JetBrains Mono, monospace">&lt;Navbar /&gt;</text>
          <rect x="250" y="230" width="180" height="80" rx="18" fill="#FFFFFF" stroke="#E5E7EB" strokeWidth="2" />
          <text x="340" y="277" textAnchor="middle" fill="#0B0C0E" fontSize="20" fontWeight="600" fontFamily="JetBrains Mono, monospace">&lt;Shop /&gt;</text>
          <rect x="470" y="230" width="180" height="80" rx="18" fill="#C7F938" />
          <text x="560" y="277" textAnchor="middle" fill="#0B0C0E" fontSize="20" fontWeight="700" fontFamily="JetBrains Mono, monospace">&lt;Chat /&gt;</text>
          <line x1="340" y1="310" x2="340" y2="352" stroke="#9CA3AF" strokeWidth="2.5" />
          <rect x="235" y="352" width="210" height="58" rx="16" fill="#EAE8F9" />
          <text x="340" y="388" textAnchor="middle" fill="#0B0C0E" fontSize="18" fontWeight="600" fontFamily="JetBrains Mono, monospace">&lt;ProductCard /&gt;</text>
        </svg>
      }
    />
  );
};

const Slide16Mod2UserInterfaces: Page = () => {
  const animate = useIsActivePage();
  return (
    <BentoModuleSlide
      modNum="Phase 02 · Module 02"
      titleLead="User"
      titleHighlight="interfaces"
      r1="Component inputs"
      t1="Props"
      r2="Dynamic logic"
      t2="Expressions"
      r3="Utility styling"
      t3="Tailwind CSS"
      active={animate}
      diagram={
        <svg viewBox="0 0 720 420" style={{ width: '100%', height: '100%' }}>
          <rect x="30" y="76" width="250" height="268" rx="12" fill="#FFFFFF" stroke="#9CA3AF" strokeWidth="2" strokeDasharray="8 6" />
          <text x="155" y="118" textAnchor="middle" fill="#5E626A" fontSize="16" fontFamily="JetBrains Mono, monospace">Unstyled Box</text>
          <rect x="60" y="140" width="190" height="90" fill="#F2F3F6" />
          <rect x="60" y="250" width="130" height="16" fill="#E5E7EB" />
          <rect x="60" y="282" width="90" height="28" stroke="#9CA3AF" fill="none" />
          <line x1="305" y1="210" x2="395" y2="210" stroke="#0B0C0E" strokeWidth="3.5" />
          <polygon points="395,201 414,210 395,219" fill="#0B0C0E" />
          <text x="358" y="188" textAnchor="middle" fill="#0B0C0E" fontSize="16" fontWeight="700">Tailwind</text>
          <rect x="435" y="64" width="256" height="292" rx="28" fill="#0B0C0E" />
          <rect x="459" y="88" width="208" height="122" rx="18" fill="#C7F938" />
          <text x="563" y="248" textAnchor="middle" fill="#FFFFFF" fontSize="22" fontWeight="600">Studio Hoodie</text>
          <rect x="459" y="276" width="208" height="52" rx="26" fill="#FFFFFF" />
          <text x="563" y="309" textAnchor="middle" fill="#0B0C0E" fontSize="18" fontWeight="700">Buy · $68</text>
        </svg>
      }
    />
  );
};

const Slide17Mod3HooksState: Page = () => {
  const animate = useIsActivePage();
  return (
    <BentoModuleSlide
      modNum="Phase 02 · Module 03"
      titleLead="Hooks &"
      titleHighlight="state"
      r1="Reactive state"
      t1="useState"
      r2="Controlled inputs"
      t2="Forms"
      r3="Live UI updates"
      t3="Re-render"
      active={animate}
      diagram={
        <svg viewBox="0 0 680 440" style={{ width: '100%', height: '100%' }}>
          <circle cx="340" cy="220" r="142" fill="none" stroke="#D1D5DB" strokeWidth="3" />
          <circle cx="340" cy="220" r="142" fill="none" stroke="#0B0C0E" strokeWidth="4" strokeDasharray="70 150" style={{ animation: animate ? 'rab-beam-flow 2.4s linear infinite' : undefined }} />
          <rect x="220" y="36" width="240" height="70" rx="35" fill="#FFFFFF" stroke="#E5E7EB" strokeWidth="2" />
          <text x="340" y="79" textAnchor="middle" fill="#0B0C0E" fontSize="21" fontWeight="600">1. Input</text>
          <rect x="424" y="250" width="236" height="74" rx="37" fill="#0B0C0E" />
          <text x="542" y="294" textAnchor="middle" fill="#C7F938" fontSize="21" fontWeight="700" fontFamily="JetBrains Mono, monospace">2. setState()</text>
          <rect x="20" y="250" width="236" height="74" rx="37" fill="#C7F938" />
          <text x="138" y="294" textAnchor="middle" fill="#0B0C0E" fontSize="21" fontWeight="700">3. Re-render</text>
        </svg>
      }
    />
  );
};

const Slide18Mod4EffectsPersistence: Page = () => {
  const animate = useIsActivePage();
  return (
    <BentoModuleSlide
      modNum="Phase 02 · Module 04"
      titleLead="Effects &"
      titleHighlight="persistence"
      r1="Lifecycle sync"
      t1="useEffect"
      r2="Browser persistence"
      t2="localStorage"
      r3="DOM references"
      t3="useRef"
      r4="Virtual DOM & Fiber"
      t4="Reconciliation"
      active={animate}
      diagram={
        <svg viewBox="0 0 700 440" style={{ width: '100%', height: '100%' }}>
          <text x="170" y="58" textAnchor="middle" fill="#5E626A" fontSize="16" fontWeight="700">PREV V-DOM</text>
          <circle cx="170" cy="115" r="28" fill="#FFFFFF" stroke="#D1D5DB" strokeWidth="2" />
          <line x1="170" y1="143" x2="105" y2="210" stroke="#D1D5DB" strokeWidth="2" />
          <line x1="170" y1="143" x2="235" y2="210" stroke="#D1D5DB" strokeWidth="2" />
          <circle cx="105" cy="232" r="24" fill="#FFFFFF" stroke="#D1D5DB" strokeWidth="2" />
          <circle cx="235" cy="232" r="24" fill="#FFFFFF" stroke="#D1D5DB" strokeWidth="2" />
          <text x="350" y="176" textAnchor="middle" fill="#0B0C0E" fontSize="18" fontWeight="700" fontFamily="JetBrains Mono, monospace">DIFF →</text>
          <text x="530" y="58" textAnchor="middle" fill="#0B0C0E" fontSize="16" fontWeight="700">NEXT V-DOM</text>
          <circle cx="530" cy="115" r="28" fill="#FFFFFF" stroke="#D1D5DB" strokeWidth="2" />
          <line x1="530" y1="143" x2="465" y2="210" stroke="#D1D5DB" strokeWidth="2" />
          <line x1="530" y1="143" x2="595" y2="210" stroke="#0B0C0E" strokeWidth="3" />
          <circle cx="465" cy="232" r="24" fill="#FFFFFF" stroke="#D1D5DB" strokeWidth="2" />
          <circle cx="595" cy="232" r="28" fill="#C7F938" stroke="#0B0C0E" strokeWidth="2" />
          <text x="595" y="238" textAnchor="middle" fill="#0B0C0E" fontSize="14" fontWeight="700">PATCH</text>
          <rect x="115" y="330" width="470" height="72" rx="20" fill="#0B0C0E" />
          <text x="350" y="373" textAnchor="middle" fill="#C7F938" fontSize="19" fontFamily="JetBrains Mono, monospace">localStorage.setItem(&apos;cart&apos;) ✓</text>
        </svg>
      }
    />
  );
};

const Slide19Mod5RoutingContext: Page = () => {
  const animate = useIsActivePage();
  return (
    <BentoModuleSlide
      modNum="Phase 02 · Module 05"
      titleLead="Routing &"
      titleHighlight="Context"
      r1="Basic & nested URLs"
      t1="React Router"
      r2="Dynamic route params"
      t2="useParams"
      r3="Shared global data"
      t3="Context API"
      active={animate}
      diagram={
        <svg viewBox="0 0 700 440" style={{ width: '100%', height: '100%' }}>
          <rect x="170" y="42" width="360" height="78" rx="39" fill="#0B0C0E" />
          <text x="350" y="89" textAnchor="middle" fill="#C7F938" fontSize="22" fontWeight="700" fontFamily="JetBrains Mono, monospace">&lt;Context.Provider /&gt;</text>
          <path d="M 350 120 L 120 250 M 350 120 L 350 250 M 350 120 L 580 250" stroke="#0B0C0E" strokeWidth="2.5" strokeDasharray="7 7" />
          <rect x="30" y="250" width="180" height="112" rx="22" fill="#FFFFFF" stroke="#E5E7EB" strokeWidth="2" />
          <text x="120" y="314" textAnchor="middle" fill="#0B0C0E" fontSize="21" fontWeight="700" fontFamily="JetBrains Mono, monospace">/shop</text>
          <rect x="260" y="250" width="180" height="112" rx="22" fill="#EAE8F9" />
          <text x="350" y="314" textAnchor="middle" fill="#0B0C0E" fontSize="21" fontWeight="700" fontFamily="JetBrains Mono, monospace">/item/:id</text>
          <rect x="490" y="250" width="180" height="112" rx="22" fill="#C7F938" />
          <text x="580" y="314" textAnchor="middle" fill="#0B0C0E" fontSize="21" fontWeight="700" fontFamily="JetBrains Mono, monospace">/support</text>
        </svg>
      }
    />
  );
};

const Slide20Mod6ApisAxios: Page = () => {
  const animate = useIsActivePage();
  return (
    <BentoModuleSlide
      modNum="Phase 02 · Module 06"
      titleLead="APIs in"
      titleHighlight="React"
      r1="Fetching external data"
      t1="REST JSON"
      r2="HTTP client setup"
      t2="Axios"
      r3="Loading & error states"
      t3="Async UX"
      active={animate}
      diagram={
        <svg viewBox="0 0 700 420" style={{ width: '100%', height: '100%' }}>
          <rect x="30" y="130" width="210" height="160" rx="24" fill="#FFFFFF" stroke="#E5E7EB" strokeWidth="2" />
          <text x="135" y="204" textAnchor="middle" fill="#0B0C0E" fontSize="24" fontWeight="600">React UI</text>
          <text x="135" y="236" textAnchor="middle" fill="#5E626A" fontSize="17" fontFamily="JetBrains Mono, monospace">axios.get()</text>
          <line x1="240" y1="185" x2="436" y2="185" stroke="#0B0C0E" strokeWidth="3" />
          <polygon points="436,177 454,185 436,193" fill="#0B0C0E" />
          <line x1="454" y1="235" x2="258" y2="235" stroke="#9CA3AF" strokeWidth="3" />
          <polygon points="258,227 240,235 258,243" fill="#9CA3AF" />
          <rect x="456" y="96" width="218" height="228" rx="24" fill="#0B0C0E" />
          <text x="565" y="146" textAnchor="middle" fill="#C7F938" fontSize="18" fontWeight="700" fontFamily="JetBrains Mono, monospace">200 OK · JSON</text>
          <text x="484" y="190" fill="#9CA3AF" fontSize="16" fontFamily="JetBrains Mono, monospace">&#123;</text>
          <text x="498" y="220" fill="#C7F938" fontSize="16" fontFamily="JetBrains Mono, monospace">&quot;order&quot;: 402,</text>
          <text x="498" y="250" fill="#FFFFFF" fontSize="16" fontFamily="JetBrains Mono, monospace">&quot;stock&quot;: 14</text>
          <text x="484" y="280" fill="#9CA3AF" fontSize="16" fontFamily="JetBrains Mono, monospace">&#125;</text>
        </svg>
      }
    />
  );
};

const Slide21ExpressBridge: Page = () => {
  const animate = useIsActivePage();

  return (
    <div
      className="rab-deck"
      style={{
        width: '100%',
        height: '100%',
        background: C.obsidian,
        color: '#FFFFFF',
        fontFamily: 'var(--osd-font-body)',
        padding: '44px 80px 56px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        boxSizing: 'border-box',
      }}
    >
      <TopNav section="ROADMAP" dark />

      <div style={{ marginTop: 18 }}>
        <h2
          style={{
            fontFamily: 'var(--osd-font-display)',
            fontSize: 64,
            fontWeight: 500,
            lineHeight: 1.12,
            letterSpacing: '-0.03em',
            margin: 0,
          }}
        >
          <TextGenerate text="The bridge —" active={animate} />
          <Highlight active={animate} delayMs={180}>Express.js</Highlight>
        </h2>
      </div>

      <MorphElement id="flow-hero-card">
        <div
          style={{
            height: 650,
            marginTop: 24,
            background: C.charcoal,
            border: `1px solid ${C.charcoalBorder}`,
            borderRadius: 32,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 36,
            boxSizing: 'border-box',
          }}
        >
          <svg viewBox="0 0 1620 420" style={{ width: '100%', height: '100%' }}>
            <rect x="40" y="120" width="380" height="180" rx="28" fill="#FFFFFF" />
            <text x="230" y="182" textAnchor="middle" fill="#5E626A" fontSize="15" fontWeight="700">PHASE 02</text>
            <text x="230" y="232" textAnchor="middle" fill="#0B0C0E" fontSize="34" fontWeight="700">React.js UI</text>

            <path d="M 420 210 C 520 110, 1100 110, 1200 210" fill="none" stroke="#262A33" strokeWidth="6" />
            <path
              d="M 420 210 C 520 110, 1100 110, 1200 210"
              fill="none"
              stroke="#C7F938"
              strokeWidth="6"
              strokeLinecap="round"
              strokeDasharray="70 160"
              style={{ animation: animate ? 'rab-beam-flow 2.2s linear infinite' : undefined }}
            />

            <rect x="590" y="106" width="440" height="206" rx="30" fill="#C7F938" />
            <text x="810" y="172" textAnchor="middle" fill="#0B0C0E" fontSize="15" fontWeight="700">THE BRIDGE</text>
            <text x="810" y="226" textAnchor="middle" fill="#0B0C0E" fontSize="36" fontWeight="700">Express.js API</text>
            <text x="810" y="264" textAnchor="middle" fill="#1A2405" fontSize="19" fontWeight="600">Routes · Keys · Tool Host</text>

            <rect x="1200" y="120" width="380" height="180" rx="28" fill="#08090A" stroke="#C7F938" strokeWidth="2.5" />
            <text x="1390" y="182" textAnchor="middle" fill="#C7F938" fontSize="15" fontWeight="700">PHASE 03</text>
            <text x="1390" y="232" textAnchor="middle" fill="#FFFFFF" fontSize="34" fontWeight="700">Agentic AI</text>
          </svg>
        </div>
      </MorphElement>
    </div>
  );
};

const BentoStageItem = ({
  num,
  title,
  sub,
  lime = false,
}: {
  num: string;
  title: string;
  sub: string;
  lime?: boolean;
}) => (
  <div
    style={{
      display: 'flex',
      alignItems: 'center',
      gap: 18,
      background: lime ? 'var(--osd-accent)' : C.mist,
      borderRadius: 22,
      padding: '18px 24px',
    }}
  >
    <CircleBadge bg="#0B0C0E" color={lime ? '#C7F938' : '#FFFFFF'} size={44}>
      {num}
    </CircleBadge>
    <div>
      <div style={{ fontSize: 22, fontWeight: 600, color: '#0B0C0E' }}>{title}</div>
      <div style={{ fontSize: 18, color: lime ? '#1A2405' : C.muted }}>{sub}</div>
    </div>
  </div>
);

const Slide22Phase3AMechanics: Page = () => {
  const animate = useIsActivePage();

  return (
    <div
      className="rab-deck"
      style={{
        width: '100%',
        height: '100%',
        background: 'var(--osd-bg)',
        color: 'var(--osd-text)',
        fontFamily: 'var(--osd-font-body)',
        padding: '44px 80px 56px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        boxSizing: 'border-box',
      }}
    >
      <TopNav section="ROADMAP" />

      <div style={{ marginTop: 14 }}>
        <MorphElement id="flow-mod-pill">
          <span style={{ display: 'inline-flex', padding: '8px 18px', borderRadius: 999, background: C.mist, fontSize: 16, fontWeight: 600 }}>
            Phase 3A · Modules 01–04
          </span>
        </MorphElement>
        <h2 style={{ fontFamily: 'var(--osd-font-display)', fontSize: 60, fontWeight: 500, lineHeight: 1.12, letterSpacing: '-0.03em', margin: '12px 0 0' }}>
          <TextGenerate text="Core agent" active={animate} />
          <Highlight active={animate} delayMs={170}>mechanics</Highlight>
        </h2>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 36, flex: 1, marginTop: 22, alignItems: 'center' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <Steps>
            <Step duration={210}><BentoStageItem num="01" title="Foundations" sub="Chatbot vs. Agent" /></Step>
            <Step duration={210}><BentoStageItem num="02" title="LLM API" sub="Node CLI loop & memory" /></Step>
            <Step duration={210}><BentoStageItem num="03" title="Tool Calling" sub="Product catalog loop" /></Step>
            <Step duration={210}><BentoStageItem num="04" title="Vector DB" sub="Pinecone & FAQ search" lime /></Step>
          </Steps>
        </div>

        <MorphElement id="flow-hero-card">
          <div style={{ height: 530, background: C.obsidian, borderRadius: 32, padding: 32, display: 'flex', alignItems: 'center', justifyContent: 'center', boxSizing: 'border-box' }}>
            <svg viewBox="0 0 740 460" style={{ width: '100%', height: '100%' }}>
              <rect x="240" y="40" width="260" height="108" rx="26" fill="#C7F938" />
              <text x="370" y="102" textAnchor="middle" fill="#0B0C0E" fontSize="26" fontWeight="700">LLM Agent</text>
              <path d="M 300 148 L 180 280 M 440 148 L 560 280" stroke="#C7F938" strokeWidth="3.5" />
              <rect x="40" y="280" width="280" height="126" rx="24" fill="#FFFFFF" />
              <text x="180" y="340" textAnchor="middle" fill="#0B0C0E" fontSize="22" fontWeight="700">Catalog Tool</text>
              <text x="180" y="370" textAnchor="middle" fill="#5E626A" fontSize="16" fontFamily="JetBrains Mono, monospace">getProduct()</text>
              <rect x="420" y="280" width="280" height="126" rx="24" fill="#EAE8F9" />
              <text x="560" y="340" textAnchor="middle" fill="#0B0C0E" fontSize="22" fontWeight="700">Pinecone DB</text>
              <text x="560" y="370" textAnchor="middle" fill="#0B0C0E" fontSize="16" fontFamily="JetBrains Mono, monospace">searchFAQ()</text>
            </svg>
          </div>
        </MorphElement>
      </div>
    </div>
  );
};

const Slide23Phase3BMultiAgent: Page = () => {
  const animate = useIsActivePage();

  return (
    <div
      className="rab-deck"
      style={{
        width: '100%',
        height: '100%',
        background: 'var(--osd-bg)',
        color: 'var(--osd-text)',
        fontFamily: 'var(--osd-font-body)',
        padding: '44px 80px 56px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        boxSizing: 'border-box',
      }}
    >
      <TopNav section="ROADMAP" />

      <div style={{ marginTop: 14 }}>
        <MorphElement id="flow-mod-pill">
          <span style={{ display: 'inline-flex', padding: '8px 18px', borderRadius: 999, background: C.mist, fontSize: 16, fontWeight: 600 }}>
            Phase 3B · Modules 05–08
          </span>
        </MorphElement>
        <h2 style={{ fontFamily: 'var(--osd-font-display)', fontSize: 60, fontWeight: 500, lineHeight: 1.12, letterSpacing: '-0.03em', margin: '12px 0 0' }}>
          <TextGenerate text="Routing &" active={animate} />
          <Highlight active={animate} delayMs={170}>evaluation</Highlight>
        </h2>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 36, flex: 1, marginTop: 22, alignItems: 'center' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <Steps>
            <Step duration={210}><BentoStageItem num="05" title="Wiring RAG" sub="Grounded answers" /></Step>
            <Step duration={210}><BentoStageItem num="06" title="Router Agent" sub="Answer vs. human handoff" /></Step>
            <Step duration={210}><BentoStageItem num="07" title="Responder Handoff" sub="Multi-agent fork" /></Step>
            <Step duration={210}><BentoStageItem num="08" title="Evaluator Agent" sub="Automated fact-checking" lime /></Step>
          </Steps>
        </div>

        <MorphElement id="flow-hero-card">
          <div style={{ height: 530, background: C.mist, borderRadius: 32, padding: 32, display: 'flex', alignItems: 'center', justifyContent: 'center', boxSizing: 'border-box' }}>
            <svg viewBox="0 0 740 480" style={{ width: '100%', height: '100%' }}>
              <rect x="270" y="20" width="200" height="58" rx="29" fill="#FFFFFF" stroke="#E5E7EB" strokeWidth="2" />
              <text x="370" y="56" textAnchor="middle" fill="#0B0C0E" fontSize="20" fontWeight="600">User</text>
              <line x1="370" y1="78" x2="370" y2="124" stroke="#0B0C0E" strokeWidth="3" />
              <rect x="240" y="124" width="260" height="70" rx="22" fill="#0B0C0E" />
              <text x="370" y="167" textAnchor="middle" fill="#C7F938" fontSize="22" fontWeight="700">Router</text>
              <path d="M 310 194 L 175 268 M 430 194 L 565 268" stroke="#0B0C0E" strokeWidth="3" />
              <rect x="45" y="268" width="260" height="72" rx="20" fill="#FFFFFF" stroke="#E5E7EB" strokeWidth="2" />
              <text x="175" y="312" textAnchor="middle" fill="#0B0C0E" fontSize="21" fontWeight="600">Responder</text>
              <rect x="435" y="268" width="260" height="72" rx="20" fill="#EAE8F9" />
              <text x="565" y="312" textAnchor="middle" fill="#0B0C0E" fontSize="21" fontWeight="600">Human Handoff</text>
              <line x1="175" y1="340" x2="175" y2="392" stroke="#0B0C0E" strokeWidth="3" />
              <rect x="45" y="392" width="260" height="66" rx="20" fill="#C7F938" />
              <text x="175" y="432" textAnchor="middle" fill="#0B0C0E" fontSize="20" fontWeight="700">✓ Evaluator</text>
            </svg>
          </div>
        </MorphElement>
      </div>
    </div>
  );
};

const Slide24Phase3CDemoDay: Page = () => {
  const animate = useIsActivePage();

  return (
    <div
      className="rab-deck"
      style={{
        width: '100%',
        height: '100%',
        background: C.obsidian,
        color: '#FFFFFF',
        fontFamily: 'var(--osd-font-body)',
        padding: '44px 80px 56px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        boxSizing: 'border-box',
      }}
    >
      <TopNav section="ROADMAP" dark />

      <div style={{ marginTop: 14 }}>
        <MorphElement id="flow-mod-pill">
          <span style={{ display: 'inline-flex', padding: '8px 18px', borderRadius: 999, background: '#1E2228', color: '#C7F938', fontSize: 16, fontWeight: 600 }}>
            Phase 3C · Modules 09–12
          </span>
        </MorphElement>
        <h2 style={{ fontFamily: 'var(--osd-font-display)', fontSize: 60, fontWeight: 500, lineHeight: 1.12, letterSpacing: '-0.03em', margin: '12px 0 0' }}>
          <TextGenerate text="Production &" active={animate} />
          <Highlight active={animate} delayMs={180}>Demo Day</Highlight>
        </h2>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 36, flex: 1, marginTop: 22, alignItems: 'center' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <Steps>
            <Step duration={210}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 18, background: C.charcoal, border: `1px solid ${C.charcoalBorder}`, borderRadius: 22, padding: '18px 24px' }}>
                <CircleBadge bg="#FFFFFF" color="#0B0C0E" size={44}>09</CircleBadge>
                <div>
                  <div style={{ fontSize: 22, fontWeight: 600 }}>Evaluation Gate</div>
                  <div style={{ fontSize: 18, color: C.mutedDark }}>Retry or escalate</div>
                </div>
              </div>
            </Step>
            <Step duration={210}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 18, background: C.charcoal, border: `1px solid ${C.charcoalBorder}`, borderRadius: 22, padding: '18px 24px' }}>
                <CircleBadge bg="#FFFFFF" color="#0B0C0E" size={44}>10</CircleBadge>
                <div>
                  <div style={{ fontSize: 22, fontWeight: 600 }}>Robustness Pass</div>
                  <div style={{ fontSize: 18, color: C.mutedDark }}>Edge cases &amp; loop caps</div>
                </div>
              </div>
            </Step>
            <Step duration={210}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 18, background: C.charcoal, border: `1px solid ${C.charcoalBorder}`, borderRadius: 22, padding: '18px 24px' }}>
                <CircleBadge bg="#FFFFFF" color="#0B0C0E" size={44}>11</CircleBadge>
                <div>
                  <div style={{ fontSize: 22, fontWeight: 600 }}>Chat UI</div>
                  <div style={{ fontSize: 18, color: C.mutedDark }}>Express + React integration</div>
                </div>
              </div>
            </Step>
            <Step duration={230}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 18, background: 'var(--osd-accent)', color: '#0B0C0E', borderRadius: 22, padding: '18px 24px' }}>
                <CircleBadge bg="#0B0C0E" color="#C7F938" size={44}>12</CircleBadge>
                <div>
                  <div style={{ fontSize: 22, fontWeight: 700 }}>Demo Day!</div>
                  <div style={{ fontSize: 18, color: '#1A2405', fontWeight: 500 }}>Present live</div>
                </div>
              </div>
            </Step>
          </Steps>
        </div>

        <MorphElement id="flow-hero-card">
          <div style={{ height: 530, borderRadius: 32, background: '#050607', border: `1px solid ${C.charcoalBorder}` }}>
            <div
              style={{
                width: '100%',
                height: '100%',
                borderRadius: 32,
                overflow: 'hidden',
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                padding: 32,
                boxSizing: 'border-box',
              }}
            >
              <img
                src={aiCore}
                alt="AI Core Sculpture"
                style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.88, pointerEvents: 'none' }}
              />
              <div style={{ position: 'relative', zIndex: 2, display: 'flex', justifyContent: 'space-between' }}>
                <Pill bg="rgba(255,255,255,0.94)" color="#0B0C0E">Pass · Retry · Escalate</Pill>
                <CircleBadge bg="#C7F938" color="#0B0C0E" size={42}>✓</CircleBadge>
              </div>

              <div
                style={{
                  position: 'relative',
                  zIndex: 2,
                  background: 'var(--osd-accent)',
                  color: '#0B0C0E',
                  borderRadius: 24,
                  padding: '22px 28px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <div>
                  <div style={{ fontSize: 13, fontWeight: 700, letterSpacing: '0.08em' }}>DAY 60</div>
                  <div style={{ fontSize: 28, fontWeight: 700 }}>Demo Day Spotlight</div>
                </div>
                <CircleBadge bg="#0B0C0E" color="#C7F938" size={44}>↗</CircleBadge>
              </div>
            </div>
          </div>
        </MorphElement>
      </div>
    </div>
  );
};

const Slide25ClassFormat: Page = () => {
  const animate = useIsActivePage();

  return (
    <div
      className="rab-deck"
      style={{
        width: '100%',
        height: '100%',
        background: 'var(--osd-bg)',
        color: 'var(--osd-text)',
        fontFamily: 'var(--osd-font-body)',
        padding: '44px 80px 56px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        boxSizing: 'border-box',
      }}
    >
      <TopNav section="ROADMAP" />

      <div style={{ marginTop: 18 }}>
        <Pill bg={C.mist} color="#0B0C0E">Logistics</Pill>
        <h2
          style={{
            fontFamily: 'var(--osd-font-display)',
            fontSize: 64,
            fontWeight: 500,
            lineHeight: 1.12,
            letterSpacing: '-0.03em',
            margin: '14px 0 0',
          }}
        >
          <TextGenerate text="Class" active={animate} />
          <Highlight active={animate} delayMs={160}>
            format
          </Highlight>
        </h2>
      </div>

      <div
        className="rab-grid-steps"
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 28,
          flex: 1,
          marginTop: 30,
        }}
      >
        <Steps>
          <Step duration={250}>
            <div
              style={{
                height: '100%',
                background: 'var(--osd-accent)',
                color: '#0B0C0E',
                borderRadius: 32,
                padding: 46,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                boxSizing: 'border-box',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Pill bg="#0B0C0E" color="#C7F938">Core Session</Pill>
                <CircleBadge bg="#0B0C0E" color="#FFFFFF" size={46}>⏱</CircleBadge>
              </div>
              <div>
                <div style={{ fontSize: 108, fontWeight: 500, letterSpacing: '-0.04em', lineHeight: 1 }}>
                  1.5 hrs
                </div>
                <div style={{ fontSize: 30, fontWeight: 600, marginTop: 16 }}>
                  Focused Live Class
                </div>
                <p style={{ fontSize: 22, color: '#1A2405', fontWeight: 500, lineHeight: 1.45, margin: '10px 0 0' }}>
                  Concept breakdown, live coding walkthroughs, and building each feature block
                  together.
                </p>
              </div>
            </div>
          </Step>

          <Step duration={250}>
            <div
              style={{
                height: '100%',
                background: C.obsidian,
                color: '#FFFFFF',
                borderRadius: 32,
                padding: 46,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                boxSizing: 'border-box',
                position: 'relative',
                overflow: 'hidden',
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
                  opacity: 0.52,
                  pointerEvents: 'none',
                }}
              />
              <div style={{ position: 'relative', zIndex: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Pill bg="#1E2228" color="#C7F938">Optional Bonus Time</Pill>
                <CircleBadge bg="#FFFFFF" color="#0B0C0E" size={46}>+</CircleBadge>
              </div>
              <div style={{ position: 'relative', zIndex: 2 }}>
                <div style={{ fontSize: 44, fontWeight: 600, lineHeight: 1.15 }}>
                  Extended Hands-On Practice
                </div>
                <p style={{ fontSize: 24, color: '#D1D5DB', lineHeight: 1.5, margin: '18px 0 0' }}>
                  Sometimes I&apos;ll extend class for extra practice, debugging, and live Q&amp;A
                  for anyone who wants to stay and build.
                </p>
              </div>
            </div>
          </Step>
        </Steps>
      </div>
    </div>
  );
};

const Slide26BeforeClassBegins: Page = () => {
  const animate = useIsActivePage();

  return (
    <div
      className="rab-deck"
      style={{
        width: '100%',
        height: '100%',
        background: 'var(--osd-bg)',
        color: 'var(--osd-text)',
        fontFamily: 'var(--osd-font-body)',
        padding: '44px 80px 56px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        boxSizing: 'border-box',
      }}
    >
      <TopNav section="ROADMAP" />

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginTop: 14 }}>
        <h2
          style={{
            fontFamily: 'var(--osd-font-display)',
            fontSize: 62,
            fontWeight: 500,
            lineHeight: 1.12,
            letterSpacing: '-0.03em',
            margin: 0,
          }}
        >
          <TextGenerate text="Before class" active={animate} />
          <Highlight active={animate} delayMs={180}>
            begins
          </Highlight>
        </h2>
        <Pill bg="#0B0C0E" color="#C7F938">Quick Setup Checklist</Pill>
      </div>

      <div
        className="rab-grid-steps"
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gridTemplateRows: '1fr 1fr',
          gap: 22,
          flex: 1,
          marginTop: 26,
        }}
      >
        <Steps>
          <Step duration={230}>
            <div
              style={{
                height: '100%',
                background: C.mist,
                borderRadius: 28,
                padding: '32px 36px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                boxSizing: 'border-box',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <CircleBadge bg="#0B0C0E" color="#C7F938" size={46}>01</CircleBadge>
                <Pill bg="#FFFFFF" color="#0B0C0E">Editor</Pill>
              </div>
              <div>
                <div style={{ fontSize: 30, fontWeight: 600 }}>Install VS Code</div>
                <p style={{ fontSize: 21, color: C.muted, margin: '8px 0 0', lineHeight: 1.4 }}>
                  Have Visual Studio Code installed and ready before our first coding session.
                </p>
              </div>
            </div>
          </Step>

          <Step duration={230}>
            <div
              style={{
                height: '100%',
                background: C.mist,
                borderRadius: 28,
                padding: '32px 36px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                boxSizing: 'border-box',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <CircleBadge bg="#0B0C0E" color="#FFFFFF" size={46}>02</CircleBadge>
                <Pill bg="#FFFFFF" color="#0B0C0E">Google Drive</Pill>
              </div>
              <div>
                <div style={{ fontSize: 30, fontWeight: 600 }}>Join the Drive Folder</div>
                <p style={{ fontSize: 21, color: C.muted, margin: '8px 0 0', lineHeight: 1.4 }}>
                  All recorded class videos, presentation slides, and notes are uploaded there.
                </p>
              </div>
            </div>
          </Step>

          <Step duration={230}>
            <div
              style={{
                height: '100%',
                background: C.obsidian,
                color: '#FFFFFF',
                borderRadius: 28,
                padding: '32px 36px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                boxSizing: 'border-box',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <CircleBadge bg="#C7F938" color="#0B0C0E" size={46}>03</CircleBadge>
                <Pill bg="#1E2228" color="#C7F938">WhatsApp Group</Pill>
              </div>
              <div>
                <div style={{ fontSize: 30, fontWeight: 600 }}>Stay Active on WhatsApp</div>
                <p style={{ fontSize: 21, color: '#D1D5DB', margin: '8px 0 0', lineHeight: 1.4 }}>
                  Check for official notices &amp; class timings from me, and ask any course or
                  out-of-course queries anytime.
                </p>
              </div>
            </div>
          </Step>

          <Step duration={240}>
            <div
              style={{
                height: '100%',
                background: 'var(--osd-accent)',
                color: '#0B0C0E',
                borderRadius: 28,
                padding: '32px 36px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                boxSizing: 'border-box',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <CircleBadge bg="#0B0C0E" color="#C7F938" size={46}>04</CircleBadge>
                <Pill bg="#0B0C0E" color="#FFFFFF">Punctuality</Pill>
              </div>
              <div>
                <div style={{ fontSize: 30, fontWeight: 700 }}>Join Class on Time</div>
                <p style={{ fontSize: 21, color: '#1A2405', fontWeight: 500, margin: '8px 0 0', lineHeight: 1.4 }}>
                  Log in right on schedule so we jump straight into live coding without delays.
                </p>
              </div>
            </div>
          </Step>
        </Steps>
      </div>
    </div>
  );
};

export const notes: (string | undefined)[] = [
  'Keep this waiting screen up 5–10 minutes before class begins so early joiners can grab coffee and test their mic.',
  'Introduce yourself: 3+ years shipping production software, full-stack React & Express systems, and practical Agentic AI.',
  'Run quick 30-second student intros: Name & background, coding experience, and one repetitive task they want AI to automate.',
  'Contrast traditional software first: predefined state machines only follow hardcoded if/else branches and fall back on unmapped scenarios.',
  'Click the right panel live to transition from the active Act step (drafting response) to the completed Order #402-B exchange confirmation.',
  'Use the Car + Autopilot metaphor: React & Express are the car; Agentic AI is the autopilot module plugged inside.',
  'Layer 1 is React.js—fast Single Page Applications composed from snap-together Lego components.',
  'Layer 2 is Express.js—keeping API keys, databases, and business logic safe on the server.',
  'Watch the architecture morph: Layer 3 plugs the Agentic AI Engine (LLM + Tools + Pinecone) right into Express.',
  'Click the storefront screenshot to zoom into the interactive demo player, then click the right side to step through all 5 clips (Home → Search → Details → Cart → AI Chatbot).',
  'Show how we build VOGUE block by block: Block 1 after React UI, Block 2 in useState, Block 3 in APIs.',
  'Quick breather slide before walking briskly through the 3-phase syllabus.',
  'High-level overview of our 3 phases: Core JS & Git, React & Express, and Agentic AI Engineering.',
  'Phase 1 refresher: arrays/objects, async/await Promises, and Git/GitHub workflow.',
  'Module 1 (~35s): Vite setup, JSX syntax, and reusable components.',
  'Module 2 (~35s): Props, JS expressions, and styling fast with Tailwind CSS.',
  'Module 3 (~35s): Reactive UI memory with useState and controlled forms.',
  'Module 4 (~40s): useEffect, localStorage persistence, useRef, and Virtual DOM reconciliation.',
  'Module 5 (~35s): Multi-page navigation with React Router DOM and shared state via Context API.',
  'Module 6 (~35s): Fetching external REST APIs cleanly with Axios.',
  'The Express.js Bridge: connecting our React frontend to the backend launchpad for Agentic AI.',
  'Phase 3A (Modules 01–04): Node CLI agent loop, live catalog tool calling, and Pinecone vector search.',
  'Phase 3B (Modules 05–08): Grounded RAG, intent routing, responder handoff, and an Evaluator judge agent.',
  'Phase 3C (Modules 09–12): Quality gates, loop caps, full-stack React Chat UI, and presenting live on Demo Day!',
  'Explain class format: 1.5 hours of focused live instruction, with occasional optional extended practice time for anyone who wants to stay and code.',
  'Wrap up with the quick before-class checklist: install VS Code, join the Google Drive folder, stay active in WhatsApp for notices & queries, and join on time!',
];

export const meta: SlideMeta = {
  title: 'React.js with Agentic AI — Bento Edition',
  theme: 'lime-obsidian-bento',
  createdAt: '2026-12-27T14:54:20.831Z',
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
  Slide25ClassFormat,
  Slide26BeforeClassBegins,
] satisfies Page[];
