import type { Ingredient } from '../types';

type IngredientSliderProps = {
  ingredient: Ingredient;
  value: number;
  onChange: (value: number) => void;
  onReset: () => void;
};

export function IngredientSlider({ ingredient, value, onChange, onReset }: IngredientSliderProps) {
  const label = ingredient.ci ? `${ingredient.ci} - ${ingredient.commonName}` : ingredient.commonName;

  return (
    <article className="rounded-3xl border border-stone-200 bg-white p-4 shadow-[0_10px_28px_rgba(68,45,42,0.06)]">
      <div className="flex items-start gap-3">
        <span
          className="mt-1 h-5 w-5 shrink-0 rounded-full border border-black/10 shadow-inner"
          style={{ backgroundColor: ingredient.baseColor }}
          aria-hidden="true"
        />
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="text-sm font-bold leading-5 text-ink-950">{label}</h3>
              <p className="mt-1 text-xs font-semibold uppercase tracking-[0.12em] text-rosepmu-700">{ingredient.type}</p>
            </div>
            <button
              className="rounded-full border border-stone-200 px-3 py-1 text-xs font-bold text-ink-500 transition hover:border-rosepmu-500 hover:text-rosepmu-700"
              type="button"
              onClick={onReset}
              aria-label={`Resetear ${label}`}
            >
              Reset
            </button>
          </div>
          <p className="mt-3 text-sm leading-6 text-ink-500">{ingredient.description}</p>
        </div>
      </div>

      <label className="mt-4 block" htmlFor={`slider-${ingredient.id}`}>
        <div className="mb-2 flex items-center justify-between text-sm font-semibold text-ink-700">
          <span>Cantidad visual</span>
          <span>{value}</span>
        </div>
        <input
          id={`slider-${ingredient.id}`}
          className="accent-rosepmu-500"
          min="0"
          max="100"
          type="range"
          value={value}
          onChange={(event) => onChange(Number(event.target.value))}
        />
      </label>
    </article>
  );
}
