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
          bg: '#050609',
          surface: '#0c0e15',
          elevated: '#13161f',
          border: 'rgba(255,255,255,0.08)',
          orange: '#e87a3a',
          'orange-soft': '#f4a261',
          blue: '#4a7dff',
          'blue-soft': '#6b9fff',
          muted: '#8b93a7',
          text: '#e8eaef',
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
      backgroundImage: {
        'hero-gradient':
          'radial-gradient(ellipse 80% 60% at 70% 40%, rgba(232,122,58,0.18) 0%, transparent 60%), radial-gradient(ellipse 50% 50% at 10% 80%, rgba(74,125,255,0.12) 0%, transparent 50%)',
        'grid-pattern':
          'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)',
      },
      backgroundSize: {
        grid: '48px 48px',
      },
      animation: {
        float: 'float 8s ease-in-out infinite',
        'light-sweep': 'lightSweep 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        lightSweep: {
          '0%, 100%': { transform: 'translateX(-120%) skewX(-12deg)', opacity: '0' },
          '45%, 55%': { opacity: '0.35' },
          '100%': { transform: 'translateX(220%) skewX(-12deg)', opacity: '0' },
        },
      },
    },
  },
  plugins: [],
};
