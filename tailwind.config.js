export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class', // Enable class-based dark mode
  theme: {
    extend: {
      colors: {
        madridWhite: '#ffffff',
        madridGold: '#f9c941',
        madridBlue: '#00529f',
        madridDark: '#003e7e',
        madridBlack: '#1a1a1a'
      },
      fontFamily: {
        display: ['Montserrat', 'sans-serif'],
        body: ['Open Sans', 'sans-serif']
      }
    },
  },
  plugins: [],
}