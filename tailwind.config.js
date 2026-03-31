/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        navy: { DEFAULT: '#0a1628', mid: '#0f2040', light: '#1a3158' },
        blue: { DEFAULT: '#1d4ed8', light: '#3b82f6' },
        gold: { DEFAULT: '#c9a227', light: '#f0c040' },
        surface: { DEFAULT: '#f4f6fb', 2: '#eaecf4' },
      },
      fontFamily: {
        sans: ['"IBM Plex Sans"', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      width:      { sidebar: '260px' },
      marginLeft: { sidebar: '260px' },
      height:     { topbar: '60px'  },
    },
  },
  plugins: [],
}
