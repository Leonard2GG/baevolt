# 06 · Técnico (React + Vite + Tailwind v4 + Framer Motion)

## Configuración
- Vite + React. `vite.config.js` con `react()` y `tailwindcss()` de
  `@tailwindcss/vite`.
- `src/index.css`: `@import "tailwindcss"` + `@theme` con tokens.
  Sin `tailwind.config.js`.
- `framer-motion` instalado. Variantes centralizadas en
  `src/hooks/useReveal.js`.

## Estructura
- `src/components/` → una sección por componente, PascalCase.
- `src/data/content.js` → copy, FAQ, servicios, testimonios, proceso.
- `src/data/whatsapp.js` → `waLink(message)` usando
  `import.meta.env.VITE_WHATSAPP_NUMBER`.
- `src/hooks/useReveal.js` → variantes `fadeUp`, `stagger`, `scaleIn`.
- `src/index.css` → Tailwind + tokens `@theme` + estilos globales mínimos.
- `App.jsx` → composición; `main.jsx` → `createRoot`.

## Responsive
Mobile-first con prefijos Tailwind (`sm:`, `md:`, `lg:`, `xl:`).
`scroll-margin-top` en secciones para compensar el header fijo. Navegación
por anclas con `scroll-smooth` en el `<html>`.

## Accesibilidad
HTML semántico. `alt` en imágenes. `aria-label` en el botón flotante de
WhatsApp. `aria-expanded` en el acordeón FAQ. Foco visible
(`focus-visible:ring-2`). Contraste AA (teal-700 sobre blanco cumple).

## Rendimiento
- Imágenes `loading="lazy"` con `width`/`height`.
- Framer Motion: usar `viewport={{ once: true }}` para no re-animar.
- `useReducedMotion()` en todas las animaciones.
- Evitar `useEffect` con scroll listeners; Framer Motion gestiona
  `whileInView` de forma nativa.

## Env
`.env` (no commitear): `VITE_WHATSAPP_NUMBER` con el número cubano local de
8 dígitos o en formato internacional, sin el signo `+`. `waLink()` añade el
prefijo `53` al número local. `.env.example` contiene un número de ejemplo;
sustituirlo por el real. Nunca hardcodear el número en JSX.