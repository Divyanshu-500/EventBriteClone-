import React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { ChevronRight } from 'lucide-react';

// ─── Button primitive ─────────────────────────────────────────────────────────
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  asChild?: boolean;
  variant?: 'dark' | 'light';
}
const HeroButton: React.FC<ButtonProps> = ({ asChild = false, variant = 'dark', style, ...props }) => {
  const Comp = asChild ? Slot : 'button';
  const base: React.CSSProperties = {
    display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
    height: '48px', padding: '0 20px', borderRadius: '999px', border: 'none',
    cursor: 'pointer', fontSize: '15px', fontWeight: 700, lineHeight: '20px',
    fontFamily: "-apple-system, system-ui, Roboto, 'Helvetica Neue', sans-serif",
    textDecoration: 'none', whiteSpace: 'nowrap' as const,
    boxSizing: 'border-box' as const, transition: 'filter 0.2s ease',
  };
  const variants: Record<string, React.CSSProperties> = {
    dark: { background: '#111111', color: '#ffffff' },
    light: { background: 'transparent', color: '#111111', border: '1.5px solid #b0b0b8' },
  };
  return (
    <Comp
      style={{ ...base, ...variants[variant], ...style }}
      onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.filter = 'brightness(0.85)'; }}
      onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.filter = 'brightness(1)'; }}
      {...props}
    />
  );
};

// ─── Hero ─────────────────────────────────────────────────────────────────────
/*
 * Exact CSS from Eventbrite DevTools (screenshots):
 *
 * Section:
 *   background: linear-gradient(270deg, rgb(255,80,16) 0%, rgb(255,186,233) 100%)
 *   display: inline-flex  →  flex  (full-width)
 *   flex-direction: column
 *   align-items: center
 *   justify-content: center
 *   padding: 152px 48px 48px   ← 152px top includes breadcrumb area
 *   Total at ref viewport: 1905 × 967px
 *
 * Card:
 *   background-color: #f5f5f0
 *   border-radius: 16px
 *   display: flex
 *   flex-direction: column
 *   gap: 24px
 *   padding: 48px
 *   width: 1440px max
 *   height: 767px at ref viewport
 *
 * Inner content row (child of card):
 *   display: flex
 *   align-items: center
 *   column-gap: 24px  (from gap: 32px 24px)
 *
 * Image:
 *   671 × 671px  →  ~50% of card inner width (1344px / 2 ≈ 672px)
 *   border-radius: 8px
 */
const Hero: React.FC = () => {
  return (
    <section
      style={{
        width: '100%',
        /* 270deg = left(orange) to right(pink) per CSS convention */
        background: 'linear-gradient(270deg, rgb(255,80,16) 0%, rgb(255,186,233) 100%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        /* 152px top = gradient space (≈106px) + breadcrumb (30px) + margin (16px) */
        padding: '48px 48px 48px',
        boxSizing: 'border-box',
      }}
    >
      {/* ── Breadcrumb ── sits in the top padding area */}
      <nav
        aria-label="Breadcrumb"
        style={{
          width: '100%',
          maxWidth: '1440px',
          display: 'flex', alignItems: 'center', gap: '4px',
          marginBottom: '16px',
          fontFamily: "-apple-system, system-ui, Roboto, sans-serif",
          fontSize: '13px', fontWeight: 400, color: '#1a1a1a',
        }}
      >
        <a href="/" style={{ color: '#1a1a1a', textDecoration: 'none', opacity: 0.75 }}>Home</a>
        <ChevronRight size={14} style={{ opacity: 0.6, flexShrink: 0 }} />
        <span style={{ fontWeight: 700 }}>Create Events</span>
      </nav>

      {/* ── Card ── */}
      <div
        style={{
          width: '100%',
          maxWidth: '1440px',
          background: '#f5f5f0',         /* exact from DevTools */
          borderRadius: '16px',           /* exact from DevTools */
          display: 'flex',
          flexDirection: 'column',        /* exact from DevTools */
          gap: '24px',                    /* exact from DevTools */
          padding: '48px',               /* exact from DevTools */
          boxSizing: 'border-box',
          overflow: 'hidden',
        }}
      >
        {/* ── Inner content row (text + image side by side) ── */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',         /* exact from DevTools */
            columnGap: '24px',            /* exact from DevTools: gap 32px 24px */
            rowGap: '32px',
          }}
        >
          {/* Left: text */}
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', minWidth: 0 }}>
            <h1
              style={{
                fontFamily: "-apple-system, system-ui, Roboto, 'Helvetica Neue', sans-serif",
                fontSize: '57.6px',
                fontWeight: 900,
                lineHeight: 1.05,
                color: '#111111',
                margin: '0 0 20px 0',
                letterSpacing: '-0.5px',
                textTransform: 'uppercase',
              }}
            >
              WHERE EVENT<br />ORGANIZERS GROW
            </h1>
            <p
              style={{
                fontFamily: "-apple-system, system-ui, Roboto, 'Helvetica Neue', sans-serif",
                fontSize: '21px', fontWeight: 400, lineHeight: '28px',
                color: '#555555', margin: '0 0 32px 0',
              }}
            >
              The all-in-one ticketing and discovery platform trusted by millions of
              organizers and attendees worldwide
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
              <HeroButton variant="dark">Get started for free</HeroButton>
              <HeroButton variant="light">Contact Sales</HeroButton>
            </div>
          </div>

          {/* Right: image — exact 671×671 with border-radius 8px */}
          <img
            src="/assets/hero-section-organizer.webp"
            alt="Event organizers at a live event"
            style={{
              flex: '0 0 auto',
              width: 'calc(50% - 12px)',   /* half of inner (1344px) minus half of gap (24px) ≈ 671px */
              aspectRatio: '1 / 1',
              objectFit: 'cover',
              objectPosition: 'center top',
              borderRadius: '8px',         /* exact from DevTools */
              display: 'block',
            }}
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
