/**
 * Prestige Cars — Site Settings Store
 * ─────────────────────────────────────────────────────────────
 * Centralised siteSettings object persisted in localStorage.
 * Swap the two localStorage helpers for Supabase calls to migrate.
 *
 * Consumers: Navbar, Hero, VIPConcierge, ShowroomSection, Footer,
 *            AdminDashboard (Tab 2 & 3)
 */

import { useState, useEffect, useCallback } from 'react';

const SETTINGS_KEY = 'pc_site_settings';
const VIDEOS_KEY   = 'pc_cinema_videos';

/* ── Default fallback image ───────────────────────────────────── */
export const DEFAULT_HERO_IMAGE =
  'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=2400&q=85&auto=format&fit=crop';

/* ── Default settings object ─────────────────────────────────── */
export const DEFAULT_SETTINGS = {
  brandPrimary:   'PRESTIGE',
  brandSecondary: 'CARS',
  locationTag:    'EST. 2010 • LAWRENCE ROAD, LAHORE',

  heroMode:       'image',          // 'image' | 'video'
  heroVideoUrl:   '',               // mp4/webm URL or YouTube URL
  heroImage:      DEFAULT_HERO_IMAGE,
  heroHeadline:   'CURATED AUTOMOTIVE EXCELLENCE.',
  heroSubheadline:
    "Pakistan's premier destination for flagship luxury vehicles, bespoke performance builds, and turnkey global imports from the UK, Japan & Europe.",

  whatsappNumber: '923018466660',
  phone1:         '(042) 3636 1414',
  phone2:         '(042) 3636 1313',
  address:        'Lawrence Road, Lahore, Punjab, Pakistan',
  hours:          'Monday – Saturday: 11:00 AM – 9:00 PM',
  hoursNote:      'Private Sunday viewings by appointment',

  showSoldPublic: false,
};

/* ── Default cinema videos ────────────────────────────────────── */
export const DEFAULT_VIDEOS = [
  {
    id:       'vid-default-1',
    youtubeId: 'QjOpMBMJMwc',
    title:    'Range Rover SV — Full Walkaround',
    category: 'WALKAROUND',
  },
  {
    id:       'vid-default-2',
    youtubeId: 'JmVph7Nt4mU',
    title:    'Mercedes-AMG G63 — Exhaust Note',
    category: 'EXHAUST NOTE',
  },
  {
    id:       'vid-default-3',
    youtubeId: 'YSmFHVbNiLM',
    title:    'Porsche 911 GT3 — Customer Delivery',
    category: 'DELIVERY',
  },
];

/* ── YouTube ID extractor ─────────────────────────────────────── */
export function extractYouTubeId(url) {
  if (!url) return null;
  const patterns = [
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([A-Za-z0-9_-]{11})/,
    /^([A-Za-z0-9_-]{11})$/,
  ];
  for (const p of patterns) {
    const m = url.match(p);
    if (m) return m[1];
  }
  return null;
}

/* ── isYouTubeUrl helper ──────────────────────────────────────── */
export function isYouTubeUrl(url) {
  return !!(url && extractYouTubeId(url));
}

/* ── Persistence helpers ──────────────────────────────────────── */
function loadSettings() {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (raw) return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) };
  } catch { /* ignore */ }
  return { ...DEFAULT_SETTINGS };
}

function saveSettings(s) {
  try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(s)); } catch { /* ignore */ }
}

function loadVideos() {
  try {
    const raw = localStorage.getItem(VIDEOS_KEY);
    if (raw) return JSON.parse(raw);
  } catch { /* ignore */ }
  return DEFAULT_VIDEOS;
}

function saveVideos(v) {
  try { localStorage.setItem(VIDEOS_KEY, JSON.stringify(v)); } catch { /* ignore */ }
}

/* ── The hook ─────────────────────────────────────────────────── */
export function useSiteSettings() {
  const [settings, setSettingsRaw] = useState(loadSettings);
  const [videos,   setVideosRaw]   = useState(loadVideos);

  /* Hydrate settings & cinema videos from Neon on mount */
  useEffect(() => {
    let active = true;
    fetch('/api/settings')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !data) return;
        const merged = { ...DEFAULT_SETTINGS, ...data };
        setSettingsRaw(merged);
        saveSettings(merged);
      })
      .catch(() => {});

    fetch('/api/cinema')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !Array.isArray(data)) return;
        if (data.length === 0) {
          fetch('/api/cinema', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(DEFAULT_VIDEOS),
          }).catch(() => {});
          return;
        }
        setVideosRaw(data);
        saveVideos(data);
      })
      .catch(() => {});

    return () => { active = false; };
  }, []);

  useEffect(() => { saveSettings(settings); }, [settings]);
  useEffect(() => { saveVideos(videos);     }, [videos]);

  const updateSettings = useCallback(partial => {
    setSettingsRaw(s => {
      const next = { ...s, ...partial };
      fetch('/api/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(next),
      }).catch(() => {});
      return next;
    });
  }, []);

  const resetSettings = useCallback(() => {
    const next = { ...DEFAULT_SETTINGS };
    setSettingsRaw(next);
    fetch('/api/settings', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(next),
    }).catch(() => {});
  }, []);

  /* ── Video CRUD ───────────────────────────────────────────── */
  const addVideo = useCallback(video => {
    const newVid = { ...video, id: `vid-${Date.now()}` };
    setVideosRaw(v => {
      const next = [...v, newVid];
      fetch('/api/cinema', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(next),
      }).catch(() => {});
      return next;
    });
  }, []);

  const deleteVideo = useCallback(id => {
    setVideosRaw(v => v.filter(x => x.id !== id));
    fetch(`/api/cinema?id=${encodeURIComponent(id)}`, {
      method: 'DELETE',
    }).catch(() => {});
  }, []);

  const moveVideo = useCallback((id, dir) => {
    setVideosRaw(v => {
      const idx = v.findIndex(x => x.id === id);
      if (idx === -1) return v;
      const next = dir === 'up' ? idx - 1 : idx + 1;
      if (next < 0 || next >= v.length) return v;
      const copy = [...v];
      [copy[idx], copy[next]] = [copy[next], copy[idx]];
      fetch('/api/cinema', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(copy),
      }).catch(() => {});
      return copy;
    });
  }, []);

  return { settings, videos, updateSettings, resetSettings, addVideo, deleteVideo, moveVideo };
}
