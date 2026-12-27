import { useState } from 'react';
import { ArrowUp } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Inventory',       href: '#inventory' },
  { label: 'Bespoke Imports', href: '#imports'   },
  { label: 'Sell / Trade-In', href: '#trade-in'  },
  { label: 'Heritage',        href: '#heritage'  },
  { label: 'Showroom',        href: '#showroom'  },
];

/* ── Inline SVG social icons (branded icons absent from this lucide build) ── */
function IgIcon()  {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
      <circle cx="12" cy="12" r="4"/>
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
    </svg>
  );
}
function FbIcon()  {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
    </svg>
  );
}
function YtIcon()  {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.96-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/>
      <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="currentColor" stroke="none"/>
    </svg>
  );
}

const SOCIALS = [
  { label: 'Instagram', href: 'https://instagram.com', Icon: IgIcon },
  { label: 'Facebook',  href: 'https://facebook.com',  Icon: FbIcon },
  { label: 'YouTube',   href: 'https://youtube.com',   Icon: YtIcon },
];

function scrollTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

export default function Footer({ onAdminClick }) {
  return (
    <footer
      style={{
        background: '#060608',
        borderTop: '1px solid rgba(255,255,255,0.08)',
        padding: 'clamp(48px,6vw,72px) clamp(24px,6vw,96px) clamp(28px,4vw,40px)',
      }}
    >
      <div style={{ maxWidth: '1400px', margin: '0 auto' }}>

        {/* ── Top Row ──────────────────────────────────────────── */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            flexWrap: 'wrap',
            gap: '40px',
            paddingBottom: '48px',
            borderBottom: '1px solid rgba(255,255,255,0.07)',
          }}
        >
          {/* Wordmark + tagline */}
          <div style={{ maxWidth: '340px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
              <span style={{ display: 'block', width: '2px', height: '32px', background: '#0055FF', flexShrink: 0 }} />
              <span style={{ display: 'flex', flexDirection: 'column', lineHeight: 1 }}>
                <span style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 800, fontSize: '15px', letterSpacing: '0.28em', textTransform: 'uppercase', color: '#F2F4F8' }}>
                  PRESTIGE
                </span>
                <span style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 300, fontSize: '10px', letterSpacing: '0.42em', textTransform: 'uppercase', color: '#8E95A5', marginTop: '1px' }}>
                  CARS
                </span>
              </span>
            </div>

            <p style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontSize: '13px', fontWeight: 300, lineHeight: 1.65, color: '#8E95A5', marginBottom: '20px' }}>
              Pakistan's premier destination for flagship luxury vehicles, bespoke performance builds, and turnkey global imports.
            </p>

            <p style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '10px', letterSpacing: '0.12em', color: 'rgba(142,149,165,0.5)', textTransform: 'uppercase' }}>
              EST. 2010 — LAWRENCE ROAD, LAHORE
            </p>
          </div>

          {/* Nav links */}
          <div>
            <p style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '9px', fontWeight: 600, letterSpacing: '0.22em', textTransform: 'uppercase', color: '#8E95A5', marginBottom: '16px' }}>
              Navigation
            </p>
            <nav style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {NAV_LINKS.map(({ label, href }) => (
                <a
                  key={href}
                  href={href}
                  style={{
                    fontFamily: 'Montserrat, sans-serif',
                    fontSize: '11px',
                    fontWeight: 500,
                    letterSpacing: '0.16em',
                    textTransform: 'uppercase',
                    color: '#8E95A5',
                    textDecoration: 'none',
                    transition: 'color 300ms cubic-bezier(0.16,1,0.3,1)',
                  }}
                  onMouseEnter={e => e.currentTarget.style.color = '#F2F4F8'}
                  onMouseLeave={e => e.currentTarget.style.color = '#8E95A5'}
                >
                  {label}
                </a>
              ))}
            </nav>
          </div>

          {/* Contact column */}
          <div>
            <p style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '9px', fontWeight: 600, letterSpacing: '0.22em', textTransform: 'uppercase', color: '#8E95A5', marginBottom: '16px' }}>
              Contact
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {[
                { label: 'Showroom', val: '(042) 3636 1414' },
                { label: 'Showroom', val: '(042) 3636 1313' },
                { label: 'WhatsApp', val: '+92 301 846 6660' },
              ].map(c => (
                <div key={c.val}>
                  <p style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', letterSpacing: '0.12em', color: 'rgba(142,149,165,0.5)', textTransform: 'uppercase', marginBottom: '2px' }}>
                    {c.label}
                  </p>
                  <p style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '12px', fontWeight: 500, color: '#F2F4F8', letterSpacing: '0.06em' }}>
                    {c.val}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Social + scroll-to-top */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', alignItems: 'flex-end' }}>
            <div style={{ display: 'flex', gap: '10px' }}>
              {SOCIALS.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  style={{
                    width: '38px', height: '38px',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    border: '1px solid rgba(255,255,255,0.10)',
                    color: '#8E95A5',
                    textDecoration: 'none',
                    transition: 'border-color 300ms cubic-bezier(0.16,1,0.3,1), color 300ms',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.35)'; e.currentTarget.style.color = '#F2F4F8'; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.10)'; e.currentTarget.style.color = '#8E95A5'; }}
                >
                  <Icon size={15} strokeWidth={1.5} />
                </a>
              ))}
            </div>

            {/* Back to top */}
            <button
              onClick={scrollTop}
              aria-label="Scroll to top"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                background: 'transparent',
                border: '1px solid rgba(255,255,255,0.10)',
                color: '#8E95A5',
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: '9px',
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                padding: '8px 14px',
                cursor: 'pointer',
                transition: 'border-color 300ms, color 300ms',
              }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.35)'; e.currentTarget.style.color = '#F2F4F8'; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.10)'; e.currentTarget.style.color = '#8E95A5'; }}
            >
              Back to Top
              <ArrowUp size={11} strokeWidth={1.5} />
            </button>
          </div>
        </div>

        {/* ── Bottom Row ───────────────────────────────────────── */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '12px',
            paddingTop: '24px',
          }}
        >
          <p style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '10px', letterSpacing: '0.12em', color: 'rgba(142,149,165,0.4)', textTransform: 'uppercase' }}>
            © 2026 Prestige Cars Lahore. All rights reserved.
          </p>
          <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
            <p style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '10px', letterSpacing: '0.10em', color: 'rgba(142,149,165,0.3)' }}>
              Lawrence Road · Lahore · Pakistan
            </p>
            {/* Showroom Portal access — subtle, understated */}
            <button
              onClick={onAdminClick}
              style={{
                background: 'transparent', border: 'none', cursor: 'pointer',
                fontFamily: 'JetBrains Mono, monospace', fontSize: '9px',
                letterSpacing: '0.14em', color: 'rgba(142,149,165,0.2)',
                textTransform: 'uppercase', padding: '4px 0',
                transition: 'color 400ms',
              }}
              onMouseEnter={e => e.currentTarget.style.color = 'rgba(142,149,165,0.5)'}
              onMouseLeave={e => e.currentTarget.style.color = 'rgba(142,149,165,0.2)'}
            >
              Showroom Portal
            </button>
          </div>
        </div>
      </div>

      {/* ── Bugatti-style Cursor Spotlight Wordmark ───────────── */}
      <FooterSpotlightWordmark brand={`${settings?.brandPrimary || 'PRESTIGE'} ${settings?.brandSecondary || 'CARS'}`} />
    </footer>
  );
}

function FooterSpotlightWordmark({ brand }) {
  const [pos, setPos] = useState({ x: 0, y: 0, active: false });

  const mask = pos.active
    ? `radial-gradient(220px circle at ${pos.x}px ${pos.y}px, rgba(0,0,0,1) 0%, rgba(0,0,0,0.45) 45%, rgba(0,0,0,0) 78%)`
    : 'radial-gradient(220px circle at 50% 50%, rgba(0,0,0,0) 0%, rgba(0,0,0,0) 100%)';

  return (
    <div
      onMouseMove={e => {
        const rect = e.currentTarget.getBoundingClientRect();
        setPos({ x: e.clientX - rect.left, y: e.clientY - rect.top, active: true });
      }}
      onMouseLeave={() => setPos(p => ({ ...p, active: false }))}
      style={{
        position: 'relative',
        width: '100%',
        overflow: 'hidden',
        padding: 'clamp(28px, 4vw, 56px) clamp(16px, 4vw, 48px) 0',
        userSelect: 'none',
        cursor: 'default',
      }}
    >
      <div
        aria-hidden="true"
        style={{
          fontFamily: 'Montserrat, sans-serif',
          fontWeight: 800,
          fontSize: 'clamp(2.8rem, 10.5vw, 10.5rem)',
          letterSpacing: '0.08em',
          lineHeight: 0.88,
          textTransform: 'uppercase',
          textAlign: 'center',
          color: 'rgba(242, 244, 248, 0.22)',
          whiteSpace: 'nowrap',
          opacity: pos.active ? 1 : 0,
          transition: 'opacity 300ms ease',
          WebkitMaskImage: mask,
          maskImage: mask,
          pointerEvents: 'none',
        }}
      >
        {brand}
      </div>
    </div>
  );
}
