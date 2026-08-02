import { NextRequest, NextResponse } from "next/server";
import { getSite } from "@/lib/store";

export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const site = await getSite(id);
  if (!site) {
    return NextResponse.json({ error: "Az oldal nem található." }, { status: 404 });
  }
  return NextResponse.json(site);
}
