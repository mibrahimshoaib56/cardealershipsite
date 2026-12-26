import { useState } from 'react';
import { Plus, Download, RotateCcw, Pencil, Trash2, ChevronDown, Star, Eye, EyeOff } from 'lucide-react';
import { ALL_STATUSES, exportAsJSON, exportAsJS } from '../../store/inventoryStore';
import VehicleFormModal from './VehicleFormModal';

const STATUS_STYLE = {
  'In Showroom':              { dot: '#34D399', color: '#34D399', bg: 'rgba(16,185,129,0.10)'  },
  'Enroute / Port Clearance': { dot: '#FBBF24', color: '#FBBF24', bg: 'rgba(245,158,11,0.10)' },
  'Sourced to Order':         { dot: '#60A5FA', color: '#60A5FA', bg: 'rgba(0,85,255,0.12)'   },
  'Reserved':                 { dot: '#A78BFA', color: '#A78BFA', bg: 'rgba(167,139,250,0.10)'},
  'Sold':                     { dot: '#6B7280', color: '#6B7280', bg: 'rgba(107,114,128,0.10)'},
};

const inp = { background: '#060608', border: '1px solid rgba(255,255,255,0.08)', color: '#F2F4F8', fontFamily: 'JetBrains Mono, monospace', fontSize: '11px', fontWeight: 500, padding: '5px 8px', outline: 'none', width: '100%', boxSizing: 'border-box', transition: 'border-color 200ms' };

export default function AdminTab1({ vehicles, store, settings, onUpdateSettings }) {
  const [formTarget,   setFormTarget]   = useState(null);
  const [confirmDel,   setConfirmDel]   = useState(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const [openDD,       setOpenDD]       = useState(null);
  const [editingPrice, setEditingPrice] = useState(null); // vehicle id
  const [priceVal,     setPriceVal]     = useState('');

  const showSold = settings?.showSoldPublic ?? false;

  function handleSave(vehicle) {
    if (vehicle.id) {
      store.updateVehicle(vehicle);
    } else {
      store.addVehicle(vehicle);
    }
    setFormTarget(null);
  }

  function startPriceEdit(v) {
    setEditingPrice(v.id);
    setPriceVal(v.price);
    setOpenDD(null);
  }

  function commitPrice(id) {
    if (priceVal.trim()) store.updateVehicle({ ...vehicles.find(x => x.id === id), price: priceVal.trim() });
    setEditingPrice(null);
  }

  function togglePin(v) {
    store.updateVehicle({ ...v, pinned: !v.pinned });
  }

  /* sorted: pinned first */
  const sorted = [...vehicles].sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0));

  return (
    <>
      {/* ── Toolbar ──────────────────────────────────────────── */}
      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', alignItems: 'center', marginBottom: '28px' }}>
        <TopBtn icon={<Plus size={12} strokeWidth={1.5} />} primary onClick={() => setFormTarget('new')}>Add Vehicle</TopBtn>
        <TopBtn icon={<Download size={12} strokeWidth={1.5} />} onClick={() => exportAsJS(vehicles)}>Export JS</TopBtn>
        <TopBtn icon={<Download size={12} strokeWidth={1.5} />} onClick={() => exportAsJSON(vehicles)}>Export JSON</TopBtn>
        <TopBtn icon={<RotateCcw size={12} strokeWidth={1.5} />} danger onClick={() => setConfirmReset(true)}>Reset</TopBtn>

        {/* Show Sold toggle */}
        <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', letterSpacing: '0.14em', color: '#8E95A5', textTransform: 'uppercase' }}>
            Show "Sold" on Site
          </span>
          <button
            onClick={() => onUpdateSettings({ showSoldPublic: !showSold })}
            style={{
              width: '40px', height: '22px', borderRadius: '11px', border: 'none', cursor: 'pointer',
              background: showSold ? '#0055FF' : 'rgba(255,255,255,0.10)',
              position: 'relative', transition: 'background 300ms',
            }}
            aria-label="Toggle sold visibility"
          >
            <span style={{
              position: 'absolute', top: '3px', left: showSold ? '21px' : '3px',
              width: '16px', height: '16px', borderRadius: '50%', background: '#fff',
              transition: 'left 300ms cubic-bezier(0.16,1,0.3,1)',
              boxShadow: '0 1px 4px rgba(0,0,0,0.3)',
            }} />
          </button>
          {showSold
            ? <Eye size={12} strokeWidth={1.5} color="#34D399" />
            : <EyeOff size={12} strokeWidth={1.5} color="#8E95A5" />}
        </div>
      </div>

      {/* ── Stats ─────────────────────────────────────────────── */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '10px', marginBottom: '28px' }} className="admin-stats-grid">
        {Object.values(ALL_STATUSES).map(s => {
          const count = vehicles.filter(v => v.status === s).length;
          const cfg = STATUS_STYLE[s] || { dot: '#8E95A5', color: '#8E95A5' };
          return (
            <div key={s} style={{ background: '#0a0b0e', border: '1px solid rgba(255,255,255,0.07)', padding: '14px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                <span style={{ width: '5px', height: '5px', borderRadius: '50%', background: cfg.dot, flexShrink: 0 }} />
                <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '8px', letterSpacing: '0.10em', color: '#8E95A5', textTransform: 'uppercase', lineHeight: 1.2 }}>{s}</span>
              </span>
              <span style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 800, fontSize: '24px', color: cfg.color, lineHeight: 1 }}>{count}</span>
            </div>
          );
        })}
      </div>

      {/* ── Table header ──────────────────────────────────────── */}
      <div style={{ display: 'grid', gridTemplateColumns: '28px 48px 1fr 160px 160px 80px', gap: '10px', padding: '8px 12px', borderBottom: '1px solid rgba(255,255,255,0.08)' }} className="t1-row-grid">
        {['', '', 'Vehicle', 'Price', 'Status', 'Actions'].map(h => (
          <span key={h} style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '8px', fontWeight: 600, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#8E95A5' }}>{h}</span>
        ))}
      </div>

      {/* ── Rows ─────────────────────────────────────────────── */}
      {sorted.map((v, idx) => {
        const cfg  = STATUS_STYLE[v.status] || STATUS_STYLE['In Showroom'];
        const sold = v.status === 'Sold';
        return (
          <div
            key={v.id}
            style={{ display: 'grid', gridTemplateColumns: '28px 48px 1fr 160px 160px 80px', gap: '10px', padding: '12px 12px', borderBottom: '1px solid rgba(255,255,255,0.05)', alignItems: 'center', opacity: sold ? 0.45 : 1, background: v.pinned ? 'rgba(0,85,255,0.04)' : idx % 2 === 0 ? 'transparent' : 'rgba(255,255,255,0.01)', transition: 'background 150ms' }}
            className="t1-row-grid"
            onMouseEnter={e => !v.pinned && (e.currentTarget.style.background = 'rgba(0,85,255,0.03)')}
            onMouseLeave={e => !v.pinned && (e.currentTarget.style.background = idx % 2 === 0 ? 'transparent' : 'rgba(255,255,255,0.01)')}
          >
            {/* Pin */}
            <button onClick={() => togglePin(v)} title={v.pinned ? 'Unpin' : 'Pin to top'} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Star size={13} strokeWidth={1.5} color={v.pinned ? '#FBBF24' : 'rgba(142,149,165,0.4)'} fill={v.pinned ? '#FBBF24' : 'none'} />
            </button>

            {/* Thumbnail */}
            <div style={{ width: '44px', height: '30px', background: '#0a0b0e', border: '1px solid rgba(255,255,255,0.07)', overflow: 'hidden' }}>
              {v.images?.[0] && <img src={v.images[0]} alt="" loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />}
            </div>

            {/* Name */}
            <div style={{ minWidth: 0 }}>
              <p style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 600, fontSize: '11px', letterSpacing: '0.08em', color: '#F2F4F8', textTransform: 'uppercase', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {v.pinned && <span style={{ color: '#FBBF24', marginRight: '6px', fontSize: '9px' }}>FEATURED</span>}
                {v.year} {v.make} {v.model}
              </p>
              <p style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '8px', color: '#8E95A5', letterSpacing: '0.08em', marginTop: '2px' }}>{v.engine} · {v.power}</p>
            </div>

            {/* Inline price edit */}
            <div>
              {editingPrice === v.id ? (
                <input
                  autoFocus
                  style={inp}
                  value={priceVal}
                  onChange={e => setPriceVal(e.target.value)}
                  onBlur={() => commitPrice(v.id)}
                  onKeyDown={e => { if (e.key === 'Enter') commitPrice(v.id); if (e.key === 'Escape') setEditingPrice(null); }}
                  onFocus={e => e.target.style.borderColor = 'rgba(0,85,255,0.5)'}
                />
              ) : (
                <button onClick={() => startPriceEdit(v)} style={{ background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left', padding: 0 }}>
                  <p style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '11px', fontWeight: 500, color: '#F2F4F8', letterSpacing: '0.04em', borderBottom: '1px dashed rgba(255,255,255,0.15)', paddingBottom: '1px' }}>{v.price}</p>
                  <p style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '8px', color: 'rgba(142,149,165,0.4)', letterSpacing: '0.10em', marginTop: '2px' }}>click to edit</p>
                </button>
              )}
            </div>

            {/* Status dropdown */}
            <div style={{ position: 'relative' }}>
              <button
                onClick={() => setOpenDD(openDD === v.id ? null : v.id)}
                style={{ display: 'flex', alignItems: 'center', gap: '6px', background: cfg.bg, border: `1px solid ${cfg.dot}33`, color: cfg.color, cursor: 'pointer', fontFamily: 'JetBrains Mono, monospace', fontSize: '8px', fontWeight: 500, letterSpacing: '0.10em', textTransform: 'uppercase', padding: '5px 8px', width: '100%', justifyContent: 'space-between' }}
              >
                <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <span style={{ width: '4px', height: '4px', borderRadius: '50%', background: cfg.dot, flexShrink: 0 }} />
                  {v.status.split('/')[0].trim()}
                </span>
                <ChevronDown size={9} strokeWidth={1.5} style={{ transform: openDD === v.id ? 'rotate(180deg)' : 'none', transition: 'transform 200ms', flexShrink: 0 }} />
              </button>
              {openDD === v.id && (
                <div style={{ position: 'absolute', top: 'calc(100% + 2px)', left: 0, background: '#0E0F13', border: '1px solid rgba(255,255,255,0.12)', zIndex: 30, minWidth: '170px', boxShadow: '0 12px 40px rgba(0,0,0,0.6)' }}>
                  {Object.values(ALL_STATUSES).map(s => {
                    const sc = STATUS_STYLE[s] || {};
                    return (
                      <button key={s} onClick={() => { store.updateStatus(v.id, s); setOpenDD(null); }}
                        style={{ display: 'flex', alignItems: 'center', gap: '7px', width: '100%', padding: '9px 12px', background: v.status === s ? 'rgba(0,85,255,0.07)' : 'transparent', border: 'none', cursor: 'pointer', borderBottom: '1px solid rgba(255,255,255,0.05)', fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', fontWeight: 500, letterSpacing: '0.10em', color: sc.color || '#8E95A5', textTransform: 'uppercase', textAlign: 'left' }}
                        onMouseEnter={e => { if (v.status !== s) e.currentTarget.style.background = 'rgba(255,255,255,0.03)'; }}
                        onMouseLeave={e => { if (v.status !== s) e.currentTarget.style.background = 'transparent'; }}
                      >
                        <span style={{ width: '4px', height: '4px', borderRadius: '50%', background: sc.dot, flexShrink: 0 }} />{s}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Actions */}
            <div style={{ display: 'flex', gap: '5px' }}>
              <IBtn label="Edit"   onClick={() => setFormTarget(v)}><Pencil size={11} strokeWidth={1.5} /></IBtn>
              <IBtn label="Delete" danger onClick={() => setConfirmDel(v.id)}><Trash2 size={11} strokeWidth={1.5} /></IBtn>
            </div>
          </div>
        );
      })}

      {/* ── Modals ───────────────────────────────────────────── */}
      {confirmDel && <Confirm title="Delete Vehicle" body="Permanently remove this vehicle?" confirmLabel="Delete" danger onConfirm={() => { store.deleteVehicle(confirmDel); setConfirmDel(null); }} onCancel={() => setConfirmDel(null)} />}
      {confirmReset && <Confirm title="Reset to Defaults" body="Restore 6 original vehicles? All changes will be lost." confirmLabel="Reset" danger onConfirm={() => { store.resetToDefaults(); setConfirmReset(false); }} onCancel={() => setConfirmReset(false)} />}
      {formTarget && <VehicleFormModal initial={formTarget === 'new' ? null : formTarget} onSave={handleSave} onClose={() => setFormTarget(null)} />}

      <style>{`
        @media (max-width: 860px) {
          .admin-stats-grid { grid-template-columns: repeat(3,1fr) !important; }
          .t1-row-grid { grid-template-columns: 28px 40px 1fr 120px !important; }
          .t1-row-grid > *:nth-child(5), .t1-row-grid > *:nth-child(6) { display: none; }
        }
        @media (max-width: 540px) {
          .admin-stats-grid { grid-template-columns: repeat(2,1fr) !important; }
          .t1-row-grid { grid-template-columns: 28px 36px 1fr !important; }
          .t1-row-grid > *:nth-child(4), .t1-row-grid > *:nth-child(5), .t1-row-grid > *:nth-child(6) { display: none; }
        }
      `}</style>
    </>
  );
}

function TopBtn({ children, icon, primary, danger, onClick }) {
  const bg = primary ? '#0055FF' : 'transparent';
  const border = primary ? '#0055FF' : danger ? 'rgba(239,68,68,0.3)' : 'rgba(255,255,255,0.12)';
  const color  = primary ? '#fff' : danger ? 'rgba(248,113,113,0.8)' : '#8E95A5';
  return (
    <button onClick={onClick} style={{ display: 'flex', alignItems: 'center', gap: '6px', background: bg, border: `1px solid ${border}`, color, fontFamily: 'Montserrat, sans-serif', fontSize: '9px', fontWeight: 600, letterSpacing: '0.14em', textTransform: 'uppercase', padding: '7px 12px', cursor: 'pointer', flexShrink: 0, whiteSpace: 'nowrap', transition: 'opacity 200ms' }}
      onMouseEnter={e => e.currentTarget.style.opacity = '0.8'}
      onMouseLeave={e => e.currentTarget.style.opacity = '1'}
    >{icon}{children}</button>
  );
}

function IBtn({ label, children, danger, onClick }) {
  const border = danger ? 'rgba(239,68,68,0.3)' : 'rgba(255,255,255,0.10)';
  const color  = danger ? 'rgba(248,113,113,0.7)' : '#8E95A5';
  return (
    <button onClick={onClick} aria-label={label} title={label} style={{ background: 'transparent', border: `1px solid ${border}`, color, cursor: 'pointer', width: '26px', height: '26px', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'border-color 150ms, color 150ms' }}
      onMouseEnter={e => { e.currentTarget.style.borderColor = danger ? 'rgba(239,68,68,0.6)' : 'rgba(255,255,255,0.3)'; e.currentTarget.style.color = danger ? '#F87171' : '#F2F4F8'; }}
      onMouseLeave={e => { e.currentTarget.style.borderColor = border; e.currentTarget.style.color = color; }}
    >{children}</button>
  );
}

function Confirm({ title, body, confirmLabel, danger, onConfirm, onCancel }) {
  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 900, background: 'rgba(6,6,8,0.88)', backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ background: '#0E0F13', border: '1px solid rgba(255,255,255,0.10)', padding: '32px', width: 'min(380px, 92vw)' }}>
        <p style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700, fontSize: '12px', letterSpacing: '0.14em', textTransform: 'uppercase', color: '#F2F4F8', marginBottom: '10px' }}>{title}</p>
        <p style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontSize: '13px', fontWeight: 300, color: '#8E95A5', lineHeight: 1.6, marginBottom: '24px' }}>{body}</p>
        <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
          <button onClick={onCancel} style={{ background: 'transparent', border: '1px solid rgba(255,255,255,0.12)', color: '#8E95A5', fontFamily: 'Montserrat, sans-serif', fontSize: '10px', fontWeight: 600, letterSpacing: '0.14em', textTransform: 'uppercase', padding: '9px 18px', cursor: 'pointer' }}>Cancel</button>
          <button onClick={onConfirm} style={{ background: danger ? 'rgba(239,68,68,0.15)' : '#0055FF', border: `1px solid ${danger ? 'rgba(239,68,68,0.5)' : '#0055FF'}`, color: danger ? '#F87171' : '#fff', fontFamily: 'Montserrat, sans-serif', fontSize: '10px', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', padding: '9px 18px', cursor: 'pointer' }}>{confirmLabel}</button>
        </div>
      </div>
    </div>
  );
}
