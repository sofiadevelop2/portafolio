import Link from "next/link";
import Portada from "./Portada";
import Etiquetas from "./Etiquetas";
import Icono from "./Icono";

const ETIQUETAS_VISIBLES = 6;

export default function TarjetaDestacada({ proyecto, prioridad }) {
  const idTitulo = `proyecto-${proyecto.slug}`;

  return (
    <article className={`destacado tono--${proyecto.tono}`} aria-labelledby={idTitulo}>
      <Portada portada={proyecto.portada} prioridad={prioridad} />

      <div className="destacado__cuerpo">
        <p className="destacado__contexto">{proyecto.contexto}</p>
        <h3 id={idTitulo} className="destacado__titulo">
          {proyecto.titulo}
        </h3>
        <p className="destacado__bajada">{proyecto.bajada}</p>
        <p className="destacado__resumen">{proyecto.resumen}</p>

        <dl className="cifras cifras--compactas">
          {proyecto.cifras.map((cifra) => (
            <div key={cifra.texto} className="cifra">
              <dt className="cifra__texto">{cifra.texto}</dt>
              <dd className="cifra__valor">{cifra.valor}</dd>
            </div>
          ))}
        </dl>

        <Etiquetas items={proyecto.stack.slice(0, ETIQUETAS_VISIBLES)} />

        <Link href={`/proyectos/${proyecto.slug}/`} className="boton boton--primario">
          Ver el caso completo
          <span className="visualmente-oculto"> de {proyecto.titulo}</span>
          <Icono nombre="flecha" />
        </Link>
      </div>
    </article>
  );
}
