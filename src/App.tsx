import { BentoGrid } from './components/BentoGrid'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { ParticleBackground } from './components/ParticleBackground'

/**
 * App
 * ---
 * Composición de alto nivel: fondo de partículas (z-0), y por encima el
 * contenido real (z-10) en columna: Header -> BentoGrid -> Footer.
 * No contiene lógica propia: cada pieza vive en su propio componente
 * (Separación de Conceptos).
 */
function App() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-esyfy-void">
      {/* Degradado radial fijo que da profundidad al negro base, igual que
          en la imagen de referencia (glow navy centrado, bordes casi negros) */}
      <div
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background:
            'radial-gradient(ellipse 80% 50% at 50% 0%, rgba(0,43,58,0.9) 0%, rgba(4,8,12,1) 70%)',
        }}
      />
      <ParticleBackground />

      <div className="relative z-10 flex min-h-screen flex-col">
        <Header />
        <BentoGrid />
        <div className="mt-auto">
          <Footer />
        </div>
      </div>
    </div>
  )
}

export default App
