/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: { 950: '#121113', 900: '#1a181c', 800: '#232026', 700: '#2e2a31', 500: '#6b6570', 300: '#b9b0a3', 100: '#ece6dc' },
        brand: { DEFAULT: '#FEBD69', deep: '#F2A03A', soft: '#FFF3DF' },
        cream: '#FBF7F0',
        coral: '#FF6452',
        teal: '#2FB89C',
      },
      fontFamily: { sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'] },
      boxShadow: { card: '0 1px 2px rgba(18,17,19,.06), 0 8px 24px -12px rgba(18,17,19,.18)' },
    },
  },
  plugins: [],
};
