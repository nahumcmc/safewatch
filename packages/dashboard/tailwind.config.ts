import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // SafeWatch palette
        background: '#0F172A',
        surface: '#1E293B',
        'surface-light': '#334155',
        primary: '#3B82F6',
        secondary: '#06B6D4',
        'panic-green': '#22C55E',
        'panic-yellow': '#EAB308',
        'panic-red': '#EF4444',
        'officer-online': '#10B981',
        border: '#475569',
      },
    },
  },
  plugins: [],
};

export default config;
