import { MapPin, Phone, MessageCircle, ExternalLink, Clock } from 'lucide-react';
import SectionEyebrow from '../shared/SectionEyebrow';

const MAPS_LINK = 'https://www.google.com/maps/search/Prestige+Cars+Lawrence+Road+Lahore/@31.5497,74.3436,15z';

export default function ShowroomSection({ settings }) {
  const wa      = settings?.whatsappNumber || '923018466660';
  const phone1  = settings?.phone1   || '(042) 3636 1414';
  const phone2  = settings?.phone2   || '(042) 3636 1313';
  const address = settings?.address  || 'Lawrence Road, Lahore, Punjab, Pakistan';
  const hours   = settings?.hours    || 'Monday – Saturday: 11:00 AM – 9:00 PM';
  const hoursNote = settings?.hoursNote || 'Private Sunday viewings by appointment';

  const WA_CONCIERGE = `https://wa.me/${wa}?text=${encodeURIComponent('Hello Prestige Cars, I would like to book a private viewing at your Lawrence Road showroom.')}`;

  const PHONES = [
    { label: 'Showroom Desk',            number: phone1 },
    { label: 'Showroom Desk',            number: phone2 },
    { label: 'VIP Concierge & WhatsApp', number: `+${wa.replace(/\D/g,'')}`.replace(/^\+92(\d{10})$/, '+92 $1').replace(/(\d{3})(\d{3})(\d{4})$/, '$1 $2 $3') || `+${wa}` },
  ];

  const HOURS = [
    { days: hours.split(':')[0] || 'Monday – Saturday', time: hours.split(':').slice(1).join(':').trim() || '11:00 AM – 9:00 PM' },
    { days: 'Sunday', time: hoursNote },
  ];
  return (
    <section
      id="showroom"
      style={{
        background: '#0E0F13',
        borderTop: '1px solid rgba(255,255,255,0.08)',
        padding: 'clamp(72px,10vw,120px) clamp(24px,6vw,96px)',
      }}
    >
      <div
        style={{ maxWidth: '1400px', margin: '0 auto' }}
      >
        {/* ── Main 2-col layout ────────────────────────────────── */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 'clamp(48px,6vw,80px)',
            alignItems: 'start',
          }}
          className="showroom-grid"
        >
          {/* ── Left: Coordinates ────────────────────────────── */}
          <div>
            <SectionEyebrow>04 // Visit the Showroom</SectionEyebrow>

            <h2
              style={{
                fontFamily: 'Montserrat, sans-serif',
                fontWeight: 800,
                fontSize: 'clamp(1.5rem, 3vw, 2.4rem)',
                letterSpacing: '0.10em',
                textTransform: 'uppercase',
                color: '#F2F4F8',
                lineHeight: 1.1,
                marginBottom: '28px',
              }}
            >
              Lawrence Road<br />Flagship, Lahore
            </h2>

            <div style={{ width: '48px', height: '1px', background: '#0055FF', marginBottom: '32px' }} />

            {/* Address block */}
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', marginBottom: '32px' }}>
              <MapPin size={15} strokeWidth={1.5} color="#0055FF" style={{ flexShrink: 0, marginTop: '2px' }} />
              <div>
                <p style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontSize: '14px', fontWeight: 400, color: '#F2F4F8', lineHeight: 1.5 }}>
                  Prestige Cars
                </p>
                <p style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontSize: '14px', fontWeight: 300, color: '#8E95A5', lineHeight: 1.5 }}>
                  Lawrence Road, Lahore<br />Punjab, Pakistan
                </p>
              </div>
            </div>

            {/* Phone numbers */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0', marginBottom: '32px', border: '1px solid rgba(255,255,255,0.07)' }}>
              {PHONES.map((p, i) => (
                <div
                  key={p.number}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '14px',
                    padding: '14px 16px',
                    borderBottom: i < PHONES.length - 1 ? '1px solid rgba(255,255,255,0.06)' : 'none',
                  }}
                >
                  <Phone size={12} strokeWidth={1.5} color="#8E95A5" style={{ flexShrink: 0 }} />
                  <div style={{ flex: 1 }}>
                    <p style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', letterSpacing: '0.14em', color: '#8E95A5', textTransform: 'uppercase', marginBottom: '2px' }}>
                      {p.label}
                    </p>
                    <a
                      href={`tel:${p.number.replace(/\s/g, '')}`}
                      style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '13px', fontWeight: 500, color: '#F2F4F8', textDecoration: 'none', letterSpacing: '0.06em' }}
                    >
                      {p.number}
                    </a>
                  </div>
                </div>
              ))}
            </div>

            {/* Hours */}
            <div style={{ marginBottom: '36px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
                <Clock size={13} strokeWidth={1.5} color="#8E95A5" />
                <p style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '9px', fontWeight: 600, letterSpacing: '0.20em', textTransform: 'uppercase', color: '#8E95A5' }}>
                  Showroom Hours
                </p>
              </div>
              {HOURS.map(h => (
                <div key={h.days} style={{ display: 'flex', justifyContent: 'space-between', padding: '9px 0', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  <span style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontSize: '13px', fontWeight: 300, color: '#8E95A5' }}>{h.days}</span>
                  <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '12px', fontWeight: 500, color: '#F2F4F8' }}>{h.time}</span>
                </div>
              ))}
            </div>

            {/* Action buttons */}
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <a
                href={MAPS_LINK}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '9px',
                  background: '#0055FF',
                  border: '1px solid #0055FF',
                  color: '#fff',
                  fontFamily: 'Montserrat, sans-serif',
                  fontSize: '10px',
                  fontWeight: 700,
                  letterSpacing: '0.18em',
                  textTransform: 'uppercase',
                  textDecoration: 'none',
                  padding: '13px 22px',
                  transition: 'background 350ms cubic-bezier(0.16,1,0.3,1), box-shadow 350ms',
                  whiteSpace: 'nowrap',
                }}
                onMouseEnter={e => { e.currentTarget.style.background = '#0044dd'; e.currentTarget.style.boxShadow = '0 0 28px rgba(0,85,255,0.3)'; }}
                onMouseLeave={e => { e.currentTarget.style.background = '#0055FF'; e.currentTarget.style.boxShadow = 'none'; }}
              >
                <ExternalLink size={12} strokeWidth={1.5} />
                Open in Google Maps
              </a>

              <a
                href={WA_CONCIERGE}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '9px',
                  background: 'transparent',
                  border: '1px solid rgba(255,255,255,0.20)',
                  color: '#F2F4F8',
                  fontFamily: 'Montserrat, sans-serif',
                  fontSize: '10px',
                  fontWeight: 600,
                  letterSpacing: '0.18em',
                  textTransform: 'uppercase',
                  textDecoration: 'none',
                  padding: '12px 22px',
                  transition: 'border-color 350ms cubic-bezier(0.16,1,0.3,1), background 350ms',
                  whiteSpace: 'nowrap',
                }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.45)'; e.currentTarget.style.background = 'rgba(255,255,255,0.03)'; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.20)'; e.currentTarget.style.background = 'transparent'; }}
              >
                <MessageCircle size={12} strokeWidth={1.5} />
                WhatsApp Concierge
              </a>
            </div>
          </div>

          {/* ── Right: Dark Map Card ──────────────────────────── */}
          <div
            style={{
              background: '#060608',
              border: '1px solid rgba(255,255,255,0.08)',
              overflow: 'hidden',
              minHeight: '480px',
              display: 'flex',
              flexDirection: 'column',
              position: 'relative',
            }}
          >
            {/* Dark-styled embedded map via OpenStreetMap dark tiles */}
            <iframe
              title="Prestige Cars — Lawrence Road, Lahore"
              src="https://www.openstreetmap.org/export/embed.html?bbox=74.3286%2C31.5397%2C74.3586%2C31.5597&amp;layer=mapnik&amp;marker=31.5497%2C74.3436"
              style={{
                width: '100%',
                flex: 1,
                border: 'none',
                minHeight: '380px',
                filter: 'invert(0.92) hue-rotate(180deg) saturate(0.4) brightness(0.75)',
              }}
              loading="lazy"
              allowFullScreen
            />

            {/* Map overlay card */}
            <div
              style={{
                position: 'absolute',
                bottom: 0, left: 0, right: 0,
                background: 'rgba(6,6,8,0.88)',
                backdropFilter: 'blur(12px)',
                WebkitBackdropFilter: 'blur(12px)',
                borderTop: '1px solid rgba(255,255,255,0.08)',
                padding: '18px 22px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '12px',
              }}
            >
              <div>
                <p style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700, fontSize: '12px', letterSpacing: '0.16em', textTransform: 'uppercase', color: '#F2F4F8', marginBottom: '3px' }}>
                  Prestige Cars
                </p>
                <p style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '10px', letterSpacing: '0.10em', color: '#8E95A5' }}>
                  Lawrence Road, Lahore
                </p>
              </div>
              <a
                href={MAPS_LINK}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  fontFamily: 'JetBrains Mono, monospace',
                  fontSize: '10px',
                  fontWeight: 500,
                  letterSpacing: '0.14em',
                  color: '#60A5FA',
                  textDecoration: 'none',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  whiteSpace: 'nowrap',
                  padding: '8px 14px',
                  border: '1px solid rgba(0,85,255,0.3)',
                  transition: 'border-color 300ms',
                }}
                onMouseEnter={e => e.currentTarget.style.borderColor = '#0055FF'}
                onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(0,85,255,0.3)'}
              >
                Get Directions
                <ExternalLink size={10} strokeWidth={1.5} />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* ── Responsive ─────────────────────────────────────────── */}
      <style>{`
        @media (max-width: 860px) {
          .showroom-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
