import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: [
    './app/**/*.{ts,tsx}',
    './app/components/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        neon: '#39ff14',
        glass: 'rgba(20,20,20,0.85)',
      },
      boxShadow: {
        neon: '0 0 8px #39ff14',
      },
      backgroundImage: {
        grid: 'linear-gradient(90deg, rgba(60,255,120,0.05) 1px, transparent 1px), linear-gradient(rgba(60,255,120,0.05) 1px, transparent 1px)',
      },
    },
  },
  plugins: [],
};

export default config;
