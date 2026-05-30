export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        mocha: '#3B2E2A',
        beige: '#E9D7C0',
        gold: '#D4AF37',
        coffee: '#251815',
        cream: '#FAF5EE'
      },
      boxShadow: {
        soft: '0 28px 60px rgba(0, 0, 0, 0.18)',
        glow: '0 0 45px rgba(212, 175, 55, 0.14)'
      }
    }
  },
  plugins: [],
};
