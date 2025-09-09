/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primaryy: "#1E40AF", // xanh dương
        secondaryy: "rgb(255, 99, 71)", // tomato
        danger: "hsl(0, 80%, 50%)", // đỏ hsl
      },
    },
  },
  plugins: [],
};
