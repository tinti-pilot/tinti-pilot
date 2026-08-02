"use client";

import { useEffect, useState } from "react";
import WizardNav from "./WizardNav";

export type WizardImages = {
  logo: File | null;
  hero: File | null;
  gallery: File[];
};

function useObjectUrl(file: File | null): string | null {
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

function ImagePicker({
  label,
  hint,
  file,
  onChange,
}: {
  label: string;
  hint: string;
  file: File | null;
  onChange: (file: File | null) => void;
}) {
  const previewUrl = useObjectUrl(file);

  return (
    <label className="block">
      <span className="text-sm font-medium text-slate-700">{label}</span>
      <span className="mt-0.5 block text-xs text-slate-500">{hint}</span>
      <div className="mt-2 flex items-center gap-4">
        <div className="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-dashed border-slate-300 bg-slate-50">
          {previewUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={previewUrl} alt="" className="h-full w-full object-cover" />
          ) : (
            <span className="text-xs text-slate-400">Nincs kép</span>
          )}
        </div>
        <input
          type="file"
          accept="image/png,image/jpeg,image/webp,image/gif"
          onChange={(e) => onChange(e.target.files?.[0] ?? null)}
          className="text-sm text-slate-600 file:mr-4 file:rounded-full file:border-0 file:bg-indigo-50 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-indigo-700 hover:file:bg-indigo-100"
        />
      </div>
    </label>
  );
}

function GalleryPicker({ files, onChange }: { files: File[]; onChange: (files: File[]) => void }) {
  return (
    <div>
      <span className="text-sm font-medium text-slate-700">Galéria képek</span>
      <span className="mt-0.5 block text-xs text-slate-500">Legfeljebb 8 kép, amelyek a galéria szekcióban jelennek meg.</span>
      <input
        type="file"
        multiple
        accept="image/png,image/jpeg,image/webp,image/gif"
        onChange={(e) => onChange(Array.from(e.target.files ?? []).slice(0, 8))}
        className="mt-2 text-sm text-slate-600 file:mr-4 file:rounded-full file:border-0 file:bg-indigo-50 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-indigo-700 hover:file:bg-indigo-100"
      />
      {files.length > 0 && (
        <div className="mt-3 grid grid-cols-4 gap-2">
          {files.map((file, i) => (
            <GalleryThumb key={`${file.name}-${i}`} file={file} />
          ))}
        </div>
      )}
    </div>
  );
}

function GalleryThumb({ file }: { file: File }) {
  const previewUrl = useObjectUrl(file);
  if (!previewUrl) return null;
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={previewUrl} alt="" className="h-16 w-full rounded-lg object-cover" />;
}

export default function StepImages({
  images,
  onChange,
  onNext,
  onBack,
}: {
  images: WizardImages;
  onChange: (images: WizardImages) => void;
  onNext: () => void;
  onBack: () => void;
}) {
  return (
    <div className="mx-auto max-w-3xl px-6 py-12">
      <h2 className="text-2xl font-bold text-slate-900">Képek feltöltése</h2>
      <p className="mt-2 text-slate-600">A logó és a borítókép nem kötelező, de sokat dob a végeredményen.</p>

      <div className="mt-8 space-y-8">
        <ImagePicker
          label="Logó"
          hint="Négyzetes kép ajánlott."
          file={images.logo}
          onChange={(logo) => onChange({ ...images, logo })}
        />
        <ImagePicker
          label="Borítókép (hero)"
          hint="Ez jelenik meg a weboldal tetején, nagy méretben."
          file={images.hero}
          onChange={(hero) => onChange({ ...images, hero })}
        />
        <GalleryPicker files={images.gallery} onChange={(gallery) => onChange({ ...images, gallery })} />
      </div>

      <WizardNav onBack={onBack} onNext={onNext} />
    </div>
  );
}
