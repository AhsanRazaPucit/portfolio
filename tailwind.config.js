/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx,mdx}",
    "./components/**/*.{js,jsx,ts,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "var(--font-sans)", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      colors: {
        ink: {
          DEFAULT: "#060608", // near-pure black
          raised: "#0d0e11", // panels
          high: "#16181d", // hover / higher surfaces
        },
        paper: {
          DEFAULT: "#f3f4f6", // bright platinum text (high contrast)
          dim: "#9a9ca3", // secondary
          faint: "#6d6f77", // tertiary
        },
        // Single cool signal accent — icy cyan. No yellow, no purple.
        accent: {
          DEFAULT: "#5fd6e4",
          soft: "#9aeaf2",
          deep: "#2aa7b6",
        },
        // Secondary tone — background glows only, for cool depth.
        aura: {
          cyan: "#2fbfd4",
          steel: "#3f6bff",
        },
        ok: "#64d19a",
        line: "rgba(243,244,246,0.08)",
        "line-strong": "rgba(243,244,246,0.16)",
      },
      keyframes: {
        enter: {
          from: { opacity: "0", transform: "translateY(14px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        blink: {
          "0%, 49%": { opacity: "1" },
          "50%, 100%": { opacity: "0" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        "aura-drift": {
          "0%, 100%": { transform: "translate(0, 0) scale(1)" },
          "33%": { transform: "translate(6%, -4%) scale(1.08)" },
          "66%": { transform: "translate(-5%, 5%) scale(0.95)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
      },
      animation: {
        enter: "enter 0.6s cubic-bezier(0.23,1,0.32,1) both",
        blink: "blink 1.1s step-end infinite",
        float: "float 7s ease-in-out infinite",
        "aura-1": "aura-drift 26s ease-in-out infinite",
        "aura-2": "aura-drift 34s ease-in-out infinite reverse",
        shimmer: "shimmer 6s linear infinite",
        marquee: "marquee 36s linear infinite",
      },
    },
  },
  plugins: [],
};
