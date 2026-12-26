import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { scrollToSection } from '../hooks/useScrollOffset';

const DEFAULT_NAV = [
  { label: 'Inventory',       id: 'inventory'  },
  { label: 'Films',           id: 'media'      },
  { label: 'Bespoke Imports', id: 'imports'    },
  { label: 'Sell / Trade-In', id: 'trade-in'   },
  { label: 'Heritage',        id: 'heritage'   },
  { label: 'Showroom',        id: 'showroom'   },
];

export default function Navbar({ settings }) {
  const NAV_LINKS = DEFAULT_NAV;
  const brand1 = settings?.brandPrimary   || 'PRESTIGE';
  const brand2 = settings?.brandSecondary || 'CARS';
  const [scrolled,     setScrolled]     = useState(false);
  const [drawerOpen,   setDrawerOpen]   = useState(false);

  /* ── Scroll listener ────────────────────────────────────────── */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* ── Lock body scroll when drawer is open ───────────────────── */
  useEffect(() => {
    document.body.style.overflow = drawerOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [drawerOpen]);

  return (
    <>
      {/* ── Main Nav Bar ─────────────────────────────────────── */}
      <nav className={`nav-bar ${scrolled ? 'scrolled' : ''}`}>
        <div
          style={{
            height: '100%',
            maxWidth: '1600px',
            margin: '0 auto',
            padding: '0 clamp(24px, 6vw, 96px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '24px',
          }}
        >
          {/* ── Wordmark ──────────────────────────────────────── */}
          <a
            href="/"
            style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none', flexShrink: 0 }}
            aria-label="Prestige Cars — Home"
          >
            <span style={{ display: 'block', width: '2px', height: '32px', background: '#0055FF', flexShrink: 0 }} />
            <span style={{ display: 'flex', flexDirection: 'column', lineHeight: 1 }}>
              <span style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 800, fontSize: '15px', letterSpacing: '0.28em', textTransform: 'uppercase', color: '#F2F4F8' }}>
                {brand1}
              </span>
              <span style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 300, fontSize: '10px', letterSpacing: '0.42em', textTransform: 'uppercase', color: '#8E95A5', marginTop: '1px' }}>
                {brand2}
              </span>
            </span>
          </a>

          {/* ── Desktop Nav Links ─────────────────────────────── */}
          <div
            className="desktop-nav"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 'clamp(20px, 3vw, 40px)',
            }}
          >
            {NAV_LINKS.map(({ label, id }) => (
              <button
                key={id}
                onClick={() => scrollToSection(id)}
                className="nav-link"
                style={{ background: 'none', border: 'none', cursor: 'pointer' }}
              >
                {label}
              </button>
            ))}
          </div>

          {/* ── Right: Concierge + Hamburger ──────────────────── */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px', flexShrink: 0 }}>
            <button
              className="btn-concierge"
              style={{ display: 'var(--concierge-display, block)' }}
              onClick={() => scrollToSection('showroom')}
            >
              Private Concierge
            </button>

            {/* Hamburger — mobile only */}
            <button
              className={`hamburger ${drawerOpen ? 'open' : ''} mobile-only`}
              onClick={() => setDrawerOpen(o => !o)}
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              style={{ display: 'none' }} /* shown via CSS below */
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
      </nav>

      {/* ── Mobile Slide-Over Drawer ──────────────────────────── */}
      <div
        className={`mobile-drawer ${drawerOpen ? 'open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
      >
        {/* Backdrop */}
        <div
          className="drawer-backdrop"
          onClick={() => setDrawerOpen(false)}
        />

        {/* Panel */}
        <div className="drawer-panel">
          {/* Drawer header */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '40px',
            }}
          >
            <span
              style={{
                fontFamily: 'Montserrat, sans-serif',
                fontWeight: 800,
                fontSize: '13px',
                letterSpacing: '0.28em',
                textTransform: 'uppercase',
                color: '#F2F4F8',
              }}
            >
              {brand1}
            </span>
            <button
              onClick={() => setDrawerOpen(false)}
              aria-label="Close menu"
              style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#8E95A5', padding: '4px' }}
            >
              <X size={18} strokeWidth={1.5} />
            </button>
          </div>

          {/* Drawer links */}
          <nav>
            {NAV_LINKS.map(({ label, id }) => (
              <button
                key={id}
                className="drawer-nav-link"
                onClick={() => { setDrawerOpen(false); setTimeout(() => scrollToSection(id), 300); }}
                style={{ background: 'none', border: 'none', width: '100%', textAlign: 'left', cursor: 'pointer' }}
              >
                {label}
              </button>
            ))}
          </nav>

          {/* Drawer CTA */}
          <div style={{ marginTop: 'auto' }}>
            <button
              className="btn-primary"
              style={{ width: '100%', justifyContent: 'center', marginTop: '32px' }}
              onClick={() => { setDrawerOpen(false); setTimeout(() => scrollToSection('showroom'), 300); }}
            >
              Private Concierge
            </button>
          </div>

          <p
            style={{
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: '10px',
              color: '#8E95A5',
              letterSpacing: '0.12em',
              marginTop: '24px',
              opacity: 0.6,
            }}
          >
            {settings?.locationTag || 'EST. 2010 — LAWRENCE RD, LAHORE'}
          </p>
        </div>
      </div>

      {/* ── Responsive CSS injected via style tag ─────────────── */}
      <style>{`
        @media (max-width: 1024px) {
          .desktop-nav { display: none !important; }
          .btn-concierge { display: none !important; }
          .mobile-only { display: flex !important; }
        }
      `}</style>
    </>
  );
}
