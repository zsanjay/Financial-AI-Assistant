/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './lib/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        background: '#07111f',
        surface: '#0c1728',
        surfaceAlt: '#111f34',
        border: 'rgba(148, 180, 255, 0.16)',
        text: '#ecf3ff',
        muted: 'rgba(236, 243, 255, 0.68)',
        primary: '#74b8ff',
        accent: '#52e2c5',
        danger: '#ff6b88',
      },
      boxShadow: {
        glow: '0 24px 60px rgba(0, 0, 0, 0.25)',
      },
      borderRadius: {
        '2xl': '1.25rem',
      },
    },
  },
  plugins: [],
};
