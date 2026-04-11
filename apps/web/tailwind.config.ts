import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/**/*.{ts,tsx}',
    '../../packages/ui/src/**/*.{ts,tsx}'
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['system-ui', 'sans-serif']
      },
      animation: {
        'bounce-short': 'bounce 0.6s ease-in-out 2',
        'shake': 'shake 0.4s ease-in-out'
      },
      keyframes: {
        shake: {
          '0%, 100%': { transform: 'translateX(0)' },
          '25%': { transform: 'translateX(-6px)' },
          '75%': { transform: 'translateX(6px)' }
        }
      }
    }
  },
  plugins: []
};

export default config;
