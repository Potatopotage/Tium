/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
    './node_modules/lucide-react/**/*.js',
  ],
  darkMode: 'selector',
  theme: {
    extend: {
      colors: {
        'our-green': '#8ECC2C',
      },
    },
  },
  plugins: [],
};
