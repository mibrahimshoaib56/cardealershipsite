import { useState, useEffect, useRef } from 'react';
import { X, Lock, Eye, EyeOff } from 'lucide-react';

/**
 * Admin Passcode Gate
 * ─────────────────────────────────────────────────────────────
 * Verifies passcode against /api/auth (ADMIN_PASSCODE env var).
 */

export default function AdminPasscodeModal({ onSuccess, onClose }) {
  const [value,   setValue]   = useState('');
  const [error,   setError]   = useState('');
  const [visible, setVisible] = useState(false);
  const [mounted, setMounted] = useState(false);
  const inputRef = useRef(null);

  useEffect(() => {
    requestAnimationFrame(() => setMounted(true));
    setTimeout(() => inputRef.current?.focus(), 300);
  }, []);

  useEffect(() => {
    const onKey = e => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      const res = await fetch('/api/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ passcode: value }),
      });
      if (res.ok) {
        onSuccess();
      } else {
        setError('Incorrect passcode. Please try again.');
        setValue('');
      }
    } catch {
      setError('Unable to verify passcode. Please try again.');
    }
  }

  return (
    <div
      style={{
        position: 'fixed', inset: 0, zIndex: 800,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: 'rgba(6,6,8,0.92)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        opacity: mounted ? 1 : 0,
        transition: 'opacity 400ms cubic-bezier(0.16,1,0.3,1)',
      }}
      onClick={e => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div
        style={{
          background: '#0E0F13',
          border: '1px solid rgba(255,255,255,0.10)',
          padding: '48px',
          width: 'min(420px, 92vw)',
          transform: mounted ? 'translateY(0) scale(1)' : 'translateY(20px) scale(0.97)',
          transition: 'transform 500ms cubic-bezier(0.16,1,0.3,1)',
          position: 'relative',
        }}
      >
        {/* Close */}
        <button
          onClick={onClose}
          aria-label="Close"
          style={{
            position: 'absolute', top: '16px', right: '16px',
            background: 'transparent', border: '1px solid rgba(255,255,255,0.08)',
            color: '#8E95A5', cursor: 'pointer',
            width: '32px', height: '32px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            transition: 'border-color 250ms, color 250ms',
          }}
          onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.3)'; e.currentTarget.style.color = '#F2F4F8'; }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'; e.currentTarget.style.color = '#8E95A5'; }}
        >
          <X size={13} strokeWidth={1.5} />
        </button>

        {/* Lock icon */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '28px' }}>
          <div style={{
            width: '40px', height: '40px',
            background: 'rgba(0,85,255,0.10)',
            border: '1px solid rgba(0,85,255,0.25)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            flexShrink: 0,
          }}>
            <Lock size={16} strokeWidth={1.5} color="#60A5FA" />
          </div>
          <div>
            <p style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700, fontSize: '12px', letterSpacing: '0.20em', textTransform: 'uppercase', color: '#F2F4F8', marginBottom: '2px' }}>
              Showroom Portal
            </p>
            <p style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '10px', letterSpacing: '0.12em', color: '#8E95A5' }}>
              PRESTIGE CARS // INVENTORY CONTROL
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          <p style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontSize: '13px', fontWeight: 300, color: '#8E95A5', lineHeight: 1.6, marginBottom: '24px' }}>
            Enter your showroom passcode to access the inventory management dashboard.
          </p>

          {/* Passcode input */}
          <div style={{ position: 'relative', marginBottom: error ? '8px' : '24px' }}>
            <input
              ref={inputRef}
              type={visible ? 'text' : 'password'}
              value={value}
              onChange={e => { setValue(e.target.value.toUpperCase()); setError(''); }}
              placeholder="ENTER PASSCODE"
              autoComplete="off"
              style={{
                display: 'block',
                width: '100%',
                background: '#060608',
                border: `1px solid ${error ? 'rgba(239,68,68,0.5)' : 'rgba(255,255,255,0.10)'}`,
                color: '#F2F4F8',
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: '14px',
                fontWeight: 500,
                letterSpacing: '0.20em',
                padding: '14px 44px 14px 16px',
                outline: 'none',
                transition: 'border-color 300ms',
                boxSizing: 'border-box',
              }}
              onFocus={e => !error && (e.target.style.borderColor = 'rgba(0,85,255,0.5)')}
              onBlur={e  => !error && (e.target.style.borderColor = 'rgba(255,255,255,0.10)')}
            />
            <button
              type="button"
              onClick={() => setVisible(v => !v)}
              style={{
                position: 'absolute', right: '14px', top: '50%', transform: 'translateY(-50%)',
                background: 'none', border: 'none', cursor: 'pointer', color: '#8E95A5', padding: 0,
              }}
              aria-label={visible ? 'Hide passcode' : 'Show passcode'}
            >
              {visible
                ? <EyeOff size={14} strokeWidth={1.5} />
                : <Eye    size={14} strokeWidth={1.5} />}
            </button>
          </div>

          {error && (
            <p style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontSize: '11px', color: '#F87171', marginBottom: '20px' }}>
              {error}
            </p>
          )}

          <button
            type="submit"
            style={{
              width: '100%',
              background: '#0055FF',
              border: '1px solid #0055FF',
              color: '#fff',
              fontFamily: 'Montserrat, sans-serif',
              fontSize: '11px',
              fontWeight: 700,
              letterSpacing: '0.20em',
              textTransform: 'uppercase',
              padding: '14px 24px',
              cursor: 'pointer',
              transition: 'background 350ms, box-shadow 350ms',
            }}
            onMouseEnter={e => { e.currentTarget.style.background = '#0044dd'; e.currentTarget.style.boxShadow = '0 0 28px rgba(0,85,255,0.3)'; }}
            onMouseLeave={e => { e.currentTarget.style.background = '#0055FF'; e.currentTarget.style.boxShadow = 'none'; }}
          >
            Access Portal
          </button>
        </form>
      </div>
    </div>
  );
}
