# 05 · Estructura (secciones ↔ componentes)

| # | Sección | Componente | Notas |
|---|---|---|---|
| 1 | Header | `Header.jsx` | Navegación compacta y menú móvil |
| 2 | Hero | `Hero.jsx` | Propuesta de diseño e instalación en Cuba + CTA WhatsApp |
| 3 | Servicios | `Services.jsx` | Diseño del sistema e instalación de paneles |
| 4 | Proceso | `Process.jsx` | Tres pasos, sin plazos inventados |
| 5 | Preguntas frecuentes | `FAQ.jsx` | Costos, techo, apagones y garantías; `aria-expanded` |
| 6 | Cierre | `FinalCTA.jsx` | CTA directo a WhatsApp |
| 7 | Footer | `Footer.jsx` | Navegación breve, sin datos de negocio inventados |
| 8 | Flotante | `WhatsAppButton.jsx` | Fijo, compacto en móvil y accesible |

Montaje en `App.jsx` en este orden. Anclas: `#servicios`, `#proceso`,
`#faq`, `#contacto`. Los textos y datos salen de `src/data/content.js`.

Componentes compartidos: `WhatsAppCTA.jsx` centraliza los enlaces con
`waLink()` e `Icon.jsx` contiene iconos SVG inline. La ilustración principal
está en `public/solar-home.svg`.
