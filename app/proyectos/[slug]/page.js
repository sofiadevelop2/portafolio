import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Portada from "@/components/Portada";
import Etiquetas from "@/components/Etiquetas";
import Icono from "@/components/Icono";
import { proyectos } from "@/datos/proyectos";
import { buscarProyecto, proyectosVecinos } from "@/lib/proyectos";

// Se genera una página estática por proyecto al compilar (SSG).
export function generateStaticParams() {
  return proyectos.map((proyecto) => ({ slug: proyecto.slug }));
}

// Cualquier slug que no esté en la lista da 404, sin generar nada en el momento.
export const dynamicParams = false;

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const proyecto = buscarProyecto(slug);
  return { title: proyecto.titulo, description: proyecto.resumen };
}

function Bloque({ titulo, children }) {
  return (
    <section className="caso__bloque">
      <h2 className="caso__subtitulo">{titulo}</h2>
      {children}
    </section>
  );
}

function Ficha({ proyecto }) {
  return (
    <dl className="ficha">
      <div>
        <dt>Contexto</dt>
        <dd>{proyecto.contexto}</dd>
      </div>
      <div>
        <dt>Fecha</dt>
        <dd>{proyecto.fecha}</dd>
      </div>
      <div>
        <dt>Mi rol</dt>
        <dd>{proyecto.rol}</dd>
      </div>
    </dl>
  );
}

function Proceso({ pasos }) {
  return (
    <ol className="linea">
      {pasos.map((paso) => (
        <li key={paso.titulo} className="linea__paso">
          <h3 className="linea__titulo">{paso.titulo}</h3>
          <p>{paso.texto}</p>
        </li>
      ))}
    </ol>
  );
}

function NavegacionCasos({ slug }) {
  const { anterior, siguiente } = proyectosVecinos(slug);
  return (
    <nav className="caso__navegacion" aria-label="Otros proyectos">
      <Link href={`/proyectos/${anterior.slug}/`} className="caso__vecino">
        <span className="caso__vecino-etiqueta">
          <Icono nombre="flechaIzquierda" tamano={16} /> Anterior
        </span>
        {anterior.titulo}
      </Link>
      <Link href={`/proyectos/${siguiente.slug}/`} className="caso__vecino caso__vecino--siguiente">
        <span className="caso__vecino-etiqueta">
          Siguiente <Icono nombre="flecha" tamano={16} />
        </span>
        {siguiente.titulo}
      </Link>
    </nav>
  );
}

export default async function PaginaProyecto({ params }) {
  const { slug } = await params;
  const proyecto = buscarProyecto(slug);
  if (!proyecto) notFound();

  return (
    <article className={`caso tono--${proyecto.tono}`}>
      <header className="caso__cabecera">
        <div className="contenedor caso__cabecera-grilla">
          <div>
            <Link href="/#proyectos" className="enlace caso__volver">
              <Icono nombre="flechaIzquierda" tamano={16} />
              Todos los proyectos
            </Link>
            <p className="antetitulo">{proyecto.bajada}</p>
            <h1 className="caso__titulo">{proyecto.titulo}</h1>
            <p className="caso__resumen">{proyecto.resumen}</p>
            <div className="acciones">
              {proyecto.enlaces.map((enlace) => (
                <a
                  key={enlace.url}
                  className="boton boton--primario"
                  href={enlace.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Icono nombre="github" />
                  {enlace.texto}
                </a>
              ))}
            </div>
          </div>
          <Portada portada={proyecto.portada} prioridad />
        </div>
      </header>

      <div className="contenedor caso__cuerpo">
        <aside className="caso__lateral">
          <Ficha proyecto={proyecto} />
          <h2 className="caso__lateral-titulo">Tecnologías</h2>
          <Etiquetas items={proyecto.stack} />
        </aside>

        <div className="caso__contenido">
          <dl className="cifras">
            {proyecto.cifras.map((cifra) => (
              <div key={cifra.texto} className="cifra">
                <dt className="cifra__texto">{cifra.texto}</dt>
                <dd className="cifra__valor">{cifra.valor}</dd>
              </div>
            ))}
          </dl>

          <Bloque titulo="El problema">
            <p className="caso__parrafo">{proyecto.problema}</p>
          </Bloque>

          {proyecto.proceso && (
            <Bloque titulo="El recorrido">
              <Proceso pasos={proyecto.proceso} />
            </Bloque>
          )}

          <Bloque titulo="Qué construí">
            <ul className="lista">
              {proyecto.solucion.map((punto) => (
                <li key={punto}>{punto}</li>
              ))}
            </ul>
          </Bloque>

          {proyecto.hallazgo && (
            <Bloque titulo={proyecto.hallazgo.titulo}>
              <p className="caso__parrafo destacar">{proyecto.hallazgo.texto}</p>
            </Bloque>
          )}

          <Bloque titulo="Decisiones técnicas">
            <div className="decisiones">
              {proyecto.decisiones.map((decision) => (
                <div key={decision.titulo} className="decision">
                  <h3 className="decision__titulo">{decision.titulo}</h3>
                  <p>{decision.texto}</p>
                </div>
              ))}
            </div>
          </Bloque>

          {proyecto.capturas?.map((captura) => (
            <figure key={captura.src} className={captura.angosta ? "captura captura--angosta" : "captura"}>
              <Image src={captura.src} alt={captura.alt} width={captura.ancho} height={captura.alto} sizes="(max-width: 900px) 100vw, 760px" />
              <figcaption>{captura.texto}</figcaption>
            </figure>
          ))}

          {proyecto.citas && (
            <Bloque titulo="Frases de mis registros">
              <ul className="citas">
                {proyecto.citas.map((cita) => (
                  <li key={cita}>
                    <blockquote>
                      <p>{cita}</p>
                    </blockquote>
                  </li>
                ))}
              </ul>
            </Bloque>
          )}

          <Bloque titulo="Lo que aprendí">
            <ul className="lista">
              {proyecto.aprendizajes.map((aprendizaje) => (
                <li key={aprendizaje}>{aprendizaje}</li>
              ))}
            </ul>
          </Bloque>

          {proyecto.nota && <p className="caso__nota">{proyecto.nota}</p>}
        </div>
      </div>

      <div className="contenedor">
        <NavegacionCasos slug={proyecto.slug} />
      </div>
    </article>
  );
}
