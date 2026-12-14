import type { Config } from 'tailwindcss';

export default {
  content: ['./src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: { extend: { colors: { accent: '#06D1EF' } } },
} satisfies Config;
