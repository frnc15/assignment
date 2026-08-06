import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { getAllMaterials } from "@/lib/materials";
import Navbar from "@/components/Navbar";
import MaterialCard from "@/components/MaterialCard";

// This page is also gated by middleware.js, but we read the session
// directly here since we're already on the server and need it for
// the greeting in the header.
export default async function MaterialsPage() {
  const session = await getServerSession(authOptions);
  const materials = getAllMaterials();

  return (
    <>
      <Navbar />
      <div className="container">
        <div className="page-head">
          <h1>Revision Materials</h1>
          <p>
            Signed in as {session?.user?.email}. Browse and download PDFs
            below.
          </p>
        </div>

        {materials.length === 0 ? (
          <div className="empty-state">No materials have been added yet.</div>
        ) : (
          <div className="material-grid">
            {materials.map((m) => (
              <MaterialCard key={m.id} material={m} />
            ))}
          </div>
        )}
      </div>
    </>
  );
}
