/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"]
      },
      colors: {
        brand: {
          50: "#eaf4fb",
          100: "#d3e8f7",
          200: "#a7d1ef",
          500: "#0090DA",
          600: "#0075b3",
          700: "#0061A0",
          900: "#003f73"
        },
        accent: {
          green: "#A4CE4E"
        },
        surface: {
          base: "#ffffff",
          subtle: "#F5F7FA"
        },
        ink: {
          DEFAULT: "#2E2E2E",
          muted: "#4B5563"
        }
      },
      boxShadow: {
        soft: "0 18px 40px rgba(15,23,42,0.18)"
      }
    }
  },
  plugins: []
};

