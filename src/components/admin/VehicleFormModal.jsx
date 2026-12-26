import { useState, useRef } from 'react';
import { X, Plus, Trash2, Upload, Image, ChevronLeft, ChevronRight } from 'lucide-react';
import { ALL_STATUSES } from '../../store/inventoryStore';
import { BODY_TYPE } from '../../data/inventoryData';

const BLANK = {
  year: new Date().getFullYear(),
  make: '', model: '', fullName: '',
  price: '', priceNote: 'Ex-Showroom, Lawrence Road Lahore',
  status: ALL_STATUSES.IN_SHOWROOM,
  bodyType: BODY_TYPE.SUV,
  origin: 'UK Spec', originTag: 'UK SPEC',
  mileage: '', engine: '', power: '', zeroToHundred: '',
  exterior: '', interior: '',
  transmission: '', drivetrain: '',
  images: [''],
};

const REQUIRED = ['make','model','price','mileage','engine','power'];

/* ── Style helpers ─────────────────────────────────────────────── */
const inp = (err) => ({
  display: 'block', width: '100%', boxSizing: 'border-box',
  background: '#060608',
  border: `1px solid ${err ? 'rgba(239,68,68,0.5)' : 'rgba(255,255,255,0.08)'}`,
  color: '#F2F4F8',
  fontFamily: 'Plus Jakarta Sans, sans-serif',
  fontSize: '12px', fontWeight: 300,
  padding: '10px 12px', outline: 'none',
  transition: 'border-color 250ms',
  borderRadius: 0,
});

function Label({ children }) {
  return <p style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '9px', fontWeight: 600, letterSpacing: '0.16em', textTransform: 'uppercase', color: '#8E95A5', marginBottom: '5px' }}>{children}</p>;
}

function FieldErr({ msg }) {
  return msg ? <p style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontSize: '11px', color: '#F87171', marginTop: '3px' }}>{msg}</p> : null;
}

export default function VehicleFormModal({ initial, onSave, onClose }) {
  const isEdit = !!initial?.id;
  const [form,   setForm]   = useState(isEdit ? { ...initial } : { ...BLANK });
  const [errors, setErrors] = useState({});
  const fileRef = useRef(null);

  const set = key => e => setForm(f => {
    const updated = { ...f, [key]: e.target.value };
    if (key === 'make' || key === 'model' || key === 'year') {
      updated.fullName = `${updated.year} ${updated.make} ${updated.model}`.trim();
    }
    if (key === 'origin') {
      updated.originTag = e.target.value.toUpperCase();
    }
    return updated;
  });

  /* ── Image URL management ──────────────────────────────────── */
  const setImage = (i, val) => setForm(f => {
    const imgs = [...f.images];
    imgs[i] = val;
    return { ...f, images: imgs };
  });
  const addImageSlot = () => setForm(f => ({ ...f, images: [...f.images, ''] }));
  const removeImage = i => setForm(f => ({ ...f, images: f.images.filter((_, idx) => idx !== i) }));
  const moveImage = (i, dir) => setForm(f => {
    const imgs = [...f.images];
    const j = dir === 'left' ? i - 1 : i + 1;
    if (j < 0 || j >= imgs.length) return f;
    [imgs[i], imgs[j]] = [imgs[j], imgs[i]];
    return { ...f, images: imgs };
  });

  /* ── File upload → data URL ────────────────────────────────── */
  function handleFileUpload(e) {
    const files = Array.from(e.target.files || []);
    files.forEach(file => {
      const reader = new FileReader();
      reader.onload = ev => {
        setForm(f => ({
          ...f,
          images: [...f.images.filter(x => x !== ''), ev.target.result],
        }));
      };
      reader.readAsDataURL(file);
    });
    e.target.value = '';
  }

  /* ── Validation ────────────────────────────────────────────── */
  function validate() {
    const e = {};
    REQUIRED.forEach(k => { if (!String(form[k]).trim()) e[k] = 'Required'; });
    return e;
  }

  function handleSubmit(ev) {
    ev.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    const vehicle = {
      ...form,
      year: Number(form.year),
      images: form.images.filter(x => x.trim()),
    };
    if (!vehicle.images.length) vehicle.images = ['https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1600&q=90&auto=format&fit=crop'];
    onSave(vehicle);
  }

  return (
    <div
      style={{
        position: 'fixed', inset: 0, zIndex: 850,
        display: 'flex', alignItems: 'flex-start', justifyContent: 'center',
        background: 'rgba(6,6,8,0.88)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        overflowY: 'auto',
        padding: '48px 16px',
      }}
      onClick={e => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div
        style={{
          background: '#0E0F13',
          border: '1px solid rgba(255,255,255,0.10)',
          width: 'min(900px, 100%)',
          position: 'relative',
        }}
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '24px 28px', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
          <div>
            <p style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '10px', color: '#0055FF', letterSpacing: '0.18em', textTransform: 'uppercase', marginBottom: '3px' }}>
              {isEdit ? 'Edit Vehicle' : 'New Vehicle'}
            </p>
            <h3 style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700, fontSize: '14px', letterSpacing: '0.14em', textTransform: 'uppercase', color: '#F2F4F8' }}>
              {isEdit ? form.fullName || 'Edit Vehicle' : 'Add to Collection'}
            </h3>
          </div>
          <button
            onClick={onClose}
            style={{ background: 'transparent', border: '1px solid rgba(255,255,255,0.10)', color: '#8E95A5', cursor: 'pointer', width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.3)'; e.currentTarget.style.color = '#F2F4F8'; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.10)'; e.currentTarget.style.color = '#8E95A5'; }}
          >
            <X size={13} strokeWidth={1.5} />
          </button>
        </div>

        {/* Form body */}
        <form onSubmit={handleSubmit} noValidate style={{ padding: '28px' }}>
          {/* ── Grid 1: Identity ──── */}
          <SectionHead>Vehicle Identity</SectionHead>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '14px', marginBottom: '24px' }} className="form-grid-3">
            <div>
              <Label>Year</Label>
              <input style={inp(errors.year)} type="number" min="1990" max="2030" value={form.year} onChange={set('year')} />
              <FieldErr msg={errors.year} />
            </div>
            <div>
              <Label>Make *</Label>
              <input style={inp(errors.make)} placeholder="Mercedes-AMG" value={form.make} onChange={set('make')}
                onFocus={e => e.target.style.borderColor='rgba(0,85,255,0.5)'} onBlur={e => e.target.style.borderColor=errors.make?'rgba(239,68,68,0.5)':'rgba(255,255,255,0.08)'} />
              <FieldErr msg={errors.make} />
            </div>
            <div>
              <Label>Model *</Label>
              <input style={inp(errors.model)} placeholder="G63 Magno" value={form.model} onChange={set('model')}
                onFocus={e => e.target.style.borderColor='rgba(0,85,255,0.5)'} onBlur={e => e.target.style.borderColor=errors.model?'rgba(239,68,68,0.5)':'rgba(255,255,255,0.08)'} />
              <FieldErr msg={errors.model} />
            </div>
          </div>

          {/* ── Grid 2: Status & Classification ──── */}
          <SectionHead>Status &amp; Classification</SectionHead>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '14px', marginBottom: '24px' }} className="form-grid-3">
            <div>
              <Label>Status</Label>
              <select style={{ ...inp(false), cursor: 'pointer' }} value={form.status} onChange={set('status')}>
                {Object.values(ALL_STATUSES).map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <Label>Body Type</Label>
              <select style={{ ...inp(false), cursor: 'pointer' }} value={form.bodyType} onChange={set('bodyType')}>
                {Object.values(BODY_TYPE).map(b => <option key={b} value={b}>{b}</option>)}
              </select>
            </div>
            <div>
              <Label>Import Origin</Label>
              <input style={inp(false)} placeholder="UK Spec" value={form.origin} onChange={set('origin')} />
            </div>
          </div>

          {/* ── Grid 3: Pricing ──── */}
          <SectionHead>Pricing</SectionHead>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '14px', marginBottom: '24px' }} className="form-grid-2">
            <div>
              <Label>Price *</Label>
              <input style={inp(errors.price)} placeholder="PKR 16.50 Cr" value={form.price} onChange={set('price')}
                onFocus={e => e.target.style.borderColor='rgba(0,85,255,0.5)'} onBlur={e => e.target.style.borderColor=errors.price?'rgba(239,68,68,0.5)':'rgba(255,255,255,0.08)'} />
              <FieldErr msg={errors.price} />
            </div>
            <div>
              <Label>Price Note</Label>
              <input style={inp(false)} placeholder="Ex-Showroom, Lawrence Road Lahore" value={form.priceNote} onChange={set('priceNote')} />
            </div>
          </div>

          {/* ── Grid 4: Performance ──── */}
          <SectionHead>Performance Telemetry</SectionHead>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '14px', marginBottom: '24px' }} className="form-grid-4">
            <div>
              <Label>Engine *</Label>
              <input style={inp(errors.engine)} placeholder="4.0L V8 Biturbo" value={form.engine} onChange={set('engine')}
                onFocus={e => e.target.style.borderColor='rgba(0,85,255,0.5)'} onBlur={e => e.target.style.borderColor=errors.engine?'rgba(239,68,68,0.5)':'rgba(255,255,255,0.08)'} />
              <FieldErr msg={errors.engine} />
            </div>
            <div>
              <Label>Horsepower *</Label>
              <input style={inp(errors.power)} placeholder="577 HP" value={form.power} onChange={set('power')}
                onFocus={e => e.target.style.borderColor='rgba(0,85,255,0.5)'} onBlur={e => e.target.style.borderColor=errors.power?'rgba(239,68,68,0.5)':'rgba(255,255,255,0.08)'} />
              <FieldErr msg={errors.power} />
            </div>
            <div>
              <Label>0–100 km/h</Label>
              <input style={inp(false)} placeholder="4.5s" value={form.zeroToHundred} onChange={set('zeroToHundred')} />
            </div>
            <div>
              <Label>Mileage *</Label>
              <input style={inp(errors.mileage)} placeholder="1,200 km" value={form.mileage} onChange={set('mileage')}
                onFocus={e => e.target.style.borderColor='rgba(0,85,255,0.5)'} onBlur={e => e.target.style.borderColor=errors.mileage?'rgba(239,68,68,0.5)':'rgba(255,255,255,0.08)'} />
              <FieldErr msg={errors.mileage} />
            </div>
          </div>

          {/* ── Grid 5: Finish & Drivetrain ──── */}
          <SectionHead>Finish &amp; Drivetrain</SectionHead>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '14px', marginBottom: '24px' }} className="form-grid-2">
            <div>
              <Label>Exterior Finish</Label>
              <input style={inp(false)} placeholder="Obsidian Black Magno" value={form.exterior} onChange={set('exterior')} />
            </div>
            <div>
              <Label>Interior Trim</Label>
              <input style={inp(false)} placeholder="Bengal Red Nappa Leather" value={form.interior} onChange={set('interior')} />
            </div>
            <div>
              <Label>Transmission</Label>
              <input style={inp(false)} placeholder="9-Speed AMG Speedshift TCT" value={form.transmission} onChange={set('transmission')} />
            </div>
            <div>
              <Label>Drivetrain</Label>
              <input style={inp(false)} placeholder="AMG 4MATIC+ Permanent AWD" value={form.drivetrain} onChange={set('drivetrain')} />
            </div>
          </div>

          {/* ── Photo Manager ──── */}
          <SectionHead>Photo Manager</SectionHead>
          <div style={{ marginBottom: '28px' }}>
            <p style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontSize: '11px', fontWeight: 300, color: '#8E95A5', lineHeight: 1.6, marginBottom: '12px' }}>
              Add Unsplash/CDN image URLs or upload files from your device. For best quality, host high-res images in <code style={{ background: 'rgba(255,255,255,0.05)', padding: '1px 5px', fontFamily: 'JetBrains Mono, monospace', fontSize: '10px' }}>/public/cars/</code> and reference as <code style={{ background: 'rgba(255,255,255,0.05)', padding: '1px 5px', fontFamily: 'JetBrains Mono, monospace', fontSize: '10px' }}>/cars/filename.jpg</code>.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '10px' }}>
              {form.images.map((url, i) => (
                <div key={i} style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                  {/* Cover badge on first image */}
                  <div style={{ width: '48px', flexShrink: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '3px' }}>
                    <div style={{ width: '48px', height: '32px', background: '#060608', border: `1px solid ${i === 0 ? 'rgba(0,85,255,0.5)' : 'rgba(255,255,255,0.08)'}`, overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      {url ? (
                        <img src={url} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} onError={e => { e.target.style.display = 'none'; }} />
                      ) : (
                        <Image size={14} strokeWidth={1.5} color="rgba(142,149,165,0.4)" />
                      )}
                    </div>
                    {i === 0 && (
                      <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '7px', letterSpacing: '0.10em', color: '#0055FF', textTransform: 'uppercase' }}>COVER</span>
                    )}
                  </div>

                  <input
                    style={{ ...inp(false), flex: 1, marginBottom: 0 }}
                    placeholder={`Image ${i + 1} URL — https://...`}
                    value={url}
                    onChange={e => setImage(i, e.target.value)}
                    onFocus={e => e.target.style.borderColor = 'rgba(0,85,255,0.5)'}
                    onBlur={e  => e.target.style.borderColor = 'rgba(255,255,255,0.08)'}
                  />

                  {/* Reorder arrows */}
                  <button type="button" onClick={() => moveImage(i, 'left')} disabled={i === 0}
                    style={{ background: 'transparent', border: '1px solid rgba(255,255,255,0.08)', color: i === 0 ? 'rgba(255,255,255,0.15)' : '#8E95A5', cursor: i === 0 ? 'not-allowed' : 'pointer', width: '28px', height: '28px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, transition: 'border-color 150ms, color 150ms' }}
                    onMouseEnter={e => { if (i > 0) { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.3)'; e.currentTarget.style.color = '#F2F4F8'; }}}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'; e.currentTarget.style.color = i === 0 ? 'rgba(255,255,255,0.15)' : '#8E95A5'; }}
                    aria-label="Move left"
                  ><ChevronLeft size={12} strokeWidth={1.5} /></button>

                  <button type="button" onClick={() => moveImage(i, 'right')} disabled={i === form.images.length - 1}
                    style={{ background: 'transparent', border: '1px solid rgba(255,255,255,0.08)', color: i === form.images.length - 1 ? 'rgba(255,255,255,0.15)' : '#8E95A5', cursor: i === form.images.length - 1 ? 'not-allowed' : 'pointer', width: '28px', height: '28px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}
                    onMouseEnter={e => { if (i < form.images.length - 1) { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.3)'; e.currentTarget.style.color = '#F2F4F8'; }}}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'; e.currentTarget.style.color = i === form.images.length - 1 ? 'rgba(255,255,255,0.15)' : '#8E95A5'; }}
                    aria-label="Move right"
                  ><ChevronRight size={12} strokeWidth={1.5} /></button>

                  {form.images.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeImage(i)}
                      style={{ background: 'transparent', border: '1px solid rgba(239,68,68,0.3)', color: 'rgba(248,113,113,0.7)', cursor: 'pointer', width: '28px', height: '28px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}
                      onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(239,68,68,0.6)'; e.currentTarget.style.color = '#F87171'; }}
                      onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(239,68,68,0.3)'; e.currentTarget.style.color = 'rgba(248,113,113,0.7)'; }}
                    >
                      <Trash2 size={12} strokeWidth={1.5} />
                    </button>
                  )}
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              <button
                type="button"
                onClick={addImageSlot}
                style={{ display: 'flex', alignItems: 'center', gap: '7px', background: 'transparent', border: '1px solid rgba(255,255,255,0.10)', color: '#8E95A5', cursor: 'pointer', fontFamily: 'Montserrat, sans-serif', fontSize: '9px', fontWeight: 600, letterSpacing: '0.16em', textTransform: 'uppercase', padding: '8px 14px', transition: 'border-color 250ms, color 250ms' }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.3)'; e.currentTarget.style.color = '#F2F4F8'; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.10)'; e.currentTarget.style.color = '#8E95A5'; }}
              >
                <Plus size={11} strokeWidth={1.5} /> Add URL Slot
              </button>

              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                style={{ display: 'flex', alignItems: 'center', gap: '7px', background: 'transparent', border: '1px solid rgba(0,85,255,0.3)', color: '#60A5FA', cursor: 'pointer', fontFamily: 'Montserrat, sans-serif', fontSize: '9px', fontWeight: 600, letterSpacing: '0.16em', textTransform: 'uppercase', padding: '8px 14px', transition: 'border-color 250ms, color 250ms' }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = '#0055FF'; e.currentTarget.style.color = '#93C5FD'; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(0,85,255,0.3)'; e.currentTarget.style.color = '#60A5FA'; }}
              >
                <Upload size={11} strokeWidth={1.5} /> Upload from Device
              </button>

              <input
                ref={fileRef}
                type="file"
                accept="image/*"
                multiple
                style={{ display: 'none' }}
                onChange={handleFileUpload}
              />
            </div>
          </div>

          {/* ── Actions ──── */}
          <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end', borderTop: '1px solid rgba(255,255,255,0.07)', paddingTop: '20px' }}>
            <button
              type="button"
              onClick={onClose}
              style={{ background: 'transparent', border: '1px solid rgba(255,255,255,0.12)', color: '#8E95A5', fontFamily: 'Montserrat, sans-serif', fontSize: '10px', fontWeight: 600, letterSpacing: '0.16em', textTransform: 'uppercase', padding: '12px 24px', cursor: 'pointer', transition: 'border-color 250ms, color 250ms' }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.3)'; e.currentTarget.style.color = '#F2F4F8'; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.12)'; e.currentTarget.style.color = '#8E95A5'; }}
            >
              Cancel
            </button>
            <button
              type="submit"
              style={{ background: '#0055FF', border: '1px solid #0055FF', color: '#fff', fontFamily: 'Montserrat, sans-serif', fontSize: '10px', fontWeight: 700, letterSpacing: '0.18em', textTransform: 'uppercase', padding: '12px 28px', cursor: 'pointer', transition: 'background 300ms, box-shadow 300ms' }}
              onMouseEnter={e => { e.currentTarget.style.background = '#0044dd'; e.currentTarget.style.boxShadow = '0 0 24px rgba(0,85,255,0.3)'; }}
              onMouseLeave={e => { e.currentTarget.style.background = '#0055FF'; e.currentTarget.style.boxShadow = 'none'; }}
            >
              {isEdit ? 'Save Changes' : 'Add Vehicle'}
            </button>
          </div>
        </form>

        <style>{`
          select option { background: #0E0F13; color: #F2F4F8; }
          @media (max-width: 640px) {
            .form-grid-3 { grid-template-columns: 1fr 1fr !important; }
            .form-grid-4 { grid-template-columns: 1fr 1fr !important; }
          }
          @media (max-width: 480px) {
            .form-grid-3, .form-grid-4, .form-grid-2 { grid-template-columns: 1fr !important; }
          }
        `}</style>
      </div>
    </div>
  );
}

function SectionHead({ children }) {
  return (
    <p style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '9px', fontWeight: 600, letterSpacing: '0.20em', textTransform: 'uppercase', color: '#0055FF', marginBottom: '10px', paddingBottom: '8px', borderBottom: '1px solid rgba(0,85,255,0.15)' }}>
      {children}
    </p>
  );
}
