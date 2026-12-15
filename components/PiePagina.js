import { perfil } from "@/datos/perfil";

export default function PiePagina() {
  const anio = new Date().getFullYear();

  return (
    <footer className="pie">
      <div className="contenedor pie__fila">
        <p>
          {perfil.nombre} · {anio}
        </p>
        <p>
          Hecho con Next.js.{" "}
          <a className="enlace" href={`${perfil.github}/portafolio`} target="_blank" rel="noopener noreferrer">
            Ver el código de este sitio
          </a>
        </p>
      </div>
    </footer>
  );
}
