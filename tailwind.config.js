/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Paleta extraída directamente del logo de ESYFY y de la imagen de
        // referencia (muestreo de píxeles). Se centraliza aquí para que
        // ningún componente use valores hex "mágicos" sueltos.
        esyfy: {
          void: '#04080c',     // negro base de fondo, casi absoluto
          abyss: '#001824',    // navy profundo, fondo de tarjetas
          glow: '#002b3a',     // navy medio, centro del degradado radial
          cyan: '#0cd5f4',     // cian principal (idéntico al de la referencia)
          spark: '#01e4fc',    // cian del logo, para brillos y glows puntuales
          teal: '#189b91',     // verde azulado del wordmark "software"
          ice: '#eaf7fa',      // texto principal, casi blanco con tinte frío
          mist: '#5c7c86',     // texto secundario / labels apagados
        },
      },
      fontFamily: {
        // Display: usada con moderación (título del header, eyebrow labels)
        display: ['"Orbitron"', 'sans-serif'],
        // Cuerpo: geométrica, legible, con carácter técnico sutil
        sans: ['"Space Grotesk"', 'sans-serif'],
        // Monoespaciada: etiquetas de sistema, coordenadas, captions
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        node: '0 0 0 1px rgba(12,213,244,0.15), 0 0 24px -4px rgba(12,213,244,0.25)',
        'node-hover': '0 0 0 1px rgba(12,213,244,0.45), 0 0 40px -2px rgba(12,213,244,0.45)',
      },
      keyframes: {
        // Simula un pulso de corriente recorriendo una traza de circuito:
        // un segmento corto de trazo brillante que "viaja" a lo largo del
        // path animando el desplazamiento del patrón de guiones.
        traceFlow: {
          '0%': { strokeDashoffset: '240' },
          '100%': { strokeDashoffset: '0' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-6px)' },
        },
      },
      animation: {
        'trace-flow': 'traceFlow 3.6s linear infinite',
        'float-slow': 'floatSlow 6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
