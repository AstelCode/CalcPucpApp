/** @type {import('tailwindcss').Config} */
module.exports = {
  // ⚠️ IMPORTANTE: Asegúrate de que esta línea cubra TU estructura de carpetas.
  // Si usas la carpeta "app", debe decir "./app/...".
  // Si usas "src", debe decir "./src/...".
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {},
  },
  plugins: [],
};
