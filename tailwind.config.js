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
      // Every brand colour is a CSS variable (channels, so /opacity modifiers work).
      // Values and labels: src/config/theme.ts; live overrides: /admin/settings.
      colors: {
        dbb: Object.fromEntries(
          [
            'black', 'surface', 'elevated', 'border',
            'cream', 'ash', 'steel', 'muted',
            'accent', 'accent-hover', 'on-accent',
            'block', 'on-block',
          ].map((key) => [key, `rgb(var(--c-${key}) / <alpha-value>)`])
        ),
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
