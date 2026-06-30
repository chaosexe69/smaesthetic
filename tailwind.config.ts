import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#FAF8F5",
        foreground: "#2B2B2B",
        primary: {
          DEFAULT: "#5C8374",
          50: "#EFF5F2",
          100: "#D9E8DF",
          200: "#B8D1C3",
          300: "#8FB5A1",
          400: "#6C9B83",
          500: "#5C8374",
          600: "#4B6D60",
          700: "#3B584D",
          800: "#2D453C",
          900: "#1F3029",
          950: "#141F1B",
        },
        accent: {
          DEFAULT: "#C9A66B",
          50: "#F8F2E6",
          100: "#F0E3C9",
          200: "#E3CAA0",
          300: "#D4AF77",
          400: "#C9A66B",
          500: "#BE9A5A",
          600: "#A88445",
          700: "#8A6935",
          800: "#6F5228",
          900: "#543D1E",
          950: "#372711",
        },
        muted: {
          DEFAULT: "#EFEAE3",
          50: "#F7F5F0",
          100: "#EFEAE3",
          200: "#E2D9CC",
          300: "#D0C3B0",
          400: "#BBA994",
          500: "#A8917A",
          600: "#947A62",
          700: "#7B644F",
          800: "#665141",
          900: "#554338",
          950: "#2F251D",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      fontSize: {
        "display-xl": ["4.5rem", { lineHeight: "1.1", letterSpacing: "-0.02em" }],
        "display-lg": ["3.5rem", { lineHeight: "1.15", letterSpacing: "-0.02em" }],
        "display-md": ["2.5rem", { lineHeight: "1.2", letterSpacing: "-0.01em" }],
        "display-sm": ["2rem", { lineHeight: "1.25", letterSpacing: "-0.01em" }],
      },
      boxShadow: {
        soft: "0 2px 15px -3px rgba(0, 0, 0, 0.05), 0 4px 6px -4px rgba(0, 0, 0, 0.03)",
        "soft-lg": "0 10px 40px -10px rgba(0, 0, 0, 0.06), 0 2px 10px -4px rgba(0, 0, 0, 0.03)",
        "soft-xl": "0 20px 60px -15px rgba(0, 0, 0, 0.08)",
      },
      maxWidth: {
        container: "1280px",
      },
      spacing: {
        section: "6rem",
        "section-lg": "8rem",
      },
    },
  },
  plugins: [],
};

export default config;
