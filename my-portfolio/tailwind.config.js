/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'Helvetica Neue', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
        'apple-system': [
          '-apple-system',
          'BlinkMacSystemFont',
          'Segoe UI',
          'Roboto',
          'Oxygen',
          'Ubuntu',
          'Cantarell',
          'Fira Sans',
          'Droid Sans',
          'Helvetica Neue',
          'sans-serif',
        ],
      },
      colors: {
        'apple-orange-start': '#F97316', // Slightly darker orange for the base (used in text/buttons)
        'apple-orange-end': '#FB923C',   // Lighter orange for the highlight (used in text/buttons)
        'apple-orange-mid': '#EA580C',   // A mid-tone for more depth (used in text/buttons)

        // Custom orange shades for the background gradient
        'bg-orange-dark': '#8c3a03', // Deep, rich dark orange for the edges
        'bg-orange-mid': '#e26b00',  // Milder orange for the middle transition
        'bg-orange-light': '#ff9500', // Bright, vibrant orange for the center glow
        'bg-orange-lighter': '#ffaa00', // Even brighter for the very core
        'bg-orange-extradark': '#5e2702', // Extra dark for the very top/bottom
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        // Define the specific radial gradient for the hero section
        'hero-gradient-orange': 'radial-gradient(ellipse at center, var(--tw-gradient-stops))',
        'hero-radial-orange': 'radial-gradient(ellipse at center, var(--tw-gradient-stops))',
      },
      animation: {
        wave: 'wave 2s infinite',
      },
      keyframes: {
        wave: {
          '0%, 100%': { transform: 'rotate(0deg)' },
          '15%': { transform: 'rotate(14deg)' },
          '30%': { transform: 'rotate(-8deg)' },
          '45%': { transform: 'rotate(14deg)' },
          '60%': { transform: 'rotate(-4deg)' },
          '75%': { transform: 'rotate(10deg)' },
        }
      },
    },
  },
  plugins: [],
}