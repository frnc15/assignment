import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { readFile } from "fs/promises";
import path from "path";
import { authOptions } from "@/lib/auth";
import { getMaterialById } from "@/lib/materials";

// Files live outside /public so they can only be reached through this
// route, which checks the session first. Anonymous requests never get
// a file back, regardless of whether they know the exact URL.
const PDFS_DIR = path.join(process.cwd(), "data", "pdfs");

export async function GET(request, { params }) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  }

  const material = getMaterialById(params.id);
  if (!material) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  try {
    const filePath = path.join(PDFS_DIR, material.file);
    const fileBuffer = await readFile(filePath);

    return new NextResponse(fileBuffer, {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="${material.file}"`,
        "Cache-Control": "private, no-store",
      },
    });
  } catch (err) {
    return NextResponse.json(
      { error: "File unavailable on the server" },
      { status: 500 }
    );
  }
}
