export default {
  content: ['index.html', './src/**/*.{js,jsx,ts,tsx,vue,html}'],
  theme: {
    extend: {
      fontFamily: {
        'abhaya-libre': ['Abhaya Libre', 'serif'], // Pour les titres
        'trenda': ['Trenda', 'sans-serif'],       // Pour les textes
      },
    },
  },
  plugins: [],
};
