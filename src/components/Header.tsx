import logo from '../assets/logo.png'
import { siteConfig } from '../config/site.config'

/**
 * Header
 * ------
 * Bloque centrado con el logo sobre una placa negra circular (para que el
 * fondo transparente del PNG se lea con contraste consistente en cualquier
 * fondo), la etiqueta de sistema, el nombre de marca y el tagline.
 */
export function Header() {
  return (
    <header className="flex flex-col items-center gap-5 px-6 pt-16 text-center sm:pt-20">
      {/* Placa negra circular detrás del logo: asegura contraste fijo,
          sin depender del fondo de la página (que tiene un degradado). */}
      <div className="relative flex h-28 w-28 items-center justify-center rounded-full bg-esyfy-void shadow-node sm:h-32 sm:w-32 animate-float-slow">
        <div className="absolute inset-0 rounded-full ring-1 ring-esyfy-cyan/25" />
        <img
          src={logo}
          alt="ESYFY Software"
          className="h-20 w-20 object-contain sm:h-24 sm:w-24"
        />
      </div>

      <p className="font-mono text-[11px] tracking-[0.35em] text-esyfy-mist">
        {siteConfig.eyebrow}
      </p>

      <h1 className="font-display text-2xl tracking-wide text-esyfy-ice sm:text-3xl">
        {siteConfig.brand}
        <span className="text-esyfy-teal">.{siteConfig.brandSuffix}</span>
      </h1>

      <p className="max-w-xs text-balance text-sm leading-relaxed text-esyfy-mist sm:max-w-sm sm:text-base">
        {siteConfig.tagline}
      </p>
    </header>
  )
}
