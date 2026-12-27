import { type DesignSystem, type Page, useSlidePageNumber } from '@open-slide/core';

export const design: DesignSystem = {
  palette: { bg: '#FFFFFF', text: '#0B0C0E', accent: '#C7F938' },
  fonts: {
    display: '"Plus Jakarta Sans", "Inter", system-ui, sans-serif',
    body: '"Plus Jakarta Sans", "Inter", system-ui, sans-serif',
  },
  typeScale: { hero: 92, body: 28 },
  radius: 30,
};

const fontStyle = `@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');`;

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

const Cover: Page = () => (
  <div
    style={{
      width: '100%',
      height: '100%',
      background:
        'radial-gradient(circle at 88% 82%, rgba(199,249,56,0.28), transparent 36%), radial-gradient(circle at 12% 16%, rgba(199,249,56,0.16), transparent 30%), #F7F8FA',
      color: 'var(--osd-text)',
      fontFamily: 'var(--osd-font-body)',
      padding: '48px 80px 88px',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      position: 'relative',
      boxSizing: 'border-box',
    }}
  >
    <style>{fontStyle}</style>
    <TopNav brand="Lime-Obsidian" active="OVERVIEW" />
    <div style={{ textAlign: 'center', maxWidth: 1180, margin: '0 auto' }}>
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
        Your strategic partner in the <Highlight>Agentic</Highlight> Era
      </h1>
      <p style={{ fontSize: 30, color: '#5E626A', marginTop: 28, lineHeight: 1.45 }}>
        Crisp Swiss-modernist bento layouts with electric acid-lime accents.
      </p>
    </div>
    <div style={{ display: 'flex', justifyContent: 'center' }}>
      <div
        style={{
          background: '#0B0C0E',
          color: '#FFFFFF',
          padding: '16px 32px',
          borderRadius: 999,
          fontSize: 22,
          fontWeight: 500,
        }}
      >
        Explore System →
      </div>
    </div>
    <Footer />
  </div>
);

const TriToneBento: Page = () => (
  <div
    style={{
      width: '100%',
      height: '100%',
      background: 'var(--osd-bg)',
      color: 'var(--osd-text)',
      fontFamily: 'var(--osd-font-body)',
      padding: '48px 80px 88px',
      display: 'flex',
      flexDirection: 'column',
      gap: 44,
      position: 'relative',
      boxSizing: 'border-box',
    }}
  >
    <TopNav brand="Lime-Obsidian" active="SYSTEM" />
    <Title>
      Three surfaces, one <Highlight>cohesive</Highlight> rhythm
    </Title>
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 24, flex: 1 }}>
      <div
        style={{
          background: '#08090A',
          color: '#FFFFFF',
          borderRadius: 'var(--osd-radius)',
          padding: 40,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        <div
          style={{
            width: 44,
            height: 44,
            borderRadius: 999,
            background: '#FFFFFF',
            color: '#0B0C0E',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontWeight: 600,
            fontSize: 20,
          }}
        >
          1
        </div>
        <p style={{ fontSize: 32, lineHeight: 1.3, margin: 0 }}>
          Deep obsidian anchors high-contrast technical theses.
        </p>
      </div>
      <div
        style={{
          background: '#F2F3F6',
          color: '#0B0C0E',
          borderRadius: 'var(--osd-radius)',
          padding: 40,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        <div
          style={{
            width: 44,
            height: 44,
            borderRadius: 999,
            background: '#0B0C0E',
            color: '#FFFFFF',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontWeight: 600,
            fontSize: 20,
          }}
        >
          2
        </div>
        <p style={{ fontSize: 32, lineHeight: 1.3, margin: 0 }}>
          Soft mist surfaces carry calm supporting details.
        </p>
      </div>
      <div
        style={{
          background: 'var(--osd-accent)',
          color: '#0B0C0E',
          borderRadius: 'var(--osd-radius)',
          padding: 40,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        <div
          style={{
            width: 44,
            height: 44,
            borderRadius: 999,
            background: '#0B0C0E',
            color: '#FFFFFF',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontWeight: 600,
            fontSize: 20,
          }}
        >
          ↗
        </div>
        <p style={{ fontSize: 32, lineHeight: 1.3, margin: 0, fontWeight: 500 }}>
          Electric acid-lime elevates the hero takeaway.
        </p>
      </div>
    </div>
    <Footer />
  </div>
);

const DarkCenterpiece: Page = () => (
  <div
    style={{
      width: '100%',
      height: '100%',
      background: '#08090A',
      color: '#FFFFFF',
      fontFamily: 'var(--osd-font-body)',
      padding: '48px 80px 88px',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      position: 'relative',
      boxSizing: 'border-box',
    }}
  >
    <TopNav brand="Lime-Obsidian" active="IMPACT" dark />
    <div style={{ textAlign: 'center', maxWidth: 1120, margin: '0 auto' }}>
      <Title dark>
        Built for <Highlight>autonomous</Highlight> execution
      </Title>
    </div>
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
      <div
        style={{
          background: '#FFFFFF',
          color: '#0B0C0E',
          borderRadius: 'var(--osd-radius)',
          padding: 40,
          fontSize: 30,
          lineHeight: 1.35,
        }}
      >
        Crisp white floating callouts pop cleanly against deep obsidian.
      </div>
      <div
        style={{
          background: 'var(--osd-accent)',
          color: '#0B0C0E',
          borderRadius: 'var(--osd-radius)',
          padding: 40,
          fontSize: 30,
          fontWeight: 500,
          lineHeight: 1.35,
        }}
      >
        Acid-lime seals the outcome with unmistakable visual hierarchy.
      </div>
    </div>
    <Footer dark />
  </div>
);

export default [Cover, TriToneBento, DarkCenterpiece] satisfies Page[];
