import { DESIGNS } from "@/lib/designs";
import WizardNav from "./WizardNav";

export default function StepDesign({
  designId,
  onSelect,
  onNext,
  onBack,
}: {
  designId: string;
  onSelect: (id: string) => void;
  onNext: () => void;
  onBack: () => void;
}) {
  return (
    <div className="mx-auto max-w-3xl px-6 py-12">
      <h2 className="text-2xl font-bold text-slate-900">Válasszon designt</h2>
      <p className="mt-2 text-slate-600">Ez határozza meg a weboldal egyedi vizuális stílusát.</p>

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        {DESIGNS.map((design) => {
          const isSelected = design.id === designId;
          return (
            <button
              key={design.id}
              onClick={() => onSelect(design.id)}
              className={`rounded-2xl border-2 p-5 text-left transition ${
                isSelected ? "border-indigo-600 bg-indigo-50" : "border-slate-200 bg-white hover:border-slate-300"
              }`}
            >
              <div className="flex gap-2">
                {design.colors.map((c) => (
                  <span key={c} className="h-6 w-6 rounded-full border border-black/5" style={{ backgroundColor: c }} />
                ))}
              </div>
              <h3 className="mt-4 text-lg font-semibold text-slate-900">{design.name}</h3>
              <p className="mt-1 text-sm text-slate-600">{design.description}</p>
              {isSelected && <p className="mt-3 text-xs font-semibold text-indigo-600">Kiválasztva ✓</p>}
            </button>
          );
        })}
      </div>

      <WizardNav onBack={onBack} onNext={onNext} />
    </div>
  );
}
