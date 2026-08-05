/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#605BFF",
          50: "#F0EFFF",
          100: "#E1E0FF",
          200: "#C3C1FF",
          300: "#A7A3FF",
          400: "#8B85FF",
          500: "#605BFF",
          600: "#4B46E0",
          700: "#3934B8",
        },
        surface: {
          DEFAULT: "#FAFAFB",
          card: "#FFFFFF",
          border: "#EEF0F5",
        },
        ink: {
          900: "#1E1E2D",
          700: "#3B3B4F",
          500: "#6B6B80",
          400: "#92929D",
          300: "#C4C4D0",
        },
        success: { bg: "#E5F8ED", text: "#1BA25B", DEFAULT: "#3AC97C" },
        warning: { bg: "#FBE8D5", text: "#EE9535", DEFAULT: "#FFC632" },
        danger:  { bg: "#FBE9EA", text: "#F16A6F", DEFAULT: "#FF6B72" },
        info:    { bg: "#EFF5FF", text: "#5B93FF", DEFAULT: "#5B93FF" },
        accentYellow: { bg: "#FFF7E1", DEFAULT: "#FFC632" },
        accentOrange: { bg: "#FFF4F1", DEFAULT: "#FF8F6B" },
        accentPurple: { bg: "#F0EFFF", DEFAULT: "#ADAAFF" },
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 4px 24px rgba(30, 30, 45, 0.04)",
        soft: "0 8px 30px rgba(96, 91, 255, 0.08)",
        pop: "0 12px 40px rgba(30, 30, 45, 0.12)",
      },
      borderRadius: {
        xl: "14px",
        "2xl": "20px",
        "3xl": "26px",
      },
    },
  },
  plugins: [],
}

