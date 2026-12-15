import Garabato from "./Garabato";

export default function EncabezadoSeccion({ id, antetitulo, titulo, bajada }) {
  return (
    <header className="seccion__encabezado">
      <p className="antetitulo">{antetitulo}</p>
      <h2 id={id} className="seccion__titulo">
        {titulo}
      </h2>
      <Garabato forma="ondas" className="seccion__ondas" />
      {bajada && <p className="seccion__bajada">{bajada}</p>}
    </header>
  );
}
