import Link from "next/link";

export default function MaterialCard({ material }) {
  return (
    <Link href={`/materials/${material.id}`} className="material-card">
      <span className="material-stamp">{material.subject}</span>
      <h3>{material.title}</h3>
      <span className="material-meta">{material.level}</span>
      <p className="material-desc">{material.description}</p>
    </Link>
  );
}
