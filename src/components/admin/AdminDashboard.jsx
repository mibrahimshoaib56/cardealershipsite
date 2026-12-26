import { useState } from 'react';
import { LogOut } from 'lucide-react';
import AdminTab1 from './AdminTab1Inventory';
import AdminTab2 from './AdminTab2Settings';
import AdminTab3 from './AdminTab3Cinema';

const TABS = [
  { id: 'inventory', label: 'Inventory & Controls' },
  { id: 'settings',  label: 'Brand, Hero & Contact' },
  { id: 'cinema',    label: 'YouTube Cinema' },
];

export default function AdminDashboard({ vehicles, store, settings, onUpdateSettings, onResetSettings, videos, onAddVideo, onDeleteVideo, onMoveVideo, onClose }) {
  const [activeTab, setActiveTab] = useState('inventory');

  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 700, background: '#060608', overflowY: 'auto', display: 'flex', flexDirection: 'column' }}>

      {/* ── Top Bar ──────────────────────────────────────────── */}
      <div style={{ position: 'sticky', top: 0, zIndex: 10, background: 'rgba(6,6,8,0.96)', backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)', borderBottom: '1px solid rgba(255,255,255,0.08)', padding: '0 clamp(16px,4vw,48px)', height: '64px', display: 'flex', alignItems: 'center', gap: '16px', flexShrink: 0 }}>
        {/* Wordmark */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{ width: '2px', height: '28px', background: '#0055FF', flexShrink: 0 }} />
          <div>
            <p style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 800, fontSize: '11px', letterSpacing: '0.24em', textTransform: 'uppercase', color: '#F2F4F8', lineHeight: 1 }}>
              {settings?.brandPrimary || 'PRESTIGE'} {settings?.brandSecondary || 'CARS'}
            </p>
            <p style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', letterSpacing: '0.16em', color: '#8E95A5', lineHeight: 1, marginTop: '3px' }}>
              SHOWROOM PORTAL
            </p>
          </div>
        </div>

        {/* Tabs */}
        <div style={{ display: 'flex', gap: '0', marginLeft: 'auto', marginRight: 'auto' }} className="admin-tabs">
          {TABS.map(t => (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id)}
              style={{
                fontFamily: 'Montserrat, sans-serif', fontSize: '9px', fontWeight: 600,
                letterSpacing: '0.16em', textTransform: 'uppercase',
                color: activeTab === t.id ? '#F2F4F8' : '#8E95A5',
                background: 'transparent', border: 'none', cursor: 'pointer',
                padding: '0 18px', height: '64px',
                borderBottom: activeTab === t.id ? '1px solid #0055FF' : '1px solid transparent',
                transition: 'color 250ms, border-color 250ms',
                whiteSpace: 'nowrap',
              }}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Exit */}
        <button
          onClick={onClose}
          style={{ display: 'flex', alignItems: 'center', gap: '7px', background: 'transparent', border: '1px solid rgba(255,255,255,0.12)', color: '#8E95A5', fontFamily: 'Montserrat, sans-serif', fontSize: '9px', fontWeight: 600, letterSpacing: '0.16em', textTransform: 'uppercase', padding: '8px 14px', cursor: 'pointer', flexShrink: 0, transition: 'border-color 250ms, color 250ms' }}
          onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.3)'; e.currentTarget.style.color = '#F2F4F8'; }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.12)'; e.currentTarget.style.color = '#8E95A5'; }}
        >
          <LogOut size={11} strokeWidth={1.5} />
          Exit Portal
        </button>
      </div>

      {/* ── Tab Content ──────────────────────────────────────── */}
      <div style={{ flex: 1, maxWidth: '1400px', width: '100%', margin: '0 auto', padding: 'clamp(28px,5vw,48px) clamp(16px,4vw,48px)' }}>
        {activeTab === 'inventory' && (
          <AdminTab1
            vehicles={vehicles}
            store={store}
            settings={settings}
            onUpdateSettings={onUpdateSettings}
          />
        )}
        {activeTab === 'settings' && (
          <AdminTab2
            settings={settings}
            onUpdateSettings={onUpdateSettings}
            onReset={onResetSettings}
          />
        )}
        {activeTab === 'cinema' && (
          <AdminTab3
            videos={videos}
            onAdd={onAddVideo}
            onDelete={onDeleteVideo}
            onMove={onMoveVideo}
          />
        )}
      </div>

      <style>{`
        @media (max-width: 720px) {
          .admin-tabs button { padding: 0 10px !important; font-size: 8px !important; }
        }
        @media (max-width: 480px) {
          .admin-tabs { display: none !important; }
        }
      `}</style>
    </div>
  );
}
