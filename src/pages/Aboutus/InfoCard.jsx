export default function InfoCard({ heading, description, buttonDescription }) {
  return (
    <div className="info-card">
      <h2 className="info-heading">{heading}</h2>
      <p className="info-content">{description}</p>
    </div>
  );
}