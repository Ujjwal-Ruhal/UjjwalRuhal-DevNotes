// What this file does: Connects Tailwind and Autoprefixer to CSS processing. Why we need it: Tailwind utility classes must be expanded before the browser sees CSS. How it connects: Vite reads this during development and builds.
export default { plugins: { tailwindcss: {}, autoprefixer: {} } }
