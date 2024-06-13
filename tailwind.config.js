/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        customRed: "#B00633",
        customRedButton: "#DA0037",
        customBlueSky: "#34B1F1",
        customBlue: "#1162DC",
        customGreen: "#2FE941",
        customPurple: "#B636BD",
        customYellow: "#C4EB29",
        customGray: "#171717",
        customGrayLight: "#444444",
        customWhite: "#EDEDED",
      },
      dropShadow: {
        yellow: "0px 0px 5px #c4eb29",
        green: "0px 0px 5px #2FE941",
        blueSky: "0px 0px 5px #1162DC",
        purple: "0px 0px 5px #B636BD",
        red: "0px 0px 2px #B00633",
        black: "0px 0px 5px #000000",
      },
    },
  },
  plugins: [],
};
