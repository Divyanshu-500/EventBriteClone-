/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#d1410c',
          50: '#fff5f2',
          100: '#ffe8e0',
          200: '#ffc9b5',
          300: '#ffa080',
          400: '#ff6b40',
          500: '#d1410c',
          600: '#b83509',
          700: '#932a07',
          800: '#6e1f05',
          900: '#4a1503',
        },
        orange: {
          eb: '#f05537',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
