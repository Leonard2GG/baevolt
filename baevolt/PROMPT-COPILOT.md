# PROMPT MAESTRO — Landing Solar (React + Vite + Tailwind v4 + Framer Motion)

Este archivo es la fuente de verdad para cualquier agente (Copilot, Cursor,
Claude Code, Codex). Al terminar cada tarea, el agente debe actualizar
`context/README.md` y `context/08-decisiones.md`.

## PARTE 1 — INSTRUCCIONES PERSISTENTES

El contenido de esta sección también se mantiene en
`.github/copilot-instructions.md` para GitHub Copilot en VS Code.

```md
# Instrucciones para GitHub Copilot (VS Code) — React + Vite + Tailwind + Framer Motion

## Fuente de verdad
Lee `context/README.md` y el archivo de `context/` relacionado con la tarea
(01–08) antes de responder. Si hay conflicto entre este archivo y `context/`,
gana `context/`.

## Stack
- React 18+ con Vite. JSX (sin TypeScript salvo petición).
- Tailwind CSS v4 con el plugin oficial `@tailwindcss/vite`. Sin
  `tailwind.config.js`; tokens en `@theme` dentro de `src/index.css`.
- Framer Motion para animaciones de entrada y micro-interacciones.
- Sin router: one-page con anclas (`#servicios`, `#faq`, etc.).
- Sin otras librerías de UI/CSS-in-JS.

## Reglas no negociables
- Mobile-first. Breakpoints Tailwind: `sm:` 640, `md:` 768, `lg:` 1024,
  `xl:` 1280. Diseñar primero para 360–430 px.
- Paleta: fondo `bg-white` / `bg-slate-50`, acento `teal-700` (#0F766E),
  texto `text-slate-800`. Nunca negro puro ni gradientes agresivos.
- Imágenes de producto SIEMPRE con fondo blanco, sin marca de agua ni
  copyright. Fuentes permitidas: Unsplash, Pexels, Pixabay, Freepixel,
  Rawpixel, Create.vista.com. Ver `context/04-diseno-visual.md`.
- Copy y datos en `src/data/content.js`. Los componentes no embeben textos
  largos.
- WhatsApp SIEMPRE vía `src/data/whatsapp.js` → `waLink(msg)`. Nº desde
  `import.meta.env.VITE_WHATSAPP_NUMBER`. Sin email, sin formularios.
- Animaciones con Framer Motion: `motion.div` + variantes `fadeUp` / `stagger`.
  Respetar `useReducedMotion()`. Sin `useEffect` con scroll listeners para
  animaciones de entrada.
- Accesibilidad: HTML semántico, `alt` en imágenes, `aria-label` en botón
  flotante, `aria-expanded` en acordeón FAQ, foco visible.

## Convenciones React + Tailwind
- Componentes en PascalCase (`Hero.jsx`, `Services.jsx`).
- Clases Tailwind directamente en `className`. Extrae a componente si una
  combinación se repite 3+ veces.
- Hooks personalizados en `src/hooks/`, prefijo `use`.
- Estado local con `useState`. No introduzcas Context ni Redux sin pedirlo.
- `key` estable en listas (id del dato, no índice).

## Protocolo de actualización (obligatorio al terminar CADA tarea)
1. Actualiza `context/README.md`: "Estado actual" y "Pendientes".
2. Si hubo decisión de diseño o técnica, añade línea a
   `context/08-decisiones.md`: `FECHA · Decisión · Motivo`.
3. Si cambió la estructura de componentes/secciones, actualiza
   `context/05-estructura.md`.
4. No toques el resto de `context/` sin que se te pida.

## No hagas
- No inventes datos del negocio (años, instalaciones, testimonios reales).
  Usa `TODO` en `content.js`.
- No añadas router, formularios, email, analítica ni backend.
- No uses imágenes con marca de agua ni de licencias dudosas.
- No refactorices archivos ajenos a la tarea.
```
