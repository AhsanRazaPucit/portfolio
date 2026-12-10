/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx,mdx}",
    "./components/**/*.{js,jsx,ts,tsx,mdx}",
  ],
  theme: {
    // Semantic tokens only — components never use raw hex.
    extend: {
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "var(--font-sans)", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      colors: {
        ink: {
          DEFAULT: "#0a0b0d", // page
          raised: "#121316", // panels
          high: "#17191d", // hover / higher surfaces
        },
        paper: {
          DEFAULT: "#ece9e2", // primary text (warm off-white)
          dim: "#a6a39b", // secondary text
          faint: "#8b887f", // tertiary / mono labels (>=4.5:1 on ink)
        },
        gold: {
          DEFAULT: "#f0b429", // the single signal accent
          deep: "#c8891f",
        },
        ok: "#5fb47f", // status only
        line: "rgba(240,238,230,0.10)",
        "line-strong": "rgba(240,238,230,0.17)",
      },
      keyframes: {
        enter: {
          from: { opacity: "0", transform: "translateY(12px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        blink: {
          "0%, 49%": { opacity: "1" },
          "50%, 100%": { opacity: "0" },
        },
      },
      animation: {
        enter: "enter 0.6s cubic-bezier(0.23,1,0.32,1) both",
        blink: "blink 1.1s step-end infinite",
      },
    },
  },
  plugins: [],
};
