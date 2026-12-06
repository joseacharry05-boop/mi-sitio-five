# Brief de la marca — Five

## 1. Marca

| Campo | Decisión |
| --- | --- |
| Nombre | Five |
| Tipo | Marca de preservativos premium |
| Qué hace | Ofrece siete líneas de preservativos en cajas de 5 unidades |
| Público | Personas adultas que buscan protección y distintas sensaciones |
| Personalidad | Moderna, directa y cuidadosa |

## 2. Paleta (ver `src/styles/global.css`)

Base: fondo `#F5F7FA`, superficie `#FFFFFF`, texto `#0F1419`, texto-suave `#4B5563`, borde `#D9E0E8`, marca `#0B6FB3`, marca-contraste `#FFFFFF`.
Extra: `caja` `#0D0F12` (negro de las cajas) y un color por línea (original, hot, xl, skin, time, extreme, steel).

## 3. Tipografías

Títulos: Montserrat (SemiBold 600, Bold 700). Texto: Open Sans (Regular 400, SemiBold 600). Archivos en `pack/fuentes/`.

## 4. Forma

Esquinas 16px, borde 1px, sombra suave, ancho máximo `max-w-7xl`.

## 5. Animación

Intensidad: sutil.

## 6. Mapa del sitio

| Página | Ruta | Archivo |
| --- | --- | --- |
| Inicio | `/` | `src/pages/index.astro` |
| Productos | `/productos` | `src/pages/productos.astro` |
| Guía de uso | `/guia` | `src/pages/guia.astro` |
| Contacto | `/contacto` | `src/pages/contacto.astro` (WhatsApp, correo y redes; el formulario pasó a opcional) |
| Privacidad | `/privacidad` | `src/pages/privacidad.astro` |

## 7. Imágenes y logos (en `pack/`)

| Archivo | Uso |
| --- | --- |
| `logos/logo-five.png` | Encabezado y pie (1000 px de ancho) |
| `imagenes/producto-original.png`, `-hot.png`, `-xl.png`, `-skin.png`, `-time.png`, `-extreme.png`, `-steel.webp` | Una por línea (`src/datos/productos.ts`) |
| `imagenes/sobres-original.png` | Tira de sobres de Original (Inicio) |

## 8. Datos a completar

Correo, número de WhatsApp (`whatsappNumero`) y redes: `src/datos/sitio.ts`. Dirección web: `astro.config.mjs` (`site`).
