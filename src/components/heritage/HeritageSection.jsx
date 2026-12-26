import SectionEyebrow from '../shared/SectionEyebrow';

const METRICS = [
  {
    value: '2010',
    label: 'Established in Lahore',
    sub: 'Lawrence Road Flagship',
  },
  {
    value: '4',
    label: 'Continents of Sourcing',
    sub: 'Direct UK, Japan, EU & USA Network',
  },
  {
    value: '100%',
    label: 'Verified Provenance',
    sub: 'Auction & Full-Service History',
  },
];

export default function HeritageSection() {
  return (
    <section
      id="heritage"
      style={{
        background: '#0E0F13',
        borderTop: '1px solid rgba(255,255,255,0.08)',
        padding: 'clamp(72px,10vw,120px) clamp(24px,6vw,96px)',
      }}
    >
      <div
        style={{
          maxWidth: '1400px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 'clamp(48px,6vw,96px)',
          alignItems: 'center',
        }}
        className="heritage-grid"
      >

        {/* ── Left: Narrative ──────────────────────────────────── */}
        <div>
          <SectionEyebrow>03 // The House of Prestige</SectionEyebrow>

          <h2
            style={{
              fontFamily: 'Montserrat, sans-serif',
              fontWeight: 800,
              fontSize: 'clamp(1.6rem, 3.2vw, 2.6rem)',
              letterSpacing: '0.10em',
              textTransform: 'uppercase',
              color: '#F2F4F8',
              lineHeight: 1.08,
              marginBottom: '28px',
            }}
          >
            Fifteen Years of<br />Automotive Curation.
          </h2>

          {/* Cobalt rule */}
          <div style={{ width: '48px', height: '1px', background: '#0055FF', marginBottom: '28px' }} />

          <p
            style={{
              fontFamily: 'Plus Jakarta Sans, sans-serif',
              fontSize: 'clamp(0.875rem, 1.2vw, 0.9375rem)',
              fontWeight: 300,
              lineHeight: 1.75,
              color: '#8E95A5',
              marginBottom: '20px',
            }}
          >
            Founded in 2010 on Lawrence Road, Lahore, Prestige Cars was built on a single conviction: that Pakistan's most discerning collectors and corporate leaders deserved access to the world's finest automobiles — not through uncertainty, but through verified provenance, transparent mileage documentation, and bespoke concierge handling.
          </p>

          <p
            style={{
              fontFamily: 'Plus Jakarta Sans, sans-serif',
              fontSize: 'clamp(0.875rem, 1.2vw, 0.9375rem)',
              fontWeight: 300,
              lineHeight: 1.75,
              color: '#8E95A5',
              marginBottom: '20px',
            }}
          >
            Over fifteen years, we have grown into Pakistan's most trusted conduit for flagship vehicles — from Grade-5 Japanese auction imports with full service histories to coachbuilt conversions by Senzati and armored luxury builds for ultra-high-net-worth clients. Every vehicle we present has cleared our internal provenance audit before it reaches our showroom floor.
          </p>

          <p
            style={{
              fontFamily: 'Plus Jakarta Sans, sans-serif',
              fontSize: 'clamp(0.875rem, 1.2vw, 0.9375rem)',
              fontWeight: 300,
              lineHeight: 1.75,
              color: '#8E95A5',
            }}
          >
            Our sourcing desk maintains live relationships with specialist dealers and auction houses across the United Kingdom, Japan, Germany, and the United States — enabling us to locate, inspect, and import any vehicle that does not yet exist in Pakistan.
          </p>

          {/* Accent quote */}
          <div
            style={{
              borderLeft: '2px solid #0055FF',
              paddingLeft: '20px',
              marginTop: '36px',
            }}
          >
            <p
              style={{
                fontFamily: 'Montserrat, sans-serif',
                fontStyle: 'italic',
                fontWeight: 500,
                fontSize: 'clamp(0.9rem, 1.3vw, 1.0625rem)',
                letterSpacing: '0.04em',
                color: '#F2F4F8',
                lineHeight: 1.55,
              }}
            >
              "Not what is available — what is correct."
            </p>
            <p
              style={{
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: '10px',
                letterSpacing: '0.16em',
                color: '#8E95A5',
                marginTop: '8px',
                textTransform: 'uppercase',
              }}
            >
              Prestige Cars — Lawrence Road, Lahore
            </p>
          </div>
        </div>

        {/* ── Right: Metric Blocks ─────────────────────────────── */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
          {METRICS.map((m, i) => (
            <div
              key={m.value}
              style={{
                padding: 'clamp(28px,3.5vw,40px)',
                borderBottom: i < METRICS.length - 1 ? '1px solid rgba(255,255,255,0.08)' : 'none',
                borderLeft: '1px solid rgba(255,255,255,0.08)',
                position: 'relative',
                overflow: 'hidden',
                transition: 'background 400ms cubic-bezier(0.16,1,0.3,1)',
              }}
              onMouseEnter={e => e.currentTarget.style.background = 'rgba(0,85,255,0.03)'}
              onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
            >
              {/* Large number */}
              <p
                style={{
                  fontFamily: 'Montserrat, sans-serif',
                  fontWeight: 800,
                  fontSize: 'clamp(2.8rem, 5vw, 4.5rem)',
                  letterSpacing: '0.04em',
                  color: '#F2F4F8',
                  lineHeight: 1,
                  marginBottom: '10px',
                }}
              >
                {m.value}
              </p>
              <p
                style={{
                  fontFamily: 'Montserrat, sans-serif',
                  fontWeight: 600,
                  fontSize: 'clamp(11px,1vw,13px)',
                  letterSpacing: '0.20em',
                  textTransform: 'uppercase',
                  color: '#F2F4F8',
                  marginBottom: '5px',
                }}
              >
                {m.label}
              </p>
              <p
                style={{
                  fontFamily: 'JetBrains Mono, monospace',
                  fontSize: '10px',
                  letterSpacing: '0.12em',
                  color: '#8E95A5',
                  textTransform: 'uppercase',
                }}
              >
                {m.sub}
              </p>

              {/* Cobalt corner accent */}
              <div
                style={{
                  position: 'absolute',
                  top: 0, left: 0,
                  width: '2px',
                  height: '100%',
                  background: 'linear-gradient(180deg, #0055FF 0%, transparent 100%)',
                  opacity: 0.6,
                }}
              />
            </div>
          ))}
        </div>
      </div>

      {/* ── Responsive CSS ─────────────────────────────────────── */}
      <style>{`
        .heritage-grid {
          align-items: start;
        }
        @media (max-width: 860px) {
          .heritage-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
