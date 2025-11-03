/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    container: {
      center: true,
      padding: '1rem',
      screens: { '2xl': '1200px' }, // keeps content nicely centered on wide screens
    },
    extend: {
      boxShadow: { card: '0 8px 30px rgba(0,0,0,0.08)' },
      borderRadius: { xl: '0.875rem', '2xl': '1.25rem' },
    },
  },
  plugins: [require('@tailwindcss/forms')],
};
