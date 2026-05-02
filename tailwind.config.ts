import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: '#FDF8F5',
        foreground: '#1A1A2E',
        primary: {
          50: '#FFF7ED',
          100: '#FFEDD5',
          200: '#FEDDAB',
          300: '#FCC982',
          400: '#FB9D4D',
          500: '#FF8C42',
          600: '#F07C2A',
          700: '#C85A1A',
          800: '#9C4615',
          900: '#7A350D',
        },
        success: '#10B981',
        warning: '#FBBF24',
        card: '#FFFFFF',
        'card-foreground': '#1A1A2E',
      },
      animation: {
        'splash-fade': 'splashFade 0.8s ease-out forwards',
        'splash-scale': 'splashScale 0.6s ease-out forwards',
        'pulse-subtle': 'pulseSubtle 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'slide-up': 'slideUp 0.4s ease-out',
        'bounce-in': 'bounceIn 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55)',
        'success-pop': 'successPop 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)',
      },
      keyframes: {
        splashFade: {
          from: { opacity: '1' },
          to: { opacity: '0' },
        },
        splashScale: {
          from: { transform: 'scale(1)', opacity: '1' },
          to: { transform: 'scale(1.1)', opacity: '0' },
        },
        pulseSubtle: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.8' },
        },
        slideUp: {
          from: { transform: 'translateY(100%)', opacity: '0' },
          to: { transform: 'translateY(0)', opacity: '1' },
        },
        bounceIn: {
          '0%': { transform: 'scale(0.3)', opacity: '0' },
          '50%': { opacity: '1' },
          '100%': { transform: 'scale(1)' },
        },
        successPop: {
          '0%': { transform: 'scale(0)', opacity: '0' },
          '50%': { transform: 'scale(1.1)' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}

export default config
