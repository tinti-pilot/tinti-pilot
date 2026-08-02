import type { CompanyData } from "@/lib/types";
import WizardNav from "./WizardNav";

function Field({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  required = false,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <label className="block">
      <span className="text-sm font-medium text-slate-700">
        {label}
        {required && <span className="text-rose-500"> *</span>}
      </span>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
      />
    </label>
  );
}

export default function StepCompany({
  company,
  onChange,
  onNext,
  onBack,
}: {
  company: CompanyData;
  onChange: (data: CompanyData) => void;
  onNext: () => void;
  onBack: () => void;
}) {
  const update = <K extends keyof CompanyData>(key: K, value: CompanyData[K]) =>
    onChange({ ...company, [key]: value });

  const updateService = (index: number, field: "title" | "description", value: string) => {
    const services = company.services.map((s, i) => (i === index ? { ...s, [field]: value } : s));
    onChange({ ...company, services });
  };

  return (
    <div className="mx-auto max-w-3xl px-6 py-12">
      <h2 className="text-2xl font-bold text-slate-900">Céges adatok</h2>
      <p className="mt-2 text-slate-600">Ezek az adatok jelennek meg a kész weboldalon.</p>

      <div className="mt-8 space-y-5">
        <Field label="Cégnév" value={company.name} onChange={(v) => update("name", v)} placeholder="Pl. Napfény Kft." required />
        <Field label="Szlogen" value={company.slogan} onChange={(v) => update("slogan", v)} placeholder="Rövid, ütős mondat a cégéről" />

        <label className="block">
          <span className="text-sm font-medium text-slate-700">Rólunk szöveg</span>
          <textarea
            value={company.about}
            onChange={(e) => update("about", e.target.value)}
            rows={4}
            placeholder="Mutassa be röviden a céget, tevékenységét, értékeit."
            className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
          />
        </label>

        <div>
          <span className="text-sm font-medium text-slate-700">Szolgáltatások</span>
          <div className="mt-2 space-y-3">
            {company.services.map((s, i) => (
              <div key={i} className="grid gap-2 rounded-lg border border-slate-200 p-3 sm:grid-cols-2">
                <input
                  value={s.title}
                  onChange={(e) => updateService(i, "title", e.target.value)}
                  placeholder={`${i + 1}. szolgáltatás neve`}
                  className="rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                />
                <input
                  value={s.description}
                  onChange={(e) => updateService(i, "description", e.target.value)}
                  placeholder="Rövid leírás"
                  className="rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="E-mail" value={company.email} onChange={(v) => update("email", v)} placeholder="info@cegem.hu" type="email" />
          <Field label="Telefonszám" value={company.phone} onChange={(v) => update("phone", v)} placeholder="+36 30 123 4567" />
        </div>
        <Field label="Cím" value={company.address} onChange={(v) => update("address", v)} placeholder="1051 Budapest, Fő utca 1." />

        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Facebook link (opcionális)" value={company.facebook} onChange={(v) => update("facebook", v)} placeholder="https://facebook.com/cegem" />
          <Field label="Instagram link (opcionális)" value={company.instagram} onChange={(v) => update("instagram", v)} placeholder="https://instagram.com/cegem" />
        </div>
      </div>

      <WizardNav onBack={onBack} onNext={onNext} nextDisabled={!company.name.trim()} />
    </div>
  );
}
