import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        green: {
          50: "#eafaf2",
          100: "#cdeed5",
          200: "#afecdf",
          300: "#8adad5",
          400: "#73d393",
          500: "#50c878",
          600: "#49b66d",
          700: "#39a855",
          800: "#2c6e42",
          900: "#225432",
        },
        light: {
          50: "#fefefe",
          100: "#fdfdfd",
          200: "#fcfcfc",
          300: "#fbfbfb",
          400: "#fafafa",
          500: "#f9f9f9",
          600: "#e3e3e3",
          700: "#b1b1b1",
          800: "#898989",
          900: "#696969",
        },
        brown: {
          50: "#f2efee",
          100: "#d5ccca",
          200: "#c1b0b0",
          300: "#a51918",
          400: "#937c75",
          500: "#785b53",
          600: "#654c3c",
          700: "#55413b",
          800: "#422e2e",
          900: "#322623",
        },
        blue: {
          50: "#e9eaed",
          100: "#abc1ec",
          200: "#999faa",
          300: "#6a7384",
          400: "#44566c",
          500: "#212a67",
          600: "#1e2041",
          700: "#171223",
          800: "#121927",
          900: "#09090e",
        },
        gray: {
          50: "#f3f3f3",
          100: "#dbdbd9",
          200: "#c6c7c6",
          300: "#ababad",
          400: "#b9b9bd",
          500: "#828584",
          600: "#767978",
          700: "#5c5e5e",
          800: "#484949",
          900: "#373837",
        },
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
