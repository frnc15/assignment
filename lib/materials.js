// Simple in-code data store for revision materials.
// Each entry's `file` must match a filename inside /data/pdfs.
// Swap this module out for a database query later without touching
// any route or page code, as long as the shape stays the same.

export const materials = [
  {
    id: "math-101-algebra",
    title: "Algebra Fundamentals",
    subject: "Mathematics",
    level: "Form 2",
    description:
      "Covers linear equations, simultaneous equations, and factorization with worked examples and practice questions.",
    file: "math-101-algebra.pdf",
    uploadedAt: "2026-06-01",
  },
  {
    id: "bio-201-cell-structure",
    title: "Cell Structure and Function",
    subject: "Biology",
    level: "Form 3",
    description:
      "A revision guide on plant and animal cell structure, organelles, and their functions, with labeled diagrams.",
    file: "bio-201-cell-structure.pdf",
    uploadedAt: "2026-06-10",
  },
  {
    id: "eng-301-essay-writing",
    title: "Essay Writing Techniques",
    subject: "English",
    level: "Form 4",
    description:
      "Structures, transition strategies, and sample outlines for narrative, descriptive, and argumentative essays.",
    file: "eng-301-essay-writing.pdf",
    uploadedAt: "2026-07-02",
  },
];

export function getAllMaterials() {
  return materials;
}

export function getMaterialById(id) {
  return materials.find((m) => m.id === id) || null;
}
