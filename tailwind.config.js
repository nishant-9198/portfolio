// tailwind.config.js
/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class', // Enable dark mode based on 'dark' class on <html> tag
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        inter: ['Inter', 'sans-serif'],
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: 0 },
          '100%': { opacity: 1 },
        },
        'bounce-subtle': {
          '0%, 100%': {
            transform: 'translateY(0)',
            animationTimingFunction: 'cubic-bezier(0.8,0,1,1)',
          },
          '50%': {
            transform: 'translateY(-5px)',
            animationTimingFunction: 'cubic-bezier(0,0,0.2,1)',
          },
        },
        // Fade-in and slide-up for section reveals
        'fade-in-up': {
          '0%': {
            opacity: '0',
            transform: 'translateY(20px)',
          },
          '100%': {
            opacity: '1',
            transform: 'translateY(0)',
          },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        // 🔥 NEW: Floating animation for cards
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
      animation: {
        fadeIn: 'fadeIn 0.5s ease-out forwards',
        'bounce-subtle': 'bounce-subtle 3s infinite',
        'fade-in-up': 'fade-in-up 0.6s ease-out forwards',
        'fade-in': 'fade-in 0.5s ease-out forwards',
        // 🔥 NEW: Float utility
        float: 'float 6s ease-in-out infinite',
      },
      // Custom boxShadow for 3D hover effect
      boxShadow: {
        '3d-hover': '8px 8px 0px rgba(60, 100, 255, 0.4), -8px -8px 0px rgba(100, 60, 255, 0.4)',
        '3d-hover-sm': '4px 4px 0px rgba(60, 100, 255, 0.4), -4px -4px 0px rgba(100, 60, 255, 0.4)',
      },
    },
  },
  plugins: [],
}
