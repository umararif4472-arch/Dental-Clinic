/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ivory: "#FBF7F0",
        sage: "#EFF3EE",
        ink: "#1E2A28",
        primary: {
          50: "#EAF2F0",
          100: "#CFE3DE",
          400: "#2A7A6C",
          500: "#1F6F63",
          600: "#16423C",
          700: "#0F2E2A",
        },
        coral: {
          400: "#FF9478",
          500: "#FF7A59",
          600: "#F0603D",
        },
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        heading: ["Fraunces", "serif"],
      },
      borderRadius: {
        xl: "1rem",
        "2xl": "1.5rem",
      },
      keyframes: {
        fadeInUp: {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        dropIn: {
          "0%": { opacity: "0", transform: "translateY(-8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-in-up": "fadeInUp 0.6s ease-out forwards",
        "drop-in": "dropIn 0.25s ease-out forwards",
      },
    },
  },
  plugins: [],
}