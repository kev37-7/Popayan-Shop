/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Tu paleta de colores urbana
        'urban-black': '#191919',       // Eerie Black
        'urban-gray': '#706C61',        // Dim Gray  
        'urban-cream': '#F8F4E3',       // Cosmic Latte
        'urban-pink': '#E5446D',        // Cerise (Dama)
        'urban-coral': '#FF8966',       // Coral (Caballero)
      },
      fontFamily: {
        'urban': ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}