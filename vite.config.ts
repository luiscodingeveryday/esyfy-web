import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Configuración de Vite: usamos el plugin oficial de React (JSX + Fast Refresh).
// No se requiere configuración adicional para desplegar en Vercel:
// Vercel detecta automáticamente un proyecto Vite y ejecuta `npm run build`.
export default defineConfig({
  plugins: [react()],
})
