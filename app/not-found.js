import Link from "next/link";

export const metadata = { title: "Página no encontrada" };

export default function NoEncontrada() {
  return (
    <section className="seccion">
      <div className="contenedor no-encontrada">
        <p className="antetitulo">Error 404</p>
        <h1 className="seccion__titulo">Esta página no existe</h1>
        <p className="seccion__bajada">Puede que el enlace esté mal escrito o que la página se haya movido.</p>
        <Link href="/" className="boton boton--primario">
          Volver al inicio
        </Link>
      </div>
    </section>
  );
}
