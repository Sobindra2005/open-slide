import { javascript } from '@codemirror/lang-javascript';
import { EditorState } from '@codemirror/state';
import { oneDark } from '@codemirror/theme-one-dark';
import {
  type DesignSystem,
  type Page,
  type SlideMeta,
  type SlideTransition,
  useIsActivePage,
  useSlidePageNumber,
} from '@open-slide/core';
import { basicSetup, EditorView } from 'codemirror';
import { type CSSProperties, type ReactNode, useEffect, useRef, useState } from 'react';

const FONT_HREF =
  'https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap';
const FONT_LINK_ID = 'osd-webfont-js-revision-day-1';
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

const STYLE_ID = 'osd-styles-js-revision-day-1';
const DECK_CSS = `
.jsr-opt-btn {
  transition: transform 160ms cubic-bezier(0, 0, 0.2, 1), border-color 160ms ease, background-color 160ms ease;
  cursor: pointer;
}
.jsr-opt-btn:hover:not(:disabled) {
  transform: translateY(-2px);
}
.jsr-tab-btn {
  transition: background-color 160ms ease, color 160ms ease, border-color 160ms ease;
  cursor: pointer;
}
@media (prefers-reduced-motion: reduce) {
  .jsr-deck * {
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
  if (style.textContent !== DECK_CSS) style.textContent = DECK_CSS;
}

export const design: DesignSystem = {
  palette: { bg: '#FFFFFF', text: '#0B0C0E', accent: '#C7F938' },
  fonts: {
    display: "'Plus Jakarta Sans', 'Inter', system-ui, sans-serif",
    body: "'Plus Jakarta Sans', 'Inter', system-ui, sans-serif",
  },
  typeScale: { hero: 96, body: 28 },
  radius: 28,
};

const MONO = "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace";
const OBSIDIAN = '#08090A';
const DARK_CARD = '#121417';
const DARK_BORDER = '#23262B';
const SOFT_MIST = '#F2F3F6';
const LIGHT_BORDER = '#E5E7EB';
const LAVENDER = '#EAE8F9';
const MUTED_LIGHT = '#5E626A';
const MUTED_DARK = '#9CA3AF';
const ERROR_RED = '#FF5A5F';

const EASE_OUT = 'cubic-bezier(0, 0, 0.2, 1)';
const EASE_IN = 'cubic-bezier(0.4, 0, 1, 1)';
const HOLD: Keyframe[] = [{ opacity: 1 }, { opacity: 1 }];

export const transition: SlideTransition = {
  duration: 220,
  exit: { duration: 220, easing: EASE_IN, keyframes: HOLD },
  enter: {
    duration: 220,
    easing: EASE_OUT,
    keyframes: [
      { opacity: 0, transform: 'translateY(8px)' },
      { opacity: 1, transform: 'translateY(0)' },
    ],
  },
};

const fillBase: CSSProperties = {
  width: '100%',
  height: '100%',
  boxSizing: 'border-box',
  fontFamily: 'var(--osd-font-body)',
  position: 'relative',
  padding: '44px 80px 76px',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'space-between',
};

const Highlight = ({ children }: { children: ReactNode }) => (
  <span
    style={{
      background: LAVENDER,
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

type OverlayTimerMode = 'start' | 'break' | 'research' | 'solve';
type OverlayTimerStatus = 'idle' | 'running' | 'paused' | 'finished';

type GlobalTimerState = {
  open: boolean;
  mode: OverlayTimerMode;
  status: OverlayTimerStatus;
  targetMs: number | null;
  totalDurationMs: number;
  pausedRemainingMs: number;
  prompt: string;
};

let globalTimerState: GlobalTimerState = {
  open: false,
  mode: 'start',
  status: 'idle',
  targetMs: null,
  totalDurationMs: 0,
  pausedRemainingMs: 0,
  prompt: '',
};

const globalTimerListeners = new Set<() => void>();

function setGlobalTimer(patch: Partial<GlobalTimerState>) {
  globalTimerState = { ...globalTimerState, ...patch };
  for (const fn of globalTimerListeners) fn();
}

function playTimerChime() {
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

const TIMER_MODE_COPY: Record<
  OverlayTimerMode,
  {
    tab: string;
    short: string;
    heading: string;
    subtitle: string;
    doneBadge: string;
    doneHeading: string;
    doneSubtitle: string;
    voice: string;
  }
> = {
  start: {
    tab: 'Class Start',
    short: 'START',
    heading: 'Class starting soon',
    subtitle: 'Grab a coffee, open your editor & get ready.',
    doneBadge: 'Time is up',
    doneHeading: "Let's start the class",
    doneSubtitle: 'JavaScript Revision — Day 1',
    voice: "Let's start the class.",
  },
  break: {
    tab: 'Break',
    short: 'BREAK',
    heading: 'Taking a short break',
    subtitle: 'Stretch, grab water, and be back before the chime.',
    doneBadge: 'Break over',
    doneHeading: "Let's resume the class",
    doneSubtitle: 'Picking up right where we left off.',
    voice: "Break is over. Let's resume the class.",
  },
  research: {
    tab: 'Research',
    short: 'RESEARCH',
    heading: 'Research & explore',
    subtitle: 'Look up the concept, test ideas, and prepare your answer.',
    doneBadge: 'Research complete',
    doneHeading: "Let's share what you found",
    doneSubtitle: 'Ready to discuss and answer together.',
    voice: "Research time is up. Let's discuss what you found.",
  },
  solve: {
    tab: 'Solve',
    short: 'SOLVE',
    heading: 'Solve the challenge',
    subtitle: 'Write your solution and test it before the chime.',
    doneBadge: 'Time is up',
    doneHeading: "Let's review the solution",
    doneSubtitle: 'Walk through the working code together.',
    voice: "Time is up. Let's review the solution together.",
  },
};

function speakTimerAnnouncement(mode: OverlayTimerMode) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(TIMER_MODE_COPY[mode].voice);
    utter.lang = 'en-US';
    utter.rate = 0.96;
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

function computeOverlayRemainingMs(s: GlobalTimerState, now: number): number {
  if (s.status === 'running' && s.targetMs !== null) return Math.max(0, s.targetMs - now);
  if (s.status === 'paused') return Math.max(0, s.pausedRemainingMs);
  return 0;
}

function formatOverlayCountdown(ms: number): string {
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

function defaultTargetClock(offsetMinutes = 5): string {
  const d = new Date(Date.now() + offsetMinutes * 60_000);
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
}

function startOverlayToClock(hhmm: string, mode: OverlayTimerMode) {
  const [hStr, mStr] = hhmm.split(':');
  const h = Number(hStr);
  const m = Number(mStr);
  if (!Number.isFinite(h) || !Number.isFinite(m)) return;
  const now = new Date();
  const target = new Date(now.getFullYear(), now.getMonth(), now.getDate(), h, m, 0, 0);
  if (target.getTime() <= now.getTime()) target.setDate(target.getDate() + 1);
  const duration = target.getTime() - now.getTime();
  setGlobalTimer({
    mode,
    status: 'running',
    targetMs: target.getTime(),
    totalDurationMs: duration,
    pausedRemainingMs: duration,
  });
}

function addOverlayMinutes(mins: number, fallbackMode: OverlayTimerMode) {
  if (!Number.isFinite(mins) || mins <= 0) return;
  const addMs = mins * 60_000;
  const now = Date.now();
  if (globalTimerState.status === 'running' && globalTimerState.targetMs !== null) {
    const newTarget = globalTimerState.targetMs + addMs;
    setGlobalTimer({
      targetMs: newTarget,
      totalDurationMs: Math.max(globalTimerState.totalDurationMs + addMs, newTarget - now),
    });
  } else if (globalTimerState.status === 'paused') {
    const nextRem = globalTimerState.pausedRemainingMs + addMs;
    setGlobalTimer({
      pausedRemainingMs: nextRem,
      totalDurationMs: Math.max(globalTimerState.totalDurationMs + addMs, nextRem),
    });
  } else {
    setGlobalTimer({
      mode: fallbackMode,
      status: 'running',
      targetMs: now + addMs,
      totalDurationMs: addMs,
      pausedRemainingMs: addMs,
    });
  }
}

function togglePauseOverlayTimer() {
  const now = Date.now();
  if (globalTimerState.status === 'running' && globalTimerState.targetMs !== null) {
    setGlobalTimer({
      status: 'paused',
      pausedRemainingMs: Math.max(0, globalTimerState.targetMs - now),
      targetMs: null,
    });
  } else if (globalTimerState.status === 'paused' && globalTimerState.pausedRemainingMs > 0) {
    setGlobalTimer({
      status: 'running',
      targetMs: now + globalTimerState.pausedRemainingMs,
    });
  }
}

function resetOverlayTimer() {
  setGlobalTimer({
    status: 'idle',
    targetMs: null,
    totalDurationMs: 0,
    pausedRemainingMs: 0,
  });
}

function useGlobalClassTimer(isActive: boolean) {
  const [state, setState] = useState<GlobalTimerState>(globalTimerState);
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const sync = () => setState(globalTimerState);
    globalTimerListeners.add(sync);
    sync();
    return () => {
      globalTimerListeners.delete(sync);
    };
  }, []);

  useEffect(() => {
    if (!isActive || state.status !== 'running' || state.targetMs === null) return;
    const id = window.setInterval(() => {
      const t = Date.now();
      setNow(t);
      if (
        globalTimerState.status === 'running' &&
        globalTimerState.targetMs !== null &&
        t >= globalTimerState.targetMs
      ) {
        const finishedMode = globalTimerState.mode;
        playTimerChime();
        window.setTimeout(() => speakTimerAnnouncement(finishedMode), 420);
        setGlobalTimer({
          status: 'finished',
          open: true,
          targetMs: null,
          pausedRemainingMs: 0,
        });
      }
    }, 250);
    return () => window.clearInterval(id);
  }, [isActive, state.status, state.targetMs]);

  return { state, remainingMs: computeOverlayRemainingMs(state, now) };
}

const ClassTimerOverlay = ({ isActive }: { isActive: boolean }) => {
  const { state, remainingMs } = useGlobalClassTimer(isActive);
  const [targetClock, setTargetClock] = useState(() => defaultTargetClock(5));
  const [customMin, setCustomMin] = useState('');

  useEffect(() => {
    if (!isActive) return;
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || target?.isContentEditable || target?.closest('.cm-editor')) {
        return;
      }
      if ((e.key === 't' || e.key === 'T') && !e.metaKey && !e.ctrlKey && !e.altKey) {
        e.preventDefault();
        setGlobalTimer({ open: !globalTimerState.open });
      } else if (e.key === 'Escape' && globalTimerState.open) {
        e.stopPropagation();
        setGlobalTimer({ open: false });
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isActive]);

  if (!isActive || !state.open) return null;

  const copy = TIMER_MODE_COPY[state.mode];
  const progress =
    state.totalDurationMs > 0 ? Math.max(0, Math.min(1, remainingMs / state.totalDurationMs)) : 0;
  const ringRadius = 152;
  const ringCirc = 2 * Math.PI * ringRadius;
  const ringOffset = ringCirc * (1 - progress);
  const showPromptBox = state.mode === 'research' || state.mode === 'solve';

  if (state.status === 'finished') {
    return (
      <div
        onClick={(e) => e.stopPropagation()}
        onKeyDown={(e) => e.stopPropagation()}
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
        }}
      >
        <div
          style={{
            width: 840,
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
          <span
            style={{
              background: 'var(--osd-accent)',
              color: '#0B0C0E',
              padding: '8px 22px',
              borderRadius: 999,
              fontFamily: MONO,
              fontSize: 16,
              fontWeight: 700,
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
            }}
          >
            {copy.doneBadge}
          </span>
          <h2
            style={{
              fontFamily: 'var(--osd-font-display)',
              fontSize: 64,
              fontWeight: 600,
              letterSpacing: '-0.03em',
              lineHeight: 1.1,
              margin: 0,
            }}
          >
            {copy.doneHeading}
          </h2>
          <p style={{ fontSize: 22, color: '#9CA3AF', margin: 0 }}>
            {state.prompt.trim() || copy.doneSubtitle}
          </p>
          <div style={{ display: 'flex', gap: 14, marginTop: 10 }}>
            <button
              type="button"
              onClick={() => speakTimerAnnouncement(state.mode)}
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
                resetOverlayTimer();
                setGlobalTimer({ open: false });
              }}
              style={{
                border: 'none',
                background: 'var(--osd-accent)',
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
      onKeyDown={(e) => e.stopPropagation()}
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
      }}
    >
      <div
        style={{
          width: 1160,
          background: '#111317',
          border: '1px solid #262B34',
          borderRadius: 34,
          padding: '40px 48px',
          color: '#FFFFFF',
          boxShadow: '0 36px 96px rgba(0,0,0,0.6)',
          display: 'flex',
          flexDirection: 'column',
          gap: 28,
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', gap: 10 }}>
            <button
              type="button"
              className="jsr-tab-btn"
              onClick={() => setGlobalTimer({ mode: 'start' })}
              style={{
                border: 'none',
                padding: '10px 22px',
                borderRadius: 999,
                fontSize: 16,
                fontWeight: 700,
                fontFamily: 'inherit',
                background: state.mode === 'start' ? 'var(--osd-accent)' : '#1D2129',
                color: state.mode === 'start' ? '#0B0C0E' : '#9CA3AF',
              }}
            >
              Class Start
            </button>
            <button
              type="button"
              className="jsr-tab-btn"
              onClick={() => setGlobalTimer({ mode: 'break' })}
              style={{
                border: 'none',
                padding: '10px 22px',
                borderRadius: 999,
                fontSize: 16,
                fontWeight: 700,
                fontFamily: 'inherit',
                background: state.mode === 'break' ? 'var(--osd-accent)' : '#1D2129',
                color: state.mode === 'break' ? '#0B0C0E' : '#9CA3AF',
              }}
            >
              Break
            </button>
            <button
              type="button"
              className="jsr-tab-btn"
              onClick={() => setGlobalTimer({ mode: 'research' })}
              style={{
                border: 'none',
                padding: '10px 22px',
                borderRadius: 999,
                fontSize: 16,
                fontWeight: 700,
                fontFamily: 'inherit',
                background: state.mode === 'research' ? LAVENDER : '#1D2129',
                color: state.mode === 'research' ? '#0B0C0E' : '#9CA3AF',
              }}
            >
              Research
            </button>
            <button
              type="button"
              className="jsr-tab-btn"
              onClick={() => setGlobalTimer({ mode: 'solve' })}
              style={{
                border: 'none',
                padding: '10px 22px',
                borderRadius: 999,
                fontSize: 16,
                fontWeight: 700,
                fontFamily: 'inherit',
                background: state.mode === 'solve' ? 'var(--osd-accent)' : '#1D2129',
                color: state.mode === 'solve' ? '#0B0C0E' : '#9CA3AF',
              }}
            >
              Solve
            </button>
          </div>

          <button
            type="button"
            className="jsr-tab-btn"
            onClick={() => setGlobalTimer({ open: false })}
            style={{
              border: '1px solid #2B303A',
              background: '#1A1E25',
              color: '#FFFFFF',
              padding: '10px 20px',
              borderRadius: 999,
              fontSize: 15,
              fontWeight: 600,
              fontFamily: 'inherit',
            }}
          >
            Hide (T / Esc) ✕
          </button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '370px 1fr', gap: 44, alignItems: 'center' }}>
          <div style={{ position: 'relative', width: 350, height: 350, margin: '0 auto' }}>
            <svg viewBox="0 0 350 350" style={{ width: '100%', height: '100%', transform: 'rotate(-90deg)' }}>
              <circle cx="175" cy="175" r={ringRadius} fill="none" stroke="#1E222A" strokeWidth="10" />
              <circle
                cx="175"
                cy="175"
                r={ringRadius}
                fill="none"
                stroke={state.mode === 'research' ? LAVENDER : '#C7F938'}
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
                  fontSize: 80,
                  fontWeight: 600,
                  letterSpacing: '-0.04em',
                  fontVariantNumeric: 'tabular-nums',
                  lineHeight: 1,
                }}
              >
                {formatOverlayCountdown(remainingMs)}
              </div>
              <div
                style={{
                  fontSize: 18,
                  color: state.mode === 'research' ? LAVENDER : '#C7F938',
                  fontWeight: 600,
                  marginTop: 12,
                }}
              >
                {state.status === 'running' && state.targetMs
                  ? `Ends at ${formatClockTime(state.targetMs)}`
                  : state.status === 'paused'
                    ? 'Paused'
                    : 'Set a duration or target time'}
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <div>
              <div style={{ fontSize: 34, fontWeight: 600, letterSpacing: '-0.02em' }}>
                {copy.heading}
              </div>
              <div style={{ fontSize: 19, color: '#9CA3AF', marginTop: 6 }}>{copy.subtitle}</div>
            </div>

            {showPromptBox && (
              <input
                type="text"
                value={state.prompt}
                onChange={(e) => setGlobalTimer({ prompt: e.target.value })}
                placeholder={
                  state.mode === 'research'
                    ? 'Optional: Type the question to research (e.g. Difference between null & undefined)...'
                    : 'Optional: Type the task to solve...'
                }
                style={{
                  width: '100%',
                  boxSizing: 'border-box',
                  background: '#0B0C0E',
                  color: '#FFFFFF',
                  border: '1px solid #303642',
                  borderRadius: 16,
                  padding: '14px 18px',
                  fontSize: 19,
                  fontFamily: 'inherit',
                }}
              />
            )}

            <div
              style={{
                background: '#171B22',
                border: '1px solid #262B34',
                borderRadius: 20,
                padding: '16px 22px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 14,
              }}
            >
              <div>
                <div style={{ fontSize: 13, fontWeight: 700, letterSpacing: '0.08em', color: '#9CA3AF' }}>
                  TARGET END TIME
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
                    fontFamily: MONO,
                    colorScheme: 'dark',
                  }}
                />
                <button
                  type="button"
                  className="jsr-tab-btn"
                  onClick={() => startOverlayToClock(targetClock, state.mode)}
                  style={{
                    border: 'none',
                    background: 'var(--osd-accent)',
                    color: '#0B0C0E',
                    padding: '12px 22px',
                    borderRadius: 12,
                    fontSize: 17,
                    fontWeight: 700,
                    fontFamily: 'inherit',
                  }}
                >
                  Start →
                </button>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ fontSize: 13, fontWeight: 700, letterSpacing: '0.08em', color: '#9CA3AF' }}>
                ADD TIME (MINUTES)
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center' }}>
                <button
                  type="button"
                  className="jsr-tab-btn"
                  onClick={() => addOverlayMinutes(2, state.mode)}
                  style={{
                    border: '1px solid #2E3440',
                    background: '#1A1E26',
                    color: '#FFFFFF',
                    padding: '10px 18px',
                    borderRadius: 999,
                    fontSize: 17,
                    fontWeight: 600,
                    fontFamily: 'inherit',
                  }}
                >
                  +2m
                </button>
                <button
                  type="button"
                  className="jsr-tab-btn"
                  onClick={() => addOverlayMinutes(3, state.mode)}
                  style={{
                    border: '1px solid #2E3440',
                    background: '#1A1E26',
                    color: '#FFFFFF',
                    padding: '10px 18px',
                    borderRadius: 999,
                    fontSize: 17,
                    fontWeight: 600,
                    fontFamily: 'inherit',
                  }}
                >
                  +3m
                </button>
                <button
                  type="button"
                  className="jsr-tab-btn"
                  onClick={() => addOverlayMinutes(5, state.mode)}
                  style={{
                    border: '1px solid #2E3440',
                    background: '#1A1E26',
                    color: '#FFFFFF',
                    padding: '10px 18px',
                    borderRadius: 999,
                    fontSize: 17,
                    fontWeight: 600,
                    fontFamily: 'inherit',
                  }}
                >
                  +5m
                </button>
                <button
                  type="button"
                  className="jsr-tab-btn"
                  onClick={() => addOverlayMinutes(10, state.mode)}
                  style={{
                    border: '1px solid #2E3440',
                    background: '#1A1E26',
                    color: '#FFFFFF',
                    padding: '10px 18px',
                    borderRadius: 999,
                    fontSize: 17,
                    fontWeight: 600,
                    fontFamily: 'inherit',
                  }}
                >
                  +10m
                </button>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    const n = Number(customMin);
                    if (n > 0) {
                      addOverlayMinutes(n, state.mode);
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
                    className="jsr-tab-btn"
                    style={{
                      border: 'none',
                      background: LAVENDER,
                      color: '#0B0C0E',
                      padding: '10px 16px',
                      borderRadius: 999,
                      fontSize: 16,
                      fontWeight: 700,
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
                onClick={togglePauseOverlayTimer}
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
                className="jsr-tab-btn"
                onClick={resetOverlayTimer}
                style={{
                  border: '1px solid #2E3440',
                  background: '#1A1E26',
                  color: '#D1D5DB',
                  padding: '12px 24px',
                  borderRadius: 999,
                  fontSize: 17,
                  fontWeight: 600,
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
  active,
  dark = false,
}: {
  active: 'OVERVIEW' | 'VARIABLES' | 'TYPES' | 'FUNCTIONS' | 'ARRAYS' | 'CAPSTONE';
  dark?: boolean;
}) => {
  const isActive = useIsActivePage();
  const { state, remainingMs } = useGlobalClassTimer(isActive);
  const ink = dark ? '#FFFFFF' : '#0B0C0E';
  const dim = dark ? '#6B7280' : '#8C919A';
  const isLive = state.status === 'running' || state.status === 'paused';

  return (
    <>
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
              width: 32,
              height: 32,
              borderRadius: 8,
              background: dark ? 'var(--osd-accent)' : '#0B0C0E',
              color: dark ? '#0B0C0E' : 'var(--osd-accent)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 15,
              fontWeight: 700,
              fontFamily: MONO,
            }}
          >
            JS
          </div>
          <span
            style={{
              fontSize: 20,
              fontWeight: 600,
              letterSpacing: '-0.02em',
              color: ink,
            }}
          >
            Day 1 · JS Revision
          </span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 26 }}>
          <div
            style={{
              display: 'flex',
              gap: 28,
              fontSize: 13,
              fontWeight: 600,
              letterSpacing: '0.09em',
              textTransform: 'uppercase',
            }}
          >
            <span style={{ color: active === 'OVERVIEW' ? ink : dim }}>OVERVIEW</span>
            <span style={{ color: active === 'VARIABLES' ? ink : dim }}>01 VARIABLES</span>
            <span style={{ color: active === 'TYPES' ? ink : dim }}>02 TYPES</span>
            <span style={{ color: active === 'FUNCTIONS' ? ink : dim }}>03 FUNCTIONS</span>
            <span style={{ color: active === 'ARRAYS' ? ink : dim }}>04 ARRAYS</span>
          </div>
          <button
            type="button"
            className="jsr-tab-btn"
            onClick={(e) => {
              e.stopPropagation();
              setGlobalTimer({ open: true });
            }}
            style={{
              padding: '7px 14px',
              borderRadius: 999,
              border: isLive
                ? '1px solid transparent'
                : `1px solid ${dark ? DARK_BORDER : LIGHT_BORDER}`,
              background: isLive ? 'var(--osd-accent)' : dark ? '#14171C' : SOFT_MIST,
              color: isLive ? '#0B0C0E' : ink,
              fontFamily: MONO,
              fontSize: 13,
              fontWeight: 700,
              letterSpacing: '0.04em',
              fontVariantNumeric: 'tabular-nums',
            }}
          >
            {isLive
              ? `⏱ ${formatOverlayCountdown(remainingMs)} · ${TIMER_MODE_COPY[state.mode].short}`
              : '⏱ TIMER (T)'}
          </button>
        </div>
      </div>
      <ClassTimerOverlay isActive={isActive} />
    </>
  );
};

const Footer = ({ dark = false, label = 'JAVASCRIPT REVISION · DAY 1' }: { dark?: boolean; label?: string }) => {
  const { current, total } = useSlidePageNumber();
  return (
    <div
      style={{
        position: 'absolute',
        left: 80,
        right: 80,
        bottom: 30,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        fontSize: 15,
        fontWeight: 500,
        letterSpacing: '0.05em',
        color: dark ? '#6B7280' : '#8C919A',
      }}
    >
      <span>{label}</span>
      <span style={{ fontVariantNumeric: 'tabular-nums' }}>
        {String(current).padStart(2, '0')} / {String(total).padStart(2, '0')}
      </span>
    </div>
  );
};

const formatClock = (totalSeconds: number): string => {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
};

const ClassTimer = ({
  researchMinutes = 3,
  solveMinutes = 10,
}: {
  researchMinutes?: number;
  solveMinutes?: number;
}) => {
  const [mode, setMode] = useState<'research' | 'solve'>('research');
  const [secondsLeft, setSecondsLeft] = useState(researchMinutes * 60);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [running]);

  const switchMode = (nextMode: 'research' | 'solve') => {
    setMode(nextMode);
    setRunning(false);
    setSecondsLeft((nextMode === 'research' ? researchMinutes : solveMinutes) * 60);
  };

  const adjust = (deltaSeconds: number) => {
    setSecondsLeft((prev) => Math.max(0, prev + deltaSeconds));
  };

  const reset = () => {
    setRunning(false);
    setSecondsLeft((mode === 'research' ? researchMinutes : solveMinutes) * 60);
  };

  const isDone = secondsLeft === 0;
  const isUrgent = secondsLeft > 0 && secondsLeft <= 30;
  const clockColor = isDone ? ERROR_RED : isUrgent ? '#FFBD2E' : 'var(--osd-accent)';

  return (
    <div
      onClick={(e) => e.stopPropagation()}
      onKeyDown={(e) => e.stopPropagation()}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 10,
        padding: '8px 12px',
        borderRadius: 999,
        background: OBSIDIAN,
        border: `1.5px solid ${isDone ? ERROR_RED : DARK_BORDER}`,
      }}
    >
      <div
        style={{
          display: 'inline-flex',
          background: '#16191D',
          borderRadius: 999,
          padding: 3,
          gap: 2,
        }}
      >
        <button
          type="button"
          className="jsr-tab-btn"
          onClick={() => switchMode('research')}
          style={{
            padding: '6px 14px',
            borderRadius: 999,
            border: 'none',
            background: mode === 'research' ? LAVENDER : 'transparent',
            color: mode === 'research' ? '#0B0C0E' : MUTED_DARK,
            fontFamily: MONO,
            fontSize: 13,
            fontWeight: 700,
            letterSpacing: '0.04em',
          }}
        >
          RESEARCH
        </button>
        <button
          type="button"
          className="jsr-tab-btn"
          onClick={() => switchMode('solve')}
          style={{
            padding: '6px 14px',
            borderRadius: 999,
            border: 'none',
            background: mode === 'solve' ? 'var(--osd-accent)' : 'transparent',
            color: mode === 'solve' ? '#0B0C0E' : MUTED_DARK,
            fontFamily: MONO,
            fontSize: 13,
            fontWeight: 700,
            letterSpacing: '0.04em',
          }}
        >
          SOLVE
        </button>
      </div>

      <button
        type="button"
        className="jsr-tab-btn"
        onClick={() => adjust(-60)}
        title="Subtract 1 minute"
        style={{
          width: 30,
          height: 30,
          borderRadius: 999,
          border: `1px solid ${DARK_BORDER}`,
          background: '#16191D',
          color: '#D1D5DB',
          fontFamily: MONO,
          fontSize: 16,
          fontWeight: 700,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        −
      </button>

      <span
        style={{
          fontFamily: MONO,
          fontSize: 22,
          fontWeight: 700,
          color: clockColor,
          fontVariantNumeric: 'tabular-nums',
          minWidth: 74,
          textAlign: 'center',
        }}
      >
        {isDone ? 'DONE' : formatClock(secondsLeft)}
      </span>

      <button
        type="button"
        className="jsr-tab-btn"
        onClick={() => adjust(60)}
        title="Add 1 minute"
        style={{
          width: 30,
          height: 30,
          borderRadius: 999,
          border: `1px solid ${DARK_BORDER}`,
          background: '#16191D',
          color: '#D1D5DB',
          fontFamily: MONO,
          fontSize: 16,
          fontWeight: 700,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        +
      </button>

      <button
        type="button"
        className="jsr-tab-btn"
        onClick={() => {
          if (isDone) reset();
          else setRunning((r) => !r);
        }}
        style={{
          padding: '7px 16px',
          borderRadius: 999,
          border: 'none',
          background: running ? '#1F242B' : 'var(--osd-accent)',
          color: running ? '#FFFFFF' : '#0B0C0E',
          fontFamily: MONO,
          fontSize: 13,
          fontWeight: 700,
          letterSpacing: '0.04em',
        }}
      >
        {running ? '⏸ PAUSE' : '▶ START'}
      </button>

      <button
        type="button"
        className="jsr-tab-btn"
        onClick={reset}
        title="Reset timer"
        style={{
          padding: '7px 12px',
          borderRadius: 999,
          border: `1px solid ${DARK_BORDER}`,
          background: 'transparent',
          color: MUTED_DARK,
          fontFamily: MONO,
          fontSize: 13,
          fontWeight: 600,
        }}
      >
        ↺
      </button>
    </div>
  );
};

const QuizTimer = ({ defaultSeconds = 60 }: { defaultSeconds?: number }) => {
  const [secondsLeft, setSecondsLeft] = useState(defaultSeconds);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [running]);

  const isDone = secondsLeft === 0;
  const isUrgent = secondsLeft > 0 && secondsLeft <= 15;

  return (
    <div
      onClick={(e) => e.stopPropagation()}
      onKeyDown={(e) => e.stopPropagation()}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 8,
        padding: '6px 12px',
        borderRadius: 999,
        background: '#16191D',
        border: `1px solid ${isDone ? ERROR_RED : DARK_BORDER}`,
      }}
    >
      <span
        style={{
          fontFamily: MONO,
          fontSize: 17,
          fontWeight: 700,
          color: isDone ? ERROR_RED : isUrgent ? '#FFBD2E' : '#FFFFFF',
          fontVariantNumeric: 'tabular-nums',
          minWidth: 58,
          textAlign: 'center',
        }}
      >
        {isDone ? '00:00' : formatClock(secondsLeft)}
      </span>
      <button
        type="button"
        className="jsr-tab-btn"
        onClick={() => {
          if (isDone) {
            setSecondsLeft(defaultSeconds);
            setRunning(true);
          } else {
            setRunning((r) => !r);
          }
        }}
        style={{
          padding: '5px 12px',
          borderRadius: 999,
          border: 'none',
          background: running ? '#262B33' : 'var(--osd-accent)',
          color: running ? '#FFFFFF' : '#0B0C0E',
          fontFamily: MONO,
          fontSize: 13,
          fontWeight: 700,
        }}
      >
        {running ? '⏸' : '▶'}
      </button>
      <button
        type="button"
        className="jsr-tab-btn"
        onClick={() => setSecondsLeft((s) => s + 30)}
        title="Add 30 seconds"
        style={{
          padding: '5px 10px',
          borderRadius: 999,
          border: `1px solid ${DARK_BORDER}`,
          background: 'transparent',
          color: '#D1D5DB',
          fontFamily: MONO,
          fontSize: 13,
          fontWeight: 600,
        }}
      >
        +30s
      </button>
      <button
        type="button"
        className="jsr-tab-btn"
        onClick={() => {
          setRunning(false);
          setSecondsLeft(defaultSeconds);
        }}
        title="Reset timer"
        style={{
          padding: '5px 9px',
          borderRadius: 999,
          border: `1px solid ${DARK_BORDER}`,
          background: 'transparent',
          color: MUTED_DARK,
          fontFamily: MONO,
          fontSize: 13,
          fontWeight: 600,
        }}
      >
        ↺
      </button>
    </div>
  );
};

const TopicPill = ({ text, accent = false }: { text: string; accent?: boolean }) => (
  <span
    style={{
      fontFamily: MONO,
      fontSize: 28,
      fontWeight: 500,
      padding: '16px 30px',
      borderRadius: 999,
      background: accent ? 'var(--osd-accent)' : DARK_CARD,
      color: accent ? '#0B0C0E' : '#FFFFFF',
      border: accent ? '1px solid transparent' : `1px solid ${DARK_BORDER}`,
      display: 'inline-flex',
      alignItems: 'center',
    }}
  >
    {text}
  </span>
);

const formatConsoleArg = (arg: unknown): string => {
  if (typeof arg === 'string') return arg;
  if (arg === undefined) return 'undefined';
  if (arg === null) return 'null';
  try {
    return JSON.stringify(arg);
  } catch {
    return String(arg);
  }
};

const CodeMirrorEditor = ({
  initialCode,
  readOnly = false,
  fontSize = 20,
  maxHeight = 460,
  onChange,
  resetSignal = 0,
}: {
  initialCode: string;
  readOnly?: boolean;
  fontSize?: number;
  maxHeight?: number;
  onChange?: (val: string) => void;
  resetSignal?: number;
}) => {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const viewRef = useRef<EditorView | null>(null);
  const onChangeRef = useRef(onChange);
  onChangeRef.current = onChange;

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const customTheme = EditorView.theme({
      '&': {
        backgroundColor: '#0A0C0F',
        fontSize: `${fontSize}px`,
        fontFamily: MONO,
      },
      '.cm-scroller': {
        overflow: 'auto',
        fontFamily: MONO,
        lineHeight: '1.52',
      },
      '.cm-content': {
        padding: '14px 0',
        caretColor: '#C7F938',
      },
      '.cm-line': {
        padding: '0 16px',
      },
      '.cm-gutters': {
        backgroundColor: '#0A0C0F',
        color: '#4B5563',
        borderRight: '1px solid #1C2026',
        paddingRight: '6px',
      },
      '.cm-activeLineGutter': {
        backgroundColor: 'rgba(199, 249, 56, 0.08)',
        color: '#C7F938',
      },
      '.cm-activeLine': {
        backgroundColor: 'rgba(199, 249, 56, 0.05)',
      },
      '&.cm-focused': {
        outline: 'none',
      },
      '&.cm-focused .cm-cursor': {
        borderLeftColor: '#C7F938',
        borderLeftWidth: '2px',
      },
      '&.cm-focused .cm-selectionBackground, ::selection': {
        backgroundColor: 'rgba(199, 249, 56, 0.22)',
      },
    });

    const extensions = [
      basicSetup,
      javascript(),
      oneDark,
      customTheme,
      EditorView.lineWrapping,
      EditorState.readOnly.of(readOnly),
      EditorView.editable.of(!readOnly),
      EditorView.updateListener.of((update) => {
        if (update.docChanged && onChangeRef.current) {
          onChangeRef.current(update.state.doc.toString());
        }
      }),
    ];

    const state = EditorState.create({
      doc: initialCode,
      extensions,
    });

    const view = new EditorView({ state, parent: host });
    viewRef.current = view;

    return () => {
      view.destroy();
      viewRef.current = null;
    };
  }, [initialCode, readOnly, fontSize, resetSignal]);

  return (
    <div
      ref={hostRef}
      onClick={(e) => e.stopPropagation()}
      onKeyDown={(e) => e.stopPropagation()}
      onKeyUp={(e) => e.stopPropagation()}
      style={{
        borderRadius: 16,
        overflow: 'auto',
        maxHeight,
        border: `1px solid ${DARK_BORDER}`,
        background: '#0A0C0F',
      }}
    />
  );
};

const CodeBlock = ({
  filename,
  code,
  solution,
  badge,
  fontSize = 20,
  editable = true,
  maxHeight = 440,
}: {
  filename: string;
  code: string;
  solution?: string;
  badge?: string;
  fontSize?: number;
  editable?: boolean;
  maxHeight?: number;
}) => {
  const [showingSolution, setShowingSolution] = useState(false);
  const starterDraftRef = useRef(code);
  const solutionDraftRef = useRef(solution ?? '');
  const [editorDoc, setEditorDoc] = useState(code);
  const [resetSignal, setResetSignal] = useState(0);
  const [logs, setLogs] = useState<{ kind: 'log' | 'error'; text: string }[] | null>(null);

  const handleEditorChange = (val: string) => {
    if (showingSolution) {
      solutionDraftRef.current = val;
    } else {
      starterDraftRef.current = val;
    }
  };

  const runCode = () => {
    const activeSource = showingSolution ? solutionDraftRef.current : starterDraftRef.current;
    const captured: { kind: 'log' | 'error'; text: string }[] = [];
    const sandboxConsole = {
      log: (...args: unknown[]) =>
        captured.push({ kind: 'log', text: args.map(formatConsoleArg).join(' ') }),
      warn: (...args: unknown[]) =>
        captured.push({ kind: 'log', text: args.map(formatConsoleArg).join(' ') }),
      error: (...args: unknown[]) =>
        captured.push({ kind: 'error', text: args.map(formatConsoleArg).join(' ') }),
    };
    try {
      const fn = new Function('console', activeSource);
      fn(sandboxConsole);
      if (captured.length === 0) {
        captured.push({ kind: 'log', text: '✓ Executed with no console output.' });
      }
    } catch (err) {
      captured.push({
        kind: 'error',
        text: err instanceof Error ? `${err.name}: ${err.message}` : String(err),
      });
    }
    setLogs(captured);
  };

  const resetCode = () => {
    starterDraftRef.current = code;
    solutionDraftRef.current = solution ?? '';
    setShowingSolution(false);
    setEditorDoc(code);
    setLogs(null);
    setResetSignal((n) => n + 1);
  };

  const toggleSolution = () => {
    if (!solution) return;
    const next = !showingSolution;
    const nextCode = next ? solutionDraftRef.current : starterDraftRef.current;
    setShowingSolution(next);
    setEditorDoc(nextCode);
    setLogs(null);
    setResetSignal((n) => n + 1);
  };

  return (
    <div
      onClick={(e) => e.stopPropagation()}
      onKeyDown={(e) => e.stopPropagation()}
      style={{
        background: OBSIDIAN,
        borderRadius: 'var(--osd-radius)',
        border: `1px solid ${DARK_BORDER}`,
        padding: '20px 24px',
        display: 'flex',
        flexDirection: 'column',
        gap: 14,
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
          <span style={{ width: 11, height: 11, borderRadius: 99, background: '#FF5F56' }} />
          <span style={{ width: 11, height: 11, borderRadius: 99, background: '#FFBD2E' }} />
          <span style={{ width: 11, height: 11, borderRadius: 99, background: '#27C93F' }} />
          <span
            style={{
              marginLeft: 8,
              fontFamily: MONO,
              fontSize: 15,
              color: MUTED_DARK,
            }}
          >
            {filename}
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          {badge && (
            <span
              style={{
                fontFamily: MONO,
                fontSize: 13,
                fontWeight: 600,
                padding: '6px 12px',
                borderRadius: 999,
                background: showingSolution ? 'rgba(234, 232, 249, 0.16)' : '#1C2026',
                color: showingSolution ? LAVENDER : '#D1D5DB',
                letterSpacing: '0.04em',
              }}
            >
              {showingSolution ? 'SOLUTION' : badge}
            </span>
          )}
          {solution && (
            <button
              type="button"
              className="jsr-tab-btn"
              onClick={toggleSolution}
              style={{
                fontFamily: MONO,
                fontSize: 13,
                fontWeight: 600,
                padding: '6px 14px',
                borderRadius: 999,
                background: showingSolution ? LAVENDER : '#1C2026',
                color: showingSolution ? '#0B0C0E' : '#FFFFFF',
                border: `1px solid ${showingSolution ? LAVENDER : DARK_BORDER}`,
              }}
            >
              {showingSolution ? 'HIDE ANSWER' : 'REVEAL ANSWER'}
            </button>
          )}
          {editable && (
            <>
              <button
                type="button"
                className="jsr-tab-btn"
                onClick={resetCode}
                style={{
                  fontFamily: MONO,
                  fontSize: 13,
                  fontWeight: 600,
                  padding: '6px 14px',
                  borderRadius: 999,
                  background: 'transparent',
                  color: MUTED_DARK,
                  border: `1px solid ${DARK_BORDER}`,
                }}
              >
                RESET
              </button>
              <button
                type="button"
                className="jsr-tab-btn"
                onClick={runCode}
                style={{
                  fontFamily: MONO,
                  fontSize: 13,
                  fontWeight: 700,
                  padding: '6px 16px',
                  borderRadius: 999,
                  background: 'var(--osd-accent)',
                  color: '#0B0C0E',
                  border: 'none',
                }}
              >
                ▶ RUN
              </button>
            </>
          )}
        </div>
      </div>

      <CodeMirrorEditor
        initialCode={editorDoc}
        readOnly={!editable}
        fontSize={fontSize}
        maxHeight={logs ? Math.max(240, maxHeight - 110) : maxHeight}
        onChange={handleEditorChange}
        resetSignal={resetSignal}
      />

      {logs && (
        <div
          style={{
            background: '#050608',
            borderRadius: 14,
            border: `1px solid ${DARK_BORDER}`,
            padding: '12px 16px',
            maxHeight: 112,
            overflow: 'auto',
            fontFamily: MONO,
            fontSize: 17,
            lineHeight: 1.45,
            display: 'flex',
            flexDirection: 'column',
            gap: 4,
          }}
        >
          {logs.map((entry, idx) => (
            <div
              key={`${entry.kind}-${idx}`}
              style={{ color: entry.kind === 'error' ? ERROR_RED : 'var(--osd-accent)' }}
            >
              {entry.kind === 'error' ? '✕ ' : '> '}
              {entry.text}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const TaskRow = ({
  num,
  title,
  detail,
}: {
  num: string;
  title: string;
  detail: string;
}) => (
  <div
    style={{
      background: SOFT_MIST,
      borderRadius: 22,
      padding: '20px 26px',
      display: 'flex',
      alignItems: 'flex-start',
      gap: 20,
    }}
  >
    <div
      style={{
        width: 38,
        height: 38,
        borderRadius: 999,
        background: '#0B0C0E',
        color: 'var(--osd-accent)',
        fontFamily: MONO,
        fontSize: 18,
        fontWeight: 600,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
        marginTop: 2,
      }}
    >
      {num}
    </div>
    <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
      <div style={{ fontSize: 25, fontWeight: 600, color: '#0B0C0E', lineHeight: 1.25 }}>{title}</div>
      <div style={{ fontSize: 21, fontWeight: 400, color: MUTED_LIGHT, lineHeight: 1.4 }}>{detail}</div>
    </div>
  </div>
);

const RoadmapCard = ({
  step,
  title,
  tags,
  variant,
}: {
  step: string;
  title: string;
  tags: string;
  variant: 'dark' | 'mist' | 'lime';
}) => {
  const isDark = variant === 'dark';
  const isLime = variant === 'lime';
  return (
    <div
      style={{
        background: isDark ? OBSIDIAN : isLime ? 'var(--osd-accent)' : SOFT_MIST,
        color: isDark ? '#FFFFFF' : '#0B0C0E',
        borderRadius: 'var(--osd-radius)',
        padding: '34px 32px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        height: '100%',
        boxSizing: 'border-box',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span
          style={{
            width: 44,
            height: 44,
            borderRadius: 999,
            background: isDark ? '#1F2227' : '#0B0C0E',
            color: isLime ? 'var(--osd-accent)' : isDark ? 'var(--osd-accent)' : '#FFFFFF',
            fontFamily: MONO,
            fontSize: 18,
            fontWeight: 600,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {step}
        </span>
        <span
          style={{
            fontSize: 15,
            fontWeight: 600,
            letterSpacing: '0.06em',
            textTransform: 'uppercase',
            opacity: 0.65,
          }}
        >
          CODE · EX · QUIZ
        </span>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div style={{ fontSize: 34, fontWeight: 600, lineHeight: 1.15, letterSpacing: '-0.02em' }}>
          {title}
        </div>
        <div
          style={{
            fontFamily: MONO,
            fontSize: 19,
            lineHeight: 1.45,
            color: isDark ? '#B8BEC8' : '#2E3238',
          }}
        >
          {tags}
        </div>
      </div>
    </div>
  );
};

interface QuizQuestion {
  prompt: string;
  code?: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

const QuizOption = ({
  letter,
  text,
  selected,
  isCorrect,
  revealed,
  onSelect,
}: {
  letter: string;
  text: string;
  selected: boolean;
  isCorrect: boolean;
  revealed: boolean;
  onSelect: () => void;
}) => {
  let bg = DARK_CARD;
  let border = DARK_BORDER;
  let ink = '#FFFFFF';
  let badgeBg = '#1E2228';
  let badgeInk = '#D1D5DB';

  if (revealed) {
    if (isCorrect) {
      bg = 'var(--osd-accent)';
      border = 'var(--osd-accent)';
      ink = '#0B0C0E';
      badgeBg = '#0B0C0E';
      badgeInk = 'var(--osd-accent)';
    } else if (selected) {
      bg = 'rgba(255, 90, 95, 0.16)';
      border = ERROR_RED;
      ink = '#FFFFFF';
      badgeBg = ERROR_RED;
      badgeInk = '#FFFFFF';
    } else {
      bg = '#0E1013';
      border = '#1B1E23';
      ink = '#6B7280';
      badgeBg = '#171A1F';
      badgeInk = '#6B7280';
    }
  }

  return (
    <button
      type="button"
      className="jsr-opt-btn"
      disabled={revealed}
      onClick={(e) => {
        e.stopPropagation();
        onSelect();
      }}
      style={{
        width: '100%',
        textAlign: 'left',
        background: bg,
        border: `2px solid ${border}`,
        borderRadius: 22,
        padding: '22px 26px',
        color: ink,
        display: 'flex',
        alignItems: 'center',
        gap: 20,
        fontFamily: 'var(--osd-font-body)',
        fontSize: 25,
        fontWeight: 500,
        lineHeight: 1.3,
      }}
    >
      <span
        style={{
          width: 40,
          height: 40,
          borderRadius: 12,
          background: badgeBg,
          color: badgeInk,
          fontFamily: MONO,
          fontSize: 19,
          fontWeight: 700,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
        }}
      >
        {letter}
      </span>
      <span style={{ flex: 1 }}>{text}</span>
      {revealed && isCorrect && (
        <span style={{ fontFamily: MONO, fontSize: 18, fontWeight: 700 }}>CORRECT ✓</span>
      )}
      {revealed && selected && !isCorrect && (
        <span style={{ fontFamily: MONO, fontSize: 18, fontWeight: 700, color: ERROR_RED }}>
          WRONG ✕
        </span>
      )}
    </button>
  );
};

const QuizTabButton = ({
  index,
  active,
  answered,
  wasCorrect,
  onClick,
}: {
  index: number;
  active: boolean;
  answered: boolean;
  wasCorrect: boolean;
  onClick: () => void;
}) => {
  const bg = active
    ? 'var(--osd-accent)'
    : answered
      ? wasCorrect
        ? 'rgba(199, 249, 56, 0.16)'
        : 'rgba(255, 90, 95, 0.16)'
      : DARK_CARD;
  const color = active ? '#0B0C0E' : answered ? (wasCorrect ? 'var(--osd-accent)' : ERROR_RED) : MUTED_DARK;
  const border = active
    ? 'var(--osd-accent)'
    : answered
      ? wasCorrect
        ? 'rgba(199, 249, 56, 0.45)'
        : 'rgba(255, 90, 95, 0.45)'
      : DARK_BORDER;

  return (
    <button
      type="button"
      className="jsr-tab-btn"
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      style={{
        padding: '10px 22px',
        borderRadius: 999,
        background: bg,
        color,
        border: `1.5px solid ${border}`,
        fontFamily: MONO,
        fontSize: 17,
        fontWeight: 600,
      }}
    >
      Q{index + 1}
    </button>
  );
};

const InteractiveQuiz = ({
  stageNum,
  stageLabel,
  navActive,
  questions,
}: {
  stageNum: string;
  stageLabel: string;
  navActive: 'VARIABLES' | 'TYPES' | 'FUNCTIONS' | 'ARRAYS';
  questions: QuizQuestion[];
}) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});

  const q = questions[currentIdx];
  const selected = answers[currentIdx];
  const revealed = selected !== undefined;
  const total = questions.length;
  const score = questions.reduce(
    (acc, item, idx) => (answers[idx] === item.correctIndex ? acc + 1 : acc),
    0,
  );
  const answeredCount = Object.keys(answers).length;

  const pick = (optIdx: number) => {
    if (revealed) return;
    setAnswers((prev) => ({ ...prev, [currentIdx]: optIdx }));
  };

  return (
    <div className="jsr-deck" style={{ ...fillBase, background: OBSIDIAN, color: '#FFFFFF' }}>
      <TopNav active={navActive} dark />

      <div style={{ display: 'flex', flexDirection: 'column', gap: 26, flex: 1, justifyContent: 'center' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
            <span
              style={{
                background: LAVENDER,
                color: '#0B0C0E',
                padding: '6px 18px',
                borderRadius: 999,
                fontSize: 16,
                fontWeight: 700,
                letterSpacing: '0.06em',
              }}
            >
              STAGE {stageNum} · INTERACTIVE QUIZ
            </span>
            <span style={{ fontSize: 30, fontWeight: 500, color: '#FFFFFF', letterSpacing: '-0.02em' }}>
              {stageLabel}
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <QuizTabButton
              index={0}
              active={currentIdx === 0}
              answered={answers[0] !== undefined}
              wasCorrect={answers[0] === questions[0].correctIndex}
              onClick={() => setCurrentIdx(0)}
            />
            <QuizTabButton
              index={1}
              active={currentIdx === 1}
              answered={answers[1] !== undefined}
              wasCorrect={answers[1] === questions[1].correctIndex}
              onClick={() => setCurrentIdx(1)}
            />
            <QuizTabButton
              index={2}
              active={currentIdx === 2}
              answered={answers[2] !== undefined}
              wasCorrect={answers[2] === questions[2].correctIndex}
              onClick={() => setCurrentIdx(2)}
            />
            {questions[3] && (
              <QuizTabButton
                index={3}
                active={currentIdx === 3}
                answered={answers[3] !== undefined}
                wasCorrect={answers[3] === questions[3].correctIndex}
                onClick={() => setCurrentIdx(3)}
              />
            )}
            {questions[4] && (
              <QuizTabButton
                index={4}
                active={currentIdx === 4}
                answered={answers[4] !== undefined}
                wasCorrect={answers[4] === questions[4].correctIndex}
                onClick={() => setCurrentIdx(4)}
              />
            )}
            <QuizTimer defaultSeconds={60} />
            <div
              style={{
                marginLeft: 4,
                padding: '10px 22px',
                borderRadius: 999,
                background: '#16191D',
                border: `1px solid ${DARK_BORDER}`,
                fontFamily: MONO,
                fontSize: 18,
                fontWeight: 600,
                color: 'var(--osd-accent)',
                fontVariantNumeric: 'tabular-nums',
              }}
            >
              SCORE {score} / {total}
            </div>
            {answeredCount > 0 && (
              <button
                type="button"
                className="jsr-tab-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  setAnswers({});
                  setCurrentIdx(0);
                }}
                style={{
                  padding: '10px 18px',
                  borderRadius: 999,
                  background: 'transparent',
                  border: `1px solid ${DARK_BORDER}`,
                  color: MUTED_DARK,
                  fontFamily: MONO,
                  fontSize: 15,
                  fontWeight: 600,
                }}
              >
                RESET
              </button>
            )}
          </div>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1.05fr',
            gap: 32,
            alignItems: 'stretch',
            minHeight: 540,
          }}
        >
          <div
            style={{
              background: DARK_CARD,
              borderRadius: 'var(--osd-radius)',
              border: `1px solid ${DARK_BORDER}`,
              padding: '34px 36px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: 24,
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
              <div style={{ fontFamily: MONO, fontSize: 16, color: 'var(--osd-accent)', fontWeight: 600 }}>
                QUESTION {currentIdx + 1} OF {total}
              </div>
              <div style={{ fontSize: 34, fontWeight: 500, lineHeight: 1.25, letterSpacing: '-0.02em' }}>
                {q.prompt}
              </div>
              {q.code && (
                <CodeMirrorEditor initialCode={q.code} readOnly fontSize={21} maxHeight={260} />
              )}
            </div>

            <div
              style={{
                minHeight: 108,
                borderRadius: 20,
                padding: '20px 24px',
                background: revealed ? '#171B21' : '#0D0F12',
                border: revealed ? `1px solid ${DARK_BORDER}` : '1px dashed #242830',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 20,
              }}
            >
              {revealed ? (
                <>
                  <div style={{ fontSize: 21, lineHeight: 1.4, color: '#E5E7EB' }}>
                    <strong style={{ color: 'var(--osd-accent)' }}>Why: </strong>
                    {q.explanation}
                  </div>
                  {currentIdx < total - 1 && (
                    <button
                      type="button"
                      className="jsr-tab-btn"
                      onClick={(e) => {
                        e.stopPropagation();
                        setCurrentIdx((i) => Math.min(total - 1, i + 1));
                      }}
                      style={{
                        padding: '12px 22px',
                        borderRadius: 999,
                        background: 'var(--osd-accent)',
                        color: '#0B0C0E',
                        border: 'none',
                        fontSize: 17,
                        fontWeight: 700,
                        flexShrink: 0,
                      }}
                    >
                      Next Q →
                    </button>
                  )}
                </>
              ) : (
                <div style={{ fontSize: 20, color: MUTED_DARK }}>
                  Click an option on the right to check the answer and reveal the explanation.
                </div>
              )}
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 16, justifyContent: 'center' }}>
            <QuizOption
              letter="A"
              text={q.options[0]}
              selected={selected === 0}
              isCorrect={q.correctIndex === 0}
              revealed={revealed}
              onSelect={() => pick(0)}
            />
            <QuizOption
              letter="B"
              text={q.options[1]}
              selected={selected === 1}
              isCorrect={q.correctIndex === 1}
              revealed={revealed}
              onSelect={() => pick(1)}
            />
            <QuizOption
              letter="C"
              text={q.options[2]}
              selected={selected === 2}
              isCorrect={q.correctIndex === 2}
              revealed={revealed}
              onSelect={() => pick(2)}
            />
            <QuizOption
              letter="D"
              text={q.options[3]}
              selected={selected === 3}
              isCorrect={q.correctIndex === 3}
              revealed={revealed}
              onSelect={() => pick(3)}
            />
          </div>
        </div>
      </div>

      <Footer dark label={`STAGE ${stageNum} · INTERACTIVE QUIZ`} />
    </div>
  );
};

// 1. Cover
const Cover: Page = () => (
  <div className="jsr-deck" style={{ ...fillBase, background: '#F7F8FA', color: 'var(--osd-text)' }}>
    <TopNav active="OVERVIEW" />

    <div
      style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', maxWidth: 1320, margin: '0 auto', gap: 32, translate: '0px -207.71px' }}
    >
      <div
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 12,
          padding: '10px 22px',
          borderRadius: 999,
          background: '#0B0C0E',
          color: 'var(--osd-accent)',
          fontFamily: MONO,
          fontSize: 17,
          fontWeight: 600,
          letterSpacing: '0.06em',
        }}
      >
        CLASS 01 · LIVE CODING WORKSHOP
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
        Modern <Highlight>JavaScript</Highlight>
        <br />
        Core Revision
      </h1>

      <p
        style={{
          fontSize: 30,
          lineHeight: 1.45,
          color: MUTED_LIGHT,
          margin: 0,
          maxWidth: 940,
        }}
      >
        Live-coded fundamentals, real-world ByteBrew Café exercises, and interactive quizzes at every stage.
      </p>

      <div style={{ display: 'flex', gap: 16, marginTop: 12 }}>
        <span
          style={{
            padding: '14px 24px',
            borderRadius: 999,
            background: '#FFFFFF',
            border: `1px solid ${LIGHT_BORDER}`,
            fontSize: 20,
            fontWeight: 600,
          }}
        >
          01 Variables
        </span>
        <span
          style={{
            padding: '14px 24px',
            borderRadius: 999,
            background: '#FFFFFF',
            border: `1px solid ${LIGHT_BORDER}`,
            fontSize: 20,
            fontWeight: 600,
          }}
        >
          02 Data Types
        </span>
        <span
          style={{
            padding: '14px 24px',
            borderRadius: 999,
            background: '#FFFFFF',
            border: `1px solid ${LIGHT_BORDER}`,
            fontSize: 20,
            fontWeight: 600,
          }}
        >
          03 Functions &amp; Methods
        </span>
        <span
          style={{
            padding: '14px 24px',
            borderRadius: 999,
            background: 'var(--osd-accent)',
            color: '#0B0C0E',
            fontSize: 20,
            fontWeight: 600,
          }}
        >
          04 Array Methods
        </span>
      </div>
    </div>

    <Footer />
  </div>
);

// 2. Roadmap
const Roadmap: Page = () => (
  <div className="jsr-deck" style={{ ...fillBase, background: 'var(--osd-bg)', color: 'var(--osd-text)' }}>
    <TopNav active="OVERVIEW" />

    <div style={{ display: 'flex', flexDirection: 'column', gap: 36, flex: 1, justifyContent: 'center' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <h1
          style={{
            fontFamily: 'var(--osd-font-display)',
            fontSize: 66,
            fontWeight: 500,
            lineHeight: 1.1,
            letterSpacing: '-0.03em',
            margin: 0,
          }}
        >
          Today&apos;s <Highlight>4-Stage</Highlight> Flow
        </h1>
        <div
          style={{
            padding: '14px 24px',
            borderRadius: 999,
            background: SOFT_MIST,
            fontSize: 20,
            fontWeight: 600,
            color: '#0B0C0E',
          }}
        >
          Running Theme: ByteBrew Café Checkout
        </div>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: 22,
          height: 540,
        }}
      >
        <RoadmapCard
          step="01"
          title="Variable Declarations"
          tags="const · let · var · scope · mutability"
          variant="dark"
        />
        <RoadmapCard
          step="02"
          title="Data Types"
          tags="string · boolean · null · undefined · object · array"
          variant="mist"
        />
        <RoadmapCard
          step="03"
          title="Functions & Methods"
          tags="params · arrow => · return · object methods · this"
          variant="mist"
        />
        <RoadmapCard
          step="04"
          title="Array Methods"
          tags=".filter() · .map() · .find() · .some() · .reduce()"
          variant="lime"
        />
      </div>
    </div>

    <Footer />
  </div>
);

// 3. Stage 01 Topic (Minimal for live coding)
const Stage1Topic: Page = () => (
  <div className="jsr-deck" style={{ ...fillBase, background: OBSIDIAN, color: '#FFFFFF' }}>
    <TopNav active="VARIABLES" dark />

    <div style={{ display: 'flex', flexDirection: 'column', gap: 36, maxWidth: 1400, translate: '0px -352.57px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
        <span
          style={{
            fontFamily: MONO,
            fontSize: 18,
            fontWeight: 700,
            padding: '8px 20px',
            borderRadius: 999,
            background: 'var(--osd-accent)',
            color: '#0B0C0E',
          }}
        >
          STAGE 01
        </span>
        <span style={{ fontFamily: MONO, fontSize: 18, color: MUTED_DARK, letterSpacing: '0.06em' }}>
          LIVE CODING SESSION
        </span>
      </div>

      <h1
        style={{
          fontFamily: 'var(--osd-font-display)',
          fontSize: 104,
          fontWeight: 500,
          lineHeight: 1.05,
          letterSpacing: '-0.035em',
          margin: 0,
        }}
      >
        Variable <Highlight>Declarations</Highlight>
      </h1>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 18, marginTop: 10 }}>
        <TopicPill text="const" accent />
        <TopicPill text="let" />
        <TopicPill text="var" />
        <TopicPill text="block scope" />
        <TopicPill text="reassignment" />
      </div>
    </div>

    <Footer dark label="STAGE 01 · LIVE CODE" />
  </div>
);

// 4. Stage 01 Exercise
const Stage1Exercise: Page = () => (
  <div className="jsr-deck" style={{ ...fillBase, background: 'var(--osd-bg)', color: 'var(--osd-text)' }}>
    <TopNav active="VARIABLES" />

    <div style={{ display: 'flex', flexDirection: 'column', gap: 28, flex: 1, justifyContent: 'center' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1
          style={{
            fontFamily: 'var(--osd-font-display)',
            fontSize: 60,
            fontWeight: 500,
            lineHeight: 1.1,
            letterSpacing: '-0.03em',
            margin: 0,
          }}
        >
          Exercise 01: <Highlight>Checkout State</Highlight>
        </h1>
        <ClassTimer researchMinutes={3} solveMinutes={10} />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.08fr', gap: 28, alignItems: 'start' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <TaskRow
            num="1"
            title="Declare fixed store settings"
            detail='Use const for storeName ("ByteBrew Café"), taxRate (0.13), and currency ("USD").'
          />
          <TaskRow
            num="2"
            title="Track mutable session state"
            detail='Use let for cartTotal (starts at 0) and promoCode (starts as ""), then update both.'
          />
          <TaskRow
            num="3"
            title="Fix the var scope leak"
            detail="Refactor the starter snippet so discount does not leak outside the if block."
          />
          <div
            style={{
              background: 'var(--osd-accent)',
              color: '#0B0C0E',
              borderRadius: 22,
              padding: '20px 26px',
              fontSize: 21,
              fontWeight: 600,
              lineHeight: 1.4,
            }}
          >
            Goal: Zero var declarations, clean block scoping, and accurate finalTotal output.
          </div>
        </div>

        <CodeBlock
          filename="01-checkout-state.js"
          badge="STARTER"
          fontSize={20}
          code={`// 1. Declare fixed store settings (const):
//    storeName ("ByteBrew Café"), taxRate (0.13), currency ("USD")

// 2. Declare mutable cart state (let):
//    cartTotal (0), promoCode ("")

// 3. Fix the var scope leak below:
const isMember = true;
let subtotal = 40;

if (isMember) {
  var discount = 5; // <-- leaks outside this block!
  subtotal = subtotal - discount;
}

console.log("Subtotal:", subtotal);`}
          solution={`// 1. Fixed store settings
const storeName = "ByteBrew Café";
const taxRate = 0.13;
const currency = "USD";

// 2. Mutable cart state
let cartTotal = 0;
let promoCode = "";
promoCode = "WELCOME10";

// 3. Block-scoped discount (no var leak)
const isMember = true;
let subtotal = 40;

if (isMember) {
  const discount = 5;
  subtotal = subtotal - discount;
}

cartTotal = subtotal * (1 + taxRate);
console.log(storeName, "Total:", cartTotal.toFixed(2), currency);`}
        />
      </div>
    </div>

    <Footer label="STAGE 01 · EXERCISE" />
  </div>
);

// 5. Stage 01 Interactive Quiz
const Stage1Quiz: Page = () => (
  <InteractiveQuiz
    stageNum="01"
    stageLabel="Variable Declarations"
    navActive="VARIABLES"
    questions={[
      {
        prompt: 'What happens when you run this code?',
        code: `const taxRate = 0.13;\ntaxRate = 0.15;\nconsole.log(taxRate);`,
        options: ['0.13', '0.15', 'TypeError: Assignment to constant variable', 'undefined'],
        correctIndex: 2,
        explanation:
          'A const variable cannot be reassigned after declaration. Use let when the value needs to change.',
      },
      {
        prompt: 'What happens when you log a let variable before its declaration?',
        code: `console.log(tax);\nlet tax = 0.13;`,
        options: [
          'Prints undefined',
          'Prints 0.13',
          'Throws a ReferenceError (cannot access before initialization)',
          'Prints null',
        ],
        correctIndex: 2,
        explanation:
          'Unlike var, a let variable cannot be accessed before the line where it is declared.',
      },
      {
        prompt: 'Which declarations fit loginAttempts (counter) and API_BASE_URL (config)?',
        options: [
          'var for loginAttempts, let for API_BASE_URL',
          'const for both',
          'let for loginAttempts, const for API_BASE_URL',
          'const for loginAttempts, let for API_BASE_URL',
        ],
        correctIndex: 2,
        explanation:
          'Use let for values that get reassigned (counters) and const by default for fixed values.',
      },
    ]}
  />
);

// 6. Stage 02 Topic (Minimal for live coding)
const Stage2Topic: Page = () => (
  <div className="jsr-deck" style={{ ...fillBase, background: OBSIDIAN, color: '#FFFFFF' }}>
    <TopNav active="TYPES" dark />

    <div style={{ display: 'flex', flexDirection: 'column', gap: 36, maxWidth: 1480, translate: '16px -305.1px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
        <span
          style={{
            fontFamily: MONO,
            fontSize: 18,
            fontWeight: 700,
            padding: '8px 20px',
            borderRadius: 999,
            background: 'var(--osd-accent)',
            color: '#0B0C0E',
          }}
        >
          STAGE 02
        </span>
        <span style={{ fontFamily: MONO, fontSize: 18, color: MUTED_DARK, letterSpacing: '0.06em' }}>
          LIVE CODING SESSION
        </span>
      </div>

      <h1
        style={{
          fontFamily: 'var(--osd-font-display)',
          fontSize: 104,
          fontWeight: 500,
          lineHeight: 1.05,
          letterSpacing: '-0.035em',
          margin: 0,
        }}
      >
        JavaScript <Highlight>Data Types</Highlight>
      </h1>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 18, marginTop: 10 }}>
        <TopicPill text="string" accent />
        <TopicPill text="number" />
        <TopicPill text="boolean" />
        <TopicPill text="null" />
        <TopicPill text="undefined" />
        <TopicPill text="object" accent />
        <TopicPill text="array" accent />
      </div>
    </div>

    <Footer dark label="STAGE 02 · LIVE CODE" />
  </div>
);

// 7. Stage 02 Exercise
const Stage2Exercise: Page = () => (
  <div className="jsr-deck" style={{ ...fillBase, background: 'var(--osd-bg)', color: 'var(--osd-text)' }}>
    <TopNav active="TYPES" />

    <div style={{ display: 'flex', flexDirection: 'column', gap: 28, flex: 1, justifyContent: 'center' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1
          style={{
            fontFamily: 'var(--osd-font-display)',
            fontSize: 60,
            fontWeight: 500,
            lineHeight: 1.1,
            letterSpacing: '-0.03em',
            margin: 0,
          }}
        >
          Exercise 02: <Highlight>Live Order Payload</Highlight>
        </h1>
        <ClassTimer researchMinutes={3} solveMinutes={12} />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.08fr', gap: 28, alignItems: 'start' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <TaskRow
            num="1"
            title="Model one complete order object"
            detail="Include string, number, boolean, null (no coupon), undefined (no note), object, and array."
          />
          <TaskRow
            num="2"
            title="Inspect types safely"
            detail="Log typeof order.couponCode vs Array.isArray(order.items) and observe the results."
          />
          <TaskRow
            num="3"
            title="Test reference behavior"
            detail="Assign const backup = order; set backup.isPaid = true; log order.isPaid — explain why."
          />
          <div
            style={{
              background: 'var(--osd-accent)',
              color: '#0B0C0E',
              borderRadius: 22,
              padding: '20px 26px',
              fontSize: 21,
              fontWeight: 600,
              lineHeight: 1.4,
            }}
          >
            Bonus: Create a shallow copy with {`{ ...order }`} so editing backup leaves order untouched.
          </div>
        </div>

        <CodeBlock
          filename="02-order-payload.js"
          badge="STRUCTURE"
          fontSize={20}
          code={`// Fill in each property with the matching data type:
const order = {
  orderId: /* string */,
  isPaid: /* boolean */,
  couponCode: /* null */,
  deliveryNote: /* undefined */,
  customer: {
    /* name: string, isVip: boolean */
  },
  items: [
    /* { name: string, price: number, qty: number, inStock: boolean } */
  ],
};

// 2. Log typeof order.couponCode and Array.isArray(order.items)
// 3. Create backup = order, change backup.isPaid = true, log order.isPaid`}
          solution={`const order = {
  orderId: "ORD-1042",
  isPaid: false,
  couponCode: null,
  deliveryNote: undefined,
  customer: { name: "Maya", isVip: true },
  items: [
    { name: "Espresso", price: 4.5, qty: 2, inStock: true },
    { name: "Croissant", price: 3.5, qty: 1, inStock: true },
  ],
};

console.log("typeof null:", typeof order.couponCode);
console.log("isArray:", Array.isArray(order.items));

// Shallow copy avoids mutating original order:
const backup = { ...order };
backup.isPaid = true;
console.log("order.isPaid:", order.isPaid, "| backup.isPaid:", backup.isPaid);`}
        />
      </div>
    </div>

    <Footer label="STAGE 02 · EXERCISE" />
  </div>
);

// 8. Stage 02 Interactive Quiz
const Stage2Quiz: Page = () => (
  <InteractiveQuiz
    stageNum="02"
    stageLabel="Data Types & References"
    navActive="TYPES"
    questions={[
      {
        prompt: 'What are the three outputs in order?',
        code: `console.log(typeof null);\nconsole.log(typeof [1, 2, 3]);\nconsole.log(Array.isArray([1, 2, 3]));`,
        options: [
          '"null", "array", true',
          '"object", "object", true',
          '"undefined", "object", false',
          '"object", "array", true',
        ],
        correctIndex: 1,
        explanation:
          'typeof null === "object" is a famous JS quirk, and arrays are objects — always use Array.isArray().',
      },
      {
        prompt: 'A user has not uploaded a profile photo yet. What should your app store?',
        options: [
          'undefined — means empty value',
          'false — means no photo',
          'null — signals intentional absence of a value',
          '0 — numeric placeholder',
        ],
        correctIndex: 2,
        explanation:
          'null represents intentional emptiness from your app or DB; undefined means a field was never assigned.',
      },
      {
        prompt: 'What does console.log(a, user1.role) output?',
        code: `let a = 10; let b = a; b = 20;\nlet user1 = { role: "guest" };\nlet user2 = user1; user2.role = "admin";`,
        options: ['20 "admin"', '10 "guest"', '10 "admin"', '20 "guest"'],
        correctIndex: 2,
        explanation:
          'Primitives copy by value (a stays 10), while objects copy by reference (user1 and user2 share the same object).',
      },
      {
        prompt: 'const discount = 0; Why does if (discount) { apply(); } NOT run?',
        options: [
          '0 is a falsy value in JavaScript',
          'const cannot be checked in an if statement',
          '0 is equal to undefined',
          'JavaScript ignores numbers in conditions',
        ],
        correctIndex: 0,
        explanation:
          '0, "", null, undefined, NaN, and false are all falsy. Check typeof discount === "number" instead.',
      },
      {
        prompt: 'What does this code print to the console?',
        code: `const cart = { total: 20 };\ncart.total = 35;\nconsole.log(cart.total);`,
        options: ['20', '35', 'TypeError: Assignment to constant variable', 'undefined'],
        correctIndex: 1,
        explanation:
          'const prevents reassigning the variable binding, not updating properties inside an object.',
      },
    ]}
  />
);

// 9. Stage 03 Topic (Minimal for live coding)
const Stage3Topic: Page = () => (
  <div className="jsr-deck" style={{ ...fillBase, background: OBSIDIAN, color: '#FFFFFF' }}>
    <TopNav active="FUNCTIONS" dark />

    <div style={{ display: 'flex', flexDirection: 'column', gap: 36, maxWidth: 1480, translate: '-5.41px -258.3px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
        <span
          style={{
            fontFamily: MONO,
            fontSize: 18,
            fontWeight: 700,
            padding: '8px 20px',
            borderRadius: 999,
            background: 'var(--osd-accent)',
            color: '#0B0C0E',
          }}
        >
          STAGE 03
        </span>
        <span style={{ fontFamily: MONO, fontSize: 18, color: MUTED_DARK, letterSpacing: '0.06em' }}>
          LIVE CODING SESSION
        </span>
      </div>

      <h1
        style={{
          fontFamily: 'var(--osd-font-display)',
          fontSize: 104,
          fontWeight: 500,
          lineHeight: 1.05,
          letterSpacing: '-0.035em',
          margin: 0,
        }}
      >
        Functions &amp; <Highlight>Methods</Highlight>
      </h1>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 18, marginTop: 10 }}>
        <TopicPill text="function()" accent />
        <TopicPill text="arrow =>" accent />
        <TopicPill text="default params" />
        <TopicPill text="return vs log" />
        <TopicPill text="object methods & this" />
      </div>
    </div>

    <Footer dark label="STAGE 03 · LIVE CODE" />
  </div>
);

// 10. Stage 03 Exercise
const Stage3Exercise: Page = () => (
  <div className="jsr-deck" style={{ ...fillBase, background: 'var(--osd-bg)', color: 'var(--osd-text)' }}>
    <TopNav active="FUNCTIONS" />

    <div style={{ display: 'flex', flexDirection: 'column', gap: 28, flex: 1, justifyContent: 'center' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1
          style={{
            fontFamily: 'var(--osd-font-display)',
            fontSize: 60,
            fontWeight: 500,
            lineHeight: 1.1,
            letterSpacing: '-0.03em',
            margin: 0,
          }}
        >
          Exercise 03: <Highlight>Pricing Engine &amp; Cart</Highlight>
        </h1>
        <ClassTimer researchMinutes={4} solveMinutes={15} />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.08fr', gap: 28, alignItems: 'start' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <TaskRow
            num="1"
            title="Write calculateLineTotal(price, qty = 1)"
            detail="Return price * qty using a default parameter so qty is optional."
          />
          <TaskRow
            num="2"
            title="Write arrow function applyTax(amount, rate = 0.13)"
            detail="Return the taxed total rounded cleanly to 2 decimal places."
          />
          <TaskRow
            num="3"
            title="Build a cart object with 3 methods"
            detail="addItem(item), getItemCount(), and getSummary() using this.items."
          />
          <div
            style={{
              background: 'var(--osd-accent)',
              color: '#0B0C0E',
              borderRadius: 22,
              padding: '20px 26px',
              fontSize: 21,
              fontWeight: 600,
              lineHeight: 1.4,
            }}
          >
            Watch out: Use regular method syntax on cart so this refers to the cart object!
          </div>
        </div>

        <CodeBlock
          filename="03-pricing-cart.js"
          badge="STARTER"
          fontSize={20}
          code={`// 1. Standalone function (default qty = 1)
function calculateLineTotal(price, qty = 1) {
  // TODO: return price * qty
}

// 2. Arrow function (default rate = 0.13)
const applyTax = (amount, rate = 0.13) => {
  // TODO: return taxed amount rounded to 2 decimals
};

// 3. Cart object with 3 methods
const cart = {
  items: [],
  addItem(item) { /* TODO */ },
  getItemCount() { /* TODO */ },
  getSummary() { /* TODO: e.g. "2 items in cart" */ },
};`}
          solution={`function calculateLineTotal(price, qty = 1) {
  return price * qty;
}

const applyTax = (amount, rate = 0.13) =>
  Number((amount * (1 + rate)).toFixed(2));

const cart = {
  items: [],
  addItem(item) {
    this.items.push(item);
  },
  getItemCount() {
    return this.items.length;
  },
  getSummary() {
    return \`\${this.getItemCount()} items in cart\`;
  },
};

console.log("Line total:", calculateLineTotal(4.5, 2));
console.log("With tax:", applyTax(10));
cart.addItem({ name: "Latte", price: 5 });
cart.addItem({ name: "Muffin", price: 4 });
console.log(cart.getSummary());`}
        />
      </div>
    </div>

    <Footer label="STAGE 03 · EXERCISE" />
  </div>
);

// 11. Stage 03 Interactive Quiz
const Stage3Quiz: Page = () => (
  <InteractiveQuiz
    stageNum="03"
    stageLabel="Functions & Methods"
    navActive="FUNCTIONS"
    questions={[
      {
        prompt: 'What are the two lines printed to the console?',
        code: `function double(n) {\n  console.log(n * 2);\n}\nconst result = double(5);\nconsole.log(result);`,
        options: ['10 then 10', '10 then undefined', 'undefined then 10', '5 then 10'],
        correctIndex: 1,
        explanation:
          'console.log prints 10 inside double(), but without a return statement the function returns undefined.',
      },
      {
        prompt: 'What does user.greet() return?',
        code: `const user = {\n  name: "Maya",\n  greet() {\n    return "Hi, " + this.name;\n  },\n};\nconsole.log(user.greet());`,
        options: ['"Hi, undefined"', '"Hi, Maya"', 'ReferenceError', '"Hi, user"'],
        correctIndex: 1,
        explanation:
          'Inside a method called as user.greet(), this refers to the user object, so this.name is "Maya".',
      },
      {
        prompt: 'What do greet(undefined) and greet(null) return?',
        code: `function greet(name = "Guest") {\n  return name;\n}`,
        options: [
          '"Guest" and "Guest"',
          'undefined and null',
          '"Guest" and null',
          'undefined and "Guest"',
        ],
        correctIndex: 2,
        explanation:
          'Default parameters only kick in when the argument is undefined — passing null keeps null.',
      },
    ]}
  />
);

// 12. Stage 04 Topic (Minimal for live coding)
const Stage4Topic: Page = () => (
  <div className="jsr-deck" style={{ ...fillBase, background: OBSIDIAN, color: '#FFFFFF' }}>
    <TopNav active="ARRAYS" dark />

    <div style={{ display: 'flex', flexDirection: 'column', gap: 36, maxWidth: 1480 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 16, translate: '0.08px -305.1px' }}>
        <span
          style={{
            fontFamily: MONO,
            fontSize: 18,
            fontWeight: 700,
            padding: '8px 20px',
            borderRadius: 999,
            background: 'var(--osd-accent)',
            color: '#0B0C0E',
          }}
        >
          STAGE 04
        </span>
        <span style={{ fontFamily: MONO, fontSize: 18, color: MUTED_DARK, letterSpacing: '0.06em' }}>
          LIVE CODING SESSION
        </span>
      </div>

      <h1
        style={{ fontFamily: 'var(--osd-font-display)', fontSize: 104, fontWeight: 500, lineHeight: 1.05, letterSpacing: '-0.035em', margin: 0, translate: '0.08px -305.1px' }}
      >
        Essential <Highlight>Array Methods</Highlight>
      </h1>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 18, marginTop: 10, translate: '0.08px -305.1px' }}>
        <TopicPill text=".filter()" accent />
        <TopicPill text=".map()" accent />
        <TopicPill text=".find()" />
        <TopicPill text=".some() / .every()" />
        <TopicPill text=".reduce()" accent />
      </div>
    </div>

    <Footer dark label="STAGE 04 · LIVE CODE" />
  </div>
);

// 13. Stage 04 Exercise
const Stage4Exercise: Page = () => (
  <div className="jsr-deck" style={{ ...fillBase, background: 'var(--osd-bg)', color: 'var(--osd-text)' }}>
    <TopNav active="ARRAYS" />

    <div style={{ display: 'flex', flexDirection: 'column', gap: 26, flex: 1, justifyContent: 'center' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1
          style={{
            fontFamily: 'var(--osd-font-display)',
            fontSize: 60,
            fontWeight: 500,
            lineHeight: 1.1,
            letterSpacing: '-0.03em',
            margin: 0,
          }}
        >
          Exercise 04: <Highlight>Dashboard Queries</Highlight>
        </h1>
        <ClassTimer researchMinutes={4} solveMinutes={15} />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.08fr', gap: 28, alignItems: 'start' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <TaskRow
            num="1"
            title="Filter available affordable items"
            detail="Use .filter() to get products that are inStock and price < 10."
          />
          <TaskRow
            num="2"
            title="Format UI menu labels"
            detail='Use .map() to produce strings like "Espresso — $4.50".'
          />
          <TaskRow
            num="3"
            title="Find a single product by ID"
            detail="Use .find() to locate the item with id === 3."
          />
          <TaskRow
            num="4"
            title="Validate inventory & compute total"
            detail="Use .some() to check for sold-out items, and .reduce() for total in-stock value."
          />
        </div>

        <CodeBlock
          filename="04-dashboard-queries.js"
          badge="STARTER DATASET"
          fontSize={19}
          code={`const products = [
  { id: 1, name: "Espresso",   price: 4.5,  inStock: true  },
  { id: 2, name: "Matcha",     price: 6.0,  inStock: true  },
  { id: 3, name: "Cold Brew",  price: 5.5,  inStock: false },
  { id: 4, name: "Coffee Mug", price: 18.0, inStock: true  },
  { id: 5, name: "Croissant",  price: 3.5,  inStock: true  },
];

// 1. affordableInStock -> .filter(...)
// 2. menuLabels        -> .map(...)
// 3. coldBrew          -> .find(...)
// 4. hasSoldOut        -> .some(...)
// 5. inStockTotal      -> .filter(...).reduce(...)`}
          solution={`const products = [
  { id: 1, name: "Espresso",   price: 4.5,  inStock: true  },
  { id: 2, name: "Matcha",     price: 6.0,  inStock: true  },
  { id: 3, name: "Cold Brew",  price: 5.5,  inStock: false },
  { id: 4, name: "Coffee Mug", price: 18.0, inStock: true  },
  { id: 5, name: "Croissant",  price: 3.5,  inStock: true  },
];

const affordableInStock = products.filter(p => p.inStock && p.price < 10);
const menuLabels = products.map(p => \`\${p.name} — $\${p.price.toFixed(2)}\`);
const coldBrew = products.find(p => p.id === 3);
const hasSoldOut = products.some(p => !p.inStock);
const inStockTotal = products
  .filter(p => p.inStock)
  .reduce((sum, p) => sum + p.price, 0);

console.log("Affordable:", affordableInStock.length);
console.log("Labels[0]:", menuLabels[0]);
console.log("Found:", coldBrew.name);
console.log("Has sold out:", hasSoldOut, "| Total:", inStockTotal);`}
        />
      </div>
    </div>

    <Footer label="STAGE 04 · EXERCISE" />
  </div>
);

// 14. Stage 04 Interactive Quiz
const Stage4Quiz: Page = () => (
  <InteractiveQuiz
    stageNum="04"
    stageLabel="Array Methods"
    navActive="ARRAYS"
    questions={[
      {
        prompt: 'You have 100 users and need the ONE user with email === "maya@dev.io". Best method?',
        options: ['.filter()', '.map()', '.find()', '.some()'],
        correctIndex: 2,
        explanation:
          '.find() returns the first matching element (or undefined) and stops searching immediately.',
      },
      {
        prompt: 'What does console.log(out) print?',
        code: `const nums = [1, 2, 3];\nconst out = nums.map(n => { n * 2; });\nconsole.log(out);`,
        options: [
          '[2, 4, 6]',
          '[undefined, undefined, undefined]',
          'undefined',
          'SyntaxError',
        ],
        correctIndex: 1,
        explanation:
          'Curly braces create a function block — without an explicit return keyword, each iteration returns undefined.',
      },
      {
        prompt: 'What is the value of doubled here?',
        code: `const doubled = [1, 2, 3].forEach(n => n * 2);`,
        options: ['[2, 4, 6]', '[1, 2, 3]', 'undefined', '6'],
        correctIndex: 2,
        explanation:
          '.forEach() always returns undefined — it is for side effects. Use .map() when building a new array.',
      },
      {
        prompt: 'Which pair of array methods MUTATES the original array in place?',
        options: [
          '.map() and .filter()',
          '.push() and .sort()',
          '.slice() and .find()',
          '.filter() and .reduce()',
        ],
        correctIndex: 1,
        explanation:
          '.push() and .sort() mutate the original array directly (use .toSorted() for a non-mutating sort).',
      },
    ]}
  />
);

// 15. Capstone Challenge
const Capstone: Page = () => (
  <div className="jsr-deck" style={{ ...fillBase, background: '#F7F8FA', color: 'var(--osd-text)' }}>
    <TopNav active="CAPSTONE" />

    <div style={{ display: 'flex', flexDirection: 'column', gap: 28, flex: 1, justifyContent: 'center' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1
          style={{
            fontFamily: 'var(--osd-font-display)',
            fontSize: 64,
            fontWeight: 500,
            lineHeight: 1.1,
            letterSpacing: '-0.03em',
            margin: 0,
          }}
        >
          Final Challenge: <Highlight>generateReceipt()</Highlight>
        </h1>
        <ClassTimer researchMinutes={3} solveMinutes={10} />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.05fr', gap: 28, alignItems: 'stretch' }}>
        <div
          style={{
            background: OBSIDIAN,
            color: '#FFFFFF',
            borderRadius: 'var(--osd-radius)',
            padding: '34px 36px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: 20,
          }}
        >
          <div style={{ fontSize: 30, fontWeight: 600, color: 'var(--osd-accent)' }}>
            Combine everything you revised today:
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18, fontSize: 24, lineHeight: 1.45 }}>
            <div>1. Accept the order object from Stage 02.</div>
            <div>2. Filter out any item where inStock is false.</div>
            <div>3. Reduce the remaining items to compute subtotal.</div>
            <div>4. Apply a 10% VIP discount if customer.isVip is true.</div>
          </div>
          <div
            style={{
              padding: '16px 22px',
              borderRadius: 18,
              background: '#16191D',
              border: `1px solid ${DARK_BORDER}`,
              fontFamily: MONO,
              fontSize: 18,
              color: '#D1D5DB',
            }}
          >
            Uses: const/let + types + functions + .filter()/.reduce()
          </div>
        </div>

        <CodeBlock
          filename="capstone-receipt.js"
          badge="STARTER"
          fontSize={19}
          code={`const order = {
  customer: { name: "Maya", isVip: true },
  items: [
    { name: "Espresso",  price: 4.5, qty: 2, inStock: true  },
    { name: "Cold Brew", price: 5.5, qty: 1, inStock: false },
    { name: "Croissant", price: 3.5, qty: 1, inStock: true  },
  ],
};

function generateReceipt(order) {
  // TODO: filter inStock, reduce subtotal, apply 10% VIP discount
  // Return: { customerName, itemCount, subtotal, discount, finalTotal }
}

console.log(generateReceipt(order));`}
          solution={`const order = {
  customer: { name: "Maya", isVip: true },
  items: [
    { name: "Espresso",  price: 4.5, qty: 2, inStock: true  },
    { name: "Cold Brew", price: 5.5, qty: 1, inStock: false },
    { name: "Croissant", price: 3.5, qty: 1, inStock: true  },
  ],
};

function generateReceipt(order) {
  const available = order.items.filter(item => item.inStock);
  const subtotal = available.reduce((sum, i) => sum + i.price * i.qty, 0);
  const discount = order.customer.isVip ? Number((subtotal * 0.1).toFixed(2)) : 0;

  return {
    customerName: order.customer.name,
    itemCount: available.length,
    subtotal,
    discount,
    finalTotal: Number((subtotal - discount).toFixed(2)),
  };
}

console.log(generateReceipt(order));`}
        />
      </div>
    </div>

    <Footer label="CAPSTONE CHALLENGE · DAY 1" />
  </div>
);

export const meta: SlideMeta = {
  title: 'JavaScript Revision — Day 1',
  createdAt: '2026-12-29T12:23:14.684Z',
  theme: 'lime-obsidian-bento',
};

export const notes: (string | undefined)[] = [
  'Welcome to Day 1! Set the tone: we will live-code every concept, practice on a real café checkout scenario, and test ourselves with live quizzes.',
  'Quickly preview the 4 stages so students see how each piece feeds into the final receipt generator.',
  'Switch to your editor and live-code const vs let vs var, block scope, and object mutation.',
  'Give students 10 minutes on Exercise 01. Walk around and check that nobody kept var.',
  'Run Quiz 01 together — let the class vote A/B/C/D before clicking each answer.',
  'Switch to your editor and live-code primitives vs objects/arrays, null vs undefined, and typeof quirks.',
  'Give students 12 minutes on Exercise 02. Highlight the reference-copy surprise at step 3.',
  'Run Quiz 02 together — pause on Q3 (reference copy) and Q4 (0 is falsy).',
  'Switch to your editor and live-code function declarations, arrow functions, default params, and object methods with this.',
  'Give students 15 minutes on Exercise 03. Remind them not to use arrow functions for cart methods.',
  'Run Quiz 03 together — emphasize return vs console.log, calling object methods, and default parameters.',
  'Switch to your editor and live-code .filter(), .map(), .find(), .some()/.every(), and .reduce().',
  'Give students 15 minutes on Exercise 04. Encourage chaining .filter().reduce() on task 5.',
  'Run Quiz 04 together — reinforce the curly-brace return trap in .map() and mutation awareness.',
  'Final 10-minute capstone tying all 4 stages together. Review one student solution live to wrap up!',
];

export default [
  Cover,
  Roadmap,
  Stage1Topic,
  Stage1Exercise,
  Stage1Quiz,
  Stage2Topic,
  Stage2Exercise,
  Stage2Quiz,
  Stage3Topic,
  Stage3Exercise,
  Stage3Quiz,
  Stage4Topic,
  Stage4Exercise,
  Stage4Quiz,
  Capstone,
] satisfies Page[];
