import { NextRequest, NextResponse } from "next/server";
import { randomUUID } from "crypto";
import { saveSite } from "@/lib/store";
import { DESIGNS } from "@/lib/designs";
import type { CompanyData, SiteData, SiteImages } from "@/lib/types";

function isUploadedImagePath(value: unknown): value is string {
  return typeof value === "string" && value.startsWith("/uploads/");
}

function sanitizeString(value: unknown, maxLength = 2000): string {
  return typeof value === "string" ? value.slice(0, maxLength).trim() : "";
}

function sanitizeCompany(input: unknown): CompanyData {
  const raw = (input ?? {}) as Partial<CompanyData>;
  const services = Array.isArray(raw.services) ? raw.services : [];
  return {
    name: sanitizeString(raw.name, 200),
    slogan: sanitizeString(raw.slogan, 300),
    about: sanitizeString(raw.about, 2000),
    services: services.slice(0, 6).map((s) => ({
      title: sanitizeString(s?.title, 100),
      description: sanitizeString(s?.description, 400),
    })),
    email: sanitizeString(raw.email, 200),
    phone: sanitizeString(raw.phone, 100),
    address: sanitizeString(raw.address, 300),
    facebook: sanitizeString(raw.facebook, 300),
    instagram: sanitizeString(raw.instagram, 300),
  };
}

function sanitizeImages(input: unknown): SiteImages {
  const raw = (input ?? {}) as Partial<SiteImages>;
  const gallery = Array.isArray(raw.gallery) ? raw.gallery : [];
  return {
    logo: isUploadedImagePath(raw.logo) ? raw.logo : null,
    hero: isUploadedImagePath(raw.hero) ? raw.hero : null,
    gallery: gallery.filter(isUploadedImagePath).slice(0, 8),
  };
}

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  if (!body) {
    return NextResponse.json({ error: "Érvénytelen kérés." }, { status: 400 });
  }

  const designId = DESIGNS.some((d) => d.id === body.designId) ? body.designId : DESIGNS[0].id;
  const company = sanitizeCompany(body.company);
  const images = sanitizeImages(body.images);

  if (!company.name) {
    return NextResponse.json({ error: "A cégnév megadása kötelező." }, { status: 400 });
  }

  const site: SiteData = {
    id: randomUUID(),
    designId,
    company,
    images,
    createdAt: new Date().toISOString(),
  };

  await saveSite(site);

  return NextResponse.json({ id: site.id });
}
