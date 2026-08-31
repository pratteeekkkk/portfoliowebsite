/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx}"],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        orbitron: ['Orbitron','monospace'],
        rajdhani: ['Rajdhani','sans-serif'],
        mono: ['Share Tech Mono','monospace'],
      },
      colors: { gold:'#FFE81F', saber:'#00cfff', dark:'#020409' },
    },
  },
  plugins: [],
};
