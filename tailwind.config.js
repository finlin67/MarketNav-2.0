export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        surface: {
          base: '#080d16',
          card: '#0e1520',
          elevated: '#141c2b',
          border: '#1e2d42',
        },
        accent: {
          primary: '#22d3ee',
          secondary: '#38bdf8',
          muted: '#0e4a5c',
          gold: '#f59e0b',
          green: '#10b981',
          red: '#ef4444',
        },
        text: {
          primary: '#f1f5f9',
          secondary: '#94a3b8',
          muted: '#475569',
          inverse: '#080d16',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      boxShadow: {
        card: '0 1px 3px rgba(0,0,0,0.4), 0 0 0 1px rgba(30,45,66,0.8)',
        'card-hover': '0 4px 16px rgba(0,0,0,0.5), 0 0 0 1px rgba(34,211,238,0.2)',
        'glow-cyan': '0 0 20px rgba(34,211,238,0.15), 0 0 40px rgba(34,211,238,0.05)',
        'glow-gold': '0 0 20px rgba(245,158,11,0.2)',
        instrument: 'inset 0 2px 8px rgba(0,0,0,0.6), 0 1px 0 rgba(255,255,255,0.05)',
      },
      borderRadius: {
        instrument: '8px',
      },
    },
  },
  plugins: [],
}
