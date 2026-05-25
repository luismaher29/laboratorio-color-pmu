export function Header() {
  return (
    <header className="rounded-[2rem] border border-white/70 bg-white/85 p-5 shadow-soft backdrop-blur md:p-7">
      <div className="flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
        <div className="max-w-3xl">
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-rosepmu-100 px-3 py-1 text-xs font-bold uppercase tracking-[0.14em] text-rosepmu-700">
              MVP educativo
            </span>
            <span className="rounded-full border border-clay-100 bg-white px-3 py-1 text-xs font-semibold text-ink-700">
              Aprende PMU
            </span>
          </div>
          <h1 className="text-4xl font-semibold tracking-normal text-ink-950 md:text-5xl">Pigment Lab PMU</h1>
          <p className="mt-3 max-w-2xl text-base leading-7 text-ink-500 md:text-lg">
            Explora cómo los pigmentos CI, el titanio, el negro y los vehículos modifican visualmente una tinta.
          </p>
        </div>
        <div className="rounded-2xl border border-rosepmu-100 bg-rosepmu-50 p-4 text-sm leading-6 text-ink-700 md:max-w-sm">
          <strong className="block text-rosepmu-700">Simulación educativa</strong>
          No representa una fórmula real de fabricación.
        </div>
      </div>
    </header>
  );
}
