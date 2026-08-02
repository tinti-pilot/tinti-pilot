"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import StepIndicator from "@/components/wizard/StepIndicator";
import StepWelcome from "@/components/wizard/StepWelcome";
import StepDesign from "@/components/wizard/StepDesign";
import StepCompany from "@/components/wizard/StepCompany";
import StepImages, { type WizardImages } from "@/components/wizard/StepImages";
import StepSummary from "@/components/wizard/StepSummary";
import { DESIGNS } from "@/lib/designs";
import { EMPTY_COMPANY, type CompanyData } from "@/lib/types";

async function uploadFile(file: File): Promise<string> {
  const formData = new FormData();
  formData.append("file", file);
  const res = await fetch("/api/upload", { method: "POST", body: formData });
  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    throw new Error(data.error || "A kép feltöltése sikertelen.");
  }
  const data = await res.json();
  return data.url as string;
}

export default function Home() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [designId, setDesignId] = useState(DESIGNS[0].id);
  const [company, setCompany] = useState<CompanyData>(EMPTY_COMPANY);
  const [images, setImages] = useState<WizardImages>({ logo: null, hero: null, gallery: [] });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const goNext = () => setStep((s) => Math.min(s + 1, 4));
  const goBack = () => setStep((s) => Math.max(s - 1, 0));

  const handleGenerate = async () => {
    setSubmitting(true);
    setError(null);
    try {
      const [logoUrl, heroUrl, galleryUrls] = await Promise.all([
        images.logo ? uploadFile(images.logo) : Promise.resolve(null),
        images.hero ? uploadFile(images.hero) : Promise.resolve(null),
        Promise.all(images.gallery.map(uploadFile)),
      ]);

      const res = await fetch("/api/sites", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          designId,
          company,
          images: { logo: logoUrl, hero: heroUrl, gallery: galleryUrls },
        }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "A weboldal létrehozása sikertelen.");
      }

      const data = await res.json();
      router.push(`/sites/${data.id}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Ismeretlen hiba történt.");
      setSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen pb-20">
      {step > 0 && <StepIndicator step={step} />}

      {step === 0 && <StepWelcome onNext={goNext} />}

      {step === 1 && (
        <StepDesign designId={designId} onSelect={setDesignId} onNext={goNext} onBack={goBack} />
      )}

      {step === 2 && (
        <StepCompany company={company} onChange={setCompany} onNext={goNext} onBack={goBack} />
      )}

      {step === 3 && (
        <StepImages images={images} onChange={setImages} onNext={goNext} onBack={goBack} />
      )}

      {step === 4 && (
        <StepSummary
          designId={designId}
          company={company}
          images={images}
          onGenerate={handleGenerate}
          onBack={goBack}
          submitting={submitting}
          error={error}
        />
      )}
    </main>
  );
}
