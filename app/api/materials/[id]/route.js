import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { getMaterialById } from "@/lib/materials";

export async function GET(request, { params }) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  }

  const material = getMaterialById(params.id);
  if (!material) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const { file, ...rest } = material;
  return NextResponse.json(rest);
}
