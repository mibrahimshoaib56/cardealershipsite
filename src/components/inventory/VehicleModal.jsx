import { useState, useEffect, useCallback } from 'react';
import { X, Calendar, ChevronLeft, ChevronRight } from 'lucide-react';
import StatusPill from './StatusPill';
import FinancingEstimator from './FinancingEstimator';

const WA_NUMBER = '923018466660';

function buildWALink(vehicle) {
  const text = `Hello Prestige Cars, I am interested in the ${vehicle.fullName} listed on your website. Please share more details.`;
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;
}

const SPEC_ROWS = [
  { key: 'exterior',     label: 'Exterior Finish'   },
  { key: 'interior',     label: 'Interior Trim'      },
  { key: 'engine',       label: 'Engine'             },
  { key: 'power',        label: 'Output'             },
  { key: 'transmission', label: 'Transmission'       },
  { key: 'drivetrain',   label: 'Drivetrain'         },
  { key: 'origin',       label: 'Import Origin'      },
  { key: 'mileage',      label: 'Recorded Mileage'   },
];

export default function VehicleModal({ vehicle, onClose }) {
  const [activeImg,   setActiveImg]   = useState(0);
  const [imgLoaded,   setImgLoaded]   = useState(false);
  const [viewingForm, setViewingForm] = useState(false);
  const [mounted,     setMounted]     = useState(false);

  /* Entrance animation */
  useEffect(() => {
    requestAnimationFrame(() => setMounted(true));
  }, []);

  /* Reset image index when vehicle changes */
  useEffect(() => {
    setActiveImg(0);
    setImgLoaded(false);
    setViewingForm(false);
  }, [vehicle?.id]);

  /* ESC key */
  const handleKeyDown = useCallback(e => {
    if (e.key === 'Escape') onClose();
  }, [onClose]);

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [handleKeyDown]);

  if (!vehicle) return null;

  const images = vehicle.images ?? [];
  const prevImg = () => setActiveImg(i => (i - 1 + images.length) % images.length);
  const nextImg = () => setActiveImg(i => (i + 1) % images.length);

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 500,
        display: 'flex',
        alignItems: 'stretch',
        opacity: mounted ? 1 : 0,
        transition: 'opacity 400ms cubic-bezier(0.16,1,0.3,1)',
      }}
      role="dialog"
      aria-modal="true"
      aria-label={`Vehicle inspection: ${vehicle.fullName}`}
    >
      {/* ── Backdrop ──────────────────────────────────────────── */}
      <div
        onClick={onClose}
        style={{
          position: 'absolute',
          inset: 0,
          background: 'rgba(6,6,8,0.92)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
        }}
      />

      {/* ── Modal Shell ───────────────────────────────────────── */}
      <div
        className="vehicle-modal-card"
        style={{
          position: 'relative',
          zIndex: 1,
          display: 'flex',
          flexDirection: 'row',
          width: '100%',
          maxWidth: '1400px',
          margin: 'auto',
          height: 'calc(100vh - 48px)',
          maxHeight: '900px',
          background: '#0E0F13',
          border: '1px solid rgba(255,255,255,0.08)',
          transform: mounted ? 'translateY(0) scale(1)' : 'translateY(24px) scale(0.985)',
          transition: 'transform 500ms cubic-bezier(0.16,1,0.3,1)',
          overflow: 'hidden',
        }}
        onClick={e => e.stopPropagation()}
      >
        {/* ════════════════════════════════════════════════════
            LEFT — Gallery
        ════════════════════════════════════════════════════ */}
        <div
          style={{
            flex: '0 0 55%',
            position: 'relative',
            background: '#070809',
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
          }}
          className="modal-gallery-col"
        >
          {/* Main Stage */}
          <div
            style={{ flex: 1, minHeight: '220px', position: 'relative', overflow: 'hidden', touchAction: 'pan-y' }}
            onTouchStart={e => { e.currentTarget.dataset.touchX = String(e.touches[0].clientX); }}
            onTouchEnd={e => {
              const startX = Number(e.currentTarget.dataset.touchX);
              delete e.currentTarget.dataset.touchX;
              if (Number.isNaN(startX) || images.length <= 1) return;
              const dx = e.changedTouches[0].clientX - startX;
              if (Math.abs(dx) > 40) {
                if (dx < 0) nextImg(); else prevImg();
              }
            }}
          >
            {!imgLoaded && (
              <div style={{ position: 'absolute', inset: 0, background: '#0a0b0e', animation: 'shimmer 1.6s infinite' }} />
            )}
            <img
              key={images[activeImg]}
              src={images[activeImg]}
              alt={`${vehicle.fullName} — view ${activeImg + 1}`}
              onLoad={() => setImgLoaded(true)}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: 'center',
                display: 'block',
                opacity: imgLoaded ? 1 : 0,
                transition: 'opacity 400ms cubic-bezier(0.16,1,0.3,1)',
              }}
            />

            {/* Bottom vignette */}
            <div style={{
              position: 'absolute', inset: 0, pointerEvents: 'none',
              background: 'linear-gradient(180deg, transparent 55%, rgba(6,6,8,0.65) 100%)',
            }} />

            {/* Prev / Next arrows */}
            {images.length > 1 && (
              <>
                <GalleryArrow dir="left"  onClick={prevImg}><ChevronLeft  size={18} strokeWidth={1.5} /></GalleryArrow>
                <GalleryArrow dir="right" onClick={nextImg}><ChevronRight size={18} strokeWidth={1.5} /></GalleryArrow>
              </>
            )}

            {/* Image counter */}
            <div
              style={{
                position: 'absolute',
                bottom: '16px',
                right: '20px',
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: '10px',
                color: 'rgba(242,244,248,0.45)',
                letterSpacing: '0.12em',
              }}
            >
              {String(activeImg + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}
            </div>
          </div>

          {/* Thumbnail Strip */}
          <div
            style={{
              display: 'flex',
              gap: '8px',
              padding: '12px 16px',
              borderTop: '1px solid rgba(255,255,255,0.06)',
              background: '#080909',
              flexShrink: 0,
              overflowX: 'auto',
              WebkitOverflowScrolling: 'touch',
            }}
          >
            {images.map((src, i) => (
              <button
                key={i}
                onClick={() => { setActiveImg(i); setImgLoaded(false); }}
                style={{
                  width: '72px',
                  height: '48px',
                  padding: 0,
                  border: `1px solid ${i === activeImg ? '#0055FF' : 'rgba(255,255,255,0.08)'}`,
                  cursor: 'pointer',
                  overflow: 'hidden',
                  flexShrink: 0,
                  transition: 'border-color 300ms cubic-bezier(0.16,1,0.3,1)',
                  background: '#0a0b0e',
                }}
                aria-label={`View angle ${i + 1}`}
                aria-current={i === activeImg}
              >
                <img
                  src={src}
                  alt=""
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', opacity: i === activeImg ? 1 : 0.45 }}
                />
              </button>
            ))}
          </div>
        </div>

        {/* ════════════════════════════════════════════════════
            RIGHT — Spec & Concierge Panel
        ════════════════════════════════════════════════════ */}
        <div
          style={{
            flex: 1,
            overflowY: 'auto',
            padding: '36px 36px 32px',
            display: 'flex',
            flexDirection: 'column',
            gap: '0',
            scrollbarWidth: 'thin',
            scrollbarColor: 'rgba(255,255,255,0.1) transparent',
          }}
          className="modal-spec-col"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            aria-label="Close inspection panel"
            style={{
              position: 'absolute',
              top: '20px',
              right: '20px',
              display: 'flex',
              alignItems: 'center',
              gap: '7px',
              background: 'transparent',
              border: '1px solid rgba(255,255,255,0.10)',
              cursor: 'pointer',
              padding: '7px 12px',
              color: '#8E95A5',
              transition: 'border-color 300ms, color 300ms',
              zIndex: 10,
            }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.3)'; e.currentTarget.style.color = '#F2F4F8'; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.10)'; e.currentTarget.style.color = '#8E95A5'; }}
          >
            <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', letterSpacing: '0.16em' }}>
              ESC // CLOSE
            </span>
            <X size={12} strokeWidth={1.5} />
          </button>

          {/* Status + Origin */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px', flexWrap: 'wrap' }}>
            <StatusPill status={vehicle.status} size="lg" />
            <span style={{
              fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', fontWeight: 500,
              letterSpacing: '0.14em', color: 'rgba(255,255,255,0.35)',
              background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)',
              padding: '4px 10px',
            }}>
              {vehicle.originTag}
            </span>
          </div>

          {/* Vehicle Name */}
          <p style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '11px', color: '#8E95A5', letterSpacing: '0.12em', marginBottom: '8px' }}>
            {vehicle.year}
          </p>
          <h2 style={{
            fontFamily: 'Montserrat, sans-serif', fontWeight: 800, fontSize: 'clamp(1.3rem, 2.2vw, 1.75rem)',
            letterSpacing: '0.08em', textTransform: 'uppercase', color: '#F2F4F8',
            lineHeight: 1.1, marginBottom: '6px',
          }}>
            {vehicle.make}
          </h2>
          <h3 style={{
            fontFamily: 'Montserrat, sans-serif', fontWeight: 400, fontSize: 'clamp(1rem, 1.6vw, 1.3rem)',
            letterSpacing: '0.12em', textTransform: 'uppercase', color: '#8E95A5',
            marginBottom: '20px',
          }}>
            {vehicle.model}
          </h3>

          {/* Price block */}
          <div style={{ marginBottom: '28px' }}>
            <p style={{ fontFamily: 'JetBrains Mono, monospace', fontWeight: 700, fontSize: 'clamp(1.1rem, 2vw, 1.5rem)', color: '#F2F4F8', letterSpacing: '0.04em' }}>
              {vehicle.price}
            </p>
            <p style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontSize: '12px', color: '#8E95A5', marginTop: '4px', fontWeight: 300 }}>
              {vehicle.priceNote}
            </p>
          </div>

          {/* 4-Box Performance Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', marginBottom: '28px' }}>
            {[
              { label: 'HORSEPOWER',   value: vehicle.power           },
              { label: '0–100 KM/H',   value: vehicle.zeroToHundred   },
              { label: 'ENGINE',       value: vehicle.engine.split(' ').slice(0,3).join(' ') },
              { label: 'MILEAGE',      value: vehicle.mileage         },
            ].map(({ label, value }) => (
              <div
                key={label}
                style={{
                  background: 'rgba(255,255,255,0.025)',
                  border: '1px solid rgba(255,255,255,0.07)',
                  padding: '14px',
                }}
              >
                <p style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', color: '#8E95A5', letterSpacing: '0.14em', marginBottom: '6px', textTransform: 'uppercase' }}>
                  {label}
                </p>
                <p style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '14px', fontWeight: 700, color: '#F2F4F8', letterSpacing: '0.04em', lineHeight: 1.2 }}>
                  {value}
                </p>
              </div>
            ))}
          </div>

          {/* Divider */}
          <div style={{ height: '1px', background: 'rgba(255,255,255,0.07)', marginBottom: '24px' }} />

          {/* Specification Table */}
          <div style={{ marginBottom: '28px' }}>
            <p style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '10px', fontWeight: 600, letterSpacing: '0.20em', textTransform: 'uppercase', color: '#8E95A5', marginBottom: '14px' }}>
              Full Specification
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
              {SPEC_ROWS.map(({ key, label }) => (
                <div
                  key={key}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'baseline',
                    gap: '16px',
                    padding: '10px 0',
                    borderBottom: '1px solid rgba(255,255,255,0.05)',
                  }}
                >
                  <span style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontSize: '12px', color: '#8E95A5', fontWeight: 300, flexShrink: 0, minWidth: '110px' }}>
                    {label}
                  </span>
                  <span style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontSize: '12px', color: '#F2F4F8', fontWeight: 400, textAlign: 'right' }}>
                    {vehicle[key]}
                  </span>
                </div>
              ))}
              {/* Static location row */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '16px', padding: '10px 0' }}>
                <span style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontSize: '12px', color: '#8E95A5', fontWeight: 300, flexShrink: 0, minWidth: '110px' }}>
                  Location
                </span>
                <span style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontSize: '12px', color: '#F2F4F8', fontWeight: 400, textAlign: 'right' }}>
                  Lawrence Road, Lahore
                </span>
              </div>
            </div>
          </div>

          {/* Financing Estimator */}
          <div style={{ marginBottom: '28px' }}>
            <FinancingEstimator price={vehicle.price} />
          </div>

          {/* Private Viewing Form (inline, collapsible) */}
          {viewingForm && (
            <div style={{ marginBottom: '20px', border: '1px solid rgba(255,255,255,0.08)', padding: '20px' }}>
              <p style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '10px', fontWeight: 600, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#8E95A5', marginBottom: '14px' }}>
                Book Private Viewing
              </p>
              <input
                readOnly
                value={vehicle.fullName}
                style={inputStyle}
                placeholder="Vehicle"
              />
              <input style={inputStyle} placeholder="Your Name" />
              <input style={inputStyle} placeholder="Phone Number" type="tel" />
              <input style={inputStyle} placeholder="Preferred Date" type="date" />
              <button
                style={{ ...inputStyle, background: '#0055FF', color: '#fff', border: '1px solid #0055FF', cursor: 'pointer', textAlign: 'center', fontFamily: 'Montserrat, sans-serif', fontSize: '10px', fontWeight: 600, letterSpacing: '0.18em', textTransform: 'uppercase' }}
                onClick={() => alert('Viewing request sent! We will contact you to confirm.')}
              >
                Confirm Request
              </button>
            </div>
          )}

          {/* CTA Row */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: 'auto', paddingTop: '4px' }}>
            {/* WhatsApp */}
            <a
              href={buildWALink(vehicle)}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '10px',
                background: '#0055FF',
                border: '1px solid #0055FF',
                color: '#ffffff',
                fontFamily: 'Montserrat, sans-serif',
                fontSize: '11px',
                fontWeight: 700,
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                textDecoration: 'none',
                padding: '15px 24px',
                transition: 'background 350ms cubic-bezier(0.16,1,0.3,1), box-shadow 350ms cubic-bezier(0.16,1,0.3,1)',
              }}
              onMouseEnter={e => { e.currentTarget.style.background = '#0044dd'; e.currentTarget.style.boxShadow = '0 0 32px rgba(0,85,255,0.35)'; }}
              onMouseLeave={e => { e.currentTarget.style.background = '#0055FF'; e.currentTarget.style.boxShadow = 'none'; }}
            >
              <WhatsAppIcon />
              Inquire via WhatsApp
            </a>

            {/* Book viewing */}
            <button
              onClick={() => setViewingForm(v => !v)}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '10px',
                background: 'transparent',
                border: '1px solid rgba(255,255,255,0.20)',
                color: '#F2F4F8',
                fontFamily: 'Montserrat, sans-serif',
                fontSize: '11px',
                fontWeight: 600,
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                padding: '14px 24px',
                cursor: 'pointer',
                transition: 'border-color 350ms cubic-bezier(0.16,1,0.3,1), background 350ms cubic-bezier(0.16,1,0.3,1)',
              }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.45)'; e.currentTarget.style.background = 'rgba(255,255,255,0.03)'; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.20)'; e.currentTarget.style.background = 'transparent'; }}
            >
              <Calendar size={13} strokeWidth={1.5} />
              Book Private Viewing
            </button>
          </div>
        </div>
          {/* Mobile Sticky Bottom CTA */}
          <div className="mobile-modal-cta">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
              <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', color: '#8E95A5', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                Price
              </span>
              <span style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '14px', fontWeight: 700, color: '#F2F4F8' }}>
                {vehicle.price}
              </span>
            </div>
            <a
              href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(`Hello Prestige Cars, I would like to book a viewing for the ${vehicle.fullName}.`)}`}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                background: 'var(--accent)',
                color: '#FFFFFF',
                padding: '10px 16px',
                fontFamily: 'Montserrat, sans-serif',
                fontSize: '10px',
                fontWeight: 700,
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                textDecoration: 'none',
                whiteSpace: 'nowrap',
              }}
            >
              Book Viewing
            </a>
          </div>
      </div>
    </div>
  );
}

/* ── Helpers ───────────────────────────────────────────────────── */

function GalleryArrow({ dir, onClick, children }) {
  return (
    <button
      onClick={onClick}
      aria-label={dir === 'left' ? 'Previous image' : 'Next image'}
      style={{
        position: 'absolute',
        top: '50%',
        [dir]: '16px',
        transform: 'translateY(-50%)',
        background: 'rgba(6,6,8,0.65)',
        backdropFilter: 'blur(8px)',
        WebkitBackdropFilter: 'blur(8px)',
        border: '1px solid rgba(255,255,255,0.10)',
        color: '#F2F4F8',
        width: '36px',
        height: '36px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: 'pointer',
        transition: 'border-color 300ms, background 300ms',
        zIndex: 2,
      }}
      onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.3)'; e.currentTarget.style.background = 'rgba(6,6,8,0.9)'; }}
      onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.10)'; e.currentTarget.style.background = 'rgba(6,6,8,0.65)'; }}
    >
      {children}
    </button>
  );
}

function WhatsAppIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
    </svg>
  );
}

const inputStyle = {
  display: 'block',
  width: '100%',
  padding: '11px 14px',
  marginBottom: '10px',
  background: 'rgba(255,255,255,0.03)',
  border: '1px solid rgba(255,255,255,0.08)',
  color: '#F2F4F8',
  fontFamily: 'Plus Jakarta Sans, sans-serif',
  fontSize: '13px',
  fontWeight: 300,
  outline: 'none',
};
