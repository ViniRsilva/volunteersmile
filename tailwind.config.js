/** @type {import('tailwindcss').Config} */

module.exports = {
  // NOTE: Update this to include the paths to all of your component files.

  content: ["./app/**/*.{js,jsx,ts,tsx}"],

  presets: [require("nativewind/preset")],

  theme: {
    extend: {
      colors: {
        primary: {
          primary_dark: "#0C0D40",
          primary: "#214FC3", // cor secundária
          primary_light: "#E5F3FF",
          secondary_light: "#F1F3FA",
        },
        background: {
          bg_dark: "#A6AEBE",
          bg: "#F5F5F6",
          bg_light: "#FAFAFA",
        },
        feedback: {
          success_light: "#ECFDF3",
          error_light: "#FFF0F0",
          error: "#F50D0D",
          warning: "#DC7609",
          warning_light: "#FFFCF0",
        },
        buttons: {
          red_button: "#FF505075",
          blue_button: "#6CCEFF80",
        },
        infos: {
          orange_info: "#FFD5BC99",
          info_light: "#F0F8FF",
          info: "#0973DC",
          blue_info: "#004D6699",
        },
      },
    },
  },

  plugins: [],
};
