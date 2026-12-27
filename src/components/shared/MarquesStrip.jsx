const MARQUES = [
  'FERRARI',
  'PORSCHE',
  'MERCEDES-AMG',
  'RANGE ROVER',
  'ROLLS-ROYCE',
  'LAMBORGHINI',
];

/**
 * Minimalist monochrome marques strip.
 */
export default function MarquesStrip() {
  return (
    <section
      aria-label="Marques We Source"
      style={{
        width: '100%',
        background: '#000000',
        borderTop: '1px solid rgba(255,255,255,0.06)',
        borderBottom: '1px solid rgba(255,255,255,0.06)',
        padding: '28px clamp(24px, 6vw, 64px)',
      }}
    >
      <div
        style={{
          maxWidth: '1400px',
          margin: '0 auto',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '16px 36px',
        }}
      >
        {MARQUES.map((brand) => (
          <span
            key={brand}
            style={{
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: '11px',
              fontWeight: 500,
              letterSpacing: '0.28em',
              color: 'rgba(242, 244, 248, 0.55)',
              textTransform: 'uppercase',
              whiteSpace: 'nowrap',
            }}
          >
            {brand}
          </span>
        ))}
      </div>
    </section>
  );
}
