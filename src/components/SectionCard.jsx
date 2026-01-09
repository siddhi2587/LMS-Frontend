export default function SectionCard({ heading, text }) {
  return (
    <div className="card">
      <h3>{heading}</h3>
      <p>{text}</p>
    </div>
  );
}
