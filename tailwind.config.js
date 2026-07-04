/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#ffffff',
        foreground: '#172b4d', // Confluence dark text
        primary: '#0c66e4', // Confluence blue
        'primary-hover': '#0052cc',
        border: '#091E4224', // Subtle border
        muted: '#F1F2F4', // Light gray background
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
}
