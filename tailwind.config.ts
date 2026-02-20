import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ann: {
          blue: {
            DEFAULT: "#003366",
            dark: "#001f3f",
            light: "#0055a4",
          },
          red: {
            DEFAULT: "#c41e3a",
            dark: "#9a1830",
            light: "#e63950",
          },
        },
      },
      fontFamily: {
        sans: ["var(--font-noto-sans)", '"Noto Sans"', "Lotus", "sans-serif"],
        display: ["var(--font-noto-sans)", '"Noto Sans"', "Lotus", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
