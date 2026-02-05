/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        apple: {
          red: '#A91B0D',
          light: '#D4241A',
        },
        cream: {
          DEFAULT: '#F9F7F2',
          light: '#FFFFFF',
        },
        leaf: {
          DEFAULT: '#4A5D23',
          dark: '#3A4A1A',
          light: '#5A6D2F',
        },
      },
      fontFamily: {
        serif: ['Georgia', 'Times New Roman', 'Times', 'serif'],
        sans: ['-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(135deg, rgba(169, 27, 13, 0.1) 0%, rgba(74, 93, 35, 0.05) 50%, rgba(249, 247, 242, 0.9) 100%)',
      },
    },
  },
  plugins: [],
}
