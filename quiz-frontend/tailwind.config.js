// /** @type {import('tailwindcss').Config} */
// const flowbite = require("flowbite-react/tailwind");

module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./node_modules/flowbite/**/*.js",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        'nilphyx-primary': '#0A0A0A',
        'nilphyx-secondary': '#F5F5F5',
        'nilphyx-slate-gray': '#6B6565',
        'nilphyx-burnt-umber': '#3A3535',
        'nilphyx-ashen-ochre': '#D4D1D1',
        'nilphyx-border': '#D4D1D1',
      },
      screens: {
        'custom': '1036px',
      },
    },
  },
  plugins: [
    require("flowbite/plugin"),
  ],
};
