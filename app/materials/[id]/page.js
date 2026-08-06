import Link from "next/link";
import { notFound } from "next/navigation";
import { getMaterialById } from "@/lib/materials";
import Navbar from "@/components/Navbar";

export default function MaterialDetailPage({ params }) {
  const material = getMaterialById(params.id);

  if (!material) {
    notFound();
  }

  return (
    <>
      <Navbar />
      <div className="container">
        <Link href="/materials" className="back-link">
          &larr; Back to all materials
        </Link>

        <div className="detail-card">
          <span className="material-stamp">{material.subject}</span>
          <h1>{material.title}</h1>
          <p className="detail-meta">
            {material.level} &middot; Added{" "}
            {new Date(material.uploadedAt).toLocaleDateString(undefined, {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </p>
          <p className="detail-desc">{material.description}</p>

          <a
            className="download-btn"
            href={`/api/materials/${material.id}/download`}
          >
            Download PDF
          </a>
        </div>
      </div>
    </>
  );
}
