import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        void: '#07090D',
        panel: '#11151E',
        line: '#17324a',
        neon: '#38BDF8',
        ink: '#F3F7FB',
      },
      fontFamily: {
        mono: ['"IBM Plex Mono"', '"SFMono-Regular"', 'Consolas', 'monospace'],
        display: ['"Space Mono"', '"IBM Plex Mono"', 'monospace'],
      },
      boxShadow: {
        neon: '0 0 34px rgba(34, 184, 255, 0.18)',
      },
    },
  },
  plugins: [],
} satisfies Config;
