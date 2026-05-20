export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: { sans: ['Inter', 'ui-sans-serif', 'system-ui'] },
      boxShadow: {
        soft: '0 18px 60px rgba(15, 23, 42, 0.10)',
        glow: '0 0 45px rgba(20, 184, 166, 0.22)',
      },
    },
  },
  plugins: [],
};
