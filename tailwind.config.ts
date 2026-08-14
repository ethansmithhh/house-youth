import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        void: "#0A0A0C",
        panel: "#151518",
        "panel-2": "#1D1D22",
        line: "#2A2A31",
        ink: "#F4F2EC",
        "ink-dim": "#9A9AA3",
        "ink-faint": "#5D5D66",
        volt: "#D6FF3F",
        signal: "#33E1FF",
        ember: "#FF5C3F",
        gold: "#F4C43D",
        silver: "#C9CDD6",
        bronze: "#D98A4C",
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      boxShadow: {
        volt: "0 0 40px -8px rgba(214,255,63,0.45)",
        signal: "0 0 40px -8px rgba(51,225,255,0.4)",
        gold: "0 0 60px -10px rgba(244,196,61,0.55)",
      },
      backgroundImage: {
        "grid-fade":
          "linear-gradient(to bottom, rgba(10,10,12,0) 0%, #0A0A0C 85%), repeating-linear-gradient(0deg, rgba(255,255,255,0.035) 0px, rgba(255,255,255,0.035) 1px, transparent 1px, transparent 40px), repeating-linear-gradient(90deg, rgba(255,255,255,0.035) 0px, rgba(255,255,255,0.035) 1px, transparent 1px, transparent 40px)",
      },
      keyframes: {
        "pulse-dot": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.35" },
        },
        rise: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      animation: {
        "pulse-dot": "pulse-dot 1.6s ease-in-out infinite",
        rise: "rise 0.6s cubic-bezier(0.16,1,0.3,1) both",
        shimmer: "shimmer 2.5s linear infinite",
      },
    },
  },
  plugins: [
    function ({ addUtilities }: any) {
      addUtilities({
        ".clip-hud": {
          clipPath:
            "polygon(0 0, 100% 0, 100% calc(100% - 16px), calc(100% - 16px) 100%, 0 100%)",
        },
        ".clip-hud-sm": {
          clipPath:
            "polygon(0 0, 100% 0, 100% calc(100% - 8px), calc(100% - 8px) 100%, 0 100%)",
        },
        ".clip-tag": {
          clipPath: "polygon(10px 0, 100% 0, 100% 100%, 0 100%, 0 10px)",
        },
      });
    },
  ],
};
export default config;
