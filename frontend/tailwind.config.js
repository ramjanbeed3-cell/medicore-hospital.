/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#16242B",
        slate: "#6B7A80",
        canvas: "#F6F8F7",
        panel: "#FFFFFF",
        navy: {
          DEFAULT: "#0F3B4D",
          dark: "#0A2833",
          light: "#1B5468",
        },
        mint: {
          DEFAULT: "#4FB8A6",
          light: "#DCF2ED",
        },
        coral: {
          DEFAULT: "#F2665E",
          light: "#FDE7E5",
        },
        amber: {
          DEFAULT: "#E0A639",
          light: "#FBF0DC",
        },
      },
      fontFamily: {
        display: ["Fraunces", "serif"],
        body: ["Inter", "sans-serif"],
        mono: ["IBM Plex Mono", "monospace"],
      },
      borderRadius: {
        card: "10px",
      },
      keyframes: {
        "pulse-dot": {
          "0%, 100%": { opacity: 1 },
          "50%": { opacity: 0.35 },
        },
      },
      animation: {
        "pulse-dot": "pulse-dot 1.8s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
