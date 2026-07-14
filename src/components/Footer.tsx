import { siteConfig } from '../config/site.config'

/**
 * Footer
 * ------
 * Cierre discreto de la página: año dinámico + nota de ubicación.
 * Deliberadamente silencioso para no competir con el grid de enlaces.
 */
export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative z-10 pb-10 text-center">
      <p className="font-mono text-[10px] tracking-[0.2em] text-esyfy-mist/70">
        © {year} ESYFY SOFTWARE · {siteConfig.footerNote}
      </p>
    </footer>
  )
}
