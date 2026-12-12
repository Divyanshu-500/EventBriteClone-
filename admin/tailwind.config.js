/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'Helvetica Neue', 'Arial', 'system-ui', 'sans-serif'],
      },
      colors: {
        primary: {
          DEFAULT: '#F05537',
          hover: '#d94a2d',
          light: '#fff0ed',
        },
      },
    },
  },
  plugins: [],
}
