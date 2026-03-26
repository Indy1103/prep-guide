import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        blush: "#f7d6dc",
        rosewood: "#934252",
        ink: "#524a4e",
        mist: "#f8f4f3",
        line: "#eadadd"
      },
      boxShadow: {
        bloom: "0 30px 70px -36px rgba(147, 66, 82, 0.45)"
      },
      maxWidth: {
        reading: "54rem"
      }
    }
  },
  plugins: []
};

export default config;
