import { perfil } from "@/datos/perfil";

export default function PiePagina() {
  const anio = new Date().getFullYear();

  return (
    <footer className="pie">
      <div className="contenedor pie__fila">
        <p>
          {perfil.nombre} · {anio}
        </p>
        <p>Hecho con Next.js.</p>
      </div>
    </footer>
  );
}
