const MARQUES = [
  'FERRARI',
  'PORSCHE',
  'MERCEDES-AMG',
  'RANGE ROVER',
  'ROLLS-ROYCE',
  'LAMBORGHINI',
];

/**
 * Minimalist monochrome marques strip with seamless horizontal loop.
 */
export default function MarquesStrip() {
  const items = [...MARQUES, ...MARQUES];

  return (
    <section
      aria-label="Marques We Source"
      style={{
        width: '100%',
        background: '#000000',
        borderTop: '1px solid rgba(255,255,255,0.06)',
        borderBottom: '1px solid rgba(255,255,255,0.06)',
        padding: '28px 0',
        overflow: 'hidden',
      }}
    >
      <div className="marques-track">
        {items.map((brand, idx) => (
          <span
            key={`${brand}-${idx}`}
            style={{
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: '11px',
              fontWeight: 500,
              letterSpacing: '0.28em',
              color: 'rgba(242, 244, 248, 0.55)',
              textTransform: 'uppercase',
              whiteSpace: 'nowrap',
              padding: '0 28px',
            }}
          >
            {brand}
          </span>
        ))}
      </div>
    </section>
  );
}
