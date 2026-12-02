// Configuración de Tailwind (CDN) compartida por todas las páginas.
// Se carga justo después de https://cdn.tailwindcss.com
tailwind.config = {
  theme: {
    extend: {
      fontFamily: {
        marker: ['Caveat', 'cursive'],          // títulos tipo marcador
        hand: ['"Patrick Hand"', 'cursive'],    // notas escritas a mano
        body: ['"DM Sans"', 'sans-serif'],      // texto de lectura
      },
      colors: {
        paper: '#EBEBD8',  // papel (fondo)
        sage: '#9BA685',   // salvia
        olive: '#637545',  // oliva
        deep: '#455230',   // oliva oscuro
        ink: '#1f2416',    // tinta de marcador
        card: '#f6f6ea',   // papel claro
      },
    },
  },
};
