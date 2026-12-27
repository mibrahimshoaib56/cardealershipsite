import { ArrowRight } from 'lucide-react';

/**
 * Bugatti-inspired full-bleed Flagship Spotlight band.
 * Showcases the pinned (or first available) vehicle with edge-to-edge photography.
 */
export default function FlagshipSpotlight({ vehicle, onInspect }) {
  if (!vehicle) return null;

  const cover = vehicle.images?.[0];

  return (
    <section
      className="flagship-spotlight"
      aria-label={`Flagship Spotlight: ${vehicle.fullName}`}
      style={{
        position: 'relative',
        width: '100%',
        minHeight: '76vh',
        display: 'flex',
        alignItems: 'flex-end',
        overflow: 'hidden',
        background: '#000000',
        borderTop: '1px solid rgba(255,255,255,0.06)',
        borderBottom: '1px solid rgba(255,255,255,0.06)',
      }}
    >
      {cover && (
        <img
          className="flagship-spotlight-img"
          src={cover}
          alt={vehicle.fullName}
          loading="lazy"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center',
            opacity: 0.72,
            transition: 'transform 700ms cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        />
      )}

      {/* Multi-stop cinematic vignette */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(180deg, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.18) 45%, rgba(0,0,0,0.92) 100%)',
          pointerEvents: 'none',
        }}
      />

      <div
        style={{
          position: 'relative',
          zIndex: 2,
          width: '100%',
          maxWidth: '1400px',
          margin: '0 auto',
          padding: 'clamp(48px, 7vw, 96px) clamp(24px, 6vw, 64px)',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'flex-end',
          justifyContent: 'space-between',
          gap: '32px',
        }}
      >
        <div style={{ maxWidth: '680px' }}>
          <p
            style={{
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: '10px',
              fontWeight: 500,
              letterSpacing: '0.26em',
              textTransform: 'uppercase',
              color: 'rgba(242,244,248,0.65)',
              marginBottom: '12px',
            }}
          >
            FLAGSHIP SPOTLIGHT • {vehicle.year} • {vehicle.origin || 'BESPOKE'}
          </p>
          <h2
            style={{
              fontFamily: 'Montserrat, sans-serif',
              fontWeight: 700,
              fontSize: 'clamp(1.85rem, 4.2vw, 3.5rem)',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color: '#F2F4F8',
              lineHeight: 1.08,
              marginBottom: '18px',
            }}
          >
            {vehicle.fullName}
          </h2>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '24px',
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: '11px',
              letterSpacing: '0.14em',
              color: '#8E95A5',
              textTransform: 'uppercase',
              marginBottom: '24px',
            }}
          >
            {vehicle.power && <span>{vehicle.power}</span>}
            {vehicle.zeroToHundred && <span>0–100: {vehicle.zeroToHundred}</span>}
            {vehicle.engine && <span>{vehicle.engine}</span>}
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '20px' }}>
            <span
              style={{
                fontFamily: 'Montserrat, sans-serif',
                fontSize: '18px',
                fontWeight: 600,
                letterSpacing: '0.08em',
                color: '#F2F4F8',
              }}
            >
              {vehicle.price}
            </span>
            <button
              type="button"
              onClick={() => onInspect(vehicle)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '10px',
                background: 'transparent',
                border: '1px solid rgba(255,255,255,0.32)',
                color: '#F2F4F8',
                padding: '14px 26px',
                fontFamily: 'Montserrat, sans-serif',
                fontSize: '10px',
                fontWeight: 600,
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                cursor: 'pointer',
                transition: 'background 300ms, border-color 300ms',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = 'rgba(255,255,255,0.08)';
                e.currentTarget.style.borderColor = '#F2F4F8';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = 'transparent';
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.32)';
              }}
            >
              View Vehicle Details <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
