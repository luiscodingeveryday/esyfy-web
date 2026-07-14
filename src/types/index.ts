/**
 * Tipos centralizados de la aplicación.
 * Mantenerlos en un solo lugar evita duplicar formas de datos entre
 * componentes (Separación de Conceptos: los tipos no saben de UI).
 */

// Identificadores de los canales de contacto soportados.
// Al ser un union type literal, TypeScript nos protege de escribir mal
// un id en cualquier parte del código (autocompletado + chequeo estático).
export type LinkChannel =
  | 'whatsapp'
  | 'gmail'
  | 'tiktok'
  | 'instagram'
  | 'facebook'

// Tamaño visual que ocupa la tarjeta dentro del Bento Grid.
// "featured" = tarjeta protagonista (más grande), "normal" = tarjeta estándar.
export type LinkSize = 'featured' | 'normal'

// Estructura de un enlace de contacto. Es la única fuente de verdad:
// todo lo que se renderiza en el grid sale de un arreglo de este tipo.
export interface ContactLink {
  id: LinkChannel
  label: string
  description: string
  href: string
  size: LinkSize
  // Etiqueta corta estilo "sistema" que se muestra como eyebrow en la tarjeta
  tag: string
}
