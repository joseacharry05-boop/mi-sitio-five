# Cambios

## Conversión a Five
- Se reemplazó todo el contenido de Misión Mundial por el sitio de Five (Inicio, Productos, Guía de uso, Contacto, Privacidad).
- Imágenes renombradas: `imagen 2.jpg` → `producto-hot.jpg`, `imagen 3.jpg` → `producto-xl.jpg`, `imagne 4.png` → `producto-original.png`, `imagen 5.png` → `producto-skin.png`, `imagen 6.png` → `producto-time.png`, `imagen 7.png` → `producto-extreme.png`, `imagen 8.png` → `sobres-original.png`, `cajas-steel.webp` → `producto-steel.webp`, `logo-azul.png` → `logo-five.png`.
- Paleta nueva con un color por línea; `herramientas/revisar-marca.mjs` acepta esos colores extra.
- Favicons, `og.jpg` y `site.webmanifest` regenerados.
- Corregido: BOM en archivos `.astro` y clase `text-white` inexistente en el formulario.
- Pendiente (placeholders): correo, WhatsApp, redes y `site` en `astro.config.mjs`.

## TC1
- Favicon (svg, png 96, ico, apple-touch-icon 180, manifest + 192/512) en `public/` y enlazados en `Layout.astro`.
- Open Graph: `og.jpg` (1200 × 630) en `public/`, `site` en `astro.config.mjs` y 7 etiquetas `og:`/`twitter:` en el `<head>`.

## E1: truco, ajustes y funcionalidades
- Truco: selector de línea por color en la portada (Inicio). Cambia caja, halo, nombre, lema y enlace "Ver ...". Los datos salen de `src/datos/productos.ts`.
- Ajuste 3: logo reconstruido a 1000 px de ancho (`pack/logos/logo-five.png`).
- Ajuste 4: `producto-hot.png` y `producto-xl.png` con fondo transparente (reemplazan los .jpg).
- Ajuste 6: comprobado con las fotos de las cajas; solo XL, Skin, Extreme y Steel traen sobre de lubricante.
- Ajuste 7: página de Privacidad sin nota interna y con fecha de diciembre de 2026.
- F1 y F2: botón flotante de WhatsApp y botón de WhatsApp en cada línea (`enlaceWhatsApp()` en `sitio.ts`).
- F4: el formulario de contacto pasa a opcional y se quita del sitio.
- `npm run verificar` ahora avisa de datos de contacto pendientes y falla si hay enlaces `href="#"`.
- Pendiente (datos reales): `whatsappNumero`, `correo`, `redes` en `src/datos/sitio.ts`, y `site` en `astro.config.mjs`.
