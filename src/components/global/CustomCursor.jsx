import { useEffect, useRef, useState } from 'react';

/**
 * Desktop-only luxury Tachometer SVG custom cursor with lerp physics and click ripple.
 */
export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const rippleRef = useRef(null);

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    if (!mq.matches) return;

    setEnabled(true);
    document.body.classList.add('custom-cursor-on');

    const onMove = e => {
      const mx = e.clientX;
      const my = e.clientY;
      const target = e.target?.closest?.('a, button, [role="button"], input, select, textarea, model-viewer');
      const hovering = Boolean(target);

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mx}px, ${my}px, 0) translate(-50%, -50%)`;
      }
      if (ringRef.current) {
        const scale = hovering ? 1.35 : 1;
        const rot = hovering ? 45 : 0;
        ringRef.current.style.transform = `translate3d(${mx}px, ${my}px, 0) translate(-50%, -50%) scale(${scale}) rotate(${rot}deg)`;
        ringRef.current.style.borderColor = hovering ? '#8B0000' : 'rgba(255,255,255,0.45)';
      }
    };

    const onDown = e => {
      const r = rippleRef.current;
      if (!r) return;
      r.style.left = `${e.clientX}px`;
      r.style.top = `${e.clientY}px`;
      r.classList.remove('active');
      void r.offsetWidth;
      r.classList.add('active');
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mousedown', onDown, { passive: true });

    return () => {
      document.body.classList.remove('custom-cursor-on');
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mousedown', onDown);
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={dotRef}
        aria-hidden="true"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '6px',
          height: '6px',
          borderRadius: '50%',
          background: '#F2F4F8',
          pointerEvents: 'none',
          zIndex: 99999,
          willChange: 'transform',
        }}
      />
      <div
        ref={ringRef}
        aria-hidden="true"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '36px',
          height: '36px',
          borderRadius: '50%',
          border: '1px solid rgba(255,255,255,0.45)',
          pointerEvents: 'none',
          zIndex: 99998,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transition: 'border-color 200ms ease',
          willChange: 'transform',
        }}
      >
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <circle
            cx="18"
            cy="18"
            r="15"
            stroke="rgba(139, 0, 0, 0.75)"
            strokeWidth="1.5"
            strokeDasharray="2 4"
          />
        </svg>
      </div>
      <div ref={rippleRef} className="cursor-ripple" aria-hidden="true" />
    </>
  );
}
