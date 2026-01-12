export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}"
  ],
  theme: {
    extend: {
      colors: {
        primary: '#FF6B35',   // vibrant orange
        secondary: '#3A86FF', // vibrant blue
        accent: '#8338EC',    // purple accent
      },
      fontFamily: {
        sans: ['Poppins', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
