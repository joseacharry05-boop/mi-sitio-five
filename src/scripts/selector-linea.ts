/*
  Selector de línea de la portada (el truco).
  Lee los botones [data-linea] de #selector-linea y, al elegir uno:
    - muestra la caja de esa línea ([data-linea-imagen]),
    - pinta el halo con el color del botón ([data-halo]),
    - cambia el nombre, el lema y el enlace "Ver ...".
  La entrada de la caja se anima con Motion, salvo que la persona pida menos movimiento.
*/

import { animate } from "motion";

export function iniciarSelectorLinea(): void {
  const raiz = document.getElementById("selector-linea");
  if (!raiz) return;

  const botones = Array.from(raiz.querySelectorAll<HTMLButtonElement>("button[data-linea]"));
  const imagenes = Array.from(raiz.querySelectorAll<HTMLElement>("[data-linea-imagen]"));
  const halo = raiz.querySelector<HTMLElement>("[data-halo]");
  const nombre = raiz.querySelector<HTMLElement>("[data-actual-nombre]");
  const lema = raiz.querySelector<HTMLElement>("[data-actual-lema]");
  const ver = document.getElementById("selector-ver") as HTMLAnchorElement | null;
  const reducirMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function elegir(boton: HTMLButtonElement, animar: boolean): void {
    const id = boton.dataset.linea ?? "";
    const nombreLinea = boton.dataset.nombre ?? "";

    botones.forEach((b) => b.setAttribute("aria-pressed", String(b === boton)));

    imagenes.forEach((imagen) => {
      const activa = imagen.dataset.lineaImagen === id;
      imagen.hidden = !activa;
      if (activa && animar && !reducirMovimiento) {
        animate(
          imagen,
          { opacity: [0, 1], y: [14, 0], scale: [0.96, 1] },
          { duration: 0.35, ease: "easeOut" },
        );
      }
    });

    // El halo toma el color real del botón (el mismo color de la línea en global.css)
    if (halo) halo.style.backgroundColor = getComputedStyle(boton).backgroundColor;
    if (nombre) nombre.textContent = `Five ${nombreLinea}`;
    if (lema) lema.textContent = boton.dataset.lema ?? "";
    if (ver) {
      ver.href = `/productos#${id}`;
      ver.textContent = `Ver ${nombreLinea}`;
    }
  }

  botones.forEach((boton) => boton.addEventListener("click", () => elegir(boton, true)));

  const inicial = botones.find((b) => b.getAttribute("aria-pressed") === "true") ?? botones[0];
  if (inicial) elegir(inicial, false);
}
