/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}", // Esto le dice a Tailwind dónde buscar tus clases
  ],
  theme: {
    extend: {
      // Aquí podrías añadir keyframes manuales si no usaras el plugin
    },
  },
  plugins: [
    require("tailwindcss-animate"), // <--- ESTA ES LA LÍNEA CRÍTICA
  ],
}