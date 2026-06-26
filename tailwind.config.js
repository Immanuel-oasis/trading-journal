// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        'primary': '#F9F8F6',
        'sidebar': '#EEECE8',
        'secondary': '#C9A84C',
        'profit': '#4CAF82',
        'loss': '#E05C5C',
      },
    },
  },
  // Ensure Angular files are scanned
  content: ['./src/**/*.{html,ts}'],
}   