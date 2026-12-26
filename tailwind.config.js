/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // ── Prestige Cars Design Tokens ──────────────────────────
        canvas:      '#000000',          // Obsidian Void
        surface:     '#192555',          // Carbon Glass
        hover:       '#15171E',          // Interactive Hover
        primary:     '#F2F4F8',          // Brushed Titanium
        muted:       '#8E95A5',          // Slate Alloy
        accent:      '#ffbb00',          // Prestige Cobalt

        // Status tints (used as bg via arbitrary values)
        emerald:     '#34D399',
        amber:       '#FBBF24',
        cobalt:      '#60A5FA',
      },
      fontFamily: {
        display: ['Montserrat', 'sans-serif'],
        body:    ['Plus Jakarta Sans', 'sans-serif'],
        mono:    ['JetBrains Mono', 'monospace'],
      },
      letterSpacing: {
        'display': '0.28em',
        'nav':     '0.20em',
        'wide':    '0.12em',
        'eyebrow': '0.25em',
        'mono':    '0.08em',
      },
      transitionTimingFunction: {
        'prestige': 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
      transitionDuration: {
        '400': '400ms',
        '600': '600ms',
        '800': '800ms',
      },
      backdropBlur: {
        nav: '16px',
      },
    },
  },
  plugins: [],
};
