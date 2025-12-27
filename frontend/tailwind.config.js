/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        dark: {
          bg: '#000000',
          sidebar: '#111111',
          elevated: '#1a1a1a',
          hover: 'rgba(255, 255, 255, 0.1)',
        },
        accent: {
          DEFAULT: '#00dae8',
          hover: '#00b8c4',
        },
      },
      textColor: {
        primary: '#ffffff',
        secondary: 'rgba(255, 255, 255, 0.7)',
        muted: 'rgba(255, 255, 255, 0.5)',
      },
      borderColor: {
        subtle: 'rgba(255, 255, 255, 0.1)',
      },
    },
  },
  plugins: [],
}
