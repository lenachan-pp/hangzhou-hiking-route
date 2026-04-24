import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        tea: {
          50: "#f6f8ee",
          100: "#e8edd5",
          200: "#cfdcb1",
          300: "#a9c582",
          400: "#7ea759",
          500: "#5f8b43",
          600: "#466d32",
          700: "#39572b",
          800: "#304626",
          900: "#293c23"
        },
        rice: "#fbf7ea",
        sand: "#e6d6b8",
        ink: "#1e3328",
        creek: "#8fb8a5"
      },
      boxShadow: {
        soft: "0 24px 60px rgba(50, 84, 56, 0.14)",
        card: "0 18px 45px rgba(48, 70, 38, 0.11)"
      },
      fontFamily: {
        sans: [
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "sans-serif"
        ],
        serif: ["Noto Serif SC", "Songti SC", "STSong", "serif"]
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(18px)" },
          "100%": { opacity: "1", transform: "translateY(0)" }
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" }
        },
        draw: {
          "0%": { strokeDashoffset: "620" },
          "100%": { strokeDashoffset: "0" }
        }
      },
      animation: {
        "fade-up": "fade-up 720ms ease both",
        float: "float 5s ease-in-out infinite",
        draw: "draw 2.4s ease both"
      }
    }
  },
  plugins: []
};

export default config;
