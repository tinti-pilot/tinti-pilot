import { notFound } from "next/navigation";
import { getSite } from "@/lib/store";
import { renderTemplate } from "@/components/templates";

export default async function SitePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const site = await getSite(id);

  if (!site) {
    notFound();
  }

  return (
    <>
      {renderTemplate(site.designId, { company: site.company, images: site.images })}
      <div className="border-t border-slate-200 bg-slate-50 py-4 text-center text-xs text-slate-400">
        Ez a weboldal a Weboldal Telepítő varázslóval készült.{" "}
        <a href="/" className="font-medium text-indigo-600 hover:underline">
          Készítsen sajátot
        </a>
      </div>
    </>
  );
}
