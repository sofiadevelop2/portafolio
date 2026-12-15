import { proyectos } from "@/datos/proyectos";

export function buscarProyecto(slug) {
  return proyectos.find((proyecto) => proyecto.slug === slug);
}

// Devuelve el proyecto anterior y el siguiente para navegar entre casos.
// La lista es circular: después del último viene el primero.
export function proyectosVecinos(slug) {
  const indice = proyectos.findIndex((proyecto) => proyecto.slug === slug);
  const total = proyectos.length;
  return {
    anterior: proyectos[(indice - 1 + total) % total],
    siguiente: proyectos[(indice + 1) % total],
  };
}
