/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#2E1F26',
        surface: '#3A2931',
        card: '#4A343D',
        textPrimary: '#F3E7DE',
        textSecondary: '#D4B6A2',
        accent: '#C87740',
        accentSoft: '#E7B18A',
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(200, 119, 64, 0.2), 0 24px 80px rgba(200, 119, 64, 0.16)',
      },
      backgroundImage: {
        accent: 'linear-gradient(135deg, #C87740, #E7B18A, #B96234)',
        radial:
          'radial-gradient(circle at top, rgba(200, 119, 64, 0.28), transparent 38%), radial-gradient(circle at bottom right, rgba(231, 177, 138, 0.16), transparent 34%)',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
