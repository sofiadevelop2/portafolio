export default function Etiquetas({ items, etiqueta = "Tecnologías" }) {
  return (
    <ul className="etiquetas" aria-label={etiqueta}>
      {items.map((item) => (
        <li key={item} className="etiqueta">
          {item}
        </li>
      ))}
    </ul>
  );
}
