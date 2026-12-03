/*
  Datos generales del sitio, en un solo lugar.
  Encabezado, pie de página y <head> leen de aquí: si cambias algo, cambia en todo el sitio.

  >>> CAMBIA los datos marcados con "CAMBIAR" antes de publicar. <<<
*/

export const sitio = {
  nombre: "Five",
  descripcion:
    "Five: preservativos premium en siete líneas (Original, Hot, XL, Skin, Time, Extreme y Steel). Conoce cada una y aprende a usarlos correctamente.",
  correo: "contacto@five.example", // CAMBIAR por tu correo real
  whatsapp: "", // CAMBIAR: enlace tipo https://wa.me/593XXXXXXXXX (vacío = no se muestra)
  pie: "© 2026 Five. Todos los derechos reservados.",
  animacion: "sutil" as "ninguna" | "sutil" | "marcada",
};

/*
  Tipo de menú:
  - "barra": enlaces siempre visibles.
  - "desplegable": botón "Menú" en celular y tablet; barra desde computadora.
  - "desplegable-siempre": botón "Menú" en todas las pantallas.
  fijo: true = el encabezado queda pegado arriba al bajar.
*/
export const encabezado = {
  menu: "desplegable" as "barra" | "desplegable" | "desplegable-siempre",
  fijo: true,
};

/* Menú principal: un enlace por página. */
export const menu: { texto: string; href: string }[] = [
  { texto: "Inicio", href: "/" },
  { texto: "Productos", href: "/productos" },
  { texto: "Guía de uso", href: "/guia" },
  { texto: "Contacto", href: "/contacto" },
];

/* Redes sociales: agrega las tuyas, ej. { nombre: "Instagram", href: "https://instagram.com/..." } */
export const redes: { nombre: string; href: string }[] = [];
