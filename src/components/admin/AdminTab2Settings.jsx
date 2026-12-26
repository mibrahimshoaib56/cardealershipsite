import { useState, useRef } from 'react';
import { RotateCcw, Upload, Save } from 'lucide-react';
import { DEFAULT_SETTINGS, DEFAULT_HERO_IMAGE } from '../../store/siteSettingsStore';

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
function SectionHead({ children }) {
  return <p style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '9px', fontWeight: 700, letterSpacing: '0.20em', textTransform: 'uppercase', color: '#0055FF', marginBottom: '14px', paddingBottom: '8px', borderBottom: '1px solid rgba(0,85,255,0.15)' }}>{children}</p>;
}

export default function AdminTab2({ settings, onUpdateSettings, onReset }) {
  const [saved,    setSaved]    = useState(false);
  const [local,    setLocal]    = useState({ ...settings });
  const imgFileRef = useRef(null);
  const videoFileRef = useRef(null);

  const setL = key => e => setLocal(s => ({ ...s, [key]: e.target.value }));

  function handleImgFile(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => setLocal(s => ({ ...s, heroImage: ev.target.result }));
    reader.readAsDataURL(file);
    e.target.value = '';
  }

  function handleVideoFile(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => setLocal(s => ({ ...s, heroVideoUrl: ev.target.result }));
    reader.readAsDataURL(file);
    e.target.value = '';
  }

  function handleSave() {
    onUpdateSettings(local);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>

      {/* ── Identity ──────────────────────────────────────────── */}
      <div>
        <SectionHead>Dealership Identity</SectionHead>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 2fr', gap: '12px' }} className="form-grid-3">
          <div>
            <Label>Primary Brand Name</Label>
            <input style={inp} value={local.brandPrimary} onChange={setL('brandPrimary')}
              onFocus={e => e.target.style.borderColor='rgba(0,85,255,0.5)'} onBlur={e => e.target.style.borderColor='rgba(255,255,255,0.08)'} />
          </div>
          <div>
            <Label>Secondary Word</Label>
            <input style={inp} value={local.brandSecondary} onChange={setL('brandSecondary')}
              onFocus={e => e.target.style.borderColor='rgba(0,85,255,0.5)'} onBlur={e => e.target.style.borderColor='rgba(255,255,255,0.08)'} />
          </div>
          <div>
            <Label>Location / Est. Tag</Label>
            <input style={inp} value={local.locationTag} onChange={setL('locationTag')}
              onFocus={e => e.target.style.borderColor='rgba(0,85,255,0.5)'} onBlur={e => e.target.style.borderColor='rgba(255,255,255,0.08)'} />
          </div>
        </div>
      </div>

      {/* ── Hero Media ────────────────────────────────────────── */}
      <div>
        <SectionHead>Hero Media &amp; Copy</SectionHead>

        {/* Mode toggle */}
        <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
          {['image', 'video'].map(mode => (
            <button key={mode} type="button" onClick={() => setLocal(s => ({ ...s, heroMode: mode }))}
              style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '10px', fontWeight: 500, letterSpacing: '0.14em', textTransform: 'uppercase', padding: '8px 16px', border: `1px solid ${local.heroMode === mode ? '#0055FF' : 'rgba(255,255,255,0.10)'}`, background: local.heroMode === mode ? 'rgba(0,85,255,0.12)' : 'transparent', color: local.heroMode === mode ? '#60A5FA' : '#8E95A5', cursor: 'pointer', transition: 'all 200ms' }}>
              {mode === 'image' ? 'Static Image Only' : 'Video + Image Fallback'}
            </button>
          ))}
        </div>

        {/* Video URL (only if video mode) */}
        {local.heroMode === 'video' && (
          <div style={{ marginBottom: '12px' }}>
            <Label>Hero Video URL (MP4 / WebM / YouTube) or Upload File</Label>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center' }}>
              <input style={{ ...inp, flex: 1 }} placeholder="https://youtube.com/watch?v=... or https://cdn.example.com/hero.mp4" value={local.heroVideoUrl} onChange={setL('heroVideoUrl')}
                onFocus={e => e.target.style.borderColor='rgba(0,85,255,0.5)'} onBlur={e => e.target.style.borderColor='rgba(255,255,255,0.08)'} />
              <button type="button" onClick={() => videoFileRef.current?.click()}
                style={{ display: 'flex', alignItems: 'center', gap: '5px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.1)', color: '#8E95A5', padding: '10px 12px', cursor: 'pointer', fontFamily: 'Montserrat, sans-serif', fontSize: '9px', fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', whiteSpace: 'nowrap' }}>
                <Upload size={11} /> Upload Video
              </button>
              <input ref={videoFileRef} type="file" accept="video/mp4,video/webm,video/*" style={{ display: 'none' }} onChange={handleVideoFile} />
            </div>
          </div>
        )}

        {/* Fallback / static image */}
        <div style={{ marginBottom: '12px' }}>
          <Label>Hero Fallback / Main Image</Label>
          <div style={{ display: 'flex', gap: '8px', alignItems: 'flex-start' }}>
            {/* Preview */}
            <div style={{ width: '120px', height: '72px', background: '#060608', border: '1px solid rgba(255,255,255,0.08)', flexShrink: 0, overflow: 'hidden' }}>
              <img src={local.heroImage} alt="Preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} onError={e => e.target.style.display='none'} />
            </div>
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <input style={inp} placeholder="https://..." value={local.heroImage} onChange={setL('heroImage')}
                onFocus={e => e.target.style.borderColor='rgba(0,85,255,0.5)'} onBlur={e => e.target.style.borderColor='rgba(255,255,255,0.08)'} />
              <div style={{ display: 'flex', gap: '8px' }}>
                <button type="button" onClick={() => imgFileRef.current?.click()}
                  style={{ display: 'flex', alignItems: 'center', gap: '6px', background: 'transparent', border: '1px solid rgba(0,85,255,0.3)', color: '#60A5FA', fontFamily: 'Montserrat, sans-serif', fontSize: '9px', fontWeight: 600, letterSpacing: '0.14em', textTransform: 'uppercase', padding: '7px 12px', cursor: 'pointer' }}>
                  <Upload size={10} strokeWidth={1.5} /> Upload Photo
                </button>
                <button type="button" onClick={() => setLocal(s => ({ ...s, heroImage: DEFAULT_HERO_IMAGE }))}
                  style={{ display: 'flex', alignItems: 'center', gap: '6px', background: 'transparent', border: '1px solid rgba(255,255,255,0.10)', color: '#8E95A5', fontFamily: 'Montserrat, sans-serif', fontSize: '9px', fontWeight: 600, letterSpacing: '0.14em', textTransform: 'uppercase', padding: '7px 12px', cursor: 'pointer' }}>
                  <RotateCcw size={10} strokeWidth={1.5} /> Reset Default
                </button>
              </div>
              <input ref={imgFileRef} type="file" accept="image/*" style={{ display: 'none' }} onChange={handleImgFile} />
            </div>
          </div>
        </div>

        {/* Headline & Subheadline */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '12px' }} className="form-grid-2">
          <div>
            <Label>Hero Headline</Label>
            <input style={inp} value={local.heroHeadline} onChange={setL('heroHeadline')}
              onFocus={e => e.target.style.borderColor='rgba(0,85,255,0.5)'} onBlur={e => e.target.style.borderColor='rgba(255,255,255,0.08)'} />
          </div>
          <div>
            <Label>Hero Subheadline</Label>
            <input style={inp} value={local.heroSubheadline} onChange={setL('heroSubheadline')}
              onFocus={e => e.target.style.borderColor='rgba(0,85,255,0.5)'} onBlur={e => e.target.style.borderColor='rgba(255,255,255,0.08)'} />
          </div>
        </div>
      </div>

      {/* ── Contact ───────────────────────────────────────────── */}
      <div>
        <SectionHead>Contact &amp; Hours</SectionHead>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '12px' }} className="form-grid-3">
          <div>
            <Label>WhatsApp Number (digits only)</Label>
            <input style={inp} placeholder="923018466660" value={local.whatsappNumber} onChange={setL('whatsappNumber')}
              onFocus={e => e.target.style.borderColor='rgba(0,85,255,0.5)'} onBlur={e => e.target.style.borderColor='rgba(255,255,255,0.08)'} />
          </div>
          <div>
            <Label>Showroom Phone 1</Label>
            <input style={inp} value={local.phone1} onChange={setL('phone1')}
              onFocus={e => e.target.style.borderColor='rgba(0,85,255,0.5)'} onBlur={e => e.target.style.borderColor='rgba(255,255,255,0.08)'} />
          </div>
          <div>
            <Label>Showroom Phone 2</Label>
            <input style={inp} value={local.phone2} onChange={setL('phone2')}
              onFocus={e => e.target.style.borderColor='rgba(0,85,255,0.5)'} onBlur={e => e.target.style.borderColor='rgba(255,255,255,0.08)'} />
          </div>
          <div style={{ gridColumn: '1 / -1' }}>
            <Label>Showroom Address</Label>
            <input style={inp} value={local.address} onChange={setL('address')}
              onFocus={e => e.target.style.borderColor='rgba(0,85,255,0.5)'} onBlur={e => e.target.style.borderColor='rgba(255,255,255,0.08)'} />
          </div>
          <div>
            <Label>Operating Hours</Label>
            <input style={inp} value={local.hours} onChange={setL('hours')}
              onFocus={e => e.target.style.borderColor='rgba(0,85,255,0.5)'} onBlur={e => e.target.style.borderColor='rgba(255,255,255,0.08)'} />
          </div>
          <div>
            <Label>Hours Note (Sunday etc.)</Label>
            <input style={inp} value={local.hoursNote} onChange={setL('hoursNote')}
              onFocus={e => e.target.style.borderColor='rgba(0,85,255,0.5)'} onBlur={e => e.target.style.borderColor='rgba(255,255,255,0.08)'} />
          </div>
        </div>
      </div>

      {/* ── Save ──────────────────────────────────────────────── */}
      <div style={{ display: 'flex', gap: '10px', borderTop: '1px solid rgba(255,255,255,0.07)', paddingTop: '20px' }}>
        <button onClick={handleSave}
          style={{ display: 'flex', alignItems: 'center', gap: '8px', background: saved ? 'rgba(16,185,129,0.15)' : '#0055FF', border: `1px solid ${saved ? 'rgba(52,211,153,0.4)' : '#0055FF'}`, color: saved ? '#34D399' : '#fff', fontFamily: 'Montserrat, sans-serif', fontSize: '10px', fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase', padding: '12px 28px', cursor: 'pointer', transition: 'all 350ms' }}>
          <Save size={12} strokeWidth={1.5} />
          {saved ? 'Settings Saved ✓' : 'Save All Settings'}
        </button>
        <button onClick={() => { setLocal({ ...DEFAULT_SETTINGS }); onReset(); }}
          style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'transparent', border: '1px solid rgba(239,68,68,0.3)', color: 'rgba(248,113,113,0.8)', fontFamily: 'Montserrat, sans-serif', fontSize: '10px', fontWeight: 600, letterSpacing: '0.16em', textTransform: 'uppercase', padding: '12px 24px', cursor: 'pointer' }}>
          <RotateCcw size={12} strokeWidth={1.5} /> Reset Defaults
        </button>
      </div>

      <style>{`
        @media (max-width: 640px) { .form-grid-3 { grid-template-columns: 1fr 1fr !important; } }
        @media (max-width: 480px) { .form-grid-3, .form-grid-2 { grid-template-columns: 1fr !important; } }
      `}</style>
    </div>
  );
}
