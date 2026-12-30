import { useState, useEffect, useRef } from 'react';
import { ArrowRight, Box, X } from 'lucide-react';
import '@google/model-viewer';

/**
 * Bugatti-inspired full-bleed Flagship Spotlight band.
 * Showcases the pinned (or first available) vehicle with edge-to-edge photography
 * and an interactive 3D model viewer on click.
 */
export default function FlagshipSpotlight({ vehicle, onInspect }) {
  const [show3D, setShow3D] = useState(false);
  const [loadPct, setLoadPct] = useState(0);
  const [modelLoaded, setModelLoaded] = useState(false);
  const viewerRef = useRef(null);

  useEffect(() => {
    const el = viewerRef.current;
    if (!show3D || !el) return;

    const onProgress = e => {
      const pct = Math.round((e.detail?.totalProgress ?? 0) * 100);
      setLoadPct(pct);
    };
    const onLoad = () => {
      setLoadPct(100);
      setModelLoaded(true);
    };

    let resetTimer = null;
    const onCameraChange = e => {
      if (e.detail?.source === 'user-interaction') {
        clearTimeout(resetTimer);
        resetTimer = setTimeout(() => {
          el.cameraOrbit = '90deg 78deg 78%';
          el.cameraTarget = 'auto';
          el.fieldOfView = 'auto';
          el.resetTurntableRotation?.();
        }, 1500);
      }
    };

    el.addEventListener('progress', onProgress);
    el.addEventListener('load', onLoad);
    el.addEventListener('camera-change', onCameraChange);
    return () => {
      clearTimeout(resetTimer);
      el.removeEventListener('progress', onProgress);
      el.removeEventListener('load', onLoad);
      el.removeEventListener('camera-change', onCameraChange);
    };
  }, [show3D]);

  if (!vehicle) return null;

  const cover = vehicle.images?.[0];

  return (
    <section
      className="flagship-spotlight"
      aria-label={`Flagship Spotlight: ${vehicle.fullName}`}
      onClick={() => { if (!show3D) setShow3D(true); }}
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
        cursor: show3D ? 'grab' : 'pointer',
      }}
    >
      {show3D ? (
        <div
          onClick={e => e.stopPropagation()}
          style={{
            position: 'absolute',
            inset: 0,
            zIndex: 3,
            background: 'radial-gradient(circle at 50% 45%, #11131a 0%, #000000 78%)',
            overflow: 'hidden',
          }}
        >
          {/* Subtle Showroom Turntable Ring */}
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              left: '50%',
              bottom: '-30%',
              transform: 'translateX(-50%) perspective(700px) rotateX(78deg)',
              width: 'min(78vw, 820px)',
              height: 'min(78vw, 820px)',
              borderRadius: '50%',
              border: '1px solid rgba(139, 0, 0, 0.45)',
              boxShadow: 'inset 0 0 70px rgba(139, 0, 0, 0.12)',
              pointerEvents: 'none',
              zIndex: 1,
            }}
          />
          <model-viewer
            ref={viewerRef}
            src="/2021_mercedes-benz_s-class_maybach.glb"
            alt={`${vehicle.fullName} 3D Model`}
            camera-controls
            auto-rotate
            auto-rotate-delay="1000"
            rotation-per-second="12deg"
            camera-orbit="90deg 78deg 78%"
            interpolation-decay="120"
            environment-image="neutral"
            shadow-intensity="1.4"
            shadow-softness="0.8"
            exposure="1.15"
            style={{ position: 'relative', zIndex: 2, width: '100%', height: '100%', outline: 'none' }}
          />
          {/* Luxury Studio Shimmer & Percentage Loader */}
          <div
            aria-hidden={modelLoaded}
            style={{
              position: 'absolute',
              inset: 0,
              zIndex: 8,
              background: '#0a0b0e',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '14px',
              overflow: 'hidden',
              opacity: modelLoaded ? 0 : 1,
              pointerEvents: modelLoaded ? 'none' : 'auto',
              transition: 'opacity 0.6s ease',
            }}
          >
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background:
                  'linear-gradient(115deg, rgba(255,255,255,0) 25%, rgba(255,255,255,0.06) 50%, rgba(255,255,255,0) 75%)',
                animation: 'studioShimmer 2.5s infinite linear',
                pointerEvents: 'none',
              }}
            />
            <span
              style={{
                fontFamily: 'Montserrat, sans-serif',
                fontSize: '13px',
                fontWeight: 600,
                letterSpacing: '0.36em',
                textTransform: 'uppercase',
                color: '#F2F4F8',
              }}
            >
              PRESTIGE 3D
            </span>
            <span
              style={{
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: '12px',
                letterSpacing: '0.16em',
                color: '#8E95A5',
                fontVariantNumeric: 'tabular-nums',
              }}
            >
              {loadPct}%
            </span>
            <div
              style={{
                width: '180px',
                height: '2px',
                background: 'rgba(255,255,255,0.1)',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  width: `${loadPct}%`,
                  height: '100%',
                  background: '#8B0000',
                  transition: 'width 180ms ease-out',
                }}
              />
            </div>
          </div>
          <button
            type="button"
            onClick={() => setShow3D(false)}
            aria-label="Exit 3D View"
            style={{
              position: 'absolute',
              top: '24px',
              right: '24px',
              zIndex: 10,
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              background: 'rgba(6,6,8,0.8)',
              border: '1px solid rgba(255,255,255,0.22)',
              color: '#F2F4F8',
              padding: '10px 16px',
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: '10px',
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
              cursor: 'pointer',
              backdropFilter: 'blur(8px)',
            }}
          >
            <X size={13} /> Exit 3D
          </button>
        </div>
      ) : (
        cover && (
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
        )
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
              onClick={e => { e.stopPropagation(); onInspect(vehicle); }}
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
            {!show3D && (
              <button
                type="button"
                onClick={e => { e.stopPropagation(); setShow3D(true); }}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  background: 'rgba(255,255,255,0.06)',
                  border: '1px solid rgba(255,255,255,0.22)',
                  color: '#F2F4F8',
                  padding: '14px 22px',
                  fontFamily: 'JetBrains Mono, monospace',
                  fontSize: '10px',
                  fontWeight: 500,
                  letterSpacing: '0.18em',
                  textTransform: 'uppercase',
                  cursor: 'pointer',
                }}
              >
                <Box size={14} /> 3D View
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
