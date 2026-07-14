import { iconByChannel } from '../assets/icons/BrandIcons'
import type { ContactLink } from '../types'

interface LinkCardProps {
  link: ContactLink
}

/**
 * LinkCard
 * --------
 * Renderiza una única tarjeta del Bento Grid a partir de un <ContactLink>.
 * No conoce la lista completa de enlaces (eso vive en <BentoGrid />): solo
 * sabe pintar UN enlace, lo que la hace fácilmente reutilizable y testeable.
 *
 * `target="_blank"` + `rel="noopener noreferrer"` en todos los enlaces
 * externos por seguridad; mailto: y wa.me funcionan igual en pestaña nueva.
 */
export function LinkCard({ link }: LinkCardProps) {
  const Icon = iconByChannel[link.id]
  const isFeatured = link.size === 'featured'

  return (
    <a
      href={link.href}
      target="_blank"
      rel="noopener noreferrer"
      className={[
        'group relative flex flex-col justify-between overflow-hidden rounded-2xl',
        'border border-esyfy-cyan/10 bg-esyfy-abyss/60 backdrop-blur-sm',
        'shadow-node transition-all duration-300 ease-out',
        'hover:-translate-y-0.5 hover:border-esyfy-cyan/40 hover:shadow-node-hover',
        'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-esyfy-cyan',
        isFeatured ? 'col-span-2 row-span-2 p-6 sm:p-7' : 'col-span-1 p-5',
      ].join(' ')}
    >
      {/* Resplandor ambiental que aparece al pasar el cursor, como si la
          tarjeta "energizara" el trazo de circuito que la conecta. */}
      <span className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-esyfy-cyan/0 blur-2xl transition-colors duration-500 group-hover:bg-esyfy-cyan/20" />

      <div className="flex items-start justify-between">
        <span className="font-mono text-[10px] tracking-[0.2em] text-esyfy-mist">
          {link.tag}
        </span>
        <span
          className={[
            'flex items-center justify-center rounded-full border border-esyfy-cyan/20 bg-esyfy-void/80 text-esyfy-cyan',
            'transition-transform duration-300 group-hover:scale-110 group-hover:border-esyfy-cyan/50',
            isFeatured ? 'h-11 w-11 p-2.5' : 'h-9 w-9 p-2',
          ].join(' ')}
        >
          <Icon className="h-full w-full" />
        </span>
      </div>

      <div className="mt-6">
        <p
          className={[
            'font-sans font-semibold text-esyfy-ice',
            isFeatured ? 'text-xl sm:text-2xl' : 'text-base',
          ].join(' ')}
        >
          {link.label}
        </p>
        <p className="mt-1 text-xs text-esyfy-mist sm:text-sm">{link.description}</p>
      </div>
    </a>
  )
}
