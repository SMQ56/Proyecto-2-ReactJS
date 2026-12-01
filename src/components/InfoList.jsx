// Lista con título; no pinta nada si no hay elementos
export default function InfoList({ title, items }) {
  if (!items?.length) return null;
  return (
    <section className="info">
      <h2>{title}</h2>
      <ul>
        {items.map((item) => <li key={item}>{item}</li>)}
      </ul>
    </section>
  );
}
