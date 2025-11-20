/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      // Define custom typography based on requirements
      fontSize: {
        'body-medium': ['16px', {
          lineHeight: '24px', // 1.5x line-height
          fontWeight: '500', // Medium
        }],
        'body-large': ['18px', {
          lineHeight: '27px', // 1.5x line-height
          fontWeight: '500', // Medium
        }],
        'heading-medium': ['26px', {
          lineHeight: '36px', // Approx 1.4x line-height
          fontWeight: '600', // Semi-bold
        }],
      },
      fontFamily: {
        // Ensure Inter is the default font
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        'button-orange': '#FF7A00',
        'button-hover': '#e66e00',
      }
    },
  },
  plugins: [],
}