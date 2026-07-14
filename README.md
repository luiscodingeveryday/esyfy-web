# ESYFY Software — Link in Bio

Landing page tipo "link in bio" (Bento Grid) construida con React + TypeScript
+ Tailwind CSS + Vite. Fondo con red de partículas animada en Canvas y trazas
de circuito como elemento de firma visual, inspirado en la identidad de marca
de ESYFY.

## 🚀 Empezar en local

```bash
npm install
npm run dev
```

Abre `http://localhost:5173`.

## ✏️ Personalizar tus datos de contacto

Todo el contenido editable vive en dos archivos, sin tocar componentes:

- **`src/config/links.config.ts`** — tus 5 enlaces (WhatsApp, Instagram,
  TikTok, Gmail, Facebook). Reemplaza:
  - El número de WhatsApp en `href: 'https://wa.me/573001234567?...'`
  - Tu correo en `href: 'mailto:contacto@esyfysoftware.com'`
  - Tus handles de Instagram, TikTok y Facebook.
- **`src/config/site.config.ts`** — el tagline/bio bajo el logo y la nota
  del footer.

## 📦 Estructura del proyecto

```
src/
  assets/
    logo.png            # Logo de ESYFY (el que subiste)
    icons/BrandIcons.tsx # Íconos SVG de cada canal + diccionario por id
  components/
    ParticleBackground.tsx  # <canvas> del fondo, solo presentación
    CircuitTrace.tsx        # Elemento firma: traza de PCB animada
    Header.tsx               # Logo + tagline
    LinkCard.tsx              # Una tarjeta del grid
    BentoGrid.tsx              # Recorre links.config.ts y renderiza el grid
    Footer.tsx
  hooks/
    useParticleNetwork.ts    # Lógica física del sistema de partículas
  config/
    links.config.ts          # ← tus enlaces (única fuente de verdad)
    site.config.ts            # ← tus textos de marca
  types/
    index.ts                  # Tipos compartidos (ContactLink, etc.)
  App.tsx
  main.tsx
  index.css
```

## ☁️ Desplegar en Vercel

1. Sube esta carpeta a un repositorio de GitHub.
2. En [vercel.com](https://vercel.com) → **Add New Project** → importa el
   repositorio.
3. Vercel detecta automáticamente que es un proyecto **Vite**: no necesitas
   cambiar el *Build Command* (`vite build`) ni el *Output Directory*
   (`dist`). Solo haz clic en **Deploy**.

## 🎨 Sistema de diseño

- **Colores**: extraídos por muestreo de píxeles directamente del logo y de
  la imagen de referencia (`tailwind.config.js`, paleta `esyfy.*`).
- **Tipografía**: `Orbitron` (display, título), `Space Grotesk` (cuerpo),
  `JetBrains Mono` (etiquetas de sistema).
- **Accesibilidad**: foco de teclado visible, `prefers-reduced-motion`
  respetado en el fondo animado, contraste AA en textos sobre fondo oscuro.
