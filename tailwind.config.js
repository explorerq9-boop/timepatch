// 只用于生成 vendor/tailwind.css（见 README）
module.exports = {
  content: ['./index.html', './app.js'],
  darkMode: 'class',
  theme: { extend: { colors: {
    primary: { DEFAULT: '#86c06c', 50: '#f2f8ee', 100: '#e4f0dc', 200: '#c8e1b9', 300: '#a9d091', 400: '#86c06c', 500: '#6fa159', 600: '#5a8548', 700: '#476939', 800: '#3a5530', 900: '#31472a' },
    secondary: '#6fa159' } } }
};
