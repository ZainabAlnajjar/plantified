/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#346E3C",
        "primary-hover": "#285A2E",
        "primary-8": "#346E3C14",
        "primary-12": "#346E3C1F",

        background: "#FCF7F2",
        "background-secondary": "#39BB4B14",

        "on-surface": "#1F1F1FE0",
        "on-surface-secondary": "#1F1F1FA8",
        "on-surface-tertairy": "#FFFFFFA8",

        br: "#00000014",

        label: "#1F1F1F80",
        "label-value": "#1F1F1FCC",
        icon: "#1F1F1FCC",
        text: "#2B2B2B",
      },
    },
  },
  plugins: [],
};