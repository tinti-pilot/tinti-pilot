import type { TemplateProps } from "./types";

export default function ElegantTemplate({ company, images }: TemplateProps) {
  const services = company.services.filter((s) => s.title);

  return (
    <div className="font-serif text-stone-900 bg-amber-50">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <div className="flex items-center gap-3">
          {images.logo && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={images.logo} alt={company.name} className="h-10 w-10 rounded-full object-cover" />
          )}
          <span className="text-xl tracking-wide">{company.name || "Cégnév"}</span>
        </div>
        <nav className="hidden gap-8 text-sm text-stone-600 sm:flex">
          <a href="#about" className="hover:text-amber-800">Rólunk</a>
          <a href="#services" className="hover:text-amber-800">Szolgáltatások</a>
          <a href="#gallery" className="hover:text-amber-800">Galéria</a>
          <a href="#contact" className="hover:text-amber-800">Kapcsolat</a>
        </nav>
      </header>

      <section
        className="relative flex min-h-[65vh] items-center justify-center bg-stone-900 text-center text-amber-50"
        style={
          images.hero
            ? {
                backgroundImage: `linear-gradient(rgba(28,25,23,0.6), rgba(28,25,23,0.6)), url(${images.hero})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }
            : undefined
        }
      >
        <div className="mx-auto max-w-2xl px-6 py-20">
          <p className="text-xs uppercase tracking-[0.3em] text-amber-300">Üdvözöljük</p>
          <h1 className="mt-4 text-5xl italic">{company.name || "Az Ön cége"}</h1>
          <p className="mt-6 text-lg text-amber-100">
            {company.slogan || "Kifinomult stílus, egyedi élmény."}
          </p>
          <a
            href="#contact"
            className="mt-10 inline-block border border-amber-200 px-8 py-3 text-sm uppercase tracking-widest text-amber-50 hover:bg-amber-50 hover:text-stone-900"
          >
            Kapcsolatfelvétel
          </a>
        </div>
      </section>

      {company.about && (
        <section id="about" className="mx-auto max-w-3xl px-6 py-20 text-center">
          <h2 className="text-xs uppercase tracking-[0.3em] text-amber-700">Rólunk</h2>
          <p className="mt-6 text-xl italic leading-relaxed text-stone-700">&ldquo;{company.about}&rdquo;</p>
        </section>
      )}

      {services.length > 0 && (
        <section id="services" className="border-y border-amber-200 bg-white py-20">
          <div className="mx-auto max-w-5xl px-6 text-center">
            <h2 className="text-xs uppercase tracking-[0.3em] text-amber-700">Szolgáltatásaink</h2>
            <div className="mt-10 grid gap-10 sm:grid-cols-3">
              {services.map((s, i) => (
                <div key={i}>
                  <div className="mx-auto mb-4 h-px w-10 bg-amber-700" />
                  <h3 className="text-lg">{s.title}</h3>
                  <p className="mt-2 text-sm text-stone-600">{s.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {images.gallery.length > 0 && (
        <section id="gallery" className="mx-auto max-w-6xl px-6 py-20">
          <h2 className="text-center text-xs uppercase tracking-[0.3em] text-amber-700">Galéria</h2>
          <div className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-4">
            {images.gallery.map((src, i) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={i} src={src} alt="" className="h-40 w-full rounded-sm object-cover" />
            ))}
          </div>
        </section>
      )}

      <section id="contact" className="bg-stone-900 py-20 text-amber-50">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="text-2xl italic">Lépjen kapcsolatba velünk</h2>
          <div className="mt-6 flex flex-wrap justify-center gap-8 text-amber-200">
            {company.email && <span>{company.email}</span>}
            {company.phone && <span>{company.phone}</span>}
            {company.address && <span>{company.address}</span>}
          </div>
        </div>
      </section>

      <footer className="bg-stone-950 py-6 text-center text-xs text-stone-500">
        © {new Date().getFullYear()} {company.name || "Cégnév"}. Minden jog fenntartva.
      </footer>
    </div>
  );
}
