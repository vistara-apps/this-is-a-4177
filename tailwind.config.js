/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "hsl(250 70% 55%)",
        accent: "hsl(180 80% 50%)",
        bg: "hsl(230 20% 15%)",
        surface: "hsl(230 20% 20%)",
        border: "hsl(230 20% 30%)",
        muted: "hsl(230 20% 40%)",
      },
      fontSize: {
        'display': ['1.5rem', { lineHeight: '2rem', fontWeight: '700' }],
        'body': ['1rem', { lineHeight: '1.5rem', fontWeight: '500' }],
      },
      borderRadius: {
        'sm': '4px',
        'md': '8px',
        'lg': '12px',
      },
      spacing: {
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
      },
      boxShadow: {
        'card': '0 4px 12px hsla(0,0%,0%,0.2)',
      },
      animation: {
        'pulse-glow': 'pulse 2s infinite',
        'bounce-subtle': 'bounce 1s infinite',
      }
    },
  },
  plugins: [],
}