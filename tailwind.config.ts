import type { Config } from "tailwindcss";

export default {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}", "./data/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        bg: "#FBF7F1",
        "bg-alt": "#F3EEE6",
        surface: "#FFFFFF",
        text: {
          primary: "#1B1B2F",
          secondary: "#5A5A6E",
          muted: "#8C8C9C",
        },
        accent: {
          DEFAULT: "#FF6B4A",
          hover: "#E8532F",
          soft: "#FFE8E0",
        },
        secondary: "#2E2E52",
        border: "#E7E1D6",
      },
      boxShadow: {
        sm: "0 2px 8px rgba(27, 27, 47, 0.06)",
        md: "0 8px 24px rgba(27, 27, 47, 0.08)",
        lg: "0 16px 40px rgba(27, 27, 47, 0.12)",
      },
      borderRadius: {
        card: "20px",
        pill: "999px",
      },
    },
  },
  plugins: [],
} satisfies Config;
