/*
  Catálogo de Five, en un solo lugar.
  Los textos salen de lo que dice cada empaque. Para agregar un producto nuevo:
  1. Copia su foto en pack/imagenes/ (ej. producto-nuevo.png) e impórtala abajo.
  2. Si tiene color propio, agrega --color-linea-nuevo en src/styles/global.css
     y las tres clases de color (acento, barra, borde) aquí.
  3. Añade un objeto a la lista `productos`. Aparece solo en Inicio y en Productos.
*/
import type { ImageMetadata } from "astro";

import original from "@pack/imagenes/producto-original.png";
import hot from "@pack/imagenes/producto-hot.jpg";
import xl from "@pack/imagenes/producto-xl.jpg";
import skin from "@pack/imagenes/producto-skin.png";
import time from "@pack/imagenes/producto-time.png";
import extreme from "@pack/imagenes/producto-extreme.png";
import steel from "@pack/imagenes/producto-steel.webp";

export interface Producto {
  id: string;
  nombre: string;
  lema: string;
  descripcion: string;
  caracteristicas: string[];
  sobreLubricante: boolean;
  imagen: ImageMetadata;
  alt: string;
  /* Clases completas (Tailwind solo detecta nombres escritos enteros) */
  barra: string;
  borde: string;
}

export const productos: Producto[] = [
  {
    id: "original",
    nombre: "Original",
    lema: "Pasión en todo momento",
    descripcion: "La línea clásica de Five: cinco preservativos premium con textura de puntos.",
    caracteristicas: ["Preservativos premium", "Textura de puntos estimulantes"],
    sobreLubricante: false,
    imagen: original,
    alt: "Caja azul de Five Original, cinco preservativos premium",
    barra: "bg-linea-original",
    borde: "border-linea-original",
  },
  {
    id: "hot",
    nombre: "Hot",
    lema: "Para subir la temperatura",
    descripcion: "Cinco preservativos premium con lubricación térmica y efecto ultra estimulante.",
    caracteristicas: ["Preservativos premium", "Lubricación térmica", "Ultra estimulante"],
    sobreLubricante: false,
    imagen: hot,
    alt: "Caja naranja de Five Hot, cinco preservativos premium",
    barra: "bg-linea-hot",
    borde: "border-linea-hot",
  },
  {
    id: "xl",
    nombre: "XL",
    lema: "Tamaño grande, ultra delgados",
    descripcion:
      "Cinco preservativos premium de tamaño grande, pensados para quienes buscan más espacio.",
    caracteristicas: ["Preservativos premium", "Tamaño grande", "Ultra delgados"],
    sobreLubricante: true,
    imagen: xl,
    alt: "Caja verde de Five XL, cinco preservativos premium de tamaño grande",
    barra: "bg-linea-xl",
    borde: "border-linea-xl",
  },
  {
    id: "skin",
    nombre: "Skin",
    lema: "Pasión cuerpo a cuerpo",
    descripcion: "Cinco condones premium ultra delgados para sentir más de cerca.",
    caracteristicas: ["Condones premium", "Ultra delgados", "Extra sensibles"],
    sobreLubricante: true,
    imagen: skin,
    alt: "Caja color piel de Five Skin, cinco condones ultra delgados",
    barra: "bg-linea-skin",
    borde: "border-linea-skin",
  },
  {
    id: "time",
    nombre: "Time",
    lema: "Pasión prolongada",
    descripcion: "Cinco condones premium con textura de puntos y efecto retardante.",
    caracteristicas: ["Condones premium", "Textura de puntos", "Efecto retardante"],
    sobreLubricante: false,
    imagen: time,
    alt: "Caja amarilla de Five Time, cinco condones con efecto retardante",
    barra: "bg-linea-time",
    borde: "border-linea-time",
  },
  {
    id: "extreme",
    nombre: "Extreme",
    lema: "Pasión al límite",
    descripcion: "Cinco condones premium con textura de anillos y efecto ultra estimulante.",
    caracteristicas: ["Condones premium", "Textura de anillos", "Ultra estimulante"],
    sobreLubricante: true,
    imagen: extreme,
    alt: "Caja roja de Five Extreme, cinco condones con textura de anillos",
    barra: "bg-linea-extreme",
    borde: "border-linea-extreme",
  },
  {
    id: "steel",
    nombre: "Steel",
    lema: "Doble pasión",
    descripcion: "Cinco condones premium con doble textura y efecto súper estimulante.",
    caracteristicas: ["Condones premium", "Doble textura", "Súper estimulantes"],
    sobreLubricante: true,
    imagen: steel,
    alt: "Caja azul acero de Five Steel, cinco condones con doble textura",
    barra: "bg-linea-steel",
    borde: "border-linea-steel",
  },
];
