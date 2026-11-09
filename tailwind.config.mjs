/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,ts,tsx}'],
  darkMode: ['selector', '[data-theme="dark"]'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Figtree', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Figtree', 'sans-serif'],
      },
      colors: {
        brand: {
          50: '#f0fdfa',
          100: '#ccfbf1',
          500: '#00838f',
          600: '#006978',
          700: '#004d40',
        },
        surface: {
          light: '#ffffff',
          dark: '#0d1117',
          darker: '#080a0f',
          card: '#161b22',
          border: '#30363d',
        }
      }
    },
  },
  plugins: [],
};
