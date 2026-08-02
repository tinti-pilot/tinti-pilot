import type { TemplateProps } from "./types";

export default function VibrantTemplate({ company, images }: TemplateProps) {
  const services = company.services.filter((s) => s.title);

  return (
    <div className="font-sans text-slate-900 bg-gradient-to-b from-fuchsia-50 via-white to-amber-50">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <div className="flex items-center gap-3">
          {images.logo && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={images.logo} alt={company.name} className="h-10 w-10 rounded-2xl object-cover" />
          )}
          <span className="text-lg font-bold">{company.name || "Cégnév"}</span>
        </div>
        <nav className="hidden gap-6 text-sm font-medium text-slate-600 sm:flex">
          <a href="#about" className="hover:text-fuchsia-600">Rólunk</a>
          <a href="#services" className="hover:text-fuchsia-600">Szolgáltatások</a>
          <a href="#gallery" className="hover:text-fuchsia-600">Galéria</a>
          <a href="#contact" className="hover:text-fuchsia-600">Kapcsolat</a>
        </nav>
      </header>

      <section className="mx-auto max-w-6xl px-6 py-16 sm:py-24">
        <div className="grid items-center gap-12 sm:grid-cols-2">
          <div>
            <span className="inline-block rounded-full bg-fuchsia-100 px-4 py-1 text-xs font-semibold text-fuchsia-700">
              Üdvözlünk
            </span>
            <h1 className="mt-4 text-4xl font-extrabold leading-tight sm:text-5xl">
              <span className="bg-gradient-to-r from-fuchsia-600 via-purple-600 to-amber-500 bg-clip-text text-transparent">
                {company.name || "Az Ön cége"}
              </span>
            </h1>
            <p className="mt-6 text-lg text-slate-600">
              {company.slogan || "Kreatív ötletek, amik életre kelnek."}
            </p>
            <a
              href="#contact"
              className="mt-8 inline-block rounded-full bg-gradient-to-r from-fuchsia-600 to-amber-500 px-8 py-3 text-sm font-bold text-white shadow-lg shadow-fuchsia-200"
            >
              Kapcsolatfelvétel
            </a>
          </div>
          <div className="relative">
            {images.hero ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={images.hero} alt="" className="aspect-square w-full rounded-[2.5rem] object-cover shadow-2xl" />
            ) : (
              <div className="aspect-square w-full rounded-[2.5rem] bg-gradient-to-br from-fuchsia-400 via-purple-400 to-amber-300" />
            )}
          </div>
        </div>
      </section>

      {company.about && (
        <section id="about" className="mx-auto max-w-4xl px-6 py-16 text-center">
          <h2 className="text-sm font-bold uppercase tracking-widest text-fuchsia-600">Rólunk</h2>
          <p className="mt-4 text-xl leading-relaxed text-slate-700">{company.about}</p>
        </section>
      )}

      {services.length > 0 && (
        <section id="services" className="mx-auto max-w-6xl px-6 py-16">
          <h2 className="text-center text-sm font-bold uppercase tracking-widest text-fuchsia-600">Szolgáltatások</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-3">
            {services.map((s, i) => {
              const gradients = [
                "from-fuchsia-500 to-pink-500",
                "from-amber-500 to-orange-500",
                "from-purple-500 to-indigo-500",
              ];
              return (
                <div key={i} className="rounded-3xl bg-white p-8 shadow-md">
                  <div className={`mb-4 h-12 w-12 rounded-2xl bg-gradient-to-br ${gradients[i % 3]}`} />
                  <h3 className="text-lg font-bold">{s.title}</h3>
                  <p className="mt-2 text-sm text-slate-600">{s.description}</p>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {images.gallery.length > 0 && (
        <section id="gallery" className="mx-auto max-w-6xl px-6 py-16">
          <h2 className="text-center text-sm font-bold uppercase tracking-widest text-fuchsia-600">Galéria</h2>
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {images.gallery.map((src, i) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={i} src={src} alt="" className="h-40 w-full rounded-2xl object-cover" />
            ))}
          </div>
        </section>
      )}

      <section id="contact" className="bg-gradient-to-r from-fuchsia-600 via-purple-600 to-amber-500 py-16 text-white">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <h2 className="text-3xl font-extrabold">Írj nekünk!</h2>
          <div className="mt-6 flex flex-wrap justify-center gap-6">
            {company.email && <span>{company.email}</span>}
            {company.phone && <span>{company.phone}</span>}
            {company.address && <span>{company.address}</span>}
          </div>
        </div>
      </section>

      <footer className="bg-slate-900 py-6 text-center text-xs text-slate-400">
        © {new Date().getFullYear()} {company.name || "Cégnév"}. Minden jog fenntartva.
      </footer>
    </div>
  );
}
