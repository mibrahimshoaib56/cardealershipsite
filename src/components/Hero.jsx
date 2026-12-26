import { useState, useRef, useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import { scrollToSection } from '../hooks/useScrollOffset';
import { extractYouTubeId, isYouTubeUrl } from '../store/siteSettingsStore';

const TELEMETRY = [
  { index: '01', label: 'Ready Showroom Stock'                    },
  { index: '02', label: 'UK \u2022 Japan \u2022 EU \u2022 USA Sourcing' },
  { index: '03', label: 'End-to-End Customs & Registration'       },
];

export default function Hero({ settings }) {
  const {
    heroMode       = 'image',
    heroVideoUrl   = '',
    heroImage,
    heroHeadline   = 'CURATED AUTOMOTIVE EXCELLENCE.',
    heroSubheadline,
    locationTag    = 'EST. 2010 • LAWRENCE ROAD, LAHORE',
  } = settings || {};

  /* ── Video-layer state ─────────────────────────────────────── */
  const [videoReady, setVideoReady] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const [ytReady,    setYtReady]    = useState(false);
  const videoRef = useRef(null);
  const mediaRef = useRef(null);
  const cueRef = useRef(null);

  // Reset whenever the video URL changes
  useEffect(() => {
    setVideoReady(false);
    setVideoError(false);
    setYtReady(false);
  }, [heroVideoUrl]);

  /* Backdrop recedes as the hero leaves the viewport. Cue fades after 80px. */
  useEffect(() => {
    const media = mediaRef.current;
    const cue = cueRef.current;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      if (cue) cue.style.opacity = '0';
      return;
    }

    let raf = 0;
    const apply = () => {
      raf = 0;
      const y = window.scrollY;
      const h = window.innerHeight || 1;
      const p = Math.min(Math.max(y / h, 0), 1);
      if (media) {
        const shift = (-p * 8).toFixed(2);
        const scale = (1 + p * 0.08).toFixed(4);
        media.style.transform = `translate3d(0, ${shift}%, 0) scale(${scale})`;
      }
      if (cue) cue.style.opacity = y > 80 ? '0' : '1';
    };
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(apply);
    };

    apply();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const showVideo    = heroMode === 'video' && heroVideoUrl && !videoError;
  const isYT         = showVideo && isYouTubeUrl(heroVideoUrl);
  const isDirect     = showVideo && !isYT;
  const ytId         = isYT ? extractYouTubeId(heroVideoUrl) : null;

  return (
    <section className="hero-section" aria-label="Hero">

      {/* ── Media: image, and video when enabled. Moves with scroll. */}
      <div className="hero-media" ref={mediaRef}>
      {/* ── Layer 1: Fallback image (always rendered) ──────────── */}
      <div
        className="hero-backdrop"
        role="img"
        aria-label="Dark studio luxury supercar"
        style={heroImage ? { backgroundImage: `url('${heroImage}')` } : undefined}
      />

      {/* ── Layer 2a: Direct MP4/WebM video ───────────────────── */}
      {isDirect && (
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          onCanPlay={() => setVideoReady(true)}
          onError={() => setVideoError(true)}
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center',
            transform: 'scale(1.08)',
            opacity: videoReady ? 1 : 0,
            transition: 'opacity 1200ms cubic-bezier(0.16,1,0.3,1)',
            zIndex: 1,
          }}
        >
          <source src={heroVideoUrl} />
        </video>
      )}

      {/* ── Layer 2b: YouTube background iframe ───────────────── */}
      {isYT && ytId && (
        <iframe
          className="hero-video-iframe"
          title="Hero background video"
          src={`https://www.youtube-nocookie.com/embed/${ytId}?autoplay=1&mute=1&loop=1&playlist=${ytId}&controls=0&showinfo=0&rel=0&modestbranding=1&playsinline=1&cc_load_policy=0&iv_load_policy=3&disablekb=1`}
          allow="autoplay; encrypted-media"
          allowFullScreen={false}
          onLoad={() => setTimeout(() => setYtReady(true), 2500)}
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100vw',
            height: '100vh',
            transform: 'scaleX(1.15)',
            transformOrigin: 'center',
            border: 'none',
            pointerEvents: 'none',
            opacity: ytReady ? 1 : 0,
            transition: 'opacity 800ms cubic-bezier(0.16,1,0.3,1)',
            zIndex: 1,
          }}
        />
      )}
      </div>

      {/* ── Layer 3: Multi-stop vignette (always on top of media) */}
      <div className="hero-vignette" style={{ zIndex: 2 }} />

      {/* ── Hero Content ──────────────────────────────────────── */}
      <div className="hero-content" style={{ zIndex: 3 }}>
        <p className="hero-eyebrow">{locationTag}</p>

        <h1 className="hero-headline">
          {heroHeadline.includes('\n')
            ? heroHeadline.split('\n').map((line, i) => (
                <span key={i}>{line}{i < heroHeadline.split('\n').length - 1 && <br />}</span>
              ))
            : heroHeadline}
        </h1>

        <p className="hero-subheadline">{heroSubheadline}</p>

        <div className="cta-row">
          <button className="btn-primary" onClick={() => scrollToSection('inventory')}>
            Explore Collection
            <ArrowRight size={14} strokeWidth={1.5} />
          </button>
          <button className="btn-secondary" onClick={() => scrollToSection('imports')}>
            Commission an Import
          </button>
        </div>
      </div>

      {/* ── Scroll cue. Fades once the page has moved ~80px. ─── */}
      <div className="hero-scroll-cue" ref={cueRef} aria-hidden="true">
        <span className="hero-scroll-cue-label">Scroll</span>
        <span className="hero-scroll-cue-line" />
      </div>

      {/* ── Telemetry Bar ─────────────────────────────────────── */}
      <div className="telemetry-bar" role="list" aria-label="Key pillars" style={{ zIndex: 3 }}>
        {TELEMETRY.map(({ index, label }) => (
          <div key={index} className="telemetry-item" role="listitem">
            <span className="telemetry-index">{index}</span>
            <span style={{ width: '1px', height: '16px', background: 'rgba(255,255,255,0.1)', flexShrink: 0 }} />
            <span className="telemetry-label">{label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
