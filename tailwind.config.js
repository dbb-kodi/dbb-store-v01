/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/app/**/*.{js,ts,jsx,tsx}',
    './src/components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    // Sharp corners everywhere — no rounded radii in the system.
    borderRadius: { none: '0', DEFAULT: '0', full: '9999px' },
    extend: {
      colors: {
        dbb: {
          // 60% — Obsidian Black
          black: '#0C0C0C',
          surface: '#121212',
          elevated: '#191919',
          border: '#262626',
          // 30% — Warm Ivory
          cream: '#F2EFE8',
          ivory: '#F2EFE8',
          bone: '#E4E0D6',
          // 10% — Deep Crimson (fills and accents; never small text on black)
          crimson: '#8C1424',
          'crimson-deep': '#6E0F1C',
          // Steel Grey — secondary text and quiet UI
          steel: '#8A8F96',
          muted: '#6C7076',
          ash: '#B5B2AB',
        },
      },
      fontFamily: {
        display: ['var(--font-display)', 'Arial Narrow', 'sans-serif'],
        // Same Archivo family as display, at its normal width.
        body: ['var(--font-display)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'monospace'],
      },
      maxWidth: {
        frame: '88rem',
      },
      transitionTimingFunction: {
        cinematic: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(14px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'line-in': {
          '0%': { transform: 'scaleX(0)' },
          '100%': { transform: 'scaleX(1)' },
        },
        pulse: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.25' },
        },
      },
      animation: {
        'fade-up': 'fade-up 1.1s cubic-bezier(0.22, 1, 0.36, 1) both',
        'line-in': 'line-in 1.4s cubic-bezier(0.22, 1, 0.36, 1) both',
        'rec-pulse': 'pulse 2.4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
