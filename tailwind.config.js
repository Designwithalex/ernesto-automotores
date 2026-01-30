/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#0284C7', // Azul principal (Sky-600)
          hover: '#0369A1',   // Sky-700
          active: '#0C4A6E',  // Sky-900
        },
        surface: '#FFFFFF',
        bg: '#F8FAFC',        // Slate-50
        text: {
          DEFAULT: '#0F172A', // Slate-900
          muted: '#64748B',   // Slate-500
        },
        border: '#E2E8F0',    // Slate-200
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      borderRadius: {
        card: '12px',
        input: '8px',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(-10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        }
      },
      animation: {
        fadeIn: 'fadeIn 0.2s ease-out forwards',
      }
    },
  },
  plugins: [],
};