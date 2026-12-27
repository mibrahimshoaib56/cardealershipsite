import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import SectionEyebrow from '../shared/SectionEyebrow';

/* ── Process step data ─────────────────────────────────────────── */
const STEPS = [
  {
    num: '01',
    title: 'Bespoke Sourcing',
    body: 'Global auction access, verified dealer network, and multi-point pre-purchase inspection reports for every vehicle.',
  },
  {
    num: '02',
    title: 'Escrow & Payment',
    body: 'Transparent foreign-currency remittance, LC/banking documentation, and locked landed-cost quotations with no hidden additions.',
  },
  {
    num: '03',
    title: 'Insured Freight',
    body: 'Enclosed container or air-freight logistics with live vessel tracking and confirmed port-of-entry ETAs.',
  },
  {
    num: '04',
    title: 'Customs & Clearance',
    body: 'Full duty assessment, port handling, and regulatory compliance — managed end-to-end by our in-house team.',
  },
  {
    num: '05',
    title: 'Registration & Delivery',
    body: 'Excise registration, number plate issuance, final detailing, and enclosed flatbed delivery anywhere in Pakistan.',
  },
];

const ORIGINS = ['UK', 'Japan', 'Europe', 'USA'];
const WA = '923018466660';

function buildImportWA({ make, origin, phone }) {
  const text = `Hello Prestige Cars, I would like a landed cost estimate for a ${make || 'vehicle'} from ${origin}. My contact number is ${phone || 'provided on request'}.`;
  return `https://wa.me/${WA}?text=${encodeURIComponent(text)}`;
}

/* ── Dark input shared style ───────────────────────────────────── */
const inp = {
  display: 'block',
  width: '100%',
  background: 'rgba(255,255,255,0.03)',
  border: '1px solid rgba(255,255,255,0.08)',
  borderRadius: 0,
  color: '#F2F4F8',
  fontFamily: 'Plus Jakarta Sans, sans-serif',
  fontSize: '13px',
  fontWeight: 300,
  padding: '12px 14px',
  outline: 'none',
  transition: 'border-color 300ms cubic-bezier(0.16,1,0.3,1)',
};

export default function ImportSection() {
  const [form,      setForm]      = useState({ make: '', origin: 'UK', phone: '' });
  const [errors,    setErrors]    = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [hovered,   setHovered]   = useState(null);

  const set = key => e => setForm(f => ({ ...f, [key]: e.target.value }));

  function validate() {
    const e = {};
    if (!form.make.trim())  e.make  = 'Please enter a vehicle make and model.';
    if (!form.phone.trim()) e.phone = 'Please enter your WhatsApp number.';
    return e;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});
    window.open(buildImportWA(form), '_blank', 'noopener,noreferrer');
    setSubmitted(true);
  }

  const IMPORT_BG_IMAGE = '/rollsroyce.jpeg';
  const IMPORT_BG_VIDEO = ''; // Add '/import-bg.mp4' here later to switch to video

  return (
    <section
      id="imports"
      style={{
        position: 'relative',
        overflow: 'hidden',
        background: '#060608',
        borderTop: '1px solid rgba(255,255,255,0.08)',
        padding: 'clamp(72px,10vw,120px) clamp(24px,6vw,96px)',
      }}
    >
      {/* Background Image / Future Video */}
      <img
        src={IMPORT_BG_IMAGE}
        alt=""
        aria-hidden="true"
        loading="lazy"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: 'center',
          opacity: 0.45,
          zIndex: 0,
          pointerEvents: 'none',
        }}
      />
      {IMPORT_BG_VIDEO && (
        <video
          autoPlay
          muted
          loop
          playsInline
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center',
            opacity: 0.5,
            zIndex: 0,
            pointerEvents: 'none',
          }}
        >
          <source src={IMPORT_BG_VIDEO} />
        </video>
      )}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(180deg, rgba(6,6,8,0.82) 0%, rgba(6,6,8,0.62) 50%, rgba(6,6,8,0.92) 100%)',
          zIndex: 1,
          pointerEvents: 'none',
        }}
      />

      <div style={{ position: 'relative', zIndex: 2, maxWidth: '1400px', margin: '0 auto' }}>

        {/* ── Header ───────────────────────────────────────────── */}
        <div style={{ marginBottom: '64px', maxWidth: '760px' }}>
          <SectionEyebrow>02 // Global Sourcing &amp; Logistics</SectionEyebrow>
          <h2
            style={{
              fontFamily: 'Montserrat, sans-serif',
              fontWeight: 800,
              fontSize: 'clamp(1.6rem, 3.5vw, 2.75rem)',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              color: '#F2F4F8',
              lineHeight: 1.08,
              marginBottom: '20px',
            }}
          >
            Turnkey International<br />Imports
          </h2>
          <p
            style={{
              fontFamily: 'Plus Jakarta Sans, sans-serif',
              fontSize: 'clamp(0.9rem, 1.3vw, 1rem)',
              fontWeight: 300,
              lineHeight: 1.7,
              color: '#8E95A5',
              maxWidth: '600px',
            }}
          >
            From private UK collections and Grade-5 Japanese auctions to our Lawrence Road showroom — handled end-to-end with complete transparency.
          </p>
        </div>

        {/* ── 5-Step Process Strip ─────────────────────────────── */}
        <div className="import-steps-grid" style={{ marginBottom: '56px' }}>
          {STEPS.map((step, i) => (
            <div
              key={step.num}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              style={{
                border: `1px solid ${hovered === i ? 'rgba(0,85,255,0.45)' : 'rgba(255,255,255,0.08)'}`,
                padding: 'clamp(24px,2.5vw,32px)',
                display: 'flex',
                flexDirection: 'column',
                gap: '14px',
                transition: 'border-color 350ms cubic-bezier(0.16,1,0.3,1), background 350ms cubic-bezier(0.16,1,0.3,1)',
                background: hovered === i ? '#0d0f18' : '#0E0F13',
                cursor: 'default',
              }}
            >
              {/* Step number */}
              <span
                style={{
                  fontFamily: 'JetBrains Mono, monospace',
                  fontSize: '11px',
                  fontWeight: 500,
                  letterSpacing: '0.18em',
                  color: hovered === i ? '#0055FF' : '#8E95A5',
                  transition: 'color 350ms cubic-bezier(0.16,1,0.3,1)',
                }}
              >
                {step.num} //
              </span>

              {/* Cobalt accent line */}
              <div
                style={{
                  height: '1px',
                  width: hovered === i ? '48px' : '24px',
                  background: '#0055FF',
                  transition: 'width 400ms cubic-bezier(0.16,1,0.3,1)',
                  opacity: hovered === i ? 1 : 0.4,
                }}
              />

              <h3
                style={{
                  fontFamily: 'Montserrat, sans-serif',
                  fontWeight: 700,
                  fontSize: 'clamp(13px, 1.2vw, 15px)',
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  color: '#F2F4F8',
                  lineHeight: 1.2,
                }}
              >
                {step.title}
              </h3>

              <p
                style={{
                  fontFamily: 'Plus Jakarta Sans, sans-serif',
                  fontSize: '13px',
                  fontWeight: 300,
                  lineHeight: 1.65,
                  color: '#8E95A5',
                  flex: 1,
                }}
              >
                {step.body}
              </p>
            </div>
          ))}
        </div>

        {/* ── Quote Request Bar ─────────────────────────────────── */}
        <div
          style={{
            background: '#0E0F13',
            border: '1px solid rgba(255,255,255,0.08)',
            padding: 'clamp(28px,4vw,40px)',
          }}
        >
          {/* Bar header */}
          <div style={{ marginBottom: '28px' }}>
            <p
              style={{
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: '10px',
                letterSpacing: '0.20em',
                color: '#0055FF',
                textTransform: 'uppercase',
                marginBottom: '8px',
              }}
            >
              Landed Cost Estimator
            </p>
            <h3
              style={{
                fontFamily: 'Montserrat, sans-serif',
                fontWeight: 700,
                fontSize: 'clamp(14px,1.5vw,18px)',
                letterSpacing: '0.10em',
                textTransform: 'uppercase',
                color: '#F2F4F8',
              }}
            >
              Request Custom Import Quote
            </h3>
          </div>

          {!submitted ? (
            <form onSubmit={handleSubmit} noValidate>
              <div className="import-form-grid">
                {/* Make & Model */}
                <div>
                  <FieldLabel>Desired Make &amp; Model</FieldLabel>
                  <input
                    style={inp}
                    placeholder="e.g. Porsche 911 GT3, BMW M5 Competition"
                    value={form.make}
                    onChange={set('make')}
                    onFocus={e  => e.target.style.borderColor = 'rgba(0,85,255,0.5)'}
                    onBlur={e   => e.target.style.borderColor = errors.make ? 'rgba(239,68,68,0.5)' : 'rgba(255,255,255,0.08)'}
                  />
                  {errors.make && <FieldError>{errors.make}</FieldError>}
                </div>

                {/* Origin */}
                <div>
                  <FieldLabel>Preferred Origin</FieldLabel>
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                    {ORIGINS.map(o => (
                      <button
                        key={o}
                        type="button"
                        onClick={() => setForm(f => ({ ...f, origin: o }))}
                        style={{
                          fontFamily: 'JetBrains Mono, monospace',
                          fontSize: '10px',
                          fontWeight: 500,
                          letterSpacing: '0.14em',
                          textTransform: 'uppercase',
                          padding: '10px 16px',
                          border: `1px solid ${form.origin === o ? '#0055FF' : 'rgba(255,255,255,0.10)'}`,
                          background: form.origin === o ? 'rgba(0,85,255,0.12)' : 'transparent',
                          color: form.origin === o ? '#60A5FA' : '#8E95A5',
                          cursor: 'pointer',
                          transition: 'all 250ms cubic-bezier(0.16,1,0.3,1)',
                        }}
                      >
                        {o}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Phone */}
                <div>
                  <FieldLabel>WhatsApp Number</FieldLabel>
                  <input
                    style={inp}
                    type="tel"
                    placeholder="+92 3XX XXX XXXX"
                    value={form.phone}
                    onChange={set('phone')}
                    onFocus={e => e.target.style.borderColor = 'rgba(0,85,255,0.5)'}
                    onBlur={e  => e.target.style.borderColor = errors.phone ? 'rgba(239,68,68,0.5)' : 'rgba(255,255,255,0.08)'}
                  />
                  {errors.phone && <FieldError>{errors.phone}</FieldError>}
                </div>

                {/* Submit */}
                <div style={{ display: 'flex', alignItems: 'flex-end' }}>
                  <button
                    type="submit"
                    style={{
                      width: '100%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '10px',
                      background: '#0055FF',
                      border: '1px solid #0055FF',
                      color: '#fff',
                      fontFamily: 'Montserrat, sans-serif',
                      fontSize: '11px',
                      fontWeight: 700,
                      letterSpacing: '0.18em',
                      textTransform: 'uppercase',
                      padding: '14px 20px',
                      cursor: 'pointer',
                      transition: 'background 350ms cubic-bezier(0.16,1,0.3,1), box-shadow 350ms',
                      whiteSpace: 'nowrap',
                    }}
                    onMouseEnter={e => { e.currentTarget.style.background = '#0044dd'; e.currentTarget.style.boxShadow = '0 0 28px rgba(0,85,255,0.3)'; }}
                    onMouseLeave={e => { e.currentTarget.style.background = '#0055FF'; e.currentTarget.style.boxShadow = 'none'; }}
                  >
                    Request Landed Estimate
                    <ArrowRight size={13} strokeWidth={1.5} />
                  </button>
                </div>
              </div>
            </form>
          ) : (
            /* ── Confirmation state ─────────────────────────── */
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '14px',
                padding: '32px 24px',
                animation: 'fadeUp 500ms cubic-bezier(0.16,1,0.3,1) forwards',
              }}
            >
              <span
                style={{
                  width: '44px', height: '44px',
                  borderRadius: '50%',
                  background: 'rgba(16,185,129,0.12)',
                  border: '1px solid rgba(52,211,153,0.3)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}
              >
                <Check size={18} strokeWidth={1.5} color="#34D399" />
              </span>
              <p style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '13px', fontWeight: 600, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#F2F4F8', textAlign: 'center' }}>
                Request Sent via WhatsApp
              </p>
              <p style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontSize: '13px', fontWeight: 300, color: '#8E95A5', textAlign: 'center', maxWidth: '400px', lineHeight: 1.6 }}>
                Your enquiry has been forwarded. Our sourcing desk typically responds within 2 hours during showroom hours.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                style={{ background: 'transparent', border: 'none', fontFamily: 'JetBrains Mono, monospace', fontSize: '10px', letterSpacing: '0.16em', color: '#8E95A5', cursor: 'pointer', marginTop: '4px', textDecoration: 'underline', textDecorationColor: 'rgba(142,149,165,0.3)' }}
              >
                Submit another enquiry
              </button>
            </div>
          )}
        </div>
      </div>

      {/* ── Scoped responsive CSS ─────────────────────────────── */}
      <style>{`
        .import-steps-grid {
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          gap: 16px;
        }
        .import-form-grid {
          display: grid;
          grid-template-columns: 1fr 1fr 1fr auto;
          gap: 16px;
          align-items: start;
        }
        @media (max-width: 1100px) {
          .import-steps-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }
        @media (max-width: 720px) {
          .import-steps-grid {
            grid-template-columns: 1fr;
          }
          .import-form-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}

function FieldLabel({ children }) {
  return (
    <p style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '9px', fontWeight: 600, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#8E95A5', marginBottom: '8px' }}>
      {children}
    </p>
  );
}

function FieldError({ children }) {
  return (
    <p style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontSize: '11px', fontWeight: 400, color: '#F87171', marginTop: '5px' }}>
      {children}
    </p>
  );
}
