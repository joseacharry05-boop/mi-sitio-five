/*
  Datos generales del sitio, en un solo lugar.
  Encabezado, pie de página y <head> leen de aquí: si cambias algo, cambia en todo el sitio.

  >>> CAMBIA los datos marcados con "CAMBIAR" antes de publicar. <<<
*/

export const sitio = {
  nombre: "Five",
  descripcion:
    "Five: preservativos premium en siete líneas (Original, Hot, XL, Skin, Time, Extreme y Steel). Conoce cada una y aprende a usarlos correctamente.",
  correo: "joseacharry.05@gmail.com", // CAMBIAR por tu correo real
  // CAMBIAR: solo números, con código de país y sin "+" ni espacios. Ej.: 593987654321
  // Mientras esté vacío, el botón de WhatsApp no se muestra.
  whatsappNumero: "593963355143",
  mensajeWhatsApp: "Hola, quiero información sobre los productos Five.",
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
export const redes: { nombre: string; href: string }[] = [
  { nombre: "Instagram", href: "https://www.instagram.com/tu_usuario" },
  { nombre: "Facebook", href: "https://www.facebook.com/tu_pagina" },
];

/*
  Enlace de WhatsApp con el mensaje ya escrito.
  Devuelve "" si todavía no hay número (así nunca se dibuja un botón roto).
*/
export function enlaceWhatsApp(mensaje: string = sitio.mensajeWhatsApp): string {
  const numero = sitio.whatsappNumero.replace(/\D/g, "");
  return numero ? `https://wa.me/${numero}?text=${encodeURIComponent(mensaje)}` : "";
}
