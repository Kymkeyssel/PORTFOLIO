/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: { DEFAULT: '#070615', 900: '#0d0b22', 800: '#15122f', 950: '#05060f' },
        lilac: '#B8A9FF',
        rose: '#FF8FB8',
        frost: '#A7F0FF',
        bone: '#F3F0FF',
        smoke: '#A9A5C7',
      },
      fontFamily: {
        sans: ['"Bricolage Grotesque Variable"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['"Bricolage Grotesque Variable"', 'sans-serif'],
        mono: ['ui-monospace', 'monospace'],
      },
      borderRadius: { '4xl': '2rem', '5xl': '2.75rem', '6xl': '3.5rem' },
      boxShadow: { glass: '0 8px 32px rgba(8, 12, 40, 0.45)' },
      keyframes: {
        float: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-14px)' } },
        floatSlow: { '0%,100%': { transform: 'translate(0,0)' }, '50%': { transform: 'translate(10px,-22px)' } },
        auroraShift: {
          '0%,100%': { transform: 'translate(0,0) scale(1)' },
          '33%': { transform: 'translate(8%, -6%) scale(1.1)' },
          '66%': { transform: 'translate(-6%, 4%) scale(0.95)' },
        },
        fadeUp: { from: { opacity: '0', transform: 'translateY(24px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
        fadeIn: { from: { opacity: '0' }, to: { opacity: '1' } },
        spinSlow: { from: { transform: 'rotate(0deg)' }, to: { transform: 'rotate(360deg)' } },
        marquee: { from: { transform: 'translateX(0)' }, to: { transform: 'translateX(-50%)' } },
        pulseDot: { '0%,100%': { boxShadow: '0 0 0 0 rgba(91,214,138,.6)' }, '50%': { boxShadow: '0 0 0 6px rgba(91,214,138,0)' } },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        floatSlow: 'floatSlow 9s ease-in-out infinite',
        aurora: 'auroraShift 18s ease-in-out infinite',
        fadeUp: 'fadeUp 0.7s cubic-bezier(0.22,1,0.36,1) both',
        fadeIn: 'fadeIn 0.8s ease both',
        spinSlow: 'spinSlow 24s linear infinite',
        pulseDot: 'pulseDot 2.4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
