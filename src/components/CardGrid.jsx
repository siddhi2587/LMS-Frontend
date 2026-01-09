export default function CardGrid({ items }) {
  return (
    <div className="grid">
      {items.map((item) => (
        <div key={item.title} className="card">
          <h3>{item.title}</h3>
          <p>{item.text}</p>
        </div>
      ))}
    </div>
  );
}
