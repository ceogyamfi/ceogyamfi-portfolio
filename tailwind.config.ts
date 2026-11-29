import type { Config } from "tailwindcss";
import typography from "@tailwindcss/typography";

const config: Config = {
  content: ["./src/components/**/*.{ts,tsx}", "./src/app/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        canvas: "#fafafa",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      maxWidth: {
        site: "1160px",
      },
      letterSpacing: {
        display: "-0.055em",
        heading: "-0.04em",
        label: "0.11em",
      },
      boxShadow: {
        card: "0 1px 2px rgba(24,24,27,0.04)",
        lift: "0 12px 32px -12px rgba(24,24,27,0.18)",
        float: "0 10px 30px -10px rgba(24,24,27,0.25)",
      },
    },
  },
  plugins: [typography],
};
export default config;
