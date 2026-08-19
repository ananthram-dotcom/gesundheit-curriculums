/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        vintage: {
          canvas: '#FFFFFF',
          charcoal: '#18181B',
          card: '#FAF7F2',
          paper: '#F4EFE6',
          sepia: '#9E6B41',
          sepiaDark: '#664223',
          red: '#C94A29',
          amber: '#D97706',
          darkroom: '#2A1F1D',
          filmDark: '#1A1817',
          border: '#E4DDD3'
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"Courier Prime"', 'Courier', 'monospace']
      },
      boxShadow: {
        'polaroid': '0 10px 25px -5px rgba(24, 24, 27, 0.1), 0 8px 10px -6px rgba(24, 24, 27, 0.05)',
        'vintage-card': '0 4px 20px -2px rgba(158, 107, 65, 0.08), 0 2px 6px -1px rgba(0, 0, 0, 0.04)',
        'darkroom-glow': '0 0 20px rgba(201, 74, 41, 0.35)'
      },
      backgroundImage: {
        'film-strip': 'repeating-linear-gradient(90deg, #18181B 0px, #18181B 20px, transparent 20px, transparent 28px)',
        'viewfinder-grid': 'linear-gradient(to right, rgba(24, 24, 27, 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(24, 24, 27, 0.05) 1px, transparent 1px)'
      }
    },
  },
  plugins: [],
}
