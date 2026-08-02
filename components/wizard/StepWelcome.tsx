export default function StepWelcome({ onNext }: { onNext: () => void }) {
  return (
    <div className="mx-auto max-w-2xl px-6 py-16 text-center">
      <span className="inline-block rounded-full bg-indigo-100 px-4 py-1 text-xs font-semibold text-indigo-700">
        Weboldal telepítő varázsló
      </span>
      <h1 className="mt-6 text-4xl font-bold tracking-tight text-slate-900">
        Hozzuk létre az Ön egyedi weboldalát
      </h1>
      <p className="mt-4 text-lg text-slate-600">
        Néhány egyszerű lépésben végigvezetjük a telepítésen: válasszon designt, adja meg a
        cége adatait, töltsön fel képeket – a végén egy egyedi, kész weboldalt kap.
      </p>
      <ol className="mt-10 grid gap-4 text-left sm:grid-cols-2">
        {[
          "1. Design kiválasztása",
          "2. Céges adatok megadása",
          "3. Képek feltöltése",
          "4. Weboldal generálása",
        ].map((item) => (
          <li key={item} className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700">
            {item}
          </li>
        ))}
      </ol>
      <button
        onClick={onNext}
        className="mt-10 rounded-full bg-indigo-600 px-10 py-3 text-sm font-semibold text-white hover:bg-indigo-500"
      >
        Kezdjük el
      </button>
    </div>
  );
}
