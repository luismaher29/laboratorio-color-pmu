import { ingredients } from '../data/ingredients';
import type { IngredientId, MixValues } from '../types';
import { IngredientSlider } from './IngredientSlider';

type IngredientPanelProps = {
  values: MixValues;
  onChange: (id: IngredientId, value: number) => void;
  onResetIngredient: (id: IngredientId) => void;
};

export function IngredientPanel({ values, onChange, onResetIngredient }: IngredientPanelProps) {
  return (
    <section className="rounded-[2rem] border border-white/80 bg-white/80 p-4 shadow-soft md:p-5">
      <div className="mb-5">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-rosepmu-700">Ingredientes</p>
        <h2 className="mt-1 text-2xl font-semibold text-ink-950">Base educativa inicial</h2>
      </div>
      <div className="grid gap-4">
        {ingredients.map((ingredient) => (
          <IngredientSlider
            key={ingredient.id}
            ingredient={ingredient}
            value={values[ingredient.id]}
            onChange={(value) => onChange(ingredient.id, value)}
            onReset={() => onResetIngredient(ingredient.id)}
          />
        ))}
      </div>
    </section>
  );
}
