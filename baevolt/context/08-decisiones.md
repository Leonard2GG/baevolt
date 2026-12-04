# 08 · Changelog de decisiones

Formato: `FECHA · Decisión · Motivo`

- 2026-12-04 · WhatsApp como único canal de conversión · Negocio pequeño,
  sin infraestructura de email ni CRM todavía.
- 2026-12-04 · React 18 + Vite como stack · Petición del cliente; ecosistema
  maduro y dev server rápido para iterar la landing.
- 2026-12-04 · Tailwind CSS v4 con `@tailwindcss/vite` · Plugin oficial,
  sin `tailwind.config.js`, configuración CSS-first y mejor integración con
  Vite que la versión PostCSS.
- 2026-12-04 · Framer Motion como única librería de animación · Estándar
  en React para animaciones de entrada accesibles; permite centralizar
  variantes y respetar `useReducedMotion()` sin código extra.
- 2026-12-04 · Copy centralizado en `src/data/content.js` · Evita textos
  embebidos en JSX y facilita cambios de contenido sin tocar componentes.
- 2026-12-04 · Nº WhatsApp vía `VITE_WHATSAPP_NUMBER` · No commitear datos
  del negocio en el código fuente.
- 2026-12-04 · Imágenes de producto desde Unsplash / Pexels / Pixabay /
  Freepixel / Rawpixel · Licencias de uso comercial y fondo blanco
  verificable. Si no hay foto libre de EcoFlow, usar placeholder o imagen
  genérica de batería/inversor, nunca una con copyright.
- 2026-12-04 · Guardar el prompt maestro en `PROMPT-COPILOT.md` y las
  instrucciones de VS Code en `.github/copilot-instructions.md` · Hacer
  persistentes las convenciones del proyecto y mantener una fuente de
  referencia legible para cualquier agente.
- 2026-12-04 · Activar Tailwind v4 con `@tailwindcss/vite` junto al plugin
  de React · Mantener la integración CSS-first definida para el proyecto.
- 2026-12-04 · Aplicar en `src/index.css` los tokens de `04-diseno-visual.md`
  y definir Inter como fuente sans · Centralizar la paleta, tipografía y
  estilos base sin incorporar otra librería visual.
- 2026-12-04 · Usar Inter desde Google Fonts y marcar el documento como
  español con desplazamiento suave · Alinear tipografía e idioma con el
  público objetivo y la navegación por anclas.
- 2026-12-04 · Hacer que `waLink()` falle explícitamente si falta
  `VITE_WHATSAPP_NUMBER` · Evitar enlaces de conversión inválidos por una
  configuración local incompleta.
- 2026-12-04 · Centralizar los textos de las 11 secciones y marcar como
  `TODO` los datos comerciales no confirmados · No inventar testimonios,
  condiciones, cobertura ni cifras de ahorro.
- 2026-12-04 · Hacer que `useReveal()` elimine desplazamiento, duración y
  espera entre elementos cuando se prefiere movimiento reducido · Respetar
  la preferencia de accesibilidad del sistema.
- 2026-12-04 · Añadir `.env.example` con un número de ejemplo y mantener el
  número real en `.env` local · Documentar la configuración sin copiar
  datos privados al código.
- 2026-12-04 · Ignorar `.env` y mantener `.env.example` versionable ·
  Evitar que la configuración local con el número real se incluya por
  accidente en cambios de Git.
- 2026-12-04 · Montar las 11 secciones previstas en `App.jsx` y compartir
  los CTA de WhatsApp y los iconos SVG · Hacer visible la landing completa
  sin repetir la construcción de enlaces ni añadir librerías de UI.
- 2026-12-04 · No mostrar un porcentaje de ahorro hasta tener datos
  técnicos validados · Evitar promesas de ahorro inventadas; el input
  genera un mensaje de consulta con el importe introducido.
- 2026-12-04 · Omitir los testimonios de marcador hasta recibir reseñas
  reales autorizadas · No presentar prueba social ficticia.
- 2026-12-04 · Ocultar la barra de desplazamiento de la navegación móvil y
  usar el botón flotante de WhatsApp compacto en pantallas pequeñas ·
  Evitar ruido visual y reducir la obstrucción del contenido.
- 2026-12-04 · Retirar la integración de Vite DevTools del servidor local ·
  Evitar que su pantalla de autorización cubra la landing durante el
  desarrollo.
- 2026-12-04 · Enfocar la landing en diseño e instalación residencial de
  paneles solares para Cuba · Alinear la oferta con el negocio y quitar
  inversores EcoFlow y baterías como servicios independientes.
- 2026-12-04 · Retirar calculadora, testimonios vacíos y bloques repetidos ·
  Reducir ruido visual y evitar porcentajes, prueba social o precios sin
  datos confirmados.
- 2026-12-04 · Usar una ilustración SVG propia de una vivienda con paneles ·
  Reemplazar el placeholder de producto por una imagen clara y ligera sin
  depender de stock genérico.
- 2026-12-04 · Usar lenguaje y mensajes de WhatsApp orientados a Cuba y
  pedir municipio/provincia sin afirmar cobertura · Adaptar la experiencia
  al mercado local mientras se confirma la zona de servicio.
- 2026-12-04 · Añadir el prefijo `53` en `waLink()` cuando el env contiene
  un número cubano local de 8 dígitos · Aceptar el formato local sin
  generar enlaces internacionales incompletos.
- 2026-12-04 · Usar un descriptor del servicio en lugar de inventar un
  nombre comercial · El nombre real del negocio sigue pendiente de
  confirmación.
- 2026-12-04 · Mostrar el CTA de WhatsApp como icono compacto en móvil ·
  Evitar desbordamiento del encabezado en pantallas estrechas manteniendo
  su nombre accesible.