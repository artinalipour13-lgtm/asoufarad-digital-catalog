/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        red: {
          DEFAULT: '#E30613',
          50: '#FEF2F2',
          100: '#FDE4E4',
          600: '#C00510',
          700: '#A0040D',
        },
        ink: {
          DEFAULT: '#121212',
          soft: '#4B4B4B',
          mute: '#767676',
        },
        paper: '#F9F8F6',
        blue: {
          DEFAULT: '#0A2540',
          soft: '#123A5E',
        },
        line: 'rgba(18,18,18,0.10)',
      },
      fontFamily: {
        sans: ['Vazirmatn Variable', 'Vazirmatn', 'Tahoma', 'system-ui', 'sans-serif'],
        latin: ['Inter Variable', 'Inter', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        content: '1240px',
      },
      borderRadius: {
        card: '20px',
      },
      boxShadow: {
        card: '0 1px 2px rgba(18,18,18,0.04), 0 24px 48px -32px rgba(18,18,18,0.22)',
        lift: '0 2px 6px rgba(18,18,18,0.05), 0 32px 64px -36px rgba(18,18,18,0.28)',
        nav: '0 10px 40px -24px rgba(18,18,18,0.35)',
      },
      transitionTimingFunction: {
        premium: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
}
