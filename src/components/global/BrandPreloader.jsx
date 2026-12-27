import { useState, useEffect } from 'react';

/**
 * Minimalist luxury wordmark preloader on pure #000000.
 * Fades out smoothly after ~900ms without blocking interaction.
 */
export default function BrandPreloader({ brandPrimary = 'PRESTIGE', brandSecondary = 'CARS' }) {
  const [fading, setFading] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setFading(true), 850);
    const t2 = setTimeout(() => setDone(true), 1350);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  if (done) return null;

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 10000,
        background: '#000000',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '10px',
        opacity: fading ? 0 : 1,
        pointerEvents: fading ? 'none' : 'auto',
        transition: 'opacity 500ms cubic-bezier(0.16, 1, 0.3, 1)',
      }}
    >
      <div
        style={{
          fontFamily: 'Montserrat, sans-serif',
          fontWeight: 700,
          fontSize: 'clamp(1.1rem, 2.5vw, 1.5rem)',
          letterSpacing: '0.38em',
          textTransform: 'uppercase',
          color: '#F2F4F8',
        }}
      >
        {brandPrimary}
      </div>
      <div
        style={{
          fontFamily: 'JetBrains Mono, monospace',
          fontSize: '10px',
          fontWeight: 500,
          letterSpacing: '0.45em',
          textTransform: 'uppercase',
          color: '#8E95A5',
        }}
      >
        {brandSecondary}
      </div>
    </div>
  );
}
