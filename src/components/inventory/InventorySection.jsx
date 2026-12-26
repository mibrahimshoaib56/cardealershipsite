import { useState, useMemo } from 'react';
import { Search, ChevronDown, ArrowRight } from 'lucide-react';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import VehicleCard from './VehicleCard';
import VehicleModal from './VehicleModal';
import { STATUS, BODY_TYPE } from '../../data/inventoryData';

const FILTERS = [
  { label: 'All Vehicles',           value: 'ALL'              },
  { label: 'In Showroom',            value: STATUS.IN_SHOWROOM },
  { label: 'Enroute / Port',         value: STATUS.ENROUTE     },
  { label: 'Sourced to Order',       value: STATUS.SOURCED     },
];

const BODY_TYPES = [
  { label: 'All Body Types', value: 'ALL' },
  { label: BODY_TYPE.SUV,    value: BODY_TYPE.SUV  },
  { label: BODY_TYPE.COUPE,  value: BODY_TYPE.COUPE },
  { label: BODY_TYPE.SEDAN,  value: BODY_TYPE.SEDAN },
];

export default function InventorySection({ vehicles, settings }) {
  const showSold = settings?.showSoldPublic ?? false;
  const [activeFilter, setActiveFilter] = useState('ALL');
  const [bodyFilter,   setBodyFilter]   = useState('ALL');
  const [searchQuery,  setSearchQuery]  = useState('');
  const [selectedVehicle, setSelectedVehicle] = useState(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const headerRef = useScrollReveal();

  /* ── Filtered list ────────────────────────────────────────── */
  const filtered = useMemo(() => {
    return vehicles
      .filter(v => {
        if (v.status === 'Reserved') return false;
        if (v.status === 'Sold' && !showSold) return false;
        const matchStatus = activeFilter === 'ALL' || v.status === activeFilter;
        const matchBody   = bodyFilter   === 'ALL' || v.bodyType === bodyFilter;
        const q = searchQuery.toLowerCase();
        const matchSearch = !q ||
          v.make.toLowerCase().includes(q)   ||
          v.model.toLowerCase().includes(q)  ||
          v.engine.toLowerCase().includes(q) ||
          v.exterior.toLowerCase().includes(q) ||
          v.originTag.toLowerCase().includes(q);
        return matchStatus && matchBody && matchSearch;
      })
      /* pinned first */
      .sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0));
  }, [vehicles, activeFilter, bodyFilter, searchQuery, showSold]);

  return (
    <>
      <section
        id="inventory"
        style={{
          background: '#060608',
          borderTop: '1px solid rgba(255,255,255,0.08)',
          padding: 'clamp(72px, 10vw, 120px) clamp(24px, 6vw, 96px)',
        }}
      >
        <div style={{ maxWidth: '1400px', margin: '0 auto' }}>

          {/* ── Section Header ────────────────────────────────── */}
          <div ref={headerRef} className="reveal-on-scroll" style={{ marginBottom: '56px' }}>
            <p
              style={{
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: '11px',
                fontWeight: 500,
                letterSpacing: '0.25em',
                color: '#0055FF',
                textTransform: 'uppercase',
                marginBottom: '14px',
              }}
            >
              01 // The Collection
            </p>
            <h2
              style={{
                fontFamily: 'Montserrat, sans-serif',
                fontWeight: 800,
                fontSize: 'clamp(1.6rem, 3.5vw, 2.75rem)',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: '#F2F4F8',
                lineHeight: 1.1,
                maxWidth: '640px',
              }}
            >
              Current Showroom<br />&amp; Enroute Stock
            </h2>
          </div>

          {/* ── Filter Bar ────────────────────────────────────── */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '20px',
              marginBottom: '48px',
              paddingBottom: '24px',
              borderBottom: '1px solid rgba(255,255,255,0.07)',
            }}
          >
            {/* Left: Status filter tabs */}
            <div
              style={{
                display: 'flex',
                gap: '0',
                flexWrap: 'wrap',
                position: 'relative',
              }}
            >
              {FILTERS.map(({ label, value }) => {
                const count = value === 'ALL'
                  ? vehicles.filter(v => v.status !== 'Sold' && v.status !== 'Reserved').length
                  : vehicles.filter(v => v.status === value).length;
                const isActive = activeFilter === value;
                return (
                  <button
                    key={value}
                    onClick={() => setActiveFilter(value)}
                    style={{
                      position: 'relative',
                      fontFamily: 'Montserrat, sans-serif',
                      fontSize: '10px',
                      fontWeight: 600,
                      letterSpacing: '0.18em',
                      textTransform: 'uppercase',
                      color: isActive ? '#F2F4F8' : '#8E95A5',
                      background: 'transparent',
                      border: 'none',
                      padding: '10px 18px',
                      cursor: 'pointer',
                      whiteSpace: 'nowrap',
                      transition: 'color 300ms cubic-bezier(0.16,1,0.3,1)',
                      borderBottom: isActive
                        ? '1px solid #0055FF'
                        : '1px solid transparent',
                    }}
                  >
                    {label}
                    <span
                      style={{
                        marginLeft: '6px',
                        fontFamily: 'JetBrains Mono, monospace',
                        fontSize: '9px',
                        fontWeight: 400,
                        color: isActive ? '#0055FF' : 'rgba(142,149,165,0.6)',
                        transition: 'color 300ms',
                      }}
                    >
                      ({count})
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Right: Search + Body Type dropdown */}
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              {/* Search */}
              <div style={{ position: 'relative' }}>
                <Search
                  size={13}
                  strokeWidth={1.5}
                  color="#8E95A5"
                  style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }}
                />
                <input
                  type="text"
                  placeholder="Search make, model, or spec..."
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  style={{
                    background: 'rgba(255,255,255,0.03)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    color: '#F2F4F8',
                    fontFamily: 'Plus Jakarta Sans, sans-serif',
                    fontSize: '12px',
                    fontWeight: 300,
                    padding: '10px 16px 10px 34px',
                    width: '240px',
                    outline: 'none',
                    transition: 'border-color 300ms',
                    maxWidth: '100%',
                  }}
                  onFocus={e => e.target.style.borderColor = 'rgba(0,85,255,0.5)'}
                  onBlur={e  => e.target.style.borderColor = 'rgba(255,255,255,0.08)'}
                />
              </div>

              {/* Body type dropdown */}
              <div style={{ position: 'relative' }}>
                <button
                  onClick={() => setDropdownOpen(o => !o)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    background: 'rgba(255,255,255,0.03)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    color: '#8E95A5',
                    fontFamily: 'Plus Jakarta Sans, sans-serif',
                    fontSize: '12px',
                    fontWeight: 300,
                    padding: '10px 14px',
                    cursor: 'pointer',
                    whiteSpace: 'nowrap',
                    transition: 'border-color 300ms',
                    minWidth: '160px',
                    justifyContent: 'space-between',
                  }}
                  onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.18)'}
                  onMouseLeave={e => !dropdownOpen && (e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)')}
                >
                  <span style={{ color: bodyFilter === 'ALL' ? '#8E95A5' : '#F2F4F8' }}>
                    {BODY_TYPES.find(b => b.value === bodyFilter)?.label}
                  </span>
                  <ChevronDown
                    size={13}
                    strokeWidth={1.5}
                    style={{ transition: 'transform 300ms', transform: dropdownOpen ? 'rotate(180deg)' : 'rotate(0)' }}
                  />
                </button>

                {dropdownOpen && (
                  <div
                    style={{
                      position: 'absolute',
                      top: 'calc(100% + 4px)',
                      right: 0,
                      minWidth: '100%',
                      background: '#0E0F13',
                      border: '1px solid rgba(255,255,255,0.10)',
                      zIndex: 50,
                      boxShadow: '0 16px 48px rgba(0,0,0,0.6)',
                    }}
                  >
                    {BODY_TYPES.map(({ label, value }) => (
                      <button
                        key={value}
                        onClick={() => { setBodyFilter(value); setDropdownOpen(false); }}
                        style={{
                          display: 'block',
                          width: '100%',
                          padding: '11px 16px',
                          background: bodyFilter === value ? 'rgba(0,85,255,0.08)' : 'transparent',
                          border: 'none',
                          color: bodyFilter === value ? '#F2F4F8' : '#8E95A5',
                          fontFamily: 'Plus Jakarta Sans, sans-serif',
                          fontSize: '12px',
                          fontWeight: bodyFilter === value ? 500 : 300,
                          cursor: 'pointer',
                          textAlign: 'left',
                          borderBottom: '1px solid rgba(255,255,255,0.05)',
                          transition: 'background 200ms, color 200ms',
                        }}
                        onMouseEnter={e => { if (bodyFilter !== value) { e.currentTarget.style.background = 'rgba(255,255,255,0.03)'; e.currentTarget.style.color = '#F2F4F8'; }}}
                        onMouseLeave={e => { if (bodyFilter !== value) { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#8E95A5'; }}}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* ── Vehicle Grid ──────────────────────────────────── */}
          {filtered.length > 0 ? (
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, 1fr)',
                gap: '32px',
              }}
              className="inventory-grid"
            >
              {filtered.map((vehicle, i) => (
                <VehicleCard
                  key={vehicle.id}
                  vehicle={vehicle}
                  onClick={setSelectedVehicle}
                  animIndex={i}
                />
              ))}
            </div>
          ) : (
            /* ── Empty State ────────────────────────────────── */
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '96px 24px',
                border: '1px solid rgba(255,255,255,0.06)',
                textAlign: 'center',
                animation: 'fadeIn 400ms cubic-bezier(0.16,1,0.3,1) forwards',
              }}
            >
              <p
                style={{
                  fontFamily: 'JetBrains Mono, monospace',
                  fontSize: '10px',
                  letterSpacing: '0.20em',
                  color: '#0055FF',
                  textTransform: 'uppercase',
                  marginBottom: '16px',
                }}
              >
                00 / No matches found
              </p>
              <h3
                style={{
                  fontFamily: 'Montserrat, sans-serif',
                  fontWeight: 700,
                  fontSize: 'clamp(1.1rem, 2vw, 1.5rem)',
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  color: '#F2F4F8',
                  marginBottom: '12px',
                }}
              >
                Vehicle Not In Current Stock?
              </h3>
              <p
                style={{
                  fontFamily: 'Plus Jakarta Sans, sans-serif',
                  fontSize: '14px',
                  fontWeight: 300,
                  color: '#8E95A5',
                  maxWidth: '420px',
                  lineHeight: 1.65,
                  marginBottom: '32px',
                }}
              >
                Our sourcing desk can locate any vehicle globally — UK, Japan, Europe, or the USA — and handle the full import process end to end.
              </p>
              <a
                href={`https://wa.me/923018466660?text=${encodeURIComponent('Hello Prestige Cars, I would like to request custom sourcing for a vehicle.')}`}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '10px',
                  background: 'transparent',
                  border: '1px solid rgba(0,85,255,0.5)',
                  color: '#60A5FA',
                  fontFamily: 'Montserrat, sans-serif',
                  fontSize: '10px',
                  fontWeight: 600,
                  letterSpacing: '0.20em',
                  textTransform: 'uppercase',
                  textDecoration: 'none',
                  padding: '14px 28px',
                  transition: 'background 300ms, border-color 300ms',
                }}
                onMouseEnter={e => { e.currentTarget.style.background = 'rgba(0,85,255,0.08)'; e.currentTarget.style.borderColor = '#0055FF'; }}
                onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.borderColor = 'rgba(0,85,255,0.5)'; }}
              >
                Request Custom Sourcing
                <ArrowRight size={13} strokeWidth={1.5} />
              </a>
            </div>
          )}
        </div>
      </section>

      {/* ── Vehicle Inspection Modal ───────────────────────────── */}
      {selectedVehicle && (
        <VehicleModal
          vehicle={selectedVehicle}
          onClose={() => setSelectedVehicle(null)}
        />
      )}

      {/* ── Component-scoped CSS ──────────────────────────────── */}
      <style>{`
        /* Card hover — image zoom + inspect link illuminate */
        .vehicle-card:hover .vehicle-card-img {
          transform: scale(1.04);
        }
        .vehicle-card:hover .card-inspect-link {
          color: #0055FF !important;
          gap: 12px !important;
        }
        .vehicle-card:focus-visible {
          outline: 1px solid rgba(0,85,255,0.6);
          outline-offset: 2px;
        }

        /* Card entrance animation */
        @keyframes cardReveal {
          from { opacity: 0; transform: translateY(28px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        /* Skeleton shimmer */
        @keyframes shimmer {
          0%   { background-position: 200% 0; }
          100% { background-position: -200% 0; }
        }

        /* Responsive grid */
        @media (max-width: 860px) {
          .inventory-grid {
            grid-template-columns: 1fr !important;
          }
        }

        /* Modal responsive */
        @media (max-width: 900px) {
          .modal-gallery-col {
            display: none !important;
          }
          .modal-spec-col {
            border-left: none !important;
          }
        }

        /* Range input thumb styling */
        input[type=range]::-webkit-slider-thumb {
          -webkit-appearance: none;
          width: 14px;
          height: 14px;
          border-radius: 50%;
          background: #F2F4F8;
          border: 2px solid #0055FF;
          cursor: pointer;
          box-shadow: 0 0 8px rgba(0,85,255,0.4);
        }
        input[type=range]::-moz-range-thumb {
          width: 14px;
          height: 14px;
          border-radius: 50%;
          background: #F2F4F8;
          border: 2px solid #0055FF;
          cursor: pointer;
        }
        input[type=range]:focus {
          outline: none;
        }

        /* Date input color fix */
        input[type=date] {
          color-scheme: dark;
        }

        /* Placeholder color */
        input::placeholder {
          color: rgba(142,149,165,0.5);
        }
      `}</style>
    </>
  );
}
