// What this file does: Tells Tailwind where classes live and defines the app palette. Why we need it: Unused CSS can be removed and colors stay consistent. How it connects: postcss.config.js runs Tailwind on src/styles.css.
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: { extend: { colors: { ink: '#0d1117', panel: '#151b23', accent: '#2fbe83' } } },
  plugins: [],
}
