import { useState, useEffect } from 'react';

/** Razor-thin 2px cobalt reading-progress bar pinned to viewport top. */
export default function ScrollProgress() {
  const [pct, setPct] = useState(0);

  useEffect(() => {
    function update() {
      const scrolled = window.scrollY;
      const total    = document.documentElement.scrollHeight - window.innerHeight;
      setPct(total > 0 ? (scrolled / total) * 100 : 0);
    }
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        top: 0, left: 0,
        height: '2px',
        width: `${pct}%`,
        background: '#0055FF',
        zIndex: 999,
        transformOrigin: 'left',
        transition: 'width 80ms linear',
        pointerEvents: 'none',
        boxShadow: '0 0 8px rgba(0,85,255,0.5)',
      }}
    />
  );
}
