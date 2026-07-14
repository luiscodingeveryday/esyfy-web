import { contactLinks } from '../config/links.config'
import { CircuitTrace } from './CircuitTrace'
import { LinkCard } from './LinkCard'

/**
 * BentoGrid
 * ---------
 * Único punto donde se recorre `contactLinks` (config/links.config.ts) y se
 * proyecta a UI. Si mañana agregas un sexto canal en el config, aparece
 * aquí automáticamente sin tocar este componente (DRY real, no solo de
 * nombre).
 *
 * Grid de 2 columnas: WhatsApp ocupa 2x2 (canal prioritario del negocio),
 * el resto ocupa 1x1. En pantallas grandes se limita el ancho para que el
 * grid conserve proporción de "tarjeta de bolsillo" en vez de estirarse.
 */
export function BentoGrid() {
  return (
    <section className="relative mx-auto mt-10 w-full max-w-md px-6 pb-16 sm:mt-14">
      <div className="pointer-events-none absolute inset-x-6 -top-6 h-16 sm:-top-10">
        <CircuitTrace />
      </div>
      <div className="relative grid grid-cols-2 gap-3.5 sm:gap-4">
        {contactLinks.map((link) => (
          <LinkCard key={link.id} link={link} />
        ))}
      </div>
    </section>
  )
}
