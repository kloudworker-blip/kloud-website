/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    screens: {
      '2xl': {'max': '1535px'},
      'xl': {'min': '1024px'},
      'lg': {'max': '1023px'},
      'md': {'max': '820px'},
      'sm': {'max': '639px'},
    },
    extend: {
      colors: {
        brand: {
          purple: '#7562E0',
          'purple-light': '#8976FD',
          'purple-dark': '#5A47CD',
          'purple-bg': '#F3F1FF',
          blue: '#6DCBFF',
          yellow: '#FDBA09',
          teal: '#6DEDC3',
          red: '#FF553E',
          text: '#332C5C',
          'text-mid': '#5E587A',
          'text-light': '#9A96A9',
        },
      },
      fontFamily: {
        heading: ['Poppins', 'sans-serif'],
        body: ['"Nunito Sans"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
