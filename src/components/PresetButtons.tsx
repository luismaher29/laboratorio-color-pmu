import { presets } from '../data/presets';
import type { MixValues } from '../types';

type PresetButtonsProps = {
  onApplyPreset: (values: Partial<MixValues>) => void;
  onReset: () => void;
};

export function PresetButtons({ onApplyPreset, onReset }: PresetButtonsProps) {
  return (
    <section className="rounded-3xl border border-white/80 bg-white/85 p-4 shadow-soft">
      <div className="mb-3 flex items-center justify-between gap-3">
        <h2 className="text-sm font-bold uppercase tracking-[0.14em] text-ink-700">Ejemplos</h2>
        <button
          className="rounded-full border border-stone-200 px-3 py-2 text-xs font-bold text-ink-700 transition hover:border-rosepmu-500 hover:text-rosepmu-700"
          type="button"
          onClick={onReset}
        >
          Resetear mezcla
        </button>
      </div>
      <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-1">
        {presets.map((preset) => (
          <button
            key={preset.name}
            className="rounded-2xl border border-stone-200 bg-stone-50 px-4 py-3 text-left text-sm font-semibold text-ink-700 transition hover:-translate-y-0.5 hover:border-rosepmu-500 hover:bg-white hover:shadow-glow"
            type="button"
            onClick={() => onApplyPreset(preset.values)}
          >
            {preset.name}
          </button>
        ))}
      </div>
      <button
        className="mt-3 w-full cursor-not-allowed rounded-2xl border border-dashed border-stone-300 bg-white px-4 py-3 text-left text-sm font-semibold text-ink-500"
        type="button"
        disabled
        title="TODO: exportar ficha visual en una iteración futura"
      >
        Exportar ficha visual · TODO
      </button>
    </section>
  );
}
