import Image from "next/image";
import Garabato from "./Garabato";

// Imagen de cabecera de un proyecto: una captura real, o un esquema de
// sus capas cuando el sistema es de escritorio y todavía no tiene capturas.
export default function Portada({ portada, prioridad = false }) {
  if (portada.tipo === "captura") {
    return (
      <div className="portada portada--captura">
        <Image
          src={portada.src}
          alt={portada.alt}
          width={portada.ancho}
          height={portada.alto}
          priority={prioridad}
          sizes="(max-width: 900px) 100vw, 560px"
        />
      </div>
    );
  }

  return (
    <figure className="portada portada--esquema">
      <Garabato forma="chispa" className="esquema__chispa" />
      <figcaption className="esquema__titulo">{portada.titulo}</figcaption>
      <ol className="esquema__capas">
        {portada.capas.map((capa) => (
          <li key={capa} className="esquema__capa">
            {capa}
          </li>
        ))}
      </ol>
      <p className="esquema__nota">{portada.nota}</p>
    </figure>
  );
}
