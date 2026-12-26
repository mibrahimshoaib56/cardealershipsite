import { useState, useEffect, useCallback } from 'react';
import { X } from 'lucide-react';
import { useScrollReveal } from '../../hooks/useScrollReveal';

/* ── Play icon SVG ─────────────────────────────────────────────── */
function PlayIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="11" stroke="rgba(255,255,255,0.9)" strokeWidth="1.5" />
      <polygon points="10,8 18,12 10,16" fill="white" />
    </svg>
  );
}

/* ── Cinema Lightbox ─────────────────────────────────────────────*/
function CinemaLightbox({ video, onClose }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => { requestAnimationFrame(() => setMounted(true)); }, []);
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    const onKey = e => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [onClose]);

  return (
    <div
      style={{
        position: 'fixed', inset: 0, zIndex: 600,
        background: 'rgba(6,6,8,0.94)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        opacity: mounted ? 1 : 0,
        transition: 'opacity 400ms cubic-bezier(0.16,1,0.3,1)',
      }}
      onClick={e => { if (e.target === e.currentTarget) onClose(); }}
    >
      {/* Close */}
      <button
        onClick={onClose}
        aria-label="Close"
        style={{
          position: 'absolute', top: '24px', right: '24px',
          display: 'flex', alignItems: 'center', gap: '7px',
          background: 'transparent', border: '1px solid rgba(255,255,255,0.12)',
          color: '#8E95A5', cursor: 'pointer', padding: '8px 14px',
          fontFamily: 'JetBrains Mono, monospace', fontSize: '10px', letterSpacing: '0.16em',
          transition: 'border-color 250ms, color 250ms', zIndex: 1,
        }}
        onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.35)'; e.currentTarget.style.color = '#F2F4F8'; }}
        onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.12)'; e.currentTarget.style.color = '#8E95A5'; }}
      >
        ESC // CLOSE
        <X size={12} strokeWidth={1.5} />
      </button>

      {/* Player */}
      <div
        style={{
          width: 'min(1100px, 94vw)',
          transform: mounted ? 'scale(1)' : 'scale(0.96)',
          transition: 'transform 500ms cubic-bezier(0.16,1,0.3,1)',
        }}
      >
        <div style={{ position: 'relative', aspectRatio: '16/9', background: '#000' }}>
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1&rel=0&modestbranding=1`}
            title={video.title}
            allow="autoplay; encrypted-media; fullscreen"
            allowFullScreen
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 'none' }}
          />
        </div>
        <div style={{ padding: '16px 0 0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <p style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 600, fontSize: '13px', letterSpacing: '0.10em', textTransform: 'uppercase', color: '#F2F4F8' }}>
            {video.title}
          </p>
          <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', letterSpacing: '0.14em', color: '#0055FF', textTransform: 'uppercase' }}>
            {video.category}
          </span>
        </div>
      </div>
    </div>
  );
}

/* ── Video Card ──────────────────────────────────────────────────*/
function VideoCard({ video, onPlay, animIndex }) {
  const [thumbError, setThumbError] = useState(false);
  const [hovered,    setHovered]    = useState(false);
  const maxRes  = `https://img.youtube.com/vi/${video.youtubeId}/maxresdefault.jpg`;
  const hqThumb = `https://img.youtube.com/vi/${video.youtubeId}/hqdefault.jpg`;

  return (
    <article
      onClick={() => onPlay(video)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: '#0E0F13',
        border: `1px solid ${hovered ? 'rgba(0,85,255,0.35)' : 'rgba(255,255,255,0.08)'}`,
        cursor: 'pointer',
        display: 'flex', flexDirection: 'column',
        opacity: 0,
        animation: `cardReveal 700ms ${200 + animIndex * 120}ms cubic-bezier(0.16,1,0.3,1) forwards`,
        transition: 'border-color 350ms cubic-bezier(0.16,1,0.3,1)',
      }}
    >
      {/* Thumbnail */}
      <div style={{ position: 'relative', aspectRatio: '16/9', overflow: 'hidden', background: '#0a0b0e' }}>
        <img
          src={thumbError ? hqThumb : maxRes}
          alt={video.title}
          loading="lazy"
          onError={() => setThumbError(true)}
          style={{
            width: '100%', height: '100%', objectFit: 'cover', display: 'block',
            transition: 'transform 700ms cubic-bezier(0.16,1,0.3,1)',
            transform: hovered ? 'scale(1.04)' : 'scale(1)',
          }}
        />

        {/* Vignette */}
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, transparent 40%, rgba(6,6,8,0.7) 100%)', pointerEvents: 'none' }} />

        {/* Play button */}
        <div style={{
          position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <div style={{
            width: '52px', height: '52px',
            background: hovered ? 'rgba(0,85,255,0.85)' : 'rgba(14,15,19,0.75)',
            backdropFilter: 'blur(8px)',
            WebkitBackdropFilter: 'blur(8px)',
            border: `1px solid ${hovered ? '#0055FF' : 'rgba(255,255,255,0.20)'}`,
            borderRadius: '50%',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            transition: 'background 350ms cubic-bezier(0.16,1,0.3,1), border-color 350ms',
          }}>
            <PlayIcon />
          </div>
        </div>

        {/* Category tag */}
        <div style={{
          position: 'absolute', top: '12px', left: '12px',
          fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', fontWeight: 500,
          letterSpacing: '0.14em', color: '#60A5FA', textTransform: 'uppercase',
          background: 'rgba(0,85,255,0.15)',
          backdropFilter: 'blur(8px)', WebkitBackdropFilter: 'blur(8px)',
          border: '1px solid rgba(0,85,255,0.25)',
          padding: '3px 8px',
        }}>
          {video.category}
        </div>
      </div>

      {/* Title */}
      <div style={{ padding: '16px 20px' }}>
        <p style={{
          fontFamily: 'Montserrat, sans-serif', fontWeight: 600,
          fontSize: 'clamp(12px,1.1vw,14px)', letterSpacing: '0.08em',
          textTransform: 'uppercase', color: '#F2F4F8', lineHeight: 1.3,
          transition: 'color 300ms',
        }}>
          {video.title}
        </p>
      </div>
    </article>
  );
}

/* ── Main Section ────────────────────────────────────────────────*/
export default function CinemaSection({ videos }) {
  const [activeVideo, setActiveVideo] = useState(null);
  const headerRef = useScrollReveal();

  const handlePlay  = useCallback(v => setActiveVideo(v), []);
  const handleClose = useCallback(() => setActiveVideo(null), []);

  if (!videos || videos.length === 0) return null;

  return (
    <>
      <section
        id="media"
        style={{
          background: '#0E0F13',
          borderTop: '1px solid rgba(255,255,255,0.08)',
          padding: 'clamp(72px,10vw,120px) clamp(24px,6vw,96px)',
        }}
      >
        <div style={{ maxWidth: '1400px', margin: '0 auto' }}>

          {/* Header */}
          <div ref={headerRef} className="reveal-on-scroll" style={{ marginBottom: '56px' }}>
            <p style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '11px', fontWeight: 500, letterSpacing: '0.25em', color: '#0055FF', textTransform: 'uppercase', marginBottom: '14px' }}>
              02 // Showroom Cinema
            </p>
            <h2 style={{
              fontFamily: 'Montserrat, sans-serif', fontWeight: 800,
              fontSize: 'clamp(1.6rem, 3.5vw, 2.75rem)',
              letterSpacing: '0.12em', textTransform: 'uppercase',
              color: '#F2F4F8', lineHeight: 1.1,
            }}>
              Walkarounds &amp; Deliveries
            </h2>
          </div>

          {/* Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px' }} className="cinema-grid">
            {videos.map((v, i) => (
              <VideoCard key={v.id} video={v} onPlay={handlePlay} animIndex={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {activeVideo && <CinemaLightbox video={activeVideo} onClose={handleClose} />}

      <style>{`
        @media (max-width: 860px) { .cinema-grid { grid-template-columns: 1fr 1fr !important; } }
        @media (max-width: 540px) { .cinema-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </>
  );
}
