/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: '#102A43',
        accent: '#2563EB',
        sky: '#E8F1FF',
        ink: '#172B4D',
        muted: '#64748B',
        line: '#E2E8F0',
        surface: '#F5F8FC',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
