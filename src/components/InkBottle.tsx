import type { MixAnalysis } from '../types';

type InkBottleProps = {
  analysis: MixAnalysis;
};

export function InkBottle({ analysis }: InkBottleProps) {
  const fill = Math.min(100, Math.max(0, analysis.totalAmount));
  const isEmpty = analysis.pigmentLoad === 0;

  return (
    <section className="rounded-[2rem] border border-white/80 bg-white/90 p-5 shadow-soft">
      <div className="mb-6">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-rosepmu-700">Envase visual</p>
        <h2 className="mt-1 text-2xl font-semibold text-ink-950">Tinta conceptual</h2>
      </div>

      <div className="flex flex-col items-center">
        <div className="relative h-12 w-24 rounded-t-2xl border border-stone-300 bg-gradient-to-b from-stone-50 to-stone-200 shadow-inner" />
        <div className="relative -mt-1 h-80 w-44 overflow-hidden rounded-[2.1rem] border border-stone-300 bg-gradient-to-br from-white via-stone-50 to-stone-100 shadow-inner">
          <div className="absolute inset-x-5 top-5 h-20 rounded-full bg-white/55 blur-sm" />
          <div
            className="absolute inset-x-0 bottom-0 transition-all duration-500 ease-out"
            style={{
              height: `${fill}%`,
              background: isEmpty
                ? 'linear-gradient(180deg, rgba(232,227,223,0.28), rgba(232,227,223,0.54))'
                : `linear-gradient(180deg, ${analysis.displayColor}, ${analysis.color})`,
            }}
          />
          <div className="absolute inset-0 rounded-[2.1rem] border-8 border-white/35" />
          <div className="absolute left-8 top-10 h-48 w-5 rounded-full bg-white/50 blur-[1px]" />
        </div>

        <div
          className="mt-6 h-16 w-16 rounded-full border border-white shadow-soft"
          style={{
            background: `radial-gradient(circle at 35% 28%, rgba(255,255,255,0.62), transparent 22%), ${analysis.displayColor}`,
            clipPath: 'path("M 32 0 C 48 20 60 35 60 48 C 60 64 48 78 32 78 C 16 78 4 64 4 48 C 4 35 16 20 32 0 Z")',
          }}
          aria-label={`Gota de tinta resultante ${analysis.color}`}
        />
      </div>

      <div className="mt-7 grid gap-3">
        <div className="rounded-2xl bg-stone-50 p-4">
          <span className="text-xs font-bold uppercase tracking-[0.12em] text-ink-500">Carga pigmentaria</span>
          <strong className="mt-1 block text-3xl text-ink-950">{analysis.pigmentLoad}%</strong>
        </div>
        <div className="rounded-2xl border border-stone-200 bg-white p-4 text-sm font-semibold text-ink-700">
          {analysis.fillMessage}
        </div>
      </div>
    </section>
  );
}
