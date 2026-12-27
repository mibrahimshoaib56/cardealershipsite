import { useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import StatusPill from './StatusPill';

const IS_SOLD = status => status === 'Sold';

export default function VehicleCard({ vehicle, onClick, animIndex }) {
  const [imgLoaded, setImgLoaded] = useState(false);
  const [imgIndex,  setImgIndex]  = useState(0);
  const [hovered,   setHovered]   = useState(false);
  const sold = IS_SOLD(vehicle.status);
  const images = vehicle.images?.length ? vehicle.images : [];

  const prevImg = e => {
    e.preventDefault();
    e.stopPropagation();
    setHovered(false);
    setImgIndex(i => (i - 1 + images.length) % images.length);
  };

  const nextImg = e => {
    e.preventDefault();
    e.stopPropagation();
    setHovered(false);
    setImgIndex(i => (i + 1) % images.length);
  };

  return (
    <article
      onClick={() => !sold && onClick(vehicle)}
      role="button"
      tabIndex={0}
      onKeyDown={e => !sold && (e.key === 'Enter' || e.key === ' ') && onClick(vehicle)}
      aria-label={`Inspect ${vehicle.fullName}`}
      className="vehicle-card"
      style={{
        background: '#0E0F13',
        border: '1px solid rgba(255,255,255,0.08)',
        cursor: sold ? 'default' : 'pointer',
        display: 'flex',
        flexDirection: 'column',
        outline: 'none',
        opacity: 0,
        animation: `cardReveal 700ms ${200 + animIndex * 70}ms cubic-bezier(0.16,1,0.3,1) forwards`,
        position: 'relative',
      }}
    >
      {/* ── Image Stage ───────────────────────────────────────── */}
      <div
        onMouseEnter={() => {
          if (window.matchMedia('(hover: hover)').matches) setHovered(true);
        }}
        onMouseLeave={() => setHovered(false)}
        style={{
          position: 'relative',
          aspectRatio: '16 / 10',
          overflow: 'hidden',
          background: '#0a0b0e',
        }}
      >
        {/* Skeleton shimmer while loading */}
        {!imgLoaded && (
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(90deg, #0E0F13 25%, #15171E 50%, #0E0F13 75%)',
              backgroundSize: '200% 100%',
              animation: 'shimmer 1.6s infinite',
            }}
          />
        )}

        <img
          src={images[imgIndex] || vehicle.images[0]}
          alt={vehicle.fullName}
          loading="lazy"
          onLoad={() => setImgLoaded(true)}
          className="vehicle-card-img"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center',
            display: 'block',
            transition: 'transform 700ms cubic-bezier(0.16,1,0.3,1)',
            opacity: imgLoaded ? 1 : 0,
          }}
        />
        {images[1] && (
          <img
            src={images[1]}
            alt={`${vehicle.fullName} — alternate view`}
            loading="lazy"
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'center',
              display: 'block',
              opacity: hovered && imgIndex === 0 ? 1 : 0,
              transition: 'opacity 400ms cubic-bezier(0.16,1,0.3,1)',
              pointerEvents: 'none',
            }}
          />
        )}

        {/* Bottom gradient vignette */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(180deg, transparent 50%, rgba(6,6,8,0.75) 100%)',
            pointerEvents: 'none',
          }}
        />

        {/* Mobile-only image navigation arrows */}
        {images.length > 1 && (
          <div className="mobile-card-arrows">
            <button
              type="button"
              onClick={prevImg}
              aria-label="Previous image"
              style={{
                position: 'absolute',
                left: '10px',
                top: '50%',
                transform: 'translateY(-50%)',
                width: '34px',
                height: '34px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'rgba(6,6,8,0.72)',
                border: '1px solid rgba(255,255,255,0.18)',
                color: '#F2F4F8',
                cursor: 'pointer',
                zIndex: 4,
              }}
            >
              <ChevronLeft size={18} strokeWidth={1.75} />
            </button>
            <button
              type="button"
              onClick={nextImg}
              aria-label="Next image"
              style={{
                position: 'absolute',
                right: '10px',
                top: '50%',
                transform: 'translateY(-50%)',
                width: '34px',
                height: '34px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'rgba(6,6,8,0.72)',
                border: '1px solid rgba(255,255,255,0.18)',
                color: '#F2F4F8',
                cursor: 'pointer',
                zIndex: 4,
              }}
            >
              <ChevronRight size={18} strokeWidth={1.75} />
            </button>
            <span
              style={{
                position: 'absolute',
                bottom: '10px',
                right: '12px',
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: '10px',
                letterSpacing: '0.1em',
                color: 'rgba(242,244,248,0.85)',
                background: 'rgba(6,6,8,0.7)',
                padding: '2px 7px',
                border: '1px solid rgba(255,255,255,0.12)',
                pointerEvents: 'none',
                zIndex: 4,
              }}
            >
              {imgIndex + 1} / {images.length}
            </span>
          </div>
        )}

        {/* Top-left: Status pill + Featured badge */}
        <div style={{ position: 'absolute', top: '16px', left: '16px', display: 'flex', flexDirection: 'column', gap: '5px' }}>
          <StatusPill status={vehicle.status} />
          {vehicle.pinned && (
            <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '8px', fontWeight: 500, letterSpacing: '0.14em', color: '#FBBF24', background: 'rgba(251,191,36,0.12)', border: '1px solid rgba(251,191,36,0.3)', padding: '2px 7px', backdropFilter: 'blur(8px)', WebkitBackdropFilter: 'blur(8px)' }}>
              FEATURED
            </span>
          )}
        </div>

        {/* SOLD overlay */}
        {sold && (
          <div style={{ position: 'absolute', inset: 0, background: 'rgba(6,6,8,0.65)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 800, fontSize: 'clamp(14px,2vw,22px)', letterSpacing: '0.32em', color: 'rgba(242,244,248,0.35)', textTransform: 'uppercase', border: '1px solid rgba(242,244,248,0.12)', padding: '6px 18px', textAlign: 'center', lineHeight: 1.4 }}>
              PREVIOUSLY<br />CURATED // SOLD
            </span>
          </div>
        )}

        {/* Top-right: Origin tag */}
        <div
          style={{
            position: 'absolute',
            top: '16px',
            right: '16px',
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: '9px',
            fontWeight: 500,
            letterSpacing: '0.14em',
            color: 'rgba(242,244,248,0.55)',
            background: 'rgba(6,6,8,0.65)',
            backdropFilter: 'blur(8px)',
            WebkitBackdropFilter: 'blur(8px)',
            border: '1px solid rgba(255,255,255,0.08)',
            padding: '4px 8px',
          }}
        >
          {vehicle.originTag}
        </div>
      </div>

      {/* ── Card Body ─────────────────────────────────────────── */}
      <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', flex: 1 }}>

        {/* Year + Title row */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '16px', marginBottom: '20px' }}>
          <div style={{ minWidth: 0 }}>
            <p
              style={{
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: '10px',
                color: '#8E95A5',
                letterSpacing: '0.12em',
                marginBottom: '5px',
              }}
            >
              {vehicle.year} • {vehicle.bodyType}
            </p>
            <h3
              style={{
                fontFamily: 'Montserrat, sans-serif',
                fontWeight: 700,
                fontSize: 'clamp(14px, 1.5vw, 17px)',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                color: '#F2F4F8',
                lineHeight: 1.2,
              }}
            >
              {vehicle.make}
              <br />
              <span style={{ fontWeight: 500, color: '#c8cdd8' }}>{vehicle.model}</span>
            </h3>
          </div>

          {/* Price */}
          <div style={{ textAlign: 'right', flexShrink: 0 }}>
            <p
              style={{
                fontFamily: 'JetBrains Mono, monospace',
                fontWeight: 700,
                fontSize: 'clamp(13px, 1.3vw, 15px)',
                color: '#F2F4F8',
                letterSpacing: '0.04em',
                whiteSpace: 'nowrap',
              }}
            >
              {vehicle.price}
            </p>
          </div>
        </div>

        {/* Divider */}
        <div style={{ height: '1px', background: 'rgba(255,255,255,0.06)', marginBottom: '20px' }} />

        {/* 3-col telemetry strip */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '8px',
            marginBottom: '24px',
          }}
        >
          {[
            { label: 'ENGINE',    value: vehicle.engine.split(' ').slice(0, 3).join(' ') },
            { label: 'POWER',     value: vehicle.power },
            { label: 'MILEAGE',   value: vehicle.mileage },
          ].map(({ label, value }) => (
            <div key={label}>
              <p
                style={{
                  fontFamily: 'JetBrains Mono, monospace',
                  fontSize: '9px',
                  fontWeight: 400,
                  color: '#8E95A5',
                  letterSpacing: '0.14em',
                  marginBottom: '4px',
                  textTransform: 'uppercase',
                }}
              >
                {label}
              </p>
              <p
                style={{
                  fontFamily: 'JetBrains Mono, monospace',
                  fontSize: '12px',
                  fontWeight: 500,
                  color: '#F2F4F8',
                  letterSpacing: '0.04em',
                  lineHeight: 1.3,
                }}
              >
                {value}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom action row */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginTop: 'auto',
          }}
        >
          <span
            className="card-inspect-link"
            style={{
              fontFamily: 'Montserrat, sans-serif',
              fontSize: '10px',
              fontWeight: 600,
              letterSpacing: '0.20em',
              textTransform: 'uppercase',
              color: '#8E95A5',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              transition: 'color 300ms cubic-bezier(0.16,1,0.3,1), gap 300ms cubic-bezier(0.16,1,0.3,1)',
            }}
          >
            Inspect Vehicle
            <ArrowRight size={12} strokeWidth={1.5} />
          </span>

          {/* Mileage dot indicator */}
          <span
            style={{
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: '9px',
              color: 'rgba(255,255,255,0.22)',
              letterSpacing: '0.08em',
            }}
          >
            {vehicle.origin}
          </span>
        </div>
      </div>
    </article>
  );
}
