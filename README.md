# Five — sitio de preservativos

Astro 7 + Tailwind CSS 4 + Motion 14.

## Arrancar

```bash
npm install
npm run dev
```

Abre http://localhost:4321. En PowerShell, si `npm` da error de scripts, usa `npm.cmd` o ejecuta una vez:
`Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned`.

## Dónde cambiar cada cosa

| Qué | Dónde |
| --- | --- |
| Productos (textos, fotos, colores) | `src/datos/productos.ts` |
| Correo, número de WhatsApp, redes, menú | `src/datos/sitio.ts` |
| Truco (selector de línea) | `src/components/inicio/Hero.astro` y `src/scripts/selector-linea.ts` |
| Colores, tipografías, esquinas | `src/styles/global.css` |
| Dirección web del sitio | `astro.config.mjs` (`site`) |
| Fotos y logos | `pack/imagenes/`, `pack/logos/` |

## Comandos

| Comando | Qué hace |
| --- | --- |
| `npm run dev` | Sitio en vivo |
| `npm run verificar` | Formatea, revisa marca, tipos y compila |
| `npm run build` | Genera `dist/` |
