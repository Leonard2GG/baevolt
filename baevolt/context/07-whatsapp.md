# 07 · WhatsApp (único canal)

Todos los botones usan `waLink(message)` de `src/data/whatsapp.js`. El
número se configura en `VITE_WHATSAPP_NUMBER`, sin `+`; un número cubano
local de 8 dígitos recibe automáticamente el prefijo `53`.

Los mensajes pre-rellenados están en `src/data/content.js` y solicitan el
municipio/provincia para confirmar cobertura antes de ofrecer el servicio.
