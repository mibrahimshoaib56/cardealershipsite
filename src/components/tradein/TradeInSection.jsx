import { useState } from 'react';
import { Check, ArrowRight } from 'lucide-react';
import SectionEyebrow from '../shared/SectionEyebrow';

const INTENT_OPTIONS = [
  { value: 'sale',        label: 'Outright Sale'         },
  { value: 'trade',       label: 'Trade-In Upgrade'      },
  { value: 'consignment', label: 'Showroom Consignment'  },
];

const WA = '923018466660';

function buildTradeWA(f) {
  const intentLabel = INTENT_OPTIONS.find(o => o.value === f.intent)?.label ?? f.intent;
  const text =
    `Hello Prestige Cars, I would like to submit my vehicle for valuation.\n\n` +
    `Name: ${f.name}\n` +
    `Phone: ${f.phone}\n` +
    `Vehicle: ${f.vehicle}\n` +
    `Mileage & City: ${f.mileage}\n` +
    `Intent: ${intentLabel}`;
  return `https://wa.me/${WA}?text=${encodeURIComponent(text)}`;
}

/* ── Dark input shared style ───────────────────────────────────── */
const inp = (hasError) => ({
  display: 'block',
  width: '100%',
  background: '#060608',
  border: `1px solid ${hasError ? 'rgba(239,68,68,0.5)' : 'rgba(255,255,255,0.08)'}`,
  borderRadius: 0,
  color: '#F2F4F8',
  fontFamily: 'Plus Jakarta Sans, sans-serif',
  fontSize: '13px',
  fontWeight: 300,
  padding: '13px 14px',
  outline: 'none',
  transition: 'border-color 300ms cubic-bezier(0.16,1,0.3,1)',
  marginBottom: '12px',
});

export default function TradeInSection() {
  const [form, setForm] = useState({
    name: '', phone: '', vehicle: '', mileage: '', intent: 'sale',
  });
  const [errors,    setErrors]    = useState({});
  const [submitted, setSubmitted] = useState(false);

  const set = key => e => {
    setForm(f => ({ ...f, [key]: e.target.value }));
    if (errors[key]) setErrors(er => { const n = { ...er }; delete n[key]; return n; });
  };

  function validate() {
    const e = {};
    if (!form.name.trim())    e.name    = 'Owner name is required.';
    if (!form.phone.trim())   e.phone   = 'Phone / WhatsApp number is required.';
    if (!form.vehicle.trim()) e.vehicle = 'Vehicle details are required.';
    return e;
  }

  function handleSubmit(ev) {
    ev.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});
    window.open(buildTradeWA(form), '_blank', 'noopener,noreferrer');
    setSubmitted(true);
  }

  return (
    <section
      id="trade-in"
      style={{
        position: 'relative',
        overflow: 'hidden',
        background: '#060608',
        borderTop: '1px solid rgba(255,255,255,0.08)',
        padding: 'clamp(72px,10vw,120px) clamp(24px,6vw,96px)',
      }}
    >
      {/* Background Image */}
      <img
        src="/296gtb.jpeg"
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
          opacity: 0.38,
          zIndex: 0,
          pointerEvents: 'none',
        }}
      />
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(180deg, rgba(6,6,8,0.82) 0%, rgba(6,6,8,0.65) 50%, rgba(6,6,8,0.92) 100%)',
          zIndex: 1,
          pointerEvents: 'none',
        }}
      />

      <div
        style={{
          position: 'relative',
          zIndex: 2,
          maxWidth: '1400px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 'clamp(48px,6vw,80px)',
          alignItems: 'start',
        }}
        className="tradein-grid"
      >

        {/* ── Left: Narrative ──────────────────────────────────── */}
        <div style={{ paddingTop: '8px' }}>
          <SectionEyebrow>05 // Acquire or Consign</SectionEyebrow>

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
            Sell, Trade, or Consign<br />Your Vehicle.
          </h2>

          <div style={{ width: '48px', height: '1px', background: '#0055FF', marginBottom: '28px' }} />

          <p
            style={{
              fontFamily: 'Plus Jakarta Sans, sans-serif',
              fontSize: 'clamp(0.875rem, 1.2vw, 0.9375rem)',
              fontWeight: 300,
              lineHeight: 1.75,
              color: '#94A3B8',
              marginBottom: '20px',
            }}
          >
            Prestige Cars offers three discreet exit options for owners of exceptional vehicles. We provide immediate outright purchase — no auction timelines, no commission delays. Alternatively, apply your vehicle's assessed value as direct credit toward any car in our current showroom or enroute inventory.
          </p>
          <p
            style={{
              fontFamily: 'Plus Jakarta Sans, sans-serif',
              fontSize: 'clamp(0.875rem, 1.2vw, 0.9375rem)',
              fontWeight: 300,
              lineHeight: 1.75,
              color: '#94A3B8',
              marginBottom: '36px',
            }}
          >
            For owners not yet ready to commit, our showroom consignment program places your vehicle in front of Pakistan's most qualified buyers with professional studio photography, full provenance disclosure, and no upfront fees.
          </p>

          {/* Feature list */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {[
              'Immediate outright purchase — same-day valuation',
              'Trade-in credit applied to any showroom vehicle',
              'Consignment at zero upfront cost — we sell, you benefit',
              'Full provenance documentation & market valuation report',
            ].map(item => (
              <div key={item} style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                <span
                  style={{
                    width: '18px', height: '18px', flexShrink: 0,
                    background: 'rgba(0,85,255,0.12)',
                    border: '1px solid rgba(0,85,255,0.3)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    marginTop: '1px',
                  }}
                >
                  <Check size={10} strokeWidth={2} color="#60A5FA" />
                </span>
                <p style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontSize: '13px', fontWeight: 300, color: '#94A3B8', lineHeight: 1.6 }}>
                  {item}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* ── Right: Form Card ─────────────────────────────────── */}
        <div
          style={{
            background: 'rgba(10, 11, 15, 0.32)',
            backdropFilter: 'blur(10px)',
            WebkitBackdropFilter: 'blur(10px)',
            border: '1px solid rgba(255,255,255,0.08)',
            padding: 'clamp(28px,4vw,40px)',
          }}
        >
          {/* Form header */}
          <p
            style={{
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: '10px',
              letterSpacing: '0.20em',
              color: '#0055FF',
              textTransform: 'uppercase',
              marginBottom: '6px',
            }}
          >
            Vehicle Valuation
          </p>
          <h3
            style={{
              fontFamily: 'Montserrat, sans-serif',
              fontWeight: 700,
              fontSize: 'clamp(14px,1.4vw,16px)',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              color: '#F2F4F8',
              marginBottom: '28px',
            }}
          >
            Submit for Valuation
          </h3>

          {!submitted ? (
            <form onSubmit={handleSubmit} noValidate>
              {/* Owner Name */}
              <FieldLabel>Owner Name</FieldLabel>
              <input
                style={inp(!!errors.name)}
                placeholder="Your full name"
                value={form.name}
                onChange={set('name')}
                onFocus={e => e.target.style.borderColor = 'rgba(0,85,255,0.5)'}
                onBlur={e  => e.target.style.borderColor = errors.name ? 'rgba(239,68,68,0.5)' : 'rgba(255,255,255,0.08)'}
              />
              {errors.name && <FieldError>{errors.name}</FieldError>}

              {/* Phone */}
              <FieldLabel>Phone / WhatsApp Number</FieldLabel>
              <input
                style={inp(!!errors.phone)}
                type="tel"
                placeholder="+92 3XX XXX XXXX"
                value={form.phone}
                onChange={set('phone')}
                onFocus={e => e.target.style.borderColor = 'rgba(0,85,255,0.5)'}
                onBlur={e  => e.target.style.borderColor = errors.phone ? 'rgba(239,68,68,0.5)' : 'rgba(255,255,255,0.08)'}
              />
              {errors.phone && <FieldError>{errors.phone}</FieldError>}

              {/* Vehicle */}
              <FieldLabel>Vehicle Make, Model &amp; Year</FieldLabel>
              <input
                style={inp(!!errors.vehicle)}
                placeholder="e.g. 2022 Mercedes-Benz GLS 600 Maybach"
                value={form.vehicle}
                onChange={set('vehicle')}
                onFocus={e => e.target.style.borderColor = 'rgba(0,85,255,0.5)'}
                onBlur={e  => e.target.style.borderColor = errors.vehicle ? 'rgba(239,68,68,0.5)' : 'rgba(255,255,255,0.08)'}
              />
              {errors.vehicle && <FieldError>{errors.vehicle}</FieldError>}

              {/* Mileage & City */}
              <FieldLabel>Mileage (km) &amp; Registration City</FieldLabel>
              <input
                style={inp(false)}
                placeholder="e.g. 24,000 km — Lahore"
                value={form.mileage}
                onChange={set('mileage')}
                onFocus={e => e.target.style.borderColor = 'rgba(0,85,255,0.5)'}
                onBlur={e  => e.target.style.borderColor = 'rgba(255,255,255,0.08)'}
              />

              {/* Intent toggles */}
              <FieldLabel>Intent</FieldLabel>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '24px' }}>
                {INTENT_OPTIONS.map(o => (
                  <button
                    key={o.value}
                    type="button"
                    onClick={() => setForm(f => ({ ...f, intent: o.value }))}
                    style={{
                      fontFamily: 'JetBrains Mono, monospace',
                      fontSize: '9px',
                      fontWeight: 500,
                      letterSpacing: '0.14em',
                      textTransform: 'uppercase',
                      padding: '9px 14px',
                      border: `1px solid ${form.intent === o.value ? '#0055FF' : 'rgba(255,255,255,0.10)'}`,
                      background: form.intent === o.value ? 'rgba(0,85,255,0.12)' : 'transparent',
                      color: form.intent === o.value ? '#60A5FA' : '#94A3B8',
                      cursor: 'pointer',
                      transition: 'all 250ms cubic-bezier(0.16,1,0.3,1)',
                      flex: '1 1 auto',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {o.label}
                  </button>
                ))}
              </div>

              {/* Submit */}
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
                  padding: '15px 24px',
                  cursor: 'pointer',
                  transition: 'background 350ms cubic-bezier(0.16,1,0.3,1), box-shadow 350ms',
                }}
                onMouseEnter={e => { e.currentTarget.style.background = '#0044dd'; e.currentTarget.style.boxShadow = '0 0 28px rgba(0,85,255,0.3)'; }}
                onMouseLeave={e => { e.currentTarget.style.background = '#0055FF'; e.currentTarget.style.boxShadow = 'none'; }}
              >
                Request Valuation via WhatsApp
                <ArrowRight size={13} strokeWidth={1.5} />
              </button>

              <p style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontSize: '11px', fontWeight: 300, color: 'rgba(142,149,165,0.5)', marginTop: '12px', lineHeight: 1.5, textAlign: 'center' }}>
                Submitting opens a pre-filled WhatsApp message to our valuation team.
              </p>
            </form>
          ) : (
            /* Confirmation */
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '14px',
                padding: '32px 16px',
                animation: 'fadeUp 500ms cubic-bezier(0.16,1,0.3,1) forwards',
              }}
            >
              <span
                style={{
                  width: '44px', height: '44px', borderRadius: '50%',
                  background: 'rgba(16,185,129,0.12)',
                  border: '1px solid rgba(52,211,153,0.3)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}
              >
                <Check size={18} strokeWidth={1.5} color="#34D399" />
              </span>
              <p style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '13px', fontWeight: 600, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#F2F4F8', textAlign: 'center' }}>
                Valuation Request Sent
              </p>
              <p style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontSize: '13px', fontWeight: 300, color: '#94A3B8', textAlign: 'center', maxWidth: '360px', lineHeight: 1.6 }}>
                Our team will review your submission and respond within 2 business hours with a preliminary valuation.
              </p>
              <button
                onClick={() => { setSubmitted(false); setForm({ name: '', phone: '', vehicle: '', mileage: '', intent: 'sale' }); }}
                style={{ background: 'transparent', border: 'none', fontFamily: 'JetBrains Mono, monospace', fontSize: '10px', letterSpacing: '0.16em', color: '#94A3B8', cursor: 'pointer', marginTop: '4px', textDecoration: 'underline', textDecorationColor: 'rgba(142,149,165,0.3)' }}
              >
                Submit another vehicle
              </button>
            </div>
          )}
        </div>
      </div>

      {/* ── Responsive ─────────────────────────────────────────── */}
      <style>{`
        @media (max-width: 860px) {
          .tradein-grid { grid-template-columns: 1fr !important; }
        }
        input::placeholder { color: rgba(142,149,165,0.4); }
      `}</style>
    </section>
  );
}

function FieldLabel({ children }) {
  return (
    <p style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '9px', fontWeight: 600, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#94A3B8', marginBottom: '7px' }}>
      {children}
    </p>
  );
}

function FieldError({ children }) {
  return (
    <p style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontSize: '11px', fontWeight: 400, color: '#F87171', marginTop: '-8px', marginBottom: '10px' }}>
      {children}
    </p>
  );
}
