import { useEffect, useRef } from 'react'

/**
 * useParticleNetwork
 * -------------------
 * Hook que dibuja y anima, sobre un <canvas>, una red sutil de puntos
 * conectados por líneas cuando están cerca entre sí (efecto "constelación /
 * circuito"), inspirado en la textura de fondo de la imagen de referencia.
 *
 * Separación de conceptos: este hook NO sabe nada de React/JSX más allá de
 * recibir una ref; toda la física (posición, velocidad, colisión con bordes,
 * distancia entre nodos) vive aquí, aislada del componente visual
 * <ParticleBackground />.
 *
 * Rendimiento:
 * - Usa requestAnimationFrame en vez de setInterval.
 * - Reduce automáticamente la densidad de partículas en pantallas pequeñas.
 * - Respeta `prefers-reduced-motion`: si el usuario lo activa, se pinta la
 *   red una sola vez, estática, sin bucle de animación.
 * - Limpia el listener de resize y cancela el frame al desmontar.
 */

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
}

const PARTICLE_COLOR = '12, 213, 244' // esyfy.cyan en formato "r, g, b"
const LINK_DISTANCE = 130 // distancia máxima (px) para dibujar una línea entre dos nodos
const BASE_SPEED = 0.12 // velocidad de deriva, deliberadamente muy lenta (ambiente, no ruido)

export function useParticleNetwork(canvasRef: React.RefObject<HTMLCanvasElement>) {
  const particlesRef = useRef<Particle[]>([])
  const frameRef = useRef<number>(0)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    // --- Configuración del lienzo según el tamaño real de la pantalla ---
    const setupCanvasSize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = window.innerWidth * dpr
      canvas.height = window.innerHeight * dpr
      canvas.style.width = `${window.innerWidth}px`
      canvas.style.height = `${window.innerHeight}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    // --- Generación inicial de partículas ---
    // Densidad proporcional al área visible, con un techo para no penalizar
    // el rendimiento en pantallas grandes.
    const createParticles = () => {
      const area = window.innerWidth * window.innerHeight
      const targetCount = Math.min(70, Math.round(area / 18000))
      particlesRef.current = Array.from({ length: targetCount }, () => ({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        vx: (Math.random() - 0.5) * BASE_SPEED,
        vy: (Math.random() - 0.5) * BASE_SPEED,
      }))
    }

    // --- Un paso de física + dibujo ---
    const draw = () => {
      const { innerWidth: w, innerHeight: h } = window
      ctx.clearRect(0, 0, w, h)

      const particles = particlesRef.current

      for (const p of particles) {
        // Deriva y rebote suave en los bordes de la pantalla
        p.x += p.vx
        p.y += p.vy
        if (p.x < 0 || p.x > w) p.vx *= -1
        if (p.y < 0 || p.y > h) p.vy *= -1

        ctx.beginPath()
        ctx.arc(p.x, p.y, 1.6, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${PARTICLE_COLOR}, 0.55)`
        ctx.fill()
      }

      // Conexiones tipo "circuito": solo entre nodos suficientemente cerca,
      // con opacidad que decae con la distancia.
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x
          const dy = particles[i].y - particles[j].y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < LINK_DISTANCE) {
            const opacity = (1 - dist / LINK_DISTANCE) * 0.18
            ctx.beginPath()
            ctx.moveTo(particles[i].x, particles[i].y)
            ctx.lineTo(particles[j].x, particles[j].y)
            ctx.strokeStyle = `rgba(${PARTICLE_COLOR}, ${opacity})`
            ctx.lineWidth = 1
            ctx.stroke()
          }
        }
      }
    }

    const animate = () => {
      draw()
      frameRef.current = requestAnimationFrame(animate)
    }

    setupCanvasSize()
    createParticles()

    if (prefersReducedMotion) {
      // Una sola pasada estática: mantenemos la atmósfera visual sin animar.
      draw()
    } else {
      animate()
    }

    // Al redimensionar, recalculamos lienzo y densidad de partículas.
    const handleResize = () => {
      setupCanvasSize()
      createParticles()
      if (prefersReducedMotion) draw()
    }
    window.addEventListener('resize', handleResize)

    return () => {
      window.removeEventListener('resize', handleResize)
      cancelAnimationFrame(frameRef.current)
    }
  }, [canvasRef])
}
