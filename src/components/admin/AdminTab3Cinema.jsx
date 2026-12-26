import { useState } from 'react';
import { Plus, Trash2, ChevronUp, ChevronDown } from 'lucide-react';
import { extractYouTubeId } from '../../store/siteSettingsStore';

const CATEGORIES = ['Walkaround', 'Customer Delivery', 'Exhaust Note', 'Review', 'Feature Film'];

const inp = {
  display: 'block', width: '100%', boxSizing: 'border-box',
  background: '#060608', border: '1px solid rgba(255,255,255,0.08)',
  color: '#F2F4F8', fontFamily: 'Plus Jakarta Sans, sans-serif',
  fontSize: '12px', fontWeight: 300, padding: '10px 12px', outline: 'none',
  borderRadius: 0, transition: 'border-color 250ms',
};

function Label({ children }) {
  return <p style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '9px', fontWeight: 600, letterSpacing: '0.16em', textTransform: 'uppercase', color: '#8E95A5', marginBottom: '5px' }}>{children}</p>;
}

export default function AdminTab3({ videos, onAdd, onDelete, onMove }) {
  const [form,    setForm]    = useState({ url: '', title: '', category: 'Walkaround' });
  const [error,   setError]   = useState('');
  const [preview, setPreview] = useState(null);

  function handleUrlChange(e) {
    const url = e.target.value;
    setForm(f => ({ ...f, url }));
    const id = extractYouTubeId(url);
    setPreview(id || null);
    setError('');
  }

  function handleAdd(e) {
    e.preventDefault();
    const id = extractYouTubeId(form.url);
    if (!id)              { setError('Could not extract a YouTube ID from that URL.'); return; }
    if (!form.title.trim()) { setError('Please enter a video title.'); return; }
    onAdd({ youtubeId: id, title: form.title.trim(), category: form.category.toUpperCase() });
    setForm({ url: '', title: '', category: 'Walkaround' });
    setPreview(null);
    setError('');
  }

  return (
    <div>
      {/* ── Add Form ─────────────────────────────────────────── */}
      <div style={{ background: '#0a0b0e', border: '1px solid rgba(255,255,255,0.08)', padding: '24px', marginBottom: '32px' }}>
        <p style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '9px', fontWeight: 700, letterSpacing: '0.20em', textTransform: 'uppercase', color: '#0055FF', marginBottom: '16px', paddingBottom: '8px', borderBottom: '1px solid rgba(0,85,255,0.15)' }}>
          Add New Video
        </p>

        <form onSubmit={handleAdd} noValidate>
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 2fr 1fr', gap: '12px', marginBottom: '12px' }} className="form-grid-3">
            <div>
              <Label>YouTube URL</Label>
              <input style={inp} placeholder="https://youtube.com/watch?v=... or youtu.be/..." value={form.url} onChange={handleUrlChange}
                onFocus={e => e.target.style.borderColor='rgba(0,85,255,0.5)'} onBlur={e => e.target.style.borderColor='rgba(255,255,255,0.08)'} />
            </div>
            <div>
              <Label>Video Title</Label>
              <input style={inp} placeholder="Range Rover SV — Full Walkaround" value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))}
                onFocus={e => e.target.style.borderColor='rgba(0,85,255,0.5)'} onBlur={e => e.target.style.borderColor='rgba(255,255,255,0.08)'} />
            </div>
            <div>
              <Label>Category</Label>
              <select style={{ ...inp, cursor: 'pointer' }} value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value }))}>
                {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
          </div>

          {/* Preview */}
          {preview && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px', padding: '10px', background: 'rgba(0,85,255,0.05)', border: '1px solid rgba(0,85,255,0.15)' }}>
              <img src={`https://img.youtube.com/vi/${preview}/hqdefault.jpg`} alt="Thumbnail preview" style={{ width: '80px', height: '45px', objectFit: 'cover', flexShrink: 0 }} />
              <div>
                <p style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '10px', letterSpacing: '0.12em', color: '#60A5FA', marginBottom: '2px' }}>Video ID: {preview}</p>
                <p style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontSize: '11px', fontWeight: 300, color: '#8E95A5' }}>Thumbnail preview loaded ✓</p>
              </div>
            </div>
          )}

          {error && <p style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontSize: '11px', color: '#F87171', marginBottom: '10px' }}>{error}</p>}

          <button type="submit"
            style={{ display: 'flex', alignItems: 'center', gap: '8px', background: '#0055FF', border: '1px solid #0055FF', color: '#fff', fontFamily: 'Montserrat, sans-serif', fontSize: '10px', fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase', padding: '10px 22px', cursor: 'pointer', transition: 'background 300ms, box-shadow 300ms' }}
            onMouseEnter={e => { e.currentTarget.style.background = '#0044dd'; e.currentTarget.style.boxShadow = '0 0 20px rgba(0,85,255,0.3)'; }}
            onMouseLeave={e => { e.currentTarget.style.background = '#0055FF'; e.currentTarget.style.boxShadow = 'none'; }}>
            <Plus size={12} strokeWidth={1.5} /> Add Video
          </button>
        </form>
      </div>

      {/* ── Video List ───────────────────────────────────────── */}
      <p style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '9px', fontWeight: 700, letterSpacing: '0.20em', textTransform: 'uppercase', color: '#0055FF', marginBottom: '14px', paddingBottom: '8px', borderBottom: '1px solid rgba(0,85,255,0.15)' }}>
        Active Videos ({videos.length})
      </p>

      {videos.length === 0 && (
        <p style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '10px', letterSpacing: '0.14em', color: '#8E95A5', textTransform: 'uppercase', padding: '24px 0' }}>No videos added yet.</p>
      )}

      {videos.map((v, i) => (
        <div key={v.id} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', borderBottom: '1px solid rgba(255,255,255,0.05)', background: i % 2 === 0 ? 'transparent' : 'rgba(255,255,255,0.01)' }}>
          {/* Thumbnail */}
          <img src={`https://img.youtube.com/vi/${v.youtubeId}/hqdefault.jpg`} alt="" loading="lazy"
            style={{ width: '72px', height: '40px', objectFit: 'cover', flexShrink: 0, border: '1px solid rgba(255,255,255,0.07)' }} />

          {/* Info */}
          <div style={{ flex: 1, minWidth: 0 }}>
            <p style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 600, fontSize: '11px', letterSpacing: '0.08em', textTransform: 'uppercase', color: '#F2F4F8', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{v.title}</p>
            <p style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '8px', letterSpacing: '0.12em', color: '#0055FF', textTransform: 'uppercase', marginTop: '2px' }}>{v.category}</p>
          </div>

          {/* Controls */}
          <div style={{ display: 'flex', gap: '4px', flexShrink: 0 }}>
            <IBtn label="Move Up"   onClick={() => onMove(v.id, 'up')}   disabled={i === 0}><ChevronUp   size={11} strokeWidth={1.5} /></IBtn>
            <IBtn label="Move Down" onClick={() => onMove(v.id, 'down')} disabled={i === videos.length - 1}><ChevronDown size={11} strokeWidth={1.5} /></IBtn>
            <IBtn label="Delete" danger onClick={() => onDelete(v.id)}><Trash2 size={11} strokeWidth={1.5} /></IBtn>
          </div>
        </div>
      ))}

      <style>{`
        select option { background: #0E0F13; color: #F2F4F8; }
        @media (max-width: 540px) { .form-grid-3 { grid-template-columns: 1fr !important; } }
      `}</style>
    </div>
  );
}

function IBtn({ label, children, danger, onClick, disabled }) {
  const border = danger ? 'rgba(239,68,68,0.3)' : 'rgba(255,255,255,0.10)';
  const color  = danger ? 'rgba(248,113,113,0.7)' : '#8E95A5';
  return (
    <button onClick={onClick} disabled={disabled} aria-label={label} title={label}
      style={{ background: 'transparent', border: `1px solid ${disabled ? 'rgba(255,255,255,0.04)' : border}`, color: disabled ? 'rgba(255,255,255,0.15)' : color, cursor: disabled ? 'not-allowed' : 'pointer', width: '26px', height: '26px', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'border-color 150ms, color 150ms' }}
      onMouseEnter={e => { if (!disabled) { e.currentTarget.style.borderColor = danger ? 'rgba(239,68,68,0.6)' : 'rgba(255,255,255,0.3)'; e.currentTarget.style.color = danger ? '#F87171' : '#F2F4F8'; }}}
      onMouseLeave={e => { if (!disabled) { e.currentTarget.style.borderColor = border; e.currentTarget.style.color = color; }}}
    >{children}</button>
  );
}
