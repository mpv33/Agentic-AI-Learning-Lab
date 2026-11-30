/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"IBM Plex Sans"', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
      },
      colors: {
        ink: {
          950: '#0b1220',
          900: '#111827',
          800: '#1c2536',
        },
        accent: {
          DEFAULT: '#0f766e',
          fg: '#ccfbf1',
        },
      },
    },
  },
  plugins: [],
};
