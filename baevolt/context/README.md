# Contexto del proyecto — Landing Solar en Cuba (React + Vite + Tailwind + Framer Motion)

> Archivo vivo. Última actualización: 2026-12-04.
> Mantenido por: Copilot + [tu nombre].

## Qué es
Landing one-page para un negocio cubano de diseño e instalación de paneles
solares residenciales. Objetivo: recibir consultas vía WhatsApp.

## Índice
| Archivo | Contenido |
|---|---|
| 01-negocio.md | Negocio, público, propuesta de valor |
| 02-ux-principios.md | Design Thinking y principios UX aplicados |
| 03-benchmark.md | Referencias y decisiones del benchmark |
| 04-diseno-visual.md | Tokens, tipografía, imágenes, animaciones |
| 05-estructura.md | Secciones y componentes React |
| 06-tecnico.md | Stack, Vite, Tailwind v4, Framer Motion |
| 07-whatsapp.md | Mensajes pre-rellenados por sección |
| 08-decisiones.md | Changelog de decisiones |

## Stack
- React 18 + Vite (JSX).
- Tailwind CSS v4 con `@tailwindcss/vite`. Tokens en `@theme` de
  `src/index.css`.
- Framer Motion para animaciones de entrada y micro-interacciones.
- One-page con anclas. Sin router, sin backend, sin formularios.
- WhatsApp vía `src/data/whatsapp.js` + `VITE_WHATSAPP_NUMBER`.

## Estructura rápida
- `src/components/` → una sección por componente.
- `src/data/content.js` → copy, servicios, proceso y FAQ.
- `src/data/whatsapp.js` → `waLink(message)`.
- `src/hooks/useReveal.js` → variantes reutilizables de Framer Motion.
- `context/` → fuente de verdad para agentes.

## Estado actual
| Fase | Estado |
|---|---|
| Contexto, benchmark, tokens y stack | ✅ hecho |
| Prompt maestro e instrucciones persistentes para agentes | ✅ hecho |
| Configuración Tailwind v4 + Framer Motion | ✅ hecho |
| Copy centralizado, helper de WhatsApp y variantes de revelado | ✅ hecho |
| Landing simplificada y enfocada en diseño/instalación solar en Cuba | ✅ hecho |
| FAQ sobre viabilidad y respaldo durante apagones | ✅ hecho |
| Ilustración propia de vivienda con paneles solares | ✅ hecho |
| Smoke responsive, menú móvil y FAQ accesible | ✅ hecho |

## Pendientes (próximos pasos)
1. Confirmar el nombre comercial, verificar el número cubano en `.env` y
   especificar las provincias o municipios atendidos.
2. Confirmar los equipos del sistema, garantías y plazos antes de publicar
   detalles.
3. Reemplazar la ilustración por fotografías propias de instalaciones si el
   negocio dispone de ellas y autoriza su uso.
4. Completar la revisión visual en móvil, tablet y escritorio.