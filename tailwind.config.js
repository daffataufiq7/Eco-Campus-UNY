/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        eco: {
          forest: '#14532D',
          secondary: '#397B35',
          leaf: '#65A84C',
          lime: '#84CC16',
          soft: '#F0FDF4',
          warm: '#F8FAF7',
          text: '#173B2B',
          muted: '#64748B',
          organic: '#35874A',
          recyclable: '#D8A01C',
          special: '#C44747',
          residual: '#64727B',
        }
      },
      fontFamily: {
        heading: ['"Plus Jakarta Sans"', 'Poppins', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        'eco-card': '0 10px 30px -10px rgba(20, 83, 45, 0.08), 0 4px 12px -2px rgba(20, 83, 45, 0.04)',
        'eco-hover': '0 18px 36px -12px rgba(20, 83, 45, 0.14), 0 6px 16px -4px rgba(20, 83, 45, 0.06)',
      }
    },
  },
  plugins: [],
}
