/** @type {import('tailwindcss').Config} */

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
    },
    extend: {
      colors: {
        industrial: {
          dark: '#1B1F23',
          card: '#242830',
          border: '#2D3748',
          surface: '#2A2E35',
        },
        amber: {
          primary: '#F59E0B',
          light: '#FBBF24',
          dark: '#D97706',
        },
        status: {
          green: '#10B981',
          blue: '#3B82F6',
          red: '#EF4444',
          orange: '#F97316',
          gray: '#6B7280',
        },
      },
      fontFamily: {
        mono: ['"JetBrains Mono"', 'monospace'],
        sans: ['"Noto Sans SC"', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
