import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        obsidian: '#111111',
        'pure-white': '#FFFFFF',
        'soft-white': '#F7F7F7',
        'light-grey': '#EAEAEA',
        'medium-grey': '#777777',
        'dark-grey': '#333333',
        brand: {
          50: '#F7F7F7',
          100: '#EAEAEA',
          200: '#D5D5D5',
          300: '#A3A3A3',
          400: '#777777',
          500: '#555555',
          600: '#333333',
          700: '#222222',
          800: '#171717',
          900: '#111111',
          950: '#0A0A0A',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        editorial: ['Playfair Display', 'Georgia', 'serif'],
      },
      keyframes: {
        shutter: {
          '0%': { opacity: '0' },
          '50%': { opacity: '0.85' },
          '100%': { opacity: '0' },
        },
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(6px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        }
      },
      animation: {
        shutter: 'shutter 0.25s ease-out',
        fadeIn: 'fadeIn 0.3s ease-out forwards',
      }
    },
  },
  plugins: [],
};

export default config;
