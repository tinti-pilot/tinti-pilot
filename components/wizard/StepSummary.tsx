"use client";

import { useEffect, useState } from "react";
import type { CompanyData, SiteImages } from "@/lib/types";
import { getDesign } from "@/lib/designs";
import { renderTemplate } from "@/components/templates";
import type { WizardImages } from "./StepImages";
import WizardNav from "./WizardNav";

function useGalleryUrls(files: File[]): string[] {
  const [urls, setUrls] = useState<string[]>([]);

  useEffect(() => {
    const objectUrls = files.map((f) => URL.createObjectURL(f));
    setUrls(objectUrls);
    return () => objectUrls.forEach((u) => URL.revokeObjectURL(u));
  }, [files]);

  return urls;
}

function useOptionalObjectUrl(file: File | null): string | null {
  const [url, setUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!file) {
      setUrl(null);
      return;
    }
    const objectUrl = URL.createObjectURL(file);
    setUrl(objectUrl);
    return () => URL.revokeObjectURL(objectUrl);
  }, [file]);

  return url;
}

export default function StepSummary({
  designId,
  company,
  images,
  onGenerate,
  onBack,
  submitting,
  error,
}: {
  designId: string;
  company: CompanyData;
  images: WizardImages;
  onGenerate: () => void;
  onBack: () => void;
  submitting: boolean;
  error: string | null;
}) {
  const design = getDesign(designId);
  const logoUrl = useOptionalObjectUrl(images.logo);
  const heroUrl = useOptionalObjectUrl(images.hero);
  const galleryUrls = useGalleryUrls(images.gallery);

  const previewImages: SiteImages = { logo: logoUrl, hero: heroUrl, gallery: galleryUrls };

  return (
    <div className="mx-auto max-w-4xl px-6 py-12">
      <h2 className="text-2xl font-bold text-slate-900">Összegzés és előnézet</h2>
      <p className="mt-2 text-slate-600">
        Ellenőrizze az adatokat, majd generálja le az egyedi weboldalt. A design:{" "}
        <span className="font-semibold text-slate-900">{design.name}</span>.
      </p>

      <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-4">
        <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-slate-500">Élő előnézet</p>
        <div className="max-h-[520px] overflow-y-auto rounded-xl border border-slate-200">
          {renderTemplate(designId, { company, images: previewImages })}
        </div>
      </div>

      {error && (
        <p className="mt-4 rounded-lg bg-rose-50 px-4 py-3 text-sm text-rose-700">{error}</p>
      )}

      <WizardNav
        onBack={onBack}
        onNext={onGenerate}
        nextLabel={submitting ? "Generálás..." : "Weboldal generálása"}
        nextDisabled={submitting}
      />
    </div>
  );
}
