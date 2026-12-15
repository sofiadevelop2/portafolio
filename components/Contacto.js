import { perfil } from "@/datos/perfil";
import Icono from "./Icono";
import Garabato from "./Garabato";

// Solo muestra los medios de contacto que están completos en datos/perfil.js.
function mediosDeContacto() {
  const medios = [
    perfil.email && { icono: "correo", texto: perfil.email, url: `mailto:${perfil.email}` },
    perfil.linkedin && { icono: "linkedin", texto: "LinkedIn", url: perfil.linkedin },
    { icono: "github", texto: "GitHub", url: perfil.github },
  ];
  return medios.filter(Boolean);
}

export default function Contacto() {
  return (
    <section id="contacto" className="seccion seccion--contacto" aria-labelledby="titulo-contacto">
      <div className="contenedor">
        <div className="contacto">
          <p className="antetitulo">Contacto</p>
          <Garabato forma="flor" className="contacto__flor" />
          <h2 id="titulo-contacto" className="contacto__titulo">
            ¿Hablamos<span className="contacto__marca">?</span>
          </h2>
          <p className="contacto__nota" aria-hidden="true">
            un sistema para construir, un equipo que suma gente...
          </p>
          <p className="contacto__texto">
            Estoy abierta a nuevas oportunidades como desarrolladora. Me interesan los equipos que cuidan
            la calidad y los proyectos donde el análisis importa tanto como el código.
          </p>
          <ul className="contacto__medios">
            {mediosDeContacto().map((medio) => (
              <li key={medio.icono}>
                <a
                  className="boton boton--claro"
                  href={medio.url}
                  {...(medio.icono !== "correo" && { target: "_blank", rel: "noopener noreferrer" })}
                >
                  <Icono nombre={medio.icono} />
                  {medio.texto}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
