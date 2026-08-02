import type { TemplateProps } from "./types";

export default function CorporateTemplate({ company, images }: TemplateProps) {
  const services = company.services.filter((s) => s.title);

  return (
    <div className="font-sans text-slate-900 bg-white">
      <header className="border-b border-slate-200">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <div className="flex items-center gap-3">
            {images.logo && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={images.logo} alt={company.name} className="h-9 w-9 object-cover" />
            )}
            <span className="text-lg font-bold uppercase tracking-wide text-blue-900">
              {company.name || "Cégnév"}
            </span>
          </div>
          <nav className="hidden gap-8 text-sm font-medium text-slate-600 sm:flex">
            <a href="#about" className="hover:text-blue-900">Rólunk</a>
            <a href="#services" className="hover:text-blue-900">Szolgáltatások</a>
            <a href="#gallery" className="hover:text-blue-900">Referenciák</a>
            <a href="#contact" className="hover:text-blue-900">Kapcsolat</a>
          </nav>
        </div>
      </header>

      <section className="border-b border-slate-200 bg-slate-50">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-20 sm:grid-cols-2">
          <div>
            <h1 className="text-4xl font-bold text-blue-950 sm:text-5xl">
              {company.name || "Az Ön cége"}
            </h1>
            <p className="mt-6 text-lg text-slate-600">
              {company.slogan || "Megbízható partner az Ön üzleti sikeréhez."}
            </p>
            <a
              href="#contact"
              className="mt-8 inline-block border-2 border-blue-900 px-8 py-3 text-sm font-semibold text-blue-900 hover:bg-blue-900 hover:text-white"
            >
              Kapcsolatfelvétel
            </a>
          </div>
          {images.hero && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={images.hero} alt="" className="h-72 w-full object-cover shadow-lg" />
          )}
        </div>
      </section>

      {company.about && (
        <section id="about" className="mx-auto max-w-4xl px-6 py-20">
          <h2 className="text-sm font-bold uppercase tracking-widest text-blue-900">Rólunk</h2>
          <div className="mt-4 h-px w-16 bg-blue-900" />
          <p className="mt-6 text-lg leading-relaxed text-slate-700">{company.about}</p>
        </section>
      )}

      {services.length > 0 && (
        <section id="services" className="border-y border-slate-200 bg-slate-50 py-20">
          <div className="mx-auto max-w-6xl px-6">
            <h2 className="text-sm font-bold uppercase tracking-widest text-blue-900">Szolgáltatásaink</h2>
            <div className="mt-8 grid gap-px overflow-hidden border border-slate-200 bg-slate-200 sm:grid-cols-3">
              {services.map((s, i) => (
                <div key={i} className="bg-white p-8">
                  <span className="text-xs font-bold text-blue-900">0{i + 1}</span>
                  <h3 className="mt-2 text-lg font-semibold">{s.title}</h3>
                  <p className="mt-2 text-sm text-slate-600">{s.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {images.gallery.length > 0 && (
        <section id="gallery" className="mx-auto max-w-6xl px-6 py-20">
          <h2 className="text-sm font-bold uppercase tracking-widest text-blue-900">Referenciák</h2>
          <div className="mt-8 grid grid-cols-2 gap-1 sm:grid-cols-4">
            {images.gallery.map((src, i) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={i} src={src} alt="" className="h-40 w-full object-cover" />
            ))}
          </div>
        </section>
      )}

      <section id="contact" className="bg-blue-950 py-20 text-white">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <h2 className="text-3xl font-bold">Kapcsolat</h2>
          <div className="mt-6 flex flex-wrap justify-center gap-8 text-blue-100">
            {company.email && <span>{company.email}</span>}
            {company.phone && <span>{company.phone}</span>}
            {company.address && <span>{company.address}</span>}
          </div>
        </div>
      </section>

      <footer className="bg-slate-950 py-6 text-center text-xs text-slate-400">
        © {new Date().getFullYear()} {company.name || "Cégnév"}. Minden jog fenntartva.
      </footer>
    </div>
  );
}
