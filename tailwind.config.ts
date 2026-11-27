import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#FFFFFF",
        mint: "#E8F7EC",
        leaf: "#2BB673",
        forest: "#0F5132",
        lime: "#C9F56B",
        ink: "#0B2A1C",
      },
      fontFamily: {
        display: ["var(--font-display)", "var(--font-thai)", "sans-serif"],
        body: ["var(--font-thai)", "var(--font-display)", "sans-serif"],
      },
      borderRadius: { blob: "3rem", pill: "999px" },
    },
  },
  plugins: [],
};
export default config;
