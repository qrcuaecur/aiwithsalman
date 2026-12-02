/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        cinematic: {
          bg: '#0B0B0F',
          surface: '#101015',
          elevated: '#18181E',
          border: 'rgba(255,255,255,0.08)',
          orange: '#FF7A1A',
          'orange-soft': '#FF9A4D',
          muted: '#B8BAC5',
          subtle: '#8E909C',
          text: '#F8F8FA',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        display: ['var(--font-display)', 'Georgia', 'serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'monospace'],
      },
      zIndex: {
        10: '10',
        20: '20',
        30: '30',
        50: '50',
      },
      transitionTimingFunction: {
        'out-quart': 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};
