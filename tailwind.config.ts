import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-vazir)', 'system-ui', 'sans-serif'],
        heading: ['var(--font-vazir)', 'system-ui', 'sans-serif'],
      },
      colors: {
        primary: {
          50: '#e0f7fa',
          100: '#b2ebf2',
          200: '#80deea',
          300: '#4dd0e1',
          400: '#26c6da',
          500: '#00adb5',
          600: '#0097a7',
          700: '#00838f',
          800: '#006064',
          900: '#004d40',
          DEFAULT: '#00adb5',
        },
        accent: {
          orange: '#FF6F00',
          green: '#00FFAB',
        },
        dark: {
          bg: '#0D0D0D',
          surface: '#1A1A1A',
          text: '#E0E0E0',
          footer: '#121212',
        },
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in',
        'slide-up': 'slideUp 0.5s ease-out',
        'bounce-slow': 'bounce 3s infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
export default config

