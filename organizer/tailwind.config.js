/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'eb-orange': '#f05537',
        'eb-purple': '#1e0a3c',
        'eb-navy': '#39364f',
        'eb-grey': '#6f7287',
        'eb-light': '#f8f7fa',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
