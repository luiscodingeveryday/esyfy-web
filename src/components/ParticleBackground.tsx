import { useRef } from 'react'
import { useParticleNetwork } from '../hooks/useParticleNetwork'

/**
 * ParticleBackground
 * -------------------
 * Componente puramente de presentación: crea el <canvas> y delega toda
 * la lógica de animación al hook `useParticleNetwork`. Se posiciona fijo
 * detrás de todo el contenido (z-0) y no captura eventos de puntero
 * (pointer-events-none) para no interferir con los enlaces.
 */
export function ParticleBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  useParticleNetwork(canvasRef)

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-screen w-screen"
    />
  )
}
