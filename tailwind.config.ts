import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        ink: "#1C2B3A",       // primary — deep charcoal navy
        paper: "#FAF9F6",     // background — warm off-white
        gold: "#B8925A",      // accent — muted gold
        sage: "#8A9A8B",      // secondary accent — sage green
        slate: "#5A6572",     // secondary text / borders
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      maxWidth: {
        content: "72rem",
      },
    },
  },
  plugins: [],
};

export default config;
