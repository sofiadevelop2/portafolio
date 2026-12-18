import Link from "next/link";

const SECCIONES = [
  { href: "/#proyectos", texto: "Proyectos" },
  { href: "/#ia", texto: "Con IA" },
  { href: "/#habilidades", texto: "Habilidades" },
  { href: "/#formacion", texto: "Formación" },
  { href: "/#contacto", texto: "Contacto" },
];

export default function Encabezado() {
  return (
    <header className="encabezado">
      <div className="contenedor encabezado__fila">
        <Link href="/" className="marca">
          <span className="marca__firma">Sofía</span>
          <span className="marca__nombre">De León · portafolio</span>
        </Link>
        <nav aria-label="Secciones">
          <ul className="menu">
            {SECCIONES.map((seccion) => (
              <li key={seccion.href}>
                <Link href={seccion.href} className="menu__enlace">
                  {seccion.texto}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
