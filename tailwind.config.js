/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}',
    './src/main/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        'blue-950': '#0f172a',
        'blue-900': '#1e3a8a',
        'blue-800': '#1e40af',
        'blue-700': '#1d4ed8',
        'blue-600': '#2563eb',
        'blue-500': '#3b82f6',
        'blue-400': '#60a5fa',
        'blue-300': '#93c5fd',
        'blue-200': '#bfdbfe',
        'blue-100': '#dbeafe',
        'blue-50': '#eff6ff',
      },
      spacing: {
        '104': '26rem',
        '128': '32rem',
        '144': '36rem',
      },
      width: {
        '42': '10.5rem',
        '104': '26rem',
      },
      height: {
        '42': '10.5rem',
        '104': '26rem',
      },
      fontSize: {
        '2xs': '10px',
      },
      borderRadius: {
        '3xl': '1.5rem',
      },
    },
  },
  plugins: [],
}
