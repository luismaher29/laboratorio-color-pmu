import { ingredients } from '../data/ingredients';
import type { Ingredient, MixValues } from '../types';

type Rgb = { r: number; g: number; b: number };

const clamp = (value: number, min = 0, max = 255) => Math.min(max, Math.max(min, value));

const hexToRgb = (hex: string): Rgb => {
  const normalized = hex.replace('#', '');
  return {
    r: parseInt(normalized.slice(0, 2), 16),
    g: parseInt(normalized.slice(2, 4), 16),
    b: parseInt(normalized.slice(4, 6), 16),
  };
};

const rgbToHex = ({ r, g, b }: Rgb) =>
  `#${[r, g, b]
    .map((channel) => clamp(Math.round(channel)).toString(16).padStart(2, '0'))
    .join('')}`;

const mixWithWhite = (rgb: Rgb, amount: number): Rgb => ({
  r: rgb.r + (255 - rgb.r) * amount,
  g: rgb.g + (255 - rgb.g) * amount,
  b: rgb.b + (255 - rgb.b) * amount,
});

const mixWithBlack = (rgb: Rgb, amount: number): Rgb => ({
  r: rgb.r * (1 - amount),
  g: rgb.g * (1 - amount),
  b: rgb.b * (1 - amount),
});

const softenWithVehicle = (rgb: Rgb, amount: number): Rgb => ({
  r: rgb.r + (238 - rgb.r) * amount,
  g: rgb.g + (232 - rgb.g) * amount,
  b: rgb.b + (224 - rgb.b) * amount,
});

export const getPigmentTotal = (values: MixValues) =>
  ingredients.filter((ingredient) => ingredient.pigment).reduce((sum, ingredient) => sum + values[ingredient.id], 0);

export const getVehicleTotal = (values: MixValues) =>
  ingredients.filter((ingredient) => !ingredient.pigment).reduce((sum, ingredient) => sum + values[ingredient.id], 0);

export const getTotalAmount = (values: MixValues) =>
  Object.values(values).reduce((sum, value) => sum + value, 0);

const getWeightedPigments = (values: MixValues): Array<{ ingredient: Ingredient; value: number; weight: number }> => {
  const active = ingredients
    .filter((ingredient) => ingredient.pigment && values[ingredient.id] > 0)
    .map((ingredient) => ({
      ingredient,
      value: values[ingredient.id],
      weight: values[ingredient.id] * (ingredient.properties.strength ?? 1),
    }));

  const totalWeight = active.reduce((sum, item) => sum + item.weight, 0);
  return active.map((item) => ({ ...item, weight: totalWeight ? item.weight / totalWeight : 0 }));
};

export const calculateMixedColor = (values: MixValues) => {
  const weightedPigments = getWeightedPigments(values);
  const pigmentTotal = getPigmentTotal(values);
  const vehicleTotal = getVehicleTotal(values);

  if (!pigmentTotal) {
    return {
      color: '#e8e3df',
      displayColor: 'rgba(232, 227, 223, 0.48)',
    };
  }

  // TODO: Sustituir este modelo ponderado por mezcla optica/pigmentaria mas avanzada cuando haya datos calibrados.
  const base = weightedPigments.reduce(
    (rgb, item) => {
      const pigmentRgb = hexToRgb(item.ingredient.baseColor);
      return {
        r: rgb.r + pigmentRgb.r * item.weight,
        g: rgb.g + pigmentRgb.g * item.weight,
        b: rgb.b + pigmentRgb.b * item.weight,
      };
    },
    { r: 0, g: 0, b: 0 },
  );

  const titanium = values.ci77891 / Math.max(pigmentTotal, 1);
  const oxideBlack = values.ci77499 / Math.max(pigmentTotal, 1);
  const carbonBlack = values.ci77266 / Math.max(pigmentTotal, 1);
  const vehicleRatio = vehicleTotal / Math.max(pigmentTotal + vehicleTotal, 1);

  const lightened = mixWithWhite(base, Math.min(0.42, titanium * 0.55));
  const darkened = mixWithBlack(lightened, Math.min(0.52, oxideBlack * 0.22 + carbonBlack * 0.42));
  const softened = softenWithVehicle(darkened, Math.min(0.32, vehicleRatio * 0.38));
  const color = rgbToHex(softened);

  return {
    color,
    displayColor: vehicleRatio > 0.65 ? `${color}99` : color,
  };
};

export const getRelativeValue = (values: MixValues, id: keyof MixValues) => {
  const pigmentTotal = getPigmentTotal(values);
  return pigmentTotal ? values[id] / pigmentTotal : 0;
};
