/** @type {import('tailwindcss').Config} */
module.exports = {
    presets: [require("@medusajs/ui-preset")],
    content: [
      "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
      "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
      "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
      "./node_modules/@medusajs/ui/dist/**/*.{js,jsx}"
    ],
    theme: {
      extend: {},
    },
    plugins: [],
  }