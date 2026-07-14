import type { ContactLink } from '../types'

/**
 * ⚠️ EDITA AQUÍ tus datos reales de contacto.
 *
 * Este arreglo es la ÚNICA fuente de verdad de los enlaces: el componente
 * <BentoGrid /> simplemente lo recorre y renderiza una <LinkCard /> por
 * cada elemento (principio DRY). Para agregar, quitar o reordenar un
 * canal, solo modifica esta lista — no hay que tocar ningún componente.
 *
 * - whatsapp: reemplaza el número en formato internacional sin "+" ni espacios.
 * - gmail: usa el protocolo mailto: (abre el cliente de correo del usuario).
 * - tiktok / instagram / facebook: reemplaza "tuusuario" por tu handle real.
 */
export const contactLinks: ContactLink[] = [
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    description: 'Respuesta directa en minutos',
    href: 'https://wa.me/573001234567?text=Hola%20ESYFY%2C%20quiero%20automatizar%20mi%20negocio',
    size: 'featured',
    tag: 'CANAL PRIORITARIO',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    description: 'Casos y contenido',
    href: 'https://instagram.com/esyfy.software',
    size: 'normal',
    tag: '@ESYFY.SOFTWARE',
  },
  {
    id: 'tiktok',
    label: 'TikTok',
    description: 'Demos rápidas',
    href: 'https://tiktok.com/@esyfy.software',
    size: 'normal',
    tag: '@ESYFY.SOFTWARE',
  },
  {
    id: 'gmail',
    label: 'Gmail',
    description: 'Propuestas formales',
    href: 'mailto:contacto@esyfysoftware.com',
    size: 'normal',
    tag: 'CORREO',
  },
  {
    id: 'facebook',
    label: 'Facebook',
    description: 'Comunidad y soporte',
    href: 'https://facebook.com/esyfysoftware',
    size: 'normal',
    tag: 'PÁGINA',
  },
]
