import Link from "next/link";
import EncabezadoSeccion from "@/components/EncabezadoSeccion";
import TarjetaDestacada from "@/components/TarjetaDestacada";
import TarjetaPractica from "@/components/TarjetaPractica";
import Etiquetas from "@/components/Etiquetas";
import Contacto from "@/components/Contacto";
import Icono from "@/components/Icono";
import Garabato from "@/components/Garabato";
import { perfil, cifras } from "@/datos/perfil";
import { proyectos, practicas, REPO_ENTREGAS } from "@/datos/proyectos";
import { habilidades, formacion, metodoIA } from "@/datos/trayectoria";

function Presentacion() {
  return (
    <section className="presentacion" aria-labelledby="titulo-presentacion">
      <Garabato forma="chispa" className="decoracion decoracion--chispa-1" />
      <Garabato forma="flor" className="decoracion decoracion--flor" />
      <Garabato forma="asterisco" className="decoracion decoracion--asterisco" />
      <div className="contenedor presentacion__grilla">
        <div>
          <p className="chip">
            <Icono nombre="ubicacion" tamano={16} />
            {perfil.ubicacion}
          </p>
          <p className="presentacion__saludo" aria-hidden="true">
            ¡hola! soy
          </p>
          <h1 id="titulo-presentacion" className="presentacion__nombre">
            {perfil.nombre}
          </h1>
          <p className="presentacion__titulo">
            <span className="sello sello--rosa">Analista de Sistemas</span>
            <span className="sello sello--lila">Desarrolladora Backend</span>
          </p>
          <p className="presentacion__texto">{perfil.presentacion}</p>
          <div className="acciones">
            <Link href="/#proyectos" className="boton boton--primario">
              Ver proyectos
              <Icono nombre="flecha" />
            </Link>
            <a className="boton boton--claro" href={perfil.github} target="_blank" rel="noopener noreferrer">
              <Icono nombre="github" />
              GitHub
            </a>
          </div>
        </div>

        <dl className="cifras cifras--portada">
          {cifras.map((cifra) => (
            <div key={cifra.texto} className="cifra">
              <dt className="cifra__texto">{cifra.texto}</dt>
              <dd className="cifra__valor">{cifra.valor}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function Proyectos() {
  return (
    <section id="proyectos" className="seccion" aria-labelledby="titulo-proyectos">
      <div className="contenedor">
        <EncabezadoSeccion
          id="titulo-proyectos"
          antetitulo="Proyectos destacados"
          titulo="Sistemas completos, de punta a punta"
          bajada="Cuatro proyectos con problema real, decisiones técnicas explicadas y código público."
        />
        <div className="destacados">
          {proyectos.map((proyecto, indice) => (
            <TarjetaDestacada key={proyecto.slug} proyecto={proyecto} prioridad={indice === 0} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Practicas() {
  return (
    <section className="seccion seccion--suave" aria-labelledby="titulo-practicas">
      <div className="contenedor">
        <EncabezadoSeccion
          id="titulo-practicas"
          antetitulo="Más proyectos"
          titulo="Práctica de los cursos"
          bajada="Ejercicios cortos para afianzar React, Next.js, el DOM y FastAPI."
        />
        <ul className="practicas">
          {practicas.map((practica) => (
            <TarjetaPractica key={practica.titulo} practica={practica} />
          ))}
        </ul>
        <p className="seccion__pie">
          <a className="enlace" href={REPO_ENTREGAS} target="_blank" rel="noopener noreferrer">
            Ver todas las entregas en GitHub
            <Icono nombre="externo" tamano={16} />
          </a>
        </p>
      </div>
    </section>
  );
}

function TrabajoConIA() {
  return (
    <section id="ia" className="seccion" aria-labelledby="titulo-ia">
      <div className="contenedor ia">
        <EncabezadoSeccion
          id="titulo-ia"
          antetitulo="Cómo trabajo con IA"
          titulo="La IA escribe rápido. Yo decido qué está bien."
          bajada="Uso agentes de programación todos los días, con un método que aprendí equivocándome primero."
        />
        <ol className="metodo">
          {metodoIA.map((paso, indice) => (
            <li key={paso.titulo} className="metodo__paso">
              <span className="metodo__numero" aria-hidden="true">
                {String(indice + 1).padStart(2, "0")}
              </span>
              <h3 className="metodo__titulo">{paso.titulo}</h3>
              <p className="metodo__texto">{paso.texto}</p>
            </li>
          ))}
        </ol>
        <figure className="cita">
          <Garabato forma="chispa" className="cita__chispa" />
          <Garabato forma="estrella" className="cita__estrella" />
          <blockquote>
            <p>El error no fue confiar en el agente, fue confiar en el formato.</p>
          </blockquote>
          <figcaption>
            De mi registro de la semana 10.{" "}
            <Link className="enlace" href="/proyectos/app-comentarios/">
              Leer el caso completo
            </Link>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

function Habilidades() {
  return (
    <section id="habilidades" className="seccion seccion--suave" aria-labelledby="titulo-habilidades">
      <div className="contenedor">
        <EncabezadoSeccion id="titulo-habilidades" antetitulo="Habilidades" titulo="Con qué trabajo" />
        <div className="habilidades">
          {habilidades.map((grupo) => (
            <div key={grupo.grupo} className="habilidad">
              <h3 className="habilidad__grupo">{grupo.grupo}</h3>
              <Etiquetas items={grupo.items} etiqueta={grupo.grupo} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Formacion() {
  return (
    <section id="formacion" className="seccion" aria-labelledby="titulo-formacion">
      <div className="contenedor">
        <EncabezadoSeccion id="titulo-formacion" antetitulo="Formación" titulo="Dónde aprendí" />
        <ol className="formacion">
          {formacion.map((estudio) => (
            <li key={estudio.titulo} className="estudio">
              <p className="estudio__institucion">{estudio.institucion}</p>
              <h3 className="estudio__titulo">
                {estudio.titulo}
                {estudio.estado && <span className="insignia">{estudio.estado}</span>}
              </h3>
              <p className="estudio__texto">{estudio.texto}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export default function Inicio() {
  return (
    <>
      <Presentacion />
      <Proyectos />
      <Practicas />
      <TrabajoConIA />
      <Habilidades />
      <Formacion />
      <Contacto />
    </>
  );
}
