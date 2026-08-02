import type { TemplateProps } from "./types";

export default function ModernTemplate({ company, images }: TemplateProps) {
  const services = company.services.filter((s) => s.title);

  return (
    <div className="font-sans text-slate-900 bg-white">
      <header className="sticky top-0 z-10 bg-slate-900 text-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            {images.logo && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={images.logo} alt={company.name} className="h-9 w-9 rounded-full object-cover" />
            )}
            <span className="text-lg font-semibold tracking-tight">{company.name || "Cégnév"}</span>
          </div>
          <nav className="hidden gap-8 text-sm text-slate-300 sm:flex">
            <a href="#about" className="hover:text-white">Rólunk</a>
            <a href="#services" className="hover:text-white">Szolgáltatások</a>
            <a href="#gallery" className="hover:text-white">Galéria</a>
            <a href="#contact" className="hover:text-white">Kapcsolat</a>
          </nav>
        </div>
      </header>

      <section
        className="relative flex min-h-[70vh] items-center bg-slate-900 text-white"
        style={
          images.hero
            ? {
                backgroundImage: `linear-gradient(rgba(15,23,42,0.75), rgba(15,23,42,0.75)), url(${images.hero})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }
            : undefined
        }
      >
        <div className="mx-auto max-w-6xl px-6 py-24">
          <h1 className="max-w-2xl text-4xl font-bold tracking-tight sm:text-6xl">
            {company.name || "Az Ön cége"}
          </h1>
          <p className="mt-6 max-w-xl text-lg text-slate-300">
            {company.slogan || "Egyedi weboldal, amely bemutatja, amiben a legjobbak."}
          </p>
          <a
            href="#contact"
            className="mt-10 inline-block rounded-full bg-indigo-500 px-8 py-3 text-sm font-semibold text-white hover:bg-indigo-400"
          >
            Vegye fel velünk a kapcsolatot
          </a>
        </div>
      </section>

      {company.about && (
        <section id="about" className="mx-auto max-w-4xl px-6 py-20">
          <h2 className="text-sm font-semibold uppercase tracking-widest text-indigo-600">Rólunk</h2>
          <p className="mt-4 text-xl leading-relaxed text-slate-700">{company.about}</p>
        </section>
      )}

      {services.length > 0 && (
        <section id="services" className="bg-slate-50 py-20">
          <div className="mx-auto max-w-6xl px-6">
            <h2 className="text-sm font-semibold uppercase tracking-widest text-indigo-600">Szolgáltatások</h2>
            <div className="mt-8 grid gap-8 sm:grid-cols-3">
              {services.map((s, i) => (
                <div key={i} className="rounded-2xl bg-white p-8 shadow-sm">
                  <div className="mb-4 h-1 w-10 rounded-full bg-indigo-500" />
                  <h3 className="text-lg font-semibold">{s.title}</h3>
                  <p className="mt-2 text-sm text-slate-600">{s.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {images.gallery.length > 0 && (
        <section id="gallery" className="mx-auto max-w-6xl px-6 py-20">
          <h2 className="text-sm font-semibold uppercase tracking-widest text-indigo-600">Galéria</h2>
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {images.gallery.map((src, i) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={i} src={src} alt="" className="h-40 w-full rounded-xl object-cover" />
            ))}
          </div>
        </section>
      )}

      <section id="contact" className="bg-slate-900 py-20 text-white">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <h2 className="text-3xl font-bold">Lépjen velünk kapcsolatba</h2>
          <div className="mt-6 flex flex-wrap justify-center gap-6 text-slate-300">
            {company.email && <span>{company.email}</span>}
            {company.phone && <span>{company.phone}</span>}
            {company.address && <span>{company.address}</span>}
          </div>
        </div>
      </section>

      <footer className="bg-slate-950 py-6 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} {company.name || "Cégnév"}. Minden jog fenntartva.
      </footer>
    </div>
  );
}
