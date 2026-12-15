import Etiquetas from "./Etiquetas";
import Icono from "./Icono";

// Ejercicio corto de un curso: qué hace, con qué está hecho,
// el enlace al código y, si está publicado, el enlace para probarlo.
export default function TarjetaPractica({ practica }) {
  return (
    <li className="practica">
      <h3 className="practica__titulo">{practica.titulo}</h3>
      <p className="practica__texto">{practica.texto}</p>
      <Etiquetas items={practica.stack} />
      <div className="practica__enlaces">
        {practica.demo && (
          <EnlaceExterno url={practica.demo} texto="Probarlo" titulo={practica.titulo} />
        )}
        <EnlaceExterno url={practica.codigo} texto="Ver el código" titulo={practica.titulo} />
      </div>
    </li>
  );
}

function EnlaceExterno({ url, texto, titulo }) {
  return (
    <a className="enlace" href={url} target="_blank" rel="noopener noreferrer">
      {texto}
      <span className="visualmente-oculto"> {titulo} (se abre en otra pestaña)</span>
      <Icono nombre="externo" tamano={16} />
    </a>
  );
}
