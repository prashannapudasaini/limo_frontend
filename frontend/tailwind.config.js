/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        luxury: {
        // Values live in src/index.css as RGB channels (:root = public site, .admin-theme = admin panel)
        bg: "rgb(var(--lx-bg) / <alpha-value>)",
        surface: "rgb(var(--lx-surface) / <alpha-value>)",
        card: "rgb(var(--lx-card) / <alpha-value>)",
        elevated: "rgb(var(--lx-elevated) / <alpha-value>)",
        border: "rgb(var(--lx-border) / <alpha-value>)",
        borderLight: "rgb(var(--lx-border-light) / <alpha-value>)",
        gold: "rgb(var(--lx-gold) / <alpha-value>)",
        goldHover: "rgb(var(--lx-gold-hover) / <alpha-value>)",
        goldLight: "rgb(var(--lx-gold-light) / <alpha-value>)",
        ivory: "rgb(var(--lx-ivory) / <alpha-value>)",
        lightBg: "rgb(var(--lx-light-bg) / <alpha-value>)",
        white: "rgb(var(--lx-white) / <alpha-value>)",
        textDark: "rgb(var(--lx-text-dark) / <alpha-value>)",
        textPrimary: "rgb(var(--lx-text-primary) / <alpha-value>)",
        textSecondary: "rgb(var(--lx-text-secondary) / <alpha-value>)",
        textMuted: "rgb(var(--lx-text-muted) / <alpha-value>)",
        goldMuted: "var(--lx-gold-muted)",
      }
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Playfair Display', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'Inter', 'Manrope', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
      },
      boxShadow: {
        'luxury': '0 20px 40px -15px rgba(0, 0, 0, 0.7)',
        'luxury-gold': '0 10px 30px -10px rgba(197, 164, 109, 0.35)',
        'luxury-glow': '0 0 25px rgba(197, 164, 109, 0.25)',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out forwards',
        'pulse-subtle': 'pulseSubtle 3s infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        pulseSubtle: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.85' },
        }
      }
    },
  },
  plugins: [],
}
